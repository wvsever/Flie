# Progress billing and credits

[Back to the feature index](../features.md)

## FEAT-031f0dfa-0bde-4fac-851e-29c3658b0dd5

**Progress billing and credits**

**Status** — Partly implemented in B3's first slice, locally, 7 December 2026 ([ADR 0068](../adr/0068-invoices.md), accepted by the agent): administrators draft invoices per project from approved hours, material bookings, accepted work orders, progress claims on the contract value and typed lines, issue them with a gap-free number given once, correct them with credit notes, and print or export them as CSV. Since 15 December 2026 ([amendment](../adr/0068-invoices.md#amendment-what-the-saved-texts-say-15-december-2026)) tax is totalled per rate, a later progress claim lists the numbers of the earlier ones, and an issued invoice shows until when Flie keeps it when the company has made Flie its invoice archive. Since 23 December 2026 ([amendment](../adr/0068-invoices.md#amendment-billing-an-accepted-quotation-line-23-december-2026)) a line can bill part of an accepted quotation line at the quoted price; the page shows quoted, billed and left, and notes a quantity above the quote without refusing it. The page also lists the particulars of royal decree no. 1, art. 5, § 1, and shows the missing ones, as advice ([amendment](../adr/0068-invoices.md#amendment-what-the-invoice-must-state-23-december-2026)). Peppol and delivery (B4), payments and partial credits are not built.

Draft fixed-price, time-and-materials and progress invoices. Link a signed work-order revision, accepted quantities and previously billed amounts. Export a draft for accounting or enable a separately qualified invoicing adapter.

**Delivery tickets** [B3](../commercial-and-hosting-options.md#ticket-b3). [Specification](../commercial-and-hosting-options.md).

**Acceptance scenario** — Create two progress claims and a correcting credit. Bill each approved quantity once, keep approvals auditable and prevent duplicate invoice numbering on retry. Validate jurisdiction-specific tax and document requirements before release.
