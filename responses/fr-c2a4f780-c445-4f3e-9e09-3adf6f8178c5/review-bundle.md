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
  "seconds": 12.5,
  "detail": "run by the remote factory executor at 0f04f0e1eff7ad036408e3fd82dd30d5f0504ded"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.8,
  "detail": "run by the remote factory executor at 0f04f0e1eff7ad036408e3fd82dd30d5f0504ded"
 }
]
```

## lk-3fd39da8-58d4-4052-b95e-e8b5b8d51c18

- inputSha256: `6085f3306124d4d8bb60b149e08d7473f0c564d31d26eb2a0fe20a6661168a7b`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-73e99e509109228d03df1c06 (cited), flemish-vlarem-ii-1995/p-3fd39da858d4c052495ee8b5 (cited), flemish-vlarem-ii-1995/p-fb07b75d63add8055124b2e7 (cited), flemish-vlarem-ii-1995/p-350ba6c96e8c7f9c43be0ff0 (context), flemish-vlarem-ii-1995/p-7cf6a7aff8539eb6f486a972 (cited), flemish-vlarem-ii-1995/p-3213d60add37bf625fed6ff5 (context), flemish-vlarem-ii-1995/p-67fbec7900d5186c672d2cd9 (context), flemish-vlarem-ii-1995/p-16a809f212b3d35a4fe16c72 (cited), flemish-vlarem-ii-1995/p-955c4ae9f76315cbd948e178 (cited), flemish-vlarem-ii-1995/p-e2bda0b5ecc44a133874b14b (cited), flemish-vlarem-ii-1995/p-328ef1266af566ca28702227 (context), flemish-vlarem-ii-1995/p-4ad7574fb2ac926baa9965df (cited), flemish-vlarem-ii-1995/p-33ec1df4e571c584a66080c6 (context), flemish-vlarem-ii-1995/p-1991621b8bbbadb164d30096 (context), flemish-vlarem-ii-1995/p-06bc6914fb616f546c4d46ce (cited), flemish-vlarem-ii-1995/p-977d0bb92564b6a656f2c82c (context), flemish-vlarem-ii-1995/p-6c5e2a5a45a94fd15d9c439f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3fd39da8-58d4-4052-b95e-e8b5b8d51c18","kind":"deadline","title":"Historical, all periods passed: VLAREM II art. 5.2.6.10.1 (section 5.2.6, extractive-waste facilities of rubric 2.3.11) gave facilities that were permitted or already operating on 1 May 2008 until 1 May 2012 to comply with the section, those of art. 5.2.6.8.1, § 1 (financial security) until 1 May 2014, and cyanide ponds of art. 5.2.6.7.1, § 4 steps up to 1 May 2018; facilities closed on 1 May 2008 were not covered","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3fd39da858d4c052495ee8b5","versionStart":"2008-08-25","quote":"§ 1. Een afvalvoorziening waaraan een vergunning is verleend of die al in bedrijf is op 1 mei 2008, moet uiterlijk op 1 mei 2012 aan de bepalingen van deze afdeling voldoen, behalve de afvalvoorzieningen, vermeld in artikel 5.2.6.8.1, § 1, die uiterlijk op 1 mei 2014 aan de bepalingen van deze afdeling moeten voldoen, en de voorzieningen, vermeld in artikel 5.2.6.7.1, § 4, die binnen de daar aangegeven termijnen aan de bepalingen van deze afdeling moeten voldoen."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-73e99e509109228d03df1c06","versionStart":"2008-08-25","quote":"ART. 5.2.6.10.1. (vanaf 2008-08-25)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fb07b75d63add8055124b2e7","versionStart":"2008-08-25","quote":"§ 2. § 1 is niet van toepassing op afvalvoorzieningen die op 1 mei 2008 gesloten zijn."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7cf6a7aff8539eb6f486a972","versionStart":"2008-08-25","quote":"§ 3. Artikel 5.2.6.2.1, artikel 5.2.6.3.2, § 2, § 3 en § 4, artikel 5.2.6.6.1, § 1, en artikel 5.2.6.8, § 1, § 3 en § 4, zijn niet van toepassing op afvalvoorzieningen die voor 1 mei 2006 zijn gestopt met het aanvaarden van afval of die de sluitingsprocedures afronden in overeenstemming met de toepasselijke communautaire of nationale wetgeving of met door de Openbare Vlaamse Afvalstoffenmaatschappij goedgekeurde programma's, en die uiterlijk op 31 december 2010 daadwerkelijk gesloten zijn."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-16a809f212b3d35a4fe16c72","versionStart":"2008-08-25","quote":"§ 1. De bepalingen van deze afdeling zijn van toepassing op de inrichtingen, vermeld in rubriek 2.3.11 van de indelingslijst."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-955c4ae9f76315cbd948e178","versionStart":"2008-08-25","quote":"§ 2. Artikel 5.2.1.6, artikel 5.2.6.5.1, § 3, artikel 5.2.6.6.1, artikel 5.2.6.7.1, § 4, en artikel 5.2.6.8.1 zijn niet van toepassing op inert afval en afval uit de winning, de behandeling en de opslag van turf, tenzij deze worden gestort in een afvalvoorziening van categorie A."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4ad7574fb2ac926baa9965df","versionStart":"2019-01-01","quote":"§ 4. Bij een bekken waarin cyanide aanwezig is, verzekert de exploitant dat de concentratie van in zwak zuur scheidbaar cyanide in het bekken met behulp van de best beschikbare technieken wordt beperkt tot het laagst mogelijke niveau en, in elk geval, bij voorzieningen waaraan al een vergunning is verleend of die al in bedrijf zijn vóór de inwerkingtreding van deze afdeling dat de concentratie van in zwak zuur scheidbaar cyanide op het punt van lozing van de tailings uit de verwerkende inrichting in het bekken in elk geval niet meer bedragen dan 50 ppm vanaf de inwerkingtreding van deze afdeling, 25 ppm vanaf 1 mei 2013, 10 ppm vanaf 1 mei 2018 en 10 ppm bij voorzieningen waaraan een vergunning is verleend na de inwerkingtreding van deze afdeling."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-06bc6914fb616f546c4d46ce","versionStart":"2008-08-25","quote":"§ 1. Voor wordt begonnen met werkzaamheden waarbij afval in een afvalvoorziening wordt opgestapeld of gestort, wordt verlangd dat ten voordele van de Openbare Vlaamse Afvalstoffenmaatschappij een financiële zekerheid wordt gesteld zoals als vermeld in artikel 5.2.4.7.1, zodat :"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e2bda0b5ecc44a133874b14b","versionStart":"2008-08-25","quote":"Artikel 5.2.6.5.1, § 3, artikel 5.2.6.6.1, § 3 en § 4, artikel 5.2.6.7.1, § 4 en artikel 5.2.6.8.1 zijn niet van toepassing op niet-gevaarlijk niet-inert afval, tenzij deze worden gestort in een afvalvoorziening van catergorie A."}],"actor":{"text":"Operator of a waste facility of section 5.2.6 (rubric 2.3.11) that was permitted or already operating on 1 May 2008 and was not closed on that date.","evidenceIds":["e1","e3","e5"]},"action":{"text":"Had to comply with the provisions of section 5.2.6 within the transition period for its group. All periods have ended, so the section now applies in full to these facilities, apart from the exceptions.","evidenceIds":["e1","e7"]},"conditions":[{"text":"Section 5.2.6 applies to the installations of rubric 2.3.11 of the classification list (art. 5.2.6.0.1, § 1).","evidenceIds":["e5"]}],"exceptions":[{"text":"§ 1 does not apply to waste facilities that were closed on 1 May 2008 (art. 5.2.6.10.1, § 2).","evidenceIds":["e3"]},{"text":"Art. 5.2.6.2.1, art. 5.2.6.3.2, §§ 2, 3 and 4, art. 5.2.6.6.1, § 1, and art. '5.2.6.8', §§ 1, 3 and 4 (so printed) do not apply to waste facilities that stopped accepting waste before 1 May 2006 or that complete the closure procedures in line with the applicable Community or national law or with programmes approved by OVAM, and that are effectively closed by 31 December 2010 (art. 5.2.6.10.1, § 3).","evidenceIds":["e4"]},{"text":"Kinds of waste (art. 5.2.6.0.1, § 2). First subparagraph: arts. 5.2.1.6, 5.2.6.5.1, § 3, 5.2.6.6.1, 5.2.6.7.1, § 4 (cyanide), and 5.2.6.8.1 (financial security) do not apply to inert waste or to waste from the extraction, treatment and storage of peat, unless it is deposited in a category A facility. Second subparagraph: arts. 5.2.6.5.1, § 3, 5.2.6.6.1, §§ 3 and 4, 5.2.6.7.1, § 4, and 5.2.6.8.1 do not apply to non-hazardous non-inert waste, unless it is deposited in a category A facility. The two later periods of art. 5.2.6.10.1, § 1, rest on the financial-security and cyanide rules; read together, they concern both kinds of waste only in a category A facility.","evidenceIds":["e6","e9"]}],"timing":[{"text":"General period: until 1 May 2012 at the latest.","evidenceIds":["e1"]},{"text":"Facilities of art. 5.2.6.8.1, § 1, which requires financial security before waste is heaped up or deposited: until 1 May 2014 at the latest.","evidenceIds":["e1","e8"]},{"text":"Cyanide ponds of art. 5.2.6.7.1, § 4, permitted or operating before the section entered into force: at the point of discharge into the pond at most 50 ppm weak acid dissociable cyanide from the entry into force, 25 ppm from 1 May 2013 and 10 ppm from 1 May 2018.","evidenceIds":["e1","e7"]},{"text":"Article version from 25 August 2008.","evidenceIds":["e2"]}],"limitations":["Draft reading of archived VLAREM II only. Verify original, applicable version, scope, referenced provisions, amendments, permits and effective dates. Actor may be implicit. Empty arrays do not establish absence. No executable rule.","Historical transition, not a new or future deadline. That the periods have ended does not end section 5.2.6 itself.","Archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…), arts. 5.2.6.0.1 and 5.2.6.10.1 in their versions from 25 August 2008; the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists the same versions as current with the same wording. The Belgian Official Gazette text was not read. § 3 refers to 'artikel 5.2.6.8' without a fourth number; which article is meant is not stated in the text. Art. 5.2.6.7.1 is archived in its version from 1 January 2019; whether § 4 read the same in 2008 was not checked. Rubric 2.3.11 is archived only in the version from 3 November 2026 (passage p-f37a045ffd60f80f30ffa8c5): it covers collecting or depositing extractive waste for longer than set periods and excepts, among others, unpolluted soil and waste that does not come directly from extraction. What it said in 2008 is not archived.","The passage index labels the second subparagraph of art. 5.2.6.0.1, § 2 (p-e2bda0b5ecc44a133874b14b) as art. 5.2.6.5.1; in the archived text it follows § 2 of art. 5.2.6.0.1 directly. The exceptions of art. 5.2.6.0.1, § 2, are also recorded in lk-955c4ae9-f763-45cb-b948-e178b8d51c15 and lk-e2bda0b5-ecc4-4a13-b874-b14bb8d51c16. The exceptions of art. 5.2.6.10.1, §§ 2 and 3, are also recorded in lk-fb07b75d-63ad-4805-b124-b2e7b8d51c19 and lk-7cf6a7af-f853-4eb6-a486-a972c9e62d0a.","LR5 improvement 2026-12-25: article named; the rubric 2.3.11 scope, the exclusion of facilities closed on 1 May 2008 (§ 2) and the partial exemption of § 3 added; the actor no longer includes facilities closed on 1 May 2008.","LR7 improvement 2026-12-26: the exceptions of art. 5.2.6.0.1, § 2, are stated in full, including the one for non-hazardous non-inert waste."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2008-08-25","evidenceIds":["e2","e1"],"note":"Start of the archived version of VLAREM II art. 5.2.6.10.1. The reference date in the text, 1 May 2008, is earlier than this version."},"applicationUntil":{"status":"KNOWN","value":"2018-05-01","evidenceIds":["e1","e7"],"note":"Exclusive end, derived from the text: the last step, for existing cyanide ponds, took effect on 1 May 2018. The periods for the other groups ended on 1 May 2012 and 1 May 2014. The article itself is still printed without an end date."},"verifiedOn":"2026-12-26"}}
```

## lk-54232385-de2f-4b86-9b89-5f2b0db4fa3c

- inputSha256: `1877129fd535b4615cb0b89195462eda9b1966f90e71fd0e81755acd4cb85706`
- dependencyDigests: `{}`
- passages: flemish-housing-code-government-decree-2021/p-336cf8f431dbee8313cf83ad (context), flemish-housing-code-government-decree-2021/p-210e18fce3106f990e9e4b33 (cited), flemish-housing-code-government-decree-2021/p-3936393b4dec9452a70c30a2 (cited), flemish-housing-code-government-decree-2021/p-337ca84f75aa468b8a3d124f (cited), flemish-housing-code-government-decree-2021/p-1128f5caa89dc491b9e83c8f (cited), flemish-housing-code-government-decree-2021/p-d075629dcac31b8d93356341 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-54232385-de2f-4b86-9b89-5f2b0db4fa3c","kind":"financial","title":"Besluit Vlaamse Codex Wonen art. 5.135/1 §§ 2-5, energy renovation loan of 0%, closed for purchases with an authentic deed from 1 January 2025: who received this loan with a social loan for a non-energy-efficient house or flat bought by deed after 31 December 2020 and before 1 January 2025 must renovate within five years of the purchase to at least label C/B (house/flat, loan up to 30,000 euro), B/A (up to 45,000 euro) or A (house, up to 60,000 euro) and submit a new EPC within five years of the deed; otherwise interest at the reference rate plus two percentage points is due and the benefit is recovered, in part where a lower label was reached","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-210e18fce3106f990e9e4b33","versionId":"1458432","versionStart":"2022-12-03","quote":"§ 2. De kredietgever is er toe gemachtigd om binnen de beschikbare begrotingskredieten een energetische renovatielening toe te kennen samen met de lening, vermeld in punt 1°, aan natuurlijke personen die voldoen aan de volgende voorwaarden:"},{"id":"e2","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-210e18fce3106f990e9e4b33","versionId":"1458432","versionStart":"2022-12-03","quote":"1° ze verwerven met een lening, vermeld in artikel 5.117, eerste lid, 4°, de volle eigendom van een niet-energiezuinige eengezinswoning of een niet-energiezuinig appartement waarvoor de authentieke akte is verleden na 31 december 2020 maar vóór 1 januari 2025;"},{"id":"e3","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-3936393b4dec9452a70c30a2","versionId":"1458432","versionStart":"2022-12-03","quote":"§ 3. De energetische renovatielening heeft een rentevoet van 0% als de ontlener de voorwaarden, vermeld in deze paragraaf, naleeft."},{"id":"e4","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-3936393b4dec9452a70c30a2","versionId":"1458432","versionStart":"2022-12-03","quote":"Tegenover de toekenning van een energetische renovatielening met een bedrag van maximaal 30.000 euro verbindt de ontlener zich ertoe om binnen vijf jaar na de datum van de verwerving van de eengezinswoning of het appartement de niet-energiezuinige eengezinswoning energetisch te renoveren tot minstens energielabel C en het niet-energiezuinige appartement tot minstens energielabel B."},{"id":"e5","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-3936393b4dec9452a70c30a2","versionId":"1458432","versionStart":"2022-12-03","quote":"Tegenover de toekenning van de energetische renovatielening met een bedrag van maximaal 45.000 euro verbindt de ontlener zich ertoe om binnen vijf jaar na de datum van de verwerving van de eengezinswoning of het appartement de niet-energiezuinige eengezinswoning energetisch te renoveren tot minstens energielabel B en het niet-energiezuinige appartement tot minstens energielabel A."},{"id":"e6","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-3936393b4dec9452a70c30a2","versionId":"1458432","versionStart":"2022-12-03","quote":"Tegenover de toekenning van een energetische renovatielening met een bedrag van maximaal 60.000 euro verbindt de ontlener zich ertoe om binnen vijf jaar na de datum van de verwerving van de eengezinswoning de niet-energiezuinige eengezinswoning energetisch te renoveren tot minstens energielabel A."},{"id":"e7","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-3936393b4dec9452a70c30a2","versionId":"1458432","versionStart":"2022-12-03","quote":"Met behoud van de toepassing van de termijn van drie jaar, vermeld in artikel 5.130, tweede lid, legt de ontlener binnen vijf jaar na de datum van de authentieke akte van verwerving van de niet-energiezuinige eengezinswoning of het niet-energiezuinige appartement een nieuw energieprestatiecertificaat voor aan de kredietgever."},{"id":"e8","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-337ca84f75aa468b8a3d124f","versionId":"1458432","versionStart":"2022-12-03","quote":"§ 4. Als de ontlener de voorwaarden, vermeld in paragraaf 3, niet naleeft, is hij op de energetische renovatielening een intrest verschuldigd die gelijk is aan de referentierentevoet bij het aangaan van de lening, vermeld in artikel 5.117, eerste lid, 4°, verhoogd met twee procentpunten."},{"id":"e9","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-337ca84f75aa468b8a3d124f","versionId":"1458432","versionStart":"2022-12-03","quote":"1° 25% als de ontlener zich ertoe heeft verbonden energielabel A te behalen na de grondige energetische renovatie, maar slechts energielabel B heeft behaald, of als de ontlener zich ertoe heeft verbonden energielabel B te behalen na de grondige energetische renovatie, maar slechts energielabel C heeft behaald;\n2° 50% als de ontlener zich ertoe heeft verbonden energielabel A te behalen na de grondige energetische renovatie, maar slechts energielabel C heeft behaald."},{"id":"e10","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-337ca84f75aa468b8a3d124f","versionId":"1458432","versionStart":"2022-12-03","quote":"De kredietgever vordert het genoten voordeel niet terug bij een vervroegde terugbetaling van de lening als gevolg van het overlijden van de ontlener of als gevolg van overmacht."},{"id":"e11","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-1128f5caa89dc491b9e83c8f","versionId":"1458432","versionStart":"2022-12-03","quote":"In afwijking van artikel 5.127 bedraagt de duur van de energetische renovatielening ten hoogste driehonderd maanden."},{"id":"e12","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-1128f5caa89dc491b9e83c8f","versionId":"1458432","versionStart":"2022-12-03","quote":"De duur van de energetische renovatielening is niet langer dan de duur van de lening, vermeld in artikel 5.117, eerste lid, 4°."}],"actor":{"text":"Lender of social loans (kredietgever) and the natural person who borrows (ontlener); the renovation contractor is not addressed.","evidenceIds":["e1","e8"]},"action":{"text":"A borrower who received the interest-free energy renovation loan alongside the social purchase loan carries out the deep energy renovation to the agreed energy label within five years and submits a new EPC. The lender could grant this loan only for purchases with a deed before 1 January 2025.","evidenceIds":["e1","e3","e4","e7","e2"]},"conditions":[{"text":"Only for full ownership of a non-energy-efficient single-family house or flat bought with a social loan by authentic deed after 31 December 2020 and before 1 January 2025.","evidenceIds":["e2"]},{"text":"Loan ceiling and label commitment: up to 30,000 euro for label C (house) or B (flat); up to 45,000 euro for label B (house) or A (flat); up to 60,000 euro for label A (house only).","evidenceIds":["e4","e5","e6"]}],"exceptions":[{"text":"The benefit is not recovered on early repayment because of the borrower's death or force majeure.","evidenceIds":["e10"]},{"text":"Partial recovery only: 25% where label B was reached instead of A, or C instead of B; 50% where label C was reached instead of A.","evidenceIds":["e9"]}],"timing":[{"text":"Renovation within five years of the purchase; new EPC within five years of the authentic deed, without prejudice to the three-year term of art. 5.130.","evidenceIds":["e4","e7"]},{"text":"For a deed of December 2024, the last possible month, these five years end in December 2029.","evidenceIds":["e2","e4","e7"]}],"quantities":[{"text":"0% interest while the conditions are met; on breach, the reference rate plus two percentage points.","evidenceIds":["e3","e8"]},{"text":"Loan duration at most 300 months and not longer than the social purchase loan.","evidenceIds":["e11","e12"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Besluit Vlaamse Codex Wonen van 2021 (SHA-256 01d95548…); art. 5.135/1 is shown in its version from 3 December 2022 (version ID 1458432). Later amendments were not verified.","The deed window (after 31 December 2020 and before 1 January 2025) has closed for new purchases. The text gives no last day for granting a loan for a deed within that window. Arts. 5.117, 5.127 and 5.130 were not read in full.","Relevant to a contractor only as context for a customer's financing; Flie must not tell a customer which label a job will reach or that a loan condition is met. The EPC itself is drawn up by an energy expert under the Energiebesluit, not checked here.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-12-03","evidenceIds":["e2","e3"],"note":"Start of the archived Codex Vlaanderen version of art. 5.135/1. An earlier wording may have applied to loans for deeds from 1 January 2021."},"applicationUntil":{"status":"OPEN_ENDED","note":"The article has no end date. No loan is possible for a deed passed from 1 January 2025, but the duties of existing borrowers and the recovery rules continue."},"verifiedOn":"2026-12-25"}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000015

- inputSha256: `7a4c10dd0c562e1f3544416b7b1955d72452829fb0888de3f134f92725176847`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-0b51862bac06df15f9cb9289 (context), flemish-vlarem-ii-1995/p-9706b9a81ae8469647d98d50 (cited), flemish-vlarem-ii-1995/p-9c51ab8e48cb5b0274cd3b25 (context), flemish-vlarem-ii-1995/p-149e0225adb13bd1ac71d973 (context), flemish-vlarem-ii-1995/p-e441ea997c66d07e30e989d8 (cited), flemish-vlarem-ii-1995/p-7bbafd93063866bf37a58586 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-fce077407baa88e74a356b08 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-0d72c7e08c0708f8aa9ff89c (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-b71f7b37dbcf6dd2d5f21a8f (context), flemish-vlarem-ii-1995/p-f0205d4e3a8188f227d0ee04 (context), flemish-vlarem-ii-1995/p-177ef3b38459a606f3451472 (cited), flemish-vlarem-ii-1995/p-d9bd884cb76ac9a5eb268ef8 (context), flemish-vlarem-ii-1995/p-daba1ad11a1c421daa62aa5a (context), flemish-vlarem-ii-1995/p-f5d820cbdf247c4823fea65f (cited), flemish-vlarem-ii-1995/p-793d3fd5fc485f34c5110bdd (cited), flemish-vlarem-ii-1995/p-b2c6c787eed1d70c7bacdfda (context), flemish-vlarem-ii-1995/p-2b72bd972693470267f7b5a0 (context), flemish-vlarem-ii-1995/p-231bb9ab807d78c21f35c16c (cited), flemish-vlarem-ii-1995/p-5b539a484b5d330c5db0b562 (cited), flemish-vlarem-ii-1995/p-998d2c6ee921c6e952179e6c (context), flemish-vlarem-ii-1995/p-771c269725015a8a314a71e7 (cited), flemish-vlarem-ii-1995/p-cafd1dadd5b56693fbddd637 (context), flemish-vlarem-ii-1995/p-c838b76466f43dc529bb350a (context), flemish-vlarem-ii-1995/p-b9a42b4b6ac6d8f803830a7d (cited), flemish-vlarem-ii-1995/p-1313a067a5d2c7e6b91dfc78 (context), flemish-vlarem-ii-1995/p-48da6d7684e6d9148a1ac489 (cited), flemish-vlarem-ii-1995/p-1d26ed08da7f0a08e7467395 (cited), flemish-vlarem-ii-1995/p-0e691aa47f45e3ccd123aff4 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-60c08c22d6f7ea1d47f31e3d (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-9cc7bd580decffd86f33ddef (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-7c8c3e4088f66bbb9c889cb8 (context), flemish-vlarem-ii-1995/p-4a30d9fa6b37e3d2e557c4bb (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-b0b6ffa160c0c2ee06a933d6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000015","kind":"obligation","title":"VLAREM II art. 5.9.2.1 § 1 (classified animal installations, chapter 5.9): a stable is built of durable and sound materials to a code of good practice, or failing one to the rules of good workmanship, under the supervision of one of the listed qualified professionals, so that environmental nuisance is prevented or limited to the normal neighbourhood burden","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9706b9a81ae8469647d98d50","quote":"§ 1. Een stal dient gebouwd uit duurzame en degelijke materialen overeenkomstig een code van goede praktijk, of bij ontstentenis daarvan volgens de regels van goed vakmanschap, onder het toezicht van een architekt, een ingenieur-architect, een burgerlijk bouwkundig ingenieur, een industrieel ingenieur bouwkunde of een landbouwkundig ingenieur of een bio-ingenieur derwijze dat de hinder voor het leefmilieu wordt voorkomen of beperkt tot de normale burenlast."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e441ea997c66d07e30e989d8","versionStart":"2022-11-26","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in de sub-rubrieken 9.1, 9.2, 9.3, 9.4, 9.5, 9.6, 9.7, 9.8 en 9.9 van de indelingslijst alsmede op de opslagplaatsen van dierlijke mest bedoeld in subrubriek 28.2 van de indelingslijst die zijn gehecht aan voormelde inrichtingen."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-0d72c7e08c0708f8aa9ff89c","quote":"5.9.2.1. (... - ...)"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-177ef3b38459a606f3451472","versionStart":"2017-02-23","quote":"dienen de bestaande stallen en mestopslagplaatsen binnen een termijn van 1 jaar vanaf de datum van inwerkingtreding van dit besluit te voldoen aan de voorwaarden bepaald in artikel 5.9.2.1., § 3, 5.9.2.2. § 1, 2 en 4 en 5.9.2.3., § 1 en in de afdelingen 5.9.7. tot en met 5.9.9. van dit besluit."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f5d820cbdf247c4823fea65f","versionStart":"2017-02-23","quote":"§ 2. Voor nieuwe inrichtingen gelden ze onmiddellijk."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-793d3fd5fc485f34c5110bdd","versionStart":"2017-02-23","quote":"§ 3. Voor bestaande inrichtingen en veranderingen aan bestaande inrichtingen gelden ze overeenkomstig de overgangsbepalingen in Hoofdstuk 3.2. van dit deel, of overeenkomstig de daarvan afwijkende bepalingen in de delen 4 en 5 van dit besluit."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-231bb9ab807d78c21f35c16c","versionStart":"2017-02-23","quote":"§ 2. De voorwaarden uit lopende vergunningen die strenger zijn dan de voorschriften van dit besluit blijven onverminderd van kracht voor de duur van de lopende vergunning."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5b539a484b5d330c5db0b562","versionStart":"2017-02-23","quote":"§ 3. Zijn (bepaalde) voorwaarden uit lopende vergunningen minder streng dan de voorschriften van dit besluit, dan dienen de strengere voorschriften van dit besluit, en de eventuele bijkomende voorschriften ervan, nageleefd met ingang van 1 januari 1996 behalve voor de hierna bepaalde voorschriften, die van toepassing zijn vanaf:\na) ...\nb) 1 januari 1999 voor de door dit besluit voor nieuwe inrichtingen voorgeschreven emissie- of constructienormen, andere dan onder a vermelde, wanneer geen specifieke regelingen voor bestaande inrichtingen zijn vastgesteld;\nc) 1 januari 1997 voor de door dit besluit voor bestaande inrichtingen voorgeschreven specifieke emissiegrenswaarden; deze voor bestaande inrichtingen geldende normen blijven van toepassing, tot de desbetreffende inrichting door een nieuwe wordt vervangen, ongeacht eventuele tussentijdse hernieuwing van de vergunning maar onverminderd de bevoegdheid van de vergunningverlenende overheid om de vergunningsvoorwaarden te wijzigen.\n(In afwijking van artikel 3.2.1.2, § 3, en tenzij anders vermeld in de desbetreffende bepalingen moeten bestaande inrichtingen aan de strengere en bijkomende voorschriften die door het B.V.R. 19 januari 1999 aan dit besluit worden toegevoegd, voldoen:\n1° vanaf 1 januari 2003 voor de strengere of bijkomende voorschriften die emissie- of constructienormen betreffen;\n2° vanaf 1 januari 2000 voor de strengere of bijkomende voorschriften die geen emissie- of constructienormen betreffen;\nzie: B.V.R. 19 januari 1999, art. 301, B.S., 31 maart 1999)"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-771c269725015a8a314a71e7","versionStart":"2017-02-23","quote":"§ 5. De bepalingen van de paragrafen 1 tot en met 4 zijn van overeenkomstige toepassing op de meldingsplichtige inrichtingen."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b9a42b4b6ac6d8f803830a7d","versionStart":"2012-03-31","quote":"Met behoud van de afwijkende regeling inzake toepassing van de inplantingsregels, vermeld in artikel 3.2.1.1 en 3.2.2.2, gelden de overgangsbepalingen voor bestaande inrichtingen, vermeld in afdeling 3.2.1, niet voor onderdelen van een inrichting die na 1 januari 1993 bij een bestaande inrichting werden of worden gevoegd, ongeacht de grootte ervan."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1d26ed08da7f0a08e7467395","versionStart":"2026-11-03","versionEnd":"2026-12-10","quote":"- \"bestaande ingedeelde inrichting\": tenzij anders in de bepalingen (met inbegrip van de andere definities) van dit besluit vermeld, de ingedeelde inrichtingen of onderdelen van ingedeelde inrichtingen:\n- waarvoor de exploitatie op 1 januari 1993 was vergund, of waarvoor vóór 1 september 1991 een vergunningsaanvraag is ingedien;\n- of, die op 1 januari 1993 in bedrijf zijn gesteld, vóór 1 september 1991 niet vergunningsplichtig waren, en waarvoor voor 1 maart 1993 een vergunningsaanvraag is ingediend;\n- of, wanneer het in de derde klasse ingedeelde inrichtingen betreft, die op 1 januari 1993 in bedrijf zijn gesteld en waarvoor de melding gebeurde voor 1 maart 1993;\n- of, die op 1 januari 1993 niet ingedeeld waren, en het tengevolge een wijziging van of aanvulling op de indelingslijst nadien wel werden of worden, en die op dat ogenblik reeds in uitbating of gebruik waren of zijn."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-9cc7bd580decffd86f33ddef","versionStart":"2026-12-12","quote":"- \"bestaande ingedeelde inrichting\": tenzij anders in de bepalingen (met inbegrip van de andere definities) van dit besluit vermeld, de ingedeelde inrichtingen of onderdelen van ingedeelde inrichtingen:\n- waarvoor de exploitatie op 1 januari 1993 was vergund, of waarvoor vóór 1 september 1991 een vergunningsaanvraag is ingedien;\n- of, die op 1 januari 1993 in bedrijf zijn gesteld, vóór 1 september 1991 niet vergunningsplichtig waren, en waarvoor voor 1 maart 1993 een vergunningsaanvraag is ingediend;\n- of, wanneer het in de derde klasse ingedeelde inrichtingen betreft, die op 1 januari 1993 in bedrijf zijn gesteld en waarvoor de melding gebeurde voor 1 maart 1993;\n- of, die op 1 januari 1993 niet ingedeeld waren, en het tengevolge een wijziging van of aanvulling op de indelingslijst nadien wel werden of worden, en die op dat ogenblik reeds in uitbating of gebruik waren of zijn."},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-48da6d7684e6d9148a1ac489","versionStart":"2026-11-03","versionEnd":"2026-12-10","quote":"- \"code van goede praktijk\": geschreven en publiek toegankelijke regels met betrekking tot de bouw, het transport, het plaatsen, het uitbaten, het onderhouden en het eventueel ontmantelen van een inrichting of een onderdeel ervan, met inbegrip van de toepasselijke productnormen en de bij de betrokken beroepscategorieën algemeen aanvaarde regels van goed vakmanschap.\nWorden in elk geval beschouwd als code van goede praktijk:\na. de toepasselijke bepalingen in de Belgische wetten, decreten en besluiten,\nb. de Belgische normen,\nc. de normen uitgegeven door het Comité Européen de Normalisation (C.E.N.),\nd. de normen uitgegeven door de Vlaamse Instelling voor Technologisch Onderzoek (VITO),\ne. de normen uitgegeven door de International Organisation for Standardisation (I.S.O.),\nf. de regels uitgegeven door de erkende controle-instellingen of de milieudeskundigen, erkend in de toepasselijke disciplines,\ng. de regels uitgegeven door de constructeurs of verdelers van installaties of onderdelen ervan;\nin geval van onderlinge tegenstrijdigheden is bovenvermelde volgorde bepalend;"},{"id":"e14","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-60c08c22d6f7ea1d47f31e3d","versionStart":"2026-12-12","quote":"- \"code van goede praktijk\": geschreven en publiek toegankelijke regels met betrekking tot de bouw, het transport, het plaatsen, het uitbaten, het onderhouden en het eventueel ontmantelen van een inrichting of een onderdeel ervan, met inbegrip van de toepasselijke productnormen en de bij de betrokken beroepscategorieën algemeen aanvaarde regels van goed vakmanschap.\nWorden in elk geval beschouwd als code van goede praktijk:\na. de toepasselijke bepalingen in de Belgische wetten, decreten en besluiten,\nb. de Belgische normen,\nc. de normen uitgegeven door het Comité Européen de Normalisation (C.E.N.),\nd. de normen uitgegeven door de Vlaamse Instelling voor Technologisch Onderzoek (VITO),\ne. de normen uitgegeven door de International Organisation for Standardisation (I.S.O.),\nf. de regels uitgegeven door de erkende controle-instellingen of de milieudeskundigen, erkend in de toepasselijke disciplines,\ng. de regels uitgegeven door de constructeurs of verdelers van installaties of onderdelen ervan;\nin geval van onderlinge tegenstrijdigheden is bovenvermelde volgorde bepalend;"}],"actor":{"text":"Operator of a classified animal installation covered by chapter 5.9. The paragraph names no addressee; the operator is inferred from the nature of VLAREM II operating conditions. Builders and supervising professionals are not named as addressees.","evidenceIds":["e1","e2"]},"action":{"text":"Have a stable built of durable and sound materials in accordance with a code of good practice or, where there is none, the rules of good workmanship, under the supervision of an architect, an engineer-architect, a civil construction engineer (burgerlijk bouwkundig ingenieur), an industrial engineer in construction (industrieel ingenieur bouwkunde), an agricultural engineer (landbouwkundig ingenieur) or a bio-engineer, in such a way that nuisance to the environment is prevented or limited to the normal neighbourhood burden (normale burenlast).","evidenceIds":["e1"]},"conditions":[{"text":"Chapter 5.9 applies to installations of subrubrics 9.1 to 9.9 of the classification list and to stores of animal manure of subrubric 28.2 that are attached to them (art. 5.9.1.1, version from 26 November 2022).","evidenceIds":["e2"]},{"text":"Code of good practice (art. 1.1.2): written rules, accessible to the public, on the construction, transport, placing, operation, maintenance and possible dismantling of an installation or part of it, including the applicable product standards and the rules of good workmanship generally accepted in the trades concerned. These always count as such, and if they contradict each other this order decides: (a) the applicable provisions of Belgian laws, decrees and orders; (b) Belgian standards; (c) CEN standards; (d) VITO standards; (e) ISO standards; (f) rules issued by the recognised inspection bodies or by environmental experts recognised in the relevant disciplines; (g) rules issued by the manufacturers or distributors of installations or parts. The rules of good workmanship apply on their own only where there is no such code.","evidenceIds":["e1","e13","e14"]},{"text":"Existing installation, for the transitional rules (see timing): art. 1.1.2 counts as existing, unless the decree provides otherwise: an installation permitted on 1 January 1993 or with a permit application filed before 1 September 1991; one operating on 1 January 1993 that needed no permit before 1 September 1991 and for which an application was filed before 1 March 1993; a class 3 installation operating on 1 January 1993 and notified before 1 March 1993; and one that was not classified on 1 January 1993, became classified later through a change of the list and was already operating at that moment.","evidenceIds":["e11","e12"]}],"timing":[{"text":"The archived Codex lists art. 5.9.2.1 as one version without a recorded start or end date ('(... - ...)'), still listed in the copy with the versions in force on 13 December 2026. Since when this wording applies is not recorded; the start date of this record is a later, safe date.","evidenceIds":["e1","e3"]},{"text":"New and existing installations: VLAREM II applies to new installations immediately (art. 3.1.1, § 2). To existing installations it applies under the transitional rules of chapter 3.2 or under deviating provisions of its parts 4 and 5 (art. 3.1.1, § 3). Where conditions of a running permit are less strict than VLAREM II, its stricter and additional rules apply from 1 January 1996, but emission or construction standards that it prescribes for new installations apply from 1 January 1999 where no specific arrangement for existing installations is laid down. Stricter conditions of a running permit stay in force while that permit runs. Existing installations had to meet the stricter or additional rules added by the decree of 19 January 1999 from 1 January 2003 for emission or construction standards and from 1 January 2000 for other rules, unless otherwise provided (art. 3.2.1.2, §§ 2 and 3; § 5 extends these rules to installations that only need a notification). All these dates have passed. Parts added to an existing installation after 1 January 1993 do not share these transitional rules (art. 3.2.2.1).","evidenceIds":["e5","e6","e7","e8","e9","e10"]},{"text":"Chapter 5.9 also has its own transition: art. 5.9.10.1 (version from 23 February 2017) gives existing stables and manure stores one year from the entry into force of the decree to meet art. 5.9.2.1 § 3 and other listed provisions; it does not list § 1. The text does not settle whether this is a deviating or specific arrangement that leaves § 1 out for existing stables, or whether the general dates of art. 3.2.1.2, § 3, apply to § 1. Because this is open, do not assume an exemption for older stables.","evidenceIds":["e4","e6","e8"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (Flemish government decree of 1 June 1995). The text of art. 5.9.2.1 is identical in the archived copy with the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13). The Belgian Official Gazette text was not archived and not compared, so wording and dates rest on the publisher.","Art. 5.9.1.2 (version from 1 March 2009), in the scope section of chapter 5.9, is archived only as '...'; its content is unknown and may limit or extend the scope.","Not every stable is classified: rubric 9 sets its own animal numbers and rubric 28.2 excludes some storage of solid manure on farmland (annex 1 in the copy of 13 December 2026, p-0d454e3acd2dd706f556b876 and p-b5901fb5180ea7e05a06eb67). Rules for stables that are not classified were not checked.","The article names no specific code of good practice for stables (art. 1.1.2 only defines the term, see the conditions) and does not say who must arrange the supervision; no such code was read.","§§ 2 and 3 of the article (manure-tight solid floors; no overflows or diversion channels) are separate records: lk-7016b71a-2f4a-42a2-af92-000000000016 and lk-7016b71a-2f4a-42a2-af92-000000000017.","LR5 improvement 2026-12-25: actor and condition limited to chapter 5.9, the six supervising qualifications and the nuisance purpose stated, 'covered' stable removed, missing transition for existing stables noted, title and version note corrected.","The register link (water management and groundwater extraction) is inherited from the original research and does not describe this subject; no better register entry was chosen.","Research proposition only; empty arrays do not establish the absence of conditions. Whether an installation is classified, its permit conditions and later changes must be checked before use. Not legal advice and no executable rule.","The archive does not show whether § 1 was in VLAREM II from the start or was added by the decree of 19 January 1999, nor does it say whether § 1 is a construction standard; so which of the general transition dates applied is not settled. All of them have passed.","LR7 improvement 2026-12-26: the general transition for existing installations, their definition and the definition of code of good practice are added; the statement that the text is silent on older stables is removed; the start date moves to that of art. 1.1.2."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e13","e11","e2"],"note":"Later than strictly necessary: start of the oldest archived version of VLAREM II art. 1.1.2, which defines code of good practice and existing installation. The scope article 5.9.1.1 is archived from 26 November 2022 and the general transition from 31 March 2012 and 23 February 2017. Art. 5.9.2.1 itself has no printed start date and appears to be older; that is an inference, not a recorded date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text (Codex Vlaanderen copy of 13 December 2026); later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000016

- inputSha256: `8ea36e09f58938845e1b715d1eaa9ddc7ba0f57b000c240468498f936d5b0a03`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-9706b9a81ae8469647d98d50 (context), flemish-vlarem-ii-1995/p-9c51ab8e48cb5b0274cd3b25 (cited), flemish-vlarem-ii-1995/p-d728504d920e414c530ce438 (context), flemish-vlarem-ii-1995/p-149e0225adb13bd1ac71d973 (context), flemish-vlarem-ii-1995/p-e441ea997c66d07e30e989d8 (cited), flemish-vlarem-ii-1995/p-7bbafd93063866bf37a58586 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-fce077407baa88e74a356b08 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-0d72c7e08c0708f8aa9ff89c (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-b71f7b37dbcf6dd2d5f21a8f (context), flemish-vlarem-ii-1995/p-f0205d4e3a8188f227d0ee04 (context), flemish-vlarem-ii-1995/p-177ef3b38459a606f3451472 (cited), flemish-vlarem-ii-1995/p-d9bd884cb76ac9a5eb268ef8 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-250105fbd372b82b61d3b7f1 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-2d8611463e548640f87050fb (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-2c8828b4eef2965779fa72f3 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-d5e59bf2a03207531bb665cd (context), flemish-vlarem-ii-1995/p-f85245b462920e9390f2f163 (context), flemish-vlarem-ii-1995/p-e032e7321bad36f5c8cb80d8 (cited), flemish-vlarem-ii-1995/p-1587211e3bc08e95ea1b1d77 (context), flemish-vlarem-ii-1995/p-daba1ad11a1c421daa62aa5a (context), flemish-vlarem-ii-1995/p-f5d820cbdf247c4823fea65f (cited), flemish-vlarem-ii-1995/p-793d3fd5fc485f34c5110bdd (cited), flemish-vlarem-ii-1995/p-b2c6c787eed1d70c7bacdfda (context), flemish-vlarem-ii-1995/p-2b72bd972693470267f7b5a0 (context), flemish-vlarem-ii-1995/p-231bb9ab807d78c21f35c16c (cited), flemish-vlarem-ii-1995/p-5b539a484b5d330c5db0b562 (cited), flemish-vlarem-ii-1995/p-998d2c6ee921c6e952179e6c (context), flemish-vlarem-ii-1995/p-771c269725015a8a314a71e7 (cited), flemish-vlarem-ii-1995/p-cafd1dadd5b56693fbddd637 (context), flemish-vlarem-ii-1995/p-c838b76466f43dc529bb350a (context), flemish-vlarem-ii-1995/p-b9a42b4b6ac6d8f803830a7d (cited), flemish-vlarem-ii-1995/p-1313a067a5d2c7e6b91dfc78 (context), flemish-vlarem-ii-1995/p-48da6d7684e6d9148a1ac489 (context), flemish-vlarem-ii-1995/p-1d26ed08da7f0a08e7467395 (cited), flemish-vlarem-ii-1995/p-0e691aa47f45e3ccd123aff4 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-60c08c22d6f7ea1d47f31e3d (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-9cc7bd580decffd86f33ddef (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-7c8c3e4088f66bbb9c889cb8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000016","kind":"obligation","title":"VLAREM II art. 5.9.2.1 § 2 (classified animal installations, chapter 5.9): the solid floors of a stable are of hardened material and manure-tight, with a manure-resistant sealing layer where needed, and slope so that manure, slurry or rinse water drains off easily","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9c51ab8e48cb5b0274cd3b25","quote":"§ 2. De volle vloeren van een stal zijn uitgevoerd in verhard materiaal. Ze moeten mestdicht zijn. Indien nodig dient de mestdichtheid verzekerd te worden door een mestbestendige afdichtingslaag. Deze vloeren hellen af teneinde een gemakkelijke afvoer van mest, mengmest of spoelwaters te verzekeren."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e441ea997c66d07e30e989d8","versionStart":"2022-11-26","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in de sub-rubrieken 9.1, 9.2, 9.3, 9.4, 9.5, 9.6, 9.7, 9.8 en 9.9 van de indelingslijst alsmede op de opslagplaatsen van dierlijke mest bedoeld in subrubriek 28.2 van de indelingslijst die zijn gehecht aan voormelde inrichtingen."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-0d72c7e08c0708f8aa9ff89c","quote":"5.9.2.1. (... - ...)"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-177ef3b38459a606f3451472","versionStart":"2017-02-23","quote":"dienen de bestaande stallen en mestopslagplaatsen binnen een termijn van 1 jaar vanaf de datum van inwerkingtreding van dit besluit te voldoen aan de voorwaarden bepaald in artikel 5.9.2.1., § 3, 5.9.2.2. § 1, 2 en 4 en 5.9.2.3., § 1 en in de afdelingen 5.9.7. tot en met 5.9.9. van dit besluit."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-2d8611463e548640f87050fb","versionStart":"2026-12-12","quote":"Definities dieren/opslag mest (hoofdstuk 5.9 en 5.28):"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-2c8828b4eef2965779fa72f3","versionStart":"2026-12-12","quote":"26° mestdicht: met een zodanig kleine doorlatendheid ten opzichte van dierlijke mest of andere meststoffen dat verontreiniging van bodem, grond- en oppervlaktewater is uitgesloten;"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e032e7321bad36f5c8cb80d8","versionStart":"2026-11-03","versionEnd":"2026-12-10","quote":"26° mestdicht: met een zodanig kleine doorlatendheid ten opzichte van dierlijke mest of andere meststoffen dat verontreiniging van bodem, grond- en oppervlaktewater is uitgesloten;"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f5d820cbdf247c4823fea65f","versionStart":"2017-02-23","quote":"§ 2. Voor nieuwe inrichtingen gelden ze onmiddellijk."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-793d3fd5fc485f34c5110bdd","versionStart":"2017-02-23","quote":"§ 3. Voor bestaande inrichtingen en veranderingen aan bestaande inrichtingen gelden ze overeenkomstig de overgangsbepalingen in Hoofdstuk 3.2. van dit deel, of overeenkomstig de daarvan afwijkende bepalingen in de delen 4 en 5 van dit besluit."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-231bb9ab807d78c21f35c16c","versionStart":"2017-02-23","quote":"§ 2. De voorwaarden uit lopende vergunningen die strenger zijn dan de voorschriften van dit besluit blijven onverminderd van kracht voor de duur van de lopende vergunning."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5b539a484b5d330c5db0b562","versionStart":"2017-02-23","quote":"§ 3. Zijn (bepaalde) voorwaarden uit lopende vergunningen minder streng dan de voorschriften van dit besluit, dan dienen de strengere voorschriften van dit besluit, en de eventuele bijkomende voorschriften ervan, nageleefd met ingang van 1 januari 1996 behalve voor de hierna bepaalde voorschriften, die van toepassing zijn vanaf:\na) ...\nb) 1 januari 1999 voor de door dit besluit voor nieuwe inrichtingen voorgeschreven emissie- of constructienormen, andere dan onder a vermelde, wanneer geen specifieke regelingen voor bestaande inrichtingen zijn vastgesteld;\nc) 1 januari 1997 voor de door dit besluit voor bestaande inrichtingen voorgeschreven specifieke emissiegrenswaarden; deze voor bestaande inrichtingen geldende normen blijven van toepassing, tot de desbetreffende inrichting door een nieuwe wordt vervangen, ongeacht eventuele tussentijdse hernieuwing van de vergunning maar onverminderd de bevoegdheid van de vergunningverlenende overheid om de vergunningsvoorwaarden te wijzigen.\n(In afwijking van artikel 3.2.1.2, § 3, en tenzij anders vermeld in de desbetreffende bepalingen moeten bestaande inrichtingen aan de strengere en bijkomende voorschriften die door het B.V.R. 19 januari 1999 aan dit besluit worden toegevoegd, voldoen:\n1° vanaf 1 januari 2003 voor de strengere of bijkomende voorschriften die emissie- of constructienormen betreffen;\n2° vanaf 1 januari 2000 voor de strengere of bijkomende voorschriften die geen emissie- of constructienormen betreffen;\nzie: B.V.R. 19 januari 1999, art. 301, B.S., 31 maart 1999)"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-771c269725015a8a314a71e7","versionStart":"2017-02-23","quote":"§ 5. De bepalingen van de paragrafen 1 tot en met 4 zijn van overeenkomstige toepassing op de meldingsplichtige inrichtingen."},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b9a42b4b6ac6d8f803830a7d","versionStart":"2012-03-31","quote":"Met behoud van de afwijkende regeling inzake toepassing van de inplantingsregels, vermeld in artikel 3.2.1.1 en 3.2.2.2, gelden de overgangsbepalingen voor bestaande inrichtingen, vermeld in afdeling 3.2.1, niet voor onderdelen van een inrichting die na 1 januari 1993 bij een bestaande inrichting werden of worden gevoegd, ongeacht de grootte ervan."},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1d26ed08da7f0a08e7467395","versionStart":"2026-11-03","versionEnd":"2026-12-10","quote":"- \"bestaande ingedeelde inrichting\": tenzij anders in de bepalingen (met inbegrip van de andere definities) van dit besluit vermeld, de ingedeelde inrichtingen of onderdelen van ingedeelde inrichtingen:\n- waarvoor de exploitatie op 1 januari 1993 was vergund, of waarvoor vóór 1 september 1991 een vergunningsaanvraag is ingedien;\n- of, die op 1 januari 1993 in bedrijf zijn gesteld, vóór 1 september 1991 niet vergunningsplichtig waren, en waarvoor voor 1 maart 1993 een vergunningsaanvraag is ingediend;\n- of, wanneer het in de derde klasse ingedeelde inrichtingen betreft, die op 1 januari 1993 in bedrijf zijn gesteld en waarvoor de melding gebeurde voor 1 maart 1993;\n- of, die op 1 januari 1993 niet ingedeeld waren, en het tengevolge een wijziging van of aanvulling op de indelingslijst nadien wel werden of worden, en die op dat ogenblik reeds in uitbating of gebruik waren of zijn."},{"id":"e15","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-9cc7bd580decffd86f33ddef","versionStart":"2026-12-12","quote":"- \"bestaande ingedeelde inrichting\": tenzij anders in de bepalingen (met inbegrip van de andere definities) van dit besluit vermeld, de ingedeelde inrichtingen of onderdelen van ingedeelde inrichtingen:\n- waarvoor de exploitatie op 1 januari 1993 was vergund, of waarvoor vóór 1 september 1991 een vergunningsaanvraag is ingedien;\n- of, die op 1 januari 1993 in bedrijf zijn gesteld, vóór 1 september 1991 niet vergunningsplichtig waren, en waarvoor voor 1 maart 1993 een vergunningsaanvraag is ingediend;\n- of, wanneer het in de derde klasse ingedeelde inrichtingen betreft, die op 1 januari 1993 in bedrijf zijn gesteld en waarvoor de melding gebeurde voor 1 maart 1993;\n- of, die op 1 januari 1993 niet ingedeeld waren, en het tengevolge een wijziging van of aanvulling op de indelingslijst nadien wel werden of worden, en die op dat ogenblik reeds in uitbating of gebruik waren of zijn."}],"actor":{"text":"Operator of a classified animal installation covered by chapter 5.9. The paragraph names no addressee; the operator is inferred from the nature of VLAREM II operating conditions. Builders and supervising professionals are not named as addressees.","evidenceIds":["e1","e2"]},"action":{"text":"Make the solid floors (volle vloeren) of a stable of hardened material and manure-tight; where needed, ensure the manure-tightness by a manure-resistant sealing layer; make these floors slope so that manure, slurry (mengmest) or rinse water drains off easily.","evidenceIds":["e1"]},"conditions":[{"text":"Chapter 5.9 applies to installations of subrubrics 9.1 to 9.9 of the classification list and to stores of animal manure of subrubric 28.2 that are attached to them (art. 5.9.1.1, version from 26 November 2022).","evidenceIds":["e2"]},{"text":"Manure-tight (mestdicht) is defined for chapters 5.9 and 5.28 as having so low a permeability to animal manure or other fertilisers that pollution of soil, groundwater and surface water is excluded (art. 1.1.2, definitions for animals and manure storage, 26°).","evidenceIds":["e5","e6","e7"]},{"text":"Existing installation, for the transitional rules (see timing): art. 1.1.2 counts as existing, unless the decree provides otherwise: an installation permitted on 1 January 1993 or with a permit application filed before 1 September 1991; one operating on 1 January 1993 that needed no permit before 1 September 1991 and for which an application was filed before 1 March 1993; a class 3 installation operating on 1 January 1993 and notified before 1 March 1993; and one that was not classified on 1 January 1993, became classified later through a change of the list and was already operating at that moment.","evidenceIds":["e14","e15"]}],"timing":[{"text":"The archived Codex lists art. 5.9.2.1 as one version without a recorded start or end date ('(... - ...)'), still listed in the copy with the versions in force on 13 December 2026. Since when this wording applies is not recorded; the start date of this record is a later, safe date.","evidenceIds":["e1","e3"]},{"text":"New and existing installations: VLAREM II applies to new installations immediately (art. 3.1.1, § 2). To existing installations it applies under the transitional rules of chapter 3.2 or under deviating provisions of its parts 4 and 5 (art. 3.1.1, § 3). Where conditions of a running permit are less strict than VLAREM II, its stricter and additional rules apply from 1 January 1996, but emission or construction standards that it prescribes for new installations apply from 1 January 1999 where no specific arrangement for existing installations is laid down. Stricter conditions of a running permit stay in force while that permit runs. Existing installations had to meet the stricter or additional rules added by the decree of 19 January 1999 from 1 January 2003 for emission or construction standards and from 1 January 2000 for other rules, unless otherwise provided (art. 3.2.1.2, §§ 2 and 3; § 5 extends these rules to installations that only need a notification). All these dates have passed. Parts added to an existing installation after 1 January 1993 do not share these transitional rules (art. 3.2.2.1).","evidenceIds":["e8","e9","e10","e11","e12","e13"]},{"text":"Chapter 5.9 also has its own transition: art. 5.9.10.1 (version from 23 February 2017) gives existing stables and manure stores one year from the entry into force of the decree to meet art. 5.9.2.1 § 3 and other listed provisions; it does not list § 2. The text does not settle whether this is a deviating or specific arrangement that leaves § 2 out for existing stables, or whether the general dates of art. 3.2.1.2, § 3, apply to § 2. Because this is open, do not assume an exemption for older stables.","evidenceIds":["e4","e9","e11"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (Flemish government decree of 1 June 1995). The text of art. 5.9.2.1 is identical in the archived copy with the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13). The Belgian Official Gazette text was not archived and not compared, so wording and dates rest on the publisher.","Art. 5.9.1.2 (version from 1 March 2009), in the scope section of chapter 5.9, is archived only as '...'; its content is unknown and may limit or extend the scope.","Not every stable is classified: rubric 9 sets its own animal numbers and rubric 28.2 excludes some storage of solid manure on farmland (annex 1 in the copy of 13 December 2026, p-0d454e3acd2dd706f556b876 and p-b5901fb5180ea7e05a06eb67). Rules for stables that are not classified were not checked.","The paragraph covers solid floors only; other floor types (such as slatted floors) are not addressed by it.","§§ 1 and 3 of the article (building materials and supervision; no overflows or diversion channels) are separate records: lk-7016b71a-2f4a-42a2-af92-000000000015 and lk-7016b71a-2f4a-42a2-af92-000000000017.","LR5 improvement 2026-12-25: actor and condition limited to chapter 5.9, the definition of manure-tight, the conditional sealing layer and the drained liquids stated, missing transition for existing stables noted, title and version note corrected.","The register link (water management and groundwater extraction) is inherited from the original research and does not describe this subject; no better register entry was chosen.","Research proposition only; empty arrays do not establish the absence of conditions. Whether an installation is classified, its permit conditions and later changes must be checked before use. Not legal advice and no executable rule.","The archive does not show whether § 2 was in VLAREM II from the start or was added by the decree of 19 January 1999, nor does it say whether § 2 is a construction standard; so which of the general transition dates applied is not settled. All of them have passed.","LR7 improvement 2026-12-26: the general transition for existing installations and their definition are added; the statement that the text is silent on older stables is removed."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e7","e2"],"note":"Later than strictly necessary: start of the oldest archived version of VLAREM II art. 1.1.2, which defines manure-tight. The scope article 5.9.1.1 is archived from 26 November 2022. Art. 5.9.2.1 itself has no printed start date and appears to be older; that is an inference, not a recorded date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text (Codex Vlaanderen copy of 13 December 2026); later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-8751857c-1324-44b2-ab4f-0d3d19aea378

- inputSha256: `47d8a3ab1db2499a275ad475666f039b0388851a598cdf140799cd1dc8b49c6c`
- dependencyDigests: `{}`
- passages: flemish-energy-premiums-ministerial-decree-2022-05-20/p-e184a5b1c8e5234db390731e (context), flemish-energy-premiums-ministerial-decree-2022-05-20/p-7cdb8370cb6fee163447277f (cited), flemish-energy-premiums-ministerial-decree-2022-05-20/p-b05cc8705d70beacb6c51f8f (cited), flemish-energy-premiums-ministerial-decree-2022-05-20/p-3aa2cbd231975e303c7fdc98 (cited), flemish-energy-premiums-ministerial-decree-2022-05-20/p-7b0c95757707b118b55623ef (cited), flemish-energy-premiums-ministerial-decree-2022-05-20/p-691ce4e670ac16b0c322dd9a (cited), flemish-energy-premiums-ministerial-decree-2022-05-20/p-cd29037bd9872a7456e34f8e (context), flemish-energy-premiums-ministerial-decree-2022-05-20/p-85aa32abeb9eed0bf289e596 (context), flemish-energy-premiums-ministerial-decree-2022-05-20/p-1b6870d6ae7d8452326ccb70 (cited), flemish-energy-premiums-ministerial-decree-2022-05-20/p-b670569378bf5169617d2c78 (cited), flemish-energy-premiums-ministerial-decree-2022-05-20/p-e1c7c5b5ac0ea440af1c2759 (context), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-d69db01ba6b96239a6a25c2f (context), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-56b1af6a0d609d6b5c4022f2 (cited), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-366ffa492b817df8c66ea865 (cited), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-46afd83410b5a3d2fc87313c (cited), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-ac4ba102efbf7ce21290d173 (context), flemish-energy-premiums-amendment-ministerial-decree-2024-04-15/p-e08aaae5e9c833ef840dcde3 (context), flemish-energy-premiums-amendment-ministerial-decree-2024-04-15/p-c14017dfad418b0fa86ae148 (cited), flemish-energy-premiums-amendment-ministerial-decree-2024-04-15/p-3fcb11d03e76e14679ede163 (context), flemish-energy-premiums-amendment-ministerial-decree-2024-04-15/p-84b6c25ce6ec732945340123 (cited), flemish-energy-premiums-amendment-ministerial-decree-2024-04-15/p-2f359b24198a90836dcdd65b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8751857c-1324-44b2-ab4f-0d3d19aea378","kind":"obligation","title":"Ministerial decree of 20 May 2022 on energy-premium technical requirements, art. 2, 1° to 5°, historical rule only for premium applications filed from 1 July 2022 to 30 June 2025: technical rules and contractor-attestation contents for roof or attic-floor, cavity-wall, exterior-wall (outside and inside) and floor or basement-ceiling insulation, including for cavities a width of at least 50 mm, full filling, lambda at most 0.065 W/m.K and compliance with the STS, no premium for shared walls, and for interior wall insulation the architect or certified-contractor declaration","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-7cdb8370cb6fee163447277f","quote":"a) de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag mag niet mee worden verrekend om aan de minimumeis te komen;"},{"id":"e2","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-7cdb8370cb6fee163447277f","quote":"het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken"},{"id":"e3","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-b05cc8705d70beacb6c51f8f","quote":"a) de spouw heeft een minimale breedte van 50 millimeter;\nb) de volledige spouwbreedte moet worden opgevuld met het isolatiemateriaal;\nc) de lambdawaarde van het gebruikte isolatiemateriaal mag hoogstens 0,065 W/m.K bedragen;"},{"id":"e4","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-3aa2cbd231975e303c7fdc98","quote":"e) het isoleren van gemeenschappelijke muren, in het geval van een halfopen of gesloten bebouwing, komt niet in aanmerking;"},{"id":"e5","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-7b0c95757707b118b55623ef","quote":"10) een verklaring dat de werkzaamheden werden begeleid door een architect die ingeschreven is in de tabel van de Orde van Architecten en die een controletaak uitoefent op de werkzaamheden alsook het stamnummer van de begeleidende architect dan wel een verklaring dat het plaatsen van de isolatiematerialen werd uitgevoerd door een aannemer waarvan op het ogenblik van de uitvoering minstens de zaakvoerder of een werknemer beschikt over een certificaat van bekwaamheid, als vermeld in artikel 8.5.1, § 1, 8"},{"id":"e6","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-691ce4e670ac16b0c322dd9a","quote":"c) de premie wordt berekend op basis van de vloeroppervlakte of kelderplafondoppervlakte die met het nieuw aangekochte isolatiemateriaal werd ge"},{"id":"e7","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-1b6870d6ae7d8452326ccb70","quote":"Het Vlaams Energie en Klimaatagentschap kan richtlijnen bepalen betreffende de invulling van de in dit besluit vervatte technische vereisten"},{"id":"e8","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-b670569378bf5169617d2c78","quote":"Art. 5. Dit besluit treedt in werking op 1 juli 2022."},{"id":"e9","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-b05cc8705d70beacb6c51f8f","quote":"h) de gebruikte materialen, plaatsingstechnieken en plaatsers moeten volledig voldoen aan de STS, vermeld in artikel 1, 1"},{"id":"e10","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-56b1af6a0d609d6b5c4022f2","quote":"gewijzigd bij het ministerieel besluit van 29 juni 2022 en het ministerieel besluit van 15 april 2024, wordt opgeheven."},{"id":"e11","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-46afd83410b5a3d2fc87313c","quote":"Art. 8. Dit besluit treedt in werking op 1 juli 2025."},{"id":"e12","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-366ffa492b817df8c66ea865","quote":"blijven van toepassing op de premie-aanvragen die zijn aangevraagd voor 1 juli 2025."},{"id":"e13","sourceId":"flemish-energy-premiums-amendment-ministerial-decree-2024-04-15","passageId":"p-c14017dfad418b0fa86ae148","quote":"Art. 6. In artikel 4 van hetzelfde besluit, wordt tussen de zinsnede \"6.4.1/1/1,\" en de zinsnede \"6.4.1/5\" de zinsnede \"6.4.1/1/4,\" ingevoegd."},{"id":"e14","sourceId":"flemish-energy-premiums-amendment-ministerial-decree-2024-04-15","passageId":"p-84b6c25ce6ec732945340123","quote":"Art. 8. Artikel 1, 2, 5 en 6 treden in werking op 1 januari 2025."},{"id":"e15","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-b05cc8705d70beacb6c51f8f","quote":"e) alleen isolatie van spouwmuren waarin nog geen isolatie aanwezig was, komt in aanmerking;\nf) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn komt in aanmerking;"}],"actor":{"text":"Premium applicants and insulation contractors signing the attestation, for applications filed before 1 July 2025.","evidenceIds":["e2"]},"action":{"text":"Insulation works met the technical rules and the file contained the contractor's attestation data.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"The agency could issue guidelines on the technical requirements (art. 4; from 1 January 2025 also for the label premium of art. 6.4.1/1/4 of the Energiebesluit).","evidenceIds":["e7","e13","e14"]},{"text":"Cavity at least 50 mm, fully filled, lambda at most 0.065 W/m.K; materials, techniques and installers fully meet the STS.","evidenceIds":["e3","e9"]},{"text":"Interior wall insulation: architect supervision or certified-contractor declaration.","evidenceIds":["e5"]},{"text":"Premium area limited to newly purchased insulation.","evidenceIds":["e1","e6"]},{"text":"For cavity walls only walls without earlier insulation counted, and only insulation of rooms that are heated directly or indirectly after the works.","evidenceIds":["e15"]}],"exceptions":[{"text":"Shared walls of semi-detached or terraced buildings excluded.","evidenceIds":["e4"]}],"timing":[{"text":"The decree applied from 1 July 2022 and was repealed on 1 July 2025; it still applies to premium applications filed before 1 July 2025.","evidenceIds":["e8","e10","e11","e12"]}],"quantities":[{"text":"50 mm; 0.065 W/m.K.","evidenceIds":["e3"]}],"limitations":["Quoted from the archived Belgian Official Gazette text (original publication) of the ministerial decree of 20 May 2022. Its amendments do not change art. 2, 1° to 5°: the ministerial decree of 29 June 2022 changes only art. 3, 2° and the annexes, and that of 15 April 2024 changes in art. 2 only point 7° (its art. 3).","Compared by reading: the 2022 and 2025 wording of art. 2, 1° to 5° is substantially the same; see the 2025 propositions for the full lists. Article references to the Energy Decree differ (art. 6.4.1/1, tenth subparagraph, in 2022).","Art. 4 (agency guidelines) is quoted as a condition.","A premium file is the client's application; Flie could help the contractor keep the data its signed attestation must contain (dates, product, quantities, values, photos), but it must not file applications, decide eligibility or claim that a premium will be granted.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-01","evidenceIds":["e8"],"note":"Art. 5 of the ministerial decree of 20 May 2022."},"applicationUntil":{"status":"KNOWN","value":"2025-07-01","evidenceIds":["e10","e11","e12"],"note":"Exclusive, by date of the premium application. Art. 6 of the ministerial decree of 26 June 2025 repeals the decree and art. 8 sets 1 July 2025 as the start of that repeal."},"transitional":[{"text":"The rules stay applicable to premium applications filed before 1 July 2025, also after that date (art. 7 of the ministerial decree of 26 June 2025).","evidenceIds":["e12"]}],"verifiedOn":"2026-12-25"}}
```

## lk-8d665199-220d-43fd-bb11-31e554e87cd8

- inputSha256: `4c22f1617d16f232399085fe241c73bbc7cf166b56135d179c7a8c1a40727037`
- dependencyDigests: `{}`
- passages: mvp-contractor-certificate-asbestos-roof-removal/p-137b6716a2c4b691c50b33d8 (cited), mvp-contractor-certificate-asbestos-roof-removal/p-b300ee527a0f6db5ae8b17b9 (cited), mvp-contractor-certificate-asbestos-roof-removal/p-17fb2c74c2ca80954a66d410 (context), mvp-contractor-certificate-floor-insulation/p-68a0f0c9ad02c6908f877225 (cited), mvp-contractor-certificate-floor-insulation/p-93a40dcfd65f01503833296d (cited), mvp-contractor-certificate-floor-insulation/p-b20f385ec81284552fafe779 (context), mvp-contractor-certificate-heat-pump-boiler/p-68d48797b95bb3763f9e7aef (cited), mvp-contractor-certificate-heat-pump-boiler/p-3d3c499c64e49a15a3e8d0d0 (cited), mvp-contractor-certificate-heat-pump-boiler/p-67bcee9e967de2cb27fbc23b (context), mvp-contractor-certificate-heat-pump-non-residential/p-b6fdb0fddb664ee916406da7 (cited), mvp-contractor-certificate-heat-pump-non-residential/p-87a40191172b92bfbd487d15 (cited), mvp-contractor-certificate-heat-pump-non-residential/p-b092572db96f23784b2c0091 (context), mvp-contractor-certificate-heat-pump-residential/p-e5fa3f6a417e2bcaadb01998 (cited), mvp-contractor-certificate-heat-pump-residential/p-542f259396ebc80ab4022127 (cited), mvp-contractor-certificate-heat-pump-residential/p-090ed91dbb140ed9acb081a2 (context), mvp-contractor-certificate-outer-wall-insulation/p-e9e5e2becee7b8e4c9a432c6 (cited), mvp-contractor-certificate-outer-wall-insulation/p-fec7157511f2ca759a3d25ba (cited), mvp-contractor-certificate-outer-wall-insulation/p-9222545c952f7227151e35b2 (context), mvp-contractor-certificate-roof-insulation/p-0ced43d9ce297f92c3da6053 (cited), mvp-contractor-certificate-roof-insulation/p-4cff94df0f62584029a25609 (cited), mvp-contractor-certificate-roof-insulation/p-2b5aad74b4d1c7bb198e3617 (context), mvp-guidance-floor/p-c7c5407e7a0b4f80769f3843 (context), mvp-guidance-floor/p-781e64e75e9b60e55f455f5c (cited), mvp-guidance-floor/p-a6a9aa1e1c7f9a95ad00a089 (context), mvp-guidance-heat-pump/p-1fecca6130abf4b5716ed4c9 (context), mvp-guidance-heat-pump/p-c89aff7b2fd61f0b81d33df1 (cited), mvp-guidance-heat-pump/p-a368c615cde2faa6a35632cf (context), mvp-guidance-floor/p-33e0bb33e65eb12bc75b0a95 (context), mvp-guidance-floor/p-ea8a47e9bfa7b5c31b0f0cbc (cited), mvp-guidance-floor/p-ee0484c0498aadce75e02a4a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8d665199-220d-43fd-bb11-31e554e87cd8","kind":"obligation","title":"Mijn VerbouwPremie contractor certificate forms (official forms, not law) for asbestos roof removal, cellar or floor insulation, heat pump boiler, heat pump in a residential building, outer wall insulation and roof or attic insulation, and, only for applications until 28 February 2026, for a heat pump in a non-residential building: the certificate is attached to the customer's premium application, the contractor who carries out the works fills it in and must sign it, and it asks for the company and KBO number, the works address, the placement date, the date and number of the final invoice and the amount including VAT","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"mvp-contractor-certificate-asbestos-roof-removal","passageId":"p-137b6716a2c4b691c50b33d8","quote":"Attest van de aannemer over asbestverwijdering"},{"id":"e2","sourceId":"mvp-contractor-certificate-asbestos-roof-removal","passageId":"p-137b6716a2c4b691c50b33d8","quote":"Dit attest moet gevoegd worden bij de aanvraag van Mijn VerbouwPremie voor asbestverwijdering in combinatie met\nde gelijktijdige isolatie van dak. Dit attest geldt voor woningen, appartementen en appartementsgebouwen."},{"id":"e3","sourceId":"mvp-contractor-certificate-asbestos-roof-removal","passageId":"p-137b6716a2c4b691c50b33d8","quote":"De aannemer die de werken uitvoert, vult het attest in."},{"id":"e4","sourceId":"mvp-contractor-certificate-asbestos-roof-removal","passageId":"p-137b6716a2c4b691c50b33d8","quote":"De aannemer is verplicht het attest te\nondertekenen."},{"id":"e5","sourceId":"mvp-contractor-certificate-asbestos-roof-removal","passageId":"p-137b6716a2c4b691c50b33d8","quote":"KBO-nummer BE - -"},{"id":"e6","sourceId":"mvp-contractor-certificate-asbestos-roof-removal","passageId":"p-137b6716a2c4b691c50b33d8","quote":"Vul het adres in waar de werken zijn uitgevoerd."},{"id":"e7","sourceId":"mvp-contractor-certificate-asbestos-roof-removal","passageId":"p-b300ee527a0f6db5ae8b17b9","quote":"plaatsingsdatum dag maand jaar\ndatum eindfactuur dag maand jaar\nfactuurnummer\nbedrag euro (incl. btw)"},{"id":"e8","sourceId":"mvp-contractor-certificate-floor-insulation","passageId":"p-68a0f0c9ad02c6908f877225","quote":"Attest van de aannemer over kelder- of vloerisolatie"},{"id":"e9","sourceId":"mvp-contractor-certificate-floor-insulation","passageId":"p-68a0f0c9ad02c6908f877225","quote":"Dit attest moet gevoegd worden bij de aanvraag van Mijn VerbouwPremie voor kelder- of vloerisolatie. Dit attest geldt\nvoor zowel woningen, appartementen, appartementsgebouwen en niet-woongebouwen."},{"id":"e10","sourceId":"mvp-contractor-certificate-floor-insulation","passageId":"p-68a0f0c9ad02c6908f877225","quote":"De aannemer die de werken uitvoert, vult het attest in."},{"id":"e11","sourceId":"mvp-contractor-certificate-floor-insulation","passageId":"p-68a0f0c9ad02c6908f877225","quote":"De aannemer is verplicht het attest te\nondertekenen."},{"id":"e12","sourceId":"mvp-contractor-certificate-floor-insulation","passageId":"p-68a0f0c9ad02c6908f877225","quote":"KBO-nummer BE - -"},{"id":"e13","sourceId":"mvp-contractor-certificate-floor-insulation","passageId":"p-68a0f0c9ad02c6908f877225","quote":"Vul het adres in waar de werken zijn uitgevoerd."},{"id":"e14","sourceId":"mvp-contractor-certificate-floor-insulation","passageId":"p-93a40dcfd65f01503833296d","quote":"plaatsingsdatum\ndag maand jaar\ndatum eindfactuur\ndag maand jaar\nfactuurnummer\nbedrag euro (incl. btw)"},{"id":"e15","sourceId":"mvp-contractor-certificate-heat-pump-boiler","passageId":"p-68d48797b95bb3763f9e7aef","quote":"Attest van de aannemer over een\nwarmtepompboiler in een woongebouw"},{"id":"e16","sourceId":"mvp-contractor-certificate-heat-pump-boiler","passageId":"p-68d48797b95bb3763f9e7aef","quote":"Dit attest moet gevoegd worden bij de aanvraag van Mijn VerbouwPremie voor de installatie van de\nwarmtepompboiler. Dit attest geldt voor woningen, appartementen en appartementsgebouwen."},{"id":"e17","sourceId":"mvp-contractor-certificate-heat-pump-boiler","passageId":"p-68d48797b95bb3763f9e7aef","quote":"De aannemer die de werken uitvoert, vult het attest in."},{"id":"e18","sourceId":"mvp-contractor-certificate-heat-pump-boiler","passageId":"p-68d48797b95bb3763f9e7aef","quote":"De aannemer is verplicht het attest\nte ondertekenen."},{"id":"e19","sourceId":"mvp-contractor-certificate-heat-pump-boiler","passageId":"p-68d48797b95bb3763f9e7aef","quote":"KBO-nummer BE - -"},{"id":"e20","sourceId":"mvp-contractor-certificate-heat-pump-boiler","passageId":"p-68d48797b95bb3763f9e7aef","quote":"Vul het adres in waar de werken zijn uitgevoerd."},{"id":"e21","sourceId":"mvp-contractor-certificate-heat-pump-boiler","passageId":"p-3d3c499c64e49a15a3e8d0d0","quote":"plaatsingsdatum\ndag maand jaar\ndatum eindfactuur\ndag maand jaar\nfactuurnummer\nbedrag euro (incl. btw)"},{"id":"e22","sourceId":"mvp-contractor-certificate-heat-pump-non-residential","passageId":"p-b6fdb0fddb664ee916406da7","quote":"Attest van de aannemer over een warmtepomp in\neen niet-woongebouw"},{"id":"e23","sourceId":"mvp-contractor-certificate-heat-pump-non-residential","passageId":"p-b6fdb0fddb664ee916406da7","quote":"Dit attest moet gevoegd worden bij de aanvraag van Mijn VerbouwPremie voor de installatie van een warmtepomp in\neen niet-woongebouw."},{"id":"e24","sourceId":"mvp-contractor-certificate-heat-pump-non-residential","passageId":"p-b6fdb0fddb664ee916406da7","quote":"De aannemer die de werken uitvoert, vult het attest in."},{"id":"e25","sourceId":"mvp-contractor-certificate-heat-pump-non-residential","passageId":"p-b6fdb0fddb664ee916406da7","quote":"De aannemer is verplicht het attest\nte ondertekenen."},{"id":"e26","sourceId":"mvp-contractor-certificate-heat-pump-non-residential","passageId":"p-b6fdb0fddb664ee916406da7","quote":"KBO-nummer BE - -"},{"id":"e27","sourceId":"mvp-contractor-certificate-heat-pump-non-residential","passageId":"p-b6fdb0fddb664ee916406da7","quote":"Vul het adres in waar de werken zijn uitgevoerd."},{"id":"e28","sourceId":"mvp-contractor-certificate-heat-pump-non-residential","passageId":"p-87a40191172b92bfbd487d15","quote":"plaatsingsdatum\ndag maand jaar\ndatum eindfactuur\ndag maand jaar\nfactuurnummer\nbedrag euro (incl. btw)"},{"id":"e29","sourceId":"mvp-contractor-certificate-heat-pump-residential","passageId":"p-e5fa3f6a417e2bcaadb01998","quote":"Attest van de aannemer over een warmtepomp"},{"id":"e30","sourceId":"mvp-contractor-certificate-heat-pump-residential","passageId":"p-e5fa3f6a417e2bcaadb01998","quote":"Dit attest moet gevoegd worden bij de aanvraag van Mijn VerbouwPremie voor de installatie van de warmtepomp. Dit\nattest geldt voor woningen, appartementen en appartementsgebouwen."},{"id":"e31","sourceId":"mvp-contractor-certificate-heat-pump-residential","passageId":"p-e5fa3f6a417e2bcaadb01998","quote":"De aannemer die de werken uitvoert, vult het attest in."},{"id":"e32","sourceId":"mvp-contractor-certificate-heat-pump-residential","passageId":"p-e5fa3f6a417e2bcaadb01998","quote":"De aannemer is verplicht het attest\nte ondertekenen."},{"id":"e33","sourceId":"mvp-contractor-certificate-heat-pump-residential","passageId":"p-e5fa3f6a417e2bcaadb01998","quote":"KBO-nummer BE - -"},{"id":"e34","sourceId":"mvp-contractor-certificate-heat-pump-residential","passageId":"p-e5fa3f6a417e2bcaadb01998","quote":"Vul het adres in waar de werken zijn uitgevoerd."},{"id":"e35","sourceId":"mvp-contractor-certificate-heat-pump-residential","passageId":"p-542f259396ebc80ab4022127","quote":"plaatsingsdatum\ndag maand jaar\ndatum eindfactuur\ndag maand jaar\nfactuurnummer\nbedrag euro (incl. btw)"},{"id":"e36","sourceId":"mvp-contractor-certificate-outer-wall-insulation","passageId":"p-e9e5e2becee7b8e4c9a432c6","quote":"Attest van de aannemer over buitenmuurisolatie"},{"id":"e37","sourceId":"mvp-contractor-certificate-outer-wall-insulation","passageId":"p-e9e5e2becee7b8e4c9a432c6","quote":"Dit attest moet gevoegd worden bij de aanvraag van Mijn VerbouwPremie voor kelder- of vloerisolatie. Dit attest geldt\nvoor woningen, appartementen en appartementsgebouwen."},{"id":"e38","sourceId":"mvp-contractor-certificate-outer-wall-insulation","passageId":"p-e9e5e2becee7b8e4c9a432c6","quote":"De aannemer die de werken uitvoert, vult het attest in."},{"id":"e39","sourceId":"mvp-contractor-certificate-outer-wall-insulation","passageId":"p-e9e5e2becee7b8e4c9a432c6","quote":"De aannemer is verplicht het attest\nte ondertekenen."},{"id":"e40","sourceId":"mvp-contractor-certificate-outer-wall-insulation","passageId":"p-e9e5e2becee7b8e4c9a432c6","quote":"KBO-nummer BE - -"},{"id":"e41","sourceId":"mvp-contractor-certificate-outer-wall-insulation","passageId":"p-e9e5e2becee7b8e4c9a432c6","quote":"Vul het adres in waar de werken zijn uitgevoerd."},{"id":"e42","sourceId":"mvp-contractor-certificate-outer-wall-insulation","passageId":"p-fec7157511f2ca759a3d25ba","quote":"plaatsingsdatum dag maand jaar\ndatum eindfactuur dag maand jaar\nfactuurnummer\nbedrag euro (incl. btw)"},{"id":"e43","sourceId":"mvp-contractor-certificate-roof-insulation","passageId":"p-0ced43d9ce297f92c3da6053","quote":"Attest van de aannemer over dak- of zolderisolatie"},{"id":"e44","sourceId":"mvp-contractor-certificate-roof-insulation","passageId":"p-0ced43d9ce297f92c3da6053","quote":"Dit attest moet gevoegd worden bij de aanvraag van Mijn VerbouwPremie voor dak- of zolderisolatie."},{"id":"e45","sourceId":"mvp-contractor-certificate-roof-insulation","passageId":"p-0ced43d9ce297f92c3da6053","quote":"De aannemer die de werken uitvoert, vult het attest in."},{"id":"e46","sourceId":"mvp-contractor-certificate-roof-insulation","passageId":"p-0ced43d9ce297f92c3da6053","quote":"De aannemer is verplicht het attest te\nondertekenen."},{"id":"e47","sourceId":"mvp-contractor-certificate-roof-insulation","passageId":"p-0ced43d9ce297f92c3da6053","quote":"KBO-nummer BE - -"},{"id":"e48","sourceId":"mvp-contractor-certificate-roof-insulation","passageId":"p-0ced43d9ce297f92c3da6053","quote":"Vul het adres in waar de werken zijn uitgevoerd."},{"id":"e49","sourceId":"mvp-contractor-certificate-roof-insulation","passageId":"p-4cff94df0f62584029a25609","quote":"plaatsingsdatum\ndag maand jaar\ndatum eindfactuur\ndag maand jaar\nfactuurnummer\nbedrag euro (incl. btw)"},{"id":"e50","sourceId":"mvp-guidance-floor","passageId":"p-781e64e75e9b60e55f455f5c","quote":"Het attest van de aannemer moet altijd ingevuld worden door de aannemer die de werken uitvoert."},{"id":"e51","sourceId":"mvp-guidance-floor","passageId":"p-781e64e75e9b60e55f455f5c","quote":"Als er meerdere aannemers isolatiewerken uitvoerden, dan moet elk van die aannemers een attest opmaken dat u dan toevoegt aan uw aanvraag Mijn VerbouwPremie."},{"id":"e52","sourceId":"mvp-guidance-heat-pump","passageId":"p-c89aff7b2fd61f0b81d33df1","quote":"Elke eigenaar en investeerder kon voor het plaatsen van een warmtepomp in een bestaand niet-woongebouwen (open definitie) tot en met 28 februari 2026 een premie aanvragen. Sinds 1 maart 2026 is het aanvragen van Mijn VerbouwPremie niet meer mogelijk voor niet-woongebouwen."},{"id":"e53","sourceId":"mvp-guidance-floor","passageId":"p-ea8a47e9bfa7b5c31b0f0cbc","quote":"Vanaf 1 maart 2026 komt een niet-woongebouw niet meer in aanmerking."}],"actor":{"text":"The contractor who carries out the works (de aannemer die de werken uitvoert). According to the category pages, where several contractors carried out insulation works each of them makes a certificate.","evidenceIds":["e3","e10","e17","e24","e31","e38","e45","e50","e51"]},"action":{"text":"Fills in and signs the contractor certificate for the category of works, which must be attached to the Mijn VerbouwPremie application. The form for a heat pump in a non-residential building served only for applications until 28 February 2026.","evidenceIds":["e1","e8","e15","e22","e29","e36","e43","e2","e9","e16","e23","e30","e37","e44","e4","e11","e18","e25","e32","e39","e46","e52"]},"conditions":[{"text":"The forms ask for the company's KBO number and the address where the works were carried out.","evidenceIds":["e5","e12","e19","e26","e33","e40","e47","e6","e13","e20","e27","e34","e41","e48"]},{"text":"The forms ask for the placement date, the date of the final invoice (eindfactuur), the invoice number and the amount in euro including VAT.","evidenceIds":["e7","e14","e21","e28","e35","e42","e49"]}],"exceptions":[{"text":"Guidance, not law: since 1 March 2026 no Mijn VerbouwPremie can be requested for non-residential buildings. The form for a heat pump in a non-residential building, and the floor-insulation form as far as it covers such buildings, therefore concern only applications until 28 February 2026.","evidenceIds":["e52","e53","e23","e9"]}],"timing":[{"text":"Applications for non-residential buildings were possible until 28 February 2026 (guidance).","evidenceIds":["e52","e53"]}],"limitations":["Source: Mijn VerbouwPremie form MVP-03-150926, MVP-01-220523, MVP-03-260301, MVP-01-220630, MVP-03-260501, MVP-03-010326 (outer wall) and MVP-03-010326 (roof) ('Attest van de aannemer ...'), an administrative model form of the Flemish Government archived as a PDF and extracted line by line; it is not law. The legal basis (the single-desk decree of 4 February 2022, art. 3, and the technical ministerial decrees of 26 June 2025 and 25 February 2026) is not read in this proposition. The extracted text carries no publication or validity date; whether this form version is the one currently in use, and for which application dates, was not verified.","The forms are completed for the customer's (owner's or investor's) application; the duty to sign is the form's own statement, and what follows from an unsigned certificate is not stated in the forms. The register (REG-4a1509f9) notes that an information sheet allows the subcontractor who did the work to sign; that sheet is not cited here.","The outer wall insulation form (MVP-03-010326) says it is attached to the application 'voor kelder- of vloerisolatie' although its title and content concern outer wall insulation; this looks like a drafting error in the form and is quoted as it stands. Three archived forms share the code MVP-03-010326 (outer wall, roof, and windows and doors, the last outside this batch).","The scope lines differ: the floor insulation form covers houses, apartments, apartment buildings and non-residential buildings; the heat pump form MVP-01-220630 covers non-residential buildings; the others name houses, apartments and apartment buildings. The roof insulation scope line is quoted only in part.","The forms also ask for the owner's or investor's contact details and an EAN code; those fields are not part of this claim. Flie must not fill in, tick or sign an official form on a contractor's behalf.","The Mijn VerbouwPremie category pages are archived (mvp-guidance-roof, mvp-guidance-outer-wall, mvp-guidance-floor, mvp-guidance-heat-pump, mvp-guidance-heat-pump-boiler; guidance, not law, no version date). They confirm that the contractor who carries out the works fills in the certificate and add that each of several insulation contractors makes one; the same answer appears on each page, quoted here from the floor page. The pages also limit who can still apply since 1 March 2026, by income category and type of works; that is not stated here.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, site, work or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"UNKNOWN","note":"The forms and the guidance pages carry no start date. The codes on the forms look like version dates but no text explains them, so they are not used as a start."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date for the six forms for residential buildings. The form for a heat pump in a non-residential building concerns only applications until 28 February 2026 (guidance)."},"verifiedOn":"2026-12-25"}}
```

## lk-ee1a482c-c1b6-4391-9932-d61462887b58

- inputSha256: `88f3c90cd1e0353946de64f30453a246c8244ea3061b123626628b3d686a79ad`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-2c1c256e6620333a0ccd02fe (context), flemish-vlarel-2010/p-9b5e68cee2f72f0f9e49c5c4 (cited), flemish-vlarel-2010/p-6c68374504d9888f251e54f2 (context), flemish-vlarel-2010/p-e037c76115c398a01b18c8e1 (context), flemish-vlarel-2010/p-21e809de639142ac5015ab75 (cited), flemish-vlarel-2010/p-9d664c85229c7e0f3cec31bc (context), flemish-vlarel-2010/p-45e8a7f3f8ff9be486288012 (context), flemish-vlarel-2010/p-dc930ebbf9c2aa058e2e4f90 (cited), flemish-vlarel-2010/p-526068b0af03f07f67f4407e (cited), flemish-vlarel-2010/p-12ac68192c4242feb91982df (context), flemish-vlarel-2010/p-f74e9e4c95cd430f64135d4a (cited), flemish-vlarel-2010/p-7fc6019a34d12a819c34a36c (context), flemish-vlarel-2010/p-91228dfe74eae1f76ecdf5db (context), flemish-vlarel-2010/p-1c57a4c977ef2c4e79620047 (cited), flemish-vlarel-2010/p-51b97d46d0a78c39a0e3e32e (context), flemish-vlarel-2010/p-d62194cccf309d6badd7ce17 (context), flemish-vlarel-2010/p-90dca65d0595dbe20a64e255 (cited), flemish-vlarel-2010/p-8cf2fac7aba6445c6e654217 (context), flemish-vlarel-2010/p-5a6c960a6f4e6edeb1109b85 (context), flemish-vlarel-2010/p-e4bd613e027208511758215f (cited), flemish-vlarel-2010/p-4e9e00198ad5a2a7f8c7170b (cited), flemish-vlarel-2010/p-2bdcd3c7fe1ec29387601495 (context), flemish-vlarel-2010/p-dd21ee0031dfe004fad89eaa (cited), flemish-vlarel-2010/p-70776ac28a89af87a215d368 (context), flemish-vlarel-2010/p-3055dffbba9b9d5451d8814c (cited), flemish-vlarel-2010/p-f3fa961199e40ec881d162ff (cited), flemish-vlarel-2010/p-43c656f01510132aba3e3a4d (context), flemish-vlarel-2010/p-55aeb75fec277ebf43872f2b (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-a91363141e678620db90fb57 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-490876bbb803797d1105ec47 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-f42e30ce60c7f9c4057807f8 (context), flemish-vlarel-2010/p-f6c6164ef053fcbf5348a2cc (context), flemish-vlarel-2010/p-249bc6a48b44d16b96006a10 (cited), flemish-vlarel-2010/p-418a79f396dce43d026840f9 (context), flemish-vlarel-2010/p-b28a630f39ac98c06d9a1b48 (context), flemish-vlarel-2010/p-bdb3167304c98d66eb7e1e69 (cited), flemish-vlarel-2010/p-80e28e756395ad9c5ef71178 (cited), flemish-vlarel-2010/p-a503433ca2eae0bdb00a12de (context), flemish-vlarel-2010/p-46b3e575b85bf330373e3693 (context), flemish-vlarel-2010/p-af7dd40d0e5faf6aaef94a7a (cited), flemish-vlarel-2010/p-ed0c7883cb3b61c89f0314b2 (context), flemish-vlarel-2010/p-a2f55c5bc4aae5cbaf3e09c5 (context), flemish-vlarel-2010/p-4c0e5a6f5f41863bec3dea4a (cited), flemish-vlarel-2010/p-74af18caec36e0f8648a9ff1 (cited), flemish-vlarel-2010/p-5e66257c3c50671a5a39ea76 (context), flemish-vlarel-2010/p-40af349db8ce4902ccd16f5e (cited), flemish-vlarel-2010/p-92c93f871f810ae9ca235d5a (cited), flemish-vlarel-2010/p-90bb5697c77a526a3d608f02 (context), flemish-vlarel-2010/p-ee65ef8e6b5eb45aab9672b2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ee1a482c-c1b6-4391-9932-d61462887b58","kind":"obligation","title":"VLAREL arts. 6, 2°, d), 17 and 32, § 2, 4° (same wording for these points before and after 1 January 2027): the fuel-oil tank technician (stookolietechnicus), the technician of VLAREM II art. 6.5.6.3, is recognised by right as a natural person holding a certificate of competence for the inspection and maintenance of fuel-oil tanks issued by a recognised training centre after the training and a passed examination, with a passed refresher course if more than five years have gone by since that examination was passed; the recognition starts when its use is reported to the competent division, the department division for recognitions","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-9b5e68cee2f72f0f9e49c5c4","versionStart":"2026-12-11","versionEnd":"2026-12-31","quote":"d) stookolietechnicus : de erkende technicus als vermeld in artikel 6.5.6.3 van titel II van het VLAREM;"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-21e809de639142ac5015ab75","versionStart":"2022-11-26","quote":"1° een natuurlijke persoon zijn;"},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-21e809de639142ac5015ab75","versionStart":"2022-11-26","quote":"2° in het bezit zijn van een certificaat van bekwaamheid inzake de controle en het onderhoud van stookolietanks, dat uitgereikt is door een erkend opleidingscentrum als vermeld in artikel 6, 4°, e), nadat de persoon de opleiding gevolgd heeft en geslaagd is voor het bijhorende examen, vermeld in artikel 43/3, § 1."},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-21e809de639142ac5015ab75","versionStart":"2022-11-26","quote":"Als het certificaat van bekwaamheid ouder is dan vijf jaar na de datum van het slagen voor het examen, moet hij een bewijs voorleggen dat hij een bijscholing gevolgd heeft en geslaagd is voor het bijhorende examen"},{"id":"e5","sourceId":"flemish-vlarel-2010","passageId":"p-dc930ebbf9c2aa058e2e4f90","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"4° stookolietechnicus als vermeld in artikel 6, 2°, d) : de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 17;"},{"id":"e6","sourceId":"flemish-vlarel-2010","passageId":"p-f74e9e4c95cd430f64135d4a","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"a) voor de erkenning, vermeld in artikel 6, 1°, a) tot en met e), en g), 2°, d), 3°, 4°, a) en e), en 5°, a) en b): de afdeling van het departement, bevoegd voor erkenningen;"},{"id":"e7","sourceId":"flemish-vlarel-2010","passageId":"p-1c57a4c977ef2c4e79620047","versionStart":"2024-07-01","quote":"§3. de bevoegde afdeling kan een stookolietank die door een erkende stookolietechnicus gecontroleerd, onderhouden of buiten gebruik gesteld is als vermeld in afdeling 5.17.2, 5.17.3, 6.5.4 en 6.5.5 van titel II van het VLAREM, op ieder moment onderwerpen aan een controle door een keuringsinstelling die aangewezen is door de bevoegde afdeling."},{"id":"e8","sourceId":"flemish-vlarel-2010","passageId":"p-90dca65d0595dbe20a64e255","versionStart":"2027-01-01","quote":"d) stookolietechnicus : de erkende technicus als vermeld in artikel 6.5.6.3 van titel II van het VLAREM;"},{"id":"e9","sourceId":"flemish-vlarel-2010","passageId":"p-e4bd613e027208511758215f","versionStart":"2027-01-01","quote":"4° stookolietechnicus als vermeld in artikel 6, 2°, d) : de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 17;"},{"id":"e10","sourceId":"flemish-vlarel-2010","passageId":"p-dd21ee0031dfe004fad89eaa","versionStart":"2027-01-01","quote":"a) voor de erkenning, vermeld in artikel 6, 1°, a) tot en met e), en g), 2°, d), 4°, a) en e), en 5°, a) en b): de afdeling van het departement, bevoegd voor erkenningen;"},{"id":"e11","sourceId":"flemish-vlarel-2010","passageId":"p-526068b0af03f07f67f4407e","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"De erkenning, vermeld in het eerste lid, gaat in op de datum waarop het gebruik van de erkenning wordt gemeld aan dde bevoegde afdeling en de identificatiegegevens, vermeld in bijlage 19, die bij dit besluit is gevoegd, worden bezorgd aan de bevoegde afdeling."},{"id":"e12","sourceId":"flemish-vlarel-2010","passageId":"p-4e9e00198ad5a2a7f8c7170b","versionStart":"2027-01-01","quote":"De erkenning, vermeld in het eerste lid, gaat in op de datum waarop het gebruik van de erkenning wordt gemeld aan dde bevoegde afdeling en de identificatiegegevens, vermeld in bijlage 19, die bij dit besluit is gevoegd, worden bezorgd aan de bevoegde afdeling."},{"id":"e13","sourceId":"flemish-vlarel-2010","passageId":"p-3055dffbba9b9d5451d8814c","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"§ 3. De erkenning van rechtswege, vermeld in paragraaf 1 en 2, is niet van toepassing op personen die niet voldoen aan de algemene erkenningsvoorwaarden, vermeld in artikel 8."},{"id":"e14","sourceId":"flemish-vlarel-2010","passageId":"p-f3fa961199e40ec881d162ff","versionStart":"2027-01-01","quote":"§ 3. De erkenning van rechtswege, vermeld in paragraaf 1 en 2, is niet van toepassing op personen die niet voldoen aan de algemene erkenningsvoorwaarden, vermeld in artikel 8."},{"id":"e15","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-490876bbb803797d1105ec47","versionStart":"2013-05-03","quote":"De erkende stookolietechnicus is een natuurlijke persoon, erkend volgens het besluit van de Vlaamse Regering van 19 november 2010 tot vaststelling van het Vlaams reglement inzake erkenningen met betrekking tot het leefmilieu."},{"id":"e16","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-490876bbb803797d1105ec47","versionStart":"2013-05-03","quote":"Alleen de technici die krachtens de bepalingen van dit reglement zijn erkend, mogen de benaming « stookolietechnicus, in het bezit van het certificaat van bekwaamheid inzake de controle en het onderhoud van stookolietanks » voeren en de taken uitvoeren die door dit reglement aan hen worden toegewezen."},{"id":"e17","sourceId":"flemish-vlarel-2010","passageId":"p-249bc6a48b44d16b96006a10","versionStart":"2026-01-01","versionEnd":"2026-12-10","quote":"d) stookolietechnicus : de erkende technicus als vermeld in artikel 6.5.6.3 van titel II van het VLAREM;"},{"id":"e18","sourceId":"flemish-vlarel-2010","passageId":"p-bdb3167304c98d66eb7e1e69","versionStart":"2013-05-03","quote":"§ 1. Dienstverrichters die zijn gevestigd in een andere lidstaat van de Europese Economische Ruimte of in een ander gewest in België, en die over een aantoonbare beroepskwalificatie beschikken die in hun lidstaat of gewest toegang geeft tot het uitoefenen van het beroep van technicus, vermeld in artikel 6, 2°, zijn voor de tijdelijke en incidentele uitoefening van dat beroep vrijgesteld van het verkrijgen van een voorafgaande erkenning."},{"id":"e19","sourceId":"flemish-vlarel-2010","passageId":"p-80e28e756395ad9c5ef71178","versionStart":"2013-05-03","quote":"§ 2. De personen, vermeld in paragraaf 1, brengen de bevoegde afdeling door middel van een schriftelijke verklaring, met daarin de gegevens over de verzekeringsdekking of soortgelijke individuele of collectieve vormen van bescherming inzake beroepsaansprakelijkheid, vooraf op de hoogte van het feit dat ze de vermelde diensten gaan verrichten in het Vlaamse Gewest. Overeenkomstig artikel 7 van de EU-Richtlijn 2005/36/EG worden bij die verklaring van de volgende documenten gevoegd :\n1° een bewijs van de nationaliteit van de dienstverrichter;\n2° een attest dat de houder ervan rechtmatig in een lidstaat gevestigd is om er de werkzaamheden in kwestie uit te oefenen, en dat hem op het moment van afgifte van het attest geen beroepsuitoefeningsverbod is opgelegd, ook niet tijdelijk;\n3° een bewijs van beroepskwalificaties."},{"id":"e20","sourceId":"flemish-vlarel-2010","passageId":"p-af7dd40d0e5faf6aaef94a7a","versionStart":"2024-07-01","quote":"De erkende technicus, vermeld in artikel 6, 2°, a) , b) en d) :"},{"id":"e21","sourceId":"flemish-vlarel-2010","passageId":"p-af7dd40d0e5faf6aaef94a7a","versionStart":"2024-07-01","quote":"3° volgt vijfjaarlijks de bijscholing, vermeld in bijlage 1, hoofdstuk 3, die bij dit besluit is gevoegd, en slaagt voor de bijhorende proef. Die bijscholing wordt gevolgd in een daartoe erkend opleidingscentrum."},{"id":"e22","sourceId":"flemish-vlarel-2010","passageId":"p-af7dd40d0e5faf6aaef94a7a","versionStart":"2024-07-01","quote":"Als het certificaat van bekwaamheid, vermeld in artikel 14, 2°, artikel 15, 2°, of artikel 17, 2°, ouder is dan vijf jaar na de afgiftedatum, vermeld op het certificaat, moet de technicus de bijscholing, vermeld in het eerste lid, 3°, gevolgd hebben, en voor het bijhorende examen, vermeld in het eerste lid, 3°, geslaagd zijn voor hij de desbetreffende erkenning van rechtswege, vermeld in artikel 32, § 2, eerste lid, 1°, 2° en 4°, kan gebruiken."},{"id":"e23","sourceId":"flemish-vlarel-2010","passageId":"p-4c0e5a6f5f41863bec3dea4a","versionStart":"2025-01-01","versionEnd":"2026-12-31","quote":"§ 2. De erkenning van een airco-energiedeskundige als vermeld in artikel 6, 1°, f), of een technicus als vermeld in artikel 6, 2°, a), b) en d), vervalt ook in een van de volgende gevallen :\n1° als hij de bijscholing niet heeft gevolgd;\n2° als de erkende persoon niet tijdig slaagt voor de proef inzake de bijscholing.\nIn dat geval moet, voor de erkenning opnieuw kan worden verleend, de airco-energiedeskundige of de technicus de bijscholing volgen en slagen voor het bijhorende examen, vermeld in artikel 39/1, eerste lid, 6°, respectievelijk artikel 40, eerste lid, 3°."},{"id":"e24","sourceId":"flemish-vlarel-2010","passageId":"p-40af349db8ce4902ccd16f5e","versionStart":"2027-01-01","quote":"§ 2. De erkenning van een airco-energiedeskundige als vermeld in artikel 6, 1°, f), of een technicus als vermeld in artikel 6, 2°, a), b) en d), vervalt ook in een van de volgende gevallen :\n1° als hij de bijscholing niet heeft gevolgd;\n2° als de erkende persoon niet tijdig slaagt voor de proef inzake de bijscholing.\nIn dat geval moet, voor de erkenning opnieuw kan worden verleend, de airco-energiedeskundige of de technicus de bijscholing volgen en slagen voor het bijhorende examen, vermeld in artikel 39/1, eerste lid, 6°, respectievelijk artikel 40, eerste lid, 3°."},{"id":"e25","sourceId":"flemish-vlarel-2010","passageId":"p-74af18caec36e0f8648a9ff1","versionStart":"2025-01-01","versionEnd":"2026-12-31","quote":"§ 3. In afwijking van paragraaf 2, 2/1, 2/3 en 2/4, 1° vervalt de erkenning niet van rechtswege als de bevoegde afdeling beslist, op basis van de door de erkende persoon voor te leggen bewijzen, dat hij om redenen van overmacht niet in staat was de bijscholing te volgen of de proef af te leggen. Als de bevoegde afdeling tot die beslissing komt, zal ze de erkende persoon een nieuwe termijn opleggen waarbinnen die de bijscholing moet volgen of met gunstig gevolg de proef moet afleggen, opdat zijn erkenning niet van rechtswege zou vervallen.\n§3/0. In afwijking van paragraaf 2, 2/1 en 2/3 vervallen de erkenningen voor deskundigen en technici, vermeld in artikel 6, 1°, f) en 2°, a), b), d), e) en f) niet van rechtswege als de bevoegde afdeling beslist dat geen van de erkende personen om redenen van overmacht in staat is de bijscholing te volgen of de proef af te leggen. Als de bevoegde afdeling tot die beslissing komt, zal ze die erkende personen een nieuwe termijn opleggen waarbinnen de bijscholing wordt gevolgd of met gunstig gevolg de proef wordt afgelegd, opdat de erkenning niet van rechtswege vervalt."},{"id":"e26","sourceId":"flemish-vlarel-2010","passageId":"p-92c93f871f810ae9ca235d5a","versionStart":"2027-01-01","quote":"§ 3. In afwijking van paragraaf 2, 2/1, 2/3 en 2/4, 1° vervalt de erkenning niet van rechtswege als de bevoegde afdeling beslist, op basis van de door de erkende persoon voor te leggen bewijzen, dat hij om redenen van overmacht niet in staat was de bijscholing te volgen of de proef af te leggen. Als de bevoegde afdeling tot die beslissing komt, zal ze de erkende persoon een nieuwe termijn opleggen waarbinnen die de bijscholing moet volgen of met gunstig gevolg de proef moet afleggen, opdat zijn erkenning niet van rechtswege zou vervallen.\n§3/0. In afwijking van paragraaf 2, 2/1 en 2/3 vervallen de erkenningen voor deskundigen en technici, vermeld in artikel 6, 1°, f) en 2°, a), b), d), e) en f) niet van rechtswege als de bevoegde afdeling beslist dat geen van de erkende personen om redenen van overmacht in staat is de bijscholing te volgen of de proef af te leggen. Als de bevoegde afdeling tot die beslissing komt, zal ze die erkende personen een nieuwe termijn opleggen waarbinnen de bijscholing wordt gevolgd of met gunstig gevolg de proef wordt afgelegd, opdat de erkenning niet van rechtswege vervalt."}],"actor":{"text":"A person who wants to act as recognised fuel-oil tank technician (stookolietechnicus) under VLAREM II art. 6.5.6.3.","evidenceIds":["e1","e8","e15"]},"action":{"text":"Be a natural person with a certificate of competence for the inspection and maintenance of fuel-oil tanks, issued by a training centre recognised under art. 6, 4°, e) after the training was followed and the examination passed; the person is then recognised by right as stookolietechnicus. Only recognised technicians may use that name and carry out the tasks that VLAREM II assigns to them, apart from the exemption of VLAREL art. 57 from prior recognition for temporary and incidental work by service providers from another EEA state or Belgian region (see exceptions). A recognised technician follows the refresher and passes its test every five years.","evidenceIds":["e2","e3","e5","e9","e16","e18","e20","e21"]},"conditions":[{"text":"If the certificate is older than five years counted from the date on which the examination was passed, the person must also prove that a refresher course was followed and its examination passed.","evidenceIds":["e4"]},{"text":"Before the recognition can be used: if the certificate is older than five years after the date of issue shown on it, the technician must first have followed the refresher of art. 40, first paragraph, 3°, and passed its examination (art. 40, last paragraph). Art. 17 counts the five years from the date of passing the examination and art. 40 from the date of issue; the text does not reconcile the two, so check both dates.","evidenceIds":["e22","e4"]},{"text":"The recognition starts on the date on which its use is reported to the competent division and the identification data of annex 19 are delivered to it.","evidenceIds":["e11","e12"]},{"text":"The competent division for this recognition is the department division competent for recognitions.","evidenceIds":["e6","e10"]},{"text":"A fuel-oil tank inspected, maintained or taken out of use by such a technician under VLAREM II sections 5.17.2, 5.17.3, 6.5.4 and 6.5.5 can at any time be subjected by the competent division to a check by an inspection body designated by that division.","evidenceIds":["e7"]}],"exceptions":[{"text":"Recognition by right does not apply to persons who do not meet the general recognition conditions of art. 8.","evidenceIds":["e13","e14"]},{"text":"Technician recognition only (VLAREL art. 57): a service provider established in another EEA state or in another Belgian region, who has a demonstrable professional qualification giving access there to the profession of technician of VLAREL art. 6, 2° (which lists the fuel-oil tank technician in d)), is exempt from obtaining prior recognition for the temporary and incidental exercise of that profession.","evidenceIds":["e18","e17","e1","e8"]},{"text":"Persons using the art. 57 exemption notify the competent department beforehand, by a written declaration, that they will provide the services in the Flemish Region. The declaration contains the data on insurance cover or similar protection for professional liability, and comes with proof of nationality, an attestation of lawful establishment in a member state for the activity and of no (even temporary) ban on practising when it is issued, and proof of professional qualifications.","evidenceIds":["e19"]}],"timing":[{"text":"The quoted points of arts. 4, 6 and 32 have the same wording in the versions until 31 December 2026 and from 1 January 2027 (only the list of categories in art. 4, § 1, 43°, a) loses the reference to art. 6, 3°).","evidenceIds":["e1","e5","e6","e8","e9","e10","e17"]},{"text":"After recognition: the technician follows the refresher every five years and passes its test (art. 40, first paragraph, 3°). The recognition lapses by operation of law if the refresher is not followed or its test is not passed in time; it can only be granted again after the refresher is followed and the examination passed (art. 55, § 2, same wording until 31 December 2026 and from 1 January 2027). It does not lapse if the competent division decides that force majeure prevented the technician, or all such holders, from following the refresher or taking the test; the division then sets a new period (art. 55, §§ 3 and 3/0). This rule is recorded in lk-97f53fc1-6bea-4407-9767-4d84a566f683.","evidenceIds":["e20","e21","e23","e24","e25","e26"]},{"text":"The written declaration under VLAREL art. 57, § 2, is made before the services are provided.","evidenceIds":["e19"]}],"limitations":["For Flie, a recognition number, certificate category or certificate date can only be stored as the company's own unvalidated data; Flie cannot confirm a recognition with the competent authority and must not present it as verified.","Source: VLAREL (Flemish Government decree of 19 November 2010, Numac 2011035078), Codex Vlaanderen consolidated text archived on 9 December 2026 (SHA-256 a93b4ad3…8bb27f); each article heading gives the start (and, where shown, the end) date of the archived wording. The Belgian Official Gazette text was not compared.","Which fuel-oil tanks must be checked by a recognised fuel-oil tank technician, and which by an environmental expert in the discipline of containers for gases or dangerous substances (art. 6, 1°, a)), is set by VLAREM II chapters 5.17 and 6.5. Only art. 6.5.6.3 was read for this record.","Art. 32, § 1 also gives recognition by right to holders of a title found equivalent under art. 31; that route is not restated. The general recognition conditions of art. 8 (no relevant environmental conviction in the last three years, no withdrawn recognition for the same subject in the last two years) are not restated in full.","VLAREL art. 57 does not define 'temporary and incidental'; whether a given provider's activity qualifies is UNKNOWN. It exempts from obtaining the recognition; it does not say whether the provider may use the name stookolietechnicus. Art. 55 has other grounds for suspension or lapse, such as the reported end of use (§ 1) and an unpaid fee (§ 2/2), which are not restated here.","LR7 improvement 2026-12-24: evidence now cites the art. 6 version from 11 December 2026 and the versions from 1 January 2027. The refresher condition is corrected (five years counted from the date the examination was passed), and the examination, the start of the recognition, the general conditions and VLAREM II art. 6.5.6.3 are added.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, person, laboratory or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines.","LR7 improvement 2026-12-26: the exemption of art. 57 with its prior declaration, the five-yearly refresher of art. 40 and the lapse of art. 55 are added."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e17","e2","e3","e4","e5","e6","e7","e11","e13","e15"],"note":"Start of the oldest archived version of VLAREL art. 6, the latest start among the parts stated. Arts. 4 and 32 are archived from 2 March 2025, the control rule from 1 July 2024, art. 17 from 26 November 2022 and VLAREM II art. 6.5.6.3 from 3 May 2013. Art. 55 is archived from 1 January 2025, art. 40 from 1 July 2024 and art. 57 from 3 May 2013. The rule probably applied earlier."},"applicationUntil":{"status":"OPEN_ENDED","note":"Arts. 17, 40 and 57 have no later version in the archive, and the versions of arts. 4, 6, 32 and 55 from 1 January 2027 keep the quoted points; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-f6614c23-766b-4afd-8833-aba406a52c4d

- inputSha256: `601a7fca211eef322e88801c57d6fff46f2f7e98da7cb23c9589f0b9661769ef`
- dependencyDigests: `{}`
- passages: flemish-energy-premiums-ministerial-decree-2022-05-20/p-efa8fc3f740963e37855b6c7 (context), flemish-energy-premiums-ministerial-decree-2022-05-20/p-ddc9049ae83ece9391952850 (cited), flemish-energy-premiums-ministerial-decree-2022-05-20/p-9026892c7ab7b863b08ff1df (context), flemish-energy-premiums-ministerial-decree-2022-05-20/p-1b6870d6ae7d8452326ccb70 (context), flemish-energy-premiums-ministerial-decree-2022-05-20/p-b670569378bf5169617d2c78 (cited), flemish-energy-premiums-ministerial-decree-2022-05-20/p-e1c7c5b5ac0ea440af1c2759 (context), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-d69db01ba6b96239a6a25c2f (context), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-56b1af6a0d609d6b5c4022f2 (cited), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-366ffa492b817df8c66ea865 (cited), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-46afd83410b5a3d2fc87313c (cited), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-ac4ba102efbf7ce21290d173 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f6614c23-766b-4afd-8833-aba406a52c4d","kind":"obligation","title":"Ministerial decree of 20 May 2022 on energy-premium technical requirements, art. 3, 1° (thermal solar collector systems), historical rule only for premium applications filed from 1 July 2022 to 30 June 2025: the collector had a system test under EN 12976 or EN/TS 12977 or a Solar KeyMark, factory-made systems were marked under EN 12976-1, the aperture area followed NEN-EN 12975, electric-only back-up heating was accepted only where an electric boiler already produced all domestic hot water, the validator held a certificate of competence under art. 8.5.1, § 1, 2° or 3°, of the Energiebesluit, in dwellings the storage was at least 40 l/m² aperture for flat-plate and 55 l/m² for tube collectors, and the contractor's attestation stated the listed data including a dated photo of the collectors showing the building","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-ddc9049ae83ece9391952850","quote":"a) de collector heeft een systeemtest (volgens EN12976 of volgens EN/TS 12977) ondergaan of bezit een Solar KeyMark;\nb) fabrieksmatig geproduceerde systemen zijn gemarkeerd conform EN 12976-1;\nc) de apertuuroppervlakte wordt berekend volgens NEN-EN12975;"},{"id":"e2","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-ddc9049ae83ece9391952850","quote":"d) enkel indien er voor de plaatsing van de thermische zonnecollectoren al een elektrische boiler aanwezig was die instond voor de volledige productie van het sanitair warm water, wordt naverwarming uitsluitend op basis van elektrische weerstandsverwarming aanvaard;"},{"id":"e3","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-ddc9049ae83ece9391952850","quote":"e) de persoon die de kwaliteitsvolle uitvoering van de installatie valideert moet beschikken over een certificaat van bekwaamheid"},{"id":"e4","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-ddc9049ae83ece9391952850","quote":"moet de inhoud van het boilervat minstens 40 liter per vierkante meter apertuuroppervlakte bedragen ingeval van vlakkeplaat collectoren en minstens 55 liter per vierkante meter apertuuroppervlakte ingeval van buiscollectoren;"},{"id":"e5","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-ddc9049ae83ece9391952850","quote":"het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken"},{"id":"e6","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-ddc9049ae83ece9391952850","quote":"1) de datum waarop het thermisch zonnecollectorsysteem werd geplaatst;\n2) de kostprijs van het materiaal en de plaatsing van het thermisch zonnecollectorsysteem;\n3) het merk en het type van het thermisch zonnecollectorsysteem;\n4) het aantal vierkante meter apertuuroppervlakte van de thermische zonnecollectoren;\n5) het aantal liter van het opslagvat;"},{"id":"e7","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-ddc9049ae83ece9391952850","quote":"waarbij ook het gebouw waarop de collectoren werden geplaatst duidelijk in beeld wordt gebracht;"},{"id":"e8","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20","passageId":"p-b670569378bf5169617d2c78","quote":"Art. 5. Dit besluit treedt in werking op 1 juli 2022."},{"id":"e9","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-56b1af6a0d609d6b5c4022f2","quote":"gewijzigd bij het ministerieel besluit van 29 juni 2022 en het ministerieel besluit van 15 april 2024, wordt opgeheven."},{"id":"e10","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-46afd83410b5a3d2fc87313c","quote":"Art. 8. Dit besluit treedt in werking op 1 juli 2025."},{"id":"e11","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-366ffa492b817df8c66ea865","quote":"blijven van toepassing op de premie-aanvragen die zijn aangevraagd voor 1 juli 2025."}],"actor":{"text":"Premium applicant, the solar-thermal installer signing the attestation, and the certified validator.","evidenceIds":["e3","e5"]},"action":{"text":"The solar collector system met the technical rules and the file contained the listed data and a dated photo.","evidenceIds":["e1","e2","e4","e5","e6","e7"]},"conditions":[{"text":"System test or Solar KeyMark; aperture under NEN-EN 12975.","evidenceIds":["e1"]},{"text":"Storage volume 40 l/m² (flat plate) or 55 l/m² (tubes) in dwellings and residential buildings.","evidenceIds":["e4"]}],"exceptions":[{"text":"Electric-only back-up allowed only where an electric boiler already produced all domestic hot water.","evidenceIds":["e2"]}],"timing":[{"text":"The decree applied from 1 July 2022 and was repealed on 1 July 2025; it still applies to premium applications filed before 1 July 2025.","evidenceIds":["e8","e9","e10","e11"]}],"quantities":[{"text":"40 l/m²; 55 l/m².","evidenceIds":["e4"]}],"limitations":["Quoted from the archived Belgian Official Gazette text (original publication) of the ministerial decree of 20 May 2022. Its amendments of 29 June 2022 and 15 April 2024 do not change art. 3, 1°: they concern point 2° (heat pumps), other articles and the annexes.","The ministerial decree of 26 June 2025, which repealed this one, contains no requirements for solar collectors; whether a solar-thermal premium still exists after 1 July 2025 was not verified.","A premium file is the client's application; Flie could help the contractor keep the data its signed attestation must contain (dates, product, quantities, values, photos), but it must not file applications, decide eligibility or claim that a premium will be granted.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-01","evidenceIds":["e8"],"note":"Art. 5 of the ministerial decree of 20 May 2022."},"applicationUntil":{"status":"KNOWN","value":"2025-07-01","evidenceIds":["e9","e10","e11"],"note":"Exclusive, by date of the premium application. Art. 6 of the ministerial decree of 26 June 2025 repeals the decree and art. 8 sets 1 July 2025 as the start of that repeal."},"transitional":[{"text":"The rules stay applicable to premium applications filed before 1 July 2025, also after that date (art. 7 of the ministerial decree of 26 June 2025).","evidenceIds":["e11"]}],"verifiedOn":"2026-12-25"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-73e99e509109228d03df1c06 (cited by lk-3fd39da8-58d4-4052-b95e-e8b5b8d51c18)

```text
ART. 5.2.6.10.1. (vanaf 2008-08-25)
```

### flemish-vlarem-ii-1995 p-3fd39da858d4c052495ee8b5 (cited by lk-3fd39da8-58d4-4052-b95e-e8b5b8d51c18)

```text
§ 1. Een afvalvoorziening waaraan een vergunning is verleend of die al in bedrijf is op 1 mei 2008, moet uiterlijk op 1 mei 2012 aan de bepalingen van deze afdeling voldoen, behalve de afvalvoorzieningen, vermeld in artikel 5.2.6.8.1, § 1, die uiterlijk op 1 mei 2014 aan de bepalingen van deze afdeling moeten voldoen, en de voorzieningen, vermeld in artikel 5.2.6.7.1, § 4, die binnen de daar aangegeven termijnen aan de bepalingen van deze afdeling moeten voldoen.
```

### flemish-vlarem-ii-1995 p-fb07b75d63add8055124b2e7 (cited by lk-3fd39da8-58d4-4052-b95e-e8b5b8d51c18)

```text
§ 2. § 1 is niet van toepassing op afvalvoorzieningen die op 1 mei 2008 gesloten zijn.
```

### flemish-vlarem-ii-1995 p-350ba6c96e8c7f9c43be0ff0 (context by lk-3fd39da8-58d4-4052-b95e-e8b5b8d51c18)

```text
§ 2. De exploitant moet van alle afvalbeheersactiviteiten actuele dossiers beschikbaar en gereed houden voor inspectie door de toezichthoudende overheid. In geval van wijziging van exploitant tijdens het beheer van een afvalvoorziening moeten de relevante actuele informatie en dossiers over de voorziening op passende wijze worden overgedragen.
```

### flemish-vlarem-ii-1995 p-7cf6a7aff8539eb6f486a972 (cited by lk-3fd39da8-58d4-4052-b95e-e8b5b8d51c18)

```text
§ 3. Artikel 5.2.6.2.1, artikel 5.2.6.3.2, § 2, § 3 en § 4, artikel 5.2.6.6.1, § 1, en artikel 5.2.6.8, § 1, § 3 en § 4, zijn niet van toepassing op afvalvoorzieningen die voor 1 mei 2006 zijn gestopt met het aanvaarden van afval of die de sluitingsprocedures afronden in overeenstemming met de toepasselijke communautaire of nationale wetgeving of met door de Openbare Vlaamse Afvalstoffenmaatschappij goedgekeurde programma's, en die uiterlijk op 31 december 2010 daadwerkelijk gesloten zijn.
BIJLAGE 5.2.6.2. (vanaf 2008-08-25)
1. Beleid ter voorkoming van zware ongevallen
Het beleid ter voorkoming van zware ongevallen en het veiligheidsbeheersysteem van de exploitant moeten in verhouding staan tot de gevaren voor zware ongevallen die de afvalvoorziening oplevert. Bij de uitvoering daarvan zal met de volgende elementen rekening worden gehouden :
1° het preventiebeleid voor zware ongevallen moet de algemene doelen en handelingsbeginselen van de exploitant bevatten met betrekking tot de beheersing van de gevaren voor zware ongevallen;
2° het veiligheidsbeheersysteem moet het deel van het algemene beheersysteem omvatten dat betrekking heeft op de organisatiestructuur, de verantwoordelijkheden, de praktijken, de procedures, de processen en de middelen voor de vaststelling en de uitvoering van het beleid ter voorkoming van zware ongevallen;
3° het veiligheidsbeheersysteem moet ingaan op de volgende zaken :
a) organisatie en personeel - de taken en verantwoordelijkheden van het personeel dat betrokken is bij het beheer van grote gevaren, op alle niveaus van de organisatie; de opleidingsbehoeften van het personeel bepalen en het aanbieden van de noodzakelijke opleidingen, en zorgen voor betrokkenheid van werknemers en, als dat van toepassing is, toeleveringsbedrijven;
b) in kaart brengen en evalueren van grote gevaren - de goedkeuring en uitvoering van procedures voor het systematisch in kaart brengen van grote gevaren die voortkomen uit normale of bijzondere werkzaamheden, en beoordeling van de waarschijnlijkheid en ernst ervan;
c) operationele controle - de goedkeuring en uitvoering van procedures en instructies voor een veilige exploitatie, met inbegrip van het onderhoud, van de inrichting, processen, apparatuur en tijdelijke stilleggingen;
d) management van verandering - de goedkeuring en toepassing van procedures voor de planning van aanpassingen aan of het ontwerp van nieuwe afvalvoorzieningen;
e) planning voor noodsituaties - de goedkeuring en toepassing van procedures voor het in kaart brengen van voorzienbare noodsituaties door middel van systematische analyse, en voor het opstellen, testen en beoordelen van noodplannen om op dergelijke noodsituaties te reageren;
f) monitoring van de prestaties - de goedkeuring en toepassing van procedures voor de doorlopende beoordeling van de overeenstemming met de doelstellingen van het preventiebeleid voor zware ongevallen en het veiligheidsbeheersysteem van de exploitant, en de mechanismen voor het onderzoeken en het treffen van corrigerende maatregelen in gevallen van niet-naleving. De procedures moeten het systeem van de exploitant voor de rapportage van zware ongevallen of bijna-ongevallen bestrijken, in het bijzonder de voorvallen die te maken hebben met het falen van beschermende maatregelen, alsook het onderzoek daarnaar en de follow-up op basis van de verworven kennis;
g) audit en toetsing - de goedkeuring en toepassing van procedures voor de periodieke systematische toetsing van het preventiebeleid voor zware ongevallen en de effectiviteit en geschiktheid van het veiligheidsbeheersysteem; de gedocumenteerde toetsing van de prestaties van het beleid en het veiligheidsbeheersysteem en de bijstelling daarvan door het hoger kader. »
2. Informatie die aan de door de federale overheid aangewezen instantie bevoegd voor civiele veiligheid moet worden bezorgd met oog op de kosteloze en automatische verstrekking van deze informatie aan het betrokken publiek.
1. De naam van de exploitant en het adres van de afvalvoorziening;
2. De identiteit, met vermelding van de beklede functie, van de persoon die de informatie verstrekt;
3. Een bevestiging dat de afvalvoorziening is onderworpen aan de afdeling 5.2.6 en bijlagen 5.2.6.1 tot 5.2.6.3 van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne en, indien van toepassing, dat de informatie met betrekking tot de in artikel 5.2.6.3.2. bedoelde elementen bij de bevoegde autoriteit is ingediend;
4. Een uitleg in duidelijke en begrijpelijke woorden van de werkzaamheid of werkzaamheden die op het terrein worden verricht;
5. De gangbare namen of de generieke namen of de algemene gevarenclassificatie van de stoffen en preparaten die bij de afvalvoorziening zijn betrokken, alsook van het afval dat tot een zwaar ongeval zou kunnen leiden, met een indicatie van hun belangrijkste gevaarskenmerken;
```

### flemish-vlarem-ii-1995 p-3213d60add37bf625fed6ff5 (context by lk-3fd39da8-58d4-4052-b95e-e8b5b8d51c18)

```text
6. Algemene informatie over de aard van de gevaren voor zware ongevallen, met inbegrip van de potentiële effecten daarvan op de omwonende bevolking en het omliggende milieu;
7. In zoverre beschikbaar, adequate informatie over de maatregelen die de betrokken bevolking moet nemen en over de manier waarop ze zich moeten gedragen in het geval van een zwaar ongeval;
8. Een bevestiging dat de exploitant, in samenwerking met de nooddiensten, verplicht is adequate regelingen te treffen op het terrein om zware ongevallen aan te pakken en de effecten ervan tot een minimum te beperken;
9. Gegevens van de plaats waar verdere relevante informatie kan worden verkregen, behoudens de geheimhoudingsverplichtingen die overeenkomstig de wettelijke openbaarheidregels kunnen ingeroepen worden.
BIJLAGE 5.2.4.1. (vanaf 2006-08-01)
Bijlage A
VEILIGHEIDSBEOORDELING VOOR HET AANVAARDEN VAN AFVAL IN ONDERGRONDSE OPSLAGPLAATSEN
1. VEILIGHEIDSFILOSOFIE VOOR ONDERGRONDSE OPSLAGPLAATSEN : ALLE TYPEN
1.1. Het belang van de geologische barrière
Isolering van afvalstoffen van de biosfeer is het einddoel voor de definitieve verwijdering van afvalstoffen in ondergrondse opslagplaatsen. De afvalstoffen, de geologische barrière en de onderaardse ruimten, met inbegrip van aangelegde structuren, vormen een systeem dat samen met alle andere technische aspecten aan de desbetreffende eisen moet voldoen.
Aan de eisen van de waterkaderrichtlijn (2000/60/EG) kan alleen worden voldaan door aan te tonen dat de installatie op lange termijn veilig is (zie punt 1.2.7). Artikel 11, lid 3, onder j), van die richtlijn verbiedt in het algemeen de rechtstreekse lozing van verontreinigende stoffen in het grondwater.
Krachtens artikel 4, lid 1, onder b), punt i), van diezelfde richtlijn dienen de lidstaten maatregelen te nemen ter voorkoming van de achteruitgang van de toestand van alle grondwaterlichamen.
1.2. Risicobeoordeling voor elke specifieke opslagplaats
De risicobeoordeling vereist de vaststelling van :
- het gevaar (in dit geval de gestorte afvalstoffen),
- de receptoren (in dit geval de biosfeer en mogelijk het grondwater),
- de wegen waarlangs uit het afval afkomstige stoffen de biosfeer kunnen bereiken, en
- de beoordeling van het effect van stoffen die de biosfeer kunnen bereiken.
Aanvaardingscriteria voor ondergrondse opslagplaatsen dienen te worden afgeleid van onder meer een analyse van het opberggesteente, dus er dient te worden aangetoond dat geen van de in bijlage I van de richtlijn afvalstoffen genoemde voorwaarden (met uitzondering van de punten 2, 3, 4 en 5 van die bijlage I) van toepassing zijn.
De aanvaardingscriteria voor ondergrondse opslagplaatsen kunnen alleen met inachtneming van de plaatselijke omstandigheden worden bepaald. Daartoe is het nodig de geschiktheid van de lagen voor de aanleg van een opslagplaats aan te tonen, d.w.z. te beoordelen wat de risico's voor insluiting zijn,
```

### flemish-vlarem-ii-1995 p-67fbec7900d5186c672d2cd9 (context by lk-3fd39da8-58d4-4052-b95e-e8b5b8d51c18)

```text
ART. 5.2.6.0.1. (vanaf 2008-08-25)
```

### flemish-vlarem-ii-1995 p-16a809f212b3d35a4fe16c72 (cited by lk-3fd39da8-58d4-4052-b95e-e8b5b8d51c18)

```text
§ 1. De bepalingen van deze afdeling zijn van toepassing op de inrichtingen, vermeld in rubriek 2.3.11 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-955c4ae9f76315cbd948e178 (cited by lk-3fd39da8-58d4-4052-b95e-e8b5b8d51c18)

```text
§ 2. Artikel 5.2.1.6, artikel 5.2.6.5.1, § 3, artikel 5.2.6.6.1, artikel 5.2.6.7.1, § 4, en artikel 5.2.6.8.1 zijn niet van toepassing op inert afval en afval uit de winning, de behandeling en de opslag van turf, tenzij deze worden gestort in een afvalvoorziening van categorie A.
```

### flemish-vlarem-ii-1995 p-e2bda0b5ecc44a133874b14b (cited by lk-3fd39da8-58d4-4052-b95e-e8b5b8d51c18)

```text
Artikel 5.2.6.5.1, § 3, artikel 5.2.6.6.1, § 3 en § 4, artikel 5.2.6.7.1, § 4 en artikel 5.2.6.8.1 zijn niet van toepassing op niet-gevaarlijk niet-inert afval, tenzij deze worden gestort in een afvalvoorziening van catergorie A.
```

### flemish-vlarem-ii-1995 p-328ef1266af566ca28702227 (context by lk-3fd39da8-58d4-4052-b95e-e8b5b8d51c18)

```text
§ 3. Als winningsafval opnieuw in uitgegraven ruimten wordt geplaatst, ontstaan door bovengrondse of ondergrondse winning, die na de sluiting mogen volstromen, neemt de exploitant de noodzakelijke maatregelen om de verslechtering van de waterstatus en bodemverontreiniging te voorkomen of tot een minimum te beperken, overeenkomstig § 1. De exploitant voorziet de afdeling, bevoegd voor milieuhandhaving, van de informatie die noodzakelijk is om te verzekeren dat voldaan is aan het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018 en de uitvoeringsbesluiten ervan.
```

### flemish-vlarem-ii-1995 p-4ad7574fb2ac926baa9965df (cited by lk-3fd39da8-58d4-4052-b95e-e8b5b8d51c18)

```text
§ 4. Bij een bekken waarin cyanide aanwezig is, verzekert de exploitant dat de concentratie van in zwak zuur scheidbaar cyanide in het bekken met behulp van de best beschikbare technieken wordt beperkt tot het laagst mogelijke niveau en, in elk geval, bij voorzieningen waaraan al een vergunning is verleend of die al in bedrijf zijn vóór de inwerkingtreding van deze afdeling dat de concentratie van in zwak zuur scheidbaar cyanide op het punt van lozing van de tailings uit de verwerkende inrichting in het bekken in elk geval niet meer bedragen dan 50 ppm vanaf de inwerkingtreding van deze afdeling, 25 ppm vanaf 1 mei 2013, 10 ppm vanaf 1 mei 2018 en 10 ppm bij voorzieningen waaraan een vergunning is verleend na de inwerkingtreding van deze afdeling.
Op verzoek van de afdeling bevoegd voor milieuhandhaving, toont de exploitant aan, door middel van een risicobeoordeling waarin rekening wordt gehouden met de specifieke omstandigheden van het terrein, dat die concentratiegrenzen niet verder hoeven te worden verlaagd.
```

### flemish-vlarem-ii-1995 p-33ec1df4e571c584a66080c6 (context by lk-3fd39da8-58d4-4052-b95e-e8b5b8d51c18)

```text
ART. 6.1.0.2. (vanaf 2019-01-01)
De bepalingen van dit deel van dit besluit zijn getroffen in uitvoering van:
1° voor wat de bepalingen terzake de lozing van afvalwater betreft:
- artikel 3.1.2 en 3.2.2 van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018
2° voor wat de bepalingen terzake verwarmings- en koelinstallaties betreft:
- artikel 1 van de wet van 28 december 1964 op de bestrijding van de luchtverontreiniging;
3° voor wat de bepalingen terzake bodem- en grondwaterverontreiniging (met name ondermeer stookolietanks) betreft:
- art. 3 van het decreet van 24 januari 1984 houdende maatregelen inzake grondwaterbeheer
4° voor wat de bepalingen terzake geluidshinder betreft:
- art. 1 van de wet van 18 juli 1973 op de geluidshinder
5° voor wat de bepalingen terzake lichthinder betreft:
- art. 2 en 3 van de wet van 12 juli 1985 betreffende de bescherming van de mens en van het leefmilieu tegen de schadelijke effecten en de hinder van niet-ioniserende straling, infrasonen en ultrasonen
6° voor wat de bepalingen terzake asbestbeheersing betreft:
- artikel 3.1.2 en 3.2.2 van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018 en art. 1 van de wet van 28 december 1964 op de bestrijding van de luchtverontreiniging;
7° voor de bepalingen over elektromagnetische golven : artikel 3 van de wet van 12 juli 1985 betreffende de bescherming van de mens en van het leefmilieu tegen de schadelijke effecten en de hinder van niet-ioniserende straling, infrasonen en ultrasonen
8° voor wat de bepalingen ter zake verbranding in open lucht betreft:
- artikel 1 van de wet van 28 december 1964 betreffende de bestrijding van de luchtverontreiniging.
9° voor de bepalingen over de beheersing van stofemissies tijdens bouw-, sloop- en infrastructuurwerken :
- artikel 1 van de wet van 28 december 1964 betreffende de bestrijding van de luchtverontreiniging.
```

### flemish-vlarem-ii-1995 p-1991621b8bbbadb164d30096 (context by lk-3fd39da8-58d4-4052-b95e-e8b5b8d51c18)

```text
ART. 5.2.6.8.1. (vanaf 2008-08-25)
```

### flemish-vlarem-ii-1995 p-06bc6914fb616f546c4d46ce (cited by lk-3fd39da8-58d4-4052-b95e-e8b5b8d51c18)

```text
§ 1. Voor wordt begonnen met werkzaamheden waarbij afval in een afvalvoorziening wordt opgestapeld of gestort, wordt verlangd dat ten voordele van de Openbare Vlaamse Afvalstoffenmaatschappij een financiële zekerheid wordt gesteld zoals als vermeld in artikel 5.2.4.7.1, zodat :
1° alle verplichtingen die voortvloeien uit de vergunning, inclusief bepalingen voor na de sluiting, worden nagekomen;
2° op elk moment middelen beschikbaar zijn voor de rehabilitatie van het terrein dat door de afvalvoorziening is aangetast, zoals beschreven in het afvalbeheersplan, opgesteld conform subafdeling 5.2.6.2 en vereist volgens de vergunning.
```

### flemish-vlarem-ii-1995 p-977d0bb92564b6a656f2c82c (context by lk-3fd39da8-58d4-4052-b95e-e8b5b8d51c18)

```text
§ 2. De Openbare Vlaamse Afvalstoffenmaatschappij kan overeenkomstig artikel 5.2.4.7.2 aanspraak maken op de financiële zekerheid, vermeld in § 1.
```

### flemish-vlarem-ii-1995 p-6c5e2a5a45a94fd15d9c439f (context by lk-3fd39da8-58d4-4052-b95e-e8b5b8d51c18)

```text
ART. 5.2.6.1.1. (vanaf 2008-08-25)
De nodige maatregelen moeten worden getroffen opdat winningsafval wordt beheerd zonder gevaar voor de menselijke gezondheid en zonder dat procédés of methoden worden aangewend die het milieu kunnen schaden, en met name zonder risico voor water, lucht, bodem, fauna en flora, zonder geluids- of stankhinder te veroorzaken, en zonder schade te berokkenen aan het landschap of aan waardevolle gebieden. De nodige maatregelen moeten ook worden genomen om het onbeheerd achterlaten of het ongecontroleerd lozen of verwijderen van winningsafval te verbieden.
```

### flemish-housing-code-government-decree-2021 p-336cf8f431dbee8313cf83ad (context by lk-54232385-de2f-4b86-9b89-5f2b0db4fa3c)

```text
§ 1. In dit artikel wordt verstaan onder:
1° appartement: een zelfstandige woning in een gebouw waarin zich minimaal twee zelfstandige woningen in verschillende bouwlagen boven elkaar bevinden;
2° energielabel: het label dat de energieprestatie van een woning aangeeft en dat blijkt uit een energieprestatiecertificaat;
3° energieprestatiecertificaat: het energieprestatiecertificaat, vermeld in artikel 9.2.1 van het Energiebesluit van 19 november 2010;
4° niet-energiezuinige eengezinswoning of appartement: een eengezinswoning met een energielabel E of F die in het Vlaamse Gewest ligt en een appartement met een energielabel D, E of F dat in het Vlaamse Gewest ligt, en waarbij dat energielabel blijkt uit een energieprestatiecertificaat dat niet ouder is dan 2019.
```

### flemish-housing-code-government-decree-2021 p-210e18fce3106f990e9e4b33 (cited by lk-54232385-de2f-4b86-9b89-5f2b0db4fa3c)

```text
§ 2. De kredietgever is er toe gemachtigd om binnen de beschikbare begrotingskredieten een energetische renovatielening toe te kennen samen met de lening, vermeld in punt 1°, aan natuurlijke personen die voldoen aan de volgende voorwaarden:
1° ze verwerven met een lening, vermeld in artikel 5.117, eerste lid, 4°, de volle eigendom van een niet-energiezuinige eengezinswoning of een niet-energiezuinig appartement waarvoor de authentieke akte is verleden na 31 december 2020 maar vóór 1 januari 2025;
2° ze verbinden zich tot de grondige energetische renovatie van de eengezinswoning of het appartement, vermeld in punt 1°.
```

### flemish-housing-code-government-decree-2021 p-3936393b4dec9452a70c30a2 (cited by lk-54232385-de2f-4b86-9b89-5f2b0db4fa3c)

```text
§ 3. De energetische renovatielening heeft een rentevoet van 0% als de ontlener de voorwaarden, vermeld in deze paragraaf, naleeft.
De ontlener realiseert de grondige energetische renovatie van de niet-energiezuinige eengezinswoning of het niet-energiezuinig appartement.
Tegenover de toekenning van een energetische renovatielening met een bedrag van maximaal 30.000 euro verbindt de ontlener zich ertoe om binnen vijf jaar na de datum van de verwerving van de eengezinswoning of het appartement de niet-energiezuinige eengezinswoning energetisch te renoveren tot minstens energielabel C en het niet-energiezuinige appartement tot minstens energielabel B.
Tegenover de toekenning van de energetische renovatielening met een bedrag van maximaal 45.000 euro verbindt de ontlener zich ertoe om binnen vijf jaar na de datum van de verwerving van de eengezinswoning of het appartement de niet-energiezuinige eengezinswoning energetisch te renoveren tot minstens energielabel B en het niet-energiezuinige appartement tot minstens energielabel A.
Tegenover de toekenning van een energetische renovatielening met een bedrag van maximaal 60.000 euro verbindt de ontlener zich ertoe om binnen vijf jaar na de datum van de verwerving van de eengezinswoning de niet-energiezuinige eengezinswoning energetisch te renoveren tot minstens energielabel A.
Met behoud van de toepassing van de termijn van drie jaar, vermeld in artikel 5.130, tweede lid, legt de ontlener binnen vijf jaar na de datum van de authentieke akte van verwerving van de niet-energiezuinige eengezinswoning of het niet-energiezuinige appartement een nieuw energieprestatiecertificaat voor aan de kredietgever.
```

### flemish-housing-code-government-decree-2021 p-337ca84f75aa468b8a3d124f (cited by lk-54232385-de2f-4b86-9b89-5f2b0db4fa3c)

```text
§ 4. Als de ontlener de voorwaarden, vermeld in paragraaf 3, niet naleeft, is hij op de energetische renovatielening een intrest verschuldigd die gelijk is aan de referentierentevoet bij het aangaan van de lening, vermeld in artikel 5.117, eerste lid, 4°, verhoogd met twee procentpunten.
De kredietgever brengt de ontlener op de hoogte van de toekomstige maandelijks te betalen aflossing van de energetische renovatielening, verhoogd met de intrest, en vordert het genoten voordeel terug. De kredietgever vordert het genoten voordeel niet terug bij een vervroegde terugbetaling van de lening als gevolg van het overlijden van de ontlener of als gevolg van overmacht.
In afwijking van het tweede lid vordert de kredietgever alleen een percentage van het genoten voordeel terug. Dat percentage bedraagt:
1° 25% als de ontlener zich ertoe heeft verbonden energielabel A te behalen na de grondige energetische renovatie, maar slechts energielabel B heeft behaald, of als de ontlener zich ertoe heeft verbonden energielabel B te behalen na de grondige energetische renovatie, maar slechts energielabel C heeft behaald;
2° 50% als de ontlener zich ertoe heeft verbonden energielabel A te behalen na de grondige energetische renovatie, maar slechts energielabel C heeft behaald.
```

### flemish-housing-code-government-decree-2021 p-1128f5caa89dc491b9e83c8f (cited by lk-54232385-de2f-4b86-9b89-5f2b0db4fa3c)

```text
§ 5. Bij de toekenning van een energetische renovatielening zijn artikel 5.117 tot en met 5.123, artikel 5.125, artikel 5.127 tot en met 5.132 en artikel 5.135 en 5.136 van toepassing.
In afwijking van artikel 5.119 wordt de maximale verkoopwaarde van de eengezinswoning of het appartement verhoogd met 50% van de kostprijs van de werken die worden gefinancierd met de energetische renovatielening.
In afwijking van artikel 5.127 bedraagt de duur van de energetische renovatielening ten hoogste driehonderd maanden. De duur van de energetische renovatielening is niet langer dan de duur van de lening, vermeld in artikel 5.117, eerste lid, 4°.
```

### flemish-housing-code-government-decree-2021 p-d075629dcac31b8d93356341 (context by lk-54232385-de2f-4b86-9b89-5f2b0db4fa3c)

```text
In deze titel wordt verstaan onder:
1° aanvraagdatum: de datum waarop de aanvraag van de verzekering is ingediend conform artikel 5.157 en die vermeld staat in de ontvangstmelding van het VWF;
2° aanvrager: de lener die de verzekering gewaarborgd wonen aanvraagt conform artikel 5.157;
3° gemiddeld maandelijks netto-inkomen:
a) van een werknemer: het gemiddelde over de laatste zes maanden die aan de werkloosheid of de arbeidsongeschiktheid voorafgaan, van het bruto belastbare maandloon, verminderd met het personenbelastingtarief dat erop van toepassing is. Voor seizoenarbeid wordt het gemiddelde berekend over de laatste twaalf maanden;
b) van een zelfstandige: het twaalfde deel van het nettoresultaat van het laatst beschikbare aanslagjaar, verlaagd met de basisbelasting en verhoogd met de belastingvermindering op de belastingvrije sommen. Als bij de laatst beschikbare aanslag het huwelijksquotiënt is toegepast, wordt het nettoresultaat bovendien verminderd met de basisbelasting voor de partner en verhoogd met de belastingvermindering op de belastingvrije som voor de partner;
4° inkomen: het aan de personenbelasting onderworpen inkomen van de lener;
5° lener: een of meer natuurlijke personen die de hypothecaire lening aangaan;
6° lening: een hypothecair krediet als vermeld in artikel I.9, 53° /1°, van het Wetboek Economisch Recht, gewaarborgd door een hypotheek of een voorrecht op de te kopen of te bouwen woning;
7° nettovervangingsinkomen: het brutovervangingsinkomen, verminderd met het personenbelastingtarief dat erop van toepassing is;
8° persoon ten laste:
a) het inwonende kind dat op de datum van de aanvraag van de verzekering geen achttien jaar is of dat op die datum recht geeft op gezinsbijslagen;
b) de aanvrager of een familielid dat deel uitmaakt van zijn gezin en met hem de woning betrekt of zal betrekken, als de aanvrager of het familielid als ernstig gehandicapt wordt beschouwd conform het besluit van de Vlaamse Regering van 12 oktober 1988 tot bepaling van de attesten die in aanmerking worden genomen om een ernstige handicap vast te stellen.
```

### flemish-vlarem-ii-1995 p-0b51862bac06df15f9cb9289 (context by lk-7016b71a-2f4a-42a2-af92-000000000015)

```text
ART. 5.9.2.1. (vanaf )
```

### flemish-vlarem-ii-1995 p-9706b9a81ae8469647d98d50 (cited by lk-7016b71a-2f4a-42a2-af92-000000000015, lk-7016b71a-2f4a-42a2-af92-000000000016)

```text
§ 1. Een stal dient gebouwd uit duurzame en degelijke materialen overeenkomstig een code van goede praktijk, of bij ontstentenis daarvan volgens de regels van goed vakmanschap, onder het toezicht van een architekt, een ingenieur-architect, een burgerlijk bouwkundig ingenieur, een industrieel ingenieur bouwkunde of een landbouwkundig ingenieur of een bio-ingenieur derwijze dat de hinder voor het leefmilieu wordt voorkomen of beperkt tot de normale burenlast.
```

### flemish-vlarem-ii-1995 p-9c51ab8e48cb5b0274cd3b25 (cited by lk-7016b71a-2f4a-42a2-af92-000000000015, lk-7016b71a-2f4a-42a2-af92-000000000016)

```text
§ 2. De volle vloeren van een stal zijn uitgevoerd in verhard materiaal. Ze moeten mestdicht zijn. Indien nodig dient de mestdichtheid verzekerd te worden door een mestbestendige afdichtingslaag. Deze vloeren hellen af teneinde een gemakkelijke afvoer van mest, mengmest of spoelwaters te verzekeren.
```

### flemish-vlarem-ii-1995 p-149e0225adb13bd1ac71d973 (context by lk-7016b71a-2f4a-42a2-af92-000000000015, lk-7016b71a-2f4a-42a2-af92-000000000016)

```text
§ 8. In de gevallen waarin de overwogen maatregelen op techni­sche gronden niet overeenstemmen met de beste beschikbare technieken dient voorafgaan­delijk een toelating tot afwij­king van de bepa­lingen van § 7 over­eenkomstig het bepaal­de in hoofdstuk 1.2. van dit besluit bekomen. Onge­acht de gekozen metho­de en voordat de toelating tot afwijking respec­tievelijk de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit ­wordt ver­leend, wordt de recht­vaar­diging van deze gron­den, via de geëigende kana­len aan de EU-Commis­sie medege­deeld.
```

### flemish-vlarem-ii-1995 p-e441ea997c66d07e30e989d8 (cited by lk-7016b71a-2f4a-42a2-af92-000000000015, lk-7016b71a-2f4a-42a2-af92-000000000016)

```text
ART. 5.9.1.1. (vanaf 2022-11-26)
De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in de sub-rubrieken 9.1, 9.2, 9.3, 9.4, 9.5, 9.6, 9.7, 9.8 en 9.9 van de indelingslijst alsmede op de opslagplaatsen van dierlijke mest bedoeld in subrubriek 28.2 van de indelingslijst die zijn gehecht aan voormelde inrichtingen.
```

### flemish-vlarem-ii-1995 p-7bbafd93063866bf37a58586 (context by lk-7016b71a-2f4a-42a2-af92-000000000015, lk-7016b71a-2f4a-42a2-af92-000000000016)

```text
ART 5.9.11.3. (vanaf 2022-11-26)
Het gebruik van bedrijfseigen kippenmest als brandstof is toegestaan als aan de bepalingen uit de EU-Verordening nr. 592/2014 is voldaan en de vrijkomende energie steeds nuttig kan worden toegepast. In afwijking van artikel 5.9.11.2 dient niet voldaan te worden aan de bepalingen vermeld in artikel 5.28.3.5.1.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-fce077407baa88e74a356b08 (context by lk-7016b71a-2f4a-42a2-af92-000000000015, lk-7016b71a-2f4a-42a2-af92-000000000016)

```text
5.7.15.2. (23/02/2017 - ...)
[Afdeling 5.7.16. Batchprocessen in de fijnchemie en de farmacie]
5.7.16.1.
5.7.16.1. (... - ...)
[Afdeling 5.7.17. Productie van soda (ing. BVR 16 mei 2014, art. 174, I: 4 oktober 2014)]
5.7.17.1.
5.7.17.1. (03/11/2026 - ...)
5.7.17.2.
5.7.17.2. (04/10/2014 - ...)
HOOFDSTUK 5.8. DIAMANTBEWERKING
5.8.0.1.
5.8.0.1. (04/10/2014 - ...)
HOOFDSTUK 5.9. DIEREN
Afdeling 5.9.1. Toepassingsgebied
5.9.1.1.
5.9.1.1. (26/11/2022 - ...)
5.9.1.2.
5.9.1.2. (01/03/2009 - ...)
Afdeling 5.9.2. [Bijkomende voorwaarden voor de beperking van ammoniakemissie (verv. BVR 18 maart 2016, art. 53, I: 5 september 2016)]
Stallen
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-0d72c7e08c0708f8aa9ff89c (cited by lk-7016b71a-2f4a-42a2-af92-000000000015, lk-7016b71a-2f4a-42a2-af92-000000000016)

```text
5.9.2.1.
5.9.2.1. (... - ...)
Bijkomende [constructie- en gebruiksvoorwaarden (verv. BVR 7 juni 2013, art. 133, I: 20 september 2013)] voor stallen met betrekking tot de beperking van ammoniakemissie
5.9.2.1bis.
5.9.2.1bis. (16/10/2023 - ...)
Opslagplaatsen voor vaste dierlijke mest buiten de stal
5.9.2.2.
5.9.2.2. (01/10/2019 - ...)
Opslagplaatsen voor mengmest
5.9.2.3.
5.9.2.3. (... - ...)
5.9.2.3. (23/02/2017 - ...)
[Plaatsen voorzien voor mestbewerkings of mestverwerkingsinstallaties]
5.9.2.4.
5.9.2.4. (... - ...)
Afdeling 5.9.3. Algemene voorwaarden met betrekking tot de ligging van stallen
5.9.3.1.
5.9.3.1. (01/03/2009 - ...)
Afdeling 5.9.4. Bijkomende voorwaarden met betrekking tot de ligging van varkensstallen
Waarderingspunten
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-b71f7b37dbcf6dd2d5f21a8f (context by lk-7016b71a-2f4a-42a2-af92-000000000015, lk-7016b71a-2f4a-42a2-af92-000000000016)

```text
5.9.4.1.
5.9.4.1. (23/02/2017 - ...)
Waarderingspunten per inrichting
5.9.4.2.
5.9.4.2. (... - ...)
Verbods- en afstandsregels
5.9.4.3.
5.9.4.3. (05/03/2010 - ...)
5.9.4.4.
5.9.4.4. (05/03/2010 - ...)
5.9.4.5.
5.9.4.5. (01/03/2009 - ...)
5.9.4.6.
5.9.4.6. (05/03/2010 - ...)
Afdeling 5.9.5. Bijkomende voorwaarden met betrekking tot de ligging van pluimveestallen
Waarderingspunten
5.9.5.1.
5.9.5.1. (23/02/2017 - ...)
Waarderingspunten per inrichting
5.9.5.2.
```

### flemish-vlarem-ii-1995 p-f0205d4e3a8188f227d0ee04 (context by lk-7016b71a-2f4a-42a2-af92-000000000015, lk-7016b71a-2f4a-42a2-af92-000000000016)

```text
Voor nieuwe systemen, die niet in deze tabel voor­ko­men, kan de aanvra­ger, steunend op een gelijk­waar­dige benadering als deze van voormelde tabel, een gemoti­veerd voorstel doen van bepa­ling van het aan­tal pun­ten. Dit voorstel kan gevoegd worden, hetzij bij het dossier voor een omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, hetzij bij een afwij­kingsaan­vraag op bepalin­gen van dit reglement.
```

### flemish-vlarem-ii-1995 p-177ef3b38459a606f3451472 (cited by lk-7016b71a-2f4a-42a2-af92-000000000015, lk-7016b71a-2f4a-42a2-af92-000000000016)

```text
ART. 5.9.10.1. (vanaf 2017-02-23)
Onverminderd de in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit opgelegde voorwaarden dienen de bestaande stallen en mestopslagplaatsen binnen een termijn van 1 jaar vanaf de datum van inwerkingtreding van dit besluit te voldoen aan de voorwaarden bepaald in artikel 5.9.2.1., § 3, 5.9.2.2. § 1, 2 en 4 en 5.9.2.3., § 1 en in de afdelingen 5.9.7. tot en met 5.9.9. van dit besluit.
```

### flemish-vlarem-ii-1995 p-d9bd884cb76ac9a5eb268ef8 (context by lk-7016b71a-2f4a-42a2-af92-000000000015, lk-7016b71a-2f4a-42a2-af92-000000000016)

```text
ART. 5.9.12.2. (vanaf 2017-02-23)
De inrichting is voorzien van een omheining die de dieren belet te ontsnappen. Aan de zijkanten die uitgeven op andermans woning en op de openbare weg, moet die omheining uit ondoorzichtige elementen met een minimale hoogte van twee meter bestaan. Er moet in een afsluitpoort voorzien worden zodat onbevoegden geen toegang hebben.
De hokken moeten een afdoende geluidsisolatie hebben en rond de hokken en de speelweiden moet er een beplanting worden aangebracht zodat de dieren niet gestoord worden door de omgeving.
Het is verboden inrichtingen waarin meer dan tien honden worden gehouden te exploiteren die geheel gelegen zijn in een woongebied, ander dan een woongebied met een landelijk karakter, of in een woonuitbreidingsgebied.
Alle rustverstorende activiteiten zijn verboden tussen 22 en 7 uur.
De honden worden tussen 22 en 7 uur binnengehouden, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
Kadavers van honden moeten door een destructiebedrijf verwijderd worden. In afwachting van ophaling worden ze in een gesloten recipiënt bewaard.
```

### flemish-vlarem-ii-1995 p-daba1ad11a1c421daa62aa5a (context by lk-7016b71a-2f4a-42a2-af92-000000000015, lk-7016b71a-2f4a-42a2-af92-000000000016)

```text
§ 1. De bepalingen van de delen 3, 4 en 5 van dit besluit zijn getroffen ter uitvoering van het decreet van 28 juni 1985 betreffende de milieuvergunning, titel III of titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid. Ze zijn van toepassing alle ingedeelde inrichtingen of activiteiten, vermeld in artikel 5.1.1, 8°, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid.
```

### flemish-vlarem-ii-1995 p-f5d820cbdf247c4823fea65f (cited by lk-7016b71a-2f4a-42a2-af92-000000000015, lk-7016b71a-2f4a-42a2-af92-000000000016)

```text
§ 2. Voor nieuwe inrichtingen gelden ze onmiddellijk. Ze gelden eveneens onmiddellijk voor:
- inrichtingen of onderdelen ervan waarvan de exploitatie niet meer vergund is en waarvoor voor het verstrijken van de vergunningstermijn geen aanvraag tot hervergunning is ingediend of melding is gebeurd,
- inrichtingen of onderdelen ervan waarvan de exploitatie na uitputting van de beroepsmiddelen definitief geweigerd werd.
```

### flemish-vlarem-ii-1995 p-793d3fd5fc485f34c5110bdd (cited by lk-7016b71a-2f4a-42a2-af92-000000000015, lk-7016b71a-2f4a-42a2-af92-000000000016)

```text
§ 3. Voor bestaande inrichtingen en veranderingen aan bestaande inrichtingen gelden ze overeenkomstig de overgangsbepalingen in Hoofdstuk 3.2. van dit deel, of overeenkomstig de daarvan afwijkende bepalingen in de delen 4 en 5 van dit besluit.
```

### flemish-vlarem-ii-1995 p-b2c6c787eed1d70c7bacdfda (context by lk-7016b71a-2f4a-42a2-af92-000000000015, lk-7016b71a-2f4a-42a2-af92-000000000016)

```text
§ 4. Voor nieuwe inrichtingen die op datum van inwerkingtreden van dit besluit regelmatig vergund dan wel gemeld zijn, gelden ze eveneens overeenkomstig de in § 3 bedoelde overgangsbepalingen, maar enkel voor wat die voorwaarden betreft die strenger zijn dan de voorwaarden die op datum van inwerkingtreden van dit besluit reeds van toepassing waren op hun uitbating.
```

### flemish-vlarem-ii-1995 p-2b72bd972693470267f7b5a0 (context by lk-7016b71a-2f4a-42a2-af92-000000000015, lk-7016b71a-2f4a-42a2-af92-000000000016)

```text
§ 1. Behoudens afwijking in de desbetreffende bepalingen van dit besluit moeten bestaande inrichtingen voldoen aan alle voorwaarden, opgelegd in de voor die inrichting lopende omgevingsvergunningen voor de exploitatie van de ingedeelde inrichting of activiteit.
```

### flemish-vlarem-ii-1995 p-231bb9ab807d78c21f35c16c (cited by lk-7016b71a-2f4a-42a2-af92-000000000015, lk-7016b71a-2f4a-42a2-af92-000000000016)

```text
§ 2. De voorwaarden uit lopende vergunningen die strenger zijn dan de voorschriften van dit besluit blijven onverminderd van kracht voor de duur van de lopende vergunning. De bevoegde vergunningverlenende overheid kan deze bestaande voorwaarden evenwel wijzigen, ondermeer door ze op verzoek van de exploitant aan te passen aan de voorwaarden van dit besluit.
```

### flemish-vlarem-ii-1995 p-5b539a484b5d330c5db0b562 (cited by lk-7016b71a-2f4a-42a2-af92-000000000015, lk-7016b71a-2f4a-42a2-af92-000000000016)

```text
§ 3. Zijn (bepaalde) voorwaarden uit lopende vergunningen minder streng dan de voorschriften van dit besluit, dan dienen de strengere voorschriften van dit besluit, en de eventuele bijkomende voorschriften ervan, nageleefd met ingang van 1 januari 1996 behalve voor de hierna bepaalde voorschriften, die van toepassing zijn vanaf:
a) ...
b) 1 januari 1999 voor de door dit besluit voor nieuwe inrichtingen voorgeschreven emissie- of constructienormen, andere dan onder a vermelde, wanneer geen specifieke regelingen voor bestaande inrichtingen zijn vastgesteld;
c) 1 januari 1997 voor de door dit besluit voor bestaande inrichtingen voorgeschreven specifieke emissiegrenswaarden; deze voor bestaande inrichtingen geldende normen blijven van toepassing, tot de desbetreffende inrichting door een nieuwe wordt vervangen, ongeacht eventuele tussentijdse hernieuwing van de vergunning maar onverminderd de bevoegdheid van de vergunningverlenende overheid om de vergunningsvoorwaarden te wijzigen.
(In afwijking van artikel 3.2.1.2, § 3, en tenzij anders vermeld in de desbetreffende bepalingen moeten bestaande inrichtingen aan de strengere en bijkomende voorschriften die door het B.V.R. 19 januari 1999 aan dit besluit worden toegevoegd, voldoen:
1° vanaf 1 januari 2003 voor de strengere of bijkomende voorschriften die emissie- of constructienormen betreffen;
2° vanaf 1 januari 2000 voor de strengere of bijkomende voorschriften die geen emissie- of constructienormen betreffen;
zie: B.V.R. 19 januari 1999, art. 301, B.S., 31 maart 1999)
```

### flemish-vlarem-ii-1995 p-998d2c6ee921c6e952179e6c (context by lk-7016b71a-2f4a-42a2-af92-000000000015, lk-7016b71a-2f4a-42a2-af92-000000000016)

```text
§ 4. In afwijking op de voorgaande paragrafen worden alle bepalingen in de lopende vergunningen met betrekking tot emissiejaarverslagen, meetstrategieen en meetfrequenties onmiddellijk vervangen door de bepalingen van dit besluit.
```

### flemish-vlarem-ii-1995 p-771c269725015a8a314a71e7 (cited by lk-7016b71a-2f4a-42a2-af92-000000000015, lk-7016b71a-2f4a-42a2-af92-000000000016)

```text
§ 5. De bepalingen van de paragrafen 1 tot en met 4 zijn van overeenkomstige toepassing op de meldingsplichtige inrichtingen.
```

### flemish-vlarem-ii-1995 p-cafd1dadd5b56693fbddd637 (context by lk-7016b71a-2f4a-42a2-af92-000000000015, lk-7016b71a-2f4a-42a2-af92-000000000016)

```text
ART. 3.2.2.2. (vanaf 2017-02-23)
De inplantingsregels zijn niet van toepassing op de verandering van een bestaande inrichting die beperkt is tot maximaal 100 % van de exploitatie die op 1 januari 1993 was toegelaten.
In afwijking van het eerste lid gelden de inplantingsregels waarvan de toepassing louter het gevolg is van een wijziging van de indelingslijst of van de plannen van aanleg of ruimtelijke uitvoeringsplannen, evenmin voor de verandering van de bestaande inrichting die beperkt is tot maximaal 100 % van de exploitatie die op de datum van de inwerkingtreding van de wijzigende bepalingen was toegelaten.
```

### flemish-vlarem-ii-1995 p-c838b76466f43dc529bb350a (context by lk-7016b71a-2f4a-42a2-af92-000000000015, lk-7016b71a-2f4a-42a2-af92-000000000016)

```text
ART. 3.2.1.1. (vanaf 2012-03-31)
Tenzij anders vermeld in de milieuvoorwaarden, zijn de inplantingsregels niet van toepassing op een bestaande inrichting of op de toegelaten verandering eraan als die het recht tot exploitatie, verkregen uit een verleende vergunning of melding, verhinderen, en bij hernieuwing van die vergunning.
```

### flemish-vlarem-ii-1995 p-b9a42b4b6ac6d8f803830a7d (cited by lk-7016b71a-2f4a-42a2-af92-000000000015, lk-7016b71a-2f4a-42a2-af92-000000000016)

```text
ART. 3.2.2.1. (vanaf 2012-03-31)
Met behoud van de afwijkende regeling inzake toepassing van de inplantingsregels, vermeld in artikel 3.2.1.1 en 3.2.2.2, gelden de overgangsbepalingen voor bestaande inrichtingen, vermeld in afdeling 3.2.1, niet voor onderdelen van een inrichting die na 1 januari 1993 bij een bestaande inrichting werden of worden gevoegd, ongeacht de grootte ervan.
```

### flemish-vlarem-ii-1995 p-1313a067a5d2c7e6b91dfc78 (context by lk-7016b71a-2f4a-42a2-af92-000000000015, lk-7016b71a-2f4a-42a2-af92-000000000016)

```text
ART. 4.2.2.1.1. (vanaf 2012-03-31)
De algemene voorwaarden voor het lozen in de gewone oppervlaktewateren en/of voor lozingen gelegen in het individueel te optimaliseren buitengebied van bedrijfsafvalwater dat geen gevaarlijke stoffen bevat, luiden als volgt :
1° het te lozen bedrijfsafvalwater dat in zoda­nige hoe­veelheid pathogene kiemen bevat dat het ontvan­gende water er gevaar­lijk door kan worden besmet, moet ont­smet worden;
2° de pH van het geloosde bedrijfsafvalwa­ter mag niet meer dan 9 of niet minder dan 6,5 bedragen; indien het geloosde bedijf­safvalwater afkomstig is van het gebruik van een gewoon opper­vlaktewater en/of van grondwa­ter, kan voor de bepa­ling van de grens­waarden van de pH de natuur­lijke pH van het bedoel­de opper­vlak­tewa­ter en/of grondwa­ter aange­nomen worden indien die pH meer dan 9 of minder dan 6,5 bedraagt;
3° het biochemische zuurstofverbruik in vijf dagen bij 20°C in het geloosde bedijfsafval­wa­ter mag niet meer bedragen dan 25 mil­ligram zuurstofverbruik per liter;
4° de temperatuur van het geloosde bedrijfs­af­valwa­ter mag 30°C niet over­schrij­den; mits uitdrukkelijk in de vergunning opge­nomen, is bij een buitentempe­ratuur van 25°C of meer of bij een koelwaterinname met een temperatuur van 20°C of meer evenwel een over­schrijding tot 35°C toege­staan, in zoverre hier­door de temperatuur, vermeld in de milieukwaliteits­normen voor het ontvangende oppervlaktewa­ter niet wordt over­schreden;
5° in het geloosde bedijfsafvalwater mogen de vol­gende gehal­ten niet over­schre­den worden:
a) 0,5 milliliter per liter voor de bezink­bare stof­fen (tij­dens een stati­sche bezin­king van twee uur);
b) 60 milligram per liter voor de zweven­de stof­fen;
c) 5 milligram per liter voor de perchloorethyleenextraheerbare apolaire stoffen
d) 3 milligram per liter voor de som van anionische, niet-ionogene en kationische oppervlakteactieve stoffen
6° indien het geloosde bedrijfsafvalwater af­komstig is van het gebruik van een gewoon opper­vlaktewater en/of van grondwater kun­nen de waarden vastgelegd in sub 3° en sub 5° van dit ar­tikel vermeer­derd wor­den met het gehalte in het opgeno­men water;
7° een representatief monster van het ge­loosde be­drijfs­afval­water mag geen oliën, vetten of andere drijvende stoffen be­vatten in zulke hoeveelheden dat een drijven­de laag op ondub­bel­zinnige wijze kan vastgesteld wor­den; in geval van twij­fel, kan dit vast­ge­steld worden door het monster over te gieten in een scheit­rechter en door vervolgens na te gaan of twee fasen gescheiden kunnen wor­den.
```

### flemish-vlarem-ii-1995 p-48da6d7684e6d9148a1ac489 (cited by lk-7016b71a-2f4a-42a2-af92-000000000015, lk-7016b71a-2f4a-42a2-af92-000000000016)

```text
ART. 1.1.2. (vanaf 2026-11-03 tot 2026-12-10)
Tenzij het in dit besluit andersluidend is bepaald, zijn de definities, vermeld in artikel 2 van het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning, ook van toepassing in dit besluit.
Voor de toepassing van dit besluit gelden bijkomend de hierna opgenomen definities. Deze zijn thematisch gerangschikt in functie van de betrokken tekstonderdelen, maar zijn - behoudens afwijkende bepaling - eveneens van toepassing op dezelfde termen en begrippen in andere tekstonderdelen.
DEFINITIES ALGEMEEN
- decreet van 25 april 2014 : het decreet van 25 april 2014 betreffende de omgevingsvergunning.
- "verontreinigingsfactoren": vaste stoffen, vloeistoffen, gassen, micro-organismen, energievormen zoals warmte, stralingen, licht, geluid en andere trillingen;
- "immissie": de wijziging van de aanwezigheid van verontreinigingsfactoren in atmosfeer, bodem of water rond één of meer bronnen van verontreiniging ten gevolge van emissie uit deze bron of bronnen;
- "waterwingebied" en "beschermingszone type I, II en III": het als dusdanig in toepassing van het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer afgebakende gebied, respectievelijk zone;
- "bijlage 2B": lijst 2B van bijlage 2 bij Titel I van het VLAREM
- "bijlage 2C": lijst 2C van bijlage 2 bij Titel I van het VLAREM
- "code van goede praktijk": geschreven en publiek toegankelijke regels met betrekking tot de bouw, het transport, het plaatsen, het uitbaten, het onderhouden en het eventueel ontmantelen van een inrichting of een onderdeel ervan, met inbegrip van de toepasselijke productnormen en de bij de betrokken beroepscategorieën algemeen aanvaarde regels van goed vakmanschap.
Worden in elk geval beschouwd als code van goede praktijk:
a. de toepasselijke bepalingen in de Belgische wetten, decreten en besluiten,
b. de Belgische normen,
c. de normen uitgegeven door het Comité Européen de Normalisation (C.E.N.),
d. de normen uitgegeven door de Vlaamse Instelling voor Technologisch Onderzoek (VITO),
e. de normen uitgegeven door de International Organisation for Standardisation (I.S.O.),
f. de regels uitgegeven door de erkende controle-instellingen of de milieudeskundigen, erkend in de toepasselijke disciplines,
g. de regels uitgegeven door de constructeurs of verdelers van installaties of onderdelen ervan;
in geval van onderlinge tegenstrijdigheden is bovenvermelde volgorde bepalend;
```

### flemish-vlarem-ii-1995 p-1d26ed08da7f0a08e7467395 (cited by lk-7016b71a-2f4a-42a2-af92-000000000015, lk-7016b71a-2f4a-42a2-af92-000000000016)

```text
- "Milieutechnische eenheid": verschillende ingedeelde inrichtingen, met inbegrip van hun exploitatieterrein en de overige onroerende goederen waarmee zij verbonden zijn, die als een geheel moeten worden beschouwd met het oog op het beoordelen van het nadeel dat zij kunnen berokkenen aan mens of milieu.
Een gegeven dat kan wijzen op de aanwezigheid van een milieutechnische eenheid is de onderlinge geografische, materiële of operationele samenhang van inrichtingen, die gepaard gaat met een relatieve afscheiding van het geheel van deze inrichtingen ten opzichte van andere inrichtingen.
Het feit dat verschillende inrichtingen een verschillend eigendomsstatuut hebben, belet niet dat zij een milieutechnische eenheid kunnen vormen.
- "bestaande ingedeelde inrichting": tenzij anders in de bepalingen (met inbegrip van de andere definities) van dit besluit vermeld, de ingedeelde inrichtingen of onderdelen van ingedeelde inrichtingen:
- waarvoor de exploitatie op 1 januari 1993 was vergund, of waarvoor vóór 1 september 1991 een vergunningsaanvraag is ingedien;
- of, die op 1 januari 1993 in bedrijf zijn gesteld, vóór 1 september 1991 niet vergunningsplichtig waren, en waarvoor voor 1 maart 1993 een vergunningsaanvraag is ingediend;
- of, wanneer het in de derde klasse ingedeelde inrichtingen betreft, die op 1 januari 1993 in bedrijf zijn gesteld en waarvoor de melding gebeurde voor 1 maart 1993;
- of, die op 1 januari 1993 niet ingedeeld waren, en het tengevolge een wijziging van of aanvulling op de indelingslijst nadien wel werden of worden, en die op dat ogenblik reeds in uitbating of gebruik waren of zijn.
- "nieuwe ingedeelde inrichting":
```

### flemish-vlarem-ii-1995 p-0e691aa47f45e3ccd123aff4 (context by lk-7016b71a-2f4a-42a2-af92-000000000015, lk-7016b71a-2f4a-42a2-af92-000000000016)

```text
§ 1 ingedeelde inrichtingen die niet beantwoorden aan de criteria terzake "bestaande inrichtingen",
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-60c08c22d6f7ea1d47f31e3d (cited by lk-7016b71a-2f4a-42a2-af92-000000000015, lk-7016b71a-2f4a-42a2-af92-000000000016)

```text
ART. 1.1.2. (vanaf 2026-12-12)
Tenzij het in dit besluit andersluidend is bepaald, zijn de definities, vermeld in artikel 2 van het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning, ook van toepassing in dit besluit.
Voor de toepassing van dit besluit gelden bijkomend de hierna opgenomen definities. Deze zijn thematisch gerangschikt in functie van de betrokken tekstonderdelen, maar zijn - behoudens afwijkende bepaling - eveneens van toepassing op dezelfde termen en begrippen in andere tekstonderdelen.
DEFINITIES ALGEMEEN
- decreet van 25 april 2014 : het decreet van 25 april 2014 betreffende de omgevingsvergunning.
- "verontreinigingsfactoren": vaste stoffen, vloeistoffen, gassen, micro-organismen, energievormen zoals warmte, stralingen, licht, geluid en andere trillingen;
- "immissie": de wijziging van de aanwezigheid van verontreinigingsfactoren in atmosfeer, bodem of water rond één of meer bronnen van verontreiniging ten gevolge van emissie uit deze bron of bronnen;
- "waterwingebied" en "beschermingszone type I, II en III": het als dusdanig in toepassing van het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer afgebakende gebied, respectievelijk zone;
- "bijlage 2B": lijst 2B van bijlage 2 bij Titel I van het VLAREM
- "bijlage 2C": lijst 2C van bijlage 2 bij Titel I van het VLAREM
- "code van goede praktijk": geschreven en publiek toegankelijke regels met betrekking tot de bouw, het transport, het plaatsen, het uitbaten, het onderhouden en het eventueel ontmantelen van een inrichting of een onderdeel ervan, met inbegrip van de toepasselijke productnormen en de bij de betrokken beroepscategorieën algemeen aanvaarde regels van goed vakmanschap.
Worden in elk geval beschouwd als code van goede praktijk:
a. de toepasselijke bepalingen in de Belgische wetten, decreten en besluiten,
b. de Belgische normen,
c. de normen uitgegeven door het Comité Européen de Normalisation (C.E.N.),
d. de normen uitgegeven door de Vlaamse Instelling voor Technologisch Onderzoek (VITO),
e. de normen uitgegeven door de International Organisation for Standardisation (I.S.O.),
f. de regels uitgegeven door de erkende controle-instellingen of de milieudeskundigen, erkend in de toepasselijke disciplines,
g. de regels uitgegeven door de constructeurs of verdelers van installaties of onderdelen ervan;
in geval van onderlinge tegenstrijdigheden is bovenvermelde volgorde bepalend;
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-9cc7bd580decffd86f33ddef (cited by lk-7016b71a-2f4a-42a2-af92-000000000015, lk-7016b71a-2f4a-42a2-af92-000000000016)

```text
- "Milieutechnische eenheid": verschillende ingedeelde inrichtingen, met inbegrip van hun exploitatieterrein en de overige onroerende goederen waarmee zij verbonden zijn, die als een geheel moeten worden beschouwd met het oog op het beoordelen van het nadeel dat zij kunnen berokkenen aan mens of milieu.
Een gegeven dat kan wijzen op de aanwezigheid van een milieutechnische eenheid is de onderlinge geografische, materiële of operationele samenhang van inrichtingen, die gepaard gaat met een relatieve afscheiding van het geheel van deze inrichtingen ten opzichte van andere inrichtingen.
Het feit dat verschillende inrichtingen een verschillend eigendomsstatuut hebben, belet niet dat zij een milieutechnische eenheid kunnen vormen.
- "bestaande ingedeelde inrichting": tenzij anders in de bepalingen (met inbegrip van de andere definities) van dit besluit vermeld, de ingedeelde inrichtingen of onderdelen van ingedeelde inrichtingen:
- waarvoor de exploitatie op 1 januari 1993 was vergund, of waarvoor vóór 1 september 1991 een vergunningsaanvraag is ingedien;
- of, die op 1 januari 1993 in bedrijf zijn gesteld, vóór 1 september 1991 niet vergunningsplichtig waren, en waarvoor voor 1 maart 1993 een vergunningsaanvraag is ingediend;
- of, wanneer het in de derde klasse ingedeelde inrichtingen betreft, die op 1 januari 1993 in bedrijf zijn gesteld en waarvoor de melding gebeurde voor 1 maart 1993;
- of, die op 1 januari 1993 niet ingedeeld waren, en het tengevolge een wijziging van of aanvulling op de indelingslijst nadien wel werden of worden, en die op dat ogenblik reeds in uitbating of gebruik waren of zijn.
- "nieuwe ingedeelde inrichting":
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-7c8c3e4088f66bbb9c889cb8 (context by lk-7016b71a-2f4a-42a2-af92-000000000015, lk-7016b71a-2f4a-42a2-af92-000000000016)

```text
§ 1 ingedeelde inrichtingen die niet beantwoorden aan de criteria terzake "bestaande inrichtingen",
```

### flemish-vlarem-ii-1995 p-4a30d9fa6b37e3d2e557c4bb (context by lk-7016b71a-2f4a-42a2-af92-000000000015)

```text
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | | B | M2 | O
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | | B | M2 | O
45.16. | De bewerking en verwerking, behalve het uitsluitend verpakken, van de volgende grondstoffen, al dan niet eerder bewerkt of onbewerkt, voor de fabricage van levensmiddelen of voeder van :
1° | uitsluitend dierlijke grondstoffen (andere dan uitsluitend melk) met een productiecapaciteit van meer dan 75 ton per dag eindproducten | 1 | M,X | A | M1 | O,S
2° | uitsluitend plantaardige grondstoffen met een productiecapaciteit van meer dan:
a) 300 ton per dag eindproducten | 1 | M,X | A | M1 | O,S
b) 600 ton per dag eindproducten als de installatie gedurende een periode van niet meer dan 90 opeenvolgende dagen in om het even welk jaar in bedrijf is | 1 | M,X | A | M1 | O,S
3° | dierlijke en plantaardige grondstoffen, zowel in gecombineerde als in afzonderlijke producten. Deze rubriek is van toepassing indien de productiecapaciteit in ton per dag één van de volgende drempels overschrijdt: | 1 | X | A
- 75 als A gelijk is aan of hoger is dan 10,
- [300- (22,5 x A)] in alle andere gevallen, waarin "A" het aandeel dierlijk materiaal is (in gewichtspercentage) van de productiecapaciteit in eindproducten. De verpakking is niet inbegrepen in het eindgewicht van het product. Deze onderafdeling is niet van toepassing als de grondstof uitsluitend melk is. (voetnoot C zie achteraan bijlage 1)
45.17. | [...]
45.18. | dierlijke bijproducten als vermeld in het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen De bewerking en verwerking van dierlijke mest vallen onder de toepassing van rubriek 28.3. Voor de toepassing van deze subrubriek gelden de bepalingen conform de verordening dierlijke bijproducten en de uitvoerende verordening (EU) nr. 142/2011.
1° | op- en overslag van dierlijke bijproducten | 3
2° | opslag en activiteiten van:
| a) | categorie 3-materiaal | 2 | G,T
| b) | categorie 2-materiaal | 1 | G,M,T | B | M2
| c) | categorie 1-materiaal | 1 | G,M,T | A | M2
[RP1]Hoe verhoudt zich dit tot de installatie?
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-b0b6ffa160c0c2ee06a933d6 (context by lk-7016b71a-2f4a-42a2-af92-000000000015)

```text
§3. In de inrichting is voldoende absorptiema­te­riaal aanwe­zig. Ver­ont­reinigd absorp­tiema­teriaal wordt afge­voerd naar een daartoe ge­schikte inrich­ting.
```

### flemish-vlarem-ii-1995 p-d728504d920e414c530ce438 (context by lk-7016b71a-2f4a-42a2-af92-000000000016)

```text
§ 3. Het is verboden vloeren van stallen, mestkanalen en mestkelders te voorzien van overstorten of afleidingskanalen naar een oppervlaktewater, een openbare riolering, een kunstmatige afvoerweg voor regenwater of naar een verliesput.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-250105fbd372b82b61d3b7f1 (context by lk-7016b71a-2f4a-42a2-af92-000000000016)

```text
- "pneumatisch spuiten": het verstuiven van verf door een snelle luchtstroom;
- "warm spuiten": het spuiten van verf waarvan de viscositeit van de verf is verlaagd door het verhogen van de tempera-tuur van de verf;
- "airless spuiten": het verstuiven van de verf zonder luchtstroom door deze onder zeer hoge druk van circa 4.000 tot circa 20.000 kPa door een nauwe hardmetalen sproeier te spuiten;
- "elektrostatisch spuiten": het verstuiven van verf door middel van een elektrische hoogspanning van circa 90 tot circa 175 kV;
- "elektroforetisch lakken": het aanbrengen van lak door middel van een dompeltank waarin zich de met water verdunbare lak bevindt en waarbij tussen het voorwerp en de wand van de tank een elektrische gelijkspanning wordt aangelegd.
- "emailleren": het op voorwerpen tot smelten brengen van een glasachtige massa die vervolgens in een emailleeroven op hoge temperatuur (circa 800 tot circa 900° C) wordt gebrand met email als resultaat;
- "moffelen": het versneld laten drogen en doorharden van laklagen op voorwerpen door toepassing van objecttempera-turen boven 100 °C.
DEFINITIES BODEM
1° bodem : de bovenste laag van de aardkorst die begrensd is door het vaste gesteente en het aardoppervlak. De bodem bestaat uit minerale deeltjes, organisch materiaal, water, lucht en levende organismen;
2° ondergrond : het gedeelte van de aardkorst dat onder de bodem ligt;
3° bodemmaterialen : de bodemmaterialen, vermeld in artikel 2, 33°, van het Bodemdecreet van 27 oktober 2006.
DEFINITIES PESTICIDEN (hoofdstuk 5.5.)
1° « pesticide » :
a) een gewasbeschermingsmiddel : een gewasbeschermingsmiddel als vermeld in artikel 2 van Verordening (EG) nr. 1107/2009 van het Europees Parlement en de Raad van 21 oktober 2009 betreffende het op de markt brengen van gewasbeschermingsmiddelen en tot intrekking van de Richtlijnen 79/117/EEG en 91/414/EEG van de Raad;
b) een biocide : een biocide als vermeld in artikel 1, § 1, 1°, van het koninklijk besluit van 22 mei 2003 betreffende het op de markt brengen en het gebruiken van biociden;
2° « restvloeistoffen » :
met gewasbeschermingsmiddelen gecontamineerde vloeistoffen, namelijk :
a) de sterk verdunde tankmengsels die overblijven, na doeltreffende reiniging op het veld, van de apparatuur, voor de toepassing van gewasbeschermingsmiddelen;
b) vloeistoffen van het morsen tijdens het vullen van de apparatuur voor de toepassing van gewasbeschermingsmiddelen;
c) vloeistoffen, afkomstig van een inrichting voor het schoonmaken van apparatuur, met uitzondering van hand- en rugspuitapparatuur, voor de toepassing van gewasbeschermingsmiddelen, horende bij een inrichting voor de opslag en het behandelen van restvloeistoffen;
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-2d8611463e548640f87050fb (cited by lk-7016b71a-2f4a-42a2-af92-000000000016)

```text
d) vloeistoffen afkomstig van de reiniging van een inrichting voor het schoonmaken van apparatuur, met uitzondering van hand- en rugspuitapparatuur, voor de toepassing van gewasbeschermingsmiddelen, die horen bij een inrichting voor de opslag en het behandelen van restvloeistoffen.
Definities dieren/opslag mest (hoofdstuk 5.9 en 5.28):
1° vee: alle dieren die voor gebruiks- of winstdoeleinden worden gehouden;
2° gevogelte: alle vogels die ouder zijn dan één week en die in gevangenschap worden gehouden;
3° varkens: zeugen, beren of gebruiksvarkens die ouder zijn dan tien weken;
4° zeug: een vrouwelijk varken dat na de eerste worp in productie wordt gehouden;
5° gedekte jonge zeug: een gedekt vrouwelijk varken, ongeacht de leeftijd, tot het moment van de eerste worp;
6° grote zoogdieren: dieren zoals paarden, koeien en runderen die gespeend zijn;
7° kleine herkauwers: dieren zoals geiten, schapen, hertachtigen, alpaca's en lama's die gespeend zijn;
8° kleine zoogdieren: dieren zoals konijnen, knaagdieren en katten die gespeend zijn;
9° pelsdieren: dieren zoals vossen, marterachtigen, beverachtigen en chinchilla's die gespeend zijn;
10° honden: honden vanaf een leeftijd van zes maanden;
11° meststof: elke stof die een of meer stikstof- of fosforverbindingen bevat en die op het land wordt gebruikt ter bevordering van de gewasgroei, met inbegrip van dierlijke mest, afval van visteeltbedrijven en zuiveringsslib;
12° kunstmest: elke speciaal vervaardigde stof die een of meer mineralen bevat en die wordt aangebracht ter bevordering van de gewasgroei;
13° dierlijke mest: de excrementen van vee of een mengsel van strooisel en excrementen van vee, alsook producten daarvan, met inbegrip van champost en van afval van visteeltbedrijven;
14° andere meststoffen: alle meststoffen die noch kunstmest, noch dierlijke mest zijn;
15° mengmest: dierlijke mest in vloeibare vorm waarvan het gehalte aan droge stof lager dan 20% is;
16° vaste dierlijke mest: andere dierlijke mest dan mengmest;
17° andere vaste meststoffen: andere meststoffen met een droge stofgehalte van ten minste 20%;
18° andere vloeibare meststoffen: andere meststoffen die noch andere vaste meststoffen noch effluenten zijn;
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-2c8828b4eef2965779fa72f3 (cited by lk-7016b71a-2f4a-42a2-af92-000000000016)

```text
19° effluenten: de meststoffen die ontstaan zijn uit de biologische behandeling door middel van nitrificatie en denitrificatie van dierlijke mest of andere meststoffen, met uitzondering van het ontstane slib van de biologische verwerking;
20° opslagplaats voor vaste dierlijke mest: een permanente stapelplaats voor vaste dierlijke mest;
21° opslagplaats voor mengmest: een boven- of ondergronds reservoir voor de opslag van mengmest;
22° foliebassin: een opslagplaats voor mengmest of andere vloeibare meststoffen, uitgevoerd als een met folie beklede grondput;
23° mestzak: een opslagplaats voor mengmest of andere vloeibare meststoffen, die geheel of gedeeltelijk boven het maaiveld ligt, en die voornamelijk gebouwd is uit kunststoffolies waarvan de bodemafdichting en afdichting één geheel vormen;
24° mestkelder: een opslagplaats voor mengmest of andere vloeibare meststoffen, die geheel of gedeeltelijk ligt onder het maaiveld en voorzien is van een afdekking die als vloer kan fungeren;
25° mestsilo: een opslagplaats voor mengmest of andere vloeibare meststoffen, met uitzondering van een foliebassin, een mestzak of een mestkelder;
26° mestdicht: met een zodanig kleine doorlatendheid ten opzichte van dierlijke mest of andere meststoffen dat verontreiniging van bodem, grond- en oppervlaktewater is uitgesloten;
27° kwetsbare zones: de geografisch afgebakende zones die vanuit milieuoogpunt als uiterst bijzonder kwetsbaar, zeer bijzonder kwetsbaar of bijzonder kwetsbaar beschouwd moeten worden ten aanzien van verontreiniging uit organische bronnen;
28° ammoniakemissiearme stal: een stal die gebouwd is volgens een van de technieken zoals beschreven in de lijst vast te stellen bij besluit van de Vlaamse minister;
29° stalmest: een mengsel van stro en uitwerpselen van runderen, paarden, kleine herkauwers of varkens, met een drogestofgehalte van ten minste 20%, waarbij het mengsel als vaste mest is ontstaan door die dieren in ingestrooide stallen te huisvesten of door dierlijke mest met stro te bewerken. Mengsels met uitwerpselen van pluimvee worden niet beschouwd als stalmest, ongeacht het drogestofgehalte of de ontstaanswijze;
30° pluimvee: kippen, kalkoenen, parelhoenders, eenden, ganzen, kwartels, duiven, fazanten en patrijzen, die in gevangenschap worden opgefokt of gehouden voor de fokkerij, voor de productie van vlees of van consumptie-eieren of om in het wild te worden uitgezet;
31° dierentuin: elke inrichting die voor het publiek toegankelijk is gedurende zeven dagen of meer per jaar, met inbegrip van dierenparken, safariparken, dolfinaria, aquaria en gespecialiseerde verzamelingen, waar levende dieren van niet-gedomesticeerde soorten worden gehouden en tentoongesteld;
32° dierenasiel: een instelling, al dan niet openbaar, die beschikt over de gepaste inrichting om onderdak en de nodige verzorging te verschaffen aan dieren die verloren, achtergelaten, verwaarloosd, in beslag genomen of verbeurdverklaard zijn;
33° kinderboerderij: een boerderij die openbaar toegankelijk is en een educatieve functie heeft die erop gericht is kinderen te laten kennismaken met boerderijdieren, zijnde gedomesticeerde dieren (zie bijlage 1 bij het besluit van de Vlaamse Regering van 8 juni 2018 betreffende de erkenning van dierentuinen) aangevuld met de dieren, vermeld in bijlage 2 bij het besluit van de Vlaamse Regering van 8 juni 2018 betreffende de erkenning van dierentuinen.
Definities dierlijke bijproducten (hoofdstuk 5.2, afdeling 5.2.1 en hoofdstuk 5.43)
1° dierlijke bijproducten : de niet voor menselijke consumptie bestemde dierlijke bijproducten en afgeleide producten, vermeld in de verordening Dierlijke Bijproducten (EG) nr. 1069/2009 en haar uitvoerende verordening (EU) nr. 142/2011;
2° verordening Dierlijke Bijproducten (EG) nr. 1069/2009 : verordening (EG) nr. 1069/2009 van het Europees Parlement en de Raad van 21 oktober 2009 tot vaststelling van gezondheidsvoorschriften inzake niet voor menselijke consumptie bestemde dierlijke bijproducten en afgeleide producten en tot intrekking van Verordening (EG) nr. 1774/2002;
3° verordening (EG) nr. 142/2011 : verordening (EG) nr. 142/2011 van de Commissie van 25 februari 2011 tot uitvoering van Verordening (EG) nr. 1069/2009 van het Europees Parlement en de Raad tot vaststelling van gezondheidsvoorschriften inzake niet voor menselijke consumptie bestemde dierlijke bijproducten en afgeleide producten en tot uitvoering van Richtlijn 97/78/EG van de Raad wat betreft bepaalde monsters en producten die vrijgesteld zijn van veterinaire controles aan de grens krachtens die richtlijn;
4° verordening (EU) nr. 592/2014: verordening (EU) nr. 592/2014 van de Commissie van 3 juni 2014 tot wijziging van Verordening (EU) nr. 142/2011 voor wat betreft het gebruik van dierlijke bijproducten en afgeleide producten als brandstof in stookinstallaties.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-d5e59bf2a03207531bb665cd (context by lk-7016b71a-2f4a-42a2-af92-000000000016)

```text
DEFINITIES EMISSIEJAARVERSLAG (HOOFDSTUK 4.1)
- uitstoot: iedere handeling waarbij een verontreinigende stof in het milieu wordt gebracht als gevolg van een menselijke activiteit, ongeacht de vraag of dat opzettelijk of accidenteel, routinematig of anderszins gebeurt, met inbegrip van morsen, emitteren, lozen, injecteren, verwijderen of storten, dan wel via rioleringen zonder voorziening voor de eindbehandeling van afvalwater.
DEFINITIES BEHANDELEN VAN GASSEN (Hoofdstuk 5.16)
- « LPG-station » :
publiek toegankelijke verdeelinstallatie voor de bevoorrading van motorvoertuigen met vloeibaar gemaakte petroleumgassen (LPG);
- "kwetsbare locatie":
een gebied met kwetsbare locatie is een terrein waarop zich een school, een ziekenhuis of een rust- of verzorgingsinstelling bevindt. Met scholen worden de basisscholen (kleuter- en lager onderwijs) en de secundaire scholen bedoeld.;
- « potentiële woning » :
een woning die volgens de regelgeving inzake ruimtelijke ordening op een onbebouwd bouwperceel kan worden gebouwd.
-“lpg-reservoir”:
vaste houder voor de opslag van onder druk vloeibaar gemaakte petroleumgassen, zijnde gassen of mengsels van gassen die rechtstreeks kunnen gevormd worden uit de raffinage van ruwe olie
OZONLAAGAFBREKENDE STOFFEN EN GEFLUOREERDE BROEIKASGASSEN
- "ozonlaagafbrekende stoffen": de stoffen opgesomd in de tabel in bijlage I van verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen en haar latere wijzigingen, met inbegrip van de isomeren ervan, afzonderlijk of in een mengsel, ongeacht of het nieuw geproduceerde, teruggewonnen, gerecycleerde of gegenereerde stoffen betreft;
- "chloorfluorkoolstoffen (CFK's)": de stoffen die zijn opgenomen in groep I van de tabel in bijlage I van verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen en haar latere wijzigingen, met inbegrip van de isomeren ervan;
- "halonen": de stoffen die zijn opgenomen in groep III van de tabel in bijlage I van verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen en haar latere wijzigingen, met inbegrip van de isomeren ervan;
- "gefluoreerde broeikasgassen" : fluorkoolwaterstoffen (HFK's), perfluorkoolstoffen (PFK's), zwavelhexafluoride en andere broeikasgassen die fluor bevatten, vermeld in bijlage I van verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van verordening (EG) nr. 842/2006, afzonderlijk of in een mengsel;
- "fluorkoolwaterstoffen (HFK's)" : de fluorkoolwaterstoffen (HFK's), vermeld in deel 1 van bijlage I van verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van verordening (EG) nr. 842/2006;
- "perfluorkoolstoffen (PFK's)" : de perfluorkoolstoffen (PFK's), vermeld in deel 2 van bijlage I van verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van verordening (EG) nr. 842/2006.
DEFINITIES KOELINSTALLATIES EN WARMTEPOMPEN
- "koelinstallaties": het geheel van de onderdelen en apparaten die nodig zijn voor de werking van een koelsysteem; het gaat hier ook om luchtconditioneringsinstallaties en warmtepompen die een koelsysteem bevatten;
```

### flemish-vlarem-ii-1995 p-f85245b462920e9390f2f163 (context by lk-7016b71a-2f4a-42a2-af92-000000000016)

```text
d) vloeistoffen afkomstig van de reiniging van een inrichting voor het schoonmaken van apparatuur, met uitzondering van hand- en rugspuitapparatuur, voor de toepassing van gewasbeschermingsmiddelen, die horen bij een inrichting voor de opslag en het behandelen van restvloeistoffen.
Definities dieren/opslag mest (hoofdstuk 5.9 en 5.28):
1° vee: alle dieren die voor gebruiks- of winstdoeleinden worden gehouden;
2° gevogelte: alle vogels die ouder zijn dan één week en die in gevangenschap worden gehouden;
3° varkens: zeugen, beren of gebruiksvarkens die ouder zijn dan tien weken;
4° zeug: een vrouwelijk varken dat na de eerste worp in productie wordt gehouden;
5° gedekte jonge zeug: een gedekt vrouwelijk varken, ongeacht de leeftijd, tot het moment van de eerste worp;
6° grote zoogdieren: dieren zoals paarden, koeien en runderen die gespeend zijn;
7° kleine herkauwers: dieren zoals geiten, schapen, hertachtigen, alpaca's en lama's die gespeend zijn;
8° kleine zoogdieren: dieren zoals konijnen, knaagdieren en katten die gespeend zijn;
9° pelsdieren: dieren zoals vossen, marterachtigen, beverachtigen en chinchilla's die gespeend zijn;
10° honden: honden vanaf een leeftijd van zes maanden;
11° meststof: elke stof die een of meer stikstof- of fosforverbindingen bevat en die op het land wordt gebruikt ter bevordering van de gewasgroei, met inbegrip van dierlijke mest, afval van visteeltbedrijven en zuiveringsslib;
12° kunstmest: elke speciaal vervaardigde stof die een of meer mineralen bevat en die wordt aangebracht ter bevordering van de gewasgroei;
13° dierlijke mest: de excrementen van vee of een mengsel van strooisel en excrementen van vee, alsook producten daarvan, met inbegrip van champost en van afval van visteeltbedrijven;
14° andere meststoffen: alle meststoffen die noch kunstmest, noch dierlijke mest zijn;
15° mengmest: dierlijke mest in vloeibare vorm waarvan het gehalte aan droge stof lager dan 20% is;
16° vaste dierlijke mest: andere dierlijke mest dan mengmest;
17° andere vaste meststoffen: andere meststoffen met een droge stofgehalte van ten minste 20%;
18° andere vloeibare meststoffen: andere meststoffen die noch andere vaste meststoffen noch effluenten zijn;
```

### flemish-vlarem-ii-1995 p-e032e7321bad36f5c8cb80d8 (cited by lk-7016b71a-2f4a-42a2-af92-000000000016)

```text
19° effluenten: de meststoffen die ontstaan zijn uit de biologische behandeling door middel van nitrificatie en denitrificatie van dierlijke mest of andere meststoffen, met uitzondering van het ontstane slib van de biologische verwerking;
20° opslagplaats voor vaste dierlijke mest: een permanente stapelplaats voor vaste dierlijke mest;
21° opslagplaats voor mengmest: een boven- of ondergronds reservoir voor de opslag van mengmest;
22° foliebassin: een opslagplaats voor mengmest of andere vloeibare meststoffen, uitgevoerd als een met folie beklede grondput;
23° mestzak: een opslagplaats voor mengmest of andere vloeibare meststoffen, die geheel of gedeeltelijk boven het maaiveld ligt, en die voornamelijk gebouwd is uit kunststoffolies waarvan de bodemafdichting en afdichting één geheel vormen;
24° mestkelder: een opslagplaats voor mengmest of andere vloeibare meststoffen, die geheel of gedeeltelijk ligt onder het maaiveld en voorzien is van een afdekking die als vloer kan fungeren;
25° mestsilo: een opslagplaats voor mengmest of andere vloeibare meststoffen, met uitzondering van een foliebassin, een mestzak of een mestkelder;
26° mestdicht: met een zodanig kleine doorlatendheid ten opzichte van dierlijke mest of andere meststoffen dat verontreiniging van bodem, grond- en oppervlaktewater is uitgesloten;
27° kwetsbare zones: de geografisch afgebakende zones die vanuit milieuoogpunt als uiterst bijzonder kwetsbaar, zeer bijzonder kwetsbaar of bijzonder kwetsbaar beschouwd moeten worden ten aanzien van verontreiniging uit organische bronnen;
28° ammoniakemissiearme stal: een stal die gebouwd is volgens een van de technieken zoals beschreven in de lijst vast te stellen bij besluit van de Vlaamse minister;
29° stalmest: een mengsel van stro en uitwerpselen van runderen, paarden, kleine herkauwers of varkens, met een drogestofgehalte van ten minste 20%, waarbij het mengsel als vaste mest is ontstaan door die dieren in ingestrooide stallen te huisvesten of door dierlijke mest met stro te bewerken. Mengsels met uitwerpselen van pluimvee worden niet beschouwd als stalmest, ongeacht het drogestofgehalte of de ontstaanswijze;
30° pluimvee: kippen, kalkoenen, parelhoenders, eenden, ganzen, kwartels, duiven, fazanten en patrijzen, die in gevangenschap worden opgefokt of gehouden voor de fokkerij, voor de productie van vlees of van consumptie-eieren of om in het wild te worden uitgezet;
31° dierentuin: elke inrichting die voor het publiek toegankelijk is gedurende zeven dagen of meer per jaar, met inbegrip van dierenparken, safariparken, dolfinaria, aquaria en gespecialiseerde verzamelingen, waar levende dieren van niet-gedomesticeerde soorten worden gehouden en tentoongesteld;
32° dierenasiel: een instelling, al dan niet openbaar, die beschikt over de gepaste inrichting om onderdak en de nodige verzorging te verschaffen aan dieren die verloren, achtergelaten, verwaarloosd, in beslag genomen of verbeurdverklaard zijn;
33° kinderboerderij: een boerderij die openbaar toegankelijk is en een educatieve functie heeft die erop gericht is kinderen te laten kennismaken met boerderijdieren, zijnde gedomesticeerde dieren (zie bijlage 1 bij het besluit van de Vlaamse Regering van 8 juni 2018 betreffende de erkenning van dierentuinen) aangevuld met de dieren, vermeld in bijlage 2 bij het besluit van de Vlaamse Regering van 8 juni 2018 betreffende de erkenning van dierentuinen.
Definities dierlijke bijproducten (hoofdstuk 5.2, afdeling 5.2.1 en hoofdstuk 5.43)
1° dierlijke bijproducten : de niet voor menselijke consumptie bestemde dierlijke bijproducten en afgeleide producten, vermeld in de verordening Dierlijke Bijproducten (EG) nr. 1069/2009 en haar uitvoerende verordening (EU) nr. 142/2011;
2° verordening Dierlijke Bijproducten (EG) nr. 1069/2009 : verordening (EG) nr. 1069/2009 van het Europees Parlement en de Raad van 21 oktober 2009 tot vaststelling van gezondheidsvoorschriften inzake niet voor menselijke consumptie bestemde dierlijke bijproducten en afgeleide producten en tot intrekking van Verordening (EG) nr. 1774/2002;
3° verordening (EG) nr. 142/2011 : verordening (EG) nr. 142/2011 van de Commissie van 25 februari 2011 tot uitvoering van Verordening (EG) nr. 1069/2009 van het Europees Parlement en de Raad tot vaststelling van gezondheidsvoorschriften inzake niet voor menselijke consumptie bestemde dierlijke bijproducten en afgeleide producten en tot uitvoering van Richtlijn 97/78/EG van de Raad wat betreft bepaalde monsters en producten die vrijgesteld zijn van veterinaire controles aan de grens krachtens die richtlijn;
4° verordening (EU) nr. 592/2014: verordening (EU) nr. 592/2014 van de Commissie van 3 juni 2014 tot wijziging van Verordening (EU) nr. 142/2011 voor wat betreft het gebruik van dierlijke bijproducten en afgeleide producten als brandstof in stookinstallaties.
```

### flemish-vlarem-ii-1995 p-1587211e3bc08e95ea1b1d77 (context by lk-7016b71a-2f4a-42a2-af92-000000000016)

```text
DEFINITIES EMISSIEJAARVERSLAG (HOOFDSTUK 4.1)
- uitstoot: iedere handeling waarbij een verontreinigende stof in het milieu wordt gebracht als gevolg van een menselijke activiteit, ongeacht de vraag of dat opzettelijk of accidenteel, routinematig of anderszins gebeurt, met inbegrip van morsen, emitteren, lozen, injecteren, verwijderen of storten, dan wel via rioleringen zonder voorziening voor de eindbehandeling van afvalwater.
DEFINITIES BEHANDELEN VAN GASSEN (Hoofdstuk 5.16)
- « LPG-station » :
publiek toegankelijke verdeelinstallatie voor de bevoorrading van motorvoertuigen met vloeibaar gemaakte petroleumgassen (LPG);
- "kwetsbare locatie":
een gebied met kwetsbare locatie is een terrein waarop zich een school, een ziekenhuis of een rust- of verzorgingsinstelling bevindt. Met scholen worden de basisscholen (kleuter- en lager onderwijs) en de secundaire scholen bedoeld.;
- « potentiële woning » :
een woning die volgens de regelgeving inzake ruimtelijke ordening op een onbebouwd bouwperceel kan worden gebouwd.
-“lpg-reservoir”:
vaste houder voor de opslag van onder druk vloeibaar gemaakte petroleumgassen, zijnde gassen of mengsels van gassen die rechtstreeks kunnen gevormd worden uit de raffinage van ruwe olie
OZONLAAGAFBREKENDE STOFFEN EN GEFLUOREERDE BROEIKASGASSEN
- "ozonlaagafbrekende stoffen": de stoffen opgesomd in de tabel in bijlage I van verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen en haar latere wijzigingen, met inbegrip van de isomeren ervan, afzonderlijk of in een mengsel, ongeacht of het nieuw geproduceerde, teruggewonnen, gerecycleerde of gegenereerde stoffen betreft;
- "chloorfluorkoolstoffen (CFK's)": de stoffen die zijn opgenomen in groep I van de tabel in bijlage I van verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen en haar latere wijzigingen, met inbegrip van de isomeren ervan;
- "halonen": de stoffen die zijn opgenomen in groep III van de tabel in bijlage I van verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen en haar latere wijzigingen, met inbegrip van de isomeren ervan;
- "gefluoreerde broeikasgassen" : fluorkoolwaterstoffen (HFK's), perfluorkoolstoffen (PFK's), zwavelhexafluoride en andere broeikasgassen die fluor bevatten, vermeld in bijlage I van verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van verordening (EG) nr. 842/2006, afzonderlijk of in een mengsel;
- "fluorkoolwaterstoffen (HFK's)" : de fluorkoolwaterstoffen (HFK's), vermeld in deel 1 van bijlage I van verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van verordening (EG) nr. 842/2006;
- "perfluorkoolstoffen (PFK's)" : de perfluorkoolstoffen (PFK's), vermeld in deel 2 van bijlage I van verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van verordening (EG) nr. 842/2006.
DEFINITIES KOELINSTALLATIES EN WARMTEPOMPEN
- "koelinstallaties": het geheel van de onderdelen en apparaten die nodig zijn voor de werking van een koelsysteem; het gaat hier ook om luchtconditioneringsinstallaties en warmtepompen die een koelsysteem bevatten;
```

### flemish-energy-premiums-ministerial-decree-2022-05-20 p-e184a5b1c8e5234db390731e (context by lk-8751857c-1324-44b2-ab4f-0d3d19aea378)

```text
Artikel 1. In dit ministerieel besluit wordt verstaan onder:
1° beschermd volume: het beschermd volume zoals gedefinieerd in artikel 1.1.3, 14° van het Energiedecreet van 8 mei 2009;
2° direct verwarmde ruimte: elke ruimte voorzien van een gebouwgebonden warmteafgiftetoestel;
3° indirect verwarmde ruimte: elke ruimte die zelf niet direct verwarmd wordt, maar die minstens één niet-permanente opening deelt met een direct verwarmde ruimte van dezelfde gebouweenheid. De openingen kunnen zich in horizontale, verticale en schuine scheidingsvlakken bevinden;
4° veranda: ruimte waarvan de dakbedekking voor minstens de helft transparant is en de toegevoegde wanden voor minstens de helft uit glas bestaan en die volledig kan afgesloten worden van de rest van de woning.
```

### flemish-energy-premiums-ministerial-decree-2022-05-20 p-7cdb8370cb6fee163447277f (cited by lk-8751857c-1324-44b2-ab4f-0d3d19aea378)

```text
Art. 2. De nadere regels en technische vereisten, vermeld in artikel 6.4.1/1 tiende lid en artikel 6.4.1/5 achtste lid, van het Energiebesluit van 19 november 2010, zijn de volgende:
1° wat betreft de nieuw geplaatste dak- of zoldervloerisolatie, vermeld in artikel 6.4.1/1, eerste lid, 1° en in artikel 6.4.1/5, eerste lid, 1° van het Energiebesluit van 19 november 2010:
a) de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag mag niet mee worden verrekend om aan de minimumeis te komen;
b) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
c) de premie wordt berekend op basis van de dak- of zoldervloeroppervlakte die met het nieuw aangekochte isolatiemateriaal werd geïsoleerd en kan nooit het aantal vierkante meter aangekocht isolatiemateriaal overschrijden;
d) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn komt in aanmerking;
e) de premie is geldig voor ofwel dakisolatie ofwel zoldervloerisolatie binnen hetzelfde beschermd volume, niet voor beide;
f) zoldervloerisolatie wordt alleen als dakisolatie beschouwd wanneer het de vloer van een onverwarmde zolder betreft;
g) als het de isolatie van een hellend dak betreft, moet ook een dampscherm aanwezig zijn langs de binnenzijde van het gebouw;
h) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7° van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de werken werden uitgevoerd;
2) de soort, het merk en het type van het isolatiemateriaal;
3) de kostprijs van het materiaal en de plaatsing;
4) het aantal vierkante meter isolatiemateriaal;
5) de dikte van het geplaatste isolatiemateriaal;
6) de Rd-waarde van het geplaatste isolatiemateriaal;
7) de vermelding of de isolatie werd aangebracht in het dak dan wel op de zoldervloer;
8) een verklaring dat de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag niet is mee verrekend;
9) een verklaring dat de lambdawaarden die gebruikt werden voor de berekening van de Rd-waarde werden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
10) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van direct of indirect verwarmde ruimtes;
```

### flemish-energy-premiums-ministerial-decree-2022-05-20 p-b05cc8705d70beacb6c51f8f (cited by lk-8751857c-1324-44b2-ab4f-0d3d19aea378)

```text
11) een verklaring dat, als het de isolatie van een zoldervloer betreft, het de vloer van een onverwarmde zolder betreft;
12) een verklaring dat, als het de isolatie van een hellend dak betreft, een dampscherm aanwezig is langs de binnenzijde;
13) als de dak- of zoldervloerisolatie werd aangebracht in een ander gebouw dan een premiewoning, woongebouw, collectief woongebouw of een nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw: een grondplan van het gebouw waar de isolatie werd aangebracht, met aanduiding van de betrokken oppervlaktes;
2° wat betreft de nieuw geplaatste spouwmuurisolatie, vermeld in artikel 6.4.1/1, eerste lid, 2° en in artikel 6.4.1/5, eerste lid, 2° van het Energiebesluit van 19 november 2010:
a) de spouw heeft een minimale breedte van 50 millimeter;
b) de volledige spouwbreedte moet worden opgevuld met het isolatiemateriaal;
c) de lambdawaarde van het gebruikte isolatiemateriaal mag hoogstens 0,065 W/m.K bedragen;
d) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
e) alleen isolatie van spouwmuren waarin nog geen isolatie aanwezig was, komt in aanmerking;
f) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn komt in aanmerking;
g) het isoleren van gemeenschappelijke muren, in het geval van een halfopen of gesloten bebouwing, komt niet in aanmerking;
h) de gebruikte materialen, plaatsingstechnieken en plaatsers moeten volledig voldoen aan de STS, vermeld in artikel 1, 1°, van het koninklijk besluit van 1 februari 2018 betreffende de statuten en de procedure voor de vaststelling van de Technische Specificaties. Punt 5.5 van de STS71-1 is daarbij niet van toepassing;
i) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7° van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de werken werden uitgevoerd;
2) de soort, het merk en het type van het isolatiemateriaal;
3) de kostprijs van het materiaal en de plaatsing;
4) het aantal opgevulde vierkante meter;
5) de dikte van het gebruikte isolatiemateriaal;
6) de lambdawaarde van het gebruikte isolatiemateriaal;
7) een verklaring dat de lambdawaarden bepaald worden volgens de richtlijnen van NBN B62-002 of ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
```

### flemish-energy-premiums-ministerial-decree-2022-05-20 p-3aa2cbd231975e303c7fdc98 (cited by lk-8751857c-1324-44b2-ab4f-0d3d19aea378)

```text
8) een verklaring van overeenkomstigheid waaruit blijkt dat is voldaan aan de STS, vermeld in 2°, h);
9) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van een spouwmuur waarin nog geen isolatie aanwezig was;
10) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van direct of indirect verwarmde ruimtes;
11) als de spouwmuurisolatie werd aangebracht in een ander gebouw dan een premiewoning, woongebouw, collectief woongebouw of een nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw: een grondplan van het gebouw waar de isolatie werd aangebracht, met aanduiding van de betrokken oppervlaktes;
3° wat betreft de nieuw geplaatste isolatie aan de buitenkant van een buitenmuur, vermeld in artikel 6.4.1/1, eerste lid, 3° en in artikel 6.4.1/5, eerste lid, 3° van het Energiebesluit van 19 november 2010:
a) de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag mag niet mee worden verrekend om aan de minimumeis te komen;
b) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
c) de premie wordt berekend op basis van de buitenmuuroppervlakte die met het nieuw aangekochte isolatiemateriaal werd geïsoleerd en kan nooit het aantal vierkante meter aangekocht isolatiemateriaal overschrijden;
d) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn komt in aanmerking;
e) het isoleren van gemeenschappelijke muren, in het geval van een halfopen of gesloten bebouwing, komt niet in aanmerking;
f) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7° van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de werken werden uitgevoerd;
2) de soort, het merk en het type van het isolatiemateriaal;
3) de kostprijs van het materiaal en de plaatsing;
4) het aantal vierkante meter isolatiemateriaal;
5) de dikte van het geplaatste isolatiemateriaal;
6) de Rd-waarde van het geplaatste isolatiemateriaal;
7) een verklaring dat de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag niet is mee verrekend;
8) een verklaring dat de lambdawaarden die gebruikt werden voor de berekening van de Rd-waarde werden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
9) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van direct of indirect verwarmde ruimtes;
```

### flemish-energy-premiums-ministerial-decree-2022-05-20 p-7b0c95757707b118b55623ef (cited by lk-8751857c-1324-44b2-ab4f-0d3d19aea378)

```text
10) als de buitenmuurisolatie werd aangebracht aan de buitenzijde van een ander gebouw dan een premiewoning, woongebouw, collectief woongebouw of een nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw: een grondplan van het gebouw waar de isolatie werd aangebracht, met aanduiding van de betrokken oppervlaktes;
4° wat betreft de nieuw geplaatste isolatie aan de binnenkant van een buitenmuur, vermeld in artikel 6.4.1/1, eerste lid, 4° en in artikel 6.4.1/5, eerste lid, 4° van het Energiebesluit van 19 november 2010:
a) de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag mag niet mee worden verrekend om aan de minimumeis te komen;
b) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
c) de premie wordt berekend op basis van de buitenmuuroppervlakte die met het nieuw aangekochte isolatiemateriaal werd geïsoleerd en kan nooit het aantal vierkante meter aangekocht isolatiemateriaal overschrijden;
d) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn komt in aanmerking;
e) het isoleren van gemeenschappelijke muren, in het geval van een halfopen of gesloten bebouwing, komt niet in aanmerking;
f) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7° van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de werken werden uitgevoerd;
2) de soort, het merk en het type van het isolatiemateriaal;
3) de kostprijs van het materiaal en de plaatsing;
4) het aantal vierkante meter isolatiemateriaal;
5) de dikte van het geplaatste isolatiemateriaal;
6) de Rd-waarde van het geplaatste isolatiemateriaal;
7) een verklaring dat de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag niet is mee verrekend;
8) een verklaring dat de lambdawaarden die gebruikt werden voor de berekening van de Rd-waarde werden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
9) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van direct of indirect verwarmde ruimtes;
10) een verklaring dat de werkzaamheden werden begeleid door een architect die ingeschreven is in de tabel van de Orde van Architecten en die een controletaak uitoefent op de werkzaamheden alsook het stamnummer van de begeleidende architect dan wel een verklaring dat het plaatsen van de isolatiematerialen werd uitgevoerd door een aannemer waarvan op het ogenblik van de uitvoering minstens de zaakvoerder of een werknemer beschikt over een certificaat van bekwaamheid, als vermeld in artikel 8.5.1, § 1, 8° van het Energiebesluit van 19 november 2010, alsook het certificeringsnummer van de uitvoerende aannemer, zaakvoerder of werknemer;
11) als de buitenmuurisolatie werd aangebracht aan de binnenzijde van een ander gebouw dan een premiewoning, woongebouw, collectief woongebouw of een nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw: een grondplan van het gebouw waar de isolatie werd aangebracht, met aanduiding van de betrokken oppervlaktes;
5° wat betreft de nieuw geplaatste vloerisolatie op volle grond of nieuw geplaatste isolatie op het plafond van een kelder of een verluchte ruimte onder een verwarmde ruimte, vermeld in artikel 6.4.1/1, eerste lid, 5° en in artikel 6.4.1/5, eerste lid, 5° van het Energiebesluit van 19 november 2010:
```

### flemish-energy-premiums-ministerial-decree-2022-05-20 p-691ce4e670ac16b0c322dd9a (cited by lk-8751857c-1324-44b2-ab4f-0d3d19aea378)

```text
a) de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag mag niet mee worden verrekend om aan de minimumeis te komen;
b) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
c) de premie wordt berekend op basis van de vloeroppervlakte of kelderplafondoppervlakte die met het nieuw aangekochte isolatiemateriaal werd geïsoleerd en kan nooit het aantal vierkante meter aangekocht isolatiemateriaal overschrijden;
d) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn komt in aanmerking;
e) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7° van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de werken werden uitgevoerd;
2) de soort, het merk en het type van het isolatiemateriaal;
3) de kostprijs van het materiaal en de plaatsing;
4) het aantal vierkante meter isolatiemateriaal;
5) de dikte van het geplaatste isolatiemateriaal;
6) de Rd-waarde van het geplaatste isolatiemateriaal;
7) een verklaring dat de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag niet is mee verrekend;
8) een verklaring dat de lambdawaarden die gebruikt werden voor de berekening van de Rd-waarde werden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
9) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van direct of indirect verwarmde ruimtes;
10) als de vloerisolatie op volle grond of de isolatie op het plafond van een kelder werd aangebracht in een ander gebouw dan een premiewoning, woongebouw, collectief woongebouw of een nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw: een grondplan van het gebouw waar de isolatie werd aangebracht, met aanduiding van de betrokken oppervlaktes;
6° wat betreft de oppervlakte beglazing, vermeld in artikel 6.4.1/1, eerste lid, 6° en in artikel 6.4.1/5, eerste lid, 6° van het Energiebesluit van 19 november 2010:
a) de Ug-waarde van de nieuw geplaatste beglazing wordt berekend volgens de norm NBN EN 673 in overeenstemming met de CE-markering;
b) transparante kunststofplaten (polycarbonaat) en lichtkoepels komen eveneens in aanmerking indien voldaan wordt aan de overige eisen, de U-waarde van de nieuwe transparante kunststofplaat (polycarbonaat) en van de nieuwe lichtkoepel worden bepaald respectievelijk volgens de normen NBN EN 16153 en NBN EN 1873, telkens in overeenstemming met de CE-markering;
c) de premie wordt berekend op basis van de nieuw geplaatste oppervlakte beglazing, waarbij de oppervlakte van de raamprofielen niet in rekening wordt gebracht;
d) alleen beglazing in ruimtes die na het plaatsen van de beglazing direct of indirect verwarmd zijn komt in aanmerking;
```

### flemish-energy-premiums-ministerial-decree-2022-05-20 p-cd29037bd9872a7456e34f8e (context by lk-8751857c-1324-44b2-ab4f-0d3d19aea378)

```text
e) beglazing geplaatst in veranda's komt niet in aanmerking;
f) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7° van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de werken werden uitgevoerd;
2) het merk en het type van de geplaatste beglazing, transparante kunststofplaten (polycarbonaat) of lichtkoepels;
3) de kostprijs van het materiaal en de plaatsing;
4) het aantal vierkante meter geplaatste beglazing, transparante kunststofplaten (polycarbonaat) of lichtkoepels;
5) de Ug-waarde van het geplaatste glas, dan wel de U-waarde van de nieuwe transparante kunststofplaat (polycarbonaat) en van de nieuwe lichtkoepel;
6) in voorkomend geval: het type beglazing dat werd vervangen;
7) een verklaring dat het glas niet werd geplaatst in een veranda;
8) een verklaring dat de Ug-waarde van het geplaatste glas berekend werd volgens NBN EN 673 in overeenstemming met de CE-markering dan wel een verklaring dat de U-waarde van de nieuwe transparante kunststofplaat (polycarbonaat) en van de nieuwe lichtkoepel, bepaald werd respectievelijk volgens de normen NBN EN 16153 en NBN EN 1873, telkens in overeenstemming met de CE-markering;
9) een verklaring dat de ingediende facturen enkel betrekking hebben op het plaatsen van beglazing in direct of indirect verwarmde ruimtes;
10) een gedateerde foto van het geplaatste glas, waarbij ook het gebouw waarin het glas werd aangebracht duidelijk in beeld wordt gebracht.
7° wat betreft de asbestverwijdering, vermeld in artikel 6.4.1/1, vijfde en zesde lid en in artikel 6.4.1/5, derde en vierde lid van het Energiebesluit van 19 november 2010:
a) de persoon die het asbest verwijdert beschikt over een geldig attest eenvoudige handelingen conform de bepalingen in de Codex over het welzijn op het werk op het moment van uitvoering van de werken;
b) de asbestverwijdering gebeurt volgens de code van goede praktijk van OVAM `Veilig werken met asbestdaken en -gevels' of de aannemer is lid van het `Asbestcharter voor dakaannemers';
c) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7° van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) voor werken uitgevoerd vanaf 1 oktober 2021: de datum van aangifte gevaarlijke werken 30bis bij de Sociale Zekerheid of de datum van melding van de uitvoering van de asbestverwijdering bij de FOD Werkgelegenheid, Arbeid en Sociaal Overleg, conform de bepalingen in de Codex over het welzijn op het werk;
2) de asbesthoudende dak-, onderdak- of geveloppervlakte in vierkante meter per type asbesthoudend materiaal (asbestcement onderdak, dakleien, golfplaten, gevelleien) dat werd verwijderd;
3) de kostprijs van de asbestverwijdering;
4) een verklaring dat het asbest werd verwijderd van het dak, onderdak dan wel de buitengevel;
```

### flemish-energy-premiums-ministerial-decree-2022-05-20 p-85aa32abeb9eed0bf289e596 (context by lk-8751857c-1324-44b2-ab4f-0d3d19aea378)

```text
12) voor warmtepompen waarvan de koelfunctie niet onomkeerbaar is uitgeschakeld: een verklaring dat de warmtepomp de enige verwarming is voor het gebouw en dat het gebouw beschikt over een fotovoltaïsche installatie;
13) een verklaring dat de warmteafgifte gebeurt via een systeem met een maximale afgiftetemperatuur van 55° C;
14) in voorkomend geval: een verklaring dat de warmtepomp werd geïnstalleerd ter vervanging van de bestaande elektrische weerstandsverwarming in een premiewoning, nieuwe premiewoning, collectief woongebouw of nieuw collectief woongebouw die op het elektriciteitsdistributienet is aangesloten met toepassing van het uitsluitend nachttarief;
15) in voorkomend geval: een verklaring dat de warmtepomp werd geïnstalleerd in een gebouw gelegen in een gebied waar geen aardgasdistributienet aanwezig is op het ogenblik van de uitvoering van de werken;
16) een verklaring dat de persoon die de kwaliteitsvolle uitvoering van de installatie valideert beschikt over een certificaat van bekwaamheid, vermeld in artikel 8.5.1, § 1, 6° of 7° van het Energiebesluit van 19 november 2010;
3° wat betreft de warmtepompboiler, vermeld in artikel 6.4.1/1/1, eerste lid, 5° en in artikel 6.4.1/5/1, eerste lid, 3° van het Energiebesluit van 19 november 2010:
a) de warmtepompboiler beschikt over een Europees productlabel toegekend volgens de Gedelegeerde Verordening 812/2013 betreffende energie-etikettering van waterverwarmingstoestellen, warmwatertanks en pakketten van waterverwarmingstoestellen en zonne-energie-installaties van A+ of beter;
b) voor een woongebouw, collectief woongebouw of ander gebouw dan een premiewoning of nieuwe premiewoning komt de gelijktijdige installatie van meerdere warmtepompboilers in aanmerking;
c) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7° van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de warmtepompboiler werd geplaatst;
2) de kostprijs van het materiaal en de plaatsing van de warmtepompboiler;
3) het merk en het type van de warmtepompboiler;
4) het thermisch vermogen van de warmtepompboiler;
5) het elektrisch compressorvermogen van de warmtepompboiler;
6) het aantal liter van het opslagvat;
7) het Europees productlabel toegekend volgens de Gedelegeerde Verordening 812/2013 betreffende energie-etikettering van waterverwarmingstoestellen, warmwatertanks en pakketten van waterverwarmingstoestellen en zonne-energie-installaties;
8) een verklaring dat de geïnstalleerde warmtepompboiler of warmtepompboilers beschikken over een regeling om de warm watertemperatuur te verhogen bij een extern signaal om zo aan thermische opslag te doen.
```

### flemish-energy-premiums-ministerial-decree-2022-05-20 p-1b6870d6ae7d8452326ccb70 (cited by lk-8751857c-1324-44b2-ab4f-0d3d19aea378, lk-f6614c23-766b-4afd-8833-aba406a52c4d)

```text
Art. 4. Het Vlaams Energie en Klimaatagentschap kan richtlijnen bepalen betreffende de invulling van de in dit besluit vervatte technische vereisten waaraan de werkzaamheden, producten en installaties, vermeld in artikel 6.4.1/1, artikel 6.4.1/1/1, artikel 6.4.1/5 en artikel 6.4.1/5/1 van het Energiebesluit van 19 november 2010, of de uitvoerders respectievelijk plaatsers van deze werkzaamheden, producten en installaties moeten voldoen om in aanmerking te komen voor de premies.
HOOFDSTUK 2. - Slotbepalingen
```

### flemish-energy-premiums-ministerial-decree-2022-05-20 p-b670569378bf5169617d2c78 (cited by lk-8751857c-1324-44b2-ab4f-0d3d19aea378, lk-f6614c23-766b-4afd-8833-aba406a52c4d)

```text
Art. 5. Dit besluit treedt in werking op 1 juli 2022.
Brussel, 20 mei 2022.
De Vlaamse minister van Justitie en Handhaving, Omgeving, Energie en Toerisme,
Z. DEMIR
Bijlage 1. Minimale energie-efficiëntie eisen voor wat betreft de warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 4° van het Energiebesluit van 19 november 2010
Tabel
Type warmtepomp Minimaal Europees
productlabel voor verwarming
1. Geothermisch A++
2. Lucht/water A+
3. Lucht/lucht A+
waarbij het productlabel is toegekend volgens de Gedelegeerde Verordening (EU) nr. 811/2013 van de Commissie van 18 februari 2013 ter aanvulling van Richtlijn 2010/30/EU van het Europees Parlement en de Raad wat de energie-etikettering van ruimteverwarmingstoestellen, combinatieverwarmingstoestellen, pakketten van ruimteverwarmingstoestellen, temperatuurregelaars en zonne-energie-installaties en pakketten van combinatieverwarmingstoestellen, temperatuurregelaars en zonne-energie-installaties betreft; of de Gedelegeerde Verordening (EU) van de Commissie nr. 626/2011 van 4 mei 2011 houdende aanvulling van Richtlijn 2010/30/EU van het Europees Parlement en de Raad met betrekking tot de energie-etikettering van de airconditioners.
In afwijking van het minimaal Europees productlabel voor verwarming, vermeld in punt 3 van de tabel, is voor lucht/lucht warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 4° van het Energiebesluit van 19 november 2010, waarvoor geen productlabel voor de combinatie van buiten- en binnenunits beschikbaar is, de berekeningswijze voor lucht/lucht warmtepompen, vermeld in punt 3 van de tabel uit bijlage 2 bij dit besluit van toepassing.
Gezien om gevoegd te worden bij het ministerieel besluit tot vaststelling van de nadere regels en technische vereisten, vermeld in artikels 6.4.1/1, artikel 6.4.1/1/1, artikel 6.4.1/5 en artikel 6.4.1/5/1 van het Energiebesluit van 19 november 2019.
Brussel, 20 mei 2022.
De Vlaamse minister van Justitie en Handhaving, Omgeving, Energie en Toerisme,
Z. DEMIR
Bijlage 2. Minimale energie-efficiëntie eisen voor wat betreft de warmtepompen, vermeld in artikel 6.4.1/5/1, eerste lid, 2° van het Energiebesluit van 19 november 2010
Tabel
Type warmtepomp Minimum eis voor verwarming
```

### flemish-energy-premiums-ministerial-decree-2022-05-20 p-e1c7c5b5ac0ea440af1c2759 (context by lk-8751857c-1324-44b2-ab4f-0d3d19aea378, lk-f6614c23-766b-4afd-8833-aba406a52c4d)

```text
<= 12 kW > 12kW & <= 70 kW > 70 kW
1. Geothermisch 150% <= Ns * 150% <= Ns * 150% <= Ns *
2. Lucht/water 123% <= Ns * 123% < = Ns * 123% <= Ns *
3. Lucht/lucht 160% <= Ns ** 137% <= Ns *** 137% <= Ns ***
waarin:
Ns de seizoensgebonden energie-efficiëntie is van de warmtepomp;
* bepaald wordt volgens Verordening 813/2013 van de Commissie van 2 augustus 2013 tot uitvoering van Richtlijn 2009/125/EG van het Europees Parlement en de Raad wat eisen inzake ecologisch ontwerp voor ruimteverwarmingstoestellen en combinatieverwarmingstoestellen betreft;
** bepaald wordt volgens Verordening (EU) 206/2012 van de Commissie van 6 maart 2012 tot uitvoering van Richtlijn 2009/125/EG van het Europees Parlement en de Raad wat eisen inzake ecologisch ontwerp voor airconditioners en ventilatoren betreft;
*** als volgt wordt vastgelegd:
Ns = COP/2,5
waarbij COP de prestatiecoëfficiënt is die gemeten wordt bij 6° C natte bol buitentemperatuur en 20° C binnentemperatuur, volgens EN 14511.
Gezien om gevoegd te worden bij het ministerieel besluit tot vaststelling van de nadere regels en technische vereisten, vermeld in artikels 6.4.1/1, artikel 6.4.1/1/1, artikel 6.4.1/5 en artikel 6.4.1/5/1 van het Energiebesluit van 19 november 2019.
Brussel, 20 mei 2022.
De Vlaamse minister van Justitie en Handhaving, Omgeving, Energie en Toerisme,
Z. DEMIR
```

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-d69db01ba6b96239a6a25c2f (context by lk-8751857c-1324-44b2-ab4f-0d3d19aea378, lk-f6614c23-766b-4afd-8833-aba406a52c4d)

```text
Art. 5. Het Vlaams Energie en Klimaatagentschap kan richtlijnen bepalen betreffende de interpretatie van de in dit besluit vervatte technische vereisten waaraan de werkzaamheden, producten en installaties, vermeld in artikel 6.4.1/1, artikel 6.4.1/1/1, artikel 6.4.1/1/4, artikel 6.4.1/5 en artikel 6.4.1/5/1 van het Energiebesluit van 19 november 2010, of de uitvoerders respectievelijk plaatsers van deze werkzaamheden, producten en installaties moeten voldoen om in aanmerking te komen voor de premies.
HOOFDSTUK 2. - Slotbepalingen
```

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-56b1af6a0d609d6b5c4022f2 (cited by lk-8751857c-1324-44b2-ab4f-0d3d19aea378, lk-f6614c23-766b-4afd-8833-aba406a52c4d)

```text
Art. 6. Het ministerieel besluit van 20 mei 2022 tot vaststelling van de nadere regels en technische vereisten, vermeld in artikels 6.4.1/1, 6.4.1/1/1, 6.4.1/5, 6.4.1/1/4 en 6.4.1/5/1 van het Energiebesluit van 19 november 2010, gewijzigd bij het ministerieel besluit van 29 juni 2022 en het ministerieel besluit van 15 april 2024, wordt opgeheven.
```

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-366ffa492b817df8c66ea865 (cited by lk-8751857c-1324-44b2-ab4f-0d3d19aea378, lk-f6614c23-766b-4afd-8833-aba406a52c4d)

```text
Art. 7. De bepalingen van het ministerieel besluit van 20 mei 2022 tot vaststelling van de nadere regels en technische vereisten, vermeld in artikels 6.4.1/1, 6.4.1/1/1, 6.4.1/5, 6.4.1/1/4 en 6.4.1/5/1 van het Energiebesluit van 19 november 2010, gewijzigd bij het ministerieel besluit van 29 juni 2022 en het ministerieel besluit van 15 april 2024, blijven van toepassing op de premie-aanvragen die zijn aangevraagd voor 1 juli 2025.
```

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-46afd83410b5a3d2fc87313c (cited by lk-8751857c-1324-44b2-ab4f-0d3d19aea378, lk-f6614c23-766b-4afd-8833-aba406a52c4d)

```text
Art. 8. Dit besluit treedt in werking op 1 juli 2025.
Brussel, 26 juni 2025.
De Vlaamse minister van Wonen, Energie en Klimaat, Toerisme en Jeugd,
M. DEPRAETERE
Bijlage 1. Minimale energie-efficiëntie eisen voor wat betreft de warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 4°, van het Energiebesluit van 19 november 2010
Definities:
- Verordening (EU) Nr. 811/2013: de Gedelegeerde Verordening (EU) Nr. 811/2013 van de Commissie van 18 februari 2013 ter aanvulling van Richtlijn 2010/30/EU van het Europees Parlement en de Raad wat de energie-etikettering van ruimteverwarmingstoestellen, combinatieverwarmingstoestellen, pakketten van ruimteverwarmingstoestellen, temperatuurregelaars en zonne-energie-installaties en pakketten van combinatieverwarmingstoestellen, temperatuurregelaars en zonne-energie-installaties betreft;
- Verordening (EU) Nr. 626/2011: de Gedelegeerde Verordening (EU) van de Commissie nr. 626/2011 van 4 mei 2011 houdende aanvulling van Richtlijn 2010/30/EU van het Europees Parlement en de Raad met betrekking tot de energie-etikettering van airconditioners;
- Het Europees productlabel voor geothermische warmtepompen en lucht/water warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 4°, van het Energiebesluit:
o Voor ruimteverwarmingstoestellen: het etiket dat in overeenstemming met punt 1 van bijlage III van de Verordening (EU) Nr. 811/2013 verstrekt wordt voor elk ruimteverwarmingstoestel, overeenkomstig de seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming die in punt 1 van bijlage II van de Verordening (EU) Nr. 811/2013 zijn vastgesteld;
o Voor combinatieverwarmingstoestellen: het etiket dat in overeenstemming met punt 2 van bijlage III van de Verordening (EU) Nr. 811/2013 verstrekt wordt voor elk combinatieverwarmingstoestel, overeenkomstig de seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming en de energie-efficiëntieklassen voor waterverwarming die in de punten 1 en 2 van bijlage II van de Verordening (EU) Nr. 811/2013 zijn vastgesteld;
- Het Europees productlabel voor lucht/lucht warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 4°, van het Energiebesluit: het etiket dat in overeenstemming met bijlage III van de Verordening (EU) Nr. 626/2011 verstrekt wordt, overeenkomstig de energie-efficiëntieklassen als beschreven in bijlage II van de Verordening (EU) Nr. 626/2011 en die in bijlage VII van de Verordening (EU) Nr. 626/2011 zijn vastgesteld
- Het Europees pakketlabel voor hybride lucht/water warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 4°, van het Energiebesluit:
o Voor pakketten van ruimteverwarmingstoestellen, warmteregelaars en zonne-energie-installaties: enerzijds het etiket dat in overeenstemming is met punt 3 van bijlage III van de Verordening (EU) nr. 811/2013 verstrekt wordt voor elk pakket van ruimteverwarmingstoestel, temperatuurregelaar en zonne-energie-installatie, overeenkomstig de seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming die in punt 1 van bijlage II van de Verordening (EU) nr. 811/2013 zijn vastgesteld, en anderzijds de productkaart die voor elk pakket van ruimteverwarmingstoestel, temperatuurregelaar en zonne-energie-installatie, zoals vastgesteld in punt 5 van bijlage IV van de Verordening (EU) nr. 811/2013, wordt verstrekt, met daarop vermeld de seizoensgebonden energie-efficiëntie van ruimteverwarming door het pakket.
o Voor pakketten van combinatieverwarmingstoestellen, temperatuurregelaars en zonne-energieinstallaties: enerzijds het etiket dat in overeenstemming is met punt 4 van bijlage III van de Verordening (EU) nr. 811/2013 verstrekt wordt voor elk pakket van combinatieverwarmingstoestellen, temperatuurregelaar en zonne-energie-installatie overeenkomstig de seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming die in punt 1 en punt 2 van bijlage II van de Verordening (EU) nr. 811/2013 zijn vastgesteld, en anderzijds de productkaart die voor elk pakket van combinatieverwarmingstoestel, temperatuurregelaar en zonne-energie-installatie, zoals vastgesteld in punt 6 van bijlage IV van de Verordening (EU) nr. 811/2013, wordt verstrekt, met daarop vermeld de seizoensgebonden energie-efficiëntie van ruimteverwarming door het pakket;
- Verordening (EU) Nr. 813/2013: de Gedelegeerde Verordening (EU) van de commissie nr. 813/2013 van 2 augustus 2013 tot uitvoering van Richtlijn 2009/125/EG van het Europees Parlement en de Raad wat eisen inzake ecologisch ontwerp voor ruimteverwarmingstoestellen en combinatieverwarmingstoestellen betreft;
- Verordening (EU) Nr. 2016/2281: de Gedelegeerde Verordening (EU) van de Commissie nr. 2016/2281 van 30 november 2016 tot uitvoering van Richtlijn 2009/125/EG van het Europees Parlement en de Raad betreffende de totstandbrenging van een kader voor het vaststellen van eisen inzake ecologisch ontwerp voor energiegerelateerde producten, wat betreft eisen inzake ecologisch ontwerp voor luchtverwarmingsproducten, koelproducten, hogetemperatuurproces-chillers en ventilatorluchtkoelers;
- De Europese productfiche voor geothermische en lucht/water warmtepompen: de productfiche die in overeenstemming met tabel 2 van bijlage II van de Verordening (EU) Nr. 813/2013 verstrekt wordt voor ruimteverwarmingstoestellen met warmtepomp en combinatieverwarmingstoestellen met warmtepomp;
- De Europese productfiche voor lucht/lucht warmtepompen: de productfiche die in overeenstemming met tabel 14 van bijlage II van de Verordening (EU) Nr. 2016/2281 verstrekt wordt voor lucht/lucht warmtepompen.
Tabel
```

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-ac4ba102efbf7ce21290d173 (context by lk-8751857c-1324-44b2-ab4f-0d3d19aea378, lk-f6614c23-766b-4afd-8833-aba406a52c4d)

```text
Minimaal Europees productlabel voor ruimteverwarming, minimale seizoensgebonden energie-efficiëntie of minimale Europese pakketlabeleis
Type warmtepomp < 12 kW > 12kW & <= 70 kW > 70 kW
1. Geothermisch A++ A++ 150% <= Ns
2. Lucht/water A+ A+ 123% <= Ns
3. Lucht/lucht A+ 137% <= Ns 137% <= Ns
4. Hybride lucht/water 110% <= Ns* 110% <= Ns* 110% <= Ns*
waarin: Ns de seizoensgebonden energie-efficiëntie is van de warmtepomp volgens de Europese productfiche.
* de hybride warmtepomp beschikt over een Europees pakketlabel voor ruimteverwarmingstoestellen met warmtepomp en combinatieverwarmingstoestellen met warmtepomp als hoofdverwarming met een minimale seizoensgebonden energie-efficiëntie voor ruimteverwarming Ns door het pakket onder gemiddelde klimaatomstandigheden van 110% voor de combinatie van een gasketel, lucht-waterwarmtepomp en regeling. Een eventueel zonthermisch systeem wordt niet beschouwd voor het behalen van deze minimale seizoensgebonden energie-efficiëntie.
In afwijking van het minimaal Europees productlabel voor verwarming, vermeld in punt 3 van de tabel, is voor lucht/lucht warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 4°, van het Energiebesluit van 19 november 2010, waarvoor geen Europees productlabel voor de combinatie van buiten- en binnenunits beschikbaar is, de berekeningswijze voor lucht/lucht warmtepompen, vermeld in punt 3 van de tabel uit bijlage 2 bij dit besluit van toepassing.
Gezien om gevoegd te worden bij het ministerieel besluit tot vaststelling van de nadere regels en technische vereisten, vermeld in artikels 6.4.1/1, 6.4.1/1/1, 6.4.1/5, 6.4.1/1/4 en 6.4.1/5/1 van het Energiebesluit van 19 november 2010.
Brussel, 26 juni 2025.
De Vlaamse minister van Wonen, Energie en Klimaat, Toerisme en Jeugd,
M. DEPRAETERE
Bijlage 2. Minimale energie-efficiëntie eisen voor wat betreft de warmtepompen, vermeld in artikel 6.4.1/5/1, eerste lid, 2°, van het Energiebesluit van 19 november 2010
Definities:
- Verordening (EU) Nr. 811/2013: de Gedelegeerde Verordening (EU) Nr. 811/2013 van de Commissie van 18 februari 2013 ter aanvulling van Richtlijn 2010/30/EU van het Europees Parlement en de Raad wat de energie-etikettering van ruimteverwarmingstoestellen, combinatieverwarmingstoestellen, pakketten van ruimteverwarmingstoestellen, temperatuurregelaars en zonne-energie-installaties en pakketten van combinatieverwarmingstoestellen, temperatuurregelaars en zonne-energie-installaties betreft;
- Het Europees pakketlabel voor hybride lucht/water warmtepompen, vermeld in artikel 6.4.1/5/1, eerste lid, 2°, van het Energiebesluit:
o Voor pakketten van ruimteverwarmingstoestellen, warmteregelaars en zonne-energie-installaties: enerzijds het etiket dat in overeenstemming is met punt 3 van bijlage III van de Verordening (EU) nr. 811/2013 verstrekt wordt voor elk pakket van ruimteverwarmingstoestel, temperatuurregelaar en zonne-energie-installatie, overeenkomstig de seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming die in punt 1 van bijlage II van de Verordening (EU) nr. 811/2013 zijn vastgesteld, en anderzijds de productkaart die voor elk pakket van ruimteverwarmingstoestel, temperatuurregelaar en zonne-energie-installatie, zoals vastgesteld in punt 5 van bijlage IV van de Verordening (EU) nr. 811/2013, wordt verstrekt, met daarop vermeld de seizoensgebonden energie-efficiëntie van ruimteverwarming door het pakket.
o Voor pakketten van combinatieverwarmingstoestellen, temperatuurregelaars en zonne-energieinstallaties: enerzijds het etiket dat in overeenstemming is met punt 4 van bijlage III van de Verordening (EU) nr. 811/2013 verstrekt wordt voor elk pakket van combinatieverwarmingstoestellen, temperatuurregelaar en zonne-energie-installatie overeenkomstig de seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming die in punt 1 en punt 2 van bijlage II van de Verordening (EU) nr. 811/2013 zijn vastgesteld, en anderzijds de productkaart die voor elk pakket van combinatieverwarmingstoestel, temperatuurregelaar en zonne-energie-installatie, zoals vastgesteld in punt 6 van bijlage IV van de Verordening (EU) nr. 811/2013, wordt verstrekt, met daarop vermeld de seizoensgebonden energie-efficiëntie van ruimteverwarming door het pakket.
Tabel
```

### flemish-energy-premiums-amendment-ministerial-decree-2024-04-15 p-e08aaae5e9c833ef840dcde3 (context by lk-8751857c-1324-44b2-ab4f-0d3d19aea378)

```text
Art. 5. Aan hetzelfde besluit wordt een artikel 3/1 ingevoegd, dat luidt als volgt:
"Art. 3/1. De ventilatievoorzieningen, vermeld in artikel 6.4.1/1/4, § 2, vierde lid van het Energiebesluit van 19 november 2010, moeten voldoen aan de minimale ventilatievoorzieningen bepaald in deel IX.2 van bijlage 18/4 bij het ministerieel besluit van 28 december 2018 houdende algemene bepalingen inzake de energieprestatieregelgeving, energieprestatiecertificaten en de certificering van aannemers en installateurs en zoals blijkt uit het energieprestatiecertificaat residentiële gebouwen.".
```

### flemish-energy-premiums-amendment-ministerial-decree-2024-04-15 p-c14017dfad418b0fa86ae148 (cited by lk-8751857c-1324-44b2-ab4f-0d3d19aea378)

```text
Art. 6. In artikel 4 van hetzelfde besluit, wordt tussen de zinsnede "6.4.1/1/1," en de zinsnede "6.4.1/5" de zinsnede "6.4.1/1/4," ingevoegd.
```

### flemish-energy-premiums-amendment-ministerial-decree-2024-04-15 p-3fcb11d03e76e14679ede163 (context by lk-8751857c-1324-44b2-ab4f-0d3d19aea378)

```text
Art. 7. In bijlage 1 bij hetzelfde besluit, gewijzigd bij het besluit van 29 juni 2022, worden de volgende wijzigingen aangebracht:
1° de volgende definities worden toegevoegd:
"- Verordening (EU) Nr. 813/2013: de Gedelegeerde Verordening (EU) van de commissie nr. 813/2013 van 2 augustus 2013 tot uitvoering van Richtlijn 2009/125/EG van het Europees Parlement en de Raad wat eisen inzake ecologisch ontwerp voor ruimteverwarmingstoestellen en combinatieverwarmingstoestellen betreft;
-Verordening (EU) Nr. 2016/2281: de Gedelegeerde Verordening (EU) van de Commissie nr. 2016/2281 van 30 november 2016 tot uitvoering van Richtlijn 2009/125/EG van het Europees Parlement en de Raad betreffende de totstandbrenging van een kader voor het vaststellen van eisen inzake ecologisch ontwerp voor energiegerelateerde producten, wat betreft eisen inzake ecologisch ontwerp voor luchtverwarmingsproducten, koelproducten, hogetemperatuurproces-chillers en ventilatorluchtkoelers;
- De Europese productfiche voor geothermische en lucht/water warmtepompen: de productfiche die in overeenstemming met tabel 2 van bijlage II van de Verordening (EU) Nr. 813/2013 verstrekt wordt voor ruimteverwarmingstoestellen met warmtepomp en combinatieverwarmingstoestellen met warmtepomp;
- De Europese productfiche voor lucht/lucht warmtepompen: de productfiche die in overeenstemming met tabel 14 van bijlage II van de Verordening (EU) Nr. 2016/2281 verstrekt wordt voor lucht/lucht warmtepompen.";
2° de tabel wordt vervangen door volgende tabel:
"
Minimaal Europees productlabel voor ruimteverwarming, minimale seizoensgebonden energie-efficiëntie of minimale Europese pakketlabeleis
Type warmtepomp < 12 kW > 12kW & <= 70 kW > 70 kW
1.Geothermisch A++ A++ 150% <= Ns
2. Lucht/water A+ A+ 123% <= Ns
3. Lucht/lucht A+ 137% <= Ns 137% <= Ns
4. Hybride lucht/water 110% <= Ns* 110% <= Ns* 110% <= Ns*
waarin: Ns de seizoensgebonden energie-efficiëntie is van de warmtepomp volgens de Europese productfiche.
".
```

### flemish-energy-premiums-amendment-ministerial-decree-2024-04-15 p-84b6c25ce6ec732945340123 (cited by lk-8751857c-1324-44b2-ab4f-0d3d19aea378)

```text
Art. 8. Artikel 1, 2, 5 en 6 treden in werking op 1 januari 2025.
```

### flemish-energy-premiums-amendment-ministerial-decree-2024-04-15 p-2f359b24198a90836dcdd65b (context by lk-8751857c-1324-44b2-ab4f-0d3d19aea378)

```text
Handtekening
Brussel, 15 april 2024.
De Vlaamse minister van Justitie en Handhaving, Omgeving, Energie en Toerisme,
Z. DEMIR
```

### mvp-contractor-certificate-asbestos-roof-removal p-137b6716a2c4b691c50b33d8 (cited by lk-8d665199-220d-43fd-bb11-31e554e87cd8)

```text
MVP-03-150926
Attest van de aannemer over asbestverwijdering
/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
Mijn VerbouwPremie
T 1700
www.vlaanderen.be/mijnverbouwpremie
Waarvoor dient dit attest?
Dit attest moet gevoegd worden bij de aanvraag van Mijn VerbouwPremie voor asbestverwijdering in combinatie met
de gelijktijdige isolatie van dak. Dit attest geldt voor woningen, appartementen en appartementsgebouwen.
Wie vult dit attest in?
De aannemer die de werken uitvoert, vult het attest in. Gebruik hoofdletters als u het formulier niet digitaal invult. Als u
een komma ziet staan in de invulvelden, vult u tot twee cijfers na de komma in. De aannemer is verplicht het attest te
ondertekenen.
Gegevens van de aannemer
naam onderneming
KBO-nummer BE - -
voor- en achternaam
Gegevens van de eigenaar of investeerder
Vul het adres in waar de werken zijn uitgevoerd.
voor- en achternaam
```

### mvp-contractor-certificate-asbestos-roof-removal p-b300ee527a0f6db5ae8b17b9 (cited by lk-8d665199-220d-43fd-bb11-31e554e87cd8)

```text
straat en nummer
postnummer en gemeente
telefoonnummer gsm-nummer
e-mailadres
EAN code
U vindt de EAN-code op de elektriciteitsfactuur.
54144
Plaatsings- en factuurgegevens
plaatsingsdatum dag maand jaar
datum eindfactuur dag maand jaar
factuurnummer
bedrag euro (incl. btw)
Technische gegevens
Het aangiftenummer1 van werken 30bis bij de Rijksdienst Sociale Zekerheid waarin de asbestverwijderingswerken
correct zijn gemeld, is verplicht bij de premieaanvraag. Enkel wanneer de werken niet aangifteplichtig zijn volgens 30bis,
volstaat de datum van de melding bij de FOD Waso. 2
type asbest datum aangifte/melding FOD Waso aangiftenummer aantal verwijderde
aangifte werken 30bis m² asbest
onderdak dag maand jaar
(vezelcementplaten) , m²
```

### mvp-contractor-certificate-asbestos-roof-removal p-17fb2c74c2ca80954a66d410 (context by lk-8d665199-220d-43fd-bb11-31e554e87cd8)

```text
dakbekleding dag maand jaar
(dakleien) , m²
dakbekleding dag maand jaar
(golfplaten) , m²
Ik, … ……………………………….., van de onderneming … …………………, verklaar hierbij dat de uitgevoerde
werken op hogergenoemd uitvoeringsadres niet onder de aangifteplicht 30bis bij de Rijksdienst Sociale
Zekerheid vallen. Ik verklaar hierbij dat de werken correct gemeld werden bij de FOD Waso en vermeld de datum
van deze melding.
1 Het aangiftenummer staat op de PDF die bij elke aangifte van werken30bis wordt gegenereerd. Zowel de hoofd- als onderaannemer
kunnen deze PDF raadplegen via de onlinetoepassing van de aangifte van werken.
2 Uitzondering vanaf 1 januari 2014: werkzaamheden in onroerende staat hoeven niet te worden aangegeven als:
• de aannemer geen gebruik maakt van onderaannemers en
• het totaalbedrag (uitgezonderd BTW) lager is dan €30 000,00
OF
• de aannemer een beroep doet op een enkele onderaannemer en
• het totaalbedrag (uitgezonderd BTW) lager is dan €5 000,00.
Als tijdens de uitvoering van de werken aan één van de uitzonderingsvoorwaarden niet meer voldaan wordt, moet de aannemer de
RSZ hiervan onmiddellijk op de hoogte brengen en alsnog de werken melden. Bij het inbrengen van een elektronische aangifte kan
aangevinkt worden dat bij de aanvang van de werken het totaalbedrag, BTW niet inbegrepen, lager was dan 30.000 EUR en er geen
beroep op onderaanneming was voorzien.
```

### mvp-contractor-certificate-floor-insulation p-68a0f0c9ad02c6908f877225 (cited by lk-8d665199-220d-43fd-bb11-31e554e87cd8)

```text
MVP-01-220523
Attest van de aannemer over kelder- of vloerisolatie
/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
Mijn VerbouwPremie
T 1700
www.vlaanderen.be/mijnverbouwpremie
Waarvoor dient dit attest?
Dit attest moet gevoegd worden bij de aanvraag van Mijn VerbouwPremie voor kelder- of vloerisolatie. Dit attest geldt
voor zowel woningen, appartementen, appartementsgebouwen en niet-woongebouwen.
Wie vult dit attest in?
De aannemer die de werken uitvoert, vult het attest in. Gebruik hoofdletters als u het formulier niet digitaal invult. Als u
een komma ziet staan in de invulvelden, vult u tot twee cijfers na de komma in. De aannemer is verplicht het attest te
ondertekenen.
Gegevens van de aannemer
naam onderneming
KBO-nummer BE - -
voor- en achternaam
Gegevens van de eigenaar of investeerder
Vul het adres in waar de werken zijn uitgevoerd.
voor- en achternaam
```

### mvp-contractor-certificate-floor-insulation p-93a40dcfd65f01503833296d (cited by lk-8d665199-220d-43fd-bb11-31e554e87cd8)

```text
straat en nummer
postnummer en gemeente
telefoonnummer gsm-nummer
e-mailadres
EAN-code
U vindt de EAN-code op de elektriciteitsfactuur.
54144
Plaatsings- en factuurgegevens
plaatsingsdatum
dag maand jaar
datum eindfactuur
dag maand jaar
factuurnummer
bedrag euro (incl. btw)
Technische gegevens
De Rd-waarde geeft aan hoe goed het materiaal isoleert. De vloer of het kelderplafond moet geïsoleerd worden met
een Rd-waarde van minstens 2 m²K/W. De Rd-waarde van een bestaande isolatielaag of afwerkingslaag telt niet mee.
Als de totale vloer in verschillende delen (met verschillende materialen en diktes) werd geïsoleerd, moet de laagste Rd-
waarde en het daarbij horende materiaal en dikte van het materiaal ingevuld worden met de totale vloeroppervlakte
van de geïsoleerde delen
```

### mvp-contractor-certificate-floor-insulation p-b20f385ec81284552fafe779 (context by lk-8d665199-220d-43fd-bb11-31e554e87cd8)

```text
Kelderplafondisolatie is de isolatie op het plafond van een kelder of een verluchte ruimte onder een verwarmde ruimte.
Vloerisolatie is de isolatie op volle grond.
vloerisolatie
bio-ecologisch minerale wol PIR/PUR andere isolatie
(polyurethaan)
merk isolatie
type isolatie
totale dikte materiaal , cm , cm , cm , cm
aantal geïsoleerde m² , m² , m² , m² , m²
Rd-waarde (m²K/W) , , , ,
totaal geïsoleerde vloeroppervlakte m²
kelderisolatie
bio-ecologisch minerale wol PIR/PUR andere isolatie
(polyurethaan)
merk isolatie
type isolatie
totale dikte materiaal , cm , cm , cm , cm
aantal geïsoleerde m² , m² , m² , m² , m²
Rd-waarde (m²K/W) , , , ,
totaal geïsoleerde kelderoppervlakte m²
```

### mvp-contractor-certificate-heat-pump-boiler p-68d48797b95bb3763f9e7aef (cited by lk-8d665199-220d-43fd-bb11-31e554e87cd8)

```text
MVP-03-260301
Attest van de aannemer over een
warmtepompboiler in een woongebouw
/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
Mijn VerbouwPremie
T 1700
www.vlaanderen.be/mijnverbouwpremie
Waarvoor dient dit attest?
Dit attest moet gevoegd worden bij de aanvraag van Mijn VerbouwPremie voor de installatie van de
warmtepompboiler. Dit attest geldt voor woningen, appartementen en appartementsgebouwen.
Wie vult dit attest in?
De aannemer die de werken uitvoert, vult het attest in. Gebruik hoofdletters als u het formulier niet digitaal invult.
Als u een komma ziet staan in de invulvelden, vult u tot twee cijfers na de komma in. De aannemer is verplicht het attest
te ondertekenen.
Gegevens van de aannemer
naam onderneming
KBO-nummer BE - -
voor- en achternaam
Gegevens van de eigenaar of investeerder
Vul het adres in waar de werken zijn uitgevoerd.
```

### mvp-contractor-certificate-heat-pump-boiler p-3d3c499c64e49a15a3e8d0d0 (cited by lk-8d665199-220d-43fd-bb11-31e554e87cd8)

```text
voor- en achternaam
straat en nummer
postnummer en gemeente
telefoonnummer gsm-nummer
e-mailadres
EAN-code
U vindt de EAN-code op de elektriciteitsfactuur.
54144
Plaatsings- en factuurgegevens
plaatsingsdatum
dag maand jaar
datum eindfactuur
dag maand jaar
factuurnummer
bedrag euro (incl. btw)
Technische gegevens
merk warmtepompboiler
type warmtepompboiler
thermisch vermogen , kW
elektrisch compressorvermogen pomp (kW) , kW
```

### mvp-contractor-certificate-heat-pump-boiler p-67bcee9e967de2cb27fbc23b (context by lk-8d665199-220d-43fd-bb11-31e554e87cd8)

```text
Europees productlabel A+ A++ A+++
Ondertekening door de aannemer
Ik verklaar dat
- ik de warmtepompboiler heb geïnstalleerd op het hierboven opgegeven uitvoeringsadres;
- de geïnstalleerde boiler voldoet aan de normen en eisen vermeld op
www.vlaanderen.be/mijnverbouwpremie;
- ik de verantwoordelijkheid en de aansprakelijkheid behoud voor de kwaliteit van de door mij volgens de
regels van de kunst uitgevoerde werken;
- de warmtepompboiler alleen gebruikt wordt voor sanitair warm water;
- de warmtepompboiler beschikt over een regeling om de warmwatertemperatuur te verhogen bij een extern
signaal om zo aan thermische opslag te kunnen doen (alleen voor investeringen met eindfactuur vanaf 2021).
datum dag maand jaar
handtekening
Attest van de aannemer over een warmtepomp in een woongebouw - pagina 2 van 2
```

### mvp-contractor-certificate-heat-pump-non-residential p-b6fdb0fddb664ee916406da7 (cited by lk-8d665199-220d-43fd-bb11-31e554e87cd8)

```text
MVP-01-220630
Attest van de aannemer over een warmtepomp in
een niet-woongebouw
/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
Mijn VerbouwPremie
T 1700
www.vlaanderen.be/mijnverbouwpremie
Waarvoor dient dit attest?
Dit attest moet gevoegd worden bij de aanvraag van Mijn VerbouwPremie voor de installatie van een warmtepomp in
een niet-woongebouw.
Wie vult dit attest in?
De aannemer die de werken uitvoert, vult het attest in. Gebruik hoofdletters als u het formulier niet digitaal invult.
Als u een komma ziet staan in de invulvelden, vult u tot twee cijfers na de komma in. De aannemer is verplicht het attest
te ondertekenen.
Gegevens van de aannemer
naam onderneming
KBO-nummer BE - -
voor- en achternaam
Gegevens van de eigenaar of investeerder
Vul het adres in waar de werken zijn uitgevoerd.
```

### mvp-contractor-certificate-heat-pump-non-residential p-87a40191172b92bfbd487d15 (cited by lk-8d665199-220d-43fd-bb11-31e554e87cd8)

```text
voor- en achternaam
straat en nummer
postnummer en gemeente
telefoonnummer gsm-nummer
e-mailadres
EAN-code
U vindt de EAN-code op de elektriciteitsfactuur.
54144
Plaatsings- en factuurgegevens
plaatsingsdatum
dag maand jaar
datum eindfactuur
dag maand jaar
factuurnummer
bedrag euro (incl. btw)
Technische gegevens
geothermische warmtepomp
merk type
elektrische warmtepomp: elektrisch compressorvermogen (kW) , kW
gaswarmtepomp: geïnstalleerd gasvermogen (kW) , kW
```

### mvp-contractor-certificate-heat-pump-non-residential p-b092572db96f23784b2c0091 (context by lk-8d665199-220d-43fd-bb11-31e554e87cd8)

```text
thermisch vermogen , kW
minimale energie-efficiëntie (Ns) , %
lucht-waterwarmtepomp
merk type
elektrische warmtepomp: elektrisch compressorvermogen (kW) , kW
gaswarmtepomp: geïnstalleerd gasvermogen (kW) , kW
thermisch vermogen , kW
minimale energie-efficiëntie (Ns) , %
lucht-luchtwarmtepomp
merk type
elektrische warmtepomp: elektrisch compressorvermogen (kW) , kW
gaswarmtepomp: geïnstalleerd gasvermogen (kW) , kW
thermisch vermogen , kW
minimale energie-efficiëntie (Ns) , %
hybride lucht-waterwarmtepomp
merk type
thermisch vermogen , kW
elektrische warmtepomp: elektrisch compressorvermogen (kW) , kW
gaswarmtepomp: geïnstalleerd gasvermogen (kW) , kW
Europees pakketlabel voor de combinatie van de warmtepomp, %
```

### mvp-contractor-certificate-heat-pump-residential p-e5fa3f6a417e2bcaadb01998 (cited by lk-8d665199-220d-43fd-bb11-31e554e87cd8)

```text
MVP-03-260501
Attest van de aannemer over een warmtepomp
////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
Mijn VerbouwPremie
T 1700
www.vlaanderen.be/mijnverbouwpremie
Waarvoor dient dit attest?
Dit attest moet gevoegd worden bij de aanvraag van Mijn VerbouwPremie voor de installatie van de warmtepomp. Dit
attest geldt voor woningen, appartementen en appartementsgebouwen.
Wie vult dit attest in?
De aannemer die de werken uitvoert, vult het attest in. Gebruik hoofdletters als u het formulier niet digitaal invult.
Als u een komma ziet staan in de invulvelden, vult u tot twee cijfers na de komma in. De aannemer is verplicht het attest
te ondertekenen.
Gegevens van de aannemer
naam onderneming
KBO-nummer BE - -
voor- en achternaam
Gegevens van de eigenaar of investeerder
Vul het adres in waar de werken zijn uitgevoerd.
voor- en achternaam
```

### mvp-contractor-certificate-heat-pump-residential p-542f259396ebc80ab4022127 (cited by lk-8d665199-220d-43fd-bb11-31e554e87cd8)

```text
straat en nummer
postnummer en gemeente
telefoonnummer gsm-nummer
e-mailadres
EAN-code
U vindt de EAN-code op de elektriciteitsfactuur.
54144
Plaatsings- en factuurgegevens
plaatsingsdatum
dag maand jaar
datum eindfactuur
dag maand jaar
factuurnummer
bedrag euro (incl. btw)
Technische gegevens
geothermische warmtepomp
merk type
thermisch vermogen , kW
elektrische warmtepomp: elektrisch compressorvermogen (kW) , kW
gaswarmtepomp: geïnstalleerd gasvermogen (kW) , kW
```

### mvp-contractor-certificate-heat-pump-residential p-090ed91dbb140ed9acb081a2 (context by lk-8d665199-220d-43fd-bb11-31e554e87cd8)

```text
Europees productlabel warmtepomp A+ A++ A+++
minimale energie-efficiëntie (Ns) bij thermisch vermogen groter
dan 70 kW (appartementsgebouwen) , %
lucht-waterwarmtepomp
merk type
thermisch vermogen , kW
elektrische warmtepomp: elektrisch compressorvermogen (kW) kW
,
gaswarmtepomp: geïnstalleerd gasvermogen (kW) kW
,
Europees productlabel warmtepomp A+ A++ A+++
minimale energie-efficiëntie (Ns) bij thermisch vermogen groter
dan 70 kW (appartementsgebouwen)
lucht-luchtwarmtepomp
merk type
thermisch vermogen , kW
elektrische warmtepomp: elektrisch compressorvermogen (kW) , kW
gaswarmtepomp: geïnstalleerd gasvermogen (kW) , kW
Europees productlabel warmtepomp A+ A++ A+++
minimale energie-efficiëntie (Ns)
```

### mvp-contractor-certificate-outer-wall-insulation p-e9e5e2becee7b8e4c9a432c6 (cited by lk-8d665199-220d-43fd-bb11-31e554e87cd8)

```text
MVP-03-010326
Attest van de aannemer over buitenmuurisolatie
/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
Mijn VerbouwPremie
T 1700
www.vlaanderen.be/mijnverbouwpremie
Waarvoor dient dit attest?
Dit attest moet gevoegd worden bij de aanvraag van Mijn VerbouwPremie voor kelder- of vloerisolatie. Dit attest geldt
voor woningen, appartementen en appartementsgebouwen.
Wie vult dit attest in?
De aannemer die de werken uitvoert, vult het attest in. Bij plaatsing van de isolatie aan de binnenkant van de
buitenmuur, vult ook de begeleidende architect dit attest in. Gebruik hoofdletters als u het formulier niet digitaal invult.
Als u een komma ziet staan in de invulvelden, vult u tot twee cijfers na de komma in. De aannemer is verplicht het attest
te ondertekenen.
Gegevens van de aannemer
naam onderneming
KBO-nummer BE - -
voor- en achternaam
Gegevens van de eigenaar of investeerder
Vul het adres in waar de werken zijn uitgevoerd.
```

### mvp-contractor-certificate-outer-wall-insulation p-fec7157511f2ca759a3d25ba (cited by lk-8d665199-220d-43fd-bb11-31e554e87cd8)

```text
voor- en achternaam
straat en nummer
postnummer en gemeente
telefoonnummer gsm-nummer
e-mailadres
EAN code
U vindt de EAN-code op de elektriciteitsfactuur.
54144
Plaatsings- en factuurgegevens
plaatsingsdatum dag maand jaar
datum eindfactuur dag maand jaar
factuurnummer
bedrag euro (incl. btw)
Spouwmuurisolatie
Technische gegevens
Spouwmuurisolatie is de isolatie van een bestaande spouw door het inblazen of injecteren van isolatiemateriaal. De
spouw heeft een minimale breedte van 50 mm en moet volledig opgevuld worden met isolatiemateriaal. De
lambdawaarde van het gebruikte isolatiemateriaal mag hoogstens 0,065W/m.K bedragen. Voorafgaand aan het
isoleren mag er nog geen isolatiemateriaal aanwezig zijn in de spouw.
bio-ecologisch minerale wol EPS andere isolatie
```

### mvp-contractor-certificate-outer-wall-insulation p-9222545c952f7227151e35b2 (context by lk-8d665199-220d-43fd-bb11-31e554e87cd8)

```text
(thermparels)
merk isolatie
type isolatie
lambdawaarde (W/mK) , , , ,
totale dikte (cm) cm cm cm cm
geïsoleerde m² m² m² m² m²
aantal geïsoleerde m² m²
De gebruikte materialen, plaatsingstechnieken en plaatsers moeten voldoen aan STS 71-1. Vul het STS-nummer in.
STS-nummer
STS-nummer 71 . 1 - -
Type gevels
Kruis aan welke gevel(s) u hebt geïsoleerd.
voorgevel achtergevel linkergevel rechtergevel
Buitenmuurisolatie langs de buitengevel
Technische gegevens
De Rd-waarde geeft aan hoe goed het materiaal isoleert. De buitenmuur moet aan de binnenkant geïsoleerd worden
met een Rd-waarde van minstens 2 m²K/W en aan de buitenkant minstens 3 m²K/W. De Rd-waarde van een
bestaande isolatielaag of van de afwerkingslaag telt niet mee.
bio-ecologisch minerale wol PIR/PUR andere isolatie
(polyethuraan)
```

### mvp-contractor-certificate-roof-insulation p-0ced43d9ce297f92c3da6053 (cited by lk-8d665199-220d-43fd-bb11-31e554e87cd8)

```text
Attest van de aannemer over dak- of zolderisolatie
MVP-03-010326
/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
Mijn VerbouwPremie
T 1700
www.vlaanderen.be/mijnverbouwpremie
Waarvoor dient dit attest?
Dit attest moet gevoegd worden bij de aanvraag van Mijn VerbouwPremie voor dak- of zolderisolatie. Als u asbest
verwijdert, moet u ook het attest ‘Attest van de aannemer over asbestverwijdering’ laten invullen en toevoegen. Dit
attest geldt voor woningen, appartementen en appartementsgebouwen.
Wie vult dit attest in?
De aannemer die de werken uitvoert, vult het attest in. Gebruik hoofdletters als u het formulier niet digitaal invult. Als u
een komma ziet staan in de invulvelden, vult u tot twee cijfers na de komma in. De aannemer is verplicht het attest te
ondertekenen.
Gegevens van de aannemer
naam onderneming
KBO-nummer BE - -
voor- en achternaam
Gegevens van de eigenaar of investeerder
Vul het adres in waar de werken zijn uitgevoerd.
```

### mvp-contractor-certificate-roof-insulation p-4cff94df0f62584029a25609 (cited by lk-8d665199-220d-43fd-bb11-31e554e87cd8)

```text
voor- en achternaam
straat en nummer
postnummer en gemeente
telefoonnummer gsm-nummer
e-mailadres
EAN code
U vindt de EAN-code op de elektriciteitsfactuur.
54144
Plaatsings- en factuurgegevens
plaatsingsdatum
dag maand jaar
datum eindfactuur
dag maand jaar
factuurnummer
bedrag euro (incl. btw)
Technische gegevens
Gegevens dak- of zolderisolatie per dakdeel
Bij ‘isolatiemateriaal’ vult u een van de volgende materialen in: ‘bio-ecologisch materiaal’, ‘minerale wol’, ‘PIR/PUR
(polyurethaan)’ of ‘andere isolatie’. De Rd-waarde geeft aan hoe goed het materiaal isoleert en staat op de verpakking of
op het materiaal zelf. Het dak of de zoldervloer moet geïsoleerd worden met een Rd-waarde van minstens 4,5 m²K/W.
```

### mvp-contractor-certificate-roof-insulation p-2b5aad74b4d1c7bb198e3617 (context by lk-8d665199-220d-43fd-bb11-31e554e87cd8)

```text
Het isolatiemateriaal mag in verschillende lagen geplaatst worden. De Rd-waarde van een bestaande isolatielaag of van
een afwerkingslaag telt niet mee. Bij het isoleren van een hellend dak moet een dampscherm geplaatst worden aan de
binnenkant van het gebouw.
dakdeel 1 hellend dak plat dak zoldervloer
het isolatie- merk type totaal aantal Rd-
materiaal isolatie isolatie dikte geïsoleerde waarde
bestaat uit materiaal dakoppervlakte
laag 1 , cm , m² ,
laag 2 , cm , m² ,
laag 3 , cm , m² ,
dakdeel 2 hellend dak plat dak zoldervloer
het isolatie- merk type totaal aantal Rd-
materiaal isolatie isolatie dikte geïsoleerde waarde
bestaat uit materiaal dakoppervlakte
laag 1 , cm , m² ,
laag 2 , cm , m² ,
laag 3 , cm , m² ,
dakdeel 3 hellend dak plat dak zoldervloer
het isolatie- merk type totaal aantal Rd-
materiaal isolatie isolatie dikte geïsoleerde waarde
```

### mvp-guidance-floor p-c7c5407e7a0b4f80769f3843 (context by lk-8d665199-220d-43fd-bb11-31e554e87cd8)

```text
Meer informatie over de aangifte
Raadpleeg voor meer informatie over het kadaster en de aangifte van wijzigingen aan de woning de webpagina ‘Een nieuwbouw of wijziging aan mijn onroerend goed aangeven’.
Komt Mijn Verbouwpremie in aanmerking voor de BENO-pass?
De premie voor het plaatsen van:
nieuwe hoogrendementsbeglazing;
dakisolatie;
buitenmuurisolatie
vloerisolatie;
warmtepomp;
zonneboiler
komt in aanmerking voor de BENO-pass als er voor de woning of het appartement reeds een BENO-pass werd geactiveerd. Indien voor de woning of het appartement voor 1 juli 2022 geen premie werd aangevraagd en goedgekeurd bij Fluvius voor een eerste investering waarvan de laatste factuur dateert van 2021, kan de BENO-pass niet meer geactiveerd worden.
Kom ik in aanmerking voor de premie als ik het materiaal zelf aankocht maar laat plaatsen door een aannemer?
Als de plaatsing van het zelf aangekochte materiaal (bv. isolatie) door een aannemer gebeurt, is dit geen doe-het-zelf. Zowel de facturen voor de plaatsing van de aannemer als de facturen van het materiaal komen dan in aanmerking voor Mijn VerbouwPremie. De facturen mogen weliswaar niet ouder zijn dan 2 jaar op de datum van de premieaanvraag.
De facturen voor de aankoop van het materiaal moeten op naam van de aanvrager en het domicilieadres van de aanvrager staan (of op naam van de inwonende partner bij aanvraag als eigenaar-bewoner). Het materiaal mag ook aangekocht zijn in het buitenland (Belgische BTW hoeft niet toegepast te zijn voor materiaalfacturen). De factuur moet wel in het Nederlands (of het Frans) zijn.
Kom ik in aanmerking voor renovatiewerken aan dak, vloer of buitenmuur als mijn woning al voldoende isolatie heeft?
Voor aanvragen van Mijn VerbouwPremie vanaf 1 juli 2025, kan een aanvrager uit categorie 3 of 4 (laagste inkomenscategorieën en verhuurders aan woonmaatschappij) enkel een premie krijgen voor renovatiewerken aan dak, buitenmuur of vloer als er ook voldoende nieuwe isolatie werd geplaatst.
Wat aanvaarden we dan als nieuwe isolatie?
U heeft voor de isolatie een geldige factuur voor het plaatsen van isolatie (geen doe-het-zelf). De eindfactuur voor het isoleren is niet ouder dan 2 jaar op de datum van de premieaanvraag. De isolatiewerken moeten dus ook in aanmerking komen voor de premie.
Het volstaat dus niet dat de woning al voldoende isolatie heeft, die bijvoorbeeld 4 jaar geleden werd geplaatst.
De isolatie wordt uiteraard geplaatst op hetzelfde dak/buitenmuur of vloer als de renovatiewerken.
```

### mvp-guidance-floor p-781e64e75e9b60e55f455f5c (cited by lk-8d665199-220d-43fd-bb11-31e554e87cd8)

```text
Wie vult het attest in als meerdere aannemers de werken in één categorie uitvoerden?
Het attest van de aannemer moet altijd ingevuld worden door de aannemer die de werken uitvoert. Bijvoorbeeld in de categorie dak is dit de aannemer die de dakisolatie plaatste. Als er meerdere aannemers isolatiewerken uitvoerden, dan moet elk van die aannemers een attest opmaken dat u dan toevoegt aan uw aanvraag Mijn VerbouwPremie.
Stel uw woning heeft een zadeldak en een plat dak. U laat beide daken isoleren en renoveren door een verschillende aannemer. En u vraagt voor beide daken Mijn VerbouwPremie aan. Zowel de aannemer die de isolatie van het hellend dak plaatste als de aannemer die het plat dak isoleerde vullen elk een aannemersattest in.
Waar kan ik terecht voor ondersteuning en hulp bij het indienen van een aanvraag Mijn VerbouwPremie of Mijn VerbouwLening?
Heeft u hulp of ondersteuning nodig om een aanvraag Mijn VerbouwPremie of Mijn VerbouwLening in te dienen? Dan kunt u hiervoor terecht bij uw Energiehuis of het woonloket van uw gemeente. Het adres van de te verbouwen woning is daarbij bepalend voor het energiehuis dat bevoegd is.
Het Energiehuis neemt vooral de aanvragen Mijn VerbouwLening op, maar kan u ook begeleiden bij uw aanvraag van de premie. Het woonloket van uw gemeente biedt hulp bij het aanvragen van Mijn VerbouwPremie.
U kunt via de postcodezoeker nagaan bij welk Energiehuis u voor uw woning terecht kan. Voor de contactgegevens van het gemeentelijk woonloket, neemt u best een kijkje op de website van de gemeente.
Hoe toon ik aan dat een gebouw direct/indirect verwarmd is?
Bij Mijn VerbouwPremie komen enkel ruimten die direct of indirect verwarmd worden in aanmerking voor een premie in de categorie dak, ramen en deuren, vloer en buitenmuur.
Vraagt u een premie aan voor een niet woongebouw (vb. loods, garage,...) of een vrijstaand bijgebouw van uw woning? Dan krijgt u mogelijk de vraag om een bewijs van gebouwgebonden verwarming aan te leveren.
Een gebouwgebonden verwarming is verwarming via een vast toestel dat u niet kunt verplaatsen (vb. centrale verwarming, een gas- of houtkachel,...). De regel is: als je het kan verplaatsen of wegrollen is het niet toegestaan. Het moet permanent geïnstalleerd zijn.
De aanwezigheid van dergelijke gebouwgebonden verwarming kunt u aantonen via foto’s en/of een factuur van de installatie van de verwarming.
```

### mvp-guidance-floor p-a6a9aa1e1c7f9a95ad00a089 (context by lk-8d665199-220d-43fd-bb11-31e554e87cd8)

```text
Ook interessant
Mijn VerbouwLening
Mijn VerbouwLening Mijn VerbouwLening
Premies voor renovatie
Premies voor renovatiePremies voor renovatie
Huis verbouwen
Huis verbouwenHuis verbouwen
Privacyverklaring Mijn VerbouwPremie
Privacyverklaring Mijn VerbouwPremiePrivacyverklaring Mijn VerbouwPremie
Attesten voor de aannemer
Attesten voor de aannemerAttesten voor de aannemer
Sluit definitie
Zoekterm
Zoeken
ZOEKEN OP DE OFFICIËLE WEBSITE VAN VLAANDEREN
Er zijn geen resultaten gevonden voor uw zoekopdracht
Controleer de schrijfwijze van uw zoekopdracht
Probeer uw zoekopdracht anders te verwoorden
Sluiten
```

### mvp-guidance-heat-pump p-1fecca6130abf4b5716ed4c9 (context by lk-8d665199-220d-43fd-bb11-31e554e87cd8)

```text
doe-het-zelf (materialen zonder factuur voor plaatsing)
kosten voor het verwijderen van de bestaande installatie
montage van het afgiftesysteem
afgifte-elementen zoals vloerverwarming, radiatoren,..
```

### mvp-guidance-heat-pump p-c89aff7b2fd61f0b81d33df1 (cited by lk-8d665199-220d-43fd-bb11-31e554e87cd8)

```text
Wie de premie kan krijgen
Elke eigenaar (open definitie) en andere investeerder (open definitie) kan een premie aanvragen voor het plaatsen van een warmtepomp in een bestaande woning (open definitie) .
Bent u eigenaar-bewoner uit inkomenscategorie 1of 2, of bent u een investeerder in de woning? Dan kunt u de premie voor warmtepomp en warmtepompboiler aanvragen tot en met 31 december 2027. Voor de andere doelgroepen is er geen uiterste datum om de premie aan te vragen voorzien.
Bij een gemeenschappelijke warmtepomp die dient voor meerdere appartementen (open definitie) van een appartementsgebouw (open definitie) gaat de premie naar de investeerder voor het volledige appartementsgebouw. Is er een vereniging van mede-eigenaars (VME) opgericht? Dan krijgt die de premie.
Elke eigenaar en investeerder kon voor het plaatsen van een warmtepomp in een bestaand niet-woongebouwen (open definitie) tot en met 28 februari 2026 een premie aanvragen. Sinds 1 maart 2026 is het aanvragen van Mijn VerbouwPremie niet meer mogelijk voor niet-woongebouwen.
```

### mvp-guidance-heat-pump p-a368c615cde2faa6a35632cf (context by lk-8d665199-220d-43fd-bb11-31e554e87cd8)

```text
Gebouwen waarvoor u een premie kunt krijgen
Het gebouw moet aan een van deze voorwaarden voldoen:
Het gebouw was vóór 1 januari 2014 aangesloten op het elektriciteitsdistributienet.
De omgevingsvergunning voor stedenbouwkundige handelingen werd meer dan 5 jaar vóór de datum van de eindfactuur verleend. Het gebouw moet ook voldoen aan de geldende EPB-eisen en de EPB-aangifte moet op tijd zijn ingediend. Is de EPB-aangifte niet tijdig ingediend, dan mag de administratieve geldboete voor het niet naleven van de EPB-eisen niet meer dan 250 euro bedragen. Daarnaast moet:
het gebouw voldoen aan de EPB-eisen die erop van toepassing zijn;
de EPB-aangifte tijdig zijn ingediend. Is dat niet gebeurd, dan moet de administratieve geldboete voor het niet naleven van de EPB-eisen minder dan 250 euro bedragen.
Niet-woongebouwen komen voor aanvragen vanaf 1 maart 2026 niet meer in aanmerking voor Mijn VerbouwPremie.
```

### mvp-guidance-floor p-33e0bb33e65eb12bc75b0a95 (context by lk-8d665199-220d-43fd-bb11-31e554e87cd8)

```text
Wie de premie kan krijgen
U bent eigenaar-bewoner (open definitie) uit de inkomenscategorie 3 of 4 of een verhuurder aan een woonmaatschappij? Dan kunt u een premie krijgen voor het plaatsen van vloerisolatie op volle grond en kelderplafondisolatie en voor bepaalde renovatiewerken als u ook isoleert (zie rubriek ‘Welke werken’).
U bent eigenaar-bewoner (open definitie) uit de inkomenscategorie 3 of 4 of een investeerder (open definitie) in de woning/appartement? Dan kon u tot en met 28 februari 2026 een premie aanvragen voor vloerisolatie op volle grond en kelderplafondisolatie. Na deze datum is een premie voor u niet meer mogelijk.
Bij werken aan de gemeenschappelijke delen (open definitie) van het appartementsgebouw (open definitie) is er een basispremie voor vloerisolatie voor de investeerder van het volledige appartementsgebouw. Is er een vereniging van mede-eigenaars (VME) (open definitie) opgericht? dan krijgt die de premie. Bent u Eigenaar-bewoner uit inkomenscategorie 3 of 4 of verhuurder aan een woonmaatschappij? Dan kunt u een aanvullende Mijn VerbouwPremie aanvragen de renovatiewerken aan de vloer (zie rubriek ‘Welke werken’).
Niet-commerciële instellingen (open definitie) (zoals vzw’s) en coöperatieve vennootschappen konden tot en met 28 februari 2026 een premieaanvraag indienen voor buitenmuurisolatie van niet-woongebouwen. Sinds 1 maart 2026 komt een niet-woongebouw niet meer in aanmerking voor een premie.
```

### mvp-guidance-floor p-ea8a47e9bfa7b5c31b0f0cbc (cited by lk-8d665199-220d-43fd-bb11-31e554e87cd8)

```text
Gebouwen waarvoor u een premie kunt krijgen
De woning, appartement of gebouw moet:
in het Vlaams Gewest liggen;
voor 1 januari 2006 aangesloten zijn op het elektriciteitsdistributienet
of de eerste ingebruikname volgens de meest recente gegevens van de FOD Financiën dateert van voor 1 januari 2006.
Volledige nieuwbouw, al dan niet na sloop komt niet in aanmerking.
Vanaf 1 maart 2026 komt een niet-woongebouw niet meer in aanmerking.
```

### mvp-guidance-floor p-ee0484c0498aadce75e02a4a (context by lk-8d665199-220d-43fd-bb11-31e554e87cd8)

```text
Voorwaarden
Algemene voorwaarden
De werken waarvoor u de premie aanvraagt zijn volledig uitgevoerd en u heeft hiervan een eindfactuur.
Enkel werken uitgevoerd door een aannemer komen in aanmerking.
U kunt slechts om de 5 jaar (na aanvraagdatum (open definitie) van een eerdere goedgekeurde Mijn VerbouwPremie voor deze categorie) een premie krijgen voor de categorie vloer. Eerdere aanvragen bij Fluvius en de renovatiepremie bij Wonen-Vlaanderen tellen niet mee. Deze voorwaarde is woning- en persoonsgebonden (dus dezelfde eigenaar(s) en voor dezelfde woning):
Bij verandering van eigenaar kan de nieuwe eigenaar wel opnieuw een aanvraag doen, ook al zijn de 5 jaren nog niet verstreken.
U kunt wel voor een andere woning of gebouw een aanvraag doen binnen de 5 jaar.
Behoort u als eigenaar-bewoner tot de inkomenscategorie 3 of 4 of verhuurt u aan een woonmaatschappij? Dan kunt u een premie krijgen voor renovatiewerken aan de vloer, maar enkel als u ook een premie aanvraagt voor de plaatsing van nieuwe voldoende vloerisolatie (zie technische voorwaarden). De eindfactuur van geplaatste isolatie mag dus niet ouder zijn dan 2 jaar.
Alleen werken in direct (open definitie) of indirect verwarmd (open definitie) e ruimtes komen in aanmerking.
Technische voorwaarden isolatie
De vloer of het kelderplafond moeten geïsoleerd worden/zijn met een Rd-waarde (open definitie) van minstens 2 m²K/W. Als de totale vloer in verschillende delen (met verschillende materialen of verschillende diktes) werd geïsoleerd, moet de laagste Rd-waarde (open definitie) en het daarbij horende materiaal ingevuld worden met de totale vloeroppervlakte van alle geïsoleerde delen.
Voorwaarden voor facturen
U kunt de aanvraag pas indienen vanaf de datum van de eindfactuur. De eindfactuur voegt u altijd aan uw aanvraag toe. Heeft u voorschotten betaald, dan voegt u deze tussentijdse facturen ook toe.
De facturen van isolatie en renovatie mogen op de aanvraagdatum (open definitie) van de premie maximaal 2 jaar oud zijn (24 maanden). Is de eindfactuur voor isolatie ouder dan 2 jaar, dan worden ook de renovatiewerken niet aanvaard. Is enkel een tussentijdse factuur ouder dan 2 jaar, maar niet de eindfactuur, dan telt deze tussentijdse factuur niet mee voor de premieberekening.
Het totale factuurbedrag (van de uitgevoerde werken per categorie) moet minimaal 1000 euro (exclusief btw) zijn om in aanmerking te komen voor de premie.
Facturen zijn in het Nederlands, maar mogen ook in het Frans zijn.
Facturen mogen van een buitenlandse aannemer zijn als de Belgische btw op de factuur toegepast wordt.
```

### flemish-vlarel-2010 p-2c1c256e6620333a0ccd02fe (context by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
ART. 6. (vanaf 2026-12-11 tot 2026-12-31)
De erkenningen worden ingedeeld in de volgende categorieën :
1° deskundigen :
a) milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, vermeld in artikel 1.3.1.1, § 1, van titel II van het VLAREM, met betrekking tot een of meer van de domeinen, vermeld in bijlage 4, die bij dit besluit is gevoegd;
b) milieudeskundige in de discipline bodemcorrosie, vermeld in artikel 1.3.1.1, § 1, van titel II van het VLAREM;
c) milieudeskundige in de discipline geluid en trillingen, vermeld in artikel 1.3.1.1, § 2, van titel II van het VLAREM, met betrekking tot een van de deeldomeinen of voor beide :
1) geluid, voor :
a. het uitvoeren van akoestische onderzoeken, het opstellen en begeleiden van saneringsplannen volgens de bijlagen 4.5.2 en 4.5.3 van titel II van het VLAREM en het beproeven of controleren van apparaten en inrichtingen die lawaai kunnen veroorzaken, die bestemd zijn om het lawaai te meten of de hinder ervan te verhelpen;
b. optioneel, het beproeven of controleren van apparaten en inrichtingen die bestemd zijn om het lawaai te dempen of op te slorpen;
2) trillingen, voor het uitvoeren van trillingsmetingen, het opstellen en begeleiden van saneringsplannen en het beproeven of controleren van apparaten en inrichtingen die trillingen kunnen veroorzaken, die bestemd zijn om trillingen te meten of de hinder ervan te verhelpen;
d) MER-deskundige : deskundige voor het opstellen van milieueffectrapporten als vermeld in titel IV van het decreet Milieubeleid, met betrekking tot een of meer van de volgende disciplines en deeldomeinen :
1) mens : gezondheid, mobiliteit en ruimtelijke aspecten;
2) biodiversiteit;
3) bodem : pedologie en geologie;
4) water : geohydrologie, oppervlakte- en afvalwater, en mariene waters;
5) lucht : geur en luchtverontreiniging;
6) ...
7) geluid en trillingen : geluid en trillingen;
8) klimaat;
9) landschap, bouwkundig erfgoed en archeologie : landschap, bouwkundig erfgoed en archeologie;
```

### flemish-vlarel-2010 p-9b5e68cee2f72f0f9e49c5c4 (cited by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
e) VR-deskundige : deskundige voor het opstellen van omgevings- en ruimtelijke veiligheidsrapporten als vermeld in titel IV van het decreet Milieubeleid;
f) airco-energiedeskundige: deskundige voor het uitvoeren van keuringen aan airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW als vermeld in artikel 5.16.3.3, § 3, eerste lid, 4°, van titel II van het VLAREM;
g) MER-coördinator: deskundige die het opstellen van milieueffectrapporten als vermeld in titel IV van het decreet Milieubeleid coördineert;
h) deskundige overstromingsattest: deskundige voor het opstellen van een overstromingsattest als vermeld in artikel 8/2 van het besluit van de Vlaamse Regering van 20 juli 2006 tot vaststelling van nadere regels voor de toepassing van de watertoets, tot aanwijzing van de adviesinstanties en tot vaststelling van nadere regels voor de adviesprocedure bij de watertoets, vermeld in artikel 1.3.1.1 van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018;
2° technici :
a) technicus vloeibare brandstof als vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
b) technicus gasvormige brandstof als vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
c) ...;
d) stookolietechnicus : de erkende technicus als vermeld in artikel 6.5.6.3 van titel II van het VLAREM;
e) koeltechnicus van categorie I, II, III of IV als vermeld in artikel 4.4.8.4, artikel 5.2.2.5.2, § 9, artikel 5.16.3.3, § 1bis, artikel 6.8.1.1 of artikel 6.8.6.1 van titel II van het VLAREM;
f) technicus voor brandbeveiligingsapparatuur als vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;
g) technicus voor elektrische schakelinrichtingen als vermeld in artikel 4.4.8.2 of artikel 6.8.3.1 van titel II van het VLAREM;
h) technicus voor apparatuur die oplosmiddelen bevat als vermeld in artikel 4.4.8.3 of artikel 6.8.4.1 van titel II van het VLAREM;
i) technicus voor klimaatregelingsapparatuur in bepaalde motorvoertuigen als vermeld in artikel 5.15.0.8, of artikel 6.8.5.1 van titel II van het VLAREM of artikel 5.2.4.4 van het VLAREMA;
3° milieucoördinatoren en milieuverificateurs, belast met de validatie van de decretale milieuaudit :
a) milieucoördinatoren als vermeld in artikel 4.1.9.1.2, § 2, 2°, d), van titel II van het VLAREM;
b) milieuverificateurs, belast met de validatie van de decretaal verplichte milieuaudit als vermeld in artikel 4.1.9.2.5, § 3, van titel II van het VLAREM;
4° opleidingscentra :
a) voor het verstrekken van de aanvullende vorming voor milieucoördinatoren, vermeld in artikel 4.1.9.1.2, § 3, van titel II van het VLAREM;
b) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake vloeibare brandstof, vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
```

### flemish-vlarel-2010 p-6c68374504d9888f251e54f2 (context by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
c) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake gasvormige brandstof, vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
d) ...;
e) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake de controle en het onderhoud van stookolietanks, vermeld in artikel 6.5.6.4 van titel II van het VLAREM;
f) voor het uitreiken van het certificaat van bekwaamheid en bijscholing voor de keuring van airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW, vermeld in artikel 5.16.3.3, § 3, eerste lid, 4°, van titel II van het VLAREM;
g) voor het verstrekken van de aanvullende vorming voor bodemsaneringsdeskundigen, vermeld in artikel 8 van het Bodemdecreet;
h) voor het uitreiken van het certificaat van bekwaamheid in de koeltechniek van categorie I, II, III of IV en van het actualisatie-examen, vermeld in artikel 5.2.2.5.2, § 9, artikel 5.16.3.3, § 1bis, of artikel 6.8.1.1 van titel II van het VLAREM;
i) voor het uitreiken van het certificaat van bekwaamheid voor brandbeveiligingsapparatuur, vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;
j) voor het uitreiken van het certificaat van bekwaamheid voor elektrische schakelinrichtingen, vermeld in artikel 4.4.8.2 of artikel 6.8.3.1 van titel II van het VLAREM;
k) voor het uitreiken van het certificaat van bekwaamheid voor apparatuur die oplosmiddelen bevat, vermeld in artikel 4.4.8.3 of artikel 6.8.4.1 van titel II van het VLAREM;
l) voor het uitreiken van het certificaat van bekwaamheid voor klimaatregelingsapparatuur in bepaalde motorvoertuigen, vermeld in artikel 5.15.0.8, of artikel 6.8.5.1 van titel II van het VLAREM of artikel 5.2.4.4 van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen;
5° laboratoria :
a) laboratorium in de discipline water voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses op afvalwater, oppervlaktewater, grondwater en drinkwater in het kader van de wet van 26 maart 1971 op de bescherming van de oppervlaktewateren tegen verontreiniging, het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer en het decreet van 24 mei 2002 betreffende water bestemd voor menselijke aanwending, en de uitvoeringsbesluiten ervan, en titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 1°, die bij dit besluit is gevoegd.
Een laboratorium in de discipline water kan erkend worden voor een of meer van de volgende deeldomeinen :
1) afvalwater;
2) oppervlaktewater;
3) grondwater;
4) drinkwater;
De minister kan de deeldomeinen voor een pakket vastleggen;
b) laboratorium in de discipline lucht voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses in het kader van titel V, hoofdstuk 6 en titel IX van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, en de uitvoeringsbesluiten ervan, en titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 2°, die bij dit besluit is gevoegd;
c) laboratorium in de discipline bodem, deeldomein bodembescherming, voor het nemen van monsters en het uitvoeren van metingen en analyses in het kader van de bodembescherming, vermeld in artikel 54 en artikel 57, §2 van het besluit van de Vlaamse Regering 21 april 2023 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van het gemeenschappelijk landbouwbeleid voor het pakket, vermeld in bijlage 3, 3°, die bij dit besluit is gevoegd;
```

### flemish-vlarel-2010 p-e037c76115c398a01b18c8e1 (context by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
ART. 15. (vanaf 2022-11-26)
De hierna vermelde bijzondere erkenningsvoorwaarden gelden voor een technicus gasvormige brandstof als vermeld in artikel 6, 2°, b) :
1° een natuurlijke persoon zijn;
2° in het bezit zijn van een certificaat van bekwaamheid inzake gasvormige brandstof, dat uitgereikt is door een erkend opleidingscentrum als vermeld in artikel 6, 4°, c), nadat de persoon de opleiding gevolgd heeft en geslaagd is voor het examen, vermeld in artikel 43/1, § 1. Als het certificaat van bekwaamheid ouder is dan vijf jaar na de datum van het slagen voor het examen, moet hij een bewijs voorleggen dat hij een bijscholing gevolgd heeft en geslaagd is voor het bijhorende examen, vermeld in artikel 40, eerste lid, 3°, in een erkend opleidingscentrum als vermeld in artikel 6, 4°, c);
3° ...
```

### flemish-vlarel-2010 p-21e809de639142ac5015ab75 (cited by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
ART. 17. (vanaf 2022-11-26)
De hierna vermelde bijzondere erkenningsvoorwaarden gelden voor een stookolietechnicus als vermeld in artikel 6, 2°, d) :
1° een natuurlijke persoon zijn;
2° in het bezit zijn van een certificaat van bekwaamheid inzake de controle en het onderhoud van stookolietanks, dat uitgereikt is door een erkend opleidingscentrum als vermeld in artikel 6, 4°, e), nadat de persoon de opleiding gevolgd heeft en geslaagd is voor het bijhorende examen, vermeld in artikel 43/3, § 1. Als het certificaat van bekwaamheid ouder is dan vijf jaar na de datum van het slagen voor het examen, moet hij een bewijs voorleggen dat hij een bijscholing gevolgd heeft en geslaagd is voor het bijhorende examen, vermeld in artikel 40, eerste lid, 3°, in een erkend opleidingscentrum als vermeld in artikel 6, 4°, e) ;
3° ...
```

### flemish-vlarel-2010 p-9d664c85229c7e0f3cec31bc (context by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
ART 17/1. (vanaf 2022-11-26)
De hierna vermelde bijzondere erkenningsvoorwaarden gelden voor een koeltechnicus als vermeld in artikel 6, 2°, e) :
1° een natuurlijke persoon zijn;
2° in het bezit zijn van een certificaat van bekwaamheid in de koeltechniek van categorie I, II, III of IV, dat uitgereikt is door een erkend opleidingscentrum als vermeld in artikel 6, 4°, h), nadat de persoon geslaagd is voor het examen, vermeld in artikel 43/6, § 1. Als het certificaat van bekwaamheid ouder is dan vijf jaar na de datum van het slagen voor het examen, legt de koeltechnicus een bewijs voor dat hij geslaagd is voor het actualisatie-examen in een erkend opleidingscentrum als vermeld in artikel 6, 4°, h), of voor een gelijkwaardig examen als vermeld in artikel 40/1, 4°;
3° ...
```

### flemish-vlarel-2010 p-45e8a7f3f8ff9be486288012 (context by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
§ 1. Personen die houder zijn van een titel die krachtens artikel 31 gelijkwaardig is bevonden aan een erkenning als vermeld in artikel 6, zijn voor die laatste erkenning van rechtswege erkend.
De erkenning gaat in op de datum waarop het gebruik van de erkenning wordt gemeld aan de bevoegde afdeling, de identificatiegegevens, vermeld in bijlage 19, die bij dit besluit is gevoegd, worden bezorgd aan de bevoegde afdeling.
```

### flemish-vlarel-2010 p-dc930ebbf9c2aa058e2e4f90 (cited by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
§ 2. De volgende personen zijn van rechtswege erkend als :
1° technicus vloeibare brandstof als vermeld in artikel 6, 2°, a) : de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 14;
2° technicus gasvormige brandstof als vermeld in artikel 6, 2°, b) : de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 15;
3°...;
4° stookolietechnicus als vermeld in artikel 6, 2°, d) : de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 17;
5° milieuverificateurs, belast met de validatie van de decretaal verplichte milieuaudit, vermeld in artikel 6, 3°, b) : de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 19.
6° airco-energiedeskundige als vermeld in artikel 6, 1°, f) : de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 13/1.
7° koeltechnicus als vermeld in artikel 6, 2°, e) :
a) de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 17/1;
b) de personen die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 4 van verordening nr. 2015/2067 een geldig certificaat hebben behaald;
8° technicus voor brandbeveiligingsapparatuur als vermeld in artikel 6, 2°, f) :
a) de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 17/2;
b) de personen die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 5 van verordening nr. 304/2008 een geldig certificaat hebben behaald;
9° technicus voor elektrische schakelinrichtingen als vermeld in artikel 6, 2°, g) :
a) de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 17/3;
b) de personen die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 3 van verordening nr. 2015/2066 een geldig certificaat hebben behaald;
10° technicus voor apparatuur die oplosmiddelen bevat als vermeld in artikel 6, 2°, h) :
a) de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 17/4;
b) de personen die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 3 van verordening nr. 306/2008 een geldig certificaat hebben behaald;
11° technicus voor klimaatregelingsapparatuur in bepaalde motorvoertuigen als vermeld in artikel 6, 2°, i) :
```

### flemish-vlarel-2010 p-526068b0af03f07f67f4407e (cited by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
a) de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 17/5;
b) de personen die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 3 van verordening nr. 307/2008 een geldig certificaat hebben behaald;
12° koeltechnisch bedrijf als vermeld in artikel 6, 7°, b) :
a) de bedrijven die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 25/4;
b) de bedrijven die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 6 van verordening nr. 2015/2067 een geldig certificaat hebben behaald;
13° bedrijf voor brandbeveiligingsapparatuur als vermeld in artikel 6, 7°, c) : de bedrijven die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 8 van verordening nr. 304/2008 een geldig certificaat hebben behaald;
14° keuringsinstelling als vermeld in artikel 6, 8° : de instellingen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 25/6;
15° milieucoördinator als vermeld in artikel 6, 3°, a), van dit besluit: de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 18 van dit besluit.
De erkenning, vermeld in het eerste lid, gaat in op de datum waarop het gebruik van de erkenning wordt gemeld aan dde bevoegde afdeling en de identificatiegegevens, vermeld in bijlage 19, die bij dit besluit is gevoegd, worden bezorgd aan de bevoegde afdeling. De persoon of het bedrijf, vermeld in het eerste lid, 7°, b), 8°, b), 9°, b), 10°, b), 11°, b), 12°, b), en 13°, beschikt over een vertaling van zijn certificaat naar het Nederlands, Frans, Duits of Engels als het certificaat in een andere taal dan in een van die talen werd afgegeven, en legt zijn certificaat en, in voorkomend geval, de vertaling ervan voor aan de bevoegde afdeling, bij de melding van het gebruik van de erkenning.
De erkenning, vermeld in het eerste lid, 14°, gaat in op de datum waarop het gebruik van de erkenning wordt gemeld aan de bevoegde afdeling, de identificatiegegevens, vermeld in bijlage 19, die bij dit besluit is gevoegd, worden bezorgd aan de afdeling, bevoegd voor milieuvergunningen, en de identificatiegegevens, vermeld in bijlage 19, die bij dit besluit is gevoegd, worden bezorgd aan de bevoegde afdeling. De persoon, vermeld in het eerste lid, 15°, legt zijn getuigschrift van aanvullende vorming voor milieucoördinatoren van het eerste, het tweede of overgangsniveau voor aan de bevoegde afdeling, bij melding van het gebruik van de erkenning.
```

### flemish-vlarel-2010 p-12ac68192c4242feb91982df (context by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
20° compendium : bundel met methoden voor het nemen van monsters en het uitvoeren van metingen en analyses, die Europese (EN), internationale (ISO) of andere genormeerde methoden of methoden die door het referentielaboratorium van het Vlaamse Gewest werden gevalideerd in opdracht van de Vlaamse overheid, omvatten, in voorkomend geval met inbegrip van de validatie- en kwaliteitseisen voor die methoden;
21° code van goede praktijk : door de bevoegde afdeling aanvaarde en voor het publiek toegankelijke geschreven regels met betrekking tot de activiteiten en maatregelen, vermeld in dit besluit;
22° deeldomein afvalwater : water waarbij de te meten parameters concentratieniveaus bestrijken die representatief zijn met betrekking tot de emissiegrenswaarden voor afvalwater, vermeld in titel II van het VLAREM. Die concentratieniveaus kunnen door de minister vastgelegd worden;
23° deeldomein oppervlaktewater : water waarbij de te meten parameters concentratieniveaus bestrijken die representatief zijn met betrekking tot de milieukwaliteitsnormen voor oppervlaktewater, vermeld in titel II van het VLAREM. Die concentratieniveaus kunnen door de minister vastgelegd worden;
24° deeldomein grondwater : water waarbij de te meten parameters concentratieniveaus bestrijken die representatief zijn met betrekking tot de milieukwaliteitsnormen voor grondwater, vermeld in titel II van het VLAREM. Die concentratieniveaus kunnen door de minister vastgelegd worden;
25° deeldomein drinkwater : water waarbij de te meten parameters concentratieniveaus bestrijken die representatief zijn met betrekking tot het besluit van de Vlaamse Regering van 13 december 2002 houdende reglementering inzake de kwaliteit en levering van water, bestemd voor menselijke consumptie. Die concentratieniveaus kunnen door de minister vastgelegd worden.
26° Materialendecreet : het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen;
27° Bodemdecreet : het decreet van 27 oktober 2006 betreffende de bodemsanering en de bodembescherming;
28° VLAREBO : het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming;
29° OVAM : Openbare Vlaamse Afvalstoffenmaatschappij;
30° de afdeling, bevoegd voor afval- en materialenbeheer : de afdeling Afval- en Materialenbeheer van de OVAM;
31° afdeling, bevoegd voor bodembeheer : de afdeling Bodembeheer van de OVAM;
32° Mestbank : de afdeling Mestbank van de Vlaamse Landmaatschappij;
33° Mestdecreet : het Mestdecreet van 22 december 2006;
34° gps-datalogger : systeem dat plaats en tijdstip van een monsterneming ondubbelzinnig registreert op basis van global positioning;
35° het compendium bemonsterings- en analysemethodes in het kader van het Mestdecreet : het methodenboek met bemonsterings- en analysemethodes voor meststoffen, bodem en diervoeders in het kader van het Mestdecreet, vermeld in artikel 61, § 8, eerste lid, van het Mestdecreet;
36° het referentielaboratorium van het Vlaamse Gewest : de Vlaamse Instelling voor Technologisch Onderzoek;
37° VMM : Vlaamse Milieumaatschappij;
38° ...;
39° ...;
```

### flemish-vlarel-2010 p-f74e9e4c95cd430f64135d4a (cited by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
40° ...;
41° ...
42° agentschap Onroerend Erfgoed : het agentschap Onroerend Erfgoed van het beleidsdomein Omgeving;
43° bevoegde afdeling :
a) voor de erkenning, vermeld in artikel 6, 1°, a) tot en met e), en g), 2°, d), 3°, 4°, a) en e), en 5°, a) en b): de afdeling van het departement, bevoegd voor erkenningen;
b) voor de erkenning, vermeld in artikel 6, 1°, f), 2°, a) tot en met b) en e) tot en met i), 4°, b) tot en met d), f), en h) tot en met l), 7°, b) en c), en 8° : het Vlaams Energie- en Klimaatagentschap;
c) voor de erkenning, vermeld in artikel 6, 5°, c) en d): de Mestbank;
d) voor de erkenning, vermeld in artikel 6, 5°, e) : de afdeling, bevoegd voor afval- en materialenbeheer;
e) voor de erkenning, vermeld in artikel 6, 4°, g), 5°, f), en 6° : de afdeling, bevoegd voor bodembeheer;
f) voor de erkenning, vermeld in artikel 6, 7°, a) : de entiteit binnen de VMM die bevoegd is voor de erkenning van boorbedrijven;
g) voor de registratie als monsternemer in het kader van het besluit van de Vlaamse Regering van 21 april 2023 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van het gemeenschappelijk landbouwbeleid of de registratie als monsternemer in het kader van het Mestdecreet en de uitvoeringsbesluiten ervan: de Mestbank;
h) ...;
i) voor de erkenning, vermeld in artikel 6, 1°, h): de entiteit binnen de VMM die bevoegd is voor de erkenning van deskundigen overstromingsattest;
44° ...
45° titel III van het VLAREM : het besluit van de Vlaamse Regering van 16 mei 2014 houdende bijkomende algemene en sectorale milieuvoorwaarden voor GPBV-installaties;
46° verordening nr. 1005/2009 : verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen;
47° verordening nr. 517/2014 : verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van verordening (EG) nr. 842/2006;
48° verordening nr. 2015/2066 : uitvoeringsverordening (EU) 2015/2066 van de Commissie van 17 november 2015 tot vaststelling, ingevolge Verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad, van minimumeisen en de voorwaarden voor wederzijdse erkenning voor de certificering van natuurlijke personen die gefluoreerde broeikasgassen bevattende elektrische schakelinrichtingen installeren, servicen, onderhouden, repareren of buiten dienst stellen of gefluoreerde broeikasgassen terugwinnen uit stationaire elektrische schakelinrichtingen;
49° verordening nr. 2015/2067 : uitvoeringsverordening (EU) 2015/2067 van de Commissie van 17 november 2015 tot vaststelling, ingevolge Verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad, van minimumeisen en de voorwaarden voor wederzijdse erkenning voor de certificering van natuurlijke personen betreffende stationaire koel-, klimaatregelings- en warmtepompapparatuur en koeleenheden op koelwagens en koelaanhangwagens die gefluoreerde broeikasgassen bevatten, en voor de certificering van bedrijven betreffende stationaire koel-, klimaatregelings- en warmtepompapparatuur die gefluoreerde broeikasgassen bevat;
50° verordening nr. 304/2008 : verordening (EG) nr. 304/2008 van de Commissie van 2 april 2008 tot vaststelling, ingevolge Verordening (EG) nr. 842/2006 van het Europees Parlement en de Raad, van minimumeisen en de voorwaarden voor wederzijdse erkenning van de certificering van bedrijven en personeel op het gebied van stationaire brandbeveiligingssystemen en brandblusapparaten die bepaalde gefluoreerde broeikasgassen bevatten;
```

### flemish-vlarel-2010 p-7fc6019a34d12a819c34a36c (context by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
51° verordening nr. 306/2008 : verordening (EG) nr. 306/2008 van de Commissie van 2 april 2008 tot vaststelling, ingevolge Verordening (EG) nr. 842/2006 van het Europees Parlement en de Raad, van minimumeisen en de voorwaarden voor wederzijdse erkenning van de certificering van personeel voor de terugwinning van bepaalde oplosmiddelen op basis van gefluoreerde broeikasgassen uit apparatuur;
52° verordening nr. 307/2008 : verordening (EG) nr. 307/2008 van de Commissie van 2 april 2008 tot vaststelling, ingevolge Verordening (EG) nr. 842/2006 van het Europees Parlement en de Raad, van minimumeisen voor opleidingsprogramma's en de voorwaarden voor wederzijdse erkenning van opleidingsgetuigschriften voor personeel op het gebied van bepaalde gefluoreerde broeikasgassen bevattende klimaatregelingssystemen in bepaalde motorvoertuigen;
53° gefluoreerde broeikasgassen : fluorkoolwaterstoffen, perfluorkoolstoffen, zwavelhexafluoride en andere broeikasgassen die fluor bevatten als vermeld in bijlage I van verordening nr. 517/2014, afzonderlijk of in een mengsel;
54° ozonlaagafbrekende stoffen : de stoffen die zijn opgenomen in bijlage I van verordening nr. 1005/2009, met inbegrip van de isomeren ervan, afzonderlijk of in een mengsel, ongeacht of het nieuw geproduceerde, teruggewonnen, gerecycleerde of geregenereerde stoffen betreft;
55° koelinstallatie : het geheel van de onderdelen en apparaten die nodig zijn voor de werking van een koelsysteem. Het gaat hier ook om luchtconditioneringsinstallaties en warmtepompen die een koelsysteem bevatten;
56° ton CO2-equivalent : een hoeveelheid broeikasgassen, uitgedrukt als het product van het gewicht van de broeikasgassen in metrische ton en het aardopwarmingsvermogen ervan;
57° aardopwarmingsvermogen : het klimaatopwarmingsvermogen van een broeikasgas in verhouding tot dat van CO2, berekend in termen van het opwarmingsvermogen in een periode van honderd jaar van één kilogram van een broeikasgas in verhouding tot één kilogram CO2, als opgenomen in bijlage I, II en IV van verordening nr. 517/2014 of, voor mengsels, berekend volgens de methode, vermeld in bijlage IV van verordening nr. 517/2014;
58° brandbeveiligingsapparatuur : de apparatuur en de systemen die worden gebruikt bij brandbeveiligings- en brandblustoepassingen. Brandblussers maken hier ook deel van uit;
59° instantie die het sectorale opleidingsbeleid ondersteunt : een instantie die het sectorale opleidingsbeleid ondersteunt zoals bepaald in de collectieve arbeidsovereenkomsten van de sectoren voor het Garagebedrijf (P.C. 112), het Koetswerk (P.s.C. 149.02), de Metaalhandel (P.s.C. 149.04) en de Terugwinning van metalen (P.s.C. 142.01);
60° klimaatregelingsapparatuur in bepaalde motorvoertuigen : de apparatuur die hoofdzakelijk bedoeld is om de luchttemperatuur en de vochtigheid in de passagiersruimte van een voertuig te regelen;
61° elektrische schakelinrichtingen : schakeltoestellen en combinaties daarvan met de bijbehorende controle-, meet-, beschermings- en reguleringsapparatuur, en samenstellingen van dergelijke toestellen en apparatuur met de bijbehorende koppelingen, accessoires, behuizingen en ondersteunende structuren, die bedoeld zijn voor gebruik in verband met het opwekken, het overbrengen, de distributie en de omzetting van elektrische energie;
62° installatie : het samenvoegen van twee of meer delen van apparatuur of circuits die gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevatten of daartoe ontworpen zijn, om een systeem te monteren op de plaats waar het zal worden geëxploiteerd, dat met zich meebrengt dat gastransporterende geleiders van een systeem worden samengevoegd om een circuit te voltooien, ongeacht of het systeem na montage moet worden gevuld of niet;
63° onderhoud : alle activiteiten, met uitsluiting van terugwinning en controles op lekken als vermeld in artikel 4 van verordening nr. 517/2014 en artikel 23 van verordening nr. 1005/2009 die met zich brengen dat de circuits die gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevatten of daartoe ontworpen zijn, worden geopend, namelijk het toevoegen aan het systeem van gefluoreerde broeikasgassen, het verwijderen van een of meer onderdelen van het circuit of de apparatuur, het opnieuw monteren van twee of meer onderdelen van het circuit of de apparatuur, alsook het repareren van lekkages;
64° reparatie : het herstel van beschadigde of lekkende producten of apparatuur die gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevatten of nodig hebben voor de werking ervan, en waarvan een onderdeel zulke gassen bevat dan wel daartoe ontworpen is;
65° buitendienststelling : het definitieve stilleggen en buiten werking of gebruik stellen van een product of deel van de apparatuur dat gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevat;
66° terugwinning : het verzamelen en opslaan van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen uit producten, waaronder houders, en apparatuur gedurende het onderhoud, dan wel voorafgaand aan de verwijdering van de producten of de apparatuur;
67° koelwagen: een motorvoertuig met een gewicht van meer dan 3,5 ton dat primair bestemd en gebouwd is om goederen te vervoeren en dat met een koeleenheid is uitgerust;
68° koelaanhangwagen: een voertuig dat bestemd en gebouwd is om door een vrachtwagen of een trekker te worden gesleept, primair om goederen te vervoeren en dat met een koeleenheid is uitgerust;
69° VLAREMA: het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen.
```

### flemish-vlarel-2010 p-91228dfe74eae1f76ecdf5db (context by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
§ 2. de bevoegde afdeling kan de keuringen, vermeld in artikel 39/1, eerste lid, 2°, of de keuringsverslagen, vermeld in artikel 39/1, eerste lid, 3°, op ieder moment onderwerpen aan een controle door een keuringsinstelling die aangewezen is door de bevoegde afdeling.
Een willekeurige selectie van ten minste een statistisch relevant percentage van alle keuringsverslagen die jaarlijks worden verstrekt, wordt aan een controle onderworpen.
```

### flemish-vlarel-2010 p-1c57a4c977ef2c4e79620047 (cited by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
§3. de bevoegde afdeling kan een stookolietank die door een erkende stookolietechnicus gecontroleerd, onderhouden of buiten gebruik gesteld is als vermeld in afdeling 5.17.2, 5.17.3, 6.5.4 en 6.5.5 van titel II van het VLAREM, op ieder moment onderwerpen aan een controle door een keuringsinstelling die aangewezen is door de bevoegde afdeling.
```

### flemish-vlarel-2010 p-51b97d46d0a78c39a0e3e32e (context by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
§ 4. de bevoegde afdeling kan een koelinstallatie, een warmtepomp of een koeleenheid op koelwagens en koelaanhangwagens die door een erkende koeltechnicus of een erkend koeltechnisch bedrijf geïnstalleerd, onderhouden, gerepareerd of buiten dienst gesteld werd, die door een erkende koeltechnicus gecontroleerd werd op lekkage of waaruit gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen werden teruggewonnen door een erkende koeltechnicus als vermeld in artikel 4.4.8.4, artikel 5.2.2.5.2, § 9, artikel 5.16.3.3, § 1bis, artikel 6.8.1.1 of artikel 6.8.6.1 van titel II van het VLAREM, op ieder moment onderwerpen aan een controle door een keuringsinstelling die aangewezen is door de bevoegde afdeling. Bovendien kan de bevoegde afdeling het gebruik van de erkenning als koeltechnicus of als koeltechnisch bedrijf onderwerpen aan een controle door een keuringsinstelling die aangewezen is door de bevoegde afdeling.
```

### flemish-vlarel-2010 p-d62194cccf309d6badd7ce17 (context by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
ART. 6. (vanaf 2027-01-01)
De erkenningen worden ingedeeld in de volgende categorieën :
1° deskundigen :
a) milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, vermeld in artikel 1.3.1.1, § 1, van titel II van het VLAREM, met betrekking tot een of meer van de domeinen, vermeld in bijlage 4, die bij dit besluit is gevoegd;
b) milieudeskundige in de discipline bodemcorrosie, vermeld in artikel 1.3.1.1, § 1, van titel II van het VLAREM;
c) milieudeskundige in de discipline geluid en trillingen, vermeld in artikel 1.3.1.1, § 2, van titel II van het VLAREM, met betrekking tot een van de deeldomeinen of voor beide :
1) geluid, voor :
a. het uitvoeren van akoestische onderzoeken, het opstellen en begeleiden van saneringsplannen volgens de bijlagen 4.5.2 en 4.5.3 van titel II van het VLAREM en het beproeven of controleren van apparaten en inrichtingen die lawaai kunnen veroorzaken, die bestemd zijn om het lawaai te meten of de hinder ervan te verhelpen;
b. optioneel, het beproeven of controleren van apparaten en inrichtingen die bestemd zijn om het lawaai te dempen of op te slorpen;
2) trillingen, voor het uitvoeren van trillingsmetingen, het opstellen en begeleiden van saneringsplannen en het beproeven of controleren van apparaten en inrichtingen die trillingen kunnen veroorzaken, die bestemd zijn om trillingen te meten of de hinder ervan te verhelpen;
d) MER-deskundige : deskundige voor het opstellen van milieueffectrapporten als vermeld in titel IV van het decreet Milieubeleid, met betrekking tot een of meer van de volgende disciplines en deeldomeinen :
1) mens : gezondheid, mobiliteit en ruimtelijke aspecten;
2) biodiversiteit;
3) bodem : pedologie en geologie;
4) water : geohydrologie, oppervlakte- en afvalwater, en mariene waters;
5) lucht : geur en luchtverontreiniging;
6) ...
7) geluid en trillingen : geluid en trillingen;
8) klimaat;
9) landschap, bouwkundig erfgoed en archeologie : landschap, bouwkundig erfgoed en archeologie;
```

### flemish-vlarel-2010 p-90dca65d0595dbe20a64e255 (cited by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
e) VR-deskundige : deskundige voor het opstellen van omgevings- en ruimtelijke veiligheidsrapporten als vermeld in titel IV van het decreet Milieubeleid;
f) airco-energiedeskundige: deskundige voor het uitvoeren van keuringen aan airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW als vermeld in artikel 5.16.3.3, § 3, eerste lid, 4°, van titel II van het VLAREM;
g) MER-coördinator: deskundige die het opstellen van milieueffectrapporten als vermeld in titel IV van het decreet Milieubeleid coördineert;
h) deskundige overstromingsattest: deskundige voor het opstellen van een overstromingsattest als vermeld in artikel 8/2 van het besluit van de Vlaamse Regering van 20 juli 2006 tot vaststelling van nadere regels voor de toepassing van de watertoets, tot aanwijzing van de adviesinstanties en tot vaststelling van nadere regels voor de adviesprocedure bij de watertoets, vermeld in artikel 1.3.1.1 van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018;
2° technici :
a) technicus vloeibare brandstof als vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
b) technicus gasvormige brandstof als vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
c) ...;
d) stookolietechnicus : de erkende technicus als vermeld in artikel 6.5.6.3 van titel II van het VLAREM;
e) koeltechnicus van categorie I, II, III of IV als vermeld in artikel 4.4.8.4, artikel 5.2.2.5.2, § 9, artikel 5.16.3.3, § 1bis, artikel 6.8.1.1 of artikel 6.8.6.1 van titel II van het VLAREM;
f) technicus voor brandbeveiligingsapparatuur als vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;
g) technicus voor elektrische schakelinrichtingen als vermeld in artikel 4.4.8.2 of artikel 6.8.3.1 van titel II van het VLAREM;
h) technicus voor apparatuur die oplosmiddelen bevat als vermeld in artikel 4.4.8.3 of artikel 6.8.4.1 van titel II van het VLAREM;
i) technicus voor klimaatregelingsapparatuur in bepaalde motorvoertuigen als vermeld in artikel 5.15.0.8, of artikel 6.8.5.1 van titel II van het VLAREM of artikel 5.2.4.4 van het VLAREMA;
3°...;
4° opleidingscentra :
a) voor het verstrekken van de aanvullende vorming voor milieucoördinatoren, vermeld in artikel 4.1.9.2.2, §2 en 3, van titel II van het VLAREM;
b) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake vloeibare brandstof, vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
c) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake gasvormige brandstof, vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
d) ...;
```

### flemish-vlarel-2010 p-8cf2fac7aba6445c6e654217 (context by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
e) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake de controle en het onderhoud van stookolietanks, vermeld in artikel 6.5.6.4 van titel II van het VLAREM;
f) voor het uitreiken van het certificaat van bekwaamheid en bijscholing voor de keuring van airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW, vermeld in artikel 5.16.3.3, § 3, eerste lid, 4°, van titel II van het VLAREM;
g) voor het verstrekken van de aanvullende vorming voor bodemsaneringsdeskundigen, vermeld in artikel 8 van het Bodemdecreet;
h) voor het uitreiken van het certificaat van bekwaamheid in de koeltechniek van categorie I, II, III of IV en van het actualisatie-examen, vermeld in artikel 5.2.2.5.2, § 9, artikel 5.16.3.3, § 1bis, of artikel 6.8.1.1 van titel II van het VLAREM;
i) voor het uitreiken van het certificaat van bekwaamheid voor brandbeveiligingsapparatuur, vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;
j) voor het uitreiken van het certificaat van bekwaamheid voor elektrische schakelinrichtingen, vermeld in artikel 4.4.8.2 of artikel 6.8.3.1 van titel II van het VLAREM;
k) voor het uitreiken van het certificaat van bekwaamheid voor apparatuur die oplosmiddelen bevat, vermeld in artikel 4.4.8.3 of artikel 6.8.4.1 van titel II van het VLAREM;
l) voor het uitreiken van het certificaat van bekwaamheid voor klimaatregelingsapparatuur in bepaalde motorvoertuigen, vermeld in artikel 5.15.0.8, of artikel 6.8.5.1 van titel II van het VLAREM of artikel 5.2.4.4 van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen;
5° laboratoria :
a) laboratorium in de discipline water voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses op afvalwater, oppervlaktewater, grondwater en drinkwater in het kader van de wet van 26 maart 1971 op de bescherming van de oppervlaktewateren tegen verontreiniging, het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer en het decreet van 24 mei 2002 betreffende water bestemd voor menselijke aanwending, en de uitvoeringsbesluiten ervan, en titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 1°, die bij dit besluit is gevoegd.
Een laboratorium in de discipline water kan erkend worden voor een of meer van de volgende deeldomeinen :
1) afvalwater;
2) oppervlaktewater;
3) grondwater;
4) drinkwater;
De minister kan de deeldomeinen voor een pakket vastleggen;
b) laboratorium in de discipline lucht voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses in het kader van titel V, hoofdstuk 6 en titel IX van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, en de uitvoeringsbesluiten ervan, en titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 2°, die bij dit besluit is gevoegd;
c) laboratorium in de discipline bodem, deeldomein bodembescherming, voor het nemen van monsters en het uitvoeren van metingen en analyses in het kader van de bodembescherming, vermeld in artikel 54 en artikel 57, §2 van het besluit van de Vlaamse Regering 21 april 2023 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van het gemeenschappelijk landbouwbeleid voor het pakket, vermeld in bijlage 3, 3°, die bij dit besluit is gevoegd;
d) laboratorium in de discipline bodem, deeldomein bemesting, de discipline mest en de discipline diervoeder, voor het nemen van monsters en het uitvoeren van analyses op bodem, meststoffen en diervoeders in het kader van het Mestdecreet en de uitvoeringsbesluiten ervan, voor een of meer van de pakketten, vermeld in bijlage 3, 4°, die bij dit besluit is gevoegd;
e) laboratorium in de discipline afvalstoffen en andere materialen voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses ter uitvoering van titel II en III van het VLAREM en het Materialendecreet en de uitvoeringsbesluiten ervan, voor een of meer van de pakketten, vermeld in bijlage 3, 5°, die bij dit besluit is gevoegd;
```

### flemish-vlarel-2010 p-5a6c960a6f4e6edeb1109b85 (context by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
§ 1. Personen die houder zijn van een titel die krachtens artikel 31 gelijkwaardig is bevonden aan een erkenning als vermeld in artikel 6, zijn voor die laatste erkenning van rechtswege erkend.
De erkenning gaat in op de datum waarop het gebruik van de erkenning wordt gemeld aan de bevoegde afdeling, de identificatiegegevens, vermeld in bijlage 19, die bij dit besluit is gevoegd, worden bezorgd aan de bevoegde afdeling.
```

### flemish-vlarel-2010 p-e4bd613e027208511758215f (cited by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
§ 2. De volgende personen zijn van rechtswege erkend als :
1° technicus vloeibare brandstof als vermeld in artikel 6, 2°, a) : de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 14;
2° technicus gasvormige brandstof als vermeld in artikel 6, 2°, b) : de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 15;
3°...;
4° stookolietechnicus als vermeld in artikel 6, 2°, d) : de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 17;
5° ...
6° airco-energiedeskundige als vermeld in artikel 6, 1°, f) : de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 13/1.
7° koeltechnicus als vermeld in artikel 6, 2°, e) :
a) de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 17/1;
b) de personen die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 4 van verordening nr. 2015/2067 een geldig certificaat hebben behaald;
8° technicus voor brandbeveiligingsapparatuur als vermeld in artikel 6, 2°, f) :
a) de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 17/2;
b) de personen die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 5 van verordening nr. 304/2008 een geldig certificaat hebben behaald;
9° technicus voor elektrische schakelinrichtingen als vermeld in artikel 6, 2°, g) :
a) de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 17/3;
b) de personen die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 3 van verordening nr. 2015/2066 een geldig certificaat hebben behaald;
10° technicus voor apparatuur die oplosmiddelen bevat als vermeld in artikel 6, 2°, h) :
a) de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 17/4;
b) de personen die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 3 van verordening nr. 306/2008 een geldig certificaat hebben behaald;
11° technicus voor klimaatregelingsapparatuur in bepaalde motorvoertuigen als vermeld in artikel 6, 2°, i) :
```

### flemish-vlarel-2010 p-4e9e00198ad5a2a7f8c7170b (cited by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
a) de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 17/5;
b) de personen die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 3 van verordening nr. 307/2008 een geldig certificaat hebben behaald;
12° koeltechnisch bedrijf als vermeld in artikel 6, 7°, b) :
a) de bedrijven die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 25/4;
b) de bedrijven die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 6 van verordening nr. 2015/2067 een geldig certificaat hebben behaald;
13° bedrijf voor brandbeveiligingsapparatuur als vermeld in artikel 6, 7°, c) : de bedrijven die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 8 van verordening nr. 304/2008 een geldig certificaat hebben behaald;
14° keuringsinstelling als vermeld in artikel 6, 8° : de instellingen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 25/6;
15° ...
De erkenning, vermeld in het eerste lid, gaat in op de datum waarop het gebruik van de erkenning wordt gemeld aan dde bevoegde afdeling en de identificatiegegevens, vermeld in bijlage 19, die bij dit besluit is gevoegd, worden bezorgd aan de bevoegde afdeling. De persoon of het bedrijf, vermeld in het eerste lid, 7°, b), 8°, b), 9°, b), 10°, b), 11°, b), 12°, b), en 13°, beschikt over een vertaling van zijn certificaat naar het Nederlands, Frans, Duits of Engels als het certificaat in een andere taal dan in een van die talen werd afgegeven, en legt zijn certificaat en, in voorkomend geval, de vertaling ervan voor aan de bevoegde afdeling, bij de melding van het gebruik van de erkenning.
De erkenning, vermeld in het eerste lid, 14°, gaat in op de datum waarop het gebruik van de erkenning wordt gemeld aan de bevoegde afdeling, de identificatiegegevens, vermeld in bijlage 19, die bij dit besluit is gevoegd, worden bezorgd aan de afdeling, bevoegd voor milieuvergunningen, en de identificatiegegevens, vermeld in bijlage 19, die bij dit besluit is gevoegd, worden bezorgd aan de bevoegde afdeling.
```

### flemish-vlarel-2010 p-2bdcd3c7fe1ec29387601495 (context by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
20° compendium : bundel met methoden voor het nemen van monsters en het uitvoeren van metingen en analyses, die Europese (EN), internationale (ISO) of andere genormeerde methoden of methoden die door het referentielaboratorium van het Vlaamse Gewest werden gevalideerd in opdracht van de Vlaamse overheid, omvatten, in voorkomend geval met inbegrip van de validatie- en kwaliteitseisen voor die methoden;
21° code van goede praktijk : door de bevoegde afdeling aanvaarde en voor het publiek toegankelijke geschreven regels met betrekking tot de activiteiten en maatregelen, vermeld in dit besluit;
22° deeldomein afvalwater : water waarbij de te meten parameters concentratieniveaus bestrijken die representatief zijn met betrekking tot de emissiegrenswaarden voor afvalwater, vermeld in titel II van het VLAREM. Die concentratieniveaus kunnen door de minister vastgelegd worden;
23° deeldomein oppervlaktewater : water waarbij de te meten parameters concentratieniveaus bestrijken die representatief zijn met betrekking tot de milieukwaliteitsnormen voor oppervlaktewater, vermeld in titel II van het VLAREM. Die concentratieniveaus kunnen door de minister vastgelegd worden;
24° deeldomein grondwater : water waarbij de te meten parameters concentratieniveaus bestrijken die representatief zijn met betrekking tot de milieukwaliteitsnormen voor grondwater, vermeld in titel II van het VLAREM. Die concentratieniveaus kunnen door de minister vastgelegd worden;
25° deeldomein drinkwater : water waarbij de te meten parameters concentratieniveaus bestrijken die representatief zijn met betrekking tot het besluit van de Vlaamse Regering van 13 december 2002 houdende reglementering inzake de kwaliteit en levering van water, bestemd voor menselijke consumptie. Die concentratieniveaus kunnen door de minister vastgelegd worden.
26° Materialendecreet : het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen;
27° Bodemdecreet : het decreet van 27 oktober 2006 betreffende de bodemsanering en de bodembescherming;
28° VLAREBO : het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming;
29° OVAM : Openbare Vlaamse Afvalstoffenmaatschappij;
30° de afdeling, bevoegd voor afval- en materialenbeheer : de afdeling Afval- en Materialenbeheer van de OVAM;
31° afdeling, bevoegd voor bodembeheer : de afdeling Bodembeheer van de OVAM;
32° Mestbank : de afdeling Mestbank van de Vlaamse Landmaatschappij;
33° Mestdecreet : het Mestdecreet van 22 december 2006;
34° gps-datalogger : systeem dat plaats en tijdstip van een monsterneming ondubbelzinnig registreert op basis van global positioning;
35° het compendium bemonsterings- en analysemethodes in het kader van het Mestdecreet : het methodenboek met bemonsterings- en analysemethodes voor meststoffen, bodem en diervoeders in het kader van het Mestdecreet, vermeld in artikel 61, § 8, eerste lid, van het Mestdecreet;
36° het referentielaboratorium van het Vlaamse Gewest : de Vlaamse Instelling voor Technologisch Onderzoek;
37° VMM : Vlaamse Milieumaatschappij;
38° ...;
39° ...;
```

### flemish-vlarel-2010 p-dd21ee0031dfe004fad89eaa (cited by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
40° ...;
41° ...
42° agentschap Onroerend Erfgoed : het agentschap Onroerend Erfgoed van het beleidsdomein Omgeving;
43° bevoegde afdeling :
a) voor de erkenning, vermeld in artikel 6, 1°, a) tot en met e), en g), 2°, d), 4°, a) en e), en 5°, a) en b): de afdeling van het departement, bevoegd voor erkenningen;
b) voor de erkenning, vermeld in artikel 6, 1°, f), 2°, a) tot en met b) en e) tot en met i), 4°, b) tot en met d), f), en h) tot en met l), 7°, b) en c), en 8° : het Vlaams Energie- en Klimaatagentschap;
c) voor de erkenning, vermeld in artikel 6, 5°, c) en d): de Mestbank;
d) voor de erkenning, vermeld in artikel 6, 5°, e) : de afdeling, bevoegd voor afval- en materialenbeheer;
e) voor de erkenning, vermeld in artikel 6, 4°, g), 5°, f), en 6° : de afdeling, bevoegd voor bodembeheer;
f) voor de erkenning, vermeld in artikel 6, 7°, a) : de entiteit binnen de VMM die bevoegd is voor de erkenning van boorbedrijven;
g) voor de registratie als monsternemer in het kader van het besluit van de Vlaamse Regering van 21 april 2023 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van het gemeenschappelijk landbouwbeleid of de registratie als monsternemer in het kader van het Mestdecreet en de uitvoeringsbesluiten ervan: de Mestbank;
h) ...;
i) voor de erkenning, vermeld in artikel 6, 1°, h): de entiteit binnen de VMM die bevoegd is voor de erkenning van deskundigen overstromingsattest;
44° ...
45° titel III van het VLAREM : het besluit van de Vlaamse Regering van 16 mei 2014 houdende bijkomende algemene en sectorale milieuvoorwaarden voor GPBV-installaties;
46° verordening nr. 1005/2009 : verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen;
47° verordening nr. 517/2014 : verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van verordening (EG) nr. 842/2006;
48° verordening nr. 2015/2066 : uitvoeringsverordening (EU) 2015/2066 van de Commissie van 17 november 2015 tot vaststelling, ingevolge Verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad, van minimumeisen en de voorwaarden voor wederzijdse erkenning voor de certificering van natuurlijke personen die gefluoreerde broeikasgassen bevattende elektrische schakelinrichtingen installeren, servicen, onderhouden, repareren of buiten dienst stellen of gefluoreerde broeikasgassen terugwinnen uit stationaire elektrische schakelinrichtingen;
49° verordening nr. 2015/2067 : uitvoeringsverordening (EU) 2015/2067 van de Commissie van 17 november 2015 tot vaststelling, ingevolge Verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad, van minimumeisen en de voorwaarden voor wederzijdse erkenning voor de certificering van natuurlijke personen betreffende stationaire koel-, klimaatregelings- en warmtepompapparatuur en koeleenheden op koelwagens en koelaanhangwagens die gefluoreerde broeikasgassen bevatten, en voor de certificering van bedrijven betreffende stationaire koel-, klimaatregelings- en warmtepompapparatuur die gefluoreerde broeikasgassen bevat;
50° verordening nr. 304/2008 : verordening (EG) nr. 304/2008 van de Commissie van 2 april 2008 tot vaststelling, ingevolge Verordening (EG) nr. 842/2006 van het Europees Parlement en de Raad, van minimumeisen en de voorwaarden voor wederzijdse erkenning van de certificering van bedrijven en personeel op het gebied van stationaire brandbeveiligingssystemen en brandblusapparaten die bepaalde gefluoreerde broeikasgassen bevatten;
```

### flemish-vlarel-2010 p-70776ac28a89af87a215d368 (context by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
51° verordening nr. 306/2008 : verordening (EG) nr. 306/2008 van de Commissie van 2 april 2008 tot vaststelling, ingevolge Verordening (EG) nr. 842/2006 van het Europees Parlement en de Raad, van minimumeisen en de voorwaarden voor wederzijdse erkenning van de certificering van personeel voor de terugwinning van bepaalde oplosmiddelen op basis van gefluoreerde broeikasgassen uit apparatuur;
52° verordening nr. 307/2008 : verordening (EG) nr. 307/2008 van de Commissie van 2 april 2008 tot vaststelling, ingevolge Verordening (EG) nr. 842/2006 van het Europees Parlement en de Raad, van minimumeisen voor opleidingsprogramma's en de voorwaarden voor wederzijdse erkenning van opleidingsgetuigschriften voor personeel op het gebied van bepaalde gefluoreerde broeikasgassen bevattende klimaatregelingssystemen in bepaalde motorvoertuigen;
53° gefluoreerde broeikasgassen : fluorkoolwaterstoffen, perfluorkoolstoffen, zwavelhexafluoride en andere broeikasgassen die fluor bevatten als vermeld in bijlage I van verordening nr. 517/2014, afzonderlijk of in een mengsel;
54° ozonlaagafbrekende stoffen : de stoffen die zijn opgenomen in bijlage I van verordening nr. 1005/2009, met inbegrip van de isomeren ervan, afzonderlijk of in een mengsel, ongeacht of het nieuw geproduceerde, teruggewonnen, gerecycleerde of geregenereerde stoffen betreft;
55° koelinstallatie : het geheel van de onderdelen en apparaten die nodig zijn voor de werking van een koelsysteem. Het gaat hier ook om luchtconditioneringsinstallaties en warmtepompen die een koelsysteem bevatten;
56° ton CO2-equivalent : een hoeveelheid broeikasgassen, uitgedrukt als het product van het gewicht van de broeikasgassen in metrische ton en het aardopwarmingsvermogen ervan;
57° aardopwarmingsvermogen : het klimaatopwarmingsvermogen van een broeikasgas in verhouding tot dat van CO2, berekend in termen van het opwarmingsvermogen in een periode van honderd jaar van één kilogram van een broeikasgas in verhouding tot één kilogram CO2, als opgenomen in bijlage I, II en IV van verordening nr. 517/2014 of, voor mengsels, berekend volgens de methode, vermeld in bijlage IV van verordening nr. 517/2014;
58° brandbeveiligingsapparatuur : de apparatuur en de systemen die worden gebruikt bij brandbeveiligings- en brandblustoepassingen. Brandblussers maken hier ook deel van uit;
59° instantie die het sectorale opleidingsbeleid ondersteunt : een instantie die het sectorale opleidingsbeleid ondersteunt zoals bepaald in de collectieve arbeidsovereenkomsten van de sectoren voor het Garagebedrijf (P.C. 112), het Koetswerk (P.s.C. 149.02), de Metaalhandel (P.s.C. 149.04) en de Terugwinning van metalen (P.s.C. 142.01);
60° klimaatregelingsapparatuur in bepaalde motorvoertuigen : de apparatuur die hoofdzakelijk bedoeld is om de luchttemperatuur en de vochtigheid in de passagiersruimte van een voertuig te regelen;
61° elektrische schakelinrichtingen : schakeltoestellen en combinaties daarvan met de bijbehorende controle-, meet-, beschermings- en reguleringsapparatuur, en samenstellingen van dergelijke toestellen en apparatuur met de bijbehorende koppelingen, accessoires, behuizingen en ondersteunende structuren, die bedoeld zijn voor gebruik in verband met het opwekken, het overbrengen, de distributie en de omzetting van elektrische energie;
62° installatie : het samenvoegen van twee of meer delen van apparatuur of circuits die gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevatten of daartoe ontworpen zijn, om een systeem te monteren op de plaats waar het zal worden geëxploiteerd, dat met zich meebrengt dat gastransporterende geleiders van een systeem worden samengevoegd om een circuit te voltooien, ongeacht of het systeem na montage moet worden gevuld of niet;
63° onderhoud : alle activiteiten, met uitsluiting van terugwinning en controles op lekken als vermeld in artikel 4 van verordening nr. 517/2014 en artikel 23 van verordening nr. 1005/2009 die met zich brengen dat de circuits die gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevatten of daartoe ontworpen zijn, worden geopend, namelijk het toevoegen aan het systeem van gefluoreerde broeikasgassen, het verwijderen van een of meer onderdelen van het circuit of de apparatuur, het opnieuw monteren van twee of meer onderdelen van het circuit of de apparatuur, alsook het repareren van lekkages;
64° reparatie : het herstel van beschadigde of lekkende producten of apparatuur die gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevatten of nodig hebben voor de werking ervan, en waarvan een onderdeel zulke gassen bevat dan wel daartoe ontworpen is;
65° buitendienststelling : het definitieve stilleggen en buiten werking of gebruik stellen van een product of deel van de apparatuur dat gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevat;
66° terugwinning : het verzamelen en opslaan van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen uit producten, waaronder houders, en apparatuur gedurende het onderhoud, dan wel voorafgaand aan de verwijdering van de producten of de apparatuur;
67° koelwagen: een motorvoertuig met een gewicht van meer dan 3,5 ton dat primair bestemd en gebouwd is om goederen te vervoeren en dat met een koeleenheid is uitgerust;
68° koelaanhangwagen: een voertuig dat bestemd en gebouwd is om door een vrachtwagen of een trekker te worden gesleept, primair om goederen te vervoeren en dat met een koeleenheid is uitgerust;
69° VLAREMA: het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen.
```

### flemish-vlarel-2010 p-3055dffbba9b9d5451d8814c (cited by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
§ 3. De erkenning van rechtswege, vermeld in paragraaf 1 en 2, is niet van toepassing op personen die niet voldoen aan de algemene erkenningsvoorwaarden, vermeld in artikel 8.
```

### flemish-vlarel-2010 p-f3fa961199e40ec881d162ff (cited by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
§ 3. De erkenning van rechtswege, vermeld in paragraaf 1 en 2, is niet van toepassing op personen die niet voldoen aan de algemene erkenningsvoorwaarden, vermeld in artikel 8.
```

### flemish-vlarel-2010 p-43c656f01510132aba3e3a4d (context by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
ART 38. (vanaf 2025-03-02)
De erkende MER-deskundige, vermeld in artikel 6, 1°, d) :
1° beschikt over de nodige software voor het voorspellen van effecten van plannen en projecten op mens en milieu en kan die hanteren en de resultaten ervan correct interpreteren;
2° beschikt over de nodige vakliteratuur en gegevens over de uit te voeren taken met betrekking tot de erkenning;
3° blijft op de hoogte van de recentste ontwikkelingen en wetgeving over de discipline waarvoor hij erkend is, door jaarlijks acht bijscholingspunten te verzamelen als vermeld in bijlage 26, die bij dit besluit is gevoegd;
4° mag zijn erkenning niet gebruiken als :
a) hij, in rechte of in feite, bestuursmandaten opneemt of bestuursfuncties uitoefent bij de opdrachtgever;
b) de opdrachtgever, zelf of met een tussenpersoon, in rechte of in feite bestuursmandaten opneemt of bestuursfuncties uitoefent bij de erkende persoon;
c) hij bloed- of aanverwant in de rechte lijn tot en met de derde graad en in de zijlijn tot en met de vierde graad is met de opdrachtgever;
d) er financiële banden zijn tussen hem en de opdrachtgever;
e) hij rechtstreeks of onrechtstreeks, geheel of gedeeltelijk, gecontroleerd of beheerd wordt door de opdrachtgever.
```

### flemish-vlarel-2010 p-55aeb75fec277ebf43872f2b (context by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
ART. 41. (vanaf 2027-01-01)
...
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-a91363141e678620db90fb57 (context by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
- het afzuigen van het stof onder de band;
- het omdraaien van de band na het keerpunt;
- het plaatsen van een zelfreinigende opvanggoot onder de terugkerende band;
4° voor storttrechters :
a. de operator laat de grijper zo laag mogelijk zakken in de storttrechter voor hij die opent;
b. om de valhoogte van het goed te minimaliseren, wordt altijd gewerkt met bijna volledig gevulde storttrechters. Daarbij wordt rekening gehouden met de afzuigpunten als er een afzuiging wordt gebruikt;
c. de volgende vullingsgraden zijn richtinggevend om het overladen van de storttrechter te voorkomen :
- SC1 : 75 %;
- SC2 : 85 %;
- SC3 : 95 %;
5° voor stortgoten, vulbuizen, vulpijpen en transportbanden :
a. het uiteinde van de buis of pijp laat men zakken tot onder de wanden van de laadeenheid;
b. het uiteinde van de buis of de pijp wordt zo laag mogelijk tegen de laadeenheid gebracht en indien mogelijk tot in het reeds gestorte goed;
6° voor het laden en lossen van vrachtwagens en treinwagons :
a. de laad- en losactiviteiten van stuivende stoffen vinden plaats in een behuizing als dat niet leidt tot bijkomende transportbewegingen. Voor stoffen van stuifcategorie SC1 en SC2 wordt die behuizing zoveel mogelijk afgesloten. Als alternatief kan de belading gebeuren onder continue verneveling van water;
b. het overladen van de laadbak wordt vermeden;
7° voor het verkeer op het bedrijfsterrein :
a. het aantal verkeersactiviteiten op het terrein wordt beperkt;
b. het transport op het terrein vindt zo mogelijk continu mechanisch of pneumatisch plaats;
c. er wordt maximaal gebruik gemaakt van vaste routes op verharde wegen.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-490876bbb803797d1105ec47 (cited by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
ART. 6.5.6.3. (vanaf 2013-05-03)
De erkende stookolietechnicus is een natuurlijke persoon, erkend volgens het besluit van de Vlaamse Regering van 19 november 2010 tot vaststelling van het Vlaams reglement inzake erkenningen met betrekking tot het leefmilieu.
Alleen de technici die krachtens de bepalingen van dit reglement zijn erkend, mogen de benaming « stookolietechnicus, in het bezit van het certificaat van bekwaamheid inzake de controle en het onderhoud van stookolietanks » voeren en de taken uitvoeren die door dit reglement aan hen worden toegewezen.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-f42e30ce60c7f9c4057807f8 (context by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
ART. 6.5.6.4. (vanaf 2013-05-03)
De inrichtingen die de opleiding aanbieden, worden erkend als opleidingscentrum voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake de controle en het onderhoud van stookolietanks, volgens het besluit van de Vlaamse Regering van 19 november 2010 tot vaststelling van het Vlaams reglement inzake erkenningen met betrekking tot het leefmilieu.
Alleen de inrichtingen die krachtens de bepalingen van dit reglement zijn erkend, mogen de benaming « erkende inrichting voor het organiseren van de opleiding en het afleveren van het certificaat van bekwaamheid en bijscholing inzake de controle en het onderhoud van stookolietanks » dragen en de taken uitvoeren die door dit reglement aan hen worden toegewezen.
```

### flemish-vlarel-2010 p-f6c6164ef053fcbf5348a2cc (context by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
ART. 6. (vanaf 2026-01-01 tot 2026-12-10)
De erkenningen worden ingedeeld in de volgende categorieën :
1° deskundigen :
a) milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, vermeld in artikel 1.3.1.1, § 1, van titel II van het VLAREM, met betrekking tot een of meer van de domeinen, vermeld in bijlage 4, die bij dit besluit is gevoegd;
b) milieudeskundige in de discipline bodemcorrosie, vermeld in artikel 1.3.1.1, § 1, van titel II van het VLAREM;
c) milieudeskundige in de discipline geluid en trillingen, vermeld in artikel 1.3.1.1, § 2, van titel II van het VLAREM, met betrekking tot een van de deeldomeinen of voor beide :
1) geluid, voor :
a. het uitvoeren van akoestische onderzoeken, het opstellen en begeleiden van saneringsplannen volgens de bijlagen 4.5.2 en 4.5.3 van titel II van het VLAREM en het beproeven of controleren van apparaten en inrichtingen die lawaai kunnen veroorzaken, die bestemd zijn om het lawaai te meten of de hinder ervan te verhelpen;
b. optioneel, het beproeven of controleren van apparaten en inrichtingen die bestemd zijn om het lawaai te dempen of op te slorpen;
2) trillingen, voor het uitvoeren van trillingsmetingen, het opstellen en begeleiden van saneringsplannen en het beproeven of controleren van apparaten en inrichtingen die trillingen kunnen veroorzaken, die bestemd zijn om trillingen te meten of de hinder ervan te verhelpen;
d) MER-deskundige : deskundige voor het opstellen van milieueffectrapporten als vermeld in titel IV van het decreet Milieubeleid, met betrekking tot een of meer van de volgende disciplines en deeldomeinen :
1) mens : gezondheid, mobiliteit en ruimtelijke aspecten;
2) biodiversiteit;
3) bodem : pedologie en geologie;
4) water : geohydrologie, oppervlakte- en afvalwater, en mariene waters;
5) lucht : geur en luchtverontreiniging;
6) ...
7) geluid en trillingen : geluid en trillingen;
8) klimaat;
9) landschap, bouwkundig erfgoed en archeologie : landschap, bouwkundig erfgoed en archeologie;
```

### flemish-vlarel-2010 p-249bc6a48b44d16b96006a10 (cited by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
e) VR-deskundige : deskundige voor het opstellen van omgevings- en ruimtelijke veiligheidsrapporten als vermeld in titel IV van het decreet Milieubeleid;
f) airco-energiedeskundige: deskundige voor het uitvoeren van keuringen aan airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW als vermeld in artikel 5.16.3.3, § 3, eerste lid, 4°, van titel II van het VLAREM;
g) MER-coördinator: deskundige die het opstellen van milieueffectrapporten als vermeld in titel IV van het decreet Milieubeleid coördineert;
h) deskundige overstromingsattest: deskundige voor het opstellen van een overstromingsattest als vermeld in artikel 8/2 van het besluit van de Vlaamse Regering van 20 juli 2006 tot vaststelling van nadere regels voor de toepassing van de watertoets, tot aanwijzing van de adviesinstanties en tot vaststelling van nadere regels voor de adviesprocedure bij de watertoets, vermeld in artikel 1.3.1.1 van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018;
2° technici :
a) technicus vloeibare brandstof als vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
b) technicus gasvormige brandstof als vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
c) ...;
d) stookolietechnicus : de erkende technicus als vermeld in artikel 6.5.6.3 van titel II van het VLAREM;
e) koeltechnicus van categorie I, II, III of IV als vermeld in artikel 4.4.8.4, artikel 5.2.2.5.2, § 9, artikel 5.16.3.3, § 1bis, artikel 6.8.1.1 of artikel 6.8.6.1 van titel II van het VLAREM;
f) technicus voor brandbeveiligingsapparatuur als vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;
g) technicus voor elektrische schakelinrichtingen als vermeld in artikel 4.4.8.2 of artikel 6.8.3.1 van titel II van het VLAREM;
h) technicus voor apparatuur die oplosmiddelen bevat als vermeld in artikel 4.4.8.3 of artikel 6.8.4.1 van titel II van het VLAREM;
i) technicus voor klimaatregelingsapparatuur in bepaalde motorvoertuigen als vermeld in artikel 5.15.0.8, of artikel 6.8.5.1 van titel II van het VLAREM of artikel 5.2.4.4 van het VLAREMA;
3° milieucoördinatoren en milieuverificateurs, belast met de validatie van de decretale milieuaudit :
a) milieucoördinatoren als vermeld in artikel 4.1.9.1.2, § 2, 2°, d), van titel II van het VLAREM;
b) milieuverificateurs, belast met de validatie van de decretaal verplichte milieuaudit als vermeld in artikel 4.1.9.2.5, § 3, van titel II van het VLAREM;
4° opleidingscentra :
a) voor het verstrekken van de aanvullende vorming voor milieucoördinatoren, vermeld in artikel 4.1.9.1.2, § 3, van titel II van het VLAREM;
b) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake vloeibare brandstof, vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
```

### flemish-vlarel-2010 p-418a79f396dce43d026840f9 (context by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
c) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake gasvormige brandstof, vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
d) ...;
e) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake de controle en het onderhoud van stookolietanks, vermeld in artikel 6.5.6.4 van titel II van het VLAREM;
f) voor het uitreiken van het certificaat van bekwaamheid en bijscholing voor de keuring van airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW, vermeld in artikel 5.16.3.3, § 3, eerste lid, 4°, van titel II van het VLAREM;
g) voor het verstrekken van de aanvullende vorming voor bodemsaneringsdeskundigen, vermeld in artikel 8 van het Bodemdecreet;
h) voor het uitreiken van het certificaat van bekwaamheid in de koeltechniek van categorie I, II, III of IV en van het actualisatie-examen, vermeld in artikel 5.2.2.5.2, § 9, artikel 5.16.3.3, § 1bis, of artikel 6.8.1.1 van titel II van het VLAREM;
i) voor het uitreiken van het certificaat van bekwaamheid voor brandbeveiligingsapparatuur, vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;
j) voor het uitreiken van het certificaat van bekwaamheid voor elektrische schakelinrichtingen, vermeld in artikel 4.4.8.2 of artikel 6.8.3.1 van titel II van het VLAREM;
k) voor het uitreiken van het certificaat van bekwaamheid voor apparatuur die oplosmiddelen bevat, vermeld in artikel 4.4.8.3 of artikel 6.8.4.1 van titel II van het VLAREM;
l) voor het uitreiken van het certificaat van bekwaamheid voor klimaatregelingsapparatuur in bepaalde motorvoertuigen, vermeld in artikel 5.15.0.8, of artikel 6.8.5.1 van titel II van het VLAREM of artikel 5.2.4.4 van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen;
5° laboratoria :
a) laboratorium in de discipline water voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses op afvalwater, oppervlaktewater, grondwater en drinkwater in het kader van de wet van 26 maart 1971 op de bescherming van de oppervlaktewateren tegen verontreiniging, het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer en het decreet van 24 mei 2002 betreffende water bestemd voor menselijke aanwending, en de uitvoeringsbesluiten ervan, en titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 1°, die bij dit besluit is gevoegd.
Een laboratorium in de discipline water kan erkend worden voor een of meer van de volgende deeldomeinen :
1) afvalwater;
2) oppervlaktewater;
3) grondwater;
4) drinkwater;
De minister kan de deeldomeinen voor een pakket vastleggen;
b) laboratorium in de discipline lucht voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses in het kader van de wet van 28 december 1964 betreffende de bestrijding van de luchtverontreiniging, en de uitvoeringsbesluiten ervan, en titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 2°, die bij dit besluit is gevoegd;
c) laboratorium in de discipline bodem, deeldomein bodembescherming, voor het nemen van monsters en het uitvoeren van metingen en analyses in het kader van de bodembescherming, vermeld in artikel 54 en artikel 57, §2 van het besluit van de Vlaamse Regering 21 april 2023 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van het gemeenschappelijk landbouwbeleid voor het pakket, vermeld in bijlage 3, 3°, die bij dit besluit is gevoegd;
```

### flemish-vlarel-2010 p-b28a630f39ac98c06d9a1b48 (context by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
ART. 57. (vanaf 2013-05-03)
```

### flemish-vlarel-2010 p-bdb3167304c98d66eb7e1e69 (cited by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
§ 1. Dienstverrichters die zijn gevestigd in een andere lidstaat van de Europese Economische Ruimte of in een ander gewest in België, en die over een aantoonbare beroepskwalificatie beschikken die in hun lidstaat of gewest toegang geeft tot het uitoefenen van het beroep van technicus, vermeld in artikel 6, 2°, zijn voor de tijdelijke en incidentele uitoefening van dat beroep vrijgesteld van het verkrijgen van een voorafgaande erkenning.
```

### flemish-vlarel-2010 p-80e28e756395ad9c5ef71178 (cited by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
§ 2. De personen, vermeld in paragraaf 1, brengen de bevoegde afdeling door middel van een schriftelijke verklaring, met daarin de gegevens over de verzekeringsdekking of soortgelijke individuele of collectieve vormen van bescherming inzake beroepsaansprakelijkheid, vooraf op de hoogte van het feit dat ze de vermelde diensten gaan verrichten in het Vlaamse Gewest. Overeenkomstig artikel 7 van de EU-Richtlijn 2005/36/EG worden bij die verklaring van de volgende documenten gevoegd :
1° een bewijs van de nationaliteit van de dienstverrichter;
2° een attest dat de houder ervan rechtmatig in een lidstaat gevestigd is om er de werkzaamheden in kwestie uit te oefenen, en dat hem op het moment van afgifte van het attest geen beroepsuitoefeningsverbod is opgelegd, ook niet tijdelijk;
3° een bewijs van beroepskwalificaties.
```

### flemish-vlarel-2010 p-a503433ca2eae0bdb00a12de (context by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
ART. 91. (vanaf 2013-05-03)
```

### flemish-vlarel-2010 p-46b3e575b85bf330373e3693 (context by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
ART. 23. (vanaf 2024-07-01)
...
```

### flemish-vlarel-2010 p-af7dd40d0e5faf6aaef94a7a (cited by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
ART. 40. (vanaf 2024-07-01)
De erkende technicus, vermeld in artikel 6, 2°, a) , b) en d) :
1° toont, op eenvoudig verzoek, het materiaal dat hij gebruikt bij het uitvoeren van de taken met betrekking tot de verleende erkenning;
2° maakt uitsluitend gebruik van apparatuur die voldoet aan alle reglementaire eisen, vermeld in bijlage 6, die bij dit besluit is gevoegd;
3° volgt vijfjaarlijks de bijscholing, vermeld in bijlage 1, hoofdstuk 3, die bij dit besluit is gevoegd, en slaagt voor de bijhorende proef. Die bijscholing wordt gevolgd in een daartoe erkend opleidingscentrum.
4° voert de keuring, onderhoudsbeurt, vermeld in artikel 12 en 13 van het besluit inzake het onderhoud en nazicht van stooktoestellen, correct uit;
5° levert de attesten en rapporten af en houdt die ter beschikking, zoals bepaald in artikel 15 van het besluit inzake het onderhoud en nazicht van stooktoestellen.
Als het certificaat van bekwaamheid, vermeld in artikel 14, 2°, artikel 15, 2°, of artikel 17, 2°, ouder is dan vijf jaar na de afgiftedatum, vermeld op het certificaat, moet de technicus de bijscholing, vermeld in het eerste lid, 3°, gevolgd hebben, en voor het bijhorende examen, vermeld in het eerste lid, 3°, geslaagd zijn voor hij de desbetreffende erkenning van rechtswege, vermeld in artikel 32, § 2, eerste lid, 1°, 2° en 4°, kan gebruiken.
```

### flemish-vlarel-2010 p-ed0c7883cb3b61c89f0314b2 (context by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
ART. 43. (vanaf 2024-07-01)
```

### flemish-vlarel-2010 p-a2f55c5bc4aae5cbaf3e09c5 (context by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
§ 1. De erkenning vervalt van rechtswege op de dag dat de erkenninghouder aan de bevoegde afdeling de stopzetting van het gebruik van de erkenning meedeelt.
§1/1. De erkenning als laboratorium als vermeld in artikel 6, 5°, a), voor een deeldomein van een pakket vervalt van rechtswege als het deeldomein niet meer vastgelegd is door de minister.
```

### flemish-vlarel-2010 p-4c0e5a6f5f41863bec3dea4a (cited by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
§ 2. De erkenning van een airco-energiedeskundige als vermeld in artikel 6, 1°, f), of een technicus als vermeld in artikel 6, 2°, a), b) en d), vervalt ook in een van de volgende gevallen :
1° als hij de bijscholing niet heeft gevolgd;
2° als de erkende persoon niet tijdig slaagt voor de proef inzake de bijscholing.
In dat geval moet, voor de erkenning opnieuw kan worden verleend, de airco-energiedeskundige of de technicus de bijscholing volgen en slagen voor het bijhorende examen, vermeld in artikel 39/1, eerste lid, 6°, respectievelijk artikel 40, eerste lid, 3°.
§ 2/1. De erkenning van een deskundige als vermeld in artikel 6, 1°, c), d), e) of g), of een milieucoördinator als vermeld in artikel 6, 3°, a), vervalt ook als hij gedurende twee opeenvolgende kalenderjaren het totale aantal te volgen uren van de bijscholing niet gevolgd heeft.
In dat geval moet hij, voor de erkenning opnieuw kan worden verleend, het resterende aantal nog te volgen uren van de bijscholing volgen.
Met behoud van de toepassing van hoofdstuk 9 en 13 van dit besluit zijn de bijzondere erkenningsvoorwaarden, vermeld in artikel 18, § 1, 2°, of § 2, 2°, niet van toepassing voor milieucoördinatoren die erkend zijn op basis van een aanvraag die is ingediend voor 1 januari 2016, en die opnieuw een erkenning willen verkrijgen nadat hun erkenning van rechtswege is vervallen.
Met behoud van de toepassing van hoofdstuk 9 en 13 van dit besluit zijn de bijzondere erkenningsvoorwaarden, vermeld in artikel 18, § 1, 3°, of § 2, 3°, niet van toepassing voor milieucoördinatoren die erkend zijn op basis van een aanvraag die is ingediend voor 1 januari 2000, en die opnieuw een erkenning willen verkrijgen nadat hun erkenning van rechtswege is vervallen.
§ 2/2. Een erkenning is van rechtswege geschorst als de retributie, vermeld in artikel 54/1, § 2, na ingebrekestelling van de erkende persoon niet wordt betaald. De schorsing van de erkenning gaat in dertig dagen na de datum van de verzending van de ingebrekestelling en duurt tot de dag waarop de retributie betaald wordt. De erkenning vervalt van rechtswege als de retributie nog altijd niet betaald is dertig dagen na de datum van de aanvang van de schorsing van de erkenning.
Met behoud van de toepassing van hoofdstuk 9 en 13 van dit besluit zijn de bijzondere erkenningsvoorwaarden, vermeld in artikel 18, § 1, 2°, of § 2, 2°, niet van toepassing voor milieucoördinatoren die erkend zijn op basis van een aanvraag die is ingediend voor 1 januari 2016, en die opnieuw een erkenning willen verkrijgen nadat hun erkenning van rechtswege is vervallen.
Met behoud van de toepassing van hoofdstuk 9 en 13 van dit besluit zijn de bijzondere erkenningsvoorwaarden, vermeld in artikel 18, § 1, 3°, of § 2, 3°, niet van toepassing voor milieucoördinatoren die erkend zijn op basis van een aanvraag die is ingediend voor 1 januari 2000, en die opnieuw een erkenning willen verkrijgen nadat hun erkenning van rechtswege is vervallen.
§ 2/3. De erkenning van een koeltechnicus als vermeld in artikel 6, 2°, e), vervalt ook als hij niet tijdig slaagt voor het actualisatie-examen.
In het geval, vermeld in het eerste lid, moet de koeltechnicus slagen voor het actualisatie-examen, vermeld in artikel 40/1, 4°, voor de erkenning opnieuw kan worden verleend.
§2/4. De erkenning van een deskundige overstromingsattest als vermeld in artikel 6, 1°, h), vervalt van rechtswege in de volgende gevallen:
1° als de deskundige de bijscholing niet heeft gevolgd. In dat geval toont de deskundige, voor de erkenning opnieuw kan worden verleend, aan dat hij de bijscholing, vermeld in artikel 39/3, 4°, gevolgd heeft.
2° als de deskundige niet meer over de erkenning als keurder, vermeld in artikel 13/3, 2°, beschikt.
```

### flemish-vlarel-2010 p-74af18caec36e0f8648a9ff1 (cited by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
§ 3. In afwijking van paragraaf 2, 2/1, 2/3 en 2/4, 1° vervalt de erkenning niet van rechtswege als de bevoegde afdeling beslist, op basis van de door de erkende persoon voor te leggen bewijzen, dat hij om redenen van overmacht niet in staat was de bijscholing te volgen of de proef af te leggen. Als de bevoegde afdeling tot die beslissing komt, zal ze de erkende persoon een nieuwe termijn opleggen waarbinnen die de bijscholing moet volgen of met gunstig gevolg de proef moet afleggen, opdat zijn erkenning niet van rechtswege zou vervallen.
§3/0. In afwijking van paragraaf 2, 2/1 en 2/3 vervallen de erkenningen voor deskundigen en technici, vermeld in artikel 6, 1°, f) en 2°, a), b), d), e) en f) niet van rechtswege als de bevoegde afdeling beslist dat geen van de erkende personen om redenen van overmacht in staat is de bijscholing te volgen of de proef af te leggen. Als de bevoegde afdeling tot die beslissing komt, zal ze die erkende personen een nieuwe termijn opleggen waarbinnen de bijscholing wordt gevolgd of met gunstig gevolg de proef wordt afgelegd, opdat de erkenning niet van rechtswege vervalt.
§ 3/1. De erkenning van een bodemsaneringsdeskundige als vermeld in artikel 6, 6°, vervalt van rechtswege in de volgende gevallen :
1° als het gaat om een bodemsaneringsdeskundige van type 1 : hij beschikt gedurende een periode van negentig opeenvolgende dagen niet over minstens één persoon met een individuele handtekeningsbevoegdheid als vermeld in artikel 53/4, § 2, eerste lid;
2° als het gaat om een bodemsaneringsdeskundige van type 2 : hij beschikt gedurende een periode van negentig opeenvolgende dagen niet over minstens één persoon met een individuele handtekeningsbevoegdheid als vermeld in artikel 53/4, § 2, tweede lid.
```

### flemish-vlarel-2010 p-5e66257c3c50671a5a39ea76 (context by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
§ 1. De erkenning vervalt van rechtswege op de dag dat de erkenninghouder aan de bevoegde afdeling de stopzetting van het gebruik van de erkenning meedeelt.
§1/1. De erkenning als laboratorium als vermeld in artikel 6, 5°, a), voor een deeldomein van een pakket vervalt van rechtswege als het deeldomein niet meer vastgelegd is door de minister.
```

### flemish-vlarel-2010 p-40af349db8ce4902ccd16f5e (cited by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
§ 2. De erkenning van een airco-energiedeskundige als vermeld in artikel 6, 1°, f), of een technicus als vermeld in artikel 6, 2°, a), b) en d), vervalt ook in een van de volgende gevallen :
1° als hij de bijscholing niet heeft gevolgd;
2° als de erkende persoon niet tijdig slaagt voor de proef inzake de bijscholing.
In dat geval moet, voor de erkenning opnieuw kan worden verleend, de airco-energiedeskundige of de technicus de bijscholing volgen en slagen voor het bijhorende examen, vermeld in artikel 39/1, eerste lid, 6°, respectievelijk artikel 40, eerste lid, 3°.
§ 2/1. De erkenning van een deskundige als vermeld in artikel 6, 1°, c), d), e) of g), vervalt ook als hij gedurende twee opeenvolgende kalenderjaren het totale aantal te volgen uren van de bijscholing niet gevolgd heeft.
In dat geval moet hij, voor de erkenning opnieuw kan worden verleend, het resterende aantal nog te volgen uren van de bijscholing volgen.
§ 2/2. Een erkenning is van rechtswege geschorst als de retributie, vermeld in artikel 54/1, § 2, na ingebrekestelling van de erkende persoon niet wordt betaald. De schorsing van de erkenning gaat in dertig dagen na de datum van de verzending van de ingebrekestelling en duurt tot de dag waarop de retributie betaald wordt. De erkenning vervalt van rechtswege als de retributie nog altijd niet betaald is dertig dagen na de datum van de aanvang van de schorsing van de erkenning.
Met behoud van de toepassing van hoofdstuk 9 en 13 van dit besluit zijn de bijzondere erkenningsvoorwaarden, vermeld in artikel 18, § 1, 2°, of § 2, 2°, niet van toepassing voor milieucoördinatoren die erkend zijn op basis van een aanvraag die is ingediend voor 1 januari 2016, en die opnieuw een erkenning willen verkrijgen nadat hun erkenning van rechtswege is vervallen.
Met behoud van de toepassing van hoofdstuk 9 en 13 van dit besluit zijn de bijzondere erkenningsvoorwaarden, vermeld in artikel 18, § 1, 3°, of § 2, 3°, niet van toepassing voor milieucoördinatoren die erkend zijn op basis van een aanvraag die is ingediend voor 1 januari 2000, en die opnieuw een erkenning willen verkrijgen nadat hun erkenning van rechtswege is vervallen.
§ 2/3. De erkenning van een koeltechnicus als vermeld in artikel 6, 2°, e), vervalt ook als hij niet tijdig slaagt voor het actualisatie-examen.
In het geval, vermeld in het eerste lid, moet de koeltechnicus slagen voor het actualisatie-examen, vermeld in artikel 40/1, 4°, voor de erkenning opnieuw kan worden verleend.
§2/4. De erkenning van een deskundige overstromingsattest als vermeld in artikel 6, 1°, h), vervalt van rechtswege in de volgende gevallen:
1° als de deskundige de bijscholing niet heeft gevolgd. In dat geval toont de deskundige, voor de erkenning opnieuw kan worden verleend, aan dat hij de bijscholing, vermeld in artikel 39/3, 4°, gevolgd heeft.
2° als de deskundige niet meer over de erkenning als keurder, vermeld in artikel 13/3, 2°, beschikt.
```

### flemish-vlarel-2010 p-92c93f871f810ae9ca235d5a (cited by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
§ 3. In afwijking van paragraaf 2, 2/1, 2/3 en 2/4, 1° vervalt de erkenning niet van rechtswege als de bevoegde afdeling beslist, op basis van de door de erkende persoon voor te leggen bewijzen, dat hij om redenen van overmacht niet in staat was de bijscholing te volgen of de proef af te leggen. Als de bevoegde afdeling tot die beslissing komt, zal ze de erkende persoon een nieuwe termijn opleggen waarbinnen die de bijscholing moet volgen of met gunstig gevolg de proef moet afleggen, opdat zijn erkenning niet van rechtswege zou vervallen.
§3/0. In afwijking van paragraaf 2, 2/1 en 2/3 vervallen de erkenningen voor deskundigen en technici, vermeld in artikel 6, 1°, f) en 2°, a), b), d), e) en f) niet van rechtswege als de bevoegde afdeling beslist dat geen van de erkende personen om redenen van overmacht in staat is de bijscholing te volgen of de proef af te leggen. Als de bevoegde afdeling tot die beslissing komt, zal ze die erkende personen een nieuwe termijn opleggen waarbinnen de bijscholing wordt gevolgd of met gunstig gevolg de proef wordt afgelegd, opdat de erkenning niet van rechtswege vervalt.
§ 3/1. De erkenning van een bodemsaneringsdeskundige als vermeld in artikel 6, 6°, vervalt van rechtswege in de volgende gevallen :
1° als het gaat om een bodemsaneringsdeskundige van type 1 : hij beschikt gedurende een periode van negentig opeenvolgende dagen niet over minstens één persoon met een individuele handtekeningsbevoegdheid als vermeld in artikel 53/4, § 2, eerste lid;
2° als het gaat om een bodemsaneringsdeskundige van type 2 : hij beschikt gedurende een periode van negentig opeenvolgende dagen niet over minstens één persoon met een individuele handtekeningsbevoegdheid als vermeld in artikel 53/4, § 2, tweede lid.
```

### flemish-vlarel-2010 p-90bb5697c77a526a3d608f02 (context by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
§ 4. De bevoegde afdeling brengt de persoon op de hoogte van de schorsing of het verval van rechtswege van zijn erkenning.
```

### flemish-vlarel-2010 p-ee65ef8e6b5eb45aab9672b2 (context by lk-ee1a482c-c1b6-4391-9932-d61462887b58)

```text
§ 4. De bevoegde afdeling brengt de persoon op de hoogte van de schorsing of het verval van rechtswege van zijn erkenning.
```

### flemish-energy-premiums-ministerial-decree-2022-05-20 p-efa8fc3f740963e37855b6c7 (context by lk-f6614c23-766b-4afd-8833-aba406a52c4d)

```text
5) een verklaring dat de persoon die de asbestverwijdering uitvoerde, beschikt over een geldig attest eenvoudige handelingen conform de bepalingen in de Codex over het welzijn op het werk op het moment van uitvoering van de werken;
6) een verklaring dat de uitvoerende werknemers of de zelfstandig aannemer het asbest verwijderde volgens de code van goede praktijk van OVAM `Veilig werken met asbestdaken en -gevels' ofwel de vermelding dat de aannemer lid is van het `Asbestcharter voor dakaannemers';
7) in geval van het aanbrengen van dak- of zoldervloerisolatie en de gelijktijdige verwijdering van de asbesthoudende dakbedekking of het asbesthoudend onderdak: een bewijs van de reeds aanwezige thermische zonnecollectoren of fotovoltaïsche panelen of een kopie van het rapport aangemaakt via de zonnekaart, ter beschikking gesteld door het Vlaams Energie- en Klimaatagentschap.
```

### flemish-energy-premiums-ministerial-decree-2022-05-20 p-ddc9049ae83ece9391952850 (cited by lk-f6614c23-766b-4afd-8833-aba406a52c4d)

```text
Art. 3. De technische eisen en nadere regels, vermeld in artikel 6.4.1/1/1, achtste lid en artikel 6.4.1/5/1, tiende lid, van het Energiebesluit van 19 november 2010, zijn de volgende:
1° wat betreft het thermische zonnecollectorsysteem, vermeld in artikel 6.4.1/1/1, eerste lid, 1° en artikel 6.4.1/5/1, eerste lid, 1° van het Energiebesluit van 19 november 2010:
a) de collector heeft een systeemtest (volgens EN12976 of volgens EN/TS 12977) ondergaan of bezit een Solar KeyMark;
b) fabrieksmatig geproduceerde systemen zijn gemarkeerd conform EN 12976-1;
c) de apertuuroppervlakte wordt berekend volgens NEN-EN12975;
d) enkel indien er voor de plaatsing van de thermische zonnecollectoren al een elektrische boiler aanwezig was die instond voor de volledige productie van het sanitair warm water, wordt naverwarming uitsluitend op basis van elektrische weerstandsverwarming aanvaard;
e) de persoon die de kwaliteitsvolle uitvoering van de installatie valideert moet beschikken over een certificaat van bekwaamheid, vermeld in artikel 8.5.1, § 1, 2° of 3° van het Energiebesluit van 19 november 2010;
f) enkel voor thermische zonnecollectorsystemen geplaatst in een premiewoning, woongebouw, collectief woongebouw of een nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw moet de inhoud van het boilervat minstens 40 liter per vierkante meter apertuuroppervlakte bedragen ingeval van vlakkeplaat collectoren en minstens 55 liter per vierkante meter apertuuroppervlakte ingeval van buiscollectoren;
g) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7° van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop het thermisch zonnecollectorsysteem werd geplaatst;
2) de kostprijs van het materiaal en de plaatsing van het thermisch zonnecollectorsysteem;
3) het merk en het type van het thermisch zonnecollectorsysteem;
4) het aantal vierkante meter apertuuroppervlakte van de thermische zonnecollectoren;
5) het aantal liter van het opslagvat;
6) het certificeringsnummer van de persoon die de kwaliteitsvolle uitvoering van de installatie valideert, vermeld op het certificaat van bekwaamheid, vermeld in artikel 8.5.1, § 1, 2° of 3° van het Energiebesluit van 19 november 2010;
7) een verklaring dat de collector een systeemtest (volgens EN12976 of volgens EN/TS 12977) heeft ondergaan of een Solar KeyMark bezit of dat fabrieksmatig geproduceerde systemen gemarkeerd zijn conform EN 12976-1;
8) een verklaring dat de apertuuroppervlakte werd berekend volgens NEN-EN12975;
9) een verklaring dat de naverwarming niet uitsluitend met elektrische weerstandsverwarming gebeurt, tenzij er voordien al een elektrische boiler aanwezig was die instond voor de volledige productie van het sanitair warm water;
10) een verklaring dat de persoon die de kwaliteitsvolle uitvoering van de installatie valideert beschikt over een certificaat van bekwaamheid, vermeld in artikel 8.5.1, § 1, 2° of 3° van het Energiebesluit van 19 november 2010;
11) een gedateerde foto van de geïnstalleerde thermische zonnecollectoren waarbij ook het gebouw waarop de collectoren werden geplaatst duidelijk in beeld wordt gebracht;
```

### flemish-energy-premiums-ministerial-decree-2022-05-20 p-9026892c7ab7b863b08ff1df (context by lk-f6614c23-766b-4afd-8833-aba406a52c4d)

```text
2° wat betreft de warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 4° en in artikel 6.4.1/5/1, eerste lid, 2° van het Energiebesluit van 19 november 2010:
a) de lucht-waterwarmtepomp inclusief eventuele geïntegreerde weerstandsverwarming voor legionellabescherming is de enige centrale verwarming voor de premiewoning, woongebouw, collectief woongebouw of nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw of een ander gebouw;
b) de warmtepomp kan niet worden gebruikt voor actieve koeling. Als de warmtepomp over een actieve koelfunctie beschikt, moet de actieve koelfunctie onomkeerbaar uitgeschakeld zijn. Dit kan enkel aangetoond worden doordat 'reversibel' een productoptie is die niet voorzien werd in de warmtepomp of de warmtepomp standaard niet reversibel is;
c) in afwijking van 2°, b) en voor investeringen met eindfactuur vanaf 1 juli 2022, mag de warmtepomp gebruikt worden voor actieve koeling als voor het gebouw waar de warmtepomp wordt geplaatst op de datum van de premieaanvraag een fotovoltaïsche installatie is aangemeld bij Fluvius en de nieuw geplaatste warmtepomp inclusief eventuele geïntegreerde weerstandsverwarming voor legionellabescherming de enige centrale verwarming is voor de premiewoning, woongebouw, collectief woongebouw of nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw of een ander gebouw;
d) als de warmtepomp wordt geplaatst in een premiewoning of nieuwe premiewoning, moet de warmtepomp beschikken over een minimaal Europees productlabel, zoals bepaald in bijlage 1 bij dit besluit;
e) als de warmtepomp wordt geplaatst in een ander gebouw dan een premiewoning, woongebouw, collectief woongebouw of nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw moet de warmtepomp voldoen aan de minimale energie-efficiëntie eisen, zoals bepaald in bijlage 2 bij dit besluit;
f) de warmteafgifte moet gebeuren via een systeem met een maximale afgiftetemperatuur van 55° C;
g) de persoon die de kwaliteitsvolle uitvoering van de installatie valideert moet beschikken over een certificaat van bekwaamheid, vermeld in artikel 8.5.1, § 1, 6° of 7° van het Energiebesluit van 19 november 2010;
h) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7° van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de warmtepomp werd geplaatst;
2) kostprijs van het materiaal en de plaatsing van de warmtepomp;
3) de soort, het merk en het type van de geplaatste warmtepomp;
4) het thermisch vermogen van de geplaatste warmtepomp;
5) in geval van elektrische warmtepompen: het elektrisch compressorvermogen;
6) in geval van gaswarmtepompen: het geïnstalleerd gasvermogen;
7) voor lucht-waterwarmtepompen: een verklaring dat de warmtepomp de enige centrale verwarming is voor het gebouw;
8) voor warmtepompen geplaatst in een bestaande premiewoning of nieuwe premiewoning: het Europees productlabel, vermeld in bijlage 1 bij dit besluit;
9) voor warmtepompen geplaatst in andere gebouwen dan premiewoningen, woongebouwen, collectieve woongebouwen of nieuwe premiewoningen, nieuwe woongebouwen of nieuwe collectieve woongebouwen: een bewijs van de minimale energie-efficiëntie, vermeld in bijlage 2 bij dit besluit;
10) het certificeringsnummer van de persoon die de kwaliteitsvolle uitvoering van de installatie valideert, vermeld op het certificaat van bekwaamheid, vermeld in artikel 8.5.1, § 1, 6° of 7° van het Energiebesluit van 19 november 2010;
11) in voorkomend geval: de technische fiche waarop wordt aangetoond dat de actieve koelfunctie onmogelijk is voor het geplaatste toestel of combinatie van het geplaatste toestel met standaard productoptie om de koelfunctie onomkeerbaar uit te schakelen, in het geval het gebouw niet beschikt over een fotovoltaïsche installatie of de warmtepomp niet de enige centrale verwarming voor het gebouw is;
```

