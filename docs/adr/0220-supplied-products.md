# ADR 0220 — A product the company supplied that breaks down

Status: accepted by the agent on 30 December 2026, for [BC95](../belgian-construction/bc95.md), which the project owner accepted that day. Built locally with synthetic data; nothing is deployed.

## Context

A boiler or window that the company sold fails after fourteen months. The technician repairs it for nothing, and the supplier is asked too late. Since 3 October 2026 the seller also tells a consumer of the choice between repair and replacement, and choosing repair adds one year to the two years, once (Act of 22 July 2026, arts. 14, 15 and 50).

## Decision

- **A page inside a complaint file** ([ADR 0130](0130-after-sales.md)), for administrators, one record per file (`supplied_products`, migration 0323). It uses the company choice `afterSales`, off in a new installation; there is no choice of its own.
- **Stored encrypted** as one text ([ADR 0153](0153-encrypted-personal-records.md)). It goes with the file, with the customer's erasure and with the Remove button, which also works while the choice is off. It is in the customer's data export. The audit names no fact.
- **Flie asks whether it was a sale** and to whom. A business customer or contracting work gives no dates. Whether a product that is also installed counts as a sale is not settled in the texts read, and the page says so.
- **What Flie works out in the browser:** the end of the two years, the days between finding and reporting, the two months to report and the year to go to court (old Civil Code, art. 1649quater, §§ 2 and 3), whether the customer was told of the choice, and the extra year.
- **The customer's paper names the extra year only** for a delivery since 3 October 2026, without an earlier repair, and with a defect found within the two years.
- **Two papers:** the choice for the customer to sign, and a letter that asks the supplier to pay. Flie proposes order, supplier and serial number from what it holds, and sends nothing.

## Not built

The guarantee notice before signing: its official form is in Implementing Regulation (EU) 2025/1960, which is not saved. Taking hours over from the work order; an e-mail to the supplier (see the amendment, which adds the materials).

## Consequences

Not known: whether the extra year counts for a product delivered before 3 October 2026, and the time limit for the claim on the supplier. Suspension of the two years is said, not counted. Book 7 replaces these articles on 1 September 2027: review the rules before then. This is an AI reading, checked by a second AI; no lawyer checked it. The Dutch and French texts need a native speaker's review.

Evidence: [EV-7d6f4aac-5009-452f-aeb7-cb770ac8e42c](../evidence/ev-7d6f4aac-5009-452f-aeb7-cb770ac8e42c.md).

## Amendment: material from the repair (31 December 2026)

Accepted by the agent for [BC95](../belgian-construction/bc95.md). No migration and no new personal data.

- **Listed, not filled in.** The page shows what was booked on the complaint's own work order and not undone. **Take over** puts the total in **Materials**; a person can change it before saving. Not everything booked was needed for the defect.
- **The price** comes from an order in Flie for the same item and unit, without VAT: one for that work order first, otherwise the newest. A cancelled order does not count. A line without a price says so and is not in the total.
- **Hours are not taken over.** Flie records working time per worker and site, never per work order, so a number would be a guess. The page says this.
- **No e-mail to the supplier yet.** A sent letter is kept readable ([ADR 0190](0190-letters-by-email.md)), while the facts in this letter are stored encrypted. Sending it needs a sealed copy first.

Evidence: [EV-3e72b436-94be-48b6-b294-ca3889bb0d27](../evidence/ev-3e72b436-94be-48b6-b294-ca3889bb0d27.md).
