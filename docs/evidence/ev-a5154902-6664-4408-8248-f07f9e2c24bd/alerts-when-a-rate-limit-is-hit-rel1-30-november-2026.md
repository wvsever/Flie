# Alerts when a rate limit is hit (REL1), 30 November 2026

[Back to Security and privacy](../ev-a5154902-6664-4408-8248-f07f9e2c24bd.md)

**Results: alerts when a rate limit is hit (REL1), 30 November 2026** — [ADR 0015 amendment](../../adr/0015-rate-limits.md#amendment-alerts-when-a-limit-is-hit-30-november-2026), migration `0022`. Local only, synthetic data, on top of `50ce6de`. `npm run check` passed (exit 0):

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
