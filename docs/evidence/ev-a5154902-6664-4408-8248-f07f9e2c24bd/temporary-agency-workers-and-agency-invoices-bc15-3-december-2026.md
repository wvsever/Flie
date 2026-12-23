# Temporary agency workers and agency invoices (BC15), 3 December 2026

[Back to Security and privacy](../ev-a5154902-6664-4408-8248-f07f9e2c24bd.md)

**Results: temporary agency workers and agency invoices (BC15), 3 December 2026** — Local only, synthetic data. The [first slice](../../adr/0038-agency-workers.md) (migration 0050), accepted. `backend/test/domain/agency-invoices.test.ts`, `backend/test/worker/agency-invoices-api.test.ts`, the retention and export tests, `tests/e2e/agency-invoices.spec.ts`, the accessibility screens and the demo guide. `npm run check`: every step passed except `e2e`, where 182 browser tests passed and `overview.spec.ts` failed on both projects in the full run, the supervisor's overview not yet listing the order the worker had just sent; that test passed on both projects when run alone, and this change touches no work order. Backend: 322 tests in the Workers pool, 663 on Node.js and 21 more; frontend 436; demo guide 15.

| Check | Actual result |
|---|---|
| 38 approved hours against 40 on the invoice | Pass: a two-hour difference; disputed with a note, the approved minutes stored with the decision; the audit event holds the decision and version only |
| Accepting with and without a note; a dispute without a note; nothing approved | Pass: accepted; 422 on the note; the decision stores no approved figure |
| A decision made against an approval that changed | Pass: 409 `stale-approval` |
| A replayed line and decision; the same id with another body; an outdated version | Pass: the stored line, nothing added; 409 `mutation-reused`; 409 `stale-version` |
| A second line for the same agency, week and worker; a corrected line; a withdrawn line | Pass: 409 `line-exists`; the decision reopens; changes refused with `withdrawn`, a new line allowed |
| An employer that is not an agency; a worker without an engagement with the agency that week; an engagement that ended | Pass: 409 `not-an-agency`, `no-agency-engagement`; past weeks keep their lines |
| The own company marked as an agency; a flag that is not a boolean | Pass: 409 `own-company`; 422 |
| A supervisor, a worker, no session; unknown agency, worker and line ids | Pass: 404, 404, 401; 404 |
| Retention of lines older than the time records, with their audit events; export | Pass: deleted by week; the worker's export lists their lines |
| Browser: an administrator opens **Agency invoices** from Payroll, types 10 hours against 8 approved, sees +2:00 and disputes with a note; axe | Pass on mobile and desktop chromium |
| 320 CSS pixels in French with WCAG text spacing | Pass after letting the agency card shrink so its table scrolls inside the card |
| Demo guide: Kevin Vermeulen sees +2:00 to decide last week and the accepted week before | Pass |
| First download | Main script 288,785 to 288,765 bytes; 300.00 to 299.98 kB of the 300 kB budget, as the payroll route now loads its own routes file |

**Not yet evidenced** — An agency worker's official registration under the agency's number with CIaO or Checkinatwork ([Q-98da0e39-f7df-4816-8979-129e392d5f4f](../../open-questions-details.md#q-98da0e39-f7df-4816-8979-129e392d5f4f)); a real agency invoice; receiving invoices over Peppol.
