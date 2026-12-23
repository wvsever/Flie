# Erasure labels and a bounded time-sweep check (REL1 follow-up), 30 November 2026

[Back to Security and privacy](../ev-a5154902-6664-4408-8248-f07f9e2c24bd.md)

**Results: erasure labels and a bounded time-sweep check (REL1 follow-up), 30 November 2026** — Two consequences of ended-record retention, fixed on top of `62b0393`. Local only, synthetic data.

| Check | Actual result |
|---|---|
| Duplicate label, reproduced | A new test in `retention-ended-api.test.ts` erases two former workers (`Former worker 1` and `2`), lets the nightly run delete the first, and erases a third. Against the previous erasure code it **failed**: the third got `Former worker 2` a second time. |
| Duplicate label, fixed | With the counter (migration `0019`, `erasure_labels`, seeded from the existing count), the third gets `Former worker 3`. The 15 existing erasure tests pass unchanged. |
| Time-sweep worker check | Now a window of at most 50 workers a night. Same capacity workload, before and after: busiest night 4,924 → 4,572 rows read, rows read over the whole drain 273,352 → 242,588, D1 calls per night 19 both times. The time-record backlog took 26 nights before and 23 after; the other sweeps 91 and 96 nights, which varies with the random order. |
| Full check | `npm run check` passed (exit 0): 479 backend tests in 36 files, 122 Angular tests in 25 files, both workloads, 14/14 smoke checks, 18/18 backup rehearsal checks, 10/10 bootstrap checks, the demo rehearsal and 102 Playwright tests. The initial bundle is 298.50 kB. |

**CI run for the follow-up and a time on the minute, 30 November 2026** — CI run 46409083603 at `d797272` (https://github.com/wvsever/Flie/actions/runs/46409083603) **failed** five browser tests. The first, on mobile, filled the correction time `2026-11-30T11:30:00`; Chromium keeps a `datetime-local` value with zero seconds as `11:30`, so Playwright refused the fill as malformed. That left the shared demo worker clocked in, and four desktop tests that start work for the same worker then timed out. A local Chromium check confirmed it: `…T11:30:00` fails to fill, `…T11:30` and `…T11:30:07` fill. The test now leaves out zero seconds, as the browser does; the 6 timesheet browser tests pass. The failure did not come from the retention change, and happens when the clock lands on second 00.
