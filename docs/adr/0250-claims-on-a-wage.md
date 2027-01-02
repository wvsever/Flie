# ADR 0250 — Claims on a worker's wage: only the days, encrypted, as a company choice

Status: accepted by the agent on 2 January 2027, for the later slice of [BC82](../belgian-construction/bc82.md), which the project owner accepted on 24 December 2026 on the condition that personal data is encrypted and can be deleted ([D-fe4c4a45-76a7-4255-9b3f-46cf0e9ccdf4](../decisions/d-fe4c4a45-76a7-4255-9b3f-46cf0e9ccdf4.md#d-fe4c4a45-76a7-4255-9b3f-46cf0e9ccdf4)). Built locally with synthetic data; nothing is deployed. The legal reading is an AI review; no lawyer checked it.

## Context

A bailiff or the tax collector can claim part of a worker's wage. The company must then declare within fifteen days what it owes (Judicial Code, art. 1452, `judicial-code-part-5-seizure-1967`) and hold back the part that is not protected (art. 1409). The payroll office works out that part, but only if somebody passes the letter on in time. [ADR 0158](0158-claims-on-a-payment.md) covers claims on what the company owes to another company and left this out.

## Decision

- **One company choice, `wageClaims`, off by default**, a row of `company_choice_values`. Administrators only.
- **Only the days**, one record per letter in `sealed_worker_records` (register `wage-claim`, migration 0370, [ADR 0153](0153-encrypted-personal-records.md)): the worker, the day the letter came, the day it went to the payroll office, the day of the declaration and the day the claim ended. A worker can have several.
- **Never recorded:** who claims, why, the kind of claim, a reference, an amount or the letter itself. The payroll office has the letter.
- **The page says what is still to do:** pass the letter on, and the last day for the declaration, worked out as in ADR 0158 and called an estimate. It names another claim on the same wage that still runs, because the declaration must mention it.
- **No kind, so always fifteen days.** The page says that maintenance, a signed transfer of wage and collective debt settlement have rules of their own. Asking for the kind would record more about somebody's private life than the reminder needs.
- **Nothing is blocked, sent or worked out.** The payroll file says nothing about a claim.
- **Each reading of the list is audited**, because it shows that somebody has a debt. The audit names neither the worker nor a day.
- **Deleting:** an administrator at any time, also while the choice is off; on erasure, with the audit events; and with ended records, counted from the end of the year in which the claim ended. A claim that still runs is kept, because paying off can take years: its `kept_from` is the year 9999. In the worker's data export.

## Consequences

- Readable in the database without the key: whose record it is, that it is a claim on a wage, and whether and in which year it ended. The other registers have the same limit; only the key hides the days.
- A claim nobody closes stays until somebody removes it or the worker is erased.
- A Worker rolled back to the previous version ignores these records and still deletes them.

Not built: a line on the Overview or in the weekly office e-mail, a line on the page for a worker who leaves, and a sheet with facts for the declaration.

## Alternatives considered

- **A worker as a party of ADR 0158.** That record holds the creditor, the reference and the amount, which nobody needs here.
- **Working out the part that may be held back.** It depends on other income and dependent children, which Flie does not know and need not know.

Evidence: [EV-01ed440a-083d-4c04-8748-b59995a15854](../evidence/ev-01ed440a-083d-4c04-8748-b59995a15854.md).
