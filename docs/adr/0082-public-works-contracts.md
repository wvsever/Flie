# ADR 0082 — Public works contracts: claims, payment and acceptance periods

Status: accepted by the agent on 23 December 2026 under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](../decisions-details.md#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6): it holds project data, blocks nothing, files nothing and moves no money. The owner accepted the ticket on 5 December 2026. Register entry: [D-f50c52e5-77e5-4261-84ed-246620e9dab1](../decisions-details.md#d-f50c52e5-77e5-4261-84ed-246620e9dab1). Built locally with synthetic data; nothing is deployed.

## Context

[BC25](../belgian-construction-plan.md#ticket-bc25) asks Flie to follow a public contract's claims, payment and acceptances. The periods come from the royal decree of 14 January 2013, arts. 25, 69, 92, 93 and 95, read in `legal-sources/` ([legal sources](../legal-sources.md#public-works-claims-payment-and-acceptance-royal-decree-of-14-january-2013)).

## Decision

- **A project is marked as a public works contract** (`public_contracts`, migration 0116) under the project on **Projects & sites**, by administrators. It records the authority, reference, guarantee percentage (5% proposed), warranty in months (12 proposed, 0 for a single acceptance), processing period (30 days, or 60 for an authority recognised for health care or when the documents set it with reasons, art. 9, § 2), estimated value, day of tender or order, and the completion and acceptance days.
- **The contract value is the project's own.** It is already recorded under the project's scope, so it is not typed twice. Without it no guarantee amount is shown.
- **Claims are typed** (`public_claims`): a name, the amount without VAT, the days of receipt, of the authority's record, of the invoice and of payment, and other suspended days.
- **The browser works out the periods.** The invoice is due five days after the authority's record. The processing period runs from receipt and is extended by the days the invoice is late and by the days typed. A passed period shows the days late and cites art. 69, §§ 1 and 2. Flie computes no interest.
- **Acceptances and guarantee.** The record of provisional acceptance is due within 15 days of completion; the warranty and the window for the final record follow. Half the guarantee is due back after each acceptance, rounded up to ten euro (art. 25, § 5), before anything owed to the authority. The authority releases it within fifteen days of the acceptance, also without a request (art. 33). The contractor posts it within thirty days of the conclusion (art. 27); the day is worked out since the amendment of 24 December 2026 below. Below €50,000 the page says the authority may not ask for a guarantee (art. 25, § 6).
- **E-invoice.** "Expected in EN 16931" above €3,000 estimated value for a contract tendered or ordered from 1 March 2024; otherwise "check the contract documents".
- **Calendar days, with the European counting rule.** Art. 4 refers to art. 167 of the Act of 17 June 2016, which counts by Regulation 1182/71: a last day on a Saturday, Sunday or public holiday moves to the next working day (art. 3, fourth paragraph), and a period counted backwards does not. What the authority must do by is shown moved. The invoice, which the contractor must send, keeps its earliest day on the screen and counts as late only after the moved one. The page also says that an older contract can follow earlier rules, since art. 95 as used here is in force from 1 January 2025.
- **Below an estimate of €30,000** the decree does not apply unless the documents make it apply (arts. 5 and 6, § 5). The page then says so and leaves out what only the decree gives; without an estimate it asks for it.
- **A supervisor sees days, no amounts.** On the page of a site of the project, its supervisors see the authority, the claims' days and the acceptance periods. The server leaves out every amount, the reference and the guarantee, and another site is not found.
- **Integrity.** Each change names the version it was read at. The marking cannot be undone while claims exist. The audit names the project and the action, not amounts.
- **Retention.** Contract and claims are deleted with their archived project under ended-record retention.

## Consequences

The office sees per claim what is due and when. Not in this slice: the claim document with its detailed statement from approved quantities, the contract reference on the e-invoice, and reminders. Recognition and the subcontracting chain are [BC31](../belgian-construction-plan.md#ticket-bc31).

Nothing is validated by a specialist, and the Dutch and French texts need a native speaker's review.

## Alternatives considered

- **Storing the deadlines.** They would go stale when a day is corrected or the rule changes.
- **Computing the interest.** The ticket excludes a binding amount, and the rate has no recorded source here.
- **Linking claims to invoices.** Useful later; an authority's claim comes before the invoice and may differ from it.

## Follow-up, 23 December 2026

The claim's detailed statement and the contract reference on the e-invoice are built: [ADR 0094](0094-claim-detailed-statement.md).

## Amendment, 24 December 2026

The legal review left three points that needed a new fact ([second check](../legal-review-2026-12-24/07-second-check.md), F1, F3 and F9). Accepted by the agent within the ticket; migration 0215.

- **Conclusion and guarantee.** The office can record the day the contract was concluded and the day the guarantee was posted. The browser shows the thirtieth day after the conclusion, unmoved as the contractor's safe day, and says that it has passed only after the next working day (arts. 4 and 27). The company's annual closing and a longer term in the documents are named, not calculated.
- **Separate checking period.** `verification_days` (1 to 30) goes only with 60 days of payment (art. 9, § 3/1). The 60 days begin when the check ends: the day of the authority's record, or the last day of the checking period when no record came by then. A check that takes longer shortens the payment by as many days, so the payment day stays. The record's arrival stands for the end of the check, because Flie does not know the day the authority made it.
- **Supervisors learn whether the decree applies, not the estimate.** The server answers `yes`, `no` or `unknown` for the site page. With `no` the card says that the periods count only if the documents set them, and leaves out art. 69.

## Amendment, 25 December 2026: the kind of buyer

Accepted by the agent within the ticket; migration 0274. Read in the saved royal decree of 14 January 2013, art. 6, as replaced on 22 June 2017; an AI reading, no lawyer checked it.

- **One more fact:** the kind of buyer, as the contract documents show it: not known, a contracting authority, a public undertaking in water, energy, transport or postal services, or an *exempt* buyer. An existing contract is *not known*, and the office's card asks for it. A tender that says it is outside the special sectors (BC58) proposes *authority*.
- **Public undertaking:** arts. 9 (§§ 2 and 3), 69 and 95 do not apply to its contracts under title 3 of the Act (art. 6, § 4). The card and the site page say so, and a late payment no longer cites art. 69. The guarantee, acceptances and events stay.
- **Exempt buyer:** for a holder of special or exclusive rights, or a public undertaking outside its public service, only arts. 12, § 4, 12/1, 37 to 38/6, 38/19, 62 in part and 62/1 apply (art. 6, § 1, 7°, and § 2). Flie treats the decree as not applying by itself, as it does below €30,000.
- **The claim days stay visible** with that warning, because the contract documents can make the rules apply (art. 6, § 5). Supervisors receive the kind of buyer, not the estimate.

Not built: a defence contract, whose texts are not saved.

## Amendment, 30 December 2026: the term and late payment

Accepted by the agent for BC97 and BC117. A claim also keeps the day of the notice of slower or stopped works (`slow_notice_on`, migration 0326), and the site page shows supervisors the days of the term, without amounts. See [ADR 0221](0221-authority-late-on-public-works.md) and [ADR 0222](0222-days-of-the-contract-term.md).
