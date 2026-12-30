-- PROPOSED: apply only after explicit approval, development first.
BEGIN;
CREATE TABLE public.invitation_rate_limits (
 user_id uuid PRIMARY KEY REFERENCES public.profiles(user_id) ON DELETE CASCADE,
 window_started_at timestamptz NOT NULL DEFAULT clock_timestamp(),
 attempts integer NOT NULL DEFAULT 0 CHECK (attempts BETWEEN 0 AND 5),
 blocked_until timestamptz
);
ALTER TABLE public.invitation_rate_limits ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.invitation_rate_limits FROM PUBLIC;
-- Reserve an attempt atomically before parsing or redeeming a code.
-- Count all attempts, including successes, to avoid concurrent failure-accounting races.
CREATE FUNCTION public.pk_reserve_invitation_attempt(p_user uuid)
RETURNS integer LANGUAGE plpgsql SECURITY INVOKER SET search_path = pg_catalog AS $$
DECLARE r public.invitation_rate_limits%ROWTYPE; t timestamptz;
BEGIN
 INSERT INTO public.invitation_rate_limits(user_id) VALUES(p_user) ON CONFLICT DO NOTHING;
 SELECT * INTO STRICT r FROM public.invitation_rate_limits WHERE user_id=p_user FOR UPDATE;
 t := clock_timestamp();
 IF r.blocked_until > t THEN RETURN greatest(1,ceil(extract(epoch FROM r.blocked_until-t))::integer); END IF;
 IF r.window_started_at + interval '15 minutes' <= t OR r.blocked_until IS NOT NULL THEN
  r.window_started_at := t; r.attempts := 0; r.blocked_until := NULL;
 END IF;
 r.attempts := r.attempts + 1;
 IF r.attempts = 5 THEN r.blocked_until := t + interval '15 minutes'; END IF;
 UPDATE public.invitation_rate_limits SET window_started_at=r.window_started_at,attempts=r.attempts,blocked_until=r.blocked_until WHERE user_id=p_user;
 RETURN 0;
END;
$$;
REVOKE ALL ON FUNCTION public.pk_reserve_invitation_attempt(uuid) FROM PUBLIC;
COMMIT;
