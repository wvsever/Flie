# T3 corrections, 29 November 2026

[Back to Security and privacy](../ev-a5154902-6664-4408-8248-f07f9e2c24bd.md)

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
