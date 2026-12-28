-- Promise Keepers Phase 1: REVIEW ONLY
-- Target: icy-glade-57824638 / br-empty-bonus-bm097jfc / neondb
-- Verify branch externally before execution. Do not run on production.
BEGIN;

CREATE TABLE public.profiles (
    user_id uuid PRIMARY KEY REFERENCES neon_auth."user"(id) ON DELETE CASCADE,
    role text NOT NULL DEFAULT 'member' CHECK (role IN ('member', 'admin')),
    is_active boolean NOT NULL DEFAULT true,
    created_at timestamptz NOT NULL DEFAULT now(),
    updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE FUNCTION public.pk_set_profile_updated_at()
RETURNS trigger LANGUAGE plpgsql SET search_path = pg_catalog AS $$
BEGIN
    NEW.updated_at := now();
    RETURN NEW;
END;
$$;

CREATE TRIGGER pk_profiles_updated_at
BEFORE UPDATE ON public.profiles
FOR EACH ROW EXECUTE FUNCTION public.pk_set_profile_updated_at();

-- No direct public access. Use trusted server-side database access only.
REVOKE ALL ON TABLE public.profiles FROM PUBLIC;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
-- No client policies: ordinary non-owner roles are denied by default.
-- The trusted table owner can bypass RLS; enforce authorization in the server.
COMMIT;
