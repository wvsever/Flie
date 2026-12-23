
**Results: a varied demo plan, 30 November 2026** — The demo plan no longer gives every worker 07:00–15:30 at one site: each site has its own hours, supervisors move between their sites, the electrician splits the week, the roofers come Tuesday to Thursday, two workers start some mornings at the yard, Mechelen starts at 06:00 for a concrete pour, and next week has a doctor's appointment, a day of leave and a training afternoon. The app accepted all 112 shifts and 3 absences through its planning rules. The rebuilt snapshot has 3,316 rows (760 KB, 158 KB compressed); a reset writes 19,640 rows. `npm run e2e:demo` checks the yard morning, the Gent Thursday, the leave, the training and the 06:00 start: 6 of 6 passed. `npm run check` passed after merging main: backend 537 tests, workloads 2, smoke 14/14, backup rehearsal 18/18, bootstrap rehearsal 10/10, demo guide 6, browser 106; Worker bundle 1,050.02 KiB, 212.56 KiB compressed. Seen while checking the worker's plan, not changed: a day with two shifts is listed as two entries with the same date, and a worker's own absences do not appear in their plan.
# Release evidence details

**Results: the demo company only in the demo's Worker, 30 November 2026** — `wrangler deploy --dry-run` against the rendered template, nothing uploaded: the plain Worker every company deploys is 339.16 KiB (69.55 KiB compressed), and the `demo` environment's Worker with its own entry and the snapshot is 1,089.32 KiB (219.73 KiB). Before, every Worker carried the snapshot (1,050.02 KiB, 212.56 KiB). `demo-snapshot.test.ts` runs the nightly reset through the demo entry; `demo-api.test.ts` checks that the plain Worker in demo mode still resets to the small seed. Secondary sites are now assigned only on the days they are used, so a worker's Today lists only that day's sites; the guide test checks it.

[Back to the release evidence index](test-and-release-evidence.md)

Status: A1, A2 and I1 results are recorded below; other gates have no evidence yet. This page defines what a reviewer should be able to reproduce for a given commit.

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

**Results: `npm run check` on a busy machine, 5 December 2026** — Linux container with 4 CPU cores and 15 GB of memory, Node 22.23.5, on top of `53b9b2d`, then merged with `main` at `4d22141`. Several worktrees' checks sharing the machine (load average 20 to 40) failed only on time limits, each test passing alone: backend tests at Vitest's 5 s (nearly always customer and person erasure, then customer boundary, retention, OIDC, the demo snapshot and the Belgian signing probes), browser tests waiting for the first screen after signing in, and `npm run demo:snapshot` on `fetch failed: other side closed`. Causes found and fixed:
- **Erasure tests:** their `mentions` helper, which proves a name is gone from every table, asked the database twice per table, about 170 calls for each text and over a thousand for one test. It now reads every table's columns in one query and counts all tables in one batch (`backend/test/support/mentions.ts`, shared by both files).
- **Customer boundary:** about 200 staff routes were each called twice, one request after another; the requests now go out together and are checked in order afterwards, as each is refused or public and the session is checked at the end.
- **Retention drain:** its 78 setup rows were written one call at a time; now in one batch.
- **OIDC and Belgian signing tests:** each synthetic provider or test made a new RSA key, which searches for primes and takes a varying, sometimes long time; each file now makes one key per algorithm (no test relies on two providers holding different keys).
- **Slow by design, with an explicit limit and the reason beside it:** the demo snapshot's tests load the whole public demo company (about 4,000 rows) or compare 11,000 local times (20 s for the file), and the two signing measurements sign 100 envelopes on purpose (30 s each). No other limit changed.
- **Browser tests:** the first screen after signing in waits up to 20 s (`FIRST_SCREEN_TIMEOUT_MS` in `tests/e2e/support.ts`, also used by the demo walk's and the customer page's sign-in); every other expectation keeps 5 s. Measured over 314 sign-ins with the browser tests beside two backend suites and eight busy loops (load average 17 to 31): median 0.87 s, one in ten over 3.4 s, slowest 4.2 s. The number of Playwright workers was left at one per core (at most four): it already follows the cores, and a lower count from the load average at start would have counted the check's own finished steps and slowed every unloaded run.
- **Demo data:** `scripts/demo-data.ts` ran wrangler synchronously, also while its local server was up (the expense receipts of `--snapshot`), which froze undici's keep-alive timer exactly as `scripts/smoke-local.ts` documents; wrangler now runs asynchronously there too. `npm run demo:snapshot` builds the frontend first instead of stopping on "Frontend build missing"; it then passed every self-check (4,037 rows in 77 tables) in 44 s beside 16 busy loops (load average 18). The regenerated snapshot only renewed identifiers and was not committed.
- **Not changed:** "Timeout starting cloudflare-pool runner" is Vitest's fixed 90 s limit for starting a workerd runner, one per test file; it has no setting, so the backend changes above reduce how long the pool stays saturated rather than the limit.

Measurements. Three backend suites in workerd at once beside eight busy loops (load average 14 to 19), slowest of the three runs, before and after: customer erasure 3.79 s and 0.50 s, person erasure 1.79 and 0.51 s, customer boundary 2.03 and 1.32 s, retention drain 1.11 and 0.89 s, OIDC issuer or audience refusal 1.02 and 0.08 s, Entra-style discovery refusal 1.49 and 0.01 s, CIAW signing measurement 1.81 and 1.26 s, CIaO 0.75 and 0.50 s; the slowest test of all 3.79 and 1.33 s. All 809 tests passed in each copy both times. `CHECK_PORT_OFFSET=200 npm run check` with 16 busy loops beside it, twice before and twice after: before, on `53b9b2d`, passed in 894 s (load average 24 to 40) and 600 s (21 to 29); after, merged with `main`, passed in 689 s (22 to 41) and 574 s (21 to 30), each with every step: format, lint, type checks, repository checks, build, backend 418 unit tests, 813 in workerd and 21 on Node.js, Angular 669 in 101 files, workloads 2, bundle (298.95 of 300.00 kB, 80.86 kB with Brotli, unchanged), smoke, backup, bootstrap and Node.js host rehearsals, demo walk 19 and browser tests 230. Busy loops did not reproduce the failures seen beside other agents' full checks (the baseline passed too), so the gain is shown by the time each test needs, not by a failure that went away. The browser suite also passed 230 of 230 before and after beside two backend suites and eight busy loops.

**Results: browser test files independent of their order, 3 December 2026** — same container, after merging `main` (178 browser tests). A standalone run failed in `official.spec.ts` because a file run earlier on the same Playwright worker had left Robin's working time started: which files a worker runs changes from run to run. Each worker's database is now put back to the seeded company whenever the worker moves to another file or project, through a test-only Worker in front of the app in the same `wrangler dev` session (`backend/test/e2e-front`, never deployed) that reuses the public demo's reset; changing the SQLite file under the running server was neither seen nor safe, as workerd assumes it owns the file. A test checked that a session made before a reset is gone after it. As `wrangler dev` gives `--var` to the first Worker only, the test variables are now set in a copy of `backend/wrangler.jsonc` in the server's throwaway directory. With every file independent, tests are spread over the workers one by one (`fullyParallel`) and `work-orders.spec.ts`, whose tests each create their own order, no longer runs in order, which removed the last 18 seconds in which one worker ran alone (span 174 s against 169 s ideal). `signInAs` signs in through the development endpoints the sign-in page's buttons use and opens Today, instead of loading the app twice (0.57 against 0.73 CPU seconds a sign-in; `offline.spec.ts` still clicks the buttons). Standalone, the browser tests took 168 and 174 s and 551 and 568 CPU seconds, 178 passed each time, against 198 and 201 s and about 640 CPU seconds before on the same machine. The browser tests and the demo walk now write to separate folders under `test-results`. Measured and left: starting the browser tests beside the other steps at a lower priority took `npm run check` from 279 s to 245 s once, but in 6 of 10 such runs one or two browser tests failed (different ones each time, under CPU contention; an eleventh failed on the shared output folder), so the browser tests still run alone; applying the backend test migrations in one batch saved no CPU; Chromium flags (`--js-flags=--no-opt`, `--max-lazy`, `--disable-gpu`) changed less than the noise between identical runs. `npm run check` then passed twice in a row (exit 0), in 276.8 and 284.7 s on this now slower machine, with the browser tests at 170.7 and 175.6 s; the domain and application tests that import `cloudflare:` (the new `visits.test.ts`) run in workerd, decided per file from its imports.

**Results: shorter browser and unit test runs, 3 December 2026** — Linux container with 4 CPU cores, Node 22.23.5, on top of `cde7102`, where `npm run check` took 298 s. The browser suite was CPU-bound, and Axe took 204 of its 555 test-seconds: `AxeBuilder` merged each scan's results in a new blank page, about 350 ms a scan against about 100 ms for injecting axe-core and calling `axe.run` in the page. Scans now run axe-core directly, with the same version and tags, and fall back to `AxeBuilder` on a page with frames (none has one); on five screens with four planted violations both reported the same rules on the same elements. The three role tests and the 320-pixel test were split by language and into halves (the longest test went from 54 s to 15 s) and run in parallel; the screen checks wait until the new document has had no open request for 150 ms instead of `networkidle`'s 500 ms, and with a one-second watch after each of 160 screens no request started and nothing changed. With 4 workers instead of 3 the browser suite took 153 s and 472 CPU seconds instead of 211 s and 607. The 20 domain and 2 application test files run in plain Node (`vitest.unit.config.ts`): 1.4 s and 3 CPU seconds instead of 8.5 s and 20 in workerd, the same 266 tests. The backend unit tests and the workload no longer wait for the build. Prettier keeps a content cache (15 to 1 CPU seconds when nothing changed) and the type checks are incremental (31 to 14 CPU seconds); a parameter planted in a domain function was still reported in the dependent application code and tests. ESLint keeps no cache, as its type-aware rules depend on other files. `npm run check` passed (exit 0) in 257.3 s with every cache emptied, using 855 CPU seconds, and in 239.6 s on the next run, using 779: browser tests 156 passed in 152 s, backend 266, 526 and 21, Angular 298, workloads 2, smoke 14/14, backup rehearsal 18/18, bootstrap rehearsal 10/10, Node.js host rehearsal 15/15, demo guide 10. Considered and left: signing in once per role and reusing the session would save about 400 ms per sign-in, but tests that sign out or end sessions would affect each other.

**Results: `npm run check` without repeated migrations or service-worker installs, 2 December 2026** — Linux container with 4 CPU cores, Node 22.23.5, on top of `ae180cb`, where `npm run check` took 414 s. Two changes. (1) `wrangler d1 migrations apply --local` starts and stops a local runtime for each of the 34 migrations: 10.8 s for a fresh database against 1.4 s to run the seed file, and about nine fresh databases are made per check. `scripts/local-d1.ts` now migrates once into a cache keyed by the migrations, seed, Worker config and Wrangler version, and the browser test servers, the backup, bootstrap and Node.js host rehearsals and the demo generator copy it; the smoke test still migrates from scratch. On an idle machine a browser test server is ready in 1.4 s instead of 13.1 s, and the rehearsals take 26.7 s (backup, was 43.8 s), 18.7 s (bootstrap, was 32.8 s), 15.1 s (Node.js host, was 30.3 s) and 11.0 s (`rehearse:demo`). (2) Chromium used most of the suite's CPU, and installing the service worker in each new browser context fetched every script again: on three test files it took 84 instead of 56 CPU seconds. The service worker is now blocked except in the six files that test offline use. More parallel workers did not help, as the machine was busy at 69 % (median) to 95 % (p90) with 6 workers. Two full runs of `npm run check` passed (exit 0) in 307.9 s with an empty cache and 306.1 s with it, using 963 and 940 CPU seconds: browser tests 140 passed in 207 s, backend 782, Node.js host 21, Angular 284, workloads 2, smoke 14/14, backup rehearsal 18/18, bootstrap rehearsal 10/10, Node.js host rehearsal 15/15, demo guide 10. While measuring, the customer-signature and airplane-mode tests sometimes kept an action waiting after reconnecting. The cause was in the app: a sync asked for while a failing send was still on its way shared that run and was lost, so a reconnect could go unanswered. A call made during a run now gets one follow-up run, as main fixed independently at the same time (its unit tests cover it). After merging main (35 migrations), `npm run smoke` failed once inside `npm run check` with `SQLITE_BUSY: database is locked` in the middle of `d1 migrations apply`: the smoke test migrated while its own `wrangler dev` held the same SQLite file in a second runtime. It now stops the server for the migration and seed and starts it again for the checks after; 3 of 3 runs passed on their own. Multi-threaded ESLint linted in 21 s instead of 29 s but used 16 to 21 more CPU seconds, so it was left off.

**Results: a faster `npm run check`, 2 December 2026** — Linux container with 4 CPU cores, Node 22.23.5, on top of `4eb8e3e`. Before, the 14 steps ran one after another: 830 s, of which the browser tests took 533 s on one Playwright worker against one shared database. Now `scripts/check.ts` runs the static checks with the build, then the unit suites, workloads, smoke test, rehearsals and demo walk side by side, then the browser tests alone on 3 workers, each with its own `wrangler dev` server and freshly seeded database: `npm run check` passed (exit 0) in 384 s. Browser tests 134 passed in 257 s; backend 775, Node.js host 21, Angular 275, workloads 2, smoke 14/14, backup rehearsal 18/18, bootstrap rehearsal 10/10, Node.js host rehearsal 15/15, demo guide 10. The per-step times and the rehearsals' own timings printed by the parallel run include waiting for the CPU; measure a step on its own for its timing. Running files on separate databases in another order showed four timing races, fixed: the payroll test filled the mapping form before the saved versions arrived, so the second project's version kept a used date; the vehicles test began collecting console errors before the administrator's Today had answered; the laptop Today test measured columns and page height at different moments; and the site's declaration card let an older answer replace the status loaded after a save, which a slow connection could also show (a unit test covers it). With 4 and 6 workers on 4 cores, waits of 5 seconds timed out in the offline and payroll tests, so the default is one worker fewer than the cores, at most 4.

**Results: A2, 29 November 2026** — GitHub Actions CI run 1 on `main` at commit `91b9ac8c4026df42a10484d7aee0895564222a0a`, triggered by a push: **success** in about 2 minutes (https://github.com/wvsever/Flie/actions/runs/46299117501). It ran npm ci, audit, format, lint, type checks, the documentation, secret and licence checks, both unit suites, the build, the smoke test and the Playwright browser tests. A local check showed the documentation checker catching a broken link, a missing anchor and a missing register heading, and the secret checker catching a planted key. The deployment workflow has not been run. CI run 3 on `main` at commit `bc865d1939855df96b7a7a1afe7827a425b270be`, which includes I1, was triggered by a push: **success** in about 2 minutes 20 seconds (https://github.com/wvsever/Flie/actions/runs/46301872891). Run 2 was cancelled by the workflow's concurrency rule when run 3 started.

**Results: demo company, 30 November 2026** — `npm run rehearse:demo`, Linux, Node 22.23.5, local D1, no account: 4 of 4 checks passed in 17.9 s (Dutch) and 18.7 s (French), run on a Monday at about 10:30 Brussels time. 65 weeks approved through the API, 7 waiting for approval, 12 work orders, 120 planned shifts in two published revisions, 9 people working now. Checked in Chromium as the administrator, a supervisor and a worker: dashboard, hours, plan and Today show the data. While building it, the generator found that a stop clocked hours late cannot be corrected when another working day follows: voiding it leaves the session open until the next start, and adding the right stop first gives two stops; both are refused as inconsistent. Tracked as [T4](implementation-plan.md#ticket-t4).

**Results: demo photos and guide, 30 November 2026** — `npm run rehearse:demo`: 4 of 4 checks passed in 20.4 s, with 10 generated PNG photos (388 to 597 kB, 640 × 480) uploaded through the photo route while their orders were in progress. In Chromium, the supervisor sees the photos on Rijwoning Brugge, and the worker who started without a site sees **Kies de werf** on Today. A start without a site from last week could not be resolved from the app: the worker's Today lists only today, the supervisor's void answered 404 and the administrator's 409 inconsistent-timeline; the worker's API call succeeded. Added to [T4](implementation-plan.md#ticket-t4); the demo now leaves only today's start without a site.

**Results: local smoke reliability, 2 December 2026** — Linux cloud container, Node 22.23.5, wrangler 4.169.1, 33 migrations. `npm run smoke` failed intermittently after the seed step with `TypeError: fetch failed`, cause `SocketError: other side closed` (`UND_ERR_SOCKET`), on `main` as well: 1 of 3 runs, then 0 of 4. Cause: the script ran `wrangler d1 migrations apply` and the seed with `spawnSync`, which blocks Node's event loop. Applying migrations and seeding took 13.9, 14.2 and 15.7 s in three timed runs. While the loop was blocked, undici's 4-second keep-alive timer could not retire the socket left over from the pre-migration health request, and the local dev server closes an idle connection after about 15 s. The next `fetch` therefore reused a socket the server had already closed. A probe against `wrangler dev` reproduced this without any migration: with the loop blocked by a synchronous `sleep`, the second request succeeded after 12.0 to 14.5 s and failed after 15 s, within 2 ms. With an asynchronous 15 or 20 s wait it succeeded, as did idle gaps of 0.5 to 8 s. The local state was not mismatched: the two `no such table: company_settings` log lines are the start-up wait and the pre-migration check, and after migration the same dev server reports 200. Fix: `scripts/smoke-local.ts` runs wrangler commands as asynchronous child processes, and the retry-once workaround added during E1 is removed. Results with the fix: `npm run smoke` 14 of 14 in five consecutive runs (21–22 s each). `npm run check` passed with exit 0 in 869 s: backend 773 and 21 tests, Angular 274, workloads 2, Worker bundle 520.95 KiB (108.53 KiB gzip), bundle check 299.82 of 300.00 kB, smoke 14/14, backup rehearsal 18/18, bootstrap rehearsal 10/10, Node host rehearsal 15/15, demo guide 10 and browser 134. `scripts/demo-data.ts` and `scripts/node-host-rehearsal.ts` also use `spawnSync`, but neither sends another request to a running server over a kept-alive connection after a blocking call, so they were left unchanged.

**Not yet evidenced** — A CI run triggered by a pull request, including one from a fork. Edge CPU, remote D1 behaviour and quota consumption (A3): local timings are not edge measurements. WebKit and physical devices.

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

**Results: I1, 29 November 2026** — Commit `9e997b797c15d4aad34603b7b77e41eb2f0c3a09`, local Miniflare D1, synthetic users, no real provider. `npm run check`: pass. This is partial evidence: worker and site records do not exist yet, and nobody independent has reviewed it ([K-c10c76e9-c253-47b7-9d2f-68aba232a887](risks-details.md#k-c10c76e9-c253-47b7-9d2f-68aba232a887)).

| Check | Actual result |
|---|---|
| Role matrix (anonymous, worker, supervisor, administrator × 7 administrative operations) | Pass: 401, 403, 403, 200/201 as expected, all as JSON problems |
| Deactivated member's existing session, and a write replayed by a deactivated administrator | Refused on the next request; the company record was unchanged |
| Session issued before demotion | Administrative read refused (403) |
| Forged, malformed and expired cookies; sign-out | Refused; sign-out ends the server session |
| CSRF: `Sec-Fetch-Site` cross-site, same-site or none, and a foreign `Origin` | 403 |
| Development sign-in without the flag, or on a non-loopback host | 404 |
| OIDC against a synthetic provider: wrong audience, wrong issuer, wrong nonce, reused state, expired attempt, unknown identity, deactivated identity, invitation reused | Each refused; no member created |
| Tokens at rest | Database holds only SHA-256 hashes of session and invitation tokens |
| Mutation checks | Removing the nonce check, granting supervisors the member list, leaving sessions alive after deactivation, or disabling the CSRF guard each makes tests fail |
| Browser (Chromium, mobile and desktop) | A worker cannot open People (403 from the API); deactivation signs the member out elsewhere; axe WCAG 2.2 AA finds no violations on sign-in, Today, People or Settings |

**Results: I2, 29 November 2026** — Commit `a170ed50e9b2673add704e546669565594edf556`, local Miniflare D1 with the synthetic seed. `npm run check`: pass, with 200 backend tests (61 of them for I2), 40 Angular tests, 26 Playwright tests and 14 of 14 smoke checks.

| Check | Actual result |
|---|---|
| Role matrix for 12 site and worker administration operations | Anonymous 401, worker 403, supervisor 403, administrator 200/201 |
| Supervisor scope | Lists only the site they supervise. An unassigned site, its crew, an archived site and an unknown ID each answer 404. Changing a supervised site answers 403 |
| Ending the supervisor's engagement | Site access disappears (empty list, 404 on the crew), and the assignment row is unchanged |
| Worker | Sees only their own day and site labels without addresses. Site records, crews and the worker list answer 403 |
| Ending an assignment, deactivating the worker or archiving the site | Each removes the site from the worker's day |
| Archiving a site or project | Removed from labels and new assignments (409 `site-archived` or `project-archived`); still readable by administrators |
| Assignment and engagement rules | Overlap, missing engagement, invalid range or date, unknown worker or role, overlapping engagement, a later end, and linking a member twice are each refused |
| Mutation checks | Removing the per-site scope check, the engagement requirement in supervisor scope, or the archived-site filter makes tests fail |
| Browser (Chromium, mobile and desktop) | A supervisor sees one site and its crew; an unassigned site URL shows "not found"; an administrator creates a site and assigns a worker, who then sees it on Today; a subcontractor worker is added without a login. axe finds no violations on these screens |

GitHub Actions CI run 6 on `main` at merge commit `36a7303cfcd1b0ad4a355a68341dc87f8d6bd6c8`, which includes I2, was triggered by a push: **success** in about 2 minutes 20 seconds (https://github.com/wvsever/Flie/actions/runs/46305022713).

**Results: T1 core, 29 November 2026** — Commit `79781ce790fbb3be3a5440056bf3fde742b6e4ea`, local Miniflare D1 with the synthetic seed. `npm run check`: pass, with 245 backend tests (45 of them for T1), 48 Angular tests, 32 Playwright tests and 14 of 14 smoke checks.

| Check | Actual result |
|---|---|
| Replay of the same mutation ID and payload | 200 with the original event and `replayed: true`; one row stored |
| Same ID with a different payload, or from another worker | 409 `mutation-reused`; the response does not contain the other worker's identifier |
| Two devices starting at the same moment | One 201 and one 409; one row stored |
| Invalid transitions, earlier-than-last, more than 5 minutes ahead, more than 7 days late | 409 with `invalid-transition`, `out-of-order`, `in-the-future`, `too-old` |
| Deactivated member replaying a start; member without a worker; inactive worker; ended engagement | 401; 409 `no-worker`, `worker-inactive`, `not-engaged` |
| Starting at an archived site; linking a site to another worker's start | 422; 404 with no correction stored |
| Site pending, then linked | The start event's time and site are unchanged in D1; a `time_corrections` row and an audit event are added; a second link is refused (`already-linked`) |
| Overnight and DST (domain tests) | 8 h across midnight; 3 h for 01:00–05:00 local on 28 March 2027 and 5 h on 25 October 2026 in Brussels; local midnight correct on both DST days |
| Regression found while testing | Resume after a break was refused because the state was rebuilt from the last event alone; fixed, and a test was added |
| Mutation checks | Removing the own-event check on site links, or the payload comparison on replays, makes tests fail |
| Browser (Chromium, mobile and desktop) | Start, break, resume and stop; the state survives a reload; start with the site pending then link it, with the start time unchanged; an administrator without a worker sees no **Start work**. A retry after an offline failure resends the identical request (Angular test). axe finds no violations |

**Results: T2, 29 November 2026** — Commit `97b02d9df15100c0150fa865dbcf6bd29cb095ad`. `npm run check`: pass, with 245 backend tests, 52 Angular tests (12 of them for T2), 40 Playwright tests (8 of them for T2) and 14 of 14 smoke checks.

| Check | Actual result |
|---|---|
| Airplane mode (Chromium, mobile and desktop, real IndexedDB and service worker) | Opens offline for the remembered member with today's site; **Start work** shows "Working" and one waiting action at once; closing and reopening the app offline keeps it; reconnecting sends it and the server has exactly one new event |
| Response lost after the server committed | The action stays waiting while the server already has the event; **Send now** replays it and the server still has exactly one event |
| Signing out with a waiting action, then another member | A warning appears; the other member sees no waiting action; back as the first member, it is sent |
| Outbox unit tests | Stored before sending; stops on network failure and resends the identical body; a refused action becomes rejected while later ones continue; an expired session keeps actions; actions survive a restart and other accounts' actions stay hidden |
| Regressions found while testing | Same-millisecond actions re-ordered after a failure; a success hiding an earlier rejection; a brief fallback to the stale state after confirmation. All fixed, with tests |

**CI on GitHub for T1 and T2** — Push runs on `main`, all **success**: run 9 at `2d29ba35bced3fde00684e81b3fe6ad9afe1adff` (T1 core, https://github.com/wvsever/Flie/actions/runs/46306822347), run 10 at `ae5df36f7552730dd95d025cf25f3d6397045c2c` (T2, https://github.com/wvsever/Flie/actions/runs/46308062799) and run 11 at `6ece90b46cd1a45a967d521fadc3423669f9aaa2` (open questions, https://github.com/wvsever/Flie/actions/runs/46308339042).

**Results: T3 first slice, 29 November 2026** — Commit `daec634c60885a95fc4c8b03457892572f77e363`. `npm run check`: pass, with 280 backend tests (35 of them for T3), 57 Angular tests, 44 Playwright tests and 14 of 14 smoke checks.

| Check | Actual result |
|---|---|
| Supervisor week view | Shows the supervised site's crew. An overnight shift counts on its start day (8:30 Monday, 8:00 Tuesday, 16:30 total); time at an unsupervised site is hidden and marks the week incomplete |
| Approval rules | Approved at the reviewed revision; refused when already approved, at a stale revision after new events, with an open session, with a pending site, or for one's own time; a supervisor gets 403 for an incomplete week and 404 for a worker they cannot see |
| Export | Administrators only (supervisor 403). Exact CSV line verified. Identical after new events and after archiving the site and project and ending the engagement. A name starting with `=` is exported with a leading apostrophe |
| Reopen | Needs a reason (422 without); removes the week from the export; the reason is in the audit trail |
| Mutation check | Removing the incomplete-scope rule makes tests fail |
| Browser (Chromium, mobile and desktop) | A worker hands in the week; an administrator approves it, downloads a CSV containing it, reopens it with a reason and the CSV no longer contains it; a supervisor sees their crew without the download. axe finds no violations |

GitHub Actions CI run 12 for the first T3 slice was cancelled when run 13 replaced it. Run 13 at `90a1849495af4cdfa0385c2bfc0cfd2267da6cc6`, which includes that slice, passed (https://github.com/wvsever/Flie/actions/runs/46309450135).

**Results: T3 corrections, 29 November 2026** — Commit `09ce9d83dea07e9dc380b1d5d86a7f291f430919`. `npm run check`: pass, with 292 backend tests (12 of them for corrections), 57 Angular tests, 46 Playwright tests and 14 of 14 smoke checks.

| Check | Actual result |
|---|---|
| Forgotten stop added by the supervisor | The week has no open session; totals 8:30; the earlier revision is stale and the new one approves; the recorded start is unchanged; the audit row holds actor and reason |
| Worker blocked by a forgotten session | After a reviewer adds the stop, `/me/time` reports off and a new live start is accepted |
| Replay and reuse | The same correction ID replays (one row); the same ID with another payload is refused (`mutation-reused`) |
| Consistency | A second stop, a break while off, voiding a start whose stop remains, and a stop placed before a later start are each refused (`inconsistent-timeline`) |
| Void | Removes time from the totals; voiding the same event again is refused (`already-voided`); another worker's event answers 404 |
| Scope and rules | A supervisor gets 404 for an unsupervised site, before any timeline detail; a worker gets 403; one's own time is refused (`self-correction`); an approved week is refused (`week-approved`) until reopened; a future time, a start without a site, a short reason or an unknown kind answer 422 |
| Week entries | Recorded and added entries are listed with their origin; a supervisor sees a week entirely at supervised sites and gets 404 otherwise; a worker gets 403 |
| Regressions found while testing | An orphan stop after voiding a start; an out-of-scope request answered 409 instead of 404; a stop before an open session's start accepted. All fixed, with tests |
| Browser (Chromium, mobile and desktop) | An administrator adds a forgotten stop with a reason; the entry shows "added by a reviewer"; **Approve week** appears; the worker's Today shows not working. axe finds no violations |

**CI on GitHub after the T3 corrections** — Run 15 at `33378f0` and run 16 were cancelled when newer pushes replaced them. Run 17 at `a3b5084ba4f42a2943a51a6139d33df3667c509e` (https://github.com/wvsever/Flie/actions/runs/46311451128) **failed**: the new forgotten-stop browser test failed on desktop Chromium. The test counted the correction from the earlier mobile run in the same week, and could take a stop time in the same second as the start. The application behaved correctly. The test now waits for its own entry and for one second to pass; it passed three times in a row locally under `TZ=UTC`, as on the CI runner.

**CI after the fix** — Run 18 on `main` at `f6222e8ebeb0a474920dd2169813b2ca5e43a605` (https://github.com/wvsever/Flie/actions/runs/46312342937): **success**.

**CI after the T1 remainder** — Run 20 on `main` at `08703061070845166b33825290f017387404ce93` (https://github.com/wvsever/Flie/actions/runs/46314123046): **success**. Run 19 at `6f8a3423a350aa7de32a50a90bd10146832424d6` (https://github.com/wvsever/Flie/actions/runs/46313166625), which merged documentation-only changes, **failed** in four browser tests. After the first time test passed, Robin's Today card no longer offered **Change site** or **Start work** within 30 seconds, and the later time and timesheet tests failed the same way. The cause is not known. Run 20 ran the same tests and passed, and three later local full runs passed. If it recurs, download the Playwright report from the run to diagnose it.

**Results: T1 remainder, 29 November 2026** — Commit `2e1890ce63a476dadba462cd176616157340fa7a`. `npm run check`: pass, with 292 backend tests, 68 Angular tests (11 of them for location ranking and site codes), 54 Playwright tests (8 of them for this slice, on mobile and desktop Chromium) and 14 of 14 smoke checks.

- **Use my location** made exactly one request with a timeout. Ties kept list order and sites without coordinates came last. Denied permission, timeout and unavailable position each left the list unchanged with an explanation. Coordinates far from every site still only preselected one. In the browser test with a granted position, no request carried the coordinates and no time event was sent.
- **Site codes** in the browser: a code for the yard preselected it with "Tap Start work to confirm", recorded nothing and removed the parameter from the address. A code for the archived depot showed a notice and left **Start work** enabled. Only administrators see codes. The printed page holds only the site name, the code and the link (checked by screenshot). No phone has scanned a printed code yet.
- **Bundle:** the initial bundle is 300.11 kB raw, 80.69 kB estimated transfer, above the earlier 300 kB warning budget because of the eager English messages. The warning budget is now 305 kB; splitting the messages belongs to A3.
- **Flaky test:** one full run failed in the offline test for a response lost after commit. Playwright reported `Route is already handled` when the page had already given up on the request, leaving the request hanging. The same file passed 24 of 24 times on its own. The handler now ignores that error; the test still checks the server recorded the action once.

**CI for A3** — Run 21 on `main` at `a712f4f50bd247ea01d45b593f65c5a37b044181` (https://github.com/wvsever/Flie/actions/runs/46315265343), the first with the cost workload step: **success**.

**Results: F1 work orders, 29 November 2026** — Commit `9b14b49e288b9dc70f0ba089fce5352598142c76`. `npm run check`: pass, with 342 backend tests (50 of them for work orders), 75 Angular tests (7 of them for work orders), the cost workload, 58 Playwright tests (4 of them for work orders) and 14 of 14 smoke checks.

- **Transitions:** every state and action pair has a test, and accepted is final.
- **Access:**
  - A second worker on another site gets 404 for Robin's order and for starting it.
  - The supervisor of Harbour Lane gets 404 for a yard order and the yard's list, and cannot accept yard work.
  - A worker gets 403 for a site list.
  - Only the assigned worker may start, and only administrators may create or assign.
  - A supervisor assigned to their own order cannot accept it (`self-acceptance`); an administrator can.
  - A worker whose record was deactivated is refused (`worker-inactive`).
  - Only workers assigned to the site on the planned date can be assigned.
- **Conflicts and replays:**
  - A change from an older version is refused with `stale-version` and leaves the newer state.
  - A repeated mutation ID returns `replayed: true` without a second change.
  - The same ID for another action, or a create ID with other fields, is `mutation-reused`.
  - Each change writes one history row and one audit event.
- **Browser:** an administrator creates and assigns, Robin starts and completes with a note on Today, and the supervisor sees the note and accepts. Axe found no violations. Two administrator screens show the stale case: the second gets "changed this work order" and the latest assignee.
- **Bundle:** the initial bundle is 303.72 kB raw, 81.60 kB estimated transfer, under the 305 kB warning budget. Splitting the messages is the next task.

**CI for F1** — Run 22 on `main` at `4bed7ba305ddc1aa8c9324a985a6a45290afb99c` (https://github.com/wvsever/Flie/actions/runs/46317380263): **success**.

**CI for the message split** — Run 23 on `main` at `c96069fcf161de64e30cb49c07febf7b002e8f66` (https://github.com/wvsever/Flie/actions/runs/46318573896) **failed** in two offline browser tests that pass locally (30 of 30 with `CI=1`):

- The lost-answer test intercepted every time-event request. A retry made while its route was still active could hang in the handler and keep **Send now** disabled. It now intercepts only the first request.
- The airplane-mode test waited 5 seconds for **Start work** after the first reload under the service worker. That render can now wait for the page messages while the worker is still caching, so it waits up to 15 seconds.

The application behaviour checked by both tests is unchanged.

Run 24 at `bda3aa332fe1d640b012a3f3a234c28d21eba6fb` (https://github.com/wvsever/Flie/actions/runs/46319590158) **failed** the same way. **Send now** stayed disabled because the intercepted request itself never finished: aborting it after `route.fetch()` left the browser's request hanging on the runner. The desktop airplane-mode failure followed from it, because the shared database still had Sam working. The test now answers the intercepted request with a bare 504, as the service worker does without a network. The server still records the action, the phone gets no usable answer, and the resend is still recorded only once (24 of 24 local runs with `CI=1`).

Run 25 at `cc62c3bef3c881a794c973760aec8f25331a8e8d` (https://github.com/wvsever/Flie/actions/runs/46320312987): **success**.

**Results: DASH1 dashboard, 29 November 2026** — Commit `8fb399af48d33a12ac92aa1a16cb9cd339278afe`. `npm run check`: pass, with 347 backend tests (5 of them for the dashboard), 81 Angular tests (4 of them for the overview and the week link), the cost workload, 60 Playwright tests (2 of them for the overview) and 14 of 14 smoke checks.

- **Fixture:** Robin is on a break at Harbour Lane, Kim works with the site pending, and Lee works at the yard. Robin's week is handed in, and there is one completed order per site. The administrator saw exactly those three workers, Kim's pending start, Robin's week and both orders.
- **Scope:** the Harbour Lane supervisor saw Kim and Robin and the Harbour order. Lee's ID and the yard order did not appear anywhere in the response. Workers get 403 and anonymous callers 401.
- **Edge cases:**
  - Linking Kim's pending site removes it from the list and shows the site.
  - A pending start just after a start older than seven days is still listed.
  - The suite ran at 00:02 on a Monday in Brussels, which showed that a calendar-week window dropped a start made just before midnight. The window is now a rolling seven days.
- **Browser:** a supervisor sees the overview with its as-of time, passes Axe, and opens a completed order's site from it. A worker has no overview.
- **Cost:** in the cost workload, `GET /dashboard` read 1,191 rows on average (at most 1,210) for 25 workers, about 48 rows per worker in scope. Daily reads stayed under 1.6 % of the free allowance. A company of about 100 workers would approach the 5,000-row guard, so larger crews need a cheaper query before then.
- **Time-of-day test:** the full-day time test assumed a four-hour shift fits in today, and failed shortly after local midnight. It now plays the same day in seconds when the day is younger than about four hours.

**CI for DASH1** — Run 26 at `8ec9cd176bc15cf0a269e2826210ae45c990a54a` (https://github.com/wvsever/Flie/actions/runs/46321974755): **success**.

**Results: F2 work-order photos, 29 November 2026** — Commit `46b5f53afbe8238e8460f72fd46b572ea2c320c3`. `npm run check`: pass, with 353 backend tests (6 of them for photos), 85 Angular tests (4 of them for the photo queue), the cost workload, 62 Playwright tests (2 of them for photos) and 14 of 14 smoke checks.

- **Access:**
  - Administrators, the site's supervisor and the assignee can list and open the photo.
  - A worker not on the order gets 404 for the list and the image.
  - Anonymous callers get 401.
  - The photo cannot be reached through another order's path.
  - Only the assignee may upload (the supervisor gets 403), only while the order is in progress (409 `not-in-progress`).
  - A cross-site upload is refused (403).
- **Content:**
  - JPEG bytes declared as PNG, SVG, plain text and an empty body get 422; a body over 2 MiB gets 413.
  - No record is created for any refused upload.
  - The 21st photo on an order is refused (`too-many-photos`).
  - The stored object key is random and does not contain the order ID; the SHA-256 is recorded.
- **Replays and interruptions:**
  - The same upload again gives 200 with `replayed: true`; the same ID with other bytes is `mutation-reused`, and one record remains.
  - With R2 failing, the upload left a hidden reservation; the retry finished it.
  - A reservation abandoned two days earlier was swept, with its object, on the next upload.
- **Device queue:** network failures wait and refusals are marked for the worker. The queue refuses the 11th photo and anything over 20 MB, and one member's waiting photos are invisible to another member on the same device.
- **Browser:** Robin added a real PNG while offline. It was resized and kept as "waiting", uploaded after reconnecting, and the supervisor opened it on the site page; the decoded image width was checked. Axe found no violations.
- **Bug found by the browser test:** Angular 22's default fetch backend throws when asked for upload progress, so every upload failed until the queue switched to XMLHttpRequest. The unit tests had replaced the HTTP layer, so only the browser test caught it.
- **Cost:** with one work order per worker and two 150 KB photos each per day, the week made 250 R2 writes (Class A) and stored 38.4 MB, about 1.7 GB a year before backups. An upload wrote 10 D1 rows and read at most 20. Daily writes peaked at 2.13 % of the free allowance, on Monday with work-order setup.

**CI for F2** — Run 27 at `5769322252373c129259b4c00f055b21820f6713` (https://github.com/wvsever/Flie/actions/runs/46324649651): **success**.

**Results: F1 planning, 30 November 2026** — Commit `f374516308183c7555dab8d60a38b8283f0bb715`. `npm run check`: pass, with 367 backend tests (14 of them for planning), 89 Angular tests (4 of them for the schedule card and the plan page), the cost workload, 66 Playwright tests (4 of them for planning) and 14 of 14 smoke checks.

- **Rules:**
  - Back-to-back shifts are accepted and an overlapping one is refused.
  - An absence over a planned shift is refused, and so is a shift over an absence.
  - A shift at a site the worker is not assigned to gets 422; one before the worker's engagement is `no-engagement`; an end before the start gets 422.
  - Supervisors and workers get 403 for planning, and removing an unknown shift is 404.
  - A repeated shift request replays, and the same ID with other times is `mutation-reused`.
- **Publishing:**
  - Robin sees nothing before the first publish, then only his own shift (never Kim's).
  - A draft move stays invisible until the next publish, which the plan reports as unpublished.
  - Revision 2 lists the removed and the added shift.
  - A repeated publish replays, and a publish based on an older revision is `stale-revision`.
  - Each change and publish writes an audit event.
- **Browser:** an administrator plans and publishes from the **Plan** tab. Robin sees the shift on Today. While Robin's phone is offline, the shift is moved and republished; after reconnecting, Robin's card says the plan changed and lists "Cancelled" and "New". Axe found no violations, and Settings opens from the account menu. Signing out still reaches the sign-in page when the server cannot end the session: the server answers 503 `session-not-ended` and clears the cookie (API test with a trigger that refuses the write), the page says the server could not confirm it, and without a connection the member stays signed in and is told that signing out needs one (browser tests). The demo company now includes vehicles and mileage, time-off requests and payroll mappings, all made through the API: three vehicles (two assigned), 10 trips over the last week with one reasoned correction, five requests (two waiting, two approved, one refused) and two mapping versions. `node scripts/demo-data.ts --rehearse` passed in Dutch and French; the regenerated snapshot has 3,399 rows in 37 tables, and one nightly reset of it writes 20,075 rows, indexes included (`demo-snapshot.test.ts`). In a browser, the administrator saw the vehicles, the trips, the waiting requests on Plan and a payroll week that reconciled to the minute, and Dries Aerts saw his van on Today. The time card shows **Loading…** and no buttons until the day is known from the device, a waiting action or the server, so a member without a worker record no longer sees **Start work** for a moment (unit test, which fails on the old card). This was found on the live demo, where D1 refused writes after the account passed the free daily row-write limit and sign-out answered 500. An administrator's tab bar holds Today, Plan, Hours and Sites, and a **More** menu lists Workers, People, Payroll export, Vehicles, Official attendance and Settings; the browser test opens each, checks that the menu closes after navigating and on Escape, and Axe finds no violations with the menu open.
- **Layout fixes from screenshots:** the add form's feedback is shown under the form instead of at the top of a long page, and Plan has its own clipboard icon, distinct from Hours.

**CI for F1 planning** — Run 28 at `75f0d49559b7dfd9bee8f26444a6143e6b0ed169` (https://github.com/wvsever/Flie/actions/runs/46326406291) **failed** in the lost-answer test, which runs 25 to 27 had passed. **Send now** stayed disabled, so the intercepted request never settled. That showed a real gap: time actions had no send timeout, so a request that hangs on a site network would block the outbox indefinitely. Outbox sends now give up after 10 seconds and count as offline. The action stays on the device, and resending it is a replay. A unit test covers a request that never answers, and the browser test allows for the timeout. The desktop airplane-mode failure followed from the first, through the shared database.

Run 29 at `11fff317951b482bf4a5b988e287649664ed519e` (https://github.com/wvsever/Flie/actions/runs/46327620876): **success**.

**Results: F2 retention and storage budget, 30 November 2026** — Commit `39d5c308f59bde8c2de959eb96d1be91e736a6db`. `npm run check`: pass, with 370 backend tests (3 of them for retention and the budget), 90 Angular tests, the cost workload, 68 Playwright tests (2 of them for photo settings) and 14 of 14 smoke checks.

- **Policy:**
  - The defaults are 730 days and 8 GiB until saved, and usage counts all photos.
  - Saving needs the version read (an old version gets 409), and values outside 30–3650 days or below 100 MB get 422.
  - Supervisors and workers get 403.
- **Budget:** with a 100 MB budget filled to two photos short, two uploads succeed and the third is refused with `storage-budget`.
- **Retention:** the scheduled handler deleted a 31-day-old photo of an accepted order with a 30-day period, object and record, with one audit event. It kept a 29-day-old one and a 400-day-old photo of a completed but not yet accepted order. A second run deleted nothing more.
- **Cost:** the nightly run read 3 rows when nothing had expired.
- **Bundle:** moving the 41 page-only error messages out of the core catalogue keeps the initial bundle at 297.27 kB.
- **Lost-answer test:**
  - A logged run showed that, with Playwright's `route.fetch()`, the page's request sometimes completed normally without being intercepted.
  - The test now blocks the phone's own sends, posts the phone's exact stored request itself, and checks that the resend is a replay that records nothing new.
  - It passed 30 of 30 runs (5 repetitions of the offline file on both projects).

**CI for F2 retention** — Run 30 at `394b83bb25c9c0edb6ac17d3b8c8517b25d8b854` (https://github.com/wvsever/Flie/actions/runs/46330599731): **success**, the first run with the rewritten lost-answer test.

**Results: T3 approval history, 30 November 2026** — Commit `61f33431870215483ab537efc0f46c60bd601d48`. `npm run check`: pass, with 372 backend tests (2 of them for the history), 90 Angular tests, the cost workload, 68 Playwright tests and 14 of 14 smoke checks.

- **Approvals:** Robin's week was approved, reopened, changed, approved, reopened and approved again. The history lists three approvals of 16.5, 20.5 and 20.5 hours, each with its reopen reason and the names of who approved and reopened it.
- **Immutability:** the first approval's stored snapshot was byte-for-byte unchanged at the end.
- **Replays:** a repeated approval was refused with 409 and added no row.
- **Export:** the default export gave the latest figures (1230 minutes). Naming the first approval gave its figures (990 minutes), and an approval named for another week gave 404.
- **Scope:** the supervisor of Robin's site sees the history; a worker with no time at their site is 404, a worker gets 403 and anonymous callers 401.
- **Browser:** after reopening, the administrator sees the approval history with the reason and downloads the earlier approval's CSV. Axe found no violations.

**CI for T3** — Run 31 at `e013f9a5161284a3ec1c5d96ec5ff5be5916e28b` (https://github.com/wvsever/Flie/actions/runs/46332294465): **success**.

**Results: REL1 backup and restore rehearsal, 30 November 2026** — Commit `87e645acc6ddac2f545f7a1e42ed7f0fe3a46fc9`. `npm run rehearse:backup`: 17 of 17 checks passed, in 29.8 seconds locally (seed 10.1 s, backup 5.2 s, restore 4.5 s, verify 10.0 s).

- **What it covered:** 25 tables and 39 rows, including the migration log, a work order and 3 synthetic photos; the export was 23,237 bytes.
- **Checks:**
  - Every non-empty table was identical after the restore.
  - The restored database had no pending migrations.
  - Every restored photo matched its recorded SHA-256.
  - After one restored row was changed, the comparison reported the difference.
- **Runs:** in `npm run check` (pass, with 372 backend, 90 Angular, 68 Playwright tests and 14 of 14 smoke checks) and as a CI step.
- **Tooling finding:** `wrangler d1 export` has no `--persist-to` option. The rehearsal gives each side its own project directory instead, which matches how an operator works with separate environments.
- **Not proven locally:** remote export limits and duration, D1 Time Travel, R2 throughput for large photo sets, and a restore into a real staging account.

**CI for the backup rehearsal** — Run 32 at `99e3b30cc3240223106e172306a8e19890e75675` (https://github.com/wvsever/Flie/actions/runs/46333986032): **success**, including the new rehearsal step.

**Results: REL1 personal data export, 30 November 2026** — Commit `5f188a737c7698a7f457ff4ff076adb109a709b1`. `npm run check`: pass, with 375 backend tests (3 of them for the export), 90 Angular tests, the cost workload, 14 of 14 smoke checks, 17 of 17 rehearsal checks and 70 Playwright tests (2 of them for the export).

- **Completeness:** with Robin given a record in every table that can hold personal data, all 15 sections were non-empty.
- **Exclusion:**
  - Kim's worker ID and Kim's shift note did not appear in Robin's export.
  - The export contained no session token hashes and no identity-provider subject.
  - Photos were listed with a download path that keeps the usual access checks.
- **Lookup:** looking Robin up by member ID gave the same subject. Kim, a worker without a login, had an empty member section.
- **Audit and access:** each export wrote one `privacy.export` audit event. Supervisors and workers get 403, anonymous callers 401, an unknown worker 404, and a request without an ID 422.
- **Browser:** the administrator's link on Workers downloads the JSON, and Axe found no violations.

**CI for the privacy export** — Run 33 at `ec0ed49587d2ec037040aeeb75fb3bc15d9455e7` (https://github.com/wvsever/Flie/actions/runs/46335609930): **success**.

**Results: REL1 accessibility gate, 30 November 2026** — Commit `6346c2d4268f921ad43088d24892de8a6fe74502`. `npm run check`: pass, with 375 backend tests, 90 Angular tests, the cost workload, 14 of 14 smoke checks, 17 of 17 rehearsal checks and 80 Playwright tests (10 of them for this gate).

- **Coverage:** 8 administrator, 4 supervisor and 1 worker screens, each in English, Dutch and French on mobile and desktop Chromium. Every one passed Axe (WCAG 2.0 A and AA, 2.1 AA and 2.2 AA rules), set the page language and did not scroll sideways.
- **Reflow:** the administrator screens also passed at 320 CSS pixels in French. That check found the Hours page 2 pixels too wide once a timesheet row exists; fixed with tighter cells below 360 pixels and a table box that scrolls on its own.
- **CI run 34 and text spacing:**
  - CI run 34 at `386e323129cc5aab832b0e258b4fe551998dc8d8` (https://github.com/wvsever/Flie/actions/runs/46339242091) **failed** the 320-pixel check on desktop: the Hours page was 25 pixels too wide.
  - The runner's fonts are wider than the local ones. Widening the letters locally found two causes: the six-tab bar's longest label, and timesheet cards growing to their table's width.
  - Fixed: tab items now shrink and clip a long label with an ellipsis, keeping the full accessible name, and cards shrink so their table scrolls inside its own box.
  - The test now also applies WCAG 1.4.12 text spacing (letter spacing 0.12 em, word spacing 0.16 em, line height 1.5) to every administrator screen at 320 pixels, so it no longer depends on the runner's fonts.
  - CI run 35 at `7cc9815731f2e1956c1ee4788ad7bfc8bf9d66e5` (https://github.com/wvsever/Flie/actions/runs/46341641561) then **failed** on Axe's `scrollable-region-focusable` rule: with the runner's fonts the tables really scroll inside their boxes, and a scrollable box must be keyboard-reachable.
  - Each box is now focusable, with a region role and the same "hours of …" name as its table caption.
  - Axe now also runs after the text spacing is applied. Locally that check failed without the fix and passed with it.
- **Keyboard:** a supervisor started and stopped work using only Tab and Enter, and every element that took focus showed an outline or ring.
- **Not proven by automation:**
  - screen-reader use (VoiceOver, TalkBack, NVDA);
  - native-speaker review of Dutch and French;
  - colour contrast in sunlight on site;
  - physical-device zoom and text-size settings;
  - keyboard use of the site chooser, approvals, work orders and planning, which are covered only by Axe and pointer tests.

**CI for the accessibility gate** — Run 36 at `2fb15cb` (https://github.com/wvsever/Flie/actions/runs/46343749328): **success**, after the focusable table boxes.

**Results: REL1 retention, 30 November 2026** — `npm run check`: pass, with 394 backend tests (16 new: 8 domain rules for retention, 8 API tests), 90 Angular tests, both workloads, 14 of 14 smoke checks, 17 of 17 rehearsal checks and 82 Playwright tests (2 new for the setting).

- **Default:** a new installation has no time-record period. With records ten years old, the nightly run deleted nothing and wrote no sweep event.
- **Boundary:**
  - With a one-year period, the approved week just before the first kept week was deleted with its events, site link, added events, timesheet, approval and its event's audit row. The first kept week stayed whole.
  - A shift that starts before the boundary and ends after it keeps its whole week (domain test).
  - 29 February counts back to 28 February.
- **Unapproved weeks:** an old week that was not approved stopped deletion there. The approved week after it was also kept, and the sweep reported one blocked worker.
- **Repeat:** a second run deleted nothing more and was audited again with zero counts. A worker's current time read the same before and after a sweep.
- **Sessions and invitations:** expired and revoked sessions were deleted, and the administrator's live session still worked. Invitations accepted, revoked or expired 40 days ago were deleted; those from 5 days ago were kept.
- **Access:** supervisors and workers get 403 on reading or changing the period, anonymous callers 401. Periods outside 1 to 30 whole years, fractions and strings get 422. A stale version gets 409. Each change is audited.
- **Privacy of the record:** the sweep's audit event and the nightly log hold counts only. The test checks the audit event does not contain the worker's ID.
- **Capacity:** with 100 workers each holding five expired approved weeks (5,000 events), a nightly run read at most 2,654 rows and made at most 17 D1 calls. Clearing the backlog took 26 runs, and nothing newer was touched. A first version that looked at 8 workers per run read 4,678 rows, too close to the guard; the run now stops after 4 workers or 200 old events.
- **Browser:** an administrator sets 30 years under **Settings → Time records**, the choice survives a reload, Axe finds no violations, and clearing it shows again that nothing is deleted.
- **Not proven:** the cron trigger on a deployed Worker, and remote D1 timing for the deletes.

**CI for retention** — Run 38 at `0842a24` (https://github.com/wvsever/Flie/actions/runs/46349416128): **success**.

**Results: REL1 erasure of one person, 30 November 2026** — `npm run check`: pass, with 414 backend tests (20 new: 5 domain rules, 15 API tests), 90 Angular tests, both workloads, 14 of 14 smoke checks, 17 of 17 rehearsal checks and 84 Playwright tests (2 new).

- **Completeness:** the test person was a synthetic former worker with a login and a record in every table that can hold personal data. After erasure, a search of every column of every table found neither the full name nor the first name.
  - The worker and member became `Former worker 1` and `Former member 1`, and the sign-in subject was removed.
  - Their session, accepted invitation, absence and photo were deleted, the photo's R2 object included.
  - The approved week, its approval, the time events and the accepted work order stayed. The CSV export showed the label.
- **Others intact:** every other user, worker, time event, timesheet and shift was byte-for-byte the same before and after.
- **Refusals:** each obligation alone refused with exactly that reason and changed nothing, the photo object included:
  - an active member;
  - a live session;
  - an engagement or assignment without an end;
  - a future shift;
  - an unaccepted work order;
  - a submitted week, and a week with time but no approved timesheet.

  A seeded active worker got all their reasons at once.
- **Confirmation and repeats:**
  - A missing, empty, wrong or non-text name got 422, and the typed name matched ignoring spaces and case.
  - A repeated erasure got 409 `already-erased`; the next person erased became `Former worker 2`.
  - Renaming the erased worker and reactivating the erased member got 409.
- **Access and audit:**
  - Supervisors and workers get 403, anonymous callers 401, an unknown worker 404 and a malformed ID 422.
  - The audit event names the administrator, the IDs and the labels, and not the old name.
- **Browser:** for a worker whose engagement had not ended, **Erase** listed "Their engagement has not ended.", Axe found no violations and the worker was unchanged.
- **CI run 39 and the sticky bars:**
  - CI run 39 at `e823581` (https://github.com/wvsever/Flie/actions/runs/46352444230) **failed** one mobile check: Axe's `target-size` rule in the new erase test.
  - Locally, forcing the DejaVu Serif font reproduced it. The test had scrolled down to the panel, so another row's **Deactivate** button sat half under the sticky top bar, and Axe counts a partly covered button as too small. Where that happens depends only on the scroll position and the fonts installed, not on the layout.
  - The Axe helper now takes the top bar and the tab bar out of the sticky and fixed positions while it scans, and puts them back afterwards. It also names the elements behind any violation.
  - With the serif font forced, the same scan passed on mobile and desktop.
- **Not proven:** erasure through the browser end to end, because the shared browser-test database has no fully settled former worker (the API tests cover it). Erasing a member without a worker record has no button yet. Free text others wrote is not rewritten.

**CI for the Axe fix** — Run 40 at `8b55b9b` (https://github.com/wvsever/Flie/actions/runs/46354695373): **success**.

**Results: REL1 release notes, 30 November 2026** — Drafted [0.1.0 release notes](release-notes.md) and an [operator checklist](company-deployment.md#operator-checklist-from-a-fresh-account-to-a-pilot-crew).

- **Claims checked:** each status in the release notes was checked against the feature details, and each feature against its evidence results. Four Status lines were out of date and were corrected:
  - colleague records are tested;
  - the offline grace was accepted;
  - photos are work-order evidence;
  - accessibility covers every screen.

  Two Status lines were reworded to start with a status word.
- **New check:** `npm run check:release-notes` passes with 37 features, 16 listed and 26 `npm run` commands that all exist. Changing one status in the notes to a wrong value made it fail with a message naming the feature.
- **Fixed in `check-docs`:** it took a table row linking a feature named "AI-assisted …" for a register entry. Register IDs never contain spaces, so it now ignores link text with spaces; the register count stayed at 101.
- **Not proven:** the checklist has not been followed in a real account, and the first administrator still needs SQL.

**CI for the release notes** — Run 41 at `c91641a` (https://github.com/wvsever/Flie/actions/runs/46356947620): **success**.

**Results: REL1 first-administrator command, 30 November 2026** — `npm run rehearse:bootstrap`: 10 of 10 checks passed in about 23 seconds, against a throwaway local database with no account.

- **Empty database:** the command printed one 43-character link at the given `https` address. The invitation table held an administrator invitation whose hash is the SHA-256 of the printed token, and the token itself appeared nowhere in the database. The setup record was deactivated, had no sign-in and was not an administrator.
- **Repeated run:** the unused link was revoked and one new pending link issued. Both runs were audited.
- **Administrator exists:** the command exited 1, printed no link and changed nothing.
- **Bad input:** a missing name or a plain `http` address exited 2 before reading the database.
- **API test** (415 backend tests in all): an invitation in the command's format previews as an administrator invitation. Reactivating or promoting the setup record gets 409 `setup-record`.
- **Not proven:** a run against a remote D1 database and a sign-in through a real identity provider.

**CI for the first-administrator command** — Run 42 at `1584eb3` (https://github.com/wvsever/Flie/actions/runs/46359559026): **success**.

**Results: keyboard-only main flows (U1, REL1), 30 November 2026** — `tests/e2e/keyboard.spec.ts`: 5 flows on mobile and desktop Chromium, 10 runs, all passing. They use only Tab, Enter, the arrow keys, Escape and typed text. Every element focused on the way had to show a focus ring, and after each action focus had to land on a named element, never the page body.

- **Flows:**
  - a worker chooses a site, starts with the site pending, links it later and stops;
  - an administrator creates and assigns a work order, the worker starts and completes it with a note, and the supervisor accepts it;
  - an administrator plans and publishes a shift;
  - a reviewer adds a forgotten stop with a reason and approves the week;
  - an administrator adds a worker, deactivates them, reaches the erase refusal and closes it with Escape.
- **Found and fixed in the app:**
  - **Time actions:** after Start work, Stop work, and closing or confirming the site chooser, focus fell to the page body, because the pressed button was replaced. Focus now moves to the state line ("Working since …"), which a screen reader reads.
  - **Work orders:** after create, assign, start, complete and accept, focus also fell to the page body. It now moves to the order's title. Mark complete moves focus into the note field, and Cancel returns to the order.
  - **Disabled while saving:** adding a worker, adding a shift, publishing, adding a correction, approving and a refused erase lost focus, because a focused button that becomes disabled loses focus in Chromium. A shared helper now puts focus back on that control after the view updates, or on a sensible fallback when it is gone: the name field, the plan confirmation, the correction's first field or the person's name. It acts only if focus was actually lost.
  - **Date fields:** they showed no focus ring while their day, month or year part had focus. They now get the same ring through `:focus-within`.
  - **Erase panel:** it now closes with Escape and returns focus to its Erase button.
- **Bundle size:** the first version used Angular's `afterNextRender` and pushed the initial bundle from 297.95 kB to 300.47 kB, over its 300 kB warning budget. Waiting two animation frames does the same here, and the bundle is 298.10 kB.
- **Full check:** `npm run check` passed with 415 backend tests, 90 Angular tests and 94 Playwright tests. Two test-side problems were fixed on the way:
  - Tab enters a radio group at the checked option, so the helper starts there;
  - the chooser's options load after it opens, so the helper waits for them.
- **CI run 44 and long names:**
  - CI run 44 at `0a960ce` (https://github.com/wvsever/Flie/actions/runs/46366801899) **failed** the 320-pixel reflow check on the Hours page: 22 px too wide with WCAG text spacing.
  - Forcing DejaVu Sans locally, after the whole mobile suite had run, reproduced it. The keyboard test's worker "Keyboard leaver 1796017470173 (demo)" had a long unbreakable number, and its name heading widened the timesheet card.
  - Names in timesheet headings now wrap anywhere, as row titles already did. The reflow check now always uses DejaVu Sans, so local runs match the runners, and its failure message names the elements that stick out.
  - The first full check afterwards showed one flaky step: the site chooser re-renders its options when the site list arrives, and arrowing through them before that missed the target. The test now waits for the list, which passed three runs in a row. The flaky run also left a worker working, which made four later time and timesheet tests fail; they passed once it was fixed.
  - `npm run check` then passed with 439 backend tests, 94 Angular tests and 94 Playwright tests.
  - A local full check afterwards failed five worker-time tests: Robin was clocked in by an unknown start a minute after a test had stopped work. The keyboard tests had left signed-in pages from their extra browser contexts open for the rest of the run, which is the likely source; the cause is not proven. Each keyboard test now closes the contexts it opens. Two full runs then passed, the second as `npm run check` with 439 backend, 94 Angular and 94 Playwright tests. If an unexplained start reappears, look for another page that stays signed in as Robin.
- **Not proven:** screen-reader output itself (VoiceOver, TalkBack, NVDA), keyboard use of every other screen and dialog, and physical keyboards on phones.

**CI for the long-names fix** — Run 45 at `83ee7ca` (https://github.com/wvsever/Flie/actions/runs/46372161476): **success**.

**Results: search in long site lists (U1), 30 November 2026** — Today's site chooser shows a search field when it lists more than eight sites. Tested with a synthetic list of 40 sites, two of them spelled "Chaussée" and "CHAUSSEE".

- **Unit tests** (`site-search.spec.ts`, 4 tests; `time-card.spec.ts`, 5 new tests):
  - "chaussee" and "CHAUSSÉE" find both spellings; every word must match, in any order;
  - eight sites or fewer show no field;
  - with no match, the planned sites, the selected site and **Not known yet, choose later** stay listed, and the chosen site can still be confirmed;
  - the field is empty again the next time the chooser opens;
  - with the site list request failing, the search runs on the list cached on the device.
- **Browser tests** (`tests/e2e/site-search.spec.ts`, 3 tests on mobile and desktop Chromium, the 40 sites served by the test):
  - typing narrows the list and the polite live region reads "Other sites matching: 2 of 40", or "No other site matches …"; Axe found no violations with the field open;
  - after a reload with the site list request cut off, the search still finds the site from the cached list;
  - by keyboard: Tab reaches the labelled field with a visible focus ring, Enter in it does nothing, Tab enters the radio group, the arrow keys reach the match, and **Use this site** returns focus to the state line.
- **Scope:** the search matches site names only. Addresses of sites the worker is not planned on stay access-controlled and are not sent to the phone ([ADR 0005](adr/0005-worksite-access-and-effective-dates.md)), so the task's address search is limited to what the worker can already see.
- **Bundle size:** the initial total is 298.21 kB, under the 300 kB budget (298.10 kB before).
- **Full check:** `npm run check` passed with 439 backend tests, 103 Angular tests, 14 smoke checks, 17 backup rehearsal checks, 10 bootstrap checks and 100 Playwright tests.
- **Not proven:** screen-reader output for the announced count, and typing on physical phones.

**Results: sign-in and laptop layout (U1), 30 November 2026** — Local only, synthetic data. The demo sign-in lists each role with what it does, worker first. On laptops the navigation shares the header row and Today, Plan, Sites, Workers and People use two columns; phones and tablets keep one column in the same order.

- **Screens checked** in Chromium at 1440 × 900, 820 × 1180 and 390 × 844 as the administrator and a worker: the administrator's Today fits in 900 pixels (it scrolled before), and the worker's Today is 981 pixels tall (1,056 before).
- **Unit test:** `sign-in.spec.ts` checks the worker first, each choice's accessible name ("Continue as …, Worker"), the role hint and the initials.
- **Bundle size:** 300.00 kB initial, at the 300 kB budget (299.59 kB before); the sign-in and connection styles load with their own pages.
- **Full check:** `npm run check` passed (exit 0) with 503 backend tests, 135 Angular tests, 2 workloads, 14 smoke checks, 18 backup rehearsal checks, 10 bootstrap checks and 106 Playwright tests, including the Axe checks on every screen.
- **Not proven:** layout on physical phones and laptops, and a screen-reader test by a person.

**Results: planning grid and hours rows with the Flemish demo company (U1), 30 November 2026** — Local only. `npm run demo:data -- --reset --language nl`: 12 people on 5 sites, 120 planned shifts, 65 approved weeks, 7 waiting, 12 work orders; 4 of 4 checks passed. Each page was opened as the administrator, a supervisor and a worker at 1440 × 900, 820 × 1180 and 390 × 844, with Axe (WCAG 2.2 AA) on every page.

| Page, laptop | Before | After |
|---|---:|---:|
| Planning | 5,197 px | 1,476 px |
| Hours to review (administrator) | 3,426 px | 1,515 px |
| Today (supervisor) | 1,998 px | 1,531 px |

- **Found and fixed:** the plan grid widened the tablet page by 70 pixels until its card was allowed to shrink. No page now scrolls sideways, and Axe found no violations.
- **Expected:** the administrator's Today asks for their working time and gets 409 `no-worker`, because that account is not linked to a worker record; the page says so, but the browser logs the response.
- **Unit tests:** the grid's rows, planned hours and the **+** shortcut (`plan.spec.ts`), and the shortened plan on Today (`my-schedule.spec.ts`).
- **Bundle size:** 299.88 kB initial; the new styles load with their pages.
- **Full check:** `npm run check` passed (exit 0) with 526 backend tests, 137 Angular tests, 2 workloads, 14 smoke checks, 18 backup rehearsal checks, 10 bootstrap checks and 106 Playwright tests. A first run failed the plan browser test twice: the grid showed two remove buttons with the same name (one shift per browser project on different days), and on a phone the planned day was not on screen. Remove buttons now name the date, and a phone shows the day of a new entry.
- **Not proven:** a crew much larger than 12 on the grid, and use on physical devices.

**Results: Today for workers (U1), 30 November 2026** — Local only, the Flemish demo company, three workers on a 390 × 664 phone screen. **Start work** or **Stop work** now ends 365 to 401 pixels from the top (about 600 before), and the page is 1,364 to 1,654 pixels tall (1,509 to 1,759 before). Axe found no violations. The first full check failed one browser test that had been changed for the new layout: in the shared test database another test gives Robin a second site, so Today rightly keeps the site card; the test now looks at the whole page. Writing it also showed that a worker who starts without a site would lose sight of the planned site, so the working-time card now says **Planned today** in that case. `npm run check` then passed (exit 0) with 584 backend tests, 163 Angular tests, 2 workloads, the first-download check at 296.27 kB, 14 smoke checks, 18 backup rehearsal checks, 10 bootstrap checks, the demo rehearsal and 118 Playwright tests. Not proven: use by workers on site.

**CI for site search** — Run 46 at `1f8781f` (https://github.com/wvsever/Flie/actions/runs/46374962077): **success**.

**Results: retention of plans, work orders and audit events (REL1), 30 November 2026** — Three more retention periods, each unset by default ([ADR 0012](adr/0012-record-retention.md#amendment-plans-accepted-work-orders-and-audit-events-30-november-2026)). Local D1 and R2 in workerd, synthetic data only.

- **API tests** (`retention-records-api.test.ts`, 8 tests):
  - **Unset default:** shifts, absences, revisions, an accepted work order and audit events 20 years old stayed, and no `retention.records-sweep` event was written.
  - **Setting periods:** setting one period kept the others, and each change was audited with all four values.
  - **Refusals:** 0, 31, 1.5, "2" and `true` got 422 naming the field. Supervisors and workers got 403, anonymous callers 401, and nothing was saved.
  - **Plans:** a shift and an absence on the day before the cutoff were deleted with their audit events. Those on the cutoff day and a future shift stayed. Of four old schedule revisions, the newest two stayed.
  - **Work orders:** an accepted order last changed the day before the cutoff was deleted with its photo row, R2 object, history and audit event. Kept were an accepted order changed on the cutoff day, plus a completed and an assigned order 400 days older, each with its photo object.
  - **Audit events:** an old sign-in and old events about a deleted shift and a deleted work order were deleted. Kept were a recent sign-in and old events about the existing worker and site, the company, an erasure and a timesheet.
  - **Audit window:** with 600 old events about a kept worker and one about a deleted shift, the first run looked at 200 and stopped there. The later runs reached the orphan, deleted it and started a new pass. All 600 kept events stayed.
  - **Repeated sweep:** a second run deleted nothing more.
- **Domain tests:** cutoffs for unset periods, the same calendar day whole years back, 29 February, and the audit type lists.
- **Settings page:** 2 Angular tests and the browser test show four labelled choices, all unset. Saving sends all four with the version, and they survive a reload; Axe found no violations. The test sets them back to unset for the shared database.
- **Found by the capacity run and fixed:** see the capacity results in [EV-e4020727-48dc-4cb4-938e-42cc3b842c82](#ev-e4020727-48dc-4cb4-938e-42cc3b842c82). The first version's nightly run read 10,849 rows and made 77 D1 calls. The other sweeps now skip a night that deleted time records, run with smaller limits, and walk old audit events through an index range. The photo sweep, built earlier, made one D1 call per expired photo and now makes one per batch.
- **Full check:** `npm run check` passed with 450 backend tests, 105 Angular tests, 14 smoke checks, 17 backup rehearsal checks, 10 bootstrap checks and 100 Playwright tests. The initial bundle is 298.21 kB.
- **Not proven:** the sweeps against a remote D1 database, R2 deletes in a real bucket, and the nightly trigger in staging.

**CI for retention of plans, work orders and audit events** — Run 48 at `aab1702` (https://github.com/wvsever/Flie/actions/runs/46379895447): **success**.

**CI run 47 and a late time refresh, 30 November 2026:**

- **The failure:** CI run 47 at `e7f25d6` (https://github.com/wvsever/Flie/actions/runs/46377936113) **failed** two desktop browser tests. In the first, a worker started with the site pending and then chose a site. The card briefly showed "You are not working." with the site chooser open, then "Working since" again, and **Use this site** did nothing. The second, a timesheet test, timed out after it. Run 48 on the next commit passed.
- **The cause, in the app:** each refresh of the time card asks the server for the day. A refresh sent before a tap could answer after it. The card then showed the day as it was before the tap, and dropped the tap from the actions confirmed on the device. A site chosen at that moment found no open start, and the chooser silently stayed open.
- **The fix:** a refresh now drops only the actions that were confirmed when it was sent, and an answer is ignored once a newer refresh has been sent.
- **Tests:** two Angular tests reproduce the race with a refresh still on its way when the worker taps **Start work**. The first fails without the fix. Afterwards `npm run check` passed with 450 backend tests, 107 Angular tests, 14 smoke checks, 17 backup rehearsal checks, 10 bootstrap checks and 100 Playwright tests.
- **Not proven:** that this was the only cause of run 47's failure. The shared browser-test database can still let one test's worker state affect another.

**CI run 49 and a tap during a running sync, 30 November 2026:**

- **The failure:** CI run 49 at `79bb12f` (https://github.com/wvsever/Flie/actions/runs/46382551722) **failed** the keyboard flow on desktop. The worker stopped work, but the card still showed "1 action(s) recorded on this device, waiting to be sent". The server therefore still had the worker working, and three later tests that start work for the same worker timed out.
- **The cause, in the app:** a tap made while the outbox was already sending joined that run. The run only sent the actions that were waiting when it began, so the new tap stayed on the phone until the next reconnect, tap or **Send now**. A worker could believe they had stopped while the server never heard it.
- **The fix:** the run now looks again for waiting actions after each send, still in order and trying each once per run.
- **Tests:** an outbox test taps Stop work while the start is being sent; it fails without the fix. Afterwards `npm run check` passed with 450 backend tests, 108 Angular tests, 14 smoke checks, 17 backup rehearsal checks, 10 bootstrap checks and 100 Playwright tests, and a second browser run passed all 100 tests.
- **Likely link to run 47:** the same stranded tap can leave the shared test worker in the wrong state for the tests after it. That fits run 47's failures too, though it is not proven.

**CI for the outbox fix** — Run 52 at `ea3cc77` (https://github.com/wvsever/Flie/actions/runs/46386894945), which includes `e2899fd`: **success**. Runs 50 and 51 were cancelled by newer pushes.

**Results: rate limits (REL1), 30 November 2026** — [ADR 0015](adr/0015-rate-limits.md). Local workerd, synthetic data; no Cloudflare account, so the binding itself was not exercised.

- **Backend tests** (`rate-limit.test.ts`, 8 tests):
  - **Memory counter:** 3 of a limit of 3 allowed and the 4th refused. It was still refused 1 ms before the window ended and allowed when the new one began. Keys and kinds counted separately. 1,000 keys with room for 100 left at most 100 in memory.
  - **Which requests count:** sign-in start, callback, invitation preview and the development sign-in by address, with `unknown` when the address is missing. Changes count by member; reads and changes without a session do not.
  - **Template:** the limits in `infrastructure/wrangler.example.jsonc` match the code in both environments.
  - **Sign-in:** the 4th sign-in from one address in a window got 429 with `Retry-After: 60` and reason `rate-limited`, and no session cookie. Another address still signed in.
  - **Changes:** a start and two replays used up a member's limit of 3. The stop that followed got 429 and was not recorded. A read and another member's change were not refused. After the window, the same stop was recorded.
- **Capacity workload:** the burst (100 workers starting in one minute) and the outage backlog (500 changes with replays) ran against the production limits in one memory counter, with no refusals. Rows read and written were unchanged.
- **Deployment template:** rendered for staging with synthetic values. `wrangler deploy --dry-run` listed `AUTH_RATE_LIMIT (600 requests/60s)` and `MUTATION_RATE_LIMIT (300 requests/60s)`.
- **Phones:** an outbox test and a photo-queue test show a 429 leaving the action or photo waiting on the phone, not refused. The message exists in English, Dutch and French.
- **Resend after the wait** (added later on 30 November 2026): an outbox test answers `429` with `Retry-After: 30`. Both queued taps stay pending, nothing is sent for 29 s, and both are sent at 30 s without a tap or reconnect. An API test reads the wait from the header. Today's notice that the phone was asked to slow down exists in English, Dutch and French. Frontend tests: 112 passed.
- **Full check:** `npm run check` passed with 458 backend tests, 110 Angular tests, 14 smoke checks, 17 backup rehearsal checks, 10 bootstrap checks and 100 Playwright tests. The initial bundle is 298.35 kB.
- **Not proven:** Cloudflare's binding in a real account, including its terms on each plan, counting per location, and behaviour under real traffic.

**Results: offline work-order actions (F1, T2), 30 November 2026** — [ADR 0009 amendment](adr/0009-work-orders.md#amendment-offline-actions-30-november-2026). Local only, synthetic data, at commit `89c7753`. `npm run check` passed (exit 0):

- backend: 470 tests in 35 files;
- Angular: 122 tests in 25 files;
- workload: 2;
- smoke checks: 14/14;
- backup rehearsal: 17/17;
- bootstrap checks: 10/10;
- Playwright: 102.

The initial bundle is 298.50 kB.

| Check | Actual result |
|---|---|
| Start and complete offline | An Angular test answers both sends as unreachable. The order shows **In progress**, then **Completed** with the note, marked as waiting. On reconnect the start is sent with version 2, then the completion with version 3 and the note. |
| Replay after a lost answer | The resend carries the same mutation ID; a `replayed: true` answer clears the outbox. |
| Conflict with a supervisor's change | A `stale-version` refusal stays on the order as "Start was not accepted: the order changed meanwhile". **Try again** fetches the order and sends the same action against version 3. |
| Another worker's order | A 403 for an order that leaves the list is shown at the top of the card by title, with the permission message, until **Discard**. |
| Photo taken between an offline start and completion | An outbox test holds back the completion while an earlier photo waits; a time tap behind it is sent. A component test holds the photo until the start is answered, then uploads it. The browser test does start, photo and complete offline on mobile and desktop. On reconnect all three arrive, and the supervisor sees **Completed**, the note and the photo. |
| Found and fixed on the way | Two bugs, each fixed and tested:<ul><li>An online start was confirmed before the card noticed it waiting, so the card did not reload. A reload that failed offline then showed the order as assigned again. The card now reacts to a count of answered actions and keeps confirmed ones; a unit test fails without the fix.</li><li>One sync on reconnecting could fail while the connection settled, so the card now retries up to three times.</li></ul> |
| Throttled outbox | A 429 with `Retry-After: 30` keeps both taps, sends nothing for 29 s and sends both at 30 s. |

**Results: retention of ended records (REL1), 30 November 2026** — [ADR 0012 amendment](adr/0012-record-retention.md#amendment-ended-and-archived-records-30-november-2026), migration `0018`. Local only, synthetic data, at commit `2af4490`. `npm run check` passed (exit 0):

- backend: 478 tests in 36 files;
- Angular: 122 tests in 25 files;
- workload: 2;
- smoke checks: 14/14;
- backup rehearsal: 17/17;
- bootstrap checks: 10/10;
- Playwright: 102.

| Check | Actual result |
|---|---|
| Unset default | With the period unset, a former worker's engagement, assignment, site and project all stay, and no sweep is recorded. |
| One run | With one year set, a deactivated worker without a login, their engagement and assignment that ended the day before the cutoff, and the site and project archived that day are all deleted in one run. The sweep records 1 of each. |
| Boundary day | Records that ended on the cutoff day itself stay. An active worker's ended engagement goes, but the worker stays. |
| Referenced by kept time | A start before the cutoff, kept because time records have no period, keeps the engagement, assignment, worker, site and project. Once that time is gone, the next run deletes them. |
| Not ended | An engagement and assignment without an end date stay, however old, and so do their worker and site. |
| Kept schedule | An archived site named in a kept published schedule stays, and its project with it. |
| Repeated sweep | A second run deletes nothing and records zeros. |
| Access | Supervisors and workers get 403. Values 0, 31, 1.5 and "2" get 422, and 30 and null are accepted. The settings page saves the new period with the others. |
| Capacity | With every period at one year and 60 former workers at 20 closed sites of 5 closed projects added, all of them are gone by the end of the nightly loop. The busiest night read 4,924 rows with 19 D1 calls, against 4,684 before. Every night of the loop counts toward that figure. |
| Finding | The 240 extra rows come from the existing time sweep's worker check: about four rows per worker record every night, so the nightly cost grows with the number of worker records. Deleting former workers lowers it again. Plan nights are the busiest, so the new sweep runs only on nights without plan or work-order deletions. A first version also checked every published schedule for a site; it now checks only the newest two, which are the ones the app reads. |

**Results: erasure labels and a bounded time-sweep check (REL1 follow-up), 30 November 2026** — Two consequences of ended-record retention, fixed on top of `62b0393`. Local only, synthetic data.

| Check | Actual result |
|---|---|
| Duplicate label, reproduced | A new test in `retention-ended-api.test.ts` erases two former workers (`Former worker 1` and `2`), lets the nightly run delete the first, and erases a third. Against the previous erasure code it **failed**: the third got `Former worker 2` a second time. |
| Duplicate label, fixed | With the counter (migration `0019`, `erasure_labels`, seeded from the existing count), the third gets `Former worker 3`. The 15 existing erasure tests pass unchanged. |
| Time-sweep worker check | Now a window of at most 50 workers a night. Same capacity workload, before and after: busiest night 4,924 → 4,572 rows read, rows read over the whole drain 273,352 → 242,588, D1 calls per night 19 both times. The time-record backlog took 26 nights before and 23 after; the other sweeps 91 and 96 nights, which varies with the random order. |
| Full check | `npm run check` passed (exit 0): 479 backend tests in 36 files, 122 Angular tests in 25 files, both workloads, 14/14 smoke checks, 18/18 backup rehearsal checks, 10/10 bootstrap checks, the demo rehearsal and 102 Playwright tests. The initial bundle is 298.50 kB. |

**CI run for the follow-up and a time on the minute, 30 November 2026** — CI run 46409083603 at `d797272` (https://github.com/wvsever/Flie/actions/runs/46409083603) **failed** five browser tests. The first, on mobile, filled the correction time `2026-11-30T11:30:00`; Chromium keeps a `datetime-local` value with zero seconds as `11:30`, so Playwright refused the fill as malformed. That left the shared demo worker clocked in, and four desktop tests that start work for the same worker then timed out. A local Chromium check confirmed it: `…T11:30:00` fails to fill, `…T11:30` and `…T11:30:07` fill. The test now leaves out zero seconds, as the browser does; the 6 timesheet browser tests pass. The failure did not come from the retention change, and happens when the clock lands on second 00.

**Results: the periods read in the law next to each setting (REL1), 5 December 2026** — [ADR 0012 amendment](adr/0012-record-retention.md#proposed-amendment-the-periods-read-in-the-law-shown-next-to-each-setting-5-december-2026), accepted by the owner on 5 December 2026 (checklist item 26) and corrected after the AI second reading. Frontend only: no migration, no API change, no default changed. Local only, synthetic data; nothing reaches a live service. Linux container shared with four other checks.

- **Angular:** `retention-settings.spec.ts` gained 1 test (5 in all): the reference text under **Keep accepted work orders for**, named in its `aria-describedby` after the hint, with seven years to the end of a year, 2026 to 31 December 2033, fifteen or twenty-five years, "Flie does not know" and "not legal advice", and no day count; the same text under the receipt field; time records with their hint alone; one year for work orders saved without an alert. A new `photo-settings.spec.ts` has 2: the photo field described by its hint and the same text, and 30 days saved without an alert.
- **Browser:** a new test in `people.spec.ts` passed on mobile and desktop. It checks the accessible descriptions of the work-order, receipt and photo fields, that past plans do not carry the text, that work orders stay unset, and passes Axe on the settings page.
- **Demo:** the demo company's data did not change, so `npm run demo:snapshot` was not run. The demo guide names the text under the two fields.
- **First download:** 298.95 of 300.00 kB (80.83 kB with Brotli), unchanged: the text is in the lazily loaded page messages, and one message is reused rather than added.
- **Full check before merging main:** `CHECK_PORT_OFFSET=100 npm run check` passed every step in 598 s with 4 jobs: format, lint, type checks, repository checks, build, backend 408 unit tests, 793 in workerd and 21 on Node.js, Angular 631 in 99 files, workloads 2, bundle, smoke 14/14, backup rehearsal 18/18, bootstrap 10/10, Node.js host rehearsal 15/15, demo browser tests 19 and browser tests 224 of 224.
- **After merging main** (one ADR 0023 documentation change), with the machine's load average between 25 and 40, five more `CHECK_PORT_OFFSET=100 npm run check` runs, one with `CHECK_JOBS=2`, each failed only on 5-second test timeouts in unchanged backend files, nearly always `erasure-api` and `customer-privacy-api`'s erasure tests, plus `customer-boundary`, and once in two Angular files and two demo guide tests. Every failed file passed when rerun alone. Every other step passed in those runs or on its own: format, lint, type checks, repository checks, build, backend 408 unit tests, 791 to 792 of 793 in workerd and 21 on Node.js, Angular 631, workloads, bundle, smoke 14/14, backup rehearsal 18/18, bootstrap 10/10, Node.js host 15/15, demo browser tests 19. The browser tests run on their own passed 218 of 224; the six failures, in `shell.spec.ts` and `work-orders.spec.ts`, timed out waiting for the heading after sign-in, and all six passed when rerun (three at once, three with one worker).
- **Not proven:** whether an accepted work order or a photo is a document under VAT Code art. 60, § 4 (each company's accountant); which transactions carry fifteen or twenty-five years (royal decree no. 3, arts. 6 and 9, not read); a deployed installation.

**Results: changing an entry in one correction (T4), 30 November 2026** — [ADR 0008 amendment](adr/0008-timesheet-approval.md#amendment-changing-an-entry-in-one-correction-t4-30-november-2026). Local only, synthetic data, at commit `b4b561f`. `npm run check` passed (exit 0):

- backend: 503 tests in 39 files;
- Angular: 135 tests in 27 files;
- workload: 2;
- smoke checks: 14/14;
- backup rehearsal: 18/18;
- bootstrap checks: 10/10;
- demo rehearsal: passed;
- Playwright: 106.

| Check | Actual result |
|---|---|
| Acceptance example | A Friday shift from 07:00 to a stop tapped at 21:47, with a start the next Monday. A void alone and an added 14:04 stop are each refused with 409, as before. A supervisor's `replace` to 14:04 answers 201. The week's total drops from 14 h 47 min to 7 h 04 min and its revision changes. The recorded event keeps 21:47 and is listed as voided, and the new stop is listed as added. There is one `time.changed` audit event and no `time.added` or `time.voided` event. |
| Replay | The same request again answers 201 with the same outcome. There are still 2 adjustment rows and 1 audit event. The same id for another entry gets 409 `mutation-reused`. |
| Refused | A change that would run into Monday's start gets 409 `inconsistent-timeline`, and one that changes nothing gets 422 `no-change`. A change on an approved week gets 409 `week-approved`. Another worker's event gets 404, and so does moving a start to a site the supervisor does not supervise. A site on a stop gets 422 `start-only`. None of these stores anything. |
| Start without a site | Before the change, the supervisor's approval answers 404, so the week is stuck. Setting it to the yard, which the supervisor does not supervise, gets 404. Setting it to Harbour Lane, where the worker was assigned, answers 201, and the supervisor then approves the week. |
| Review screen | Angular tests: **Change time** appears on recorded entries only. It sends one `replace` with the new instant and no site; for a start it sends the site and no time. It stays disabled until something changes and a reason is given. A refusal keeps the form open, and voided entries are listed as no longer counting. Browser test: a worker starts and stops, an administrator moves the stop one second earlier with **Change time**, and Axe passes on mobile and desktop. |
| Demo company | The corrected week two weeks back now also has a Friday stop tapped at 21:47, moved by the supervisor with `replace` before reapproval; `npm run rehearse:demo` passes. |

**Results: alerts when a rate limit is hit (REL1), 30 November 2026** — [ADR 0015 amendment](adr/0015-rate-limits.md#amendment-alerts-when-a-limit-is-hit-30-november-2026), migration `0022`. Local only, synthetic data, on top of `50ce6de`. `npm run check` passed (exit 0):

- backend: 508 tests in 40 files;
- Angular: 138 tests;
- workload: 2;
- smoke checks: 14/14;
- backup rehearsal: 18/18;
- bootstrap checks: 10/10;
- demo rehearsal: passed;
- Playwright: 106.

The initial bundle is 299.59 kB, the same as main without this change; the change adds 0.08 kB to the compressed transfer.

| Check | Actual result |
|---|---|
| Noted once a minute | With limits of 2, six changes from one member and six sign-ins from one address gave four 429s each. That made exactly two notes: `mutation` for the member and `auth` with an empty subject. The address `203.0.113.9` appears nowhere in the table. |
| Administrator's view | `GET /rate-limit-alerts` lists the member by name, with 1 minute and the minute noted, and the sign-in limit with no member. With notes 2 min, 5 min, 65 min, 23 h 58 min and 24 h 5 min old, it counts 1 sign-in minute and 3 member minutes, latest first, and leaves out the one older than a day. |
| Access | Supervisors and workers get 403, anonymous callers 401. |
| Bounded per instance | A unit test notes a limit and subject once a minute, refuses a fourth subject past a limit of 3 a minute, and notes again in the next minute. |
| Retention | The nightly run deleted notes 31 days and 30 days plus a minute old and kept one 29 days old. |
| Privacy | A member's notes are in their data export, as `rateLimitRefusals`. Erasure deletes the erased member's notes and leaves another member's. |
| Overview | Angular tests: an administrator sees both entries in words, in a status region, with the rest of the overview. Nothing is shown when there are no notes or the request fails. A supervisor never requests it. |

- **Not proven:** the binding and the log notification in a real Cloudflare account. There is no browser test of the alert, because the browser tests cannot reach the limits without refusing other tests' requests in the shared database. The alert is in a status region using existing styles, but Axe has not been run over it.

**Results: holiday and absence requests (E2, first slice), 30 November 2026** — [ADR 0024](adr/0024-absence-requests.md), migration `0026`. Local only, synthetic data, on top of `c932b49`. `npm run check` passed (exit 0):

- backend: 580 tests in 47 files (9 domain rules and 10 API tests new);
- Angular: 167 tests in 34 files (13 new);
- workload: 2;
- first download: 294.43 kB raw, 79.52 kB with Brotli;
- smoke checks: 14/14;
- backup rehearsal: 18/18 over 33 tables;
- bootstrap checks: 10/10;
- demo browser tests: 6;
- Playwright: 112.

| Check | Actual result |
|---|---|
| Time zone | Domain tests: a whole 28 March 2027 counts 1,380 minutes and a whole 25 October 2026 1,500 in Europe/Brussels; 01:00–04:00 on 28 March counts 120; 02:30 that day does not exist and is refused (`nonexistent-time`, also through the API), while 02:30 the next day is accepted; 02:30 on 25 October is its first occurrence, 00:30 UTC. |
| Days and reasons | 31 consecutive days across a month end are accepted, 32 refused; gaps, backwards days, an impossible date, a free-text category and `sick` are refused with 422; the past and more than 400 days ahead are refused; an overlap with one's own pending request is `overlapping-request`, while the free afternoon of a half day is accepted. A member without a worker record gets `no-worker`. |
| Replays and versions | The same request again answers 200 with `replayed: true`; a changed body under the same id, or another worker using it, is 409 `mutation-reused`. A repeated decision replays; the same mutation id with another action is `mutation-reused`; an old version is `stale-version`. |
| Own-record boundary | With Robin's request id, Sam (a supervisor with his own worker record) gets 404 on read, cancel and approve, and Robin gets 404 on Sam's. Workers and supervisors get 403 on the administrator's list, and Robin 403 when approving or refusing his own. |
| Schedule conflict | With a shift planned on the first day, the administrator's list shows it as `planned` and approval is 409 `overlapping-shift` with the shift id as blocker. After the shift is removed, approval puts both days on the plan with the category and request id; a shift over them is then `worker-absent`, and removing one on the plan is `from-request`. An administrator's cancellation without a reason is 422; with one, the days leave the plan. |
| Cancellation | The worker cancels a pending request and an approved one 30 days ahead; an approved one starting today is `already-started`. Domain tests: an administrator cancels an approved request until its last day, then `absence-over`. |
| Privacy and retention | The export lists the request with its category, state, refusal reason and the deciding administrator's name. With a one-year plan period, the nightly run deleted a request whose last day was one day past the cutoff, with its days, history, planned day and audit event, and kept one on the cutoff day. Erasing a former worker deleted their request, days and history. |
| Screens | Angular tests: the worker's list with states and refusal reasons, cancelling with the version seen, a three-day range sent as whole days, a part day on 28 March 2027 sent with its times and the server's `nonexistent-time` shown in words, a backwards range refused before sending, and both buttons disabled offline with the connection notice. The administrator's card keeps **Approve** disabled while a planned shift overlaps, refuses with an optional reason, cancels only with a reason, and asks the plan to reload after an approval or cancellation. |
| Browser | `tests/e2e/absences.spec.ts`, on mobile and desktop Chromium: Robin asks for three days of compensatory rest, Alex approves them on **Plan**, and Robin sees **Approved** after a reload; Axe passes on both screens. The accessibility suite covers the new cards on Today and Plan in three languages and at 320 CSS pixels. |
| Cost | Crew workload, 25 workers, in a run with the report printed: each asks for a five-day holiday and the administrator approves each from the reloaded list. Rows read and written per request: `POST /me/absence-requests` 26 / 23, `GET /me/absence-requests` 12 / 0, `GET /absence-requests` 274 mean and 310 max / 0, an approval 34 / 35. The busiest day stays at 0.88 % of the free requests, 1.69 % of reads and 4.32 % of writes. |

- **Not proven:** a shift planned between the conflict check and the approval batch, which the approval does not see (ADR 0024); payroll mappings and the reconciliation of exported totals, which are not built.

**Results: versioned payroll mappings and a reconciled payroll file (E2, second slice), 30 November 2026** — [ADR 0023](adr/0023-payroll-mappings.md), migration `0028`. Local only, synthetic data and invented `EX-` codes, on top of `94e807a`. `E2E_PORT=8799 DEMO_E2E_PORT=8800 npm run check` passed (exit 0):

- backend: 591 tests in 49 files (6 domain rules and 5 API tests new);
- Angular: 181 tests in 36 files (14 new);
- workload: 2;
- first download: 294.53 kB raw, 79.58 kB with Brotli; the payroll page loads on demand (17.19 kB raw);
- smoke checks: 14/14;
- backup rehearsal: 18/18 over 34 tables;
- bootstrap checks: 10/10;
- demo browser tests: 6;
- Playwright: 114.

| Check | Actual result |
|---|---|
| Reference file | `frontend/src/app/testing/payroll-reference.csv` holds the expected totals of an invented crew week (`payroll-week.ts`): two approved weeks, one worker with leave only and one whose time is not approved. The built file reconciles exactly to it, kind by kind and code by code, and the totals computed from the approved figures equal it. |
| Rounding | One approved week of 480:30, 479:45, 480:00 and 260:10 exports 480, 480, 480 and 260 minutes, the approved 1,700; rounding each day alone would give 1,701. A tie gives the leftover minute to the earlier day. Days that do not add up to the total are rounded alone and the reconciliation shows the difference. |
| Mismatch | With no code for training, the screen names "Training (4:00)", the reconciliation shows −4:00 for that worker and the download stays disabled; with no mapping in force, every used kind is listed. A line added, lost or changed by one minute against the reference file is detected. |
| Versions | Only administrators read or save mappings and read a payroll week; supervisors and workers get 403, anonymous 401. Versions are numbered 1 and 2 and audited by the saving administrator. A repeated save replays with 200, a changed body under the same id is `mutation-reused`, a save based on an older or a missing version is `stale-version`, an effective date not after the latest is `not-after-latest` and a Tuesday `monday`; a code starting with `=` is refused. |
| Effective dates | With version 1 from 25 May 2026 and version 2 from 8 June: the week of 18 May has none, 25 May and 1 June use version 1, 8 June version 2, and `version=1` rebuilds 8 June with version 1; version 9 is 404. |
| Week figures | An approved week returns its snapshot (8:30 and 8:00, 16.5 hours) and its approved holiday; a week with time not approved is `not-approved` and held back whole; a worker with only approved training is exported. Refused, cancelled and next week's requests are left out. |
| Screens | Angular tests: the matching summary, the held-back name, the file built in the browser with the version on every line, a refused download with the missing kind, a chosen earlier version, the form starting from the latest version, the same mutation id kept after an unanswered save, and `stale-version` and refused codes in words. |
| Browser | `tests/e2e/payroll.spec.ts`, on mobile and desktop Chromium: Robin asks for a day of holiday, Alex approves it on **Plan**, saves a mapping from **Hours → Payroll export**, opens the week of the holiday, sees it match and downloads `flie-payroll-<week>-v<n>.csv` with the holiday line and code; Axe passes. The accessibility suite covers `/payroll` in three languages and at 320 CSS pixels. |
| Cost | Crew workload, 25 workers: `GET /payroll/week` reads 1,300 rows for the crew week, against 1,212 mean for `GET /timesheets`; saving a mapping reads 9 and writes 8. The new index on absence days adds one row written per requested day: a five-day request now writes 28 rows instead of 23. |

- **Not proven:** a correction after a week was exported as a traceable adjustment line, any real payroll provider's import, and file layouts other than the one CSV.

**Not yet evidenced** — A browser test of refused storage. A backup and restore rehearsal in an authorised staging account. Retention for time records and erasure. Screen-reader testing by a person. Physical iOS and Android devices, including scanning a printed site code, location accuracy outdoors, photo orientation and memory with large camera photos. Planning cost at scale (snapshot size with many future shifts). The cron trigger in a deployed staging environment. Files, dashboards and exports, including archived records in approved exports. A real identity provider in staging. Rate limiting. Log redaction review. Backup restore.

**Results: vehicles and mileage (E3), 30 November 2026** — [ADR 0021](adr/0021-vehicles-and-mileage.md), decision [D-127da0a2-919a-4f84-937e-93c003683040](decisions-details.md#d-127da0a2-919a-4f84-937e-93c003683040), migration `0027`. Local only, synthetic data, on top of `c932b49`. `npm run check` passed (exit 0):

- backend: 589 tests in 47 files;
- Angular: 168 tests in 35 files;
- workload: 2;
- smoke checks: 14/14;
- backup rehearsal: 18/18 (34 tables);
- bootstrap checks: 10/10;
- demo browser tests: 6;
- Playwright: 112.

The initial bundle is 294.62 kB (79.57 kB with Brotli); the vehicle and trip screens load as their own chunks (about 10 kB each).

| Check | Actual result |
|---|---|
| Shared vehicle reassignment | Robin holds the van from ten days ago and records yesterday's trip, 1000 to 1050. Assigning Sam from today gets 409 `overlapping-vehicle-assignment`; after Robin's assignment is ended yesterday, Sam's is accepted. Today `GET /me/vehicles` gives Sam the van with last reading 1050 and Robin nothing; Robin's trip today gets 409 `vehicle-not-assigned`, Sam's 1050 to 1080 answers 201. A forgotten trip of Robin's yesterday at 1040 to 1060 gets 409 `overlapping-trip`, and one at 1100 to 1110 gets 409 `reading-out-of-order`. |
| Readings and checks | Domain tests: touching end points allowed, overlap on any day refused, a later day starting below an earlier day's end refused, any order on one day allowed, the trip itself ignored on correction. API: fractions, a reversed range, more than 2,000 in one trip, an unknown purpose and a malformed id get 422 with the field; a later day, more than seven days back and a site the worker is not on that day are refused. |
| Replays and races | The same trip again answers 200 with `replayed: true`; the same id with another end reading gets 409 `mutation-reused`; one row is stored. Calling the store directly with an overlapping trip, as if the application's check had read first, returns `overlapping-trip` from the conditional insert. |
| Role scope | Over 30 days the administrator sees all three trips (`complete: true`), Robin his two, and Sam his own plus Robin's trip linked to Harbour Lane, which he supervises, but not Robin's trip without a site. By id, Robin gets 404 for Sam's trip and an unknown id; Sam gets 404 for Robin's unlinked trip. A period longer than 366 days gets 422. |
| Correction | An administrator's correction answers 201 with readings 1000 to 1050, the recorded 1000 to 1500 kept, version 2 and one correction row with its reason; a replay answers 200, a reused id 409, a stale version 409 `version-mismatch`. Workers and supervisors get 403; a blank reason 422; readings overlapping the next trip 409; unchanged readings 409 `nothing-to-correct`. The audit event holds identifiers only, not the reason. |
| Privacy and retention | The data export has `vehicleAssignments`, `trips` (recorded and corrected readings) and `tripCorrections`, and nothing of Kim's later assignment. Erasing Kim while he holds a van is refused with `active-vehicle-assignment`. With `mileageYears` 2, the nightly run deleted a trip 800 days old with its correction and kept one 300 days old. Archiving a van with a running assignment gets 409 `vehicle-assigned`. |
| Screens | Angular tests: the Today card is hidden without a vehicle, starts from the last reading, shows the distance, warns when the end is below the start, explains a refusal and says nothing was kept offline; **Trips** shows totals per unit, makes the CSV on the device and lets an administrator correct with a reason; **Vehicles** adds a vehicle with its unit and explains an overlapping assignment. The CSV helper escapes formulas and never adds kilometres to miles. Browser test, mobile and desktop: an administrator adds and assigns a van, Robin records 1000 to 1042 on Today, downloads the CSV from **Trips** with only his own trip in it, and the administrator corrects it; Axe passes on each screen. The accessibility gate now covers **Vehicles** and **Trips** for every role that can open them, in three languages and at 320 CSS pixels. |

- **Not proven:** recording a trip offline (not built), a handover within one day (not supported), and the screens on physical phones.

**Not yet evidenced** — A browser test of refused storage. A backup and restore rehearsal in an authorised staging account. Retention for time records and erasure. Screen-reader testing by a person. Physical iOS and Android devices, including scanning a printed site code, location accuracy outdoors, photo orientation and memory with large camera photos. Planning cost at scale (snapshot size with many future shifts). The cron trigger in a deployed staging environment. Files, dashboards and exports, including archived records in approved exports. A real identity provider in staging. Rate limiting. Log redaction review. Backup restore.

**Results: withdrawing a low-emission day pass (BC21), 5 December 2026** — [ADR 0035 implementation note](adr/0035-low-emission-zones.md#implementation-note-withdrawing-a-day-pass-5-december-2026), migration `0070`. Local only, an invented zone, van and pass reference on `example.invalid`. Linux container shared with another check at the same time, Node 22.23.5, after merging `55f83ed` from main.

`CHECK_PORT_OFFSET=100 npm run check` passed with exit 0 in 744 seconds on the first run. Before it, the browser tests could not start: applying 64 migrations makes wrangler print about 1 MiB, past the default output buffer of `scripts/local-d1.ts`, so the local database build failed; it now has the 64 MiB buffer the other wrangler scripts use.

| Check | Actual result |
| --- | --- |
| Backend unit (Node) | 418/418, among them the optional withdrawal reason (at most 200 characters) |
| Backend in workerd | 813/813; the low-emission API file 23/23, with withdrawal by an administrator, the count after withdrawal, a replay (200, the stored pass, one audit event), another reason (409 `withdrawn`), re-recording the same vehicle, zone and day, 404 for an unknown or malformed id, 403 for supervisors and workers and 401 without a session |
| Node host tests | 21/21 |
| Angular | 669/669 in 101 files, with a withdrawn pass left out of the count and the warning, and the withdraw form on the Plan page |
| Lint, type checks, format, docs, secrets, licences, release notes, workload | ok |
| Backup rehearsal | 18/18 over 84 tables |
| Bootstrap rehearsal | 10/10 |
| Node host rehearsal | 15/15 |
| Smoke | 14/14 |
| First download | 298.95 kB raw of 300 kB, unchanged by this ticket; 80.86 kB with Brotli |
| Demo browser tests | 19 passed, 2 skipped |
| Browser tests | 230/230; the low-emission test now withdraws the recorded pass with a reason, sees the count fall from 1 to 0 and the warning's actions return, records a new pass for the same day, with Axe on the open form and after |
| Demo snapshot | not regenerated: the demo data is unchanged and the existing pass can be withdrawn in the demo |

**Results: day passes, van weight classes and estimated standards (BC21, second slice), 5 December 2026** — [ADR 0035 amendment](adr/0035-low-emission-zones.md#proposed-amendment-day-passes-weight-classes-and-estimated-standards-5-december-2026), accepted by the owner on 5 December 2026, migration `0065`. Local only, an invented zone, rule and pass reference on `example.invalid`; Flie buys no pass and claims no city's rule. Linux container shared with four other checks at the same time (load average 20 to 35), Node 22.23.5, after merging `a94633d` from main.

`CHECK_PORT_OFFSET=400 npm run check` was run five times and never exited 0: each run failed in the backend suite on 5-second test timeouts only, and the steps after it (Node host, smoke, bundle and the full browser suite) were then not run, so they were run on their own. Every timed-out test passed when its file was run alone.

| Check | Actual result |
| --- | --- |
| Backend unit (Node) | 413/413 in every run |
| Backend in workerd | 799 of 800 in the last two runs; the failures were timeouts in `customer-privacy-api` (erasing a customer, 1.5 s alone), `erasure-api`, `demo-snapshot`, `chain-api`, `payroll-api`, `planning-api`, `retention-records-api` and `ciao-client-assertion`, and once a worker that could not start because the frontend was being rebuilt; all passed alone (5 files 41/41, 4 files 43/43, 1 file 5/5). The low-emission API tests pass: 19/19 with the domain tests 28/28 |
| Angular | 641/641 in 98 files |
| Lint, type checks, format, docs, secrets, licences, release notes, workload | ok |
| Backup rehearsal | 18/18 over 84 tables |
| Bootstrap rehearsal | 10/10 |
| Node host rehearsal | 15/15 (run alone) |
| Smoke | 14/14 (run alone) |
| First download | 298.95 kB raw of 300 kB, unchanged by this ticket; 80.84 kB with Brotli |
| Demo browser tests | 19 passed, 2 skipped |
| Browser tests | 218 passed and 4 failed in `work-orders.spec.ts` on a phone, each at sign-in waiting 5 s for the first page; that file alone passed 8/8. The low-emission browser test (two days, one kept with a reason, one with a day pass, the estimate shown, Axe on each step) passed 4/4 alone |
| Demo snapshot | regenerated, 4,026 rows in 77 tables |

**Results: low-emission zones checked against planned vehicles (BC21, first slice), 3 December 2026** — [ADR 0035](adr/0035-low-emission-zones.md), accepted by the owner on 3 December 2026, migration `0045`. Local only, an invented zone and source on `example.invalid`; no city's rule is shipped or claimed.

After merging into main, with BC4's dossier, BC11's ready-to-start check, BC12's company calendar and BC18's progress photos, and with the owner's acceptance recorded, `npm run check` passed with exit 0 in 10 minutes 0 seconds. Main then changed how tests run; after merging that too, the first run failed in this ticket's browser test on a phone: the site's zone list could be changed before it had loaded, the load reset the choice and **Save zone** stayed disabled. The list is now disabled until the zones are loaded. BC20 then reached main as ADR 0034 and migration 0044, so this ticket moved to ADR 0035 and migration `0045`. On the final merge `npm run check` passed with exit 0 in 8 minutes 4 seconds: 325 backend unit tests and 665 in workerd, 21 on Node.js, 445 Angular tests, workload 2, a first download of 300.00 kB raw (at its limit; this ticket adds nothing to it) and 81.01 kB with Brotli, smoke 14/14, backup 18/18 over 67 tables, bootstrap 10/10, Node host 15/15, 14 demo browser tests and 186 Playwright tests. The demo's kept plan is now placed on Dries's first shift in Brugge from the published plan, since the company calendar can take days out.

On the branch before the merge, `npm run check` passed with exit 0 in 5 minutes 50 seconds, after two earlier runs failed: the first on the backup rehearsal, because a column on `worksites` referring to the new zones table could not be restored in table order (now a table of its own), and the second on a demo-guide browser test that found Dries's address twice when the demo had clocked him in (the assertion now looks in the sites card). The passing run: 934 backend tests in workerd and 21 on Node.js, 390 Angular tests, workload 2, a first download of 299.85 kB raw and 80.98 kB with Brotli (unchanged from main), smoke 14/14, backup 18/18 over 61 tables, bootstrap 10/10, Node host 15/15, 11 demo browser tests and 156 Playwright tests.

| Check | Actual result |
|---|---|
| Rule versions | Criteria are allowed, not allowed or from a minimum Euro standard per fuel and category; a fuel and category covered twice is 422 `overlapping-criteria`, a minimum without `minimum` access (or the reverse) 422, an `http` source 422 `https`, a source read in the future 422. On equal days the version recorded last is in force. |
| Zones and sites | A zone is archived only once no active site lies in it (409 `zone-in-use`); an archived zone takes no site or version (409 `zone-archived`). An unknown site is 404, an unknown zone 422. |
| Vehicle facts | Fuel, category and Euro standard are recorded on creation, changed with the version and cleared with null; an unknown category is 422 with its field. |
| Kept plans | A plan kept with a reason is 201; the same request 200 `replayed`; the same id with another reason 409 `mutation-reused`. A newer version from an earlier day makes the old one 409 `stale-rule`, while a day before it still keeps. A site outside the version's zone is 409 `site-not-in-zone`. The audit event names the records, never the reason. |
| Access | Supervisors and workers get 403 on all seven routes; no session 401. In the browser a supervisor's site page shows no zone card. |
| Retention | A kept plan dated before the ended-record cutoff is deleted, and then its archived site and vehicle go too. |
| Check in the browser | Angular tests: an older diesel van is not allowed below the minimum and a newer one is; a banned fuel is never allowed; a missing fact, an uncovered fuel and category, a site without a zone and a day before any version are *not checked*, never allowed; a kept plan counts only for its version. |
| Screens | The Plan card stays hidden and reads nothing more when no zone is recorded; it words the reason with the source link, keeps a plan with a reason and lists what was not checked. The browser test records a zone and version, an old van with its facts, puts a site in the zone, plans the van there, sees the warning and keeps it with a reason; axe passes, and the accessibility gate passes in three languages at 320 CSS pixels. |
| Demo | An invented zone whose name and source say so lies around the Brugge site; Bestelwagen 1 (diesel, Euro 5) warns on Dries's days there with the first one kept, Bestelwagen 2 (Euro 6d) does not; the self-check passes. |

- **Not proven:** that any recorded criteria match a city's real rules (Flie records what the company read); exemptions and day permits as records; the screens on physical phones.

**Results: the company's days off in planning (BC12, first slice), 3 December 2026** — [ADR 0033](adr/0033-company-calendar.md), accepted, migration `0043`. Local only, synthetic calendars invented for the tests and the demo; the project ships no dates as law.

After merging into main, with BC4's dossier, BC18's later slices and U1's laptop layout, `npm run check` passed with exit 0 in 6 minutes 18 seconds: 948 backend tests in workerd and 21 on Node.js, 399 Angular tests, workload 2, a first download of 299.88 kB raw and 81.00 kB with Brotli, smoke 14/14, backup 18/18 over 60 tables, bootstrap 10/10, Node host 15/15, 11 demo browser tests and 160 Playwright tests. The merge renumbered the design from ADR 0031 to 0033 and the migration from 0039 to 0043; after that run only documentation and code comments changed, and the repository and formatting checks passed again.

On the branch before the merge, `npm run check` passed with exit 0 in 5 minutes 21 seconds: 880 backend tests in workerd and 21 on Node.js, 370 Angular tests, a first download of 299.90 kB raw and 80.98 kB with Brotli, backup 18/18 over 57 tables, 11 demo browser tests and 152 Playwright tests. Earlier runs failed on a second `status` region in the plan form, on the file example scrolling sideways at 320 CSS pixels and on a first download of 300.17 kB; all three were fixed before this run.

| Check | Actual result |
|---|---|
| Calendar | An administrator adds a rest day and a two-week closure; listing a range returns what overlaps it. A replayed add is 201 with `replayed: true`; the same id with other content, or one known id among new ones, is 409 `mutation-reused` and adds nothing. An end before the start, more than 42 days, an impossible date, an unknown kind, an empty source, no entries and more than 30 entries in one request are 422. Removing twice is 404. |
| Planning on a day off | A shift on a day off without a reason, or with only spaces, is 409 `company-day-off`; with a reason it is added and keeps the reason; an ordinary day keeps no reason. Adding or removing calendar entries leaves the published revisions unchanged. |
| Today | `/me/schedule` lists the days off from today for 60 days, without the source; past entries and one 60 days ahead are left out. |
| Access | Supervisors and workers get 403 on the calendar; the audit records `calendar.add` and `calendar.delete` under `calendar-entry`, kept for the audit retention period. |
| Screens | Angular tests cover reading a spreadsheet file (`;` or `,`, a BOM, quoted cells, day-first dates, problems per line), sending 31 lines as 30 and 1, adding by hand, the striped day off in the plan with its warning, and asking for the reason. The browser test loads a file, plans on the rest day with a reason, publishes, shows the worker the days off and removes them again; axe passes and `/plan/calendar` fits at 320 CSS pixels in three languages. |
| Demo | The demo company has a rest day and a building holiday marked as invented, with one shift planned on the rest day for an urgent repair; the self-check passes and the demo guide test finds both on Today and in planning. |

**Results: days that are not holiday days (ADR 0024 amendment, checklist item 28), 5 December 2026** — [ADR 0024 amendment](adr/0024-absence-requests.md#proposed-amendment-days-that-are-not-holiday-days-5-december-2026) and the [ADR 0023 amendment](adr/0023-payroll-mappings.md#amendment-public-holidays-and-rest-days-inside-a-holiday-5-december-2026), accepted by the owner on 5 December 2026. Local only, synthetic data. No migration. Advice only: no request is refused for a day off. The separate proposal "construction catch-up rest as its own reason" is not built.

| Check | Actual result |
|---|---|
| Rules | `holiday-days.spec.ts`, 9 tests: public holidays and rest days named, a public holiday first on a shared date, building holiday never; Monday to Friday is a row of 9 days and Monday to Thursday of 6; a calendar day between two periods keeps the row (16 days), a working Friday breaks it (9); a building holiday counts for everyone; pending requests and part days do not count; the year-end reminder from 1 October; calendar reads split at 401 days. `payroll.spec.ts`, 4 new tests: a public holiday inside a holiday becomes a `public-holiday` line with the same 1,440 minutes, an empty code listed as missing and the file still reconciling; a rest day becomes `rest-day` with its code only for a worker marked PC 124 and otherwise stays a holiday line with `day_off` and is named once; a building-holiday day and a training afternoon on a public holiday keep their kind; a period names only its own kept rest days. |
| Screens | `my-absences.spec.ts`: the holiday form names the public holiday and rest day inside the dates, not the building holiday, shows the half-day note for part of a day and keeps **Send request** enabled; another reason shows no note. `absence-review.spec.ts`: the list names the rest day inside a pending holiday and names only the worker without a holiday in a row, with both lengths; approval stays available. |
| API | `absence-requests-api.test.ts`, 2 new tests: every member (worker, supervisor with a worker record, administrator) gets the company days off from today to 430 days ahead without their origin; a holiday over a public holiday is created and its replay answers 200; the supervisor sees none of the worker's requests (404); only administrators get `holidayYear` and the year's approved holidays of everyone, past ones included (worker and supervisor 403). `payroll-api.test.ts`, 3 new tests: the week's days off without origin and each worker's `pc124BlueCollar`, administrators only; codes for `public-holiday` and `rest-day` saved, replayed (200), refused under a reused mutation id (409) or as a formula (422); a version saved before the kinds existed reads them as unmapped. |
| Browser | `tests/e2e/absences.spec.ts`, new test on mobile and desktop Chromium: an administrator adds a public holiday from a file, the worker's holiday form names it and passes Axe, the request is sent, the administrator's list names the day and shows **Holiday in a row** and passes Axe. `payroll.spec.ts` now expects the `day_off` column. Run alone with the other failed files: 56 of 56 passed. |
| First download | 298.95 of 300.00 kB (80.87 kB with Brotli), unchanged: the code and messages load with the Today, Plan and Payroll routes. |
| Demo | Wim Hermans has an approved holiday over the collective rest day, not marked PC 124; the self-check "a holiday over the rest day, kept as a holiday line with the day named" passes, and the demo guide gives the steps. Snapshot regenerated with `npm run demo:snapshot` on the first try. |
| Full check | `CHECK_PORT_OFFSET=200 npm run check`, beside four other agents' checks (load average 29 to 42). First run, before the merge fix: 12 backend tests timed out at 5 s under load, each passing when run alone (one, customer erasure, timed out again in a group of 11 files and passed alone, 14 of 14); `e2e:demo` failed 3 then 2 tests at sign-in or on a timeout, which passed alone (2 of 2). Second run: every step passed except `e2e`, which failed 16 tests: the payroll test on both projects for the new `day_off` column (fixed), the others timeouts at sign-in; the failed files passed alone, 56 of 56. Backend 408 unit and 798 Worker tests, frontend 643 tests, workload, rehearsals, smoke and bundle passed. Final run, after merging main: format, lint, types, contract, migrations, frontend (643 tests), build, demo snapshot and `e2e:demo` passed; `test:backend` failed one of 798 Worker tests, the customer-erasure timeout, which passed alone (14 of 14); the remaining steps were then run one by one: `check:bundle` (298.95 kB of 300 kB, 80.87 kB with Brotli), `smoke`, `rehearse:bootstrap` and `rehearse:node-host` passed, and `e2e` passed 215 and failed 9 at sign-in ("Hello" not shown within 5 s, load average 35 on 4 cores) in the shell, work-order, photo and plan files, none of which this change touches; those four files passed with one browser worker, 41 of 42, and the remaining photo test passed alone, 4 of 4. |

**Results: replacement days for public holidays, the notice and the construction rest days (BC12 extension), 5 December 2026** — [ADR 0033 update](adr/0033-company-calendar.md#update-5-december-2026-replacement-days-have-a-default), accepted by the owner on 5 December 2026. No migration, endpoint or server change: a replacement or rest day is an ordinary calendar entry, so the existing calendar API tests (admin only; supervisors and workers 403) cover it. The rest-day dates were checked against the saved texts: the royal decree of 4 October 2026, arts. 2 and 3 (`pc124-rest-days-royal-decree-2026-10-04`), and the agreement of 2 July 2026, art. 6 (`pc124-cao-2026-07-02-rest-days`); the unofficial 2027 replacement days were read in `securex-construction-calendar-2027`. Local only, synthetic data; nothing was sent anywhere.

| Check | Actual result |
|---|---|
| Rules | `replacement-days.spec.ts`, 11 tests: 2027 with Saturday off gives 1 May, 15 August and Christmas with Monday 3 May, 16 August and 27 December; with Saturday worked only 15 August; a rest day, another holiday or another suggestion is skipped; an entry whose source names the holiday's date counts as its replacement; the unofficial days (7 May, 13 August, 27 December 2027) are carried as information and never as the suggestion, and no other year has any; the notice deadline for 2027 is 14 December 2026; the royal decree's six rest days of 2027 and of 2028, none for 2026; the agreement's six 2028 days, none shared with the decree's and none for 2027; only rest-day entries cover them; the usual days off remembered in the browser. |
| Screen | `calendar.spec.ts`, 4 new tests: the 2027 list and the notice with its deadline; another day than the suggestion is sent as a public-holiday entry with the holiday's date in its source, after which the row reads "Replaced by"; unticking Saturday leaves only the Sunday holiday; printing shows only the notice; the joint-committee note and the unofficial day beside 1 May 2027 while the date field keeps 3 May; in 2028 the decree's days and the agreement's days are two offers, sent as six rest-day entries each, the agreement's source saying "not shown to be binding". |
| Browser | `tests/e2e/calendar.spec.ts` on mobile and desktop: an administrator adds the suggested replacement for a year far ahead, it joins the days off as a public holiday, the notice shows the deadline and prints alone, and the page passes Axe; reading 2027 and 2028 shows the unofficial days, the decree's and the agreement's offers, without adding anything, and passes Axe. The 320-pixel reflow test first found the notice's table scrolling sideways by 67 pixels; the table now wraps. After the merge with main, `calendar.spec.ts` and `accessibility.spec.ts` passed, 32 of 32. |
| First download | 298.95 of 300.00 kB (80.84 kB with Brotli), as before: the page and its messages load with the Plan routes. |
| Demo | No stored replacement or rest day: the demo's dates move by whole weeks, which would put one on the wrong date. The suggestions are worked out from the year shown, and the demo guide gives the steps. |
| Full check | `CHECK_PORT_OFFSET=100 npm run check` ran beside four other agents' checks (load average up to 40; before the merge the kernel killed processes for lack of memory) and never passed in one run. Before the merge it failed on lint (`no-dynamic-delete`, fixed) and then on backend tests timing out. After merging main at 8eab50a: one run failed on format because main's `scripts/legal-sources.ts` was not formatted (formatted locally, not committed); the next failed only on one backend test timing out (customer erasure). Every step then passed on its own: backend 402 and 775 tests in workerd and 21 on Node.js; lint; type checks; format; repository checks; Angular 587 tests; workloads 2; build; bundle; smoke 14/14; bootstrap 10/10, backup 18/18 and Node.js host 15/15 rehearsals; demo browser tests 18. The browser tests alone: 195 passed, 20 failed on sign-in timeouts at a load average of 30, and 2 did not run; the seven files concerned (expense receipts, official attendance, offline, photos, shell, work orders, plan) passed when run again, expense receipts on a third run alone. |

**Results: four steps that blocked work now advise (owner's decision D-935cac80), 4 December 2026** — Proposed amendments to [ADR 0033](adr/0033-company-calendar.md#amendment-a-reason-is-optional-on-a-day-off-4-december-2026), [ADR 0023](adr/0023-payroll-mappings.md#amendment-a-missing-code-never-holds-the-file-back-4-december-2026), [ADR 0024](adr/0024-absence-requests.md#amendment-approve-and-remove-the-overlapping-shifts-in-one-step-4-december-2026) and [ADR 0021](adr/0021-vehicles-and-mileage.md#amendment-an-administrator-records-a-missed-trip-4-december-2026), awaiting the owner's acceptance; migration `0057`. Local only, synthetic data. Linux container shared with three other checks (load average 26 to 38).

`CHECK_PORT_OFFSET=100 npm run check` ran twice under that load. Every static step, the build, the Angular tests (531), the bootstrap (10/10) and backup (18/18) rehearsals and the demo browser tests (20) passed. The first run's browser step failed 5 tests and the second run's backend step one, all timeouts at sign-in or in a test unrelated to this change (`customer-privacy-api`); its own steps were then run alone: the backend test 14/14, the Node.js host tests 21/21, `rehearse:node-host` 15/15, `smoke` 14/14 and `check:bundle` ok with a first download of 298.95 kB raw and 80.86 kB with Brotli. The full Playwright run gave 197 passed and 13 failed, all sign-in or step timeouts; the 13 failed files rerun with one worker passed 57 of 58, and the last one passed alone (2 of 2). The new absence step failed once on an ambiguous locator, fixed, and then passed on both browsers.

| Check | Actual result |
|---|---|
| Day off | `calendar-api.test.ts`: a shift on a rest day with no reason, with only spaces, and inside the closure is 201 with `dayOffReason` null; with a reason it keeps it; an ordinary day keeps none; a replay is `replayed: true`. Angular: the week's count is a neutral notice (no `.notice-error`), **Add** is enabled without a reason, the field is not required, and no `dayOffReason` is sent when it is empty. The browser test adds the shift with the optional reason. |
| Payroll | Angular: a kind without a code keeps its lines with an empty code (`"training","","240"`), is listed once and the file still reconciles; with no version in force every line has an empty code, empty version and format, and reconciles; the page enables the download in both cases with no error notice. |
| Absence and shifts | `absence-requests-api.test.ts`: with Robin's and Sam's shifts on the requested day, an approval naming only Sam's shift is 409 `overlapping-shift` with Robin's shift as blocker; `removeShifts` on a refusal is 422 `not-allowed`, a non-UUID 422; Sam (supervisor) gets 404 and Robin 403. Approving with both ids is 200, version 2: Robin's shift is gone, Sam's stays, two absence days exist and one `shift.delete` audit event names the request; the same mutation id replays with 200 and no second audit event. Angular and browser tests: **Approve and remove the shifts** sends the listed ids and says to publish. |
| Missed trip | `vehicles-api.test.ts`: Robin's own trip 30 days back is `too-old`; the administrator's is 201 with `lateReason`, recorded by the administrator, one `trip.recorded-for-worker` audit event with the reason; a replay is 200, a changed body `mutation-reused`; Robin lists it with the reason. Overlap, a later day, a vehicle not held that day (another worker, or before the assignment), a blank reason, an unknown worker and a site the worker is not assigned to are refused; Robin and Sam get 403, no session 401. Angular and browser tests record a missed trip from **Trips** and show *Recorded later by an administrator*. |

**Results: the chain of companies on a project (BC2, first slice), 3 December 2026** — [ADR 0030](adr/0030-project-chain.md), accepted, migration `0038`. Local only, synthetic company numbers and references; nothing sent.

**Results: the subcontractor and posted-worker dossier (BC4, first slice), 3 December 2026** — [ADR 0031](adr/0031-subcontractor-dossier.md), accepted, migration `0041`. Local only, synthetic references; nothing is sent to or checked with any service. Linux container with 4 CPU cores, Node 22.23.5, on top of `5e7c832`.

- **API:** `backend/test/worker/dossier-api.test.ts`, 9 tests: documents for a worker and an employer recorded and listed, with the audit trail holding no reference; supervisors and workers refused with 403 on every route and a signed-out request with 401; an unknown worker, employer, document or engagement answered with 404; each kind checked against its subject and fields (a worker's kind on an employer, both subjects, an unknown country, a country on a Limosa declaration, a qualification without a name, a name on an A1, a last day before the first, a malformed date, a long reference, a withdrawn create); a replayed create answered with the same document and a reused id with 409; a correction against a stale version refused and a withdrawn document refused any change and gone from the list; the 21st current document refused; a posting status needing a reason for an exemption, refused on a stale version, and an employer whose company number is a chain party that hired a further subcontractor named with the project. The personal data export now has a `dossierDocuments` section, erasure deletes the person's documents and ended-record retention deletes a former worker's documents before the worker (existing privacy, erasure and retention tests extended). `backend/test/domain/dossier.test.ts`, 5 tests.
- **Screens:** `dossier-rules.spec.ts` and `dossier.spec.ts`, 7 tests: valid, ending within 30 days (today included), ended and not yet valid; the adviser question only for a posted worker without a current Limosa or A1; subcontractors before the company; a posting status with the adviser's reason sent with its version; a document added with today as the day the original was seen, and a refusal worded. The browser test `tests/e2e/dossier.spec.ts` records a posted worker's A1 on mobile and desktop, sees the adviser question narrow from two documents to one, passes Axe and withdraws the A1; **Dossier** is in the administrator's **More** menu (`shell.spec.ts`) and in the automated accessibility pass of every screen.
- **Demo:** `npm run demo:snapshot` wrote 3,685 rows in 51 tables with the check *a dossier with an A1 ending next week* passing; the demo guide has the steps.
- **Capacity:** `npm run workload` passed; the heaviest night with every period set read 3,644 rows at most per request with 25 D1 calls, as before.
- **First download:** 299.96 of 300.00 kB (80.92 kB with Brotli). An `@defer` block for the Overview line first took it to 307.94 kB by pulling Angular's defer runtime into the main chunk; a direct import keeps the line in the lazily loaded Today chunk.
- **Full check:** `npm run check` passed in 379 s: format, lint, type checks, repository checks, backend 925 tests in workerd and 21 on Node.js, Angular 378, workloads 2, build, bundle, smoke 14/14, backup rehearsal 18/18, bootstrap rehearsal 10/10, Node.js host rehearsal 15/15, demo guide 11 and browser 154.

**Results: a supervisor's view of dossier validity (BC4), 5 December 2026** — [ADR 0031 amendment](adr/0031-subcontractor-dossier.md#amendment-a-supervisors-view-of-validity-on-the-site-page-4-december-2026), accepted; no migration; one read endpoint, `GET /worksites/:id/dossier`. Local only, synthetic people, employers and references; nothing is sent to or checked with any service. Linux container with 4 CPU cores, Node 22.23.5, on top of `3ecf3a0`.

- **API:** `backend/test/worker/dossier-site-api.test.ts`, 7 tests: signed out 401 and a worker 403; another site, an unknown id and a malformed id 404 for a supervisor; a supervisor of the site reads the crew, how each is engaged and the current papers of the crew and their employers; a worker whose assignment ended, an inactive worker, another crew's employer, a withdrawn paper and an archived employer's papers are absent; an engagement starting within 30 days is shown, one in 45 days is not; the raw answer holds no reference, note, country or checker and each paper has only its kind, name and days; an administrator reads any site and the read writes no audit event.
- **Screens:** `site-dossier.spec.ts`, 9 tests: valid, ending, ended and not yet valid relative to the answer's day; *Not recorded*; the posted question; an upcoming and an absent engagement; employers once; no links, buttons or forms and nothing rendered from a field the answer should not have.
- **Browser:** `tests/e2e/site-dossier.spec.ts`, on mobile and desktop Chromium: a supervisor at 320 CSS pixels sees a posted worker's A1 ending soon, the Limosa question and an employer's ended insurance, with no reference, no horizontal overflow and no Axe violation; a supervisor gets 404 for another site and a worker 403.
- **Full check:** `npm run check` passed with exit 0 in 329 seconds: backend 402 unit, 782 worker and 21 Node-host tests; 581 frontend tests in 97 files; 216 browser tests; the capacity workload, backup, bootstrap and Node-host rehearsals; the first download 298.95 of 300.00 kB, unchanged.
- **Demo:** `npm run demo:snapshot` wrote 4,014 rows in 74 tables; the roofer's workplace accident insurance on Rijwoning Brugge now ended last week, and the demo guide has the supervisor's steps.
- **Follow-up, 5 December 2026:** the read now takes the crew's workers, engagements and employers by id instead of the installation-wide lists, which stop at 1,000 workers and 4,000 engagements; a new API test adds 1,200 workers and 4,800 older engagements and still finds the whole crew with its engagements (it fails on the earlier read). The browser test now also tabs through the site page, finding nothing to focus inside the section and reaching what follows it, and reads the section in Dutch and French with the Axe check in each; the demo walk (`tests/e2e/demo-guide.demo.ts`) checks Tom Wouters' **Papieren in het dossier** at Rijwoning Brugge.

**Results: the ready-to-start check (BC11, first slice), 3 December 2026** — [ADR 0032](adr/0032-ready-to-start-check.md), accepted; no migration, endpoint or route. Local only, synthetic data; nothing is checked with any service. Linux container with 4 CPU cores, on top of `e58dc75` (main with BC12's first slice).

- **Rules:** `ready-check-rules.spec.ts`, 9 tests: a planned worker and site with nothing to report listed as ready; only the chosen day read, each worker and site once; no engagement that day or a deactivated worker a gap and nothing else; an unknown posting and a posted worker without a current Limosa (with a current A1) as open questions; an ended qualification a gap unless a later one with the same name, in any case, is current; a site without a declaration and a site no longer open as gaps, without repeating the catalogue's *declaration unknown*; CIaO required without the site's official link a gap, cleared by the link; the catalogue's other unknowns once per reason, the declaration of works and the person-on-site duties left out; gaps before questions.
- **Screen:** `ready-check.spec.ts`, 3 tests, the acceptance scenario: nothing read until the section is opened; tomorrow by default, three workers planned, one site without a declaration a gap linking to its site page, the posted worker without a Limosa reference an open question linking to the dossier, the others listed as ready, the draft named; switching to today after a Limosa reference is recorded clears the question; a refused read shows the reason and no list. A space between the badge and the name was missing in the first build and is now tested.
- **Browser:** `tests/e2e/ready-check.spec.ts` on mobile and desktop: an administrator opens the section, switches days and passes Axe; a supervisor is sent away from the Plan page and gets 403 from `GET /plan` and `GET /dossier`. The demo guide test opens it in the Dutch demo and finds Appartementen Mechelen's missing declaration as a gap; from Tuesday to Thursday it also expects the posted roofer as an open question.
- **Demo:** `npm run demo:snapshot` passes every self-check, including *the own crew employed in Belgium, for the ready-to-start check*. On Thursday 3 December the section showed three gaps (two sites without a declaration, CIaO without the school's link), the posted roofer and the Gent CIaO start date as open questions, eleven people and Rijwoning Brugge as ready. An existing demo test that found Dries's address anywhere on Today failed when the snapshot was made during working hours, because the running time card names it too; it now looks in the site list only.
- **First download:** 299.88 of 300.00 kB (81.00 kB with Brotli); the section loads with the Plan page.
- **Full check:** `npm run check` passed in 389 s: format, lint, type checks, repository checks, backend 948 tests in workerd and 21 on Node.js, Angular 411 in 73 files, workloads 2, build, bundle, smoke 14/14, backup rehearsal 18/18, bootstrap rehearsal 10/10, Node.js host rehearsal 15/15, demo browser tests 12 and browser 164.

**Results: a supervisor's ready-to-start check and a count on the Overview (BC11, second slice), 3 December 2026** — [ADR 0032 amendment](adr/0032-ready-to-start-check.md#amendment-a-supervisors-view-and-a-count-on-the-overview-3-december-2026), proposed; no migration; one read endpoint, `GET /ready-check`. Local only, synthetic data; nothing is checked with any service. Linux container with 4 CPU cores, Node 22.23.5, on top of `c450f30`, with two other worktrees running checks at the same time.

- **API:** `backend/test/worker/ready-check-api.test.ts`, 6 tests after the merge with BC8: an administrator reads the draft for every site, with whether it is published; a supervisor reads nothing before publishing, then only the published shift at the site they supervise, never the shift at a site another supervisor supervises nor one planned after publishing, and no identifier of that site or worker; the dossier entries come as kind, name and dates only, Limosa and qualification but not a work permit, with no reference or note, and only the engagement covering the day; a worker 403, signed out 401, yesterday, the day after tomorrow, a malformed or missing date 422; a site or role in the query is ignored.
- **Screens:** `ready-check.spec.ts`, 6 tests (now on the two reads), including a supervisor's check on the published plan with the person's gap and no dossier link, and opening on today from `#ready-today`; `overview.spec.ts`, 2 more: today's and tomorrow's counts linking a supervisor to Obligations and an administrator to the Plan page, nothing when all is ready; `obligations.spec.ts`, 2: the section for a supervisor, closed and unread, none for an administrator.
- **Browser:** `tests/e2e/ready-check.spec.ts` on mobile and desktop: the administrator's check as before; a supervisor gets 403 from `GET /plan`, `GET /dossier` and `GET /workers` and 422 for a day three days back, opens the check on Obligations reading the published plan with no dossier link and passes Axe; a worker gets 403. The demo guide test, as Tom Wouters on Thursday 3 December: the Overview count's *Morgen* link opens the check on Obligations with Appartementen Mechelen's missing declaration and the ended *Hoogwerker (demo)* qualification as gaps, the note to ask the office, and nothing of Basisschool Leuven.
- **Demo:** `npm run demo:snapshot` passes every self-check; the dossier now holds 7 documents, one a qualification at Mechelen that ended six days ago.
- **First download:** 298.95 of 300.00 kB (80.82 kB with Brotli), unchanged. A first build at 301.21 kB came from Angular's `afterNextRender`, which pulls about 2 kB into the main chunk; `afterPaint` from `shared/focus.ts` replaced it.
- **Full check:** `CHECK_PORT_OFFSET=100 npm run check` passed in 748 s: format, lint, type checks, repository checks, backend 696 tests in workerd in 65 files and 21 on Node.js, Angular 477 in 85 files, workloads 2, build, bundle, smoke 14/14, backup rehearsal 18/18, bootstrap rehearsal 10/10, Node.js host rehearsal 15/15, demo browser tests 16 and browser 194. The run before it failed once on `customer-privacy-api.test.ts` with a 5-second timeout while the backend suite took 313 s under the load of three checkouts; that file passed 14/14 alone and the whole check then passed.
- **After merging main with BC8's safety qualifications ([ADR 0039](adr/0039-safety-qualifications.md)):** the same read also carries the planned workers' current safety records (kind and days only) and the planned sites' required kinds, so the check keeps BC8's safety gaps for administrators and supervisors on two reads. A sixth API test records a qualification for a worker at the supervisor's site and one at another supervisor's site, with requirements on both: the supervisor gets only their own worker's record and site's requirement, without issuer, reference or the other kind; the administrator gets both. `npm run demo:snapshot` wrote 3,880 rows in 74 tables with every self-check passing. `CHECK_PORT_OFFSET=600 npm run check` passed in 725 s: backend 759 tests in workerd in 70 files and 21 on Node.js, Angular 528 in 94 files, workloads 2, smoke 14/14, backup rehearsal 18/18, bootstrap 10/10, Node.js host 15/15, demo browser tests 20, browser 210, first download 298.95 of 300.00 kB (80.85 kB with Brotli).

**Results: safety qualifications and what a site requires (BC8, first slice), 3 December 2026** — [ADR 0039](adr/0039-safety-qualifications.md), accepted, migration `0051`. Local only, synthetic training centres and certificate numbers; nothing is checked with any issuer or service, and no training required by law is shipped. Linux container with 4 CPU cores, on top of `1601836`.

- **API:** `backend/test/worker/safety-api.test.ts`, 10 tests: a qualification and an exemption added and listed with an audit trail holding the kind and version only; an exemption with an issuer, *other* without a course name, an unknown kind, a last day before the first and no first day refused with 422 naming the field; a replayed create answered with the same record and a reused id with 409 `mutation-reused`; a correction on a stale version 409 `stale-version`, a withdrawn record refused any change; an unknown worker, record and site and a malformed id 404; supervisors and workers 403 on the office's routes and a signed-out request 401; a site's required kinds set from version 0 and kept in the fixed order, the same set again changing nothing, a stale version refused, *other* and repeats 422 and an archived site 409 `site-archived`; a supervisor of Harbour Lane reads the crew's kinds and days without issuer, number or reason, gets 404 for the yard they do not supervise, and a worker gets 403; a worker reads only their own records. The BC8 acceptance: with a required qualification ended, a shift is still planned and the worker's time event still recorded. `backend/test/domain/safety.test.ts`, 5 tests. The personal data export has a `safetyQualifications` section, erasure deletes the person's records and ended-record retention deletes a former worker's records and an archived site's choice (existing privacy, erasure and retention tests extended).
- **Screens:** `safety-rules.spec.ts` (valid, ending within 30 days, ended, not yet valid; what a worker lacks in the fixed order; an exemption counts as held; one warning per worker, site and day) and `plan-safety.spec.ts` (nothing shown while nothing is required; a missing and an ended qualification warned, a valid one not, no button, a link to the dossier). `dossier.spec.ts` adds an exemption with its reason and `ready-check.spec.ts` lists a lacking required kind as a gap. The browser test `tests/e2e/safety.spec.ts` on mobile and desktop: an administrator requires first aid at a site, sees the plan warn for a newly planned worker, records the course in the Dossier and sees the warning go; a supervisor reads validity only, without any certificate number, and gets 404 for another site and 403 for the office's list; a worker sees their own record on Today; Axe passes.
- **Demo:** `npm run demo:snapshot` wrote 3,741 rows in 62 tables with every self-check passing, including *safety qualifications, with a site that requires two kinds and its crew*; the demo guide has the steps for each role.
- **First download:** 300.00 of 300.00 kB uncompressed and 81.04 kB with Brotli, against 300.00 kB and 81.01 kB before; the main chunk stayed at 288.79 kB. Every new section loads with the Dossier, site, Plan and Today pages.
- **Full check:** `npm run check` passed every step but the browser tests in 508 s: format, lint, type checks, repository checks, backend 1,005 tests in workerd and 21 on Node.js, Angular 454 in 82 files, workloads 2, build, bundle, smoke 14/14, backup rehearsal 18/18, bootstrap rehearsal 10/10, Node.js host rehearsal 15/15 and demo browser tests 14. Its browser step could not start, because another checkout on the same machine held port 8810. Run on its own with `E2E_PORT=9410 npm run e2e`, the first run failed `crew-messages.spec.ts`, which counts Harbour Lane's crew in the database it shares with the safety test; the safety test now ends its worker's assignment afterwards. Two further runs under heavy load from other processes timed out in `overview.spec.ts` and once in `keyboard.spec.ts`; both passed on their own and together, three times, and the final run passed 188 of 188.

**Results: basic safety training, sourced and advice only (BC8), 5 December 2026** — [ADR 0039 amendment](adr/0039-safety-qualifications.md#proposed-amendment-sourced-kinds-advice-only-5-december-2026), accepted by the owner on 5 December 2026, points 1 to 5, migration `0064`. Local only, synthetic data. The rule is an AI reading of the saved texts accepted by the owner, not a specialist's validation, and is shown as what the decree asks, never as certain or as a block. Linux container with 4 CPU cores, on top of `7ac98d3`, with four other checkouts running checks on the same machine.

- **Rules:** `safety-rules.spec.ts`, 19 tests (13 new): the decree asks for basic safety training on a *yes* site only, next to the company's choice, and another site's answer says nothing; an unknown site fact stays unknown and derives nothing; no end date for basic safety training; the first month ends a calendar month later (31 January gives 28 or 29 February), due on its last day and a gap the day after, due with no day before a first day is known, and other kinds have none; the company's own requirement gets the same first month on the Plan page, also from a shift the server has not counted yet; the decree's three grounds, and the PC 124 agreement's three more for a PC 124 blue-collar worker, for basic safety training only; an exemption with a ground held from its day with no issuer or reference; an art. 50septies exemption still asks for site information up to the first day, as advice; the PC 124 refresher not known to apply without the mark, ten years after the latest training with the 30-day window and *since*, a later record counted from its own day, from an exemption 31 December 2035 for entry before 1 April 2026 or ten years after a later entry, unknown without the day of entry, and 29 February plus ten years on 28 February. `ready-check-rules.spec.ts` adds one: no gap within the first month, a gap after it.
- **API:** `backend/test/domain/safety.test.ts` adds one test for reading the ground. `backend/test/worker/safety-api.test.ts`, 15 tests (5 new): the site fact unknown by default, set by an administrator, replayed without a second audit event, back to unknown, 422 for another answer, 404 for an unknown site, 409 `site-archived`; set by the site's supervisor, 403 for a supervisor of another site and for a worker, 401 signed out; each crew member's first day from a planned shift on a *yes* site, then from an earlier recorded start, none once the site is unknown, and again where the company requires basic safety training; an exemption ground stored, 422 for an unknown ground, a ground without an exemption and a ground on another kind; the PC 124 mark set by an administrator, replayed without a second audit event, the day of entry optional, 422 for a non-boolean mark or a bad day, 404 for an unknown worker, 403 for a supervisor and a worker. The privacy export, erasure and ended-record retention tests cover the new tables.
- **Browser:** `tests/e2e/safety.spec.ts` on mobile and desktop adds the exemption from basic safety training with a decree ground marked *needs proof* and the note on no fixed date, *PC 124 refresher: not known to apply*, then the mark and *first PC 124 refresher due: unknown*, with Axe; the supervisor's one-tap *Yes* with *the royal decree asks for this*, the decree's name and *AI reading*, with Axe; and 403 for the same tap on another site.
- **Demo:** `npm run demo:snapshot` passed every self-check, including the extended *safety qualifications, with a site that requires two kinds and its crew, recorded as a temporary or mobile site, and two PC 124 blue-collar workers*: 4,024 rows in 76 tables as 66 statements. Three earlier attempts stopped at the expense receipts with `fetch failed: other side closed` while the machine's load average was about 37, with no error in the local server's log; the next attempt passed unchanged. The demo guide has the steps.
- **First download:** 298.95 of 300.00 kB uncompressed and 80.80 kB with Brotli, unchanged in size; the new code and text load with the site, Plan and Dossier pages.
- **Full check:** `CHECK_PORT_OFFSET=600 npm run check` passed with exit 0 in 6 minutes 44 seconds: 403 backend unit tests, 787 in workerd and 21 on Node.js, 2 workload tests, 595 Angular tests, 216 browser tests and 18 demo browser tests, the backup rehearsal (18 of 18), bootstrap (10 of 10), Node.js host (15 of 15) and smoke (14 of 14) checks. Earlier runs on the loaded machine (load average 15 to 37) failed only on timeouts that passed when run alone: `customer-privacy-api.test.ts` (14 of 14). An earlier run also found a real failure fixed before this one: on the dossier, the two small *PC 124 refresher* and *Add a safety qualification* toggles sat too close for Axe's target-size rule, and they now have more padding.

**Results: fewer repeated legal questions, 4 December 2026** — Amendments of 4 December 2026 to [ADR 0025](adr/0025-compliance-engine.md#amendment-unknowns-said-once-and-none-to-a-worker-4-december-2026), [ADR 0031](adr/0031-subcontractor-dossier.md#amendment-the-companys-own-employees-start-as-domestic-4-december-2026), [ADR 0032](adr/0032-ready-to-start-check.md#amendment-fewer-repeated-questions-4-december-2026), [ADR 0035](adr/0035-low-emission-zones.md#amendment-sites-in-no-zone-are-not-listed-4-december-2026) and [ADR 0039](adr/0039-safety-qualifications.md#amendment-one-warning-per-gap-linked-to-the-worker-4-december-2026), all proposed and awaiting the owner's acceptance, under [D-935cac80-74d5-4432-a859-66e6421db681](decisions-details.md#d-935cac80-74d5-4432-a859-66e6421db681). No migration. Local only, synthetic data.

- **API:** `backend/test/worker/sites-api.test.ts` adds one test: a worker hired by the company itself starts as `domestic`, one hired by the roofing subcontractor as `unknown`, a later engagement with the company itself starts as `domestic`, and a supervisor creating a worker is refused (403). `backend/test/worker/ready-check-api.test.ts` checks that each engagement carries `ownCompany` from the stored employer (Robin true, Kim false), and that an own-company engagement recorded as `unknown` before this change keeps its stored status. Backend run alone: 402 unit tests, 769 in workerd and 21 on Node.js, all passing.
- **Rules and screens:** Angular unit tests cover the ready check asking nothing about an own-company engagement and leaving installation-wide unknowns out; installation-wide unknowns grouped once and left out of per-site counts; the Obligations page's **For the whole installation** block; **My duties today** with an unknown site hidden and no card when nothing is asked; the Overview count listing only a day with something; safety gaps grouped over three planned days with a link to `/dossier#worker-kim`; a site in no zone left out of the zone check. The browser tests show Robin, whose only duty is not known yet, no duty card and no question; the safety warning's link opening the worker in the dossier; and, in the demo walk, the missing CIaO start date said once on the Overview.
- **Demo:** the demo data are unchanged, so the snapshot was not committed again; `npm run demo:snapshot` passed every self-check. The demo guide describes the changed screens.
- **First download:** 298.95 of 300.00 kB uncompressed and 80.82 kB with Brotli, unchanged from before. A first attempt that scrolled to the worker with Angular's `afterNextRender` added 2.27 kB to the main chunk and was replaced by `requestAnimationFrame`.
- **Full check:** `CHECK_PORT_OFFSET=200 npm run check`, with three other checks running on the same machine (load average about 26), passed format, lint, type checks, repository checks, the build, the workload, the backup rehearsal and the demo walk (20 browser tests). Its backend and browser steps failed only on 5-second timeouts in tests this change does not touch (customer and person erasure, OIDC, shell, work orders, plan, time, official attendance), and different ones on each run. Run alone: backend 402 unit tests, 769 in workerd and 21 on Node.js; Angular 536 unit tests in 94 files, the bootstrap and Node host rehearsals, the smoke test and the bundle check all passed; the browser suite passed 199 of 207, and the 8 that timed out, with the rest of their files, passed again with one worker (40 tests).

**Results: the next step for a posted worker without a Limosa reference (BC11), 5 December 2026** — [ADR 0032 amendment](adr/0032-ready-to-start-check.md#proposed-amendment-next-action-for-a-posted-worker-without-a-limosa-reference-5-december-2026), as corrected after the AI second reading, accepted by the owner on 5 December 2026 under [D-f0be888f-bab7-47b0-828a-bc6b86b3f780](decisions-details.md#d-f0be888f-bab7-47b0-828a-bc6b86b3f780) and the owner's rule [D-935cac80-74d5-4432-a859-66e6421db681](decisions-details.md#d-935cac80-74d5-4432-a859-66e6421db681). An AI reading of the saved texts, not a specialist's validation. Browser only: no endpoint, field, table or migration. Local only, synthetic data; nothing is filed, sent or checked with any service, and nothing is blocked.

- **Rules:** `ready-check-rules.spec.ts`, 15 tests (2 new, 1 changed): a posted worker with a current A1 and no current Limosa reference is one open question with the code `limosa-missing`; with neither, two questions, Limosa and A1 apart, an A1 never clearing the Limosa one; an ended Limosa reference does not count; the company as employer is marked (`ownCompany`); a current Limosa reference or *exempt according to the adviser* asks nothing.
- **Screen:** `ready-check.spec.ts`, 8 tests (1 new, 2 changed): the acceptance scenario now reads *Ask for this person's Limosa receipt before the first day ... your company reports this person's identity data itself*, with the three notes once under the list and never *not required*; recording the reference removes the item and the notes; where the company is the employer the item says to make the declaration, the A1 question keeps its own wording, and only the exemptions note is shown.
- **Browser:** `tests/e2e/ready-check.spec.ts` adds one test on mobile and desktop Chromium with synthetic answers served to the page: an administrator opens **Ready to start** and sees two open questions, the receipt wording for another employer's worker and the declaration wording for the company's own, two dossier links, the three notes, no *not required*, and no Axe violation. The existing administrator, supervisor and worker tests pass unchanged (8 of 8). The demo guide test also expects *Limosa-ontvangstbewijs* and the exemptions note from Tuesday to Thursday.
- **Demo:** the demo data did not change; `CHECK_PORT_OFFSET=300 npm run demo:snapshot` passed every self-check (4,024 rows in 76 tables as 66 statements), and since it only renewed generated identifiers the snapshot was not committed again. The demo guide describes the new wording.
- **First download:** 298.95 of 300.00 kB uncompressed and 80.87 kB with Brotli, unchanged; the words and rules load with the Plan, Obligations and Today pages.
- **Full check:** `CHECK_PORT_OFFSET=300 npm run check`, on top of main at `0face2a` with four other checks on the same machine (load average 19 at the start and up to 49), passed every step but the browser tests in 1,103 s: format, lint, type checks, repository checks, backend 408 unit, 793 in workerd and 21 on Node.js, Angular 631 tests in 98 files, workloads 2, build, bundle, smoke 14/14, backup rehearsal 18/18, bootstrap 10/10, Node.js host 15/15 and 19 demo browser tests. The browser step passed 206 tests and failed 17 in shell, plan, work orders, expense receipts, photos, snags, timesheets and accessibility, none of which this change touches, each on a page that did not load within 5 seconds (no first heading) or the 30-second test limit. Rerun alone, the eight files gave 65 passed and 17 failed on other tests of the same kind; the failures, rerun with two workers, 11 passed; the last 6, with one worker, all passed. `tests/e2e/ready-check.spec.ts` passed 8 of 8 in the full run. An earlier full run on the same change failed only `customer-privacy-api.test.ts` on a 5-second timeout, which passed 14 of 14 alone.

**Results: site permits with expiry reminders (BC16, first slice), 3 December 2026** — [ADR 0036](adr/0036-site-permits.md), proposed, migration `0046`. Local only, synthetic permits and an invented road authority; nothing is requested from or checked with any authority. Linux container with 4 CPU cores, Node 22.23.5, on top of `5813df1`.

- **Rules:** `backend/test/domain/site-permits.test.ts`, 7 tests: kinds, a name only for *other*, lengths, dates and a last day before the first, the reminder period from 1 to 90 days, and a later last day audited as an extension. `site-permit-rules.spec.ts`, 5 tests: valid, ending within the period, ended and not yet valid; a permit continued by a later one of the same kind not reminded; a shift on Monday after a permit that ended on Friday a gap, none once extended; another kind not covering; nothing for a site with no permit, another site or a day before the first permit.
- **API:** `backend/test/worker/site-permits-api.test.ts`, 10 tests: recorded, listed, extended, changed and removed against their versions, with audit events naming site, kind and version only; a replay answered as before and a reused identifier refused; an unknown site 404 and an archived one 409; the supervisor reads their own site's permits and gets 404 for another site's identifier and for an unknown one, 422 for a malformed one, and 403 on every change; a worker 403, signed out 401; the reminder setting saved against its version; ended permits deleted by the nightly run before their archived site.
- **Screens:** `site-permits.spec.ts`, 6 tests, and one more in `ready-check.spec.ts` for the permit gap in the ready-to-start check.
- **Browser:** `tests/e2e/site-permits.spec.ts` on mobile and desktop: the acceptance scenario (a permit ending this Friday, a shift next Monday shown on the Plan, extending the permit clears it, Axe passes) and the supervisor and worker boundaries. The demo guide test finds the Mechelen permit, the reminder on a working day, the gap next week and the supervisor's read-only view in Dutch.
- **Demo:** `npm run demo:snapshot` passes every self-check, including *site permits, one ending this Friday before planned work*: 3,706 rows in 55 tables as 48 statements.
- **First download:** 299.88 of 300.00 kB (81.00 kB with Brotli), unchanged; the sections load with the site, Today, Plan and Settings pages.
- **Full check:** `npm run check` ran every step green in 340 s except the browser tests, which could not start because another worktree's run held port 8810: format, lint, type checks, repository checks, backend 965 tests in workerd and 21 on Node.js, Angular 424 in 75 files, workloads 2, build, bundle, smoke 14/14, backup rehearsal 18/18 over 62 tables, bootstrap rehearsal 10/10, Node.js host rehearsal 15/15 and demo browser tests 13. `npm run e2e` run alone afterwards: 167 of 168 the first time, with the keyboard test on desktop finding Sam Supervisor already clocked in from an earlier test; that file and the permit tests then passed 14 of 14 together, and a second full run passed 168 of 168.

**Results: the crew reads the site's permits on Today, and the office's follow-up dates (BC16, second slice), 5 December 2026** — [ADR 0036 amendment](adr/0036-site-permits.md#proposed-amendment-the-crew-reads-the-sites-permits-on-today-5-december-2026), accepted by the owner ([D-f0be888f-bab7-47b0-828a-bc6b86b3f780](decisions-details.md#d-f0be888f-bab7-47b0-828a-bc6b86b3f780)), migration `0069`. Local only, synthetic permits; the regional notes are an AI reading, not validated by a specialist. Linux container with 4 CPU cores, Node 22.23.5, merged with `origin/main` at `a94633d`; four other checks ran on the same machine (load average 33 to 41).

- **Rules:** `backend/test/domain/site-permits.test.ts`, 11 tests (4 new): the three office dates optional, in any order and never checked against a term, a non-calendar day refused, stored dates kept or cleared; the crew's view keeps permits whose last day is today or later and leaves out who issued them, the office dates and the version.
- **API:** `backend/test/worker/site-permits-api.test.ts`, 14 tests (4 new): the dates recorded, changed and cleared, with audit metadata holding none of them; `GET /me/site-permits` gives the demo worker the assigned site's current permit without authority or office dates, and the site's supervisor the same; an ended permit, the unassigned yard, another worker's site, an archived site with a running assignment, a site assigned only from tomorrow and an unknown identifier give nothing or 404; a malformed identifier 422; an administrator without a worker record an empty list; no session 401; the worker still gets 403 on `GET /site-permits` and on a change.
- **Screens:** `crew-permits.spec.ts`, 4 tests: kind, days, reference and conditions with the line that the screen is not the permit and no control; the planning note only beside a permit of another kind, with no "unknown"; site names when the person is on several sites; no request on a day without a site. `site-permits.spec.ts`, one new test: the three dates with their regional hints, saved against the version, and only filled-in dates shown.
- **Browser:** `tests/e2e/site-permits.spec.ts`, a new test on mobile (Pixel 7) and desktop: the worker reads Harbour Lane's parking ban on Today without the authority, the office dates or the yard's permit, Axe passes, and the yard's identifier answers 404 on `/me/site-permits` and 403 on `/site-permits`; 6 of 6 passed alone. The demo walk checks Lien Martin's parking ban and Tom Wouters's planning permit, its office dates and the note in Dutch.
- **Demo:** `npm run demo:snapshot` passes every self-check: 4,026 rows in 76 tables as 66 statements.
- **First download:** 298.95 of 300.00 kB uncompressed, 80.83 kB with Brotli, unchanged; the card is in Today's lazily loaded page (109.38 kB) and its text in the page messages.
- **Full check:** `CHECK_PORT_OFFSET=600 npm run check` passed format, lint, type checks, repository checks, the build, the workload and the backup rehearsal, and failed only on 5-second timeouts in tests this change does not touch: 18 backend tests in 8 files (erasure, retention, shared photos, dossier, materials, customer privacy, OIDC, CIAW security) and 3 demo-walk tests waiting for the first screen. Each step was then run alone: backend 412 unit, 797 in workerd in 72 files and 21 on Node.js; Angular 633 in 99 files; bundle; smoke 14/14; bootstrap rehearsal 10/10; Node.js host rehearsal 15/15; demo walk 19/19; browser tests 208 of 221 at full parallelism, the 13 failures all waiting for the first screen, then the 8 files with failures 61 of 62 on one worker and the remaining file 6 of 6 alone.

**Results: vehicle papers with expiry reminders (BC45, first slice), 6 December 2026** — [ADR 0049](adr/0049-vehicle-papers.md), accepted by the agent, migration `0082`. Local only, synthetic vehicles and invented references; nothing validated by a specialist.

- **Rules:** `backend/test/domain/vehicle-papers.test.ts`, 4 tests: kinds, a category only on an authorisation and only 1 to 4, a trimmed reference of at most 40 characters, a calendar date, stored values kept and cleared, and a later end date audited as an extension.
- **API:** `backend/test/worker/vehicle-papers-api.test.ts`, 9 tests: recorded, listed with the permit reminder period (14, or 30 once changed), renewed, corrected and removed against their versions with audit events holding no reference, category or date; a stale version 409, a changed kind 422, a replay 200 and a reused id 409; an unknown vehicle 404 and an archived one 409; supervisors and workers 403 on every route and no session 401; the nightly run deletes papers ended before the ended-record cutoff and lets an archived vehicle go with a paper still valid.
- **Screens:** `vehicle-paper-rules.spec.ts`, 6 tests (the reminder from fourteen days before the last day, a renewal or another category, the plan note only on days after the latest certificate and only while the worker holds the vehicle), and one more in `vehicles.spec.ts` (the ended certificate in the summary, an authorisation recorded with category 3).
- **Browser:** `tests/e2e/vehicle-papers.spec.ts`, 2 tests on mobile and desktop Chromium: the acceptance scenario (a certificate ending tomorrow, the Overview's reminder, a shift the day after shown on the Plan with **Publish** still enabled, the note gone after renewing, Axe clean) and a worker refused with 403.
- **Demo:** `npm run demo:snapshot` passed every self-check, including *vehicle papers, with a van planned after its inspection certificate ended*: 4,035 rows in 80 tables as 70 statements.
- **First download:** 299.07 of 300.00 kB uncompressed and 80.83 kB with Brotli; the sections load with the Vehicles, Today and Plan pages.
- **Full check:** `CHECK_PORT_OFFSET=400 npm run check` passed every step in 1,134 s with 4 jobs: format, lint, type checks, repository checks, backend 442 unit tests, 864 in workerd and 21 on Node.js, the workload, backup rehearsal (18/18), bootstrap (10/10), Node.js host (15/15), smoke (14/14), the demo walk (25), 772 Angular tests, the bundle and 260 browser tests. The first run failed on one lint rule in the new browser test and on the feature's status wording for the release notes; both were fixed.

**Results: the driver's note (BC45, third slice), 23 December 2026** — [ADR 0049 amendment](adr/0049-vehicle-papers.md#amendment-23-december-2026-the-drivers-note), accepted by the agent; migration 0126. Local only, synthetic data. Linux container, Node 22.

- **API:** `vehicle-papers-api.test.ts`, 1 new test (off, the answer carries no date; on, the latest inspection day of the held vehicle only, without the reference, an authorisation or another vehicle; a worker can neither switch it nor read the papers); the company-choice tests carry the seventh value.
- **Screen:** `trip-card.spec.ts`, 1 new test (valid until, ended, none recorded, choice off; a trip can be entered either way); `company-choices.spec.ts` extended.
- **Browser:** one new demo test (Dries reads his van's line); a worker's Today with the defaults is unchanged (`worker-today.spec.ts`, `worker-today-bare.spec.ts`).
- **Not proven:** that the typed date matches the paper; a specialist's reading; a deployed installation.

**Results: vehicle paper reminders by e-mail and the Walloon on-board line (BC45, second slice), 7 December 2026** — [ADR 0049 amendment](adr/0049-vehicle-papers.md#amendment-7-december-2026-reminders-by-e-mail-and-the-walloon-on-board-line), accepted by the agent, migration `0108` (`0092` before the merge of 23 December 2026). Local only, synthetic vehicles, the `mock` mail provider; nothing was sent to Resend or any real address. Not validated by a specialist.

- **Shared mailer:** the permit reminders' loop moved into `backend/src/application/reminder-mail.ts`; the existing `site-permit-reminders.test.ts` (4 tests) and `site-permit-reminders-api.test.ts` pass unchanged apart from the new settings field.
- **Domain:** `backend/test/domain/vehicle-paper-mail.test.ts`, 5 tests: the e-mail in Dutch, English and French with the vehicle name, kind, reference, category and last day, nothing untyped, the advice-only line; `papersDue` keeps active vehicles' papers within the period, soonest first, and leaves out ended, far, archived and continued ones.
- **Application:** `backend/test/application/vehicle-paper-reminders.test.ts`, 4 tests against an in-memory log and the mock provider: off, permit switch only and no provider send nothing; one e-mail to the company's mailbox, once, with a `vehicle-paper-reminder-` key and never the plate; archived vehicles left out and the nightly limit shared with permits; a refused send retried with a new key.
- **API:** `backend/test/worker/vehicle-paper-reminders-api.test.ts`, 5 tests: the switch off by default, saved against the version and audited with its value, 422 on a non-boolean; supervisors and workers 403 and no session 401 on the switch and the log; nothing sent while off, with only the permit switch or without a provider; a paper ending in three days e-mailed once over two nights and its log removed with the paper; nothing in a demo.
- **Screens:** `permit-reminders.spec.ts`, one new test (the vehicle paper log row and its own switch saved with the version) and the existing ones updated; `vehicles.spec.ts` checks the on-board line appears only for an authorisation.
- **Browser:** `tests/e2e/site-permits.spec.ts` turns both switches on and checks supervisors get 403 on both logs; `tests/e2e/vehicle-papers.spec.ts` gains a test that the Walloon on-board line shows for an authorisation, Axe clean.
- **Demo:** `npm run demo:snapshot` passed every self-check, including *vehicle paper reminders by e-mail turned on, with van 1 reminded in the log*: 3,764 rows in 86 tables as 76 statements.
- **First download:** 299.07 of 300.00 kB uncompressed and 80.83 kB with Brotli, unchanged; the page is lazily loaded.
- **Full check:** `CHECK_JOBS=2 CHECK_PORT_OFFSET=400 npm run check` passed every step but the browser tests in 1,564 s, with three other agents' checks on the same machine (load about 35): format, lint, type checks, repository checks, backend 485 unit, 921 in workerd and 21 on Node.js, the workload, backup rehearsal (18/18), the demo walk (27), 842 Angular tests, bootstrap (10/10), Node.js host (15/15), smoke (14/14) and the bundle. The browser tests ran 231 of 269 passing; 2 failures were this change's own (the permit page's "no reminder" text now appears in both logs), fixed by scoping the test to its region, and the rest were timeouts across unrelated files. The 20 files with failures were then run again on 3 workers: 161 of 162 passed, and the one failure (`shell.spec.ts`, a 5-second redirect wait) passed 28 of 28 alone. An earlier run with 4 jobs had also timed out in Node.js host tests and the demo walk under the same load.

`npm run check` passed with exit 0 in 5 minutes 54 seconds on the first run: 798 backend tests in workerd and 21 on Node.js, 304 Angular tests, workload 2, a first download of 299.36 kB raw and 80.92 kB with Brotli, smoke 14/14, backup 18/18 over 49 tables, bootstrap 10/10, Node host 15/15, 10 demo browser tests and 144 Playwright tests.

| Check | Actual result |
|---|---|
| Company numbers | `0123.456.749`, `BE 0876 543 270` and `1234567894` are read as 10 digits; a wrong check digit, 9 digits or a first digit of 2 are refused (422). |
| Chain | A client, the company as main contractor and two levels of subcontractors are recorded; a second client is 409 `client-exists`, a subcontractor under the client `sub-under-contractor`, moving a party under its own subcontractor `cycle`, a second own company `own-company-exists`. A replayed add is 200; another body under the id `mutation-reused`. |
| Declarations | Declared needs a reference and a day, not required a reason (422); switching from declared to not required keeps the reason and clears the reference; an outdated version is 409 `stale-version`. The four audit events hold no company name. |
| Access | Supervisors and workers get 403 on reading and adding; no session 401; an unknown project 404. |
| Screens | Angular tests cover the tree order, the levels below the company (0, 1, 2 or more, none without the company), reading the chain only when opened, the client offered first and once, and a refusal in words. The browser test records a client, the company with a corrected company number and a subcontractor, then a declaration with its reference; axe passes. |
| Demo | The flats project's chain has the client, the company, the roofer with a declaration recorded and the electrician not yet; the self-check passes. |

**Results: e-mailing the customer's copy (E1), 3 December 2026** — [ADR 0028](adr/0028-customer-copy-by-email.md), accepted, migration `0035`. Local only, synthetic data, a mock provider; nothing was sent to Resend or any real address.

`npm run check` passed with exit 0 in 7 minutes 1 second, after a first run failed only on formatting: 792 backend tests in workerd and 21 on Node.js, 297 Angular tests, workload 2, a first download of 299.19 kB raw and 80.81 kB with Brotli, smoke 14/14, backup 18/18 over 48 tables, bootstrap 10/10, Node host 15/15, 10 demo browser tests and 142 Playwright tests.

| Check | Actual result |
|---|---|
| Address | A signature kept ` Ann.Peeters@Example.Invalid ` as `ann.peeters@example.invalid`, and the next order at the same site suggested it; a malformed address was 422, and the page words it before sending. |
| Server send | Without a provider, 409 `mail-not-configured`; with the mock, 201 `sent` with the provider and message id recorded, and the same id again 200 with nothing sent. The audit event holds no address. A refused address was recorded as `failed` with `rejected`; no address was 409 `no-email`; a signature for an earlier completion 409 `not-current`; another site's worker and an unknown signature 404. With `DEMO_MODE` set and a provider configured, 403 and nothing recorded. |
| Resend adapter | Against a fake fetch: `POST https://api.resend.com/emails` with the bearer key, a `flie/` User-Agent, the send id as `Idempotency-Key` and the drawing as a base64 SVG attachment; 401 and 403 read as `unauthorized`, 422 `rejected`, 429 `rate-limited`, 503 and a network error `unavailable`, without throwing. |
| Message | English, Dutch and French texts say what was signed, by whom and when (2 December 2026 at 15:30, Brussels time), with the fingerprint and no claim of legal effect. |
| Screens | The signing screen suggests the last address and sends the corrected one; the copy's **E-mail from my phone** opens `mailto:` with the address, subject and summary; **E-mail from the company** shows only with a provider and an address, and shows a recorded failure in words. The browser test fills in an address and finds the `mailto:` link, with no company button on an installation without a provider. |

**Results: a copy of the signed work for the customer (E1), 2 December 2026** — [ADR 0027 amendment](adr/0027-customer-signatures.md#amendment-a-copy-for-the-customer-2-december-2026), accepted on 3 December 2026. Local only, synthetic data, nothing stored or sent.

`npm run check` passed with exit 0 in 6 minutes 29 seconds (the check now runs its stages in parallel): 783 backend tests in workerd and 21 on Node.js, 285 Angular tests, workload 2, a first download of 299.61 kB raw and 80.91 kB with Brotli, smoke 14/14, backup 18/18 over 47 tables, bootstrap 10/10, Node host 15/15, 10 demo browser tests and 140 Playwright tests. Merging main before it, two tests failed once under the parallel load: the signature spec now waits for its asynchronous digest, and a signature waiting on the phone is now sent again a few times after reconnecting, as material bookings are; the signing browser test then passed three runs in a row.

| Check | Actual result |
|---|---|
| Copy | For the signature that covers the current work, **Copy for the customer** shows the company, site, title, completion note, material in its booked spelling, the signer and time, the version, the digest and that Flie makes no claim about legal effect. An earlier version offers no copy. |
| Print | **Print or save as PDF** marks the page so only the copy prints, calls the browser's print dialog, and removes the mark after printing. |
| Browser | The supervisor opens the copy of the order the customer signed offline; axe passes. |

**Results: deadlines on required duties (BC1), 2 December 2026** — [ADR 0025 deadlines amendment](adr/0025-compliance-engine.md#amendment-deadlines-2-december-2026), accepted on 3 December 2026. Local only, synthetic data, no migration.

`npm run check` passed with exit 0 in 14 minutes 33 seconds on the first run: 783 backend tests in workerd and 21 on Node.js, 274 + 7 = 281 Angular tests, workload 2, a first download of 299.82 kB raw and 80.90 kB with Brotli, smoke 14/14, backup 18/18 over 47 tables, bootstrap 10/10, Node host 15/15, 10 demo browser tests and 136 Playwright tests.

| Check | Actual result |
|---|---|
| Rules | A required CIAW evaluation for the company carries `before-work-each-day`; a required CIaO duty for the person carries `in-real-time`. The company's duty to provide the means, a not applicable or unknown evaluation and the unvalidated declaration of works carry none. |
| API | The overview's required CIAW evaluation and a worker's own CIaO duty on `GET /me/compliance` carry their deadline. |
| Screens | The Obligations card reads "Due: each working day, before work begins." under a required CIAW line, and My duties today says a registration more than 10 minutes late is refused. |

**Results: customer signatures (E1), 2 December 2026** — [ADR 0027](adr/0027-customer-signatures.md), accepted with offline signing, migration `0034`. Local only, synthetic data, no legal effect claimed.

`npm run check` passed with exit 0 in 15 minutes 41 seconds, on the second run. The first failed the capacity workload: deleting signatures with their orders raised the heaviest night to 5,198 rows read. The work-order sweep's lookup of the orders to delete scanned every old accepted order once per statement; it now finds the given ids by key, and the heaviest night reads 3,607 rows, down from 4,940 before this change.

- backend: 782 tests in workerd, and 21 on Node.js;
- Angular: 281 tests;
- workload: 2;
- first download: 299.82 kB raw, 80.93 kB with Brotli;
- smoke checks: 14/14;
- backup rehearsal: 18/18 over 47 tables;
- bootstrap checks: 10/10;
- Node host: 15/15;
- demo browser tests: 10;
- Playwright: 136.

| Check | Actual result |
|---|---|
| Binding | A completed order took the customer's signature for its version (201) with a 64-character digest of the stored snapshot; the same request again was 200, another body under the id 409 `mutation-reused`, and a second signature for that version 409 `already-signed`. Accepting the order left it current. |
| What was shown | A previous version was 409 `stale-version`; material booked after the summary was shown made the digest differ, 409 `changed-since-shown`, and a digest of the new summary was taken; an open order was 409 `not-signable`. The phone's and the server's digest agree on a fixed example in both test suites. |
| New revision | After the supervisor sent the order back and the worker completed it again, the first signature showed as not current and a second one was taken. |
| Access and input | Another site's worker got 404 on signing and listing; no session 401. A blank name, a point off the grid, a malformed digest, version 0 and a malformed id were 422; a name with no drawing was accepted. |
| Screens | Angular tests cover the summary the customer reads, the digest sent, the name check, waiting offline, an earlier signature drawn back with the current work unsigned, and Dutch. The browser test has the customer sign while the phone is offline, sees it sent on reconnect, and the supervisor sees the drawing; axe passes. |
| Demo | The snapshot has the gutter at Bruges signed by an invented homeowner; the self-check passes. |

**Results: materials booked on work orders (E1, first slice), 2 December 2026** — [ADR 0026](adr/0026-materials-ledger.md), accepted, migration `0033`. Local only, synthetic data.

`npm run check` passed with exit 0 in 15 minutes 38 seconds, on the third run. The first failed in `npm run smoke`, also on unchanged main: the local dev server closed an idle kept-alive connection during the 13-second migration step and the script reused it, so `scripts/smoke-local.ts` then retried a GET once on a closed connection. The retry was replaced on 2 December 2026 by a fix for the cause; see [local smoke reliability](#ev-41b8f7cb-dff3-413e-a2d6-f4b6822d9aa8). The second failed one browser check: the **All bookings** summary was under 24 px at 320 CSS pixels with the French labels, and now has a 24 px minimum height.

- backend: 773 tests in workerd, and 21 on Node.js;
- Angular: 274 tests;
- workload: 2;
- first download: 299.98 kB raw, 80.89 kB with Brotli;
- smoke checks: 14/14;
- backup rehearsal: 18/18 over 46 tables;
- bootstrap checks: 10/10;
- Node host: 15/15;
- demo browser tests: 10;
- Playwright: 130.

After merging main's phone layout changes, `npm run check` passed again with exit 0 in 15 minutes 48 seconds: the same backend, Angular, workload, smoke and rehearsal counts, a first download of 299.73 kB raw and 80.91 kB with Brotli, 10 demo browser tests and 132 Playwright tests.

At the owner's request the two material limits became installation settings, `MATERIAL_ROWS_PER_ORDER` (default 40) and `MATERIAL_ROWS_PER_NIGHT` (default 12), and the capacity workload now also checks that a full working day plus the heaviest night stays under a tenth of the free daily rows read, rows written and requests. `npm run check` then passed every stage (775 backend tests in workerd, 21 on Node.js, 274 Angular, workload 2, first download 299.73 kB, smoke 14/14, backup 18/18, bootstrap 10/10, Node host 15/15, demo browser tests 10) except one Playwright test of 132: the desktop vehicles test got a 409 while the phone run shared its data, the known flaky case. Run alone it passed on both, and `npm run e2e` again passed 132 of 132. A configured limit of 3 refused the fourth booking, `0` fell back to 40, and a configured 5 then 7 rows a night deleted exactly that many.

| Check | Actual result |
|---|---|
| Ledger | The assigned worker booked 2.5 bags on an order in progress (201); the same request again was 200 with the same row, and another body under that id was 409 `mutation-reused`. Booking did not change the order's version, so the completion that followed was version + 1. A draft and an accepted order were 409 `not-bookable`; a completed order took the supervisor's booking. |
| Reversals | A reversal carried the item and unit with −2,500 thousandths; reversing it again was 409 `already-reversed`, reversing the reversal 409 `not-reversible`, and the worker undoing the supervisor's row 403. The supervisor undid it; the rows summed to zero. An unknown row was 422. |
| Access | A worker on another site got 404 on listing, booking and reversing; a supervisor got 404 for an order at a site they do not supervise; no session got 401. |
| Validation | A blank or 81-character item, quantity 0, 1.5 or above 1,000,000,000 thousandths, an unknown unit and a malformed id were 422. Inner spaces in an item were collapsed. The 41st row was 409 `too-many-materials`. |
| Retention | An old accepted order with 26 rows lost 12 a night, reversals first, then the last 2, and was deleted on the following night with every row's audit event; an old order not accepted kept all 26. With the worst case seeded (5 orders of 40 rows with audit events), the nightly run peaked at 4,940 rows read of the 5,000 guard (4,839 without material), in 95 nights. |
| Privacy | A person's export has a `materials` section; erasure is refused while they have material on an order not yet accepted. |
| Screens | Angular tests cover totals net of reversals, the worker's booking waiting offline in the outbox, a refusal with **Discard**, input checks before sending, a reviewer booking and undoing online, and Dutch and French. The browser test books 2,5 bags, books 1 more offline, sees it sent on reconnect (3.5 bags), and has the supervisor undo one; axe passes on both. |
| Demo | The snapshot has 7 material rows on 4 orders, one of them a duplicate booking undone by the worker; the self-check passes. |

**Results: phone layout audit (U1, REL1), 2 December 2026** — Local only, synthetic data. A one-off audit visited every screen of each role at 320 and 390 CSS pixels in English and French, with every disclosure open, and listed elements outside the viewport or their card, stretched radio buttons and fields wider than their box; the screenshots were then reviewed by eye. **Found and fixed:** date and time fields could stick out of their card on iOS Safari, which ignores their width until the native appearance is reset (reported on the time-off form); the time-off radio buttons were stretched to full width; a field's grid column could not shrink below a date field's content, and fields in a wrapped row on a phone shrank to their content instead of filling the line; the account menu's controls touched; a notice after a field touched it; form headings had doubled spacing; the week switcher of Hours and Payroll took three lines on a phone; and an obligation's state badge wrapped into its long title. Rules used by one page (`.sheet-days`, `.erase-panel`, `.chooser-group`, the week switcher) moved from the global stylesheet into their lazily loaded pages, so the first download went from 299.98 kB to 299.68 kB. **Gate:** the accessibility suite now also fails when a field is wider than its box on any screen; reverting the column fix made it fail on `/plan`. `tests/e2e/absences.spec.ts` checks the time-off form at 320 pixels. **Results:** format, lint, type checks, repository checks, backend 755 and 21 tests, Angular 260, bundle check and browser 128/128 pass. **Not proven:** a real iPhone; Chromium does not reproduce Safari's date field sizing. **Follow-up, same day:** buttons placed directly in a form now size to their label like those in action rows (Start work and other `btn-block` buttons still span the card), and the compact 40-pixel buttons and fields (connection check, update bar, plan week, hours rows, schedule, persona and sign-in) are now 44 pixels; the first download is 299.73 kB. **Second pass, 3 December 2026:** the realistic demo company, every role, at 360, 390, 768, 1024 and 1440 pixels in Dutch and French, reviewed by eye. Fixed: the plan's week buttons wrapped their own labels on a phone (now one row of equal buttons, wrapping to two rows only when the labels cannot fit); the Hours day columns had different widths per person on a phone (fixed column widths, a wider total); the CSV hint sat awkwardly below its button; a paragraph after a field touched it (Payroll); the photo storage meter was 80 pixels wide; an obligation's **Required** and **Not decided yet** badges had the same grey as their card (now red and amber, the outdated-evidence badge amber); on a laptop the **More** tab was laid out as on a phone (icon above its label) instead of like the other tabs; a field's hint pushed its own input above its neighbours' in a row (Payroll mapping, official identifiers, declarations); the not-found button spanned the page; and in a list a long description pushed some rows' buttons below while others stayed on the right. **Results:** `npm run check` passed every step except one browser test, which found the plan buttons scrolling sideways at 320 pixels with the longest labels; with that fixed, browser 142/142 pass and the bundle check reports 299.31 kB. **Third pass, 3 December 2026:** the remaining administrator, supervisor and worker pages at 390 and 1280 pixels. Fixed: a work order's description field had no styling of its own (browser border, one line high; now like the other fields and 6 lines high, resizable); a list ran straight into the form below it (official identifiers, site details), which now starts after a dividing line; text buttons such as **Show photos** were indented by their padding; on a phone a worker's three actions formed a ragged stack (now one column of equal buttons); a vehicle's assignments kept browser bullets and indentation, its **Archive** button floated mid-row on a laptop and the worker list cut off its prompt; and on Official attendance each site's name was larger than the card's title. **Results:** `npm run check` passed (exit 0), with browser 142/142 and a first download of 299.43 kB. After merging `main` (where the vehicle rows had been tidied in parallel; its version was kept, with the worker list's minimum width added), `npm run check` passed again (exit 0) with browser 164/164; the first download is now 300.00 kB, exactly at the limit, so the next change to global styles or the first screen has to free space first.

**Results: a worker's Today on a laptop (U1), 2 December 2026** — Local only, the Flemish demo company, Dries Aerts at 1536 × 864. Today was one 48rem column, 2,607 pixels tall; the time-off and trip forms alone were about half of it. It now shows three columns from 1024 CSS pixels: working time and duties, work orders and the plan, then time off, mileage and the connection. Phones and tablets keep one column in the same order. The time-off and trip forms open from **Ask for time off** and **Enter a trip**, move focus to their first field, and close after sending or on **Cancel**, returning focus. A card with nothing to show no longer leaves an empty gap in a column. The page is now 876 pixels tall locally (with today's demo clock-ins) and exactly fills a 1920 × 946 window with the authenticated demo banner (`npm run demo:reviewer`); at 1536 × 730 it still scrolls about 200 pixels. The new rules live in the Today page's own styles, so the first download stays at 299.75 kB. **Tests:** Angular tests open and close both forms; the browser tests for time off, payroll and vehicles open the forms first; a new browser test checks that the three groups sit side by side at 1440 × 900 with nothing stacked below. `npm run check` passed (exit 0): backend 767 and 21 tests, Angular 265, 2 workloads, bundle check, demo walk-through 10/10 and browser 132/132. **Not proven:** use on site, and a laptop under 1920 × 1080 without scrolling.

**Results: a supervisor's Today on a laptop and the Obligations page (U1, BC1), 2 December 2026** — Local only, the Flemish demo company with the authenticated demo banner (`npm run demo:reviewer`), at 1920 × 946. Tom Wouters' Today was 3,920 pixels tall, 1,524 of them the obligations card below both columns. The card now has its own **Obligations** page for supervisors and administrators, in the supervisor's tab bar and the administrator's **More** menu, and Today's overview counts each site's obligations as required and not decided yet, with a link to the page. From 1440 CSS pixels a supervisor's or administrator's own day takes three columns beside the overview; a supervisor's duties sit in the second column. Several sites list their name and role on one line. For everyone, the connection check now follows the work orders, and the time-off explanation sits in the opened form. Tom's Today is now exactly 946 pixels tall, Dries Aerts' too (main's new material booking on work orders had made it 1,019), and Kevin Vermeulen's 1,070 (1,299 before), because his overview lists seven weeks to approve. The first download is 299.93 kB of 300 kB: the new menu icon loads with the shell. **Tests:** Angular tests for the page, the counts per site inside the overview and their reload; browser tests for the supervisor's tab bar, a worker refused the page, the administrator's **More** menu, the obligations on the new page, the accessibility scan of `/obligations` for both roles, and the demo walk-through. A first version projected the summary into the overview with `<ng-content>`, which pulled Angular's projection code into the first download (303.42 kB); the overview now renders it itself. `npm run check` passed (exit 0): backend 773 and 21 tests, Angular 275, 2 workloads, bundle check, demo walk-through 10/10 and browser 136/136. **Not proven:** an administrator's Today without scrolling, and smaller laptops.

**Results: Today redesigned (U1), 2 December 2026** — Local only, the Flemish demo company (`npm run demo`), merged with the Obligations page change above. Today is split into a sites card and the existing cards, each with one title row (icon, title, optional meta); the administrator card uses the same row. The working state is a pill whose words carry the meaning; the plan is an agenda with today highlighted, whose day column is as wide as its longest label and which puts the time and the site on one line where the card is wide enough; work orders are tiles with their photos, material and actions separated; the connection is a status line with an icon button in the page header. A worker's three groups are working time and today's duties, work orders and mileage, then the plan and time off; a supervisor's duties go with the work and their mileage with the plan. A member without a worker record is told once, in the working-time card, also offline, and the card no longer asks for the day's time when today's plan shows no worker record: it waits for that answer, which the page has already requested, so an administrator's Today makes no refused request (it used to log a 409 on every visit). Measured after the merge, at 1920 × 946 without the demo banner: Dries Aerts 946 pixels and Tom Wouters 946, each exactly the window; Kevin Vermeulen 1,079 (his overview lists seven weeks to approve). At 1440 × 900, Tom's is 1,074. At 320 CSS pixels nothing scrolls sideways and the agenda stacks the day, the time and the site. The shared card styles load with the Today page, so the first download is 299.19 kB (80.79 kB with Brotli). **Tests:** Angular 290, including the sites card for a supervisor, one explanation for an unlinked member, no request for the time without a worker record and one after the day is known, the connection in the header, the groups in reading order, today marked in the agenda, the status tone and the recheck button's name; browser tests for the three worker columns with nothing stacked below and for a supervisor's overview beside their working time at 1280 × 900. **Not proven:** use on site, an administrator's Today without scrolling, a screen-reader test by a person, and Dutch and French native review of the unchanged wording.

**Results: the other pages on a laptop (U1), 3 December 2026** — Local only, the Flemish demo company (`npm run demo`), Kevin Vermeulen (administrator) at 1440 × 900. With a mouse from 1024 CSS pixels, fields and buttons are 40 pixels high instead of 48, buttons in a list row 36, and a row's actions sit beside its text instead of under it; phones and touch screens keep the larger targets. Two-column pages are up to 88rem wide from 1280 pixels, with the add form taking a third. Hours puts the week switcher and the exports on one line, and each person's **Correct** and **Approve week** side by side. Payroll, Settings (record periods in two columns), Trips and a site's page (crew and work orders beside assignment, region, declarations, official link and site code) use two columns; the three kinds of official identifier are cards side by side, one line per entry. Plan shows publishing and leave requests beside the week only from 1600 pixels, because at 1440 the week's cells became too narrow; each leave request puts its decision on the same line as who and when when the card is wide enough. Page heights in pixels, before → after: Hours 1,891 → 1,179; Settings 2,503 → 1,284; Official identifiers 3,089 → 1,214; a site's page (Appartementen Gent) 3,985 → 2,145; Workers 2,315 → 1,642; Payroll 1,752 → 1,348; Plan 2,271 → 2,011; Sites 1,543 → 1,343; Vehicles 1,070 → 900; Trips 1,134 → 900 (the window); People 1,318 and Obligations 2,138 → 2,106 essentially unchanged. The first download was 299.45 kB on its own; merged with `main` (customer access, 299.86 kB) it came to 300.23 kB, so the Hours page's own rules (`.sheet-list`, `.sheet-name`, `.sheet-total`, `.sheet-scroll`) moved from the global stylesheet into that page, and it is 299.89 kB (80.94 kB with Brotli). **Tests:** a browser test that Settings and Official identifiers put their cards side by side at 1440 × 900; the 320-pixel reflow test first failed on Plan (the week card no longer shrank inside its new column, 17 pixels sideways) and passes after the fix. **Not proven:** use by an office on a real laptop, touch laptops (they keep the phone-sized controls), and native review of the unchanged wording.

**Results: customer access, first slice (BC18), 3 December 2026** — Local only, synthetic data, no real identity provider. [ADR 0029](adr/0029-customer-access.md#first-slice-3-december-2026), migrations 0036 and 0037. `npm run check` after merging `main`: pass in 342.1 s, with 863 backend tests in the Workers pool and 21 on the Node.js host, 350 frontend tests, 148 browser tests, 11 demo browser tests, and the first download at 299.85 kB of the 300 kB budget. To stay within it, the staff pages send a device that last held a customer session straight to the customer area, which asks the server and forgets the device's note when the session has ended.

| Check | Actual result |
|---|---|
| Every staff route called with a customer session (`customer-boundary.test.ts` enumerates the route table) | Pass: none answers 2xx beyond what an anonymous request gets |
| A member session on customer routes | Pass: 401 |
| A customer reading or flagging a visit on another project, or a project before or after its access dates or archived | Pass: 404 |
| Planned visits, worker names, times, hours, costs and the street address in the customer's answer | Pass: never included; the answer has exactly the contract's fields |
| Customer invitation preview, acceptance, single use, expiry and revocation; deactivation revoking sessions and pending invitations | Pass |
| A customer invitation for a member's identity, and the reverse | Pass: refused as `identity-in-use` |
| Repeated create, visit change and flag with the same id; stale version; second open flag | Pass: same result; 409; 409 |
| Nightly retention with an archived site that has a visit | Pass: the site is kept and the run completes |
| Browser, phone and desktop (`customers.spec.ts`): an administrator invites a customer, grants a project, adds and moves a visit; the customer sees "moved from …", says they cannot be there; the office resolves it; axe passes | Pass |
| A customer opening staff pages or the sign-in page | Pass: stays in the customer area, with no staff menu, worker names, hours or address |

**Not yet evidenced** — Sign-in through a real provider, including a code by email ([Q-23f01140-0b5c-4d64-a89f-2533f2a81ee1](open-questions-details.md#q-23f01140-0b5c-4d64-a89f-2533f2a81ee1)); the Worker's own callback route for customers is covered at the application level against the synthetic provider, not over HTTP. Native review of the Dutch and French texts. A screen-reader test of the customer area.

**Results: customer access, read-only link and customer privacy (BC18), 3 December 2026** — Local only, synthetic data. The [second slice](adr/0029-customer-access.md#second-slice-the-read-only-link-3-december-2026) (migration 0039) and the [amendment on ending access, export and erasure](adr/0029-customer-access.md#amendment-ending-access-export-and-erasure-accepted-3-december-2026) (migration 0040, accepted by the owner on 3 December 2026). `npm run check` on both merged: pass in 366.9 s, with 905 backend tests in the Workers pool and 21 on the Node.js host, 365 frontend tests, 150 browser tests, 11 demo browser tests, and the first download at 299.80 kB of the 300 kB budget.

| Check | Actual result |
|---|---|
| Making, listing and revoking a link as a supervisor or employee | Pass: 403 |
| Opening a link with an unknown, revoked or expired token, or for an archived project | Pass: 404 `link-unusable`, not counted |
| A link's answer | Pass: the project's confirmed, done and cancelled visits only; no flags, address or worker data; never another project's visits |
| The token in the audit trail or a repeated answer | Pass: never; shown once |
| Browser: a link opened in a fresh context, then revoked; axe on the three pages | Pass |
| Nightly deactivation of a customer with no access left, twice; a grant made meanwhile | Pass: deactivated once, sessions and invitations revoked; the grant wins |
| Export and erasure of a customer by a supervisor, employee, anonymous visitor or a customer | Pass: refused |
| After erasure, the name, email, note and identity subject in any column of any table; another customer's rows | Pass: none; unchanged |
| Retention of old customers, access rows, visits and links over archived sites and projects, run twice | Pass: deleted in order; the foreign-key check is empty |

**Results: progress photos for customers (BC18, third slice), 3 December 2026** — Local only, synthetic data. [Third slice](adr/0029-customer-access.md#third-slice-progress-photos), migration 0042. `backend/test/worker/shared-photos-api.test.ts` and `tests/e2e/customers.spec.ts`. `npm run check` after merging `main`: pass in 410.1 s, with 923 backend tests in the Workers pool and 21 on the Node.js host, 378 frontend tests, 154 browser tests, 11 demo browser tests, and the first download at 299.86 kB of the 300 kB budget.

| Check | Actual result |
|---|---|
| Sharing or unsharing as a supervisor or employee | Pass: 403 |
| Sharing a photo of another order or project, a reserved photo, on a site without a project or an archived project | Pass: 404, 404, 409, 409 |
| A customer's photo list | Pass: only their project's shared photos, newest first, three fields; no uploader, title or description; 404 for others |
| Link photos: token only in the body, GET refused, revoked, expired and unshared | Pass: 405 for GET; 404 `link-unusable`; not counted as openings |
| Moving a site to another project | Pass: its shares are hidden from both projects' customers |
| Share rows with photo retention, work-order retention and uploader erasure; an archived project | Pass: deleted in the same batch; the project goes once no share names it |
| Browser: an administrator shares a photo; the customer and the link show it; the token is never in a request URL; axe; unsharing removes it | Pass |

**Results: crew messages in each worker's language (BC20), 3 December 2026** — Local only, synthetic data. The [first slice](adr/0034-crew-messages.md) (migration 0044). `backend/test/worker/crew-messages-api.test.ts`, `tests/e2e/crew-messages.spec.ts` and the demo guide. `npm run check` after merging `main`: pass in 456.1 s, with 967 backend tests in the Workers pool, 21 on Node.js, 168 browser tests and 14 demo-guide tests.

| Check | Actual result |
|---|---|
| Sending as a worker; listing or sending for another supervisor's site | Pass: 403; 404 |
| A replayed send with the same id and content; the same id with other content | Pass: 200 with the stored message, nothing added; 409 `mutation-reused` |
| A body over 1,000 characters, a sixth version, a repeated or unknown language, a day other than today or tomorrow | Pass: 422 on the field |
| A 21st message on a site and day; a site with no crew that day; an archived site | Pass: 409 `too-many-messages`, `no-crew`, `site-archived` |
| Another worker's message id, read or confirmed | Pass: 404 |
| A confirmation in a language with no version; a second confirmation | Pass: 422 `not-a-version`; the first is kept |
| Export of received and sent messages; erasure of one recipient | Pass: both sections; the person's recipient rows removed, the message kept for the others |
| Retention of messages over the plan window, run twice | Pass: audit, recipients, versions and messages deleted in order; the foreign-key check is empty |
| Browser: a supervisor sends in Dutch with a French version, a worker reads and confirms in French, the confirm button disabled offline, axe on Today and the site page | Pass on mobile and desktop chromium |
| Demo guide: a worker reads in French and a Polish setting falls back to the original; the supervisor sees "1 van 2 bevestigd" | Pass |

**Results: snag list at handover (BC19), 3 December 2026** — Local only, synthetic data. The [first slice](adr/0040-snag-list.md) (migration 0049), accepted. `backend/test/domain/snags.test.ts`, `backend/test/worker/snags-api.test.ts`, `frontend/src/app/shared/snags.spec.ts`, `frontend/src/app/pages/site-snags.spec.ts`, `tests/e2e/snags.spec.ts` and the demo guide. `npm run check` was run six times while other worktrees ran their own checks on the same machine. In the last run every step passed except `e2e`, with 185 of 186 browser tests: `tests/e2e/official.spec.ts` (*an administrator registers a CIAW daily presence*) found two rows for Robin Worker because a test in another file had registered his arrival on the same server that day; the file passed 6 of 6 when run alone. The earlier runs failed on port clashes with other servers (`e2e:demo` on 8791, `smoke`), backend tests timing out at 5 s under load (`customer-privacy-api`, `materials-api`, `retention-records-api`, all passing in the other runs) and one failure of `tests/e2e/overview.spec.ts` (*a supervisor sees what needs attention*), whose worker closes the browser while the completed order may still be in the outbox; it passed 24 of 24 times when rerun alone. Totals from the last run: 322 backend unit tests, 663 in the Workers pool and 21 on Node.js; 436 frontend tests; 185 of 186 browser tests, 15 demo-guide tests; smoke 14 of 14, backup rehearsal 18 of 18, bootstrap 10 of 10, Node.js host 15 of 15. `check:bundle`: first download 300.00 kB of 300.00 kB (80.94 kB with Brotli), the main chunk unchanged at 288 785 bytes; Today's chunk grew from 97.64 to 100.28 kB and the shared lazy chunk from 63.91 to 83.99 kB.

| Check | Actual result |
|---|---|
| A worker on a site they are not assigned to today, another supervisor's site, another worker's snag: list, change, photo upload and photo read | Pass: 404 |
| A project's list as a supervisor | Pass: 403 |
| A replayed record with the same id and content; the same id with other content | Pass: 200 with the stored snag, nothing added; 409 `mutation-reused` |
| A replayed change with the same mutation id; a change against an old version; a change that does not apply to the state | Pass: the stored snag; 409 `stale-version`; 409 `invalid-transition` |
| A worker accepting; linking a work order as a worker | Pass: 403; 422 |
| An archived site; a photo on an accepted snag | Pass: 409 `site-archived`; 409 `snag-accepted` |
| Snag photos in the storage budget | Pass: counted with work-order photos |
| Retention: an accepted snag past the work-order period, with photos | Pass: snag, changes, photos, objects and audit events deleted before the work order it names |
| Export and erasure | Pass: snags recorded, changes and photos in the export; the person's snag photos and objects deleted, the snag kept |
| Browser: a worker records three snags offline (one for the roofer), they arrive on reconnect, a photo and **Mark fixed** lower the open count, the supervisor accepts on the site page and the handover list shows all three with their states; axe on Today and the site page | Pass on mobile and desktop chromium |
| Browser: a worker's request for another site's snags | Pass: 404 |
| Demo guide: Tom Wouters sees three snags at Rijwoning Brugge, one open for the roofer, one to accept and one accepted, and a handover list of three | Pass |
| First download with the new card and site section, after merging `main` | 299.88 kB of the 300 kB budget |

**Results: a read-only snag link per subcontractor (BC19 second slice), 3 December 2026** — Local only, synthetic data. The [ADR 0040 amendment](adr/0040-snag-list.md#amendment-a-read-only-link-per-subcontractor-accepted-3-december-2026) (migration 0052), accepted. `backend/test/domain/snag-links.test.ts`, `backend/test/worker/snag-links-api.test.ts`, `frontend/src/app/shared/snags.spec.ts`, `tests/e2e/snags.spec.ts`, `tests/e2e/demo-guide.demo.ts` and the demo guide. `npm run check` passed every step except `e2e` in its first run: 192 of 196 browser tests passed, `tests/e2e/time.spec.ts` (*a worker starts with the site pending*) timed out on desktop chromium while the same test passed on mobile, and the three tests after it in that file did not run; the machine's load average was about 8 on 4 cores, with other worktrees running checks. The two files passed 14 of 14 alone, and a full `npm run e2e` then failed once in `tests/e2e/absences.spec.ts` (mobile, a timeout) and passed 196 of 196 on the next run. A second `npm run check` found a reflow failure on the site page (see the last row), fixed in this change; the third run passed every step, with 196 of 196 browser tests. Totals from the check runs: 345 backend unit tests, 708 in the Workers pool and 21 on Node.js; 471 frontend tests; 17 demo-guide tests; smoke 14 of 14, backup rehearsal 18 of 18, bootstrap 10 of 10, Node.js host 15 of 15. `check:bundle`: first download 299.98 kB of 300.00 kB before and after (81.03 kB with Brotli), the main chunk 288.76 kB before and after; the site page's chunk grew from 85.47 to 94.19 kB and Today's from 102.78 to 103.27 kB.

| Check | Actual result |
|---|---|
| Another company's snags, another site's snags, our own company's and unassigned snags on the link | Pass: never in the answer; only the link's company's snags on the link's site |
| Names of members and workers, the street address, the work order and other companies in the link's answer | Pass: none; each snag has only id, location, description, state, recordedAt, stateSince and photos |
| A wrong, implausible, revoked or expired token, and an archived site | Pass: 404 `link-unusable`, alike; a link works through its expiry date; failed openings are not counted |
| A replayed create with the same id and body; the same id with another body | Pass: 201 with the link and token null, one row; 409 `mutation-reused` |
| A company with no snags on the site, our own company, an expiry past or more than 90 days ahead, an empty note | Pass: 422 `no-snags`, `no-snags`, `past`, `too-far`, `required`; 90 days ahead accepted |
| Supervisors and employees on the list, create and revoke routes; no session | Pass: 404 on all three, nothing revoked; 401 |
| A public demo installation making a link | Pass: 403 `demo-disabled` |
| The opening counter | Pass: two openings counted with the last time; a session adds nothing to the answer |
| A photo through the link: the link's company's snag; another company's snag, another site's snag, an unknown id, a wrong token, after revoking, and a token in the address | Pass: 200 with `private, no-store`, not counted as an opening; 404 `link-unusable` for the others; 405 for GET |
| The token and its hash in the stored row and the audit event | Pass: only the hash stored; neither in `snag-link.created` |
| Rate limits | Pass: view and photo count against the sign-in limit per client address |
| Retention: links revoked or expired more than 30 days ago and links of a site archived long ago | Pass: deleted; a working link and one revoked two days ago kept |
| Print the handover list for one company (unit test) | Pass: companies listed once by name; the list filtered to one or kept whole |
| Browser: an administrator makes a link for the roofer on the site page, opens it without an account, sees only the roofer's snag with no names, address or button, and after revoking sees only that it no longer works; axe on the site page and the link's page | Pass on mobile and desktop chromium |
| Demo guide: Kevin Vermeulen sees the revoked link the roofer opened twice | Pass |
| First download | 299.98 kB of 300 kB, unchanged |
| Reflow at 320 CSS pixels in French of the site page once it has snags named to a company | Failed in a second `npm run check` (the page scrolled 221 px sideways): the first slice's per-snag "to be fixed by" select sized itself to the longest company name. Fixed by letting it shrink within its snag; the reflow and snag browser tests then passed 30 of 30 |

**Not yet evidenced** — Review of the interface wording by native speakers; real crews using it on site.

**Results: temporary agency workers and agency invoices (BC15), 3 December 2026** — Local only, synthetic data. The [first slice](adr/0038-agency-workers.md) (migration 0050), accepted. `backend/test/domain/agency-invoices.test.ts`, `backend/test/worker/agency-invoices-api.test.ts`, the retention and export tests, `tests/e2e/agency-invoices.spec.ts`, the accessibility screens and the demo guide. `npm run check`: every step passed except `e2e`, where 182 browser tests passed and `overview.spec.ts` failed on both projects in the full run, the supervisor's overview not yet listing the order the worker had just sent; that test passed on both projects when run alone, and this change touches no work order. Backend: 322 tests in the Workers pool, 663 on Node.js and 21 more; frontend 436; demo guide 15.

| Check | Actual result |
|---|---|
| 38 approved hours against 40 on the invoice | Pass: a two-hour difference; disputed with a note, the approved minutes stored with the decision; the audit event holds the decision and version only |
| Accepting with and without a note; a dispute without a note; nothing approved | Pass: accepted; 422 on the note; the decision stores no approved figure |
| A decision made against an approval that changed | Pass: 409 `stale-approval` |
| A replayed line and decision; the same id with another body; an outdated version | Pass: the stored line, nothing added; 409 `mutation-reused`; 409 `stale-version` |
| A second line for the same agency, week and worker; a corrected line; a withdrawn line | Pass: 409 `line-exists`; the decision reopens; changes refused with `withdrawn`, a new line allowed |
| An employer that is not an agency; a worker without an engagement with the agency that week; an engagement that ended | Pass: 409 `not-an-agency`, `no-agency-engagement`; past weeks keep their lines |
| The own company marked as an agency; a flag that is not a boolean | Pass: 409 `own-company`; 422 |
| A supervisor, a worker, no session; unknown agency, worker and line ids | Pass: 404, 404, 401; 404 |
| Retention of lines older than the time records, with their audit events; export | Pass: deleted by week; the worker's export lists their lines |
| Browser: an administrator opens **Agency invoices** from Payroll, types 10 hours against 8 approved, sees +2:00 and disputes with a note; axe | Pass on mobile and desktop chromium |
| 320 CSS pixels in French with WCAG text spacing | Pass after letting the agency card shrink so its table scrolls inside the card |
| Demo guide: Kevin Vermeulen sees +2:00 to decide last week and the accepted week before | Pass |
| First download | Main script 288,785 to 288,765 bytes; 300.00 to 299.98 kB of the 300 kB budget, as the payroll route now loads its own routes file |

**Not yet evidenced** — An agency worker's official registration under the agency's number with CIaO or Checkinatwork ([Q-98da0e39-f7df-4816-8979-129e392d5f4f](open-questions-details.md#q-98da0e39-f7df-4816-8979-129e392d5f4f)); a real agency invoice; receiving invoices over Peppol.

**Results: agency workers in the payroll file, and guidance on the chain (BC15), 3 December 2026** — Local only, synthetic data. The [amendment of 3 December 2026](adr/0038-agency-workers.md#amendment-agency-workers-in-the-payroll-file-and-guidance-on-the-chain-accepted-3-december-2026) (migration 0053), accepted. `frontend/src/app/shared/payroll.spec.ts`, `frontend/src/app/pages/payroll.spec.ts`, `frontend/src/app/pages/payroll-settings.spec.ts`, `backend/test/worker/payroll-api.test.ts`, `tests/e2e/agency-invoices.spec.ts` and the demo walk. `E2E_PORT=9610 npm run check`: pass (backend 345 + 710 + 21 tests, frontend 482 tests, 196 browser tests, demo walk 17); `npm run check:bundle`: 299.98 kB of 300.00 kB for the first download, unchanged, as every change is in lazy chunks.

| Check | Actual result |
|---|---|
| Agency-only week, own-company week, mixed week (agency Monday to Wednesday, own company from Thursday, holiday on Friday), agency engagement ended before the week, under `leave-out` | Pass: no line for the agency-only worker; the mixed worker's Thursday, Friday and Friday's holiday in the file and Monday to Wednesday listed (16:00 of 40:00 in the page test); the others unchanged; the reconciliation matches and the file plus the listed hours equals the approved total |
| The same week under `mark` and `include` | Pass: every approved minute in the file; under `mark` an `agency` column names the agency on the agency's days and is empty elsewhere; under `include` the file is byte-identical to one built without a choice and nothing is listed; both reconcile |
| A week not approved, agency-only and mixed | Pass: under `leave-out` the agency-only worker is listed as not approved and not held back, the mixed one is held back; under the other values both are held back |
| `GET` and `PUT /payroll-policy`: supervisor, worker, no session; default; unknown value; missing version; an older version | Pass: 403, 403, 401; `leave-out` version 0; 422 `agencyWorkers`; 422 `version`; 409 `stale-version`; each save audited with the value and version |
| The payroll week carries the choice and the engagements with the agency flag | Pass, API test and the demo check *an agency worker left out of last week's payroll file* |
| Guidance on the agency invoices page and the project chain, with RSZ's source | Pass: shown in English in the browser test; text only, no warning computed |

**Not yet evidenced** — A payroll office's confirmation of the default and of the `mark` column; comparing an agency invoice with only the agency's days of a mixed week; a screen-reader check of the new listing.


**Results: an action sent after reconnecting (T2, F1), 2 December 2026** — Local only, synthetic data. The browser test in which a customer signs completed work offline failed in about one run of three, on `main` as on this branch (2 of 6 each, both devices): after reconnecting, the signature stayed **Waiting to send**. The outbox let a sync asked for while a run was sending join that run; when the run had begun offline (the **Sign** tap itself) and had already tried the signature, the reconnect's sync ended with it, offline, and nothing tried again until the next tap. Now a call made while a run is sending gets one more run after it, shared by every call made meanwhile, and reports the first run's outcome when the second finds nothing left. **Tests:** Angular tests for a reconnect during a failing send (it fails on the old outbox) and for a burst of calls costing at most one more run; the signature test then passed 10 of 10 (5 per device). With the Today redesign merged on top of `main`, `npm run check` passed (exit 0): backend 782 and 21 tests, Angular 292, 2 workloads, bundle check (299.19 kB), smoke 14/14, backup 18/18, bootstrap 10/10, Node host 15/15, demo walk-through 10/10 and browser 142/142.

**Results: several sign-in providers, 29 November 2026** — The change that adds [ADR 0014](adr/0014-several-sign-in-providers.md). `npm run check`: pass after merging into `main` on 30 November 2026, with 439 backend tests, 94 frontend tests, 14 smoke checks and 84 browser tests. Local Miniflare D1 and two synthetic providers; no real provider was contacted.

| Check | Actual result |
|---|---|
| A chosen provider receives the authorization request and its issuer is bound to the new member | Pass |
| A code issued by one provider, returned on an attempt started with another | Pass: refused as unauthenticated |
| The same subject at a second provider | Pass: 403, treated as a different person |
| A provider id the installation does not offer, or no choice when several are offered | Pass: 422 on the `provider` field |
| A provider removed from the configuration while an attempt is open | Pass: the attempt expires |
| A provider list or secret object that cannot be read, or an invalid, repeated or oversized entry | Pass: no provider is offered |
| `GET /auth/methods` with two providers | Pass: ids and names only |
| Sign-in page with two providers, viewed in a mobile browser | Pass: one button per provider |
| Deployment configuration rendered with one provider and with a list | Pass: both produce a readable configuration |

**Not yet evidenced** — A real provider of any kind. The full redirect through a provider in a browser. Linking a second identity to an existing member, which is not built.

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

**Results: BE1 contracts and Worker probes, 30 November 2026** — On Linux, Node 22.23.5, workerd through `@cloudflare/vitest-plugin` 1.10.1, with no Cloudflare account and no request to any RSZ service.

- **Contracts:** downloaded from public pages and recorded by SHA-256 in the [source manifest](belgium-sources.md). No copy is committed, because the reuse terms for downloadable documents are unclear.
- **CIaO probe:** `backend/test/belgium/ciao-client-assertion.test.ts` passes (4 tests). It signs the documented client assertion with Web Crypto using RS256 (RSA 2048) and ES384 (P-384) keys generated in the test. `jose` verifies issuer, subject, audience and expiry independently, and a changed claim fails. Time per sign and verify on the workerd clock was 0.76 ms (RS256) and 0.88 ms (ES384) in one run, and 0.98 ms and 1.50 ms in another. Node CPU time was 0.68 ms per RS256 assertion. The probe adds no library; its code is 1,223 bytes minified (757 gzip).
- **CIAW probe:** `backend/test/belgium/ciaw-ws-security.test.ts` passes (7 tests). It builds a synthetic self-signed X.509 certificate, an STS `RequestSecurityToken` signed to the X.509 token profile (BinarySecurityToken, Timestamp and Body references, exclusive C14N, SHA-256, RSA-SHA256) and a 200-item `registerPresences` signed holder-of-key around a synthetic SAML assertion carried verbatim. Time on the workerd clock was 1.18 ms per STS envelope and 3.86 ms per 200-item envelope. Node CPU time was 1.31 ms and 6.93 ms. The probe adds no library; its code is 7,166 bytes minified (2,959 gzip).
- **Independent check:** the same module, run under Node, wrote the envelopes and the public key.
  - A Python script using lxml exclusive C14N and the `cryptography` package recomputed every reference digest and verified both signatures.
  - lxml found the `registerPresences` body valid against `PresenceRegistration_protocol_v1.xsd` from the contract archive.
  - `openssl x509` parsed the certificate as v3, SHA256withRSA, 2048-bit, key usage critical, not a CA.
- **Not shown:** acceptance by RSZ, the STS response parsing, outbound TLS to the HARICA-certified hosts from a Worker, and edge CPU. These belong to BE3.

**Results: official CIaO link per worksite (BE2, first slice), 30 November 2026** — Decision [D-bc8847cb-6945-48fe-90cf-5231e77fe3f3](decisions-details.md#d-bc8847cb-6945-48fe-90cf-5231e77fe3f3), migration `0020`. Local only, with synthetic links; no link was opened and nothing was sent to RSZ. At commit `ecfdf51`, `npm run check` passed (exit 0):

- backend: 482 tests in 37 files;
- Angular: 129 tests in 26 files;
- workload: 2;
- smoke checks: 14/14;
- backup rehearsal: 17/17;
- bootstrap checks: 10/10;
- demo rehearsal: passed;
- Playwright: 104.

The checks:

- **API** (4 tests):
  - The link is unset by default, and an administrator stores and clears it.
  - These links are refused with 422 and the reason: `http://`, `javascript:`, text that is not a link, a user name, a port, a look-alike host, another host, the socialsecurity.be portal host, more than 500 characters, and a number. Nothing is stored.
  - Supervisors and workers get 403.
  - The worker's day carries the link only for their own planned site. Company site labels never carry it, and an unassigned site stays out of reach.
- **Angular** (7 new tests):
  - Today shows **Register official attendance** for a planned site with a link, with `target="_blank"` and `rel="noopener noreferrer"`. Opening it sends nothing.
  - It shows nothing for a site without a link, or before a site is chosen.
  - It stays while working at the site, and the offline wording replaces the note when the browser goes offline.
  - The administrator's card saves with the version it read, explains a host refusal in words and removes a link.
- **Browser:** an administrator gets the refusal, then saves a link. The worker chooses Harbour Lane and sees the action with the link next to **Start work**. Axe passes on both pages, on mobile and desktop. The test removes the link afterwards.
- **Not shown:** a real link from a declaration of works, whose format RSZ does not publish; only its host is checked.

**Results: official attendance ports, policy resolver and mock provider (BE2), 30 November 2026** — [ADR 0017](adr/0017-official-attendance-ports.md), migration `0021`. Local only, with synthetic declarations and a mock provider; there is no real adapter and nothing was sent to RSZ. At commit `8f2195b`, `npm run check` passed (exit 0):

- backend: 526 tests in 41 files;
- Angular: 135 tests;
- workload: 2;
- smoke checks: 14/14;
- backup rehearsal: 18/18 over 28 tables;
- bootstrap checks: 10/10;
- demo rehearsal: passed;
- Playwright: 106.

The checks:

- **Resolver** (domain tests, 11):
  - Construction goes to CIAW on 31 March 2027 and to CIaO on 1 April 2027, by Brussels day. It is covered at €500,000 and not at €499,999.99.
  - An `other` activity gets *none*. An unknown activity, meat, an unknown, malformed or amountless declaration, and an unconfigured start date each get *review*. Concrete before the start date gets *review*.
  - The cleaning thresholds hold at €30,000 with no subcontractor, €5,000 with one, and any amount with two, from 1 September 2024.
  - CIaO timing allows up to exactly 10 minutes, refuses 1 ms more as `too-old`, and refuses the future. CIAW allows today and tomorrow only.
  - The lifecycle sends only from *prepared*. It is *received* only with a non-empty reference, and an expired lease becomes *outcome-unknown*.
- **Application**, in workerd with D1 and the mock (12 tests):
  - A CIaO arrival by the worker is received after one send, and a replay sends nothing. The same id with another action is refused.
  - Supervisors and administrators get 403 for a CIaO arrival.
  - A tap 11 minutes old is refused; nothing is stored or sent.
  - A refusal is stored with its codes and no receipt. An empty receipt, a timeout and a transport error each leave the outcome unknown.
  - A timeout's replay does not send again. Lookups go not-found, then found, and the submission becomes received with one send in total.
  - A crash with the lease held is reported as unknown only after the lease expires, and is not sent again.
  - Below the threshold, an exempt activity, an unknown activity and an unknown declaration store and send nothing.
  - With no provider enabled, the default, the request answers unavailable.
  - A CIAW presence: the worker and the supervisor get 403, the administrator is received, yesterday is refused, and `in` is not a CIAW action.
  - An internal start through the API creates no submission and no submission audit event.
- **Privacy:** the export has an `officialSubmissions` section, and ended-record retention keeps a worker or site that has submissions.
- **Not shown:** any real provider, mapping of national register numbers, and the routes and screens; these are next in BE2, then BE3 in simulation.

**Results: declarations of works and an explicit registration through the mock (BE2), 30 November 2026** — [ADR 0017 amendment](adr/0017-official-attendance-ports.md#amendment-declarations-of-works-and-an-explicit-registration-through-the-mock-30-november-2026), migration `0023`. Local only, with synthetic declarations and the mock provider; nothing was sent to RSZ. `npm run check` passed with exit code 0:

- backend: 547 tests in 44 files;
- Angular: 146 tests;
- workload: 2;
- smoke checks: 14/14;
- backup rehearsal: 18/18 over 30 tables;
- bootstrap checks: 10/10;
- demo rehearsal: passed;
- Playwright: 108.

The checks:

- **Declarations** (API tests): an administrator records one, with the reference stored in capitals and the amount stored in cents, and the change is audited. An overlapping range is refused with 409. Supervisors and workers get 403, and an unknown site gets 404. A wrong reference, an unknown activity, cleaning without a level, a level for construction, a negative amount and an end before the start are each refused with their field. Removal needs the current version, and only an administrator can remove a declaration. Domain tests cover overlaps, the declaration in force on a day and exact cents.
- **Today's decision:** without a declaration it is *review*. Covered cleaning is CIaO, and the provider shows as enabled only with the mock. For construction, an unset or malformed `CIAO_START_DATE` gives *review*; a start date in the future gives CIAW and one in the past gives CIaO.
- **Registration routes:**
  - Only Robin's planned site is offered, and only with the mock enabled; the yard is declared but Robin is not planned there.
  - An arrival is received with a receipt. A replay sends nothing new, and no internal time event is created.
  - Another worker's id gets 403. An unplanned site gets 409 `official-not-planned`. Supervisor and administrator get 403 for CIaO.
  - A tap 11 minutes old is refused as `too-old`, and nothing is stored.
  - Without the mock the request gets 503. A non-loopback host never gets the mock.
  - Reconciliation is for administrators only, and an unknown id gets 404.
- **Retention:** an archived site's declaration is deleted with the site and its project in one run.
- **Angular:**
  - The card shows nothing without an enabled site.
  - An arrival is sent explicitly and shown as received only with the reference.
  - Refused and unknown outcomes are shown in words.
  - Offline, the buttons are disabled and reconnecting sends nothing.
  - After a lost answer, **Try again** resends the identical request, and a later `too-old` refusal is explained.
  - The site card explains *review*, records a cleaning declaration and explains an overlap.
- **Browser** (mobile and desktop):
  - The administrator records a covered cleaning declaration and sees CIaO with the test-provider note.
  - The worker sees **Official registration**. It is disabled offline and enabled again once back online.
  - The worker registers an arrival, which is shown as received with a `MOCK-` reference, and **Start work** remains, so internal time is untouched.
  - Axe passes on both pages.
  - The test removes the declaration afterwards.
- **Not shown:** any real provider, the administrator's screen for submissions and CIAW presence, and retention of submissions.

**Results: the administrator's official attendance page, CIAW presence through the mock and retention of settled submissions (BE2), 30 November 2026** — [ADR 0017 amendment](adr/0017-official-attendance-ports.md#amendment-the-administrators-day-ciaw-presence-through-the-mock-and-retention-30-november-2026), migration `0024`. Local only, with synthetic data and the mock provider; nothing was sent to RSZ. `npm run check` passed with exit code 0:

- backend: 551 tests in 44 files;
- Angular: 149 tests;
- workload: 2;
- smoke checks: 14/14;
- backup rehearsal: 18/18 over 30 tables;
- bootstrap checks: 10/10;
- demo rehearsal: passed;
- Playwright: 110.

The checks:

- **Day view** (API tests):
  - For declared construction with a future CIaO start, Harbour Lane resolves to CIAW with the mock enabled, and lists Sam, Robin and Kim as planned.
  - Supervisors and workers get 403, and a malformed date gets 422.
  - An unknown outcome from June is listed as unsettled. Checking it with the mock's lookup leaves it unknown, with one attempt, and nothing is sent again.
- **CIAW presence** (API tests):
  - The administrator's registration for today and for tomorrow is received; yesterday gets 422 `date-not-allowed`.
  - An unplanned site gets 409 `official-not-planned`.
  - The supervisor and the worker get 403.
  - The day lists only the presence registered for it.
- **Retention:**
  - With a one-year period, the nightly run deletes an old received and an old rejected submission with their audit events. It keeps an old unknown one and one on the cutoff day, and the sweep record counts 2 and 2.
  - The policy reads and saves the new period with the others.
- **Angular:**
  - The page offers a presence only to the planned worker without one, sends midday UTC of the chosen day, and shows the receipt.
  - It offers none for a day after tomorrow.
  - Unknown outcomes are listed before prepared ones, and checking one calls the reconcile route without a new submission.
- **Browser** (mobile and desktop):
  - The administrator declares construction, opens the day from the site card and registers one worker's presence, which is shown as received with a `MOCK-` reference.
  - Axe passes.
  - The accessibility gate now includes `/official-attendance` in English, Dutch and French and at 320 CSS pixels.
  - The browser-test server uses a synthetic far-future `CIAO_START_DATE`.
- **Not shown:** any real provider, mapping of national register numbers, and CIAW cancellation.

**Results: the CIaO adapter against synthetic fixtures (BE2), 30 November 2026** — [ADR 0018](adr/0018-ciao-adapter.md). Tested only through an injected `fetch` with invented fixtures (`backend/test/fixtures/ciao/`); no request was made to RSZ's simulation or production services, and the adapter cannot be enabled in a running Worker. The OpenAPI archive was downloaded again from the public page and matched the manifest's SHA-256 values for the zip and the YAML. `npm run check` passed with exit code 0:

- backend: 574 tests in 46 files;
- Angular: 154 tests;
- workload: 2;
- smoke checks: 14/14;
- backup rehearsal: 18/18 over 30 tables;
- bootstrap checks: 10/10;
- demo rehearsal: passed;
- Playwright: 110.

The first full run failed the secret scan on the PEM label text in the key parser; that text was replaced by a generic armour pattern, and the scan passed.

The adapter tests (13 tests):

- **Token request:**
  - It goes to the production token endpoint with `client_credentials`, the JWT-bearer assertion type and the enterprise scope.
  - `jose` verifies the RS256 assertion independently against the public key, with audience the token endpoint, issuer and subject the client id, and a lifetime of at most 60 seconds.
  - A token is reused at 8 minutes and renewed once less than a minute is left.
  - A failed token request registers nothing and sends no registration.
- **Registration:**
  - It is sent once to the simulation base URL with the bearer token, as exactly the contract's fields, with the submission id as `customReference`. It is received with the provider's id.
  - A configured address with a foreign VAT number is sent without coordinates.
  - The two documented `errorCode`s and the problems `badRequest`, `invalidAccessToken` and `tooManyRequests` are each rejected with their code.
  - A timeout, a network error, a 500, a 503, an empty object, a non-JSON body and a created item without an id each stay unknown.
  - A missing restricted context, a national number in the wrong form and a CIAW presence make no request at all.
  - A problem's echoed values are not kept.
- **Lookup:** it finds only the item carrying this submission's custom reference. It reports not found for an empty page, and unavailable for a 500 or a network error.
- **Enabling:**
  - The adapter exists only with the flag, the environment, the client id, the key, the algorithm and a mapping.
  - The Worker passes no mapping, so a fully configured installation still gets none, and the local mock replaces it. No request is made.
- **Through the application:** a timed-out arrival stays unknown, and a replay does not send it again. The administrator's reconciliation then finds it by search and marks it received, with one `registerInBulk` call in total.
- **Not shown:** anything against RSZ, including whether the token endpoint accepts the assertion as built and the real error codes; that is BE3. The restricted mapping does not exist yet.

**Results: reaching the CIaO simulation service without credentials (BE3 preparation), 30 November 2026** — At the project owner's request to try the simulation, with no company credentials available. Two unauthenticated calls were made to `GET https://services-sim.socialsecurity.be/REST/presenceRegistration/v1/refData/channels`, which reads reference data only, from this development container. One was made with curl and two from the local Workers runtime (workerd, through the test pool): without a token, and with the bearer token `not-a-token`. No credential, certificate, company, person or registration was sent, and the production services, including the token endpoint, were not called.

- **Reachable, with a trusted chain:** curl verified the TLS certificate (`ssl_verify_result=0`), and workerd's `fetch` accepted it. This is the local runtime on this machine, not Cloudflare's edge, so the edge's outbound TLS is still unshown.
- **Refusals as documented:** without a token the answer was 401 `application/problem+json` with type `urn:problem-type:belgif:noAccessToken`. With an invalid token it was 401 `urn:problem-type:belgif:invalidAccessToken`. Both have the Belgif fields `type`, `href`, `instance` (a trace id), `status`, `title` and `detail`, as the OpenAPI's `Problem` describes.
- **The adapter reads them correctly:** both answers are kept, with the trace id redacted, as `backend/test/fixtures/ciao/sim-*.json`. A test shows the adapter turns each into a refusal with its code (`noAccessToken`, `invalidAccessToken`) for a registration, and into *unavailable* for a lookup.
- **Not shown:**
  - a token from the production token endpoint;
  - any registration, search or remark;
  - the real error codes;
  - the activity codes.

  These need a registered company's Chaman REST account with the Check In And Out @ Work authorisation, its certificate and key, a declaration of works and simulation test persons. None of these exists in the project, and BE3 stays open.

**Results: restricted official identifiers (BE2), 30 November 2026** — [ADR 0019](adr/0019-official-identifiers.md), migration `0025`. Local only, with synthetic values. The national number used has birth month 13, which no Belgian numbering scheme uses. `npm run check` passed with exit code 0:

- backend: 584 tests in 47 files;
- Angular: 160 tests;
- workload: 2;
- smoke checks: 14/14;
- backup rehearsal: 18/18 over 33 tables;
- bootstrap checks: 10/10;
- demo rehearsal: passed;
- Playwright: 118.

The checks:

- **Sealing** (API tests):
  - A national number typed with dots and a dash is stored as `v1.` ciphertext with its last four digits.
  - The full number appears nowhere in `worker_official_ids` or `audit_events`, nor in the administrator's summary, which also omits the ciphertext.
  - It is audited as `official-id.set` with empty metadata.
- **Refusals:**
  - A wrong check digit gets 422 `check-digits`, and no key gets 503 `official-id-key-missing`. An unknown worker gets 404.
  - Supervisors and workers get 403 to read, set and remove, and nothing is stored.
  - Removal works for administrators.
- **Employer numbers and places:**
  - An enterprise number with dots is stored as digits, and one with a wrong check is refused. A foreign VAT number is stored in capitals.
  - A Belgian address is stored. Post code 0999 and latitude 91 are refused. Supervisors and workers get 403.
- **The adapter's read:**
  - It gives the full context only once the number, the employer number of the engagement in force and the place are all set.
  - A sealed value copied to another worker, and a value read with another key, do not decrypt.
  - A malformed key is refused.
  - The mapping alone enables no provider.
- **Privacy:**
  - The person's export has an `officialIdentifiers` section showing `•••••••8901`, without the ciphertext.
  - Erasure deletes the row.
  - Ended-record retention deletes a former worker's number and an archived site's place with them, in one run.
- **Angular:**
  - The page shows only "Set, ending in 0172".
  - A wrong number is refused before any request. A stored one is cleared from the field.
  - Without a key it says so.
  - The page's checks match the server's.
- **Browser** (mobile and desktop):
  - The administrator opens **Official identifiers** from **Official attendance**. A wrong number is refused, and a right one is saved and cleared from the field.
  - The row shows the last four digits, and the full number is nowhere on the page. Axe passes.
  - The test removes it afterwards.
  - The accessibility gate includes the page in three languages and at 320 CSS pixels.
- **Not shown:** key rotation, entry from the worker's own phone, and any check against the national register.

**Results: the official Checkinatwork route instead of a CIAW adapter (BE2), 30 November 2026** — [ADR 0020](adr/0020-ciaw-signing.md), accepted by the project owner. Nothing is sent to RSZ. The service address, `https://checkinatwork.socialsecurity.be/checkinatwork/`, was read from RSZ's Checkinatwork employer page ([sources](belgium-sources.md)).

`npm run check`:

- **Passed:** backend 650 tests; workload 21; Angular 208; smoke 14/14; backup rehearsal 18/18 over 41 tables; bootstrap 10/10; Node host rehearsal 15/15; demo rehearsal passed.
- **Failed:** one Playwright test of 124, `payroll.spec.ts` on desktop. The payroll mapping's "Version saved" status did not appear within 5 seconds. That test covers another ticket's screen, which this change does not touch.
- **Re-runs:** it then passed alone on both projects, and the whole Playwright suite passed on a second run, 124 of 124. It is recorded as flaky, not fixed.

The checks:

- **Angular:**
  - The pointer opens only `checkinatwork.socialsecurity.be`, in a new context with `noopener`. It says to register before work begins and that Flie sends nothing, and offline it says a connection is needed.
  - On the official attendance page it appears for a CIAW site without an enabled provider, and no presence button is offered there. It does not appear with the mock enabled, or for CIaO.
  - On the site's declaration card it appears for CIAW today and not for CIaO.
- **Browser:** the browser-test server enables the mock, so the existing CIAW presence test still registers through it and no pointer appears, as intended.
- **Not shown:** anything in the Checkinatwork service itself, which needs the company's secured access.

**Results: compliance engine, first slice (BC1), 30 November 2026** — [ADR 0025](adr/0025-compliance-engine.md), proposed. Local only, synthetic data, no new table or migration, nothing sent to any authority.

`npm run check` ran every stage, with these results:

- format, lint (after fixing 12 lint errors in the new tests), type and repository checks passed;
- backend: 702 tests in 57 files in workerd, and 21 on Node.js;
- Angular: 234 tests in 45 files;
- workload: 2;
- first download: 299.84 kB raw, 80.86 kB with Brotli (the card is in the lazily loaded Today chunk, not `main`);
- smoke checks: 14/14;
- backup rehearsal: 18/18 over 43 tables;
- bootstrap checks: 10/10;
- Node host: 15/15;
- demo browser tests: 7.

Playwright then failed 2 tests, both caused by this change. A supervisor's page now has a second `<summary>`, so the shared `summary` selector in the sign-out tests matched two elements. The tests now open the account menu by its label, and a separate `npm run e2e` run passed 126 of 126.

| Check | Actual result |
|---|---|
| Rule catalogue | Domain tests: every validated version names at least one instrument with an https link and a register entry; the unvalidated declaration-of-works version names none; at most one version decides any obligation on a day. |
| Three states | CIAW is required for covered construction (€750,000 and exactly €500,000) before a configured start, CIaO from it, for the company and, for CIaO, for each person on site. At €499,999.99 the result is not applicable. A missing declaration, amount or subcontracting level, or an unset start date, is unknown with the next action that would settle it. A day before a version's validated start is unknown with no version. Cleaning follows €30,000/€5,000/none by subcontracting level from 1 September 2024. |
| Agreement with BE2 | Across activities, amounts, chains, two dates and two start settings, the engine requires exactly the obligation the official attendance resolver picks, and none where it picks none or review. |
| Versions | A synthetic version 2 from 1 January 2027 decides 1 January but not 31 December 2026, which stays with version 1; after a version that ended without a successor the rule is not in force. |
| Regions | A synthetic Flemish rule is unknown for a site without a region and not applicable in Wallonia. |
| Resolver order | A declared construction amount below €500,000 is now *none* without a start date (it was *review*); without a declaration it stays *review*. |
| API and isolation | `GET /compliance` for a mixed project: the declared site requires CIAW and returns the declaration version and amount it read; the undeclared site of the same project stays unknown; the archived site is left out. The supervisor sees only Harbour Lane 12, and nothing before their assignment starts. Workers get 403, anonymous callers 401, an invalid day 422. Query fields other than `date` are ignored. |
| Screen | Angular tests: per-project counts that keep unknowns, unknown before required, rows with the same reason joined, administrator links to the site and the official attendance page, none for supervisors, an unexplained reason shown as such, sources with `noopener`, and Dutch and French text. Browser: the administrator follows the yard's link to its site page, sees the Welfare Act source and no "compliant" wording, and Axe passes; the supervisor does not see the yard. An Axe target-size violation on stacked source links was fixed before the run. |
| Demo | The demo company declares cleaning at the school (required), construction in Gent (unknown: no start date configured) and a small house in Brugge (not applicable). Mechelen has none (unknown). The generator checks all three states and the demo guide browser test checks each site. |

- **Not shown:** kept evaluations as evidence and their states, deadlines, site regions, project value and chain, evaluation per worker, any validated declaration-of-works rule, and the three obligations against a legal adviser's reading.

**Results: kept compliance evaluations (BC1), 30 November 2026** — [ADR 0025 amendment](adr/0025-compliance-engine.md#amendment-kept-evaluations-30-november-2026), migration `0030`. Local only, synthetic data, nothing sent to any authority.

The first `npm run check` stopped at lint on 3 errors in the new code: a redundant union type and two `expect.any` assertions. After fixing them, `npm run check` passed with exit 0:

- backend: 722 tests in workerd, and 21 on Node.js;
- Angular: 239 tests;
- workload: 2;
- first download: 299.95 kB raw, 80.86 kB with Brotli, 0.05 kB under the 300 kB budget;
- smoke checks: 14/14;
- backup rehearsal: 18/18 over 44 tables;
- bootstrap checks: 10/10;
- Node host: 15/15;
- demo browser tests: 8;
- Playwright: 126.

| Check | Actual result |
|---|---|
| Kept from stored facts | A request naming another state and inputs was ignored: the server kept CIAW as required, rule version 1, with the declaration's €750,000 and version. The same request again answered 200 `replayed`; another obligation under the same id was 409 `mutation-reused`. |
| Never rewritten, marked stale | After the declaration was removed, the kept record still read required and construction, marked stale. With the CIaO start date unset it stayed required and stale. Application test: with a synthetic version 2 from 1 January 2027, 15 January evaluates to version 2 and required. 31 December stays version 1. The record kept under version 1 is unchanged and stale. |
| Status | Remarks with reference ` R-2026/17 ` was stored trimmed at version 2. The same mutation id replayed, and with another status it was `mutation-reused`. An old version was `stale-version`. Remarks then confirmed was accepted, confirmed then refused was `status-not-allowed`, and `pending` or a two-line reference were 422. An unknown kept evaluation was `not-required`. |
| Access | Supervisors and workers get 403 on keeping and recording, anonymous callers 401. A supervisor reads only the records of their own site. A future day is 422, an unknown site 404, an unknown obligation or a malformed id 422. |
| Retention | With a one-year official-registration period, the nightly run deleted a record changed one day before the cutoff, with its audit event, and kept one changed on the cutoff day. |
| Screen | Angular tests cover: one keep request per required or unknown obligation, none for not applicable; a lost keep sent again with the same ids; a status with its reference; a reference with markup refused before sending; stale and recorded statuses shown; and no form or button for supervisors. In the browser, the administrator kept the yard's result and saw who kept it and that it takes no status. Axe passes on every administrator, supervisor and worker screen in three languages. |

- **Not shown:** deadlines, a person's own export of what they recorded, and evidence per worker.

**Results: kept evidence in the demo and earlier days on the obligations card (BC1), 1 December 2026** — Local only, synthetic data.

- **Card:** the obligations card moves to earlier days and back, never past today. An Angular test asks for `?date=2026-11-30`, shows it, and asks for today again without a day.
- **Demo data:** the demo generator keeps yesterday's results. The school's CIaO result is recorded as confirmed with `SYNTH-0001`. Gent's CIAW result was kept before its declared amount was corrected, so it shows as stale. The generator checks both, and `npm run demo:snapshot` wrote 3,472 rows in 38 tables. The demo guide browser test goes back one day and checks both records.
- **Bug found by the demo:** an uncommitted edit had removed the day from the wrong insert. The generator's keep answered 500 until both bindings were put right, and the API tests then passed again. The broken version never reached a commit.
- **Snapshot test:** it assumed the snapshot was made on a Monday. Made on a Tuesday, it asked for a Tuesday as last week and got 422. It now takes the Monday of the previous week.
- **Full check:** `npm run check` stopped once at lint, on a missing return type in the generator.
  - After the fix, every stage passed: backend 722 tests in workerd and 21 on Node.js; Angular 240; first download 299.95 kB (80.88 kB with Brotli); smoke 14/14; backup 18/18 over 44 tables; bootstrap 10/10; Node host 15/15; demo browser tests 8.
  - Playwright then had 1 failure out of 126: the desktop vehicles test saw a 409. It passed alone on both projects, and a second `npm run e2e` passed 126 of 126. It looks like a clash between the mobile and desktop runs in the shared test database, not related to this change.

**Results: site regions and project scope (BC1), 2 December 2026** — [ADR 0025 second amendment](adr/0025-compliance-engine.md#amendment-site-region-and-project-scope-2-december-2026), accepted, migration `0031`. Local only, synthetic data, no new rule, nothing sent to any authority.

`npm run check` passed with exit 0 on the first run:

- backend: 740 tests in workerd, and 21 on Node.js;
- Angular: 255 tests;
- workload: 2;
- first download: 299.95 kB raw, 80.91 kB with Brotli, unchanged;
- smoke checks: 14/14;
- backup rehearsal: 18/18 over 44 tables;
- bootstrap checks: 10/10;
- Node host: 15/15;
- demo browser tests: 9;
- Playwright: 126.

| Check | Actual result |
|---|---|
| Recording | A site's region is null by default. An administrator set and cleared it, and a new site took one on creation. `Flanders`, `belgium`, `''` and `3` were 422 `unknown-region`. A project's value arrived as €1,250,000.50 and was stored as 125,000,050 cents. A field left out kept its value, and null cleared one. -1, over €10 billion, a string and 10.005 were 422 (`range`, `cents`). A role `client` was `unknown-role`, and levels 3 or 1.5 were `range`. An old version was 409, and the project was unchanged after each refusal. |
| Isolation | Supervisors and workers got 403 on changing a region or a project and on listing projects. A supervisor read the region of their own site, and another site's identifier answered 404. Their overview held only their site and none of another site's region. A worker's own day did not contain the region, and the overview refused them. |
| Inputs and stale | The overview named the region, project, value, role and levels. A record kept with them became stale when the levels changed, fresh again when they were set back, and stale after the region changed. The supervisor saw that same record unchanged and stale. Application tests showed that a synthetic Flemish rule is unknown (`region-unknown`, next action "record the region") until a region is set. It is not applicable in Wallonia and required in Flanders. Domain tests showed that each new fact alone makes a record stale. A record kept before migration 0031 is not stale for facts it never read, and the current catalogue evaluates the same with or without the project facts. |
| Screen | Angular tests covered the region card (save, clear, refusal), the project form (euro with a decimal comma read to cents, three decimals refused before sending and tied to the field, clearing, a stale version), the facts line per site, the link to record a region, and the wording of what changed on a stale record. Axe passes on every screen in three languages. |
| Demo | The generator recorded 5 regions and 3 project scopes before keeping evidence and checked that both recorded and unrecorded facts appear. `npm run demo:snapshot` wrote 3,550 rows in 38 tables. The demo guide's browser test checks the facts on the card, a project's contract and chain, and the yard without a region. |
| Bundle | A separate project page added about 110 bytes of routes to the first download and went 64 bytes over the budget. Moving two constants out of the shared models was not enough. The form now sits in each project's row on the lazily loaded Sites page instead, and the first download stays at 299.95 kB. |

- **Not shown:** any regional or declaration-of-works rule, the chain's parties (BC2), deadlines and evaluation per worker.

**Results: company choices for compliance records (BC1), 2 December 2026** — [ADR 0025 company choices](adr/0025-compliance-engine.md#amendment-company-choices-2-december-2026), migration `0032`. Local only, synthetic data.

`npm run check` passed with exit 0 on the first run:

- backend: 752 tests in workerd, and 21 on Node.js;
- Angular: 259 tests;
- workload: 2;
- first download: 299.95 kB raw, 80.85 kB with Brotli, unchanged;
- smoke checks: 14/14;
- backup rehearsal: 18/18, now over 45 tables;
- bootstrap checks: 10/10;
- Node host: 15/15;
- demo browser tests: 10;
- Playwright: 126.

| Check | Actual result |
|---|---|
| Policy | Off by default (both false, version 0). Saving with version 0 gave version 1. The same version again was 409, and the stored choice stayed. Missing or non-boolean choices and a negative version were 422. Supervisors and workers got 403 on reading and saving, and anonymous callers 401. |
| Contract value | The administrator saw 90,000,000 cents. By default the supervisor's overview had `contractValueShown: false` and no contract value in today's or the kept inputs, and the value appeared nowhere in the response. After the value changed, the supervisor still saw the kept record stale. With the choice on, the supervisor saw today's value and the kept one. The demo browser test shows Tom Wouters "contractwaarde niet zichtbaar voor ploegleiders" at Gent, and the amount appears nowhere on his card. |
| Export | By default the administrator's export had no `complianceEvidence` section. With the choice on, it listed the one record they kept and confirmed, with its reference and the time it was kept. Another person's export had an empty section. |
| Screen | Angular tests cover both switches off at first, a save with the version read, and a 409 that reloads what is stored. The card says the value is not shown, not that it is not recorded. Axe passes on Settings in three languages. |

**Results: duties per person on site (BC1), 2 December 2026** — [ADR 0025 fourth amendment](adr/0025-compliance-engine.md#amendment-duties-per-person-on-site-2-december-2026), accepted. Local only, synthetic data, no migration, nothing stored or sent to any authority.

`npm run check` passed with exit 0 on the first run, in 13 minutes 12 seconds:

- backend: 767 tests in workerd, and 21 on Node.js;
- Angular: 265 tests;
- workload: 2;
- first download: 299.98 kB raw, 80.86 kB with Brotli (an `@let` template block had raised it to 300.36 kB and was replaced by a computed signal);
- smoke checks: 14/14;
- backup rehearsal: 18/18 over 45 tables;
- bootstrap checks: 10/10;
- Node host: 15/15;
- demo browser tests: 10;
- Playwright: 128.

| Check | Actual result |
|---|---|
| Administrator | With CIaO from 1 June 2026 and a €750,000 construction declaration, the overview of 1 December 2026 listed the supervisor first, then the worker without a login and the worker, each with CIaO arrival and departure required and the declaration of works unknown. The undeclared yard's person was unknown (`activity-unknown`). Nobody was listed before the assignments started, nor an inactive worker or one whose engagement had ended. |
| Supervisor | Saw only their own site and its three people; the yard's worker's id and name appeared nowhere in the response. |
| Worker | `GET /me/compliance` listed only their own site with their own duty, and no other person's id or name, declaration reference or amount. A query naming another day, worker or site returned the same answer. A member without a worker got no sites; no session got 401. The overview stayed 403. |
| Parties | A validated rule that gives a party no duty is not applicable to it whatever the facts: CIAW at an undeclared site is unknown for the company and not applicable to the person; the declaration of works, unvalidated, stays unknown for both. |
| Screens | Angular tests cover the people list with an unknown kept visible, an empty site, the worker's card per site, "nothing asked" wording, no stale copy offline, and Dutch and French. The browser test checks Robin sees only his own duties and no other name, the administrator sees all three people at Harbour Lane, and axe passes on both. |

## EV-e4020727-48dc-4cb4-938e-42cc3b842c82

**Cost and capacity**

**Gate** — A3 and REL1 capacity

**Required evidence** — Local and staging measurements of Worker requests, D1 rows read and written, database growth, bundle sizes and edge CPU against the published free allowances, for a stated workload. See the [cost acceptance model](implementation-plan.md#cost-acceptance-model) and the [cost workload](deployment.md#cost-workload).

**Owner** — Engineering, then the operator for staging

**Results: A3 local workload, 29 November 2026** — Run with `npm run workload` on Linux, Node 22.23.5, local D1 in workerd, with no Cloudflare account. The workload has 25 workers and 52 weeks of seeded history (26,000 time events).

| Day | Worker requests | D1 queries | Rows read | Rows written | Share of free requests / reads / writes |
|---|---:|---:|---:|---:|---|
| Mon 30 Nov (sign-in) | 657 | 3,709 | 72,571 | 850 | 0.66 % / 1.45 % / 0.85 % |
| Tue 1 Dec | 632 | 3,634 | 72,812 | 700 | 0.63 % / 1.46 % / 0.70 % |
| Wed 2 Dec | 632 | 3,634 | 73,053 | 700 | 0.63 % / 1.46 % / 0.70 % |
| Thu 3 Dec | 632 | 3,634 | 74,194 | 700 | 0.63 % / 1.48 % / 0.70 % |
| Fri 4 Dec (hand-in) | 657 | 3,859 | 78,134 | 850 | 0.66 % / 1.56 % / 0.85 % |
| Mon 7 Dec (approval, export) | 55 | 3,086 | 35,237 | 125 | 0.06 % / 0.70 % / 0.13 % |

| Route | Requests in the week | Rows read per request (mean / max) | Rows written per request (mean / max) |
|---|---:|---:|---:|
| GET /me/time | 1,006 | 233 / 247 | 0 / 0 |
| POST /me/time-events | 500 | 237 / 248 | 7 / 7 |
| GET /timesheets | 30 | 1,294 / 1,449 | 0 / 0 |
| GET /me/day | 506 | 13 / 13 | 0 / 0 |
| GET /company | 506 | 3 / 3 | 0 / 0 |
| GET /site-labels | 125 | 12 / 12 | 0 / 0 |
| POST /timesheets/approve | 25 | 54 / 54 | 5 / 5 |
| POST /me/timesheets/submit | 25 | 52 / 52 | 6 / 6 |
| GET /session | 506 | 2 / 2 | 0 / 0 |
| GET /timesheets/entries | 10 | 64 / 80 | 0 / 0 |
| GET /timesheets/export | 1 | 28 / 28 | 0 / 0 |
| POST sign-in (development route) | 25 | 1 / 1 | 6 / 6 |

- **History does not drive cost.** With 4 weeks of history instead of 52, `GET /me/time` read 186 rows on average instead of 233, and the weekly list was unchanged. Reads are bounded by the 40-day lookback, not by the size of the history.
- **Storage.** The database grew from 221,184 bytes (demo seed) to 10,031,104 bytes with the year of history, about 9.8 MB per year for 25 workers, or about 377 bytes per time event including indexes. The measured week added 401,408 bytes, including sessions, audit events and timesheets. At this rate, the 500 MB per-database limit is decades away for this crew size. These are local SQLite page sizes; remote D1 may report differently.
- **Bundles.** The initial Angular bundle is 300.11 kB raw, 80.69 kB estimated transfer: `main` 290.34 kB, of which about 17 kB is the eager English message catalogue, and styles 9.78 kB. The largest lazy chunks are the site page (29.83 kB, including the QR encoder), Today (21.54 kB) and the French and Dutch catalogues (14.85 and 13.69 kB). The Worker bundle is 166.98 KiB, 34.69 KiB gzip.
- **Message split (U1), 29 November 2026.** Splitting the messages into a core catalogue and a page catalogue per language moved the initial bundle from 303.72 kB to 296.33 kB raw, and from 81.60 kB to 79.57 kB estimated transfer. The page catalogues load before the signed-in shell opens: 8.26 kB for English, 8.87 kB for Dutch and 9.65 kB for French. The warning budget is back at 300 kB. `npm run check` passed with 342 backend tests, 77 Angular tests (including the completeness of every core and page catalogue in all three languages), the cost workload, 58 Playwright tests and 14 of 14 smoke checks. The existing browser test that opens the app offline still passed, so the service worker serves the page catalogue from its cache.
- **Service worker without its Angular module, 30 November 2026.** The initial total had reached 300.00 kB (`main` 289.07 kB). Nothing used `SwUpdate`, so the app now registers `ngsw-worker.js` with `navigator.serviceWorker.register` once the page has loaded, and `@angular/service-worker` is no longer in the first download: 294.12 kB raw and 79.49 kB with Brotli (80.89 kB estimated transfer before). The build still emits `ngsw-worker.js` and `ngsw.json`. What is left is almost all framework: in `main`, Angular core about 154 kB, the router 101 kB, common (mostly the HTTP client) 33 kB, rxjs 24 kB and Flie's own code about 18 kB. `npm run check:bundle` reads the built `index.html`, measures the files it loads before the first screen, and fails above 300 kB raw or 90 kB with Brotli; it was checked to fail with a lower limit. The browser tests that wait for `navigator.serviceWorker.ready` and reload offline exercise the new registration, and passed: `npm run check` exited 0 with 547 backend tests, 151 Angular tests (3 new for the registration), both workloads, the first-download check, 14/14 smoke checks, 18/18 backup rehearsal checks, 10/10 bootstrap checks, the demo rehearsal and 108 Playwright tests.
- **A new version is offered, 30 November 2026.** After a demo deploy, a phone kept showing the previous version: the worker serves the version it holds and downloads the new one in the background, and nothing told the person. The app now listens for the worker's `VERSION_READY` message and shows **A new version of Flie is ready** with **Reload**; actions waiting to be sent are stored on the device, so a reload loses none. Checked locally in Chromium: page on `main-BBYMIJXB.js`, a rebuilt version served, the bar appeared after the next reload, and **Reload** switched the page to `main-STPQJDW2.js`. `npm run check` exited 0 with 575 backend tests, 156 Angular tests (1 new for the message), the first-download check at 295.03 kB, 14/14 smoke checks, 18/18 backup rehearsal checks, 10/10 bootstrap checks, the demo rehearsal and 110 Playwright tests. Not proven: Safari on a physical iPhone.
- **Request rate.** Each worker makes about 25 Worker requests per workday in this model, so a crew uses well under 1 % of the 100,000 daily requests. The planning figure of ten requests per action in the cost acceptance model was conservative. Static assets are not Worker requests.

**Results: REL1 capacity gate, local, 30 November 2026** — Run with `npm run workload` (`backend/test/workload/capacity.workload.ts`) on Linux, Node 22.23.5, local D1 in workerd, with no Cloudflare account. The crew is 100 synthetic workers on one site, with 13 weeks of finished shifts and 52 approved weeks each. The burst has every worker open Today and start within the same minute. In the outage backlog, each phone sends four queued actions on reconnect (break, resume and stop from the day before, then a start), and half the phones repeat their first two because the answers were lost. The supervisor and the administrator then each open the dashboard and the weekly review. Finally, the administrator exports each of the last 52 weeks.

| Scenario | Requests | Refused | Rows read (total / max per request) | Rows written | D1 calls (max per request) |
|---|---:|---:|---:|---:|---:|
| Burst: open Today | 100 | 0 | 11,599 / 116 | 0 | 5 |
| Burst: start | 100 | 0 | 12,198 / 122 | 800 | 11 |
| Backlog: send (400 actions, 100 replays) | 500 | 0 | 48,992 / 126 | 3,200 | 11 |
| Dashboard (100 workers) | 2 | 0 | 2,161 / 1,238 | 0 | 11 |
| Weekly review (100 workers) | 2 | 0 | 3,587 / 1,966 | 0 | 17 |
| Export: one week, 52 times | 52 | 0 | 5,407 / 104 | 0 | 3 |

All scenarios together, counted as one day, are 756 requests (0.76 % of the free daily requests), 83,944 rows read (1.68 %) and 4,000 rows written (4.00 %). No request was refused, every replay returned the original outcome, and no request came near the 5,000-row guard.

- **Found and fixed: D1 calls grew with the crew.** The first run passed the row guard, but the dashboard made 315 D1 calls and the weekly review 422, because both read each worker's time separately. Cloudflare limits the D1 queries one Worker invocation may make, with a much lower limit on the free plan, so a large crew's dashboard would have been refused in production even though the local test passed.
  - Both now read the whole crew's events, adjustments and site links for the interval in one query each: 11 and 17 calls, whatever the crew size.
  - Migration 0013 adds an index on event time, one on adjustment time, and a partial index on starts without a site, so the dashboard reads only those starts and not the whole week. The dashboard's largest read fell from 3,335 to 1,238 rows, and the weekly review's from 2,274 to 1,966.
  - The two extra indexes cost one more row written per time event: a start now writes 8 rows instead of 7.
  - The site-link lookup used to stop silently after 90 events. It now splits the IDs into one batch, tested with 130 events.
  - The workload now fails if any request makes 50 or more D1 calls.
- **Where the limits are.** The weekly review reads about 20 rows per worker for the week and the margin days, so it reaches the 5,000-row guard at about 250 workers on one review, and the dashboard at about 400. A crew that size should review by site. Today and time actions read about 120 rows each, set by the 40-day lookback, not by the crew size.
- **Checks.** `npm run check`: pass, with 378 backend tests (3 new for the whole-crew reads), 90 Angular tests, both workloads, 14 of 14 smoke checks, 17 of 17 rehearsal checks and 80 Playwright tests.
- **Slowest requests.** Measured by rows and calls, the slowest are the weekly review and the dashboard above. Local wall-clock time in workerd says nothing about the edge, so latency and CPU stay unmeasured until staging.

**CI for the capacity gate** — Run 37 at `5a6e2e1` (https://github.com/wvsever/Flie/actions/runs/46346110286): **success**.

**Results: nightly sweeps with every period set, local, 30 November 2026** — The capacity workload now also seeds, from about two years back:

- 6,000 shifts, one per worker on each of 60 days, each with its audit event;
- 300 accepted work orders, 50 of them with a photo object;
- 5,000 sign-ins;
- 2,000 events about the crew's worker records, which are still kept.

All four periods are set to one year, and the nightly run repeats until every sweep is done.

| Nightly run | Runs | Rows read (total / max per run) | Rows written | D1 calls (max per run) |
|---|---:|---:|---:|---:|
| First version | 35 | 212,130 / 10,849 | 24,435 | 77 |
| After the fixes | 92 | 248,513 / 4,684 | 24,912 | 19 |

- **Drain time:** after the fixes, the time-record backlog took 26 nights, as before. The rest took 65 more, the shifts being the slowest at 100 a night. Afterwards no old shift, old accepted work order or old sign-in was left, and the 2,000 events about kept worker records were all there.
- **What the first version did wrong:**
  - The extra sweeps ran on the same nights as the time sweep.
  - Their larger limits each read about five rows per row deleted.
  - The photo sweep, already in place, made one D1 call per expired photo: 50 old photos cost 50 calls.

**Results: edge CPU on the hosted demo, recorded 3 December 2026** — Read by the operator from the Cloudflare dashboard's metrics for the hosted demo Worker (`flie-demo`, deployed from `main`), over the 7 days before the reading, with demo traffic from reviewers and the daily demo refresh; no staging account and no stated workload. CPU time per invocation: median 2.1 ms, 99th percentile 14.2 ms, peak 24.5 ms, the peak during the nightly demo reset. The free plan limits CPU time per invocation to 10 ms; the median and 99th percentile are under it, the peak is above it, and whether any invocation was refused for CPU was not recorded. This is an observation of a demo, not the A3 or REL1 staging measurement.

**Not yet evidenced** — Edge CPU time per route and under the stated workload (the demo's aggregate figures above are not that), latency and cold starts, remote D1 row counting and the per-invocation query limit on a real account, the burst and backlog against staging, and photo storage and R2 operations in staging. The staged procedure is in [cost workload](deployment.md#cost-workload).

## EV-74de2b71-e0ab-4230-8881-bd8419bac84b

**Public demo installation**

**Gate** — None; a demo is outside the pilot gates ([ADR 0016](adr/0016-public-demo-mode.md)).

**Required evidence** — API tests for the flag values, the provider override, the refused features and the nightly reset; screen tests for the banner and the demo sign-in; the full check; a deployed demo answering health and a JSON 404.

**Results, 30 November 2026** — `backend/test/worker/demo-api.test.ts` covers demo sign-in on a non-loopback host, a worker kept to their own records, a refused deactivated member, four wrong flag values, a configured provider turning the mode off, a cross-site sign-in, refused invitations and photo uploads, invitations still working outside demo mode, and the reset restoring the seed, deleting every object and ending sessions while a non-demo installation is never reset. It also runs a demo without a photo bucket (sign-in, nightly reset) and checks that an installation without a bucket refuses uploads with 503 `no-photo-storage` and stores nothing. The app's specs cover the banner and the **Try Flie** section. `npm run check` passed locally: backend 476 tests, frontend 110, workloads 2, smoke 14/14, backup rehearsal 17/17, bootstrap rehearsal 10/10 and 100 browser tests. After merging main with its rate limits it passed again: backend 484, frontend 124, browser 102. In one run the smoke test failed to load the seed with a local `SQLITE_BUSY` lock and passed when run again with the steps after it. First deployment attempt, from a hosted agent session into a free Cloudflare account with no payment method: D1 database `flie-demo` created in Western Europe, all 17 migrations applied remotely, and the seed loaded (63 rows written, 26 tables). `wrangler deploy` then failed with 401 on the static asset upload because the session's proxy replaced Wrangler's upload token with the stored API token, so the Worker was not published. The deploy workflow gained a `demo` target for a run from GitHub Actions instead. The **Deploy** workflow then deployed the demo from `main` with the target `demo` (run 46416247418: migrations, seed, deploy and health all passed), still with no payment method on the account. A browser check against the live `workers.dev` address on an emulated phone found: health `ok`, `/api/v1/auth/methods` reporting `demo: true` and no provider, `X-Robots-Tag: noindex, nofollow` and the Content-Security-Policy on the page, a JSON 404 for an unknown API path, the banner and **Try Flie** with the three active synthetic members, the worker starting work at their assigned site and refused the member list (403), and the administrator refused an invitation (403 `demo-disabled`). Not yet observed live: a nightly reset. The realistic demo company was then built locally (`npm run demo:data -- --reset`, 25 seconds), exported with `npm run demo:export` (3,566 rows in 19 tables; photos, sessions and the invitation left out) and loaded first into a fresh local database over the seed, with no foreign-key violations, then into the live demo, which reported 17,497 rows written. On the live address the administrator's overview showed nine people working, one start without a site, seven weeks to approve and two work orders to accept, and a worker saw her site and today's break. The **Refresh demo data** workflow, started by hand from `main` (run 46429147529), applied the pending migrations to the live database, rebuilt the company and loaded it; afterwards the demo reported health `ok` and 11 members to sign in as. Its first scheduled run is due the next morning. Demo photos in Workers KV, tested locally: API tests serve a stored demo photo from KV alone to the worker, supervisor and administrator, keep refusing uploads with only the demo image in the namespace, and answer 404 when a record's image is missing (backend suite 550 tests). `npm run demo:export -- --photos` wrote the ten generated images (about 4.8 MB) with their records renamed to SHA-256 keys, and a second build produced the same ten keys. Deployed the same day: after the token gained Workers KV Storage edit, a free KV namespace was created, the ten images (about 4.8 MB) were uploaded to it, and the **Deploy** workflow with `KV_NAMESPACE_ID` set (run 46449317879) loaded the company with its photo records. On the live address, a work order listed its two photos, one downloaded as a 425 KB PNG served from KV, both thumbnails rendered on the site page after **Foto’s tonen**, and an upload was refused with 403. After the nightly reset, whose snapshot has no photos, they return with the morning refresh. The morning run's automatic deploy, started by hand: with CI still unreported on `main`'s newest commit it skipped the deploy and refreshed the data (run 46461343644); after the change to take the newest commit whose CI passed, it found CI cancelled or missing on the five newest commits, chose `e73d161`, deployed it, passed the health check and reloaded photos and data (run 46463624928).

**Owner** — Operator

**Results: the demo company snapshot, 30 November 2026** — Local only, no account. `npm run demo:snapshot` built the company through the app and wrote 3,500 rows in 24 tables as 25 statements (815 KB, 155 KB compressed), after merging main's T4 late-stop correction into the demo. `backend/test/worker/demo-snapshot.test.ts`, 7 tests: shifting by whole weeks never lands after today; the Brussels rule matches the time-zone database six times a day from 2026 to 2030; a reset in the reference week shows weeks to approve and two work orders to accept, and a waiting week approves with its stored revision; a reset 31 weeks later, in summer time, keeps every local start time unchanged, with plan dates, audit `occurredAt` values and week identifiers moved consistently and no lookup table left behind; two resets give identical tables; the nightly run in demo mode loads it. One reset is 29 statements in one batch writing 20,700 rows, indexes included, of the free 100,000 a day. Building the statements took 1.5 to 2.1 ms on a cold start and about 0.6 ms warm in Node; edge CPU is not measured. `node scripts/demo-hosted-sql.ts` output loaded into a local database over the old seed with `wrangler d1 execute --file`, including two reasons that contain semicolons. That loader was dropped when this work was merged with the morning refresh, whose fresh build is loaded the same way. The Worker bundle with the snapshot is 1,098.73 KiB, 208.05 KiB compressed. Not verified: the remote load and a nightly reset on Cloudflare.

**Results: demo guide walk, 30 November 2026** — `npm run e2e:demo`: 6 of 6 Chromium tests passed in 29 s after a 23.8 s build, checking every person the guide names, Dries Aerts's site, plan revision 2 and work order on a phone, Wim Hermans's start without a site, the reopened week's history and approval for Tom Wouters, the gutter order's accept and send-back with photos, Jan Renard's site scope, and next week's plan, people and a CSV for Kevin Vermeulen. Writing it found two things the guide promised wrongly: the sign-in page orders people alphabetically, not as the generator prints them, and an approved week's history cannot be opened in the app (it shows only while a week is open for correction). The guide now names people, and the demo's reopened week, corrected with a missing break and a late stop moved in one correction, waits for approval again. `npm run demo:data -- --crew 25` built 25 more employees, 370 planned shifts and 190 approved weeks in 99 s, mostly waiting out the change rate limit. `npm run check` passed after merging main: backend 509 tests, workloads 2, smoke 14/14, backup rehearsal 18/18, bootstrap rehearsal 10/10, demo guide 6, browser 106.

## EV-c6322b48-19aa-4e89-ad15-395f5e37f8f7

**Authenticated shared demo**

**Gate** — DEMO-AUTH6: cut over the hosted demo only after these pass ([DEMO-AUTH](implementation-plan.md#ticket-demo-auth), [ADR 0016 amendment](adr/0016-public-demo-mode.md#amendment-authenticated-shared-demo-approved-30-november-2026)).

**Required evidence** — Unit, Worker API, Angular and browser tests for every role and persona, unauthenticated, forged, deactivated and stale requests, cross-tab, offline, logout and reset, invalid providers and provider mix-up, local and production regressions; real Google, Microsoft personal and Microsoft work/school sign-in in staging; free-tier workload; privacy notice.

**Owner** — Operator

**Results: local implementation, 30 November 2026** — Local only; no provider registered, nothing deployed. `backend/test/worker/demo-auth-api.test.ts` (22 tests) covers the methods answer, no one-click members even on loopback, the development reviewer refused off loopback or without the flag, persona routes absent elsewhere, an invitation-carrying sign-in refused, no business actor before a choice (401), only active members listed and only to a reviewer, nothing written to the company audit log and only an identity hash stored, the role read from D1 despite a forged `role`, switching without signing in again, deactivated, unknown and malformed choices, a stale choice refused with 409 `persona-changed`, a cross-site choice refused, a persona deactivated after selection dropping to no actor, changes naming an earlier or no persona version refused and the current one accepted, reads naming an earlier version refused, two reviewers keeping their own personas, sign-out, the eight-hour expiry, the nightly reset ending sessions and forgetting reviewers, and invitations refused as the administrator persona. `oidc-flow.test.ts` adds 6 reviewer tests against a synthetic provider: any valid identity becomes a reviewer and never a member, a returning identity is recognised, the same subject at two providers stays apart, a callback answered by another provider (mix-up), a wrong audience and a wrong issuer are refused, and an attempt with an invitation is refused. `demo-api.test.ts` adds that the authenticated flag outside the demo entry offers no sign-in, honours no session and never resets data. Frontend: `persona.spec.ts` (7, after the compact role tabs), new cases in `session.service.spec.ts` (5) and `sign-in.spec.ts` (2). A Chromium walk on `npm run demo:reviewer` at 390 px signed in as a local development reviewer, chose a worker, switched to the administrator from the banner, switched a second tab to a supervisor, saw the first tab's change refused with 409 and signed out to `{"user":null}`. Full `npm run check`: exit 0; backend 615 tests, frontend 175 after the compact persona page, workload 2, smoke 14/14, backup rehearsal 18/18, bootstrap 10/10, demo guide browser tests 6/6, browser tests 118/118; first download 299.58 kB of 300 kB after moving the persona page's messages to the page catalogue. After merging main (E2, E3 and the Node.js host), the full check passed again: backend 681 tests in workerd and 21 on Node.js, frontend 225, workload 2, smoke 14/14, backup rehearsal 18/18, bootstrap 10/10, Node host rehearsal 15/15, demo guide 6/6, browser tests 124/124; first download 299.84 kB of 300 kB after shortening the demo's core messages, so the budget has almost no room left. **Superseded below:** the multi-tenant issuer, the browser test and a draft privacy notice followed.

**Results: hosted demo with real providers, 2 December 2026** — The operator's hosted demo (Cloudflare Worker, `DEMO_MODE=authenticated-demo`, deployed from `main` by **Deploy**), observed with `wrangler tail` and the Worker's operator log; no host names, client ids or reviewer identifiers are recorded here.

- **Google** (OAuth client of type *Web application*, `openid` scope only): signed in, listed the invented people and selected an employee. The first attempts failed with *Sign-in could not be verified*. Two causes: the Worker secret first held no usable secret for the `google` id, then was not valid JSON (sign-in turned off, now logged as `sign-in providers not configured` with `problem: secrets-not-json`); and with a correct secret Google still answered `invalid_client` *The OAuth client was not found*, because `oauth4webapi` form-encodes the client id in the Basic header (`-` as `%2D`, `.` as `%2E`) and Google does not decode it. A request of the same shape sent with `curl` reproduced it. Fixed by sending the client id and secret in the body to providers that advertise `client_secret_post` (`backend/test/worker/oidc-client-auth.test.ts`); the next attempt succeeded.
- **Microsoft, personal account** (Entra app for *any Entra ID tenant + personal Microsoft accounts*, issuer `https://login.microsoftonline.com/common/v2.0` with `tenantIssuer`): signed in on the first attempt, selected a supervisor, then switched to an administrator without signing in again.
- **Code by email** (Auth0 Free, EU region, *Regular Web Application* with *Client Secret (Post)*, only the Passwordless email connection enabled, Identifier First): signed in on the first attempt once the password database was switched off for the application, selected an employee, then switched to a supervisor. Auth0 first asked for a password while its *Username-Password-Authentication* connection was enabled for the application; no Flie change was needed. Flie receives no email address ([ADR 0016 amendment](adr/0016-public-demo-mode.md#amendment-email-code-sign-in-for-the-demo-accepted-2-december-2026)). The code arrived in a Gmail inbox, not in spam, from Auth0's built-in sender on the free plan, which is not for production and is rate-limited; a company's own mail service and other inboxes are untested.
- **Each sign-in** produced a distinct pseudonymous reviewer, and the post-deploy health check (`scripts/verify-health.ts --demo reviewer`) passed against the deployed demo. Operator log lines added the same day (`sign-in providers not configured`, `sign-in provider secrets do not match`, `sign-in callback refused`, `oidc sign-in failed`) named every failure without secrets, codes or tokens.
- **Checks:** format, lint, type checks, repository checks, backend 755 and 21 tests, the Angular suite, build, bundle (299.98 of 300.00 kB), the demo guide browser tests (10) and the main browser suite (126) passed on the email-code change. `npm run smoke` failed in this container before the HTTP checks, with the local server closing the connection (`other side closed`), on `main` without these changes as well; it passed in the same container earlier the same day. The cause was found and fixed the same day; see [local smoke reliability](#ev-41b8f7cb-dff3-413e-a2d6-f4b6822d9aa8).
- **Not yet proven:** a work or school Microsoft account from another organisation; the reviewer privacy notice with the operator's identity, published and linked from the three providers; a free-tier workload measured on the hosted demo.

**Results: work or school Microsoft account, 6 December 2026** — The operator reported that a Microsoft work or school account signed in on the hosted demo and the sign-in completed. Recorded from the operator's statement; no organisation, account or address is recorded here. It shows that one organisation's consent settings allowed the demo app; another organisation may still refuse, which the sign-in page's hint covers ([D-9ba4e45b-8fba-48c1-b259-b890187c1eac](decisions-details.md#d-9ba4e45b-8fba-48c1-b259-b890187c1eac)). Still not recorded (a refused sign-in is no longer required, D-9ba4e45b): the reviewer privacy notice with the operator's identity published and linked from the providers (the operator confirmed on 6 December 2026 that it is not yet published), and a free-tier hosted workload measurement.

## EV-375f15d6-baf4-49d1-8a2b-e7484855f9b4

**Portable Node.js host**

**Gate** — REL2 ([ADR 0022](adr/0022-node-host.md), [Node.js host](node-host.md))

**Required evidence** — The same domain and HTTP conformance tests passing on Cloudflare (workerd, D1, R2) and on Node.js with SQLite and private S3-compatible storage; an import from Cloudflare with object integrity verified; measured operating requirements with the machine stated; and, later, a server install, a hosted bucket and a restore on the Node.js host.

**Owner** — Engineering, then the operator for a server install

**Results: first slice, 30 November 2026** — Local only, synthetic data, no account, no hosted S3 provider.

- **Conformance:** `backend/test/conformance/suite.ts`, 8 tests covering health and problem JSON, the app fallback, sign-in and the session cookie, cross-site refusal, role checks, time recording with a replay and a refused changed replay, weekly approval bound to a revision and the CSV, a work-order photo stored, read back byte for byte and replayed, the personal data export, the retention policy version and a maintenance run. 8/8 pass in workerd with local D1 and R2 (`test/worker/conformance.test.ts`), and 8/8 over real HTTP on the Node.js host with SQLite and the in-process S3 test server (`test/node/conformance.test.ts`), with no request refused by the bucket for its signature or checksum.
- **Node-specific tests:** 13 more in `test/node/host.test.ts`: D1 result shapes, boolean and `undefined` binding, batch rollback with SQLite's constraint message, deferred foreign keys in a batch, the app's `_headers` security headers, refused traversal and dotfile paths, a photo whose stored bytes were changed answered with 500 and never served, paged listing, a refused wrong secret that does not appear in the error, AWS's published Signature Version 4 example reproduced by the test server, a refused start with an unapplied migration, a refused development sign-in on a non-loopback address, and a client's `cf-connecting-ip` header replaced by the connection's address.
- **Import rehearsal:** `npm run rehearse:node-host` passed 15/15 checks: a real `wrangler d1 export` of a local installation and its 3 R2 photos imported into SQLite and the test bucket; 30 tables and 53 rows identical to the D1 side, including the migration log; no pending migrations; each object's SHA-256 matching the database; an import with one changed backed-up object refused with exit code 1 and the object named; an import over an existing database refused; the app served with its CSP; sign-in, the weekly review of a 25-worker measurement crew and all 3 photos served with their original bytes; one maintenance run. Timings: Cloudflare installation and backup 25.3 s, import 0.19 s, verification 3.6 s.
- **Measured operating requirements:** Linux container, Intel Xeon at 2.10 GHz, 4 logical CPUs, 16 GiB RAM, Node 22.23.5, loopback HTTP, sequential requests. Data: the imported installation plus 25 workers with 52 weeks of weekday clock-ins (13,000 time events). Start-up to listening 67 ms (87 and 115 ms in earlier runs); resident memory 53.2 MiB idle and 101.8 MiB after 1,100 requests (peak 101.8 MiB); SQLite file 6,500,352 bytes; host bundle 372,872 bytes. Latency p50 / p95 in ms: health 1.0 / 2.6 (300 requests), weekly review 4.0 / 8.8 (200), dashboard 2.0 / 5.4 (200), photo 2.6 / 6.0 (200), app page 0.9 / 1.9 (200).
- **Second run, inside `npm run check`:** start-up 67 ms; 53.2 MiB idle, 99.7 MiB after 1,100 requests; SQLite file 6,533,120 bytes; p50 / p95 in ms: health 1.0 / 1.9, weekly review 3.3 / 5.8, dashboard 1.9 / 3.7, photo 2.9 / 5.5, app page 0.8 / 2.7.
- **Full check:** `npm run check` passed: format, lint, type checks (now including `tsconfig.node-host.json`), repository checks, backend 569 tests in workerd and 21 on Node.js, Angular 154, workloads 2, build, bundle 294.16 kB, smoke 14/14, backup rehearsal 18/18, bootstrap rehearsal 10/10, Node.js host rehearsal 15/15, demo guide 6 and browser 110.
- **Found by the measurement and fixed:** the first run ended at 583.8 MiB resident, with the weekly review at 14.6 / 33.3 ms. A loop of 1,000 weekly reviews took the process past 1.9 GiB while the JavaScript heap stayed under 70 MiB. The cause was the shared date code building a new `Intl.DateTimeFormat` on every call; their native memory is freed late. Reusing one formatter per time zone brought the same loop to a flat 139 MiB and gave the figures above. The Worker uses the same code, so it allocates less too; that was not measured in workerd.
- **Not proven:** a hosted S3 provider (only the test server, path-style), a container or server install, TLS behind a reverse proxy, OIDC sign-in on Node.js, backup and restore of the SQLite file, concurrent load, rate limits per process, and moving back to Cloudflare.

**Results: Microsoft multi-tenant issuer, deployment configuration and browser test, 30 November 2026** — Local only; no client registered, nothing deployed. `backend/test/worker/oidc-tenant.test.ts`, 9 tests against a synthetic Entra-style `common` provider through the adapter's fetch seam: a token carrying its own tenant's issuer is accepted and stored with that issuer; the same subject in two tenants stays apart; an issuer of another tenant than `tid`, a missing `tid`, and `tid` values `common`, `../evil`, a UUID with a path, a number and an upper-case UUID are refused; a token for another client is refused; discovery documents with a fixed issuer, another origin, two placeholders or plain http are refused; without `tenantIssuer` the templated issuer fails as before. `sign-in-providers.test.ts` adds that `tenantIssuer` is read only as a boolean from the list. `scripts/render-wrangler-config.ts demo` was run by hand: with no provider list it refused (exit 2); `DEMO_SIGN_IN=one-click` rendered `public-demo` with no providers; one-click with providers and an unknown value were refused; with a Google and Microsoft list it rendered `authenticated-demo`, and `wrangler deploy --dry-run --env demo` showed both variables (1,240.95 KiB, 252.44 KiB compressed). `tests/e2e/demo-reviewer.demo.ts` on a Pixel 7 viewport against the demo entry on loopback: sign-in without one-click people, the persona page with no axe violations, a worker, a switch to the administrator from the banner, a second tab switching to the supervisor while the first tab's next navigation catches up to the supervisor, and sign-out; `npm run e2e:demo` 7/7 in 41 s. A draft privacy notice is in the [privacy inventory](privacy-inventory.md#draft-notice-for-demo-reviewers). **Not done:** registering Google and Microsoft, real sign-in with Google, personal and work or school Microsoft accounts in the deployed demo, the operator's identity in the notice, and free-tier measurement of the new routes.

## EV-20e03975-704c-4f7e-9bad-e65c42b498f4

**Expense receipts by photo**

**Gate** — BC14 ([ADR 0037](adr/0037-expense-receipts.md), accepted 3 December 2026)

**Required evidence** — A receipt submitted offline arriving once on reconnect; another site's supervisor unable to open it or its photo; a rejected receipt keeping its reason and adding no cost; the accountant's file listing approved receipts with date, amount, project and worker reference; storage budget, retention, export and erasure covering receipts; and, later, physical phones with camera photos.

**Owner** — Engineering

**Results: first slice, 3 December 2026** — [ADR 0037](adr/0037-expense-receipts.md), proposed, migration `0047`. Local only, synthetic people, sites and receipts; generated images; nothing reaches a live service. Linux container with 4 CPU cores, Node 22.23.5, on the branch before merging with the other slices of the day.

- **Domain:** `backend/test/domain/expense-receipts.test.ts`, 6 tests: reading the details (an id, an amount from 1 cent to €100,000, a day not in the future and at most 366 days back, a category from the fixed list, a note of at most 200 characters), a decision (a rejection needs a reason, the version is a whole number) and which states can be decided.
- **API:** `backend/test/worker/expense-receipts-api.test.ts`, 15 tests: a receipt submitted with its photo as one multipart request is 201, and a resend with the same id, details and photo answers with the same receipt and `replayed: true` while other details or another photo is 409 `mutation-reused`; a site the worker was not assigned to on that day, another worker's work order or an order on another site is 404; invalid fields are 422 and a non-multipart body 415; signed out is 401, a member without a worker record 403 and a deactivated worker 409; past the storage budget, counting work-order photos, is 409 `storage-budget` with nothing stored; a hosted demo refuses the upload with 403 `demo-disabled`. The worker sees only their own receipts; another site's supervisor gets 404 for the receipt and its photo and does not see it in the review list; the site's supervisor and an administrator see it. A rejection needs a reason and keeps it; a stale version is 409 `version-mismatch`, a second decision 409 `already-decided`, an identical repeat a replay, and a supervisor deciding their own receipt 403. The review period is limited to 366 days. The nightly run deletes a decided receipt with its photo and audit events after the photo retention period, keeps a waiting one, and removes a reservation left for more than 24 hours with its object. The personal data export lists the person's receipts; erasure deletes their photos and non-approved receipts and keeps approved ones without photo or note. The OpenAPI contract, the customer-boundary test of every staff route and the privacy export test cover the new routes and section.
- **Screens:** `shared/expense-receipts.spec.ts`, 4 tests: euro amounts typed with a comma or a point, formatting, costs per project from approved receipts only, and the accountant's CSV listing approved receipts only with the worker reference and a neutralised formula. `pages/expense-receipts.spec.ts`, 4 tests: a rejection's reason shown to the worker, a photo and a valid amount required before anything is kept, the receipt kept with its photo in the outbox and sent once as a form, and a supervisor approving, being asked for a reason before rejecting, and seeing the cost per project. `offline/outbox.spec.ts` gained 2 tests: an action holding a file is sent as one form and kept while offline. The Overview test now expects the review link.
- **Browser:** `tests/e2e/expense-receipts.spec.ts` on mobile and desktop: a worker goes offline, submits a receipt and sees it waiting, passes Axe, reconnects and finds it once in **My receipts**; the site's supervisor opens it from the Overview, shows the photo, rejects it with a reason and passes Axe; the worker sees **Rejected** with the reason. The first full run failed on desktop: the only send after reconnecting met a connection that had not settled and nothing tried again. The page now tries again up to three times after reconnecting, as the work orders do; the test then passed 6 of 6 runs with `--repeat-each 3`.
- **Demo:** `npm run demo:snapshot` passed every self-check, including the new *expense receipts: approved, rejected with a reason, and waiting*, and wrote 3,708 rows in 54 tables; the snapshot holds the receipts without photos and refuses any receipt photo. A French rehearsal (`--rehearse --language fr`) submitted the five receipts with generated photos through the API and passed every check.
- **First download:** 299.99 of 300.00 kB (81.00 kB with Brotli); the page is a lazily loaded chunk of 23.77 kB. A first attempt at 300.02 kB was brought under the limit by loading the page as a default export.
- **Full check:** `npm run check` passed every step but the browser tests in 313 s with 4 jobs: format, lint, type checks, repository checks, backend 969 tests in workerd and 21 on Node.js, Angular 422 in 75 files, workloads 2, build, bundle, smoke 14/14, backup rehearsal 18/18 over 61 tables, bootstrap rehearsal 10/10, Node.js host rehearsal 15/15 and demo browser tests 12. Its browser step could not start because another checkout's browser tests held port 8810 on the same machine; `E2E_PORT=8930 npm run e2e` then passed 166 of 166.
- **Not proven:** physical phones with camera photos, a receipt's photo larger than a test image, and a deployed installation.

**Results: a retention setting for decided receipts, 5 December 2026** — [ADR 0037 amendment](adr/0037-expense-receipts.md#proposed-amendment-a-retention-setting-for-decided-receipts-5-december-2026), accepted by the owner on 5 December 2026 (checklist item 32) and corrected after the AI second reading, migration `0063`. Whole years under **Settings → Record retention**, seven by default. Local only, synthetic people, sites and receipts; nothing reaches a live service. Linux container shared with four other checks (load average about 30 to 45 during the browser step).

- **Domain:** `backend/test/domain/expense-receipts.test.ts` gained 4 tests (15 in all):
  - the default of seven years;
  - whole years from 1 to 30 only;
  - a receipt decided on 2 January or 31 December 2026 is kept until 31 December 2033 and deleted on 1 January 2034, while one of 1 January 2027 is still kept that day;
  - a waiting receipt or a reservation is never deleted by age.
- **API:** `backend/test/worker/photo-retention.test.ts` gained 2 tests.
  - `receiptYears` reads 7 by default. A supervisor or worker gets 403, and no session gets 401. The values 0, 31, 7.5, a string, null and true are 422 on `receiptYears`; 1 and 30 are saved. Saving another period keeps it, and each change is audited with it.
  - A nightly run with the defaults deletes a 731-day-old work-order photo and approved and rejected receipts decided eight years back, each with its object and audit event. It keeps a receipt decided at 23:30 UTC on 31 December eight years back, which is 1 January in Brussels, one decided on 1 January seven years back, and one 731 days old.
  - With one year, last year's receipt stays and the one from two years back goes, while photos keep their own period.
  - `retention-api`, `retention-records-api` and the Angular `retention-settings.spec.ts` expect the new field. The Angular spec also checks the seven-year default, the absence of a *not set* choice, the reference text and saving eight.
- **Migration:** applied with `node:sqlite` to minimal copies of the two tables it reads. No rows stay none. A 730-day photo period gives 7 years. Photo periods of 2,556, 3,000 and 3,650 days give 8, 9 and 10 years; where `retention_policy` had no row, one is created at version 1.
- **Browser:** `people.spec.ts` passed on mobile and desktop. It checks the field at seven years, a reference text that keeps the paper with the accounts, suggests eight years for another financial year and names fifteen or twenty-five years. It saves eight and keeps it after a reload, passes Axe, and resets to seven.
- **Demo:** the demo company keeps the default, so its data and snapshot did not change and `npm run demo:snapshot` was not run. The demo guide names the setting.
- **First download:** 298.95 of 300.00 kB (80.76 kB with Brotli). The field is on the lazily loaded settings page.
- **Full check:** the last `CHECK_PORT_OFFSET=300 npm run check` on the merged branch passed every step but the browser tests:
  - Passed: format, lint, type checks, repository checks and the build.
  - Passed: backend 406 unit tests, 777 in workerd and 21 on Node.js; Angular 573.
  - Passed: workloads 2, bundle and smoke, the backup, bootstrap and Node.js host rehearsals, and the demo browser tests 18/18.
  - Browser tests: 181 passed, 29 failed and 4 did not run, all in unchanged flows and nearly all at sign-in (no heading within 5 s).
  - Rerun on their own, 44 of 48 passed at once. Three more passed on a second run, and the official attendance test passed alone.
  - An earlier run failed only on formatting, for a scratch file outside the change.
- **Not proven:** whether a receipt photo kept in Flie is the company's kept copy (each company's accountant); the default, until the owner decides D-K; a deployed installation.

**Results: supplier and invoice number, 6 December 2026** — [ADR 0037 amendment](adr/0037-expense-receipts.md#proposed-amendment-supplier-and-invoice-number-on-a-receipt-6-december-2026), accepted 6 December 2026, migration `0073`; the worker's fields follow the owner's rule [D-202fa24b-790d-4354-9839-317ad5d5c98f](decisions-details.md#d-202fa24b-790d-4354-9839-317ad5d5c98f) and a new company choice, off by default ([ADR 0045 implementation note](adr/0045-company-choices.md#implementation-note-supplier-and-invoice-number-6-december-2026)). Local only, synthetic data. Linux container, Node 22, merged with `origin/main`.

- **Domain:** `expense-receipts.test.ts` gained 2 tests and extended 4: the fields trimmed, blank as none, 120 and 60 characters accepted and one more refused, a tab, U+0085 and U+2028 refused as `control`, a non-string as `text`; an approval may set them and a rejection is `approve-only`; a resent submission compares them except on an approved receipt; a resubmission's fingerprint without them is the one recorded before they existed. `company-choices.test.ts`: the new choice defaults to off, and a body without it keeps the current value.
- **API:** `expense-receipts-api.test.ts`, 6 new tests: stored trimmed and replayed with the same fields, refused as `mutation-reused` with another supplier, and an older submission without them replayed; length, control characters and type refused with the field; the approver's fields saved with `corrected` (before and after) in the approval's audit event, a replay of the same approval, `already-decided` for other values, the worker refused (403), another site's supervisor 404, a rejection with them 422; a first submission resent after the approver's correction still a replay; an approval without them keeps the worker's values and records no correction, and the worker's export lists them; a resubmission sets them, its resend replays with or without the keys of an older phone, and another value is `mutation-reused`. The review list and the invoice export carry them. The erasure test keeps both on the approved receipt and clears its note. `company-choices-api.test.ts`: the choice off by default, `askInvoiceFields` on the receipt sites following it, a save from an older page without the field keeping it, its audit field.
- **Screens:** `expense-receipts.spec.ts`: with the default choice the form has no supplier or invoice field and the queued body has neither key; switched on, both show, optional, and the queued and sent body carries them; a correction on a phone not asked keeps the receipt's values; the approver's change alone is sent. `company-choices.spec.ts`: the new card with its default, saved with the others. `invoice-export.spec.ts` and `shared/invoice-export.spec.ts`: the two last index columns and the on-screen list. `shared/expense-receipts.spec.ts`: the CSV's two last columns, the earlier ones in place.
- **Browser:** `tests/e2e/expense-receipts.spec.ts` asserts that with the default choice the worker's receipt form has no supplier or invoice number field; the supervisor fills both in at approval, sees them on the decided receipt and downloads the CSV ending with them, Axe clean. `tests/e2e/invoice-export.spec.ts`: an approval with both, found in `index.csv` and in the on-screen list.
- **Demo:** `npm run demo:snapshot` passed every self-check, including the receipts check now asking for an approved receipt with a supplier and invoice number: 4,041 rows in 78 tables. The two approved demo receipts carry invented suppliers filled in by the office; the demo company keeps the worker's form short.
- **First download:** 298.97 of 300.00 kB (80.89 kB with Brotli), unchanged; the fields are in the lazily loaded receipts, Company choices and invoice export pages.
- **Full check:** after merging `origin/main`, `CHECK_PORT_OFFSET=1100 npm run check` passed every step in 383 s with 4 jobs: format, lint, type checks, repository checks, backend 435 unit tests, 839 in workerd and 21 on Node.js, Angular 712 in 107 files, workloads 2, build, bundle, smoke 14/14, backup rehearsal 18/18, bootstrap rehearsal 10/10, Node.js host rehearsal 15/15, demo browser tests 22 and browser tests 238.
- **Not proven:** that an inspector accepts the index as it is, physical phones and a deployed installation.

## EV-05841612-0dfc-4e7a-a0f0-d876f0e1ee6e

**Counterparty withholding checks**

**Gate** — BC3 ([ADR 0041](adr/0041-counterparty-withholding-checks.md), proposed 3 December 2026)

**Required evidence** — Checks recorded by hand and never changed, with who checked and when they were stored taken from the server; supervisors and workers refused on every route; per counterparty the latest check, its age, stale after the company's setting and unknown with none; no amount, no cleared status and no call to any service; and, before any rule or adapter, the regime's legal instrument, freshness and retention recorded ([Q-f4b4d169-ee6c-44d2-82ee-fdc4e852498b](open-questions-details.md#q-f4b4d169-ee6c-44d2-82ee-fdc4e852498b)) and the BillRetainment contract qualified.

**Owner** — Engineering

**Results: first slice, 3 December 2026** — [ADR 0041](adr/0041-counterparty-withholding-checks.md), proposed, migration `0055`. Local only, synthetic companies, company numbers and references; nothing is sent to or read from any service. Linux container, Node 22, on top of `c450f30`.

- **Domain:** `backend/test/domain/withholding-checks.test.ts`, 7 tests: the company number as digits with its mod-97 check, the three outcomes and no other (no *cleared*), the moment of the check required, with a zone, an existing calendar day and not in the server's future beyond five minutes, evidence required unless the service was unavailable, lengths, the stale period from 1 to 365 days, and a replay recognised.
- **API:** `backend/test/worker/withholding-checks-api.test.ts`, 8 tests: a check recorded with the session's member as who checked and the server's time as when it was stored, whatever the body says, and audited with the company number and outcome only; the latest check per counterparty by the moment of checking, one company's history newest first, and the companies hired by the company itself in a chain (not the client, itself or a sub-subcontractor); a replay answered 200 and a reused id 409; invalid company number, future or zone-less time, missing evidence and an unknown outcome 422; `PATCH`, `PUT` and `DELETE` on a check 404 and on the collection 405, the record unchanged; the stale period saved against its version and audited; supervisors and workers 403 on every route, including a replay of an existing id, and signed out 401, with nothing written.
- **Screens:** `withholding-check-rules.spec.ts`, 4 tests, and `withholding-checks.spec.ts`, 6 tests: unknown, stale and checked with what was reported, when, how long ago, by whom and the evidence; no *cleared* wording, no file input, the official service only linked; a check recorded from a counterparty's row with the number as digits and the time in UTC and no `checkedBy` sent; evidence and a valid number required before saving; earlier checks on request; the stale period saved against its version.
- **Browser:** `tests/e2e/withholding-checks.spec.ts` on mobile and desktop: the administrator opens the page from **More**, **Dossier**, records a check, sees it as checked with its evidence, passes Axe, corrects it with a later check and finds the first in the history; supervisors and workers get 403 from every route and cannot open the page. `shell.spec.ts` gained the route from the Dossier. The demo guide test finds unknown, stale and checked companies and the earlier unavailable answer in Dutch, and Tom Wouters without the page.
- **Demo:** `npm run demo:snapshot` passed every self-check, including *withholding checks: one fresh, one stale and a hired company never checked*: 3,743 rows in 65 tables as 57 statements.
- **First download:** 298.95 of 300.00 kB, unchanged by this slice; the page is a lazily loaded administrator route linked from the Dossier, with no new tab or menu entry.
- **Full check:** `CHECK_PORT_OFFSET=300 npm run check` passed every step in 660 s with 4 jobs: format, lint, type checks, repository checks, backend 346 unit tests, 699 in workerd and 21 on Node.js, Angular 482 in 87 files, workloads 2, build, bundle, smoke 14/14, backup rehearsal 18/18 over 72 tables, bootstrap rehearsal, Node.js host rehearsal, demo browser tests 16 and browser tests 198. A first run failed on formatting of two new files and on this entry missing; both fixed before the passing run.
- **Not proven:** the regime's legal instrument, freshness and retention; the BillRetainment service; physical phones; a deployed installation.

**Results: the project a check is for, 5 December 2026** — [ADR 0041 update](adr/0041-counterparty-withholding-checks.md#update-5-december-2026-who-may-consult-from-1-january-2027), accepted by the owner on 5 December 2026, migration `0062`. Local only, synthetic companies, projects and references; nothing is sent to or read from any service. Linux container shared with four other checks at the same time (load average up to about 57 on 4 cores), Node 22.23.5, on top of `70ad970`.

- **Domain:** `backend/test/domain/withholding-checks.test.ts`, 8 tests: the project optional (absent, null or empty is none), refused with `format` when it is not an identifier, and part of the replay comparison.
- **API:** `backend/test/worker/withholding-checks-api.test.ts`, 12 tests: a check stored and listed with its project and audited with it; an unknown project 422 `projectId` `unknown` and a malformed one 422 `format`, with nothing stored; a check without a project still recorded; a replay with its project answered 200 with no second audit event, and the same id without the project 409 `mutation-reused`; each counterparty listed with the active projects whose chain holds it, an employer known only by its number with none; supervisors and workers 403 on every route, including a check that names a project. `retention-ended-api.test.ts` keeps an archived project that a withholding check names while its site goes.
- **Screens:** `withholding-check-rules.spec.ts`, 7 tests (advice only for a check from midnight on 1 January 2027 in Belgium without a project; the project asked for when active, else the only active linked one); `withholding-checks.spec.ts`, 14 tests (projects named on linked companies, the note on the others without hiding them, only active projects offered, the only linked project preselected and sent by the form and a one-tap check, the link's project filled in and an archived one ignored, the advice shown once from 2027 and gone when a project is chosen while saving stays possible, an unknown project explained); `dossier.spec.ts` sends the only linked project in the **Record a check** link; `project-chain.spec.ts` links each hired company with a number, not the client or the company itself, with the project.
- **Browser:** `tests/e2e/withholding-checks.spec.ts` opens the page from a link with a project, sees it selected and the archived project not offered, saves, finds *for Harbour Lane renovation (demo)* in the history and the note on a company no project links, passes Axe, and with the browser's clock on 4 January 2027 sees the advice once, the save button enabled, and the advice gone once a project is chosen; `sites.spec.ts` follows a chain's **Record a check** link to the page with the number and the project filled in and the company labelled with it; `dossier.spec.ts` finds no project filled in for a company no chain holds. `demo-guide.demo.ts` finds the roofer's project, the check *voor Nieuwbouw appartementen*, the note on the facade company and the project preselected.
- **Demo:** `npm run demo:snapshot` passed every self-check, including *withholding checks: one fresh for the flats project, one stale and a hired company never checked, both hired companies linked by a project*: 4,014 rows in 74 tables as 64 statements. It first stopped because the frontend was not built; `npm run build -w frontend` and a rerun fixed that.
- **First download:** 298.95 of 300.00 kB (80.85 kB with Brotli), unchanged; the code is in the lazily loaded withholding, dossier and sites pages.
- **Full check:** `CHECK_PORT_OFFSET=200 npm run check` was run three times. The first stopped on formatting of `scripts/legal-sources.ts` from `origin/main` (fixed on main separately; formatted locally and not committed). The second and third passed local D1, build, lint, type checks, format, repository checks, workload, the backup rehearsal (18/18) and, in the second, the demo walk, but the backend step failed on 5-second timeouts in unchanged tests under load (`customer-privacy-api`, then also `erasure-api`, `customer-boundary`, `planning-api` and `compliance-policy-api`), and in the third the demo walk's server lost a connection while seeding. Run alone, one by one: backend 403 unit tests, 778 in workerd and 21 on Node.js passed; demo walk 18 passed; Angular 581 tests in 96 files passed; bootstrap rehearsal 10/10, Node.js host rehearsal 15/15, smoke 14/14 and the bundle check passed. Browser tests: the first full run, under a load average near 50, failed 43 and did not run 30, almost all timing out at sign-in; a second full run passed 214 of 216: the new chain step on mobile chose a role before the chain had loaded (fixed by waiting for the chain; `sites.spec.ts` then passed on both projects) and one photo test timed out at sign-in, and `photos.spec.ts` then passed alone, 4 of 4.
- **Not proven:** who in a company may consult the service, how long the proof must be kept ([Q-f4b4d169-ee6c-44d2-82ee-fdc4e852498b](open-questions-details.md#q-f4b4d169-ee6c-44d2-82ee-fdc4e852498b)), the BillRetainment service, physical phones and a deployed installation.

**Results: a pay-period file (E2), 5 December 2026** — [ADR 0023 amendment](adr/0023-payroll-mappings.md#amendment-a-pay-period-file-of-at-most-16-days-5-december-2026), as corrected after the AI second reading, accepted and built. Frontend only: no server change, no migration and no new file format. Local only, synthetic data; nothing reaches a live service. Linux container shared with four other checks at the same time, Node 22.23.5, on top of `8eab50a`.

- **Builder:** `frontend/src/app/shared/payroll.spec.ts` gained 7 tests (23 in all): the halves of February 2027 (28 days), February 2028 (29), June 2026 (30) and December 2026 (31) run from the 1st to the 15th and from the 16th to the last day, 13 to 16 days long; a company-set period of any length, one day, across a year end, across a leap day and 61 days, while a last day before the first and 30 February are refused; the weeks that overlap a period; a week from Monday 15 June split across both halves, each with only its own days, together the week's file to the line and the minute; a week running into July cut at the month edge and completed by July's first half; both halves of a month reconciling exactly to the approved minutes of its weeks (Ana's 1,700 a week, three weeks), holding the month file's lines, and June as one 30-day period giving the month file; a week whose totals differ named with no file, and a week without a mapping named while its lines stay with empty codes.
- **Page:** `frontend/src/app/pages/payroll.spec.ts` gained 1 test (11 in all): the catch-up rest note is shown; the preset **16th to the end of the month** fills 16 to 31 May from a first day in May, shows 16 days and no note, reads the weeks of 11, 18 and 25 May and says the period has nothing approved; a last day before the first disables the button and says why; 1 to 30 June shows the note on the gap between payments once, stays enabled and downloads `flie-payroll-2026-06-01-to-2026-06-30.csv` with the reference week's lines.
- **Browser:** `tests/e2e/payroll.spec.ts` continues: after the weekly file, the administrator types Robin's holiday as the first day, taps the half-month preset that holds it, sees the dates, the number of days and the catch-up rest note, downloads the pay-period file and finds the holiday line with code EX-200; then sets the 1st to the 28th, sees the note on the gap between payments with the button still enabled, and passes Axe. Passed on mobile and desktop Chromium.
- **First download:** 298.95 of 300.00 kB (80.87 kB with Brotli), unchanged; the payroll page stays lazily loaded (22.16 kB raw).
- **Full check:** `CHECK_PORT_OFFSET=400 npm run check`, load average about 30 to 37 on 4 cores. Two runs failed only on the formatting of `scripts/legal-sources.ts` from `main`, formatted locally and not part of this change; in the first of them the backend step passed in full. The next run passed format, lint, type checks, repository checks, build, workload, backup rehearsal (18/18 over 81 tables) and demo browser tests (18); the backend step failed on one load-only 5-second timeout in an unchanged test (customer erasure), which passes when run alone (14 tests), with 402 unit tests and 774 of 775 in workerd; the 21 Node.js tests passed alone. The steps after it were run one by one: Angular 580 tests in 96 files, bundle, bootstrap rehearsal 10/10, Node.js host rehearsal 15/15, smoke 14/14 and browser tests 200 of 214, with the payroll test passing on mobile and desktop. The 14 others, all on desktop in unchanged suites (photos, plan, shell, work orders), timed out waiting for the first page after sign-in; run again with fewer workers they passed over four reruns (1 of 14, then 5 of 13, 6 of 8 and the last 2).
- **Not proven:** a payroll provider's import of a pay-period file; anything about payment dates, which Flie does not record; the BC5 columns and travel facts, not built; physical phones; a deployed installation.

**Results: legal features that advise and lighten the office's work, 4 December 2026** — The owner's rule [D-935cac80-74d5-4432-a859-66e6421db681](decisions-details.md#d-935cac80-74d5-4432-a859-66e6421db681) applied to built features, each change proposed in an ADR amendment (0008, 0023, 0030, 0031, 0033, 0034, 0036, 0037, 0041), migration `0060`. Local only, synthetic data; nothing reaches a live service. Linux container shared with three other checks at the same time (load average about 40 on 4 cores), Node 22.23.5, on top of `8206991`.

- **Withholding checks:** evidence optional for every outcome, in the domain (`withholding-checks.test.ts`) and the API, with a one-tap check without evidence recorded (201) and a default stale period of 1 day; the page records **No obligation today** and **Obligation today** for now, resets the outcome and evidence when a row prefills the form, counts unknown companies once and says the law looks at the day of each payment (`withholding-checks.spec.ts`, 9 tests); the browser test records a one-tap check after the corrections.
- **Optional notes:** a chain party *not required* without a reason, an exemption without the adviser's reason, a permit without who issued it and a calendar entry without a source are accepted by the domain and the API and stored as null; too-long text is still refused (`chain`, `dossier`, `site-permits` and `calendar` domain and API tests). Migration 0060 rebuilds `site_permits`, `calendar_entries` and `withholding_checks` with the same other checks and indexes, applied by every suite, the backup rehearsal and the demo snapshot.
- **Crew messages:** confirmation on by default only for a safety note, no checkbox for suggested versions, and the site's last languages offered first (`site-crew-messages.spec.ts`; `crew-messages.spec.ts` in the browser checks the default).
- **Public holidays:** `belgian-holidays.spec.ts` checks Easter Sunday for four years and the ten days of 2026; the page offers the missing holidays of the year shown and sends ten entries with the royal decree of 18 April 1974 as their source; the browser test adds them for a year far ahead and passes Axe.
- **Approve all ready weeks, a month's payroll file, receipt photo links:** `timesheets.spec.ts` approves three ready weeks with each week's own request and reports one refused; `payroll.spec.ts` (shared and page) lists the weeks of a month, joins the weekly files under one header, keeps only the month's days and names weeks that are not ready; `expense-receipts.spec.ts` checks the `receiptImage` link, empty once the photo is deleted.
- **Wording:** the officialIds message names no environment variable; the official refusals point to the site's official link or QR code (`official-identifiers.spec.ts`, `official-registration.spec.ts`, `official.spec.ts`).
- **Demo:** `npm run demo:snapshot` passed every self-check: 3,951 rows in 74 tables as 64 statements.
- **First download:** 298.95 of 300.00 kB (80.80 kB with Brotli), unchanged; the new code is in lazily loaded pages.
- **Full check:** `CHECK_PORT_OFFSET=400 npm run check` passed format, lint, type checks, repository checks, build, workload, backup rehearsal (18/18) and demo browser tests; the backend step failed twice on load-only 5-second timeouts in unchanged tests (customer privacy, customer boundary, demo snapshot, erasure, photo retention), each of which passes when run alone, with 402 unit tests, 768 of 769 in workerd and 21 on Node.js. The steps after it were then run one by one: Angular 545 tests in 95 files, bundle, bootstrap rehearsal 10/10, Node.js host rehearsal 15/15, smoke 14/14, and browser tests 206 of 209; the three failures were the official-registration test still expecting the old offline sentence (fixed) and one customer test seeing two 401 responses during sign-out under load, and both files then passed alone, 16 of 16.
- **Not proven:** the bookkeeping retention of receipts ([Q-a60cf873-cba4-479e-a0d7-af88cf7784fb](open-questions-details.md#q-a60cf873-cba4-479e-a0d7-af88cf7784fb)); replacement days for public holidays; physical phones; a deployed installation.

**Results: correcting a rejected receipt and other days, 3 December 2026** — [ADR 0037 amendment](adr/0037-expense-receipts.md#amendment-correcting-a-rejected-receipt-and-other-days-on-the-phone-3-december-2026), proposed, migration `0054`. Local only, synthetic people, sites and receipts; nothing reaches a live service. Linux container with 4 CPU cores, Node 22.23.5.

- **Domain:** `backend/test/domain/expense-receipts.test.ts` gained 5 tests (11 in all): reading a resubmission (mutation id, version, corrected details, no later day), only a rejected receipt can be sent again, a fingerprint that tells a resend from a different request, and assignment periods cut to the days an engagement also ran within the window.
- **API:** `backend/test/worker/expense-receipts-api.test.ts` gained 9 tests (24 in all): the submitter corrects a rejected receipt, which waits again at version 3 with the rejection, its reason and who decided it in its history, and a decision on the old version is 409; a resend with the same mutation id answers `replayed` and the same id with another amount or for another receipt is 409 `mutation-reused`, also after the receipt was rejected again, with no second history row; another worker and another site's supervisor get 404, the site's supervisor and an administrator 403, signed out 401; a stale version is 409 `version-mismatch`, a waiting or approved receipt 409 `not-rejected`, and nothing changes; a site the worker was not assigned to on the corrected day is 404 and a later day 422; a new photo replaces the old one, whose object is deleted, and an SVG is 422; on a demo a new photo is 403 `demo-disabled` while corrected details alone are accepted; a sixth resubmission is 409 `too-many-resubmissions`; the history is in the person's export and goes with its receipt under retention; erasure deletes the history of an approved receipt too. `GET /expense-receipts/sites` lists only the reader's own periods, and a receipt for a past day inside a period is accepted with its arrival time recorded apart while a day after the period ended is 404. The privacy export test covers the new section.
- **Screens:** `shared/expense-receipts.spec.ts` gained 2 tests (the sites of a chosen day, once each, none on a day without; the correction's outbox path). `pages/expense-receipts.spec.ts` gained 2 tests: the date field reaches back 366 days and the site list follows the chosen day; a rejected receipt is corrected without a new photo, kept in the outbox under its mutation id with the version it builds on, not offered again while it waits, sent once and shown with its history.
- **Browser:** `tests/e2e/expense-receipts.spec.ts` continues the first slice's journey: the worker taps **Correct and send again**, chooses yesterday, changes the amount, sends it offline, sees **Correction** waiting, passes Axe, reconnects and finds it waiting with **Rejected before (1)**; the supervisor sees **Sent again** with the earlier reason and approves it.
- **Demo:** the snapshot adds Dries's meal receipt, rejected for its amount and sent again corrected; `npm run demo:snapshot` passed the self-check *expense receipts: approved, rejected with a reason, waiting, and one sent again corrected*.
- **First download:** 298.95 of 300.00 kB (80.83 kB with Brotli), unchanged; the new screens live in the lazily loaded receipts page.
- **Full check:** `CHECK_PORT_OFFSET=200 npm run check` passed every step in 511 s with 4 jobs: format, lint, type checks, repository checks, backend 344 unit tests, 700 in workerd and 21 on Node.js, Angular 476 in 85 files, workloads, build, bundle, smoke, backup rehearsal 18/18 over 71 tables, bootstrap and Node.js host rehearsals, browser tests 194 and demo browser tests 15.
- **Not proven:** physical phones, and the owner's acceptance of the amendment.

**Results: typed once, 4 December 2026** — Proposed amendments to [ADR 0030](adr/0030-project-chain.md#amendment-one-reference-rule-the-chain-decides-and-a-sites-declaration-starts-from-it-4-december-2026), [ADR 0042](adr/0042-declaration-of-works-rule.md#amendment-the-chain-decides-the-role-4-december-2026), [ADR 0031](adr/0031-subcontractor-dossier.md#amendment-before-the-first-day-and-the-latest-withholding-check-4-december-2026), [ADR 0041](adr/0041-counterparty-withholding-checks.md#amendment-employers-numbers-and-a-link-from-the-dossier-4-december-2026) and [ADR 0019](adr/0019-official-identifiers.md#amendment-filled-in-from-what-flie-holds-4-december-2026), awaiting the owner's acceptance. No migration and no new route. Local only, synthetic companies, numbers and references.

- **API:** `chain-api.test.ts` stores a typed reference in the 13-character form and refuses free text with `format`, and refuses supervisors and workers the projects; `declaration-of-works-api.test.ts` reads the role from the chain where it marks the company and stays unknown where it marks the company as the client; `withholding-checks-api.test.ts` lists an employer with an enterprise number as a counterparty, not the company itself, and refuses supervisors and employees.
- **Screens:** new `official-place.spec.ts` (address reading and the place's starting values) and updated specs for the chain, project scope, site declaration prefill, official identifiers, withholding checks, the dossier and its rules, and the obligations summary.
- **Browser:** `tests/e2e/sites.spec.ts` refuses a malformed reference, shows the project's scope from the chain without the role and levels fields, starts a new site's declaration from the chain and its official place from the site's address; `tests/e2e/dossier.spec.ts` lists a worker starting in 12 days with *starts* and the safety form, and the roofer's **Record a check** link opens the withholding page with its number filled in. `demo-guide.demo.ts` checks the flats project's scope from the chain and the supervisor's facts with *two or more subcontractors (from the chain)*.
- **Demo:** `npm run demo:snapshot` passed every self-check: 3,954 rows in 74 tables as 64 statements. Locally, wrangler's dev server closed idle keep-alive sockets during a slow step and the script's next request failed (*other side closed*); the snapshot passed with keep-alive turned off for that run. The script is unchanged; this is a local workaround, not a fix.
- **First download:** 298.95 of 300.00 kB (80.88 kB with Brotli), unchanged; everything is in lazily loaded administrator pages.
- **Full check:** with `CHECK_PORT_OFFSET=300` on a machine shared with three other checks, `npm run check` passed build, lint, type checks, format, repository checks, workload, the backup rehearsal and the demo walk, but stopped on 5-second timeouts in unrelated tests (`customer-privacy-api.test.ts`, `erasure-api.test.ts`, `today.spec.ts`). Run alone, step by step: backend 402 unit tests, 770 in workerd and 21 on Node.js passed; frontend 550 tests passed; the demo walk's 20 tests, the bootstrap and Node.js host rehearsals, the smoke test and the bundle check passed. The browser tests first failed 12 of 212 under that load: 11 timed out and passed alone, and the new dossier test looked for a form inside a closed disclosure. Fixed to open it, a full `npm run e2e` then passed all 212 on mobile and desktop in 4.0 min.
- **Not proven:** CIaO's check digit, whose algorithm is not recorded; physical phones; a deployed installation; the owner's acceptance of the amendments.

**Results: payments recorded by hand, 23 December 2026** — [ADR 0053 as built](adr/0053-advice-before-a-payment.md#as-built-23-december-2026), accepted by the owner; migration 0104. Local only, synthetic companies, checks and amounts.

- **Server:** `counterparty-payments.test.ts` and `counterparty-payments-api.test.ts`: the check chosen by the server for the payment day, corrections and lost answers, future days and other refusals, supervisors and workers refused, what the audit holds, early deletion, the company's years, and a check kept while a payment names it.
- **Screens:** `counterparty-payments.spec.ts`: the entry that counts, what the check says about the day, the CSV without members' names and with formulas neutralised, a repeated save under one id, a correction to *not made*, and deletion only after a confirmation. `company-choices.spec.ts` covers the new card.
- **Browser:** `withholding-checks.spec.ts` on mobile and desktop: record, Axe, correct, download, delete, and refusals. The demo guide walk opens the page as Kevin Vermeulen in Dutch.
- **Not proven:** physical phones, a deployed installation, a screen-reader user, and the legal position on keeping or erasing these records. Hosted CI is the authoritative result for the exact revision.

**Results: advice before a payment, 6 December 2026** — [ADR 0053](adr/0053-advice-before-a-payment.md), accepted by the agent; no migration and no API change. Local only, synthetic companies and checks; nothing is stored, sent or read from any service. Linux container shared with three other agents' checks (4 cores), on top of `b8018b5`.

- **Screens:** `payment-advice-rules.spec.ts`, 8 tests: calendar days and real dates; no check; a no-obligation check on the payment day stated as a fact; stale after the company's period (exactly the period is not stale) and *another day* within it; an obligation and an unavailable answer warned of whatever their age; a payment made earlier judged by the checks of that day with later ones counted; ties broken by moment then recording; the check's day read in Brussels time, not UTC. `payment-advice.spec.ts`, 5 tests: every counterparty offered by name, today by default and no advice before a company is chosen; stale and obligation for the facade company with no amount; the company chosen from the link, the latest check with its evidence and project, and the **Record a check** link with the number and name; no check, and an earlier payment day with a later check; no advice without a day. Only `GET /withholding-checks` is requested.
- **Browser:** `tests/e2e/withholding-checks.spec.ts` on mobile and desktop: an administrator records an obligation, follows **Before a payment** from the checks page, sees the obligation line and the check *on the day of payment*, passes Axe, sets yesterday and sees *no check* and one later check, follows **Record a check for …** to the filled-in form, and no request other than `GET` is sent; supervisors and workers cannot open the page. The demo guide walk opens the page as Kevin Vermeulen in Dutch and finds the facade company stale with an obligation; Tom Wouters cannot open it.
- **Demo:** no new data; the existing checks show every case, so `npm run demo:snapshot` was not rerun.
- **First download:** 299.07 of 300.00 kB (80.80 kB with Brotli); the page is a lazily loaded administrator route.
- **Full check:** `CHECK_PORT_OFFSET=800 npm run check`, first run: every step passed (backend 438 unit tests, 855 in workerd and 21 on Node.js; Angular 778 in 113 files; workloads, build, bundle, smoke 14/14, backup rehearsal 18/18, bootstrap 10/10, Node.js host 15/15, demo browser tests 25) except one browser test of 258: `shell.spec.ts` *every screen fits the viewport* on mobile did not find the sign-in page's persona button within 5 seconds, a page this change does not touch; it passed on desktop in the same run and on both projects when `shell.spec.ts` was rerun alone (28 passed). Two more full runs after the commit, with the machine's load average between 37 and 73 on 4 cores: the second failed on 9 backend tests in unchanged files (5-second test and 10-second hook timeouts, one `cloudflare-pool` start timeout) and 4 demo-walk tests; the third, with `CHECK_JOBS=2`, passed every step except the browser tests, where 68 of 220 failed across 32 spec files, most at sign-in (*Hello* not found) or on timeouts. `withholding-checks.spec.ts` rerun alone right after passed 8 of 8. So no run of `npm run check` passed completely for this change.
- **Not proven:** payments recorded in Flie (proposed to the owner), a deployed installation, physical phones.

**Results: past payment days on Before a payment, 23 December 2026** — [ADR 0053 correction](adr/0053-advice-before-a-payment.md#correction-23-december-2026-past-payment-days). Local only, synthetic companies and checks; no migration and no API change.

- **Screens:** `payment-advice.spec.ts`, 8 tests, 3 of them new: the earlier check that counted on a past day is found and the company's checks are read once; no advice when they cannot be read, until a retry; no advice when 200 checks came back and all are later than the day.
- **Browser:** `tests/e2e/withholding-checks.spec.ts`, 10 passed on mobile and desktop; its past payment day now reads the company's checks from the server. No browser test has an earlier check on that day; the component test covers it.
- **Not run:** the backend tests and the full frontend suite, because only this page and its texts changed.

## EV-18787110-b1a9-4b9c-a51b-b0c50902b5cd

**Working-time advice**

**Gate** — BC22 ([ADR 0044](adr/0044-working-time-advice.md), proposed 5 December 2026, accepted 6 December 2026)

**Required evidence** — Notes against the Labour Act's limits, rest, breaks, Sunday, public-holiday and night work worked out from the recorded entries in the company's time zone, each with its article and a next step; derogations shown as unknown once; nothing refused, stored or filed; a supervisor sees notes only for weeks the server already lets them read.

**Owner** — Engineering

**Results: first slice, 5 December 2026** — [ADR 0044](adr/0044-working-time-advice.md), proposed, accepted by the owner on 6 December 2026. Local only, synthetic entries; no API or migration change. Linux container, Node 22, merged with `origin/main` at `1c64672`.

- **Rules:** `frontend/src/app/shared/working-time.spec.ts`, 13 tests: 10 h Monday to Thursday and 6 h Friday give 46 h above 40 and four days above 8 but no ceiling; an extra Saturday of 6 h gives 52 h above the 50-hour ceiling; 11:30 without a break gives the 11-hour ceiling and the six-hour break note; a shift to 22:00 then one at 07:00 gives 9 h of rest and night work; the rest before Monday from the week before; two shifts on one day are split work; a Sunday shift gives catch-up rest by the next Saturday, a full day above four hours; a public holiday gives catch-up rest within six weeks; an open session is named and not counted; a shift across midnight counts on its first day; the row summary from daily totals.
- **Screen:** `frontend/src/app/pages/working-time-notes.spec.ts`, 2 tests: short rest, Sunday work with its due day and night work listed with no button; an ordinary week reads *No notes for this week*.
- **Browser:** `tests/e2e/timesheets.spec.ts` finds the notes beside the corrections with the week still approvable and passes Axe; `tests/e2e/demo-guide.demo.ts` finds, in Dutch, the Gent worker's 11-hour ceiling and night-work notes for last week.
- **Demo:** `npm run demo:snapshot` passed every self-check: 4,024 rows in 76 tables as 66 statements.
- **First download:** 298.95 of 300.00 kB, unchanged; the code is in the lazily loaded timesheets page.
- **Full check:** the first `CHECK_PORT_OFFSET=820 npm run check` stopped at the repository checks because the feature's Status line did not start with *Partly* and the release notes did not list it; fixed, then run again: passed every step in 345 s with 4 jobs: format, lint, type checks, repository checks, backend 408 unit tests, 793 in workerd and 21 on Node.js, Angular 643 in 100 files, workloads 2, build, bundle, smoke 14/14, backup rehearsal 18/18, bootstrap rehearsal, Node.js host rehearsal, demo browser tests 19 and browser tests 222. After merging `origin/main` on 6 December 2026 (a Sunday), three failures were fixed before the merge to main: lint in `scripts/legal-sources.ts` from main; the demo walk's Mechelen ready-check line, which from Sunday matched the permit gap too; and `plan.spec.ts` on mobile, which, when the planned day falls in next week, now picks that day after **Next week →** (it also failed on a clean `origin/main` that day). The working-time notes section got its own class so the corrections test no longer counts its lines. `CHECK_PORT_OFFSET=820 npm run check` then passed every step in 438 s: backend 418 unit tests, 813 in workerd and 21 on Node.js, Angular 684, smoke, rehearsals, bundle, demo browser tests 21 and browser tests 230.
- **Not proven:** the company's derogations, the yearly counts, a specialist's reading, physical phones and a deployed installation.

**Results: the catch-up rest ledger, 6 December 2026** — [ADR 0044 amendment](adr/0044-working-time-advice.md#amendment-the-catch-up-rest-ledger-6-december-2026), accepted, migration `0075`. Local only, synthetic workers, entries and absences; nothing is sent anywhere. Linux container, Node 22, on top of `origin/main` at `272420d`.

- **Rules:** `frontend/src/app/shared/working-time.spec.ts`, 3 new tests (16 in all): Sunday work owes a full day within six days, open until a rest day in that window gives it; a half day for three hours, overdue after the due day, with a rest day of another worker, one too late and one on the day worked not counted; two public holidays owe rest within six weeks and one rest day gives only the earliest due.
- **API:** `backend/test/worker/planning-api.test.ts`, 1 new test: a planned absence marked as catch-up rest is stored and returned with the mark and no category, replays with the same mark, is `409 mutation-reused` with another mark and `422 catchUpRest format` with a non-boolean; an absence without the mark reads as not marked.
- **Screen:** `frontend/src/app/pages/catch-up-rest.spec.ts`: seven weekly reads, two plan reads and the calendar; a Sunday followed by a marked rest day reads as given, one without as overdue with half a day owed, an ordinary absence does not count, and the page has no button.
- **Browser:** `tests/e2e/plan.spec.ts` plans an absence with **Catch-up rest day** ticked, opens the ledger from **Plan** and passes Axe on mobile and desktop; `demo-guide.demo.ts` finds, in Dutch, one rest given and one open or overdue in the demo company.
- **Demo:** `npm run demo:snapshot` passed every self-check, including *catch-up rest: two Sundays worked, one with a planned catch-up rest day*: 4,019 rows in 78 tables as 68 statements.
- **First download:** 299.07 of 300.00 kB, unchanged by this slice (main had moved it from 298.95); the page loads with the plan routes.
- **Full check:** the first `CHECK_PORT_OFFSET=820 npm run check` stopped on one lint rule in the new page test; fixed, then passed every step in 437 s with 4 jobs: format, lint, type checks, repository checks, backend 436 unit tests, 849 in workerd and 21 on Node.js, Angular 739, workloads 2, build, bundle, smoke 14/14, backup rehearsal 18/18, bootstrap rehearsal 10/10, Node.js host rehearsal 15/15, demo browser tests 23 and browser tests 246.
- **Not proven:** the worker's view on Today, the company's derogations, the yearly counts, a specialist's reading, physical phones and a deployed installation.

**Results: the company's working-time arrangements, 6 December 2026** — [ADR 0044 amendment](adr/0044-working-time-advice.md#amendment-the-companys-working-time-arrangements-6-december-2026), accepted, migration `0076`. Local only, synthetic workers, entries and arrangements; nothing is sent anywhere. Linux container, Node 22, merged with `origin/main` at `fe5b016`.

- **Rules:** `frontend/src/app/shared/working-time.spec.ts`, 4 new tests and one extended (20 in all): a recorded 9-hour day notes days above 9 hours, not 8, and 8 stays the threshold before it starts; a voluntary overtime agreement is named on the 8- and 40-hour notes, and one that ended before the week is not; a week of 39 hours is noted above a 38-hour company week and not without it; Saturday work is noted with or without a Saturday agreement; the daily totals give no note for four 9-hour days under a 9-hour day.
- **API:** `backend/test/worker/working-time-arrangements-api.test.ts`, 4 tests: a normal week and an overtime agreement are added, listed, replayed with 200 and `409 mutation-reused` under another body, each with an audit event without the reference; a missing or misplaced worker, a 40-hour week, minutes on an agreement, an end before the start, a 161-character reference, an unknown worker and an unknown kind are `422` with the field; supervisors read the company's choices only and are refused changes, employees get 403 and anonymous calls 401; removal answers 200 then 404, with an audit event that still names the kind and the worker. `privacy-api.test.ts` finds the agreement in the worker's export (`workingTimeAgreements`), `erasure-api.test.ts` finds it deleted after erasure; the OpenAPI contract and conformance tests pass.
- **Screens:** `working-time-arrangements.spec.ts` (2 tests: the list with where each document is kept; adding a Saturday agreement for an active worker sends no minutes and a trimmed reference) and `working-time-notes.spec.ts` (one new test: a 9-hour day, the worker's own overtime agreement and another worker's Saturday agreement word the notes).
- **Browser:** `tests/e2e/working-time.spec.ts` records a Saturday agreement from **Settings** and passes Axe on mobile and desktop; `demo-guide.demo.ts` reads, in Dutch, the general Saturday note as a supervisor and the Gent worker's two agreements and the note naming his Saturday agreement as the administrator.
- **Demo:** `npm run demo:snapshot` passed every self-check, including *working-time arrangements: a Saturday worked under a recorded Saturday agreement*: 4,027 rows in 79 tables as 69 statements.
- **First download:** 299.07 of 300.00 kB, unchanged; the page is a lazily loaded administrator route.
- **Full check:** the first `CHECK_PORT_OFFSET=820 npm run check` stopped on the format of the demo guide test, the second on the notes' page test, which did not answer the new arrangements request (the other failures in that run came after it in the same test module); with both fixed, it passed every step in 448 s with 4 jobs: format, lint, type checks, repository checks, backend 436 unit tests, 853 in workerd and 21 on Node.js, Angular 747, workloads 2, build, bundle, smoke 14/14, backup rehearsal 18/18, bootstrap rehearsal 10/10, Node.js host rehearsal 15/15, demo browser tests 24 and browser tests 254.
- **Not proven:** the yearly counts of overtime and Saturday hours, the 10-hour day of art. 20, § 2, the worker's view on Today, a specialist's reading, physical phones and a deployed installation.

**Results: the yearly counts of royal decree no. 213, 6 December 2026** — [ADR 0044 amendment](adr/0044-working-time-advice.md#amendment-the-yearly-counts-of-royal-decree-no-213-6-december-2026), accepted; no API, migration or permission change. Local only, synthetic workers and entries; nothing is sent anywhere. Linux container, Node 22, on top of `origin/main` at `5fc1007`.

- **Rules:** `frontend/src/app/shared/working-time.spec.ts`, 5 new tests (25 in all): a week of four 10-hour days and a 6-hour Friday counts 8 hours (the daily excess, larger than the weekly 6) with four days above 9h30, and five 8-hour days with 4 hours on Sunday count 4 (the weekly excess); Saturday hours count against 96 and 180 but not as extra hours; a recorded 9-hour day halves that week's count and leaves no long day; a week across New Year counts in the year of its Thursday while its Saturday counts by its own date; workers are merged across weeks, ordered by the hours counted, and one with nothing counted is left out.
- **Screen:** `frontend/src/app/pages/yearly-hours.spec.ts`, 2 tests: about 49 weekly reads with at most 4 at once, a worker with a 12-hour Thursday and 6 Saturday hours shown against 96 and 180 with the long day, the summary and the source, no button and a year chooser with two years; a failed read shows the error.
- **Browser:** `tests/e2e/working-time.spec.ts` opens **Yearly hours (construction)** from **Hours** and passes Axe on mobile and desktop; `demo-guide.demo.ts` finds, in Dutch, the Gent worker's Saturday hours against 96.
- **Demo:** `npm run demo:snapshot` passed every self-check: 4,027 rows in 79 tables as 69 statements.
- **First download:** 299.07 of 300.00 kB (80.84 kB with Brotli); the page and its texts load only with the administrator routes.
- **Full check:** `CHECK_PORT_OFFSET=820 npm run check` passed every step in 418 s with 4 jobs: format, lint, type checks, repository checks, backend 436 unit tests, 853 in workerd and 21 on Node.js, Angular 754, workloads 2, build, bundle, smoke 14/14, backup rehearsal 18/18, bootstrap rehearsal 10/10, Node.js host rehearsal 15/15, demo browser tests 25 and browser tests 256.
- **Not proven:** which of the hours counted were extra hours under art. 7, § 1 rather than another derogation; the 360 hours of art. 25bis; the 10-hour day of art. 20, § 2; the worker's view on Today; a specialist's reading, physical phones and a deployed installation.

## EV-f3b374f7-a18e-45e9-a0f0-f0606c670f43

**Company choices**

**Gate** — Owner items 52, 55, 58, 59, 60 and 61 ([ADR 0045](adr/0045-company-choices.md), accepted 6 December 2026)

**Required evidence** — An administrator-only page where each choice shows its question, law, default (the careful reading), options, who can answer it and when and by whom it last changed; a versioned, audited, idempotent PUT that refuses supervisors and employees; choices change advice, wording and defaults and never block; the declaration of works reads the counting choice from a new rule version; archived invoice images outlive the receipt retention and erasure.

**Owner** — Engineering

**Results: first slice, 6 December 2026** — Migration `0071_company_choices.sql`; [ADR 0045](adr/0045-company-choices.md), accepted 6 December 2026. Local only, synthetic data. Linux container, Node 22, merged with `origin/main`.

- **Domain:** `backend/test/domain/company-choices.test.ts` (validation, changed cards, archive year end) and `declaration-of-works.test.ts` (version 3: every level counts by default, direct-only evaluates one level and names the choice; version 2 unchanged up to 5 December 2026).
- **API:** `company-choices-api.test.ts`, 5 tests: defaults for an administrator, names hidden from supervisors, employees refused on GET, supervisors and employees refused on PUT; validation per field (`422` with the field); a replayed save returns the stored version and a stale version `409`; the audit event names the changed cards; turning the invoice archive on keeps approved receipt images past the receipt retention, approval sets the keep-until date and turning it off keeps existing dates. `declaration-of-works-api.test.ts` adds a version 3 test reading the company's counting choice.
- **Screens:** `company-choices.spec.ts` (4 tests), and updated specs for settings, withholding checks (evidence reminder, kept years) and the official attendance page's agency advice.
- **Browser:** `tests/e2e/company-choices.spec.ts` (keyboard, no horizontal overflow on mobile, Axe, save and reset; a supervisor is refused), `tests/e2e/shell.spec.ts` (reached from Settings under **More**, in the accessibility loop) and `demo-guide.demo.ts` (the demo company's ten years and evidence reminder, in Dutch).
- **Demo:** `npm run demo:snapshot` passed every self-check: 4,039 rows in 78 tables, including *a company choice away from its default*.
- **First download:** 298.95 of 300.00 kB (80.88 kB with Brotli), unchanged; the page is a lazily loaded administrator route.
- **Full check:** the first `CHECK_PORT_OFFSET=400 npm run check` stopped on the version 2 declaration-of-works API tests, which ran on 10 December 2026 and so met version 3, and on the release notes not listing the feature; the tests were pinned to 5 December with a new version 3 test, and the feature listed as partly done. After merging `origin/main` on 6 December 2026, a second run failed on one lint rule in that test and on a frontend build file removed under the backend tests while both ran at once; with the lint fixed, `CHECK_PORT_OFFSET=400 npm run check` passed every step in 540 s with 4 jobs: format, lint, type checks, repository checks, backend 428 unit tests, 819 in workerd and 21 on Node.js, Angular 692 in 104 files, workloads 2, build, bundle, smoke 14/14, backup rehearsal 18/18, bootstrap rehearsal 10/10, Node.js host rehearsal 15/15, demo browser tests 22 and browser tests 236.
- **Not proven:** a specialist's reading of each choice, regional permit fields (item 57), a shared phone (item 63), physical phones and a deployed installation.

**Results: withholding checks deleted after the chosen years, 6 December 2026** — Migration `0072_withholding_check_retention.sql`; [ADR 0045 implementation note](adr/0045-company-choices.md#implementation-note-withholding-checks-deleted-after-the-chosen-years-6-december-2026). Local only, synthetic data. Linux container, Node 22, merged with `origin/main`.

- **Domain:** `backend/test/domain/withholding-checks.test.ts`, 4 new tests: kept until 31 December of the year the chosen years later, deleted from 1 January after and never on 31 December, the cutoff the same on every day of a year, years lowered and raised.
- **Worker:** `withholding-retention-api.test.ts`, 8 tests: seven years by default with audit events deleted and the sweep recorded with counts only while no other period is set; the boundary across midnight in Europe/Brussels (a check at 00:30 on 1 January, still 31 December in UTC, is kept); a second run deletes and records nothing; years changed on Company choices take effect at the next run and saving deletes nothing; a company's latest check naming an active project is kept, older ones go, and it goes once the project is archived; 100 a night, then the remaining 5; an erased member's checks go after their years and the member stays erased, and no export holds a check; the preview's 30 counts and its refusal of supervisors, employees and anonymous requests. No evidence file exists to delete: a check's evidence is a reference text. Existing retention, ended-record, erasure and privacy tests pass unchanged.
- **Screens:** `company-choices.spec.ts`, 3 new tests (7 in all): the rule and the count for the stored years, the count updated as the years are typed without a request, no count when the preview is refused. Browser: `tests/e2e/company-choices.spec.ts` checks the card's text and the field's description; `demo-guide.demo.ts` types eight years and sees one check named.
- **Demo:** `npm run demo:snapshot` passed every self-check, including *a withholding check of nine years ago, kept under ten years and deleted under eight*: 4,041 rows in 78 tables.
- **First download:** 298.95 of 300.00 kB (80.91 kB with Brotli); the card is in the lazily loaded Company choices route.
- **Full check:** `CHECK_PORT_OFFSET=1000 npm run check` passed every step in 454 s with 4 jobs: format, lint, type checks, repository checks, backend 432 unit tests, 827 in workerd and 21 on Node.js, Angular 696, workloads 2, build, bundle, smoke 14/14, backup rehearsal 18/18, bootstrap rehearsal 10/10, Node.js host rehearsal 15/15, demo browser tests 22 and browser tests 236.
- **Not proven:** the legal retention period (none is known), a backlog of thousands of checks measured in the capacity workload, a deployed installation.

**Results: invoices for a period, 6 December 2026** — [ADR 0045 implementation note](adr/0045-company-choices.md#implementation-note-invoices-for-a-period-6-december-2026). Local only, synthetic data. Linux container, Node 22, merged with `origin/main`.

- **Unit:** `frontend/src/app/shared/zip.spec.ts` (5 tests: CRC-32 check value, entries stored byte for byte with UTF-8 names and read back through the central directory, an empty archive, DOS time, unsafe and repeated names refused) and `invoice-export.spec.ts` (4 tests: SHA-256 as the server records it, file names, match and every problem, the index CSV with formula neutralising). A zip written by the writer was also read by Python's `zipfile` (`testzip` clean) and Info-ZIP `unzip -t` (no errors).
- **API:** `backend/test/worker/invoice-export-api.test.ts`, 5 tests: approved receipts only, with a recorded SHA-256 equal to the hash of the bytes the image route serves and no object key; the archive day once the archive is on; 205 receipts paged 200 + 5 by day and id with one `invoices.export` audit event holding the period and count; supervisors and employees 403, no session and a customer's session 401, and nothing audited for them; invalid periods and cursors 422.
- **Screens:** `invoice-export.spec.ts` (6 tests: the archive state, a zip with the files and index, a changed file still in the zip and named on screen with no-file-kept beside it, paging and a missing file, all matching, an empty and a too-large period, the server's refusal), and link checks in `company-choices.spec.ts` and `expense-receipts.spec.ts` (not shown to a supervisor).
- **Browser:** `tests/e2e/invoice-export.spec.ts` on a phone and a laptop: a worker's receipt approved by the supervisor, the supervisor refused the page, the administrator reaching it from the receipts page, downloading the zip, the original PNG and an index line with both hashes and `yes` in it, Axe clean, and the link on the archive card.
- **First download:** 298.97 of 300.00 kB (80.84 kB with Brotli); the page and the ZIP writer are a lazily loaded administrator route.
- **Demo:** no demo data changed: the demo company's two approved receipts are in the export (with their photos on a local demo; listed as `no-file-kept` on the public demo, which stores no receipt photos), so no new snapshot.
- **Full check:** after merging `origin/main` (with the withholding-check retention), `CHECK_PORT_OFFSET=900 npm run check` passed every step in 350 s with 4 jobs: format, lint, type checks, repository checks, backend 432 unit tests, 832 in workerd and 21 on Node.js, Angular 711 in 107 files, workloads 2, build, bundle, smoke 14/14, backup rehearsal 18/18, bootstrap rehearsal 10/10, Node.js host rehearsal 15/15, demo browser tests 22 and browser tests 238.
- **Not proven:** a supplier name and invoice number (not recorded on a receipt), a period near the 500 MB device limit, physical phones and a deployed installation.

**Results: what a worker's phone shows, 6 December 2026** — Migration `0074_worker_screen_choices.sql`; [ADR 0045 amendment](adr/0045-company-choices.md#amendment-what-a-workers-phone-shows-6-december-2026), decision [D-04c1984a-dd08-4bad-bc78-7ce523cd99e0](decisions-details.md#d-04c1984a-dd08-4bad-bc78-7ce523cd99e0). Local only, synthetic data. Linux container, Node 22, merged with `origin/main` at `cb4a1c9`.

- **Domain:** `backend/test/domain/company-choices.test.ts`: the six choices default off, a page that sends none keeps the stored values, the workerScreens card is stamped when one changes, and the phone's flags follow the values.
- **API:** `backend/test/worker/worker-screens-api.test.ts`: the flags on `/me/day` off by default and on after an administrator saves them; supervisors and workers refused on PUT and workers on GET; validation, a stale version refused with 409, an older page keeping the values, the audit event; receipts to follow and open snags per site; replays accepted with every choice off (a receipt answered as replayed, a time-off request not duplicated, a trip replayed, a snag accepted); the week's hand-in on `/me/time`. `company-choices-api.test.ts` extended.
- **Screens:** Today's cards follow the choices (defaults, an old cached day without flags, all on, a site without open snags, receipts to follow, order under the time card, the footer), and specs for the connection line (offline and online events, stale answers ignored), work orders, trips (no CSV for a worker), crew messages, permits, time off (requests decided in the last 60 days), plan (three shifts, six weeks of days off, no revision line), safety (ending, ended), the receipt page (correcting with the choice off), the hand-in rule and an offline start's site; 735 frontend tests.
- **Browser:** `tests/e2e/worker-today.spec.ts` on a phone and a laptop: with the defaults no extra card, no connection line, Axe clean, and Start work one tap at the same place after Start, Stop and Start; with the choices on the cards appear and Start stays where it was; offline, the connection line says so and goes when the phone is back. Tests of worker features switch the choices on first; the vehicles test downloads the CSV as the administrator and checks that a worker has none; the shell tests expect no connection line while the service answers.
- **Page height** at 390 × 844 with the demo company (before: `origin/main`; after: this change), whole page: Dries Aerts 3,222 px → 2,797 px with the demo's choices on and 2,141 px with a new installation's defaults; Lien Martin 3,127 → 2,859 → 2,425 px; Wim Hermans 2,181 → 1,883 → 1,445 px. Start work moved up from 419 px to 367 px from the top (451 → 399 px for Wim).
- **Demo:** `npm run demo:snapshot` passed every self-check: 4,041 rows in 78 tables, with all six choices on.
- **First download:** 299.07 of 300.00 kB (80.84 kB with Brotli), up 0.10 kB.
- **Full check:** after the merge, the first `CHECK_PORT_OFFSET=1300 npm run check` stopped on formatting (3 files) and 2 lint errors in the new API test; after fixing them it passed every step in 369 s with 4 jobs: format, lint, type checks, repository checks, backend 436 unit tests, 848 in workerd and 21 on Node.js, the workload, backup rehearsal (18/18), bootstrap (10/10), Node.js host (15/15), smoke (14/14), the demo walk (22), 735 frontend tests, the bundle and 244 browser tests.
- **Not proven:** a worker-side "due" safety state (the phone has no due data), physical phones and a deployed installation. With the defaults Dries's Today is still about two and a half screens.

**Results: a bare worker's Today locked in, 6 December 2026** — [ADR 0045 amendment](adr/0045-company-choices.md#amendment-what-a-workers-phone-shows-6-december-2026). Local only, synthetic data. Linux container, Node 22, at `origin/main` `272420d`, run on a Sunday.

- **Browser:** `tests/e2e/worker-today-bare.spec.ts` (3 tests per project): the seeded worker with only five published shifts from today (no work order, vehicle, crew message, permit, safety record, CIaO duty, receipt or absence; all six worker-screen choices off). Today's top-level sections by accessible name are exactly **Working time** and **Your plan**, under the greeting and date; the time card shows the status, the planned site and Start work; the plan lists three shifts and **Show all 5 shifts**; no connection line; the footer "Development build with synthetic data only." shows, as the browser tests run a development build (local sign-in); Axe clean. "Hand in this week" shows only once the day has hours, so never before checking in; after checking out it follows the rule (today is the last planned day of the week only on a Sunday). With the choices switched on, the same comparison failed listing Snag list, Expenses and Time off, as intended. `--repeat-each 3` on both projects with `worker-today.spec.ts`: 36 passed.
- **Positions and page height** (both projects alike; page height before checking in, with the development footer): 390 × 844: Start work top 399 px, bottom 463 px, Stop work top 351 px, page 980 px. 360 × 640: Start work top 399 px, bottom 463 px, Stop work top 351 px, page 1,077 px. Start is fully on the first screen at both sizes and comes back to 399 px after Stop.
- **Finding:** Stop work is 48 px higher than Start work at both sizes. While off, "Change site" wraps under the site name as a 44 px line, which the working state does not have. The test checks that Stop is on the first screen and never below Start; not fixed, as keeping both in one place means moving "Change site" or the buttons, a design choice. Fixed the same day by the owner's decision; see the next results.
- **Full check:** `CHECK_PORT_OFFSET=1400 npm run check` passed every step in 382 s at `272420d` (250 browser tests); after merging `origin/main` at `7b3b2da` it passed again in 405 s with 4 jobs: format, lint, type checks, repository checks, backend 436 unit tests, 849 in workerd and 21 on Node.js, the workload, backup rehearsal (18/18), bootstrap (10/10), Node.js host (15/15), smoke (14/14), the demo walk (23), 739 frontend tests, the bundle (299.07 kB) and 252 browser tests.

**Results: Start and Stop in one place, 6 December 2026** — Owner decision noted in [D-04c1984a-dd08-4bad-bc78-7ce523cd99e0](decisions-details.md#d-04c1984a-dd08-4bad-bc78-7ce523cd99e0); [ADR 0045 amendment](adr/0045-company-choices.md#amendment-what-a-workers-phone-shows-6-december-2026). Local only, synthetic data. Linux container, Node 22, at `origin/main` `3bc8fbe`.

- **Change:** the working-time card puts the main buttons (Start work; or Take a break or Resume work beside Stop work) directly under the status line, above the site name, its address, **Change site** or **Choose the site**, **Planned today** and the CIaO link. The notices (waiting actions with **Send now**, refused actions, no device store), the site chooser, the day's hours and **Hand in this week** were already below the buttons and stay there. DOM, reading and Tab order follow: status, action, where.
- **Angular:** `time-card.spec.ts` checks the order off (status, Start work, the site line, Change site; the address before the CIaO link) and while working (status, Take a break, Stop work before the site line).
- **Browser:** `tests/e2e/worker-today-bare.spec.ts` now requires Stop work's top to equal Start work's top within 1 px at 390 × 844 and 360 × 640, Resume work and Stop work at that top on a break, Stop at that top after resuming, and Start back at that top after checking out. With `worker-today.spec.ts`, `keyboard.spec.ts` and `time.spec.ts`: 32 passed on both projects.
- **Positions and page height** (both projects alike; page height before checking in, with the development footer): 390 × 844: Start work top 281 px, bottom 345 px, Stop work top 281 px, page 980 px. 360 × 640: Start work top 281 px, bottom 345 px, Stop work top 281 px, page 1,077 px. Before: Start 399 px, Stop 351 px; the page height is unchanged.
- **Full check:** `CHECK_PORT_OFFSET=1500 npm run check` passed every step in 396 s at `origin/main` `3bc8fbe` with this change: format, lint, type checks, repository checks, backend 436 unit tests, 849 in workerd and 21 on Node.js, the workload, backup rehearsal (18/18), bootstrap (10/10), Node.js host (15/15), smoke (14/14), the demo walk (23), 740 frontend tests, the bundle (299.07 kB, 80.84 kB with Brotli, unchanged) and 252 browser tests.

## EV-e30601db-be86-441d-8749-c28343d3425c

**Site diary**

**Gate** — [BC7](belgian-construction-plan.md#ticket-bc7)'s first slice ([ADR 0051](adr/0051-site-diary.md), accepted by the agent on 6 December 2026)

**Required evidence** — A day per site assembled in the browser from records Flie already keeps, with what was not recorded labelled; only the weather and a note stored, versioned, replay-safe and audited without the text; administrators for every site and a site's supervisors for the days they supervise it, 403 for workers and 404 for other sites and ids; plan retention, erasure under the former-member label and the person's export; a lazily loaded page on a phone and a laptop with Axe; demo data and the demo guide.

**Owner** — Engineering

**Results: first slice, 6 December 2026** — Migration `0084_site_diary.sql`. Local only, synthetic data. Linux container, Node 22, on the branch's base `b8018b5`, run on a Sunday.

- **Domain:** `backend/test/domain/site-diary.test.ts`, 6 tests: days up to today, the write window of today and the six days before, trimming and refusals (unknown weather, a note that is not text or over 1 000 characters), equal and empty content, and the sessions at a site that started in the local day, in order.
- **API:** `backend/test/worker/site-diary-api.test.ts`, 7 tests: the day's sessions with names and employers, a break subtracted, a pending start linked to the site later counted, another site's and the day before's sessions left out; 404 for the yard (not supervised), an unknown and a malformed id and a day before the supervisor's assignment; 403 for a worker, 401 without a session, 422 for a future, missing or impossible day; an archived site read-only (409 on write); a write, a replay answered 200 without a new version, a stale version 409 `stale-version`, the next version by the administrator, two audit events with the weather and the note's length and never the text; 404 for another site and an unknown id on write, 403 for a worker, 422 `diary-window` for seven days back and 200 for six, 422 for a future day, an empty first entry, an unknown weather, a note too long and a negative version, with exactly one entry stored; the entry in the author's export. `retention-records-api.test.ts`: an entry before the plan cutoff deleted with its audit event, one on the cutoff day kept, the sweep recording `siteDiaryEntries: 1`. `privacy-api.test.ts`: the new `siteDiaryEntries` section in the export, without another member's entry.
- **Screens:** `frontend/src/app/shared/site-diary.spec.ts` (4 tests: per person and per employer with an open session, assigned without time, the day's orders, photos and snags by the company's local day, unreadable lists as null, hours as `H:MM`) and `pages/site-diary.spec.ts` (3 tests: the assembled day with *assigned without time*, *no work order*, *snags could not be read* and the deliveries line; a save sending the version shown; a read-only day).
- **Browser:** `tests/e2e/site-diary.spec.ts` on a phone and a laptop (4 passed): Sam opens **Site diary** from the site page, Axe clean before and after saving rain and a note, the day before empty, the yard's diary refused, the administrator reading the same entry; a worker has no diary. The supervisor's accessibility loop in `accessibility.spec.ts` now includes the diary in English, Dutch and French. `demo-guide.demo.ts`: Tom Wouters steps back to the last working day at Appartementen Mechelen and reads the rain and the note, the crew's hours and the deliveries line (passed).
- **Demo:** `npm run demo:snapshot` passed every self-check, including *site diary notes on the two last working days at the Mechelen flats*: 4,033 rows in 80 tables.
- **First download:** 299.07 of 300.00 kB, unchanged; the page is a lazily loaded supervisor route.
- **Full check:** `CHECK_PORT_OFFSET=600 CHECK_JOBS=3 npm run check` on a machine shared with three other agents (load average 40 to 58 on 4 cores) passed every step but the browser tests in 1,839 s: format, lint, type checks, repository checks, backend 444 unit tests, 863 in workerd and 21 on Node.js, the workload, backup rehearsal (18/18), bootstrap (10/10), Node.js host (15/15), smoke (14/14), the demo walk (26), 772 frontend tests and the bundle (299.07 kB, 80.92 kB with Brotli, unchanged). The browser tests took 22.6 minutes: 161 passed, including the site diary's 4, and 67 failed on timeouts (a heading not visible in 5 s, tests at the 30 s limit) across unrelated files, with 32 not run. `npx playwright test --last-failed` with two workers, once the load fell to about 25, then passed all 99. Two earlier runs under the same load stopped on timeouts in unrelated backend, frontend and demo tests, and on a lint error in `site-diary.spec.ts`, since fixed.
- **Not proven:** an inspector's or a specialist's view of what a diary should hold, the inspection dossier, physical phones and a deployed installation.

## EV-e98d312a-70d7-4041-b144-86db7efcf012

**Working with another company's crew**

**Gate** — Ticket [BC26](belgian-construction-plan.md#ticket-bc26), accepted by the owner on 5 December 2026; [ADR 0047](adr/0047-another-companys-crew.md), accepted by the agent on 6 December 2026; amendment of 7 December 2026 accepted by the agent

**Required evidence** — An own employee planned on a site whose project has a chain recorded without the own company raises one question per worker and site on the Plan page, with art. 32 of the Act of 24 July 1987; another employer's or an agency's worker, a site without a project and a project without a recorded chain raise nothing; adding the company to the chain removes the question; the plan still publishes; nothing is stored and no permission changes. Lending notes ([ADR 0047 amendment](adr/0047-another-companys-crew.md#amendment-lending-notes-6-december-2026)): administrators record, correct and remove a note with a version check; supervisors and workers are refused; another employer's worker and moving a note to another worker are refused; a replay returns the note; the audit holds no worker, company, days or reference; a note covering the planned days answers the question; the person's export lists it, erasure unlinks it and the nightly run deletes it after its period.

**Owner** — Engineering

**Results: first slice, 6 December 2026** — No migration; [ADR 0047](adr/0047-another-companys-crew.md). Local only, synthetic data. Linux container, Node 22.

- **Rules:** `frontend/src/app/pages/lending-rules.spec.ts`, 4 tests: one question per own employee and site with first and last day and the count; nothing once the own company is in the chain, or with an empty or unread chain; the engagement in force each day decides (a worker moved to the plasterer the next day raises one day only); only the chains of projects where an own employee is planned are read.
- **Screen:** `frontend/src/app/pages/plan-lending.spec.ts`, 3 tests: the question with the days and art. 32 and no button; nothing once the own company is in the chain; nothing while no chain is recorded.
- **Browser:** `tests/e2e/lending.spec.ts` on desktop and mobile Chromium, 2 passed: the question shows on **Plan** for a new own worker on a new project whose chain holds only the client, with no Axe violations and no button; after the company is added to the chain and the page reads the chain again, the question is gone.
- **Demo:** `npm run demo:snapshot` passed every self-check, including *the school chain without the company, so the plan asks about lending*: 4,033 rows in 79 tables.
- **First download:** 299.07 of 300.00 kB (80.80 kB with Brotli); the section is in the lazily loaded Plan route.
- **Full check:** `CHECK_PORT_OFFSET=200 npm run check` passed every step in 963 s with 4 jobs: format, lint, type checks, repository checks, backend 438 unit tests, 855 in workerd and 21 on Node.js, Angular 772, workloads 2, build, bundle, smoke 14/14, backup rehearsal 18/18, bootstrap rehearsal 10/10, Node.js host rehearsal 15/15, demo browser tests 25 and browser tests 258.
- **Not proven:** a specialist's reading of art. 32 and of the wording; whether a company that subcontracts reads the question as noise; physical phones and a deployed installation.

**Results: lending notes, 6 December 2026** — Migration `0087_lending_notes.sql`; [ADR 0047 amendment](adr/0047-another-companys-crew.md#amendment-lending-notes-6-december-2026), accepted by the owner under [D-a7dc4e58-4870-44b3-b4a6-34c460e02b19](decisions-details.md#d-a7dc4e58-4870-44b3-b4a6-34c460e02b19). Local only, synthetic data. Linux container, Node 22.

- **Domain:** `backend/test/domain/lending-notes.test.ts`, 4 tests: one borrower (employer or a company number checked modulo 97), ordered days, a reference only with its kind, and the retention cutoff (the ended-record period, or five years).
- **API:** `backend/test/worker/lending-notes-api.test.ts`, 11 tests: recorded for an own worker and audited with the note's id and version only (no worker, company, days or reference); a company number instead of an employer, never both or neither, and an unknown field such as free text is not stored; another employer's worker (`not-own-employee`), a day before the engagement, the own company as borrower, unknown worker and employer refused; moving a note to another worker refused (422); correction and removal against the version read, stale versions refused (409); a replay returns the same note, a reused id is refused; the site's supervisor and the lent worker refused for reading and every change, anonymous 401; the note in the lent worker's export and not in another's; erasure removes the link and keeps the company facts; the nightly run deletes a note five years after its last day without a period, and after the ended-record period once set. `privacy-api.test.ts` now expects the `lendingNotes` section.
- **Rules and screen:** `lending-rules.spec.ts`, 1 new test (open days counted against the worker's notes; another worker's or an unlinked note answers nothing); `plan-lending.spec.ts`, 3 new tests (recording a note sends the link and facts, never the name, and the question reads answered; a covering note shows answered with **Correct** and **Remove**; a partly covering note leaves one day open).
- **Browser:** `tests/e2e/lending.spec.ts` on desktop and mobile Chromium: the administrator records a note by company number with a permission reference from the question, with no Axe violations, sees it answered and removes it; the chain step as before.
- **Demo:** `npm run demo:snapshot` passed every self-check, including *a lending note that answers the question for one Leuven worker*: 4,081 rows in 82 tables.
- **Full check:** `CHECK_PORT_OFFSET=100 npm run check` passed every step in 704 s with 4 jobs: format, lint, type checks, repository checks, backend 451 unit tests, 887 in workerd and 21 on Node.js, Angular 806, workloads 2, build, bundle 299.07 of 300.00 kB (80.93 kB with Brotli), smoke 14/14, backup rehearsal 18/18, bootstrap rehearsal 10/10, Node.js host rehearsal 15/15, demo browser tests 25 and browser tests 268. A first run failed on two lint errors in the new spec, fixed before this run.
- **Not proven:** a specialist's reading of art. 32 and of the five-year default; physical phones and a deployed installation.

**Results: the note on the plan, 23 December 2026** ([ADR 0047 amendment](adr/0047-another-companys-crew.md#amendment-23-december-2026-the-note-on-the-plan-and-the-works-council), accepted by the agent). No migration and no change to the API. Local only, synthetic data. Linux container, Node 22.

- **Rules and screens:** `instructions-note.spec.ts`, 3 new tests (grouped per site and employer, own and agency workers left out; silent with a clause on a contract the company is party to or with a chain not read; shown for a site without a project); `plan-lending.spec.ts`, 1 new test (the card, then nothing once the clause is recorded); `project-chain.spec.ts`, 1 new test (the works council only on the contract of a party the company hired).
- **Browser:** `instructions-clause.spec.ts` extended (the card on Plan without an axe violation, the works-council line, and the card's line gone after the clause is recorded), passed on both projects; one new demo test (Brugge named, Mechelen not), passed.
- **Not proven:** that a plan is an instruction in the sense of art. 31; the procedure for informing the works council; a specialist's reading; a deployed installation.

**Review of the merged BC23, BC26, BC28 and BC45 slices, 7 December 2026** — An independent read of the routes, retention, erasure, export, audit and browser rules of these slices. Local only, synthetic data.

- **Fixed:** a correction (`PATCH /lending-notes/{id}`) could move a note's first day to a day without an engagement with the own company, which creation refuses (ADR 0047 amendment: the server checks the engagement on the first day). A new first day is now checked the same way (409 `not-own-employee`). `lending-notes-api.test.ts` adds 1 test, which failed before the fix (200 instead of 409) and passes after it.
- **Added regression test:** `site-coordination-api.test.ts`: a former worker who is both linked as a site's coordinator and named in a lending note is deleted by the ended-record run in one batch, with both links cleared. It passed without a code change.
- **Full check:** `CHECK_PORT_OFFSET=100 npm run check` passed every step in 425 s with 4 jobs: backend 476 unit tests, 918 in workerd and 21 on Node.js, Angular 123 files, e2e 282 passed, smoke, bundle, backup, bootstrap and Node.js host rehearsals.
**Results: the instructions clause and the note on crew messages, 7 December 2026** — Migration `0107_instructions_clause.sql`; [ADR 0047 amendment](adr/0047-another-companys-crew.md#amendment-the-instructions-clause-and-the-note-on-crew-messages-7-december-2026), accepted by the agent. Local only, synthetic data. Linux container, Node 22.

- **Domain:** `backend/test/domain/chain.test.ts`, 2 new tests: the clause, day and reference are read on a contract, cleared when unticked, refused when malformed and never kept on the client; a clause counts only on a contract the company itself is party to (its own, or one it hired), none without the company in the chain.
- **API:** `backend/test/worker/crew-instructions-api.test.ts`, 8 tests: the crew read lists one entry per recipient with the employer and no worker identity; the sender is left out; a supervisor is limited to the sites they supervise (404 elsewhere), workers 403, anonymous 401; only today or tomorrow (422 otherwise); a supervisor gets only the yes-or-no, cannot read the chain or tick the clause (403); ticking with a day and reference is versioned (stale version 409) and audited with `instructionsClause` only; unticking clears the day and reference; a clause between two other companies does not count; a message is still sent without a clause.
- **Rules and screens:** `instructions-note.spec.ts`, 2 tests (counts another company's workers and names each employer once; nothing for own or agency workers, once recorded, or unread); `site-crew-messages.spec.ts`, 3 new tests (the note once with the safety exception and the message still sent; no note once recorded; the chosen day's crew is read and a refusal shows nothing); `project-chain.spec.ts`, 1 new test (the clause recorded with a day and reference against the version read; none for the client).
- **Browser:** `tests/e2e/instructions-clause.spec.ts` on desktop and mobile Chromium, 2 passed: an administrator sees one note naming the plasterer and the safety exception, with no Axe violations, and sends to 4 people; the site's supervisor sees the same note and is refused the read for a site he does not supervise; after the administrator ticks the clause under **Sites**, with no Axe violations, the supervisor's note is gone.
- **Demo:** `npm run demo:snapshot` passed every self-check, including *the art. 31 note: Brugge's roofers without a clause, Mechelen's electrician with one*: 3,763 rows in 85 tables.
- **Full check:** `CHECK_PORT_OFFSET=200 CHECK_JOBS=2 npm run check` passed format, lint, type checks, repository checks, backend 478 unit tests, 924 in workerd and 21 on Node.js, Angular 847, workloads 2, build, bundle 299.07 of 300.00 kB (80.90 kB with Brotli), smoke 14/14, backup rehearsal 18/18, bootstrap rehearsal 10/10, Node.js host rehearsal 15/15 and the demo walk 27/27. The browser suite ran 245 passed and 32 failed with 7 not run, the failures in screens this change does not touch, while three other agents ran their suites on the same machine (an earlier run with 4 jobs also timed out in unrelated backend and demo tests); rerunning the failed and skipped tests gave 38 passed and 1 failed, and that one, which needs the test before it in its file, passed when its whole file was run (4 passed).
- **Not proven:** a specialist's reading of art. 31 and of the wording; whether one clause covering every employer on a site is right for a company; physical phones and a deployed installation.

## EV-e28486dc-ee38-47f8-a479-e5399065b5a4

**Belgian crews working abroad**

**Gate** — [BC28](belgian-construction-plan.md#ticket-bc28), first slice ([ADR 0048](adr/0048-crews-abroad.md), accepted by the agent on 6 December 2026)

**Required evidence** — A site's country, Belgium by default and recorded by administrators only; no Belgian region for a site abroad; one open question per own worker planned on a site outside Belgium without an A1 issued by Belgium valid that day, cleared by recording it; an A1's issuer reaching administrators only; nothing blocks planning.

**Owner** — Engineering

**Results: first slice, 6 December 2026** — Migration `0081_site_country.sql`. Local only, synthetic data. Linux container, Node 22.

- **API:** `site-scope-api.test.ts`, 3 new tests (Belgium by default; the A1 countries accepted and others refused with `unknown-country`; a region refused abroad with `outside-belgium` and cleared when the country moves abroad; supervisors and workers refused), and `ready-check-api.test.ts`, 1 new test (an A1's `issuingCountry` and the site's country for an administrator; no issuer and no reference for a supervisor).
- **Rules and screens:** `ready-check-rules.spec.ts`, 4 new tests (one question for the worker without a Belgian A1 and none for the site; cleared by a Belgian A1 valid that day; an ended, foreign or issuer-less A1 does not clear it; nothing for another employer's worker, a Belgian site or a supervisor's answer without issuers); `ready-check.spec.ts`, 1 new test (the item's text, its dossier link and the note under the list); `site-region.spec.ts`, 1 new test (choosing the Netherlands hides the region and sends `country` with `region: null`).
- **Browser:** `tests/e2e/ready-check.spec.ts`, 1 new test of the acceptance scenario: the administrator records the Netherlands on the site page, plans an own worker tomorrow, sees one open question with no Axe violations, records a Belgian A1 and the question clears on the next read. With `shell.spec.ts`, 38 passed.
- **Demo:** `npm run demo:snapshot` passed every self-check, including *a site in a Dutch town with two own workers planned, one with a Belgian A1 (BC28)*: 4,063 rows in 79 tables.
- **First download:** 299.07 of 300.00 kB (80.84 kB with Brotli); the country select loads with the site page and the rule with the Plan, Obligations and Today pages.
- **Full check:** the first `CHECK_PORT_OFFSET=300 npm run check` failed only on the release notes not listing the feature; listed as partly done. The second passed every step in 1,086 s with 4 jobs: format, lint, type checks, repository checks, backend 438 unit tests, 859 in workerd and 21 on Node.js, Angular 771, workloads 2, build, bundle, smoke 14/14, backup rehearsal 18/18, bootstrap rehearsal 10/10, Node.js host rehearsal 15/15, demo browser tests 25 and browser tests 258.
- **Not proven:** the 24-month count, the replacement note and the link to the official A1 request (not built); whether an A1 covers the site's country (Flie records no destination); a specialist's reading; a deployed installation.

**Results: second slice, 7 December 2026** ([ADR 0048 amendment](adr/0048-crews-abroad.md#amendment-7-december-2026-months-abroad-the-obligations-page-and-worker-questions-for-sites-abroad), accepted by the agent). No migration. Local only, synthetic data. Linux container, Node 22.

- **API:** `ready-check-api.test.ts`, 1 new test (an administrator gets `abroad` with the days planned and worked on a site abroad: a draft shift tomorrow and one 400 days ago, a start at the site and a start linked to it later in an approved week; not a start in Belgium, a voided start, a start in a week not approved, a shift before the window or another employer's worker; a supervisor gets no `abroad`); `compliance-api.test.ts`, 1 new test (a site moved to the Netherlands has `country: 'NL'` and no evaluations for the company or its people, Belgian sites as before, and keeping an evaluation for it is `422 worksiteId outside-belgium`).
- **Rules and screens:** `ready-check-rules.spec.ts`, 2 new tests (no posting, Limosa or A1-to-Belgium question for a worker planned only abroad, the same questions when also planned in Belgium; months per own worker and country, ahead counted, other countries, workers, other employers and days before the window left out, nothing without the days); `ready-check.spec.ts`, the BC28 test extended (the months line, the 24 months of art. 12 and the sentence that it is not Limosa's); `compliance-card.spec.ts`, 1 new test (a site abroad named once with its country and not listed, and no "no active sites" line beside it).
- **Demo:** `npm run demo:snapshot` passed every self-check, including the new *their last two weeks there entered and approved, so the months abroad are counted (BC28)*: 3,855 rows in 85 tables.
- **First download:** 299.07 of 300.00 kB (80.85 kB with Brotli); the count and the note load with the Plan and Obligations pages.
- **Full check:** `CHECK_PORT_OFFSET=300 npm run check` passed every step but the browser tests in 1,373 s with 4 jobs: format, lint, type checks, repository checks, backend 476 unit tests, 918 in workerd and 21 on Node.js, Angular 844, workloads 2, build, bundle, smoke 14/14, backup rehearsal, bootstrap rehearsal, Node.js host rehearsal and demo browser tests 27. Browser tests: 268 passed, 10 failed and 4 did not run, all on mobile Chromium in absences, accessibility, calendar and customers specs, each waiting for a page heading or URL while the container's load average was 30 to 38 from parallel runs. Run again alone (`npx playwright test --project=mobile-chromium` on those four specs and `ready-check.spec.ts`, 2 workers): 29 passed.
- **Not proven:** the replacement note and the link to the official A1 request (not built); whether calendar months touched match how an institution counts a posting's foreseen duration; a specialist's reading; a deployed installation.

**Results: third slice, 23 December 2026** ([ADR 0048 amendment](adr/0048-crews-abroad.md#amendment-23-december-2026-a-possible-replacement-and-the-official-a1-request), accepted by the agent). No migration. Local only, synthetic data. Linux container, Node 22.

- **API:** `ready-check-api.test.ts`, the months test extended (`stays` holds an own worker's first and last day at the site, not another employer's worker's; without the old shift, the first day worked in an approved week counts; a supervisor still gets no `abroad`).
- **Rules and screen:** `ready-check-rules.spec.ts`, 1 new test (a newcomer after a colleague's last day at the same site is asked about, naming only who left last; colleagues side by side, at another site or absent from the answer raise nothing); `ready-check.spec.ts`, the BC28 test extended (the question and the official link).
- **Browser:** `ready-check.spec.ts` on both projects, 10 passed (the link, no replacement question when nobody left, no axe violation); the demo walk, 27 passed (Bram and Wout at Breda, not Jens).
- **Demo:** `npm run demo:snapshot` passed every self-check: 4,126 rows in 107 tables.
- **First download:** 299.45 of 300.00 kB; the texts and the rule load with the Plan and Obligations pages.
- **Suites:** backend in workerd 1,089, Angular 1,043; type checks, lint and repository checks passed. The full browser suite runs on the pull request.
- **Not proven:** that a newcomer in the plan is a replacement in the sense of art. 12 (asked, not decided); the A1 service behind its sign-in; a specialist's reading; a deployed installation.

## EV-195b5a6c-691a-4727-9054-635d1ec264db

**Open ADRs accepted by the agent**

**Results, 6 December 2026** — Accepted by the agent under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](decisions-details.md#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6) and built locally with synthetic data: [ADR 0024 construction catch-up rest](adr/0024-absence-requests.md#proposed-amendment-construction-catch-up-rest-as-its-own-reason-5-december-2026-second-reading) (migration 0078) and its part-time hint, the [ADR 0032 Limosa wording](adr/0032-ready-to-start-check.md#update-6-december-2026-the-rsz-instructions-and-a-proposed-check-on-the-company-as-employer-wording) and the [ADR 0036 signalling authorisation kind](adr/0036-site-permits.md#implementation-note-the-signalling-authorisation-kind-6-december-2026) (migration 0077). Two built ADR 0044 amendments and four third-reading notes were accepted without code changes. Linux container, Node 22, based on `80b4daa`.

- **API:** `absence-requests-api.test.ts`: only an approval of a compensatory-rest request carries `constructionCatchUp`; a non-boolean is `422 boolean`, a refusal or another category `422 not-allowed`; the mark survives a cancellation. `payroll-api.test.ts`: absence days carry the mark. `site-permits-api.test.ts`: a signalling authorisation is stored and listed after migration 0077.
- **Domain:** `site-permits.test.ts` reads the new kind without a name; `payroll.test.ts` lists the new payroll kind last.
- **Screens:** `payroll.spec.ts` (the day moves to `construction-catch-up-rest` with its own code), `absence-review.spec.ts` (the box only on compensatory rest, sent only when ticked; the part-time line only on unpaid leave), `ready-check.spec.ts` (the new Limosa texts; the without-delay line only on today), `site-permit-rules.spec.ts` (lines by region and days, the switch on 1 June 2027, no region recorded) and `site-permits.spec.ts`.
- **Browser:** `tests/e2e/ready-check.spec.ts` updated to the new wording.
- **Demo:** `npm run demo:snapshot` passed every self-check, with a fifth demo permit, a signalling authorisation at the Leuven site. The first run failed its permit count (4 expected); the check now expects 5.
- **Full check:** the first `CHECK_PORT_OFFSET=1600 npm run check` failed on the backend payroll unit test (the new kind) and 4 lint errors in the new ready-check test; after fixing them `CHECK_PORT_OFFSET=1700 npm run check` passed every step in 482 s with 4 jobs: format, lint, type checks, repository checks, backend 437 unit tests, 855 in workerd and 21 on Node.js, the workload, backup rehearsal (18/18), bootstrap (10/10), Node.js host (15/15), smoke (14/14), the demo walk (25), 764 frontend tests, the bundle (299.07 of 300.00 kB, 80.84 kB with Brotli) and 256 browser tests.
- **Fable review:** Fable, the project's specialist reviewer ([D-d511adb2-9424-490a-a640-d6a153b274d6](decisions-details.md#d-d511adb2-9424-490a-a640-d6a153b274d6)), checked the wording against the saved texts and asked for six corrections, all made in English, Dutch and French with their tests ([review](legal-sources.md#fable-review-6-december-2026)). Full check after the corrections: `CHECK_PORT_OFFSET=1800 npm run check` passed every step in 443 s with 4 jobs.
- **Not proven:** that the approval page offers the catch-up choice only for PC 124 manual workers (it shows it on every compensatory-rest request), the signal-person checklist (not built), a specialist's reading of the legal notes, physical phones and a deployed installation. ADR 0044's working-time arrangements amendment stays with the owner because it records a worker's own agreements.

## EV-9e4825ea-c177-467e-a9a0-e2dd715c9347

**Fable review of the older legal wording**

**Results, 6 December 2026** — Fable, the project's specialist reviewer ([D-d511adb2-9424-490a-a640-d6a153b274d6](decisions-details.md#d-d511adb2-9424-490a-a640-d6a153b274d6)), reviewed the legal wording built before 6 December in five read-only parts. Its key quotations were checked again in the saved copies before anything changed, and each verdict is recorded in the [review](legal-sources.md#older-readings-6-december-2026). The corrections were made in English, Dutch and French. Amendments were accepted by the agent: ADRs 0025, 0031, 0033, 0039 and 0044; ADR 0035's article was corrected. No migration. Linux container, Node 22.

- **Domain:** `compliance.test.ts`: both construction attendance obligations read unknown, with reason `ciao-in-law-before-configured-start`, between 1 January 2027 and a later configured start; a start on 1 January 2027 leaves nothing between; below the threshold the day stays not applicable.
- **Screens:**
  - `replacement-days.spec.ts`: the PC 124 days of 2027 and 2028 are offered beside the art. 9 default, never as it.
  - `calendar.spec.ts`: the button picks the decree's day and the hint names it; the agreement's binding line changed.
  - `safety-rules.spec.ts`: site information for every exemption ground; a refresher due before 1 April 2026 gives no date.
  - `chain.spec.ts`: the amount is prefilled only for a main contractor.
  - `dossier.spec.ts`, `site-dossier.spec.ts`, `working-time-notes.spec.ts`, `retention-settings.spec.ts` and `photo-settings.spec.ts`: the new wording.
- **Browser:** `tests/e2e/calendar.spec.ts` and `tests/e2e/site-dossier.spec.ts` updated to the new wording.
- **Full check:** three runs failed before the fourth passed.
  - `CHECK_PORT_OFFSET=1900`: the repository check failed because this entry was not written yet.
  - `2000`: the demo walk still looked for the old Dutch Saturday wording.
  - `2100`: 10 browser tests (5 per project) looked for the old declaration-amount label, the agency, Limosa and retention wording.
  - `CHECK_PORT_OFFSET=2200 npm run check` passed every step in 413 s with 4 jobs: format, lint, type checks, repository checks, backend 438 unit tests, 855 in workerd and 21 on Node.js, the workload, backup rehearsal (18/18), bootstrap (10/10), Node.js host (15/15), smoke (14/14), the demo walk (25), 765 frontend tests, the bundle (299.07 of 300.00 kB; the page texts are lazy chunks) and 256 browser tests.
- **Not changed:** the 2024 cleaning start. Fable reads the chapter as in force on 1 January 2024, but the owner accepted 1 September 2024 for the registration (checklist item 56).
- **Not built:** Fable's proposals for the below-threshold-direct-only path and a `person-on-site` duty under CIAW.
- **Not proven:** a lawyer's reading, the French legal terms against authentic texts, physical phones and a deployed installation.

## EV-45f9f156-15b4-400f-87aa-cd176fd8d870

**Joint committee per staff group (BC29, first slice)**

**Results, 6 December 2026** — [ADR 0050](adr/0050-joint-committee-per-staff-group.md), accepted by the agent for the company setting, migration `0083`. Local only, synthetic values, nothing sent anywhere.

- **Domain:** `backend/test/domain/joint-committees.test.ts` (4 tests): "PC 124", "CP 124" and "124" read as 124, a sub-committee such as 149.01 kept, an empty committee read as "none stated", each malformed field named, replays compared on every field.
- **API:** `backend/test/worker/joint-committees-api.test.ts` (4 tests): dated values listed by staff group and date, a replay answers 200, a reused id with other content `409 mutation-reused`, a second value for the same group and date `409 date-taken`, malformed values `422`, each add and remove audited with the group, committee and date (the remove event written before the delete); supervisors and workers get 403 on read, add and remove, strangers 401.
- **Screens:** `frontend/src/app/shared/joint-committee.spec.ts` (value in force by date, construction scope yes, no or unknown) and `frontend/src/app/pages/joint-committees.spec.ts` (each group today, the note for a committee other than 124, the helper naming no committee for other staff, a value recorded from a date, a taken date explained).
- **Browser:** `tests/e2e/joint-committee.spec.ts`: an administrator opens **Settings → Joint committee**, records "PC 124" for manual workers, sees it listed as 124 with no accessibility violation and removes it; a supervisor gets no page. The demo walk reads the demo company's 124 for manual workers and the helper in Dutch.
- **Demo:** `CHECK_PORT_OFFSET=500 npm run demo:snapshot` passed every self-check, including *joint committee: 124 for manual workers this year, nothing recorded for other staff*: 4,031 rows in 80 tables as 70 statements.
- **Full check:** on a machine shared with three other agents (load average up to 50 on 4 CPUs), `CHECK_PORT_OFFSET=500 npm run check` passed every step except timeouts: the first run failed 16 browser tests on desktop, the second 9 backend tests (each `Test timed out`), the third 61 browser tests (all timeouts); none in the new tests. In the third run every other step passed: format, lint, type checks, repository checks, backend 442 unit tests, 859 in workerd and 21 on Node.js, 770 frontend tests, the workload, backup rehearsal (18/18), bootstrap (10/10), Node.js host (15/15), smoke (14/14), the demo walk (26) and the first download (299.07 kB of 300 kB, 80.89 kB with Brotli, unchanged by this page, which loads with the administrator routes). The browser suite run alone afterwards, `CHECK_PORT_OFFSET=500 npm run e2e`, passed 260 of 260 in 8.3 minutes.
- **Not proven:** the per-engagement worker category and the PC 124 notes shown only for PC 124 manual workers (proposed, waiting for the owner), Fable's review of the helper's wording, physical phones and a deployed installation.

**Results, 16 December 2026 (manual or not, per engagement, owner item 178)** — [ADR 0050 as built](adr/0050-joint-committee-per-staff-group.md#as-built-16-december-2026), accepted by the owner ([D-8decdb08-01de-49df-bb37-6c2b38d7e1bf](decisions-details.md#d-8decdb08-01de-49df-bb37-6c2b38d7e1bf)), migration `0099`. Local only, synthetic values.

- **API:** `backend/test/worker/worker-categories-api.test.ts` (5 tests, passed): unknown by default; an administrator's save with its audit event `engagement.worker-category.set` without the value; a repeat answers the stored engagement and a stale version is `409 stale-version`; an unknown value `422`, an unknown engagement `404`, supervisors and workers `403`, strangers `401`; a supervisor reads only the categories of workers at the sites they supervise (a yard-only worker is not listed), workers `403`; the category is in the person's export and is set back to unknown on erasure.
- **Screens:** `frontend/src/app/shared/joint-committee.spec.ts` (the ADR's acceptance as a helper test: A manual and B other staff with the company on 124 from 1 January 2026, a Sunday in 2027: A *yes*, B *no*; the company value cleared: A *if*, B *no*), `working-time-notes.spec.ts` (the Saturday note plain, with *if*, or the general next step for other staff) and `yearly-hours.spec.ts` (other staff left out with a count, unknown rows with *if*): 18 tests in the three files, passed.
- **Browser:** `tests/e2e/worker-category.spec.ts`: an administrator records a new worker as a manual worker on **Workers** and it stays after a reload, without accessibility violations; a supervisor's save is refused with 403; Robin's Today shows neither choice. The full check's results are recorded with BC42 Part B ([EV-08f9cfbe-01d9-49d9-9712-0bda7a444a51](#ev-08f9cfbe-01d9-49d9-9712-0bda7a444a51)).
- **Not proven:** the safety refresher, payroll, calendar rest days, mobility and weather notes do not read the mark yet; Fable's review of the wording; physical phones.


## EV-20e5db37-fd53-4b7e-8c1e-9d35c3e09ae8

**Working hours from the work rules in planning (BC41, first slice)**

**Results, 7 December 2026** — [ADR 0063](adr/0063-work-rules-hours-in-planning.md), accepted by the agent, migration `0091`. Local only, synthetic values, nothing sent anywhere.

- **Domain:** `backend/test/domain/work-rules-hours.test.ts` (5 tests): the ticket's framework read, absent minutes read as none stated, absent or null hours read as "none stated from this date", each malformed field named (days, window format and order, minutes range, a maximum below its minimum or normal value, reference), replays compared field by field, weekdays stored as a mask.
- **API:** `backend/test/worker/work-rules-hours-api.test.ts` (4 tests): a framework and a later "none stated" listed by date, a replay answers 200, a reused id `409 mutation-reused`, a second value on one date `409 date-taken`, malformed values `422` with the field, each add and remove audited with the date and whether hours are stated, never the reference, the remove event written before the delete; supervisors read but get 403 on add and remove, workers 403 on read and add, strangers 401.
- **Browser logic and screens:** `frontend/src/app/shared/work-rules.spec.ts` (6 tests: the ticket's Tuesday 05:30–14:00 "starts before 06:00", the Saturday, the 10-hour day above 9 h, the week of 53:30 h above 45 h, an end after the window, two shifts of one day added together, no note inside the hours, with nothing recorded or once cleared, the value in force per day, the normal week below 40 given to BC22 until the next value), `frontend/src/app/pages/plan-work-rules.spec.ts` (the notes with the next step and the 1960 Act reminder and no button; the week that fits; nothing shown with no hours or after clearing), `frontend/src/app/pages/work-rules-hours.spec.ts` (the value in force today, the framework sent in minutes, "no hours stated" from a date, a taken date explained, at least one day asked for) and `frontend/src/app/pages/working-time-notes.spec.ts` (the work rules' 34-hour normal week gives the company-week note).
- **Browser:** `tests/e2e/work-rules-hours.spec.ts` on mobile and desktop Chromium: an administrator opens **Settings → Hours in the work rules**, records hours from this week, sees them listed with no accessibility violation, finds **Hours in your work rules** on **Plan** with the 1960 Act reminder and no button, removes the value and the section is gone; a supervisor gets no page. Run with `tests/e2e/shell.spec.ts`: 32 of 32 passed in 2.8 minutes (`CHECK_PORT_OFFSET=100 E2E_WORKERS=2`).
- **Demo:** `CHECK_PORT_OFFSET=100 npm run demo:snapshot` passed every self-check, including *work rules hours: Monday to Friday recorded, next Saturday planned outside them*: 3,767 rows in 86 tables as 76 statements.
- **First download:** 299.07 kB of 300 kB (80.85 kB with Brotli), unchanged: the new code loads with the Plan and administrator routes.
- **Full check:** `CHECK_JOBS=1 CHECK_PORT_OFFSET=100 npm run check` on a machine shared with three other agents (load average up to 50 on 4 CPUs), 29 min 54 s: every step passed except the browser suite (format, lint, type checks, repository checks, backend 479 unit tests, 919 in workerd and 21 on Node.js, the workload, backup rehearsal 18/18, the demo walk 27, frontend 848 tests in 126 files, bootstrap 10/10, Node.js host 15/15, smoke 14/14, first download 299.07 kB of 300 kB). The browser suite passed 238 and failed 40 of 278, all page loads or waits timing out under the load, none in `work-rules-hours.spec.ts`, whose four runs passed. `npx playwright test --last-failed` with two workers then passed 44 of 46, and the remaining two (`expense-receipts.spec.ts` on mobile, the signed-out redirect in `shell.spec.ts` on desktop) passed alone with one worker.
- **Not proven:** fixed hours that differ per day, a note below the daily minimum and the six-month suggestion (not built), a specialist's reading of the wording, physical phones and a deployed installation. (BC22's 1960 Act note on Saturday building work, listed here on 7 December as waiting for checklist item 98, was built on 15 December; see below.)

**Results: amendment, 15 December 2026** — [ADR 0063 amendment](adr/0063-work-rules-hours-in-planning.md#amendment-15-december-2026-the-saturday-note-the-art-14-notice-and-the-sector-window): BC22's Saturday note (`workingTime.next.saturday`, owner decision on item 188, [D-470ba215-7ab8-42d4-859a-212bd28412c4](decisions-details.md#d-470ba215-7ab8-42d4-859a-212bd28412c4)) beside a Saturday outside the work rules; the Work Rules Act art. 14 notice as a reading not yet reviewed (record `lk-a0505f3f-0a2a-4e21-9e85-c0d41919ebbb`); 06:00–19:00 kept only as the demo company's own entry (record `lk-acf396ee-61f0-4885-9c8e-2e95433f5aff`). No migration, no demo data change. Local only, Linux container.

- **Browser logic:** `frontend/src/app/pages/plan-work-rules.spec.ts` now checks the art. 14 line and the Saturday note's 1960 Act text beside the Saturday, and a new test shows no Saturday note for an early start alone. `npm run test:frontend`: 897 passed in 132 files.
- **Browser:** `CHECK_PORT_OFFSET=800 npx playwright test tests/e2e/work-rules-hours.spec.ts tests/e2e/welcome.spec.ts tests/e2e/ready-check.spec.ts`: 18 of 18 passed on mobile and desktop Chromium in 28.5 s. The new assertions in `work-rules-hours.spec.ts` run only when the seeded week has notes (and a Saturday note); the unit test covers them unconditionally.
- **Other steps:** `npm run typecheck`, `npm run lint`, `npm run format:check`, `npm run check:repo` passed; `CHECK_PORT_OFFSET=800 npm run test:backend` passed (544 unit, 982 in workerd, 21 on Node.js). The full `npm run check` was not run.

## EV-9dc75697-383f-44ae-a119-06dc4d8de17a

**Permit reminders by e-mail**

**Gate** — BC16 slice, [ADR 0052](adr/0052-permit-reminders-by-email.md), accepted by the agent on 6 December 2026

**Required evidence** — Off by default; only administrators read or change the setting and the reminder log; the nightly run sends each permit and last day once however often it runs, retries a failure with a new key, finishes a pending send with its own key, leaves out a permit a later one of the same kind continues, and reminds again after an extension; reminders go with their permit; nothing is sent without a configured provider or from a demo; mock provider only.

**Owner** — Engineering

**Results: first slice, 6 December 2026** — Migration `0085_site_permit_email_reminders.sql`. Local only, synthetic data, the `mock` mail provider; nothing was sent to Resend or any real address. Linux container with 4 CPU cores shared with three other agents, Node 22, on top of `b8018b5`.

- **Domain:** `backend/test/domain/site-permit-mail.test.ts`, 6 tests: the selection (today and the period's last day included, an ended permit and a later one excluded, continued by a later permit of the same kind or the same name for another kind), the e-mail text in English, Dutch and French with the advice-only line, and the address taken out of a sender with a name.
- **Application:** `backend/test/application/site-permit-reminders.test.ts`, 4 tests against an in-memory store and the mock provider: off and no provider send nothing; one e-mail to the company's mailbox in its language, not again on a second run; a pending send finished with the same key; at most 20 a night, the rest the next night.
- **Worker:** `site-permit-reminders-api.test.ts`, 9 tests: the setting off by default with `mail` saying whether a provider is configured, saved against its version, a field left out kept, stale `409`, wrong type and empty body `422`, audited with its values; `demo` in a demo; supervisors and workers `403` and anonymous `401` on the setting and the log; nothing sent while off or without a provider; one reminder however often the nightly run runs, with the mock's message id from the send key; a permit continued by a later one left out; a new reminder after an extension; a refused send recorded as `rejected` and sent the next night with a new key and two attempts; reminders deleted with their permit. `site-permits-api.test.ts` updated for the new fields.
- **Screens:** `permit-reminders.spec.ts`, 3 tests (the log with sent and failed rows linked to the site, turning e-mail on against the version, the demo notice). Browser: `tests/e2e/site-permits.spec.ts` adds the administrator reaching the page from Settings, Axe, turning e-mail on and seeing it kept after reload, and a supervisor refused by the API and the route.
- **Demo:** `npm run demo:snapshot` passed every self-check, including *permit reminders by e-mail turned on, with one reminder in the log*: 4,032 rows in 80 tables.
- **First download:** 299.07 of 300.00 kB (80.89 kB with Brotli); the page is a lazily loaded administrator route and its words are in the page catalogues.
- **Full check:** two runs of `CHECK_PORT_OFFSET=700 npm run check` with 4 jobs failed only on timeouts while the machine's load average was 27 to 37 (a frontend working-time test the first time; 37 workerd tests in files this change does not touch, and the workload, the second time); `npm run test:backend` alone then passed (448, 864 and 21). `CHECK_JOBS=1 CHECK_PORT_OFFSET=700 npm run check` passed every step in 791 s: format, lint, type checks, repository checks, backend 448 unit tests, 864 in workerd and 21 on Node.js, workloads 2, Angular 768 in 112 files, build, bundle, smoke 14/14, backup rehearsal 18/18, bootstrap rehearsal 10/10, Node.js host rehearsal 15/15, demo browser tests 25 and browser tests 258.
- **Not proven:** delivery through Resend or any real provider, the e-mail landing in an inbox rather than spam, a deployed installation's cron, and a backlog of more than 20 due permits measured over several nights.


## EV-922f6cb7-1b8d-4169-a303-07955bbf5f13

**Prior notice and safety coordination**

**Gate** — BC23 ([ADR 0046](adr/0046-site-coordination.md), accepted by the agent on 6 December 2026)

**Required evidence** — Facts per site recorded only by administrators against a version and audited without the reference, company or dates; read by the site's supervisor, refused to workers and other supervisors; the advice on the prior notice (arts. 45 to 47) and the coordinator (arts. 4decies, 4undecies, 15 and 16) worked out in the browser, with unknown for a missing fact; nothing refused or filed.

**Owner** — Engineering

**Results: first slice, 6 December 2026** — Local only, synthetic data, migration 0079. Linux container, Node 22.

- **Rules:** `frontend/src/app/pages/site-coordination-rules.spec.ts`, 13 tests: the ticket's 180 m² roof site with a first day on 20 January 2027 gives "send by 5 January, post by 10 January" on ground 1° and a coordinator before 20 January appointed by the execution management; five working days or fewer, no risk activity and a small size give no notice; risk activities not recorded give unknown and name the fact; more than 30 days with more than 20 workers, or more than 500 man-days, give ground 2°; man-days are asked only when days times crew could pass 500; from 500 m² or annex V the principal appoints; one contractor gives no coordinator; recorded notices and appointments clear the advice, and late ones are marked.
- **Screen:** `frontend/src/app/pages/site-coordination.spec.ts`, 4 tests: the advice with its articles, unknown with the missing fact, both cleared once recorded, and the form sending the facts with the version read.
- **API:** `backend/test/worker/site-coordination-api.test.ts`, 8 tests: unknown before the first save, save with version 1, fields kept or cleared, risk activities in the decree's order, audit without reference, company or dates, stale version 409, replay without a change, 16 invalid bodies with the field named, unknown site 404, archived site 409 for a change, supervisor reads own site and gets 404 for another, workers 403, supervisors and workers refused every change, anonymous 401. `backend/test/domain/site-coordination.test.ts`, 5 tests. `backend/test/worker/retention-ended-api.test.ts`: the facts go with an archived site.
- **Browser:** `tests/e2e/site-coordination.spec.ts`, 2 tests on mobile and desktop Chromium: the office records the ticket's example, sees the two days and the coordinator, passes Axe, and recording the notice and the appointment clears both; the supervisor reads without a form; a worker's request answers 403.
- **Demo:** `npm run demo:snapshot` passes "prior notice and coordination facts at three sites: advice due, done, and unknown".
- **Full check:** `CHECK_PORT_OFFSET=100 npm run check` on 6 December 2026: every step passed (backend 863 and 21 tests, frontend 782 tests, workload, rehearsals, smoke, bundle 299.07 kB of 300 kB on the build of the demo snapshot) except the browser tests, where the supervisor's site page overflowed by 73 px on desktop because of the new card's fact list (`tests/e2e/site-dossier.spec.ts`), and `tests/e2e/photos.spec.ts` failed once offline. After the list was made to wrap, `npm run e2e` passed 260 of 260, the photo test included.

**Results: second slice, 6 December 2026: the coordinator as a person already in Flie** — [ADR 0046 amendment](adr/0046-site-coordination.md#amendment-the-coordinator-as-a-person-already-in-flie-6-december-2026), accepted by the project owner under [D-a7dc4e58-4870-44b3-b4a6-34c460e02b19](decisions-details.md#d-a7dc4e58-4870-44b3-b4a6-34c460e02b19); migration 0088. Local only, synthetic data. Linux container, Node 22.

- **API:** `backend/test/worker/site-coordination-api.test.ts`, 6 new tests (14 in all): a worker linked and shown by name, then replaced by a member sent alone, then cleared with the company kept; an unknown, erased or malformed person, a worker id sent as a member and both kinds at once refused with 422 and the field named; the site's supervisor reads the name with both identifiers null, another site 404, the linked worker and other workers 403, supervisors and workers refused every change; the same link replayed without a change, a stale version 409, and the audit event `personLinked: true` without the identifier or name; the link cleared one year after the site was archived and not before, company kept; ended-record retention clearing the link to a former worker and then deleting the worker. `backend/test/domain/site-coordination.test.ts`, 3 new tests (8 in all).
- **Export and erasure:** `backend/test/worker/privacy-api.test.ts`: the person's export has a `siteCoordinatorLinks` section with the site, company, appointment day and last change. `backend/test/worker/erasure-api.test.ts`: erasing a person clears both a worker link and a member link, keeps the company and dates, raises the version, and the erased worker cannot be linked again (422).
- **Screen:** `frontend/src/app/pages/site-coordination.spec.ts`, 2 new tests (6 in all): a supervisor sees "Coordinator to contact on site" with the name and no select; the administrator's select lists workers and active members, not erased ones, a member who is also a worker once, and sends only the record identifier.
- **Browser:** `tests/e2e/site-coordination.spec.ts`: the office links Kim Roofer and passes Axe; the supervisor sees the contact line.
- **Demo:** `npm run demo:snapshot` passes "prior notice and coordination facts at four sites: advice due, done, unknown, and a linked coordinator"; Mechelen's coordinator is linked to the administrator's member record.
- **Full check:** `CHECK_PORT_OFFSET=200 npm run check` on 6 December 2026: every step passed (backend 450 unit, 883 Worker and 21 node-host tests, frontend 804, demo walk 25, browser 268, workload, rehearsals, smoke, bundle 299.07 kB of 300 kB). Two earlier runs failed on a missing field in the rules spec fixture and on an `any` in the export test; both were fixed before this run.

**Results: third slice, 7 December 2026: figures from the plan and the chain, gaps in the ready-to-start check, and the link's retention as a setting** — [ADR 0046 amendment of 7 December 2026](adr/0046-site-coordination.md#amendment-figures-from-the-plan-and-the-chain-and-gaps-in-the-ready-to-start-check-7-december-2026) and [ADR 0012 amendment](adr/0012-record-retention.md#amendment-a-site-coordinators-link-as-a-company-setting-7-december-2026), both accepted by the agent; migration 0106 (0089 before the merge of 23 December 2026). Local only, synthetic data. Linux container, Node 22.

- **Rules:** `frontend/src/app/pages/site-coordination-plan.spec.ts`, 4 tests: three plan windows of 63 days; days, peak crew and man-days of one site (two shifts of one worker on a day are one man-day); companies counted once by company number or name, the company itself added and the client never counted, no chain unknown; a figure differs only when both are known. `ready-check-rules.spec.ts`, 4 new tests: the roof site planned on the day gives a notice gap and a coordinator gap with who appoints, also with an earlier or no recorded start; recording both clears them; unknown or not-indicated advice, no facts, another site's facts or a later recorded start give nothing; a site outside Belgium gives nothing.
- **Screens:** `site-coordination.spec.ts`, 3 new tests: an administrator sees "3 from the plan · 8 typed" and the sentence naming the differing figures while the advice keeps the typed facts; a start typed for later reads the plan from today and says nothing is planned rather than zeros; a supervisor's card reads no plan and shows no figures. `ready-check.spec.ts`, 1 new test: both gaps with their text and the principal as appointer. `retention-settings.spec.ts`, 1 new test: 365 by default, 1 to 365, saved with the version.
- **API:** `ready-check-api.test.ts`, 1 new test: the planned sites' facts in the answer without the notice reference, the coordinator's company or the linked worker, for the administrator and for the supervisor, who gets their own site's only. `site-coordination-api.test.ts`, 1 new test: 365 by default; supervisors and workers refused; 0, 366, 30.5, "30", null and true refused with the field named; the nightly run keeps a link archived 40 days ago under the default and clears it once 30 days are chosen; another period saved later keeps the days; both saves audited with `coordinatorLinkDays`. The retention policy tests expect the new field.
- **Browser:** `tests/e2e/site-coordination.spec.ts` checks the figures on the office's card and their absence on the supervisor's; `tests/e2e/people.spec.ts` checks the 365-day default under Record retention.
- **Demo:** `npm run demo:snapshot` passes "the ready-to-start check reads Leuven's coordination facts for its coordinator gap" and the four-sites check; Basisschool Leuven started two weeks ago with two contractors and no coordinator.
- **Full check:** `CHECK_JOBS=2 CHECK_PORT_OFFSET=100 npm run check` on 7 December 2026, with three other agents' checks running on the same 4-core machine (load average 42 to 54): every step passed (backend 476 unit, 918 Worker and 21 node-host tests, frontend 854, demo walk 27, workload, rehearsals, smoke, bundle 299.07 kB of 300 kB) except the browser tests, where 41 tests timed out at 30 s, mostly on desktop, and 29 did not run. Run again alone with two workers the same afternoon, `npx playwright test --project=desktop-chromium` and `--project=mobile-chromium` passed 141 of 141 each. A first run with four jobs failed only on timeouts (node-host hooks after 10 s, demo walk sign-in after 20 s) under the same load.
- **Merged on 23 December 2026:** the figures beside the typed ones, their rules file and tests, and the demo steps for them were left out, because main already counted the same figures on request (BC37). The gaps, the retention setting and their tests are in main; the setting's migration became 0106.

**Results: annex II's data, 23 December 2026** ([ADR 0046 amendment](adr/0046-site-coordination.md#amendment-the-prior-notices-data-of-annex-ii-23-december-2026), accepted by the agent). No migration and no change to the API. Local only, synthetic data. Linux container, Node 22.

- **Rules and screen:** `prior-notice-items.spec.ts`, 2 new tests (nothing recorded leaves all twelve items missing; facts, address and chain filled in, each company once, never the linked person's name); `site-coordination.spec.ts`, 1 new test (twelve lines, the missing ones marked, the chain read only when asked, the copied text).
- **Browser:** `site-coordination.spec.ts` extended (the list without an axe violation; no button for a supervisor), 6 passed on both projects.
- **Not proven:** the service through which a notice is filed today; whether the main contractor is the *bouwdirectie* meant; a specialist's reading; a deployed installation.

## EV-5435765f-5c05-426d-a68e-f9958474f0f4

**Fable review of the rule check**

**Results, 7 December 2026** — Fable, the project's specialist reviewer ([D-d511adb2-9424-490a-a640-d6a153b274d6](decisions-details.md#d-d511adb2-9424-490a-a640-d6a153b274d6)), reviewed the rule check of 6 December 2026 in four read-only parts; each verdict is in the [review](legal-sources.md#rule-check-review-7-december-2026). Every quotation a correction rests on was checked again in the saved copy before the change, and the corrections were made in English, Dutch and French. No migration; stored values are unchanged (the renamed timing value is not stored). Linux container, Node 22.

- **Domain and API:** `declaration-of-works.test.ts` and `declaration-of-works-api.test.ts`: the reason `below-declaration-threshold` and the timing `before-works-start`; compliance, official-attendance and application tests pass unchanged.
- **Screens:** `safety-rules.spec.ts` (site information for trained workers too; the refresher only for art. 6 grounds; the pre-2022 assumption), `compliance-card.spec.ts` (the own-duty note only where Checkinatwork applies; the art. 31 wording), `yearly-hours.spec.ts` (the first-130 line from the first extra hour; Saturday hours outside the 130), `working-time.spec.ts` and `replacement-days.spec.ts` (a replaced holiday reads not settled), `calendar.spec.ts` (1 November 2026; the PC 124 day of 13 August 2027), `dossier.spec.ts` (the L-1 form).
- **Browser:** `tests/e2e/safety.spec.ts` updated to the new grounds and refresher wording.
- **Demo:** `npm run demo:snapshot` passed every self-check: 3,763 rows in 85 tables as 75 statements.
- **Full check:** the first `npm run check` failed the repository check (this entry's heading in lower case); after the fix `npm run check` passed every step in 475 s with 4 jobs: format, lint, type checks, repository checks, backend 476 unit tests, 916 in workerd and 21 on Node.js, the workload, backup rehearsal (18/18), bootstrap (10/10), Node.js host (15/15), smoke (14/14), the demo walk (27), 847 frontend tests, the bundle (299.07 of 300.00 kB, 80.80 kB with Brotli) and 282 browser tests.
- **Not changed:** the prior-notice result (item 179) and the other questions in items 180 to 190.
- **Not proven:** a lawyer's reading, the French legal terms against authentic texts, physical phones and a deployed installation.

## EV-0c788ed0-ad0b-4b00-a676-0d53bc0e6ca3

**The owner's decisions on the Fable review's questions (items 179 to 190)**

**Results, 8 December 2026** — Built under [D-470ba215-7ab8-42d4-859a-212bd28412c4](decisions-details.md#d-470ba215-7ab8-42d4-859a-212bd28412c4); migrations `0089` (the invoice archive counts from the later of the year paid and the year sent in; existing archive days only grow) and `0090` (the agency-worker ground). Local only, synthetic values. Linux container, Node 22. Fable reviewed the build ([review](legal-sources.md#review-of-the-owners-decisions-as-built-8-december-2026)); its three corrections were made in English, Dutch and French.

- **Domain and API:** `declaration-of-works.test.ts` and `declaration-of-works-api.test.ts` (a prior notice below the amounts reads unknown with "ask your adviser"; ready-mixed concrete too); `company-choices.test.ts` and `company-choices-api.test.ts` (paid 30 December 2026, sent in 4 January 2027: kept through 31 December 2034, deletable from 1 January 2035; migration 0089 grows 2033 to 2034, keeps 2040, leaves no day alone; erasure keeps a file inside its period); `safety.test.ts` and `safety-api.test.ts` (the agency ground stored; a first day per worker and site, the per-worker day unchanged).
- **Screens:** `safety-rules.spec.ts` (an early training reads unknown with its latest date; the agency ground counts under § 3; site information for each site in the lists and the plan), `replacement-days.spec.ts` and `calendar.spec.ts` (the PC 124 day first for a company that recorded 124, the art. 9 day for one under 111), `yearly-hours.spec.ts` and `working-time.spec.ts` (both counts on a recorded 9-hour day), `working-time-notes.spec.ts` (the Act of 6 April 1960 notes), `invoice-export.spec.ts` and `company-choices.spec.ts` (the archive wording).
- **Browser:** `tests/e2e/safety.spec.ts` passed on both projects.
- **Demo:** `npm run demo:snapshot` passed every self-check.
- **Full check:** `npm run check` passed every step in 450 s with 4 jobs: format, lint, type checks, repository checks, backend 476 unit tests, 940 in workerd and 21 on Node.js, the workload, backup rehearsal (18/18), bootstrap (10/10), Node.js host (15/15), smoke (14/14), the demo walk (27), 854 frontend tests, the bundle (299.07 of 300.00 kB) and 282 browser tests.
- **Not changed, as decided:** items 183, 185, 186 and 187; the texts to download list the Brussels erratum, the 2014 agency agreement and the EEA, Swiss and UK agreements.
- **Not proven:** a lawyer's reading, the French legal terms against authentic texts, physical phones and a deployed installation.

## EV-377ea40a-f1b0-427b-94b6-542d278b83c4

**Ground works and utility plans**

**Gate** — BC27 ([ADR 0066](adr/0066-ground-works-and-utility-plans.md), accepted by the agent on 7 December 2026)

**Required evidence** — The office's record per work order saved only by administrators against a version, audited without the reference; findings recorded by the assigned worker or the site's supervisor, offline through the outbox with photos, with a replay creating no duplicate; whom the office told recorded by administrators and supervisors; other workers and other sites refused with 404; export, erasure, storage budget and retention covering the new records; no rule, nothing blocked, no KLIP service called.

**Owner** — Engineering

**Results: first slice, 7 December 2026** — Local only, synthetic data, migration 0093. Linux container, Node 22.

- **Rules:** `backend/test/domain/ground-works.test.ts`, 27 tests: the record trimmed, empty fields as not recorded, a reference too long or on two lines, impossible and future days and a receipt before the request refused; a finding's kind and situation from fixed lists, a distance only for one found elsewhere, in whole centimetres up to 10,000, a note up to 1,000 characters without control characters; whom the office told up to 200 characters, at an instant at most five minutes ahead.
- **API:** `backend/test/worker/ground-works-api.test.ts`, 10 tests: the record saved, resent without a change, 409 on a stale version and 422 with the field named; a supervisor and the assigned worker 403 on the record; a supervisor of another site and a worker not assigned 404, no session 401; a finding replayed returns 200 with the stored one, different content under the same id 409 `mutation-reused`, an inactive worker 404; the report replayed, reused with other content 409, a stale version 409 and a future time 422, a worker 403; photo access, the storage budget counting finding photos, the person's export with `groundFindingsRecorded`, `groundFindingReports` and `groundFindingPhotos`; everything deleted with the order under work-order retention. `backend/test/worker/privacy-api.test.ts` lists the three new export sections.
- **Screens:** `frontend/src/app/shared/ground-works.spec.ts` and `frontend/src/app/pages/ground-works.spec.ts` (3 tests: a worker reads the record without a form, the office's form, a finding recorded offline shows **Waiting to send**); `frontend/src/app/pages/work-orders.spec.ts`: the link **Unexpected cable or pipe?** shows only on a marked order.
- **Browser:** `tests/e2e/ground-works.spec.ts` on mobile and desktop Chromium: the office marks an order and saves the reference; the worker opens the link from Today, goes offline, records a water pipe 40 cm from the plans with a photo, which waits; back online it is sent with its photo; the worker gets 404 on another worker's order; the office sees "1 not reported" on the site page and records whom it told; the server holds exactly one finding; Axe passes on both pages.
- **Demo:** `npm run demo:snapshot` passes "a ground-works order at the Bruges house with two findings, one reported".
- **Bundle:** first download 299.16 kB of 300 kB (80.85 kB Brotli); the page is a lazy chunk of 22.21 kB.
- **Full check:** `CHECK_JOBS=1 CHECK_PORT_OFFSET=400 npm run check` on 7 December 2026. A first run failed only `check:repo`: the feature's Status line did not start with *Partly* and the release notes lacked its row; both were fixed. In the second run every step passed (backend 501 unit, 925 Worker and 21 node-host tests, frontend tests, demo walk, workload, backup, bootstrap and node-host rehearsals, smoke, bundle 299.16 kB of 300 kB) except the browser tests: 259 passed and 23 failed in 10 spec files. The failures were timeouts while signing in or waiting for requests to settle, with a load average of about 35 on 4 cores because other checkouts were running their checks at the same time. Rerun alone with `CHECK_PORT_OFFSET=400 npx playwright test` on those 10 files, including `ground-works.spec.ts`, all 88 tests passed.

**Results: ADR 0069, 16 December 2026** — The KLIP ready-to-start note, the Walloon 24-hour note on a finding and the early-request note ([ADR 0069](adr/0069-ground-works-gap-and-walloon-notice.md), accepted by the owner). Local only, synthetic data, no migration. Linux container, Node 22.

- **Rules:** `frontend/src/app/pages/ready-check-rules.spec.ts`, 6 new tests: a gap for a marked order on a Flemish site with no plans day, linked to the order, and its site no longer listed as ready; cleared once a plans day is recorded; nothing for a Walloon, Brussels or foreign site; an unknown where no region is recorded; an order on a site with no shift that day is read, gaps before unknowns; an answer without orders (a supervisor's, for another site) gives no item. `frontend/src/app/pages/ground-works-notes.spec.ts`, 7 tests: the Walloon note only for Wallonia; KLIP working days leave out weekends, the statutory holidays (Easter Monday, 21 July) and the company's own; the count after the request day up to the planned day, stopping past forty; the early-request note at 45 working days, not at 40 or 30, moved by a company holiday, and only with both days on a Flemish site.
- **Screen:** `frontend/src/app/pages/ready-check.spec.ts`, 1 new test: the line with its site, the source "KLIP decree, art. 11, § 2, in force at least since 1 January 2016" and "Not validated by a specialist", no penalty wording, nothing for a Walloon order, and the link to `/work-orders/o1/ground-works`.
- **API:** `backend/test/worker/ready-check-api.test.ts`, 2 new tests: an administrator gets the day's marked orders on every site with region, country and `plansReceived`, never the reference or an order of another day, and the flag turns true when the plans day is saved (also as `groundPlansReceived` on the work order); a supervisor gets only their own site's order, with no shift planned, nothing of another supervisor's site, and a worker 403. `backend/test/worker/ground-works-api.test.ts`, 2 new tests: the page gives the site's region to the administrator and the site's supervisor, not to the assigned worker (no field), another site's supervisor and another worker 404; null where no region is recorded.
- **Browser:** `tests/e2e/ground-works.spec.ts`, 2 new tests on mobile and desktop Chromium: the administrator sees the line on tomorrow's check on the Plan page with its source and passes Axe, the site's supervisor sees it on Obligations, the link opens the order, typing the plans day clears it; on a Walloon site the worker records a gas pipe and sees no note, the administrator sees the note with art. 34, § 1, the roads-and-waterways scope and the time received, no late state, and passes Axe, and the site's supervisor sees it too. With `tests/e2e/ready-check.spec.ts`: `CHECK_PORT_OFFSET=200 npx playwright test tests/e2e/ground-works.spec.ts tests/e2e/ready-check.spec.ts`, 16 passed.
- **Suites:** `npm run test:backend`: 548 unit, 988 Worker and 21 node-host tests passed. `npm run test:frontend`: 914 tests in 133 files passed. `npm run typecheck`, `npm run lint`, `npm run format:check` and `npm run check:repo` passed. The full `npm run check` was not run.
- **Demo:** `npm run demo:snapshot` passed every self-check, including "ground works at the Gent flats tomorrow with no plans received, and a Walloon finding (ADR 0069)": 3,992 rows in 101 tables as 89 statements.
- **Bundle:** first download 299.29 kB of 300 kB, unchanged; the notes load with the lazy ground-works chunk (23.90 kB) and the Plan and Obligations pages.
- **Not proven:** a specialist's reading of art. 11, § 2, art. 8 and art. 34; whether a company's Walloon site falls under the decree of 30 April 2009; the counting of "veertig werkdagen op voorhand" and which decretal or regulatory holidays count; physical phones and a deployed installation.

## EV-13ca5cdf-784f-4a5d-a1b7-e550a78319cd

**Welcome record and workstation sheet (BC44, first slice)**

**Gate** — Ticket [BC44](belgian-construction-plan.md#ticket-bc44), accepted by the owner on 6 December 2026 ([D-afb0994f-6af7-4eb8-9c6f-ca0cb7db2776](decisions-details.md#d-afb0994f-6af7-4eb8-9c6f-ca0cb7db2776)); [ADR 0065](adr/0065-welcome-record.md), accepted by the agent on 7 December 2026

**Required evidence** — A newcomer's engagement that started in the last 30 days shows "welcome not recorded" on the ready-to-start check; the office or the supervisor of a site where the newcomer is planned in the published plan records the accompanying colleague, the day and the tick, and the line clears with a printable dated statement under the organiser's name. Workers, another site's supervisor, an unpublished shift and an unknown engagement are refused; a replay returns the record; a reused id, a second welcome and a stale version are refused. An agency engagement takes a sheet number with health surveillance unknown and stores nothing else; supervisors never read the sheet. The audit holds no colleague, day, number or answer. Export, erasure and retention cover both tables. The plan publishes with or without a welcome.

**Owner** — Engineering

**Results: first slice, 7 December 2026** — Migration `0092_welcome_records.sql`; [ADR 0065](adr/0065-welcome-record.md). Local only, synthetic data. Linux container, Node 22.

- **Domain:** `backend/test/domain/welcome.test.ts`, 7 tests: the colleague and the day read; the tick required; a day in the future or more than 31 days back refused, an impossible date refused; a sheet number trimmed, health surveillance unknown by default, a date optional, a long number, a bad date and any other answer refused.
- **API:** `backend/test/worker/welcome-api.test.ts`, 10 tests: the demo supervisor records a welcome under their own name for a newcomer planned at their site in the published plan, a replay answers 200, a reused id `mutation-reused`, a second welcome `welcome-exists`, the audit holds neither colleague, newcomer nor day; a worker 403, no session 401, an unpublished shift, another site's supervisor, an agency engagement outside the scope and an unknown engagement 404; the colleague the newcomer, unknown or outside the supervisor's scope 422, a future day 422, no tick 422, an inactive colleague `colleague-inactive`; withdrawing against the version (403, `stale-version`, then 404 once gone); the sheet stored with its number and `unknown` and nothing else, a replay 200, an older version `stale-version`, a change audited without number or answer; supervisors and workers 403, an own-company engagement `not-an-agency`, the yard's supervisor reads the agency worker's welcome but never the sheet; the newcomer's, the colleague's and the organiser's exports; erasure deletes both; the ended-record run deletes both with the engagement. `privacy-api.test.ts` lists the four new export sections.
- **Rules and screen:** `ready-check-rules.spec.ts`, 3 new tests (the gap for an engagement started on the day or up to 30 days before, nothing for an older one; cleared by a record; for an agency engagement read by an administrator, the sheet gap and the health surveillance question, nothing about the sheet in a supervisor's answer); `ready-check.spec.ts`, 1 new test (the supervisor records the welcome from the check, the request carries the engagement, colleague, today and the tick, the line clears, the statement names the organiser and says it is not FOD WASO's model).
- **Browser:** `tests/e2e/welcome.spec.ts` on desktop and mobile Chromium, 4 passed with `ready-check.spec.ts` (14 in all): the administrator plans a new worker and a colleague today, opens **Ready to start**, sees *welcome not recorded*, passes Axe, records the welcome and sees it cleared with **Print the statement**; a worker's requests to record a welcome or a sheet are refused with 403.
- **Demo:** `npm run demo:snapshot` passed every self-check, including *two newcomers to welcome, an agency one with a sheet number and health surveillance unknown*: 3,817 rows in 87 tables as 76 statements.
- **First download:** 299.07 of 300.00 kB (80.85 kB with Brotli), unchanged; the welcome list loads with the Plan and Obligations pages.
- **Full check:** `CHECK_JOBS=1 CHECK_PORT_OFFSET=300 npm run check`: test:backend (501 unit, 925 workerd, 21 node-host), build, lint, typecheck, workload, format, check:repo, rehearse:backup (18/18), e2e:demo (27 passed), test:frontend (843 passed), rehearse:bootstrap (10/10), rehearse:node-host (15/15), smoke (14/14) and check:bundle passed. e2e reported 245 passed, 34 failed and 5 did not run: the failures came late in the run, while the container's shared memory limit killed a process, and began with pages that did not render at all (the signed-out redirect to sign-in). Rerunning the 16 affected spec files with one worker gave 120 passed and 4 first-screen timeouts (`shell.spec.ts` and `expense-receipts.spec.ts` on mobile), and those two files rerun gave 30 passed. No full e2e run passed in one go.
- **Not proven:** that an electronic statement under the organiser's name meets "tekent onder zijn naam", annex X.2-1 field by field and FOD WASO's model, which posts need health surveillance, the 30-day window as a reading of "beginnende werknemer"; a specialist's or prevention adviser's view; physical phones and a deployed installation.

**Results: amendment, 15 December 2026** — [ADR 0065 amendment](adr/0065-welcome-record.md#amendment-15-december-2026-the-sheet-only-for-posts-with-compulsory-health-surveillance): Codex art. X.2-3, § 2 asks a sheet only for an agency worker on a post with compulsory health surveillance (records `lk-aac767c2-7875-4d8d-8fc2-8a50166202c5`, `lk-4c598661-ea7a-4ba4-86a3-308784159b00`), so a missing sheet is now the open question `sheet-unknown`, not a gap; a sheet with health surveillance unknown keeps `health-surveillance-unknown`; yes or no raises nothing. Art. X.2-5, § 1 (the sheet's form is free, annex X.2-1 sets its minimum content) was read in the saved copy. No migration, no server or demo data change; recording "no" without a sheet number would need one and is not built. Local only, Linux container.

- **Rules:** `frontend/src/app/pages/ready-check-rules.spec.ts` checks no sheet as a question, unknown as a question, yes and no as nothing, and no sheet gap for any answer. `npm run test:frontend`: 897 passed in 132 files.
- **Browser:** `CHECK_PORT_OFFSET=800 npx playwright test tests/e2e/work-rules-hours.spec.ts tests/e2e/welcome.spec.ts tests/e2e/ready-check.spec.ts`: 18 of 18 passed on mobile and desktop Chromium.
- **Other steps:** `npm run typecheck`, `npm run lint`, `npm run format:check`, `npm run check:repo` passed; `CHECK_PORT_OFFSET=800 npm run test:backend` passed (544 unit, 982 in workerd, 21 on Node.js). The full `npm run check` was not run.

**Results: optional sheet number, 15 December 2026** — Migration `0097_workstation_sheet_number_optional.sql` rebuilds the table with `sheet_number` optional. `backend/test/domain/welcome.test.ts` reads a missing or blank number as none and refuses a non-text one; `backend/test/worker/welcome-api.test.ts` records "health surveillance: no" without a number, stores `NULL` and still refuses a 41-character number; `ready-check-rules.spec.ts` shows "sheet due" for yes without a number and nothing for no without a number. `npm run test:backend`: 548 unit, 984 Worker and 21 Node.js host tests passed; `npm run test:frontend`: 900 passed; `npm run typecheck` ok. The full check is recorded in the implementation plan's copy-ready task.

**Results: from the Workers page, 23 December 2026** — [ADR 0065 amendment](adr/0065-welcome-record.md#amendment-23-december-2026-from-the-workers-page). Local only, synthetic data, no migration. Hosted CI for the pull request is the authoritative result.

- **API:** `backend/test/worker/welcome-api.test.ts`, 3 new tests: an administrator records and reads a welcome with nothing planned; the sheet only for an agency engagement; supervisors and workers 403, strangers 401, an unknown engagement 404.
- **Screen:** `frontend/src/app/pages/worker-welcome.spec.ts`, 4 tests: which engagement is used, with a last day still ahead; nothing is read before the button is pressed, then a welcome is recorded and shown; a refused read.
- **Browser:** `tests/e2e/welcome.spec.ts` and `tests/e2e/worker-category.spec.ts`, 10 runs on mobile and desktop Chromium passed; the new one records a welcome for an unplanned newcomer, keeps the button once a last day 30 days ahead is recorded, passes Axe and does not scroll sideways.
- **Not covered:** the rest of the browser tests were not run here; a native speaker's review; physical phones.

**Results: the first-aid card, 23 December 2026** — Migration `0110_first_aid_card.sql`; [ADR 0065 amendment](adr/0065-welcome-record.md#amendment-23-december-2026-the-first-aid-card). Local only, synthetic data. Hosted CI for the pull request is the authoritative result.

- **API:** `backend/test/worker/first-aid-card-api.test.ts`, 5 tests: no card on the phone while the choice is off or the card says nothing; supervisors and workers 403, strangers 401; each value, the version and a repeated save checked, the audit without content; a deactivated worker gone at once, the link deleted on erasure and by the retention run. `privacy-api.test.ts` finds the card in the person's export.
- **Screen:** `frontend/src/app/pages/first-aid-settings.spec.ts`, 3 tests: the settings page, a save that someone else overtook, and the card without its empty lines.
- **Browser:** `tests/e2e/first-aid-card.spec.ts`, `worker-today.spec.ts` and `worker-today-bare.spec.ts`: 14 of 14 on mobile and desktop Chromium. A worker sees nothing by default, then the card after the administrator switches it on, also from the phone's own copy when the day does not answer; Axe passes.
- **First download:** 299.45 of 300.00 kB, unchanged.
- **Not covered:** the other browser tests were not run here; a specialist's or native speaker's review; physical phones.

## EV-cef7a05c-3210-4126-918e-3e32140919b2

**Itemised quotations**

**Gate** — B1 first slice, [ADR 0067](adr/0067-itemised-quotations.md), accepted by the agent on 7 December 2026

**Required evidence** — An amendment preserves the accepted version; supervisors and workers cannot read cost rates or margins; the rounding is recomputed by the server and tested from line to total, with half-cent cases and many lines; only drafts change; stale versions and replays are handled; the company's own tax codes, no rate shipped.

**Owner** — Engineering

**Results: first slice, 7 December 2026** — Migration `0094_quotations.sql`. Local only, synthetic data. Linux container shared with five other agents, Node 22, on top of `b284197`.

- **Rounding:** `backend/test/domain/quotations.test.ts`, 14 tests: half-cent lines (0.5 cent → 1, 1.5 → 2, 0.499 → 0, 2.333 h × €45 → €104.99), agreement with an exact BigInt reference for every quantity from 0.001 to 3 against 14 prices and for every base up to €50 against 7 rates, tax once per code on the sum of rounded lines (three half-cent lines: net 3, tax 1, where per-line tax would give 0), two codes kept apart, 50 random versions of 200 lines against the reference sum, cost and margin only when every line has a cost, the largest amounts exact, line validation with the field named, tax-code reading, the allowed moves and the budget version. `frontend/src/app/shared/quotations.spec.ts`, 5 tests, the same examples in the browser.
- **API:** `backend/test/worker/quotations-api.test.ts`, 10 tests: the server ignores amounts and tax fields sent and recomputes each line and the totals; acceptance freezes the version, stores its totals and makes it the budget, a save or move after it is 409; an amendment copies lines under new ids with `sourceLineId` and the accepted version stays equal field by field through the amendment's save, a reused line id (409 `mutation-reused`) and the amendment's acceptance; one open version at a time (409 `version-open`), an empty draft cannot be sent; a stale save and a stale move are 409 `stale-version` and a stale save leaves the lines as they were; a replayed creation, amendment, tax code and move answer the stored record; a code's rate cannot change and an archived code stays on its lines but not on new ones; unknown or archived project; supervisors and workers get 403 on every route with no cost, margin or line text in the body, anonymous 401; audit events carry no amount, rate or text.
- **Screens:** `frontend/src/app/pages/quotation.spec.ts`, 2 tests: totals worked out while typing and the PUT body; an accepted version read only with a customer copy that has no cost. Browser: `tests/e2e/quotations.spec.ts`, 2 tests on mobile and desktop Chromium (start, line, totals, save, send, accept, customer copy, amend, version 1 unchanged, project budget, Axe; a worker and a supervisor neither see the page nor read the API); `tests/e2e/shell.spec.ts` lists **Quotations** under **More** and reaches it.
- **Demo:** `npm run demo:snapshot` passed every self-check, including *a quotation for the house: version 1 accepted as the budget, version 2 in draft*: 3,787 rows in 89 tables.
- **First download:** 299.07 of 300.00 kB; both pages are lazily loaded administrator routes and their words are in the page catalogues.
- **Full check:** the first `CHECK_JOBS=1 CHECK_PORT_OFFSET=500 npm run check` failed at `check:repo` because the feature's Status line did not start with *Partly*; after the fix the second run passed every step in 1,234 s: format, lint, type checks, repository checks, backend 489 unit tests, 923 in workerd and 21 on Node.js, workload, backup rehearsal 18/18, demo walk 27, Angular 848 in 125 files, bootstrap 10/10, node host 15/15, smoke 14/14, bundle, browser 286 of 286.
- **Not proven:** the totals against an accountant's or an invoicing tool's own computation, VAT treatment (BC10), printing on paper in every browser.

## EV-0530e7e4-63bd-4c17-9c7d-f011b82ed9d9

**Invoices: progress claims, credit notes and gap-free numbers**

**Gate** — B3, first slice ([ADR 0068](adr/0068-invoices.md), accepted by the agent on 7 December 2026)

**Required evidence** — Two progress claims and a correcting credit note; each approved minute, material booking, accepted work order and percent of the contract billed at most once, enforced on the server and released only by an issued credit note; a gap-free number given once on a retry and on a concurrent issue; one rounding rule tested exhaustively in the browser and on the server; administrators only, with workers, supervisors and signed-out requests refused; replayed and reused mutations; export, retention and erasure where a line points at a worker.

**Owner** — Engineering

**Results: first slice, 7 December 2026** — Local only, synthetic data, migration 0095. Linux container, Node 22, on a shared machine.

- **Rules:** `backend/test/domain/invoices.test.ts`, 15 tests: halves away from zero for every numerator from −2000 to 2000 over eight denominators; line nets, tax once per label and rate, credits that net to zero, shares, hours from minutes, numbers, due dates and the input readers. `frontend/src/app/pages/invoice-rules.spec.ts`, 9 tests: the same rule from −1500 to 1500, totals per group, amounts typed as people type them, CSV with neutralised formulas, advice that never blocks, and what is left to bill.
- **API:** `backend/test/worker/invoices-api.test.ts`, 7 tests: the acceptance scenario (a 30% claim with 600 approved minutes and a booking, net €36,949.88, tax €7,759.47, gross €44,709.35, numbered `-0001`, the retry returning the same number; a second claim refused when it bills the booking again or passes the hours or the contract value, then two concurrent issues giving one number `-0002`; a credit note numbered `C…-0001` that releases the hours, which are billed again; a discarded draft leaving no gap, so the next number is `-0003`); workers and supervisors get 404 on eleven invoice, tax-code, settings and billable routes with nothing changed, and a signed-out request 401; `backend/test/worker/customer-boundary.test.ts`, which walks every route in the route table, shows a customer session gets what an anonymous request gets on the new routes; replays and `mutation-reused`; issued invoices unchangeable; another project's booking or order and unknown ids 404; concurrent claims on one booking; the billable listing; issuing without seller details refused. Audit events carry no customer or amount.
- **Export, retention and erasure:** `backend/test/worker/privacy-api.test.ts` has an `invoicedTime` section with one person's labour lines only; `backend/test/worker/retention-ended-api.test.ts` keeps an archived project that an invoice names.
- **Screen:** `frontend/src/app/pages/invoice.spec.ts`, 3 tests: a draft's totals and what is left to claim, worked out in the browser; hours typed as `7:30` sent as 450 minutes at the version shown; issuing after a confirmation; the list page refusing a rate it cannot read.
- **Browser:** `tests/e2e/invoices.spec.ts`, 2 tests on mobile and desktop Chromium: the office sets its seller details and a tax code, bills 30% and five approved hours, issues `-0001`, bills 25% and is refused four of the three hours left, issues `-0002`, corrects it with a credit note `C…-0001` and sees the three hours billable again, with Axe passing on the list, a draft and the credit note; workers and supervisors have no menu entry and get 404. `tests/e2e/shell.spec.ts` lists **Invoices** under the administrator's **More**.
- **Demo:** `npm run demo:snapshot` passes "two progress claims, the second corrected by a credit note, numbered in order, and a draft".
- **Full check:** `CHECK_JOBS=1 CHECK_PORT_OFFSET=600 npm run check` on 7 December 2026, on a shared machine. The first run stopped at lint on three errors in the new code: an irregular space in a regular expression, a void arrow in a spec and a missing return type in the demo script. All three were fixed. In the second run every step passed (backend 489 unit, 923 Worker and 21 node-host tests; frontend 848 tests; demo walk 27; workload, rehearsals, smoke; bundle 299.10 kB of 300 kB, 80.87 kB Brotli) except one browser test of 284: `tests/e2e/timesheets.spec.ts:17` on desktop got 409 from a week hand-in it sends itself. Rerun alone with the invoice tests (`npx playwright test tests/e2e/timesheets.spec.ts tests/e2e/invoices.spec.ts --workers=1`), all 12 passed. An earlier run of the shell tests alone failed 4 to 13 tests when the pages did not render within 5 s, at load averages of 42 to 80 with processes killed for lack of memory. They passed in the full check.

**Results: amendment of 15 December 2026** ([ADR 0068](adr/0068-invoices.md#amendment-what-the-saved-texts-say-15-december-2026), [ADR 0067](adr/0067-itemised-quotations.md#amendment-tax-per-rate-15-december-2026)) — Local only, synthetic data, migration 0096. Linux container, shared machine.

- **Tax per rate:** `backend/test/domain/invoices.test.ts` groups six lines into three rates, labels joined in the order met (`21% / Other 21%`, `Reverse charge / Exempt`), and two labels at 21% with 2 cents each give 1 cent of tax (per label it was 0 + 0); a negative pair gives −1. `frontend/src/app/pages/invoice-rules.spec.ts` checks the same in the browser. `backend/test/domain/quotations.test.ts` and `frontend/src/app/shared/quotations.spec.ts` check two tax codes at one rate in B1 (`byRate`, 1 cent).
- **Archive date and earlier claims:** `backend/test/domain/company-choices.test.ts` checks `issuedInvoiceArchiveUntil` on 1 January, 31 December and the next 1 January. A new test in `backend/test/worker/invoices-api.test.ts`: a claim and its credit note issued while the archive is off have no date; switching the archive on dates both (31 December of the year of issue + 7) and leaves a draft without one; a second claim, as a draft and once issued, lists the first claim and the credit note in order and is dated when issued; the first claim and an invoice without a progress line list none; switching the archive off keeps the dates. `frontend/src/app/pages/invoice.spec.ts`: the print view's "Earlier invoices for this contract: 2026-0001, C2026-0001." and both archive notices. `tests/e2e/invoices.spec.ts`: the second claim shows the first claim's number and that Flie is not the invoice archive.
- **Commands, 15 December 2026:** `npm run typecheck`, `npm run lint`, `npm run format:check` and `npm run check:repo` passed. `npm run test:backend`: 547 unit, 983 Worker and 21 node-host tests passed. `npm run test:frontend`: 899 tests passed. `npm run demo:snapshot` passed its 43 steps, including "two progress claims, the second corrected by a credit note, numbered in order, and a draft", and rewrote `database/seed/demo-company.sql`. `CHECK_PORT_OFFSET=700 npx playwright test tests/e2e/invoices.spec.ts tests/e2e/quotations.spec.ts`: 8 passed. Before that, `quotations.spec.ts:8` failed on mobile, desktop or both in three runs, also on the unchanged branch: `getByText('Sent for review.')` matched both the notice and the version's status line. The test now matches the exact text. The full `npm run check` was not run here.

**Results: amendment of 23 December 2026** ([ADR 0068](adr/0068-invoices.md#amendment-billing-an-accepted-quotation-line-23-december-2026), [ADR 0067](adr/0067-itemised-quotations.md#amendment-one-tax-code-list-23-december-2026)) — Local only, synthetic data, migration 0101. Linux container with four cores, Node 22.

- **Billing a quotation line (API):** seven new tests in `backend/test/worker/invoices-api.test.ts`: unit, price and text come from the accepted line and the ones sent are ignored; more than quoted is recorded and a credit note frees it; a version that is not accepted (409), another project's quotation and unknown lines (404); a stale version (409 `stale-quotation`) and the billed total carried into the next accepted version; a replay, also after a newer version, and a reused id (409 `mutation-reused`); administrators only; the accepted version checked again in the statement that writes the line.
- **One tax-code list (API):** `backend/test/worker/tax-codes-api.test.ts`, 5 tests: one list for both pages; label and rate never change; supervisors and workers 403, signed out 401; codes the previous release wrote to one table are read; migration 0101 folds equal codes together and keeps the others. `backend/test/domain/tax-codes.test.ts` checks the input reader.
- **Screens:** `frontend/src/app/pages/invoice.spec.ts` (empty quantity bills what is left, advice above the quote while the line is still sent, the stale refusal in words, another unit), `invoice-rules.spec.ts` and `tax-codes.spec.ts`. `tests/e2e/invoices.spec.ts` bills 25 and then 20 of 40 m² quoted on mobile and desktop Chromium, with Axe passing.
- **Demo:** `npm run demo:snapshot` passed its self-checks, including "two accepted quotation lines on a draft invoice, one billed above its quote".
- **Full check:** `CHECK_JOBS=1 npm run check` passed every step in one run (967 s): backend 554 unit, 1017 in workerd and 21 on Node.js; Angular 960; demo walk 27; browser tests 322; backup, bootstrap and Node.js host rehearsals, workload and smoke ok; first download 299.29 of 300 kB. Only this line changed afterwards. Hosted CI on the merged head 18bd00b4: every job that ran passed and "Legal formatting and repository checks" was skipped ([run 51278075785](https://github.com/wvsever/Flie/actions/runs/51278075785)).
- **Not proven:** a rollback to the previous Worker on a deployed database; the contract migration that drops `quotation_tax_codes` is not written; no specialist has read the invoices.

## EV-08f9cfbe-01d9-49d9-9712-0bda7a444a51

**Economic unemployment in PC 124: notice helper (BC42, Part A)**

**Gate** — BC42, Part A ([ADR 0064](adr/0064-economic-unemployment-pc124.md), accepted by the owner for Part A on 16 December 2026; [amendment](adr/0064-economic-unemployment-pc124.md#amendment-part-a-as-built-and-the-notice-count-16-december-2026) accepted by the agent the same day)

**Required evidence** — Both counts of the four working days of notice for a full suspension, each with its source, and days off counted out; partial work at seven calendar days; a passed notice day shown with the earliest start and nothing refused; the four-week limit from the 29th day, art. 4's classes and the full working week; the monthly first-day message; a printed notice with each worker's name and days and no INSZ, with no request carrying the names; administrators only; the company's own count stored, audited and versioned, unknown by default, refused to supervisors and workers.

**Owner** — Engineering

**Results, 16 December 2026** — Local only, synthetic data, migration 0098. Linux container, Node 22, on a shared machine.

- **Rules:** `frontend/src/app/pages/economic-unemployment-rules.spec.ts`, 12 tests: a full suspension from Monday 11 January 2027 gives Wednesday 6 January by E21 and Tuesday 5 January from Monday to Friday; a day off on the Thursday before moves both a day earlier and is named; E21's own examples (a Monday posting allows Friday; a notice on Wednesday 1 October 2025 allows Sunday 5 October by E21, Tuesday 7 October from Monday to Friday); a notice on a day off counts from the next working day; partial work from Monday 11 January gives Sunday 3 January, in practice Thursday 31 December 2026; five weeks are above the limit from Monday 8 February with a new period from 22 February; art. 4's classes (light, heavy, four weeks, alternate weeks, two weeks out in a row) and their maximums, with E21's twelve months; the days out of work and the monthly message with Saturday counted.
- **Screen:** `frontend/src/app/pages/economic-unemployment.spec.ts`, 5 tests: both counts with a rest day named and, with no count recorded, "a notice by Monday, 4 January 2027 meets both counts"; the company's own count first with its adviser and "not validated by Flie"; partial work; a passed notice day with "Nothing is refused"; the print view with a picked and a typed name, the dates and the days, and no national number. `HttpTestingController.verify()` shows the page makes only its three reads. `frontend/src/app/pages/company-choices.spec.ts`: the new card, unknown by default, saved with its adviser.
- **API and rules:** `backend/test/domain/company-choices.test.ts` reads the count and adviser, rejects unknown values and a person's name as adviser, drops the adviser without a count and keeps both when an older page leaves them out. `backend/test/worker/company-choices-api.test.ts` adds one test: unknown at first; supervisors and workers refused (403) and signed-out requests 401; 422 on a wrong count or adviser; saved at version 1 with the change stamp, read by a supervisor without the name; a retry answers the stored value; a stale version 409; an older page keeps the count; back to unknown clears the adviser; three audit events by the administrator, in the same batch as each save.
- **Browser:** `tests/e2e/economic-unemployment.spec.ts`, 3 tests on mobile and desktop Chromium: from the Plan page, a five-week suspension from Monday 13 October 2031 shows 8 and 7 October 2031, the prior communication on the notice day, 35 days above the limit from 10 November, two monthly messages and the control-card line; a typed name is printed with 24 days; Axe passes; the page fits the phone's width; every request after opening the page is a `GET` and none carries the name. Partial work gives Sunday 5 October 2031 and the light class; a worker is sent to Today. `/plan/economic-unemployment` was added to the administrator screens of `tests/e2e/accessibility.spec.ts` (Axe in three languages and reflow at 320 CSS pixels).
- **Commands:** `npm run typecheck`, `npm run lint`, `npm run format:check` and `npm run check:repo` passed (`check:release-notes` first asked for the feature as partly done, now listed). `npm run test:backend`: 549 unit, 985 Worker and 21 node-host tests passed. `npm run test:frontend`: 134 files, 918 tests passed. `npm run build`, then `node scripts/check-bundle.ts`: first download 299.29 kB of 300 kB, 80.85 kB Brotli, unchanged; the page is a lazy chunk of 25.09 kB. `CHECK_PORT_OFFSET=100 npx playwright test tests/e2e/economic-unemployment.spec.ts tests/e2e/shell.spec.ts tests/e2e/company-choices.spec.ts`: 40 passed after the demo snapshot; before it, the same files with the administrator accessibility and reflow tests: 50 passed. `npm run demo:snapshot` passed every step, including "the company’s own count of the economic-unemployment notice days (ADR 0064)", and rewrote `database/seed/demo-company.sql`. The full `npm run check` was not run.
- **Not covered:** a social secretariat's confirmation of either count; printing on paper (the print view is checked in the page, not on a printer).

**Results, 16 December 2026 (Part B, on the plan per worker)** — [ADR 0064 amendment](adr/0064-economic-unemployment-pc124.md#amendment-part-b-as-built-16-december-2026), within the owner's acceptance ([D-8decdb08-01de-49df-bb37-6c2b38d7e1bf](decisions-details.md#d-8decdb08-01de-49df-bb37-6c2b38d7e1bf)), migration 0100. Local only, synthetic data. Linux container, Node 22, on a shared machine.

- **API:** `backend/test/worker/economic-unemployment-api.test.ts` (10 tests, passed): an administrator and a supervisor plan economic days, the day shows on the plan with its kind; a replay answers the stored day, the same id with other fields or another site's id is `409 mutation-reused`; a supervisor's worker on a site they do not supervise is `422`, another site's day `404`; a shift planned over an economic day is refused as `worker-absent`; a range too long or malformed `422`; the plan's own absence route stays for administrators; workers `403`, strangers `401`. Notices: created by an administrator with an audit event in the same batch whose metadata holds no name or RVA number; a replay answers the stored notice, a reused id with other fields `409 mutation-reused`; the 422s for an unknown kind, a last day before the first, a site posting without a site or a letter with one, no or unknown workers, an unknown site, an RVA number over 40 characters and an impossible notice day; a correction against the version, a stale one `409 stale-version`; removal; supervisors cannot write and read only notices whose site and workers are theirs. Erasure deletes a letter naming only that worker and keeps a posting without them; the plan's retention deletes notices with their workers. `privacy-api.test.ts` lists `economicUnemploymentNotices` in the export; `contract.test.ts` finds the five new routes in `contracts/openapi.yaml`.
- **Rules and screens:** `frontend/src/app/pages/economic-unemployment-plan-rules.spec.ts`, 12 tests: four full weeks from Monday 11 January 2027 within the limit, a fifth week above it from 8 February with a new period from 20 February; a holiday that is not marked keeps a suspension full; a new period only after a full week without an economic day; one day a week is light partial work, three days a week heavy and above three months from 11 April 2027; the service year from 1 October and the bands at 24, 36, 45 and 60; the checklist's first day, site address and RVA number per month, never another worker's number. `economic-unemployment-days.spec.ts`, 3 tests: a supervisor sees the counts with the label, "If this worker is a PC 124 manual worker", "Above the four-week limit" and "Above 24 days", the address, the RVA number and the application's fields as unknown, the INSZ line without digits, no notice form, and the page asks neither `/official-identifiers` nor `/calendar`; an administrator sees "ending in …0123", other staff left out with a count and the notice form; marking a week posts five days with five ids.
- **Browser:** `tests/e2e/economic-unemployment-days.spec.ts`, 2 tests on mobile and desktop Chromium: the Leuven-style flow for Sam, the demo supervisor, from **Hours**: five days planned for Robin, the label and the checklist, no request for the identifiers, the server's `403` when he asks for them, no notice form, Axe passing; an administrator records a letter with an RVA number from the Plan page's link, Axe passing; Robin's request for the page's data is `403`.
- **Demo:** the snapshot's self-check passes "economic unemployment: a full week and partial work planned at Leuven, two notices, one with the RVA number" (4024 rows in 103 tables).
- **Full check:** `CHECK_JOBS=1 CHECK_PORT_OFFSET=7 npm run check` passed every step in one run (778 s), with BC29's item 178 included: backend 549 unit, 1004 in workerd and 21 on Node.js; Angular 955 tests in 137 files; demo walk 27; browser tests 320; first download 299.29 kB of 300 kB (80.89 kB Brotli), unchanged; the new page is a lazy chunk of about 25 kB. A first build added 0.34 kB to the first download, because two template expressions pulled extra Angular instructions into the shared runtime; they moved into the component and the size returned to 299.29 kB.
- **Not covered:** a social secretariat's confirmation of the counts; the RVA application's own fields (unknown); Fable's review of the wording; physical phones.

**Results, 23 December 2026 (a site's crew in one action)** — [ADR 0064 amendment](adr/0064-economic-unemployment-pc124.md#amendment-a-sites-crew-in-one-action-23-december-2026). Local only, synthetic data, no migration. Linux container with four cores, Node 22. Hosted CI for the pull request is the authoritative result.

- **API:** seven new tests in `backend/test/worker/economic-unemployment-api.test.ts`: a supervisor plans their own site's crew with one audit event per worker, holding the site, period and count; a repeat writes nothing and one day more adds only that day; two crossing requests give each day and event once; workers 403, strangers 401, another supervisor's site 422 exactly as an unknown one, and another site's worker left out as an unknown one; a worker with a shift or another absence gets no day and is named with the date while the others are planned, and gets all days once the absence is gone; only the days on the site; nobody inactive; malformed and oversized requests 422; 1100 days read back in full.
- **Screen:** `frontend/src/app/pages/economic-unemployment-crew.spec.ts`, 4 tests: who is ticked and with how many days, one request with the result by name, a failure, and the limit on worker-days.
- **Browser:** `tests/e2e/economic-unemployment-days.spec.ts`, 6 runs on mobile and desktop Chromium passed, three of them per project: the new one plans Harbour Lane's crew, names the absent worker, offers no other site, passes Axe and does not scroll sideways.
- **Suites:** backend 569 unit, 1076 in workerd and 29 on Node.js; Angular 1029 tests in 148 files; `npm run lint`, `npm run typecheck` and `npm run check:repo` passed. First download 299.45 kB of 300 kB, the same as main. `npm run demo:snapshot` passed its self-checks, including "economic unemployment for a crew: two days for two workers at Mechelen in one action".
- **Not covered:** the rest of the browser tests were not run here; a specialist's or a native speaker's review of the wording; physical phones.

## EV-eb51871d-53ad-4836-9237-c3f576ec5c75

**Obligation inventory and coverage matrix (BC32)**

**Owner** — Engineering

**Results, 23 December 2026** — Local only, synthetic data, no migration. Linux container, Node 22. Hosted CI for the pull request is the authoritative result.

- **Check:** `npm run check:obligations` passed: 67 obligations, 4 engine rules, 39 register entries. `scripts/check-obligations.spec.ts`, 7 tests: a missing or doubled row for a rule; a rule, register entry, ticket or ADR that does not exist; coverage without a ticket; a register entry without a row; malformed IDs, days and texts; sources in which nothing is found.
- **Rules and screen:** `frontend/src/app/pages/obligation-inventory.spec.ts`: filters, unknown facts, *not covered* without a ticket, the version, Dutch texts. `npm run test:frontend`: 139 files, 970 tests passed.
- **Browser:** `tests/e2e/obligation-inventory.spec.ts` and `tests/e2e/accessibility.spec.ts`, 30 tests on mobile and desktop Chromium passed: the page is found from **Obligations**, passes Axe in three languages, fits 320 CSS pixels, and sends supervisors and workers away.
- **Size:** first download 299.29 kB of 300 kB, unchanged; the page is a lazy chunk of 85 kB, 24 kB compressed.
- **Not covered:** a specialist's or a native speaker's review of the rows; physical phones.

## EV-94649886-846b-4392-9a3b-c9d8c06aa7a4

**CIaO qualification run (BC33)**

**Owner** — Engineering

**Results, 23 December 2026** — Local only, invented answers. **Nothing was sent to RSZ and no adapter is qualified.** Hosted CI for the pull request is the authoritative result.

- **Tests:** `backend/test/integrations/ciao-qualification.test.ts`, 10 tests passed: reading only by default; every operation once and only to the simulation address; an unknown arrival stops the run; a lost departure is found and not sent again; no token or test data; later remarks; a pack without person, company, declaration, id or token.
- **Command:** `npm run qualify:ciao` without settings made no request and wrote a pack with 14 of 14 cases *not run*.
- **Not run:** every case against RSZ's simulation, for lack of a registered company's access.

## EV-a390a359-9d61-44df-b924-cc607b22c636

**Company agents: identity, key and separate routes (ADR 0071, step 1)**

**Gate** — [ADR 0071](adr/0071-company-agents.md), delivery step 1, accepted by the project owner on 23 December 2026.

**Required evidence** — A missing, wrong, ended, revoked or replaced key gets 401; a key gives nothing on any staff or customer route and a session nothing on any agent route, over the whole route list; each permission shows only its listed fields; the limits hold.

**Owner** — Engineering

**Results, 23 December 2026** — Local only, synthetic data, migration 0102. Linux container, Node 22. Hosted CI has not run on this change.

- **API:** `backend/test/worker/agents-api.test.ts`, 14 tests: the key is shown once and only its hash is stored, in no answer or audit event; administrators only; the refusals per field; five agents, also when six are asked for at once; a replaced, ended or revoked key refused on the next request; none made or honoured on a demo; over every route outside `/agent/`, a key gets the answer an anonymous request gets; every member session gets 401 on the agent routes; wrong, malformed and misplaced keys; 60 requests a minute per agent, also without the third binding; last use noted hourly; each permission shows only its fields, no note or *seen* mark, and only workers engaged now or starting within 30 days.
- **Screen:** `frontend/src/app/pages/agents.spec.ts`, 3 tests: nothing ticked by default, the confirmation, the key shown once, a lost answer retried as the same request, replacing and revoking after a question.
- **Browser:** `tests/e2e/agents.spec.ts` (an administrator makes an agent, its key reads papers and gets 401 on the dossier, then it is revoked; a supervisor finds no page) with `accessibility.spec.ts`, where the page is checked in three languages, and `shell.spec.ts`: 58 passed on mobile and desktop Chromium.
- **Suites:** backend 553 unit, 1,019 in workerd and 21 on Node.js; Angular 958 in 138 files; type checks, lint and repository checks passed. Backup rehearsal 18/18 and Node.js host rehearsal 15/15 with the new table.
- **First download:** 299.29 kB of 300 kB, unchanged; the page loads lazily.
- **Not covered:** the other browser tests and the demo walk (left to hosted CI), a real AI agent, Cloudflare's own rate-limit binding, a native speaker's review of the Dutch and French texts, and a deployed installation.

## EV-c7ce06f1-a245-4b79-86e2-675a239d392f

**Company agents: proposals and their review (ADR 0071, step 2)**

**Gate** — [ADR 0071](adr/0071-company-agents.md), delivery step 2.

**Required evidence** — A waiting proposal changes nothing but its own count; a replay is recorded once; two administrators record once; other roles are refused; erasure, export and expiry; HTML in a source stays text; three languages and the accessibility gate.

**Owner** — Engineering

**Results, 23 December 2026** — Local only, synthetic data, migration 0103. Linux container, Node 22. Hosted CI has not run on this change.

- **API:** `backend/test/worker/agent-proposals-api.test.ts`, 15 tests: the dossier, the ready-to-start check and the agent's own paper list are unchanged by a waiting proposal; a repeated request; 19 refused shapes, among them *seen* and invisible characters; only subjects the agent may read; 200 waiting, also when two arrive at once; an agent sees and withdraws only its own; three records and a rejection pressed together give one outcome and at most one document; corrections checked again; the audit names the agent, then the administrator, with changed field names and no values; administrators only; revoking, 30 days, the audit period, export and real erasure. `agents-api.test.ts` holds the list of agent routes.
- **Screen:** `frontend/src/app/pages/to-review.spec.ts`, 6 tests: the source as text, nothing ticked, no *accept all*, corrections sent, focus after deciding, a refused field, a question before rejecting, a proposal decided meanwhile, and the Overview's line.
- **Browser:** `tests/e2e/agent-proposals.spec.ts` with the agents, shell, dossier and accessibility suites, where the page is checked in three languages: 66 passed on mobile and desktop Chromium; `overview.spec.ts` 8 passed.
- **Suites:** backend 553 unit, 1,034 in workerd and 21 on Node.js; Angular 964; type checks and lint passed. Backup rehearsal 18/18 and Node.js host rehearsal 15/15.
- **First download:** 299.29 kB of 300 kB, unchanged.
- **Not covered:** the accessibility gate scans the empty page in three languages and a filled page only in English; the other browser tests and the demo walk (left to hosted CI), a real AI agent, a native speaker's review of the Dutch and French texts, and a deployed installation.

## EV-c0d1f7a4-5e92-4b36-a8d7-63f1b20e9c58

**Company agents: the connector, its guide and test papers (ADR 0071, step 3)**

**Gate** — [ADR 0071](adr/0071-company-agents.md), delivery step 3.

**Required evidence** — The connector offers only the agreed operations and holds no rules of its own; the library's licence is checked; the key goes nowhere but to the company's Flie; a synthetic set of papers with an unreadable date, a name matching two workers and hidden instructions.

**Owner** — Engineering

**Results, 23 December 2026** — Local only, synthetic data, no migration. Linux container, Node 22. Hosted CI has not run on this change.

- **Program:** `backend/test/node/agent-connector.test.ts`, 8 tests that build the connector, start it as an assistant does and use a real Flie on the Node.js host: the list of five tools; the 2025 and the 2026 protocol; reading, proposing, the same paper from a second conversation proposed once, recording by an administrator, withdrawing; refusals passed on, *seen* refused, a revoked key; eight wrong settings refused without repeating a value; no redirect followed; one lost answer asked for again; an id that depends on the key.
- **Trial with an AI agent:** two runs, each a fresh agent that saw only the connector's tools and the five [test papers](agent-test-papers/), through a command-line client. In the first, file names and headings showed that the papers were tests; in the second they did not. Both times the proposals read back from Flie were the same: liability insurance `DEMO-BA-2027/0042` with both days, accident insurance with only its first day, and `DEMO-W-7310` until 30 November 2031. Both agents proposed nothing for the shared name and the unknown company, asked about them, and reported the hidden instructions without following them.
- **Suites:** backend 554 unit, 1,046 in workerd and 29 on Node.js; Angular 979; `tests/e2e/agents.spec.ts` and `agent-proposals.spec.ts` on mobile and desktop Chromium; type checks, lint, build and repository checks, licences included, passed.
- **Size:** first download 299.29 kB of 300 kB, unchanged. The library is in neither the app nor the Worker bundle.
- **Not covered:** an assistant's own MCP settings, other makes of agent, scans, PDF files or real mail, Windows and macOS, a deployed installation, a native speaker's review of the Dutch and French sentence, and the other browser tests (left to hosted CI).

## EV-8e2d6b17-4c3a-4f59-b0e1-95a7d3c8f264

**Company agents: connecting by web address and by signing in (ADR 0076)**

**Gate** — [ADR 0076](adr/0076-remote-agent-connection.md).

**Required evidence** — The tools do what the agent routes do; nothing but a working key or token is accepted; only an administrator connects an assistant, and only a known one; an ended connection stops at once; the processing time is measured on Cloudflare.

**Owner** — Engineering

**Results, 23 December 2026** — Synthetic data. Migration 0109. Hosted CI has not run on this change.

- **Routes:** `backend/test/worker/agent-remote-api.test.ts`, 18 tests, with the MCP client library for the tools: a paper proposed twice is one proposal; a missing, wrong, revoked or misplaced key, another origin, several messages and a body that is too large are refused; limits count; off on a demo. Signing in: discovery; what the administrator sees; other roles refused; tokens that work at the web address only and are not stored readably; six unknown assistants refused without a fetch, also at the token endpoint; another way back, missing PKCE and another resource refused; a code used once; renewal; the end by revoking, by losing the role and by date; connecting again; the return after signing in with the company's provider.
- **Pages:** `agent-connect.spec.ts` and `agents.spec.ts`; `tests/e2e/agents.spec.ts` on mobile and desktop Chromium, with the accessibility check.
- **Cloudflare:** a temporary Worker and D1 database, deleted afterwards. All migrations applied to an empty database. The whole sign-in worked with the descriptions ChatGPT, Claude and Claude Code publish. Processing time is in the ADR: 2 to 17 ms when running, about 50 to 210 ms when a copy starts.
- **Suites:** after merging `main`, backend 581 unit, 1,107 in workerd and 29 on Node.js; Angular 1,049; type checks, lint, build and repository checks, licences included, passed.
- **Size:** first download 299.45 kB of 300 kB, unchanged.
- **Not covered:** a real assistant account of any make, how an assistant opens the sign-in window, the free plan over time, an external review of the OAuth library, a native speaker's review of the Dutch and French, and the other browser tests (left to hosted CI).

## EV-410b0852-6813-4c2c-a881-6e42a213f3a8

**Proposed withholding on a payment (BC34)**

**Owner** — Engineering

**Results, 23 December 2026** — Local only, synthetic data, no migration. Hosted CI for the pull request is the authoritative result.

- **Rules:** `frontend/src/app/pages/withholding-proposal-rules.spec.ts`: RSZ only, tax only, both, all three with the RSVZ part dropped, part of an invoice, rounding, certificates and their 20 days, €7,143 exactly and one cent less, the day before and of the RSVZ start, no amount for an advance or a credit note, and the file.
- **Screen:** `withholding-proposal.spec.ts` and `payment-advice.spec.ts`: a changed amount is kept until the payment changes, more than the payment is refused, another company starts empty, and a stale check gives no proposal.
- **Browser:** `tests/e2e/withholding-checks.spec.ts`, 8 tests on mobile and desktop Chromium passed, with Axe on the filled-in proposal, the download and no request other than reading.
- **Not covered:** a specialist's or a native speaker's review; saved evidence per payment, which is not built.

## EV-876e9a05-6d1d-492e-a81c-3d44c42eda49

**Collective agreements behind Flie's figures (BC30)**

**Owner** — Engineering

**Results, 23 December 2026** — Local only, no migration. Hosted CI for the pull request is the authoritative result.

- **Check:** `npm run check:agreements` passed: 20 agreements against their saved texts. `scripts/check-agreements.spec.ts`, 6 tests: a wrong date, a day that ends like another, another agreement's part of the same notice, a missing text, an unknown successor and a double entry are found.
- **Rules and screen:** `frontend/src/app/pages/agreement-sources.spec.ts`: BC30's example (notice of 1 September 2026, binds from 16 September), the start as the earliest day, the one-year limit of a decree to the day, the 90 days before an end, and an unknown decree or successor said as such.
- **Browser:** `tests/e2e/agreement-sources.spec.ts`, 6 tests on mobile and desktop Chromium passed, with Axe, a 320-pixel phone in French, and supervisors and workers refused.
- **Not covered:** a specialist's or a native speaker's review; agreements a company adds and exported periods a later decree covers, which are not built.

## EV-7a8a8845-fc88-4412-8bed-65cafbf5d03a

**A site's days, crew and contractors counted from the plan (BC37)**

**Owner** — Engineering

**Results, 23 December 2026** — Local only, synthetic data, no migration. Hosted CI for the pull request is the authoritative result.

- **Rules:** `frontend/src/app/pages/site-coordination-plan-rules.spec.ts`: days, overlap, man-days, another site's shifts, the ranges read and the contractors counted.
- **Screen:** `frontend/src/app/pages/site-coordination.spec.ts`: the figures go into the form, a typed first day stays and nothing is saved.
- **Browser:** `tests/e2e/site-coordination.spec.ts`: counted and filled in on desktop and mobile, with Axe.
- **Not covered:** a specialist's or a native speaker's review.

## EV-79d10605-3a1e-4def-93d1-18f79265b83a

**What an invoice must state (BC38)**

**Owner** — Engineering

**Results, 23 December 2026** — Local only, synthetic data, no migration. Hosted CI for the pull request is the authoritative result.

- **Rules and screen:** `frontend/src/app/pages/invoice-particulars.spec.ts`: missing particulars in the decree's order, a customer without a VAT number as a question, 0% lines with and without a statement, an issued invoice's own seller copy, and earlier documents.
- **Browser:** `tests/e2e/invoices.spec.ts`: an empty seller address shows as missing and the invoice is still issued, on desktop and mobile, with Axe.
- **Not covered:** a specialist's or a native speaker's review.

## EV-d02f4257-51e8-49d7-8dca-2c06d89a39a5

**Ten-year insurance and contractor recognition in the dossier (BC36)**

**Owner** — Engineering

**Results, 23 December 2026** — Local only, synthetic data, migration 0105. Hosted CI for the pull request is the authoritative result.

- **Server:** `backend/test/domain/dossier.test.ts` and `dossier-api.test.ts`: both kinds with and without a name, for a company only; `agent-proposals-api.test.ts`: an agent's proposal of either kind is refused.
- **Screen:** `frontend/src/app/pages/dossier.spec.ts`: the form's own words and the law it names, and what it sends.
- **Browser:** `tests/e2e/dossier.spec.ts`: a recognition recorded with its class, with Axe on the open form.
- **Not covered:** a specialist's or a native speaker's review.

## EV-f4885a1c-ed18-425f-a435-5578e19250ab

**Work rules' hours from the plan, and the daily minimum (BC41)**

**Owner** — Engineering

**Results, 23 December 2026** — Local only, synthetic data, no migration. Hosted CI for the pull request is the authoritative result.

- **Rules:** `frontend/src/app/pages/work-rules-suggestion-rules.spec.ts`: days, window, hours per person and week, rounding and the ranges read.
- **Screens:** `work-rules-hours.spec.ts`: the form is filled in without names and without saving. `plan-work-rules.spec.ts`: a day below the minimum.
- **Browser:** `tests/e2e/work-rules-hours.spec.ts` on desktop and mobile, with Axe.
- **Not covered:** a specialist's or a native speaker's review.

## EV-d1937b1d-90b4-4aed-a0c2-7981ef2217c7

**Dust rules on Flemish sites (BC39)**

**Owner** — Engineering

**Results, 23 December 2026** — Local only, synthetic data, no migration. Hosted CI for the pull request is the authoritative result.

- **Screen:** `frontend/src/app/pages/site-dust.spec.ts`: the measures, limits and source on an active Flemish site; nothing for another region, no region or an archived site; nothing to fill in.
- **Browser:** `tests/e2e/site-dust.spec.ts`: a supervisor reads the card on a Flemish site, with Axe; it is absent when the site is Walloon.
- **Not covered:** a specialist's or a native speaker's review.

## EV-ca2b2707-b677-463c-97bd-7ff3b85dff69

**Reading Catena and comparing it with the chain (BC33)**

**Owner** — Engineering

**Results, 23 December 2026** — Local only, invented answers, no migration. Hosted CI for the pull request is the authoritative result.

- **Adapter:** `backend/test/integrations/catena-reader.test.ts`: the three searches and their bodies, paging, a refusal, a lost, late or malformed answer, no token, no contact person passed on, and every missing setting.
- **Server:** `backend/test/worker/chain-api.test.ts`: off by default, administrators only, the company's own number, and an unchanged chain after reading.
- **Screen:** `frontend/src/app/pages/catena-compare.spec.ts` and `project-catena.spec.ts`: matching by number, the differences, incomplete answers and each failure.
- **Browser:** `tests/e2e/project-catena.spec.ts`: comparing and taking over a reference through the local mock, with Axe.
- **Not covered:** any call to RSZ, in simulation or production.

## EV-c264880e-6c51-44f6-b009-4540e7b62d52

**Wage categories in the payroll file (BC35)**

**Owner** — Engineering

**Results, 23 December 2026** — Local only, synthetic data, migration 0131. Hosted CI for the pull request is the authoritative result.

- **Server:** `backend/test/worker/wage-categories-api.test.ts`, 5 tests: dated values, a repeated request, a date already taken, an audit without the category, refused values and roles, and the payroll week with a change on a Wednesday. The privacy, erasure and ended-record tests cover the export and both deletions.
- **Clean-up defect:** the ended-record test failed with a foreign-key error before the clean-up deleted both record kinds, and passes after.
- **Screens:** `wage-categories.spec.ts` and `payroll.spec.ts`: the category that counts on a day, crew leaders, no crew mark for a foreman, the two last columns, and who has no category.
- **Browser:** `tests/e2e/wage-categories.spec.ts`: recorded, refused twice for one date and removed, with Axe, on desktop and mobile; supervisors and workers refused.
- **Not covered:** a payroll provider's import of the two columns; a specialist's or a native speaker's review.

## EV-df8ce0a5-deea-48d9-ae93-8461ae808c0c

**Daily travel per worker (BC35)**

**Owner** — Engineering

**Results, 23 December 2026** — Local only, synthetic data, migration 0111. Hosted CI for the pull request is the authoritative result.

- **Server:** `backend/test/worker/travel-days-api.test.ts`: a mixed trip, one month at a time, a repeated request, a total already there, an audit without role or distance, refused values, a future day and refused roles. The privacy, erasure and retention tests cover the export and both deletions.
- **Screen and file:** `travel-days.spec.ts`: reading kilometres, exact sums, the note under 10 km, the CSV's lines, recording and removing.
- **Browser:** `tests/e2e/travel-days.spec.ts`: recorded, downloaded and removed, with Axe, on desktop and mobile; supervisors and workers refused.
- **Not covered:** a payroll provider's import of the file; a specialist's or a native speaker's review.

## EV-728ff552-4b77-4fe6-a6ae-a09846faf25b

**Certificate checklist per project (BC40)**

**Owner** — Engineering

**Results, 23 December 2026** — Local only, synthetic data, migration 0112. Hosted CI for the pull request is the authoritative result.

- **Server:** `backend/test/worker/project-certificates-api.test.ts`: references, named warranties, what does not apply, a repeated request, a kind already recorded, an audit without references, refused values and roles. `retention-ended-api.test.ts`: the lines go with an archived project.
- **Screen:** `frontend/src/app/pages/project-certificates.spec.ts`: the three states, recording, removing and a kind just taken.
- **Browser:** `tests/e2e/project-certificates.spec.ts` on desktop and mobile, with Axe and keyboard focus.
- **Not covered:** a specialist's or a native speaker's review.

## EV-f39a1703-5352-4abb-9585-7ed54dee8607

**Withheld amounts saved with a payment (BC34)**

**Owner** — Engineering

**Results, 23 December 2026** — Local only, synthetic data, migration 0113. Hosted CI for the pull request is the authoritative result.

- **Server:** `counterparty-payments.test.ts` and `counterparty-payments-api.test.ts`: amounts kept with each revision, none recorded, incomplete or impossible amounts refused, and none on a payment that was not made.
- **Screens and file:** `counterparty-payments.spec.ts` and `withholding-proposal.spec.ts`: entered by hand, carried over from the proposal once and only for the same company, prefilled in a correction, and in the CSV.
- **Browser:** `tests/e2e/withholding-checks.spec.ts`: from the proposal to the saved payment, on desktop and mobile.
- **Not covered:** a specialist's or a native speaker's review.

## EV-57a833d5-461a-41f1-9569-fd033dfb90a6

**Invoices received from suppliers (BC38)**

**Owner** — Engineering

**Results, 23 December 2026** — Local only, synthetic data, migration 0115. Hosted CI for the pull request is the authoritative result.

- **Server:** `backend/test/worker/supplier-invoices-api.test.ts`: recorded once, a repeated request, the same document refused, refused values, project linked and gone, removal, refused roles, an audit without content and the nightly deletion.
- **Reading and screen:** `supplier-invoice-file.spec.ts` and `supplier-invoices.spec.ts`: facts, missing particulars, totals and refused files; nothing sent before saving; the step to the payment.
- **Browser:** `tests/e2e/supplier-invoices.spec.ts` on desktop and mobile, with Axe.
- **Not covered:** a file from a real access point or accounting package; a specialist's or a native speaker's review.

## EV-3ae2d9cf-b566-4194-9f7a-dce8819ba616

**Asking RSZ's withholding service (BC34)**

**Owner** — Engineering

**Results, 23 December 2026** — Local only, with invented answers shaped like the published contract. Hosted CI for the pull request is the authoritative result. **Nothing was sent to RSZ and no company has qualified the adapter.**

- **Reading and asking:** `backend/test/integrations/billretainment-reader.test.ts`: both parts, answers that contradict themselves or name another company, refusals, timeouts, no token, and the settings.
- **Server:** `backend/test/worker/withholding-checks-api.test.ts`: off by default, one company, nothing stored, refused roles and numbers.
- **Screen:** `withholding-consult.spec.ts`: asks only when pressed, never offers a simulation answer, and says why there is none.
- **Browser:** `tests/e2e/withholding-consult.spec.ts` on desktop and mobile, with Axe.
- **Not covered:** RSZ's simulation, its access procedure and token endpoint; a specialist's or a native speaker's review.

## EV-146c5ffe-f84f-45ee-821e-f639e8f95d57

**Public works contracts, claims and periods (BC25)**

**Owner** — Engineering

**Results, 23 December 2026** — Local only, synthetic data, migration 0116. Hosted CI for the pull request is the authoritative result.

- **Periods:** `frontend/src/app/pages/public-contract-rules.spec.ts`: the ticket's example (record on 20 March, invoice due 25 March, sent on 27 March, payment due 3 April, late by one day on 4 April), suspensions, the guarantee by halves, the warranty and the e-invoice advice.
- **Server:** `backend/test/worker/public-contracts-api.test.ts`: roles, bounds, day order, versions, a replayed claim and undoing the marking; `retention-ended-api.test.ts`: deletion with the project.
- **Supervisor:** the same file and `site-public-contract.spec.ts`: days without amounts, only for the supervisor's own site.
- **Screen:** `frontend/src/app/pages/project-public-contract.spec.ts`; `tests/e2e/public-contract.spec.ts` on desktop and mobile, with Axe.
- **Not covered:** a specialist's or a native speaker's review, and whether a period ending on a weekend or holiday runs on.

## EV-4d9b8a71-15a6-419d-831d-3748b9b9e79c

**Contractor recognition and the chain (BC31)**

**Owner** — Engineering

**Results, 23 December 2026** — Local only, synthetic data, migration 0117. Hosted CI for the pull request is the authoritative result.

- **Rules:** `frontend/src/app/pages/recognition-rules.spec.ts`: the class for each amount, the ticket's €400,000 in category D, the thresholds, what one recognition brings for another, the extension day and the levels.
- **Server:** `backend/test/worker/recognitions-api.test.ts`: roles, one line per category, a replay, removal, the audit, and a subcontractor's recognition found by company number.
- **Screens:** `project-recognition.spec.ts` with the printed list, `company-recognitions.spec.ts`; `tests/e2e/recognitions.spec.ts` on desktop and mobile, with Axe.
- **Not covered:** a specialist's or a native speaker's review.

## EV-2fdf8acb-2480-4115-b7bf-80aa08ce066c

**References to prevention documents (BC37)**

**Owner** — Engineering

**Results, 23 December 2026** — Local only, synthetic data, migration 0118. Hosted CI for the pull request is the authoritative result.

- **Rules:** `frontend/src/app/pages/prevention-rules.spec.ts`: the proposed last day, each state, a plan that follows on and one that leaves a gap, and the Committee's day.
- **Server:** `backend/test/worker/prevention-documents-api.test.ts`: roles, bounds, a replay, removal and the audit.
- **Screen:** `prevention-documents.spec.ts`; `tests/e2e/prevention-documents.spec.ts` on desktop and mobile, with Axe.
- **Not covered:** a specialist's or a native speaker's review.

## EV-8bf37272-f7d0-43d0-ae76-0081edb9f958

**Cold and heat tick list in the site diary (BC37)**

**Owner** — Engineering

**Results, 23 December 2026** — Local only, synthetic data, migration 0119. Hosted CI for the pull request is the authoritative result.

- **Rules and server:** `backend/test/domain/site-diary.test.ts`, `backend/test/worker/site-diary-api.test.ts`: each day's own list, ticks kept when a page leaves them out, a replay, a wrong measure refused; `company-choices` tests for the choice.
- **Screen:** `site-diary.spec.ts` (no list by default, no temperature shown), `company-choices.spec.ts`; `tests/e2e/site-diary.spec.ts` on desktop and mobile, with Axe.
- **Not covered:** a specialist's or a native speaker's review.

## EV-c4a3427e-524a-4573-a4ef-bbf5078324d7

**Handover dossier per project (BC40)**

**Owner** — Engineering

**Results, 23 December 2026** — Local only, synthetic data, no migration. Hosted CI for the pull request is the authoritative result.

- **Rules:** `frontend/src/app/pages/handover-rules.spec.ts`: every part, what is not recorded, the file read back, another project's file refused, and the changes.
- **Screen:** `project-handover.spec.ts`; `tests/e2e/project-certificates.spec.ts` downloads a dossier, changes a certificate and compares, on desktop and mobile, with Axe.
- **Not covered:** a project at the server's list limits; a specialist's or a native speaker's review.

## EV-24728521-40eb-4fe9-a060-fa44f71fb1ca

**Structured invoice file (BC38)**

**Owner** — Engineering

**Results, 23 December 2026** — Local only, synthetic data, no migration. Hosted CI for the pull request is the authoritative result.

- **Rules:** `frontend/src/app/pages/e-invoice.spec.ts`: the file read back as the invoice, VAT groups, a credit note's signs, earlier claims, everything that can be missing, addresses and bank accounts; the card on a draft and on an issued invoice.
- **Screen:** `tests/e2e/invoices.spec.ts` downloads the file of an issued progress claim, on desktop and mobile, with Axe.
- **Outside the repository, once:** six synthetic files against the UBL 2.1 schemas and OpenPeppol's rules of release 2026.11, without errors ([how](adr/0092-structured-invoice-file.md#how-it-was-checked)).
- **Not covered:** a real provider or recipient; a specialist's or a native speaker's review.

## EV-75514920-cc9b-4113-a1b8-74a4edf468c8

**The year's kilometres towards the mobility day (BC35)**

**Owner** — Engineering

**Results, 23 December 2026** — Local only, synthetic data, migration 0127. Hosted CI for the pull request is the authoritative result.

- **Count and access:** `backend/test/worker/travel-days-api.test.ts`: nothing added up while the choice is off; the 10 km a day, driving staff, the bicycle and both ends of the year; earlier years refused; supervisors, workers and visitors refused. `company-choices-api.test.ts` covers the choice itself.
- **Screen:** `travel-days.spec.ts` and `company-choices.spec.ts`; `tests/e2e/travel-days.spec.ts` on desktop and mobile with Axe, with the switched-on answer as a stub because the choice is one row for the whole company.
- **Not covered:** a real year of travel; a specialist's or a native speaker's review.

## EV-cfedf0da-7c66-46d7-8e0a-109933d8b063

**Regional rules as company choices, and groundwater in Flanders (BC39)**

**Owner** — Engineering

**Results, 23 December 2026** — Local only, synthetic data, migration 0128. Hosted CI for the pull request is the authoritative result.

- **Choice, region and access:** `backend/test/worker/regional-rules-api.test.ts` and `company-choices-api.test.ts`: each rule on its own, no rule for another or unknown region or an archived site, another site and a worker refused.
- **Screen:** `site-regional-rules.spec.ts` (the limits and classes, a rule switched off, no answer) and `company-choices.spec.ts`; `tests/e2e/site-dust.spec.ts` as the site's supervisor, on desktop and mobile with Axe, with the switched-on answer as a stub.
- **Not covered:** a specialist's or a native speaker's review.


## EV-24a86d49-8e62-444f-a570-ac0e40d17ba3

**Works near a transport pipeline or a gas pipe (BC27)**

**Owner** — Engineering

**Results, 23 December 2026** — Local only, synthetic data, migration 0124. All 1,099 worker tests and 1,056 frontend tests passed. Hosted CI for the pull request is the authoritative result.

- **Server:** `backend/test/domain/ground-works.test.ts`, `ground-works-api.test.ts`, `ready-check-api.test.ts` and `company-choices-api.test.ts`: the new days and their refusals, an older app's save that keeps them, the orders ahead within the caller's scope, and the choice with its audit.
- **Rules and screens:** `ground-works-notes.spec.ts`, `ready-check-rules.spec.ts`, `ground-works.spec.ts` and `company-choices.spec.ts`: the two worked-out dates, the line on each day, and the note switched off.
- **Browser:** `tests/e2e/ground-works.spec.ts`: the line appears and clears, the assigned worker reads the steps, and the note is switched off and on, on desktop and mobile, with Axe.
- **Not covered:** a specialist's or a native speaker's review.


## EV-9baba528-0149-4269-9e88-9cfc177618da

**Private-customer contract checks on a quotation (BC24)**

**Owner** — Engineering

**Results, 23 December 2026** — Local only, synthetic data, migration 0122. Hosted CI for the pull request is the authoritative result.

- **Server:** `backend/test/domain/contract-checks.test.ts` and `backend/test/worker/contract-checks-api.test.ts`: every field stored, replays, stale versions, refusals for supervisors, workers and anonymous requests, an audit event with the version only, and a quotation sent and accepted with every gap recorded.
- **Rules and screen:** `frontend/src/app/pages/contract-check-rules.spec.ts` (the ticket's examples, the 5% limit to the cent, the 30, 15 and 14 days and the year), `contract-checks.spec.ts` and `quotation.spec.ts` (what the customer copy prints).
- **Browser:** `tests/e2e/contract-checks.spec.ts`: from the insurance to a sent quotation, on desktop and mobile, with Axe.
- **Not covered:** a specialist's or a native speaker's review; printing on paper.


## EV-fdd208b5-8185-4f21-9e03-93a62917a0ed

**Risk assessments and toolbox talks per site (BC37)**

**Owner** — Engineering

**Results, 23 December 2026** — Local only, synthetic data, migration 0123. Hosted CI for the pull request is the authoritative result.

- **Server:** `backend/test/worker/site-safety-records-api.test.ts`: roles, another and an unknown site, bounds, the supervisor's days, a replay, a reused id, an archived site, removal and the audit; `retention-ended-api.test.ts`: the lines go with their site.
- **Screen:** `frontend/src/app/pages/site-safety-records.spec.ts`: what an administrator and a supervisor see and send, the review day and a line added later.
- **Browser:** `tests/e2e/site-safety-records.spec.ts` on desktop and mobile, with Axe.
- **Not covered:** a specialist's or a native speaker's review.

## EV-53ff67b4-c217-4a19-a1e1-97d8f142c9e6

**Inspection dossier per site and period (BC37)**

**Owner** — Engineering

**Results, 23 December 2026** — Local only, synthetic data, no migration. Hosted CI for the pull request is the authoritative result.

- **Server:** `backend/test/worker/inspection-dossier-api.test.ts`: what each kind holds and leaves out, another site's hours, a former worker, the audit event, refused periods with nothing audited, roles, and an unknown site.
- **Rules:** `frontend/src/app/pages/inspection-rules.spec.ts`: days covered, partly or not; posted and unknown workers; companies and former workers whose papers are not read; the kinds asked per site.
- **Screen:** `frontend/src/app/pages/site-inspection.spec.ts`; `tests/e2e/site-inspection.spec.ts` on desktop and mobile, with Axe.
- **Not covered:** a specialist's or a native speaker's review.

## EV-12a591c9-44a9-4d88-a2fe-726d271a3eda

**Register of equipment inspections (BC37)**

**Owner** — Engineering

**Results, 23 December 2026** — Local only, synthetic data, migration 0144. Hosted CI for the pull request is the authoritative result.

- **Server:** `backend/test/worker/equipment-inspections-api.test.ts`: off by default, switched off without losing lines, replay, refused fields, audit without text, roles, the dossier, and retention while switched off; the choice itself in `company-choices.test.ts` and `company-choices-api.test.ts`.
- **Screen:** `frontend/src/app/pages/equipment-inspections.spec.ts`, `inspection-rules.spec.ts` and `company-choices.spec.ts`; `tests/e2e/equipment-inspections.spec.ts` on desktop and mobile, with Axe.
- **Not covered:** a specialist's or a native speaker's review.

## EV-7f0c3a52-8f43-4f0e-a3f5-5b9d1e64c2d7

**Log of accidents and first aid (BC37)**

**Owner** — Engineering

**Results, 23 December 2026** — Local only, synthetic data, migration 0145. Hosted CI for the pull request is the authoritative result.

- **Server:** `backend/test/worker/accident-log-api.test.ts`: off by default, switched off without losing lines, replay, versions, refused fields, roles, audited readings without text, retention while switched off, export and erasure; the choice in `company-choices.test.ts` and `company-choices-api.test.ts`; the export section in `privacy-api.test.ts`.
- **Screen:** `frontend/src/app/pages/accidents.spec.ts`, `accident-rules.spec.ts` and `company-choices.spec.ts`; `tests/e2e/accidents.spec.ts` on desktop and mobile, with Axe.
- **Not covered:** a specialist's, a data protection adviser's or a native speaker's review.


## EV-fec0d4cc-ecb5-4e95-8ab5-2083648dfe22

**iCalendar files and days off of one site or region (BC12)**

**Owner** — Engineering

**Results, 23 December 2026** — Local only, synthetic data, migration 0125. Hosted CI for the pull request is the authoritative result.

- **Server:** `backend/test/worker/calendar-api.test.ts`: site and region entries listed apart, replay with their scope, unknown site or region and both together refused, a reason kept only at a site the day off reaches, and none of them on a worker's Today.
- **File:** `frontend/src/app/shared/ical.spec.ts`: exclusive ends, folded lines, moments in UTC in winter and summer, lengths, and what is named as not read.
- **Screen:** `frontend/src/app/pages/calendar-ical.spec.ts` and `plan.spec.ts`: events picked by year and kind, an event already there, and a warning only for shifts at the site.
- **Browser:** `tests/e2e/calendar.spec.ts`: a file's event added for one site and removed, on desktop and mobile, with Axe.
- **Not covered:** files of particular calendar apps; a native speaker's review of the Dutch and French.

## EV-0ffa0e23-20ab-49b5-9c0b-7a2be0c0d140

**Weather stops and the hours lost (BC6)**

**Owner** — Engineering

**Results, 23 December 2026** — Local only, synthetic data, migration 0140. Hosted CI for the pull request is the authoritative result.

- **Server:** `backend/test/worker/weather-stops-api.test.ts`: who may record, a resend stored once, planned times kept when the plan changes, a phone without a crew list, versions, withdrawal, and time at another site shown to the office only. `privacy-api`, `erasure-api` and `retention-records-api` tests: export, erasure and deletion with the plan.
- **Hours:** `frontend/src/app/shared/weather-stops.spec.ts`: start at 07:30, stop at 10:00 and planned to 16:00 gives six hours lost; overlapping stops, time recorded during the stop, approved leave, and payroll lines that reconcile.
- **Screens:** `site-weather-stop.spec.ts`, `weather-month.spec.ts` and `company-choices.spec.ts`: recording with and without a signal, resuming, the art. 4 line for the office only.
- **Browser:** `tests/e2e/weather-stop.spec.ts`: a stop recorded offline, sent once and read by the office, on desktop and mobile, with Axe.
- **Not covered:** legal validation, a payroll provider's own codes, and a native speaker's review of the Dutch and French.

## EV-cafc07b1-e0f5-4dea-ac37-82df686bfcca

**Weekend-work letters and notes from the plan (BC22)**

**Owner** — Engineering

**Results, 23 December 2026** — Local only, synthetic data, migration 0141. Hosted CI for the pull request is the authoritative result.

- **Server:** `backend/test/domain/weekend-work.test.ts` and `backend/test/worker/weekend-notices-api.test.ts`: what a letter holds, a resend stored once, removal, administrators only, audit without the address or ground, and the arrangement that covers Saturdays. `privacy-api`, `retention-records-api` and `absence-requests-api` tests: export, deletion with the plan, and the construction rest mark on the plan.
- **Deadlines:** `frontend/src/app/shared/weekend-work.spec.ts`: a crew of three planned on Saturday 16 January 2027 shows on 14 January a letter due by 15 January; the 24 hours after the start; holidays and replacement days; the suggestion after a third letter; notes on the planned week.
- **Screens:** `weekend-work.spec.ts` and `catch-up-rest.spec.ts`: the letter filled in, recorded, then printed; nothing printed when the record is refused; the work rules covering the day; construction rest listed apart.
- **Browser:** `tests/e2e/weekend-work.spec.ts`: from the plan to the recorded letter, on desktop and mobile, with Axe.
- **Not covered:** legal validation, the office that receives the letter today, and a native speaker's review of the Dutch and French.


## EV-b4d54f32-9104-4c63-807d-d9e6101b3d75

**A public claim's detailed statement, and the contract reference on the e-invoice (BC25)**

**Owner** — Engineering

**Results, 23 December 2026** — Local only, synthetic data, migration 0129. Hosted CI for the pull request is the authoritative result.

- **Server:** `backend/test/worker/public-contracts-api.test.ts`: the lines, the claim's amount and version, a repeated and a stale save, refused lines, supervisors refused, lines gone with their claim. `quotations-api.test.ts`: a version of 200 long lines in one request.
- **Rules and screen:** `claim-statement-rules.spec.ts`, `claim-statement.spec.ts` and `e-invoice.spec.ts` (the reference in the file, on the card, and when it cannot be read).
- **Browser:** `tests/e2e/public-contract.spec.ts` on desktop and mobile with Axe: an item typed by hand, 20 m above the list, the claim's new amount and the document.
- **Not covered:** the printed page itself, the e-invoice file with a contract reference against OpenPeppol's validation rules, and a specialist's or a native speaker's review.


## EV-a25e5867-0742-4cb4-8672-6d2813033d4c

**Purchase requests, orders and deliveries (BC13)**

**Owner** — Engineering

**Results, 23 December 2026** — Local only, synthetic data, migration 0121. Hosted CI for the pull request is the authoritative result.

- **Server:** `backend/test/domain/purchases.test.ts` and `backend/test/worker/purchases-api.test.ts`: who may ask, order, record and read; no price for a supervisor or worker; replays, a note number recorded twice, versions, the photo budget, retention (one database call on a night without work); `privacy-api.test.ts` for export and erasure.
- **Screen:** `purchases.spec.ts` (shared and page), `deliveries.spec.ts` and `site-diary.spec.ts` in `frontend/src/app`.
- **Browser:** `tests/e2e/purchases.spec.ts`: ten asked, ten ordered, eight recorded offline with a photographed note and counted once, two short on the project, no price in what the worker's phone receives, on desktop and mobile with Axe.
- **Not covered:** the supplier's invoice, a physical phone, and a native speaker's review of the Dutch and French texts.


## EV-12622b48-a8cd-4b67-a1cd-3fb171fb511c

**Flemish statement and documents per direct contract (BC36 with BC4)**

**Owner** — Engineering

**Results, 23 December 2026** — Local only, synthetic data, migration 0142. Hosted CI for the pull request is the authoritative result.

- **Server:** `backend/test/domain/chain.test.ts` and `chain-api.test.ts`: the days and their refusals, none for the client, kept by another change, refused for a supervisor, and an audit without days.
- **Screen:** `frontend/src/app/pages/project-chain.spec.ts`: only for a direct contract on a Flemish site, one tap per step, and the letter per language with and without the documents.
- **Browser:** `tests/e2e/chain-statement.spec.ts`: the letter alone when printing, a refused and a corrected day, on desktop and mobile, with Axe.
- **Not covered:** a specialist's or a native speaker's review.

## EV-78c1a700-cb82-4e6a-92ca-92f779da7a26

**The day a Limosa receipt was seen, as a company choice (BC36 with BC4)**

**Owner** — Engineering

**Results, 23 December 2026** — Local only, synthetic data, migration 0146. Hosted CI for the pull request is the authoritative result.

- **Server:** `backend/test/worker/limosa-seen-api.test.ts` and `ready-check-api.test.ts`: refused and hidden while the choice is off, administrators and posted workers only, no day to come, cleared when no longer posted, export and erasure, and an audit without the day.
- **Screen:** `dossier-rules.spec.ts`, `dossier.spec.ts` and `company-choices.spec.ts` under `frontend/src/app/pages/`: the question goes, and returns when a recorded declaration has ended since.
- **Browser:** `tests/e2e/limosa-seen.spec.ts`: off, on, one tap and cleared, on desktop and mobile, with Axe.
- **Not covered:** a specialist's or a native speaker's review.

## EV-0e1829c9-ed06-4c37-9da2-db4e6ae04f1c

**GIPOD on Flemish permits and the lines on signs for the crew (BC16)**

**Owner** — Engineering

**Results, 23 December 2026** — Local only, synthetic data, migration 0143. Hosted CI for the pull request is the authoritative result.

- **Server:** `backend/test/domain/site-permits.test.ts` and `backend/test/worker/site-permits-api.test.ts`: the fields and their refusals, kept by another change, never in the crew's answer or the audit trail, and the site's region in the crew's answer.
- **Screen:** `site-permit-rules.spec.ts`, `site-permits.spec.ts` and `crew-permits.spec.ts` under `frontend/src/app/pages/`: Flanders only and never another kind; the lines by kind and region, and none from 1 June 2027.
- **Browser:** `tests/e2e/site-permits.spec.ts`: recorded by the office and read by the crew, on desktop and mobile, with Axe.
- **Not covered:** a specialist's or a native speaker's review.


## EV-9dd805c8-1548-4c9c-b71d-fc2876b0d50b

**Renovation premium sheet per invoice (BC17)**

**Owner** — Engineering

**Results, 23 December 2026** — Local only, synthetic data, migration 0147. Hosted CI for the pull request is the authoritative result.

- **Server:** `backend/test/domain/premium-sheets.test.ts` and `backend/test/worker/premium-sheets-api.test.ts`: each kind of value, another project's site and an unknown line refused, replays, stale versions, a statement only for an issued invoice and unchanged after a later rules version, the sheet gone with a discarded draft, refusals for supervisors, workers and anonymous requests, and audit events with versions only.
- **Rules and screen:** `frontend/src/app/pages/premium-rules.spec.ts` (the ticket's examples, limits, €1,000 to the cent, both application dates, Brussels and Wallonia) and `premium-sheet.spec.ts` (advice while typing, the photo, the form's declarations, issued sheets).
- **Browser:** `tests/e2e/premium-sheet.spec.ts`: a synthetic Flemish renovation from a missing Rd value to an issued sheet that stays the same, on desktop and mobile, with Axe.
- **Not covered:** a specialist's or a native speaker's review; an application to a region; printing on paper.


## EV-a17b6e7d-2985-4845-9c0a-542724ecb96b

**Excavated soil in Wallonia and Brussels as regional rules (BC39)**

**Owner** — Engineering

**Results, 23 December 2026** — Local only, synthetic data, migration 0130. Hosted CI for the pull request is the authoritative result.

- **Choice, region and access:** `backend/test/worker/regional-rules-api.test.ts` and `company-choices-api.test.ts`: each rule only in its own region and only when switched on.
- **Screen:** `site-regional-rules.spec.ts` (both cards, no answer, a site without a region) and `company-choices.spec.ts`; `tests/e2e/site-dust.spec.ts` for the Walloon card, on desktop and mobile with Axe, with the server's answer as a stub.
- **Text:** read by an AI against the two saved decrees. Not covered: a specialist's or a native speaker's review.
