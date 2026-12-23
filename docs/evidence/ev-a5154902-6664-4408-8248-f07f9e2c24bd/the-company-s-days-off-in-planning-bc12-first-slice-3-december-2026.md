# The company's days off in planning (BC12, first slice), 3 December 2026

[Back to Security and privacy](../ev-a5154902-6664-4408-8248-f07f9e2c24bd.md)

**Results: the company's days off in planning (BC12, first slice), 3 December 2026** — [ADR 0033](../../adr/0033-company-calendar.md), accepted, migration `0043`. Local only, synthetic calendars invented for the tests and the demo; the project ships no dates as law.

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
