# Versioned payroll mappings and a reconciled payroll file (E2, second slice), 30 November 2026

[Back to Security and privacy](../ev-a5154902-6664-4408-8248-f07f9e2c24bd.md)

**Results: versioned payroll mappings and a reconciled payroll file (E2, second slice), 30 November 2026** — [ADR 0023](../../adr/0023-payroll-mappings.md), migration `0028`. Local only, synthetic data and invented `EX-` codes, on top of `94e807a`. `E2E_PORT=8799 DEMO_E2E_PORT=8800 npm run check` passed (exit 0):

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
