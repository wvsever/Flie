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
| `npm run dev` | Builds the frontend, applies local D1 migrations and serves the app and API on http://localhost:8787. |
| `npm run dev:web` | Angular dev server on http://localhost:4200 with `/api` proxied to `npm run dev -w backend`. |
| `npm run db:migrate:local` / `npm run db:seed:local` | Apply migrations from `database/migrations` and the synthetic seed to the local D1 database in `backend/.wrangler/`. |

Delete `backend/.wrangler/` to reset local data.

## Repository layout

`frontend/` holds the Angular PWA. `backend/src/domain` and `backend/src/application` hold portable rules, use cases and ports; `backend/src/worker` holds HTTP routing and the D1/R2 adapters; `backend/test` holds the backend suite. `database/migrations` holds ordered SQLite migrations and `database/seed` synthetic data. `contracts/openapi.yaml` is the API contract; a backend test fails if it and the Worker's route table disagree. `infrastructure/wrangler.example.jsonc` is the template for a company's own deployment.

## Request routing and headers

The Worker serves static assets and the API from one origin. `run_worker_first` sends every `/api` and `/api/*` request to the Worker, which answers unknown API paths with a JSON problem (404 or 405), never the application shell. Other paths are static assets with single-page-application fallback. API responses carry `Cache-Control: no-store`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: no-referrer` and an `x-request-id`.

`frontend/public/_headers` sets a Content-Security-Policy for static assets. Scripts are restricted to `'self'`; styles allow `'unsafe-inline'` because Angular injects component styles at runtime and a static host cannot issue nonces. Critical-CSS inlining is disabled because it emits an inline event handler. The policy denies camera, microphone and geolocation until a ticket that needs them (U1, T1) enables them for the app's own origin.

## Cloudflare target
Use distinct dev/staging/production resources. Start from `infrastructure/wrangler.example.jsonc`, which has placeholder resource IDs, the `assets`, `DB` and `FILES` bindings and staging and production environments. Keep the filled-in copy outside the repository. Never commit real resource credentials. Create private EU-jurisdiction storage if required, validate actual processing locations separately. Avoid enabling public R2 access.

## CI/CD
Planned in ticket A2. PR CI: format, lint, type-check, Worker and Angular unit tests and Worker build, local integration tests, Angular build and Playwright smoke tests. Pin GitHub Actions to reviewed versions/commit SHAs and use minimal token permissions; no secrets on untrusted fork PRs. Deployment separate from CI, with protected environment approval and narrowly scoped credentials. Test migrations on a disposable database; backup and plan rollback before production. Verify deployment health and revert code safely, considering schema compatibility.

## Operational limits
Check current official limits and set conservative monitoring thresholds. Free quotas may hard-fail and R2 can incur billable overages. Evaluate CPU for auth/signing, D1 query efficiency, photo size, storage, upload operations and account-wide limits. Establish retention, backup and restoration costs; no assumption of free production availability. For statutory registration, provide direct official fallback in the app and operating procedure.
