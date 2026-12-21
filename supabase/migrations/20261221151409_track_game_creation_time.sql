ALTER TABLE public.games
  ADD COLUMN IF NOT EXISTS created_at timestamptz;

UPDATE public.games
SET created_at = updated_at
WHERE created_at IS NULL;

ALTER TABLE public.games
  ALTER COLUMN created_at SET DEFAULT now();

ALTER TABLE public.games
  ALTER COLUMN created_at SET NOT NULL;

CREATE INDEX IF NOT EXISTS games_created_at_desc_idx
  ON public.games (created_at DESC);

COMMENT ON COLUMN public.games.created_at IS
  'Immutable creation timestamp used by the Newly Added section.';
