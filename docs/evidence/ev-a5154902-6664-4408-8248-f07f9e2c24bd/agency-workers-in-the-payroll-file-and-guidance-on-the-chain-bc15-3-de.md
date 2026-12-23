# Agency workers in the payroll file, and guidance on the chain (BC15), 3 December 2026

[Back to Security and privacy](../ev-a5154902-6664-4408-8248-f07f9e2c24bd.md)

**Results: agency workers in the payroll file, and guidance on the chain (BC15), 3 December 2026** — Local only, synthetic data. The [amendment of 3 December 2026](../../adr/0038-agency-workers.md#amendment-agency-workers-in-the-payroll-file-and-guidance-on-the-chain-accepted-3-december-2026) (migration 0053), accepted. `frontend/src/app/shared/payroll.spec.ts`, `frontend/src/app/pages/payroll.spec.ts`, `frontend/src/app/pages/payroll-settings.spec.ts`, `backend/test/worker/payroll-api.test.ts`, `tests/e2e/agency-invoices.spec.ts` and the demo walk. `E2E_PORT=9610 npm run check`: pass (backend 345 + 710 + 21 tests, frontend 482 tests, 196 browser tests, demo walk 17); `npm run check:bundle`: 299.98 kB of 300.00 kB for the first download, unchanged, as every change is in lazy chunks.

| Check | Actual result |
|---|---|
| Agency-only week, own-company week, mixed week (agency Monday to Wednesday, own company from Thursday, holiday on Friday), agency engagement ended before the week, under `leave-out` | Pass: no line for the agency-only worker; the mixed worker's Thursday, Friday and Friday's holiday in the file and Monday to Wednesday listed (16:00 of 40:00 in the page test); the others unchanged; the reconciliation matches and the file plus the listed hours equals the approved total |
| The same week under `mark` and `include` | Pass: every approved minute in the file; under `mark` an `agency` column names the agency on the agency's days and is empty elsewhere; under `include` the file is byte-identical to one built without a choice and nothing is listed; both reconcile |
| A week not approved, agency-only and mixed | Pass: under `leave-out` the agency-only worker is listed as not approved and not held back, the mixed one is held back; under the other values both are held back |
| `GET` and `PUT /payroll-policy`: supervisor, worker, no session; default; unknown value; missing version; an older version | Pass: 403, 403, 401; `leave-out` version 0; 422 `agencyWorkers`; 422 `version`; 409 `stale-version`; each save audited with the value and version |
| The payroll week carries the choice and the engagements with the agency flag | Pass, API test and the demo check *an agency worker left out of last week's payroll file* |
| Guidance on the agency invoices page and the project chain, with RSZ's source | Pass: shown in English in the browser test; text only, no warning computed |

**Not yet evidenced** — A payroll office's confirmation of the default and of the `mark` column; comparing an agency invoice with only the agency's days of a mixed week; a screen-reader check of the new listing.
