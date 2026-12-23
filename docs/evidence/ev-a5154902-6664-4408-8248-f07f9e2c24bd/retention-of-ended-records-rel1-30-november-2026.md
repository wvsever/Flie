# Retention of ended records (REL1), 30 November 2026

[Back to Security and privacy](../ev-a5154902-6664-4408-8248-f07f9e2c24bd.md)

**Results: retention of ended records (REL1), 30 November 2026** — [ADR 0012 amendment](../../adr/0012-record-retention.md#amendment-ended-and-archived-records-30-november-2026), migration `0018`. Local only, synthetic data, at commit `2af4490`. `npm run check` passed (exit 0):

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
