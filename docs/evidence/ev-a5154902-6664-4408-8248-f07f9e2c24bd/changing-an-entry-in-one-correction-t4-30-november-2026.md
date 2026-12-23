# Changing an entry in one correction (T4), 30 November 2026

[Back to Security and privacy](../ev-a5154902-6664-4408-8248-f07f9e2c24bd.md)

**Results: changing an entry in one correction (T4), 30 November 2026** — [ADR 0008 amendment](../../adr/0008-timesheet-approval.md#amendment-changing-an-entry-in-one-correction-t4-30-november-2026). Local only, synthetic data, at commit `b4b561f`. `npm run check` passed (exit 0):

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
