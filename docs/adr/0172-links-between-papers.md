# ADR 0172 — Links between papers

Status: accepted by the agent on 24 December 2026 for tickets [BC62](../belgian-construction-plan.md#ticket-bc62), [BC68](../belgian-construction-plan.md#ticket-bc68), [BC69](../belgian-construction-plan.md#ticket-bc69) and [BC77](../belgian-construction-plan.md#ticket-bc77), within what the owner accepted in [D-95f0c843-acdb-4f1d-833b-f4830b14a1e8](../decisions-details.md#d-95f0c843-acdb-4f1d-833b-f4830b14a1e8), [D-e60bf3b6-1b4f-4ec1-a17a-555138526fc5](../decisions-details.md#d-e60bf3b6-1b4f-4ec1-a17a-555138526fc5). Built locally with synthetic data. Migration `0232_held_amount_invoices.sql`.

## Context

Four papers already hold facts that another paper needs, and the office had to look them up and type them again: the invoice an amount was held back from, the last day of a price, the complaints about a bankrupt subcontractor's work, and the energy evidence at the handover.

## Decision

- **Money held back names its invoice (BC68).** Money the customer holds can name an issued invoice of that project; money held of a subcontractor can name a received one. A bank guarantee, an insurance or a deposit cannot. The office picks it; nothing is matched by itself. The request to release names our invoice.
- **What is held is not late (BC68, BC66).** The follow-up of customer invoices shows how much of the open amount is held, leaves that part out of the reminder text, and the Overview names an invoice as late only when more is open than what is held. The amount paid and the amount open do not change.
- **The link never keeps an invoice.** A received invoice is deleted on its own period, and the link goes with it.
- **The last day on the quotation (BC69).** When the office recorded until when the price holds, the customer's copy on screen and on paper says it. A quotation without that day says nothing. The day stays outside the frozen version: it is read when the page opens, so a later change shows on the next print.
- **Open complaints in a bankruptcy file (BC77).** For a subcontractor, complaints after handover that name that company and are not closed can be added as lines, without an amount: what a repair costs is for the office. For a customer, the page only says how many are open on projects invoiced to that name. They are no claim of the company, and may be a reason not to pay. Names are compared as the invoices are ([ADR 0136](0136-bankruptcy-claim-files.md)).
- **Energy evidence in the handover dossier (BC62).** While the company keeps it, each part is a line with its product, thickness and the number of records linked. A part with only a quotation line, or without a product, is "not recorded" ([ADR 0117](0117-energy-evidence.md)). The dossier can be compared, shared with the customer and printed like its other sections.

## Limits

- Interest on late releases is still not calculated.
- A complaint is found only by the same name; another spelling finds nothing, and the page then shows nothing.
- The files of a proof, such as a delivery note, are not in the dossier.

## Alternatives considered

- **Lowering the invoice by what is held.** Rejected: the customer still owes it, and the accounts must agree with the invoice.
- **Putting the last day in the sent version.** Rejected: the day is often agreed or extended after sending ([ADR 0134](0134-quotation-follow-up.md)).
- **Adding a customer's complaints as claim lines.** Rejected: that would state a debt that does not exist.
