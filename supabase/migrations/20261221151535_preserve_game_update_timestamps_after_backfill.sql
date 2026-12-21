ALTER TABLE public.games DISABLE TRIGGER games_set_updated_at;

UPDATE public.games
SET updated_at = created_at
WHERE updated_at IS DISTINCT FROM created_at;

ALTER TABLE public.games ENABLE TRIGGER games_set_updated_at;
