# Release evidence details

[Back to the release evidence index](test-and-release-evidence.md)

Status: planning. This page defines what a reviewer should be able to reproduce for a given commit.

For each run record date, commit or tag, environment type, scenario, command, expected outcome, actual result, pass/fail/blocked and reviewer. A blocked check retains its reason and affected release scope. Keep deployment identifiers, access tokens and sensitive incident evidence private.

## EV-41b8f7cb-dff3-413e-a2d6-f4b6822d9aa8

**Scaffold and CI**

**Gate** — A1/A2

**Required evidence** — Clean checkout, exact commands, lockfile versions and passing Angular and backend unit counts. CI fails if either suite fails or contains zero tests. Include local D1/R2 smoke results.

**Owner** — Engineering

**Results: A1, 29 November 2026** — Commit `49a9b0982bbb62d141af6c019bf1e3bcc77ae58c`, Linux container, Node 22.23.5, no Cloudflare credentials. Fresh `git clone`, then `npm ci` (471 packages, 0 audit findings) and `npm run check`: pass.

| Check | Command | Actual result |
|---|---|---|
| Format, lint, type checks | `npm run format:check`, `npm run lint`, `npm run typecheck` | Pass. ESLint covered 30 files. |
| Backend unit suite | `npm run test -w backend` | 6 files, 48 tests passed. Runs in workerd with local D1 and R2. Covers route classification, JSON 404/405 problems, health 200/503, migration constraints, seed idempotency and R2 round trip. |
| Angular unit suite | `npm run test -w frontend` | 3 files, 15 tests passed. Covers healthy, unavailable and retry states with a test double, and HTTP mapping for 200, 503, network error and malformed replies. |
| Zero-test guard | `npx vitest run nomatch` (backend), `ng test --include` with no match (frontend) | Both exit 1. |
| Angular PWA build | `npm run build -w frontend` | Initial bundle 141.17 kB raw, 41.73 kB estimated transfer. |
| Worker bundle | `npm run build -w backend` (`wrangler deploy --dry-run`) | 4.59 KiB, 1.73 KiB gzip. Nothing uploaded. |
| Local smoke | `npm run smoke` | 14 of 14 checks passed: health 503 before migration and 200 after, D1 migration and seed, JSON 404 for three unknown API paths, SPA deep link, CSP header, manifest, icon, private R2 put/get/delete. Local health round trip 8.6 ms. |
| Mobile browser | Playwright, Chromium with Pixel 7 emulation, against `wrangler dev` | Service worker active; no horizontal overflow; no CSP violations; offline reload serves the shell and reports the service unavailable; the API is not answered from cache; keyboard focus reaches **Check again**. Not yet automated (A2). |

**Not yet evidenced** — CI on pull requests (A2). Edge CPU, remote D1 behaviour and quota consumption (A3): local timings are not edge measurements. WebKit and physical devices.

## EV-449ea9d1-658a-4d35-9621-c6fdee141de0

**Internal field pilot**

**Gate** — Internal field pilot

**Required evidence** — Mobile browser and physical-device results for an offline start with no site, reconnect after lost receipt, supervisor approval and export. Compare totals against a synthetic fixture.

**Owner** — Field QA

## EV-a5154902-6664-4408-8248-f07f9e2c24bd

**Security and privacy**

**Gate** — Security and privacy

**Required evidence** — Synthetic denial tests for another worker's records, unassigned sites and anonymous access across API, file, dashboard and export; replay by a deactivated user; log redaction; private backup restore. Follow the controls in SECURITY.md.

**Owner** — Security reviewer

## EV-2fba9480-d07a-42c3-a559-c39434a5c246

**Company installation**

**Gate** — Company installation

**Required evidence** — Fresh staging installation and retry after partial failure. Record resource estimate, version, migration, recovery time, verification results and rollback compatibility.

**Owner** — Operator

## EV-14c0067c-539c-4d20-a93d-d4c3b4ee61ce

**Belgian activation**

**Gate** — Belgian activation

**Required evidence** — Versioned contract, authorised simulation result per enabled operation, handling of rejection and unknown outcome, fallback rehearsal and deployment owner approval.

**Owner** — Integration maintainer and operator
