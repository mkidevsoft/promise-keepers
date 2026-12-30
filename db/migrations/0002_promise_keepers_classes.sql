-- Already applied to development br-empty-bonus-bm097jfc. Do not rerun there.
BEGIN;
CREATE TABLE public.classes (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), name text NOT NULL CHECK (length(btrim(name)) BETWEEN 1 AND 120), description text NOT NULL DEFAULT '' CHECK (length(description)<=4000), is_active boolean NOT NULL DEFAULT true, created_by uuid REFERENCES public.profiles(user_id) ON DELETE SET NULL, created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now());
CREATE TABLE public.class_memberships (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), class_id uuid NOT NULL REFERENCES public.classes(id) ON DELETE RESTRICT, user_id uuid NOT NULL REFERENCES public.profiles(user_id) ON DELETE CASCADE, status text NOT NULL DEFAULT 'active' CHECK (status IN ('active','removed')), join_method text NOT NULL CHECK (join_method IN ('admin','invitation')), joined_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now(), UNIQUE(class_id,user_id));
CREATE TABLE public.class_invitations (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), class_id uuid NOT NULL REFERENCES public.classes(id) ON DELETE RESTRICT, code_hash text NOT NULL UNIQUE CHECK (code_hash ~ '^[0-9a-f]{64}$'), expires_at timestamptz NOT NULL DEFAULT (now()+interval '7 days'), max_uses integer NOT NULL DEFAULT 30 CHECK (max_uses>0), use_count integer NOT NULL DEFAULT 0 CHECK (use_count>=0 AND use_count<=max_uses), revoked_at timestamptz, created_by uuid REFERENCES public.profiles(user_id) ON DELETE SET NULL, created_at timestamptz NOT NULL DEFAULT now(), CHECK (expires_at>created_at));
CREATE INDEX pk_memberships_user_status_idx ON public.class_memberships(user_id,status);
CREATE INDEX pk_invitations_class_idx ON public.class_invitations(class_id);
CREATE TRIGGER pk_classes_updated_at BEFORE UPDATE ON public.classes FOR EACH ROW EXECUTE FUNCTION public.pk_set_profile_updated_at();
CREATE TRIGGER pk_memberships_updated_at BEFORE UPDATE ON public.class_memberships FOR EACH ROW EXECUTE FUNCTION public.pk_set_profile_updated_at();
ALTER TABLE public.classes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.class_memberships ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.class_invitations ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.classes,public.class_memberships,public.class_invitations FROM PUBLIC;
COMMIT;
