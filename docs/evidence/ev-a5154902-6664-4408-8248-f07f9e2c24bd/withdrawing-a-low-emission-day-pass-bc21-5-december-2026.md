# Withdrawing a low-emission day pass (BC21), 5 December 2026

[Back to Security and privacy](../ev-a5154902-6664-4408-8248-f07f9e2c24bd.md)

**Results: withdrawing a low-emission day pass (BC21), 5 December 2026** — [ADR 0035 implementation note](../../adr/0035-low-emission-zones.md#implementation-note-withdrawing-a-day-pass-5-december-2026), migration `0070`. Local only, an invented zone, van and pass reference on `example.invalid`. Linux container shared with another check at the same time, Node 22.23.5, after merging `55f83ed` from main.

`CHECK_PORT_OFFSET=100 npm run check` passed with exit 0 in 744 seconds on the first run. Before it, the browser tests could not start: applying 64 migrations makes wrangler print about 1 MiB, past the default output buffer of `scripts/local-d1.ts`, so the local database build failed; it now has the 64 MiB buffer the other wrangler scripts use.

| Check | Actual result |
| --- | --- |
| Backend unit (Node) | 418/418, among them the optional withdrawal reason (at most 200 characters) |
| Backend in workerd | 813/813; the low-emission API file 23/23, with withdrawal by an administrator, the count after withdrawal, a replay (200, the stored pass, one audit event), another reason (409 `withdrawn`), re-recording the same vehicle, zone and day, 404 for an unknown or malformed id, 403 for supervisors and workers and 401 without a session |
| Node host tests | 21/21 |
| Angular | 669/669 in 101 files, with a withdrawn pass left out of the count and the warning, and the withdraw form on the Plan page |
| Lint, type checks, format, docs, secrets, licences, release notes, workload | ok |
| Backup rehearsal | 18/18 over 84 tables |
| Bootstrap rehearsal | 10/10 |
| Node host rehearsal | 15/15 |
| Smoke | 14/14 |
| First download | 298.95 kB raw of 300 kB, unchanged by this ticket; 80.86 kB with Brotli |
| Demo browser tests | 19 passed, 2 skipped |
| Browser tests | 230/230; the low-emission test now withdraws the recorded pass with a reason, sees the count fall from 1 to 0 and the warning's actions return, records a new pass for the same day, with Axe on the open form and after |
| Demo snapshot | not regenerated: the demo data is unchanged and the existing pass can be withdrawn in the demo |
