# Promise Keepers — Phase 1

Authentication and administrator roles for the Promise Keepers Bible reading community.

## Included
- Member registration and email/password sign-in
- bcrypt password hashing
- Signed HTTP-only session cookies
- `ADMIN` and `MEMBER` roles
- Protected member and administrator pages
- Neon PostgreSQL with Drizzle ORM
- Initial administrator setup script
- Responsive Next.js interface

**No classes are pre-created.** Administrators will create classes in Phase 2.

## Stack
Next.js 15, React 19, TypeScript, Neon PostgreSQL, Drizzle ORM, Tailwind CSS, bcryptjs, jose.

## Requirements
Node.js 20.9+, npm, and a Neon PostgreSQL database.

## Setup
1. Install dependencies: `npm install`
2. Copy `.env.example` to `.env.local`.
3. Set `DATABASE_URL` to your Neon connection string.
4. Set `SESSION_SECRET` to a random value of at least 32 characters. Generate one with `openssl rand -base64 32`.
5. Set `ADMIN_NAME`, `ADMIN_EMAIL`, and a unique `ADMIN_PASSWORD` of at least 14 characters.
6. Create/synchronize the Phase 1 database schema: `npm run db:push`
7. Create the initial administrator: `npm run admin:create`
8. Start the app: `npm run dev`
9. Open http://localhost:3000.

On Windows PowerShell, copy the environment template with:
`Copy-Item .env.example .env.local`

## GitHub and Vercel
1. Extract this ZIP and push the project folder contents to a new GitHub repository.
2. Import that repository into Vercel.
3. Add `DATABASE_URL` and `SESSION_SECRET` under Vercel Project Settings → Environment Variables.
4. Deploy the application.
5. Run `npm run db:push` and `npm run admin:create` from a trusted environment configured with the production database and admin variables. Never put secrets in GitHub or `NEXT_PUBLIC_` variables.

## Security and production readiness
This is a Phase 1 foundation and needs further hardening before broad public use:
- Add login and registration rate limiting and abuse protection.
- Add email verification and password reset.
- Add a documented account recovery process.
- Configure monitoring and database backups.
- Review session invalidation, deployment configuration, and security controls before launch.

Passwords are stored as bcrypt hashes. The session cookie is HTTP-only, SameSite=Lax, and Secure in production. Database and signing secrets are server-side only. Registration always assigns `MEMBER`; the browser cannot choose an administrator role.

## Structure
```text
promise-keepers/
├── app/
│   ├── admin/page.tsx
│   ├── api/auth/login/route.ts
│   ├── api/auth/logout/route.ts
│   ├── api/auth/register/route.ts
│   ├── dashboard/page.tsx
│   ├── login/page.tsx
│   ├── register/page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/auth-form.tsx
├── components/logout-button.tsx
├── db/index.ts
├── db/schema.ts
├── drizzle/0000_create_users.sql
├── lib/auth.ts
├── lib/session.ts
├── scripts/create-admin.ts
├── .env.example
├── drizzle.config.ts
├── next.config.ts
├── package.json
├── README.md
├── tailwind.config.ts
└── tsconfig.json
```

## Roadmap
- Phase 1: Authentication and administrator roles
- Phase 2: Administrator-created classes and membership
- Phase 3: Bible reading plan management
- Phase 4: Daily checklist and individual progress
- Phase 5: Class dashboards and encouragement
- Phase 6: Deployment and production hardening
