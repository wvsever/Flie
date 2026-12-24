# ADR 0174 — Reduced VAT rates for special buildings, and the suggestion on quotations

Status: accepted by the agent on 24 December 2026 for ticket [BC10](../belgian-construction-plan.md#ticket-bc10) under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](../decisions-details.md#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6). It extends [ADR 0165](0165-vat-treatment-per-invoice-line.md). Built locally with synthetic data. Migration `0235_invoice_line_vat_special_rates.sql`. Register entry: [D-e2c1cc9c-6dbf-4a9c-9455-94cc176e2a35](../decisions-details.md#d-e2c1cc9c-6dbf-4a9c-9455-94cc176e2a35).

## Context

ADR 0165 sent the office to an accountant for schools, social housing, housing for people with a disability and the 12% rate, and said nothing on a quotation, where the price is agreed. The texts are saved in the repository in Dutch and French.

## Decision

- **One more question.** For "a building with a rate of its own" the office picks one of eight kinds. The conditions of that kind appear below the question.
- **Six more treatments**, stored like the others in `invoice_line_vat`: `education`, `social-housing`, `adapted-home` and `disability-housing` at 6%, `public-housing` and `social-letting` at 12%. The rules version is 2.
- **The same card on a draft quotation.** A button puts the suggested tax codes in the lines and the office saves them. Neither the answers nor the treatment are stored: the rate follows the invoice, where the office confirms it.
- **Unclear stays unclear.** For demolition alone, and for fossil heating in a let home or care building of ten years, Flie suggests nothing and names the normal rate.
- **As before:** the server applies no VAT rule, nothing blocks, and the answers are never sent.

## How the texts are read

Royal decree no. 20 (`vat-rates-royal-decree-20-coordinated`, French in `vat-royal-decrees-fisconet-collection-2026-02`):

| Building | Rate | Text |
| --- | --- | --- |
| School or pupil guidance centre, for any customer | 6% | Table A, heading XL |
| Home of a social housing company or housing fund | 6% | Table A, XXXVI |
| Rented home adapted for a person with a disability | 6%, with a fixed statement on the invoice | Table A, XXXII |
| Institution for people with a disability | 6%, with a fixed statement | Table A, XXXIII |
| Home a province, municipality or public welfare centre lets under social policy | 12% | Table B, X |
| Care building, invoiced to the body that runs it | 12% | Table B, X |
| Home or care building of a private owner, let to a social or running body | 12%, with declaration 110/1 or the lease | Table B, XI |

- **From ten years** the 12% buildings are at 6% (table A, XXXI, §§ 1 and 2), and from 2026 to 2030 a heat pump is at 6% in a younger one (art. 1quater/1).
- **Rooms that do not serve housing** are at 21%, so a mixed building is split. In a school the main use decides for the whole building.
- **Outside work** is at 21%, except on the grounds of a school.
- **Fossil heating** is left out only by headings XXXI and XXXVII, so the other headings keep their rate.
- **Guidance, not law and not saved in the repository:** circulars 2018/C/6 (schools), 2022/C/73 (heading XI) and 2025/C/47 (fossil heating), and the VAT Commentary. They settle the school grounds, the split, and the day the fifteen years of a lease start.

Two AI reviews compared the rules and the words with the texts: [first](../legal-review-2026-12-24/14-special-vat-rates.md), [second](../legal-review-2026-12-24/14-second-check.md). The first gave 14 findings and the second 11; all are corrected, and the corrections after the second review were tested but not reviewed again. No lawyer or accountant took part.

**Not read:** the royal decree of 18 December 2026 that amends royal decree no. 1, as in ADR 0165.

## Consequences

- A line confirmed as a home of ten years no longer fills in what the work is done on, because an old care building has the same treatment.
- Heating in a building of mixed use has a split reason of its own, also for an ordinary home: "work on the private part only" would hide the rules on heating.

## Not in this slice

One price for a hybrid heating system; answers remembered across a project's invoices; the invoice statement for an owner who lets a building to an institution for people with a disability.

For an accountant: fossil heating at 12% in a public home or care building of ten years; demolition alone of a school or social home; whether a lease that ends on 31 December itself is long enough.

## Alternatives considered

- **Storing the treatment on the quotation line.** The rate can change before the invoice, and the office would confirm twice.
- **One treatment for every 6% building.** The fixed statements differ, and so would the reason shown later.
