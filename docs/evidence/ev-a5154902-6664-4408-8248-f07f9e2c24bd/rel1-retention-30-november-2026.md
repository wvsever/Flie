# REL1 retention, 30 November 2026

[Back to Security and privacy](../ev-a5154902-6664-4408-8248-f07f9e2c24bd.md)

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
