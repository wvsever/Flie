# Deployment and local development

Construction companies can use the [AI-assisted deployment plan](company-deployment.md) to prepare their own Cloudflare or portable cloud installation.

## Local development

Everything below runs locally against emulated D1 and R2. It needs no Cloudflare account, credentials or network access after installation. Toolchain choices are recorded in [ADR 0003](adr/0003-scaffold-toolchain.md).

**Prerequisites:** Node.js 22.23.5 (see `.nvmrc`; 22.22.3+ or 24.15+ work). `npm ci` works with npm 10.9 or 11. Adding or upgrading dependencies needs npm 11 (`npx npm@11.21.3 install <package>`), because npm 10 crashes while resolving this tree.

```sh
npm ci                          # install exactly the locked dependency tree
npm run check                   # format, lint, type checks, repository checks, both unit suites, workloads, builds, smoke, rehearsals and browser tests
```

`npm run check` (`scripts/check.ts`) runs these steps side by side where they do not depend on each other: the static checks, the build, the cached migrated database, the backend unit suites and the workload first, then the Angular suite, smoke test, rehearsals and demo walk once the build is done, then the browser tests on their own. Each step's output is printed in one piece when it ends, followed by a summary with each step's time. After a failure no new step starts. `CHECK_JOBS=n` limits how many steps run at once (default: the number of CPU cores); `CHECK_JOBS=1` runs them one at a time. Times printed during a parallel run include waiting for the CPU; run a step on its own to measure it.

Several checks can share one machine, for example from separate git worktrees. Every local server the check starts has a fixed default port: the browser tests 8810 and up (one per worker, at most four), the demo walk 8791 and its authenticated demo 8792, and the smoke test 8799 (`npm run demo:data -- --serve` defaults to 8790; the Node.js host rehearsal asks the system for a free port). `CHECK_PORT_OFFSET=n` (a whole number, default 0) adds `n` to each of these defaults, so a second checkout runs `CHECK_PORT_OFFSET=100 npm run check` beside the first, a third `CHECK_PORT_OFFSET=200`, and so on in steps of at least 10. A port set by its own variable (`E2E_PORT`, `DEMO_E2E_PORT`, `DEMO_REVIEWER_E2E_PORT`, `SMOKE_PORT`) is used as given. Everything else the check writes stays in its checkout (`node_modules/.cache`, `test-results`, the builds) or in a temporary directory of its own: the browser test servers' directories are named after their ports, the rest are created fresh for each run. Tests that are slow by design carry their own time limit, with the reason beside it: the demo snapshot's tests (20 s), the Belgian signing measurements (30 s) and, in the browser tests, the first screen after signing in (20 s, `FIRST_SCREEN_TIMEOUT_MS` in `tests/e2e/support.ts`). Every other test keeps Vitest's 5 s and Playwright's 5 s per expectation, so a test that becomes slow still fails; on a busy machine a test that passes alone but times out in a full check points at needless sequential work (one database call per table or row, a new RSA key per test) rather than at a limit to raise.

| Command | What it does |
|---|---|
| `npm test` | Backend domain and application rules (Vitest in plain Node, `vitest.unit.config.ts`: they use no runtime API, and the same code runs on both hosts), the backend suite (Vitest in workerd with local D1/R2), the [Node.js host](node-host.md) suite (Vitest in plain Node with SQLite and a test S3 server, including the same API conformance checks), then the Angular suite (Vitest with jsdom). Each fails if it finds zero tests. `npm run test:backend` and `npm run test:frontend` run one side. |
| `npm run test -w backend` / `npm run test -w frontend` | One suite only. |
| `npm run typecheck` | Strict TypeScript for the Worker, the Angular app and specs, and the tooling scripts. Incremental: what it learnt is kept in `node_modules/.cache/tsc`, so a second run checks only what changed and what depends on it. |
| `npm run lint` / `npm run format:check` | ESLint (strict type-checked and Angular template accessibility rules) and Prettier. ESLint runs for the backend, the frontend and the rest one after the other, because one process for everything reached the memory limit of the hosted runner. Prettier skips files unchanged since its last run (`--cache`, by content). ESLint keeps no cache: its type-aware rules depend on other files than the one linted. |
| `npm run build` | Production Angular PWA to `frontend/dist/frontend/browser`, then a Worker dry-run bundle to `backend/dist` and the [Node.js host](node-host.md) bundle to `backend/dist/node-host/flie-node.mjs` and the [agent connector](agent-connector.md) to `backend/dist/agent-connector/flie-agent.mjs`. Nothing is uploaded. |
| `npm run smoke` | Starts `wrangler dev --local` in a throwaway directory and checks health before and after migration, JSON 404s for unknown API paths, SPA fallback, security headers, manifest and icons, and a private R2 put/get/delete. Needs `npm run build` first. |
| `npm run dev` | Builds the frontend, applies local D1 migrations and serves the app and API on http://localhost:8787. Run `npm run db:seed:local` once for the synthetic demo company, members, workers (one without a login, from a subcontractor), projects, sites and assignments, then use a demo account on the sign-in page. |
| `npm run workload` | The A3 cost workload: a 25-worker crew works one week through the Worker against local D1 after a year of seeded history. Prints rows read and written per day and per route, and fails if a day exceeds the D1 or Workers free allowance or a request reads 5,000 rows or more. Takes about 15 seconds. See [cost workload](#cost-workload). |
| `npm run rehearse:backup` | Backup and restore rehearsal (REL1): builds a synthetic installation in a throwaway directory, exports D1 and copies every photo object, restores both into empty local storage and compares every table and photo checksum. It also checks that the comparison catches a changed row. Needs `npm run build -w frontend` first. Takes about 25 seconds. See [backup and restore](#backup-and-restore). |
| `npm run rehearse:bootstrap` | Rehearses `npm run bootstrap:admin` against a throwaway local database: an empty database, a repeated run before the link is used, a run once an administrator exists, and bad input. Takes about 25 seconds. See [sign-in configuration](#sign-in-configuration). |
| `npm run qualify:ciao` | For a registered company: tests the CIaO connection in RSZ's simulation with its own access and writes a redacted evidence pack ([runbook](ciao-qualification.md)). Without settings it makes no request |
| `npm run qualify:billretainment` | For a company with access to RSZ's withholding service: compares its answers in simulation with RSZ's test scenarios and writes a redacted evidence pack ([runbook](billretainment-qualification.md)). Without settings it makes no request |
| `npm run qualify:catena` | For a company with its own access: tests reading and declaring in RSZ's Catena simulation and writes a redacted evidence pack ([runbook](catena-qualification.md)). Without settings it makes no request, and it creates nothing without `--send` |
| `npm run rehearse:node-host` | Node.js host rehearsal (REL2): builds a synthetic Cloudflare installation in local D1 and R2, backs it up, imports the backup into the [Node.js host](node-host.md) (SQLite and an in-process S3 test server), compares every table and photo checksum, checks that a changed object is refused, then serves it and prints start-up time, memory and request latency. Needs `npm run build` first. Takes about 15 seconds. |
| `npm run demo` | Builds the frontend, **replaces** the local database with a realistic demo company and serves it on http://localhost:8787. See [demo company](#demo-company). |
| `npm run demo:data -- [--reset] [--language nl\|fr] [--crew 25]` | Builds only the demo company. Refuses to replace existing local data without `--reset`. `--crew` adds up to 200 more employees across the active sites; 25 take about two minutes, mostly waiting out the change rate limit. |
| `npm run demo:reviewer` | Like `npm run demo`, but serves the demo entry as an authenticated shared demo: on the sign-in page choose **Sign in** under the local accounts, then a person; switch from the banner. Loopback only; no identity provider. See [authenticated demo target](#authenticated-demo-target). |
| `npm run demo:snapshot` | Rebuilds `database/seed/demo-company.sql`, the public demo's company, through the app in a throwaway database: no photos and no clock-ins for today. Run it after a migration; a backend test fails until it is rebuilt. It builds the frontend first (`npm run build -w frontend`, which reuses Angular's cache). See [public demo installation](#public-demo-installation). |
| `npm run local-d1` | Builds the cached local databases the browser test servers, the rehearsals and the demo generator start from: all migrations applied with `wrangler d1 migrations apply`, and a copy with the small demo seed. Wrangler starts a local runtime for each migration, about a third of a second each and some 95 seconds in all for 294 of them, so each fresh database is a copy instead. `npm run e2e` and `npm run e2e:demo` build it before Playwright starts: its test servers must answer within two minutes, and on 30 December 2026 one that first had to build the database did not. The cache, in `node_modules/.cache/flie-local-d1`, is keyed by the migrations, the seed, `backend/wrangler.jsonc` and the Wrangler version, and is built on first use; `npm run smoke` still migrates from scratch. A developer's own database (`npm run demo`) still gets only the migrations it lacks. |
| `npm run rehearse:demo` | Builds the demo company in a throwaway database and checks the dashboard has work waiting, so a schema change cannot quietly break the demo. Takes about 11 seconds. |
| `npm run e2e:demo` | Builds the demo company in a throwaway database, serves it, and walks the [demo guide](demo-guide.md) in Chromium: every person it names, the plan revision, the reopened week's history, work to accept, a supervisor's site scope, the CSV, and each site's obligations with yesterday's kept evidence. Part of `npm run check`; takes about 30 seconds after the build. |
| `npm run bootstrap:admin` | Creates the first administrator invitation and prints its one-time link. See [sign-in configuration](#sign-in-configuration). |
| `npm run e2e` | Playwright browser tests (mobile and desktop Chromium). Tests run in parallel on several workers, each with its own `wrangler dev` server and seeded local database on ports 8810 and up. Whenever a worker moves to another test file, the seeded company is put back through a test-only Worker in front of the app (`backend/test/e2e-front`, never deployed), so no file depends on what ran before it; a file whose tests build on each other runs in order on one worker (`test.describe.configure({ mode: 'serial' })`). The browser tests set the mock provider's and test variables in a copy of `backend/wrangler.jsonc` in the server's throwaway directory. `E2E_WORKERS` sets the number of workers (default: one per CPU core, at most 4) and `E2E_PORT` the first port. The service worker is blocked, except in the files that test offline use (`test.use({ serviceWorkers: 'allow' })`), because installing it in every new browser context costs about a third of the suite's CPU. Needs `npm run build -w frontend`. |
| `npm run dev:web` | Angular dev server on http://localhost:4200 with `/api` proxied to `npm run dev -w backend`. |
| `npm run db:migrate:local` / `npm run db:seed:local` | Apply migrations from `database/migrations` and the synthetic seed to the local D1 database in `backend/.wrangler/`. |

Delete `backend/.wrangler/` to reset local data.

### Demo company

For people evaluating Flie, `npm run demo` builds a Belgian construction company in the local database and starts the app. Sign in on the sign-in page as any listed member; the command prints each member's role and sites, and the [demo guide](demo-guide.md) suggests what to try with each role. It needs no account or network once installed.

What is in it, with dates relative to today in Brussels time:

- 14 people: an administrator, two site supervisors, employees, an electrician from a subcontractor and two roofers without a phone, whose hours the supervisor enters from a paper week sheet. One former employee is deactivated.
- Five projects and seven sites, one archived; one worker splits the week between two sites.
- Six weeks of clock history without public holidays, approved week by week through the app. Two weeks ago, one approved week was reopened because a lunch break was missing, corrected with a reason and handed in again, so its approval history shows the reopening and it waits for approval.
- Last week handed in and waiting for approval, except one worker who has not handed in.
- Twelve work orders: draft, assigned, in progress, completed and waiting for acceptance, returned with a reason, and accepted. Ten photos were uploaded by the assigned workers while the work was in progress. They are procedural textures (brick, tiles, concrete, insulation, formwork) drawn by `scripts/demo-photos.ts`, not pictures of a real site.
- A published plan for this week and next: each site's own hours and shorter Fridays, supervisors moving between their sites, roofers from Tuesday to Thursday, mornings at the yard, a concrete pour that starts at 06:00, a doctor's appointment, a day of leave and a training afternoon, and a second revision that changes one shift.
- Declarations of works at three sites, so the overview's **Obligations** show each state: cleaning at the school (CIaO required), construction in Gent (unknown until the installation sets its CIaO start date) and a small house below the threshold (not applicable). One flats site has none. Yesterday's results were kept as evidence: the school's is recorded as confirmed with a synthetic reference, and Gent's shows as stale because its declared amount was corrected afterwards.
- A pending invitation, and on a working day between 06:30 and 21:00, crews clocked in at their sites, one of them without choosing a site yet.

`--language fr` writes the company, sites and notes in French. Names and addresses are synthetic: real first names, surnames and streets, never a real combination ([D-2f33b6d2-09bb-4cec-aae9-b4063cc223c2](decisions-details.md#d-2f33b6d2-09bb-4cec-aae9-b4063cc223c2)). Past clock events are written directly, as the [cost workload](#cost-workload) does; approvals, corrections, work orders, the plan and today's clock-ins go through the running Worker and its rules. The local sign-in works only on `localhost`, so this demo runs on the evaluator's own computer or is shown by screen sharing. A hosted [public demo installation](#public-demo-installation) shows the same company from a snapshot, without photos and today's clock-ins, moved to the current week every night.

## Repository layout

`frontend/` holds the Angular PWA. `backend/src/domain` and `backend/src/application` hold portable rules, use cases and ports; `backend/src/worker` holds HTTP routing and the D1/R2 adapters; `backend/test` holds the backend suite. `database/migrations` holds ordered SQLite migrations and `database/seed` synthetic data. `contracts/openapi.yaml` is the API contract; a backend test fails if it and the Worker's route table disagree. `infrastructure/wrangler.example.jsonc` is the template for a company's own deployment.

## Request routing and headers

The Worker serves static assets and the API from one origin. `run_worker_first` sends every `/api` and `/api/*` request to the Worker, which answers unknown API paths with a JSON problem (404 or 405), never the application shell. Other paths are static assets with single-page-application fallback. API responses carry `Cache-Control: no-store`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: no-referrer` and an `x-request-id`.

`frontend/public/_headers` sets a Content-Security-Policy for static assets. Scripts are restricted to `'self'`; styles allow `'unsafe-inline'` because Angular injects component styles at runtime and a static host cannot issue nonces. Critical-CSS inlining is disabled because it emits an inline event handler. The policy denies camera and microphone until a ticket that needs them (U1) enables them for the app's own origin. Geolocation is allowed for the app's own origin only, for the one-shot **Use my location** site suggestion (T1); no third-party frame can ask for it.

## Official attendance settings

No official attendance provider is enabled in any deployment; Flie registers nothing with a government service ([ADR 0017](adr/0017-official-attendance-ports.md)).

- `CIAO_START_DATE` (optional, `YYYY-MM-DD`): the day from which CIaO replaces CIAW for construction and ready-mixed concrete, once the company has chosen it. In law the new registration at each arrival and departure applies from 1 January 2027: the Programme Act of 30 May 2026 sets it "at the latest on 1 January 2027" (arts. 129 and 131) and the royal decree of 16 September 2026 brings it into force that day (art. 8), when registration in advance also ends and RSZ's receipt timestamp becomes the time of registration. RSZ announces its CIaO service for construction from 1 April 2027; that is an administrative date, found in no legal text, and RSZ states no tolerance for the months between. A company that follows RSZ's service may set `2027-04-01`; what RSZ expects from 1 January to 31 March 2027 is an open question ([start date](belgium.md#what-the-regulation-says), [D-e2e3ebc9-92b2-4b85-a6f2-cc1fa0a29bdc](decisions-details.md#d-e2e3ebc9-92b2-4b85-a6f2-cc1fa0a29bdc)). Unset or malformed, the site page says a person must decide for covered sites, those declared at €500,000 or more, and Flie sends nothing for them; it is never assumed. The obligations on **Obligations** and the Overview follow the law's date instead: CIAW until 31 December 2026, CIaO arrival and departure from 1 January 2027, and unknown from then until a later configured start (rule check of 6 December 2026, [ADR 0017](adr/0017-official-attendance-ports.md#rule-check-6-december-2026)).
- `MATERIAL_ROWS_PER_ORDER` and `MATERIAL_ROWS_PER_NIGHT` (optional, whole numbers from 1 to 1000; defaults 40 and 12): how many material bookings one work order takes, and how many the nightly retention run deletes ([ADR 0026](adr/0026-materials-ledger.md)). The defaults keep every nightly run within Cloudflare's free tier: the capacity workload checks that a full working day plus the heaviest night stays under a tenth of the free daily allowance, so the night never uses up what the crew needs the next day. A company on a paid plan may raise them.
- `CIAO_ADAPTER`, `CIAO_ENVIRONMENT`, `CIAO_CLIENT_ID`, `CIAO_KEY_ALGORITHM` and the secret `CIAO_PRIVATE_KEY` configure the CIaO adapter ([ADR 0018](adr/0018-ciao-adapter.md)). Leave them unset: the adapter has only been tested against invented answers and must pass BE3 in simulation before any use.
- `CATENA_ADAPTER`, `CATENA_ENVIRONMENT`, `CATENA_CLIENT_ID`, `CATENA_KEY_ALGORITHM` and the secret `CATENA_PRIVATE_KEY` let administrators read the company's declarations from RSZ's Catena ([ADR 0043](adr/0043-catena-adapter.md)), with the same kind of values as for CIaO. They never switch declaring on: that works only against the local mock ([ADR 0187](adr/0187-declaring-subcontractors-in-catena.md)). Leave them unset: it has only been tested against invented answers.
- `BILLRETAINMENT_ADAPTER`, `BILLRETAINMENT_ENVIRONMENT`, `BILLRETAINMENT_CLIENT_ID`, `BILLRETAINMENT_KEY_ALGORITHM` and the secret `BILLRETAINMENT_PRIVATE_KEY` let administrators ask RSZ's withholding service about a company ([ADR 0081](adr/0081-billretainment-consultation.md)), with the same kind of values. RSZ gives access on request by e-mail and wants tests in simulation first. Leave them unset: it has only been tested against invented answers.
- `OFFICIAL_ID_KEY` (secret, 32 random bytes in base64, for example from `openssl rand -base64 32`) seals workers' national numbers at rest ([ADR 0019](adr/0019-official-identifiers.md)) and, through a key derived from it, the personal records that Flie keeps encrypted ([ADR 0153](adr/0153-encrypted-personal-records.md)). Without it, the **Official identifiers** page cannot store national numbers and those records can be neither saved nor read. Keep a copy where the company keeps its other secrets, apart from the database backups: losing or replacing it makes the numbers and the records unreadable, and they must then be entered again.
- `MAIL_PROVIDER` (`resend`), `MAIL_FROM` (an address on a domain the company verified with the provider, for example `Company <copies@example.invalid>`) and the secret `MAIL_API_KEY` let the server e-mail a customer's signed copy ([ADR 0028](adr/0028-customer-copy-by-email.md)) and, when an administrator turns it on under **Settings → Reminders by e-mail**, permit and vehicle paper expiry reminders to `MAIL_FROM` itself. With **Settings → Company choices → Letters by e-mail** on, administrators can also e-mail letters to customers and others, at most 50 in 24 hours ([ADR 0190](adr/0190-letters-by-email.md)). Off unless all three are set, and always off when `DEMO_MODE` is set. Resend's free plan allows 3,000 e-mails a month and 100 a day; check its current terms and sign its data processing agreement before use. `mock` sends nothing and is for local development and tests only. Without them, workers still e-mail the copy from their own phone.
  - The nightly run sends at most 20 reminders for permits and vehicle papers together ([ADR 0052](adr/0052-permit-reminders-by-email.md), [ADR 0049 amendment](adr/0049-vehicle-papers.md#amendment-7-december-2026-reminders-by-e-mail-and-the-walloon-on-board-line)). Use a `MAIL_FROM` mailbox the office reads, or forward it.
- `EINVOICE_PROVIDER=mock` lets administrators try sending and receiving structured invoices ([ADR 0184](adr/0184-handing-invoices-to-a-peppol-provider.md), [ADR 0185](adr/0185-invoices-waiting-at-the-peppol-provider.md)). It exchanges nothing and works only on `localhost`, `127.0.0.1` or `[::1]`. Leave it unset in a deployment: the company's administrator connects a real provider under **Settings > Peppol provider** ([ADR 0205](adr/0205-every-peppol-provider.md)), which needs `OFFICIAL_ID_KEY` to store the provider's keys, or `MAIL_PROVIDER` for a provider that takes files by e-mail.
- `OFFICIAL_ATTENDANCE_MOCK=enabled` turns on the mock provider, which sends nothing anywhere, and only on `localhost`, `127.0.0.1` or `[::1]`. The browser tests set it in their server's configuration (`scripts/e2e-server.ts`). Never set it in a deployment. To try the official registration locally, run `wrangler dev --var OFFICIAL_ATTENDANCE_MOCK:enabled` from `backend/`, record a covered cleaning declaration on a site, and open Today as a worker planned there.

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

To offer several providers ([ADR 0014](adr/0014-several-sign-in-providers.md)), register Flie as a client with each one, using the same redirect URI. Set `OIDC_PROVIDERS` instead of the two variables above, to a JSON array with up to eight entries:

```json
[
  { "id": "first", "name": "First ID", "issuer": "https://first.example.invalid", "clientId": "<client-id>" },
  { "id": "second", "name": "Second ID", "issuer": "https://second.example.invalid", "clientId": "<client-id>" }
]
```

The `id` uses lowercase letters, digits and hyphens. The `name` appears on the button, as in **Sign in with First ID**. Put the client secrets in one secret with `npx wrangler secret put OIDC_CLIENT_SECRETS --env <target>`, as a JSON object keyed by provider id, for example `{ "first": "<secret>" }`. If the list or the secrets cannot be read, the installation offers no provider and the sign-in page says sign-in is not set up. A member signs in with the provider they accepted their invitation with; to change provider, deactivate the member and invite them again.

Account providers that follow the standard, such as Google and Microsoft personal accounts, can be listed directly. Sign in with Apple and Facebook's web login are not supported directly; a company that wants them uses a broker service that presents one standard issuer. On the hosted demo, Google, a personal Microsoft account and a code by email through Auth0 signed in on 2 December 2026 ([evidence](test-and-release-evidence-details.md#ev-c6322b48-19aa-4e89-ad15-395f5e37f8f7)); a Microsoft work or school account and a company's own production installation have not been tested.

The first administrator must exist before anyone can invite. Create them with the bootstrap command, which prints a one-time invitation link:

```sh
npm run bootstrap:admin -- --name "<their name>" --url https://<your-host> --remote --env <target> --config private-deployments/wrangler.jsonc
```

- **What it writes:** an administrator invitation, valid for 7 days, with only the token's SHA-256 hash stored. The person opens the link and signs in through the identity provider, which binds their own account.
- **Who issues it:** an invitation must name who invited, so the first one comes from a fixed record called "Installation setup (not a person)". That record is deactivated, has no sign-in and cannot be reactivated or promoted.
- **Remote writes:** the command asks for confirmation before writing to a remote database (`--yes` skips the question).
- **Repeats and refusals:** running it again before the link is used replaces the link. It refuses as soon as an active administrator exists; from then on, invite people from **People**.
- **Locally:** use `--local` with a `localhost` URL.

## Cloudflare target
Use distinct dev/staging/production resources. Start from `infrastructure/wrangler.example.jsonc`, which has placeholder resource IDs, the `assets`, `DB` and `FILES` bindings, the rate-limit bindings `AUTH_RATE_LIMIT`, `MUTATION_RATE_LIMIT` and `AGENT_RATE_LIMIT` (for the [company's agents](adr/0071-company-agents.md); a demo has none), and staging and production environments. Without the rate-limit bindings, each Worker instance counts in its own memory, which is only a backstop ([ADR 0015](adr/0015-rate-limits.md)). Check the current Cloudflare terms for the rate-limiting binding on your plan before production. Keep the filled-in copy outside the repository. Never commit real resource credentials. Create private EU-jurisdiction storage if required, validate actual processing locations separately. Avoid enabling public R2 access.

### Connecting an assistant by web address

An installation made before [ADR 0076](adr/0076-remote-agent-connection.md) needs two lines from `infrastructure/wrangler.example.jsonc` in its own configuration: `"compatibility_flags": ["global_fetch_strictly_public"]` and `/.well-known/oauth-*` in `run_worker_first`. Without the flag, connecting by signing in is off; a key still works. `AGENT_CLIENT_HOSTS` optionally adds hosts, separated by commas, whose assistants may ask to connect beside `claude.ai` and `chatgpt.com`. Add only a host you trust to publish that description. The OAuth library checks sign-ins to your data: install its updates promptly.

### Rate limits

Sign-in steps are limited to 600 a minute per client address, and changes to 300 a minute per member ([ADR 0015](adr/0015-rate-limits.md)). When a limit refuses requests, the Worker logs a `rate limit hit` warning with the limit's kind, and administrators see the minutes in which it happened, over the last 24 hours, on the **Overview** card on Today. Changes are listed by member; sign-in is not, and the client address is never stored. To act on it:

- **One member's changes:** a phone or script is sending in a loop. Phones keep refused work and send it again by themselves, so nothing is lost; check that phone's app version and connection, or sign it out from **People**.
- **Sign-in:** many sign-in attempts from one address. A crew larger than about 300 behind one network can reach the limit at shift start; raise `LIMITS` in `backend/src/worker/rate-limit.ts` and the template together. Otherwise it is someone probing; your identity provider's own logs show who.
- **Alerts outside Flie:** Cloudflare's Workers logs can notify you on the `rate limit hit` message; set that up in your account if you want a message rather than a line on the Overview.

The notes are deleted after 30 days.

## CI/CD

Authoritative CI executes exclusively in GitHub-hosted Actions or, for approved environment-specific runtime and deployment checks, Cloudflare. No local checkout or local test run is a prerequisite for agent commits or PRs. Local development commands above remain optional for human contributors. Tests running against synthetic local emulators **inside GitHub Actions** are hosted CI, not a local agent requirement. The required GitHub check and exact-revision merge policy are unchanged; Cloudflare results do not replace them. The history guard and policy job checks the workflow runner policy and its regression cases on every run. Record hosted run URLs and tested commit/tree identities; missing, skipped, pending, cancelled or failed required checks never count as a pass. Existing deployment authorization and budget restrictions remain in force.

A push to `main` that merges a PR head with an identical tree, when that head already contained the previous `main`, reuses the head's passing CI run instead of repeating it (`.github/scripts/ci-adopt.py`). Only jobs that passed in that run are reused; Angular unit tests and the legal index still run, as they record receipts and caches. A "Reuse merge-queue CI result" check names the source run, and demo auto-deploy then requires the full verdict on that PR head. Other pushes and dispatches on `main` run the jobs in full; the manual `deploy.yml` still requires full CI on the revision itself, so dispatch CI on `main` first for a reused commit.

`.github/workflows/ci.yml` runs on every pull request and on pushes to `main`. A change-classification job selects full CI, Markdown-only checks, or legal-proposition checks for pull requests. Twelve full-suite jobs, and the history guard and policy tests, run on separate GitHub-hosted Ubuntu runners after classification; pushes to `main` run at most three browser shards and one demo rehearsal at a time, leaving runners to the next queued pull request. The application jobs install the locked dependency tree with `npm ci`; legal indexing uses the repository Node version, Python and Poppler:

| Job | Checks |
|---|---|
| Static and repository checks | Dependency audit, formatting, lint, type checks and repository checks |
| Backend tests and cost workload | Backend unit and local D1/R2 tests, cost workload |
| Angular unit tests | Frontend test suite |
| Demo guide and export rehearsal | Synthetic browser walkthrough and hosted demo export rehearsal |
| Legal knowledge index | Synthetic extraction tests and deterministic regeneration of the source and passage indexes |
| Build, smoke and operational rehearsals | PWA and Worker build, first-download size, local smoke test, backup and restore, first-administrator bootstrap |
| Browser tests (mobile-chromium, shards 1/3, 2/3 and 3/3) | Mobile Chromium Playwright suite, split between three runners |
| Browser tests (desktop-chromium, shards 1/3, 2/3 and 3/3) | Desktop Chromium Playwright suite, split between three runners |

The browser jobs build the frontend independently and use separate local Worker servers and synthetic databases. Playwright assigns test groups to three shards per profile using its native `--shard` option; this preserves serial groups without duplicating tests. The matrix does not cancel the other shards when one fails. Failed browser jobs upload uniquely named reports and test results for seven days. Every existing CI check is retained. The final job, `Lint, test, build, smoke and browser tests`, fails unless classification, the history guard and policy tests, and every selected job succeeded, and every deliberately omitted job was skipped. A failed, cancelled or unexpectedly skipped selected job never satisfies the gate. Its name is unchanged to preserve the [required main-branch check](repository-protection.md). The workflow uses no secrets, its token can only read contents (the final gate has no permissions), and every action is pinned to a full commit SHA with the release tag in a comment. Update a pin only after reviewing the new release.

When formatting fails, the job log ends the Prettier output with the exact correction as a diff, so an author without a local checkout can apply it in one commit. CI never edits the branch.

### Change routing

Markdown-only pull requests confined to root or `docs/` Markdown files run repository checks (links, register consistency, secrets, licences and release-note consistency) and the final gate: three jobs, with no npm dependency installation. Legal knowledge Markdown, source/regulation register Markdown and UUID-named proposition JSON changes also run formatting and the legal knowledge index/evidence checks: five jobs. Demo-guide changes, code, configuration, unusual file modes, mixed changes and unknown diffs run full CI. The structured legal export no longer triggers on authored proposition-only edits; source, relevant register, generated index, schema or extraction changes retain the full export. The routing script compares the actual PR merge tree with its verified base parent and falls back to full CI if uncertain. No check name or branch protection is changed.

Runs dispatched on a branch other than `main` (the Legal Factory and the [merge queue](merge-queue.md) start CI this way on publication branches) are routed the same way, comparing the branch head with its merge base with current `main` ([ADR 0062](adr/0062-ci-routing-and-infrastructure-recovery.md)). A dispatch on `main`, or one started with the `full` input (**Actions → CI → Run workflow**, tick *Run the full suite*), runs full CI.

Dependency and browser downloads go through `.github/scripts/ci-retry.py`: up to three attempts with exponential backoff, and only for known transient download or mirror errors; a lockfile, integrity or signature error fails at once. When every attempt failed transiently, the step is annotated `Infrastructure failure`, which the merge queue uses to re-run the failed jobs. Chromium (`.github/scripts/install-chromium.sh`) and Poppler (`.github/scripts/apt-install.sh`) install their system packages from the Ubuntu archive only: the runner image's third-party repositories, such as `packages.microsoft.com`, are disabled on the throwaway runner first, and apt still verifies every signature. Playwright browsers are cached per Playwright version.

The first-download check (`npm run check:bundle`, also part of `npm run check`) reads the built `index.html` and fails when the scripts and stylesheets it loads before the first screen pass 300 kB uncompressed, which a phone must parse however it was sent, or 90 kB with Brotli, roughly what is sent over the network; Angular's own budget only warns. Each unit suite fails when a test fails or when it finds no tests.

The repository checks (`npm run check:repo`) are:

- `check:docs`: links and anchors resolve; every register row has a unique `PREFIX-<uuid v4>` ID with one matching heading on its details page, and no heading lacks a row.
- `check:obligations`: rules, register and inventory agree ([ADR 0072](adr/0072-obligation-inventory.md)).
- `check:agreements`: listed agreements match their texts.
- `check:secrets`: no private keys, common token formats, credentials in URLs, hard-coded secret assignments or forbidden file types (`.env`, `.dev.vars`, certificates, databases, filled-in Wrangler configs). Enable GitHub secret scanning and push protection as well; this check does not replace them.
- `check:licenses`: runtime dependencies use permissive licences. Development tools may use only the reviewed exceptions in [ADR 0003](adr/0003-scaffold-toolchain.md).
- `check:release-notes`: every feature in the [release notes](release-notes.md) has the status its **Status** line gives, every done or partly done feature is listed, every Status line starts with Implemented, Partly, Planned or Declined, and every `npm run` command in the operator pages exists in `package.json`.

`.github/workflows/deploy.yml` deploys only when a maintainer starts it manually from `main`. Staging and production are separate jobs, each bound to a GitHub environment of the same name. Before first use, give each environment required reviewers, the variables `D1_DATABASE_ID`, `R2_BUCKET_NAME`, `PUBLIC_URL`, `OIDC_ISSUER` and `OIDC_CLIENT_ID`, and the secrets `CLOUDFLARE_API_TOKEN` (scoped to Workers, D1 and R2 for that account) and `CLOUDFLARE_ACCOUNT_ID`. The job renders `private-deployments/wrangler.jsonc` from the template, applies D1 migrations, deploys, and checks `/api/v1/health` and a JSON 404. Pull requests never reach these secrets. Restrict both environments to the `main` branch, and import the branch rules in [repository protection](repository-protection.md) so `main` only changes through reviewed pull requests.

### Manual browser regression tests

The optional `.github/workflows/browser-regression.yml` workflow is separate from required CI. After it reaches the default branch, open **Actions → Browser Regression Tests → Run workflow**, select the branch containing the fix and choose:

| Input | Default | Meaning |
|---|---|---|
| `test_file` | `tests/e2e/overview.spec.ts` | An existing browser spec under `tests/e2e`, from the repository root |
| `test_filter` | Empty | Optional Playwright grep expression matching the test title |
| `repetitions` | 10 | Integer from 1 to 50, per selected test and profile |
| `browser_profile` | `both` | Both Chromium projects, or `mobile-chromium` or `desktop-chromium` alone |

For the worker compliance navigation regression, use the default file, filter `each person on site`, 10 repetitions and both profiles: 20 test instances. No retries are allowed; one failed instance fails the job. The runner builds the frontend and starts the same local Worker and synthetic D1/R2 test environment as regular browser CI; it uses no production credentials, deploys nothing and has a 30-minute job limit. The HTML report and any failure screenshots and traces are available in the `browser-regression-report` artifact for seven days. The workflow token is read-only and inputs are passed as shell arguments, not interpolated into shell code.

The equivalent local command after installing dependencies, building the frontend and installing Chromium is:

```sh
E2E_REGRESSION=1 npm run e2e -- tests/e2e/overview.spec.ts --grep="each person on site" --repeat-each=10 --retries=0 --trace=retain-on-failure
```

This is a diagnostic run, not a substitute for passing required CI. Do not mask intermittent failures by increasing retries or disabling assertions.

## Migrations and rollback

Migrations in `database/migrations` are applied in order and never edited after they reach `main`. A release must work with both the previous and the new schema, because migrations run before the new Worker is live and a rollback restores old code without reverting the schema. Use expand, migrate and contract:

1. **Expand:** add nullable columns, new tables or indexes. Old code ignores them.
2. **Migrate:** ship code that writes both shapes and backfills in bounded batches.
3. **Contract:** drop old columns only in a later release, after no deployed version reads them.

Test each migration on a disposable local database (`npm run smoke` starts from an empty one). Before a production migration, take a D1 Time Travel bookmark (`wrangler d1 time-travel info DB --env production`) and record it with the release.

**To roll back code**, redeploy the previous release, or use `wrangler rollback --env <target>` for the previous Worker version, then run `scripts/verify-health.ts`. **To roll back data**, which is only needed if a migration corrupted it, restore the bookmark with `wrangler d1 time-travel restore`. That discards every write made after the bookmark, so it needs the operator's explicit decision. R2 objects are not versioned by Time Travel; see [ARCHITECTURE.md](../ARCHITECTURE.md#data-and-files).

## Operational limits
Check current official limits and set conservative monitoring thresholds. Free quotas may hard-fail and R2 can incur billable overages. Evaluate CPU for auth/signing, D1 query efficiency, photo size, storage, upload operations and account-wide limits. Establish retention, backup and restoration costs; no assumption of free production availability. For statutory registration, provide direct official fallback in the app and operating procedure.

## Backup and restore

Each company runs its own backups; the project holds no copy of anyone's data. The procedure below is rehearsed locally by `npm run rehearse:backup` on every check. Remote behaviour (export size limits, D1 Time Travel, R2 throughput) has not been measured; check the current Cloudflare documentation for your plan before relying on it.

**What to back up**

- **D1:** the whole database, as one SQL export. It holds the schema, the migration log, every record and the photo index.
- **R2 photos:** every object the database lists as stored (`work_order_photos.object_key`), with its recorded SHA-256. A photo without a database row is not part of the installation and is not backed up.
- **Configuration:** the filled-in Wrangler configuration and the names of its secrets, from the operator's private repository or secret store. Secret values stay in the secret store; never put them in a backup.

**How often and where.** Export D1 daily and copy new photos daily, keeping at least 14 daily and 8 weekly copies. Keep the copies outside the Cloudflare account, in storage the company controls, encrypted and readable only by the operator. They contain personal data, so the same retention rules apply as for the live data. D1 Time Travel restores the live database to a moment within the last 30 days (see `wrangler d1 time-travel restore --help`). It is a fast undo for mistakes, not a backup: it disappears with the account.

**Back up** (names in angle brackets come from the operator's configuration)

```sh
wrangler d1 export <database> --remote --output backup/d1-$(date -u +%Y%m%d).sql
wrangler d1 execute <database> --remote --json --command \
  "SELECT object_key, sha256 FROM work_order_photos WHERE state = 'stored'" > backup/photos.json
# For each listed key that is not in the backup yet:
wrangler r2 object get <bucket>/<object_key> --remote --file backup/objects/<file>
```

Check each copied object's SHA-256 against `photos.json` before relying on the backup.

**Restore into a fresh environment**

1. Create an empty D1 database and a private R2 bucket, and put their IDs in a copy of the configuration.
2. `wrangler d1 execute <new database> --remote --file backup/d1-<date>.sql`. The export carries the schema and the migration log, so do not apply migrations first. Afterwards `wrangler d1 migrations list` must report nothing to apply for that release.
3. Put every object back under its original key: `wrangler r2 object put <new bucket>/<object_key> --remote --file backup/objects/<file>`.
4. Deploy the same release, sign in as an administrator, and check the health endpoint, a week's timesheet export and a photo. Then compare row counts and photo checksums with the backup, as the rehearsal does.
5. Only then point the domain at the restored environment.

## Leaving Cloudflare

An installation can be moved to the experimental [Node.js host](node-host.md): one Node.js process with a SQLite file and a private S3-compatible bucket, running the same Worker code. Its `import` command takes the backup above and checks every photo against its recorded SHA-256 before and after writing it. It is proven locally only ([ADR 0022](adr/0022-node-host.md)); do not run a pilot on it yet.

## Public demo installation

A public demo lets reviewers try Flie as the synthetic administrator, supervisor or worker with one click, without an identity provider ([ADR 0016](adr/0016-public-demo-mode.md)). It is a separate installation with its own database, synthetic data only, and is never promoted to production.

- **What it does:** `DEMO_MODE=public-demo` offers **Try Flie** on the sign-in page, shows a banner on every screen, refuses photo uploads and invitations, and replaces the nightly maintenance with a reset to the demo company in `database/seed/demo-company.sql`, moved to the current week, that ends every session (and deletes stored objects if a bucket is bound).
- **Its own entry:** the template's `demo` environment sets `main` to `backend/src/worker/demo-entry.ts`, which adds the demo company to the nightly reset. Keep it: without it the reset loads the small seed. A company's own installation uses the plain Worker and never carries the demo company.
- **What keeps it off elsewhere:** any other value leaves it off, and a configured sign-in provider turns it off. Never set `DEV_SIGN_IN` on a demo.
- **Cost:** it uses only Workers and D1, which never bill on the free plan: past the daily allowance, requests and queries fail until the next day. It has no R2 bucket, so the account needs no payment method, and without one Cloudflare has nothing to charge. The template gives the demo the same rate limits as other installations ([ADR 0015](adr/0015-rate-limits.md)), but heavy use can still make the demo unavailable until the allowance resets. Run it in an account with nothing else on its free plan, and delete the Worker when it is no longer needed.

The template's `demo` environment publishes on the account's `workers.dev` address. From a checkout with a scoped API token in `CLOUDFLARE_API_TOKEN` and the account in `CLOUDFLARE_ACCOUNT_ID`:

```sh
npm ci && npm run check
npx wrangler d1 create flie-demo                 # note the database_id it prints
D1_DATABASE_ID=<id> node scripts/render-wrangler-config.ts demo
npx wrangler d1 migrations apply DB --remote --env demo --config private-deployments/wrangler.jsonc
npx wrangler d1 execute DB --remote --env demo --config private-deployments/wrangler.jsonc --file database/seed/demo.sql
npx wrangler deploy --env demo --config private-deployments/wrangler.jsonc
node scripts/verify-health.ts https://flie-demo.<your-subdomain>.workers.dev
```

To show the realistic [demo company](#demo-company) instead of the small seed, build it locally and load it over the seed. `npm run demo:export` writes one SQL file that empties every table and inserts the company, leaving out sessions, sign-in attempts, the invitation and photo records, because a free demo has no bucket:

```sh
npm run demo:data -- --reset
npm run demo:export -- --output demo-company.sql
npx wrangler d1 execute DB --remote --env demo --config private-deployments/wrangler.jsonc --file demo-company.sql
```

To show the company's ten generated photos as well, create a Workers KV namespace (free, no payment method) and pass its ID as `KV_NAMESPACE_ID` to `render-wrangler-config.ts demo`; the token then also needs Workers KV Storage edit. Upload the images before the records:

```sh
npx wrangler kv namespace create flie-demo-photos     # note the id it prints
npm run demo:export -- --output demo-company.sql --photos demo-photos.json
npx wrangler kv bulk put demo-photos.json --binding FILES_KV --remote --env demo --config private-deployments/wrangler.jsonc
npx wrangler d1 execute DB --remote --env demo --config private-deployments/wrangler.jsonc --file demo-company.sql
```

Uploads stay refused in a demo, so only these images are ever stored. The nightly reset's snapshot has no photos, so they are missing from 03:17 UTC until the morning refresh loads them again. In GitHub, set the `demo` environment variable `KV_NAMESPACE_ID` and both demo workflows upload the photos too.

The company's dates are relative to the day it is built, so the **Refresh demo data** workflow rebuilds and reloads it every morning at 07:13 UTC, after the Worker's nightly reset has loaded the snapshot of the same company, moved to the current week, so the demo never falls back to the small seed. It uses about 17,500 D1 row writes, a fifth of the free daily allowance, and deploys no code. Set the `demo` environment variable `DEMO_REFRESH` to `off` to stop it. Before loading the data, the same run deploys the newest of `main`'s last 20 commits whose CI passed, and builds the data from that same commit; frequent pushes cancel CI on intermediate commits, so the newest commit is often not the one deployed. If none passed, it keeps the deployed version that day. Set `DEMO_AUTODEPLOY` to `off` to refresh the data without deploying.

Every **Refresh demo data** run, and every **Deploy** run with the `demo` target and **reload_demo_data** ticked, reloads the whole company: about 20,000 D1 row writes each. The nightly reset writes about 21,000 more. On the free plan, the account's 100,000 row writes a day therefore allow about three extra reloads on top of the scheduled ones. A **Deploy** run without **reload_demo_data** deploys code only and writes almost nothing, so it can run as often as needed. Past that, D1 refuses every write until midnight UTC: people can still sign in and read, but starting work, approving and other changes fail. Signing out then still removes the session from the browser, and the sign-in page says the server could not confirm it. On 30 November 2026, three manual deploys and three manual refreshes used about 121,000 row writes, and the demo stopped accepting changes for the rest of the day.

Or run the manual **Deploy** workflow with the target `demo` from `main`. Give its `demo` GitHub environment the secrets `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` and the variables `D1_DATABASE_ID` and `PUBLIC_URL`. The token needs Workers Scripts, D1 and Workers R2 Storage edit for that account. By default a run deploys code only: it applies migrations, deploys and checks health, and leaves the data as it is. Tick **reload_demo_data** to also load the seed and a freshly built demo company, which replaces everything visitors changed. Tick it for the first deploy into a new, empty database, and after a change that the existing demo data does not cover.

`wrangler deploy` uploads static assets with a short-lived upload token of its own. A sandbox whose proxy replaces the `Authorization` header of every request to `api.cloudflare.com` with a stored token, as some hosted agent environments do, makes that upload fail with 401; deploy from GitHub Actions or a workstation instead.

## Scheduled maintenance

The Worker has a daily cron trigger (`17 3 * * *`, UTC) in `backend/wrangler.jsonc` and `infrastructure/wrangler.example.jsonc`. It deletes photos past the retention period on accepted work orders, and uploads abandoned for more than a day ([ADR 0010](adr/0010-work-order-photos.md)). It logs only counts. Check the staging and production environments in the rendered configuration still carry the trigger. Retention and the photo storage budget are set by an administrator under **Settings → Photo storage**; the defaults are 730 days and 8 GiB. The same run deletes expired or revoked sessions and expired sign-in flows, and invitations 30 days after they were accepted, revoked or expired. It deletes old time records only once an administrator has set a period under **Settings → Record retention**. There is no default, because the period comes from the company's legal duty. It then deletes whole approved weeks that ended more than that many years ago, with their corrections, approvals and audit events. A week that is not approved stops deletion for that worker. Each run looks at no more than 4 workers and 200 old events, so a large backlog drains over several nights. Each run with a period set writes one `retention.sweep` audit event with counts, including how many workers had an unapproved old week ([ADR 0012](adr/0012-record-retention.md)). Approve or correct those weeks, or export what you need, before setting a period. On a night that deleted no time records, the run also applies the periods for past plans, accepted work orders and audit history, each unset by default: shifts and absences dated before the cutoff and older schedules except the newest two; accepted work orders last changed before it, with their photos and objects; and old sign-ins and older audit events about records that no longer exist. It deletes at most 100 shifts, absences and schedules each, 8 work orders and 150 sign-ins, and looks at 200 other old audit events, so a backlog drains over weeks. The same night, once an administrator sets a period for official attendance registrations, it deletes at most 100 received or rejected registrations last changed before the cutoff, with their audit events; one whose outcome is unknown is never deleted. Each such run writes one `retention.records-sweep` audit event with counts.

## Cost workload

`npm run workload` (ticket [A3](implementation-plan.md#ticket-a3)) estimates what one company's normal use costs in D1 and Worker requests, without any Cloudflare account. It runs in the same workerd test runtime as the backend suite, against local D1.

**Method.** The workload seeds 25 synthetic workers assigned to one site, and 52 weeks of finished shifts before the measured week (26,000 time events), inserted directly. Then it fakes the clock through Monday 30 November to Friday 4 December 2026 and drives the real Worker as the app would:

- Each worker signs in once, on Monday.
- Each workday, each worker opens Today four times. One opening loads the session, company, day and time. Each opening is followed by one time action and the refresh of `/me/time`. The site list loads once a day.
- The supervisor checks the week and two workers' entries daily.
- Each worker hands in the week on Friday.
- On the following Monday, the administrator approves the 25 weeks, reloading the list before each approval, and exports the CSV once.

Each request gets a D1 binding wrapper that adds up `rows_read` and `rows_written` from D1's result metadata, so production code carries no metering. The test fails if a day exceeds 100,000 requests, 5 million rows read or 100,000 rows written, or if any request reads 5,000 rows or more. The last check catches a query that scans a year of history.

**Capacity run.** The same command also runs the REL1 capacity scenarios (`capacity.workload.ts`). They use 100 workers with 13 weeks of history and 52 approved weeks each. Every worker opens Today and starts work within the same minute. Each phone then sends a backlog of four queued actions, half of them with two replays. The supervisor and the administrator open the dashboard and the weekly review, and the administrator exports each of the last 52 weeks. With every retention period set to one year, the nightly run repeats until it has deleted five expired weeks for every worker, 6,000 old shifts, 300 old accepted work orders and 5,000 old sign-ins. It fails if a request reads 5,000 rows or more, makes 50 or more D1 calls, or is refused. Cloudflare limits D1 queries per Worker invocation, and the free plan's limit is much lower, so a request must not query once per worker. Results are in [EV-e4020727-48dc-4cb4-938e-42cc3b842c82](test-and-release-evidence-details.md#ev-e4020727-48dc-4cb4-938e-42cc3b842c82).

**What it does not measure.** Edge CPU time, latency, cold starts, remote D1 behaviour and contention between installations in one account. Sign-in uses the development route; a production OIDC callback adds the provider's calls. Photos and R2 are not in the workload yet (F2). The results are in [EV-e4020727-48dc-4cb4-938e-42cc3b842c82](test-and-release-evidence-details.md#ev-e4020727-48dc-4cb4-938e-42cc3b842c82).

**Staged benchmark procedure.** Use this once an operator authorises a staging installation. It must have its own D1 database and synthetic data only.

1. Deploy the release to staging with the operator's account. Seed the same crew and history through the same SQL as the workload, never real records.
2. Replay the workload's request sequence against the staging URL at the crew's real pace. Also replay a shift-start burst, with every worker starting within the same minute, and an outage backlog of four queued actions per worker.
3. Read the D1 rows read and written, and the Worker requests and CPU time, from the Cloudflare dashboard's analytics for that window. Compare them with the local figures.
4. Record the region, the date, the CPU time distribution per route and the maximum, errors and the quotas consumed. Store them as new results under the same evidence entry.
5. Delete the staging data, or keep it as synthetic staging data only.
## Authenticated demo target

**Deployed and verified with Google, a personal Microsoft account and a code by email on 2 December 2026** ([evidence](test-and-release-evidence-details.md#ev-c6322b48-19aa-4e89-ad15-395f5e37f8f7)); a work or school account is not yet tried. Try it locally with `npm run demo:reviewer` (loopback only, a development reviewer instead of a provider). [ADR 0016 amendment](adr/0016-public-demo-mode.md#amendment-authenticated-shared-demo-approved-30-november-2026) · [DEMO-AUTH](implementation-plan.md#ticket-demo-auth).

The demo keeps its own Worker (the `demo` environment, whose entry is `backend/src/worker/demo-entry.ts`), D1 database and optional photo KV, and no R2. `DEMO_MODE=authenticated-demo` only works with that entry; elsewhere it turns sign-in and the nightly reset off.

1. **Google.** In a Google Cloud project, configure the OAuth consent screen (external, only the `openid` scope, the demo's privacy notice) and create an OAuth client of type *Web application* with the authorized redirect URI `https://<demo-host>/api/v1/auth/callback`. Issuer: `https://accounts.google.com`.
2. **Microsoft.** In Microsoft Entra ID, register an application for *accounts in any organizational directory and personal Microsoft accounts*, with a *Web* redirect URI `https://<demo-host>/api/v1/auth/callback` and a client secret. Issuer: `https://login.microsoftonline.com/common/v2.0`, marked `"tenantIssuer": true`: each ID token must then carry the issuer of its own tenant (`tid`), which is how Microsoft documents validation for multi-tenant applications.
3. **Email code (optional, [ADR 0016 amendment](adr/0016-public-demo-mode.md#amendment-email-code-sign-in-for-the-demo-accepted-2-december-2026)).** In an Auth0 tenant (Free plan; choose the EU region), create an application of type *Regular Web Application* with the allowed callback URL `https://<demo-host>/api/v1/auth/callback` and token endpoint authentication *Client Secret (Post)*. Under Authentication → Passwordless, turn on **Email** (one-time code) and enable it for this application only; under its Connections tab, turn off every other connection. Issuer: `https://<tenant>.<region>.auth0.com/` (with the trailing slash), with `"kind": "email-code"` in the list. The built-in email sender allows 10 emails a minute; connect your own email provider before expecting groups of reviewers.
4. **GitHub environment `demo`.** Set the variable `OIDC_PROVIDERS` to the list, for example `[{"id":"google","name":"Google","issuer":"https://accounts.google.com","clientId":"<google-client-id>"},{"id":"microsoft","name":"Microsoft","issuer":"https://login.microsoftonline.com/common/v2.0","clientId":"<entra-application-id>","tenantIssuer":true}]`. `DEMO_SIGN_IN` defaults to `reviewer`; set it to `one-click` only to keep the anonymous demo, which refuses any provider. Without a list, rendering the configuration fails, so neither **Deploy** nor **Refresh demo data** can deploy an anonymous demo by mistake.
5. **Worker secret.** Once, from a checkout with the rendered configuration: `npx wrangler secret put OIDC_CLIENT_SECRETS --env demo --config private-deployments/wrangler.jsonc`, and paste `{"google":"<secret>","microsoft":"<secret>","email":"<secret>"}` (only the providers you list). Editing the secret replaces the whole value. Secrets survive later deployments; never put them in a variable or a file.
6. **Deploy and verify.** Run **Deploy** for `demo`. Its health check (`scripts/verify-health.ts --demo reviewer`) fails unless the demo offers reviewer sign-in with at least one provider and no one-click people. Then sign in with a Google account, a personal Microsoft account and a work or school Microsoft account, choose a worker, switch to a supervisor and an administrator, sign out, and record the results in the [evidence](test-and-release-evidence-details.md#ev-c6322b48-19aa-4e89-ad15-395f5e37f8f7).

**When sign-in fails,** run `npx wrangler tail --env demo --config private-deployments/wrangler.jsonc` (or open the Worker's logs in the Cloudflare dashboard), load the sign-in page, sign in and read these lines. None contains a secret, code or token.

- `sign-in providers not configured` (the page says sign-in is not set up): `problem` names the rule that failed and `setting` the variable. `secrets-not-json` usually means `OIDC_CLIENT_SECRETS` was typed with curly quotes or without the surrounding `{"<id>": … }`; `entry` points at a broken `OIDC_PROVIDERS` item.
- `sign-in provider secrets do not match`: `providersWithoutSecret` lists provider ids with no secret, and `secretIdsWithoutProvider` keys that match no `id` (keys are case-sensitive).
- `sign-in callback refused`: why the return from the provider ended on the sign-in page (`reason`, and the provider's `providerError`, such as `access_denied`).
- `oidc sign-in failed` (the page says sign-in could not be verified): the provider's OAuth error, such as `invalid_request` with *client_secret is missing* when the secret is absent, `invalid_client` with *The provided client secret is invalid* when it does not belong to that client id, or *The OAuth client was not found* when the client id is wrong. Flie sends the client id and secret in the request body to providers that support it, as Google and Microsoft do, because Google does not decode the form-encoded Basic header.

The nightly reset and the morning refresh empty the reviewer tables, so every reviewer signs in again each day; reviewer records never enter the snapshot or `demo:export`. Invitations, photo uploads and live official attendance stay off. Google's and Microsoft's issuers get their own branded buttons, with their logos and colours as their sign-in guidelines give; the brand is read from the issuer, so any other provider keeps the app's button. The logos are those companies' trademarks, used only for signing in with them, and are not covered by the project's licence. Report a provider or hostname registration blocker instead of working around it, and never set `DEV_SIGN_IN` on a hosted demo.

### Automated hosted demo verification

A passing main CI run may deploy the synthetic demo automatically; the scheduled and manual refresh also rebuild its company. The first upgrade from a demo without a release marker also refreshes the data. If no passing revision exists or `DEMO_AUTODEPLOY=off`, automatic refresh makes no remote changes. Set `DEMO_CI_ACCESS=off` in the demo environment to disable the automated reviewer at the next deployment. Human provider sign-in is unchanged. The demo health response includes `X-Flie-Release` (the full deployed commit SHA), which the deployment checks before it runs Playwright. The hosted browser checks read synthetic business data, switch reviewer personas and publish screenshots as short-lived workflow artifacts. They never run on staging or production.

**Fast hosted smoke and quota guard.** Keep all broad regression suites on local GitHub runners. The hosted check is a single Chromium headless smoke test, with a 30-second test timeout, five-second actions/assertions and no retries. No large or daily hosted regression suite. It only changes its own reviewer session; no business writes. Automatic runs skip already deployed code; daily refresh can still update the realistic dataset.

Before optional demo work, both deployment workflows query account-wide Workers, D1 and KV usage for the UTC day using Cloudflare GraphQL analytics. The warning thresholds are 10,000 Worker requests, 500,000 D1 rows read, 20,000 D1 rows written, 10,000 KV reads and 200 other KV operations. At or above a threshold, skip the optional refresh and hosted smoke; deployment and release health checks still run. If analytics is unavailable, skip remote data resets and photo uploads, but allow the small essential hosted smoke. Set the optional demo environment secret `CLOUDFLARE_ANALYTICS_TOKEN` to an account-scoped token with Account Analytics Read; otherwise the existing deployment token is tried. Analytics can lag and be sampled: these thresholds are operational safeguards, not hard billing limits, and do not cover the Worker's own nightly reset, other deployments or public traffic.

**Lightweight performance evidence.** The existing three post-deployment demo API requests log status and full-body round-trip milliseconds from the GitHub runner. The existing browser smoke logs sign-in readiness, navigation timing, OIDC exchange and persona readiness; it does not add page visits, retries or change the 30-second limit. Both demo workflows also request rolling 24-hour CPU P50/P99 (microseconds), requests and errors for the `flie-demo` Worker via the read-only Cloudflare GraphQL API. This is aggregate historical telemetry, not a per-release benchmark. Missing CPU analytics never changes the quota decision. No additional application requests are made for these metrics, and skipped browser checks produce no browser timings. Treat single runner measurements as observations, not latency percentiles.

For rollback, record the deployed commit from `X-Flie-Release` before changing the demo. Check migration compatibility before rolling back the Worker; do not roll back D1 by guessing. Run the existing health check with `DEMO_RELEASE_SHA` set to the expected restored commit and rerun the hosted browser suite. No automated data rollback is attempted after a failed browser test. The tests and remote import must pass before declaring the new demo qualified.

### Change-aware browser shards

For verified pull-request, queue integration and main-push deltas, the six Chromium shards run only when browser-facing inputs change: the Angular workspace (including templates, styles, assets and configuration), other HTML templates, browser tests and their harness, or shared dependency/toolchain inputs that can affect the browser build. Archived legal HTML is not an application input. Backend-only, legal Factory, queue and other non-UI changes do not select browser shards; their existing static, backend, frontend unit, operations and legal checks retain their normal routing. Explicit full CI, main manual dispatch and unverifiable tree comparisons retain full validation. The required aggregate check still rejects failures or missing selected jobs. The optional manual browser regression workflow remains available.

Regular executable-bit additions, removals and transitions outside the narrow stable-executable allowlist still select full general CI. The router inspects the complete verified regular-file delta before selecting browser shards: a non-UI Python executable-bit change alone does not require Chromium, but a simultaneous Angular or HTML change does. Symlinks, submodules, inconsistent diff records and unverifiable comparisons continue to fail closed. Explicit full validation remains available.
