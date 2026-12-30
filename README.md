# Promise Keepers — Phase 1 (Neon Auth)

Bible reading community foundation. Next.js App Router, TypeScript, Neon Auth and PostgreSQL. No default classes, plans or accounts are seeded. This replaces the earlier custom JWT scaffold.

## Development setup

1. Install Node.js 22+ and npm. Extract this ZIP and open the `promise-keepers` folder.
2. Run `npm install`. The Neon Auth and UI packages follow the current upstream package names; after successful installation and validation, commit the generated `package-lock.json` and pin the resolved SDK versions. Do not deploy untested dependency updates.
3. Copy `.env.example` to `.env.local` (`Copy-Item .env.example .env.local` in PowerShell). In [Neon Console](https://console.neon.tech/app/projects/icy-glade-57824638/branches/br-empty-bonus-bm097jfc), select **development**, database `neondb`, and copy its connection string into `DATABASE_URL`. Never use production credentials. Generate the cookie secret with `node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"`. Replace the placeholder. The development Auth URL is already supplied. Keep all three variables server-only; never commit `.env.local`.
4. Run `npm test`, `npm run typecheck`, `npm run build`, then `npm run dev`. Visit http://localhost:3000.
5. Register a test account, verify its email with the OTP, and sign in. The first protected request creates a member profile. Use the Auth UI for sign-out and password recovery.
6. To promote your own verified development account, run `npm run admin:bootstrap -- your@email.example --confirm-development`. This is a trusted operator-only command, not a public API. It checks the development compute hostname; if Neon changes that hostname, verify it in the console before updating the guard. No default password is created. Revisit `/admin` after promotion.

## Database

Project `icy-glade-57824638`, organization `org-steep-dust-42686633`, development branch `br-empty-bonus-bm097jfc`. Migration `db/migrations/0001_promise_keepers_profiles.sql` was already applied and verified on this branch. **Do not rerun it** there. For a fresh branch, review and apply it once only after confirming the target and Neon Auth schema. No automatic migrations or schema push are configured. Production is not a target of this release.

`public.profiles` references `neon_auth.user.id`. Role defaults to member. RLS is enabled without client policies; the trusted server database owner bypasses RLS. Server code validates the session, checks the current verified/non-banned identity, initializes a profile without accepting client roles, and checks active status and role on every protected page/API. For production, review grants and adopt a least-privilege runtime role; keep bootstrap credentials separate. No admin management mutations are exposed in Phase 1. The auth proxy delegates session, OTP and password recovery to Neon Auth.

## Routes

`/`, `/auth/sign-up`, `/auth/sign-in`, `/auth/forgot-password`, `/auth/reset-password`, `/auth/sign-out`, `/dashboard`, `/profile`, `/admin`, `/api/me`, `/api/admin/status`. Additional auth views are supplied by the SDK. `/denied` handles unauthorized accounts. API endpoints return 401/403 as appropriate.

## GitHub and Vercel

Create a GitHub repository, commit the extracted folder contents (including the lockfile generated after validation), and push. Import it into Vercel as a Next.js project. Set the three environment variables for a development/preview deployment at build and runtime. Add the exact deployment origin to **development** Neon Auth trusted origins in the Neon console. Do not connect production or enable production deployment until the acceptance tests pass. The CI workflow runs tests, typecheck and build with dummy build-only environment values; no live DB access is intended. Use separate credentials and cookie secrets for each environment.

## Acceptance tests (manual, not yet executed)

- Register a unique test email, receive OTP, verify, sign in; confirm member profile and dashboard.
- Unverified login must fail; duplicate registration and invalid OTP must fail safely.
- Anonymous `/dashboard` redirects; `/api/me` and `/api/admin/status` return 401.
- Member `/admin` denied and `/api/admin/status` returns 403. Promote verified test account via bootstrap and confirm admin access.
- Set test profile inactive through an authorized development-only operator action and confirm both dashboards and APIs deny access; restore after testing.
- Request password recovery, complete reset, verify old password and previous sessions no longer work; test sign-out.
- Verify responsive layout and keyboard navigation. Confirm no production writes and no automatic classes.

## Validation status

Six permission unit tests passed using Node 22. TypeScript syntax was checked using the globally installed compiler parser. npm registry DNS was unavailable in the generation environment, so dependencies could not be installed, a lockfile could not be generated, and full typecheck/build and live browser/authentication tests were not performed. SDK integration is based on upstream documentation and must be validated against installed versions. This is a complete source candidate, not a certified production release.

SDK references: https://github.com/neondatabase/neon-js/blob/main/packages/auth/NEXT-JS.md and https://github.com/neondatabase/neon-js/blob/main/packages/auth-ui/README.md.

## Phase 2B backend checkpoint
Use existing development `.env.local`. Migration 0002 is already applied; do not rerun it. Run `npm ci`, `npm test`, `npm run typecheck`, `npm run build`, `npm run dev` on Node 22+. Legacy pre-Neon authentication source is preserved as inert text in `legacy-phase1`; old login/register pages redirect to Neon Auth and obsolete API handlers are removed. No new dependencies.

API (authenticated JSON): GET/POST `/api/admin/classes` (name, description); GET/PATCH `/api/admin/classes/{id}` (name, description, is_active); GET/POST `/api/admin/classes/{id}/members` (userId); DELETE `/api/admin/classes/{id}/members/{userId}`; GET/POST `/api/admin/classes/{id}/invitations` (days, maxUses); DELETE `/api/admin/classes/{id}/invitations/{invitationId}`; GET `/api/admin/users?q=search`; GET `/api/classes`; GET `/api/classes/{id}`; POST `/api/classes/join` (code).

Codes are case insensitive and shown only at creation. Removed members can rejoin with a valid code; revoke codes if needed. Archiving blocks member access and enrollment; reactivation restores access. Users must sign in once to initialize profiles before assignment. Persistent rate limiting and live concurrent redemption tests are outstanding. Do not deploy publicly. No new UI yet. Offline dependency installation failed due to missing npm cache; full typecheck/build not verified.

Smoke test: sign in as admin and visit `/api/admin/classes` (expected [] if empty). In browser console: `fetch('/api/admin/classes',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:'Test class'})}).then(r=>r.json()).then(console.log)`. Use returned ID to test invitations and assignment. Test separate verified member session for join, admin denial, unrelated class denial, duplicate joins, expired/revoked/exhausted codes and archived classes. Archive test classes afterward. Never use production.
