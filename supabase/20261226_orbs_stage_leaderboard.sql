-- Orbs 4.1: ranking for the shooter. Adds to 20261225_orbs_leaderboard.sql and reuses its players, runs, name checks
-- and flood limit. Nothing from the old Survival ranking is changed or removed.
create table orbs.stage_scores (
  player_id uuid not null references orbs.players on delete cascade,
  stage smallint not null check (stage between 1 and 12),
  diff smallint not null check (diff between 0 and 3),
  score integer not null check (score > 0),
  seconds integer not null check (seconds > 0),
  created_at timestamptz not null default now(),
  primary key (player_id, stage, diff)
);
create index stage_scores_board on orbs.stage_scores (stage, diff, score desc);
alter table orbs.stage_scores enable row level security;
revoke all on orbs.stage_scores from public, anon, authenticated;

-- The most a flight of this length could score. An unbeatable test plane reaches about 54,000 times the stage number,
-- plus two points for every point of boss health, which grows with the difficulty.
create function orbs.max_stage_score(p_stage integer, p_diff integer, s integer) returns bigint language sql immutable set search_path = '' as $$
  select (least(90000, 3000 + 1000::bigint * s) * p_stage
    + 2600 * power(1.25, least(12, l) - 1) * power(1.12, greatest(0, l - 12)))::bigint
  from (select p_stage + (array[0, 5, 10, 14])[p_diff + 1] l) x
$$;

-- One row per player: the best on one stage and difficulty, or with no stage the sum of all their bests.
create function orbs.standings(p_stage integer, p_diff integer) returns table (player_id uuid, name text, hidden boolean, score bigint, at timestamptz)
language sql stable security definer set search_path = '' as $$
  select p.id, p.name, p.hidden, sum(s.score)::bigint, max(s.created_at) from orbs.stage_scores s join orbs.players p on p.id = s.player_id
  where p_stage is null or (s.stage = p_stage and s.diff = p_diff) group by p.id
$$;
create function orbs.stage_rank(p_player uuid, p_stage integer, p_diff integer) returns json language sql stable security definer set search_path = '' as $$
  with b as (select * from orbs.standings(p_stage, p_diff) where not hidden or player_id = p_player)
  select json_build_object('rank', (select count(*) + 1 from b x where x.score > m.score), 'score', m.score) from b m where m.player_id = p_player
$$;

create function public.orbs_stage_submit(p_run uuid, p_token text, p_name text, p_stage integer, p_diff integer, p_score integer, p_seconds integer) returns json
language plpgsql security definer set search_path = '' as $$
declare r orbs.runs; pl orbs.players; h bytea; e text; old integer; n text := btrim(regexp_replace(coalesce(p_name, ''), '\s+', ' ', 'g'));
begin
  if p_token is null or char_length(p_token) not between 32 and 100 then return json_build_object('error', 'bad_run'); end if;
  if p_stage is null or p_diff is null or p_score is null or p_seconds is null or p_stage not between 1 and 12 or p_diff not between 0 and 3
    or p_score < 1 or p_seconds < 1 or p_seconds > 3600 or p_score > orbs.max_stage_score(p_stage, p_diff, p_seconds) then return json_build_object('error', 'bad_run'); end if;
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
  select score into old from orbs.stage_scores where player_id = pl.id and stage = p_stage and diff = p_diff;
  insert into orbs.stage_scores as t (player_id, stage, diff, score, seconds) values (pl.id, p_stage, p_diff, p_score, p_seconds)
    on conflict (player_id, stage, diff) do update set score = excluded.score, seconds = excluded.seconds, created_at = now() where excluded.score > t.score;
  return json_build_object('name', pl.name, 'best', old is null or p_score > old, 'stage', orbs.stage_rank(pl.id, p_stage, p_diff), 'all', orbs.stage_rank(pl.id, null, null));
end $$;

create function public.orbs_stage_top(p_stage integer default null, p_diff integer default 0, p_token text default null) returns json
language plpgsql stable security definer set search_path = '' as $$
declare me orbs.players;
begin
  if p_token is not null then select * into me from orbs.players where token_hash = extensions.digest(p_token, 'sha256'); end if;
  return json_build_object(
    'top', coalesce((select json_agg(json_build_object('name', t.name, 'score', t.score, 'me', t.player_id = me.id) order by t.score desc, t.at) from (
      select * from orbs.standings(p_stage, p_diff) where not hidden order by score desc, at limit 20) t), '[]'::json),
    'name', me.name, 'me', case when me.id is not null then orbs.stage_rank(me.id, p_stage, p_diff) end);
end $$;

revoke all on function orbs.max_stage_score(integer, integer, integer), orbs.standings(integer, integer), orbs.stage_rank(uuid, integer, integer) from public, anon, authenticated;
revoke all on function public.orbs_stage_submit(uuid, text, text, integer, integer, integer, integer), public.orbs_stage_top(integer, integer, text) from public;
grant execute on function public.orbs_stage_submit(uuid, text, text, integer, integer, integer, integer), public.orbs_stage_top(integer, integer, text) to anon, authenticated;
