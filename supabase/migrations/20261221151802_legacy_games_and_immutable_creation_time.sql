ALTER TABLE public.games DISABLE TRIGGER games_set_updated_at;

UPDATE public.games
SET created_at = '1970-01-01 00:00:00+00'::timestamptz;

ALTER TABLE public.games ENABLE TRIGGER games_set_updated_at;

CREATE OR REPLACE FUNCTION public.set_game_updated_at()
RETURNS trigger
LANGUAGE plpgsql
SET search_path TO ''
AS $function$
BEGIN
  NEW.created_at = OLD.created_at;
  NEW.updated_at = now();
  RETURN NEW;
END;
$function$;

COMMENT ON COLUMN public.games.created_at IS
  'Immutable creation timestamp used by the Newly Added section. Existing legacy rows use the 1970 baseline because historical creation timestamps were not recorded.';
