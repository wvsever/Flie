# Holiday and absence requests (E2, first slice), 30 November 2026

[Back to Security and privacy](../ev-a5154902-6664-4408-8248-f07f9e2c24bd.md)

**Results: holiday and absence requests (E2, first slice), 30 November 2026** — [ADR 0024](../../adr/0024-absence-requests.md), migration `0026`. Local only, synthetic data, on top of `c932b49`. `npm run check` passed (exit 0):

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
