# ADR 0202 — A Dimona reference and a permit's renewal, encrypted beside an engagement

Status: the owner agreed to recording these facts on 26 December 2026 ([D-f13a8f37-638a-4690-b5d1-e450381a8685](../decisions/d-f13a8f37-638a-4690-b5d1-e450381a8685.md#d-f13a8f37-638a-4690-b5d1-e450381a8685)), on the standing condition that personal data is encrypted and can be deleted; everything else here was accepted by the agent the same day. Built locally with synthetic data; nothing is deployed. The legal reading is an AI review; no lawyer checked it.

## Context

[BC11](../belgian-construction/bc11.md) asks the ready-to-start check to show who has no Dimona reference on file, and [BC36](../belgian-construction/bc36.md) asks for a work authorisation with its end date. The permit itself, its reference and its validity were already a document of the dossier ([ADR 0031](0031-subcontractor-dossier.md)), with a warning 120 days ahead. What was missing is what happens around its end.

The rules, read in the saved texts:

- An employer declares the start at the latest when the worker starts (royal decree of 5 November 2002, art. 8; `dimona-royal-decree-2002-recopy-2026-12`).
- In Flanders and Wallonia a renewal is asked for at the latest two months before the end ([ADR 0031](0031-subcontractor-dossier.md)). No term was found for Brussels.

## Decision

- **Two company choices, off by default:** `dimonaReferences` and `permitRenewals`. Administrators only.
- **One record per engagement** in each list, in `sealed_worker_records` (migration 0280, [ADR 0153](0153-encrypted-personal-records.md)).
  - *Dimona:* the reference (up to 40 characters) and the day of the declaration. Only for engagements with the company itself; the dossier does not ask it for somebody posted or exempt.
  - *Renewal:* the day it was asked for and the last day of a temporary paper, for a worker of any company. The dossier asks only beside a recorded work permit.
- **Never recorded:** a nationality, the reason for a permit, a copy.
- **In the ready-to-start check**, for administrators: *no Dimona reference recorded*, with the sentence that this does not mean the declaration is missing; and *the work permit on file ended*, unless another one is valid that day or a temporary paper covers it. A worker with no permit on file gives nothing, because Flie does not know who needs one. Without the encryption key the check leaves both out and the rest still works.
- **Advice only.** Flie declares nothing, asks no government service and blocks nobody.
- **Deleted** by an administrator, on erasure with the audit events, and with the engagement; the nightly run needs no extra step. In the worker's data export.

## Consequences

- **The permit's own reference and dates stay in `dossier_documents`,** which Flie does not encrypt itself. That record was accepted on 3 December 2026, before the owner's condition. Moving it is a separate decision.
- The end of a Dimona is not recorded, although it has its own term (art. 9).
- A list of who has no reference is only as good as what the office typed.

**Unknown:** which paper lets somebody go on working while a renewal is pending. Flie shows the day the office typed and draws no conclusion.
