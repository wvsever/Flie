# ADR 0165 — A VAT treatment suggested per invoice line, confirmed by the office

Status: accepted by the agent on 24 December 2026 for ticket [BC10](../belgian-construction-plan.md#ticket-bc10) under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](../decisions-details.md#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6), within what was accepted for BC10 in [D-3387ca1a-0698-488e-9ad2-d585cd0c9594](../decisions-details.md#d-3387ca1a-0698-488e-9ad2-d585cd0c9594). Built locally with synthetic data. Migration `0220_invoice_line_vat.sql`. Register entry: [D-4b0c257d-98db-4a76-8f65-e8c63405b6b6](../decisions-details.md#d-4b0c257d-98db-4a76-8f65-e8c63405b6b6).

## Context

A contractor chooses per invoice line between 21%, 6% on one of three grounds, and reverse charge. The wrong choice costs the company the difference. Flie let the office pick any of its own tax codes and said nothing about which one fits. The statements the VAT decrees prescribe did not fit in a tax code's 300 characters.

## Decision

- **A card on a draft invoice asks and suggests.** The office says who the customer is, what the work is done on, when an existing home was first occupied, how it is used, and what work each line covers. `invoice-vat-rules.ts` suggests 21%, reverse charge, or 6% for a home of at least ten years, for demolition and rebuilding, or for a heat pump, with the reason and the article.
- **The office confirms.** One button confirms all lines, each with the treatment and tax code shown; the office can choose another. While an answer is missing, or where Flie has not read the rules, nothing is suggested and the page says that 21% is the normal rate.
- **The answers are not stored.** They describe the customer. Flie keeps per line the treatment, the rules version, who confirmed it and when (`invoice_line_vat`), and sets the line's tax code. A later draft line starts from what the confirmed lines already show.
- **The server applies no VAT rule.** It refuses only a rate above 0% together with reverse charge, because such an invoice shows no VAT. Nothing blocks issuing.
- **A year later, confirm again.** The ten years and the heat-pump period count in calendar years. A treatment confirmed in an earlier year no longer counts on the card, and issuing asks first.
- **What was confirmed is used.** Reverse charge prints "Btw verlegd" and gives category AE in the structured file without asking again. The prescribed statement offered to copy follows the treatment; a heat pump has its own text.
- **Longer statements.** A tax code holds up to 2,000 characters, in a new column beside the old one so that no table is rebuilt. The statement of a code in use can be changed; lines that carry the old one keep it.

## How the texts are read

- **Reverse charge:** royal decree no. 1, art. 20. The customer files periodic returns in Belgium. A natural person who has work done only for private use is not covered.
- **6%, ten years:** royal decree no. 20, table A, heading XXXI. The law names the first invoice; the tax administration's examples look at each invoice. Flie compares with the year of this invoice and says so.
- **6%, rebuilding:** heading XXXVII, with the customer's declaration; the card lists what to check on the copy.
- **6%, heat pump:** art. 1quater/1, for VAT due from 2026 to 2030. For a new home it rests on circular 2026/C/19.
- **Guidance** (circulars 2025/C/47, 2025/C/48 and 2026/C/19 and the VAT Commentary) was read on FisconetPlus on 24 December 2026 and is not saved in the repository.

Two AI reviews compared the rules with the texts: [first](../legal-review-2026-12-24/12-vat-premium.md), 11 findings on the design, and [second](../legal-review-2026-12-24/12-second-check.md), 14 findings on the code and wording. All are corrected. No lawyer or accountant took part.

**Not read:** the royal decree of 18 December 2026 that amends royal decree no. 1 (Gazette of 24 December 2026, numac 2026009630) and the Act of 10 December 2026 (numac 2026009271). The Gazette asked for a human check. Both are on the [download list](../legal-acquisition-2026-12-24.json). They may change the reverse charge or its wording.

## Not in this slice

[ADR 0174](0174-reduced-vat-rates-for-special-buildings.md) has since built the reduced rates for special buildings, the 12% rate and the suggestion on quotations.

The reduced rates for schools, social housing and housing for people with a disability, and the 12% rate, which the card only points to an accountant for; the split of one price for a hybrid heating system; the share per owner of a declared rebuild; answers remembered from one invoice of a project to the next; a suggestion on quotations; sellers under the small-business scheme or outside Belgium.

For an accountant: whether the first invoice or each invoice counts for the ten years, the heat-pump statement for a home never occupied, which energy class a heat pump needs, and how to prove a split.

## Alternatives considered

- **Choosing the tax code without asking.** Flie cannot know the facts, and a silent choice would hide the reason.
- **Storing the answers.** They would be new facts about private customers, for little use after the choice.
- **Rules on the server.** They would block an office that knows better, and [ADR 0088](0088-renovation-premium-sheet.md) already keeps such advice in the browser.

## Amendment: a next invoice starts from the last one, 24 December 2026

Accepted by the agent. On a draft invoice where no line is confirmed yet, the questions start from what the treatments confirmed on the project's latest issued invoice to the same customer name show: who the customer is, and which special building it is. Flie names that invoice and asks the office to check it. The type of work and the age and use of the building are asked again, because they can differ, and nothing is confirmed without the office.

The answers are still not stored. They are worked out from treatments Flie already keeps, so there is no migration and no new personal data. Another customer name on the same project gets nothing filled in.
