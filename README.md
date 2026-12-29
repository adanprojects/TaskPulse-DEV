# TaskPulse

TaskPulse is a TypeScript and React productivity application developed as a university project. Its code includes task and project management, calendar views, time tracking, notes, and integrations for Supabase, Google Calendar and Gemini. This development repository preserves its original history and is being maintained as an open-source project.

**Status:** experimental. A production build and the focused offline tests below pass, but the complete application, integrations, accessibility and security have not been independently verified for a public deployment. This repository does not currently contain a complete, reproducible Supabase schema, migration set or row-level security policies; a fresh backend cannot yet be provisioned from this repository alone.

## Requirements

- Node.js 20 and npm (CI target; the current local build was also checked with Node 23).
- For runtime features: an isolated Supabase project with the schema and access policies this application expects. The required database setup is not yet provided here.
- Optional integrations require their own setup. Google Calendar and Gemini functionality has not been verified in this release.

## Local setup

```sh
git clone https://github.com/adanprojects/TaskPulse-DEV.git
cd TaskPulse-DEV
npm ci --ignore-scripts
cp .env.example .env.local
# Edit .env.local and provide your isolated Supabase URL and public/anon key.
npm run dev
```

Open <http://localhost:8080>. The app now fails clearly at startup when either Supabase value is missing; it no longer falls back to the original project's endpoint. A project URL and public key alone do **not** create the required tables, authentication configuration, storage or row-level security. Until the backend setup is documented and tested, use an isolated disposable project and do not enter real personal data.

Vite embeds `VITE_` variables in client-side code. Set only a Supabase **public/anon** key here; never put service-role keys, passwords or other secrets in these variables or commit `.env.local`. A public key does not secure a backend by itself: configure and independently verify access policies.

## Build and tests

```sh
npm run typecheck
npm run build
npx vitest run --config vitest.oss.config.ts
```

The focused tests exercise recurrence, timer integration and Supabase configuration without connecting to a backend. The older broader test configurations include integration setup and cleanup that can access a configured Supabase project; inspect them before running and use a disposable environment. Historical test reports and the previous README's completion or compliance claims are not current verification. The full `npm run lint` currently reports 139 errors and 47 warnings, down from 213 errors and 46 warnings. Most remaining errors concern explicit `any` types. Typechecking and the focused tests run in CI.

## Security and privacy

This code has not received a complete security review. In particular, the current Gemini integration stores a user-supplied API key in application settings and invokes the API from the browser. Do not use a production key or deploy this integration until its storage, access policies and threat model have been reviewed. Google Calendar authorization and backend isolation also need review.

Earlier public Git history contains an original Supabase project URL and anonymous key. Removing the current fallback does not remove historical values or secure that hosted project; the project owner should inspect its current access policies and rotate credentials where appropriate.

## Contributions

Issues and focused pull requests are welcome. Explain the problem, include reproduction steps and tests where appropriate, and avoid including personal data or credentials. See [CONTRIBUTING.md](CONTRIBUTING.md).

## Licence

The project source is offered under the [MIT licence](LICENSE). Dependencies and generated or third-party components retain their own licences; their provenance and redistribution requirements still need a full audit. The licence does not grant rights to third-party services or user data.
