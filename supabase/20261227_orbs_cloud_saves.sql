-- Orbs 4.6: one saved game per KOBS account. Uses the same sign-in as Realms; nothing of Realms is changed.
create table orbs.saves (
  user_id uuid primary key references auth.users on delete cascade,
  data jsonb not null check (jsonb_typeof(data) = 'object' and pg_column_size(data) <= 32768),
  version integer not null default 1,
  updated_at timestamptz not null default now()
);
alter table orbs.saves enable row level security;
revoke all on orbs.saves from public, anon, authenticated;

-- The signed-in player, or null for visitors and for Realms guests, who have no email to come back with.
create function orbs.member() returns uuid language sql stable set search_path = '' as $$
  select case when coalesce((auth.jwt() ->> 'is_anonymous')::boolean, false) then null else auth.uid() end
$$;

create function public.orbs_save_get() returns json language plpgsql stable security definer set search_path = '' as $$
declare u uuid := orbs.member(); r orbs.saves;
begin
  if u is null then return json_build_object('error', 'signed_out'); end if;
  select * into r from orbs.saves where user_id = u;
  return json_build_object('version', coalesce(r.version, 0), 'data', r.data, 'at', r.updated_at);
end $$;

-- p_base is the version this phone last saw. If another phone saved since, nothing is written and the newer save comes back.
create function public.orbs_save_put(p_data jsonb, p_base integer) returns json language plpgsql security definer set search_path = '' as $$
declare u uuid := orbs.member(); r orbs.saves; v integer;
begin
  if u is null or not exists (select 1 from auth.users where id = u) then return json_build_object('error', 'signed_out'); end if;
  if p_data is null or p_base is null or p_base < 0 or jsonb_typeof(p_data) <> 'object' or jsonb_typeof(p_data -> 'S') is distinct from 'object' or octet_length(p_data::text) > 24000 then return json_build_object('error', 'bad_save'); end if;
  if p_base = 0 then
    insert into orbs.saves (user_id, data) values (u, p_data) on conflict (user_id) do nothing returning version into v;
  else
    update orbs.saves set data = p_data, version = version + 1, updated_at = now() where user_id = u and version = p_base returning version into v;
  end if;
  if v is not null then return json_build_object('version', v); end if;
  select * into r from orbs.saves where user_id = u;
  return json_build_object('error', 'newer', 'version', coalesce(r.version, 0), 'data', r.data, 'at', r.updated_at);
end $$;

-- Deletes the saved game, and the whole KOBS account too unless Realms still uses it.
create function public.orbs_account_delete() returns json language plpgsql security definer set search_path = '' as $$
declare u uuid := orbs.member(); shared boolean;
begin
  if u is null then return json_build_object('error', 'signed_out'); end if;
  delete from orbs.saves where user_id = u;
  shared := exists (select 1 from public.players where user_id = u) or exists (select 1 from public.accounts where user_id = u)
    or exists (select 1 from public.crystal_transactions where user_id = u) or exists (select 1 from public.account_skins where user_id = u)
    or exists (select 1 from public.radio_admins where user_id = u);
  if not shared then delete from auth.users where id = u; end if;
  return json_build_object('kept', shared);
end $$;

revoke all on function orbs.member() from public, anon, authenticated;
revoke all on function public.orbs_save_get(), public.orbs_save_put(jsonb, integer), public.orbs_account_delete() from public, anon;
grant execute on function public.orbs_save_get(), public.orbs_save_put(jsonb, integer), public.orbs_account_delete() to authenticated;
