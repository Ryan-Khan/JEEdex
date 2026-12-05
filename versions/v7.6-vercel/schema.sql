-- Run once in a Supabase project's SQL editor. No service-role key in the website.
begin;
create table if not exists public.jee_profiles (
 user_id uuid primary key references auth.users(id) on delete cascade,
 member_id uuid not null unique default gen_random_uuid(),
 cat_coat integer not null default floor(random()*144)::integer check(cat_coat between 0 and 143),
 created_at timestamptz not null default now()
);
alter table public.jee_profiles enable row level security;
revoke all on public.jee_profiles from public,anon,authenticated;
grant select on public.jee_profiles to authenticated;
create policy jee_profile_read on public.jee_profiles for select to authenticated using ((select auth.uid())=user_id);
-- Only trusted SQL assigns the coat and member ID. No client INSERT, UPDATE or DELETE.
create or replace function public.jee_my_profile() returns public.jee_profiles
language plpgsql security definer set search_path='' as $$
declare result public.jee_profiles; uid uuid := auth.uid();
begin
 if uid is null then raise exception 'Authentication required'; end if;
 insert into public.jee_profiles(user_id) values(uid) on conflict(user_id) do nothing;
 select * into result from public.jee_profiles where user_id=uid;
 return result;
end; $$;
revoke all on function public.jee_my_profile() from public,anon,authenticated;
grant execute on function public.jee_my_profile() to authenticated;
create table if not exists public.jee_progress (
 user_id uuid primary key references auth.users(id) on delete cascade,
 snapshot jsonb not null check(jsonb_typeof(snapshot)='object' and octet_length(snapshot::text)<=2000000),
 updated_at timestamptz not null default now()
);
alter table public.jee_progress enable row level security;
revoke all on public.jee_progress from public,anon,authenticated;
grant select,insert,update on public.jee_progress to authenticated;
create policy jee_progress_read on public.jee_progress for select to authenticated using ((select auth.uid())=user_id);
create policy jee_progress_insert on public.jee_progress for insert to authenticated with check ((select auth.uid())=user_id);
create policy jee_progress_update on public.jee_progress for update to authenticated using ((select auth.uid())=user_id) with check ((select auth.uid())=user_id);
create or replace function public.jee_touch_progress() returns trigger language plpgsql set search_path='' as $$ begin new.updated_at=now();return new;end;$$;
create trigger jee_touch_progress before update on public.jee_progress for each row execute function public.jee_touch_progress();
commit;
