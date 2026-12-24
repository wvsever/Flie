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
  "seconds": 13.3,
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

## lk-0271c6df-04f6-4219-82e5-e9bf71922bf7

- inputSha256: `ffc0a2f7efc86f91643131b753249a83ea649c68dda3f5668c2c6d457cdcc18c`
- dependencyDigests: `{}`
- passages: cao-deposit-notice-2026-04-23/p-664e6f1c5e1c55e1c0fab0b9 (context), cao-deposit-notice-2026-04-23/p-9320b1da518dc0c7b8915b98 (cited), cao-deposit-notice-2026-04-23/p-a231cf63d9211762fbeb98bd (context), pc124-cao-2026-02-05-social-peace/p-e97abfaf526468ee4480dc5e (cited), pc124-cao-2026-02-05-social-peace/p-bbb2d0c5714f3d927b963c99 (cited), pc124-cao-2026-02-05-social-peace/p-b01f81f600a88d1dd63df66f (context), pc124-cao-2026-02-05-social-peace/p-52b0028366bb252bb9a98e3b (cited), pc124-cao-2026-02-05-social-peace/p-3ee5d6944102477192341f1e (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-0271c6df-04f6-4219-82e5-e9bf71922bf7","kind":"reference","title":"PC 124 deposit notice (2026) identifies social-peace agreement 199117, a fixed-term agreement that applies from 1 January 2025 and ends on 31 December 2026","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"cao-deposit-notice-2026-04-23","passageId":"p-9320b1da518dc0c7b8915b98","quote":"PARITAIR COMITE VOOR HET BOUWBEDRIJF\nCollectieve arbeidsovereenkomst gesloten op 05/02/2026, neergelegd op 26/02/2026 en geregistreerd op 07/04/2026.\n- onderwerp : Sociale vrede\n- opheffing van overeenkomst nummer 181684 van 26/06/2023\n- geldigheidsduur : van 01/01/2025 tot 31/12/2026\n- registratienummer : 199117/CO/1240000."},{"id":"e2","sourceId":"pc124-cao-2026-02-05-social-peace","passageId":"p-e97abfaf526468ee4480dc5e","quote":"Neerlegging-Dépôt: 26/02/2026\nRegist.-Enregistr.: 07/04/2026"},{"id":"e3","sourceId":"pc124-cao-2026-02-05-social-peace","passageId":"p-bbb2d0c5714f3d927b963c99","quote":"Artikel2. Gedurende een periode die verstrijkt Article 2. Pendant une période venant à\nop 31 december 2026, ontzeggen de expiration le 31 décembre 2026, les parties\nondertekenende partijen zich iedere actie signataires s'interdisent toute action menée en\nbuiten het paritair comité teneinde de dehors de la commission paritaire visant à\ncollectieve arbeidsovereenkomsten afgesloten modifier les conventions collectives de travail\nin het paritair comité te wijzigen."},{"id":"e4","sourceId":"pc124-cao-2026-02-05-social-peace","passageId":"p-52b0028366bb252bb9a98e3b","quote":"Ze treedt in werking op 1 januari 2025 en entre en vigueur le 1er janvier 2025 et expire le 31\nverstrijkt op 31 december 2026."},{"id":"e5","sourceId":"pc124-cao-2026-02-05-social-peace","passageId":"p-3ee5d6944102477192341f1e","quote":"Deze collectieve arbeidsovereenkomst heft Cette convention collective de travail abroge la\nvanaf 1 januari 2025 de collectieve arbeids- convention collective de travail du 26 juin 2023\novereenkomst van 26 juni 2023 betreffende de relative à la paix sociale (numéro\nsociale vrede (registratienummer 181684/ d'enregistrement 181684/ CO/124) à partir du\nCO/124) op."},{"id":"e6","sourceId":"pc124-cao-2026-02-05-social-peace","passageId":"p-bbb2d0c5714f3d927b963c99","quote":"Artikel 1. Deze collectieve arbeidsovereen- Article 1er• Cette convention collective de\nkomst is van toepassing op: travail s'applique:\na) De werkgevers van de ondernemingen die a) Aux employeurs des entreprises\nonder het Paritair Comité voor het ressortissant à la Commission Paritaire de\nBouwbed rijf ressorteren en de la Construction et aux organisations\nrepresentatieve werkgeversorganisaties die représentatives d'employeurs siégeant au\nin het Paritair Comité voor het Bouwbedrijf sein de la Commission paritaire de la\nzetelen; Construction;\nb) De arbeiders tewerkgesteld door de b) Aux ouvriers occupés par les entreprises\nondernemingen die onder het Paritair ressortissant à la Commission Paritaire de\nComité voor het Bouwbedrijf ressorteren en la Construction et aux organisations\nde representatieve werknemers- représentatives de travailleurs siégeant au\norganisaties die in het Paritair Comité voor sein de la Commission paritaire de la\nhet Bouwbedrijf zetelen. Construction."},{"id":"e7","sourceId":"pc124-cao-2026-02-05-social-peace","passageId":"p-52b0028366bb252bb9a98e3b","quote":"Ze treedt in werking op 1 januari 2025"},{"id":"e8","sourceId":"pc124-cao-2026-02-05-social-peace","passageId":"p-52b0028366bb252bb9a98e3b","quote":"verstrijkt op 31 december 2026."}],"actor":{"text":"PC 124 joint committee for the construction industry.","evidenceIds":["e1"]},"action":{"text":"The notice identifies agreement 199117 of 5 February 2026 on social peace, repealing 181684 of 26 June 2023. The archived text of the agreement confirms it: until 31 December 2026 the signatory parties refrain from any action outside the joint committee aimed at changing the collective agreements concluded in it (art. 2), and it repeals agreement 181684 from 1 January 2025.","evidenceIds":["e1","e3","e5"]},"conditions":[{"text":"Scope (art. 1): employers of undertakings under the Joint Committee for the Construction Industry and the representative employers' organisations sitting in it, and the workers employed by those undertakings and the representative workers' organisations sitting in it.","evidenceIds":["e6"]}],"timing":[{"text":"Valid 1 January 2025 to 31 December 2026 (retroactive start relative to the conclusion date); the agreement text (art. 5) states it is concluded for a fixed term, enters into force on 1 January 2025 and expires on 31 December 2026. Deposited 26 February 2026, registered 7 April 2026.","evidenceIds":["e1","e2","e4"]}],"limitations":["Research package rq-8cc5dd3e200b6facd4a75d2139e8c229; Belgian Official Gazette notice of 23 April 2026 (NUMAC 2026201144, per the source manifest) listing deposited collective agreements under art. 25 of the Act of 5 December 1968. A deposit notice (CAO deposit notice) records subject, dates, scope and registration number; it is not the text of the collective agreement.","Whether the agreement is generally binding by royal decree, later amendments and current applicability are unverified; no binding royal decree for 199117 is archived. Under art. 26 of the 1968 Act normative clauses of a joint-committee agreement apply 15 days after the notice (not verified for this entry).","Social-peace clauses bind the organisations: art. 1 names PC 124 employers and workers as well as the representative organisations, but the art. 2 undertaking is given by the signatory parties; no direct payroll effect researched.","Update 2026-12-10: the text of agreement 199117 is now archived (pc124-cao-2026-02-05-social-peace, bilingual FOD WASO PDF); evidence e2-e6 quote its deposit and registration stamp, art. 2, art. 5 and the repeal of 181684. It confirms the notice's subject, dates and validity, so the earlier limitation that the full content was unverified no longer applies; the binding status is still not archived.","No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e7","e1"],"note":"Art. 5 of the agreement and the deposit notice: in force from 1 January 2025, although it was concluded on 5 February 2026. This is the start under the agreement itself; general binding force was not checked."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e8","e1","e3"],"note":"Exclusive. Art. 5: concluded for a fixed term, expires on 31 December 2026. No successor or extension is archived."},"verifiedOn":"2026-12-24"}}
```

## lk-0b74a1da-3ade-4dc6-914c-f42eb924b493

- inputSha256: `4ffa2ae2e4edf6d8a1860c8c78861c281df3f119f9257395470d4557dca9ae5c`
- dependencyDigests: `{}`
- passages: chamber-55-3697-010/p-9e57f9c0d5395d24ade267b0 (cited), chamber-55-3697-010/p-70254f8d67756d2787036707 (cited), chamber-55-3697-010/p-20f2da8c0898cedacc334a63 (context), chamber-55-3697-010/p-13c703deb02a8b788fd7a325 (context), chamber-55-3697-010/p-235750abc91642c022a11f6c (cited), chamber-55-3697-010/p-f074b874c5ac6b2294b36c8b (context), chamber-55-3697-010/p-5120472ffe190183744f2aba (context), chamber-55-3697-010/p-00e8c29a2fda19eec1736da6 (context), chamber-55-3697-010/p-a3883239461c3b1c952b8288 (cited), chamber-55-3697-010/p-63b169359d11cbfbcdf0eac7 (context), royal-decree-38-1967/p-a8382f1f93e77579d87b517e (context), royal-decree-38-1967/p-b318df032fa7a5a808cf9e5c (cited), royal-decree-38-1967/p-d12402609870d65fa559f543 (cited), royal-decree-38-1967/p-692043f80134e76e962c7885 (context), royal-decree-38-1967/p-2568cc1f49a6be9966f4b97e (cited), royal-decree-38-1967/p-598ed73ca5f65638c93131da (cited), royal-decree-38-1967/p-14a69a76698aa81f86c18665 (context), royal-decree-38-1967/p-d1fd1bc5f33efbce48d7361d (cited), royal-decree-38-1967/p-216aaa164670f6e799492f67 (context), rsvz-withholding/p-3affbc604c201fc2c9a6870d (context), rsvz-withholding/p-fc4f6ce8d1e9452c02bf26cd (cited), rsvz-withholding/p-afb09957dc88331aaa99ce81 (context), rsvz-withholding/p-c3fc03a5300664c21c6d5630 (context), rsvz-withholding/p-1240245f018e3618a0ddb72c (cited), rsvz-withholding/p-9bddda8c5a96cc9e748a5eaf (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0b74a1da-3ade-4dc6-914c-f42eb924b493","kind":"financial","title":"RSVZ withholding (royal decree no. 38, art. 15/1): principals and contractors withhold 15% of the amount owed excluding VAT when the payee has self-employed social debts; the adopted threshold is EUR 558.55, indexed (EUR 2,647.00 for 2026 per RSVZ), not the EUR 2,500 of the 2023 committee report","actor":{"text":"Principal paying a contractor, or contractor paying a subcontractor, for works within art. 30bis, § 1, 1°, a), of the Act of 27 June 1969. The committee report (preparatory work, not law) speaks of clients, contractors and subcontractors.","evidenceIds":["e13","e15","e16","e4","e8","e11","e12"]},"action":{"text":"At the payment, withhold 15% of the amount owed excluding VAT and pay it to RSVZ/INASTI. The committee report (preparatory work, not law) described this as paying 15% of the invoice to INASTI before paying the remaining amount to the enterprise.","evidenceIds":["e14","e15","e5","e6"]},"conditions":[{"text":"At the moment of payment it is established from the public database that the contractor or subcontractor has social debts. Debts whose sum does not exceed EUR 558.55, indexed each 1 January, do not count as social debts.","evidenceIds":["e13","e15","e17","e18"]},{"text":"Preparatory work, not law: the committee report and the minister spoke of social debts above EUR 2,500. The adopted text does not contain that amount; do not use it.","evidenceIds":["e1","e2","e3","e7","e9","e18"]},{"text":"Preparatory work, not law: the minister presents the obligation as organised by analogy with the existing withholding for RSZ/ONSS debts.","evidenceIds":["e10"]}],"exceptions":[{"text":"Does not apply to a principal who is a natural person and has the works carried out exclusively for private purposes (art. 15/1, § 7).","evidenceIds":["e19"]}],"timing":[{"text":"The withholding is made at the payment itself.","evidenceIds":["e14","e15"]},{"text":"Art. 15/1 is in force from 1 July 2024 according to the Justel note. RSVZ guidance (not law) says the withholding applies from 30 October 2026.","evidenceIds":["e20","e22"]}],"quantities":[{"text":"Withholding rate: 15% of the amount owed, excluding VAT.","evidenceIds":["e14","e15"]},{"text":"Threshold in the adopted text: EUR 558.55, linked to the index of art. 14, § 1, and adjusted each 1 January. RSVZ guidance (not law) gives EUR 2,647.00 for reference year 2026; that figure holds for 2026 only.","evidenceIds":["e18","e21"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","The committee report (Chamber DOC 55 3697/010, 14 December 2023, Social Affairs committee, on arts. 65-81 of the draft Programme Act) is preparatory work, not law. The claims now rest on the adopted art. 15/1 of royal decree no. 38 (inserted by the Programme Act of 22 December 2023, art. 65); the report is quoted only as history.","The report does not set out the VAT basis, the works covered or the moment the debt is assessed; the claims take these from the adopted art. 15/1. The procedure before a (sub)contractor is listed in the public database (art. 15/1, § 4) is in separate records.","A committee member proposed that clients should also be jointly and severally liable (p-75436baed82338201ac0123a); the report does not present that as part of the bill.","What the report says about co-ownership syndics is in a separate proposition.","Construction and cleaning sector restriction: see the separate proposition on sectoral scope.","Contradiction: the EUR 2,500 threshold recorded in the committee report is not the amount in the enacted text. Cross-check 2026-12-08: royal-decree-38-1967 (Justel consolidation to amendments published by 1 June 2026, copy dated 9 June 2026) art. 15/1, § 1, 5° (passages p-2568cc1f49a6be9966f4b97e, p-598ed73ca5f65638c93131da) still excludes social debts whose sum does not exceed EUR 558.55, linked to the art. 14, § 1 index and adjusted each 1 January, and lets the King raise that amount to at most EUR 5,000. RSVZ guidance (rsvz-withholding p-fc4f6ce8d1e9452c02bf26cd; rsvz-withholding-press-release-2026-09-28 p-9821f76d7f3ab432c9559aba) gives EUR 2,647.00 for 2026. The ratio 2,647/558.55 (about 4.739) equals the ratio of the 2026 fine cap 10,578.23 to the statutory 2,232.14, which suggests both guidance figures are the statutory base amounts times one index coefficient. Correction 2026-12-08: the coefficient is archived (rsvz-index-royal-decree-2025-11-25, see the index cross-check line); no royal decree using the King's power to raise the threshold was found in the archive. Current force not certified.","Cross-check 2026-12-08: royal-decree-38-1967 (Justel consolidation to amendments published by 1 June 2026, copy dated 9 June 2026) art. 15/1, § 6 (passage p-b318df032fa7a5a808cf9e5c) sets the base at 15% of the amount owed excluding VAT, for art. 30bis, § 1, 1°, a) works; art. 15/1 contains no joint and several liability of the principal; the sanction is art. 17bis, § 1quinquies (p-480d18105e50960318975559). Current force not certified.","Cross-check 2026-12-08: rsvz-index-royal-decree-2025-11-25 (royal decree of 25 November 2025, Belgian Official Gazette 5 December 2025, in force 1 January 2026; title p-a1ccda9c0691cabdda4fbbec, art. 2 p-cb7f929800f8beb7018a62ca) art. 1, 2° (p-81cb17e8ca081ab0a73e28b2) sets the fraction of royal decree no. 38 art. 14, § 1 for the contributions due for 2026 at 676.50/142.75 (about 4.73905). royal-decree-38-1967 art. 14, § 1 (p-c52c3e95f94f083526d91b76) ties its amounts to index 142.75 and multiplies them each year by that fraction; art. 15/1, § 1, 5° (p-598ed73ca5f65638c93131da) and art. 17bis, § 1quinquies (p-480d18105e50960318975559) link EUR 558.55 and EUR 2,232.14 to the art. 14, § 1 index and adjust them each 1 January. EUR 558.55 × 676.50/142.75 = EUR 2,646.9988 (EUR 2,647.00 rounded) and EUR 2,232.14 × 676.50/142.75 = EUR 10,578.2326 (EUR 10,578.23 rounded), which are the RSVZ guidance figures for 2026. The index decree names only arts. 11 and 14 of royal decree no. 38, not arts. 15/1 or 17bis, and no archived text states the rounding; that this fraction is the coefficient for these two amounts follows from the 'gekoppeld aan het indexcijfer bedoeld in artikel 14, § 1' wording and is confirmed by the arithmetic and the guidance. The fraction covers 2026 only; each later year needs its own decree. Current force not certified.","Cross-check 2026-12-08: two private-sector sources repeat the RSVZ guidance figure of EUR 2,647.00 for 2026: dlpa-withholding-self-employed-2026-10-01 (p-234261845802ecc2b5a7d0f5) and securex-withholding-construction-cleaning-faq (p-85b28a80085a7b6b10d7bf4c, 'referentiejaar 2026'). They are commentary, not law, and carry less weight than the RSVZ guidance and the index computation recorded here; they confirm but do not establish the figure.","Contradiction: dlpa-withholding-self-employed-2026-10-01 (p-a1c29d4f3fec3af9eb3cc400, p-7c1d5dff22339172a4742dfb) says a principal that does not apply the RSVZ withholding can also be held liable for the (sub)contractor's debts, whereas royal-decree-38-1967 art. 15/1 (p-2568cc1f49a6be9966f4b97e to p-d1fd1bc5f33efbce48d7361d) contains no joint liability of the principal and art. 17bis, § 1quinquies (p-480d18105e50960318975559) provides only the fine. No archived text found supports DLPA's statement; it is private commentary and does not override the law text.","Cross-check 2026-12-08: liantis-rsvz-withholding (Liantis social insurance fund page; guidance, not law; p-ad29a8559e24bac338d3da2c) says a (sub)contractor shows red in 'Check Inhoudingsplicht' when its social debts exceed a set amount, EUR 2,647 in 2026. oeccbb-inasti-withholding-2026-10-26 (OECCBB article of 26 October 2026; guidance, not law; p-30d77c2f99fc61e4d60d94c2) cites INASTI for EUR 2,647 for reference year 2026, says the draft decree put to the General Management Committee for the social status of the self-employed (opinion 2024/03) expressed it as EUR 558.55 at index 142.75, a little over EUR 2,500 in 2024, and that the amount published for the year of payment applies rather than a recalculation from the index. Both match the RSVZ guidance and the index computation recorded above. OECCBB treats EUR 558.55 as a draft-decree figure that is not the normative basis, whereas the archived art. 15/1, § 1, 5° itself states EUR 558.55 (royal-decree-38-1967 p-598ed73ca5f65638c93131da); the archived law text governs. Current force not certified.","Cross-check 2026-12-08: oeccbb-inasti-withholding-2026-10-26 (guidance, not law; p-30d77c2f99fc61e4d60d94c2) puts EUR 558.55 at index 142.75 at a little over EUR 2,500 in 2024, which explains the committee report's EUR 2,500 as roughly the indexed value of the statutory EUR 558.55 at that time. The report and the enacted text may therefore state the same threshold at different index levels; the literal amounts still differ, as the contradiction line says."],"jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"chamber-55-3697-010","passageId":"p-70254f8d67756d2787036707","quote":"Concrètement, il y aura une retenue sur facture lorsque"},{"id":"e2","sourceId":"chamber-55-3697-010","passageId":"p-70254f8d67756d2787036707","quote":"l’entreprise émettant la facture présente des dettes"},{"id":"e3","sourceId":"chamber-55-3697-010","passageId":"p-70254f8d67756d2787036707","quote":"sociales supérieures à 2.500 euros."},{"id":"e4","sourceId":"chamber-55-3697-010","passageId":"p-70254f8d67756d2787036707","quote":"Concrètement, dans ce cas, l’entreprise donneuse"},{"id":"e5","sourceId":"chamber-55-3697-010","passageId":"p-70254f8d67756d2787036707","quote":"d’ordre devra verser 15 % de la facture à l’INASTI avant"},{"id":"e6","sourceId":"chamber-55-3697-010","passageId":"p-70254f8d67756d2787036707","quote":"de payer le montant restant à l’entreprise auprès de"},{"id":"e7","sourceId":"chamber-55-3697-010","passageId":"p-235750abc91642c022a11f6c","quote":"La troisième mesure en projet porte sur l’instauration"},{"id":"e8","sourceId":"chamber-55-3697-010","passageId":"p-235750abc91642c022a11f6c","quote":"au donneur d’ordre dès que l’entreprise émettant la facture"},{"id":"e9","sourceId":"chamber-55-3697-010","passageId":"p-235750abc91642c022a11f6c","quote":"présente des dettes sociales supérieures à 2500 euros."},{"id":"e10","sourceId":"chamber-55-3697-010","passageId":"p-9e57f9c0d5395d24ade267b0","quote":"analogie avec ce qui existe pour les dettes ONSS. Ainsi,"},{"id":"e11","sourceId":"chamber-55-3697-010","passageId":"p-a3883239461c3b1c952b8288","quote":"rables à l’obligation de retenue à charge des donneurs"},{"id":"e12","sourceId":"chamber-55-3697-010","passageId":"p-a3883239461c3b1c952b8288","quote":"d’ordre, entrepreneurs et sous-traitants et à la mise en"},{"id":"e13","sourceId":"royal-decree-38-1967","passageId":"p-b318df032fa7a5a808cf9e5c","quote":"De opdrachtgever die voor de in § 1 vermelde werken een deel of het geheel van de prijs betaalt aan een\naannemer van wie, op het ogenblik van de betaling, werd vastgesteld"},{"id":"e14","sourceId":"royal-decree-38-1967","passageId":"p-b318df032fa7a5a808cf9e5c","quote":"is verplicht bij die betaling 15\npct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden\nen te storten aan het Rijksinstituut voor de sociale verzekeringen der zelfstandigen"},{"id":"e15","sourceId":"royal-decree-38-1967","passageId":"p-b318df032fa7a5a808cf9e5c","quote":"De aannemer die voor de in § 1 vermelde werken een deel of het geheel van de prijs betaalt aan een\nonderaannemer van wie, op het ogenblik van de betaling, werd vastgesteld, op basis van een voor het publiek\ntoegankelijke gegevensbank, dat hij sociale schulden heeft, is verplicht bij die betaling 15 pct. van het door hem\nverschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan het\nRijksinstituut"},{"id":"e16","sourceId":"royal-decree-38-1967","passageId":"p-2568cc1f49a6be9966f4b97e","quote":"1° werken: de werkzaamheden bedoeld in artikel 30bis, § 1, 1°, a), van de wet van 27 juni 1969"},{"id":"e17","sourceId":"royal-decree-38-1967","passageId":"p-2568cc1f49a6be9966f4b97e","quote":"Worden niet beschouwd als sociale schulden in de zin van dit artikel:"},{"id":"e18","sourceId":"royal-decree-38-1967","passageId":"p-598ed73ca5f65638c93131da","quote":"voor zover de som van deze bedragen niet meer bedraagt dan 558,55\neuro. Dit bedrag is gekoppeld aan het indexcijfer bedoeld in artikel 14, § 1, en wordt op 1 januari van ieder jaar\naangepast;"},{"id":"e19","sourceId":"royal-decree-38-1967","passageId":"p-d12402609870d65fa559f543","quote":"Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in § 1 vermelde werken\nuitsluitend voor privédoeleinden laat uitvoeren."},{"id":"e20","sourceId":"royal-decree-38-1967","passageId":"p-d1fd1bc5f33efbce48d7361d","quote":"(1)<Ingevoegd bij W 2023-12-22/06, art. 65, 098; Inwerkingtreding : 01-07-2024>"},{"id":"e21","sourceId":"rsvz-withholding","passageId":"p-fc4f6ce8d1e9452c02bf26cd","quote":"vastgelegd op 2.647,00 euro voor het referentiejaar 2026"},{"id":"e22","sourceId":"rsvz-withholding","passageId":"p-1240245f018e3618a0ddb72c","quote":"De inhoudingsplicht in het sociaal statuut van de zelfstandigen zal van toepassing zijn vanaf 30 oktober 2026."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-07-01","evidenceIds":["e20"],"note":"Justel note: art. 15/1 inserted by the Programme Act of 22 December 2023, art. 65, in force 1 July 2024. The Programme Act of 30 May 2026, art. 142, replaced § 4 and the reference to the public database in § 6 from 11 June 2026; the rate, the threshold and the duty as stated here did not change. RSVZ guidance (not law) has the withholding applied from 30 October 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked. The indexed amount of EUR 2,647.00 is for 2026 only."},"verifiedOn":"2026-12-24"}}
```

## lk-0ee34613-8427-48ba-ae0b-81862d433e75

- inputSha256: `bacf04610be60977051a58bca5a3c06bb1f2bd53276f2bf5bc5fe74272e4aa2c`
- dependencyDigests: `{}`
- passages: chamber-55-3697-016/p-b223dacd6b7e46c67c270684 (context), chamber-55-3697-016/p-cdec6696ebc62bbdb6173b2d (cited), chamber-55-3697-016/p-2e60bab5c3b5db118f668fcc (cited), chamber-55-3697-016/p-76507b6c100c14bee1d42397 (context), chamber-55-3697-016/p-a4b9c33c995ecc837034a201 (cited), chamber-55-3697-016/p-4ffbb7c5708966e81673bb9b (cited), chamber-55-3697-016/p-59626ab04e7a7dee8ad78758 (cited), chamber-55-3697-016/p-eebb2322823bcf68f99d07f6 (cited), chamber-55-3697-016/p-f6a018c5fe9254a43e64c16f (cited), chamber-55-3697-016/p-f8c9e858b752d905b5de94bd (context), chamber-55-3697-016/p-23de368e6126f0c45a73ff37 (context), programme-act-2023-12-22/p-4f881a95c47e52bae2f5cbab (context), programme-act-2023-12-22/p-2f60489d86e2dd052591fb51 (cited), programme-act-2023-12-22/p-8143d1ede4506f37b66e30ed (cited), programme-act-2023-12-22/p-208acd46ffd21d473da3ab4b (cited), programme-act-2023-12-22/p-92bfd43962a6ffc6103dbe44 (context), programme-act-2026/p-ee86aeb44c9eb9e31552bd03 (context), programme-act-2026/p-f22df4f7e7459a81c7caffbb (cited), programme-act-2026/p-827740c8739e22977acf1fae (cited), programme-act-2026/p-2e4f8b45a5558ad840c3b83c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0ee34613-8427-48ba-ae0b-81862d433e75","kind":"financial","title":"Work bonus from 1 April 2024 to 31 December 2027 (Act of 20 December 1999, art. 2, as amended by the Programme Act of 22 December 2023, art. 179): parts A and B, with wage thresholds of 157.6814%, 131.5328% and 103% of the guaranteed average minimum monthly income; two percentages change on 1 January 2028","actor":{"text":"Employer applying the work bonus reduction of personal social security contributions for low-paid employees (Act of 20 December 1999, art. 2, as amended by art. 179 of the Programme Act of 22 December 2023).","evidenceIds":["e1","e11"]},"action":{"text":"For full-time employees with full performance, calculate the work bonus in two parts: part A tapers from a maximum (set by royal decree, times 1.08 for manual workers) to zero between S1bis and S2; part B tapers from a maximum (times 1.08 for manual workers) to zero between S1 and S1bis; both are 0 euros above the respective upper threshold.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e11","e15","e13","e14","e16","e17","e18"]},"conditions":[{"text":"Thresholds until 31 December 2027: S2 = guaranteed average minimum monthly income applicable on 1 April 2022 x 157.6814%, indexed from that date; S1bis = average minimum monthly income x 131.5328%; S1 = average minimum monthly income x 103%.","evidenceIds":["e2","e4","e6","e12","e13","e17","e25"]},{"text":"Average minimum monthly income is defined by reference to article 3 of national CAO no. 43 of 2 May 1988.","evidenceIds":["e10","e19"]}],"exceptions":[{"text":"The King may by deliberated royal decree change the salary ceilings and the reduction amounts, for all or certain groups of workers, and defines remuneration and monthly remuneration.","evidenceIds":["e9","e20","e21"]}],"timing":[{"text":"In force from 1 April 2024 (Programme Act of 22 December 2023, art. 180).","evidenceIds":["e8","e22"]},{"text":"From 1 January 2028 (Programme Act of 30 May 2026, arts. 101 and 102) S2 becomes the average minimum monthly income x 156.9662%, without the link to 1 April 2022, and S1bis x 132.1751%. Art. 101 does not change S1 or the division into parts A and B.","evidenceIds":["e23","e24","e25"]}],"quantities":[{"text":"Manual-worker multiplier 1.08; rounding to two decimals with 0.005 rounded up; percentages 157.6814%, 131.5328% and 103% (the first two until 31 December 2027).","evidenceIds":["e3","e2","e4","e6","e12","e13","e17","e25"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Evidence e1 to e10 is DOC 55 3697/016, the draft Programme Act text (2023-2024 session), i.e. preparatory works, not the act itself; the claims now also quote the adopted text. The adopted Programme Act of 22 December 2023 is archived as programme-act-2023-12-22 (Justel Dutch text, text updated to 2 July 2026); its art. 179 (p-2f60489d86e2dd052591fb51, p-8143d1ede4506f37b66e30ed) has the bill's wording (parts A and B, 157.6814, 131.5328 and 103 pct., factor 1.08), in force 1 April 2024 (art. 180, p-208acd46ffd21d473da3ab4b). Current force not certified.","Maximum amounts are left to royal decree; no implementing royal decree under the Act of 20 December 1999 and no RSZ/ONSS instruction on the work bonus was found in the archive (search for 'werkbonus'). The calculation is normally done by the payroll provider; Flie should not compute it without a validated source.","Later amendment: programme-act-2026 art. 101 (p-f22df4f7e7459a81c7caffbb) replaces the S2 definition by 'average minimum monthly income multiplied by 156.9662 pct.' (dropping the reference to 1 April 2022 and its indexation) and the S1bis percentage 131.5328 by 132.1751, in force 1 January 2028 (art. 102, p-827740c8739e22977acf1fae). Current force not certified.","Whether a royal decree has changed the wage thresholds or the reduction since 1 April 2024 is unknown: the consolidated Act of 20 December 1999 and its royal decrees are not archived."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"chamber-55-3697-016","passageId":"p-cdec6696ebc62bbdb6173b2d","quote":"un volet A et un volet B"},{"id":"e2","sourceId":"chamber-55-3697-016","passageId":"p-2e60bab5c3b5db118f668fcc","quote":"multiplié par 157,6814 pourcents"},{"id":"e3","sourceId":"chamber-55-3697-016","passageId":"p-2e60bab5c3b5db118f668fcc","quote":"(fois 1,08 pour les travailleurs manuels)"},{"id":"e4","sourceId":"chamber-55-3697-016","passageId":"p-2e60bab5c3b5db118f668fcc","quote":"multiplié par 131,5328 pourcents."},{"id":"e5","sourceId":"chamber-55-3697-016","passageId":"p-a4b9c33c995ecc837034a201","quote":"Le volet B est calculé comme suit pour les"},{"id":"e6","sourceId":"chamber-55-3697-016","passageId":"p-4ffbb7c5708966e81673bb9b","quote":"multiplié par 103 pourcents."},{"id":"e7","sourceId":"chamber-55-3697-016","passageId":"p-a4b9c33c995ecc837034a201","quote":"est supérieure à S1bis: 0 euros."},{"id":"e8","sourceId":"chamber-55-3697-016","passageId":"p-f6a018c5fe9254a43e64c16f","quote":"Le présent chapitre entre en vigueur le 1er avril 2024."},{"id":"e9","sourceId":"chamber-55-3697-016","passageId":"p-eebb2322823bcf68f99d07f6","quote":"les montants des plafonds salariaux et de la réduction"},{"id":"e10","sourceId":"chamber-55-3697-016","passageId":"p-59626ab04e7a7dee8ad78758","quote":"mensuel moyen visé par l’article 3 de la convention"},{"id":"e11","sourceId":"programme-act-2023-12-22","passageId":"p-2f60489d86e2dd052591fb51","quote":"worden de woorden \"opgedeeld in een luik A en een luik B\" ingevoegd tussen de woorden \"een werkbonus\" en de woorden \"onder de vorm van een vermindering\""},{"id":"e12","sourceId":"programme-act-2023-12-22","passageId":"p-2f60489d86e2dd052591fb51","quote":"S2 is gelijk aan het gemiddeld minimum maandinkomen geldend op 1 april 2022, vermenigvuldigd met 157,6814 procent en vanaf die datum aangepast aan de evolutie van het indexcijfer overeenkomstig artikel 2, § 2, derde lid, van deze wet."},{"id":"e13","sourceId":"programme-act-2023-12-22","passageId":"p-2f60489d86e2dd052591fb51","quote":"een maximaal door de Koning bij in Ministerraad overlegd besluit te bepalen bedrag, (maal 1,08 voor de handarbeiders), met afronding tot twee cijfers na de komma, waarbij 0,005 naar boven wordt afgerond.\nS1bis is gelijk aan het gemiddeld minimum maandinkomen, vermenigvuldigd met 131,5328 procent."},{"id":"e14","sourceId":"programme-act-2023-12-22","passageId":"p-2f60489d86e2dd052591fb51","quote":"voor de werknemers met een maandelijks loon groter dan S1bis en kleiner dan of gelijk aan S2, een bedrag dat proportioneel"},{"id":"e15","sourceId":"programme-act-2023-12-22","passageId":"p-2f60489d86e2dd052591fb51","quote":"a) voor de werknemers met een maandelijks loon groter dan S2: 0 euro."},{"id":"e16","sourceId":"programme-act-2023-12-22","passageId":"p-2f60489d86e2dd052591fb51","quote":"a) voor de werknemers met een maandelijks loon groter dan S1bis: 0 euro."},{"id":"e17","sourceId":"programme-act-2023-12-22","passageId":"p-2f60489d86e2dd052591fb51","quote":"met afronding tot twee cijfers na de komma, waarbij 0,005 naar boven wordt afgerond.\nS1 is gelijk aan het gemiddeld minimummaandinkomen, vermenigvuldigd met 103 procent."},{"id":"e18","sourceId":"programme-act-2023-12-22","passageId":"p-2f60489d86e2dd052591fb51","quote":"voor de werknemers met een maandelijks loon groter dan S1 en kleiner dan of gelijk aan dan S1bis, een bedrag dat proportioneel"},{"id":"e19","sourceId":"programme-act-2023-12-22","passageId":"p-8143d1ede4506f37b66e30ed","quote":"het gemiddeld minimum maandinkomen zoals bepaald in artikel 3 van de collectieve arbeidsovereenkomst nr. 43 van 2 mei 1988"},{"id":"e20","sourceId":"programme-act-2023-12-22","passageId":"p-8143d1ede4506f37b66e30ed","quote":"Hij kan bij een in Ministerraad overlegd besluit (voor alle of voor sommige groepen van werknemers) de bedragen van de loongrenzen en de bijdragevermindering, bedoeld in § 1, § 1/1 en § 1/2 wijzigen."},{"id":"e21","sourceId":"programme-act-2023-12-22","passageId":"p-8143d1ede4506f37b66e30ed","quote":"De Koning bepaalt bij een in Ministerraad overlegd besluit wat men verstaat onder loon, onder maandloon"},{"id":"e22","sourceId":"programme-act-2023-12-22","passageId":"p-208acd46ffd21d473da3ab4b","quote":"Dit hoofdstuk treedt in werking op 1 april 2024."},{"id":"e23","sourceId":"programme-act-2026","passageId":"p-f22df4f7e7459a81c7caffbb","quote":"vervangen door de woorden \"vermenigvuldigd met 156,9662 procent\""},{"id":"e24","sourceId":"programme-act-2026","passageId":"p-f22df4f7e7459a81c7caffbb","quote":"in de bepaling onder b) wordt het getal \"131,5328\" vervangen door het getal \"132,1751\"."},{"id":"e25","sourceId":"programme-act-2026","passageId":"p-827740c8739e22977acf1fae","quote":"Artikel 101 treedt in werking op 1 januari 2028."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-04-01","evidenceIds":["e22"],"note":"Programme Act of 22 December 2023, art. 180: the work bonus chapter is in force from 1 April 2024."},"applicationUntil":{"status":"KNOWN","value":"2028-01-01","evidenceIds":["e23","e24","e25"],"note":"Exclusive, for the thresholds S2 and S1bis as stated here: arts. 101 and 102 of the Programme Act of 30 May 2026 replace their percentages from 1 January 2028. Parts A and B themselves continue with the new percentages."},"verifiedOn":"2026-12-24"}}
```

## lk-1c2af622-6ad3-4ee2-baf2-0b62adfb314c

- inputSha256: `1e7d365ba71b71f5bf802309c940fed03fe4c225e10610314645ebfe1cb1dcc1`
- dependencyDigests: `{}`
- passages: rsvz-index-royal-decree-2025-11-25/p-36536957895e4e7b599e5155 (context), rsvz-index-royal-decree-2025-11-25/p-81cb17e8ca081ab0a73e28b2 (cited), rsvz-index-royal-decree-2025-11-25/p-cb7f929800f8beb7018a62ca (cited), rsvz-index-royal-decree-2025-11-25/p-0efdaa1f225394d0a34901c7 (context), royal-decree-38-1967/p-c60dc189dfb88b64912cfc3d (context), royal-decree-38-1967/p-c52c3e95f94f083526d91b76 (cited), royal-decree-38-1967/p-1840598dd2c9adf71bd16672 (context), royal-decree-38-1967/p-2568cc1f49a6be9966f4b97e (context), royal-decree-38-1967/p-598ed73ca5f65638c93131da (cited), royal-decree-38-1967/p-14a69a76698aa81f86c18665 (context), royal-decree-38-1967/p-4c6c87b18309417acc0e3a2c (context), royal-decree-38-1967/p-480d18105e50960318975559 (cited), royal-decree-38-1967/p-072f5b1e24ca60449d04edec (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1c2af622-6ad3-4ee2-baf2-0b62adfb314c","kind":"threshold","title":"Royal decree of 25 November 2025: index fractions for self-employed contributions due for the year 2026 only (art. 11 § 3: 676,50/630,85; art. 14 § 1: 676,50/142,75)","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"rsvz-index-royal-decree-2025-11-25","passageId":"p-81cb17e8ca081ab0a73e28b2","quote":"Met het oog op de berekening van de bijdragen verschuldigd voor het jaar 2026:"},{"id":"e2","sourceId":"rsvz-index-royal-decree-2025-11-25","passageId":"p-81cb17e8ca081ab0a73e28b2","quote":"vastgesteld op 676,50/630,85;"},{"id":"e3","sourceId":"rsvz-index-royal-decree-2025-11-25","passageId":"p-81cb17e8ca081ab0a73e28b2","quote":"wordt de breuk bedoeld in artikel 14, "},{"id":"e4","sourceId":"rsvz-index-royal-decree-2025-11-25","passageId":"p-81cb17e8ca081ab0a73e28b2","quote":"vastgesteld op 676,50/142,75."},{"id":"e5","sourceId":"rsvz-index-royal-decree-2025-11-25","passageId":"p-cb7f929800f8beb7018a62ca","quote":"Dit koninklijk besluit treedt in werking op 1 januari 2026."},{"id":"e6","sourceId":"royal-decree-38-1967","passageId":"p-c52c3e95f94f083526d91b76","quote":"zijn gebonden aan het indexcijfer der consumptieprijzen 142,75. Met\nhet oog op het innen der bijdragen voor een bepaald jaar, worden zij vermenigvuldigd met een breuk, die in het\nbegin van elk jaar door de Koning wordt vastgesteld. De noemer van deze breuk is 142,75;"},{"id":"e7","sourceId":"royal-decree-38-1967","passageId":"p-598ed73ca5f65638c93131da","quote":"Dit bedrag is gekoppeld aan het indexcijfer bedoeld in artikel 14, § 1, en wordt op 1 januari van ieder jaar\naangepast;"},{"id":"e8","sourceId":"royal-decree-38-1967","passageId":"p-480d18105e50960318975559","quote":"van 2.232,14 euro is gekoppeld aan het indexcijfer bedoeld in artikel 14, § 1, en wordt op 1 januari van ieder jaar\naangepast."}],"actor":{"text":"The King (royal decree of 25 November 2025), for the calculation of self-employed contributions due for 2026.","evidenceIds":["e1"]},"action":{"text":"For contributions due for the year 2026 only: sets the art. 11 § 3, third paragraph fraction of royal decree no. 38 at 676,50/630,85 and the art. 14 § 1 fraction at 676,50/142,75.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Background, not limited to 2026: under art. 14 § 1 the amounts it names are linked to consumer price index 142.75 and multiplied by a fraction that the King sets each year; the art. 15/1 debt threshold and the art. 17bis § 1quinquies fine cap are linked to the same art. 14 § 1 index and adjusted each 1 January (see lk-f4abdc05-40aa-4d7a-81c8-d9e8b702e9b9 and lk-3c5f00f2-d73f-4777-9e62-409b12f1bbc7).","evidenceIds":["e6","e7","e8"]}],"timing":[{"text":"In force 1 January 2026; applies to contributions due for 2026 only. Contributions due for 2027 need other fractions.","evidenceIds":["e1","e5","e6"]}],"quantities":[{"text":"For 2026: art. 11 § 3 fraction 676,50/630,85; art. 14 § 1 fraction 676,50/142,75.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Source: rsvz-index-royal-decree-2025-11-25 (Justel, numac 2025203558, published 5 December 2025, Dutch only); authentic Gazette text not compared. Royal decree no. 38 is read in the Justel consolidation to 1 June 2026.","Art. 15/1 and art. 17bis § 1quinquies link their amounts to the art. 14 § 1 index but give no formula or rounding rule of their own. As a consistency check only, 558.55 x 676.50/142.75 = 2,646.9988 (EUR 2,647.00) and 2,232.14 x 676.50/142.75 = 10,578.2326 (EUR 10,578.23), which are the 2026 figures in RSVZ guidance (rsvz-withholding p-fc4f6ce8d1e9452c02bf26cd and p-cad576cd9653848a9dc1675c). That the art. 14 § 1 fraction is the legal method for these amounts is not confirmed by the texts.","The art. 11 § 3 fraction concerns provisional contributions on income, not the RSVZ withholding amounts. Fractions for other years need their own decree; the one for 2027 is not archived. The 2026 fractions keep their use for contributions due for 2026 that are calculated or corrected later.","Research proposition only; empty arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and no executable rule."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e5"],"note":"Art. 2 of the royal decree of 25 November 2025."},"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e1","e5"],"note":"Contribution year 2026."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e1"],"note":"Exclusive end of the contribution year 2026: art. 1 sets the fractions only for contributions due for the year 2026. The decree has no repeal date, and later calculations for 2026 still use these fractions."},"verifiedOn":"2026-12-24"}}
```

## lk-3c5f00f2-d73f-4777-9e62-409b12f1bbc7

- inputSha256: `0a3ef79d4ed3f7175b281db6c324f5f39e991a73f03a6ca2945806d5c2257ac9`
- dependencyDigests: `{}`
- passages: inasti-withholding-fr/p-76fa335e298d15b4d7d190f3 (context), inasti-withholding-fr/p-9abccf9af6f20288f620af35 (cited), inasti-withholding-fr/p-9d1f1c72098520b1cefc4554 (context), embuild-antwerpen-rsvz-withholding-2026-10-30/p-80441ba2c5f1825b1d9f9567 (context), embuild-antwerpen-rsvz-withholding-2026-10-30/p-5b021e0f261028693e46417c (cited), embuild-antwerpen-rsvz-withholding-2026-10-30/p-c3d029fc6cad0cc67570d7b6 (context), royal-decree-38-1967/p-4c6c87b18309417acc0e3a2c (context), royal-decree-38-1967/p-480d18105e50960318975559 (cited), royal-decree-38-1967/p-072f5b1e24ca60449d04edec (cited), royal-decree-38-1967/p-a8382f1f93e77579d87b517e (context), royal-decree-38-1967/p-b318df032fa7a5a808cf9e5c (cited), royal-decree-38-1967/p-d12402609870d65fa559f543 (context), royal-decree-38-1967/p-2f2ee966dc507a7bc4fe10a6 (cited), royal-decree-38-1967/p-0f8b25bafad149baef83f111 (context), royal-decree-38-1967/p-1021c54531de4522bf34e157 (context), royal-decree-38-1967/p-18a048a20d4381df95883dd1 (cited), royal-decree-38-1967/p-a6871f1e056673b13f961a38 (context), rsvz-index-royal-decree-2025-11-25/p-36536957895e4e7b599e5155 (context), rsvz-index-royal-decree-2025-11-25/p-81cb17e8ca081ab0a73e28b2 (cited), rsvz-index-royal-decree-2025-11-25/p-cb7f929800f8beb7018a62ca (context), royal-decree-38-1967/p-c287c94742d6a704410f9234 (cited), royal-decree-38-1967/p-c86bfa37bb258569bb146e84 (context), royal-decree-38-1967/p-c9843e905de211d1e55aaaf6 (cited), royal-decree-38-1967/p-6f73017ee65383cf65a7c6d6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3c5f00f2-d73f-4777-9e62-409b12f1bbc7","kind":"financial","title":"RSVZ withholding sanction: administrative fine of the art. 15/1, § 6 amount (15% of the amount owed excluding VAT) per infringement, capped at EUR 2,232.14, indexed each 1 January (for 2026 only: EUR 10,578.23 per RSVZ guidance), and possible red status of the defaulting company","actor":{"text":"Principal or contractor that has not made the payment over required by art. 15/1, § 6 of royal decree no. 38 (the 15% withheld from the amount paid to a contractor or subcontractor with social debts), where the infringement has been established by a competent official of the RSVZ (INASTI supervises, per guidance).","evidenceIds":["e1","e5","e6"]},"action":{"text":"Is liable to an administrative fine of the amount referred to in art. 15/1, § 6 per established infringement, limited to the indexed cap (statute: 'loopt ... een administratieve geldboete ... op'; guidance: the fine 'peut être infligée'). Guidance only: the fine may in turn make the company show red in the Check withholding obligation service.","evidenceIds":["e2","e3","e5","e6"]},"timing":[{"text":"The possibility of imposing the fine must be notified at the latest within twelve months after the establishment of the infringement (art. 17ter, for the cases of art. 17bis, §§ 1ter, 1quater or 1quinquies).","evidenceIds":["e9","e10"]}],"quantities":[{"text":"Per established infringement: the amount referred to in art. 15/1, § 6 (15 pct. of the amount owed, excluding VAT), limited to EUR 2,232.14; that amount is linked to the index of art. 14, § 1 and adjusted each 1 January.","evidenceIds":["e5","e6"]},{"text":"Guidance wording: 15% of the total invoice amount, maximum EUR 10,578.23 from 1 January to 31 December 2026 only, indexed annually (INASTI page; Embuild item). The base 'total invoice amount' is the guidance's wording, not the statutory base (the amount owed excluding VAT); the EUR 10,578.23 cap is the indexed statutory EUR 2,232.14 for 2026 as published by RSVZ. From 1 January 2027 a new indexed amount applies, which is not in the archive.","evidenceIds":["e2","e4","e5","e11","e12"]},{"text":"Mitigating circumstances: the fine may be set below the art. 17bis, § 1quinquies amount, but not lower than 40 pct. of that amount.","evidenceIds":["e7"]},{"text":"Repetition within the year following notification of the decision imposing the § 1quinquies fine: a fine of double the amount referred to in art. 15/1, § 6 may be imposed; the passage states no cap for it.","evidenceIds":["e8"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","INASTI/RSVZ web page (French), administrative guidance, not law. It names the Programme Act of 22 December 2023 (arts. 65 to 78) and royal decree no. 38 of 27 July 1967 as sources; read art. 15/1 and art. 17bis of royal decree no. 38 and the implementing royal decree of 17 July 2024 before relying on any element.","Embuild Antwerpen news item of 30 October 2026: a trade federation's secondary commentary, not law and not an official administrative position.","Cross-check 2026-12-08: royal-decree-38-1967 (Justel consolidation to amendments published by 1 June 2026, copy dated 9 June 2026) art. 17bis, § 1quinquies (passage p-480d18105e50960318975559) sets the fine for not transferring the withholding at the amount referred to in art. 15/1, § 6 (15% of the amount owed, excluding VAT) per infringement, capped at EUR 2,232.14 linked to the art. 14, § 1 index; § 2 (p-072f5b1e24ca60449d04edec) allows a reduction to 40% for mitigating circumstances; § 2/1 (p-2f2ee966dc507a7bc4fe10a6) allows double the § 6 amount on repetition within a year. RSVZ guidance (rsvz-withholding p-cad576cd9653848a9dc1675c) states a cap of EUR 10,578.23 for 2026; 10,578.23/2,232.14 is about 4.739, the same ratio as the 2026 threshold to EUR 558.55, consistent with indexation of the statutory base amount. Correction 2026-12-08: the coefficient is archived (rsvz-index-royal-decree-2025-11-25, see the index cross-check line). Current force not certified. The statutory base is the withholding amount (15% of the amount owed excluding VAT), not 15% of the total invoice including VAT; the guidance wording 'totaalbedrag van de factuur' should be read with that. The fine is itself a social debt under art. 15/1, § 1, 5° (p-2568cc1f49a6be9966f4b97e), which can explain a later red status.","Cross-check 2026-12-08: rsvz-index-royal-decree-2025-11-25 (royal decree of 25 November 2025, Belgian Official Gazette 5 December 2025, in force 1 January 2026; title p-a1ccda9c0691cabdda4fbbec, art. 2 p-cb7f929800f8beb7018a62ca) art. 1, 2° (p-81cb17e8ca081ab0a73e28b2) sets the fraction of royal decree no. 38 art. 14, § 1 for the contributions due for 2026 at 676.50/142.75 (about 4.73905). royal-decree-38-1967 art. 14, § 1 (p-c52c3e95f94f083526d91b76) ties its amounts to index 142.75 and multiplies them each year by that fraction; art. 15/1, § 1, 5° (p-598ed73ca5f65638c93131da) and art. 17bis, § 1quinquies (p-480d18105e50960318975559) link EUR 558.55 and EUR 2,232.14 to the art. 14, § 1 index and adjust them each 1 January. EUR 558.55 × 676.50/142.75 = EUR 2,646.9988 (EUR 2,647.00 rounded) and EUR 2,232.14 × 676.50/142.75 = EUR 10,578.2326 (EUR 10,578.23 rounded), which are the RSVZ guidance figures for 2026. The index decree names only arts. 11 and 14 of royal decree no. 38, not arts. 15/1 or 17bis, and no archived text states the rounding; that this fraction is the coefficient for these two amounts follows from the 'gekoppeld aan het indexcijfer bedoeld in artikel 14, § 1' wording and is confirmed by the arithmetic and the guidance. The fraction covers 2026 only; each later year needs its own decree. Current force not certified.","Cross-check 2026-12-08: dlpa-withholding-self-employed-2026-10-01 (private-sector commentary, not law and not an official RSVZ, RSZ or FOD Financiën position; it carries less weight than their guidance and none against the law text; p-7c1d5dff22339172a4742dfb) gives the fine as 15% of the invoice amount, capped at EUR 10,578.23 for 2026, doubled without cap on repeated non-compliance, and a red status for a principal in the construction or cleaning sector that leaves the fine unpaid. The cap matches the RSVZ guidance and the index computation; the doubling matches royal-decree-38-1967 art. 17bis, § 2/1 (p-2f2ee966dc507a7bc4fe10a6: double the art. 15/1, § 6 amount on repetition within a year, no cap stated).","Contradiction: dlpa-withholding-self-employed-2026-10-01 (p-a1c29d4f3fec3af9eb3cc400, p-7c1d5dff22339172a4742dfb) says a principal that does not apply the RSVZ withholding can also be held liable for the (sub)contractor's debts, whereas royal-decree-38-1967 art. 15/1 (p-2568cc1f49a6be9966f4b97e to p-d1fd1bc5f33efbce48d7361d) contains no joint liability of the principal and art. 17bis, § 1quinquies (p-480d18105e50960318975559) provides only the fine. No archived text found supports DLPA's statement; it is private commentary and does not override the law text.","Cross-check 2026-12-08: liantis-rsvz-withholding (guidance, not law; p-b8c2a48ad25602f8c4d9af8a) gives the fine as 15% of the invoice amount (with a cap), doubled without cap on repeated non-compliance, and warns that a principal in construction or cleaning that leaves the fine unpaid can itself show red. oeccbb-inasti-withholding-2026-10-26 (guidance, not law; p-d18d3bac23a17600b926177c, p-30d77c2f99fc61e4d60d94c2) cites INASTI for 15% of the total invoice amount capped at EUR 10,578.23 for 2026, indexed each year; it says the base (excluding or including VAT) must be checked against the consolidated art. 15/1, that the preliminary draft before the General Management Committee (opinion 2023/17) set the fine equal to the amount that should have been withheld, and that an unpaid fine is itself a counted social debt. The archived art. 17bis, § 1quinquies (royal-decree-38-1967 p-480d18105e50960318975559) answers OECCBB's open point: the fine is the art. 15/1, § 6 amount (15% excluding VAT) per infringement, capped at indexed EUR 2,232.14, and § 2/1 (p-2f2ee966dc507a7bc4fe10a6) doubles it on repetition within a year. Neither guidance source mentions joint liability of the principal, which supports the law text against DLPA's statement.","Cross-check 2026-12-09 (RSZ notice, not law; rsz-withholding-contractors-clients-notice p-40118ea9112b643eccb7f27c): RSZ confirms that the RSVZ fine for not withholding 'kan ervoor zorgen dat men op de website www.checkinhoudingsplicht.be wordt weergegeven als zijnde onderworpen aan de inhoudingsplicht', i.e. the fine counts as a social debt of the payer itself. For the self-employed part the notice names only this fine; it describes the equal surcharge and the joint liability under the RSZ regime. It gives no amount or cap.","Cross-check 2026-12-10 (Council of State advice 74.803, not law; council-of-state-advice-74803-programme-act-2023 passages p-086577b3c47f9ec9b3087019, p-6e5d74321a09477b0ccc47c0): the preliminary draft set the fine at the amount to be withheld 'waarbij niet in een maximumgrens voor het boetebedrag wordt voorzien'; the Council found the delegate's justification unconvincing and said that, if the fine stays linked to the withholding, 'zal in elk geval een maximumplafond moeten worden bepaald'. The enacted art. 17bis, § 1quinquies caps the fine at EUR 2,232.14, indexed (programme-act-2023-12-22 passage p-094699b71f8780533071e873). That indexed cap is the EUR 10,578.23 the guidance gives for 2026 (see the index line above). The cap is consistent with that remark, but no saved text states that it was added because of it; the advice adds no rule."],"jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"inasti-withholding-fr","passageId":"p-9abccf9af6f20288f620af35","quote":"L'INASTI est chargé de veiller au respect de cette nouvelle obligation."},{"id":"e2","sourceId":"inasti-withholding-fr","passageId":"p-9abccf9af6f20288f620af35","quote":"une amende administrative d'un montant équivalent à 15% du montant total de la facture peut être infligée au donneur d'ordre, entrepreneur ou sous-traitant n'ayant pas effectué la retenue sur facture avec un maximum de 10.578,23 euros pour 2026 (à indexer chaque année)."},{"id":"e3","sourceId":"inasti-withholding-fr","passageId":"p-9abccf9af6f20288f620af35","quote":"Cette amende peut avoir pour conséquence que votre société apparaitra en rouge"},{"id":"e4","sourceId":"embuild-antwerpen-rsvz-withholding-2026-10-30","passageId":"p-5b021e0f261028693e46417c","quote":"riskeert uw onderneming een administratieve geldboete van 15% van het totale factuurbedrag, met een maximum van 10.578,23 euro in 2026."},{"id":"e5","sourceId":"royal-decree-38-1967","passageId":"p-480d18105e50960318975559","quote":"§ 1quinquies. Loopt een administratieve geldboete ten bedrage van het bedrag bedoeld in artikel 15/1, § 6, op\nper vastgestelde inbreuk, doch evenwel begrensd tot een bedrag van 2.232,14 euro, de opdrachtgever of\naannemer die de in artikel 15/1, § 6, bedoelde storting niet verricht heeft en wanneer deze inbreuk vastgesteld is\ndoor een bevoegde ambtenaar van het Rijksinstituut voor de sociale verzekeringen der zelfstandigen. Het bedrag\nvan 2.232,14 euro is gekoppeld aan het indexcijfer bedoeld in artikel 14, § 1, en wordt op 1 januari van ieder jaar\naangepast."},{"id":"e6","sourceId":"royal-decree-38-1967","passageId":"p-b318df032fa7a5a808cf9e5c","quote":"is verplicht bij die betaling 15\npct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden\nen te storten aan het Rijksinstituut voor de sociale verzekeringen der zelfstandigen, volgens de door de Koning\nbepaalde regels."},{"id":"e7","sourceId":"royal-decree-38-1967","passageId":"p-072f5b1e24ca60449d04edec","quote":"kan, wanneer verzachtende omstandigheden aanwezig zijn, een\nadministratieve geldboete onder het in § 1, § 1ter en § 1quater vermelde minimumbedrag of onder het in §\n1quinquies vermelde bedrag opleggen zonder dat de geldboete lager mag zijn dan 40 pct. van dat bedrag."},{"id":"e8","sourceId":"royal-decree-38-1967","passageId":"p-2f2ee966dc507a7bc4fe10a6","quote":"Bij herhaling binnen het jaar dat volgt op de datum van kennisgeving van de beslissing tot oplegging van de\nadministratieve geldboete bedoeld in § 1quinquies, kan een administratieve geldboete van het dubbele van het\nbedrag bedoeld in artikel 15/1, § 6, worden opgelegd."},{"id":"e9","sourceId":"royal-decree-38-1967","passageId":"p-18a048a20d4381df95883dd1","quote":"De kennisgeving van de mogelijkheid tot het opleggen van de administratieve geldboete dient te gebeuren\nuiterlijk binnen een termijn van twaalf maanden na:"},{"id":"e10","sourceId":"royal-decree-38-1967","passageId":"p-18a048a20d4381df95883dd1","quote":"- de vaststelling van de inbreuk, voor wat betreft de gevallen bedoeld in artikel 17bis, §§ 1ter, 1quater of\n1quinquies."},{"id":"e11","sourceId":"rsvz-index-royal-decree-2025-11-25","passageId":"p-81cb17e8ca081ab0a73e28b2","quote":"Met het oog op de berekening van de bijdragen verschuldigd voor het jaar 2026:"},{"id":"e12","sourceId":"rsvz-index-royal-decree-2025-11-25","passageId":"p-81cb17e8ca081ab0a73e28b2","quote":"vastgesteld op 676,50/142,75."},{"id":"e13","sourceId":"royal-decree-38-1967","passageId":"p-c287c94742d6a704410f9234","quote":"(5)<W 2023-12-22/06, art. 66, 098; Inwerkingtreding : 01-07-2024>"},{"id":"e14","sourceId":"royal-decree-38-1967","passageId":"p-c9843e905de211d1e55aaaf6","quote":"(5)<W 2023-12-22/06, art. 67, 098; Inwerkingtreding : 01-07-2024>"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-07-01","evidenceIds":["e13","e14"],"note":"Art. 66 of the Programme Act of 22 December 2023 inserted art. 17bis, § 1quinquies and art. 67 the twelve-month limit of art. 17ter; both in force on 1 July 2024. The amount of EUR 10,578.23 has its own period: 1 January to 31 December 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text for the fine and its base cap of EUR 2,232.14. The indexed cap of EUR 10,578.23 ends on 31 December 2026."},"verifiedOn":"2026-12-24"}}
```

## lk-54f4d192-62c0-4e64-9e57-b16bf1cc398d

- inputSha256: `7180ce49d9e947199ac6745aa14c0a1b9a923529eedd40d1e11debba66c426b1`
- dependencyDigests: `{}`
- passages: pc200-cao-2024-02-20-construction-white-collar-pension/p-dbeeccc366e8105ad62bd799 (context), pc200-cao-2024-02-20-construction-white-collar-pension/p-fcda818e32453c9e47a0337b (cited), pc200-cao-2024-02-20-construction-white-collar-pension/p-274c48da6ef45e965dbe5ca2 (cited), pc200-cao-2024-02-20-construction-white-collar-pension/p-0f6431fda817dfa762fada02 (cited), pc200-cao-2024-02-20-construction-white-collar-pension/p-68087afc8acc2afad3375c31 (context), pc200-cao-2024-02-20-construction-white-collar-pension/p-49f96a4d3bc4a5c7ae7bb2f4 (cited), pc200-cao-2024-02-20-construction-white-collar-pension/p-cf31c8e4c8f19395d371818a (context), pc200-pension-binding-royal-decree-2024-09-26/p-a0eed47835a9820336a29c41 (cited), pc200-pension-binding-royal-decree-2024-09-26/p-3ffebb205ff354839ca9fb14 (context), pc200-pension-binding-royal-decree-2024-09-26/p-69103485dc3fd0d0561c6ead (cited), pc200-pension-binding-royal-decree-2024-09-26/p-34cfb4f97879760eb786843b (cited), pc200-pension-binding-royal-decree-2024-09-26/p-58a87a5d84363d482e519634 (context), pc200-pension-binding-royal-decree-2024-09-26/p-8956a41b11cc4411f71386e3 (cited), pc200-pension-binding-royal-decree-2024-09-26/p-26fa975ca53660cf656ea7ad (context), pc200-pension-binding-royal-decree-2025-08-29/p-3c82bdbe12633f90fe22bfc5 (context), pc200-pension-binding-royal-decree-2025-08-29/p-e2fba0b44943d9d6875a157b (cited), pc200-pension-binding-royal-decree-2025-08-29/p-92660ca9d1390e4355ac2640 (context), pc200-pension-binding-royal-decree-2026-03-01/p-0e56a54fd3ebd06863cbe1fd (context), pc200-pension-binding-royal-decree-2026-03-01/p-c36516ca13e7520d9f8a9d03 (cited), pc200-pension-binding-royal-decree-2026-03-01/p-eae6eee0c290259a98aedabd (cited), pc200-pension-binding-royal-decree-2026-03-01/p-56aac0b61134162fc4b84cc1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-54f4d192-62c0-4e64-9e57-b16bf1cc398d","kind":"financial","title":"PC 200 construction white-collar sector pension (historical, 1 January 2024 to 31 December 2025): the reference salary was the gross salary declared under DmfA remuneration codes 1, 3, 4 and 14, multiplied by 1.0368 (CAO 20 February 2024); from 1 January 2026 the successor agreements add code 15","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc200-cao-2024-02-20-construction-white-collar-pension","passageId":"p-fcda818e32453c9e47a0337b","quote":"passing op de Werkgevers en de Bedienden Onder-"},{"id":"e2","sourceId":"pc200-cao-2024-02-20-construction-white-collar-pension","passageId":"p-fcda818e32453c9e47a0337b","quote":"nemingsactiviteit Bouw die ressorteren onder het"},{"id":"e3","sourceId":"pc200-cao-2024-02-20-construction-white-collar-pension","passageId":"p-fcda818e32453c9e47a0337b","quote":"Aanvullend Paritair Comite voor de bedienden en"},{"id":"e4","sourceId":"pc200-cao-2024-02-20-construction-white-collar-pension","passageId":"p-274c48da6ef45e965dbe5ca2","quote":"Bijgevolg is met ingang van 1 januari 2024 het refer-"},{"id":"e5","sourceId":"pc200-cao-2024-02-20-construction-white-collar-pension","passageId":"p-274c48da6ef45e965dbe5ca2","quote":"teloon, zoals vermeld in artikel 9 §1 van de collec-"},{"id":"e6","sourceId":"pc200-cao-2024-02-20-construction-white-collar-pension","passageId":"p-0f6431fda817dfa762fada02","quote":"aan de sociale zekerheidsbijdragen onderworpen"},{"id":"e7","sourceId":"pc200-cao-2024-02-20-construction-white-collar-pension","passageId":"p-0f6431fda817dfa762fada02","quote":"brutoloon aangegeven met DmfA bezoldigingscodes"},{"id":"e8","sourceId":"pc200-cao-2024-02-20-construction-white-collar-pension","passageId":"p-0f6431fda817dfa762fada02","quote":"1, 3 en 4, alsook vanaf 1 januari 2024 met DmfA be-"},{"id":"e9","sourceId":"pc200-cao-2024-02-20-construction-white-collar-pension","passageId":"p-0f6431fda817dfa762fada02","quote":"gifte, maal 1,0368."},{"id":"e10","sourceId":"pc200-cao-2024-02-20-construction-white-collar-pension","passageId":"p-274c48da6ef45e965dbe5ca2","quote":"trekvakantiegeld voor bedienden, zal de RSZ vanaf"},{"id":"e11","sourceId":"pc200-cao-2024-02-20-construction-white-collar-pension","passageId":"p-274c48da6ef45e965dbe5ca2","quote":"loon aangegeven met DmfA bezoldigingscode 14."},{"id":"e12","sourceId":"pc200-cao-2024-02-20-construction-white-collar-pension","passageId":"p-49f96a4d3bc4a5c7ae7bb2f4","quote":"werking op 1 januari 2024, en wordt gesloten voor"},{"id":"e13","sourceId":"pc200-cao-2024-02-20-construction-white-collar-pension","passageId":"p-0f6431fda817dfa762fada02","quote":"zoldigingscode 14, zoals dit uitdrukkelijk blijkt uit de"},{"id":"e14","sourceId":"pc200-pension-binding-royal-decree-2024-09-26","passageId":"p-a0eed47835a9820336a29c41","quote":"Inhoudstafel van 31 oktober 2024"},{"id":"e15","sourceId":"pc200-pension-binding-royal-decree-2024-09-26","passageId":"p-69103485dc3fd0d0561c6ead","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 20 februari 2024"},{"id":"e16","sourceId":"pc200-pension-binding-royal-decree-2024-09-26","passageId":"p-34cfb4f97879760eb786843b","quote":"(Overeenkomst geregistreerd op 27 februari 2024 onder het nummer 186314/CO/200)"},{"id":"e17","sourceId":"pc200-pension-binding-royal-decree-2024-09-26","passageId":"p-8956a41b11cc4411f71386e3","quote":"brutoloon aangegeven met DmfA-bezoldigingscodes 1, 3 en 4, alsook vanaf 1 januari 2024 met DmfA-bezoldigingscode 14"},{"id":"e18","sourceId":"pc200-pension-binding-royal-decree-2025-08-29","passageId":"p-e2fba0b44943d9d6875a157b","quote":"alsook vanaf 1 januari 2024 met DmfA-bezoldigingscode 14, zoals dit uitdrukkelijk blijkt uit de betrokken kwartaalstaat voor de RSZ/DmfA-aangifte, maal 1,0368."},{"id":"e19","sourceId":"pc200-pension-binding-royal-decree-2026-03-01","passageId":"p-c36516ca13e7520d9f8a9d03","quote":"onderworpen brutoloon aangegeven met DmfA-bezoldigingscodes 1, 3, 4, 14 en 15"},{"id":"e20","sourceId":"pc200-pension-binding-royal-decree-2026-03-01","passageId":"p-eae6eee0c290259a98aedabd","quote":"Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2026"},{"id":"e21","sourceId":"pc200-pension-binding-royal-decree-2025-08-29","passageId":"p-e2fba0b44943d9d6875a157b","quote":"Met ingang van 1 januari 2023 tot 1 januari 2026 gebeurde de financiering van het SAP Bedienden Ondernemingsactiviteit Bouw via een globale patronale bijdrage"}],"actor":{"text":"Employers and white-collar employees in construction business activity ('Bedienden Ondernemingsactiviteit Bouw') under the auxiliary joint committee for white-collar workers (PC 200) within the scope of the sector pension CAO of 8 December 2022 (177842/CO/200), as amended on 14 September 2023 (182603/CO/200).","evidenceIds":["e1","e2","e3"]},"action":{"text":"From 1 January 2024 until 31 December 2025 the reference salary of the sector supplementary pension scheme (art. 9 § 1 of the CAO of 8 December 2022 and art. 4.27 of the pension rules) equalled the gross salary subject to social security contributions declared under DmfA remuneration codes 1, 3 and 4 and, from 1 January 2024, also code 14, as shown in the quarterly RSZ/DmfA declaration, multiplied by 1.0368.","evidenceIds":["e4","e5","e6","e7","e8","e9","e13","e17","e19","e20"]},"conditions":[{"text":"Stated reason: after the royal decree of 28 September 2023 changed the offsetting of white-collar departure holiday pay, RSZ collects the pension contributions from the first quarter of 2024 also on gross salary declared under DmfA remuneration code 14.","evidenceIds":["e10","e11"]}],"timing":[{"text":"Agreement in force 1 January 2024 for an indefinite period (art. 3 § 1); the reference-salary rule applies from 1 January 2024.","evidenceIds":["e4","e12"]},{"text":"Generally binding by royal decree of 26 September 2024 (Official Gazette 31 October 2024), whose annex reproduces the agreement as registered 27 February 2024 under 186314/CO/200, including the code-14 reference salary from 1 January 2024.","evidenceIds":["e14","e15","e16","e17"]},{"text":"Art. 11 § 1 of the agreement of 13 March 2025 (192922/CO/200, as published in the annex of its binding royal decree of 29 August 2025) describes the financing from 1 January 2023 to 1 January 2026 and states the same reference salary, with code 14 from 1 January 2024. From 1 January 2026 the agreement of 11 September 2025 sets it on codes 1, 3, 4, 14 and 15 (see lk-e8642c11).","evidenceIds":["e18","e21","e19","e20"]}],"quantities":[{"text":"Multiplier 1.0368 on the declared gross salary (codes 1, 3, 4 and 14).","evidenceIds":["e8","e9"]}],"limitations":["Research package rq-b00f82c842ddf3e201f910432b7abd2a. The assigned passage p-0f6431fda817dfa762fada02 is the end of art. 2 (the index labels it 'Art. 2' correctly; it starts mid-sentence at a page break). The start of art. 2 (p-274c48da6ef45e965dbe5ca2), art. 1 (p-fcda818e32453c9e47a0337b) and art. 3 § 1 (p-49f96a4d3bc4a5c7ae7bb2f4) are context.","Instrument: PC 200 collective agreement of 20 February 2024 (deposited 21 February 2024, registered 27 February 2024, 186314/CO/200), amending the sector pension CAO of 8 December 2022 (177842/CO/200, amended 14 September 2023, 182603/CO/200); a collective agreement, not legislation. Art. 4 asks for a royal decree declaring it generally binding; that decree, dated 26 September 2024 (Official Gazette 31 October 2024, numac 2024204705), is now archived as pc200-pension-binding-royal-decree-2024-09-26 and confirms FOD WASO's agreement search read 8 December 2026; its annex matches the deposited text of arts. 1-4 (compared 9 December 2026; the Gazette writes 'DmfA-bezoldigingscode' with a hyphen). Historical: from 1 January 2026 the agreement of 13 March 2025 (192922/CO/200, archived as pc200-cao-2025-03-13-construction-white-collar-pension) replaces the agreements of 8 December 2022 and 14 September 2023 (its art. 12 § 1); it does not name this 2024 agreement but restates its code-14 reference salary in art. 11 § 1, and the agreement of 11 September 2025 (195635/CO/200) adds DmfA code 15 from 1 January 2026 (see lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89). From 1 January 2027 the agreement of 8 October 2026 (202739/CO/200) replaces 192922 (see lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4). The 2022 and 2023 agreements are now archived (pc200-cao-2022-12-08-construction-white-collar-pension, pc200-cao-2023-09-14-construction-white-collar-pension) but were not read for this proposition; the pension rules referred to (art. 4.27 of the rules then in force) were not read. The pension rules annexed to the agreement of 13 March 2025 (annex 1 in the Gazette of 2 October 2025, pc200-pension-binding-royal-decree-2025-08-29) define the reference salary in art. 4.28 (art. 4.27 there defines 'Rechthebbende'), with the same codes 1, 3, 4 and, from 1 January 2024, 14; the numbering changed between the two versions of the rules, which is not a contradiction. The scope definition of 'Bedienden Ondernemingsactiviteit Bouw' is in art. 1 of 192922 (Gazette annex) and was not analysed here. The 2026 contribution rate is in lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89.","Art. 3 § 2: termination only by unanimous agreement of the parties with six months' notice by registered letter to the PC 200 chair and each signatory.","The extraction of this two-column PDF has OCR artefacts (for example 'Comite' without accent, a stray page number between the two parts of art. 2); quotes keep them. Which payments DmfA remuneration code 14 covers is not stated in the text and was not verified here.","For Flie, this concerns white-collar staff of construction companies (PC 200), not PC 124 manual workers; the pension contribution is collected by RSZ on the DmfA declaration, which Flie does not produce. Relevant only if Flie exports payroll data for white-collar staff.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e4","e12"],"note":"Arts. 2 and 3 § 1 of the agreement of 20 February 2024: the reference salary with code 14 applies from 1 January 2024."},"applicationUntil":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e19","e20"],"note":"Exclusive. The agreement of 11 September 2025 replaces this reference salary by one that also counts code 15, in force on 1 January 2026."},"verifiedOn":"2026-12-24"}}
```

## lk-691244e4-fd56-445d-93fc-757e6ee5506c

- inputSha256: `f7678ba017b2e5e1f36eff9fe269d05d02d8fc5f0770ad65ee841d1eaf1cd342`
- dependencyDigests: `{}`
- passages: pc124-rest-days-royal-decree-2022-05-18/p-a86a02d4ef3d26cdd611db25 (context), pc124-rest-days-royal-decree-2022-05-18/p-91968f1f33352e89e865c4c0 (cited), pc124-rest-days-royal-decree-2022-05-18/p-cbfbb923c0ced63fbc40c6ef (context), pc124-rest-days-royal-decree-2022-05-18/p-f12dc18943440b7ffdd44159 (context), pc124-rest-days-royal-decree-2022-05-18/p-bf374bde85103a0ca1f338b4 (cited), pc124-rest-days-royal-decree-2022-05-18/p-2c36c4fe39bf7cee89c37692 (cited), pc124-rest-days-royal-decree-2022-05-18/p-5c22ae81c204ef6baf57be46 (cited), pc124-rest-days-royal-decree-2022-05-18/p-7f851a1becaa2ebb324233f3 (cited), pc124-rest-days-royal-decree-2022-05-18/p-d89d3a448645f87f15680173 (context), pc124-rest-days-royal-decree-2022-05-18/p-be8b7ed7c5c268c68217f8b4 (context), pc124-rest-days-royal-decree-2022-05-18/p-c187f82b820160c24bf76b33 (cited), pc124-rest-days-royal-decree-2022-05-18/p-a1eb93148eb4608c62659568 (context), royal-decree-213-1983/p-5ba80df940dd8236e42b830c (context), royal-decree-213-1983/p-6db6d9cfe8a30502780155aa (cited), royal-decree-213-1983/p-a6b99715eb9397849c7d7684 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-691244e4-fd56-445d-93fc-757e6ee5506c","kind":"obligation","title":"Historical (2023 to 2025; ended 31 December 2025): PC 124 statutory rest days under royal decree no. 213 (royal decree of 18 May 2022 arts. 1-4): six fixed rest days a year, e.g. 3-6 January, 19 May and 14 August 2023","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-rest-days-royal-decree-2022-05-18","passageId":"p-91968f1f33352e89e865c4c0","quote":"18 MEI 2022. - Koninklijk besluit tot vaststelling van de rustdagen als vermindering van de arbeidsduur"},{"id":"e2","sourceId":"pc124-rest-days-royal-decree-2022-05-18","passageId":"p-91968f1f33352e89e865c4c0","quote":"Publicatie: 13 juni 2022"},{"id":"e3","sourceId":"pc124-rest-days-royal-decree-2022-05-18","passageId":"p-91968f1f33352e89e865c4c0","quote":"Inwerkingtreding : 23 juni 2022"},{"id":"e4","sourceId":"pc124-rest-days-royal-decree-2022-05-18","passageId":"p-bf374bde85103a0ca1f338b4","quote":"Dit besluit is van toepassing op de werkgevers die onder het Paritair"},{"id":"e5","sourceId":"pc124-rest-days-royal-decree-2022-05-18","passageId":"p-2c36c4fe39bf7cee89c37692","quote":"hebben in 2023 recht op zes rustdagen, als volgt vastgesteld :\n- 3 januari;\n- 4 januari;\n- 5 januari;\n- 6 januari;\n- 19 mei;\n- 14 augustus."},{"id":"e6","sourceId":"pc124-rest-days-royal-decree-2022-05-18","passageId":"p-5c22ae81c204ef6baf57be46","quote":"hebben in 2024 recht op zes rustdagen, als volgt vastgesteld :\n- 2 januari;\n- 3 januari;\n- 4 januari;\n- 5 januari;\n- 2 april;\n- 10 mei."},{"id":"e7","sourceId":"pc124-rest-days-royal-decree-2022-05-18","passageId":"p-7f851a1becaa2ebb324233f3","quote":"hebben in 2025 recht op zes rustdagen, als volgt vastgesteld :\n- 2 januari;\n- 3 januari;\n- 18 april;\n- 2 mei;\n- 30 mei;\n- 22 december."},{"id":"e8","sourceId":"pc124-rest-days-royal-decree-2022-05-18","passageId":"p-c187f82b820160c24bf76b33","quote":"artikel 2, zesde lid, ingevoegd bij de wet van 12 augustus 2000;"},{"id":"e9","sourceId":"pc124-rest-days-royal-decree-2022-05-18","passageId":"p-c187f82b820160c24bf76b33","quote":"Gelet op het advies van het Paritair Comit"},{"id":"e10","sourceId":"royal-decree-213-1983","passageId":"p-6db6d9cfe8a30502780155aa","quote":"(Voor ieder jaar na 2000, hebben de in artikel 1 bedoelde werklieden recht op zes rustdagen."},{"id":"e11","sourceId":"royal-decree-213-1983","passageId":"p-6db6d9cfe8a30502780155aa","quote":"De in dit artikel bedoelde rustdagen zijn, wat de sociale zekerheid betreft, gelijkgesteld met arbeidsdagen."}],"actor":{"text":"Employers within Joint Committee 124 (construction) and the manual workers (werklieden) they employ.","evidenceIds":["e4"]},"action":{"text":"Past rule for the calendar years 2023, 2024 and 2025: grant the workers six statutory rest days (working-time reduction under royal decree no. 213) on the dates fixed by the King for each of those years.","evidenceIds":["e1","e10","e5","e6","e7"]},"conditions":[{"text":"The dates are fixed by royal decree after the joint committee's advice, under art. 2, sixth paragraph, of royal decree no. 213 (inserted by the Act of 12 August 2000).","evidenceIds":["e8","e9","e10"]},{"text":"For social security these rest days are assimilated with working days.","evidenceIds":["e11"]}],"timing":[{"text":"2023: 3, 4, 5 and 6 January, 19 May and 14 August.","evidenceIds":["e5"]},{"text":"2024: 2, 3, 4 and 5 January, 2 April and 10 May.","evidenceIds":["e6"]},{"text":"2025: 2 and 3 January, 18 April, 2 May, 30 May and 22 December.","evidenceIds":["e7"]},{"text":"Royal decree published 13 June 2022, in force 23 June 2022.","evidenceIds":["e2","e3"]}],"quantities":[{"text":"Six rest days per calendar year.","evidenceIds":["e5","e6","e7","e10"]}],"limitations":["Research package rq-c540eff465f880ef3a46a2bc48f74de4 (assigned passage p-91968f1f33352e89e865c4c0, the title and publication block). Arts. 1-4 (p-bf374bde85103a0ca1f338b4, p-2c36c4fe39bf7cee89c37692, p-5c22ae81c204ef6baf57be46, p-7f851a1becaa2ebb324233f3) and the preamble (p-c187f82b820160c24bf76b33) are context passages of the same source; royal decree no. 213 art. 2 is a context source.","Royal decree (legislation) taken under art. 2, sixth paragraph, of royal decree no. 213; no general-binding step is needed. Archived from Justel (consolidated HTML). Consolidated text up to 31 December 2025: only art. 5 (the 2026 days) was amended, by royal decree of 19 December 2025 (see proposition lk-84e79a18-becc-44f6-898b-3fd67e750169). The 2023-2025 dates are historical at the research date (8 December 2026) but matter for time and payroll history.","Statutory basis: royal decree no. 213 of 26 September 1983 (archived as royal-decree-213-1983), art. 2: for every year after 2000 the workers have six rest days and the King fixes their dates after the joint committee's advice; these rest days are assimilated with working days for social security. Arts. 3-4 of the same decree (a ban with two exceptions, where Sunday work is allowed by art. 12 of the Labour Act or for customer service at building-material traders, and compensatory rest within six weeks) refer literally only to the 1987-1992 dates; whether they cover these days is an open question (see lk-c9bcbdb4-8936-4522-8434-3b2cf0e07ba1), and Social Penal Code art. 156 assumes a ban. Art. 5 suspends the contract with a flat daily wage equal to the unemployment benefit plus Constructiv's supplement, paid by Constructiv. Those articles are batch P1-045's material and were read here only as context.","These statutory rest days are separate from, and in addition to, the six collective rest days of the PC 124 working-time-reduction CAOs: CAO of 10 February 2022 (172954/CO/124) for 2023-2026, made generally binding by royal decree of 8 January 2023 (archived as pc124-rest-days-cao-binding-2023-01-08, Official Gazette 30 March 2023), see proposition lk-ef4f5403-e1af-454e-9e3e-3148464036c2; its 2026 dates were replaced by regimes A and B (CAO of 28 October 2025, made binding by royal decree of 5 March 2026, archived as pc124-rest-days-cao-binding-2026-03-05, Official Gazette 17 March 2026), see proposition lk-f6b5eca5-515e-4c34-9d55-065ee539f3e6. A PC 124 calendar therefore needs both sets (twelve rest days a year).","Weekdays are not stated for 2023-2025 in the decree; they were not derived here. The decree text does not say how a rest day falling on a worker's usual day off is handled; not researched.","For Flie: a PC 124 sector calendar of non-working days could hold these dates as statutory rest days for all PC 124 manual workers, independent of region, alongside the CAO rest days.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2022-06-23","evidenceIds":["e3"],"note":"Entry into force of the royal decree of 18 May 2022 as shown by Justel; its first rest days are in 2023."},"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e5"],"note":"Art. 2 fixes the rest days for the calendar year 2023, the first year this record states."},"applicationUntil":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e7"],"note":"Exclusive. Art. 4 fixes the rest days for the calendar year 2025, the last year this record states (last day: 22 December 2025). The days for 2026 are in art. 5, see lk-84e79a18-becc-44f6-898b-3fd67e750169."},"verifiedOn":"2026-12-24"}}
```

## lk-7d87f71e-c260-4d16-9d37-aecc8cc9c4ba

- inputSha256: `ef54744d9657945cc291aa6f429ab925c2f5102914ec3d5ae1402db2799dfc15`
- dependencyDigests: `{}`
- passages: subcontracting-act-2024-05-15/p-159be62291c5d2c48b943b8f (context), subcontracting-act-2024-05-15/p-92fc923b77cb9205ac6074e7 (cited), subcontracting-act-2024-05-15/p-e526e8d563d670738f83f3db (context), subcontracting-act-2024-05-15/p-ab1e96fbc332781c662c3cca (context), subcontracting-act-2024-05-15/p-1915bca820ae2350d3c96c62 (cited), subcontracting-act-2024-05-15/p-9a25c46745d5a60d99ad4dde (context), social-penal-code-act-2024-05-15-implementing-decrees-list/p-4fb78a9c7236cf39b788a9b8 (cited), social-penal-code-act-2024-05-15-implementing-decrees-list/p-cd4095fd792ea9057a7199fe (cited), wage-protection-act-1965/p-c302716a84d153a3d55b4b29 (context), wage-protection-act-1965/p-429d90def1eff0312735332b (cited), wage-protection-act-1965/p-27e24f991207596e4456d2af (context), social-security-act-1969/p-36d2ffb1818387d6e6aa7cac (context), social-security-act-1969/p-68efc980ccdd8f47e947b07b (cited), social-security-act-1969/p-839872c9a78640c0106eee38 (context), social-security-act-1969/p-be8ae4754fdba27d0e122e9f (context), social-security-act-1969/p-a941928d88c9945597e0278a (cited), social-security-act-1969/p-e04a28d4744696db1918b25f (context), subcontracting-act-2024-05-15/p-2c5f937d295b9ef02b8dfd34 (context), subcontracting-act-2024-05-15/p-2d116f1cb6561a70e0193a9f (cited), subcontracting-act-2024-05-15/p-10b21b47cc5244507bb995d3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7d87f71e-c260-4d16-9d37-aecc8cc9c4ba","kind":"obligation","title":"Wage Protection Act art. 35/6/10 (from 1 July 2025): listed removals contractor or subcontractor reports each new contract to social inspectors, with the start date and a list; giving the declaration number instead is possible only from 1 January 2027","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"subcontracting-act-2024-05-15","passageId":"p-92fc923b77cb9205ac6074e7","quote":"aan de sociaal inspecteurs van de Algemene Directie Toezicht op de sociale wetten van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg, onmiddellijk schriftelijk of elektronisch het volgende over:"},{"id":"e2","sourceId":"subcontracting-act-2024-05-15","passageId":"p-92fc923b77cb9205ac6074e7","quote":"de datum van aanvang van die werkzaamheden, en"},{"id":"e3","sourceId":"subcontracting-act-2024-05-15","passageId":"p-92fc923b77cb9205ac6074e7","quote":"hetzij het identificatienummer van de aangifte gedaan in toepassing van artikel 30quinquies"},{"id":"e4","sourceId":"subcontracting-act-2024-05-15","passageId":"p-92fc923b77cb9205ac6074e7","quote":"zonder dat deze bewaring evenwel langer kan duren dan vijf jaar te rekenen vanaf de opneming ervan in dezelfde databank."},{"id":"e5","sourceId":"subcontracting-act-2024-05-15","passageId":"p-92fc923b77cb9205ac6074e7","quote":"De aannemer van wie de identificatiegegevens zijn opgenomen in de databank bedoeld in artikel 35/15, maakt, voor elke aannemingsovereenkomst gesloten vanaf de datum waarop die identificatiegegevens in de databank zijn ingevoerd"},{"id":"e6","sourceId":"subcontracting-act-2024-05-15","passageId":"p-1915bca820ae2350d3c96c62","quote":"De artikelen 149 tot 174 van dit hoofdstuk treden in werking op een door de Koning bepaalde datum, die echter niet later mag zijn dan 1 juli 2025."},{"id":"e7","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-4fb78a9c7236cf39b788a9b8","quote":"2 uitvoeringbesluiten"},{"id":"e8","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-4fb78a9c7236cf39b788a9b8","quote":"7 januari 2025. - Koninklijk besluit tot bepaling van de datum van inwerkingtreding van de afdelingen 2, 3 en 4, van hoofdstuk 11 en artikel 178 van de wet van 15 mei 2024"},{"id":"e9","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-cd4095fd792ea9057a7199fe","quote":"27 november 2024. - Koninklijk besluit tot bepaling van de samenstelling en de werking van het wetenschappelijk Comit"},{"id":"e10","sourceId":"wage-protection-act-1965","passageId":"p-429d90def1eff0312735332b","quote":"(1)<Ingevoegd bij W 2024-05-15/19, art. 154, 036; Inwerkingtreding : 01-07-2025>"},{"id":"e11","sourceId":"social-security-act-1969","passageId":"p-68efc980ccdd8f47e947b07b","quote":"(1)<W 2024-05-15/19, art. 201, 092; Inwerkingtreding : 01-01-2027>"},{"id":"e12","sourceId":"social-security-act-1969","passageId":"p-a941928d88c9945597e0278a","quote":"Art. 30quinquies TOEKOMSTIG RECHT."},{"id":"e13","sourceId":"subcontracting-act-2024-05-15","passageId":"p-2d116f1cb6561a70e0193a9f","quote":"Art. 204. Hoofdstuk 12 treedt in werking op een datum bepaald door de koning door middel van een besluit overlegd in ministerraad en ten laatste op 1 januari 2027."},{"id":"e14","sourceId":"subcontracting-act-2024-05-15","passageId":"p-92fc923b77cb9205ac6074e7","quote":"2° een lijst met de identificatiegegevens van de opdrachtgever en de aannemer die betrokken zijn bij de uitvoering van die werkzaamheden"}],"actor":{"text":"Removals contractor or subcontractor whose identification data are in the wage-debt database.","evidenceIds":["e5"]},"action":{"text":"For every removals contract concluded after listing, immediately transmits in writing or electronically to FPS Employment social inspectors the start date plus a list of the principal (and, for a subcontractor, contractor and intermediate contractors). Only from 1 January 2027 can it instead give the number of the declaration under art. 30quinquies, § 8, of the Act of 27 June 1969, because that article starts on that date.","evidenceIds":["e1","e2","e3","e5","e14","e11","e12"]},"timing":[{"text":"Immediately; FPS Employment keeps the data while the company is listed, at most five years from listing.","evidenceIds":["e1","e4"]},{"text":"Entry into force: art. 154 of the Act of 15 May 2024, which inserts art. 35/6/10 of the Wage Protection Act, is one of arts. 149 to 174, which enter into force on a date set by the King and at the latest on 1 July 2025 (art. 179, first paragraph). The Justel list of the Act's implementing decrees (a secondary listing, not law, archived in December 2026) names two decrees only, neither of which concerns these articles, and the Justel consolidation of the Wage Protection Act gives 'Inwerkingtreding : 01-07-2025' for the article. Art. 35/6/10 therefore applies from 1 July 2025, the statutory latest date.","evidenceIds":["e6","e7","e8","e9","e10"]},{"text":"The alternative with the declaration number: art. 30quinquies of the Act of 27 June 1969 is future law and enters into force on 1 January 2027 (Justel note; art. 204 of the Act of 15 May 2024 sets the same latest date for chapter 12, which contains art. 201). Until 31 December 2026 only the start date and list remain.","evidenceIds":["e11","e12","e13"]}],"quantities":[{"text":"Maximum retention five years from inclusion in the database.","evidenceIds":["e4"]}],"limitations":["Scope is removals (verhuissector, defined by reference to art. 4/2 of the royal decree of 22 January 2010); this is not construction work. Relevant to Flie only by analogy or for companies that also perform removals; verify sector classification before relying on it.","Art. 179, first paragraph (passage p-1915bca820ae2350d3c96c62, now cited), brings arts. 149 to 174 into force on a date set by the King, at the latest 1 July 2025. No start decree is listed among the Act's implementing decrees on Justel as archived in December 2026 (source social-penal-code-act-2024-05-15-implementing-decrees-list, secondary), so the latest date applies and the articles are in force under the Act itself since 1 July 2025.","Archived Justel text of the Act of 15 May 2024 as saved; amendments after the archived consolidation and royal decrees made under the Wage Protection Act provisions it inserts were not verified; the entry-into-force date is settled as far as the archived texts go (see the follow-up of 10 December 2026). Research proposition, not validated, not legal advice; empty claim arrays do not establish absence of conditions or exceptions. No executable rule.","Follow-up 2026-12-10: the Justel list of implementing decrees of the Act of 15 May 2024 (social-penal-code-act-2024-05-15-implementing-decrees-list, secondary listing, not law) was read. It names only the royal decree of 7 January 2025 (chapter 11, sections 2 to 4, and art. 178) and the royal decree of 27 November 2024 (SIOD scientific committee); no decree sets the date of arts. 149 to 174, so the statutory latest date of 1 July 2025 applies, which the Justel footnote of art. 35/6/10 in the archived Wage Protection Act matches. 'Implementing decree not read' is corrected to 'no start decree listed'; a timing claim now cites art. 179, the list and the footnote. Still open: whether any royal decree implementing the inserted article exists. Such decrees would be made under the Wage Protection Act, not under the Act of 15 May 2024, so this list does not show them; Justel counts 35 implementing decrees for the Wage Protection Act, and they are not archived as a list. Other claims unchanged.","Art. 35/6/10 itself names both routes since 1 July 2025; that the declaration-number route cannot be used before 1 January 2027 follows from the start date of art. 30quinquies and is not said in the article."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-07-01","evidenceIds":["e6","e10"],"note":"Art. 179, first paragraph, of the Act of 15 May 2024 (latest date) and the Justel note to art. 35/6/10. The alternative with the declaration number can be used only from 1 January 2027, when art. 30quinquies of the Act of 27 June 1969 starts."},"applicationUntil":{"status":"OPEN_ENDED","note":"The text sets no end date."},"verifiedOn":"2026-12-24"}}
```

## lk-84e79a18-becc-44f6-898b-3fd67e750169

- inputSha256: `0cc57763fc9534d6945936f508e5cce5e9d656c07ac8cdcb5d4621ce2b052b25`
- dependencyDigests: `{}`
- passages: pc124-rest-days-royal-decree-2025-12-19/p-8faa034acf42d86a62788408 (context), pc124-rest-days-royal-decree-2025-12-19/p-41c72e425c35f42875cc8335 (cited), pc124-rest-days-royal-decree-2025-12-19/p-4445f23544d2cb2c5bb50673 (context), pc124-rest-days-royal-decree-2025-12-19/p-c52c8a328f854f99ec96e303 (context), pc124-rest-days-royal-decree-2025-12-19/p-3d7cc53f22a05f2740c3ed79 (cited), pc124-rest-days-royal-decree-2025-12-19/p-434c3cbca9e2e4d28ee78350 (context), pc124-rest-days-royal-decree-2025-12-19/p-71864037bbc0eadad8ae945c (context), pc124-rest-days-royal-decree-2025-12-19/p-aeba983b1a1251111f33ccb1 (cited), pc124-rest-days-royal-decree-2025-12-19/p-b77c62d8c5af58b4949e4b7b (context), pc124-rest-days-royal-decree-2022-05-18/p-f12dc18943440b7ffdd44159 (context), pc124-rest-days-royal-decree-2022-05-18/p-bf374bde85103a0ca1f338b4 (cited), pc124-rest-days-royal-decree-2022-05-18/p-2c36c4fe39bf7cee89c37692 (context), pc124-rest-days-royal-decree-2022-05-18/p-7f851a1becaa2ebb324233f3 (context), pc124-rest-days-royal-decree-2022-05-18/p-d89d3a448645f87f15680173 (cited), pc124-rest-days-royal-decree-2022-05-18/p-720fc553b142a43acb602594 (context), pc124-rest-days-royal-decree-2022-05-18-gazette/p-6a799a0cff7b7e811fd45088 (cited), pc124-rest-days-royal-decree-2022-05-18-gazette/p-b28de64fe9fb24b0f15740e3 (cited), pc124-rest-days-royal-decree-2022-05-18-gazette/p-33f939b22492849e6ce8a6ea (cited), pc124-rest-days-royal-decree-2022-05-18-gazette/p-f3594ab1c4b4292c6904e68d (context), pc124-rest-days-royal-decree-2022-05-18-gazette/p-bff3ef8bc73ba278dec80c54 (cited), pc124-rest-days-royal-decree-2022-05-18-gazette/p-b00824fef66d410d8cb3561a (context), pc124-rest-days-royal-decree-2022-05-18-gazette/p-d1241ae30d7caee5f46bf4e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-84e79a18-becc-44f6-898b-3fd67e750169","kind":"obligation","title":"PC 124 statutory rest days for the calendar year 2026 only (until 31 December 2026): under the original art. 5 of the royal decree of 18 May 2022 (in force until 9 January 2026) 2 January, 7 and 8 April, 15 May, 21 and 22 December; the royal decree of 19 December 2025, in force 10 January 2026, replaced them by Friday 2 January, Friday 15 May and Monday 21 to Thursday 24 December. 2 January 2026 was a rest day under both versions","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-rest-days-royal-decree-2025-12-19","passageId":"p-41c72e425c35f42875cc8335","quote":"19 DECEMBER 2025. - Koninklijk besluit tot wijziging van het koninklijk besluit van 18 mei 2022"},{"id":"e2","sourceId":"pc124-rest-days-royal-decree-2025-12-19","passageId":"p-41c72e425c35f42875cc8335","quote":"Publicatie: 31 december 2025"},{"id":"e3","sourceId":"pc124-rest-days-royal-decree-2025-12-19","passageId":"p-41c72e425c35f42875cc8335","quote":"Inwerkingtreding : 10 januari 2026"},{"id":"e4","sourceId":"pc124-rest-days-royal-decree-2025-12-19","passageId":"p-3d7cc53f22a05f2740c3ed79","quote":"Artikel 1. Artikel 5 van het koninklijk besluit van 18 mei 2022"},{"id":"e5","sourceId":"pc124-rest-days-royal-decree-2025-12-19","passageId":"p-3d7cc53f22a05f2740c3ed79","quote":"wordt vervangen als volgt:"},{"id":"e6","sourceId":"pc124-rest-days-royal-decree-2025-12-19","passageId":"p-3d7cc53f22a05f2740c3ed79","quote":"hebben in 2026 recht op zes rustdagen, als volgt vastgesteld:\n- vrijdag 2 januari;\n- vrijdag 15 mei;\n- maandag 21 december;\n- dinsdag 22 december;\n- woensdag 23 december;\n- donderdag 24 december."},{"id":"e7","sourceId":"pc124-rest-days-royal-decree-2025-12-19","passageId":"p-aeba983b1a1251111f33ccb1","quote":"artikel 2, zesde lid, ingevoegd bij de wet van 12 augustus 2000;"},{"id":"e8","sourceId":"pc124-rest-days-royal-decree-2025-12-19","passageId":"p-aeba983b1a1251111f33ccb1","quote":"gegeven op 28 oktober 2025;"},{"id":"e9","sourceId":"pc124-rest-days-royal-decree-2025-12-19","passageId":"p-aeba983b1a1251111f33ccb1","quote":"Gelet op advies nr. 78.431/16 van de Raad van State, gegeven op 24 november 2025"},{"id":"e10","sourceId":"pc124-rest-days-royal-decree-2022-05-18","passageId":"p-bf374bde85103a0ca1f338b4","quote":"Dit besluit is van toepassing op de werkgevers die onder het Paritair"},{"id":"e11","sourceId":"pc124-rest-days-royal-decree-2022-05-18","passageId":"p-d89d3a448645f87f15680173","quote":"(1)<KB 2025-12-19/37, art. 1, 002; Inwerkingtreding : 10-01-2026>"},{"id":"e12","sourceId":"pc124-rest-days-royal-decree-2022-05-18-gazette","passageId":"p-6a799a0cff7b7e811fd45088","quote":"Inhoudstafel van 13 juni 2022"},{"id":"e13","sourceId":"pc124-rest-days-royal-decree-2022-05-18-gazette","passageId":"p-b28de64fe9fb24b0f15740e3","quote":"18 MEI 2022. - Koninklijk besluit tot vaststelling van de rustdagen als vermindering van de arbeidsduur"},{"id":"e14","sourceId":"pc124-rest-days-royal-decree-2022-05-18-gazette","passageId":"p-bff3ef8bc73ba278dec80c54","quote":"Art. 5. De werklieden, bedoeld in artikel 1, hebben in 2026 recht op zes rustdagen, als volgt vastgesteld :\n- 2 januari;\n- 7 april;\n- 8 april;\n- 15 mei;\n- 21 december;\n- 22 december."},{"id":"e15","sourceId":"pc124-rest-days-royal-decree-2022-05-18-gazette","passageId":"p-33f939b22492849e6ce8a6ea","quote":"Artikel 1. Dit besluit is van toepassing op de werkgevers die onder het Paritair"}],"actor":{"text":"Employers within Joint Committee 124 and the manual workers they employ (art. 1 of the royal decree of 18 May 2022).","evidenceIds":["e10","e15"]},"action":{"text":"Grant six statutory rest days in 2026 on the dates fixed by art. 5 of the royal decree of 18 May 2022: as originally published until 9 January 2026, and as replaced by the royal decree of 19 December 2025 from 10 January 2026.","evidenceIds":["e1","e4","e5","e6","e14"]},"conditions":[{"text":"Fixed under art. 2, sixth paragraph, of royal decree no. 213, after the advice of Joint Committee 124 of 28 October 2025 and advice 78.431/16 of the Council of State of 24 November 2025.","evidenceIds":["e7","e8","e9"]}],"timing":[{"text":"Original art. 5 of the royal decree of 18 May 2022 (Official Gazette 13 June 2022, numac 2022202768): 2026 rest days 2 January, 7 April, 8 April, 15 May, 21 December and 22 December 2026. This text was in force on 2 January 2026, so 2 January 2026 was a statutory rest day under the decree in force that day.","evidenceIds":["e12","e13","e14"]},{"text":"New art. 5, in force from 10 January 2026: 2026 rest days Friday 2 January, Friday 15 May, Monday 21, Tuesday 22, Wednesday 23 and Thursday 24 December 2026.","evidenceIds":["e6","e3"]},{"text":"Amending decree published 31 December 2025 and in force 10 January 2026; the Justel consolidation of the 2022 decree records the same entry-into-force date for new art. 5. The first 2026 rest day (2 January) precedes that date.","evidenceIds":["e2","e3","e11"]},{"text":"Effect of the replacement from 10 January 2026: 2 January, 15 May, 21 and 22 December are kept; 7 and 8 April are dropped and 23 and 24 December added. Every changed date falls after 10 January 2026, so the replacing decree needed no retroactivity and 2 January 2026 is a rest day under both texts.","evidenceIds":["e14","e6","e3"]}],"quantities":[{"text":"Six rest days in 2026.","evidenceIds":["e6"]}],"limitations":["Research package rq-4dd882f831ac2087ef1c2ec2eb28a5df (assigned passages p-41c72e425c35f42875cc8335, p-3d7cc53f22a05f2740c3ed79, p-aeba983b1a1251111f33ccb1, all cited). The consolidated art. 1 and art. 5 of the royal decree of 18 May 2022 (p-bf374bde85103a0ca1f338b4, p-d89d3a448645f87f15680173) are context.","Royal decree (legislation) taken under art. 2, sixth paragraph, of royal decree no. 213; no general-binding step is needed. Archived from Justel (consolidated HTML).","Settled 9 December 2026 from the original publication (pc124-rest-days-royal-decree-2022-05-18-gazette, Gazette 13 June 2022): the amending decree has only arts. 1-2 and no entry-into-force or retroactivity clause, so it entered into force on 10 January 2026 by default (Justel's date), after 2 January 2026; on 2 January 2026 the original art. 5 applied, and it lists 2 januari among the 2026 rest days. The original decree has no entry-into-force clause either; it was published in 2022, long before 2026. Art. 8 of the generally binding PC 124 agreement of 10 February 2022 (pc124-cao-2022-02-10-rest-days, see lk-b7fcb44c) suspends notice periods during the rest days granted under that agreement and royal decree no. 213 'In de periode van 22 december 2025 tot en met 2 januari 2026', while that agreement's own 2025 days end on 31 December 2025 (art. 2); this agrees with the original art. 5. No Flie behaviour depends on it (documentation only).","Statutory basis: royal decree no. 213 of 26 September 1983 (archived as royal-decree-213-1983), art. 2: for every year after 2000 the workers have six rest days and the King fixes their dates after the joint committee's advice; these rest days are assimilated with working days for social security. Arts. 3-4 of the same decree (a ban with two exceptions, compensatory rest within six weeks) refer literally only to the 1987-1992 dates. Whether they cover these days is an open question (see lk-c9bcbdb4); Social Penal Code art. 156 assumes a ban. The decree also suspends the contract on these days with a flat daily wage equal to the unemployment benefit plus Constructiv's supplement, paid by Constructiv (art. 5). Those articles are batch P1-045's material and were read here only as context.","These statutory rest days are separate from, and in addition to, the six collective rest days of the PC 124 working-time-reduction CAOs: CAO of 10 February 2022 (172954/CO/124) for 2023-2026, made generally binding by royal decree of 8 January 2023 (archived as pc124-rest-days-cao-binding-2023-01-08, Official Gazette 30 March 2023), see proposition lk-ef4f5403-e1af-454e-9e3e-3148464036c2; its 2026 dates were replaced by regimes A and B (CAO of 28 October 2025, made binding by royal decree of 5 March 2026, archived as pc124-rest-days-cao-binding-2026-03-05, Official Gazette 17 March 2026), see proposition lk-f6b5eca5-515e-4c34-9d55-065ee539f3e6. A PC 124 calendar therefore needs both sets (twelve rest days a year). In 2026 none of the statutory days coincides with the regime A or B days (7-8 or 29-30 April and 28-31 December); 21-24 December are statutory and 28-31 December are collective.","For Flie: the 2026 sector calendar of non-working days for all PC 124 manual workers combines these six statutory days with the six regime A or B days applying to the worker's establishment unit.","Observation, not stated in either decree: the dropped original dates 7 and 8 April 2026 coincide with the regime A collective rest days of 7 and 8 April 2026 (lk-f6b5eca5); the replacement removes that overlap. The archived Gazette page of the original decree is the first publication only; it shows the 2023-2025 dates of arts. 2-4 as originally fixed, which later decrees may have changed (not checked here).","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e14"],"note":"Art. 5 fixes the rest days for the calendar year 2026, both in its original and in its replaced wording. The original wording applied until 9 January 2026, the current wording from 10 January 2026; see the intervals. The original decree itself is in force since 23 June 2022 according to Justel."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e6"],"note":"Exclusive. The article fixes days for the calendar year 2026 only; the last one is 24 December 2026. Rest days for 2027 need another royal decree, which is not archived."},"intervals":[{"from":"2026-01-01","until":"2026-01-10","legalForce":"IN_FORCE","application":"APPLICABLE","boundaryKind":"HISTORICAL_VERSION","evidenceIds":["e14","e3"]},{"from":"2026-01-10","until":"2027-01-01","legalForce":"IN_FORCE","application":"APPLICABLE","boundaryKind":"AMENDMENT","evidenceIds":["e3","e6"]}],"verifiedOn":"2026-12-24"}}
```

## lk-8a1af178-38d3-4e88-8331-46b6aee0e99b

- inputSha256: `e2d6b0ce74d84522d25cf5c019d7151e8417c0f7374b989b0939add04a390d96`
- dependencyDigests: `{}`
- passages: posting-act-2002/p-faad2a4439087f48d5961ee3 (cited), posting-act-2002/p-8d6a1eef80518c0bf0828fad (cited), posting-act-2002/p-bdf01779297ee4fee379a7b0 (cited), posting-act-2002/p-a5cf809c95100a3fc716c265 (cited), posting-act-2002/p-5e34689b339a90022a23727e (context), programme-act-2006-12-27/p-e7119f362778e61cd9ccc021 (context), programme-act-2006-12-27/p-326bd90601b4014878457d0e (cited), programme-act-2006-12-27/p-af0d27a99bab6fff83f98e71 (context), posting-act-2002/p-9e3b073ec08ad7f0d20a9b80 (context), programme-act-2006-12-27/p-ebf4260176f58a6228b75671 (context), programme-act-2006-12-27/p-2451785af2eaf4b45001c283 (cited), programme-act-2006-12-27/p-577b34ffebd96c6c280f17ec (context), posting-act-2002/p-25f1f6a2bc7f88865186757d (context), posting-act-2002/p-30d62c2128f5b25f3392475e (cited), posting-act-2002/p-5affa789e2aadbb1b02f382e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8a1af178-38d3-4e88-8331-46b6aee0e99b","kind":"exception","title":"Historical: Posting Act 2002 art. 9 (original text, 1 April 2002 to 31 March 2007): chapter IIbis of royal decree No. 5 exempted posting employers from Belgian social documents for a period if they sent a posting declaration beforehand and kept copies of equivalent home-country pay documents","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"posting-act-2002","passageId":"p-8d6a1eef80518c0bf0828fad","quote":"De werkgevers worden, gedurende een door de Koning bepaalde periode, vrijgesteld van het opstellen en bijhouden van de sociale documenten bepaald bij of krachtens hoofdstuk II van dit besluit voor zover :"},{"id":"e2","sourceId":"posting-act-2002","passageId":"p-8d6a1eef80518c0bf0828fad","quote":"voorafgaand aan de tewerkstelling van de in"},{"id":"e3","sourceId":"posting-act-2002","passageId":"p-8d6a1eef80518c0bf0828fad","quote":"een verklaring van terbeschikkingstelling, opgesteld overeenkomstig artikel 6quater, overzenden aan de door de Koning aangewezen ambtenaren"},{"id":"e4","sourceId":"posting-act-2002","passageId":"p-8d6a1eef80518c0bf0828fad","quote":"een afschrift van de documenten welke door de wetgeving van het land waar de werkgever gevestigd is voorzien zijn en welke vergelijkbaar zijn met de individuele rekening"},{"id":"e5","sourceId":"posting-act-2002","passageId":"p-8d6a1eef80518c0bf0828fad","quote":"hetzij gewoonlijk werken op het grondgebied van"},{"id":"e6","sourceId":"posting-act-2002","passageId":"p-bdf01779297ee4fee379a7b0","quote":"De Koning bepaalt de gegevens die in de verklaring van terbeschikkingstelling bedoeld in artikel 6ter"},{"id":"e7","sourceId":"posting-act-2002","passageId":"p-a5cf809c95100a3fc716c265","quote":"Na afloop van de tewerkstellingsperiode bedoeld in artikel 6ter"},{"id":"e8","sourceId":"posting-act-2002","passageId":"p-a5cf809c95100a3fc716c265","quote":"zijn de werkgevers ertoe gehouden de afschriften van de in artikel 6ter"},{"id":"e9","sourceId":"posting-act-2002","passageId":"p-a5cf809c95100a3fc716c265","quote":"Wanneer de werkgevers de in artikel 6ter"},{"id":"e10","sourceId":"posting-act-2002","passageId":"p-a5cf809c95100a3fc716c265","quote":"zijn zij ertoe gehouden de individuele rekening bedoeld in artikel 4"},{"id":"e11","sourceId":"programme-act-2006-12-27","passageId":"p-326bd90601b4014878457d0e","quote":"Artikel 6ter van het koninklijk besluit nr. 5 van 23 oktober 1978 betreffende het bijhouden van sociale documenten, wordt vervangen als volgt :"},{"id":"e12","sourceId":"posting-act-2002","passageId":"p-faad2a4439087f48d5961ee3","quote":"In het koninklijk besluit nr. 5 van 23 oktober 1978 betreffende het bijhouden van sociale documenten wordt een Hoofdstuk IIbis ingevoegd"},{"id":"e13","sourceId":"programme-act-2006-12-27","passageId":"p-2451785af2eaf4b45001c283","quote":"Dit hoofdstuk treedt in werking op 1 april 2007."},{"id":"e14","sourceId":"posting-act-2002","passageId":"p-30d62c2128f5b25f3392475e","quote":"Inwerkingtreding : 1 april 2002"}],"actor":{"text":"Employers that employ in Belgium workers who normally work in other countries or were recruited abroad (art. 6ter § 1 of royal decree No. 5, as inserted in 2002).","evidenceIds":["e5","e12"]},"action":{"text":"HISTORICAL rule (original 2002 text inserted in royal decree No. 5 of 23 October 1978): such employers were exempted, for a period set by the King, from drawing up and keeping the Belgian social documents of chapter II of royal decree No. 5.","evidenceIds":["e1","e12"]},"conditions":[{"text":"Before employing the workers, the employer sends the designated officials a posting declaration ('verklaring van terbeschikkingstelling') whose data the King sets (art. 6quater).","evidenceIds":["e2","e3","e6"]},{"text":"During the employment the employer keeps available for the officials a copy of the home-country documents comparable to the Belgian individual account or the pay statement under art. 15 of the Wage Protection Act.","evidenceIds":["e4"]}],"exceptions":[{"text":"After the employment period the employer must send the copies of the comparable documents to the officials; if it does not keep them as required, it must draw up and keep the Belgian individual account and pay statement (art. 6quinquies).","evidenceIds":["e7","e8","e9","e10"]}],"timing":[{"text":"Inserted by art. 9 of the Posting Act, in force 1 April 2002 (title block of the Act); arts. 6ter to 6sexies of royal decree No. 5 were replaced by arts. 143-146 of the Programme Act (I) of 27 December 2006 with the Limosa-based regime of chapter VIII of that Act, which entered into force on 1 April 2007 (art. 167).","evidenceIds":["e11","e12","e13","e14"]}],"limitations":["Research package rq-7950c93e468a7aa280c7ce09ddaed74a. Passages p-8d6a1eef80518c0bf0828fad (art. 6ter as inserted by art. 9), p-bdf01779297ee4fee379a7b0 (art. 6quater) and p-a5cf809c95100a3fc716c265 (art. 6quinquies). The index labels them as articles of the Posting Act; they are the text of art. 9 of the Act, which inserted chapter IIbis into royal decree No. 5 of 23 October 1978. Art. 9 itself (p-faad2a4439087f48d5961ee3) and Programme Act 2006 art. 143 (p-326bd90601b4014878457d0e) are context.","Validity: the consolidated Justel text of the Posting Act still reproduces art. 9 as originally enacted (an amending provision), but the operative text sits in royal decree No. 5, whose arts. 6ter to 6sexies were replaced by the Programme Act (I) of 27 December 2006 (arts. 143-146; art. 147 inserted art. 6septies). The current regime (Limosa declaration, temporary exemption from social documents except the individual account) is in existing proposition 'Programme Act (I) 2006 arts. 144 and 147 (original text)' and related propositions; this proposition is HISTORICAL only.","Instrument: Act of 5 March 2002 on working, wage and employment conditions for workers posted to Belgium and compliance with them (federal statute), consolidated Justel text updated to 11 July 2022 (title block p-30d62c2128f5b25f3392475e: published 13 March 2002, in force 1 April 2002). It transposes Directives 96/71/EC, 2014/67/EU, (EU) 2018/957 and (EU) 2020/1057 (art. 1/1). Amendments after 11 July 2022 were not verified.","The entry into force of the Programme Act's chapter VIII (1 April 2007) is read from its art. 167 (p-2451785af2eaf4b45001c283, context); that arts. 143-147 belong to chapter VIII is read from the chapter structure of the consolidated text (the Limosa chapter runs from art. 137 to art. 167).","The archived Justel HTML shows replacement characters for section signs and degree signs; quotes avoid or keep them exactly.","No direct Flie use: historical context for the social-document exemption of posting employers.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2002-04-01","evidenceIds":["e14","e12"],"note":"Entry into force of the Posting Act of 5 March 2002, whose art. 9 inserted chapter IIbis in royal decree No. 5."},"applicationUntil":{"status":"KNOWN","value":"2007-04-01","evidenceIds":["e11","e13"],"note":"Exclusive. Art. 143 of the Programme Act (I) of 27 December 2006 replaces art. 6ter; art. 167 puts that chapter in force on 1 April 2007."},"verifiedOn":"2026-12-24"}}
```

## lk-95361508-c4d5-4fef-b39f-4655f36c9f81

- inputSha256: `9d99d95e5faee9b4cc4d344c9c81c78b38d816edc6d26a1748fd61f11fbb9e71`
- dependencyDigests: `{}`
- passages: flemish-soil-decree-2006/p-e95a4a25319ada1890b16299 (context), flemish-soil-decree-2006/p-e0a77223d209270043cc2432 (cited), flemish-soil-decree-2006/p-9b6421d5d19ae8d5e916cc4c (context), flemish-soil-decree-2006/p-5a7970108f56a8bf428849ad (context), flemish-soil-decree-2006/p-fc73c9266de8d92c73dd1553 (cited), flemish-soil-decree-2006/p-9c870695c216e9a8f05b3be6 (context), flemish-soil-decree-2006/p-fee08f0fb91634344777a0e5 (context), flemish-soil-decree-2006/p-9be3b495b3658523159c337e (cited), flemish-soil-decree-2006/p-a237270a7b9f6297d0ff84d7 (context), flemish-soil-decree-2006/p-48b9b65585d070c2bbaa8c60 (context), flemish-soil-decree-2006/p-6948cb17a7411ef3dba1ca7b (cited), flemish-soil-decree-2006/p-c3f76654d80e3e21b8a91333 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-95361508-c4d5-4fef-b39f-4655f36c9f81","kind":"deadline","title":"Soil damage incident treatment: immediate action and 180-day maximum","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-e0a77223d209270043cc2432","versionId":"1248621","versionStart":"2015-01-01","quote":"§ 2. De bevoegde overheid kan een schadegeval vaststellen, een uitspraak doen over de aanpak van een schadegeval en maatregelen tot behandeling van bodemverontreiniging bij schadegevallen opleggen. De bevoegde overheid deelt haar beslissing binnen dertig dagen na ontvangst van de melding mee aan de personen, vermeld in artikel 80, voor zover deze door haar gekend zijn."},{"id":"e2","sourceId":"flemish-soil-decree-2006","passageId":"p-e0a77223d209270043cc2432","versionId":"1248621","versionStart":"2015-01-01","quote":"De maatregelen tot behandeling van de bodemverontreiniging worden uiterlijk binnen honderdtachtig dagen na de kennisgeving van de beslissing, vermeld in het eerste lid, uitgevoerd."},{"id":"e3","sourceId":"flemish-soil-decree-2006","passageId":"p-fc73c9266de8d92c73dd1553","versionId":"1256774","versionStart":"2017-02-23","quote":"De verplichting om onder leiding van een bodemsaneringsdeskundige de maatregelen tot behandeling van bodemverontreiniging bij schadegevallen onverwijld uit te voeren, rust op de volgende persoon :"},{"id":"e4","sourceId":"flemish-soil-decree-2006","passageId":"p-fc73c9266de8d92c73dd1553","versionId":"1256774","versionStart":"2017-02-23","quote":"1° de exploitant, vermeld in titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, als op de grond waar de bodemverontreiniging tot stand is gekomen een inrichting of activiteit gevestigd is die vergunnings- of meldingsplichtig is krachtens titel V;"},{"id":"e5","sourceId":"flemish-soil-decree-2006","passageId":"p-fc73c9266de8d92c73dd1553","versionId":"1256774","versionStart":"2017-02-23","quote":"2° bij gebrek aan een exploitant : de gebruiker van de grond waar de bodemverontreiniging tot stand kwam;"},{"id":"e6","sourceId":"flemish-soil-decree-2006","passageId":"p-fc73c9266de8d92c73dd1553","versionId":"1256774","versionStart":"2017-02-23","quote":"3° bij gebrek aan een exploitant en gebruiker : de eigenaar van de grond waar de bodemverontreiniging tot stand kwam."},{"id":"e7","sourceId":"flemish-soil-decree-2006","passageId":"p-9be3b495b3658523159c337e","versionId":"1329939","versionStart":"2019-04-01","quote":"De termijnen verstrijken om middernacht van de laatste dag. Als de laatste dag een zaterdag, zondag of wettelijke feestdag is, verloopt de termijn de eerstvolgende werkdag."},{"id":"e8","sourceId":"flemish-soil-decree-2006","passageId":"p-6948cb17a7411ef3dba1ca7b","versionId":"1329960","versionStart":"2018-02-12","quote":"De bepalingen van deze afdeling zijn enkel van toepassing op schadegevallen die gemeld worden bij de bevoegde overheid binnen een termijn van dertig dagen nadat ze zich hebben voorgedaan en waarbij de effectieve behandeling van de bodemverontreiniging maximaal honderdtachtig dagen duurt."}],"actor":{"text":"Responsible person under Article 80: qualifying operator, failing that the user, failing both the owner","evidenceIds":["e4","e5","e6"]},"action":{"text":"Execute the soil contamination treatment measures under the direction of a soil remediation expert without delay.","evidenceIds":["e2","e3"]},"conditions":[{"text":"This section of the decree applies only to damage incidents that are reported to the competent authority within thirty days after they occurred and for which the actual treatment of the soil contamination lasts at most 180 days (Article 74).","evidenceIds":["e8"]},{"text":"The competent authority establishes a damage incident and imposes treatment measures under Article 76 paragraph 2.","evidenceIds":["e1","e2"]}],"timing":[{"text":"Carry out treatment without delay; the outer deadline is 180 days after notification of the authority's decision.","evidenceIds":["e2","e3"]},{"text":"Subject to a contrary provision, apply Article 4 paragraph 1 deadline expiry at midnight, extended to the next working day if the last day is a Saturday, Sunday or statutory public holiday.","evidenceIds":["e7"]}],"limitations":["Draft reading of archived Article 76. (Codex version 1248621; publisher start 2015-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required.","The authority's separate 30-day notification duty under Article 76 paragraph 2 remains distinct; this proposition does not assert that duty as the actor's obligation. Apply Article 4 paragraph 1 notification-method-specific starting rules and any contrary provisions before computing a date. Article 76 paragraph 1 immediate incident reporting is separate."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-01","evidenceIds":["e7"],"note":"Start of the archived Codex Vlaanderen version of Art. 4, the latest version start among the quoted passages; Art. 4 only sets how the period expires. The treatment duty and its scope are archived in versions from earlier dates: Art. 76 from 1 January 2015, Art. 80 from 23 February 2017 and Art. 74 from 12 February 2018. An earlier version of Art. 4 may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-abca707e-abce-4eb0-89d6-ad5971efc74f

- inputSha256: `f0954757d18e44ebb946479c6b34927ed6f1d82e2ffb572db5c89807339117fb`
- dependencyDigests: `{}`
- passages: chamber-doc-53-3053-001/p-880fa6b9c1ae2de04db9e81a (context), chamber-doc-53-3053-001/p-a72d7e58f5a2a9e5943d3cd7 (cited), chamber-doc-53-3053-001/p-e9e85d949e097018ae5df678 (context), chamber-doc-53-3053-001/p-1f3886f2ad44718869d1653a (context), chamber-doc-53-3053-001/p-39a4b2d73938371b2fe08b1a (cited), chamber-doc-53-3053-001/p-77da3347496daf3a56b51bf5 (context), chamber-doc-53-3053-001/p-c6bbdc6e82c89a0f6c1f9b3f (context), chamber-doc-53-3053-001/p-13c5deea8257cebd864c7468 (cited), chamber-doc-53-3053-001/p-37028b7a36c88fd9283395af (context), chamber-doc-53-3053-001/p-ecf85fbe1fe8a02254dc1ed7 (context), chamber-doc-53-3053-001/p-72e465e1037955e1abc4482d (cited), chamber-doc-53-3053-001/p-d89733b324a991629b260781 (context), welfare-act-1996/p-fee3bfac3d569f2235fc79c7 (context), welfare-act-1996/p-0a8f45901d2b6dd94223209b (cited), welfare-act-1996/p-08e7192b9c52777d0f568d10 (context), presence-registration-act-2013-12-08/p-cedfae87ff560ee519290f06 (context), presence-registration-act-2013-12-08/p-2d48060660ea96eb7bf9df23 (cited), presence-registration-act-2013-12-08/p-bd136e3cdc14d2d1361e6f8d (context), presence-registration-act-2013-12-08/p-684e757d7515ff91cb3daf66 (context), presence-registration-act-2013-12-08/p-dad4c71f48f81b06a2585811 (cited), presence-registration-act-2013-12-08/p-b1a5018998a2debb80b4a6d2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-abca707e-abce-4eb0-89d6-ad5971efc74f","kind":"reference","title":"Welfare Act art. 31ter § 3 (wording from 25 February 2023): the King sets the conditions of the presence-registration system, including the precise moment of sending data, after the opinion of the Data Protection Authority","actor":{"text":"The King, by decree deliberated in the Council of Ministers, after the opinion of the Data Protection Authority (art. 31ter § 3).","evidenceIds":["e8","e9"]},"action":{"text":"Art. 31ter § 3 leaves to the King the system's characteristics, maintenance rules, data content, sending rules (in particular the precise moment of sending), the authorised registration means and their technical specifications, and which data need not be registered because they are already available to the authority electronically and can be used under this Act.","evidenceIds":["e10","e1","e2","e3","e4","e5"]},"exceptions":[{"text":"The memorandum states that data already held in a government database need not be transmitted again.","evidenceIds":["e3","e6","e7"]}],"timing":[{"text":"The moment of sending data to the database is left to royal decree.","evidenceIds":["e2","e5","e10"]},{"text":"From 1 April 2014 to 24 February 2023 the opinion required was that of the Privacy Commission (Act of 8 December 2013, art. 8, as in the bill); since 25 February 2023 it is that of the Data Protection Authority. The list of matters left to the King did not change.","evidenceIds":["e12","e13","e11"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","The French and Dutch quotes from chamber-doc-53-3053-001 come from the bill and explanatory memorandum of 8 October 2013, which are preparatory documents, not law. The adopted Act of 8 December 2013 (presence-registration-act-2013-12-08, art. 8) has the same list of matters and is quoted next to them. The erratum of 4 April 2014 to that Act is not archived separately.","Flie note: this presence registration is known as Checkinatwork (CIAW). This record states only the power given to the King; the rules set under it are in the royal decree of 11 February 2014.","Cross-check 2026-12-08: the adopted implementing decree is archived as royal-decree-2014-02-11. Art. 4, second paragraph (passage p-83d021b5b8f853768ab857b0), requires the data to have been transmitted and to have been the subject of a receipt to the registration device, 'indien dit apparaat in die mogelijkheid voorziet', when the person enters the workplace; art. 11, 3° (passage p-85048cb9293701581ed907fe) requires another automatic method to register at the latest on the day itself and at the latest when the person enters. royal-decree-2026-09-16 arts. 2 to 7 (passages p-6300bf80eed500424e7432b0, p-7412a034d6f16461bb829bb7, p-b90ddd7a25bc1dc89bc84294, p-8632a5194e337feac5cf1771, p-c60d4822b09911c814937dc7, p-4617b88c54dead12f42851db) remove anticipatory registration and keep the RSZ receipt timestamp as registration time, in force 1 January 2027 (art. 8, passage p-234af3c95525b1b18e73b4d0). That decree (arts. 1 to 7) does not amend art. 4, second paragraph, or art. 11, 3°, which still tie timing to entry into the workplace, and adds no timing rule for the departure registration; the timing of the OUT registration therefore rests only on Programme Act 2026 arts. 124, 126 and 127, which is unsettled at decree level. Current force not certified.","Cross-check 2026-12-08: the Justel copy checkinatwork-amendment-royal-decree-2026-09-16 (art. 2, passage p-c603c4996ac6e7824e269587; art. 4, passage p-f546d0b63c25d6d5a5e07ee9; art. 8, passage p-58a882a36626cf89fd8e3060; Justel gives entry into force on 1 January 2027) has the same wording as the Gazette copy royal-decree-2026-09-16 (passages p-6300bf80eed500424e7432b0 to p-234af3c95525b1b18e73b4d0). From 1 January 2027 it deletes anticipatory registration from royal-decree-2014-02-11 art. 4, repeals art. 10 (advance registration for up to 31 calendar days, cancellable until the end of the day), the last sentence of art. 7, 4° (days of actual presence for an advance registration) and art. 11, 5°, limits art. 9 to immediate registration, and replaces art. 8, 6° by one registration time: the moment the sent data are recorded in the database, timestamped by the RSZ on receipt. The archived royal-decree-2014-02-11 lists this decree among its amendments (passage p-5c8b0733cd9f1733d8c4d5b7, articles 1, 4 and 7 to 11) but its text, updated to 19 December 2022, still shows the pre-2027 wording (e.g. art. 10, passage p-0b0c73c734c4188d398d4119). Current force not certified.","Cross-check 2026-12-08 (round I; guidance and advisory opinions, not law): beswic-check-out-at-work-2026-10-09 (passage p-b278fda4a3de262f73aafe01) and hrpbw-advice-281-check-out-construction (passage p-3b680f377d402f932ce39af3) describe the Programme Act of 30 May 2026, arts. 124 to 131, and the royal decree of 16 September 2026 as requiring IN and OUT registration in real time by the person himself at the workplace, at the start and end of the activity, with anticipatory registration by the employer abolished; Beswic adds that the (sub)contractor must ensure that check-out is possible in practice. news-construction-check-out-2026-02-14 (press release on the Council of Ministers of 13 February 2026, passage p-86fb15875223b8fe6e2ff18a) says the departure registration must be made immediately and on site. The RSZ leaflet rsz-ciao-leaflet-construction (passage p-adb995d376d6050a86c68b41) tells workers to register on arrival (IN) and on leaving (OUT), immediately and on site. This matches the archived law texts (Programme Act 2026 arts. 126 and 127; royal-decree-2026-09-16 arts. 2 to 7) and settles nothing beyond them. Current force not certified.","Cross-check 2026-12-09 (RSZ technical guidance, not law; rsz-checkinatwork-rest-user-guide-1-4 passages p-1926ae2ebd268f41dcf50512 and p-8570e9f1a7a71062027cf3ef, rsz-checkinatwork-procedures-v5 passage p-6477781f8cea0e9b59b4024c): for the 'Check in and out at work' REST webservice RSZ says registrations must be made in real time and that registrations sent more than 10 minutes late 'are not accepted'; elsewhere the same texts treat an exceeded time limit as a remark (CIAO_32), which does not fully agree. The guide (version 1.4 of 3 September 2026) does not say the 10-minute limit will apply to works in immovable property. 'Immediately' in art. 31quinquies is still not defined by law."],"jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"chamber-doc-53-3053-001","passageId":"p-a72d7e58f5a2a9e5943d3cd7","quote":"4° les modalités de l’envoi des données, en particulier"},{"id":"e2","sourceId":"chamber-doc-53-3053-001","passageId":"p-a72d7e58f5a2a9e5943d3cd7","quote":"le moment précis de l’envoi;"},{"id":"e3","sourceId":"chamber-doc-53-3053-001","passageId":"p-a72d7e58f5a2a9e5943d3cd7","quote":"sont déjà disponibles ailleurs de manière électronique"},{"id":"e4","sourceId":"chamber-doc-53-3053-001","passageId":"p-39a4b2d73938371b2fe08b1a","quote":"4° les modalités de l’envoi des données, en par-"},{"id":"e5","sourceId":"chamber-doc-53-3053-001","passageId":"p-13c5deea8257cebd864c7468","quote":"gegevens, inzonderheid het tijdstip van doorsturen;"},{"id":"e6","sourceId":"chamber-doc-53-3053-001","passageId":"p-72e465e1037955e1abc4482d","quote":"que les données qui sont déjà reprises dans une base"},{"id":"e7","sourceId":"chamber-doc-53-3053-001","passageId":"p-72e465e1037955e1abc4482d","quote":"faire enregistrer leur présence sur chantier. Il est évident"},{"id":"e8","sourceId":"welfare-act-1996","passageId":"p-0a8f45901d2b6dd94223209b","quote":"§ 3. [3 Na advies van de Gegevensbeschermingsautoriteit, overeenkomstig artikel 36, lid 4, van de Verordening (EU) 2016/679"},{"id":"e9","sourceId":"welfare-act-1996","passageId":"p-0a8f45901d2b6dd94223209b","quote":"bepaalt de Koning, bij een besluit vastgesteld na overleg in de Ministerraad, de voorwaarden en de nadere regels waaraan het registratiesysteem moet beantwoorden inzonderheid :"},{"id":"e10","sourceId":"welfare-act-1996","passageId":"p-0a8f45901d2b6dd94223209b","quote":"1° de eigenschappen van het systeem;\n2° de nadere regels betreffende het bijhouden van het systeem;\n3° de inlichtingen die het systeem moet bevatten betreffende de op te nemen gegevens;\n4° de nadere regels voor het doorsturen van de gegevens, inzonderheid het tijdstip van doorsturen;\n5° de verschillende registratiemiddelen en hun technische specificaties die toegelaten zijn om zich te registreren;\n6° welke gegevens niet moeten geregistreerd worden indien ze reeds op elektronische wijze elders beschikbaar zijn voor de overheid en gebruikt kunnen worden in het kader van deze wet."},{"id":"e11","sourceId":"welfare-act-1996","passageId":"p-0a8f45901d2b6dd94223209b","quote":"(3)<W 2022-12-26/33, art. 6, 044; Inwerkingtreding : 25-02-2023>"},{"id":"e12","sourceId":"presence-registration-act-2013-12-08","passageId":"p-2d48060660ea96eb7bf9df23","quote":"§ 3. Na advies van de Commissie voor de bescherming van de persoonlijke levenssfeer, bepaalt de Koning"},{"id":"e13","sourceId":"presence-registration-act-2013-12-08","passageId":"p-dad4c71f48f81b06a2585811","quote":"de artikelen 6 tot 14 treden in werking op 1 april 2014;"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-02-25","evidenceIds":["e11"],"note":"Start of the present wording: the Act of 26 December 2022, art. 6 replaced the Privacy Commission by the Data Protection Authority. The delegation itself has applied since 1 April 2014."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text. Art. 124 of the Programme Act of 30 May 2026 changes § 2 of art. 31ter from 1 January 2027, not § 3."},"verifiedOn":"2026-12-24"}}
```

## lk-c044a2d8-f4bc-48e9-a55d-8cfe9aedb5bd

- inputSha256: `e15d02105f80e8f3dba05c4151b9d744f5d6b2aea231981dd51d514e6588828e`
- dependencyDigests: `{}`
- passages: royal-decree-2007-12-27-gazette/p-aae736c5d95667989f3d3104 (context), royal-decree-2007-12-27-gazette/p-d988675a2a09a95dca765643 (cited), royal-decree-2007-12-27-gazette/p-72074cc781ccf3d378c7f784 (context), royal-decree-2007-12-27-gazette/p-189afc8ccc76624d88bdc10b (context), royal-decree-2007-12-27-gazette/p-599b4848b7d9479eb122ba17 (cited), royal-decree-2007-12-27-gazette/p-c0bf1c7a18f217f8e15000b7 (context), royal-decree-2007-12-27-gazette/p-519e4e20a2e6315a9192637c (cited), royal-decree-2007-12-27-gazette/p-1c7f16d32d3806bef7ad35ec (context), royal-decree-2007-12-27-gazette/p-4083216cfef2752be828b42f (context), royal-decree-2007-12-27-gazette/p-fc00c2c49022fdb24a8d0bef (cited), royal-decree-2007-12-27-gazette/p-b74ad4a3ac742c2d167ca9b0 (cited), royal-decree-2007-12-27-gazette/p-7b8825f6ded670931aa1e7e7 (cited), royal-decree-2007-12-27-gazette/p-3a9e81f0586978d2b99b7617 (context), royal-decree-2007-12-27-gazette/p-d5e8e6aa417cb84dcd45ee53 (cited), royal-decree-2007-12-27-gazette/p-085febe83d7b63c5528017cd (cited), royal-decree-2007-12-27-gazette/p-3c85a0304bc33e64fc0911be (context), withholding-registration-royal-decree-2012-08-03/p-c04ea9a9b142e80d51723b61 (context), withholding-registration-royal-decree-2012-08-03/p-b1d1808fd998b4f680cf0380 (cited), withholding-registration-royal-decree-2012-08-03/p-c367fdfbff202daaca6c5b6c (cited), withholding-registration-royal-decree-2012-08-03/p-b6889dbf5302aa332e107e09 (context), royal-decree-2007-12-27/p-7fa6f334e70afbc44886ca3b (cited), royal-decree-2007-12-27/p-495c6b70dee912579118c274 (context), royal-decree-2007-12-27/p-a6ed944058d8be9e80fc7d9b (context), royal-decree-2007-12-27/p-0daa2fb36853f22c49081309 (cited), royal-decree-2007-12-27/p-9c6eb27dab8ed6bcdf683428 (context), royal-decree-2007-12-27/p-00fa098e91b0d57733c2e7e8 (context), royal-decree-2007-12-27/p-fba97f91f589c386c3b35389 (cited), royal-decree-2007-12-27/p-5edf25e72d2970eb0f0c7669 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c044a2d8-f4bc-48e9-a55d-8cfe9aedb5bd","kind":"amendment","title":"Royal decree of 27 December 2007: published in the Moniteur belge of 31 December 2007 (ed. 4), in force since 1 January 2008, abrogated the royal decree of 26 December 1998; its rules on contractor registration ended on 31 August 2012 and its title was replaced from 1 January 2020","actor":{"text":"Royal decree of 27 December 2007, under its first title executing articles 400, 401, 403, 404 and 406 CIR 92 and article 30bis of the Act of 27 June 1969; from 1 January 2020 it has another title (art. 53 of the recovery code, arts. 12, 30bis and 30ter of the Act of 27 June 1969 and art. 6ter of the Welfare Act).","evidenceIds":["e1","e6","e12"]},"action":{"text":"Abrogated the royal decree of 26 December 1998 and entered into force on 1 January 2008 (urgency invoked for that date). Decisions taken under the 1978 and 1998 decrees remained valid. Past transitional rule: registration or radiation files pending on 1 January 2008 continued under the 1998 rules unless the new rules were more favourable; this has no object any more since the registration rules were repealed from 1 September 2012.","evidenceIds":["e3","e4","e5","e7","e8","e9","e10","e11"]},"exceptions":[{"text":"Past exception: articles 2 § 5, 3 last paragraph and 9 § 1 last paragraph applied only to applications filed from the creation of the central registration commission (see the application-route proposition). Arts. 1 to 18 of the decree were repealed from 1 September 2012.","evidenceIds":["e5","e9","e10","e11"]}],"timing":[{"text":"Signed at Châteauneuf-de-Grasse on 27 December 2007; published in the Moniteur belge of 31 December 2007, fourth edition (page header 66275 on the report pages); in force 1 January 2008.","evidenceIds":["e2","e5","e6"]},{"text":"Arts. 1 to 18, with the rules on contractor registration, were repealed from 1 September 2012 (royal decree of 3 August 2012, arts. 1 and 2). The title of the decree was replaced from 1 January 2020 (royal decree of 20 December 2019, art. 14). The decree itself still stands in the consolidated text with amendments published up to 12 February 2026, including arts. 35 and 43.","evidenceIds":["e9","e10","e11","e12","e13","e14","e15"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Source is the Belgian Official Gazette of 31 December 2007, fourth edition, a bilingual two-column PDF also containing unrelated acts; quotes are short French or Dutch fragments from one extracted line. Check the original page visually.","A parallel proposition may exist from the archived consolidated copy royal-decree-2007-12-27 (handled separately); reconcile before review.","Gazette page numbers are taken from running headers; the decree's own first page and NUMAC (C-2007/03609 shown on the report title) should be confirmed in the original. Later amendments of the other articles are not stated here.","Cross-check 2026-12-08: the consolidated Justel copy royal-decree-2007-12-27 (p-7fa6f334e70afbc44886ca3b) records publication in the Belgisch Staatsblad of 31-12-2007, page 66272, entry into force 01-01-2008 and ELI number 2007003609; its art. 42 (p-a6ed944058d8be9e80fc7d9b) repeals the royal decree of 26 December 1998 and art. 43 (p-0daa2fb36853f22c49081309) sets entry into force on 1 January 2008, except arts. 2 § 5, 3 last paragraph and 9 § 1 last paragraph, which apply from the creation of the central registration commission.","Arts. 35 and 36 are not formally repealed in the consolidated text; that they have no object left for contractor registration is a conclusion from the repeal of the registration rules, not a statement in the texts. After that repeal, arts. 1 to 3 received other content (consolidated text royal-decree-2007-12-27)."],"jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-d988675a2a09a95dca765643","quote":"27 DECEMBRE 2007. — Arrêté royal portant exécution des"},{"id":"e2","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-599b4848b7d9479eb122ba17","quote":"MONITEUR BELGE — 31.12.2007 − Ed. 4 — BELGISCH STAATSBLAD 66275"},{"id":"e3","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-519e4e20a2e6315a9192637c","quote":"Vu l’urgence motivée par la nécessité de faire entrer en vigueur à la"},{"id":"e4","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-fc00c2c49022fdb24a8d0bef","quote":"Art. 42. L’arrêté royal du 26 décembre 1998 portant exécution des"},{"id":"e5","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-b74ad4a3ac742c2d167ca9b0","quote":"Art. 43. Le présent arrêté entre en vigueur le 1er janvier 2008 à"},{"id":"e6","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-7b8825f6ded670931aa1e7e7","quote":"Donné à Châteauneuf-de-Grasse, le 27 décembre 2007."},{"id":"e7","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-d5e8e6aa417cb84dcd45ee53","quote":"travailleurs, restent valables."},{"id":"e8","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-085febe83d7b63c5528017cd","quote":"Art. 36. A moins que les nouvelles règles ne soient plus avantageu-"},{"id":"e9","sourceId":"withholding-registration-royal-decree-2012-08-03","passageId":"p-b1d1808fd998b4f680cf0380","quote":"De artikelen 1 tot 18 van het koninklijk besluit van 27 december 2007"},{"id":"e10","sourceId":"withholding-registration-royal-decree-2012-08-03","passageId":"p-c367fdfbff202daaca6c5b6c","quote":"Art. 2. Treden in werking op 1 september 2012 :"},{"id":"e11","sourceId":"withholding-registration-royal-decree-2012-08-03","passageId":"p-c367fdfbff202daaca6c5b6c","quote":"2° dit besluit."},{"id":"e12","sourceId":"royal-decree-2007-12-27","passageId":"p-7fa6f334e70afbc44886ca3b","quote":"welzijn van de werknemers bij de uitvoering van hun werk <Opschrift vervangen door <KB 2019-12-20/02, art.\n14, 010; Inwerkingtreding : 01-01-2020>>"},{"id":"e13","sourceId":"royal-decree-2007-12-27","passageId":"p-7fa6f334e70afbc44886ca3b","quote":"Situatie : De van kracht zijnde wijzigingen, gepubliceerd tot en met 12-02-2026, zijn verwerkt."},{"id":"e14","sourceId":"royal-decree-2007-12-27","passageId":"p-0daa2fb36853f22c49081309","quote":"Art. 43. Dit besluit treedt in werking op 1 januari 2008 met uitsluiting van de artikelen 2, § 5, 3, laatste lid, en 9, §"},{"id":"e15","sourceId":"royal-decree-2007-12-27","passageId":"p-fba97f91f589c386c3b35389","quote":"Art. 35. De beslissingen die zijn genomen in uitvoering van de bepalingen van het koninklijk besluit van 5"}],"legalValidity":{"publication":{"status":"KNOWN","value":"2007-12-31","evidenceIds":["e2"],"note":"Belgian Official Gazette of 31 December 2007, fourth edition."},"applicationFrom":{"status":"KNOWN","value":"2008-01-01","evidenceIds":["e5","e14"],"note":"Art. 43 of the decree. The registration provisions named there had a later start that is not in the archive."},"applicationUntil":{"status":"OPEN_ENDED","note":"The decree still stands in the consolidated text (amendments published up to 12 February 2026). This does not hold for its rules on contractor registration, which were repealed from 1 September 2012."},"verifiedOn":"2026-12-24"}}
```

## lk-e67804d1-3e1d-4dbc-bbc1-d842a7a70134

- inputSha256: `a8e23a85be746710bca994b01ea3dae74fb99a8a11731de9297060b1e17ab958`
- dependencyDigests: `{}`
- passages: chamber-55-3697-010/p-5120472ffe190183744f2aba (context), chamber-55-3697-010/p-9e57f9c0d5395d24ade267b0 (cited), chamber-55-3697-010/p-70254f8d67756d2787036707 (context), chamber-55-3697-010/p-63b169359d11cbfbcdf0eac7 (context), chamber-55-3697-010/p-3367abac23e995b395d3ab57 (cited), chamber-55-3697-010/p-9e3d1c47aa5313afa583b4d9 (context), chamber-55-3697-010/p-f074b874c5ac6b2294b36c8b (cited), chamber-55-3697-010/p-110ad9d1ee03692425fae3d4 (cited), chamber-55-3697-010/p-b1bdc8a7ecfefc702c02df03 (context), chamber-55-3697-010/p-0ae6a0d12dcbaf57ba7e93ae (context), chamber-55-3697-010/p-3c09272bc861a80994af26ef (cited), chamber-55-3697-010/p-e80713ba711c67a5f01ed69b (cited), chamber-55-3697-010/p-097f9b453c80f48f32e947f4 (context), chamber-55-3697-010/p-235750abc91642c022a11f6c (context), royal-decree-38-1967/p-4c6c87b18309417acc0e3a2c (context), royal-decree-38-1967/p-480d18105e50960318975559 (cited), royal-decree-38-1967/p-072f5b1e24ca60449d04edec (cited), royal-decree-38-1967/p-a8382f1f93e77579d87b517e (context), royal-decree-38-1967/p-b318df032fa7a5a808cf9e5c (cited), royal-decree-38-1967/p-d12402609870d65fa559f543 (context), royal-decree-38-1967/p-2f2ee966dc507a7bc4fe10a6 (cited), royal-decree-38-1967/p-0f8b25bafad149baef83f111 (context), royal-decree-38-1967/p-c287c94742d6a704410f9234 (cited), royal-decree-38-1967/p-1021c54531de4522bf34e157 (context), rsvz-withholding/p-5f368046fac871b02eed15f9 (context), rsvz-withholding/p-cad576cd9653848a9dc1675c (cited), rsvz-withholding/p-58f81968a90bdee165ffc20f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e67804d1-3e1d-4dbc-bbc1-d842a7a70134","kind":"financial","title":"RSVZ withholding fine (royal decree no. 38, art. 17bis, § 1quinquies): 15% of the amount owed excluding VAT per infringement, at most EUR 2,232.14, indexed (EUR 10,578.23 for 2026 per RSVZ); the maximum amounts named in the 2023 committee report are not the law","actor":{"text":"Principal or contractor that has not paid over the 15% withholding of art. 15/1, § 6, of royal decree no. 38. The committee report (preparatory work, not law) speaks more loosely of self-employed persons and companies that do not comply with the obligations in the chapter.","evidenceIds":["e11","e2","e6","e10"]},"action":{"text":"Incurs an administrative fine per infringement established by a competent RSVZ/INASTI official. The committee report (preparatory work, not law) says that fines are meant to encourage compliance, that INASTI applies them and may take mitigating circumstances into account, and that the fines collected go to RSZ/ONSS Global Management.","evidenceIds":["e11","e12","e1","e6","e7","e8","e9"]},"exceptions":[{"text":"Mitigating circumstances: the official may set the fine below the amount of § 1quinquies, but not below 40% of it (art. 17bis, § 2). A committee member asked whether such room risks arbitrary sanctions.","evidenceIds":["e15","e7","e8"]}],"timing":[{"text":"In force from 1 July 2024 (Justel note).","evidenceIds":["e18"]}],"quantities":[{"text":"Fine per infringement: the amount of art. 15/1, § 6 (15% of the amount owed, excluding VAT), limited to EUR 2,232.14. That limit is linked to the index of art. 14, § 1, and adjusted each 1 January. RSVZ guidance (not law) gives EUR 10,578.23 for 2026; that figure holds for 2026 only.","evidenceIds":["e11","e14","e13","e19"]},{"text":"Repetition within the year after notification of the decision imposing the fine: a fine of double the amount of art. 15/1, § 6, may be imposed.","evidenceIds":["e17","e16"]},{"text":"Preparatory work, not law: one member said that a maximum of EUR 10,000 in the preliminary draft was reduced to EUR 2,223.14 in the bill; the minister said that a maximum of EUR 2,500 was raised to EUR 10,000. The adopted text has EUR 2,232.14, indexed; do not use the amounts of the report.","evidenceIds":["e2","e3","e4","e5","e11"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","The committee report (Chamber DOC 55 3697/010, 14 December 2023, Social Affairs committee, on arts. 65-81 of the draft Programme Act) is preparatory work, not law. The claims now rest on the adopted art. 17bis of royal decree no. 38 (amended by the Programme Act of 22 December 2023, art. 66); the report is quoted only as history.","The report records two differently worded accounts of the maximum fine (EUR 10,000 'reduced' to EUR 2,223.14 versus EUR 2,500 raised to EUR 10,000); do not use either figure. They are reconcilable rather than contradictory: 10,000 / 2,232.14 ≈ 4.480 and 2,500 / 558.55 ≈ 4.476, about the same index coefficient, so both accounts fit a cap raised to about EUR 10,000 in indexed terms, written in the bill as EUR 2,232.14 at index 142.75 (as EUR 2,500 was roughly the indexed EUR 558.55); Ms Samyn appears to read the base amount as a reduction, and '2.223,14' looks like a misprint for 2,232.14. This is an inference from the ratio, not a text (chamber-55-3697-010 p-110ad9d1ee03692425fae3d4, p-3367abac23e995b395d3ab57). Cross-check 2026-12-08: royal-decree-38-1967 (Justel consolidation to amendments published by 1 June 2026, copy dated 9 June 2026) art. 17bis, § 1quinquies (passage p-480d18105e50960318975559) sets the fine for not transferring the withholding at the amount referred to in art. 15/1, § 6 (15% of the amount owed, excluding VAT) per infringement, capped at EUR 2,232.14 linked to the art. 14, § 1 index; § 2 (p-072f5b1e24ca60449d04edec) allows a reduction to 40% for mitigating circumstances; § 2/1 (p-2f2ee966dc507a7bc4fe10a6) allows double the § 6 amount on repetition within a year. RSVZ guidance (rsvz-withholding p-cad576cd9653848a9dc1675c) states a cap of EUR 10,578.23 for 2026; 10,578.23/2,232.14 is about 4.739, the same ratio as the 2026 threshold to EUR 558.55, consistent with indexation of the statutory base amount. Correction 2026-12-08: the coefficient is archived (rsvz-index-royal-decree-2025-11-25, see the index cross-check line). Current force not certified. The report's 'EUR 2,223.14' does not match the enacted EUR 2,232.14.","The discussion does not consistently say which obligation each fine covers. This record states the fine for the withholding only; the fines for not registering working partners or helpers (art. 17bis, §§ 1ter and 1quater) are in separate records.","Allocation of fine revenue (e9) is the minister's answer in committee. Cross-check 2026-12-08: royal-decree-38-1967 (Justel consolidation to amendments published by 1 June 2026, copy dated 9 June 2026) art. 17ter (passages p-c86bfa37bb258569bb146e84, p-c9843e905de211d1e55aaaf6) charges the social insurance funds with collecting the fines and treats them as social contributions for collection; budget allocation of the revenue is not stated in the archived text. Current force not certified.","Cross-check 2026-12-08: royal-decree-38-1967 (Justel consolidation to amendments published by 1 June 2026, copy dated 9 June 2026) art. 17bis, §§ 1ter and 1quater (passages p-e2fba2723173ccba9091b246, p-4c6c87b18309417acc0e3a2c) set EUR 500 to 4,000 per infringement for not or not correctly completing the art. 23bis/1 (working partner) or 23bis/2 (helper) formalities, with directors or managers jointly liable for the company fine; § 2/1 (p-2f2ee966dc507a7bc4fe10a6) sets EUR 1,000 to 8,000 on repetition within a year; § 2 (p-072f5b1e24ca60449d04edec) allows reduction to 40% of the minimum. Unlike § 1quinquies, these amounts carry no indexation clause in the text. Current force not certified.","Cross-check 2026-12-08: rsvz-index-royal-decree-2025-11-25 (royal decree of 25 November 2025, Belgian Official Gazette 5 December 2025, in force 1 January 2026; title p-a1ccda9c0691cabdda4fbbec, art. 2 p-cb7f929800f8beb7018a62ca) art. 1, 2° (p-81cb17e8ca081ab0a73e28b2) sets the fraction of royal decree no. 38 art. 14, § 1 for the contributions due for 2026 at 676.50/142.75 (about 4.73905). royal-decree-38-1967 art. 14, § 1 (p-c52c3e95f94f083526d91b76) ties its amounts to index 142.75 and multiplies them each year by that fraction; art. 15/1, § 1, 5° (p-598ed73ca5f65638c93131da) and art. 17bis, § 1quinquies (p-480d18105e50960318975559) link EUR 558.55 and EUR 2,232.14 to the art. 14, § 1 index and adjust them each 1 January. EUR 558.55 × 676.50/142.75 = EUR 2,646.9988 (EUR 2,647.00 rounded) and EUR 2,232.14 × 676.50/142.75 = EUR 10,578.2326 (EUR 10,578.23 rounded), which are the RSVZ guidance figures for 2026. The index decree names only arts. 11 and 14 of royal decree no. 38, not arts. 15/1 or 17bis, and no archived text states the rounding; that this fraction is the coefficient for these two amounts follows from the 'gekoppeld aan het indexcijfer bedoeld in artikel 14, § 1' wording and is confirmed by the arithmetic and the guidance. The fraction covers 2026 only; each later year needs its own decree. Current force not certified.","Cross-check 2026-12-08: dlpa-withholding-self-employed-2026-10-01 (private-sector commentary, not law and not an official RSVZ, RSZ or FOD Financiën position; it carries less weight than their guidance and none against the law text; p-7c1d5dff22339172a4742dfb) gives the fine as 15% of the invoice amount, capped at EUR 10,578.23 for 2026, doubled without cap on repeated non-compliance, and a red status for a principal in the construction or cleaning sector that leaves the fine unpaid. The cap matches the RSVZ guidance and the index computation; the doubling matches royal-decree-38-1967 art. 17bis, § 2/1 (p-2f2ee966dc507a7bc4fe10a6: double the art. 15/1, § 6 amount on repetition within a year, no cap stated).","Contradiction: dlpa-withholding-self-employed-2026-10-01 (p-a1c29d4f3fec3af9eb3cc400, p-7c1d5dff22339172a4742dfb) says a principal that does not apply the RSVZ withholding can also be held liable for the (sub)contractor's debts, whereas royal-decree-38-1967 art. 15/1 (p-2568cc1f49a6be9966f4b97e to p-d1fd1bc5f33efbce48d7361d) contains no joint liability of the principal and art. 17bis, § 1quinquies (p-480d18105e50960318975559) provides only the fine. No archived text found supports DLPA's statement; it is private commentary and does not override the law text.","Cross-check 2026-12-08: liantis-rsvz-withholding (guidance, not law; p-b8c2a48ad25602f8c4d9af8a) gives the fine as 15% of the invoice amount (with a cap), doubled without cap on repeated non-compliance, and warns that a principal in construction or cleaning that leaves the fine unpaid can itself show red. oeccbb-inasti-withholding-2026-10-26 (guidance, not law; p-d18d3bac23a17600b926177c, p-30d77c2f99fc61e4d60d94c2) cites INASTI for 15% of the total invoice amount capped at EUR 10,578.23 for 2026, indexed each year; it says the base (excluding or including VAT) must be checked against the consolidated art. 15/1, that the preliminary draft before the General Management Committee (opinion 2023/17) set the fine equal to the amount that should have been withheld, and that an unpaid fine is itself a counted social debt. The archived art. 17bis, § 1quinquies (royal-decree-38-1967 p-480d18105e50960318975559) answers OECCBB's open point: the fine is the art. 15/1, § 6 amount (15% excluding VAT) per infringement, capped at indexed EUR 2,232.14, and § 2/1 (p-2f2ee966dc507a7bc4fe10a6) doubles it on repetition within a year. Neither guidance source mentions joint liability of the principal, which supports the law text against DLPA's statement."],"jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181","REG-96ac678f-1845-4ae9-9916-89baa3ad985f"],"evidence":[{"id":"e1","sourceId":"chamber-55-3697-010","passageId":"p-9e57f9c0d5395d24ade267b0","quote":"prévues afin d’encourager tous les acteurs du secteur"},{"id":"e2","sourceId":"chamber-55-3697-010","passageId":"p-3367abac23e995b395d3ab57","quote":"maximale de 10.000 euros aux travailleurs indépendants"},{"id":"e3","sourceId":"chamber-55-3697-010","passageId":"p-3367abac23e995b395d3ab57","quote":"Le projet lui-même réduit ce montant à 2.223,14 euros."},{"id":"e4","sourceId":"chamber-55-3697-010","passageId":"p-110ad9d1ee03692425fae3d4","quote":"a été portée dans le projet à 10.000 euros."},{"id":"e5","sourceId":"chamber-55-3697-010","passageId":"p-110ad9d1ee03692425fae3d4","quote":"l’amende maximale de 2.500 euros, que cette amende"},{"id":"e6","sourceId":"chamber-55-3697-010","passageId":"p-3c09272bc861a80994af26ef","quote":"sanction est prévue et il revient à l’INASTI d’appliquer"},{"id":"e7","sourceId":"chamber-55-3697-010","passageId":"p-3c09272bc861a80994af26ef","quote":"la sanction et de moduler le montant de l’amende en"},{"id":"e8","sourceId":"chamber-55-3697-010","passageId":"p-e80713ba711c67a5f01ed69b","quote":"fonction de certaines circonstances atténuantes. Est-ce"},{"id":"e9","sourceId":"chamber-55-3697-010","passageId":"p-f074b874c5ac6b2294b36c8b","quote":"seront versées à l’ONSS-Gestion globale."},{"id":"e10","sourceId":"chamber-55-3697-010","passageId":"p-3367abac23e995b395d3ab57","quote":"et aux sociétés qui ne respecteront pas l’obligation de"},{"id":"e11","sourceId":"royal-decree-38-1967","passageId":"p-480d18105e50960318975559","quote":"§ 1quinquies. Loopt een administratieve geldboete ten bedrage van het bedrag bedoeld in artikel 15/1, § 6, op\nper vastgestelde inbreuk, doch evenwel begrensd tot een bedrag van 2.232,14 euro, de opdrachtgever of\naannemer die de in artikel 15/1, § 6, bedoelde storting niet verricht heeft"},{"id":"e12","sourceId":"royal-decree-38-1967","passageId":"p-480d18105e50960318975559","quote":"wanneer deze inbreuk vastgesteld is\ndoor een bevoegde ambtenaar van het Rijksinstituut voor de sociale verzekeringen der zelfstandigen"},{"id":"e13","sourceId":"royal-decree-38-1967","passageId":"p-480d18105e50960318975559","quote":"Het bedrag\nvan 2.232,14 euro is gekoppeld aan het indexcijfer bedoeld in artikel 14, § 1, en wordt op 1 januari van ieder jaar\naangepast."},{"id":"e14","sourceId":"royal-decree-38-1967","passageId":"p-b318df032fa7a5a808cf9e5c","quote":"is verplicht bij die betaling 15\npct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden\nen te storten aan het Rijksinstituut voor de sociale verzekeringen der zelfstandigen"},{"id":"e15","sourceId":"royal-decree-38-1967","passageId":"p-072f5b1e24ca60449d04edec","quote":"wanneer verzachtende omstandigheden aanwezig zijn, een\nadministratieve geldboete onder het in § 1, § 1ter en § 1quater vermelde minimumbedrag of onder het in §\n1quinquies vermelde bedrag opleggen zonder dat de geldboete lager mag zijn dan 40 pct. van dat bedrag."},{"id":"e16","sourceId":"royal-decree-38-1967","passageId":"p-2f2ee966dc507a7bc4fe10a6","quote":"geldboete bedoeld in § 1quinquies, kan een administratieve geldboete van het dubbele van het\nbedrag bedoeld in artikel 15/1, § 6, worden opgelegd."},{"id":"e17","sourceId":"royal-decree-38-1967","passageId":"p-2f2ee966dc507a7bc4fe10a6","quote":"Bij herhaling binnen het jaar dat volgt op de datum van kennisgeving van de beslissing tot oplegging van de\nadministratieve geldboete bedoeld in § 1quinquies"},{"id":"e18","sourceId":"royal-decree-38-1967","passageId":"p-c287c94742d6a704410f9234","quote":"(5)<W 2023-12-22/06, art. 66, 098; Inwerkingtreding : 01-07-2024>"},{"id":"e19","sourceId":"rsvz-withholding","passageId":"p-cad576cd9653848a9dc1675c","quote":"10.578,23 euro"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-07-01","evidenceIds":["e18"],"note":"Justel note (5) on art. 17bis: § 1quinquies, § 2, first paragraph, and § 2/1 come from the Programme Act of 22 December 2023, art. 66, in force 1 July 2024. RSVZ guidance (not law) has the withholding itself applied from 30 October 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked. The indexed limit of EUR 10,578.23 is for 2026 only."},"verifiedOn":"2026-12-24"}}
```

## lk-f57c7b27-1a52-407c-95ed-b40401ed2c64

- inputSha256: `9e3fc362161a7f06c943e22b71bbfb26d22df95874d123547c816f8e37d3141b`
- dependencyDigests: `{}`
- passages: pc124-rest-days-cao-binding-2023-01-08/p-6dbf8a6cb566fd52ddf2abdf (context), pc124-rest-days-cao-binding-2023-01-08/p-2cd41ea6651679bd205a73b9 (cited), pc124-rest-days-cao-binding-2023-01-08/p-e3c7890ddb4115af8cd290cf (context), pc124-rest-days-cao-binding-2023-01-08/p-58bdec29b8a4fd7e2f51dab1 (cited), pc124-rest-days-cao-binding-2023-01-08/p-558d216e861e8ce1106c92aa (context), pc124-rest-days-cao-binding-2023-01-08/p-a5301d39faeb2e6bc04fcb3a (context), pc124-rest-days-cao-binding-2023-01-08/p-01a6df808098f09f4262bf61 (cited), pc124-rest-days-cao-binding-2023-01-08/p-42f807f7a2d75532492c81a0 (cited), pc124-rest-days-cao-binding-2023-01-08/p-72d14e79719655567263bf72 (cited), pc124-rest-days-cao-binding-2023-01-08/p-297db637ccc0df0b8babec5b (cited), pc124-rest-days-cao-binding-2023-01-08/p-7c740ec3080198cabd2441b1 (context), pc124-rest-days-cao-binding-2023-01-08/p-342bb18537113dcc2fb44b32 (context), pc124-rest-days-cao-binding-2023-01-08/p-07d9da8d6258c5e262f38e65 (cited), pc124-rest-days-cao-binding-2023-01-08/p-e695ef4865e27bd2e32724ae (context), pc124-rest-days-cao-binding-2023-01-08/p-ae09644461bf83570ee8fc84 (context), pc124-rest-days-cao-binding-2023-01-08/p-21bfdc48681caaa5b53b6484 (cited), pc124-rest-days-cao-binding-2023-01-08/p-49cec96c331f9804de8a421e (context), pc124-rest-days-cao-binding-2023-01-08/p-202b79592648a452fdb85218 (context), pc124-rest-days-cao-binding-2023-01-08/p-b1b22c0b2c2d435922c11db8 (cited), pc124-rest-days-cao-binding-2023-01-08/p-7e81e4218f917906475b0f05 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f57c7b27-1a52-407c-95ed-b40401ed2c64","kind":"financial","title":"PC 124 collective rest days 2023-2026 (until 31 December 2026) (CAO 10 February 2022 art. 5 §§ 1-2, made binding 8 January 2023): rest days suspend the contract and give a flat daily allowance (unemployment benefit plus Constructiv supplement) paid at Constructiv's expense, not by the employer","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"pc124-rest-days-cao-binding-2023-01-08","passageId":"p-2cd41ea6651679bd205a73b9","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 10 februari 2022"},{"id":"e2","sourceId":"pc124-rest-days-cao-binding-2023-01-08","passageId":"p-58bdec29b8a4fd7e2f51dab1","quote":"Deze collectieve arbeidsovereenkomst is eveneens van toepassing op de uitzendkrachten"},{"id":"e3","sourceId":"pc124-rest-days-cao-binding-2023-01-08","passageId":"p-01a6df808098f09f4262bf61","quote":"De in artikel 2 bedoelde rustdagen schorsen de uitvoering van de arbeidsovereenkomst en geven recht op een dagelijkse forfaitaire vergoeding die gelijk is aan de werkloosheidsuitkering"},{"id":"e4","sourceId":"pc124-rest-days-cao-binding-2023-01-08","passageId":"p-01a6df808098f09f4262bf61","quote":"vermeerderd met de aanvullende werkloosheidsuitkering die door Constructiv wordt toegekend."},{"id":"e5","sourceId":"pc124-rest-days-cao-binding-2023-01-08","passageId":"p-42f807f7a2d75532492c81a0","quote":"Deze vergoeding valt ten laste van Constructiv"},{"id":"e6","sourceId":"pc124-rest-days-cao-binding-2023-01-08","passageId":"p-42f807f7a2d75532492c81a0","quote":"wordt betaald door de organisaties die deze collectieve arbeidsovereenkomst ondertekenen en door de patronale dienst"},{"id":"e7","sourceId":"pc124-rest-days-cao-binding-2023-01-08","passageId":"p-42f807f7a2d75532492c81a0","quote":"aan de arbeiders die op datum van de rustdag door een arbeidsovereenkomst gebonden zijn aan een bij artikel 1 bedoelde werkgever."},{"id":"e8","sourceId":"pc124-rest-days-cao-binding-2023-01-08","passageId":"p-72d14e79719655567263bf72","quote":"In afwijking op § 2, heeft een arbeider recht op een vergoeding voor bepaalde rustdagen die zich situeren buiten de duurtijd van zijn arbeidsovereenkomst"},{"id":"e9","sourceId":"pc124-rest-days-cao-binding-2023-01-08","passageId":"p-297db637ccc0df0b8babec5b","quote":"Deze vergoeding wordt pro rata temporis toegekend aan de arbeiders die verbonden zijn geweest voor een bepaalde tijd van minstens 3 maanden"},{"id":"e10","sourceId":"pc124-rest-days-cao-binding-2023-01-08","passageId":"p-07d9da8d6258c5e262f38e65","quote":"In afwijking op artikel 5 bepaalt dit hoofdstuk :"},{"id":"e11","sourceId":"pc124-rest-days-cao-binding-2023-01-08","passageId":"p-21bfdc48681caaa5b53b6484","quote":"Ze treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026."},{"id":"e12","sourceId":"pc124-rest-days-cao-binding-2023-01-08","passageId":"p-b1b22c0b2c2d435922c11db8","quote":"vordert Constructiv bij de werkgevers een forfaitair bedrag van 60 EUR terug voor elke rustdag waarvoor de arbeider de vergoeding heeft ontvangen"}],"actor":{"text":"PC 124 manual workers (including agency workers placed with a PC 124 undertaking) on the collective rest days of art. 2 of the CAO of 10 February 2022, and their employers.","evidenceIds":["e2","e3"]},"action":{"text":"The rest days suspend the performance of the employment contract; instead of wages the worker receives a flat daily allowance equal to the unemployment benefit plus the supplementary unemployment allowance granted by Constructiv. The allowance is charged to Constructiv and paid by the signatory (union) organisations and Constructiv's employers' service.","evidenceIds":["e3","e4","e5","e6"]},"conditions":[{"text":"Paid to workers who, on the date of the rest day, are bound by an employment contract to a PC 124 employer.","evidenceIds":["e7"]},{"text":"The CAO was declared generally binding by royal decree of 8 January 2023, so it applies to all PC 124 employers, not only members of the signatory organisations.","evidenceIds":["e1"]}],"exceptions":[{"text":"Art. 5 § 3: a worker dismissed (other than for urgent reasons) within 60 days before the main period and still fully unemployed at its start is paid for certain rest days outside the contract (see proposition lk-91adaa61-07cf-4029-bf50-627f393d7fb1).","evidenceIds":["e8"]},{"text":"Art. 5 § 4: pro rata allowance for former fixed-term workers of at least 3 months who are involuntarily fully unemployed (see proposition lk-e4935b41-bd25-46f4-a681-9963ef3d87ff).","evidenceIds":["e9"]},{"text":"Chapter IV (arts. 9-14) derogates from art. 5 for workers with at least 75 days of economic temporary unemployment in the reference period (pro rata amount) and provides recovery of EUR 60 per paid rest day from employers when the worker had at least 50 such days (see propositions lk-c81f3777-2fd5-4ad2-abf4-b8a314c5380a and lk-2b169cbb-4b4c-4ad2-ba65-e84cdcf7a7e1).","evidenceIds":["e10","e12"]}],"timing":[{"text":"Fixed-term CAO in force from 1 January 2023 to 31 December 2026.","evidenceIds":["e11"]}],"limitations":["Research package rq-85207679932cbb5027e63c9c3b131fda (assigned passage p-297db637ccc0df0b8babec5b, art. 5 § 4, cited here only as an exception). Art. 5 §§ 1-3 (p-01a6df808098f09f4262bf61, p-42f807f7a2d75532492c81a0, p-72d14e79719655567263bf72), art. 9, art. 1 and art. 15 of the annexed CAO and art. 1 of the royal decree are context passages of the same archived Gazette text.","Source: royal decree of 8 January 2023 declaring generally binding the PC 124 CAO of 10 February 2022 on working-time reduction (172954/CO/124), Official Gazette of 30 March 2023 (Numac 2022034349), with the CAO annexed. The royal decree is legislation; the annexed CAO remains a collective agreement whose generally binding effect comes from the decree. The decree's text states no start date of its own; under art. 32 of the Act of 5 December 1968 the binding effect follows the agreement's entry into force, at most one year before publication. As the decree was published on 30 March 2023, that limit (30 March 2022) lies before the start of the agreement, so the binding effect covers the whole term (general rule in lk-3c96b801-afdb-44a2-b792-8c48a0704b56). The deposited CAO (pc124-cao-2022-02-10-rest-days) has the same wording for art. 5 §§ 1-2; no existing proposition covered these two paragraphs.","Art. 5 § 5 (added by the CAO of 28 October 2025, made binding by royal decree of 5 March 2026, archived as pc124-rest-days-cao-binding-2026-03-05) lets Constructiv's management committee set the allowance modalities for special cases (change of employer, agency workers) where the 2026 regime A and B days differ.","The amount of the allowance depends on the unemployment benefit and on Constructiv's supplementary allowance scales (for 2025-2027 see the CAO of 5 February 2026 on supplementary unemployment allowances, art. 7); no amount is stated in this article. The statutory rest days under royal decree no. 213 are paid on the same model (royal decree no. 213 art. 5, context only).","For Flie: on PC 124 collective rest days the employer pays no wage; time records should show the day as a sector rest day (suspension), not as paid leave or absence. Payroll codes (DmfA code 12 per art. 10, 2°) should come from the payroll provider.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","For the rest days of 2027 and 2028 see the agreement of 2 July 2026 (lk-c3dc6a5e-5961-48aa-a30c-6aa198fe2426); its allowance rules are not stated here."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e11"],"note":"Art. 15 of the agreement: in force on 1 January 2023."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e11"],"note":"Exclusive. Art. 15: the agreement expires on 31 December 2026."},"verifiedOn":"2026-12-24"}}
```

## lk-f887d4ab-8b6f-499d-8f86-9b56a3cb2d2f

- inputSha256: `1cdf66eb17c372f4fe630aab9717101ee547808b86e354cc4a35ee8ef9666f6c`
- dependencyDigests: `{}`
- passages: programme-act-2026/p-b485fbe809305ad90009620b (context), programme-act-2026/p-cee52ea1793b1cc34be5cfd7 (cited), programme-act-2026/p-e04c0f424e46edc771aba694 (context), programme-act-2026/p-cfc52c943835123b853af944 (context), programme-act-2026/p-ee464e9f90ca7c80be3063c9 (cited), programme-act-2026/p-33ce39f99bb9dde99583e5a2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f887d4ab-8b6f-499d-8f86-9b56a3cb2d2f","kind":"deadline","title":"Future rule: monthly transmission of wage and performance data to RSZ by the fourteenth calendar day: optional from 1 January 2027, mandatory from 1 January 2028 (Programme Act 2026, arts. 115 and 119)","actor":{"text":"Every employer subject to the Act of 27 June 1969.","evidenceIds":["e1","e4"]},"action":{"text":"Until 31 December 2026 this rule does not apply yet. From 1 January 2027 the employer may, and from 1 January 2028 it must, transmit, without prejudice to the quarterly declaration under art. 21, the wage and performance data required by law for social security at least monthly to RSZ by an electronic technique approved by RSZ (new art. 21/2).","evidenceIds":["e1","e2","e4","e5","e3"]},"conditions":[{"text":"The King may set further conditions and rules for the transmission.","evidenceIds":["e2"]}],"timing":[{"text":"At the latest on the fourteenth calendar day following the month to which the data relate; possible from 1 January 2027 and mandatory for all employers from 1 January 2028. Chapter 5 enters into force on 1 January 2027, except art. 116 (tenth day after publication) and art. 117 (1 January 2028).","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Source is the archived Justel page of the Programme Act of 30 May 2026 as published (Belgian Official Gazette of 1 June 2026). It shows amending wording only, not the consolidated amended codes.","The archived HTML renders some characters (degree sign, paragraph sign, accented letters) as U+FFFD and flattens superscript article numbers (for example 'artikel 2755' is art. 275^5 ITC 1992 and '2750/2' is a new art. 275^0/2 or similar); quotes keep the extracted characters.","Flie does not compute payroll or withholding tax; this is context for payroll-export reconciliation only. Current force and later amendments not verified.","Cross-check 2026-12-08: social-security-act-1969 (Justel, text updated to 2 July 2026) shows art. 21/2 as future law in force 1 January 2027 with the same wording (p-50a41960f35e6899e3c677ae), and the future version of art. 29 (p-2b237185ca00571803517f4a), from 1 January 2028, makes an employer who does not file the declarations of arts. 21, 21/1 and 21/2 in time, or files them incomplete or incorrect, owe an indemnity whose amount and conditions are set by royal decree. The data elements, the approved electronic technique and any royal decree under art. 21/2, third paragraph, or art. 29 are not archived; RSZ's technical instructions must be checked.","Cross-check 2026-12-08: the erratum of 19 June 2026 (programme-act-2026-erratum-gazette-2026-06-19, passage p-43d2cc7ea641ddd3ef34418a, Belgian Official Gazette p. 32763) does not correct Programme Act arts. 115 and 119; its only correction concerns the French text of Annex 1, chapter 3, section 35 of the Programme Act (Gazette of 1 June 2026, p. 29.761): item VII.3.1.3 reads 'Demande d'autorisation de fermeture temporaire d'une officine pharmaceutique' instead of '... fermeture temporaire ou définitive ...'.","Cross-check 2026-12-08: circular-2021-c-99-one-third-norm, fisconet-faq-shift-night-work-one-third-norm and fisconet-commentary-art-275-5-cit92 concern only the art. 275/5 withholding exemptions and do not address this measure.","Cross-check 2026-12-09 (bill, not law; chamber-doc-56-1378-001-programme-act-bill passages p-b627e607f966a8b97e301a67 and p-22d8e8d8f33030ecfd93084a): Programme Act arts. 115 to 119 were bill arts. 111 to 115, with the same art. 21/2 wording and dates. The memorandum plans production from 1 January 2027, a pre-production phase from 1 July 2027 and general use on 1 January 2028."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"programme-act-2026","passageId":"p-cee52ea1793b1cc34be5cfd7","quote":"in ieder geval minstens maandelijks en uiterlijk de veertiende kalenderdag die volgt op de maand waarop de gegevensoverdracht betrekking heeft"},{"id":"e2","sourceId":"programme-act-2026","passageId":"p-cee52ea1793b1cc34be5cfd7","quote":"Met ingang van 1 januari 2028 wordt de in het eerste lid bedoelde gegevensoverdracht voor alle werkgevers verplicht.\nDe Koning kan de voorwaarden en nadere regels voor de in het eerste lid bedoelde gegevensoverdracht nader bepalen."},{"id":"e3","sourceId":"programme-act-2026","passageId":"p-ee464e9f90ca7c80be3063c9","quote":"Art. 119. Dit hoofdstuk treedt in werking op 1 januari 2027, met uitzondering van:"},{"id":"e4","sourceId":"programme-act-2026","passageId":"p-cee52ea1793b1cc34be5cfd7","quote":"Met ingang van 1 januari 2027 kan iedere werkgever, onverminderd de kwartaalaangifte in uitvoering van artikel 21"},{"id":"e5","sourceId":"programme-act-2026","passageId":"p-cee52ea1793b1cc34be5cfd7","quote":"de door de wet voorgeschreven loon- en prestatiegegevens die nodig zijn voor de toepassing van de sociale zekerheid overmaken aan de Rijksdienst voor Sociale Zekerheid door middel van een door deze Rijksdienst goedgekeurde elektronische techniek."}],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e3"],"note":"Art. 119 of the Programme Act of 30 May 2026: the chapter with art. 115 enters into force on 1 January 2027."},"applicationFrom":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e4","e3"],"note":"First day on which an employer may use the monthly transmission. It is optional until 31 December 2027 and mandatory for all employers from 1 January 2028; see the intervals."},"applicationUntil":{"status":"OPEN_ENDED","note":"The text sets no end date."},"intervals":[{"from":"2027-01-01","until":"2028-01-01","legalForce":"IN_FORCE","application":"APPLICABLE","boundaryKind":"COMMENCEMENT","evidenceIds":["e4","e3"]},{"from":"2028-01-01","legalForce":"IN_FORCE","application":"APPLICABLE","boundaryKind":"APPLICATION","evidenceIds":["e2"]}],"verifiedOn":"2026-12-24"}}
```

## lk-fecc17a0-d095-40b3-9f65-7e7f7a3a46d8

- inputSha256: `4571b7c350be70d3230101c07d218c49cff5084b2e16a36a50e490395aa64b1b`
- dependencyDigests: `{}`
- passages: chamber-doc-53-3053-001/p-b3e3b1b07124223c3d9b0dbe (context), chamber-doc-53-3053-001/p-596d7e61f80c89d34267a9b5 (cited), chamber-doc-53-3053-001/p-0d4d74c8993e02429c2204d9 (context), chamber-doc-53-3053-001/p-cc27f317717809fc13be140b (context), chamber-doc-53-3053-001/p-150f9ff797bfa72286c1f915 (cited), chamber-doc-53-3053-001/p-cfa2ad2445171aeb55470c52 (cited), chamber-doc-53-3053-001/p-229170abe6d900212e0498df (cited), chamber-doc-53-3053-001/p-b358518c0823e9567c47da15 (context), presence-registration-act-2013-12-08/p-f59ee867333ff716d23150f1 (context), presence-registration-act-2013-12-08/p-88bbdde0e3f3c112b0180cd2 (cited), presence-registration-act-2013-12-08/p-cedfae87ff560ee519290f06 (context), threshold-royal-decree-2016-02-15/p-1eb093d684096a70339ea3a0 (context), threshold-royal-decree-2016-02-15/p-b867fd6f1e76d482cb9acb7a (cited), threshold-royal-decree-2016-02-15/p-08a77652cd60e6a4886c35ed (cited), threshold-royal-decree-2016-02-15/p-d55820fbbd57755003e857b6 (context), presence-registration-act-2013-12-08/p-684e757d7515ff91cb3daf66 (context), presence-registration-act-2013-12-08/p-dad4c71f48f81b06a2585811 (cited), presence-registration-act-2013-12-08/p-b1a5018998a2debb80b4a6d2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fecc17a0-d095-40b3-9f65-7e7f7a3a46d8","kind":"threshold","title":"Historical (1 April 2014 to 29 February 2016): presence registration applied to sites with works of at least EUR 800,000 excluding VAT (2013 bill, adopted in the Act of 8 December 2013); the amount is EUR 500,000 since 1 March 2016","actor":{"text":"Temporary or mobile construction sites within article 31bis § 2 of the Welfare Act, as it read until 29 February 2016.","evidenceIds":["e1","e2"]},"action":{"text":"From 1 April 2014 to 29 February 2016 the presence-registration section applied to temporary or mobile sites where works with a total amount excluding VAT equal to or above EUR 800,000 were performed; a temporary or mobile site meant each place where works within article 30bis § 1, 1° a) of the Act of 27 June 1969 (VAT immovable works) were performed.","evidenceIds":["e1","e2","e7","e8","e9"]},"conditions":[{"text":"The memorandum states that the amount covers all works to be performed on the site in total, even if split into lots.","evidenceIds":["e4","e5"]}],"timing":[{"text":"Since 1 March 2016 the amount is EUR 500,000 (royal decree of 15 February 2016). The current rule is in lk-35dba91e-200a-4627-ae4d-00bff61477f4.","evidenceIds":["e11","e12"]}],"quantities":[{"text":"Until 29 February 2016: EUR 800,000 excluding VAT, total for the site. The King could change the amount, and the memorandum states the aim was to start on very large sites and extend later.","evidenceIds":["e1","e3","e4","e5","e6","e8","e10"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","The French and Dutch quotes from chamber-doc-53-3053-001 come from the bill and explanatory memorandum of 8 October 2013, which are preparatory documents, not law. The adopted Act of 8 December 2013 (presence-registration-act-2013-12-08, art. 7) has the same rule and is quoted next to them. The erratum of 4 April 2014 to that Act is not archived separately.","Flie note: this presence registration is known as Checkinatwork (CIAW). The threshold stated here is past; do not use it for current sites.","Later change: threshold-royal-decree-2016-02-15 art. 1 (passage p-b867fd6f1e76d482cb9acb7a) replaced EUR 800,000 by EUR 500,000 in art. 31bis § 2, first paragraph, of the Welfare Act, in force 1 March 2016 (art. 2); the archived consolidated welfare-act-1996 art. 31bis § 2 (passage p-d03fc06e3dd6188a0260f476, Justel text updated to 1 June 2026) reads EUR 500,000 excluding VAT. EUR 800,000 is not the amount in the archived consolidated text. Current force not certified.","Cross-check 2026-12-08: liantis-checkinatwork-postponement-2026-09-11 (passage p-21f732a0a8e2cc773b8ef4da, Liantis article of 11 September 2026; guidance, not law) also gives EUR 500,000 excluding VAT as the site threshold under the Programme Act of 30 May 2026, consistent with the consolidated welfare-act-1996 art. 31bis § 2; rsz-dmfa-check-in-at-work (passage p-04e791e223909a40d165830a) refers only to 'a specific threshold amount' without a figure.","Cross-check 2026-12-08 (round I; guidance and advisory opinion, not law): beswic-check-out-at-work-2026-10-09 (passage p-2dba88609328825894a05e79) says registration applied from a total site value of EUR 800,000 from 1 April 2014 to 29 February 2016 and EUR 500,000 from 1 March 2016, consistent with threshold-royal-decree-2016-02-15. nar-advice-2465-attendance-registration (passage p-8945046442ec80d69e8d90cc) reports that the 2026 reform changes neither the scope nor the EUR 500,000 excluding VAT threshold. The RSZ leaflet rsz-ciao-leaflet-construction (passage p-4edcc0eb2095a8d3b70bae2e) addresses persons performing works in immovable property or delivering ready-mixed concrete; the legal basis for the ready-mixed concrete wording was not checked in this pass. Current force not certified.","Cross-check 2026-12-08 (round J; guidance, not law): rsz-ciao-employer-page (passages p-adde38ff67dfbc2ddda3fed0 and p-1bf8629313e90e92cfb2937d) also gives EUR 500,000 excluding VAT as the site threshold for IN and OUT registration of works in immovable property (except cleaning) and ready-mix concrete deliveries, consistent with the consolidated welfare-act-1996 art. 31bis § 2 (passage p-d03fc06e3dd6188a0260f476). Its start date of 1 April 2027 differs from the 1 January 2027 commencement in royal-decree-2026-09-16 art. 8 (passage p-234af3c95525b1b18e73b4d0); the gap stays unresolved. Current force not certified."],"jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"chamber-doc-53-3053-001","passageId":"p-596d7e61f80c89d34267a9b5","quote":"dont le montant total hors TVA est égal ou supérieur à"},{"id":"e2","sourceId":"chamber-doc-53-3053-001","passageId":"p-596d7e61f80c89d34267a9b5","quote":"par chantier temporaire ou mobile: chaque endroit où"},{"id":"e3","sourceId":"chamber-doc-53-3053-001","passageId":"p-596d7e61f80c89d34267a9b5","quote":"Le Roi peut modifier le montant visé à l’alinéa 1er.”"},{"id":"e4","sourceId":"chamber-doc-53-3053-001","passageId":"p-150f9ff797bfa72286c1f915","quote":"montant de 800 000 euros. Ce montant concerne tous"},{"id":"e5","sourceId":"chamber-doc-53-3053-001","passageId":"p-150f9ff797bfa72286c1f915","quote":"différents lots. Ce montant peut être modifié par arrêté"},{"id":"e6","sourceId":"chamber-doc-53-3053-001","passageId":"p-cfa2ad2445171aeb55470c52","quote":"très grands chantiers et plus tard puisse être élargi à"},{"id":"e7","sourceId":"chamber-doc-53-3053-001","passageId":"p-229170abe6d900212e0498df","quote":"gaat om werken vanaf een bedrag van 800 000 euro."},{"id":"e8","sourceId":"presence-registration-act-2013-12-08","passageId":"p-88bbdde0e3f3c112b0180cd2","quote":"Deze afdeling is van toepassing op de tijdelijke of mobiele bouwplaatsen waar werken worden uitgevoerd waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan 800.000 euro."},{"id":"e9","sourceId":"presence-registration-act-2013-12-08","passageId":"p-88bbdde0e3f3c112b0180cd2","quote":"Voor de toepassing van deze afdeling wordt onder tijdelijke of mobiele bouwplaats verstaan : elke plaats waar de werken bedoeld in artikel 30bis"},{"id":"e10","sourceId":"presence-registration-act-2013-12-08","passageId":"p-88bbdde0e3f3c112b0180cd2","quote":"De Koning kan het bedrag bedoeld in het eerste lid wijzigen."},{"id":"e11","sourceId":"threshold-royal-decree-2016-02-15","passageId":"p-b867fd6f1e76d482cb9acb7a","quote":"wordt het bedrag \"800.000\" vervangen door het bedrag \"500.000\"."},{"id":"e12","sourceId":"threshold-royal-decree-2016-02-15","passageId":"p-08a77652cd60e6a4886c35ed","quote":"Dit besluit treedt in werking op 1 maart 2016."},{"id":"e13","sourceId":"presence-registration-act-2013-12-08","passageId":"p-dad4c71f48f81b06a2585811","quote":"de artikelen 6 tot 14 treden in werking op 1 april 2014;"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-04-01","evidenceIds":["e13"],"note":"Art. 16, 2° of the Act of 8 December 2013: arts. 6 to 14, including art. 7 that inserts art. 31bis, in force on 1 April 2014."},"applicationUntil":{"status":"KNOWN","value":"2016-03-01","evidenceIds":["e11","e12"],"note":"Exclusive: the last day of the EUR 800,000 amount is 29 February 2016. The rest of art. 31bis continues."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### cao-deposit-notice-2026-04-23 p-664e6f1c5e1c55e1c0fab0b9 (context by lk-0271c6df-04f6-4219-82e5-e9bf71922bf7)

```text
- onderwerp : Aanvullende vergoeding in het kader van de werkloosheid met bedrijfstoeslag voor sommige oudere mindervalide bedienden en bedienden met ernstige lichamelijke problemen indien zij worden ontslagen
- geldigheidsduur : van 01/01/2026 tot 31/12/2027
- registratienummer : 199113/CO/2140000.
PARITAIR COMITE VOOR DE TEXTIELNIJVERHEID
Collectieve arbeidsovereenkomst gesloten op 25/02/2026, neergelegd op 18/03/2026 en geregistreerd op 07/04/2026.
- niet van toepassing op :
- PSC voor de textielnijverheid uit het administratief arrondissement Verviers (PSC 120.01)
- PSC voor het vervaardigen van en de handel in zakken in jute of in vervangingsmaterialen (PSC 120.03)
- onderwerp : Aanvullende vergoeding in het kader van de werkloosheid met bedrijfstoeslag voor sommige oudere mindervalide arbeiders en arbeiders met ernstige lichamelijke problemen indien zij worden ontslagen
- geldigheidsduur : van 01/01/2026 tot 31/12/2027
- registratienummer : 199114/CO/1200000.
PARITAIR SUBCOMITE VOOR HET KOETSWERK
Collectieve arbeidsovereenkomst gesloten op 19/12/2025, neergelegd op 24/03/2026 en geregistreerd op 07/04/2026.
- niet van toepassing op :
- arbeiders van wie de arbeidsovereenkomst door de werkgever wordt beëindigd door middel van een vergoeding, arbeiders aan wiens arbeidsovereenkomst een einde komt door overmacht, arbeiders die ontslagen worden om dringende reden
- onderwerp : Outplacement
- uitvoering van overeenkomst nummer 063401 van 10/07/2002
- geldigheidsduur : van 01/01/2026 tot 30/06/2026
- registratienummer : 199115/CO/1490200.
PARITAIR SUBCOMITE VOOR HET KOETSWERK
```

### cao-deposit-notice-2026-04-23 p-9320b1da518dc0c7b8915b98 (cited by lk-0271c6df-04f6-4219-82e5-e9bf71922bf7)

```text
Collectieve arbeidsovereenkomst gesloten op 19/12/2025, neergelegd op 24/03/2026 en geregistreerd op 07/04/2026.
- onderwerp : Werkbaar werk en instroom
- vervanging van overeenkomst nummer 195305 van 30/06/2025
- geldigheidsduur : m.i.v. 01/01/2026, voor onbepaalde duur, behoudens andersluidende bepalingen
- registratienummer : 199116/CO/1490200.
PARITAIR COMITE VOOR HET BOUWBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 05/02/2026, neergelegd op 26/02/2026 en geregistreerd op 07/04/2026.
- onderwerp : Sociale vrede
- opheffing van overeenkomst nummer 181684 van 26/06/2023
- geldigheidsduur : van 01/01/2025 tot 31/12/2026
- registratienummer : 199117/CO/1240000.
PARITAIR COMITE VOOR HET BOUWBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 05/02/2026, neergelegd op 26/02/2026 en geregistreerd op 07/04/2026.
- onderwerp : Toekenning door Constructiv van een bijzondere aanvullende vorstvergoeding
- opheffing van overeenkomst nummer 181716 van 26/06/2023
- geldigheidsduur : van 01/10/2025 tot 30/09/2027
- registratienummer : 199118/CO/1240000.
PARITAIR COMITE VOOR HET BOUWBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 05/02/2026, neergelegd op 26/02/2026 en geregistreerd op 07/04/2026.
- onderwerp : Tijdskrediet met motief
```

### cao-deposit-notice-2026-04-23 p-a231cf63d9211762fbeb98bd (context by lk-0271c6df-04f6-4219-82e5-e9bf71922bf7)

```text
- uitvoering van overeenkomst nummer 110211 van 27/06/2012
- wijziging van overeenkomst nummer 181695 van 26/06/2023
- geldigheidsduur : van 01/07/2025 tot 31/12/2026
- registratienummer : 199119/CO/1240000.
PARITAIR COMITE VOOR HET BOUWBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 05/02/2026, neergelegd op 26/02/2026 en geregistreerd op 07/04/2026.
- onderwerp : Toekenning van aanvullende werkloosheidsuitkeringen en van de wettelijke vergoeding
- opheffing van overeenkomst nummer 181715 van 26/06/2023
- geldigheidsduur : van 01/10/2025 tot 30/09/2027
- registratienummer : 199120/CO/1240000.
PARITAIR COMITE VOOR HET BOUWBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 05/02/2026, neergelegd op 26/02/2026 en geregistreerd op 07/04/2026.
- toepassingsgebied :
- Arbeiders die, op het ogenblik waarop de arbeidsonderbreking die voorafging aan hun toestand van invaliditeit een aanvraag nam, werden tewerkgesteld door een werkgever die onder het PC ressorteert
- onderwerp : Toekenning van een vakantiegeld aan sommige invalide arbeiders
- opheffing van overeenkomst nummer 181719 van 26/06/2023
- geldigheidsduur : van 01/01/2025 tot 31/12/2026
- registratienummer : 199121/CO/1240000.
PARITAIR SUBCOMITE VOOR HET WEGVERVOER EN DE LOGISTIEK VOOR REKENING VAN DERDEN
Collectieve arbeidsovereenkomst gesloten op 19/03/2026, neergelegd op 31/03/2026 en geregistreerd op 15/04/2026.
```

### pc124-cao-2026-02-05-social-peace p-e97abfaf526468ee4480dc5e (cited by lk-0271c6df-04f6-4219-82e5-e9bf71922bf7)

```text
Neerlegging-Dépôt: 26/02/2026
Regist.-Enregistr.: 07/04/2026
W: 199117/(0/124
PARITAIR COMITE VOOR HET COMMISSION PARITAIRE DE LA
BOUWBEDRIJF CONSTRUCTION
CoLlectieve arbeidsovereenkomst Convention collective de travail
van 5 februari 2026 du 5 février 2026
Sociale vrede Paix sociale
```

### pc124-cao-2026-02-05-social-peace p-bbb2d0c5714f3d927b963c99 (cited by lk-0271c6df-04f6-4219-82e5-e9bf71922bf7)

```text
Artikel 1. Deze collectieve arbeidsovereen- Article 1er• Cette convention collective de
komst is van toepassing op: travail s'applique:
a) De werkgevers van de ondernemingen die a) Aux employeurs des entreprises
onder het Paritair Comité voor het ressortissant à la Commission Paritaire de
Bouwbed rijf ressorteren en de la Construction et aux organisations
representatieve werkgeversorganisaties die représentatives d'employeurs siégeant au
in het Paritair Comité voor het Bouwbedrijf sein de la Commission paritaire de la
zetelen; Construction;
b) De arbeiders tewerkgesteld door de b) Aux ouvriers occupés par les entreprises
ondernemingen die onder het Paritair ressortissant à la Commission Paritaire de
Comité voor het Bouwbedrijf ressorteren en la Construction et aux organisations
de representatieve werknemers- représentatives de travailleurs siégeant au
organisaties die in het Paritair Comité voor sein de la Commission paritaire de la
het Bouwbedrijf zetelen. Construction.
Artikel2. Gedurende een periode die verstrijkt Article 2. Pendant une période venant à
op 31 december 2026, ontzeggen de expiration le 31 décembre 2026, les parties
ondertekenende partijen zich iedere actie signataires s'interdisent toute action menée en
buiten het paritair comité teneinde de dehors de la commission paritaire visant à
collectieve arbeidsovereenkomsten afgesloten modifier les conventions collectives de travail
in het paritair comité te wijzigen. Zij gaan de conclues au sein de la commission paritaire.
```

### pc124-cao-2026-02-05-social-peace p-b01f81f600a88d1dd63df66f (context by lk-0271c6df-04f6-4219-82e5-e9bf71922bf7)

```text
verbintenis aan alles in het werk te stellen om te Elles s'engagent à mettre tout en oeuvre pour
zorgen voor de veralgemening en de strikte assurer la généralisation et la stricte
naleving van alle getekende en geldende observation de toutes les conventions
collectieve arbeidsovereenkomsten. collectives de travail signées et en vigueur.
De ondertekenende partijen gaan eveneens de Les parties signataires s'interdisent également
verbintenis aan geen bijzondere regelingen te de conclure, en dehors de la commission
treffen buiten het paritair comité die een streek paritaire, des arrangements particuliers
of één der beroepen aanbelangen uit de intéressant une région ou l'un des métiers de la
bouwnijverheid welke afhangen van het Paritair construction relevant de la compétence de la
Comité voor het Bouwbedrijf. Commission Paritaire de la Construction.
Sociale vrede - cao - 05/02/2026 - CCT - Paix sociale - 1
Artil<el 3. Tijdens de duur van de periode Article 3. Pendant la durée de la période dont
waarvan sprake in artikel 2 zijn de onder- mention à l'article 2, les parties signataires sont
tekenende partijen nochtans gemachtigd in het cependant autorisées à saisir la commission
paritair comité een kwestie voor te leggen paritaire de toute question dont l'examen est
waarvan het onderzoek wenselijk wordt jugé souhaitable, même s'il s'agit d'une
geoordeeld, zelfs indien het een wijziging modification à l'une des clauses d'une
betreft aan één van de bepalingen van een van convention collective de travail en vigueur, ou
kracht zijnde collectieve arbeidsovereenkomst, d'une disposition nouvelle.
of een nieuwe bepaling.
```

### pc124-cao-2026-02-05-social-peace p-52b0028366bb252bb9a98e3b (cited by lk-0271c6df-04f6-4219-82e5-e9bf71922bf7)

```text
Na uitspraak van het paritair comité zullen de Lorsque la commission paritaire se sera
partijen zich neerleggen bij de beslissing en de prononcée, les parties signataires se
aangegane verbintenis niet trachten te wijzigen conforment à sa décision, et s'interdiront de
door middel van stappen en acties gevoerd tenter de modifier celle-ci par le moyen de
buiten het paritair comité. démarches et actions menées en dehors de la
commission paritaire.
Artil<el 4. Ten vroegste 6 maanden voor de Article 4. Les parties signataires introduisent
datum waarop de in artikel 2 bedoelde periode leurs propositions de révision partielle ou totale
verstrijkt, dienen de partijen hun voorstellen tot par un avis circonstancié adressé au président
gedeeltelijke of totale herziening in door een de la commission paritaire, au plus tôt six mois
omstandige mededeling gericht aan de avant la date d'expiration de la période visée à
voorzitter van het paritair comité. l'article 2.
De ondertekende partijen zijn het eens over het Les parties signataires sont d'accord sur le
principe de voorstellen waarvan sprake in het principe que les propositions dont question à
vorige lid moeten ingediend en onderzocht l'alinéa précédent doivent être introduites et
worden op geordende wijze. examinées de façon ordonnée.
Artil<el 5. Deze collectieve arbeidsovereen- Article 5. Cette convention collective de travail
komst wordt gesloten voor een bepaalde duur. est conclue pour une durée déterminée. Elle
Ze treedt in werking op 1 januari 2025 en entre en vigueur le 1er janvier 2025 et expire le 31
verstrijkt op 31 december 2026. décembre 2026.
```

### pc124-cao-2026-02-05-social-peace p-3ee5d6944102477192341f1e (cited by lk-0271c6df-04f6-4219-82e5-e9bf71922bf7)

```text
Deze collectieve arbeidsovereenkomst heft Cette convention collective de travail abroge la
vanaf 1 januari 2025 de collectieve arbeids- convention collective de travail du 26 juin 2023
overeenkomst van 26 juni 2023 betreffende de relative à la paix sociale (numéro
sociale vrede (registratienummer 181684/ d'enregistrement 181684/ CO/124) à partir du
CO/124) op. 1er janvier 2025.
Sociale vrede - cao - 05/02/2026 - CCT - Paix sociale - 2
```

### chamber-55-3697-010 p-9e57f9c0d5395d24ade267b0 (cited by lk-0b74a1da-3ade-4dc6-914c-f42eb924b493, lk-e67804d1-3e1d-4dbc-bbc1-d842a7a70134)

```text
sera identifié. Le lien établi entre la société et l’associé van de werkende vennoot tot de vennootschap zal helpen
actif aidera à organiser une obligation de retenue par om een inhoudingsplicht in te voeren naar analogie van
analogie avec ce qui existe pour les dettes ONSS. Ainsi, de regeling die bestaat voor de RSZ-schulden. Op die
personne n’échappera à son obligation de cotisation et manier zal niemand ontsnappen aan zijn bijdrageplicht
aucun travailleur indépendant non-assuré ne se retrou- en zullen er geen niet-verzekerde zelfstandigen op de
vera sur les chantiers. werven aanwezig zijn.
Le registre pourra être modifié par chaque mandataire Het register zal door elke mandataris van een ven-
d’une société (active dans la construction et le nettoyage) nootschap (werkzaam in de bouw- of schoonmaaksec-
reprise dans la Banque-Carrefour des Entreprises via tor) kunnen worden gewijzigd in de Kruispuntbank van
l’application MyEnterprise. Ondernemingen, via de toepassing MyEnterprise.
C’est aux mandataires de tenir ce registre à jour et Het is de taak van de lasthebbers om dit register
d’enregistrer à temps tous ses associés actifs et aidants. up-to-date te houden en al hun werkende vennoten en
CHAMBRE 6 e S E S S I O N D E L A 55 e L É G I S L AT U R E 2023 2024 K A M E R • 6 e Z I T T I N G VA N D E 5 5 e Z I T T I N G S P E R I O D E
DOC 55 3697/010 5
Cela peut se faire gratuitement et à tout moment. Chaque helpers tijdig te registreren. Die registratie kan gratis
mandataire doit fournir son numéro de registre national, en op elk ogenblik gebeuren. Iedere lasthebber moet
son nom, son prénom et le début et la fin de son activité. het rijksregisternummer, de naam, de voornaam en het
Le nom et le prénom seront publics, par analogie avec begin en het einde van de activiteit invoeren. De naam
les chefs d’entreprise. Des amendes sont également en voornaam zullen openbaar zijn, naar analogie van de
prévues afin d’encourager tous les acteurs du secteur bedrijfsleiders. Er wordt ook in boetes voorzien, zodat
```

### chamber-55-3697-010 p-70254f8d67756d2787036707 (cited by lk-0b74a1da-3ade-4dc6-914c-f42eb924b493, lk-e67804d1-3e1d-4dbc-bbc1-d842a7a70134)

```text
à se soumettre à cette disposition. La mise en œuvre et alle actoren in de sector ertoe worden aangezet om die
la gestion de ce registre seront assurées par l’INASTI. bepaling in acht te nemen. De tenuitvoerlegging en het
beheer van dit register zal in handen zijn van het RSVZ.
Parallèlement, une obligation de retenue sera égale- Gelijktijdig zal een inhoudingsplicht worden ingevoerd
ment mise en place pour améliorer le taux de perception om de inningsgraad van de bijdragen te verbeteren. Ook
des cotisations. Là encore, le ministre s’est entretenu hiervoor heeft de minister overlegd met de werkgevers-
avec les organisations des employeurs pour mettre au organisaties, waardoor die bepaling een draagvlak heeft.
point cette disposition qui bénéficie de leur soutien.
Concrètement, il y aura une retenue sur facture lorsque Concreet zal een inhoudingsplicht op het factuurbedrag
l’entreprise émettant la facture présente des dettes gelden wanneer de facturerende onderneming sociale
sociales supérieures à 2.500 euros. schulden heeft die hoger zijn dan 2.500 euro.
Concrètement, dans ce cas, l’entreprise donneuse Concreet zal in dit geval de opdrachtgevende onder-
d’ordre devra verser 15 % de la facture à l’INASTI avant neming 15 % van haar factuur moeten doorstorten naar
de payer le montant restant à l’entreprise auprès de het RSVZ, vooraleer zij het resterende bedrag betaalt
laquelle la dette a été constatée. aan de onderneming waarbij de schuld is vastgesteld.
Une base de données destinée à mettre en œuvre Voor de uitrol van die maatregel wordt binnen het
cette mesure est mise en place auprès de l’INASTI. Elle RSVZ een databank opgericht. Die zal duidelijk ver-
indiquera clairement les entreprises qui sont soumises melden welke ondernemingen aan de inhoudingsplicht
à l’obligation de retenue et celles qui ne le sont pas. Via zijn gehouden en welke niet. Door middel van de reeds
l’application déjà existante https://www​.check obliga- bestaande toepassing www.checkinhoudingsplicht.​ be
```

### chamber-55-3697-010 p-20f2da8c0898cedacc334a63 (context by lk-0b74a1da-3ade-4dc6-914c-f42eb924b493)

```text
tionderetenue.be/, il sera possible de consulter quelles zal het mogelijk zijn om te raadplegen welke onderne-
entreprises ont quelles dettes sociales. mingen welke sociale schulden hebben.
Les secteurs de la construction et du nettoyage De bouw- en de schoonmaaksector gebruiken die
connaissent déjà ce dispositif pour les dettes ONSS et regeling al voor de RZS-schulden en de fiscale schulden.
fiscales. L’initiative s’inscrit donc parfaitement dans ce Dit initiatief sluit dus naadloos aan bij wat al bestaat.
qui existe déjà.
Le bien-être au travail Welzijn op het werk
Pendant toute la législation, ce gouvernement a misé De regering heeft de hele regeerperiode lang sterk
fortement sur la prévention et la détection du stress au ingezet op de preventie en opsporing van werkgerela-
travail et du burn-out. teerde stress en burn-out.
En ce qui concerne spécifiquement les travailleurs Specifiek voor de zelfstandigen liepen er van sep-
indépendants, 3 projets pilotes sur le bien-être mental au tember 2022 tot en met september van dit jaar drie
travail ont été menés de septembre 2022 à septembre de proefprojecten rond het mentaal welzijn op het werk. De
cette année. Ces projets ont été gérés par différentes projecten werden beheerd door verschillende sociale-
caisses d’assurances sociales et ont clairement démon- verzekeringsfondsen en hebben duidelijk aangetoond
tré la nécessité de services structurels pour le bien-être dat er nood is aan structurele diensten voor het mentale
mental des travailleurs indépendants. welzijn van de zelfstandigen.
Le gouvernement a débloqué un budget de 4 mil- Daarom heeft de regering een structureel budget van
lions d’euros sur une base structurelle. Les caisses 4 miljoen euro vrijgemaakt. De socialeverzekerings-
d’assurances sociales seront chargées, d’une part, de fondsen zullen de opdracht krijgen om enerzijds de
```

### chamber-55-3697-010 p-13c703deb02a8b788fd7a325 (context by lk-0b74a1da-3ade-4dc6-914c-f42eb924b493)

```text
que le problème de la fraude aux associés actifs avait Landbouw, Institutionele Hervormingen en Democratische
déjà été évoqué l’année dernière, et c’est la raison pour Vernieuwing, wijst erop dat fraude met werkende venno-
laquelle il semble plus que pertinent de mettre en œuvre ten reeds vorig jaar aan bod is gekomen. Het is dan ook
les mesures en projet. meer dan relevant om de maatregelen uit het ontwerp
ten uitvoer te leggen.
Mais d’autres techniques de fraude ont été identifiées, Maar er werden ook andere fraudetechnieken bloot-
comme par exemple le recours abusif au statut de pri- gelegd, zoals het onterechte gebruik van de primo-
mo-starter, qui permet notamment de bénéficier d’une starterstatus, die recht geeft op een sociale verzekering
couverture sociale et d’un titre de séjour. Cette fraude en een verblijfstitel. Tot voor kort vormde die fraude de
était jusqu’il y a peu la principale porte d’entrée de la voornaamste toegangspoort tot de sociale fraude in ons
fraude sociale dans notre pays, il y a été mis fin en modi- land. Via een aanpassing van de relevante bepalingen
fiant les dispositions pertinentes de l’arrêté royal n° 38 van koninklijk besluit nr. 38 van 27 juli 1967 werd daar
du 27 juillet 1967: désormais, les caisses d’assurances een einde aan gemaakt. Voortaan hebben de sociale-
sociales ont une vision claire de la situation au sein de verzekeringsfondsen inzake de aansluitingen onder de
leurs diverses branches locales de même qu’au sein des primo-starterstatus duidelijk zicht op de situatie binnen
autres caisses en ce qui concerne les affiliations sous hun verscheidene lokale takken én op de situatie bij de
statut de primo-starter, ce qui permet de lutter contre andere fondsen, waardoor kan worden opgetreden tegen
les inscriptions multiples ou successives. veelvuldige of opeenvolgende inschrijvingen.
Les dispositions en projet contiennent une mesure De bepalingen over de strijd tegen de sociale fraude
supplémentaire dans cet effort de lutte contre la fraude in het ontwerp van programmawet bevatten een extra
```

### chamber-55-3697-010 p-235750abc91642c022a11f6c (cited by lk-0b74a1da-3ade-4dc6-914c-f42eb924b493, lk-e67804d1-3e1d-4dbc-bbc1-d842a7a70134)

```text
sociale, qui vise les associés actifs fictifs. À l’heure maatregel tegen fictieve werkende vennoten. Wanneer
actuelle, les services d’inspection sont dans l’impossi- de inspectiediensten vandaag een werf controleren,
bilité, lorsqu’ils contrôlent un chantier, de vérifier que tel kunnen ze onmogelijk nagaan of een werknemer al dan
ou tel travailleur est on non réellement un associé actif niet écht een werkend vennoot is van een bedrijf dat op
d’une entreprise présente sur le chantier. de werf actief is.
La troisième mesure en projet porte sur l’instauration De derde maatregel uit het ontwerp van programma-
d’une obligation de retenue sur la facture, qui s’applique wet heeft betrekking op het instellen van een verplichte
CHAMBRE 6 e S E S S I O N D E L A 55 e L É G I S L AT U R E 2023 2024 K A M E R • 6 e Z I T T I N G VA N D E 5 5 e Z I T T I N G S P E R I O D E
DOC 55 3697/010 17
au donneur d’ordre dès que l’entreprise émettant la facture inhouding op de factuur, die op de opdrachtgever van
présente des dettes sociales supérieures à 2500 euros. toepassing is wanneer de onderneming die de factuur
opmaakt, sociale schulden van meer dan 2.500 euro heeft.
Pourquoi ce dispositif est-il limité pour l’heure à deux Waarom wordt die maatregel vooralsnog tot twee
secteurs, à savoir la construction et le nettoyage? sectoren, namelijk de bouw en de schoonmaak, beperkt?
Il faut savoir que près de 75 % des cas de non-paie- Het is zo dat bijna 75 % van de wanbetalingen in-
ment des cotisations sociales pour travailleurs indé- zake sociale bijdragen voor zelfstandigen in die twee
pendants sont enregistrés dans ces deux secteurs. Le sectoren worden opgetekend. In alle andere sectoren
phénomène est beaucoup plus diffus dans l’ensemble is de situatie minder eenduidig. Voorts zijn de vertegen-
des autres secteurs. Par ailleurs, les représentants de woordigers van die twee sectoren vragende partij voor
ces secteurs sont demandeurs de telles mesures, qui dergelijke maatregelen, aangezien daarmee de eerlijke
```

### chamber-55-3697-010 p-f074b874c5ac6b2294b36c8b (cited by lk-0b74a1da-3ade-4dc6-914c-f42eb924b493, lk-e67804d1-3e1d-4dbc-bbc1-d842a7a70134)

```text
sont de nature à assurer une concurrence loyale. Rien mededinging kan worden verzekerd. Het is echter niet
n’exclut que ce mécanisme ne puisse être, à terme, uitgesloten dat het mechanisme op termijn naar andere
étendu à d’autres secteurs. sectoren wordt uitgebreid.
Cette obligation de retenue s’applique seulement Die inhoudingsplicht is enkel op beroepsmensen en
aux professionnels et non aux particuliers. Les syndics niet op particulieren van toepassing. Ze is ook niet van
des copropriétés d’immeuble ne sont pas davantage toepassing op de syndici van mede-eigendommen.
concernés.
Les amendes perçues dans le cadre des contrôles Die boetes die in het kader van de controles worden
seront versées à l’ONSS-Gestion globale. geïnd, zullen aan de RSZ-Globaal Beheer worden gestort.
Les procédures de recouvrement transfrontalier des De procedures voor een grensoverschrijdende in-
cotisations impayées ne sont pas abandonnées, mais ning van de onbetaalde bijdragen worden nog steeds
sont réservées aux fraudes les plus graves ou lorsque aangehouden, maar worden voorbehouden voor de
des montants conséquents sont en jeu. La plupart des meest ernstige vormen van fraude of voor dossiers
fraudes dans le viseur des mesures en projet portent waarmee aanzienlijke bedragen zijn gemoeid. Bij de
sur des montants relativement peu élevés (de l’ordre de meeste vormen van fraude waarop de maatregelen uit
six mois de cotisations en tant qu’indépendant ou sous het ontwerp hun pijlen richten, gaat het om relatief lage
statut de primo-starter), qui ne donnent quasiment jamais bedragen (bijvoorbeeld zes maanden betalingsachter-
lieu à une procédure de recouvrement transfrontalier, stand van de zelfstandigenbijdrage of van de bijdrage
en raison des coûts de ce genre de procédure. in het kader van de primo-starterstatus), waarbij bijna
nooit wordt overgegaan tot een grensoverschrijdende
```

### chamber-55-3697-010 p-5120472ffe190183744f2aba (context by lk-0b74a1da-3ade-4dc6-914c-f42eb924b493, lk-e67804d1-3e1d-4dbc-bbc1-d842a7a70134)

```text
actuellement. Lors d’un contrôle d’une société, il n’est vennootschapscontrole is het niet mogelijk om te weten
pas possible de savoir qui est un associé actif et qui wie een werkende vennoot is en wie niet. Dankzij dit
ne l’est pas. Grâce à ce registre, ce type de travailleur register wordt duidelijk welke zelfstandige een werkend
indépendant est révélé. vennoot is.
La mise en place de ce registre, publiquement ac- Door de invoering van dit openbaar raadpleegbare
cessible, répond à une demande explicite du secteur register wordt ook tegemoetgekomen aan een uitdruk-
de la construction. Les partenaires sociaux réitèrent kelijk verzoek van de bouwsector. De sociale partners
cette demande explicitement dans leur PCL (plan de herhalen dit verzoek uitdrukkelijk in hun PEC (Plan voor
concurrence loyale). Eerlijke Concurrentie).
Le registre aura une finalité double. Het doel van dit register zal tweeledig zijn.
D’une part, il permet de renforcer de manière réfléchie Enerzijds de strijd tegen de schijnstatussen en de
la lutte contre les faux statuts et les fraudes qui y sont daarmee gepaard gaande fraude weloverwogen op-
liées. Les contrôles dans le secteur de la construction voeren. Controles in de bouwsector zullen op die veel
seront ainsi beaucoup plus ciblés, par exemple sur les gerichter kunnen worden uitgevoerd, bijvoorbeeld op
entreprises ayant de très nombreux associés actifs ou ondernemingen met heel veel werkende vennoten of
aidants. Cela permet d’épargner les entrepreneurs de helpers. Hierdoor kunnen ondernemers die te goeder
bonne foi et de combattre les fraudes graves. trouw handelen meer worden ontzien en kunnen ernstige
gevallen van fraude worden aangepakt.
D’autre part, grâce à cette mesure un type de tra- Anderzijds dit type zelfstandige, over wie weinig cijfers
vailleur indépendant sur lequel il existe peu de chiffres voorhanden zijn, in kaart brengen. Inzicht in de verhouding
```

### chamber-55-3697-010 p-00e8c29a2fda19eec1736da6 (context by lk-0b74a1da-3ade-4dc6-914c-f42eb924b493)

```text
base des mutualités?
CHAMBRE 6 e S E S S I O N D E L A 55 e L É G I S L AT U R E 2023 2024 K A M E R • 6 e Z I T T I N G VA N D E 5 5 e Z I T T I N G S P E R I O D E
DOC 55 3697/010 11
Enfin, Mme Houtmeyers cite un passage du rapport Mevrouw Houtmeyers citeert tot slot een passage over
de la Cour des comptes sur la responsabilité financière de financiële verantwoordelijkheid van de ziekenfondsen
des mutualités. Ce passage indique que les mutualités uit het rapport van het Rekenhof. Uit deze passage blijkt
peuvent également participer à la limitation des dépenses dat ziekenfondsen ook buiten de voormelde overlegstruc-
en dehors des structures de concertation précitées, et ce, turen de uitgaven kunnen helpen beperken, dit zowel
tant individuellement que collectivement, par exemple en afzonderlijk als gezamenlijk. Dit kan door controles op
étendant le contrôle de l’octroi correct des interventions de correcte toekenning van de tegemoetkomingen van
de l’assurance maladie obligatoire et en organisant des de verplichte ziekteverzekering uit te breiden én door
campagnes d’information ou de prévention en matière informatie- of preventiecampagnes met betrekking tot de
de santé. Ces deux exemples font toutefois déjà l’objet gezondheid te organiseren. Beiden voorbeelden maken
d’une évaluation spécifique et d’une indemnisation deel uit van de specifieke evaluatie en vergoeding in het
dans le cadre de la responsabilisation des mutualités kader van de responsabilisering van de ziekenfondsen
en matière de frais d’administration. voor hun administratiekosten.
Mme Cécile Cornet (Ecolo-Groen) souligne l’impor- Mevrouw Cécile Cornet (Ecolo-Groen) benadrukt
tance de la lutte contre la fraude sociale, car c’est toute la dat het belangrijk is om sociale fraude te bestrijden,
légitimé du système de protection sociale qui est remise aangezien bij fraude de hele legitimiteit van het soci-
en question lorsque des cas de fraude apparaissent. Il alezekerheidsstelsel op het spel staat. Het komt erop
```

### chamber-55-3697-010 p-a3883239461c3b1c952b8288 (cited by lk-0b74a1da-3ade-4dc6-914c-f42eb924b493)

```text
est important de soutenir les initiatives qui permettent aan de initiatieven te steunen die het sociale stelsel ten
d’orienter le système social vers ceux qui l’utilisent goede doen komen aan wie het rechtmatig gebruikt en
légitimement et le financent. het financiert.
Les personnes et entreprises concernées doivent De betrokken personen en bedrijven moeten naar
être bien mis au courant de l’existence de ce registre et behoren worden ingelicht over het bestaan van dat
des informations disponibles, de façon à ce que tout le register en over de beschikbare informatie, opdat voor
monde soit au clair sur qui doit remplir quelle obligation. iedereen duidelijk is wie aan welke verplichting moet
Une information transparente et complète doit parvenir voldoen. Aan elke betrokkene moet transparante en
à toute personne concernée. volledige informatie worden verstrekt.
Mme Leslie Leoni (PS) et son groupe sont favo- Mevrouw Leslie Leoni (PS) en haar fractie zijn voor-
rables à l’obligation de retenue à charge des donneurs stander van een inhoudingsverplichting voor de op-
d’ordre, entrepreneurs et sous-traitants et à la mise en drachtgevers, aannemers en onderaannemers, alsook
œuvre d’un registre des associés actifs et aidants. Ces van de invoering van een register voor werkende ven-
mesures devraient permettre un meilleur recouvrement noten en helpers. Die maatregelen zouden de inning
des cotisations sociales. Le mauvais paiement des van de socialezekerheidsbijdragen moeten verbeteren.
cotisations entraine une diminution des recettes pour Wanneer de bijdragen niet correct worden betaald, dalen
la sécurité sociale et prive les indépendants concernés de ontvangsten van de sociale zekerheid en wordt de
d’une protection sociale. Le projet permettra de mieux betrokken zelfstandigen het recht op sociale bescherming
lutter contre les affiliations frauduleuses du statut social ontzegd. Het ontwerp van programmawet zal ervoor
et contre le dumping social. zorgen dat frauduleuze aansluitingen als zelfstandige
```

### chamber-55-3697-010 p-63b169359d11cbfbcdf0eac7 (context by lk-0b74a1da-3ade-4dc6-914c-f42eb924b493, lk-e67804d1-3e1d-4dbc-bbc1-d842a7a70134)

```text
(misbruik van het sociaal statuut) en sociale dumping
beter kunnen worden bestreden.
Pourquoi avoir limité le champ d’application du règle- Waarom werd het toepassingsgebied van de rege-
ment à deux secteurs? N’y a-t-il pas d’autres secteurs ling beperkt tot twee sectoren? Zijn er geen andere
à risque? risicosectoren?
Dans son avis le Comité général de gestion pour In zijn advies wijst het Algemeen beheerscomité
le statut social des travailleurs indépendants indique voor het sociaal statuut der zelfstandigen erop dat de
que l’introduction de l’obligation de retenue ne doit invoering van de inhoudingsverplichting niet mag verhin-
pas empêcher de continuer à chercher une solution deren dat men blijft zoeken naar een oplossing voor de
en ce qui concerne le recouvrement transfrontalier au problematiek van de grensoverschrijdende invordering
niveau européen. Quelle suite donnera le ministre à op Europees niveau. Welk gevolg beoogt de minister te
cette recommandation? geven aan die aanbeveling?
CHAMBRE 6 e S E S S I O N D E L A 55 e L É G I S L AT U R E 2023 2024 K A M E R • 6 e Z I T T I N G VA N D E 5 5 e Z I T T I N G S P E R I O D E
12 DOC 55 3697/010
Mme Leoni souligne que les mesures prises pour Mevrouw Leoni benadrukt dat de getroffen maatregelen
préserver le bien-être mental des indépendants, est met het oog op het mentaal welzijn van de zelfstandigen
quelque chose de positif. Le Comité général de gestion een positieve zaak zijn. Het Algemeen beheerscomité
précité a rendu un rapport en 2019 sur un sondage réa- heeft in 2019 een verslag uitgebracht betreffende een
lisé en 2016 par le Syndicat neutre des Indépendants; onderzoek dat in 2016 werd uitgevoerd door het Neutraal
selon ce sondage, un indépendant sur cinq a développé Syndicaat voor Zelfstandigen. Daaruit bleek dat één op de
```

### royal-decree-38-1967 p-a8382f1f93e77579d87b517e (context by lk-0b74a1da-3ade-4dc6-914c-f42eb924b493, lk-3c5f00f2-d73f-4777-9e62-409b12f1bbc7, lk-e67804d1-3e1d-4dbc-bbc1-d842a7a70134)

```text
§ 5. Teneinde aan elke opdrachtgever of aannemer de mogelijkheid te geven te voldoen aan [2 de in § 6
bedoelde verplichting]2, kan de opdrachtgever of aannemer aan de hand van [2 de gegevens bedoeld in
paragraaf 4]2, op elk moment nagaan of de aannemer of onderaannemer sociale schulden heeft in de zin van dit
artikel.
```

### royal-decree-38-1967 p-b318df032fa7a5a808cf9e5c (cited by lk-0b74a1da-3ade-4dc6-914c-f42eb924b493, lk-3c5f00f2-d73f-4777-9e62-409b12f1bbc7, lk-e67804d1-3e1d-4dbc-bbc1-d842a7a70134)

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

### royal-decree-38-1967 p-d12402609870d65fa559f543 (cited by lk-0b74a1da-3ade-4dc6-914c-f42eb924b493, lk-3c5f00f2-d73f-4777-9e62-409b12f1bbc7, lk-e67804d1-3e1d-4dbc-bbc1-d842a7a70134)

```text
§ 7. Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in § 1 vermelde werken
uitsluitend voor privédoeleinden laat uitvoeren.
```

### royal-decree-38-1967 p-692043f80134e76e962c7885 (context by lk-0b74a1da-3ade-4dc6-914c-f42eb924b493)

```text
(8)<W 2018-12-02/10, art. 2, 079; Inwerkingtreding : 01-01-2019>
(9)<W 2018-12-19/04, art. 2, 080; Inwerkingtreding : 01-01-2019>
(10)<W 2022-12-26/01, art. 205, 095; Inwerkingtreding : 01-01-2023>
```

### royal-decree-38-1967 p-2568cc1f49a6be9966f4b97e (cited by lk-0b74a1da-3ade-4dc6-914c-f42eb924b493, lk-1c2af622-6ad3-4ee2-baf2-0b62adfb314c)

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

### royal-decree-38-1967 p-598ed73ca5f65638c93131da (cited by lk-0b74a1da-3ade-4dc6-914c-f42eb924b493, lk-1c2af622-6ad3-4ee2-baf2-0b62adfb314c)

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

### royal-decree-38-1967 p-14a69a76698aa81f86c18665 (context by lk-0b74a1da-3ade-4dc6-914c-f42eb924b493, lk-1c2af622-6ad3-4ee2-baf2-0b62adfb314c)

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

### royal-decree-38-1967 p-d1fd1bc5f33efbce48d7361d (cited by lk-0b74a1da-3ade-4dc6-914c-f42eb924b493)

```text
§ 8. Dit artikel blijft van toepassing in geval van faillissement of elke andere samenloop van schuldeisers alsook
bij cessie, beslag onder derden, inpandgeving, inbetalinggeving of in artikel 5.110 van het Burgerlijk Wetboek
bedoelde rechtstreekse vordering.]1
----------
(1)<Ingevoegd bij W 2023-12-22/06, art. 65, 098; Inwerkingtreding : 01-07-2024>
(2)<W 2026-05-30/01, art. 142, 100; Inwerkingtreding : 11-06-2026>
```

### royal-decree-38-1967 p-216aaa164670f6e799492f67 (context by lk-0b74a1da-3ade-4dc6-914c-f42eb924b493)

```text
Art. 16.<KB 1984-12-03/30, art. 2, 007> § 1. De inningsorganismen zijn belast met de invordering van de
bijdragen [2 en van de administratieve geldboeten, bedoeld in artikel 17bis]2, zo nodig langs gerechtelijke weg.
```

### rsvz-withholding p-3affbc604c201fc2c9a6870d (context by lk-0b74a1da-3ade-4dc6-914c-f42eb924b493)

```text
Om welke activiteiten gaat het?
De inhoudingsplicht in het sociaal statuut van de zelfstandigen geldt in de bouw- en schoonmaaksector ("werken in onroerende staat"). Wegens praktische redenen werd een niet-exhaustieve lijst met 28 activiteiten opgesteld die onder het toepassingsgebied van het artikel 30bis, §1, 1°, a) van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders (bouw- en schoonmaaksectoren) vallen.
Het gaat om dezelfde activiteiten als deze die onder het toepassingsgebied van de inschrijvingsverplichting voor werkende vennoten en helpers bij de Kruispuntbank van Ondernemingen vallen.
Bekijk de lijst met de activiteiten die onder het toepassingsgebied vallen
```

### rsvz-withholding p-fc4f6ce8d1e9452c02bf26cd (cited by lk-0b74a1da-3ade-4dc6-914c-f42eb924b493)

```text
Wat verstaat men onder sociale schulden in het kader van de inhoudingsplicht in het sociaal statuut van de zelfstandigen?
De volgende bedragen worden beschouwd als sociale schulden voor de toepassing van de inhoudingsplicht in het sociaal statuut van de zelfstandigen:
De opeisbare sociale bijdragen als zelfstandige (in hoofdsom en de aanhorigheden) alsook de administratieve geldboeten wegens niet-naleving van de inschrijvingsverplichting van de werkende vennoten en helpers in de KBO en de niet-naleving van de inhoudingsplicht. De administratieve geldboeten voor laattijdige en fictieve aansluiting en de eventueel gemaakte kosten zullen worden opgenomen in een latere fase.
De bedragen verschuldigd in de hoedanigheid van hoofdelijke aansprakelijke (rechtspersonen zijn samen met hun vennoten of mandatarissen hoofdelijk gehouden tot de betaling van de bijdragen en administratieve geldboeten die laatstgenoemden verschuldigd zijn; dit geldt ook voor de zelfstandige, met betrekking tot de door zijn helper verschuldigde bijdragen en administratieve geldboeten).
De jaarlijkse forfaitaire bijdrage evenals de aanhorigheden die de vennootschap verschuldigd is.
Volgende bedragen worden niet beschouwd als sociale schulden voor de toepassing van de inhoudingsplicht in het sociaal statuut van de zelfstandigen:
De bedragen bedoeld hierboven voor zover de som van deze bedragen niet meer bedraagt dan een jaarlijks geïndexeerde drempelwaarde (vastgelegd op 2.647,00 euro voor het referentiejaar 2026). De invoering van de inhoudingsplicht zal gefaseerd verlopen in functie van het bedrag van de samengevoegde sociale schuld, te beginnen met de grootste samengevoegde sociale schulden.
De bedragen bedoeld hierboven waarvan de betalingstermijn nog niet vervallen is.
De bedragen bedoeld hierboven die het voorwerp uitmaken van een correct nageleefd afbetalingsplan bij het socialeverzekeringsfonds of bij de gerechtsdeurwaarder.
Opgelet! De sociale schulden blijven in principe verschuldigd en opeisbaar door je socialeverzekeringsfonds als hun vervaldag overschreden is, zelfs al zouden deze schulden niet in rekening gebracht worden in het kader van de inhoudingsplicht in het sociaal statuut van de zelfstandigen.
```

### rsvz-withholding p-afb09957dc88331aaa99ce81 (context by lk-0b74a1da-3ade-4dc6-914c-f42eb924b493)

```text
Ik ben opdrachtgever
```

### rsvz-withholding p-c3fc03a5300664c21c6d5630 (context by lk-0b74a1da-3ade-4dc6-914c-f42eb924b493)

```text
Inhoudingsplicht in het sociaal statuut van de zelfstandigen
```

### rsvz-withholding p-1240245f018e3618a0ddb72c (cited by lk-0b74a1da-3ade-4dc6-914c-f42eb924b493)

```text
Inhoudingsplicht vanaf 30 oktober 2026
De inhoudingsplicht in het sociaal statuut van de zelfstandigen zal van toepassing zijn vanaf 30 oktober 2026.
De inhoudingsplicht is een verplichting voor de opdrachtgevers en aannemers die activiteiten (laten) uitvoeren in de bouw- en schoonmaaksectoren om - op het ogenblik van de betaling - 15% van het factuurbedrag (exclusief btw) van de aannemer of onderaannemer waarop ze een beroep doen, in te houden als blijkt dat die laatste sociale schulden heeft in het kader van het sociaal statuut van de zelfstandigen.
Opgelet! Er bestaat ook een inhoudingsplicht voor de RSZ en de FOD Financiën.
```

### rsvz-withholding p-9bddda8c5a96cc9e748a5eaf (context by lk-0b74a1da-3ade-4dc6-914c-f42eb924b493)

```text
Wat is de inhoudingsplicht?
De inhoudingsplicht in het sociaal statuut van de zelfstandigen geldt voor alle opdrachtgevers, aannemers en onderaannemers die:
werken in onroerende staat (laten) uitvoeren zoals bedoeld in artikel 30bis, §1, 1°, a), van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders (bouw- en schoonmaaksectoren) en;
waarvan de medecontractant sociale schulden heeft in het sociaal statuut van de zelfstandigen.
Opgelet! De inhoudingsplicht geldt niet voor particulieren die werken laten uitvoeren uitsluitend voor privédoeleinden.
```

### chamber-55-3697-016 p-b223dacd6b7e46c67c270684 (context by lk-0ee34613-8427-48ba-ae0b-81862d433e75)

```text
Art. 178 (ancien art. 175) Art. 178 (vroeger art. 175)
La présente section entre en vigueur le 1er janvier 2024. Deze afdeling treedt in werking op 1 januari 2024.
CHAPITRE 3 HOOFDSTUK 3
Bonus à l’emploi Werkbonus
```

### chamber-55-3697-016 p-cdec6696ebc62bbdb6173b2d (cited by lk-0ee34613-8427-48ba-ae0b-81862d433e75)

```text
Art. 179 (ancien art. 176) Art. 179 (vroeger art. 176)
Dans l’article 2 de la loi du 20 décembre 1999 visant In artikel 2 van de wet van 20 december 1999 tot toe-
à octroyer un bonus à l’emploi aux travailleurs salariés kenning van een werkbonus aan werknemers met lage
ayant un bas salaire et d’autres réductions des cotisations lonen en van andere verminderingen van de persoonlijke
personnelles de sécurité sociale, modifié en dernier lieu bijdragen van sociale zekerheid, laatst gewijzigd bij de
par la loi du 10 août 2015, les modifications suivantes wet van 10 augustus 2015, worden volgende wijzigingen
sont apportées: aangebracht:
1° au paragraphe 1er, alinéa 1er, les mots “divisé entre 1° in paragraaf 1, eerste lid, worden de woorden “op-
un volet A et un volet B” sont insérés entre les mots gedeeld in een luik A en een luik B” ingevoegd tussen
“bonus à l’emploi” et les mots “sous la forme d’une de woorden “een werkbonus” en de woorden “onder de
réduction des cotisations”; vorm van een vermindering”;
2° la partie textuelle du paragraphe 1er, commençant 2° het tekstgedeelte van paragraaf 1, dat aanvangt
par les mots “pour les travailleurs à temps plein avec met de woorden “Voor de voltijdse werknemers met
prestations complètes:” et finissant par les mots “sur volledige prestaties:” en eindigt met de woorden “bij
base des modalités fixées par arrêté royal” est abrogée; koninklijk besluit vastgestelde nadere bepalingen.”
wordt opgeheven;
3° un nouveau paragraphe 1/1 est inséré, rédigé 3° er wordt een nieuwe paragraaf 1/1 ingevoegd,
comme suit: luidende als volgt:
“§ 1/1. Le volet A est calculé comme suit pour les “§ 1/1. Het luik A wordt als volgt berekend voor de
travailleurs à temps plein avec prestations complètes: voltijdse werknemers met volledige prestaties:
```

### chamber-55-3697-016 p-2e60bab5c3b5db118f668fcc (cited by lk-0ee34613-8427-48ba-ae0b-81862d433e75)

```text
CHAMBRE 6 e S E S S I O N D E L A 55 e L É G I S L AT U R E 2023 2024 K A M E R • 6 e Z I T T I N G VA N D E 5 5 e Z I T T I N G S P E R I O D E
DOC 55 3697/016 117
a) pour les travailleurs dont la rémunération mensuelle a) voor de werknemers met een maandelijks loon
est supérieure à S2: 0 euros. groter dan S2: 0 euro.
S2 est égal au revenu minimum mensuel moyen appli- S2 is gelijk aan het gemiddeld minimum maandin-
cable au 1er avril 2022, multiplié par 157,6814 pourcents komen geldend op 1 april 2022, vermenigvuldigd met
et à partir de cette date ajusté à l’évolution de l’indice 157,6814 procent en vanaf die datum aangepast aan de
conformément à l’article 2, § 2, alinéa 3, de la présente loi. evolutie van het indexcijfer overeenkomstig artikel 2, § 2,
derde lid, van deze wet.
b) pour les travailleurs dont la rémunération mensuelle b) voor de werknemers met een maandelijks loon
est inférieure ou égale à S1bis: un montant maximal kleiner dan of gelijk aan S1bis: een maximaal door de
à définir par le Roi par arrêté délibéré en Conseil des Koning bij in Ministerraad overlegd besluit te bepalen
ministres, (fois 1,08 pour les travailleurs manuels), avec bedrag, (maal 1,08 voor de handarbeiders), met afron-
arrondissement à la deuxième décimale après la virgule, ding tot twee cijfers na de komma, waarbij 0,005 naar
0,005 étant arrondi vers le haut. boven wordt afgerond.
S1bis est égal au revenu minimum mensuel moyen, S1bis is gelijk aan het gemiddeld minimum maandin-
multiplié par 131,5328 pourcents. komen, vermenigvuldigd met 131,5328 procent.
c) pour les travailleurs dont la rémunération mensuelle c) voor de werknemers met een maandelijks loon
est supérieure à S1bis et inférieure ou égale à S2, un groter dan S1bis en kleiner dan of gelijk aan S2, een
montant dégressif proportionnel, sur la base des modalités bedrag dat proportioneel, volgens de bij koninklijk be-
```

### chamber-55-3697-016 p-76507b6c100c14bee1d42397 (context by lk-0ee34613-8427-48ba-ae0b-81862d433e75)

```text
fixées par arrêté royal, entre le montant maximal à définir sluit vastgelegde nadere bepalingen, afneemt gaande
par le Roi par arrêté délibéré en Conseil des ministres, van het maximaal door de Koning bij besluit overlegd
comme prévu à l’article 2, § 1/1, b), et 0,00 euros. in Ministerraad te bepalen bedrag, zoals bedoeld in
```

### chamber-55-3697-016 p-a4b9c33c995ecc837034a201 (cited by lk-0ee34613-8427-48ba-ae0b-81862d433e75)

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

### chamber-55-3697-016 p-4ffbb7c5708966e81673bb9b (cited by lk-0ee34613-8427-48ba-ae0b-81862d433e75)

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

### chamber-55-3697-016 p-59626ab04e7a7dee8ad78758 (cited by lk-0ee34613-8427-48ba-ae0b-81862d433e75)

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

### chamber-55-3697-016 p-eebb2322823bcf68f99d07f6 (cited by lk-0ee34613-8427-48ba-ae0b-81862d433e75)

```text
les travailleurs ou pour certains groupes de travailleurs) de loongrenzen en de bijdragevermindering, bedoeld in
les montants des plafonds salariaux et de la réduction § 1, § 1/1 en § 1/2 wijzigen.”;
de cotisation visée au § 1er, § 1/1 et § 1/2.”;
CHAMBRE 6 e S E S S I O N D E L A 55 e L É G I S L AT U R E 2023 2024 K A M E R • 6 e Z I T T I N G VA N D E 5 5 e Z I T T I N G S P E R I O D E
DOC 55 3697/016 119
8° au paragraphe 2, les actuels alinéas 4 et 5 sont 8° in paragraaf 2 worden het huidige vierde en vijfde lid
abrogés. opgeheven.
```

### chamber-55-3697-016 p-f6a018c5fe9254a43e64c16f (cited by lk-0ee34613-8427-48ba-ae0b-81862d433e75)

```text
Art. 180 (ancien art. 177) Art. 180 (vroeger art. 177)
Le présent chapitre entre en vigueur le 1er avril 2024. Dit hoofdstuk treedt in werking op 1 april 2024.
CHAPITRE 4 HOOFDSTUK 4
Flexi-jobs Flexi-jobs
Section 1re Afdeling 1
Modification de la loi du 29 juin 1981 établissant Wijziging van de wet van 29 juni 1981 houdende
les principes généraux de la sécurité sociale de algemene beginselen van de sociale zekerheid
des travailleurs salariés voor werknemers
```

### chamber-55-3697-016 p-f8c9e858b752d905b5de94bd (context by lk-0ee34613-8427-48ba-ae0b-81862d433e75)

```text
Art. 181 (ancien art. 178) Art. 181 (vroeger art. 178)
À l’article 38, § 3sexdecies, de la loi du 29 juin 1981 In artikel 38, § 3sexdecies, van de wet van 29 juni
établissant les principes généraux de la sécurité sociale 1981 houdende de algemene beginselen van de so-
des travailleurs salariés, modifié en dernier lieu par la ciale zekerheid voor werknemers, laatstelijk gewijzigd
loi du 16 novembre 2015, les modifications suivantes bij de wet van 16 november 2015, worden de volgende
sont apportées: wijzigingen aangebracht:
a) dans l’alinéa 1er, les mots “25 %” sont remplacés a) in het eerste lid, worden de woorden “25 %” ver-
par les mots “28 %”; vangen door de woorden “28 %”;
b) dans l’alinéa 3, les mots “les déclarations avec b) in het derde lid, worden de woorden “de aangiften
justification des cotisations,” sont abrogés; met verantwoording van de bijdragen,” opgeheven;
c) un alinéa rédigé comme suit est inséré entre les c) een lid wordt tussen het derde en het vierde lid
alinéas 3 et 4: ingevoegd, luidende:
“En ce qui concerne la déclaration avec justification “Wat betreft de aangifte met verantwoording van de
des cotisations, les délais prévus à l’article 21/1 de la loi bijdragen gelden de termijnen bepaald in artikel 21/1 van
du 27 juin 1969 révisant l’arrêté-loi du 28 décembre 1944 de wet van 27 juni 1969 tot herziening van de besluitwet
concernant la sécurité sociale des travailleurs sont van 28 december 1944 betreffende de maatschappelijke
d’application.”. zekerheid der arbeiders.”.
Section 2 Afdeling 2
Modification de la loi du 16 novembre 2015 portant Wijziging van de wet van 16 november 2015 houdende
des dispositions diverses en matière sociale diverse bepalingen inzake sociale zaken
```

### chamber-55-3697-016 p-23de368e6126f0c45a73ff37 (context by lk-0ee34613-8427-48ba-ae0b-81862d433e75)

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

### programme-act-2023-12-22 p-4f881a95c47e52bae2f5cbab (context by lk-0ee34613-8427-48ba-ae0b-81862d433e75)

```text
Art. 178. Deze afdeling treedt in werking op 1 januari 2024.
HOOFDSTUK 3. - Werkbonus
```

### programme-act-2023-12-22 p-2f60489d86e2dd052591fb51 (cited by lk-0ee34613-8427-48ba-ae0b-81862d433e75)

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

### programme-act-2023-12-22 p-8143d1ede4506f37b66e30ed (cited by lk-0ee34613-8427-48ba-ae0b-81862d433e75)

```text
" § 1/3. Voor de toepassing van deze wet wordt onder gemiddeld minimum maandinkomen verstaan het gemiddeld minimum maandinkomen zoals bepaald in artikel 3 van de collectieve arbeidsovereenkomst nr. 43 van 2 mei 1988 houdende wijziging en coördinatie van de collectieve arbeidsovereenkomsten nr. 21 van 15 mei 1975 en nr. 23 van 25 juli 1975 betreffende de waarborg van een gemiddeld minimum maandinkomen.";
6° in paragraaf 2, eerste lid, worden de woorden "zoals bedoeld in artikel 2, § 1, b)" vervangen door de woorden "zoals bedoeld in artikel 2, §§ 1/1, b) en 1/2, b)";
7° in paragraaf 2 wordt het tweede lid vervangen als volgt:
"De Koning bepaalt bij een in Ministerraad overlegd besluit wat men verstaat onder loon, onder maandloon, onder voltijdse werknemers met volledige prestaties, onder voltijdse werknemers met onvolledige prestaties, onder deeltijdsen en onder een bedrag dat proportioneel afneemt. Hij kan ook, bij een besluit vastgesteld na overleg in de Ministerraad, naar maximaal bedrag verwijzen met door Hem te bepalen modaliteiten en voorzien dat het individuele loon van de werknemer een nieuwe bepalende factor is. Hij bepaalt ook de modaliteiten voor het aftoppen van de verminderingen bedoeld in § 1, § 1/1 en § 1/2 van dit artikel, artikel 3bis, artikel 3bis/1 en artikel 3bis/2, tot het bedrag aan persoonlijke werknemersbijdrage op de door Hem bepaalde loonelementen. Hij kan bij een in Ministerraad overlegd besluit (voor alle of voor sommige groepen van werknemers) de bedragen van de loongrenzen en de bijdragevermindering, bedoeld in § 1, § 1/1 en § 1/2 wijzigen.";
8° in paragraaf 2 worden het huidige vierde en vijfde lid opgeheven.
```

### programme-act-2023-12-22 p-208acd46ffd21d473da3ab4b (cited by lk-0ee34613-8427-48ba-ae0b-81862d433e75)

```text
Art. 180. Dit hoofdstuk treedt in werking op 1 april 2024.
HOOFDSTUK 4. - Flexi-jobs
Afdeling 1. - Wijziging van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers
```

### programme-act-2023-12-22 p-92bfd43962a6ffc6103dbe44 (context by lk-0ee34613-8427-48ba-ae0b-81862d433e75)

```text
Art. 181. In artikel 38, § 3sexdecies, van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers, laatstelijk gewijzigd bij de wet van 16 november 2015, worden de volgende wijzigingen aangebracht:
a) in het eerste lid worden de woorden "25 %" vervangen door de woorden "28 %";
b) in het derde lid worden de woorden "de aangiften met verantwoording van de bijdragen," opgeheven;
c) een lid wordt tussen het derde en het vierde lid ingevoegd, luidende:
"Wat betreft de aangifte met verantwoording van de bijdragen gelden de termijnen bepaald in artikel 21/1 van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.".
Afdeling 2. - Wijziging van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken
```

### programme-act-2026 p-ee86aeb44c9eb9e31552bd03 (context by lk-0ee34613-8427-48ba-ae0b-81862d433e75)

```text
Artikel 97, 24° treedt in werking op een door de Koning te bepalen datum.
TITEL 5. - Sociale zaken
HOOFDSTUK 1. - Sociale werkbonus
```

### programme-act-2026 p-f22df4f7e7459a81c7caffbb (cited by lk-0ee34613-8427-48ba-ae0b-81862d433e75)

```text
Art. 101. In artikel 2, § 1/1, van de wet van 20 december 1999 tot toekenning van een werkbonus aan werknemers met lage lonen en van andere verminderingen van de persoonlijke bijdragen van sociale zekerheid, ingevoegd bij de programmawet van 22 december 2023, worden volgende wijzigingen aangebracht:
1° in de bepaling onder a) worden de woorden "geldend op 1 april 2022, vermenigvuldigd met 157,6814 procent en vanaf die datum aangepast aan de evolutie van het indexcijfer overeenkomstig artikel 2, § 2, derde lid, van deze wet" vervangen door de woorden "vermenigvuldigd met 156,9662 procent";
2° in de bepaling onder b) wordt het getal "131,5328" vervangen door het getal "132,1751".
```

### programme-act-2026 p-827740c8739e22977acf1fae (cited by lk-0ee34613-8427-48ba-ae0b-81862d433e75)

```text
Art. 102. Artikel 101 treedt in werking op 1 januari 2028.
HOOFDSTUK 2. - Eerste aanwervingen
```

### programme-act-2026 p-2e4f8b45a5558ad840c3b83c (context by lk-0ee34613-8427-48ba-ae0b-81862d433e75)

```text
Art. 103. Artikel 336, § 1, van de programmawet (I) van 24 december 2002, gewijzigd bij de wetten van 26 december 2015 en van 16 oktober 2023, wordt aangevuld met een lid, luidende:
"G21 is gelijk aan 2000 euro."
```

### rsvz-index-royal-decree-2025-11-25 p-36536957895e4e7b599e5155 (context by lk-1c2af622-6ad3-4ee2-baf2-0b62adfb314c, lk-3c5f00f2-d73f-4777-9e62-409b12f1bbc7)

```text
Tekst
```

### rsvz-index-royal-decree-2025-11-25 p-81cb17e8ca081ab0a73e28b2 (cited by lk-1c2af622-6ad3-4ee2-baf2-0b62adfb314c, lk-3c5f00f2-d73f-4777-9e62-409b12f1bbc7)

```text
Artikel 1. Met het oog op de berekening van de bijdragen verschuldigd voor het jaar 2026:
1° wordt de breuk bedoeld in artikel 11, § 3, derde lid, van het koninklijk besluit nr. 38 van 27 juli 1967 houdende inrichting van het sociaal statuut der zelfstandigen, vervangen bij de wet van 22 november 2013, vastgesteld op 676,50/630,85;
2° wordt de breuk bedoeld in artikel 14, § 1, van hetzelfde besluit, gewijzigd bij de wetten van 30 maart 1994, 21 december 2007, 22 november 2013 en 12 juli 2022, vastgesteld op 676,50/142,75.
```

### rsvz-index-royal-decree-2025-11-25 p-cb7f929800f8beb7018a62ca (cited by lk-1c2af622-6ad3-4ee2-baf2-0b62adfb314c, lk-3c5f00f2-d73f-4777-9e62-409b12f1bbc7)

```text
Art. 2. Dit koninklijk besluit treedt in werking op 1 januari 2026.
```

### rsvz-index-royal-decree-2025-11-25 p-0efdaa1f225394d0a34901c7 (context by lk-1c2af622-6ad3-4ee2-baf2-0b62adfb314c)

```text
Art. 3. De minister bevoegd voor Sociale Zaken en de minister bevoegd voor Zelfstandigen zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
```

### royal-decree-38-1967 p-c60dc189dfb88b64912cfc3d (context by lk-1c2af622-6ad3-4ee2-baf2-0b62adfb314c)

```text
Art. 13quater.
<Opgeheven bij W 2013-11-22/07, art. 8, 062; Inwerkingtreding : 01-01-2015>
(D. Gemeenschappelijke bepalingen.) <ingevoegd bij W 2007-12-21/32, art. 9; Inwerkingtreding : 01-01-2008>
```

### royal-decree-38-1967 p-c52c3e95f94f083526d91b76 (cited by lk-1c2af622-6ad3-4ee2-baf2-0b62adfb314c)

```text
Art. 14.§ 1. (De inkomstenbedragen (vermeld [1 in de artikelen 11, 12, 13 en 13bis]1) [2 en het bedrag van
25,01 euro vermeld in artikel 12, § 1bis]2 zijn gebonden aan het indexcijfer der consumptieprijzen 142,75. Met
het oog op het innen der bijdragen voor een bepaald jaar, worden zij vermenigvuldigd met een breuk, die in het
begin van elk jaar door de Koning wordt vastgesteld. De noemer van deze breuk is 142,75; de teller geeft het
gemiddelde aan van de vermoede indexcijfers der consumptieprijzen (basis 1971 = 100) voor het betrokken
jaar.) <W 1994-03-30/31, art. 117, 025; Inwerkingtreding : 01-01-1994> <W 2007-12-21/32, art. 10, 050;
Inwerkingtreding : 01-01-2008>
```

### royal-decree-38-1967 p-1840598dd2c9adf71bd16672 (context by lk-1c2af622-6ad3-4ee2-baf2-0b62adfb314c)

```text
§ 2. [1 ...]1.
```

### royal-decree-38-1967 p-4c6c87b18309417acc0e3a2c (context by lk-1c2af622-6ad3-4ee2-baf2-0b62adfb314c, lk-3c5f00f2-d73f-4777-9e62-409b12f1bbc7, lk-e67804d1-3e1d-4dbc-bbc1-d842a7a70134)

```text
[5 § 1quater. Loopt een administratieve geldboete van 500 tot 4.000 euro op per vastgestelde inbreuk, de
zelfstandige die de formaliteiten betreffende de helper voorzien in artikel 23bis/2 niet of niet correct heeft vervuld
binnen de in hetzelfde artikel bepaalde termijnen en wanneer deze inbreuk vastgesteld is door een bevoegde
ambtenaar van het Rijksinstituut voor de sociale verzekeringen der zelfstandigen of door een persoon bedoeld in
```

### royal-decree-38-1967 p-480d18105e50960318975559 (cited by lk-1c2af622-6ad3-4ee2-baf2-0b62adfb314c, lk-3c5f00f2-d73f-4777-9e62-409b12f1bbc7, lk-e67804d1-3e1d-4dbc-bbc1-d842a7a70134)

```text
artikel 23bis.]5
[5 § 1quinquies. Loopt een administratieve geldboete ten bedrage van het bedrag bedoeld in artikel 15/1, § 6, op
per vastgestelde inbreuk, doch evenwel begrensd tot een bedrag van 2.232,14 euro, de opdrachtgever of
aannemer die de in artikel 15/1, § 6, bedoelde storting niet verricht heeft en wanneer deze inbreuk vastgesteld is
door een bevoegde ambtenaar van het Rijksinstituut voor de sociale verzekeringen der zelfstandigen. Het bedrag
van 2.232,14 euro is gekoppeld aan het indexcijfer bedoeld in artikel 14, § 1, en wordt op 1 januari van ieder jaar
aangepast.]5
```

### royal-decree-38-1967 p-072f5b1e24ca60449d04edec (cited by lk-1c2af622-6ad3-4ee2-baf2-0b62adfb314c, lk-3c5f00f2-d73f-4777-9e62-409b12f1bbc7, lk-e67804d1-3e1d-4dbc-bbc1-d842a7a70134)

```text
§ 2. [5 De ambtenaar bedoeld bij artikel 17ter kan, wanneer verzachtende omstandigheden aanwezig zijn, een
administratieve geldboete onder het in § 1, § 1ter en § 1quater vermelde minimumbedrag of onder het in §
1quinquies vermelde bedrag opleggen zonder dat de geldboete lager mag zijn dan 40 pct. van dat bedrag.]5
In geval van beroep tegen de beslissing van de bevoegde ambtenaar kunnen de arbeidsgerechten, wanneer
verzachtende omstandigheden aanwezig zijn, het bedrag van een opgelegde administratieve geldboete onder het
in het artikel 17bis vermelde minimumbedrag verminderen, zonder dat de geldboete lager mag zijn dan 40 pct.
van het minimum van het in artikel 17bis bepaalde bedrag.
In dezelfde beslissing waarin hij een administratieve geldboete oplegt, kan de bevoegde ambtenaar geheel of
gedeeltelijk uitstel van de tenuitvoerlegging van de betaling van die geldboete toekennen.
Het uitstel is enkel mogelijk indien de bevoegde ambtenaar in de referteperiode geen andere administratieve
geldboete heeft opgelegd aan de betrokkene.
De referteperiode is de periode van [4 vijf jaar]4 voorafgaand aan de datum waarop de inbreuk gepleegd wordt
die achteraf aanleiding geeft tot de beslissing tot oplegging van een administratieve geldboete waarin de
bevoegde ambtenaar het uitstel toekent.
Het uitstel geldt voor een proefperiode van [4 vijf jaar]4. De proefperiode gaat in vanaf de datum van
kennisgeving van de beslissing tot oplegging van de administratieve geldboete.
Het uitstel wordt van rechtswege herroepen wanneer een nieuwe inbreuk wordt gepleegd binnen de
proefperiode en deze nieuwe inbreuk leidt tot een beslissing tot de oplegging van een nieuwe administratieve
geldboete.
Het uitstel wordt herroepen in dezelfde beslissing waarin een administratieve geldboete wordt opgelegd voor
```

### inasti-withholding-fr p-76fa335e298d15b4d7d190f3 (context by lk-3c5f00f2-d73f-4777-9e62-409b12f1bbc7)

```text
Service web Obligation de retenue
Un service web sécurisé a également été développé pour vous permettre de vérifier les décisions d'application de retenue pour des dettes sociales pour une liste d'entreprises. Ce service web Billretainment vous permet également de préparer les paiements lorsque la retenue sur facture s'applique.
Plus d'informations ?
Envoyez un mail à mailbox-ecl-ori@rsvz-inasti.fgov.be.
```

### inasti-withholding-fr p-9abccf9af6f20288f620af35 (cited by lk-3c5f00f2-d73f-4777-9e62-409b12f1bbc7)

```text
Des sanctions sont-elles prévues en cas de non-respect de cette obligation de retenue ?
L'INASTI est chargé de veiller au respect de cette nouvelle obligation.
En cas de non-respect de l'obligation de retenue, une amende administrative d'un montant équivalent à 15% du montant total de la facture peut être infligée au donneur d'ordre, entrepreneur ou sous-traitant n'ayant pas effectué la retenue sur facture avec un maximum de 10.578,23 euros pour 2026 (à indexer chaque année).
Cette amende peut avoir pour conséquence que votre société apparaitra en rouge sur le site web www.checkobligationderetenue.be.
```

### inasti-withholding-fr p-9d1f1c72098520b1cefc4554 (context by lk-3c5f00f2-d73f-4777-9e62-409b12f1bbc7)

```text
Que dois-je faire si mon cocontractant a déjà des dettes sociales auprès de l'ONSS et / ou des dettes fiscales auprès du SPF Finances ?
Une entreprise ne peut pas être désignée comme débitrice de dettes sociales dans le statut social des travailleurs indépendants si elle est déjà désignée en même temps comme débitrice de dettes sociales auprès de l'ONSS et/ou des Fonds (OPOC, FSEG) et de dettes fiscales auprès du SPF Finances.
Si une obligation de retenue est déjà due auprès de l'ONSS et/ou des Fonds (OPOC, FSEG) et du SPF Finances, l'obligation de retenue dans le statut social des travailleurs indépendant ne s'appliquera pas. Vous pouvez alors seulement reverser le montant retenu sur facture à l'ONSS et au SPF Finances.
Attention ! Si votre cocontractant n'apparait plus en rouge pour l'obligation de retenue auprès de l'ONSS et/ou auprès du SPF Finances, l'obligation de retenue dans le cadre du statut social des travailleurs indépendants peut être activée.
```

### embuild-antwerpen-rsvz-withholding-2026-10-30 p-80441ba2c5f1825b1d9f9567 (context by lk-3c5f00f2-d73f-4777-9e62-409b12f1bbc7)

```text
Uitbreidingstraat 66 - 2600 Berchem
03 203 44 00
Kleinhoefstraat 6 - 2440 Geel
014 63 95 70
Vacatures
Bedrijven controleren
Modeldocumenten
Ik heb een vraag
Evenementen
Opleidingen & Infosessies
Bouwnieuws
Contact
Lid worden
Home » Nieuws » Geen categorie » Uitbreiding van de inhoudingsplicht voor sociale schulden naar zelfstandige aannemers en onderaannemers vanaf 30 oktober 2026
```

### embuild-antwerpen-rsvz-withholding-2026-10-30 p-5b021e0f261028693e46417c (cited by lk-3c5f00f2-d73f-4777-9e62-409b12f1bbc7)

```text
Uitbreiding van de inhoudingsplicht voor sociale schulden naar zelfstandige aannemers en onderaannemers vanaf 30 oktober 2026
30 oktober 2026
OPGELET: vanaf 30 oktober 2026 dient u bij werken in onroerende staat voor iedere betaling ook te controleren of uw aannemer of onderaannemer onderworpen is aan een inhoudingsplicht wegens sociale schulden binnen het zelfstandigenstatuut. Gelet op het groot aantal zelfstandigen dat actief is in de bouw en aanverwante sectoren is de impact niet klein. Zeker zelfstandigen zonder personeel die samenwerken hebben niet de gewoonte om hun medecontractant te controleren op sociale schulden.
Wat verandert er?
Tot en met 29 oktober 2026 controleerde u bij de betrokken werken op een inhoudingsplicht wegens RSZ- en fiscale schulden. Vanaf vandaag, 30 oktober 2026, komt daar een bijkomend RSVZ-luik bij: ook sociale schulden binnen het zelfstandigenstatuut kunnen aanleiding geven tot een verplichte inhouding. Voor deze nieuwe RSVZ-inhoudingsplicht geldt in 2026 een schuldendrempel van 2.647 euro. Alleen wanneer de in aanmerking genomen sociale schulden samen hoger zijn dan dat bedrag, kan een inhoudingsplicht ontstaan. U hoeft die schulden niet zelf te berekenen: controleer voor iedere betaling via Check Inhoudingsplicht of u een bedrag moet inhouden en doorstorten aan het RSVZ.
Naast achterstallige sociale bijdragen kunnen onder meer de jaarlijkse vennootschapsbijdrage en bepaalde administratieve geldboeten meetellen. Ook aannemersvennootschappen kunnen onder de regeling vallen, onder meer wegens bijdragen waarvoor zij hoofdelijk gehouden zijn voor hun vennoten of mandatarissen. Een vennootschap kan dus inhoudingsplichtig worden door de schulden van haar zaakvoerder.
Voor wie geldt de verplichting?
De verplichting geldt voor professionele opdrachtgevers, aannemers en onderaannemers die werken in onroerende staat laten uitvoeren. Het gaat onder meer om bouw-, verbouwings-, herstellings-, installatie- en bepaalde schoonmaakwerken. Zowel eenmanszaken als
vennootschappen kunnen onder de nieuwe inhoudingsplicht vallen. Particulieren die uitsluitend voor privédoeleinden werken laten uitvoeren, zijn evenwel uitgesloten.
U controleert telkens uw rechtstreekse medecontractant. Bijvoorbeeld:
Uw bouwbedrijf schakelt een zelfstandige stukadoor zonder personeel in: u controleert hem voor betaling.
Een transportbedrijf laat zijn kantoor verbouwen: ook deze opdrachtgever moet zijn aannemer controleren. De aard van de werken is immers bepalend, niet de sector van de opdrachtgever.
Uw onderaannemer besteedt zelf werken uit: hij moet op zijn beurt de onderaannemer controleren aan wie hij betaalt.
Wat moet u doen?
Controleer voor iedere betaling, ook bij deelfacturen, het ondernemingsnummer van uw aannemer of onderaannemer via Check Inhoudingsplicht. Een controle enkel bij de aanvang van de samenwerking volstaat niet.
Controleer de beslissingen voor fiscale schulden, RSZ-schulden en schulden binnen het zelfstandigenstatuut (RSVZ).
Indien de toepassing een inhoudingsplicht voor schulden binnen het zelfstandigenstatuut aangeeft, dient u 15% van het verschuldigde bedrag exclusief btw in te houden en door te storten aan het RSVZ, volgens de betalingsinstructies van de toepassing. De gezamenlijke inhoudingen voor RSVZ-, RSZ- en fiscale schulden bedragen maximaal 50% van het bedrag exclusief btw.
Bewaar het controleresultaat bij uw factuur en het betalingsbewijs.
Wat zijn de gevolgen bij niet-naleving?
Indien u een verplichte RSVZ-inhouding niet toepast, riskeert uw onderneming een administratieve geldboete van 15% van het totale factuurbedrag, met een maximum van 10.578,23 euro in 2026. Die boete kan er bovendien toe leiden dat uw eigen onderneming in het rood verschijnt in de Check Inhoudingsplicht.
```

### embuild-antwerpen-rsvz-withholding-2026-10-30 p-c3d029fc6cad0cc67570d7b6 (context by lk-3c5f00f2-d73f-4777-9e62-409b12f1bbc7)

```text
Wenst u bijkomende toelichting of hebt u nog vragen?
Neem in dat geval gerust contact op met Anne-Catherine Deignan (EmBiss) via annecatherine.deignan@embiss.be of via 0470 95 15 76.
EmBiss is de gezamenlijke vennootschap van Embuild Antwerpen en ORBISS sociaal secretariaat en biedt aanvullende, gespecialiseerde juridische en soft HR-begeleiding op maat. U kan er o.a. terecht voor dossiers met betrekking tot inhoudingsplicht en risico’s bij werken met onderaannemers.
```

### royal-decree-38-1967 p-2f2ee966dc507a7bc4fe10a6 (cited by lk-3c5f00f2-d73f-4777-9e62-409b12f1bbc7, lk-e67804d1-3e1d-4dbc-bbc1-d842a7a70134)

```text
de nieuwe inbreuk gepleegd gedurende de proefperiode.
De administratieve geldboete waarvan de betaling uitvoerbaar wordt door de herroeping van het uitstel, wordt
zonder beperking samengevoegd met deze die wordt opgelegd voor de nieuwe inbreuk.
In geval van beroep tegen de beslissing van de bevoegde ambtenaar hebben de arbeidsgerechten dezelfde
bevoegdheden als deze ambtenaar wat betreft het uitstel. Alle voornoemde nadere regels betreffende het uitstel
zijn van toepassing.
[5 § 2/1. Bij herhaling binnen het jaar dat volgt op de datum van kennisgeving van de beslissing tot oplegging
van de administratieve geldboete bedoeld in § 1, kan een administratieve geldboete van 1.000 tot 4.000 euro
worden opgelegd.
Bij herhaling binnen het jaar dat volgt op de datum van kennisgeving van de beslissing tot oplegging van de
administratieve geldboete bedoeld in § 1bis, kan een administratieve geldboete van het dubbele van het bedrag
bedoeld in § 1bis worden opgelegd.
Bij herhaling binnen het jaar dat volgt op de datum van kennisgeving van de beslissing tot oplegging van de
administratieve geldboete bedoeld in de §§ 1ter en 1quater, kan een administratieve geldboete van 1000 tot 8000
euro worden opgelegd.
Bij herhaling binnen het jaar dat volgt op de datum van kennisgeving van de beslissing tot oplegging van de
administratieve geldboete bedoeld in § 1quinquies, kan een administratieve geldboete van het dubbele van het
bedrag bedoeld in artikel 15/1, § 6, worden opgelegd.]5
Pagina 18 van 38 Copyright Belgisch S taatsblad 09-06-2026
```

### royal-decree-38-1967 p-0f8b25bafad149baef83f111 (context by lk-3c5f00f2-d73f-4777-9e62-409b12f1bbc7, lk-e67804d1-3e1d-4dbc-bbc1-d842a7a70134)

```text
§ 3. Voor de toepassing van § 1, 3°, bepaalt de Koning wat dient te worden verstaan onder " vaststelling van
een geval van fiscale fraude ".
```

### royal-decree-38-1967 p-1021c54531de4522bf34e157 (context by lk-3c5f00f2-d73f-4777-9e62-409b12f1bbc7, lk-e67804d1-3e1d-4dbc-bbc1-d842a7a70134)

```text
Art. 17ter.[1 De administratieve geldboete waarvan sprake in het vorige artikel wordt opgelegd door de houder
van de managementfunctie van het Rijksinstituut voor de sociale verzekeringen der zelfstandigen, bedoeld in
```

### royal-decree-38-1967 p-18a048a20d4381df95883dd1 (cited by lk-3c5f00f2-d73f-4777-9e62-409b12f1bbc7)

```text
artikel 21, § 5, belast met het dagelijks beheer van het Rijksinstituut, of daartoe door hem aangewezen
ambtenaren van het Rijksinstituut voor de sociale verzekeringen der zelfstandigen.
De beslissing wordt genomen nadat de betrokkene de mogelijkheid geboden werd zijn verweermiddelen naar
voren te brengen. [3 Deze verweermiddelen moeten worden ingediend binnen een termijn van dertig dagen vanaf
de datum van de kennisgeving beoogd in het vierde lid.]3
Deze beslissing vermeldt het bedrag van de geldboete en is met redenen omkleed. Deze beslissing wordt bij
een ter post aangetekend schrijven meegedeeld aan de betrokken zelfstandige [5 of, in geval van een sanctie
bedoeld in artikel 17bis, §§ 1ter of 1quinquies, desgevallend aan de betrokken vennootschap]5. Deze mededeling
bevat eveneens een afschrift van de stukken die de toepassing van de administratieve geldboete staven,
alsmede een verzoek tot betaling van de administratieve geldboete.
[5 De kennisgeving van de mogelijkheid tot het opleggen van de administratieve geldboete dient te gebeuren
uiterlijk binnen een termijn van twaalf maanden na:
- de effectieve aansluiting bij een sociale verzekeringsfonds voor zelfstandigen in de gevallen bedoeld in artikel
17bis, § 1, 1° ;
- de kennisname van het feit door het Rijksinstituut voor de sociale verzekeringen der zelfstandigen, voor wat
betreft de gevallen bedoeld in artikel 17bis, § 1, 2° en 3° en § 1bis;
- de vaststelling van de inbreuk, voor wat betreft de gevallen bedoeld in artikel 17bis, §§ 1ter, 1quater of
1quinquies.]5
[6 Indien de betrokkene noch in België, noch in het buitenland een gekende woonplaats of verblijfplaats heeft, of
indien de vennootschap geen gekend adres heeft, kan de kennisgeving van de mogelijkheid tot het opleggen van
```

### royal-decree-38-1967 p-a6871f1e056673b13f961a38 (context by lk-3c5f00f2-d73f-4777-9e62-409b12f1bbc7)

```text
de administratieve geldboete en de beslissing tot het opleggen van een administratieve geldboete met een
aangetekende zending of elk ander middel dat de datum en de verzekerde aflevering van de zending waarborgt,
meegedeeld worden aan de hoofdelijk aansprakelijke bedoeld in, naargelang het geval, artikel 15, § 1, derde lid,
```

### royal-decree-38-1967 p-c287c94742d6a704410f9234 (cited by lk-3c5f00f2-d73f-4777-9e62-409b12f1bbc7, lk-e67804d1-3e1d-4dbc-bbc1-d842a7a70134)

```text
§ 4. De sanctie bedoeld in § 1, 2° en 3°, is niet van toepassing op de zelfstandigen die tegelijk een
vervangingsinkomen ontvangen en die ten gevolge van deze genoemde feiten tijdelijk het recht op dit
vervangingsinkomen verliezen of om die reden aan een andere administratieve of strafrechtelijke sanctie
onderworpen zijn.]1
----------
(1)<Ingevoegd bij W 2009-12-23/04, art. 87, 054; Inwerkingtreding : 01-04-2010>
(2)<W 2012-12-27/06, art. 42, 057; Inwerkingtreding : 10-01-2013>
(3)<W 2015-08-10/03, art. 20, 064; Inwerkingtreding : 28-08-2015>
(4)<W 2016-07-01/01, art. 14, 069; Inwerkingtreding : 01-07-2016. Temporeel toepassingsgebied en
overgangsbepalingen: art. 18 >
(5)<W 2023-12-22/06, art. 66, 098; Inwerkingtreding : 01-07-2024>
(6)<W 2025-07-18/06, art. 240, 099; Inwerkingtreding : 01-10-2025>
```

### royal-decree-38-1967 p-c86bfa37bb258569bb146e84 (context by lk-3c5f00f2-d73f-4777-9e62-409b12f1bbc7)

```text
artikel 17bis, § 1bis of artikel 17bis, § 1ter.]6
De erkende sociale verzekeringskassen voor zelfstandigen worden belast met de inning en de invordering van
de administratieve geldboete.
[5 In geval van een sanctie bedoeld in artikel 17bis, § 1, 1°, 2° en 3°, is het sociaal verzekeringsfonds waarbij de
zelfstandige aangesloten is of was voor de periode van de inbreuk, bevoegd.
In geval van een sanctie bedoeld in artikel 17bis, § 1bis, is het sociaal verzekeringsfonds waarbij de betrokkene
fictief aangesloten was voor de periode van de inbreuk, bevoegd.
In geval van een sanctie bedoeld in artikel 17bis, § 1ter, is het sociaal verzekeringsfonds waarbij de
vennootschap, in toepassing van artikel 89, § 1, van de wet van 30 december 1992 houdende sociale en diverse
bepalingen aangesloten is, op het ogenblik waarop de beslissing tot oplegging van de geldboete betekend wordt
of het laatst aangesloten was, bevoegd.
In geval van een sanctie bedoeld in artikel 17bis, § 1quater, is het sociaal verzekeringsfonds waarbij de
zelfstandige aangesloten is op het ogenblik waarop de beslissing tot oplegging van de geldboete betekend wordt,
of het laatst aangesloten was, bevoegd.
In geval van een sanctie bedoeld in artikel 17bis, § 1quinquies, is het sociaal verzekeringsfonds waarbij de
opdrachtgever of aannemer aangesloten is op het ogenblik waarop de beslissing tot oplegging van de geldboete
betekend wordt, of het laatst aangesloten was, bevoegd.]5
[2 In de gevallen bedoeld in het artikel 17bis, § 1bis, [3 wordt het bedrag van de ten onrechte betaalde bijdragen
door het betrokken fonds aangewend, na aftrek van de bedragen bijkomend ontvangen]3 voor beheerskosten,
voor de betaling van de boete die door de betrokken persoon verschuldigd is.]2
```

### royal-decree-38-1967 p-c9843e905de211d1e55aaaf6 (cited by lk-3c5f00f2-d73f-4777-9e62-409b12f1bbc7)

```text
[4 Vanaf de datum waarop het fonds een administratieve geldboete vordert, wordt elke daaropvolgende
betaling, in afwijking van de artikelen 1253 en 1256 van het Burgerlijk Wetboek, prioritair door het betrokken
fonds aangewend voor de betaling van die administratieve geldboete.]4
Voor wat betreft de inning en de invordering ervan worden deze administratieve geldboeten gelijkgesteld met
verschuldigde sociale bijdragen.]1
----------
Pagina 19 van 38 Copyright Belgisch S taatsblad 09-06-2026
(1)<Ingevoegd bij W 2009-12-23/04, art. 88, 054; Inwerkingtreding : 01-04-2010>
(2)<W 2012-12-27/06, art. 43, 057; Inwerkingtreding : 10-01-2013>
(3)<W 2015-12-16/28, art. 5, 067; Inwerkingtreding : 18-01-2016>
(4)<W 2016-07-01/01, art. 15, 069; Inwerkingtreding : 01-07-2016. Temporeel toepassingsgebied en
overgangsbepalingen: art. 18 >
(5)<W 2023-12-22/06, art. 67, 098; Inwerkingtreding : 01-07-2024>
(6)<W 2026-05-30/01, art. 143, 100; Inwerkingtreding : 11-06-2026>
```

### royal-decree-38-1967 p-6f73017ee65383cf65a7c6d6 (context by lk-3c5f00f2-d73f-4777-9e62-409b12f1bbc7)

```text
Art. 17quater.[1 De zelfstandige [2 of, in geval van een sanctie bedoeld in artikel 17bis, §§ 1ter of 1quinquies,
desgevallend de betrokken vennootschap]2 die de beslissing, waarbij de administratieve geldboete wordt
opgelegd, betwist, kan op straffe van verval binnen een termijn van twee maanden vanaf de kennisgeving van de
beslissing, bij wege van een verzoekschrift beroep instellen bij de arbeidsrechtbank. Dit beroep schorst de
uitvoering van de beslissing waarbij de administratieve geldboete wordt opgelegd.
De bepaling van het eerste lid wordt vermeld in de beslissing waarbij de administratieve geldboete wordt
opgelegd.]1
----------
(1)<Ingevoegd bij W 2009-12-23/04, art. 89, 054; Inwerkingtreding : 01-04-2010>
(2)<W 2023-12-22/06, art. 68, 098; Inwerkingtreding : 01-07-2024>
```

### pc200-cao-2024-02-20-construction-white-collar-pension p-dbeeccc366e8105ad62bd799 (context by lk-54f4d192-62c0-4e64-9e57-b16bf1cc398d)

```text
Neerlegging-Depot: 21/02/2024
R egist.-Enreg istr.: 27/02/2024
N°: 186314/CO/200
AANVULLEND PARITAIR COMITE VOOR DE BE- COMMISSION PARITAIRE AUXILIAIRE POUR EM-
DIENDEN PLOYES
Collectieve arbeidsovereenkomst Convention collective de travail
van 20 februari 2024 du 20 fevrier 2024
WIJZIGING VAN DE COLLECTIEVE ARBEIDS- MODIFICATION DE LA CONVENTION COLLEC-
OVEREENKOMST VAN 8 DECEMBER 2022 TOT TIVE DU 8 DECEMBRE 2022 INSTAURANT UN
INVOERING VAN EEN SECTORAAL AANVUL- REGIME DE PENSION COMPLEMENTAIRE SEC-
LEND PENSIOENSTELSEL VOOR DE BEDIEW TORIEL POUR LES EMPLOYES ACTIVITE D'EN-
DEN ONDERNEMINGSACTVITEIT BOUW TREPRISE CONSTRUCTION
```

### pc200-cao-2024-02-20-construction-white-collar-pension p-fcda818e32453c9e47a0337b (cited by lk-54f4d192-62c0-4e64-9e57-b16bf1cc398d)

```text
Artikel 1 Article 1er
Deze collectieve arbeidsovereenkomst is van toe- La prbsente convention collective de travail s'applique
passing op de Werkgevers en de Bedienden Onder- aux Employeurs et aux Employes Activite d'entreprise
nemingsactiviteit Bouw die ressorteren onder het Construction relevant de la Commission paritaire auxi-
Aanvullend Paritair Comite voor de bedienden en Haire pour employes et qui tombent dans le champ
vallen onder het toepassingsgebied van de collec- d'application de la convention collective de travail du
tieve arbeidsovereenkomst van 8 december 2022 tot 8 decembre 2022 instaurant un regime de pension
invoering van een sectoraal aanvullend pensioen- complementaire sectoriel pour les Employes Activite
stelsel voor de Bedienden Ondernemingsactiviteit d'entreprise Construction (numero d'enregistre-
Bouw (met registratienummer 177842/CO/200), zo- ment 177842/CO/200), telle que modifibe par la CCT
als gewijzigd door de cao van 14 september 2023 du 14 septembre 2023 (numero d'enregistrement
(met registratienummer 182603/CO/200). 182603/CO/200).
```

### pc200-cao-2024-02-20-construction-white-collar-pension p-274c48da6ef45e965dbe5ca2 (cited by lk-54f4d192-62c0-4e64-9e57-b16bf1cc398d)

```text
Artikel 2 Article 2
Ingevolge de wijziging die het KB van 28 september Conformbment a la modification apportbe par I'AR du
2023 (BS van 18 oktober 2023) aanbrengt aan de 28 septembre 2023 (Moniteur beige du 18 oc-
algemene uitvoeringsmodaliteiten van de wetten van tobre 2023) aux modalites gbnerales d'exbcution des
de jaarlijkse vakantie opgenomen in het KB van 30 lois relatives aux vacances annuelles reprises dans
maart 1967 wat betreft het verrekenen van het ver- I'AR du 30 mars 1967 en ce qui concerne la compen-
trekvakantiegeld voor bedienden, zal de RSZ vanaf sation du pbcule de sortie des employes, I'ONSS pr6-
het eerste kwartaal 2024 de pensioenbijdragen voor levera, a partir du premier trimestre 2024, les cotisa-
elke actieve aangeslotene bij het SAP Bedienden tions de pension pour chaque affili6 actif a la PCS Em-
Ondernemingsactiviteit Bouw ook innen op het aan ployes Activite d'entreprise Construction sur le salaire
de sociale zekerheidsbijdragen onderworpen bruto- brut soumis aux cotisations de securite sociale declare
loon aangegeven met DmfA bezoldigingscode 14. sous le code de remuneration DmfA 14.
Bijgevolg is met ingang van 1 januari 2024 het refer- Par consequent, a compter du 1erjanvier 2024, le sa-
teloon, zoals vermeld in artikel 9 §1 van de collec- laire de reference, tel que vise a I'article 9, § 1er, de la
tieve arbeidsovereenkomst van 8 december 2022 tot convention collective de travail du 8 decembre 2022
invoering van een sectoraal aanvullend pensioen- instaurant un regime de pension complementaire sec-
stelsel voor de Bedienden Ondernemingsactiviteit toriel pour les Employes Activite d'entreprise Cons-
Bouw (met registratienummer 177842/CO/200) en truction (numero d'enregistrement 177842/CO/200) et
zoals gewijzigd door de cao van 14 september 2023 telle que modifiee par la CCT du 14 septembre 2023
(met registratienummer 182603/CO/200) en in artikel (numero d'enregistrement 182603/CO/200) et par I'ar-
```

### pc200-cao-2024-02-20-construction-white-collar-pension p-0f6431fda817dfa762fada02 (cited by lk-54f4d192-62c0-4e64-9e57-b16bf1cc398d)

```text
4.27 van het Pensioenreglement van het SAP Be- ticle 4.27 du R6glement de pension de la PCS Em-
dienden Ondernemingsactiviteit Bouw, gelijk aan het ployes Activite d'entreprise Construction, correspond
aan de sociale zekerheidsbijdragen onderworpen au salaire brut soumis aux cotisations de securite so-
brutoloon aangegeven met DmfA bezoldigingscodes ciale declare sous les codes de remuneration DmfA 1,
1
2.
1, 3 en 4, alsook vanaf 1 januari 2024 met DmfA be- 3, et 4, ainsi qu'a partir du 1erjanvier2024 sous le
zoldigingscode 14, zoals dit uitdrukkelijk blijkt uit de code de remuneration DmfA 14, comme it ressort ex-
betrokken kwartaalstaat voor de RSZ/DmfA-aan- plicitement du compte trimestriel correspondant de la
gifte, maal 1,0368. declaration ONSS/DmfA, multiplie par 1,0368.
```

### pc200-cao-2024-02-20-construction-white-collar-pension p-68087afc8acc2afad3375c31 (context by lk-54f4d192-62c0-4e64-9e57-b16bf1cc398d)

```text
Artikel 3 Article 3
```

### pc200-cao-2024-02-20-construction-white-collar-pension p-49f96a4d3bc4a5c7ae7bb2f4 (cited by lk-54f4d192-62c0-4e64-9e57-b16bf1cc398d)

```text
§1 Deze collectieve arbeidsovereenkomst treedt in §1 La presente convention collective de travail entre
werking op 1 januari 2024, en wordt gesloten voor en vigueur le 1 er janvier 2024 et est conclue pour une
onbepaalde duur. duree indeterminee.
```

### pc200-cao-2024-02-20-construction-white-collar-pension p-cf31c8e4c8f19395d371818a (context by lk-54f4d192-62c0-4e64-9e57-b16bf1cc398d)

```text
§2 Deze collectieve arbeidsovereenkomst kan enkel §2 La presente convention collective ne peut titre de-
bij eenparig akkoord van de partijen met inachtne- noncee qu'avec I'accord unanime des parties et
ming van een opzeggingstermijn van 6 maanden moyennant un delai de preavis de six mois. La denon-
worden opgezegd. De opzegging wordt betekend bij ciation est notifiee par lettre recommandee au presi-
aangetekend schrijven aan de voorzitter van PC 200 dent de la CP 200 eta chacune des autres parties si-
en aan elk van de andere ondertekenende partijen. gnataires.
```

### pc200-pension-binding-royal-decree-2024-09-26 p-a0eed47835a9820336a29c41 (cited by lk-54f4d192-62c0-4e64-9e57-b16bf1cc398d)

```text
NL
FR
DE
Andere informatie en diensten van de overheid: www.belgium.be
Menu
Belgisch Staatsblad
Bijlage van de
Rechtspersonen
Justel
databank
FAQ
Home
Belgisch Staatsblad
Inhoudstafel van 31 oktober 2024
Numac : 2024204705
2024204705
```

### pc200-pension-binding-royal-decree-2024-09-26 p-3ffebb205ff354839ca9fb14 (context by lk-54f4d192-62c0-4e64-9e57-b16bf1cc398d)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
26 SEPTEMBER 2024. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 20 februari 2024, gesloten in het Aanvullend Paritair Comité voor de bedienden, tot wijziging van de collectieve arbeidsovereenkomst van 8 december 2022 tot invoering van een sectoraal aanvullend pensioenstelsel voor de bedienden ondernemingsactiviteit bouw (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Aanvullend Paritair Comité voor de bedienden;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc200-pension-binding-royal-decree-2024-09-26 p-69103485dc3fd0d0561c6ead (cited by lk-54f4d192-62c0-4e64-9e57-b16bf1cc398d)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 20 februari 2024, gesloten in het Aanvullend Paritair Comité voor de bedienden, tot wijziging van de collectieve arbeidsovereenkomst van 8 december 2022 tot invoering van een sectoraal aanvullend pensioenstelsel voor de bedienden ondernemingsactiviteit bouw.
```

### pc200-pension-binding-royal-decree-2024-09-26 p-34cfb4f97879760eb786843b (cited by lk-54f4d192-62c0-4e64-9e57-b16bf1cc398d)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 26 september 2024.
FILIP
Van Koningswege :
De Minister van Werk,
P.-Y. DERMAGNE
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Aanvullend Paritair Comité voor de bedienden
Collectieve arbeidsovereenkomst van 20 februari 2024
Wijziging van de collectieve arbeidsovereenkomst van 8 december 2022 tot invoering van een sectoraal aanvullend pensioenstelsel voor de bedienden ondernemingsactiviteit bouw (Overeenkomst geregistreerd op 27 februari 2024 onder het nummer 186314/CO/200)
```

### pc200-pension-binding-royal-decree-2024-09-26 p-58a87a5d84363d482e519634 (context by lk-54f4d192-62c0-4e64-9e57-b16bf1cc398d)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers en de bedienden ondernemingsactiviteit bouw die ressorteren onder het Aanvullend Paritair Comité voor de bedienden en vallen onder het toepassingsgebied van de collectieve arbeidsovereenkomst van 8 december 2022 tot invoering van een sectoraal aanvullend pensioenstelsel voor de bedienden ondernemingsactiviteit bouw (met registratienummer 177842/CO/200), zoals gewijzigd door de collectieve arbeidsovereenkomst van 14 september 2023 (met registratienummer 182603/CO/200).
```

### pc200-pension-binding-royal-decree-2024-09-26 p-8956a41b11cc4411f71386e3 (cited by lk-54f4d192-62c0-4e64-9e57-b16bf1cc398d)

```text
Art. 2. Ingevolge de wijziging die het koninklijk besluit van 28 september 2023 (Belgisch Staatsblad van 18 oktober 2023) aanbrengt aan de algemene uitvoeringsmodaliteiten van de wetten van de jaarlijkse vakantie opgenomen in het koninklijk besluit van 30 maart 1967 wat betreft het verrekenen van het vertrekvakantiegeld voor bedienden, zal de RSZ vanaf het eerste kwartaal 2024 de pensioenbijdragen voor elke actieve aangeslotene bij het SAP bedienden ondernemingsactiviteit bouw ook innen op het aan de sociale zekerheidsbijdragen onderworpen brutoloon aangegeven met DmfA-bezoldigingscode 14.
Bijgevolg is met ingang van 1 januari 2024 het referteloon, zoals vermeld in artikel 9, § 1 van de collectieve arbeidsovereenkomst van 8 december 2022 tot invoering van een sectoraal aanvullend pensioenstelsel voor de bedienden ondernemingsactiviteit bouw (met registratienummer 177842/CO/200) en zoals gewijzigd door de collectieve arbeidsovereenkomst van 14 september 2023 (met registratienummer 182603/CO/200) en in artikel 4.27 van het pensioenreglement van het SAP bedienden ondernemingsactiviteit bouw, gelijk aan het aan de socialezekerheidsbijdragen onderworpen brutoloon aangegeven met DmfA-bezoldigingscodes 1, 3 en 4, alsook vanaf 1 januari 2024 met DmfA-bezoldigingscode 14, zoals dit uitdrukkelijk blijkt uit de betrokken kwartaalstaat voor de RSZ/DmfA-aangifte, maal 1,0368.
```

### pc200-pension-binding-royal-decree-2024-09-26 p-26fa975ca53660cf656ea7ad (context by lk-54f4d192-62c0-4e64-9e57-b16bf1cc398d)

```text
Art. 3. § 1. Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2024, en wordt gesloten voor onbepaalde duur.
```

### pc200-pension-binding-royal-decree-2025-08-29 p-3c82bdbe12633f90fe22bfc5 (context by lk-54f4d192-62c0-4e64-9e57-b16bf1cc398d)

```text
Art. 11. Financiering, bijdragen en inningsmodaliteiten
```

### pc200-pension-binding-royal-decree-2025-08-29 p-e2fba0b44943d9d6875a157b (cited by lk-54f4d192-62c0-4e64-9e57-b16bf1cc398d)

```text
§ 1. Met ingang van 1 januari 2023 tot 1 januari 2026 gebeurde de financiering van het SAP Bedienden Ondernemingsactiviteit Bouw via een globale patronale bijdrage die voor elke actieve aangeslotene bij het SAP Bedienden Ondernemingsactiviteit Bouw gelijk is aan 1,28 pct. van het referteloon (ter dekking van de pensioenbijdrage, de bijdrage voor de aanleg van een buffer binnen het Afzonderlijk Vermogen Pensioen Bedienden Ondernemingsactiviteit Bouw van Pensio B OFP om toekomstige financieringstekorten te vermijden en de bijzondere RSZ-bijdrage van 8,86 pct.), vermeerderd met 0,02 pct. van het referteloon ter dekking van de beheerskosten.
Het referteloon is gelijk aan het aan de socialezekerheidsbijdragen onderworpen brutoloon aangegeven met DmfA bezoldigingscodes 1, 3 en 4, alsook vanaf 1 januari 2024 met DmfA-bezoldigingscode 14, zoals dit uitdrukkelijk blijkt uit de betrokken kwartaalstaat voor de RSZ/DmfA-aangifte, maal 1,0368.
```

### pc200-pension-binding-royal-decree-2025-08-29 p-92660ca9d1390e4355ac2640 (context by lk-54f4d192-62c0-4e64-9e57-b16bf1cc398d)

```text
§ 2. Met ingang van 1 januari 2026 wordt de globale patronale bijdrage voor elke actieve aangeslotene bij het SAP Bedienden Ondernemingsactiviteit Bouw opgetrokken naar 2,23 pct. van het referteloon.
Deze globale patronale bijdrage wordt opgedeeld in :
(i) de patronale bijdrage voor de financiering van de pensioentoezegging ter dekking van de pensioenbijdrage, de bijdrage voor de aanleg van een buffer binnen het Afzonderlijk Vermogen Pensioen Bedienden Ondernemingsactiviteit Bouw van Pensio B OFP en de bijzondere RSZ bijdrage van 8,86 pct., is gelijk aan 2,105 pct. van het referteloon;
(ii) de patronale bijdrage voor de financiering van de solidariteitstoezegging ter dekking van de solidariteitsbijdrage is gelijk aan 0,085 pct. van het referteloon;
(iii) de bijdrage ter dekking van de beheerskosten, gelijk aan 0,04 pct. van het referteloon.
De vermenigvuldiging met de factor 1,0368 krijgt uitvoering door de bovenstaande percentages overeenkomstig te verhogen.
```

### pc200-pension-binding-royal-decree-2026-03-01 p-0e56a54fd3ebd06863cbe1fd (context by lk-54f4d192-62c0-4e64-9e57-b16bf1cc398d)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers en de Bedienden Ondernemingsactiviteit Bouw die ressorteren onder het Aanvullend Paritair Comité voor de bedienden en vallen onder het toepassingsgebied van de collectieve arbeidsovereenkomst van 13 maart 2025 betreffende het sectoraal aanvullend pensioenstelsel voor de Bedienden Ondernemingsactiviteit Bouw (met registratienummer 192922/CO/200).
```

### pc200-pension-binding-royal-decree-2026-03-01 p-c36516ca13e7520d9f8a9d03 (cited by lk-54f4d192-62c0-4e64-9e57-b16bf1cc398d)

```text
Art. 2. Ingevolge de gewijzigde wet- en regelgeving over de jaarlijkse vakantie voor werknemers die ziek worden tijdens hun jaarlijkse vakantie en het vakantiegeld voor de overgedragen vakantiedagen, werd een nieuwe DmfA-bezoldigingscode gecreëerd, zijnde DmfA-bezoldigingscode 15.
Bijgevolg is het referteloon, zoals vermeld in artikel 11 van de collectieve arbeidsovereenkomst van 13 maart 2025 betreffende het sectoraal aanvullend pensioenstelsel voor de Bedienden Ondernemingsactiviteit Bouw (met registratienummer 192922/CO/200) en het referteloon voor een effectieve dienstperiode, zoals vermeld in artikel 4.28 van het Pensioenreglement van het SAP Bedienden Ondernemingsactiviteit Bouw, gelijk aan het aan de socialezekerheidsbijdragen onderworpen brutoloon aangegeven met DmfA-bezoldigingscodes 1, 3, 4, 14 en 15, zoals dit uitdrukkelijk blijkt uit de betrokken kwartaalstaat voor de RSZ/DmfA-aangifte, maal 1,0368.
```

### pc200-pension-binding-royal-decree-2026-03-01 p-eae6eee0c290259a98aedabd (cited by lk-54f4d192-62c0-4e64-9e57-b16bf1cc398d)

```text
Art. 3. § 1. Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2026 en wordt gesloten voor onbepaalde duur.
```

### pc200-pension-binding-royal-decree-2026-03-01 p-56aac0b61134162fc4b84cc1 (context by lk-54f4d192-62c0-4e64-9e57-b16bf1cc398d)

```text
§ 2. Deze collectieve arbeidsovereenkomst kan enkel bij eenparig akkoord van de partijen met inachtneming van een opzeggingstermijn van 6 maanden worden opgezegd. De opzegging wordt betekend bij aangetekend schrijven aan de voorzitter van het Aanvullend Paritair Comité voor de bedienden en aan elk van de andere ondertekenende partijen.
```

### pc124-rest-days-royal-decree-2022-05-18 p-a86a02d4ef3d26cdd611db25 (context by lk-691244e4-fd56-445d-93fc-757e6ee5506c)

```text
NL
FR
DE
Andere informatie en diensten van de overheid: www.belgium.be
Menu
Belgisch Staatsblad
Bijlage van de
Rechtspersonen
Justel
databank
FAQ
Home
Justel databank
Dossiernummer : 2022051817
Naar boven
Naar boven
```

### pc124-rest-days-royal-decree-2022-05-18 p-91968f1f33352e89e865c4c0 (cited by lk-691244e4-fd56-445d-93fc-757e6ee5506c)

```text
Titel
2022202768
18 MEI 2022. - Koninklijk besluit tot vaststelling van de rustdagen als vermindering van de arbeidsduur, toegekend aan de werklieden tewerkgesteld door de werkgevers die onder het Paritair Comité voor het bouwbedrijf ressorteren(NOTA : Raadpleging van vroegere versies vanaf 13-06-2022 en tekstbijwerking tot 31-12-2025)
Bron: Sociale Zekerheid - Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 13 juni 2022
Nummer: 2022202768
bladzijde: 50334
Dossiernummer: 2022-05-18/17
Inwerkingtreding : 23 juni 2022
1 gearchiveerde versie
1 uitvoeringbesluit
```

### pc124-rest-days-royal-decree-2022-05-18 p-cbfbb923c0ced63fbc40c6ef (context by lk-691244e4-fd56-445d-93fc-757e6ee5506c)

```text
Inhoudstafel
```

### pc124-rest-days-royal-decree-2022-05-18 p-f12dc18943440b7ffdd44159 (context by lk-691244e4-fd56-445d-93fc-757e6ee5506c, lk-84e79a18-becc-44f6-898b-3fd67e750169)

```text
Tekst
```

### pc124-rest-days-royal-decree-2022-05-18 p-bf374bde85103a0ca1f338b4 (cited by lk-691244e4-fd56-445d-93fc-757e6ee5506c, lk-84e79a18-becc-44f6-898b-3fd67e750169)

```text
Artikel 1. Dit besluit is van toepassing op de werkgevers die onder het Paritair Comité voor het bouwbedrijf ressorteren en op de werklieden die ze tewerkstellen.
```

### pc124-rest-days-royal-decree-2022-05-18 p-2c36c4fe39bf7cee89c37692 (cited by lk-691244e4-fd56-445d-93fc-757e6ee5506c, lk-84e79a18-becc-44f6-898b-3fd67e750169)

```text
Art. 2. De werklieden, bedoeld in artikel 1, hebben in 2023 recht op zes rustdagen, als volgt vastgesteld :
- 3 januari;
- 4 januari;
- 5 januari;
- 6 januari;
- 19 mei;
- 14 augustus.
```

### pc124-rest-days-royal-decree-2022-05-18 p-5c22ae81c204ef6baf57be46 (cited by lk-691244e4-fd56-445d-93fc-757e6ee5506c)

```text
Art. 3. De werklieden, bedoeld in artikel 1, hebben in 2024 recht op zes rustdagen, als volgt vastgesteld :
- 2 januari;
- 3 januari;
- 4 januari;
- 5 januari;
- 2 april;
- 10 mei.
```

### pc124-rest-days-royal-decree-2022-05-18 p-7f851a1becaa2ebb324233f3 (cited by lk-691244e4-fd56-445d-93fc-757e6ee5506c, lk-84e79a18-becc-44f6-898b-3fd67e750169)

```text
Art. 4. De werklieden, bedoeld in artikel 1, hebben in 2025 recht op zes rustdagen, als volgt vastgesteld :
- 2 januari;
- 3 januari;
- 18 april;
- 2 mei;
- 30 mei;
- 22 december.
```

### pc124-rest-days-royal-decree-2022-05-18 p-d89d3a448645f87f15680173 (cited by lk-691244e4-fd56-445d-93fc-757e6ee5506c, lk-84e79a18-becc-44f6-898b-3fd67e750169)

```text
Art. 5.[1 De werklieden, bedoeld in artikel 1, hebben in 2026 recht op zes rustdagen, als volgt vastgesteld:
- vrijdag 2 januari;
- vrijdag 15 mei;
- maandag 21 december;
- dinsdag 22 december;
- woensdag 23 december;
- donderdag 24 december.]1
----------
(1)<KB 2025-12-19/37, art. 1, 002; Inwerkingtreding : 10-01-2026>
```

### pc124-rest-days-royal-decree-2022-05-18 p-be8b7ed7c5c268c68217f8b4 (context by lk-691244e4-fd56-445d-93fc-757e6ee5506c)

```text
Handtekening
Gegeven te Brussel, 18 mei 2022.
FILIP
Van Koningswege :
De Minister van Werk,
P.-Y. DERMAGNE
De Minister van Sociale Zaken,
F. VANDENBROUCKE
```

### pc124-rest-days-royal-decree-2022-05-18 p-c187f82b820160c24bf76b33 (cited by lk-691244e4-fd56-445d-93fc-757e6ee5506c)

```text
Aanhef
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren, artikel 2, zesde lid, ingevoegd bij de wet van 12 augustus 2000;
Gelet op het advies van het Paritair Comité voor het bouwbedrijf, gegeven op 10 februari 2022;
Gelet op de adviesaanvraag binnen dertig dagen, die op 31 maart 2022 bij de Raad van State is ingediend, met toepassing van artikel 84, § 1, eerste lid, 2°, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973;
Overwegende dat het advies niet is meegedeeld binnen die termijn;
Gelet op artikel 84, § 4, tweede lid, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973;
Op de voordracht van de Minister van Werk en de Minister van Sociale Zaken,
Hebben Wij besloten en besluiten Wij :
```

### pc124-rest-days-royal-decree-2022-05-18 p-a1eb93148eb4608c62659568 (context by lk-691244e4-fd56-445d-93fc-757e6ee5506c)

```text
Wijziging(en)
Koninklijk Besluit van 19-12-2025 gepubliceerd op 31-12-2025
Gewijzigd artikel :5
```

### royal-decree-213-1983 p-5ba80df940dd8236e42b830c (context by lk-691244e4-fd56-445d-93fc-757e6ee5506c)

```text
Artikel 1. Dit besluit is van toepassing op de werkgevers die onder het paritair comité voor het bouwbedrijf ressorteren en op de werklieden door hen tewerkgesteld.
HOOFDSTUK 2. _ Vermindering van de arbeidsduur.
```

### royal-decree-213-1983 p-6db6d9cfe8a30502780155aa (cited by lk-691244e4-fd56-445d-93fc-757e6ee5506c)

```text
Art. 2. <L 1990-12-29/30, art. 166, 006; Inwerkingtreding : 1991-01-01> De in artikel 1 bedoelde werklieden hebben voor 1983 recht op vier rustdagen en voor de jaren 1984 tot 1992 op zes rustdagen.
De Koning bepaalt, na advies van het paritair comité, de data waarop deze rustdagen in 1987, 1988, 1989, 1990, 1991 en 1992 genomen moeten worden.
De Koning kan, na advies van het paritair comité, bij een in Ministerraad overlegd besluit en onder de voorwaarden en volgens de nadere regelen die Hij bepaalt, het recht op een aantal rustdagen vaststellen voor ieder jaar na 1992 (tot 2000). <W 2000-08-12/62, art. 169, 1°, 008; Inwerkingtreding : 10-09-2000>
Hij bepaalt in voorkomend geval, na advies van het paritair comité, de data waarop deze rustdagen genomen moeten worden in het betrokken jaar.
(Voor ieder jaar na 2000, hebben de in artikel 1 bedoelde werklieden recht op zes rustdagen.
De Koning bepaalt, na advies van het paritair comité, de data waarop deze rustdagen in ieder jaar na 2000 genomen moeten worden.) <W 2000-08-12/62, art. 169, 2°, 008; Inwerkingtreding : 10-09-2000>
De in dit artikel bedoelde rustdagen zijn, wat de sociale zekerheid betreft, gelijkgesteld met arbeidsdagen.
```

### royal-decree-213-1983 p-a6b99715eb9397849c7d7684 (context by lk-691244e4-fd56-445d-93fc-757e6ee5506c)

```text
Art. 3. Het is verboden de bij artikel 1 bedoelde werklieden gedurende de bij artikel 2, tweede lid, vastgestelde dagen tewerk te stellen.
In afwijking van het eerste lid mogen de werklieden gedurende deze rustdagen worden tewerkgesteld :
1° wanneer arbeid 's zondags toegestaan is bij artikel 12 van de arbeidswet van 16 maart 1971;
2° wanneer zij belast zijn met de klantendienst bij handelaars in bouwmaterialen.
```

### subcontracting-act-2024-05-15 p-159be62291c5d2c48b943b8f (context by lk-7d87f71e-c260-4d16-9d37-aecc8cc9c4ba)

```text
Art. 153. In afdeling 1/2, ingevoegd bij artikel 149, wordt een artikel 35/6/9 ingevoegd, luidende:
"Art. 35/6/9. § 1. De aannemer die zich contractueel ertoe verbonden heeft om werkzaamheden in de verhuissector uit te voeren, en waarvan, vóór het begin van de uitvoering van die werkzaamheden, de identificatiegegevens zijn opgenomen in de databank bedoeld in artikel 35/15, brengt zijn opdrachtgever hiervan schriftelijk of langs elektronische weg op de hoogte nog vóór het begin van de uitvoering van die werkzaamheden.
De aannemer die de in het eerste lid bedoelde informatie heeft meegedeeld aan zijn opdrachtgever, moet hem een ontvangstbevestiging laten ondertekenen waarin de mededeling van deze informatie wordt bevestigd.
§ 2. Bij ontstentenis van een reeds bestaande keten van onderaannemers moet de aannemer, die rechtstreeks een beroep doet op een onderaannemer voor het uitvoeren van werkzaamheden in de verhuissector die de aannemer zelf rechtstreeks had toegezegd te verrichten voor de opdrachtgever, vóór het begin van uitvoering van die werkzaamheden de databank bedoeld in artikel 35/15 raadplegen om na te gaan of de identificatiegegevens van deze onderaannemer al dan niet voorkomen in voornoemde databank.
Indien de aannemer bij de in het eerste lid bedoelde raadpleging vaststelt dat de identificatiegegevens van zijn rechtstreekse onderaannemer in de databank bedoeld in artikel 35/15 voorkomen, stelt hij de betrokken opdrachtgever onverwijld en vóór het begin van de uitvoering van de bovenbedoelde werkzaamheden schriftelijk of elektronisch in kennis van deze vaststelling en van het feit dat zijn hoofdelijke aansprakelijkheid kan ontstaan overeenkomstig artikel 35/6/8 en deelt hij hem de identificatiegegevens van de bedoelde rechtstreekse onderaannemer mee.
Wanneer er een keten van onderaannemers bestaat, moet elke aannemer en elke intermediaire aannemer die deel uitmaakt van deze keten en die rechtstreeks een beroep doet op een onderaannemer voor het uitvoeren van werkzaamheden in de verhuissector, vóór het begin van uitvoering van die werkzaamheden de databank bedoeld in artikel 35/15 raadplegen om na te gaan of de identificatiegegevens van zijn rechtstreekse onderaannemer al dan niet voorkomen in voornoemde databank.
Indien naargelang het geval de aannemer of de intermediaire aannemer bij de in het derde lid bedoelde raadpleging vaststelt dat de identificatiegegevens van de rechtstreekse onderaannemer in de databank bedoeld in artikel 35/15 voorkomen, stelt de aannemer of de intermediaire aannemer, elk wat hem betreft, de opdrachtgever, de aannemer en naargelang het geval elke intermediaire aannemer die voor hem tussenkomt in de onderaannemingsketen, vóór het begin van de uitvoering van de bovenbedoelde werkzaamheden schriftelijk of elektronisch in kennis van deze vaststelling en van het feit dat hun hoofdelijke aansprakelijkheid kan ontstaan overeenkomstig artikel 35/6/8 en deelt hij hen de identificatiegegevens van de bedoelde rechtstreekse onderaannemer mee.
De aannemer of de intermediaire aannemer die onderworpen zijn aan de informatieverplichting in de zin van artikel 30quinquies, § 8, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, raadpleegt de databank die is ingesteld overeenkomstig bovenvermeld artikel 30quinquies, teneinde de personen te kunnen identificeren aan wie de informatie, bedoeld in het tweede en het vierde lid, in voorkomend geval, moet worden toegezonden.
§ 3. De identificatiegegevens van de aannemer bedoeld in paragraaf 1 en van de rechtstreekse onderaannemer bedoeld in paragraaf 2 zijn de volgende:
- wanneer het gaat om een in de Kruispuntbank van ondernemingen geregistreerde entiteit, zijn onder nemingsnummer;
- wanneer het gaat om een buitenlandse onderneming die niet is geregistreerd in de Kruispuntbank van ondernemingen, het identificatienummer van het land van oorsprong of, bij gebrek daaraan, de naam van de onderneming, zijn rechtsvorm en zijn adres.
De aannemer en de intermediaire aannemer die de in paragraaf 2 bedoelde informatie schriftelijk hebben meegedeeld aan, naargelang het geval, de opdrachtgever, de aannemer of de intermediaire aannemer die rechtstreeks vóór hen komt, moeten hen een ontvangstbevestiging laten ondertekenen waarin zij bevestigen dat deze informatie schriftelijk is medegedeeld.".
```

### subcontracting-act-2024-05-15 p-92fc923b77cb9205ac6074e7 (cited by lk-7d87f71e-c260-4d16-9d37-aecc8cc9c4ba)

```text
Art. 154. In afdeling 1/2, ingevoegd bij artikel 149, wordt een artikel 35/6/10 ingevoegd, luidende:
"Art. 35/6/10. § 1. De aannemer van wie de identificatiegegevens zijn opgenomen in de databank bedoeld in artikel 35/15, maakt, voor elke aannemingsovereenkomst gesloten vanaf de datum waarop die identificatiegegevens in de databank zijn ingevoerd en krachtens dewelke de voormelde aannemer werkzaamheden in de verhuissector uitvoert, aan de sociaal inspecteurs van de Algemene Directie Toezicht op de sociale wetten van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg, onmiddellijk schriftelijk of elektronisch het volgende over:
- hetzij:
1° de datum van aanvang van die werkzaamheden, en
2° een lijst met de identificatiegegevens van de opdrachtgever ten behoeve van wie die werkzaamheden worden uitgevoerd;
- hetzij het identificatienummer van de aangifte gedaan in toepassing van artikel 30quinquies, § 8, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.
De onderaannemer van wie de identificatiegegevens zijn opgenomen in de databank bedoeld in artikel 35/15, maakt, voor elke aannemingskomst gesloten vanaf de datum waarop die identificatiegegevens in de databank zijn ingevoerd en krachtens dewelke de voormelde onderaannemer werkzaamheden in de verhuissector uitvoert, aan de sociaal inspecteurs van de Algemene Directie Toezicht op de sociale wetten van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg, onmiddellijk schriftelijk of elektronisch het volgende over:
- hetzij:
1° de datum van aanvang van die werkzaamheden, en
2° een lijst met de identificatiegegevens van de opdrachtgever en de aannemer die betrokken zijn bij de uitvoering van die werkzaamheden, evenals, in voorkomend geval, van elke andere intermediaire aannemer die vóór de genoemde onderaannemer in de onderaannemingsketen tussenkomt met het oog op de uitvoering van diezelfde werkzaamheden;
- hetzij het identificatienummer van de aangifte gedaan in toepassing van artikel 30quinquies, § 8, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.
§ 2. De identificatiegegevens van de contractanten die moeten worden opgenomen in de lijst bedoeld in paragraaf 1, eerste en tweede lid, zijn de volgende:
- wanneer het gaat om een in de Kruispuntbank van ondernemingen geregistreerde entiteit, zijn ondernemingsnummer;
- wanneer het gaat om een buitenlandse onderneming die niet is geregistreerd in de Kruispuntbank van ondernemingen, het identificatienummer van het land van oorsprong of, bij gebrek daaraan, de naam van de onderneming, zijn rechtsvorm en zijn adres.
§ 3. De Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg is verantwoordelijk voor de verwerking van de gegevens die overeenkomstig paragraaf 1 worden toegezonden aan de sociaal inspecteurs van zijn Algemene Directie Toezicht op de sociale wetten.
De toezending van de in paragraaf 1 bedoelde gegevens heeft tot doel de sociaal inspecteurs bedoeld in paragraaf 1 in staat te stellen de personen te identificeren die hoofdelijk aansprakelijk zijn bedoeld in artikel 35/6/8 aan wie zij de kennisgeving bedoeld in artikel 49/4 van het Sociaal Strafwetboek moeten richten.
De in het eerste lid bedoelde gegevens worden door de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg bewaard zolang de identificatiegegevens van, naar gelang het geval, de in paragraaf 1, eerste lid, bedoelde aannemer of de in paragraaf 1, tweede lid, bedoelde onderaannemer in de in artikel 35/15 bedoelde databank zijn opgenomen, zonder dat deze bewaring evenwel langer kan duren dan vijf jaar te rekenen vanaf de opneming ervan in dezelfde databank.".
```

### subcontracting-act-2024-05-15 p-e526e8d563d670738f83f3db (context by lk-7d87f71e-c260-4d16-9d37-aecc8cc9c4ba)

```text
Art. 155. In afdeling 1/2, ingevoegd bij artikel 149, wordt een artikel 35/6/11 ingevoegd, luidende:
"Art. 35/6/11. § 1. De opdrachtgever die beroep doet op een aannemer om werkzaamheden in de verhuissector te laten uitvoeren, deelt onverwijld, schriftelijk of op elektronische wijze, aan deze aannemer zijn eigen identificatiegegevens mee.
De aannemer die beroep doet op een rechtstreekse onderaannemer om werkzaamheden in de verhuissector te laten uitvoeren, en die zichzelf tot uitvoering verbonden had voor een opdrachtgever, deelt onverwijld, schriftelijk of op elektronische wijze, aan deze rechtstreekse onderaannemer zijn eigen identificatiegegevens en die van deze opdrachtgever mee.
De intermediaire aannemer, die zelf tussenkomt als rechtstreekse onderaannemer van de aannemer en die rechtstreeks beroep doet op een onderaannemer om de in het tweede lid bedoelde werkzaamheden uit te voeren, deelt onverwijld, schriftelijk of op elektronische wijze, aan deze rechtstreekse onderaannemer zijn eigen identificatiegegevens en die van de opdrachtgever en de aannemer mee.
Elke onderaannemer die na de in het derde lid bedoelde intermediaire aannemer tussenkomt in de keten van onderaanneming en die rechtstreeks beroep doet op een onderaannemer om de in het tweede lid bedoelde werkzaamheden uit te voeren, deelt onverwijld, schriftelijk of op elektronische wijze, aan deze rechtstreekse onderaannemer zijn eigen identificatiegegevens mee, evenals die van de opdrachtgever, de aannemer en, in voorkomend geval, van elke andere onderaannemer die voor hem tussenkomt in de keten van onderaanneming.
De aannemer, de intermediaire aannemer en de onderaannemer die, overeenkomstig de leden 1 tot 4, de in die leden bedoelde identificatiegegevens schriftelijk meedelen aan, in voorkomend geval, hun aannemer of aan hun rechtstreekse onderaannemer, laten die aannemer of die rechtstreekse onderaannemer een ontvangstbewijs ondertekenen waarin die mededeling wordt bevestigd.
De in het eerste tot vijfde lid bedoelde identificatiegegevens zijn de volgende:
- wanneer het gaat om een in de Kruispuntbank van ondernemingen geregistreerde entiteit, zijn ondernemingsnummer;
- wanneer het gaat om een buitenlandse onderneming die niet is geregistreerd in de Kruispuntbank van ondernemingen, het identificatienummer van het land van oorsprong of, bij gebrek daaraan, de naam van de onderneming, zijn rechtsvorm en zijn adres;
§ 2. Indien de aannemer, de intermediaire aannemer of de onderaannemers die zich contractueel hebben verbonden tot het uitvoeren van werkzaamheden in de verhuissector, voldoen aan hun verplichting tot aangifte van de werken bedoeld in artikel 30quinquies, § 8, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, vervangt dit de verplichtingen bedoeld in paragraaf 1.".
```

### subcontracting-act-2024-05-15 p-ab1e96fbc332781c662c3cca (context by lk-7d87f71e-c260-4d16-9d37-aecc8cc9c4ba)

```text
Art. 178. In het voornoemde hoofdstuk 5/3, wordt een artikel 184/1/5 ingevoegd, luidende:
"Art. 184/1/5. De organisatie van de onderaanneming buiten het kader van overheidsopdrachten
§ 1. Met een sanctie van niveau 4 wordt bestraft, de onderaannemer, zijn aangestelde of zijn lasthebber, die, in strijd met de wet van 15 mei 2024 houdende wijziging van het sociaal strafrecht en diverse arbeidsrechtelijke bepalingen, het geheel van de uitvoering van de overeenkomst die hij gesloten heeft met zijn eigen medecontractant, in onderaanneming heeft gegeven aan een andere onderaannemer, of alleen de coördinatie van de uitvoering van deze overeenkomst heeft behouden.
§ 2. Met een sanctie van niveau 4 wordt bestraft de onderaannemer van het derde niveau, elke onderaannemer in de onderaannemingsketen na de onderaannemer van het derde niveau, hun aangestelde of hun lasthebber, die, in strijd met de wet van 15 mei 2024 houdende wijziging van het sociaal strafrecht en diverse arbeidsrechtelijke bepalingen, in strijd met het verbod op onderaanneming op een bijkomend niveau, de werkzaamheden in de verhuissector, uitgevoerd in opdracht van de opdrachtgever, in onderaanneming hebben gegeven, buiten de door de Koning toegestane situaties.".
Afdeling 8. - Slotbepalingen
```

### subcontracting-act-2024-05-15 p-1915bca820ae2350d3c96c62 (cited by lk-7d87f71e-c260-4d16-9d37-aecc8cc9c4ba)

```text
Art. 179. De artikelen 149 tot 174 van dit hoofdstuk treden in werking op een door de Koning bepaalde datum, die echter niet later mag zijn dan 1 juli 2025.
De artikelen 175 tot 177 van dit hoofdstuk treden in werking één maand na de bekendmaking in het Belgisch Staatsblad.
De afdelingen 2, 3 en 4, en artikel 178 van dit hoofdstuk treden in werking op een door de Koning bepaalde datum, die echter niet later mag zijn dan 1 januari 2025.
HOOFDSTUK 12. - Verhuisactiviteiten
Afdeling 1. - Aanwezigheidsregistratie voor verhuisactiviteiten
Onderafdeling 1. - Definities
```

### subcontracting-act-2024-05-15 p-9a25c46745d5a60d99ad4dde (context by lk-7d87f71e-c260-4d16-9d37-aecc8cc9c4ba)

```text
Art. 180. Voor de toepassing van dit hoofdstuk, wordt verstaan onder:
1° "natuurlijke persoon": elke natuurlijke persoon bedoeld in artikel 181 van dit hoofdstuk;
2° "verhuisactiviteiten": de activiteiten bepaald in artikel 4/2, eerste, tweede en derde lid, van het koninklijk besluit van 22 januari 2010 tot oprichting van de paritaire subcomités voor het vervoer en de logistiek en tot vaststelling van hun benaming en bevoegdheid evenals de activiteiten die in het kader van voornoemde activiteiten worden uitgevoerd met hef- of hijsmiddelen of goederenbehandeling van allerlei aard en die onderworpen zijn aan een verklaring in toepassing van artikel 30quinquies, § 8, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
3° "arbeidsplaats": de plaats waar de verhuisactiviteiten aanvangen en de plaats waar de verhuisactiviteiten eindigen;
4° "registratiesysteem": elektronisch aanwezigheidsregistratiesysteem;
5° "aannemer":
- eenieder die zich ertoe verbindt om tegen een prijs voor een opdrachtgever verhuisactiviteiten uit te voeren of te laten uitvoeren;
- iedere onderaannemer ten overstaan van de na hem komende onderaannemers;
6° "onderaannemer": eenieder die zich ertoe verbindt, hetzij rechtstreeks, hetzij onrechtstreeks, in welke fase ook, tegen een prijs de aan de aannemer toevertrouwde verhuisactiviteit of een onderdeel ervan uit te voeren of te laten uitvoeren of daartoe tewerkgestelden ter beschikking te stellen;
7° "opdrachtgever": eenieder die opdracht geeft om tegen een prijs verhuisactiviteiten uit te voeren of laten uit te voeren.".
Onderafdeling 2. - Toepassingsgebied
```

### social-penal-code-act-2024-05-15-implementing-decrees-list p-4fb78a9c7236cf39b788a9b8 (cited by lk-7d87f71e-c260-4d16-9d37-aecc8cc9c4ba)

```text
NL
FR
DE
Andere informatie en diensten van de overheid: www.belgium.be
Menu
Belgisch Staatsblad
Bijlage van de
Rechtspersonen
Justel
databank
FAQ
Home
Justel databank
Numac : 2024202958
2 uitvoeringbesluiten
7 januari 2025. - Koninklijk besluit tot bepaling van de datum van inwerkingtreding van de afdelingen 2, 3 en 4, van hoofdstuk 11 en artikel 178 van de wet van 15 mei 2024 houdende wijziging van het sociaal strafrecht en diverse arbeidsrechtelijke bepalingen
Gepubliceerd op : 13 januari 2025
Bron : Werkgelegenheid, Arbeid en Sociaal Overleg - Sociale Zekerheid - Economie, KMO, Middenstand en Energie
13 januari 2025
2024206073
```

### social-penal-code-act-2024-05-15-implementing-decrees-list p-cd4095fd792ea9057a7199fe (cited by lk-7d87f71e-c260-4d16-9d37-aecc8cc9c4ba)

```text
27 november 2024. - Koninklijk besluit tot bepaling van de samenstelling en de werking van het wetenschappelijk Comité van de Sociale Inlichtingen- en Opsporingsdienst
Gepubliceerd op : 31 januari 2025
Bron : Werkgelegenheid, Arbeid en Sociaal Overleg
31 januari 2025
2024205691
Naar boven
Algemene informatie
Gebruiksvoorwaarden
Nuttige links
FOD Justitie
Openbaar Ministerie
Rechtbanken en Hoven
Hof van Cassatie
Copyright © 2024 Belgische Federale Overheidsdiensten
```

### wage-protection-act-1965 p-c302716a84d153a3d55b4b29 (context by lk-7d87f71e-c260-4d16-9d37-aecc8cc9c4ba)

```text
Art. 35/6/9. [1 § 1. De aannemer die zich contractueel ertoe verbonden heeft om werkzaamheden in de verhuissector uit te voeren, en waarvan, vóór het begin van de uitvoering van die werkzaamheden, de identificatiegegevens zijn opgenomen in de databank bedoeld in artikel 35/15, brengt zijn opdrachtgever hiervan schriftelijk of langs elektronische weg op de hoogte nog vóór het begin van de uitvoering van die werkzaamheden.
De aannemer die de in het eerste lid bedoelde informatie heeft meegedeeld aan zijn opdrachtgever, moet hem een ontvangstbevestiging laten ondertekenen waarin de mededeling van deze informatie wordt bevestigd.
§ 2. Bij ontstentenis van een reeds bestaande keten van onderaannemers moet de aannemer, die rechtstreeks een beroep doet op een onderaannemer voor het uitvoeren van werkzaamheden in de verhuissector die de aannemer zelf rechtstreeks had toegezegd te verrichten voor de opdrachtgever, vóór het begin van uitvoering van die werkzaamheden de databank bedoeld in artikel 35/15 raadplegen om na te gaan of de identificatiegegevens van deze onderaannemer al dan niet voorkomen in voornoemde databank.
Indien de aannemer bij de in het eerste lid bedoelde raadpleging vaststelt dat de identificatiegegevens van zijn rechtstreekse onderaannemer in de databank bedoeld in artikel 35/15 voorkomen, stelt hij de betrokken opdrachtgever onverwijld en vóór het begin van de uitvoering van de bovenbedoelde werkzaamheden schriftelijk of elektronisch in kennis van deze vaststelling en van het feit dat zijn hoofdelijke aansprakelijkheid kan ontstaan overeenkomstig artikel 35/6/8 en deelt hij hem de identificatiegegevens van de bedoelde rechtstreekse onderaannemer mee.
Wanneer er een keten van onderaannemers bestaat, moet elke aannemer en elke intermediaire aannemer die deel uitmaakt van deze keten en die rechtstreeks een beroep doet op een onderaannemer voor het uitvoeren van werkzaamheden in de verhuissector, vóór het begin van uitvoering van die werkzaamheden de databank bedoeld in artikel 35/15 raadplegen om na te gaan of de identificatiegegevens van zijn rechtstreekse onderaannemer al dan niet voorkomen in voornoemde databank.
Indien naargelang het geval de aannemer of de intermediaire aannemer bij de in het derde lid bedoelde raadpleging vaststelt dat de identificatiegegevens van de rechtstreekse onderaannemer in de databank bedoeld in artikel 35/15 voorkomen, stelt de aannemer of de intermediaire aannemer, elk wat hem betreft, de opdrachtgever, de aannemer en naargelang het geval elke intermediaire aannemer die voor hem tussenkomt in de onderaannemingsketen, vóór het begin van de uitvoering van de bovenbedoelde werkzaamheden schriftelijk of elektronisch in kennis van deze vaststelling en van het feit dat hun hoofdelijke aansprakelijkheid kan ontstaan overeenkomstig artikel 35/6/8 en deelt hij hen de identificatiegegevens van de bedoelde rechtstreekse onderaannemer mee.
De aannemer of de intermediaire aannemer die onderworpen zijn aan de informatieverplichting in de zin van artikel 30quinquies, § 8, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, raadpleegt de databank die is ingesteld overeenkomstig bovenvermeld artikel 30quinquies, teneinde de personen te kunnen identificeren aan wie de informatie, bedoeld in het tweede en het vierde lid, in voorkomend geval, moet worden toegezonden.
§ 3. De identificatiegegevens van de aannemer bedoeld in paragraaf 1 en van de rechtstreekse onderaannemer bedoeld in paragraaf 2 zijn de volgende:
- wanneer het gaat om een in de Kruispuntbank van ondernemingen geregistreerde entiteit, zijn onder nemingsnummer;
- wanneer het gaat om een buitenlandse onderneming die niet is geregistreerd in de Kruispuntbank van ondernemingen, het identificatienummer van het land van oorsprong of, bij gebrek daaraan, de naam van de onderneming, zijn rechtsvorm en zijn adres.
De aannemer en de intermediaire aannemer die de in paragraaf 2 bedoelde informatie schriftelijk hebben meegedeeld aan, naargelang het geval, de opdrachtgever, de aannemer of de intermediaire aannemer die rechtstreeks vóór hen komt, moeten hen een ontvangstbevestiging laten ondertekenen waarin zij bevestigen dat deze informatie schriftelijk is medegedeeld.]1
----------
(1)<Ingevoegd bij W 2024-05-15/19, art. 153, 036; Inwerkingtreding : 01-07-2025>
```

### wage-protection-act-1965 p-429d90def1eff0312735332b (cited by lk-7d87f71e-c260-4d16-9d37-aecc8cc9c4ba)

```text
Art. 35/6/10. [1 § 1. De aannemer van wie de identificatiegegevens zijn opgenomen in de databank bedoeld in artikel 35/15, maakt, voor elke aannemingsovereenkomst gesloten vanaf de datum waarop die identificatiegegevens in de databank zijn ingevoerd en krachtens dewelke de voormelde aannemer werkzaamheden in de verhuissector uitvoert, aan de sociaal inspecteurs van de Algemene Directie Toezicht op de sociale wetten van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg, onmiddellijk schriftelijk of elektronisch het volgende over:
- hetzij:
1° de datum van aanvang van die werkzaamheden, en
2° een lijst met de identificatiegegevens van de opdrachtgever ten behoeve van wie die werkzaamheden worden uitgevoerd;
- hetzij het identificatienummer van de aangifte gedaan in toepassing van artikel 30quinquies, § 8, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.
De onderaannemer van wie de identificatiegegevens zijn opgenomen in de databank bedoeld in artikel 35/15, maakt, voor elke aannemingskomst gesloten vanaf de datum waarop die identificatiegegevens in de databank zijn ingevoerd en krachtens dewelke de voormelde onderaannemer werkzaamheden in de verhuissector uitvoert, aan de sociaal inspecteurs van de Algemene Directie Toezicht op de sociale wetten van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg, onmiddellijk schriftelijk of elektronisch het volgende over:
- hetzij:
1° de datum van aanvang van die werkzaamheden, en
2° een lijst met de identificatiegegevens van de opdrachtgever en de aannemer die betrokken zijn bij de uitvoering van die werkzaamheden, evenals, in voorkomend geval, van elke andere intermediaire aannemer die vóór de genoemde onderaannemer in de onderaannemingsketen tussenkomt met het oog op de uitvoering van diezelfde werkzaamheden;
- hetzij het identificatienummer van de aangifte gedaan in toepassing van artikel 30quinquies, § 8, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.
§ 2. De identificatiegegevens van de contractanten die moeten worden opgenomen in de lijst bedoeld in paragraaf 1, eerste en tweede lid, zijn de volgende:
- wanneer het gaat om een in de Kruispuntbank van ondernemingen geregistreerde entiteit, zijn ondernemingsnummer;
- wanneer het gaat om een buitenlandse onderneming die niet is geregistreerd in de Kruispuntbank van ondernemingen, het identificatienummer van het land van oorsprong of, bij gebrek daaraan, de naam van de onderneming, zijn rechtsvorm en zijn adres.
§ 3. De Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg is verantwoordelijk voor de verwerking van de gegevens die overeenkomstig paragraaf 1 worden toegezonden aan de sociaal inspecteurs van zijn Algemene Directie Toezicht op de sociale wetten.
De toezending van de in paragraaf 1 bedoelde gegevens heeft tot doel de sociaal inspecteurs bedoeld in paragraaf 1 in staat te stellen de personen te identificeren die hoofdelijk aansprakelijk zijn bedoeld in artikel 35/6/8 aan wie zij de kennisgeving bedoeld in artikel 49/4 van het Sociaal Strafwetboek moeten richten.
De in het eerste lid bedoelde gegevens worden door de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg bewaard zolang de identificatiegegevens van, naar gelang het geval, de in paragraaf 1, eerste lid, bedoelde aannemer of de in paragraaf 1, tweede lid, bedoelde onderaannemer in de in artikel 35/15 bedoelde databank zijn opgenomen, zonder dat deze bewaring evenwel langer kan duren dan vijf jaar te rekenen vanaf de opneming ervan in dezelfde databank.]1
----------
(1)<Ingevoegd bij W 2024-05-15/19, art. 154, 036; Inwerkingtreding : 01-07-2025>
```

### wage-protection-act-1965 p-27e24f991207596e4456d2af (context by lk-7d87f71e-c260-4d16-9d37-aecc8cc9c4ba)

```text
Art. 35/6/11. [1 § 1. De opdrachtgever die beroep doet op een aannemer om werkzaamheden in de verhuissector te laten uitvoeren, deelt onverwijld, schriftelijk of op elektronische wijze, aan deze aannemer zijn eigen identificatiegegevens mee.
De aannemer die beroep doet op een rechtstreekse onderaannemer om werkzaamheden in de verhuissector te laten uitvoeren, en die zichzelf tot uitvoering verbonden had voor een opdrachtgever, deelt onverwijld, schriftelijk of op elektronische wijze, aan deze rechtstreekse onderaannemer zijn eigen identificatiegegevens en die van deze opdrachtgever mee.
De intermediaire aannemer, die zelf tussenkomt als rechtstreekse onderaannemer van de aannemer en die rechtstreeks beroep doet op een onderaannemer om de in het tweede lid bedoelde werkzaamheden uit te voeren, deelt onverwijld, schriftelijk of op elektronische wijze, aan deze rechtstreekse onderaannemer zijn eigen identificatiegegevens en die van de opdrachtgever en de aannemer mee.
Elke onderaannemer die na de in het derde lid bedoelde intermediaire aannemer tussenkomt in de keten van onderaanneming en die rechtstreeks beroep doet op een onderaannemer om de in het tweede lid bedoelde werkzaamheden uit te voeren, deelt onverwijld, schriftelijk of op elektronische wijze, aan deze rechtstreekse onderaannemer zijn eigen identificatiegegevens mee, evenals die van de opdrachtgever, de aannemer en, in voorkomend geval, van elke andere onderaannemer die voor hem tussenkomt in de keten van onderaanneming.
De aannemer, de intermediaire aannemer en de onderaannemer die, overeenkomstig de leden 1 tot 4, de in die leden bedoelde identificatiegegevens schriftelijk meedelen aan, in voorkomend geval, hun aannemer of aan hun rechtstreekse onderaannemer, laten die aannemer of die rechtstreekse onderaannemer een ontvangstbewijs ondertekenen waarin die mededeling wordt bevestigd.
De in het eerste tot vijfde lid bedoelde identificatiegegevens zijn de volgende:
- wanneer het gaat om een in de Kruispuntbank van ondernemingen geregistreerde entiteit, zijn ondernemingsnummer;
- wanneer het gaat om een buitenlandse onderneming die niet is geregistreerd in de Kruispuntbank van ondernemingen, het identificatienummer van het land van oorsprong of, bij gebrek daaraan, de naam van de onderneming, zijn rechtsvorm en zijn adres;
§ 2. Indien de aannemer, de intermediaire aannemer of de onderaannemers die zich contractueel hebben verbonden tot het uitvoeren van werkzaamheden in de verhuissector, voldoen aan hun verplichting tot aangifte van de werken bedoeld in artikel 30quinquies, § 8, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, vervangt dit de verplichtingen bedoeld in paragraaf 1.]1
----------
(1)<Ingevoegd bij W 2024-05-15/19, art. 155, 036; Inwerkingtreding : 01-07-2025>
```

### social-security-act-1969 p-36d2ffb1818387d6e6aa7cac (context by lk-7d87f71e-c260-4d16-9d37-aecc8cc9c4ba)

```text
De Rijksdienst voor Sociale Zekerheid kan gehele vrijstelling van de bijslag verlenen ingeval van overmacht of wanneer de opdrachtgever en de aannemer of de aannemer en de onderaannemer geen sociale schulden hebben op het ogenblik van de toepassing van de bijslag.
Het beroep tegen de beslissing van de Rijksdienst voor Sociale Zekerheid dient, op straffe van verval, te worden ingesteld binnen drie maanden na de kennisgeving van de beslissing.
§ 7. De vennoten van een tijdelijke maatschap, een stille maatschap of een maatschap zijn onderling hoofdelijk aansprakelijk voor de betaling van de sommen die in uitvoering van dit artikel door de tijdelijke maatschap, de stille maatschap of de maatschap verschuldigd zijn.
§ 8. Alvorens de activiteiten, bedoeld in § 1, 1°, aan te vatten, moet de aannemer, op wie de opdrachtgever beroep heeft gedaan, volgens de door de Koning bepaalde modaliteiten, door middel van een registratiesysteem dat beschikbaar is op de portaalsite van de sociale zekerheid, aan voormelde Rijksdienst alle juiste inlichtingen verstrekken die nodig zijn om de aard en de belangrijkheid van de werken te ramen en er de opdrachtgever en, in voorkomend geval, in welk stadium ook, de onderaannemers van te identificeren. Indien tijdens de uitvoering van de werken andere onderaannemers tussenkomen, moet deze aannemer voorafgaandelijk de voormelde Rijksdienst hiervan verwittigen. Deze gegevens worden opgenomen in een databank.
Daartoe moet iedere onderaannemer die op zijn beurt een beroep doet op een andere onderaannemer, voorafgaandelijk de aannemer daarvan schriftelijk in kennis stellen en hem alle juiste inlichtingen verstrekken, zoals bepaald door de Koning, die nodig zijn om de voormelde Rijksdienst in te lichten.
De aannemer stelt voornoemde Rijksdienst in kennis van de datum van begin en einde van de werken. De Koning bepaalt wat wordt verstaan onder datum van begin en einde van de werken.
Evenzo, wanneer de tussenkomst van een onderaannemer, die werd aangemeld bij voornoemde Rijksdienst, wordt geannuleerd, informeert de aannemer de Rijksdienst hiervan.
De Rijksdienst voor Sociale Zekerheid is de verwerkingsverantwoordelijke bedoeld in artikel 4, 7), van de Verordening 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG (algemene verordening gegevensbescherming) met betrekking tot de verwerking van de in lid 6 en 7 van dit artikel genoemde gegevens voor de in lid 8 van dit artikel genoemde doeleinden.
De gegevens met betrekking tot de opdrachtgever zijn
- wanneer het gaat om een in de Kruispuntbank van ondernemingen geregistreerde entiteit, zijn KBO-nummer;
- wanneer het gaat om een buitenlandse onderneming die is gevestigd in een lidstaat van de Europese Unie, het identificatienummer van het land van origine of, bij gebrek daaraan, de naam van de onderneming, zijn rechtsvorm en zijn adres;
- wanneer het gaat om een particulier, natuurlijk persoon, één van de identificatienummers bedoeld in artikel 8, § 1, van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid of, bij gebrek daaraan, naam, voornaam en adres;
De gegevens met betrekking tot de arbeidsplaats zijn:
- het adres van de plaats van waaruit de verhuisactiviteiten worden uitgevoerd of diens GPS-coördinaten;
- het adres van de plaats waarnaar wordt verhuisd of de opslagplaats, bij gebrek daarvan diens GPS-coördinaten;
De gegevens met betrekking tot de onderaannemer zijn:
- wanneer het gaat om een in de Kruispuntbank van ondernemingen geregistreerde entiteit, zijn KBO-nummer;
- wanneer het gaat om een buitenlandse onderneming die is gevestigd in een lidstaat van de Europese Unie, het identificatienummer van het land van origine of, bij gebrek daaraan, de naam van de onderneming, zijn rechtsvorm en zijn adres;
- wanneer het gaat om een particulier, natuurlijk persoon, één van de identificatienummers bedoeld in artikel 8, § 1, van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid of, bij gebrek daaraan, naam, voornaam en adres.
De registratie van gegevens bedoeld in deze paragraaf heeft tot doel de veiligheid van de natuurlijke personen te verbeteren, zwartwerk en sociale fraude te bestrijden en de correcte toepassing van de hoofdelijke aansprakelijkheid en de inhouding op facturen bedoeld in de paragrafen 2 tot 6 van dit artikel, evenals de aanwezigheidsregistratie.
```

### social-security-act-1969 p-68efc980ccdd8f47e947b07b (cited by lk-7d87f71e-c260-4d16-9d37-aecc8cc9c4ba)

```text
Voor de doeleinden bedoeld in het achtste lid, worden de in deze paragraaf bedoelde persoonsgegevens niet langer bewaard dan noodzakelijk, met een maximale bewaartermijn die één jaar na de verjaring van alle vorderingen die tot de bevoegdheid van de verwerkingsverantwoordelijken behoren en, in voorkomend geval, de integrale betaling van alle hiermee verbonden bedragen niet mag overschrijden.
Onverminderd de toepassing van artikel 14 van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid, mogen de sociale inspecteurs en de instellingen van sociale zekerheid, op voorwaarde van een voorafgaande beraadslaging vanwege de kamer sociale zekerheid en gezondheid van het informatieveiligheidscomité, bedoeld in artikel 41 van voormelde wet, de gegevens die opgenomen zijn in het registratiesysteem raadplegen, onderling uitwisselen en gebruiken in het kader van de uitoefening van de hun krachtens de wet toegewezen opdrachten.
De sociale inspecteurs mogen, op eigen initiatief of op verzoek, de in het vorige lid bedoelde gegevens meedelen aan buitenlandse inspectiediensten.
De Koning bepaalt, na advies van de Gegevensbeschermingsautoriteit en bij een besluit vastgesteld na overleg in de Ministerraad, de voorwaarden en de nadere regels waaronder de eigen gegevens in de gegevensbank kunnen geraadpleegd en rechtgezet worden door elke natuurlijke persoon;
De Koning kan, na het advies van de Gegevensbeschermingsautoriteit, bepalen op welke wijze en onder welke voorwaarden de Rijksdienst voor Sociale Zekerheid verplicht is om zijn informatieplicht overeenkomstig Hoofdstuk 2 van de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens na te leven zodat elke persoon wordt ingelicht wanneer gegevens die op hem betrekking hebben, worden opgeslagen of wanneer het voornemen bestaat deze gegevens aan derden door te geven. In de verstrekte mededeling moet de identiteit van de voor de verwerking van de gegevens verantwoordelijke instantie worden gepreciseerd, alsook het type verwerkte gegevens en de redenen voor zulke verrichtingen.
Deze meldingen worden ter beschikking gesteld van de inspectiediensten, bedoeld in artikel 16, 1°, van het Sociaal Strafwetboek, die erom vragen.
§ 9. De aannemer die zich niet schikt naar de verplichtingen van § 8, eerste lid, is aan voormelde Rijksdienst een som verschuldigd gelijk aan 5 procent van het totaalbedrag van de werken, exclusief de belasting over de toegevoegde waarde, die niet aan de Rijksdienst werden gemeld. De som die bij de aannemer gevorderd wordt, wordt verminderd met het bedrag dat daadwerkelijk werd betaald aan de Rijksdienst door de onderaannemer met toepassing van de bepaling van het tweede lid.
De onderaannemer die zich niet schikt naar de bepalingen van § 8, tweede lid, is aan de Rijksdienst een som verschuldigd gelijk aan 5 procent van het totaalbedrag van de werken, exclusief de belasting over de toegevoegde waarde, die hij heeft toevertrouwd aan zijn onderaannemer of aan zijn onderaannemers.
§ 10. Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in § 1 vermelde werken uitsluitend voor privédoeleinden laat uitvoeren.
§ 11. Dit artikel blijft van toepassing in geval van faillissement of elke andere samenloop van schuldeisers alsook bij cessie, beslag onder derden, inpandgeving, inbetalinggeving of de in artikel 1.798 van het Burgerlijk Wetboek bedoelde rechtstreekse vordering.]1
----------
(1)<W 2024-05-15/19, art. 201, 092; Inwerkingtreding : 01-01-2027>
Afdeling 3. - Toezicht.
```

### social-security-act-1969 p-839872c9a78640c0106eee38 (context by lk-7d87f71e-c260-4d16-9d37-aecc8cc9c4ba)

```text
Art. 31.[1 De inbreuken op de bepalingen van deze wet en van de uitvoeringsbesluiten ervan worden opgespoord, vastgesteld en bestraft overeenkomstig het Sociaal Strafwetboek.
De sociaal inspecteurs beschikken over de in de artikelen 23 tot 39 van het Sociaal Strafwetboek bedoelde bevoegdheden wanneer zij, ambtshalve of op verzoek, optreden in het kader van hun opdracht tot informatie, bemiddeling en toezicht inzake de naleving van de bepalingen van deze wet en de uitvoeringsbesluiten ervan.]1
----------
(1)<W 2010-06-06/06, art. 52, 041; Inwerkingtreding : 01-07-2011>
```

### social-security-act-1969 p-be8ae4754fdba27d0e122e9f (context by lk-7d87f71e-c260-4d16-9d37-aecc8cc9c4ba)

```text
Art. 30quater. <W 1990-12-29/30, art. 14, 006; Inwerkingtreding : onbepaald > § 1. Onverminderd de verplichtingen die door deze wet worden opgelegd aan elke werkgever, is de persoon die, met het oog op het ontsnappen aan de sociale zekerheidswetgeving voor werknemers, in de hoedanigheid van werkend vennoot van een coöperatieve vennootschap ten onrechte is toegetreden tot het sociaal statuut der zelfstandigen ingericht door het koninklijk besluit nr. 38 van 27 juli 1967, hoofdelijk aansprakelijk voor de betaling van het werknemersaandeel in de sociale-zekerheidsbijdragen, verhoogd met de bijdrageopslagen en de intresten die betrekking hebben op de door hem uitgeoefende activiteiten vanaf de toetreding tot het voormeld sociaal statuut voor zelfstandigen.
§ 2. De Koning kan bepaalde categorieën van personen uitsluiten uit het toepassingsgebied van § 1.
§ 3. De Koning bepaalt de datum van inwerkingtreding van deze bepaling.
```

### social-security-act-1969 p-a941928d88c9945597e0278a (cited by lk-7d87f71e-c260-4d16-9d37-aecc8cc9c4ba)

```text
Art. 30quinquies TOEKOMSTIG RECHT.
[1 § 1. Voor de toepassing van dit artikel wordt verstaan onder:
1° activiteiten: de activiteiten bepaald in artikel 4/2, eerste, tweede en derde lid, van het koninklijk besluit van 22 januari 2010 tot oprichting van de paritaire subcomités voor het vervoer en de logistiek en tot vaststelling van hun benaming en bevoegdheid evenals de activiteiten die in het kader van voornoemde activiteiten worden uitgevoerd met hef- of hijsmiddelen of goederenbehandeling van allerlei aard.
2° opdrachtgever: eenieder die de opdracht geeft om tegen een prijs werken uit te voeren of te laten uitvoeren;
3° aannemer:
- eenieder die er zich toe verbindt om tegen een prijs voor een opdrachtgever verhuisactiviteiten uit te voeren of te laten uitvoeren;
- iedere onderaannemer ten overstaan van de na hem komende onderaannemers;
4° onderaannemer: eenieder, met inbegrip van de particulier, die er zich toe verbindt, hetzij rechtstreeks, hetzij onrechtstreeks, in welk stadium ook, tegen een prijs het aan de aannemer toevertrouwde werk of een onderdeel ervan uit te voeren of te laten uitvoeren of daartoe werknemers ter beschikking te stellen.
§ 2. De opdrachtgever die voor de in § 1, 1°, vermelde activiteiten een beroep doet op een aannemer die sociale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de sociale schulden van zijn medecontractant.
De aannemer die voor de in § 1, 1°, vermelde activiteiten een beroep doet op een onderaannemer die sociale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de sociale schulden van zijn medecontractant.
De artikelen 5.160 tot en met 5.165 van het Burgerlijk Wetboek zijn toepasselijk op de in de vorige leden bedoelde hoofdelijke aansprakelijkheid.
De hoofdelijke aansprakelijkheid wordt beperkt tot de totale prijs van de activiteiten toevertrouwd aan de aannemer of onderaannemer exclusief belasting over de toegevoegde waarde.
De aannemer zonder personeel, die hoofdelijk aansprakelijk wordt gesteld bij toepassing van § § 2 en 3, wordt gelijkgesteld met een werkgever schuldenaar en is als dusdanig aangegeven in de databank die voor het publiek toegankelijk is, bedoeld in artikel 184 van deze wet, indien hij de geëiste bedragen niet vereffent binnen de dertig dagen na verzending van een aangetekende ingebrekestelling.
De aannemer die bij de Rijksdienst voor sociale zekerheid als werkgever zonder eigen sociale schulden is geïdentificeerd en die hoofdelijk aansprakelijk wordt gesteld bij toepassing van § 2, eerste en tweede lid, en § 3, is aangegeven als schuldenaar in de databank die voor het publiek toegankelijk is, bedoeld in artikel 12 van deze wet, indien hij de geëiste bedragen niet vereffent binnen de dertig dagen na verzending van een aangetekende ingebrekestelling.
Men verstaat onder eigen sociale schulden, de sommen die verschuldigd kunnen zijn aan de Rijksdienst voor sociale zekerheid. Wordt beschouwd een schuldenaar te zijn ten overstaan van de Rijksdienst voor sociale zekerheid, de werkgever die niet alle vereiste aangiften tot en met de aangiften betreffende het voorlaatste verlopen kwartaal heeft toegezonden aan de Rijksdienst voor sociale zekerheid. De Koning stelt hiervan een lijst op. Hij kan een bedrag bepalen in bijdragen, opslagen, vaste vergoedingen, verwijlintresten of gerechtskosten onder hetwelk de werkgever niet wordt beschouwd als schuldenaar. Eveneens verduidelijkt Hij welke de gegevens zijn die in het bezit moeten zijn van de Rijksdienst voor sociale zekerheid.
Als sociale schulden worden ook beschouwd de sommen die opgeëist worden in het kader van de hoofdelijke aansprakelijkheid in de situaties bedoeld in het vijfde en het zesde lid.
De in deze paragraaf vermelde hoofdelijke aansprakelijkheid geldt ook voor de sociale schulden van de vennoten van een tijdelijke maatschap, een stille maatschap of een maatschap die optreedt als aannemer of onderaannemer.
De in deze paragraaf vermelde hoofdelijke aansprakelijkheid is eveneens van toepassing op de sociale schulden van de aannemer of de onderaannemer die ontstaan in de loop van de uitvoering van de overeenkomst.
§ 3. Wanneer de betaling van de sommen die van een onderaannemer worden gevorderd bij toepassing van de hoofdelijke aansprakelijkheid bedoeld in § 2, eerste en tweede lid, niet of niet volledig werd verricht, zullen de opdrachtgever, de aannemer bedoeld in § 8, alsook iedere tussenkomende onderaannemer hiervoor hoofdelijk aansprakelijk zijn.
De hoofdelijke aansprakelijkheid wordt in de eerste plaats toegepast in hoofde van de aannemer die een beroep heeft gedaan op de onderaannemer die de sommen die van hem in toepassing van § 2, eerste en tweede lid, worden gevorderd, niet of niet volledig heeft betaald.
```

### social-security-act-1969 p-e04a28d4744696db1918b25f (context by lk-7d87f71e-c260-4d16-9d37-aecc8cc9c4ba)

```text
Vervolgens wordt een getrapte aansprakelijkheid toegepast ten opzichte van de in een voorafgaand stadium tussenkomende aannemers, wanneer de in het vorige lid vermelde aannemer nagelaten heeft de bij hem gevorderde sommen binnen dertig dagen na de verzending van een aangetekende ingebrekestelling te vereffenen.
§ 4. Voor de toepassing van paragraaf 2, zevende lid, wordt beschouwd geen schuldenaar te zijn ten overstaan van de Rijksdienst voor Sociale Zekerheid, de werkgever die:
- aan de genoemde Rijksdienst alle geëiste aangiften heeft toegezonden tot en met de aangiften betreffende het voorlaatste verlopen kwartaal;
- niet meer dan 2.500 euro verschuldigd is als bijdragen, vermeerderingen, vaste vergoedingen, verwijlinteresten of gerechtskosten.
§ 5. De opdrachtgever die voor de in § 1, 1°, vermelde activiteiten een deel of het geheel van de prijs betaalt aan een aannemer die op het ogenblik van de betaling sociale schulden heeft, is verplicht bij die betaling 35 procent van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan voormelde Rijksdienst, volgens de modaliteiten bepaald door de Koning.
De aannemer die, voor de in § 1, 1°, vermelde werken een deel of het geheel van de prijs betaalt aan een onderaannemer die op het ogenblik van de betaling sociale schulden heeft, is verplicht bij die betaling 35 procent van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan voormelde Rijksdienst, volgens de modaliteiten bepaald door de Koning.
De in deze paragraaf bedoelde inhoudingen en stortingen worden in voorkomend geval beperkt tot het bedrag van de schulden van de aannemer of onderaannemer op het ogenblik van de betaling.
Wanneer de in deze paragraaf bedoelde inhouding en storting correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs aan een aannemer of onderaannemer die op het ogenblik van de betaling sociale schulden heeft, wordt de in § 2 bedoelde hoofdelijke aansprakelijkheid niet toegepast.
Wanneer de in deze paragraaf bedoelde inhouding en storting niet correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs aan een aannemer of onderaannemer die op het ogenblik van de betaling sociale schulden heeft, worden bij de toepassing van de in § 2 bedoelde hoofdelijke aansprakelijkheid de eventueel gestorte bedragen in mindering gebracht van het bedrag waarvoor de opdrachtgever of de aannemer aansprakelijk wordt gesteld.
Wanneer de opdrachtgever of de aannemer, met behulp van de bij artikel 184 van deze wet bedoelde gegevensbank, vaststelt dat hij inhoudingen moet verrichten op de door zijn medecontractant voorgelegde facturen, en wanneer het bedrag van de factuur die hem is voorgelegd hoger is dan of gelijk aan 7.143 euro, nodigt hij zijn medecontractant uit om hem een attest over te leggen dat het bedrag van de schuld weergeeft als bijdrage, verhoging van bijdrage, burgerlijke sanctie, nalatigheidsinteresten en gerechtelijke kosten. Het bedoelde attest houdt rekening met de schuld op de dag waarop het is opgesteld. De Koning bepaalt de geldigheidstermijn van dit attest. Indien zijn medecontractant bevestigt dat de schulden hoger zijn dan de te verrichten inhoudingen of wanneer hij het bedoelde attest niet binnen de maand na de aanvraag overlegt, houdt de opdrachtgever of de aannemer 35 procent van het factuurbedrag in en stort het aan de voormelde Rijksdienst.
De Koning kan het bedrag van 7.143 euro, bedoeld in het voorgaande lid, aanpassen.
Wanneer de aannemer een niet in België gevestigde werkgever is, die geen sociale schulden in België heeft en waarvan alle werknemers in het bezit zijn van een geldig detacheringsbewijs, zijn de inhoudingen, bedoeld in deze paragraaf, niet van toepassing op de aan hem verschuldigde betaling.
De Koning bepaalt de inhoud en de voorwaarden en nadere regels inzake de toezending van de inlichtingen die de personen, bedoeld in deze paragraaf, moeten verstrekken aan de voornoemde Rijksdienst.
De Koning bepaalt de nadere regelen volgens welke de voormelde Rijksdienst de in toepassing van het eerste en tweede lid gestorte bedragen verdeelt, ter betaling aan de Rijksdienst van de bijdragen, de bijdrageopslagen, de burgerlijke sanctie, de verwijlintresten en de gerechtskosten die in welk stadium ook door de medecontractant verschuldigd zijn.
De Koning bepaalt binnen welke termijn dit bedrag kan worden aangerekend, alsook de nadere regels van de terugbetaling of de aanwending van het eventueel saldo.
De Koning bepaalt binnen welke termijn de medecontractant het gestorte bedrag recupereert in de mate dat de stortingen het bedrag van de schulden overschrijden.
§ 6. De opdrachtgever en de aannemer die de in § 5, eerste of tweede lid, bedoelde storting niet verricht hebben, zijn, benevens de betaling van het te storten bedrag, aan de voormelde Rijksdienst bovendien een bijslag verschuldigd gelijk aan het te betalen bedrag.
In geval van toepassing van de hoofdelijke aansprakelijkheid bedoeld in paragraaf 2, mogen de gevorderde bedragen in het kader van deze hoofdelijke aansprakelijkheid en de bijslagen niet hoger zijn dan het bedrag van de schuld van de medecontractant voor dewelke de hoofdelijke aansprakelijkheid werd ingeroepen.
De opdrachtgever of de aannemer, bedoeld in het eerste lid, kan zijn verweermiddelen indienen binnen dertig dagen na de kennisgeving van de beslissing.
De Rijksdienst voor Sociale Zekerheid kan in functie van de elementen van het dossier een vermindering tot 20 procent van het oorspronkelijke bedrag van de bijslag verlenen.
```

### subcontracting-act-2024-05-15 p-2c5f937d295b9ef02b8dfd34 (context by lk-7d87f71e-c260-4d16-9d37-aecc8cc9c4ba)

```text
Art. 203. In artikel 30bis van voornoemde wet van 27 juni 1969 wordt een paragraaf 7/1 ingevoegd, luidende:
" § 7/1. De verwerking van gegevens, bedoeld in § 7, waarvoor de Rijksdienst voor sociale zekerheid de verantwoordelijke is, heeft als voorwerp de identificatiegegevens van de opdrachtgevers, aannemers en onderaannemers, de aard van de uitgevoerde werken evenals de gegevens van de plaats waar deze werken worden uitgevoerd.
De gegevens moeten worden verzameld en verwerkt voor de verschillende doeleinden die in dit artikel worden beschreven.
Zij worden gedurende ten hoogste drie jaar bewaard, hetzij na voltooiing van de werkzaamheden, hetzij na beëindiging van de gerechtelijke procedure die is ingeleid wegens niet-nakoming van de diverse verplichtingen van dit artikel, hetzij na invordering van de verschuldigde bedragen uit hoofde van paragraaf 8.".
```

### subcontracting-act-2024-05-15 p-2d116f1cb6561a70e0193a9f (cited by lk-7d87f71e-c260-4d16-9d37-aecc8cc9c4ba)

```text
Art. 204. Hoofdstuk 12 treedt in werking op een datum bepaald door de koning door middel van een besluit overlegd in ministerraad en ten laatste op 1 januari 2027.
HOOFDSTUK 13. - Wijziging van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders
```

### subcontracting-act-2024-05-15 p-10b21b47cc5244507bb995d3 (context by lk-7d87f71e-c260-4d16-9d37-aecc8cc9c4ba)

```text
Art. 205. In artikel 30bis, § 7, vijfde lid, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, vervangen bij de wet van 27 april 2007 en gewijzigd bij de wetten van 23 december 2009, 8 december 2013 en 20 juli 2015, worden de volgende wijzigingen aangebracht:
1° in de bepaling onder b) worden de woorden ", met uitzondering van de Staat, de federale instellingen van openbaar nut, de Gewesten, de Gemeenschappen, de provincies, de gemeenten, de openbare instellingen van sociale zekerheid en andere publiekrechtelijke rechtspersonen die geen enkele economische activiteit uitoefenen," ingevoegd tussen de woorden "iedere aannemer" en de woorden "die de in § 1, 1°, a), bedoelde werken voor eigen rekening uitvoert";
2° de bepaling onder b) wordt aangevuld met de woorden ", met uitzondering van de activiteiten van reiniging en/of onderhoud in de zin van artikel 1, § 1, zesde lid, van het koninklijk besluit van 9 februari 1971 tot oprichting van sommige paritaire comités en tot vaststelling van hun benaming en bevoegdheid die ook werk in onroerende staat zijn in de zin van artikel 19, § 2, 2°, derde lid, van het Wetboek van de belasting over de toegevoegde waarde.".
```

### pc124-rest-days-royal-decree-2025-12-19 p-8faa034acf42d86a62788408 (context by lk-84e79a18-becc-44f6-898b-3fd67e750169)

```text
NL
FR
DE
Andere informatie en diensten van de overheid: www.belgium.be
Menu
Belgisch Staatsblad
Bijlage van de
Rechtspersonen
Justel
databank
FAQ
Home
Justel databank
Dossiernummer : 2025121937
Naar boven
Naar boven
```

### pc124-rest-days-royal-decree-2025-12-19 p-41c72e425c35f42875cc8335 (cited by lk-84e79a18-becc-44f6-898b-3fd67e750169)

```text
Titel
2025203499
19 DECEMBER 2025. - Koninklijk besluit tot wijziging van het koninklijk besluit van 18 mei 2022 tot vaststelling van de rustdagen als vermindering van de arbeidsduur, toegekend aan de werklieden tewerkgesteld door de werkgevers die onder het Paritair Comité voor het bouwbedrijf ressorteren
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 31 december 2025
Nummer: 2025203499
bladzijde: 99243
Dossiernummer: 2025-12-19/37
Inwerkingtreding : 10 januari 2026
Deze tekst wijzigt de volgende tekst:
2022202768
```

### pc124-rest-days-royal-decree-2025-12-19 p-4445f23544d2cb2c5bb50673 (context by lk-84e79a18-becc-44f6-898b-3fd67e750169)

```text
Inhoudstafel
```

### pc124-rest-days-royal-decree-2025-12-19 p-c52c8a328f854f99ec96e303 (context by lk-84e79a18-becc-44f6-898b-3fd67e750169)

```text
Tekst
```

### pc124-rest-days-royal-decree-2025-12-19 p-3d7cc53f22a05f2740c3ed79 (cited by lk-84e79a18-becc-44f6-898b-3fd67e750169)

```text
Artikel 1. Artikel 5 van het koninklijk besluit van 18 mei 2022 tot vaststelling van de rustdagen als vermindering van de arbeidsduur, toegekend aan de werklieden tewerkgesteld door de werkgevers die onder het Paritair Comité voor het bouwbedrijf ressorteren, wordt vervangen als volgt:
"Art. 5. De werklieden, bedoeld in artikel 1, hebben in 2026 recht op zes rustdagen, als volgt vastgesteld:
- vrijdag 2 januari;
- vrijdag 15 mei;
- maandag 21 december;
- dinsdag 22 december;
- woensdag 23 december;
- donderdag 24 december.".
```

### pc124-rest-days-royal-decree-2025-12-19 p-434c3cbca9e2e4d28ee78350 (context by lk-84e79a18-becc-44f6-898b-3fd67e750169)

```text
Art. 2. De minister bevoegd voor Werk en de minister bevoegd voor Sociale Zaken zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
```

### pc124-rest-days-royal-decree-2025-12-19 p-71864037bbc0eadad8ae945c (context by lk-84e79a18-becc-44f6-898b-3fd67e750169)

```text
Handtekening
Gegeven te Brussel, 19 december 2025.
FILIP
Van Koningswege :
De Minister van Werk,
D. CLARINVAL
De Minister van Sociale Zaken,
F. VANDENBROUCKE
```

### pc124-rest-days-royal-decree-2025-12-19 p-aeba983b1a1251111f33ccb1 (cited by lk-84e79a18-becc-44f6-898b-3fd67e750169)

```text
Aanhef
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren, artikel 2, zesde lid, ingevoegd bij de wet van 12 augustus 2000;
Gelet op het koninklijk besluit van 18 mei 2022 tot vaststelling van de rustdagen als vermindering van de arbeidsduur, toegekend aan de werklieden tewerkgesteld door de werkgevers die onder het Paritair Comité voor het bouwbedrijf ressorteren;
Gelet op het advies van het Paritair Comité voor het bouwbedrijf, gegeven op 28 oktober 2025;
Gelet op advies nr. 78.431/16 van de Raad van State, gegeven op 24 november 2025, met toepassing van artikel 84, § 1, eerste lid, 2°, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973;
Op de voordracht van de Minister van Werk en de Minister van Sociale Zaken,
Hebben Wij besloten en besluiten Wij :
```

### pc124-rest-days-royal-decree-2025-12-19 p-b77c62d8c5af58b4949e4b7b (context by lk-84e79a18-becc-44f6-898b-3fd67e750169)

```text
Links
https://www.ejustice.just.fgov.be/eli/besluit/2025/12/19/2025203499/justel Link kopiëren
Beeld van de officiële publicatie
PDF geconsolideerde versie
```

### pc124-rest-days-royal-decree-2022-05-18 p-720fc553b142a43acb602594 (context by lk-84e79a18-becc-44f6-898b-3fd67e750169)

```text
Art. 6. De minister bevoegd voor Werk en de minister bevoegd voor Sociale Zaken zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
```

### pc124-rest-days-royal-decree-2022-05-18-gazette p-6a799a0cff7b7e811fd45088 (cited by lk-84e79a18-becc-44f6-898b-3fd67e750169)

```text
NL
FR
DE
Andere informatie en diensten van de overheid: www.belgium.be
Menu
Belgisch Staatsblad
Bijlage van de
Rechtspersonen
Justel
databank
FAQ
Home
Belgisch Staatsblad
Inhoudstafel van 13 juni 2022
Numac : 2022202768
2022202768
```

### pc124-rest-days-royal-decree-2022-05-18-gazette p-b28de64fe9fb24b0f15740e3 (cited by lk-84e79a18-becc-44f6-898b-3fd67e750169)

```text
Federale Overheidsdienst Sociale Zekerheid en Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
18 MEI 2022. - Koninklijk besluit tot vaststelling van de rustdagen als vermindering van de arbeidsduur, toegekend aan de werklieden tewerkgesteld door de werkgevers die onder het Paritair Comité voor het bouwbedrijf ressorteren (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren, artikel 2, zesde lid, ingevoegd bij de wet van 12 augustus 2000;
Gelet op het advies van het Paritair Comité voor het bouwbedrijf, gegeven op 10 februari 2022;
Gelet op de adviesaanvraag binnen dertig dagen, die op 31 maart 2022 bij de Raad van State is ingediend, met toepassing van artikel 84, § 1, eerste lid, 2°, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973;
Overwegende dat het advies niet is meegedeeld binnen die termijn;
Gelet op artikel 84, § 4, tweede lid, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973;
Op de voordracht van de Minister van Werk en de Minister van Sociale Zaken,
Hebben Wij besloten en besluiten Wij :
```

### pc124-rest-days-royal-decree-2022-05-18-gazette p-33f939b22492849e6ce8a6ea (cited by lk-84e79a18-becc-44f6-898b-3fd67e750169)

```text
Artikel 1. Dit besluit is van toepassing op de werkgevers die onder het Paritair Comité voor het bouwbedrijf ressorteren en op de werklieden die ze tewerkstellen.
```

### pc124-rest-days-royal-decree-2022-05-18-gazette p-f3594ab1c4b4292c6904e68d (context by lk-84e79a18-becc-44f6-898b-3fd67e750169)

```text
Art. 4. De werklieden, bedoeld in artikel 1, hebben in 2025 recht op zes rustdagen, als volgt vastgesteld :
- 2 januari;
- 3 januari;
- 18 april;
- 2 mei;
- 30 mei;
- 22 december.
```

### pc124-rest-days-royal-decree-2022-05-18-gazette p-bff3ef8bc73ba278dec80c54 (cited by lk-84e79a18-becc-44f6-898b-3fd67e750169)

```text
Art. 5. De werklieden, bedoeld in artikel 1, hebben in 2026 recht op zes rustdagen, als volgt vastgesteld :
- 2 januari;
- 7 april;
- 8 april;
- 15 mei;
- 21 december;
- 22 december.
```

### pc124-rest-days-royal-decree-2022-05-18-gazette p-b00824fef66d410d8cb3561a (context by lk-84e79a18-becc-44f6-898b-3fd67e750169)

```text
Art. 6. De minister bevoegd voor Werk en de minister bevoegd voor Sociale Zaken zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
Gegeven te Brussel, 18 mei 2022.
FILIP
Van Koningswege :
De Minister van Werk,
P.-Y. DERMAGNE
De Minister van Sociale Zaken,
F. VANDENBROUCKE
_______
Nota
(1) Verwijzingen naar het Belgisch Staatsblad :
Koninklijk besluit nr. 213 van 26 september 1983,
Belgisch Staatsblad van 7 oktober 1983.
Wet van 12 augustus 2000,
Belgisch Staatsblad van 31 augustus 2000.
```

### pc124-rest-days-royal-decree-2022-05-18-gazette p-d1241ae30d7caee5f46bf4e4 (context by lk-84e79a18-becc-44f6-898b-3fd67e750169)

```text
Art. 2. De werklieden, bedoeld in artikel 1, hebben in 2023 recht op zes rustdagen, als volgt vastgesteld :
- 3 januari;
- 4 januari;
- 5 januari;
- 6 januari;
- 19 mei;
- 14 augustus.
```

### posting-act-2002 p-faad2a4439087f48d5961ee3 (cited by lk-8a1af178-38d3-4e88-8331-46b6aee0e99b)

```text
Art. 9. In het koninklijk besluit nr. 5 van 23 oktober 1978 betreffende het bijhouden van sociale documenten wordt een Hoofdstuk IIbis ingevoegd, luidend als volgt :
" Hoofdstuk IIbis. Bijzondere reglementering voor werkgevers die in België werknemers ter beschikking stellen.
```

### posting-act-2002 p-8d6a1eef80518c0bf0828fad (cited by lk-8a1af178-38d3-4e88-8331-46b6aee0e99b)

```text
Art. 6ter. § 1. Voor de toepassing van dit hoofdstuk wordt onder werkgevers verstaan de werkgevers, in de zin van artikel 1 van dit besluit, die op het Belgisch grondgebied werknemers in de zin van artikel 1 tewerkstellen die hetzij gewoonlijk werken op het grondgebied van één of meer andere landen dan België, hetzij zijn aangeworven in een ander land dan België.
§ 2. De werkgevers worden, gedurende een door de Koning bepaalde periode, vrijgesteld van het opstellen en bijhouden van de sociale documenten bepaald bij of krachtens hoofdstuk II van dit besluit voor zover :
1° zij, voorafgaand aan de tewerkstelling van de in § 1 bedoelde werknemers, een verklaring van terbeschikkingstelling, opgesteld overeenkomstig artikel 6quater, overzenden aan de door de Koning aangewezen ambtenaren, volgens de nadere regelen die Hij bepaalt,
2° en zij, gedurende de in § 1 bedoelde tewerkstellingsperiode, een afschrift van de documenten welke door de wetgeving van het land waar de werkgever gevestigd is voorzien zijn en welke vergelijkbaar zijn met de individuele rekening bedoeld in artikel 4, § 1, van dit besluit of met de afrekening bedoeld bij artikel 15 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers, ter beschikking houden van diezelfde ambtenaren.
```

### posting-act-2002 p-bdf01779297ee4fee379a7b0 (cited by lk-8a1af178-38d3-4e88-8331-46b6aee0e99b)

```text
Art. 6quater. De Koning bepaalt de gegevens die in de verklaring van terbeschikkingstelling bedoeld in artikel 6ter, § 2, 1°, moeten worden opgenomen.
```

### posting-act-2002 p-a5cf809c95100a3fc716c265 (cited by lk-8a1af178-38d3-4e88-8331-46b6aee0e99b)

```text
Art. 6quinquies. § 1. De Koning bepaalt de plaats waar de afschriften van de in artikel 6ter, § 2, 2°, bedoelde vergelijkbare documenten bewaard moeten worden gedurende de tewerkstellingsperiode bedoeld in artikel 6ter, § 1, alsook de overige nadere regelen inzake het bijhouden van deze documenten. Na afloop van de tewerkstellingsperiode bedoeld in artikel 6ter, § 1, zijn de werkgevers ertoe gehouden de afschriften van de in artikel 6ter, § 2, 2°, bedoelde vergelijkbare documenten over te zenden aan de door de Koning aangewezen ambtenaren volgens de door Hem bepaalde nadere regelen.
§ 2. Wanneer de werkgevers de in artikel 6ter, § 2, 2°, bedoelde vergelijkbare documenten niet bijhouden overeenkomstig dat artikel en overeenkomstig § 1 van dit artikel, zijn zij ertoe gehouden de individuele rekening bedoeld in artikel 4, § 1, van dit besluit en de afrekening bedoeld in artikel 15 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers op te stellen en bij te houden.
```

### posting-act-2002 p-5e34689b339a90022a23727e (context by lk-8a1af178-38d3-4e88-8331-46b6aee0e99b)

```text
Art. 6sexies. Na afloop van de door de Koning krachtens artikel 6ter, § 2, bepaalde periode zijn de werkgevers verplicht de bij of krachtens hoofdstuk II bepaalde sociale documenten op te stellen en bij te houden. ".
HOOFDSTUK III/1. [1 - Toezicht.]1
----------
(1)<Ingevoegd bij W 2020-06-12/05, art. 9, 005; Inwerkingtreding : 30-07-2020>
```

### programme-act-2006-12-27 p-e7119f362778e61cd9ccc021 (context by lk-8a1af178-38d3-4e88-8331-46b6aee0e99b)

```text
Art. 142. Artikel 8 van de wet van 5 maart 2002 tot omzetting van de richtlijn 96/71/EG van het Europees Parlement en de Raad van 16 december 1996 betreffende de terbeschikkingstelling van werknemers met het oog op het verrichten van diensten, en tot invoering van een vereenvoudigd stelsel betreffende het bijhouden van sociale documenten door ondernemingen die in Belgi� werknemers ter beschikking stellen, wordt vervangen als volgt :
" Art. 8. - De werkgever die de voorafgaande melding, bedoeld bij het artikel 139 van de programmawet (I) van 27 december 2006, heeft verricht, en de werkgever die ervan vrijgesteld is krachtens artikel 138, tweede lid, van dezelfde wet, zijn niet gehouden gedurende een door de Koning vastgestelde periode tot het opstellen van het arbeidsreglement bedoeld bij artikel 4 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen.
Onder dezelfde voorwaarden zijn zij er niet toe gehouden de bepalingen opgenomen onder Titel II, Hoofdstuk IV, afdeling 2, van de programmawet van 22 december 1989 na te leven. ".
Onderonderafdeling 2. - Wijziging van het koninklijk besluit nr. 5 van 23 oktober 1978 betreffende het bijhouden van sociale documenten
```

### programme-act-2006-12-27 p-326bd90601b4014878457d0e (cited by lk-8a1af178-38d3-4e88-8331-46b6aee0e99b)

```text
Art. 143. Artikel 6ter van het koninklijk besluit nr. 5 van 23 oktober 1978 betreffende het bijhouden van sociale documenten, wordt vervangen als volgt :
" Art. 6ter. - Voor de toepassing van dit hoofdstuk wordt onder werkgevers verstaan de werkgevers, in de zin van artikel 1 van dit besluit, die op het Belgisch grondgebied ��n of meer werknemers in de zin van artikel 1 tewerkstellen die hetzij gewoonlijk werken op het grondgebied van ��n of meer andere landen dan Belgi�, hetzij zijn aangeworven in een ander land dan Belgi�. ".
```

### programme-act-2006-12-27 p-af0d27a99bab6fff83f98e71 (context by lk-8a1af178-38d3-4e88-8331-46b6aee0e99b)

```text
Art. 144. Artikel 6quater van hetzelfde besluit wordt vervangen als volgt :
" Art. 6quater. - De werkgevers die de voorafgaande aangifte, bedoeld bij het artikel 139 van de programmawet (I) van 27 december 2006 hebben verricht, en de werkgevers die ervan vrijgesteld zijn krachtens artikel 138, tweede lid, van dezelfde wet, zijn gedurende een door de Koning vastgestelde periode vrijgesteld van het opstellen en het bijhouden van de sociale documenten bepaald bij of krachtens hoofdstuk II van dit besluit, met uitzondering van de individuele rekening bedoeld bij artikel 4, � 1, 2, van dit besluit. ".
```

### posting-act-2002 p-9e3b073ec08ad7f0d20a9b80 (context by lk-8a1af178-38d3-4e88-8331-46b6aee0e99b)

```text
Art. 8quater. <Ingevoegd bij W 2007-06-03/81, art. 4; Inwerkingtreding : 02-08-2007> De Koning bepaalt de nadere regels voor de betaling van de sommen waartoe de rechtsvordering vermeld in artikel 8bis aanleiding kan geven indien de werknemers zich niet meer op het Belgische grondgebied bevinden.
HOOFDSTUK III. - Bijzondere bepalingen.
```

### programme-act-2006-12-27 p-ebf4260176f58a6228b75671 (context by lk-8a1af178-38d3-4e88-8331-46b6aee0e99b)

```text
Art. 166. Artikel 3, eerste lid, van de wet van 8 augustus 1983 tot regeling van een Rijksregister van de natuurlijke personen, gewijzigd bij de wetten van 24 mei 1994 en 25 maart 2003, wordt aangevuld als volgt :
" 14� de verblijfstoestand voor de vreemdelingen bedoeld in artikel 2. "
```

### programme-act-2006-12-27 p-2451785af2eaf4b45001c283 (cited by lk-8a1af178-38d3-4e88-8331-46b6aee0e99b)

```text
Art. 167. Dit hoofdstuk treedt in werking op 1 april 2007.
HOOFDSTUK IX. - Gezinbijslag.
Afdeling 1. - Bevestiging van koninklijke besluiten.
```

### programme-act-2006-12-27 p-577b34ffebd96c6c280f17ec (context by lk-8a1af178-38d3-4e88-8331-46b6aee0e99b)

```text
Art. 168. Het koninklijk besluit van 20 juli 2006 tot verhoging van de leeftijdstoeslagen bedoeld in de artikelen 44 en 44bis van de samengeordende wetten betreffende de kinderbijslag voor loonarbeiders en het koninklijk besluit van 20 juli 2006 tot verhoging van de leeftijdsbijslagen bedoeld in de artikelen 44 en 44bis van de samengeordende wetten betreffende de kinderbijslag voor loonarbeiders, en tot wijziging van het koninklijk besluit van 25 oktober 1971 tot uitvoering van de wet van 20 juli 1971 tot instelling van gewaarborgde gezinsbijslag, worden bevestigd bij deze wet.
```

### posting-act-2002 p-25f1f6a2bc7f88865186757d (context by lk-8a1af178-38d3-4e88-8331-46b6aee0e99b)

```text
NL
FR
DE
Andere informatie en diensten van de overheid: www.belgium.be
Menu
Belgisch Staatsblad
Bijlage van de
Rechtspersonen
Justel
databank
FAQ
Home
Justel databank
Dossiernummer : 2002030530
Naar boven
Naar boven
```

### posting-act-2002 p-30d62c2128f5b25f3392475e (cited by lk-8a1af178-38d3-4e88-8331-46b6aee0e99b)

```text
Titel
2002012455
5 MAART 2002. - [Wet betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan.] <W 2016-12-11/03, art. 5, 004; Inwerkingtreding : 30-12-2016> (NOTA : Raadpleging van vroegere versies vanaf 13-03-2002 en tekstbijwerking tot 11-07-2022)
Bron: Tewerkstelling en Arbeid
Publicatie: 13 maart 2002
Nummer: 2002012455
bladzijde: 10638
Dossiernummer: 2002-03-05/30
Inwerkingtreding : 1 april 2002
Deze tekst wijzigt de volgende tekst:
1978102310
5 gearchiveerde versies
6 uitvoeringbesluiten
```

### posting-act-2002 p-5affa789e2aadbb1b02f382e (context by lk-8a1af178-38d3-4e88-8331-46b6aee0e99b)

```text
Inhoudstafel
HOOFDSTUK I. - Toepassingsgebied.
```

### flemish-soil-decree-2006 p-e95a4a25319ada1890b16299 (context by lk-95361508-c4d5-4fef-b39f-4655f36c9f81)

```text
§ 1. Als op een grond een schadegeval gebeurt, meldt de exploitant, gebruiker of eigenaar van de grond dit onverwijld aan de bevoegde overheid. In deze melding geeft de exploitant, gebruiker of eigenaar aan welke maatregelen hij eventueel reeds genomen heeft ter uitvoering van zijn zorgvuldigheidsplicht.
```

### flemish-soil-decree-2006 p-e0a77223d209270043cc2432 (cited by lk-95361508-c4d5-4fef-b39f-4655f36c9f81)

```text
§ 2. De bevoegde overheid kan een schadegeval vaststellen, een uitspraak doen over de aanpak van een schadegeval en maatregelen tot behandeling van bodemverontreiniging bij schadegevallen opleggen. De bevoegde overheid deelt haar beslissing binnen dertig dagen na ontvangst van de melding mee aan de personen, vermeld in artikel 80, voor zover deze door haar gekend zijn.
Als een schadegeval overeenkomstig het eerste lid wordt vastgesteld, zijn de bepalingen van artikel 9, § 2 en § 4, niet van toepassing.
De maatregelen tot behandeling van de bodemverontreiniging worden uiterlijk binnen honderdtachtig dagen na de kennisgeving van de beslissing, vermeld in het eerste lid, uitgevoerd.
```

### flemish-soil-decree-2006 p-9b6421d5d19ae8d5e916cc4c (context by lk-95361508-c4d5-4fef-b39f-4655f36c9f81)

```text
§ 1. Als de OVAM op basis van de resultaten opgenomen in het evaluatierapport van oordeel is dat er na de uitvoering van de maatregelen, vermeld in artikel 76, § 2, nog altijd bodemverontreiniging aanwezig is en dat er duidelijke aanwijzingen zijn dat de bodemverontreiniging de bodemsaneringsnormen overschrijdt of dreigt te overschrijden, kan de OVAM de persoon, vermeld in artikel 11, aanmanen om een beschrijvend bodemonderzoek uit te voeren.
```

### flemish-soil-decree-2006 p-5a7970108f56a8bf428849ad (context by lk-95361508-c4d5-4fef-b39f-4655f36c9f81)

```text
Als de maatregelen, vermeld in artikel 76, § 2, handelingen, inrichtingen of activiteiten omvatten die meldings- of vergunningsplichtig zijn krachtens titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid of krachtens titel IV, hoofdstuk II, van de Vlaamse Codex Ruimtelijke Ordening, geldt de beslissing van de bevoegde overheid, vermeld in artikel 76, § 2, als meldingsakte of omgevingsvergunning.
```

### flemish-soil-decree-2006 p-fc73c9266de8d92c73dd1553 (cited by lk-95361508-c4d5-4fef-b39f-4655f36c9f81)

```text
De verplichting om onder leiding van een bodemsaneringsdeskundige de maatregelen tot behandeling van bodemverontreiniging bij schadegevallen onverwijld uit te voeren, rust op de volgende persoon :
1° de exploitant, vermeld in titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, als op de grond waar de bodemverontreiniging tot stand is gekomen een inrichting of activiteit gevestigd is die vergunnings- of meldingsplichtig is krachtens titel V;
2° bij gebrek aan een exploitant : de gebruiker van de grond waar de bodemverontreiniging tot stand kwam;
3° bij gebrek aan een exploitant en gebruiker : de eigenaar van de grond waar de bodemverontreiniging tot stand kwam.
```

### flemish-soil-decree-2006 p-9c870695c216e9a8f05b3be6 (context by lk-95361508-c4d5-4fef-b39f-4655f36c9f81)

```text
§ 1. De OVAM beheert een grondeninformatieregister waarin ze gegevens over gronden opneemt die haar in het kader van dit decreet of het decreet van 25 april 2014 betreffende complexe projecten worden bezorgd.
```

### flemish-soil-decree-2006 p-fee08f0fb91634344777a0e5 (context by lk-95361508-c4d5-4fef-b39f-4655f36c9f81)

```text
§ 6. Alle belanghebbenden kunnen tegen de beslissingen van de OVAM, vermeld in § 4 en § 5, beroep indienen bij de Vlaamse Regering overeenkomstig de bepalingen van artikelen 153 tot en met 155.
```

### flemish-soil-decree-2006 p-9be3b495b3658523159c337e (cited by lk-95361508-c4d5-4fef-b39f-4655f36c9f81)

```text
§ 1. Behoudens andersluidende bepaling gaan de termijnen, vermeld in dit decreet, in :
1° in geval van kennisgeving bij een ter post aangetekende brief met ontvangstbewijs, op de eerste dag die volgt op de dag waarop de brief aangeboden werd op de woonplaats, dan wel op de maatschappelijke of administratieve zetel van de geadresseerde;
2° in geval van kennisgeving bij aangetekende brief of bij gewone brief, op de derde werkdag die volgt op de dag waarop de brief aan de postdiensten overhandigd werd, tenzij de geadresseerde het tegendeel bewijst;
3° in geval van afgifte tegen ontvangstbewijs, op de dag na de datum van het ontvangstbewijs.
De termijnen verstrijken om middernacht van de laatste dag. Als de laatste dag een zaterdag, zondag of wettelijke feestdag is, verloopt de termijn de eerstvolgende werkdag.
```

### flemish-soil-decree-2006 p-a237270a7b9f6297d0ff84d7 (context by lk-95361508-c4d5-4fef-b39f-4655f36c9f81)

```text
§ 2. De kennisgevingen, meldingen, verzendingen en procedures in het kader van dit decreet en zijn uitvoeringsbesluiten, bepaald door de Vlaamse Regering, kunnen digitaal gebeuren of verlopen conform de regels die de Vlaamse Regering vaststelt.
```

### flemish-soil-decree-2006 p-48b9b65585d070c2bbaa8c60 (context by lk-95361508-c4d5-4fef-b39f-4655f36c9f81)

```text
§ 4. Een bodemsaneringsproject kan gefaseerd worden opgesteld in de gevallen en overeenkomstig de voorwaarden bepaald in de standaardprocedure, vermeld in § 2.
```

### flemish-soil-decree-2006 p-6948cb17a7411ef3dba1ca7b (cited by lk-95361508-c4d5-4fef-b39f-4655f36c9f81)

```text
De bepalingen van deze afdeling zijn enkel van toepassing op schadegevallen die gemeld worden bij de bevoegde overheid binnen een termijn van dertig dagen nadat ze zich hebben voorgedaan en waarbij de effectieve behandeling van de bodemverontreiniging maximaal honderdtachtig dagen duurt.
```

### flemish-soil-decree-2006 p-c3f76654d80e3e21b8a91333 (context by lk-95361508-c4d5-4fef-b39f-4655f36c9f81)

```text
...
```

### chamber-doc-53-3053-001 p-880fa6b9c1ae2de04db9e81a (context by lk-abca707e-abce-4eb0-89d6-ad5971efc74f)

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

### chamber-doc-53-3053-001 p-a72d7e58f5a2a9e5943d3cd7 (cited by lk-abca707e-abce-4eb0-89d6-ad5971efc74f)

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

### chamber-doc-53-3053-001 p-e9e85d949e097018ae5df678 (context by lk-abca707e-abce-4eb0-89d6-ad5971efc74f)

```text
pour l’autorité et qui peuvent être utilisées dans le cadre baar zijn voor de overheid en gebruikt kunnen worden
de la présente loi.” in het kader van deze wet.”
```

### chamber-doc-53-3053-001 p-1f3886f2ad44718869d1653a (context by lk-abca707e-abce-4eb0-89d6-ad5971efc74f)

```text
artikel 2, eerste lid, 6°, van de wet van 15 januari
1990 houdende oprichting en organisatie van een
Kruispuntbank van de sociale zekerheid.
De gegevens worden doorgestuurd naar een
gegevensbank die bijgehouden wordt door de door
de Koning aangeduide overheid.
De Federale Overheidsdienst Werkgelegenheid,
Arbeid en Sociaal Overleg is de verantwoordelijke
voor de verwerking van de gegevens zoals bedoeld
in artikel 1, § 4, van de wet van 8 december 1992 tot
bescherming van de persoonlijke levenssfeer ten
opzichte van de verwerking van persoonsgegevens.
Het registratiesysteem waarborgt dat de gegevens
niet meer onmerkbaar gewijzigd kunnen worden
na het doorsturen ervan en dat hun integriteit
gehandhaafd wordt.
CHAMBRE 5e SESSION DE LA 53e LÉGISLATURE 2013 2014 KAMER 5e ZITTING VAN DE 53e ZITTINGSPERIODE
70 DOC 53 3053/001
```

### chamber-doc-53-3053-001 p-39a4b2d73938371b2fe08b1a (cited by lk-abca707e-abce-4eb0-89d6-ad5971efc74f)

```text
§ 3. Après avis de la Commission de la protec-
tion de la vie privée, le Roi détermine, par arrêté
délibéré en Conseil des Ministres, les conditions et
les modalités auxquelles doit répondre le système
d’enregistrement et notamment:
1° les caractéristiques du système;
2° les modalités relatives à la tenue à jour du
système;
3° les renseignements relatifs aux données à re-
prendre que le système doit comprendre;
4° les modalités de l’envoi des données, en par-
ticulier le moment précis de l’envoi;
5° les différents moyens d’enregistrement et leurs
spécifi cations techniques qui sont autorisés pour
s’enregistrer;
6° les données qu’on ne doit pas enregistrer si
elles sont déjà disponibles ailleurs de manière élec-
tronique pour l’autorité et qui peuvent être utilisées
dans le cadre de la présente loi.”
```

### chamber-doc-53-3053-001 p-77da3347496daf3a56b51bf5 (context by lk-abca707e-abce-4eb0-89d6-ad5971efc74f)

```text
Art. 31quater. §1er. Le maître d’œuvre chargé de
l’exécution met l’appareil d’enregistrement à la dis-
position des entrepreneurs à qui il fait appel, sauf s’il
est convenu de commun accord que l’entrepreneur
applique une autre méthode d’enregistrement visée
à l’article 31ter, §1er, alinéa 1er, 2°.
Tout entrepreneur auquel le maître d ’œuvre
chargé de l’exécution fait appel est tenu d’utiliser
l’appareil d’enregistrement mis à sa disposition par
le maître d’œuvre chargé de l’exécution et de le met-
tre à la disposition des sous-traitants auxquels il fait
appel ou d’appliquer la méthode d’enregistrement
visée à l’article 31ter, § 1er, alinéa 1er, 2°.
Tout sous-traitant auquel un entrepreneur
visé à l ’alinéa 2 fait appel est tenu d ’ utiliser
l’appareil d’enregistrement mis à sa disposition par
l’entrepreneur et de le mettre à la disposition des
sous-traitants auxquels il fait appel ou d’appliquer
la méthode d’enregistrement visée à l’article 31ter,
```

### chamber-doc-53-3053-001 p-c6bbdc6e82c89a0f6c1f9b3f (context by lk-abca707e-abce-4eb0-89d6-ad5971efc74f)

```text
§ 1er, alinéa 1er, 2°.
Tout sous-traitant auquel un sous-traitant visé
à l’alinéa 3 fait appel ou auquel tout sous-traitant
suivant fait appel est tenu d ’utiliser l ’appareil
CHAMBRE 5e SESSION DE LA 53e LÉGISLATURE 2013 2014 KAMER 5e ZITTING VAN DE 53e ZITTINGSPERIODE
DOC 53 3053/001 71
```

### chamber-doc-53-3053-001 p-13c5deea8257cebd864c7468 (cited by lk-abca707e-abce-4eb0-89d6-ad5971efc74f)

```text
§3 . Na advies van de Commissie voor de
bescherming van de persoonlijke levenssfeer,
bepaalt de Koning, bij een besluit vastgesteld na
overleg in de Ministerraad, de voorwaarden en de
nadere regels waaraan het registratiesysteem moet
beantwoorden en bepaalt Hij inzonderheid:
1° de eigenschappen van het systeem;
2° de regels betreffende het bijhouden van het
systeem;
3° de inlichtingen die het systeem moet bevatten
betreffende de weer te geven gegevens;
4° de nadere regels voor het doorsturen van de
gegevens, inzonderheid het tijdstip van doorsturen;
5° de verschillende registratiemiddelen en hun
technische specifi caties die toegelaten zijn om zich
te registreren;
6° welke gegevens niet moeten geregistreerd
worden indien ze reeds op elektronische wijze
elders beschikbaar zijn voor de overheid en gebruikt
kunnen worden in het kader van deze wet.
```

### chamber-doc-53-3053-001 p-37028b7a36c88fd9283395af (context by lk-abca707e-abce-4eb0-89d6-ad5971efc74f)

```text
Art. 31quater. §1. De bouwdirectie belast met
de uitvoering stelt het registratieapparaat ter
beschikking van de aannemers waarop hij een beroep
doet, tenzij er onderling werd overeengekomen
dat de aannemer een andere gelijkwaardige
registratiewijze bedoeld in artikel 31ter, §1, eerste
lid, 2°, toepast.
Elke aannemer op wie de bouwdirectie belast met
de uitvoering een beroep doet is er toe gehouden
het door deze bouwdirectie belast met de uitvoering
ter beschikking gestelde registratieapparaat te
gebruiken en het ter beschikking te stellen van de
onderaannemers waarop hij een beroep doet of de
registratiewijze bedoeld in artikel 31ter, § 1, eerste
lid, 2°, toe te passen.
Elke onderaannemer op wie een aannemer
bedoeld in het tweede lid een beroep doet is
er toe gehouden het hem door de aannemer
ter beschikking gestelde registratieapparaat te
gebruiken en het ter beschikking te stellen van de
```

### chamber-doc-53-3053-001 p-ecf85fbe1fe8a02254dc1ed7 (context by lk-abca707e-abce-4eb0-89d6-ad5971efc74f)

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

### chamber-doc-53-3053-001 p-72e465e1037955e1abc4482d (cited by lk-abca707e-abce-4eb0-89d6-ad5971efc74f)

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

### chamber-doc-53-3053-001 p-d89733b324a991629b260781 (context by lk-abca707e-abce-4eb0-89d6-ad5971efc74f)

```text
Article 9 Artikel 9
L’article 31quater détermine les différentes obliga- Artikel 31quater bepaalt de verschillende verplich-
tions des personnes concernées par l’enregistrement tingen van de personen die betrokken zijn bij de aan-
des présences. Il faut insister sur le fait que chaque wezigheidsregistratie. Er moet benadrukt worden dat
acteur de la chaîne des intervenants a ses propres elke actor in de keten van interveniënten zijn eigen
obligations. verplichtingen heeft.
Il s’agit ici avant tout du maître d’œuvre chargé de Het gaat hierbij in de eerste plaats om de bouwdirectie
l’exécution, il s’agit de la personne physique ou morale belast met de uitvoering, dit is de natuurlijke of rechts-
qui veille à l’exécution de l’ouvrage pour le compte du persoon die voor rekening van de opdrachtgever zorgt
maître d’ouvrage. Il est désigné à cet effet par le maître voor de uitvoering van het bouwwerk. Hij wordt daartoe
d’ouvrage. Pour l’exécution des travaux, il peut faire aangesteld door de opdrachtgever. Voor de uitvoering
appel à des entrepreneurs et ceux-ci peuvent à leur van de werken kan hij een beroep doen op aannemers
CHAMBRE 5e SESSION DE LA 53e LÉGISLATURE 2013 2014 KAMER 5e ZITTING VAN DE 53e ZITTINGSPERIODE
DOC 53 3053/001 17
tour faire appel à des sous-traitants. En vertu de l’article en deze op hun beurt op onderaannemers. Krachtens
25 de la loi sur le bien-être, il est tenu de respecter les artikel 25 van de welzijnswet is hij er toe gehouden
mesures qui sont prises en application de la loi et de de maatregelen die in uitvoering van de wet worden
les faire respecter par tous les entrepreneurs et sous- vastgesteld na te leven en te doen naleven door alle
traitants qui sont associés à la réalisation de l’ouvrage. aannemers en onderaannemers die betrokken zijn bij
de verwezenlijking van het bouwwerk.
```

### welfare-act-1996 p-fee3bfac3d569f2235fc79c7 (context by lk-abca707e-abce-4eb0-89d6-ad5971efc74f)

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

### welfare-act-1996 p-0a8f45901d2b6dd94223209b (cited by lk-abca707e-abce-4eb0-89d6-ad5971efc74f)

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

### welfare-act-1996 p-08e7192b9c52777d0f568d10 (context by lk-abca707e-abce-4eb0-89d6-ad5971efc74f)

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

### presence-registration-act-2013-12-08 p-cedfae87ff560ee519290f06 (context by lk-abca707e-abce-4eb0-89d6-ad5971efc74f, lk-fecc17a0-d095-40b3-9f65-7e7f7a3a46d8)

```text
Art. 8. In dezelfde afdeling 4, wordt een artikel 31ter ingevoegd, luidende :
"Art. 31ter. § 1. Voor elke tijdelijke of mobiele bouwplaats wordt de aanwezigheid van elke natuurlijke persoon, zoals bepaald in artikel 31bis, § 1, eerste lid, geregistreerd :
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
5° wanneer de natuurlijke persoon een zelfstandige is, de identificatiegegevens van de natuurlijke persoon of rechtspersoon in wiens opdracht een werk wordt uitgevoerd;
6° het tijdstip van de registratie.
De gegevens bedoeld in dit artikel zijn sociale gegevens van persoonlijke aard als bedoeld in artikel 2, eerste lid, 6°, van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid.
De gegevens worden doorgestuurd naar een gegevensbank die bijgehouden wordt door de door de Koning aangeduide overheid.
De Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg is de verantwoordelijke voor de verwerking van de gegevens als bedoeld in artikel 1, § 4, van de wet van 8 december 1992 tot bescherming van de persoonlijke levenssfeer ten opzichte van de verwerking van persoonsgegevens.
Het registratiesysteem waarborgt dat de gegevens niet meer onmerkbaar gewijzigd kunnen worden na het doorsturen ervan en dat hun integriteit gehandhaafd wordt.
```

### presence-registration-act-2013-12-08 p-2d48060660ea96eb7bf9df23 (cited by lk-abca707e-abce-4eb0-89d6-ad5971efc74f)

```text
§ 3. Na advies van de Commissie voor de bescherming van de persoonlijke levenssfeer, bepaalt de Koning, bij een besluit vastgesteld na overleg in de Ministerraad, de voorwaarden en de nadere regels waaraan het registratiesysteem moet beantwoorden inzonderheid :
1° de eigenschappen van het systeem;
2° de nadere regels betreffende het bijhouden van het systeem;
3° de inlichtingen die het systeem moet bevatten betreffende de op te nemen gegevens;
4° de nadere regels voor het doorsturen van de gegevens, inzonderheid het tijdstip van doorsturen;
5° de verschillende registratiemiddelen en hun technische specificaties die toegelaten zijn om zich te registreren;
6° welke gegevens niet moeten geregistreerd worden indien ze reeds op elektronische wijze elders beschikbaar zijn voor de overheid en gebruikt kunnen worden in het kader van deze wet.".
```

### presence-registration-act-2013-12-08 p-bd136e3cdc14d2d1361e6f8d (context by lk-abca707e-abce-4eb0-89d6-ad5971efc74f)

```text
Art. 9. In dezelfde afdeling 4, wordt een artikel 31quater ingevoegd, luidende :
"Art. 31quater. § 1. De bouwdirectie belast met de uitvoering stelt het registratiesysteem ter beschikking van de aannemers waarop zij een beroep doet, tenzij er onderling werd overeengekomen dat de aannemer een andere gelijkwaardige registratiewijze bedoeld in artikel 31ter, § 1, eerste lid, 2°, toepast.
Elke aannemer op wie de bouwdirectie belast met de uitvoering een beroep doet is ertoe gehouden het door deze bouwdirectie belast met de uitvoering ter beschikking gestelde registratiesysteem te gebruiken en het ter beschikking te stellen van de onderaannemers waarop hij een beroep doet of de registratiewijze bedoeld in artikel 31ter, § 1, eerste lid, 2°, toe te passen.
Elke onderaannemer op wie een aannemer bedoeld in het tweede lid een beroep doet is ertoe gehouden het hem door de aannemer ter beschikking gestelde registratiesysteem te gebruiken en het ter beschikking te stellen van de onderaannemers waarop hij een beroep doet, of de registratiewijze bedoeld in artikel 31ter, § 1, eerste lid, 2°, toe te passen.
Elke onderaannemer op wie een onderaannemer bedoeld in het derde lid of op wie elke volgende onderaannemer een beroep doet is ertoe gehouden het hem door de onderaannemer waarmee hij een overeenkomst heeft gesloten ter beschikking gestelde registratiesysteem te gebruiken en het ter beschikking te stellen van de onderaannemers waarop hij een beroep doet, of de registratiewijze bedoeld in artikel 31ter, § 1, eerste lid, 2°, toe te passen.
§ 2. Indien de registratie gebeurt via een registratieapparaat op de bouwplaats, zijn de in paragraaf 1 bedoelde personen verantwoordelijk voor de levering, de plaatsing en de goede werking van het registratieapparaat op de tijdelijke of mobiele bouwplaats.
Indien de registratie gebeurt op een andere plaats treffen zij de nodige maatregelen opdat deze registratie dezelfde waarborgen biedt als de registratie die gebeurt op de bouwplaats.
De Koning kan, na advies van de Commissie voor de bescherming van de persoonlijke levenssfeer, de maatregelen bedoeld in deze paragraaf nader bepalen."
```

### presence-registration-act-2013-12-08 p-684e757d7515ff91cb3daf66 (context by lk-abca707e-abce-4eb0-89d6-ad5971efc74f, lk-fecc17a0-d095-40b3-9f65-7e7f7a3a46d8)

```text
Art. 15. De artikelen 2 tot 10 van de wet van 27 december 2012 tot invoering van de elektronische registratie van aanwezigheden op tijdelijke of mobiele bouwplaatsen worden ingetrokken.
```

### presence-registration-act-2013-12-08 p-dad4c71f48f81b06a2585811 (cited by lk-abca707e-abce-4eb0-89d6-ad5971efc74f, lk-fecc17a0-d095-40b3-9f65-7e7f7a3a46d8)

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

### presence-registration-act-2013-12-08 p-b1a5018998a2debb80b4a6d2 (context by lk-abca707e-abce-4eb0-89d6-ad5971efc74f, lk-fecc17a0-d095-40b3-9f65-7e7f7a3a46d8)

```text
Parlementaire werkzaamheden
Zitting 2013-2014. Kamer van volksvertegenwoordigers Stuk. - Wetsontwerp, 53-3053/1. - Amendement, 53-3053/2. - Tekst aangenomen door de commissie, 53-3053/3. - Verslag namens de Commissie, 53-3053/4. - Tekst aangenomen in plenaire vergadering en overgezonden aan de Senaat, 53-3053/5 Integraal verslag. - 7 november 2013. Senaat Ontwerp niet geëvoceerd door de Senaat [5-2329/1]. Tekst aan de Koning ter bekrachtiging voorgelegd op 28 november 2013. <Erratum,M.B. 04-04-2014,Ed. 2,p. 29282>
```

### royal-decree-2007-12-27-gazette p-aae736c5d95667989f3d3104 (context by lk-c044a2d8-f4bc-48e9-a55d-8cfe9aedb5bd)

```text
tion évoluant tout le temps, cela est aussi valable pour cette liste. En van ernstige overtredingen. Aangezien de wetgeving steeds evolueert,
outre, le groupe d’impulsion doit garantir l’uniformité des décisions, ce is dit ook het geval voor die lijst. Bovendien moet de stuurgroep toezien
qui implique qu’il doit vérifier à ce que toutes les conditions soient op de eenvormigheid van de beslissingen, wat inhoudt dat ze moet
contrôlées de la même façon. Etant donné que ce point n’a pas posé nagaan of alle voorwaarden op dezelfde wijze worden gecontroleerd.
beaucoup de critiques et que reprendre une longue liste n’augmentera Aangezien dit punt tot nog toe geen problemen heeft gegeven en
pas la lisibilité des textes, il est jugé que l’avis ne doit pas être suivi sur aangezien een lange lijst opnemen de leesbaarheid van de teksten niet
ce point. zal bevorderen, wordt geoordeeld dat het advies op dit punt niet moet
worden gevolgd;
2° la remarque concernant la publication des avis du groupe 2° de opmerking betreffende de bekendmaking van de adviezen van
d’impulsion n’est pas pertinente. Ces avis doivent être portés à la de stuurgroep is niet pertinent. Deze adviezen moet aan alle belang-
connaissance de toute personne qui est intéressée. Donc, il faut prévoir stellenden kenbaar worden gemaakt. Derhalve moet een procedure
une procédure. Dans une phase transitoire, le système actuel est worden vastgelegd. In een overgangsfase wordt het huidige systeem
maintenu ce qui implique une publication au Moniteur belge comme la behouden dat erop neerkomt dat de bekendmaking via het Belgisch
publication des décisions coulées en force de chose jugée. Une erreur de Staatsblad gebeurt zoals de bekendmaking van in kracht van gewijsde
traduction dans le texte francophone de l’article 34 qui était peut-être à gegane uitspraken. Een vertaalfout in de Franstalige tekst van artikel 34
l’origine de la remarque, est corrigée; die misschien aan de oorsprong lag van de opmerking, werd verbeterd;
3° la remarque qu’il n’y a pas de raison, suite à l’abrogation de 3° de opmerking dat er, door de opschorting van de verplichting tot
l’obligation de retenue et de la responsabilité solidaire, de fixer des inhouding en van de hoofdelijke aansprakelijkheid, geen reden is om
mesures d’exécution pour ces règles. Etant donné que l’arrêté forme un voor die regels de nodige uitvoeringsbepalingen vast te leggen.
tout qui essaie de régler tous les aspects d’exécution et que l’abrogation Aangezien dit besluit een volledig geheel vormt dat alle aspecten van
```

### royal-decree-2007-12-27-gazette p-d988675a2a09a95dca765643 (cited by lk-c044a2d8-f4bc-48e9-a55d-8cfe9aedb5bd)

```text
est en tout cas temporaire, il est jugé qu’il n’est pas opportun d’enlever de uitvoering poogt te regelen en aangezien de opschorting hoe dan
ces dispositions des textes pour les remettre dans quelques mois. ook tijdelijk is, wordt gemeend dat het niet opportuun is die bepalingen
nu uit de teksten te verwijderen om ze binnen enkele maanden terug in
te voeren.
Le Ministre des Finances, De Minister van Financiën,
D. REYNDERS D. REYNDERS
La Ministre de l’Economie, des Indépendants et de l’Agriculture, De Minister van Economie, Zelfstandigen en Landbouw,
Mme S. LARUELLE Mevr. S. LARUELLE
Le Ministre de l’Emploi, De Minister van Werk,
J. PIETTE J. PIETTE
La Ministre des Affaires sociales et de la Santé publique, De Minister van Sociale Zaken en Volksgezondheid,
Mme L. ONKELINX Mevr. L. ONKELINX
27 DECEMBRE 2007. — Arrêté royal portant exécution des 27 DECEMBER 2007. — Koninklijk besluit tot uitvoering van de
articles 400, 401, 403, 404 et 406 du Code des impôts sur les artikelen 400, 401, 403, 404 en 406 van het Wetboek van de
revenus 1992 et de l’article 30bis de la loi du 27 juin 1969 révisant inkomstenbelastingen 1992 en van artikel 30bis van de wet van
l’arrêté-loi du 28 décembre 1944 concernant la sécurité sociale des 27 juni 1969 tot herziening van de besluitwet van 28 december 1944
travailleurs betreffende de maatschappelijke zekerheid der arbeiders
ALBERT II, Roi des Belges, ALBERT II, Koning der Belgen,
A tous, présents et à venir, Salut. Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Vu la loi du 27 juin 1969 révisant l’arrêté-loi du 28 décembre 1944 Gelet op de wet van 27 juni 1969 tot herziening van de besluitwet van
```

### royal-decree-2007-12-27-gazette p-72074cc781ccf3d378c7f784 (context by lk-c044a2d8-f4bc-48e9-a55d-8cfe9aedb5bd)

```text
concernant la sécurité sociale des travailleurs, notamment l’article 30bis, 28 december 1944 betreffende de maatschappelijke zekerheid der
```

### royal-decree-2007-12-27-gazette p-189afc8ccc76624d88bdc10b (context by lk-c044a2d8-f4bc-48e9-a55d-8cfe9aedb5bd)

```text
dettes fiscales durant un an, le temps de finaliser la banque de données schulden gedurende een jaar is opgeschort, zijnde de tijd die nodig is
nécessaire à l’appréciation de l’existence ou non d’une dette fiscale. om de gegevensbank die noodzakelijk is om het al dan niet bestaan van
een fiscale schuld te beoordelen, op punt te stellen.
6. Déclarations de travaux sur le chantier. 6. Werkmeldingen op de Werf.
- Champ d’application - Toepassingsgebied
- Les déclarations de travaux telles que nous les connaissons - De werfmeldingen zoals we nu kennen blijven bestaan en zullen
actuellement sont maintenues et seront élargies à tous les travaux worden uitgebreid naar alle werken in onroerende staat en onroerend
immobiliers et immobilisés par destination à partir du 1er juin 2009. door bestemming vanaf 1 juni 2009.
- Les déclarations se feront par voie électronique à partir du - De meldingen zullen gebeuren via elektronische weg vanaf
1er juin 2009. 1 juni 2009.
- L’obligation de déclaration repose toujours sur l’entrepreneur - De meldingsplicht rust steeds op de hoofdaannemer.
principal.
- Le particulier (pour les besoins de sa propre habitation privée) ne se - Aan de particulier (ten behoeve van zijn eigen private woning)
voit pas imposer d’obligation de déclaration ou de coresponsabilité. La wordt geen meldingsplicht of medeaansprakelijkheid opgelegd. De
déclaration doit toutefois naturellement se faire par l’entrepreneur melding dient uiteraard wel te gebeuren door de hoofdaannemer.
principal.
- Les déclarations doivent seulement se faire pour les chantiers à - Meldingen dienen slechts te gebeuren voor werven vanaf een totaal
partir d’un montant total de la facture de 25.000 EUR. factuurbedrag van 25.000 EUR.
- Qui doit effectuer la déclaration ? - Wie dient de melding te verrichten ?
- L’obligation de déclaration repose uniquement sur l’entrepreneur - De meldingsplicht berust uitsluitend op de hoofdaannemer en niet
```

### royal-decree-2007-12-27-gazette p-599b4848b7d9479eb122ba17 (cited by lk-c044a2d8-f4bc-48e9-a55d-8cfe9aedb5bd)

```text
principal et non sur le commanditaire. L’entrepreneur principal doit op de opdrachtgever. De hoofdaannemer moet op de hoogte zijn wie er
être au courant de qui travaille sur le chantier (tous les sous-traitants). allemaal werkt op de werf (onderaannemers).
MONITEUR BELGE — 31.12.2007 − Ed. 4 — BELGISCH STAATSBLAD 66275
- L’obligation de déclaration écrite des sous-traitants à l’entrepreneur - De schriftelijke meldingsplicht van de onderaannemers aan de
principal telle qu’actuellement prévue légalement est maintenue. hoofdaannemer zoals die nu wettelijk is bepaald, wordt behouden.
- Que faut-il déclarer ? - Wat moet worden gemeld ?
- Nature des travaux. - Aard van de werkzaamheden.
- Lieu(x) des travaux. - Plaats(en) van de werken.
- La durée des travaux : début et fin supposés du chantier ainsi que - De duur van de werken : vermoedelijke begin en einddatum van de
les dates de début et de fin d’intervention des différentes entreprises sur werf en de begin- en einddatum van de tussenkomst van de verschil-
le chantier. Ces notions sont définies dans l’arrêté. lende ondernemingen op de werf. Die begrippen worden in het besluit
bepaald.
- Le montant des travaux. - Het bedrag van de werken.
7. L’avis du Conseil d’Etat 7. Het advies van de Raad van State
La majorité des remarques émises par le Conseil d’Etat ont été De meeste opmerkingen van de Raad van State zijn gevolgd, met
rencontrées, à l’exception de : uitzondering van :
1° la remarque en ce qui concerne la notion ″infraction grave″. Il est 1° de opmerking in verband met het begrip ″op ernstige wijze in
très difficile de résumer cette notion en quelques règles simples. Déjà overtreding zijn″. Dit begrip is heel moeilijk in enkele eenvoudige
en 1978, lorsque la réglementation a été instaurée, les administrations regels samen te vatten. De betrokken administraties hebben reeds
concernées ont rédigé une liste avec les infractions graves. La législa- in 1978, toen de regeling is ingevoerd, een niet beperkende lijst gemaakt
```

### royal-decree-2007-12-27-gazette p-c0bf1c7a18f217f8e15000b7 (context by lk-c044a2d8-f4bc-48e9-a55d-8cfe9aedb5bd)

```text
§ 1er, alinéa 1er, § 2, alinéas 1er, 2, 3 et 8, § 3, alinéa 7, § 4, alinéas 1er, 2, arbeiders, inzonderheid op artikel 30bis, § 1, eerste lid, § 2, eerste,
6, 7, 9 à 12, § 5, alinéa 3, § 7, alinéas 1er à 3 et § 9, remplacé par la loi du tweede, derde en achtste lid, § 3, zevende lid, § 4, eerste, tweede, zesde,
27 avril 2007; zevende, negende tot en met twaalfde lid, § 5, derde lid, § 7, eerste tot
en met derde lid en § 9, vervangen bij de wet van 27 april 2007;
Vu le Code d’impôt sur les revenus 1992, notamment les articles 400, Gelet op het Wetboek van de inkomstenbelastingen 1992, inzonder-
1°, 401, §§ 1er et 2, 403, §§ 1er, 2 et 5, 404, alinéa 2, et 406, § 3, modifiés heid op de artikelen 400, 1°, 401, §§ 1 en 2, 403, §§ 1, 2 en 5, 404, tweede
par la loi du 27 avril 2007; lid, en 406, § 3, gewijzigd bij de wet van 27 april 2007;
66276 MONITEUR BELGE — 31.12.2007 − Ed. 4 — BELGISCH STAATSBLAD
Vu la loi du 16 janvier 2003 portant création d’une Banque-Carrefour Gelet op de wet van 16 januari 2003 tot oprichting van een
des Entreprises, modernisation du registre de commerce, création de Kruispuntbank van Ondernemingen, tot modernisering van het han-
guichets-entreprises agréés et portant diverses disposition, notamment delsregister, tot oprichting van erkende ondernemingsloketten en
les articles 18, §§ 1er et 2 et 57; houdende diverse bepalingen, inzonderheid op de artikelen 18, §§ 1
en 2 en 57;
Vu l’arrêté royal du 26 décembre 1998 portant exécution des Gelet op het koninklijk besluit van 26 december 1998 tot uitvoering
articles 400, 401, 403, 404 et 406 du Code des impôts sur les revenus van de artikelen 400, 401, 403, 404 en 406 van het Wetboek van de
1992 et de l’article 30bis de la loi du 27 juin 1969 révisant l’arrêté-loi du inkomstenbelastingen 1992 en van artikel 30bis van de wet van
28 décembre 1944 concernant la sécurité sociale des travailleurs; 27 juni 1969 tot herziening van de besluitwet van 28 december 1944
betreffende de maatschappelijke zekerheid der arbeiders;
Vu l’arrêté royal du 28 mai 2003 fixant le montant du droit Gelet op het koninklijk besluit van 28 mei 2003 tot vaststelling van
d’inscription à la Banque-Carrefour des Entreprises en tant qu’entre- het bedrag van het inschrijvingsrecht voor de Kruispuntbank van
```

### royal-decree-2007-12-27-gazette p-519e4e20a2e6315a9192637c (cited by lk-c044a2d8-f4bc-48e9-a55d-8cfe9aedb5bd)

```text
prise commerciale ou artisanale, et la rémunération des guichets Ondernemingen als handels- of ambachtsonderneming, en de vergoe-
d’entreprises agréés, modifié par les arrêtés des 5 juin et 21 septem- ding van de erkende ondernemingsloketten, gewijzigd bij de besluiten
bre 2004 et 22 décembre 2005; van 5 juni en 21 september 2004 en 22 december 2005,
Vu l’arrêté royal du 19 juin 2003 portant sur les modalités d’accès à la Gelet op het Koninklijk besluit van 19 juni 2003 houdende de nadere
Banque-carrefour des entreprises; regelen voor de toegang tot de Kruispuntbank van Ondernemingen;
Vu les avis de l’Inspecteur des Finances, donnés les 9 mai et Gelet op de adviezen van de Inspecteur van Financiën gegeven op
22 novembre 2007; 9 mei en 22 november 2007;
Vu l’accord de Notre Ministre du Budget donné le 23 novembre 2007; Gelet op de akkoordbevinding van Onze Minister van Begroting van
23 november 2007;
Vu l’avis du Comité de gestion de l’Office national de Sécurité sociale, Gelet op het advies van het Beheerscomité van de Rijksdienst voor
donné le 27 avril 2007; Sociale Zekerheid, gegeven op 27 april 2007;
Vu l’avis du Conseil national du travail, donné le 17 juillet 2007; Gelet op het advies van de Nationale Arbeidsraad, gegeven op
17 juli 2007;
Vu l’avis 43.899/2 du Conseil d’Etat, donné le 12 décembre 2007, Gelet op advies 43.899/2 van de Raad van State, gegeven op
en application de l’article 84, § 1er, alinéa 1er, 2°, des lois coordonnées 12 december 2007, met toepassing van artikel 84, § 1, eerste lid, 2°, van
sur le Conseil d’Etat; de gecoördineerde wetten op de Raad van State;
Vu l’urgence motivée par la nécessité de faire entrer en vigueur à la Gelet op het verzoek om spoedbehandeling gemotiveerd door het feit
date prévue, soit le 1er janvier 2008, les nouvelles mesures d’exécution dat de nieuwe maatregelen tot uitvoering van artikelen 400 tot 408 van
des articles 400 à 408 du CIR/92 et 30bis de l’arrêté royal du het WIB/92 en 30bis van het koninklijk besluit van 28 november 1969
28 novembre 1969 pris en exécution de la loi du 27 juin 1969 révisant tot uitvoering van de wet van 27 juni 1969 tot herziening van de
```

### royal-decree-2007-12-27-gazette p-1c7f16d32d3806bef7ad35ec (context by lk-c044a2d8-f4bc-48e9-a55d-8cfe9aedb5bd)

```text
l’arrêté-loi du 28 décembre 1944 concernant la sécurité sociale des besluitwet van 28 december 1944 betreffende de maatschappelijke
travailleurs tels que modifiés par la loi-programme du 27 avril 2007 afin zekerheid der arbeiders zoals gewijzigd bij de programmawet van
de mettre lesdites dispositions en conformité avec l’arrêt rendu le 27 april 2007 op de voorziene datum, namelijk 1 januari 2008, in
9 novembre 2006 par la Cour de justice des Communautés européennes werking moeten treden om voormelde bepalingen in overeenstemming
(réf. : C-433/04); te brengen met het arrest dat het Hof van Justitie van de Europese
Gemeenschappen op 9 november 2006 heeft gewezen (ref. : C-433/04);
Qu’à défaut de mesures d’exécution nouvelles les articles 400 à 408 Dat, bij gebrek aan nieuwe uitvoeringsmaatregelen, artikelen 400
du CIR/92 et 30bis de l’arrêté royal précité du 28 novembre 1969 ne tot 408 van het WIB/92 en 30bis van voormeld koninklijk besluit van
seraient plus opérants, certaines mesures contenues dans l’arrêté 28 november 1969 niet meer uitvoerbaar zouden zijn aangezien het Hof
d’exécution du 26 décembre 1998 ayant été sanctionnées par la Cour de van Justitie bepaalde maatregelen in het uitvoeringsbesluit van 26 decem-
justice; ber 1998 heeft veroordeeld;
Qu’il n’est pas dans les intentions du gouvernement de supprimer Dat de regering niet de bedoeling heeft deze maatregelen tot
purement et simplement ces mesures visant à lutter contre la fraude bestrijding van fraude in de bouwsector zomaar in te trekken;
dans le secteur de la construction;
Que, tenant compte de la condamnation intervenue le 9 novem- Dat, rekening houdende met de veroordeling op 9 november 2006 en
bre 2006 et des délais nécessaires aux différentes administrations pour met de voor de verschillende administraties nodige termijnen om te
pouvoir disposer des applications informatiques permettant d’appli- kunnen beschikken over informatica-applicaties waarbij de reglemen-
quer la réglementation sans contrevenir à nouveau aux articles 49 CE tering kan worden toegepast zonder nieuwe overtreding van artike-
et 50 CE la loi-programme en préparation prévoit de, temporairement, len 49 EG en 50 EG, voorziet de programmawet in voorbereiding in de
suspendre les mesures fiscales obligeant les commettants et entrepre- tijdelijke opschorting van de fiscale maatregelen waarbij de opdracht-
```

### royal-decree-2007-12-27-gazette p-4083216cfef2752be828b42f (context by lk-c044a2d8-f4bc-48e9-a55d-8cfe9aedb5bd)

```text
Art. 41. L’article 7, § 1er, alinéa 1er, de l’arrêté royal du 19 juin 2003 Art. 41. Artikel 7, § 1, eerste lid, van het koninklijk besluit van
portant sur les modalités d’accès à la Banque-Carrefour des Entreprises, 19 juni 2003 houdende de nadere regels voor de toegang tot de
est complété comme suit : Kruispuntbank van Ondernemingen, wordt aangevuld als volgt :
« - la date de la radiation de la qualité d’entrepreneur enregistré dans « - de datum waarop de hoedanigheid van geregistreerde aannemer
la Banque-Carrefour des Entreprises. » in de Kruispuntbank van ondernemingen is geschrapt. »
CHAPITRE VIII. — Disposition abrogatoire HOOFDSTUK VIII. — Opheffingsbepaling
```

### royal-decree-2007-12-27-gazette p-fc00c2c49022fdb24a8d0bef (cited by lk-c044a2d8-f4bc-48e9-a55d-8cfe9aedb5bd)

```text
Art. 42. L’arrêté royal du 26 décembre 1998 portant exécution des Art. 42. Het koninklijk besluit van 26 december 1998 tot uitvoering
articles 400, 401, 403, 404 et 406 du Code des impôts sur les revenus van de artikelen 400, 401, 403, 404 en 406 van het Wetboek van de
1992 et de l’article 30bis de la loi du 27 juin 1969 révisant l’arrêté-loi du inkomstenbelastingen 1992 en van artikel 30bis van de wet van
28 décembre 1944 concernant la sécurité sociale des travailleurs, est 27 juni 1969 tot herziening van de besluitwet van 28 december 1944
abrogé. betreffende de maatschappelijke zekerheid der arbeiders, wordt opge-
heven.
CHAPITRE IX. — Entrée en vigueur HOOFDSTUK IX. — Inwerkingtreding
```

### royal-decree-2007-12-27-gazette p-b74ad4a3ac742c2d167ca9b0 (cited by lk-c044a2d8-f4bc-48e9-a55d-8cfe9aedb5bd)

```text
Art. 43. Le présent arrêté entre en vigueur le 1er janvier 2008 à Art. 43. Dit besluit treedt in werking op 1 januari 2008 met
l’exclusion des articles 2, § 5, 3, dernier alinéa et 9, § 1er, dernier alinéa uitsluiting van de artikelen 2, § 5, 3, laatste lid, en 9, § 1, laatste lid, die
qui ne sont applicables qu’aux demandes qui sont soumises à partir de slechts van toepassing zijn op de aanvragen die worden ingediend
la date de la création de la commission centrale d’enregistrement visée vanaf de datum van oprichting van de centrale registratiecommissie als
à l’article 9, § 1er, dernier alinéa. bedoeld in het genoemde artikel 9, § 1, laatste lid.
```

### royal-decree-2007-12-27-gazette p-7b8825f6ded670931aa1e7e7 (cited by lk-c044a2d8-f4bc-48e9-a55d-8cfe9aedb5bd)

```text
Art. 44. Notre Ministre qui a les Finances dans ses attributions, Art. 44. Onze Minister die bevoegd is voor Financiën, Onze Minister
Notre Ministre qui a la Banque-Carrefour des Entreprises dans ses die bevoegd is voor de Kruispuntbank van Ondernemingen, Onze
attributions, Notre Ministre qui a les Affaires sociales dans ses Minister die bevoegd is voor Sociale Zaken, Onze Minister die bevoegd
attributions, Notre Ministre qui a les Guichets d’entreprises dans ses is voor de Ondernemingsloketten en Onze Minister die bevoegd is voor
attributions et Notre Ministre qui a l’Emploi dans ses attributions sont Werk zijn, ieder wat hem betreft, belast met de uitvoering van dit
chargés, chacun en ce qui le concerne, de l’exécution du présent arrêté. besluit.
Donné à Châteauneuf-de-Grasse, le 27 décembre 2007. Gegeven te Châteauneuf-de-Grasse, 27 december 2007.
ALBERT ALBERT
Par le Roi : Van Koningswege :
Le Vice-Premier Ministre et Ministre des Finances, De Vice-Eerste Minister en Minister van Financiën,
D. REYNDERS D. REYNDERS
La Ministre de l’Economie, des Indépendants et de l’Agriculture, De Minister van Economie, Zelfstandigen en Landbouw,
Mme S. LARUELLE Mevr. S. LARUELLE
Le Ministre de l’Emploi, De Minister van Werk,
J. PIETTE J. PIETTE
La Ministre des Affaires sociales et de la Santé publique, De Minister van Sociale Zaken en Volksgezondheid,
Mme L. ONKELINX Mevr. L. ONKELINX
Moniteur belge, rue de Louvain 40-42, 1000 Bruxelles. − Belgisch Staatsblad, Leuvenseweg 40-42, 1000 Brussel.
Conseiller/Adviseur : A. VAN DAMME
```

### royal-decree-2007-12-27-gazette p-3a9e81f0586978d2b99b7617 (context by lk-c044a2d8-f4bc-48e9-a55d-8cfe9aedb5bd)

```text
§ 3, deuxième alinéa, du code des impôts sur les revenus 1992 et à bedoeld in artikel 401, § 3, tweede lid, van het Wetboek van de
l’article 30bis, § 2, onzième alinéa de la loi du 27 juin 1969 révisant inkomstenbelastingen 1992 en in artikel 30bis, § 2, elfde lid, van de wet
l’arrêté-loi du 28 décembre 1944 concernant la sécurité sociale des van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944
travailleurs, jusqu’au dernier jour du trimestre dans lequel la plate- betreffende de maatschappelijke zekerheid der arbeiders, tot en met de
forme centrale automatisée mentionnée dans cette disposition sera laatste dag van het trimester binnen hetwelk het in die bepaling
devenue opérationnelle. vermelde centraal informaticaplatform operationeel is geworden.
```

### royal-decree-2007-12-27-gazette p-d5e8e6aa417cb84dcd45ee53 (cited by lk-c044a2d8-f4bc-48e9-a55d-8cfe9aedb5bd)

```text
Art. 35. Les décisions qui sont prises en exécution des dispositions Art. 35. De beslissingen die zijn genomen in uitvoering van de
de l’arrêté royal du 5 octobre 1978 portant exécution des articles 400 à bepalingen van het koninklijk besluit van 5 oktober 1978 tot uitvoering
404 et de l’article 408, § 2, 2°, du Code des impôts sur les revenus 1992 van de artikelen 400 tot 404 en van artikel 408, § 2, 2°, van het Wetboek
et des articles 30bis et 30ter, § 9, 2°, de la loi du 27 juin 1969 révisant van de inkomstenbelastingen 1992 en van de artikelen 30bis en 30ter,
l’arrêté-loi du 28 décembre 1944 concernant la sécurité sociale des § 9, 2°, van de wet van 27 juni 1969 tot herziening van de besluitwet van
travailleurs, et de l’arrêté royal du 26 décembre 1998 portant exécution 28 december 1944 betreffende de maatschappelijke zekerheid der
des articles 400, 401, 403, 404 et 406 du Code des impôts sur les arbeiders, en van het koninklijk besluit van 26 december 1998 tot
revenus 1992 et de l’article 30bis de la loi du 27 juin 1969 révisant uitvoering van de artikelen 400, 401, 403, 404 en 406 van het Wetboek
l’arrêté-loi du 28 décembre 1944 concernant la sécurité sociale des van de inkomstenbelastingen 1992 en van artikel 30bis van de wet van
travailleurs, restent valables. 27 juni 1969 tot herziening van de besluitwet van 28 december 1944
betreffende de maatschappelijke zekerheid der arbeiders, blijven gel-
dig.
```

### royal-decree-2007-12-27-gazette p-085febe83d7b63c5528017cd (cited by lk-c044a2d8-f4bc-48e9-a55d-8cfe9aedb5bd)

```text
Art. 36. A moins que les nouvelles règles ne soient plus avantageu- Art. 36. Tenzij de nieuwe regels voordeliger zijn voor de betrokken
ses pour l’entrepreneur concerné, les demandes d’enregistrement et les aannemer, worden de aanvragen tot registratie en de verzoekschriften
requêtes en radiation pour lesquelles aucune décision définitive n’est tot schrapping waarover op de datum van inwerkingtreding van dit
intervenue à la date de l’entrée en vigueur de cet arrêté, seront traitées besluit nog geen definitieve beslissing is getroffen, verder behandeld
selon les règles définies dans l’arrêté royal du 26 décembre 1998 portant volgens de regels die zijn opgenomen in het koninklijk besluit van
exécution des articles 400, 401, 403, 404 et 406 du Code des impôts sur 26 december 1998 tot uitvoering van de artikelen 400, 401, 403, 404
les revenus 1992 et de l’article 30bis de la loi du 27 juin 1969 révisant en 406 van het Wetboek van de inkomstenbelastingen 1992 en van
l’arrêté-loi du 28 décembre 1944 concernant la sécurité sociale des artikel 30bis van de wet van 27 juni 1969 tot herziening van de
travailleurs. besluitwet van 28 december 1944 betreffende de maatschappelijke
zekerheid der arbeiders.
```

### royal-decree-2007-12-27-gazette p-3c85a0304bc33e64fc0911be (context by lk-c044a2d8-f4bc-48e9-a55d-8cfe9aedb5bd)

```text
Art. 37. Les renseignements fournis en exécution de l’arrêté royal du Art. 37. De inlichtingen verstrekt in uitvoering van het koninklijk
12 août 1994 portant exécution de l’article 30ter, § 7, deuxième alinéa, de besluit van 12 augustus 1994 tot uitvoering van artikel 30ter, § 7,
la loi du 27 juin 1969 révisant l’arrêté-loi du 28 décembre 1944 tweede lid, van de wet van 27 juni 1969 tot herziening van de
concernant la sécurité sociale des travailleurs et de l’arrêté royal du besluitwet van 28 december 1944 betreffende de maatschappelijke
26 décembre 1998 portant exécution des articles 400, 401, 403, 404 et 406 zekerheid der arbeiders en van het koninklijk besluit van 26 decem-
du Code des impôts sur les revenus 1992 et de l’article 30bis de la loi du ber 1998 tot uitvoering van de artikelen 400, 401, 403, 404 en 406 van het
27 juin 1969 révisant l’arrêté-loi du 28 décembre 1944 concernant la Wetboek van de inkomstenbelastingen 1992 en van artikel 30bis van de
sécurité sociale des travailleurs, restent encore valables pour l’applica- wet van 27 juni 1969 tot herziening van de besluitwet van 28 decem-
tion des articles 30 et 31. ber 1944 betreffende de maatschappelijke zekerheid der arbeiders,
blijven onverminderd geldig voor de toepassing van de artikelen 30
en 31.
```

### withholding-registration-royal-decree-2012-08-03 p-c04ea9a9b142e80d51723b61 (context by lk-c044a2d8-f4bc-48e9-a55d-8cfe9aedb5bd)

```text
Tekst
```

### withholding-registration-royal-decree-2012-08-03 p-b1d1808fd998b4f680cf0380 (cited by lk-c044a2d8-f4bc-48e9-a55d-8cfe9aedb5bd)

```text
Artikel 1. De artikelen 1 tot 18 van het koninklijk besluit van 27 december 2007 tot uitvoering van de artikelen 400, 401, 403, 404 en 406 van het Wetboek van de inkomstenbelastingen 1992 en van artikel 30bis van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders worden opgeheven.
```

### withholding-registration-royal-decree-2012-08-03 p-c367fdfbff202daaca6c5b6c (cited by lk-c044a2d8-f4bc-48e9-a55d-8cfe9aedb5bd)

```text
Art. 2. Treden in werking op 1 september 2012 :
1° de artikelen 17, b), 18, 19 en 20 van de wet van 7 november 2011 houdende fiscale en diverse bepalingen;
2° dit besluit.
```

### withholding-registration-royal-decree-2012-08-03 p-b6889dbf5302aa332e107e09 (context by lk-c044a2d8-f4bc-48e9-a55d-8cfe9aedb5bd)

```text
Art. 3. Onze Minister bevoegd voor Financiën, Onze Minister bevoegd voor Sociale Zaken en Onze Minister bevoegd voor Werk zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
Gegeven te Châteauneuf-de-Grasse, 3 augustus 2012.
ALBERT
Van Koningswege :
De Vice-Eerste Minister en Minister van Financiën,
S. VANACKERE
De Vice-Eerste Minister en Minister van Sociale Zaken en Volksgezondheid,
Mevr. L. ONKELINX
De Minister van Werk,
Mevr. M. DE CONINCK
```

### royal-decree-2007-12-27 p-7fa6f334e70afbc44886ca3b (cited by lk-c044a2d8-f4bc-48e9-a55d-8cfe9aedb5bd)

```text
JUSTEL - Geconsolideerde wetgeving
http://www.ejustice.just.fgov.be/eli/besluit/2007/12/27/2007003609/justel
Dossiernummer : 2007-12-27/34
Titel
27 DECEMBER 2007. - Koninklijk besluit van 27 december 2007 tot uitvoering van het artikel 53 van het Wetboek
van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen en van de artikelen 12,
30bis en 30ter van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende
de maatschappelijke zekerheid der arbeiders en van artikel 6ter van de wet van 4 augustus 1996 betreffende het
welzijn van de werknemers bij de uitvoering van hun werk <Opschrift vervangen door <KB 2019-12-20/02, art.
14, 010; Inwerkingtreding : 01-01-2020>>
Situatie : De van kracht zijnde wijzigingen, gepubliceerd tot en met 12-02-2026, zijn verwerkt.
Bron : SOCIALE ZEKERHEID.FINANCIEN.WERKGELEGENHEID, ARBEID EN SOCIAAL OVERLEG.ECONOMIE, KMO,
MIDDENSTAND EN ENERGIE
Publicatie : Belgisch Staatsblad van 31-12-2007 bladzijde : 66272
Inwerkingtreding : 01-01-2008
Inhoudstafel
HOOFDSTUK I. [1 - Werkingssfeer van artikel 53, eerste lid, 1°, b, van het Wetboek van de minnelijke en
gedwongen invordering van fiscale en niet-fiscale schuldvorderingen en artikel 30ter van de wet van 27 juni 1969
tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der
arbeiders]1
```

### royal-decree-2007-12-27 p-495c6b70dee912579118c274 (context by lk-c044a2d8-f4bc-48e9-a55d-8cfe9aedb5bd)

```text
Art. 1
HOOFDSTUK II.
Afdeling 1.
```

### royal-decree-2007-12-27 p-a6ed944058d8be9e80fc7d9b (context by lk-c044a2d8-f4bc-48e9-a55d-8cfe9aedb5bd)

```text
Art. 42. Het koninklijk besluit van 26 december 1998 tot uitvoering van de artikelen 400, 401, 403, 404 en 406
van het Wetboek van de inkomstenbelastingen 1992 en van artikel 30bis van de wet van 27 juni 1969 tot
herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders,
wordt opgeheven.
HOOFDSTUK IX. - Inwerkingtreding.
```

### royal-decree-2007-12-27 p-0daa2fb36853f22c49081309 (cited by lk-c044a2d8-f4bc-48e9-a55d-8cfe9aedb5bd)

```text
Art. 43. Dit besluit treedt in werking op 1 januari 2008 met uitsluiting van de artikelen 2, § 5, 3, laatste lid, en 9, §
1, laatste lid, die slechts van toepassing zijn op de aanvragen die worden ingediend vanaf de datum van
oprichting van de centrale registratiecommissie als bedoeld in het genoemde artikel 9, § 1, laatste lid.
```

### royal-decree-2007-12-27 p-9c6eb27dab8ed6bcdf683428 (context by lk-c044a2d8-f4bc-48e9-a55d-8cfe9aedb5bd)

```text
Art. 44. Onze Minister die bevoegd is voor Financiën, Onze Minister die bevoegd is voor de Kruispuntbank van
Ondernemingen, Onze Minister die bevoegd is voor Sociale Zaken, Onze Minister die bevoegd is voor de
Ondernemingsloketten en Onze Minister die bevoegd is voor Werk zijn, ieder wat hem betreft, belast met de
uitvoering van dit besluit.
Pagina 9 van 9 Copyright Belgisch S taatsblad 18-02-2026
```

### royal-decree-2007-12-27 p-00fa098e91b0d57733c2e7e8 (context by lk-c044a2d8-f4bc-48e9-a55d-8cfe9aedb5bd)

```text
artikel 401, § 3, tweede lid, van het Wetboek van de inkomstenbelastingen 1992 en in artikel 30bis, § 2, elfde lid,
van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de
maatschappelijke zekerheid der arbeiders, tot en met de laatste dag van het trimester binnen hetwelk het in die
bepaling vermelde centraal informaticaplatform operationeel is geworden.
```

### royal-decree-2007-12-27 p-fba97f91f589c386c3b35389 (cited by lk-c044a2d8-f4bc-48e9-a55d-8cfe9aedb5bd)

```text
Art. 35. De beslissingen die zijn genomen in uitvoering van de bepalingen van het koninklijk besluit van 5 oktober
1978 tot uitvoering van de artikelen 400 tot 404 en van artikel 408, § 2, 2°, van het Wetboek van de
inkomstenbelastingen 1992 en van de artikelen 30bis en 30ter, § 9, 2°, van de wet van 27 juni 1969 tot
herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders,
en van het koninklijk besluit van 26 december 1998 tot uitvoering van de artikelen 400, 401, 403, 404 en 406 van
het Wetboek van de inkomstenbelastingen 1992 en van artikel 30bis van de wet van 27 juni 1969 tot herziening
van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, blijven geldig.
```

### royal-decree-2007-12-27 p-5edf25e72d2970eb0f0c7669 (context by lk-c044a2d8-f4bc-48e9-a55d-8cfe9aedb5bd)

```text
Art. 36. Tenzij de nieuwe regels voordeliger zijn voor de betrokken aannemer, worden de aanvragen tot
registratie en de verzoekschriften tot schrapping waarover op de datum van inwerkingtreding van dit besluit nog
geen definitieve beslissing is getroffen, verder behandeld volgens de regels die zijn opgenomen in het koninklijk
besluit van 26 december 1998 tot uitvoering van de artikelen 400, 401, 403, 404 en 406 van het Wetboek van
de inkomstenbelastingen 1992 en van artikel 30bis van de wet van 27 juni 1969 tot herziening van de besluitwet
van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.
```

### chamber-55-3697-010 p-3367abac23e995b395d3ab57 (cited by lk-e67804d1-3e1d-4dbc-bbc1-d842a7a70134)

```text
un burn-out par le passé, et six indépendants sur dix vijf zelfstandigen een burn-out had gehad, en dat zes op
ont continué à travailler après le déclenchement de de tien zelfstandigen was blijven werken nadat de burn-out
leur burn-out. Le projet de loi prévoit à l’article 80 une tot uiting was gekomen. Artikel 80 van het ontwerp van
répartition du budget alloué aux caisses d’assurances programmawet voorziet in de opsplitsing van het budget
sociales, qui est règlementé selon un montant fixe pour dat wordt toegekend aan de socialeverzekeringsfond-
chaque caisse et un montant variable en fonction du sen: een vast bedrag voor elk sociaalverzekeringsfonds
nombre d’indépendants affiliés à partir de 2026. Quel en een variabel bedrag per sociaalverzekeringsfonds
sera la proportion entre la partie fixe et la partie variable? naargelang van het aantal aangesloten zelfstandigen
vanaf 2026. Hoe zullen het vaste deel en het variabele
deel zich tot elkaar verhouden?
Mme Ellen Samyn (VB) indique qu’il est question, Mevrouw Ellen Samyn (VB) stelt dat in het vooront-
à l’article 66 de l’avant-projet, d’infliger une amende werp, art. 66, er sprake is van de invoering van een
maximale de 10.000 euros aux travailleurs indépendants maximumboete van 10.000 euro voor zelfstandigen en
et aux sociétés qui ne respecteront pas l’obligation de vennootschappen die de inhoudingsverplichting niet
retenue. Le Conseil d’État a observé à cet égard que naleven. De Raad van State gaf als opmerking dat dit
cela pourrait avoir pour conséquence que l’amende sera ervoor kan zorgen dat de boete in theorie lager ligt dan
théoriquement inférieure au montant dû, ce qui pourrait het verschuldigde bedrag, waardoor het voor vennoot-
inciter les sociétés et les travailleurs indépendants à opter schappen en zelfstandigen voordeliger zou kunnen zijn
à l’avance pour le régime plus avantageux de l’amende. om al bij voorbaat te opteren voor de boete. In het ontwerp
Le projet lui-même réduit ce montant à 2.223,14 euros. zelf wordt dit bedrag verlaagd naar 2.223,14 euro. Wat
```

### chamber-55-3697-010 p-9e3d1c47aa5313afa583b4d9 (context by lk-e67804d1-3e1d-4dbc-bbc1-d842a7a70134)

```text
Pour quelle raison? is de verklaring hiervoor?
En ce qui concerne l’obligation imposée aux travailleurs Wat de verplichting van de zelfstandige of vennoot om
indépendants ou aux associés d’introduire et d’actuali- de informatie in de KBO, via myEntreprise in te geven
ser les informations dans la BCE, via myEnterprise, le en up-to-date te houden, betreft, vraagt de VB-fractie
groupe VB demande que l’on accorde plus d’attention aux meer aandacht voor ondernemers die digitaal minder,
entrepreneurs qui maîtrisent moins les outils numériques, of zelfs digitaal ongeletterd zijn. Zal de overheid actie
voire sont numériquement analphabètes. Les pouvoirs ondernemen, eventueel via de socialezekerheidsfond-
publics prendront-ils des mesures, éventuellement par sen, opdat ook deze ondernemers de gegevens correct
l’intermédiaire des caisses de sécurité sociale, pour que kunnen invullen en herzien?
ces entrepreneurs puissent également remplir et réviser
correctement les données?
Mme Samyn fait observer que le Conseil d’État a Mevrouw Samyn merkt op dat de Raad van State een
ajouté une observation sur le pouvoir discrétionnaire opmerking toevoegde over de discretionaire bevoegdheid
des fonctionnaires. Ils déterminent en grande partie le van ambtenaren. Zij bepalen in grote mate de hoogte
montant, la décision de poursuivre ou non, la mesure van het bedrag, de beslissing om wel of niet te vervol-
dans laquelle des circonstances atténuantes sont prises gen, de mate waarin verzachtende omstandigheden
en compte ou non, etc. Cela semble augmenter le risque wel of niet meegenomen worden enzovoort. Dit lijkt de
de peines différentes pour des délits similaires. Le kans op wisselende straffen voor vergelijkbare feiten te
gouvernement va-t-il élaborer un cadre pour accroître verhogen. Zal de regering een kader uitwerken om de
l’uniformité? uniformiteit te verhogen?
```

### chamber-55-3697-010 p-110ad9d1ee03692425fae3d4 (cited by lk-e67804d1-3e1d-4dbc-bbc1-d842a7a70134)

```text
inningsprocedure wegens de hoge kosten daarvan.
En réponse à une question de Mme Samyn, le ministre Ter attentie van mevrouw Samyn deelt de minister
indique que c’est en réponse à une remarque du Conseil mee dat die boete in het ontwerp van programmawet
d’État sur l’avant-projet, qui soulignait la modicité de naar 10.000 euro wordt opgetrokken, als antwoord op
l’amende maximale de 2.500 euros, que cette amende een opmerking van de Raad van State over het vooront-
a été portée dans le projet à 10.000 euros. werp. Het Hof achtte het bedrag van de maximumboete
(2.500 euro) nogal laag.
Les indépendants et les entreprises actives dans les De zelfstandigen en de ondernemingen die in de
secteurs concernés seront informés de la mise en œuvre betrokken sectoren actief zijn, zullen via informatiecam-
de ces mesures par des campagnes d’information. pagnes over de tenuitvoerlegging van die maatregelen
worden geïnformeerd.
Concernant la prévention du burn-out, quatre mil- Voor het nieuwe beleid ter voorkoming van burn-outs
lions d’euros sont consacrés à cette nouvelle politique. wordt 4 miljoen euro uitgetrokken. Daarmee wil de minister
L’objectif est de permettre la détection et l’accompagne- zelfstandigen die aan de rand van een burn-out staan,
ment des indépendants au bord du burn-out, avant qu’ils kunnen opsporen en begeleiden voordat ze echt in een
ne tombent dans cette situation. La prévention apparaît burn-out belanden. Preventie lijkt in die context de beste
dans ce contexte comme le meilleur des investissements, investering, gelet op de gevolgen van burn-outs voor de
CHAMBRE 6 e S E S S I O N D E L A 55 e L É G I S L AT U R E 2023 2024 K A M E R • 6 e Z I T T I N G VA N D E 5 5 e Z I T T I N G S P E R I O D E
18 DOC 55 3697/010
lorsqu’on mesure les conséquences du burn-out chez les zelfstandigen. Naast de gevolgen voor de geestelijke
```

### chamber-55-3697-010 p-b1bdc8a7ecfefc702c02df03 (context by lk-e67804d1-3e1d-4dbc-bbc1-d842a7a70134)

```text
indépendants: au-delà des aspects de santé mentale, gezondheid kan een burn-out leiden tot faillissement,
le burn-out peut entraîner la faillite de l’indépendant, le ontslag van werknemers, onbetaalde facturen, belastin-
licenciement du personnel salarié, le non-paiement des gen en bijdragen enzovoort. De omvang en de impact
factures, des impôts et cotisations, etc. Il est difficile de van het verschijnsel vallen moeilijk te becijferen, maar
chiffrer l’ampleur et l’impact du phénomène, mais il ne zijn niet te onderschatten.
fait pas le sous-estimer.
Ce sont les caisses d’assurances sociales qui seront De socialeverzekeringsfondsen zullen de opdracht
chargées de fournir les services appropriés, et non les krijgen in een passende dienstverlening te voorzien; de
mutuelles, qui ont essentiellement un rôle de paiement. ziekenfondsen, waarvan de rol voornamelijk op het vlak
Il est entendu que l’INASTI est pour sa part chargé de van de uitbetalingen ligt, zullen daar niet mee worden
diffuser auprès des caisses les bonnes pratiques en belast. Het RSVZ zal wel worden belast met de versprei-
matière de prévention du burn-out. Rappelons que les ding van goede praktijken inzake burn-outpreventie bij
moyens de l’INASTI ont été revus à la hausse l’année de socialeverzekeringsfondsen. Er weze opgemerkt dat
dernière, ce qui devrait lui permettre d’assurer cette de middelen voor het RSVZ vorig jaar opwaarts werden
mission d’accompagnement. bijgesteld, waardoor het die begeleidingsopdracht zou
moeten kunnen verzekeren.
L’attribution de la partie variable de ce financement se In de toekomst zal de toekenning van het variabele
fera dans le futur sur la base d’une évaluation annuelle, deel van die financiering op basis van een jaarlijkse
dont les critères n’ont pas encore été fixés. La répar- evaluatie plaatsvinden. De criteria voor die evaluatie
tition précise entre la part fixe et la part variable de ce werden echter nog niet vastgelegd. Er werd nog geen
```

### chamber-55-3697-010 p-0ae6a0d12dcbaf57ba7e93ae (context by lk-e67804d1-3e1d-4dbc-bbc1-d842a7a70134)

```text
Il est heureux que le gouvernement se préoccupe Het is goed dat de regering aandacht heeft voor het
du bien-être mental des travailleurs indépendants, mentaal welzijn van zelfstandigen, maar werknemers,
mais les travailleurs salariés, les fonctionnaires et les ambtenaren en zelfstandigen zouden niet meer apart
travailleurs indépendants ne devraient plus être traités behandeld mogen worden. Het regeerakkoord voorzag
séparément. L’accord de gouvernement prévoyait une een harmonisering van de drie grote statuten. Het VB
harmonisation des trois grands statuts. Le VB plaide pleit voor een gelijkschakeling van de drie statuten.
CHAMBRE 6 e S E S S I O N D E L A 55 e L É G I S L AT U R E 2023 2024 K A M E R • 6 e Z I T T I N G VA N D E 5 5 e Z I T T I N G S P E R I O D E
DOC 55 3697/010 13
pour une égalisation des trois statuts. Il est heureux Het is goed dat er extra ingezet wordt op het mentaal
que des efforts supplémentaires soient faits pour le welzijn van ondernemers, maar deze doelgroep heeft
bien-être mental des entrepreneurs, mais ce groupe vooral nood aan een lastenverlaging, minder adminis-
cible a surtout besoin d’une réduction de ses charges, tratieve belasting en vooral meer zekerheid binnen het
d’une réduction de sa charge administrative et surtout ondernemerschap (op vlak van energie, justitie, etc.).
d’une plus grande sécurité au sein des entreprises (en
termes d’énergie, de justice, etc.).
Mme Samyn se demande si le gouvernement veut Mevrouw Samyn vraagt zich af of de regering op-
à nouveau imposer des charges administratives com- nieuw bijkomende administratieve lasten wil opleggen.
plémentaires, non pas pour les entrepreneurs, cette Deze keer niet voor de ondernemers zelf, maar voor
fois, mais pour les caisses d’assurance sociale. Elles de socialeverzekeringsfondsen. Zij moeten jaarlijks
devront en effet rédiger un rapport d’activité annuel et le een activiteitenverslag opmaken en bezorgen aan het
```

### chamber-55-3697-010 p-3c09272bc861a80994af26ef (cited by lk-e67804d1-3e1d-4dbc-bbc1-d842a7a70134)

```text
transmettre à l’INASTI. Quelle part des 4 millions d’euros RSVZ. Hoeveel van het bedrag van 4 miljoen euro zal
va-t-on utiliser pour couvrir les frais (personnel, espace, gebruikt worden om de kosten te dekken (personeel,
etc.) liés à cette obligation administrative? ruimte, etc.) om aan deze administratieve verplichting
te kunnen voldoen?
M. Christophe Bombled (MR) souhaite poser quelques De heer Christophe Bombled (MR) heeft een aantal
questions ponctuelles. specifieke vragen.
En matière de fraude sociale, qui est précisément Inzake sociale fraude: wie is daar allemaal bij betrok-
concerné et que se passe-t-il si un particulier s’adresse ken en wat gebeurt er wanneer een privépersoon een
à titre privé à une entreprise active dans le secteur de bedrijf in de bouwsector benadert? Moet die privépersoon
la construction? Le particulier doit-il vérifier en ligne online de status van het bedrijf controleren? Of is die
le statut de l’entreprise? Ou cette démarche est-elle stap louter iets voor bedrijven die een beroep doen op
strictement réservée aux entreprises qui font appel à andere bedrijven?
d’autres entreprises?
Qu’en est-il des copropriétés et des syndics, qui ont un Quid met de mede-eigendommen en het beheer
statut particulier? Ces copropriétés ne sont pas encore door de syndicus, die een bijzondere status hebben?
reconnues comme consommateurs finaux et en même Die mede-eigendommen worden nog niet erkend als
temps ce ne sont pas des entreprises au sens écono- eindgebruikers en tegelijkertijd zijn het geen bedrijven in
mique. Le projet précise qu’à défaut d’inscription, une de economische betekenis. Het ontwerp van program-
sanction est prévue et il revient à l’INASTI d’appliquer mawet bepaalt dat in het raam van een inbreuk op de
la sanction et de moduler le montant de l’amende en meldingsplicht wordt voorzien in een sanctie en dat het
```

### chamber-55-3697-010 p-e80713ba711c67a5f01ed69b (cited by lk-e67804d1-3e1d-4dbc-bbc1-d842a7a70134)

```text
fonction de certaines circonstances atténuantes. Est-ce RSVZ bij de vaststelling van het definitieve bedrag van
que ceci ne risque pas de créer de l’arbitraire en matière de geldboete rekening kan houden met verzachtende
de sanctions? omstandigheden. Dreigt zulks niet te leiden tot wille-
keurige sancties?
En ce qui concerne le bien-être au travail des indé- Inzake het welzijn op het werk van de zelfstandigen
pendants, les caisses d’assurances sociales seront les zullen de socialeverzekeringsfondsen de ontvangers
réceptacles des doléances de travailleurs indépendants zijn van de klachten van de zelfstandigen en zullen ze
et devront renvoyer ceux-ci vers des services d’aide hen moeten doorverwijzen naar gepaste hulpdiensten.
plus appropriés. Quels sont ces services? S’agit-il de Wat zijn dat voor diensten? Gaat het om interne dien-
services internes des caisses d’assurances sociale ou sten van de socialeverzekeringsfondsen of om externe
de services extérieures? Comment s’assurera-t-on de diensten? Hoe zal de kwaliteit van die diensten worden
la qualité de ces services? gewaarborgd?
Mme Tania De Jonge (Open Vld) insiste tout d’abord Mevrouw Tania De Jonge (Open Vld) benadrukt in
sur l’importance de poursuivre les efforts en matière eerste instantie dat de strijd tegen de sociale fraude
de lutte contre la fraude sociale, en particulier dans les moet verder gezet worden, zeker in de bouw- en de
secteurs de la construction et du nettoyage. schoonmaaksector.
CHAMBRE 6 e S E S S I O N D E L A 55 e L É G I S L AT U R E 2023 2024 K A M E R • 6 e Z I T T I N G VA N D E 5 5 e Z I T T I N G S P E R I O D E
14 DOC 55 3697/010
Les contrôles effectués par les services d’inspection Controles van de sociale inspectiediensten hebben
sociale ont mis au jour des constructions dans le cadre constructies blootgelegd waarbij mensen die eigenlijk
```

### chamber-55-3697-010 p-097f9b453c80f48f32e947f4 (context by lk-e67804d1-3e1d-4dbc-bbc1-d842a7a70134)

```text
desquelles des personnes qui travaillent en fait sous onder het gezag van een werkgever werken (en op wiens
l’autorité d’un employeur (dont la rémunération devrait loon dus werkgevers- en werknemersbijdragen betaald
être soumise à des cotisations patronales et des coti- zouden moeten worden) onder het statuut van (zelfstan-
sations personnelles) ont été occupées sous le statut dig) helper of werkend vennoot werden tewerkgesteld.
d’aidant (indépendant) ou d’associé actif. La fraude Sociale fraude is niet te aanvaarden. Ze is schadelijk
sociale est inacceptable. Elle nuit à la sécurité sociale, voor de sociale zekerheid, voor werkgevers die wel
aux employeurs qui se conforment aux règles et qui volgens de regels spelen, die oneerlijke concurrentie
font l’objet d’une concurrence déloyale, ainsi qu’aux erbij krijgen, en uiteindelijk ook voor de opdrachtgevers.
donneurs d’ordre.
Mme De Jonge et le groupe auquel elle appartient Mevrouw De Jonge en haar fractie staan 100 % ach-
souscrivent pleinement à ces mesures. Ces mesures ter deze maatregelen staan. Deze stappen zouden ook
s’inscriraient aussi dans le plan d’action contre la fraude passen in het actieplan sociale fraude dat ook met de
sociales qui a fait l’objet d’une concertation approfondie sociale partners in de bouw en de schoonmaaksector
et d’un accord avec les partenaires sociaux des secteurs werd overlegd en overeengekomen.
de la construction et du nettoyage.
Les mesures proposées s’inscrivent dans le cadre De hier voorgestelde maatregelen passen in een
d’une approche ciblée et intelligente. Lorsque les services gerichte en verstandige aanpak. Wanneer er door de
de contrôle constatent des dérives, il est tentant de se controlediensten wantoestanden worden vastgesteld
crisper et de limiter sensiblement la sous-traitance, ce is het verleidelijk om in een kramp te schieten en de
qui entrave le recours à des entreprises plus spécialisées onderaanneming sterk in te perken. De inzet van meer
```

### rsvz-withholding p-5f368046fac871b02eed15f9 (context by lk-e67804d1-3e1d-4dbc-bbc1-d842a7a70134)

```text
Webservice Inhoudingsplicht
Wil je de beslissingen over de inhoudingsplicht voor sociale schulden voor een reeks ondernemingen nagaan? Dan bestaat er een beveiligde webservice Billretainment. Met die webservice kan je ook de betalingen voorbereiden als er een inhouding op een factuur van toepassing is.
Meer informatie?
Mail dan naar mailbox-ecl-ori@rsvz-inasti.fgov.be.
```

### rsvz-withholding p-cad576cd9653848a9dc1675c (cited by lk-e67804d1-3e1d-4dbc-bbc1-d842a7a70134)

```text
Zijn er sancties als je de inhoudingsplicht niet naleeft?
Het RSVZ staat in voor het toezicht op de naleving van deze nieuwe verplichting.
Bij niet-naleving van de inhoudingsplicht, kan een administratieve geldboete van een bedrag dat gelijk is aan 15% van het totaalbedrag van de factuur opgelegd worden aan de opdrachtgever, aannemer of onderaannemer die de inhouding niet heeft toegepast op de factuur, met een plafond van 10.578,23 euro voor 2026 (jaarlijks te indexeren).
Deze boete kan er voor zorgen dat je onderneming in het rood verschijnt op de website www.checkinhoudingsplicht.be.
```

### rsvz-withholding p-58f81968a90bdee165ffc20f (context by lk-e67804d1-3e1d-4dbc-bbc1-d842a7a70134)

```text
Wat moet ik doen als mijn medecontractant al sociale schulden heeft bij de RSZ en/of fiscale schulden bij de FOD Financiën?
Een onderneming kan niet als schuldenaar van sociale schulden in het sociaal statuut van de zelfstandigen aangeduid worden, indien zij al gelijktijdig is aangeduid als schuldenaar van sociale schulden ten aanzien van de RSZ en/of de fondsen (PDOK/FBZB) en fiscale schulden bij de FOD Financiën.
Als er al een inhoudingsplicht verschuldigd is bij de RSZ en bij de FOD Financiën, dan zal de inhoudingsplicht in het sociaal statuut van de zelfstandigen niet toegepast worden. Je kan in dat geval het ingehouden bedrag van de factuur enkel overmaken aan de RSZ en aan de FOD Financiën.
Opgelet! Als je medecontractant niet langer in het rood verschijnt voor de inhoudingsplicht bij de RSZ en/of bij de FOD FIN, dan kan de inhoudingsplicht in het sociaal statuut van de zelfstandigen worden geactiveerd.
```

### pc124-rest-days-cao-binding-2023-01-08 p-6dbf8a6cb566fd52ddf2abdf (context by lk-f57c7b27-1a52-407c-95ed-b40401ed2c64)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
8 JANUARI 2023. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 10 februari 2022, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de arbeidsduurvermindering (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-rest-days-cao-binding-2023-01-08 p-2cd41ea6651679bd205a73b9 (cited by lk-f57c7b27-1a52-407c-95ed-b40401ed2c64)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 10 februari 2022, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de arbeidsduurvermindering.
```

### pc124-rest-days-cao-binding-2023-01-08 p-e3c7890ddb4115af8cd290cf (context by lk-f57c7b27-1a52-407c-95ed-b40401ed2c64)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 8 januari 2023.
FILIP
Van Koningswege :
De Minister van Werk,
P.-Y. DERMAGNE
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 10 februari 2022
Arbeidsduurvermindering (Overeenkomst geregistreerd op 24 mei 2022 onder het nummer 172954/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### pc124-rest-days-cao-binding-2023-01-08 p-58bdec29b8a4fd7e2f51dab1 (cited by lk-f57c7b27-1a52-407c-95ed-b40401ed2c64)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren en op de arbeiders die zij tewerkstellen.
In deze collectieve arbeidsovereenkomst verstaat men onder :
- "arbeiders" : de arbeiders en arbeidsters;
- "Constructiv" : het fonds voor bestaanszekerheid opgericht voor de sector van het bouwbedrijf (PC 124).
Deze collectieve arbeidsovereenkomst is eveneens van toepassing op de uitzendkrachten tewerkgesteld bij een onderneming bedoeld in het 1ste lid, en op het uitzendkantoor dat hen ter beschikking stelt.
HOOFDSTUK II. - Arbeidsduurvermindering
```

### pc124-rest-days-cao-binding-2023-01-08 p-558d216e861e8ce1106c92aa (context by lk-f57c7b27-1a52-407c-95ed-b40401ed2c64)

```text
Art. 2. Onverminderd het aantal rustdagen vastgesteld in toepassing van artikel 2 van het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren, hebben de bij artikel 1 bedoelde arbeiders recht op 6 rustdagen voor elk jaar in de periode 2023-2026.
Deze rustdagen moeten genomen worden op de volgende data :
Voor 2023 :
- Maandag 30 oktober 2023;
- Dinsdag 31 oktober 2023;
- Dinsdag 26 december 2023;
- Woensdag 27 december 2023;
- Donderdag 28 december 2023;
- Vrijdag 29 december 2023.
Voor 2024 :
- Maandag 23 december 2024;
- Dinsdag 24 december 2024;
- Donderdag 26 december 2024;
- Vrijdag 27 december 2024;
- Maandag 30 december 2024;
- Dinsdag 31 december 2024.
Voor 2025 :
- Dinsdag 23 december 2025;
- Woensdag 24 december 2025;
- Vrijdag 26 december 2025;
```

### pc124-rest-days-cao-binding-2023-01-08 p-a5301d39faeb2e6bc04fcb3a (context by lk-f57c7b27-1a52-407c-95ed-b40401ed2c64)

```text
Art. 4. De arbeiders die gedurende de bij artikel 2 bedoelde rustdagen worden tewerkgesteld, hebben recht op inhaalrust. Deze inhaalrustdagen moeten worden toegekend :
1° Binnen 7 maanden die volgen op de dag waarop arbeid werd verricht, in het geval de tewerkstelling is gebeurd in toepassing van artikel 3, 2de lid, 1° ;
2° Binnen 6 weken die volgen op de dag waarop arbeid werd verricht, in het geval de tewerkstelling is gebeurd in toepassing van artikel 3, 2de lid, 2° en 3°.
Bij beëindiging van de arbeidsovereenkomst, moet de werkgever het aantal niet-toegekende inhaalrustdagen vermelden op het bewijs van volledige werkloosheid C4.
```

### pc124-rest-days-cao-binding-2023-01-08 p-01a6df808098f09f4262bf61 (cited by lk-f57c7b27-1a52-407c-95ed-b40401ed2c64)

```text
Art. 5. § 1. De in artikel 2 bedoelde rustdagen schorsen de uitvoering van de arbeidsovereenkomst en geven recht op een dagelijkse forfaitaire vergoeding die gelijk is aan de werkloosheidsuitkering, vermeerderd met de aanvullende werkloosheidsuitkering die door Constructiv wordt toegekend.
```

### pc124-rest-days-cao-binding-2023-01-08 p-42f807f7a2d75532492c81a0 (cited by lk-f57c7b27-1a52-407c-95ed-b40401ed2c64)

```text
§ 2. Deze vergoeding valt ten laste van Constructiv en wordt betaald door de organisaties die deze collectieve arbeidsovereenkomst ondertekenen en door de patronale dienst bedoeld bij artikel 12 van de statuten van Constructiv, aan de arbeiders die op datum van de rustdag door een arbeidsovereenkomst gebonden zijn aan een bij artikel 1 bedoelde werkgever.
```

### pc124-rest-days-cao-binding-2023-01-08 p-72d14e79719655567263bf72 (cited by lk-f57c7b27-1a52-407c-95ed-b40401ed2c64)

```text
§ 3. In afwijking op § 2, heeft een arbeider recht op een vergoeding voor bepaalde rustdagen die zich situeren buiten de duurtijd van zijn arbeidsovereenkomst, op voorwaarde dat hij ontslagen is, behalve omwille van dringende redenen, door een werkgever bedoeld bij artikel 1 in de 60 dagen voorafgaand aan het begin van de hoofdperiode en dat hij nog volledig werkloos is bij het begin van de hoofdperiode.
Het recht op een vergoeding in toepassing van vorig lid geldt vanaf de eerste rustdag van de hoofdperiode tot en met de laatste rustdag toegekend voor het kalenderjaar waarin de arbeidsovereenkomst een einde heeft genomen.
De hoofdperiode bedoeld in deze paragraaf neemt een aanvang op 26 december 2023 in 2023, op 23 december 2024 in 2024, op 22 december 2025 in 2025 en op 21 december 2026 in 2026.
```

### pc124-rest-days-cao-binding-2023-01-08 p-297db637ccc0df0b8babec5b (cited by lk-f57c7b27-1a52-407c-95ed-b40401ed2c64)

```text
§ 4. Deze vergoeding wordt pro rata temporis toegekend aan de arbeiders die verbonden zijn geweest voor een bepaalde tijd van minstens 3 maanden en in volledige onvrijwillige werkloosheid zijn tijdens de periode van de rustdagen.
HOOFDSTUK III. - Bijzondere bepalingen
```

### pc124-rest-days-cao-binding-2023-01-08 p-7c740ec3080198cabd2441b1 (context by lk-f57c7b27-1a52-407c-95ed-b40401ed2c64)

```text
Art. 6. De patronale dienst bedoeld bij artikel 12 van de statuten van Constructiv is belast met de administratieve, boekhoudkundige en financiële organisatie van de verrichtingen welke voortvloeien uit de toepassing van deze collectieve arbeidsovereenkomst.
```

### pc124-rest-days-cao-binding-2023-01-08 p-342bb18537113dcc2fb44b32 (context by lk-f57c7b27-1a52-407c-95ed-b40401ed2c64)

```text
Art. 8. De opzeggingstermijn betekend door de werkgever wordt geschorst tijdens de rustdagen die krachtens deze collectieve arbeidsovereenkomst en het voormeld koninklijk besluit nr. 213 worden toegekend :
- In de periode van 3 januari 2023 tot en met 6 januari 2023;
- In de periode van 26 december 2023 tot en met 5 januari 2024;
- In de periode van 23 december 2024 tot en met 3 januari 2025;
- In de periode van 22 december 2025 tot en met 2 januari 2026;
- In de periode van 21 december 2026 tot en met 31 december 2026.
HOOFDSTUK IV. - Strijd tegen de sociale fraude
```

### pc124-rest-days-cao-binding-2023-01-08 p-07d9da8d6258c5e262f38e65 (cited by lk-f57c7b27-1a52-407c-95ed-b40401ed2c64)

```text
Art. 9. In afwijking op artikel 5 bepaalt dit hoofdstuk :
1° specifieke regels voor de berekening van de dagelijkse forfaitaire vergoeding voor de arbeiders die tijdens de referteperiode gedurende tenminste 75 dagen tijdelijk werkloos werden gesteld bij gebrek aan werk wegens economische oorzaken;
2° de modaliteiten van terugvordering van een forfaitair bedrag bij de werkgevers indien de arbeiders tijdens de referteperiode gedurende tenminste 50 dagen tijdelijk werkloos werden gesteld bij gebrek aan werk wegens economische oorzaken.
Afdeling 1. - Definities
```

### pc124-rest-days-cao-binding-2023-01-08 p-e695ef4865e27bd2e32724ae (context by lk-f57c7b27-1a52-407c-95ed-b40401ed2c64)

```text
Art. 10. Voor de toepassing van dit hoofdstuk wordt verstaan onder :
1° "Referteperiode" : voor de pro rata berekening van de vergoeding is de referteperiode, de periode van 4 kwartalen die voorafgaat aan het kwartaal waarin de hoofdperiode van de rustdagen een aanvang neemt. Voor de terugvordering bij de werkgever is de referteperiode het kalenderjaar waarvoor de rustdagen zijn toegekend;
2° "Gepresteerde dagen" : alle dagen die aangegeven zijn via de DmfA-aangifte verminderd met de rustdagen (code 12), de vakantiedagen (codes 2 en 3) en de dagen economische werkloosheid (code 71);
3° "Dagen economische werkloosheid" : de dagen die zijn aangegeven via de DmfA-aangifte onder code 71;
4° "Baremiek dagbedrag" : het dagbedrag dat volgens de barema's van Constructiv wordt toegekend aan de arbeider die minder dan 75 dagen economische werkloosheid kende in de referteperiode;
5° "Pro rata dagbedrag" : het dagbedrag voor de rustdagen berekend volgens de formule bepaald bij artikel 11.
Afdeling 2. - Berekeningsformule van de vergoeding voor de rustdagen
```

### pc124-rest-days-cao-binding-2023-01-08 p-ae09644461bf83570ee8fc84 (context by lk-f57c7b27-1a52-407c-95ed-b40401ed2c64)

```text
Art. 14. Indien de arbeider in de referteperiode bij meerdere werkgevers was tewerkgesteld, wordt er enkel overgegaan tot terugvordering bij die werkgever(s) bij wie er een overmatig gebruik van economische werkloosheid geweest is voor de betrokken arbeider in de referteperiode.
Er is een overmatig gebruik van economische werkloosheid in de zin van vorig lid wanneer het resultaat van de volgende formule groter of gelijk is aan 0,2185 :
Aantal dagen eco bij WG
Aantal dagen DmfA bij WG - vakantiedagen - rustdagen
Het terug te vorderen bedrag wordt als volgt berekend :
Aantal vergoede dagen 60 EUR x Aantal dagen eco bij WG/ Aantal dagen eco in referteperiode
HOOFDSTUK V. - Geldigheidsduur
```

### pc124-rest-days-cao-binding-2023-01-08 p-21bfdc48681caaa5b53b6484 (cited by lk-f57c7b27-1a52-407c-95ed-b40401ed2c64)

```text
Art. 15. Deze collectieve arbeidsovereenkomst wordt gesloten voor een bepaalde duur. Ze treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026.
Gezien om te worden gevoegd bij het koninklijk besluit van 8 januari 2023.
De Minister van Werk,
P.-Y. DERMAGNE
```

### pc124-rest-days-cao-binding-2023-01-08 p-49cec96c331f9804de8a421e (context by lk-f57c7b27-1a52-407c-95ed-b40401ed2c64)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2023-03-30&lg_txt=N&numac_search=2022034349 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 30 maart 2023
Naar boven
Algemene informatie
Gebruiksvoorwaarden
Nuttige links
FOD Justitie
Openbaar Ministerie
Rechtbanken en Hoven
Hof van Cassatie
Copyright © 2024 Belgische Federale Overheidsdiensten
```

### pc124-rest-days-cao-binding-2023-01-08 p-202b79592648a452fdb85218 (context by lk-f57c7b27-1a52-407c-95ed-b40401ed2c64)

```text
Art. 11. Als de arbeider tijdens de referteperiode minstens 75 dagen economisch werkloos werd gesteld, wordt het dagbedrag van de rustdagen pro rata berekend volgens de volgende formule :
Baremiek dagbedrag x Gepresteerde dagen in refererteperiode/229
Het pro rata dagbedrag kan niet lager zijn dan het bedrag van de werkloosheidsvergoeding die wordt toegekend aan een werknemer met gezinslast - code 59, dat geldig is op 1 oktober van het jaar waarin de hoofdperiode van de rustdagen een aanvang neemt. Indien het resultaat van de voormelde berekening kleiner is dan dit minimumbedrag, wordt een pro rata dagbedrag toegekend gelijk aan dit minimumbedrag.
Afdeling 3. - Terugvorderingsmodaliteiten van een forfaitair bedrag bij de werkgevers
```

### pc124-rest-days-cao-binding-2023-01-08 p-b1b22c0b2c2d435922c11db8 (cited by lk-f57c7b27-1a52-407c-95ed-b40401ed2c64)

```text
Art. 12. Indien de arbeider tijdens de referteperiode ten minste 50 dagen economische werkloosheid heeft gekend, vordert Constructiv bij de werkgevers een forfaitair bedrag van 60 EUR terug voor elke rustdag waarvoor de arbeider de vergoeding heeft ontvangen bedoeld bij artikel 5 en artikel 9 van deze collectieve arbeidsovereenkomst.
```

### pc124-rest-days-cao-binding-2023-01-08 p-7e81e4218f917906475b0f05 (context by lk-f57c7b27-1a52-407c-95ed-b40401ed2c64)

```text
Art. 13. Indien de arbeider in de referteperiode bij slechts één werkgever was tewerkgesteld, wordt bij deze werkgever het forfaitaire bedrag van 60 EUR teruggevorderd voor elke vergoede rustdag.
```

### programme-act-2026 p-b485fbe809305ad90009620b (context by lk-f887d4ab-8b6f-499d-8f86-9b56a3cb2d2f)

```text
Art. 114. Dit hoofdstuk treedt in werking op 1 juli 2026.
HOOFDSTUK 5. - Wijzigingen betreffende een toekomstigbestendige digitalisering van de sociale zekerheid
```

### programme-act-2026 p-cee52ea1793b1cc34be5cfd7 (cited by lk-f887d4ab-8b6f-499d-8f86-9b56a3cb2d2f)

```text
Art. 115. In de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, wordt een artikel 21/2 ingevoegd, luidende:
"Art. 21/2. Met ingang van 1 januari 2027 kan iedere werkgever, onverminderd de kwartaalaangifte in uitvoering van artikel 21, in ieder geval minstens maandelijks en uiterlijk de veertiende kalenderdag die volgt op de maand waarop de gegevensoverdracht betrekking heeft, de door de wet voorgeschreven loon- en prestatiegegevens die nodig zijn voor de toepassing van de sociale zekerheid overmaken aan de Rijksdienst voor Sociale Zekerheid door middel van een door deze Rijksdienst goedgekeurde elektronische techniek.
Met ingang van 1 januari 2028 wordt de in het eerste lid bedoelde gegevensoverdracht voor alle werkgevers verplicht.
De Koning kan de voorwaarden en nadere regels voor de in het eerste lid bedoelde gegevensoverdracht nader bepalen.".
```

### programme-act-2026 p-e04c0f424e46edc771aba694 (context by lk-f887d4ab-8b6f-499d-8f86-9b56a3cb2d2f)

```text
Art. 116. In dezelfde wet wordt een artikel 21/3 ingevoegd, luidende:
"Art. 21/3. Het aggregeren, op het niveau van de natuurlijke persoon, van loon- en prestatiegegevens verkregen van de werkgever die nodig zijn voor de toepassing van de sociale zekerheid geschiedt door de Rijksdienst van Sociale Zekerheid.
Het aggregeren van gegevens, op het niveau van de natuurlijke persoon, met andere dan in het eerste lid bedoelde gegevens die nodig zijn voor de toepassing van de sociale zekerheid geschiedt gezamenlijk door de openbare instellingen van sociale zekerheid die overeenkomstig de functionele opdeling bedoeld in artikel 9 van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid met de opslag van de betrokken gegevens zijn belast.".
```

### programme-act-2026 p-cfc52c943835123b853af944 (context by lk-f887d4ab-8b6f-499d-8f86-9b56a3cb2d2f)

```text
Art. 118. In artikel 30, eerste lid, van dezelfde wet, vervangen bij de wet van 25 januari 1999 en gewijzigd bij de wet van 20 juli 2015, worden de woorden "artikel 28, § 1bis" vervangen door de woorden "artikel 28, § 2".
```

### programme-act-2026 p-ee464e9f90ca7c80be3063c9 (cited by lk-f887d4ab-8b6f-499d-8f86-9b56a3cb2d2f)

```text
Art. 119. Dit hoofdstuk treedt in werking op 1 januari 2027, met uitzondering van:
1° artikel 116 dat in werking treedt op de tiende dag na de bekendmaking van deze wet in het Belgisch Staatsblad;
2° artikel 117 dat in werking treedt op 1 januari 2028.
HOOFDSTUK 6. - Forfaitaire bijdragevermindering voor vaste werknemers met een voltijdse arbeidsovereenkomst in de horeca
```

### programme-act-2026 p-33ce39f99bb9dde99583e5a2 (context by lk-f887d4ab-8b6f-499d-8f86-9b56a3cb2d2f)

```text
Art. 120. In titel IV, hoofdstuk 7, afdeling 3, van de programmawet (I) van 24 december 2002 wordt onderafdeling 9, die het artikel 353bis/8 bevat, ingevoegd bij de wet van 11 november 2013, opgeheven.
```

### chamber-doc-53-3053-001 p-b3e3b1b07124223c3d9b0dbe (context by lk-fecc17a0-d095-40b3-9f65-7e7f7a3a46d8)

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

### chamber-doc-53-3053-001 p-596d7e61f80c89d34267a9b5 (cited by lk-fecc17a0-d095-40b3-9f65-7e7f7a3a46d8)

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

### chamber-doc-53-3053-001 p-0d4d74c8993e02429c2204d9 (context by lk-fecc17a0-d095-40b3-9f65-7e7f7a3a46d8)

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

### chamber-doc-53-3053-001 p-cc27f317717809fc13be140b (context by lk-fecc17a0-d095-40b3-9f65-7e7f7a3a46d8)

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

### chamber-doc-53-3053-001 p-150f9ff797bfa72286c1f915 (cited by lk-fecc17a0-d095-40b3-9f65-7e7f7a3a46d8)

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

### chamber-doc-53-3053-001 p-cfa2ad2445171aeb55470c52 (cited by lk-fecc17a0-d095-40b3-9f65-7e7f7a3a46d8)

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

### chamber-doc-53-3053-001 p-229170abe6d900212e0498df (cited by lk-fecc17a0-d095-40b3-9f65-7e7f7a3a46d8)

```text
cela concerne des travaux à partir d’un montant de gaat om werken vanaf een bedrag van 800 000 euro.
800 000 euro.
```

### chamber-doc-53-3053-001 p-b358518c0823e9567c47da15 (context by lk-fecc17a0-d095-40b3-9f65-7e7f7a3a46d8)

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

### presence-registration-act-2013-12-08 p-f59ee867333ff716d23150f1 (context by lk-fecc17a0-d095-40b3-9f65-7e7f7a3a46d8)

```text
Art. 6. In hoofdstuk V van dezelfde wet, laatstelijk gewijzigd bij de wet van 6 mei 2009, wordt, na artikel 31, een afdeling 4 ingevoegd, luidende :
" Afdeling 4. Aanwezigheidsregistratiesysteem ".
```

### presence-registration-act-2013-12-08 p-88bbdde0e3f3c112b0180cd2 (cited by lk-fecc17a0-d095-40b3-9f65-7e7f7a3a46d8)

```text
Art. 7. In hoofdstuk V, afdeling 4, van dezelfde wet, ingevoegd bij artikel 6, wordt een artikel 31bis ingevoegd, luidende :
" Art. 31bis. § 1. Deze afdeling is van toepassing op :
1° de werkgevers bedoeld in artikel 2, § 1, en de daarmee gelijkgestelde personen die in de hoedanigheid van aannemer of onderaannemer activiteiten verrichten tijdens de uitvoering van de verwezenlijking van het bouwwerk;
2° de werknemers en de daarmee gelijkgestelde personen bedoeld in artikel 2, § 1, tweede lid, die opdrachten uitvoeren voor de in 1° bedoelde werkgevers;
3° de zelfstandigen die in de hoedanigheid van aannemer of onderaannemer activiteiten verrichten tijdens de uitvoering van de verwezenlijking van het bouwwerk;
4° de bouwdirectie belast met het ontwerp, zoals gedefinieerd in artikel 3, § 1, 8° ;
5° de bouwdirectie belast met de uitvoering, zoals gedefinieerd in artikel 3, § 1, 9° ;
6° de bouwdirectie belast met de controle op de uitvoering, zoals gedefinieerd in artikel 3, § 1, 10° ;
7° de coördinator inzake veiligheid en gezondheid tijdens de uitwerkingsfase van het ontwerp van het bouwwerk, zoals gedefinieerd in artikel 3, § 1, 12° ;
8° de coördinator inzake veiligheid en gezondheid tijdens de verwezenlijking van het bouwwerk, zoals gedefinieerd in artikel 3, § 1, 13°.
De aannemer die de aangifte moet doen met toepassing van artikel 30bis van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, wordt, voor de toepassing van deze afdeling, gelijkgesteld met de bouwdirectie belast met de uitvoering.
§ 2. Deze afdeling is van toepassing op de tijdelijke of mobiele bouwplaatsen waar werken worden uitgevoerd waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan 800.000 euro.
Voor de toepassing van deze afdeling wordt onder tijdelijke of mobiele bouwplaats verstaan : elke plaats waar de werken bedoeld in artikel 30bis, § 1, 1°, a) van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders worden uitgevoerd.
De Koning kan het bedrag bedoeld in het eerste lid wijzigen.".
```

### threshold-royal-decree-2016-02-15 p-1eb093d684096a70339ea3a0 (context by lk-fecc17a0-d095-40b3-9f65-7e7f7a3a46d8)

```text
Tekst
```

### threshold-royal-decree-2016-02-15 p-b867fd6f1e76d482cb9acb7a (cited by lk-fecc17a0-d095-40b3-9f65-7e7f7a3a46d8)

```text
Artikel 1. In artikel 31bis, § 2, eerste lid, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk, ingevoegd bij de wet van 8 december 2013, wordt het bedrag "800.000" vervangen door het bedrag "500.000".
```

### threshold-royal-decree-2016-02-15 p-08a77652cd60e6a4886c35ed (cited by lk-fecc17a0-d095-40b3-9f65-7e7f7a3a46d8)

```text
Art. 2. Dit besluit treedt in werking op 1 maart 2016.
```

### threshold-royal-decree-2016-02-15 p-d55820fbbd57755003e857b6 (context by lk-fecc17a0-d095-40b3-9f65-7e7f7a3a46d8)

```text
Art. 3. De minister bevoegd voor Werk en de minister bevoegd voor Sociale Zaken zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
```

