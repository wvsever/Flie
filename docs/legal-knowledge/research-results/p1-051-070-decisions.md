# P1-051 to P1-070 review decisions — 2026-12-09

Fable recorded the research review decision on the 742 propositions of batches P1-051 to P1-070, as the owner decided ([D-17105b00-3bfb-4133-9f07-1270a1caa43b](../../decisions-details.md#d-17105b00-3bfb-4133-9f07-1270a1caa43b)). 24 Fable agents read each proposition again against the cited passages and their context in the saved texts, checked that it applies to a company running Flie and fits its register entry, and recorded the decision in the proposition's `review` field, bound to its SHA-256. The second opinions of the same day are in the [P1-051 to P1-055](p1-051-055-review.md), [P1-056 to P1-060](p1-056-060-review.md), [P1-061 to P1-065](p1-061-065-review.md) and [P1-066 to P1-070](p1-066-070-review.md) review reports.

A reviewed proposition is reviewed by Fable against the saved texts; it is not validated and not legal advice. `RESEARCH_REVIEWED` authorises no application rule: an executable rule still needs the process of [ADR 0025](../../adr/0025-compliance-engine.md). Propositions left PROPOSED keep `review: null` for the reason given below.

After the decisions, the stock limitation "Unreviewed research proposition" on the 721 decided propositions was replaced by "Research proposition reviewed by Fable against the saved texts, not validated" (or "rejected by Fable"), and each review's `propositionSha256` was recorded again for the changed text; the decision and notes did not change.

| List | Propositions | Research reviewed | Rejected | Left proposed |
|---|---:|---:|---:|---:|
| list-051-00 | 29 | 23 | 0 | 6 |
| list-052-00 | 33 | 32 | 0 | 1 |
| list-053-054 | 19 | 8 | 1 | 10 |
| list-055-00 | 35 | 34 | 0 | 1 |
| list-056-00 | 38 | 36 | 0 | 2 |
| list-057-00 | 29 | 29 | 0 | 0 |
| list-058-00 | 27 | 27 | 0 | 0 |
| list-059-00 | 34 | 34 | 0 | 0 |
| list-059-01 | 33 | 33 | 0 | 0 |
| list-060-00 | 29 | 29 | 0 | 0 |
| list-060-01 | 29 | 28 | 1 | 0 |
| list-061-00 | 31 | 31 | 0 | 0 |
| list-061-01 | 31 | 31 | 0 | 0 |
| list-062-00 | 36 | 34 | 2 | 0 |
| list-062-01 | 36 | 36 | 0 | 0 |
| list-062-02 | 34 | 34 | 0 | 0 |
| list-063-00 | 29 | 29 | 0 | 0 |
| list-063-01 | 30 | 30 | 0 | 0 |
| list-064-00 | 34 | 34 | 0 | 0 |
| list-065-00 | 28 | 28 | 0 | 0 |
| list-066-00 | 26 | 24 | 1 | 1 |
| list-067-00 | 32 | 32 | 0 | 0 |
| list-068-00 | 35 | 34 | 1 | 0 |
| list-069-070 | 25 | 24 | 1 | 0 |
| **Total** | **742** | **714** | **7** | **21** |

## Review decisions, list-051-00 (29 propositions)

The list covers evidence law (Civil Code Book 8 arts. 8.1 to 8.29), accounting, enterprise-number and definition rules of the Code of Economic Law, wage attachment and the protected-income code (Judicial Code arts. 1409 to 1412 with two royal decrees), electronic archiving under eIDAS, two articles of the Crossroads Bank for Social Security Act, light work by 15-year-olds and meal vouchers (Act of 18 December 2025), and two older royal decrees on quotations, order forms and e-mail advertising. For each proposition I read the JSON, every cited passage in full with the neighbouring paragraphs and amendment notes, and the register entries it names. 23 are recorded as RESEARCH_REVIEWED and 6 stay PROPOSED; none is rejected. One file was corrected before its decision: lk-7df35a1d (two conditions for the dependent-child reduction of art. 1409ter § 2 were missing, added with exact quotes e32 to e34; one limitation wrongly said the 2026 amounts are not archived). `python3 scripts/legal-review.py check` exits 0.

| File | Decision | Register | Reason |
|---|---|---|---|
| lk-080081fe-ee96-480e-831f-e59fa3bcdfb8.json | RESEARCH_REVIEWED | REG-50f8ba6a-1828-4cd3-b829-393a2fc28e1d | Civil Code art. 8.20 read in full; multiple originals and the electronic-contract rule match |
| lk-11c5a720-00db-43e6-809b-2615f23efd51.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | CEL arts. III.82-III.83 and I.1 read; who must keep accounts and the exclusions match |
| lk-14428a5f-f7db-4233-bcae-ab21da44d9ca.json | RESEARCH_REVIEWED | REG-780d9ef1-f339-41fe-8732-1c158757b304 | CEL art. III.25 read in full; enterprise number on construction vehicles matches |
| lk-16d499d2-4079-479a-91ae-ea4de0a2357f.json | RESEARCH_REVIEWED | REG-600e2dda-9c52-4d23-9743-554e20fddcca | Civil Code arts. 8.3-8.5 read in full; burden and standard of proof match |
| lk-18ceea55-a37d-41aa-bd73-e99e0ca8790d.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | Civil Code art. 8.11 read in full; accepted or uncontested invoice matches |
| lk-2aac1156-e69c-45af-b1bc-4f62f3c7cfce.json | RESEARCH_REVIEWED | REG-f8914123-76ae-408a-ad42-755998d8c635 | Act of 18 December 2025 arts. 121-124 read; limits for light work by 15-year-olds match |
| lk-4865ff1f-c0b9-40fe-85dd-d312d311e2e6.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | CEL arts. III.84, III.85, III.87, III.88 read; recording and correction rules match |
| lk-5d4005b8-410b-4fc2-af63-613b833769fa.json | RESEARCH_REVIEWED | REG-f8914123-76ae-408a-ad42-755998d8c635 | Judicial Code arts. 1411bis-1411ter and RD of 4 July 2006 read; code duty and penalty match |
| lk-61ecc235-7088-42b1-831c-436f5138a34f.json | RESEARCH_REVIEWED | REG-600e2dda-9c52-4d23-9743-554e20fddcca | CEL art. I.1, 1°-2° read; enterprise and consumer definitions match |
| lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4.json | RESEARCH_REVIEWED | REG-f8914123-76ae-408a-ad42-755998d8c635 | Judicial Code arts. 1409-1412 and RD of 3 December 2025 read; corrected (child-reduction conditions, one limitation), then matches |
| lk-7ff25404-8484-49ff-8d46-30249488ccb8.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | Civil Code art. 8.11 §§ 2-3 read; evidential value of accounts matches |
| lk-8247b33f-3c3e-4661-b495-cd5a0385b81f.json | RESEARCH_REVIEWED | REG-600e2dda-9c52-4d23-9743-554e20fddcca | CEL art. I.1, 15° read; durable medium definition matches |
| lk-856c1db1-49d8-4904-b3f6-65d72e75ee7a.json | RESEARCH_REVIEWED | REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd | CEL art. III.86 read in full; 7 and 3 year retention matches |
| lk-97e0f95e-dab7-45ba-9359-0bdf076a835d.json | RESEARCH_REVIEWED | REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd | eIDAS arts. 3(48)-(49), 24 bis(10), 45 decies, 45 undecies read; electronic archiving matches |
| lk-9c1fbc4d-e946-425b-a240-44689505fa36.json | PROPOSED | - | Quotes match the decree, but whether the royal decree of 30 June 1996 is still in force is not settled by the saved texts: it was made under the repealed Act of 14 July 1991, the saved Justel copy is updated only to 2004, and no transitional provision is saved |
| lk-9deeb08f-2672-4a03-b198-f6e936ca3aa6.json | RESEARCH_REVIEWED | REG-50f8ba6a-1828-4cd3-b829-393a2fc28e1d | Civil Code art. 8.25, CEL art. I.18 and eIDAS read; evidential value of copies matches |
| lk-9e3aa2f3-67bf-46f3-9ffc-158b4140a7a6.json | RESEARCH_REVIEWED | REG-600e2dda-9c52-4d23-9743-554e20fddcca | Civil Code arts. 8.2 and 8.9-8.13 read; EUR 3,500 rule and exceptions match |
| lk-a28c7b32-8402-48b8-84e7-77998113d30d.json | RESEARCH_REVIEWED | REG-50f8ba6a-1828-4cd3-b829-393a2fc28e1d | Civil Code art. 8.1 and eIDAS art. 25 read; writing and signature definitions match |
| lk-af703a82-1ade-4da7-ab00-adeba4bf671a.json | PROPOSED | - | Quotes match the decree, but whether the royal decree of 30 June 1996 is still in force is not settled by the saved texts: it was made under the repealed Act of 14 July 1991, the saved Justel copy is updated only to 2004, and no transitional provision is saved |
| lk-b4fbb1e8-e82f-412a-bba3-23d1d3bb4831.json | RESEARCH_REVIEWED | REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd | CBSS Act art. 14 read in full; exchanges outside the Crossroads Bank match |
| lk-b7e59632-6ddd-4052-be37-10e27be73be2.json | RESEARCH_REVIEWED | REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd | CEL art. III.88 read; books kept seven years matches |
| lk-c51b2965-6a0b-4883-a8c7-72f4e4777864.json | PROPOSED | - | Amounts and dates match arts. 111-113, but what the amended provisions are (tax-exempt employer contribution, employer deduction) rests on Income Tax Code arts. 38/1 and 53, 14°, whose text is not saved |
| lk-c79f43a2-fceb-4829-bf96-500f48c9c39e.json | RESEARCH_REVIEWED | REG-780d9ef1-f339-41fe-8732-1c158757b304 | CEL arts. III.23 and I.4 read; enterprise number towards authorities matches |
| lk-cad78813-3bb0-4f30-8a43-4154193728be.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | CEL arts. III.25 and III.49 read; enterprise number and payment account on documents match |
| lk-d2a4c663-cbda-4fa7-aaca-b46cba678bd7.json | RESEARCH_REVIEWED | REG-600e2dda-9c52-4d23-9743-554e20fddcca | Civil Code arts. 8.11 § 1 and 8.29 read; free proof between enterprises matches |
| lk-e50cc514-7fc7-469a-96d2-f49651165cec.json | PROPOSED | - | Quotes match the decree, but whether the royal decree of 30 June 1996 is still in force is not settled by the saved texts: it was made under the repealed Act of 14 July 1991, the saved Justel copy is updated only to 2004, and no transitional provision is saved |
| lk-e6d64d43-6f53-4109-ad7b-543ae07abe7b.json | RESEARCH_REVIEWED | REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd | CBSS Act art. 27 read; employer informs employees matches |
| lk-f3627c82-e3b5-4131-a008-7463bb6a3346.json | PROPOSED | - | Quotes match the decree, but whether the royal decree of 4 April 2003 is still in force is not settled by the saved texts: it was made under art. 14 of the repealed Act of 11 March 2003 and no transitional provision keeping it under CEL art. XII.13 is saved |
| lk-fb432fc6-c99b-4f85-aaeb-7d0461593354.json | PROPOSED | - | Quotes match the decree, but whether the royal decree of 4 April 2003 is still in force is not settled by the saved texts: it was made under art. 14 of the repealed Act of 11 March 2003 and no transitional provision keeping it under CEL art. XII.13 is saved |

### Left proposed

- lk-9c1fbc4d-e946-425b-a240-44689505fa36.json (RD 30 June 1996 art. 18: price of a quotation): Quotes match the decree, but whether the royal decree of 30 June 1996 is still in force is not settled by the saved texts: it was made under the repealed Act of 14 July 1991, the saved Justel copy is updated only to 2004, and no transitional provision is saved.
- lk-af703a82-1ade-4da7-ab00-adeba4bf671a.json (RD 30 June 1996 arts. 16-17: quotation on request): Quotes match the decree, but whether the royal decree of 30 June 1996 is still in force is not settled by the saved texts: it was made under the repealed Act of 14 July 1991, the saved Justel copy is updated only to 2004, and no transitional provision is saved.
- lk-c51b2965-6a0b-4883-a8c7-72f4e4777864.json (Act of 18 December 2025 arts. 111-113: meal vouchers): Amounts and dates match arts. 111-113, but what the amended provisions are (tax-exempt employer contribution, employer deduction) rests on Income Tax Code arts. 38/1 and 53, 14°, whose text is not saved.
- lk-e50cc514-7fc7-469a-96d2-f49651165cec.json (RD 30 June 1996 art. 19: order form): Quotes match the decree, but whether the royal decree of 30 June 1996 is still in force is not settled by the saved texts: it was made under the repealed Act of 14 July 1991, the saved Justel copy is updated only to 2004, and no transitional provision is saved.
- lk-f3627c82-e3b5-4131-a008-7463bb6a3346.json (RD 4 April 2003 art. 1: e-mail advertising without prior consent): Quotes match the decree, but whether the royal decree of 4 April 2003 is still in force is not settled by the saved texts: it was made under art. 14 of the repealed Act of 11 March 2003 and no transitional provision keeping it under CEL art. XII.13 is saved.
- lk-fb432fc6-c99b-4f85-aaeb-7d0461593354.json (RD 4 April 2003 art. 2: objection to e-mail advertising): Quotes match the decree, but whether the royal decree of 4 April 2003 is still in force is not settled by the saved texts: it was made under art. 14 of the repealed Act of 11 March 2003 and no transitional provision keeping it under CEL art. XII.13 is saved.

To settle the five royal-decree propositions, archive the transitional provisions of the Acts that inserted Books VI and XII into the Code of Economic Law (or a current official statement that the decrees still apply). To settle the meal-voucher proposition, archive the text of Income Tax Code arts. 38/1 and 53, 14°.

### Rejected

None.

## Review decisions, list-052-00 (33 propositions)

The list covers consumer and business contract rules of the Code of Economic Law: price indication and payment (arts. VI.2 to VI.7/5, VI.41, VI.42), distance and off-premises contracts (arts. VI.45 to VI.53, VI.61/2, VI.64 to VI.73), unfair terms, order forms, proof documents and tacit renewal (arts. VI.37, VI.83 to VI.91), contracts between enterprises (arts. VI.91/1 to VI.91/6, VI.109/3), and payment services (arts. VII.29, VII.30, VII.33, VII.62/7). For each proposition I read every cited passage in the saved Justel copy, the whole article and the neighbouring articles it refers to, the cited articles of the royal decree of 30 June 1996 and of Directive (EU) 2023/2673, and the two register entries (contracts, insurance and handover; structured invoicing, tax and payment). No file needed a correction. Reviewed by Fable against the saved texts; not legal advice.

| File | Decision | Register | Reason |
|---|---|---|---|
| lk-02e5c0de-3190-48c0-a1ce-fd436148e27a.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | Art. VI.7/4 of the Code of Economic Law read in full with its insertion note; it applies to a company that takes payment from private customers in person, a payment matter of this entry. |
| lk-0a62b2bf-2bf0-46eb-ac97-31151188cd76.json | RESEARCH_REVIEWED | REG-600e2dda-9c52-4d23-9743-554e20fddcca | Arts. VI.91/1 to VI.91/7 read; the six listed terms match art. VI.91/5 and the presumption is rebuttable as stated. It applies to the company's contracts with subcontractors, suppliers and business customers. |
| lk-156a515b-746e-4fd9-8be5-4cb2c589720b.json | RESEARCH_REVIEWED | REG-600e2dda-9c52-4d23-9743-554e20fddcca | Art. VI.45 read in full with arts. VI.44/4 and VI.46; the listed items, the burden of proof and the amendment dates match. It applies when the company concludes a contract with a private customer at a distance. |
| lk-165ff16d-bc12-4516-9835-7966322a51f2.json | RESEARCH_REVIEWED | REG-600e2dda-9c52-4d23-9743-554e20fddcca | Art. VI.109/3 read in full with its notes; the ban covers goods and services sent or provided to any other person without a prior request. It applies to extra work or supplies a company invoices without a request. |
| lk-20b56fc8-752e-4030-bd96-ff34f72d3ca0.json | RESEARCH_REVIEWED | REG-600e2dda-9c52-4d23-9743-554e20fddcca | Art. VI.88 and art. 19 of the royal decree of 30 June 1996 read in full; the duty, the binding effect and the listed particulars match and the King's power is kept as a power. It applies to a deposit taken from a private customer; whether the 1996 decree still has effect under the Code is not settled by the saved texts and stays a stated limitation. |
| lk-286add53-0e76-4e5e-abb2-c91dffa6b62f.json | PROPOSED | - | Art. VII.62/7 read in full and the text supports the claim, but the only register entry it names (structured invoicing, tax and payment) covers customer invoicing, not wage payments to workers; it needs an employment or payroll register entry before a decision. |
| lk-293817a7-2025-43ff-afe7-94b0b78ba7a2.json | RESEARCH_REVIEWED | REG-600e2dda-9c52-4d23-9743-554e20fddcca | Art. VI.2 read in full with its amendment notes and arts. VI.2/1 and VI.2/2; items 1 to 4, the context proviso and the price-calculation alternative match. It applies to a company contracting with a private customer at its own premises. |
| lk-495c081d-b365-446a-a6dc-56202c62b98a.json | RESEARCH_REVIEWED | REG-600e2dda-9c52-4d23-9743-554e20fddcca | Arts. VI.47 and VI.48 read in full with the art. VI.53 exclusions; the 14 days, their starting points and the 12-month extension match. It applies to distance contracts with private customers. |
| lk-4cbd91e4-31fa-40e3-9b2e-6c0c2fdb2df3.json | RESEARCH_REVIEWED | REG-600e2dda-9c52-4d23-9743-554e20fddcca | Arts. VI.95, VI.103 and VI.38 read in full; item 6 and the third paragraph of art. VI.38 say what is claimed. It applies to work or goods supplied to a private customer who did not ask for them. |
| lk-5180faa2-211f-47ae-bd05-2aec53ef85fe.json | RESEARCH_REVIEWED | REG-600e2dda-9c52-4d23-9743-554e20fddcca | Art. VI.41 read in full; both sentences match the claim. It applies to optional extras on a quotation or contract for a private customer. |
| lk-63dd3214-d156-4105-bd4b-2c831e95ecfb.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | Art. VI.83 read in full (items 1 to 33) with art. VI.84; items 32 and 33 and the nullity match. It applies to the company's invoicing and payment terms for private customers. |
| lk-66e737ce-dd61-432f-b032-524683e3a5c8.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | Arts. VII.33 and VII.29 read in full; the mandate conditions, the copy, the prior notice and the right to cancel match, and the non-consumer derogation is quoted. It applies to a company that collects customer invoices by direct debit. |
| lk-73cbd1d3-1ce1-4410-849a-882886e87268.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | Arts. VI.89 and VI.90 read in full; the duty on request, the two cases where it lapses, the lump-sum exclusion and the payment rule match, and the King's powers are not read as rules. It applies to a company providing services to private customers; the implementing decree is not saved and its particulars stay unknown. |
| lk-75b130a9-87f5-4c55-92a7-255e0d6788cd.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | Art. VI.7/5 read in full with its insertion note; the duty to accept cash, the temporary security exception and the banknote limit match. It applies to a company paid by a private customer in person. |
| lk-7771eb8a-6098-425a-94b6-ecee823ee502.json | RESEARCH_REVIEWED | REG-600e2dda-9c52-4d23-9743-554e20fddcca | Arts. VI.70, VI.71 and VI.72 read in full; the 14-day refund, the payment method, collection of bulky goods, the proportionate amount and the cases without cost match. It applies after a private customer withdraws from a contract signed away from the company's premises. |
| lk-8edcff18-e2e7-45dd-a8d8-8cb96daccce6.json | RESEARCH_REVIEWED | REG-600e2dda-9c52-4d23-9743-554e20fddcca | Arts. VI.50, VI.51 and VI.52 read in full; the 14-day refund, the payment method, the proportionate amount, the cases without cost and the sales-contract exception match. It applies after a private customer withdraws from a distance contract. |
| lk-96d2302b-1924-4272-ae8c-9ff5e1b12873.json | RESEARCH_REVIEWED | REG-600e2dda-9c52-4d23-9743-554e20fddcca | Arts. VI.91/1 to VI.91/6 read in full; the general test, the four terms of art. VI.91/4, the nullity and the exclusions for public contracts and financial services match. It applies to the company's contracts with other enterprises; the transitional rule of the Act of 4 April 2019 is not saved and stays a stated limitation. |
| lk-a44e4890-285f-4c21-b672-bd07dcd46028.json | RESEARCH_REVIEWED | REG-600e2dda-9c52-4d23-9743-554e20fddcca | Arts. VI.67 and VI.68 read in full with art. VI.73; the 14 days, their starting points and the 12-month extension match. It applies to contracts signed with a private customer away from the company's premises. |
| lk-a49141bb-7d26-480d-bab4-30cbac559f8d.json | RESEARCH_REVIEWED | REG-600e2dda-9c52-4d23-9743-554e20fddcca | Arts. VI.61/1 and VI.61/2 read in full with art. 11 bis and art. 2 of Directive (EU) 2023/2673; the Belgian text gives 14 August 2026 for the company's duty and the directive's 19 June 2026 is addressed to Member States and kept apart. It applies only to a company that concludes contracts with private customers through an online interface. |
| lk-a9ce7f43-bdbe-4444-aef8-95df8cf1c717.json | RESEARCH_REVIEWED | REG-600e2dda-9c52-4d23-9743-554e20fddcca | Arts. VI.81/1, VI.90/1 and VI.91/1 par. 3 read in full with their notes; the 75% and 25% thresholds and the 31 March 2024 date match. It applies to a company contracting with an association of co-owners. |
| lk-ac5ac52b-73bb-427e-9ce2-a408a4289e64.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | Arts. VI.42, VII.29 and VII.30 read in full; both prohibitions match and the open point on art. VII.29 is stated. It applies to payment terms on the company's invoices. |
| lk-b2ef6fd4-3161-41b4-b65a-624d09ea7830.json | RESEARCH_REVIEWED | REG-600e2dda-9c52-4d23-9743-554e20fddcca | Art. VI.91 read in full with its notes; the form of the clause, the two-month limit and the reminder duty of par. 1/1 with its commencement on 1 May 2027 match. It applies to a company with fixed-term service contracts for private customers, such as maintenance contracts. |
| lk-bcf01f3e-67fa-4d33-9a00-8553989ccadc.json | RESEARCH_REVIEWED | REG-600e2dda-9c52-4d23-9743-554e20fddcca | Art. VI.46 read in full; paragraphs 7 and 8 match, including the payment-obligation condition. It applies to work for a private customer under a distance contract. |
| lk-c2bbe524-2668-4e03-b520-33d2b4285f01.json | RESEARCH_REVIEWED | REG-600e2dda-9c52-4d23-9743-554e20fddcca | Art. VI.64 read in full with the off-premises definition in art. I.8; the listed items, the burden of proof and the King's exemption power (kept as a power) match. It applies to quotations signed at a private customer's home. |
| lk-cf77edfe-ac73-412e-beb4-0255c2b882e3.json | RESEARCH_REVIEWED | REG-600e2dda-9c52-4d23-9743-554e20fddcca | Art. VI.83 read in full; items 2 to 5 and the indexation exception match. It applies to price and delivery clauses in the company's contracts with private customers; whether a given revision clause is lawful is not settled here. |
| lk-d88fc745-93ff-4101-8a8c-4db10ba9586f.json | RESEARCH_REVIEWED | REG-600e2dda-9c52-4d23-9743-554e20fddcca | Art. VI.73 read in full with art. VI.64 par. 1, 10; items 1, 3, 8 and 14 match and the text does not define substantial conversion, as the limitation says. It applies directly to construction and renovation contracts signed away from the company's premises. |
| lk-da3115be-7ccf-4538-b9ff-1d31323a2f15.json | RESEARCH_REVIEWED | REG-600e2dda-9c52-4d23-9743-554e20fddcca | Art. VI.37 read in full; both paragraphs and the injunction exception match. It applies to the company's written terms for private customers. |
| lk-dc04cf35-9863-4808-8bd2-bf47e087581e.json | RESEARCH_REVIEWED | REG-600e2dda-9c52-4d23-9743-554e20fddcca | Art. VI.46 read in full; par. 2 and its sanction match. It applies only to a company that lets private customers order or accept a quotation electronically. |
| lk-decff2f7-6cd8-4602-87f7-1741b04945af.json | RESEARCH_REVIEWED | REG-600e2dda-9c52-4d23-9743-554e20fddcca | Art. VI.83 read in full (items 1 to 33) with art. VI.84; items 17, 24, 27 and 28 and the three sentences of art. VI.84 par. 1 match. It applies to penalty, cancellation and deposit clauses in contracts with private customers. |
| lk-e0725af2-ec2d-4281-a50c-d75289a66a8b.json | RESEARCH_REVIEWED | REG-600e2dda-9c52-4d23-9743-554e20fddcca | Art. VI.53 read in full; items 1, 3, 6 and 8 match and the list holds no construction item, unlike art. VI.73. It applies to distance contracts with private customers for repairs, services and made-to-measure goods. |
| lk-e6afc984-3f46-48ac-b91a-aa98793280b5.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | Arts. VI.3, VI.4 and VI.7 and arts. 13, 16 and 17 of the royal decree of 30 June 1996 read in full; the total price including VAT and the quotation rules match and the King's power is kept as a power. It applies to prices shown to private customers; whether the 1996 decree still has effect under the Code is not settled by the saved texts and stays a stated limitation. |
| lk-ebf4459c-27a0-4597-b325-77809bc91835.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | Arts. VI.7/1, VI.7/2 and VI.7/3 read in full; the rounding rule, its conditions and the mention on documents match. It applies to a company paid in cash by a private customer in person. |
| lk-ff8353eb-d786-4c3f-afae-d46744de8718.json | RESEARCH_REVIEWED | REG-600e2dda-9c52-4d23-9743-554e20fddcca | Arts. VI.65 and VI.71 read in full; the paper or durable medium, the copy and the express request with the payment-obligation condition match. It applies to work started within 14 days of a contract signed at a private customer's home. |

### Left proposed

- lk-286add53-0e76-4e5e-abb2-c91dffa6b62f.json (art. VII.62/7, a non-consumer payer follows a consumer's account switch). The article was read in full with art. VII.62/2 par. 5 and the claim is supported. The proposition is about an employer paying wages, and its only register entry, REG-019a5498 (structured invoicing, tax and payment), covers invoices to customers, VAT and late payment of invoices. No listed entry fits; it can be reviewed once an employment or payroll entry such as REG-f8914123 is added to its regulatoryIds.

### Rejected

None.

### Points kept as stated limitations

- lk-20b56fc8 and lk-e6afc984 cite the royal decree of 30 June 1996, adopted under the Act of 14 July 1991. The saved texts do not say whether it still has effect under the Code; the core claims rest on arts. VI.88 and VI.4, so both were reviewed and the doubt stays in their limitations.
- lk-a49141bb: the Belgian article gives 14 August 2026; the directive's 19 June 2026 is addressed to Member States. Not treated as a conflict on the company's duty.
- lk-96d2302b and lk-0a62b2bf: the transitional rule of the Act of 4 April 2019 is not saved.
- lk-73cbd1d3: the decree setting the particulars of the proof document is not saved.

## Review decisions, list-053-054 (19 propositions)

The list holds 19 propositions on the Dutch Justel copy of the Code of Economic Law: 10 from batch P1-053 (Book VII credit rules on signature, wage assignment and payment to the contractor; Book VIII standards, legal units of measurement and accessibility of consumer services; Book IX product and service safety) and 9 from batch P1-054 (Book X carriage contracts; Book XI copyright contracts, employer presumptions, the database producer right and copyright exceptions). Every quote on the list was checked as an exact part of its saved passage. For the ten propositions that name a register entry, each cited passage was read with `legal-index.py`, together with the context passages in Regulation (EU) 2023/988, Judicial Code arts. 1409 and 1411, art. X.41 of the Code and arts. 27 and 28 of the Wage Protection Act, and the register entries REG-600e2dda, REG-1f24a830, REG-50f8ba6a, REG-019a5498 and REG-f8914123. One file was corrected before its decision: lk-e28fad42 named the employer as debtor without a quote, and a quote from art. 28 of the Wage Protection Act was added. Result: 8 RESEARCH_REVIEWED, 1 REJECTED, 10 left PROPOSED. Reviewed by Fable against the saved texts; not legal advice.

| File | Decision | Register | Reason |
|---|---|---|---|
| lk-0002198c-1858-4b39-aae4-e1b225b203d6.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Art. IX.8 §§ 1-3 and art. I.10 read with GPSR arts. 9, 12, 50, 52; all claims quoted; applies to a company as service provider and as employer making products for its own workplace. |
| lk-039e11d8-561d-4d4a-9bce-75c298cb312f.json | RESEARCH_REVIEWED | REG-600e2dda-9c52-4d23-9743-554e20fddcca | Both sentences of art. VIII.1 match; applies where contracts or specifications refer to standards. |
| lk-09ca9762-712a-4efc-8b99-92effc3af163.json | PROPOSED | - | Text of art. IX.8 §§ 4-5 is stated correctly, but for consumer products the Code names the Central Contact Point and Regulation (EU) 2023/988 names the Safety Business Gateway; the saved texts do not say which channel applies or whether Book IX was aligned. |
| lk-37a8682d-bf59-4663-9d22-3a22a0e1c5fd.json | REJECTED | REG-50f8ba6a-1828-4cd3-b829-393a2fc28e1d | Art. VII.134 § 1 is stated correctly but binds lenders and consumers in mortgage credit; of no use to a company running Flie. |
| lk-4887b147-4692-44f2-8131-fd393bd7062e.json | PROPOSED | - | No register entry: regulatoryIds is empty and the register has no entry for accessibility of consumer services (art. VIII.61). |
| lk-4d2775c5-bfa9-46f4-8f86-bc198a56cb89.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | Art. VIII.39 read in full; §§ 1, 2, 4 match, § 3 kept as a power; applies to quantities on quotes, work orders and invoices. |
| lk-c18485ea-b514-499d-a2e3-f6f1db5676ea.json | PROPOSED | - | No register entry: regulatoryIds is empty and the register has no entry for accessibility of consumer services (art. VIII.62). |
| lk-dd622376-ff6d-4f26-9bfd-058d765434db.json | PROPOSED | - | No register entry: regulatoryIds is empty and the register has no entry for accessibility of consumer services (arts. VIII.58-VIII.59); the Code and Directive (EU) 2019/882 also differ on micro-enterprises. |
| lk-e28fad42-2512-4d0b-b508-050150199e3f.json | RESEARCH_REVIEWED | REG-f8914123-76ae-408a-ad42-755998d8c635 | Arts. VII.89 and VII.147/2 read with Judicial Code arts. 1409, 1411; added a quote from Wage Protection Act art. 28 for the employer as assigned debtor; applies to an employer receiving a wage assignment. |
| lk-e6892a74-cf9c-4af4-9c51-c437de297369.json | RESEARCH_REVIEWED | REG-50f8ba6a-1828-4cd3-b829-393a2fc28e1d | Arts. VII.91, VII.147/4-5 and art. I.9, 64° read with amendment notes; applies to a contractor paid from a customer's credit after signed notice of performance. |
| lk-3f4d9916-78aa-46ad-b5de-92b6b6226fdd.json | PROPOSED | - | No register entry: regulatoryIds is empty and the register has no entry for copyright or database rights (art. XI.187). |
| lk-77855635-d338-4236-82bd-47cf773760fa.json | PROPOSED | - | No register entry: regulatoryIds is empty and the register has no entry for copyright exceptions (arts. XI.190, XI.191, XI.310). |
| lk-785eb37a-8860-4588-b2ca-728beffe4cdc.json | PROPOSED | - | No register entry: regulatoryIds is empty and the register has no entry for copyright exceptions (art. XI.190, 2° and 2/1°). |
| lk-84bb6072-3bca-4d6e-ab85-2b163eb4f891.json | RESEARCH_REVIEWED | REG-600e2dda-9c52-4d23-9743-554e20fddcca | Art. X.49 read in full with arts. X.41 and X.47; periods and starting days match; applies to carriage of materials to sites; relation to CMR not checked. |
| lk-d626c736-0065-4664-bf0a-78f6a80de9c4.json | RESEARCH_REVIEWED | REG-600e2dda-9c52-4d23-9743-554e20fddcca | Art. XI.167 §§ 1-3 and art. XI.167/6 read in full; applies to a company ordering drawings, photographs or texts from a self-employed author. |
| lk-da695fdf-ebd0-4cc0-b6e8-445e47b72ad2.json | PROPOSED | - | No register entry: regulatoryIds is empty and the register has no entry for the database producer right (arts. XI.306-XI.315). |
| lk-e57468cb-3019-4aa4-bf7e-85a3a5620530.json | PROPOSED | - | No register entry: regulatoryIds is empty and the register has no entry for rights in computer programs made by employees (art. XI.296). |
| lk-f985e2d6-3b27-4d4d-9bf3-4854afcccf20.json | PROPOSED | - | No register entry: regulatoryIds is empty and the register has no entry for copyright in employee works (art. XI.167 § 3). |
| lk-fbf291b9-9e19-4d46-b6c9-bba040904668.json | RESEARCH_REVIEWED | REG-600e2dda-9c52-4d23-9743-554e20fddcca | Art. X.47 read in full with the Title 4 heading and art. X.41; all six paragraphs match; applies to taking delivery from a carrier; relation to CMR not checked. |

### Left proposed

- lk-09ca9762-712a-4efc-8b99-92effc3af163.json: Text of art. IX.8 §§ 4-5 is stated correctly, but for consumer products the Code names the Central Contact Point and Regulation (EU) 2023/988 names the Safety Business Gateway; the saved texts do not say which channel applies or whether Book IX was aligned.
- lk-4887b147-4692-44f2-8131-fd393bd7062e.json: No register entry: regulatoryIds is empty and the register has no entry for accessibility of consumer services (art. VIII.61).
- lk-c18485ea-b514-499d-a2e3-f6f1db5676ea.json: No register entry: regulatoryIds is empty and the register has no entry for accessibility of consumer services (art. VIII.62).
- lk-dd622376-ff6d-4f26-9bfd-058d765434db.json: No register entry: regulatoryIds is empty and the register has no entry for accessibility of consumer services (arts. VIII.58-VIII.59); the Code and Directive (EU) 2019/882 also differ on micro-enterprises.
- lk-3f4d9916-78aa-46ad-b5de-92b6b6226fdd.json: No register entry: regulatoryIds is empty and the register has no entry for copyright or database rights (art. XI.187).
- lk-77855635-d338-4236-82bd-47cf773760fa.json: No register entry: regulatoryIds is empty and the register has no entry for copyright exceptions (arts. XI.190, XI.191, XI.310).
- lk-785eb37a-8860-4588-b2ca-728beffe4cdc.json: No register entry: regulatoryIds is empty and the register has no entry for copyright exceptions (art. XI.190, 2° and 2/1°).
- lk-da695fdf-ebd0-4cc0-b6e8-445e47b72ad2.json: No register entry: regulatoryIds is empty and the register has no entry for the database producer right (arts. XI.306-XI.315).
- lk-e57468cb-3019-4aa4-bf7e-85a3a5620530.json: No register entry: regulatoryIds is empty and the register has no entry for rights in computer programs made by employees (art. XI.296).
- lk-f985e2d6-3b27-4d4d-9bf3-4854afcccf20.json: No register entry: regulatoryIds is empty and the register has no entry for copyright in employee works (art. XI.167 § 3).

### Rejected

- lk-37a8682d-bf59-4663-9d22-3a22a0e1c5fd.json: Art. VII.134 § 1 is stated correctly but binds lenders and consumers in mortgage credit; of no use to a company running Flie.

## Review decisions, list-055-00 (35 propositions)

The list covers 35 propositions of batch P1-055 on the Code of Economic Law: consumer payment reminders, damages caps and debt collection (Book XIX, 10), their penalties and other Book XV sanctions and inspection powers (6), electronic contracts, e-mail advertising, trust services and qualified archiving (Book XII and its annex I, 14), consumer complaints and injunctions (Books XVI and XVII, 3), judicial reorganisation (Book XX, 2) and trade secrets and worker mobility (Book XI, 1). I read each proposition and all 60 cited passages in full with `legal-index.py`, including the amendment notes, the neighbouring articles the readings depend on (arts. I.22/1, XIX.1, XV.2, XV.70, XVI.3, III.74, III.77, III.86), the royal decrees of 4 April 2003 and 29 March 2019, art. 5 of the Act of 2 August 2002, the consolidated eIDAS Regulation, Regulation (EU) 2024/3228 and the two FPS Finance documents (guidance, not law), and the six register entries named in the propositions. No file content was changed. `python3 scripts/legal-review.py check` exited 0.

| File | Decision | Register | Reason |
|---|---|---|---|
| lk-07f5495b-721d-4cfd-8f84-aa61708acfed.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | penalty lists and fine ranges match arts. XV.125/2/1-2 and XV.70 |
| lk-0c7c8c6f-773b-4d1b-b073-f89c86892b2c.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | matches art. XIX.2 §§ 1, 2, 5, 6 and the scope of art. XIX.1 |
| lk-16c4a987-5270-4fab-9b7c-ac2ec14e8f88.json | RESEARCH_REVIEWED | REG-600e2dda-9c52-4d23-9743-554e20fddcca | penalty references match art. XV.83 and art. XV.70 |
| lk-23d140ca-9973-4251-bca8-1bb196c7a7e4.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | matches art. XIX.13; art. XIX.14 read as a court power |
| lk-24334a23-aab9-4c0b-94d9-ae1450afe227.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | matches art. XIX.6 and the definition in art. I.22/1, 2° |
| lk-2ca8c131-3ff0-4e49-a2a0-ffcbd489e3fa.json | RESEARCH_REVIEWED | REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd | matches art. XII.13 and art. 1 of the 2003 decree |
| lk-34ddb63c-4703-4e0b-983a-14a533d74292.json | RESEARCH_REVIEWED | REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd | matches art. XII.38; 'kan' kept as may destroy |
| lk-34df206e-03fe-46a5-a774-3825e0055d61.json | RESEARCH_REVIEWED | REG-600e2dda-9c52-4d23-9743-554e20fddcca | matches art. XV.84 and art. XV.70 |
| lk-3fa1fffa-bbc8-4f23-bdfd-3fe24d568ee9.json | RESEARCH_REVIEWED | REG-50f8ba6a-1828-4cd3-b829-393a2fc28e1d | matches art. XII.25 §§ 7, 8, 10 and notes 1 and 2 |
| lk-45e34c8b-b8c5-4724-9d99-3c41b88f3a6e.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | matches art. XIX.5 |
| lk-4fe35e85-5cc6-4fdd-a3bf-647f1edc83e7.json | RESEARCH_REVIEWED | REG-600e2dda-9c52-4d23-9743-554e20fddcca | matches art. XX.56 §§ 1 to 3 |
| lk-5133103e-37c6-42b1-a2eb-832f04219a5a.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | matches arts. XIX.14 and XIX.15 |
| lk-58f9df75-0b93-4df5-be4c-ea6862e62aa2.json | RESEARCH_REVIEWED | REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd | matches art. XII.25 §§ 5-6 |
| lk-6b7f6348-204f-48c3-9bbe-595d341521bf.json | RESEARCH_REVIEWED | REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd | matches arts. XV.75, III.86 and XV.70 |
| lk-6d26adcd-7273-442d-bf65-888b24636383.json | RESEARCH_REVIEWED | REG-f8914123-76ae-408a-ad42-755998d8c635 | matches art. XX.73 |
| lk-70f18cd8-da87-47a4-8275-6c86bba0512d.json | RESEARCH_REVIEWED | REG-50f8ba6a-1828-4cd3-b829-393a2fc28e1d | matches art. XII.15 and eIDAS art. 3(10) and 3(12) |
| lk-7ed9c705-2355-4b32-a46b-0b09e499fa13.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | matches art. XIX.3 |
| lk-8ea71f17-660b-49a7-a2eb-613aed6a00b9.json | RESEARCH_REVIEWED | REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd | matches annex I and the 2019 decree; binds qualified archives only |
| lk-8fb6b26b-d925-47ec-baad-2273ef287a16.json | RESEARCH_REVIEWED | REG-600e2dda-9c52-4d23-9743-554e20fddcca | matches art. XVI.2 |
| lk-95b81b94-ba24-415a-a38b-6aa7a7e4f796.json | RESEARCH_REVIEWED | REG-f8914123-76ae-408a-ad42-755998d8c635 | matches art. XI.332/2 § 2 |
| lk-a649bfb5-04e6-4069-b7da-637f90ad5b64.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | matches art. XIX.2 § 3 and art. XIX.15 |
| lk-a7b88b57-87c7-49d5-b499-29df14425f3e.json | RESEARCH_REVIEWED | REG-600e2dda-9c52-4d23-9743-554e20fddcca | matches arts. XII.7, XII.10 and XII.11 |
| lk-b6a857d7-f312-4731-8db5-c5283006f198.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | matches art. XIX.4; the rate figure is guidance, not law, and stays unknown |
| lk-b93b0dce-e4fa-4463-9ce4-dc10fd16015f.json | RESEARCH_REVIEWED | REG-600e2dda-9c52-4d23-9743-554e20fddcca | matches art. XII.6 |
| lk-c11455a0-1a9b-483b-ac87-b9e30d4e4ebf.json | RESEARCH_REVIEWED | REG-50f8ba6a-1828-4cd3-b829-393a2fc28e1d | matches art. XII.25 § 1 |
| lk-d6208447-05da-497f-95d0-631e827147ba.json | RESEARCH_REVIEWED | REG-50f8ba6a-1828-4cd3-b829-393a2fc28e1d | matches art. XII.25 § 3 and art. XII.26 |
| lk-d96207e3-47d8-42da-b8e7-db575758c725.json | RESEARCH_REVIEWED | REG-600e2dda-9c52-4d23-9743-554e20fddcca | matches art. XVI.4; ODR repeal quoted from the saved regulation |
| lk-da1c7f15-97b6-408d-a08e-3f3eb7b91607.json | PROPOSED | - | art. XII.28 still cites eIDAS art. 24(2)(a), (d), (i) as numbered in 2016 and a self-operated qualified archive, while the amended eIDAS text defines a qualified archiving service as one of a qualified provider; the saved texts do not settle how the two fit |
| lk-db6b17e0-81f9-4adc-a93c-88399df6ad37.json | RESEARCH_REVIEWED | REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd | matches art. XII.25 § 4 |
| lk-df0a6604-138b-4fbf-a41b-a28bf468b24a.json | RESEARCH_REVIEWED | REG-50f8ba6a-1828-4cd3-b829-393a2fc28e1d | matches art. XII.16; 'kunnen' read as may |
| lk-e816ee91-1198-4ddd-934c-cde9505d297e.json | RESEARCH_REVIEWED | REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd | matches art. XV.3, 5° and art. XV.2 |
| lk-eff63446-0ece-49de-ba12-e35e7a7cf48b.json | RESEARCH_REVIEWED | REG-780d9ef1-f339-41fe-8732-1c158757b304 | matches arts. XV.77, XV.78 and XV.70 |
| lk-f6fab798-a537-4f2b-ada9-1a40f12db5e0.json | RESEARCH_REVIEWED | REG-50f8ba6a-1828-4cd3-b829-393a2fc28e1d | matches art. XII.32 |
| lk-f70ea5de-6e9c-4c03-a3bd-3b85dec405b0.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | matches art. XIX.2 § 4; 'kan' read as an option |
| lk-fe67b449-e9ee-426a-8b0c-4581ce95657b.json | RESEARCH_REVIEWED | REG-600e2dda-9c52-4d23-9743-554e20fddcca | matches art. XVII.12 |

### Left proposed

- lk-da1c7f15-97b6-408d-a08e-3f3eb7b91607.json (art. XII.28, self-operated qualified archiving service): the quotes match the saved Code, but the article exempts self-operated services from eIDAS art. 24(2)(a), (d) and (i) as numbered in 2016, while the saved consolidated eIDAS text replaced points (a) and (d) and now defines a qualified electronic archiving service as one provided by a qualified trust service provider (art. 3(49)). The saved texts do not settle whether a self-operated service can still be qualified, so the core claim stays an open conflict between sources.

### Rejected

None.

### Remarks

- lk-b6a857d7 (art. XIX.4) is reviewed for the cap structure and the indemnity bands only. The 10.5% figure is FPS Finance guidance; the Gazette notice for the second half of 2026 is not saved, so the rate stays unknown, as the proposition says.
- Several propositions keep the standard limitation "Unreviewed research proposition"; it was left as written because changing it would change the file content.
- The register fit is loose for trust-service propositions placed under "Customer signatures on completed work" (REG-50f8ba6a) and for the trade-secret and reorganisation propositions under "Employment, PC 124 and mobility" (REG-f8914123); these were the closest entries the propositions name.

## Review decisions, list-056-00 (38 propositions)

The list covers 24 propositions on the GDPR (Regulation (EU) 2016/679: arts. 5 to 7, 9, 11 to 15, 17 to 19, 21, 22, 26, 28 to 30, 32 to 35, 37 and 49), 8 on eIDAS (Regulation (EU) No 910/2014, in the 2014 text and the consolidation of 20 May 2024), 5 on insolvency in Book XX of the Code of Economic Law and 1 on the format of enterprise numbers (Royal Decree of 24 June 2003). For each one Fable read the JSON, all 84 cited passages in the saved texts with the neighbouring paragraphs of the same article, and the register entries REG-50f8ba6a, REG-600e2dda, REG-5a30188b, REG-f8914123, REG-780d9ef1 and REG-8e0f99f0. Three files got a small wording fix before the decision: lk-4b71406f (electronic answers are due "where possible", art. 12(3)), lk-7c0a6e9e (the title no longer says "if earlier"; art. 14(3) gives three separate limits) and lk-fdf89cb9 (the title now says conditionality weighs heavily, as art. 7(4) does, instead of saying consent is then not free). Not legal advice.

| File | Decision | Register | Reason |
|---|---|---|---|
| lk-06fbea06-e6de-4830-a49d-6fa645542488.json | RESEARCH_REVIEWED | REG-50f8ba6a-1828-4cd3-b829-393a2fc28e1d | signature rule supported; applies to signatures captured in Flie |
| lk-0a883273-37d9-490a-a30a-62a41e58c923.json | RESEARCH_REVIEWED | REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd | art. 32 supported; company is controller |
| lk-0b282307-282f-4da5-b428-b11ae03f133b.json | RESEARCH_REVIEWED | REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd | art. 5 supported; applies to worker data |
| lk-19a836b6-8b96-45d8-af0e-eb11ee0b91c7.json | RESEARCH_REVIEWED | REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd | art. 49 supported; applies to non-EU hosting |
| lk-1a8955ac-5ba5-4e6b-b3b2-d00046b7a288.json | RESEARCH_REVIEWED | REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd | art. 11 supported; applies to scheduled deletion |
| lk-2108465c-10de-45e1-abc4-a21d1b6161dc.json | RESEARCH_REVIEWED | REG-f8914123-76ae-408a-ad42-755998d8c635 | supported; employer duty in a reorganisation |
| lk-223bf4d6-3cd2-4cd0-bfc7-6005d2a498aa.json | RESEARCH_REVIEWED | REG-50f8ba6a-1828-4cd3-b829-393a2fc28e1d | art. 2 supported; frames Flie sign-offs |
| lk-25769ff8-76f7-45fd-9077-567a0a36c191.json | RESEARCH_REVIEWED | REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd | art. 19 supported; applies to exports |
| lk-3200ab20-ff9a-482a-a69e-9f01b34aa85b.json | PROPOSED | - | Accurate against eIDAS arts. 24(3)-(4), 28(4)-(5) and 38(4), but the duty rests on qualified trust service providers, not on the company; REG-50f8ba6a only covers the value of a simple customer signature, so no register entry fits. |
| lk-3d784c1c-d67e-4900-8498-07d1a0c8b8f4.json | RESEARCH_REVIEWED | REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd | art. 35 supported; applies to enabled features |
| lk-41f0b5ca-dc34-4f7d-8d1b-9594722497ff.json | RESEARCH_REVIEWED | REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd | art. 26 supported; applies to shared site data |
| lk-4b71406f-a559-411c-ab40-e11efdfc1626.json | RESEARCH_REVIEWED | REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd | art. 12 supported after a small wording fix |
| lk-545ae02c-d685-4fcb-b13c-8eb39eb0ab51.json | RESEARCH_REVIEWED | REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd | art. 6(4) supported; applies to reuse of records |
| lk-6b8103fc-d100-456c-aa60-b11e5e565805.json | RESEARCH_REVIEWED | REG-50f8ba6a-1828-4cd3-b829-393a2fc28e1d | art. 41 supported; applies to Flie timestamps |
| lk-7141ed83-1e1d-417f-b4fd-8a06bcb3710a.json | RESEARCH_REVIEWED | REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd | arts. 33-34 supported; applies to a breach of Flie data |
| lk-755302d4-db31-4a41-b8cb-31e602d80f32.json | RESEARCH_REVIEWED | REG-50f8ba6a-1828-4cd3-b829-393a2fc28e1d | art. 46 supported; applies to Flie records |
| lk-75dc0740-d5c4-41b7-accb-00db6cd27b2d.json | RESEARCH_REVIEWED | REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd | art. 9 supported; applies to absence data and photos |
| lk-776f7191-26d8-44e7-9830-186e8c9e38c8.json | RESEARCH_REVIEWED | REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd | art. 17 supported; applies to erasure of one person |
| lk-794f37c9-aa17-490b-9e13-e82b9633f68a.json | RESEARCH_REVIEWED | REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd | art. 13 supported; applies to the privacy notice |
| lk-7c0a6e9e-5550-49d9-92c5-4e21baeb1ed4.json | RESEARCH_REVIEWED | REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd | art. 14 supported after a small title fix |
| lk-9aa426a2-98b5-4166-bc66-de0000eb4e86.json | RESEARCH_REVIEWED | REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd | art. 28 supported; applies to hosting providers |
| lk-a2753752-ef05-4b24-bd5a-4ba04c269e3a.json | RESEARCH_REVIEWED | REG-50f8ba6a-1828-4cd3-b829-393a2fc28e1d | art. 43 supported; applies to electronic notices |
| lk-a39648c0-465e-4c5e-971e-76cae9a08cbf.json | RESEARCH_REVIEWED | REG-f8914123-76ae-408a-ad42-755998d8c635 | supported; payroll records at a bankruptcy filing |
| lk-a7907ff2-51c7-4b95-87b9-811e282340ba.json | RESEARCH_REVIEWED | REG-50f8ba6a-1828-4cd3-b829-393a2fc28e1d | art. 35 supported; applies to integrity seals |
| lk-ab850b00-e2fa-46e0-9eea-1f608a7d744e.json | RESEARCH_REVIEWED | REG-f8914123-76ae-408a-ad42-755998d8c635 | supported; protects wage claims in a large-enterprise plan |
| lk-aeb744d8-7a1a-4fd2-8f9c-ec2736536d37.json | RESEARCH_REVIEWED | REG-f8914123-76ae-408a-ad42-755998d8c635 | supported; applies when taking over workers |
| lk-b47e7091-d861-4f74-9d4f-d4ac0e95dcc5.json | RESEARCH_REVIEWED | REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd | art. 6 supported; applies to every record class |
| lk-b4ca452e-8c8a-4aac-95e8-e483073d0252.json | RESEARCH_REVIEWED | REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd | arts. 29 and 32(4) supported; applies to staff access |
| lk-b89bbc6c-ed5b-4564-976b-0617e89cd4e1.json | RESEARCH_REVIEWED | REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd | art. 37 supported; applies to the DPO question |
| lk-d48cb7f4-44df-4ead-af1f-4f5d3162810d.json | RESEARCH_REVIEWED | REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd | art. 18 supported; applies to contested records |
| lk-e151a26d-fa5d-40b4-ba11-b8dc04def22e.json | RESEARCH_REVIEWED | REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd | art. 15 supported; applies to access requests |
| lk-e20323f8-2496-4353-b62f-5a0ef3e6d2b2.json | RESEARCH_REVIEWED | REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd | art. 21 supported; applies to optional features |
| lk-e41f70d5-7e84-49f1-a9a9-da477a94e619.json | RESEARCH_REVIEWED | REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd | art. 22 supported; applies to automatic approvals |
| lk-e6a09da7-a76e-4528-8dad-bca538588773.json | RESEARCH_REVIEWED | REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd | supported; retention of records in bankruptcy |
| lk-ec68e73d-bd7c-4503-87a1-a86a2dc4ec03.json | PROPOSED | - | Accurate against eIDAS art. 13 in both versions, but it sets the liability of trust service providers, which a company running Flie is not and which Flie does not use; REG-50f8ba6a only covers the value of a simple customer signature, so no register entry fits. |
| lk-f4231580-20b5-4193-9461-b37fdce3c23d.json | RESEARCH_REVIEWED | REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd | art. 30 supported; applies to the processing record |
| lk-fd5fc5ff-b118-408c-870b-a93032328133.json | RESEARCH_REVIEWED | REG-780d9ef1-f339-41fe-8732-1c158757b304 | format supported; applies to stored enterprise numbers |
| lk-fdf89cb9-48ec-4ae1-8e75-bd7549fe7e3b.json | RESEARCH_REVIEWED | REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd | art. 7 supported after a small title fix |

### Left proposed

- lk-3200ab20-ff9a-482a-a69e-9f01b34aa85b.json: the reading of eIDAS arts. 24(3)-(4), 28(4)-(5) and 38(4) is accurate, but the duty rests on qualified trust service providers. A company running Flie is not one, and Flie's customer signature uses no certificates. Its only register entry, REG-50f8ba6a, covers the value of a simple customer signature, so no entry fits.
- lk-ec68e73d-bd7c-4503-87a1-a86a2dc4ec03.json: the reading of eIDAS art. 13 is accurate in both versions, but it sets the liability of trust service providers, which Flie does not use. REG-50f8ba6a does not cover it, so no entry fits.

Both could be decided once the owner says whether Flie will ever rely on an external trust service: then a register entry is needed; if not, they can be rejected as of no use.

### Rejected

None.

### Notes

- The five insolvency propositions (lk-2108465c, lk-a39648c0, lk-ab850b00, lk-aeb744d8, lk-e6a09da7) are recorded under the employment entry REG-f8914123, or the retention entry REG-5a30188b for lk-e6a09da7. The register has no insolvency entry; these are the nearest ones, and the propositions matter only when the company is in such a procedure.
- lk-ab850b00 concerns the chapter for large enterprises (250 workers, EUR 40 million turnover or EUR 20 million balance sheet); a smaller debtor can choose that chapter (art. XX.83/1, third paragraph, with art. XX.66/1), so it was not rejected.

## Review decisions, list-057-00 (29 propositions)

The list covers batch P1-057: National Labour Council collective agreement no. 68 on camera surveillance at work (7), collective agreement no. 81 on control of online communication data (6), the Accidents at Work Act of 10 April 1971, arts. 1/1, 7, 8, 9, 29, 35, 37 and 37bis (9), the royal decree of 12 March 2003 on declaring a work accident (3), GDPR arts. 77, 79 and 80 (3) and Income Tax Code art. 315 (1). Read in full: both collective agreements with report and commentary as annexed to their binding royal decrees, arts. 1 to 9 of the 2003 decree, every cited article of the Act with its footnotes, GDPR arts. 77 to 80 and 99, art. 315 with its annotations and arts. 91 to 96 of the Act of 18 December 2025. Every quote was found in its cited passage with the right source hash. The register entries REG-5a30188b (privacy and retention), REG-1f24a830 (safety, incidents and accident insurance), REG-f8914123 and REG-019a5498 (tax) were read. No file needed a correction. Reviewed by Fable against the saved texts; not legal advice.

| File | Decision | Register | Reason |
|---|---|---|---|
| lk-05ced5ff-a279-4e80-94a2-ef5cfd722cf1.json | RESEARCH_REVIEWED | REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd | Art. 9 read in full; recipients, timing, minimum content and work-rules route match |
| lk-06028ed3-7348-42f0-bd77-b0923562beae.json | RESEARCH_REVIEWED | REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd | Arts. 2-3 match the definition and the condition |
| lk-26483e4d-0bd4-4e10-a242-5756205c0238.json | RESEARCH_REVIEWED | REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd | Arts. 5-6 match; commentary marked |
| lk-3dfc6a1e-5bc7-4d9e-b128-c77549a267a4.json | RESEARCH_REVIEWED | REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd | Arts. 12-14 match; 1992 law reference left as written |
| lk-6c71177c-8925-4af7-bda0-6519cc0db700.json | RESEARCH_REVIEWED | REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd | Art. 4 matches; training and covert cameras marked as commentary |
| lk-b5cc2297-8db3-40ef-b790-d1416d7de616.json | RESEARCH_REVIEWED | REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd | Arts. 7-8 match |
| lk-d1e312c2-a41e-4a8a-b6a4-b10c5fbf7e11.json | RESEARCH_REVIEWED | REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd | Arts. 10-11 match, including art. 10 § 2 |
| lk-2622c70c-de0c-48e3-ab51-a9c5e004e7e4.json | RESEARCH_REVIEWED | REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd | Arts. 11-14 match; content rule marked as report |
| lk-3e26750c-3862-4998-a4df-0f468e39f90d.json | RESEARCH_REVIEWED | REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd | Arts. 7-10 match |
| lk-8164fa99-86e9-4bcc-ad15-621143253fd6.json | RESEARCH_REVIEWED | REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd | Arts. 4-6 match; limitative list marked as report |
| lk-85daf5d7-908f-4fa6-9771-a6f0d9d0e76d.json | RESEARCH_REVIEWED | REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd | Arts. 12 § 2, 15, 16 match |
| lk-d5b958d4-79cc-40e5-8574-5932b00c1aab.json | RESEARCH_REVIEWED | REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd | Art. 17 matches; union assistance marked as report |
| lk-fea7769b-043f-4b3f-9cb9-41f42bc18f89.json | RESEARCH_REVIEWED | REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd | Arts. 1-3 match |
| lk-2447650c-4d22-497f-a726-a7fe880576ff.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Art. 29 matches; five cumulative conditions |
| lk-4c0e63fd-3e1b-4f3c-bc73-d31cd0f273f4.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Art. 9 matches |
| lk-58d28642-49c5-4378-ae0b-07f8f46f1b93.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Art. 1/1 matches; power stated as 'may' |
| lk-6b062846-45d7-4f49-9b7e-7322cdc5fb53.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Art. 35 matches, exclusions complete |
| lk-6fc159b4-1198-4c9f-9795-efad417462b2.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Art. 8 § 2 matches |
| lk-96341ae9-bc33-407f-9f6e-d04b1cca2ac0.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Art. 8 § 1 matches |
| lk-9bd785b2-358f-4651-84cb-7854d815cefb.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Art. 37bis matches |
| lk-9ecce8e0-f5cd-473e-835f-051eb03886f8.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Art. 7 matches, dates follow the footnotes |
| lk-d771d88f-8d08-40a7-8545-c030ef35749d.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Art. 37 matches |
| lk-58583efa-c85d-4eba-8db6-6f0e89729f03.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Arts. 2, 3, 5 match |
| lk-76f0d7ef-7dd1-4e78-b995-4162e662d93b.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Art. 6 matches |
| lk-d3e8196d-2f40-428a-9197-6b9b682eced5.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Arts. 1, 4° and 2 match |
| lk-81389cd7-8777-46cc-98e1-5074811f14f6.json | RESEARCH_REVIEWED | REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd | Art. 79 matches |
| lk-b14924dc-b55b-4512-b2b2-c4c7be5bf123.json | RESEARCH_REVIEWED | REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd | Art. 80 matches; 80(2) kept as a power |
| lk-cd2994b9-8dbe-4359-aca5-7a7cd78b7a58.json | RESEARCH_REVIEWED | REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd | Art. 77 matches |
| lk-233411d0-29a2-4580-bfad-992a4c85757c.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | Art. 315 matches; seven years rest on arts. 91 and 96 of the 2025 Act |

Left proposed: none.

Rejected: none.

## Review decisions, list-058-00 (27 propositions)

The list covers the asbestos amendment to the Codex on well-being at work (royal decree of 19 December 2025: limit values, measurement, hermetically sealed zone, simple handlings, training, recognised and listed removal companies, technical referential), accidents at work (Accidents at Work Act arts. 39, 49, 49bis, 49ter and 62, the aggravated-risk decree of 23 December 2008, the Fedris procedure page, news item and declaration forms) and basic safety training on temporary or mobile sites (royal decree of 25 January 2001 arts. 50bis and 50sexies, Well-being at Work Act art. 29, the Constructiv FAQ). For each proposition I read the JSON, every cited passage in the saved texts and the surrounding provisions where they could change the reading (consolidated Codex arts. I.6-2, I.6-3, VI.3-14, VI.3-18, VI.3-39, VI.3-50, VI.3-54, VI.3-61, VI.3-65, VI.3-66 and the bounds of annex VI.1-1), and the register entries. All 27 are supported by the saved texts and apply to a company running Flie, its workers or its sites; guidance and forms are marked as not law and powers are kept as powers. Two files got a small correction before the decision: lk-370dc726 (title said recognised and listed companies both need validated work methods within two years; the text sets this for listed simple-handling companies only) and lk-6eb5f9a0 (added register entry REG-1f24a830, which covers accident insurance; its two earlier entries did not fit well). Reviewed by Fable against the saved texts; not legal advice.

| File | Decision | Register | Reason |
|---|---|---|---|
| lk-03ea1704-403a-4a01-a5a0-d98df80867da.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Two-hour rule, breaks and outside contact match annex VI.3-4 and art. VI.3-66 |
| lk-0ac401d0-cad6-48d7-9e97-6e86fc4b7769.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Form fields match both archived forms; marked as a form |
| lk-0d5fa656-2cbc-4d84-8a74-4aa6e8160d7d.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Limit values and dates match the decree and the consolidated Codex |
| lk-1240fad8-feaa-4723-9656-4d4d684df986.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Negative pressure, measurements, register and release match annex VI.3-4 |
| lk-1d8287a9-ef3d-406c-93e4-02e3fb100efa.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Employment and wage fields match the archived forms; marked as a form |
| lk-370dc726-e0bf-4284-b1b0-f8cf59f32248.json | RESEARCH_REVIEWED | REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740 | Conditions match arts. VI.4-4 and VI.4-21; title narrowed so the two-year validation is for listed companies |
| lk-37518647-2a52-40ba-ba69-2285aa2341df.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Matches the FAQ and art. 50bis § 2; guidance marked as such |
| lk-3aed2585-4d3c-4f77-bf4b-1d5fdc684b18.json | RESEARCH_REVIEWED | REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740 | Matches consolidated art. VI.3-61 §§ 2-3 and decree art. 30 |
| lk-46b2da9b-92ec-4930-9baa-4b136ed4cab9.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Matches art. 50bis § 3 and the FAQ; FAQ additions marked as guidance |
| lk-4c98ce56-4b71-45d3-83a3-6f1f3952be09.json | RESEARCH_REVIEWED | REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740 | Recognition and listing rules match arts. VI.3-50, VI.4-2, VI.4-12 and VI.4-20 |
| lk-547a7035-8a74-4c24-99f4-63b7b0c75603.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Matches the Fedris page; guidance marked as such |
| lk-5ed8cda8-5d99-47b7-b533-594df109662d.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Matches arts. 49bis and 49ter and the implementing decree |
| lk-62a7f441-f130-46d8-b255-b67d4586673e.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Matches arts. 50bis § 1 and 50sexies and the FAQ; fund's readings labelled |
| lk-68e530d1-c2d5-4eef-8b01-b03ad98db04b.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Matches decree art. 35 and Codex art. VI.3-54 |
| lk-6a934385-ad2a-46ab-b4c0-70b4427d3fa4.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Matches art. 49 of the Accidents at Work Act |
| lk-6eb5f9a0-f90a-4ebf-b1c4-44dc27a5d5e3.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Matches art. 39; added the register entry that covers accident insurance |
| lk-7548eb83-1237-4b98-8181-7bcba7a31fc5.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Matches the Fedris page; guidance marked as such |
| lk-85f25d0b-5990-4daa-bdca-1ed4cb008e16.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Dates and channels match both Fedris pages; guidance marked as such |
| lk-860a999c-5a7c-4fec-9e45-dca311dc4967.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Matches the Fedris page; guidance marked as such |
| lk-94216ba2-5791-4da8-b439-1ebd8c451085.json | RESEARCH_REVIEWED | REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740 | Referential items and three-year keeping match annex VI.4-2 |
| lk-950fd0bb-72ee-468c-943c-3214c39600db.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Matches arts. VI.3-69 to VI.3-72 |
| lk-98ad262f-656d-4eb8-ac3c-51ce98ae8c3e.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Matches art. 62; the King's powers kept as powers |
| lk-bc2a72d8-bf31-49d3-a12b-5852ac5c8176.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Statutory text and FAQ reading kept apart; both match |
| lk-cc437424-1686-4550-a92c-70dab1f9bca0.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Matches arts. VI.3-67 and VI.3-68 |
| lk-d275ab7f-7fc0-4b6d-ab3d-c45446458e0f.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Matches art. VI.3-14, all three paragraphs |
| lk-d6c72927-5930-4b4f-b2dc-adca9f1383ef.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Matches decree arts. 13, 14, 16 and 61 and Codex art. VI.3-18 |
| lk-f9a7bb47-5767-4911-9086-b86a998a8fc4.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Matches the Fedris pages; the narrower scope of Codex art. I.6-3 is stated |

### Left proposed

None.

### Rejected

None.

## Review decisions, list-059-00 (34 propositions)

The list covers the royal decree of 25 January 2001 on temporary or mobile construction sites (scope, coordinators, safety and health plan, journal, post-intervention file, prior notice, annex III minimum requirements, basic safety training), the FPS asbestos FAQ, the FPS basic safety training FAQ, the FPS page on the internal prevention service, the FPS accident code list, and the Walloon technical regulation of 20 March 2015 on exemptions for works on roads and watercourses. For each proposition I read every cited passage and the neighbouring provisions in the saved texts, and the register entries it names. All 34 are supported by their quotes and apply to a construction company, its workers or its sites; guidance is marked as guidance. Two asbestos FAQ propositions (lk-1c82894b, lk-73313a0c) translated 'erkend' as 'accredited'; I changed it to 'approved' before recording the decision. Reviewed by Fable against the saved texts; not legal advice.

| File | Decision | Register | Reason |
|---|---|---|---|
| lk-04ea1487-e057-4f5e-896b-e3db58107a57.json | RESEARCH_REVIEWED | REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740 | FAQ answer on the single regional directorate matches; guidance, narrow use |
| lk-05fa116e-3194-4051-a634-b02ab553cb53.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Annex III A items 13-18 match; applies to contractors via art. 50 |
| lk-0fb3477e-1155-485b-aac4-057b328f258f.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Annex III A items 3-6 match; applies via art. 50 |
| lk-1c418de1-51d6-4750-963c-84a9276473ef.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Art. 26 § 1 list and figures match |
| lk-1c82894b-607d-4eca-9b8f-1aeb4f4e8b82.json | RESEARCH_REVIEWED | REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740 | FAQ answer matches; 'accredited' corrected to 'approved' |
| lk-1e5f8344-2b89-45f2-8b2d-b4e8cf6056e9.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Arts. 4decies and 4undecies match |
| lk-2c12b9ae-0464-4b59-bd08-49ec45af3685.json | RESEARCH_REVIEWED | REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740 | FAQ answers on measurement match; guidance |
| lk-30f5b11f-ba0d-435c-9cec-645f1ed2b1e3.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Arts. 65ter § 2, 65quater, 65quinquies match |
| lk-37e35779-fbdf-458a-8bb2-cbaf419c22de.json | RESEARCH_REVIEWED | REG-21d350fa-36ce-433c-9ee8-9e67afa27362 | Art. 3 exemptions from coordination match |
| lk-3d4f208d-5311-4db1-9b92-c062b30c9ee4.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Arts. 4octies, 4nonies, 13, 14 match |
| lk-4224cb67-7f34-433c-818a-c6641a561c62.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Annex III B II items 7-9 match |
| lk-446a018b-a18f-4226-8710-36430a02d400.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Annex III B II items 1, 4-6 match |
| lk-4610a32d-2f0a-4211-a6e2-bdf5c3cf092b.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Art. 3, 5° definition matches |
| lk-46a4a315-9051-42af-8b87-25060bddebdc.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Arts. 41-42 match |
| lk-5704440a-0572-4ec2-b9c0-4db1c1f05d19.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Art. 30 matches, incl. exemptions |
| lk-59417f1c-0828-45a3-924e-d98a9bf1d468.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Training FAQ answers match; guidance |
| lk-59450ee8-26dc-4206-aa33-65ea0f4e4d61.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Arts. 37, 40 and annex I D match |
| lk-59644f39-16ff-456e-b9ff-b6c1fc3d78bd.json | RESEARCH_REVIEWED | REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740 | FAQ answers on inventory and management programme match; guidance |
| lk-5a609598-df6a-4af9-9eee-60cacd8569bf.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Arts. 34-36 and annex I C match |
| lk-5bcadd74-2be4-46cd-bb8a-9dbe972f408c.json | RESEARCH_REVIEWED | REG-8bdcdf61-234c-4ec6-9741-8523cefe7819 | Arts. 45-47 and annex II match; filing route left open |
| lk-5bef1205-50f6-460c-bd8b-165c627945cf.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Appointment-agreement articles match |
| lk-5c0e2bc1-055e-4280-9c14-292e8f242ea4.json | RESEARCH_REVIEWED | REG-21d350fa-36ce-433c-9ee8-9e67afa27362 | Art. 2 exemptions from programming match |
| lk-5c660fc9-e689-480d-b878-5a2caaebc3eb.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Art. 2 scope and exclusions match |
| lk-5fb021f9-2239-4d6c-897d-850123e16692.json | RESEARCH_REVIEWED | REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740 | FAQ answer on works at a private home matches; guidance |
| lk-61b4342b-bb88-41ed-b704-5e73ffdff50a.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Arts. 51-52 match |
| lk-64c686ca-3ed1-4067-ba0e-c794d5f7b280.json | RESEARCH_REVIEWED | REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740 | FAQ answer on own templates matches; guidance |
| lk-66dc6d4e-4d98-4b7a-b664-e5788b94b358.json | RESEARCH_REVIEWED | REG-21d350fa-36ce-433c-9ee8-9e67afa27362 | Arts. 4-5 match; open points kept as limitations |
| lk-6bd215b1-c2a3-4168-9ee2-faa112fb379f.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | FPS page schema matches; guidance |
| lk-6d0baa2c-b9ef-4e08-85c9-05ee12091912.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Art. 29 matches |
| lk-73313a0c-13d8-46cb-ac3e-7db3486c5590.json | RESEARCH_REVIEWED | REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740 | FAQ answers match; 'accredited' corrected to 'approved' |
| lk-79448326-cb1b-4a88-9693-aeafd60330cd.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Art. 50bis and RD 7 April 2023 match |
| lk-7e1b2d91-9e31-4408-97f9-0ab89418cca2.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Table D figures match; instruction |
| lk-827c8881-6af9-4bf3-b4ac-9be9ba6bacfb.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Arts. 31-33 and annex I B match |
| lk-8b0159bb-0596-4ddf-a20c-7eb2dc38bf74.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Training FAQ answers match; guidance |

### Left proposed

None.

### Rejected

None.

## Review decisions, list-059-01 (33 propositions)

The list covers the royal decree of 25 January 2001 on temporary or mobile construction sites (coordinator appointment and qualifications, safety and health plan thresholds, design coordinator tasks, definitions, annex III site rules, and the basic safety training articles 50quinquies and 50septies, also in the royal decree of 7 April 2023), and four pieces of FPS guidance: the basic safety training FAQ of 2 June 2026, the asbestos FAQ, the internal prevention service page and the accident code tables. For each proposition I read every cited passage and the surrounding articles or answers in the saved copies (the decree's articles 1 to 5, 11 to 16, 26 to 29, 50 to 50septies, 55 to 65septies and annexes III and V in full; Social Penal Code arts. 101, 102 and 132 with the surcharge act and the Act of 16 March 2026 for the sanction amounts), and the register entries. All 33 are supported by the saved texts and apply to a construction company, its workers or its sites; guidance is marked as guidance, and "kan" and "mogen" are read as permissions. Two files got a small correction before the decision: lk-e5d9eab7 (art. 4bis: the realisation coordinator with three years' experience must also meet art. 65ter § 1) and lk-eb601678 (the written warning of art. 4sexies, 4° exists in section II only; art. 11 has no such item). No quote was changed.

| File | Decision | Register | Reason |
|---|---|---|---|
| lk-8ba1e07e-0714-4259-9d44-529196eefebc.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | annex III B II 11-14 and art. 50 read; matches; applies to contractors on site |
| lk-912eba7e-74d4-429e-89a9-fc3a44542d12.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | FPS page tasks section read; matches; guidance, applies to every employer |
| lk-973086f4-0e66-4b24-aa39-842d79c48a15.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | FAQ answer read; matches; good practice only, not a duty |
| lk-981b0c8e-6d72-4e95-ae19-c053ca2d0b1e.json | RESEARCH_REVIEWED | REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740 | FAQ lines 58-62 read; matches; applies to workers at client premises |
| lk-9ab200cc-9431-4761-9386-45ef5862333a.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | annex III A 10 and 18 a and art. 50 read; matches |
| lk-9ec7fb1b-645a-48fd-b96b-6a0ac22b1ddf.json | RESEARCH_REVIEWED | REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740 | FAQ lines 160-168 read; matches; good practice kept as such |
| lk-a3a32f25-6f30-49d3-b7d6-ce511f63225a.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | five FAQ answers read; matches; 'kan' read as may; applies to contractors using subcontractors |
| lk-aa7e2664-c016-42f2-bcfd-b9c71bdb9524.json | RESEARCH_REVIEWED | REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740 | FAQ lines 150-159 read; matches with condition and examples |
| lk-ad367c61-e47b-4d90-a445-a3df1371ffcb.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | FAQ pages 6-8 read; matches; applies to contractors choosing training |
| lk-aeff7a80-dfea-4eb9-a160-d3ec40a6aa22.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | art. 62 read with arts. 56 and 58; matches; applies where own staff coordinate |
| lk-b7ccb7bb-01bd-439c-be10-0a6babf09d01.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | arts. 50quinquies-50septies read in both copies; matches; applies to contractors and EU subcontractors |
| lk-bb4dbc47-cd9d-4de1-9f38-05e5f9cf10f6.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | FAQ lines 207-208 read; matches; guidance without stated legal basis |
| lk-bbad4485-bf29-4399-bd96-ea200047f577.json | RESEARCH_REVIEWED | REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740 | FAQ lines 57, 116-119, 169-171 read; matches; times are estimates |
| lk-bf37fc01-3a65-47b2-8551-6b77d10c9a12.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | FAQ answer and penal texts read; amounts match; arithmetic stated as such |
| lk-c287f070-7a7e-4a7d-9013-24f6ed77944c.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | arts. 4septiesdecies, 5, 13-16 and annex V read; matches |
| lk-c9f04e1b-7ff3-4904-8123-b16bb697be9d.json | RESEARCH_REVIEWED | REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740 | FAQ lines 130-140 read; matches; tolerance read as possibility |
| lk-cbc4dc49-e196-4c10-8347-bb454f255ce8.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | arts. 55, 65, 65ter, 65septies read; matches; applies where company employs or appoints coordinator |
| lk-ce9fe105-5271-4f7c-b52a-b0f0dda61673.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | art. 3, 6°-9° read; definitions match |
| lk-d42d995e-eed3-4c09-b92e-700d2dc5a2c8.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | FAQ lines 176-185 read; matches; 8 hours from the question, disclosed |
| lk-d9a1ce9e-c46f-4c04-8790-ca62ef18ec41.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | FAQ pages 4-5 read; matches; applies to contractors with interns, students, agency workers |
| lk-dae08f54-571d-4a42-8892-524f066133cd.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | FAQ lines 209-216 read; matches |
| lk-daeb792d-d8f6-474e-926a-1242fb43da41.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | annex III B II 2, 3, 10 and art. 50 read; matches |
| lk-defe0d2e-0040-4152-9d5f-1f15b27f515a.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | arts. 26-29 read; thresholds match |
| lk-e23d3606-fbf6-4630-890a-5b1dbf79150e.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | FAQ pages 3-4 read; matches |
| lk-e5d9eab7-449f-447f-a8af-c59e57b88337.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | arts. 4-4ter read; one condition corrected (65ter § 1); matches |
| lk-e68b9f45-1fad-476c-b4b4-4363c182b943.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | FPS page groups A-D read; thresholds match; guidance |
| lk-e6ceefdf-35d3-486c-952b-56b2733a9568.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | arts. 55-60 read incl. art. 58 routes and hours; matches |
| lk-eb601678-d742-4ee6-b884-3bcf25dc8a11.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | arts. 4sexies, 4septies, 11, 12 read; written warning limited to section II; matches |
| lk-ee82e5af-d0e1-4174-8186-4e53d83d8099.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | FPS page principle paragraphs read; matches; guidance |
| lk-ee8c998e-b53d-482a-b09a-e4e1713bdd9a.json | RESEARCH_REVIEWED | REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740 | FAQ lines 121-124, 196-206 read; matches |
| lk-f1b73b2c-49c0-480e-b11e-b46c1d59cf46.json | RESEARCH_REVIEWED | REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740 | FAQ lines 94-99 read; matches; recommendation kept as such |
| lk-f8965cd4-f1a5-4b97-a3fb-f7dbce9189f0.json | RESEARCH_REVIEWED | REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740 | FAQ lines 126-128, 141-144 read; matches |
| lk-fac57b1c-4792-4412-be72-e0d2cc178ed2.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | code tables A, B, E, F instructions read; matches; instruction not law |

### Left proposed

None.

### Rejected

None.

### Notes

- Asbestos FAQ propositions with two fitting entries: REG-c4e859dd (asbestos) for inventory, removal company and removal technique; REG-1f24a830 (safety and qualifications) for worker training, fit tests and mask breaks.
- lk-bf37fc01 (sanction amounts): the Act of 19 December 2025 behind the amounts from 1 February 2026 is not saved; the proposition quotes the FAQ for those and states its 1 September 2026 totals as arithmetic on the saved texts. Reviewed on that basis.
- The check exited 0 with 16 warnings on version dates, none in a file of this list.

## Review decisions, list-060-00 (29 propositions)

The list covers the first half of batch P1-060: the Welfare Act of 4 August 1996 (workers' duties, asbestos recognition, cooperation at shared workplaces, contractors in a host's establishment, safety coordination on temporary or mobile sites, the EUR 500,000 presence-registration scope, the Committee threshold, psychosocial confidentiality, serious work accidents), the Code on well-being at work (Books I and II: prevention measures, hierarchical line, information and training, serious and immediate danger, health surveillance, health files, reintegration plan, employer groups A to D) and two articles of the Walloon technical regulation of 20 March 2015 on site coordination. For each proposition every cited passage was read in full with `legal-index.py`, with the neighbouring provisions where they could change the reading (Welfare Act arts. 8 to 13, 19, 23, 24 and 94octies; arts. 8, 14 and 15 of the Walloon decree of 30 April 2009; the amendment notes after Code art. I.4-74; arts. 124 to 131 of the saved Programme Act of 30 May 2026, which do not amend art. 31bis). The register entries in each `regulatoryIds` were read in docs/regulations-details.md. All 29 are recorded RESEARCH_REVIEWED; none is rejected or left proposed. Five files were first completed with exact quotes for claims that had none (verdict CORRECTED appended to `secondOpinions`); no reading was changed. `python3 scripts/legal-review.py fill` changed nothing and `python3 scripts/legal-review.py check` exited 0. Reviewed by Fable against the saved texts; not legal advice.

| File | Decision | Register | Reason |
|---|---|---|---|
| lk-000ce0a7-da59-44f1-bef6-44afa214abb7.json | RESEARCH_REVIEWED | REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66 | Code arts. I.4-32 and I.4-33 read in full; the frequency rule, the "kan" powers of the physician and inspector and the yearly global report match, and they concern the periodic health assessments of the company's workers. Corrected first: linked the annex quote (e1) to the action. |
| lk-04d46482-78cb-4698-bada-1a88e1ab91dc.json | RESEARCH_REVIEWED | REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66 | Code arts. I.4-89 and I.4-92 read in full; the fifteen-year retention by the medical department and the physician's transfer of core data at departure match, and they concern the health files of the company's workers, which stay with the prevention service and not in Flie. |
| lk-06116ccd-4c63-45b6-a713-6ced03e0113a.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Welfare Act arts. 16 to 24 and 101 read; the coordinators' appointment and tasks and the contractors' duty to cooperate match, the King's powers are kept as powers, and they apply to temporary or mobile sites where the company works with other contractors. |
| lk-09f4cb19-8b34-4711-95a8-30fc9262e2cb.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Code arts. I.2-25 and I.2-26 read in full; the worker's measures, the rash-or-gross-fault exception limited to art. I.2-25 and the immediate notice match, and they apply to every employer and worker on a site. |
| lk-0b3eabc5-2d86-477b-baf5-c404c5b473dc.json | RESEARCH_REVIEWED | REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66 | Code art. I.4-69 read in full; both prohibitions match the text and apply to an employer assigning workers to safety or vigilance functions, as research only and not as a block. |
| lk-0c1dbdb5-055c-4cbf-a9bb-5cc809551616.json | RESEARCH_REVIEWED | REG-21d350fa-36ce-433c-9ee8-9e67afa27362 | Art. 2 of the Walloon technical regulation (French and Dutch) and arts. 8 and 14 of the decree of 30 April 2009 read; the registration file, the thirty-day and 120-day periods and the list of persons match, and it applies to a company only where it holds the right to use the road or watercourse for sites in Wallonia. |
| lk-1546a5c3-a206-439a-8fb8-4fda384a9db8.json | RESEARCH_REVIEWED | REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66 | Code arts. I.4-9 and I.4-10 read in full; the employer's information, request and date-setting duties match and apply to every employer with workers under health surveillance. |
| lk-1837e2dd-49a1-4c13-b28a-555ac25d9555.json | RESEARCH_REVIEWED | REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66 | Code art. I.4-11 read in full; examinations during working hours, paid time, travel costs, the nullity of a summons outside hours and the Minister's "kan" derogation match, and they bear on the company's time records. |
| lk-1e26acac-3b30-4ca8-a73c-cb650dca10af.json | RESEARCH_REVIEWED | REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740 | Welfare Act art. 6bis read in full; both duties on asbestos demolition or removal match and the King's powers are kept as powers, and they apply to a construction company that orders or carries out such work. |
| lk-1fc2cee0-c114-444d-9aed-bf836178dd1c.json | RESEARCH_REVIEWED | REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66 | Code arts. I.4-9 and I.4-37 read in full; the spontaneous consultation, the ten working days and the employer's yearly reminder match and apply to every employer and worker. |
| lk-20cffc52-5887-45ff-84c7-ec9fce35f550.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Welfare Act arts. 49, 50, 52 and 58 read in full; the 50-worker threshold, the union delegation's substitute role with its exception and the four-year elections match, and they apply to a company according to its headcount. |
| lk-20fdcc56-ce42-4057-807e-322f59266859.json | RESEARCH_REVIEWED | REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66 | Code arts. I.4-5 and I.4-7 read in full; the lists, their content and the yearly copy to the occupational physician match and apply to every employer with workers under health surveillance. Corrected first: added e11 (agents and loads per activity). |
| lk-26180a6f-3f31-484e-b4f5-a7f9f05fb71b.json | RESEARCH_REVIEWED | REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66 | Code art. I.4-4 read in full; the employer's notice to the occupational physician and the four-week incapacity rule match and apply to every employer. |
| lk-2bcdce7f-c32b-4774-95c6-97d4f4f6df28.json | RESEARCH_REVIEWED | REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66 | Code art. I.4-74 read in full with its amendment notes; the plan content, the 63 calendar days and six months and the reasoned report match and apply to an employer whose worker is in a reintegration path. Corrected first: added e11 to e13 (consultation, workstation adjustments, training). |
| lk-2ea41258-8fb8-4e69-b647-d80d6cc4888e.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Code art. I.2-11 read in full; the tasks of the hierarchical line and the signed reception document match and apply to the supervisors of every employer. Corrected first: added e8 and e9 (points 7 and 8). |
| lk-2f6e6e02-cf40-4c6f-8db2-2b7d4a361f63.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Code art. II.1-2 read in full; the groups A to D, the reduction to 200 for construction and the headcount method match, and they apply to a construction employer when it organises its prevention service. |
| lk-3000ca45-8060-4e8e-be2d-b10253976ad8.json | RESEARCH_REVIEWED | REG-21d350fa-36ce-433c-9ee8-9e67afa27362 | Art. 6 of the Walloon technical regulation (French and Dutch), its art. 8 and arts. 14 and 15 of the decree of 30 April 2009 read; the content of the minutes and the seven days match, and it concerns coordinated sites on Walloon roads, with the duty on the coordination applicant. |
| lk-32193c22-fd30-45be-a27c-93517e34b6f8.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Code arts. I.2-18 and I.2-21 read in full; the training programme, the occasions ("inzonderheid"), free training and training during working time match and apply to every employer. |
| lk-35dba91e-200a-4627-ae4d-00bff61477f4.json | RESEARCH_REVIEWED | REG-2c4bad74-a7af-4510-89b3-81d0c6065a48 | Welfare Act art. 31bis and the title note read, and arts. 124 to 131 of the saved Programme Act of 30 May 2026 checked: they do not amend art. 31bis, so the EUR 500,000 scope and the King's "kan" power stand in the saved text and apply to the company's sites. |
| lk-37e7596d-6d0d-4fb4-aac2-5022abbda39f.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Welfare Act art. 6 read in full; the workers' duties in points 1 to 7 and the King's "kan" power match and apply to every worker of the company. Corrected first: added e10 to e13 (points 1, 5 and 7). |
| lk-499530af-8ce4-4c11-af76-f9bfe7da3360.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Code art. I.3-43 and Welfare Act art. 13 read; the outside worker's access to the host's internal procedure matches and applies to field-service workers placed permanently at a host, with the exclusion of temporary or mobile sites marked as the researcher's reading. |
| lk-4b2344a6-d32a-4867-98a7-16c9261c50cc.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Code art. I.2-16 read in full; the information on risks, prevention measures and emergency procedures matches and applies to every employer. |
| lk-4d1a9f30-79d6-4feb-8cf8-9cf6b76d2538.json | RESEARCH_REVIEWED | REG-f8914123-76ae-408a-ad42-755998d8c635 | Code art. I.3-10 read in full; consultation during working hours, the exception by collective agreement or work rules, working time and travel costs match and bear on the company's time records. |
| lk-52226f8a-807d-4e0d-8d62-238bcc6bdc78.json | RESEARCH_REVIEWED | REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66 | Code arts. I.4-41 to I.4-43 read in full; the seven categories and the employer's duty of appropriate health surveillance match and apply to an employer with young workers, apprentices, students or agency workers. |
| lk-54fc6ccb-432f-4d37-99c2-a732d1907d5c.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Code art. I.2-7 read in full; the three levels, the order of prevention measures and the twelve subjects match and apply to every employer. |
| lk-55446441-3bc1-49aa-aea7-039f6601394a.json | RESEARCH_REVIEWED | REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd | Welfare Act arts. 32quinquiesdecies to 32septiesdecies read in full; professional secrecy, the limited copies of the opinion and the excluded access match, and they apply to an employer handling a psychosocial request and to what Flie must not hold. |
| lk-58bace81-94ed-48d3-acdc-9f162115f53b.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Welfare Act art. 7 read in full; cooperation, coordination and mutual information match, and paragraph 4 is recorded as the exception, so it applies to shared workplaces that are neither under chapter IV nor temporary or mobile sites. |
| lk-5e0cc674-6598-444e-849a-e37d8093a8d4.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Welfare Act arts. 8 to 11 and 13 read; the agreement is an option ("kan ... overeenkomen") and is read as one, and it applies to a company working as contractor in a host's establishment, not on temporary or mobile sites. |
| lk-6d62c761-8987-439a-b6eb-4a9cfdd507a2.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Welfare Act arts. 94bis, 94ter, 94octies and 94nonies and Code art. I.6-6 read; the immediate report, the immediate investigation, the ten-day report, the provisional report ("kan") and site cooperation match and apply to the victim's employer and the contractors on a site. |

### Left proposed

None.

### Rejected

None.

### Remarks

- `lk-0c1dbdb5` and `lk-3000ca45` (Walloon site coordination) bind the persons of art. 8 of the decree of 30 April 2009 and the coordination applicant. A construction company is such a person only where it itself holds the right to use the road or watercourse; otherwise the rules are context for its sites on Walloon roads. Use is limited, as both files already say.
- `lk-04d46482` binds the medical department and the occupational physician, not the employer; it gives no ground for Flie to keep health data.
- The files keep their standard limitation line that begins "Unreviewed research proposition"; it was not changed, because the review record is bound to the proposition hash and the line is shared by all propositions.

## Review decisions, list-060-01 (29 propositions)

The list covers the Welfare Act of 4 August 1996 (psychosocial risks, confidential person, reprisals, internal prevention service, construction-site regime), the Code on well-being at work (prevention plans, first aid, definitions, health surveillance, reintegration, health file, epidemic measures) and the Walloon technical regulation of 20 March 2015 on sites under, on or above roads. For each proposition every cited passage was read in the archive with the paragraphs around it, and the register entries were read. Every quote is an exact substring of its passage. Four files were corrected before the decision: the Walloon decree of 30 April 2009 is in the archive (walloon-road-works-decree-2009), so the limitation "not archived" in two Walloon propositions was replaced and the decider, the definition of the beneficiary and the decree's exemptions were added with quotes; one quote was added for the duty to give reasons (art. I.4-47); one title was made exact ("at least one" confidential person from the own staff). The global-guarantee proposition still carries the outdated "not archived" limitation; it was rejected and not edited.

| File | Decision | Register | Reason |
|---|---|---|---|
| lk-73e1b533-c34c-4485-aa7c-d700c24a3066.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Art. 32decies read in full; damages, ceiling and third-party exclusion match |
| lk-7d0b4ce8-11dc-4634-b29f-2ae203f8b02f.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Arts. I.5-2 to I.5-4 read; first-aid organisation matches |
| lk-7debb6c2-cde9-41be-a3a8-231bda61ec7d.json | RESEARCH_REVIEWED | REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66 | Art. I.4-12 is one sentence and is repeated faithfully |
| lk-7e35058a-3bf9-42a4-a924-d83ea9c36d4d.json | RESEARCH_REVIEWED | REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66 | Arts. I.4-71/2 and I.4-71/4 read; "kan" kept optional |
| lk-8260b0de-b775-43c4-bb62-bb3c10b0fddf.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Arts. I.5-1, I.5-9, I.5-10 read; presumption not read as a duty |
| lk-836508c8-f8e8-42be-8e75-9408f4a64cda.json | RESEARCH_REVIEWED | REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66 | Art. I.4-73 §§ 1-1/1 read; 8 weeks, twenty workers, six months match |
| lk-8d04a16f-8a5f-4763-b827-a74e3d375c0c.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Art. I.1-4 definitions match |
| lk-8f77ec1d-2ab6-4df8-ae40-3845aa2baa86.json | RESEARCH_REVIEWED | REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66 | Art. I.4-73 §§ 2-5 read; decisions A, B, C and 49 days match |
| lk-91b76a25-a7b3-4df1-a714-c5fc54c989d0.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Arts. I.3-13, I.3-17 to I.3-19 read; three plus three months match |
| lk-96b3ada5-e8b0-479f-86ae-3bf444e4c5e1.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Art. 32sexies and I.3-62 read; thresholds match; title made exact ("at least one" own staff) |
| lk-99800aae-214b-49a0-a41b-dca22df40ab8.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Arts. 7 § 4 and 13 say exactly this |
| lk-a4f22ad5-c7f6-420f-8b39-d91a5b6e0297.json | RESEARCH_REVIEWED | REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66 | Arts. I.4-83, 84, 88, 95 read; custody and access match |
| lk-a58aed83-7576-405c-b20f-2c0df588857d.json | RESEARCH_REVIEWED | REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66 | Art. I.4-82/1 read in full; all terms match |
| lk-a68dcbb8-3d01-401d-8cdb-e9088297ea4f.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Arts. I.2-9, I.2-10 read; deadline matches |
| lk-abe9260f-9ebf-4edb-a146-28a8d02c5460.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Art. 32/2 and I.3-9 read; duties and thirty days match |
| lk-ad39a87c-0b17-4b3e-ac57-3137e00f823a.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Art. 32quater read in full; measures and two-thirds route match |
| lk-bb53e316-73bf-4550-b803-712aa45005dd.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Arts. I.2-8, I.2-10 read; five-year plan matches |
| lk-d25ed986-3f29-4f31-ada0-393503b38526.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Art. I.3-4 read; "kan" and "moet" kept apart |
| lk-d44e6428-d6b7-4fca-acab-6d77cfe46e03.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Art. I.3-3 read; register, access and five years match |
| lk-d5be8197-d119-47c3-808e-26db50d52306.json | RESEARCH_REVIEWED | REG-21d350fa-36ce-433c-9ee8-9e67afa27362 | Art. 11 matches; decider and beneficiary added from the archived 2009 decree, outdated "not archived" limitation corrected |
| lk-d947128d-aa98-48b0-a707-7a8e5093c464.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Art. I.2-27 read in full; applies only during a declared emergency |
| lk-dcc783de-45f0-4912-a0c7-4474467ac7a8.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Arts. 33 and 42 read; "mag" kept as an option |
| lk-dfb19eb9-ba4a-42c9-9c81-237b8a10471d.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Art. 32terdecies read in full; conditions and exclusions match |
| lk-e5b75822-e7e5-4040-942f-1c93e5c5bc73.json | RESEARCH_REVIEWED | REG-21d350fa-36ce-433c-9ee8-9e67afa27362 | Arts. 13-15 match; beneficiary, purpose and the decree's exemptions (art. 29 §§ 2-3) added, limitation corrected |
| lk-e62edb64-2df1-4ce9-b953-29f7c59c1a02.json | RESEARCH_REVIEWED | REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66 | Art. I.4-68 read; "tracht" kept as an effort |
| lk-e6fb65d1-cea3-4e25-b85b-c5ceb66195aa.json | RESEARCH_REVIEWED | REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66 | Arts. I.4-25, I.4-26 read; prior and 12-month assessment match |
| lk-eef1b6a2-aa2a-42b0-817a-8fcd1d2f4895.json | RESEARCH_REVIEWED | REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66 | Arts. I.4-34, I.4-35 read; four weeks and tenth working day match |
| lk-f329de0c-158e-4dcb-a9f9-54d317772965.json | RESEARCH_REVIEWED | REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66 | Arts. I.4-45, 47-50, 54 read; quote added for the duty to give reasons |
| lk-fb36561a-db60-4f6e-a37c-6223d45f0275.json | REJECTED | REG-21d350fa-36ce-433c-9ee8-9e67afa27362 | Quoted correctly, but binds only cable and pipe managers (utilities); no use to a construction company |

### Left proposed

None.

### Rejected

- lk-fb36561a-db60-4f6e-a37c-6223d45f0275.json: the global annual guarantee (regulation arts. 14 §§ 2 to 4 and 15 § 2) is constituted only by cable and pipe managers, which the decree defines as those who manage cables or pipes under, on or above a road or watercourse (art. 1, 7°). It sets no duty and gives no data for a construction or field-service company. The text itself is quoted correctly.

## Review decisions, list-061-00 (31 propositions)

All 31 propositions rest on the Code on well-being at work of 28 April 2017 (saved Justel copy, Dutch): internal and external prevention services and their tariffs, prevention-adviser training, the Committee, approved laboratories, workplaces, electrical installations, fire prevention, explosive atmospheres, stores of flammable liquids, safety signs, work equipment and lifting equipment. For each one every cited passage was read in full with `scripts/legal-index.py`, plus the scope and definition articles that decide the reading (arts. II.1-2, II.3-20, II.7-1, III.1-1, III.2-1, III.2-2, III.5-1) and the register entry REG-1f24a830 (safety, qualifications and inspections). Two titles were corrected first so that they say the printed euro amounts are not shown to be the indexed ones. Reviewed by Fable against the saved texts; not legal advice.

| File | Decision | Register | Reason |
|---|---|---|---|
| lk-046c8194-62a1-49c9-9536-bca293a6d447.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Art. III.3-22 read in full; all three paragraphs match |
| lk-14d182b3-c92d-45ad-b839-e1b1bdba664a.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Arts. II.4-4 and II.4-8 match; informs the level I/II adviser a group A or B company needs |
| lk-17c8c7b6-4eaa-4b58-ba9d-22a681fbafee.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Art. II.3-57 matches; applies when a company changes external service |
| lk-1906088e-04a8-4773-b054-afee42c51fbc.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Arts. III.2-19 and III.2-20 match; installations in the employer's buildings and grounds |
| lk-1d075024-997d-4a1b-986f-230a3877436c.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Arts. III.1-22 and III.1-24 match; own premises only |
| lk-20b35d4b-5afa-453a-93b8-6a082b71c866.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Art. III.2-10 matches; relevant when working at a host employer's premises |
| lk-31ca63a6-e8ab-482f-accc-41cc76187e42.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Arts. II.3-2 and II.3-13 match; duty and options kept apart |
| lk-321ebc04-5d13-4bb0-95e7-fd783c0a4ffa.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Arts. IV.2-10 and IV.2-12 match, with IV.2-7 and IV.2-8 as context |
| lk-35414f01-3fa6-4b7e-bb67-710d2a7fde95.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Arts. III.5-6 to III.5-9, III.5-11, III.5-12, III.5-14 match |
| lk-36891c3e-f9f7-4650-8d9c-f6363331326d.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Arts. IV.4-1 to IV.4-4 match; lifting equipment is used on sites |
| lk-3809a75d-2e02-474e-baf9-ac8efc4d44db.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Art. II.7-30 matches; applies where a Committee exists |
| lk-3c89cc9a-931b-4e70-b92a-2d65bdb4a305.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Arts. III.5-63 and III.5-65 match |
| lk-44b7be03-a5a8-4183-abfb-8233d92cfc95.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Arts. III.1-60 and III.1-61 match; own premises only |
| lk-4b234454-a645-4b75-bb52-cb2f97ff4378.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Arts. II.7-23 and II.7-24 match; only where a Committee exists |
| lk-54f4b069-3d78-4469-9102-41972e11137d.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Art. II.7-14 matches |
| lk-596ddd81-42fc-413a-a5eb-8be6d5c9a4a0.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Art. III.1-6 matches; "kan afwijken" kept as an option with four cumulative conditions |
| lk-5a54ee82-ea3f-4abd-84bc-c5e91295acef.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Arts. III.6-10 and III.6-11 match |
| lk-5b322e64-ab1c-49d4-852b-2fef9979bff7.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Art. II.6-11 §§ 2-3 match; a right of the employer that orders measurements |
| lk-5be5cce9-0136-4efe-9ae3-a1db5987191c.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Arts. II.1-14 and II.1-21 match; construction is group B from 50 and group A above 200 workers (art. II.1-2) |
| lk-5bfefe47-5849-4406-8986-afacbe633b82.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Arts. III.3-16 to III.3-18 match; own premises |
| lk-5d3dfc66-4dbb-40d8-b1e9-8eb9b0ac4d03.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Arts. IV.2-2 and IV.2-5 match; work equipment generally |
| lk-5f85ef75-0685-47e7-834b-5df409fad554.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Arts. III.1-10, III.1-15, III.1-17 to III.1-19 match; own premises |
| lk-603e8340-177f-442b-be27-51f2ceecd152.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Art. II.1-16 matches; advice for § 1, agreement for § 2 |
| lk-67d634e5-f02a-42ef-8f7d-f57c5966b581.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Art. III.1-34 matches, values and conditions |
| lk-6dde8eeb-6caf-4846-8bd0-7d4082b60493.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Arts. III.5-1, III.5-2 and III.5-4 match |
| lk-70a7d98c-7287-4477-8de0-e80f93daef2c.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Arts. III.2-12, III.2-13 and III.2-7 match; the Minister's power kept as a power |
| lk-76632ddd-f1aa-4d74-a006-89ef979b1bc3.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Art. II.3-19 matches; title now says the amounts are those printed and indexation is not established |
| lk-7722d802-ac76-4f47-8747-9f9c96c3783b.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Arts. III.4-1, III.4-3, III.4-4, III.4-8 and III.4-9 match |
| lk-7ac6be35-8ce9-4b48-b55b-437c061d9a85.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Arts. II.4-24, II.4-25 and II.1-20 match; presumption kept as a presumption |
| lk-7d647220-d1c3-4233-95f3-c6326ee716e3.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Arts. III.1-44, III.1-47, III.1-50 to III.1-52 and III.1-55 match; own premises |
| lk-7dbfbcd3-2966-49e5-af8b-d33a761fe951.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Arts. II.3-16 § 2 and II.3-17 match; title now says EUR 150 is the printed amount and indexation is not established |

### Corrected before the decision

- lk-76632ddd-f1aa-4d74-a006-89ef979b1bc3.json: title now says the amounts (EUR 115, EUR 77.53) are those printed in the Code and that indexation under art. II.3-20 is not established.
- lk-7dbfbcd3-2966-49e5-af8b-d33a761fe951.json: title now says the same for the EUR 150 prevention unit.

### Left proposed

None.

### Rejected

None.

## Review decisions, list-061-01 (31 propositions)

The list covers 31 propositions of batch P1-061, all from the Code on well-being at work of 28 April 2017 (saved Justel Dutch consolidation): internal and external prevention services, their reports, tariffs and company visits (book II titles 1 to 3), inspection bodies (II.5), the Committee (II.7), workplaces, welfare facilities, fire prevention, flammable-liquid stores and signs (book III titles 1, 3, 5, 6) and work equipment, mobile equipment and lifting (book IV titles 2 to 4). Every cited passage was read in full with the passage tool, together with the context that could change the reading: art. I.1-3, 14° (meaning of Committee), art. III.1-1 and III.3-1 (scope, not construction sites), art. III.5-1, III.5-2 and III.5-15 (thresholds, "tank" means a fixed above-ground reservoir, chapter headings), arts. IV.2-1, IV.2-2 and IV.4-5 (employer as actor) and art. III.6-3. Today's second-opinion corrections were already in the files; no file content was changed. All 31 fit the register entry on safety, qualifications and inspections (REG-1f24a830). None is legal advice.

| File | Decision | Register | Reason |
|---|---|---|---|
| lk-81750199-9440-4454-aa0f-bb7e0f27a305.json | RESEARCH_REVIEWED | REG-1f24a830 | art. II.3-52 read in full; the two-month term, the group C or D condition and the four information items match, and it applies to a small employer's contract with its external prevention service. |
| lk-81dd7a7e-9c75-4f12-9dc1-6c2a786dcb44.json | RESEARCH_REVIEWED | REG-1f24a830 | arts. IV.3-1 to IV.3-6 with arts. IV.2-1 and IV.2-2 read; the equipment requirements and the roll-over exception match, and they apply to an employer providing mobile work equipment such as site machines. |
| lk-862b7494-d1c1-426b-b8e9-6d1e009601c4.json | RESEARCH_REVIEWED | REG-1f24a830 | art. II.1-6 § 1, 1° read with art. II.1-7; the yearly thorough examination and the workstation and accident investigations match, and they apply to every employer's internal or external prevention service. |
| lk-872f3f50-a38c-4d1e-b1c4-07e7112315c8.json | RESEARCH_REVIEWED | REG-1f24a830 | art. III.1-62 read in full; the room for pregnant and breastfeeding workers matches, and it applies to an employer's own premises (title 1 does not cover construction sites, art. III.1-1). |
| lk-8817f5f1-3bf9-4afc-a8e5-af47650dd90f.json | RESEARCH_REVIEWED | REG-1f24a830 | arts. II.5-11 to II.5-13 read; report content, the ten-day notice window and the employer's notice to the Committee match, and they apply to an employer that uses an approved inspection body for its equipment. |
| lk-8b7ab4e9-6026-4c3b-b00a-89cae43fe26b.json | RESEARCH_REVIEWED | REG-1f24a830 | art. II.1-19 read with the definition of Committee in art. I.1-3, 14°; prior agreement, the inspector's advice and the thirty-day term match, and they apply to any employer designating a prevention adviser. |
| lk-8cc57292-fc76-4d9d-89c9-bf9725ac3c0d.json | RESEARCH_REVIEWED | REG-1f24a830 | art. II.3-16 read in full; the listed services, the five working days and the five-hour maximum match, and they apply to a group C or D employer without a level I or II adviser, as most small construction companies are. |
| lk-98823eaa-8a16-4a32-ab63-7aeb727cb343.json | RESEARCH_REVIEWED | REG-1f24a830 | art. III.1-64 read in full; drinking-water points on the occupational physician's proposal and the hand-washing rule match, and they apply to an employer's own premises with dirty or contaminating work. |
| lk-9d4abe70-4882-4256-a92b-eba32128e394.json | RESEARCH_REVIEWED | REG-1f24a830 | art. II.1-7 read in full; the identification document, its seven items and the three ways to keep it available match, and it applies to every employer. |
| lk-a3fea9c4-80e8-4fce-a244-a4f677898e3e.json | RESEARCH_REVIEWED | REG-1f24a830 | art. IV.3-7 read in full; trained drivers, traffic rules, pedestrians, riding places and engine air match, and they apply to an employer whose workers drive self-propelled equipment on sites or in a yard. |
| lk-a582d665-b5b3-4976-a42b-904aeed1969d.json | RESEARCH_REVIEWED | REG-1f24a830 | art. II.1-6 § 1, 2° and 4° and § 2 read; the monthly, quarterly and annual reports, the accident record sheet and the models on the FPS Employment website match, and they apply to every employer's prevention service. |
| lk-a87bf594-dc55-44ee-8876-055a5c47f4cc.json | RESEARCH_REVIEWED | REG-1f24a830 | arts. III.3-11 and III.3-12 read with art. III.3-1; the rules on evacuation routes and emergency doors and the conditional derogation match, and they apply to an employer's own buildings, not to construction sites. |
| lk-ad87d47b-3da1-4b1e-8984-fe636914d65f.json | RESEARCH_REVIEWED | REG-1f24a830 | arts. II.3-54 and II.3-55 read; the 12 and 6 month terms, the typical-workplace rule for sites and the content for group C or D employers match, and they apply to an employer with temporary sites. |
| lk-ade359ed-65c9-4da8-87b9-eb2e347b81bc.json | RESEARCH_REVIEWED | REG-1f24a830 | arts. III.1-39, III.1-40 and III.1-46 read; the annex rule, its two exceptions, the home-facilities conditions and shared facilities match, and they apply to an employer's own premises. |
| lk-b19a4df1-f63d-472e-9110-060c55cfdaa8.json | RESEARCH_REVIEWED | REG-1f24a830 | arts. II.3-15 and II.3-20 read; all ten base amounts, the 30 November count, the Dimona-year and one-twelfth rules and the index link match, and they apply to every employer with an external-service contract. The amounts are unindexed. |
| lk-b2553af0-3f68-4794-866f-93dfe1c73d4d.json | RESEARCH_REVIEWED | REG-1f24a830 | arts. III.1-1 and III.3-1 read; the scope and the five exclusions, including temporary or mobile construction sites, match, and the scope rule decides which workplace rules reach a construction company's premises and not its sites. |
| lk-b5e371b4-944e-453b-8986-4cae6357c867.json | RESEARCH_REVIEWED | REG-1f24a830 | arts. III.1-32 and III.1-33 read; the risk analysis, the presumption for the two standards, the annex fallback and the 10% safety lighting match, and they apply to an employer's own workplaces. |
| lk-be3fd17c-71a6-41b0-88d0-1b09fa6f2c31.json | RESEARCH_REVIEWED | REG-1f24a830 | art. II.1-13 read in full; multidisciplinarity, the five competences, the Committee's prior advice and the one-person ban match, and they apply to every employer's internal service. |
| lk-c0bb03ff-abac-488a-af0a-1bb9cc094fdd.json | RESEARCH_REVIEWED | REG-1f24a830 | arts. III.5-1, III.5-13, III.5-47, III.5-57 and III.5-62 read; the fire and smoking ban, the signs, the spill rule and the quantity thresholds match, and they apply to an employer storing fuel or other flammable liquids above those thresholds. |
| lk-c1c082dd-057d-4e74-8c2b-4fd6668a8290.json | RESEARCH_REVIEWED | REG-1f24a830 | arts. III.5-58 and III.5-59 read with art. III.5-1; the written authorisation, the entry measures and the repair measures match, and they apply to an employer whose workers enter or repair such tanks. |
| lk-c693de58-596b-4922-aa40-268d7b0cbaf1.json | RESEARCH_REVIEWED | REG-1f24a830 | arts. III.6-1, III.6-6 and III.6-7 read; the permanent and occasional signs, the effectiveness duty and the two exclusions match, and they apply to an employer's workplaces, with no exclusion of construction sites in the text read. |
| lk-c6e74e41-1743-4e19-9fd1-32a3abd85059.json | RESEARCH_REVIEWED | REG-1f24a830 | arts. III.3-27 and III.3-28 read; the prior permission, the content of the document and the three signatures match, and they apply when a company works as contractor in a host employer's establishment or hosts contractors itself. |
| lk-d5c8df29-9f47-4fa2-b8a2-80bd7153d527.json | RESEARCH_REVIEWED | REG-1f24a830 | arts. II.2-1, II.2-2, II.2-3 and II.2-10 read; the added-value condition, the large and small criteria and the application route match, and the option is open to any employer in a group of employers. Read as an option, not a duty. |
| lk-d98c21bf-4dad-4f4e-a0df-5a19e9e68f49.json | RESEARCH_REVIEWED | REG-1f24a830 | arts. IV.4-5 to IV.4-9 read; lifting of persons, suspended loads, stability and lifting accessories match with their exceptions, and they apply to an employer whose workers use cranes or other lifting equipment. |
| lk-def01fda-50d5-4f5b-a464-679b5a9b819b.json | RESEARCH_REVIEWED | REG-1f24a830 | arts. II.7-3 and II.7-27 read with art. II.7-1; the eight subjects of prior advice and the timing match, and they apply to every employer, through the union delegation or the workers where there is no Committee. |
| lk-e91e482f-325a-43d5-91c4-1da287dbf718.json | RESEARCH_REVIEWED | REG-1f24a830 | arts. III.1-58 and III.1-59 read; the separate refectory, the two exceptions and the hand-washing and clothing rule match, and they apply to an employer's own premises. |
| lk-f1119b6b-4a30-4a2b-8e88-6d476484df42.json | RESEARCH_REVIEWED | REG-1f24a830 | arts. III.1-56 and III.1-57 read; separate toilets, free access and the 15, 25 and four-per-washbasin figures match, and they apply to an employer's own premises, not to construction sites. |
| lk-f3e612b9-b0c5-49b1-858e-e7d5949f7853.json | RESEARCH_REVIEWED | REG-1f24a830 | art. II.7-1 read with art. I.1-3, 14°; the cascade from Committee to union delegation to the workers and the limit for chapters IV and V match, and it applies to small employers without a Committee. |
| lk-f6653f1d-29de-428d-b31f-56057c575e06.json | RESEARCH_REVIEWED | REG-1f24a830 | art. IV.2-14 read in full; checks after installation and each new assembly, periodic and special checks, written results and the physical proof for equipment used outside the undertaking match, and they apply to an employer's equipment used on sites. |
| lk-f80c5fb1-8cee-4461-be64-869526d3313d.json | RESEARCH_REVIEWED | REG-1f24a830 | arts. III.5-1, III.5-2, III.5-15, III.5-16, III.5-20, III.5-21, III.5-24, III.5-25, III.5-40 and III.5-66 read; the tank requirements, the bund and its exception and the transitional rules match, and they apply to an employer with a fixed fuel tank above the title 5 thresholds. |
| lk-f89020c7-0ca1-42de-965b-4dc183b8b4a2.json | RESEARCH_REVIEWED | REG-1f24a830 | art. III.3-9 read with art. III.3-1; the five risk sources and six special measures match, and they apply to an employer's own workplaces where flammable substances are used. |

## Left proposed

None.

## Rejected

None.

## Notes

- lk-d5c8df29 (common internal prevention service) is of low use to a single company but is an option open to any employer in a group, read as "may", so it was reviewed and not rejected.
- The amounts in lk-b19a4df1 are the unindexed base amounts of art. II.3-15; the review does not confirm the amounts payable today.
- Book III titles 1 and 3 propositions concern a company's own premises, not its construction sites (art. III.1-1); each says so.
- `python3 scripts/legal-review.py check` exited 0.

## Review decisions, list-062-00 (36 propositions)

The list holds 36 propositions from the Codex on well-being at work (source `wellbeing-at-work-code-2017`, consolidated Dutch text): scaffolds and lifting of persons (book IV), noise, vibration, hyperbaric work, ionising and optical radiation and electromagnetic fields (book V), chemical agents, carcinogens and asbestos (book VI), biological agents and vaccinations (book VII), ergonomics (book VIII) and collective protective equipment (book IX). For each one Fable read the JSON, all 62 cited passages in full, the neighbouring articles that set scope or exceptions (arts. I.4-1, IV.5-14, V.5-1 to V.5-4, VI.1-14, VI.3-27, VI.3-54, VI.3-56, VII.1-10, VII.1-18, VII.1-57, VII.1-58 and VII.1-69), the second-opinion rows in `p1-061-065-review.md` and the register entries named in `regulatoryIds`. Every quote is an exact substring of its passage. Two files were corrected before the decision: `lk-2928359a` now names the scope of the list (group 3 or 4 agents, art. VII.1-10, new quote e6) and `lk-4c6205c1` now holds condition c) of art. V.7-35 (new quote e6). 34 are RESEARCH_REVIEWED, 2 are REJECTED and none stays PROPOSED. `python3 scripts/legal-review.py check` exited 0. Reviewed by Fable against the saved texts; not legal advice.

| File | Decision | Register | Reason |
|---|---|---|---|
| lk-0048ee3a-e913-4bc0-8b63-905b3aff4370.json | RESEARCH_REVIEWED | REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66 | Art. VII.1-70 read with VII.1-69; applies only where the tuberculosis rules cover the company |
| lk-01cf4b2d-a259-4075-b9c4-f04be5839b7c.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Arts. IX.1-19 and IX.1-20 read in full; every claim quoted |
| lk-024a0c6e-c1b1-40a7-8ee8-b4d2b1b50048.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Arts. V.7-10, V.7-19, V.7-20 read; exception stated |
| lk-034c640c-bef9-4e25-9bad-abce8ba6ad13.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Art. VII.1-35 read with VII.1-18 (unintended exposure) |
| lk-0daa8481-855d-4867-9969-d36a7ff18f1a.json | RESEARCH_REVIEWED | REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8 | Art. VI.1-12 read in full; eight points match |
| lk-0dbc7783-02c6-4846-bfad-b80cf9c92f29.json | RESEARCH_REVIEWED | REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740 | Arts. VI.3-55 and VI.3-60 read; conditions and figures match |
| lk-13632503-244f-46d4-846c-91f7e6b62084.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Art. V.7-3 read; definitions match |
| lk-1bd810b9-2e18-4806-bb5e-09238ad94274.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Art. IV.5-15 read with IV.5-14 |
| lk-1d8c296b-7d98-4806-acca-83585eed0e1b.json | RESEARCH_REVIEWED | REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66 | Arts. VI.1-37, VI.1-42 and VI.1-14 read; exceptions stated |
| lk-25b1f61b-ba16-4536-b91b-5ceda4f5617b.json | REJECTED | REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66 | Correct quote, but a clinical duty of the vaccinating doctor; nothing for the company to do or record |
| lk-25d1425c-41a5-43fd-b946-44c12c8365d3.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Art. VIII.4-1 read in full; times match |
| lk-2928359a-caf4-4c31-990c-69e26a6c9ffa.json | RESEARCH_REVIEWED | REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd | Arts. VII.1-10 and VII.1-11 read; corrected to name the group 3 or 4 scope of the list |
| lk-2a704c3b-0d78-40fc-9f32-07b77f6a7a8b.json | RESEARCH_REVIEWED | REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8 | Arts. VI.1-25 and VI.1-14 read; exception stated |
| lk-2b7f8030-1a24-4ec8-80c8-235c5d017c7c.json | REJECTED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Correct quote, but binds operators of isolation units, laboratories and bioprocesses, not Flie's audience |
| lk-2c409d65-3142-4f92-b187-385ab3dc5d0c.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Arts. VIII.2-1, VIII.2-4 and VIII.2-5 read; conditions stated |
| lk-2d28cf46-7c9e-4821-ab78-ac0369e68679.json | RESEARCH_REVIEWED | REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740 | Arts. VI.3-13 and VI.3-14 read; prohibitions and exceptions match |
| lk-3148539b-3dbb-4a6f-b2f1-e85cfd68ba1d.json | RESEARCH_REVIEWED | REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66 | Arts. V.5-12 and V.5-22 read; applies to a contractor as outside company |
| lk-33c500d5-3cbd-44f2-9fb3-60d02d7466e7.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Arts. V.2-7, V.2-11, V.2-12 and V.2-21 read in full |
| lk-3541f087-b0df-4427-9c9e-23ee344c0a9c.json | RESEARCH_REVIEWED | REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740 | Art. VI.3-38 §§ 1-2 read; measures match |
| lk-360bef21-eb84-495e-b2e5-418eebb527c7.json | RESEARCH_REVIEWED | REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66 | Arts. VI.2-14 and VI.2-15 read; forty years matches |
| lk-38bf1383-40fd-48d2-89ca-ca93822eb336.json | RESEARCH_REVIEWED | REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8 | Arts. VI.1-57 and VI.1-58 read in full |
| lk-3aa330b5-4d8e-4113-8e71-8002a6cde90a.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Arts. V.6-9 and V.6-10 read in full |
| lk-3e19e1cd-1998-49cd-b88e-35180c95f2a8.json | RESEARCH_REVIEWED | REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8 | Arts. VI.1-23 and VI.1-14 read; exception stated |
| lk-41a89bfb-b8d4-44e9-aaa6-38c0ddaa8ad1.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Art. IV.4-21 read; ARAB art. 453 not archived and not claimed |
| lk-41f337d8-cbb9-4286-92f1-7dcf31a648d3.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Arts. IV.4-19 and IV.4-20 read; figures match |
| lk-42219bf6-cf67-457f-bebb-eeda2761fd3c.json | RESEARCH_REVIEWED | REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66 | Art. VIII.1-6 read with I.4-1 |
| lk-4430b8ac-d39c-4b97-ba5a-d560736d9621.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Arts. VIII.3-2 and VIII.3-3 read in full |
| lk-46822d0a-2ab2-4f5b-b3a1-aa2969a6a7cb.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Arts. V.4-1 and V.4-2 read; applies only to diving or caisson work |
| lk-477899bb-41b7-42ab-90cd-a0314aaf5194.json | RESEARCH_REVIEWED | REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66 | Art. V.3-18 read; exception stated |
| lk-487c535e-9dba-4308-a985-84e8373f5404.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Art. IV.5-11 read in full; six paragraphs match |
| lk-49fedd88-d46a-4c97-9070-6dd2eae2d758.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Arts. V.4-27 and V.4-29 read; applies only to caisson work |
| lk-4a4f12aa-154b-4ac5-ad46-d40888b7f627.json | RESEARCH_REVIEWED | REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740 | Art. VI.3-2 read; values and dates match |
| lk-4c139294-bcb4-41e8-b824-af79b9646f77.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Art. IV.4-18 read in full |
| lk-4c6205c1-bdc3-464b-b49f-d11038bdad71.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Arts. V.7-35 and V.7-36 read; corrected to add the MRI condition c) |
| lk-4d1422fa-92ac-416a-a0fb-445c7785f71a.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Arts. V.4-33 to V.4-35 read; applies only to caisson work |
| lk-508790c3-7860-4377-9722-3f9153c89885.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Art. V.3-10 read in full |

### Left proposed

None.

### Rejected

- lk-25b1f61b-ba16-4536-b91b-5ceda4f5617b.json: Correct quote, but a clinical duty of the vaccinating doctor; nothing for the company to do or record.
- lk-2b7f8030-1a24-4ec8-80c8-235c5d017c7c.json: Correct quote, but binds operators of isolation units, laboratories and bioprocesses, not Flie's audience.

## Review decisions, list-062-01 (36 propositions)

All 36 propositions come from the Codex on well-being at work (batch P1-062): asbestos (work measures, measuring, limit value, register, notice, training, sealed zone, recognition of removal companies), chemical agents, biological agents and vaccination, thermal environment, electromagnetic fields, hyperbaric and diving work, scaffolds, rope access, lifting, manual handling, ergonomics, and collective and personal protective equipment. For each one I read the JSON, every cited article in the saved consolidated Codex with the neighbouring provisions, the amending royal decrees of 12 May 2024 and 19 December 2025 and the FPS news item where cited, and the register entries. Every quote is in its passage, the claims match the text, guidance is marked as guidance and powers ("kan") are read as powers. No file content was changed. `python3 scripts/legal-review.py check` exits 0.

| File | Decision | Register | Reason |
|---|---|---|---|
| lk-52fbd6c4-4e8b-46e8-baa5-1823df4ce219.json | RESEARCH_REVIEWED | REG-c4e859dd | Art. VI.3-38 of the Codex was read in full and § 3 says each listed asbestos measure, the risk-analysis exception and the yearly fit tests; it applies to an employer whose workers are exposed to asbestos on site. |
| lk-53666ff2-4454-418c-b35d-6b8daaec7ab3.json | RESEARCH_REVIEWED | REG-ebc416c7 | The definitions list of art. VI.1-5 of the Codex was read and matches; it sets which products on a site count as hazardous chemical agents for the employer. |
| lk-5acec25c-a2d7-477d-8250-22e5d80bdad7.json | RESEARCH_REVIEWED | REG-1f24a830 | Art. V.1-1 § 1 of the Codex was read with the rest of the article and art. V.1-2 and lists the eight factors and the workload classes as stated; it applies to every employer, outdoor sites included. |
| lk-5ba42313-c882-45d9-a30d-e08919326b9a.json | RESEARCH_REVIEWED | REG-ebc416c7 | Arts. VI.1-44 and VI.1-45 of the Codex were read in full and give the ban on exceeding the limit values, the reference periods and the excursion rule as stated; it applies to an employer whose workers are exposed to chemical agents. |
| lk-5c2742c9-023d-49e8-8a2d-9e0c0ff8f2ac.json | RESEARCH_REVIEWED | REG-8e0f99f0 | Arts. VII.1-64, VII.1-67 and VII.1-68 of the Codex were read and give the injection scheme, the ten-year booster and the five-year wound rule as stated; it concerns workers on work with compulsory tetanus vaccination, and which work that is stays outside this proposition, as its limitation says. |
| lk-5d2a7de2-353a-4a53-b958-30d862565525.json | RESEARCH_REVIEWED | REG-1f24a830 | Arts. V.7-26 and V.7-31 of the Codex were read and say the limit-value rule, its exceptions and the health surveillance as stated; it applies to an employer whose workers are exposed to electromagnetic fields. |
| lk-5ee40a18-b906-48e5-ae22-affa9fece317.json | RESEARCH_REVIEWED | REG-1f24a830 | Arts. IX.2-1, IX.2-5 and IX.2-7 of the Codex were read and give the six exclusions, the conditions of use and the Committee's advice as stated; it applies to every employer that provides personal protective equipment. |
| lk-6104b7d5-e4ae-478f-86ba-a512a30f77f5.json | RESEARCH_REVIEWED | REG-1f24a830 | Art. V.4-24 of the Codex was read in full and requires both certificates as stated; it applies only to a company that has diving work done, which is rare but possible for underwater construction work. |
| lk-632bb23c-4f0c-40b1-a856-c496d55331f0.json | RESEARCH_REVIEWED | REG-1f24a830 | Arts. VIII.3-4, VIII.3-7 and VIII.3-10 of the Codex were read and say the measures, the training and the periodic health assessment as stated; manual handling of loads is ordinary site work. |
| lk-6653bf57-a61a-4e45-91c0-883f34afbb0a.json | RESEARCH_REVIEWED | REG-1f24a830 | Arts. IV.5-16 and IV.5-17 of the Codex were read in full and give the ban and its two exceptions word for word; it applies to an employer organising work at height. |
| lk-67d20084-e77e-4590-9442-6ec67e07b591.json | RESEARCH_REVIEWED | REG-1f24a830 | Art. IV.5-19 of the Codex was read in full and gives the three cases with their counter-conditions as stated; it applies to an employer whose workers use rope access. |
| lk-6afcd544-60ba-4302-90b2-77d469514e3b.json | RESEARCH_REVIEWED | REG-1f24a830 | Arts. VII.1-36, VII.1-39 and VII.1-40 of the Codex were read in full and say the training, the written instructions and the two notices as stated; it applies where workers can be exposed to biological agents, which the employer's risk analysis decides. |
| lk-706395b9-04f5-4b35-b086-de633fda7063.json | RESEARCH_REVIEWED | REG-1f24a830 | Art. VI.3-68 of the Codex was read in full and gives the subjects, the evaluation, the 32 and 8 hours, the yearly 8-hour refresher and the practical half as stated; it applies to workers and site managers doing asbestos demolition or removal. |
| lk-768bfc66-71fa-4dc0-99ca-a6b2b6c6bef8.json | RESEARCH_REVIEWED | REG-1f24a830 | Art. VIII.1-1 of the Codex was read in full and says the ergonomics duty, the risk factors and the review at least once a year as stated; it applies to every employer. |
| lk-7a0120b1-8f6e-4074-b47e-bd9829917a5f.json | RESEARCH_REVIEWED | REG-1f24a830 | Art. V.1-3 of the Codex was read with arts. V.1-1 and V.1-2 and gives the cold and WBGT action values as stated, as action values and not as a ban on work; it applies to every employer, outdoor sites included. |
| lk-7ad136b6-121c-47f0-b4af-8f47782e0f1e.json | RESEARCH_REVIEWED | REG-1f24a830 | Arts. IV.5-8 and IV.5-10 of the Codex were read in full and say the calculation note, the instruction note and their handover to the user employer as stated; it applies to a company that erects or uses scaffolds. |
| lk-7d6c8fe9-ad65-469b-b760-423c6e96039b.json | RESEARCH_REVIEWED | REG-c4e859dd | Arts. VI.3-19 and VI.3-25 of the Codex were read in their current and future versions and give the standard, the 4 hours, the 1,000 fibres per m3 and the derogation up to 20 December 2027 as stated; it applies to an employer that has airborne asbestos measured. |
| lk-84a845ab-0bb4-4cf9-b7cc-9412954faf70.json | RESEARCH_REVIEWED | REG-ebc416c7 | Arts. VI.1-32 to VI.1-34 of the Codex were read and state the three bans word for word; they bind every employer, though only the ban on carbon disulphide in glue is likely to matter on a site. |
| lk-87beb1df-83aa-4dc1-ab8b-8edf4a5fd535.json | RESEARCH_REVIEWED | REG-c4e859dd | Art. VI.3-30 of the Codex was read with art. VI.3-29 and gives the forty years, the place of keeping and the three months' warning as stated; it concerns the register of an employer's workers exposed to asbestos. |
| lk-87cfa06f-4b83-4b23-93ee-2f7f4147b0a5.json | RESEARCH_REVIEWED | REG-1f24a830 | Arts. VII.1-15 and VII.1-18 of the Codex were read in full and say the containment duty, the rule for unintended exposure and the indicative list as stated; whether site work falls under it depends on the employer's risk analysis, as the limitation says. |
| lk-8a537846-2de2-405e-b8fb-34dde67a5687.json | RESEARCH_REVIEWED | REG-1f24a830 | Arts. VII.1-4 and VII.1-7 of the Codex were read in full and say what the risk analysis determines and when it is repeated as stated; it applies to an employer whose workers can be exposed to biological agents. |
| lk-8b8bc9ce-b8a8-48f9-ae12-21b2b6e63efc.json | RESEARCH_REVIEWED | REG-1f24a830 | Art. IV.5-13 of the Codex was read in full and says the three duties of the user employer and the rule on altering the scaffold as stated; it applies to a company whose workers use a scaffold. |
| lk-8f90fa8b-745e-47a8-a8ee-78694e0360b7.json | RESEARCH_REVIEWED | REG-c4e859dd | Art. VI.3-39 of the Codex was read in full and says the stop of work, the advice, the ban on resuming and the new measurement as stated; it applies to an employer whose workers are exposed to asbestos. |
| lk-933e74e0-8b43-485b-a879-9b69ce4d5f39.json | RESEARCH_REVIEWED | REG-1f24a830 | Arts. V.4-18 and V.4-19 of the Codex were read in full and give the 12 hours, the 48 hours and the 1,200 hPa as stated; it applies only to a company with work under overpressure, such as caisson or diving work. |
| lk-934b4772-f81f-496c-a2c5-25036f1733ab.json | RESEARCH_REVIEWED | REG-1f24a830 | Arts. IX.1-2, IX.1-3, IX.1-6, IX.1-7 and IX.1-9 of the Codex were read in full and say the requirements for collective protective equipment as stated; it applies to every employer that provides such equipment on site. |
| lk-9517b58e-8d7f-4e36-9dbe-9b581faaeb9f.json | RESEARCH_REVIEWED | REG-1f24a830 | Arts. V.4-3 and V.4-5 of the Codex were read in full and say the risk analysis and the four measures as stated; it applies only to a company with work in a hyperbaric environment. |
| lk-9600e4d0-c017-47b9-bc73-85f56f15b096.json | RESEARCH_REVIEWED | REG-c4e859dd | Arts. VI.4-12, VI.4-13 and VI.4-15 of the Codex were read in full and give the scope, the two and five years, the six months and the inspector's power to set a deadline as stated; it applies to a recognised asbestos removal company and to a company that engages one. |
| lk-9712fb75-c4c4-4342-86ac-2ef2135376a4.json | RESEARCH_REVIEWED | REG-c4e859dd | Art. VI.3-27 and art. VI.4-4, 12° of the Codex, arts. 17 and 64 of the royal decree of 19 December 2025 and the FPS news item were read; the article says the notices and the fifteen calendar days as stated and the news item is marked as guidance. It applies to an employer whose workers are exposed to asbestos. |
| lk-98ff9800-02e2-4e61-ae1c-6a61e5e408bd.json | RESEARCH_REVIEWED | REG-ebc416c7 | Arts. VI.1-6 and VI.1-7 of the Codex were read in full and say the check, the factors, the supplier information and the written risk analysis as stated; it applies to an employer with hazardous products on site. |
| lk-9b78df9f-d95e-4981-b399-aa71ee17fcc7.json | RESEARCH_REVIEWED | REG-8e0f99f0 | Arts. VII.1-49 and VII.1-51 of the Codex were read in full and say the health file, the thirty years and the offer of vaccination as stated; it concerns workers under health surveillance for biological agents. |
| lk-9cfb02f4-ad6a-4fe3-9c33-6e2de2a99392.json | RESEARCH_REVIEWED | REG-c4e859dd | Art. VI.3-61 of the Codex was read in full with the headings of sections 3 and 4 and says the sealed zone, the approved other method and the work plan entries as stated; it applies to an employer doing asbestos demolition or removal. |
| lk-9db82bad-aa33-483d-8429-5f8ce5d09115.json | RESEARCH_REVIEWED | REG-ebc416c7 | Arts. VI.1-46 to VI.1-49, VI.1-52 and VI.1-53 of the Codex were read in full and say the breathing zone, the assessment, the measures on exceedance and the control measurements as stated; it applies to an employer where airborne chemical agents cannot be excluded. |
| lk-9defba0b-5db0-40a4-b834-0633209690c4.json | RESEARCH_REVIEWED | REG-ebc416c7 | Art. VI.1-28 of the Codex was read in full and says the marking duty, the 500-litre tank rule and the laboratory glassware rule as stated; it applies to an employer using hazardous products in unlabelled containers or pipes. |
| lk-9f7af976-41e0-4eb4-ab1f-06b866938182.json | RESEARCH_REVIEWED | REG-8e0f99f0 | Arts. VII.1-57 and VII.1-58 of the Codex and the header and amending article of the royal decree of 12 May 2024 were read and say the forms, the worker's own doctor, the cost and the unpaid time as stated; it applies to an employer whose workers must be vaccinated. |
| lk-9f8746e8-4789-4ec9-bbe0-9f4e1cc83da7.json | RESEARCH_REVIEWED | REG-1f24a830 | Arts. IV.4-15 to IV.4-17 of the Codex were read in full and say the planning, supervision, power-failure, suspended-load and weather rules as stated; it applies to a company using cranes or other lifting equipment on site. |
| lk-a77c5244-0880-4e46-9f1f-5a1721a8707d.json | RESEARCH_REVIEWED | REG-c4e859dd | Arts. VI.4-2, VI.4-4 and VI.4-5 of the Codex were read in full and give the recognition duty, the twelve conditions and the application as stated; it applies to a company doing asbestos removal and to a company that engages one. |

**Left proposed:** none.

**Rejected:** none.

Notes: lk-84a845ab (three chemical bans), lk-6104b7d5, lk-933e74e0 and lk-9517b58e (diving and hyperbaric work) are accurate but matter to few companies; they were reviewed, not rejected, because they bind any employer doing that work. In lk-9cfb02f4 and lk-a77c5244 a few items appear only in the title without their own quote (the approval attached to the work plan; the EEA seat, technical competence and knowledge of the law); they are in the cited passages and say what the title says, so the files were left unchanged.

## Review decisions, list-062-02 (34 propositions)

All 34 propositions rest on the Codex on well-being at work (saved Justel copy, `wellbeing-at-work-code-2017`): asbestos (inventory, outside contractors, repair and removal work plans, simple operations), chemical and carcinogenic agents, work at height, ladders, rope access, lifting, heat and cold, PPE and collective protection, and health surveillance for noise, optical radiation, hyperbaric work, ionising radiation and biological agents. For each one I read every cited passage in full, the neighbouring articles and chapter headings where they set the scope (arts. IV.5-16 and IV.5-17, V.1-10, V.2-22 to V.2-24, V.5-1, V.5-3, V.5-20, V.5-21, VI.3-41, VII.1-1, VII.1-77), and the register entries REG-1f24a830, REG-c4e859dd, REG-8e0f99f0, REG-600e2dda and REG-f8914123. All 34 are recorded RESEARCH_REVIEWED. Two were corrected first: lk-d9b41498 did not say that arts. VI.3-42 and VI.3-43 stand in chapter IX, which only covers repair or maintenance where the limit value may be exceeded despite preventive technical measures (art. VI.3-41; title, actor, a condition, a limitation and quotes e18 and e19 added); lk-bf3fd75c's title now says that point 2° of art. VI.2-4 words the closed-system step for carcinogenic or mutagenic agents only. Asbestos propositions go to REG-c4e859dd, health surveillance to REG-8e0f99f0, the rest to REG-1f24a830. Reviewed by Fable against the saved texts; not legal advice.

| File | Decision | Register | Reason |
|---|---|---|---|
| lk-a9bbe44e-d9d7-48ce-a6d8-243ad6e1b0b1.json | RESEARCH_REVIEWED | REG-c4e859dd | Arts. VI.4-20 and VI.4-21 read in full; all conditions quoted; applies to a contractor doing simple asbestos operations |
| lk-a9c68ca8-c641-49b3-bb71-e86c80a19e24.json | RESEARCH_REVIEWED | REG-1f24a830 | Art. VI.1-35 read; prohibition, 1% and wet-process exception quoted; blasting is site work |
| lk-ad345cba-c673-4882-a729-e21f08709886.json | RESEARCH_REVIEWED | REG-1f24a830 | Art. IV.5-5 read; each duty and the handhold exception quoted |
| lk-ae936683-78b8-4b5f-9a58-4729420024fc.json | RESEARCH_REVIEWED | REG-1f24a830 | Art. IV.5-18 read with IV.5-16 and IV.5-17; conditions match |
| lk-afcbd4dc-06b4-4cf3-a924-d6c32bd0f831.json | RESEARCH_REVIEWED | REG-1f24a830 | Art. VI.2-12 read; training, note, labelling, register and forty years quoted |
| lk-b0a19a5b-6719-41b3-b75b-d5001c1e8b41.json | RESEARCH_REVIEWED | REG-1f24a830 | Arts. VI.1-29 to VI.1-31 read; prohibition for every employer, derogation kept as a power |
| lk-b0ce9f4b-91f3-4475-ab4e-80e7995f0530.json | RESEARCH_REVIEWED | REG-1f24a830 | Art. V.1-11 read with V.1-10 and the heading; measures and 48 hours quoted |
| lk-b1e2f73c-bf40-49cb-9de7-2a245d3f32a8.json | RESEARCH_REVIEWED | REG-8e0f99f0 | Arts. V.6-17 and V.6-21 read; all steps quoted; welding is covered |
| lk-b65ea80e-614c-4c88-9859-ec873451ccfe.json | RESEARCH_REVIEWED | REG-1f24a830 | Arts. IX.2-8 to IX.2-10 and IX.2-12 read; requirements, assessment and order form quoted |
| lk-b7e3058b-3354-4adf-a4d1-989edc86ea58.json | RESEARCH_REVIEWED | REG-1f24a830 | Art. VI.1-20 read; order of measures and equipment conditions quoted |
| lk-b82c4880-2a09-40c3-be85-8159ba4e0e85.json | RESEARCH_REVIEWED | REG-c4e859dd | Arts. VI.3-4 and VI.3-5 read; inventory, updates and extension before works quoted |
| lk-bf3fd75c-3772-4f8b-af68-53882a81127f.json | RESEARCH_REVIEWED | REG-1f24a830 | Art. VI.2-4 read; title corrected to follow the wording of point 2 |
| lk-c00e6613-0b49-4f7c-a7c4-3843a08623cf.json | RESEARCH_REVIEWED | REG-c4e859dd | Art. VI.3-10 read; the contractor's duties quoted; directly on the company |
| lk-c27752f7-6f7d-46a2-9655-2d63a4255c03.json | RESEARCH_REVIEWED | REG-8e0f99f0 | Arts. V.2-22 to V.2-25 read; periodic assessment and 12 months quoted |
| lk-c77298f4-be82-4a63-9147-f31f6d38ea97.json | RESEARCH_REVIEWED | REG-1f24a830 | Arts. V.4-9 and V.4-12 read; register items and 20 years quoted; only for caisson or diving work |
| lk-c82961ca-ba58-4409-bff8-a6cc7439d1ed.json | RESEARCH_REVIEWED | REG-8e0f99f0 | Arts. VII.1-55, VII.1-61 and VII.1-63 read; prohibition and card keeping quoted |
| lk-cb91a56d-c94c-49b7-8435-434980794716.json | RESEARCH_REVIEWED | REG-c4e859dd | Arts. VI.3-50 to VI.3-52 read; recognition, exception and work plan quoted |
| lk-cfa06dcd-d3c4-47b3-90fb-3cb8a4a81243.json | RESEARCH_REVIEWED | REG-1f24a830 | Arts. IV.4-10 to IV.4-14 read; each rule quoted |
| lk-d09670cf-dc36-4de0-9c05-17c6b4cdfef8.json | RESEARCH_REVIEWED | REG-1f24a830 | Art. V.1-6 read; period, 5 degrees and agreement quoted |
| lk-d9b41498-aa06-4f37-8ef4-eab575e7c804.json | RESEARCH_REVIEWED | REG-c4e859dd | Arts. VI.3-41 to VI.3-43 read; chapter IX scope added from art. VI.3-41 |
| lk-db3c5d8c-bf1c-4cc7-b857-c27ee46c9575.json | RESEARCH_REVIEWED | REG-8e0f99f0 | Arts. V.4-14 to V.4-17 read; examinations quoted; only for caisson or diving work |
| lk-dceb3eb0-80a5-4bb0-9565-7ed6393351a4.json | RESEARCH_REVIEWED | REG-8e0f99f0 | Art. V.5-4 read with V.5-1 and V.5-3; prior assessment and exception quoted |
| lk-df14dedc-74e2-4f51-b5ba-a788c28bc09e.json | RESEARCH_REVIEWED | REG-1f24a830 | Arts. VI.2-1 and VI.2-3 read; scope and yearly risk analysis quoted |
| lk-e15ff631-ff39-4f9f-9389-8932cf0e33f5.json | RESEARCH_REVIEWED | REG-1f24a830 | Art. VI.1-27 read; information, training and safety data sheets quoted |
| lk-e93bac25-ee41-4fca-823f-d263d14c4fde.json | RESEARCH_REVIEWED | REG-1f24a830 | Arts. VI.2-6 to VI.2-8 read; measures and conditions quoted |
| lk-ec8cfca1-076f-4c2f-9b7a-7951b6af3f1f.json | RESEARCH_REVIEWED | REG-8e0f99f0 | Art. V.5-6 read; list at the physician's indication, no minimum duration quoted |
| lk-edf4a2b5-1262-4fa6-a38a-439250ed19d9.json | RESEARCH_REVIEWED | REG-1f24a830 | Art. VI.1-14 read; slight-risk exception and contest rule quoted |
| lk-ef3a086a-563d-4c56-a5d2-4463642efaf5.json | RESEARCH_REVIEWED | REG-1f24a830 | Arts. VI.1-18 and VI.1-19 read; measurements and immediate action quoted |
| lk-f07901f4-cd33-49ca-a4f6-964a92526589.json | RESEARCH_REVIEWED | REG-1f24a830 | Art. IV.5-2 read; fall-protection principles quoted |
| lk-f2df1028-b27a-4171-8901-11cc1b9ebbc1.json | RESEARCH_REVIEWED | REG-8e0f99f0 | Arts. V.5-18 and V.5-19 read with V.5-20 and V.5-21; declarations quoted |
| lk-f6cec2cf-c073-43a4-850e-74b6ba0d025c.json | RESEARCH_REVIEWED | REG-1f24a830 | Arts. IX.1-10 and IX.1-12 read; order form, declaration and report quoted |
| lk-faf5d50e-6e8f-4bf5-baf4-e0a83c190e8b.json | RESEARCH_REVIEWED | REG-8e0f99f0 | Arts. VII.1-42 to VII.1-44 read with the scope; assessments quoted |
| lk-fc8470d3-445c-40ab-ad04-af41a2d36a16.json | RESEARCH_REVIEWED | REG-1f24a830 | Art. VI.1-9 read; combined assessment quoted; missing formula image stated |
| lk-fe3964d1-2b42-46cd-a935-c5e8ba366b4e.json | RESEARCH_REVIEWED | REG-1f24a830 | Arts. VII.1-76, VII.1-77 and VII.1-80 read; immediate notice applies, renewal only for deliberate use |

### Left proposed

None.

### Rejected

None.

### Notes

- Narrow use: lk-c77298f4 and lk-db3c5d8c apply only to caisson or diving work; lk-dceb3eb0, lk-ec8cfca1 and lk-f2df1028 only where workers are exposed to ionising radiation; lk-fe3964d1's renewed notification concerns deliberate use of biological agents, only its immediate notice of a release is general. Kept as reviewed because the texts say what the propositions say and such work occurs in construction.
- lk-f2df1028: arts. V.5-18 and V.5-19 stand in the section on class I installations; art. V.5-21 makes arts. V.5-14 to V.5-19 apply in other installations too. The proposition does not say this; its claims are not affected.
- lk-fc8470d3: the additive formula is an image missing from the saved text; the proposition claims no value for it.
- Each file still carries the standard limitation line "Unreviewed research proposition"; it was left as it is, since it is part of the hashed text and the review record now says otherwise.

## Review decisions, list-063-00 (29 propositions)

The list covers 29 propositions of batch P1-063: 16 on the Code on well-being at work (young workers and trainees, maternity protection, agency workers, night and shift work, PPE, work clothing, collective fall protection, chemical measurement reports and lead), 11 on royal decree no. 20 on VAT rates (table A rubrics XXXI and XXXVII, table B rubric XI, heat pumps in art. 1quater/1) and 2 on the e-invoicing Act of 6 February 2024. For each one I read the JSON, every cited passage in full with `legal-index.py`, the neighbouring provisions that could change the reading (Codex arts. X.2-3, X.3-2, X.3-10, X.3-11; rubric XXXVII §§ 4 and 6; table B rubric XI §§ 5 to 7; the saved consolidated VAT Code art. 53) and the register entries named in `regulatoryIds`. All 29 are supported by the saved texts and apply to a construction company running Flie, so all were recorded as RESEARCH_REVIEWED. Two files were corrected first: lk-14a97316 gained the § 7 exclusions of table B rubric XI as a quoted exception (work not on the dwelling itself, pools and similar) and a pointer to § 6; lk-7fd2c282 gained a limitation pointing to §§ 6 and 7. The VAT decree is read in an unofficial FisconetPlus coordination, which the propositions already say. `python3 scripts/legal-review.py check` exits 0.

| File | Decision | Register | Reason |
|---|---|---|---|
| lk-012f3666-1a8b-4ede-b652-bfac6ad3360c.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Art. X.3-3 read; young-worker risk analysis as stated |
| lk-01d082d6-267c-4c42-9c57-a0dc5d7b3d49.json | RESEARCH_REVIEWED | REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66 | Arts. X.5-7, X.5-9, X.5-10 read; maternity measures and surveillance as stated |
| lk-0580c936-4ac0-4f5c-b8c7-36d7e9934e96.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Art. IX.3-4 read; cleaning duty, ban and exception as stated |
| lk-142d8f47-64ae-4bfb-ba61-ba39c15c7cc7.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Art. X.2-11 read; reception of agency workers as stated |
| lk-14a97316-9355-43da-8d01-170daf9fd85a.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | Table B XI read; 12% rule and formalities as stated; § 7 exclusions added (corrected) |
| lk-15218c55-c49b-4153-8f07-45df833ba8ed.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | Act of 6 Feb 2024 and consolidated art. 53 § 2bis read; e-invoice duty as stated |
| lk-1a224089-6720-402f-91a9-4c781da4a435.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | XXXVII § 3 read; sale conditions and declaration as stated |
| lk-1ccd8903-5cc9-4851-a16f-f2c5abd5341e.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Arts. IX.2-22, IX.2-23 read; PPE use and notes as stated |
| lk-1e7e6dc1-07bc-4a13-a251-6a64cc5006eb.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Arts. X.1-2, X.1-3, X.1-6 read; night and shift work analysis as stated |
| lk-22d0563e-29e3-45bf-bff8-1055426a6daf.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | XXXVII § 8 read; split by ownership share as stated |
| lk-24408323-d8ea-4863-bf50-2b201af34679.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Arts. X.3-8, X.3-10, X.3-11 read; ban and exceptions as stated |
| lk-26061dab-8bbc-4ed1-8d97-dd95b68f7997.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | XXXI § 1 read; conditions and invoice statement as stated |
| lk-3207f2db-aa03-433b-9a2d-46a343529e03.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Arts. X.4-2, X.4-3, X.4-5 read; trainee duties as stated |
| lk-38ee60ca-eb06-425c-a465-a1efd1f8c8cf.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | Art. 53 § 2bis paragraphs 2 to 5 read in both texts; as stated |
| lk-3a9f5bf7-5c62-4c8e-a45d-c83e8abadd98.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Arts. IX.3-1, IX.3-3 read; work clothing rules as stated |
| lk-40a87494-ab3b-4944-a54e-fce900c88cbc.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | Art. 1quater/1 § 1 read; heat-pump rate and exclusions as stated |
| lk-42f4a2af-009f-456c-91d1-776784daf316.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Annex IX.1-2 read; fall protection figures as stated |
| lk-45f5326a-3892-4b16-a9e1-2176338c4427.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Arts. IX.2-13, IX.2-14 read; PPE report and exception as stated |
| lk-4708d252-dc6d-4d32-8617-fff3523b0bef.json | RESEARCH_REVIEWED | REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8 | Annex VI.1-1 B to D read; measurement report as stated |
| lk-48b177b4-479a-4123-899c-9115c414bd08.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | XXXVII § 1 read; conditions and declaration as stated |
| lk-4b0ef572-e1c6-427a-a231-72c89909e111.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | XXXVII § 5 read; as stated; duty lies on the client or buyer, kept as context |
| lk-4c598661-ea7a-4ba4-86a3-308784159b00.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Arts. X.2-17, X.2-18, X.2-3 read; bans as stated |
| lk-5d8421d8-40f0-417d-9327-46af04576cae.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | XXXI § 3 read; list matches |
| lk-5f0f33e4-4d75-4627-a538-83c735dbad00.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | Art. 1quater/1 § 2 read; conditions and statement as stated |
| lk-5fa860c0-9733-4295-870d-02999252b09c.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | XXXVII §§ 2 and 6 read; social-letting rule as stated |
| lk-61a4b535-0a8b-4696-8b9e-e08608014645.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Art. IX.2-18 read; ban and exception as stated |
| lk-64b3313d-8c67-41a7-98ea-24116d1886da.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Art. IX.3-5 read; ban and exceptions as stated |
| lk-6d225808-837d-40a6-bcb3-be512f2cbf43.json | RESEARCH_REVIEWED | REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66 | Annex VI.1-2 point 1 read; lead values and dates as stated |
| lk-7fd2c282-17b7-4fc2-a876-16e52ab9b59c.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | Table B XI §§ 1, 3, 4 read; as stated; pointer to §§ 6 and 7 added (corrected) |

### Left proposed

None.

### Rejected

None.

### Notes

- lk-15218c55 and lk-38ee60ca: the saved copies of VAT Code art. 53 § 2bis differ on whether recipients identified under art. 50, § 1, first paragraph, 3° are covered (the Act of 6 February 2024 says "1° of 3°", the consolidated copy "1°"). Neither proposition asserts the point and both note it, so they were reviewed; the difference stays recorded in lk-99e8ade9.
- lk-4b0ef572: the duty lies on the client or buyer, not the contractor; kept as context for a company that applied the 6% rate.
- lk-4708d252 was filed under the chemicals entry (REG-ebc416c7) and lk-01d082d6 and lk-6d225808 under occupational medical surveillance (REG-8e0f99f0), as the closest of their register entries.
- Every file still carries the standard limitation "Unreviewed research proposition"; it was left untouched because changing it would change the proposition hash for no legal reason.

## Review decisions, list-063-01 (30 propositions)

The list covers 30 propositions from research batch P1-063: six on VAT rates and e-invoicing costs (royal decree no. 20 in the FisconetPlus coordination, and the Act of 6 February 2024) and 24 on the Code on well-being at work and the royal decree of 12 May 2024 that amended it (fall-arrest equipment, work equipment, work clothing, agency workers, trainees, young and student workers, health-assessment frequencies, asbestos inventory and removal, the serious-accident report, electrical annexes). For each one I read the JSON, every cited passage in full with `scripts/legal-index.py`, neighbouring provisions where they could change the reading (arts. X.2-17, X.3-2 and X.4-10 of the Code), the register entries named in `regulatoryIds` and today's second-opinion row in `p1-061-065-review.md`. All 30 are supported by the saved texts and apply to a company running Flie, its workers or its sites, so all 30 are recorded as RESEARCH_REVIEWED. None was rejected and none stays proposed.

Five files were corrected before the decision and carry a new CORRECTED second opinion:

- lk-b4477854 (rubric XXXII): the § 4 claim on leasing and letting left out the condition that the body lets the buildings to the disabled persons of § 1, 3°. The quote was extended and the condition reworded.
- lk-8defe6bf, lk-a79ae3d9, lk-ae0c4bc8, lk-f3e0eb2f: the "Passages cited" line in the first limitation was still garbled after the earlier repair. It was restored from the evidence and the first committed version. No legal claim changed.

Points a reader should know, none of which blocks the decision: the VAT propositions rest on an unofficial coordination, which is saved and disclosed as a secondary source; the 1 January 2024 date in lk-8769c1df comes from a coordination footnote on an Act that is not archived, and is labelled as an annotation; lk-c893d134 and lk-c313ade2 bind the owner and the inspector's expert rather than the contractor, and were kept because a construction company meets them as client or as the subject of the report. Every proposition still ends with the standard limitation "Unreviewed research proposition"; it is part of the hashed text and was left as it is.

`python3 scripts/legal-review.py check` exits 0. Its warnings concern other files (version dates of Flemish energy and soil propositions).

| File | Decision | Register | Reason |
|---|---|---|---|
| lk-8769c1df-123f-476a-83c4-1e2c3800abe9.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | Rubric XXXIII §§ 1, 2, 4 support it; applies to contractors invoicing such work |
| lk-8defe6bf-980c-401c-b61d-2e3aa72976c5.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | Rubric XXXVII §§ 4, 6 support it; passage list repaired |
| lk-9dfbc8ff-a684-4eb9-b323-46f2c9b6fa94.json | RESEARCH_REVIEWED | REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740 | Annex VI.3-5 supports it; applies to asbestos inventory work |
| lk-a379293f-ffd8-4649-b5c4-3ed21dca312f.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Art. IX.2-25 read in full; applies to work at height |
| lk-a79ae3d9-d2ed-4009-b682-a990f053fb90.json | RESEARCH_REVIEWED | REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66 | Arts. X.2-7, X.2-8 support it; passage list repaired |
| lk-a8b587af-4349-4097-ada0-46fda5f3c9b3.json | RESEARCH_REVIEWED | REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66 | Arts. X.4-6, X.4-7 support it; applies to companies with trainees |
| lk-a9d699c7-5309-4d6e-baf7-6425cb7fee68.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Annexes IV.2-1, IV.2-2 support it with the lubrication exception |
| lk-aac767c2-7875-4d8d-8fc2-8a50166202c5.json | RESEARCH_REVIEWED | REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66 | Art. X.2-3 read in full; applies to users of agency workers |
| lk-adebd33d-fe78-48ba-b4e6-5f12dcaabe2a.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Art. IX.2-26 read in full; inspection of fall-arrest equipment |
| lk-ae0c4bc8-a025-4702-8470-fcfec68322f5.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Art. I.1-6 supports it; passage list repaired |
| lk-b4477854-c051-499f-8ed2-6c9db09540ee.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | Rubric XXXII §§ 1, 2, 4 support it; § 4 letting condition added |
| lk-b6a379b0-eb2e-47df-8de0-b213b58d9dc6.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Decree of 12 May 2024 and consolidated Codex support it; relevant to asbestos removers |
| lk-b7246092-45ee-4c43-8cf9-a42ea1611f3e.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Annex VII.1-1 introduction and note D support it; limited construction relevance |
| lk-b775567a-c5d0-4056-9001-7078b1bfd2c6.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Art. X.2-16 read in full; ban on agency workers for asbestos removal |
| lk-c313ade2-5dc9-4b5a-af78-7edec1481e1f.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Annex I.6-4 supports it; concerns accident reports on a company site |
| lk-c381475b-69f8-4224-baeb-a5ebe079d6c4.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | Art. 1 of royal decree no. 20 gives the four rates |
| lk-c3a91862-41ec-4473-b2ea-d82d1fabbc31.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Annex IV.2-2 points 3.1 to 3.19 support the summary |
| lk-c5c9cb77-6b37-473d-b6a5-efad3d3aefb1.json | RESEARCH_REVIEWED | REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66 | Annex I.4-5 table rows match every frequency stated |
| lk-c7abb21f-7150-4695-b9fb-c9532d36c318.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Art. I.3-62 as replaced supports it with both exceptions |
| lk-c893d134-e9e2-4442-bb29-c7a6b01bc90e.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | Table B rubric XI § 6 supports it; owner-side rule a contractor should know |
| lk-ccae8034-e05a-44a7-a8c2-deedc0826118.json | RESEARCH_REVIEWED | REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66 | Arts. X.4-9, X.4-11 support the EUR 61.13 fee and the form copy |
| lk-de868649-83c3-4e2d-a304-72bbb714022f.json | RESEARCH_REVIEWED | REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740 | Annex VI.4-2 point 1.6.1 lists each notification item |
| lk-e05a8d09-90d8-40d6-8a68-4fd061f92747.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Art. X.1-1 gives the definitions, for the Codex title only |
| lk-e27e32ef-d8a4-48d7-ad97-669173a34162.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Art. IX.3-2 read in full; work clothing rules |
| lk-e54bfca3-43e4-4bb4-af28-72cb30143add.json | RESEARCH_REVIEWED | REG-36746b90-b0ee-4a77-aa2a-efbe3ec886d7 | Arts. 94, 95 of the decree support the AREI references and the 1 June 2020 split |
| lk-e7ed4772-a29d-407a-ae39-c8f847ed3db5.json | RESEARCH_REVIEWED | REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66 | Art. X.2-9 read in full; agency and user split |
| lk-ebfe48db-89f9-4599-bfdc-b71b168c6271.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Arts. X.3-10, X.3-11 and X.3-2 support each exception |
| lk-ee420971-18f2-4316-b777-1be575aa8d5b.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Art. IX.2-19 read in full; ambiguity disclosed |
| lk-f3e0eb2f-2bf8-40bb-9899-f87366e2907c.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | Arts. 4, 5, 6 of the Act of 6 February 2024 support it; passage list repaired |
| lk-f5160b47-311e-44eb-8a47-5bdfef88eb8a.json | RESEARCH_REVIEWED | REG-1f24a830-60a9-4314-9290-4bfaa728e3d2 | Art. X.3-11/1 read in full; ban and both exceptions |

### Left proposed

None.

### Rejected

None.

## Review decisions, list-064-00 (34 propositions)

The list covers structured invoicing and payment: six propositions on the Late Payment Act of 2 August 2002, three on electronic invoices to public clients (royal decree of 9 March 2022 and its Report to the King), one on the FPS Economy note about index I-2021 in price revision, and twenty-four on the Peppol BIS Billing 3.0.22 specification. I read every cited passage, the whole Late Payment Act, art. 1 and the Report to the King of the 2022 decree, the full FPS Economy note passages and the Peppol rule tables around each quote, plus register entry REG-019a5498. All 34 are supported by the saved texts and apply to a company that invoices business or public clients; guidance and the technical specification are marked as not law in each file. Four files got extra exact quotes before the decision (lk-38905add, lk-4591d1c3, lk-4e2010b3, lk-f139c3f0) and carry a CORRECTED second opinion for it. Reviewed by Fable against the saved texts; not legal advice.

| File | Decision | Register | Reason |
|---|---|---|---|
| lk-11f7fa4a-050f-4528-a949-15d338adf9cb.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | Arts. 8 to 10 of the Late Payment Act of 2 August 2002 (Justel text to 1 June 2022) say what the proposition says about the stop action. |
| lk-14062e7f-e05c-424e-ae14-b3b95c7adb14.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | The Report to the King with the royal decree of 9 March 2022 says what the proposition says about stricter measures in contract documents and the web form, and the proposition marks it as not law. |
| lk-15866e64-2c30-4afc-839d-72366e2b3635.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | The party sections and rules BR-06 to BR-11, BR-62, BR-63, BR-CO-09, BR-CO-26, R010 and R020 of Peppol BIS Billing 3.0.22 support each element. |
| lk-18143612-d608-4140-9448-6410035fef1c.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | The profile sections and rules R001, R004 and R007 of Peppol BIS Billing 3.0.22 give the identifiers as stated; whether a CII invoice meets the Belgian default stays open, as the proposition says. |
| lk-27879d01-4a2c-4451-9df3-196f584928a2.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | Arts. 2 to 4 of the royal decree of 9 March 2022 set EUR 3,000 excluding VAT, and the Report to the King and Council of State opinion (not law) confirm it is an estimated contract value at or below which the duty does not apply. |
| lk-28b1de99-564b-475a-b138-f3d077ed93f3.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | The VAT sections and rules BR-CO-14, BR-CO-17, BR-CO-18 and BR-48 of Peppol BIS Billing 3.0.22 support the breakdown and calculation rules. |
| lk-38905add-5014-48c1-9011-28271b3f1ebe.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | The BR-E, BR-Z, BR-G, BR-IC and BR-O rule families of Peppol BIS Billing 3.0.22 support each statement, after quotes for the single breakdown and zero tax of Z, G, K and O were added. |
| lk-44b5805d-97e4-4af3-8d08-35032cc1d4b0.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | The data-type sections and rules R008 and F001 of Peppol BIS Billing 3.0.22 support the content, code and date rules. |
| lk-4591d1c3-2e8f-4be5-a60a-a3570b76754e.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | The introduction and the invoice functionality section of Peppol BIS Billing 3.0.22 support the conformance statement and the supported and unsupported functions, after the list of supported functions was quoted. |
| lk-4a49a5a7-bc21-4a92-a94c-a9a058b22532.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | Art. 3 and art. 4 § 2 of the Late Payment Act of 2 August 2002 support the 30-day term, the justified 60-day maximum, the health-care exception and the reservation for public procurement rules. |
| lk-4bc3f262-db69-4477-a4c4-92d674f9866f.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | The binary objects section, the media-type table and rules CL001 and UBL-CR-666 of Peppol BIS Billing 3.0.22 support the attachment rules. |
| lk-4c5494cb-c56a-4c2b-8abc-60ed1d4fb325.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | Rules BR-AE-01 to BR-AE-10 of Peppol BIS Billing 3.0.22 support the reverse-charge coding; how the Belgian statutory wording maps to the exemption reason stays open, as the proposition says. Reverse charge is common in construction invoicing. |
| lk-4d129591-6e6f-41ed-abb2-f5243d40b6d6.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | The code-list sections and rules R005, R051, R055 and BR-53 of Peppol BIS Billing 3.0.22 support the code lists and currency rules. |
| lk-4d9c0391-97ac-45d9-a0ed-932d2a000c44.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | The reference sections and rules R003, R080 and R100 of Peppol BIS Billing 3.0.22 support the buyer or order reference and the invoiced object rules. |
| lk-4e2010b3-abf8-4f01-8f10-a96a73a7a818.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | Rules BR-01 to BR-16, BR-CO-10, BR-CO-13, BR-CO-15, BR-CO-16, R002, R110 and R111 of Peppol BIS Billing 3.0.22 support the mandatory content and totals, after the seller and buyer name rules were quoted. |
| lk-514e6521-ce73-44f3-95b5-4b53bd3e37fd.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | Rules BR-S-01, BR-S-02, BR-S-05 and BR-S-08 to BR-S-10 of Peppol BIS Billing 3.0.22 support the standard-rated rules; coding Belgian reduced rates as S is marked as an inference. |
| lk-62b4f653-8713-48a5-b5ff-103346576427.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | Art. 2 and art. 3 of the Late Payment Act of 2 August 2002 give the definitions and amendment markers as stated. |
| lk-669e52d5-9c43-4135-9efb-e81eed249cc7.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | The payment sections and rules BR-49, BR-51, BR-61 and R061 of Peppol BIS Billing 3.0.22 support the payment means rules. |
| lk-7dad4b8b-9792-4f04-af3e-cdb848bbfda3.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | The validation section and appendix C of Peppol BIS Billing 3.0.22 support the staged validation and seller-country national rules; the archived text holds no Belgian national rule set, only the common rule R043. |
| lk-8484a86a-0977-4795-bebd-f20d54a768d7.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | The verification and auditing requirement sections (R56, R57) of Peppol BIS Billing 3.0.22 say what the proposition says, with 'should' and 'as applicable' kept. |
| lk-9e3f7b8e-8b98-49ab-b2c1-b67b6e88c693.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | The VAT requirement section (R48 to R55) of Peppol BIS Billing 3.0.22 says what the proposition says. |
| lk-9e6511b9-1c8d-4972-b1f9-d05389f0ffa8.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | Rule PEPPOL-COMMON-R043 and the identifier scheme rules of Peppol BIS Billing 3.0.22 support the ten-digit modulo-97 format of a Belgian enterprise number under scheme 0208; the algorithm itself is not in the archive. |
| lk-9ebff15a-9e97-40cf-922b-cd295e29cf96.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | Arts. 5 to 7 of the Late Payment Act of 2 August 2002 support the EUR 40 flat compensation, the further recovery costs and the rules on grossly unfair clauses. |
| lk-a37d60a0-8718-4e3d-9c9f-9c4a2c3b642f.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | The rounding and line calculation sections and rules R120 and BR-CO-16 of Peppol BIS Billing 3.0.22 support the rounding rules; the link to royal decree no. 8 is marked as an inference. |
| lk-ab851672-8b75-44b9-89f1-367735f80a65.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | Art. 1 of the royal decree of 9 March 2022 as amended in 2023 gives the three phases and 1 March 2024 for contracts under EUR 30,000; the computed calendar dates of the first two phases stay unverified, as the proposition says. |
| lk-aed5c6e7-6d0e-41a5-9013-99d84a472d3d.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | Art. 14 of the Late Payment Act of 2 August 2002 and the Justel header give the dates as stated, and the inferences are marked as such. |
| lk-bf1ff14e-c062-4c0c-9dc7-5b274a5b3275.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | The invoice type code table and rules P0100, P0101, P0112 and DE-R-017 of Peppol BIS Billing 3.0.22 support the codes, including the construction codes 875 to 877. |
| lk-c4d65080-1cb5-4df2-9cd7-578c431953ae.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | The UBL-CR syntax rules in appendix D of Peppol BIS Billing 3.0.22 say what the proposition says, with each severity taken from the rule label. |
| lk-cb216ecc-4dff-46e4-bca5-c3688f62ecd4.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | The allowance and charge section and rules R040 to R044, BR-33, BR-37, BR-43 and BR-CO-13 of Peppol BIS Billing 3.0.22 support the three levels and the calculation. |
| lk-d204e068-3004-4c49-8c0a-f7f94bdce068.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | Art. 4 § 1 and § 3 of the Late Payment Act of 2 August 2002 support every term and condition stated, and the sector derogation is read as a power of the King. |
| lk-e011c25e-ae64-4a6a-afc9-29ec23700d83.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | The VAT category code list and rules P0104 to P0111 of Peppol BIS Billing 3.0.22 support the categories and the VATEX consistency rules; mapping Belgian supplies to categories is marked as an inference. |
| lk-e0a88689-9c6c-4148-80c5-fcd4aa91fe09.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | The credit note and negative invoice sections and rule BR-55 of Peppol BIS Billing 3.0.22 support both ways of correcting; whether a negative invoice is acceptable under Belgian VAT rules stays open, as the proposition says. |
| lk-e1ddf324-97b5-4d1e-979d-af8118910ac0.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | The FPS Economy note on index I-2021 says what the proposition says about the three cases, the combined formula and the publication delay, and it is marked as guidance, not law. |
| lk-f139c3f0-1a55-46ad-82b0-832aa8ae7ded.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | The line, price and item sections and rules BR-21 to BR-28 and R046 of Peppol BIS Billing 3.0.22 support the line rules, after the line net amount rule was quoted. |

### Left proposed

None.

### Rejected

None.

### Corrections made before the decision

- lk-38905add: added quotes e20 to e26 (BR-Z-01, BR-G-01, BR-IC-01, BR-O-01, BR-G-09, BR-IC-09, BR-O-09) for the single breakdown and zero tax of categories Z, G, K and O.
- lk-4591d1c3: added quote e8, the list of supported functions.
- lk-4e2010b3: added quote e14 (BR-06, BR-07) and the words "the seller and buyer names" in the action, which the title already claimed.
- lk-f139c3f0: added quote e12 (BR-24, line net amount).

## Review decisions, list-065-00 (28 propositions)

The list covers tax and invoicing research from batches P1-061 to P1-065: the Act of 12 May 2024 on various fiscal provisions (investment deduction, shift-work exemption, train season ticket credit, insurance tax, 6% VAT on demolition and rebuilding in its June 2024 version), the Act of 10 February 2026 on VAT (refunds, replacement returns, the e-invoice exception, capital goods, small-enterprise scheme), VAT Code arts. 48, 49 and 53 on FisconetPlus, circular 2026/C/65 (guidance) and Peppol BIS Billing 3.0 (a technical specification). Fable read all 99 cited passages with their neighbouring paragraphs and the three register entries. All 28 are recorded as reviewed against the saved texts; none is validated and none is legal advice. Two files got a small wording correction before the decision: lk-2da18e74 (rule UBL-SR-53 does not name the seller) and lk-82254ddd (the credit is refunded if at least EUR 2.50, not above it).

| File | Decision | Register | Reason |
|---|---|---|---|
| lk-021bdd9d-86ad-4c09-98bd-d284b15f484f.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | art. 11 of the Act of 12 May 2024 (new art. 75, 7° of the Income Tax Code) and its commencement in art. 21 were read; the exclusion, its exception and the King's list are as stated, and it concerns a company's own investments in machines and vehicles. |
| lk-0bd52087-75a0-4a4d-ae07-ce93a3ee209f.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | arts. 12, 14 and 22 of the Act of 10 February 2026 were read; the refund deadline, the six-month filing condition, the transfer to the provision account and the three withholding grounds are as stated, and they apply to any VAT-registered company filing periodic returns. |
| lk-29be79a8-b292-4b5e-9239-581b6fb1c1b4.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | the current FisconetPlus text of VAT Code art. 48 and art. 7 of the Act of 10 February 2026 were read; the 5, 15 and 25-year revision periods and fractions are as stated and concern a VAT-registered company's deductions on equipment and buildings. |
| lk-2cada0c2-7d42-4fc9-aced-674722629877.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | the cited Appendix D rows of Peppol BIS Billing 3.0 were read; flags and wording match, the text is marked a technical specification and not law, and it matters to a company sending structured invoices. |
| lk-2da18e74-bd06-42ed-a5e4-bf31e473d197.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | the cited UBL-SR rows of Peppol BIS Billing 3.0 were read and match; one condition was reworded because rule UBL-SR-53 does not name the seller. A technical specification, not law, relevant to a company sending structured invoices. |
| lk-3b5aec86-84c8-4bb9-83a8-99ec21d61a3a.json | RESEARCH_REVIEWED | REG-f8914123-76ae-408a-ad42-755998d8c635 | arts. 68 to 70 of the Act of 12 May 2024 (art. 275/5, §§ 1/1 and 3/1) were read; the 22.8% base, the correction, the one-third condition, the proof duty and the end date of 31 December 2026 are as stated, and the rule concerns an employer with shift work. |
| lk-44442d37-2184-48c9-9b6e-b6ae805c2daa.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | art. 114 of the Act of 12 May 2024 (rubric XXXVII, §§ 1 to 4) and art. 115 were read; the four cases, the 200 m2 limits and the exclusions are as stated. It is the version applicable from 1 June 2024, kept as historical for a contractor's invoices under that version. |
| lk-493207d0-2fa9-4b50-a465-0839a5c81473.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | every archived version of VAT Code art. 48 on FisconetPlus and its history notes were read; the dates and periods of each version are as stated, and the amending acts themselves are not saved, as the proposition says. |
| lk-5f52fafa-3d23-4a6b-83fa-2dbd0355f8b1.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | arts. 4, 13, 20 and 21 of the Act of 12 May 2024 (Income Tax Code arts. 69 and 201) were read; the percentages, the one-category rule and the 1 January 2025 start are as stated, and they concern a company buying equipment, vehicles or software. |
| lk-687789ed-2829-454a-8fe8-2083193b1790.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | sections 2.1 and 2.2.1 and the commencement section of circular 2026/C/65 were read; the rise from EUR 250 to EUR 500 from 10 January 2026 is as stated and marked as guidance, not law. It applies only where a company keeps a daily receipts book. |
| lk-6cdf2ad2-a1eb-4587-8bd7-ea9f9c9930dd.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | arts. 11 and 22 of the Act of 10 February 2026 were read; notification by ordinary letter, effect on the third working day and the replacement return becoming final are as stated, and they apply to any VAT-registered company that misses a return. |
| lk-6dff05d7-c47b-43ad-b81c-e090b4e9b3b1.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | arts. 4, 6 and 22 of the Act of 10 February 2026, the consolidated art. 53, § 2bis and the circular passage were read; the exception for a recipient that technically cannot receive a structured invoice and the remaining duty to issue an ordinary invoice are as stated, with the guidance marked not law. |
| lk-7d4e5829-4f3d-4f5d-8b7b-cf981cb12c37.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | the current and earlier FisconetPlus versions of VAT Code art. 49 were read; it is a delegation to the King, stated as such and not as a duty on a company, and it frames the deduction rules a VAT-registered company follows. |
| lk-7e4cb249-958d-4de6-be58-09be5efd730f.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | section 3.2.1 and the commencement section of circular 2026/C/65 were read; the statements on deduction with a structured invoice, corrective notes and an invoice in another form are as quoted and marked as guidance, not law, and they concern a company issuing and receiving invoices. |
| lk-82254ddd-d871-43b6-9091-b0ea3756481f.json | RESEARCH_REVIEWED | REG-f8914123-76ae-408a-ad42-755998d8c635 | arts. 56 to 61 of the Act of 12 May 2024 were read; the 79.3% condition, the exclusions, the formula and the period 2024 to 2027 are as stated. The refund wording was corrected to 'at least EUR 2.50'. It concerns an employer paying for train season tickets. |
| lk-84486baa-81aa-489d-ac00-1d108aa03a32.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | arts. 5, 7 and 12 of the Act of 12 May 2024 (Income Tax Code arts. 69/1, 69/3 and 77) were read; the four themes, the three-year lists, the exclusions and the certificate are as stated, and the lists themselves are not saved, as the proposition says. |
| lk-a46b69d1-b0b5-4787-957f-04eb49e1fcaa.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | the cited UBL-SR and UBL-CR rows of Peppol BIS Billing 3.0 on payment data were read and match their flags; a technical specification, not law, relevant to a company sending structured invoices. |
| lk-ac060ea5-a2e0-4342-960d-3a3a47a8a8c5.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | arts. 3 and 21 of the Act of 12 May 2024 (Income Tax Code art. 68) were read; withholding tax not paid over stays out of the investment-deduction base for assets created from 1 January 2025, which concerns a company that builds its own assets with exempted wages. |
| lk-ae04f58b-0f71-43f0-b767-22d9a81e4b0a.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | §§ 5 and 6 of rubric XXXVII as replaced by art. 114 of the Act of 12 May 2024 were read; the five and fifteen-year periods, the three-month declaration and the pro rata repayment are as stated. The duty is the client's; kept as historical context for a contractor's demolition and rebuilding jobs. |
| lk-b8197c50-63e2-4699-9875-4d3fb60f6e37.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | arts. 15, 16 and 22 of the Act of 10 February 2026 and the circular passage were read; no deduction under the exemption scheme, the pro rata threshold and the prior notice are as stated, and they concern small companies and subcontractors that invoice without VAT. |
| lk-bfb6c8eb-3755-4cd7-9913-2ec18bd6183b.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | § 7 of rubric XXXVII as replaced by art. 114 of the Act of 12 May 2024 was read; the measuring rules for a house, an apartment and a co-housing unit and the 4 m2 and 2 m minimums are as stated, for the version applicable from 1 June 2024. |
| lk-c495fe5e-5d15-4c6f-be20-ea779e508492.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | §§ 1, 4 and 9 of rubric XXXVII as replaced by art. 114 of the Act of 12 May 2024 were read; the client's declaration, the copy for the contractor, the invoice statement and the release from liability are as stated, for the version applicable from 1 June 2024. |
| lk-c6551a35-e746-449d-97b1-056aa1a05aed.json | RESEARCH_REVIEWED | REG-600e2dda-9c52-4d23-9743-554e20fddcca | art. 82 of the Act of 12 May 2024 was read; the policyholder's duty to pay and declare the insurance tax where the insurer has no responsible representative, and the EUR 12.50 weekly fine, are as stated, and they concern a company insured with such an insurer. |
| lk-cdb64af2-6b6b-4f70-aa39-0c73e06f3d7c.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | section 2.2.2 of circular 2026/C/65 and the Justel header of the royal decree of 17 December 2025 were read; the accounting entries count as the registers, marked as guidance, and the decree's own date of 10 January 2026 settles the circular's slip of '10.06.2026'. |
| lk-d5759b90-42b3-4e2b-bb08-5ee9e3d169c9.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | the cited Appendix D rows of Peppol BIS Billing 3.0 on document references and attachments were read and match; a technical specification, not law, relevant to a company attaching site documents to structured invoices. |
| lk-dab51813-7748-4a65-8d75-0f5f42be934a.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | arts. 7 to 10 and 22 of the Act of 10 February 2026 (royal decree no. 3, arts. 6 and 9) were read; the definition of capital goods and the 15 and 25-year categories are as stated, and they concern a construction company's own deductions and its business customers'. |
| lk-dfcd2e65-39d0-43e5-beca-74837cbddccc.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | the cited UBL-SR and UBL-CR rows of Peppol BIS Billing 3.0 on invoice lines were read and match; a technical specification, not law, relevant to a company sending structured invoices with several VAT rates. |
| lk-f7aa8072-ce90-4fc5-92e1-1b6c54681068.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | section 3.2.2 and the commencement section of circular 2026/C/65 were read; rounding on structured invoices follows the European standard's own rules, as quoted and marked as guidance, not law, and it concerns a company issuing structured invoices. |

### Left proposed

None.

### Rejected

None.

## Review decisions, list-066-00 (26 propositions)

The list covers Belgian VAT rules a construction company meets when it invoices and keeps its records: VAT Code art. 53 (returns, the duty to invoice, structured electronic invoices, the replacement return), VAT Code art. 60 (keeping invoices and documents), and rubrics XXXI and XXXVII of table A of royal decree no. 20 (6% for work on private dwellings and for demolition and rebuilding). For each proposition I read every cited passage in the saved FisconetPlus pages, the neighbouring paragraphs and the other versions of the same article or rubric, the cited articles of the Acts of 18 July 2025, 18 December 2025 and 10 February 2026, circular 2025/C/2, and the register entries REG-019a5498 (structured invoicing, tax and payment) and REG-5a30188b (privacy and retention). Four files were corrected before the decision (lk-3c08b2c6, lk-874b6806, lk-a3ace574, lk-c7418546). Reviewed by Fable against the saved texts; not legal advice.

| File | Decision | Register | Reason |
|---|---|---|---|
| lk-174f904e-23f4-4a54-a2ab-cbbdb35c0de1.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | Each version of art. 53, § 1, second paragraph, names the scheme the timeline states. |
| lk-2a54079a-88ee-4434-820a-5de1c195729e.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | The 2024 and 2025 texts of rubric XXXVII differ as stated. |
| lk-3c08b2c6-2c36-4db8-a0e4-a0b4798018c8.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | Supported; corrected first: the saved texts point to 1 January 2022, the 2020 date is one stray history line. |
| lk-3f01fe4b-ea48-49f3-b39c-1dbedc9ee135.json | RESEARCH_REVIEWED | REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd | Art. 60, §§ 1-2, says what is claimed on keeping invoices and the place of storage. |
| lk-44537055-77cf-4c23-a3ef-b7da245de5d9.json | PROPOSED | - | Statute (31 March 2025) and circular 2025/C/2 (30 September 2025) disagree; the saved texts do not settle it and the conflict is not in the open-question register. |
| lk-56c2b033-175e-4bc8-89f4-5c291d49f29f.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | Art. 53, § 2, supports the invoicing duty and its conditions; the King's power is recorded as a power. |
| lk-6c98e7b9-b8d4-4edb-a0c9-cbdbb1b942fe.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | The four versions of art. 60, § 5, show the service provider added on 11 December 2023. |
| lk-6e4071da-627e-41f9-9efe-eafec4d8edc5.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | § 3 of rubric XXXI is the same in all ten versions. |
| lk-76d5f678-00bd-4e93-8886-5ec0caf0b0f0.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | Art. 53, § 3, supports the special document within a VAT unit. |
| lk-849d1158-9984-49c0-b584-187598d2c415.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | The versions of art. 53, § 2, from 2004 to 2026 change as stated. |
| lk-874b6806-1bae-4cb2-95ec-35eddef1c943.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | Supported; added the missing quote for the 1 June 2024 replacement. |
| lk-87eca3cb-f1a8-4866-b652-f33cd08f3571.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | The three texts give the end dates 31 December 2024 and 30 June 2025. |
| lk-8b5d293e-fd2c-41da-8ac7-23abfbbf59af.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | The registered-contractor condition is in the texts until 2010 and gone from 17 June 2010. |
| lk-99e8ade9-067c-49b8-9429-8d0eca0867d0.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | Art. 4 of the Act of 10 February 2026 and the § 2bis versions support the changes. |
| lk-a3ace574-425d-4d8e-abd1-c74b1e369985.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | Supported for rubric XXXI itself; corrected first: former rubric XXXVIII (text not saved) is now named as a limit. |
| lk-ad6c7175-a808-43e7-b654-1a6c4ad37849.json | REJECTED | REG-019a5498-2f02-43db-8529-6529811af2ee | Quotes are right, but the 1990-1992 text was replaced in 1993 by an article on another subject; no use to a company today. |
| lk-bcdfd2a0-e1c4-4743-96f2-300948ae051b.json | RESEARCH_REVIEWED | REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd | Art. 60, §§ 3-4, gives seven years, the starting points and the documents covered. |
| lk-c1939f28-27f2-4e03-9b49-0e0b47953c49.json | RESEARCH_REVIEWED | REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd | Ten years became seven again under arts. 97 and 101 of the Act of 18 December 2025. |
| lk-c2b50116-cd03-4782-8d7a-eb37e83eccef.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | The § 1ter versions and history line support registered mail, then ordinary letter, and the postponed start. |
| lk-c44d3879-4c08-4cbc-b938-ed6a4091997e.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | The 2007, 2010 and 2013 texts of the former urban rubric support the conditions and changes. |
| lk-c4de1075-bd16-4ecb-967a-326464ee1cca.json | RESEARCH_REVIEWED | REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd | The 2004 and 2006 texts have the Belgium storage rule; the 2013 text is as stated. |
| lk-c7418546-8abf-4e05-824a-63b1bd12bffa.json | RESEARCH_REVIEWED | REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd | Supported; corrected first: the 1993 and 1995 texts also let the Minister set the manner of keeping. |
| lk-cb1a8540-6cf1-46ae-b005-24149f7a0883.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | § 4, 3°, of rubric XXXI and arts. 52 and 55 of the Programme Act support the exclusion and its start. |
| lk-d5bb5ea9-c6ec-4c4c-b9e3-e05e39ba5b22.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | Art. 60, §§ 5-6, says what is claimed; "kan worden gebruikt" is read as an option. |
| lk-dc71d830-9345-43a8-a665-f3b2988b97d0.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | Art. 53, §§ 1 and 1bis, supports the declarations, monthly return, payment and exceptions. |
| lk-e5324149-c498-4254-8a72-dd5bed3a0142.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | Art. 53, § 1ter, supports the periods, the EUR 2,100 minimum and the exceptions. |

### Left proposed

- lk-44537055-77cf-4c23-a3ef-b7da245de5d9.json: rubric XXXVII § 9 says the declaration is sent by 31 March 2025; circular 2025/C/2 (an instruction, not law) says to read 30 September 2025. The proposition records both correctly, but this is a conflict between a legal text and guidance that the saved texts do not settle, and it is not yet in the open-question register. Both dates have passed, so it changes no behaviour; once it is recorded as documentation only, the proposition can be reviewed as it stands.

### Rejected

- lk-ad6c7175-a808-43e7-b654-1a6c4ad37849.json: the 1990 to 1992 text of VAT Code art. 53 (joint liability of the customer). The quotes are right, but the article was replaced on 1 January 1993 by a text on another subject, so it is of no use to a company running Flie today.

### Corrections made before the decision

- lk-3c08b2c6: the start of the invoice statement in rubric XXXI was left open between 1 January 2022 and 1 January 2020. The version heading, the transitional note and the coordinated royal decree no. 20 all say 1 January 2022; the 2020 date is in one history line only. Quotes added and the wording changed. The Act of 27 December 2021 itself is not saved.
- lk-a3ace574: the action read as if 15 years was the only age condition for 6% until 2022. Rubric XXXVIII (renovation of private dwellings, repealed 3 November 2022, text not saved) stood beside rubric XXXI; this is now a condition and a limitation, with quotes from the coordination.
- lk-c7418546: the exception said the 2004 text let the Minister set the manner of keeping; the 1993 and 1995 texts did too. Two quotes added. The earlier review row that said 'only the 2004 text' was wrong on this point.
- lk-874b6806: quote added for the replacement of the rubric from 1 June 2024.

## Review decisions, list-067-00 (32 propositions)

The list covers the VAT royal decrees: royal decree no. 1 (invoices, their mentions and deadlines, books, returns, the reverse charge of art. 20 and its list of works, registers, the VAT number on documents), royal decree no. 3 (right to deduct, revisions, capital goods, the general ratio and actual use, retention), royal decree no. 8 art. 1 (rounding) and the amending royal decree of 17 December 2025. For each proposition I read the JSON, every cited article in full in the saved Justel and FisconetPlus copies with the neighbouring articles, the version histories of arts. 5 and 20, the articles and report to the King of the 2025 decree, and the register entries REG-019a5498, REG-d2071c64 and REG-5a30188b. All 32 are supported by the saved texts and apply to a company running Flie as a VAT taxable person; the propositions on the general ratio and actual use apply only when the company also has operations without a right to deduct. Reviewed by Fable against the saved texts; not legal advice.

Three files were corrected before the decision (second opinion CORRECTED added): lk-88533db6 (quote e2 completed with the "different proportion" case of art. 10, § 1, 1°), lk-ec7e2a54 (quote e15 added for the art. 79, § 1, second paragraph case; title made exact) and lk-f290fec1 (title and one limitation now say VAT Code art. 51, §§ 2 or 4, as the text does).

Where the Justel copy of royal decree no. 1 is behind the decree of 17 December 2025 (art. 17, § 2, art. 17bis, art. 12, art. 14, § 2), the propositions rely on the amending decree itself, which is saved, and say so; I did not treat that as an open conflict.

| File | Decision | Register | Reason |
|---|---|---|---|
| lk-04ed0e39-fbf6-49f3-8e99-9a749f069387.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | The deduction rule, its reservation, the private-use exclusion and the moment the right arises match the quotes; applies to a company running Flie as a VAT taxable person |
| lk-0558e72e-2d66-410d-a1da-62e6d02c86f1.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | Global deduction per period and the third-calendar-year limit for late formalities match; applies to a company running Flie as a VAT taxable person receiving invoices |
| lk-0851aac6-c506-487d-bf36-f503d7821adf.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | The conditions, invoice mentions and dates of each version match; applies to a construction company's reverse-charge invoices of past periods |
| lk-0f4cdebe-8a22-4955-8226-21d8258280b7.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | Customer pays, notice by a non-filer, invoice without rate or VAT, fixed text and one month match; applies to works in immovable property between contractors, the core case for a company running Flie |
| lk-24a93dce-647f-4b6e-9473-f15aa675253d.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | The fractions, the once-only cases and the art. 9, § 4 formula match; applies to a company running Flie that deducted VAT on capital goods |
| lk-274a43b0-ab6e-4d81-856e-1f95def255d2.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | The Justel copy is stale for § 2 and the amending decree, a legal instrument, gives the single EUR 2,500,000 condition; applies to a company running Flie that files periodic VAT returns |
| lk-2f38ff0a-fb8d-4f07-8e0a-0996a588c9b1.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | The invoice duty towards private persons for art. 20, § 2 works and building supplies, the place and advance-payment conditions and the art. 50, § 4 exemption match; applies to a construction company working for private clients |
| lk-3286fe95-48b3-4249-875d-1d57c923554d.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | Supporting documents, paper-book rules, invoice-book entries and the EUR 500 amount match; applies to a company running Flie that keeps VAT books |
| lk-3b65a570-e4b7-42ef-a791-c051701cfc6c.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | Electronic filing, the exemption without computer means and the twenty-fifth day match, with the minister's role kept as modalities; applies to a company running Flie that files VAT returns |
| lk-435ee643-6f4d-4c9c-a31a-a74f86264ab2.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | Ministerial powers are kept as powers and deduction by actual use as an option with its notice, dates and yearly data; applies to a company running Flie only when it also has operations without a right to deduct |
| lk-4ddd6b35-a1f8-476a-807a-9ad0401b0d7a.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | Numerator, denominator, VAT excluded and the three exclusions match; applies to a company running Flie only when it also has operations without a right to deduct |
| lk-644cebcc-c752-4eec-85fc-0829830115bf.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | The three books, the cash-register equivalence, the three-month rule and the two exemptions match, and the later change to the opening of § 2 is disclosed; applies to a company running Flie as a VAT taxable person |
| lk-79e53071-ed93-408c-8758-64e101307f30.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | Each quoted mention sits in the version the proposition names and the dates match the history headings; applies to a company's invoices of past periods |
| lk-7eb9ae45-e540-4716-8705-ad7411eaf88f.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | The correcting document, its reference, the copy and the extension to structured invoices from 1 January 2026 match, with the report to the King marked as not law; applies to a company running Flie that issues invoices |
| lk-86c317c7-628e-4764-a189-12531828f4a4.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | The document for assimilated operations and its mentions match; applies to a construction company that carries out works for its own needs |
| lk-88533db6-90f7-41aa-a521-fb9ebe4debb2.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | The five revision cases, their exceptions and the cap match, after the first quote was completed with the different-proportion case; applies to a company running Flie that deducted VAT on capital goods such as machines and vehicles |
| lk-9c4e1939-a7f8-49de-b85e-c77309bf9baa.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | The list of works and assimilated operations matches item by item; applies to the works a construction or installation company running Flie invoices |
| lk-9e60ca81-e92b-4a3b-83ae-b0180006a77d.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | The registers, the 24 months and the new rule that data in the accounts count as the registers match, with the report marked as not law; applies to a company running Flie that takes equipment to a site in another member state |
| lk-9f1b2fae-9c5f-4a53-9ba0-5ea424a96a00.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | Reporting of the provisional and definitive ratio, the calculation sheet and the capital-goods revisions match; applies to a company running Flie only when it deducts under the general ratio |
| lk-a06d2f80-2afd-4ded-b225-aefc0d143dfd.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | The invoice or own document needed to deduct and the reporting in the return match, with the statement on the fine marked as report to the King, not law; applies to a company running Flie that receives supplier and subcontractor invoices |
| lk-a2c39637-3dd0-48cc-929d-8fe0da3577a9.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | Each listed mention matches its quote and the omitted items are disclosed; applies to every invoice a company running Flie issues |
| lk-ac90edb1-d513-4ab0-a8d3-1358617370fa.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | The own document, its mentions, the fifteenth day, the self-billing exception and the cross-reference match; applies to a contractor that receives subcontracted works under the reverse charge |
| lk-bf145eca-9b34-403e-9e5f-a8b836a99397.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | The definition of capital goods, the excluded small items under ministerial criteria and the VAT not subject to revision match; applies to the equipment and vehicles of a company running Flie |
| lk-c31b9dc1-f0e9-470b-8efa-4379cf9c49e0.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | The six months, the content of the objection after the amendment and its effects match, with the objection kept as an option and Intervat marked as report, not law; applies to a company running Flie that missed a periodic VAT return |
| lk-cd078988-1990-40e1-b673-275acc2a4cc0.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | The four cases of § 1 and the case of § 2 match and § 3 is kept as a ministerial power; applies to a company running Flie as a VAT taxable person |
| lk-ce77620e-6d5e-4508-b7ea-494cb080cab9.json | RESEARCH_REVIEWED | REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd | The fifteen and twenty-five year retention, their starting points and the capital-goods table kept ten years match; applies to documents on a company's own buildings, which its retention settings must not delete earlier |
| lk-d765fa78-d20e-430f-af9a-0a7f53725cad.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | The fifteenth-day deadlines for the chargeable event, advance payments, successive settlements and long continuous services match; applies to every invoice a company running Flie issues |
| lk-e756d723-a00b-47e0-bbfa-98e99aca33d9.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | The prior notice, its deadlines, the past 1 July 2024 transition and the cases without an ending notice match; applies to a company running Flie only when it deducts under the general ratio |
| lk-eaa260c2-0acb-48bc-ab3b-689c533dba15.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | The rounding rule for structured electronic invoices and the general per-document rule match; applies to the structured invoices a company running Flie must issue |
| lk-ec7e2a54-22ad-477b-b32c-25b671c25430.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | The two revision grounds and the five, fifteen and twenty-five year periods with their conditions match, after a quote for the art. 79 case was added; applies to a company running Flie that deducted VAT on capital goods or buildings |
| lk-f290fec1-fd88-4011-9384-27a354280b22.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | The four cases, the remaining mentions and the exclusion where the customer owes the VAT under VAT Code art. 51, §§ 2 or 4 match, and the 2025 date is disclosed as an annotation; applies to small invoices of a company running Flie, not to reverse-charge works |
| lk-ff637aee-3ad8-476d-a9ab-9a83a9f50767.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | The VAT number on contracts, invoices, order forms, delivery notes and other documents matches, and the VAT-unit rule is kept as a permission; applies to the documents a company running Flie sends to customers |

### Left proposed

None.

### Rejected

None.

## Review decisions, list-068-00 (35 propositions)

All 35 propositions of batch P1-068, on the VAT royal decrees: royal decree no. 1 (invoices, their mentions and deadlines, structured e-invoices, registers, returns, construction reverse charge and the return grids, 18 propositions from the unofficial French FisconetPlus collection, a secondary source), royal decree no. 3 on deductions (arts. 1 to 8 from the same collection, arts. 18bis to 21quater and art. 11 with its version history from the Dutch FisconetPlus texts, 15 propositions) and royal decree no. 8 art. 1 on rounding (2). Read for every proposition: the JSON, each cited passage and the passages between and around them in source order (royal decree no. 1 arts. 1 to 20, 23 to 30 and annex II; royal decree no. 3 arts. 1 to 9, 14 and 18 to 21quater; every archived version of art. 11 and of royal decree no. 8 art. 1; arts. 11 and 33 of the royal decree of 17 December 2025), the verdict rows of today's second opinion and the register entries REG-019a5498 (structured invoicing, tax and payment) and REG-5a30188b (privacy and retention). No file's content was changed; only the review record was written. Reviewed by Fable against the saved texts; not legal advice.

| File | Decision | Register | Reason |
|---|---|---|---|
| lk-05d437e1-cc45-4f66-b178-1580205c754c.json | RESEARCH_REVIEWED | REG-019a5498 | Royal decree no. 3 arts. 3-4 read in full in the French collection; documents needed to deduct and the third-calendar-year limit match |
| lk-1a03bbd5-2088-4173-8b97-1de00f8663f1.json | RESEARCH_REVIEWED | REG-019a5498 | RD 3 arts. 6-8 read; capital-goods definition, exclusions and non-revisable tax match |
| lk-1fdbd7b4-b263-4a2d-9a2d-117c87016339.json | RESEARCH_REVIEWED | REG-019a5498 | RD 1 art. 12 read in full; corrective document, customer's statement as a possibility and the Minister's power match |
| lk-2546ea74-f07b-4fe1-9372-66e6d8712618.json | RESEARCH_REVIEWED | REG-5a30188b | RD 3 art. 11 §§ 4-5 read in the Dutch text with art. 9 §§ 2-3; 15 and 25 years and the table's 10 years match |
| lk-305f7faf-f7dd-41a2-bcfb-9c799b7c0c3a.json | RESEARCH_REVIEWED | REG-019a5498 | RD 3 art. 18ter read in full; stated as a power of the administration, conditions and effective date match |
| lk-400f2731-7bbd-4021-ab6a-dcd05822d7a1.json | RESEARCH_REVIEWED | REG-019a5498 | RD 8 art. 1 history read in every version, with arts. 11 and 33 of the royal decree of 17 December 2025; matches |
| lk-43e04a97-80d2-4ce0-a63f-981089368d3d.json | RESEARCH_REVIEWED | REG-019a5498 | RD 1 art. 20 §§ 1-4 read in full; construction reverse charge and the invoice mention match (date of the § 4 note is on the line after quote e12) |
| lk-467375d1-175f-4cc0-9fea-47d63305fafe.json | RESEARCH_REVIEWED | REG-019a5498 | RD 1 arts. 23-29 read; registers match and the art. 27 against art. 29 tension is disclosed, changes no Flie behaviour |
| lk-47dad787-c51a-4af2-9cf1-7c4c282710cf.json | RESEARCH_REVIEWED | REG-019a5498 | RD 1 arts. 13ter-13quater read in full; Peppol BIS UBL, Peppol network, other format by agreement match |
| lk-55e491f3-890f-47a9-9d17-d9f7f1c60ae7.json | RESEARCH_REVIEWED | REG-019a5498 | RD 1 art. 13 read in full; EUR 100 excluding VAT, cases, mentions and exclusions match |
| lk-578ec010-1571-452a-9805-6a8fc1669490.json | RESEARCH_REVIEWED | REG-019a5498 | RD 3 art. 11 §§ 1-3 current text read in the Dutch source; fractions and one-off revision match |
| lk-5970deb0-8c50-45eb-970c-e31fb844a358.json | RESEARCH_REVIEWED | REG-019a5498 | RD 3 arts. 1-2 read in full; deduction, private use and when the right arises match |
| lk-609ea85b-6a24-4ffd-893c-e2f857a6e1af.json | RESEARCH_REVIEWED | REG-019a5498 | RD 3 art. 5 read in full; the four cases of § 1 and § 2 match |
| lk-63fda475-75b2-4213-9558-5ac0507b0dc0.json | RESEARCH_REVIEWED | REG-5a30188b | RD 1 art. 8 read; stated as a power of the Minister to shorten retention, not a right |
| lk-66318f97-845b-478e-9716-8f81ca702d6b.json | RESEARCH_REVIEWED | REG-019a5498 | RD 1 art. 5 § 1 read in full with §§ 1bis-3; the mentions stated match and the list is disclosed as partial |
| lk-69437b11-c9a4-4873-8291-5d6a6b940e2f.json | RESEARCH_REVIEWED | REG-019a5498 | RD 1 art. 14 § 2, 3° read in full; receipts journal, three-month rule and centralising register match |
| lk-7150f264-36d1-46d6-8c2c-81ca3895f62b.json | RESEARCH_REVIEWED | REG-019a5498 | RD 8 art. 1 current text read with art. 13ter of RD 1; rounding rule and e-invoice exception match |
| lk-78eac199-9704-47d1-b092-3ffc201ce312.json | RESEARCH_REVIEWED | REG-019a5498 | RD 1 art. 30 read in full; VAT number on business documents, with the art. 53quater condition |
| lk-8431d95c-e70c-4df0-b9ba-5aa3d3e2c53f.json | RESEARCH_REVIEWED | REG-019a5498 | RD 1 art. 18 §§ 1-2 read with §§ 3-4; electronic filing and the exemption match |
| lk-8c3f6418-451b-4155-9ad3-5850a4e2e1ad.json | RESEARCH_REVIEWED | REG-5a30188b | RD 3 art. 11 §§ 4-5 read in every archived version; 5, 10, 7 and 10 years and the 15 and 25-year rules match |
| lk-a3c9531a-f6f1-4f5f-9f23-dcccc3b9f362.json | RESEARCH_REVIEWED | REG-019a5498 | RD 1 art. 15 read in full; register rules and EUR 500 per unit including VAT match |
| lk-a625e791-c6c6-407b-9579-a9d77fd49399.json | REJECTED | REG-019a5498 | Accurate, but of no use: a spent transitional rule for lessors of buildings, only for tax chargeable before 1 January 2019 and settled in the 2019 returns |
| lk-ad13d54f-21bf-4522-8020-cecfd08d380e.json | RESEARCH_REVIEWED | REG-019a5498 | RD 1 art. 1 read in full with art. 20 § 2; duty to invoice private customers for immovable work matches |
| lk-ae1a0087-f6ee-4f2f-a0e1-3b91bfc8b765.json | RESEARCH_REVIEWED | REG-019a5498 | RD 1 annex II read in full; the grids named match, including 45 and 87 for arts. 20-20ter |
| lk-ae2bd6ae-5a10-48a7-99de-e0feec2c9b80.json | RESEARCH_REVIEWED | REG-019a5498 | RD 1 art. 10 read in full; purchase document and its exception match |
| lk-b3f692bb-47d6-4585-8a61-9e3d38dbeac5.json | RESEARCH_REVIEWED | REG-019a5498 | RD 1 art. 9 read in full; customer's own document, self-billing exception and the 15th-day deadline match |
| lk-b68e7a09-68b0-43c6-a185-755829fa64f7.json | RESEARCH_REVIEWED | REG-019a5498 | RD 3 art. 18bis §§ 5-7 read with §§ 1-4; acknowledgement, refusal as a power and dates match; one ambiguous phrase kept in the source wording |
| lk-c0332389-1c02-4a20-803d-6cf748788e47.json | RESEARCH_REVIEWED | REG-019a5498 | RD 3 art. 18bis §§ 3-4 read with § 1 and art. 14 § 2; missed notification and ending match |
| lk-c2469084-dcf0-4553-b949-e02e568f41a6.json | RESEARCH_REVIEWED | REG-019a5498 | RD 3 arts. 19-21 read in full; revision between sectors and fractions match, Minister's role as a power |
| lk-c4a31f43-af74-4637-996c-a7a5572ca6df.json | RESEARCH_REVIEWED | REG-019a5498 | RD 1 art. 14 §§ 1-2 read with §§ 3-6; the three registers match |
| lk-c4db21de-c974-4662-9163-303c64c1bd3b.json | RESEARCH_REVIEWED | REG-019a5498 | RD 1 art. 17 §§ 1-4 read with § 5; 20th day, 25th day, EUR 2,500,000 and the correction rule match |
| lk-c848b3ce-0bb0-466d-9312-39d4b8b84f54.json | RESEARCH_REVIEWED | REG-019a5498 | RD 3 art. 21bis § 1 read with §§ 2-4; stated as a right ("kan"), fractions and inventory condition match |
| lk-d77e4a19-48b0-4b57-9d02-7cb14afe8cef.json | RESEARCH_REVIEWED | REG-019a5498 | RD 1 arts. 3-4 § 1 read with §§ 2-4; invoice by the 15th day of the next month matches |
| lk-e6d58853-39ea-448a-8ed0-7d37ff3eda99.json | RESEARCH_REVIEWED | REG-019a5498 | RD 3 art. 11 §§ 1-3 read in every archived version; fractions per version match |
| lk-f29bf17a-351c-480d-be8d-daf55b620ea2.json | RESEARCH_REVIEWED | REG-019a5498 | RD 3 art. 21quater read in full; matches, applies only where the company lets or takes over a building let with VAT |

### Left proposed

None.

### Rejected

- `lk-a625e791-c6c6-407b-9579-a9d77fd49399.json` (royal decree no. 3 art. 21ter): the reading is accurate, but the article is a spent transitional rule. It only covers tax that became chargeable before 1 January 2019, for lessors of buildings under VAT Code art. 44, § 3, 2°, d), and was settled in the 2019 returns. It is of no use to a company running Flie.

### Notes

- **One quote is short of its claim, not corrected.** In `lk-43e04a97` the timing claim "§ 4 replaced from 1 January 2024" cites e12, which names the amending decree but stops before the date; the date ("01.01.2024 (Art. 36, alinéa 1er, AR 17.12.2023))") is on the next line of the same passage, p-462a347aad2c7a07d37d9e1e. The claim is right. The file was left unchanged because a correction needs a second opinion that points to `p1-051-070-decisions.md`, which does not exist yet, and the check refuses a missing report.
- **Narrow applicability.** Five propositions on deduction by actual use and on a change from exempt to taxable (`lk-305f7faf`, `lk-b68e7a09`, `lk-c0332389`, `lk-c2469084`, `lk-c848b3ce`) apply only to a company with both deductible and non-deductible operations; `lk-f29bf17a` only where the company lets or takes over a building let with VAT; `lk-69437b11` only for sales without an invoice. The review notes say so.
- **Same articles in earlier propositions.** Many of these restate rules that batch P1-067 read from another archived copy (pairs listed in the second-opinion report). The readings agree; these are reviewed on their own merits and nothing was merged or deleted here.
- **Register choice.** The three propositions on how long VAT documents are kept (`lk-2546ea74`, `lk-8c3f6418`, `lk-63fda475`) are recorded under REG-5a30188b; all others under REG-019a5498.
- **Check.** `python3 scripts/legal-review.py check` exits 1, on files outside this list: 16 propositions carry a second opinion whose report (`p1-051-070-decisions.md`) is not in the repository yet. The 35 files of this list validate without error when checked one by one with the same `validate` function (34 RESEARCH_REVIEWED, 1 REJECTED), and all pass `prettier --check`.

## Review decisions, list-069-070 (25 propositions)

The list covers 25 propositions from batches P1-069 and P1-070, all drawn from the FisconetPlus collection of VAT royal decrees (source `vat-royal-decrees-fisconet-collection-2026-02`, an unofficial coordination, secondary source): royal decrees no. 3, 4, 7, 8, 10, 14, 15, 18, 19, 20, 23, 41, 44, 56 and 58. For each one I read the JSON, every cited passage with `legal-index.py`, the neighbouring paragraphs the claims depend on, the rubric and table headings in the PDF text for royal decrees no. 20 and no. 41, and register entry REG-019a5498 (structured invoicing, tax and payment), the only register ID on all 25. No file content was changed; only the review record was written. Reviewed by Fable against the saved texts, not legal advice.

| File | Decision | Register | Reason |
|---|---|---|---|
| lk-021841b3-b280-41bf-a585-b52795f6cd1c.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | Read royal decree no. 4 art. 8/1 §§ 1 to 3 and royal decree no. 10 art. 2 in the FisconetPlus collection; the provision-account entry, the EUR 2.50 and EUR 50 amounts, the bank-details rule and the § 3 reservation are quoted as written, and they concern any company that files periodic VAT returns with a credit. |
| lk-06fb7ff5-6abb-43d3-a52f-6e9fe93c9496.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | Read royal decree no. 7 arts. 5 §§ 1 and 3 to 5, 7 § 2 and 45; the authorisation, its three conditions, the one-month decision and the possible cash deposit are quoted as written and stated as possibilities, and they concern a company that imports tools or materials from outside the EU. |
| lk-1af2efda-2c47-43b9-ad74-e0cc497d7367.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | Read royal decree no. 4 arts. 6, 9 § 1, 13 and 14; the three-calendar-year periods, proof of payment, forfeiture and repayment are quoted as written and the minister's relief is kept as a power; it is background on VAT restitution for a company and its customers. |
| lk-3046470d-fa43-495b-98fe-9f0ebae82cef.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | Read royal decree no. 8 arts. 1 and 2; rounding to the cent per document or per item or rate, the separate rule for structured e-invoices and the extension to deductible shares and restitutions are quoted as written, and they apply to any VAT amount a company puts on an invoice. |
| lk-5b9b6b27-4d96-4ce9-b91d-a28bca6e3583.json | REJECTED | REG-019a5498-2f02-43db-8529-6529811af2ee | Read royal decree no. 7 art. 27 §§ 1 to 3; the text is quoted correctly, but the exemption is only for public institutions and approved charitable bodies importing disaster relief, so it is of no use to a construction or field-service company running Flie. |
| lk-6efe058e-ee2b-4a8a-980c-2b784465b959.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | Read royal decree no. 3 arts. 12 to 17; the prorata fraction, the prior notification, the yearly communication with a calculation sheet and the ten per cent exemption with its exception and waiver are quoted as written; it applies only to a company with both deductible and non-deductible operations. |
| lk-a2f61162-7535-4d5e-ac15-74ecb3a7e5a8.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | Read royal decree no. 10 arts. 1, 2, 3 and 7bis; the start declaration and its contents, the one-month change and stop declarations, the art. 44 exemption and the Crossroads Bank rule are quoted as written, and they apply to every VAT-registered company. |
| lk-aeb0a3bf-66fb-41ce-b6bd-a47a396df681.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | Read royal decree no. 15 arts. 14 to 18 and 20; the two-year notification period, the valuation date of 1 January of the year of occupation and the counter-request are quoted as written, and they concern the valuation of immovable works a contractor supplies on a new building. |
| lk-b0359b09-0c1d-498d-8475-8036f02a1a57.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | Read royal decree no. 14 arts. 1, 2, 4 and 5; the deduction only with the special declaration and the invoices in hand, the refund and the three-calendar-year fallback are quoted as written; it concerns a contractor's client who occasionally sells a new building and needs the construction invoices. |
| lk-b2b28f6c-66dd-4ec8-a73c-0edced40ec29.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | Read royal decree no. 7 art. 19 §§ 1 and 3 to 6; the twelve-month use and import periods, the same-use and non-exempt-activity conditions and the exclusions are quoted as written; it applies only to a business that moves its equipment from outside the EU, which is rare. |
| lk-d585f6e6-3fb0-4973-a90c-8367aad92561.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | Read royal decree no. 18 arts. 1, 2, 3, 5 § 2, 6 and 7; the invoice reference in the export declaration, the documents to keep, the buyer's receipt and the extension to work on movable goods are quoted as written; it applies only when a company sells or works on goods exported outside the EU. |
| lk-fcfaffc0-65ac-4044-bf27-5381cf811a6f.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | Read royal decree no. 4 arts. 1, 3, 4 and 7; the rectifying document, the register, the literal mention on the customer's copy, the repayment where the customer owed the VAT and the register sanction are quoted as written, and they apply to any company that corrects an issued invoice. |
| lk-fd5ee7e8-f6a5-4a96-9583-76923d8876f1.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | Read royal decree no. 15 arts. 1, 2 § 1, 3, 8, 12 and 13; the two-year periods, the valuation date, the registered copies, the one-month court challenge and the one-eighth cost rule are quoted as written; it concerns buildings sold with VAT, which a construction company may sell, and the same procedure applies to immovable works. |
| lk-1047a272-376a-499f-8d51-6bd4d2dc9235.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | Read table A rubrics XXXI § 1, XXXII § 1 and XXXIII § 1 of royal decree no. 20 in the FisconetPlus collection; the French invoice statement, the one-month contest period and the release of the contractor absent collusion are quoted as written, and they apply to a contractor invoicing these works at 6%. |
| lk-2fafc2ef-cb8f-44a6-b871-ed64f6fb2c4e.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | Read the annex to royal decree no. 44, section 2, I, points A and B and the collection's note on point C; the amounts and maxima per invoice are quoted as printed and what lies outside the passage is not claimed; it applies to any company that issues invoices. |
| lk-3b74382c-b0e1-44fd-80ab-e0ed56b75e4d.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | Read royal decree no. 19 art. 5 §§ 1, 3 and 5; the ten per cent tolerance, the 15 December notification, the exclusion from the first operation and the option and return dates are quoted as written, and they apply to a small company that uses the VAT exemption scheme. |
| lk-45ca6d64-1443-413f-ac06-ab595710e50f.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | Read royal decree no. 41 art. 1 and the cited rows and notes of table G; the table for each offence, the exclusion for intent to evade tax and notes 8 to 10 are quoted as written, and they are background on the VAT fines a company risks. |
| lk-4b19b7c2-be87-4f77-a220-c2fc533f47f5.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | Read royal decree no. 23 art. 1 §§ 1 and 2; the filing before 31 March, the three items per customer, the excluded customers, the nil notification and the invoice-only rule are quoted as written, and they apply to a company with VAT-registered customers. |
| lk-6807eb91-0481-43fd-b0e1-6a09fc8923b6.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | Read royal decree no. 19 arts. 4 § 1 and 6 § 1; the revision on entry, the possible deduction by revision on exit and the fifth, fifteenth or twenty-fifth reduction per year are quoted as written, and they apply to a small company that changes VAT regime. |
| lk-6d1eb976-47c2-4487-90ed-9c6029844387.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | Read royal decree no. 19 art. 3 § 1; the prior notification with the start declaration, the likelihood condition, the indefinite effect and the fifteen working days are quoted as written, and they apply to a small company that starts under the VAT exemption scheme. |
| lk-7fe2e361-380a-41c6-acb6-0602f6459294.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | Read royal decree no. 56 arts. 24 § 1, 26 and 27; the contents of the request, the 30 September deadline and the four cases where the request is not forwarded are quoted as written; it applies to a company that pays VAT in another member state, for example when working abroad. |
| lk-99edbac4-62e1-47e8-894f-c93a9328aa33.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | Read royal decree no. 23 arts. 1 § 3, 2 and 4; electronic filing and its exemption, the paper form, the three-month rule and the intra-Community declaration are quoted as written, and they apply to a company that files the annual customer listing. |
| lk-a55fcf40-d233-499e-b897-16f38378f7e1.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | Read the annex to royal decree no. 44, section 1, IV, 1; the amounts, minima and maxima for a late, incomplete or wrong customer listing are quoted as printed in the table, and they concern a company that must file that listing. |
| lk-a5663e1e-d5b6-4cff-9dea-b06e870511a7.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | Read royal decree no. 58 art. 2 and its heading; electronic communication, the two exemptions and the paper form are quoted as written; the duty is the owner's, so it concerns a company that owns a new building or whose client asks it for the invoiced works. |
| lk-e9297f93-8386-4e3d-85b8-6c656bc67468.json | RESEARCH_REVIEWED | REG-019a5498-2f02-43db-8529-6529811af2ee | Read royal decree no. 19 art. 3 § 2 in full; the request dates, the effect dates, the turnover statement and the two-year condition for a start during the year are quoted as written, and they apply to a small company that enters the VAT exemption scheme. |

### Left proposed

None.

### Rejected

- lk-5b9b6b27-4d96-4ce9-b91d-a28bca6e3583.json: royal decree no. 7 art. 27 is quoted correctly, but the exemption is only for public institutions and approved charitable bodies importing disaster relief. A construction or field-service company cannot be the importer under it, so it is of no use to a company running Flie.

### Notes

- lk-b2b28f6c (equipment imported when a business moves from outside the EU) and lk-d585f6e6 (proof of export) are rarely relevant but can apply to a company, so they were reviewed and not rejected.
- lk-3046470d and lk-6efe058e partly repeat propositions from dedicated sources; their limitations say so.
- `python3 scripts/legal-review.py check` exited 0 with no error lines.
