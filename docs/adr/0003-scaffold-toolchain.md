# ADR 0003 — Scaffold toolchain

Status: accepted for Phase 0 (ticket A1), 29 November 2026. Revisit when a pinned tool reaches end of support.

## Decision

- **One npm workspace** at the repository root with two packages: `frontend` (Angular) and `backend` (domain, application and Worker). One lockfile; every dependency version is pinned exactly.
- **Node.js 22.23.5** (`.nvmrc`), within the range both Angular 22 and Wrangler 4 support. **npm 11.21.3** (`packageManager`). npm 10.9 installs the committed lockfile with `npm ci`, but crashes when it has to resolve the tree afresh (`Cannot read properties of null (reading 'edgesOut')` in arborist peer-set loading). Adding or upgrading a dependency therefore needs npm 11, for example `npx npm@11.21.3 install`.
- **Angular 22.3** with standalone, zoneless, OnPush components, strict TypeScript and strict templates. Angular's service worker (`ngsw-worker.js`, built from `ngsw-config.json`) caches the application shell and icons only; it has no data groups and excludes `/api` from navigation fallback, so API responses are never cached. Since 30 November 2026 the browser registers it with `navigator.serviceWorker.register` once the page has loaded, instead of through `@angular/service-worker`, which nothing else used; that keeps 5.9 kB out of the first download.
- **Vitest 5.1** for both suites: the Angular `unit-test` builder (jsdom) for the frontend, and `@cloudflare/vitest-plugin` 1.10 for the backend, which runs tests inside workerd with Miniflare's local D1 and R2. The older `@cloudflare/vitest-pool-workers` is deprecated and pinned a stale Wrangler with known advisories, so it is not used.
- **Wrangler 4.169** for local development (`wrangler dev --local`), local D1 migrations and the dry-run Worker bundle. Local bindings only; no `remote` bindings and no account credentials. Telemetry is disabled in the committed configuration.
- **Tooling scripts are TypeScript** run directly by Node's built-in type stripping (`node scripts/smoke-local.ts`), type-checked with `erasableSyntaxOnly`.
- **ESLint 10** with `typescript-eslint` strict type-checked rules and `angular-eslint` template accessibility rules; **Prettier** for formatting.

## Consequences

Contributors need Node 22.22.3 or later; changing dependencies needs npm 11. Tests that need D1 or R2 run against the same workerd runtime as production, but local emulation does not prove edge CPU, quota or remote D1 behaviour; those stay open for A3. A licence summary of the locked tree on 29 November 2026 found mostly MIT, Apache-2.0, ISC and BSD packages. Three build- and development-time dependencies use other licences: MPL-2.0 (`lightningcss`, the CSS minifier), LGPL-3.0-or-later (prebuilt `libvips` binaries loaded by `sharp`, which Miniflare installs for local image emulation) and CC-BY-4.0 (`caniuse-lite` browser data). None of them is bundled into the published application or Worker, and none is modified or redistributed by the project, so they do not affect the Apache-2.0 licence of Flie's own code. A2 automates the licence report and should fail on any new copyleft licence in runtime dependencies.
