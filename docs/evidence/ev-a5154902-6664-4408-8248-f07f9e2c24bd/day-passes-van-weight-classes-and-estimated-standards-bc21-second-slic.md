# Day passes, van weight classes and estimated standards (BC21, second slice), 5 December 2026

[Back to Security and privacy](../ev-a5154902-6664-4408-8248-f07f9e2c24bd.md)

**Results: day passes, van weight classes and estimated standards (BC21, second slice), 5 December 2026** — [ADR 0035 amendment](../../adr/0035-low-emission-zones.md#proposed-amendment-day-passes-weight-classes-and-estimated-standards-5-december-2026), accepted by the owner on 5 December 2026, migration `0065`. Local only, an invented zone, rule and pass reference on `example.invalid`; Flie buys no pass and claims no city's rule. Linux container shared with four other checks at the same time (load average 20 to 35), Node 22.23.5, after merging `a94633d` from main.

`CHECK_PORT_OFFSET=400 npm run check` was run five times and never exited 0: each run failed in the backend suite on 5-second test timeouts only, and the steps after it (Node host, smoke, bundle and the full browser suite) were then not run, so they were run on their own. Every timed-out test passed when its file was run alone.

| Check | Actual result |
| --- | --- |
| Backend unit (Node) | 413/413 in every run |
| Backend in workerd | 799 of 800 in the last two runs; the failures were timeouts in `customer-privacy-api` (erasing a customer, 1.5 s alone), `erasure-api`, `demo-snapshot`, `chain-api`, `payroll-api`, `planning-api`, `retention-records-api` and `ciao-client-assertion`, and once a worker that could not start because the frontend was being rebuilt; all passed alone (5 files 41/41, 4 files 43/43, 1 file 5/5). The low-emission API tests pass: 19/19 with the domain tests 28/28 |
| Angular | 641/641 in 98 files |
| Lint, type checks, format, docs, secrets, licences, release notes, workload | ok |
| Backup rehearsal | 18/18 over 84 tables |
| Bootstrap rehearsal | 10/10 |
| Node host rehearsal | 15/15 (run alone) |
| Smoke | 14/14 (run alone) |
| First download | 298.95 kB raw of 300 kB, unchanged by this ticket; 80.84 kB with Brotli |
| Demo browser tests | 19 passed, 2 skipped |
| Browser tests | 218 passed and 4 failed in `work-orders.spec.ts` on a phone, each at sign-in waiting 5 s for the first page; that file alone passed 8/8. The low-emission browser test (two days, one kept with a reason, one with a day pass, the estimate shown, Axe on each step) passed 4/4 alone |
| Demo snapshot | regenerated, 4,026 rows in 77 tables |
