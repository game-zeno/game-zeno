create table if not exists public.gamezeno_access (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  checked_at timestamptz not null default now(),
  expires_at timestamptz not null
);
create index if not exists gamezeno_access_expires_idx on public.gamezeno_access(expires_at);
alter table public.gamezeno_access enable row level security;
drop policy if exists "Users can read their own current access grant" on public.gamezeno_access;
create policy "Users can read their own current access grant"
  on public.gamezeno_access for select to authenticated
  using (user_id = (select auth.uid()) and expires_at > now());
revoke all on public.gamezeno_access from anon;
grant select on public.gamezeno_access to authenticated;
grant all on public.gamezeno_access to service_role;

drop policy if exists "Public can read game catalogue" on public.games;
drop policy if exists "Members and admin can read game catalogue" on public.games;
create policy "Members and admin can read game catalogue"
  on public.games for select to authenticated
  using (
    public.gamezeno_is_admin()
    or exists (
      select 1 from public.gamezeno_access a
      where a.user_id = (select auth.uid())
        and a.expires_at > now()
    )
  );
revoke select on public.games from anon;
grant select on public.games to authenticated,service_role;
