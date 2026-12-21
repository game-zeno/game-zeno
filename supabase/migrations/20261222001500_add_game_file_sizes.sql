alter table public.games
  add column if not exists file_size text null,
  add column if not exists file_size_checked_at timestamptz null;

comment on column public.games.file_size is
  'Verified download archive size reported by the destination file host; null when unavailable.';
comment on column public.games.file_size_checked_at is
  'Timestamp when the destination page was last checked for a reported file size.';
