# ADR 0120 — The two safety-plan papers with a quotation

Status: accepted by the agent on 24 December 2026 under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](../decisions-details.md#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6): it holds no personal data, blocks nothing and sends nothing. The owner said "I want everything" about the proposed tickets BC48 to BC63 that day. Register entry: [D-f140303d-50e2-48de-9706-6d4f4d025302](../decisions-details.md#d-f140303d-50e2-48de-9706-6d4f4d025302). Built locally with synthetic data; nothing is deployed. This is an AI reading of the saved text, not legal advice, and no specialist has validated it.

## Context

When a request for a price contains a safety and health plan, art. 30 of the royal decree of 25 January 2001 has the client see to it that bidders add two papers: one that refers to the plan and says how the bidder will take it into account, and a separate price for the prevention measures. A public buyer asks for them only where the design coordinator shows the need. Estimators forget them, and edge protection ends up unpaid inside other prices ([BC59](../belgian-construction/bc59.md)).

## Decision

- **One tick on a draft quotation:** "The request contains a safety and health plan". Without it the page shows nothing about the plan.
- **With it,** the office types the plan's reference, which papers the request asks for (optional) and how the company takes the plan into account, and marks existing lines as prevention measures. The text can start from headings or from an earlier quotation's text; it is always added below what is typed. The headings are help: annex I of the decree binds the plan, not the bidder's answer.
- **The separate price is the sum of the marked lines** before tax, by the rounding rule of [ADR 0067](0067-itemised-quotations.md). It says that the amounts are included in the quotation's price.
- **Both papers print from a version that was sent,** without costs or margins. The second names the coordinator's company as recorded on the project's active sites ([ADR 0046](0046-site-coordination.md)), never a person.
- **A note says what is missing:** no marked line, no text, no reference. The quotation can always be sent. The decree names no consequence of a missing paper, so the page says to check whether the documents make them compulsory.
- **Kept per version** (`safety_plan`, `safety_plan_reference`, `safety_plan_parts` and `safety_plan_approach` on `quotation_revisions`, `prevention` on `quotation_lines`, migration 0170). An amendment copies them and an accepted version stays as it was. Switching the tick off hides the texts and marks and keeps them.
- **Older pages keep working:** a save that leaves the plan or a line's mark out changes neither.
- **The list of quotations** says whether a text is written, without the text.

## Consequences

Administrators only, as every quotation. After acceptance the marked lines stay visible.

Not built: billing measures ordered later as extras of a marked line ([BC10](../belgian-construction/bc10.md)), and the papers in another language than the reader's own.

The saved copy of the decree is a print of 18 April 2023; today's consolidated text was not read. The Dutch and French texts need a native speaker's review.

## Alternatives considered

- **A separate calculation next to the quotation.** Its amounts could differ from the lines the customer accepts.
- **A new kind of line for prevention.** A measure is labour, material or a machine too, and that kind matters elsewhere.

## Amendment: measures ordered later (24 December 2026)

An accepted quotation lists what the customer ordered on top of each marked measure and starts the extra work for it ([ADR 0196](0196-later-orders-of-a-prevention-measure.md)).
