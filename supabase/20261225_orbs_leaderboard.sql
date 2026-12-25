-- Orbs leaderboard. Lives in the kobs-realms Supabase project but in its own private schema.
-- The browser can only call the public.orbs_* functions below; the tables are not reachable through the API.
create schema if not exists orbs;
revoke all on schema orbs from public, anon, authenticated;

create table orbs.settings (one boolean primary key default true check (one), salt text not null);
insert into orbs.settings (salt) values (encode(extensions.gen_random_bytes(24), 'hex'));

create table orbs.players (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  name_key text not null unique,
  token_hash bytea not null unique,
  hidden boolean not null default false,
  created_at timestamptz not null default now()
);
create table orbs.runs (
  id uuid primary key default gen_random_uuid(),
  started_at timestamptz not null default now(),
  used boolean not null default false,
  who text not null
);
create index runs_who on orbs.runs (who, started_at);
create index runs_started on orbs.runs (started_at);
create table orbs.scores (
  id bigint generated always as identity primary key,
  player_id uuid not null references orbs.players on delete cascade,
  score integer not null check (score > 0),
  seconds integer not null check (seconds > 0),
  created_at timestamptz not null default now()
);
create index scores_player on orbs.scores (player_id, score desc);
create index scores_created on orbs.scores (created_at);
alter table orbs.settings enable row level security;
alter table orbs.players enable row level security;
alter table orbs.runs enable row level security;
alter table orbs.scores enable row level security;
revoke all on all tables in schema orbs from public, anon, authenticated;

-- Salted, daily-changing fingerprint used only to slow down floods. The address itself is never stored.
create function orbs.caller() returns text language sql stable security definer set search_path = '' as $$
  select md5(coalesce(h->>'cf-connecting-ip', split_part(h->>'x-forwarded-for', ',', 1), '?') || current_date::text || (select salt from orbs.settings))
  from (select coalesce(nullif(current_setting('request.headers', true), ''), '{}')::json h) x
$$;
-- Names that look the same count as the same: KOB+, k0b and K.O.B share one key.
create function orbs.name_key(p text) returns text language sql immutable set search_path = '' as $$
  select translate(regexp_replace(lower(p), '[^[:alnum:]]', '', 'g'), '013457', 'oieast')
$$;
create function orbs.name_error(p text) returns text language sql immutable set search_path = '' as $$
  select case
    when p is null or p !~ '^[[:alnum:]][[:alnum:] _.+-]{0,12}[[:alnum:]+]$' or char_length(orbs.name_key(p)) < 2 then 'name_bad'
    when orbs.name_key(p) ~ '^(admin.*|moderator|kobs|kobstation|orbs|official|system)$' then 'name_taken'
    when orbs.name_key(p) ~ '(fuck|cunt|nigg|fagg|rapist|hitler|nazi|porn|penis|vagina|bitch|whore|wank|caralho|porra|buceta|viado|^puta|puta$|maricon|^cono$|connard|salope|encule|^pedo)' then 'name_bad'
  end
$$;
-- The most a run of this length could score. An unbeatable test player collecting everything reaches about 110 points
-- a second in the first two minutes and 260 after; these limits leave plenty of room above that.
create function orbs.max_score(s integer) returns integer language sql immutable set search_path = '' as $$
  select 1500 + least(s, 120) * 180 + greatest(s - 120, 0) * 450
$$;
create function orbs.rank_of(p_player uuid, p_since timestamptz) returns json language sql stable security definer set search_path = '' as $$
  with best as (select s.player_id, max(s.score) score from orbs.scores s join orbs.players p on p.id = s.player_id
    where s.created_at >= p_since and (not p.hidden or p.id = p_player) group by 1)
  select json_build_object('rank', (select count(*) + 1 from best b where b.score > m.score), 'score', m.score) from best m where m.player_id = p_player
$$;

create function public.orbs_start() returns uuid language plpgsql security definer set search_path = '' as $$
declare w text := orbs.caller(); r uuid;
begin
  if (select count(*) from orbs.runs where who = w and started_at > now() - interval '10 minutes') >= 80 then return null; end if;
  delete from orbs.runs where started_at < now() - interval '1 day';
  insert into orbs.runs (who) values (w) returning id into r;
  return r;
end $$;

create function public.orbs_submit(p_run uuid, p_token text, p_name text, p_score integer, p_seconds integer) returns json
language plpgsql security definer set search_path = '' as $$
declare r orbs.runs; pl orbs.players; h bytea; e text; n text := btrim(regexp_replace(coalesce(p_name, ''), '\s+', ' ', 'g')); today timestamptz := date_trunc('day', now() at time zone 'utc') at time zone 'utc';
begin
  if p_token is null or char_length(p_token) not between 32 and 100 then return json_build_object('error', 'bad_run'); end if;
  if p_score is null or p_seconds is null or p_score < 1 or p_seconds < 1 or p_seconds > 21600 or p_score > orbs.max_score(p_seconds) then return json_build_object('error', 'bad_run'); end if;
  select * into r from orbs.runs where id = p_run for update;
  if not found or r.used or r.started_at < now() - interval '6 hours' or extract(epoch from now() - r.started_at) < p_seconds - 3 then return json_build_object('error', 'bad_run'); end if;
  h := extensions.digest(p_token, 'sha256');
  select * into pl from orbs.players where token_hash = h;
  if not found then
    e := orbs.name_error(n); if e is not null then return json_build_object('error', e); end if;
    begin insert into orbs.players (name, name_key, token_hash) values (n, orbs.name_key(n), h) returning * into pl;
    exception when unique_violation then return json_build_object('error', 'name_taken'); end;
  end if;
  update orbs.runs set used = true where id = p_run;
  insert into orbs.scores (player_id, score, seconds) values (pl.id, p_score, p_seconds);
  return json_build_object('name', pl.name, 'today', orbs.rank_of(pl.id, today), 'all', orbs.rank_of(pl.id, '-infinity'));
end $$;

create function public.orbs_top(p_period text default 'all', p_token text default null) returns json
language plpgsql stable security definer set search_path = '' as $$
declare since timestamptz := case when p_period = 'today' then date_trunc('day', now() at time zone 'utc') at time zone 'utc' else '-infinity'::timestamptz end; me orbs.players;
begin
  if p_token is not null then select * into me from orbs.players where token_hash = extensions.digest(p_token, 'sha256'); end if;
  return json_build_object(
    'top', coalesce((select json_agg(json_build_object('name', t.name, 'score', t.score, 'me', t.id = me.id) order by t.score desc, t.at) from (
      select p.id, p.name, max(s.score) score, min(s.created_at) at from orbs.scores s join orbs.players p on p.id = s.player_id
      where s.created_at >= since and not p.hidden group by p.id order by 3 desc, 4 limit 20) t), '[]'::json),
    'name', me.name, 'me', case when me.id is not null then orbs.rank_of(me.id, since) end);
end $$;

create function public.orbs_rename(p_token text, p_name text) returns json language plpgsql security definer set search_path = '' as $$
declare e text; n text := btrim(regexp_replace(coalesce(p_name, ''), '\s+', ' ', 'g'));
begin
  e := orbs.name_error(n); if e is not null then return json_build_object('error', e); end if;
  update orbs.players set name = n, name_key = orbs.name_key(n) where token_hash = extensions.digest(p_token, 'sha256') and not hidden;
  if not found then return json_build_object('error', 'no_player'); end if;
  return json_build_object('name', n);
exception when unique_violation then return json_build_object('error', 'name_taken'); end $$;

create function public.orbs_remove_me(p_token text) returns boolean language plpgsql security definer set search_path = '' as $$
begin delete from orbs.players where token_hash = extensions.digest(p_token, 'sha256'); return found; end $$;

revoke all on all functions in schema orbs from public, anon, authenticated;
revoke all on function public.orbs_start(), public.orbs_submit(uuid, text, text, integer, integer), public.orbs_top(text, text), public.orbs_rename(text, text), public.orbs_remove_me(text) from public;
grant execute on function public.orbs_start(), public.orbs_submit(uuid, text, text, integer, integer), public.orbs_top(text, text), public.orbs_rename(text, text), public.orbs_remove_me(text) to anon, authenticated;
