# Deployment and local development

Construction companies can use the [AI-assisted deployment plan](company-deployment.md) to prepare their own Cloudflare or portable cloud installation.

## Local development

Everything below runs locally against emulated D1 and R2. It needs no Cloudflare account, credentials or network access after installation. Toolchain choices are recorded in [ADR 0003](adr/0003-scaffold-toolchain.md).

**Prerequisites:** Node.js 22.23.5 (see `.nvmrc`; 22.22.3+ or 24.15+ work). `npm ci` works with npm 10.9 or 11. Adding or upgrading dependencies needs npm 11 (`npx npm@11.21.3 install <package>`), because npm 10 crashes while resolving this tree.

```sh
npm ci                          # install exactly the locked dependency tree
npm run check                   # format, lint, type checks, both unit suites, both builds, smoke test
```

| Command | What it does |
|---|---|
| `npm test` | Backend suite (Vitest in workerd with local D1/R2), then the Angular suite (Vitest with jsdom). Each fails if it finds zero tests. |
| `npm run test -w backend` / `npm run test -w frontend` | One suite only. |
| `npm run typecheck` | Strict TypeScript for the Worker, the Angular app and specs, and the tooling scripts. |
| `npm run lint` / `npm run format:check` | ESLint (strict type-checked and Angular template accessibility rules) and Prettier. |
| `npm run build` | Production Angular PWA to `frontend/dist/frontend/browser`, then a Worker dry-run bundle to `backend/dist`. Nothing is uploaded. |
| `npm run smoke` | Starts `wrangler dev --local` in a throwaway directory and checks health before and after migration, JSON 404s for unknown API paths, SPA fallback, security headers, manifest and icons, and a private R2 put/get/delete. Needs `npm run build` first. |
| `npm run dev` | Builds the frontend, applies local D1 migrations and serves the app and API on http://localhost:8787. Run `npm run db:seed:local` once for the synthetic demo company, members, workers (one without a login, from a subcontractor), projects, sites and assignments, then use a demo account on the sign-in page. |
| `npm run e2e` | Playwright browser tests (mobile and desktop Chromium) against a fresh local database. Needs `npm run build -w frontend`. |
| `npm run dev:web` | Angular dev server on http://localhost:4200 with `/api` proxied to `npm run dev -w backend`. |
| `npm run db:migrate:local` / `npm run db:seed:local` | Apply migrations from `database/migrations` and the synthetic seed to the local D1 database in `backend/.wrangler/`. |

Delete `backend/.wrangler/` to reset local data.

## Repository layout

`frontend/` holds the Angular PWA. `backend/src/domain` and `backend/src/application` hold portable rules, use cases and ports; `backend/src/worker` holds HTTP routing and the D1/R2 adapters; `backend/test` holds the backend suite. `database/migrations` holds ordered SQLite migrations and `database/seed` synthetic data. `contracts/openapi.yaml` is the API contract; a backend test fails if it and the Worker's route table disagree. `infrastructure/wrangler.example.jsonc` is the template for a company's own deployment.

## Request routing and headers

The Worker serves static assets and the API from one origin. `run_worker_first` sends every `/api` and `/api/*` request to the Worker, which answers unknown API paths with a JSON problem (404 or 405), never the application shell. Other paths are static assets with single-page-application fallback. API responses carry `Cache-Control: no-store`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: no-referrer` and an `x-request-id`.

`frontend/public/_headers` sets a Content-Security-Policy for static assets. Scripts are restricted to `'self'`; styles allow `'unsafe-inline'` because Angular injects component styles at runtime and a static host cannot issue nonces. Critical-CSS inlining is disabled because it emits an inline event handler. The policy denies camera, microphone and geolocation until a ticket that needs them (U1, T1) enables them for the app's own origin.

## Sign-in configuration

Locally, `backend/wrangler.jsonc` sets `DEV_SIGN_IN=enabled`, and the sign-in page lists the synthetic demo members. That route only answers on `localhost`, `127.0.0.1` or `[::1]`. Never set the flag in a deployment ([ADR 0004](adr/0004-provider-neutral-sign-in.md)).

Each company chooses its own identity provider; the project selects and recommends none. Before choosing, check that the provider:

- supports OpenID Connect with the authorization code flow and PKCE, and gives each person a stable subject identifier;
- offers a sign-in method every worker can use, for example a phone number, a passkey or a username where workers have no company email address;
- can require multi-factor authentication for administrators;
- has an account recovery procedure the company can operate, and lets the company remove a person;
- fits the company's budget, data-location and contract requirements at its number of users.

Flie invitations are links that an administrator hands over by any means, so Flie needs no email address for a worker. Deactivating a member in Flie ends their access even if the provider account remains.

A deployment signs in through any OIDC provider that supports the authorization code flow with PKCE. Register a client with the redirect URI `https://<your-host>/api/v1/auth/callback` and the `openid` scope. Set `OIDC_ISSUER` and `OIDC_CLIENT_ID` in the environment's `vars`, and set the secret with `npx wrangler secret put OIDC_CLIENT_SECRET --env <target>` (leave it out for a public client).

To offer several providers ([ADR 0009](adr/0009-several-sign-in-providers.md)), register Flie as a client with each one, using the same redirect URI. Set `OIDC_PROVIDERS` instead of the two variables above, to a JSON array with up to eight entries:

```json
[
  { "id": "first", "name": "First ID", "issuer": "https://first.example.invalid", "clientId": "<client-id>" },
  { "id": "second", "name": "Second ID", "issuer": "https://second.example.invalid", "clientId": "<client-id>" }
]
```

The `id` uses lowercase letters, digits and hyphens. The `name` appears on the button, as in **Sign in with First ID**. Put the client secrets in one secret with `npx wrangler secret put OIDC_CLIENT_SECRETS --env <target>`, as a JSON object keyed by provider id, for example `{ "first": "<secret>" }`. If the list or the secrets cannot be read, the installation offers no provider and the sign-in page says sign-in is not set up. A member signs in with the provider they accepted their invitation with; to change provider, deactivate the member and invite them again.

Account providers that follow the standard, such as Google and Microsoft personal accounts, can be listed directly. Sign in with Apple and Facebook's web login are not supported directly; a company that wants them uses a broker service that presents one standard issuer. No real provider has been tested yet. The first administrator must exist before anyone can invite: insert one row into `users` with role `admin`, then sign in once with an invitation created for that person. A guided bootstrap command is still to do.

## Cloudflare target
Use distinct dev/staging/production resources. Start from `infrastructure/wrangler.example.jsonc`, which has placeholder resource IDs, the `assets`, `DB` and `FILES` bindings and staging and production environments. Keep the filled-in copy outside the repository. Never commit real resource credentials. Create private EU-jurisdiction storage if required, validate actual processing locations separately. Avoid enabling public R2 access.

## CI/CD

`.github/workflows/ci.yml` runs on every pull request and on pushes to `main`. In one job it installs with `npm ci`, then runs `npm audit --audit-level=high`, format, lint, type checks, the repository checks, both unit suites, the build, the smoke test and the Playwright browser tests. If browser tests fail, it uploads their report. Each unit suite fails when a test fails or when it finds no tests. The workflow uses no secrets, its token can only read contents, and every action is pinned to a full commit SHA with the release tag in a comment. Update a pin only after reviewing the new release.

The repository checks (`npm run check:repo`) are:

- `check:docs`: relative links and anchors resolve; every register row has a unique `PREFIX-<uuid v4>` ID with exactly one matching heading on its details page, and no heading lacks a row.
- `check:secrets`: no private keys, common token formats, credentials in URLs, hard-coded secret assignments or forbidden file types (`.env`, `.dev.vars`, certificates, databases, filled-in Wrangler configs). Enable GitHub secret scanning and push protection as well; this check does not replace them.
- `check:licenses`: runtime dependencies use permissive licences. Development tools may use only the reviewed exceptions in [ADR 0003](adr/0003-scaffold-toolchain.md).

`.github/workflows/deploy.yml` deploys only when a maintainer starts it manually from `main`. Staging and production are separate jobs, each bound to a GitHub environment of the same name. Before first use, give each environment required reviewers, the variables `D1_DATABASE_ID`, `R2_BUCKET_NAME`, `PUBLIC_URL`, `OIDC_ISSUER` and `OIDC_CLIENT_ID`, and the secrets `CLOUDFLARE_API_TOKEN` (scoped to Workers, D1 and R2 for that account) and `CLOUDFLARE_ACCOUNT_ID`. The job renders `private-deployments/wrangler.jsonc` from the template, applies D1 migrations, deploys, and checks `/api/v1/health` and a JSON 404. Pull requests never reach these secrets. Restrict both environments to the `main` branch, and import the branch rules in [repository protection](repository-protection.md) so `main` only changes through reviewed pull requests.

## Migrations and rollback

Migrations in `database/migrations` are applied in order and never edited after they reach `main`. A release must work with both the previous and the new schema, because migrations run before the new Worker is live and a rollback restores old code without reverting the schema. Use expand, migrate and contract:

1. **Expand:** add nullable columns, new tables or indexes. Old code ignores them.
2. **Migrate:** ship code that writes both shapes and backfills in bounded batches.
3. **Contract:** drop old columns only in a later release, after no deployed version reads them.

Test each migration on a disposable local database (`npm run smoke` starts from an empty one). Before a production migration, take a D1 Time Travel bookmark (`wrangler d1 time-travel info DB --env production`) and record it with the release.

**To roll back code**, redeploy the previous release, or use `wrangler rollback --env <target>` for the previous Worker version, then run `scripts/verify-health.ts`. **To roll back data**, which is only needed if a migration corrupted it, restore the bookmark with `wrangler d1 time-travel restore`. That discards every write made after the bookmark, so it needs the operator's explicit decision. R2 objects are not versioned by Time Travel; see [ARCHITECTURE.md](../ARCHITECTURE.md#data-and-files).

## Operational limits
Check current official limits and set conservative monitoring thresholds. Free quotas may hard-fail and R2 can incur billable overages. Evaluate CPU for auth/signing, D1 query efficiency, photo size, storage, upload operations and account-wide limits. Establish retention, backup and restoration costs; no assumption of free production availability. For statutory registration, provide direct official fallback in the app and operating procedure.
