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
  "seconds": 13.1,
  "detail": "run by the remote factory executor at 5c6d7bce0d3a06f4c5e78dd56f4c8ebcbe383e82"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.4,
  "detail": "run by the remote factory executor at 5c6d7bce0d3a06f4c5e78dd56f4c8ebcbe383e82"
 }
]
```

## lk-00e1de7f-38af-4bc4-ac94-4a86dfe96053

- inputSha256: `ddbb708807a5033391b46d1b23833a15caa59603eb660154a5f67adc9591d7a4`
- dependencyDigests: `{}`
- passages: programme-act-2023-12-22/p-23d186a4b7dc169a2794c7f9 (context), programme-act-2023-12-22/p-b42e1df68b467648f98073f6 (cited), programme-act-2023-12-22/p-79932ee0d71129741260fe12 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-00e1de7f-38af-4bc4-ac94-4a86dfe96053","kind":"definition","title":"RSVZ withholding (art. 15/1 RD no. 38): 'works' are those of article 30bis, § 1, 1°, a) of the Act of 27 June 1969; principal, contractor and subcontractor are defined in article 15/1 itself","actor":{"text":"Principals (opdrachtgevers), contractors (aannemers) and subcontractors (onderaannemers) as defined for article 15/1 of Royal Decree no. 38 of 27 July 1967 on the social status of the self-employed.","evidenceIds":["e1","e2"]},"action":{"text":"Article 65 inserts article 15/1, whose scope is 'works' within the meaning of article 30bis, paragraph 1, 1°, a), of the Law of 27 June 1969; a principal is anyone ordering works for a price; a contractor is anyone undertaking works for a principal for a price and every subcontractor relative to subsequent subcontractors; a subcontractor is anyone undertaking for a price, directly or indirectly, at any stage, all or part of the contractor's work, or making workers available for it.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The scope may be extended to self-employed persons in other sectors after advice of the High Council for the Self-Employed and SMEs, given within four months of the minister's request.","evidenceIds":["e3"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Evidence is the archived Dutch consolidated eJustice text of the Programme Act of 22 December 2023 (NUMAC 2023048600, published 29 December 2023, text updated to 2 July 2026). It shows the amending article as enacted, not the current consolidated wording of the amended instrument; check later amendments of Royal Decree no. 38 (or the Code of Economic Law) and the French text in the Belgian Official Gazette.","Cross-check 2026-12-08: social-security-act-1969 art. 30bis, § 1, 1°, a) (passage p-e912ae67d2080c9e4ec2ce1c) defines works as the activities in art. 20, § 2 of VAT royal decree no. 1 and the delivery of ready-mix concrete (with listed exclusions); vat-royal-decree-1-art-20 art. 20, § 2, 3° (p-832fa2b5680f41fcc33433a2) includes attaching, placing, repairing, maintaining and cleaning the goods listed there, so certain cleaning works fall within the definition. The Report to the King of royal-decree-2024-07-17 (p-6103db8a5140ebf49e5a18b8) describes the art. 15/1 duty as applying to the construction and cleaning sectors. No royal decree extending art. 15/1 to other sectors was found in the archive.","Preparatory works reportedly present the measure as targeting construction and cleaning (see the chamber-55-3697-010 propositions); the enacted text in this archive defines scope only by reference to article 30bis works and an extension power. Whether cleaning or other sectors were added later by royal decree is not verified.","Cross-check 2026-12-08: royal-decree-38-1967 (Justel consolidation to amendments published by 1 June 2026, copy dated 9 June 2026) art. 15/1, § 1 (passage p-2568cc1f49a6be9966f4b97e) keeps the same definitions after the Programme Act of 30 May 2026, which amended only §§ 4-6. Current force not certified.","Cross-check 2026-12-08: dlpa-withholding-self-employed-2026-10-01 (p-a1c29d4f3fec3af9eb3cc400) and securex-withholding-construction-cleaning-faq (p-ec2e3a49263535ba004866b3, p-efbb8b8c6e87af22d15b5728), both private-sector commentary and not law, describe the RSVZ withholding as applying to construction and cleaning (immovable works); DLPA adds that it binds every professional principal whatever its own sector, but not private principals having immovable works done exclusively for private purposes. This agrees with the RSVZ guidance and with royal-decree-38-1967 art. 15/1, § 7 (p-d12402609870d65fa559f543); neither source shows a royal decree extending art. 15/1 to other sectors.","Cross-check 2026-12-08: liantis-rsvz-withholding (guidance, not law; p-42e1640fab4bce60885bc4d4, p-ad29a8559e24bac338d3da2c) says the duty applies to every professional principal, also outside construction and cleaning, that has immovable works done by a (sub)contractor from those sectors (examples: a baker renovating its workshop; a builder using a tiler as subcontractor). oeccbb-inasti-withholding-2026-10-26 (guidance, not law; p-75f10bc3b4dd2d61f26c94d2, p-1e06bbb795c55c921178d249) says art. 15/1 takes its works from art. 30bis, § 1, 1°, a) of the Act of 27 June 1969; INASTI's activity list is non-exhaustive and the activity actually invoiced decides, not the supplier's KBO activity code (INASTI treats garden maintenance as excluded landscaping, but earthworks, demolition, terrace laying and in principle solar panel installation as included, and architects' or developers' intellectual services as excluded unless they carry out works themselves); the duty repeats at every level of the chain; and only a natural person having works done for strictly private purposes is excluded, never a legal person such as a non-profit association or a holding company. This matches royal-decree-38-1967 art. 15/1, §§ 1 and 7 (p-2568cc1f49a6be9966f4b97e, p-d12402609870d65fa559f543). Liantis frames scope by the contractor's sector, whereas the law text and OECCBB frame it by the works; the borderline examples are INASTI's administrative reading, not law.","Cross-check 2026-12-08: chamber-dossier-56k1378-programme-act-2026 (Chamber procedure page, not law; p-906b1be9578167fef9fab092) records the bill as DOC 56K1378/001, filed 23 February 2026, adopted by the Chamber on 28 May 2026, the Act dated 30 May 2026 and published in the Belgian Official Gazette of 1 June 2026 (no. 119). The dossier page lists documents and dates only; it does not show the content or numbering of the articles as enacted.","Cross-check 2026-12-08: rsz-catena-chain-declaration-faq (RSZ guidance, not law; p-85f26ca7ca897d3fea272a0f, p-b6db50a680cb8d09b84670a7) takes 'targeted works' to be the works within arts. 30bis and 30ter of the Act of 27 June 1969 and treats cleaning of immovable property covered by the Programme Act of 26 December 2022 as works in immovable state to be declared under art. 30bis. This concerns the declaration of works, not the RSVZ withholding; it is consistent with, but does not settle, the reading that such cleaning falls within art. 30bis, § 1, 1°, a).","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from programme-act-2023-12-22 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"programme-act-2023-12-22","passageId":"p-b42e1df68b467648f98073f6","quote":"Art. 65. In hoofdstuk II van het koninklijk besluit nr. 38 van 27 juli 1967 houdende inrichting van het sociaal statuut der zelfstandigen wordt een artikel 15/1 ingevoegd, luidende:\n\"Art. 15/1. § 1. Voor de toepassing van dit artikel wordt verstaan onder:\n1° werken: de werkzaamheden bedoeld in artikel 30bis, § 1, 1°, a), van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;"},{"id":"e2","sourceId":"programme-act-2023-12-22","passageId":"p-b42e1df68b467648f98073f6","quote":"2° opdrachtgever: eenieder die opdracht geeft om tegen een prijs werken uit te voeren of te laten uitvoeren;\n3° aannemer:\n- eenieder die er zich toe verbindt om tegen een prijs voor een opdrachtgever werken uit te voeren of te laten uitvoeren;\n- iedere onderaannemer ten overstaan van de na hem komende onderaannemers;\n4° onderaannemer: eenieder die er zich toe verbindt, hetzij rechtstreeks, hetzij onrechtstreeks, in welk stadium ook, tegen een prijs het aan de aannemer toevertrouwde werk of een onderdeel ervan, uit te voeren of te laten uitvoeren of daartoe werknemers ter beschikking te stellen;"},{"id":"e3","sourceId":"programme-act-2023-12-22","passageId":"p-b42e1df68b467648f98073f6","quote":"Het toepassingsgebied kan worden uitgebreid tot zelfstandigen die activiteiten uitoefenen in andere sectoren, na het advies te hebben ingewonnen van de Hoge Raad voor de Zelfstandigen en de K.M.O., die zijn advies uitbrengt na raadpleging van de betrokken sectoren en beroepen en als er een bestaat, de beroepsorde die of het beroepsinstituut dat voor het betrokken beroep door de wet is aangesteld. Het advies wordt gegeven binnen vier maanden nadat het verzoek werd gedaan door de minister bevoegd voor het sociaal statuut der zelfstandigen."}]}
```

## lk-0bf95f62-8143-420e-9109-e76652bd6e80

- inputSha256: `e1624b2db5f28f3f6b6848d330d57d50bb40ecc6a0a7a74f9a1bc29b85c84903`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-a/p-27888d2c0a0489815e29e4f5 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-cebd4326e27a88f31b4785d2 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-dc569a3834620489a02da508 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-678ef1314d89a07e1761b99f (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-13894706699c67e8ae12d0c3 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-24a1683fb97071a42659221f (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-62a424969c50b5880c737b80 (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-3a91be3ac39eb5894fabed00 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-4a9e5ea5e179cd4bc81ce6b5 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-c2c0ae38e398888d86f59aae (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-0da968be700c53621d3c56b2 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-413664857022c437399ab350 (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-79954457e6b2d80951e2e9bf (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-c2885f53596d5e439543c582 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-98757d8e8c1759f5d686f794 (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-690f3e0d762ca1fef3c8bb73 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-3874b65e820b4486bed8247a (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-5b2d817a0ef729f2b1a03ed0 (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-d7cb1aed208936c2a13a36d8 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), fps-employment-posting-sheet-pc124-nl/p-abc0e522e4ff09306949a46f (context), fps-employment-posting-sheet-pc124-nl/p-39d0db25e4bf88ea0d5e4fd7 (cited), fps-employment-posting-sheet-pc124-nl/p-4b35eaa6cf1e59a5b51d03f4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-0bf95f62-8143-420e-9109-e76652bd6e80","kind":"obligation","title":"PC 124 board and lodging when daily return home is impossible","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-cebd4326e27a88f31b4785d2","quote":"Wanneer de arbeider werkzaam is op een werkplaats die zo ver van zijn woonplaats verwijderd is, dat hi] onmogelijk dagelijks naar huis kan terugkeren, moet de werkgever hem naar behoren kost en huisvesting verstrekken."},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-dc569a3834620489a02da508","quote":"Art. 32. De werkgever kan zich door uitkering van een vergoeding voor kost en huisvesting per werkdag, van de verplichting voorzien bij artikel 31 kwijten."},{"id":"e3","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-24a1683fb97071a42659221f","quote":"Art. 4. Wanneer de arbeider werkzaam is op een werkplaats die zo"},{"id":"e4","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-62a424969c50b5880c737b80","quote":"Art. 5. De werkgever kan zich door uitkering van een vergoeding"},{"id":"e5","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-c2c0ae38e398888d86f59aae","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e6","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-413664857022c437399ab350","quote":"MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD 23725"},{"id":"e7","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-98757d8e8c1759f5d686f794","quote":"onder het nummer 123026/CO/124)"},{"id":"e8","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-5b2d817a0ef729f2b1a03ed0","quote":"1 juli 2014 en vervangt de hoofdstukken XI, XIV, XVI en XVII van de"},{"id":"e9","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-5b2d817a0ef729f2b1a03ed0","quote":"Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat"},{"id":"e10","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e11","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e12","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-62a424969c50b5880c737b80","quote":"De vergoedingen geldig vanaf 1 juli 2014 bedragen :"},{"id":"e13","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-62a424969c50b5880c737b80","quote":"- huisvestingsvergoeding : 12,47 EUR;"},{"id":"e14","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-62a424969c50b5880c737b80","quote":"- kostvergoeding : 26,11 EUR."},{"id":"e15","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-62a424969c50b5880c737b80","quote":"Deze bedragen worden bij het begin van elk kwartaal aangepast aan"},{"id":"e16","sourceId":"fps-employment-posting-sheet-pc124-nl","passageId":"p-39d0db25e4bf88ea0d5e4fd7","quote":"CAO van 12 juni 2014 (123026)"},{"id":"e17","sourceId":"fps-employment-posting-sheet-pc124-nl","passageId":"p-39d0db25e4bf88ea0d5e4fd7","quote":"Geïndexeerde huisvestingsvergoeding: 16,95 EUR (10/2026)\nGeïndexeerde kostvergoeding: 35,48 EUR (10/2026)"}],"actor":{"text":"PC 124 employer of a worker working at a site so far from home that daily return is impossible.","evidenceIds":["e1","e3"]},"action":{"text":"Must provide proper board and lodging, or may instead pay a board and lodging allowance per working day.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Daily return home is impossible because of the distance.","evidenceIds":["e1","e3"]}],"timing":[{"text":"Arts. 31-32 of the agreement of 13 October 2011 (chapter XVI) applied until 30 June 2014. From 1 July 2014 art. 8 of the PC 124 agreement of 12 June 2014 on various working conditions (123026/CO/124, indefinite duration) replaces chapters XI, XIV, XVI and XVII of the 2011 agreement, and arts. 4 and 5 of the 2014 agreement repeat the duty to provide proper board and lodging when daily return home is impossible and the option to pay a per-working-day allowance instead. That agreement was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 29 April 2015), which reproduces it as its annex; under art. 32 of the Act of 5 December 1968 the decree takes effect from the agreement's entry into force but never more than one year before its publication, so from 1 July 2014.","evidenceIds":["e3","e4","e5","e6","e7","e8","e9","e10","e11"]}],"quantities":[{"text":"Allowance instead of board and lodging (art. 5 of 123026/CO/124): from 1 July 2014 lodging allowance EUR 12.47 and board allowance EUR 26.11 per working day as base amounts, adjusted at the start of each quarter to the consumer price index; the full indexation rule (starting index 100.355, steps of EUR 0.02 and EUR 0.05) is recorded in lk-a82a0bfb-4ea3-432e-b293-e200488e98bd. Indexed amounts for October 2026 according to the FPS Employment posting sheet for PC 124 (Dutch version, last changed 13 October 2026; guidance, not law): lodging EUR 16.95 and board EUR 35.48 per working day; they were not recomputed from the index figures.","evidenceIds":["e12","e13","e14","e15","e16","e17"]}],"limitations":["Archived Belgisch Staatsblad text of the royal decree of 20 September 2012 making binding the PC 124 collective agreement of 13 October 2011 on working conditions (in force 1 January 2011, indefinite duration per Art. 35). Chapter XVI (arts. 31-32) was replaced from 1 July 2014 by arts. 4-5 of agreement 123026/CO/124, which repeat the rule (see timing).","The archived text contains an OCR defect ('hi]' for 'hij'). 'Impossible' is not quantified.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule.","Follow-up 2026-12-09 [wording corrected 2026-12-11: the 2011 text is history from 1 July 2014 and arts. 4 and 5 of agreement 123026/CO/124 carry the same rule now; see timing]: The FPS Employment posting sheet for PC 124 (guidance, EN and FR, latest modification 13/10/2026, passages p-c4d553fb5bbca9df40fa5cb1, p-39503ec3858501d21cafc093, p-c159ab0b42f9f54164fee580; FR p-ac99cfdccdfe9ea8d0499e3b, p-1eff2d88249700b155883a44) gives board and lodging under a PC 124 agreement of 12 June 2014 (123026/CO/124), in force 1 July 2014 for an indefinite period, made binding, according to the sheet, by royal decree of 21 April 2015 (Gazette 8 May 2015). [Corrected 2026-12-10: the agreement and its binding decree are now archived; it replaced chapter XVI, and the decree is of 10 April 2015, Gazette 29 April 2015.] The current rule as the sheet gives it is lk-d942da52-c3f2-494c-b5a4-cb5241019c29 (guidance); for posted workers see lk-506b6c2c-6180-44c1-8489-fe60bf28ba48. As summarised by the sheet, arts. 4 and 5 of the 2014 agreement keep the same rule: proper board and lodging when daily return home is impossible, or a daily allowance instead.","Update 2026-12-10: the PC 124 agreement of 12 June 2014 on various working conditions (123026/CO/124) is archived as pc124-cao-2014-06-12-board-lodging and was read. Its art. 8 puts it in force on 1 July 2014 and replaces chapters 11, 14, 16 and 17 of the agreement of 13 October 2011 (protective clothing, tools, board and lodging, medical selection and tachograph). Board and lodging is chapter 16 (arts. 31-32). Arts. 4 and 5 of the 2014 agreement repeat this rule in the same words, so the 2011 text recorded here is history from 1 July 2014; its binding royal decree is now archived (see the follow-up of 2026-12-10).","Follow-up 2026-12-10: the royal decree of 10 April 2015 making agreement 123026/CO/124 generally binding is now archived as pc124-cao-binding-2015-04-10-working-conditions-123026 (Gazette of 29 April 2015, pages 23725 to 23728, French and Dutch in two columns) and was read; a timing entry quoting it and art. 32 of the Act of 5 December 1968 was added, and arts. 4 and 5 of the annexed text (evidence from the Gazette) were added to the actor, action and condition. This replaces the earlier statements that the 2014 agreement or its binding decree was not archived or not checked. The decree date and Gazette date in the FPS Employment posting sheet (guidance: royal decree of 21 April 2015, Gazette 8 May 2015) are wrong; the Gazette shows 10 April 2015 and 29 April 2015. The start of general binding force (1 July 2014) follows from applying art. 32 to the dates in the decree and the agreement. The only later amendment of 123026 seen in the archive is the agreement of 30 September 2019 (155211/CO/124, printed on the first page of pc124-cao-binding-2020-03-06-worker-categories-155214, passage p-96e003066a128ab2a4de4261), which adds a chapter Vbis (code 95 driver training costs borne by the employer, from 1 September 2019) and changes nothing else; amendments after 2019 were not searched for.","LR5 improvement 2026-12-11: stale notes corrected (no claim changed). The 2026-12-09 follow-up no longer says the rule is 'probably historical; do not use as the current rule', and the 2026-12-10 update no longer says the follow-up calls board and lodging chapter 14: the timing entry establishes from the archived royal decree of 10 April 2015 that arts. 4 and 5 of 123026/CO/124 carry the same rule from 1 July 2014; amendments after 2019 were not searched for.","LR5 improvement 2026-12-11: added a quantity with the art. 5 base amounts of 123026/CO/124 (EUR 12.47 lodging, EUR 26.11 board per working day from 1 July 2014) and the quarterly indexation, cross-referring to lk-a82a0bfb-4ea3-432e-b293-e200488e98bd for the full rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-179d1210-1833-41c0-93fc-18dbdd395a41

- inputSha256: `31516b29fad00686011fb6c7de3684a8d8b406c7008146973ffd5239bddb0186`
- dependencyDigests: `{}`
- passages: royal-decree-2014-02-11/p-0b0c73c734c4188d398d4119 (context), royal-decree-2014-02-11/p-85048cb9293701581ed907fe (cited), royal-decree-2014-02-11/p-824bdc24b496b64eb80dec5e (context), checkinatwork-amendment-royal-decree-2026-09-16/p-e13d5c7e2ad47ec29a7c9659 (context), checkinatwork-amendment-royal-decree-2026-09-16/p-d5b36c8d95586fed9cdd8a1f (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-58a882a36626cf89fd8e3060 (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-98b23182f24e79625c7b15d8 (context), rsz-checkinatwork-portal/p-09f1c32cefff2cab45e67547 (context), rsz-checkinatwork-portal/p-acdc708404197f2bf4df9764 (cited), rsz-checkinatwork-portal/p-28b27154dc40c3df74ea3f01 (context), rsz-ciao-employer-page/p-c43acfdf6305fef06f305ec1 (context), rsz-ciao-employer-page/p-0641e6d451465f0caf204963 (cited), rsz-ciao-employer-page/p-1bf8629313e90e92cfb2937d (context), beswic-check-out-at-work-2026-10-09/p-2dba88609328825894a05e79 (context), beswic-check-out-at-work-2026-10-09/p-b278fda4a3de262f73aafe01 (cited), beswic-check-out-at-work-2026-10-09/p-04779ecbd71dc9f6868c6033 (context), rsz-checkinatwork-rest-user-guide-1-4/p-4717a5e587848c87d19fb144 (context), rsz-checkinatwork-rest-user-guide-1-4/p-eefa8d21888b7ebcdd0a1e58 (cited), rsz-checkinatwork-rest-user-guide-1-4/p-7d46518d74d570e5539cca33 (context), rsz-checkinatwork-rest-user-guide-1-4/p-c8d11dd9ba88f9340595c091 (context), rsz-checkinatwork-rest-user-guide-1-4/p-eddac79f3e0d35030fcc88b6 (cited), rsz-checkinatwork-rest-user-guide-1-4/p-dbd65c389457370263d6b869 (context), rsz-checkinatwork-rest-user-guide-1-4/p-a963f7f824dae890095d9816 (context), rsz-checkinatwork-rest-user-guide-1-4/p-1926ae2ebd268f41dcf50512 (cited), rsz-checkinatwork-rest-user-guide-1-4/p-8f50e2c9980143797eee9e2d (context), rsz-checkinatwork-rest-user-guide-1-4/p-8570e9f1a7a71062027cf3ef (cited), rsz-checkinatwork-rest-user-guide-1-4/p-10ac2734eda6b523211c7270 (context), rsz-checkinatwork-procedures-v5/p-9261597446c6e84e22dc01ae (cited), rsz-checkinatwork-procedures-v5/p-b76043a35b1691c05c290d6d (cited), rsz-checkinatwork-procedures-v5/p-247a43fafc1c1c262ba9acf9 (cited), rsz-checkinatwork-procedures-v5/p-7844157eba2b4cd8fa7607ba (context)

```json
{"schemaVersion":"1.1.0","id":"lk-179d1210-1833-41c0-93fc-18dbdd395a41","kind":"deadline","title":"Royal decree 11 February 2014 art. 11: equivalence guarantees for another automatic registration method","jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"royal-decree-2014-02-11","passageId":"p-85048cb9293701581ed907fe","quote":"garanderen de gelijkwaardigheid met de registraties uitgevoerd met een registratieapparaat op de arbeidsplaats"},{"id":"e2","sourceId":"royal-decree-2014-02-11","passageId":"p-85048cb9293701581ed907fe","quote":"ze worden uitgevoerd via beveiligde applicaties die de voorafgaande identificatie vereisen"},{"id":"e3","sourceId":"royal-decree-2014-02-11","passageId":"p-85048cb9293701581ed907fe","quote":"ze behelzen identieke gegevens als die beschreven in de artikelen 7 en 8;"},{"id":"e4","sourceId":"royal-decree-2014-02-11","passageId":"p-85048cb9293701581ed907fe","quote":"ze worden uitgevoerd uiterlijk op de dag zelf van de aanwezigheid en dienen te gebeuren uiterlijk op het tijdstip waarop de betrokkene de arbeidsplaats betreedt."},{"id":"e5","sourceId":"royal-decree-2014-02-11","passageId":"p-85048cb9293701581ed907fe","quote":"Ze dienen het voorwerp te hebben uitgemaakt van een positief ontvangstbewijs;"},{"id":"e6","sourceId":"royal-decree-2014-02-11","passageId":"p-85048cb9293701581ed907fe","quote":"ze worden onmiddellijk geregistreerd in de gegevensbank bedoeld in artikel 1;"},{"id":"e7","sourceId":"royal-decree-2014-02-11","passageId":"p-85048cb9293701581ed907fe","quote":"ze zijn onderworpen aan dezelfde controles inzake vorm en samenhang;"},{"id":"e8","sourceId":"royal-decree-2014-02-11","passageId":"p-85048cb9293701581ed907fe","quote":"ze worden gelinkt aan de identiteit van een geauthentificeerde verzender."},{"id":"e9","sourceId":"royal-decree-2014-02-11","passageId":"p-85048cb9293701581ed907fe","quote":"beschreven tijdstempel aan met de effectieve aanwezigheidsdag(en);"},{"id":"e10","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-d5b36c8d95586fed9cdd8a1f","quote":"Art. 7. In artikel 11 van hetzelfde besluit wordt de bepaling onder 5"},{"id":"e11","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-d5b36c8d95586fed9cdd8a1f","quote":"opgeheven."},{"id":"e12","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-58a882a36626cf89fd8e3060","quote":"Art. 8. Treden in werking op 1 januari 2027:"},{"id":"e13","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-58a882a36626cf89fd8e3060","quote":"dit besluit."},{"id":"e14","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"De registratie moet dagelijks gebeuren"},{"id":"e15","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"de persoon die de werken uitvoert aan het werk gaat."},{"id":"e16","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"zal de registratieverplichting pas in werking treden op 1 april 2027."},{"id":"e17","sourceId":"rsz-ciao-employer-page","passageId":"p-0641e6d451465f0caf204963","quote":"De registratie kan niet op voorhand gebeuren."},{"id":"e18","sourceId":"beswic-check-out-at-work-2026-10-09","passageId":"p-b278fda4a3de262f73aafe01","quote":"Daarnaast wijzigt de Programmawet een fundamenteel uitgangspunt van het bestaande systeem: de registratie moet voortaan in real time door de betrokken persoon zelf worden uitgevoerd op de arbeidsplaats."},{"id":"e19","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-eefa8d21888b7ebcdd0a1e58","quote":"(/presenceRegistrations/registerInBulk)"},{"id":"e20","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-eefa8d21888b7ebcdd0a1e58","quote":"createdPresenceRegistration: deze eigenschap beschrijft de gecreëerde"},{"id":"e21","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-eefa8d21888b7ebcdd0a1e58","quote":"notCreatedPresenceRegistration: als deze eigenschap niet leeg is, geeft dit aan dat"},{"id":"e22","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-eddac79f3e0d35030fcc88b6","quote":"Na registratie krijgt elke aanwezigheidsregistratie onmiddellijk een geldigheidsstatus toegekend."},{"id":"e23","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-eddac79f3e0d35030fcc88b6","quote":"aanwezigheidsregistratie werd geweigerd. De registratie blijft geldig en kan geraadpleegd"},{"id":"e24","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-1926ae2ebd268f41dcf50512","quote":"de registraties moeten in real time plaatsvinden; registraties met"},{"id":"e25","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-1926ae2ebd268f41dcf50512","quote":"een vertraging van meer dan 10 minuten worden niet aanvaard."},{"id":"e26","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-8570e9f1a7a71062027cf3ef","quote":"CIAO_32 Termijn voor ontvangst van de registratie"},{"id":"e27","sourceId":"rsz-checkinatwork-procedures-v5","passageId":"p-9261597446c6e84e22dc01ae","quote":"Onderstaande procedures geven weer wat ondernemingen moeten doen bij de volgende situaties:"},{"id":"e28","sourceId":"rsz-checkinatwork-procedures-v5","passageId":"p-b76043a35b1691c05c290d6d","quote":"Probeer om uw medewerkers de registratie via een ander kanaal in orde te laten brengen"},{"id":"e29","sourceId":"rsz-checkinatwork-procedures-v5","passageId":"p-247a43fafc1c1c262ba9acf9","quote":"vrijgesteld van de verplichting om op dat moment aanwezigheden te registreren."},{"id":"e30","sourceId":"rsz-checkinatwork-procedures-v5","passageId":"p-247a43fafc1c1c262ba9acf9","quote":"die u inroept om geen aanwezigheden te laten registreren kan eventueel geverifieerd"},{"id":"e31","sourceId":"rsz-checkinatwork-procedures-v5","passageId":"p-247a43fafc1c1c262ba9acf9","quote":"medewerkers zich bij het eerstvolgende registratiemoment (begin of einde van het werk)"},{"id":"e32","sourceId":"rsz-checkinatwork-procedures-v5","passageId":"p-247a43fafc1c1c262ba9acf9","quote":"In dat geval is er geen aanwezigheidsregistratie gebeurd. Deze situatie kan niet rechtgezet"},{"id":"e33","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"Check in and out at work voor werken in onroerende staat vanaf 1 april 2027"},{"id":"e34","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"Vanaf die datum zal het niet meer mogelijk zijn om de aanwezigheidsregistratie voor werken in onroerende staat in Check in at work te registreren."},{"id":"e35","sourceId":"rsz-checkinatwork-procedures-v5","passageId":"p-9261597446c6e84e22dc01ae","quote":"De dienst Check In and Out at Work is niet U hoeft niets te doen en de medewerker hoeft"},{"id":"e36","sourceId":"rsz-checkinatwork-procedures-v5","passageId":"p-b76043a35b1691c05c290d6d","quote":"beschikbaar. geen aanwezigheidsregistratie meer uit te\nvoeren voor de duur van de niet-\nbeschikbaarheid. Die moet wel verifieerbaar\nzijn."}],"actor":{"text":"Registrations made through another automatic registration method.","evidenceIds":["e1"]},"action":{"text":"Must use secured applications requiring prior identification, contain the same data as arts. 7 and 8, be positively acknowledged, be recorded immediately in the database, undergo the same form and consistency checks and be linked to an authenticated sender; until 31 December 2026 they also complete the art. 7, 4° timestamp with the day(s) of actual presence (5°).","evidenceIds":["e2","e3","e5","e6","e7","e8","e9"]},"conditions":[{"text":"RSZ's REST user guide 1.4 of 3 September 2026 (rsz-checkinatwork-rest-user-guide-1-4, technical guidance for the service Check in and out at work, which RSZ announces for works in immovable property from 1 April 2027, not for the current Checkinatwork service; INSTRUCTION, not law): a registration sent to registerInBulk is answered per item with either the created registration (with its unique id) or an error list explaining why it was not created; consistency remarks are computed asynchronously and a FAILED validity does not mean the registration was refused, it stays valid and can be consulted; only real-time registrations are accepted, not those more than 10 minutes late, while remark CIAO_32 flags a registration received after the time limit.","evidenceIds":["e19","e20","e21","e22","e23","e24","e25","e26","e33","e34"]}],"exceptions":[{"text":"RSZ procedures v5.0 for technical failure, negligence or mistake (for the service Check in and out at work, which RSZ announces for works in immovable property from 1 April 2027, not for the current Checkinatwork service; INSTRUCTION, not law, undated): if a supplier's system fails, try another channel; if no channel works because of the infrastructure (power or internet failure), workers are exempt from registering at that moment, the reason may be verified, and they register at the next registration moment once the failure is fixed; if the Check in and out at work service itself is unavailable, no registration is needed for as long as that lasts, provided the unavailability is verifiable; a forgotten registration cannot be put right.","evidenceIds":["e27","e28","e29","e30","e31","e32","e33","e34","e35","e36"]}],"timing":[{"text":"At the latest on the day of presence and at the latest when the person enters the workplace.","evidenceIds":["e4"]},{"text":"From 1 January 2027 point 5° (completing the timestamp with the days of actual presence) is repealed (royal decree of 16 September 2026, arts. 7 and 8). Points 1° to 4°, 6° and 7°, including the latest moment in 3°, are not amended.","evidenceIds":["e10","e11","e12","e13"]},{"text":"RSZ guidance (Checkinatwork portal page, INSTRUCTION, not law): registration in Checkinatwork must be made daily, before the person who carries out the works starts work; the notice of 30 July 2026 puts the start of the IN and OUT obligation on 1 April 2027.","evidenceIds":["e14","e15","e16"]},{"text":"Guidance (INSTRUCTION, not law): RSZ's Check in and out at work employer page says that, for the IN and OUT regime, registration cannot be made in advance; FOD WASO's Beswic article reads the Programme Act as requiring registration in real time by the person concerned at the workplace.","evidenceIds":["e17","e18"]}],"limitations":["Text in force until 31 December 2026: the archived Justel consolidation of royal-decree-2014-02-11, updated only to 19 December 2022. The amendment from 1 January 2027 is verified in checkinatwork-amendment-royal-decree-2026-09-16 (Justel text, numac 2026201998, Dutch) and agrees with the Gazette excerpt royal-decree-2026-09-16 of 25 September 2026; its art. 8 puts the decree in force on 1 January 2027. Justel has no consolidated version of the 2014 decree from 2027 yet, so the amended wording stated here is reconstructed from the amending instructions and stays to be checked against a consolidation. Amendments between 19 December 2022 and 16 September 2026, if any, were not checked, and title 6, chapter 1 of the Programme Act of 30 May 2026 (in force on the same date) is archived as programme-act-2026 and was read on 9 December 2026 (see the follow-up below).","Point 3° still says registration happens \"at the latest\" on the day and at entry, while arts. 4 and 9 from 1 January 2027 provide only immediate registration and art. 10 is repealed; how far ahead a registration may still be made is not settled by the text and stays open. RSZ's Checkinatwork portal (guidance) says only that registration must be made daily, before work starts; RSZ's Check in and out at work employer page and FOD WASO's Beswic article (guidance, rsz-ciao-employer-page, beswic-check-out-at-work-2026-10-09) say registration cannot be made in advance and must be made in real time, but they are not law and do not amend 3°. Conflicting start dates, recorded and not resolved: the royal decree of 16 September 2026, art. 8 (legislation, checkinatwork-amendment-royal-decree-2026-09-16 and royal-decree-2026-09-16) puts title 6, chapter 1 of the Programme Act of 30 May 2026 and the decree in force on 1 January 2027, within the Act's own limit of a date set by the King and at the latest 1 January 2027 (programme-act-2026, art. 129). Guidance gives 1 April 2027: RSZ's notice of 30 July 2026 on its Checkinatwork, Check in and out at work employer and Checkinatwork citizen pages (rsz-checkinatwork-portal, rsz-ciao-employer-page, rsz-checkinatwork-citizen-page, INSTRUCTION, not law), the federal Working in Belgium page (workinginbelgium-check-in-and-out-at-work, INSTRUCTION) and FOD WASO's Beswic article of 9 October 2026 (beswic-check-out-at-work-2026-10-09, INSTRUCTION), which presents the royal decree of 16 September 2026 as the implementing decree but names no text for the April date; Liantis (liantis-checkinatwork-postponement-2026-09-11, SECONDARY) repeats it. RSZ's stated reason is to guarantee a fully functional application and to give time to prepare. The preparatory texts do not explain 1 April 2027: the National Labour Council's advice 2.465 of 21 October 2025 (nar-advice-2465-attendance-registration, preparatory, not law) notes entry into force at the latest on 1 January 2027 for both the reform and the draft decree and proposes a gradual, phased introduction; the High Council's advice 281 of 2 June 2026 (hrpbw-advice-281-check-out-construction, preparatory) asks for a sufficiently broad transitional period without naming one; the Chamber dossier 56K1378 page (chamber-dossier-56k1378-programme-act-2026, parliamentary record) lists only documents and dates; the Social Affairs committee report of 20 March 2026 (chamber-doc-56-1378-024-report-social-affairs-arts-116-129, parliamentary record, not law) has the minister say that the real-time check-in and check-out system would enter into force on 1 January 2027, and the Council of State's advice 79.084/16 of 15 April 2026 (council-of-state-advice-79084-checkinatwork-2026-04-15, not law) records that the draft decree was to enter into force at the latest on 1 January 2027, on the same date as title 6, chapter 1 of the Act; neither text mentions 1 April 2027. No legal text setting 1 April 2027 or any transitional period was found; guidance and preparatory texts do not amend art. 8.","Supports Flie's stance of no silent backdating or offline statutory replay after entry. Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.","Follow-up 2026-12-09: title 6, chapter 1 (arts. 124 to 131) of the Programme Act of 30 May 2026 is archived as `programme-act-2026` (Justel) and was read now. It amends arts. 31ter, § 2, 31quater, § 2, 31quinquies, 31sexies and 31septies of the Welfare Act and art. 132/1 of the Social Penal Code; it does not amend the royal decree of 11 February 2014 itself, and arts. 129 and 131 leave the start to the King, at the latest 1 January 2027. Art. 126 requires the data to be registered and sent 'onmiddellijk' to the database and each contractor to let every person register before entering or leaving the site; art. 127 requires registration at each arrival and departure. This is consistent with the claims; the Act does not say how far ahead a registration may be made, so the open point on point 3° stays open. Claims unchanged.","Follow-up 2026-12-10: RSZ's REST user guide 1.4 and procedures v5.0 (guidance, not law) were added: acknowledgement per registration, asynchronous checks, real-time acceptance (no more than 10 minutes late) and what to do on failure. They do not amend 3° ('at the latest'). The guide's '10 minutes not accepted' and remark CIAO_32 (received after the limit) do not fully agree. Committee report 024 says nothing on art. 11.","Open points: the conflict between the royal decree of 16 September 2026 (1 January 2027) and the guidance (1 April 2027) and the open point on 3° stay unresolved."]}
```

## lk-1d1ce5e9-7f4d-4128-810d-30c019a9da7e

- inputSha256: `638875021f315bc890cf2554c83c7afb5f25de70d5073cccae64b554f756f349`
- dependencyDigests: `{}`
- passages: rsz-first-recruitment-reduction/p-c296d8562e725d52906fce08 (cited), rsz-first-recruitment-reduction/p-f3f853a046224e55715f4d22 (cited), rsz-first-recruitment-reduction/p-42094ae3fe9bbe765188d735 (cited), rsz-first-recruitment-reduction/p-5a850e48d5dcf47b7a707de7 (context), rsz-first-recruitment-reduction/p-7db3218b2ecef5924e28cb03 (context), rsz-first-recruitment-reduction/p-48c21a68a699fcd695096989 (cited), rsz-first-recruitment-reduction/p-c8581a6b2f190570fb5abe80 (context), contribution-reductions-royal-decree-2003-05-16/p-eb61fc235205d54108b266fa (context), contribution-reductions-royal-decree-2003-05-16/p-200fefb1ebc12c6d3d9d39a0 (cited), contribution-reductions-royal-decree-2003-05-16/p-d730f26018bd398a596fa90a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-1d1ce5e9-7f4d-4128-810d-30c019a9da7e","kind":"definition","title":"RSZ instructions 2026/4 (not law): first-recruitment reduction is not tied to a worker: the employer chooses each quarter the worker (non-overlapping employment lines) for a rank; the 1st-worker right lapses after 12 consecutive months without an eligible worker, while an nth-worker right can still be used within its 20 quarters while a balance of quarters remains","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"rsz-first-recruitment-reduction","passageId":"p-f3f853a046224e55715f4d22","quote":"De vermindering is niet gebonden aan een bepaalde werknemer. De werkgever kan dus elk kwartaal opnieuw kiezen voor welke werknemer hij de vermindering toepast."},{"id":"e2","sourceId":"rsz-first-recruitment-reduction","passageId":"p-f3f853a046224e55715f4d22","quote":"zolang de tewerkstellingslijn waarop de vermindering wordt toegepast, niet overlapt met een andere tewerkstellingslijn waarop ze reeds wordt toegepast"},{"id":"e3","sourceId":"rsz-first-recruitment-reduction","passageId":"p-c296d8562e725d52906fce08","quote":"De indienstname van de 1ste werknemer opent het recht van de werkgever op deze doelgroepvermindering voor één werknemer voor onbepaalde tijd."},{"id":"e4","sourceId":"rsz-first-recruitment-reduction","passageId":"p-c296d8562e725d52906fce08","quote":"Als echter, gedurende 12 openeenvolgende maanden er geen werknemers in dienst zijn die in aanmerking komen, vervalt het recht en moet terug aan de beginvoorwaarden voldaan zijn."},{"id":"e5","sourceId":"rsz-first-recruitment-reduction","passageId":"p-c296d8562e725d52906fce08","quote":"De indienstname van de nde werknemer opent voor een periode van 20 kwartalen met ingang van het kwartaal van indienstneming"},{"id":"e6","sourceId":"rsz-first-recruitment-reduction","passageId":"p-c296d8562e725d52906fce08","quote":"kan dat recht in tegenstelling tot het recht op de vermindering voor een 1ste, terug worden opgenomen na afloop van deze 12 maanden zolang de periode van 20 kwartalen niet verstreken zijn"},{"id":"e7","sourceId":"rsz-first-recruitment-reduction","passageId":"p-c296d8562e725d52906fce08","quote":"Een volgende periode van 20 kwartalen kan enkel beginnen na een periode van 12 opeenvolgende maanden gedurende welke niet meer dan (n - 1) werknemers tegelijkertijd in dienst zijn geweest."},{"id":"e8","sourceId":"rsz-first-recruitment-reduction","passageId":"p-42094ae3fe9bbe765188d735","quote":"de vermindering voor een nde werknemer gekoppeld blijft aan de juridische entiteit bij wie de rechtopenende werknemer in dienst is getreden."},{"id":"e9","sourceId":"rsz-first-recruitment-reduction","passageId":"p-42094ae3fe9bbe765188d735","quote":"met flexi-werknemers (ongeacht de notie FL in de DmfA) en gelegenheidswerknemers in de horeca geen rekening meer wordt gehouden"},{"id":"e10","sourceId":"rsz-first-recruitment-reduction","passageId":"p-42094ae3fe9bbe765188d735","quote":"Een exacte datum 'opening recht' is noodzakelijk om de verminderingen correct te kunnen uitvoeren."},{"id":"e11","sourceId":"rsz-first-recruitment-reduction","passageId":"p-f3f853a046224e55715f4d22","quote":"kan vanaf 1 januari 2022 de nieuwe werknemer de vermindering die toegepast kon worden op de uit dienst getreden werknemer, verderzetten"},{"id":"e12","sourceId":"rsz-first-recruitment-reduction","passageId":"p-c296d8562e725d52906fce08","quote":"en er nog een saldo rechtopenende kwartalen beschikbaar is."},{"id":"e13","sourceId":"rsz-first-recruitment-reduction","passageId":"p-48c21a68a699fcd695096989","quote":"De verminderingen voor de 2de, 3de, 4de en 5de werknemer kunnen gedurende 12 kwartalen toegepast worden binnen een periode van 20 kwartalen."},{"id":"e14","sourceId":"rsz-first-recruitment-reduction","passageId":"p-c296d8562e725d52906fce08","quote":"in zoverre tijdens het betreffende kwartaal minstens n werknemers tegelijkertijd bij de werkgever tewerkgesteld zijn of zijn geweest."},{"id":"e15","sourceId":"contribution-reductions-royal-decree-2003-05-16","passageId":"p-200fefb1ebc12c6d3d9d39a0","quote":"de werkgever geniet voor een werknemer die hij aanwerft vanaf 1 juli 2026, een vermindering G1 voor maximum 12 kwartalen, voor zover hij tijdens deze kwartalen minimum twee werknemers in dienst heeft. De betreffende kwartalen moeten zich in een periode van 20 kwartalen situeren"},{"id":"e16","sourceId":"rsz-first-recruitment-reduction","passageId":"p-48c21a68a699fcd695096989","quote":"Voor rechten met begindatum vanaf 1 januari 2024 en vóór 1 juli 2026 gelden eveneens overgangsmaatregelen."}],"actor":{"text":"Employer with an open first-recruitment reduction right.","evidenceIds":["e1"]},"action":{"text":"May choose each quarter to which worker it applies the reduction for a given rank, including successive workers in the same quarter, as long as the employment lines on which that rank is applied do not overlap; the worker who opened the right need no longer be employed.","evidenceIds":["e1","e2","e11"]},"conditions":[{"text":"An exact 'right opening' date is needed to apply the reductions correctly; an nth-worker reduction stays tied to the legal entity where the right-opening worker was hired; flexi-job workers and occasional hospitality workers neither open a right nor count.","evidenceIds":["e8","e9","e10"]}],"exceptions":[{"text":"The 1st-worker right, opened for an unlimited time, lapses if for 12 consecutive months no eligible worker is employed; the initial conditions must then be met again. An nth-worker right can be resumed after more than 12 months without n workers as long as its 20 quarters have not expired and a balance of unused quarters is still available.","evidenceIds":["e3","e4","e5","e6","e12"]}],"timing":[{"text":"An nth-worker right runs for 20 quarters from the quarter of hire. For rights opened from 1 July 2026 the reduction can be applied in at most 12 of those 20 quarters (also royal decree of 16 May 2003, art. 16, § 1, 2° to 5°, law); older rights follow transitional schemes (lk-d993ccb1-e6a9-4b31-9bed-ed0703845710). It applies only in a quarter in which at least n workers are or were employed at the same time. A new 20-quarter period can start only after 12 consecutive months with no more than n-1 workers at the same time. Replacement of a departed worker on the same reduction is allowed from 1 January 2022.","evidenceIds":["e5","e7","e11","e13","e14","e15","e16"]}],"limitations":["Research package rq-9b3086f45a0bfc94b754bba57be7d3bd. Passages p-f3f853a046224e55715f4d22, p-c296d8562e725d52906fce08 and p-42094ae3fe9bbe765188d735.","Source: RSZ administrative instructions for the DmfA, edition 2026/4, chapter on the first-recruitment target-group reduction (text-only snapshot). This is an administrative instruction of the social security office, not legislation; it explains the Programme Act (I) of 24 December 2002 (archived in consolidated form as programme-act-i-2002-12-24; see arts. 336 and 342 to 344), the Act of 16 October 2023 on various social security provisions (not archived) and the Programme Act of 30 May 2026 (archived as programme-act-2026; arts. 103 to 108 amend the reduction from 1 July 2026, see lk-a1e63b42-1fe5-4517-8237-4d6dcf4c88ab). The royal decree of 16 May 2003 is archived in consolidated form (contribution-reductions-royal-decree-2003-05-16, text updated to 7 July 2026); its art. 16, as amended by the royal decree of 30 June 2026, grants the reductions for workers hired from 1 July 2026. The transitional rules under Programme Act 2026 art. 107 were not found in the archive. The text was confirmed unchanged against the live page on 8 December 2026 (archived as rsz-first-recruitment-reduction-2026-12-08; same words apart from spacing and page navigation).","The snapshot is a flattened text export: tables are split into one cell per line and the order of some blocks is mixed (for example the end of the list of excluded workers appears in passage p-7db3218b2ecef5924e28cb03 after a worked example). Quotes are taken within single lines.","For Flie: Flie does not compute DmfA reductions; these rules matter for payroll-export reconciliation and for showing an administrator which hire may open which reduction rank. Any value shown is the company's or its social secretariat's, not a Flie determination.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-33654d54-2488-4afc-979e-ba0b2b867810

- inputSha256: `87b94a74cf86c7c552402e72a9c17571d4cb00a57139fb4a28cca9006dfa9eaa`
- dependencyDigests: `{}`
- passages: rsz-withholding-faq-invoice/p-7e97c5d518e9031e741e504a (context), rsz-withholding-faq-invoice/p-39724ffff6e0abd8e3c59e11 (cited), rsz-withholding-faq-invoice/p-3facccfc250e8073957717a1 (context), rsz-withholding-overview/p-6f0d61f2a8e00db11d22a19e (context), rsz-withholding-overview/p-bd351af719a370b01b85c3c9 (cited), rsz-withholding-overview/p-86c00c41618dffb79526fc1d (cited), rsz-withholding-overview/p-bb9ee599f330198ee10332e3 (context), rsz-withholding-contractors-clients-notice/p-de56f64b3b46d3c02beff2d6 (context), rsz-withholding-contractors-clients-notice/p-842ff44eb86faa0df38fb5f9 (cited), rsz-withholding-contractors-clients-notice/p-3b47ea8befe15ace3cfdb5c0 (context), rsz-withholding-contractors-clients-notice/p-1d100a31c61619d1b7775d90 (cited), rsz-withholding-contractors-clients-notice/p-336c6516056c7f964822f266 (context), rsz-withholding-billretainment-test-scenarios-v2-1/p-a8e5d5bed9e29a4b4d006591 (context), rsz-withholding-billretainment-test-scenarios-v2-1/p-27d3370f8a41abf19cc4e381 (cited), rsz-withholding-billretainment-test-scenarios-v2-1/p-6fed2588a6f6b5177ef4b467 (context), royal-decree-38-1967/p-128cadafd96d426933a3f9ca (cited), royal-decree-38-1967/p-a8382f1f93e77579d87b517e (cited), royal-decree-38-1967/p-b318df032fa7a5a808cf9e5c (cited), social-security-act-1969/p-a964831a4a1f524fc32f8353 (context), social-security-act-1969/p-2e81f493b150b2b7a3791242 (cited), social-security-act-1969/p-07a31f6a647d23be01194a45 (cited), social-security-act-1969/p-d256381376ae461ceb970f84 (context), royal-decree-38-1967/p-d12402609870d65fa559f543 (context), recovery-code-art-55/p-09cd636441a49a7fcd17daae (context), recovery-code-art-55/p-0092b24d6492a5a0f04cfbbd (cited), recovery-code-art-55/p-0efd8e5d3aecc5d521db4e14 (context), royal-decree-38-1967/p-0816f0ee3c579c91e09a22ad (context)

```json
{"schemaVersion":"1.1.0","id":"lk-33654d54-2488-4afc-979e-ba0b2b867810","kind":"reference","title":"RSZ guidance (not law): consult the withholding status at contract and before every invoice payment; the law lets the payer check and ties liability and withholding to those moments, and extends liability to social debts arising during performance","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"rsz-withholding-faq-invoice","passageId":"p-39724ffff6e0abd8e3c59e11","quote":"De consultatie moet zowel bij het aangaan van een contract als vóór elke betaling van een factuur worden uitgevoerd."},{"id":"e2","sourceId":"rsz-withholding-faq-invoice","passageId":"p-39724ffff6e0abd8e3c59e11","quote":"De consultatie kan individueel worden uitgevoerd op checkinhoudingsplicht.be Nieuw venster, of via de webservice BillRetainment voor een groot aantal ondernemingen of op een geautomatiseerde manier, aan de hand van het identificatienummer van de onderneming (KBO-nummer, intracommunautair btw-nummer, of andere buitenlandse identificatiegegevens)."},{"id":"e3","sourceId":"rsz-withholding-overview","passageId":"p-bd351af719a370b01b85c3c9","quote":"Het systeem die de beslissingen inzake inhouding op factuur verifieert, geeft het resultaat weer voor zowel het sociale als het fiscale luik."},{"id":"e4","sourceId":"rsz-withholding-overview","passageId":"p-86c00c41618dffb79526fc1d","quote":"U kunt gebruikmaken van de beveiligde webservice BillRetainment, waarmee u voor een lijst van ondernemingen kunt controleren of de inhoudingsplicht voor sociale en fiscale schulden van toepassing is."},{"id":"e5","sourceId":"rsz-withholding-contractors-clients-notice","passageId":"p-842ff44eb86faa0df38fb5f9","quote":"De controle van de sociale en fiscale situatie van een onderneming voor geviseerde activiteiten moet"},{"id":"e6","sourceId":"rsz-withholding-contractors-clients-notice","passageId":"p-842ff44eb86faa0df38fb5f9","quote":"worden uitgevoerd op het moment van de ondertekening van het contract en bij elke betaling van"},{"id":"e7","sourceId":"rsz-withholding-contractors-clients-notice","passageId":"p-842ff44eb86faa0df38fb5f9","quote":"Grijs scherm/NotInDomain: de informatie wordt opgevraagd voor een onderneming die niet onder"},{"id":"e8","sourceId":"rsz-withholding-contractors-clients-notice","passageId":"p-842ff44eb86faa0df38fb5f9","quote":"Rood scherm/Obligation: de situatie is niet in orde, dus de inhouding op de factuur moet worden"},{"id":"e9","sourceId":"rsz-withholding-contractors-clients-notice","passageId":"p-1d100a31c61619d1b7775d90","quote":"De gepubliceerde statuten voor sociale en fiscale schulden worden maandelijks bijgewerkt op elke"},{"id":"e10","sourceId":"rsz-withholding-contractors-clients-notice","passageId":"p-1d100a31c61619d1b7775d90","quote":"vrijdag die volgt op de laatste donderdag van de maand."},{"id":"e11","sourceId":"rsz-withholding-contractors-clients-notice","passageId":"p-1d100a31c61619d1b7775d90","quote":"aangeeft dat de inhouding wel verplicht is (rood/Obligation), is steeds geldig op het"},{"id":"e12","sourceId":"rsz-withholding-billretainment-test-scenarios-v2-1","passageId":"p-27d3370f8a41abf19cc4e381","quote":"gesproken geldig tot de laatste donderdag van de maand."},{"id":"e13","sourceId":"royal-decree-38-1967","passageId":"p-a8382f1f93e77579d87b517e","quote":"kan de opdrachtgever of aannemer aan de hand van [2 de gegevens bedoeld in\nparagraaf 4]2, op elk moment nagaan of de aannemer of onderaannemer sociale schulden heeft in de zin van dit\nartikel."},{"id":"e14","sourceId":"social-security-act-1969","passageId":"p-2e81f493b150b2b7a3791242","quote":"een beroep doet op een aannemer die sociale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de sociale schulden van zijn medecontractant."},{"id":"e15","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"aan een aannemer die op het ogenblik van de betaling sociale schulden heeft, is verplicht bij die betaling 35 pct."},{"id":"e16","sourceId":"royal-decree-38-1967","passageId":"p-b318df032fa7a5a808cf9e5c","quote":"aannemer van wie, op het ogenblik van de betaling, werd vastgesteld, op basis van de [2 voor het publiek\ntoegankelijke gegevensbank bedoeld in paragraaf 4]2, dat hij sociale schulden heeft"},{"id":"e17","sourceId":"recovery-code-art-55","passageId":"p-0092b24d6492a5a0f04cfbbd","quote":"aan een aannemer die op het ogenblik van de betaling fiscale en niet-fiscale schulden heeft, is verplicht bij die betaling 15 percent"},{"id":"e18","sourceId":"royal-decree-38-1967","passageId":"p-128cadafd96d426933a3f9ca","quote":"wordt als schuldenaar van sociale schulden opgenomen in een voor het\npubliek toegankelijke gegevensbank die bewijskracht heeft voor de uitvoering van de in § 6 bedoelde verplichting."},{"id":"e19","sourceId":"social-security-act-1969","passageId":"p-2e81f493b150b2b7a3791242","quote":"De in deze paragraaf vermelde hoofdelijke aansprakelijkheid is eveneens van toepassing op de sociale schulden van de aannemer of de onderaannemer die ontstaan in de loop van de uitvoering van de overeenkomst."}],"actor":{"text":"Principals, contractors and subcontractors subject to the withholding duty.","evidenceIds":["e1"]},"action":{"text":"RSZ's guidance tells them to consult the counterparty's withholding status, individually on checkinhoudingsplicht.be or in bulk/automated via the BillRetainment web service, using the enterprise number, intra-EU VAT number or other foreign identifier; the result covers both social and tax parts.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Results (RSZ notice, INSTRUCTION): green/noObligation, no withholding; red/Obligation, withhold the percentage shown; grey/NotInDomain, the undertaking is outside the scope, no withholding; a technical error means retry later.","evidenceIds":["e7","e8"]}],"timing":[{"text":"RSZ guidance ('moet'): both when entering into a contract and before each invoice payment. RSZ's notice says the check is made when the contract is signed and at each invoice payment ('bij elke betaling').","evidenceIds":["e1","e5","e6"]},{"text":"Published statuses are updated monthly on the Friday after the last Thursday of the month. A green or grey status carries a validity date that expires at the next monthly update; a red status is valid at the moment of consultation (RSZ notice, INSTRUCTION). The test scenarios v2.1 put it as 'normally valid until the last Thursday of the month'.","evidenceIds":["e9","e10","e11","e12"]},{"text":"Law: no archived text imposes the consultation as such. Royal decree no. 38, art. 15/1, § 5 lets the principal or contractor check the § 4 data at any moment ('kan ... op elk moment nagaan'), and the § 4 database has evidential force for the § 6 withholding. The duties attach to the two moments RSZ names: joint liability for social debts the contractor has when the contract is concluded, which also covers social debts that arise during performance of the contract (art. 30bis, § 3 of the Act of 27 June 1969), and withholding at each payment to a payee with debts at that moment (art. 30bis, § 4: 35%; Recovery Code art. 55, § 1: 15%; art. 15/1, § 6: 15% when the database lists the payee at the payment). The consultation is RSZ's practical means of establishing those moments.","evidenceIds":["e13","e14","e15","e16","e17","e18","e19"]}],"limitations":["Source is an archived RSZ guidance web page (INSTRUCTION), not legislation; verify against the authentic, currently consolidated text of art. 30bis/30ter of the Act of 27 June 1969, arts. 53-59 of the Recovery Code of 13 April 2019 and art. 15/1 of royal decree no. 38 of 27 July 1967, and their effective dates.","From a date set by the King, at the latest 1 January 2027, art. 12, § 4 of the Act of 27 June 1969 (inserted by art. 202 of the Act of 15 May 2024) lets only parties that may be jointly liable consult, with a login and a justification for each consultation; see lk-1003630e. Justel's list of implementing decrees (December 2026) shows no decree setting an earlier date, so 1 January 2027 applies on the saved texts. The RSZ guidance quoted here does not yet mention that restriction.","Research proposition only; not legal advice and no executable rule. Empty arrays do not establish absence of conditions, exceptions or timing.","Follow-up 2026-12-10: RSZ's notice to contractors and principals and the BillRetainment test scenarios v2.1 were added: the timing (contract and each payment) is confirmed by a second guidance source; the meaning of the three statuses and the monthly update and validity rules are new claims. The notice says 'bij elke betaling', the FAQ 'vóór elke betaling'; read together, the check comes before the payment is made. The limitation on restricted consultation now cites the Act itself and records that no earlier start decree is listed.","LR5 improvement 2026-12-11: the record stated RSZ's 'moet' consult at contract and before each payment as a legal obligation. Kind changed from obligation to reference, the title, action and timing now say it is RSZ guidance, and a timing claim adds the statutory anchors (royal decree no. 38 art. 15/1 §§ 4 to 6; Act of 27 June 1969 art. 30bis §§ 3-4; Recovery Code art. 55 § 1). Recovery Code art. 54 (tax joint liability) was not cited here. The first limitation's 'verify against' list is partly done by this comparison."]}
```

## lk-36a64107-8337-4258-b03c-b88e9eb77551

- inputSha256: `e2abe81bd419d81b4ee8a7be9b835300fe1680efc4f84392a66925fa396f7182`
- dependencyDigests: `{}`
- passages: royal-decree-2014-02-11/p-63490c14082e0a2dd21008eb (context), royal-decree-2014-02-11/p-05589211e3b61fe065fc616f (cited), royal-decree-2014-02-11/p-d09c68cacab759c5260617ca (context), checkinatwork-amendment-royal-decree-2026-09-16/p-c603c4996ac6e7824e269587 (context), checkinatwork-amendment-royal-decree-2026-09-16/p-8277d5f64c7644bb84f890c4 (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-f546d0b63c25d6d5a5e07ee9 (context), checkinatwork-amendment-royal-decree-2026-09-16/p-d5b36c8d95586fed9cdd8a1f (context), checkinatwork-amendment-royal-decree-2026-09-16/p-58a882a36626cf89fd8e3060 (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-98b23182f24e79625c7b15d8 (context), programme-act-2026/p-217a232c81a3b94c5be967dc (context), programme-act-2026/p-6393a50b6bff817441c78085 (cited), programme-act-2026/p-53b2450c31c8663d5ce8efed (context), programme-act-2026/p-6f45c7903d3e138bf58d2fab (context), programme-act-2026/p-47597634d45b168bbc6e784a (cited), programme-act-2026/p-b279b0d240c651b857093dd1 (context), welfare-act-1996/p-d03fc06e3dd6188a0260f476 (cited), welfare-act-1996/p-fee3bfac3d569f2235fc79c7 (cited), welfare-act-1996/p-0a8f45901d2b6dd94223209b (context), rsz-checkinatwork-portal/p-09f1c32cefff2cab45e67547 (context), rsz-checkinatwork-portal/p-acdc708404197f2bf4df9764 (cited), rsz-checkinatwork-portal/p-28b27154dc40c3df74ea3f01 (context), rsz-ciao-leaflet-construction/p-4edcc0eb2095a8d3b70bae2e (cited), rsz-ciao-leaflet-construction/p-adb995d376d6050a86c68b41 (cited), rsz-ciao-leaflet-construction/p-e269421b5f32aa4a895c40c4 (context), workinginbelgium-check-in-and-out-at-work/p-a53c00ce5168b386219d146c (context), workinginbelgium-check-in-and-out-at-work/p-b2dd237a13f00425e4e4ca50 (cited), workinginbelgium-check-in-and-out-at-work/p-3259d9da7471d04c34726735 (context), nar-advice-2465-attendance-registration/p-d037e9c12335499c2a8986ae (cited), nar-advice-2465-attendance-registration/p-ff8c879ceb6c69353102cf94 (cited), nar-advice-2465-attendance-registration/p-3e98360e5e84f441bf0d12c0 (context), nar-advice-2465-attendance-registration/p-4285dc389eb540e669b39235 (context), rsz-checkinatwork-rest-user-guide-1-4/p-04504bc7505f89f235039925 (context), rsz-checkinatwork-rest-user-guide-1-4/p-e443d6b05121348681387164 (cited), rsz-checkinatwork-rest-user-guide-1-4/p-f2d5dd83c742baa894a3013d (context), rsz-checkinatwork-rest-user-guide-1-4/p-1926ae2ebd268f41dcf50512 (context), rsz-checkinatwork-rest-user-guide-1-4/p-8f50e2c9980143797eee9e2d (cited), rsz-checkinatwork-rest-user-guide-1-4/p-27f47c25ea1f28fe65969d35 (cited), rsz-checkinatwork-rest-user-guide-1-4/p-e43bae0c241df0173962e51e (cited), rsz-checkinatwork-rest-user-guide-1-4/p-ac55d5ce24a101d7f4eff046 (context), rsz-checkinatwork-rest-user-guide-1-4/p-dbd65c389457370263d6b869 (context), rsz-checkinatwork-rest-user-guide-1-4/p-8570e9f1a7a71062027cf3ef (cited), rsz-checkinatwork-rest-user-guide-1-4/p-10ac2734eda6b523211c7270 (context), royal-decree-2014-02-11/p-4e854163fe3416e25ad9ebc5 (context), royal-decree-2014-02-11/p-e58022b4c58a122767dd15ac (cited), royal-decree-2014-02-11/p-18f3c1f7dec3f33eac8340dd (context), welfare-act-1996/p-339778fe3192c901481f11f3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-36a64107-8337-4258-b03c-b88e9eb77551","kind":"obligation","title":"Royal decree 11 February 2014 art. 7, 1° to 3°: identifiers in each presence registration","jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48","REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd","REG-8bdcdf61-234c-4ec6-9741-8523cefe7819"],"evidence":[{"id":"e1","sourceId":"royal-decree-2014-02-11","passageId":"p-05589211e3b61fe065fc616f","quote":"Art. 7. Bij de registratie van de aanwezigheden dienen de volgende gegevens te worden meegedeeld :"},{"id":"e2","sourceId":"royal-decree-2014-02-11","passageId":"p-05589211e3b61fe065fc616f","quote":"het nummer van het Rijksregister bedoeld in artikel 2, tweede lid, van de wet van 8 augustus 1983"},{"id":"e3","sourceId":"royal-decree-2014-02-11","passageId":"p-05589211e3b61fe065fc616f","quote":"kunnen die gegevens worden vervangen door het nummer van het ontvangstbewijs L1"},{"id":"e4","sourceId":"royal-decree-2014-02-11","passageId":"p-05589211e3b61fe065fc616f","quote":"het ondernemingsnummer van de onderneming waarvoor de werknemer prestaties verricht"},{"id":"e5","sourceId":"royal-decree-2014-02-11","passageId":"p-05589211e3b61fe065fc616f","quote":"het identificatienummer van de melding van werken bedoeld in artikel 30 van het koninklijk besluit van 27 december 2007"},{"id":"e6","sourceId":"royal-decree-2014-02-11","passageId":"p-05589211e3b61fe065fc616f","quote":"bedoelde voorafgaande melding voor gedetacheerde werknemers."},{"id":"e7","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-8277d5f64c7644bb84f890c4","quote":"Art. 3. In artikel 7, 4"},{"id":"e8","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-8277d5f64c7644bb84f890c4","quote":"wordt de laatste zin, die aanvangt met de woorden \"Wanneer een registratie\" en eindigt met de woorden \"te worden meegedeeld.\", opgeheven."},{"id":"e9","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-58a882a36626cf89fd8e3060","quote":"Art. 8. Treden in werking op 1 januari 2027:"},{"id":"e10","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-58a882a36626cf89fd8e3060","quote":"dit besluit."},{"id":"e11","sourceId":"programme-act-2026","passageId":"p-6393a50b6bff817441c78085","quote":"Art. 124. In artikel 31ter"},{"id":"e12","sourceId":"programme-act-2026","passageId":"p-6393a50b6bff817441c78085","quote":"wanneer de natuurlijke persoon een zelfstandige of een helper is, het ondernemingsnummer van diens onderneming of van de onderneming die hij helpt;"},{"id":"e13","sourceId":"programme-act-2026","passageId":"p-6393a50b6bff817441c78085","quote":"het tijdstip van de registratie van elke aankomst op de tijdelijke of mobiele bouwplaats en dat van elk vertrek van de tijdelijke of mobiele bouwplaats;"},{"id":"e14","sourceId":"programme-act-2026","passageId":"p-6393a50b6bff817441c78085","quote":"het identificatienummer van de melding van werken bedoeld in artikel 30 van het koninklijk besluit van 27 december 2007"},{"id":"e15","sourceId":"programme-act-2026","passageId":"p-47597634d45b168bbc6e784a","quote":"Deze afdeling treedt in werking op de door de Koning te bepalen datum en uiterlijk op 1 januari 2027."},{"id":"e16","sourceId":"welfare-act-1996","passageId":"p-fee3bfac3d569f2235fc79c7","quote":"geeft de volgende gegevens weer :"},{"id":"e17","sourceId":"welfare-act-1996","passageId":"p-fee3bfac3d569f2235fc79c7","quote":"de identificatiegegevens van de natuurlijke persoon;"},{"id":"e18","sourceId":"welfare-act-1996","passageId":"p-fee3bfac3d569f2235fc79c7","quote":"al naargelang het geval, het adres of de geografische omschrijving van de ligging van de tijdelijke of mobiele bouwplaats;"},{"id":"e19","sourceId":"welfare-act-1996","passageId":"p-fee3bfac3d569f2235fc79c7","quote":"de hoedanigheid waarin een natuurlijke persoon prestaties verricht op de tijdelijke of mobiele bouwplaats;"},{"id":"e20","sourceId":"welfare-act-1996","passageId":"p-fee3bfac3d569f2235fc79c7","quote":"de identificatiegegevens van de werkgever, wanneer de natuurlijke persoon een werknemer is;"},{"id":"e21","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-58a882a36626cf89fd8e3060","quote":"Hoofdstuk 1 van Titel 6 van de programmawet van 30 mei 2026;"},{"id":"e22","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"De Programmawet van 30 mei 2026, titel 6, hoofdstuk 1, art. 124 tot 131 verplicht de aanwezigheidsregistratie IN en OUT voor werken in onroerende staat (met uitzondering van schoonmaakactiviteiten) en de levering van stortklaar beton."},{"id":"e23","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"Check in and out at work is de onlinedienst ter beschikking gesteld door de RSZ, die deze registraties mogelijk maakt."},{"id":"e24","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"Meer informatie volgt binnenkort op de portaalpagina van Check in and out at work."},{"id":"e25","sourceId":"rsz-ciao-leaflet-construction","passageId":"p-4edcc0eb2095a8d3b70bae2e","quote":"at work, waar je de nodige gegevens invult en de"},{"id":"e26","sourceId":"rsz-ciao-leaflet-construction","passageId":"p-adb995d376d6050a86c68b41","quote":"aanmelden met Itsme of de MyGov app."},{"id":"e27","sourceId":"rsz-ciao-leaflet-construction","passageId":"p-adb995d376d6050a86c68b41","quote":"via eIDAS of e-mail TOTP."},{"id":"e28","sourceId":"rsz-ciao-leaflet-construction","passageId":"p-adb995d376d6050a86c68b41","quote":"Activeer de geolocatie op de smartphone."},{"id":"e29","sourceId":"workinginbelgium-check-in-and-out-at-work","passageId":"p-b2dd237a13f00425e4e4ca50","quote":"Als u geen Belgisch rijksregisternummer of BIS-nummer hebt, zal er een nummer aangemaakt worden."},{"id":"e30","sourceId":"nar-advice-2465-attendance-registration","passageId":"p-ff8c879ceb6c69353102cf94","quote":"blemen die voortvloeien uit de geolokalisatie van personen die op bouwplaatsen"},{"id":"e31","sourceId":"nar-advice-2465-attendance-registration","passageId":"p-d037e9c12335499c2a8986ae","quote":"De Raad wijst op het belang van geolokalisatie, zowel om veiligheidsredenen als"},{"id":"e32","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-e443d6b05121348681387164","quote":"De werker, geïdentificeerd aan de hand van zijn INSZ;"},{"id":"e33","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-e443d6b05121348681387164","quote":"De arbeidsplaats, geïdentificeerd aan de hand van geografische coördinaten of een adres;"},{"id":"e34","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-e443d6b05121348681387164","quote":"De datum en het tijdstip van registratie;"},{"id":"e35","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-e443d6b05121348681387164","quote":"De referte naar de aangifte in Catena waaraan de registratie gekoppeld is."},{"id":"e36","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-8f50e2c9980143797eee9e2d","quote":"De datum waarop de IN of OUT heeft"},{"id":"e37","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-8f50e2c9980143797eee9e2d","quote":"ssin Ja"},{"id":"e38","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-27f47c25ea1f28fe65969d35","quote":"van de werkgever (Belgische werkgever)"},{"id":"e39","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-27f47c25ea1f28fe65969d35","quote":"werkgever (buitenlandse werkgever)"},{"id":"e40","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-e43bae0c241df0173962e51e","quote":"Ja de klant/opdrachtgever en de aangever"},{"id":"e41","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-8570e9f1a7a71062027cf3ef","quote":"CIAO_32 Termijn voor ontvangst van de registratie"},{"id":"e46","sourceId":"royal-decree-2014-02-11","passageId":"p-e58022b4c58a122767dd15ac","quote":"Inwerkingtreding : 1 april 2014"},{"id":"e47","sourceId":"rsz-checkinatwork-portal","passageId":"p-acdc708404197f2bf4df9764","quote":"Dit geldt voor plaatsen waar werken worden uitgevoerd waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan 500.000 euro."},{"id":"e48","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"Deze afdeling is van toepassing op de tijdelijke of mobiele bouwplaatsen waar werken worden uitgevoerd waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan [2 500.000]2 euro."}],"actor":{"text":"Person or party making a presence registration.","evidenceIds":["e1"]},"action":{"text":"Communicate the national register number (or Crossroads Bank BIS number), the enterprise number of the company for which the work is done (or the self-employed person's own or helped enterprise), and the identification number of the declaration of works under art. 30 of the royal decree of 27 December 2007.","evidenceIds":["e1","e2","e4","e5"]},"conditions":[{"text":"RSZ guidance for Check in and out at work from 1 April 2027 (leaflet and Working in Belgium page, INSTRUCTION, not law): a person registering in the Check in and out at work service itself (directly, or through a QR code or web link from the employer) signs in with itsme or the MyGov app, or, for non-Belgians, eIDAS or e-mail TOTP, fills in the necessary data and must activate geolocation on the smartphone; a person without a Belgian national register or BIS number gets a number created when first signing in with eIDAS. The National Labour Council (advice 2.465, preparatory, not law) stresses geolocation for safety and control and asks for solutions to its practical problems.","evidenceIds":["e25","e26","e27","e28","e29","e30","e31"]},{"text":"RSZ's REST user guide 1.4 of 3 September 2026 (rsz-checkinatwork-rest-user-guide-1-4, technical guidance, INSTRUCTION, not law): every IN and OUT message sent through the webservice carries the same fields: the worker's INSZ (11 digits), the type (IN or OUT), the date and time the IN or OUT took place, the employer for whom it is registered (Belgian enterprise number or, for a foreign employer, its VAT number), the workplace (coordinates or address) and the Catena declaration reference of the contract between the client/principal and the declarant. Compared with art. 7: 1° corresponds to the INSZ, 2° to the employer field; the decree's 3° (identification number of the declaration of works) appears as the Catena declaration reference, which the guide does not equate with the declaration-of-works number.","evidenceIds":["e32","e33","e34","e35","e36","e37","e38","e39","e40","e41"]}],"exceptions":[{"text":"For foreign employees or self-employed persons subject to Limosa prior notification, the identifier may be replaced by the L1 receipt number.","evidenceIds":["e3","e6"]}],"timing":[{"text":"Points 1° to 3° are not amended by the royal decree of 16 September 2026, whose only change to art. 7 is the repeal of the last sentence of 4° from 1 January 2027; the identifiers therefore stay the same before and after that date as far as this decree is concerned.","evidenceIds":["e7","e8","e9","e10"]},{"text":"From 1 January 2027 the Welfare Act itself (art. 31ter, § 2, first paragraph, as amended by Programme Act art. 124) lists the data the registration system or other method shows: 1° identification of the person; 2° site address or geographic description; 3° capacity; 4° employer identification for an employee; 5° for a self-employed person or helper, the enterprise number of his own or the helped enterprise; 6° the time of registration of each arrival on and each departure from the site; 7° the identification number of the declaration of works under art. 30 of the royal decree of 27 December 2007. The decree's art. 7, 1° to 3° keys (national register or BIS number or L1, enterprise number, declaration-of-works number) match the Act's 5° and 7° and the identification in 1°; the Act adds a time for each departure.","evidenceIds":["e11","e12","e13","e14","e15","e16","e17","e18","e19","e20","e21"]},{"text":"RSZ guidance (Checkinatwork portal notice of 30 July 2026, INSTRUCTION, not law): the Programme Act of 30 May 2026, arts. 124 to 131, requires IN and OUT presence registration for works in immovable property (except cleaning) and delivery of ready-mixed concrete, at places where works with a total amount excluding VAT of EUR 500,000 or more are carried out (the Welfare Act, art. 31bis, § 2, sets the same threshold for the whole section on presence registration); Check in and out at work is RSZ's online service for these registrations, and more information is to follow on its portal page.","evidenceIds":["e22","e23","e24","e47","e48"]}],"limitations":["Text in force until 31 December 2026: the archived Justel consolidation of royal-decree-2014-02-11, updated only to 19 December 2022. The amendment from 1 January 2027 is verified in checkinatwork-amendment-royal-decree-2026-09-16 (Justel text, numac 2026201998, Dutch) and agrees with the Gazette excerpt royal-decree-2026-09-16 of 25 September 2026; its art. 8 puts the decree in force on 1 January 2027. Justel has no consolidated version of the 2014 decree from 2027 yet, so the amended wording stated here is reconstructed from the amending instructions and stays to be checked against a consolidation. Amendments between 19 December 2022 and 16 September 2026, if any, were not checked.","Programme Act of 30 May 2026 art. 124 read in programme-act-2026 (amending wording); 1° to 4° and the resulting 5° to 7° of art. 31ter, § 2 read in the archived consolidated welfare-act-1996, which already shows the 2027 wording. Art. 31ter, § 2 lists what the system shows, while the decree's art. 7 lists what is communicated at registration; how a departure is communicated (same keys, separate message) is not stated in either text. RSZ guidance now archived (rsz-ciao-leaflet-construction, workinginbelgium-check-in-and-out-at-work) says the person registers arrival and departure personally, signs in with a recognised digital key and must activate geolocation, but it does not list the data fields of an IN or OUT message or say whether the decree's keys are repeated for a departure; geolocation appears in guidance only, not in art. 7 or art. 31ter, § 2 as read. How a departure is sent through an employer's system is now described by RSZ's REST user guide 1.4 (guidance, not law): the same keys are sent with type OUT. Conflicting start dates, recorded and not resolved: the royal decree of 16 September 2026, art. 8 (legislation, checkinatwork-amendment-royal-decree-2026-09-16 and royal-decree-2026-09-16) puts title 6, chapter 1 of the Programme Act of 30 May 2026 and the decree in force on 1 January 2027, within the Act's own limit of a date set by the King and at the latest 1 January 2027 (programme-act-2026, art. 129). Guidance gives 1 April 2027: RSZ's notice of 30 July 2026 on its Checkinatwork, Check in and out at work employer and Checkinatwork citizen pages (rsz-checkinatwork-portal, rsz-ciao-employer-page, rsz-checkinatwork-citizen-page, INSTRUCTION, not law), the federal Working in Belgium page (workinginbelgium-check-in-and-out-at-work, INSTRUCTION) and FOD WASO's Beswic article of 9 October 2026 (beswic-check-out-at-work-2026-10-09, INSTRUCTION), which presents the royal decree of 16 September 2026 as the implementing decree but names no text for the April date; Liantis (liantis-checkinatwork-postponement-2026-09-11, SECONDARY) repeats it. RSZ's stated reason is to guarantee a fully functional application and to give time to prepare. The preparatory texts do not explain 1 April 2027: the National Labour Council's advice 2.465 of 21 October 2025 (nar-advice-2465-attendance-registration, preparatory, not law) notes entry into force at the latest on 1 January 2027 for both the reform and the draft decree and proposes a gradual, phased introduction; the High Council's advice 281 of 2 June 2026 (hrpbw-advice-281-check-out-construction, preparatory) asks for a sufficiently broad transitional period without naming one; the Chamber dossier 56K1378 page (chamber-dossier-56k1378-programme-act-2026, parliamentary record) lists only documents and dates; the Social Affairs committee report of 20 March 2026 (chamber-doc-56-1378-024-report-social-affairs-arts-116-129, parliamentary record, not law) has the minister say that the real-time check-in and check-out system would enter into force on 1 January 2027, and the Council of State's advice 79.084/16 of 15 April 2026 (council-of-state-advice-79084-checkinatwork-2026-04-15, not law) records that the draft decree was to enter into force at the latest on 1 January 2027, on the same date as title 6, chapter 1 of the Act; neither text mentions 1 April 2027. No legal text setting 1 April 2027 or any transitional period was found; guidance and preparatory texts do not amend art. 8.","Restricted official identifiers; see ADR 0019 in the project. Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.","The National Labour Council's advice supports the condition on geolocation with two sentences: e31 on its importance for safety and control, e30 on its practical problems.","Follow-up 2026-12-10: RSZ's REST user guide 1.4 (rsz-checkinatwork-rest-user-guide-1-4, guidance, not law) lists the fields of an IN or OUT message; a condition compares them with art. 7, 1° to 3°. Still open: the guide has no field for the Limosa L1 receipt number of the decree's exception (it identifies foreign workers by an INSZ or BIS number and checks Limosa afterwards), no separate field for a self-employed person's own enterprise number, and it does not say that its Catena reference is the declaration-of-works number of 3°. The archived OpenAPI 1.4.1 (no indexed passages, read for context) marks the Catena reference as not required on creation, the guide as required."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-04-01","evidenceIds":["e46"],"note":"Start date that Justel shows for the royal decree of 11 February 2014; the archived consolidation shows no later amendment of the parts of Art. 7 quoted here. The changes from 1 January 2027 described in this record do not alter those parts."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-38d3de0b-d1fb-4004-ac00-42b3322d7405

- inputSha256: `2b7447d0a04c25d67ef74a6e2d33f4dd249cce6b46ab6b149f8716c53abbc397`
- dependencyDigests: `{}`
- passages: royal-decree-2014-02-11/p-05589211e3b61fe065fc616f (context), royal-decree-2014-02-11/p-d09c68cacab759c5260617ca (cited), royal-decree-2014-02-11/p-cc87c613fed49858e80450a0 (context), checkinatwork-amendment-royal-decree-2026-09-16/p-8277d5f64c7644bb84f890c4 (context), checkinatwork-amendment-royal-decree-2026-09-16/p-f546d0b63c25d6d5a5e07ee9 (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-4ee23068a98e01805696b683 (context), checkinatwork-amendment-royal-decree-2026-09-16/p-d5b36c8d95586fed9cdd8a1f (context), checkinatwork-amendment-royal-decree-2026-09-16/p-58a882a36626cf89fd8e3060 (cited), checkinatwork-amendment-royal-decree-2026-09-16/p-98b23182f24e79625c7b15d8 (context), rsz-checkinatwork-rest-user-guide-1-4/p-50448e0cddc6d6b5e135d684 (context), rsz-checkinatwork-rest-user-guide-1-4/p-68ff7c556e98df0f784ab6a0 (cited), rsz-checkinatwork-rest-user-guide-1-4/p-49fb52ccdb1b96151cf17087 (context), rsz-checkinatwork-employer-management-guide/p-22a7fc9a1fe8fc55b1ac4e79 (context), rsz-checkinatwork-employer-management-guide/p-08256e122ca28d6ea4e0212b (cited), rsz-checkinatwork-employer-management-guide/p-c4d9f8f7caa2883fb6a3ebde (context), royal-decree-2014-02-11/p-4e854163fe3416e25ad9ebc5 (context), royal-decree-2014-02-11/p-e58022b4c58a122767dd15ac (cited), royal-decree-2014-02-11/p-18f3c1f7dec3f33eac8340dd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-38d3de0b-d1fb-4004-ac00-42b3322d7405","kind":"definition","title":"Royal decree 11 February 2014 art. 8: information derived from the registration keys","jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"royal-decree-2014-02-11","passageId":"p-d09c68cacab759c5260617ca","quote":"Art. 8. De inlichtingen voortvloeiend uit de in artikel 7 vermelde unieke identificatiesleutels zijn:"},{"id":"e2","sourceId":"royal-decree-2014-02-11","passageId":"p-d09c68cacab759c5260617ca","quote":"voor de identificatiegegevens van de natuurlijke persoon : naam, voornamen, nationaliteit en geboortedatum;"},{"id":"e3","sourceId":"royal-decree-2014-02-11","passageId":"p-d09c68cacab759c5260617ca","quote":"Volgende hoedanigheden worden in aanmerking genomen : werknemer, zelfstandige, werkgever, vertegenwoordiger van de opdrachtgever"},{"id":"e4","sourceId":"royal-decree-2014-02-11","passageId":"p-d09c68cacab759c5260617ca","quote":"voor de identificatiegegevens van de werkgever wanneer de natuurlijke persoon een werknemer is : het ondernemingsnummer, de naam, het adres en de rechtsvorm;"},{"id":"e5","sourceId":"royal-decree-2014-02-11","passageId":"p-d09c68cacab759c5260617ca","quote":"Ingeval van anticipatieve registratie, het tijdstip waarop de verzonden gegevens in de gegevensbank worden geregistreerd."},{"id":"e6","sourceId":"royal-decree-2014-02-11","passageId":"p-d09c68cacab759c5260617ca","quote":"de geografische omschrijving van de ligging van de tijdelijke of de mobiele bouwplaats"},{"id":"e7","sourceId":"royal-decree-2014-02-11","passageId":"p-d09c68cacab759c5260617ca","quote":"Ingeval van onmiddellijke registratie, het tijdstip waarop de verzonden gegevens in de gegevensbank worden geregistreerd."},{"id":"e8","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-f546d0b63c25d6d5a5e07ee9","quote":"Art. 4. In artikel 8 van hetzelfde besluit wordt de bepaling onder 6"},{"id":"e9","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-f546d0b63c25d6d5a5e07ee9","quote":"het tijdstip van de registratie: het tijdstip waarop de verzonden gegevens in de gegevensbank worden geregistreerd. Hiertoe plaatst de Rijksdienst voor Sociale Zekerheid een tijdstempel bij ontvangst van die gegevens."},{"id":"e10","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-58a882a36626cf89fd8e3060","quote":"Art. 8. Treden in werking op 1 januari 2027:"},{"id":"e11","sourceId":"checkinatwork-amendment-royal-decree-2026-09-16","passageId":"p-58a882a36626cf89fd8e3060","quote":"dit besluit."},{"id":"e12","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-68ff7c556e98df0f784ab6a0","quote":"givenName : string : de voornaam"},{"id":"e13","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-68ff7c556e98df0f784ab6a0","quote":"familyName : string : de familienaam"},{"id":"e14","sourceId":"rsz-checkinatwork-rest-user-guide-1-4","passageId":"p-68ff7c556e98df0f784ab6a0","quote":"name : string : benaming van de werkgever"},{"id":"e15","sourceId":"rsz-checkinatwork-employer-management-guide","passageId":"p-08256e122ca28d6ea4e0212b","quote":"Werkplaats: het adres van de werkplaats dat is verkregen door de omzetting van de gps-"},{"id":"e18","sourceId":"royal-decree-2014-02-11","passageId":"p-e58022b4c58a122767dd15ac","quote":"Inwerkingtreding : 1 april 2014"}],"actor":{"text":"Presence-registration database.","evidenceIds":["e1"]},"action":{"text":"Information derived from the art. 7 keys covers the person's name, first names, nationality and birth date; the workplace location (postal address, geographic description or geolocated coordinates); the capacity in which the person works (employee, self-employed, employer, principal's representative, the management in charge of the design and the management in charge of supervising the execution (each, if a natural person, or its representative), project coordinator, execution coordinator); employer or co-contractor identification; and the registration time.","evidenceIds":["e1","e2","e3","e4","e6"]},"conditions":[{"text":"RSZ guidance (REST user guide 1.4 and CIaO Management guide, not law): a registration read back carries the worker's first name and family name and the employer's name, which the sender does not supply, and the workplace address obtained by converting the GPS coordinates or entered manually; this matches the decree's derived information.","evidenceIds":["e12","e13","e14","e15"]}],"timing":[{"text":"Until 31 December 2026: for immediate and anticipatory registration, the time at which the sent data are recorded in the database (RSZ timestamp on receipt); for anticipatory registration the same applies when the data are changed or cancelled under art. 10.","evidenceIds":["e5","e7"]},{"text":"From 1 January 2027 point 6° is replaced: the registration time is the time at which the sent data are recorded in the database, for which RSZ places a timestamp on receipt; the distinction between immediate and anticipatory registration and the reference to changes or cancellations under art. 10 disappear (royal decree of 16 September 2026, arts. 4 and 8). Points 1° to 5° are not amended.","evidenceIds":["e8","e9","e10","e11"]}],"limitations":["Text in force until 31 December 2026: the archived Justel consolidation of royal-decree-2014-02-11, updated only to 19 December 2022. The amendment from 1 January 2027 is verified in checkinatwork-amendment-royal-decree-2026-09-16 (Justel text, numac 2026201998, Dutch) and agrees with the Gazette excerpt royal-decree-2026-09-16 of 25 September 2026; its art. 8 puts the decree in force on 1 January 2027. Justel has no consolidated version of the 2014 decree from 2027 yet, so the amended wording stated here is reconstructed from the amending instructions and stays to be checked against a consolidation. Amendments between 19 December 2022 and 16 September 2026, if any, were not checked, and title 6, chapter 1 of the Programme Act of 30 May 2026 (in force on the same date) is archived as programme-act-2026 and was read on 9 December 2026 (see the follow-up below).","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.","Follow-up 2026-12-09: title 6, chapter 1 (arts. 124 to 131) of the Programme Act of 30 May 2026 is archived as `programme-act-2026` (Justel) and was read now. It amends arts. 31ter, § 2, 31quater, § 2, 31quinquies, 31sexies and 31septies of the Welfare Act and art. 132/1 of the Social Penal Code; it does not amend the royal decree of 11 February 2014 itself, and arts. 129 and 131 leave the start to the King, at the latest 1 January 2027. Art. 124 changes the data listed in art. 31ter, § 2, first paragraph, of the Act: 5° the enterprise number of a self-employed person or helper, 6° the time of registration of each arrival on and each departure from the site, and 7° the identification number of the declaration of works. Art. 8 of the decree as amended from 1 January 2027 mentions neither the departure time nor the declaration number; for a reviewer this is a gap between the Act and the decree, not a contradiction of the claims, which describe the decree. Claims unchanged.","Follow-up 2026-12-10: RSZ's REST user guide 1.4 and CIaO Management guide (guidance) show the derived name and address data in read-back; a condition was added. The limitation on amendments between 19 December 2022 and 16 September 2026 stays: the bill, committee report 024 and Council of State advice 79.084/16 do not list amendments to the 2014 decree.","The start date of 1 January 2027 is that of the royal decree of 16 September 2026, art. 8 (legislation). RSZ and FOD WASO guidance gives 1 April 2027 for the new construction regime; that conflict is recorded in lk-967f1df8-7ac8-4563-b2f0-690eba381d53 and in the open-question register and is not settled here."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-04-01","evidenceIds":["e18"],"note":"Start date that Justel shows for the royal decree of 11 February 2014; the archived consolidation shows no later amendment of the parts of Art. 8 quoted here. From 1 January 2027 point 6° (quotes e5 and e7) is replaced by art. 4 of the royal decree of 16 September 2026; points 1° to 5° are not amended."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-47f4b3e0-0e76-43ca-babb-bc2290a1078e

- inputSha256: `a86b1f1b13baff1598cb08cb0812e2ed8a246774092925194180958ffb763387`
- dependencyDigests: `{}`
- passages: pc124-cao-2014-06-12-working-time-organisation/p-2b444c0684f87b10b1e0ac6e (context), pc124-cao-2014-06-12-working-time-organisation/p-b504ace78b675cc9a7849805 (cited), pc124-cao-2014-06-12-working-time-organisation/p-947f30e4948809623f756d17 (context), pc124-cao-2014-06-12-working-time-organisation/p-22bff2fb6029b164e38a19ea (context), pc124-cao-2014-06-12-working-time-organisation/p-36d2b6d503811a773a397f8c (cited), pc124-cao-2014-06-12-working-time-organisation/p-d5ae952339f1b1ba10a2f6fa (context), pc124-cao-2014-06-12-working-time-organisation/p-bd70deb8bff18c17a1f207f3 (context), pc124-cao-2014-06-12-working-time-organisation/p-39e6e5878da28573cb26b6a5 (cited), pc124-cao-2014-06-12-working-time-organisation/p-c8b8171120786a44943da725 (context), pc124-cao-2014-06-12-working-time-organisation/p-d2ca8b9298e38a1feaddaa38 (context), pc124-cao-2014-06-12-working-time-organisation/p-2a7cc5943fd7a93f7153881a (cited), pc124-cao-2014-06-12-working-time-organisation/p-119962e3159f3a08032b7d52 (context), pc124-cao-2014-06-12-working-time-organisation/p-6e5f04348efbb0f794ad0884 (context), pc124-cao-2014-06-12-working-time-organisation/p-a0bcdb909fd2de118d0e473e (cited), pc124-cao-2014-06-12-working-time-organisation/p-7d5aaa3f1ac2f5173032ec19 (context), pc124-cao-2014-06-12-working-time-organisation/p-4b41ac51315f844bc06b6c5e (cited), pc124-cao-2014-06-12-working-time-organisation/p-5bedb022b48629b69219fe68 (context), labour-act-1971/p-e680b244339027f674172ea0 (context), labour-act-1971/p-121770d601780853e9c32a7a (cited), labour-act-1971/p-b1b2620b0375fa0dd3c87764 (cited), labour-act-1971/p-46e096d631cc5f1c5a58fbb5 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-591fc85f3c2105a6185b3e34 (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-cf7e33d11324c9a35fd44088 (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-5149cec3fcd17412981dd2ce (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-3550dab3ca1ccd0acbd60be7 (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-f193eaf0f2bf28465df842aa (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-78c6857f57648896d8929002 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-7608da496ba98b97c7b804da (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-901c244c7e09e0ba09998904 (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-47f4b3e0-0e76-43ca-babb-bc2290a1078e","kind":"obligation","title":"PC 124 working-time CAO of 12 June 2014: completed collective accession agreement sent in duplicate to the PC 124 chair for approval by the Restricted Committee","actor":{"text":"PC 124 employer concluding a collective accession agreement (companies with a union delegation or at least 50 workers declared to RSZ at 30 June of the preceding year use this form; art. 7 § 3).","evidenceIds":["e1","e3"]},"action":{"text":"Sends the completed, dated and signed agreement in two copies (original and a copy certified by the employer) to the chair of the Joint Committee for Construction, at the Fonds voor Bestaanszekerheid, for approval by the Restricted Committee.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The accession procedure is required to raise from 91 to at most 143 hours a year the number of overtime hours based on Labour Act art. 25 or art. 26 § 1, 3° that the worker may choose not to recover (art. 26bis § 2bis non-recovery quota; CAO art. 5 § 1).","evidenceIds":["e7","e8"]},{"text":"Until 31 January 2017 the procedure was also required to raise the internal limit of art. 26bis § 1bis from 91 to at most 143 hours a year (CAO art. 4); since 1 February 2017 the Labour Act itself sets that limit at 143 hours (Act of 5 March 2017, art. 5), so no accession is needed for it.","evidenceIds":["e6","e9","e10"]}],"timing":[{"text":"The Restricted Committee decides within six weeks of receiving the complete file, extendable by two weeks; without a decision in time the agreement is deemed approved (arts. 10-11).","evidenceIds":["e4","e5"]},{"text":"General binding force: the agreement (123050/CO/124) was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 6 May 2015), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 January 2014, more than a year before 6 May 2015, so it is generally binding on all PC 124 employers and workers within its scope (art. 31 of that Act) only from 6 May 2014.","evidenceIds":["e11","e12","e13","e14","e15","e16","e17","e18"]}],"limitations":["Research package rq-a703b5e596631fadf2e0d0cbd726af1c (batch P1-039).","LR5 improvement 2026-12-11: the condition stated the art. 26bis § 1bis internal-limit increase as the current purpose; since 1 February 2017 the statutory internal limit is 143 hours, so the condition now states the § 2bis non-recovery quota as the current purpose and bounds the internal-limit purpose to 31 January 2017 (see lk-ee8be655-010c-4ce4-8927-636e8c204e33 and lk-7573c2dc-76de-4bb5-a0af-6c9b3475874c). Binding status: the royal decree of 10 April 2015 (Gazette of 6 May 2015) is archived as pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 (see timing).","Source is the deposited PC 124 collective agreement of 12 June 2014 (deposit 20 June 2014, registered 19 August 2014, registration number extracted by OCR as '1230501C0/124') with its annexed model forms; a collective agreement, not legislation. It was made generally binding by the royal decree of 10 April 2015, so it also binds PC 124 employers outside the signatory organisations (see timing). Art. 14 § 1 states indefinite duration and entry into force on 1 January 2014; check whether later PC 124 agreements (for example pc124-cao-2023-06-26-working-time-organisation, which amends other working-time agreements but was not seen to change these annexes) or the Labour Act 16 March 1971 art. 26bis as currently in force changed the procedure.","Address and body names are those printed in 2014; the fund now operates as Constructiv and current contact details were not verified.","Companies without a union delegation and with fewer than 50 workers use the separate 'accession act' with a worker consultation register (arts. 7 § 2 and 8), not covered by this proposition.","Index labels are mechanical: passage p-36d2b6d503811a773a397f8c is labelled 'Art. 7 § 2' but contains art. 9 § 2 (employer sends the signed collective accession agreement to the chair in duplicate), and p-b504ace78b675cc9a7849805 ('Art. 6') is the header of the annexed model form. The decision period and deemed approval (arts. 10-11) are treated in detail by proposition lk-caec6365; a reasoned refusal within the period means the agreement is not regarded as made under this CAO (art. 11, third paragraph).","Research proposition only, not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-b504ace78b675cc9a7849805","quote":"Cette convention d'adhésion dûment complétée, datée et signée doit être envoyée\nen double exemplaire (original et copie certifiée conforme par l'employeur), pour\napprobation par le Comité restreint de la Commission paritaire de la Construction,"},{"id":"e2","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-b504ace78b675cc9a7849805","quote":"Président de la Commission paritaire de la Construction\nFonds de Sécurité d'Existence des Ouvriers de la Construction"},{"id":"e3","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-36d2b6d503811a773a397f8c","quote":"§ 2. L'employeur communique au Président de la"},{"id":"e4","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-39e6e5878da28573cb26b6a5","quote":"van zes weken met twee weken worden verlengd."},{"id":"e5","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-2a7cc5943fd7a93f7153881a","quote":"est considéré comme ayant été approuvé."},{"id":"e6","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-a0bcdb909fd2de118d0e473e","quote":"interne de 91 heures à 143 heures maximum par"},{"id":"e7","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-4b41ac51315f844bc06b6c5e","quote":"et/ou le nombre d'heures pour lesquelles l'ouvrier"},{"id":"e8","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-4b41ac51315f844bc06b6c5e","quote":"(travaux commandés par une nécessité imprévue)"},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"overschrijden met meer dan 143 uren."},{"id":"e10","sourceId":"labour-act-1971","passageId":"p-b1b2620b0375fa0dd3c87764","quote":"(2)<W 2017-03-05/03, art. 5, 038; Inwerkingtreding : 01-02-2017>"},{"id":"e11","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-591fc85f3c2105a6185b3e34","quote":"Inhoudstafel van 6 mei 2015"},{"id":"e12","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-cf7e33d11324c9a35fd44088","quote":"10 APRIL 2015. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014"},{"id":"e13","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-5149cec3fcd17412981dd2ce","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 12 juni 2014, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de modernisering van het arbeidsrecht en wijziging van verschillende collectieve arbeidsovereenkomsten over arbeidstijdorganisatie"},{"id":"e14","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-3550dab3ca1ccd0acbd60be7","quote":"(Overeenkomst geregistreerd op 19 augustus 2014 onder het nummer 123050/CO/124)"},{"id":"e15","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-7608da496ba98b97c7b804da","quote":"Ze treedt in werking op 1 januari 2014."},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e17","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e18","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}]}
```

## lk-6700902e-a79d-45b2-b2df-d7b454b2a85b

- inputSha256: `46c787ea3cf4d015f51aa5c6d17a9714c6ee327e54fd0a3dbb8446b7c7b3e558`
- dependencyDigests: `{}`
- passages: rsz-royal-decree-1969/p-b4052f233f16758b1d6c0ecc (context), rsz-royal-decree-1969/p-89ccd63258b6fef933823e7d (cited), rsz-royal-decree-1969/p-34489f698b34797ddbda425a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6700902e-a79d-45b2-b2df-d7b454b2a85b","kind":"definition","title":"RSZ royal decree 1969 art. 24: working days are days of normal actual work, paid days without work subject to contributions, compensatory rest days (inhaalrust) other than construction compensatory rest days, and manual workers' legal holiday days up to the number of days of ordinary activity; full-time day count A/B x C rounded up (not for art. 17bis); the fourth quarter ends on 31 December","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"rsz-royal-decree-1969","passageId":"p-89ccd63258b6fef933823e7d","quote":"Voor de toepassing van dit besluit worden als arbeidsdagen in aanmerking genomen :"},{"id":"e2","sourceId":"rsz-royal-decree-1969","passageId":"p-89ccd63258b6fef933823e7d","quote":"de dagen of uren normale werkelijke arbeid;"},{"id":"e3","sourceId":"rsz-royal-decree-1969","passageId":"p-89ccd63258b6fef933823e7d","quote":"de dagen of uren waarop geen arbeid wordt verricht maar waarvoor de werknemer zijn recht op loon behoudt en waarop sociale zekerheidsbijdragen worden ingehouden;"},{"id":"e4","sourceId":"rsz-royal-decree-1969","passageId":"p-89ccd63258b6fef933823e7d","quote":"de dagen inhaalrust, andere dan inhaalrust bouwbedrijf;"},{"id":"e5","sourceId":"rsz-royal-decree-1969","passageId":"p-89ccd63258b6fef933823e7d","quote":"de dagen en uren wettelijke vakantie voor de handarbeiders"},{"id":"e6","sourceId":"rsz-royal-decree-1969","passageId":"p-89ccd63258b6fef933823e7d","quote":"A/B x C, waarbij"},{"id":"e7","sourceId":"rsz-royal-decree-1969","passageId":"p-89ccd63258b6fef933823e7d","quote":"Indien het bekomen resultaat een breuk bevat, dan wordt het resultaat naar de hogere eenheid afgerond."},{"id":"e8","sourceId":"rsz-royal-decree-1969","passageId":"p-89ccd63258b6fef933823e7d","quote":"eindigt het vierde kwartaal van elk jaar op 31 december van dat jaar en begint het eerste kwartaal van elk jaar op 1 januari van dat jaar."},{"id":"e9","sourceId":"rsz-royal-decree-1969","passageId":"p-89ccd63258b6fef933823e7d","quote":"<KB 2001-06-10/60, art. 6, 098; Inwerkingtreding : 01-01-2003>"},{"id":"e10","sourceId":"rsz-royal-decree-1969","passageId":"p-89ccd63258b6fef933823e7d","quote":"B overeenstemt met het aantal dagen van tewerkstelling voorzien in de vaste arbeidsregeling"},{"id":"e11","sourceId":"rsz-royal-decree-1969","passageId":"p-89ccd63258b6fef933823e7d","quote":"C overeenstemt met het maximaal aantal in aanmerking te nemen dagen voor een tewerkstelling in een vijfdagenweek per kwartaal."},{"id":"e12","sourceId":"rsz-royal-decree-1969","passageId":"p-89ccd63258b6fef933823e7d","quote":"die dagen worden in aanmerking genomen ten belope van het aantal dagen van gewone activiteit."},{"id":"e13","sourceId":"rsz-royal-decree-1969","passageId":"p-89ccd63258b6fef933823e7d","quote":"(Deze formule is niet van toepassing op artikel 17bis van dit besluit.)"},{"id":"e14","sourceId":"rsz-royal-decree-1969","passageId":"p-89ccd63258b6fef933823e7d","quote":"<KB 2005-11-10/48, art. 2, 126; Inwerkingtreding : 01-07-2005>"},{"id":"e15","sourceId":"rsz-royal-decree-1969","passageId":"p-89ccd63258b6fef933823e7d","quote":"de periode gedekt door de uitbetalingen waarvan de sluitingsdag in eenzelfde kalenderkwartaal is gelegen. Wanneer de laatste dag van deze periode onmiddellijk wordt gevolgd door een of meer normale rustdagen, wordt de rustdag die geen zondag is, mede in aanmerking genomen."}],"actor":{"text":"Employer declaring working days for social security.","evidenceIds":["e1"]},"action":{"text":"Counts as working days the categories listed in art. 24, 1deg, and converts them for full-time workers with A/B x C, rounding up.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"conditions":[{"text":"A is the days under 1deg; B the days of employment in the fixed work schedule (or the reference person's maximum per quarter); C the maximum days for a five-day week per quarter.","evidenceIds":["e6","e10","e11"]}],"exceptions":[{"text":"Construction compensatory rest days (inhaalrust bouwbedrijf) are not counted as working days.","evidenceIds":["e4"]},{"text":"Manual workers' legal holiday days count only up to the number of days of ordinary activity.","evidenceIds":["e5","e12"]},{"text":"The A/B x C formula does not apply to art. 17bis of the decree.","evidenceIds":["e13"]}],"timing":[{"text":"A quarter is the period covered by payments whose closing day falls in the same calendar quarter; where the last day of that period is immediately followed by one or more normal rest days, the rest day that is not a Sunday is also counted. By derogation, the fourth quarter always ends on 31 December and the first starts on 1 January. Article in force since 1 January 2003.","evidenceIds":["e8","e9","e15"]}],"limitations":["Research package rq-b1d9200b9f5cc1461b1c30b99479f34b. Passage p-89ccd63258b6fef933823e7d is art. 24.","Royal decree of 28 November 1969 implementing the Act of 27 June 1969 on social security for employees (Belgian Official Gazette 5 December 1969, in force 1 January 1970), archived Justel consolidated Dutch text with updates to 17 July 2026 (title passage p-31eb33aa4714c070f7f2c9a4). It is legislation (royal decree) and binding; amounts cited are those in the consolidated text and may since have been indexed or changed by later royal decrees not checked here.","The archived HTML renders the degree and paragraph signs and some accented letters as U+FFFD, and keeps Justel amendment markers such as [9 ... ]9 inline; quotes avoid those characters or keep them exactly as extracted.","For Flie: approved time records and absence types feed the day counts in the payroll file; this definition explains why construction rest days are kept as a separate code. No calculation built from it.","LR5 improvement 2026-12-11: title wording corrected to compensatory rest days (inhaalrust); the holiday-day limit (e12) and the art. 17bis carve-out of the formula (e13) were added.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2005-07-01","evidenceIds":["e14"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 24. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-95fdd50a-94cc-44d2-9a97-2f2ce8a383af

- inputSha256: `123ac94d2864ca32900e9a37aea3fd6c1a87830b22b070fe81f4aff76d3cfdd8`
- dependencyDigests: `{}`
- passages: programme-act-2026/p-6ddb6a41b98cf86ba71cdfda (context), programme-act-2026/p-c413117258a104c27d2b409b (cited), programme-act-2026/p-7909b514d3e8858d6b7fedfb (cited), programme-act-2026/p-82f7bd926ac983d912eac507 (context), income-tax-code-art-275-5-income-2026/p-54f596b7fda72274795960da (context), income-tax-code-art-275-5-income-2026/p-29315a0fe98fff43446d9474 (cited), income-tax-code-art-275-5-income-2026/p-943d61f6c2fe23976457d5ad (context), income-tax-code-art-275-5-income-2026/p-4500cac5b5f4a47e21e163d6 (context), income-tax-code-art-275-5-income-2026/p-8e67ee0e9ea68f8ac2f18d59 (cited), income-tax-code-art-275-5-income-2026/p-5df3128b5bbbadbb8420ed5f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-95fdd50a-94cc-44d2-9a97-2f2ce8a383af","kind":"definition","title":"Shift premium and night premium definitions for the withholding tax exemption for shift and night work (Programme Act 2026, arts. 34 and 35)","actor":{"text":"Employers applying the partial exemption from paying over withholding tax for shift and night work under art. 275^5 of the Income Tax Code 1992.","evidenceIds":["e1"]},"action":{"text":"For §§ 1 and 3, a shift premium is a premium for shift work that raises the hourly pay for an hour worked in shifts by at least 2% and is laid down in a collective agreement, the work rules or the employment contract; a night premium under § 2 also counts as a shift premium for §§ 1 and 3. § 1/1, which applies only to remuneration paid or attributed until 31 December 2026, uses the definition of § 1. For § 2, a night premium is a premium granted for night work in accordance with art. 35, §§ 2 to 5, of the Labour Act of 16 March 1971 that raises the hourly pay for a night hour by at least 12% and is laid down in the same way. The words 'performances between 20:00 and 06:00' in § 2 are replaced by night work as defined in art. 35, § 1, of the Labour Act.","evidenceIds":["e1","e2","e3","e5","e6","e7","e8","e9"]},"conditions":[{"text":"A shift premium (§§ 1 and 3) or night premium (§ 2) must be laid down in a collective labour agreement, the work rules or an employment contract between employer and worker.","evidenceIds":["e1","e3"]}],"exceptions":[{"text":"§ 5, the scheme for team work on immovable property carried out on location, has its own test: an enterprise covered by § 5 that pays or grants the minimum gross hourly wage of that paragraph (EUR 17.64, the indexed amount in the archived text for income 2026) is deemed to have paid or granted a shift premium as referred to in § 1, first paragraph.","evidenceIds":["e10","e11"]}],"timing":[{"text":"Section 4 applies to remuneration paid or attributed from 1 June 2026.","evidenceIds":["e4"]}],"quantities":[{"text":"Shift premium (§§ 1 and 3) at least 2% of hourly pay for a shift hour; night premium (§ 2) at least 12% of hourly pay for a night hour.","evidenceIds":["e1","e3"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Source is the archived Justel page of the Programme Act of 30 May 2026 as published (Belgian Official Gazette of 1 June 2026). It shows amending wording only, not the consolidated amended codes.","The archived HTML renders some characters (degree sign, paragraph sign, accented letters) as U+FFFD and flattens superscript article numbers (for example 'artikel 2755' is art. 275^5 ITC 1992 and '2750/2' is a new art. 275^0/2 or similar); quotes keep the extracted characters.","Flie does not compute payroll or withholding tax; this is context for payroll-export reconciliation only. Current force and later amendments not verified.","Cross-check 2026-12-08: labour-act-1971 art. 35 (Justel, text updated to 1 June 2026; p-d2468476d92d8240d8cc36be), § 1, defines night work as work between 20:00 and 06:00; §§ 2 to 5 set a 23:00 to 06:00 window and a minimum premium for the distribution and related sectors (listed joint committees do not include PC 124). Consolidated art. 275/5 is now archived (income-tax-code-art-275-5-income-2026, FisconetPlus): its header records that § 1, seventh paragraph, and § 2, second and sixth paragraphs, as replaced by Programme Act 2026 arts. 34 and 35, apply to remuneration paid from 1 June 2026 (p-d7356a0779aadeba1702d2fc); § 1 (p-54f596b7fda72274795960da) has the shift-work definition, the 22.8 pct. rate and the shift premium of at least 2 pct. laid down in a CAO, the work rules or the employment contract; § 2 (p-943d61f6c2fe23976457d5ad) has the night-work 22.8 pct. rate and the night premium of at least 12 pct. under art. 35, §§ 2 to 5, of the Labour Act. The temporary § 1/1 inserted by various-fiscal-provisions-act-2024-05-12 art. 68 (p-669bc7eac53eb13a42f1e380) applies only to remuneration paid until 31 December 2026. Whether construction shift work commonly qualifies was not analysed. Current force not certified.","Cross-check 2026-12-08: the erratum of 19 June 2026 (programme-act-2026-erratum-gazette-2026-06-19, passage p-43d2cc7ea641ddd3ef34418a, Belgian Official Gazette p. 32763) does not correct Programme Act arts. 34 and 35; its only correction concerns the French text of Annex 1, chapter 3, section 35 of the Programme Act (Gazette of 1 June 2026, p. 29.761): item VII.3.1.3 reads 'Demande d'autorisation de fermeture temporaire d'une officine pharmaceutique' instead of '... fermeture temporaire ou définitive ...'.","Cross-check 2026-12-08: circular-2021-c-99-one-third-norm (16 November 2021, not law; p-b0105ce63820c57a12bf92dc, p-089f2921d45be64da64d31bd) requires for art. 275/5 §§ 1 and 2 that a shift premium (ploegenpremie) is paid, without a minimum percentage; defines night work for the exemption as work between 20:00 and 06:00, excluding workers who only work between 06:00 and 24:00 or usually start from 05:00; and for § 5 treats a minimum gross hourly wage paid to the team as meeting the premium requirement, which § 5, second paragraph, of the Code itself provides. It predates the 2% and 12% minimums of arts. 34 and 35 and does not contradict them. fisconet-faq-shift-night-work-one-third-norm (updated to 31 August 2015) covers only the one-third norm; fisconet-commentary-art-275-5-cit92 lists circulars and case law, including Constitutional Court judgment 74/2026 of 18 June 2026 on the shift-work definition (p-69b9488db2595cacb49b38c4); that judgment is now archived as constitutional-court-2026-074 and holds that the requirement of art. 275/5, § 2, 1° (as applicable for assessment year 2018) that teams follow each other in the course of the day does not breach arts. 10, 11 and 172 of the Constitution (p-db0e40337a33c3a3feff89d4)."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"programme-act-2026","passageId":"p-c413117258a104c27d2b409b","quote":"die de bezoldiging die aan de werknemer wordt toegekend voor een in ploegenarbeid gepresteerd uur ten minste 2 pct. doet toenemen en indien deze bij cao, in het arbeidsreglement of in een arbeidsovereenkomst tussen de werkgever en de werknemer is vastgelegd."},{"id":"e2","sourceId":"programme-act-2026","passageId":"p-c413117258a104c27d2b409b","quote":"worden de woorden \"prestaties verrichten tussen 20 uur en 6 uur\" vervangen door de woorden \"nachtarbeid verrichten, zoals bedoeld in artikel 35, "},{"id":"e3","sourceId":"programme-act-2026","passageId":"p-c413117258a104c27d2b409b","quote":"die de bezoldiging die aan de werknemer wordt toegekend voor een in nachtarbeid gepresteerd uur ten minste 12 pct. doet toenemen"},{"id":"e4","sourceId":"programme-act-2026","passageId":"p-7909b514d3e8858d6b7fedfb","quote":"Art. 35. Deze afdeling is van toepassing op de bezoldigingen die vanaf 1 juni 2026 worden betaald of toegekend."},{"id":"e5","sourceId":"programme-act-2026","passageId":"p-c413117258a104c27d2b409b","quote":"Voor de toepassing van deze paragraaf en paragraaf 3 wordt onder ploegenpremie, een premie verstaan"},{"id":"e6","sourceId":"programme-act-2026","passageId":"p-c413117258a104c27d2b409b","quote":"Een nachtpremie bedoeld in paragraaf 2, zesde lid, wordt voor de toepassing van deze paragraaf en paragraaf 3 eveneens als ploegenpremie aangemerkt."},{"id":"e7","sourceId":"programme-act-2026","passageId":"p-c413117258a104c27d2b409b","quote":"Voor de toepassing van deze paragraaf wordt onder nachtpremie, een premie begrepen"},{"id":"e8","sourceId":"income-tax-code-art-275-5-income-2026","passageId":"p-29315a0fe98fff43446d9474","quote":"Voor de toepassing van deze paragraaf wordt onder ploegenpremie, de premie verstaan bedoeld in paragraaf 1, zevende lid."},{"id":"e9","sourceId":"income-tax-code-art-275-5-income-2026","passageId":"p-29315a0fe98fff43446d9474","quote":"Deze paragraaf is enkel van toepassing op bezoldigingen die tot 31 december 2026 worden betaald of toegekend."},{"id":"e10","sourceId":"income-tax-code-art-275-5-income-2026","passageId":"p-8e67ee0e9ea68f8ac2f18d59","quote":"Indien deze ondernemingen het in het vorige lid beoogde bruto uurloon, voor inhouding van de persoonlijke sociale zekerheidsbijdrage, van minstens 17,64 euro (geïndexeerd bedrag), betalen of toekennen, worden zij geacht een ploegenpremie als bedoeld in § 1, eerste lid te hebben betaald of toegekend."},{"id":"e11","sourceId":"income-tax-code-art-275-5-income-2026","passageId":"p-8e67ee0e9ea68f8ac2f18d59","quote":"De in deze paragraaf bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing geldt enkel voor de belastbare bezoldigingen van de werknemers die in ploegverband werken in onroerende staat verrichten op locatie."}]}
```

## lk-9c6785f7-e02f-4dd5-b9c0-fba3340524d0

- inputSha256: `c47a69d4f0fcd30e2bbefb19af35f23637052a8ede4f74f21dd5e752f8a4508b`
- dependencyDigests: `{}`
- passages: royal-decree-38-1967/p-1021c54531de4522bf34e157 (context), royal-decree-38-1967/p-18a048a20d4381df95883dd1 (cited), royal-decree-38-1967/p-a6871f1e056673b13f961a38 (context), royal-decree-38-1967/p-c86bfa37bb258569bb146e84 (cited), royal-decree-38-1967/p-c9843e905de211d1e55aaaf6 (cited), royal-decree-38-1967/p-6f73017ee65383cf65a7c6d6 (context), programme-act-2026/p-dc87e38539ba4a87762e31f5 (context), programme-act-2026/p-68630e150f3dac5bd771768c (cited), programme-act-2026/p-318680cd8e87937aa97864ab (context), royal-decree-38-1967/p-4c6c87b18309417acc0e3a2c (context), royal-decree-38-1967/p-480d18105e50960318975559 (cited), royal-decree-38-1967/p-072f5b1e24ca60449d04edec (context), rsvz-index-royal-decree-2025-11-25/p-36536957895e4e7b599e5155 (context), rsvz-index-royal-decree-2025-11-25/p-81cb17e8ca081ab0a73e28b2 (cited), rsvz-index-royal-decree-2025-11-25/p-cb7f929800f8beb7018a62ca (context), royal-decree-38-1967/p-2f2ee966dc507a7bc4fe10a6 (cited), royal-decree-38-1967/p-0f8b25bafad149baef83f111 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9c6785f7-e02f-4dd5-b9c0-fba3340524d0","kind":"deadline","title":"Royal Decree No. 38 art. 17ter: procedure and notice deadline for art. 17bis fines on clients and contractors","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"royal-decree-38-1967","passageId":"p-18a048a20d4381df95883dd1","quote":"artikel 21, § 5, belast met het dagelijks beheer van het Rijksinstituut, of daartoe door hem aangewezen"},{"id":"e2","sourceId":"royal-decree-38-1967","passageId":"p-18a048a20d4381df95883dd1","quote":"Deze verweermiddelen moeten worden ingediend binnen een termijn van dertig dagen vanaf"},{"id":"e3","sourceId":"royal-decree-38-1967","passageId":"p-18a048a20d4381df95883dd1","quote":"Deze beslissing vermeldt het bedrag van de geldboete en is met redenen omkleed."},{"id":"e4","sourceId":"royal-decree-38-1967","passageId":"p-18a048a20d4381df95883dd1","quote":"bedoeld in artikel 17bis, §§ 1ter of 1quinquies, desgevallend aan de betrokken vennootschap"},{"id":"e5","sourceId":"royal-decree-38-1967","passageId":"p-18a048a20d4381df95883dd1","quote":"uiterlijk binnen een termijn van twaalf maanden na:"},{"id":"e6","sourceId":"royal-decree-38-1967","passageId":"p-18a048a20d4381df95883dd1","quote":"- de vaststelling van de inbreuk, voor wat betreft de gevallen bedoeld in artikel 17bis, §§ 1ter, 1quater of\n1quinquies.]5"},{"id":"e7","sourceId":"royal-decree-38-1967","passageId":"p-c86bfa37bb258569bb146e84","quote":"De erkende sociale verzekeringskassen voor zelfstandigen worden belast met de inning en de invordering van\nde administratieve geldboete."},{"id":"e8","sourceId":"royal-decree-38-1967","passageId":"p-c86bfa37bb258569bb146e84","quote":"In geval van een sanctie bedoeld in artikel 17bis, § 1quinquies, is het sociaal verzekeringsfonds waarbij de\nopdrachtgever of aannemer aangesloten is op het ogenblik waarop de beslissing tot oplegging van de geldboete"},{"id":"e9","sourceId":"royal-decree-38-1967","passageId":"p-18a048a20d4381df95883dd1","quote":"[6 Indien de betrokkene noch in België, noch in het buitenland een gekende woonplaats of verblijfplaats heeft, of\nindien de vennootschap geen gekend adres heeft, kan de kennisgeving van de mogelijkheid tot het opleggen van"},{"id":"e10","sourceId":"royal-decree-38-1967","passageId":"p-c86bfa37bb258569bb146e84","quote":"artikel 17bis, § 1bis of artikel 17bis, § 1ter.]6"},{"id":"e11","sourceId":"royal-decree-38-1967","passageId":"p-c9843e905de211d1e55aaaf6","quote":"(6)<W 2026-05-30/01, art. 143, 100; Inwerkingtreding : 11-06-2026>"},{"id":"e12","sourceId":"programme-act-2026","passageId":"p-68630e150f3dac5bd771768c","quote":"meegedeeld worden aan de hoofdelijk aansprakelijke bedoeld in, naargelang het geval, artikel 15, "},{"id":"e13","sourceId":"royal-decree-38-1967","passageId":"p-480d18105e50960318975559","quote":"doch evenwel begrensd tot een bedrag van 2.232,14 euro"},{"id":"e14","sourceId":"royal-decree-38-1967","passageId":"p-480d18105e50960318975559","quote":"Het bedrag\nvan 2.232,14 euro is gekoppeld aan het indexcijfer bedoeld in artikel 14, § 1, en wordt op 1 januari van ieder jaar\naangepast."},{"id":"e15","sourceId":"rsvz-index-royal-decree-2025-11-25","passageId":"p-81cb17e8ca081ab0a73e28b2","quote":"vastgesteld op 676,50/142,75."},{"id":"e16","sourceId":"royal-decree-38-1967","passageId":"p-2f2ee966dc507a7bc4fe10a6","quote":"Bij herhaling binnen het jaar dat volgt op de datum van kennisgeving van de beslissing tot oplegging van de\nadministratieve geldboete bedoeld in § 1quinquies, kan een administratieve geldboete van het dubbele van het\nbedrag bedoeld in artikel 15/1, § 6, worden opgelegd."},{"id":"e17","sourceId":"royal-decree-38-1967","passageId":"p-480d18105e50960318975559","quote":"Loopt een administratieve geldboete ten bedrage van het bedrag bedoeld in artikel 15/1, § 6, op\nper vastgestelde inbreuk"}],"actor":{"text":"The RSVZ official in charge of daily management, or officials designated by him.","evidenceIds":["e1"]},"action":{"text":"Imposes art. 17bis administrative fines by a reasoned decision stating the amount, after the person concerned could present a defence; the decision is sent by registered letter, where relevant to the company concerned.","evidenceIds":["e1","e3","e4"]},"conditions":[{"text":"The person concerned may submit a defence before the decision.","evidenceIds":["e2"]},{"text":"Where the person has no known residence in Belgium or abroad, or the company has no known address, the notice of the possible fine and the decision may be sent by registered or equivalent dated, assured-delivery means to the jointly liable person under art. 15 § 1 third paragraph, art. 17bis § 1bis or art. 17bis § 1ter (inserted by art. 143 of the Programme Act of 30 May 2026, in force 11 June 2026 per Justel).","evidenceIds":["e9","e10","e11","e12"]}],"timing":[{"text":"Defence must be submitted within thirty days from the notice of the possible fine.","evidenceIds":["e2"]},{"text":"For fines under art. 17bis §§ 1ter, 1quater and 1quinquies (including non-payment of the art. 15/1 withholding), notice of the possible fine must be given at the latest within twelve months after the infringement is established.","evidenceIds":["e5","e6"]},{"text":"Collection and recovery are done by the recognised social insurance funds; for a § 1quinquies fine, the fund with which the client or contractor is affiliated when the decision is served, or was last affiliated, is competent.","evidenceIds":["e7","e8"]}],"quantities":[{"text":"Thirty days for the defence; twelve months for the notice.","evidenceIds":["e2","e5"]},{"text":"Art. 17bis § 1quinquies fine: equal to the art. 15/1 § 6 amount per established infringement, capped at EUR 2,232.14, linked to the art. 14 § 1 index and adjusted on 1 January; 2026 art. 14 § 1 fraction 676,50/142,75.","evidenceIds":["e13","e14","e15","e17"]},{"text":"On repetition within the year following notification of the decision imposing the § 1quinquies fine, a fine of double the art. 15/1 § 6 amount may be imposed (art. 17bis § 2/1); that paragraph states no cap.","evidenceIds":["e16"]}],"limitations":["Justel consolidated Dutch text (amendments published up to 1 June 2026) and the Justel copies of the Programme Act of 30 May 2026 and the royal decree of 25 November 2025 only; verify the authentic Belgisch Staatsblad publications and any amendment or implementing decree published after 1 June 2026 before relying on them.","Research proposition only; empty arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and no executable rule.","Indexation checked 2026-12-08: royal-decree-38-1967 (Justel consolidation to amendments published by 1 June 2026) links the amount to 'het indexcijfer bedoeld in artikel 14, § 1' and adjusts it on 1 January each year. Art. 14 § 1 ties the amounts it names to consumer price index 142.75 and multiplies them, for each contribution year, by a fraction the King sets with denominator 142.75; rsvz-index-royal-decree-2025-11-25 art. 1, 2° (in force 1 January 2026, art. 2) sets that fraction for 2026 at 676,50/142,75. Neither art. 15/1 nor art. 17bis spells out a formula or a rounding rule for their own amounts, so the method is not confirmed by the text. As a consistency check only: applying the 2026 art. 14 § 1 fraction gives 558.55 x 676.50/142.75 = 2,646.9988 (EUR 2,647.00 rounded to the cent) and 2,232.14 x 676.50/142.75 = 10,578.2326 (EUR 10,578.23), exactly the RSVZ guidance figures. The differences are therefore explained by yearly indexation, not by a royal decree raising the threshold. The art. 11 § 3 fraction 676,50/630,85 in art. 1, 1° of the same decree concerns provisional contributions on income and is not the index these articles name.","The paragraph inserted by art. 143 of the Programme Act of 30 May 2026 names only jointly liable persons under art. 15 § 1 third paragraph and art. 17bis §§ 1bis and 1ter; as read, it gives no alternative route for notifying a § 1quinquies withholding fine to a client or contractor without a known address. The labour-court appeal within two months (art. 17quater) is not covered here."]}
```

## lk-bbe539e2-79d7-4141-9d1b-56bc772d16ea

- inputSha256: `ee9faee336e26ece5ced17792a9ad663278953931bd220ed05b2fde86cbb66c8`
- dependencyDigests: `{}`
- passages: programme-act-2023-12-22/p-79932ee0d71129741260fe12 (context), programme-act-2023-12-22/p-094699b71f8780533071e873 (cited), programme-act-2023-12-22/p-c4ef53d2a8c759701a341dd7 (cited), programme-act-2023-12-22/p-8e9d9e45ea7351d0d4b4997a (context), rsvz-index-royal-decree-2025-11-25/p-36536957895e4e7b599e5155 (context), rsvz-index-royal-decree-2025-11-25/p-81cb17e8ca081ab0a73e28b2 (cited), rsvz-index-royal-decree-2025-11-25/p-cb7f929800f8beb7018a62ca (context), rsvz-withholding/p-5f368046fac871b02eed15f9 (context), rsvz-withholding/p-cad576cd9653848a9dc1675c (cited), rsvz-withholding/p-58f81968a90bdee165ffc20f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bbe539e2-79d7-4141-9d1b-56bc772d16ea","kind":"financial","title":"Administrative fine for a principal or contractor that fails to transfer the RSVZ withholding: the withholding amount, capped at indexed EUR 2,232.14","actor":{"text":"A principal or contractor that has not made the transfer required by article 15/1, paragraph 6, where the infringement is established by a competent RSVZ official; the competent social insurance fund is the one the principal or contractor is (or was last) affiliated to when the decision is served.","evidenceIds":["e1","e5"]},"action":{"text":"Incurs an administrative fine equal to the amount referred to in article 15/1, paragraph 6, per established infringement, capped at a base amount of EUR 2,232.14 that is indexed on 1 January each year (EUR 10,578.23 for 2026 according to RSVZ guidance).","evidenceIds":["e1","e7"]},"conditions":[{"text":"Where mitigating circumstances exist, the official may impose a fine below that amount but not below 40 percent of it.","evidenceIds":["e2"]}],"timing":[{"text":"Notice of the possible fine must be given at the latest within twelve months after the infringement is established.","evidenceIds":["e4"]},{"text":"On repetition within the year following notification of the fine decision, a fine of double the paragraph 6 amount may be imposed.","evidenceIds":["e3"]}],"quantities":[{"text":"Cap: base amount EUR 2,232.14, linked to the index in article 14, paragraph 1, adjusted on 1 January each year. For 2026 the article 14, paragraph 1 fraction is 676.50/142.75, which gives EUR 10,578.23, the cap stated by RSVZ guidance (INSTRUCTION, not law).","evidenceIds":["e1","e6","e7"]},{"text":"Mitigated minimum 40 percent; repetition double the paragraph 6 amount.","evidenceIds":["e2","e3"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Evidence is the archived Dutch consolidated eJustice text of the Programme Act of 22 December 2023 (NUMAC 2023048600, published 29 December 2023, text updated to 2 July 2026). It shows the amending article as enacted, not the current consolidated wording of the amended instrument; check later amendments of Royal Decree no. 38 (or the Code of Economic Law) and the French text in the Belgian Official Gazette.","Competence: the social insurance fund to which the principal or contractor is affiliated when the decision is served, or was last affiliated, is competent (e5). Cross-check 2026-12-08: royal-decree-38-1967 (Justel consolidation to amendments published by 1 June 2026, copy dated 9 June 2026) art. 17ter (passages p-1021c54531de4522bf34e157, p-18a048a20d4381df95883dd1, p-c86bfa37bb258569bb146e84) requires notice of the possible fine within twelve months after the infringement is established for §§ 1ter, 1quater and 1quinquies, a defence within thirty days, a reasoned decision by registered letter, collection by the social insurance funds (for § 1quinquies the fund of the principal or contractor at notification or last affiliation), and treats the fines as social contributions for collection; the Programme Act of 30 May 2026 art. 143 (programme-act-2026 p-68630e150f3dac5bd771768c) adds notice to the jointly liable person where no address is known. Current force not certified.","Cross-check 2026-12-08: royal-decree-38-1967 (Justel consolidation to amendments published by 1 June 2026, copy dated 9 June 2026) art. 17bis, § 1quinquies (passage p-480d18105e50960318975559) sets the fine for not transferring the withholding at the amount referred to in art. 15/1, § 6 (15% of the amount owed, excluding VAT) per infringement, capped at EUR 2,232.14 linked to the art. 14, § 1 index; § 2 (p-072f5b1e24ca60449d04edec) allows a reduction to 40% for mitigating circumstances; § 2/1 (p-2f2ee966dc507a7bc4fe10a6) allows double the § 6 amount on repetition within a year. RSVZ guidance (rsvz-withholding p-cad576cd9653848a9dc1675c) states a cap of EUR 10,578.23 for 2026; 10,578.23/2,232.14 is about 4.739, the same ratio as the 2026 threshold to EUR 558.55, consistent with indexation of the statutory base amount. Correction 2026-12-08: the coefficient is archived (rsvz-index-royal-decree-2025-11-25, see the index cross-check line). Current force not certified.","Cross-check 2026-12-08: rsvz-index-royal-decree-2025-11-25 (royal decree of 25 November 2025, Belgian Official Gazette 5 December 2025, in force 1 January 2026; title p-a1ccda9c0691cabdda4fbbec, art. 2 p-cb7f929800f8beb7018a62ca) art. 1, 2° (p-81cb17e8ca081ab0a73e28b2) sets the fraction of royal decree no. 38 art. 14, § 1 for the contributions due for 2026 at 676.50/142.75 (about 4.73905). royal-decree-38-1967 art. 14, § 1 (p-c52c3e95f94f083526d91b76) ties its amounts to index 142.75 and multiplies them each year by that fraction; art. 15/1, § 1, 5° (p-598ed73ca5f65638c93131da) and art. 17bis, § 1quinquies (p-480d18105e50960318975559) link EUR 558.55 and EUR 2,232.14 to the art. 14, § 1 index and adjust them each 1 January. EUR 558.55 × 676.50/142.75 = EUR 2,646.9988 (EUR 2,647.00 rounded) and EUR 2,232.14 × 676.50/142.75 = EUR 10,578.2326 (EUR 10,578.23 rounded), which are the RSVZ guidance figures for 2026. The index decree names only arts. 11 and 14 of royal decree no. 38, not arts. 15/1 or 17bis, and no archived text states the rounding; that this fraction is the coefficient for these two amounts follows from the 'gekoppeld aan het indexcijfer bedoeld in artikel 14, § 1' wording and is confirmed by the arithmetic and the guidance. The fraction covers 2026 only; each later year needs its own decree. Current force not certified.","Cross-check 2026-12-08: dlpa-withholding-self-employed-2026-10-01 (private-sector commentary, not law and not an official RSVZ, RSZ or FOD Financiën position; it carries less weight than their guidance and none against the law text; p-7c1d5dff22339172a4742dfb) gives the fine as 15% of the invoice amount, capped at EUR 10,578.23 for 2026, doubled without cap on repeated non-compliance, and a red status for a principal in the construction or cleaning sector that leaves the fine unpaid. The cap matches the RSVZ guidance and the index computation; the doubling matches royal-decree-38-1967 art. 17bis, § 2/1 (p-2f2ee966dc507a7bc4fe10a6: double the art. 15/1, § 6 amount on repetition within a year, no cap stated).","Contradiction: dlpa-withholding-self-employed-2026-10-01 (p-a1c29d4f3fec3af9eb3cc400, p-7c1d5dff22339172a4742dfb) says a principal that does not apply the RSVZ withholding can also be held liable for the (sub)contractor's debts, whereas royal-decree-38-1967 art. 15/1 (p-2568cc1f49a6be9966f4b97e to p-d1fd1bc5f33efbce48d7361d) contains no joint liability of the principal and art. 17bis, § 1quinquies (p-480d18105e50960318975559) provides only the fine. No archived text found supports DLPA's statement; it is private commentary and does not override the law text.","Cross-check 2026-12-08: liantis-rsvz-withholding (guidance, not law; p-b8c2a48ad25602f8c4d9af8a) gives the fine as 15% of the invoice amount (with a cap), doubled without cap on repeated non-compliance, and warns that a principal in construction or cleaning that leaves the fine unpaid can itself show red. oeccbb-inasti-withholding-2026-10-26 (guidance, not law; p-d18d3bac23a17600b926177c, p-30d77c2f99fc61e4d60d94c2) cites INASTI for 15% of the total invoice amount capped at EUR 10,578.23 for 2026, indexed each year; it says the base (excluding or including VAT) must be checked against the consolidated art. 15/1, that the preliminary draft before the General Management Committee (opinion 2023/17) set the fine equal to the amount that should have been withheld, and that an unpaid fine is itself a counted social debt. The archived art. 17bis, § 1quinquies (royal-decree-38-1967 p-480d18105e50960318975559) answers OECCBB's open point: the fine is the art. 15/1, § 6 amount (15% excluding VAT) per infringement, capped at indexed EUR 2,232.14, and § 2/1 (p-2f2ee966dc507a7bc4fe10a6) doubles it on repetition within a year. Neither guidance source mentions joint liability of the principal, which supports the law text against DLPA's statement.","Cross-check 2026-12-08: chamber-dossier-56k1378-programme-act-2026 (Chamber procedure page, not law; p-906b1be9578167fef9fab092) records the bill as DOC 56K1378/001, filed 23 February 2026, adopted by the Chamber on 28 May 2026, the Act dated 30 May 2026 and published in the Belgian Official Gazette of 1 June 2026 (no. 119). The dossier page lists documents and dates only; it does not show the content or numbering of the articles as enacted.","Cross-check 2026-12-09 (RSZ notice, not law; rsz-withholding-contractors-clients-notice p-40118ea9112b643eccb7f27c): RSZ confirms that the RSVZ fine for not withholding 'kan ervoor zorgen dat men op de website www.checkinhoudingsplicht.be wordt weergegeven als zijnde onderworpen aan de inhoudingsplicht', i.e. the fine counts as a social debt of the payer itself. For the self-employed part the notice names only this fine; it describes the equal surcharge and the joint liability under the RSZ regime. It gives no amount or cap.","Cross-check 2026-12-10 (Council of State advice 74.803, not law; council-of-state-advice-74803-programme-act-2023 passages p-086577b3c47f9ec9b3087019, p-6e5d74321a09477b0ccc47c0): the preliminary draft set the fine at the amount to be withheld 'waarbij niet in een maximumgrens voor het boetebedrag wordt voorzien'; the Council found the delegate's justification unconvincing and said that, if the fine stays linked to the withholding, 'zal in elk geval een maximumplafond moeten worden bepaald'. The enacted art. 17bis, § 1quinquies caps the fine at EUR 2,232.14, indexed (programme-act-2023-12-22 passage p-094699b71f8780533071e873). The cap is consistent with that remark, but no saved text states that it was added because of it; the advice adds no rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from programme-act-2023-12-22 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: wording about the record's editing history was shortened; no legal content changed."],"jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"programme-act-2023-12-22","passageId":"p-094699b71f8780533071e873","quote":"\" § 1quinquies. Loopt een administratieve geldboete ten bedrage van het bedrag bedoeld in artikel 15/1, § 6, op per vastgestelde inbreuk, doch evenwel begrensd tot een bedrag van 2.232,14 euro, de opdrachtgever of aannemer die de in artikel 15/1, § 6, bedoelde storting niet verricht heeft en wanneer deze inbreuk vastgesteld is door een bevoegde ambtenaar van het Rijksinstituut voor de sociale verzekeringen der zelfstandigen. Het bedrag van 2.232,14 euro is gekoppeld aan het indexcijfer bedoeld in artikel 14, § 1, en wordt op 1 januari van ieder jaar aangepast.\";"},{"id":"e2","sourceId":"programme-act-2023-12-22","passageId":"p-094699b71f8780533071e873","quote":"\"De ambtenaar bedoeld bij artikel 17ter kan, wanneer verzachtende omstandigheden aanwezig zijn, een administratieve geldboete onder het in § 1, § 1ter en § 1quater vermelde minimumbedrag of onder het in § 1quinquies vermelde bedrag opleggen zonder dat de geldboete lager mag zijn dan 40 pct. van dat bedrag.\";"},{"id":"e3","sourceId":"programme-act-2023-12-22","passageId":"p-094699b71f8780533071e873","quote":"Bij herhaling binnen het jaar dat volgt op de datum van kennisgeving van de beslissing tot oplegging van de administratieve geldboete bedoeld in § 1quinquies, kan een administratieve geldboete van het dubbele van het bedrag bedoeld in artikel 15/1, § 6, worden opgelegd.\"."},{"id":"e4","sourceId":"programme-act-2023-12-22","passageId":"p-c4ef53d2a8c759701a341dd7","quote":"\"De kennisgeving van de mogelijkheid tot het opleggen van de administratieve geldboete dient te gebeuren uiterlijk binnen een termijn van twaalf maanden na:\n- de effectieve aansluiting bij een sociale verzekeringsfonds voor zelfstandigen in de gevallen bedoeld in artikel 17bis, § 1, 1° ;\n- de kennisname van het feit door het Rijksinstituut voor de sociale verzekeringen der zelfstandigen, voor wat betreft de gevallen bedoeld in artikel 17bis, § 1, 2° en 3° en § 1bis;\n- de vaststelling van de inbreuk, voor wat betreft de gevallen bedoeld in artikel 17bis, §§ 1ter, 1quater of 1quinquies.\";"},{"id":"e5","sourceId":"programme-act-2023-12-22","passageId":"p-c4ef53d2a8c759701a341dd7","quote":"In geval van een sanctie bedoeld in artikel 17bis, § 1quinquies, is het sociaal verzekeringsfonds waarbij de opdrachtgever of aannemer aangesloten is op het ogenblik waarop de beslissing tot oplegging van de geldboete betekend wordt, of het laatst aangesloten was, bevoegd.\"."},{"id":"e6","sourceId":"rsvz-index-royal-decree-2025-11-25","passageId":"p-81cb17e8ca081ab0a73e28b2","quote":"vastgesteld op 676,50/142,75."},{"id":"e7","sourceId":"rsvz-withholding","passageId":"p-cad576cd9653848a9dc1675c","quote":"met een plafond van 10.578,23 euro voor 2026 (jaarlijks te indexeren)."}]}
```

## lk-bdef07ad-8a87-4a47-bb51-ecf6dd554edd

- inputSha256: `00f09dba56a7c7d870f2317f51162b4a0dbf6438fa4dc7efc58a947bba6123cf`
- dependencyDigests: `{}`
- passages: pc124-cao-2014-06-12-working-time-organisation/p-62e7e8e2ccfe2933185c0027 (context), pc124-cao-2014-06-12-working-time-organisation/p-8f9a966615213d70d76ebe81 (cited), pc124-cao-2014-06-12-working-time-organisation/p-049878b4abf79434a42911b9 (cited), pc124-cao-2014-06-12-working-time-organisation/p-b05771bdf817d336a54d6a31 (cited), pc124-cao-2014-06-12-working-time-organisation/p-ee793ac7622b9a3c29ff5127 (context), pc124-cao-2014-06-12-working-time-organisation/p-2a7cc5943fd7a93f7153881a (context), pc124-cao-2014-06-12-working-time-organisation/p-119962e3159f3a08032b7d52 (cited), pc124-cao-2023-06-26-working-time-organisation/p-c5a96c0153c34f6189fde5f2 (context), pc124-cao-2023-06-26-working-time-organisation/p-85244ef82725765788e7f837 (cited), pc124-cao-2023-06-26-working-time-organisation/p-05855a55006c11c994b3134c (context), pc124-cao-2014-09-11-student-saturday-work/p-189c3f2443bd948b13928702 (context), pc124-cao-2014-09-11-student-saturday-work/p-737caa05983cc18140f14dab (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-591fc85f3c2105a6185b3e34 (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-cf7e33d11324c9a35fd44088 (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-5149cec3fcd17412981dd2ce (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-3550dab3ca1ccd0acbd60be7 (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-f193eaf0f2bf28465df842aa (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-78c6857f57648896d8929002 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-7608da496ba98b97c7b804da (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-901c244c7e09e0ba09998904 (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bdef07ad-8a87-4a47-bb51-ecf6dd554edd","kind":"amendment","title":"PC 124 working-time CAO of 12 June 2014: in force 1 January 2014, repealed the 29 September 2005 art. 26bis agreement and inserted Saturday work for construction students (art. 53bis, replaced in 2023)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-8f9a966615213d70d76ebe81","quote":"onbepaalde duur. Ze treedt in werking op 1 januari durée indéterminée. Elle entre en vigueur le"},{"id":"e2","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-b05771bdf817d336a54d6a31","quote":"§ 3. De cao van 29 september 2005 tot uitvoering § 3. La CCT du 29 septembre 2005 portant"},{"id":"e3","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-b05771bdf817d336a54d6a31","quote":"wordt opgeheven op de datum waarop deze cao 77062/C0/124) est abrogée à la date d'entrée en"},{"id":"e4","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-119962e3159f3a08032b7d52","quote":"\"Article 53bis. § 1 er. Par dérogation à l'article 4, 2°"},{"id":"e5","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-119962e3159f3a08032b7d52","quote":"zaterdag studenten te werk te stellen die samedi des étudiants qui suivent un enseignement"},{"id":"e6","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-119962e3159f3a08032b7d52","quote":"bouwonderwijs volgen. Deze tewerkstelling heeft construction. Cette occupation s'effectue"},{"id":"e7","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-85244ef82725765788e7f837","quote":"wordt vervangen door de volgende bepaling: disposition suivante:"},{"id":"e8","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-85244ef82725765788e7f837","quote":"zaterdag studenten te werk te stellen. Deze étudiants le samedi. Cette occupation s'effectue"},{"id":"e9","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-049878b4abf79434a42911b9","quote":"§ 2. Artikel 12 van deze CAO treedt in werking op § 2. L'article 12 de cette CCT entre en vigueur en"},{"id":"e10","sourceId":"pc124-cao-2014-09-11-student-saturday-work","passageId":"p-737caa05983cc18140f14dab","quote":"september 2014. Zij kan door één der partijen 1 er septembre 2014. Elle peut être dénoncée"},{"id":"e11","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-591fc85f3c2105a6185b3e34","quote":"Inhoudstafel van 6 mei 2015"},{"id":"e12","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-cf7e33d11324c9a35fd44088","quote":"10 APRIL 2015. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014"},{"id":"e13","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-5149cec3fcd17412981dd2ce","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 12 juni 2014, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de modernisering van het arbeidsrecht en wijziging van verschillende collectieve arbeidsovereenkomsten over arbeidstijdorganisatie"},{"id":"e14","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-3550dab3ca1ccd0acbd60be7","quote":"(Overeenkomst geregistreerd op 19 augustus 2014 onder het nummer 123050/CO/124)"},{"id":"e15","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-7608da496ba98b97c7b804da","quote":"Ze treedt in werking op 1 januari 2014."},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e17","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e18","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"The PC 124 working-time agreement of 12 June 2014.","evidenceIds":["e1"]},"action":{"text":"Entered into force on 1 January 2014 for an indefinite period; repealed the PC 124 CAO of 29 September 2005 implementing Art. 26bis of the Labour Act (77062/CO/124) from that date; and inserted, with effect from the entry into force of the separate student agreement (Art. 14 § 2), Art. 53bis in the 2005 working-time agreement allowing, by derogation from Art. 4, 2° of the Act of 6 April 1960, Saturday employment of students following construction education under the student-employment rules, with a separate agreement setting procedure and conditions. The 2023 agreement later replaced Art. 53bis, dropping the construction-education condition.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9"]},"timing":[{"text":"In force 1 January 2014; Art. 53bis replaced by the 26 June 2023 agreement.","evidenceIds":["e1","e7"]},{"text":"By exception, Art. 12 (insertion of Art. 53bis) entered into force together with the separate agreement on Saturday work by construction students; the archived PC 124 CAO of 11 September 2014 on that subject entered into force on 1 September 2014 (its Art. 8).","evidenceIds":["e9","e10"]},{"text":"General binding force: the agreement (123050/CO/124) was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 6 May 2015), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 January 2014, more than a year before 6 May 2015, so it is generally binding on all PC 124 employers and workers within its scope (art. 31 of that Act) only from 6 May 2014; Art. 12 (Art. 53bis), which entered into force on 1 September 2014, is generally binding from that date.","evidenceIds":["e11","e12","e13","e14","e15","e16","e17","e18","e9","e10"]}],"limitations":["Research package rq-ff0462c9bc79f542c754f2e974ac3b60. The source is a PC 124 sectoral collective labour agreement (CAO/CCT), not legislation. PC 124 CAO of 12 June 2014 on modernisation of labour law and working-time organisation, in force 1 January 2014 for an indefinite period (Art. 14 § 1); it was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 6 May 2015), archived as pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 (see timing); later amendment of the articles cited (other than Art. 53bis, replaced in 2023) was not verified. The underlying statutory limits are in Art. 26bis of the Labour Act of 16 March 1971 (see existing proposition lk-55db2d4e-9368-4791-8cbd-e0f22d61e444 on art. 26bis §§ 1bis and 2bis).","The current Saturday student rule is covered by existing propositions lk-fa755712-94ea-4aa6-a70c-e3400a200bcf and lk-fafd84eb-d939-435e-84af-d1551e2fb517 (2023 instruments); the 2023 entry-into-force date (1 July 2023 per earlier reading) was not re-checked here. Passages p-8f9a966615213d70d76ebe81, p-049878b4abf79434a42911b9, the 2023 passage and the 11 September 2014 passage are outside the assigned passages and cited as context. The agreement also amended Art. 4 of the CAO of 27 November 2008 on availability time (Art. 13), which is not part of this proposition.","Research proposition only: not legal advice and no executable rule. Empty arrays do not establish that no conditions, exceptions, timing or quantities exist."]}
```

## lk-c7e77053-8c61-4952-bbf3-1abb50ff3f39

- inputSha256: `07bb3b84744402c5e48483d8d1309d073742afb72ab614d4990152c31802541d`
- dependencyDigests: `{}`
- passages: rsz-first-recruitment-reduction/p-48c21a68a699fcd695096989 (cited), rsz-first-recruitment-reduction/p-c8581a6b2f190570fb5abe80 (cited), rsz-first-recruitment-reduction/p-5a850e48d5dcf47b7a707de7 (cited), rsz-first-recruitment-reduction/p-c296d8562e725d52906fce08 (cited), rsz-first-recruitment-reduction/p-f3f853a046224e55715f4d22 (context), programme-act-2026/p-821dbb1eaacf0e73a035722e (context), programme-act-2026/p-78993d62a1de8d4d364c39c6 (cited), programme-act-2026/p-fe9d09387da200dce30b8a0c (context), programme-act-2026/p-2e4f8b45a5558ad840c3b83c (context), programme-act-2026/p-3d55dcc8a4346241fd3c2485 (cited), programme-act-2026/p-b17c1b122e772fb3a2ca20fe (context), programme-act-i-2002-12-24/p-25dbef82668e7852605714f1 (cited), programme-act-i-2002-12-24/p-e1090602b2acc0bab4a9c0da (cited), programme-act-i-2002-12-24/p-d9d4d5e309033fcbb07a16ee (context), programme-act-i-2002-12-24/p-dadb3e8409468677178e2c0b (cited), programme-act-i-2002-12-24/p-cea72d2c8017e2047ea51f65 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c7e77053-8c61-4952-bbf3-1abb50ff3f39","kind":"definition","title":"RSZ instructions 2026/4 (not law): first-recruitment reduction: 'new employer' for a 1st worker means no worker subject to the 1969 social security act in the 12 months before the hire; for an nth worker (n = 2 to 5) no more than n-1 such workers at the same time; listed categories (young people to 18, apprentices, students, flexi-jobbers and others) are ignored","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"rsz-first-recruitment-reduction","passageId":"p-48c21a68a699fcd695096989","quote":"Een werkgever die de 12 maanden voorafgaand aan de indienstname geen werknemer in dienst heeft gehad kan beschouwd worden als een nieuwe werkgever."},{"id":"e2","sourceId":"rsz-first-recruitment-reduction","passageId":"p-5a850e48d5dcf47b7a707de7","quote":"Op het moment van indienstneming mag de werkgever nooit onderworpen zijn geweest aan de wet van 27 juni 1969 betreffende de maatschappelijke zekerheid der arbeiders of, sedert ten minste 12 opeenvolgende maanden die de indienstneming voorafgaan (van dag op dag), hieraan niet meer onderworpen geweest zijn (nieuwe werkgever)."},{"id":"e3","sourceId":"rsz-first-recruitment-reduction","passageId":"p-c296d8562e725d52906fce08","quote":"nooit meer dan (n - 1) werknemers onderworpen aan de wet van 27 juni 1969 tegelijkertijd in dienst hebben gehad"},{"id":"e4","sourceId":"rsz-first-recruitment-reduction","passageId":"p-48c21a68a699fcd695096989","quote":"Enkel werkgevers uit de privésector die werknemers tewerkstellen die onderworpen zijn aan de wet van 27 juni 1969 betreffende de maatschappelijke zekerheid der arbeiders, komen in aanmerking."},{"id":"e5","sourceId":"rsz-first-recruitment-reduction","passageId":"p-48c21a68a699fcd695096989","quote":"jongeren tot 31 december van het jaar dat zij 18 worden;"},{"id":"e6","sourceId":"rsz-first-recruitment-reduction","passageId":"p-48c21a68a699fcd695096989","quote":"leerlingen in het kader van het alternerend leren zoals bepaald in artikel 1bis van het koninklijk besluit van 28 november 1969;"},{"id":"e7","sourceId":"rsz-first-recruitment-reduction","passageId":"p-c8581a6b2f190570fb5abe80","quote":"flexi-jobwerknemers (ook niet met flexi-jobwerknemers met de notie FL in het blok"},{"id":"e8","sourceId":"rsz-first-recruitment-reduction","passageId":"p-c8581a6b2f190570fb5abe80","quote":"alle andere werknemers die niet onder de socialezekerheidswet van 27 juni 1969 vallen (jobstudenten, IBO"},{"id":"e9","sourceId":"rsz-first-recruitment-reduction","passageId":"p-c8581a6b2f190570fb5abe80","quote":"Voor de doelgroepvermindering eerste aanwervingen is het dus alsof werknemers die tot een van deze categorieën behoren niet bestaan."},{"id":"e10","sourceId":"rsz-first-recruitment-reduction","passageId":"p-48c21a68a699fcd695096989","quote":"de werknemer in dienst genomen door een werkgever die deel uitmaakt van een simultane TBE waar al een werknemer in dienst is"},{"id":"e11","sourceId":"rsz-first-recruitment-reduction","passageId":"p-c296d8562e725d52906fce08","quote":"De werknemer moet dus vóór zijn aanwerving aan geen enkele specifieke voorwaarde voldoen."},{"id":"e12","sourceId":"rsz-first-recruitment-reduction","passageId":"p-c296d8562e725d52906fce08","quote":"27,5% moeten bedragen van voltijdse prestaties tijdens het ganse kwartaal"},{"id":"e13","sourceId":"programme-act-2026","passageId":"p-78993d62a1de8d4d364c39c6","quote":"Art. 108. Dit hoofdstuk treedt in werking op 1 juli 2026."},{"id":"e14","sourceId":"rsz-first-recruitment-reduction","passageId":"p-48c21a68a699fcd695096989","quote":"3 werknemers vanaf 1 januari 2024 en opnieuw 5 werknemers vanaf 1 juli 2026"},{"id":"e15","sourceId":"rsz-first-recruitment-reduction","passageId":"p-48c21a68a699fcd695096989","quote":"de werknemer in dienst genomen door een werkgever die deel uitmaakt van een historische TBE waarbij in de TBE bij de andere werkgever(s) het aantal werknemers afneemt"},{"id":"e16","sourceId":"rsz-first-recruitment-reduction","passageId":"p-48c21a68a699fcd695096989","quote":"het gaat met andere woorden over een meertewerkstelling bij de TBE die echter kleiner is dan het aantal in dienst getreden werknemers bij de werkgever."},{"id":"e17","sourceId":"programme-act-2026","passageId":"p-3d55dcc8a4346241fd3c2485","quote":"In artikel 342, eerste lid, van dezelfde wet, gewijzigd bij de programmawet van 27 december 2021 en de wet van 16 oktober 2023, wordt het woord \"drie\" vervangen door het woord \"vijf\"."},{"id":"e18","sourceId":"rsz-first-recruitment-reduction","passageId":"p-c296d8562e725d52906fce08","quote":"De nde werknemer mag tevens geen werknemer vervangen die in de loop van de 12 maanden (dag op dag) voorafgaand aan de indienstneming in dezelfde technische bedrijfseenheid werkzaam geweest is."},{"id":"e19","sourceId":"rsz-first-recruitment-reduction","passageId":"p-c296d8562e725d52906fce08","quote":"Om het recht op de vermindering te openen mag de nieuwe werknemer geen werknemer vervangen binnen een TBE. Het moet dus gaan om een meertewerkstelling."},{"id":"e20","sourceId":"programme-act-i-2002-12-24","passageId":"p-e1090602b2acc0bab4a9c0da","quote":"kan het voordeel van deze onderafdeling niet genieten wanneer de nieuw in dienst genomen werknemer een werknemer vervangt die in de loop van de twaalfmaanden voorafgaand aan de datum van indiensttreding bij dezelfde technische bedrijfseenheid in dienst was."},{"id":"e21","sourceId":"programme-act-i-2002-12-24","passageId":"p-25dbef82668e7852605714f1","quote":"en die op de datum van indiensttreding van een n-de werknemer geen deel uitmaakt van een simultane technische bedrijfseenheid waar al n werknemers in dienst zijn;"},{"id":"e22","sourceId":"programme-act-i-2002-12-24","passageId":"p-dadb3e8409468677178e2c0b","quote":"voor eerste aanwervingen van werknemers, en met name voor maximaal [3 vijf]3 werknemers."}],"actor":{"text":"Private-sector employer of workers subject to the Act of 27 June 1969 that hires a worker and wants the first-recruitment target-group reduction.","evidenceIds":["e4"]},"action":{"text":"Qualifies as a 'new employer' for a 1st worker if it was never subject to the Act of 27 June 1969, or was no longer subject to it during at least 12 consecutive months (day to day) before the hire; for an nth worker (n = 2, 3, 4 or 5), it may not have had more than n-1 workers subject to that Act at the same time during the 12 months (day to day) before the hire.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Ignored both for the 'new employer' test and for the reduction: young people until 31 December of the year they turn 18, apprentices in alternating training (art. 1bis RD 28 November 1969), domestic servants, occasional agricultural and hospitality workers, flexi-job workers, association workers under art. 17, and all workers outside the 1969 Act (job students, IBO trainees, volunteers, some interns).","evidenceIds":["e5","e6","e7","e8","e9"]},{"text":"The hired worker need not meet any prior condition, but the general target-group conditions apply: without an at least half-time contract, performance must reach 27.5% of full time over the whole quarter.","evidenceIds":["e11","e12"]}],"exceptions":[{"text":"No reduction for a 1st worker if the employer belongs to a simultaneous technical business unit (TBE) that already employs a worker.","evidenceIds":["e10"]},{"text":"No reduction for a 1st worker if the employer belongs to a historical TBE in which the number of workers at the other employer(s) falls (for example because workers were taken over), so that the additional employment in the TBE is smaller than the number of workers hired by the employer.","evidenceIds":["e15","e16"]},{"text":"No reduction for an nth worker (n = 2 to 5) who replaces a worker employed in the same technical business unit (TBE) during the 12 months (day to day) before the hire: the hire must be additional employment within the TBE (counting test in lk-4e4343ec-da0a-43b9-8482-2ca93f9730ba). The Programme Act (I) of 24 December 2002, art. 344, lays down the same bar by law, for the 1st and every later worker.","evidenceIds":["e18","e19","e20"]},{"text":"By law, an employer is also not a new employer of an nth worker if, on the date of the hire, it belongs to a simultaneous TBE that already employs n workers (Programme Act (I) of 24 December 2002, art. 343, § 1, 3°).","evidenceIds":["e21"]}],"timing":[{"text":"Per RSZ the number of ranks returned to five from 1 July 2026; Programme Act 2026 art. 104 replaces the word 'drie' by 'vijf' in art. 342, first paragraph, of the Programme Act (I) of 24 December 2002 (the consolidated art. 342 now reads 'maximaal vijf werknemers'), and art. 108 brings the chapter into force on 1 July 2026.","evidenceIds":["e14","e17","e13","e22"]}],"limitations":["Research package rq-9b3086f45a0bfc94b754bba57be7d3bd. Passages p-48c21a68a699fcd695096989, p-5a850e48d5dcf47b7a707de7 and p-c296d8562e725d52906fce08. The end of the list of ignored workers (flexi-jobbers, association workers, workers outside the 1969 Act) is in context passage p-c8581a6b2f190570fb5abe80 (text lines 21-40, outside the package). The Programme Act 2026 passage p-78993d62a1de8d4d364c39c6 is context.","Source: RSZ administrative instructions for the DmfA, edition 2026/4, chapter on the first-recruitment target-group reduction (text-only snapshot). This is an administrative instruction of the social security office, not legislation; it explains the Programme Act (I) of 24 December 2002 (archived in consolidated form as programme-act-i-2002-12-24; see arts. 336 and 342 to 344), the Act of 16 October 2023 on various social security provisions (not archived) and the Programme Act of 30 May 2026 (archived as programme-act-2026; arts. 103 to 108 amend the reduction from 1 July 2026, see lk-a1e63b42-1fe5-4517-8237-4d6dcf4c88ab). The royal decree of 16 May 2003 is archived in consolidated form (contribution-reductions-royal-decree-2003-05-16, text updated to 7 July 2026); its art. 16, as amended by the royal decree of 30 June 2026, grants the reductions for workers hired from 1 July 2026. The transitional rules under Programme Act 2026 art. 107 were not found in the archive. The text was confirmed unchanged against the live page on 8 December 2026 (archived as rsz-first-recruitment-reduction-2026-12-08; same words apart from spacing and page navigation).","The snapshot is a flattened text export: tables are split into one cell per line and the order of some blocks is mixed (for example the end of the list of excluded workers appears in passage p-7db3218b2ecef5924e28cb03 after a worked example). Quotes are taken within single lines.","For Flie: Flie does not compute DmfA reductions; these rules matter for payroll-export reconciliation and for showing an administrator which hire may open which reduction rank. Any value shown is the company's or its social secretariat's, not a Flie determination.","LR5 improvement 2026-12-11: Programme Act 2026 art. 104 (p-3d55dcc8a4346241fd3c2485) added as evidence for the return to five ranks, and the RSZ historical-TBE exclusion for a 1st worker added to the exceptions.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-c864e5b5-b6e1-4b94-b5b6-7f4b280d29ad

- inputSha256: `e005a6fd955b7804a9148ac9d3dcb72aa5b244d7480537cb07d961b8b4cbda51`
- dependencyDigests: `{}`
- passages: rsz-ciao-who/p-14bea87936127c0c5b783a42 (context), rsz-ciao-who/p-f4204a25ab33f47b40264dd8 (cited), rsz-ciao-who/p-487602b358727ca124d4c4dc (cited), workinginbelgium-check-in-and-out-at-work/p-fcc6baffc68bf812b21c946c (context), workinginbelgium-check-in-and-out-at-work/p-97a1cba0740e7e32089681ac (cited), workinginbelgium-check-in-and-out-at-work/p-e07971dba20d4822bfd7ac02 (context), rsz-ciao-employer-page/p-c43acfdf6305fef06f305ec1 (context), rsz-ciao-employer-page/p-0641e6d451465f0caf204963 (cited), rsz-ciao-employer-page/p-1bf8629313e90e92cfb2937d (cited), rsz-ciao-who/p-1a5c618601d342f94901b74c (context), chamber-doc-56-1378-001-programme-act-bill/p-0eec6baacefd0a3f7f8bf0aa (context), chamber-doc-56-1378-001-programme-act-bill/p-cc1ac5656cb7c8a297212a25 (cited), chamber-doc-56-1378-001-programme-act-bill/p-976cc57040869f2d6e6edf55 (cited), chamber-doc-56-1378-001-programme-act-bill/p-fd595d3102647f417149f456 (context), chamber-doc-56-1378-001-programme-act-bill/p-57fe24a02968b59a674e9171 (context), chamber-doc-56-1378-001-programme-act-bill/p-b44acee27e44d941da2e6c1a (cited), chamber-doc-56-1378-001-programme-act-bill/p-5a2801dc268be09cbf4422a3 (context), welfare-act-1996/p-339778fe3192c901481f11f3 (context), welfare-act-1996/p-d03fc06e3dd6188a0260f476 (cited), welfare-act-1996/p-fee3bfac3d569f2235fc79c7 (context), rsz-ciao-employer-page/p-73690db743d47a0ba420829d (context), royal-decree-2026-09-16/p-4617b88c54dead12f42851db (context), royal-decree-2026-09-16/p-234af3c95525b1b18e73b4d0 (cited), royal-decree-2026-09-16/p-6175793e8ece9fa4d3e1ed76 (context), programme-act-2026/p-25f371e1113041ed758bc460 (context), programme-act-2026/p-217a232c81a3b94c5be967dc (cited), programme-act-2026/p-6393a50b6bff817441c78085 (context), programme-act-2026/p-641cebde95f9dd3aa4ddd8f1 (context), programme-act-2026/p-28c919c227d4b4a905e3c395 (cited), programme-act-2026/p-6f45c7903d3e138bf58d2fab (context), programme-act-2022-12-26/p-63bfc0831ceebbe3c3c790cf (context), programme-act-2022-12-26/p-ecb70b6f1b047791a186efbb (cited), programme-act-2022-12-26/p-9e2f13afb8ba9725839187ef (context), rsz-ciao-employer-page/p-4d616d226fa12353566d1ab2 (context), rsz-ciao-employer-page/p-6022d6527defab1c947d7bf2 (cited), rsz-ciao-employer-page/p-6dfa727febf574a53032dc63 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c864e5b5-b6e1-4b94-b5b6-7f4b280d29ad","kind":"obligation","title":"RSZ guidance (not law): Check in and out at work (from 1 January 2027 under the royal decree of 16 September 2026; RSZ guidance: from 1 April 2027): the employer or contractor makes a registration system available to its subcontractors, gives its employees a compatible registration means (not where the social security online application is used: by law each person then has their own means), informs its staff and ensures correct transmission, and cannot register for its workers in advance","jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"rsz-ciao-who","passageId":"p-f4204a25ab33f47b40264dd8","quote":"Als werkgever, aannemer of onderneming die een contract heeft met een opdrachtgever, moet u ervoor zorgen dat uw werknemers, onderaannemers en werknemers van onderaannemers correct geregistreerd zijn."},{"id":"e2","sourceId":"rsz-ciao-who","passageId":"p-f4204a25ab33f47b40264dd8","quote":"een registratiesysteem ter beschikking stellen van de onderaannemers op wie u beroep doet, of met wederzijdse instemming overeenkomen dat de aannemer en eventuele onderaannemers een alternatieve registratiewijze toepassen"},{"id":"e3","sourceId":"rsz-ciao-who","passageId":"p-f4204a25ab33f47b40264dd8","quote":"ervoor zorgen dat gegevens voor uw onderneming effectief en correct geregistreerd worden en doorgestuurd worden naar de gegevensbank"},{"id":"e4","sourceId":"rsz-ciao-who","passageId":"p-f4204a25ab33f47b40264dd8","quote":"uw werknemers een registratiemiddel bezorgen dat compatibel is met het registratieapparaat op de arbeidsplaats"},{"id":"e5","sourceId":"rsz-ciao-who","passageId":"p-f4204a25ab33f47b40264dd8","quote":"uw personeel informeren over de registratieprocedure."},{"id":"e6","sourceId":"workinginbelgium-check-in-and-out-at-work","passageId":"p-97a1cba0740e7e32089681ac","quote":"Als werkgever kunt u de registratie niet op voorhand doen."},{"id":"e7","sourceId":"rsz-ciao-employer-page","passageId":"p-0641e6d451465f0caf204963","quote":"De registratie kan niet op voorhand gebeuren."},{"id":"e8","sourceId":"rsz-ciao-who","passageId":"p-487602b358727ca124d4c4dc","quote":"Neem binnen de 30 dagen na de registratiedatum contact op met de RSZ om wijzigingen aan registraties van uw eigen personeel aan te vragen. U moet daarbij ook de nodige bewijsstukken leveren."},{"id":"e9","sourceId":"chamber-doc-56-1378-001-programme-act-bill","passageId":"p-cc1ac5656cb7c8a297212a25","quote":"zorgen dat zijn werknemer zich kan registreren. De"},{"id":"e10","sourceId":"chamber-doc-56-1378-001-programme-act-bill","passageId":"p-976cc57040869f2d6e6edf55","quote":"zijn verplichtingen heeft voldaan, is hij niet verantwoor-"},{"id":"e11","sourceId":"chamber-doc-56-1378-001-programme-act-bill","passageId":"p-976cc57040869f2d6e6edf55","quote":"delijk voor vergetelheden, fouten, of weigering van de"},{"id":"e12","sourceId":"chamber-doc-56-1378-001-programme-act-bill","passageId":"p-976cc57040869f2d6e6edf55","quote":"dat de werkgever zijn werknemers een smartphone moet"},{"id":"e13","sourceId":"chamber-doc-56-1378-001-programme-act-bill","passageId":"p-b44acee27e44d941da2e6c1a","quote":"De registratie kan niet langer vooraf"},{"id":"e14","sourceId":"chamber-doc-56-1378-001-programme-act-bill","passageId":"p-b44acee27e44d941da2e6c1a","quote":"door de werkgever worden gedaan in de plaats van de"},{"id":"e15","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"Deze afdeling is van toepassing op de tijdelijke of mobiele bouwplaatsen waar werken worden uitgevoerd waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan [2 500.000]2 euro."},{"id":"e16","sourceId":"rsz-ciao-employer-page","passageId":"p-1bf8629313e90e92cfb2937d","quote":"Vanaf 1 april 2027 wordt deze verplichte aanwezigheidsregistratie uitgebreid naar werken in onroerende staat (met uitzondering van schoonmaakactiviteiten) en de levering van stortklaar beton, voor plaatsen waar werken worden uitgevoerd waarvan het totale bedrag, exclusief btw, gelijk is aan of hoger is dan 500.000 euro."},{"id":"e17","sourceId":"royal-decree-2026-09-16","passageId":"p-234af3c95525b1b18e73b4d0","quote":"Treden in werking op 1 januari 2027:"},{"id":"e18","sourceId":"royal-decree-2026-09-16","passageId":"p-234af3c95525b1b18e73b4d0","quote":"Hoofdstuk 1 van Titel 6 van de programmawet van 30 mei 2026;"},{"id":"e19","sourceId":"programme-act-2026","passageId":"p-217a232c81a3b94c5be967dc","quote":"HOOFDSTUK 1. - Wijzigingen betreffende de verplichte registratie op tijdelijke of mobiele bouwplaatsen"},{"id":"e20","sourceId":"programme-act-2026","passageId":"p-28c919c227d4b4a905e3c395","quote":"Wanneer het registratiemiddel dat op de bouwplaats wordt gebruikt de onlineapplicatie van de sociale zekerheid is, moet, in afwijking van de voorgaande leden, elke persoon die zich op een tijdelijke of mobiele bouwplaats aanbiedt, zelf over een registratiemiddel beschikken."},{"id":"e21","sourceId":"programme-act-2022-12-26","passageId":"p-ecb70b6f1b047791a186efbb","quote":"Afdeling 4 van Hoofdstuk V van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk is niet van toepassing op de natuurlijke personen en activiteiten, bedoeld in artikel 23."},{"id":"e22","sourceId":"rsz-ciao-employer-page","passageId":"p-6022d6527defab1c947d7bf2","quote":"Sinds 1 september 2024 is de registratie van het begin en het einde van de activiteiten en rustpauzes verplicht voor elke persoon die bepaalde schoonmaakactiviteiten uitvoert."}],"actor":{"text":"Employer, contractor or enterprise with a contract with a principal (RSZ guidance for Check in and out at work).","evidenceIds":["e1"]},"action":{"text":"Make sure that its employees, subcontractors and subcontractors' employees are correctly registered: make a registration system available to the subcontractors it engages, or agree by mutual consent that the contractor and any subcontractors use an alternative registration method; make sure that data for its enterprise are effectively and correctly registered and sent to the database; give its employees a registration means compatible with the device on the workplace (only where a device or means other than the social security online application is used; see the exception); and inform its staff about the procedure. It does not register for its workers: as employer it cannot register in advance, and each person registers personally, immediately and on site.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"conditions":[{"text":"RSZ guidance (INSTRUCTION, not law): it requests changes to its own staff's registrations from RSZ within 30 days of the registration date, with supporting evidence. No legal text for the 30-day window was read.","evidenceIds":["e8"]},{"text":"Explanatory memorandum to the Programme Act bill (doc 56-1378/001, not law): the employer must ensure that its worker can register; registration can no longer be made in advance by the employer in place of the worker; an employer that has met its obligations is not responsible for the worker's forgetting, errors or refusal; employers need not provide a smartphone.","evidenceIds":["e9","e10","e11","e12","e13","e14"]},{"text":"Only for works on temporary or mobile construction sites whose total amount excluding VAT is EUR 500,000 or more (Welfare Act, art. 31bis, § 2; the RSZ employer page gives the same amount).","evidenceIds":["e15","e16"]}],"exceptions":[{"text":"Legislation, from 1 January 2027 (Programme Act of 30 May 2026, art. 127, 3°, adding a last paragraph to art. 31sexies, § 2, Welfare Act): where the registration means used on the site is the social security online application, each person who presents on a temporary or mobile construction site must have their own registration means, by derogation from the preceding paragraphs, which make the employer responsible for delivering a compatible means to its workers and the execution directorate, contractor or subcontractor responsible for delivering one to a self-employed person. In that case the guidance duty to give employees a compatible means does not apply as a legal duty. The binding rule is stated in lk-47f4364c-db3f-4846-b262-8988321a843c.","evidenceIds":["e20"]},{"text":"Cleaning is outside this rule: the RSZ employer page extends the registration to works in immovable property 'met uitzondering van schoonmaakactiviteiten', and by law the presence registration section of the Welfare Act does not apply to the persons and the cleaning and maintenance activities covered by title 4, chapter 1, of the Programme Act of 26 December 2022 (art. 47). Certain cleaning activities have had their own registration of start, end and rest breaks since 1 September 2024 (RSZ guidance; lk-e31ab330-eea3-48e1-ab4d-8fdac69a6a87).","evidenceIds":["e16","e21","e22"]}],"timing":[{"text":"Legislation (default): from 1 January 2027, the date on which the royal decree of 16 September 2026, art. 8, puts chapter 1 of title 6 of the Programme Act of 30 May 2026 in force. Until then the current Checkinatwork rule applies (lk-1ab5af47-da96-4f74-8a42-5f8fe863ee83).","evidenceIds":["e17","e18","e19"]},{"text":"RSZ guidance (INSTRUCTION, not law): the IN and OUT registration for works in immovable property applies from 1 April 2027. Guidance does not amend art. 8 of the royal decree.","evidenceIds":["e16"]}],"limitations":["Source of the claims is RSZ guidance (rsz-ciao-who, rsz-ciao-employer-page) and the federal Working in Belgium page (INSTRUCTION), and the bill's explanatory memorandum (preparatory), not law. The binding texts from 1 January 2027 are stated in lk-57eb9e5f-8aba-4471-a767-051a1448963e (data to register), lk-3af77882-31ba-423b-b1da-e7b3eac5d5dc (responsibility for the registration device), lk-8d0d007c-fcb1-432b-9199-299fdf755dfe (each contractor and subcontractor takes the measures so that each person entering on its instructions can register before entering or leaving, and data are forwarded immediately) and lk-47f4364c-db3f-4846-b262-8988321a843c (registration at each arrival and departure).","Date conflict: this is conflict 1 of open question Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d, covered by decision D-e2e3ebc9-92b2-4b85-a6f2-cc1fa0a29bdc. Under D-047877e9-2593-41f5-8123-bc55b8264a28 the default is the date of the instrument in force: the Check in and out at work rules apply from 1 January 2027 (royal decree of 16 September 2026, art. 8, putting chapter 1 of title 6 of the Programme Act of 30 May 2026 in force), so the current Checkinatwork rule ends on 31 December 2026. RSZ's 1 April 2027 is guidance only and does not amend art. 8; the company's administrator sets the date it applies, recorded as the company's own unvalidated value. The sources for both readings are recorded in lk-aa1ec90e-95f6-4805-8dfc-0a5b353c2bd1.","The person's own registration (IN on arrival and OUT on leaving, immediately and on site, the means used, the employee's 30-day report to the employer) is stated in lk-967f1df8-7ac8-4563-b2f0-690eba381d53 and is not repeated here. A self-employed person who uses subcontractors is bound by these rules (lk-4329f37d-1c9d-493b-8e5b-54a35a662124).","Flie relevance: Flie may offer the means by which a worker registers personally, but must not register for a worker in advance under this rule, and records no official registration without RSZ's positive confirmation.","Research proposition only; not legal advice and no executable rule. Empty arrays do not establish absence of conditions, exceptions or timing.","LR5 improvement 2026-12-10: split from lk-d8cfcc55-d7ac-4a95-b2c1-8bc789a606d7, which mixed these duties with the current Checkinatwork rule without dates. This record keeps the Check in and out at work duties and the bill memorandum, dated under D-047877e9-2593-41f5-8123-bc55b8264a28, adds the art. 31bis, § 2 threshold and two passages saying registration cannot be made in advance.","LR5 improvement 2026-12-12: the guidance duty to give employees a compatible registration means was stated without the binding derogation of the Programme Act of 30 May 2026, art. 127, 3° (art. 31sexies, § 2, last paragraph, Welfare Act, from 1 January 2027): where the social security online application is the registration means, each person must have their own means. The exception was added with that evidence and the title and action were qualified."],"relationships":[{"type":"SPLIT_FROM","target":"lk-d8cfcc55-d7ac-4a95-b2c1-8bc789a606d7","evidenceIds":["e2","e3","e4","e5","e6","e8","e9","e10","e11","e12"],"note":"Successor for the Check in and out at work period, taken from evidence e4 to e9 and e13 to e16 of the original (same passages)."}]}
```

## lk-d3b40283-fe16-4362-945e-4a141fbf269f

- inputSha256: `0f95f50fabcbc78b7d44bf99e04864a3d75258c3b771a458dbede742c72dc2d4`
- dependencyDigests: `{}`
- passages: rsz-royal-decree-1969/p-baae330effe622dcc1d59cd0 (context), rsz-royal-decree-1969/p-2a2eaf8e54e41145fe7ae473 (cited), rsz-royal-decree-1969/p-07b3d2990cf0800dbe7b6f71 (cited), rsz-royal-decree-1969/p-24bfc322aa12f17f5075c825 (context), nar-cao-98-binding-royal-decree-2009-06-28/p-fa0dc80aa82c0bd75bc3888c (cited), nar-cao-98-binding-royal-decree-2009-06-28/p-390c85ab44cfae2b887dd1b0 (context), nar-cao-98-binding-royal-decree-2009-06-28/p-9967b8fb2f8602d2ba767ce0 (cited), nar-cao-98-binding-royal-decree-2009-06-28/p-0ba72f00b8fe57a147ab554b (cited), nar-cao-98-binding-royal-decree-2009-06-28/p-6ba1728f2a5eda621a63fb89 (context), nar-cao-98-12-binding-royal-decree-2026-03-22/p-cdd8aad6fcd5f27157c0497b (context), nar-cao-98-12-binding-royal-decree-2026-03-22/p-1fa3e03fc7828621cdb9f92b (cited), nar-cao-98-12-binding-royal-decree-2026-03-22/p-72626e88560c1320dd710dba (context), nar-cao-98-12-binding-royal-decree-2026-03-22/p-078bc36012699945ab3a048e (context), nar-cao-98-12-binding-royal-decree-2026-03-22/p-c8c41ec594c56cff3fc5e8f4 (cited), nar-cao-98-12-binding-royal-decree-2026-03-22/p-f1edbaaf037d1fddbc033c6c (context), nar-cao-98-12-binding-royal-decree-2026-03-22/p-784379ba8348ceafc2de85bc (context), nar-cao-98-12-binding-royal-decree-2026-03-22/p-15d3e96dc609065281927e5f (cited), nar-cao-98-12-binding-royal-decree-2026-03-22/p-ba66c865b45a030a31288ab4 (cited), nar-cao-98-12-binding-royal-decree-2026-03-22/p-3eb9b22483b791b64c14a430 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d3b40283-fe16-4362-945e-4a141fbf269f","kind":"threshold","title":"RSZ royal decree 1969 art. 19quater: electronic eco-cheques are not wage only if they meet all cumulative conditions of para. 2 at the same time: granted by a sector or company collective agreement (a written individual agreement only where no such agreement can be concluded, not above the amount of a collective agreement in the same undertaking), at most EUR 10 per cheque and EUR 250 a year per worker, in the worker's name, valid 24 months, usable only for ecological products on the CAO 98 list (the 98/12 list from 1 June 2026), not exchangeable for cash, shown on the pay slip, issued by an approved issuer and free of cost to the worker; eco-cheques replacing wage or other benefits remain wage","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"rsz-royal-decree-1969","passageId":"p-2a2eaf8e54e41145fe7ae473","quote":"Het voordeel toegekend onder de vorm van een ecocheque wordt als loon beschouwd."},{"id":"e2","sourceId":"rsz-royal-decree-1969","passageId":"p-2a2eaf8e54e41145fe7ae473","quote":"De toekenning van de ecocheque moet vervat zijn in een collectieve arbeidsovereenkomst op sectorieel vlak of op ondernemingsvlak."},{"id":"e3","sourceId":"rsz-royal-decree-1969","passageId":"p-2a2eaf8e54e41145fe7ae473","quote":"met een maximum van 10 euro per ecocheque, evenals de frequentie van toekenning ervan gedurende een kalenderjaar;"},{"id":"e4","sourceId":"rsz-royal-decree-1969","passageId":"p-2a2eaf8e54e41145fe7ae473","quote":"De ecocheque wordt op naam van de werknemer afgeleverd;"},{"id":"e5","sourceId":"rsz-royal-decree-1969","passageId":"p-2a2eaf8e54e41145fe7ae473","quote":"tot 24 maanden te rekenen vanaf het ogenblik dat de elektronische ecocheque op de ecochequerekening wordt geplaatst"},{"id":"e6","sourceId":"rsz-royal-decree-1969","passageId":"p-2a2eaf8e54e41145fe7ae473","quote":"producten en diensten met een ecologisch karakter die zijn opgenomen in de lijst bij de collectieve arbeidsovereenkomst n"},{"id":"e7","sourceId":"rsz-royal-decree-1969","passageId":"p-07b3d2990cf0800dbe7b6f71","quote":"(8)<KB 2022-03-31/11, art. 1, 230; Inwerkingtreding : 01-01-2022>"},{"id":"e8","sourceId":"rsz-royal-decree-1969","passageId":"p-2a2eaf8e54e41145fe7ae473","quote":"Het totale bedrag van de door de werkgever toegekende ecocheques mag niet meer bedragen dan 250 euro per jaar en per werknemer."},{"id":"e9","sourceId":"rsz-royal-decree-1969","passageId":"p-2a2eaf8e54e41145fe7ae473","quote":"De Koning kan het bedrag van 250 euro aanpassen op basis van een unaniem advies van de Nationale Arbeidsraad;"},{"id":"e10","sourceId":"nar-cao-98-binding-royal-decree-2009-06-28","passageId":"p-fa0dc80aa82c0bd75bc3888c","quote":"Inhoudstafel van 13 juli 2009"},{"id":"e11","sourceId":"nar-cao-98-binding-royal-decree-2009-06-28","passageId":"p-9967b8fb2f8602d2ba767ce0","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009, gesloten in de Nationale Arbeidsraad, betreffende de eco-cheques."},{"id":"e12","sourceId":"nar-cao-98-binding-royal-decree-2009-06-28","passageId":"p-0ba72f00b8fe57a147ab554b","quote":"(Overeenkomst geregistreerd op 28 mei 2009 onder het nummer 92235/CO/300)"},{"id":"e13","sourceId":"nar-cao-98-12-binding-royal-decree-2026-03-22","passageId":"p-1fa3e03fc7828621cdb9f92b","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 98/12 van 24 februari 2026"},{"id":"e14","sourceId":"nar-cao-98-12-binding-royal-decree-2026-03-22","passageId":"p-c8c41ec594c56cff3fc5e8f4","quote":"Publicatie: 1 april 2026"},{"id":"e15","sourceId":"nar-cao-98-12-binding-royal-decree-2026-03-22","passageId":"p-15d3e96dc609065281927e5f","quote":"wordt vervangen door de bij deze collectieve arbeidsovereenkomst gevoegde lijst."},{"id":"e16","sourceId":"nar-cao-98-12-binding-royal-decree-2026-03-22","passageId":"p-ba66c865b45a030a31288ab4","quote":"Deze collectieve arbeidsovereenkomst treedt in werking op 1 juni 2026."},{"id":"e17","sourceId":"rsz-royal-decree-1969","passageId":"p-2a2eaf8e54e41145fe7ae473","quote":"elektronische ecocheques]8 terzelfder tijd aan alle volgende voorwaarden voldoen"},{"id":"e18","sourceId":"rsz-royal-decree-1969","passageId":"p-2a2eaf8e54e41145fe7ae473","quote":"Kan dergelijke overeenkomst niet worden gesloten bij gebrek aan een syndicale delegatie of gaat het om een personeelscategorie waarvoor het niet de gewoonte is dat deze door zulke overeenkomst wordt beoogd, dan mag de toekenning geregeld worden door een individuele overeenkomst. Deze overeenkomst moet schriftelijk zijn en het bedrag van de ecocheque mag niet hoger zijn dan dat voorzien bij collectieve arbeidsovereenkomst in dezelfde onderneming;"},{"id":"e19","sourceId":"rsz-royal-decree-1969","passageId":"p-2a2eaf8e54e41145fe7ae473","quote":"Alle ecocheques toegekend zonder collectieve arbeidsovereenkomst of schriftelijke individuele overeenkomst, of ingevolge een collectieve arbeidsovereenkomst of schriftelijke individuele overeenkomst die niet conform is met de voorwaarden vastgesteld bij deze paragraaf, worden als loon beschouwd;"},{"id":"e20","sourceId":"rsz-royal-decree-1969","passageId":"p-2a2eaf8e54e41145fe7ae473","quote":"Indien een ecocheque werd of wordt verleend ter vervanging of ter omzetting van loon, premies, voordelen in natura of van enig ander voordeel of van een aanvulling bij het voorgaande, al dan niet bijdrageplichtig voor de sociale zekerheid"},{"id":"e21","sourceId":"rsz-royal-decree-1969","passageId":"p-2a2eaf8e54e41145fe7ae473","quote":"is echter wel toepasselijk op ecocheques die worden verleend ter vervanging of ter omzetting van maaltijdcheques die niet bijdrageplichtig voor de sociale zekerheid zijn."},{"id":"e22","sourceId":"rsz-royal-decree-1969","passageId":"p-2a2eaf8e54e41145fe7ae473","quote":"De ecocheques kunnen geheel noch gedeeltelijk voor geld omgeruild worden;"},{"id":"e23","sourceId":"rsz-royal-decree-1969","passageId":"p-2a2eaf8e54e41145fe7ae473","quote":"Het brutobedrag van de ecocheques in een elektronische vorm wordt vermeld op de afrekening, bedoeld in artikel 15, eerste lid, van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers;"},{"id":"e24","sourceId":"rsz-royal-decree-1969","passageId":"p-07b3d2990cf0800dbe7b6f71","quote":"het gebruik van de ecocheques in een elektronische vorm kan de werknemer het saldo en de geldigheidsduur nagaan van de ecocheques die hem werden toegekend en die nog niet gebruikt werden;"},{"id":"e25","sourceId":"rsz-royal-decree-1969","passageId":"p-07b3d2990cf0800dbe7b6f71","quote":"De ecocheques in een elektronische vorm kunnen enkel ter beschikking gesteld worden door een uitgever gezamenlijk erkend door de minister bevoegd voor Sociale Zaken, de minister bevoegd voor Werk, de minister bevoegd voor Zelfstandigen en de minister bevoegd voor Economische Zaken"},{"id":"e26","sourceId":"rsz-royal-decree-1969","passageId":"p-07b3d2990cf0800dbe7b6f71","quote":"Het gebruik van de ecocheques in een elektronische vorm mag geen kosten voor de werknemer teweegbrengen, behalve in geval van diefstal of verlies"},{"id":"e27","sourceId":"rsz-royal-decree-1969","passageId":"p-07b3d2990cf0800dbe7b6f71","quote":"Indien in de onderneming echter enkel elektronische ecocheques worden toegekend, mag de kost van de vervangende drager niet meer bedragen dan 5 euro."},{"id":"e28","sourceId":"rsz-royal-decree-1969","passageId":"p-07b3d2990cf0800dbe7b6f71","quote":"Alle ecocheques in een elektronische vorm die niet voldoen aan alle in deze paragraaf opgesomde voorwaarden worden als loon beschouwd."},{"id":"e29","sourceId":"rsz-royal-decree-1969","passageId":"p-2a2eaf8e54e41145fe7ae473","quote":"Binnen drie maanden na de vervaldatum van de ecocheques kan de werknemer de uitgever van de ecocheques een eenmalig aanvraag doen tot reactivering."},{"id":"e30","sourceId":"rsz-royal-decree-1969","passageId":"p-2a2eaf8e54e41145fe7ae473","quote":"Gereactiveerde ecocheques hebben een geldigheidsduur van drie maanden."},{"id":"e31","sourceId":"rsz-royal-decree-1969","passageId":"p-07b3d2990cf0800dbe7b6f71","quote":"(2)<KB 2012-01-20/06, art. 2, 154; Inwerkingtreding : 01-10-2011>"},{"id":"e32","sourceId":"rsz-royal-decree-1969","passageId":"p-07b3d2990cf0800dbe7b6f71","quote":"(9)<KB 2022-11-22/01, art. 2, 235; Inwerkingtreding : 01-12-2022>"},{"id":"e33","sourceId":"rsz-royal-decree-1969","passageId":"p-2a2eaf8e54e41145fe7ae473","quote":"De eerste reactiveringsaanvraag van de werknemer is gratis ongeacht het aantal ecocheques waarvoor de activering wordt gevraagd. Eventuele latere aanvragen om reactivering kunnen worden onderworpen, ongeacht het aantal ecocheques waarop de aanvraag betrekking heeft, aan de betaling van een maximumbedrag van 5 euro ten laste van de werknemer tenzij de werknemer overmacht kan aantonen."}],"actor":{"text":"Employer that grants eco-cheques.","evidenceIds":["e1"]},"action":{"text":"Excludes electronic eco-cheques from wage only when all the art. 19quater para. 2 conditions are met at the same time; eco-cheques that fail any of them are wage.","evidenceIds":["e1","e17","e28"]},"conditions":[{"text":"Granted by a sector or company collective agreement. Only where such an agreement cannot be concluded for lack of a union delegation, or for a staff category not usually covered by such agreements, may a written individual agreement regulate the grant, and its eco-cheque amount may not exceed that of a collective agreement in the same undertaking. The agreement sets the highest face value (at most EUR 10) and the frequency per calendar year. Eco-cheques granted without, or under a non-conforming, collective or written individual agreement are wage.","evidenceIds":["e2","e18","e3","e19"]},{"text":"Issued in the worker's name; valid 24 months; usable only for ecological products and services on the list annexed to national CAO no. 98, which since 1 June 2026 is the list of CAO 98/12.","evidenceIds":["e4","e5","e6","e11","e15","e16"]},{"text":"The total amount of eco-cheques granted by the employer may not exceed EUR 250 per year and per worker; the King may adjust that amount on a unanimous advice of the National Labour Council.","evidenceIds":["e8","e9"]},{"text":"Also cumulative: not exchangeable for cash, wholly or partly (5°); gross amount shown on the pay slip under art. 15, first paragraph, of the Wage Protection Act of 12 April 1965 (7°); the worker can check balance and validity before use (8°); made available only by an issuer jointly approved by the ministers for Social Affairs, Work, the Self-employed and Economic Affairs (9°); use costs the worker nothing except on theft or loss, under conditions set by collective agreement or, for an individual agreement, the work rules, with the replacement-medium cost capped (EUR 5 where only electronic eco-cheques are granted) (10°).","evidenceIds":["e22","e23","e24","e25","e26","e27"]}],"exceptions":[{"text":"Para. 2 does not apply, so the eco-cheque remains wage, when it is granted to replace or convert wage, premiums, benefits in kind or any other benefit or supplement, whether or not subject to contributions; para. 2 does apply to eco-cheques replacing meal vouchers that are not subject to contributions (counter-exception in force from 1 October 2011).","evidenceIds":["e1","e20","e21","e31"]}],"timing":[{"text":"Electronic-only wording in force since 1 January 2022 (royal decree of 31 March 2022).","evidenceIds":["e7"]},{"text":"National CAO no. 98 of 20 February 2009, whose list art. 19quater refers to, was made generally binding by royal decree of 28 June 2009 (Official Gazette 13 July 2009), which reproduces it as registered 28 May 2009 under 92235/CO/300.","evidenceIds":["e10","e11","e12"]},{"text":"The list art. 19quater refers to has been replaced eleven times; the list in force since 1 June 2026 is that of CAO 98/12 of 24 February 2026, made generally binding by royal decree of 22 March 2026 (Gazette 1 April 2026). The binding decrees of all amendments are recorded in lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13 and the 98/12 changes in lk-2cf79844-0eec-47ec-98a7-6b4dfce819ad.","evidenceIds":["e13","e14","e15","e16"]},{"text":"Within three months after expiry the worker may ask the issuer once ('eenmalig') to reactivate the eco-cheques; the first request is free whatever the number of cheques, and any later requests may cost the worker at most EUR 5, unless the worker proves force majeure. Reactivated eco-cheques are valid for three months (in force from 1 December 2022).","evidenceIds":["e29","e30","e32","e33"]}],"quantities":[{"text":"At most EUR 10 per eco-cheque and EUR 250 per year per worker; validity 24 months; reactivation request within three months of expiry, reactivated cheques valid three months, first request free, any later request at most EUR 5; replacement medium at most EUR 5 where only electronic eco-cheques are granted.","evidenceIds":["e3","e5","e8","e27","e29","e30","e33"]}],"limitations":["Research package rq-b1d9200b9f5cc1461b1c30b99479f34b. Passage p-2a2eaf8e54e41145fe7ae473 holds art. 19quater; footnote 8 is in p-07b3d2990cf0800dbe7b6f71 (context). The yearly maximum of EUR 250 per worker is in this article, § 2, 6° (same passage, inside amendment marker [8]), adjustable by the King on a unanimous NAR advice; it is not in CAO 98.","Royal decree of 28 November 1969 implementing the Act of 27 June 1969 on social security for employees (Belgian Official Gazette 5 December 1969, in force 1 January 1970), archived Justel consolidated Dutch text with updates to 17 July 2026 (title passage p-31eb33aa4714c070f7f2c9a4). It is legislation (royal decree) and binding; amounts cited are those in the consolidated text and may since have been indexed or changed by later royal decrees not checked here.","The archived HTML renders the degree and paragraph signs and some accented letters as U+FFFD, and keeps Justel amendment markers such as [9 ... ]9 inline; quotes avoid those characters or keep them exactly as extracted.","For employers bound by agreement 199088/CO/124 of 19 March 2026, the PC 124 sector eco-cheques ended on 31 March 2026, with a last grant in May 2026 and meal vouchers instead from 1 April 2026 (lk-30cb5482-0dde-44c4-8039-0b2ab66c28fa, lk-ed9c1317-4a97-4e9a-b129-df522db1d617; deposit notice lk-2ea600c0-942b-45ed-8db8-b2770dcc9c5e); for other PC 124 employers the end is unknown, because the 2023 agreement is generally binding by royal decree of 12 September 2024 and no repeal of that decree is archived. PC 200 white-collar staff have sector eco-cheques of EUR 250 a year for full-time work, with lower bands for part-time work below 4/5, unless the company converted them in time (amounts confirmed only up to 31 May 2026, lk-2e2aca63-c412-4f4c-877f-2a95b418d83a); and lk-c8bd5893-1177-4075-94ac-944be24cb219 covers the penalty for not granting due eco-cheques.","For Flie: out of scope; payroll context only.","National CAO no. 98 of 20 February 2009 sets the list of products and services, the information duties (arts. 5 and 5bis, lk-d334ae8a-d663-4e38-bfa7-8ee9ce335e61), the minimum pro rata calculation for part-year workers, changes of staff category and suspension (art. 6, lk-80e0eba0-01d0-41d6-871e-47eb74b488ea) and the option to pay amounts below EUR 10 as pay plus 50% (art. 6bis, lk-94e7144e-621f-4435-9685-b63fd5a5b392); it does not set the yearly cap, the validity or the electronic form, which are in this article. CAO 98 was made generally binding by royal decree of 28 June 2009 (Official Gazette 13 July 2009, numac 2009202707; nar-cao-98-binding-royal-decree-2009-06-28), and every amendment 98bis to 98/12 by its own royal decree, all now archived and read (lk-4c95dbe3-3d8f-4daf-ac14-94696b5f2e13). The NAR coordinated text (nar-cao-98-eco-cheques-coordinated) stops at 98/11 (list in force 15 July 2025) and is therefore outdated for the list from 1 June 2026. FOD WASO's eco-cheque page (fod-waso-eco-cheques, guidance) states the same EUR 10 and EUR 250 limits.","LR5 improvement 2026-12-11: the individual-agreement route is limited to cases where no collective agreement can be concluded (no union delegation, or a staff category not usually covered) and capped at the amount of a collective agreement in the same undertaking (§ 2, 1°); the substitution rule of § 1, second paragraph, with its meal-voucher counter-exception, is now an exception; conditions 5° and 7° to 10° and the one-time reactivation (footnote 9) are added; the title now states that all para. 2 conditions are cumulative.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-d7a38811-f2d3-4fae-a257-7ef92f4dc959

- inputSha256: `bc80ee770233331509337308e4656e63260323d020a6429bdec1e0fa02497b20`
- dependencyDigests: `{}`
- passages: programme-act-2026/p-1dcaaffc59b1487d2d673a1d (context), programme-act-2026/p-b4c9390335fe96c8c31e82a7 (cited), programme-act-2026/p-0c0236ca621fba1a471d84b1 (context), programme-act-2026/p-5d557811a17c9fe49501c949 (cited), programme-act-2026/p-b485fbe809305ad90009620b (cited), programme-act-2026/p-cee52ea1793b1cc34be5cfd7 (context), programme-act-i-2002-12-24/p-878601fb1cddad1196ffaebf (context), programme-act-i-2002-12-24/p-bb9bc1137f65adfc612aeee3 (cited), programme-act-i-2002-12-24/p-e85f177c39b083f283a24b1d (context), programme-act-i-2002-12-24/p-3912296f0d70959c8919a6ba (context), programme-act-i-2002-12-24/p-5c67387459059d7bfe026397 (cited), programme-act-i-2002-12-24/p-08d784f3feb55efc945e55ca (cited), programme-act-i-2002-12-24/p-0e5a830710ee6fc49cf4f786 (cited), programme-act-i-2002-12-24/p-0c68291aed9e517ba6d5d3b2 (cited), programme-act-i-2002-12-24/p-ed8a947b86c4c6918147bc3c (cited), programme-act-i-2002-12-24/p-aa8d05d96894d844cad3c912 (cited), programme-act-i-2002-12-24/p-51312df35b76663f5041ff3c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d7a38811-f2d3-4fae-a257-7ef92f4dc959","kind":"exception","title":"Collective working-time reduction and four-day week target reduction repealed from 1 July 2026, kept for schemes introduced before that date (Programme Act 2026, arts. 111 to 114)","actor":{"text":"Employers with a collective working-time reduction and/or four-day week scheme introduced before 1 July 2026.","evidenceIds":["e2"]},"action":{"text":"Arts. 111 and 112 repeal the target-group reduction for collective working-time reduction and four-day week (Programme Act (I) of 24 December 2002, arts. 348 to 353; royal decree of 16 May 2003, arts. 21 to 28). For schemes introduced before 1 July 2026 employers keep the possibility to apply the reduction, as it stood on 30 June 2026, for the remaining term.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"During that transitional period art. 353ter of the Programme Act (I) cannot be applied.","evidenceIds":["e2"]}],"timing":[{"text":"Chapter 4 enters into force on 1 July 2026; the transitional right lasts for the remaining term of the scheme.","evidenceIds":["e2","e3"]},{"text":"The consolidated Programme Act (I) of 24 December 2002 (Justel, text updated to 12 October 2026) shows each of arts. 348 to 353 as repealed by art. 111 of the Act of 30 May 2026, in force 1 July 2026. It does not show their wording as it stood on 30 June 2026, which the transitional rule refers to.","evidenceIds":["e4","e5","e6","e7","e8","e9","e10"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Source is the archived Justel page of the Programme Act of 30 May 2026 as published (Belgian Official Gazette of 1 June 2026). It shows amending wording only, not the consolidated amended codes.","The archived HTML renders some characters (degree sign, paragraph sign, accented letters) as U+FFFD and flattens superscript article numbers (for example 'artikel 2755' is art. 275^5 ITC 1992 and '2750/2' is a new art. 275^0/2 or similar); quotes keep the extracted characters.","Flie does not compute payroll or withholding tax; this is context for payroll-export reconciliation only. Current force and later amendments not verified.","The former wording of the repealed arts. 348 to 353 of the Programme Act (I) of 24 December 2002 and of arts. 21 to 28 of the royal decree of 16 May 2003 is not archived, so the reduction amounts are not in the archive; 'remaining term' (resterende looptijd) is not defined here. Both consolidated texts are archived but show these articles only as repealed from 1 July 2026: programme-act-i-2002-12-24 (arts. 348 to 353, by art. 111 of the Act of 30 May 2026) and contribution-reductions-royal-decree-2003-05-16 (Justel, text updated to 7 July 2026; arts. 21 to 28, by art. 112 of that Act, passages p-423985859aa4a0379abdfd4d to p-7e936db2e6c4a53ba99aef55). Cross-check 2026-12-08: the repealed subsection includes art. 350, to which programme-act-2023-12-22 art. 90 (p-b15d870a67471abbabd980bf) had added the 28-hour minimum; RSZ DmfA instructions 2026/4 (rsz-target-group-reductions, p-eb52083881c35f2ba1668323, not law) describe the measure as stopped from 1 July 2026 with a transition for those already eligible.","Cross-check 2026-12-08: the erratum of 19 June 2026 (programme-act-2026-erratum-gazette-2026-06-19, passage p-43d2cc7ea641ddd3ef34418a, Belgian Official Gazette p. 32763) does not correct Programme Act arts. 111 to 114; its only correction concerns the French text of Annex 1, chapter 3, section 35 of the Programme Act (Gazette of 1 June 2026, p. 29.761): item VII.3.1.3 reads 'Demande d'autorisation de fermeture temporaire d'une officine pharmaceutique' instead of '... fermeture temporaire ou définitive ...'.","Cross-check 2026-12-08: circular-2021-c-99-one-third-norm, fisconet-faq-shift-night-work-one-third-norm and fisconet-commentary-art-275-5-cit92 concern only the art. 275/5 withholding exemptions and do not address this measure.","Cross-check 2026-12-09 (bill against adopted law; chamber-doc-56-1378-001-programme-act-bill passages p-fb9a20289bb8792269cfbca0 and p-c21c957a8702cdd0aab4ce05): Programme Act arts. 111 to 114 were bill arts. 107 to 110. The bill used 1 April 2026 and 31 March 2026; the adopted arts. 113 and 114 use 1 July 2026 and 30 June 2026, as stated here.","LR5 improvement 2026-12-11: the limitations said the repealed arts. 348 to 353 of the Programme Act (I) were not archived. The consolidated Programme Act (I) is archived (programme-act-i-2002-12-24, text updated to 12 October 2026) and shows each article 'Opgeheven bij W 2026-05-30/01, art. 111', in force 1 July 2026; a timing entry quoting it was added and the stale line was corrected. Only their former wording is absent from the archive."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"programme-act-2026","passageId":"p-b4c9390335fe96c8c31e82a7","quote":"wordt onderafdeling 6, die de artikelen 348 tot 353 bevat, gewijzigd bij de wet van 22 december 2023, opgeheven."},{"id":"e2","sourceId":"programme-act-2026","passageId":"p-5d557811a17c9fe49501c949","quote":"Voor stelsels van arbeidsduurvermindering en/of vierdagenweek die ingevoerd worden voorafgaand aan 1 juli 2026, behouden werkgevers de mogelijkheid"},{"id":"e3","sourceId":"programme-act-2026","passageId":"p-b485fbe809305ad90009620b","quote":"Art. 114. Dit hoofdstuk treedt in werking op 1 juli 2026."},{"id":"e4","sourceId":"programme-act-i-2002-12-24","passageId":"p-bb9bc1137f65adfc612aeee3","quote":"Raadpleging van vroegere versies vanaf 31-12-2002 en tekstbijwerking tot 12-10-2026"},{"id":"e5","sourceId":"programme-act-i-2002-12-24","passageId":"p-5c67387459059d7bfe026397","quote":"<Opgeheven bij W 2026-05-30/01, art. 111, 123; Inwerkingtreding : 01-07-2026>"},{"id":"e6","sourceId":"programme-act-i-2002-12-24","passageId":"p-08d784f3feb55efc945e55ca","quote":"<Opgeheven bij W 2026-05-30/01, art. 111, 123; Inwerkingtreding : 01-07-2026>"},{"id":"e7","sourceId":"programme-act-i-2002-12-24","passageId":"p-0e5a830710ee6fc49cf4f786","quote":"<Opgeheven bij W 2026-05-30/01, art. 111, 123; Inwerkingtreding : 01-07-2026>"},{"id":"e8","sourceId":"programme-act-i-2002-12-24","passageId":"p-0c68291aed9e517ba6d5d3b2","quote":"<Opgeheven bij W 2026-05-30/01, art. 111, 123; Inwerkingtreding : 01-07-2026>"},{"id":"e9","sourceId":"programme-act-i-2002-12-24","passageId":"p-ed8a947b86c4c6918147bc3c","quote":"<Opgeheven bij W 2026-05-30/01, art. 111, 123; Inwerkingtreding : 01-07-2026>"},{"id":"e10","sourceId":"programme-act-i-2002-12-24","passageId":"p-aa8d05d96894d844cad3c912","quote":"<Opgeheven bij W 2026-05-30/01, art. 111, 123; Inwerkingtreding : 01-07-2026>"}]}
```

## lk-e15ee799-de6a-4478-8180-d32db1a8cf9e

- inputSha256: `ebf4ba4f4b57c1c7732a399221fe51dbc9771b22808939fa14d1ea8bcece37a5`
- dependencyDigests: `{}`
- passages: pc124-cao-2023-06-26-training-employment/p-3c7b8a0ff32d6c0975115112 (cited), pc124-cao-2023-06-26-training-employment/p-fe705578bd3ff753e5f654f9 (cited), pc124-cao-2023-06-26-training-employment/p-5681b932c8176face94b4ec8 (cited), pc124-cao-2023-06-26-training-employment/p-78a71a83cdbefd7dd0a3fb1a (context), pc124-cao-2023-06-26-training-employment/p-b1f6ab38ed1a1124151de6cd (cited), pc124-cao-2023-06-26-training-employment/p-d87d4aada5ae01d33d9bd49d (context), pc124-cao-2023-06-26-training-employment/p-d31e7c07ee34d06eeeadc61c (cited), pc124-cao-2023-06-26-training-employment/p-2a293d3b0c9d6abdd33584d2 (context), pc124-cao-2023-06-26-training-employment/p-1cf8d2a2b908a6fecc3002d6 (context), pc124-cao-2023-06-26-training-employment/p-1f69a1b81527a627d3ce11ab (cited), pc124-cao-2023-06-26-training-employment/p-50c3905ee5bfae91ddbb233f (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-e18c42587ddaa2f9ade6ebe8 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-6e3e2857f626a447929f0a1b (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-c54ba54530c301a1630269e6 (context), pc124-cao-2023-06-26-training-employment/p-3550d1190688d5db423e9fb8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e15ee799-de6a-4478-8180-d32db1a8cf9e","kind":"obligation","title":"PC 124 mentor scheme: employer pays the normal wage for in-company training hours (CAO 26 June 2023 art. 54 § 3)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-fe705578bd3ff753e5f654f9","quote":"arbeider wordt toevertrouwd aan een geschoolde"},{"id":"e2","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-b1f6ab38ed1a1124151de6cd","quote":"toepassing voor een periode van 12 maanden die"},{"id":"e3","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-3c7b8a0ff32d6c0975115112","quote":"aantal moet een minimum van 80 uur bereiken over"},{"id":"e4","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-d31e7c07ee34d06eeeadc61c","quote":"§ 3. Voor de uren bedrijfsinterne opleiding heeft de"},{"id":"e5","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-d31e7c07ee34d06eeeadc61c","quote":"arbeider recht op de betaling, door de werkgever,"},{"id":"e6","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-d31e7c07ee34d06eeeadc61c","quote":"van zijn normale loon."},{"id":"e7","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-1f69a1b81527a627d3ce11ab","quote":"2023 en verstrijkt op 31 december 2024."},{"id":"e8","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-1f69a1b81527a627d3ce11ab","quote":"bepaalde duur. Zij treedt in werking op 1 januari janvier 2023 et prend fin le 31 décembre 2024.\n2023 en verstrijkt op 31 december 2024."},{"id":"e9","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-6e3e2857f626a447929f0a1b","quote":"Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026"},{"id":"e10","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-5681b932c8176face94b4ec8","quote":"functie van meester-mentor op zich nemen ingeval:"},{"id":"e11","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-5681b932c8176face94b4ec8","quote":"• de onderneming geen geschoolde arbeider"},{"id":"e12","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-5681b932c8176face94b4ec8","quote":"• de jonge arbeider de eerste werknemer van de"}],"actor":{"text":"PC 124 employer whose worker follows an in-company training track supervised by a master-mentor (a qualified worker of the company or, under art. 47 § 2, the employer who meets the conditions of art. 47 § 1, where no qualified worker of the company meets those conditions or wants the function, or where the young worker is the company's first employee) under the 2023 training and employment CAO.","evidenceIds":["e1","e4","e10","e11","e12"]},"action":{"text":"Pays the worker his normal wage for the hours of in-company training.","evidenceIds":["e4","e5","e6"]},"conditions":[{"text":"The mentoring track runs for 12 months from the date of the annex to the employment contract and the training programme must contain at least 80 hours of in-company training when given by a master-mentor.","evidenceIds":["e2","e3"]}],"timing":[{"text":"Agreement period originally 1 January 2023 to 31 December 2024 for the fixed-term parts; extended to 31 December 2026 by later agreements (see limitations).","evidenceIds":["e7"]}],"quantities":[{"text":"Normal wage for every in-company training hour; minimum 80 training hours over the 12-month track.","evidenceIds":["e3","e6"]}],"limitations":["Research package rq-b6c5cf0701ddeb8b5e3efb36124ab91a. The index labels passage p-d31e7c07ee34d06eeeadc61c as \"Art. 48 § 3\"; the text is art. 54 § 3 (section on the master-mentor track) followed by art. 55.","CAO of 26 June 2023 (181689/CO/124): art. 82 § 1 originally set a fixed term from 1 January 2023 to 31 December 2024, except art. 1 and Title III chapter 1, which are open-ended (art. 82 § 2). Art. 82 § 1 was then replaced three times, each time keeping the start of 1 January 2023: end date 31 December 2025 (CAO of 3 July 2025, 194542/CO/124, in force 1 January 2025), 31 March 2026 (CAO of 11 December 2025, 197114/CO/124) and 31 December 2026 (CAO of 5 February 2026, 198497/CO/124, which otherwise only adds art. 42/1 on monitoring of winter training). These three agreements were read in the Gazette texts of the royal decrees declaring them generally binding (archived as pc124-extension-cao-2025-07-03-binding-2026-01-11, pc124-extension-cao-2025-12-11-binding-2026-03-30 and pc124-training-extension-cao-2026-02-05-binding-2026-08-27); they do not change the article cited here. The provision therefore runs to 31 December 2026; any extension beyond that date was not found in the repository (research date 8 December 2026).","Sectoral collective agreement (CAO) of Joint Committee 124 as deposited and registered; it is not legislation. The agreement was declared generally binding by the royal decree of 12 August 2024 (Official Gazette of 27 August 2024, archived as pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12, art. 1). Under art. 32 of the Act of 5 December 1968 a binding decree never reaches back more than one year before its publication, so on that wording general binding effect starts on 27 August 2023; before that date the agreement bound the parties named in art. 19 of that Act. The three extension agreements are generally binding (royal decrees of 11 January 2026, 30 March 2026 and 27 August 2026, archived).","The archived PDF is a two-column Dutch/French text extracted line by line; evidence quotes are short fragments of the Dutch column on one extracted line and keep OCR errors exactly as extracted (for example 'Artil<el', 'l' for '1', 'S' for '5'). Check the original PDF visually before relying on numbers.","For Flie, in-company training hours would need to be recorded as paid working hours; the definition of 'normal wage' (Act of 4 January 1974 / royal decree of 18 April 1974 method) was not checked.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","A track that starts in 2026 runs for 12 months and so continues after 31 December 2026, when the agreement ends. The archived text has no clause on such tracks. Art. 23 of the Act of 5 December 1968 keeps an individual contract that a collective agreement tacitly changed unaltered when that agreement ends, unless the agreement says otherwise (p-03e4b22bcc9d54648c854b1d); whether the wage duty continues on that basis for the rest of the track was not analysed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e8"],"note":"Art. 82, para. 1: the fixed-term parts of the agreement are in force from 1 January 2023. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e9"],"note":"Exclusive. Art. 82, para. 1, as replaced by the agreement of 5 February 2026: the fixed-term parts expire on 31 December 2026. The original end date was 31 December 2024."},"verifiedOn":"2026-12-24"}}
```

## lk-e31ab330-eea3-48e1-ab4d-8fdac69a6a87

- inputSha256: `9c5a1de796adf3cfbd28b110c0699391fdb3d9aaf7301ecdab32000fc2577e8a`
- dependencyDigests: `{}`
- passages: rsz-checkinatwork-who-registers/p-6154398cd81386848247801c (context), rsz-checkinatwork-who-registers/p-eaf117bae389eaad25c77925 (cited), rsz-checkinatwork-who-registers/p-f6de65862102a389aaa66c25 (context), rsz-ciao-employer-page/p-4d616d226fa12353566d1ab2 (context), rsz-ciao-employer-page/p-6022d6527defab1c947d7bf2 (cited), rsz-ciao-employer-page/p-6dfa727febf574a53032dc63 (context), rsz-ciao-employer-page/p-bf2d5860fa9e4739d2bb0668 (cited), rsz-ciao-employer-page/p-fe9d97a5a9be092557970fc6 (context), programme-act-2022-12-26/p-bfd190c47798070e3704145e (context), programme-act-2022-12-26/p-5b3e6ec1dcce75a07c447afe (cited), programme-act-2022-12-26/p-43d4c4a22fcd32381611ec58 (context), programme-act-2022-12-26/p-b4dba33c250c01ca9294a416 (context), programme-act-2022-12-26/p-a6b08808d447b97ba370501e (cited), programme-act-2022-12-26/p-6c7148898fa1096b613572df (context), cleaning-attendance-royal-decree-2024/p-971fc297d1ed247a2000ce8d (context), cleaning-attendance-royal-decree-2024/p-1f28e9376a85a3ca085e3fd0 (cited), cleaning-attendance-royal-decree-2024/p-287fe3173ff59e845a0b5e40 (context), programme-act-2022-12-26/p-63bfc0831ceebbe3c3c790cf (context), programme-act-2022-12-26/p-ecb70b6f1b047791a186efbb (cited), programme-act-2022-12-26/p-9e2f13afb8ba9725839187ef (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e31ab330-eea3-48e1-ab4d-8fdac69a6a87","kind":"obligation","title":"RSZ guidance (not law): CIaO: IN and OUT registration for cleaning and maintenance under a declaration of works","jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48","REG-8bdcdf61-234c-4ec6-9741-8523cefe7819"],"evidence":[{"id":"e1","sourceId":"rsz-checkinatwork-who-registers","passageId":"p-eaf117bae389eaad25c77925","quote":"Iedereen die schoonmaak- of onderhoudswerkzaamheden uitvoert op een werkplek (Belgische en buitenlandse werknemers, zelfstandigen, zelfstandige helpers, uitzendkrachten, ...) in het kader van een contract dat valt onder een aangifte van werken, moet zijn aanwezigheid IN en UIT registreren in de CIaO-toepassing."},{"id":"e2","sourceId":"rsz-checkinatwork-who-registers","passageId":"p-eaf117bae389eaad25c77925","quote":"Schoonmaakactiviteiten vallen dus niet meer onder de IN-aanwezigheidsregistratie die specifiek is voor de CAW-toepassing."},{"id":"e3","sourceId":"rsz-ciao-employer-page","passageId":"p-6022d6527defab1c947d7bf2","quote":"Sinds 1 september 2024 is de registratie van het begin en het einde van de activiteiten en rustpauzes verplicht voor elke persoon die bepaalde schoonmaakactiviteiten uitvoert."},{"id":"e4","sourceId":"rsz-ciao-employer-page","passageId":"p-6022d6527defab1c947d7bf2","quote":"30.000 euro zonder onderaannemer,"},{"id":"e5","sourceId":"rsz-ciao-employer-page","passageId":"p-6022d6527defab1c947d7bf2","quote":"5.000 euro met 1 onderaannemer,"},{"id":"e6","sourceId":"rsz-ciao-employer-page","passageId":"p-6022d6527defab1c947d7bf2","quote":"geen drempelbedrag voor 2 of meer onderaannemers."},{"id":"e7","sourceId":"rsz-ciao-employer-page","passageId":"p-6022d6527defab1c947d7bf2","quote":"De aanwezigheidsregistratie is dus verplicht wanneer een ketenaangifte in Aangifte van werken vereist is."},{"id":"e8","sourceId":"rsz-ciao-employer-page","passageId":"p-6022d6527defab1c947d7bf2","quote":"De registratie ‘in’ moet worden gedaan wanneer de persoon die het werk uitvoert het werk begint. De registratie ‘out’ moet gebeuren aan het einde van de activiteit. Ook rustpauzes moeten geregistreerd worden."},{"id":"e9","sourceId":"rsz-ciao-employer-page","passageId":"p-bf2d5860fa9e4739d2bb0668","quote":"De wettelijke basis voor de aanwezigheidsregistratie in de schoonmaaksector vindt u in de Programmawet 26/12/2022, titel 4, hoofdstuk 1, art. 22 tot 48, en hoofdstuk 2, art. 49 (§9 art. 30 bis van de wet van 27/06/69)."},{"id":"e10","sourceId":"rsz-ciao-employer-page","passageId":"p-6022d6527defab1c947d7bf2","quote":"Het gaat enkel om ‘activiteiten die als doel hebben een onroerend goed schoon te maken voor rekening van een derde partij’"},{"id":"e11","sourceId":"programme-act-2022-12-26","passageId":"p-5b3e6ec1dcce75a07c447afe","quote":"is ertoe gehouden het begin en het einde van zijn activiteiten op de arbeidsplaats evenals zijn rustpauzes te registreren op het ogenblik dat deze activiteiten beginnen en dat ze eindigen"},{"id":"e12","sourceId":"programme-act-2022-12-26","passageId":"p-5b3e6ec1dcce75a07c447afe","quote":"is ertoe gehouden zijn aankomst op en vertrek van de arbeidsplaats te registreren op het ogenblik waarop hij aankomt op de arbeidsplaats en op het ogenblik waarop hij vertrekt van de arbeidsplaats"},{"id":"e13","sourceId":"programme-act-2022-12-26","passageId":"p-5b3e6ec1dcce75a07c447afe","quote":"(1)<W 2026-03-16/16, art. 60, 009; Inwerkingtreding : 11-04-2026>"},{"id":"e14","sourceId":"programme-act-2022-12-26","passageId":"p-a6b08808d447b97ba370501e","quote":"worden de aanwezigheid en de rustpauzes van elke natuurlijke persoon, geregistreerd"},{"id":"e15","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-1f28e9376a85a3ca085e3fd0","quote":"Art. 13. Dit besluit treedt in werking op 1 september 2024."},{"id":"e16","sourceId":"programme-act-2022-12-26","passageId":"p-ecb70b6f1b047791a186efbb","quote":"Afdeling 4 van Hoofdstuk V van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk is niet van toepassing op de natuurlijke personen en activiteiten, bedoeld in artikel 23."}],"actor":{"text":"Everyone performing cleaning or maintenance work at a workplace: Belgian and foreign employees, self-employed persons, self-employed helpers, agency workers and others.","evidenceIds":["e1"]},"action":{"text":"Register presence IN and OUT in the CIaO application.","evidenceIds":["e1"]},"conditions":[{"text":"The work is performed under a contract that falls under a declaration of works.","evidenceIds":["e1"]},{"text":"RSZ guidance (Check in and out at work employer page, INSTRUCTION, not law): only activities intended to clean immovable property on behalf of a third party, with a total amount excluding VAT at or above 30,000 euro without a subcontractor, 5,000 euro with one subcontractor, and no threshold with two or more subcontractors; registration is therefore compulsory when a chain declaration in the declaration of works is required. The page gives a table of cleaning services in and out of scope. The page names as legal basis the Programme Act of 26 December 2022, title 4, chapter 1, arts. 22 to 48, and chapter 2, art. 49.","evidenceIds":["e4","e5","e6","e7","e10","e9"]}],"exceptions":[{"text":"Cleaning activities are no longer covered by the IN-only Checkinatwork (CAW) registration (RSZ guidance); by law the presence registration section of the Welfare at Work Act does not apply to the persons and activities of this chapter (Programme Act of 26 December 2022, art. 47).","evidenceIds":["e2","e16"]}],"timing":[{"text":"RSZ guidance: since 1 September 2024; 'in' when the person starts the work, 'out' at the end of the activity, and rest breaks are also registered. The royal decree of 15 May 2024 on cleaning presence registration enters into force on the same date (art. 13); whether it fixes the start of the Programme Act's chapter 1 under art. 48 is not stated. The page does not distinguish the categories of person that the Programme Act distinguishes (next entry).","evidenceIds":["e3","e8","e15"]},{"text":"Binding text (Programme Act of 26 December 2022, art. 38): a natural person under art. 23, 1° (workers and persons assimilated to them, including self-employed persons and their helpers, art. 23, 1°, g)) registers the start and end of the activities and the rest breaks when they begin and end; a natural person under art. 23, 2° and 3° (employers and assimilated persons acting as contractor or subcontractor, and contractors and subcontractors) registers only arrival at and departure from the workplace when they occur. The second paragraph is in the wording of the Act of 16 March 2026, art. 60, in force 11 April 2026 per the Justel annotation; the arrival-and-departure duty itself predates that Act (see lk-f9bf7acb-87bd-4654-9972-b0dad6a92d07). Art. 24, § 1, separately requires the presence and rest breaks of every natural person to be registered by the registration system; this record does not resolve how that system-level wording relates to the narrower personal duty in art. 38, second paragraph.","evidenceIds":["e11","e12","e13","e14"]}],"quantities":[{"text":"Thresholds stated by RSZ guidance: 30,000 euro excluding VAT without a subcontractor; 5,000 euro with one subcontractor; none with two or more subcontractors.","evidenceIds":["e4","e5","e6"]}],"limitations":["The guidance claims rest on archived RSZ web pages (INSTRUCTION), not law; verify against the Programme Act of 26 December 2022, title 4, chapter 1 (arts. 22 to 48), the royal decree of 15 May 2024 on cleaning presence registration and their current versions and effective dates before applying. The presence registration section of the Welfare at Work Act (art. 31bis ff.) does not apply to these persons and activities (art. 47 of that Programme Act).","Partly answered by guidance only: RSZ's Check in and out at work employer page (rsz-ciao-employer-page, INSTRUCTION) gives the start date (1 September 2024), the thresholds, the moments of IN, OUT and breaks, a scope table and the legal basis it names (Programme Act of 26 December 2022, title 4, chapter 1, arts. 22 to 48, and chapter 2, art. 49, art. 30bis § 9 of the Act of 27 June 1969). That Act is archived as programme-act-2022-12-26 and was read on 9 December 2026 (see the follow-up below). The page does not define 'onderhoudswerkzaamheden' (maintenance) separately; its table lists cleaning and some technical services (for example sewer unblocking) as in scope. Cleaning stays outside the construction IN and OUT regime that RSZ announces for 1 April 2027.","Research proposition only; not legal advice and no executable rule. Empty arrays do not establish absence of conditions, exceptions or timing.","The title and the claims marked as RSZ guidance state guidance, not law; the binding text is in the timing entry on art. 38.","Follow-up 2026-12-09: the Programme Act (I) of 26 December 2022, title 4, chapter 1, is archived as `programme-act-2022-12-26` (Justel consolidated text, updated to 1 April 2026) and was read now. Art. 22, 2°, defines the cleaning and/or maintenance activities as those of art. 1, § 1, fifth paragraph, of the royal decree of 9 February 1971 that are also work on immovable property under art. 19, § 2, 2°, third paragraph, of the VAT Code and are subject to a declaration under art. 30bis, § 7, of the Act of 27 June 1969, whatever the joint committee; art. 38 requires workers and persons assimilated to them (art. 23, 1°) to register the start and end of the activities and the rest breaks when they occur, and employers, contractors and subcontractors who are natural persons (art. 23, 2° and 3°) to register only their arrival and departure; art. 47 disapplies the construction presence registration section of the Welfare Act to these persons and activities. This confirms the IN, OUT and break registration for workers and assimilated persons and the exclusion from the IN-only Checkinatwork registration. The thresholds are not in the Act: they follow from the declaration of works (royal decree of 27 December 2007, art. 31, archived as royal-decree-2007-12-27: EUR 30,000 without a subcontractor, EUR 5,000 with one). Art. 49 would remove that limitation for cleaning and maintenance, but the archived art. 30bis of the Act of 27 June 1969 (social-security-act-1969) shows it only in the future-law version, with entry into force 'onbepaald'. Differs, for a reviewer: art. 48 puts chapter 1 in force on a date set by the King and at the latest on 1 January 2024, while the RSZ guidance gives 1 September 2024; the archived text shows no amendment of art. 48. The royal decree of 15 May 2024 on cleaning presence registration (cleaning-attendance-royal-decree-2024, art. 13) enters into force on 1 September 2024, matching RSZ's date (see lk-93775fe1-ceef-4825-9d10-0a111c8e9360); whether that decree also fixes the start of chapter 1 under art. 48 is not stated in the texts read, so chapter 1's own start date stays unresolved. Claims unchanged.","LR5 improvement 2026-12-15: the 2026-12-09 follow-up said art. 38 makes every person register start, end and rest breaks; art. 38 limits that to persons under art. 23, 1°, and natural-person employers, contractors and subcontractors (art. 23, 2° and 3°) register only arrival and departure (second paragraph as worded by the Act of 16 March 2026, art. 60, in force 11 April 2026). Follow-up corrected and a binding-text timing entry added (e11 to e14); the RSZ timing statement is kept as guidance and does not reflect the distinction. The follow-up also now records that the royal decree of 15 May 2024, art. 13, enters into force on 1 September 2024 (e15), so that date is not guidance-only."]}
```

## lk-ece96708-d8c6-4371-9e52-e46475574612

- inputSha256: `4bb7e074da180801c52836b6e0fdc42962a48cf5ef6b1a984446d972d0273f0a`
- dependencyDigests: `{}`
- passages: pc124-cao-2014-06-12-working-time-organisation/p-1182da4cc16037ac6cd8124c (context), pc124-cao-2014-06-12-working-time-organisation/p-9df649aa6ff5733ce7b86891 (cited), pc124-cao-2014-06-12-working-time-organisation/p-6a4e6bb684fc0f9040f26060 (cited), pc124-cao-2014-06-12-working-time-organisation/p-ee793ac7622b9a3c29ff5127 (context), pc124-cao-2014-06-12-working-time-organisation/p-12060ed289e63dd6dec66a61 (cited), pc124-cao-2014-06-12-working-time-organisation/p-e90d85483f36adb78f2e2c2a (context), pc124-cao-2014-06-12-working-time-organisation/p-1a3a759d24ed8328955d1db2 (context), pc124-cao-2014-06-12-working-time-organisation/p-62e7e8e2ccfe2933185c0027 (context), pc124-cao-2014-06-12-working-time-organisation/p-8f9a966615213d70d76ebe81 (cited), pc124-cao-2014-06-12-working-time-organisation/p-049878b4abf79434a42911b9 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-591fc85f3c2105a6185b3e34 (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-cf7e33d11324c9a35fd44088 (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-5149cec3fcd17412981dd2ce (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-3550dab3ca1ccd0acbd60be7 (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-f193eaf0f2bf28465df842aa (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-78c6857f57648896d8929002 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-7608da496ba98b97c7b804da (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-901c244c7e09e0ba09998904 (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ece96708-d8c6-4371-9e52-e46475574612","kind":"deadline","title":"PC 124 (2014): adhesion act validity - indefinite, 2 years with tacit renewal, or 2 years; termination by registered letter at least 6 months before the end of the reference year","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-9df649aa6ff5733ce7b86891","quote":"D pour une durée indéterminée. Il peut être dénoncé par lettre recommandée"},{"id":"e2","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-9df649aa6ff5733ce7b86891","quote":"adressée à l'employeur au plus tard 6 mois avant la fin de chaque période de"},{"id":"e3","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-9df649aa6ff5733ce7b86891","quote":"D pour une durée déterminée de 2 ans. Il est reconduit tacitement sauf"},{"id":"e4","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-9df649aa6ff5733ce7b86891","quote":"D pour une durée limitée à 2 ans sans tacite reconduction. Dans ce cas, un"},{"id":"e5","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-9df649aa6ff5733ce7b86891","quote":"nouvel acte d'adhésion est nécessaire pour remettre en oeuvre l'article 26 bis"},{"id":"e6","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-12060ed289e63dd6dec66a61","quote":"schrijven dat ten laatste 6 maanden vex5r het einde van elke referentieperiode"},{"id":"e7","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-6a4e6bb684fc0f9040f26060","quote":"La durée de validité de l'acte d'adhésion doit être précisée en noircissant la case qui convient."},{"id":"e8","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-8f9a966615213d70d76ebe81","quote":"onbepaalde duur. Ze treedt in werking op 1 januari durée indéterminée. Elle entre en vigueur le\n2014. Zij kan door één der partijen worden 1er janvier 2014. Elle peut être dénoncée par l'une"},{"id":"e9","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-591fc85f3c2105a6185b3e34","quote":"Inhoudstafel van 6 mei 2015"},{"id":"e10","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-cf7e33d11324c9a35fd44088","quote":"10 APRIL 2015. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014"},{"id":"e11","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-5149cec3fcd17412981dd2ce","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 12 juni 2014, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de modernisering van het arbeidsrecht en wijziging van verschillende collectieve arbeidsovereenkomsten over arbeidstijdorganisatie"},{"id":"e12","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-3550dab3ca1ccd0acbd60be7","quote":"(Overeenkomst geregistreerd op 19 augustus 2014 onder het nummer 123050/CO/124)"},{"id":"e13","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-7608da496ba98b97c7b804da","quote":"Ze treedt in werking op 1 januari 2014."},{"id":"e14","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e15","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"PC 124 companies adhering by adhesion act under the 2014 agreement, and their workers.","evidenceIds":["e1"]},"action":{"text":"The act states one validity option: indefinite (terminable by registered letter to the employer at least 6 months before the end of any one-year reference period under Art. 6); 2 years with tacit renewal unless opposed by registered letter within the same notice; or 2 years without renewal, after which a new act is needed to apply Art. 26bis again.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"timing":[{"text":"Notice: at least 6 months before the end of the reference year (1 April-31 March, or 1 July-30 June for HVAC/sanitary).","evidenceIds":["e2","e6"]},{"text":"General binding force: the agreement (123050/CO/124) was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 6 May 2015), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 January 2014, more than a year before 6 May 2015, so it is generally binding on all PC 124 employers and workers within its scope (art. 31 of that Act) only from 6 May 2014.","evidenceIds":["e9","e10","e11","e12","e13","e14","e15","e16"]}],"limitations":["Research package rq-ff0462c9bc79f542c754f2e974ac3b60. The source is a PC 124 sectoral collective labour agreement (CAO/CCT), not legislation. PC 124 CAO of 12 June 2014 on modernisation of labour law and working-time organisation, in force 1 January 2014 for an indefinite period (Art. 14 § 1); it was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 6 May 2015), archived as pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 (see timing); later amendment of the articles cited (other than Art. 53bis, replaced in 2023) was not verified. The underlying statutory limits are in Art. 26bis of the Labour Act of 16 March 1971 (see existing proposition lk-55db2d4e-9368-4791-8cbd-e0f22d61e444 on art. 26bis §§ 1bis and 2bis).","Template content of the annexed form; whether the collective adhesion agreement form has the same options was not checked in detail.","Since 1 February 2017 Labour Act art. 26bis § 1bis (archived consolidated labour-act-1971, replaced by the Act of 5 March 2017) sets the internal limit at 143 hours by law and lets only a generally binding collective agreement raise it, so the § 1bis part of the adhesion route (internal limit raised from 91 to at most 143 hours) has had no effect since then. Whether the adhesion act still matters for the § 2bis hours (91 hours not counted at the worker's request, raisable to 130 or 143 hours by procedures the King sets) was not assessed.","LR5 improvement 2026-12-11: added the limitation that the § 1bis part of the adhesion route has had no effect since the statutory 143-hour limit of 1 February 2017.","Research proposition only: not legal advice and no executable rule. Empty arrays do not establish that no conditions, exceptions, timing or quantities exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-01-01","evidenceIds":["e8"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 14."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### programme-act-2023-12-22 p-23d186a4b7dc169a2794c7f9 (context by lk-00e1de7f-38af-4bc4-ac94-4a86dfe96053)

```text
Art. 64. Artikel 95 van de programmawet van 20 december 2020 wordt vervangen als volgt:
"Art. 95. Een bedrag van 103.205.655 (honderd en drie miljoen tweehonderdenvijfduizend zeshonderdvijfenvijftig) USD wordt verrekend ten laste van de vastleggingskredieten van de algemene uitgavenbegroting voor het begrotingsjaar 2020, sectie 14 - FOD Buitenlandse Zaken, Buitenlandse Handel en Ontwikkelingssamenwerking organisatieafdeling 54, activiteitenprogramma 33, basisallocatie 84.23.06.
Dit bedrag zal in 2020 worden vastgelegd en in 5 schijven uitbetaald gedurende de volgende begrotingsjaren:
2020: 20.641.131 USD
2021: 0
2022: 20.641.131 USD
2023: 20.641.131 USD
2024: 41.282.262 USD.".
TITEL 5. - Zelfstandigen
HOOFDSTUK 1. - Register en werkende vennoten en helpers en inhoudingsplicht voor zelfstandigen
Afdeling 1. - Wijzigingen van het koninklijk besluit nr. 38 van 27 juli 1967 houdende inrichting van het sociaal statuut der zelfstandigen
```

### programme-act-2023-12-22 p-b42e1df68b467648f98073f6 (cited by lk-00e1de7f-38af-4bc4-ac94-4a86dfe96053)

```text
Art. 65. In hoofdstuk II van het koninklijk besluit nr. 38 van 27 juli 1967 houdende inrichting van het sociaal statuut der zelfstandigen wordt een artikel 15/1 ingevoegd, luidende:
"Art. 15/1. § 1. Voor de toepassing van dit artikel wordt verstaan onder:
1° werken: de werkzaamheden bedoeld in artikel 30bis, § 1, 1°, a), van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
2° opdrachtgever: eenieder die opdracht geeft om tegen een prijs werken uit te voeren of te laten uitvoeren;
3° aannemer:
- eenieder die er zich toe verbindt om tegen een prijs voor een opdrachtgever werken uit te voeren of te laten uitvoeren;
- iedere onderaannemer ten overstaan van de na hem komende onderaannemers;
4° onderaannemer: eenieder die er zich toe verbindt, hetzij rechtstreeks, hetzij onrechtstreeks, in welk stadium ook, tegen een prijs het aan de aannemer toevertrouwde werk of een onderdeel ervan, uit te voeren of te laten uitvoeren of daartoe werknemers ter beschikking te stellen;
5° sociale schulden:
- de opeisbare sociale bijdragen in hoofdsom en de aanhorigheden en administratieve geldboeten zoals bedoeld in dit besluit of in zijn uitvoeringsbesluit;
- de bedragen verschuldigd in de hoedanigheid van hoofdelijke aansprakelijke zoals bedoeld in artikel 15, § 1, derde lid;
- de jaarlijkse forfaitaire bijdrage bedoeld in artikel 91 van de wet van 30 december 1992 houdende sociale en diverse bepalingen, de verhogingen bedoeld in artikel 93 van dezelfde wet, alsook de door de vennootschap verschuldigde aanhorigheden.
Worden niet beschouwd als sociale schulden in de zin van dit artikel:
- de bedragen bedoeld in het vorige lid, voor zover de som van deze bedragen niet meer bedraagt dan 558,55 euro. Dit bedrag is gekoppeld aan het indexcijfer bedoeld in artikel 14, § 1, en wordt op 1 januari van ieder jaar aangepast;
- de bedragen bedoeld in het vorige lid, voor zover de betalingstermijn ervan nog niet vervallen is op het moment waarop het Rijksinstituut voor de sociale verzekeringen der zelfstandigen, overeenkomstig paragraaf 2 nagaat of er sociale schulden zijn;
- de bedragen bedoeld in het vorige lid, voor zover zij het voorwerp uitmaken van een correct nageleefd afbetalingsplan bij het sociaal verzekeringsfonds of bij de gerechtsdeurwaarder;
- de bedragen bedoeld in het vorige lid, voor zover er in hoofde van de schuldenaar reeds een schuld bestaat zoals bedoeld in de artikelen 30bis of 30ter van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en zoals bedoeld in artikel 55 van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het bedrag bedoeld in 5°, verhogen tot maximaal 5.000 euro.
Het toepassingsgebied kan worden uitgebreid tot zelfstandigen die activiteiten uitoefenen in andere sectoren, na het advies te hebben ingewonnen van de Hoge Raad voor de Zelfstandigen en de K.M.O., die zijn advies uitbrengt na raadpleging van de betrokken sectoren en beroepen en als er een bestaat, de beroepsorde die of het beroepsinstituut dat voor het betrokken beroep door de wet is aangesteld. Het advies wordt gegeven binnen vier maanden nadat het verzoek werd gedaan door de minister bevoegd voor het sociaal statuut der zelfstandigen.
§ 2. Met het oog op het bestrijden van sociale fraude en een betere inning van de sociale zekerheidsbijdragen, beheert het Rijksinstituut voor de sociale verzekeringen der zelfstandigen een gegevensbank, waarin de in dit artikel bedoelde sociale schulden worden opgenomen van de eveneens in dit artikel bedoelde aannemers en onderaannemers. Daartoe kan het Rijksinstituut een beroep doen op de gegevensbank betreffende de aangifte van werken bedoeld in artikel 30bis, § 7, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders teneinde de daarin beschikbare gegevens over de aangifte van werken te gebruiken om de aannemers en onderaannemers bedoeld in dit artikel te vatten.
```

### programme-act-2023-12-22 p-79932ee0d71129741260fe12 (context by lk-00e1de7f-38af-4bc4-ac94-4a86dfe96053, lk-bbe539e2-79d7-4141-9d1b-56bc772d16ea)

```text
Deze gegevens worden maximaal vijf jaar bewaard in de gegevensbank.
§ 3. Overeenkomstig artikel 20, § 1, vierde lid, c) delen de sociale verzekeringsfondsen de gegevens inzake de openstaande sociale schulden van hun aangeslotenen, hierbij een onderscheid makend tussen de hoofdsom en de aanhorigheden, ten laatste binnen de vijf werkdagen volgend op elke wijziging, mee aan het Rijksinstituut voor de sociale verzekeringen der zelfstandigen.
§ 4. Wanneer het Rijksinstituut voor de sociale verzekeringen der zelfstandigen vaststelt dat een aannemer of onderaannemer sociale schulden heeft, wordt de aannemer of onderaannemer hiervan in kennis gesteld met een aangetekende zending of elk ander middel dat de datum en de verzekerde aflevering van de zending waarborgt. De aannemer of onderaannemer die binnen een termijn van vijftien kalenderdagen volgend op de kennisgeving de sociale schulden niet vereffend heeft noch een afbetalingsplan bij het sociaal verzekeringsfonds voor de sociale schulden heeft afgesloten, wordt als schuldenaar van sociale schulden opgenomen in de voor het publiek toegankelijke gegevensbank bedoeld in paragraaf 2.
Van zodra de aannemer of onderaannemer geen sociale schulden meer heeft, wordt deze niet langer als schuldenaar van sociale schulden aangeduid in de voor het publiek toegankelijke gegevensbank bedoeld in paragraaf 2.
§ 5. Teneinde aan elke opdrachtgever of aannemer de mogelijkheid te geven te voldoen aan de in § 4 bedoelde verplichting, kan de opdrachtgever of aannemer aan de hand van de gegevens bedoeld in paragraaf 2, op elk moment nagaan of de aannemer of onderaannemer sociale schulden heeft in de zin van dit artikel.
§ 6. De opdrachtgever die voor de in § 1 vermelde werken een deel of het geheel van de prijs betaalt aan een aannemer van wie, op het ogenblik van de betaling, werd vastgesteld, op basis van de voor het publiek toegankelijke gegevensbank bedoeld in paragraaf 2, dat hij sociale schulden heeft, is verplicht bij die betaling 15 pct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan het Rijksinstituut voor de sociale verzekeringen der zelfstandigen, volgens de door de Koning bepaalde regels.
De aannemer die voor de in § 1 vermelde werken een deel of het geheel van de prijs betaalt aan een onderaannemer van wie, op het ogenblik van de betaling, werd vastgesteld, op basis van een voor het publiek toegankelijke gegevensbank, dat hij sociale schulden heeft, is verplicht bij die betaling 15 pct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan het Rijksinstituut, volgens de door de Koning bepaalde regels.
De Koning bepaalt binnen welke termijn dit bedrag wordt aangerekend op het bedrag van de sociale schulden, alsook de termijn en de nadere regels van terugbetaling van het eventueel saldo in de mate dat de stortingen het bedrag van de sociale schulden overschrijden.
De Koning bepaalt de nadere regelen volgens welke de in toepassing van het eerste en tweede lid gestorte bedragen doorgestort worden naar het sociaal verzekeringsfonds of desgevallend verdeeld worden onder verschillende sociale verzekeringsfondsen.
§ 7. Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in § 1 vermelde werken uitsluitend voor privédoeleinden laat uitvoeren.
§ 8. Dit artikel blijft van toepassing in geval van faillissement of elke andere samenloop van schuldeisers alsook bij cessie, beslag onder derden, inpandgeving, inbetalinggeving of in artikel 5.110 van het Burgerlijk Wetboek bedoelde rechtstreekse vordering.".
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-27888d2c0a0489815e29e4f5 (context by lk-0bf95f62-8143-420e-9109-e76652bd6e80)

```text
§ 9. Er wordt aanbevolen om in de ondernemingen een mobiliteitsplan op te stellen in overleg met de syndicale delegatie en de werknemers.
De werkgever zal de principes opstellen voor het vervoer van de arbeiders naar de bouwplaatsen, waarbij zal rekening gehouden worden met volgende elementen : de plaats van de bouwplaats, de woonplaats van de arbeiders en de competenties nodig op de bouwplaats.
HOOFDSTUK XVI. - Kost en huisvesting
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-cebd4326e27a88f31b4785d2 (cited by lk-0bf95f62-8143-420e-9109-e76652bd6e80)

```text
Art. 31. Wanneer de arbeider werkzaam is op een werkplaats die zo ver van zijn woonplaats verwijderd is, dat hi] onmogelijk dagelijks naar huis kan terugkeren, moet de werkgever hem naar behoren kost en huisvesting verstrekken.
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-dc569a3834620489a02da508 (cited by lk-0bf95f62-8143-420e-9109-e76652bd6e80)

```text
Art. 32. De werkgever kan zich door uitkering van een vergoeding voor kost en huisvesting per werkdag, van de verplichting voorzien bij artikel 31 kwijten.
De vergoedingen geldig vanaf 1 januari 2011 bedragen :
- huisvestingsvergoeding : 11,71 EUR;
- kostvergoeding : 24,21 EUR.
Deze bedragen worden bij het begin van elk kwartaal aangepast aan de evolutie van het indexcijfer der consumptieprijzen. De nieuwe bedragen van de vergoedingen zijn gelijk aan de basisbedragen vermenigvuldigd met het nieuwe indexcijfer en gedeeld door het aanvangsindexcijfer.
Voor de toepassing van het 3de lid wordt verstaan onder :
- basisbedragen : de bedragen geldig op 1 januari 2011;
- het nieuwe indexcijfer : het gemiddelde van de indexcijfers van de consumptieprijzen voor de eerste 2 maanden van het kwartaal voorgaand aan het kwartaal waarin de aanpassing gebeurt;
- het aanvangsindexcijfer : 114,48.
Het bedrag van die vergoedingen wordt evenwel slechts aangepast wanneer de koppeling aan het indexcijfer volgende weerslag heeft :
a) verhoging of verlaging met 0,02 EUR voor de huisvestingsvergoeding;
b) verhoging of verlaging met 0,05 EUR voor de kostvergoeding.
HOOFDSTUK XVII. - Kosten verbonden aan medische schifting en tachograaf
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-678ef1314d89a07e1761b99f (context by lk-0bf95f62-8143-420e-9109-e76652bd6e80)

```text
Art. 33. De kosten die verbonden zijn aan de geneeskundige schifting en het geneeskundig toezicht op de bestuurders van motorvoertuigen, ingesteld door het koninklijk besluit van 23 maart 1998 (Belgisch Staatsblad van 30 april 1998), worden gedragen door de werkgever. De administratieve kost wordt terugbetaald door de werknemer, indien hij de onderneming vrijwillig verlaat of ontslagen wordt omwille van dringende reden binnen het jaar van het bekomen van het bewijs.
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-13894706699c67e8ae12d0c3 (context by lk-0bf95f62-8143-420e-9109-e76652bd6e80)

```text
bre 1963 (Moniteur belge du 21 septembre 1963). verklaard bij koninklijk besluit van 5 september 1963 (Belgisch Staatsblad
van 21 september 1963).
Le paiement de l’indemnité pour usure d’outils est subordonné à la De betaling van de vergoeding wegens slijtage aan gereedschap
possession de la totalité des outils indiqués dans la liste. wordt afhankelijk gesteld van het bezitten van alle in de lijst
opgenomen werktuigen.
L’absence occasionnelle de certains outils non nécessaires à l’exécu- Het gebeurlijk ontbreken van bepaalde werktuigen die niet noodza-
tion du travail du jour, ne peut être un motif de non-paiement de kelijk zijn voor het uitvoeren van een werk op een bepaalde dag, mag
l’indemnité. geen reden betekenen om de vergoeding niet te betalen.
Les indemnités doivent être payées deux fois par an, soit respective- De vergoedingen moeten tweemaal per jaar worden uitgekeerd, dit
ment au 15 avril et au 15 octobre (lorsque l’ouvrier cesse d’appartenir wil zeggen respectievelijk op 15 april en 15 oktober (wanneer de
à l’entreprise, il faut lui payer la somme due en même temps que le arbeider niet meer tot het bedrijf behoort, dient men hem het
décompte final de salaire). verschuldigde bedrag uit te betalen tegelijk met de eindloon-
afrekening).
B. Fourniture d’outils B. Verlening van gereedschap
Les entreprises de gros œuvre sont tenues de fournir la totalité des De ruwbouwondernemingen zijn verplicht aan de grondwerkers en
outils dont les ouvriers terrassiers et ferrailleurs ont besoin pour ijzervlechters alle gereedschappen ter hand te stellen die zij voor hun
effectuer leur travail. werk nodig hebben.
CHAPITRE IV. — Logement et nourriture HOOFDSTUK IV. — Kost en huisvesting
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-24a1683fb97071a42659221f (cited by lk-0bf95f62-8143-420e-9109-e76652bd6e80)

```text
Art. 4. Lorsque l’ouvrier est occupé sur un lieu de travail situé à une Art. 4. Wanneer de arbeider werkzaam is op een werkplaats die zo
telle distance de son domicile qu’il ne peut rentrer journellement chez ver van zijn woonplaats verwijderd is, dat hij onmogelijk dagelijks naar
lui, l’employeur est tenu de lui fournir un logis et une nourriture huis kan terugkeren, moet de werkgever hem naar behoren kost en
convenables. huisvesting verstrekken.
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-62a424969c50b5880c737b80 (cited by lk-0bf95f62-8143-420e-9109-e76652bd6e80)

```text
Art. 5. L’employeur peut se soustraire à l’obligation prévue à Art. 5. De werkgever kan zich door uitkering van een vergoeding
l’article 4, moyennant paiement, par jour ouvrable, d’une indemnité de voor kost en huisvesting per werkdag, van de verplichting voorzien bij
logement et d’une indemnité de nourriture. artikel 4 kwijten.
Le montant des indemnités valables à partir du 1er juillet 2014 s’élève De vergoedingen geldig vanaf 1 juli 2014 bedragen :
à:
- indemnité de logement : 12,47 EUR; - huisvestingsvergoeding : 12,47 EUR;
- indemnité de nourriture : 26,11 EUR. - kostvergoeding : 26,11 EUR.
Ces montants sont adaptés chaque trimestre à l’évolution de l’indice Deze bedragen worden bij het begin van elk kwartaal aangepast aan
des prix à la consommation. Les nouveaux montants des indemnités de evolutie van het indexcijfer der consumptieprijzen. De nieuwe
sont égaux aux montants de base, multipliés par le nouvel indice et bedragen van de vergoedingen zijn gelijk aan de basisbedragen
divisés par l’indice de départ. vermenigvuldigd met het nieuwe indexcijfer en gedeeld door het
aanvangsindexcijfer.
Pour l’application de l’alinéa 3, il faut entendre par : Voor de toepassing van het 3de lid wordt verstaan onder :
- ″montants de base″ : les montants en vigueur au 1 juillet 2014;
er
- ″basisbedragen″ : de bedragen geldig op 1 juli 2014;
- ″le nouvel indice″ : la moyenne des indices des prix à la - ″het nieuwe indexcijfer″ : het gemiddelde van de indexcijfers van de
consommation des 2 premiers mois du trimestre qui précède le consumptieprijzen voor de eerste 2 maanden van het kwartaal
trimestre au cours duquel l’adaptation a lieu; voorgaand aan het kwartaal waarin de aanpassing gebeurt;
- ″l’indice de départ″ : 100,355. - ″het aanvangsindexcijfer″ : 100,355.
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-3a91be3ac39eb5894fabed00 (context by lk-0bf95f62-8143-420e-9109-e76652bd6e80)

```text
Toutefois, le montant de ces indemnités n’est modifié que lorsque Het bedrag van die vergoedingen wordt evenwel slechts aangepast
l’incidence de la liaison à l’indice implique les changements suivants : wanneer de koppeling aan het indexcijfer volgende weerslag heeft :
a) une augmentation ou diminution de 0,02 EUR pour l’indemnité de a) verhoging of verlaging met 0,02 EUR voor de huisvestings-
logement; vergoeding;
b) une augmentation ou diminution de 0,05 EUR pour l’indemnité de b) verhoging of verlaging met 0,05 EUR voor de kostvergoeding.
nourriture.
CHAPITRE V. — Frais liés à la sélection médicale et au tachygraphe HOOFDSTUK V. — Kosten verbonden aan medische schifting en tachograaf
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-4a9e5ea5e179cd4bc81ce6b5 (context by lk-0bf95f62-8143-420e-9109-e76652bd6e80)

```text
travail pendant la fermeture annuelle). Sont intégrés en outre au calcul opgenomen in de berekening de eindejaarspremie, het werkgeversaan-
la prime de fin d’année, la part patronale des tickets repas, le simple deel van de maaltijdtickets, het enkel vakantiegeld en de 1/2 van het
pécule et la 1/2 du double pécule de vacances. dubbel vakantiegeld.
CHAPITRE III. — Validité HOOFDSTUK III. — Geldigheid
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-c2c0ae38e398888d86f59aae (cited by lk-0bf95f62-8143-420e-9109-e76652bd6e80)

```text
Art. 8. La présente convention collective de travail entre en vigueur Art. 8. Deze collectieve arbeidsovereenkomst treedt in werking op
le 1er janvier 2013 et cesse de produire ses effets le 31 décembre 2014. 1 januari 2013 en houdt op van kracht te zijn op 31 december 2014.
Vu pour être annexé à l’arrêté royal du 10 avril 2015. Gezien om te worden gevoegd bij het koninklijk besluit van
10 april 2015.
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
*
SERVICE PUBLIC FEDERAL EMPLOI, FEDERALE OVERHEIDSDIENST WERKGELEGENHEID,
TRAVAIL ET CONCERTATION SOCIALE ARBEID EN SOCIAAL OVERLEG
[2015/201112] [2015/201112]
10 AVRIL 2015. — Arrêté royal rendant obligatoire la convention 10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend
collective de travail du 12 juin 2014 conclue au sein de la wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,
Commission paritaire de la construction, relative à diverses condi- gesloten in het Paritair Comité voor het bouwbedrijf, betreffende
tions de travail (1) diverse arbeidsvoorwaarden (1)
PHILIPPE, Roi des Belges, FILIP, Koning der Belgen,
A tous, présents et à venir, Salut. Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Vu la loi du 5 décembre 1968 sur les conventions collectives de travail Gelet op de wet van 5 december 1968 betreffende de collectieve
et les commissions paritaires, notamment l’article 28; arbeidsovereenkomsten en de paritaire comités, inzonderheid op
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-0da968be700c53621d3c56b2 (context by lk-0bf95f62-8143-420e-9109-e76652bd6e80)

```text
artikel 28;
23726 MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD
Vu la demande de la Commission paritaire de la construction; Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Sur la proposition du Ministre de l’Emploi, Op de voordracht van de Minister van Werk,
Nous avons arrêté et arrêtons : Hebben Wij besloten en besluiten Wij :
er
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-413664857022c437399ab350 (cited by lk-0bf95f62-8143-420e-9109-e76652bd6e80)

```text
MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD 23725
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-79954457e6b2d80951e2e9bf (context by lk-0bf95f62-8143-420e-9109-e76652bd6e80)

```text
Art. 6. En application des articles 4bis, 4ter et 4quater de la convention Art. 6. Met toepassing van de artikelen 4bis, 4ter en 4quater van
collective de travail n° 17, telle que modifiée par la convention collectieve arbeidsovereenkomst nr. 17, zoals gewijzigd door collectieve
collective de travail n° 17tricies du 19 décembre 2006, le droit au arbeidsovereenkomst nr. 17tricies van 19 december 2006, wordt het
complément d’entreprise accordé aux travailleurs licenciés dans le recht op de bedrijfstoeslag toegekend aan de werknemers die ontslagen
cadre de la présente convention collective de travail est maintenu à werden in het kader van deze collectieve arbeidsovereenkomst behou-
charge du dernier employeur, lorsque ces travailleurs reprennent le den ten laste van de vorige werkgever, wanneer deze werknemers het
travail comme salarié auprès d’un employeur autre que celui qui les a werk als loontrekkende hervatten bij een andere werkgever dan die
licenciés et n’appartenant pas à la même unité technique d’exploitation welke hen ontslagen heeft en die niet behoort tot dezelfde technische
que l’employeur qui les a licenciés. bedrijfseenheid als de werkgever die hen ontslagen heeft.
Le droit au complément d’entreprise accordé aux travailleurs licen- Het recht op de bedrijfstoeslag toegekend aan de werknemers die
ciés dans le cadre de la présente convention collective de travail est ontslagen zijn in het kader van deze collectieve arbeidsovereenkomst
également maintenu à charge du dernier employeur, en cas d’exercice wordt eveneens behouden ten laste van de vorige werkgever in geval
d’une activité indépendante à titre principal à condition que cette van uitoefening van een zelfstandige hoofdactiviteit, op voorwaarde
activité ne soit pas exercée pour le compte de l’employeur qui les a dat deze activiteit niet uitgeoefend wordt voor rekening van de
licenciés ou pour le compte d’un employeur appartenant à la même werkgever die hen ontslagen heeft of voor rekening van een werkgever
unité technique d’exploitation que l’employeur qui les a licenciés. die behoort tot dezelfde technische bedrijfseenheid als de werkgever
die hen ontslagen heeft.
Les travailleurs visés dans le présent article conservent le droit au De werknemers bedoeld in dit artikel behouden het recht op de
complément d’entreprise une fois qu’il a été mis fin à leur occupation bedrijfstoeslag zodra een einde werd gemaakt aan hun tewerkstelling
dans les liens d’un contrat de travail ou à l’exercice d’une activité in het kader van een arbeidsovereenkomst of van de uitoefening van
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-c2885f53596d5e439543c582 (context by lk-0bf95f62-8143-420e-9109-e76652bd6e80)

```text
Article 1 . Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage
du 12 juin 2014, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 12 juni 2014, geslo-
paritaire de la construction, relative à diverses conditions de travail. ten in het Paritair Comité voor het bouwbedrijf, betreffende diverse
arbeidsvoorwaarden.
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-98757d8e8c1759f5d686f794 (cited by lk-0bf95f62-8143-420e-9109-e76652bd6e80)

```text
Art. 2. Le ministre qui a l’Emploi dans ses attributions est chargé de Art. 2. De minister bevoegd voor Werk is belast met de uitvoering
l’exécution du présent arrêté. van dit besluit.
Donné à Bruxelles, le 10 avril 2015. Gegeven te Brussel, 10 april 2015.
PHILIPPE FILIP
Par le Roi : Van Koningswege :
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
Note Nota
(1) Référence au Moniteur belge : (1) Verwijzing naar het Belgisch Staatsblad :
Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969. Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Annexe Bijlage
Commission paritaire de la construction Paritair Comité voor het bouwbedrijf
Convention collective de travail du 12 juin 2014 Collectieve arbeidsovereenkomst van 12 juni 2014
Diverses conditions de travail Diverse arbeidsvoorwaarden
(Convention enregistrée le 19 août 2014 (Overeenkomst geregistreerd op 19 augustus 2014
sous le numéro 123026/CO/124) onder het nummer 123026/CO/124)
CHAPITRE Ier. — Champ d’application HOOFDSTUK I. — Toepassingsgebied
er
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-690f3e0d762ca1fef3c8bb73 (context by lk-0bf95f62-8143-420e-9109-e76652bd6e80)

```text
Article 1 . La présente convention collective de travail s’applique Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing
aux employeurs des entreprises ressortissant à la Commission paritaire op de werkgevers van de ondernemingen die ressorteren onder het
de la construction et aux ouvriers qu’ils occupent. Paritair Comité voor het bouwbedrijf en op de arbeiders die zij
tewerkstellen.
On entend par ″ouvriers″ : les ouvriers et les ouvrières occupés en Onder ″arbeiders″ verstaat men : de arbeiders en arbeidsters tewerk-
vertu d’un contrat de travail d’ouvrier, visé à l’article 2 de la loi gesteld krachtens een arbeidsovereenkomst voor werklieden, bedoeld
du 3 juillet 1978 relative aux contrats de travail. in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereen-
komsten.
CHAPITRE II. — Vêtements de protection HOOFDSTUK II. — Beschermingskleding
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-3874b65e820b4486bed8247a (context by lk-0bf95f62-8143-420e-9109-e76652bd6e80)

```text
Art. 7. L’employeur prend à sa charge les frais liés à la carte Art. 7. De werkgever neemt de kosten op zich die verbonden zijn
personnelle pour l’utilisation du tachygraphe. Si l’ouvrier concerné aan de persoonlijke kaart voor het gebruik van de tachograaf. Indien de
quitte volontairement l’entreprise ou est licencié pour motif grave dans betrokken arbeider binnen de 5 jaar de onderneming verlaat of
les 5 ans, il doit alors rembourser une partie de ces frais à l’employeur ontslagen wordt om dringende redenen, dan dient hij een deel van deze
(proportionnellement au temps écoulé). kost (pro rata temporis) terug te betalen.
CHAPITRE VI. — Durée de validité HOOFDSTUK VI. — Geldigheidsduur
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-5b2d817a0ef729f2b1a03ed0 (cited by lk-0bf95f62-8143-420e-9109-e76652bd6e80)

```text
Art. 8. La présente convention collective de travail entre en vigueur Art. 8. Deze collectieve arbeidsovereenkomst treedt in werking op
le 1er juillet 2014 et remplace les chapitres XI, XIV, XVI et XVII de la 1 juli 2014 en vervangt de hoofdstukken XI, XIV, XVI en XVII van de
convention collective de travail du 13 octobre 2011 relative aux collectieve arbeidsovereenkomst van 13 oktober 2011 betreffende de
conditions de travail (numéro d’enregistrement : 106851/CO/124). arbeidsvoorwaarden (registratienummer : 106851/CO/124).
Elle est conclue pour une durée indéterminée, étant entendu qu’elle Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat
peut, en tout temps, être mise en concordance avec les dispositions ze te allen tijde kan worden aangepast aan bepalingen van andere in het
d’autres conventions collectives de travail conclues au sein de la Paritair Comité voor het bouwbedrijf gesloten collectieve arbeids-
Commission paritaire de la construction. overeenkomsten.
Elle peut être dénoncée par une des parties, moyennant un préavis de Zij kan door één der partijen worden opgezegd met in achtneming
six mois. La dénonciation est signifiée par lettre recommandée, adressée van een opzeggingstermijn van zes maanden. De opzegging wordt
au président de la Commission paritaire de la construction. betekend bij aangetekend schrijven, gericht aan de voorzitter van het
Paritair Comité voor het bouwbedrijf.
Vu pour être annexé à l’arrêté royal du 10 avril 2015. Gezien om te worden gevoegd bij het koninklijk besluit van
10 april 2015.
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
*
SERVICE PUBLIC FEDERAL EMPLOI, FEDERALE OVERHEIDSDIENST WERKGELEGENHEID,
TRAVAIL ET CONCERTATION SOCIALE ARBEID EN SOCIAAL OVERLEG
[2015/201228] [2015/201228]
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-d7cb1aed208936c2a13a36d8 (context by lk-0bf95f62-8143-420e-9109-e76652bd6e80)

```text
10 AVRIL 2015. — Arrêté royal rendant obligatoire la convention 10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend
collective de travail du 12 juin 2014, conclue au sein de la wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,
Commission paritaire de la construction, relative aux catégories gesloten in het Paritair Comité voor het bouwbedrijf, betreffende
d’ouvriers (1) de arbeiderscategorieën (1)
PHILIPPE, Roi des Belges, FILIP, Koning der Belgen,
A tous, présents et à venir, Salut. Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Vu la loi du 5 décembre 1968 sur les conventions collectives de travail Gelet op de wet van 5 december 1968 betreffende de collectieve
et les commissions paritaires, notamment l’article 28; arbeidsovereenkomsten en de paritaire comités, inzonderheid op
```

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (cited by lk-0bf95f62-8143-420e-9109-e76652bd6e80, lk-47f4b3e0-0e76-43ca-babb-bc2290a1078e, lk-bdef07ad-8a87-4a47-bb51-ecf6dd554edd, lk-ece96708-d8c6-4371-9e52-e46475574612)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-0bf95f62-8143-420e-9109-e76652bd6e80, lk-47f4b3e0-0e76-43ca-babb-bc2290a1078e, lk-bdef07ad-8a87-4a47-bb51-ecf6dd554edd, lk-ece96708-d8c6-4371-9e52-e46475574612)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (context by lk-0bf95f62-8143-420e-9109-e76652bd6e80, lk-47f4b3e0-0e76-43ca-babb-bc2290a1078e, lk-bdef07ad-8a87-4a47-bb51-ecf6dd554edd, lk-ece96708-d8c6-4371-9e52-e46475574612)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

### fps-employment-posting-sheet-pc124-nl p-abc0e522e4ff09306949a46f (context by lk-0bf95f62-8143-420e-9109-e76652bd6e80)

```text
Art. 2. Voor werken binnen de omheining van in werking zijnde petrochemische bedrijven, wordt een
geïndexeerde loontoeslag uitbetaald. Deze loontoeslag is per 1 oktober 2001 vastgesteld op 0,466
EUR per uur.
```

### fps-employment-posting-sheet-pc124-nl p-39d0db25e4bf88ea0d5e4fd7 (cited by lk-0bf95f62-8143-420e-9109-e76652bd6e80)

```text
Art. 3. Deze toeslag is enkel verschuldigd voor de tijd besteed aan werkzaamheden op de bedoelde
plaatsen
2.2.9.2 Inwerkingtreding.
Art.4. Deze CAO treedt in werking op 1 april 1990 en is afgesloten voor onbepaalde duur.
3 Vergoeding voor Reis-, Maaltijd- en Verblijfkosten
Met ingang van 30 juli 2020 moeten de vergoedingen worden uitbetaald aan de werknemers die
uitsluitend zijn gedetacheerd onder de voorwaarden vermeld in artikel 5, 1 ste paragraaf, 2de lid, van de
wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in België en de
naleving ervan. Met andere woorden: zij moeten slechts uitbetaald worden wanneer de gedetacheerde
werknemers zich moeten verplaatsen naar of van hun gewone werkplaats in de België of wanneer zij
door hun werkgever tijdelijk vanuit die gewone werkplaats naar een andere werkplaats worden
gezonden.
Zij kunnen echter niet van toepassing zijn op de verplaatsingen verricht tussen het land van herkomst
en de werkplaats in België.
3.1 Kost en huisvesting
CAO van 12 juni 2014 (123026) (K.B. 21/04/2015 - B.S. 08/05/2015)
Geïndexeerde huisvestingsvergoeding: 16,95 EUR (10/2026)
Geïndexeerde kostvergoeding: 35,48 EUR (10/2026)
PC 124 24
Laatste aanpassing: 13/10/2026
```

### fps-employment-posting-sheet-pc124-nl p-4b35eaa6cf1e59a5b51d03f4 (context by lk-0bf95f62-8143-420e-9109-e76652bd6e80)

```text
3.1.1 Kost en huisvesting
```

### royal-decree-2014-02-11 p-0b0c73c734c4188d398d4119 (context by lk-179d1210-1833-41c0-93fc-18dbdd395a41)

```text
Art. 10. Onder anticipatieve registratie verstaat men een registratie die op voorhand wordt uitgevoerd met behulp van een andere automatische registratiewijze in de zin van artikel 31ter, § 1, eerste lid, 2°, van voornoemde wet van 4 augustus 1996. De anticipatieve registratie die door een zelfstandige wordt uitgevoerd voor zijn eigen prestaties of door een werkgever voor de prestaties van zijn werknemers kan gebeuren voor een periode van maximum eenendertig kalenderdagen.
De gegevens die in het kader van een anticipatieve registratie worden meegedeeld dienen correct te zijn en het voorwerp te hebben uitgemaakt van een positief ontvangstbewijs. Ze kunnen voor een bepaalde persoon worden geannuleerd tot op het einde van de dag waarop ze betrekking hebben.
```

### royal-decree-2014-02-11 p-85048cb9293701581ed907fe (cited by lk-179d1210-1833-41c0-93fc-18dbdd395a41)

```text
Art. 11. De aanwezigheidsregistraties die worden uitgevoerd via een andere automatische registratiewijze vertonen volgende kenmerken en garanderen de gelijkwaardigheid met de registraties uitgevoerd met een registratieapparaat op de arbeidsplaats :
1° ze worden uitgevoerd via beveiligde applicaties die de voorafgaande identificatie vereisen op basis van de identificatieprocedures van de RSZ of van de FOD Informatie- en Communicatietechnologie;
2° ze behelzen identieke gegevens als die beschreven in de artikelen 7 en 8;
3° ze worden uitgevoerd uiterlijk op de dag zelf van de aanwezigheid en dienen te gebeuren uiterlijk op het tijdstip waarop de betrokkene de arbeidsplaats betreedt. Ze dienen het voorwerp te hebben uitgemaakt van een positief ontvangstbewijs;
4° ze worden onmiddellijk geregistreerd in de gegevensbank bedoeld in artikel 1;
5° ze vullen de in artikel 7, eerste lid, 4°, beschreven tijdstempel aan met de effectieve aanwezigheidsdag(en);
6° ze zijn onderworpen aan dezelfde controles inzake vorm en samenhang;
7° ze worden gelinkt aan de identiteit van een geauthentificeerde verzender.
HOOFDSTUK 3. - Uitvoering van artikel 31quinquies, vierde lid, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk
```

### royal-decree-2014-02-11 p-824bdc24b496b64eb80dec5e (context by lk-179d1210-1833-41c0-93fc-18dbdd395a41)

```text
Art. 12.De verschillende aannemers of onderaannemers die een beroep doen op een onderaannemer die betrokken zijn bij een arbeidsplaats die naar haar omvang onder het toepassingsgebied van de aanwezigheidsregistratie valt, dienen hun onderaannemers contractueel te wijzen op hun verplichting om alle gegevens betreffende hun aanwezigheid daadwerkelijk en correct te registreren alsook op hun verplichting om deze gegevens naar de gegevensbank door te sturen, en dit door hen te wijzen op [1 de bepalingen van de artikelen 28 en 32 van de Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG]1 en door zich er zelf toe te verbinden alle gegevens betreffende hun aanwezigheid daadwerkelijk en correct te registreren en deze door te sturen naar de gegevensbank van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.
----------
(1)<KB 2022-11-22/05, art. 2, 002; Inwerkingtreding : 29-12-2022>
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-e13d5c7e2ad47ec29a7c9659 (context by lk-179d1210-1833-41c0-93fc-18dbdd395a41)

```text
Art. 6. Artikel 10 van hetzelfde besluit wordt opgeheven.
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-d5b36c8d95586fed9cdd8a1f (cited by lk-179d1210-1833-41c0-93fc-18dbdd395a41, lk-36a64107-8337-4258-b03c-b88e9eb77551, lk-38d3de0b-d1fb-4004-ac00-42b3322d7405)

```text
Art. 7. In artikel 11 van hetzelfde besluit wordt de bepaling onder 5° opgeheven.
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-58a882a36626cf89fd8e3060 (cited by lk-179d1210-1833-41c0-93fc-18dbdd395a41, lk-36a64107-8337-4258-b03c-b88e9eb77551, lk-38d3de0b-d1fb-4004-ac00-42b3322d7405)

```text
Art. 8. Treden in werking op 1 januari 2027:
1° Hoofdstuk 1 van Titel 6 van de programmawet van 30 mei 2026;
2° dit besluit.
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-98b23182f24e79625c7b15d8 (context by lk-179d1210-1833-41c0-93fc-18dbdd395a41, lk-36a64107-8337-4258-b03c-b88e9eb77551, lk-38d3de0b-d1fb-4004-ac00-42b3322d7405)

```text
Art. 9. De minister bevoegd voor Werk, de minister bevoegd voor Sociale Zaken en de minister bevoegd voor Sociale Fraudebestrijding zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
```

### rsz-checkinatwork-portal p-09f1c32cefff2cab45e67547 (context by lk-179d1210-1833-41c0-93fc-18dbdd395a41, lk-36a64107-8337-4258-b03c-b88e9eb77551)

```text
Ondersteuning
Eerste keer hier Zich registreren Mandaten TechLib FAQ’s Kalender Administratieve instructies Technische hulp
Contact
Zoeken
Over de Sociale zekerheid
Onderneming
Burger Ambtenaren en andere professionals International Nieuw venster
Nederlands
Français Deutsch
```

### rsz-checkinatwork-portal p-acdc708404197f2bf4df9764 (cited by lk-179d1210-1833-41c0-93fc-18dbdd395a41, lk-36a64107-8337-4258-b03c-b88e9eb77551)

```text
Checkinatwork
Info
23/10/2026 ‘Check in at work’: wijzigingen in de toegangsrechten
Op 13/08/2026 heeft de RSZ de zichtbaarheid van de aanwezigheidsregistraties in ‘Check in at work’ aangepast conform de GDPR-regels die van kracht zijn voor de verschillende betrokkenen die in de Aangifte van werken zijn opgenomen. Elke onderneming die aangemeld is als (onder)aannemer in de Aangifte van werken kan de registraties voor de eigen personeelsleden en die van zijn eigen onderaannemers raadplegen en opvolgen.
Voor de opdrachtgevers was er geen consultatietoegang meer voorzien, maar die wordt in de loop van de maand oktober hersteld.
30/07/2026 Check in and out at work voor werken in onroerende staat vanaf 1 april 2027
De Programmawet van 30 mei 2026, titel 6, hoofdstuk 1, art. 124 tot 131 verplicht de aanwezigheidsregistratie IN en OUT voor werken in onroerende staat (met uitzondering van schoonmaakactiviteiten) en de levering van stortklaar beton. Dit geldt voor plaatsen waar werken worden uitgevoerd waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan 500.000 euro.
Check in and out at work is de onlinedienst ter beschikking gesteld door de RSZ, die deze registraties mogelijk maakt.
Om een volledig functionele toepassing te garanderen en u de tijd te geven om u voldoende voor te bereiden, zal de registratieverplichting pas in werking treden op 1 april 2027.
Vanaf die datum zal het niet meer mogelijk zijn om de aanwezigheidsregistratie voor werken in onroerende staat in Check in at work te registreren.
Meer informatie volgt binnenkort op de portaalpagina van Check in and out at work.
Checkinatwork is de onlinedienst voor de aanwezigheidsregistratie bij werken in onroerende staat (met uitzondering van schoonmaakactiviteiten en bepaalde activiteiten uit de land- , tuin- en bosbouw die expliciet worden uitgesloten van het toepassingsgebied) de levering van stortklaar beton en activiteiten die behoren tot de vleessector. Het gaat om de registratie van:
iedereen die werken in onroerende staat uitvoert (met uitzondering van schoonmaakactiviteiten) op een werkplaats waarvan de totale kost gelijk is aan of hoger is dan een specifiek drempelbedrag, en
iedereen die activiteiten uitvoert in verband met vleesbereidingen of vleesproducten en het slachten of uitsnijden van hoefdieren, gevogelte en konijnen in inrichtingen onderworpen aan de erkenning (erkenningen, toelatingen en voorafgaande registraties) van het Federaal Agentschap voor de Veiligheid van de Voedselketen (FAVV).
Via Checkinatwork registreren werkgevers en aannemers de aanwezigheid van hun eigen werknemers, van hun onderaannemers en van hun zelfstandige onderaannemers. De werknemers of zelfstandige onderaannemers kunnen zich ook zelf in het systeem aanmelden.
De registratie moet dagelijks gebeuren, en wel vóór de persoon die de werken uitvoert aan het werk gaat.
De werkplaatsen die vallen onder de verplichte aanwezigheidsregistratie via Checkinatwork moeten aangegeven zijn in de Aangifte van werken.
Verbeteringen in Checkinatwork
Release note versie 1.13 (06/02/2020) Release note versie 1.12 (20/06/2019) Release note versie 1.11 (09/11/2017) Release note versie 1.10 (25/07/2017) Release note versie 1.8 (30/08/2016) Release note versie 1.7 (17/12/2015) Release note versie 1.6 (01/09/2015) Release note versie 1.5 (15/05/2015) Release note versie 1.4 (16/12/2014) Release note versie 1.3 (28/08/2014)
Go!
```

### rsz-checkinatwork-portal p-28b27154dc40c3df74ea3f01 (context by lk-179d1210-1833-41c0-93fc-18dbdd395a41, lk-36a64107-8337-4258-b03c-b88e9eb77551)

```text
Checkinatwork
```

### rsz-ciao-employer-page p-c43acfdf6305fef06f305ec1 (context by lk-179d1210-1833-41c0-93fc-18dbdd395a41, lk-c864e5b5-b6e1-4b94-b5b6-7f4b280d29ad)

```text
inhoud
Wat houdt de registratie in Check in and out at work precies in?
Aanwezigheidsregistratie voor werken in onroerende staat, met uitzondering van schoonmaakactiviteiten
Aanwezigheidsregistratie voor schoonmaakactiviteiten
```

### rsz-ciao-employer-page p-0641e6d451465f0caf204963 (cited by lk-179d1210-1833-41c0-93fc-18dbdd395a41, lk-c864e5b5-b6e1-4b94-b5b6-7f4b280d29ad)

```text
Wat houdt de registratie in Check in and out at work precies in?
De verantwoordelijkheid voor de registratie ligt zowel bij u als ondernemer die iemand aan het werk zet, als bij de persoon die het werk uitvoert.
Werknemers, zelfstandigen, uitzendkrachten, jobstudenten en stagiairs registreren zelf hun aanwezigheid op de werkplek, onmiddellijk en ter plaatse. De registratie kan niet op voorhand gebeuren.
Er zijn twee soorten registraties: in en out. Het moment waarop de registraties precies moeten gebeuren, zal afhangen van het werk dat wordt uitgevoerd.
```

### rsz-ciao-employer-page p-1bf8629313e90e92cfb2937d (cited by lk-179d1210-1833-41c0-93fc-18dbdd395a41, lk-c864e5b5-b6e1-4b94-b5b6-7f4b280d29ad)

```text
Aanwezigheidsregistratie voor werken in onroerende staat, met uitzondering van schoonmaakactiviteiten
Vanaf 1 april 2027 wordt deze verplichte aanwezigheidsregistratie uitgebreid naar werken in onroerende staat (met uitzondering van schoonmaakactiviteiten) en de levering van stortklaar beton, voor plaatsen waar werken worden uitgevoerd waarvan het totale bedrag, exclusief btw, gelijk is aan of hoger is dan 500.000 euro.
Er zal een ‘in’ moeten geregistreerd worden wanneer de persoon die het werk uitvoert op de werkplaats aankomt. Er zal een ‘out’ moeten geregistreerd worden wanneer de persoon die het werk uitvoert de werkplaats verlaat. Rustpauzes moeten niet geregistreerd worden.
```

### beswic-check-out-at-work-2026-10-09 p-2dba88609328825894a05e79 (context by lk-179d1210-1833-41c0-93fc-18dbdd395a41)

```text
Van Check In at Work naar Check Out at Work
De wettelijke basis van de verplichte aanwezigheidsregistratie werd gelegd door de wet van 8 december 2013, die de bepalingen inzake elektronische aanwezigheidsregistratie invoegde in de welzijnswet van 4 augustus 1996. De praktische modaliteiten werden vervolgens vastgelegd in het Koninklijk besluit van 11 februari 2014 tot uitvoering van de betrokken artikelen van de welzijnswet. Hierdoor werd de elektronische registratie verplicht voor personen die werkzaamheden uitvoeren op bepaalde tijdelijke of mobiele bouwplaatsen.
Van 1 april 2014 tot en met 29 februari 2016 was dit verplicht vanaf een totale werfwaarde van 800.000 euro. Vanaf 1 maart 2016 werd dit verlaagd naar 500.000 euro.
```

### beswic-check-out-at-work-2026-10-09 p-b278fda4a3de262f73aafe01 (cited by lk-179d1210-1833-41c0-93fc-18dbdd395a41)

```text
Programmawet van 30 mei 2026 en uitvoeringsbesluit
Met de Programmawet van 30 mei 2026 heeft de federale wetgever het systeem grondig hervormd. Titel 6, hoofdstuk 1, artikelen 124 tot 131 van deze wet voeren een verplichte IN- én OUT-registratie in voor werken in onroerende staat. Hierdoor wordt niet alleen geregistreerd wanneer iemand een werf betreedt, maar ook wanneer die persoon de werf verlaat. Met deze artikelen worden de welzijnswet en het Sociaal Strafwetboek aangepast.
Daarnaast wijzigt de Programmawet een fundamenteel uitgangspunt van het bestaande systeem: de registratie moet voortaan in real time door de betrokken persoon zelf worden uitgevoerd op de arbeidsplaats. De mogelijkheid voor werkgevers om werknemers vooraf of op afstand te registreren (de zogenaamde anticipatieve registratie) wordt afgeschaft. Het is de verantwoordelijkheid van de (onder)aannemer om ervoor te zorgen dat de elektronische check-out in de praktijk mogelijk is.
De nieuwe wettelijke bepalingen werden verder uitgewerkt in het Koninklijk besluit van 16 september 2026. Dit besluit past het bestaande KB van 11 februari 2014 aan de nieuwe wettelijke context aan en legt de praktische regels vast voor de IN- en OUT-registratie. Het besluit zorgt er onder meer voor dat de terminologie van de regelgeving wordt afgestemd op de wijzigingen uit de Programmawet en operationaliseert de nieuwe verplichting tot registratie bij het verlaten van de bouwplaats.
De maatregel past binnen het bredere federale beleid inzake de bestrijding van sociale fraude en moet tegelijk bijdragen tot een betere kennis van wie zich op elk moment op een bouwplaats bevindt, wat ook vanuit het oogpunt van veiligheid en noodsituaties een belangrijke meerwaarde biedt.
```

### beswic-check-out-at-work-2026-10-09 p-04779ecbd71dc9f6868c6033 (context by lk-179d1210-1833-41c0-93fc-18dbdd395a41)

```text
Meer informatie
Meer uitleg over de applicatie is beschikbaar op de portaalsite van de Federale Overheidsdienst Sociale Zekerheid:
voor de burger:
Checkinatwork (werken in onroerende staat),
Check In and Out at Work (schoonmaak);
voor de werkgever:
checkinatwork,
Check In and Out at Work.
Het advies van de Nationale Arbeidsraad (NAR) hierover kwam aan bod in volgend artikel: Bouwsector: adviezen rond asbest (HRPBW) en de aanwezigheidsregistratie voor werken in onroerende staat (NAR).
Op 2 juni 2026 gaf de Hoge Raad voor Preventie en Bescherming op het Werk (HRPBW) volgend advies: Advies nr. 281 van 2 juni 2026 over het ontwerp van koninklijk besluit tot wijziging van het koninklijk besluit van 11 februari 2014 tot uitvoering van de artikelen 31ter, § 1, tweede lid en § 3, eerste lid, 31quinquies, vierde lid, 31sexies, § 2, derde en vierde lid en 31septies, derde lid van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk en van artikel 13 van de wet van 27 december 2012 tot invoering van de elektronische registratie van aanwezigheden op tijdelijke of mobiele bouwplaatsen (PDF, 223 KB).
```

### rsz-checkinatwork-rest-user-guide-1-4 p-4717a5e587848c87d19fb144 (context by lk-179d1210-1833-41c0-93fc-18dbdd395a41)

```text
Dit onderdeel richt zich tot softwareleveranciers die hun diensten wensen aan te bieden aan ondernemingen die
onder Check in and out at work vallen.
Gebruiksscenario: registraties verzenden
Wanneer een softwareoplossing uitsluitend wordt gebruikt om aanwezigheidsregistraties naar de Sociale
Zekerheid te verzenden, volstaat het certificaat van de softwareleverancier.
Gebruiksscenario: registraties raadplegen
Wanneer een softwareoplossing eveneens de raadpleging van aanwezigheidsregistraties of bijhorende
opmerkingen aanbiedt, moet het certificaat van de klant worden gebruikt.
In dat geval moet de klant:
• een self-signed certificaat genereren;
Versie 1.4 7
• dit certificaat registreren in Channel Management;
• de omgeving waarop de toepassing wordt gehost ter beschikking stellen.
Versie 1.4 8
Asynchroniteit
De berekening van de opmerkingen die gekoppeld zijn aan een aanwezigheidsregistratie gebeurt niet synchroon.
Voor deze berekening zijn controles nodig waarbij verschillende systemen en diensten van de Sociale Zekerheid
betrokken zijn.
Daarom maakt de REST-webservice PresenceRegistration een onderscheid tussen:
• het registreren van aanwezigheden;
```

### rsz-checkinatwork-rest-user-guide-1-4 p-eefa8d21888b7ebcdd0a1e58 (cited by lk-179d1210-1833-41c0-93fc-18dbdd395a41)

```text
• het raadplegen van aanwezigheden en hun opmerkingen.
Standaardverloop
Creatie
• De gebruiker moet het creatie-endpoint gebruiken om de aanwezigheden in te dienen.
(/presenceRegistrations/registerInBulk)
• Vervolgens ontvangt u één van de volgende codes:
o 200: in dit geval bevat het antwoord evenveel objecten als aanwezigheidsregistraties die
door de gebruiker zijn aangemaakt. Voor elke registratie bevat het bijbehorende object twee
elkaar uitsluitende eigenschappen :
▪ createdPresenceRegistration: deze eigenschap beschrijft de gecreëerde
aanwezigheidsregistratie. Er moet worden opgemerkt dat de eigenschap 'remarks'
leeg is. Zoals eerder vermeld, is de verwerking van opmerkingen asynchroon.
Daarom worden opmerkingen nog niet berekend bij het aanmaken van de
aanwezigheidsregistratie in Check in and out at work. Als deze eigenschap leeg is,
geeft dit aan dat er een fout is opgetreden bij het creëren van de aanwezigheid.
Deze fout wordt beschreven in de eigenschap ‘notCreatedPresenceRegistration’.
▪ notCreatedPresenceRegistration: als deze eigenschap niet leeg is, geeft dit aan dat
er een fout is opgetreden bij het creëren van de aanwezigheid. Het probleem wordt
beschreven in de eigenschappen van dit object:
▪ ‘presenceRegistrationSubmitted’: zoals de naam al aangeeft, bevat deze
```

### rsz-checkinatwork-rest-user-guide-1-4 p-7d46518d74d570e5539cca33 (context by lk-179d1210-1833-41c0-93fc-18dbdd395a41)

```text
eigenschap de aanwezigheidsregistratie zoals deze door de gebruiker is
ingediend. Deze aanwezigheid bevat dus één (of meerdere) fout(en),
beschreven in de eigenschap ‘errorList’.
▪ ‘errorList’: bevat een lijst met fouten die de redenen beschrijven waarom de
registratie niet kon worden aangemaakt. Het is dus nodig om de vermelde
fouten te corrigeren en alleen de foutieve aanwezigheden opnieuw in te
dienen.
Versie 1.4 9
o 400, 401, 403 …: De server kan het verzoek niet verwerken. De oorzaak ligt bij de Client. Er
kunnen twee oorzaken zijn:
▪ Non-conformiteit met openAPI. Enkele voorbeelden zijn:
▪ Het NISS-nummer heeft niet het juiste formaat.
▪ Voorbeeld van foutcode wanneer een extra cijfer aan het einde
van een NISS toegevoegd wordt : "[Path '/items/0/ssin']
ECMA 262 regex \"^\\d{11}$\" does not match input string \"904101
963209\"" .
▪ Betekenis : een NISS-nummer moet altijd exact 11 tekens hebben
(nvdr : in dit voorbeeld zijn er 12 tekens).
▪ De referte aangifte (Catena) heeft niet het juiste formaat.
▪ Voorbeeld van foutcode wanneer er 2 streepjes zijn toegevoegd aan
```

### rsz-checkinatwork-rest-user-guide-1-4 p-c8d11dd9ba88f9340595c091 (context by lk-179d1210-1833-41c0-93fc-18dbdd395a41)

```text
▪ “403 forbidden”
▪ Meer info is beschikbaar op : Additional guidelines for calling REST APIs |
REST Documentation
o 500: er heeft zich een onbeheerde fout voorgedaan, de aanwezigheidsregistraties zijn niet
aangemaakt.
Versie 1.4 10
Raadpleging
Er zijn twee methoden om de aanwezigheidsregistraties te raadplegen:
• Op basis van een ID, om de informatie van een specifieke aanwezigheid te krijgen
(/presenceRegistrations/{id}), en
• Op basis van zoekcriteria, om de aanwezigheden op te lijsten die overeenkomen met de genoemde
criteria (/presenceRegistration/search).
Een gebruiker van de webservices zal altijd worden geassocieerd met de werkgever die het certificaat bezit.
Daarom zal de raadpleging van de aanwezigheidsregistraties beperkt zijn tot de registraties voor deze
werkgever, of zijn keten van onderaannemers.
Zoals eerder vermeld, zal het veld remarks leeg zijn bij het aanmaken van de registraties. Het is dus
noodzakelijk om te wachten tot Check in and out at work de opmerkingen heeft verwerkt vooraleer ze te
proberen raadplegen.
Verwerkingstermijnen
Om onnodige belasting van de PresenceRegistration-webservice te voorkomen, is het essentieel om rekening
```

### rsz-checkinatwork-rest-user-guide-1-4 p-eddac79f3e0d35030fcc88b6 (cited by lk-179d1210-1833-41c0-93fc-18dbdd395a41)

```text
te houden met de volgende informatie :
• Na registratie krijgt elke aanwezigheidsregistratie onmiddellijk een geldigheidsstatus toegekend.
Deze status kan één van de volgende waarden aannemen:
• PENDING: de aanwezigheidsregistratie werd aangemaakt, maar nog niet verwerkt. De lijst
met opmerkingen is momenteel leeg, maar kan nog wijzigen na verdere controles.
• VALIDATED: de aanwezigheidsregistratie werd verwerkt zonder dat opmerkingen werden
gegenereerd. De lijst met opmerkingen blijft leeg en er zullen geen bijkomende
opmerkingen meer worden berekend.
• FAILED: betekent dat de registratie werd verwerkt maar dat één of meerdere opmerkingen
werden vastgesteld tijdens de controles. Een status FAILED betekent niet dat de
aanwezigheidsregistratie werd geweigerd. De registratie blijft geldig en kan geraadpleegd
worden.
Wat betekent de geldigheid ("validity") "failed" precies?
De status "failed" geeft aan dat de aanwezigheidsregistratie met succes werd opgeslagen door de RSZ.
Tijdens de daaropvolgende controles werden echter één of meerdere opmerkingen gegenereerd. Deze
opmerkingen zijn beschikbaar in de eigenschap "remarks". De aanwezigheidsregistratie blijft opgeslagen
en raadpleegbaar, ook wanneer de status "failed" is.
• Het kan een probleem zijn met de Dimona-aangifte. In dit geval moet het probleem worden
opgelost in de 'Dimona'-applicatie. Wanneer dit probleem is opgelost in Dimona, zal dit worden
weergegeven in Check in and out at work (zie het volgende punt "Batch").
```

### rsz-checkinatwork-rest-user-guide-1-4 p-dbd65c389457370263d6b869 (context by lk-179d1210-1833-41c0-93fc-18dbdd395a41, lk-36a64107-8337-4258-b03c-b88e9eb77551)

```text
Versie 1.4 11
• Het kan een probleem zijn met de aangifte in Catena. Dit moet in Catena opgelost worden.
Bijvoorbeeld, de opmerking "12. De onderneming heeft geen contract in Catena". Als u een
aangevende ondernemer bent, betekent dit dat een werker van een onderneming die niet is
aangegeven in Catena, voor uw aangifte heeft gewerkt. In dit geval moet de aangifte in Catena zo
snel mogelijk aangepast worden.
• Het kan ook een probleem zijn met het gebruik van Check in and out at work door uw werkers.
Bijvoorbeeld, de opmerking "21. Ontbrekende registratie OUT" betekent dat twee opeenvolgende
‘IN’-registraties voor deze werker werden ontvangen.
De opmerkingen
Dit zijn de verschillende mogelijke opmerkingen. Raadpleeg titel 3 van het document met procedures bij
technisch defect, nalatigheid of vergissing om te weten te komen welke actie u moet ondernemen.
Code van de opmerking Benaming
CAW_1 Er bestaat geen relatie tussen de werknemer en de
onderneming
CAW_2 De relatie tussen de werker en de onderneming is niet
meer actief
CAW_3 De onderneming is geen werkgever of zelfstandige
CAW_4 De onderneming bestaat niet
CAW_5 De geregistreerde persoon is geen houder van een
```

### rsz-checkinatwork-rest-user-guide-1-4 p-a963f7f824dae890095d9816 (context by lk-179d1210-1833-41c0-93fc-18dbdd395a41)

```text
Dagelijks wordt een batchverwerking uitgevoerd waarbij de opmerkingen van registraties met status FAILED
opnieuw worden geëvalueerd volgens onderstaande termijnen.
Tijd na het aanmaken van
Frequentie van oproepen om opmerkingen op te halen
de aanwezigheid
Eén enkele oproep om de 5 seconden zolang de status van de opmerking
PENDING is. Als de geldigheid (validity) staat op:
van 0 tot 1 minuut • FAILED: de opmerkingen zullen niet meer veranderen tot de
volgende dag, omdat ze zijn verwerkt
• VALIDATED: de opmerkingen zullen niet meer veranderen omdat de
aanwezigheid als geldig beschouwd wordt
Eén enkele oproep. De opmerkingen zullen niet meer worden verwerkt tot
Op dag D + 1 de volgende batch (op dag D + 7), en alleen als de geldigheid van de
aanwezigheid FAILED is.
Eén enkele oproep. De opmerkingen worden pas weer verwerkt bij de
Op dag D + 7 volgende batch (op dag D + 30), en alleen als de geldigheid van de
aanwezigheid FAILED is.
Eén enkele oproep. De opmerkingen worden niet opnieuw verwerkt tot de
Op dag D + 30 volgende batch (op dag D + 90), en alleen als de geldigheid van de
aanwezigheid FAILED is.
```

### rsz-checkinatwork-rest-user-guide-1-4 p-1926ae2ebd268f41dcf50512 (cited by lk-179d1210-1833-41c0-93fc-18dbdd395a41, lk-36a64107-8337-4258-b03c-b88e9eb77551)

```text
Eén enkele oproep. De opmerkingen worden niet meer verwerkt, en alleen
Op dag D + 90
als de geldigheid van de aanwezigheid FAILED is.
Versie 1.4 14
Technische documentatie
RegisterInBulk
Beschrijving
De methode registerInBulk maakt het mogelijk om een of meerdere aanwezigheden te creëren (tot 200 per
aanvraag) met de volgende voorwaarde: de registraties moeten in real time plaatsvinden; registraties met
een vertraging van meer dan 10 minuten worden niet aanvaard. Deze aanwezigheden worden vervolgens
asynchroon verwerkt door Check in and out at work.
Aanvraag
HTTP POST /presenceRegistrations/registerInBulk
Body
De body van het verzoek moet een lijst van ‘presence’-objecten bevatten, vergelijkbaar met deze :
{
"items": [
{...},
{...}
]
```

### rsz-checkinatwork-rest-user-guide-1-4 p-8f50e2c9980143797eee9e2d (cited by lk-179d1210-1833-41c0-93fc-18dbdd395a41, lk-36a64107-8337-4258-b03c-b88e9eb77551)

```text
}
Elk object moet overeenkomen met de onderstaande beschrijving:
Naam van de eigenschap Type waarde Verplicht Beschrijving
De datum waarop de IN of OUT heeft
plaatsgevonden, in ISO 8601-
standaardformaat:
string <date- YYYY-MM-DDTHH:MM:SSZ
registrationDate Ja
time>
• YYYY-MM-DD voor de datum
• HH:MM:SS voor het uur
• Z om de zone of tijdzone weer te geven
waarin de datum wordt gegeven
string Het Rijksregisternummer (INSZ) van de werker die
ssin Ja
<^\d{11}$> de IN of OUT heeft gedaan
Versie 1.4 15
Het type aanwezigheid :
• IN: begin van een prestatie of einde van
string ["IN",
```

### rsz-checkinatwork-rest-user-guide-1-4 p-8570e9f1a7a71062027cf3ef (cited by lk-179d1210-1833-41c0-93fc-18dbdd395a41, lk-36a64107-8337-4258-b03c-b88e9eb77551)

```text
wettelijke functie voor deze onderneming
CAW_6 Er bestaat geen Limosa voor deze identificatie
CAW_7 Limosa bestaat maar is niet actief
CAW_8 Geen Limosa voor dit INSZ-BIS
CAW_9 Geen actieve Limosa voor dit INSZ-BIS
CAW_10 De aangifte in Catena bestaat niet voor deze
identificatie
CAW_11 De aangifte in Catena bestaat maar is niet actief
CAW_12 De onderneming heeft geen contract in Catena
CAW_14 Een gelijkaardige registratie bestaat al
CAW_15 INSZ is onbekend
Versie 1.4 12
Code van de opmerking Benaming
CAW_16 De werkgever is inactief in het repertorium
CAW_17 Contract is inactief in Catena
CIAO_21 Twee of meer IN's na elkaar
CIAO_22 Twee of meer OUT's na elkaar
CIAO_24 OUT zonder dat er in de 24 uur voordien een IN was
CIAO_25 Geen GPS-coördinaten
CIAO_32 Termijn voor ontvangst van de registratie
```

### rsz-checkinatwork-rest-user-guide-1-4 p-10ac2734eda6b523211c7270 (context by lk-179d1210-1833-41c0-93fc-18dbdd395a41, lk-36a64107-8337-4258-b03c-b88e9eb77551)

```text
overschreden
CIAO_33 Geen Limosa voor INSZ-BIS
CIAO_35 Dienst geocoding niet beschikbaar
CIAO_36 GPS-coördinaten niet correct
CIAO_37 Adres niet verifieerbaar wegens ontbrekende
informatie
CIAO_38 Adres kan niet bepaald worden op basis van het
ingegeven adres
Batchverwerking
Een batchverwerkingssysteem wordt dagelijks uitgevoerd en herberekent de opmerkingen voor
aanwezigheidsregistraties met de validiteit FAILED. Elke dag zal de batch alle opmerkingen opnieuw
berekenen op de volgende datums:
Als D de datum is waarop de batch wordt uitgevoerd:
• D - 1 (opmerkingen van de vorige dag)
• D - 7 (opmerkingen aangemaakt 1 week geleden)
• D - 30 (opmerkingen aangemaakt 1 maand geleden)
• D - 90 (opmerkingen aangemaakt 3 maanden geleden)
Versie 1.4 13
Om onnodige belasting van de dienst te vermijden wordt aanbevolen de registraties enkel te raadplegen op
momenten waarop een herberekening van de opmerkingen kan plaatsvinden.
```

### rsz-checkinatwork-procedures-v5 p-9261597446c6e84e22dc01ae (cited by lk-179d1210-1833-41c0-93fc-18dbdd395a41)

```text
Check In and Out at Work: Procedures bij technisch defect, nalatigheid
en vergissing
Onderstaande procedures geven weer wat ondernemingen moeten doen bij de volgende situaties:
1. De werknemer is in de onmogelijkheid om aanwezigheidsregistraties uit te voeren wegens
een technisch defect.
2. De werknemer is vergeten om de aanwezigheidsregistratie uit te voeren.
3. De werknemer heeft zich vergist bij het uitvoeren van de registratie en/of de werkgever ziet
opmerkingen in de onlinedienst.
1. De werknemer is niet in de mogelijkheid om aanwezigheidsregistraties uit te
voeren wegens een technisch defect
Oorzaak van het technische probleem Oplossing
Softwareleverancier (Track & Trace, Contacteer eerst de leverancier of de
badgelezer, ERP-planningstool …) of het IT- onderneming/werkgever om samen met hen
systeem van de onderneming/werkgever een oplossing te zoeken.
Externe derde partij (leverancier van U hoeft niets te doen en de medewerker hoeft
internetverbinding, telefoonoperator, geen aanwezigheidsregistratie meer uit te
energieleverancier ...) voeren voor de duur van de niet-
beschikbaarheid. Die moet wel verifieerbaar
zijn.
De dienst Check In and Out at Work is niet U hoeft niets te doen en de medewerker hoeft
```

### rsz-checkinatwork-procedures-v5 p-b76043a35b1691c05c290d6d (cited by lk-179d1210-1833-41c0-93fc-18dbdd395a41)

```text
beschikbaar. geen aanwezigheidsregistratie meer uit te
voeren voor de duur van de niet-
beschikbaarheid. Die moet wel verifieerbaar
zijn.
De medewerker is de smartphone vergeten of In dat geval kan er geen
de batterij is leeg. aanwezigheidsregistratie gebeuren. De
betrokken persoon riskeert een sanctie bij een
mogelijke controle.
1
CIaO – Procedure v5.0
Gedetailleerde procedure
1. Als medewerkers zich registreren via een systeem dat afkomstig is van een
softwareleverancier (Track & Trace, badgelezer, ERP-planningstool ...), neem dan eerst
contact op met uw leverancier. Ga na of het probleem niet veroorzaakt wordt door de
software en of de leverancier het kan oplossen. Als het probleem veroorzaakt wordt door de
software en uw leverancier kan het niet verhelpen, gaat u over naar stap 2.
2. Probeer om uw medewerkers de registratie via een ander kanaal in orde te laten brengen
(onlinedienst via desktop of mobiel). Bent u een onderaannemer? Bespreek dan op
voorhand, wanneer u met uw medecontractant afspraken maakt over het registratiemiddel,
dat het kanaal kan wijzigen wanneer het afgesproken middel niet bruikbaar blijkt te zijn.
```

### rsz-checkinatwork-procedures-v5 p-247a43fafc1c1c262ba9acf9 (cited by lk-179d1210-1833-41c0-93fc-18dbdd395a41)

```text
3. Lukt de registratie via geen enkel kanaal? Als het probleem niet veroorzaakt wordt door u of
door middelen die u ter beschikking stelt, maar te wijten is aan de infrastructuur
(bijvoorbeeld: elektriciteitspanne, internet buiten dienst ...), dan zijn de medewerkers
vrijgesteld van de verplichting om op dat moment aanwezigheden te registreren. De reden
die u inroept om geen aanwezigheden te laten registreren kan eventueel geverifieerd
worden door de bevoegde diensten. Eens het technisch defect verholpen is, moeten de
medewerkers zich bij het eerstvolgende registratiemoment (begin of einde van het werk)
registreren.
2. De werknemer is vergeten de aanwezigheidsregistratie uit te voeren
In dat geval is er geen aanwezigheidsregistratie gebeurd. Deze situatie kan niet rechtgezet
worden.
3. De werknemer heeft zich vergist bij het uitvoeren van de registratie en/of u ziet
opmerkingen in de onlinedienst
Onderstaande tabel geeft alle opmerkingen weer die de onlinedienst Check In and Out at
Work kan genereren. U kunt die in de onlinedienst consulteren.
Raadpleeg de tabel om te weten welke actie u bij welke opmerking moet ondernemen. Slechts
in enkele gevallen kan u aan de RSZ een aanpassing van registraties aanvragen, door het
invullen van het webformulier waar in de tabel naar wordt verwezen.
2
CIaO – Procedure v5.0
```

### rsz-checkinatwork-procedures-v5 p-7844157eba2b4cd8fa7607ba (context by lk-179d1210-1833-41c0-93fc-18dbdd395a41)

```text
Tabel met opmerkingen, oorzaken en acties
Opmerking in de onlinedienst Oorzaak van de opmerking Te ondernemen actie
Controleer of het om een
werknemer van uw
De Dimona-aangifte werd niet onderneming gaat. Is dat het
correct ingevuld. Er werd geen geval, doe dan de Dimona-
1. Er bestaat geen relatie tussen
aangifte ingediend, of de aangifte of pas ze aan. Is dat
de werknemer en de
werknemer registreerde zich niet het geval, dan registreerde
onderneming
voor de verkeerde de werknemer zich voor de
onderneming. verkeerde onderneming. Meld
deze situatie binnen de 30
dagen via het webformulier.
Controleer of het om een
werknemer van uw
De Dimona-aangifte werd niet onderneming gaat. Is dat het
correct ingevuld. Er werd geen geval, doe dan de Dimona-
2. De relatie tussen de
```

### rsz-first-recruitment-reduction p-c296d8562e725d52906fce08 (cited by lk-1d1ce5e9-7f4d-4128-810d-30c019a9da7e, lk-c7e77053-8c61-4952-bbf3-1abb50ff3f39)

```text
Indien hij deel uitmaakt van een historische TBE, mag hij geen werknemer vervangen die in de loop van de 12 maanden (dag op dag) voorafgaand aan de indienstneming in dezelfde technische bedrijfseenheid werkzaam geweest is.
De indienstname van de 1ste werknemer opent het recht van de werkgever op deze doelgroepvermindering voor één werknemer voor onbepaalde tijd. Als echter, gedurende 12 openeenvolgende maanden er geen werknemers in dienst zijn die in aanmerking komen, vervalt het recht en moet terug aan de beginvoorwaarden voldaan zijn. In sommige gevallen is het dus mogelijk dat het recht niet opnieuw kan worden geopend.
Aanwerving van een nde werknemer (met n = 2, 3, 4 of 5)
Op het moment van indienstneming mag de werkgever sedert ten minste 12 opeenvolgende maanden die de indienstneming voorafgaan (van dag op dag), nooit meer dan (n - 1) werknemers onderworpen aan de wet van 27 juni 1969 tegelijkertijd in dienst hebben gehad. De nde werknemer mag tevens geen werknemer vervangen die in de loop van de 12 maanden (dag op dag) voorafgaand aan de indienstneming in dezelfde technische bedrijfseenheid werkzaam geweest is.
De indienstname van de nde werknemer opent voor een periode van 20 kwartalen met ingang van het kwartaal van indienstneming, het recht van de werkgever op de doelgroepvermindering voor een nde werknemer, in zoverre tijdens het betreffende kwartaal minstens n werknemers tegelijkertijd bij de werkgever tewerkgesteld zijn of zijn geweest. Een volgende periode van 20 kwartalen kan enkel beginnen na een periode van 12 opeenvolgende maanden gedurende welke niet meer dan (n - 1) werknemers tegelijkertijd in dienst zijn geweest.
Ook als gedurende langer dan 12 maanden het recht voor een vermindering voor een nde werknemer niet kan worden ingevuld (geen n werknemers gelijktijdig in dienst), kan dat recht in tegenstelling tot het recht op de vermindering voor een 1ste, terug worden opgenomen na afloop van deze 12 maanden zolang de periode van 20 kwartalen niet verstreken zijn en er nog een saldo rechtopenende kwartalen beschikbaar is. Het is na 12 maanden echter ook mogelijk om indien aan de voorwaarden voldaan wordt, opnieuw een periode van 20 kwartalen op te starten met een nieuw saldo.
Voorwaarde vervanging:
Om het recht op de vermindering te openen mag de nieuwe werknemer geen werknemer vervangen binnen een TBE. Het moet dus gaan om een meertewerkstelling.
Dit geldt zowel voor de doelgroepvermindering eerste aanwerving van een 1ste werknemer als voor de daarop volgende verminderingen (2de, 3de, 4de of 5de werknemer).
Om na te gaan of er geen 'vervanging' is binnen een TBE, gaat men als volgt te werk:
eerst bepaalt men het maximum aantal werknemers (koppen) dat gelijktijdig binnen de TBE tewerkgesteld was in de loop van de 12 maanden (dag op dag) die de indienstname voorafgaan (A);
er wordt een tolerantie ingevoerd van maximaal 5 kalenderdagen waarop een tijdelijke verhoging van het aantal werknemers in de referteperiode van 12 maanden niet in rekening wordt gebracht; er zijn geen extra voorwaarden gekoppeld aan deze 'tolerantiedagen'; in de telberekening worden de 5 dagen met het hoogste aantal werknemers niet langer meegeteld om de maximumtewerkstelling te bepalen in de referteperiode van 12 maanden
vervolgens neemt men het totaal aantal werknemers dat op de eerste dag door de nieuwe werkgever in dienst genomen wordt, verhoogd met het aantal werknemers dat eventueel nog tewerkgesteld is door andere werkgevers in de TBE (B).
Indien (B) ten minste één meer bedraagt dan (A), wordt het recht op de doelgroepvermindering eerste aanwerving van een 1ste (2de, 3de, 4de of 5de) werknemer geopend.
Voorbeeld
Werkgever A neemt in februari 2022 zijn 1ste en 2de werknemer in dienst die het recht openen op de doelgroepvermindering eerste aanwervingen voor een 1ste en 2de werknemer. Op 15 januari 2023 start werkgever B die met werkgever A een historische TBE vormt, met één van de twee werknemers van werkgever A. Werkgever A heeft dus nog maar één werknemer in dienst waarvoor hij verder de doelgroepvermindering eerste aanwervingen voor een 1ste werknemer blijft genieten (saldo van de nog niet opgenomen kwartalen, maar dan met het forfait G18).
Werkgever B daarentegen kan niet genieten van de doelgroepvermindering eerste aanwervingen voor een 1ste werknemer, omdat zijn werknemer een werknemer van werkgever A vervangt die daar werkzaam was gedurende de 12 maanden voorafgaand aan zijn indiensttreding (namelijk zichzelf). Werkgever B kan evenmin de doelgroepvermindering eerste aanwervingen voor een 2de werknemer verkrijgen, want hij heeft slechts één werknemer tegelijkertijd in dienst in de loop van het 1ste kwartaal 2023.
Betrokken werknemers
Voorwaarden toekenning:
Het betreft alle werknemers die onderworpen zijn aan de wet van 27 juni 1969 behalve de reeds opgesomde werknemers. De werknemer moet dus vóór zijn aanwerving aan geen enkele specifieke voorwaarde voldoen. Om voor de doelgroepvermindering in aanmerking te komen moet de werknemer uiteraard wel voldoen aan de algemene voorwaarden om van een doelgroepvermindering gebruik te kunnen maken, in het bijzonder wat betreft de prestaties, die, als de werknemer niet verbonden is door een minstens halftijdse arbeidsovereenkomst, 27,5% moeten bedragen van voltijdse prestaties tijdens het ganse kwartaal (µ(glob) ten minste gelijk aan 0,275).
```

### rsz-first-recruitment-reduction p-f3f853a046224e55715f4d22 (cited by lk-1d1ce5e9-7f4d-4128-810d-30c019a9da7e, lk-c7e77053-8c61-4952-bbf3-1abb50ff3f39)

```text
De vermindering is niet gebonden aan een bepaalde werknemer. De werkgever kan dus elk kwartaal opnieuw kiezen voor welke werknemer hij de vermindering toepast. Het is dus best mogelijk dat de werknemer die oorspronkelijk het recht opende, niet meer in dienst is.
Wanneer een werknemer uit dienst treedt en vervangen wordt door een andere werknemer, kan vanaf 1 januari 2022 de nieuwe werknemer de vermindering die toegepast kon worden op de uit dienst getreden werknemer, verderzetten. In algemene zin kan een vermindering voor een bepaalde rang in de loop van een kwartaal bij meerdere werknemers worden toegepast, zolang de tewerkstellingslijn waarop de vermindering wordt toegepast, niet overlapt met een andere tewerkstellingslijn waarop ze reeds wordt toegepast. Dit geldt ook voor een werknemer die deeltijds gaat werken en dus een andere tewerkstellingslijn moet opstarten omdat de Q/S wijzigt.
Tellingen
Geen deel uitmakend van een TBE:
voor juridische entiteiten die geen deel uitmaken van een TBE, verandert er niets. Er wordt gekeken naar de voorwaarde waaraan de werknemer moet voldoen en naar de rang die kan ingenomen worden bij de werkgever.
Deel uitmakend van een TBE:
voor juridische entiteiten die wel deel uitmaken van een TBE, wijzigt de bepaling voor de ranginname
zoals gezegd, wordt bij simultane TBE's de rang bepaald binnen de TBE, dus niet binnen de juridische entiteit
wanneer er een meertewerkstelling is, kan de indiensttreding van een werknemer binnen een TBE het recht op de eerste aanwervingen openen, maar steeds met een rang rekening houdend met eventueel overgenomen werknemers
er wordt een tolerantie ingevoerd van maximaal 5 kalenderdagen waarop een tijdelijke verhoging van het aantal werknemers in de referteperiode van 12 maanden niet in rekening wordt gebracht
er zijn geen extra voorwaarden gekoppeld aan deze 'tolerantiedagen'; in de telberekening worden de 5 dagen met het hoogste aantal werknemers niet langer meegeteld om de maximumtewerkstelling te bepalen in de referteperiode van 12 maanden
wanneer bijvoorbeeld tijdens de referteperiode een evenement heeft plaatsgehad en er uitzonderlijk voor een zeer beperkte periode personeel werd aangetrokken, zal er met deze dagen geen rekening worden gehouden bij het nagaan of er een meertewerkstelling was
om te verzekeren dat de bijkomende tewerkstelling(en) op het moment van indienstname effectief een meer duurzame extra tewerkstelling is (zijn), wordt de voorwaarde toegevoegd dat deze meertewerkstelling 1 maand aangehouden moet worden ná datum van indienstname; het gaat om het aantal werknemers binnen de gehele TBE
De ranginname bij een simultane TBE wordt gekoppeld aan de juridische entiteit waar de rang initieel wordt ingenomen en kan nadien niet meer bij een andere juridische entiteit van de TBE worden ingevuld. Er is dus geen keuze binnen de simultane TBE bij welke werknemer de vermindering in rekening wordt gebracht, enkel binnen de juridische entiteit.
Bij de ranginname wordt steeds rekening gehouden met de werknemers die reeds voorheen in de TBE tewerkgesteld waren.
Dat wil zeggen dat als het aantal werknemers bij een (nieuwe) juridische entiteit dat geen deel uitmaakt van de meertewerkstelling binnen de TBE, groter is dan 5, de werknemer geen rang kan innemen die het recht opent op de vermindering ondanks een meertewerkstelling.
Voorbeeld
Een nieuwe werkgever B die deel uitmaakt van een historische TBE neemt 2 werknemers in dienst en bij werkgever A met initieel 14 werknemers vertrekt 1 werknemer. Het gaat dus om een meertewerkstelling van 1 werknemer, die rang 2 zal innemen (en niet zoals vóór 1 januari 2022 rang 1). De vermindering eerste aanwervingen voor een 2de werknemer kan dus bij werkgever B worden toegepast.
Een nieuwe werkgever B die deel uitmaakt van een historische TBE neemt 11 werknemers in dienst en bij werkgever A met initieel 10 werknemers vertrekken 9 werknemers. Het gaat dus om een meertewerkstelling van 2 werknemers, die echter geen rang openen die recht geeft op de vermindering (rang 1 tot en met 6 wordt reeds ingenomen door werknemers die geen deel uitmaken van de meertewerkstelling. De vermindering eerste aanwervingen kan dus bij werkgever B niet worden toegepast.
Regels voor de toepassing van de vermindering
```

### rsz-first-recruitment-reduction p-42094ae3fe9bbe765188d735 (cited by lk-1d1ce5e9-7f4d-4128-810d-30c019a9da7e)

```text
Het recht op de vermindering wordt nagegaan op het moment dat een werknemer in dienst treedt. Dat wil zeggen dat:
een werknemer die in dienst treedt na 31 december 2021, voor de telling en de ranginname de nieuwe regels met betrekking tot simultane en historische TBE's volgt
wanneer werknemers opeenvolgend in de loop van het kwartaal in dienst treden, zij de vermindering voor een 1ste of een nde werknemer binnen eenzelfde kwartaal kunnen verderzetten zolang hun tewerkstellingsperiodes niet overlappen
zo kan in de loop van een kwartaal de doelgroepvermindering voor een 1ste werknemer toegepast worden op elkaar opvolgende werknemers
de werkgever kan zelf kiezen op wie hij de vermindering toepast, zelfs op tewerkstellingslijnen binnen het kwartaal die de opening van het recht voorafgaan maar met de beperking dat er geen overlap is voor de toepassing van een bepaalde rang tussen de periodes gedekt door de tewerkstellingslijnen
de vermindering voor een nde werknemer gekoppeld blijft aan de juridische entiteit bij wie de rechtopenende werknemer in dienst is getreden.
in tegenstelling tot de vermindering 1ste werknemer, de vermindering wel verder uitgeput kan worden binnen de periode van 20 kwartalen te rekenen vanaf het kwartaal van indienstname van de nde werknemer, ook wanneer meer dan 12 maanden geen n werknemers tegelijkertijd in dienst waren
met flexi-werknemers (ongeacht de notie FL in de DmfA) en gelegenheidswerknemers in de horeca geen rekening meer wordt gehouden (zij komen dus niet meer in aanmerking om een vermindering te openen, maar tellen ook niet mee om de rang te bepalen of om te beoordelen of er sprake is van meertewerkstelling).
Een exacte datum 'opening recht' is noodzakelijk om de verminderingen correct te kunnen uitvoeren.
Voorbeelden
Ranginname simultane TBE bijkomende juridische entiteit
WG
2022-1
2022-2
2022-3
2022-4
2023-1
A
2
2
```

### rsz-first-recruitment-reduction p-5a850e48d5dcf47b7a707de7 (cited by lk-1d1ce5e9-7f4d-4128-810d-30c019a9da7e, lk-c7e77053-8c61-4952-bbf3-1abb50ff3f39)

```text
klandizie
administratieve organisatie en/of personeelsbeheer.
Om een onderscheid te maken én een aparte telling voor de ‘rang’ in te voeren werden 2 definities ingevoerd:
simultane technische bedrijfseenheid
deze functioneert grotendeels als één geheel (nauw samenwerkende entiteiten), maar bestaat formeel uit verschillende juridische entiteiten
het bepalen van de rang gebeurt op het niveau van de technische bedrijfseenheid
het niveau om de vermindering toe te passen blijft nog steeds de juridische entiteit
eenmaal de rang bepaald, blijft deze vastgeklikt aan de juridische entiteit en kan de vermindering toegepast worden met respect voor de algemene voorwaarden die eraan gekoppeld zijn wat betreft het aantal in dienst zijnde werknemers bij die entiteit
omdat de technische bedrijfseenheid quasi als één werkgever gezien wordt wat betreft de telling, zal wanneer binnen de technische bedrijfseenheid 5 werknemers tegelijkertijd werkzaam zijn , er geen mogelijkheid meer zijn om nog een bijkomend recht te openen (gaat maar tot rang 5 voor nieuwe tewerkstellingen vanaf 1 juli 2026 )
elke vermindering (1ste, 2de, 3de , ...) kan maar één maal toegepast worden binnen een TBE
om de vermindering voor bijvoorbeeld een 3de te kunnen toepassen bij één van de juridische entiteiten binnen de TBE, moeten er in die juridische entiteit in de loop van het kwartaal minstens 3 werknemers tegelijkertijd tewerkgesteld zijn
historische technische bedrijfseenheid
het gaat om juridische entiteiten die elkaar chronologisch opvolgen en/of die het gevolg zijn van afsplitsingen maar waarbij op het moment van indienstname van een nieuwe werknemer, de beide juridische entiteiten niets meer met elkaar te maken hebben
het principe van de meertewerkstelling ten opzichte van de situatie juist voor de indienstname van de nieuwe werknemer blijft behouden (totaal aantal werknemers / koppen in de TBE op de dag van indienstname ten opzichte van het maximum aantal werknemers / koppen dat gelijktijdig in de TBE tewerkgesteld was in de loop van de 12 maanden die de indienstname voorafgaan)
het bepalen van de rang gebeurt nog steeds op het niveau van de juridische entiteit
elke vermindering (1ste, 2de, 3de , ...) kan maar één maal toegepast worden binnen dezelfde juridische entiteit (maar eventueel meermaals binnen de technische bedrijfseenheid).
Aanwerving van een 1ste werknemer
Op het moment van indienstneming mag de werkgever nooit onderworpen zijn geweest aan de wet van 27 juni 1969 betreffende de maatschappelijke zekerheid der arbeiders of, sedert ten minste 12 opeenvolgende maanden die de indienstneming voorafgaan (van dag op dag), hieraan niet meer onderworpen geweest zijn (nieuwe werkgever).
Is deze voorwaarde vervuld, dan moet men nagaan of de werkgever samen met andere werkgevers geen zelfde technische bedrijfseenheid uitmaakt.
Indien hij deel uitmaakt van een simultane TBE waar al een werknemer in dienst is, is de vermindering voor een 1ste werknemer immers niet mogelijk.
```

### rsz-first-recruitment-reduction p-7db3218b2ecef5924e28cb03 (context by lk-1d1ce5e9-7f4d-4128-810d-30c019a9da7e)

```text
2
3
2
B
1
4
2
4
opening
recht
4de
2de kwartaal 2022
B: er wordt geen recht geopend omdat de mogelijke rang 1 en 2 al ingenomen zijn in de TBE en rang 3 nog niet; er wordt niet voldaan aan de voorwaarde dat er minstens 3 werknemers tegelijkertijd bij de juridische entiteit werkzaam moeten zijn om het recht op de eerste aanwerving voor een 3de werknemer te kunnen openen.
3de kwartaal 2022
B: neemt 3 extra werknemers op hetzelfde moment in dienst
B: rang 4 mogelijk
B: omdat de werkgever op dat moment ook 4 werknemers tegelijkertijd in dienst heeft, wordt het recht op de eerste aanwerving voor een 4de werknemer geopend
B: geen recht op vermindering voor 2de en 3de werknemer want reeds 3 werknemers in dienst in de simultane TBE.
4de kwartaal 2022
A: 3de rang is reeds ingenomen in TBE, er kan geen nieuw recht meer worden geopend.
```

### rsz-first-recruitment-reduction p-48c21a68a699fcd695096989 (cited by lk-1d1ce5e9-7f4d-4128-810d-30c019a9da7e, lk-c7e77053-8c61-4952-bbf3-1abb50ff3f39)

```text
Eerste aanwervingen
Deze doelgroepvermindering wordt toegekend aan nieuwe werkgevers gedurende een aantal kwartalen voor maximaal 6 werknemers (3 werknemers vanaf 1 januari 2024 en opnieuw 5 werknemers vanaf 1 juli 2026 ).
Vanaf 1 januari 2024 voorziet de wet diverse bepalingen inzake sociale zekerheid van 16 oktober 2023 de schrapping van de vermindering voor een 4de, 5de en 6de werknemer met een overgangsmaatregel. Daarnaast werd de vermindering voor een 1ste werknemer beperkt tot een maximaal forfait G20 van 3.100,00 EUR.
Vanaf 1 juli 2026 voorziet de programmawet van 30 mei 2026 opnieuw in de vermindering voor een 4de en een 5de werknemer. De verminderingen voor de 2de, 3de, 4de en 5de werknemer kunnen gedurende 12 kwartalen toegepast worden binnen een periode van 20 kwartalen.
De overgangsmaatregelen die golden voor rechten met begindatum vóór 1 januari 2024 blijven doorlopen.
Voor rechten met begindatum vanaf 1 januari 2024 en vóór 1 juli 2026 gelden eveneens overgangsmaatregelen.
De vermindering voor een 1ste werknemer wordt (ook voor reeds lopende verminderingen) beperkt tot een maximaal forfait G21 van 2.000,00 EUR.
Afhankelijk van de begindatum van de opening van het recht is dus de nieuwe regeling of een overgangsmaatregel van toepassing.
Betrokken werkgevers
Een werkgever die de 12 maanden voorafgaand aan de indienstname geen werknemer in dienst heeft gehad kan beschouwd worden als een nieuwe werkgever. Als de werknemer voldoet aan de voorwaarden komt hij in aanmerking voor de doelgroepvermindering eerste aanwervingen voor een 1ste werknemer. Kan niet in aanmerking komen voor de vermindering voor een 1ste werknemer:
de werknemer in dienst genomen door een werkgever die deel uitmaakt van een simultane TBE waar al een werknemer in dienst is
de werknemer in dienst genomen door een werkgever die deel uitmaakt van een historische TBE waarbij in de TBE bij de andere werkgever(s) het aantal werknemers afneemt (omdat bijvoorbeeld één of meerdere werknemers mee werden overgenomen); het gaat met andere woorden over een meertewerkstelling bij de TBE die echter kleiner is dan het aantal in dienst getreden werknemers bij de werkgever.
De werkgever die 12 opeenvolgende maanden geen werknemers in dienst heeft gehad, moet terug aan de voorwaarden voldoen om in aanmerking te komen voor de doelgroepvermindering eerste aanwervingen voor een 1ste werknemer.
De werkgever die de 12 maanden voorafgaand aan de indienstname geen 'n' werknemers gelijktijdig in dienst heeft gehad ('n' = 2, 3, 4 of 5), kan in aanmerking komen voor de doelgroepvermindering eerste aanwervingen voor een nde werknemer.
Enkel werkgevers uit de privésector die werknemers tewerkstellen die onderworpen zijn aan de wet van 27 juni 1969 betreffende de maatschappelijke zekerheid der arbeiders, komen in aanmerking. In de bespreking die volgt wordt voor de kwalificatie ‘nieuwe werkgever’ en voor het toekennen van de vermindering, nooit rekening gehouden met:
jongeren tot 31 december van het jaar dat zij 18 worden;
leerlingen in het kader van het alternerend leren zoals bepaald in artikel 1bis van het koninklijk besluit van 28 november 1969;
dienstboden;
gelegenheidsarbeiders in de land- en tuinbouwsector;
gelegenheidswerknemers in de horeca
```

### rsz-first-recruitment-reduction p-c8581a6b2f190570fb5abe80 (cited by lk-1d1ce5e9-7f4d-4128-810d-30c019a9da7e, lk-c7e77053-8c61-4952-bbf3-1abb50ff3f39)

```text
flexi-jobwerknemers (ook niet met flexi-jobwerknemers met de notie FL in het blok 'tewerkstelling – inlichtingen' in de DmfA)
verenigingswerkers - socioculturele sector en sport - artikel 17
alle andere werknemers die niet onder de socialezekerheidswet van 27 juni 1969 vallen (jobstudenten, IBO'ers, vrijwilligers, bepaalde stagiairs, …).
Voor de doelgroepvermindering eerste aanwervingen is het dus alsof werknemers die tot een van deze categorieën behoren niet bestaan.
Technische bedrijfseenheid (TBE)
Omdat het begrip 'nieuwe werkgever voor een 1ste werknemer' en het bepalen van de rang voor de daarop volgende in dienst genomen werknemers, afhangen van het al dan niet behoren tot een 'simultane' TBE en ook om het begrip 'vervanging' te kunnen plaatsen, is het concept 'TBE' zeer belangrijk. Een omschrijving werd dan ook geïntroduceerd in de regelgeving zelf van de doelgroepvermindering eerste aanwervingen.
Als onderdeel van een TBE worden de juridische entiteiten beschouwd die
gemeenschappelijke personen hebben (sociale band)
werknemers die van de ene juridische entiteit overstappen naar een andere
werknemers die zelfstandig beginnen met dezelfde of een gelijkaardige activiteit
voortgezette ondernemingen met een andere eigenaar maar met (gedeeltelijk) hetzelfde personeel
na faillissement overgenomen werknemers in toepassing van hoofdstuk III van CAO 32bis worden niet mee in rekening genomen om te besluiten dat er een sociale band is; als op een andere manier een sociale band aanwezig is, worden ze wel mee in rekening gebracht bij de tellingen
en gelijkaardige of aanvullende activiteiten hebben, zoals bijvoorbeeld (socio-economische verwevenheid)
bankfilialen die opsplitsen in verschillende filialen – juridische entiteiten
verzelfstandigde informaticadiensten binnen eenzelfde groep
.... .
Het kan gaan over juridische entiteiten die gelijktijdig bestaan of juridische entiteiten die elkaar opvolgen.
Mogelijke elementen die ook kunnen wijzen op een socio-economische verwevenheid zijn:
plaats: wanneer de gebouwen waar de activiteiten worden uitgeoefend op dezelfde plaats of in elkaars nabijheid liggen;
bedrijfsmateriaal: geheel of gedeeltelijk hetzelfde
```

### contribution-reductions-royal-decree-2003-05-16 p-eb61fc235205d54108b266fa (context by lk-1d1ce5e9-7f4d-4128-810d-30c019a9da7e)

```text
Art. 15/1. [1 In toepassing van artikel 344 van de wet van 24 december 2002, moet men, voor het bepalen van de hoedanigheid van vervanger van een werknemer, het volgende vergelijken:
- A: het maximum aantal werknemers dat gelijktijdig bij de technische bedrijfseenheid in dienst was in de loop van de twaalf maanden die de indiensttreding voorafgaan, waarbij geen rekening wordt gehouden met het hoogste aantal werknemers dat tewerkgesteld was op eenzelfde kalenderdag en dit voor maximum 5 dagen in diezelfde referteperiode van 12 maanden;
- B: het totale aantal werknemers dat bij de technische bedrijfseenheid in dienst is op de datum dat de nieuwe werknemer in dienst treedt.
Als B niet groter is dan A, dan wordt de nieuw aangeworven werknemer beschouwd als een vervanger.
Voor de toepassing van dit hoofdstuk wordt een werknemer beschouwd als zijnde in dienst wanneer hij op grond van zijn tewerkstelling onderworpen is aan de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, met uitzondering van de werknemers die niet in aanmerking worden genomen voor het onderzoek naar de hoedanigheid van nieuwe werkgever zoals bedoeld in artikel 343, § 1, 2° en 3°, van de wet van 24 december 2002.]1
----------
(1)<Ingevoegd bij KB 2022-01-27/12, art. 3, 068; Inwerkingtreding : 01-01-2022>
```

### contribution-reductions-royal-decree-2003-05-16 p-200fefb1ebc12c6d3d9d39a0 (cited by lk-1d1ce5e9-7f4d-4128-810d-30c019a9da7e)

```text
Art. 16.§ 1.[10 § 1. Een doelgroepvermindering voor eerste aanwervingen wordt op de volgende wijze toegekend:
1° de werkgever geniet voor een werknemer die hij aanwerft vanaf 1 juli 2026, een vermindering G21 gedurende zijn volledige tewerkstelling, die een aanvang neemt vanaf het kwartaal dat de werkgever, in de hoedanigheid van nieuwe werkgever in de zin van artikel 343, § 1, 2°, van de programmawet van 24 december 2002, een eerste werknemer in dienst neemt;
2° de werkgever geniet voor een werknemer die hij aanwerft vanaf 1 juli 2026, een vermindering G1 voor maximum 12 kwartalen, voor zover hij tijdens deze kwartalen minimum twee werknemers in dienst heeft. De betreffende kwartalen moeten zich in een periode van 20 kwartalen situeren, die een aanvang neemt vanaf het kwartaal dat de werkgever, in de hoedanigheid van nieuwe werkgever in de zin van artikel 343, § 1, 3°, van de programmawet van 24 december 2002, een tweede werknemer in dienst neemt;
3° de werkgever geniet voor een werknemer die hij aanwerft vanaf 1 juli 2026, een vermindering G1 voor maximum 12 kwartalen, voor zover hij tijdens deze kwartalen minimum drie werknemers in dienst heeft. De betreffende kwartalen moeten zich in een periode van 20 kwartalen situeren, die een aanvang neemt vanaf het kwartaal dat de werkgever, in de hoedanigheid van nieuwe werkgever in de zin van artikel 343, § 1, 3°, van de programmawet van 24 december 2002, een derde werknemer in dienst neemt;
4° de werkgever geniet voor een werknemer die hij aanwerft vanaf 1 juli 2026, een vermindering G1 voor maximum 12 kwartalen, voor zover hij tijdens deze kwartalen minimum vier werknemers in dienst heeft. De betreffende kwartalen moeten zich in een periode van 20 kwartalen situeren, die een aanvang neemt vanaf het kwartaal dat de werkgever, in de hoedanigheid van nieuwe werkgever in de zin van artikel 343, § 1, 3°, van de programmawet van 24 december 2002, een vierde werknemer in dienst neemt;
5° de werkgever geniet voor een werknemer die hij aanwerft vanaf 1 juli 2026, een vermindering G1 voor maximum 12 kwartalen, voor zover hij tijdens deze kwartalen minimum vijf werknemers in dienst heeft. De betreffende kwartalen moeten zich in een periode van 20 kwartalen situeren, die een aanvang neemt vanaf het kwartaal dat de werkgever, in de hoedanigheid van nieuwe werkgever in de zin van artikel 343, § 1, 3°, van de programmawet van 24 december 2002, een vijfde werknemer in dienst neemt.]10
§ 2. Met (leerlingen), dienstboden, deeltijds leerplichtigen (, [7 gelegenheidswerknemers en flexi-jobwerknemers]7) wordt geen rekening gehouden voor wat betreft de toepassing van § 1. <KB 2004-01-21/33, art. 64, 002; Inwerkingtreding : 01-01-2004>
[7 § 3. Per werkgever kan de vermindering voor de n-de werknemer, bedoeld in § 1, telkens maar één keer per kwartaal worden genoten.
§ 4. De verminderingen bedoeld in § 1, kunnen telkens maar voor één werknemer per simultane technische bedrijfseenheid genoten worden.
De bepaling van het vorige lid is niet van toepassing op de vóór 1 januari 2022 reeds aangevatte verminderingen voor simultane technische bedrijfseenheden die als dusdanig bestonden op 1 januari 2022.
§ 5. In afwijking van § 3, wanneer de n-de werknemer bedoeld in § 1, in de loop van het betrokken kwartaal uit dienst gaat en een andere n-de werknemer in datzelfde kwartaal in dienst komt, dan kan de werkgever voor deze laatste werknemer de vermindering voor de n-de werknemer verder toepassen.
§ 6. [10 Wanneer werknemers deel uitmaken van een technische bedrijfseenheid, moet voor de bepaling van de rang n, zoals bedoeld in artikel 343, § 1, 3° van de wet van 24 december 2002, eerst het aantal werknemers in rekening gebracht worden dat op dezelfde dag in dienst treedt en die vervanger zijn in de zin van artikel 15/1. Deze werknemers openen bovendien geen recht op de vermindering eerste aanwervingen.]10
§ 7. De verminderingen voor de n-de werknemer, bedoeld in § 1, 2°[10 tot 5°]10, kunnen maar genoten worden indien de betrokken werkgever in het betrokken kwartaal gelijktijdig minstens n werknemers tewerkstelt en de bijkomende tewerkstelling minstens één maand na de datum van indiensttreding aanhoudt.]7
----------
(1)<KB 2013-03-04/12, art. 1, 028; Inwerkingtreding : 01-10-2012. In afwijking van het eerste lid, voor de werknemers die vóór het 4e kwartaal 2012 in dienst werden genomen, Inwerkingtreding : 01-01-2013>
(2)<KB 2014-02-16/02, art. 2, 033; Inwerkingtreding : 01-01-2014>
(3)<KB 2015-02-22/13, art. 2, 036; Inwerkingtreding : 01-01-2015>
(4)<KB 2016-01-26/05, art. 1, 037; Inwerkingtreding : 01-01-2016>
(5)<KB 2017-01-31/03, art. 1, 045; Inwerkingtreding : 01-01-2017>
(6)<KB 2021-01-05/01, art. 1, 064; Inwerkingtreding : 01-01-2021>
```

### contribution-reductions-royal-decree-2003-05-16 p-d730f26018bd398a596fa90a (context by lk-1d1ce5e9-7f4d-4128-810d-30c019a9da7e)

```text
(7)<KB 2022-01-27/12, art. 4, 068; Inwerkingtreding : 01-01-2022>
(8)<KB 2023-11-13/03, art. 2, 079; Inwerkingtreding : 01-01-2024>
(9)<KB 2023-11-13/03, art. 3, 079; Inwerkingtreding : 01-01-2024>
(10)<KB 2026-06-30/01, art. 2, 092; Inwerkingtreding : 01-07-2026>
```

### rsz-withholding-faq-invoice p-7e97c5d518e9031e741e504a (context by lk-33654d54-2488-4afc-979e-ba0b2b867810)

```text
FAQ – Consultatie, voorbereiding en betaling van de inhouding op factuur
De basisbegrippen
Statuut: weergave van de beslissingen inzake de inhouding op factuur voor sociale en fiscale schulden van een onderneming die onder het toepassingsgebied valt.
Er zijn drie mogelijkheden: in orde (groen) / niet in orde (rood) / niet in het toepassingsgebied (grijs).
Maandelijkse publicatie: de statuten van ondernemingen worden maandelijks bijgewerkt. Dit gebeurt op elke vrijdag na de laatste donderdag van de maand.
Fiscale schuld: schuldentoestand van een onderneming bij de FOD Financiën.
Sociale schuld: schuldentoestand van een onderneming bij RSZ, PDOK/FBZB, of RSVZ. Het RSVZ verzamelt de verschillende schulden die bij de Sociale Verzekeringsfondsen voor zelfstandigen worden geregistreerd.
Neutralisatie: de inhouding op factuur van 15% omwille van het RSVZ-luik wordt niet weergegeven wanneer een algemene bovengrens van 50% inhouding op factuur voor zowel het fiscale als het sociale luik is bereikt.
Onderneming waarvoor er geen inhoudingsplicht geldt: een onderneming waarbij zowel het fiscale als het sociale luik in orde zijn voor alle instanties die betrokken zijn bij het stelsel van de inhouding op factuur (met name FOD Financiën, RSZ, PDOK/FBZB, en RSVZ).
Acroniemen:
FOD Financiën: Federale Overheidsdienst Financiën
RSZ: Rijksdienst voor Sociale Zekerheid
RSVZ: Rijksinstituut voor de Sociale Verzekeringen der Zelfstandigen
PDOK: Patronale Dienst voor Organisatie en Kontrole van de Bestaanszekerheidstelsels
FBZB: Fonds voor Bestaanszekerheid van de Bewaking
Wat houdt de inhoudingsplicht op factuur voor sociale en fiscale schulden in en voor wie geldt deze?
Opdrachtgevers, aannemers en onderaannemers die bepaalde geviseerde activiteiten uitvoeren (of laten uitvoeren), moeten nagaan of hun aannemers of onderaannemers sociale schulden (bij de RSZ, het PDOK/FBZB of het RSVZ) of fiscale schulden (bij de FOD Financiën) hebben. Als dat het geval is, moeten zij een bepaald percentage van hun facturen inhouden en storten op de daarvoor bedoelde rekening ‘Retenue Sociale Inhoudingen’ (in geval van sociale schulden) of op de daarvoor bedoelde rekening van de FOD Financiën (in geval van fiscale schulden).
Opmerking: opdrachtgevers die als natuurlijke persoon uitsluitend voor privédoeleinden werken laat uitvoeren, vallen niet onder deze verplichting.
Welke sectoren vallen onder de verplichting tot inhouding op factuur?
De verplichting tot inhouding op factuur geldt voor ondernemingen die onder het begrip ‘sociale schuld’ of ‘fiscale schuld’ vallen. Dit zijn ondernemingen die werkzaamheden verrichten in de sectoren bouw, bewaking, of verwerking van vlees.
```

### rsz-withholding-faq-invoice p-39724ffff6e0abd8e3c59e11 (cited by lk-33654d54-2488-4afc-979e-ba0b2b867810)

```text
Wat het begrip ‘sociale schuld’ in het sociale statuut der zelfstandigen betreft, geldt de verplichting alleen voor werken in onroerende staat (Wet van 22/12/2023, wijziging Koninklijk besluit nr. 38 houdende inrichting van het sociaal statuut der zelfstandigen).
Wat zijn de risico’s bij het niet toepassen van de inhouding op factuur voor sociale/fiscale schulden?
Opdrachtgevers, aannemers en onderaannemers riskeren:
een administratieve boete;
hoofdelijk aansprakelijk te worden gesteld voor het betalen van de fiscale en sociale schulden van hun medecontractant.
Hoe en wanneer moet het sociale en fiscale statuut van ondernemingen worden geconsulteerd?
De consultatie kan individueel worden uitgevoerd op checkinhoudingsplicht.be Nieuw venster, of via de webservice BillRetainment voor een groot aantal ondernemingen of op een geautomatiseerde manier, aan de hand van het identificatienummer van de onderneming (KBO-nummer, intracommunautair btw-nummer, of andere buitenlandse identificatiegegevens).
De consultatie moet zowel bij het aangaan van een contract als vóór elke betaling van een factuur worden uitgevoerd.
Wat betekenen de verschillende antwoorden die ik krijg wanneer ik de webapplicatie checkinhoudingsplicht.be of de webservice Billretainment consulteer?
Groen scherm/noObligation: de onderneming is in orde, dus er moet geen inhouding op de factuur worden toegepast.
Rood scherm/Obligation: de situatie van de onderneming is niet in orde, dus de inhouding op de factuur moet worden toegepast volgens het weergegeven percentage.
Grijs scherm/NotInDomain: de informatie wordt gevraagd voor een onderneming die niet onder het toepassingsgebied valt; er moet dus geen inhouding op de factuur worden toegepast.
Technische foutmelding: er is een probleem opgetreden bij het analyseren van de gegevens. Probeer het later opnieuw.
Welk percentage moet worden toegepast voor inhoudingen op facturen?
Het mechanisme van inhouding op factuur bestaat uit twee afzonderlijke luiken:
Het fiscale luik vermeldt het statuut inzake inhouding voor fiscale schulden. Hier wordt een inhouding van 15% toegepast.
Het sociale luik vermeldt het statuut inzake inhouding voor sociale schulden. Hier zijn meerdere toe te passen percentages mogelijk:
35%: statuut RSZ (en/of PDOK/FZBZ)
15%: statuut RSVZ
50%: som van bovengenoemde statuten
```

### rsz-withholding-faq-invoice p-3facccfc250e8073957717a1 (context by lk-33654d54-2488-4afc-979e-ba0b2b867810)

```text
Een inhouding mag de drempelwaarde van 50% niet overschrijden. Het systeem houdt hier, aan de hand van een algoritme, rekening mee bij het weergeven van het statuut door de situatie bij het RSVZ (15%) te neutraliseren wanneer het drempelbedrag wordt overschreden.
De geneutraliseerde schuld blijft verschuldigd, maar wordt tijdelijk niet weergegeven.
Deze geneutraliseerde inhouding (15%) zal echter opnieuw zichtbaar zijn van zodra de gepubliceerde situatie dit toelaat, zonder de drempel van 50% te overschrijden.
Ik wil consultaties uitvoeren voor een groot aantal ondernemingen of ik wil het automatiseren. Hoe ga ik te werk?
Wilt u graag de statuten van een groot aantal ondernemingen nagaan of wilt u deze informatie in uw facturatiesysteem integreren, dan kunt u een aanvraag indienen om toegang te krijgen tot de webservice BillRetainment door een e-mail te sturen naar billretainment30bis@rsz.fgov.be.
Raadpleeg alle informatie over deze toegang op onze website: https://www.socialsecurity.be/site_nl/employer/applics/30bis/introduction/webservice.htm.
Opgelet: de consultatie van deze gegevens is beperkt tot de wettelijke bepalingen en elk gebruik voor financiële doeleinden, prospectie, of exploitatie is uitgesloten.
Wanneer wordt de databank van checkinhoudingsplicht.be bijgewerkt en tot wanneer is deze geldig?
De databank wordt maandelijks bijgewerkt op elke vrijdag die volgt op de laatste donderdag van de maand.
Geldigheidsdatum van de maandelijkse bijwerking:
Een groen statuut (in orde) blijft geldig tot de volgende bijwerking.
Een rood statuut (inhoudingsplicht) kan op elk moment veranderen (naar groen).
Een grijs statuut (niet binnen het toepassingsgebied) blijft geldig tot de volgende bijwerking.
Moet ik een kopie / screenshot bewaren van mijn consultatie?
Neen.
Voor het sociale luik: De databank heeft bewijskracht. U kunt ook de consultatiereferentie gebruiken.
Voor het fiscale luik: U moet een attest aanvragen bij de FOD Financiën. Gelieve de stappen te volgen die bij het fiscale luik worden vermeld.
Hoe bereid ik de betaling van de inhouding op factuur voor?
Voor het sociale luik:
U kunt de betaling van de inhouding voorbereiden via de webapplicatie checkinhoudingsplicht.be Nieuw venster of via de webservice ‘BillRetainment’.
```

### rsz-withholding-overview p-6f0d61f2a8e00db11d22a19e (context by lk-33654d54-2488-4afc-979e-ba0b2b867810)

```text
Consulteren van de statuten inzake inhoudingsplicht op factuur voor sociale en/of fiscale schulden
```

### rsz-withholding-overview p-bd351af719a370b01b85c3c9 (cited by lk-33654d54-2488-4afc-979e-ba0b2b867810)

```text
Via de onlinedienst ‘checkinhoudingsplicht’
De onlinedienst CheckInhoudingsplicht Nieuw venster toont u in een oogopslag of een Belgische of buitenlandse aannemer sociale en/of fiscale schulden heeft.
Voer het ondernemingsnummer van de aannemer of het identificatienummer van de buitenlandse onderneming in op www.checkinhoudingsplicht.be Nieuw venster en volg de aangegeven stappen.
Het systeem die de beslissingen inzake inhouding op factuur verifieert, geeft het resultaat weer voor zowel het sociale als het fiscale luik. Is er een verplichting tot inhouding op factuur dan wordt er, afhankelijk van de aard van de schuld, ook een percentage weergegeven.
Aard van de schuld Organisatie Percentage van de inhouding Opmerking
Fiscaal luik FOD Financiën 15% Het bedrag van de inhouding op een factuur (excl. btw) is beperkt tot maximaal 50% voor beide luiken.
Sociaal luik RSZ en/of Fonds (PDOK/FBZB) 35%
RSVZ 15%
Via de onlinedienst checkinhoudingsplicht kunt u de betalingen van inhoudingen op factuur voor het sociale luik voorbereiden.
```

### rsz-withholding-overview p-86c00c41618dffb79526fc1d (cited by lk-33654d54-2488-4afc-979e-ba0b2b867810)

```text
Via de webservice BillRetainment
U kunt gebruikmaken van de beveiligde webservice BillRetainment, waarmee u voor een lijst van ondernemingen kunt controleren of de inhoudingsplicht voor sociale en fiscale schulden van toepassing is.
Met deze webservice kunt u bovendien voor een lijst van ondernemingen de betalingen voor het sociale luik voorbereiden wanneer een inhouding op factuur moet worden toegepast. Voor meer informatie inzake de procedure om toegang te krijgen tot BillRetainment, kunt u contact met ons opnemen via het e-mailadres billretainment30bis@rsz.fgov.be of deze pagina over de webservice raadplegen.
Opgelet, via de webservice kunnen geen betalingen worden voorbereid voor het fiscale luik. Meer informatie over de betalingsprocedure voor fiscale schulden kan u terugvinden op de website van FOD Financiën.
```

### rsz-withholding-overview p-bb9ee599f330198ee10332e3 (context by lk-33654d54-2488-4afc-979e-ba0b2b867810)

```text
Mogelijke antwoorden bij consultatie van inhouding op factuur
Groen scherm / noObligation: de onderneming is in orde, dus er moet geen inhouding op de factuur worden toegepast.
Rood scherm / Obligation: de situatie van de onderneming is niet in orde, dus de inhouding op de factuur moet worden toegepast volgens het weergegeven percentage.
Grijs scherm / NotInDomain: de informatie wordt gevraagd voor een onderneming die niet onder het toepassingsgebied valt; er moet dus geen inhouding op de factuur worden toegepast.
Technische foutmelding: er is een probleem opgetreden bij het analyseren van de gegevens. Probeer het later opnieuw.
```

### rsz-withholding-contractors-clients-notice p-de56f64b3b46d3c02beff2d6 (context by lk-33654d54-2488-4afc-979e-ba0b2b867810)

```text
• De vennootschap is de forfaitaire jaarlijkse bijdrage en de bijkomende kosten nog verschuldigd.
Er is vrijstelling van inhouding op factuur (of er wordt van uitgegaan dat er geen ‘sociale schulden’ zijn)
indien voor de sociale schulden, zoals deze hierboven gedefinieerd zijn, de onderneming een
afbetalingsplan verkregen heeft zonder gerechtelijke procedure of bij gerechtelijke beslissing die in kracht
van gewijsde is getreden en zij de opgelegde termijnen strikt naleeft.
c. Fiscale schulden
Op fiscaal vlak is de inhouding van 15%, zoals voorzien in artikel 400, 1°b van het Wetboek van de
Inkomstenbelastingen 1992, van toepassing.
4. Praktische bepalingen
a. Consultatie
Via de website ‘Checkinhoudingsplicht’ kunt u in een oogopslag nagaan of een Belgische of
buitenlandse onderneming fiscale of sociale schulden heeft.
Voer het ondernemingsnummer van de aannemer of het identificatienummer van de buitenlandse
onderneming in op www.checkinhoudingsplicht.be en volg de aangegeven stappen.
Het systeem die de beslissingen inzake inhouding op factuur verifieert, geeft het resultaat weer voor
zowel het sociale als het fiscale luik. Is er een verplichting tot inhouding op factuur dan wordt er,
afhankelijk van de aard van de schuld, ook een percentage weergegeven.
Percentage van de
Aard van de schuld Organisatie Opmerking
inhouding
```

### rsz-withholding-contractors-clients-notice p-842ff44eb86faa0df38fb5f9 (cited by lk-33654d54-2488-4afc-979e-ba0b2b867810)

```text
Fiscaal luik FOD Financiën 15% Het bedrag van de
inhouding op een factuur
RSZ en/of Fonds
35% (excl. btw) is beperkt tot
Sociaal luik (PDOK/FBZB)
maximaal 50% voor beide
RSVZ 15% luiken.
U kunt deze gegevens ook op een grotere schaal, voor een lijst van ondernemingen, raadplegen via
de webservice BillRetainment.
De controle van de sociale en fiscale situatie van een onderneming voor geviseerde activiteiten moet
worden uitgevoerd op het moment van de ondertekening van het contract en bij elke betaling van
een factuur.
b. Mogelijke resultaten bij het raadplegen van sociale en fiscale schulden
• Groen scherm/noObligation: de situatie is in orde, dus er moet geen inhouding op de factuur
worden toegepast;
• Rood scherm/Obligation: de situatie is niet in orde, dus de inhouding op de factuur moet worden
toegepast volgens het weergegeven percentage;
• Grijs scherm/NotInDomain: de informatie wordt opgevraagd voor een onderneming die niet onder
het toepassingsgebied valt, er moet dus geen inhouding op de factuur worden toegepast;
• Technische foutmelding: er is een probleem opgetreden bij het analyseren van de gegevens,
```

### rsz-withholding-contractors-clients-notice p-3b47ea8befe15ace3cfdb5c0 (context by lk-33654d54-2488-4afc-979e-ba0b2b867810)

```text
probeer het later opnieuw.
6 De administratieve boetes voor laattijdige en valse aansluiting en de eventueel gemaakte kosten zullen in een latere fase worden behandeld.
5
c. Voorbereiding van de inhouding en betaling
Voor het sociale luik:
Wanneer u de webapplicatie CheckInhoudingsplicht of de webservice BillRetainment consulteert ter
verificatie van de verplichting tot inhouding op factuur, kan u de betaling van de inhouding voor sociale
schulden voorbereiden. Nadat u alle stappen heeft doorlopen, krijgt u een gestructureerde
mededeling. Vermeld deze gestructureerde mededeling bij de betaling van de inhouding, zodat de
betaling automatisch verwerkt kan worden en de situatie van de betrokken onderneming sneller
bijgewerkt kan worden.
De inhouding op factuur voor het sociale luik moet onmiddellijk, op hetzelfde moment als de betaling
van de factuur, gestort worden op de daarvoor bedoelde rekening ‘Inhoudingen’: BE76 6790 0001 9295;
BIC: GEBABEBB. De onderneming waarop de inhouding op factuur van toepassing is, ontvangt via e-
Box Enterprise of per post een melding van uw inhouding op factuur.
Voor het fiscale luik:
Wanneer de inhoudingsplicht op factuur voor fiscale schulden wordt weergegeven, moet een
inhouding van 15% worden toegepast op de factuur van de onderneming (excl. btw) en rechtstreeks
worden overgemaakt aan de FOD Financiën, Algemene Administratie van de Inning en Invordering,
Inningscentrum (IBAN : BE63 6792 0036 4008 - BIC : GEBABEBB).
```

### rsz-withholding-contractors-clients-notice p-1d100a31c61619d1b7775d90 (cited by lk-33654d54-2488-4afc-979e-ba0b2b867810)

```text
Meer informatie over de procedure inzake het toepassen van de inhoudingsplicht in het geval van
fiscale schulden kan u terugvinden op de website van de FOD Financiën. Gebruik de mededeling
vermeld in het attest dat door de FOD Financiën wordt afgeleverd.
d. Geldigheidsduur en bijwerking van het statuut
De gepubliceerde statuten voor sociale en fiscale schulden worden maandelijks bijgewerkt op elke
vrijdag die volgt op de laatste donderdag van de maand.
Het statuut dat aangeeft dat de inhouding niet verplicht is (groen/noObligation) en het statuut dat
aangeeft dat de onderneming niet onder het toepassingsgebied valt (grijs/NotInDomain) worden
steeds vergezeld van een geldigheidsdatum die verstrijkt bij de volgende maandelijkse bijwerking.
Het statuut dat aangeeft dat de inhouding wel verplicht is (rood/Obligation), is steeds geldig op het
moment van de consultatie. Ondernemingen die sociale of fiscale schulden hebben, kunnen deze
namelijk op gelijk welk ogenblik vereffenen of een uitstel van betaling verkrijgen dat nauwkeurig
nageleefd wordt.
e. Attest voor het beperken van de inhouding op factuur
Voor het sociale luik:
De artikelen 30bis en 30ter § 4 lid 6 en 7 bepalen dat wanneer er een inhoudingsplicht is op de factuur
en het bedrag van deze factuur hoger ligt dan of gelijk is aan € 7.143,00, de betrokken aannemer of
onderaannemer van de RSZ een attest kan verkrijgen waarin verduidelijkt wordt wat het bedrag van
de sociale schulden is zodat desgevallend de inhouding beperkt wordt tot het bedrag van de sociale
schulden die bestaan op het ogenblik van de betaling van de factuur.
```

### rsz-withholding-contractors-clients-notice p-336c6516056c7f964822f266 (context by lk-33654d54-2488-4afc-979e-ba0b2b867810)

```text
Het afgeleverde attest is geldig tijdens de 20 dagen die volgen op de uitreiking ervan.
Stappen:
• De onderneming waarvoor een inhouding verplicht is, dient online een aanvraag in voor een attest
voor het beperken van de inhouding via de website
https://www.socialsecurity.be/site_nl/employer/infos/attests/invoices-limitation.html;
• De onderneming waarvoor een inhouding verplicht is, bezorgt dit attest aan de opdrachtgever;
• De opdrachtgever van de factuur bereidt de inhouding op factuur voor op de gebruikelijke wijze
en ontvangt een gestructureerde mededeling;
• Op het moment van de betaling stort de opdrachtgever het bedrag dat op het attest vermeld
wordt, vergezeld van de gestructureerde mededeling die werd verkregen in de vorige stap.
De wetgeving inzake de verplichting tot inhouding op factuur voor sociale schulden van zelfstandigen
voorziet geen beperking.
Voor het fiscale luik:
De aanvraag voor het attest moet online ingediend worden door uw (onder)aannemer op de website
van FOD Financiën.
6
Dit attest is geldig voor 20 dagen. Als u binnen deze 20 dagen betaalt, zijn er 2 mogelijkheden:
• Het verschuldigd bedrag op het attest is minder dan 15% van het te betalen bedrag (excl. btw): u
moet de inhouding beperking tot het bedrag dat op het attest vermeld wordt.
• Het verschuldigd bedrag op het attest is meer dan 15% van het te betalen bedrag (excl. btw): u
```

### rsz-withholding-billretainment-test-scenarios-v2-1 p-a8e5d5bed9e29a4b4d006591 (context by lk-33654d54-2488-4afc-979e-ba0b2b867810)

```text
Voorbeelden in- en output ........................................................................................................................................ 7
PaymentPreparations methode .............................................................................................................................. 10
Voorbeelden in- en output ...................................................................................................................................... 10
2
Doel
Het doel van dit document is in een niet-exhaustieve lijst van business-gerelateerde testscenario’s en
bijbehorende testgevallen te voorzien om de web service billRetainment versie 2.1 (REST) te kunnen
testen.
Simulatie omgeving
Alvorens de web service billRetainment in productie te kunnen gebruiken dienen er voorafgaand
End2End-testen te gebeuren in de voor externe gebruikers voorziene simulatie omgeving. Na validatie
van de testen zal een integratie in productie toegelaten worden.
Methodes
Binnen de web service billRetainment zijn er, zoals in versie 1 en 2.0, 2 methodes:
• retainmentObligations/search
• paymentPreparations
Met de retainmentObligations/search methode kan je nog steeds de inhoudingsplichtstatus opvragen
voor één of meerdere ondernemingen (maximaal 200). Dit kan via een KBO nummer, een
intracommunautair btw nummer of een officiële buitenlandse identificatie. In het resultaat worden de
inhoudingsplichtgegevens voor zowel de fiscale als de sociale component weergegeven, inclusief het
```

### rsz-withholding-billretainment-test-scenarios-v2-1 p-27d3370f8a41abf19cc4e381 (cited by lk-33654d54-2488-4afc-979e-ba0b2b867810)

```text
eventueel toe te passen inhoudingspercentage wanneer er een inhoudingsplicht geldt.
De methode paymentPreparations kan enkel gebruikt worden wanneer er een sociale inhoudingsplicht
bestaat, om een gestructureerde mededeling aan te maken.
De input- en outputwaarden worden uitgebreider beschreven in de OpenAPI die beschikbaar is op de
website van de RSZ:
https://www.socialsecurity.be/site_nl/employer/applics/30bis/introduction/webservice.htm
Aandachtspunten
De testgevallen zijn gebaseerd op statische data. Dit betekent dat de geldigheidsdatum
(nonRetainmentExpirationDate) in de datasets niet overeenkomt met de situatie in productie.
Wanneer er geen inhoudingsplicht van toepassing is, wordt in het consultatieresultaat de
geldigheidsdatum weergegeven als de datum van consultatie. In de praktijk is deze datum normaal
gesproken geldig tot de laatste donderdag van de maand.
Door het gebruik van statische gegevens zal de geldigheidsdatum in de testresultaten niet in de toekomst
liggen, waardoor de uitkomst in jullie resultaten kan afwijken van de weergegeven voorbeelden.
3
Testscenario’s
retainmentObligations/search methode
Overzicht testcases:
Sleutel RSZ RSVZ Fod Financiën Percentage Fiscal validity Percentage Social validity
fiscal decision : social decision :
```

### rsz-withholding-billretainment-test-scenarios-v2-1 p-6fed2588a6f6b5177ef4b467 (context by lk-33654d54-2488-4afc-979e-ba0b2b867810)

```text
"nonRetainment "nonRetainment
ExpirationDate" ExpirationDate"
(provided or not (provided or
) not)
1 663024001 obligation obligation obligation 15  35 
2 431480942 obligation obligation noObligation 0  50 
3 416708832 obligation obligation notInDomain 0  50 
4 458902248 obligation noObligation obligation 15  35 
5 465225262 obligation noObligation noObligation 0  35 
6 466586727 obligation noObligation notInDomain 0  35 
7 453804996 obligation notInDomain obligation 15  35 
8 441684649 obligation notInDomain noObligation 0  35 
9 464371167 obligation notInDomain notInDomain 0  35 
4
Sleutel RSZ RSVZ Fod Financiën Percentage Fiscal validity Percentage Social validity
fiscal decision : social decision :
"nonRetainment "nonRetainment
ExpirationDate" ExpirationDate"
(provided or not (provided or
) not)
```

### royal-decree-38-1967 p-128cadafd96d426933a3f9ca (cited by lk-33654d54-2488-4afc-979e-ba0b2b867810)

```text
§ 4. [2. Wanneer het Rijksinstituut voor de sociale verzekeringen der zelfstandigen vaststelt dat een aannemer
of onderaannemer sociale schulden heeft, wordt de aannemer of onderaannemer hiervan in kennis gesteld met
een aangetekende zending of elk ander middel dat de datum en de verzekerde aflevering van de zending
waarborgt.
De aannemer of onderaannemer die binnen een termijn van vijftien kalenderdagen volgend op de kennisgeving
de sociale schulden niet vereffend heeft noch een afbetalingsplan bij het sociaal verzekeringsfonds voor de
sociale schulden heeft afgesloten, wordt als schuldenaar van sociale schulden opgenomen in een voor het
publiek toegankelijke gegevensbank die bewijskracht heeft voor de uitvoering van de in § 6 bedoelde verplichting.
Van zodra de aannemer of onderaannemer geen sociale schulden meer heeft, wordt deze niet langer als
schuldenaar van sociale schulden aangeduid in de voor het publiek toegankelijke gegevensbank bedoeld in het
vorige lid ]2.
```

### royal-decree-38-1967 p-a8382f1f93e77579d87b517e (cited by lk-33654d54-2488-4afc-979e-ba0b2b867810)

```text
§ 5. Teneinde aan elke opdrachtgever of aannemer de mogelijkheid te geven te voldoen aan [2 de in § 6
bedoelde verplichting]2, kan de opdrachtgever of aannemer aan de hand van [2 de gegevens bedoeld in
paragraaf 4]2, op elk moment nagaan of de aannemer of onderaannemer sociale schulden heeft in de zin van dit
artikel.
```

### royal-decree-38-1967 p-b318df032fa7a5a808cf9e5c (cited by lk-33654d54-2488-4afc-979e-ba0b2b867810)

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

### social-security-act-1969 p-a964831a4a1f524fc32f8353 (context by lk-33654d54-2488-4afc-979e-ba0b2b867810)

```text
18) boomkwekerijen, met uitzondering van bosboomkwekerijen;
19) overige plantenvermeerdering;
20) ondersteunende activiteiten in verband met de teelt van gewassen;
21) voorbereiden van landbouwvelden;
22) opzetten van een teelt;
23) besproeien van gewassen ook vanuit de lucht;
24) snoeien van fruitbomen en van wijnstokken;
25) overplanten van rijst en uitdunnen van bieten;
26) verhuur van landbouwmachines en -werktuigen met bedieningspersoneel;
27) ongediertebestrijding (ook konijnen) met betrekking tot de landbouw;
28) exploitatie van irrigatiesystemen voor de landbouw;
29) bosbouw en andere bosbouwactiviteiten;
30) exploitatie van bossen;
31) verzamelen van in het wild groeiende producten met uitzondering van hout;
32) ondersteunende diensten in verband met de bosbouw;
33) landschapsverzorging;]11
b) bovendien, voor de toepassing van de §§ 7 tot 9, de andere werken die het voorwerp moeten zijn van een voorafgaande aangifte met het oog op de bescherming van de veiligheid en de gezondheid van de werknemers krachtens de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk;]7
2° opdrachtgever : eenieder die de opdracht geeft om tegen een prijs werken uit te voeren of te laten uitvoeren;
3° aannemer :
- eenieder die er zich toe verbindt om tegen een prijs voor een opdrachtgever werken uit te voeren of te laten uitvoeren;
```

### social-security-act-1969 p-2e81f493b150b2b7a3791242 (cited by lk-33654d54-2488-4afc-979e-ba0b2b867810)

```text
- iedere onderaannemer ten overstaan van de na hem komende onderaannemers;
4° onderaannemer : eenieder die er zich toe verbindt, hetzij rechtstreeks, hetzij onrechtstreeks, in welk stadium ook, tegen een prijs het aan de aannemer toevertrouwde werk of een onderdeel ervan uit te voeren of te laten uitvoeren of daartoe werknemers ter beschikking te stellen;
5° [4 ...]4
§ 2. [4 ...]4
§ 3. De opdrachtgever die voor de in § 1 vermelde werken een beroep doet op een aannemer die sociale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de sociale schulden van zijn medecontractant.
De aannemer die voor de in § 1 vermelde werken een beroep doet op een onderaannemer die sociale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de sociale schulden van zijn medecontractant.
De artikelen 1200 tot en met 1216 van het Burgerlijk Wetboek zijn toepasselijk op de in de vorige leden bedoelde hoofdelijke aansprakelijkheid.
De hoofdelijke aansprakelijkheid wordt beperkt tot de totale prijs van de werken toevertrouwd aan de aannemer of onderaannemer exclusief belasting over de toegevoegde waarde.
De aannemer [8 of de opdrachtgever]8 zonder personeel, die hoofdelijk aansprakelijk wordt gesteld bij toepassing van §§ 3 en 4, wordt gelijkgesteld met een werkgever schuldenaar en is als dusdanig aangegeven in de databank die voor het publiek toegankelijk is, bedoeld in § 4, zesde lid, indien hij de geëiste bedragen niet vereffent binnen de dertig dagen na verzending van een aangetekende ingebrekestelling.
De aannemer [8 of de opdrachtgever]8 die bij de Rijksdienst voor sociale zekerheid als werkgever zonder eigen sociale schulden is geïdentificeerd en die hoofdelijk aansprakelijk wordt gesteld bij toepassing van §§ 3 en 4, is aangegeven als schuldenaar in de databank die voor het publiek toegankelijk is, bedoeld in § 4, zesde lid, indien hij de geëiste bedragen niet vereffent binnen de dertig dagen na verzending van een aangetekende ingebrekestelling.
Men verstaat onder eigen sociale schulden, [9 de sommen]9 die verschuldigd kunnen zijn aan de Rijksdienst voor de Sociale Zekerheid [9 of aan een Fonds voor bestaanszekerheid in de zin van de wet van 7 januari 1958 betreffende de Fondsen voor bestaanszekerheid]9 in zijn hoedanigheid van werkgever. [11 Wordt beschouwd een schuldenaar te zijn ten overstaan van de Rijksdienst voor Sociale Zekerheid, de werkgever die niet alle vereiste aangiften tot en met de aangiften betreffende het voorlaatste verlopen kwartaal heeft toegezonden aan de Rijksdienst voor Sociale Zekerheid. Wordt beschouwd een schuldenaar te zijn ten overstaan van een Fonds voor Bestaanszekerheid, de werkgever van wie niet alle gegevens betreffende de brutobezoldigingen van de arbeiders tot en met het voorlaatste verlopen kwartaal ter beschikking zijn van het Fonds voor Bestaanszekerheid.]11 De Koning stelt hiervan een lijst op. [9 Hij kan een bedrag bepalen in bijdragen, opslagen, vaste vergoedingen, verwijlintresten of gerechtskosten onder hetwelk de werkgever niet wordt beschouwd als schuldenaar. Eveneens verduidelijkt Hij welke de gegevens zijn die in het bezit moeten zijn van de Rijksdienst voor Sociale Zekerheid en/of het Fonds voor bestaanszekerheid om het bestaan te beoordelen van de betreffende schuld.]9
Als sociale schulden worden ook beschouwd de sommen die opgeëist worden in het kader van de hoofdelijke aansprakelijkheid in de situaties bedoeld in het vijfde en het zesde lid.
[10 ...]10
De in deze paragraaf vermelde hoofdelijke aansprakelijkheid geldt ook voor de sociale schulden van de vennoten van een tijdelijke handelsvennootschap, een stille handelsvennootschap of een maatschap die optreedt als aannemer of onderaannemer.
De in deze paragraaf vermelde hoofdelijke aansprakelijkheid is eveneens van toepassing op de sociale schulden van de aannemer of de onderaannemer die ontstaan in de loop van de uitvoering van de overeenkomst.
De hier bedoelde hoofdelijke aansprakelijkheid in hoofde van de opdrachtgever of de aannemer wordt beperkt tot 65 pct. wanneer de [12 in artikel 54, § 4, van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen]12 bedoelde hoofdelijke aansprakelijkheid is toegepast in hoofde van dezelfde opdrachtgever of aannemer.
[11 § 3/1. Voor de toepassing van paragraaf 3, zevende lid wordt beschouwd geen schuldenaar te zijn ten overstaan van de Rijksdienst voor Sociale Zekerheid, de werkgever die :
- aan de genoemde Rijksdienst alle geëiste aangiften heeft toegezonden tot en met de aangiften betreffende het voorlaatste verlopen kwartaal;
- niet meer dan 2500,00 EUR verschuldigd is als bijdragen, vermeerderingen, vaste vergoedingen, verwijlinteresten of gerechtskosten;
- in afwijking van het streepje dat voorafgaat, voor de werkgever die ressorteert onder het paritair comité voor het bouwbedrijf, de provisies betaald hebben die bepaald zijn bij artikel 34bis van het koninklijk besluit van 28 november 1969 in uitvoering van de wet van 27 juni 1969 ter herziening van de besluitwet van 28 december 1944 betreffende de sociale zekerheid der werknemers.
```

### social-security-act-1969 p-07a31f6a647d23be01194a45 (cited by lk-33654d54-2488-4afc-979e-ba0b2b867810; excerpt; retrieve the complete passage with source.passages)

```text
[... 574 characters before]
door de werkgever via de Multifunctionele Aangifte (DmfA) aan de RSZ zijn toegezonden en door deze laatste gevalideerd, hetzij doordat de werkgever, die niet aan de DmfA is onderworpen, de vereiste aangiftes aan de PDOK heeft bezorgd;
- die niet meer dan 70,00 EUR verschuldigd is als verschuldigde bijdrage voor de financiering van de getrouwheids- en weerverletzegels.]11
[5 [11 § 3/2.]11 Wanneer de betaling van de sommen die van een onderaannemer worden gevorderd bij toepassing van de hoofdelijke aansprakelijkheid bedoeld in § 3 eerste en tweede lid, niet of niet volledig werd verricht, zullen [8 de opdrachtgever,]8 de aannemer bedoeld in § 7, eerste lid, alsook iedere tussenkomende onderaannemer hiervoor hoofdelijk aansprakelijk zijn.
De hoofdelijke aansprakelijkheid wordt in de eerste plaats toegepast in hoofde van de aannemer die een beroep heeft gedaan op de onderaannemer die de sommen die van hem in toepassing van § 3, eerste en tweede lid, worden gevorderd, niet of niet volledig heeft betaald.
Vervolgens wordt een getrapte aansprakelijkheid toegepast ten opzichte van de in een voorafgaand stadium tussenkomende aannemers [8 en in de laatste plaats ten opzichte van de opdrachtgever]8, wanneer de in het vorige lid vermelde aannemer nagelaten heeft de bij hem gevorderde sommen binnen dertig dagen [6 na de verzending van een aangetekende ingebrekestelling ]6 te vereffenen.]5
§ 4. De opdrachtgever die voor de in § 1 vermelde werken een deel of het geheel van de prijs betaalt aan een aannemer die op het ogenblik van de betaling sociale schulden heeft, is verplicht bij die betaling 35 pct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan voormelde Rijksdienst, volgens de modaliteiten bepaald door de Koning.
De aannemer die, voor de in § 1 vermelde werken een deel of het geheel van de prijs betaalt aan een onderaannemer die op het ogenblik van de betaling sociale schulden heeft, is verplicht bij die betaling 35 pct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan voormelde Rijksdienst, volgens de modaliteiten bepaald door de Koning.
De in deze paragraaf bedoelde inhoudingen en stortingen worden in voorkomend geval beperkt tot het bedrag van de schulden van de aannemer of onderaannemer op het ogenblik van de betaling.
Wanneer de in deze paragraaf bedoelde inhouding en storting correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs aan een aannemer of onderaannemer die op het ogenblik van de betaling sociale schulden heeft, wordt de in § 3 bedoelde hoofdelijke aansprakelijkheid niet toegepast.
Wanneer de in deze paragraaf bedoelde inhouding en storting niet correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs aan een aannemer of onderaannemer die op het ogenblik van de betaling sociale schulden heeft, worden bij de toepassing van de in § 3 bedoelde hoofdelijke aansprakelijkheid de eventueel gestorte bedragen in mindering gebracht van het bedrag waarvoor de opdrachtg
[... 2730 characters after]
```

### social-security-act-1969 p-d256381376ae461ceb970f84 (context by lk-33654d54-2488-4afc-979e-ba0b2b867810)

```text
[9 De]9 aannemer die de in § 4, tweede lid, bedoelde storting niet verricht heeft, [9 is,]9 benevens de betaling van het te storten bedrag, aan de voormelde Rijksdienst bovendien een bijslag verschuldigd gelijk aan het te betalen bedrag.
[13 De opdrachtgever bedoeld in het eerste lid of de aannemer bedoeld in het tweede lid kan zijn verweermiddelen indienen binnen dertig dagen na de kennisgeving van de beslissing.
De Rijksdienst voor Sociale Zekerheid kan in functie van de elementen van het dossier een vermindering tot 20 procent van het oorspronkelijke bedrag van de bijslag verlenen.
De Rijksdienst voor Sociale Zekerheid kan gehele vrijstelling van de bijslag verlenen ingeval van overmacht of wanneer de opdrachtgever en de aannemer of de aannemer en de onderaannemer geen sociale schulden hebben op het ogenblik van de toepassing van de bijslag.
Het beroep tegen de beslissing van de Rijksdienst voor Sociale Zekerheid dient, op straffe van verval, te worden ingesteld binnen drie maanden na de kennisgeving van de beslissing.]13
§ 6. De vennoten van een tijdelijke handelsvennootschap, een stille handelsvennootschap of een maatschap zijn onderling hoofdelijk aansprakelijk voor de betaling van de sommen die in uitvoering van dit artikel door de tijdelijke handelsvennootschap, de stille handelsvennootschap of de maatschap verschuldigd zijn.
§ 7. Alvorens de werken aan te vatten, moet de aannemer, op wie de opdrachtgever beroep heeft gedaan, volgens de door de Koning bepaalde modaliteiten, aan voormelde Rijksdienst alle juiste inlichtingen verstrekken die nodig zijn om de aard en de belangrijkheid van de werken te ramen en er de opdrachtgever en, in voorkomend geval, in welk stadium ook, de onderaannemers van te identificeren. Indien tijdens de uitvoering van de werken andere onderaannemers tussenkomen, moet deze aannemer voorafgaandelijk de voormelde Rijksdienst hiervan verwittigen.
Daartoe moet iedere onderaannemer die op zijn beurt een beroep doet op een andere onderaannemer, voorafgaandelijk de aannemer daarvan schriftelijk in kennis stellen en hem alle juiste inlichtingen verstrekken, zoals bepaald door de Koning, die nodig zijn om de voormelde Rijksdienst in te lichten.
[1 De aannemer licht de voormelde Rijksdienst in over de begin- en einddatum van de werken. De Koning bepaalt wat moet worden verstaan onder begin- en einddatum van de werken.]1
Op dezelfde wijze, wanneer de aan de voormelde Rijksdienst gemelde tussenkomst van een onderaannemer wordt afgezegd, licht de aannemer de voormelde Rijksdienst hiervan in [1 ...]1.
[7 Voor de toepassing van deze paragraaf, wordt met de aannemer gelijkgesteld :
a) iedere aannemer die zijn eigen opdrachtgever is, dat wil zeggen de in § 1, 1°, a) bedoelde werken zelf uitvoert of laat uitvoeren voor eigen rekening om daarna dat onroerend goed geheel of gedeeltelijk te vervreemden;
b) iedere aannemer [14 , met uitzondering van de Staat, de federale instellingen van openbaar nut, de Gewesten, de Gemeenschappen, de provincies, de gemeenten, de openbare instellingen van sociale zekerheid en andere publiekrechtelijke rechtspersonen die geen enkele economische activiteit uitoefenen,]14 die de in § 1, 1°, a), bedoelde werken voor eigen rekening uitvoert [14 , met uitzondering van de activiteiten van reiniging en/of onderhoud in de zin van artikel 1, § 1, zesde lid, van het koninklijk besluit van 9 februari 1971 tot oprichting van sommige paritaire comités en tot vaststelling van hun benaming en bevoegdheid die ook werk in onroerende staat zijn in de zin van artikel 19, § 2, 2°, derde lid, van het Wetboek van de belasting over de toegevoegde waarde.]14;
c) voor de werken bedoeld in § 1, 1°, b), de persoon die een voorafgaande aangifte moet doen met het oog op de bescherming van de veiligheid en de gezondheid van de werknemers krachtens voormelde wet van 4 augustus 1996.]7
De voormelde Rijksdienst stelt een elektronische kopie van de ontvangen meldingen ter beschikking van de bevoegde diensten van de Federale overheidsdienst Financiën.
Deze meldingen worden ter beschikking gesteld van de inspectiediensten, bedoeld in [2 artikel 16, 1°, van het Sociaal Strafwetboek]2, die er om vragen.
§ 8. De aannemer of diegene die met hem wordt gelijkgesteld, die zich niet schikt naar de verplichtingen van § 7, eerste lid, is aan voormelde Rijksdienst een som verschuldigd gelijk aan 5 pct. van het totaal bedrag van de werken, exclusief de belasting over de toegevoegde waarde, die niet aan de Rijksdienst werden gemeld. De som die bij de aannemer gevorderd wordt, wordt verminderd met het bedrag dat daadwerkelijk werd betaald aan de Rijksdienst door de onderaannemer met toepassing van de bepaling van het hierna volgende lid.
De onderaannemer die zich niet schikt naar de bepalingen van § 7, tweede lid, is aan de Rijksdienst een som verschuldigd gelijk aan 5 pct. van het totaal bedrag van de werken, exclusief de belasting over de toegevoegde waarde, die hij heeft toevertrouwd aan zijn onderaannemer of aan zijn onderaannemers.
[1 ...]1
§ 9. [7 De Koning kan de toepassing van de §§ 7 en 8 beperken tot de werken waarvan het totaal bedrag hoger is dan een door Hem te bepalen bedrag en waarvoor geen beroep is gedaan op een onderaannemer.
```

### royal-decree-38-1967 p-d12402609870d65fa559f543 (context by lk-33654d54-2488-4afc-979e-ba0b2b867810)

```text
§ 7. Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in § 1 vermelde werken
uitsluitend voor privédoeleinden laat uitvoeren.
```

### recovery-code-art-55 p-09cd636441a49a7fcd17daae (context by lk-33654d54-2488-4afc-979e-ba0b2b867810)

```text
Art. 55 treedt in werking op 01.01.2020 (art. 2 en 139, 1ste lid, W 13.04.2019 - B.S. 30.04.2019; Numac: 2019041000)
[De Koning kan voor iedere categorie van schuldvordering een vroegere datum van inwerkingtreding bepalen (art. 139, 2de lid, W 13.04.2019 - B.S. 30.04.2019; Numac: 2019041000)]
```

### recovery-code-art-55 p-0092b24d6492a5a0f04cfbbd (cited by lk-33654d54-2488-4afc-979e-ba0b2b867810)

```text
§ 1. De opdrachtgever die voor de in artikel 53, eerste lid, 1°, vermelde werken, een deel of het geheel van de prijs betaalt aan een aannemer die op het ogenblik van de betaling fiscale en niet-fiscale schulden heeft, is verplicht bij die betaling 15 percent van het door hem verschuldigde bedrag, exclusief belasting over de toegevoegde waarde, in te houden en te storten aan de door de Koning aangewezen ambtenaar volgens de door Hem bepaalde modaliteiten.
```

### recovery-code-art-55 p-0efd8e5d3aecc5d521db4e14 (context by lk-33654d54-2488-4afc-979e-ba0b2b867810)

```text
§ 2. De aannemer die voor de in artikel 53, eerste lid, 1°, vermelde werken, een deel of het geheel van de prijs betaalt aan een onderaannemer die op het ogenblik van de betaling fiscale en niet-fiscale schulden heeft, is verplicht bij die betaling 15 percent van het door hem verschuldigde bedrag, exclusief belasting over de toegevoegde waarde, in te houden en te storten aan de door de Koning aangewezen ambtenaar volgens de door Hem bepaalde modaliteiten.
```

### royal-decree-38-1967 p-0816f0ee3c579c91e09a22ad (context by lk-33654d54-2488-4afc-979e-ba0b2b867810)

```text
§ 3. Overeenkomstig artikel 20, § 1, vierde lid, c) delen de sociale verzekeringsfondsen de gegevens inzake de
openstaande sociale schulden van hun aangeslotenen, hierbij een onderscheid makend tussen de hoofdsom en
de aanhorigheden, ten laatste binnen de vijf werkdagen volgend op elke wijziging, mee aan het Rijksinstituut voor
de sociale verzekeringen der zelfstandigen.
```

### royal-decree-2014-02-11 p-63490c14082e0a2dd21008eb (context by lk-36a64107-8337-4258-b03c-b88e9eb77551)

```text
Art. 6. De Rijksdienst voor Sociale Zekerheid staat garant voor de bewaring van de gegevens gedurende zeven jaar en voor de stabiliteit ervan.
Afdeling 3. - De inlichtingen die het systeem moet bevatten betreffende de op te nemen gegevens en de gegevens die niet moeten worden geregistreerd als ze voor de overheid al elders elektronisch beschikbaar zijn en die kunnen worden gebruikt in het kader van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk
```

### royal-decree-2014-02-11 p-05589211e3b61fe065fc616f (cited by lk-36a64107-8337-4258-b03c-b88e9eb77551, lk-38d3de0b-d1fb-4004-ac00-42b3322d7405)

```text
Art. 7. Bij de registratie van de aanwezigheden dienen de volgende gegevens te worden meegedeeld :
1° het nummer van het Rijksregister bedoeld in artikel 2, tweede lid, van de wet van 8 augustus 1983 tot regeling van een Rijksregister van de natuurlijke personen of het nummer bedoeld in artikel 4, § 2, derde lid, van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid.
Voor buitenlandse werknemers die in België werkzaam zijn, kunnen die gegevens worden vervangen door het nummer van het ontvangstbewijs L1 wanneer de betrokken werknemer het voorwerp moet zijn van de in artikel 139 van de programmawet (I) van 27 december 2006 bedoelde voorafgaande melding voor gedetacheerde werknemers.
Voor buitenlandse zelfstandigen die in België werkzaam zijn, kunnen die gegevens worden vervangen door het nummer van het ontvangstbewijs L1 wanneer de betrokken zelfstandige, actieve vennoot, zaakvoerder, meewerkende echtgenoot of helper het voorwerp moet zijn van de in artikel 153 van de programmawet (I) van 27 december 2006 bedoelde voorafgaande melding voor gedetacheerde zelfstandigen;
2° het ondernemingsnummer van de onderneming waarvoor de werknemer prestaties verricht of, in het geval van een zelfstandige, een actieve vennoot, een zaakvoerder, een meewerkende echtgenoot of een helper, het ondernemingsnummer van diens onderneming of van de onderneming die hij helpt;
3° het identificatienummer van de melding van werken bedoeld in artikel 30 van het koninklijk besluit van 27 december 2007 tot uitvoering van de artikelen 400, 403, 404 en 406 van het Wetboek van de inkomstenbelastingen 1992 en van de artikelen 12, 30bis en 30ter van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en van artikel 6ter van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk;
4° het tijdstip van de registratie. Dat tijdstip komt overeen met de tijdstempel die door de Rijksdienst voor Sociale Zekerheid wordt geplaatst bij ontvangst van een formeel geldige aanwezigheidsregistratie. Wanneer een registratie wordt uitgevoerd een of meer dagen vóór de dag(en) van aanwezigheid waarop die betrekking heeft, dient (dienen) de dag(en) van effectieve aanwezigheid te worden meegedeeld.
De vergelijking van voornoemde gegevens met diverse authentieke bronnen laat toe de krachtens dit besluit vereiste gegevens eruit af te leiden.
Voornoemde Rijksdienst behoudt zich het recht voor andere beschikbare gegevens te raadplegen of te combineren mits dit het mogelijk maakt er rechtstreeks of onrechtstreeks krachtens dit besluit vereiste gegevens uit af te leiden.
```

### royal-decree-2014-02-11 p-d09c68cacab759c5260617ca (cited by lk-36a64107-8337-4258-b03c-b88e9eb77551, lk-38d3de0b-d1fb-4004-ac00-42b3322d7405)

```text
Art. 8. De inlichtingen voortvloeiend uit de in artikel 7 vermelde unieke identificatiesleutels zijn:
1° voor de identificatiegegevens van de natuurlijke persoon : naam, voornamen, nationaliteit en geboortedatum;
2° voor de arbeidsplaats : naargelang van het geval, het postadres, de geografische omschrijving van de ligging van de tijdelijke of de mobiele bouwplaats of de coördinaten van de ligging van de arbeidsplaats bepaald met behulp van een geolokalisatiesysteem;
3° de hoedanigheid waarin een natuurlijke persoon prestaties verricht op de tijdelijke of de mobiele bouwplaats.
Volgende hoedanigheden worden in aanmerking genomen : werknemer, zelfstandige, werkgever, vertegenwoordiger van de opdrachtgever, bouwdirectie belast met de controle op de uitvoering indien het een natuurlijke persoon betreft of diens vertegenwoordiger, bouwdirectie belast met het ontwerp indien het een natuurlijke persoon betreft of diens vertegenwoordiger, projectcoördinator, coördinator van de uitvoering;
4° voor de identificatiegegevens van de werkgever wanneer de natuurlijke persoon een werknemer is : het ondernemingsnummer, de naam, het adres en de rechtsvorm;
5° indien de natuurlijke persoon een zelfstandige is, de identificatiegegevens van de natuurlijke of rechtspersoon in wiens opdracht een werk wordt uitgevoerd, namelijk het ondernemingsnummer van de medecontractant of het nummer van het Rijksregister bedoeld in artikel 2, tweede lid, van de wet van 8 augustus 1983 tot regeling van een Rijksregister van de natuurlijke personen of het nummer bedoeld in artikel 4, § 2, derde lid, van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid indien het een natuurlijke persoon betreft;
6° het tijdstip van de registratie :
Ingeval van onmiddellijke registratie, het tijdstip waarop de verzonden gegevens in de gegevensbank worden geregistreerd. Hiertoe plaatst de Rijksdienst voor Sociale Zekerheid een tijdstempel bij ontvangst van die gegevens.
Ingeval van anticipatieve registratie, het tijdstip waarop de verzonden gegevens in de gegevensbank worden geregistreerd. Hiertoe plaatst de Rijksdienst voor Sociale Zekerheid een tijdstempel bij ontvangst van die gegevens. Hetzelfde geldt wanneer de betrokken gegevens worden gewijzigd of geannuleerd overeenkomstig artikel 10.
HOOFDSTUK 2. - Uitvoering van artikel 31ter, § 1, tweede lid, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk : gelijkwaardige minimumwaarborgen waaraan de in artikel 31ter, § 1, eerste lid, 2°, van dezelfde wet bedoelde andere registratiewijze moet voldoen
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-c603c4996ac6e7824e269587 (context by lk-36a64107-8337-4258-b03c-b88e9eb77551)

```text
Art. 2. In artikel 4 van hetzelfde besluit, worden de woorden "tegelijk" en de woorden "wanneer die op de arbeidsplaats plaatsvindt of een anticipatieve registratie wanneer die plaatsvindt overeenkomstig artikel 31ter, § 1, eerste lid, 2°, van voornoemde wet van 4 augustus 1996", opgeheven.
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-8277d5f64c7644bb84f890c4 (cited by lk-36a64107-8337-4258-b03c-b88e9eb77551, lk-38d3de0b-d1fb-4004-ac00-42b3322d7405)

```text
Art. 3. In artikel 7, 4°, van hetzelfde besluit wordt de laatste zin, die aanvangt met de woorden "Wanneer een registratie" en eindigt met de woorden "te worden meegedeeld.", opgeheven.
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-f546d0b63c25d6d5a5e07ee9 (cited by lk-36a64107-8337-4258-b03c-b88e9eb77551, lk-38d3de0b-d1fb-4004-ac00-42b3322d7405)

```text
Art. 4. In artikel 8 van hetzelfde besluit wordt de bepaling onder 6° vervangen als volgt:
"6° het tijdstip van de registratie: het tijdstip waarop de verzonden gegevens in de gegevensbank worden geregistreerd. Hiertoe plaatst de Rijksdienst voor Sociale Zekerheid een tijdstempel bij ontvangst van die gegevens.".
```

### programme-act-2026 p-217a232c81a3b94c5be967dc (cited by lk-36a64107-8337-4258-b03c-b88e9eb77551, lk-c864e5b5-b6e1-4b94-b5b6-7f4b280d29ad)

```text
Art. 123. Dit hoofdstuk treedt in werking op 1 juli 2026.
Wat echter artikel 6/5 van het koninklijk besluit van 1 juli 2011 tot uitvoering van de artikelen 16, 13°, 17, 20, 63, 70 en 88 van het Sociaal Strafwetboek en tot bepaling van de datum van inwerkingtreding van de wet van 2 juni 2010 houdende bepalingen van sociaal strafrecht betreft, blijft dit van toepassing op overtredingen die vóór die datum zijn begaan, zelfs als ze worden vastgesteld vanaf 1 juli 2026.
TITEL 6. - Strijd tegen sociale fraude
HOOFDSTUK 1. - Wijzigingen betreffende de verplichte registratie op tijdelijke of mobiele bouwplaatsen
Afdeling 1. - Wijziging van hoofdstuk 5 van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk
```

### programme-act-2026 p-6393a50b6bff817441c78085 (cited by lk-36a64107-8337-4258-b03c-b88e9eb77551, lk-c864e5b5-b6e1-4b94-b5b6-7f4b280d29ad)

```text
Art. 124. In artikel 31ter, § 2, eerste lid, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk, ingevoegd bij de wet van 8 december 2013, worden de volgende wijzigingen aangebracht:
a) de bepaling onder 5° wordt vervangen als volgt:
"5° wanneer de natuurlijke persoon een zelfstandige of een helper is, het ondernemingsnummer van diens onderneming of van de onderneming die hij helpt;";
b) de bepaling onder 6° wordt vervangen als volgt:
"6° het tijdstip van de registratie van elke aankomst op de tijdelijke of mobiele bouwplaats en dat van elk vertrek van de tijdelijke of mobiele bouwplaats;";
c) het lid wordt aangevuld met de bepaling onder 7°, luidende:
"7° het identificatienummer van de melding van werken bedoeld in artikel 30 van het koninklijk besluit van 27 december 2007 tot uitvoering van het artikel 53 van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen en van de artikelen 12, 30bis en 30ter van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en van artikel 6ter van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk.".
```

### programme-act-2026 p-53b2450c31c8663d5ce8efed (context by lk-36a64107-8337-4258-b03c-b88e9eb77551)

```text
Art. 125. In artikel 31quater, § 2, van dezelfde wet, ingevoegd bij de wet van 8 december 2013, en gewijzigd door de wet van 26 december 2022, worden de volgende wijzigingen aangebracht:
1° het eerste lid wordt vervangen als volgt:
"De in paragraaf 1 bedoelde personen zijn verantwoordelijk voor de levering, de plaatsing en de goede werking van het registratieapparaat op de tijdelijke of mobiele bouwplaats.";
2° het tweede lid wordt opgeheven.
```

### programme-act-2026 p-6f45c7903d3e138bf58d2fab (context by lk-36a64107-8337-4258-b03c-b88e9eb77551, lk-c864e5b5-b6e1-4b94-b5b6-7f4b280d29ad)

```text
Art. 128. In artikel 31septies, eerste lid, van dezelfde wet, ingevoegd bij de wet van 8 december 2013, worden de woorden "een voorafgaande machtiging vanwege de afdeling sociale zekerheid van het sectoraal comité van de sociale zekerheid en van de gezondheid bedoeld in artikel 37 van voormelde wet" vervangen door de woorden "een voorafgaande beraadslaging vanwege de kamer sociale zekerheid en gezondheid van het informatieveiligheidscomité bedoeld in artikel 41 van voormelde wet".
```

### programme-act-2026 p-47597634d45b168bbc6e784a (cited by lk-36a64107-8337-4258-b03c-b88e9eb77551)

```text
Art. 129. Deze afdeling treedt in werking op de door de Koning te bepalen datum en uiterlijk op 1 januari 2027.
Afdeling 2. - Wijziging van het Sociaal Strafwetboek
```

### programme-act-2026 p-b279b0d240c651b857093dd1 (context by lk-36a64107-8337-4258-b03c-b88e9eb77551)

```text
Art. 130. In artikel 132/1 van het Sociaal Strafwetboek, ingevoegd bij de wet van 29 februari 2016, worden de woorden "en dagelijks registreert op de bouwplaats" vervangen door de woorden "op de bouwplaats registreert bij elke aankomst en elk vertrek".
```

### welfare-act-1996 p-d03fc06e3dd6188a0260f476 (cited by lk-36a64107-8337-4258-b03c-b88e9eb77551, lk-c864e5b5-b6e1-4b94-b5b6-7f4b280d29ad)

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

### welfare-act-1996 p-fee3bfac3d569f2235fc79c7 (cited by lk-36a64107-8337-4258-b03c-b88e9eb77551, lk-c864e5b5-b6e1-4b94-b5b6-7f4b280d29ad)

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

### welfare-act-1996 p-0a8f45901d2b6dd94223209b (context by lk-36a64107-8337-4258-b03c-b88e9eb77551)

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

### rsz-ciao-leaflet-construction p-4edcc0eb2095a8d3b70bae2e (cited by lk-36a64107-8337-4258-b03c-b88e9eb77551)

```text
Vanaf 1 april 2027 wijzigt de registratie Hoe doe je dat?
van aanwezigheden voor wie werken in
Je kunt je aanwezigheid op twee manieren registreren.
onroerende staat uitvoert of stortklaar beton
levert. Vanaf die datum moet je zelf, in ‘real 1. Met een smartphone
time’, je aanwezigheid op de werkplaats
Als je werkgever vraagt dat je je registreert met een
registreren. smartphone, heb je drie mogelijkheden:
• Je gaat naar de eigen app van je werkgever, waar je je
Dat doe je gemakkelijk en snel via een
aanwezigheid registreert.
smartphone of een toepassing van je
• Je krijgt van je werkgever een QR-code of een weblink.
werkgever. Die brengt je naar Check in and out at work, waar je je
aanwezigheid registreert.
• Je gaat zelf naar de onlinedienst Check in and out
at work, waar je de nodige gegevens invult en de
Waarom moet je dit doen? registratie uitvoert.
Met deze verplichting wil de overheid weten wie er op de Hou wel rekening met het volgende:
werkplek aanwezig is in het kader van de veiligheid van • Bij de laatste twee mogelijkheden moet je je
```

### rsz-ciao-leaflet-construction p-adb995d376d6050a86c68b41 (cited by lk-36a64107-8337-4258-b03c-b88e9eb77551)

```text
de werkplek en om sociale fraudebestrijding efficiënter aanmelden met Itsme of de MyGov app. Installeer dus
te maken. zeker één van deze apps. Niet-Belgen melden zich aan
via eIDAS of e-mail TOTP.
• Activeer de geolocatie op de smartphone.
Wanneer moet je je registreren? 2. Met je badge of een ander middel
Je werkgever kan er ook voor kiezen om de registratie
Je moet registreren wanneer je: automatisch uit te voeren als je je registreert met je
• aankomt op de werkplaats (IN) badge of met een ander middel van je werkgever.
Voer je werken in onroerende • de werkplaats verlaat (OUT)
staat uit of lever je stortklaar Je moet je aanwezigheid onmiddellijk en ter plaatse
(in ‘real time’) registreren.
beton?
Meer informatie
Dan moet je vanaf 1 april 2027 Twijfel je ergens over?
Wie doet wat? Neem dan zeker contact op met je werkgever.
zelf je aanwezigheid op de
Je registreert je aanwezigheid in Als je deze informatie graag met wat meer
werkplek registreren, in real een onlinedienst van de overheid: details naleest, scan dan de code of bezoek
checkinandout.fgov.be.
time. Check in and out at work.
```

### rsz-ciao-leaflet-construction p-e269421b5f32aa4a895c40c4 (context by lk-36a64107-8337-4258-b03c-b88e9eb77551)

```text
Vraag aan je werkgever hoe je
de registratie uitvoert.
Jij kunt je registratie nakijken
en je werkgever kan dat ook.
FEDERALE OVERHEIDSDIENST
Werkgelegenheid, Arbeid
en Sociaal Overleg
Check in and out at work
```

### workinginbelgium-check-in-and-out-at-work p-a53c00ce5168b386219d146c (context by lk-36a64107-8337-4258-b03c-b88e9eb77551)

```text
Voor buitenlandse werknemers en zelfstandigen
Om toegang te krijgen tot de beveiligde onlinedienst Check in and out at work, moeten buitenlandse werknemers en zelfstandigen beschikken over erkende digitale sleutels zoals itsme, eIDAS of met een veiligheidscode per e-mail of in een mobiele app (TOTP).
```

### workinginbelgium-check-in-and-out-at-work p-b2dd237a13f00425e4e4ca50 (cited by lk-36a64107-8337-4258-b03c-b88e9eb77551)

```text
Erkende digitale sleutels om u aan te melden bij Check in and out at work
Meld u aan bij Check in and out at work met een van de volgende digitale sleutels:
MyGov.be: deze optie kunt u gebruiken als u een Belgische elektronische identiteitskaart hebt. Meer informatie vindt u op de helpcentrum-pagina van de MyGov.be website.
itsme: deze optie kunt u gebruiken als u een Belgische elektronische identiteitskaart hebt. Meer informatie vindt u op de itsme-pagina van het CSAM-Helpcentrum
eIDAS: deze digitale sleutel kunt u gebruiken als u geen Belgische identiteitskaart hebt, maar wel een ander erkend Europees elektronisch identificatiemiddel. Om te weten of uw elektronisch identificatiemiddel in aanmerking komt, kiest u bij het aanmelden ‘Aanmelden met een elektronisch identificatiemiddel erkend op Europees niveau’. U krijgt dan een overzicht van de landen die een actief elektronisch identificatiemiddel hebben.
Wanneer u zich voor het eerst aanmeldt met eIDAS, hebt u uw Europees elektronisch identificatiemiddel, uw e-mailadres en uw telefoonnummer nodig. Als u geen Belgisch rijksregisternummer of BIS-nummer hebt, zal er een nummer aangemaakt worden. Meer informatie vindt u op de eIDAS-pagina van het CSAM-Helpcentrum.
E-mail TOTP: ondersteunt uw land de digitale sleutels itsme of eIDAS niet, of hebt u geen Belgisch nationaal identificatienummer (BIS-nummer)? Dan moet u een afspraak maken voor een videogesprek met Sigedis, de partner van de instellingen voor sociale zekerheid op het vlak van persoonsidentificatie. Die afspraak maakt u op de belgianID-website. Via controle van een aantal documenten gaat Sigedis na of u al een BIS-nummer hebt. Hebt u er geen, dan maakt Sigedis een nummer voor u aan. Via het videogesprek helpt Sigedis u om een digitale sleutel te krijgen.
```

### workinginbelgium-check-in-and-out-at-work p-3259d9da7471d04c34726735 (context by lk-36a64107-8337-4258-b03c-b88e9eb77551)

```text
Wettelijke basis
De wettelijke basis voor de aanwezigheidsregistratie in de schoonmaaksector vindt u in de Programmawet 26/12/2022, titel 4, hoofdstuk 1, art. 22 tot 48, en hoofdstuk 2, art. 49 (§9 art. 30 bis van de wet van 27/06/69).
De wettelijke basis van de aanwezigheidsregistratie voor werken in onroerende staat, met uitzondering van schoonmaakactiviteiten, en de levering van stortklaar beton vindt u in afdeling 4 van hoofdstuk V van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van het werk.
```

### nar-advice-2465-attendance-registration p-d037e9c12335499c2a8986ae (cited by lk-36a64107-8337-4258-b03c-b88e9eb77551)

```text
 De hoofdaannemer moet aan alle actoren in de keten duidelijk meedelen dat het
om een werf van meer dan 500.000 euro gaat; die informatie moet in de applicatie
van de RSZ worden vermeld;
Advies nr. 2.465 8
 De onderaannemers worden door hun opdrachtgevers contractueel op de hoogte
gebracht van de applicatie en, in voorkomend geval, van het check-in-check-out-
systeem;
 De werkgever moet zijn personeel vooraf op de hoogte stellen van de registratie-
plicht, hetzij via de arbeidsovereenkomst, hetzij via het arbeidsreglement;
 De werknemer moet zijn aanwezigheid correct registreren bij elke aankomst op en
elk vertrek van de bouwplaats.
2.2.5 Aandachtspunten met betrekking tot de onlinedienst
- Geolokalisatie
De Raad wijst op het belang van geolokalisatie, zowel om veiligheidsredenen als
voor een doeltreffende controle van de aanwezigheden.
Hij heeft ook kennis kunnen nemen van de praktische moeilijkheden die gepaard
gaan met geolokalisatie bij het gebruik van de onlinedienst voor aanwezigheids-
registratie, met name wanneer bouwplaatsen dicht in elkaars buurt liggen of wan-
neer de gegevens van het "track and trace"-systeem onjuist zijn.
Hij vraagt dat er concrete oplossingen worden gevonden voor de eventuele pro-
```

### nar-advice-2465-attendance-registration p-ff8c879ceb6c69353102cf94 (cited by lk-36a64107-8337-4258-b03c-b88e9eb77551)

```text
blemen die voortvloeien uit de geolokalisatie van personen die op bouwplaatsen
aanwezig zijn.
- Gegevens van de applicatie
De Raad acht het noodzakelijk dat zowel de werknemers als de ondernemingen
kennis kunnen nemen van de gegevens in de applicatie.
- Administratieve vereenvoudiging
De Raad vraagt na te gaan welke documenten niet meer verplicht zouden zijn als
gevolg van die nieuwe verplichting.
Advies nr. 2.465 9
2.2.6 Digitale inclusie
De Raad zou willen dat er bijzondere aandacht wordt besteed aan personen die met
de digitale kloof worden geconfronteerd.
Hij stelt daarom voor om te voorzien in adequate begeleiding en om in overleg met
de betrokken sectoren oplossingen uit te werken, om ervoor te zorgen dat die perso-
nen kunnen voldoen aan de verplichting om hun aanwezigheid (IN-OUT) op bouw-
plaatsen te registreren. Om elke vorm van rechtsonzekerheid te voorkomen, moeten
de modaliteiten van die oplossingen nauwkeurig en officieel worden vastgelegd.
2.2.7 ConstruBadge
In het kader van zijn werkzaamheden heeft de Raad kennisgenomen van het feit dat
er, in overleg met de sociale partners van de bouwsector, een persoonlijk visueel
```

### nar-advice-2465-attendance-registration p-3e98360e5e84f441bf0d12c0 (context by lk-36a64107-8337-4258-b03c-b88e9eb77551)

```text
identificatiemiddel voor elke werknemer in de sector wordt ontwikkeld: de Constru-
Badge.
Hij vraagt dan ook dat er, in samenwerking met de RSZ, wettelijke en reglementaire
maatregelen zouden worden genomen om ervoor te zorgen dat het ConstruBadge-
systeem wordt opgenomen in de wet van 4 augustus 1996 betreffende het welzijn
van werknemers bij de uitvoering van hun werk.
***
Advies nr. 2.465 10
```

### nar-advice-2465-attendance-registration p-4285dc389eb540e669b39235 (context by lk-36a64107-8337-4258-b03c-b88e9eb77551)

```text
Artikel 132/1 van het Sociaal Strafwetboek voorziet echter al sinds 2016 in een ad-
ministratieve boete (sanctie van niveau 1) voor elke persoon die op een bouwplaats
aanwezig is en niet voldoet aan de verplichting om zijn aanwezigheid te registreren.
In strijd met dit beginsel en zoals bevestigd door de beleidscel, wordt artikel 132/1 in
de praktijk evenwel niet toegepast: de administratieve boetes worden door de sociale
inspectie nog steeds aan de werkgever gericht in plaats van aan de werknemer.
Gezien de verscherping van de verplichte aanwezigheidsregistratie is het van cruci-
aal belang dat het in geval van een inbreuk de werknemer is die verantwoordelijk
wordt gehouden voor de verplichting om zijn aanwezigheid te registreren. Alleen hij
weet op het moment zelf wanneer hij de bouwplaats betreedt en verlaat.
De verantwoordelijkheid van de werknemer moet dus opnieuw worden gedefinieerd
in de wet van 4 augustus 1996, want volgens het ter advies voorgelegde voorontwerp
van wet, zou de registratieplicht enkel worden aangevuld met de woorden "bij elke
aankomst op en elk vertrek van de bouwplaats". Die wijziging volstaat niet om een
verandering in de praktijk van de sociale inspectiediensten te bewerkstelligen. Om te
garanderen dat de overdracht van verantwoordelijkheid daadwerkelijk wordt toege-
past, zijn de leden die de werkgeversorganisaties vertegenwoordigen, van mening
dat een volledige herformulering van de artikelen 31bis tot 31octies van de wet van
4 augustus 1996 onvermijdelijk is. Met het nieuwe registratiesysteem zal de wetgever
eenieders verantwoordelijkheden duidelijk moeten definiëren:
```

### rsz-checkinatwork-rest-user-guide-1-4 p-04504bc7505f89f235039925 (context by lk-36a64107-8337-4258-b03c-b88e9eb77551)

```text
Standaardverloop .................................................................................................................................................. 9
Creatie ............................................................................................................................................................... 9
Raadpleging ..................................................................................................................................................... 11
Verwerkingstermijnen ..................................................................................................................................... 11
De opmerkingen .................................................................................................................................................. 12
Technische documentatie ........................................................................................................................................ 15
RegisterInBulk ...................................................................................................................................................... 15
Beschrijving ..................................................................................................................................................... 15
Aanvraag.......................................................................................................................................................... 15
Antwoord ........................................................................................................................................................ 17
Voorbeeld ........................................................................................................................................................ 18
Read by id ............................................................................................................................................................ 21
Beschrijving ..................................................................................................................................................... 21
Aanvraag.......................................................................................................................................................... 21
Antwoord ........................................................................................................................................................ 21
Voorbeeld ........................................................................................................................................................ 24
Search .................................................................................................................................................................. 25
Beschrijving ..................................................................................................................................................... 25
Aanvraag.......................................................................................................................................................... 25
Andere parameters ......................................................................................................................................... 27
```

### rsz-checkinatwork-rest-user-guide-1-4 p-e443d6b05121348681387164 (cited by lk-36a64107-8337-4258-b03c-b88e9eb77551)

```text
Antwoord ........................................................................................................................................................ 27
Voorbeeld ........................................................................................................................................................ 28
Versie 1.4 2
Versie 1.4 3
Aanwezigheidsregistratie in de toepassing Check in and out
at work
Een aanwezigheidsregistratie komt overeen met het registreren van een IN- of OUT-beweging van een werker
op een arbeidsplaats.
Er zijn twee soorten registraties mogelijk afhankelijk van het werk dat wordt uitgevoerd:
• IN: begin van een prestatie of einde van een pauze, of aankomst op de werkplaats;
• OUT: einde van een prestatie of begin van een pauze, of vertrek van de werkplaats.
Elke aanwezigheidsregistratie bevat de volgende gegevens:
• De werker, geïdentificeerd aan de hand van zijn INSZ;
• De arbeidsplaats, geïdentificeerd aan de hand van geografische coördinaten of een adres;
• De datum en het tijdstip van registratie;
• De referte naar de aangifte in Catena waaraan de registratie gekoppeld is.
Check in and out at work (CIaO) is de toepassing waarmee aanwezigheidsregistraties van werkers in de
betrokken sectoren kunnen worden geregistreerd en geraadpleegd.
Er zijn twee manieren om registraties uit te voeren:
• via de mobiele toepassing CIaO;
```

### rsz-checkinatwork-rest-user-guide-1-4 p-f2d5dd83c742baa894a3013d (context by lk-36a64107-8337-4258-b03c-b88e9eb77551)

```text
• via de REST-webservice PresenceRegistration, eventueel geïntegreerd in een bestaand
registratiesysteem.
Dit document beschrijft de functionele aspecten van de REST-webservice PresenceRegistration.
Versie 1.4 4
Voorbereiding
Voor het gebruik van de REST-webservice PresenceRegistration moeten enkele voorbereidende stappen
worden uitgevoerd. Deze stappen worden beschreven in de REST-documentatie van de Sociale Zekerheid.
(https:/www.rest-documentation.socialsecurity.be)
Ondernemingen die al gebruikmaken van andere diensten van de Sociale Zekerheid, hebben mogelijk
bepaalde hieronder beschreven stappen al doorlopen.
De belangrijkste vereisten zijn:
• identificatie van de werkgever;
• het aanmaken of verkrijgen van een certificaat;
• het aanmaken van een webserviceaccount in Channel Management. (Activating and managing
your REST channel in Chaman | REST Documentation.)
Voor Check in and out at work moet het webserviceaccount:
• van het type REST zijn;
• beschikken over de beveiligde autorisatie "Check In And Out @ Work".
Versie 1.4 5
Swagger
```

### rsz-checkinatwork-rest-user-guide-1-4 p-27f47c25ea1f28fe65969d35 (cited by lk-36a64107-8337-4258-b03c-b88e9eb77551)

```text
type Ja een pauze, of aankomst op de werkplaats
"OUT"]
• OUT: einde van een prestatie of begin
van een pauze, of vertrek van de
werkplaats
De werkgever voor wie de aanwezigheid is
geregistreerd. Dit object mag slechts één van deze 2
eigenschappen bevatten:
• enterpriseNumber: string
employer Object Ja <^[0|1]\d{9}$>: het ondernemingsnummer
van de werkgever (Belgische werkgever)
• foreignVatNumber: string <maximale
lengte van 255>: het btw-nummer van de
werkgever (buitenlandse werkgever)
De werkplek waar de aanwezigheid is geregistreerd.
Dit object mag slechts een van deze 2
eigenschappen bevatten:
• coordinates: object: de coördinaten van
de werkplek waar de werker zijn
aanwezigheid registreert (in WGS84-
```

### rsz-checkinatwork-rest-user-guide-1-4 p-e43bae0c241df0173962e51e (cited by lk-36a64107-8337-4258-b03c-b88e9eb77551)

```text
formaat)
o longitude: number: de
lengtegraad van de
placeOfWork Object Ja
coördinaten (X)
o latitude: number: de
breedtegraad van de
coördinaten (Y)
• address : object: het adres van de
werkplaats. Gebruik geen afkorting.
o postcode : string : postcode
o municipaltyName : string :
gemeente
o streetName : string : straatnaam
o houseNumber : string :
huisnummer
o boxNumber : string : busnummer
contractualRelationshipRefere string <^[A-HJ- De referte aangifte (Catena) van het contract tussen
Ja de klant/opdrachtgever en de aangever
nce NP-Z0-9]{13}$>
```

### rsz-checkinatwork-rest-user-guide-1-4 p-ac55d5ce24a101d7f4eff046 (context by lk-36a64107-8337-4258-b03c-b88e9eb77551)

```text
Versie 1.4 16
Antwoord
Voor elke aanwezigheid die in de aanvraag is verzonden, is er een bijbehorend object in het antwoord:
{
"items": [
{...},
{...}
]
}
Elk object komt overeen met de onderstaande beschrijving:
Naam van de eigenschap Type waarde Verplicht Beschrijving
• Als er een fout is opgetreden, is deze
eigenschap leeg.
createdPresenceRegistration Object Nee • Als de aanwezigheidsregistratie succesvol
is opgeslagen, bevat deze eigenschap de
geregistreerde aanwezigheid (met het
unieke ID)
• Als er een fout is opgetreden, heeft dit
object 2 eigenschappen:
o presenceRegistrationSubmitted: beschrijft
```

### royal-decree-2014-02-11 p-4e854163fe3416e25ad9ebc5 (context by lk-36a64107-8337-4258-b03c-b88e9eb77551, lk-38d3de0b-d1fb-4004-ac00-42b3322d7405)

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
Dossiernummer : 2014021105
Naar boven
Naar boven
```

### royal-decree-2014-02-11 p-e58022b4c58a122767dd15ac (cited by lk-36a64107-8337-4258-b03c-b88e9eb77551, lk-38d3de0b-d1fb-4004-ac00-42b3322d7405)

```text
Titel
2014201196
11 FEBRUARI 2014. - Koninklijk besluit tot uitvoering van de artikelen 31ter, § 1, tweede lid en § 3, eerste lid, 31quinquies, vierde lid, 31sexies, § 2, derde en vierde lid en 31septies, derde lid van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk en van artikel 13 van de wet van 27 december 2012 tot invoering van de elektronische registratie van aanwezigheden op tijdelijke of mobiele bouwplaatsen(NOTA : Raadpleging van vroegere versies vanaf 21-02-2014 en tekstbijwerking tot 19-12-2022)
Bron: Sociale Zekerheid - Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 21 februari 2014
Nummer: 2014201196
bladzijde: 14399
Dossiernummer: 2014-02-11/05
Inwerkingtreding : 1 april 2014
1 gearchiveerde versie
2 uitvoeringbesluiten
```

### royal-decree-2014-02-11 p-18f3c1f7dec3f33eac8340dd (context by lk-36a64107-8337-4258-b03c-b88e9eb77551, lk-38d3de0b-d1fb-4004-ac00-42b3322d7405)

```text
Inhoudstafel
HOOFDSTUK 1. - Uitvoering van het artikel 31ter, § 3, eerste lid, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk
Afdeling 1. - De eigenschappen van het registratiesysteem
```

### welfare-act-1996 p-339778fe3192c901481f11f3 (context by lk-36a64107-8337-4258-b03c-b88e9eb77551, lk-c864e5b5-b6e1-4b94-b5b6-7f4b280d29ad)

```text
Art. 31. De werkgever is er toe gehouden alle maatregelen vastgesteld ter uitvoering van de artikelen 23,5° en 24 na te leven en te doen naleven door zijn werknemers.
Afdeling 4. [1 - Aanwezigheidsregistratiesysteem]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 6, 026; Inwerkingtreding : 01-01-2014
```

### royal-decree-2014-02-11 p-cc87c613fed49858e80450a0 (context by lk-38d3de0b-d1fb-4004-ac00-42b3322d7405)

```text
Art. 9. De registratie via een andere methode moet gebruik maken van een door voornoemde Rijksdienst ter beschikking gestelde elektronische interface die het mogelijk maakt de aanwezigheden hetzij onmiddellijk hetzij anticipatief te registreren onder de verantwoordelijkheid van de gebruiker ervan, en dit via apparaten extern aan de arbeidsplaats mits die voldoen aan dezelfde functionele, technische en veiligheidsvereisten als het in de artikelen 2 en 3 bedoelde apparaat en middel, die op de arbeidsplaats worden gebruikt.
```

### checkinatwork-amendment-royal-decree-2026-09-16 p-4ee23068a98e01805696b683 (context by lk-38d3de0b-d1fb-4004-ac00-42b3322d7405)

```text
Art. 5. In artikel 9 van hetzelfde besluit worden de woorden "hetzij onmiddellijk hetzij anticipatief" vervangen door het woord "onmiddellijk".
```

### rsz-checkinatwork-rest-user-guide-1-4 p-50448e0cddc6d6b5e135d684 (context by lk-38d3de0b-d1fb-4004-ac00-42b3322d7405)

```text
200 De aanwezigheid is succesvol geregistreerd.
• Het id dat in de aanvraag is vermeld, komt niet overeen met een aanwezigheid.
OF
404
• De aanwezigheid bestaat, maar is niet gekoppeld aan de werkgever (of zijn keten van
onderaannemers) die is gelinkt aan de token van de aanvraag.
In geval van een code 200 bevat het antwoord dus een object zoals:
Naam van de
Type waarde Beschrijving
eigenschap
Unieke technische ID van de aanwezigheidsregistratie (te gebruiken
id number
in het endpoint van de raadpleging)
string <date-
registrationDate De datum waarop de IN of OUT heeft plaatsgevonden
time>
string
ssin Het INSZ van de werker die de IN of OUT heeft gedaan
<^\d{11}$>
Versie 1.4 21
```

### rsz-checkinatwork-rest-user-guide-1-4 p-68ff7c556e98df0f784ab6a0 (cited by lk-38d3de0b-d1fb-4004-ac00-42b3322d7405)

```text
Het betreft de werker. Dit object bevat de volgende twee
eigenschappen:
worker Object
• givenName : string : de voornaam
• familyName : string : de familienaam
Type aanwezigheid:
string ["IN",
type • IN
"OUT"]
• OUT
De werkgever waarvoor de aanwezigheidsregistratie is
geregistreerd. Dit object mag slechts één van deze 2 eigenschappen
bevatten:
• enterpriseNumber : string <^[0|1]\d{9}$>: het
employer Object
ondernemingsnummer van de werkgever (Belgische
werkgever)
• foreignVatNumber : string <maximale lengte 255>: het BTW-
nummer van de werkgever (buitenlandse werkgever)
• name : string : benaming van de werkgever
```

### rsz-checkinatwork-rest-user-guide-1-4 p-49fb52ccdb1b96151cf17087 (context by lk-38d3de0b-d1fb-4004-ac00-42b3322d7405)

```text
De locatie waar de aanwezigheid is vastgelegd. Dit object mag
slechts één van deze 2 eigenschappen bevatten:
• coordinates: object: de coördinaten van de locatie waar de
werker zijn aanwezigheid registreert (in het WGS84-
formaat)
o longitude: number: de lengtegraad van de coördinaten (X)
placeOfWork Object o latitude: number: de breedtegraad van de coördinaten (Y)
• address : objet :het adres van de werkplaats. Gebruik geen
afkorting.
o postcode : string : postcode
o municipaltyName : string : gemeente
o streetName : string : straatnaam
o houseNumber : string : huisnummer
o boxNumber : string : busnummer
contractualRelatio string <^[A-HJ- De referte aangifte (Catena) van het contract tussen de
nshipReference NP-Z0-9]{13}$> klant/opdrachtgever en de aangever
activitySector string Activiteitssector in de Catena aangifte
Versie 1.4 22
activity string Beschrijft het type activiteit dat door de werker is uitgevoerd
(deprecated)
```

### rsz-checkinatwork-employer-management-guide p-22a7fc9a1fe8fc55b1ac4e79 (context by lk-38d3de0b-d1fb-4004-ac00-42b3322d7405)

```text
Rechtsboven bevindt zich de volgende informatie:
• Versie: versienummer en -datum van de applicatie
• Hulp nodig? URL naar de officiële site van de RSZ
• Notificaties: als werkgever kan u uw lijst met notificaties raadplegen door op de knop te
klikken. De meldingen bevatten informatie over wijzigingen die de RSZ heeft aangebracht in
een of meer van uw registraties. De wijzigingen kunnen betrekking hebben op het
ondernemingsnummer, het aangifte van werken-nummer of beide. Via de knop
kan u de gewijzigde registratie bekijken. U kan het bericht ook als gelezen markeren
of deze actie uitvoeren voor al uw meldingen .
Als het KBO-nummer aangepast wordt dan is de registratie enkel zichtbaar in de lijst met
prestaties van de nieuwe onderneming en niet meer in die van de onderneming waarvoor de
registratie oorspronkelijk gedaan werd.
• Taal: de door de gebruiker gekozen taal (de gebruiker heeft de mogelijkheid om de taal te
wijzigen: FR - NL - DE - EN).
N.B.: Als de taal wordt gewijzigd nadat een zoekopdracht werd uitgevoerd, blijven de
zoekfilters behouden.
• Icoon met de initialen van de onderneming: wanneer men op het icoon klikt, ziet men
‘Onderneming’ (profiel waarmee men aangemeld is) en de naam van de onderneming
waarvoor men zich heeft aangemeld. De gebruiker heeft ook de mogelijkheid om zich af te
melden.
```

### rsz-checkinatwork-employer-management-guide p-08256e122ca28d6ea4e0212b (cited by lk-38d3de0b-d1fb-4004-ac00-42b3322d7405)

```text
5
Consultatie
• Aan de linkerkant vindt de gebruiker een lijst met zoekvelden waarbij de datum van vandaag
vooraf is ingevuld in de vakken ’Datum van’ en ‘tot’.
• Aan de rechterkant vindt hij het ‘Overzicht van de prestaties’ die aan de zoekcriteria
voldoen.
De gebruiker ziet enkel de registraties waartoe hij toegang heeft, namelijk:
• de registraties van de werknemers van zijn onderneming en registraties van zijn
onderaannemers in de aangifte van werken,
• de registraties van werknemers die zich voor deze aangifte van werken geregistreerd
hebben zelfs als hun werkgever er geen deel van uitmaakt.
6
Tabel met de prestaties
De tabel bevat volgende kolommen die kunnen gefilterd/gesorteerd worden:
• Datum: datum van de registratie
• Nr. AVW: aangifte van werken-nummer
• Werkplaats: het adres van de werkplaats dat is verkregen door de omzetting van de gps-
coördinaten of handmatig is ingevoerd
• Werknemer: INSZ-nummer gevolgd door de voornaam en naam
• Onderneming: ondernemingsnummer gevolgd door de benaming van de onderneming als
```

### rsz-checkinatwork-employer-management-guide p-c4d9f8f7caa2883fb6a3ebde (context by lk-38d3de0b-d1fb-4004-ac00-42b3322d7405)

```text
deze kon worden opgehaald
• IN: uur van de IN-registratie
• OUT: uur van de OUT-registratie
• Status/Geldigheid: de status/de geldigheid van de registratie, met volgende mogelijkheden:
o Gecreëerd/geregistreerd: voor de behandeling van de registratie,
o Te verifiëren: als er een opmerking aanwezig is bij de registratie,
o Gevalideerd: als er geen opmerkingen zijn bij de registratie,
o Geannuleerd: als alle gerelateerde registraties werden geannuleerd,
o Aangepast: als de registratie aangepast werd door de RSZ.
Een lijn bevat de gegevens van de IN- en OUT-registratie.
De gebruiker kan de details van de lijn weergeven door op te klikken.
Om alle opengeplooide kaarten tegelijk te sluiten, volstaat het om op te klikken linksboven de
tabel.
7
Men ziet een kaart per type registratie. Een kaart bevat de volgende informatie:
• Type registratie: IN of OUT
• Datum en uur van de registratie: het tijdstip waarop de registratie werd gedaan
• : icoon dat toelaat een wijziging van een registratie aan te vragen bij de RSZ. Wanneer de
gebruiker op de enveloppe klikt, komt hij terecht op het formulier Check In and Out at Work.
De informatie over de medewerker en de registratie worden automatisch ingevuld in het
```

### pc124-cao-2014-06-12-working-time-organisation p-2b444c0684f87b10b1e0ac6e (context by lk-47f4b3e0-0e76-43ca-babb-bc2290a1078e)

```text
Artikel 6. Deze overeenkomst treedt in werking op en
wordt gesloten onder voorbehoud van goedkeuring door het Beperkt Comité van het
Paritair Comité voor het Bouwbedrijf.
De ondertekenende partijen:
• Voor de onderneming:
(naam)
(functie)
(handtekening)
• Voor elke vakbondsorganisatie:
(naam)
(functie)
(handtekening)
(naam)
(functie)
(handtekening)
(naam)
(functie)
(handtekening)
COMMISSION PARITAIRE DE LA CONSTRUCTION
Convention d'adhésion du .. de
```

### pc124-cao-2014-06-12-working-time-organisation p-b504ace78b675cc9a7849805 (cited by lk-47f4b3e0-0e76-43ca-babb-bc2290a1078e)

```text
l'entreprise
Cette convention d'adhésion dûment complétée, datée et signée doit être envoyée
en double exemplaire (original et copie certifiée conforme par l'employeur), pour
approbation par le Comité restreint de la Commission paritaire de la Construction,
au:
Président de la Commission paritaire de la Construction
Fonds de Sécurité d'Existence des Ouvriers de la Construction
Rue Royale 132 bte 1
1000 Bruxelles
```

### pc124-cao-2014-06-12-working-time-organisation p-947f30e4948809623f756d17 (context by lk-47f4b3e0-0e76-43ca-babb-bc2290a1078e)

```text
Article 1 er. Cette convention collective de travail est conclue entre:
• L'entreprise •
- domicile ou siège social :
- code postal • commune •
- téléphone •
- numéro d'immatriculation à l'O.N.S.S. •
- occupant travailleurs (ouvriers et employés) au 30 juin de.
l'année précédant celle de l'adhésion.
- représentée par
(nom et fonction)
et les organisations représentatives des travailleurs suivantes: 2
- La C.S.C. Bâtiment et Industrie, représentée par
(nom et fonction)
- La Centrale Générale, représentée par
(nom et fonction)
- La C.G.S.L.B., représentée par
(nom et fonction)
Date de la conclusion de la convention d'adhésion dans l'entreprise.
2 Cette convention doit être signée par un représentant de chacune des organisations syndicales
siégeant dans la Commission paritaire de la Construction qui sont représentées au sein de la délégation
```

### pc124-cao-2014-06-12-working-time-organisation p-22bff2fb6029b164e38a19ea (context by lk-47f4b3e0-0e76-43ca-babb-bc2290a1078e)

```text
artikel 7, paragraaf 3, bezorgt de werkgever een l'article 7, paragraphe 3, l'employeur remet à la
kopie van de behoorlijk ingevulde collectieve délégation syndicale une copie de la convention
toetredingsovereenkomst aan de vakbondsaf- collective d'adhésion dûment complétée.
vaardiging.
De collectieve toetredingsovereenkomst wordt La convention collective d'adhésion est signée par
getekend door de werkgever en een l'employeur et par un représentant de chacune des
vertegenwoordiger van elk van de vakorganisaties organisations syndicales siégeant au sein de la
die zitting hebben in het Paritair Comité voor het Commission paritaire de la construction et
Bouwbedrijf en die vertegenwoordigd zijn in de représentées au sein de la délégation syndicale de
vakbondsafvaardiging van de onderneming. l'entreprise.
Bij ontstentenis van een vakbondsafvaardiging in A défaut de délégation syndicale dans l'entreprise,
de onderneming, wordt de bij lid 1 bedoelde la convention visée à l'alinéa 1 er est signée par
overeenkomst getekend door de werkgever en een l'employeur et par un représentant d'au moins deux
vertegenwoordiger van minstens twee organisations syndicales qui siègent au sein de la
vakorganisaties die zitting hebben in het Paritair Commission paritaire de la construction et qui sont
Comité voor het Bouwbedrijf en die het meest les plus représentatives du personnel ouvrier de
representatief zijn voor het arbeiderspersoneel van l'entreprise.
de onderneming.
```

### pc124-cao-2014-06-12-working-time-organisation p-36d2b6d503811a773a397f8c (cited by lk-47f4b3e0-0e76-43ca-babb-bc2290a1078e)

```text
§ 2. De werkgever stuurt de overeenkomstig de § 2. L'employeur communique au Président de la
bepalingen van lid 1 en 2 van paragraaf 1 Commission paritaire de la construction la
ondertekende collectieve toetredingsovereenkomst convention collective d'adhésion signée confor-
naar de Voorzitter van het Paritair Comité voor het mément aux dispositions des alinéas 2 et 3 du
Bouwbedrijf. Deze overeenkomst wordt in twee paragraphe 1 er. Cette convention est communiquée
exemplaren opgestuurd, waarbij de kopie door de en double exemplaire, la copie étant certifiée
werkgever voor eensluidend met het origineel is conforme à l'original par l'employeur.
verklaard.
```

### pc124-cao-2014-06-12-working-time-organisation p-d5ae952339f1b1ba10a2f6fa (context by lk-47f4b3e0-0e76-43ca-babb-bc2290a1078e)

```text
§ 3. De organisaties die deze CAO hebben § 3. Les organisations signataires de cette CCT
ondertekend, verbinden zich uitdrukkelijk: s'engagent expressément:
• zich principieel niet te verzetten tegen de • à ne pas s'opposer par principe à
verhoging van de interne grens (artikel 26bis, l'augmentation à 143 heures maximum par
Arbeidstijdorganisatie — CAO — 12/06/2014— CCT — Organisation du temps de travail —4
eff2YeEr
eMENrer.4fflexe",020ffle/ //
```

### pc124-cao-2014-06-12-working-time-organisation p-bd70deb8bff18c17a1f207f3 (context by lk-47f4b3e0-0e76-43ca-babb-bc2290a1078e)

```text
§1 bis) of van het quotum overuren (artikel années de la limite interne (article 26bis,
26bis, §2bis) tot maximum 143 uur per jaar, §1erbis) ou du quota d'heures supplémentaires
(article 26bis, §2bis),
• niet te onderhandelen over bijkomende • à ne pas négocier d'avantages
voordelen bij de verhoging van de interne supplémentaires lors de l'augmentation à 143
grens (artikel 26bis, §1 bis) of van het quotum heures maximum par année de la limite interne
overuren (artikel 26bis, §2bis) tot maximum (article 26bis, §1erbis) ou du quota d'heures
143 per uur.jaar. supplémentaires (article 26bis, §2bis).
Afdeling 2. Goedkeurinasprocedure Section 2. Procédure d'approbation
```

### pc124-cao-2014-06-12-working-time-organisation p-39e6e5878da28573cb26b6a5 (cited by lk-47f4b3e0-0e76-43ca-babb-bc2290a1078e)

```text
Artikel 10. § 1. Het Beperkt Comité (artikel 44 van Article 10. § 1". Le Comité restreint (article 44 de
de CAC van 22 december 2005) spreekt zich uit bij la CCT du 22 décembre 2005) se prononce par
gemotiveerde beslissing. décision motivée.
Deze beslissing wordt genomen bij eenparigheid Cette décision est prise, à l'unanimité des
van de aanwezige leden, binnen een termijn van membres présents, dans un délai de six semaines
zes weken vanaf de datum waarop de Voorzitter à dater du jour de la réception, par le Président de
van het Paritair comité het volledige dossier heeft la Commission paritaire, du dossier complet tel que
ontvangen, zoals omschreven in paragraaf 2. défini au paragraphe 2.
Op gemotiveerd verzoek van een lid van het Sur demande motivée d'un membre du Comité
Beperkt Comité, kan de bij lid 1 bedoelde termijn restreint, le délai de six semaines visé à l'alinéa 1er
van zes weken met twee weken worden verlengd. peut être prolongé d'une période de deux
De Voorzitter van het Paritair comité brengt de semaines. Le Président de la Commission paritaire
werkgever op de hoogte van de verlenging van de informe l'employeur de la prolongation du délai.
termijn.
```

### pc124-cao-2014-06-12-working-time-organisation p-c8b8171120786a44943da725 (context by lk-47f4b3e0-0e76-43ca-babb-bc2290a1078e)

```text
§ 2. Het dossier is volledig wanneer het aile in § 2. Le dossier est complet lorsqu'il comporte tous
deze overeenkomst vastgestelde documenten en les documents et éléments déterminés par cette
elementen bevat. convention.
```

### pc124-cao-2014-06-12-working-time-organisation p-d2ca8b9298e38a1feaddaa38 (context by lk-47f4b3e0-0e76-43ca-babb-bc2290a1078e)

```text
§ 3. De bevoegdheid van het Beperkt Comité is § 3. La compétence du Comité restreint est
strikt beperkt tot het nazicht van de conformiteit strictement limitée à la vérification de la conformité
van de toetredingsovereenkomsten en -akten met des actes et des conventions d'adhésion aux
de bepalingen van deze overeenkomst. dispositions de cette convention.
```

### pc124-cao-2014-06-12-working-time-organisation p-2a7cc5943fd7a93f7153881a (cited by lk-47f4b3e0-0e76-43ca-babb-bc2290a1078e, lk-bdef07ad-8a87-4a47-bb51-ecf6dd554edd)

```text
Artikel 11. De Voorzitter van het Paritair comité Article 11. Le président de la Commission paritaire
brengt de werkgever binnen 8 dagen op de hoogte informe l'employeur dans les 8 jours de la décision
van de beslissing van het beperkt comité. arrêtée par le Comité restreint.
Indien binnen de in artikel 10 bedoelde termijn A défaut d'une décision dans le délai visé à l'article
geen beslissing wordt genomen, wordt de 10, la convention d'adhésion ou l'acte d'adhésion
toetredingsovereenkomst of -akte ais goedgekeurd est considéré comme ayant été approuvé.
beschouwd.
In geval van een gemotiveerde weigering tot En cas de refus motivé d'approbation dans le délai
goedkeuring binnen de in artikel 10 bedoelde visé à l'article 10, la convention ou l'acte
termijn, kan de toetredingsovereenkomst of -akte d'adhésion ne peuvent être considérés comme
niet worden beschouwd ais opgesteld in uitvoering ayant été établis en exécution de cette convention.
van deze overeenkomst.
Arbeidstijdorganisatie - CAO - 12/06/2014 - CCT - Organisation du temps de travail -5
Areme 7 4t 41/ .1e/A eeid:
Hoofdstuk 4 — Wijziging van de CAO van 22 Chapitre 4— Modification à la CCT du 22
december 2005 décembre 2005
```

### pc124-cao-2014-06-12-working-time-organisation p-119962e3159f3a08032b7d52 (cited by lk-47f4b3e0-0e76-43ca-babb-bc2290a1078e, lk-bdef07ad-8a87-4a47-bb51-ecf6dd554edd)

```text
Artikel 12. Er wordt een artikel 53b1s toegevoegd Article 12. Un article 53bis est ajouté dans le
in Hoofdstuk 7 (Andere arbeidsregelingen) van de Chapitre 7 (Autres régimes de travail) de la CCT du
CAO van 22 december 2005. Dit artikel luidt ais 22 décembre 2005. Cet article est libellé comme
volgt: suit:
"Artikel 53bis. § 1. Bi] afwijking van artikel 4,2° van "Article 53bis. § 1 er. Par dérogation à l'article 4, 2°
de wet van 6 april 1960 betreffende de uitvoering de la loi du 6 avril 1960 concernant l'exécution de
van bouvvwerken, is het toegestaan om in de travaux de construction, il est permis dans les
ondernemingen zoals bedoeld in artikel 1 op entreprises visées à l'article 1 er d'occuper le
zaterdag studenten te werk te stellen die samedi des étudiants qui suivent un enseignement
bouwonderwijs volgen. Deze tewerkstelling heeft construction. Cette occupation s'effectue
plaats overeenkomstig de regels betreffende de conformément aux règles relatives à l'occupation
tewerkstelling van studenten, meer bepaald met des étudiants, notamment en ce qui concerne la
betrekking tot de veiligheidsreglementering. Een réglementation de la sécurité. Une CCT distincte
afzonderlijke CAO regelt de procedureregels en de détermine les règles de procédure et les modalités
bijzondere voorwaarden voor deze tewerkstelling." particulières relatives à cette occupation."
Hoofdstuk 5— Wijziging van de CAO van 27 Chapitre 5— Modification à la CCT du 27
november 2008 novembre 2008
```

### pc124-cao-2014-06-12-working-time-organisation p-6e5f04348efbb0f794ad0884 (context by lk-47f4b3e0-0e76-43ca-babb-bc2290a1078e)

```text
artikel 26bis, § ibis en § 2bis, van de l'article 26bis § 1erbis et § 2bis de la loi du 16
arbeidswet van 16 maart 1971. mars 1971 sur travail.
Hoofdstuk 3- Uitvoering van artikel 26bis Chapitre 3- Mise en oeuvre de l'article
van de arbeidswet van 16 maart 1971 26bis de la loi du 16 mars 1971 sur le
travail
```

### pc124-cao-2014-06-12-working-time-organisation p-a0bcdb909fd2de118d0e473e (cited by lk-47f4b3e0-0e76-43ca-babb-bc2290a1078e)

```text
Artikel 4. De procedure van de toetredingsakte of Article 4. La procédure des actes ou des CCT
van de toetredingsovereenkomsten die door d'adhésion déterminée par les articles 7 et suivants
artikelen 7 en volgende van deze CAO wordt de cette CCT doit être suivie pour porter la limite
bepaald, moet nageleefd worden om de interne interne de 91 heures à 143 heures maximum par
grens in toepassing van artikel 26bis, §1 bis van de année en exécution de l'article 26bis, §1"bis de la
arbeidswet van 16 maart 1971 van 91 uur tot 143 loi du 16 mars 1971 sur le travail.
uur maximum per jaar te verhogen.
```

### pc124-cao-2014-06-12-working-time-organisation p-7d5aaa3f1ac2f5173032ec19 (context by lk-47f4b3e0-0e76-43ca-babb-bc2290a1078e)

```text
Artikel 5. §1. Zijn de overuren gebaseerd op artikel Article 5. §ler. Lorsque les heures supplémen-
25 (buitengewone vermeerdering van werk) of taires sont fondées sur l'article 25 (surcroît
```

### pc124-cao-2014-06-12-working-time-organisation p-4b41ac51315f844bc06b6c5e (cited by lk-47f4b3e0-0e76-43ca-babb-bc2290a1078e)

```text
artikel 26, § 1, 3° (arbeid die door een onvoorziene extraordinaire de travail) ou sur l'article 26, § 1', 3°
noodzakelijkheid wordt vereist) van de arbeidswet (travaux commandés par une nécessité imprévue)
van 16 maart 1971, dan moet de procedure van de de la loi du 16 mars 1971 sur le travail, la
toetredingsakte of van de toetredingsovereen- procédure des actes ou des OCT d'adhésion
komsten die door de artikelen 7 en volgende van déterminée par les articles 7 et suivants de cette
deze cao wordt bepaald nageleefd worden om de OCT doit être suivie pour porter de 91 heures à
interne grens en/of het aantal uren waarvoor de 143 heures maximum par année la limite interne
arbeider kan kiezen om niet te recupereren bij et/ou le nombre d'heures pour lesquelles l'ouvrier
toepassing van artikel 26bis, §2bis, van dezelfde peut choisir de ne pas récupérer en application de
wet van 91 uur tot 143 uur maximum per jaar te l'article 26bis, §2bis, de la même loi.»
verhogen.'
```

### pc124-cao-2014-06-12-working-time-organisation p-5bedb022b48629b69219fe68 (context by lk-47f4b3e0-0e76-43ca-babb-bc2290a1078e)

```text
§ 2. Zijn niet begrepen in dit maximum van 91 uur § 2. Ne sont pas comprises dans ce maximum de
(143 uur in geval van toetreding) per jaar waarvoor 91 heures (143 heures en cas d'adhésion) par
de arbeider kan kiezen om af te zien van année que l'ouvrier peut choisir de ne pas
inhaalrust, de uren gebaseerd op artikel 7 van het récupérer, les heures fondées sur l'article 7 de
KB nr. 213 van 26 september 1983. l'arrêté royal n° 213 du 26 septembre 1983.
Niettemin, wanneer de onderneming gebruik maakt Néanmoins, lorsque l'entreprise utilise l'article 7 de
van artikel 7 van het voormelde KB nr. 213, en de l'AR n° 213 précité et que l'ouvrier, outre
arbeider, naast de toepassing van deze l'application de ce régime de travail, dépasse
arbeidsregeling, ook overschrijdingen kent van de également les limites normales du temps de travail
normale arbeidsduurgrenzen in toepassing van de en application des articles 25 et/ou 26, §1 er, 3° de
artikelen 25 en/of 26, §1, 3° van de Arbeidswet van la loi du 16 mars 1971 sur le travail, le nombre
16 maart 1971, bedraagt het aantal uren waarvoor d'heures que l'ouvrier peut choisir de ne pas
de arbeider kan kiezen om af te zien van inhaalrust récupérer est égal à 180 heures maximum par
maximaal 180 uur per jaar. année.
Arbeidstijdorganisatie - CAO - 12/06/2014 - CCT - Organisation du temps de travail -2
mgeeveugagragreed, eV/ ,e.weeige2.r., /7.e/ .."/ „fgraffleSeffly/zize,y ././. y4
t
Het blijft de vrije keuze van de arbeider om al dan L'ouvrier garde la liberté du choix pour la récupéra-
niet af te zien van inhaalrust voor deze uren. tion ou non de ces heures
De syndicale delegatie heeft de bevoegdheid om La délégation syndicale a la compétence
```

### labour-act-1971 p-e680b244339027f674172ea0 (context by lk-47f4b3e0-0e76-43ca-babb-bc2290a1078e)

```text
Art. 26. <KBN225 07-12-1983,art. 5> § 1. De grenzen vastgesteld bij of krachtens de bepalingen van deze afdeling mogen door de werknemers van de onderneming overschreden worden voor het verrichten van :
1° arbeid om het hoofd te bieden aan een voorgekomen of dreigend ongeval;
2° dringende arbeid aan machines of materieel voor zover de uitvoering ervan buiten de arbeidsuren onontbeerlijk is om een ernstige belemmering van de normale werking van het bedrijf te voorkomen;
3° arbeid die door een onvoorziene noodzakelijkheid wordt vereist mits het voorafgaande akkoord van de vakbondsafvaardiging van de onderneming of indien men in de onmogelijkheid is om het akkoord te vragen, mits mededeling achteraf; de door de Koning aangewezen ambtenaar wordt in beide gevallen op de hoogte gebracht.
§ 2. De grenzen vastgesteld bij of krachtens de bepalingen van deze afdeling mogen worden overschreden voor de uitvoering voor rekening van een derde van :
1° arbeid om het hoofd te bieden aan een voorgekomen of dreigend ongeval;
2° dringende arbeid aan machines of materieel.
§ 3. De bepalingen van dit artikel doen geen afbreuk aan die van de artikelen 76 en 77 van de wetten op de mijnen, groeven en graverijen, gecoördineerd bij koninklijk besluit van 15 september 1919.
```

### labour-act-1971 p-121770d601780853e9c32a7a (cited by lk-47f4b3e0-0e76-43ca-babb-bc2290a1078e)

```text
Art. 26bis.<KBN 07-12-1983, art. 6> (§ 1. De overschrijdingen bedoeld in de artikelen 22, 1° en 2°, 23, 24, 25, en 26, § 1, 3°, en § 2, zijn enkel toegelaten op voorwaarde dat gedurende een periode van een trimester, gemiddeld niet langer dan 40 uren per week wordt gewerkt.
Die bepaling is eveneens van toepassing op de overschrijdingen begaan in strijd met de bepalingen van deze wet of van andere wetsbepalingen.
De referteperiode van een trimester kan worden verlengd tot ten hoogste een jaar :
- door de Koning;
- door een collectieve arbeidsovereenkomst gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
- of bij ontstentenis, door het arbeidsreglement (....) <W 1996-07-26/32, art. 38, 015; Inwerkingtreding : onbepaald >
(Ze kan echter enkel worden verlengd door de Koning of door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst indien ze toepasselijk is op nachtarbeiders. Voor de toepassing van dit lid dient onder nachtarbeider te worden verstaan, diegene die gewoonlijk tewerkgesteld wordt in een arbeidsregeling bedoeld in artikel 38, § 4.) <W 1998-12-04/31, art. 5, 1°, 019; Inwerkingtreding : 27-12-1998>
In geval van toepassing van de door artikel 20bis bepaalde afwijking, is de periode bedoeld in het eerste lid, voor de toepassing van de artikelen 25 en 26, dezelfde als de periode vastgesteld door de collectieve arbeidsovereenkomst of het arbeidsreglement.
Om dit gemiddelde te berekenen, wordt geen rekening gehouden met de overschrijdingen van de in de artikelen 19 en 20 vastgestelde grenzen die voortvloeien uit de toepassing [2 van de artikelen 25bis en]2 26, § 1, 1° en 2°.
De rustdagen bepaald bij de wet van 4 januari 1974 betreffende de feestdagen, alsmede door of krachtens een collectieve arbeidsovereenkomst, de periodes van schorsing van de uitvoering van de arbeidsovereenkomst bepaald in de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten en de rustdagen toegekend met toepassing van artikel 29, § 4, van deze wet, gelden als arbeidsduur voor de berekening van de gemiddelde arbeidsduur, bedoeld in het eerste lid.
[1 Achtste lid opgeheven.]1
Onder trimester in de zin van dit artikel wordt verstaan de periode gedekt door de uitbetalingen waarvan de sluitingsdag in eenzelfde kalenderkwartaal is gelegen.) <W 1994-12-21/31, art. 79, 011; Inwerkingtreding : 02-01-1995>
[1 § 1bis. [2 In de loop van de in paragraaf 1 bedoelde referteperiode mag op geen enkel ogenblik de totale duur van de verrichte arbeid de toegelaten gemiddelde arbeidsduur over dezelfde referteperiode, vermenigvuldigd met het aantal weken of delen van een week die reeds in deze referteperiode verlopen zijn, overschrijden met meer dan 143 uren.
Een collectieve arbeidsovereenkomst die door de Koning algemeen verbindend verklaard is, kan die grens van 143 uren verhogen.
[3 ...]3.]2]1
§ 2. De bij artikel 22, 3°, bedoelde overschrijdingen zijn enkel toegelaten op voorwaarde dat de inhaalrust die overeenstemt met de overschrijdingen van de bij artikel 19 vastgestelde grens van de wekelijkse arbeidsduur, toegekend worden binnen dertien weken die volgen op die overschrijdingen.
§ 2bis. [1 Op vraag van de werknemer worden 91 uren per kalenderjaar, gepresteerd overeenkomstig artikel 25 of artikel 26, § 1, 3°, niet aangerekend bij de berekening van het gemiddelde bedoeld in paragraaf 1 en niet in aanmerking genomen voor de naleving van de grens bedoeld bij paragraaf 1bis.
De werknemer moet deze vraag gesteld hebben nog voor de betaalperiode gedurende welke de prestaties werden verricht, verlopen is.
Deze 91 uren kunnen worden verhoogd tot 130 uren of tot 143 uren volgens de procedures vastgesteld door de Koning. In het kader van deze procedures kan de Koning toelaten om af te wijken van de artikelen 11 en 12 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen. Bij de toepassing van deze procedures, zal bijzondere aandacht besteed worden aan de werkgelegenheid, de gezondheid en veiligheid van de werknemers en de kwaliteit van de arbeid.]1
§ 3. (In geval van toepassing van de artikelen 25 en 26, § 2, en voor zover er niet gelijktijdig gebruik wordt gemaakt van de afwijking bedoeld bij artikel 20bis, mag het gemiddelde over de bij paragraaf 1 bepaalde periode overschreden worden ten belope van 65 uren of met een bij de Koning vastgesteld hoger aantal uren, op voorwaarde dat de inhaalrust toegekend wordt binnen drie maanden of binnen een door de Koning vastgestelde langere periode, volgend op de bij § 1 bedoelde periode waarin de overschrijding is gebeurd). <W 1985-01-22/30, art. 80, 002>
```

### labour-act-1971 p-b1b2620b0375fa0dd3c87764 (cited by lk-47f4b3e0-0e76-43ca-babb-bc2290a1078e)

```text
[1 Ingeval een hoger maximum dan 65 uren werd vastgesteld op grond van het vorige lid, kan de Koning de grens vastgesteld in paragraaf 1bis verhogen.]1
De inhaalrust moet worden toegekend naar rata van een volledige rustdag per overschrijding die de bij artikel 19 vastgestelde dagelijkse arbeidsduur bereikt. Zij moet samenvallen met een dag waarop de werknemer normaal zou hebben gewerkt indien hij in toepassing van dit artikel geen inhaalrust had genoten en telt als arbeidstijd voor de berekening van het bij § 1 bedoelde gemiddelde.
In de gevallen waarin zij niet binnen de bij het eerste lid bedoelde periode kan worden toegekend (wegens het bepaalde in het derde lid), wordt de inhaalrust toegekend binnen drie maanden die volgen op het einde van de periode waarin de inhaalrust niet kon worden toegekend. Indien de duur van deze laatste periode evenwel zes maanden overschrijdt, wordt de inhaalrust niet meer toegekend. <W 2005-07-03/46, art. 16, 024; Inwerkingtreding : 19-07-2005>
----------
(1)<W 2013-08-17/26, art. 3, 035; Inwerkingtreding : 01-10-2013 (zie KB 2013-09-11/02, art. 8). Overgangsbepalingen: art. 4>
(2)<W 2017-03-05/03, art. 5, 038; Inwerkingtreding : 01-02-2017>
(3)<W 2026-05-18/09, art. 3, 051; Inwerkingtreding : 01-04-2026>
```

### labour-act-1971 p-46e096d631cc5f1c5a58fbb5 (context by lk-47f4b3e0-0e76-43ca-babb-bc2290a1078e)

```text
Art. 26ter. (opgeheven) <W 1996-07-26/32, art. 39, 015; Inwerkingtreding : onbepaald >
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-591fc85f3c2105a6185b3e34 (cited by lk-47f4b3e0-0e76-43ca-babb-bc2290a1078e, lk-bdef07ad-8a87-4a47-bb51-ecf6dd554edd, lk-ece96708-d8c6-4371-9e52-e46475574612)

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
Inhoudstafel van 6 mei 2015
Numac : 2015012066
2015012066
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-cf7e33d11324c9a35fd44088 (cited by lk-47f4b3e0-0e76-43ca-babb-bc2290a1078e, lk-bdef07ad-8a87-4a47-bb51-ecf6dd554edd, lk-ece96708-d8c6-4371-9e52-e46475574612)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
10 APRIL 2015. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de modernisering van het arbeidsrecht en wijziging van verschillende collectieve arbeidsovereenkomsten over arbeidstijdorganisatie in de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-5149cec3fcd17412981dd2ce (cited by lk-47f4b3e0-0e76-43ca-babb-bc2290a1078e, lk-bdef07ad-8a87-4a47-bb51-ecf6dd554edd, lk-ece96708-d8c6-4371-9e52-e46475574612)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 12 juni 2014, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de modernisering van het arbeidsrecht en wijziging van verschillende collectieve arbeidsovereenkomsten over arbeidstijdorganisatie in de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf.
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-3550dab3ca1ccd0acbd60be7 (cited by lk-47f4b3e0-0e76-43ca-babb-bc2290a1078e, lk-bdef07ad-8a87-4a47-bb51-ecf6dd554edd, lk-ece96708-d8c6-4371-9e52-e46475574612)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 10 april 2015.
FILIP
Van Koningswege :
De Minister van Werk,
K. PEETERS
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 12 juni 2014
Modernisering van het arbeidsrecht en wijziging van verschillende collectieve arbeidsovereenkomsten over arbeidstijdorganisatie in de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf
(Overeenkomst geregistreerd op 19 augustus 2014 onder het nummer 123050/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-f193eaf0f2bf28465df842aa (context by lk-47f4b3e0-0e76-43ca-babb-bc2290a1078e, lk-bdef07ad-8a87-4a47-bb51-ecf6dd554edd, lk-ece96708-d8c6-4371-9e52-e46475574612)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op werkgevers van de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf en op de arbeiders die zij tewerkstellen.
Onder "arbeiders" wordt verstaan : de arbeiders en de arbeidsters.
HOOFDSTUK II. - Doel van de collectieve arbeidsovereenkomst
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-78c6857f57648896d8929002 (context by lk-47f4b3e0-0e76-43ca-babb-bc2290a1078e, lk-bdef07ad-8a87-4a47-bb51-ecf6dd554edd, lk-ece96708-d8c6-4371-9e52-e46475574612)

```text
Art. 13. In het 2de lid van artikel 4 van de collectieve arbeidsovereenkomst van 27 november 2008 worden de termen "koninklijk besluit van 12 augustus 2008" vervangen door "koninklijk besluit van 12 juli 2009". Deze wijziging treedt in werking op de datum waarop het koninklijk besluit van 12 juli 2009 van kracht wordt.
HOOFDSTUK VI. - Geldigheidsduur
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-7608da496ba98b97c7b804da (cited by lk-47f4b3e0-0e76-43ca-babb-bc2290a1078e, lk-bdef07ad-8a87-4a47-bb51-ecf6dd554edd, lk-ece96708-d8c6-4371-9e52-e46475574612)

```text
Art. 14. § 1. Deze collectieve arbeidsovereenkomst is gesloten voor een onbepaalde duur. Ze treedt in werking op 1 januari 2014. Zij kan door één der partijen worden opgezegd met in achtneming van een opzeggingstermijn van zes maanden. De opzegging wordt betekend bij aangetekend schrijven, gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-901c244c7e09e0ba09998904 (context by lk-47f4b3e0-0e76-43ca-babb-bc2290a1078e, lk-bdef07ad-8a87-4a47-bb51-ecf6dd554edd, lk-ece96708-d8c6-4371-9e52-e46475574612)

```text
§ 2. Artikel 12 van deze collectieve arbeidsovereenkomst treedt in werking op hetzelfde ogenblik als de collectieve arbeidsovereenkomst over de procedureregels en de bijzondere voorwaarden voor de tewerkstelling op zaterdag van studenten die bouwonderwijs volgen.
```

### collective-agreements-act-1968 p-a7ce1092ff0d21bb87c13459 (context by lk-47f4b3e0-0e76-43ca-babb-bc2290a1078e, lk-bdef07ad-8a87-4a47-bb51-ecf6dd554edd, lk-ece96708-d8c6-4371-9e52-e46475574612)

```text
Art. 30. Het beschikkend gedeelte van de algemeen verbindend verklaarde overeenkomst wordt als bijlage bij het koninklijk besluit tot algemeen verbindend verklaring in het Belgisch Staatsblad bekendgemaakt.
Wanneer de overeenkomst in een taal is gesteld, geschiedt de bekendmaking ervan evenwel in het Nederlands en in het Frans.
```

### rsz-royal-decree-1969 p-b4052f233f16758b1d6c0ecc (context by lk-6700902e-a79d-45b2-b2df-d7b454b2a85b)

```text
Art. 23. § 1. De bij artikel 15 van de wet vastgestelde maandgrenzen zijn van toepassing wanneer het loon per maand of per periode van verschillende maanden aan de werknemer wordt uitbetaald.
Wanneer het loon aan de werknemer normaal per periode van minder dan één maand wordt uitbetaald, worden die grenzen door kwartaalgrenzen vervangen. De maandgrenzen blijven nochtans van toepassing wanneer de werknemer normaal, in de loop van de maand vooruitbetalingen overeenkomstig artikel 9 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers ontvangt en dat zijn definitief loon eens per maand wordt vastgesteld.
§ 2. (...) <KB 2001-06-10/60, art. 5, 098; Inwerkingtreding : 01-01-2003>
```

### rsz-royal-decree-1969 p-89ccd63258b6fef933823e7d (cited by lk-6700902e-a79d-45b2-b2df-d7b454b2a85b)

```text
Art. 24. <KB 2001-06-10/60, art. 6, 098; Inwerkingtreding : 01-01-2003> 1° Voor de toepassing van dit besluit worden als arbeidsdagen in aanmerking genomen :
a) de dagen of uren normale werkelijke arbeid;
b) de dagen of uren waarop geen arbeid wordt verricht maar waarvoor de werknemer zijn recht op loon behoudt en waarop sociale zekerheidsbijdragen worden ingehouden;
c) de dagen inhaalrust, andere dan inhaalrust bouwbedrijf;
d) de dagen en uren wettelijke vakantie voor de handarbeiders; die dagen worden in aanmerking genomen ten belope van het aantal dagen van gewone activiteit.
Voor de voltijdse werknemers wordt het aantal in aanmerking te nemen dagen bekomen volgens de volgende formule :
A/B x C, waarbij
* A overeenstemt met het aantal dagen zoals bepaald in 1°;
* B overeenstemt met het aantal dagen van tewerkstelling voorzien in de vaste arbeidsregeling of, indien het geen vast aantal dagen per week betreft, met het maximaal aantal dagen tewerkstelling van de maatpersoon per kwartaal;
* C overeenstemt met het maximaal aantal in aanmerking te nemen dagen voor een tewerkstelling in een vijfdagenweek per kwartaal.
Indien het bekomen resultaat een breuk bevat, dan wordt het resultaat naar de hogere eenheid afgerond.
(Deze formule is niet van toepassing op artikel 17bis van dit besluit.) <KB 2005-11-10/48, art. 2, 126; Inwerkingtreding : 01-07-2005>
2° Voor de toepassing van dit besluit wordt verstaan onder " kwartaal " de periode gedekt door de uitbetalingen waarvan de sluitingsdag in eenzelfde kalenderkwartaal is gelegen. Wanneer de laatste dag van deze periode onmiddellijk wordt gevolgd door een of meer normale rustdagen, wordt de rustdag die geen zondag is, mede in aanmerking genomen.
(In afwijking van het voorgaande eindigt het vierde kwartaal van elk jaar op 31 december van dat jaar en begint het eerste kwartaal van elk jaar op 1 januari van dat jaar.) <KB 2001-06-10/61, art. 1, 099; Inwerkingtreding : 01-01-2003>
Afdeling 2. - Bijzondere regelingen voor bepaalde werknemerscategorieën.
```

### rsz-royal-decree-1969 p-34489f698b34797ddbda425a (context by lk-6700902e-a79d-45b2-b2df-d7b454b2a85b)

```text
Art. 25.<KB 2007-04-30/42, art. 1, 135; Inwerkingtreding : 01-04-2007> § 1. Wat de handarbeiders betreft die één van de functies bepaald door de Minister van Sociale Zaken uitoefenen en wier loon geheel of gedeeltelijk uit fooien of bedieningsgeld bestaat, worden de bijdragen, in de gevallen voorzien in lid 2 van deze paragraaf, berekend op grond van een bedrag dat verkregen wordt door de forfaitaire daglonen te vermenigvuldigen met het aantal arbeidsdagen van het kwartaal, opgesomd in artikel 24, 1°, a, b en c.
De Minister van Sociale Zaken bepaalt de paritaire comités en subcomités in welke de forfaitaire daglonen van toepassing zijn evenals de uitgeoefende functies waarop deze forfaitaire daglonen kunnen toegepast worden.
De forfaitaire daglonen worden per functie door de Minister van Sociale Zaken vastgesteld.
Deze forfaitaire daglonen zijn van toepassing wanneer de arbeidsregeling van de werknemer minder dan 6 dagen per week bedraagt in de loop van het kwartaal.
Wanneer de arbeidsregeling van de werknemer zes dagen per week bedraagt in de loop van het kwartaal, worden de forfaitaire daglonen verminderd met 16,7 %.
Wat de werknemers betreft wier loon geheel of gedeeltelijk uit fooien of bedieningsgeld bestaat en die één van de functies bepaald door de Minister van Sociale Zaken niet uitoefenen of die één van de functies bepaald door de Minister van Sociale Zaken uitoefenen bij een werkgever die niet onder een paritair comité of subcomité bepaald door de Minister van Sociale Zaken ressorteert, worden de bijdragen berekend op de werkelijke lonen, zonder dat deze lager mogen zijn dan het gewaarborgd gemiddeld minimum maandinkomen of dan het toepasselijke conventionele sectorloon.
§ 2. [2 ...]2
§ 3. [2 ...]2
§ 4. [2 ...]2
§ 5. Wanneer de werknemer gedeeltelijk met fooien en bedieningsgeld wordt betaald en het loon van het kwartaal dat niet uit fooien en bedieningsgeld bestaat, met uitzondering van de eindejaarspremie, meer bedraagt dan het overeenkomstig de eerste paragraaf vastgestelde bedrag, worden de bijdragen uitsluitend berekend op het gedeelte dat niet uit fooien of bedieningsgeld bestaat overeenkomstig het bepaalde in afdeling 1.
De bijdragen worden steeds op de eindejaarspremie berekend, ongeacht of deze rechtstreeks door de werkgever of door een derdebetaler wordt betaald.
----------
(1)<KB 2016-07-15/03, art. 2, 184; Inwerkingtreding : 01-01-2017>
(2)<KB 2018-03-18/08, art. 1, 199; Inwerkingtreding : 01-01-2018>
```

### programme-act-2026 p-6ddb6a41b98cf86ba71cdfda (context by lk-95fdd50a-94cc-44d2-9a97-2f2ce8a383af)

```text
Art. 33. Deze afdeling treedt in werking op 1 januari 2027.
Afdeling 4. - Vrijstelling van doorstorting van bedrijfsvoorheffing voor ploegen en nachtarbeid
```

### programme-act-2026 p-c413117258a104c27d2b409b (cited by lk-95fdd50a-94cc-44d2-9a97-2f2ce8a383af)

```text
Art. 34. In artikel 2755 van het Wetboek van inkomstenbelastingen 1992, ingevoegd bij de wet van 23 december 2005 en laatstelijk gewijzigd bij de wet van 12 mei 2024, worden de volgende wijzigen aangebracht:
1° paragraaf 1, zevende lid, wordt vervangen als volgt:
"Voor de toepassing van deze paragraaf en paragraaf 3 wordt onder ploegenpremie, een premie verstaan die wordt toegekend naar aanleiding van de uitoefening van ploegenarbeid, die de bezoldiging die aan de werknemer wordt toegekend voor een in ploegenarbeid gepresteerd uur ten minste 2 pct. doet toenemen en indien deze bij cao, in het arbeidsreglement of in een arbeidsovereenkomst tussen de werkgever en de werknemer is vastgelegd. Een nachtpremie bedoeld in paragraaf 2, zesde lid, wordt voor de toepassing van deze paragraaf en paragraaf 3 eveneens als ploegenpremie aangemerkt.";
2° in paragraaf 2, tweede lid, worden de woorden "prestaties verrichten tussen 20 uur en 6 uur" vervangen door de woorden "nachtarbeid verrichten, zoals bedoeld in artikel 35, § 1, van de arbeidswet van 16 maart 1971";
3° paragraaf 2, zesde lid, wordt vervangen als volgt:
"Voor de toepassing van deze paragraaf wordt onder nachtpremie, een premie begrepen die in overeenstemming met de bepalingen van artikel 35, §§ 2 tot 5, van de arbeidswet van 16 maart 1971, wordt toegekend naar aanleiding van de nachtarbeid, die de bezoldiging die aan de werknemer wordt toegekend voor een in nachtarbeid gepresteerd uur ten minste 12 pct. doet toenemen en die bij cao, in het arbeidsreglement of in een arbeidsovereenkomst tussen de werkgever en de werknemer is vastgelegd.".
```

### programme-act-2026 p-7909b514d3e8858d6b7fedfb (cited by lk-95fdd50a-94cc-44d2-9a97-2f2ce8a383af)

```text
Art. 35. Deze afdeling is van toepassing op de bezoldigingen die vanaf 1 juni 2026 worden betaald of toegekend.
Afdeling 5. - Vrijstelling van doorstorting van bedrijfsvoorheffing voor de tewerkstelling van gelegenheidsarbeiders in de fruit- en groenteteelt
```

### programme-act-2026 p-82f7bd926ac983d912eac507 (context by lk-95fdd50a-94cc-44d2-9a97-2f2ce8a383af)

```text
Art. 36. Artikel 27513 van het Wetboek van inkomstenbelastingen 1992, ingevoegd bij de programmawet van 22 december 2023 en vernietigd bij arrest nr. 86/2025 van het Grondwettelijk Hof, wordt vervangen als volgt:
"Art. 27513. § 1. De bepalingen van dit artikel zijn van toepassing op:
- de werkgevers die ressorteren onder het paritair comité voor het tuinbouwbedrijf en zich in hoofdzaak bezighouden met fruitteelt of groenteteelt;
- de ondernemingen die erkend zijn voor uitzendarbeid voor de uitzendkrachten die ter beschikking gesteld zijn aan de in het eerste streepje bedoelde werkgevers, op voorwaarde dat zij van deze in het eerste streepje bedoelde werkgever waarbij de uitzendkrachten zijn tewerkgesteld op de door de Koning bepaalde wijze het akkoord hebben gekregen om de in dit artikel bedoelde vrijstelling toe te passen.
§ 2. Voor de toepassing van dit artikel wordt verstaan onder:
1° fruitteelt: de teelt van hard fruit, zacht fruit en steenvruchten met inbegrip van de druiventeelt;
2° groenteteelt: de teelt van groenten in open lucht of onder glas;
3° gelegenheidsarbeider in de fruit- of groenteteelt: gelegenheidsarbeider als bedoeld in artikel 8bis van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders die is tewerkgesteld door een in paragraaf 1 bedoelde werkgever;
4° uur gepresteerd als gelegenheidsarbeider in de fruit- of groenteteelt: een uur dat effectief wordt gepresteerd als gelegenheidsarbeider in de fruit- of groenteteelt evenals een uur dat met een effectief gepresteerd uur als gelegenheidsarbeider wordt gelijkgesteld en waarvoor het normale loon verschuldigd is door de werkgever.
§ 3. De in paragraaf 1 bedoelde werkgevers die bezoldigingen betalen of toekennen voor vanaf 1 januari 2026 geleverde prestaties als gelegenheidsarbeider in de fruit- of groenteteelt en die krachtens artikel 270, eerste lid, 1°, schuldenaar zijn van de bedrijfsvoorheffing op die bezoldigingen, worden ervan vrijgesteld een deel van de bedrijfsvoorheffing die zij verschuldigd zijn op de bezoldigingen van de betrokken gelegenheidsarbeiders in de Schatkist te storten, op voorwaarde dat de bedrijfsvoorheffing volledig op die bezoldigingen wordt ingehouden.
De niet te storten bedrijfsvoorheffing is gelijk aan 1,30 euro per uur vermenigvuldigd met het totaal aantal uren die zijn gepresteerd als gelegenheidsarbeider in de fruit- of groenteteelt en waarvoor voor het eerst bezoldigingen worden betaald of toegekend.
§ 4. De in paragraaf 3 bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing wordt toegepast op de bedrijfsvoorheffing die ingehouden wordt op de bezoldigingen van alle gelegenheidsarbeiders in de fruit- of groenteteelt die door de betrokken werkgever worden tewerkgesteld en die aan de Schatkist verschuldigd is, in voorkomend geval na toepassing van de in de artikelen 2751, 2755, 2758 tot 27510 en 27512 bedoelde vrijstellingen van doorstorting van bedrijfsvoorheffing.
De in paragraaf 3 bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing kan niet worden toegepast op de bedrijfsvoorheffing die aanvullend wordt ingehouden bovenop de bedrijfsvoorheffing die reglementair minimaal verschuldigd is.
Het bedrag van de bedrijfsvoorheffing dat op grond van de bepalingen van paragraaf 3 niet in de Schatkist moet worden gestort, en dat in geen geval hoger kan zijn dan de ingehouden bedrijfsvoorheffing bedoeld in het eerste en tweede lid, na toepassing van de in de artikelen 2751, 2755, 2758 tot 27510 en 27512 bedoelde vrijstellingen van doorstorting van bedrijfsvoorheffing, wordt gereduceerd in verhouding tot de in artikel 2750/2 bedoelde correctiefactor.
§ 5. Het in paragraaf 3, tweede lid, bedoelde bedrag is gekoppeld aan de afgevlakte gezondheidsindex als bedoeld in artikel 2, § 2, van het koninklijk besluit van 24 december 1993 ter uitvoering van de wet van 6 januari 1989 tot vrijwaring van `s lands concurrentievermogen, bekrachtigd bij de wet van 30 maart 1994 houdende sociale bepalingen, voor de maand september 2025. Op 1 januari van elk jaar wordt dat bedrag aangepast door het te vermenigvuldigen met het cijfer van de afgevlakte gezondheidsindex voor de maand september van het jaar voorafgaand aan het jaar waarin het nieuwe bedrag van toepassing zal zijn en gedeeld door het cijfer van de afgevlakte gezondheidsindex voor de maand september 2025. Het aldus bekomen bedrag wordt afgerond tot de hogere of lagere eurocent naargelang het cijfer van de duizendsten al dan niet 5 bereikt.
§ 6. De Koning bepaalt de nadere regels voor de aanvraag van de toepassing van dit artikel en de manier waarop het bewijs wordt geleverd dat aan de voorwaarden voor de toepassing van dit artikel is voldaan.".
```

### income-tax-code-art-275-5-income-2026 p-54f596b7fda72274795960da (context by lk-95fdd50a-94cc-44d2-9a97-2f2ce8a383af; excerpt; retrieve the complete passage with source.passages)

```text
§ 1. De ondernemingen waarin ploegenarbeid wordt verricht, die een ploegenpremie betalen of toekennen en die krachtens artikel 270, eerste lid, 1°, schuldenaar zijn van de bedrijfsvoorheffing op die premie, worden ervan vrijgesteld een bedrag aan bedrijfsvoorheffing gelijk aan 22,8 % van het totaal van de belastbare bezoldigingen van al de werknemers op wie deze paragraaf van toepassing is samen waarin die ploegenpremies zijn begrepen, in de Schatkist te storten, op voorwaarde dat de genoemde voorheffing volledig op die bezoldigingen en premies wordt ingehouden.
Voor de toepassing van het eerste lid wordt onder ondernemingen waar ploegenarbeid wordt verricht, de ondernemingen begrepen waar het werk wordt verricht in minstens twee ploegen van minstens twee werknemers, die hetzelfde werk doen, zowel qua inhoud als qua omvang en die elkaar in de loop van de dag opvolgen zonder dat er een onderbreking is tussen de opeenvolgende ploegen, zonder dat de overlapping meer bedraagt dan een vierde van hun dagtaak en waarbij alle werknemers die ploegenarbeid verrichten een ploegenpremie ontvangen:
a) hetzij door werknemers van categorie 1 bedoeld in artikel 330 van de programmawet (I) van 24 december 2002;
b) hetzij door statutaire werknemers bij de volgende autonome overheidsbedrijven: de naamloze vennootschap van publiek recht Proximus en de naamloze vennootschap van publiek recht bpost;
c) hetzij door werknemers bij de naamloze vennootschap van publiek recht HR Rail met uitzondering van de door haar ter beschikking gestelde werknemers aan de naamloze vennootschap van publiek recht NMBS en de naamloze vennootschap van publiek recht Infrabel in het kader van hun activiteiten van openbare dienstverlening;
Voor de toepassing van het tweede lid wordt een onderbreking tussen de opeenvolgende ploegen die 15 minuten of minder bedraagt, niet in aanmerking genomen.
De in het eerste lid bedoelde belastbare bezoldigingen, ploegenpremies inbegrepen, zijn de overeenkomstig artikel 31, tweede lid, 1° en 2°, vastgestelde belastbare bezoldigingen van de werknemers met uitsluiting van het dubbel vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen.
De in deze paragraaf bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing wordt enkel toegekend voor zover het bezoldigingen betreft voor werknemers die, overeenkomstig de arbeidsregeling waarin zij tewerkgesteld zijn, over de betrokken maand waarvoor het voordeel wordt gevraagd, tenminste een derde van hun arbeidstijd in ploegenarbeid zijn tewerkgesteld. Perioden van schorsing van de uitvoering van de arbeidsovereenkomst zonder loon, worden niet in aanmerking genomen. Voor de toepassing van deze norm omvat:
- de teller: het aantal effectief in ploegenarbeid gepresteerde arbeidsuren waarvoor de werknemer eveneens een ploegenpremie heeft verkregen evenals de uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst en waarvoor het loon door de werkgever werd doorbetaald, indien kan worden aangetoond dat de betrokken werknemer, overeenkomstig zijn arbeidsregeling, zou tewerkgesteld zijn in ploegenarbeid en hiervoor eveneens een ploegenpremie zou hebben verkregen;
- de noemer: het totaal aantal effectief gepresteerde arbeidsuren evenals het totale aantal uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst maar waarvoor het loon wordt doorbetaald.
De in deze paragraaf bedoelde vrijstelling van doorstorting kan niet worden verleend indien een in paragraaf 2, 4 of 5 bedoelde vrijstelling op dezelfde bezoldiging wordt toegepast.
Voor de toepassing van deze paragraaf en paragraaf 3 wordt onder ploegenpremie, een premie verstaan die wordt toegekend naar aanleiding van de uitoefening van ploegenarbeid, die de bezoldiging die aan de werknemer wordt toegekend voor een in ploegenarbeid gepresteerd uur ten minste 2 % doet toenemen en indien deze bij cao, in het arbeidsreglement of in een arbeidsovereenkomst tussen de werkgever en de werknemer is vastgelegd. Een nachtpremie bedoeld in paragraaf 2, zesde lid, wordt voor de toepassing van deze paragraaf en paragraaf 3 eveneens als ploegenpremie aangemerkt.
De ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van de in deze paragraaf bedoelde ondernemingen die deze uitzendkrachten tewerkstellen in een systeem van ploegenarbeid in de functie van een werknemer van categorie 1, worden, wat de vrijstelling van doorstorting van bedrijfsvoorheffing op de belastbare bezoldigingen van die uitzendkrachten waarin ploegenpremies zijn begrepen, betreft, gelijkgesteld met die ondernemingen, op voorwaarde dat zij het bewijs kunnen leveren dat zij aan al de toepassingsvoorwaarden van dit artikel voldoen. De in dit lid bedoelde gelijkstelling van de ondernemingen die erkend zijn voor uitzendarbeid wordt voor de belastbare bezoldigingen van uitzendkrachten die vanaf 1 oktober 2022 worden betaald of toegekend bovendien enkel toegestaan op voorwaarde dat zij op de door de Koning bepaalde wijze het akkoord hebben gekregen van de onderneming waarin de uitzendkrachten zijn tewerkgesteld om de in deze paragraaf bedoelde vrijstelling toe te passen.
Om de in deze paragraaf bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing te verkrijgen, moet de werkgever, ter gelegenheid van zijn aangifte in de bedrijfsvoorheffing, het bewijs leveren dat de werknemers voor wie de vrijstelling wordt gevraagd ploegenarbeid hebben verricht en voor deze prestaties ploegenpremies hebben verkregen tijdens de periode waarop die aangifte betrekking heeft. De Koning bepaalt de nadere modaliteiten voor het leveren van dit bewijs.
§ 1/1. De ondernemingen waarin ploegenarbeid wordt verricht, die een ploegenpremie betalen of toekennen en die krachtens artikel 270, eerste lid, 1°, schuldenaar zijn van de bedrijfsvoorheffing op die premie, worden ervan vrijgesteld het in het vierde lid bedoelde bedrag aan bedrijfsvoorheffing in de Schatkist te storten, op voorwaarde dat de genoemde v
[... 1358 more characters]
```

### income-tax-code-art-275-5-income-2026 p-29315a0fe98fff43446d9474 (cited by lk-95fdd50a-94cc-44d2-9a97-2f2ce8a383af)

```text
Het bedrag aan bedrijfsvoorheffing dat in toepassing van deze paragraaf wordt vrijgesteld, wordt als volgt bepaald:
1) er wordt voor de betrokken maand waarvoor het voordeel wordt gevraagd, een bedrag vastgesteld van 22,8 % van het totaal van de belastbare bezoldigingen waarin de in het eerste lid bedoelde ploegenpremies zijn begrepen van al de werknemers op wie deze paragraaf van toepassing is samen;
2) vervolgens wordt voor elke werkdag dat er ploegenarbeid wordt verricht in die maand, enerzijds het verschil in omvang van het werk tussen de opeenvolgende ploegen ten opzichte van de ploeg met de kleinste omvang van het werk vastgesteld, en anderzijds de totale omvang van het werk van de opeenvolgende ploegen;
3) vervolgens wordt de afwijking op de omvang van het werk die betrekking heeft op die maand vastgesteld door middel van een breuk en uitgedrukt als een percentage, met in de teller de som van het voor elke werkdag van die maand vastgestelde verschil in omvang van het werk van de opeenvolgende ploegen en in de noemer de som van de voor elke werkdag van die maand vastgestelde totale omvang van het werk van de opeenvolgende ploegen;
4) tot slot wordt het bedrag aan bedrijfsvoorheffing dat in toepassing van deze paragraaf wordt vrijgesteld bekomen door het in 1) vastgestelde bedrag verhoudingsgewijs te verminderen a rato van het in 3) vastgestelde percentage van de afwijking van de omvang van het werk.
De in het vierde lid bedoelde belastbare bezoldigingen, ploegenpremies inbegrepen, zijn de overeenkomstig artikel 31, tweede lid, 1° en 2°, vastgestelde belastbare bezoldigingen van de werknemers met uitsluiting van het dubbel vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen.
De in deze paragraaf bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing wordt enkel toegekend voor zover het bezoldigingen betreft voor werknemers die, overeenkomstig de arbeidsregeling waarin zij tewerkgesteld zijn, over de betrokken maand waarvoor het voordeel wordt gevraagd, tenminste een derde van hun arbeidstijd in ploegenarbeid zijn tewerkgesteld. Perioden van schorsing van de uitvoering van de arbeidsovereenkomst zonder loon, worden niet in aanmerking genomen. Voor de toepassing van deze norm omvat:
- de teller: het aantal effectief in ploegenarbeid gepresteerde arbeidsuren waarvoor de werknemer eveneens een ploegenpremie heeft verkregen evenals de uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst en waarvoor het loon door de werkgever werd doorbetaald, indien kan worden aangetoond dat de betrokken werknemer, overeenkomstig zijn arbeidsregeling, zou tewerkgesteld zijn in ploegenarbeid en hiervoor eveneens een ploegenpremie zou hebben verkregen;
- de noemer: het totaal aantal effectief gepresteerde arbeidsuren evenals het totale aantal uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst maar waarvoor het loon wordt doorbetaald.
De in deze paragraaf bedoelde vrijstelling van doorstorting kan niet worden verleend indien een in paragraaf 1, 2, 3, 4 of 5 bedoelde vrijstelling op dezelfde bezoldiging wordt toegepast.
Voor de toepassing van deze paragraaf wordt onder ploegenpremie, de premie verstaan bedoeld in paragraaf 1, zevende lid.
De ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van de in deze paragraaf bedoelde ondernemingen die deze uitzendkrachten tewerkstellen in een systeem van ploegenarbeid in de functie van een werknemer van categorie 1, worden, wat de vrijstelling van doorstorting van bedrijfsvoorheffing op de belastbare bezoldigingen van die uitzendkrachten waarin ploegenpremies zijn begrepen, betreft, gelijkgesteld met die ondernemingen, voor zover aan de voorwaarden van paragraaf 1, achtste lid is voldaan.
Om de in deze paragraaf bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing te verkrijgen, moet de werkgever, ter gelegenheid van zijn aangifte in de bedrijfsvoorheffing, het bewijs leveren dat de werknemers voor wie de vrijstelling wordt gevraagd ploegenarbeid hebben verricht en voor deze prestaties ploegenpremies hebben verkregen tijdens de periode waarop die aangifte in de bedrijfsvoorheffing betrekking heeft. De Koning bepaalt de nadere modaliteiten voor het leveren van dit bewijs.
Deze paragraaf is enkel van toepassing op bezoldigingen die tot 31 december 2026 worden betaald of toegekend.
```

### income-tax-code-art-275-5-income-2026 p-943d61f6c2fe23976457d5ad (context by lk-95fdd50a-94cc-44d2-9a97-2f2ce8a383af)

```text
§ 2. De ondernemingen waarin nachtarbeid wordt verricht, die een nachtpremie betalen of toekennen en die krachtens artikel 270, eerste lid, 1°, schuldenaar zijn van de bedrijfsvoorheffing op die premie, worden ervan vrijgesteld een bedrag aan bedrijfsvoorheffing gelijk aan 22,8 % van het totaal van de belastbare bezoldigingen van al de werknemers op wie deze paragraaf van toepassing is samen waarin die nachtpremies zijn begrepen, in de Schatkist te storten, op voorwaarde dat de genoemde voorheffing volledig op die bezoldigingen en premies wordt ingehouden.
Voor de toepassing van het eerste lid wordt onder ondernemingen waar nachtarbeid wordt verricht, de ondernemingen begrepen waar werknemers overeenkomstig de in de onderneming toepasselijke arbeidsregeling, nachtarbeid verrichten, zoals bedoeld in artikel 35, § 1, van de arbeidswet van 16 maart 1971, met uitsluiting van de werknemers die enkel prestaties verrichten tussen 6 uur en 24 uur en de werknemers die gewoonlijk beginnen te werken vanaf 5 uur. De hier bedoelde werknemers zijn:
a) hetzij de werknemers van categorie 1 bedoeld in artikel 330 van de programmawet (I) van 24 december 2002;
b) hetzij de statutaire werknemers bij de volgende autonome overheidsbedrijven: de naamloze vennootschap van publiek recht Proximus en de naamloze vennootschap van publiek recht bpost;
c) hetzij de werknemers bij de naamloze vennootschap van publiek recht HR Rail met uitzondering van de door haar ter beschikking gestelde werknemers aan de naamloze vennootschap van publiek recht NMBS en de naamloze vennootschap van publiek recht Infrabel in het kader van hun activiteiten van openbare dienstverlening;
De in het eerste lid bedoelde belastbare bezoldigingen, nachtpremies inbegrepen, zijn de overeenkomstig artikel 31, tweede lid, 1° en 2°, vastgestelde belastbare bezoldigingen van de werknemers met uitsluiting van het dubbel vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen.
De in deze paragraaf bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing wordt enkel toegekend voor zover het bezoldigingen betreft voor werknemers die, overeenkomstig de arbeidsregeling waarin zij tewerkgesteld zijn, over de betrokken maand waarvoor het voordeel wordt gevraagd, tenminste een derde van hun arbeidstijd in nachtarbeid zijn tewerkgesteld. Perioden van schorsing van de uitvoering van de arbeidsovereenkomst zonder loon, worden niet in aanmerking genomen. Voor de toepassing van deze norm omvat:
- de teller: het aantal effectief in nachtarbeid gepresteerde arbeidsuren waarvoor de werknemer eveneens een nachtpremie heeft verkregen evenals de uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst en waarvoor het loon door de werkgever werd doorbetaald, indien kan worden aangetoond dat de betrokken werknemer, overeenkomstig zijn arbeidsregeling, zou tewerkgesteld zijn in nachtarbeid en hiervoor eveneens een nachtpremie zou hebben verkregen;
- de noemer: het totaal aantal effectief gepresteerde arbeidsuren evenals het totale aantal uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst maar waarvoor het loon wordt doorbetaald.
De in deze paragraaf bedoelde vrijstelling van doorstorting kan niet worden verleend indien een andere in dit artikel bedoelde vrijstelling op dezelfde bezoldiging wordt toegepast.
Voor de toepassing van deze paragraaf wordt onder nachtpremie, een premie begrepen die in overeenstemming met de bepalingen van artikel 35, §§ 2 tot 5, van de arbeidswet van 16 maart 1971, wordt toegekend naar aanleiding van de nachtarbeid, die de bezoldiging die aan de werknemer wordt toegekend voor een in nachtarbeid gepresteerd uur ten minste 12 % doet toenemen en die bij cao, in het arbeidsreglement of in een arbeidsovereenkomst tussen de werkgever en de werknemer is vastgelegd.
De ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van de in deze paragraaf bedoelde ondernemingen die deze uitzendkrachten tewerkstellen in een systeem van nachtarbeid in de functie van een werknemer van categorie 1, worden, wat de vrijstelling van doorstorting van de bedrijfsvoorheffing op de belastbare bezoldigingen van die uitzendkrachten waarin nachtpremies zijn begrepen, betreft, gelijkgesteld met die ondernemingen, op voorwaarde dat zij het bewijs kunnen leveren dat zij aan al de toepassingsvoorwaarden van dit artikel voldoen. De in dit lid bedoelde gelijkstelling van de ondernemingen die erkend zijn voor uitzendarbeid wordt voor de belastbare bezoldigingen van uitzendkrachten die vanaf 1 oktober 2022 worden betaald of toegekend bovendien enkel toegestaan op voorwaarde dat zij op de door de Koning bepaalde wijze het akkoord hebben gekregen van de onderneming waarin de uitzendkrachten zijn tewerkgesteld om de in deze paragraaf bedoelde vrijstelling toe te passen.
Om de in deze paragraaf bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing te verkrijgen, moet de werkgever, ter gelegenheid van zijn aangifte in de bedrijfsvoorheffing, het bewijs leveren dat de werknemers voor wie de vrijstelling wordt gevraagd nachtarbeid hebben verricht en voor deze prestaties nachtpremies hebben verkregen tijdens de periode waarop die aangifte betrekking heeft. De Koning bepaalt de nadere modaliteiten voor het leveren van dit bewijs.
```

### income-tax-code-art-275-5-income-2026 p-4500cac5b5f4a47e21e163d6 (context by lk-95fdd50a-94cc-44d2-9a97-2f2ce8a383af)

```text
§ 4. In afwijking van de paragrafen worden 1 tot 3 voor de toepassing van dit artikel eveneens verstaan onder ondernemingen waar ploegenarbeid wordt verricht:
- de ondernemingen die onder het paritair comité voor de binnenscheepvaart ressorteren, met uitzondering van hun sleepdienstactiviteit;
- en in zover het gaat om werken onder het regime van systeemvaart, waar werknemers, die evenveel rustdagen als arbeidsdagen hebben, worden tewerkgesteld overeenkomstig de collectieve arbeidsovereenkomst van 3 oktober 2012 met betrekking tot het invoeren van een regime van systeemvaart en waarbij de periode aan boord niet meer bedraagt dan 30 opeenvolgende dagen.
De in paragraaf 1 bedoelde vrijstelling wordt aan ondernemingen bedoeld in het eerste lid enkel toegekend voor de werknemers aan wie een premie van 18,5 % van het basisloon wordt toegekend, zoals bepaald door de in het eerste lid vermelde collectieve arbeidsovereenkomst, en die overeenkomstig voormelde collectieve arbeidsovereenkomst over de betrokken maand waarvoor het voordeel wordt gevraagd, minstens een derde van hun werktijd in het regime van de systeemvaart tewerkgesteld zijn.
Voor de in het eerste lid bedoelde ondernemingen wordt de in paragraaf 1 bedoelde vrijstelling berekend op het totaal van de belastbare bezoldigingen van al de betrokken werknemers samen, met uitzondering van de belastbare bezoldigingen van de werknemers die niet voldoen aan de in het eerste en tweede lid bedoelde voorwaarden.
De in deze paragraaf bedoelde vrijstelling kan niet worden toegekend aan een in het eerste lid bedoelde onderneming, indien het totaal van de krachtens deze paragraaf toegekende vrijstelling en andere door de federale overheid of door een gewest toegekende steun die onder het toepassingsgebied valt van Verordening (EU) nr. 1407/2013 van de Commissie van 18 december 2013 betreffende de toepassing van de artikelen 107 en 108 van het Verdrag betreffende de werking van de Europese Unie op de-minimissteun, en die in de loop van het huidige en de laatste twee afgesloten belastbare tijdperken werd toegekend aan deze onderneming of aan een vennootschap die deel uitmaakt van dezelfde groep van vennootschappen als deze onderneming, meer bedraagt dan 200.000 euro.
De in het derde lid bedoelde belastbare bezoldigingen, premie inbegrepen, zijn de overeenkomstig artikel 31, tweede lid, 1° en 2°, vastgestelde belastbare bezoldigingen van de werknemers met uitsluiting van het vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen.
De ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van ondernemingen die voldoen aan de in het eerste lid bedoelde voorwaarden, worden voor wat betreft de vrijstelling van doorstorting van bedrijfsvoorheffing op de in het derde lid bedoelde belastbare bezoldigingen van deze uitzendkrachten gelijkgesteld met de in het eerste lid bedoelde ondernemingen waarvoor zij uitzendkrachten ter beschikking stellen op voorwaarde dat zij het bewijs kunnen leveren dat zij aan al de toepassingsvoorwaarden van dit artikel voldoen. De in dit lid bedoelde gelijkstelling van de ondernemingen die erkend zijn voor uitzendarbeid wordt voor de belastbare bezoldigingen van uitzendkrachten die vanaf 1 oktober 2022 worden betaald of toegekend bovendien enkel toegestaan op voorwaarde dat zij op de door de Koning bepaalde wijze het akkoord hebben gekregen van de onderneming waarin de uitzendkrachten zijn tewerkgesteld om de in deze paragraaf bedoelde vrijstelling toe te passen.
De in deze paragraaf bedoelde vrijstelling kan slechts worden toegekend indien samen met de aangifte een verklaring wordt overgemaakt, waarvan het model door de Koning wordt vastgelegd, en waarin het geheel is opgenomen van de krachtens deze paragraaf toegekende vrijstelling en andere door de federale overheid of door een gewest toegekende steun die onder het toepassingsgebied valt van de in het vierde lid bedoelde Verordening, en die in de loop van het huidige en de laatste twee afgesloten belastbare tijdperken werd toegekend aan deze onderneming of aan een vennootschap die deel uitmaakt van dezelfde groep van vennootschappen als deze onderneming.
De in deze paragraaf bedoelde vrijstelling van doorstorting kan niet worden verleend indien een andere in dit artikel bedoelde vrijstelling op dezelfde bezoldiging wordt toegepast.
```

### income-tax-code-art-275-5-income-2026 p-8e67ee0e9ea68f8ac2f18d59 (cited by lk-95fdd50a-94cc-44d2-9a97-2f2ce8a383af; excerpt; retrieve the complete passage with source.passages)

```text
[... 214 characters before]
are bezoldigingen en op voorwaarde dat de genoemde voorheffing volledig op die bezoldigingen wordt ingehouden, eveneens aangemerkt als ondernemingen waar ploegenarbeid wordt verricht:
- de ondernemingen waar het werk wordt verricht in één of meerdere ploegen van minstens twee personen, zonder rekening te houden met studenten zoals bedoeld in titel VII van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten en leerlingen in een alternerende opleiding als bedoeld in artikel 1bis van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, die hetzelfde of complementair werk doen zowel qua inhoud als qua omvang;
- en in zover het gaat om werken bedoeld in artikel 20, § 2, van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde die, indien ze onder het toepassingsgebied van artikel 30bis van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders vallen, overeenkomstig dat artikel bij de Rijksdienst van Sociale Zekerheid werden aangemeld;
- en in zover deze ondernemingen aan de betrokken werknemers in de voormelde ploeg een bruto-uurloon toekennen of betalen, voor inhouding van de persoonlijke sociale zekerheidsbijdrage, van minstens 17,64 euro (geïndexeerd bedrag).
Indien deze ondernemingen het in het vorige lid beoogde bruto uurloon, voor inhouding van de persoonlijke sociale zekerheidsbijdrage, van minstens 17,64 euro (geïndexeerd bedrag), betalen of toekennen, worden zij geacht een ploegenpremie als bedoeld in § 1, eerste lid te hebben betaald of toegekend.
Voor de ondernemingen bedoeld in het eerste lid wordt de vrijstelling bedoeld in paragraaf 1 bepaald op 18 % van het totaal van de belastbare bezoldigingen van al de betrokken werknemers samen.
De in deze paragraaf bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing geldt enkel voor de belastbare bezoldigingen van de werknemers die in ploegverband werken in onroerende staat verrichten op locatie.
De in het vorige lid bedoelde belastbare bezoldigingen, ploegenpremies inbegrepen, zijn de overeenkomstig artikel 31, tweede lid, 1° en 2°, vastgestelde belastbare bezoldigingen van de werknemers met uitsluiting van de premies, het vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen.
De in deze paragraaf bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing wordt enkel toegekend voor zover het bezoldigingen betreft voor werknemers die, overeenkomstig de arbeidsregeling waarin zij tewerkgesteld zijn, over de betrokken maand waarvoor het voordeel wordt gevraagd, tenminste een derde van hun arbeidstijd in ploegverband werken in onroerende staat verrichten op locatie. Perioden van schorsing van de uitvoering van de arbeidsovereenkomst zonder loon, worden niet in aanmerking genomen. Voor de toepassing van deze norm omvat:
- de teller: het aantal effectief in ploegverband gepresteerde arbeidsuren evenals de uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst en waarvoor het loon door de werkgever werd doorbetaald, indien kan worden aangetoond dat de betrokken werknemer, overeenkomstig zijn arbeidsregeling, in ploegverband werken in onroerende staat op locatie zou verrichten;
- de noemer: het totaal aantal effectief gepresteerde arbeidsuren evenals het totale aantal uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst maar waarvoor het loon wordt doorbetaald.
De ondernemingen die erkend zijn voor uitzendarbeid die uitzend
[... 2774 characters after]
```

### income-tax-code-art-275-5-income-2026 p-5df3128b5bbbadbb8420ed5f (context by lk-95fdd50a-94cc-44d2-9a97-2f2ce8a383af)

```text
§ 6. De Koning bepaalt de formaliteiten die moeten worden vervuld voor de toepassing van dit artikel. Hij bepaalt inzonderheid de nadere regels en modaliteiten voor het indienen van de in paragraaf 4, zevende lid, bedoelde verklaring.
```

### royal-decree-38-1967 p-1021c54531de4522bf34e157 (context by lk-9c6785f7-e02f-4dd5-b9c0-fba3340524d0)

```text
Art. 17ter.[1 De administratieve geldboete waarvan sprake in het vorige artikel wordt opgelegd door de houder
van de managementfunctie van het Rijksinstituut voor de sociale verzekeringen der zelfstandigen, bedoeld in
```

### royal-decree-38-1967 p-18a048a20d4381df95883dd1 (cited by lk-9c6785f7-e02f-4dd5-b9c0-fba3340524d0)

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

### royal-decree-38-1967 p-a6871f1e056673b13f961a38 (context by lk-9c6785f7-e02f-4dd5-b9c0-fba3340524d0)

```text
de administratieve geldboete en de beslissing tot het opleggen van een administratieve geldboete met een
aangetekende zending of elk ander middel dat de datum en de verzekerde aflevering van de zending waarborgt,
meegedeeld worden aan de hoofdelijk aansprakelijke bedoeld in, naargelang het geval, artikel 15, § 1, derde lid,
```

### royal-decree-38-1967 p-c86bfa37bb258569bb146e84 (cited by lk-9c6785f7-e02f-4dd5-b9c0-fba3340524d0)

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

### royal-decree-38-1967 p-c9843e905de211d1e55aaaf6 (cited by lk-9c6785f7-e02f-4dd5-b9c0-fba3340524d0)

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

### royal-decree-38-1967 p-6f73017ee65383cf65a7c6d6 (context by lk-9c6785f7-e02f-4dd5-b9c0-fba3340524d0)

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

### programme-act-2026 p-dc87e38539ba4a87762e31f5 (context by lk-9c6785f7-e02f-4dd5-b9c0-fba3340524d0)

```text
Art. 142. In artikel 15/1 van het koninklijk besluit nr. 38 van 27 juli 1967 houdende inrichting van het sociaal statuut der zelfstandigen, ingevoegd bij de programmawet van 22 december 2023, worden de volgende wijzigingen aangebracht:
1° paragraaf 4 wordt vervangen als volgt:
" § 4. Wanneer het Rijksinstituut voor de sociale verzekeringen der zelfstandigen vaststelt dat een aannemer of onderaannemer sociale schulden heeft, wordt de aannemer of onderaannemer hiervan in kennis gesteld met een aangetekende zending of elk ander middel dat de datum en de verzekerde aflevering van de zending waarborgt.
De aannemer of onderaannemer die binnen een termijn van vijftien kalenderdagen volgend op de kennisgeving de sociale schulden niet vereffend heeft noch een afbetalingsplan bij het sociaal verzekeringsfonds voor de sociale schulden heeft afgesloten, wordt als schuldenaar van sociale schulden opgenomen in een voor het publiek toegankelijke gegevensbank die bewijskracht heeft voor de uitvoering van de in § 6 bedoelde verplichting.
Van zodra de aannemer of onderaannemer geen sociale schulden meer heeft, wordt deze niet langer als schuldenaar van sociale schulden aangeduid in de voor het publiek toegankelijke gegevensbank bedoeld in het vorige lid.";
2° in paragraaf 5 worden de woorden "de in § 4 bedoelde verplichting" vervangen door de woorden "de in § 6 bedoelde verplichting" en worden de woorden "de gegevens bedoeld in paragraaf 2" vervangen door de woorden "de gegevens bedoeld in paragraaf 4";
3° in paragraaf 6 worden de woorden "voor het publiek toegankelijke gegevensbank bedoeld in paragraaf 2" vervangen door de woorden "voor het publiek toegankelijke gegevensbank bedoeld in paragraaf 4".
```

### programme-act-2026 p-68630e150f3dac5bd771768c (cited by lk-9c6785f7-e02f-4dd5-b9c0-fba3340524d0)

```text
Art. 143. In artikel 17ter van hetzelfde koninklijk besluit, laatst gewijzigd bij de programmawet van 22 december 2023, wordt tussen het vierde en het vijfde lid een lid ingevoegd, luidende:
"Indien de betrokkene noch in België, noch in het buitenland een gekende woonplaats of verblijfplaats heeft, of indien de vennootschap geen gekend adres heeft, kan de kennisgeving van de mogelijkheid tot het opleggen van de administratieve geldboete en de beslissing tot het opleggen van een administratieve geldboete met een aangetekende zending of elk ander middel dat de datum en de verzekerde aflevering van de zending waarborgt, meegedeeld worden aan de hoofdelijk aansprakelijke bedoeld in, naargelang het geval, artikel 15, § 1, derde lid, artikel 17bis, § 1bis of artikel 17bis, § 1ter.".
```

### programme-act-2026 p-318680cd8e87937aa97864ab (context by lk-9c6785f7-e02f-4dd5-b9c0-fba3340524d0)

```text
Art. 144. In artikel 23bis/3 van hetzelfde koninklijk besluit, ingevoegd bij de programmawet van 22 december 2023, worden de volgende wijzigingen aangebracht:
1° in het tweede lid worden de woorden "van dit artikel" vervangen door de woorden "van de gegevensverwerking";
2° het artikel wordt aangevuld met een lid, luidende:
"Indien de vennootschap of de zelfstandige de verplichting tot mededeling van de gegevens met betrekking tot de werkende vennoten of helpers, bedoeld in de artikelen 23bis/1 en 23bis/2, niet heeft vervuld, is het Rijksinstituut gemachtigd om zelf over te gaan tot de inschrijving en de bijwerking van deze gegevens in de Kruispuntbank van Ondernemingen.".
HOOFDSTUK 2. - Wijzigingen van de programmawet van 27 december 2004
```

### royal-decree-38-1967 p-4c6c87b18309417acc0e3a2c (context by lk-9c6785f7-e02f-4dd5-b9c0-fba3340524d0)

```text
[5 § 1quater. Loopt een administratieve geldboete van 500 tot 4.000 euro op per vastgestelde inbreuk, de
zelfstandige die de formaliteiten betreffende de helper voorzien in artikel 23bis/2 niet of niet correct heeft vervuld
binnen de in hetzelfde artikel bepaalde termijnen en wanneer deze inbreuk vastgesteld is door een bevoegde
ambtenaar van het Rijksinstituut voor de sociale verzekeringen der zelfstandigen of door een persoon bedoeld in
```

### royal-decree-38-1967 p-480d18105e50960318975559 (cited by lk-9c6785f7-e02f-4dd5-b9c0-fba3340524d0)

```text
artikel 23bis.]5
[5 § 1quinquies. Loopt een administratieve geldboete ten bedrage van het bedrag bedoeld in artikel 15/1, § 6, op
per vastgestelde inbreuk, doch evenwel begrensd tot een bedrag van 2.232,14 euro, de opdrachtgever of
aannemer die de in artikel 15/1, § 6, bedoelde storting niet verricht heeft en wanneer deze inbreuk vastgesteld is
door een bevoegde ambtenaar van het Rijksinstituut voor de sociale verzekeringen der zelfstandigen. Het bedrag
van 2.232,14 euro is gekoppeld aan het indexcijfer bedoeld in artikel 14, § 1, en wordt op 1 januari van ieder jaar
aangepast.]5
```

### royal-decree-38-1967 p-072f5b1e24ca60449d04edec (context by lk-9c6785f7-e02f-4dd5-b9c0-fba3340524d0)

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

### rsvz-index-royal-decree-2025-11-25 p-36536957895e4e7b599e5155 (context by lk-9c6785f7-e02f-4dd5-b9c0-fba3340524d0, lk-bbe539e2-79d7-4141-9d1b-56bc772d16ea)

```text
Tekst
```

### rsvz-index-royal-decree-2025-11-25 p-81cb17e8ca081ab0a73e28b2 (cited by lk-9c6785f7-e02f-4dd5-b9c0-fba3340524d0, lk-bbe539e2-79d7-4141-9d1b-56bc772d16ea)

```text
Artikel 1. Met het oog op de berekening van de bijdragen verschuldigd voor het jaar 2026:
1° wordt de breuk bedoeld in artikel 11, § 3, derde lid, van het koninklijk besluit nr. 38 van 27 juli 1967 houdende inrichting van het sociaal statuut der zelfstandigen, vervangen bij de wet van 22 november 2013, vastgesteld op 676,50/630,85;
2° wordt de breuk bedoeld in artikel 14, § 1, van hetzelfde besluit, gewijzigd bij de wetten van 30 maart 1994, 21 december 2007, 22 november 2013 en 12 juli 2022, vastgesteld op 676,50/142,75.
```

### rsvz-index-royal-decree-2025-11-25 p-cb7f929800f8beb7018a62ca (context by lk-9c6785f7-e02f-4dd5-b9c0-fba3340524d0, lk-bbe539e2-79d7-4141-9d1b-56bc772d16ea)

```text
Art. 2. Dit koninklijk besluit treedt in werking op 1 januari 2026.
```

### royal-decree-38-1967 p-2f2ee966dc507a7bc4fe10a6 (cited by lk-9c6785f7-e02f-4dd5-b9c0-fba3340524d0)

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

### royal-decree-38-1967 p-0f8b25bafad149baef83f111 (context by lk-9c6785f7-e02f-4dd5-b9c0-fba3340524d0)

```text
§ 3. Voor de toepassing van § 1, 3°, bepaalt de Koning wat dient te worden verstaan onder " vaststelling van
een geval van fiscale fraude ".
```

### programme-act-2023-12-22 p-094699b71f8780533071e873 (cited by lk-bbe539e2-79d7-4141-9d1b-56bc772d16ea)

```text
Art. 66. In artikel 17bis van hetzelfde besluit, ingevoegd bij de wet van 23 december 2009 en laatst gewijzigd bij de wet van 1 juli 2016, worden de volgende wijzigingen aangebracht:
1° een paragraaf 1ter wordt ingevoegd, luidende:
" § 1ter. Loopt een administratieve geldboete van 500 tot 4.000 euro op per vastgestelde inbreuk, de vennootschap die de formaliteiten betreffende de werkend vennoot voorzien in artikel 23bis/1 niet of niet correct heeft vervuld binnen de in hetzelfde artikel bepaalde termijnen en wanneer deze inbreuk vastgesteld is door een bevoegde ambtenaar van het Rijksinstituut voor de sociale verzekeringen der zelfstandigen of door een persoon bedoeld in artikel 23bis.
Zijn hoofdelijk gehouden tot de betaling van die administratieve geldboete, elke bestuurder of zaakvoerder van de vennootschap die de formaliteiten betreffende de werkend vennoot, waarvan sprake in het eerste lid, niet of niet correct heeft uitgevoerd";
2° een paragraaf 1quater wordt ingevoegd, luidende:
" § 1quater. Loopt een administratieve geldboete van 500 tot 4.000 euro op per vastgestelde inbreuk, de zelfstandige die de formaliteiten betreffende de helper voorzien in artikel 23bis/2 niet of niet correct heeft vervuld binnen de in hetzelfde artikel bepaalde termijnen en wanneer deze inbreuk vastgesteld is door een bevoegde ambtenaar van het Rijksinstituut voor de sociale verzekeringen der zelfstandigen of door een persoon bedoeld in artikel 23bis.";
3° een paragraaf 1quinquies wordt ingevoegd, luidende:
" § 1quinquies. Loopt een administratieve geldboete ten bedrage van het bedrag bedoeld in artikel 15/1, § 6, op per vastgestelde inbreuk, doch evenwel begrensd tot een bedrag van 2.232,14 euro, de opdrachtgever of aannemer die de in artikel 15/1, § 6, bedoelde storting niet verricht heeft en wanneer deze inbreuk vastgesteld is door een bevoegde ambtenaar van het Rijksinstituut voor de sociale verzekeringen der zelfstandigen. Het bedrag van 2.232,14 euro is gekoppeld aan het indexcijfer bedoeld in artikel 14, § 1, en wordt op 1 januari van ieder jaar aangepast.";
4° in paragraaf 2 wordt het eerste lid vervangen als volgt:
"De ambtenaar bedoeld bij artikel 17ter kan, wanneer verzachtende omstandigheden aanwezig zijn, een administratieve geldboete onder het in § 1, § 1ter en § 1quater vermelde minimumbedrag of onder het in § 1quinquies vermelde bedrag opleggen zonder dat de geldboete lager mag zijn dan 40 pct. van dat bedrag.";
5° een paragraaf 2/1 wordt ingevoegd, luidende:
" § 2/1. Bij herhaling binnen het jaar dat volgt op de datum van kennisgeving van de beslissing tot oplegging van de administratieve geldboete bedoeld in § 1, kan een administratieve geldboete van 1.000 tot 4.000 euro worden opgelegd.
Bij herhaling binnen het jaar dat volgt op de datum van kennisgeving van de beslissing tot oplegging van de administratieve geldboete bedoeld in § 1bis, kan een administratieve geldboete van het dubbele van het bedrag bedoeld in § 1bis worden opgelegd.
Bij herhaling binnen het jaar dat volgt op de datum van kennisgeving van de beslissing tot oplegging van de administratieve geldboete bedoeld in de §§ 1ter en 1quater, kan een administratieve geldboete van 1000 tot 8000 euro worden opgelegd.
Bij herhaling binnen het jaar dat volgt op de datum van kennisgeving van de beslissing tot oplegging van de administratieve geldboete bedoeld in § 1quinquies, kan een administratieve geldboete van het dubbele van het bedrag bedoeld in artikel 15/1, § 6, worden opgelegd.".
```

### programme-act-2023-12-22 p-c4ef53d2a8c759701a341dd7 (cited by lk-bbe539e2-79d7-4141-9d1b-56bc772d16ea)

```text
Art. 67. In artikel 17ter van hetzelfde besluit, ingevoegd bij de wet van 23 december 2009 en laatst gewijzigd bij de wet van 1 juli 2016, worden de volgende wijzigingen aangebracht:
1° in het derde lid wordt de tweede zin aangevuld met de woorden "of, in geval van een sanctie bedoeld in artikel 17bis, §§ 1ter of 1quinquies, desgevallend aan de betrokken vennootschap";
2° het vierde lid wordt vervangen als volgt:
"De kennisgeving van de mogelijkheid tot het opleggen van de administratieve geldboete dient te gebeuren uiterlijk binnen een termijn van twaalf maanden na:
- de effectieve aansluiting bij een sociale verzekeringsfonds voor zelfstandigen in de gevallen bedoeld in artikel 17bis, § 1, 1° ;
- de kennisname van het feit door het Rijksinstituut voor de sociale verzekeringen der zelfstandigen, voor wat betreft de gevallen bedoeld in artikel 17bis, § 1, 2° en 3° en § 1bis;
- de vaststelling van de inbreuk, voor wat betreft de gevallen bedoeld in artikel 17bis, §§ 1ter, 1quater of 1quinquies.";
3° tussen het vijfde en het zesde lid worden de volgende leden ingevoegd, luidende:
"In geval van een sanctie bedoeld in artikel 17bis, § 1, 1°, 2° en 3°, is het sociaal verzekeringsfonds waarbij de zelfstandige aangesloten is of was voor de periode van de inbreuk, bevoegd.
In geval van een sanctie bedoeld in artikel 17bis, § 1bis, is het sociaal verzekeringsfonds waarbij de betrokkene fictief aangesloten was voor de periode van de inbreuk, bevoegd.
In geval van een sanctie bedoeld in artikel 17bis, § 1ter, is het sociaal verzekeringsfonds waarbij de vennootschap, in toepassing van artikel 89, § 1, van de wet van 30 december 1992 houdende sociale en diverse bepalingen aangesloten is, op het ogenblik waarop de beslissing tot oplegging van de geldboete betekend wordt of het laatst aangesloten was, bevoegd.
In geval van een sanctie bedoeld in artikel 17bis, § 1quater, is het sociaal verzekeringsfonds waarbij de zelfstandige aangesloten is op het ogenblik waarop de beslissing tot oplegging van de geldboete betekend wordt, of het laatst aangesloten was, bevoegd.
In geval van een sanctie bedoeld in artikel 17bis, § 1quinquies, is het sociaal verzekeringsfonds waarbij de opdrachtgever of aannemer aangesloten is op het ogenblik waarop de beslissing tot oplegging van de geldboete betekend wordt, of het laatst aangesloten was, bevoegd.".
```

### programme-act-2023-12-22 p-8e9d9e45ea7351d0d4b4997a (context by lk-bbe539e2-79d7-4141-9d1b-56bc772d16ea)

```text
Art. 68. In artikel 17quater, eerste lid, van hetzelfde besluit, ingevoegd bij de wet van 23 december 2009, worden de woorden "of, in geval van een sanctie bedoeld in artikel 17bis, §§ 1ter of 1quinquies, desgevallend de betrokken vennootschap" ingevoegd tussen de woorden "de zelfstandige" en de woorden "die de beslissing".
```

### rsvz-withholding p-5f368046fac871b02eed15f9 (context by lk-bbe539e2-79d7-4141-9d1b-56bc772d16ea)

```text
Webservice Inhoudingsplicht
Wil je de beslissingen over de inhoudingsplicht voor sociale schulden voor een reeks ondernemingen nagaan? Dan bestaat er een beveiligde webservice Billretainment. Met die webservice kan je ook de betalingen voorbereiden als er een inhouding op een factuur van toepassing is.
Meer informatie?
Mail dan naar mailbox-ecl-ori@rsvz-inasti.fgov.be.
```

### rsvz-withholding p-cad576cd9653848a9dc1675c (cited by lk-bbe539e2-79d7-4141-9d1b-56bc772d16ea)

```text
Zijn er sancties als je de inhoudingsplicht niet naleeft?
Het RSVZ staat in voor het toezicht op de naleving van deze nieuwe verplichting.
Bij niet-naleving van de inhoudingsplicht, kan een administratieve geldboete van een bedrag dat gelijk is aan 15% van het totaalbedrag van de factuur opgelegd worden aan de opdrachtgever, aannemer of onderaannemer die de inhouding niet heeft toegepast op de factuur, met een plafond van 10.578,23 euro voor 2026 (jaarlijks te indexeren).
Deze boete kan er voor zorgen dat je onderneming in het rood verschijnt op de website www.checkinhoudingsplicht.be.
```

### rsvz-withholding p-58f81968a90bdee165ffc20f (context by lk-bbe539e2-79d7-4141-9d1b-56bc772d16ea)

```text
Wat moet ik doen als mijn medecontractant al sociale schulden heeft bij de RSZ en/of fiscale schulden bij de FOD Financiën?
Een onderneming kan niet als schuldenaar van sociale schulden in het sociaal statuut van de zelfstandigen aangeduid worden, indien zij al gelijktijdig is aangeduid als schuldenaar van sociale schulden ten aanzien van de RSZ en/of de fondsen (PDOK/FBZB) en fiscale schulden bij de FOD Financiën.
Als er al een inhoudingsplicht verschuldigd is bij de RSZ en bij de FOD Financiën, dan zal de inhoudingsplicht in het sociaal statuut van de zelfstandigen niet toegepast worden. Je kan in dat geval het ingehouden bedrag van de factuur enkel overmaken aan de RSZ en aan de FOD Financiën.
Opgelet! Als je medecontractant niet langer in het rood verschijnt voor de inhoudingsplicht bij de RSZ en/of bij de FOD FIN, dan kan de inhoudingsplicht in het sociaal statuut van de zelfstandigen worden geactiveerd.
```

### pc124-cao-2014-06-12-working-time-organisation p-62e7e8e2ccfe2933185c0027 (context by lk-bdef07ad-8a87-4a47-bb51-ecf6dd554edd, lk-ece96708-d8c6-4371-9e52-e46475574612)

```text
Artikel 13. ln het 2de lid van artikel 4 van de cao Article 13. Au 2ème alinéa de l'article 4 de la CCT
van 27 november 2008 worden de termen du 27 novembre 2008, les termes «arrêté royal du
`koninklijk besluit van 12 augustus 2008' vervangen 12 août 2008» sont remplacés par «arrêté royal du
door `koninklijk besluit van 12 juli 2009'. Deze 12 juillet 2009». Cette modification entre en vigueur
wijziging treedt in werking op de datum waarop het à la date d'entrée en vigueur de l'arrêté royal du 12
koninklijk besluit van 12 juli 2009 van kracht wordt. juillet 2009.
Hoofdstuk 6 — Geldigheidsduur Chapitre 6 — Durée de validité
```

### pc124-cao-2014-06-12-working-time-organisation p-8f9a966615213d70d76ebe81 (cited by lk-bdef07ad-8a87-4a47-bb51-ecf6dd554edd, lk-ece96708-d8c6-4371-9e52-e46475574612)

```text
Artikel 14. § 1. Deze CAO is gesloten voor een Article 14. § 1. Cette CCT est conclue pour une
onbepaalde duur. Ze treedt in werking op 1 januari durée indéterminée. Elle entre en vigueur le
2014. Zij kan door één der partijen worden 1er janvier 2014. Elle peut être dénoncée par l'une
opgezegd met in achtneming van een des parties, moyennant un préavis de six mois,
qpzeggingstermijn van zes maanden. De signifié par lettre recommandée au Président de la
opzegging wordt betekend bij aangetekend Commission paritaire de la construction.
schrijven, gericht aan de Voorzitter van het Paritair
Comité voor het Bouwbedrijf.
```

### pc124-cao-2014-06-12-working-time-organisation p-049878b4abf79434a42911b9 (cited by lk-bdef07ad-8a87-4a47-bb51-ecf6dd554edd, lk-ece96708-d8c6-4371-9e52-e46475574612)

```text
§ 2. Artikel 12 van deze CAO treedt in werking op § 2. L'article 12 de cette CCT entre en vigueur en
hetzelfde ogenblik ais de CAO over de même temps que la CCT relative aux règles de
procedureregels en de bijzondere voorwaarden procédure et aux modalités particulières
voor de tewerkstelling op zaterdag van studenten d'occupation le samedi des étudiants qui suivent
die bouwonderwijs volgen. un enseignement construction.
```

### pc124-cao-2014-06-12-working-time-organisation p-b05771bdf817d336a54d6a31 (cited by lk-bdef07ad-8a87-4a47-bb51-ecf6dd554edd)

```text
§ 3. De cao van 29 september 2005 tot uitvoering § 3. La CCT du 29 septembre 2005 portant
van artikel 26bis van de arbeidswet van 16 maart exécution de l'article 26bis de la loi du 16 mars
1971 (geregistreerd onder het nr. 77062/C0/124) 1971 sur le travail (enregistrée sous le n°
wordt opgeheven op de datum waarop deze cao 77062/C0/124) est abrogée à la date d'entrée en
van kracht wordt. vigueur de cette CCT.
Arbeidstijdorganisatie — CAO — 12/06/2014— CCT — Organisation du temps de travail —6
erefeffe ,e-er/eArozeeeroremiemseeezoemfozeefre>.w?y ,eeeeerewm
PARITAIR COMITÉ VOOR HET BOUWBEDRIJF
Toetredingsakte van 1 van de onderneming
Deze behoorlijk ingevulde, gedateerde en ondertekende toetredingsakte moet in tweevoud
(origineel en door de werkgever eensluidend verklaarde kopie) worden verzonden, ter
goedkeuring, naar het Beperkt Comité van het Paritair Comité voor het Bouwbedrijf, ter
attentie van:
de Voorzitter van het Paritair Comité voor het Bouwbedrijf
Fonds voor Bestaanszekerheid van de Werklieden uit het Bouwbedrijf
Koningsstraat 132 bus 1
1000 BRUSSEL
1. identificatie van de werkqever
Naam en voornaam of handelsnaam•
Woonplaats of maatschappelijke zetel: Straat
```

### pc124-cao-2014-06-12-working-time-organisation p-ee793ac7622b9a3c29ff5127 (context by lk-bdef07ad-8a87-4a47-bb51-ecf6dd554edd, lk-ece96708-d8c6-4371-9e52-e46475574612)

```text
nr •
Postcode• Gemeente:
Telefoon-
ldentiteit van de werkgever2.
Functie:
lnschrijvingsnummer bij de R.S.Z •
Aantal bij de R.S.Z. aangegeven werknemers (arbeiders en bedienden) (op 30 juni
van het jaar voorafgaand aan het jaar van
toetreding).
2. Tenuitvoerleqqinq van artikel 26bis, §1 bis van de arbeidswet van 16 maart 1971
(verhoqinq van de interne qrens)
In uitvoering van artikel 26bis, §1 bis van de arbeidswet van 16 maart 1971 wordt de
interne grens verhoogd van 91 uur tot maximaal 143 uur op jaarbasis.
3. Tenuitvoerleqqinq van artikel 26bis, §2bis van de arbeidswet van 16 maart 1971
(verhoqinq van het quotum overuren)
In uitvoering van artikel 26bis, §2bis van de arbeidswet van 16 maart 1971 wordt de
interne grens verhoogd van 91 uur tot 143 uur op voorwaarde dat de overuren
gebaseerd zijn op artikel 25 (buitengewone vermeerdering van werk) of op artikel 26,
```

### pc124-cao-2023-06-26-working-time-organisation p-c5a96c0153c34f6189fde5f2 (context by lk-bdef07ad-8a87-4a47-bb51-ecf6dd554edd)

```text
Artikel 3. Deze CAO is gesloten onder meer in Article 3. Cette CCT est notamment conclue en
toepassing van de bepalingen van: exécution des dispositions:
II het sectoraal akkoord van 26 juni 2023, Il de l'accord sectoriel du 26 juin 2023,
II de arbeidswet van 16 maart 1971, Il de la loi du 16 mars 1971 sur le travail,
Arbeidstijdorganisatie - CAO - 26/06/20234 - CCT - Organisation du temps de travail - 1
41 de wet van 17 maart 1987 en de collectieve 41 de la loi du 17 mars 1987 et de la convention
arbeidsovereenkomst nr. 42 van 2 juni 1987 collective de travail n° 42 du 2 juin 1987
betreffende de invoering van nieuwe arbeids- relatives à l'instauration de nouveaux régimes
regelingen in de ondernemingen. de travail dans les entreprises.
Hoofdstuk 3 - Wijzigingen van de cao van Chapitre 3 - Modifications à la CCTdu 22
22 december 2005 décembre 2005
```

### pc124-cao-2023-06-26-working-time-organisation p-85244ef82725765788e7f837 (cited by lk-bdef07ad-8a87-4a47-bb51-ecf6dd554edd)

```text
Artikel 4. Artikel 53bis van de cao van 22 Article 4. L'article 53bis de la CCT du 22 décembre
december 2005 (Arbeidstijdorganisatie), 2005 (Organisation du temps de travail), inséré
ingevoegd bij de cao van 12 juni 2014 par la CCTdu 12 juin 2014 (Modernisation du droit
(Modernisering van het arbeidsrecht en wijziging du travail et modification de différentes CCT
van verschillende CAO's over arbeidstijd- relatives à l'organisation du temps de travail dans
organisatie in de ondernemingen die ressorteren les entreprises qui ressortissent à la Commission
onder het Paritair Comité voor het Bouwbedrijf) paritaire de la construction), est remplacé par la
wordt vervangen door de volgende bepaling: disposition suivante:
"Artikel 53bis. Bij afwijking van artikel4,2° van de "Article 53bis. Par dérogation à l'article 4, 2° de la
wet van 6 april 1960 betreffende de uitvoering loi du 6 avril 1960 concernant l'exécution de
van bouwwerken, is het toegestaan om in de travaux de construction, il est permis dans les
ondernemingen zoals bedoeld in artikel 1 op entreprises visées à l'article I'" d'occuper des
zaterdag studenten te werk te stellen. Deze étudiants le samedi. Cette occupation s'effectue
tewerkstelling heeft plaats overeenkomstig de conformément aux règles relatives à l'occupation
regels betreffende de tewerkstelling van des étudiants, notamment en ce qui concerne la
studenten, meer bepaald met betrekking tot de réglementation de la sécurité. Une CCT distincte
veiligheidsreglementering. Een afzonderlijke CAO détermine les règles de procédure et les
regelt de procedureregels en de bijzondere modalités particulières relatives à cette
voorwaarden voor deze tewerkstelling." occupation."
ArtikelS. Artikel 54 van de cao van 22 december Article 5. L'article 54 de la CCT du 22 décembre
```

### pc124-cao-2023-06-26-working-time-organisation p-05855a55006c11c994b3134c (context by lk-bdef07ad-8a87-4a47-bb51-ecf6dd554edd)

```text
2005 (Arbeidstijdorganisatie), vervangen bij de 2005 (Organisation du temps de travail), remplacé
cao van 8 oktober 2009 (Wijziging van de cao van par la CCT du 8 octobre 2009 (Modification de la
22 december 2005 betreffende de CCTdu 22 décembre 2005 relative à l'organisation
arbeidstijdorganisatie registratienummer du temps de travail - n° d'enregistrement
96322/CO/124) wordt aangevuld met het 96322/CO/124), est complété par l'alinéa
volgende lid: suivant:
"Via een specifieke machtiging kan ook "Moyennant une autorisation spécifique, il peut
afgeweken worden van de verplichte rust op aussi être dérogé au repos obligatoire du samedi
zaterdag voor levering van bouwmaterialen pour la livraison de matériaux de construction (à
(levering stortklaar beton uitgezonderd). De l'exception de la livraison de béton prêt à
specifieke machtiging wordt verleend via dezelfde l'emploi). L'autorisation spécifique est accordée
procedure en onder dezelfde voorwaarden als via la même procédure et aux mêmes conditions
voor de arbeiders die op zaterdag ten dienste que pour les ouvriers qui sont au service de la
staan van het cliënteel, zoals bepaald in het 2e en clientèle le samedi, comme le prévoit les alinéas 2
3e lid van dit artikel. De arbeiders die ten dienste et 3 de cet article. Les ouvriers qui sont au service
staan van het cliënteel op zaterdag en de la clientèle le samedi et qui sont occupés dans
tewerkgesteld in bedrijven, bedoeld in artikel l, des entreprises, visées à l'article l, qui livrent
die effectief op zaterdag leveren, moeten effectivement le samedi, doivent recevoir au
minimaal het loon van categorie II ontvangen." moins le salaire de la catégorie Il.''
Arbeidstijdorganisatie - CAO - 26/06/20234 - CCT - Organisation du temps de travail - 2
```

### pc124-cao-2014-09-11-student-saturday-work p-189c3f2443bd948b13928702 (context by lk-bdef07ad-8a87-4a47-bb51-ecf6dd554edd)

```text
Artikel 7. Studenten mogen niet worden Article 7. Les étudiants ne peuvent pas être
tewerkgesteld op zaterdag wanneer er occupés le samedi lorsqu'il y a du chômage
effectieve tijdelijke werkloosheid wegens temporaire effectif pour cause économique
economische reden is in de week van en durant la semaine et celle qui suit ce samedi.
volgend op die zaterdag.
Hoofdstuk 5 — Geldigheidsduur Chapitre 5 — Durée de validité
```

### pc124-cao-2014-09-11-student-saturday-work p-737caa05983cc18140f14dab (cited by lk-bdef07ad-8a87-4a47-bb51-ecf6dd554edd)

```text
Artikel 8. Deze CAO is gesloten voor een Article 8. Cette CCT est conclue pour une
onbepaalde duur. Ze treedt in werking op 1 durée indéterminée. Elle entre en vigueur le
september 2014. Zij kan door één der partijen 1 er septembre 2014. Elle peut être dénoncée
worden opgezegd met inachtneming van een par l'une des parties, moyennant un préavis de
opzeggingstermijn van zes maanden. De six mois, signifié par lettre recommandée au
opzegging wordt betekend bij aangetekend Président de la Commission paritaire de la
schrijven, gericht aan de Voorzitter van het construction.
Paritair Comité voor het Bouwbedrijf.
Studentenarbeid op zaterdag — CAO — 11/09/2014 — CCT — Travail des étudiants le samedi - 2
```

### programme-act-2026 p-821dbb1eaacf0e73a035722e (context by lk-c7e77053-8c61-4952-bbf3-1abb50ff3f39)

```text
Art. 107. De Koning bepaalt bij een besluit vastgesteld na overleg in de Ministerraad, de overgangsregeling die geldt voor de toepassing van de doelgroepverminderingen voor de aanwervingen van een eerste, tweede en/of derde werknemer die in toepassing van artikel 342 van de programmawet (I) van 24 december 2002, zijn aangevat voor de datum van inwerkingtreding van dit hoofdstuk.
```

### programme-act-2026 p-78993d62a1de8d4d364c39c6 (cited by lk-c7e77053-8c61-4952-bbf3-1abb50ff3f39)

```text
Art. 108. Dit hoofdstuk treedt in werking op 1 juli 2026.
HOOFDSTUK 3. - Beperking van de vrijstelling van socialezekerheidsbijdragen boven het RSZ-loonplafond
```

### programme-act-2026 p-fe9d09387da200dce30b8a0c (context by lk-c7e77053-8c61-4952-bbf3-1abb50ff3f39)

```text
Art. 109. Artikel 38, § 1, van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers, gewijzigd bij de wet van 18 juli 2025, wordt aangevuld met een lid, luidende:
"De bepalingen van het tweede tot en met vierde lid zijn niet van toepassing op het loon van betaalde sportbeoefenaars of beroepswielrenners tewerkgesteld door de werkgevers bedoeld in artikel 353bis/16 van de programmawet (I) van 24 december 2002."
```

### programme-act-2026 p-2e4f8b45a5558ad840c3b83c (context by lk-c7e77053-8c61-4952-bbf3-1abb50ff3f39)

```text
Art. 103. Artikel 336, § 1, van de programmawet (I) van 24 december 2002, gewijzigd bij de wetten van 26 december 2015 en van 16 oktober 2023, wordt aangevuld met een lid, luidende:
"G21 is gelijk aan 2000 euro."
```

### programme-act-2026 p-3d55dcc8a4346241fd3c2485 (cited by lk-c7e77053-8c61-4952-bbf3-1abb50ff3f39)

```text
Art. 104. In artikel 342, eerste lid, van dezelfde wet, gewijzigd bij de programmawet van 27 december 2021 en de wet van 16 oktober 2023, wordt het woord "drie" vervangen door het woord "vijf".
```

### programme-act-2026 p-b17c1b122e772fb3a2ca20fe (context by lk-c7e77053-8c61-4952-bbf3-1abb50ff3f39)

```text
Art. 105. In de Franse tekst van artikel 343, § 1, 3°, eerste lid, van dezelfde wet, vervangen bij de programmawet van 27 december 2021, worden de woorden "un engagement simultané" vervangen door de woorden "l'occupation simultanée".
```

### programme-act-i-2002-12-24 p-25dbef82668e7852605714f1 (cited by lk-c7e77053-8c61-4952-bbf3-1abb50ff3f39)

```text
Art. 343.<W 2003-12-22/42, art. 49, 006 ; Inwerkingtreding : 01-01-2004> § 1. [4 Voor de toepassing van deze onderafdeling wordt verstaan onder:
1° "datum van indiensttreding": de dag waarop de contractuele arbeidsrelatie aanvangt;
2° "nieuwe werkgever van een eerste werknemer": een werkgever die nooit onderworpen is geweest aan de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, voor de tewerkstelling van werknemers andere dan leerlingen, dienstboden, deeltijds leerplichtigen, gelegenheidswerknemers en flexi-jobwerknemers of die, sedert ten minste twaalf opeenvolgende maanden die de datum van indiensttreding voorafgaan, hieraan niet meer onderworpen was en die, op de datum van indiensttreding van de eerste werknemer, geen deel uitmaakt van een simultane technische bedrijfseenheid waar al een werknemer in dienst is; is evenwel geen nieuwe werkgever van een eerste werknemer, de werkgever die deel uitmaakt van een historische technische bedrijfseenheid, en bij wie op de datum van indiensttreding van de eerste werknemer, tevens één of meer werknemers die vervanger zijn in de zin van artikel 344, in dienst treden;
3° "nieuwe werkgever van een n-de werknemer": een werkgever die sedert ten minste twaalf opeenvolgende maanden die de datum van indiensttreding van een n-de werknemer voorafgaan, niet onderworpen is geweest aan de voornoemde wet van 27 juni 1969 voor een gelijktijdige tewerkstelling van meer dan n-1 werknemers, andere dan leerlingen, dienstboden, deeltijds leerplichtigen, gelegenheidswerknemers en flexi-jobwerknemers, en die op de datum van indiensttreding van een n-de werknemer geen deel uitmaakt van een simultane technische bedrijfseenheid waar al n werknemers in dienst zijn;
De Koning verduidelijkt, bij een besluit vastgesteld na overleg in de Ministerraad, hoe de telling van de n-de werknemer bedoeld in het eerste lid, 3°, dient te gebeuren in geval de werkgever deel uitmaakt van een technische bedrijfseenheid;
4° "technische bedrijfseenheid": de eenheid bestaande uit meerdere juridische entiteiten, met een aantoonbare sociale band door middel van minstens één gemeenschappelijk betrokken persoon, ongeacht zijn functie binnen die entiteiten, en met een gemeenschappelijkheid die zich uit in een simultane of historische socio-economische verwevenheid, respectievelijk simultane of historische technische bedrijfseenheid genoemd;
Voor het bepalen van de sociale band bedoeld in het eerste lid, 4°, worden de werknemers, overgenomen in toepassing van hoofdstuk III van CAO 32bis, niet in aanmerking genomen;
5° "simultane technische bedrijfseenheid": twee of meer ondernemingen die op de datum van indiensttreding van de nieuwe werknemer voor wie de werkgever de doelgroepvermindering, bedoeld in deze onderafdeling, wenst toe te passen, in de tijd naast elkaar actief zijn en een sociale band en een socio-economische verwevenheid met elkaar hebben;
6° "historische technische bedrijfseenheid": twee of meer ondernemingen die op de datum van indiensttreding van de nieuwe werknemer voor wie de werkgever de doelgroepvermindering, bedoeld in deze onderafdeling, wenst toe te passen, een sociale band en een voorafgaandelijke socio-economische verwevenheid met elkaar hebben. De verwevenheid van de verschillende entiteiten is beperkt tot een periode van 12 maanden.]4
§ 2. [4 ...]4
§ 3. [4 ...]4
[1 § 3/1. [4 ...]4
§ 3/2. [4 ...]4]1
[3 § 3/3. [4 ...]4]3
§ 4. De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, wat wordt verstaan onder leerlingen, dienstboden [4 , deeltijds leerplichtigen, gelegenheidswerknemers en flexi-jobwerknemers]4.
----------
(1)<W 2013-12-26/09, art. 19, 052; Inwerkingtreding : 01-01-2014>
(2)<W 2015-07-20/13, art. 18, 062; Inwerkingtreding : 01-09-2015>
(3)<W 2015-12-26/04, art. 15, 065; Inwerkingtreding : 01-01-2016>
(4)<W 2021-12-27/01, art. 126, 098; Inwerkingtreding : 01-01-2022>
```

### programme-act-i-2002-12-24 p-e1090602b2acc0bab4a9c0da (cited by lk-c7e77053-8c61-4952-bbf3-1abb50ff3f39)

```text
Art. 344.[1 De in artikel 343 bedoelde werkgever kan het voordeel van deze onderafdeling niet genieten wanneer de nieuw in dienst genomen werknemer een werknemer vervangt die in de loop van de twaalfmaanden voorafgaand aan de datum van indiensttreding bij dezelfde technische bedrijfseenheid in dienst was.
De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, wat onder vervanger wordt verstaan.]1
----------
(1)<W 2021-12-27/01, art. 127, 098; Inwerkingtreding : 01-01-2022>
```

### programme-act-i-2002-12-24 p-d9d4d5e309033fcbb07a16ee (context by lk-c7e77053-8c61-4952-bbf3-1abb50ff3f39)

```text
Art. 345. (§ 1.) Wanneer de nieuwe werkgever voor de aanwerving van een eerste werknemer van het voordeel geniet zoals bedoeld in artikel 342, dan worden de bijdragen voor de administratiekosten die hij, voor de betrokken werknemer, verschuldigd is aan een erkend sociaal secretariaat voor werkgevers, ten laste genomen door de Rijksdienst voor Sociale Zekerheid volgens de nadere regels en ten belope van de bedragen die zijn bepaald bij koninklijk besluit zolang hij van de voordelen geniet zoals bedoeld in artikel 342. <W 2007-04-27/35, art. 42, 026; Inwerkingtreding : 01-04-2007>
(§ 2. Bij een besluit vastgesteld na overleg in de Ministerraad, kan de Koning, voor de werkgevers van de sectoren die gelegenheidswerknemers tewerkstellen in de zin van de uitvoeringsbesluiten van de wet tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, die onderworpen zijn aan het geheel der regelingen als bedoeld in artikel 21, § 1, van de wet van 29 juni 1981 en voor de categorieën van werknemers tewerkgesteld door deze werkgevers die Hij bepaalt, bepalen dat de bijdragen voor de administratiekosten die de werkgever verschuldigd is aan een erkend sociaal secretariaat van werkgevers voor de bedoelde werknemers ten laste worden genomen door de Rijksdienst voor sociale zekerheid volgens de modaliteiten en ten belope van de bedragen die Hij bepaalt. Hij bepaalt eveneens de periode tijdens welke dit voordeel wordt toegekend.) <W 2007-04-27/35, art. 42, 026; Inwerkingtreding : 01-04-2007>
Onderafdeling 5. - Jonge werknemers.
```

### programme-act-i-2002-12-24 p-dadb3e8409468677178e2c0b (cited by lk-c7e77053-8c61-4952-bbf3-1abb50ff3f39)

```text
Art. 342.Voor zover ze kunnen beschouwd worden als nieuwe werkgevers, kunnen de werkgevers bedoeld in artikel 335 aanspraak maken op een doelgroepvermindering tijdens een aantal kwartalen, die gespreid zijn over een periode van een aantal kwartalen, voor eerste aanwervingen van werknemers, en met name voor maximaal [3 vijf]3 werknemers.
De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, de periode waarin de vermindering wordt toegekend en de periode waarin de vermindering moet worden uitgeput.
----------
(1)<W 2015-12-26/04, art. 14, 065; Inwerkingtreding : 01-01-2016>
(2)<W 2023-10-16/03, art. 9, 106; Inwerkingtreding : 01-01-2024>
(3)<W 2026-05-30/01, art. 104, 123; Inwerkingtreding : 01-07-2026>
```

### programme-act-i-2002-12-24 p-cea72d2c8017e2047ea51f65 (context by lk-c7e77053-8c61-4952-bbf3-1abb50ff3f39)

```text
Art. 341bis. <Ingevoegd bij W 2003-04-08/33, art. 69; Inwerkingtreding : 27-04-2003> De werkgevers bedoeld in artikel 335 kunnen aanspraak maken op een doelgroepvermindering tijdens het kwartaal van indienstneming en tijdens een aantal kwartalen die erop volgen naar aanleiding van de aanwerving van een uitkeringsgerechtigde volledige werkloze, een gerechtigde op maatschappelijke integratie of een rechthebbende op financiële maatschappelijke hulp.
De Koning kan, bij een besluit vastgelegd na overleg in de Ministerraad, bepalen wat wordt verstaan onder uitkeringsgerechtigde volledige werkloze, gerechtigde op maatschappelijke integratie en rechthebbende op financiële maatschappelijke hulp.
Art. 341bis_VLAAMS_GEWEST.
<Ingevoegd bij W 2003-04-08/33, art. 69; Inwerkingtreding : 27-04-2003> De werkgevers bedoeld in artikel 335 kunnen aanspraak maken op een doelgroepvermindering tijdens het kwartaal van indienstneming en tijdens een aantal kwartalen die erop volgen naar aanleiding van de aanwerving van een uitkeringsgerechtigde volledige werkloze, een gerechtigde op maatschappelijke integratie of een rechthebbende op financiële maatschappelijke hulp.
De Koning kan, bij een besluit vastgelegd na overleg in de Ministerraad, bepalen wat wordt verstaan onder uitkeringsgerechtigde volledige werkloze, gerechtigde op maatschappelijke integratie en rechthebbende op financiële maatschappelijke hulp.
Art. 341bis_VLAAMS_GEWEST_(TOEKOMSTIG_RECHT).
<Opgeheven bij DVR 2022-01-14/24, art. 58, 103; Inwerkingtreding : 01-07-2025>
Onderafdeling 4. - Eerste aanwervingen.
```

### rsz-ciao-who p-14bea87936127c0c5b783a42 (context by lk-c864e5b5-b6e1-4b94-b5b6-7f4b280d29ad)

```text
Inhoud
Werkgevers
Werknemers, zelfstandigen, uitzendkrachten, jobstudenten en stagiairs
Buitenlandse ondernemingen, zelfstandigen en werknemers
```

### rsz-ciao-who p-f4204a25ab33f47b40264dd8 (cited by lk-c864e5b5-b6e1-4b94-b5b6-7f4b280d29ad)

```text
Werkgevers
Als werkgever, aannemer of onderneming die een contract heeft met een opdrachtgever, moet u ervoor zorgen dat uw werknemers, onderaannemers en werknemers van onderaannemers correct geregistreerd zijn. U moet:
een registratiesysteem ter beschikking stellen van de onderaannemers op wie u beroep doet, of met wederzijdse instemming overeenkomen dat de aannemer en eventuele onderaannemers een alternatieve registratiewijze toepassen
ervoor zorgen dat gegevens voor uw onderneming effectief en correct geregistreerd worden en doorgestuurd worden naar de gegevensbank
uw werknemers een registratiemiddel bezorgen dat compatibel is met het registratieapparaat op de arbeidsplaats
uw personeel informeren over de registratieprocedure. Uw medewerkers vinden meer informatie over de registratie onder Check in and out at work op het portaal Burger van de sociale zekerheid.
Zelf gebruikt u de onlinedienst Check in and out at work om de registraties van uw personeel te raadplegen.
```

### rsz-ciao-who p-487602b358727ca124d4c4dc (cited by lk-c864e5b5-b6e1-4b94-b5b6-7f4b280d29ad)

```text
Fouten in de registratie melden
Neem binnen de 30 dagen na de registratiedatum contact op met de RSZ om wijzigingen aan registraties van uw eigen personeel aan te vragen. U moet daarbij ook de nodige bewijsstukken leveren.
```

### workinginbelgium-check-in-and-out-at-work p-fcc6baffc68bf812b21c946c (context by lk-c864e5b5-b6e1-4b94-b5b6-7f4b280d29ad)

```text
Wat moet er precies geregistreerd worden?
Iedereen die bepaalde werken in onroerende staat (met uitzondering van schoonmaakactiviteiten) en de levering van stortklaar beton uitvoert, zal de eigen aankomst op en het vertrek van de werkplaats moeten registreren.
Er zijn twee soorten registraties: in en out. De registratie ‘in’ gebeurt wanneer de persoon die het werk uitvoert op de werkplaats aankomt. De registratie ‘out’ gebeurt wanneer de persoon die het werk uitvoert de werkplaats verlaat.
```

### workinginbelgium-check-in-and-out-at-work p-97a1cba0740e7e32089681ac (cited by lk-c864e5b5-b6e1-4b94-b5b6-7f4b280d29ad)

```text
Wie is verantwoordelijk voor de registratie in Check in and out at work?
De verantwoordelijkheid voor de registratie ligt zowel bij de onderneming die iemand aan het werk zet, als bij de persoon die het werk uitvoert.
Werknemers, zelfstandigen, uitzendkrachten, jobstudenten en stagiairs registreren zelf hun aanwezigheid op de werkplek, onmiddellijk en ter plaatse. Als werkgever kunt u de registratie niet op voorhand doen.
```

### workinginbelgium-check-in-and-out-at-work p-e07971dba20d4822bfd7ac02 (context by lk-c864e5b5-b6e1-4b94-b5b6-7f4b280d29ad)

```text
Werkgevers
Als werkgever, aannemer of onderneming dat een contract heeft met een opdrachtgever gebruikt u de onlinedienst Check in and out at work om de registraties van uw personeel te raadplegen.
U moet ervoor zorgen dat uw werknemers, onderaannemers en werknemers van onderaannemers geregistreerd zijn. Daarvoor moet u:
een registratiesysteem ter beschikking stellen van de onderaannemers op wie u beroep doet, of met wederzijdse instemming overeenkomen dat de aannemer en eventuele onderaannemers een alternatieve registratiewijze toepassen,
ervoor zorgen dat gegevens voor uw onderneming effectief en correct geregistreerd worden en doorgestuurd worden naar de gegevensbank,
uw werknemers een registratiemiddel bezorgen dat compatibel is met het registratieapparaat op de arbeidsplaats, en
uw personeel informeren over de registratieprocedure.
```

### rsz-ciao-who p-1a5c618601d342f94901b74c (context by lk-c864e5b5-b6e1-4b94-b5b6-7f4b280d29ad)

```text
Werknemers, zelfstandigen, uitzendkrachten, jobstudenten en stagiairs
Werknemers, zelfstandigen, uitzendkrachten, jobstudenten, en stagiairs gebruiken Check in and out at work om:
zichzelf onmiddellijk en ter plaatse te registreren, en
hun eigen registraties te raadplegen.
Zelfstandigen die beroep doen op onderaannemers zijn gebonden aan dezelfde regels als werkgevers.
Organisaties die gebruik maken van een uitzendkracht moeten het registratiemiddel ter beschikking stellen aan die uitzendkracht, en/of de registratiemethode contractueel vastleggen.
```

### chamber-doc-56-1378-001-programme-act-bill p-0eec6baacefd0a3f7f8bf0aa (context by lk-c864e5b5-b6e1-4b94-b5b6-7f4b280d29ad)

```text
Art. 118 Art. 118
Dit artikel verduidelijkt het principe dat de gegevens Cet article clarifie le principe selon lequel les données
van de aanwezigheidsregistratie onmiddellijk moeten de présence doivent être immédiatement transmises à
worden doorgestuurd naar de gegevensbank. De (on- la base de données. Le (sous) entrepreneur prend les
der)aannemer dient de nodige maatregelen te nemen mesures nécessaires à ce que chaque personne puisse
opdat elke persoon die in zijn opdracht de arbeidsplaats s’enregistrer avant de pénétrer ou de quitter, pour son
betreedt en verlaat zich kan registreren. compte, sur le chantier temporaire ou mobile.
```

### chamber-doc-56-1378-001-programme-act-bill p-cc1ac5656cb7c8a297212a25 (cited by lk-c864e5b5-b6e1-4b94-b5b6-7f4b280d29ad)

```text
Art. 119 Art. 119
Overeenkomstig artikel 31sexies Welzijnswet moet elke Conformément à l’article 31sexies de la loi sur le
natuurlijke persoon die zich aanbiedt op een tijdelijke of bien-être des travailleurs, toute personne physique qui
mobiele bouwplaats onmiddellijk zijn aanwezigheid op se présente sur un chantier temporaire ou mobile doit
de bouwplaats registreren. Deze bepaling wordt aange- immédiatement enregistrer sa présence sur le chantier.
past vanwege de uitbreiding tot de verplichte registratie Cette disposition est modifiée en raison de l’extension
bij het verlaten van de bouwplaats (check-OUT) en het de l’enregistrement obligatoire au départ du chantier
afschaffen van de anticipatieve registratiemogelijkheid. (check-OUT) et de la suppression de la possibilité
Voortaan moeten betrokkenen hun aanwezigheid op de d’enregistrement anticipé. Désormais, les personnes
bouwplaats bij elke aankomst en bij elk vertrek in real concernées doivent enregistrer leur présence sur le
time registreren. Om die manier kan op elk ogenblik de chantier en temps réel à chaque arrivée et à chaque
reële aanwezigheid van de betrokken personen geverifi- départ. De cette manière, la présence réelle des per-
eerd worden. Hiertoe wordt in paragraaf 1 gepreciseerd sonnes concernées peut être vérifiée à tout moment. À
dat de registratie bij elke aankomst en vertrek dient te cette fin, le paragraphe 1er précise que l’enregistrement
gebeuren. Verder wordt de mogelijkheid tot registratie doit se faire à chaque arrivée et à chaque départ. En
vanop een andere plaats dan de werf, voorzien bij outre, la possibilité d’enregistrement à un autre endroit
paragraaf 3, opgeheven. De werkgever moet ervoor que le chantier, prévu au paragraphe 3, est supprimée.
zorgen dat zijn werknemer zich kan registreren. De L’employeur doit veiller à ce que son travailleur puisse
werknemer zelf is verantwoordelijk voor de registratie s’enregistrer. Le travailleur est lui-même responsable
van zijn aanwezigheid op de arbeidsplaats met behulp de l’enregistrement de sa présence sur le lieu de travail
```

### chamber-doc-56-1378-001-programme-act-bill p-976cc57040869f2d6e6edf55 (cited by lk-c864e5b5-b6e1-4b94-b5b6-7f4b280d29ad)

```text
van de door de werkgever verstrekte middelen zoals een à l’aide des moyens fournis par l’employeur, tels qu’un
QR-code of een andere methode. Als de werkgever aan code QR ou une autre méthode. Si l’employeur a rempli
zijn verplichtingen heeft voldaan, is hij niet verantwoor- ses obligations, il n’est pas responsable des oublis, des
delijk voor vergetelheden, fouten, of weigering van de erreurs ou du refus de l’employé de s’enregistrer. Il n’est
werknemer om zich te registreren. Het is niet voorzien pas prévu que l’employeur doive fournir un smartphone
dat de werkgever zijn werknemers een smartphone moet à ses travailleurs afin de garantir les enregistrements
verstrekken om te zorgen voor de nodige registraties. nécessaires.
```

### chamber-doc-56-1378-001-programme-act-bill p-fd595d3102647f417149f456 (context by lk-c864e5b5-b6e1-4b94-b5b6-7f4b280d29ad)

```text
Art. 120 Art. 120
Deze bepaling betreft een terminologische correc- Cette disposition concerne une correction termino-
tie van de verwijzing naar de beraadslaging van het logique de la référence à la délibération du Comité de
Informatieveiligheidscomité (IVC). sécurité de l’information (CSI).
```

### chamber-doc-56-1378-001-programme-act-bill p-57fe24a02968b59a674e9171 (context by lk-c864e5b5-b6e1-4b94-b5b6-7f4b280d29ad)

```text
Art. 117 Art. 117
De aanwezigheidsregistratie op de werf dient in real L’enregistrement des présences sur le chantier doit se
time ter plaatse te gebeuren. De registratie kan niet lan- faire en temps réel sur place. L’inscription ne peut plus
ger vanop een andere plaats gebeuren. Artikel 31quater, se faire à partir d’un autre lieu. L’article 31quater, § 2,
```

### chamber-doc-56-1378-001-programme-act-bill p-b44acee27e44d941da2e6c1a (cited by lk-c864e5b5-b6e1-4b94-b5b6-7f4b280d29ad)

```text
§ 2, eerste en tweede lid, van de Welzijnswet wordt in alinéas, 1er et 2, de la loi sur le bien-être des travailleurs
die zin aangepast. De registratie kan niet langer vooraf est adapté en ce sens. L’enregistrement ne peut plus
door de werkgever worden gedaan in de plaats van de être effectué à l’avance par l’employeur à la place du
werknemer. De werknemer zelf is verantwoordelijk voor travailleur. Le travailleur est lui-même responsable de
het registreren van zijn aanwezigheid op de arbeidsplaats, l’enregistrement de sa présence sur le lieu de travail, au
op het moment van de activiteit. De registratie moet moment de l’activité. L’enregistrement doit être effectué
worden uitgevoerd door de werknemer zelf. par le travailleur lui-même.
De aanduiding van de actoren verantwoordelijk voor La désignation des acteurs responsables de la livrai-
de levering, de plaatsing en de goede werking van het son, de l’installation et du bon fonctionnement de l’appa-
registratieapparaat op de bouwplaats blijft onveranderd. reil d’enregistrement sur le chantier reste inchangée.
De bestaande bewoordingen van de wet zijn techno- Les termes actuels de la loi sont neutres sur le plan
logieneutraal en geschikt voor toekomstige technolo- technologique et appropriés aux technologies futures.
gieën. Zo kan de registratie bv. klassiek gebeuren via Ainsi, l’enregistrement peut par exemple se faire de
een badgesysteem waarvoor de aannemer-werkgever manière classique via un système de badges, pour
dan ook een badge ter beschikking moet stellen aan lequel l’entrepreneur-employeur doit alors mettre un
zijn werknemer of de zelfstandige die in zijn opdracht badge à la disposition de son employé ou du travailleur
de arbeidsplaats betreedt maar de registratie kan even indépendant qui accède au lieu de travail pour son
goed gebeuren door een QR-code. compte, mais l’enregistrement peut tout aussi bien se
faire via un code QR.
Ook de sancties voor de werkgever, zijn aangestelde of Les sanctions pour l’employeur, son préposé ou son
```

### chamber-doc-56-1378-001-programme-act-bill p-5a2801dc268be09cbf4422a3 (context by lk-c864e5b5-b6e1-4b94-b5b6-7f4b280d29ad)

```text
lasthebber, blijven ongewijzigd. Het niet-naleven van de mandataire restent aussi inchangées. Le non-respect
verplichtingen uit hoofde van de Welzijnswet kan worden des obligations en vertu de la loi sur le bien-être des
K A M E R • 3 e Z I T T I N G VA N D E 5 6 e Z I T T I N G S P E R I O D E 2025 2026 CHAMBRE 3 e S E S S I O N D E L A 5 6 e L É G I S L AT U R E
DOC 56 1378/001 93
bestraft met een sanctie van niveau 3 of 4 (art. 132 van travailleurs sont passibles d’une sanction de niveau 3
Sociaal Strafwetboek). ou 4 (art. 132 du Code pénal social).
```

### rsz-ciao-employer-page p-73690db743d47a0ba420829d (context by lk-c864e5b5-b6e1-4b94-b5b6-7f4b280d29ad)

```text
Informeer uw medewerkers
Breng uw medewerkers op de hoogte van de verplichting tot registratie en de manier waarop ze zich kunnen registreren:
Brochure voor medewerkers .pdf - Nieuw venster
Poster 1 voor de werkplaats .pdf - Nieuw venster
Poster 2 voor de werkplaats .pdf - Nieuw venster
```

### royal-decree-2026-09-16 p-4617b88c54dead12f42851db (context by lk-c864e5b5-b6e1-4b94-b5b6-7f4b280d29ad)

```text
Art. 7. In artikel 11 van hetzelfde besluit wordt de bepaling onder 5 Art. 7. Dans l’article 11 du même arrêté, le 5o est abrogé.
opgeheven.
```

### royal-decree-2026-09-16 p-234af3c95525b1b18e73b4d0 (cited by lk-c864e5b5-b6e1-4b94-b5b6-7f4b280d29ad)

```text
Art. 8. Treden in werking op 1 januari 2027: Art. 8. Entrent en vigueur le 1er janvier 2027 :
1o Hoofdstuk 1 van Titel 6 van de programmawet van 30 mei 2026; 1o le Chapitre 1er du Titre 6 de la loi-programme du 30 mai 2026;
o
2 dit besluit. 2o le présent arrêté.
```

### royal-decree-2026-09-16 p-6175793e8ece9fa4d3e1ed76 (context by lk-c864e5b5-b6e1-4b94-b5b6-7f4b280d29ad)

```text
Art. 9. De minister bevoegd voor Werk, de minister bevoegd voor Art. 9. Le ministre qui a l’Emploi dans ses attributions, le ministre
Sociale Zaken en de minister bevoegd voor Sociale Fraudebestrijding qui a les Affaires sociales dans ses attributions et le ministre qui a la
zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit. Lutte contre la Fraude sociale dans ses attributions sont chargés, chacun
en ce qui le concerne, de l’exécution du présent arrêté.
Gegeven te Brussel, 16 september 2026. Donné à Bruxelles, le 16 septembre 2026.
FILIP PHILIPPE
Van Koningswege: Par le Roi :
De Minister van Werk, Le Ministre de l’Emploi,
D. CLARINVAL D. CLARINVAL
De Minister van Sociale Zaken, Le Ministre des Affaires sociales,
F. VANDENBROUCKE F. VANDENBROUCKE
De Minister van Sociale Fraudebestrijding, Le Ministre de la Lutte contre la Fraude sociale,
R. BEENDERS R. BEENDERS
*
FEDERALE OVERHEIDSDIENST ECONOMIE, SERVICE PUBLIC FEDERAL ECONOMIE,
K.M.O., MIDDENSTAND EN ENERGIE P.M.E., CLASSES MOYENNES ET ENERGIE
[C − 2026/006891] [C − 2026/006891]
7 SEPTEMBER 2026. — Koninklijk besluit tot wijziging van het 7 SEPTEMBRE 2026. — Arrêté royal modifiant l’arrêté royal du
koninklijk besluit van 12 maart 2002 betreffende de nadere regels 12 mars 2002 relatif aux modalités de pose de câbles qui pénètrent
voor het leggen van kabels die in de territoriale zee of het nationaal dans la mer territoriale ou dans le territoire national ou qui sont
```

### programme-act-2026 p-25f371e1113041ed758bc460 (context by lk-c864e5b5-b6e1-4b94-b5b6-7f4b280d29ad)

```text
Art. 122. In het koninklijk besluit van 1 juli 2011 tot uitvoering van de artikelen 16, 13°, 17, 20, 63, 70 en 88 van het Sociaal Strafwetboek en tot bepaling van de datum van inwerkingtreding van de wet van 2 juni 2010 houdende bepalingen van het sociaal strafrecht, wordt het artikel 6/5, ingevoegd bij het koninklijk besluit van 12 mei 2019, opgeheven.
```

### programme-act-2026 p-641cebde95f9dd3aa4ddd8f1 (context by lk-c864e5b5-b6e1-4b94-b5b6-7f4b280d29ad)

```text
Art. 126. In artikel 31quinquies, van dezelfde wet, ingevoegd bij de wet van 8 december 2013, worden de volgende wijzigingen aangebracht:
1° in het eerste lid worden de woorden "onmiddellijk worden" ingevoegd tussen de woorden "geregistreerd en" en de woorden "doorgestuurd naar";
2° het derde lid wordt vervangen als volgt:
"Elke aannemer en elke onderaannemer neemt de nodige maatregelen opdat elke persoon die in zijn opdracht de tijdelijke of mobiele bouwplaats betreedt, zich kan registreren, vooraleer deze bouwplaats te betreden of te verlaten.".
```

### programme-act-2026 p-28c919c227d4b4a905e3c395 (cited by lk-c864e5b5-b6e1-4b94-b5b6-7f4b280d29ad)

```text
Art. 127. In artikel 31sexies van dezelfde wet, ingevoegd bij de wet van 8 december 2013, en gewijzigd bij de wet van 26 december 2022, worden de volgende wijzigingen aangebracht:
1° in paragraaf 1, worden de woorden "en dagelijks" opgeheven;
2° paragraaf 1 wordt aangevuld met de woorden "bij elke aankomst en vertrek";
3° paragraaf 2 wordt aangevuld met een lid, luidende als volgt:
"Wanneer het registratiemiddel dat op de bouwplaats wordt gebruikt de onlineapplicatie van de sociale zekerheid is, moet, in afwijking van de voorgaande leden, elke persoon die zich op een tijdelijke of mobiele bouwplaats aanbiedt, zelf over een registratiemiddel beschikken.";
4° paragraaf 3 wordt opgeheven.
```

### programme-act-2022-12-26 p-63bfc0831ceebbe3c3c790cf (context by lk-c864e5b5-b6e1-4b94-b5b6-7f4b280d29ad, lk-e31ab330-eea3-48e1-ab4d-8fdac69a6a87)

```text
Art. 46. Artikel 169 � 1, van dezelfde wet, laatstelijk gewijzigd bij de wet van 5 maart 2017, wordt vervangen als volgt:
" � 1. De documenten, controlemiddelen, systemen van tijdsopvolging, registers, bedoeld bij de artikelen 162 tot 165, en de gegevensbank bedoeld in artikel 24, � 2, van de programmawet van 26 december 2022, worden voor de toepassing van deze afdeling, gelijkgesteld met het document, bedoeld in artikel 160.".
Afdeling 7. - Slotbepaling en inwerkingtreding
```

### programme-act-2022-12-26 p-ecb70b6f1b047791a186efbb (cited by lk-c864e5b5-b6e1-4b94-b5b6-7f4b280d29ad, lk-e31ab330-eea3-48e1-ab4d-8fdac69a6a87)

```text
Art. 47. Afdeling 4 van Hoofdstuk V van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk is niet van toepassing op de natuurlijke personen en activiteiten, bedoeld in artikel 23.
```

### programme-act-2022-12-26 p-9e2f13afb8ba9725839187ef (context by lk-c864e5b5-b6e1-4b94-b5b6-7f4b280d29ad, lk-e31ab330-eea3-48e1-ab4d-8fdac69a6a87)

```text
Art. 48. Dit hoofdstuk treedt in werking op de door de Koning bepaalde datum, en uiterlijk op 1 januari 2024.
HOOFDSTUK 2. - Wijzigingen van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders
Afdeling 1. - Aangifte van activiteiten in de Sector van onderhoud
```

### rsz-ciao-employer-page p-4d616d226fa12353566d1ab2 (context by lk-c864e5b5-b6e1-4b94-b5b6-7f4b280d29ad, lk-e31ab330-eea3-48e1-ab4d-8fdac69a6a87)

```text
Wettelijke basis
De wettelijke basis van de aanwezigheidsregistratie voor werken in onroerende staat, met uitzondering van schoonmaakactiviteiten, en de levering van stortklaar beton vindt u in afdeling 4 van hoofdstuk V van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van het werk.
```

### rsz-ciao-employer-page p-6022d6527defab1c947d7bf2 (cited by lk-c864e5b5-b6e1-4b94-b5b6-7f4b280d29ad, lk-e31ab330-eea3-48e1-ab4d-8fdac69a6a87)

```text
Aanwezigheidsregistratie voor schoonmaakactiviteiten
Sinds 1 september 2024 is de registratie van het begin en het einde van de activiteiten en rustpauzes verplicht voor elke persoon die bepaalde schoonmaakactiviteiten uitvoert.
Het gaat enkel om ‘activiteiten die als doel hebben een onroerend goed schoon te maken voor rekening van een derde partij’ en waarvan het totale bedrag, exclusief btw, gelijk is aan of hoger is dan een bepaald drempelbedrag, namelijk:
30.000 euro zonder onderaannemer,
5.000 euro met 1 onderaannemer,
geen drempelbedrag voor 2 of meer onderaannemers.
De aanwezigheidsregistratie is dus verplicht wanneer een ketenaangifte in Aangifte van werken vereist is.
De registratie ‘in’ moet worden gedaan wanneer de persoon die het werk uitvoert het werk begint. De registratie ‘out’ moet gebeuren aan het einde van de activiteit. Ook rustpauzes moeten geregistreerd worden.
```

### rsz-ciao-employer-page p-6dfa727febf574a53032dc63 (context by lk-c864e5b5-b6e1-4b94-b5b6-7f4b280d29ad, lk-e31ab330-eea3-48e1-ab4d-8fdac69a6a87)

```text
Informeer uw medewerkers
Breng uw medewerkers op de hoogte van de verplichting tot registratie en de manier waarop ze zich kunnen registreren:
Brochure voor schoonmakers .pdf - Nieuw venster
Poster 1 voor de werkplaats – schoonmaak .pdf - Nieuw venster
Poster 2 voor de werkplaats – schoonmaak .pdf - Nieuw venster
```

### rsz-royal-decree-1969 p-baae330effe622dcc1d59cd0 (context by lk-d3b40283-fe16-4362-945e-4a141fbf269f)

```text
5° de elektronische sport/cultuurcheques kunnen enkel ter beschikking gesteld worden door een erkende uitgever, zoals bepaald in bovenvermeld koninklijk besluit van 12 oktober 2010;
6° het gebruik van de elektronische sport/cultuurcheques mag geen kosten voor de werknemer teweegbrengen, behalve in geval van diefstal of verlies onder de voorwaarden vast te stellen bij collectieve arbeidsovereenkomst op sectoraal of ondernemingsvlak, of in het arbeidsreglement wanneer de toekenning van elektronische sport/cultuurcheques geregeld is door een individuele schriftelijke overeenkomst. In ieder geval kan de kost van de vervangende drager in geval van diefstal of verlies de nominale waarde van één maaltijdcheque niet overschrijden indien in de onderneming zowel elektronische maaltijdcheques als elektronische sport/cultuurcheques worden toegekend. Indien in de onderneming echter enkel elektronische sport/cultuurcheques worden toegekend, mag de kost van de vervangende drager niet meer bedragen dan 5 euro.
Alle elektronische sport/cultuurcheques die niet voldoen aan alle in deze paragraaf opgesomde voorwaarden, worden als loon beschouwd.
Elektronische sport/cultuurcheques, uitgegeven door een uitgever wiens erkenning werd ingetrokken of vervallen is overeenkomstig de bepalingen van bovenvermeld koninklijk besluit van 12 oktober 2010, blijven geldig tot de vervaldag van hun geldigheidsduur.]5
----------
(1)<KB 2013-12-11/02, art. 63, 164; Inwerkingtreding : 01-01-2014>
(2)<KB 2020-05-20/10, art. 3, 211; Inwerkingtreding : 01-03-2020>
(3)<KB 2020-12-22/17, art. 3, 216; Inwerkingtreding : 01-11-2020>
(4)<KB 2021-11-28/06, art. 1, 222; Inwerkingtreding : 30-09-2021>
(5)<KB 2024-06-02/05, art. 2, 252; Inwerkingtreding : 01-07-2024>
```

### rsz-royal-decree-1969 p-2a2eaf8e54e41145fe7ae473 (cited by lk-d3b40283-fe16-4362-945e-4a141fbf269f)

```text
Art. 19quater.[1 § 1. Het voordeel toegekend onder de vorm van een ecocheque wordt als loon beschouwd.
Indien een ecocheque werd of wordt verleend ter vervanging of ter omzetting van loon, premies, voordelen in natura of van enig ander voordeel of van een aanvulling bij het voorgaande, al dan niet bijdrageplichtig voor de sociale zekerheid, is § 2 niet van toepassing. [2 § 2 is echter wel toepasselijk op ecocheques die worden verleend ter vervanging of ter omzetting van maaltijdcheques die niet bijdrageplichtig voor de sociale zekerheid zijn.]2
§ 2. Opdat zij niet als loon worden beschouwd, moeten [8 elektronische ecocheques]8 terzelfder tijd aan alle volgende voorwaarden voldoen :
1° De toekenning van de ecocheque moet vervat zijn in een collectieve arbeidsovereenkomst op sectorieel vlak of op ondernemingsvlak. Kan dergelijke overeenkomst niet worden gesloten bij gebrek aan een syndicale delegatie of gaat het om een personeelscategorie waarvoor het niet de gewoonte is dat deze door zulke overeenkomst wordt beoogd, dan mag de toekenning geregeld worden door een individuele overeenkomst. Deze overeenkomst moet schriftelijk zijn en het bedrag van de ecocheque mag niet hoger zijn dan dat voorzien bij collectieve arbeidsovereenkomst in dezelfde onderneming;
Alle ecocheques toegekend zonder collectieve arbeidsovereenkomst of schriftelijke individuele overeenkomst, of ingevolge een collectieve arbeidsovereenkomst of schriftelijke individuele overeenkomst die niet conform is met de voorwaarden vastgesteld bij deze paragraaf, worden als loon beschouwd;
2° De collectieve arbeidsovereenkomst of individuele overeenkomst bepaalt de hoogste nominale waarde van de echocheque, met een maximum van 10 euro per ecocheque, evenals de frequentie van toekenning ervan gedurende een kalenderjaar;
[3 [8 De elektronische ecocheques]8 worden geacht te zijn toegekend aan de werknemer op het moment waarop diens ecochequerekening wordt gecrediteerd. De ecochequerekening is een databank waarop voor een werknemer een aantal elektronische ecocheques zullen worden opgeslagen en die beheerd wordt door een uitgever erkend volgens de modaliteiten voorzien in het koninklijk besluit van 12 oktober 2010 [10 tot vaststelling van de erkenningsvoorwaarden en erkenningsprocedure voor uitgevers van maaltijd-, sport/cultuur-, eco- en consumptiecheques in een elektronische vorm, tot uitvoering van artikelen 183 tot 185 van de wet van 30 december 2009 houdende diverse bepalingen]10.]3
3° De ecocheque wordt op naam van de werknemer afgeleverd; deze voorwaarde wordt geacht te zijn vervuld als de toekenning ervan en de daarop betrekking hebbende gegevens (aantal ecocheques, bedrag van de ecocheque) voorkomen op de individuele rekening van de werknemer, overeenkomstig de reglementering betreffende het bijhouden van de sociale documenten.
Alle ecocheques toegekend zonder dat deze voorwaarde vervuld is worden als loon beschouwd;
4° [8 ...]8
[8 ...]8
[3 [8 De elektronische ecocheque heeft een geldigheidsduur beperkt]8 tot 24 maanden te rekenen vanaf het ogenblik dat de elektronische ecocheque op de ecochequerekening wordt geplaatst en mag [8 ...]8 enkel worden gebruikt voor de aankoop van producten en diensten met een ecologisch karakter die zijn opgenomen in de lijst bij de collectieve arbeidsovereenkomst n° 98 gesloten in de Nationale Arbeidsraad.]3
[8 ...]8
[11 ...]11
[8 ...]8
[11 ...]11
[9 Binnen drie maanden na de vervaldatum van de ecocheques kan de werknemer de uitgever van de ecocheques een eenmalig aanvraag doen tot reactivering. De eerste reactiveringsaanvraag van de werknemer is gratis ongeacht het aantal ecocheques waarvoor de activering wordt gevraagd. Eventuele latere aanvragen om reactivering kunnen worden onderworpen, ongeacht het aantal ecocheques waarop de aanvraag betrekking heeft, aan de betaling van een maximumbedrag van 5 euro ten laste van de werknemer tenzij de werknemer overmacht kan aantonen. Gereactiveerde ecocheques hebben een geldigheidsduur van drie maanden. De uitgevers van de ecocheques moeten ervoor zorgen dat de reactiveringsprocedure wordt meegedeeld zoals bepaald in artikel 2, 15°, van het bovenvermeld koninklijk besluit van 12 oktober 2010. Bovendien moeten de betrokken werknemers, bij elke reactiveringsaanvraag, op de hoogte worden gebracht van de reactiveringsvoorwaarden zoals bepaald in artikel 2, 15°, van het bovenvermeld koninklijk besluit van 12 oktober 2010;]9
5° De ecocheques kunnen geheel noch gedeeltelijk voor geld omgeruild worden;
6° [8 Het totale bedrag van de door de werkgever toegekende ecocheques mag niet meer bedragen dan 250 euro per jaar en per werknemer. De Koning kan het bedrag van 250 euro aanpassen op basis van een unaniem advies van de Nationale Arbeidsraad;]8]1
[8 7° Het brutobedrag van de ecocheques in een elektronische vorm wordt vermeld op de afrekening, bedoeld in artikel 15, eerste lid, van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers;
```

### rsz-royal-decree-1969 p-07b3d2990cf0800dbe7b6f71 (cited by lk-d3b40283-fe16-4362-945e-4a141fbf269f)

```text
8° Vóór het gebruik van de ecocheques in een elektronische vorm kan de werknemer het saldo en de geldigheidsduur nagaan van de ecocheques die hem werden toegekend en die nog niet gebruikt werden;
9° De ecocheques in een elektronische vorm kunnen enkel ter beschikking gesteld worden door een uitgever gezamenlijk erkend door de minister bevoegd voor Sociale Zaken, de minister bevoegd voor Werk, de minister bevoegd voor Zelfstandigen en de minister bevoegd voor Economische Zaken, zoals bepaald in bovenvermeld koninklijk besluit van 12 oktober 2010;
10° Het gebruik van de ecocheques in een elektronische vorm mag geen kosten voor de werknemer teweegbrengen, behalve in geval van diefstal of verlies onder de voorwaarden vast te stellen bij collectieve arbeidsovereenkomst op sectoraal of ondernemingsvlak, of in het arbeidsreglement wanneer [10 de toekenning van elektronische ecocheques]10 geregeld is door een individuele schriftelijke overeenkomst. In ieder geval kan de kost van de vervangende drager in geval van diefstal of verlies de nominale waarde van één maaltijdcheque niet overschrijden indien in de onderneming zowel elektronische maaltijdcheques als elektronische ecocheques worden toegekend. Indien in de onderneming echter enkel elektronische ecocheques worden toegekend, mag de kost van de vervangende drager niet meer bedragen dan 5 euro.]8
[8 Alle ecocheques in een elektronische vorm die niet voldoen aan alle in deze paragraaf opgesomde voorwaarden worden als loon beschouwd.
Ecocheques in een elektronische vorm, uitgegeven door een uitgever wiens erkenning werd ingetrokken of vervallen is overeenkomstig de bepalingen van bovenvermeld koninklijk besluit van 12 oktober 2010, blijven geldig tot de vervaldag van hun geldigheidsduur.]8
[3 § 3. [8 ...]8]3
----------
(1)<Ingevoegd bij KB 2009-04-14/40, art. 1, 143; Inwerkingtreding : 01-03-2009>
(2)<KB 2012-01-20/06, art. 2, 154; Inwerkingtreding : 01-10-2011>
(3)<KB 2015-12-16/16, art. 1, 181; Inwerkingtreding : 01-01-2016>
(4)<KB 2020-05-20/10, art. 4, 211; Inwerkingtreding : 01-03-2020>
(5)<W 2020-12-20/09, art. 56, 215; Inwerkingtreding : 30-12-2020>
(6)<KB 2020-12-22/17, art. 4, 216; Inwerkingtreding : 01-11-2020>
(7)<W 2021-12-27/01, art. 152, 225; Inwerkingtreding : 31-12-2021>
(8)<KB 2022-03-31/11, art. 1, 230; Inwerkingtreding : 01-01-2022>
(9)<KB 2022-11-22/01, art. 2, 235; Inwerkingtreding : 01-12-2022>
(10)<KB 2024-06-02/05, art. 3, 252; Inwerkingtreding : 01-07-2024>
(11)<W 2024-03-29/20, art. 7, 253; Inwerkingtreding : 01-07-2024>
```

### rsz-royal-decree-1969 p-24bfc322aa12f17f5075c825 (context by lk-d3b40283-fe16-4362-945e-4a141fbf269f)

```text
Art. 19quinquies.[1 § 1. Het voordeel toegekend onder de vorm van een consumptiecheque wordt als loon beschouwd.
Indien een consumptiecheque werd of wordt verleend ter vervanging of ter omzetting van loon, premies, voordelen in natura of van enig ander voordeel of van een aanvulling bij het voorgaande, al dan niet bijdrageplichtig voor de sociale zekerheid, is § 2 niet van toepassing.
§ 2. Opdat zij niet als loon worden beschouwd, moeten consumptiecheques [2 afgeleverd op papieren drager of in een elektronische vorm]2 terzelfder tijd aan alle volgende voorwaarden voldoen :
1° De toekenning van de consumptiecheques moet vervat zijn in een collectieve arbeidsovereenkomst op sectorieel vlak of op ondernemingsvlak. Kan dergelijke overeenkomst niet worden gesloten bij gebrek aan een syndicale delegatie of gaat het om een personeelscategorie waarvoor het niet de gewoonte is dat deze door zulke overeenkomst wordt beoogd, dan mag de toekenning geregeld worden door een individuele overeenkomst. Deze overeenkomst moet schriftelijk zijn en het bedrag van de consumptiecheque mag niet hoger zijn dan dat voorzien bij collectieve arbeidsovereenkomst in dezelfde onderneming. Voor de openbare sector moet de toekenning van de consumptiecheque het voorwerp hebben uitgemaakt van een onderhandeling in het daarvoor bevoegde onderhandelingscomité.
Alle consumptiecheques toegekend zonder collectieve arbeidsovereenkomst of schriftelijke individuele overeenkomst, of ingevolge een collectieve arbeidsovereenkomst of schriftelijke individuele overeenkomst die niet conform is met de voorwaarden vastgesteld bij deze paragraaf, of die voor wat betreft de openbare sector niet werden onderhandeld in het onderhandelingscomité, worden als loon beschouwd;
2° De collectieve arbeidsovereenkomst of individuele overeenkomst of de reglementaire handeling die onderhandeld werd in het bevoegde onderhandelingscomité, bepaalt de hoogste nominale waarde van de consumptiecheque, met een maximum van 10 euro per consumptiecheque;
[2 2°/1 De consumptiecheques in elektronische vorm worden geacht te zijn toegekend aan de werknemer op het moment waarop diens consumptiechequerekening wordt gecrediteerd. De consumptiechequerekening is een databank waarop voor een werknemer een aantal elektronische consumptiecheques zullen worden opgeslagen en die beheerd wordt door een uitgever erkend volgens de modaliteiten voorzien in het koninklijk besluit van 12 oktober 2010 [10 tot vaststelling van de erkenningsvoorwaarden en erkenningsprocedure voor uitgevers van maaltijd-, sport/cultuur-, eco- en consumptiecheques in een elektronische vorm, tot uitvoering van artikelen 183 tot 185 van de wet van 30 december 2009 houdende diverse bepalingen]10;]2
3° De consumptiecheque wordt op naam van de werknemer afgeleverd; deze voorwaarde wordt geacht te zijn vervuld als de toekenning ervan en [2 het totale bedrag aan consumptiecheques]2 voorkomen op de individuele rekening van de werknemer, overeenkomstig de reglementering betreffende het bijhouden van de sociale documenten.
Alle consumptiecheques toegekend zonder dat deze voorwaarde vervuld is worden als loon beschouwd;
4° [2 Op de consumptiecheque op papieren drager staat duidelijk vermeld dat hij geldig is tot [3 31 december 2021]3. De consumptiecheque op papieren drager vermeld ook de datum waarop hij werd uitgereikt. Hij mag uitgereikt worden tot en met 31 december 2020. De consumptiecheque op papieren drager vermeld tevens dat hij slechts mag besteed worden :
a) [8 ter betaling van een eetmaal of voor de aankoop van verbruiksklare voeding, of;]8
b) [8 voor de aankoop van producten en diensten met een ecologisch karakter die zijn opgenomen in de lijst bij de collectieve arbeidsovereenkomst n° 98 gesloten in de Nationale Arbeidsraad.]8
c) [8 ...]8
[4 d) [8 ...]8]4
Alle consumptiecheques op papieren drager waar deze informatie niet op voorkomt, worden als loon beschouwd.
Indien de consumptiecheque een elektronische vorm heeft, is hij geldig tot [3 [4 31 december 2022]4]3. Hij mag uitgereikt worden tot en met 31 december 2020. De consumptiecheque in elektronische vorm mag enkel worden besteed in de inrichtingen of verenigingen vermeld in het eerste lid;]2
[3 De geldigheidsduur van de consumptiecheque op papieren drager waarop vermeld staat dat hij geldig is tot 7 juni 2021, wordt verlengd tot en met [4 31 december 2022]4.
In afwijking van het eerste en derde lid, mag de consumptiecheque, op papieren drager of in elektronische vorm, uitgereikt worden tot en met 30 juni 2021 in de sectoren die beslist hebben over de toekenning van een consumptiecheque na een financieringsbeslissing van de subsidiërende federale overheid of gefedereerde entiteit in de periode van 1 november 2020 tot en met 31 december 2020.]3
[4 De consumptiecheques op papieren drager, die geldig zijn tot en met 31 december 2021, worden verlengd tot en met 31 december 2022.]4
[7 Binnen drie maanden na de vervaldatum van de comsumptiecheques kan de werknemer de uitgever van de comsumptiecheques een eenmalig aanvraag doen tot reactivering. De eerste reactiveringsaanvraag van de werknemer is gratis ongeacht het aantal comsumptiecheques waarvoor de activering wordt gevraagd. Eventuele latere aanvragen om reactivering kunnen worden onderworpen, ongeacht het aantal comsumptiecheques waarop de aanvraag betrekking heeft, aan de betaling van een maximumbedrag van 5 euro ten laste van de werknemer tenzij de werknemer overmacht kan aantonen. Gereactiveerde comsumptiecheques hebben een geldigheidsduur van drie maanden. De uitgevers van de consumptiecheques moeten ervoor zorgen dat de reactiveringsprocedure wordt meegedeeld zoals bepaald in artikel 2, 15°, van het bovenvermeld koninklijk besluit van 12 oktober 2010. Bovendien moeten de betrokken werknemers, bij elke reactiveringsaanvraag, op de hoogte worden gebracht van reactiveringsvoorwaarden zoals bepaald in artikel 2, 15°, van bovenvermeld koninklijk besluit van 12 oktober 2010;]7
```

### nar-cao-98-binding-royal-decree-2009-06-28 p-fa0dc80aa82c0bd75bc3888c (cited by lk-d3b40283-fe16-4362-945e-4a141fbf269f)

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
Inhoudstafel van 13 juli 2009
Numac : 2009202707
2009202707
```

### nar-cao-98-binding-royal-decree-2009-06-28 p-390c85ab44cfae2b887dd1b0 (context by lk-d3b40283-fe16-4362-945e-4a141fbf269f)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
28 JUNI 2009. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009, gesloten in de Nationale Arbeidsraad, betreffende de eco-cheques (1)
ALBERT II, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van de Nationale Arbeidsraad;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### nar-cao-98-binding-royal-decree-2009-06-28 p-9967b8fb2f8602d2ba767ce0 (cited by lk-d3b40283-fe16-4362-945e-4a141fbf269f)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009, gesloten in de Nationale Arbeidsraad, betreffende de eco-cheques.
```

### nar-cao-98-binding-royal-decree-2009-06-28 p-0ba72f00b8fe57a147ab554b (cited by lk-d3b40283-fe16-4362-945e-4a141fbf269f)

```text
Art. 2. De Minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 28 juni 2009.
Van Koningswege :
De Vice-Eerste Minister en Minister van Werk en Gelijke Kansen,
Mevr. J. MILQUET
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Nationale Arbeidsraad
Collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009
Eco-cheques (Overeenkomst geregistreerd op 28 mei 2009 onder het nummer 92235/CO/300)
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
Gelet op het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
Gelet op het interprofessioneel akkoord van 22 december 2008 voor de onderhandelingen op sector- en ondernemingsvlak in de periode 2009-2010 - Bijdrage tot het herstel van het vertrouwen, meer bepaald de akkoorden van de sociale partners met betrekking tot de koopkracht van de werknemers;
Overwegende dat het interprofessioneel akkoord voorziet in de uitwerking van een regeling van vrijstelling, voor werkgever en werknemer, van belastingen en sociale bijdragen bij de toekenning van "groene cheques" (de zogenaamde eco-cheques) bestemd voor de aankoop van ecologische producten en diensten;
Overwegende dat de ecologische producten en diensten die met eco-cheques kunnen worden aangekocht, de informatieverstrekking aan de werknemers en de wijze van berekening van het aantal aan de werknemers toe te kennen ecocheques precies moeten worden vastgesteld;
Hebben de navolgende interprofessionele organisaties van werkgevers en van werknemers :
- het Verbond van Belgische Ondernemingen;
```

### nar-cao-98-binding-royal-decree-2009-06-28 p-6ba1728f2a5eda621a63fb89 (context by lk-d3b40283-fe16-4362-945e-4a141fbf269f)

```text
- de nationale middenstandsorganisaties erkend overeenkomstig de wetten betreffende de organisatie van de Middenstand, gecoördineerd op 28 mei 1979;
- de Boerenbond;
- "la Fédération wallonne de l'Agriculture";
- het Algemeen Christelijk Vakverbond van België;
- het Algemeen Belgisch Vakverbond;
- de Algemene Centrale der Liberale Vakbonden van België,
op 20 februari 2009 in de Nationale Arbeidsraad de volgende collectieve arbeidsovereenkomst gesloten.
HOOFDSTUK I. - Onderwerp en toepassingsgebied
```

### nar-cao-98-12-binding-royal-decree-2026-03-22 p-cdd8aad6fcd5f27157c0497b (context by lk-d3b40283-fe16-4362-945e-4a141fbf269f)

```text
Tekst
```

### nar-cao-98-12-binding-royal-decree-2026-03-22 p-1fa3e03fc7828621cdb9f92b (cited by lk-d3b40283-fe16-4362-945e-4a141fbf269f)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst nr. 98/12 van 24 februari 2026, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques.
```

### nar-cao-98-12-binding-royal-decree-2026-03-22 p-72626e88560c1320dd710dba (context by lk-d3b40283-fe16-4362-945e-4a141fbf269f)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
BIJLAGE.
Art. N. Bijlage.
Nationale Arbeidsraad
Collectieve arbeidsovereenkomst nr. 98/12 van 24 februari 2026
Wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques (Overeenkomst geregistreerd op 12 maart 2026 onder het nummer 198462/CO/300)
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
Gelet op het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
Gelet op artikel 38, § 1, eerste lid, 25° van het WIB 92;
Gelet op de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques, geregistreerd op 28 mei 2009 onder het nummer 92235/CO/300, zoals gewijzigd door de collectieve arbeidsovereenkomst nr. 98bis van 21 december 2010, geregistreerd op 18 januari 2011 onder het nummer 102839/CO/300, de collectieve arbeidsovereenkomst nr. 98ter van 24 maart 2015, geregistreerd op 2 april 2015 onder het nummer 126264/CO/300, de collectieve arbeidsovereenkomst nr. 98quater van 26 januari 2016, geregistreerd op 10 februari 2016 onder het nummer 131252/CO/300, de collectieve arbeidsovereenkomst nr. 98quinquies van 23 mei 2017, geregistreerd op 15 juni 2017 onder het nummer 139889/CO/300, de collectieve arbeidsovereenkomst nr. 98/6 van 16 juli 2019, geregistreerd op 24 juli 2019 onder het nummer 152788/CO/300, de collectieve arbeidsovereenkomst nr. 98/7 van 3 maart 2021, geregistreerd op 11 maart 2021 onder het nummer 163667/CO/300, de collectieve arbeidsovereenkomst nr. 98/8 van 13 juli 2021, geregistreerd op 30 augustus 2021 onder het nummer 166860/CO/300, de collectieve arbeidsovereenkomst arbeidsovereenkomst nr. 98/9 van 21 december 2021, geregistreerd op 1 februari 2022 onder het nummer 169873/CO/300, de collectieve arbeidsovereenkomst nr. 98/10 van 24 januari 2023, geregistreerd op 9 februari 2023 onder het nummer 178037/CO/300 en de collectieve arbeidsovereenkomst nr. 98/11 van 15 juli 2025, geregistreerd op 28 juli 2025 onder het nummer 194641/CO/300;
Overwegende de adviezen nr. 2.029 van 24 maart 2017, nr. 2.033 van 23 mei 2017, nr. 2.136 van 16 juli 2019, nr. 2.200 van 3 maart 2021, nr. 2.232 van 13 juli 2021, nr. 2.260 van 21 december 2021, nr. 2.302 van 28 juni 2022, nr. 2.344 van 24 januari 2023, nr. 2.436 van 17 december 2024, nr. 2.452 van 15 juli 2025 en nr. 2.479 van 24 februari 2026;
Overwegende dat de sociale gesprekspartners de doelstelling willen bevestigen die ze hebben vastgesteld bij de uitwerking van de ecocheques, namelijk een verhoging van de koopkracht van de werknemers door de toekenning van een voordeel dat specifiek bestemd is voor de aankoop van producten of diensten met een ecologische toegevoegde waarde;
Overwegende dat de lijst van de producten en diensten die met ecocheques aangekocht kunnen worden, exhaustief en limitatief is en transparant, duidelijk en makkelijk toepasbaar moet zijn;
Overwegende dat de stabiliteit van de lijst, die voortaan in principe om de twee jaar in de even jaren wordt geëvalueerd, moet worden gewaarborgd;
Overwegende dat de sociale gesprekspartners evenwel zijn overeengekomen dat toekomstige evaluaties van de lijst, als daar reden toe is, op kortere termijn kunnen worden opgestart;
Overwegende dat de sociale gesprekspartners zich er in het advies nr. 2.452 van 15 juli 2025 toe hebben verbonden de rubriek "Energievriendelijke elektro" van de lijst te herzien, op basis van de resultaten van een grondige analyse van de gegevens over de beschikbaarheid op de Belgische markt, per energieklasse, van elektrische apparaten met het Europese energielabel;
Overwegende dat bij die analyse rekening werd gehouden met zowel de EPREL-gegevens van de FOD Economie als met de resultaten van een grondig onderzoek door de Nationale Arbeidsraad naar zowel de beschikbaarheid in een aantal winkels (aantal modellen) als de prijzen van bepaalde elektrische apparaten, uitgesplitst per energieklasse;
Overwegende dat de sociale gesprekspartners de lijst bovendien evalueren rekening houdend met opvallende evoluties van bepaalde ecologische opvattingen, met name op het gebied van duurzame consumptie en productie;
Overwegende de evaluatiecriteria die door de sociale gesprekspartners zijn ontwikkeld in het advies nr. 1.928 van 24 maart 2015 en in hun daaropvolgende adviezen, waaronder het advies nr. 2.479 van 24 februari 2026, voor het al dan niet opnemen van labels in de lijst;
Hebben de navolgende interprofessionele organisaties van werkgevers en werknemers :
```

### nar-cao-98-12-binding-royal-decree-2026-03-22 p-078bc36012699945ab3a048e (context by lk-d3b40283-fe16-4362-945e-4a141fbf269f)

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
Dossiernummer : 2026032203
Naar boven
Naar boven
```

### nar-cao-98-12-binding-royal-decree-2026-03-22 p-c8c41ec594c56cff3fc5e8f4 (cited by lk-d3b40283-fe16-4362-945e-4a141fbf269f)

```text
Titel
2026002149
22 MAART 2026. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst nr. 98/12 van 24 februari 2026, gesloten in de Nationale Arbeidsraad, tot wijziging van de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 1 april 2026
Nummer: 2026002149
bladzijde: 19635
Dossiernummer: 2026-03-22/03
Inwerkingtreding : 1 juni 2026
```

### nar-cao-98-12-binding-royal-decree-2026-03-22 p-f1edbaaf037d1fddbc033c6c (context by lk-d3b40283-fe16-4362-945e-4a141fbf269f)

```text
Inhoudstafel
```

### nar-cao-98-12-binding-royal-decree-2026-03-22 p-784379ba8348ceafc2de85bc (context by lk-d3b40283-fe16-4362-945e-4a141fbf269f)

```text
- het Verbond van Belgische Ondernemingen;
- de organisaties voorgedragen door de Hoge Raad voor de Zelfstandigen en de Kleine en Middelgrote Ondernemingen;
- De Boerenbond;
- "la Fédération wallonne de l'Agriculture";
- de Unie van socialprofitondernemingen;
- het Algemeen Christelijk Vakverbond van België;
- het Algemeen Belgisch Vakverbond;
- de Algemene Centrale der Liberale Vakbonden van België,
op 24 februari 2026 in de Nationale Arbeidsraad de volgende collectieve arbeidsovereenkomst gesloten.
```

### nar-cao-98-12-binding-royal-decree-2026-03-22 p-15d3e96dc609065281927e5f (cited by lk-d3b40283-fe16-4362-945e-4a141fbf269f)

```text
Artikel 1. De bij de collectieve arbeidsovereenkomst nr. 98 van 20 februari 2009 betreffende de ecocheques gevoegde lijst van de ecologische producten en diensten die met ecocheques kunnen worden aangekocht, wordt vervangen door de bij deze collectieve arbeidsovereenkomst gevoegde lijst.
```

### nar-cao-98-12-binding-royal-decree-2026-03-22 p-ba66c865b45a030a31288ab4 (cited by lk-d3b40283-fe16-4362-945e-4a141fbf269f)

```text
Art. 2. Deze collectieve arbeidsovereenkomst treedt in werking op 1 juni 2026.
Ze is gesloten voor onbepaalde tijd. Ze kan op verzoek van de meest gerede ondertekenende partij worden herzien of opgezegd, met inachtneming van een opzeggingstermijn van zes maanden. De organisatie die het initiatief tot herziening of opzegging neemt, moet in een gewone brief aan de voorzitter van de Nationale Arbeidsraad de redenen ervan aangeven en amendementsvoorstellen indienen; de andere organisaties verbinden zich ertoe die binnen een maand na ontvangst ervan, in de Nationale Arbeidsraad te bespreken.
(Beeld niet opgenomen om technische redenen, zie B.St. van 01-04-2026, p. 19638)(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
```

### nar-cao-98-12-binding-royal-decree-2026-03-22 p-3eb9b22483b791b64c14a430 (context by lk-d3b40283-fe16-4362-945e-4a141fbf269f)

```text
Handtekening
Gegeven te Brussel, 22 maart 2026.
FILIP
Van Koningswege :
De Minister van Werk,
D. CLARINVAL
```

### programme-act-2026 p-1dcaaffc59b1487d2d673a1d (context by lk-d7a38811-f2d3-4fae-a257-7ef92f4dc959)

```text
Art. 110. Dit hoofdstuk treedt in werking op 1 juli 2026.
HOOFDSTUK 4. - Stopzetting collectieve arbeidsduurvermindering en vierdagenweek
```

### programme-act-2026 p-b4c9390335fe96c8c31e82a7 (cited by lk-d7a38811-f2d3-4fae-a257-7ef92f4dc959)

```text
Art. 111. In titel IV, hoofdstuk 7, afdeling 3, van de programmawet (I) van 24 december 2002 wordt onderafdeling 6, die de artikelen 348 tot 353 bevat, gewijzigd bij de wet van 22 december 2023, opgeheven.
```

### programme-act-2026 p-0c0236ca621fba1a471d84b1 (context by lk-d7a38811-f2d3-4fae-a257-7ef92f4dc959)

```text
Art. 112. In titel III van het koninklijk besluit van 16 mei 2003 tot uitvoering van het Hoofdstuk 7 van Titel IV van de programmawet van 24 december 2002 (I), betreffende de harmonisering en vereenvoudiging van de regelingen inzake verminderingen van de sociale zekerheidsbijdragen wordt hoofdstuk VI, dat de artikelen 21 tot 28 bevat, gewijzigd bij het koninklijk besluit van 21 januari 2004, opgeheven.
```

### programme-act-2026 p-5d557811a17c9fe49501c949 (cited by lk-d7a38811-f2d3-4fae-a257-7ef92f4dc959)

```text
Art. 113. Voor stelsels van arbeidsduurvermindering en/of vierdagenweek die ingevoerd worden voorafgaand aan 1 juli 2026, behouden werkgevers de mogelijkheid de doelgroepvermindering collectieve arbeidsduurvermindering en vierdagenweek, bedoeld in onderafdeling 6 van afdeling 3 van hoofdstuk 7 van titel IV van de programmawet (I) van 24 december 2002 en in titel III, hoofdstuk VI, van het koninklijk besluit van 16 mei 2003 tot uitvoering van het Hoofdstuk 7 van Titel IV van de programmawet van 24 december 2002 (I), betreffende de harmonisering en vereenvoudiging van de regelingen inzake verminderingen van de sociale zekerheidsbijdragen, zoals deze golden op 30 juni 2026, voor de resterende looptijd toe te passen.
In de in het voorgaande lid bedoelde overgangsperiode kan geen toepassing worden gemaakt van artikel 353ter van voornoemde programmawet.
```

### programme-act-2026 p-b485fbe809305ad90009620b (cited by lk-d7a38811-f2d3-4fae-a257-7ef92f4dc959)

```text
Art. 114. Dit hoofdstuk treedt in werking op 1 juli 2026.
HOOFDSTUK 5. - Wijzigingen betreffende een toekomstigbestendige digitalisering van de sociale zekerheid
```

### programme-act-2026 p-cee52ea1793b1cc34be5cfd7 (context by lk-d7a38811-f2d3-4fae-a257-7ef92f4dc959)

```text
Art. 115. In de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, wordt een artikel 21/2 ingevoegd, luidende:
"Art. 21/2. Met ingang van 1 januari 2027 kan iedere werkgever, onverminderd de kwartaalaangifte in uitvoering van artikel 21, in ieder geval minstens maandelijks en uiterlijk de veertiende kalenderdag die volgt op de maand waarop de gegevensoverdracht betrekking heeft, de door de wet voorgeschreven loon- en prestatiegegevens die nodig zijn voor de toepassing van de sociale zekerheid overmaken aan de Rijksdienst voor Sociale Zekerheid door middel van een door deze Rijksdienst goedgekeurde elektronische techniek.
Met ingang van 1 januari 2028 wordt de in het eerste lid bedoelde gegevensoverdracht voor alle werkgevers verplicht.
De Koning kan de voorwaarden en nadere regels voor de in het eerste lid bedoelde gegevensoverdracht nader bepalen.".
```

### programme-act-i-2002-12-24 p-878601fb1cddad1196ffaebf (context by lk-d7a38811-f2d3-4fae-a257-7ef92f4dc959)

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
Dossiernummer : 2002122431
Naar boven
Naar boven
```

### programme-act-i-2002-12-24 p-bb9bc1137f65adfc612aeee3 (cited by lk-d7a38811-f2d3-4fae-a257-7ef92f4dc959)

```text
Titel
2002021488
24 DECEMBER 2002. - Programmawet (I). (NOTA : Raadpleging van vroegere versies vanaf 31-12-2002 en tekstbijwerking tot 12-10-2026)
Bron: Kanselarij van de Eerste Minister
Publicatie: 31 december 2002
Nummer: 2002021488
bladzijde: 58686
Dossiernummer: 2002-12-24/31
Inwerkingtreding :
31 december 1983 (Art.413(426))
6 oktober 1996 (Art.92(108))
1 juli 1998 (Art.100,1°)
1 oktober 1998 (Art.104(108))
2 oktober 1998 (Art.104(108))
25 november 1998 (Art.438(450))
16 februari 1999 (Art.111(114))
1 oktober 2000 (Art.98(108))
1 januari 2001 (Art.109(114))
1 april 2001 (Art.110(114))
1 juli 2001 (Art.90(108))
```

### programme-act-i-2002-12-24 p-e85f177c39b083f283a24b1d (context by lk-d7a38811-f2d3-4fae-a257-7ef92f4dc959)

```text
15 september 2001 (Art.318-Art.319(322)) A318 319
1 juli 2002 (Art.254(257)) (Art.309(310)) A254
1 augustus 2002 (Art.460-Art.461(462)) A461
1 oktober 2002 (Art.252(257)) A252
31 december 2002 (ART. 60 - ART. 61(82)) (Art.112-Art.114(114)) (Art.135-Art.136(148)) (Art.141-Art.147(148)) (Art.190-Art.194(194)) (Art.259-Art.299(300)) (Art.401(402)) (Art.414-Art.418(426)) (Art.420-Art.424(426)) (Art.485(487)) (Art.509(511)) A112 A113 A282 A283 A287 A288 A290 A291 A294 A295
1 januari 2003 (ART. 89(108)) (ART. 9 - ART. 14(36)) (ART. 91(108)) (Art.105-Art.107(108)) (Art.128(134)) (Art.149-Art.167(167)) (Art.204-Art.208(208)) (Art.213-Art.214(215)) (Art.221(222)) (Art.243-Art.244(245)) (Art.247-Art.248(249)) (Art.250-Art.251(257)) (Art.253(257)) (Art.255-Art.256(257)) (Art.312-Art.316(317)) (Art.320-Art.321(322)) (Art.355) (Art.360-Art.361) (Art.373(374)) (Art.376-Art.377(378)) (Art.396(397)) (Art.419(426)) (Art.425(426)) (Art.449(450)) (Art.472-Art.477(478)) (Art.479) (Art.93-Art.95(108)) (Art.99-Art.103(108)) A156 A157 A158 A159 A160 A161 A243 A244 A248 A250 A251 A253 A255 A256 A313 A355 A361 A449 A9
10 januari 2003 (ART. 1 - ART. 8) (ART. 36 - ART. 40) (Art.168-Art.169) (Art.185-Art.186) (Art.195-Art.203) (Art.211-Art.212) (Art.223-Art.232) (Art.239-Art.242) (Art.276-Art.277) (Art.301) (Art.302-Art.308) (Art.311) (Art.323) (Art.375-Art.376) (Art.379-Art.384) (Art.387-Art.393) (Art.403-Art.412) (Art.427-Art.437) (Art.439-Art.442) (Art.444) (Art.445-Art.446) (Art.448-Art.449) (Art.451-Art.452) (Art.457-Art.459) (Art.463-Art.471) (Art.480-Art.483) (Art.486) (Art.488-Art.508) (Art.83-Art.88) A212 A223 A224 A226 227 A228 A230 A231 A240 A302 A305 A306 A307 A323 A38 A39 A403 A404 A405 406 A407 A412 A432 A433 A440 A441 A442 A444 A446 A448 A457 A463 A464 A465 A466 A482 A488 A489 A490 A491 A506 A508 A6 A7
1 april 2003 (Art.209(210)) (Art.510(5811)) (Art.96-Art.97(108))
27 april 2003 A362
1 mei 2003 (Art.233-Art.235(236)) A233 A234 A235
1 juli 2003 (Art.115-Art.127(134)) (Art.123BIS) (Art.129-Art.133(134)) (Art.170-Art.184(184))
1 oktober 2003 (Art.187-Art.188(189)) (Art.385(386))
10 oktober 2003 A229
1 januari 2004 (ART. 15 - ART. 33(37)) (ART. 35(37)) (ART. 41 - ART. 59(82)) (ART. 62 - ART. 71(82)) (ART. 80 - ART. 81(82)) (Art.324-Art.353) (Art.354) (Art.356-Art.359) (Art.399(402)) A35 A356 A358 A359 A362 A71
1 februari 2004 (Art.292) A292
30 juni 2004 (Art.273)
1 juli 2004 (Art.133BIS) (Art.353BIS)
1 januari 2005 (ART. 34(37)) (ART. 72 - ART. 79(82)) (Art.216-Art.219(220)) (Art.398(402)) (Art.484) A34
22 juli 2006 (Art.137-Art.140(148))
2 juli 2007 (Art.447)
```

### programme-act-i-2002-12-24 p-3912296f0d70959c8919a6ba (context by lk-d7a38811-f2d3-4fae-a257-7ef92f4dc959)

```text
Onderafdeling 6.
<Opgeheven bij W 2026-05-30/01, art. 111, 123; Inwerkingtreding : 01-07-2026>
```

### programme-act-i-2002-12-24 p-5c67387459059d7bfe026397 (cited by lk-d7a38811-f2d3-4fae-a257-7ef92f4dc959)

```text
Art. 348.
<Opgeheven bij W 2026-05-30/01, art. 111, 123; Inwerkingtreding : 01-07-2026>
```

### programme-act-i-2002-12-24 p-08d784f3feb55efc945e55ca (cited by lk-d7a38811-f2d3-4fae-a257-7ef92f4dc959)

```text
Art. 349.
<Opgeheven bij W 2026-05-30/01, art. 111, 123; Inwerkingtreding : 01-07-2026>
```

### programme-act-i-2002-12-24 p-0e5a830710ee6fc49cf4f786 (cited by lk-d7a38811-f2d3-4fae-a257-7ef92f4dc959)

```text
Art. 350.
<Opgeheven bij W 2026-05-30/01, art. 111, 123; Inwerkingtreding : 01-07-2026>
```

### programme-act-i-2002-12-24 p-0c68291aed9e517ba6d5d3b2 (cited by lk-d7a38811-f2d3-4fae-a257-7ef92f4dc959)

```text
Art. 351.
<Opgeheven bij W 2026-05-30/01, art. 111, 123; Inwerkingtreding : 01-07-2026>
```

### programme-act-i-2002-12-24 p-ed8a947b86c4c6918147bc3c (cited by lk-d7a38811-f2d3-4fae-a257-7ef92f4dc959)

```text
Art. 352.
<Opgeheven bij W 2026-05-30/01, art. 111, 123; Inwerkingtreding : 01-07-2026>
```

### programme-act-i-2002-12-24 p-aa8d05d96894d844cad3c912 (cited by lk-d7a38811-f2d3-4fae-a257-7ef92f4dc959)

```text
Art. 353.
<Opgeheven bij W 2026-05-30/01, art. 111, 123; Inwerkingtreding : 01-07-2026>
Onderafdeling 7. - Herstructureringen. <ingevoegd bij W 2003-12-22/42, art. 25 ; Inwerkingtreding : 04-07-2004>
Onderafdeling 7. WAALS_GEWEST.
<Opgeheven bij DWG 2017-02-02/24, art. 26, 078; Inwerkingtreding : 01-07-2017>
```

### programme-act-i-2002-12-24 p-51312df35b76663f5041ff3c (context by lk-d7a38811-f2d3-4fae-a257-7ef92f4dc959)

```text
Art. 353bis.<ingevoegd bij W 2003-12-22/42, art. 25 ; Inwerkingtreding : 01-07-2004> De werkgevers bedoeld in artikel 335 kunnen genieten van een doelgroepvermindering voor werknemers ontslagen in het kader van een herstructurering tijdens het kwartaal van indienstneming en tijdens een aantal kwartalen die er op volgen, wanneer zij dergelijke werknemers, slachtoffer van een herstructurering, in dienst nemen door toedoen van een tewerkstellingscel.
[1 De bepalingen van het eerste lid zijn eveneens van toepassing op de werkgevers bedoeld in artikel 335 wanneer zij werknemers in dienst nemen die als gevolg van het faillissement, de sluiting of de vereffening van de onderneming ontslagen worden.]1
De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, wat wordt verstaan onder werknemers ontslagen in het kader van een herstructurering, evenals wat dient te worden verstaan onder tewerkstellingscel.
[2 Onverminderd artikel 31 van de wet van 19 juni 2009 houdende diverse bepalingen over tewerkstelling in crisis, is dit artikel van toepassing voor de werknemers die als gevolg van faillissement, sluiting of vereffening van de onderneming ontslagen worden vanaf 1 juli 2011.]2
----------
(1)<W 2009-06-19/04, art. 30, 033; Inwerkingtreding : 25-06-2009; is van toepassing voor de werknemers die als gevolg van faillissement, sluiting of vereffening van de onderneming ontslagen worden uiterlijk op 30 september 2010, zie W 2009-06-19/04, art. 31, zoals gewijzigd>
(2)<W 2011-07-04/03, art. 3, 043; Inwerkingtreding : 01-07-2011>
Art. 353bis_DUITSTALIGE_GEMEENSCHAP.
<Opgeheven bij DDG 2018-05-28/07, art. 49, 090; Inwerkingtreding : 01-01-2019>
Art. 353bis_WAALS_GEWEST.
<Opgeheven bij DWG 2017-02-02/24, art. 26, 078; Inwerkingtreding : 01-07-2017>
Art. 353bis_VLAAMS_GEWEST_(TOEKOMSTIG_RECHT).
<Opgeheven door DVR 2016-03-04/12, art. 9, 072; Inwerkingtreding : 01-01-2019 (BVR 2016-06-10/03, art. 35)>
Onderafdeling 8. (NOTA : De toepassing van de bepalingen van titel IV, hoofdstuk 7, afdeling 3, onderafdeling 8, wordt verlengd tot 31 december 2010; zie <KB 2010-09-28/08, art. 1, 040; Inwerkingtreding : 30-09-2010>)
[1 - Tijdelijke crisisaanpassing van de arbeidsduur]1
----------
(1)<Ingevoegd bij W 2009-06-19/04, art. 5, 033; Inwerkingtreding : 25-06-2009; Opheffing : 01-10-2010, zie W 2009-06-19/04, art. 13, zoals gewijzigd>
Art. 353bis/1.(NOTA : De toepassing van de bepalingen van titel IV, hoofdstuk 7, afdeling 3, onderafdeling 8, wordt verlengd tot 31 december 2010; zie <KB 2010-09-28/08, art. 1, 040; Inwerkingtreding : 30-09-2010>)
[1 [2 Voor de toepassing van deze onderafdeling verstaat men onder arbeidsduur, de wekelijkse arbeidsduur zoals gedefinieerd in artikel 348, eerste lid.
Voor de toepassing van deze onderafdeling wordt rekening gehouden met de arbeidsduur die is vastgesteld hetzij bij collectieve arbeidsovereenkomst gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, hetzij in het arbeidsreglement.
```

### pc124-cao-2023-06-26-training-employment p-3c7b8a0ff32d6c0975115112 (cited by lk-e15ee799-de6a-4478-8180-d32db1a8cf9e)

```text
§ 2. Bij afwijking op artikel 20, § 2 wordt het aantal § 2. Par dérogation à l'article 20, § 2, le nombre
opleidingsuren in de onderneming bepaald in het d'heures de formation en entreprise est déterminé
opleidingsprogramma bedoeld bij artikel53. Dit dans le programme de formation visé à l'article 53.
aantal moet een minimum van 80 uur bereiken over Ce nombre doit atteindre un minimum de 80
de duur bedoeld bij § 1 als de opleiding wordt heures sur la durée prévue au § 1er lorsque la
gegeven door een meester-mentor in het kader van formation est assurée par un maître-mentor dans
een begeleidingstraject georganiseerd le cadre d'un trajet d'accompagnement organisé
overeenkomstig de bepalingen van dit hoofdstuk 5. conformément aux dispositions de ce chapitre 5.
Afdeling 2. De meester-mentor Section 2. Le maÎtre-mentor
```

### pc124-cao-2023-06-26-training-employment p-fe705578bd3ff753e5f654f9 (cited by lk-e15ee799-de6a-4478-8180-d32db1a8cf9e)

```text
Artikel 47. § 1. De verantwoordelijkheid voor de Article 47. § 1er. La responsabilité de
begeleiding, de opvolging en de opleiding van de l'encadrement, du suivi et de la formation de
arbeider wordt toevertrouwd aan een geschoolde l'ouvrier est confiée à un ouvrier qualifié de
arbeider van de onderneming die als meester- l'entreprise qui agit en qualité de maître-mentor de
mentor van de in artikel 45 van deze overeenkomst l'ouvrier visé à l'article 45 de cette convention.
bedoelde arbeider optreedt.
De geschoolde arbeider moet een door Constructiv Cet ouvrier qualifié de l'entreprise doit avoir suivi
erkende pedagogische opleiding van een minimale une formation pédagogique à l'accompagnement
duur van 8 uur hebben gevolgd of een d'une durée minimale de 8 heures reconnue par
ervaringsbewijs of een pedagogisch diploma Constructiv ou avoir un titre de validation de
hebben. compétences ou encore un diplôme pédagogique.
```

### pc124-cao-2023-06-26-training-employment p-5681b932c8176face94b4ec8 (cited by lk-e15ee799-de6a-4478-8180-d32db1a8cf9e)

```text
§ 2. De bij artikel 1 van deze overeenkomst § 2. L'employeur visé à l'article 1er de cette
bedoelde werkgever, die voldoet aan de convention, qui satisfait aux conditions
voorwaarden, bepaald in paragraaf 1, kan de déterminées par le § 1er, peut exercer la fonction
functie van meester-mentor op zich nemen ingeval: de maître-mentor dans les cas où:
• de onderneming geen geschoolde arbeider • l'entreprise ne compte pas d'ouvrier qualifié
heeft die voldoet aan de voorwaarden van § 1 of satisfaisant aux conditions du § 1er ou désireux
die de functie van meester-mentor op zich wenst d'exercer la fonction de maître-mentor;
te nemen;
• de jonge arbeider de eerste werknemer van de • le jeune ouvrier est le premier travailleur
onderneming is. occupé dans l'entreprise.
```

### pc124-cao-2023-06-26-training-employment p-78a71a83cdbefd7dd0a3fb1a (context by lk-e15ee799-de6a-4478-8180-d32db1a8cf9e)

```text
Artikel 45. Dit begeleidingstraject is, met Article 45. Ce trajet d'accompagnement est
instemming van de partijen, van toepassing op de applicable, moyennant accord des parties, aux
werkgevers bedoeld bij artikel 1 en op de arbeiders employeurs visés à l'article 1er et aux ouvriers qui
die bij het bedrijf komen werken of die, op verzoek intègrent l'entreprise ou qui, à la demande de
van de werkgever, van beroep veranderen of van l'employeur, changent de métier ou dont le métier
wie het beroep evolueert of die wensen door te évolue ou qui souhaitent évoluer vers une plus
groeien naar een betere beheersing van hun grande maîtrise de leur métier.
beroep.
```

### pc124-cao-2023-06-26-training-employment p-b1f6ab38ed1a1124151de6cd (cited by lk-e15ee799-de6a-4478-8180-d32db1a8cf9e)

```text
Artikel 46. § 1. Het begeleidingstraject is van Article 46. § 1er• Le trajet d'accompagnement se
toepassing voor een periode van 12 maanden die déroule sur une durée de 12 mois qui prend cours
aanvangt bij de datum van het afsluiten van de à la date de la conclusion de l'annexe au contrat
bijlage bij de door artikel49 van deze overeenkomst de travail visée à l'article 49 de cette convention.
bedoelde arbeidsovereenkomst.
```

### pc124-cao-2023-06-26-training-employment p-d87d4aada5ae01d33d9bd49d (context by lk-e15ee799-de6a-4478-8180-d32db1a8cf9e)

```text
§ 2. Voor het deel van het opleidingsprogrammadat § 2. Pour la partie du programme de formation qui
betrekking heeft op de aanvullende theoretische concerne la formation théorique complémentaire
opleiding aangepast aan het beroep mag een adaptée au métier, un maître-mentor peut assurer
meester-mentor gelijktijdig maximaal 9 arbeiders simultanément l'accompagnement de maximum
begeleiden 9 ouvriers.
```

### pc124-cao-2023-06-26-training-employment p-d31e7c07ee34d06eeeadc61c (cited by lk-e15ee799-de6a-4478-8180-d32db1a8cf9e)

```text
§ 3. Voor de uren bedrijfsinterne opleiding heeft de § 3. L'ouvrier a droit à sa rémunération normale à
arbeider recht op de betaling, door de werkgever, charge de l'employeur pour les heures de
van zijn normale loon. formation interne en entreprise.
Afdeiing 6. Financiële tussenkomsten Section 6. Interventions financières
Artikel55. Binnen de grenzen van de beschikbare Article 55. Dans les limites des disponibilités
middelen van Constructiv geniet de werkgever een budgétaires de Constructiv, l'employeur bénéficie
premie die jaarlijks 1.000,00 euro per meester- d'une prime d'un montant annuel de 1.000,00 € par
mentor die een bedrijfsinterne opleiding op zich un maître-mentor qui a assuré une formation
heeft genomen. Deze premie wordt ten vroegste interne en entreprise. Cette prime est payée, au
betaald in de loop van de 13de maand volgend op plus tôt dans le courant du 13ème mois qui suit la
het afsluiten van de bij artikel 49 van deze conclusion de l'annexe visée à l'article 49 de cette
overeenkomst bedoelde bijlage. Deze premie is niet convention. Cette prime n'est pas cumulable avec
cumuleerbaar met de door artikel27 van de cao van la prime de 1.000,00 € visée par l'article 27 de la
26 juni 2023 over duurzame beroepsintegratie, cet du 26 juin 2023 relative à l'insertion durable,
herintegratie en opleiding van risicogroepen réinsertion et formation professionnelle des
bepaalde premie van € 1.000,00. groupes à risque.
Bij voortijdig vertrek van de arbeider wordt het En cas de départ anticipé de l'ouvrier, le montant
bedrag van de jaarlijkse premie berekend op basis de la prime annuelle est calculé en fonction du
van het aantal verstreken maanden van de nombre de mois écoulés de la période
Organisatie opleidings/tewerkstellingsstelsels - CAO - 26/06/2023 - CCT - Organisation régimes formation/emploi - 20
```

### pc124-cao-2023-06-26-training-employment p-2a293d3b0c9d6abdd33584d2 (context by lk-e15ee799-de6a-4478-8180-d32db1a8cf9e)

```text
mentorperiode overeengekomen in de bij artikel 49 d'accompagnement convenue dans l'annexe visée
van deze overeenkomst bedoelde bijlage. à l'article 49 de cette convention.
Artikel56. § 1. Onverminderd de tussenkomsten Article 56. § 1er• Sans préjudice des interventions
bedoeld in de artikelen 38 en 39 van deze prévues aux articles 38 et 39 de cette convention,
overeenkomst, en binnen de grenzen van de dans les limites des disponibilités budgétaires,
beschikbare middelen, betaalt Constructiv aan de Constructiv paie à l'employeur un montant
werkgever een forfaitair bedrag van € 25,00 per forfaitaire de 25,00 € par heure de formation
effectief gevolgd opleidingsuur. Voor de effectivement suivie. Pour les heures de formation
opleidingsuren in de onderneming die in en entreprise qui peuvent bénéficier d'une
aanmerking kunnen komen voor een tussenkomst intervention des autorités régionales ou
van de gewestelijke of gemeenschapsoverheden communautaires, le système sectoriel de
wordt de sectorale regeling van "terugbetaling- "remboursement-subrogation" prévu par l'article
indeplaatsstelling" bepaald bij artikel 39, § 2 in 39, § 2 de cette convention est mis en œuvre dans
werking gesteld in het kader van de toepassing van le cadre de l'application de ce chapitre 5.
dit hoofdstuk 5.
```

### pc124-cao-2023-06-26-training-employment p-1cf8d2a2b908a6fecc3002d6 (context by lk-e15ee799-de6a-4478-8180-d32db1a8cf9e)

```text
§ 4. Het uitvoerend bureau van het regionale § 4. Le bureau exécutif de la plateforme régionale
platform van Constructiv Building on People (BOP) de Constructiv Building on People (BOP),
is paritair samengesteld uit vertegenwoordigers van composé, de manière paritaire, de représentants
de patronale en syndicale organisaties van de des organisations patronales et syndicales du
bouwsector. Het spant zich over het algemeen in secteur de la construction s'efforce de manière
om: générale:
" bouwopleidingen te bevorderen; " de promouvoir la formation dans les métiers
de la construction;
" de beroepsoriëntatie van met name de " de stimuler l'orientation professionnelle,
jongeren naar de bouwsector te stimuleren; notamment des jeunes, vers les emplois dans
le secteur de la construction;
" de bijzonderheden van de plaatselijke " d'analyser les particularités du marché local
arbeidsmarkt te analyseren en er de lessen uit du travail et d'en tirer les enseignements pour
te trekken voor de volbrenging van de l'accomplissement de l'action générale de
algemene promotieactie. promotion.
Titel VI. Slotbepalingen Titre VI. Dispositions finales
```

### pc124-cao-2023-06-26-training-employment p-1f69a1b81527a627d3ce11ab (cited by lk-e15ee799-de6a-4478-8180-d32db1a8cf9e)

```text
Artikel 82. § 1. Onder voorbehoud van artikel 1 en Article 82. § 1. Sous réserve de l'article 1er et du
van Hoofdstuk 1 van Titel III die worden Chapitre 1 du Titre III qui font l'objet de dispositions
onderworpen aan afzonderlijke bepalingen met distinctes quant à leur durée de validité, cette
betrekking tot hun geldigheidsduur, wordt deze convention collective de travail est conclue pour
collectieve arbeidsovereenkomst gesloten voor une durée déterminée. Elle entre en vigueur le 1er
bepaalde duur. Zij treedt in werking op 1 januari janvier 2023 et prend fin le 31 décembre 2024.
2023 en verstrijkt op 31 december 2024.
Organisatie opleidings/tewerkstellingsstelsels - CAO - 26/06/2023 - CCT - Organisation régimes formation/emploi - 29
```

### pc124-cao-2023-06-26-training-employment p-50c3905ee5bfae91ddbb233f (context by lk-e15ee799-de6a-4478-8180-d32db1a8cf9e)

```text
§ 2. Artikel 1 en de bepalingen van Hoofdstuk 1 van § 2. L'article 1er et les dispositions du Chapitre 1 du
Titel III van deze overeenkomst worden voor Titre III de cette convention sont conclus pour une
onbepaalde duur afgesloten. Zij treden in werking durée indéterminée et entrent en vigueur le 1er
op 1 januari 2023. Dit onderdeel van deze janvier 2023. Cette partie de la convention peut
overeenkomst kan worden opgezegd door één der être dénoncée par chacune des parties moyennant
partijen met een opzegtermijn van zes maanden un préavis de six mois notifié par lettre
betekend bij een ter post aangetekende brief recommandée adressée au Président de la
gericht aan de Voorzitter van het Paritair Comité Commission paritaire de la construction.
voor het Bouwbedrijf.
Organisatie opleidings/tewerkstellingsstelsels - CAO - 26/06/2023 - CCT - Organisation régimes formation/emploi - 30
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-e18c42587ddaa2f9ade6ebe8 (context by lk-e15ee799-de6a-4478-8180-d32db1a8cf9e)

```text
Art. 4. § 1. In de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (registratienummer : 181689/CO/124), waarvan de geldigheidsduur werd verlengd door de collectieve arbeidsovereenkomsten van 3 juli 2025 en 11 december 2025 (registratienummers : 194542/CO/124 en 197114/CO/124), wordt in hoofdstuk III (De regeling van de winteropleidingen) van titel III (Opleidings- en tewerkstellingsregelingen voor arbeiders) een artikel 42/1 toegevoegd dat als volgt luidt :
"Art. 42/1. Het Beheerscomité Building on People, bedoeld in artikel 23 van de statuten van Constructiv, is belast met de regelmatige monitoring van de winteropleidingen en met de kwaliteitscontrole van deze winteropleidingen. Binnen drie maanden na afloop van de toepassingsperiode van de winteropleidingen wordt verslag uitgebracht aan het voormelde Beheerscomité over de evolutie van het gebruik, de inhouden en de kwaliteit, de verhouding tot de andere opleidingsstelsels van deze winteropleidingen.".
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-6e3e2857f626a447929f0a1b (cited by lk-e15ee799-de6a-4478-8180-d32db1a8cf9e)

```text
§ 2. In de voormelde collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels, wordt artikel 82, § 1, vervangen door de volgende bepaling :
"Onder voorbehoud van artikel 1 en van hoofdstuk I van titel III die worden onderworpen aan afzonderlijke bepalingen met betrekking tot hun geldigheidsduur, wordt deze collectieve arbeidsovereenkomst gesloten voor bepaalde duur. Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026.".
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-c54ba54530c301a1630269e6 (context by lk-e15ee799-de6a-4478-8180-d32db1a8cf9e)

```text
Art. 5. In de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de financiering van de sectorale opleidingsregelingen (registratienummer : 181690/CO/124), waarvan de geldigheidsduur werd verlengd door de collectieve arbeidsovereenkomsten van 3 juli 2025 en 11 december 2025 (registratienummers : 194542/CO/124 en 197114/CO/124), wordt artikel 5 vervangen door de volgende bepaling :
"Art. 5. Deze collectieve arbeidsovereenkomst wordt gesloten voor een bepaalde duur. Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026.".
```

### pc124-cao-2023-06-26-training-employment p-3550d1190688d5db423e9fb8 (context by lk-e15ee799-de6a-4478-8180-d32db1a8cf9e)

```text
§ 3. Constructiv kan een aanvullende opleiding voor § 3. Constructiv peut élaborer une formation
de meester-mentor uitwerken. Het beheerscomité complémentaire pour le maître-mentor. Le Comité
bedoeld in artikel 23 van de statuten van de gestion prévu à l'article 23 des statuts de
Organisatie opleidings/tewerkstellingsstelsels - CAO - 26/06/2023 - CCT - Organisation régimes formation/emploi - 18
Gonstructiv wordt belast met de validering van deze Gonstructiv est chargé de valider cette formation
aanvullende opleiding. complémentaire.
```

### rsz-checkinatwork-who-registers p-6154398cd81386848247801c (context by lk-e31ab330-eea3-48e1-ab4d-8fdac69a6a87)

```text
Buitenlandse aannemers
Als buitenlandse aannemer kunt u zelf aanwezigheidsregistraties doen door de QR-codes van Limosa1-documenten te scannen via de mobiele onlinedienst. U heeft daarvoor geen beveiligde toegang tot het portaal nodig.
Om de onlinedienst Checkinatwork te gebruiken en aanwezigheden te registreren, raadplegen en annuleren, kunt u via een speciale procedure een beveiligde toegang tot het portaal van de Belgische sociale zekerheid aanvragen. Dat doet u via dit aanvraagformulier .pdf - Nieuw venster.
Om het formulier in te vullen, heeft u de volgende gegevens nodig:
een Belgisch ondernemingsnummer (KBO-nummer);
een hoofdtoegangsbeheerder van de eigen onderneming. Deze hoofdtoegangsbeheerder heeft een Belgisch rijksregisternummer of een bisnummer nodig.
Als u niet beschikt over deze identificatienummers, wordt u tijdens het invullen van het formulier doorverwezen naar de onlinediensten (Aangifte van Werken en Limosa) waarmee u ze kunt krijgen.
Binnen de twee weken na uw aanvraag ontvangt u de toegangen voor de Hoofdtoegangsbeheerder per post. Meer informatie vindt u op de Limosawebsite Nieuw venster.
```

### rsz-checkinatwork-who-registers p-eaf117bae389eaad25c77925 (cited by lk-e31ab330-eea3-48e1-ab4d-8fdac69a6a87)

```text
Aanwezigheidsregistraties voor schoonmaak- en onderhoudsactiviteiten
Iedereen die schoonmaak- of onderhoudswerkzaamheden uitvoert op een werkplek (Belgische en buitenlandse werknemers, zelfstandigen, zelfstandige helpers, uitzendkrachten, ...) in het kader van een contract dat valt onder een aangifte van werken, moet zijn aanwezigheid IN en UIT registreren in de CIaO-toepassing.
Schoonmaakactiviteiten vallen dus niet meer onder de IN-aanwezigheidsregistratie die specifiek is voor de CAW-toepassing.
Meer informatie over de IN en OUT aanwezigheidsregistratie vindt u op onze portaalsite voor ondernemingen en burgers.
```

### rsz-checkinatwork-who-registers p-f6de65862102a389aaa66c25 (context by lk-e31ab330-eea3-48e1-ab4d-8fdac69a6a87)

```text
Checkinatwork
```

### rsz-ciao-employer-page p-bf2d5860fa9e4739d2bb0668 (cited by lk-e31ab330-eea3-48e1-ab4d-8fdac69a6a87)

```text
Wettelijke basis
De wettelijke basis voor de aanwezigheidsregistratie in de schoonmaaksector vindt u in de Programmawet 26/12/2022, titel 4, hoofdstuk 1, art. 22 tot 48, en hoofdstuk 2, art. 49 (§9 art. 30 bis van de wet van 27/06/69).
In onderstaande tabel vindt u het overzicht van het toepassingsgebied.
```

### rsz-ciao-employer-page p-fe9d97a5a9be092557970fc6 (context by lk-e31ab330-eea3-48e1-ab4d-8fdac69a6a87)

```text
Regelmatige en klassieke schoonmaak
Schoonmaak- of onderhoudsdienst Beschrijving CIaO van toepassing (volgens de drempelwaarden)
1. Bouwwerkzaamheden Reinigen voor of na renovatiewerkzaamheden. ja
2. Conventionele schoonmaak van professionele gebouwen en gemeenschappelijke ruimten. Schoonmaken van gebouwen (bijv. kantoren) en gemeenschappelijke ruimtes in particuliere woningen, zoals hallen, trappen, liften, parkeergarages, zwembaden, enz. ja
3. Dienstencheques Schoonmaakwerken waarbij werknemers worden ingezet via het dienstenchequesysteem, bv. bij particulieren. nee
4. Eigen personeel Een locatie zoals de eigen gebouwen schoonmaken met eigen personeel (bijv. een schoonmaakploeg van de school). nee
5. Privédoeleinden Schoonmaakdiensten voor particulieren (met uitzondering van dienstencheques). ja
6. Ruiten Binnen- en buitenkant van glas, muren en erkerramen, op de vloer en boven de grond. ja
```

### programme-act-2022-12-26 p-bfd190c47798070e3704145e (context by lk-e31ab330-eea3-48e1-ab4d-8fdac69a6a87)

```text
Art. 37. De werkgever is verantwoordelijk voor de aflevering van het registratiemiddel aan zijn werknemers, dat compatibel is met het op de arbeidsplaats gebruikte registratieapparaat.
De aannemer of de onderaannemer die een beroep doet op een zelfstandige, moet zich ervan vergewissen dat deze zelfstandige in het bezit is van een registratiemiddel dat compatibel is met het registratieapparaat op de arbeidsplaats.
Zo niet dient de aannemer of de onderaannemer er hem een te bezorgen of contractueel te bepalen dat hij de registratie van de zelfstandige zal uitvoeren via een andere registratiewijze, bedoeld in artikel 24, � 1, eerste lid, 2�.
De aannemer die zelf in persoon onderhouds- en/of reinigingsactiviteiten verricht draagt de verantwoordelijkheid voor het registratiemiddel dat compatibel is met het op de arbeidsplaats gebruikte registratieapparaat.
De Koning bepaalt, na advies van de gegevensbeschermingsautoriteit, bij een besluit vastgesteld na overleg in de Ministerraad, wat er onder deze compatibiliteit wordt verstaan.
Onderafdeling 10. - Verplichtingen ten hoofde van de natuurlijke personen
```

### programme-act-2022-12-26 p-5b3e6ec1dcce75a07c447afe (cited by lk-e31ab330-eea3-48e1-ab4d-8fdac69a6a87)

```text
Art. 38.Elke natuurlijke persoon bedoeld in artikel 23, 1�, die zich aanbiedt op een arbeidsplaats, is ertoe gehouden het begin en het einde van zijn activiteiten op de arbeidsplaats evenals zijn rustpauzes te registreren op het ogenblik dat deze activiteiten beginnen en dat ze eindigen.
[1 Elke natuurlijke persoon, bedoeld in artikel 23, 2� en 3�, die zich aanbiedt op een arbeidsplaats, is ertoe gehouden zijn aankomst op en vertrek van de arbeidsplaats te registreren op het ogenblik waarop hij aankomt op de arbeidsplaats en op het ogenblik waarop hij vertrekt van de arbeidsplaats]1.
----------
(1)<W 2026-03-16/16, art. 60, 009; Inwerkingtreding : 11-04-2026>
Onderafdeling 11. - Verplichtingen ten hoofde van de gebruiker
```

### programme-act-2022-12-26 p-43d4c4a22fcd32381611ec58 (context by lk-e31ab330-eea3-48e1-ab4d-8fdac69a6a87)

```text
Art. 39. De verplichtingen in verband met de aanwezigheidsregistratie, die met toepassing van dit hoofdstuk berusten bij de werkgever zijn, overeenkomstig artikel 19 van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers, ten laste van de gebruiker.
Afdeling 5. - Sancties
Onderafdeling 1. - Toezicht
```

### programme-act-2022-12-26 p-b4dba33c250c01ca9294a416 (context by lk-e31ab330-eea3-48e1-ab4d-8fdac69a6a87)

```text
Art. 23. Dit hoofdstuk is van toepassing op:
1� de werknemers die opdrachten uitvoeren voor de in 2� bedoelde werkgevers;
Voor de toepassing van dit hoofdstuk worden gelijkgesteld met de werknemers:
a) de personen die, anders dan krachtens een arbeidsovereenkomst, arbeid verrichten onder het gezag van een ander persoon, behoudens de personen die prestaties leveren tot het verkrijgen van de vergoeding overeenkomstig artikel 90, eerste lid, 1� bis, van het Wetboek van de inkomstenbelastingen 1992;
b) de gedetacheerde werknemers en de gedetacheerde zelfstandigen, bedoeld in artikel 137 en volgende van de programmawet van 27 december 2006;
c) de personen die een beroepsopleiding volgen waarvan het studieprogramma voorziet in een vorm van arbeid die al dan niet in de opleidingsinstelling wordt verricht;
d) de personen verbonden door een leerovereenkomst;
e) de stagiairs;
f) de leerlingen en studenten die een studierichting volgen waarvan het opleidingsprogramma voorziet in een vorm van arbeid die in de onderwijsinstelling wordt verricht;
g) de zelfstandigen en hun helpers bedoeld in het koninklijk besluit nr. 38 van 27 juli 1967 houdende inrichting van het sociaal statuut der zelfstandigen;
2� de werkgevers en de daarmee gelijkgestelde personen die in de hoedanigheid van aannemer of onderaannemer onderhouds- en/of reinigingsactiviteiten verrichten;
3� de aannemers en onderaannemers.
Dit hoofdstuk is van toepassing op de arbeidsplaatsen waar onderhouds- en/of reinigingsactiviteit worden verricht.
Afdeling 3. - Elektronisch aanwezigheidsregistratiesysteem
```

### programme-act-2022-12-26 p-a6b08808d447b97ba370501e (cited by lk-e31ab330-eea3-48e1-ab4d-8fdac69a6a87)

```text
Art. 24. � 1. Voor elke arbeidsplaats, worden de aanwezigheid en de rustpauzes van elke natuurlijke persoon, geregistreerd:
1� door middel van een registratiesysteem; of
2� door een andere automatische registratiewijze, indien dit apparaat of deze apparaten gelijkwaardige waarborgen bieden als het registratiesysteem bedoeld in 1�, en het bewijs geleverd wordt van het feit dat het begin en het einde van de activiteiten van de natuurlijke personen op de arbeidsplaats daadwerkelijk worden geregistreerd.
De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, de gelijkwaardige waarborgen waaraan de in het eerste lid, 2� bedoelde registratie ten minste moet beantwoorden.
� 2. Het registratiesysteem, bedoeld in � 1, eerste lid, 1�, omvat:
1� een gegevensbank beheerd door de overheid die bepaalde gegevens verzamelt met het oog op de controle en de exploitatie van deze gegevens;
2� een registratieapparaat waarin de gegevens kunnen geregistreerd worden en dat toelaat om deze gegevens door te zenden naar de gegevensbank of een systeem dat toelaat om de voormelde gegevens te registreren en door te zenden naar de gegevensbank;
3� een registratiemiddel dat elke natuurlijke persoon moet gebruiken om zijn identiteit te bewijzen bij de registratie.
Afdeling 4. - Registratiegegevens en verwerking ervan
Onderafdeling 1. - Registratiegegevens
```

### programme-act-2022-12-26 p-6c7148898fa1096b613572df (context by lk-e31ab330-eea3-48e1-ab4d-8fdac69a6a87)

```text
Art. 25. � 1. Het registratiesysteem bedoeld in artikel 24, � 1, eerste lid, 1�, en de registratiewijze, bedoeld in artikel 24, � 1, eerste lid, 2�, geven de volgende gegevens weer:
1� de identificatiegegevens van de natuurlijke persoon;
2� al naargelang het geval, het adres of de geografische omschrijving van de arbeidsplaats;
3� de hoedanigheid waarin een natuurlijke persoon zich bevindt op de arbeidsplaats;
4� de identificatiegegevens van de werkgever, wanneer de natuurlijke persoon een werknemer is;
5� wanneer de natuurlijke persoon een zelfstandige is, de identificatiegegevens van de natuurlijke persoon of rechtspersoon in wiens opdracht een werk wordt verricht;
6� het tijdstip van de registratie van aankomst op de arbeidsplaats en dat van vertrek van de arbeidsplaats evenals rustpauzes.
� 2. De gegevens, bedoeld in � 1, zijn sociale gegevens van persoonlijke aard als bedoeld in artikel 2, eerste lid, 6�, van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid.
� 3. Na advies van de Gegevensbeschermingsautoriteit, bepaalt de Koning, bij een besluit vastgesteld na overleg in de Ministerraad, de voorwaarden en de nadere regels waaraan het registratiesysteem moet beantwoorden inzonderheid:
1� de eigenschappen van het registratiesysteem;
2� de nadere regels betreffende het bijhouden van het registratiesysteem;
3� de inlichtingen die het registratiesysteem moet bevatten betreffende de op te nemen gegevens;
4� de nadere regels voor het doorsturen van de gegevens, inzonderheid het tijdstip van doorsturen;
5� de verschillende registratiemiddelen en hun technische specificaties die toegelaten zijn om zich te registreren;
6� welke gegevens niet moeten geregistreerd worden indien ze reeds op elektronische wijze elders beschikbaar zijn voor de overheid en gebruikt kunnen worden in het kader van deze wet.
Onderafdeling 2. - Verwerkingsverantwoordelijke
```

### cleaning-attendance-royal-decree-2024 p-971fc297d1ed247a2000ce8d (context by lk-e31ab330-eea3-48e1-ab4d-8fdac69a6a87)

```text
Art. 12. Elke in artikel 23, 1°, g), 2° en 3°, van de programmawet van 26 december 2022 bedoelde persoon dient zijn medecontractant contractueel te informeren over de soorten registratiemiddelen bedoeld in artikel 5, die op de arbeidsplaats kunnen worden gebruikt. Het op de arbeidsplaats gebruikte registratieapparaat dient het mogelijk te maken te registreren via een van de in artikel 5, 1°, 2°, 4° en 5° bedoelde middelen. Het mag ook de registratie mogelijk maken via het in artikel 5, 3° bedoelde middel.
HOOFDSTUK V. - Slotbepalingen
```

### cleaning-attendance-royal-decree-2024 p-1f28e9376a85a3ca085e3fd0 (cited by lk-e31ab330-eea3-48e1-ab4d-8fdac69a6a87)

```text
Art. 13. Dit besluit treedt in werking op 1 september 2024.
```

### cleaning-attendance-royal-decree-2024 p-287fe3173ff59e845a0b5e40 (context by lk-e31ab330-eea3-48e1-ab4d-8fdac69a6a87)

```text
Art. 14. De minister bevoegd voor Werk, de minister bevoegd voor Sociale zaken, de minister bevoegd voor Middenstand, Zelfstandigen en K.M.O.'s, zijn, ieder wat hen betreft, belast met de uitvoering van dit besluit.(1) Verwijzingen naar het Belgisch Staatsblad
Programmawet van 26 december 2022, Belgisch Staatsblad 30 december 2022
```

### pc124-cao-2014-06-12-working-time-organisation p-1182da4cc16037ac6cd8124c (context by lk-ece96708-d8c6-4371-9e52-e46475574612)

```text
Nombre de travailleurs (ouvriers et employés) déclarés à l'O.N.S.S. (au 30 juin de
l'année précédant celle de l'adhésion)"
2. Mise en œuvre de l'article 26bis, §1erbis de la loi du 16 mars 1971 sur le travail
(augmentation de la limite interne)
En exécution de l'article 26bis, §ebis de la loi du 16 mars 1971 sur le travail, la limite
interne est portée de 91 heures à 143 heures maximum sur base annuelle.
3. Mise en oeuvre de l'article 26bis, § 2bis de la loi du 16 mars 1971 sur le travail
(augmentation du quota d'heures supplémentaires)
En exécution de l'article 26bis, § 2bis de la loi du 16 mars 1971 sur le travail, la limite
interne de 91 heures est portée à 143 heures pour autant que les heures
supplémentaires soient fondées sur l'article 25 (surcroît extraordinaire de travail) ou
sur l'article 26, § er, 3° (travaux commandés par une nécessité imprévue) de la loi du
16 mars 1971 sur le travail.
Le nombre d'heures supplémentaires fondées sur l'article 25 (surcroît extraordinaire
de travail) ou sur l'article 26, § 1 eI, 3° (travaux commandés par une nécessité
imprévue) de la loi du 16 mars 1971 sur le travail que l'ouvrier peut choisir de ne pas
1 Date de la signature de l'acte d'adhésion dans l'entreprise.
2 Ou de son délégué. L'identité mentionnée ici doit correspondre à celle du signataire figurant à la fin du
formulaire.
zeeeze/ ....... ........
```

### pc124-cao-2014-06-12-working-time-organisation p-9df649aa6ff5733ce7b86891 (cited by lk-ece96708-d8c6-4371-9e52-e46475574612)

```text
... 1 I/ /7 //I" /.. /L I/// wee.
récupérer en application de l'article 26bis, § 2bis, de la même loi est porté à 143
heures maximum par année.
4. Durée de validité de l'acte d'adhésion3
Cet acte d'adhésion est valable
D pour une durée indéterminée. Il peut être dénoncé par lettre recommandée
adressée à l'employeur au plus tard 6 mois avant la fin de chaque période de
référence d'un an définie par l'article 6 de la CCT du 12 juin 2014.
D pour une durée déterminée de 2 ans. Il est reconduit tacitement sauf
opposition exprimée par lettre recommandée adressée à l'employeur au plus
tard 6 mois avant la fin de chaque période de référence d'un an définie par
l'article 6 de la CCT du 12 juin 2014.
D pour une durée limitée à 2 ans sans tacite reconduction. Dans ce cas, un
nouvel acte d'adhésion est nécessaire pour remettre en oeuvre l'article 26 bis
de la loi du 16 mars 1971 dans l'entreprise.
Cet acte est établi sous réserve de son approbation par le Comité restreint de la
Commission paritaire de la construction. Il entre en vigueur le
5. Déclarations de l'employeur
Le soussigné atteste qu'il n'y a pas de délégation syndicale dans l'entreprise et que la
procédure de consultation des ouvriers de l'entreprise a été appliquée conformément
```

### pc124-cao-2014-06-12-working-time-organisation p-6a4e6bb684fc0f9040f26060 (cited by lk-ece96708-d8c6-4371-9e52-e46475574612)

```text
aux dispositions de l'article 7 de la CCT du 12 juin 2014.
Le soussigné s'engage à joindre au règlement de travail de l'entreprise, l'acte
d'adhésion approuvé par le Comité restreint de la Commission paritaire de la
construction.
6. Annexes
Le soussigné joint le registre d'observations mis à la disposition des ouvriers durant
la procédure de consultation organisée par l'article 7 de la CCT du 12 juin 2014.
J'affirme sur l'honneur que la présente déclaration est sincère et complète.
Fait à , le
(signature et identité de l'employeur ou de son délégué)
3
La durée de validité de l'acte d'adhésion doit être précisée en noircissant la case qui convient.
"e#M1 OWM ed rd:Tee/m.:aiméom, e /ee
PARITAIR COMITÉ VOOR HET BOUWBEDRIJF
Toetredingsovereenkomst van ...m 1
van de onderneming
Deze behoorlijk ingevulde, gedateerde en ondertekende toetredingsakte moet in
tweevoud (origineel en door de werkgever eensluidend verklaarde kopie) worden
verzonden, ter goedkeuring, naar het Beperkt Comité van het Paritair Comité voor
het Bouwbedrijf, ter attentie van:
```

### pc124-cao-2014-06-12-working-time-organisation p-12060ed289e63dd6dec66a61 (cited by lk-ece96708-d8c6-4371-9e52-e46475574612)

```text
§1, 30 (arbeid die door een onvoorziene noodzakelijkheid wordt vereist) van de
arbeidswet van 16 maart 1971.
1 Datum van ondertekening van de toetredingsakte in de onderneming.
2 of van zijn gedelegeerde. De hier opgegeven identiteit moet dezelfde zijn ais die van de ondertekenaar
onderaan het formulier.
dv/. /..(///,05 efflra ..anegffleraffle::,:kee:MAW .e..e/Me F;y" ////, /edx«,="ee:::ffl
Het aantal overuren op basis van artikel 25 (buitengewone vermeerdering van werk)
of van artikel 26, §1, 30 (arbeid die door een onvoorziene noodzakelijkheid wordt
vereist) van de arbeidswet van 16 maart 1971 dat de arbeider mag kiezen om niet te
recupereren bij toepassing van artikel 26bis, §2bis, van dezelfde wet, wordt op
maximaal 143 uur per jaar gebracht.
4. Geldiqheidsduur van de toetredin sakte3
Deze toetredingsakte is geldig
• voor onbepaalde duur. De aide kan worden opgezegd per aangetekend
schrijven dat ten laatste 6 maanden vex5r het einde van elke referentieperiode
van één jaar, zoals bepaald door artikel 6 van de cao van 12 juni 2014, naar
de werkgever wordt verzonden.
D voor een bepaalde duur van 2 iaar. De akte wordt stilzwijgend verlengd,
behoudens verzet per aangetekend schrijven dat ten laatste 6 maanden vôôr
het einde van elke referentieperiode van één jaar, zoals bepaald door artikel 6
```

### pc124-cao-2014-06-12-working-time-organisation p-e90d85483f36adb78f2e2c2a (context by lk-ece96708-d8c6-4371-9e52-e46475574612)

```text
van de cao van 12 juni 2014, naar de werkgever wordt verzonden.
D voor een duur beperkt tot 2 iaar zonder stilzwiigende verlenging. In dit geval is
een nieuwe toetredingsakte vereist om artikel 26bis van de wet van 16 maart
1971 opnieuw te doen uitvoeren binnen de onderneming.
Deze akte wordt opgemaakt onder voorbehoud van zijn goedkeuring door het Beperkt
Comité van het Paritair Comité voor het Bouwbedrijf. De akte treedt in werking op
5. Verklarinqen van de werkqever
Ondergetekende bevestigt dat er geen vakbondsdelegatie is in de onderneming en
dat de procedure van raadpleging van de arbeiders van de onderneming werd
toegepast overeenkomstig de bepalingen van artikel 7 van de cao van 12 juni 2014.
Ondergetekende verbindt zich ertoe om de toetredingsakte, goedgekeurd door het
Beperkt Comité van het Paritair Comité voor het Bouwbedrijf, bij het arbeidsreglement
te voegen.
6. Bijlaqen
Ondergetekende voegt hierbij het register van opmerkingen dat ter beschikking van
de arbeiders werd gesteld tijdens de raadplegingsprocedure die werd georganiseerd
bij toepassing van artikel 7 van de cao van 12 juni 2014.
lk verklaar op mijn erewoord dat deze verklaring oprecht en volledig is.
Opgemaakt op , te
(handtekening en identiteit van de werkgever of zijn gedelegeerde)
```

### pc124-cao-2014-06-12-working-time-organisation p-1a3a759d24ed8328955d1db2 (context by lk-ece96708-d8c6-4371-9e52-e46475574612)

```text
de Voorzitter van het Paritair Comité voor het Bouwbedrijf
Fonds voor Bestaanszekerheid van de Werklieden uit het Bouwbedrijf
Koningsstraat 132 bus 1
1000 Brussel
```

