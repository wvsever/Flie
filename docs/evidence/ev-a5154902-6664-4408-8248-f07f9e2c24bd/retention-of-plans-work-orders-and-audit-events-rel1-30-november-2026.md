# Retention of plans, work orders and audit events (REL1), 30 November 2026

[Back to Security and privacy](../ev-a5154902-6664-4408-8248-f07f9e2c24bd.md)

**Results: retention of plans, work orders and audit events (REL1), 30 November 2026** — Three more retention periods, each unset by default ([ADR 0012](../../adr/0012-record-retention.md#amendment-plans-accepted-work-orders-and-audit-events-30-november-2026)). Local D1 and R2 in workerd, synthetic data only.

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
- **Found by the capacity run and fixed:** see the capacity results in [EV-e4020727-48dc-4cb4-938e-42cc3b842c82](../ev-e4020727-48dc-4cb4-938e-42cc3b842c82.md). The first version's nightly run read 10,849 rows and made 77 D1 calls. The other sweeps now skip a night that deleted time records, run with smaller limits, and walk old audit events through an index range. The photo sweep, built earlier, made one D1 call per expired photo and now makes one per batch.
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
