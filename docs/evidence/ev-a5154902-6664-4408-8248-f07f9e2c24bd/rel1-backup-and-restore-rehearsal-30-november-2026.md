# REL1 backup and restore rehearsal, 30 November 2026

[Back to Security and privacy](../ev-a5154902-6664-4408-8248-f07f9e2c24bd.md)

**Results: REL1 backup and restore rehearsal, 30 November 2026** — Commit `87e645acc6ddac2f545f7a1e42ed7f0fe3a46fc9`. `npm run rehearse:backup`: 17 of 17 checks passed, in 29.8 seconds locally (seed 10.1 s, backup 5.2 s, restore 4.5 s, verify 10.0 s).

- **What it covered:** 25 tables and 39 rows, including the migration log, a work order and 3 synthetic photos; the export was 23,237 bytes.
- **Checks:**
  - Every non-empty table was identical after the restore.
  - The restored database had no pending migrations.
  - Every restored photo matched its recorded SHA-256.
  - After one restored row was changed, the comparison reported the difference.
- **Runs:** in `npm run check` (pass, with 372 backend, 90 Angular, 68 Playwright tests and 14 of 14 smoke checks) and as a CI step.
- **Tooling finding:** `wrangler d1 export` has no `--persist-to` option. The rehearsal gives each side its own project directory instead, which matches how an operator works with separate environments.
- **Not proven locally:** remote export limits and duration, D1 Time Travel, R2 throughput for large photo sets, and a restore into a real staging account.

**CI for the backup rehearsal** — Run 32 at `99e3b30cc3240223106e172306a8e19890e75675` (https://github.com/wvsever/Flie/actions/runs/46333986032): **success**, including the new rehearsal step.
