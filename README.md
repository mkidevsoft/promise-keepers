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

## Phase 2C — Administrator interface

Open `/admin` and select Manage classes, or visit `/admin/classes`. The server page requires administrator access and all mutations use the existing protected Phase 2B APIs. Class details, members and invitations are tabs on a single management page. No new dependencies or database migrations are required. Preserve `.env.local` and `.git` when extracting this release into the existing Git checkout. Do not rerun migration 0002.

Run `npm ci`, `npm test`, `npm run typecheck`, `npm run build`, then `npm run dev`. Verify the following on the development database:

- Administrator can open the page; signed-out users and ordinary members cannot.
- Create a test class, search for it, edit its description, archive and reactivate it.
- Search for an eligible registered user, assign them, remove them and reactivate their membership. Check duplicate assignment is disabled.
- Generate an invitation with 7 days and 30 uses; copy it before leaving the tab. Verify the history does not expose plaintext. Revoke it and confirm the status.
- Archive a class and verify new assignments and invitations are disabled. Verify API enforcement separately.
- Check narrow mobile layout, keyboard navigation and error messages.
- Test actual redemption using the existing join API and a separate verified member; member UI is Phase 2D. Test expired, revoked, exhausted and concurrent redemption separately.

Known limitations: persistent invitation rate limiting and live concurrency tests remain outstanding. This release uses the existing server-side authorization model (database owner bypasses RLS). Removed users can rejoin with a valid invitation. User search returns at most 50 eligible users. Full build and browser acceptance tests must be performed locally; do not treat packaging as proof of runtime correctness.

After validation, review `git status` and staged files (never commit credentials), commit with `git commit -m "Phase 2C: Administrator class management interface"` and push to the existing `promise-keepers-phase2-classes` branch. Do not initialize a new repository.

## Phase 2D — Member interface

This release extends the validated Phase 2C archive. No new migration or dependency is required. Do not rerun migrations 0001 or 0002 on the existing development database.

### Routes
- `/dashboard`: personal active class count, class links and join action.
- `/classes`: active memberships and invitation enrollment form.
- `/classes/[id]`: protected class details and active member names, with a Phase 3 reading-plan placeholder.

Member pages and member class APIs use membership-scoped access even for administrators; administrators retain broader access through `/admin/classes` and `/api/admin/classes`. Unknown, archived or unauthorized classes are unavailable. The invitation form accepts lowercase and optional spaces/hyphens, submits the normalized 12-character code, and redirects after success. Unavailable and duplicate codes intentionally share a generic message. No invitation code is persisted by the UI. Existing server-side redemption and authorization remain authoritative.

### Install in the existing Git-connected project (Git Bash)
Stop the dev server. Confirm `git status` is clean and `git branch --show-current` reports `promise-keepers-phase2-classes`. Preserve `.git` and `.env.local`; extract the release into the project root:

```bash
unzip -o ~/Downloads/promise-keepers-phase2d-member.zip -d .
npm ci
npm test
npm run typecheck
npm run build
npm run dev
```

Use the existing development Neon environment only. Open http://localhost:3000/dashboard.

### Acceptance checks
Use a verified regular member account and a separate administrator browser session. Create disposable development classes and codes, including a one-use code. Never use production data.

- [ ] Install, unit tests (13 expected), typecheck and production build pass.
- [ ] Member with no classes sees an empty state and join action.
- [ ] Admin-assigned class appears in dashboard and My Classes.
- [ ] Valid code joins a second class and opens its details; reload preserves membership.
- [ ] Lowercase and hyphenated code works; malformed code is rejected.
- [ ] Duplicate enrollment does not increment invitation usage.
- [ ] Revoked, exhausted and expired codes cannot enroll a new member (expiry may require waiting or a controlled development fixture).
- [ ] Nonmember cannot access another class by direct URL or GET API; anonymous access denied.
- [ ] Removed member loses access; valid invitation can restore membership.
- [ ] Archived class disappears and is inaccessible; reactivation restores active memberships.
- [ ] Roster shows active eligible member names only, no emails.
- [ ] Administrator interface remains functional; administrator member view lists only own memberships.
- [ ] Mobile emulation at 320, 390, 430 and 768 px; keyboard navigation and error announcements work.

Concurrent redemption and persistent rate limiting are Phase 2E work. The package was unit-tested locally in the build environment, but full dependency-based typecheck, Next build, live database integration and browser tests must be performed by the operator.

After validation, review staged files for secrets before committing:

```bash
git add .
git diff --cached --stat
git diff --cached --name-only
git commit -m "Phase 2D: Implement member class interface"
git push origin promise-keepers-phase2-classes
```

# Phase 2E — Security candidate (supersedes earlier installation notes)

**Do not switch to this release until migration 0003 is approved and applied on development.** Existing Phase 2D remains usable. Production unchanged. New join route fails closed if the rate-limit function is missing. Migration: `db/migrations/0003_promise_keepers_security.sql`. Never rerun 0001/0002 on development.

New features: persistent per-account atomic attempt reservation, 429/Retry-After, admin-only reset endpoint, strict same-origin class mutations, bounded JSON bodies (16 KiB), baseline response headers. Counts all submitted attempts, not just failures. See `docs/SECURITY.md` for detailed audit limitations and integration test steps.

Install into existing Git checkout after committing Phase 2D and preserving `.env.local`. Run `npm ci`, `npm test` (21 tests), `npm run typecheck`, `npm run build`, `npm audit`, then `npm run dev`. Unit tests passed during packaging; offline dependency installation failed, so full build/typecheck and dependency audit are pending. No live migration or concurrent integration test performed. No new dependencies. Do not deploy to production yet.
