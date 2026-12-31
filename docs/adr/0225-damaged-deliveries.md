# ADR 0225 — Damaged deliveries and the letter to the carrier

Status: accepted by the agent on 30 December 2026, within [BC116](../belgian-construction/bc116.md), which the project owner accepted that day. Built locally with synthetic data; nothing is deployed. The legal reading is an AI review, not a lawyer's.

## Context

Goods arrive broken or incomplete, and the claim against a carrier weakens or is lost unless reservations are made in time. The crew sees the damage; the office writes the letter.

Two sets of rules apply. Transport by road, also inside Belgium, follows the CMR convention (Act of 15 July 2013, art. 51, § 1; CMR, art. 30): at delivery for apparent damage, in writing within seven days without Sundays and public holidays for damage that is not apparent, and within 21 days for delay; without a reservation the delivery is only prima facie evidence of good condition. Other transport follows the Economic Law Code, art. X.47, with two and seven days, after which the claim is lost. Claims lapse after a year (CMR, art. 32) or six months (art. X.49).

An AI review of 30 December 2026 checked these rules against the official texts and corrected them ([report](../legal-review-2026-12-24/24-purchases-invoices.md)); no lawyer did.

## Decision

- **One report per delivery** (table `delivery_damages`, migration 0329): the day it was found, a remark and one photo. Whoever may record the delivery can report it, together with the delivery or later. Without a signal it waits on the phone behind its delivery and is sent once.
- **The office completes it** on **Damaged deliveries**: who brought the goods, the kind, whether the driver offered to look at the goods together, and the day the letter was sent.
- **A careful last day,** the shorter one of art. X.47: the second day after receipt for damage or loss that could be seen, seven days without the day of receipt for hidden damage and for delay, weekends included. Under the CMR, and because a period of the Civil Code ends on a working day (art. 1.7), the real day is often later. So Flie never says that a claim is lost: after that day it asks to write at once and to take advice. No day for the supplier's own lorry.
- **On the phone** the form asks to write visible damage on the driver's paper before signing, which the CMR asks at delivery.
- **Flie drafts, a person sends.** The letter is printed or copied and not stored, unless it is e-mailed from Flie. Until somebody says who brought the goods the page shows the day as if it was a carrier, the careful side.
- **The Overview counts** deliveries of the last 21 days, the longest of these periods, without a letter, unless the supplier's own lorry brought them. The weekly e-mail does not: two days are over before it comes.
- **No company choice and no new kind of personal data.** The photo follows the rules of the delivery note's photo and goes with the order; a reporter's erasure deletes their remark and photo.

## Consequences

- A Worker rolled back to the previous version ignores the table; deleting a delivery still takes its report along.
- Nothing is refused: a letter sent late is recorded and named as late.

Not known: who has the claim when the supplier ordered the transport, and how art. 51, § 2 of the Act of 2013, which names the old act of 1891, fits with book X of the Economic Law Code. More photos can be added since 31 December 2026, see the amendment. Since 30 December 2026 the office can also e-mail the letter ([ADR 0190](0190-letters-by-email.md), last amendment); a sent one fills in the day.

## Alternatives considered

- **Entering it as a damage file** ([ADR 0139](0139-damage-files.md)). That is a claim with the company's own insurer, months long; this is a letter within days.
- **Asking the crew who brought the goods.** Rejected: one tick and a photo is what a phone on site gets.

Evidence: [EV-5f8061a9-b9a9-4a03-8bd1-6a06ac6297db](../evidence/ev-5f8061a9-b9a9-4a03-8bd1-6a06ac6297db.md). The Dutch and French texts need a native speaker's review.

## Amendment, 31 December 2026: more photos

Accepted by the agent, under the owner's wish of 24 December 2026 that Flie covers as much of the office's paperwork as possible. Migration `0357_damaged_goods_photos.sql`.

One photo rarely shows both the packaging and what broke. Whoever sees the delivery can now add up to five photos to its report, also when the report came without one.

- **After the report, not in its form.** The form stays one tick and one photo. Further photos are added once the server has the report; without a signal they wait on the phone like the photos of a spill.
- **They join `site_log_photos`,** with the damage report as a fourth kind of owner. Its limits, its storage budget and its nightly clean-up already exist, and the nightly run is close to the most calls D1 allows. When an order goes, its reports go with it and the photos the next night.
- **Who removes one:** the office any, somebody else their own. Taking back the report removes them all. A withdrawn delivery takes no more.
- **The letter counts them:** "Enclosed: 3 photos of the damage" on paper; the e-mail offers them on request, as before.
- **Personal data:** the same as the first photo's. They are in the uploader's export and are deleted when the uploader is erased. They show goods and are not encrypted by Flie, like the first one.

The table is rebuilt because SQLite cannot change a CHECK; a Worker rolled back to the previous version ignores the new column, but its nightly run would take these photos for photos without an owner and delete them.

Evidence: [EV-f56b06f6-f7de-43e2-9b06-5a7f88528e0a](../evidence/ev-f56b06f6-f7de-43e2-9b06-5a7f88528e0a.md).
