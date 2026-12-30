# A vehicle's cost from an invoice or receipt (BC45)

[Back to the release evidence index](../test-and-release-evidence.md)

## EV-e19e9fac-cc75-4e54-bab0-73dba1256cc7

**A vehicle's cost from an invoice or receipt (BC45)**

**Owner** — Engineering

**Results, 30 December 2026** — Local only, synthetic data. Hosted CI for the pull request is the authoritative result.

- **Page:** `vehicle-cost-source-rules.spec.ts` and `vehicle-costs.spec.ts`: amounts without VAT, credit notes and older invoices left out, no worker's name or words, the hint that a line looks recorded, a list that is cut off, and lists that cannot be read.
- **Browser:** `vehicle-costs.spec.ts` on phone and desktop sizes, with an accessibility check: a synthetic invoice recorded, taken over and saved with one van's share.
- **Not covered:** an approved receipt in the browser test, and a native speaker's review of the Dutch and French texts.
