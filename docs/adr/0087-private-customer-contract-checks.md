# ADR 0087 — Private-customer contract checks on a quotation

Status: accepted by the agent on 23 December 2026 for ticket [BC24](../belgian-construction-plan.md#ticket-bc24) under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](../decisions-details.md#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6): it deploys nothing, spends nothing, files nothing, touches no credential or sign-in, holds no customer's name, and turns no rule into a block. Built locally with synthetic data. Register entry: [D-142e73de-2eef-47f0-aae7-ef2f5a078a4a](../decisions-details.md#d-142e73de-2eef-47f0-aae7-ef2f5a078a4a). Migration `0122_contract_checks.sql`.

## Context

A contract with a private customer can fall under three laws at once: the ten-year insurance Act of 31 May 2017, the Breyne Act of 9 July 1971 and Book VI of the Economic Law Code. The owner accepted BC24 on 5 December 2026: advice on the quotation page, from three facts the office types, and never a block. The texts are read in [legal sources](../legal-sources.md#housing-contracts-and-ten-year-insurance-breyne-act-civil-code-act-of-31-may-2017); the articles were read again for this ADR on 23 December 2026.

## Decision

- **The facts belong to a quotation, not to the project.** The ticket says "a private customer's project". Where a contract is signed, its deposit and its dates differ between a main job and later extras of the same project, so one record per quotation (`quotation_contract_checks`) is closer to the law. A later quotation of the project starts unrecorded.
- **Four answers, each yes, no, ask the adviser or not recorded:** an architect is required for works on a home; a housing contract under the Breyne Act; signed away from the company's premises; and, only when that is yes, a new building or substantial conversion. What is not recorded, or left to the adviser, reads *not known* and gives no advice.
- **For a Breyne contract** the office also types: each of the eleven items of art. 7 as present or missing; the deposit, the value of the works done and the amount asked so far; the kind of guarantee; and the dates of signing, proof, acceptances and release requests.
- **The insurance once per company** (`liability_insurance`): insurer, its number and the policy number, on **Quotations**. A number that is not a valid Belgian enterprise number is pointed out, not refused, because a foreign insurer may have another.
- **The browser works out the advice** in `contract-check-rules.ts`, rules version 2 (version 1 until the [amendment of 24 December 2026](#amendment-a-withdrawal-period-that-ends-on-a-weekend-24-december-2026)), each note with its article. The server keeps the facts, a version and an audit event without any value, and applies no rule. A quotation can be sent, accepted and invoiced in every case; an API test holds this.
- **The customer copy** gains the insurance mention when an architect is required and the insurance is recorded, and the withdrawal instructions with the model form when the right applies. Both follow what is saved, not what is being typed.
- **The withdrawal text is the Dutch official model,** word for word from the saved Code (Book VI, annexes 1 and 2, with the options for a service). No official French text is saved, and a translation by Flie would not be the model, so the page says to use the official model in the customer's language. Telephone and e-mail are left as dotted lines: Flie does not hold them.
- **Administrators only** (`quotations:manage`), reads included.
- **Retention.** The record goes with its quotation, which Flie does not delete yet ([ADR 0067](0067-itemised-quotations.md)).

## How the texts are read

- **5% deposit** (Breyne Act, art. 10) is compared with the shown version's total including tax. The Act says "de totale prijs" and does not mention tax, and a quotation knows no land price.
- **A claim above the works done** (art. 10) is compared once what was asked goes past the deposit, which the Act allows before any work.
- **Thirty days for the proof of the guarantee** (royal decree of 21 October 1971, arts. 3 and 4) run from signing, or from the day the company learned that a suspensive condition was met.
- **Final acceptance** (art. 9) from the same day a year later; from 29 February, 1 March.
- **Release** (decree, art. 3) within fifteen days of the request, only for the 5% security. The completion guarantee ends at provisional acceptance (art. 4).
- **Withdrawal** (Code, arts. VI.64, VI.67, VI.68 and VI.73, 8° and 14°): 14 days after a contract for services is concluded. Works with materials are treated as a service; a contract that is mainly a sale counts from delivery and is not covered.
- **The Law of 22 July 2026**, from 1 September 2027, changes none of the articles cited.

## Not in this slice

A nudge from another quotation of the project; the basic conditions of the regional subsidies themselves, which [BC17](../belgian-construction-plan.md#ticket-bc17) may supply; the other information of art. VI.64, § 1; the works done taken from invoices or progress; reminders for the dates; an official French model form. No specialist validated the readings, and the Dutch and French texts need a native speaker's review.

## Alternatives considered

- **Facts on the project page.** One entry for several quotations, but wrong as soon as an extra is signed elsewhere.
- **Printing a translated withdrawal form.** Rejected: only the official model gives the company the certainty of art. VI.64, § 3.
- **Refusing to send a quotation with a gap.** Rejected by the ticket: advice only.

## Amendment: a withdrawal period that ends on a weekend (24 December 2026)

Rules version 1 showed the fourteenth day after signing, also when that was a Saturday, Sunday or public holiday. That day was too early. Rules version 2 shows the next working day, says why, and names the fourteenth day beside it.

- **Text.** Regulation 1182/71, art. 3 (4) (`regulation-1182-71-time-limits`): "Indien de laatste dag van een anders dan in uren omschreven termijn een feestdag, een zondag of een zaterdag is, dan loopt deze termijn af bij het einde van het laatste uur van de daaropvolgende werkdag". Civil Code, art. 1.7, § 4 says the same ("de daaropvolgende werkdag").
- **Why it governs this period.** Book VI carries out Directive 2011/83. The European Commission's [guidance of June 2014](https://enterprise.gov.ie/en/legislation/legislation-files/european-commission-guidance-document-on-directive-2011-83-eu-on-consumer-rights.pdf) (not law, not saved in `legal-sources/`), section 6.1.1, says that recital 41 makes the Regulation apply to the Directive and that a withdrawal period ending on such a day "should be extended to the next working day". It adds that a trader has no express obligation to tell the consumer so; the official model text on the customer copy is therefore unchanged.
- **The holidays** are the ten legal public holidays. The counting is shared with the public tender dates ([ADR 0126](0126-public-tender-dates.md)).
- **Not changed:** the 30 days for the Breyne guarantee proof and the 15 days for a release are the company's own deadlines, so the earlier day stays the safe one to show.

An AI reading, not validated by a specialist; no migration.

## Note, 24 December 2026: reminders for the dates

The dates of these contracts are now counted on the Overview and in the weekly e-mail ([ADR 0171](0171-open-paperwork-reminders.md)). Taking the works done from invoices stays out: an invoice shows what was asked, not what was done.

## Amendment: the year more also ends on a working day (29 December 2026)

Without the withdrawal information, the period ends twelve months after the first one (Economic Law Code, art. VI.68). Flie moved the end of the first period off a weekend or public holiday, but not the end of those twelve months, so it could show a last day that was too early and call a withdrawal late when it was in time. Rules version 5 moves that day too: a contract signed on 6 March 2026 without the information shows Monday 22 March 2027 instead of Saturday 20 March. The same day is used in the plan and in the ready-to-start check ([ADR 0145](0145-early-start-within-withdrawal-period.md)).

- **Text.** Regulation 1182/71, art. 3 (4), covers a period "anders dan in uren omschreven", so also one in months. That it governs these twelve months follows from the reading above; no text read says so for art. VI.68 by name.
- **The project owner** chose this fix on 29 December 2026.

An AI reading, not validated by a specialist; no migration.
