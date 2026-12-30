# ADR 0225 — Damaged deliveries and the letter to the carrier

Status: accepted by the agent on 30 December 2026, within [BC116](../belgian-construction/bc116.md), which the project owner accepted that day. Built locally with synthetic data; nothing is deployed. The legal reading is an AI review, not a lawyer's.

## Context

Goods arrive broken or incomplete, and the claim against a carrier is lost unless a written reservation goes out within days (Economic Law Code, art. X.47). The crew sees the damage; the office writes the letter.

## Decision

- **One report per delivery** (table `delivery_damages`, migration 0329): the day it was found, a remark and one photo. Whoever may record the delivery can report it, together with the delivery or later. Without a signal it waits on the phone behind its delivery and is sent once.
- **The office completes it** on **Damaged deliveries**: who brought the goods, the kind, whether the driver offered to look at the goods together, and the day the letter was sent.
- **The last day:** the second day after receipt for damage or loss that could be seen, seven days without the day of receipt for hidden damage and for delay. No day for the supplier's own lorry, or for hidden damage after an offered inspection.
- **Flie drafts, a person sends.** The letter is printed or copied and not stored. Until somebody says who brought the goods the page shows the day as if it was a carrier, the careful side.
- **The Overview counts** deliveries of the last seven days without a letter, unless the supplier's own lorry brought them. The weekly e-mail does not: two days are over before it comes.
- **No company choice and no new kind of personal data.** The photo follows the rules of the delivery note's photo and goes with the order; a reporter's erasure deletes their remark and photo.

## Consequences

- A Worker rolled back to the previous version ignores the table; deleting a delivery still takes its report along.
- Nothing is refused: a letter sent late is recorded and named as late.

Not known: who has the claim when the supplier ordered the transport, and the periods of transport from another country (CMR), whose text was not opened. Not built: more than one photo, and sending the letter by e-mail.

## Alternatives considered

- **Entering it as a damage file** ([ADR 0139](0139-damage-files.md)). That is a claim with the company's own insurer, months long; this is a letter within days.
- **Asking the crew who brought the goods.** Rejected: one tick and a photo is what a phone on site gets.

Evidence: [EV-5f8061a9-b9a9-4a03-8bd1-6a06ac6297db](../evidence/ev-5f8061a9-b9a9-4a03-8bd1-6a06ac6297db.md). The Dutch and French texts need a native speaker's review.
