-- Private membership cache populated by scheduled Apps Script synchronization.
create table public.google_group_memberships (
  group_email text not null check (group_email in ('game-zeno-pc-games@googlegroups.com', 'gzpcgames@googlegroups.com', 'preinstalledgamezeno@googlegroups.com', 'prebundlegz@googlegroups.com', 'prebundlegamezeno@googlegroups.com')),
  member_email text not null check (member_email = lower(trim(member_email))),
  member_role text not null,
  sync_id uuid not null,
  synced_at timestamptz not null default now(),
  primary key (group_email, member_email)
);
create index google_group_memberships_email_idx on public.google_group_memberships (member_email);

create table public.google_group_sync_state (
  group_email text primary key check (group_email in ('game-zeno-pc-games@googlegroups.com', 'gzpcgames@googlegroups.com', 'preinstalledgamezeno@googlegroups.com', 'prebundlegz@googlegroups.com', 'prebundlegamezeno@googlegroups.com')),
  last_attempt_at timestamptz not null default now(),
  last_synced_at timestamptz,
  member_count integer not null default 0 check (member_count >= 0),
  last_error text,
  sync_id uuid
);

alter table public.google_group_memberships enable row level security;
alter table public.google_group_sync_state enable row level security;
revoke all on table public.google_group_memberships from anon, authenticated;
revoke all on table public.google_group_sync_state from anon, authenticated;
grant all on table public.google_group_memberships to service_role;
grant all on table public.google_group_sync_state to service_role;
comment on table public.google_group_memberships is 'Private service-role-only cache of direct members in the approved Game Zeno Google Groups.';
comment on table public.google_group_sync_state is 'Per-group sync health; access checks fail closed when a group cache is stale or its last sync failed.';
