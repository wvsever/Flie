# ADR 0126 — The dates of a public tender, on its quotation

Status: accepted by the agent on 24 December 2026 for ticket [BC58](../belgian-construction-plan.md#ticket-bc58) under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](../decisions-details.md#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6): it holds no personal data, blocks nothing, files nothing and sends nothing. The owner accepted the ticket that day. Built locally with synthetic data. Register entry: [D-3014674e-b56e-448a-bdf1-d3d249093464](../decisions-details.md#d-3014674e-b56e-448a-bdf1-d3d249093464). Migration `0178_quotation_tenders.sql`.

## Context

A contractor that prices public works must report errors, answer a price question, know how long its price binds it and ask in time why it lost. [BC25](../belgian-construction-plan.md#ticket-bc25) begins only once the contract exists. The [analysis of 24 December 2026](../open-items-2026-12-24/3-tenders-fines.md) settled how the days are counted; the articles were read again in the saved texts for this ADR.

## Decision

- **One record per quotation** (`quotation_tenders`), opened from the quotation page's **Public tender** card: authority, reference, procedure, last day to submit, estimate, and the days of the authority's letters. Administrators only (`quotations:manage`), reads included. No setting: it holds no personal data.
- **The browser works out each last day** in `tender-rules.ts` and shows its article. When a fact that decides whether a date applies is missing, the card says which one.
- **Letters use their own date** as the day a period starts. The decree does not say whether the twelve days of a price question run from sending or receipt; the letter's date is the earlier and safe one.
- **Three printouts:** errors in the documents, a price justification from chosen quotation lines with the grounds of art. 36, § 2, and a request for the reasons. What is typed on them stays in the browser. The justification warns that it shows cost and margin, which can be left out.
- **Before submitting** the card names the recognitions valid on the last day and the class for a bid as high as the estimate, since the bid decides the class ([ADR 0083](0083-contractor-recognition.md)), and points to the debt checks of subcontractors and to the safety and health plan.
- **The Overview** lists what is due within two weeks, and an unanswered price question or an unasked request for reasons for a week after its last day.
- **Once won,** marking the project as a public works contract begins with the tender's authority, reference and estimate.

## How the texts are read

- **Counting** (Act of 17 June 2016, art. 167; Act of 17 June 2013, art. 68; Regulation 1182/71, art. 3): the day of the event does not count, and a last day on a Saturday, Sunday or public holiday moves to the next working day. The ten legal public holidays are used. A day counted backwards never moves; the working day before it is shown beside it.
- **Errors** (royal decree of 18 April 2017, art. 81): open and restricted procedures only, because the article sits in the title on those. This is an inference.
- **Binding period** (art. 58): not for a negotiated procedure without prior publication. It can pause during the standstill (Act of 2013, art. 8, § 2), so the card says "at least until".
- **Price question** (art. 36, §§ 2 and 6): always for open and restricted procedures; for the negotiated ones for works from €500,000, or when the documents apply the article.
- **Reasons** (Act of 2013, art. 29/1): for an award up to €140,000 and an estimate from €30,000. Above €140,000 the authority sends its reasons itself (arts. 8 and 29). The first amount is set again every two years, so a letter outside 2026 and 2027 shows *not known*.
- **Suspension** (art. 23): fifteen days from the last sending, once the reasons were given; the ten days of art. 18 are shown beside it, with the advice to call a lawyer. The card warns not to wait: a standstill is mandatory only for works that must be published in Belgium above half the European amount (art. 30, § 1: €2,702,000 in 2026 and 2027), and once the contract is signed a court can no longer suspend it (§ 2).

## Not in this slice

Defence, and special sectors until the amendment of 25 December 2026; a claim for annulment or damages; the ground for an extension of the submission date. The weekly office e-mail counts the dates since [ADR 0171](0171-open-paperwork-reminders.md#amendment-24-december-2026-safety-tenders-vehicle-fines-and-inspections). No specialist validated the readings, and the Dutch and French texts need a native speaker's review.

## Alternatives considered

- **A date for every tender.** Rejected: several dates do not exist for every procedure or value, and a wrong one is worse than none.
- **Keeping the text of the letters.** Rejected: the signed letter is the record, and Flie would hold a second one that can differ.

## Amendment: the company's own debts (25 December 2026)

Accepted by the agent. **Before you submit** also reminds the company to look at its own social and tax debts. A bidder is kept out above €3,000 of either, unless payment was deferred and is kept up, and may put it right once within five working days after the authority's notice (Act of 17 June 2016, art. 68, § 1; royal decree of 18 April 2017, arts. 62 and 63). It is a reminder only: Flie looks nothing up and records no debt of the company. The exception for claims the company itself has on an authority is not named. An AI reading; no lawyer checked it.

## Amendment: special sectors (25 December 2026)

Accepted by the agent within the ticket. Migration `0272_tender_sector.sql`. A subagent read the saved texts and the quotations were checked again; an AI reading, no lawyer checked it.

- **One more fact:** whether the tender is in the special sectors (water, energy, transport, postal services): yes, no or not known. The office reads it in the notice; Flie never infers it from the authority's name, because the contract decides too. An existing tender is *not known*.
- **The same days** apply, under other articles of the royal decree of 18 June 2017: errors (art. 79), binding period (art. 64) and price question (art. 44). The Act of 17 June 2013 covers both. Counting is the same (Act of 2016, art. 167).
- **Two amounts differ:** a price question in a negotiated procedure counts for works from €1,000,000 instead of €500,000 (art. 44, § 6), and the authority sends its reasons itself above €432,000 instead of €140,000 (Act of 2013, art. 29, § 1; amounts for 2026 and 2027). Between the two amounts, a tender whose sector is not known shows *not known; say whether*. The weekly e-mail follows the same rule.
- **Some buyers have no legal dates.** Below €5,404,000, title 3 of the Act does not cover private companies with special or exclusive rights, a public undertaking's contracts outside its public service, or electricity production (art. 94, 2°). The card says so above the dates, and still shows them: reporting an error or asking for reasons early does no harm.
- **Own debts and recognition:** outside a public authority the exclusion for debts is a choice of the buyer (art. 151, § 1), and the article on recognition does not cover private companies with special or exclusive rights (decree of 18 June 2017, art. 71, § 5).
- The letters name the decree that applies.

Not built: defence, whose texts are not saved. The public works contract says since the same day which execution rules do not cover such a buyer ([ADR 0082, amendment](0082-public-works-contracts.md#amendment-25-december-2026-the-kind-of-buyer)). For all sectors: from €5,404,000 the authority sends its reasons whatever the award, but how that works for a small lot is not settled, so Flie still shows a day to ask by.
