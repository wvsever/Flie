# Blind review bundle

Other reviewers' conclusions (`review`, `secondOpinions`) are removed. Do not open `docs/legal-knowledge/review/results/` or `docs/legal-knowledge/research-results/` for these IDs before your own assessment is written. Digest-bearing claims and limitations remain intact and may contain prior reviewer commentary; never attest blindness after seeing such conclusions.

## Checks run by the orchestrator

The orchestrator ran these corpus checks at the base commit. Copy the entries unchanged into the result's `checks` array and do not run the two checks yourself.

```json
[
 {
  "command": "python3 scripts/legal-review.py check --blind",
  "result": "PASS",
  "kind": "EVIDENCE",
  "seconds": 10.1,
  "detail": "run by the remote factory executor at 50c1c711fba127848c9c63296472d5d099a4ad16"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.4,
  "detail": "run by the remote factory executor at 50c1c711fba127848c9c63296472d5d099a4ad16"
 }
]
```

## lk-8e96ee32-b28b-4cc0-a92c-d8ffc8ae219e

- inputSha256: `501a446a540230b068ad498583db000e539620e6c6f9241a04cb05c48bd4e410`
- dependencyDigests: `{}`
- passages: annual-holidays-royal-decree-1967/p-0fb7dea9cf960da2579317a2 (context), annual-holidays-royal-decree-1967/p-1a6b6819cf7134e8e15dd991 (cited), annual-holidays-royal-decree-1967/p-58dd5f4cd45ca801a01a3195 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8e96ee32-b28b-4cc0-a92c-d8ffc8ae219e","kind":"deadline","title":"Royal decree 30 March 1967 art. 64, 1° to 5°: holiday must be granted within twelve months after the service year, with a guaranteed one-week block and two (under-18: three) continuous weeks between 1 May and 31 October","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-1a6b6819cf7134e8e15dd991","quote":"Navolgende regels zijn van toepassing zowel voor de collectieve maatregelen als voor de individuele akkoorden :"},{"id":"e2","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-1a6b6819cf7134e8e15dd991","quote":"de vakantie moet worden toegekend binnen de twaalf maanden die op het einde van het vakantiedienstjaar volgen;"},{"id":"e3","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-1a6b6819cf7134e8e15dd991","quote":"wanneer het om gezinshoofden gaat, wordt de vakantie bij voorkeur toegekend tijdens de schoolvakantie;"},{"id":"e4","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-1a6b6819cf7134e8e15dd991","quote":"een ononderbroken vakantieperiode van een week moet in elk geval worden gewaarborgd;"},{"id":"e5","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-1a6b6819cf7134e8e15dd991","quote":"een ononderbroken periode van drie weken en van twee weken vakantie, moet tussen 1 mei en 31 oktober worden gewaarborgd respectievelijk aan de werknemers die geen 18 jaar oud zijn bij het verstrijken van het vakantiedienstjaar en aan de andere werknemers, behoudens andersluidend verzoek van de betrokkenen;"},{"id":"e6","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-1a6b6819cf7134e8e15dd991","quote":"indien mogelijk dienen deze vakantiedagen opgenomen te worden tijdens de periodes van afnemende aktiviteit, of naar aanleiding van gewestelijke, plaatselijke of andere feestdagen;"},{"id":"e7","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-1a6b6819cf7134e8e15dd991","quote":"(1)<KB 2013-08-30/31, art. 9, 051; Inwerkingtreding : 01-01-2013>"},{"id":"e8","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-1a6b6819cf7134e8e15dd991","quote":"<KB 9-4-1975, art. 8>"}],"actor":{"text":"Employers and workers, for both collective measures and individual agreements on holiday dates.","evidenceIds":["e1"]},"action":{"text":"Holiday must be granted within the twelve months after the end of the holiday service year, respecting the continuity guarantees.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Heads of family preferably get holiday during school holidays.","evidenceIds":["e3"]},{"text":"Holiday beyond the first two or three weeks should preserve production time, if possible during slack periods or around regional, local or other holidays.","evidenceIds":["e6"]}],"exceptions":[{"text":"The 1 May to 31 October continuous period may be departed from at the request of the workers concerned.","evidenceIds":["e5"]}],"timing":[{"text":"Within twelve months after the end of the holiday service year (i.e. during the holiday year).","evidenceIds":["e2"]},{"text":"A continuous period between 1 May and 31 October.","evidenceIds":["e5"]}],"quantities":[{"text":"At least one uninterrupted week in any case; two continuous weeks (three for workers under 18 at the end of the service year) between 1 May and 31 October.","evidenceIds":["e4","e5"]}],"limitations":["Justel consolidated Dutch text of the royal decree of 30 March 1967 as archived (text updated to 18 October 2023). Amendments after that date, the current consolidated version, effective dates of each insertion and the authentic Belgian Official Gazette publication were not verified.","Research proposition only, not legal advice; empty arrays do not establish absence of conditions or exceptions. No executable rule.","Carry-over of up to 24 months (1°/1) and the half-day rule (6°) are in separate propositions. For Flie, these are candidate warnings in the office's holiday planning view, not blocks; a legal rule may only become a block with owner approval (AGENTS.md). Collective construction holidays (art. 63) normally provide the summer block; not verified for a given year."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2013-01-01","evidenceIds":["e7","e8"],"note":"Later than needed. Art. 64, 1° to 5° of the royal decree of 30 March 1967 is older, but Justel gives no start date for the wording of 5° (royal decree of 9 April 1975). 1 January 2013 is the date of the first dated amendment of the article; it changed only 6°, so the quoted items applied in this wording at the latest then. The later addition of 1°/1 (carry-over, first applied to holiday year 2024) leaves 1° unchanged and is in a separate record."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-1f161aa2-3220-4a8b-989a-ada973200ea3

- inputSha256: `b9ceb27c64d7f1baa721162339b8daf013da0c77020c8dd203786f69f041030c`
- dependencyDigests: `{}`
- passages: cao-deposit-notice-2026-04-23/p-97c22ac8b0fdcb6374cbc68c (context), cao-deposit-notice-2026-04-23/p-35ca40bb0667cdf436a7123d (cited), cao-deposit-notice-2026-04-23/p-693ed3ac2732522e6efd4ae0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1f161aa2-3220-4a8b-989a-ada973200ea3","kind":"reference","title":"Deposit notice (2026) identifies PC 100 agreement 199077 on the minimum hourly wage for manual workers from 1 January 2026","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"cao-deposit-notice-2026-04-23","passageId":"p-35ca40bb0667cdf436a7123d","quote":"AANVULLEND PARITAIR COMITE VOOR DE WERKLIEDEN\nCollectieve arbeidsovereenkomst gesloten op 03/03/2026, neergelegd op 17/03/2026 en geregistreerd op 07/04/2026.\n- niet van toepassing op :"},{"id":"e2","sourceId":"cao-deposit-notice-2026-04-23","passageId":"p-35ca40bb0667cdf436a7123d","quote":"- arbeiders die tewerkgesteld zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitend gezag van de vader, de moeder of van de voogd\n- onderwerp : Minimumuurloon\n- vervanging van overeenkomst nummer 175235 van 21/06/2022\n- geldigheidsduur : m.i.v. 01/01/2026, voor onbepaalde duur\n- registratienummer : 199077/CO/1000000."},{"id":"e3","sourceId":"cao-deposit-notice-2026-04-23","passageId":"p-35ca40bb0667cdf436a7123d","quote":"- onderwerp : Wijziging van de cao van 20 oktober 2017 betreffende de koopkracht - jaarlijkse premie\n- wijziging van overeenkomst nummer 142983 van 20/10/2017\n- geldigheidsduur : m.i.v. 01/01/2026, voor onbepaalde duur\n- registratienummer : 199078/CO/1000000."},{"id":"e4","sourceId":"cao-deposit-notice-2026-04-23","passageId":"p-35ca40bb0667cdf436a7123d","quote":"- geldigheidsduur : m.i.v. 01/01/2026, voor onbepaalde duur\n- registratienummer : 199077/CO/1000000."},{"id":"e5","sourceId":"cao-deposit-notice-2026-04-23","passageId":"p-35ca40bb0667cdf436a7123d","quote":"- geldigheidsduur : m.i.v. 01/01/2026, voor onbepaalde duur\n- registratienummer : 199078/CO/1000000."}],"actor":{"text":"PC 100 auxiliary joint committee for manual workers (workers whose employer falls under no specific joint committee).","evidenceIds":["e1"]},"action":{"text":"The notice identifies agreement 199077 of 3 March 2026 on the minimum hourly wage, replacing 175235 of 21 June 2022, and 199078 amending the 2017 purchasing-power annual premium agreement.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"199077 does not apply to workers in a family undertaking where usually only relatives work under the exclusive authority of the father, mother or guardian.","evidenceIds":["e2"]}],"timing":[{"text":"199077: indefinite validity from 1 January 2026.","evidenceIds":["e2"]}],"limitations":["Research package rq-eb5b667d2ebdf53f20b3d1865a908e75; Belgian Official Gazette notice of 23 April 2026 (NUMAC 2026201144, per the source manifest) listing deposited collective agreements under art. 25 of the Act of 5 December 1968. A deposit notice (CAO deposit notice) records subject, dates, scope and registration number; it is not the text of the collective agreement.","Whether the agreement is generally binding by royal decree, its full content, later amendments, current applicability and effective period are unverified; the stated validity is the notice's summary only. Under art. 26 of the 1968 Act normative clauses of a joint-committee agreement apply 15 days after the notice (not verified for this entry).","Only relevant for a field-service employer whose manual workers fall under PC 100 rather than PC 124 or another committee; committee classification is not verified. The wage amount is not in the notice.","No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e4","e5"],"note":"Start of validity of agreements 199077 and 199078 according to the official deposit notice. Both were concluded on 3 March 2026 and so start with retroactive effect. The agreement texts are not archived, and whether and from when they bind employers outside the signatory organisations was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"Concluded for an indefinite period according to the deposit notice; later amendments or notice of termination not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-2ea600c0-942b-45ed-8db8-b2770dcc9c5e

- inputSha256: `8011ba9464de12f5114e47259f74b3dfe2f789a83e38c43e1e7560baadc943a7`
- dependencyDigests: `{}`
- passages: cao-deposit-notice-2026-04-23/p-84e7a997708db3c0f5b5373e (context), cao-deposit-notice-2026-04-23/p-c4ed2da57cb0153f1f146da6 (cited), cao-deposit-notice-2026-04-23/p-6d2c84fc3e7501fffe8a074b (context), pc124-cao-2026-03-19-meal-vouchers/p-6ff802cbccae0be6559a8738 (context), pc124-cao-2026-03-19-meal-vouchers/p-070263b7ddaf80b02f649dce (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-2ea600c0-942b-45ed-8db8-b2770dcc9c5e","kind":"reference","title":"PC 124 deposit notice (2026) identifies agreement 199088: meal vouchers and repeal of sectoral eco-vouchers, excluding students and flexi-job workers","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"cao-deposit-notice-2026-04-23","passageId":"p-c4ed2da57cb0153f1f146da6","quote":"PARITAIR COMITE VOOR HET BOUWBEDRIJF\nCollectieve arbeidsovereenkomst gesloten op 19/03/2026, neergelegd op 25/03/2026 en geregistreerd op 07/04/2026.\n- niet van toepassing op :\n- Studenten en arbeiders tewerkgesteld in het kader van een flexi-jobarbeidsovereenkomst\n- onderwerp : Toekenning van maaltijdcheques en opheffing van de sectorale ecocheques\n- opheffing van overeenkomst nummer 181687 van 26/06/2023\n- geldigheidsduur : m.i.v. 01/04/2026, voor onbepaalde duur\n- registratienummer : 199088/CO/1240000."},{"id":"e2","sourceId":"cao-deposit-notice-2026-04-23","passageId":"p-c4ed2da57cb0153f1f146da6","quote":"- geldigheidsduur : m.i.v. 01/04/2026, voor onbepaalde duur\n- registratienummer : 199088/CO/1240000."},{"id":"e3","sourceId":"pc124-cao-2026-03-19-meal-vouchers","passageId":"p-070263b7ddaf80b02f649dce","quote":"komst treedt in werking op 1 april 2026."}],"actor":{"text":"PC 124 joint committee for the construction industry.","evidenceIds":["e1"]},"action":{"text":"The notice identifies agreement 199088 of 19 March 2026 granting meal vouchers and repealing the sectoral eco-vouchers, and repealing agreement 181687 of 26 June 2023.","evidenceIds":["e1"]},"exceptions":[{"text":"Not applicable to students and workers employed under a flexi-job contract.","evidenceIds":["e1"]}],"timing":[{"text":"Indefinite validity from 1 April 2026.","evidenceIds":["e1"]}],"limitations":["Research package rq-eb5b667d2ebdf53f20b3d1865a908e75; Belgian Official Gazette notice of 23 April 2026 (NUMAC 2026201144, per the source manifest) listing deposited collective agreements under art. 25 of the Act of 5 December 1968. A deposit notice (CAO deposit notice) records subject, dates, scope and registration number; it is not the text of the collective agreement.","The agreement text itself is now archived and read (pc124-cao-2026-03-19-meal-vouchers, 9 December 2026): it ends the 2023 sector eco-cheque agreement 181687 on 31 March 2026, with a last grant in May 2026 for 1 April 2025 to 31 March 2026 (lk-30cb5482-0dde-44c4-8039-0b2ab66c28fa), and introduces or raises meal vouchers from 1 April 2026 (lk-ed9c1317-4a97-4e9a-b129-df522db1d617). Whether it is generally binding by royal decree remains unverified. Under art. 26 of the 1968 Act normative clauses of a joint-committee agreement apply 15 days after the notice (not verified for this entry).","The Gazette notice of 17 August 2026 lists agreement 200904 implementing 199088 (see proposition lk-a8c03d1f-31c9-4c12-8d35-af3754bce2cc). Voucher amounts and conditions not in the notice.","The repealed agreement 181687 of 26 June 2023 granted EUR 115 a year (reference period April-March, grant in May) and had been made generally binding by royal decree of 12 September 2024 (Gazette 7 October 2024); both are archived (pc124-cao-2023-06-26-eco-cheques, pc124-eco-cheques-binding-royal-decree-2024-09-12) and summarised in lk-30cb5482-0dde-44c4-8039-0b2ab66c28fa.","No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-04-01","evidenceIds":["e2","e3"],"note":"Art. 21 of agreement 199088 of 19 March 2026: in force on 1 April 2026; the deposit notice gives the same date. The older eco-voucher agreement 181687 ended on 31 March 2026, with a last grant in May 2026. Whether the agreement is generally binding by royal decree was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"Concluded for an indefinite period; later amendments or notice of termination not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-31d9f301-4c14-4917-a7f6-a0544345db0b

- inputSha256: `95b6b00089af9ea98c852ab1ee9161b2b2ac98d5517f5e26b9091be23efa171b`
- dependencyDigests: `{}`
- passages: cao-deposit-notice-2026-04-23/p-f1c2cef976fdd4e8592bfae4 (context), cao-deposit-notice-2026-04-23/p-9826725a4a6b2df2609045f3 (cited), cao-deposit-notice-2026-04-23/p-0f3684be46b33186f3665cc8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-31d9f301-4c14-4917-a7f6-a0544345db0b","kind":"reference","title":"Deposit notice (2026) identifies National Labour Council agreement 43/18 amending CAO 43 on the guaranteed average minimum monthly income from 1 April 2026","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"cao-deposit-notice-2026-04-23","passageId":"p-9826725a4a6b2df2609045f3","quote":"NATIONALE ARBEIDSRAAD\nCollectieve arbeidsovereenkomst gesloten op 24/03/2026, neergelegd op 30/03/2026 en geregistreerd op 31/03/2026."},{"id":"e2","sourceId":"cao-deposit-notice-2026-04-23","passageId":"p-9826725a4a6b2df2609045f3","quote":"- werknemers van 18 jaar of ouder die normale voltijdse arbeidsprestaties verrichten krachtens een arbeidsovereenkomst"},{"id":"e3","sourceId":"cao-deposit-notice-2026-04-23","passageId":"p-9826725a4a6b2df2609045f3","quote":"- werknemers van 18, 19 en 20 jaar die tewerkgesteld zijn op grond van een overeenkomst voor tewerkstelling van studenten"},{"id":"e4","sourceId":"cao-deposit-notice-2026-04-23","passageId":"p-9826725a4a6b2df2609045f3","quote":"- onderwerp : cao 43/18 - Wijziging van de cao 43 van 2 mei 1988 betreffende de waarborg van een gemiddeld minimummaandinkomen\n- wijziging van overeenkomst nummer 020666 van 02/05/1988\n- geldigheidsduur : m.i.v. 01/04/2026, voor onbepaalde duur\n- registratienummer : 198963/CO/3000000."},{"id":"e5","sourceId":"cao-deposit-notice-2026-04-23","passageId":"p-9826725a4a6b2df2609045f3","quote":"- geldigheidsduur : m.i.v. 01/04/2026, voor onbepaalde duur\n- registratienummer : 198963/CO/3000000."}],"actor":{"text":"National Labour Council (cross-sector), for employees aged 18 or over working normal full-time hours under an employment contract.","evidenceIds":["e1","e2"]},"action":{"text":"The notice identifies CAO 43/18 of 24 March 2026 amending CAO 43 of 2 May 1988 on the guaranteed average minimum monthly income.","evidenceIds":["e1","e4"]},"conditions":[{"text":"Employees aged 18 or older performing normal full-time work under an employment contract.","evidenceIds":["e2"]}],"exceptions":[{"text":"Not applicable to employees aged 18, 19 and 20 employed under a student employment contract.","evidenceIds":["e3"]}],"timing":[{"text":"Indefinite validity from 1 April 2026; registered 31/03/2026 as 198963/CO/3000000.","evidenceIds":["e4"]}],"limitations":["Research package rq-eb5b667d2ebdf53f20b3d1865a908e75; Belgian Official Gazette notice of 23 April 2026 (NUMAC 2026201144, per the source manifest) listing deposited collective agreements under art. 25 of the Act of 5 December 1968. A deposit notice (CAO deposit notice) records subject, dates, scope and registration number; it is not the text of the collective agreement.","Whether the agreement is generally binding by royal decree, its full content, later amendments, current applicability and effective period are unverified; the stated validity is the notice's summary only. Under art. 26 of the 1968 Act normative clauses of a joint-committee agreement apply 15 days after the notice (not verified for this entry).","Cross-sector minimum; sector wage scales (PC 124) are normally higher. Amounts not in the notice; whether CAO 43/18 is generally binding is not verified.","No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-04-01","evidenceIds":["e5"],"note":"Start of validity of agreement 43/18 of the National Labour Council according to the official deposit notice. The agreement text is not archived, and whether and from when it is generally binding by royal decree was not checked. Agreement 43 itself dates from 2 May 1988."},"applicationUntil":{"status":"OPEN_ENDED","note":"Concluded for an indefinite period according to the deposit notice; later amendments or notice of termination not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6269f266-f26d-419c-bed4-074fe42cdc1a

- inputSha256: `49ad51de6a17cdd741c21a8677d07be7efe273ca2f8de803f744bfde5e068ee9`
- dependencyDigests: `{}`
- passages: chamber-55-3697-016/p-6f1e437d7a7b659584568368 (context), chamber-55-3697-016/p-4307e124d7401a8f385d0332 (cited), chamber-55-3697-016/p-731628bbe9427abb932b7bc6 (context), chamber-55-3697-016/p-a66669a822ecf0bcc6a42ae7 (cited), chamber-55-3697-016/p-63dbac2ff78a45335d6b3d19 (context), chamber-55-3697-016/p-e7ee618b92314c00ff015a8b (cited), chamber-55-3697-016/p-169532ea13f046bce463d23d (cited), chamber-55-3697-016/p-fafef239d69172a4a4724e39 (context), chamber-55-3697-016/p-670b44710ce965783bc79c35 (context), chamber-55-3697-016/p-cfbc04ee146ef954f413a8fc (cited), chamber-55-3697-016/p-10da2878bd40374dde5947e0 (context), chamber-55-3697-016/p-8c83d87bf8b9a7f4a7eb2a2a (context), chamber-55-3697-016/p-c6f861203debf6a589c6288b (cited), chamber-55-3697-016/p-28253fe061a8c8c6475fb8fc (context), royal-decree-38-1967/p-d12402609870d65fa559f543 (context), royal-decree-38-1967/p-d1fd1bc5f33efbce48d7361d (cited), royal-decree-38-1967/p-216aaa164670f6e799492f67 (context), royal-decree-38-1967/p-a8382f1f93e77579d87b517e (context), royal-decree-38-1967/p-b318df032fa7a5a808cf9e5c (cited), royal-decree-38-1967/p-2568cc1f49a6be9966f4b97e (context), royal-decree-38-1967/p-598ed73ca5f65638c93131da (cited), royal-decree-38-1967/p-14a69a76698aa81f86c18665 (context), programme-act-2023-12-22/p-9456777709dcfcc56f039770 (context), programme-act-2023-12-22/p-c9a192b1149e2e4c883e550f (cited), programme-act-2023-12-22/p-5294aead765ac16d3fcd1313 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6269f266-f26d-419c-bed4-074fe42cdc1a","kind":"obligation","title":"Bill text: 15% withholding for RSVZ on payments to contractors listed with self-employed social debts","actor":{"text":"Principal (opdrachtgever) paying a contractor, and a contractor paying a subcontractor, for works within article 30bis, § 1, 1°, a), of the Act of 27 June 1969.","evidenceIds":["e1","e4","e9"]},"action":{"text":"At the payment, withhold 15% of the amount owed, excluding VAT, and pay it to the national institute for the self-employed (RSVZ/INASTI) under modalities set by the King.","evidenceIds":["e2","e3","e4"]},"conditions":[{"text":"At the moment of payment the public RSVZ database shows that the payee has social debts within the meaning of the new article 15/1 of royal decree no. 38.","evidenceIds":["e5","e6"]}],"exceptions":[{"text":"Not applicable to a principal who is a natural person having the works carried out for strictly private purposes.","evidenceIds":["e7"]},{"text":"Amounts are not counted as social debts where, among other things, they do not exceed a base amount of EUR 558.55 (indexed), are covered by a duly respected payment plan, or where the debtor already has a debt under articles 30bis or 30ter of the Act of 27 June 1969 and under article 55 of the recovery code.","evidenceIds":["e8","e10","e11","e12"]}],"timing":[{"text":"Withholding and payment are due at the time of each payment; the chapter enters into force on a date set by the King and at the latest 1 July 2024 according to the bill text.","evidenceIds":["e2","e13"]}],"quantities":[{"text":"15% of the amount owed excluding VAT.","evidenceIds":["e2","e3"]},{"text":"Debt threshold base amount EUR 558.55, indexed annually; the King may raise it to at most EUR 5,000.","evidenceIds":["e10","e14"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Parliamentary document DOC 55 3697/016 (draft Programme Act, text adopted by the committees, 18 December 2023) is preparatory work, not law; check the adopted Programme Act of 22 December 2023 as published in the Belgian Official Gazette and its current consolidated version, including later amendments.","Cross-check 2026-12-08: royal-decree-2024-07-17 art. 2, inserting art. 53bis/2 in the general regulation of 19 December 1967 (passage p-b9d6773462014da9695788aa), requires the withheld amount to be paid at the same time as the payment to the (sub)contractor and exclusively by transfer to the bank account of the RSVZ ('het Rijksinstituut'), with the information needed for allocation; arts. 53bis/3-53bis/4 (p-443122627e71cf3172e5c7c5) govern allocation to funds within 10 working days and refunds. Art. 3 (p-f0991cc899676379ce52ffa8) and the Justel header (p-2dd29c1cbcebe8f1d9358d0a, in force 1 July 2024) tie its commencement to Title 5 chapter 1 of the Programme Act of 22 December 2023. Current force not certified. Cross-check 2026-12-08: royal-decree-38-1967 (Justel consolidation to amendments published by 1 June 2026, copy dated 9 June 2026) notes give art. 15/1 (p-d1fd1bc5f33efbce48d7361d), art. 17bis §§ 1ter-1quinquies (p-c287c94742d6a704410f9234 notes, footnote 5) and arts. 23bis/1-23bis/3 (p-79e03f34c9e05ef215393aee, p-b0609055748760742e101aa4, p-d4fc40376c422faa2f6e736c) an entry into force of 1 July 2024 (Programme Act of 22 December 2023). The 30 October 2026 application date and the phased introduction come only from guidance (rsvz-withholding p-1240245f018e3618a0ddb72c, p-fc4f6ce8d1e9452c02bf26cd); whether any legal instrument sets them is unconfirmed: the text registered for one, rsvz-withholding-start-2026-10-30, has no copy and its existence is unconfirmed (NO_COPY, EXISTENCE_UNCONFIRMED). Current force not certified. (corrected after the Fable review of 2026-12-08)","The definitions (works, principal, contractor, subcontractor) and the database rules sit in passages assigned to other packages; they are cited here only as context.","Contradiction: royal-decree-2024-07-17 art. 53bis/2 (passage p-b9d6773462014da9695788aa) says the withheld amount is paid exclusively by transfer to the RSVZ's bank account, whereas RSZ guidance (rsz-withholding-faq-other p-978d12cecfdd5777c072eb8b) says the social part, including the RSVZ part, must be paid to the RSZ account 'Retenue Sociale Inhoudingen' and cannot be paid directly to the RSVZ. No archived amendment of art. 53bis/2 was found.","Cross-check 2026-12-08: no 50% overall cap appears in royal-decree-38-1967 (Justel consolidation to amendments published by 1 June 2026, copy dated 9 June 2026) art. 15/1 (passages p-2568cc1f49a6be9966f4b97e to p-d1fd1bc5f33efbce48d7361d) or in royal-decree-2024-07-17. The cap is stated in RSZ guidance (rsz-withholding-overview p-bd351af719a370b01b85c3c9; rsz-withholding-faq-other p-978d12cecfdd5777c072eb8b), which adds that the RSVZ status is sometimes (temporarily) 'neutralised' to stay within 50%; that neutralisation is the last indent of art. 15/1, § 1, 5° applied (see below). With the statutory rates of 35% (social-security-act-1969 art. 30bis, § 4, p-07a31f6a647d23be01194a45), 15% (recovery-code-art-55, p-0092b24d6492a5a0f04cfbbd) and 15% (art. 15/1, § 6), the possible combinations are 35, 15, 15, 50 (RSZ + tax), 50 (RSZ + RSVZ) and 30 (tax + RSVZ); the only combination above 50% (all three, 65%) is the one that indent removes (debtor with both a 30bis/30ter and an art. 55 Recovery Code debt, p-598ed73ca5f65638c93131da). The 50% maximum therefore follows from the archived texts, although no text states it as a cap. (corrected after the Fable review of 2026-12-08)","Cross-check 2026-12-08: check-inhoudingsplicht-service (p-da377294603a9bb0e83d0da3), the FOD Financiën and RSZ check-service page (not law, undated), names only FOD Financiën and/or RSZ as recipients of withheld amounts and refers to RSZ and RSVZ websites for social debts (p-cdd7d06a747d6d00ebdd8a10); this fits the RSZ guidance that the RSVZ part is paid through RSZ, but does not settle the conflict with royal-decree-2024-07-17 art. 53bis/2 (payment to the RSVZ account).","Cross-check 2026-12-08: dlpa-withholding-self-employed-2026-10-01 (DLPA law-firm article, undated; private-sector commentary, not law and not an official RSVZ, RSZ or FOD Financiën position; it carries less weight than their guidance and none against the law text) is headed 'from 1 October 2026' and its introduction says checks start then (p-a1c29d4f3fec3af9eb3cc400), but its 'Inwerkingtreding' paragraph (p-7c1d5dff22339172a4742dfb) says the system becomes operational on 1 October 2026, when RSVZ sends the first reminder letters, and that the first withholdings on invoices can be applied from 30 October 2026. securex-withholding-construction-cleaning-faq (Securex FAQ, last updated 19 August 2026, also private-sector guidance; p-4b0bfbb4c81384243efc60ed, p-435f3ea6af0f4039b1f7c748) says the same. Read in full, 1 October 2026 is the start of RSVZ's reminder letters and 30 October 2026 the first withholding date, which agrees with Embuild Antwerpen (embuild-antwerpen-rsvz-withholding-2026-10-30) and RSVZ guidance; only DLPA's heading and introduction put the withholding check at 1 October. No archived legal text states either date, and whether any instrument sets them is unconfirmed (rsvz-withholding-start-2026-10-30, NO_COPY, existence unconfirmed), so neither date is confirmed by law. (corrected after the Fable review of 2026-12-08)","Cross-check 2026-12-08: dlpa-withholding-self-employed-2026-10-01 (private-sector commentary, not law and not an official RSVZ, RSZ or FOD Financiën position; it carries less weight than their guidance and none against the law text; p-a1c29d4f3fec3af9eb3cc400, p-234261845802ecc2b5a7d0f5) says the 15% is 'doorgestort aan het RSVZ', that the online check gives the account number and payment reference for a red status, and advises paying the withholding first and the balance afterwards; securex-withholding-construction-cleaning-faq (p-a1d5522ba97ace5ef7908e48) says only that the amount is paid 'rechtstreeks aan de administratie'. Neither names the account, so neither settles the conflict between royal-decree-2024-07-17 art. 53bis/2 (RSVZ account) and the RSZ guidance (RSZ account), and as private commentary they weigh less than the RSZ guidance. DLPA's 'withholding first, balance afterwards' is advice; art. 53bis/2 (p-b9d6773462014da9695788aa) requires payment at the same time as the payment to the (sub)contractor.","Cross-check 2026-12-08: dlpa-withholding-self-employed-2026-10-01 (private-sector commentary, not law and not an official RSVZ, RSZ or FOD Financiën position; it carries less weight than their guidance and none against the law text; p-234261845802ecc2b5a7d0f5) also says total withholding across all regimes can never exceed 50% of the invoice excluding VAT and that the online check computes the applicable percentage. Its table of combined percentages is an image that is not in the archived text, so the archived copy gives no RSZ, RSVZ-combined or tax percentages. This is a second, weaker source for the guidance cap and gives it no legal basis. securex-withholding-construction-cleaning-faq covers only the RSVZ 15% (p-266c7570c01f528f4a137106) and does not mention the 50% cap or the payment account.","Cross-check 2026-12-08: two further guidance sources, not law, confirm the dates taken from RSVZ guidance. liantis-rsvz-withholding (Liantis social insurance fund page, Dutch; p-42e1640fab4bce60885bc4d4) says the measure was originally planned for 1 January 2026 and postponed to 1 October 2026, and that, given the steps of the mechanism (RSVZ establishes a social debt from 1 October 2026, warns the enterprise, a period to settle the debt follows), withholdings on invoices must be applied from 30 October 2026; it adds that the measure builds on the register of working partners and helpers introduced on 1 July 2024. oeccbb-inasti-withholding-2026-10-26 (OECCBB professional-body article of 26 October 2026, French; p-30d77c2f99fc61e4d60d94c2) says art. 15/1 was inserted by art. 65 of the Programme Act of 22 December 2023, that its entry into force was to be set by the King by 1 July 2024 at the latest, that application was deferred pending full roll-out of the register of working partners and helpers and then announced for 2026, that INASTI sends warning letters from 1 October 2026, monthly and preferably by eBox, and that INASTI gives 30 October 2026 as the start of withholdings; in OECCBB's own reading, because the withholding is assessed at payment, it covers payments made from that date, in principle including invoices issued earlier. OECCBB footnote 10 (p-9225c39e4c3c859b1bd8a4c6) states that the decree setting 30 October 2026 could not be identified when the article was written and that the date is the one INASTI communicated. Both sources are guidance: they confirm what RSVZ communicates, not a legal instrument; whether one sets the date is unconfirmed (rsvz-withholding-start-2026-10-30, NO_COPY, existence unconfirmed). Current force not certified. (corrected after the Fable review of 2026-12-08)","Cross-check 2026-12-08: liantis-rsvz-withholding (guidance, not law; p-f5c7e25726db037a69f898c1) says the principal withholds 15% of the invoice amount excluding VAT and pays it over to RSVZ, which passes it on to the (sub)contractor's social insurance fund, and that the application shows 15% (RSVZ debts only), 35% (RSZ debts) or 50% (both) in its 'Sociale zekerheid' section and computes the amount. oeccbb-inasti-withholding-2026-10-26 (guidance, not law; p-d082c6a7417e8b179ec0c412) says the base is 15% excluding VAT whether VAT is charged or reverse-charged (example: EUR 8,000 invoice, EUR 1,200 withheld, EUR 6,800 paid), paid at the same time as the invoice with the structured communication the online service generates, unique per withholding; INASTI then allocates the amounts among the funds and refunds any excess under chapter IIbis of the general regulation (royal-decree-2024-07-17). Neither names the bank account, so neither settles the conflict between royal-decree-2024-07-17 art. 53bis/2 (payment to the RSVZ account, p-b9d6773462014da9695788aa) and the RSZ guidance (payment through the RSZ account).","Cross-check 2026-12-08: news-rsvz-withholding-2026-09-28 (news.belgium.be publication of RSVZ's press release of 28 September 2026, the same text as rsvz-withholding-press-release-2026-09-28; guidance, not law) (p-f90ddb39f1584f59a7917a9b) says principals, contractors and subcontractors check before paying the invoice whether the co-contractor has self-employed social debts and, if so, withhold 15% of the invoice amount excluding VAT and pay it 'aan het RSVZ'; for a red status the check platform gives the information needed to make the payment (p-e4615daee3c18eaa21b435ab). This fits royal-decree-2024-07-17 art. 53bis/2 (payment to the RSVZ, p-b9d6773462014da9695788aa), but the press release names no bank account, so it does not settle the conflict with the RSZ guidance that the RSVZ part is paid through the RSZ account (rsz-withholding-faq-other p-978d12cecfdd5777c072eb8b); the law text governs. Current force not certified.","Note (Fable review 2026-12-08): whether any instrument sets 30 October 2026 is itself unconfirmed; the start instrument is unconfirmed rather than shown to be missing. On the archived texts art. 15/1 has been in force since 1 July 2024 (royal-decree-38-1967 p-d1fd1bc5f33efbce48d7361d); the § 6 duty arises only for a payee that the public database lists as a debtor at the time of payment (p-b318df032fa7a5a808cf9e5c); listing follows a notice and fifteen calendar days without settlement or payment plan (p-128cadafd96d426933a3f9ca); and RSVZ updates the database monthly 'chaque vendredi qui suit le dernier jeudi du mois' (inasti-withholding-fr p-69dc0b3e271b7290618c9d68; Dutch rsvz-withholding p-ce1e3209ab973ec87bfae7b9). 30 October 2026 is the Friday after the last Thursday (29 October) of October 2026, so with notices from 1 October 2026 it may simply be the first monthly publication of listed debtors, an operational date needing no deferring instrument; Liantis derives the date from those steps (liantis-rsvz-withholding p-42e1640fab4bce60885bc4d4) and OECCBB could not identify a decree (oeccbb-inasti-withholding-2026-10-26 p-9225c39e4c3c859b1bd8a4c6). The weekday match is an inference, not a text, and Liantis's 'uitgesteld' leaves open whether some decision postponed the start.","Cross-check 2026-12-09 (RSZ notice, web page and OpenAPI file; guidance and a technical contract, not law; rsz-withholding-contractors-clients-notice p-45b42e3806f7a33108c54560, p-3b47ea8befe15ace3cfdb5c0; rsz-withholding-billretainment-webservice-page p-e98e921627d5e7089f18a3f5; rsz-withholding-billretainment-rest-openapi-v2, no indexed passage, member 'billretainmentV2.1 extern.yaml'): RSZ counts RSVZ debts among the 'sociale schulden', returns one social percentage (0, 15, 35 or 50) and one structured communication, and has the whole social withholding paid to the RSZ account 'Retenue Sociale Inhoudingen' (BE76 6790 0001 9295). These are three further RSZ sources on the guidance side of the conflict with royal-decree-2024-07-17 art. 53bis/2 (payment exclusively to the RSVZ account). Guidance against law: the conflict remains unsettled, and no archived amendment of art. 53bis/2 was found.","Cross-check 2026-12-09 (Data Protection Authority advice 05/2024, not law; dpa-advice-2024-05-programme-act-withholding p-dba0a705b70063958a5549c1, p-68919c1386f6e33e0a7abf84): the preliminary draft sent to the Authority numbered these provisions one higher than the Act: draft art. 66 (art. 15/1) is enacted art. 65, draft art. 67 (art. 17bis) is art. 66, draft arts. 70-72 (arts. 23bis/1-23bis/3) are arts. 69-71, draft art. 77 (art. III.29 WER) is art. 76 (programme-act-2023-12-22 p-b42e1df68b467648f98073f6, p-094699b71f8780533071e873). Article numbers in the advice, and in any document that follows the preliminary draft, must be shifted accordingly.","Cross-check 2026-12-10 (Council of State advice 74.803 of 10 November 2023 on the preliminary draft, not law; council-of-state-advice-74803-programme-act-2023 passage p-ecee34de15814329a7994ff8): the Council describes the draft art. 15/1 as requiring the principal to withhold fifteen per cent 'en te storten aan het Rijksinstituut' (the RSVZ), and notes that, unlike arts. 30bis and 30ter of the Act of 27 June 1969, the withholding is 'niet beperkt tot het bedrag van de schulden' of the contractor. This only restates the draft wording that was enacted as art. 15/1, § 6 (payment to the RSVZ under rules set by the King); the advice predates the royal decree of 17 July 2024 and the RSZ guidance, says nothing about the bank account and takes no side in the account conflict, which stays unsettled. (Corrected after the Fable review of 10 December 2026.)","This record states the text of the bill (DOC 55 3697/016) only, as preparatory work; it is not the binding text. The enacted text is in programme-act-2023-12-22 art. 65 and the consolidated text in royal-decree-38-1967 art. 15/1; the enacted duty is carried by lk-851bdea3-179b-4c60-a4c6-97ab9dbaaa99 and, per payer on the consolidated text, by lk-9fc8bb3d-e7bf-4d77-a5b9-06c5d30eaf3a and lk-839a70e4-2edf-4bfe-9ec9-cdbceebc187c. This record was not superseded: lk-851bdea3 does not itself carry the social-debt exclusions (EUR 558.55 threshold, payment plan, concurrent art. 30bis/30ter and art. 55 debt), the King's power to raise the amount to EUR 5,000 or the commencement claim of this record (they sit in other records), and the initial reviewers differed (one found it correct as bill text, one proposed superseding it).","Later amendment, not in the bill text: art. 142 of the Programme Act of 30 May 2026 (in force 11 June 2026; royal-decree-38-1967 note (2) at p-d1fd1bc5f33efbce48d7361d) replaced § 4 of art. 15/1 (listing in the database after notice and fifteen calendar days, database with evidential value for § 6) and repointed §§ 5 and 6 to the § 4 database. The bill's § 6 refers to the public database 'visée au paragraphe 2'; the listing rule cited in the limitations is therefore the 2026 wording, not the bill's.","The quotations are line fragments of a two-column PDF in which the French and Dutch texts are interleaved on each line, so a continuous sentence cannot be quoted; each fragment lies in its cited passage and the claims rest on the full passage."],"jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"chamber-55-3697-016","passageId":"p-4307e124d7401a8f385d0332","quote":"Le donneur d’ordre qui effectue le paiement de"},{"id":"e2","sourceId":"chamber-55-3697-016","passageId":"p-4307e124d7401a8f385d0332","quote":"verser 15 p.c. du montant dont il est redevable, non"},{"id":"e3","sourceId":"chamber-55-3697-016","passageId":"p-4307e124d7401a8f385d0332","quote":"compris la taxe sur la valeur ajoutée, à l’Institut national"},{"id":"e4","sourceId":"chamber-55-3697-016","passageId":"p-4307e124d7401a8f385d0332","quote":"L’entrepreneur qui effectue le paiement de tout ou partie"},{"id":"e5","sourceId":"chamber-55-3697-016","passageId":"p-4307e124d7401a8f385d0332","quote":"entrepreneur pour lequel, au moment du paiement, sur"},{"id":"e6","sourceId":"chamber-55-3697-016","passageId":"p-4307e124d7401a8f385d0332","quote":"base de la banque de données accessible au public"},{"id":"e7","sourceId":"chamber-55-3697-016","passageId":"p-a66669a822ecf0bcc6a42ae7","quote":"à des fins strictement privées."},{"id":"e8","sourceId":"chamber-55-3697-016","passageId":"p-169532ea13f046bce463d23d","quote":"débiteur, telle que visée aux articles 30bis ou 30ter de"},{"id":"e9","sourceId":"chamber-55-3697-016","passageId":"p-cfbc04ee146ef954f413a8fc","quote":"1° travaux: les activités visées à l’article 30bis, § 1,"},{"id":"e10","sourceId":"chamber-55-3697-016","passageId":"p-e7ee618b92314c00ff015a8b","quote":"le montant de 558,55 euros. Ce montant est lié à l’indice"},{"id":"e11","sourceId":"chamber-55-3697-016","passageId":"p-169532ea13f046bce463d23d","quote":"ment dûment respecté auprès de la caisse d’assurances"},{"id":"e12","sourceId":"chamber-55-3697-016","passageId":"p-169532ea13f046bce463d23d","quote":"telle que visée à l’article 55 du Code du recouvrement"},{"id":"e13","sourceId":"chamber-55-3697-016","passageId":"p-c6f861203debf6a589c6288b","quote":"et au plus tard le 1er juillet 2024."},{"id":"e14","sourceId":"chamber-55-3697-016","passageId":"p-169532ea13f046bce463d23d","quote":"5.000 euros."},{"id":"e15","sourceId":"royal-decree-38-1967","passageId":"p-d1fd1bc5f33efbce48d7361d","quote":"(1)<Ingevoegd bij W 2023-12-22/06, art. 65, 098; Inwerkingtreding : 01-07-2024>"},{"id":"e16","sourceId":"royal-decree-38-1967","passageId":"p-d1fd1bc5f33efbce48d7361d","quote":"(2)<W 2026-05-30/01, art. 142, 100; Inwerkingtreding : 11-06-2026>"},{"id":"e17","sourceId":"royal-decree-38-1967","passageId":"p-b318df032fa7a5a808cf9e5c","quote":"pct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden"},{"id":"e18","sourceId":"royal-decree-38-1967","passageId":"p-598ed73ca5f65638c93131da","quote":"- de bedragen bedoeld in het vorige lid, voor zover de som van deze bedragen niet meer bedraagt dan 558,55\neuro."},{"id":"e19","sourceId":"programme-act-2023-12-22","passageId":"p-c9a192b1149e2e4c883e550f","quote":"Dit hoofdstuk treedt in werking op een door de Koning te bepalen datum vastgesteld na overleg in de Ministerraad, en uiterlijk op 1 juli 2024."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-07-01","evidenceIds":["e15","e16","e17","e18","e19"],"note":"The bill became law: art. 65 of the Programme Act of 22 December 2023 inserted art. 15/1 in royal decree no. 38, in force on 1 July 2024 according to Justel. The archived consolidated article has the same 15% rate, base amount of EUR 558.55, exceptions and private-purpose exclusion as the bill text quoted here. From 11 June 2026 art. 15/1 § 6 refers to the public database of § 4 instead of § 2; the words quoted here do not change."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e189757b-7e95-4fce-9edf-25a72672ec3d

- inputSha256: `948038d253deee735443f382d39103ff91182a90c36db3658153cdafbc02efe7`
- dependencyDigests: `{}`
- passages: chamber-55-3697-016/p-76507b6c100c14bee1d42397 (context), chamber-55-3697-016/p-a4b9c33c995ecc837034a201 (cited), chamber-55-3697-016/p-4ffbb7c5708966e81673bb9b (context), chamber-55-3697-016/p-59626ab04e7a7dee8ad78758 (cited), chamber-55-3697-016/p-23de368e6126f0c45a73ff37 (cited), chamber-55-3697-016/p-eebb2322823bcf68f99d07f6 (context), programme-act-2023-12-22/p-8143d1ede4506f37b66e30ed (cited), programme-act-2023-12-22/p-208acd46ffd21d473da3ab4b (cited), programme-act-2023-12-22/p-92bfd43962a6ffc6103dbe44 (context), programme-act-2023-12-22/p-4f881a95c47e52bae2f5cbab (context), programme-act-2023-12-22/p-2f60489d86e2dd052591fb51 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-e189757b-7e95-4fce-9edf-25a72672ec3d","kind":"threshold","title":"Bill text applies the work bonus proportionally for incomplete, part-time, non-monthly and successive-contract employment","actor":{"text":"Employer applying work bonus parts A and B.","evidenceIds":["e1","e4"]},"action":{"text":"Apply the part A and part B reduction structure proportionally, under royal decree rules, instead of the full-time complete-performance amounts.","evidenceIds":["e3","e5"]},"conditions":[{"text":"Applies to full-time workers with incomplete performance, part-time workers, workers paid at a periodicity other than monthly, and workers engaged under successive contracts within one month.","evidenceIds":["e1","e2","e4"]},{"text":"The King defines full-time workers with complete performance, full-time workers with incomplete performance and part-time workers.","evidenceIds":["e6"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Source is DOC 55 3697/016, the draft Programme Act text (2023-2024 session), i.e. preparatory works, not the act itself. Cross-check 2026-12-08: the adopted Programme Act of 22 December 2023 is archived as programme-act-2023-12-22 (Justel Dutch text, text updated to 2 July 2026); its art. 179 (p-2f60489d86e2dd052591fb51, p-8143d1ede4506f37b66e30ed) contains the same proportional-application points d) and the King's definitions, in force 1 April 2024 (art. 180, p-208acd46ffd21d473da3ab4b). Current force not certified.","The proportional formula is left to royal decree; no implementing royal decree was found in the archive (search for 'werkbonus'). Flie's time records may feed the payroll provider's performance data, but the proportional calculation itself must come from a verified implementing decree and RSZ/ONSS instructions."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"chamber-55-3697-016","passageId":"p-a4b9c33c995ecc837034a201","quote":"d) voor voltijdse werknemers met onvolledige prestaties,"},{"id":"e2","sourceId":"chamber-55-3697-016","passageId":"p-a4b9c33c995ecc837034a201","quote":"volgende overeenkomsten binnen de tijdspanne van"},{"id":"e3","sourceId":"chamber-55-3697-016","passageId":"p-a4b9c33c995ecc837034a201","quote":"proportioneel toegepast volgens de bij koninklijk besluit"},{"id":"e4","sourceId":"chamber-55-3697-016","passageId":"p-59626ab04e7a7dee8ad78758","quote":"voor deeltijdse werknemers, voor werknemers aan wie"},{"id":"e5","sourceId":"chamber-55-3697-016","passageId":"p-59626ab04e7a7dee8ad78758","quote":"proportioneel toegepast volgens de bij koninklijk besluit"},{"id":"e6","sourceId":"chamber-55-3697-016","passageId":"p-23de368e6126f0c45a73ff37","quote":"onder voltijdse werknemers met volledige prestaties,"},{"id":"e7","sourceId":"programme-act-2023-12-22","passageId":"p-208acd46ffd21d473da3ab4b","quote":"Dit hoofdstuk treedt in werking op 1 april 2024."},{"id":"e8","sourceId":"programme-act-2023-12-22","passageId":"p-2f60489d86e2dd052591fb51","quote":"d) voor voltijdse werknemers met onvolledige prestaties, voor deeltijdse werknemers, voor werknemers aan wie het loon betaald wordt volgens een andere periodiciteit dan een maandelijkse en voor werknemers met opeenvolgende overeenkomsten binnen de tijdspanne van een maand wordt voornoemde verminderingsstructuur proportioneel toegepast volgens de bij koninklijk besluit vastgestelde nadere bepalingen."},{"id":"e9","sourceId":"programme-act-2023-12-22","passageId":"p-8143d1ede4506f37b66e30ed","quote":"\"De Koning bepaalt bij een in Ministerraad overlegd besluit wat men verstaat onder loon, onder maandloon, onder voltijdse werknemers met volledige prestaties, onder voltijdse werknemers met onvolledige prestaties, onder deeltijdsen"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-04-01","evidenceIds":["e7","e8","e9"],"note":"The bill became law: art. 179 of the Programme Act of 22 December 2023 has the same wording on proportional application and on the definitions set by the King, and art. 180 sets the start at 1 April 2024. The consolidated Act of 20 December 1999 is not archived, so other amendments were not checked. The change of the wage limits on 1 January 2028 (Programme Act of 30 May 2026, arts. 101 and 102) does not touch these parts."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-020cdcb6-e8f2-4397-b781-e212327b8346

- inputSha256: `ae4b52b805e62f101d14dd41ccbd8bed616af18cfdc8cdd6698438941cba39ae`
- dependencyDigests: `{}`
- passages: chamber-doc-53-3053-001/p-719b8592e071d3428bcef9b7 (context), chamber-doc-53-3053-001/p-e1bc45f5fb209a93cc74c21b (cited), chamber-doc-53-3053-001/p-9a1176de3270a5815180f315 (context), chamber-doc-53-3053-001/p-6eddf8dc2ad33f508b1def90 (context), chamber-doc-53-3053-001/p-515e119f883aea33f7932606 (cited), chamber-doc-53-3053-001/p-a53cb692f7c969a75b14c3e3 (context), chamber-doc-53-3053-001/p-f5036f057f6e587435ecce18 (context), chamber-doc-53-3053-001/p-194060ef211244798f384518 (cited), chamber-doc-53-3053-001/p-28e034ec07e32054d944293a (context), welfare-act-1996/p-fd58771d2eff8f8c5d5849a5 (context), welfare-act-1996/p-47634b600e5998c07f35c260 (cited), welfare-act-1996/p-759e811ed8ffedaf490a8bdf (context), presence-registration-act-2013-12-08/p-684e757d7515ff91cb3daf66 (context), presence-registration-act-2013-12-08/p-dad4c71f48f81b06a2585811 (cited), presence-registration-act-2013-12-08/p-b1a5018998a2debb80b4a6d2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-020cdcb6-e8f2-4397-b781-e212327b8346","kind":"obligation","title":"Bill text: employer presence-registration duties for agency workers rest on the user undertaking","actor":{"text":"User undertaking of temporary agency workers (proposed art. 31octies).","evidenceIds":["e1","e2"]},"action":{"text":"The bill text places the presence-registration obligations that rest on the employer, in line with article 19 of the Act of 24 July 1987 on temporary work, on the user rather than the temporary work agency.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Drafting history: the pre-Council of State draft (avant-projet) article instead imposed these obligations on the temporary work agency; the bill as tabled and its memorandum place them on the user.","evidenceIds":["e5"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Parliamentary preparatory document (Chamber DOC 53 3053/001, bill and explanatory memorandum of 8 October 2013), not law. The adopted Act of 8 December 2013, any amendments during the parliamentary procedure, implementing royal decrees and the current consolidated text must be checked before relying on this statement.","Flie note: presence registration later became the Checkinatwork (CIAW) registration; the scope, threshold, data and actors stated here are the 2013 bill's proposal, not the current regime. Use as background only.","Cross-check 2026-12-08: welfare-act-1996 art. 31octies (passage p-47634b600e5998c07f35c260, inserted by the Act of 8 December 2013, art. 13, in force 1 April 2014) keeps the rule that employer duties rest on the user; temporary-work-act-1987 art. 19 (passage p-fc06f506f0299ed63b7d6473) is archived. RSZ guidance (rsz-checkinatwork-who-registers, passage p-ece70ab99569aedae306df63, not law) states that the user undertaking registers the agency worker's presence. Current force not certified.","Cross-check 2026-12-08 (round J; guidance, not law): rsz-ciao-who (passage p-1a5c618601d342f94901b74c) says organisations using an agency worker must make the registration means available to that worker and/or fix the registration method by contract, consistent with the user bearing the employer duties under welfare-act-1996 art. 31octies. Current force not certified."],"jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"chamber-doc-53-3053-001","passageId":"p-e1bc45f5fb209a93cc74c21b","quote":"l’enregistrement de présences, qui en application de la"},{"id":"e2","sourceId":"chamber-doc-53-3053-001","passageId":"p-e1bc45f5fb209a93cc74c21b","quote":"travailleurs à la disposition d’utilisateurs, à charge de"},{"id":"e3","sourceId":"chamber-doc-53-3053-001","passageId":"p-515e119f883aea33f7932606","quote":"que les obligations en lien avec l’enregistremenht des"},{"id":"e4","sourceId":"chamber-doc-53-3053-001","passageId":"p-515e119f883aea33f7932606","quote":"l’utilisateur et non pas du bureau de travail intérimaire."},{"id":"e5","sourceId":"chamber-doc-53-3053-001","passageId":"p-194060ef211244798f384518","quote":"sont imposées à l’entreprise de"},{"id":"e6","sourceId":"welfare-act-1996","passageId":"p-47634b600e5998c07f35c260","quote":"ten laste van de gebruiker."},{"id":"e7","sourceId":"welfare-act-1996","passageId":"p-47634b600e5998c07f35c260","quote":"(1)<Ingevoegd bij W 2013-12-08/07, art. 13, 026; Inwerkingtreding : 01-04-2014>"},{"id":"e8","sourceId":"presence-registration-act-2013-12-08","passageId":"p-dad4c71f48f81b06a2585811","quote":"2° de artikelen 6 tot 14 treden in werking op 1 april 2014;"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-04-01","evidenceIds":["e6","e7","e8"],"note":"Entry into force of Art. 31octies of the Welfare Act, inserted by Art. 13 of the Act of 8 December 2013 (Art. 16, 2°, of that Act). The record quotes the 2013 bill; the date is that of the adopted rule, which has the same content. The archived consolidation shows no later amendment of Art. 31octies."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-092a37fd-953c-44e3-9bc1-cbb80ca68b6f

- inputSha256: `59f14014167942602bbda4fa750d9f3757aadc392428952e425f096cfcf505da`
- dependencyDigests: `{}`
- passages: chamber-doc-53-3053-001/p-596d7e61f80c89d34267a9b5 (context), chamber-doc-53-3053-001/p-0d4d74c8993e02429c2204d9 (cited), chamber-doc-53-3053-001/p-5c7da4698e3c59503d881598 (cited), chamber-doc-53-3053-001/p-156a10709b02580b7d1343db (context), chamber-doc-53-3053-001/p-c5418dee14aac38f4d65cd35 (cited), chamber-doc-53-3053-001/p-8e580e6cb367a2b33e83e626 (cited), chamber-doc-53-3053-001/p-35dfe962cfa1a8c88eefe2a7 (context), chamber-doc-53-3053-001/p-b358518c0823e9567c47da15 (context), chamber-doc-53-3053-001/p-2e32a85c282fd3c6c68d3c5a (context), chamber-doc-53-3053-001/p-4e9c736bb6faa56607706697 (cited), chamber-doc-53-3053-001/p-374ec3f4f94e52e4bf349154 (context), chamber-doc-53-3053-001/p-4329f632d8ca587129280c7c (context), chamber-doc-53-3053-001/p-0ccac22de74bb9ddbf248ae8 (cited), chamber-doc-53-3053-001/p-0b90cd90eaea1887de5c981b (cited), chamber-doc-53-3053-001/p-3b6d835ba6f2ab7793f55c0b (context), chamber-doc-53-3053-001/p-ed7b3cf68bb2e0f68a7676ac (context), chamber-doc-53-3053-001/p-ca134017fd48a815f78557b5 (cited), chamber-doc-53-3053-001/p-87774ce7286230edb3d8d213 (context), welfare-act-1996/p-d03fc06e3dd6188a0260f476 (context), welfare-act-1996/p-fee3bfac3d569f2235fc79c7 (cited), welfare-act-1996/p-0a8f45901d2b6dd94223209b (cited), welfare-act-1996/p-08e7192b9c52777d0f568d10 (context), presence-registration-act-2013-12-08/p-684e757d7515ff91cb3daf66 (context), presence-registration-act-2013-12-08/p-dad4c71f48f81b06a2585811 (cited), presence-registration-act-2013-12-08/p-b1a5018998a2debb80b4a6d2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-092a37fd-953c-44e3-9bc1-cbb80ca68b6f","kind":"definition","title":"Bill text: components of the presence-registration system and the equivalent alternative method","actor":{"text":"Presence registration of each natural person within art. 31bis § 1, first paragraph, on each temporary or mobile site (proposed art. 31ter § 1).","evidenceIds":["e1","e11","e12"]},"action":{"text":"The bill text requires presence to be registered either by the electronic presence-registration system or by another automatic registration method offering equivalent guarantees with proof that persons presenting on site are actually registered; the system consists of a database managed by the authority, a registration device that records and sends data to the database (or a system doing so), and a registration means each person uses to prove identity when registering.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e11","e12","e13","e14"]},"conditions":[{"text":"Equivalent guarantees for the alternative method are to be set by royal decree deliberated in the Council of Ministers; the memorandum mentions extending existing social-security databases (e.g. site notifications combined with Dimona data) as an alternative.","evidenceIds":["e2","e9","e10"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Parliamentary preparatory document (Chamber DOC 53 3053/001, bill and explanatory memorandum of 8 October 2013), not law. The adopted Act of 8 December 2013, any amendments during the parliamentary procedure, implementing royal decrees and the current consolidated text must be checked before relying on this statement.","Flie note: presence registration later became the Checkinatwork (CIAW) registration; the scope, threshold, data and actors stated here are the 2013 bill's proposal, not the current regime. Use as background only.","The memorandum compares the device to a time clock and the means to a badge; these are examples, not requirements.","Cross-check 2026-12-08: welfare-act-1996 art. 31ter § 1 (passage p-fee3bfac3d569f2235fc79c7, Justel text updated to 1 June 2026) keeps the system (database, registration device, registration means) and the equivalent automatic method; the equivalent guarantees are set in royal-decree-2014-02-11 arts. 9 and 11 (passages p-cc87c613fed49858e80450a0, p-85048cb9293701581ed907fe), including registration at the latest when the person enters the workplace with a positive receipt. royal-decree-2026-09-16 arts. 2 to 7 remove anticipatory registration from 1 January 2027 (e.g. passages p-6300bf80eed500424e7432b0, p-c60d4822b09911c814937dc7; art. 8, passage p-234af3c95525b1b18e73b4d0). Current force not certified.","Cross-check 2026-12-08: the Justel copy checkinatwork-amendment-royal-decree-2026-09-16 (art. 2, passage p-c603c4996ac6e7824e269587; art. 4, passage p-f546d0b63c25d6d5a5e07ee9; art. 8, passage p-58a882a36626cf89fd8e3060; Justel gives entry into force on 1 January 2027) has the same wording as the Gazette copy royal-decree-2026-09-16 (passages p-6300bf80eed500424e7432b0 to p-234af3c95525b1b18e73b4d0). From 1 January 2027 it deletes anticipatory registration from royal-decree-2014-02-11 art. 4, repeals art. 10 (advance registration for up to 31 calendar days, cancellable until the end of the day), the last sentence of art. 7, 4° (days of actual presence for an advance registration) and art. 11, 5°, limits art. 9 to immediate registration, and replaces art. 8, 6° by one registration time: the moment the sent data are recorded in the database, timestamped by the RSZ on receipt. The archived royal-decree-2014-02-11 lists this decree among its amendments (passage p-5c8b0733cd9f1733d8c4d5b7, articles 1, 4 and 7 to 11) but its text, updated to 19 December 2022, still shows the pre-2027 wording (e.g. art. 10, passage p-0b0c73c734c4188d398d4119). Current force not certified.","Cross-check 2026-12-08 (round I; guidance and advisory opinions, not law): beswic-check-out-at-work-2026-10-09 (passage p-b278fda4a3de262f73aafe01) and hrpbw-advice-281-check-out-construction (passage p-3b680f377d402f932ce39af3) describe the Programme Act of 30 May 2026, arts. 124 to 131, and the royal decree of 16 September 2026 as requiring IN and OUT registration in real time by the person himself at the workplace, at the start and end of the activity, with anticipatory registration by the employer abolished; Beswic adds that the (sub)contractor must ensure that check-out is possible in practice. news-construction-check-out-2026-02-14 (press release on the Council of Ministers of 13 February 2026, passage p-86fb15875223b8fe6e2ff18a) says the departure registration must be made immediately and on site. The RSZ leaflet rsz-ciao-leaflet-construction (passage p-adb995d376d6050a86c68b41) tells workers to register on arrival (IN) and on leaving (OUT), immediately and on site. This matches the archived law texts (Programme Act 2026 arts. 126 and 127; royal-decree-2026-09-16 arts. 2 to 7) and settles nothing beyond them. Current force not certified."],"jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"chamber-doc-53-3053-001","passageId":"p-0d4d74c8993e02429c2204d9","quote":"1° au moyen d’un système électronique d’enregis-"},{"id":"e2","sourceId":"chamber-doc-53-3053-001","passageId":"p-0d4d74c8993e02429c2204d9","quote":"automatique, pour autant que cet appareil offre des"},{"id":"e3","sourceId":"chamber-doc-53-3053-001","passageId":"p-5c7da4698e3c59503d881598","quote":"1° une base de données: la banque de données infor-"},{"id":"e4","sourceId":"chamber-doc-53-3053-001","passageId":"p-5c7da4698e3c59503d881598","quote":"2° un appareil d’enregistrement: l’appareil dans"},{"id":"e5","sourceId":"chamber-doc-53-3053-001","passageId":"p-5c7da4698e3c59503d881598","quote":"3° un moyen d’enregistrement: le moyen que chaque"},{"id":"e6","sourceId":"chamber-doc-53-3053-001","passageId":"p-5c7da4698e3c59503d881598","quote":"personne physique doit utiliser pour prouver son identité"},{"id":"e7","sourceId":"chamber-doc-53-3053-001","passageId":"p-8e580e6cb367a2b33e83e626","quote":"On peut le comparer avec une pointeuse. Le moyen"},{"id":"e8","sourceId":"chamber-doc-53-3053-001","passageId":"p-8e580e6cb367a2b33e83e626","quote":"par exemple, penser à un badge."},{"id":"e9","sourceId":"chamber-doc-53-3053-001","passageId":"p-c5418dee14aac38f4d65cd35","quote":"pour être assimilée au système d’enregistrement prévu"},{"id":"e10","sourceId":"chamber-doc-53-3053-001","passageId":"p-c5418dee14aac38f4d65cd35","quote":"provenance de Dimona)."},{"id":"e11","sourceId":"chamber-doc-53-3053-001","passageId":"p-4e9c736bb6faa56607706697","quote":"2° par l ’utilisation ou la mise à disposition"},{"id":"e12","sourceId":"chamber-doc-53-3053-001","passageId":"p-0ccac22de74bb9ddbf248ae8","quote":"2° door een andere automatische registratiewijze"},{"id":"e13","sourceId":"chamber-doc-53-3053-001","passageId":"p-0b90cd90eaea1887de5c981b","quote":"3° un moyen d’enregistrement: le moyen que"},{"id":"e14","sourceId":"chamber-doc-53-3053-001","passageId":"p-ca134017fd48a815f78557b5","quote":"3° een registratiemiddel: het middel dat elke"},{"id":"e15","sourceId":"welfare-act-1996","passageId":"p-fee3bfac3d569f2235fc79c7","quote":"Het registratiesysteem, bedoeld in het eerste lid, 1°, omvat :"},{"id":"e16","sourceId":"welfare-act-1996","passageId":"p-0a8f45901d2b6dd94223209b","quote":"(1)<Ingevoegd bij W 2013-12-08/07, art. 8, 026; Inwerkingtreding : 01-04-2014>"},{"id":"e17","sourceId":"presence-registration-act-2013-12-08","passageId":"p-dad4c71f48f81b06a2585811","quote":"2° de artikelen 6 tot 14 treden in werking op 1 april 2014;"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-04-01","evidenceIds":["e15","e16","e17"],"note":"Entry into force of Art. 31ter, § 1, of the Welfare Act, inserted by Art. 8 of the Act of 8 December 2013 (Art. 16, 2°, of that Act). The record quotes the 2013 bill; the date is that of the adopted rule, which has the same content. The archived consolidation shows later amendments only in §§ 2 and 3, including one from 1 January 2027 on the data to be registered, which this record does not state."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-62340e61-eda4-44d2-9ca4-129f7623133a

- inputSha256: `be20e4fab383964d663e263f51661cde5ae2058310a16eae7c95bd8648c8df3a`
- dependencyDigests: `{}`
- passages: chamber-doc-53-3053-001/p-156a10709b02580b7d1343db (context), chamber-doc-53-3053-001/p-880fa6b9c1ae2de04db9e81a (cited), chamber-doc-53-3053-001/p-a72d7e58f5a2a9e5943d3cd7 (context), chamber-doc-53-3053-001/p-3b6d835ba6f2ab7793f55c0b (context), chamber-doc-53-3053-001/p-ed7b3cf68bb2e0f68a7676ac (cited), chamber-doc-53-3053-001/p-ca134017fd48a815f78557b5 (context), chamber-doc-53-3053-001/p-ffe67ff15019b27bb822600e (context), chamber-doc-53-3053-001/p-ecf85fbe1fe8a02254dc1ed7 (cited), chamber-doc-53-3053-001/p-72e465e1037955e1abc4482d (context), welfare-act-1996/p-d03fc06e3dd6188a0260f476 (context), welfare-act-1996/p-fee3bfac3d569f2235fc79c7 (cited), welfare-act-1996/p-0a8f45901d2b6dd94223209b (cited), welfare-act-1996/p-08e7192b9c52777d0f568d10 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-62340e61-eda4-44d2-9ca4-129f7623133a","kind":"obligation","title":"Bill text: presence data are social personal data, with the FPS Employment as controller and an integrity guarantee","actor":{"text":"The presence-registration system; FPS Employment, Labour and Social Dialogue as controller.","evidenceIds":["e2","e4","e7"]},"action":{"text":"The bill text classifies the registered data as social personal data under the Crossroads Bank for Social Security Act, sends them to a database kept by an authority designated by the King, names the FPS Employment, Labour and Social Dialogue as controller, and requires the system to guarantee that data cannot be modified imperceptibly after sending and that their integrity is maintained.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"The memorandum states that the origin of the data must be traceable at all times and that the data must not be falsifiable, so security safeguards must be built into the system.","evidenceIds":["e5","e6"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Parliamentary preparatory document (Chamber DOC 53 3053/001, bill and explanatory memorandum of 8 October 2013), not law. The adopted Act of 8 December 2013, any amendments during the parliamentary procedure, implementing royal decrees and the current consolidated text must be checked before relying on this statement.","Flie note: presence registration later became the Checkinatwork (CIAW) registration; the scope, threshold, data and actors stated here are the 2013 bill's proposal, not the current regime. Use as background only.","References to the 1992 privacy act predate the GDPR; current data-protection rules apply. For Flie, this supports keeping official attendance data tamper-evident and separate from internal time, but is not itself a rule for Flie's own records.","Cross-check 2026-12-08: welfare-act-1996 art. 31ter § 2 (passage p-fee3bfac3d569f2235fc79c7, Justel text updated to 1 June 2026) keeps the social-personal-data classification, the FPS Employment as controller (now within the meaning of art. 4(7) of Regulation (EU) 2016/679) and the integrity guarantee. Current force not certified.","Cross-check 2026-12-08: royal-decree-2026-09-16 art. 1 (passages p-e714df71aa54a6e92c973d12 and p-bd06b4a16c747bb6d75112a1; same wording in checkinatwork-amendment-royal-decree-2026-09-16 art. 1, passage p-3f238f838f8bc4529a23abea) replaces, in royal-decree-2014-02-11 art. 1, first paragraph, the security standards set by the Data Protection Authority with appropriate technical and organisational measures under art. 32 of Regulation (EU) 2016/679, in force 1 January 2027 (art. 8, passage p-234af3c95525b1b18e73b4d0). The archived royal-decree-2014-02-11 text, updated to 19 December 2022, does not yet show this wording. Current force not certified.","Cross-check 2026-12-08 (round I; press release and advisory opinion, not law): news-construction-check-out-2026-02-14 (passage p-86fb15875223b8fe6e2ff18a) says the draft royal decree on departure registration was sent for advice to the Data Protection Authority, the High Council for Prevention and Protection at Work and the Council of State; hrpbw-advice-281-check-out-construction (passage p-23fbd5817c4c90410a355e2d) stresses that the GDPR must be respected by everyone involved. The DPA advice is not archived."],"jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48","REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"chamber-doc-53-3053-001","passageId":"p-880fa6b9c1ae2de04db9e81a","quote":"des données sociales à caractère personnel comme"},{"id":"e2","sourceId":"chamber-doc-53-3053-001","passageId":"p-880fa6b9c1ae2de04db9e81a","quote":"Concertation sociale est le responsable du traite-"},{"id":"e3","sourceId":"chamber-doc-53-3053-001","passageId":"p-880fa6b9c1ae2de04db9e81a","quote":"nées ne peuvent plus être modifiées imperceptiblement"},{"id":"e4","sourceId":"chamber-doc-53-3053-001","passageId":"p-ed7b3cf68bb2e0f68a7676ac","quote":"Le système d’enregistrement garantit que les"},{"id":"e5","sourceId":"chamber-doc-53-3053-001","passageId":"p-ecf85fbe1fe8a02254dc1ed7","quote":"les données enregistrées puissent être tracées. Par"},{"id":"e6","sourceId":"chamber-doc-53-3053-001","passageId":"p-ecf85fbe1fe8a02254dc1ed7","quote":"données ne peuvent pas non plus être falsifiées. Dès"},{"id":"e7","sourceId":"chamber-doc-53-3053-001","passageId":"p-ecf85fbe1fe8a02254dc1ed7","quote":"Travail et Concertation sociale est cependant totalement"},{"id":"e8","sourceId":"welfare-act-1996","passageId":"p-fee3bfac3d569f2235fc79c7","quote":"De Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg is de [2 verwerkingsverantwoordelijke zoals bedoeld in artikel 4, 7), van de verordening 2016/679"},{"id":"e9","sourceId":"welfare-act-1996","passageId":"p-0a8f45901d2b6dd94223209b","quote":"(2)<W 2018-12-21/49, art. 53, 037; Inwerkingtreding : 01-10-2018>"},{"id":"e10","sourceId":"welfare-act-1996","passageId":"p-0a8f45901d2b6dd94223209b","quote":"(1)<Ingevoegd bij W 2013-12-08/07, art. 8, 026; Inwerkingtreding : 01-04-2014>"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-10-01","evidenceIds":["e8","e9","e10"],"note":"Start of the current wording on the controller in Art. 31ter, § 2, of the Welfare Act, the latest start among the parts this record states. The other parts, and the controller role under the former privacy act of 8 December 1992, apply since 1 April 2014. The record quotes the 2013 bill; the adopted rule names the same controller. The changes to § 2 from 1 January 2027 concern the list of data (5° to 7°), which this record does not state."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d54ceb7c-5f6b-4b12-9629-74e0d28bd446

- inputSha256: `0aaf21ee22aae8aabaddd358f278d201cddaa7e3a4ab7c88b76bed43a3167ec1`
- dependencyDigests: `{}`
- passages: chamber-doc-53-3053-001/p-63d66f30a51eb1679a251144 (context), chamber-doc-53-3053-001/p-291f32722e325c422260a432 (cited), chamber-doc-53-3053-001/p-b3e3b1b07124223c3d9b0dbe (cited), chamber-doc-53-3053-001/p-596d7e61f80c89d34267a9b5 (context), chamber-doc-53-3053-001/p-5d358aa374746869ddce0486 (context), chamber-doc-53-3053-001/p-cc27f317717809fc13be140b (cited), chamber-doc-53-3053-001/p-150f9ff797bfa72286c1f915 (cited), chamber-doc-53-3053-001/p-cfa2ad2445171aeb55470c52 (context), chamber-doc-53-3053-001/p-a737d603da2feb68ec895ec6 (context), chamber-doc-53-3053-001/p-50979f4bb1bd747bfff41914 (cited), chamber-doc-53-3053-001/p-6c74bc426594fc00257ceb62 (context), chamber-doc-53-3053-001/p-b0ac68090f3b284f9b34369f (context), chamber-doc-53-3053-001/p-4ce6756b24d736306380c57d (cited), chamber-doc-53-3053-001/p-a21a5aa6d3bb5a8e82b79695 (context), chamber-doc-53-3053-001/p-74b1a0bb6453507ee46e21af (context), chamber-doc-53-3053-001/p-dd414e7358d5291013d8823e (cited), chamber-doc-53-3053-001/p-bd693eda83b8bd079daee02b (context), chamber-doc-53-3053-001/p-88851c2730ef9df7fcbf843a (cited), chamber-doc-53-3053-001/p-2e32a85c282fd3c6c68d3c5a (context), welfare-act-1996/p-339778fe3192c901481f11f3 (context), welfare-act-1996/p-d03fc06e3dd6188a0260f476 (cited), welfare-act-1996/p-fee3bfac3d569f2235fc79c7 (context), presence-registration-act-2013-12-08/p-684e757d7515ff91cb3daf66 (context), presence-registration-act-2013-12-08/p-dad4c71f48f81b06a2585811 (cited), presence-registration-act-2013-12-08/p-b1a5018998a2debb80b4a6d2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d54ceb7c-5f6b-4b12-9629-74e0d28bd446","kind":"definition","title":"Bill text: persons within the personal scope of the presence-registration section (proposed art. 31bis § 1 Welfare Act)","actor":{"text":"Persons listed in proposed article 31bis § 1, first paragraph, of the Act of 4 August 1996 on well-being at work.","evidenceIds":["e1","e2","e3","e11","e12"]},"action":{"text":"The bill text applies the section to (1) employers acting as contractor or subcontractor during execution, (2) their workers and assimilated persons, (3) self-employed persons acting as contractor or subcontractor, (4) the design manager, (5) the execution manager (maître d'oeuvre chargé de l'exécution), (6) the execution-control manager, and (7-8) the safety and health coordinators for the project and execution phases.","evidenceIds":["e1","e2","e3","e6","e7","e10","e11","e12"]},"conditions":[{"text":"The contractor who must make the declaration of works under article 30bis of the Act of 27 June 1969 is assimilated, for this section, to the execution manager.","evidenceIds":["e4","e5"]}],"exceptions":[{"text":"The memorandum states that limiting the registration duty to persons in art. 31bis § 1 aims to avoid that an occasional visitor or a client who is not a contractor must register.","evidenceIds":["e8","e9"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Parliamentary preparatory document (Chamber DOC 53 3053/001, bill and explanatory memorandum of 8 October 2013), not law. The adopted Act of 8 December 2013, any amendments during the parliamentary procedure, implementing royal decrees and the current consolidated text must be checked before relying on this statement.","Flie note: presence registration later became the Checkinatwork (CIAW) registration; the scope, threshold, data and actors stated here are the 2013 bill's proposal, not the current regime. Use as background only.","Evidence e10 is from the pre-Council of State draft (avant-projet) and e11-e12 from the annex coordinated text; they are cited only to show the same list across versions.","Cross-check 2026-12-08: welfare-act-1996 art. 31bis § 1 (passage p-d03fc06e3dd6188a0260f476, Justel text updated to 1 June 2026) lists the same eight categories and keeps the assimilation of the art. 30bis declaring contractor to the execution directorate. Current force not certified.","Cross-check 2026-12-08 (round I; guidance and advisory opinion, not law): beswic-check-out-at-work-2026-10-09 (passage p-2dba88609328825894a05e79) says registration applied from a total site value of EUR 800,000 from 1 April 2014 to 29 February 2016 and EUR 500,000 from 1 March 2016, consistent with threshold-royal-decree-2016-02-15. nar-advice-2465-attendance-registration (passage p-8945046442ec80d69e8d90cc) reports that the 2026 reform changes neither the scope nor the EUR 500,000 excluding VAT threshold. The RSZ leaflet rsz-ciao-leaflet-construction (passage p-4edcc0eb2095a8d3b70bae2e) addresses persons performing works in immovable property or delivering ready-mixed concrete; the legal basis for the ready-mixed concrete wording was not checked in this pass. Current force not certified.","Cross-check 2026-12-08 (round J; guidance, not law): rsz-ciao-who (passages p-f4204a25ab33f47b40264dd8 and p-1a5c618601d342f94901b74c) names employers, contractors, workers, self-employed persons, agency workers, job students and trainees as users of 'Check in and out at work'; it does not mention the design, execution and control directorates or the safety coordinators of welfare-act-1996 art. 31bis § 1, 4° to 8°, so it settles nothing about them. Current force not certified."],"jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"chamber-doc-53-3053-001","passageId":"p-291f32722e325c422260a432","quote":"1° aux employeurs visés à l’article 2, § 1er, et aux"},{"id":"e2","sourceId":"chamber-doc-53-3053-001","passageId":"p-291f32722e325c422260a432","quote":"3° aux indépendants qui en qualité d’entrepreneur ou"},{"id":"e3","sourceId":"chamber-doc-53-3053-001","passageId":"p-b3e3b1b07124223c3d9b0dbe","quote":"5° au maître d’œuvre chargé de l’exécution, tel que"},{"id":"e4","sourceId":"chamber-doc-53-3053-001","passageId":"p-b3e3b1b07124223c3d9b0dbe","quote":"L’entrepreneur qui doit faire la déclaration en appli-"},{"id":"e5","sourceId":"chamber-doc-53-3053-001","passageId":"p-b3e3b1b07124223c3d9b0dbe","quote":"de cette section, assimilé au maître d’oeuvre chargé"},{"id":"e6","sourceId":"chamber-doc-53-3053-001","passageId":"p-cc27f317717809fc13be140b","quote":"4 est défini. Il s’agit en premier lieu des acteurs directs"},{"id":"e7","sourceId":"chamber-doc-53-3053-001","passageId":"p-150f9ff797bfa72286c1f915","quote":"exécutés. D’autre part, il s’agit des coordinateurs de"},{"id":"e8","sourceId":"chamber-doc-53-3053-001","passageId":"p-50979f4bb1bd747bfff41914","quote":"Cette précision est nécessaire pour éviter qu’un visiteur"},{"id":"e9","sourceId":"chamber-doc-53-3053-001","passageId":"p-50979f4bb1bd747bfff41914","quote":"occasionnel ou que le maître d’ouvrage (qui ne serait"},{"id":"e10","sourceId":"chamber-doc-53-3053-001","passageId":"p-4ce6756b24d736306380c57d","quote":"“5° le maître d’oeuvre chargé de la conception, tel que"},{"id":"e11","sourceId":"chamber-doc-53-3053-001","passageId":"p-dd414e7358d5291013d8823e","quote":"8° au coordinateur en matière de sécurité et de"},{"id":"e12","sourceId":"chamber-doc-53-3053-001","passageId":"p-88851c2730ef9df7fcbf843a","quote":"7° de coördinator inzake veiligheid en gezondheid"},{"id":"e13","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"gelijkgesteld met de bouwdirectie belast met de uitvoering."},{"id":"e14","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"(1)<Ingevoegd bij W 2013-12-08/07, art. 7, 026; Inwerkingtreding : 01-04-2014>"},{"id":"e15","sourceId":"presence-registration-act-2013-12-08","passageId":"p-dad4c71f48f81b06a2585811","quote":"2° de artikelen 6 tot 14 treden in werking op 1 april 2014;"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-04-01","evidenceIds":["e13","e14","e15"],"note":"Entry into force of Art. 31bis, § 1, of the Welfare Act, inserted by Art. 7 of the Act of 8 December 2013 (Art. 16, 2°, of that Act). The record quotes the 2013 bill; the date is that of the adopted rule, which has the same content. The archived consolidation shows a later amendment only in § 2 (the site amount), which this record does not state."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-79bdd972-b103-424d-9f7f-8ff6df0160b6

- inputSha256: `4ef5a339414193099f7bef324f3261f52dd81742b147ab38756942c32a72fb41`
- dependencyDigests: `{}`
- passages: circular-2024-c-88/p-6e3d77bd0e34d342f6fbe6e4 (context), circular-2024-c-88/p-08230f7577f315106dd1df5a (cited), circular-2024-c-88/p-1c1b58c2518d701fad28b1dc (context), royal-decree-2019-12-20/p-2ad200e11330f1427e0894f3 (context), royal-decree-2019-12-20/p-acdb6aca85fc273087f0f1d7 (cited), royal-decree-2019-12-20/p-dbdfa269947dca0a504f4077 (context), royal-decree-2019-12-20/p-527b6e3115979ecdcfa1eef4 (context), royal-decree-2019-12-20/p-f7c3a3bb004328cfc277118c (cited), royal-decree-2019-12-20/p-44a91f0fc1ef827b9c0f6dc6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-79bdd972-b103-424d-9f7f-8ff6df0160b6","kind":"deadline","title":"Circular: withheld amount paid simultaneously with payment to the contractor, by transfer to the withholding account, with invoice copy","actor":{"text":"Principal or contractor that has withheld an amount on a payment to a contractor or subcontractor.","evidenceIds":["e1"]},"action":{"text":"Must pay the withheld amount exclusively by transfer or deposit to the account of the FOD Financiën withholding-obligation service and send a copy of the invoice to that service.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The circular refers to the FOD Financiën withholding-obligation web page for the procedure.","evidenceIds":["e3"]}],"timing":[{"text":"At the same time as the payment to the contractor; invoice copy sent at the same time.","evidenceIds":["e1","e2"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Source is FOD Financiën circular 2024/C/88 of 23.12.2024 (replacing circular 2024/C/11): administrative guidance of the General Administration for Collection and Recovery, not law. It paraphrases the Code on amicable and forced recovery of fiscal and non-fiscal claims (WMGI, law of 13 April 2019) and its royal decree; the WMGI articles and implementing royal decree themselves (researched separately) and their current consolidated versions must be checked before any reliance.","Recorded effective period of the archived circular is unknown; current force, later amendments and replacement by a newer circular are unverified.","Circular footnote attributes the mechanism to arts. 53 to 59 WMGI (art. 53 as amended by the law of 20.12.2021) and, for the social-security counterpart, to arts. 30bis and 30ter of the law of 27.06.1969; the statutory texts are archived as recovery-code-art-53 to recovery-code-art-59 and social-security-act-1969 (art. 30bis), the royal decree of 27.12.2007 as royal-decree-2007-12-27 (Justel, amendments published up to 12.02.2026) and the FOD Financiën pages as fod-withholding-summary and fod-withholding-construction; read them for the exact definitions of works, sectors and exclusions.","The account number is stated as 'currently' valid in the circular; verify it on the official FOD Financiën page before any use. Flie must not initiate payments or send invoice copies to the administration without explicit authorisation.","Cross-check 2026-12-08: royal-decree-2019-12-20 art. 4 (p-acdb6aca85fc273087f0f1d7) requires payment of the withheld amount to the receiver of the FPS Finance collection and recovery service at the same time as the payment to the contractor, only by deposit or transfer to that receiver's financial account, with the enterprise number, the amount and date of the invoice and the contractor's name on the transfer, and a copy of the invoices sent at the same time; this matches the circular. The decree states no account number: it requires payment 'uitsluitend door storting of overschrijving op de financiële rekening van de ontvanger bedoeld in het eerste lid'. Current force not certified (corrected after the Fable review of 2026-12-08).","Contradiction: official guidance gives two different accounts for the tax withholding. This circular (circular-2024-c-88, p-08230f7577f315106dd1df5a) names 'rekening IBAN BE33 6792 0023 2046, BIC: PCHQBEBB' of the Dienst 'inhoudingsplicht FOD Financiën' as the current account, while fod-withholding-construction (p-6119e51a772330e0caabeabf: 'IBAN BE63 6792 0036 4008', account of the FOD Financiën, Inningscentrum, dienst Inhoudingen), rsz-withholding-faq-invoice (p-15bee4ef2a912785b70b9baa: 'BE63 6792 0036 4008; BIC: GEBABEBB'), rsz-withholding-overview (p-b2539731b4a7b85ab392e8a0) and rsz-withholding-faq-other (p-978d12cecfdd5777c072eb8b) give BE63 6792 0036 4008. Neither number is in a law text (royal-decree-2019-12-20 art. 4, p-acdb6aca85fc273087f0f1d7, names only the receiver's financial account) and none of the pages is dated, so which account is current is unsettled. Flie makes no payments; documentation only."],"jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"circular-2024-c-88","passageId":"p-08230f7577f315106dd1df5a","quote":"De betaling van het ingehouden bedrag moet gelijktijdig gebeuren met de betaling aan de aannemer, uitsluitend per overschrijving of storting op de rekening van de Dienst “inhoudingsplicht FOD Financiën” van het Inningscentrum van de AAII (momenteel: rekening IBAN BE33 6792 0023 2046, BIC: PCHQBEBB)."},{"id":"e2","sourceId":"circular-2024-c-88","passageId":"p-08230f7577f315106dd1df5a","quote":"Terzelfder tijd moet een kopie van de factuur worden verzonden aan deze dienst (105)."},{"id":"e3","sourceId":"circular-2024-c-88","passageId":"p-08230f7577f315106dd1df5a","quote":"(105) Zie https://financien.belgium.be/nl/ondernemingen/inhoudingsplicht_voor_fod_financien."},{"id":"e4","sourceId":"royal-decree-2019-12-20","passageId":"p-acdb6aca85fc273087f0f1d7","quote":"De betaling van het ingehouden bedrag moet worden verricht op hetzelfde tijdstip als de betaling aan de aannemer en uitsluitend door storting of overschrijving"},{"id":"e5","sourceId":"royal-decree-2019-12-20","passageId":"p-acdb6aca85fc273087f0f1d7","quote":"Gelijktijdig met de vermelde storting of overschrijving, zendt degene die de storting moet verrichten, aan de ontvanger bedoeld in het eerste lid een afschrift van de facturen"},{"id":"e6","sourceId":"royal-decree-2019-12-20","passageId":"p-f7c3a3bb004328cfc277118c","quote":"Dit besluit treedt in werking op 1 januari 2020."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-01-01","evidenceIds":["e4","e5","e6"],"note":"Entry into force (Art. 22) of the royal decree of 20 December 2019, whose Art. 4 holds the rule that the circular explains; not the date of the circular (23 December 2024). The archived text marks a later replacement of chapter 2 of the decree, but none for Art. 4. The name of the receiving service and its account come from the circular and may have changed. Debts with an enforceable title from before 1 January 2020 can follow the earlier rules."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-2599975c-3933-4f88-8b47-508b49509d9b

- inputSha256: `f1d11ac0564d760e752fb0b19d8027c8a79091255371be339a49f58bb8c56809`
- dependencyDigests: `{}`
- passages: collective-agreements-act-1968/p-0515610c7e946541a576bd85 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (cited), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (context), collective-agreements-act-1968/p-8462a02d0ef836167a2befdd (context), collective-agreements-act-1968/p-dd2d9e3842ad989d3b7346ad (cited), collective-agreements-act-1968/p-eeac7a0af724ca73ebcc1af7 (cited), collective-agreements-act-1968/p-773bce9afb1625f27c693bdb (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2599975c-3933-4f88-8b47-508b49509d9b","kind":"obligation","title":"Deposit of collective agreements, accessions and terminations with the FPS Employment, paper or electronic","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"collective-agreements-act-1968","passageId":"p-a3ad05756a53178d34f9bc2b","quote":"worden neergelegd bij de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg."},{"id":"e2","sourceId":"collective-agreements-act-1968","passageId":"p-a3ad05756a53178d34f9bc2b","quote":"De neerlegging van een overeenkomst, toetreding of opzegging, op papier opgemaakt en ondertekend met de handgeschreven handtekening, moet gebeuren bij de Griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen, via post of aanbieding ter Griffie."},{"id":"e3","sourceId":"collective-agreements-act-1968","passageId":"p-a3ad05756a53178d34f9bc2b","quote":"moet gebeuren op elektronische wijze op de door de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg op haar website gepreciseerde manier."},{"id":"e4","sourceId":"collective-agreements-act-1968","passageId":"p-a3ad05756a53178d34f9bc2b","quote":"De neerlegging wordt geweigerd, wanneer de overeenkomst niet voldoet aan het bepaalde in de artikelen 13, 14 en 16."},{"id":"e5","sourceId":"collective-agreements-act-1968","passageId":"p-a3ad05756a53178d34f9bc2b","quote":"(1)<KB 37 2020-06-24/10, art. 2, 030; Inwerkingtreding : 01-03-2020>"},{"id":"e6","sourceId":"collective-agreements-act-1968","passageId":"p-dd2d9e3842ad989d3b7346ad","quote":"[4 6. de handtekening : [8 de gekwalificeerde elektronische handtekening]8"},{"id":"e7","sourceId":"collective-agreements-act-1968","passageId":"p-eeac7a0af724ca73ebcc1af7","quote":"(8)<W 2022-12-26/27, art. 2, 034; Inwerkingtreding : 06-02-2023>"}],"actor":{"text":"Parties to a collective agreement, accession or termination.","evidenceIds":["e1"]},"action":{"text":"Must deposit the agreement, an accession or a termination with the FPS Employment: on paper with handwritten signature at the Registry of the Directorate-General Collective Labour Relations by post or in person, or electronically when signed with the qualified electronic signature.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"Deposit is refused if the agreement does not meet arts. 13 (written, language), 14 (signatures) and 16 (contents).","evidenceIds":["e4"]}],"timing":[{"text":"Current wording of art. 18 inserted by royal decree no. 37 of 24 June 2020, in force 1 March 2020 per the footnote.","evidenceIds":["e5"]}],"limitations":["Research package rq-7876dc4061651555a5811de9427b4b8a; reading of the archived Justel consolidated text of the Act of 5 December 1968 on collective labour agreements and joint committees (law; title block: published 15 January 1969, in force 15 July 1969, text updated to 27 January 2023).","The archived consolidation stops at 27 January 2023; later amendments, current applicability and the effective period of this provision are unverified. The archived HTML renders some legacy-encoded characters as U+FFFD; quotes keep the extracted characters.","The King sets further modalities (art. 18, para. 3); those decrees are not archived here.","No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-02-06","evidenceIds":["e5","e6","e7"],"note":"Start of the words 'qualified electronic signature' in Art. 2, § 1, second paragraph, 6, of the Act of 5 December 1968, to which Art. 18 refers; it is the latest start among the parts this record states. Art. 18 itself applies in this wording since 1 March 2020 according to Justel; the wording of the signature definition before 6 February 2023 is not shown."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-73b1e560-7bba-4836-b040-ffed7e2669cb

- inputSha256: `4e8a67a0d11ca6c6c583ae8c9c0e9501f2848cf83077c8fc493e494703461c5f`
- dependencyDigests: `{}`
- passages: dimona-royal-decree-2002/p-3279475c267de8638d7e6b0b (context), dimona-royal-decree-2002/p-36cadf589131f2f9fab1d2ae (cited), dimona-royal-decree-2002/p-416033577be867e70ff52c00 (context), dimona-royal-decree-2002/p-8efb5544403bf2965410e7ab (context), dimona-royal-decree-2002/p-23ee406f7dfdf156c4475a1a (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-73b1e560-7bba-4836-b040-ffed7e2669cb","kind":"deadline","title":"A Dimona declaration can be cancelled until the end of the calendar day it concerns","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"dimona-royal-decree-2002","passageId":"p-36cadf589131f2f9fab1d2ae","quote":"Een DIMONA-aangifte kan tot het einde van de kalenderdag waarop deze betrekking heeft worden geannuleerd."},{"id":"e2","sourceId":"dimona-royal-decree-2002","passageId":"p-36cadf589131f2f9fab1d2ae","quote":"Als de DIMONA-aangifte sloeg op een periode die twee kalenderdagen of meer bestrijkt, dient deze te worden geannuleerd uiterlijk op het einde van de eerste kalenderdag van de prestatie dat was voorzien."},{"id":"e3","sourceId":"dimona-royal-decree-2002","passageId":"p-23ee406f7dfdf156c4475a1a","quote":"De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, binnen welke termijn een DIMONA kan worden geannuleerd."},{"id":"e4","sourceId":"dimona-royal-decree-2002","passageId":"p-36cadf589131f2f9fab1d2ae","quote":"<ingevoegd bij KB 2006-07-01/62, art. 2; Inwerkingtreding : 01-07-2006>"}],"actor":{"text":"Employer that filed a Dimona declaration.","evidenceIds":["e1"]},"action":{"text":"May cancel the declaration until the end of the calendar day it concerns; for a declaration covering two or more days, at the latest by the end of the first planned calendar day.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Art. 9sexies implements the King's power under art. 9quater to set the cancellation deadline.","evidenceIds":["e3"]}],"timing":[{"text":"End of the calendar day; for multi-day periods, end of the first planned day.","evidenceIds":["e1","e2"]}],"limitations":["Research package rq-6b5c606274ed5de6547b0a3a45d368a5; reading of the archived Justel consolidated text of the royal decree of 5 November 2002 introducing an immediate declaration of employment (Dimona), text updated to 31 March 2022 (royal decree).","Amendments after 31 March 2022, current applicability and effective period are unverified; RSZ/ONSS Dimona instructions and the current technical contract were not checked. The archived HTML renders legacy-encoded characters as U+FFFD; quotes keep them.","Inserted by royal decree of 1 July 2006 (in force 1 July 2006); whether it applies to all Dimona types or only the occasional-worker regime is not explicit in the text and not verified. Neighbouring art. 9quater (p-23ee406f7dfdf156c4475a1a) read.","No executable rule; empty collections do not imply absence. Never report a Dimona as accepted without the institution's positive confirmation."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2006-07-01","evidenceIds":["e1","e2","e4"],"note":"Entry into force of Art. 9sexies of the royal decree of 5 November 2002, inserted by the royal decree of 1 July 2006, as shown by Justel. The enabling Art. 9quater is older (1 July 2005). The archived text shows no later amendment of Art. 9sexies."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-2108465c-10de-45e1-abc4-a21d1b6161dc

- inputSha256: `4385d219af7cb0e921b43b9d626004a5e960894e4deffa3e7cadb917f46442cb`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-c2271c5d542349bab606b274 (context), economic-law-code-2013/p-3bcae0f8d44af6627a0f9d3e (cited), economic-law-code-2013/p-c1230ed42d83cfa2f87e4ff4 (context), economic-law-code-2013/p-c826efdb30dd847471766429 (context), economic-law-code-2013/p-5c4dde5aca5a5cf61769dc60 (cited), economic-law-code-2013/p-7f10372c54b62a55510fe84e (context), economic-law-code-2013/p-f7b123ae96304aa56d4040ad (cited), economic-law-code-2013/p-07b0c1b38e7429f2720932e7 (cited), economic-law-code-2013/p-5e1386d6baaf569648a14bb4 (context), economic-law-code-2013/p-f3ecf84fde57066cd9d68642 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2108465c-10de-45e1-abc4-a21d1b6161dc","kind":"obligation","title":"When the continuity of an enterprise in judicial reorganisation requires a smaller wage bill, the reorganisation plan must contain a social section, which may provide for dismissals, after hearing the staff representatives, and the debtor must inform them of the plan (Code of Economic Law arts. XX.74/1, XX.77 § 7, XX.83/4 and XX.83/8)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-3bcae0f8d44af6627a0f9d3e","quote":"een vermindering van de loonmassa vereist, wordt in een sociaal luik van het reorganisatieplan voorzien, voor zover over een dergelijk plan niet eerder was onderhandeld. In voorkomend geval kan het in ontslagen voorzien."},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-3bcae0f8d44af6627a0f9d3e","quote":"Bij de uitwerking van dit plan worden de vertegenwoordigers van het personeel in de ondernemingsraad"},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-3bcae0f8d44af6627a0f9d3e","quote":"de vakbondsafvaardiging of, indien er geen is, een werknemersafvaardiging gehoord"},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-5c4dde5aca5a5cf61769dc60","quote":"De schuldenaar, voorlopige bewindvoerder of herstructureringsdeskundige informeert de vertegenwoordigers van de werknemers, bedoeld in artikel XX.74/1, derde lid, over de inhoud van dit plan"},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-07b0c1b38e7429f2720932e7","quote":"een vermindering van de loonmassa vereist, wordt in een sociaal luik van het reorganisatieplan voorzien, voor zover over een dergelijk plan niet eerder was onderhandeld. In voorkomend geval kan het in ontslagen voorzien."},{"id":"e6","sourceId":"economic-law-code-2013","passageId":"p-f7b123ae96304aa56d4040ad","quote":"de modaliteiten van informatieverstrekking aan en raadpleging van de werknemersvertegenwoordigers;"},{"id":"e7","sourceId":"economic-law-code-2013","passageId":"p-f7b123ae96304aa56d4040ad","quote":"in voorkomend geval, de algemene gevolgen voor de werkgelegenheid, zoals ontslagen, werktijdverkortingsregelingen of andere soortgelijke gevolgen;"},{"id":"e8","sourceId":"economic-law-code-2013","passageId":"p-3bcae0f8d44af6627a0f9d3e","quote":"(1)<Ingevoegd bij W 2023-06-07/07, art. 105, 122; Inwerkingtreding : 01-09-2023>"},{"id":"e9","sourceId":"economic-law-code-2013","passageId":"p-5c4dde5aca5a5cf61769dc60","quote":"(1)<W 2023-06-07/07, art. 110, 122; Inwerkingtreding : 01-09-2023>"},{"id":"e10","sourceId":"economic-law-code-2013","passageId":"p-f7b123ae96304aa56d4040ad","quote":"(1)<Ingevoegd bij W 2023-06-07/07, art. 127, 122; Inwerkingtreding : 01-09-2023>"},{"id":"e11","sourceId":"economic-law-code-2013","passageId":"p-07b0c1b38e7429f2720932e7","quote":"(1)<Ingevoegd bij W 2023-06-07/07, art. 131, 122; Inwerkingtreding : 01-09-2023>"}],"actor":{"text":"Debtor in judicial reorganisation by collective agreement (or its provisional administrator or restructuring expert) that drafts the reorganisation plan, as employer of the staff concerned.","evidenceIds":["e1","e4"]},"action":{"text":"Includes a social section in the reorganisation plan when continuity requires reducing the wage bill (which may provide for dismissals), hears the staff representatives while drafting it, and informs the employee representatives of the content of the plan.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"The social section is required only where the continuity of the enterprise requires a reduction of the wage bill and no such plan was negotiated earlier.","evidenceIds":["e1"]},{"text":"The representatives heard are those in the works council; failing one, the committee for prevention and protection at work; failing one, the union delegation; failing one, a worker delegation.","evidenceIds":["e2","e3"]},{"text":"For the public reorganisation of large enterprises (art. XX.83/1 ff.) art. XX.83/8 repeats the same rule, and the plan must also describe how employee representatives are informed and consulted and the general consequences for employment such as dismissals or short-time working (art. XX.83/4 § 2, 7°, c) and d)).","evidenceIds":["e5","e6","e7"]}],"timing":[{"text":"Art. XX.74/1 was inserted by the law of 7 June 2023, in force on 1 September 2023.","evidenceIds":["e8"]}],"limitations":["Research package rq-ab212e79436b59cbc5a56858e1fc1120 (arts. XX.74/1, XX.77, XX.83/4 and XX.83/8).","Source: Code of Economic Law of 28 February 2013 (economic-law-code-2013), Justel consolidated Dutch text as archived. The archive carries amendments up to at least the law of 20 July 2026 (in force 20 November 2026). The passages have no version ID and the registry records no effective dates, so force on the research date (8 December 2026) and any later amendment were not verified against the Belgian Official Gazette.","The extracted text replaces accented characters, degree signs and the section sign with a replacement character; quotes are cut to avoid those characters, so some quotes stop mid-sentence. Read the original article before relying on the wording.","The texts do not say what a social section must contain, how the hearing is organised or recorded, or how it relates to collective dismissal procedures under employment law, which were not read. Art. XX.83/8 sits in the chapter for large enterprises (arts. XX.83/1 ff.); the thresholds of art. XX.83/1 were read but not quoted here.","Flie does not model reorganisation procedures. The proposition matters only if a company in reorganisation needs staff lists or planning data for the social section; no such feature is proposed.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-09-01","evidenceIds":["e8","e9","e10","e11"],"note":"Start that Justel shows for Arts. XX.74/1, XX.77, XX.83/4 and XX.83/8 of the Code of Economic Law, all inserted or replaced by the Act of 7 June 2023. An earlier wording may have applied before this date. The transitional rules of the Act of 7 June 2023 for procedures opened earlier are not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6d26adcd-7273-442d-bf65-888b24636383

- inputSha256: `40b93d568ecea10cacea166658a127f829b8fdd3ada232dad35a60f4aea3bf7f`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-0d6ad8d2199c8d51d6d3fa7c (context), economic-law-code-2013/p-c2271c5d542349bab606b274 (cited), economic-law-code-2013/p-3bcae0f8d44af6627a0f9d3e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6d26adcd-7273-442d-bf65-888b24636383","kind":"prohibition","title":"A judicial reorganisation plan may not reduce or waive suspended claims arising from work performed (other than tax and social contributions), maintenance debts, personal-injury damages or criminal fines (Code of Economic Law art. XX.73)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-c2271c5d542349bab606b274","quote":"Het reorganisatieplan kan niet voorzien in:"},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-c2271c5d542349bab606b274","quote":"een vermindering of kwijtschelding van schuldvorderingen in de opschorting ontstaan uit arbeidsprestaties met uitsluiting van de fiscale of sociale bijdragen of schulden;"},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-c2271c5d542349bab606b274","quote":"een vermindering van de onderhoudsschulden"},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-c2271c5d542349bab606b274","quote":"een vermindering of kwijtschelding van strafrechtelijke boeten."},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-c2271c5d542349bab606b274","quote":"W 2023-06-07/07, art. 103, 122; Inwerkingtreding : 01-09-2023"},{"id":"e6","sourceId":"economic-law-code-2013","passageId":"p-c2271c5d542349bab606b274","quote":"noch van de schulden die voor de schuldenaar voortvloeien uit de verplichting tot herstel van de door zijn schuld veroorzaakte schade die verbonden is aan het overlijden of aan de aantasting van de lichamelijke integriteit van een persoon;"},{"id":"e7","sourceId":"economic-law-code-2013","passageId":"p-c2271c5d542349bab606b274","quote":"(1)<Ingevoegd bij W 2017-08-11/14, art. 3, 058; Inwerkingtreding : 01-05-2018>"}],"actor":{"text":"Debtor undertaking (for example an employer) drawing up a reorganisation plan in judicial reorganisation.","evidenceIds":["e1"]},"action":{"text":"May not include in the plan any reduction or waiver of suspended claims arising from work performed (labour), excluding tax or social contributions or debts.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"The plan also may not reduce maintenance debts or damages for death or bodily injury caused by the debtor's fault, nor reduce or waive criminal fines.","evidenceIds":["e3","e6","e4"]}],"timing":[{"text":"Text at the head of the article was removed by the law of 7 June 2023, in force 1 September 2023 (shown as an omission mark in the archived text).","evidenceIds":["e5"]}],"limitations":["Research package rq-da1e2aa0baea13891800fce4bfc0d2ef.","Source: Code of Economic Law of 28 February 2013 (economic-law-code-2013), Justel consolidated Dutch text as archived. The archive carries amendments up to at least the law of 20 July 2026 (in force 20 November 2026). The passages have no version ID and the registry records no effective dates, so force on the research date (8 December 2026) and any later amendment were not verified against the Belgian Official Gazette.","The extracted text replaces accented characters, degree signs and the section sign with a replacement character; quotes are cut to avoid those characters, so some quotes stop mid-sentence. Read the original article before relying on the wording.","The text removed at the head of the article and the plan rules of arts. XX.70/1 to XX.76 were not read. For Flie, approved time records support workers' wage claims, which a reorganisation plan cannot cut; this is an interpretation.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-09-01","evidenceIds":["e5","e7"],"note":"Start of the current text of Art. XX.73 of the Code of Economic Law, after the Act of 7 June 2023 removed its opening words. The quoted prohibitions themselves carry the older note of 1 May 2018 and probably applied from then; the removed words are not archived, so the later date is used. The transitional rules of the Act of 7 June 2023 for procedures opened earlier are not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-95b81b94-ba24-415a-a38b-6aa7a7e4f796

- inputSha256: `4a68520fa3475425d8a89b2de49f272bbe5e3183272d9e739eb33e3e1a285200`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-44fe2fda16ded57c28014f68 (context), economic-law-code-2013/p-69abcc7364c9b750a259c1bc (cited), economic-law-code-2013/p-e7e20267d29e75156dca73c7 (cited), economic-law-code-2013/p-b0cae0b84596963d98b71593 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-95b81b94-ba24-415a-a38b-6aa7a7e4f796","kind":"prohibition","title":"Trade-secret rules may not be used to restrict employee mobility, honestly acquired experience and skills, or to add contractual restrictions beyond EU or national law (Code of Economic Law art. XI.332/2 § 2)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-69abcc7364c9b750a259c1bc","quote":"De bepalingen betreffende bedrijfsgeheimen mogen niet worden opgevat als een grond om de mobiliteit van werknemers te beperken."},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-69abcc7364c9b750a259c1bc","quote":"werknemers te beperken in het gebruik van informatie die geen bedrijfsgeheim als omschreven in artikel I.17/1"},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-69abcc7364c9b750a259c1bc","quote":"werknemers te beperken in het gebruik van ervaringen en vaardigheden die zij op eerlijke wijze tijdens de normale uitoefening van hun functie hebben opgedaan"},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-69abcc7364c9b750a259c1bc","quote":"andere aanvullende beperkingen op te leggen aan werknemers in hun arbeidsovereenkomsten dan die welke zijn opgelegd in overeenstemming met het recht van de Europese Unie of het nationale recht."},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-e7e20267d29e75156dca73c7","quote":"Ingevoegd bij W 2018-07-30/18, art. 6, 064; Inwerkingtreding : 24-08-2018"}],"actor":{"text":"Employer or other holder of a trade secret relying on the trade-secret provisions of Book XI, title 8/1 against (former) employees.","evidenceIds":["e1"]},"action":{"text":"May not rely on the trade-secret provisions to restrict worker mobility: they give no ground to limit a worker's use of information that is not a trade secret, of experience and skills honestly acquired in the normal course of the job, or to impose contractual restrictions beyond those allowed by EU or national law.","evidenceIds":["e1","e2","e3","e4"]},"timing":[{"text":"Art. XI.332/2 was inserted by the law of 30 July 2018 and is in force from 24 August 2018.","evidenceIds":["e5"]}],"limitations":["Research package rq-ddb773a439f7cab7b071586ca91b4b58. The index labels passage p-69abcc7364c9b750a259c1bc as art. XI.332; the cited text is art. XI.332/2 § 2. The commencement note of art. XI.332/2 sits at the start of the next passage, p-e7e20267d29e75156dca73c7.","Source: Code of Economic Law of 28 February 2013 (economic-law-code-2013), Justel consolidated Dutch text as archived. The archive carries amendments up to at least the law of 20 July 2026 (in force 20 November 2026). The passages have no version ID and the registry records no effective dates, so force on the research date (8 December 2026) and any later amendment were not verified against the Belgian Official Gazette.","The extracted text replaces accented characters, degree signs and the section sign with a replacement character; quotes are cut to avoid those characters, so some quotes stop mid-sentence. Read the original article before relying on the wording.","The definition of trade secret in art. I.17/1, 1° and the rules on non-competition clauses in the Employment Contracts Act of 3 July 1978 were not read for this proposition.","For Flie this bears on employee data exports and offboarding: Flie should not present trade-secret protection as a basis to withhold a worker's own records or skills data; that reading is an interpretation, not stated in the text.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-08-24","evidenceIds":["e5"],"note":"Entry into force of Art. XI.332/2 of the Code of Economic Law, inserted by Art. 6 of the Act of 30 July 2018. The archived text shows no later amendment of this article."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a39648c0-465e-4c5e-971e-76cae9a08cbf

- inputSha256: `b11db6e242c28bb9771afeb1ffc928fae8b973259ee6df9234f3cefca03344e1`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-1638bad81989ff286078179e (context), economic-law-code-2013/p-c407a738755e4dbc740ff39a (cited), economic-law-code-2013/p-975c0b2138cc93054c7abfa5 (cited), economic-law-code-2013/p-91787890fab12d9eebe4b698 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a39648c0-465e-4c5e-971e-76cae9a08cbf","kind":"obligation","title":"A debtor must file for bankruptcy within one month of ceasing payments, inform the works council (or the prevention committee, union delegation or worker delegation) by then, and attach payroll records: the personnel register, the individual accounts for the current and previous calendar year and its social secretariat details; a social secretariat must supply them free of charge if the debtor cannot (Code of Economic Law arts. XX.102 and XX.103)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-c407a738755e4dbc740ff39a","quote":"De schuldenaar is verplicht, binnen een maand nadat hij heeft opgehouden te betalen, daarvan aangifte te doen ter griffie van de bevoegde rechtbank."},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-c407a738755e4dbc740ff39a","quote":"Uiterlijk op dat moment moeten de aangifte alsmede de gegevens tot staving van de staat van faillissement worden meegedeeld aan de ondernemingsraad of, indien er geen is, het comit"},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-c407a738755e4dbc740ff39a","quote":"Deze aangifte en deze gegevens worden daar besproken."},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-c407a738755e4dbc740ff39a","quote":"De verplichting tot aangifte is opgeschort vanaf de neerlegging van een verzoekschrift tot gerechtelijke reorganisatie"},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-c407a738755e4dbc740ff39a","quote":"is niet toepasselijk op de verenigingen zonder winstoogmerk, de internationale verenigingen zonder winstoogmerk, de stichtingen"},{"id":"e6","sourceId":"economic-law-code-2013","passageId":"p-975c0b2138cc93054c7abfa5","quote":"de gegevens over de plaats waar de boekhouding zich bevindt, met aanduiding of deze gehouden worden door derden;"},{"id":"e7","sourceId":"economic-law-code-2013","passageId":"p-975c0b2138cc93054c7abfa5","quote":"in de mate de schuldenaar personeel tewerkstelt of heeft tewerkgesteld de laatste achttien maanden, het personeelsregister, de individuele rekening, zoals bepaald in artikel 4,"},{"id":"e8","sourceId":"economic-law-code-2013","passageId":"p-975c0b2138cc93054c7abfa5","quote":"zowel die van het afgelopen kalenderjaar als die van het lopende kalenderjaar, de gegevens met betrekking tot het sociaal secretariaat en de sociale kassen waarbij de onderneming aangesloten is"},{"id":"e9","sourceId":"economic-law-code-2013","passageId":"p-975c0b2138cc93054c7abfa5","quote":"de toegangscode die de Rijksdienst voor Sociale Zekerheid aan de onderneming heeft toegekend en die de raadpleging mogelijk maakt van het elektronisch personeelsregister"},{"id":"e10","sourceId":"economic-law-code-2013","passageId":"p-975c0b2138cc93054c7abfa5","quote":"een lijst met naam en adres van de klanten en leveranciers;"},{"id":"e11","sourceId":"economic-law-code-2013","passageId":"p-975c0b2138cc93054c7abfa5","quote":"dan neemt het sociaal secretariaat waarbij de onderneming was aangesloten, deze verplichtingen onmiddellijk en kosteloos op zich, op eenvoudig verzoek van de curatoren."},{"id":"e12","sourceId":"economic-law-code-2013","passageId":"p-975c0b2138cc93054c7abfa5","quote":"de laatste sociale documenten betreffende de werknemers, evenals de documenten die bij het uittreden uit de onderneming vereist zijn."},{"id":"e13","sourceId":"economic-law-code-2013","passageId":"p-975c0b2138cc93054c7abfa5","quote":"De schuldenaar waakt er over dat bij het neerleggen van de stukken, het beroepsgeheim niet wordt geschonden."},{"id":"e14","sourceId":"economic-law-code-2013","passageId":"p-975c0b2138cc93054c7abfa5","quote":"(3)<W 2023-06-07/07, art. 205, 122; Inwerkingtreding : 01-09-2023>"},{"id":"e15","sourceId":"economic-law-code-2013","passageId":"p-c407a738755e4dbc740ff39a","quote":"De aangifte wordt elektronisch gedaan in het register"},{"id":"e16","sourceId":"economic-law-code-2013","passageId":"p-975c0b2138cc93054c7abfa5","quote":"de identiteit van de leden van het comit"},{"id":"e17","sourceId":"economic-law-code-2013","passageId":"p-975c0b2138cc93054c7abfa5","quote":"en van de leden van de vakbondsafvaardiging"},{"id":"e18","sourceId":"economic-law-code-2013","passageId":"p-975c0b2138cc93054c7abfa5","quote":"(1)<Ingevoegd bij W 2017-08-11/14, art. 3, 058; Inwerkingtreding : 01-05-2018>"},{"id":"e19","sourceId":"economic-law-code-2013","passageId":"p-975c0b2138cc93054c7abfa5","quote":"[3 Het sociaal secretariaat of de sociale dienstverrichter bezorgen kosteloos, op eenvoudig verzoek van de curator,]3"},{"id":"e20","sourceId":"economic-law-code-2013","passageId":"p-c407a738755e4dbc740ff39a","quote":"(1)<Ingevoegd bij W 2017-08-11/14, art. 3, 058; Inwerkingtreding : 01-05-2018>"},{"id":"e21","sourceId":"economic-law-code-2013","passageId":"p-975c0b2138cc93054c7abfa5","quote":"(4)<W 2025-06-05/09, art. 10, 142; Inwerkingtreding : 01-01-2026>"}],"actor":{"text":"Debtor enterprise that has ceased payments (for example a construction company as employer), and its social secretariat or social service provider.","evidenceIds":["e1","e11"]},"action":{"text":"Files a declaration of cessation of payments with the court registry (electronically in the register) within one month, communicates it with the supporting data to the employee body by the time of filing, and attaches the documents listed in art. XX.103, including the location of the accounts and, if it employed staff in the last eighteen months, the personnel register, the individual accounts of the current and previous calendar year, its social secretariat and social funds and the identity of prevention committee and union delegation members, plus a list of customers and suppliers.","evidenceIds":["e1","e2","e3","e6","e7","e8","e10","e15","e16","e17"]},"conditions":[{"text":"Where applicable the debtor also gives the access code assigned by the National Social Security Office that allows consultation of the electronic personnel register.","evidenceIds":["e9"]},{"text":"The debtor ensures that professional secrecy is not breached when filing the documents.","evidenceIds":["e13"]}],"exceptions":[{"text":"The filing duty is suspended while a reorganisation petition and the resulting stay run, and does not apply to non-profit associations, international non-profit associations and foundations.","evidenceIds":["e4","e5"]},{"text":"If the debtor cannot attach the individual accounts or the access code, its social secretariat takes over these duties immediately and free of charge on the curators' request; the social secretariat or social service provider also supplies, free of charge on the curator's request, the last social documents on the workers and the documents required on leaving the enterprise.","evidenceIds":["e11","e19","e12"]}],"timing":[{"text":"Art. XX.103 was inserted by the law of 11 August 2017, in force on 1 May 2018. In the sentence on the last social documents and exit documents, the opening words (the social secretariat or social service provider supply free of charge on the curator's simple request) carry amendment note 3: law of 7 June 2023, in force on 1 September 2023. The archived text does not show the earlier wording, so it does not show that the duty itself was new in 2023.","evidenceIds":["e18","e19","e14"]}],"limitations":["Research package rq-6664c2d020b14c8592164929415b3489 (arts. XX.102 and XX.103).","Source: Code of Economic Law of 28 February 2013 (economic-law-code-2013), Justel consolidated Dutch text as archived. The archive carries amendments up to at least the law of 20 July 2026 (in force 20 November 2026). The passages have no version ID and the registry records no effective dates, so force on the research date (8 December 2026) and any later amendment were not verified against the Belgian Official Gazette.","The extracted text replaces accented characters, degree signs and the section sign with a replacement character; quotes are cut to avoid those characters, so some quotes stop mid-sentence. Read the original article before relying on the wording.","Royal Decree no. 5 of 23 October 1978 on social documents (individual account) is referenced but its art. 4 was not read here; the form of the declaration set by the King was not read.","For Flie the relevant point is that personnel and individual-account data must be producible on short notice in an insolvency, even if the company has stopped paying its provider; Flie does not keep the legal personnel register or individual accounts unless a company configures it to.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e14","e18","e20","e21"],"note":"Start of the current list of documents in Art. XX.103 of the Code of Economic Law, to which this record refers as a whole: item 6° (consumers who gave a personal security) was last amended from 1 January 2026. The parts that the record quotes are older: 1 September 2023 for the sentence on the last social documents, 1 May 2018 for the rest of Arts. XX.102 and XX.103."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ab850b00-e2fa-46e0-9eea-1f608a7d744e

- inputSha256: `e8362c4b831102e4574755eb25e20c448153c187605db3d5541c6f0bd2e90dee`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-f7b123ae96304aa56d4040ad (context), economic-law-code-2013/p-07b0c1b38e7429f2720932e7 (cited), economic-law-code-2013/p-5e1386d6baaf569648a14bb4 (context), economic-law-code-2013/p-a931b7c17ac507b64e8b569d (context), economic-law-code-2013/p-7cd9c6aea300a96d2bdc9c21 (cited), economic-law-code-2013/p-f3ecf84fde57066cd9d68642 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-ab850b00-e2fa-46e0-9eea-1f608a7d744e","kind":"prohibition","title":"In the public reorganisation of large enterprises a reorganisation plan may not reduce or waive suspended claims arising from work performed (other than tax and social contributions or debts), maintenance debts, personal-injury damages or criminal fines (Code of Economic Law art. XX.83/7, with art. XX.83/1)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-07b0c1b38e7429f2720932e7","quote":"Het reorganisatieplan kan niet voorzien in:"},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-07b0c1b38e7429f2720932e7","quote":"een vermindering of kwijtschelding van schuldvorderingen in de opschorting ontstaan uit arbeidsprestaties met uitsluiting van de fiscale of sociale bijdragen of schulden;"},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-07b0c1b38e7429f2720932e7","quote":"van de schulden die voor de schuldenaar voortvloeien uit de verplichting tot herstel van de door zijn schuld veroorzaakte schade die verbonden is aan het overlijden of aan de aantasting van de lichamelijke integriteit van een persoon;"},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-07b0c1b38e7429f2720932e7","quote":"een vermindering of kwijtschelding van strafrechtelijke boeten.]1"},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-7cd9c6aea300a96d2bdc9c21","quote":"Dit hoofdstuk is toepasselijk op vennootschappen, verenigingen of stichtingen die een of meer van de volgende criteria overschrijden gedurende twee achtereenvolgende boekjaren:"},{"id":"e6","sourceId":"economic-law-code-2013","passageId":"p-7cd9c6aea300a96d2bdc9c21","quote":"- jaargemiddelde van het aantal werknemers: 250;"},{"id":"e7","sourceId":"economic-law-code-2013","passageId":"p-7cd9c6aea300a96d2bdc9c21","quote":"jaaromzet exclusief de belasting over de toegevoegde waarde: 40.000.000 euro;"},{"id":"e8","sourceId":"economic-law-code-2013","passageId":"p-7cd9c6aea300a96d2bdc9c21","quote":"balanstotaal: 20.000.000 euro."},{"id":"e9","sourceId":"economic-law-code-2013","passageId":"p-7cd9c6aea300a96d2bdc9c21","quote":"uitdrukkelijk gekozen hebben om hun reorganisatieplan aan dit hoofdstuk te onderwerpen"},{"id":"e10","sourceId":"economic-law-code-2013","passageId":"p-07b0c1b38e7429f2720932e7","quote":"(1)<Ingevoegd bij W 2023-06-07/07, art. 130, 122; Inwerkingtreding : 01-09-2023>"},{"id":"e11","sourceId":"economic-law-code-2013","passageId":"p-7cd9c6aea300a96d2bdc9c21","quote":"Dit hoofdstuk is ook toepasselijk op ondernemingen waartussen een relatie van verbondenheid bestaat"},{"id":"e12","sourceId":"economic-law-code-2013","passageId":"p-07b0c1b38e7429f2720932e7","quote":"een vermindering van de onderhoudsschulden"},{"id":"e13","sourceId":"economic-law-code-2013","passageId":"p-f3ecf84fde57066cd9d68642","quote":"(1)<Ingevoegd bij W 2023-06-07/07, art. 122, 122; Inwerkingtreding : 01-09-2023>"}],"actor":{"text":"Debtor (or its provisional administrator or restructuring expert) drafting a reorganisation plan under chapter 3 of title V of Book XX, public judicial reorganisation by collective agreement for large enterprises.","evidenceIds":["e1","e5"]},"action":{"text":"Does not include in the plan any reduction or waiver of suspended claims arising from work performed, except for the tax or social contributions or debts linked to them, nor any reduction of maintenance debts or of personal-injury or death damages, nor any reduction or waiver of criminal fines.","evidenceIds":["e1","e2","e12","e3","e4"]},"conditions":[{"text":"The chapter applies to companies, associations or foundations exceeding at least one of these criteria for two consecutive financial years, to connected enterprises that together exceed them, and to debtors that expressly opted for it.","evidenceIds":["e5","e11","e9"]}],"timing":[{"text":"Art. XX.83/7 was inserted by the law of 7 June 2023, in force on 1 September 2023.","evidenceIds":["e10"]}],"quantities":[{"text":"Thresholds: an annual average of 250 employees, annual turnover excluding VAT of EUR 40,000,000 or a balance-sheet total of EUR 20,000,000.","evidenceIds":["e6","e7","e8"]}],"limitations":["Research package rq-ab212e79436b59cbc5a56858e1fc1120 (arts. XX.83/1 and XX.83/7).","Source: Code of Economic Law of 28 February 2013 (economic-law-code-2013), Justel consolidated Dutch text as archived. The archive carries amendments up to at least the law of 20 July 2026 (in force 20 November 2026). The passages have no version ID and the registry records no effective dates, so force on the research date (8 December 2026) and any later amendment were not verified against the Belgian Official Gazette.","The extracted text replaces accented characters, degree signs and the section sign with a replacement character; quotes are cut to avoid those characters, so some quotes stop mid-sentence. Read the original article before relying on the wording.","Art. XX.73 contains the same protection for the ordinary reorganisation plan and is covered by proposition lk-6d26adcd-7273-442d-bf65-888b24636383; this proposition adds the large-enterprise chapter. Whether the closed procedure of arts. XX.83/31 ff. applies art. XX.83/7 through art. XX.83/32 was not resolved.","Most construction companies using Flie are expected to fall below the thresholds; this was not verified for any company.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-09-01","evidenceIds":["e10","e13"],"note":"Entry into force of Arts. XX.83/1 and XX.83/7 of the Code of Economic Law, both inserted by the Act of 7 June 2023. The archived text shows no later amendment of these articles. The transitional rules of the Act of 7 June 2023 for procedures opened earlier are not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### annual-holidays-royal-decree-1967 p-0fb7dea9cf960da2579317a2 (context by lk-8e96ee32-b28b-4cc0-a92c-d8ffc8ae219e)

```text
Art. 63. De paritaire comités kunnen beslissingen treffen omtrent de datum van de vakantie en de eventuele verdeling ervan. De Minister van Sociale Voorzorg moet ten laatste op 31 december van het jaar dat datgene voorafgaat waarin de vakantie moet worden genomen, over deze beslissingen worden ingelicht.
Indien het paritair comité zijn beslissing op genoemde datum niet heeft meegedeeld, mag de ondernemingsraad omtrent ditzelfde object beslissingen treffen. Bij ontstentenis van ondernemingsraad of indien de ondernemingsraad geen beslissing heeft getroffen mogen de regelingen op het vlak van de onderneming getroffen worden tussen de werkgever eendeels en de syndicale afvaardiging anderdeels of bij ontstentenis van deze laatste, de werknemers. Indien op deze verschillende vlakken geen beslissing wordt genomen, worden de regelingen getroffen bij individueel akkoord tussen de werkgever en de werknemer.
```

### annual-holidays-royal-decree-1967 p-1a6b6819cf7134e8e15dd991 (cited by lk-8e96ee32-b28b-4cc0-a92c-d8ffc8ae219e)

```text
Art. 64.Navolgende regels zijn van toepassing zowel voor de collectieve maatregelen als voor de individuele akkoorden :
1° de vakantie moet worden toegekend binnen de twaalf maanden die op het einde van het vakantiedienstjaar volgen;
[2 1°/1 onverminderd de bepaling onder 1°, moet de nog op te nemen vakantie ingevolge één der oorzaken van de schorsingen voorzien in de artikelen 16, 1°, 2°, 3°, 4°, 15°, 18°, 19°, 22° en 24°, en 41, 1°, 2°, 3°, 4°, 13°, 15°, 16°, 21° en 23°, worden opgenomen in de vierentwintig maanden die volgen op het einde van het vakantiejaar waarop deze nog te nemen vakantiedagen betrekking hebben;]2
2° wanneer het om gezinshoofden gaat, wordt de vakantie bij voorkeur toegekend tijdens de schoolvakantie;
3° een ononderbroken vakantieperiode van een week moet in elk geval worden gewaarborgd;
4° een ononderbroken periode van drie weken en van twee weken vakantie, moet tussen 1 mei en 31 oktober worden gewaarborgd respectievelijk aan de werknemers die geen 18 jaar oud zijn bij het verstrijken van het vakantiedienstjaar en aan de andere werknemers, behoudens andersluidend verzoek van de betrokkenen;
5° (met betrekking tot de vakantieperiode buiten de eerste twee of drie weken, naargelang de werknemers bij het verstrijken van het vakantiedienstjaar ten minste 18 jaar zijn of jonger, dienen de toekenningsmodaliteiten van dien aard te zijn dat de globale aan de produktie bestede tijd maximaal wordt gevrijwaard; indien mogelijk dienen deze vakantiedagen opgenomen te worden tijdens de periodes van afnemende aktiviteit, of naar aanleiding van gewestelijke, plaatselijke of andere feestdagen;) <KB 9-4-1975, art. 8>
6° (onverminderd de bepalingen bedoeld sub 3° en 4° mag de vakantie niet bij halve dagen genomen worden behoudens wat betreft :
a) de halve dagen vakantie die met een halve dag gewone inactiviteit aangevuld worden [1 of met een halve dag aanvullende vakantie]1;
[1 a/1 de halve dagen aanvullende vakantie die worden aangevuld ofwel met een halve dag gewone inactiviteit, ofwel met een halve dag gewone vakantie;]1
b) de verdeling in halve dagen van drie dagen van de vierde vakantieweek, op aanvraag van de werknemer. De werkgever mag zich echter tegen deze verdeling verzetten, indien dit van aard is om het werk in de onderneming te storen). <KB 17-7-1979, art. 7>
----------
(1)<KB 2013-08-30/31, art. 9, 051; Inwerkingtreding : 01-01-2013>
(2)<KB 2023-02-08/08, art. 5, 063; Inwerkingtreding : 01-01-2023>
```

### annual-holidays-royal-decree-1967 p-58dd5f4cd45ca801a01a3195 (context by lk-8e96ee32-b28b-4cc0-a92c-d8ffc8ae219e)

```text
Art. 65. Bij ontstentenis van beslissing of van collectief akkoord omtrent de data van de vakantie en de eventuele verdeling ervan, kan de werknemer die 18 jaar oud is bij het verstrijken van het vakantiedienstjaar vragen dat de derde vakantieweek bij de eerste twee wordt gevoegd; de werkgever kan zich hiertegen evenwel verzetten, indien zulks de organisatie van het werk zou kunnen verstoren.
(De vierde week kan op dezelfde wijze bij de andere vakantieweken gevoegd worden, ongeacht de leeftijd van de werknemer.) <KB 9-4-1975, art. 9>
```

### cao-deposit-notice-2026-04-23 p-97c22ac8b0fdcb6374cbc68c (context by lk-1f161aa2-3220-4a8b-989a-ada973200ea3)

```text
- vervanging van overeenkomst nummer 196685 van 27/11/2025
- geldigheidsduur : m.i.v. 01/01/2026, voor onbepaalde duur
- registratienummer : 199072/CO/1240000.
PARITAIR SUBCOMITE VOOR DE ELEKTRICIENS: INSTALLATIE EN DISTRIBUTIE
Collectieve arbeidsovereenkomst gesloten op 11/02/2026, neergelegd op 03/03/2026 en geregistreerd op 07/04/2026.
- onderwerp : Nationaal akkoord 2025-2026
- geldigheidsduur : van 01/01/2026 tot 31/12/2027, behoudens andersluidende bepalingen
- registratienummer : 199073/CO/1490100.
PARITAIR SUBCOMITE VOOR DE ELEKTRICIENS: INSTALLATIE EN DISTRIBUTIE
Collectieve arbeidsovereenkomst gesloten op 26/02/2026, neergelegd op 03/03/2026 en geregistreerd op 07/04/2026.
- onderwerp : Werkbaar werk en instroom
- vervanging van overeenkomst nummer 183589 van 16/10/2023
- geldigheidsduur : m.i.v. 01/01/2026, voor onbepaalde duur, behoudens andersluidende bepalingen
- registratienummer : 199074/CO/1490100.
PARITAIR SUBCOMITE VOOR HET TECHNISCH ONDERHOUD, BIJSTAND EN OPLEIDING IN DE LUCHTVAARTSECTOR
Collectieve arbeidsovereenkomst gesloten op 20/03/2026, neergelegd op 24/03/2026 en geregistreerd op 07/04/2026.
- onderwerp : Tijdskrediet met motief en landingsbanen
- geldigheidsduur : van 01/01/2026 tot 31/12/2027
- registratienummer : 199075/CO/3150100.
PARITAIR COMITE VOOR DE AUDIOVISUELE SECTOR
```

### cao-deposit-notice-2026-04-23 p-35ca40bb0667cdf436a7123d (cited by lk-1f161aa2-3220-4a8b-989a-ada973200ea3)

```text
Collectieve arbeidsovereenkomst gesloten op 13/03/2026, neergelegd op 24/03/2026 en geregistreerd op 07/04/2026.
- onderwerp : landingsbanen
- geldigheidsduur : van 01/01/2026 tot 31/12/2027
- registratienummer : 199076/CO/2270000.
AANVULLEND PARITAIR COMITE VOOR DE WERKLIEDEN
Collectieve arbeidsovereenkomst gesloten op 03/03/2026, neergelegd op 17/03/2026 en geregistreerd op 07/04/2026.
- niet van toepassing op :
- arbeiders die tewerkgesteld zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitend gezag van de vader, de moeder of van de voogd
- onderwerp : Minimumuurloon
- vervanging van overeenkomst nummer 175235 van 21/06/2022
- geldigheidsduur : m.i.v. 01/01/2026, voor onbepaalde duur
- registratienummer : 199077/CO/1000000.
AANVULLEND PARITAIR COMITE VOOR DE WERKLIEDEN
Collectieve arbeidsovereenkomst gesloten op 03/03/2026, neergelegd op 17/03/2026 en geregistreerd op 07/04/2026.
- onderwerp : Wijziging van de cao van 20 oktober 2017 betreffende de koopkracht - jaarlijkse premie
- wijziging van overeenkomst nummer 142983 van 20/10/2017
- geldigheidsduur : m.i.v. 01/01/2026, voor onbepaalde duur
- registratienummer : 199078/CO/1000000.
PARITAIR SUBCOMITE VOOR DE EXPLOITATIE VAN BIOSCOOPZALEN
Collectieve arbeidsovereenkomst gesloten op 05/03/2026, neergelegd op 16/03/2026 en geregistreerd op 07/04/2026.
```

### cao-deposit-notice-2026-04-23 p-693ed3ac2732522e6efd4ae0 (context by lk-1f161aa2-3220-4a8b-989a-ada973200ea3)

```text
- onderwerp : Eindeloopbaanverlof
- wijziging van overeenkomst nummer 155543 van 22/10/2019
- geldigheidsduur : m.i.v. 01/01/2026, voor onbepaalde duur
- registratienummer : 199079/CO/3030300.
PARITAIR SUBCOMITE VOOR DE EXPLOITATIE VAN BIOSCOOPZALEN
Collectieve arbeidsovereenkomst gesloten op 05/03/2026, neergelegd op 16/03/2026 en geregistreerd op 07/04/2026.
- onderwerp : Syndicale delegatie
- wijziging van overeenkomst nummer 061394 van 29/01/2002
- geldigheidsduur : m.i.v. 05/03/2026, voor onbepaalde duur
- registratienummer : 199080/CO/3030300.
PARITAIR SUBCOMITE VOOR HET BEDRIJF DER GRINT- EN ZANDGROEVEN WELKE IN OPENLUCHT GEEXPLOITEERD WORDEN IN DE PROVINCIES ANTWERPEN, WEST-VLAANDEREN, OOST-VLAANDEREN, LIMBURG EN VLAAMS-BRABANT
Collectieve arbeidsovereenkomst gesloten op 18/03/2026, neergelegd op 19/03/2026 en geregistreerd op 07/04/2026.
- niet van toepassing op :
- Witzandexploitaties
- onderwerp : Arbeidsvoorwaarden in de grint- en zandgroeven, witzandexploitaties uitgezonderd
- geldigheidsduur : m.i.v. 01/01/2025, voor onbepaalde duur
- registratienummer : 199081/CO/1020600.
PARITAIR SUBCOMITE VOOR HET BEDRIJF DER GRINT- EN ZANDGROEVEN WELKE IN OPENLUCHT GEEXPLOITEERD WORDEN IN DE PROVINCIES ANTWERPEN, WEST-VLAANDEREN, OOST-VLAANDEREN, LIMBURG EN VLAAMS-BRABANT
Collectieve arbeidsovereenkomst gesloten op 18/03/2026, neergelegd op 19/03/2026 en geregistreerd op 07/04/2026.
- niet van toepassing op :
```

### cao-deposit-notice-2026-04-23 p-84e7a997708db3c0f5b5373e (context by lk-2ea600c0-942b-45ed-8db8-b2770dcc9c5e)

```text
- geldigheidsduur : van 01/01/2028 tot 30/06/2029
- registratienummer : 199084/CO/1020600.
PARITAIR SUBCOMITE VOOR HET WEGVERVOER EN DE LOGISTIEK VOOR REKENING VAN DERDEN
Collectieve arbeidsovereenkomst gesloten op 19/03/2026, neergelegd op 24/03/2026 en geregistreerd op 07/04/2026.
- toepassingsgebied :
- Arbeiders en arbeidsters met uitzondering van de studenten aangegeven onder de werknemerscode 840, behorende tot het niet-rijdend personeel, met inbegrip van het garagepersoneel
- onderwerp : Invoering en verhoging van een maaltijdcheque en omzetting van de ecocheques
- vervanging van overeenkomst nummer 171618 van 20/01/2022
- geldigheidsduur : m.i.v. 01/01/2026, voor onbepaalde duur
- registratienummer : 199085/CO/1400300.
PARITAIR SUBCOMITE VOOR DE VERHUIZING
Collectieve arbeidsovereenkomst gesloten op 19/03/2026, neergelegd op 24/03/2026 en geregistreerd op 07/04/2026.
- onderwerp : Sectorale invoering of verhoging van de maaltijdcheque
- vervanging van overeenkomst nummer 197104 van 18/12/2025
- geldigheidsduur : m.i.v. 01/01/2026, voor onbepaalde duur
- registratienummer : 199086/CO/1400500.
PARITAIR COMITE VOOR HET BOUWBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 19/03/2026, neergelegd op 25/03/2026 en geregistreerd op 07/04/2026.
- onderwerp : Aanvullende vergoeding ten laste van Constructiv bij een landingsbaan met 1/5de tijdskrediet
- geldigheidsduur : van 01/01/2026 tot 31/12/2027
```

### cao-deposit-notice-2026-04-23 p-c4ed2da57cb0153f1f146da6 (cited by lk-2ea600c0-942b-45ed-8db8-b2770dcc9c5e)

```text
- registratienummer : 199087/CO/1240000.
PARITAIR COMITE VOOR HET BOUWBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 19/03/2026, neergelegd op 25/03/2026 en geregistreerd op 07/04/2026.
- niet van toepassing op :
- Studenten en arbeiders tewerkgesteld in het kader van een flexi-jobarbeidsovereenkomst
- onderwerp : Toekenning van maaltijdcheques en opheffing van de sectorale ecocheques
- opheffing van overeenkomst nummer 181687 van 26/06/2023
- geldigheidsduur : m.i.v. 01/04/2026, voor onbepaalde duur
- registratienummer : 199088/CO/1240000.
PARITAIR COMITE VOOR HET BOUWBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 19/03/2026, neergelegd op 25/03/2026 en geregistreerd op 07/04/2026.
- onderwerp : Wijziging van de cao van 12 juni 2014 betreffende de sectorale loonschalen
- wijziging van overeenkomst nummer 123027 van 12/06/2014
- geldigheidsduur : m.i.v. 01/04/2026, voor onbepaalde duur
- registratienummer : 199089/CO/1240000.
PARITAIR COMITE VOOR HET BOUWBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 19/03/2026, neergelegd op 25/03/2026 en geregistreerd op 07/04/2026.
- onderwerp : Wijziging van de cao van 12 mei 2022 over de basisveiligheidsopleidingen
- wijziging van overeenkomst nummer 174204 van 12/05/2022
- geldigheidsduur : m.i.v. 01/04/2026, voor onbepaalde duur
```

### cao-deposit-notice-2026-04-23 p-6d2c84fc3e7501fffe8a074b (context by lk-2ea600c0-942b-45ed-8db8-b2770dcc9c5e)

```text
- registratienummer : 199090/CO/1240000.
PARITAIR COMITE VOOR HET BOUWBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 19/03/2026, neergelegd op 25/03/2026 en geregistreerd op 07/04/2026.
- toepassingsgebied :
- Ondernemingen die stortklaar beton produceren en/of leveren
- onderwerp : Wijziging van de cao van 22 juni 2006 tot uitwerking van nieuwe arbeidsregelingen voor bepaalde ondernemingen die ressorteren onder het PC voor het bouwbedrijf
- wijziging van overeenkomst nummer 080435 van 22/06/2006
- geldigheidsduur : m.i.v. 01/04/2026, voor onbepaalde duur, behoudens andersluidende bepalingen
- registratienummer : 199091/CO/1240000.
PARITAIR COMITE VOOR HET DRUKKERIJ-, GRAFISCHE KUNST- EN DAGBLADBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 26/02/2026, neergelegd op 24/03/2026 en geregistreerd op 07/04/2026.
- toepassingsgebied :
- ondernemingen die onder de toepassing vallen van de cao van 18/10/2007 (ondernemingen van de dagbladpers)
- onderwerp : Tijdskrediet voor zorgmotieven
- uitvoering van overeenkomst nummer 110211 van 27/06/2012
- geldigheidsduur : van 01/01/2026 tot 31/12/2026, met opzeggingsbeding
- registratienummer : 199092/CO/1300000.
PARITAIR COMITE VOOR TOERISTISCHE ATTRACTIES
Collectieve arbeidsovereenkomst gesloten op 10/03/2026, neergelegd op 25/03/2026 en geregistreerd op 07/04/2026.
- onderwerp : anciënniteitsverlof
```

### pc124-cao-2026-03-19-meal-vouchers p-6ff802cbccae0be6559a8738 (context by lk-2ea600c0-942b-45ed-8db8-b2770dcc9c5e)

```text
gelijkwaardig voordeel, kunnen, als zij dit peuvent, si elles conservent intégralement cet
voordeel integraal behouden, dit aanrekenen op avantage, l'imputer sur l'introduction ou
de invoering of verhoging van de l'augmentation des chèques-repas, comme
maaltijdcheques, zoals bepaald in hoofdstuk 2. prévu au chapitre 2. Cette imputation s'effectue
Deze aanrekening gebeurt forfaitair door de de manière forfaitaire en limitant l'introduction
invoering of verhoging van de tussenkomst van ou l'augmentation de l’intervention patronale
de werkgever in het bedrag van de dans le montant des chèques-repas au 1er avril
maaltijdcheque op 1 april 2026 te beperken tôt 2026 à 1,00 euros par chèque.
1,00 euro per chèque.
Hoofdstuk4- Geldigheidsduur Chapitre 4- Durée de validité
```

### pc124-cao-2026-03-19-meal-vouchers p-070263b7ddaf80b02f649dce (cited by lk-2ea600c0-942b-45ed-8db8-b2770dcc9c5e)

```text
Artikel 21. Deze collectieve arbeidsovereen­ Article 21. La présente convention collective de
komst treedt in werking op 1 april 2026. travail entre en vigueur le 1er avril 2026.
Zij wordt gesloten voor een onbepaalde tijd met Elle est conclue pour une durée indéterminée,
dien verstande dat ze te allen tijde kan worden étant entendu qu'elle peutêtre adaptée à tout
aangepast aan bepalingen van andere in het moment aux dispositions d'autres conventions
Paritair Comité voor het Bouwbedrijf gesloten collectives conclues au sein de la Commission
collectieve arbeidsovereenkomsten. paritaire de la construction.
Zij kan door één der partijen worden opgezegd Elle peut être dénoncée par une des parties,
met in achtneming van een opzeggingstermijn moyennant un préavis de six mois. La
van zes maanden. De opzegging wordt betekend dénonciation est signifiée par lettre
bij aangetekend schrijven, gericht aan de recommandée, adressée au Président de la
Voorzitter van het Paritair Comité voor het Commission paritaire de la Construction.
Bouwbedrijf.
Maaltijdcheques - cao -19/03/2026 - CCT - Chèques repas - 7
```

### cao-deposit-notice-2026-04-23 p-f1c2cef976fdd4e8592bfae4 (context by lk-31d9f301-4c14-4917-a7f6-a0544345db0b)

```text
- onderwerp : Sectorale anciënniteits- en loopbaanverlof
- vervanging van overeenkomst nummer 188078 van 30/04/2024
- geldigheidsduur : m.i.v. 01/01/2026, voor onbepaalde duur
- registratienummer : 198828/CO/2150000.
PARITAIR COMITE VOOR DE BEDIENDEN VAN HET KLEDING- EN CONFECTIEBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 18/02/2026, neergelegd op 26/02/2026 en geregistreerd op 23/03/2026.
- onderwerp : Akkoord van sociale vrede 2025-2026
- geldigheidsduur : van 01/01/2025 tot 31/12/2026, behoudens andersluidende bepalingen
- registratienummer : 198829/CO/2150000.
PARITAIR COMITE VOOR DE GEZONDHEIDSINRICHTINGEN EN -DIENSTEN
Collectieve arbeidsovereenkomst gesloten op 08/12/2025, neergelegd op 17/12/2025 en geregistreerd op 23/03/2026.
- toepassingsgebied :
- Residuaire gezondheidsinrichtingen en -diensten en bicommunautaire gezondheidsinrichtingen en -diensten die door de gemeenschappelijke gemeenschapscommissie worden erkend en/of gesubsidieerd of die onder hun bevoegdheid vallen en gelegen zijn in het Brussels Hoofdstedelijk Gewest
- niet van toepassing op :
- Privé-ziekenhuizen, psychiatrische verzorgingstehuizen, revalidatiecentra, dienst voor thuisverpleging, rusthuizen, rust- en verzorgingstehuizen, serviceflats, dagverzorgingscentra voor bejaarden, dagcentra voor bejaarden, initiatieven voor beschut wonen, wijkgezondheidscentra en diensten voor het bloed van het Rode Kruis van België
- onderwerp : Maatregelen met het oog op de bevordering van de tewerkstelling
- vervanging van overeenkomst nummer 085875 van 08/10/2007
- vervanging van overeenkomst nummer 085876 van 08/10/2007
- geldigheidsduur : m.i.v. 08/12/2025, voor onbepaalde duur
- registratienummer : 198830/CO/3300000.
```

### cao-deposit-notice-2026-04-23 p-9826725a4a6b2df2609045f3 (cited by lk-31d9f301-4c14-4917-a7f6-a0544345db0b)

```text
NATIONALE ARBEIDSRAAD
Collectieve arbeidsovereenkomst gesloten op 24/03/2026, neergelegd op 30/03/2026 en geregistreerd op 31/03/2026.
- toepassingsgebied :
- werknemers van 18 jaar of ouder die normale voltijdse arbeidsprestaties verrichten krachtens een arbeidsovereenkomst
- niet van toepassing op :
- werknemers van 18, 19 en 20 jaar die tewerkgesteld zijn op grond van een overeenkomst voor tewerkstelling van studenten
- onderwerp : cao 43/18 - Wijziging van de cao 43 van 2 mei 1988 betreffende de waarborg van een gemiddeld minimummaandinkomen
- wijziging van overeenkomst nummer 020666 van 02/05/1988
- geldigheidsduur : m.i.v. 01/04/2026, voor onbepaalde duur
- registratienummer : 198963/CO/3000000.
PARITAIR SUBCOMITE VOOR HET KOETSWERK
Collectieve arbeidsovereenkomst gesloten op 22/05/2025, neergelegd op 20/11/2025 en geregistreerd op 31/03/2026.
- toepassingsgebied :
- Werkgevers die aangesloten zijn bij het SAP PSC 149.02 Arbeiders Ondernemingsactiviteit Koetswerk en arbeiders in de Ondernemingsactiviteit Koetswerk
- niet van toepassing op :
- Buiten België gevestigde werkgevers waarvan de werknemers in België gedetacheerd worden
- onderwerp : Wijziging van de cao van 26/11/2024 tot oprichting van het Fonds voorbestaanszekerheid SAP Ondernemingsactiviteit Koetswerk
- vervanging van overeenkomst nummer 191184 van 26/11/2024
- geldigheidsduur : m.i.v. 01/07/2025, voor onbepaalde duur
- registratienummer : 198964/CO/1490200.
```

### cao-deposit-notice-2026-04-23 p-0f3684be46b33186f3665cc8 (context by lk-31d9f301-4c14-4917-a7f6-a0544345db0b)

```text
PARITAIR COMITE VOOR DE WARENHUIZEN
Collectieve arbeidsovereenkomst gesloten op 02/12/2025, neergelegd op 23/12/2025 en geregistreerd op 31/03/2026.
- onderwerp : Beroepsopleiding
- geldigheidsduur : van 01/01/2026 tot 30/06/2027
- registratienummer : 198965/CO/3120000.
PARITAIR COMITE VOOR DE GROTE KLEINHANDELSZAKEN
Collectieve arbeidsovereenkomst gesloten op 02/12/2025, neergelegd op 23/12/2025 en geregistreerd op 31/03/2026.
- onderwerp : Beroepsopleiding
- geldigheidsduur : van 01/01/2026 tot 30/06/2027
- registratienummer : 198966/CO/3110000.
PARITAIR COMITE VOOR DE STOFFERING EN DE HOUTBEWERKING
Collectieve arbeidsovereenkomst gesloten op 11/03/2026, neergelegd op 17/03/2026 en geregistreerd op 31/03/2026.
- onderwerp : Wijziging van de cao van 9 juni 2016 betreffende de écochèques (bedienden)
- wijziging van overeenkomst nummer 134425 van 09/06/2016
- geldigheidsduur : m.i.v. 01/06/2026, voor onbepaalde duur
- registratienummer : 198967/CO/1260000.
PARITAIR SUBCOMITE VOOR HET BEDRIJF DER KALKSTEENGROEVEN, CEMENTFABRIEKEN EN KALKOVENS VAN HET ADMINISTRATIEF ARRONDISSEMENT DOORNIK
Collectieve arbeidsovereenkomst gesloten op 09/03/2026, neergelegd op 18/03/2026 en geregistreerd op 31/03/2026.
- onderwerp : Werkloosheid met bedrijfstoeslag voor sommige oudere mindervalide werknemers en werknemers met ernstige lichamelijke problemen, indien zij worden ontslagen
- vervanging van overeenkomst nummer 196777 van 03/11/2025
```

### chamber-55-3697-016 p-6f1e437d7a7b659584568368 (context by lk-6269f266-f26d-419c-bed4-074fe42cdc1a)

```text
§ 5. Afin de permettre à tout donneur d’ordre ou § 5. Teneinde aan elke opdrachtgever of aannemer de
entrepreneur de respecter l’obligation visée au § 4, le mogelijkheid te geven te voldoen aan de in § 4 bedoelde
donneur d’ordre ou l’entrepreneur peut vérifier à tout verplichting, kan de opdrachtgever of aannemer aan de
moment, sur base des données visées au paragraphe 2, hand van de gegevens bedoeld in paragraaf 2, op elk
si l’entrepreneur ou le sous-traitant a des dettes sociales moment nagaan of de aannemer of onderaannemer
au sens du présent article. sociale schulden heeft in de zin van dit artikel.
CHAMBRE 6 e S E S S I O N D E L A 55 e L É G I S L AT U R E 2023 2024 K A M E R • 6 e Z I T T I N G VA N D E 5 5 e Z I T T I N G S P E R I O D E
DOC 55 3697/016 51
```

### chamber-55-3697-016 p-4307e124d7401a8f385d0332 (cited by lk-6269f266-f26d-419c-bed4-074fe42cdc1a)

```text
§ 6. Le donneur d’ordre qui effectue le paiement de § 6. De opdrachtgever die voor de in § 1 vermelde
tout ou partie du prix des travaux visés au § 1er, à un werken een deel of het geheel van de prijs betaalt aan
entrepreneur pour lequel, au moment du paiement, sur een aannemer van wie, op het ogenblik van de beta-
base de la banque de données accessible au public ling, werd vastgesteld, op basis van de voor het publiek
visée au paragraphe 2, des dettes sociales ont été toegankelijke gegevensbank bedoeld in paragraaf 2, dat
établies, est tenu, lors du paiement, de retenir et de hij sociale schulden heeft, is verplicht bij die betaling 15
verser 15 p.c. du montant dont il est redevable, non pct. van het door hem verschuldigde bedrag, exclusief
compris la taxe sur la valeur ajoutée, à l’Institut national de belasting over de toegevoegde waarde, in te hou-
d’assurances sociales pour travailleurs indépendants, den en te storten aan het Rijksinstituut voor de sociale
selon les modalités déterminées par le Roi. verzekeringen der zelfstandigen, volgens de door de
Koning bepaalde regels.
L’entrepreneur qui effectue le paiement de tout ou partie De aannemer die voor de in § 1 vermelde werken
du prix des travaux visés au § 1er , à un sous-traitant pour een deel of het geheel van de prijs betaalt aan een on-
lequel, au moment du paiement, sur base de la banque deraannemer van wie, op het ogenblik van de betaling,
de données accessible au public, des dettes sociales werd vastgesteld, op basis van een voor het publiek
ont été établies, est tenu, lors du paiement, de retenir et toegankelijke gegevensbank, dat hij sociale schulden
de verser 15 p.c. du montant dont il est redevable, non heeft, is verplicht bij die betaling 15 pct. van het door
compris la taxe sur la valeur ajoutée, à l’Institut national, hem verschuldigde bedrag, exclusief de belasting over
selon les modalités déterminées par le Roi. de toegevoegde waarde, in te houden en te storten aan
het Rijksinstituut, volgens de door de Koning bepaalde
```

### chamber-55-3697-016 p-731628bbe9427abb932b7bc6 (context by lk-6269f266-f26d-419c-bed4-074fe42cdc1a)

```text
regels.
Le Roi détermine le délai dans lequel ce montant est De Koning bepaalt binnen welke termijn dit bedrag
imputé sur le montant des dettes sociales, ainsi que le wordt aangerekend op het bedrag van de sociale schul-
délai et les modalités de remboursement du solde éven- den, alsook de termijn en de nadere regels van terugbeta-
tuel dans la mesure où les versements dépasseraient ling van het eventueel saldo in de mate dat de stortingen
le montant des dettes sociales. het bedrag van de sociale schulden overschrijden.
Le Roi détermine les modalités selon lesquelles les De Koning bepaalt de nadere regelen volgens welke
montants versés en application des alinéas 1er et 2 sont de in toepassing van het eerste en tweede lid gestorte
versés à la caisse d’assurances sociales ou répartis, bedragen doorgestort worden naar het sociaal verze-
le cas échéant, entre diverses caisses d’assurances keringsfonds of desgevallend verdeeld worden onder
sociales. verschillende sociale verzekeringsfondsen.
```

### chamber-55-3697-016 p-a66669a822ecf0bcc6a42ae7 (cited by lk-6269f266-f26d-419c-bed4-074fe42cdc1a)

```text
§ 7. Le présent article n’est pas applicable au donneur § 7. Dit artikel is niet van toepassing op de opdracht-
d’ordre-personne physique qui fait exécuter des travaux gever-natuurlijke persoon die de in § 1 vermelde werken
visés au § 1er , à des fins strictement privées. uitsluitend voor privédoeleinden laat uitvoeren.
```

### chamber-55-3697-016 p-63dbac2ff78a45335d6b3d19 (context by lk-6269f266-f26d-419c-bed4-074fe42cdc1a)

```text
§ 8. Le présent article reste applicable en cas de § 8. Dit artikel blijft van toepassing in geval van fail-
faillite ou de tout autre concours de créanciers de même lissement of elke andere samenloop van schuldeisers
qu’en cas de cession, saisie-arrêt, nantissement, dation alsook bij cessie, beslag onder derden, inpandgeving,
en paiement ou d’action directe visée à l’article 5.110 inbetalinggeving of in artikel 5.110 van het Burgerlijk
du Code Civil.”. Wetboek bedoelde rechtstreekse vordering.”.
```

### chamber-55-3697-016 p-e7ee618b92314c00ff015a8b (cited by lk-6269f266-f26d-419c-bed4-074fe42cdc1a)

```text
§ 1, derde lid;
— la cotisation annuelle forfaitaire visée à l’article 91 — de jaarlijkse forfaitaire bijdrage bedoeld in artikel 91
de la loi du 30 décembre 1992 portant des dispositions van de wet van 30 december 1992 houdende sociale en
sociales et diverses, les majorations visées à l’article 93 diverse bepalingen, de verhogingen bedoeld in artikel 93
de la même loi ainsi que les accessoires dont la société van dezelfde wet, alsook de door de vennootschap
est redevable. verschuldigde aanhorigheden.
Ne sont pas considérées comme dettes sociales au Worden niet beschouwd als sociale schulden in de
sens du présent article: zin van dit artikel:
— les montants visés à l’alinéa précédent, dans la — de bedragen bedoeld in het vorige lid, voor zover
mesure où la somme de ces montants ne dépasse pas de som van deze bedragen niet meer bedraagt dan
le montant de 558,55 euros. Ce montant est lié à l’indice 558,55 euro. Dit bedrag is gekoppeld aan het indexcijfer
visé à l’article 14, § 1er, et est adapté au 1er janvier de bedoeld in artikel 14, § 1, en wordt op 1 januari van ieder
chaque année; jaar aangepast;
— les montants visés à l’alinéa précédent, dans la — de bedragen bedoeld in het vorige lid, voor zover
mesure où le délai de paiement n’est pas encore venu à de betalingstermijn ervan nog niet vervallen is op het
échéance au moment où l’Institut national d’assurances moment waarop het Rijksinstituut voor de sociale verze-
sociales pour travailleurs indépendants vérifie, confor- keringen der zelfstandigen, overeenkomstig paragraaf 2
mément au paragraphe 2, s’il y a des dettes sociales; nagaat of er sociale schulden zijn;
— les montants visés à l’alinéa précédent, dans la — de bedragen bedoeld in het vorige lid, voor zover
mesure où ces montants font l’objet d’un plan d’apure- zij het voorwerp uitmaken van een correct nageleefd
```

### chamber-55-3697-016 p-169532ea13f046bce463d23d (cited by lk-6269f266-f26d-419c-bed4-074fe42cdc1a)

```text
ment dûment respecté auprès de la caisse d’assurances afbetalingsplan bij het sociaal verzekeringsfonds of bij
sociales ou auprès de l’huissier de justice; de gerechtsdeurwaarder;
— les montants visés à l’alinéa précédent, dans — de bedragen bedoeld in het vorige lid, voor zover er
la mesure où il existe déjà une dette dans le chef du in hoofde van de schuldenaar reeds een schuld bestaat
débiteur, telle que visée aux articles 30bis ou 30ter de zoals bedoeld in de artikelen 30bis of 30ter van de wet
la loi du 27 juin 1969 révisant l’arrêté-loi du 28 décembre van 27 juni 1969 tot herziening van de besluitwet van
1944 concernant la sécurité sociale des travailleurs et 28 december 1944 betreffende de maatschappelijke
telle que visée à l’article 55 du Code du recouvrement zekerheid der arbeiders en zoals bedoeld in artikel 55
amiable et forcé des créances fiscales et non fiscales. van het Wetboek van de minnelijke en gedwongen in-
vordering van fiscale en niet-fiscale schuldvorderingen.
Le Roi peut, par arrêté délibéré en Conseil des De Koning kan, bij een besluit vastgesteld na overleg
ministres, porter le montant visé au 5° à maximum in de Ministerraad, het bedrag bedoeld in 5°, verhogen
5.000 euros. tot maximaal 5.000 euro.
Le champ d’application peut être élargi aux travail- Het toepassingsgebied kan worden uitgebreid tot
leurs indépendants qui exercent des activités dans zelfstandigen die activiteiten uitoefenen in andere sec-
d’autres secteurs, après avis du Conseil supérieur des toren, na het advies te hebben ingewonnen van de Hoge
Indépendants et des PME, qui ne rend son avis qu’après Raad voor de Zelfstandigen en de K.M.O., die zijn advies
avoir consulté les secteurs et professions concernés, et uitbrengt na raadpleging van de betrokken sectoren en
s’il existe, l’ordre ou l’institut professionnel établi par la beroepen en als er een bestaat, de beroepsorde die
loi pour la profession concernée. L’avis est rendu dans of het beroepsinstituut dat voor het betrokken beroep
```

### chamber-55-3697-016 p-fafef239d69172a4a4724e39 (context by lk-6269f266-f26d-419c-bed4-074fe42cdc1a)

```text
un délai de quatre mois après la demande faite par le door de wet is aangesteld. Het advies wordt gegeven
ministre qui a le statut social des travailleurs indépen- binnen vier maanden nadat het verzoek werd gedaan
dants dans ses attributions. door de minister bevoegd voor het sociaal statuut der
zelfstandigen.
CHAMBRE 6 e S E S S I O N D E L A 55 e L É G I S L AT U R E 2023 2024 K A M E R • 6 e Z I T T I N G VA N D E 5 5 e Z I T T I N G S P E R I O D E
50 DOC 55 3697/016
```

### chamber-55-3697-016 p-670b44710ce965783bc79c35 (context by lk-6269f266-f26d-419c-bed4-074fe42cdc1a)

```text
Indépendants Zelfstandigen
CHAPITRE 1ER HOOFDSTUK 1
Registre des associés actifs et Register en werkende vennoten en
des aidants et obligation de retenue helpers en inhoudingsplicht
pour les travailleurs indépendants voor zelfstandigen
Section 1re Afdeling 1
Modifications de l’arrêté royal n° 38 Wijzigingen van het koninklijk besluit nr. 38
du 27 juillet 1967 organisant van 27 juli 1967 houdende inrichting
le statut social des travailleurs indépendants van het sociaal statuut der zelfstandigen
```

### chamber-55-3697-016 p-cfbc04ee146ef954f413a8fc (cited by lk-6269f266-f26d-419c-bed4-074fe42cdc1a)

```text
Art. 65 Art. 65
Dans le chapitre II de l’arrêté royal n° 38 du 27 juillet In hoofdstuk II van het koninklijk besluit nr. 38 van 27 juli
1967 organisant le statut social des travailleurs indépen- 1967 houdende inrichting van het sociaal statuut der
dants, il est inséré un article 15/1, rédigé comme suit: zelfstandigen wordt een artikel 15/1 ingevoegd, luidende:
“Art. 15/1. § 1er. Pour l’application du présent article, “Art. 15/1. § 1. Voor de toepassing van dit artikel wordt
il faut entendre par: verstaan onder:
1° travaux: les activités visées à l’article 30bis, § 1, 1° werken: de werkzaamheden bedoeld in artikel 30bis,
1°, a), de la loi du 27 juin 1969 révisant l’arrêté-loi du § 1, 1°, a), van de wet van 27 juni 1969 tot herziening
28 décembre 1944 concernant la sécurité sociale des van de besluitwet van 28 december 1944 betreffende
travailleurs; de maatschappelijke zekerheid der arbeiders;
2° donneur d’ordre: quiconque donne ordre d’exécuter 2° opdrachtgever: eenieder die opdracht geeft om
ou de faire exécuter des travaux pour un prix; tegen een prijs werken uit te voeren of te laten uitvoeren;
3° entrepreneur: 3° aannemer:
— quiconque s’engage, pour un prix, à exécuter ou — eenieder die er zich toe verbindt om tegen een
à faire exécuter des travaux pour un donneur d’ordre; prijs voor een opdrachtgever werken uit te voeren of te
laten uitvoeren;
— chaque sous-traitant par rapport aux sous-traitants — iedere onderaannemer ten overstaan van de na
suivants; hem komende onderaannemers;
4° sous-traitant: quiconque s’engage, soit directe- 4° onderaannemer: eenieder die er zich toe verbindt,
ment, soit indirectement, à quelque stade que ce soit, hetzij rechtstreeks, hetzij onrechtstreeks, in welk stadium
```

### chamber-55-3697-016 p-10da2878bd40374dde5947e0 (context by lk-6269f266-f26d-419c-bed4-074fe42cdc1a)

```text
à exécuter ou à faire exécuter pour un prix, le travail ou ook, tegen een prijs het aan de aannemer toevertrouwde
une partie du travail confié à l’entrepreneur ou à mettre werk of een onderdeel ervan, uit te voeren of te laten uit-
des travailleurs à disposition à cet effet; voeren of daartoe werknemers ter beschikking te stellen;
5° dettes sociales: 5° sociale schulden:
— les cotisations sociales exigibles en principal et — de opeisbare sociale bijdragen in hoofdsom en
accessoires et les amendes administratives visées par de aanhorigheden en administratieve geldboeten zoals
le présent arrêté ou son arrêté d’exécution; bedoeld in dit besluit of in zijn uitvoeringsbesluit;
CHAMBRE 6 e S E S S I O N D E L A 55 e L É G I S L AT U R E 2023 2024 K A M E R • 6 e Z I T T I N G VA N D E 5 5 e Z I T T I N G S P E R I O D E
DOC 55 3697/016 49
— les montants dus en qualité de responsable soli- — de bedragen verschuldigd in de hoedanigheid van
daire en vertu de l’article 15, § 1er, alinéa 3; hoofdelijke aansprakelijke zoals bedoeld in artikel 15,
```

### chamber-55-3697-016 p-8c83d87bf8b9a7f4a7eb2a2a (context by lk-6269f266-f26d-419c-bed4-074fe42cdc1a)

```text
Art. 76 Art. 76
Dans l’article III.29, § 1er, du même Code, sont insérés In artikel III.29, § 1, van hetzelfde wetboek worden de
les 8°/1 et 8°/2, rédigés comme suit: bepalingen 8°/1 en 8°/2 ingevoegd, luidende:
“8°/1 les nom et prénom des associés actifs; “8°/1 de naam en voornaam van de werkende vennoten;
8°/2 les nom et prénom des aidants;”. 8°/2 de naam en voornaam van de helpers;”.
Section 3 Afdeling 3
Entrée en vigueur et dispositions transitoires Inwerkingtreding en overgangsbepalingen
```

### chamber-55-3697-016 p-c6f861203debf6a589c6288b (cited by lk-6269f266-f26d-419c-bed4-074fe42cdc1a)

```text
Art. 77 Art. 77
Le présent chapitre entre en vigueur à une date à fixer Dit hoofdstuk treedt in werking op een door de Koning te
par le Roi, par arrêté délibéré en Conseil des ministres bepalen datum vastgesteld na overleg in de Ministerraad,
et au plus tard le 1er juillet 2024. en uiterlijk op 1 juli 2024.
CHAMBRE 6 e S E S S I O N D E L A 55 e L É G I S L AT U R E 2023 2024 K A M E R • 6 e Z I T T I N G VA N D E 5 5 e Z I T T I N G S P E R I O D E
58 DOC 55 3697/016
```

### chamber-55-3697-016 p-28253fe061a8c8c6475fb8fc (context by lk-6269f266-f26d-419c-bed4-074fe42cdc1a)

```text
Art. 78 Art. 78
```

### royal-decree-38-1967 p-d12402609870d65fa559f543 (context by lk-6269f266-f26d-419c-bed4-074fe42cdc1a)

```text
§ 7. Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in § 1 vermelde werken
uitsluitend voor privédoeleinden laat uitvoeren.
```

### royal-decree-38-1967 p-d1fd1bc5f33efbce48d7361d (cited by lk-6269f266-f26d-419c-bed4-074fe42cdc1a)

```text
§ 8. Dit artikel blijft van toepassing in geval van faillissement of elke andere samenloop van schuldeisers alsook
bij cessie, beslag onder derden, inpandgeving, inbetalinggeving of in artikel 5.110 van het Burgerlijk Wetboek
bedoelde rechtstreekse vordering.]1
----------
(1)<Ingevoegd bij W 2023-12-22/06, art. 65, 098; Inwerkingtreding : 01-07-2024>
(2)<W 2026-05-30/01, art. 142, 100; Inwerkingtreding : 11-06-2026>
```

### royal-decree-38-1967 p-216aaa164670f6e799492f67 (context by lk-6269f266-f26d-419c-bed4-074fe42cdc1a)

```text
Art. 16.<KB 1984-12-03/30, art. 2, 007> § 1. De inningsorganismen zijn belast met de invordering van de
bijdragen [2 en van de administratieve geldboeten, bedoeld in artikel 17bis]2, zo nodig langs gerechtelijke weg.
```

### royal-decree-38-1967 p-a8382f1f93e77579d87b517e (context by lk-6269f266-f26d-419c-bed4-074fe42cdc1a)

```text
§ 5. Teneinde aan elke opdrachtgever of aannemer de mogelijkheid te geven te voldoen aan [2 de in § 6
bedoelde verplichting]2, kan de opdrachtgever of aannemer aan de hand van [2 de gegevens bedoeld in
paragraaf 4]2, op elk moment nagaan of de aannemer of onderaannemer sociale schulden heeft in de zin van dit
artikel.
```

### royal-decree-38-1967 p-b318df032fa7a5a808cf9e5c (cited by lk-6269f266-f26d-419c-bed4-074fe42cdc1a)

```text
§ 6. De opdrachtgever die voor de in § 1 vermelde werken een deel of het geheel van de prijs betaalt aan een
aannemer van wie, op het ogenblik van de betaling, werd vastgesteld, op basis van de [2 voor het publiek
toegankelijke gegevensbank bedoeld in paragraaf 4]2, dat hij sociale schulden heeft, is verplicht bij die betaling 15
pct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden
en te storten aan het Rijksinstituut voor de sociale verzekeringen der zelfstandigen, volgens de door de Koning
bepaalde regels.
De aannemer die voor de in § 1 vermelde werken een deel of het geheel van de prijs betaalt aan een
onderaannemer van wie, op het ogenblik van de betaling, werd vastgesteld, op basis van een voor het publiek
toegankelijke gegevensbank, dat hij sociale schulden heeft, is verplicht bij die betaling 15 pct. van het door hem
verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan het
Rijksinstituut, volgens de door de Koning bepaalde regels.
De Koning bepaalt binnen welke termijn dit bedrag wordt aangerekend op het bedrag van de sociale schulden,
alsook de termijn en de nadere regels van terugbetaling van het eventueel saldo in de mate dat de stortingen het
bedrag van de sociale schulden overschrijden.
De Koning bepaalt de nadere regelen volgens welke de in toepassing van het eerste en tweede lid gestorte
bedragen doorgestort worden naar het sociaal verzekeringsfonds of desgevallend verdeeld worden onder
verschillende sociale verzekeringsfondsen.
```

### royal-decree-38-1967 p-2568cc1f49a6be9966f4b97e (context by lk-6269f266-f26d-419c-bed4-074fe42cdc1a)

```text
Art. 15/1.[1 § 1. Voor de toepassing van dit artikel wordt verstaan onder:
1° werken: de werkzaamheden bedoeld in artikel 30bis, § 1, 1°, a), van de wet van 27 juni 1969 tot herziening
van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
2° opdrachtgever: eenieder die opdracht geeft om tegen een prijs werken uit te voeren of te laten uitvoeren;
3° aannemer:
- eenieder die er zich toe verbindt om tegen een prijs voor een opdrachtgever werken uit te voeren of te laten
uitvoeren;
- iedere onderaannemer ten overstaan van de na hem komende onderaannemers;
4° onderaannemer: eenieder die er zich toe verbindt, hetzij rechtstreeks, hetzij onrechtstreeks, in welk stadium
ook, tegen een prijs het aan de aannemer toevertrouwde werk of een onderdeel ervan, uit te voeren of te laten
uitvoeren of daartoe werknemers ter beschikking te stellen;
5° sociale schulden:
- de opeisbare sociale bijdragen in hoofdsom en de aanhorigheden en administratieve geldboeten zoals bedoeld
in dit besluit of in zijn uitvoeringsbesluit;
- de bedragen verschuldigd in de hoedanigheid van hoofdelijke aansprakelijke zoals bedoeld in artikel 15, § 1,
derde lid;
- de jaarlijkse forfaitaire bijdrage bedoeld in artikel 91 van de wet van 30 december 1992 houdende sociale en
diverse bepalingen, de verhogingen bedoeld in artikel 93 van dezelfde wet, alsook de door de vennootschap
verschuldigde aanhorigheden.
Worden niet beschouwd als sociale schulden in de zin van dit artikel:
```

### royal-decree-38-1967 p-598ed73ca5f65638c93131da (cited by lk-6269f266-f26d-419c-bed4-074fe42cdc1a)

```text
- de bedragen bedoeld in het vorige lid, voor zover de som van deze bedragen niet meer bedraagt dan 558,55
euro. Dit bedrag is gekoppeld aan het indexcijfer bedoeld in artikel 14, § 1, en wordt op 1 januari van ieder jaar
aangepast;
- de bedragen bedoeld in het vorige lid, voor zover de betalingstermijn ervan nog niet vervallen is op het
moment waarop het Rijksinstituut voor de sociale verzekeringen der zelfstandigen, overeenkomstig paragraaf 2
nagaat of er sociale schulden zijn;
- de bedragen bedoeld in het vorige lid, voor zover zij het voorwerp uitmaken van een correct nageleefd
afbetalingsplan bij het sociaal verzekeringsfonds of bij de gerechtsdeurwaarder;
- de bedragen bedoeld in het vorige lid, voor zover er in hoofde van de schuldenaar reeds een schuld bestaat
zoals bedoeld in de artikelen 30bis of 30ter van de wet van 27 juni 1969 tot herziening van de besluitwet van 28
december 1944 betreffende de maatschappelijke zekerheid der arbeiders en zoals bedoeld in artikel 55 van het
Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het bedrag bedoeld in 5°, verhogen tot
maximaal 5.000 euro.
Het toepassingsgebied kan worden uitgebreid tot zelfstandigen die activiteiten uitoefenen in andere sectoren,
na het advies te hebben ingewonnen van de Hoge Raad voor de Zelfstandigen en de K.M.O., die zijn advies
uitbrengt na raadpleging van de betrokken sectoren en beroepen en als er een bestaat, de beroepsorde die of
het beroepsinstituut dat voor het betrokken beroep door de wet is aangesteld. Het advies wordt gegeven binnen
vier maanden nadat het verzoek werd gedaan door de minister bevoegd voor het sociaal statuut der
zelfstandigen.
```

### royal-decree-38-1967 p-14a69a76698aa81f86c18665 (context by lk-6269f266-f26d-419c-bed4-074fe42cdc1a)

```text
§ 2. Met het oog op het bestrijden van sociale fraude en een betere inning van de sociale zekerheidsbijdragen,
Pagina 13 van 38 Copyright Belgisch S taatsblad 09-06-2026
beheert het Rijksinstituut voor de sociale verzekeringen der zelfstandigen een gegevensbank, waarin de in dit
artikel bedoelde sociale schulden worden opgenomen van de eveneens in dit artikel bedoelde aannemers en
onderaannemers. Daartoe kan het Rijksinstituut een beroep doen op de gegevensbank betreffende de aangifte
van werken bedoeld in artikel 30bis, § 7, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28
december 1944 betreffende de maatschappelijke zekerheid der arbeiders teneinde de daarin beschikbare
gegevens over de aangifte van werken te gebruiken om de aannemers en onderaannemers bedoeld in dit artikel
te vatten.
Deze gegevens worden maximaal vijf jaar bewaard in de gegevensbank.
```

### programme-act-2023-12-22 p-9456777709dcfcc56f039770 (context by lk-6269f266-f26d-419c-bed4-074fe42cdc1a)

```text
Art. 76. In artikel III.29, § 1, van hetzelfde wetboek worden de bepalingen 8° /1 en 8° /2 ingevoegd, luidende:
"8° /1 de naam en voornaam van de werkende vennoten;
8° /2 de naam en voornaam van de helpers;".
Afdeling 3. - Inwerkingtreding en overgangsbepalingen
```

### programme-act-2023-12-22 p-c9a192b1149e2e4c883e550f (cited by lk-6269f266-f26d-419c-bed4-074fe42cdc1a)

```text
Art. 77. Dit hoofdstuk treedt in werking op een door de Koning te bepalen datum vastgesteld na overleg in de Ministerraad, en uiterlijk op 1 juli 2024.
```

### programme-act-2023-12-22 p-5294aead765ac16d3fcd1313 (context by lk-6269f266-f26d-419c-bed4-074fe42cdc1a)

```text
Art. 78. § 1. De vennootschap waarin een persoon een activiteit aanvat als werkend vennoot tijdens het semester van inwerkingtreding van artikel 23bis/1, is gehouden om de inlichtingen bedoeld in voornoemd artikel betreffende deze persoon, door te sturen vóór het einde van het semester van de inwerkingtreding van voornoemd artikel.
Voor de werkende vennoten die hun activiteit reeds uitoefenden in een vennootschap op het ogenblik van de inwerkingtreding van artikel 23bis/1, is deze vennootschap gehouden om de inlichtingen met betrekking tot de werkende vennoten door te sturen vóór het einde van het semester van de inwerkingtreding van voornoemd artikel.
§ 2. De zelfstandige die bijgestaan wordt door een helper die een activiteit als helper aanvat tijdens het semester van inwerkingtreding van artikel 23bis/2, is ertoe gehouden om de inlichtingen bedoeld in voornoemd artikel betreffende deze persoon, door te sturen vóór het einde van het semester van de inwerkingtreding van voornoemd artikel.
Voor de helpers die hun activiteit reeds uitoefenden op het ogenblik van de inwerkingtreding van artikel 23bis/2, is de zelfstandige ertoe gehouden om de inlichtingen met betrekking tot de helpers door te sturen vóór het einde van het semester van de inwerkingtreding van voornoemd artikel.
HOOFDSTUK 2. - Mentaal welzijn op het werk voor zelfstandigen
Afdeling 1. - Wijziging van het koninklijk besluit nr. 38 houdende inrichting van het sociaal statuut der zelfstandigen
```

### chamber-55-3697-016 p-76507b6c100c14bee1d42397 (context by lk-e189757b-7e95-4fce-9edf-25a72672ec3d)

```text
fixées par arrêté royal, entre le montant maximal à définir sluit vastgelegde nadere bepalingen, afneemt gaande
par le Roi par arrêté délibéré en Conseil des ministres, van het maximaal door de Koning bij besluit overlegd
comme prévu à l’article 2, § 1/1, b), et 0,00 euros. in Ministerraad te bepalen bedrag, zoals bedoeld in
```

### chamber-55-3697-016 p-a4b9c33c995ecc837034a201 (cited by lk-e189757b-7e95-4fce-9edf-25a72672ec3d)

```text
artikel 2, § 1/1, b), tot 0,00 euro.
d) pour les travailleurs à temps plein ayant des pres- d) voor voltijdse werknemers met onvolledige prestaties,
tations incomplètes, pour les travailleurs à temps partiel, voor deeltijdse werknemers, voor werknemers aan wie
pour les travailleurs à qui le salaire est payé suivant une het loon betaald wordt volgens een andere periodiciteit
périodicité autre que mensuelle et pour les travailleurs dan een maandelijkse en voor werknemers met opeen-
salariés engagés sous des conventions successives en volgende overeenkomsten binnen de tijdspanne van
l’espace d’un mois, la structure de la réduction décrite een maand wordt voornoemde verminderingsstructuur
ci-dessus est appliquée de manière proportionnelle sur proportioneel toegepast volgens de bij koninklijk besluit
base des modalités fixées par arrêté royal.”; vastgestelde nadere bepalingen.”;
4° un nouveau paragraphe 1/2 est inséré, rédigé 4° er wordt een nieuwe paragraaf 1/2 ingevoegd,
comme suit: luidende als volgt:
“§ 1/2. Le volet B est calculé comme suit pour les “§ 1/2. Het luik B wordt als volgt berekend voor de
travailleurs à temps plein avec prestations complètes: voltijdse werknemers met volledige prestaties:
a) pour les travailleurs dont la rémunération mensuelle a) voor de werknemers met een maandelijks loon
est supérieure à S1bis: 0 euros. groter dan S1bis: 0 euro.
S1bis est égal au montant défini au § 1/1, b), alinéa 2. S1bis is gelijk aan het bedrag bepaald in § 1/1, b), lid 2.
b) pour les travailleurs dont la rémunération mensuelle b) voor de werknemers met een maandelijks loon klei-
est inférieure ou égale à S1: un montant maximal à définir ner dan of gelijk aan S1: een maximaal door de Koning
par le Roi par arrêté délibéré en Conseil des ministres, bij in Ministerraad overlegd besluit te bepalen bedrag,
(fois 1,08 pour les travailleurs manuels), avec arrondis- (maal 1,08 voor de handarbeiders), met afronding tot
```

### chamber-55-3697-016 p-4ffbb7c5708966e81673bb9b (context by lk-e189757b-7e95-4fce-9edf-25a72672ec3d)

```text
sement à la deuxième décimale après la virgule, 0,005 twee cijfers na de komma, waarbij 0,005 naar boven
étant arrondi vers le haut. wordt afgerond.
S1 est égal au revenu minimum mensuel moyen, S1 is gelijk aan het gemiddeld minimummaandinko-
multiplié par 103 pourcents. men, vermenigvuldigd met 103 procent.
CHAMBRE 6 e S E S S I O N D E L A 55 e L É G I S L AT U R E 2023 2024 K A M E R • 6 e Z I T T I N G VA N D E 5 5 e Z I T T I N G S P E R I O D E
118 DOC 55 3697/016
c) pour les travailleurs dont la rémunération mensuelle c) voor de werknemers met een maandelijks loon
est supérieure à S1 et inférieure ou égal à S1bis, un mon- groter dan S1 en kleiner dan of gelijk aan dan S1bis,
tant dégressif proportionnel, sur la base des modalités een bedrag dat proportioneel, volgens de bij koninklijk
fixées par arrêté royal, entre le montant maximal à définir besluit vastgelegde nadere bepalingen, afneemt gaande
par le Roi par arrêté délibéré en Conseil des ministres, van het maximaal door de Koning bij besluit overlegd
comme prévu à l’article 2, § 1/2, b), et 0,00 euros. in Ministerraad te bepalen bedrag, zoals bedoeld in
```

### chamber-55-3697-016 p-59626ab04e7a7dee8ad78758 (cited by lk-e189757b-7e95-4fce-9edf-25a72672ec3d)

```text
artikel 2, § 1/2, b), tot 0,00 euro.
d) pour les travailleurs à temps plein ayant des pres- d) voor voltijdse werknemers met onvolledige prestaties,
tations incomplètes, pour les travailleurs à temps partiel, voor deeltijdse werknemers, voor werknemers aan wie
pour les travailleurs à qui le salaire est payé suivant une het loon betaald wordt volgens een andere periodiciteit
périodicité autre que mensuelle et pour les travailleurs dan een maandelijkse en voor werknemers met opeen-
salariés engagés sous des conventions successives en volgende overeenkomsten binnen de tijdspanne van
l’espace d’un mois, la structure de la réduction décrite een maand wordt voornoemde verminderingsstructuur
ci-dessus est appliquée de manière proportionnelle sur proportioneel toegepast volgens de bij koninklijk besluit
base des modalités fixées par arrêté royal.”; vastgestelde nadere bepalingen.”;
5° un paragraphe 1/3 est inséré, rédigé comme suit: 5° er wordt een paragraaf 1/3 ingevoegd, luidende
als volgt:
“§ 1/3. Pour l’application de cette loi, on entend par “§ 1/3. Voor deze wet wordt onder gemiddeld mi-
revenu minimum mensuel moyen, le revenu minimum nimum maandinkomen verstaan het gemiddeld mini-
mensuel moyen visé par l’article 3 de la convention mum maandinkomen zoals bepaald in artikel 3 van de
collective de travail n° 43 du 2 mai 1988 portant modi- collectieve arbeidsovereenkomst nr. 43 van 2 mei 1988
fication et coordination des conventions collectives de houdende wijziging en coördinatie van de collectieve
travail n° 21 du 15 mai 1975 et n° 23 du 25 juillet 1975 arbeidsovereenkomsten nr. 21 van 15 mei 1975 en nr. 23
relatives à la garantie d’un revenu minimum mensuel van 25 juli 1975 betreffende de waarborg van een ge-
moyen.”; middeld minimum maandinkomen.”;
6° au paragraphe 2, alinéa 1er, les mots “comme prévu 6° in paragraaf 2, eerste lid, worden de woorden “zoals
```

### chamber-55-3697-016 p-23de368e6126f0c45a73ff37 (cited by lk-e189757b-7e95-4fce-9edf-25a72672ec3d)

```text
à l’article 2, § 1er, b)” sont remplacés par les mots “comme bedoeld in artikel 2, § 1, b)” vervangen door de woorden
prévu à l’article 2, §§ 1/1, b) en 1/2, b)”; “zoals bedoeld in artikel 2, §§ 1/1, b) en 1/2, b)”;
7° au paragraphe 2, l’alinéa 2 est remplacé comme suit: 7° in paragraaf 2 wordt het tweede lid vervangen
als volgt:
“Le Roi détermine par arrêté délibéré en Conseil des “De Koning bepaalt bij een in Ministerraad overlegd
ministres ce qu’il faut entendre par rémunération, rému- besluit wat men verstaat onder loon, onder maandloon,
nération mensuelle, travailleurs à temps plein ayant des onder voltijdse werknemers met volledige prestaties,
prestations complètes, travailleurs à temps plein ayant onder voltijdse werknemers met onvolledige prestaties,
des prestations incomplètes, travailleurs à temps partiel onder deeltijdsen en onder een bedrag dat proportioneel
et par un montant dégressif proportionnel. Il peut égale- afneemt. Hij kan ook, bij een besluit vastgesteld na overleg
ment, par arrêté délibéré en Conseil des ministres, faire in de Ministerraad, naar maximaal bedrag verwijzen met
référence à un montant maximal selon des modalités door Hem te bepalen modaliteiten en voorzien dat het
à déterminer par Lui et prévoir que le salaire individuel individuele loon van de werknemer een nieuwe bepalende
du travailleur constitue un nouveau facteur déterminant. factor is. Hij bepaalt ook de modaliteiten voor het aftop-
Il détermine également les modalités de plafonnement pen van de verminderingen bedoeld in § 1, § 1/1 en § 1/2
des réductions visées au § 1er, § 1/1 et § 1/2 du présent van dit artikel, artikel 3bis, artikel 3bis/1 en artikel 3bis/2,
article, à l’article 3bis, à l’article 3bis/1 et à l’article 3bis/2, tot het bedrag aan persoonlijke werknemersbijdrage
jusqu’au montant de la cotisation personnelle sur les op de door hem bepaalde loonelementen. Hij kan bij
éléments de salaire qu’il détermine. Il peut, par arrêté een in Ministerraad overlegd besluit (voor alle of voor
délibéré en Conseil des ministres, modifier (pour tous sommige groepen van werknemers) de bedragen van
```

### chamber-55-3697-016 p-eebb2322823bcf68f99d07f6 (context by lk-e189757b-7e95-4fce-9edf-25a72672ec3d)

```text
les travailleurs ou pour certains groupes de travailleurs) de loongrenzen en de bijdragevermindering, bedoeld in
les montants des plafonds salariaux et de la réduction § 1, § 1/1 en § 1/2 wijzigen.”;
de cotisation visée au § 1er, § 1/1 et § 1/2.”;
CHAMBRE 6 e S E S S I O N D E L A 55 e L É G I S L AT U R E 2023 2024 K A M E R • 6 e Z I T T I N G VA N D E 5 5 e Z I T T I N G S P E R I O D E
DOC 55 3697/016 119
8° au paragraphe 2, les actuels alinéas 4 et 5 sont 8° in paragraaf 2 worden het huidige vierde en vijfde lid
abrogés. opgeheven.
```

### programme-act-2023-12-22 p-8143d1ede4506f37b66e30ed (cited by lk-e189757b-7e95-4fce-9edf-25a72672ec3d)

```text
" § 1/3. Voor de toepassing van deze wet wordt onder gemiddeld minimum maandinkomen verstaan het gemiddeld minimum maandinkomen zoals bepaald in artikel 3 van de collectieve arbeidsovereenkomst nr. 43 van 2 mei 1988 houdende wijziging en coördinatie van de collectieve arbeidsovereenkomsten nr. 21 van 15 mei 1975 en nr. 23 van 25 juli 1975 betreffende de waarborg van een gemiddeld minimum maandinkomen.";
6° in paragraaf 2, eerste lid, worden de woorden "zoals bedoeld in artikel 2, § 1, b)" vervangen door de woorden "zoals bedoeld in artikel 2, §§ 1/1, b) en 1/2, b)";
7° in paragraaf 2 wordt het tweede lid vervangen als volgt:
"De Koning bepaalt bij een in Ministerraad overlegd besluit wat men verstaat onder loon, onder maandloon, onder voltijdse werknemers met volledige prestaties, onder voltijdse werknemers met onvolledige prestaties, onder deeltijdsen en onder een bedrag dat proportioneel afneemt. Hij kan ook, bij een besluit vastgesteld na overleg in de Ministerraad, naar maximaal bedrag verwijzen met door Hem te bepalen modaliteiten en voorzien dat het individuele loon van de werknemer een nieuwe bepalende factor is. Hij bepaalt ook de modaliteiten voor het aftoppen van de verminderingen bedoeld in § 1, § 1/1 en § 1/2 van dit artikel, artikel 3bis, artikel 3bis/1 en artikel 3bis/2, tot het bedrag aan persoonlijke werknemersbijdrage op de door Hem bepaalde loonelementen. Hij kan bij een in Ministerraad overlegd besluit (voor alle of voor sommige groepen van werknemers) de bedragen van de loongrenzen en de bijdragevermindering, bedoeld in § 1, § 1/1 en § 1/2 wijzigen.";
8° in paragraaf 2 worden het huidige vierde en vijfde lid opgeheven.
```

### programme-act-2023-12-22 p-208acd46ffd21d473da3ab4b (cited by lk-e189757b-7e95-4fce-9edf-25a72672ec3d)

```text
Art. 180. Dit hoofdstuk treedt in werking op 1 april 2024.
HOOFDSTUK 4. - Flexi-jobs
Afdeling 1. - Wijziging van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers
```

### programme-act-2023-12-22 p-92bfd43962a6ffc6103dbe44 (context by lk-e189757b-7e95-4fce-9edf-25a72672ec3d)

```text
Art. 181. In artikel 38, § 3sexdecies, van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers, laatstelijk gewijzigd bij de wet van 16 november 2015, worden de volgende wijzigingen aangebracht:
a) in het eerste lid worden de woorden "25 %" vervangen door de woorden "28 %";
b) in het derde lid worden de woorden "de aangiften met verantwoording van de bijdragen," opgeheven;
c) een lid wordt tussen het derde en het vierde lid ingevoegd, luidende:
"Wat betreft de aangifte met verantwoording van de bijdragen gelden de termijnen bepaald in artikel 21/1 van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.".
Afdeling 2. - Wijziging van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken
```

### programme-act-2023-12-22 p-4f881a95c47e52bae2f5cbab (context by lk-e189757b-7e95-4fce-9edf-25a72672ec3d)

```text
Art. 178. Deze afdeling treedt in werking op 1 januari 2024.
HOOFDSTUK 3. - Werkbonus
```

### programme-act-2023-12-22 p-2f60489d86e2dd052591fb51 (cited by lk-e189757b-7e95-4fce-9edf-25a72672ec3d)

```text
Art. 179. In artikel 2 van de wet van 20 december 1999 tot toekenning van een werkbonus aan werknemers met lage lonen en van andere verminderingen van de persoonlijke bijdragen van sociale zekerheid, laatst gewijzigd bij de wet van 10 augustus 2015, worden volgende wijzigingen aangebracht:
1° in paragraaf 1, eerste lid, worden de woorden "opgedeeld in een luik A en een luik B" ingevoegd tussen de woorden "een werkbonus" en de woorden "onder de vorm van een vermindering";
2° het tekstgedeelte van paragraaf 1, dat aanvangt met de woorden "Voor de voltijdse werknemers met volledige prestaties:" en eindigt met de woorden "bij koninklijk besluit vastgestelde nadere bepalingen." wordt opgeheven;
3° er wordt een nieuwe paragraaf 1/1 ingevoegd, luidende als volgt:
" § 1/1. Het luik A wordt als volgt berekend voor de voltijdse werknemers met volledige prestaties:
a) voor de werknemers met een maandelijks loon groter dan S2: 0 euro.
S2 is gelijk aan het gemiddeld minimum maandinkomen geldend op 1 april 2022, vermenigvuldigd met 157,6814 procent en vanaf die datum aangepast aan de evolutie van het indexcijfer overeenkomstig artikel 2, § 2, derde lid, van deze wet.
b) voor de werknemers met een maandelijks loon kleiner dan of gelijk aan S1bis: een maximaal door de Koning bij in Ministerraad overlegd besluit te bepalen bedrag, (maal 1,08 voor de handarbeiders), met afronding tot twee cijfers na de komma, waarbij 0,005 naar boven wordt afgerond.
S1bis is gelijk aan het gemiddeld minimum maandinkomen, vermenigvuldigd met 131,5328 procent.
c) voor de werknemers met een maandelijks loon groter dan S1bis en kleiner dan of gelijk aan S2, een bedrag dat proportioneel, volgens de bij koninklijk besluit vastgelegde nadere bepalingen, afneemt gaande van het maximaal door de Koning bij besluit overlegd in Ministerraad te bepalen bedrag, zoals bedoeld in artikel 2, § 1/1, b), tot 0,00 euro.
d) voor voltijdse werknemers met onvolledige prestaties, voor deeltijdse werknemers, voor werknemers aan wie het loon betaald wordt volgens een andere periodiciteit dan een maandelijkse en voor werknemers met opeenvolgende overeenkomsten binnen de tijdspanne van een maand wordt voornoemde verminderingsstructuur proportioneel toegepast volgens de bij koninklijk besluit vastgestelde nadere bepalingen.";
4° er wordt een nieuwe paragraaf 1/2 ingevoegd, luidende als volgt:
" § 1/2. Het luik B wordt als volgt berekend voor de voltijdse werknemers met volledige prestaties:
a) voor de werknemers met een maandelijks loon groter dan S1bis: 0 euro.
S1bis is gelijk aan het bedrag bepaald in § 1/1, b), lid 2.
b) voor de werknemers met een maandelijks loon kleiner dan of gelijk aan S1: een maximaal door de Koning bij in Ministerraad overlegd besluit te bepalen bedrag, (maal 1,08 voor de handarbeiders), met afronding tot twee cijfers na de komma, waarbij 0,005 naar boven wordt afgerond.
S1 is gelijk aan het gemiddeld minimummaandinkomen, vermenigvuldigd met 103 procent.
c) voor de werknemers met een maandelijks loon groter dan S1 en kleiner dan of gelijk aan dan S1bis, een bedrag dat proportioneel, volgens de bij koninklijk besluit vastgelegde nadere bepalingen, afneemt gaande van het maximaal door de Koning bij besluit overlegd in Ministerraad te bepalen bedrag, zoals bedoeld in artikel 2, § 1/2, b), tot 0,00 euro.
d) voor voltijdse werknemers met onvolledige prestaties, voor deeltijdse werknemers, voor werknemers aan wie het loon betaald wordt volgens een andere periodiciteit dan een maandelijkse en voor werknemers met opeenvolgende overeenkomsten binnen de tijdspanne van een maand wordt voornoemde verminderingsstructuur proportioneel toegepast volgens de bij koninklijk besluit vastgestelde nadere bepalingen.";
5° er wordt een paragraaf 1/3 ingevoegd, luidende als volgt:
```

### chamber-doc-53-3053-001 p-719b8592e071d3428bcef9b7 (context by lk-020cdcb6-e8f2-4397-b781-e212327b8346)

```text
bouwplaats.”.
```

### chamber-doc-53-3053-001 p-e1bc45f5fb209a93cc74c21b (cited by lk-020cdcb6-e8f2-4397-b781-e212327b8346)

```text
Art. 13 Art. 13
Dans la même section 4, il est inséré un article In dezelfde afdeling 4, wordt een artikel 31octies
31octies, rédigé comme suit: ingevoegd luidende:
“Art. 31octies. Les obligations en relation avec “Art. 31octies. De verplichtingen in verband met de
l’enregistrement de présences, qui en application de la aanwezigheidsregistratie, die in toepassing van deze
présente section reposent sur l’employeur sont confor- afdeling berusten bij de werkgever zijn, overeenkomstig
mément à l’article 19 de la loi du 24 juillet 1987 sur le artikel 19 van de wet van 24 juli 1987 betreffende de
travail temporaire, le travail intérimaire et la mise de tijdelijke arbeid, de uitzendarbeid en het ter beschikking
travailleurs à la disposition d’utilisateurs, à charge de stellen van werknemers ten behoeve van gebruikers ten
l’utilisateur.” laste van de gebruiker.”
```

### chamber-doc-53-3053-001 p-9a1176de3270a5815180f315 (context by lk-020cdcb6-e8f2-4397-b781-e212327b8346)

```text
Art. 14 Art. 14
Dans le chapitre V de la même loi, il est inséré, après In hoofdstuk V van dezelfde wet, wordt, na artikel
l’article 31octies inséré par l’article 13, une section 5 qui 31octies, ingevoegd bij artikel 13, een afdeling 5 inge-
comprend l’article 32 et qui est intitulée: voegd, dat artikel 32 omvat, luidende:
“Section 5.- Structure de coordination” “Afdeling 5.- Coördinatiestructuur”.
CHAPITRE IV HOOFDSTUK IV
Disposition de retrait Intrekkingsbepaling
et disposition d’entrée en vigueur en inwerkingtredingsbepaling
```

### chamber-doc-53-3053-001 p-6eddf8dc2ad33f508b1def90 (context by lk-020cdcb6-e8f2-4397-b781-e212327b8346)

```text
mesures de sécurité ou quel entrepreneur est présent moeten deze personen bijvoorbeeld zeer snel en zeer
sur le chantier. precies kunnen bepalen voor welke werkgever een
bepaalde werknemer, die de veiligheidsmaatregelen
niet naleeft, werkt of welke aannemer aanwezig is op
de bouwplaats.
```

### chamber-doc-53-3053-001 p-515e119f883aea33f7932606 (cited by lk-020cdcb6-e8f2-4397-b781-e212327b8346)

```text
Article 13 Artikel 13
En application de l’article 19 de la loi du 24 juil- In toepassing van artikel 19 van de wet van
let 1987 sur le travail temporaire, le travail intérimaire 24 juli 1987 betreffende de tijdelijke arbeid, de uitzend-
et la mise de travailleurs à la disposition d’utilisateurs, arbeid en het ter beschikking stellen van werknemers
les obligations qui sont d’application au lieu de travail ten behoeve van gebruikers, worden de verplichtingen
et qui ont trait entre autres à la sécurité et la santé des die van toepassing zijn op de arbeidsplaats en die onder
intérimaires sont mises à charge de l’utilisateur, de sorte meer betrekking hebben op de veiligheid en de gezond-
que les obligations en lien avec l’enregistremenht des heid van de uitzendkrachten ten laste gelegd van de
présences doivent aussi être à charge de l’utilisateur. gebruiker, zodat ook de verplichtingen in verband de
L’article proposé a uniquement pour objectif d’affirmer aanwezigheidsregistratie moeten ten laste zijn van de
ce principe. Dès lors les obligations relatives à l’enre- gebruiker. Het voorgestelde artikel heeft enkel tot doel
gistrement de présence sont donc des obligations de dit principe te bevestigen. De verplichtingen in verband
l’utilisateur et non pas du bureau de travail intérimaire. met de aanwezigheidsregistratie zijn dus verplichtingen
van de gebruiker en niet van het uitzendbureau.
```

### chamber-doc-53-3053-001 p-a53cb692f7c969a75b14c3e3 (context by lk-020cdcb6-e8f2-4397-b781-e212327b8346)

```text
Article 14 Artikel 14
L’article 32 de la loi sur le bien-être stipule en exé- Artikel 32 van de welzijnswet bepaalt in uitvoering
cution de la directive 92/57/CEE que dans différents van de richtlijn 92/57/EEG dat er in een aantal geval-
cas, une structure de coordination doit être organisée. len een coördinatiestructuur moet worden opgericht.
Etant donné que cette structure n’a aucun rapport Aangezien deze structuur geen uitstaans heeft met de
avec l’enregistrement de présence, cette disposition aanwezigheidsregistratie wordt deze bepaling opgeno-
est reprise dans une section séparée avec pour intitulé men in een aparte afdeling met als opschrift “Afdeling
“Section 5. - Structure de coordination”. Il s’agit ici d’une 5. - Coördinatiestructuur”. Het gaat hier om een louter
adaptation de pure technique législative. wetgevingstechnische aanpassing.
```

### chamber-doc-53-3053-001 p-f5036f057f6e587435ecce18 (context by lk-020cdcb6-e8f2-4397-b781-e212327b8346)

```text
Art. 9 Art. 9
Dans l’article 31septies de la même loi, inséré par la loi In artikel 31septies van dezelfde wet, ingevoegd bij de
du 27 décembre 2012, l’alinéa 3 est remplacé par ce qui suit: wet van 27 december 2012, wordt het derde lid vervangen
als volgt:
“Le Roi détermine par arrêté délibéré en Conseil des “De Koning bepaalt, na advies van de Commissie voor de
ministres, après avis de la Commission de la protection de bescherming van de persoonlijke levenssfeer, bij een besluit
la vie privée, les conditions et les modalités selon lesquelles vastgesteld na overleg in de Ministeraad, de voorwaarden en
les données peuvent être consultées dans la base de don- de nadere regels waaronder de gegevens in de gegevensbank
nées par: kunnen geconsulteerd worden, door:
1° chaque personne visée à l’article 31bis, § 1er, alinéa 1° elke persoon bedoeld in artikel 31bis, § 1,eerste lid voor
1erpour ses propres prestations; zijn eigen prestaties;
2° le maître d’ouvrage pour son chantier; 2° de opdrachtgever voor zijn bouwplaats;
3° l’administration publique dans le cadre d’un marché 3°het openbaar bestuur bij een overheidsopdracht;
public;
4° le maître d’oeuvre chargé de l’exécution pour l’exercice 4° de bouwdirectie belast met de uitvoering voor het uit-
de ses missions relatives au chantier; voeren van zijn opdrachten met betrekking tot de bouwplaats;
5° le maître d’oeuvre chargé du contrôle de l’exécution pour 5° de bouwdirectie belast met de controle op de uitvoering
l’exercice de ses missions relatives au chantier; voor het uitvoeren van zijn opdrachten met betrekking tot de
bouwplaats;
6° le coordinateur en matière de sécurité et de santé pen- 6°de coördinator inzake veiligheid en gezondheid tijdens
```

### chamber-doc-53-3053-001 p-194060ef211244798f384518 (cited by lk-020cdcb6-e8f2-4397-b781-e212327b8346)

```text
dant la réalisation de l’ouvrage pour l’exercice de ses missions de verwezenlijking van het bouwwerk voor het uitvoeren van
relatives aux chantier.”. zijn opdrachten met betrekking tot de bouwplaats.”.
Art.10 Art. 10
À la section 4 du chapitre V de la même loi, insérée par In de afdeling 4 van hoofdstuk V van dezelfde wet, inge-
la loi du 27 décembre 2012, il est inséré un article 31octies, voegd bij de wet van 27 december 2013 wordt een artikel
rédigé comme suit: 31octies ingevoegd luidende:
“Art. 31octies. Les obligations en relation avec l’enregis- “Art. 31octies. De verplichtingen in verband met de aan-
trement de présences, qui en application de l’article 19 de la wezigheidsregistratie, die in toepassing van artikel 19 van
loidu 24 juillet 1987 sur le travail temporaire, le travail intéri- de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de
maire et la mise de travailleurs à la disposition d’utilisateurs, uitzendarbeid en het ter beschikking stellen van werknemers
sont à charge de l’utilisateur, sont imposées à l’entreprise de ten behoeve van gebruikers berusten bij de gebruiker, worden
travail intérimaire.” opgelegd aan het uitzendbureau.”
CHAMBRE 5e SESSION DE LA 53e LÉGISLATURE 2013 2014 KAMER 5e ZITTING VAN DE 53e ZITTINGSPERIODE
DOC 53 3053/001 27
AVIS DU CONSEIL D’ÉTAT ADVIES VAN DE RAAD VAN STATE
N°53.695/1/V DU 8 AOÛT 2013 NR. 53.695/1/V VAN 8 AUGUSTUS 2013
Sur Over
un avant-projet de loi ‘modifiant l’article 30bis de la loi een voorontwerp van wet ‘tot wijziging van artikel 30bis van
du 27 juin 1969 révisant l’arrêté-loi du 28 décembre 1944 de wet van 27 juni 1969 tot herziening van de besluitwet van
concernant la sécurité sociale des travailleurs et adaptant les 28 december 1944 betreffende de maatschappelijke zekerheid
```

### chamber-doc-53-3053-001 p-28e034ec07e32054d944293a (context by lk-020cdcb6-e8f2-4397-b781-e212327b8346)

```text
dispositions de la loi du 4 août 1996 relative au bien-être des der arbeiders en tot aanpassing van de bepalingen van de
travailleurs lors de l’exécution de leur travail qui concernent wet van 4 augustus 1996 betreffende het welzijn van de werk-
la déclaration préalable et l’enregistrement des présences’ nemers bij de uitvoering van hun werk die betrekking hebben
op de voorafgaande aangifte en de aanwezigheidsregistratie’
Le 10 juillet 2013, le Conseil d’État, section de législation, Op 10 juli 2013 is de Raad van State, afdeling Wetgeving,
a été invité par la Ministre de l’Emploi à communiquer un door de Minister van Werk verzocht binnen een termijn van
avis, dans un délai de trente jours, sur un avant-projet de dertig dagen een advies te verstrekken over een vooront-
loi ‘modifiant l’article 30bis de la loi du 27 juin 1969 révisant werp van wet ‘tot wijziging van artikel 30bis van de wet van
l’arrêté-loi du 28 décembre 1944 concernant la sécurité 27 juni 1969 tot herziening van de besluitwet van 28 decem-
sociale des travailleurs et adaptant les dispositions de la loi ber 1944 betreffende de maatschappelijke zekerheid der
du 4 août 1996 relative au bien-être des travailleurs lors de arbeiders en tot aanpassing van de bepalingen van de wet van
l’exécution de leur travail qui concernent la déclaration préa- 4 augustus 1996 betreffende het welzijn van de werknemers
lable et l’enregistrement des présences’. bij de uitvoering van hun werk die betrekking hebben op de
voorafgaande aangifte en de aanwezigheidsregistratie’.
Le projet a été examiné par la première chambre des Het ontwerp is door de eerste vakantiekamer onder-
vacations le 1er août 2013. La chambre était composée zocht op 1 augustus 2013. De kamer was samenge-
de Marnix VAN DAMME, président de chambre, Bert THYS et steld uit Marnix VAN DAMME, kamervoorzitter, Bert THYS
Wouter PAS, conseillers d’État, Marc RIGAUX, assesseur, et en Wouter PAS, staatsraden, Marc R IGAUX, assessor, en
Marleen VERSCHRAEGHEN, greffier assumé. Marleen VERSCHRAEGHEN, toegevoegd griffier.
Le rapport a été présenté par Raf AERTGEERTS, premier Het verslag is uitgebracht door Raf AERTGEERTS, eerste
```

### welfare-act-1996 p-fd58771d2eff8f8c5d5849a5 (context by lk-020cdcb6-e8f2-4397-b781-e212327b8346)

```text
Art. 31septies.[1 Onverminderd de toepassing van artikel 14 van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid mogen de sociale inspecteurs en de instellingen van sociale zekerheid, op voorwaarde van [3 een voorafgaande beraadslaging vanwege de kamer sociale zekerheid en gezondheid van het informatieveiligheidscomit&#1097; bedoeld in artikel 41 van voormelde wet]3, de gegevens die opgenomen zijn in het registratiesysteem raadplegen, onderling uitwisselen en gebruiken in het kader van de uitoefening van de hun krachtens de wet toegewezen opdrachten.
De sociale inspecteurs mogen, op eigen initiatief of op verzoek, de in het eerste lid bedoelde gegevens meedelen aan buitenlandse inspectiediensten.
De Koning bepaalt, [2 na advies van de Gegevensbeschermingsautoriteit, overeenkomstig artikel 36, lid 4, van de Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG en de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens]2 en bij een besluit vastgesteld na overleg in de Ministeraad, de voorwaarden en de nadere regels waaronder de gegevens in de gegevensbank kunnen geraadpleegd worden, door :
1° elke persoon bedoeld in artikel 31bis, § 1,eerste lid : voor zijn eigen prestaties;
2° de opdrachtgever : voor zijn bouwplaats;
3° het openbaar bestuur : bij een overheidsopdracht;
4° de bouwdirectie belast met de uitvoering : voor het uitvoeren van zijn opdrachten met betrekking tot de bouwplaats;
5° de bouwdirectie belast met de controle op de uitvoering : voor het uitvoeren van zijn opdrachten met betrekking tot de bouwplaats;
6° de coördinator inzake veiligheid en gezondheid tijdens de verwezenlijking van het bouwwerk : voor het uitvoeren van zijn opdrachten met betrekking tot de bouwplaats.]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 12, 026; Inwerkingtreding : 01-04-2014>
(2)<W 2022-12-26/33, art. 10, 044; Inwerkingtreding : 25-02-2023>
(3)<W 2026-05-30/01, art. 128, 051; Inwerkingtreding : 01-01-2027>
```

### welfare-act-1996 p-47634b600e5998c07f35c260 (cited by lk-020cdcb6-e8f2-4397-b781-e212327b8346)

```text
Art. 31octies. [1 De verplichtingen in verband met de aanwezigheidsregistratie, die met toepassing van deze afdeling berusten bij de werkgever zijn, overeenkomstig artikel 19 van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers, ten laste van de gebruiker.]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 13, 026; Inwerkingtreding : 01-04-2014>
Afdeling 5. [1 - Coördinatiestructuur]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 14, 026; Inwerkingtreding : 01-04-2014>
```

### welfare-act-1996 p-759e811ed8ffedaf490a8bdf (context by lk-020cdcb6-e8f2-4397-b781-e212327b8346)

```text
Art. 32. De Koning bepaalt vanaf welke omvang van de bouwplaats, een coördinatiestructuur op de bouwplaats wordt opgericht.
Hij bepaalt eveneens, rekening houdend met de omvang van de bouwplaats en de risicograad, de voorwaarden en de nadere regelen betreffende de instelling van deze coördinatiestructuur op de bouwplaats.
HOOFDSTUK Vbis.[1 - Bijzondere bepalingen betreffende de preventie van psychosociale risico's op het werk, waaronder stress, geweld, pesterijen en ongewenst seksueel gedrag op het werk.]1
----------
(1)<W 2014-02-28/21, art. 4, 029; Inwerkingtreding : 01-09-2014>
Afdeling 1. [1 - Algemeenheden.]1
----------
(1)<W 2014-02-28/21, art. 5, 029; Inwerkingtreding : 01-09-2014>
Onderafdeling 1. [1 - Definitie van psychosociale risico's op het werk.]1
----------
(1)<Ingevoegd bij W 2014-02-28/21, art. 6, 029; Inwerkingtreding : 01-09-2014>
```

### presence-registration-act-2013-12-08 p-684e757d7515ff91cb3daf66 (context by lk-020cdcb6-e8f2-4397-b781-e212327b8346, lk-092a37fd-953c-44e3-9bc1-cbb80ca68b6f, lk-d54ceb7c-5f6b-4b12-9629-74e0d28bd446)

```text
Art. 15. De artikelen 2 tot 10 van de wet van 27 december 2012 tot invoering van de elektronische registratie van aanwezigheden op tijdelijke of mobiele bouwplaatsen worden ingetrokken.
```

### presence-registration-act-2013-12-08 p-dad4c71f48f81b06a2585811 (cited by lk-020cdcb6-e8f2-4397-b781-e212327b8346, lk-092a37fd-953c-44e3-9bc1-cbb80ca68b6f, lk-d54ceb7c-5f6b-4b12-9629-74e0d28bd446)

```text
Art. 16. De bepalingen van deze wet treden in werking als volgt :
1° de artikelen 2 tot 5 treden in werking op 1 januari 2014;
2° de artikelen 6 tot 14 treden in werking op 1 april 2014;
3° de artikelen 1, 15 en 16 treden in werking op de dag waarop deze wet in het Belgisch Staatsblad wordt bekendgemaakt.
Kondigen deze wet af, bevelen dat zij met 's Lands zegel zal worden bekleed en door het Belgisch Staatsblad zal worden bekendgemaakt.
Gegeven te Brussel, 8 december 2013.
FILIP
Van Koningswege :
De Minister van Sociale Zaken,
Mevr. L. ONKELINX
De Minister van Werk,
Mevr. M. DE CONINCK
Met 's Lands zegel gezegeld :
De Minister van Justitie,
Mevr. A. TURTELBOOM
```

### presence-registration-act-2013-12-08 p-b1a5018998a2debb80b4a6d2 (context by lk-020cdcb6-e8f2-4397-b781-e212327b8346, lk-092a37fd-953c-44e3-9bc1-cbb80ca68b6f, lk-d54ceb7c-5f6b-4b12-9629-74e0d28bd446)

```text
Parlementaire werkzaamheden
Zitting 2013-2014. Kamer van volksvertegenwoordigers Stuk. - Wetsontwerp, 53-3053/1. - Amendement, 53-3053/2. - Tekst aangenomen door de commissie, 53-3053/3. - Verslag namens de Commissie, 53-3053/4. - Tekst aangenomen in plenaire vergadering en overgezonden aan de Senaat, 53-3053/5 Integraal verslag. - 7 november 2013. Senaat Ontwerp niet geëvoceerd door de Senaat [5-2329/1]. Tekst aan de Koning ter bekrachtiging voorgelegd op 28 november 2013. <Erratum,M.B. 04-04-2014,Ed. 2,p. 29282>
```

### chamber-doc-53-3053-001 p-596d7e61f80c89d34267a9b5 (context by lk-092a37fd-953c-44e3-9bc1-cbb80ca68b6f, lk-d54ceb7c-5f6b-4b12-9629-74e0d28bd446)

```text
§ 2. La présente section s’applique aux chantiers § 2. Deze afdeling is van toepassing op de tijdelijke of
temporaires ou mobiles où sont effectués des travaux, mobiele bouwplaatsen waar werken worden uitgevoerd
dont le montant total hors TVA est égal ou supérieur à waarvan het totale bedrag exclusief btw gelijk is aan of
800 000 euros. hoger is dan 800 000 euro.
Pour l’application de la présente section on entend Voor de toepassing van deze afdeling wordt onder
par chantier temporaire ou mobile: chaque endroit où tijdelijke of mobiele bouwplaats verstaan: elke plaats
sont exécutés les travaux visés à l’article 30bis, § 1er, waar de werken bedoeld in artikel 30bis, § 1, 1°,a) van
1° a) de la loi du 27 juin 1969 révisant l’arrêté-loi du de wet van 27 juni 1969 tot herziening van de besluitwet
28 décembre 1944 concernant la sécurité sociale des van 28 december 1944 betreffende de maatschappelijke
travailleurs. zekerheid der arbeiders worden uitgevoerd.
Le Roi peut modifier le montant visé à l’alinéa 1er.” De Koning kan het bedrag bedoeld in het eerste lid
wijzigen.”
CHAMBRE 5e SESSION DE LA 53e LÉGISLATURE 2013 2014 KAMER 5e ZITTING VAN DE 53e ZITTINGSPERIODE
34 DOC 53 3053/001
```

### chamber-doc-53-3053-001 p-0d4d74c8993e02429c2204d9 (cited by lk-092a37fd-953c-44e3-9bc1-cbb80ca68b6f)

```text
Art. 8 Art. 8
Dans la même section 4, il est inséré un article 31ter In dezelfde afdeling 4, wordt een artikel 31ter inge-
rédigé comme suit: voegd, luidende:
“Art. 31ter. § 1er. Pour chaque chantier temporaire “Art. 31ter. § 1. Voor elke tijdelijke of mobiele bouw-
ou mobile, la présence de chaque personne physique, plaats wordt de aanwezigheid van elke natuurlijke
comme déterminée à l’article 31bis, § 1er, alinéa 1er, est persoon, zoals bepaald in artikel 31bis, § 1, eerste lid,
enregistrée: geregistreerd:
1° au moyen d’un système électronique d’enregis- 1° door middel van een elektronisch aanwezig-
trement de présence, ci-après dénommé le système heidsregistratiesysteem, hierna het registratiesysteem
d’enregistrement, ou; genoemd, of;
2° par l’utilisation ou la mise à disposition de leurs 2° door een andere automatische registratiewijze
sous-traitants d’une autre méthode d’enregistrement te gebruiken of ter beschikking te stellen van hun
automatique, pour autant que cet appareil offre des onderaannemers, indien dit apparaat gelijkwaardige
garanties équivalentes à celles de l’appareil d’enregis- waarborgen biedt als het registratieapparaat bedoeld
trement visé au 1° et que la preuve soit fournie que les in 1° en het bewijs geleverd wordt dat de personen die
personnes qui se présentent au chantier temporaire ou zich aanbieden op de tijdelijke of mobiele bouwplaats
mobile soient effectivement enregistrées. daadwerkelijk worden geregistreerd.
Le Roi détermine, par arrêté délibéré en Conseil De Koning bepaalt, bij een besluit vastgesteld na
des ministres, les garanties équivalentes auxquelles overleg in de Ministerraad, de gelijkwaardige waarbor-
l’enregistrement visé à l’alinéa 1er, 2° doit répondre au gen waaraan de in het eerste lid, 2° bedoelde registratie
```

### chamber-doc-53-3053-001 p-5c7da4698e3c59503d881598 (cited by lk-092a37fd-953c-44e3-9bc1-cbb80ca68b6f)

```text
minimum. ten minste moet beantwoorden.
Le système d’enregistrement, visé à l’alinéa 1er, 1°, Het registratiesysteem, bedoeld in het eerste lid, 1°,
comprend: omvat:
1° une base de données: la banque de données infor- 1° een gegevensbank: de gegevensbank beheerd
matique gérée par l’autorité qui rassemble des données door de overheid die bepaalde gegevens verzamelt
déterminées en vue du contrôle et de l’exploitation de met het oog op de controle en de exploitatie van deze
ces données; gegevens;
2° un appareil d’enregistrement: l’appareil dans 2° een registratieapparaat: het apparaat waarin de ge-
lequel les données peuvent être enregistrées et qui gevens kunnen geregistreerd worden en dat toelaat om
permet d’envoyer ces données à la base de données deze gegevens door te zenden naar de gegevensbank
ou un système qui permet d’enregistrer les données of een systeem dat toelaat om de voormelde gegevens
précitées et de les envoyer à la base de données; te registreren en door te zenden naar de gegevensbank;
3° un moyen d’enregistrement: le moyen que chaque 3° een registratiemiddel: het middel dat elke na-
personne physique doit utiliser pour prouver son identité tuurlijke persoon moet gebruiken om zijn identiteit te
lors de l’enregistrement. bewijzen bij de registratie.
```

### chamber-doc-53-3053-001 p-156a10709b02580b7d1343db (context by lk-092a37fd-953c-44e3-9bc1-cbb80ca68b6f, lk-62340e61-eda4-44d2-9ca4-129f7623133a)

```text
§ 2. Le système d’enregistrement, visé au § 1er, alinéa § 2. Het registratiesysteem bedoeld in § 1, eerste lid,
1 , 1° et la méthode d’enregistrement, visée au § 1er,
er
1°, en de registratiewijze, bedoeld in § 1, eerste lid, 2°,
alinéa 1er, 2°, reprend les données suivantes: geeft de volgende gegevens weer:
1° les données d ’identification de la personne 1° de identificatiegegevens van de natuurlijke
physique; persoon;
2° selon le cas, l’adresse ou la description géogra- 2° al naargelang het geval, het adres of de geogra-
phique de l’emplacement du chantier temporaire ou fische omschrijving van de ligging van de tijdelijke of
mobile; mobiele bouwplaats;
CHAMBRE 5e SESSION DE LA 53e LÉGISLATURE 2013 2014 KAMER 5e ZITTING VAN DE 53e ZITTINGSPERIODE
DOC 53 3053/001 35
3° la qualité avec laquelle une personne physique 3° de hoedanigheid waarin een natuurlijke persoon
effectue des prestations sur le chantier temporaire ou prestaties verricht op de tijdelijke of mobiele bouwplaats;
mobile;
4° les données d ’identification de l ’employeur, 4° de identificatiegegevens van de werkgever, wan-
lorsque la personne physique est un travailleur; neer de natuurlijke persoon een werknemer is;
5° quand la personne physique est un indépendant, 5° wanneer de natuurlijke persoon een zelfstandige
les données d’identification de la personne physique ou is, de identificatiegegevens van de natuurlijke of rechts-
morale sur commande de laquelle un travail est exécuté; persoon in wiens opdracht een werk wordt uitgevoerd;
```

### chamber-doc-53-3053-001 p-c5418dee14aac38f4d65cd35 (cited by lk-092a37fd-953c-44e3-9bc1-cbb80ca68b6f)

```text
chantier seront effectivement enregistrées. Les garan- zich aanbieden op de bouwplaats ook daadwerkelijk
ties que doit présenter cette méthode d’enregistrement geregistreerd worden. De waarborgen waaraan deze
pour être assimilée au système d’enregistrement prévu registratiewijze moet beantwoorden om gelijkgesteld te
par le présent projet de loi, seront fixées par arrêté royal worden met het registratiesysteem zoals voorzien in dit
délibéré en Conseil des ministres. wetsontwerp worden vastgesteld bij een in Ministerraad
overlegd koninklijk besluit.
À cet égard on pense entre autres à l’extension des Hierbij wordt ondermeer gedacht aan de uitbreiding
bases de données existantes au sein de la sécurité van bestaande databases binnen de sociale zekerheid
sociale comportant des données relatives aux travail- met werknemersgegevens (bv. uitbreiding van de data-
leurs (p.ex. l’extension de la base de données compor- bank werkmeldingen met gegevens uit Dimona).
tant les notifications de chantier avec les données en
provenance de Dimona).
L’objectif en est de ne rendre l’enregistrement des Het is de bedoeling om de registratie van werknemers
travailleurs effectif qu’au moment où les deux possibi- pas effectief verplicht te maken als beide mogelijkheden
lités seront opérationnelles. operationeel zijn.
Le système d’enregistrement visé à l’article 31ter, Het registratiesysteem bedoeld in artikel 31ter,
```

### chamber-doc-53-3053-001 p-8e580e6cb367a2b33e83e626 (cited by lk-092a37fd-953c-44e3-9bc1-cbb80ca68b6f)

```text
§ 1er, alinéa 1er, 1° est composé d’une base de don- § 1, eerste lid, 1° bestaat uit een gegevensbank, een
née, d’un appareil d’enregistrement et d’un moyen registratieapparaat en een registratiemiddel. In de
CHAMBRE 5e SESSION DE LA 53e LÉGISLATURE 2013 2014 KAMER 5e ZITTING VAN DE 53e ZITTINGSPERIODE
DOC 53 3053/001 15
d’enregistrement. Les données relatives à l’enregis- gegevensbank worden de gegevens betreffende de
trement de présence sont reprises dans la base de registratie van de aanwezigheid op de bouwplaats
données. Cela permettra de disposer d’une base de ingevoerd. Hierdoor krijgt men een databank die een
données qui contient un aperçu clair de toutes les pré- duidelijk overzicht bevat van alle aanwezigheden op
sences sur le chantier. L’appareil d’enregistrement est de bouwplaats. Het registratieapparaat is een toestel
un appareil dans lequel les données sont enregistrées waarin de gegevens worden geregistreerd en doorge-
et qui permet de les envoyer à la base de données. zonden naar de gegevensbank. Men zou het kunnen
On peut le comparer avec une pointeuse. Le moyen vergelijken met een soort prikklok. Het registratiemiddel
d’enregistrement est un moyen qui permet d’introduire is een middel waardoor men zijn aanwezigheid meldt
les données dans l’appareil d’enregistrement. On peut, en de gegevens invoert in het registratieapparaat. Men
par exemple, penser à un badge. kan hier bijvoorbeeld denken aan een badge.
Le système d’enregistrement ou, selon le cas, la Het registratiesysteem of, al naargelang het geval, de
méthode d’enregistrement alternative contient les don- alternatieve registratiewijze dient de volgende gegevens
nées suivantes: te bevatten:
1° les données d ’identification de la personne 1° de identificatiegegevens van de natuurlijke per-
physique: il s’agit ici de toutes les données qui per- soon: het gaat daarbij om alle gegevens die het mogelijk
```

### chamber-doc-53-3053-001 p-35dfe962cfa1a8c88eefe2a7 (context by lk-092a37fd-953c-44e3-9bc1-cbb80ca68b6f)

```text
mettent d’identifier la personne physique présente sur maken om de natuurlijke persoon die aanwezig is op de
le chantier; arbeidsplaats te identificeren.
2° selon le cas, l’adresse ou la description géogra- 2° al naargelang het geval, het adres of de geografi-
phique du chantier temporaire ou mobile: quand une sche omschrijving van de ligging van de tijdelijke of mo-
construction est érigée ou quand des travaux sont biele bouwplaats: wanneer een gebouw wordt opgericht
effectués dans un bâtiment existant, une adresse sera of wanneer in een bestaand gebouw werken worden
(la plupart du temps déjà) disponible. Cependant, en uitgevoerd, zal er voor dit gebouw (meestal reeds) een
cas de travaux routiers ou de travaux de terrassement adres voorhanden zijn. Wanneer het evenwel gaat om
pour la pose de câbles d’électricité ou de conduites wegwerkzaamheden of om grondwerken voor het aan-
d ’égouts, les travaux s’étendent sur une certaine leggen van elektriciteitskabels of rioleringen strekken de
zone, pour laquelle il n’est pas possible d’indiquer une werkzaamheden zich uit over een bepaald gebied en is
adresse. Dans ce cas, il est nécessaire de donner une het niet mogelijk een adres op te geven. In die gevallen
description précise du lieu où les travaux sont effectués; is het noodzakelijk een nauwkeurige omschrijving te
geven van de plaats waar de werken worden uitgevoerd;
3° la qualité selon laquelle une personne physique 3° de hoedanigheid waarin een natuurlijke persoon
effectue des prestations sur le chantier temporaire ou prestaties verricht op de tijdelijke of mobiele bouw-
mobile: il s’agit ici de mentionner si la personne qui plaats: het gaat hier om de aanduiding of de persoon
est présente sur le chantier est un travailleur ou un die aanwezig is op de bouwplaats een werknemer is of
indépendant; een zelfstandige;
4° lorsque la personne physique est un travailleur, il 4° wanneer de natuurlijke persoon een werknemer
```

### chamber-doc-53-3053-001 p-b358518c0823e9567c47da15 (context by lk-092a37fd-953c-44e3-9bc1-cbb80ca68b6f)

```text
Article 8 Artikel 8
L’article 31ter, § 1er prévoit que pour tout chantier Artikel 31ter, § 1 bepaalt dat voor elke tijdelijke of
temporaire ou mobile la présence de toute personne mobiele bouwplaats de aanwezigheid van elke natuur-
physique est enregistrée au moyen d’un système élec- lijke persoon geregistreerd wordt door middel van een
tronique d’enregistrement des présences ou d’une autre elektronisch aanwezigheidsregistratiesysteem of een
méthode d’enregistrement. Ce système d’enregistre- andere registratiewijze. Dit registratiesysteem heeft de
ment a les objectifs suivants: volgende doelstellingen:
— il vise l’enregistrement de toute personne phy- — het beoogt de registratie van alle natuurlijke per-
sique, quel que soit son statut (employeurs, travailleurs, sonen ongeacht hun statuut (werkgevers, werknemers,
indépendants) ou son origine, qui est présente sur un zelfstandigen) of herkomst die aanwezig zijn op een
chantier temporaire ou mobile; tijdelijke of mobiele bouwplaats;
— la notion de chantier temporaire ou mobile est une — het begrip tijdelijke of mobiele bouwplaats is een
large notion qui dépasse le secteur de la construction; ruim begrip dat de bouwsector overstijgt;
— il s’agit d’un système électronique par lequel les — het is een elektronisch systeem waardoor gege-
données peuvent être simplement introduites, contrô- vens eenvoudig kunnen worden ingevoerd, gecontro-
lées et éventuellement échangées. leerd en eventueel uitgewisseld.
Il sera possible d’utiliser une autre méthode d’enre- Het is mogelijk een andere registratiewijze te ge-
gistrement, si cette méthode offre des garanties équiva- bruiken indien deze registratiewijze gelijkwaardige
lentes au système mentionné ci-dessus et qu’on fournit waarborgen biedt als het hiervoor vermelde systeem
la preuve que les personnes qui se présentent sur le en het bewijs geleverd wordt dat de personen die
```

### chamber-doc-53-3053-001 p-2e32a85c282fd3c6c68d3c5a (context by lk-092a37fd-953c-44e3-9bc1-cbb80ca68b6f, lk-d54ceb7c-5f6b-4b12-9629-74e0d28bd446)

```text
§ 2. La présente section s’applique aux chan-
tiers temporaires ou mobiles où sont effectués des
travaux, dont le montant total hors TVA est égal ou
supérieur à 800 000 euro.
Pour l’application de la présente section on en-
tend par chantier temporaire ou mobile: chaque
endroit où sont exécutés les travaux visés à l’article
30bis, §1, 1° a) de la loi du 27 juin 1969 révisant
l’arrêté-loi du 28 décembre 1944 concernant la sé-
curité sociale des travailleurs.
Le Roi peut modifi er le montant visé à l’alinéa 1er.
```

### chamber-doc-53-3053-001 p-4e9c736bb6faa56607706697 (cited by lk-092a37fd-953c-44e3-9bc1-cbb80ca68b6f)

```text
Art. 31ter. §1er. Pour chaque chantier temporaire
ou mobile, la présence de chaque personne physi-
que, comme déterminée à l’article 31bis, § 1er, alinéa
1er, est enregistrée:
1° au moyen d’un système électronique d’enre-
gistrement de présence, ci-après dénommé le sys-
tème d’enregistrement, ou;
2° par l ’utilisation ou la mise à disposition
de leurs sous-traitants d ’ une autre méthode
d’enregistrement automatique, pour autant que cet
appareil offre des garanties équivalentes à celles
de l’appareil d’enregistrement visé au 1° et que la
preuve soit fournieque les personnes qui se pré-
sentent au chantier temporaire ou mobile soient
effectivement enregistrées.
Le Roi détermine, par arrêté délibéré en Conseil
des ministres, les garanties équivalentes auxquelles
l’enregistrement visé à l’alinéa 1er, 2° doit répondre
au minimum.
Le système d’enregistrement, visé à l’alinéa 1er,
```

### chamber-doc-53-3053-001 p-374ec3f4f94e52e4bf349154 (context by lk-092a37fd-953c-44e3-9bc1-cbb80ca68b6f)

```text
1°, comprend:
1° une base de données: la banque de données
informatique gérée par l’autorité qui rassemble
des données déterminées en vue du contrôle et de
l’exploitation de ces données;
2° un appareil d’enregistrement: l’appareil dans
lequel les données peuvent être enregistrées et qui
permet d’envoyer ces données à la base de données
CHAMBRE 5e SESSION DE LA 53e LÉGISLATURE 2013 2014 KAMER 5e ZITTING VAN DE 53e ZITTINGSPERIODE
DOC 53 3053/001 67
zekerheid der arbeiders, wordt voor de toepassing
van deze afdeling gelijkgesteld met de bouwdirectie
belast met de uitvoering.
```

### chamber-doc-53-3053-001 p-4329f632d8ca587129280c7c (context by lk-092a37fd-953c-44e3-9bc1-cbb80ca68b6f)

```text
Art. 31ter. § 1. Voor elke tijdelijke of mobiele
bouwplaats wordt de aanwezigheid van elke
natuurlijke persoon, zoals bepaald in artikel 31bis,
```

### chamber-doc-53-3053-001 p-0ccac22de74bb9ddbf248ae8 (cited by lk-092a37fd-953c-44e3-9bc1-cbb80ca68b6f)

```text
§ 1, eerste lid, geregistreerd:
1° door middel van e en elek tronis ch
aanwezigheidsregistratiesysteem, hierna het
registratiesysteem genoemd, of;
2° door een andere automatische registratiewijze
te gebruiken of ter beschikking te stellen van hun
onderaannemers, indien dit apparaat gelijkwaardige
waarborgen biedt als het registratieapparaat bedoeld
in 1° en het bewijs geleverd wordt dat de personen
die zich aanbieden op de tijdelijke of mobiele
bouwplaats daadwerkelijk worden geregistreerd.
De Koning bepaalt, bij een besluit vastgesteld
na overleg in de Ministerraad, de gelijkwaardige
waarborgen waaraan de in het eerste lid, 2° bedoelde
registratie ten minste moet beantwoorden.
Het registratiesysteem, bedoeld in het eerste lid,
1°, omvat:
1° een gegevensbank: de gegevensbank beheerd
door de overheid die bepaalde gegevens verzamelt
met het oog op de controle en de exploitatie van
```

### chamber-doc-53-3053-001 p-0b90cd90eaea1887de5c981b (cited by lk-092a37fd-953c-44e3-9bc1-cbb80ca68b6f)

```text
deze gegevens;
2° een registratieapparaat: het apparaat waarin
de gegevens kunnen geregistreerd worden en dat
toelaat om deze gegevens door te zenden naar
CHAMBRE 5e SESSION DE LA 53e LÉGISLATURE 2013 2014 KAMER 5e ZITTING VAN DE 53e ZITTINGSPERIODE
68 DOC 53 3053/001
ou un système qui permet d’enregistrer les données
précitées et de les envoyer à la base de données;
3° un moyen d’enregistrement: le moyen que
chaque personne physique doit utiliser pour prouver
son identité lors de l’enregistrement.
```

### chamber-doc-53-3053-001 p-3b6d835ba6f2ab7793f55c0b (context by lk-092a37fd-953c-44e3-9bc1-cbb80ca68b6f, lk-62340e61-eda4-44d2-9ca4-129f7623133a)

```text
§ 2. Le système d’enregistrement, visé au §1er,
alinéa 1er, 1° et la méthode d’enregistrement, visée
au §1er, alinéa 1er, 2°, reprend les données suivantes:
1° les données d’identifi cation de la personne
physique;
2° selon le cas, l’adresse ou la description géo-
graphique de l’emplacement du chantier temporaire
ou mobile;
3° la qualité avec laquelle une personne physique
effectue des prestations sur le chantier temporaire
ou mobile;
4° les données d’identifi cation de l’employeur,
lorsque la personne physique est un travailleur;
5° quand la personne physique est un indépen-
dant, les données d’identifi cation de la personne
physique ou morale sur commande de laquelle un
travail est exécuté;
6° le moment de l’enregistrement.
Les données visées dans le présent article sont
des données sociales à caractère personnel comme
```

### chamber-doc-53-3053-001 p-ed7b3cf68bb2e0f68a7676ac (cited by lk-092a37fd-953c-44e3-9bc1-cbb80ca68b6f, lk-62340e61-eda4-44d2-9ca4-129f7623133a)

```text
visées à l’article 2, alinéa 1er, 6°, de la loi du 15 janvier
1990 relative à l’institution et à l’organisation d’une
Banque-carrefour de la sécurité sociale.
Les données sont envoyées à une base de don-
nées qui est tenue par l’autorité publique qui est
désignée par le Roi.
Le Service public fédéral Emploi, Travail et
Concertation sociale est le responsable du traite-
ment des données visé à l’article 1er, § 4, de la loi
du 8 décembre 1992 relative à la protection de la
vie privée à l’égard des traitements de données à
caractère personnel.
Le système d’enregistrement garantit que les
données ne peuvent plus être modifiées impercep-
tiblement après leur envoi et que leur intégrité est
maintenue.
CHAMBRE 5e SESSION DE LA 53e LÉGISLATURE 2013 2014 KAMER 5e ZITTING VAN DE 53e ZITTINGSPERIODE
DOC 53 3053/001 69
de gegevensbank of een systeem dat toelaat om
de voormelde gegevens te registreren en door te
```

### chamber-doc-53-3053-001 p-ca134017fd48a815f78557b5 (cited by lk-092a37fd-953c-44e3-9bc1-cbb80ca68b6f, lk-62340e61-eda4-44d2-9ca4-129f7623133a)

```text
zenden naar de gegevensbank;
3° een registratiemiddel: het middel dat elke
natuurlijke persoon moet gebruiken om zijn identiteit
te bewijzen bij de registratie.
```

### chamber-doc-53-3053-001 p-87774ce7286230edb3d8d213 (context by lk-092a37fd-953c-44e3-9bc1-cbb80ca68b6f)

```text
§ 2. Het registratiesysteem bedoeld in §1, eerste
lid, 1°, en de registratiewijze, bedoeld in §1, eerste
lid, 2°, geeft de volgende gegevens weer:
1° de identifi catiegegevens van de natuurlijke
persoon;
2° al naargelang het geval, het adres of de
geografi sche omschrijving van de ligging van de
tijdelijke of mobiele bouwplaats;
3° de hoedanigheid waarin een natuurlijke
persoon prestaties verricht op de tijdelijke of mobiele
bouwplaats;
4° de identifi catiegegevens van de werkgever,
wanneer de natuurlijke persoon een werknemer is;
5° wanneer de natuurlijke persoon een zelfstandige
is, de identifi catiegegevens van de natuurlijke of
rechtspersoon in wiens opdracht een werk wordt
uitgevoerd;
6° het tijdstip van de registratie.
De gegevens bedoeld in dit artikel zijn sociale
gegevens van persoonlijke aard zoals bedoeld in
```

### welfare-act-1996 p-d03fc06e3dd6188a0260f476 (cited by lk-092a37fd-953c-44e3-9bc1-cbb80ca68b6f, lk-62340e61-eda4-44d2-9ca4-129f7623133a, lk-d54ceb7c-5f6b-4b12-9629-74e0d28bd446)

```text
Art. 31bis.[1 § 1. Deze afdeling is van toepassing op :
1° de werkgevers bedoeld in artikel 2, § 1, en de daarmee gelijkgestelde personen die in de hoedanigheid van aannemer of onderaannemer activiteiten verrichten tijdens de uitvoering van de verwezenlijking van het bouwwerk;
2° de werknemers en de daarmee gelijkgestelde personen bedoeld in artikel 2, § 1, tweede lid, die opdrachten uitvoeren voor de in 1° bedoelde werkgevers;
3° de zelfstandigen die in de hoedanigheid van aannemer of onderaannemer activiteiten verrichten tijdens de uitvoering van de verwezenlijking van het bouwwerk;
4° de bouwdirectie belast met het ontwerp, zoals gedefinieerd in artikel 3, § 1, 8° ;
5° de bouwdirectie belast met de uitvoering, zoals gedefinieerd in artikel 3, § 1, 9° ;
6° de bouwdirectie belast met de controle op de uitvoering, zoals gedefinieerd in artikel 3, § 1, 10° ;
7° de coördinator inzake veiligheid en gezondheid tijdens de uitwerkingsfase van het ontwerp van het bouwwerk, zoals gedefinieerd in artikel 3, § 1, 12° ;
8° de coördinator inzake veiligheid en gezondheid tijdens de verwezenlijking van het bouwwerk, zoals gedefinieerd in artikel 3, § 1, 13°.
De aannemer die de aangifte moet doen met toepassing van artikel 30bis van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, wordt, voor de toepassing van deze afdeling, gelijkgesteld met de bouwdirectie belast met de uitvoering.
§ 2. Deze afdeling is van toepassing op de tijdelijke of mobiele bouwplaatsen waar werken worden uitgevoerd waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan [2 500.000]2 euro.
Voor de toepassing van deze afdeling wordt onder tijdelijke of mobiele bouwplaats verstaan : elke plaats waar de werken bedoeld in artikel 30bis, § 1, 1°, a) van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders worden uitgevoerd.
De Koning kan het bedrag bedoeld in het eerste lid wijzigen.]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 7, 026; Inwerkingtreding : 01-04-2014>
(2)<KB 2016-02-15/04, art. 1, 033; Inwerkingtreding : 01-03-2016>
```

### welfare-act-1996 p-fee3bfac3d569f2235fc79c7 (cited by lk-092a37fd-953c-44e3-9bc1-cbb80ca68b6f, lk-62340e61-eda4-44d2-9ca4-129f7623133a, lk-d54ceb7c-5f6b-4b12-9629-74e0d28bd446)

```text
Art. 31ter.[1 § 1. Voor elke tijdelijke of mobiele bouwplaats wordt de aanwezigheid van elke natuurlijke persoon, zoals bepaald in artikel 31bis, § 1, eerste lid, geregistreerd :
1° door middel van een elektronisch aanwezigheidsregistratiesysteem, hierna het registratiesysteem genoemd, of;
2° door een andere automatische registratiewijze te gebruiken of ter beschikking te stellen van hun onderaannemers, indien dit apparaat gelijkwaardige waarborgen biedt als het registratiesysteem bedoeld in 1° en het bewijs geleverd wordt dat de personen die zich aanbieden op de tijdelijke of mobiele bouwplaats daadwerkelijk worden geregistreerd.
De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, de gelijkwaardige waarborgen waaraan de in het eerste lid, 2° bedoelde registratie ten minste moet beantwoorden.
Het registratiesysteem, bedoeld in het eerste lid, 1°, omvat :
1° een gegevensbank : de gegevensbank beheerd door de overheid die bepaalde gegevens verzamelt met het oog op de controle en de exploitatie van deze gegevens;
2° een registratieapparaat : het apparaat waarin de gegevens kunnen geregistreerd worden en dat toelaat om deze gegevens door te zenden naar de gegevensbank of een systeem dat toelaat om de voormelde gegevens te registreren en door te zenden naar de gegevensbank;
3° een registratiemiddel : het middel dat elke natuurlijke persoon moet gebruiken om zijn identiteit te bewijzen bij de registratie.
§ 2. Het registratiesysteem bedoeld in § 1, eerste lid, 1°, en de registratiewijze, bedoeld in § 1, eerste lid, 2°, geeft de volgende gegevens weer :
1° de identificatiegegevens van de natuurlijke persoon;
2° al naargelang het geval, het adres of de geografische omschrijving van de ligging van de tijdelijke of mobiele bouwplaats;
3° de hoedanigheid waarin een natuurlijke persoon prestaties verricht op de tijdelijke of mobiele bouwplaats;
4° de identificatiegegevens van de werkgever, wanneer de natuurlijke persoon een werknemer is;
5° [4 wanneer de natuurlijke persoon een zelfstandige of een helper is, het ondernemingsnummer van diens onderneming of van de onderneming die hij helpt;]4
6° [4 het tijdstip van de registratie van elke aankomst op de tijdelijke of mobiele bouwplaats en dat van elk vertrek van de tijdelijke of mobiele bouwplaats;]4
[4 7° het identificatienummer van de melding van werken bedoeld in artikel 30 van het koninklijk besluit van 27 december 2007 tot uitvoering van het artikel 53 van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen en van de artikelen 12, 30bis en 30ter van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en van artikel 6ter van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk.]4
De gegevens bedoeld in dit artikel zijn sociale gegevens van persoonlijke aard als bedoeld in artikel 2, eerste lid, 6°, van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid.
De gegevens worden doorgestuurd naar een gegevensbank die bijgehouden wordt door de door de Koning aangeduide overheid.
De Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg is de [2 verwerkingsverantwoordelijke zoals bedoeld in artikel 4, 7), van de verordening 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van richtlijn 95/46/EG (algemene verordening gegevensbescherming)]2.
Het registratiesysteem waarborgt dat de gegevens niet meer onmerkbaar gewijzigd kunnen worden na het doorsturen ervan en dat hun integriteit gehandhaafd wordt.
```

### welfare-act-1996 p-0a8f45901d2b6dd94223209b (cited by lk-092a37fd-953c-44e3-9bc1-cbb80ca68b6f, lk-62340e61-eda4-44d2-9ca4-129f7623133a)

```text
§ 3. [3 Na advies van de Gegevensbeschermingsautoriteit, overeenkomstig artikel 36, lid 4, van de Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG en de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens]3, bepaalt de Koning, bij een besluit vastgesteld na overleg in de Ministerraad, de voorwaarden en de nadere regels waaraan het registratiesysteem moet beantwoorden inzonderheid :
1° de eigenschappen van het systeem;
2° de nadere regels betreffende het bijhouden van het systeem;
3° de inlichtingen die het systeem moet bevatten betreffende de op te nemen gegevens;
4° de nadere regels voor het doorsturen van de gegevens, inzonderheid het tijdstip van doorsturen;
5° de verschillende registratiemiddelen en hun technische specificaties die toegelaten zijn om zich te registreren;
6° welke gegevens niet moeten geregistreerd worden indien ze reeds op elektronische wijze elders beschikbaar zijn voor de overheid en gebruikt kunnen worden in het kader van deze wet.]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 8, 026; Inwerkingtreding : 01-04-2014>
(2)<W 2018-12-21/49, art. 53, 037; Inwerkingtreding : 01-10-2018>
(3)<W 2022-12-26/33, art. 6, 044; Inwerkingtreding : 25-02-2023>
(4)<W 2026-05-30/01, art. 124, 051; Inwerkingtreding : 01-01-2027>
```

### welfare-act-1996 p-08e7192b9c52777d0f568d10 (context by lk-092a37fd-953c-44e3-9bc1-cbb80ca68b6f, lk-62340e61-eda4-44d2-9ca4-129f7623133a)

```text
Art. 31quater.[1 § 1. De bouwdirectie belast met de uitvoering stelt het registratiesysteem ter beschikking van de aannemers waarop zij een beroep doet, tenzij er onderling werd overeengekomen dat de aannemer een andere gelijkwaardige registratiewijze bedoeld in artikel 31ter, § 1, eerste lid, 2°, toepast.
Elke aannemer op wie de bouwdirectie belast met de uitvoering een beroep doet is ertoe gehouden het door deze bouwdirectie belast met de uitvoering ter beschikking gestelde registratiesysteem te gebruiken en het ter beschikking te stellen van de onderaannemers waarop hij een beroep doet of de registratiewijze bedoeld in artikel 31ter, § 1, eerste lid, 2°, toe te passen.
Elke onderaannemer op wie een aannemer bedoeld in het tweede lid een beroep doet is ertoe gehouden het hem door de aannemer ter beschikking gestelde registratiesysteem te gebruiken en het ter beschikking te stellen van de onderaannemers waarop hij een beroep doet, of de registratiewijze bedoeld in artikel 31ter, § 1, eerste lid, 2°, toe te passen.
Elke onderaannemer op wie een onderaannemer bedoeld in het derde lid of op wie elke volgende onderaannemer een beroep doet is ertoe gehouden het hem door de onderaannemer waarmee hij een overeenkomst heeft gesloten ter beschikking gestelde registratiesysteem te gebruiken en het ter beschikking te stellen van de onderaannemers waarop hij een beroep doet, of de registratiewijze bedoeld in artikel 31ter, § 1, eerste lid, 2°, toe te passen.
§ 2. [3 De in paragraaf 1 bedoelde personen zijn verantwoordelijk voor de levering, de plaatsing en de goede werking van het registratieapparaat op de tijdelijke of mobiele bouwplaats.]3
[3 ...]3
De Koning kan, [2 na advies van de Gegevensbeschermingsautoriteit, overeenkomstig artikel 36, lid 4, van de Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG en de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens]2, de maatregelen bedoeld in deze paragraaf nader bepalen.]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 9, 026; Inwerkingtreding : 01-04-2014>
(2)<W 2022-12-26/33, art. 7, 044; Inwerkingtreding : 25-02-2023>
(3)<W 2026-05-30/01, art. 125, 051; Inwerkingtreding : 01-01-2027>
```

### chamber-doc-53-3053-001 p-880fa6b9c1ae2de04db9e81a (cited by lk-62340e61-eda4-44d2-9ca4-129f7623133a)

```text
6° le moment de l’enregistrement. 6° het tijdstip van de registratie.
Les données visées dans le présent article sont De gegevens bedoeld in dit artikel zijn sociale gege-
des données sociales à caractère personnel comme vens van persoonlijke aard zoals bedoeld in artikel 2,
visées à l’article 2, alinéa 1er, 6°, de la loi du 15 jan- eerste lid, 6°, van de wet van 15 januari 1990 houdende
vier 1990 relative à l’institution et à l’organisation d’une oprichting en organisatie van een Kruispuntbank van de
Banque-carrefour de la sécurité sociale. sociale zekerheid.
Les données sont envoyées à une base de données De gegevens worden doorgestuurd naar een gege-
qui est tenue par l’autorité publique qui est désignée vensbank die bijgehouden wordt door de door de Koning
par le Roi. aangeduide overheid.
Le Ser vice public fédéral Emploi, Travail et De Federale Overheidsdienst Werkgelegenheid,
Concertation sociale est le responsable du traite- Arbeid en Sociaal Overleg is de verantwoordelijke voor
ment des données visé à l’article 1er, § 4, de la loi du de verwerking van de gegevens zoals bedoeld in artikel
8 décembre 1992 relative à la protection de la vie pri- 1, § 4, van de wet van 8 december 1992 tot bescherming
vée à l’égard des traitements de données à caractère van de persoonlijke levenssfeer ten opzichte van de
personnel. verwerking van persoonsgegevens.
Le système d’enregistrement garantit que les don- Het registratiesysteem waarborgt dat de gegevens
nées ne peuvent plus être modifiées imperceptiblement niet meer onmerkbaar gewijzigd kunnen worden na het
après leur envoi et que leur intégrité est maintenue. doorsturen ervan en dat hun integriteit gehandhaafd
wordt.
```

### chamber-doc-53-3053-001 p-a72d7e58f5a2a9e5943d3cd7 (context by lk-62340e61-eda4-44d2-9ca4-129f7623133a)

```text
§ 3. Après avis de la Commission de la protection de § 3. Na advies van de Commissie voor de bescher-
la vie privée, le Roi détermine, par arrêté délibéré en ming van de persoonlijke levenssfeer, bepaalt de
Conseil des ministres, les conditions et les modalités Koning, bij een besluit vastgesteld na overleg in de
auxquelles doit répondre le système d’enregistrement Ministerraad, de voorwaarden en de nadere regels
et notamment: waaraan het registratiesysteem moet beantwoorden en
bepaalt Hij inzonderheid:
1° les caractéristiques du système; 1° de eigenschappen van het systeem;
2° les modalités relatives à la tenue à jour du système; 2° de regels betreffende het bijhouden van het
systeem;
3° les renseignements relatifs aux données à re- 3° de inlichtingen die het systeem moet bevatten
prendre que le système doit comprendre; betreffende de weer te geven gegevens;
4° les modalités de l’envoi des données, en particulier 4° de nadere regels voor het doorsturen van de ge-
le moment précis de l’envoi; gevens, inzonderheid het tijdstip van doorsturen;
5° les différents moyens d’enregistrement et leurs 5° de verschillende registratiemiddelen en hun
spécifications techniques qui sont autorisés pour technische specificaties die toegelaten zijn om zich te
s’enregistrer; registreren;
CHAMBRE 5e SESSION DE LA 53e LÉGISLATURE 2013 2014 KAMER 5e ZITTING VAN DE 53e ZITTINGSPERIODE
36 DOC 53 3053/001
6° les données qu’on ne doit pas enregistrer si elles 6° welke gegevens niet moeten geregistreerd worden
sont déjà disponibles ailleurs de manière électronique indien ze reeds op elektronische wijze elders beschik-
```

### chamber-doc-53-3053-001 p-ffe67ff15019b27bb822600e (context by lk-62340e61-eda4-44d2-9ca4-129f7623133a)

```text
est important d’identifier son employeur de sorte que is, is het van belang om zijn werkgever te identificeren
les données d’identification de l’employeur soient éga- zodat ook de identificatiegegevens van de werkgever
lement reprises dans le système; in het systeem moeten worden opgenomen;
5° lorsque la personne physique est un indépendant, 5° wanneer de natuurlijke persoon een zelfstandige
il est important de savoir pour qui cet indépendant inter- is, is het van belang te weten voor wie deze zelfstandige
vient. Cela peut être tant un des entrepreneurs que le optreedt. Dit kan zowel één van de aannemers zijn als de
maître d’ouvrage. Il est ainsi important de connaître les opdrachtgever zelf. Het is dan ook van belang de iden-
données d’identification de la personne physique ou tificatiegegevens van de natuurlijke of rechtspersoon in
morale pour le compte de laquelle un travail est effectué; wiens opdracht een werk wordt uitgevoerd te kennen;
6° le moment de l’enregistrement comporte la date 6° het tijdstip van de registratie omvat datum en uur
et l’heure de la présence sur le chantier. van de aanwezigheid op de bouwplaats.
CHAMBRE 5e SESSION DE LA 53e LÉGISLATURE 2013 2014 KAMER 5e ZITTING VAN DE 53e ZITTINGSPERIODE
16 DOC 53 3053/001
Ces données sont donc enregistrées dans une Deze gegevens worden dus opgeslagen in een ge-
base de données. Il s’agit en l’occurrence de données gevensbank. Het gaat hier om sociale gegevens van
sociales à caractère personnel, comme visées à l’article persoonlijke aard, zoals bedoeld in artikel 2, eerste lid,
2, alinéa 1er, 6° de la loi du 15 janvier 1990 relative à 6° van de wet van 15 januari 1990 houdende oprichting
l’institution et à l’organisation d’une Banque-carrefour en organisatie van een kruispuntbank van de sociale
de la sécurité sociale. Cette base de données est tenue zekerheid. Deze databank wordt, wat het technisch
pour ce qui est des aspects techniques, par une instance aspect betreft, bijgehouden door een bij Koninklijk be-
```

### chamber-doc-53-3053-001 p-ecf85fbe1fe8a02254dc1ed7 (cited by lk-62340e61-eda4-44d2-9ca4-129f7623133a)

```text
publique désignée par arrêté royal. Cela doit permettre sluit aangeduide overheid. Dit moet toelaten dat deze
que ces données puissent être exploitées au maximum. gegevens maximaal kunnen geëxploiteerd worden. Het
Il peut s’agir ici de bases de données existantes qui kan daarbij gaan om bestaande gegevensbanken die
sont adaptées ainsi que d’institutions existantes qui worden aangepast evenals om bestaande instellingen
exploiteront ces bases de données. Le SPF Emploi, die deze gegevensbanken zullen exploiteren. De verant-
Travail et Concertation sociale est cependant totalement woordelijkheid voor de verwerking ligt evenwel volledig
responsable du traitement, et doit par conséquent veil- bij de FOD Werkgelegenheid, Arbeid en Sociaal overleg
ler à ce que la législation relative au respect de la vie die er dan ook voor dient te zorgen dat de wetgeving
privée à l’égard du traitement des données à caractère met betrekking tot de persoonlijke levenssfeer ten op-
personnel soit respectée. zichte van de verwerking van persoonsgegevens wordt
nageleefd.
Le système d’enregistrement doit permettre que Het registratiesysteem moet toelaten dat de opge-
les données enregistrées puissent être tracées. Par slagen gegevens kunnen getraceerd worden. Er moet
conséquent, il convient de veiller à ce que l’on puisse derhalve voor gezorgd worden dat men de herkomst van
en tout temps retrouver l’origine de ces données. Ces die gegevens te allen tijden kan achterhalen. Tevens
données ne peuvent pas non plus être falsifiées. Dès mogen de gegevens niet vervalst kunnen worden. Er
lors, une série de précautions de sécurité doivent être dienen derhalve een aantal veiligheidsvoorzieningen
intégrées dans le système. ingebouwd te worden in het systeem.
Les conditions et les modalités auxquelles doit De voorwaarden en de nadere regels waaraan het
répondre le système d’enregistrement seront également registratiesysteem moet beantwoorden, zullen eveneens
```

### chamber-doc-53-3053-001 p-72e465e1037955e1abc4482d (context by lk-62340e61-eda4-44d2-9ca4-129f7623133a)

```text
fixées par arrêté royal délibéré en Conseil des ministres. vastgesteld worden bij een in Ministerraad overlegd
Il s’agit entre autres des caractéristiques du système, koninklijk besluit. Het gaat hier onder meer om de
la manière de tenue des données, les renseignements eigenschappen van het systeem, de wijze van bijhou-
que le système doit pouvoir présenter, la manière de den van de gegevens, de inlichtingen die het systeem
transmettre les données vers la base de données et moet kunnen weergeven, de wijze waarop gegevens
les moyens dont disposent les personnes pour pouvoir doorgestuurd worden naar de gegevensbank en de
faire enregistrer leur présence sur chantier. Il est évident middelen waardoor de personen hun aanwezigheid
que les données qui sont déjà reprises dans une base op de bouwplaats kunnen laten registreren. Uiteraard
de données des pouvoirs publics ne doivent pas être à moeten gegevens die reeds opgenomen zijn in een
nouveau transmises. gegevensbank van de overheid niet opnieuw worden
doorgegeven.
```

### chamber-doc-53-3053-001 p-63d66f30a51eb1679a251144 (context by lk-d54ceb7c-5f6b-4b12-9629-74e0d28bd446)

```text
Art. 6 Art. 6
Dans le chapitre V de la même loi, modifié par les In hoofdstuk V van dezelfde wet, gewijzigd bij de wet-
lois du 27 décembre 2004, 9 mars 2005 et 6 mai 2009, ten van 27 december 2004, 9 maart 2005 en 6 mei 2009,
il est inséré, après l’article 31, une section 4 intitulée: wordt, na artikel 31, een afdeling 4 ingevoegd, luidende:
“Section 4.- Système d’enregistrement de présence”. “Afdeling 4.- Aanwezigheidsregistratiesysteem”.
```

### chamber-doc-53-3053-001 p-291f32722e325c422260a432 (cited by lk-d54ceb7c-5f6b-4b12-9629-74e0d28bd446)

```text
Art. 7 Art. 7
Dans le chapitre V, section 4, de la même loi, inséré In hoofdstuk V, afdeling 4, van dezelfde wet, inge-
par l’article 7, il est inséré un article 31bis rédigé comme voegd bij artikel 7, wordt een artikel 31bis ingevoegd,
suit: luidende:
CHAMBRE 5e SESSION DE LA 53e LÉGISLATURE 2013 2014 KAMER 5e ZITTING VAN DE 53e ZITTINGSPERIODE
DOC 53 3053/001 33
“Art. 31bis. § 1. La présente section s’applique: “Art. 31bis. § 1. Deze afdeling is van toepassing op:
1° aux employeurs visés à l’article 2, § 1er, et aux 1° de werkgevers bedoeld in artikel 2, § 1, en de
personnes y assimilées qui en qualité d’entrepreneur ou daarmee gelijkgestelde personen die in de hoedanig-
de sous-traitant exercent des activités pendant la phase heid van aannemer of onderaannemer activiteiten ver-
d’exécution de la réalisation de l’ouvrage; richten tijdens de uitvoering van de verwezenlijking van
het bouwwerk;
2° aux travailleurs et aux personnes y assimilées 2° de werknemers en de daarmee gelijkgestelde
visés à l’article 2, § 1er, alinéa 2, qui exécutent des personen bedoeld in artikel 2, § 1, tweede lid, die op-
activités pour les employeurs visés au 1°; drachten uitvoeren voor de in 1° bedoelde werkgevers;
3° aux indépendants qui en qualité d’entrepreneur ou 3° de zelfstandigen die in de hoedanigheid van aan-
de sous-traitant exercent des activités pendant la phase nemer of onderaannemer activiteiten verrichten tijdens
d’exécution de la réalisation de l’ouvrage; de uitvoering van de verwezenlijking van het bouwwerk;
4° au maître d’œuvre chargé de la conception, tel 4° de bouwdirectie belast met het ontwerp, zoals
que défini à l’artile 3, § 1er, 8°; gedefinieerd in artikel 3, § 1, 8°;
```

### chamber-doc-53-3053-001 p-b3e3b1b07124223c3d9b0dbe (cited by lk-d54ceb7c-5f6b-4b12-9629-74e0d28bd446)

```text
5° au maître d’œuvre chargé de l’exécution, tel que 5° de bouwdirectie belast met de uitvoering, zoals
défini à l’article 3, § 1er, 9°; gedefinieerd in artikel 3, § 1, 9°;
6° au maître d’œuvre chargé du contrôle de l’exécu- 6° de bouwdirectie belast met de controle op de uit-
tion, tel que défini à l’article 3, § 1er, 10°; voering, zoals gedefinieerd in artikel 3, § 1, 10°;
7° au coordinateur en matière de sécurité et de santé 7° de coördinator inzake veiligheid en gezondheid
pendant l’élaboration du projet de l’ouvrage, tel que tijdens de uitwerkingsfase van het ontwerp van het
défini à l’article 3, § 1er, 12°; bouwwerk, zoals gedefinieerd in artikel 3, § 1, 12°;
8° au coordinateur en matière de sécurité et de santé 8° de coördinator inzake veiligheid en gezondheid
pendant la réalisation de l’ouvrage, tel que défini à tijdens de verwezenlijking van het bouwwerk, zoals
l’article 3, § 1er, 13°. gedefinieerd in artikel 3, § 1, 13°.
L’entrepreneur qui doit faire la déclaration en appli- De aannemer die de aangifte moet doen in toepas-
cation de l’article 30bis de la loi du 27 juin 1969 révi- sing van artikel 30bis van de wet van 27 juni 1969 tot
sant l’arrêté-loi du 28 décembre 1944 concernant la herziening van de besluitwet van 28 december 1944 be-
sécurité sociale des travailleurs est, pour l’application treffende de maatschappelijke zekerheid der arbeiders,
de cette section, assimilé au maître d’oeuvre chargé wordt voor de toepassing van deze afdeling gelijkgesteld
de l’exécution. met de bouwdirectie belast met de uitvoering.
```

### chamber-doc-53-3053-001 p-5d358aa374746869ddce0486 (context by lk-d54ceb7c-5f6b-4b12-9629-74e0d28bd446)

```text
Article 6 Artikel 6
Cet article insère une nouvelle section au chapitre Dit artikel voegt een nieuwe afdeling in in hoofd-
V de la loi du 4 août 1996 relative au bien-être des tra- stuk V van de wet van 4 augustus 1996 betreffende
vailleurs lors de l’exécution de leur travail. Cette section het welzijn van de werknemers bij de uitvoering
concerne l’ enregistrement de présence. van hun werk. Deze afdeling heeft betrekking op de
aanwezigheidsregistratie.
CHAMBRE 5e SESSION DE LA 53e LÉGISLATURE 2013 2014 KAMER 5e ZITTING VAN DE 53e ZITTINGSPERIODE
DOC 53 3053/001 13
```

### chamber-doc-53-3053-001 p-cc27f317717809fc13be140b (cited by lk-d54ceb7c-5f6b-4b12-9629-74e0d28bd446)

```text
Article 7 Artikel 7
Dans le premier paragraphe de l’article 31bis, le In de eerste paragraaf van artikel 31bis wordt het
champ d’application ratione personae de la section personeel toepassingsgebied van afdeling 4 vastge-
4 est défini. Il s’agit en premier lieu des acteurs directs steld. Het gaat in eerste instantie om de rechtstreekse
qui exécutent des travaux de bâtiment, à savoir des actoren die bouwwerken uitvoeren, nl. om de personen
personnes qui en qualité de maître d’œuvre chargé de die in de hoedanigheid van bouwdirectie belast met de
l’exécution, d’entrepreneur ou de sous-traitant exercent uitvoering, aannemer of onderannemer activiteiten ver-
des activités pendant la phase de la réali-sation de richten tijdens de uitvoering van de verwezenlijking van
l’ouvrage. La présence de ces personnes sur le chantier het bouwwerk. De aanwezigheid van deze personen
doit être enregistrée et chacune d’elles a ses propres moet geregistreerd worden op de bouwplaats en zij
obligations en ce qui concerne l’enregistrement des hebben met betrekking tot de aanwezigheidsregistratie
présences. Les obligations s’adressent d’une part elk hun eigen verplichtingen. De verplichtingen gelden
aux employeurs et aux tra-vailleurs, tels que définis à enerzijds ten aanzien van werkgevers en werknemers,
l’article 2, § 1er de la loi sur le bien-être et d’autre part zoals gedefinieerd in artikel 2, § 1 van de welzijnswet
aux indépendants. en anderzijds ten aanzien van zelfstandigen.
Le champ d’application ratione personae concerne en Het personeel toepassingsgebied heeft bovendien
outre des personnes qui pour l’exécution de certaines betrekking op de personen die voor het uitvoeren van
missions doivent être présentes sur le chantier. Il s’agit bepaalde opdrachten aanwezig moeten zijn op de
d’une part du maître d’oeuvre chargé de la conception bouwplaats. Het gaat enerzijds om de bouwdirectie-
et du maître d’oeuvre chergé du contrôle de l’exécution. ontwerp en de bouwdirectie belast met de controle op
```

### chamber-doc-53-3053-001 p-150f9ff797bfa72286c1f915 (cited by lk-d54ceb7c-5f6b-4b12-9629-74e0d28bd446)

```text
Dans la plupart des cas, il s’agit de l’architecte qui vient de uitvoering. In de meeste gevallen is dit de architect,
sur le chantier contrôler si les plans sont correctement die op de bouwplaats komt controleren of de plannen
exécutés. D’autre part, il s’agit des coordinateurs de correct worden uitgevoerd. Anderzijds gaat het om de
sécurité, aussi bien celui de la phase projet que celui veiligheidscoördinatoren, zowel deze in de ontwerpfase
de la phase réalisation qui viennent sur le chantier entre als deze in de uitvoeringsfase, die op de bouwwerf
autres en vue de l’établissement du plan de sécurité et komen, onder andere met het oog op het opstellen van
de santé et pour vérifier si le plan de sécurité et de santé het veiligheids- en gezondheidsplan en om na te gaan
est correctement exécuté. of het veiligheids- en gezondheidsplan correct wordt
uitgevoerd.
Dans le paragraphe 2, l’ampleur des travaux aux- In de tweede paragraaf wordt de omvang van de
quels l’enregistrement des présences doit en première werken waarop de aanwezigheidsregistratie in eerste
instance être d’application, est fixé. Pour parvenir à instantie van toepassing moet zijn, bepaald. Om een zo
une harmonisation aussi grande que possible avec la groot mogelijke harmonisering met de wetgeving inzake
réglementation en matière de sécurité sociale, il est opté sociale zekerheid te bekomen, wordt er voor geopteerd
pour déterminer la description de l’ampleur en m2 par un om de omschrijving van de omvang in m2 vast te stellen
montant de 800 000 euros. Ce montant concerne tous op het bedrag van 800 000 euro. Dit bedrag omvat alle
les travaux qui dans leur totalité doivent être exécutés werken die in hun totaliteit moeten uitgevoerd worden op
sur le chantier, même si ces travaux sont scindés en de bouwplaats, ook als deze werken opgesplitst worden
différents lots. Ce montant peut être modifié par arrêté in verschillende loten. Dit bedrag kan gewijzigd worden
royal. Ceci permet que l’enregistrement électronique bij koninklijk besluit. Dit laat toe dat de elektronische
```

### chamber-doc-53-3053-001 p-cfa2ad2445171aeb55470c52 (context by lk-d54ceb7c-5f6b-4b12-9629-74e0d28bd446)

```text
des présences soit introduit en premier lieu sur les aanwezigheidsregistratie eerst wordt ingevoerd op de
très grands chantiers et plus tard puisse être élargi à zeer grote bouwwerven en later kan worden uitgebreid
d’autres chantiers. naar andere werven.
Finalement, tous les travaux pour lesquels il existe Tenslotte worden alle werken waarvoor er een plicht
une obligation de déclaration en application de l’article tot aangifte bestaat in toepassing van artikel 30bis,
30bis, § 1er, a) de la loi du 27 juin 1969 sont considé- § 1, a) van de wet van 27 juni 1969 beschouwd als
rés être des chantiers temporaires ou mobiles. Cela een tijdelijke of mobiele bouwplaats. Dit laat toe om de
permet de rendre applicable l’enregistrement des pré- aanwezigheidsregistratie van toepassing te verklaren
sences aux travaux visés à l’arrêté royal n°1 du 29 dé- op de werken bedoeld in het koninklijk besluit nr. 1 van
cembre 1992 relatif aux mesures tendant à assurer le 29 december 1992 met betrekking tot de regeling voor
paiement de la taxe sur la valeur ajoutée. Cela concerne de voldoening van de belasting over de toegevoegde
des travaux immobiliers, qui, en règle générale, tombent waarde. Het gaat om werken in onroerende staat, die
CHAMBRE 5e SESSION DE LA 53e LÉGISLATURE 2013 2014 KAMER 5e ZITTING VAN DE 53e ZITTINGSPERIODE
14 DOC 53 3053/001
sous la notion de chantier temporaire ou mobile. Cette over het algemeen samenvallen met het begrip tijde-
disposition est introduite afin d’atteindre une harmoni- lijke of mobiele bouwplaatsen. Deze bepaling wordt
sation maximale avec la formulation utilisée dans les ingevoerd om een maximale harmonisatie te bekomen
textes de loi relatifs à l’obligation de déclaration. Bien met de formulering die gebruikt wordt in de wetteksten
entendu, l’enregistrement des présences n’est obliga- betreffende de aangifteplicht. Uiteraard is de aanwezig-
toire également pour ces travaux que pour autant que heidsregistratie ook hier slechts verplicht, voor zover het
```

### chamber-doc-53-3053-001 p-a737d603da2feb68ec895ec6 (context by lk-d54ceb7c-5f6b-4b12-9629-74e0d28bd446)

```text
données. A cet effet des clauses spécifiques peuvent kunnen in de overeenkomsten specifieke clausules
être reprises dans les contrats. worden opgenomen.
Enfin tout entrepreneur ou sous-traitant a l’obligation Tenslotte heeft elke aannemer, respectievelijk on-
de veiller à ce que des personnes qui seront présentes deraannemer de verplichting er voor te zorgen dat
pour leur compte sur le chantier soient enregistrées personen die in zijn opdracht zullen aanwezig zijn op
avant d’accéder au chantier. de bouwplaats, geregistreerd worden, vooraleer zij de
bouwplaats betreden.
```

### chamber-doc-53-3053-001 p-50979f4bb1bd747bfff41914 (cited by lk-d54ceb7c-5f6b-4b12-9629-74e0d28bd446)

```text
Article 11 Artikel 11
L’article 31sexies stipule que toute personne qui Artikel 31sexies bepaalt dat elke persoon die zich
se présente sur un chantier temporaire ou mobile doit aanbiedt op een tijdelijke of mobiele bouwplaats on-
immédiatement être enregistrée. Pour ce faire, elles middellijk moet geregistreerd worden. Hiertoe moeten
doivent pouvoir disposer d’un moyen d’enregistrement zij beschikken over een met het systeem compatibel
compatible avec le système. Il est précisé dans le texte registratiemiddel. Er wordt gepreciseerd in de tekst dat
qu’il sagit des personnes visées à l’article 31bis, § 1er, het gaat om de personen bedoeld in artikel 31bis, § 1,
alinéa 1er. Il s’agit donc de toute personne qui pénètre eerste lid. Het gaat dus om alle personen die de bouw-
sur le chantier et qui y exécutera certaines tâches. plaats betreden en daar bepaalde opdrachten zullen
Cette précision est nécessaire pour éviter qu’un visiteur uitvoeren. Deze precisering is noodzakelijk om te ver-
occasionnel ou que le maître d’ouvrage (qui ne serait mijden dat een toevallige bezoeker of de opdrachtgever
pas entrepreneur pour son chantier) doive enregistrer (die geen aannemer voor zijn bouwplaats zou zijn) zijn
sa présence. aanwezigheid zou moeten registreren.
CHAMBRE 5e SESSION DE LA 53e LÉGISLATURE 2013 2014 KAMER 5e ZITTING VAN DE 53e ZITTINGSPERIODE
DOC 53 3053/001 19
L’employeur est responsable de la remise de badges De werkgever is verantwoordelijk voor de aflevering
ou d’autres moyens d’enregistrement à ses travailleurs. van de badges of andere registratiemiddelen aan zijn
Ceux-ci doivent être compatibles avec le système werknemers. Deze dienen compatibel te zijn met het op
d’enregistrement utilisé sur le chantier. de bouwplaats gebruikte registratiesysteem.
Lorsqu’il est fait appel à des indépendants, les per- Wanneer een beroep gedaan wordt op zelfstandigen
```

### chamber-doc-53-3053-001 p-6c74bc426594fc00257ceb62 (context by lk-d54ceb7c-5f6b-4b12-9629-74e0d28bd446)

```text
sonnes qui sollicitent ces indépendants doivent leur four- moeten de personen die op deze zelfstandigen een
nir des moyens d’enregistrement compatibles. Il s’agit, beroep doen hen compatibele registratiemiddelen be-
selon le cas, du maître d’œuvre chargé de l’exécution, zorgen. Het gaat hier, al naargelang het geval, om de
de l’entrepreneur ou du sous-traitant, qui a conclu un bouwdirectie belast met de uitvoering, de aannemer
contrat avec cet indépendant. of de onderaannemer die met deze zelfstandige een
overeenkomst heeft gesloten.
Lorsque d ’autres personnes que les personnes Wanneer ook andere personen dan de voormelde
mentionnées ci-dessus sont obligées d’enregistrer leur verplicht worden om hun aanwezigheid te registreren,
présence, la personne qui doit leur fournir le moyen zal de persoon die hen de registratiemiddelen moet
d’enregistrement sera désignée par arrêté royal délibéré bezorgen worden aangeduid bij in Ministerraad overlegd
en Conseil des ministres. Un même arrêté fixera les koninklijk besluit. Bij eenzelfde besluit worden de regels
règles de compatibilité avec le système. inzake de compatibiliteit met het systeem vastgesteld.
```

### chamber-doc-53-3053-001 p-b0ac68090f3b284f9b34369f (context by lk-d54ceb7c-5f6b-4b12-9629-74e0d28bd446)

```text
Art. 5 Art. 5
À l’article 23 de la même loi, le 3° , modifié par la loi du In artikel 23 van dezelfde wet wordt de 3°, gewijzigd bij de
9 mars 2005, est abrogé. wet van 9 maart 2005, opgeheven.
```

### chamber-doc-53-3053-001 p-4ce6756b24d736306380c57d (cited by lk-d54ceb7c-5f6b-4b12-9629-74e0d28bd446)

```text
Art. 6 Art. 6
À l’article 31bis de la même loi, inséré par la loi du 27 dé- In artikel 31bis van dezelfde wet, ingevoegd bij de wet
cembre 2012, les modifications suivantes sont apportées: van 27 december 2012, worden de volgende wijzigingen
aangebracht:
1° Le paragraphe 1er est complété par les 5° à 8°, rédigés 1° paragraaf 1 wordt aangevuld met de bepalingen onder
comme suit: 5° tot 8°, luidende:
“5° le maître d’oeuvre chargé de la conception, tel que “5° de bouwdirectie belast met het ontwerp, zoals gedefi-
défini à l’article 3, § 1er, 8°; nieerd in artikel 3, § 1, 8°;
6°le maître d’oeuvre chargé du contrôle de l’exécution, tel 6° de bouwdirectie belast met de controle op de uitvoering,
que défini à l’article 3, § 1er, 10°; zoals gedefinieerd in artikel 3, § 1, 10°;
7° le coordinateur en matière de sécurité et de santé 7° de coördinator inzake veiligheid en gezondheid tijdens
pendant l’élaboration du projet de l’ouvrage, tel que défini à de uitwerkingsfase van het ontwerp van het bouwwerk, zoals
l’article 3, § 1er, 12°; gedefinieerd in artikel 3, § 1, 12°;
8° le coordinateur en matière de sécurité et de santé 8° de coördinator inzake veiligheid en gezondheid tijdens
pendant la réalisation de l’ouvrage, tel que défini à l’article de verwezenlijking van het bouwwerk, zoals gedefinieerd in
3, § 1er, 13°.” artikel 3, § 1, 13°.”
2° le paragraphe 1er est complété par un alinéa rédigé 2° paragraaf 1 wordt aangevuld met het volgende lid:
comme suit:
“L’entrepreneur qui doit faire la déclaration en application “De aannemer die de aangifte moet doen in toepassing van
de l’article 30bis de la loi du 27 juin 1969 révisant l’arrêté-loi artikel 30bis van de wet van 27 juni 1969 tot herziening van de
```

### chamber-doc-53-3053-001 p-a21a5aa6d3bb5a8e82b79695 (context by lk-d54ceb7c-5f6b-4b12-9629-74e0d28bd446)

```text
du 28 décembre 1944 concernant la sécurité sociale des besluitwet van 28 december 1944 betreffende de maatschap-
travailleurs est, pour l’application de cette section, assimilé pelijke zekerheid der arbeiders, wordt voor de toepassing van
au maître d’oeuvre chargé de l’exécution.” deze afdeling gelijkgesteld met de bouwdirectie belast met
de uitvoering.”
3° le paragraphe 2 est remplacé par ce qui suit: 3° paragraaf 2 wordt vervangen als volgt:
“§ 2. La présente section s’applique aux chantiers tem- “§ 2. Deze afdeling is van toepassing op de tijdelijke of mo-
poraires ou mobiles où sont effectués des travaux, dont le biele bouwplaatsen waar werken worden uitgevoerd waarvan
montant total hors TVA est égal ou supérieur à 800 000 euro. het totale bedrag exclusief btw gelijk is aan of hoger is dan
800 000 euro.
Pour l’application de la présente section on entend par Voor de toepassing van deze afdeling wordt onder tijdelijke
chantier temporaire ou mobile: chaque endroit où sont exé- of mobiele bouwplaats verstaan: elke plaats waar de werken
cutés les travaux visés à l’article 30bis, § 1er, 1° a) de la loi bedoeld in artikel 30bis, § 1, 1°,a) van de wet van 27 juni 1969
du 27 juin 1969 révisant l’arrêté-loi du 28 décembre 1944 tot herziening van de besluitwet van 28 december 1944 betref-
concernant la sécurité sociale des travailleurs. fende de maatschappelijke zekerheid der arbeiders worden
uitgevoerd.
Le Roi peut modifier le montant visé à l’alinéa 1er.” De Koning kan het bedrag bedoeld in het eerste lid
wijzigen.”
```

### chamber-doc-53-3053-001 p-74b1a0bb6453507ee46e21af (context by lk-d54ceb7c-5f6b-4b12-9629-74e0d28bd446)

```text
Art. 31bis. § 1er. La présente section s’applique:
1° aux employeurs visés à l’article 2, §1er, et aux
personnes y assimilées qui en qualité d’entrepreneur
ou de sous-traitant exercent des activités pendant
la phase d’exécution de la réalisation de l’ouvrage;
2° aux travailleurs et aux personnes y assimilées
visés à l’article 2, §1er, alinéa 2, qui exécutent des
activités pour les employeurs visés au 1°;
3° aux indépendants qui en qualité d’entrepreneur
ou de sous-traitant exercent des activités pendant
la phase d’exécution de la réalisation de l’ouvrage;
4° au maître d’œuvre chargé de la conception, tel
que défi ni à l’artile 3, §1er, 8°;
5° au maître d’œuvre chargé de l’exécution, tel
que défi ni à l’article 3, §1er, 9°;
6° au maître d ’œuvre chargé du contrôle de
l’exécution, tel que défi ni à l’article 3, §1er, 10°;
7° au coordinateur en matière de sécurité et de
santé pendant l’élaboration du projet de l’ouvrage,
tel que défi ni à l’ article 3, §1er, 12°;
```

### chamber-doc-53-3053-001 p-dd414e7358d5291013d8823e (cited by lk-d54ceb7c-5f6b-4b12-9629-74e0d28bd446)

```text
8° au coordinateur en matière de sécurité et de
santé pendant la réalisation de l’ouvrage, tel que
défi ni à l’article 3, §1er, 13°.
L’entrepreneur qui doit faire la déclaration en ap-
plication de l’article 30bis de la loi du 27 juin 1969
révisant l’arrêté-loi du 28 décembre 1944 concer-
nant la sécurité sociale des travailleurs est, pour
CHAMBRE 5e SESSION DE LA 53e LÉGISLATURE 2013 2014 KAMER 5e ZITTING VAN DE 53e ZITTINGSPERIODE
DOC 53 3053/001 65
De Koning kan, bij het bepalen van de in het eerste De Koning kan, bij het bepalen van de in het eerste
lid bedoelde voorwaarden, gevallen, verplichtingen lid bedoelde voorwaarden, gevallen, verplichtingen
en nadere regelen, een onderscheid maken tussen en nadere regelen, een onderscheid maken tussen
de bouwwerken op grond van hun omvang, hun de bouwwerken op grond van hun omvang, hun
complexiteit of hun risicograad, met het oog op het complexiteit of hun risicograad, met het oog op het
bereiken van een gelijkwaardig beschermingsniveau bereiken van een gelijkwaardig beschermingsniveau
van de werknemers. van de werknemers.
… (artt. 24-31) … (artt. 24-31)
Afdeling 4
Aanwezigheidsregistratiesysteem
```

### chamber-doc-53-3053-001 p-bd693eda83b8bd079daee02b (context by lk-d54ceb7c-5f6b-4b12-9629-74e0d28bd446)

```text
Art. 31bis. § 1. Deze afdeling is van toepassing op:
1° de werkgevers bedoeld in artikel 2, §1, en
de daarmee gelijkgestelde personen die in de
hoedanigheid van aannemer of onderaannemer
activiteiten verrichten tijdens de uitvoering van de
verwezenlijking van het bouwwerk;
2° de werknemers en de daarmee gelijkgestelde
personen bedoeld in artikel 2, §1, tweede lid,
die opdrachten uitvoeren voor de in 1° bedoelde
werkgevers;
3° de zelfstandigen die in de hoedanigheid van
aannemer of onderaannemer activiteiten verrichten
tijdens de uitvoering van de verwezenlijking van het
bouwwerk;
4° de bouwdirectie belast met het ontwerp, zoals
gedefi nieerd in artikel 3, §1, 8°;
5° de bouwdirectie belast met de uitvoering, zoals
gedefi nieerd in artikel 3, §1, 9°;
6° de bouwdirectie belast met de controle op de
uitvoering, zoals gedefi nieerd in artikel 3, §1, 10°;
```

### chamber-doc-53-3053-001 p-88851c2730ef9df7fcbf843a (cited by lk-d54ceb7c-5f6b-4b12-9629-74e0d28bd446)

```text
7° de coördinator inzake veiligheid en gezondheid
tijdens de uitwerkingsfase van het ontwerp van het
bouwwerk, zoals gedefi nieerd in artikel 3, §1, 12°;
8° de coördinator inzake veiligheid en gezondheid
tijdens de verwezenlijking van het bouwwerk, zoals
gedefi nieerd in artikel 3, §1, 13°.
De aannemer die de aangifte moet doen in
toepassing van artikel 30bis van de wet van 27
juni 1969 tot herziening van de besluitwet van 28
december 1944 betreffende de maatschappelijke
CHAMBRE 5e SESSION DE LA 53e LÉGISLATURE 2013 2014 KAMER 5e ZITTING VAN DE 53e ZITTINGSPERIODE
66 DOC 53 3053/001
l’application de cette section, assimilé au maître
d’oeuvre chargé de l’exécution.
```

### welfare-act-1996 p-339778fe3192c901481f11f3 (context by lk-d54ceb7c-5f6b-4b12-9629-74e0d28bd446)

```text
Art. 31. De werkgever is er toe gehouden alle maatregelen vastgesteld ter uitvoering van de artikelen 23,5° en 24 na te leven en te doen naleven door zijn werknemers.
Afdeling 4. [1 - Aanwezigheidsregistratiesysteem]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 6, 026; Inwerkingtreding : 01-01-2014
```

### circular-2024-c-88 p-6e3d77bd0e34d342f6fbe6e4 (context by lk-79bdd972-b103-424d-9f7f-8ff6df0160b6)

```text
Hoofdelijke aansprakelijkheid en inhoudingsplicht voor de fiscale en niet-fiscale schulden van een aannemer of onderaannemer
De maatregel van de hoofdelijke aansprakelijkheid en de inhoudingsplicht van de opdrachtgever of de aannemer die een beroep doet op een aannemer of een onderaannemer die fiscale schulden heeft, zoals deze tot op heden van toepassing is inzake de IB, de voorheffingen en de met de IB gelijkgestelde belastingen, wordt overgenomen in het WMGI en wordt uitgebreid naar alle fiscale en niet-fiscale schuldvorderingen (101).
(101) Art. 53 tot 59, WMGI.
Nu initieel geen enkele wijziging werd aangebracht voor wat betreft de bedoelde sectoren (bouwsector, vleessector en bewaking- en/of toezichtsector), wordt het toepassingsgebied van dit mechanisme voortaan – zoals reeds het geval is in sociale zaken – uitgebreid naar de levering van stortklaar beton, terwijl voor de “groene” sectoren (landbouw, tuinbouw en bosbouw) bepaalde activiteiten zijn uitgesloten (102).
(102) Art. 53, eerste lid, 1°, a), WMGI (zoals gewijzigd door de wet van 20.12.2021 tot invoering van diverse bepalingen inzake de invordering en tot aanpassing van bepalingen ten gevolge van de invoering van het wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen, BS van 28.12.2021).
Voor welke schulden?
De in aanmerking te nemen fiscale en niet-fiscale schulden voor de hoofdelijke aansprakelijkheid en de inhoudingsplicht zijn aldus voortaan (103):
- de sommen die verschuldigd zijn uit hoofde van fiscale en niet-fiscale schuldvorderingen, ongeacht hun aard (IB, voorheffingen, met de IB gelijkgestelde belastingen, btw, diverse taksen, rolrecht, minimumbelasting voor MNO-groepen en omvangrijke binnenlandse groepen, niet-fiscale schuldvorderingen), met inbegrip van de niet-betaalde bedragen in het kader van de hoofdelijke aansprakelijkheid;
- de fiscale schulden van buitenlandse oorsprong, waarvoor invorderingsbijstand is gevraagd.
(103) Zoals voorheen worden de schulden waarvoor een correct nageleefd afbetalingsplan bestaat en schulden in de opschorting tijdens de periode van opschorting in het kader van de procedure tot gerechtelijke reorganisatie niet in aanmerking genomen.
Hoofdelijke aansprakelijkheid van de opdrachtgever of de aannemer
Er wordt aan herinnerd dat deze maatregel de opdrachtgever – met uitzondering van de natuurlijke persoon die louter voor privédoeleinden werken laat uitvoeren – of de aannemer die voor de bedoelde werken een beroep doet op een aannemer of op een onderaannemer die fiscale en/of niet-fiscale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, hoofdelijk aansprakelijk stelt voor de betaling van de schulden van zijn medecontractant.
De hoofdelijke aansprakelijkheid wordt beperkt tot 35 % van de totale prijs van de werken toevertrouwd aan de aannemer of onderaannemer, exclusief btw.
De hoofdelijke aansprakelijkheid:
- geldt eveneens voor de fiscale en niet-fiscale schulden van de vennoten van een vennootschap zonder rechtspersoonlijkheid die optreedt als aannemer of onderaannemer;
- is eveneens van toepassing op de fiscale en niet-fiscale schulden van de aannemer of de onderaannemer die ontstaan in de loop van de uitvoering van de overeenkomst;
- vervalt wanneer de hoofdelijke aansprakelijkheid reeds is toegepast inzake sociale zekerheid (104) in hoofde van dezelfde opdrachtgever of aannemer.
(104) Art. 30bis, § 3, en 30ter, § 2, wet van 27.06.1969 tot herziening van de besluitwet van 28.12.1944 betreffende de maatschappelijke zekerheid der arbeiders.
Inhoudingsplicht
De opdrachtgever of de aannemer is bovendien verplicht, bij elke betaling van een deel of het geheel van de prijs van de werken aan een aannemer of onderaannemer die, op het ogenblik van de betaling, fiscale en/of niet-fiscale schulden heeft, 15 % van het door hem verschuldigde bedrag, exclusief de btw, in te houden en door te storten.
```

### circular-2024-c-88 p-08230f7577f315106dd1df5a (cited by lk-79bdd972-b103-424d-9f7f-8ff6df0160b6)

```text
De inhoudingen en stortingen worden, in voorkomend geval, beperkt tot het bedrag van de schulden van de aannemer of de onderaannemer op het ogenblik van de betaling:
a) indien de factuur kleiner is dan 7.143,00 EUR (exclusief btw) is de inhouding en storting van 15 % automatisch van toepassing;
b) indien het bedrag van de te betalen factuur hoger is dan of gelijk is aan 7.143,00 EUR (exclusief btw), moet de opdrachtgever of de aannemer zijn medecontractant uitnodigen om hem een attest voor te leggen – afgeleverd door de bevoegde ontvanger en geldig gedurende 20 dagen volgend op de aflevering ervan – dat het bedrag van zijn schuld weergeeft:
- indien de schuld op het attest hoger is dan de in principe te verrichten inhouding van 15 %, of indien het door de opdrachtgever of de aannemer vereiste attest niet binnen de maand na de aanvraag door de medecontractant wordt voorgelegd, moeten de inhouding en de storting van 15 % van het verschuldigde bedrag worden uitgevoerd;
- indien de schuld op het attest lager is dan de in principe te verrichten inhouding van 15 %, worden de inhouding en de storting beperkt tot het bedrag van de schuld.
De betaling van het ingehouden bedrag moet gelijktijdig gebeuren met de betaling aan de aannemer, uitsluitend per overschrijving of storting op de rekening van de Dienst “inhoudingsplicht FOD Financiën” van het Inningscentrum van de AAII (momenteel: rekening IBAN BE33 6792 0023 2046, BIC: PCHQBEBB). Terzelfder tijd moet een kopie van de factuur worden verzonden aan deze dienst (105).
(105) Zie https://financien.belgium.be/nl/ondernemingen/inhoudingsplicht_voor_fod_financien.
Voor de toepassing van deze regels wordt door de FOD Financiën een gegevensbank ter beschikking gesteld van het publiek (106) die de opdrachtgever of de aannemer toelaat na te gaan of hij wel of niet de verplichting heeft om inhoudingen te doen omwille van het bestaan van fiscale en/of niet-fiscale schulden in hoofde van de aannemer of onderaannemer.
(106) Zie https://www.checkinhoudingsplicht.be.
Wanneer de inhouding en storting correct zijn gebeurd bij elke betaling, wordt de hoofdelijke aansprakelijkheid niet toegepast.
Getrapte en subsidiaire hoofdelijke aansprakelijkheid
Tot slot is subsidiair eveneens een getrapte hoofdelijke aansprakelijkheid van toepassing (107).
(107) Art. 54, § 8, WMGI.
Wanneer een aannemer een beroep doet op een nalatige onderaannemer (die heeft nagelaten de vereiste inhoudingen en stortingen te doen bij de betaling van de facturen van zijn eigen onderaannemer en dus hoofdelijk aansprakelijk is ten belope van 35 % van de prijs van de werken), is deze aannemer hoofdelijk aansprakelijk voor de betaling van dit bedrag van de hoofdelijke aansprakelijkheid van 35 % die wordt gevorderd van zijn onderaannemer.
Indien diezelfde aannemer op zijn beurt in gebreke blijft dit bedrag van de hoofdelijke aansprakelijkheid te betalen binnen de 30 dagen vanaf de betekening van een dwangbevel, wordt de hoofdelijke aansprakelijkheid voor de betaling van dit bedrag vervolgens, in chronologische volgorde, toegepast ten opzichte van de andere in een voorafgaand stadium tussenkomende aannemers en in de laatste plaats ten opzichte van de opdrachtgever.
```

### circular-2024-c-88 p-1c1b58c2518d701fad28b1dc (context by lk-79bdd972-b103-424d-9f7f-8ff6df0160b6)

```text
Hoofdelijke aansprakelijkheid van de groepsentiteiten voor de minimumbelasting (binnenlandse bijheffing en UTPR-bijheffing)
De berekening van de verschuldigde binnenlandse bijheffing en de UTPR-bijheffing (108) wordt uitgevoerd op het niveau van een bepaalde jurisdictie voor de MNO-groep of de omvangrijke binnenlandse groep. De belasting wordt echter in eerste instantie geheven bij één specifieke groepsentiteit in België die deel uitmaakt van deze groep.
(108) De UTPR-bijheffing betreft enkel de MNO-groepen en niet de omvangrijke binnenlandse groepen.
Indien meerdere in België gevestigde groepsentiteiten behoren tot een MNO-groep of een omvangrijke binnenlandse groep, wordt de binnenlandse bijheffing of de UTPR-bijheffing geheven (109):
- in principe, bij de groepsentiteit met het grootste netto kwalificerend inkomen in België;
- in afwijking hiervan, bij een andere in België gevestigde groepsentiteit hiertoe aangeduid door de MNO-groep of de omvangrijke binnenlandse groep.
(109) Art. 28, § 3 en 35, § 2 van de wet van 19.12.2023 houdende de invoering van een minimumbelasting voor multinationale ondernemingen en omvangrijke binnenlandse groepen, BS van 28.12.2023.
Om de rechten van de Schatkist te garanderen zijn de andere in België gevestigde groepsentiteiten echter hoofdelijk aansprakelijk voor de betaling van de sommen die uit hoofde van deze twee bijheffingen worden geheven bij de groepsentiteit die de hoogste in aanmerking komende nettowinst in België heeft of die aangeduid werd voor de heffing van belasting (110).
(110) Art. 59/1, WMGI (de wet van 19.12.2023 houdende de invoering van een minimumbelasting voor multinationale ondernemingen en omvangrijke binnenlandse groepen, BS van 28.12.2023).
Deze hoofdelijke aansprakelijkheid heeft zowel betrekking op het bedrag van de binnenlandse bijheffing of de UTPR-bijheffing, als op elk daarmee samenhangend bedrag, zoals een vermeerdering door ontoereikende voorafbetalingen of nalatigheidsinteresten.
```

### royal-decree-2019-12-20 p-2ad200e11330f1427e0894f3 (context by lk-79bdd972-b103-424d-9f7f-8ff6df0160b6)

```text
Artikel 3/19
Wanneer de rechten van de Schatkist in gevaar zijn, kan worden beslist door de bevoegde ambtenaar van de administratie van de FOD Financiën belast met de inning en de invordering van fiscale en niet-fiscale schuldvorderingen dat de bedragen ingeschreven op de Provisierekening btw van een belastingplichtige er niet langer ingeschreven worden voor het bedrag van de fiscale en niet-fiscale schulden waarvoor deze belastingplichtige hoofdschuldenaar of medeschuldenaar is, met het oog op het toewijzen van deze bedragen tot de betaling van deze schulden.
HOOFDSTUK 3. - Hoofdelijke aansprakelijkheid voor de fiscale en niet-fiscale schulden van een aannemer of onderaannemer
```

### royal-decree-2019-12-20 p-acdb6aca85fc273087f0f1d7 (cited by lk-79bdd972-b103-424d-9f7f-8ff6df0160b6)

```text
Artikel 4
Het krachtens artikel 55 van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen ingehouden bedrag moet worden gestort bij de ontvanger van de dienst van de administratie van de Federale Overheidsdienst Financiën belast met de inning en de invordering van fiscale en niet-fiscale schuldvorderingen, belast met de inning van de bedragen verschuldigd met toepassing van de artikelen 53 tot 59 van hetzelfde Wetboek.
De betaling van het ingehouden bedrag moet worden verricht op hetzelfde tijdstip als de betaling aan de aannemer en uitsluitend door storting of overschrijving op de financiële rekening van de ontvanger bedoeld in het eerste lid.
Op het stortings- of overschrijvingsbewijs moeten achtereenvolgens het ondernemings-nummer, het bedrag en de datum van de factuur waarop de betaling van de inhouding betrekking heeft, en de naam van de in tweede lid bedoelde aannemer worden vermeld.
Gelijktijdig met de vermelde storting of overschrijving, zendt degene die de storting moet verrichten, aan de ontvanger bedoeld in het eerste lid een afschrift van de facturen waarop de betaling betrekking heeft.
```

### royal-decree-2019-12-20 p-dbdfa269947dca0a504f4077 (context by lk-79bdd972-b103-424d-9f7f-8ff6df0160b6)

```text
Artikel 5
Het attest bedoeld in artikel 55, § 5, tweede lid van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen is geldig gedurende twintig dagen volgend op de uitreiking ervan door de bevoegde ontvanger.
```

### royal-decree-2019-12-20 p-527b6e3115979ecdcfa1eef4 (context by lk-79bdd972-b103-424d-9f7f-8ff6df0160b6)

```text
Artikel 21
Afdeling 1 van hoofdstuk II van het ministerieel besluit van 17 juli 1970 tot uitvoering van het Wetboek van de met de Inkomstenbelastingen gelijkgestelde belastingen wordt opgeheven.
HOOFDSTUK 8. - Slotbepalingen
```

### royal-decree-2019-12-20 p-f7c3a3bb004328cfc277118c (cited by lk-79bdd972-b103-424d-9f7f-8ff6df0160b6)

```text
Artikel 22
Dit besluit treedt in werking op 1 januari 2020.
```

### royal-decree-2019-12-20 p-44a91f0fc1ef827b9c0f6dc6 (context by lk-79bdd972-b103-424d-9f7f-8ff6df0160b6)

```text
Artikel 23
De minister bevoegd voor Financiën is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 20 december 2019.
FILIP
Van Koningswege :
De Vice-Eerste Minister en Minister van Financiën,
A. DE CROO
```

### collective-agreements-act-1968 p-0515610c7e946541a576bd85 (context by lk-2599975c-3933-4f88-8b47-508b49509d9b)

```text
Art. 17. Organisaties en werkgevers die de overeenkomst niet hebben aangegaan, kunnen steeds tot de overeenkomst toetreden met instemming van alle partijen die ze hebben aangegaan, tenzij de overeenkomst er anders over beschikt.
Toetreding geschiedt, op straffe van nietigheid, schriftelijk.
```

### collective-agreements-act-1968 p-a3ad05756a53178d34f9bc2b (cited by lk-2599975c-3933-4f88-8b47-508b49509d9b)

```text
Art. 18.[1 § 1. De overeenkomst, de toetreding van een organisatie of een werkgever tot de overeenkomst en de opzegging van een overeenkomst voor onbepaalde tijd of van een overeenkomst voor bepaalde tijd met verlengingsbeding, worden neergelegd bij de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.
De neerlegging van een overeenkomst, toetreding of opzegging, op papier opgemaakt en ondertekend met de handgeschreven handtekening, moet gebeuren bij de Griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen, via post of aanbieding ter Griffie.
De neerlegging van een overeenkomst, toetreding of opzegging die werd ondertekend met de elektronische handtekening, zoals bepaald in artikel 2, § 1, tweede lid, punt 6, moet gebeuren op elektronische wijze op de door de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg op haar website gepreciseerde manier.
§ 2. De neerlegging wordt geweigerd, wanneer de overeenkomst niet voldoet aan het bepaalde in de artikelen 13, 14 en 16.
§ 3. De Koning regelt alle nadere modaliteiten van de neerlegging.]1
----------
(1)<KB 37 2020-06-24/10, art. 2, 030; Inwerkingtreding : 01-03-2020>
AFDELING III. _ BINDING.
```

### collective-agreements-act-1968 p-384076158ee5caffb9ca3388 (context by lk-2599975c-3933-4f88-8b47-508b49509d9b)

```text
Art. 19. De overeenkomst is bindend voor :
1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;
2. de organisaties en werkgevers die tot de overeenkomst toetreden en de werkgevers die lid van die organisaties zijn, vanaf de toetreding;
3. de werkgevers die lid worden van een gebonden organisatie, vanaf de datum van hun lidmaatschap;
4. alle werknemers van een gebonden werkgever.
```

### collective-agreements-act-1968 p-8462a02d0ef836167a2befdd (context by lk-2599975c-3933-4f88-8b47-508b49509d9b)

```text
Artikel 1. In deze wet wordt verstaan onder :
1. de overeenkomst : de collectieve arbeidsovereenkomst;
2. de Minister : de Minister tot wiens bevoegdheid de arbeid behoort;
3. paritair orgaan : de Nationale Arbeidsraad, de paritaire comités en de paritaire subcomités;
4. organisatie : de in artikel 3 bedoelde representatieve werknemers- en werkgeversorganisaties.
```

### collective-agreements-act-1968 p-dd2d9e3842ad989d3b7346ad (cited by lk-2599975c-3933-4f88-8b47-508b49509d9b)

```text
Art. 2.§ 1. Deze wet is van toepassing op de werknemers en op de werkgevers alsook op de organisaties.
Voor de toepassing van deze wet worden gelijkgesteld met :
1. werknemers : de personen die anders dan krachtens een arbeidsovereenkomst arbeid verrichten onder het gezag van een ander persoon [3 , behoudens de personen in de zin van hoofdstuk 1 en 2 van titel 2 van de wet van 18 juli 2018 betreffende de economische relance en de versterking van de sociale cohesie, voor zover is voldaan aan de voorwaarden van artikel 26 van voormelde wet of de personen die prestaties leveren tot het verkrijgen van de vergoeding overeenkomstig artikel 90, eerste lid, 1° bis, van het Wetboek van de inkomstenbelastingen 1992]3 [7 ...]7;
2. werkgevers : de personen die de onder 1 bedoelde personen te werk stellen;
3. een arbeidsovereenkomst : de arbeidsverhoudingen tussen de met werknemers en werkgevers gelijkgestelde personen;
4. een bedrijfstak : de groepen van met werkgever gelijkgestelde personen, die buiten het bedrijfsleven een gelijke of verwante activiteit uitoefenen;
5. een onderneming : de inrichtingen van de met werkgevers gelijkgestelde personen;
[4 6. de handtekening : [8 de gekwalificeerde elektronische handtekening]8, in de zin van artikel 3, § 12, van de Verordening (EU) nr. 910/2014 van het Europees Parlement en de Raad van 23 juli 2014 betreffende elektronische identificatie en vertrouwensdiensten voor elektronische transacties in de interne markt en tot intrekking van Richtlijn 1999/93/EG.]4
§ 2. De nietigheid van de arbeidsovereenkomst kan niet worden ingeroepen ten aanzien van de toepassing van deze wet, wanneer arbeid wordt verricht :
1. ingevolge een arbeidsovereenkomst nietig wegens inbreuk op de bepalingen die de regelen van de arbeidsverhoudingen tot voorwerp hebben;
2. in speelzalen;
[6 3° door een werknemer die zich prostitueert.]6
§ 3. Deze wet is niet van toepassing op :
1. [9 degenen die in dienst zijn van de Staat, de Gemeenschappen, de Gewesten, de Gemeenschapscommissies, de provincies, de gemeenten, de daaronder ressorterende openbare instellingen en de instellingen van openbaar nut met uitzondering van de hieronder opgesomde rechtspersonen:
a) Federale Participatie- en Investeringsmaatschappij, Autoriteit voor Financiële Diensten en Markten, Delcredere en Nationale Bank van België;
b) N.V. Nationale Loterij;
c) Vlaamse Instelling voor Technologisch Onderzoek en de maatschappijen voor sociale huisvesting erkend overeenkomstig de huisvestingscodes van de Gewesten;
d) naamloze vennootschappen van publiek recht "Brussels South Charleroi Airport-Security" en "Liège-Airport-Security";
e) "Société Wallonne des Aéroports", "B.E.FIN", "Société wallonne de Financement complémentaire des Infrastructures", "Société publique d'aide à la qualité de l'environnement", "Société Publique de Gestion de l'Eau", "NewCO", New Samusocial et finance&invest.brussels.]9
De Koning kan evenwel, bij gemotiveerd en in Ministerraad overlegd besluit, de toepassing van deze wet geheel of gedeeltelijk uitbreiden tot die personen of bepaalde categorieën ervan;
```

### collective-agreements-act-1968 p-eeac7a0af724ca73ebcc1af7 (cited by lk-2599975c-3933-4f88-8b47-508b49509d9b)

```text
(De in het tweede lid bedoelde bevoegdheden van de Koning verstrijken de dag waarop de regeling, ingevoerd bij de wet van 19 december 1974 tot regeling van de betrekkingen tussen de overheid en de vakbonden van haar personeel toepasselijk wordt verklaard op de betrokken personen, die in dienst zijn van de Staat, de provincies, de gemeenten, de openbare instellingen en de instellingen van openbaar nut.) <KB 1984-09-28/30, art. 94, 002>
[2 1/1. degenen die in dienst zijn van buitenlandse openbare overheden, met uitzondering van de diplomatieke zendingen, de missies bij internationale organisaties die hun zetel hebben in België, de consulaire posten en de buitenlandse diplomatieke of consulaire ambtenaren, wat betreft hun personeel dat niet geniet van een geprivilegieerd statuut krachtens de Verdragen van Wenen van 18 april 1961 inzake diplomatiek verkeer en van 24 april 1963 inzake consulair verkeer of ieder ander toepasselijk internationaal instrument.]2
2. (Degenen die tewerkgesteld zijn in centra voor beroepsopleiding met toepassing van de wetgeving betreffende de arbeidsbemiddeling of beroepsopleiding van werkzoekenden;) <W 1989-12-22/31, art. 235, 003; Inwerkingtreding : 01-08-1990> <Volgens het art. 238, " De Koning bepaalt de datum van inwerkingtreding van dit hoofdstuk. " cfr. CN : 1990-03-26/32>
3. (de door het Rijk gesubsidieerde personeelsleden die in dienst zijn van de gesubsidieerde inrichtingen van het vrij onderwijs.) <W 11-7-1973, art. 18>
(4. werknemers aangeworven in het kader van een PWA-arbeidsovereenkomst.)
[7 5° de personen die worden tewerkgesteld in toepassing van artikel 17, § 1, eerste lid, 1° en 3° tot 7°, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en met naleving van alle voorwaarden bepaald in artikel 17 van voormeld koninklijk besluit van 28 november 1969, in zoverre het overeenkomsten betreft die het recht op opleiding regelen of loontoeslagen voorzien voor avond-, nacht- en zondagsarbeid.]7 <W 1999-04-07/32, art. 24, 012; Inwerkingtreding : 01-01-2000>
----------
(1)<W 2012-03-29/01, art. 54, 025; Inwerkingtreding : 09-04-2012>
(2)<W 2018-01-15/02, art. 2, 028; Inwerkingtreding : 15-02-2018>
(3)<W 2018-07-18/03, art. 32, 029; Inwerkingtreding : 20-02-2018>
(4)<KB 37 2020-06-24/10, art. 1, 030; Inwerkingtreding : 01-03-2020>
(5)<W 2020-12-24/08, art. 48, 031; Inwerkingtreding : 01-01-2021>
(6)<W 2022-02-21/06, art. 4, 032; Inwerkingtreding : 31-03-2022>
(7)<W 2022-03-17/11, art. 8, 033; Inwerkingtreding : 01-01-2022>
(8)<W 2022-12-26/27, art. 2, 034; Inwerkingtreding : 06-02-2023>
(9)<W 2022-12-26/27, art. 3, 034; Inwerkingtreding : 06-02-2023>
```

### collective-agreements-act-1968 p-773bce9afb1625f27c693bdb (context by lk-2599975c-3933-4f88-8b47-508b49509d9b)

```text
Art. 3.Voor de toepassing van deze wet worden als representatieve werknemers- en werkgeversorganisaties aangemerkt :
1. de interprofessionele organisaties van werknemers en van werkgevers, die voor het gehele land zijn opgericht en die in de Centrale Raad voor het bedrijfsleven en in de Nationale Arbeidsraad vertegenwoordigd zijn; [1 ...]1;
2. de vakorganisaties die aangesloten zijn bij of deel uitmaken van een onder 1 genoemde interprofessionele organisatie;
3. de vakorganisaties van werkgevers die de Koning, op advies van de Nationale Arbeidsraad, als representatief in een bepaalde bedrijfstak erkent.
[2 Worden bovendien als representatieve werkgeversorganisaties aangemerkt de overeenkomstig de wet van 24 april 2014 betreffende de organisatie van de vertegenwoordiging van de zelfstandigen en de kmo's erkende interprofessionele organisaties en beroepsorganisaties die representatief zijn voor de zelfstandigen, de kleine en middelgrote ondernemingen, het ambachtswezen en de vrije en intellectuele beroepen.]2
----------
(1)<W 2009-12-30/01, art. 93, 022; Inwerkingtreding : 01-01-2010>
(2)<W 2018-01-15/02, art. 3, 028; Inwerkingtreding : 15-02-2018>
```

### dimona-royal-decree-2002 p-3279475c267de8638d7e6b0b (context by lk-73b1e560-7bba-4836-b040-ffed7e2669cb)

```text
Art. 9quinquies.<ingevoegd bij KB 2006-07-01/62, art. 1; Inwerkingtreding : 01-07-2006> Wanneer een [2 werknemer]2 wordt tewerkgesteld voor een langere dagelijkse periode dan deze aangekondigd in de onmiddellijke aangifte van tewerkstelling die in het begin van de dag wordt gedaan, moet de werkgever de gegevens aanpassen betreffende de arbeidstijd, zoals deze worden beoogd bij [2 artikel 5bis, � 2, 2�, en � 3, eerste lid, 1�, artikel 6, 6�, 2� en artikel 7/1, tweede lid]2, uiterlijk binnen de periode van acht uur die op het in, de initi�le aangifte voorziene einduur volgt. Wanneer het initieel aangekondigde einduur tussen 20 en 24 uur valt, heeft de werkgever de tijd tot acht uur van de volgende kalenderdag.
----------
(1)<W 2013-11-11/01, art. 4, 012; Inwerkingtreding : 01-10-2013; zie ook 2013-11-11/01, art. 7>
(2)<W 2016-12-01/13, art. 2,4�, 016; Inwerkingtreding : 16-12-2016>
```

### dimona-royal-decree-2002 p-36cadf589131f2f9fab1d2ae (cited by lk-73b1e560-7bba-4836-b040-ffed7e2669cb)

```text
Art. 9sexies. <ingevoegd bij KB 2006-07-01/62, art. 2; Inwerkingtreding : 01-07-2006> Een DIMONA-aangifte kan tot het einde van de kalenderdag waarop deze betrekking heeft worden geannuleerd.
Als de DIMONA-aangifte sloeg op een periode die twee kalenderdagen of meer bestrijkt, dient deze te worden geannuleerd uiterlijk op het einde van de eerste kalenderdag van de prestatie dat was voorzien.
```

### dimona-royal-decree-2002 p-416033577be867e70ff52c00 (context by lk-73b1e560-7bba-4836-b040-ffed7e2669cb)

```text
Art. 9septies.[1 � 1. Tegen uiterlijk 15 oktober 2007 bezorgt de Rijksdienst voor Sociale Zekerheid aan de Minister van Sociale Zaken, aan de Minister van Werk alsook aan de Nationale Arbeidsraad een evaluatieverslag over dit stelsel van DIMONA voor gelegenheidswerknemers.
Dit evaluatierapport moet betrekking hebben op wat volgt :
- de traceerbaarheid van de corrigerende aangiften en de annuleringen;
- de feedback per werkgever, uitgevoerd door het bestuur van de sociale zekerheid, met name over de annuleringen van de DIMONA;
- een onderzoek door de inspectiediensten van de gevallen waarin de werkgevers hun corrigerende aangifte of de annulering te laat verrichten en de redenen die de werkgevers daarvoor geven.
In dat opzicht moeten duidelijke stromen worden ge�dentificeerd om de anomalie�n en de eventuele technieken voor afspraken tussen werkgevers en werknemers aan het licht te brengen.
� 2. Tegen uiterlijk 1 maart 2009 bezorgt de Rijksdienst voor Sociale Zekerheid aan de Minister van Sociale Zaken, aan de Minister van Werk alsook aan de Nationale Arbeidsraad een evaluatieverslag over het stelsel van DIMONA dat vanaf 1 juli 2007 van kracht is voor de gelegenheidswerknemers in de sector van het hotelbedrijf.
Dit evaluatierapport moet betrekking hebben op de elementen vermeld in � 1, lid 2 en 3.]1
----------
(1)<KB 2007-04-30/42, art. 6, 008; Inwerkingtreding : 01-07-2007>
```

### dimona-royal-decree-2002 p-8efb5544403bf2965410e7ab (context by lk-73b1e560-7bba-4836-b040-ffed7e2669cb)

```text
Art. 9ter.<ingevoegd bij W 2005-07-20/41, art. 100 ; Inwerkingtreding : 01-07-2005> De gegevens inzake arbeidstijd bedoeld in [2 artikel 5bis, � 2, 2�, en � 3, eerste lid, 1�, artikel 6, 6�, 2� en artikel 7/1, tweede lid]2, kunnen worden gewijzigd door de werkgever tot het einde van de kalenderdag waarop ze betrekking hebben wanneer de werknemer zijn prestaties vroeger be�indigt dan voorzien.
De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, de termijn waarbinnen de werkgever zijn aangifte moet wijzigen wanneer de werknemer zijn prestaties verlengt ten opzichte van het einduur dat werd aangegeven bij het begin van de dag.
[1 De gegevens bedoeld in artikel 7, 4�, kunnen worden gewijzigd door de werkgever, tot het einde van de termijn bedoeld in artikel 21, laatste lid van de voormelde wet van 27 juni 1969.]1
----------
(1)<W 2011-07-28/07, art. 5, 010; Inwerkingtreding : 01-01-2012>
(2)<W 2016-12-01/13, art. 2,3�, 016; Inwerkingtreding : 16-12-2016>
```

### dimona-royal-decree-2002 p-23ee406f7dfdf156c4475a1a (cited by lk-73b1e560-7bba-4836-b040-ffed7e2669cb)

```text
Art. 9quater. <ingevoegd b ij W 2005-07-20/41, art. 101 ; Inwerkingtreding : 01-07-2005> De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, binnen welke termijn een DIMONA kan worden geannuleerd.
```

### economic-law-code-2013 p-c2271c5d542349bab606b274 (cited by lk-2108465c-10de-45e1-abc4-a21d1b6161dc, lk-6d26adcd-7273-442d-bf65-888b24636383)

```text
Art. XX.73.[1 [2 ...]2
Het reorganisatieplan kan niet voorzien in:
- een vermindering of kwijtschelding van schuldvorderingen in de opschorting ontstaan uit arbeidsprestaties met uitsluiting van de fiscale of sociale bijdragen of schulden;
- een vermindering van de onderhoudsschulden, noch van de schulden die voor de schuldenaar voortvloeien uit de verplichting tot herstel van de door zijn schuld veroorzaakte schade die verbonden is aan het overlijden of aan de aantasting van de lichamelijke integriteit van een persoon;
- een vermindering of kwijtschelding van strafrechtelijke boeten.]1
----------
(1)<Ingevoegd bij W 2017-08-11/14, art. 3, 058; Inwerkingtreding : 01-05-2018>
(2)<W 2023-06-07/07, art. 103, 122; Inwerkingtreding : 01-09-2023>
```

### economic-law-code-2013 p-3bcae0f8d44af6627a0f9d3e (cited by lk-2108465c-10de-45e1-abc4-a21d1b6161dc, lk-6d26adcd-7273-442d-bf65-888b24636383)

```text
Art. XX.74.
<Opgeheven bij W 2023-06-07/07, art. 104, 122; Inwerkingtreding : 01-09-2023>
Art. XX.74/1. [1 Het plan kan bepalen dat geen schuldvergelijking mogelijk zal zijn tussen de schuldvorderingen in de opschorting en de schulden van de schuldeiser-titularis die zijn ontstaan na de homologatie. Een dergelijk voorstel kan niet gedaan worden met betrekking tot samenhangende vorderingen.
Wanneer de continu�teit van de onderneming een vermindering van de loonmassa vereist, wordt in een sociaal luik van het reorganisatieplan voorzien, voor zover over een dergelijk plan niet eerder was onderhandeld. In voorkomend geval kan het in ontslagen voorzien.
Bij de uitwerking van dit plan worden de vertegenwoordigers van het personeel in de ondernemingsraad, of, indien er geen is, in het comit� voor preventie en bescherming op het werk, of, indien er geen is, de vakbondsafvaardiging of, indien er geen is, een werknemersafvaardiging gehoord.]1
----------
(1)<Ingevoegd bij W 2023-06-07/07, art. 105, 122; Inwerkingtreding : 01-09-2023>
```

### economic-law-code-2013 p-c1230ed42d83cfa2f87e4ff4 (context by lk-2108465c-10de-45e1-abc4-a21d1b6161dc)

```text
Art. XX.75.[1 Het reorganisatieplan kan voorzien in de vrijwillige overdracht van het geheel of een gedeelte van de activa of van de activiteiten.]1
[2 Het plan kan, behalve wat de entiteiten bedoeld in artikel I.1, 1�, tweede lid, c), betreft, in de omzetting van schuldvorderingen in aandelen voorzien.]2
----------
(1)<Ingevoegd bij W 2017-08-11/14, art. 3, 058; Inwerkingtreding : 01-05-2018>
(2)<W 2023-06-07/07, art. 106, 122; Inwerkingtreding : 01-09-2023>
Art. XX.75/1. [1 De voorstellen bevatten voor alle schuldeisers een betalingsvoorstel dat niet minder dan twintig procent van het bedrag van de schuldvordering in hoofdsom mag bedragen. Het percentage wordt bepaald zonder rekening te houden met de in artikel XX.75 bedoelde conversie.
Als het plan in een gedifferentieerde behandeling van de schuldeisers voorziet, mag de behandeling van de openbare schuldeisers die een algemeen voorrecht genieten, niet minder gunstig zijn dan die welke de best behandelde gewone schuldeisers in de opschorting genieten.
Het plan kan voor de in het eerste en tweede lid vermelde schuldeisers of groepen schuldeisers, lagere percentages voorstellen op basis van dwingende en met redenen omklede vereisten die verband houden met de continu�teit van de onderneming en die niet onevenredig zijn.]1
----------
(1)<Ingevoegd bij W 2023-06-07/07, art. 107, 122; Inwerkingtreding : 01-09-2023>
Art. XX.75/2. [1 � 1. Onverminderd de betaling van de interest die hen conventioneel of wettelijk op hun schuldvorderingen verschuldigd is, kan het plan in de opschorting voorzien van de uitoefening van de bestaande rechten van de buitengewone schuldeisers in de opschorting, voor een duur die vierentwintig maanden niet mag overschrijden vanaf het vonnis van homologatie bedoeld in artikel XX.79.
Het plan kan onder dezelfde voorwaarden in een buitengewone verlenging van die opschorting voorzien voor een termijn van maximum twaalf maanden. In dit geval bepaalt het plan dat bij het verstrijken van de eerste termijn die voor de opschorting is bepaald, de schuldenaar aan de rechtbank, nadat zijn schuldeiser is gehoord, het bewijs moet leveren dat de financi�le toestand en verwachte inkomsten van de onderneming na het verstrijken van deze periode de integrale terugbetaling van de betrokken buitengewone schuldeisers in de opschorting redelijkerwijze mogelijk maken, en dat bij ontstentenis van dit bewijs de rechtbank beveelt dat een einde wordt gemaakt aan die opschorting.
Behoudens hun individuele toestemming of een minnelijk akkoord gesloten overeenkomstig artikel XX.38 of XX.65, waarvan een kopie is gevoegd bij het plan op het ogenblik van de neerlegging in het register, mag het plan geen enkele andere maatregel bevatten die de rechten van die schuldeisers aantast.
� 2. De buitengewone schuldeisers in de opschorting worden slechts voor hun effectief gewaarborgd deel van de vordering als buitengewone schuldeisers in de opschorting beschouwd.]1
----------
(1)<Ingevoegd bij W 2023-06-07/07, art. 108, 122; Inwerkingtreding : 01-09-2023>
```

### economic-law-code-2013 p-c826efdb30dd847471766429 (context by lk-2108465c-10de-45e1-abc4-a21d1b6161dc)

```text
Art. XX.76. [1 De uitvoeringstermijn van het plan mag niet langer zijn dan vijf jaar, te rekenen van de homologatie ervan.]1
----------
(1)<Ingevoegd bij W 2017-08-11/14, art. 3, 058; Inwerkingtreding : 01-05-2018>
Afdeling 4. [1 - Neerlegging, goedkeuring en bevestiging van reorganisatieplan" en waarin de artikelen XX.77 tot en met XX.80 zijn opgenomen.]1
----------
(1)<Ingevoegd bij W 2023-06-07/07, art. 109, 122; Inwerkingtreding : 01-09-2023>
```

### economic-law-code-2013 p-5c4dde5aca5a5cf61769dc60 (cited by lk-2108465c-10de-45e1-abc4-a21d1b6161dc)

```text
Art. XX.77.[1 � 1. De schuldenaar, voorlopige bewindvoerder of herstructureringsdeskundige leggen minstens twintig dagen voor de rechtszitting bepaald in het vonnis bedoeld in artikel XX.48 in het register, het reorganisatieplan neer.
De schuldenaar, voorlopige bewindvoerder of herstructureringsdeskundige leggen een lijst van de schuldeisers in de opschorting, in voorkomend geval aangepast met toepassing van de artikelen XX.49 of XX.68, neer met vermelding van de lopende betwistingen van schuldvorderingen of aangepast om rekening te houden met de eventuele verrichte betalingen met toepassing van artikel XX.53, eerste lid.
� 2. De herstructureringsdeskundige kan het plan niet neerleggen zonder de toestemming van de schuldenaar, die zijn toestemming niet op onredelijke wijze mag weigeren. Als de schuldenaar een rechtspersoon is, mag het bestuur niet op onredelijke wijze weigeren in te stemmen met de neerlegging van het plan. De rechtbank kan op verzoek van de herstructureringsdeskundige oordelen dat de schuldenaar of het bestuur op onredelijke wijze geweigerd heeft hiermede in te stemmen en de neerlegging van het plan toelaten.
� 3. De schuldenaar kan het plan slechts neerleggen na controle door de gedelegeerd rechter dat het plan voldoet aan de vormvereisten bepaald in deze titel.
� 4. Zodra het plan in het register is neergelegd, bepaalt de rechtbank, in voorkomend geval, op verslag van de gedelegeerd rechter, de modaliteiten van de op afstand gehouden vergadering.
� 5. Zodra het plan in het register neergelegd is, ontvangen de schuldenaar, de schuldeisers in de opschorting opgenomen op de lijst van de schuldeisers en, in voorkomend geval, de kapitaalhouders die op de lijst voorkomen, door toedoen van de griffier een mededeling die vermeldt:
- dat dit plan onderzocht wordt en dat zij het kunnen raadplegen in het register;
- de plaats, datum en uur waarop de zitting zal plaatsvinden waarop zal overgegaan worden tot de stemming over dit plan, en die zal gehouden worden ten minste vijftien dagen na die mededeling en, in voorkomend geval, de melding dat de stemming op afstand toegelaten is volgens bepaalde voorwaarden en dat de schuldeiser, en in voorkomend geval de kapitaalhouder, ten laatste voor de aanvang van de zitting zijn stem kan uitbrengen;
- dat zij op de zitting, hetzij schriftelijk, hetzij mondeling, hun opmerkingen met betrekking tot het voorgestelde plan zullen kunnen formuleren;
- dat enkel de schuldeisers in de opschorting en, in voorkomend geval, de kapitaalhouders op wier rechten het plan een weerslag heeft, aan de stemming kunnen deelnemen.
� 6. De gedelegeerd rechter kan beslissen dat de medeschuldenaars, de borgen en de andere persoonlijke zekerheidstellers deze mededeling ook zullen ontvangen en dat zij op dezelfde wijze hun opmerkingen kunnen laten gelden.
� 7. De schuldenaar, voorlopige bewindvoerder of herstructureringsdeskundige informeert de vertegenwoordigers van de werknemers, bedoeld in artikel XX.74/1, derde lid, over de inhoud van dit plan met inbegrip van de rechten van de buitengewone schuldeisers die werden gewijzigd met toepassing van artikel XX.76.
� 8. Als de stemming op afstand is toegelaten, moet de rechtbank de identiteit en hoedanigheid van de schuldeiser kunnen controleren. De mededeling bedoeld in paragraaf 5 omvat een nauwkeurige beschrijving van de procedures met betrekking tot de stemming op afstand.]1
----------
(1)<W 2023-06-07/07, art. 110, 122; Inwerkingtreding : 01-09-2023>
```

### economic-law-code-2013 p-7f10372c54b62a55510fe84e (context by lk-2108465c-10de-45e1-abc4-a21d1b6161dc)

```text
Art. XX.78.[1 � 1. Op de dag gemeld aan de schuldeisers en aan de schuldenaar overeenkomstig artikel XX.77, neemt de rechtbank kennis van het verslag van de gedelegeerd rechter dat deze uiterlijk twee werkdagen vooraf neerlegt in het register, en van de middelen van de schuldenaar en de schuldeisers.
De stemming over het plan gebeurt tijdens een zitting waar de schuldeisers en de schuldenaar opgeroepen zijn.
� 2. De schuldeiser die gebruik heeft gemaakt van de mogelijkheid om op afstand te stemmen kan desondanks deelnemen aan de zitting en aldaar zijn stemgedrag wijzigen.]1
----------
(1)<W 2023-06-07/07, art. 111, 122; Inwerkingtreding : 01-09-2023>
Art. XX.78/1. [1 De schuldeiser neemt deel aan de stemming in persoon, via een schriftelijke volmacht die in het register wordt neergelegd of via de door hem aangestelde advocaat die zonder bijzondere volmacht kan optreden.
De schriftelijke volmacht moet minstens twee werkdagen voor de rechtszitting bepaald in het vonnis bedoeld in artikel XX.46 in het register zijn neergelegd.]1
----------
(1)<Ingevoegd bij W 2023-06-07/07, art. 112, 122; Inwerkingtreding : 01-09-2023>
Art. XX.78/2. [1 Het reorganisatieplan wordt geacht goedgekeurd te zijn door de schuldeisers wanneer de meerderheid van hen, vertegenwoordigd door hun schuldvorderingen, de helft van alle in hoofdsom en rente verschuldigde bedragen vertegenwoordigen, voor stemmen.
Voor de berekening van de meerderheden wordt rekening gehouden met de schuldeisers en de verschuldigde bedragen neergelegd door de schuldenaar overeenkomstig artikel XX.77, alsmede door de schuldeisers wier schuldvorderingen achteraf voorlopig werden toegevoegd met toepassing van de artikelen XX.68 en XX.69.
Met de schuldeisers die niet aan de stemming deelnamen en hun schuldvorderingen wordt geen rekening gehouden bij het berekenen van de meerderheden. De schuldeiser of kapitaalhouder is gebonden door de stemming zelfs als hij niet deelneemt aan de stemming.]1
----------
(1)<Ingevoegd bij W 2023-06-07/07, art. 113, 122; Inwerkingtreding : 01-09-2023>
```

### economic-law-code-2013 p-f7b123ae96304aa56d4040ad (cited by lk-2108465c-10de-45e1-abc4-a21d1b6161dc, lk-ab850b00-e2fa-46e0-9eea-1f608a7d744e)

```text
2� een lijst van de activa en passiva van de schuldenaar op het ogenblik dat het reorganisatieplan met een waardering voor de activa wordt voorgelegd, een beschrijving van de economische situatie van de schuldenaar, de positie van de werknemers, en een beschrijving van de oorzaken en de omvang van de moeilijkheden van de schuldenaar;
3� de betrokken partijen, hetzij door individuele namen te geven, hetzij door een beschrijving van categorie�n schulden, alsmede hun vorderingen of belangen die door het reorganisatieplan worden gedekt;
4� de categorie�n waarin de betrokken partijen zijn gegroepeerd met het oog op de goedkeuring van het herstructureringsplan, en de respectieve waarden van de vorderingen en belangen in elke categorie;
5� in voorkomend geval, de partijen, hetzij aangeduid met hun individuele namen, hetzij beschreven door soorten schulden, waarop het reorganisatieplan geen betrekking heeft, samen met de redenen waarom wordt voorgesteld hen er niet bij te betrekken;
6� in voorkomend geval, de identiteit van de herstructureringsdeskundige;
7� de voorwaarden van het reorganisatieplan, waaronder met name:
a) de maatregelen die gericht zijn op het herstructureren van de onderneming, waaronder het wijzigen van de samenstelling, de voorwaarden of de structuur van de activa en passiva van de schuldenaar of van een ander deel van de financi�le structuur van de schuldenaar, zoals de verkoop van activa of delen van de activiteiten of de overdracht van de onderneming als draaiende onderneming, evenals alle noodzakelijke operationele wijzigingen of een combinatie van deze elementen;
b) in voorkomend geval, de voorgestelde duur van alle voorgestelde herstructureringsmaatregelen;
c) de modaliteiten van informatieverstrekking aan en raadpleging van de werknemersvertegenwoordigers;
d) in voorkomend geval, de algemene gevolgen voor de werkgelegenheid, zoals ontslagen, werktijdverkortingsregelingen of andere soortgelijke gevolgen;
e) de geraamde financi�le stromen van de schuldenaar; en
f) alle nieuwe financiering die wordt verwacht als onderdeel van het reorganisatieplan en de redenen waarom de nieuwe financiering noodzakelijk is voor de uitvoering van dat plan;
8� een motivering die verklaart waarom redelijkerwijs mag worden verwacht dat het reorganisatieplan het faillissement of de vereffening van de onderneming zal voorkomen en haar levensvatbaarheid zal verzekeren, en die de noodzakelijke voorwaarden voor het welslagen van het plan ervan vermeldt.
� 3. De Koning kan bepalen welke bijkomende informatie verder in het plan wordt opgenomen en op welke wijze deze informatie wordt verstrekt.
� 4. De Koning kan in het register een checklist voor reorganisatieplannen beschikbaar stellen die praktische richtsnoeren bevat over de manier waarop het reorganisatieplan moet worden opgesteld.
De checklist wordt op het register ter beschikking gesteld in het Nederlands, het Frans, het Duits en het Engels.]1
----------
(1)<Ingevoegd bij W 2023-06-07/07, art. 127, 122; Inwerkingtreding : 01-09-2023>
Art. XX.83/5. [1 Het reorganisatieplan vermeldt welke schuldvorderingen nog betwist zijn met toepassing van de artikelen XX.49 of XX.68, ten einde belanghebbenden in te lichten over de omvang ervan en hun grondslag.]1
----------
```

### economic-law-code-2013 p-07b0c1b38e7429f2720932e7 (cited by lk-2108465c-10de-45e1-abc4-a21d1b6161dc, lk-ab850b00-e2fa-46e0-9eea-1f608a7d744e)

```text
(1)<Ingevoegd bij W 2023-06-07/07, art. 128, 122; Inwerkingtreding : 01-09-2023>
Art. XX.83/6. [1 Het reorganisatieplan kan voorzien in een lijst van schuldeisers die beschikken over vorderingen van nominaal minieme omvang waarvan de indeling in het plan als betrokken schuldeisers een onverantwoorde administratieve en financi�le last zou inhouden.
Het plan geeft aan waarom het in het belang is van de gezamenlijke schuldeisers dat deze vorderingen buiten het plan worden gehouden en onmiddellijk worden vereffend.]1
----------
(1)<Ingevoegd bij W 2023-06-07/07, art. 129, 122; Inwerkingtreding : 01-09-2023>
Art. XX.83/7. [1 Het reorganisatieplan kan niet voorzien in:
- een vermindering of kwijtschelding van schuldvorderingen in de opschorting ontstaan uit arbeidsprestaties met uitsluiting van de fiscale of sociale bijdragen of schulden;
- een vermindering van de onderhoudsschulden, noch van de schulden die voor de schuldenaar voortvloeien uit de verplichting tot herstel van de door zijn schuld veroorzaakte schade die verbonden is aan het overlijden of aan de aantasting van de lichamelijke integriteit van een persoon;
- een vermindering of kwijtschelding van strafrechtelijke boeten.]1
----------
(1)<Ingevoegd bij W 2023-06-07/07, art. 130, 122; Inwerkingtreding : 01-09-2023>
Art. XX.83/8. [1 Het plan kan bepalen dat geen schuldvergelijking mogelijk zal zijn tussen de schuldvorderingen in de opschorting en de schulden van de schuldeiser-titularis die zijn ontstaan na de homologatie. Een dergelijk voorstel kan niet gedaan worden met betrekking tot samenhangende vorderingen.
Wanneer de continu�teit van de onderneming een vermindering van de loonmassa vereist, wordt in een sociaal luik van het reorganisatieplan voorzien, voor zover over een dergelijk plan niet eerder was onderhandeld. In voorkomend geval kan het in ontslagen voorzien.
Bij de uitwerking van dit plan worden de vertegenwoordigers van het personeel in de ondernemingsraad, of, indien er geen is, in het comit� voor preventie en bescherming op het werk, of, indien er geen is, de vakbondsafvaardiging of, indien er geen is, een werknemersafvaardiging gehoord.]1
----------
(1)<Ingevoegd bij W 2023-06-07/07, art. 131, 122; Inwerkingtreding : 01-09-2023>
Art. XX.83/9. [1 Schuldeisers en kapitaalhouders worden in verschillende categorie�n ingedeeld, als de rechten die zij zouden hebben bij een vereffening van het vermogen van de schuldenaar of op basis van het akkoord zodanig verschillend zijn wat betreft hun aard, hun hoedanigheid of hun waarde, dat van een vergelijkbare positie geen sprake is.
In ieder geval worden de buitengewone schuldeisers in de opschorting en de gewone schuldeisers in de opschorting, in verschillende categorie�n ingedeeld.
De buitengewone schuldeisers in de opschorting worden enkel voor het deel van hun vordering waarvoor de voorrang geldt in een categorie van buitengewone schuldeisers ingedeeld.
Voor het bepalen van het deel van de vordering waarvoor in het kader van de indeling in categorie�n een voorrang geldt, wordt uitgegaan van de waarde die naar verwachting in een faillissement of gerechtelijke vereffening volgens de wettelijke rangorde door deze schuldeiser op basis van zijn zakelijk zekerheidsrecht zou zijn verkregen.
```

### economic-law-code-2013 p-5e1386d6baaf569648a14bb4 (context by lk-2108465c-10de-45e1-abc4-a21d1b6161dc, lk-ab850b00-e2fa-46e0-9eea-1f608a7d744e)

```text
Voor het overige deel van hun vordering worden deze schuldeisers opgenomen in een categorie van gewone schuldeisers in de opschorting.]1
----------
(1)<Ingevoegd bij W 2023-06-07/07, art. 132, 122; Inwerkingtreding : 01-09-2023>
Art. XX.83/10. [1 De uitvoeringstermijn van het plan mag niet langer zijn dan vijf jaar, te rekenen van de homologatie ervan.]1
----------
(1)<Ingevoegd bij W 2023-06-07/07, art. 133, 122; Inwerkingtreding : 01-09-2023>
Afdeling 4. [1 - Neerlegging, goedkeuring en bevestiging van reorganisatieplannen]1
----------
(1)<Ingevoegd bij W 2023-06-07/07, art. 134, 122; Inwerkingtreding : 01-09-2023>
Art. XX.83/11. [1 � 1. De schuldenaar, voorlopige bewindvoerder of herstructureringsdeskundige leggen minstens twintig dagen voor de rechtszitting bepaald in het vonnis bedoeld in artikel XX.48 het reorganisatieplan neer in het register.
De schuldenaar, voorlopige bewindvoerder of herstructureringsdeskundige leggen de lijst neer van de schuldeisers in de opschorting, in voorkomend geval aangepast met toepassing van de artikelen XX.49 of XX.83/5, neer met vermelding van de lopende betwistingen van schuldvorderingen of aangepast om rekening te houden met de eventuele verrichte betalingen met toepassing van artikel XX.53, eerste lid. Zij leggen eveneens, wanneer het plan een categorie van kapitaalhouders inhoudt, een lijst neer van de door hen gekende kapitaalhouders.
� 2. De herstructureringsdeskundige kan het plan niet neerleggen zonder de toestemming van de schuldenaar, die zijn toestemming niet op onredelijke wijze mag weigeren. Als de schuldenaar een rechtspersoon is, mag het bestuur niet op onredelijke wijze weigeren in te stemmen met de neerlegging van het plan. De rechtbank kan op verzoek van de herstructureringsdeskundige oordelen dat de schuldenaar of het bestuur op onredelijke wijze geweigerd heeft hiermede in te stemmen en de neerlegging van het plan toelaten.
� 3. De schuldenaar kan het plan slechts neerleggen na controle door de gedelegeerd rechter dat het plan voldoet aan de vormvereisten bepaald in deze titel.
� 4. Zodra het plan in het register neergelegd is, ontvangen de schuldenaar, de schuldeisers in de opschorting opgenomen op de lijst van de schuldeisers en, in voorkomend geval, de kapitaalhouders die op de lijst voorkomen, door toedoen van de griffier een mededeling die vermeldt:
- dat dit plan onderzocht wordt en dat zij het kunnen raadplegen in het register;
- de plaats, datum en uur waarop de zitting zal plaatsvinden waarop zal overgegaan worden tot de stemming over dit plan, en die zal gehouden worden ten minste vijftien dagen na dit bericht;
- in voorkomend geval, de melding dat de stemming op afstand toegelaten is onder bepaalde voorwaarden en dat de schuldeiser ten laatste voor de aanvang van de zitting zijn stem kan uitbrengen;
- dat zij op de zitting, hetzij schriftelijk, hetzij mondeling, hun opmerkingen met betrekking tot het voorgestelde plan zullen kunnen formuleren;
- dat enkel de schuldeisers in de opschorting en, in voorkomend geval, de kapitaalhouders op wier rechten het plan een weerslag heeft, aan de stemming kunnen deelnemen.
� 5. De gedelegeerd rechter kan beslissen dat de medeschuldenaars, de borgen en de andere persoonlijke zekerheidstellers deze mededeling ook zullen ontvangen en dat zij op dezelfde wijze hun opmerkingen kunnen laten gelden.
```

### economic-law-code-2013 p-f3ecf84fde57066cd9d68642 (cited by lk-2108465c-10de-45e1-abc4-a21d1b6161dc, lk-ab850b00-e2fa-46e0-9eea-1f608a7d744e)

```text
----------
(1)<Ingevoegd bij W 2023-06-07/07, art. 122, 122; Inwerkingtreding : 01-09-2023>
Afdeling 2. [1 - Reorganisatieplan]1
----------
(1)<Ingevoegd bij W 2023-06-07/07, art. 123, 122; Inwerkingtreding : 01-09-2023>
Art. XX.83/2. [1 De artikelen XX.67 tot XX.69 zijn overeenkomstig van toepassing.]1
----------
(1)<Ingevoegd bij W 2023-06-07/07, art. 124, 122; Inwerkingtreding : 01-09-2023>
Afdeling 3. [1 - Opstelling en inhoud van het reorganisatieplan]1
----------
(1)<Ingevoegd bij W 2023-06-07/07, art. 1, 122; Inwerkingtreding : 01-09-2023>
Art. XX.83/3. [1 � 1. Tijdens de opschorting bedoeld in artikel XX.44 werkt de schuldenaar een reorganisatieplan uit.
Als een herstructureringsdeskundige werd aangesteld, draagt hij bij tot het opstellen van het reorganisatieplan.
� 2. Het plan moet worden opgesteld overeenkomstig de artikelen XX. 83/4 tot en met XX.83/10.
� 3. Het plan kan door het bestuur van een rechtspersoon worden opgesteld en neergelegd zonder dat hiervoor de instemming van de kapitaalhouders of obligatiehouders vereist is.]1
----------
(1)<Ingevoegd bij W 2023-06-07/07, art. 126, 122; Inwerkingtreding : 01-09-2023>
Art. XX.83/4. [1 � 1. Het reorganisatieplan bevat alle informatie die de stemgerechtigde schuldeisers nodig hebben om zich behoorlijk ge�nformeerd te kunnen uitspreken over het voorgestelde plan.
� 2. Het reorganisatieplan bevat de volgende informatie:
1� de identiteit van de schuldenaar, zijn adres en zijn ondernemingsnummer;
```

### economic-law-code-2013 p-0d6ad8d2199c8d51d6d3fa7c (context by lk-6d26adcd-7273-442d-bf65-888b24636383)

```text
Art. XX.72.[1 Het reorganisatieplan kan voorzien in een lijst van schuldeisers die beschikken over vorderingen van nominaal minieme omvang waarvan de indeling in het plan als betrokken schuldeisers een onverantwoorde administratieve en financi�le last zou inhouden.
Het plan geeft aan waarom het in het belang is van de gezamenlijke schuldeisers dat deze vorderingen buiten het plan worden gehouden en onmiddellijk worden vereffend.]1
----------
(1)<W 2023-06-07/07, art. 102, 122; Inwerkingtreding : 01-09-2023>
```

### economic-law-code-2013 p-44fe2fda16ded57c28014f68 (context by lk-95b81b94-ba24-415a-a38b-6aa7a7e4f796)

```text
Art. XI.331. [1 De vordering wegens inbreuk op het exclusief recht verjaart na vijf jaar te rekenen vanaf de dag waarop de inbreuk werd gepleegd.]1
----------
(1)<Ingevoegd bij W 2014-04-19/60, art. 3, 024; Inwerkingtreding : 01-01-2015>
```

### economic-law-code-2013 p-69abcc7364c9b750a259c1bc (cited by lk-95b81b94-ba24-415a-a38b-6aa7a7e4f796)

```text
Art. XI.332. [1 � 1. De bepalingen van deze titel doen geen afbreuk aan de andere wettelijke bepalingen inzake intellectuele eigendom.
� 2. De bepalingen van deze titel doen geen afbreuk aan de toepassing van het auteursrecht op de werken die in het halfgeleiderproduct zouden zijn vastgelegd.]1
----------
(1)<Ingevoegd bij W 2014-04-19/60, art. 3, 024; Inwerkingtreding : 01-01-2015>
Titel 8/1. [1 - Bedrijfsgeheimen]1
----------
(1)<Ingevoegd bij W 2018-07-30/18, art. 4, 064; Inwerkingtreding : 24-08-2018>
Art. XI.332/1. [1 Deze titel voorziet in de gedeeltelijke omzetting van richtlijn (EU) 2016/943 van het Europees Parlement en de Raad van 8 juni 2016 betreffende de bescherming van niet-openbaar gemaakte knowhow en bedrijfsinformatie (bedrijfsgeheimen) tegen het onrechtmatig verkrijgen, gebruiken en openbaar maken daarvan.]1
----------
(1)<Ingevoegd bij W 2018-07-30/18, art. 5, 064; Inwerkingtreding : 24-08-2018>
Art. XI.332/2. [1 � 1. De bepalingen betreffende bedrijfsgeheimen laten onverlet:
1� de uitoefening van de fundamentele rechten die zijn vervat in regels van inter- en supranationaal recht en in de Grondwet, in het bijzonder het recht op vrijheid van meningsuiting en van informatie, met inbegrip van de eerbiediging van de vrijheid en het pluralisme van de media;
2� de toepassing van regels van het recht van de Europese Unie en van nationaal recht die houders van bedrijfsgeheimen voorschrijven informatie, waaronder bedrijfsgeheimen, om redenen van algemeen belang, openbaar te maken aan het publiek of aan administratieve of rechterlijke instanties voor de uitvoering van de taken van deze instanties;
3� de toepassing van regels van het recht van de Europese Unie en van nationaal recht die instellingen en organen van de Europese Unie of nationale overheidsinstanties voorschrijven of toestaan de door bedrijven ingediende informatie waarover deze instellingen, organen of instanties beschikken krachtens, en in overeenstemming met, in het recht van de Europese Unie of het nationale recht omschreven verplichtingen en prerogatieven, openbaar te maken;
4� de autonomie van de sociale partners en hun recht om collectieve overeenkomsten te sluiten in overeenstemming met het recht van de Europese Unie, het nationale recht en de nationale praktijken.
� 2. De bepalingen betreffende bedrijfsgeheimen mogen niet worden opgevat als een grond om de mobiliteit van werknemers te beperken. In het bijzonder bieden deze bepalingen, met betrekking tot de uitoefening van deze mobiliteit, geen enkele grond om:
1� werknemers te beperken in het gebruik van informatie die geen bedrijfsgeheim als omschreven in artikel I.17/1, 1�, vormt;
2� werknemers te beperken in het gebruik van ervaringen en vaardigheden die zij op eerlijke wijze tijdens de normale uitoefening van hun functie hebben opgedaan;
3� andere aanvullende beperkingen op te leggen aan werknemers in hun arbeidsovereenkomsten dan die welke zijn opgelegd in overeenstemming met het recht van de Europese Unie of het nationale recht.]1
----------
```

### economic-law-code-2013 p-e7e20267d29e75156dca73c7 (cited by lk-95b81b94-ba24-415a-a38b-6aa7a7e4f796)

```text
(1)<Ingevoegd bij W 2018-07-30/18, art. 6, 064; Inwerkingtreding : 24-08-2018>
Art. XI.332/3. [1 � 1. De verkrijging van een bedrijfsgeheim wordt als rechtmatig beschouwd indien het bedrijfsgeheim wordt verkregen op een van de volgende manieren:
1� een onafhankelijke ontdekking of onafhankelijk ontwerp;
2� observatie, onderzoek, demontage of testen van een product of voorwerp dat ter beschikking van het publiek is gesteld of dat op een rechtmatige manier in het bezit is van de persoon die de informatie verwerft en die niet gebonden is aan een rechtsgeldige verplichting de verkrijging van het bedrijfsgeheim te beperken;
3� uitoefening van het recht van werknemers of werknemersvertegenwoordigers op informatie en raadpleging overeenkomstig het recht van de Europese Unie, het nationale recht en de nationale praktijken;
4� iedere andere praktijk die, gezien de omstandigheden, in overeenstemming is met de eerlijke handelspraktijken.
� 2. Het verkrijgen, gebruiken of openbaar maken van een bedrijfsgeheim wordt als rechtmatig beschouwd voor zover dit verkrijgen, gebruiken of openbaar maken door het recht van de Europese Unie of het nationale recht vereist of toegestaan is.]1
----------
(1)<Ingevoegd bij W 2018-07-30/18, art. 7, 064; Inwerkingtreding : 24-08-2018>
Art. XI.332/4. [1 � 1. De verkrijging van een bedrijfsgeheim zonder de toestemming van de houder van het bedrijfsgeheim wordt als onrechtmatig beschouwd wanneer de verkrijging gebeurde door middel van:
1� onbevoegde toegang tot of het zich onbevoegd toe-eigenen of kopi�ren van documenten, voorwerpen, materialen, substanties of elektronische bestanden waarover de houder van het bedrijfsgeheim rechtmatig beschikt en die het bedrijfsgeheim bevatten of waaruit het bedrijfsgeheim kan worden afgeleid;
2� andere gedragingen die, gezien de omstandigheden, worden beschouwd als strijdig met de eerlijke handelspraktijken.
� 2. Het gebruiken of openbaar maken van een bedrijfsgeheim wordt als onrechtmatig beschouwd wanneer dit, zonder de toestemming van de houder van het bedrijfsgeheim, wordt verricht door een persoon die aan een van de volgende voorwaarden voldoet:
1� hij heeft het bedrijfsgeheim op onrechtmatige manier verkregen;
2� hij maakt een inbreuk op een geheimhoudingsovereenkomst of een andere verplichting tot het niet openbaar maken van het bedrijfsgeheim;
3� hij maakt een inbreuk op een contractuele of andere verplichting tot beperking van het gebruik van het bedrijfsgeheim.
� 3. Het verkrijgen, gebruiken of openbaar maken van een bedrijfsgeheim wordt ook als onrechtmatig beschouwd wanneer een persoon op het moment van het verkrijgen, gebruiken of openbaar maken wist of, gezien de omstandigheden, had moeten weten dat het bedrijfsgeheim direct of indirect werd verkregen van een andere persoon die het bedrijfsgeheim op een onrechtmatige manier gebruikte of openbaar maakte in de zin van paragraaf 2.
� 4. Het produceren, aanbieden of in de handel brengen van inbreukmakende goederen, of de invoer, uitvoer of opslag van inbreukmakende goederen voor die doeleinden, wordt ook als een onrechtmatig gebruik van een bedrijfsgeheim beschouwd wanneer de persoon die dergelijke activiteiten uitvoert, wist of, gezien de omstandigheden, had moeten weten dat het bedrijfsgeheim onrechtmatig werd gebruikt in de zin van paragraaf 2.]1
----------
(1)<Ingevoegd bij W 2018-07-30/18, art. 8, 064; Inwerkingtreding : 24-08-2018>
```

### economic-law-code-2013 p-b0cae0b84596963d98b71593 (context by lk-95b81b94-ba24-415a-a38b-6aa7a7e4f796)

```text
Art. XI.332/5. [1 Een verzoek om de toepassing van de maatregelen, procedures en rechtsmiddelen inzake het onrechtmatig verkrijgen, gebruiken of openbaar maken van een bedrijfsgeheim, wordt afgewezen wanneer het vermeende verkrijgen, gebruiken of openbaar maken van het bedrijfsgeheim in een van de volgende gevallen plaatsvond:
1� het uitoefenen van het recht op vrijheid van meningsuiting en van informatie zoals neergelegd in de regels van inter- en supranationaal recht en in de Grondwet, met inbegrip van de eerbiediging van de vrijheid en het pluralisme van de media;
2� het onthullen van wangedrag, fouten of illegale activiteiten, op voorwaarde dat de verweerder handelde met het oog op de bescherming van het algemeen openbaar belang;
3� het openbaar maken van het bedrijfsgeheim door werknemers aan hun vertegenwoordigers in het kader van de rechtmatige uitoefening van hun vertegenwoordigende functies overeenkomstig het recht van de Europese Unie of het nationale recht, op voorwaarde dat deze openbaarmaking noodzakelijk was voor deze uitoefening;
4� met het oog op de bescherming van een rechtmatig belang dat erkend is in het recht van de Europese Unie of het nationale recht.]1
----------
(1)<Ingevoegd bij W 2018-07-30/18, art. 9, 064; Inwerkingtreding : 24-08-2018>
Titel 8/2. [1 - Gemeenschappelijke bepalingen voor de titels 1 tot 3]1
----------
(1)<Ingevoegd bij W 2022-09-25/06, art. 28, 119; Inwerkingtreding : 01-12-2022>
Art. XI.332/6. [1 In geval van een crisis betreffende de openbare veiligheid, met inbegrip van de volksgezondheid, kan de Koning de termijnen bepaald door of krachtens de titels 1 tot 3 die aflopen tijdens een periode die de Koning bepaalt en die met de crisis verband houdt, verlengen tot een datum die na deze periode kan liggen.
In de beslissing tot verlenging bedoeld in het eerste lid, bepaalt de Koning onder meer het volgende:
1� de begindatum en de einddatum van de periode bedoeld in het eerste lid;
2� de datum tot dewelke de termijnen worden verlengd, die na de periode bedoeld in het eerste lid kan liggen;
3� de termijnen die worden verlengd;
4� de personen in de procedure voor wie de termijnen worden verlengd.]1
----------
(1)<Ingevoegd bij W 2022-09-25/06, art. 29, 119; Inwerkingtreding : 01-12-2022>
Titel 9. - [1 Burgerrechtelijke aspecten van de bescherming van intellectuele eigendomsrechten]1
----------
```

### economic-law-code-2013 p-1638bad81989ff286078179e (context by lk-a39648c0-465e-4c5e-971e-76cae9a08cbf)

```text
Art. XX.101.[1 Zowel in geval van aangifte als in geval van vordering tot faillietverklaring kan de insolventierechtbank haar beslissing opschorten voor een termijn van vijftien dagen tijdens welke de schuldenaar een gerechtelijke reorganisatie kan aanvragen of waarin de procureur des Konings, een schuldeiser of een persoon ge�nteresseerd in het verwerven van het geheel of een deel van de activa of van de activiteiten van de schuldenaar [2 een overdracht]2 kan aanvragen.]1
----------
(1)<Ingevoegd bij W 2017-08-11/14, art. 3, 058; Inwerkingtreding : 01-05-2018>
(2)<W 2024-05-15/03, art. 115, 133; Inwerkingtreding : 07-06-2024>
```

### economic-law-code-2013 p-c407a738755e4dbc740ff39a (cited by lk-a39648c0-465e-4c5e-971e-76cae9a08cbf)

```text
Art. XX.102. [1 De schuldenaar is verplicht, binnen een maand nadat hij heeft opgehouden te betalen, daarvan aangifte te doen ter griffie van de bevoegde rechtbank.
De aangifte wordt elektronisch gedaan in het register, of bij uitzondering, door de neerlegging van een akte ter griffie wanneer de schuldenaar niet de mogelijkheid heeft een elektronische aangifte te doen. In dit laatste geval wordt de aangifte geconverteerd in elektronische vorm. De Koning bepaalt de vorm van de aangifte.
De schuldenaar krijgt een ontvangstbewijs van zijn aangifte. Uiterlijk op dat moment moeten de aangifte alsmede de gegevens tot staving van de staat van faillissement worden meegedeeld aan de ondernemingsraad of, indien er geen is, het comit� voor preventie en bescherming op het werk of, indien er geen is, de vakbondsafvaardiging ingeval er een is opgericht of, indien er geen is, een werknemersafvaardiging. Deze aangifte en deze gegevens worden daar besproken.
De verplichting tot aangifte is opgeschort vanaf de neerlegging van een verzoekschrift tot gerechtelijke reorganisatie en dit zolang de opschorting krachtens titel V verleend duurt.
De verplichting omschreven in het eerste lid, is niet toepasselijk op de verenigingen zonder winstoogmerk, de internationale verenigingen zonder winstoogmerk, de stichtingen, de Europese politieke partijen en stichtingen.]1
----------
(1)<Ingevoegd bij W 2017-08-11/14, art. 3, 058; Inwerkingtreding : 01-05-2018>
```

### economic-law-code-2013 p-975c0b2138cc93054c7abfa5 (cited by lk-a39648c0-465e-4c5e-971e-76cae9a08cbf)

```text
Art. XX.103.[1 De schuldenaar voegt op dezelfde wijze bij zijn aangifte:
1� de balans van zijn zaken of een nota waarin de redenen worden opgegeven die hem beletten de balans neer te leggen;
2� een balans die een staat bevat van activa en passiva zoals bepaald door de boek III, titel 3, hoofdstuk 2, van dit Wetboek alsmede een opgave en een schatting van alle roerende en onroerende goederen van de schuldenaar, de staat van de schuldvorderingen en de schulden, een tabel van de winsten en verliezen, de laatste behoorlijk afgesloten resultatenrekening en een tabel van de uitgaven; zij moet door de schuldenaar echt verklaard, gedagtekend en ondertekend zijn;
3� de gegevens over de plaats waar de boekhouding zich bevindt, met aanduiding of deze gehouden worden door derden; in dat geval de contactgegevens van deze derden en de middelen om een toegang te krijgen;
4� in de mate de schuldenaar personeel tewerkstelt of heeft tewerkgesteld de laatste achttien maanden, het personeelsregister, de individuele rekening, zoals bepaald in artikel 4, � 1, 2�, van het koninklijk besluit nr. 5 van 23 oktober 1978 betreffende het bijhouden van sociale documenten, zowel die van het afgelopen kalenderjaar als die van het lopende kalenderjaar, de gegevens met betrekking tot het sociaal secretariaat en de sociale kassen waarbij de onderneming aangesloten is, de identiteit van de leden van het comit� voor preventie en bescherming op het werk en van de leden van de vakbondsafvaardiging en, in voorkomende geval, de toegangscode die de Rijksdienst voor Sociale Zekerheid aan de onderneming heeft toegekend en die de raadpleging mogelijk maakt van het elektronisch personeelsregister en die toegang verleent tot de overige noodzakelijke identificatiegegevens;
5� een lijst met naam en adres van de klanten en leveranciers;
6� de lijst met naam en adres van de [4 consumenten die een persoonlijke zekerheid hebben gesteld in de zin van artikel 9.1.42, eerste en tweede lid, van het Burgerlijk Wetboek]4 voor de onderneming;
7� de lijst van de vennoten indien de schuldenaar een in [2 artikel I.1, eerste lid, 1�, c)]2, of een rechtspersoon waarvan de vennoten onbeperkt aansprakelijk zijn, van dit boek bepaalde onderneming is en het bewijs dat de vennoten op de hoogte werden gebracht.
De schuldenaar waakt er over dat bij het neerleggen van de stukken, het beroepsgeheim niet wordt geschonden.
Als de onderneming in de onmogelijkheid verkeert om de in het eerste lid, 4�, vermelde individuele rekeningen en de desgevallend door de Rijksdienst voor Sociale Zekerheid aan de werkgever toegekende code bij zijn aangifte te voegen, dan neemt het sociaal secretariaat waarbij de onderneming was aangesloten, deze verplichtingen onmiddellijk en kosteloos op zich, op eenvoudig verzoek van de curatoren. [3 Het sociaal secretariaat of de sociale dienstverrichter bezorgen kosteloos, op eenvoudig verzoek van de curator,]3 de laatste sociale documenten betreffende de werknemers, evenals de documenten die bij het uittreden uit de onderneming vereist zijn.
De aangever verkrijgt na de neerlegging in het register hiervan een ontvangstbewijs.
De plaatsing in het register van alle andere stukken betreffende het faillissement wordt op dezelfde wijze vastgesteld, zonder dat daarvan een andere akte van neerlegging behoeft te worden opgemaakt.]1
----------
(1)<Ingevoegd bij W 2017-08-11/14, art. 3, 058; Inwerkingtreding : 01-05-2018>
(2)<W 2018-04-15/14, art. 231, 059; Inwerkingtreding : 01-05-2018>
(3)<W 2023-06-07/07, art. 205, 122; Inwerkingtreding : 01-09-2023>
(4)<W 2025-06-05/09, art. 10, 142; Inwerkingtreding : 01-01-2026>
```

### economic-law-code-2013 p-91787890fab12d9eebe4b698 (context by lk-a39648c0-465e-4c5e-971e-76cae9a08cbf)

```text
Art. XX.104. [1 In het vonnis van faillietverklaring benoemt de insolventierechtbank onder haar leden, de voorzitter uitgezonderd, ��n of meerdere rechters-commissarissen. De insolventierechtbank stelt een of meer curatoren aan, al naar de belangrijkheid van het faillissement.
Zij beveelt dat de schuldeisers van de gefailleerde in het register aangifte van hun vordering zullen doen binnen een termijn van ten hoogste dertig dagen, te rekenen van het vonnis van faillietverklaring, en zij beveelt de bekendmaking bedoeld in artikel XX.107.
Hetzelfde vonnis bepaalt de datum waarop het eerste proces-verbaal van verificatie van de schuldvorderingen in het register wordt neergelegd. Dit tijdstip wordt zo gekozen dat er ten minste vijf en ten hoogste dertig dagen verlopen tussen het verstrijken van de termijn van aangifte van de schuldvorderingen en de neerlegging van het eerste proces-verbaal van verificatie.]1
----------
(1)<Ingevoegd bij W 2017-08-11/14, art. 3, 058; Inwerkingtreding : 01-05-2018>
```

### economic-law-code-2013 p-a931b7c17ac507b64e8b569d (context by lk-ab850b00-e2fa-46e0-9eea-1f608a7d744e)

```text
Artikel XX.111, 2�, is niet van toepassing op de betalingen verricht door de schuldenaar in het kader van de uitvoering van het plan.
Onverminderd de [3 artikelen 9.1.42 tot 9.1.50 van het Burgerlijk Wetboek]3 en onverminderd de gevolgen van een bijzonder akkoord bedoeld in artikel [2 XX.75/2]2, komt het plan de medeschuldenaars en de stellers van persoonlijke zekerheden niet ten goede. Het standpunt van een schuldeiser betreffende het plan, doet geen afbreuk aan de rechten die de schuldeiser kan laten gelden tegen de derde die zekerheid heeft gesteld.
De gevolgen van het collectief akkoord komen ten goede aan de [3 consument die een persoonlijke zekerheid heeft gesteld in de zin van artikel 9.1.42, eerste en tweede lid, van het Burgerlijk Wetboek]3 voor de schuldenaar en wiens verzoek, bedoeld in artikel XX.54, � 3, werd ingewilligd.]1
----------
(1)<Ingevoegd bij W 2017-08-11/14, art. 3, 058; Inwerkingtreding : 01-05-2018>
(2)<W 2023-06-07/07, art. 118, 122; Inwerkingtreding : 01-09-2023>
(3)<W 2025-06-05/09, art. 8, 142; Inwerkingtreding : 01-01-2026>
Afdeling 7. [1 - Intrekking van het reorganisatieplan en vaststelling van voltooiing van het reoganisatieplan.]1
----------
(1)<Ingevoegd bij W 2023-06-07/07, art. 119, 122; Inwerkingtreding : 01-09-2023>
```

### economic-law-code-2013 p-7cd9c6aea300a96d2bdc9c21 (cited by lk-ab850b00-e2fa-46e0-9eea-1f608a7d744e)

```text
Art. XX.83. [1 Elke schuldeiser kan, door de dagvaarding van de schuldenaar, de intrekking van het reorganisatieplan vorderen wanneer het niet stipt wordt uitgevoerd, of wanneer hij aantoont dat het niet anders zal kunnen en dat hij er schade door zal lijden. De procureur des Konings kan op dezelfde wijze de intrekking vorderen wanneer hij de niet-uitvoering van het geheel of een gedeelte van het plan vaststelt.
De rechtbank oordeelt, na de schuldenaar te hebben gehoord. Het vonnis dat het plan intrekt, wordt bekendgemaakt in het Belgisch Staatsblad door toedoen van de griffier. Indien het vonnis betrekking heeft op een beroepsbeoefenaar van een vrij beroep bedoeld in artikel I.1.14�, geeft de griffier hiervan kennis aan de Orde of Instituut waartoe de titularis van een vrij beroep behoort.
De faillietverklaring van de schuldenaar leidt van rechtswege tot de intrekking van het reorganisatieplan.
De intrekking van het reorganisatieplan ontneemt het elke uitwerking, behoudens wat betreft de reeds uitgevoerde betalingen en verrichtingen, onder meer de reeds verrichte overdracht van het geheel of een gedeelte van de activa of van de activiteiten. De intrekking heeft tot gevolg dat de schuldenaar en de schuldeisers zich in dezelfde toestand bevinden, behalve wat de voornoemde elementen betreft, als er geen gehomologeerd reorganisatieplan zou geweest zijn.
De rechtbank kan ambtshalve, vanaf de eerste verjaardag van de homologatiebeslissing, de schuldenaar jaarlijks oproepen om verslag uit te brengen over de uitvoering van het collectief akkoord. De verklaringen van de schuldenaar worden door de griffier opgenomen om gevoegd te worden bij het dossier van de gerechtelijke reorganisatie.
Op gemotiveerd verzoek van de schuldenaar, kan de rechtbank bij vonnis vaststellen dat het reorganisatieplan correct werd uitgevoerd, mits bewijs van uitvoering van het reorganisatieplan volgens de voorwaarden of met akkoord van de betrokken schuldeisers in afwijking ervan.]1
----------
(1)<Ingevoegd bij W 2017-08-11/14, art. 3, 058; Inwerkingtreding : 01-05-2018>
HOOFDSTUK 3. [1 - Openbare gerechtelijke reorganisatie door een collectief akkoord toepasselijk op de grote ondernemingen.]1
----------
(1)<Ingevoegd bij W 2023-06-07/07, art. 120, 122; Inwerkingtreding : 01-09-2023>
Afdeling 1. [1 - Toepassingsgebied]1
----------
(1)<Ingevoegd bij W 2023-06-07/07, art. 121, 122; Inwerkingtreding : 01-09-2023>
Art. XX.83/1. [1 Dit hoofdstuk is toepasselijk op vennootschappen, verenigingen of stichtingen die een of meer van de volgende criteria overschrijden gedurende twee achtereenvolgende boekjaren:
- jaargemiddelde van het aantal werknemers: 250;
- jaaromzet exclusief de belasting over de toegevoegde waarde: 40.000.000 euro;
- balanstotaal: 20.000.000 euro.
Dit hoofdstuk is ook toepasselijk op ondernemingen waartussen een relatie van verbondenheid bestaat in de zin van artikel I.23, 26�, en die samen beschouwd de in het eerste lid bepaalde drempel overstijgen.
Dit hoofdstuk is ook toepasselijk op schuldenaren zoals bedoeld in artikel XX.66/1, die bij de neerlegging van het verzoekschrift bedoeld in artikel XX.41, � 2, tweede lid, uitdrukkelijk gekozen hebben om hun reorganisatieplan aan dit hoofdstuk te onderwerpen.]1
```

