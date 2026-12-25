# ADR 0163 — Extra work the customer approves, then billed

Status: accepted by the agent on 24 December 2026 under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](../decisions-details.md#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6). The owner accepted customers approving extra works in Flie with [ADR 0029](0029-customer-access.md) on 3 December 2026; the details here have not been put to the owner one by one. Built locally with synthetic data; nothing is deployed. Migration `0217_quotation_extras.sql`.

## Context

[BC10](../belgian-construction-plan.md#ticket-bc10) asks for signed additional works on an invoice, and [BC18](../belgian-construction-plan.md#ticket-bc18) for extra works the customer approves. Flie already has quotations with versions ([ADR 0067](0067-itemised-quotations.md)) and bills the lines of an accepted version once ([ADR 0068](0068-invoices.md#amendment-billing-an-accepted-quotation-line-23-december-2026)). For a building put up at a fixed price on a plan agreed with the owner, art. 1793 of the old Civil Code asks the owner's written approval of the extra work and its price, for contracts concluded before 1 September 2027 ([D-3d147970-9957-4d08-84c1-506cae6512f2](../decisions-details.md#d-3d147970-9957-4d08-84c1-506cae6512f2)).

## Decision

- **An extra is a quotation the office marks as one.** Its lines, versions, totals and billing stay those of a quotation, so there is no second list of prices and no second way to bill.
- **One customer sees it, chosen by the office** among the customers who may see the project today. Nobody is chosen by default. That customer reads the sent version in their own area: descriptions, quantities, prices, tax and total. Never the company's cost, the margin, the kind of a line or who made it. Another customer of the same project sees nothing of it.
- **Approve or refuse, asked twice.** The answer is bound to the version and to a digest of what was shown. When the version changed, or another customer was chosen meanwhile, nothing is stored and the page shows what is there now. An answer never changes; the office makes a new version instead.
- **What is kept:** the version, the answer, the day in the company's time zone, the customer, the digest. The version becomes accepted or rejected in the same batch, with no member as the one who decided.
- **Approval on paper.** The office types the day and where the paper is kept, for a sent version (which it accepts) or an accepted one. It can be corrected. It never replaces an answer the customer gave.
- **Billing.** An approved version's lines are billed as any accepted quotation line. The invoice page names an extra with the day and version of its approval, and adds every unbilled line of the quotation in one go, each as its own request.
- **Nothing is blocked.** An extra accepted without an approval is named on the quotation and on the invoice page, and can still be billed: the office may have agreed otherwise, and the rule does not cover every job.
- **Not on the read-only link,** which allows no action ([ADR 0029](0029-customer-access.md)).
- **Always available, no company choice.** The office decides per quotation, and nothing changes for a company that marks none.

## Personal data

The two tables hold the customer's id only, and the reference to the paper is the office's own note. So there is nothing new to encrypt ([ADR 0153](0153-encrypted-personal-records.md)). The answers are in the customer's data export. Erasing a customer leaves the neutral label "Former customer N" beside the approval. When the nightly run deletes a former customer, the approval stays with the quotation without a link to anyone. This narrows ADR 0029, which kept approvals "under the name they were given with": the owner asked on 24 December 2026 that new personal data can be deleted.

## Limits

- Flie does not say whether an approval in the customer area counts as the "written" approval of art. 1793, nor whether the customer in Flie is the owner who signed the contract. The page says so and advises a signed paper when it matters. Not checked by a lawyer.
- Flie sends no message when an extra is ready or answered; the office tells the customer, and sees the answer on the quotation.
- When the answer cannot be stored because the connection drops, the page may show an error although it was stored; reading the page again shows the stored answer.
- Adding all lines to an invoice stops at the first refusal; the lines added before it stay on the draft.
- The Dutch and French texts need a native speaker's review.

## Alternatives considered

- **A separate register of extras.** Rejected: a second price list with its own versions and its own rule against double billing.
- **Showing extras to every customer with access.** Rejected: a tenant or a neighbour with access would see the price, and it would be unclear whose approval counts.
- **Refusing to bill without an approval.** Rejected: turning a legal rule into a block needs the owner.

## Amendment: a prevention measure (24 December 2026)

An extra can name the prevention measure it orders more of ([ADR 0196](0196-later-orders-of-a-prevention-measure.md)).
