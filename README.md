# DevConnect
A developer networking and portfolio platform based on the supplied Code A Nova 15-day internship brief. React 18 + Vite + Tailwind, Express + TypeScript, PostgreSQL + Prisma, JWT, GitHub OAuth, Cloudinary, Socket.IO, TanStack Query and Zustand.

## Run locally
Install Node.js 22, Git and Docker Desktop (or PostgreSQL). From this folder:

```sh
npm install
# Windows PowerShell: Copy-Item server/.env.example server/.env
# Windows PowerShell: Copy-Item client/.env.example client/.env
# macOS/Linux:
cp server/.env.example server/.env
cp client/.env.example client/.env
# Edit server/.env: generate a unique JWT_SECRET using the command below
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
docker compose up -d
npm exec -w server -- prisma generate
npm exec -w server -- prisma migrate dev --name init
npm run dev
```
Open http://localhost:5173. API health: http://localhost:4000/api/health. Register two accounts in separate browser profiles to exercise networking. For a hosted database, use its PostgreSQL connection string instead of Docker. Do not commit .env files.

## Integrations
GitHub: create an OAuth app in GitHub developer settings, set homepage to http://localhost:5173 and callback to http://localhost:4000/api/github/callback. Enter client ID and secret in server/.env. An existing password account with the same email is not automatically linked.
Cloudinary: put the cloud name, API key and API secret in server/.env. Client compresses avatars before upload; server enforces 2 MB and restricts MIME types. Never expose the secret to the frontend.

## Deployment (provider accounts required)
1. Neon: provision PostgreSQL, copy connection URL into DATABASE_URL. Run `npm exec -w server -- prisma migrate deploy` after committing the migration created locally.
2. Railway: deploy from repository root, build `npm install && npm run build -w server`, start `npm run start -w server`. Set all server environment variables, including CLIENT_URL and SERVER_URL (HTTPS origins, no trailing slash), NODE_ENV=production, JWT_SECRET, and provider credentials. Set CROSS_SITE_COOKIE=true when using separate site domains. Prefer custom subdomains on the same registrable domain because browsers may block third-party cookies. Configure GitHub callback to the production API URL.
3. Vercel: use client as project root, enable access to files outside root for workspaces, set VITE_API_URL to Railway HTTPS origin. Use Vite framework, build `npm run build`, output `dist`. SPA rewrite is included. Confirm dependency installation resolves root workspaces; adjust build to run from repo root if needed.
Provider availability, free quotas and account requirements have not been verified; do not enable billing without approval. Local deployment needs no paid provider.

## Verification
`npm run build` and `npm test` from root. See docs/TESTING.md for limitations and manual checks. Source is delivered as an unverified implementation, not a live hosted application. No dependencies were installed in the authoring environment; no claim of successful compilation, tests or deployment is made. Migration generation is required on first setup.

## Scope notes
Dashboard displays recent posts rather than a popularity-based trending algorithm; suggestions are a simple developer list. Part of page 2 of the brief was not visible. UI styling and these algorithm choices were implementation decisions. OAuth, avatar hosting and production cookies require real credentials and browser testing.
