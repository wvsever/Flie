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
  "detail": "run by the remote factory executor at 85f8d88495a317c1e77cb2837ce205e73eaac3e0"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.7,
  "detail": "run by the remote factory executor at 85f8d88495a317c1e77cb2837ce205e73eaac3e0"
 }
]
```

## lk-01441f08-510f-43dd-b52c-67980a9027a2

- inputSha256: `3084230f32d0299253ef1afa4b29230fabb33760295009c98117c2eb158a56c2`
- dependencyDigests: `{}`
- passages: civil-code-book-5-obligations-2022/p-bccd2fee97f000bf05ac91b0 (context), civil-code-book-5-obligations-2022/p-053c2d5997cd6ed8be36b88f (cited), civil-code-book-5-obligations-2022/p-ae55e817f5d4c23bdffa92e6 (context), civil-code-book-7-act-2026/p-83f27e940685b403569b150e (context), civil-code-book-7-act-2026/p-ebfe24441a9f734d245d20f1 (cited), civil-code-book-7-act-2026/p-9018335caad3884ba01affb0 (context), civil-code-book-7-act-2026/p-9b050d20d4c883a5b70e6267 (context), civil-code-book-7-act-2026/p-a1b1b703e0b194d9db44abbe (cited), civil-code-book-7-act-2026/p-5b6ea5b8f1133c3afcd8e3f1 (context), civil-code-book-7-act-2026/p-01593d547a6ddaa2caf5a56e (context), civil-code-book-7-act-2026/p-da7fd04b0ab41bd3c847781a (cited), civil-code-book-7-act-2026/p-816dfffbce92f163f1326254 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-01441f08-510f-43dd-b52c-67980a9027a2","kind":"exception","title":"Change of circumstances (Civil Code art. 5.74): each party must perform even if performance became more onerous because costs rose or the counter-performance lost value; the debtor may ask the creditor to renegotiate with a view to adapting or ending the contract only if an unforeseeable change not attributable to it makes performance excessively onerous, it did not assume that risk and neither law nor contract excludes renegotiation; performance continues during renegotiation; if renegotiation is refused or fails within a reasonable time, the court may adapt or end the contract in summary-type proceedings","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-053c2d5997cd6ed8be36b88f","quote":"Elke partij moet haar verbintenissen nakomen, ook al zou de uitvoering ervan meer bezwarend geworden zijn ofwel doordat de kostprijs van de uitvoering is gestegen, ofwel doordat de waarde van de tegenprestatie is verminderd."},{"id":"e2","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-053c2d5997cd6ed8be36b88f","quote":"De schuldenaar kan evenwel aan de schuldeiser vragen om het contract opnieuw te onderhandelen met het oog op de aanpassing of be"},{"id":"e3","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-053c2d5997cd6ed8be36b88f","quote":"een verandering van omstandigheden maakt de uitvoering van het contract buitensporig bezwarend, dermate dat de uitvoering ervan redelijkerwijze niet langer kan worden ge"},{"id":"e4","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-053c2d5997cd6ed8be36b88f","quote":"die verandering onvoorzienbaar was bij de contractsluiting;"},{"id":"e5","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-053c2d5997cd6ed8be36b88f","quote":"die verandering is ontoerekenbaar in de zin van artikel 5.225 aan de schuldenaar;"},{"id":"e6","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-053c2d5997cd6ed8be36b88f","quote":"de schuldenaar dit risico niet voor zijn rekening heeft genomen; en"},{"id":"e7","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-053c2d5997cd6ed8be36b88f","quote":"de wet noch het contract die mogelijkheid uitsluiten."},{"id":"e8","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-053c2d5997cd6ed8be36b88f","quote":"De partijen blijven hun verbintenissen nakomen in de loop van de heronderhandelingen."},{"id":"e9","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-053c2d5997cd6ed8be36b88f","quote":"Bij afwijzing of mislukking van de heronderhandelingen binnen een redelijke termijn, kan de rechter, op verzoek van één van de partijen, ofwel het contract aanpassen om het in overeenstemming te brengen met hetgeen de partijen redelijkerwijze zouden zijn overeengekomen op het tijdstip van de contractsluiting indien zij rekening hadden gehouden met de verandering van omstandigheden, ofwel het contract geheel of gedeeltelijk beëindigen op een datum die niet mag voorafgaan aan de verandering van omstandigheden en volgens de nadere regels die de rechter vaststelt. De vordering wordt ingesteld en behandeld zoals in kort geding."},{"id":"e10","sourceId":"civil-code-book-7-act-2026","passageId":"p-ebfe24441a9f734d245d20f1","quote":"wordt het woord \"noch\" toegevoegd voor de woorden \"de wet\"."},{"id":"e11","sourceId":"civil-code-book-7-act-2026","passageId":"p-a1b1b703e0b194d9db44abbe","quote":"In afwijking van het eerste lid treden de artikelen 6, 8, 11, 14 en 15 in werking de tiende dag na de bekendmaking van deze wet in het Belgisch Staatsblad."},{"id":"e12","sourceId":"civil-code-book-7-act-2026","passageId":"p-da7fd04b0ab41bd3c847781a","quote":"Publicatie: 23 september 2026"}],"actor":{"text":"A contractual debtor whose performance has become more onerous, for example a contractor facing higher material or labour costs.","evidenceIds":["e1","e2"]},"action":{"text":"Must keep performing even if costs rose or the counter-performance lost value; may only ask the creditor to renegotiate with a view to adapting or ending the contract when all listed requirements are met.","evidenceIds":["e1","e2"]},"conditions":[{"text":"A change of circumstances makes performance excessively onerous, so that it can no longer reasonably be demanded.","evidenceIds":["e3"]},{"text":"The change was unforeseeable when the contract was concluded.","evidenceIds":["e4"]},{"text":"The change cannot be attributed to the debtor within the meaning of art. 5.225.","evidenceIds":["e5"]},{"text":"The debtor did not take this risk upon itself.","evidenceIds":["e6"]},{"text":"Neither the law nor the contract excludes this possibility.","evidenceIds":["e7"]}],"exceptions":[{"text":"If renegotiation is refused or fails within a reasonable time, the court, at either party's request, may adapt the contract to what the parties would reasonably have agreed had they taken the change into account, or end it wholly or partly from a date not earlier than the change; the claim is brought and handled as in summary proceedings.","evidenceIds":["e9"]}],"timing":[{"text":"The parties keep performing their obligations during the renegotiation.","evidenceIds":["e8"]},{"text":"Art. 6 of the Act of 22 July 2026 adds the word 'noch' before 'de wet' in point 5° of the second paragraph, so that it reads 'noch de wet noch het contract'; the requirement stated here is unchanged. Art. 6 entered into force on the tenth day after the Act's publication on 23 September 2026 (3 October 2026 by Fable's count).","evidenceIds":["e10","e11","e12"]}],"limitations":["Research package rq-7beb1e43648eb0863f0f036b5d0731cf (civil-code-book-5-obligations-2022). Assigned passage p-053c2d5997cd6ed8be36b88f.","Source: Civil Code Book 5 'Obligations' (Act of 28 April 2022, civil-code-book-5-obligations-2022), Justel consolidated Dutch text as archived (header: in force 1 January 2023, text updated to 1 July 2024). Some quotes stop mid-sentence. Not the Official Gazette text; the archived consolidation predates the Act of 22 July 2026 (civil-code-book-7-act-2026), so quote e7 is the wording of point 5° before art. 6 of that Act added one word; the amendment is stated above from the amending Act. The change list on the archived page names no other act amending art. 5.74 after 1 July 2024; amendments not on that list were not searched.","9 December 2026 follow-up: under art. 64 of the Act of 28 April 2022 (in force 1 January 2023), Book 5 governs legal acts and facts after that date, but unless the parties agreed otherwise the old Civil Code still governs the future effects of earlier acts and facts, and later acts and facts concerning an obligation that arose from them (lk-b2febcb4-a032-45aa-ba3f-f40f8833e73d). Book 5 is supplementary law unless its text or scope shows a mandatory or public-order character (art. 5.3, p-865b9439c1c2416206e9c3d6), so contract terms may displace many of these rules.","Art. 5.225 (non-attributable non-performance, force majeure) was not read for this batch. Price-revision clauses in the contract, and specific statutes such as public-procurement revision rules or the residential construction rules, may allocate the risk differently and were not researched.","From 1 September 2027, Book 7 art. 7.4.8 (p-4895c52d1f0b3955bd301a8c of civil-code-book-7-act-2026) adds for contracts for works, without prejudice to art. 5.74, a separate request to renegotiate where circumstances that already existed at conclusion and could not reasonably be known make performance excessively onerous; it is not stated here. For fixed-price building contracts under the old Code see art. 1793 (lk-57e4f983-b001-41ef-90f2-f01e94f64314).","For Flie: rising costs alone do not let a company stop work; Flie could keep dated cost or delay notes and a record of a renegotiation request, without saying whether the requirements are met.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from civil-code-book-5-obligations-2022 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-0bf95f62-8143-420e-9109-e76652bd6e80

- inputSha256: `ab3e7741985896d5a2070809469920d69d1642635b74784ff4e6afc671d279cd`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-a/p-27888d2c0a0489815e29e4f5 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-cebd4326e27a88f31b4785d2 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-dc569a3834620489a02da508 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-678ef1314d89a07e1761b99f (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-13894706699c67e8ae12d0c3 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-24a1683fb97071a42659221f (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-62a424969c50b5880c737b80 (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-3a91be3ac39eb5894fabed00 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-4a9e5ea5e179cd4bc81ce6b5 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-c2c0ae38e398888d86f59aae (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-0da968be700c53621d3c56b2 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-413664857022c437399ab350 (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-79954457e6b2d80951e2e9bf (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-c2885f53596d5e439543c582 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-98757d8e8c1759f5d686f794 (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-690f3e0d762ca1fef3c8bb73 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-3874b65e820b4486bed8247a (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-5b2d817a0ef729f2b1a03ed0 (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-d7cb1aed208936c2a13a36d8 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-0bf95f62-8143-420e-9109-e76652bd6e80","kind":"obligation","title":"PC 124 board and lodging when daily return home is impossible","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-cebd4326e27a88f31b4785d2","quote":"Wanneer de arbeider werkzaam is op een werkplaats die zo ver van zijn woonplaats verwijderd is, dat hi] onmogelijk dagelijks naar huis kan terugkeren, moet de werkgever hem naar behoren kost en huisvesting verstrekken."},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-dc569a3834620489a02da508","quote":"Art. 32. De werkgever kan zich door uitkering van een vergoeding voor kost en huisvesting per werkdag, van de verplichting voorzien bij artikel 31 kwijten."},{"id":"e3","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-24a1683fb97071a42659221f","quote":"Art. 4. Wanneer de arbeider werkzaam is op een werkplaats die zo"},{"id":"e4","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-62a424969c50b5880c737b80","quote":"Art. 5. De werkgever kan zich door uitkering van een vergoeding"},{"id":"e5","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-c2c0ae38e398888d86f59aae","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e6","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-413664857022c437399ab350","quote":"MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD 23725"},{"id":"e7","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-98757d8e8c1759f5d686f794","quote":"onder het nummer 123026/CO/124)"},{"id":"e8","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-5b2d817a0ef729f2b1a03ed0","quote":"1 juli 2014 en vervangt de hoofdstukken XI, XIV, XVI en XVII van de"},{"id":"e9","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-5b2d817a0ef729f2b1a03ed0","quote":"Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat"},{"id":"e10","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e11","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e12","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-62a424969c50b5880c737b80","quote":"De vergoedingen geldig vanaf 1 juli 2014 bedragen :"},{"id":"e13","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-62a424969c50b5880c737b80","quote":"- huisvestingsvergoeding : 12,47 EUR;"},{"id":"e14","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-62a424969c50b5880c737b80","quote":"- kostvergoeding : 26,11 EUR."},{"id":"e15","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-62a424969c50b5880c737b80","quote":"Deze bedragen worden bij het begin van elk kwartaal aangepast aan"}],"actor":{"text":"PC 124 employer of a worker working at a site so far from home that daily return is impossible.","evidenceIds":["e1","e3"]},"action":{"text":"Must provide proper board and lodging, or may instead pay a board and lodging allowance per working day.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Daily return home is impossible because of the distance.","evidenceIds":["e1","e3"]}],"timing":[{"text":"Arts. 31-32 of the agreement of 13 October 2011 (chapter XVI) applied until 30 June 2014. From 1 July 2014 art. 8 of the PC 124 agreement of 12 June 2014 on various working conditions (123026/CO/124, indefinite duration) replaces chapters XI, XIV, XVI and XVII of the 2011 agreement, and arts. 4 and 5 of the 2014 agreement repeat the duty to provide proper board and lodging when daily return home is impossible and the option to pay a per-working-day allowance instead. That agreement was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 29 April 2015), which reproduces it as its annex; under art. 32 of the Act of 5 December 1968 the decree takes effect from the agreement's entry into force but never more than one year before its publication, so from 1 July 2014.","evidenceIds":["e3","e4","e5","e6","e7","e8","e9","e10","e11"]}],"quantities":[{"text":"Allowance instead of board and lodging (art. 5 of 123026/CO/124): from 1 July 2014 lodging allowance EUR 12.47 and board allowance EUR 26.11 per working day as base amounts, adjusted at the start of each quarter to the consumer price index; the full indexation rule (starting index 100.355, steps of EUR 0.02 and EUR 0.05) is recorded in lk-a82a0bfb-4ea3-432e-b293-e200488e98bd. Current indexed amounts are not archived here.","evidenceIds":["e12","e13","e14","e15"]}],"limitations":["Archived Belgisch Staatsblad text of the royal decree of 20 September 2012 making binding the PC 124 collective agreement of 13 October 2011 on working conditions (in force 1 January 2011, indefinite duration per Art. 35). Chapter XVI (arts. 31-32) was replaced from 1 July 2014 by arts. 4-5 of agreement 123026/CO/124, which repeat the rule (see timing).","The archived text contains an OCR defect ('hi]' for 'hij'). 'Impossible' is not quantified.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule.","Follow-up 2026-12-09 [wording corrected 2026-12-11: the 2011 text is history from 1 July 2014 and arts. 4 and 5 of agreement 123026/CO/124 carry the same rule now; see timing]: The FPS Employment posting sheet for PC 124 (guidance, EN and FR, latest modification 13/10/2026, passages p-c4d553fb5bbca9df40fa5cb1, p-39503ec3858501d21cafc093, p-c159ab0b42f9f54164fee580; FR p-ac99cfdccdfe9ea8d0499e3b, p-1eff2d88249700b155883a44) gives board and lodging under a PC 124 agreement of 12 June 2014 (123026/CO/124), in force 1 July 2014 for an indefinite period, made binding, according to the sheet, by royal decree of 21 April 2015 (Gazette 8 May 2015). [Corrected 2026-12-10: the agreement and its binding decree are now archived; it replaced chapter XVI, and the decree is of 10 April 2015, Gazette 29 April 2015.] The current rule as the sheet gives it is lk-d942da52-c3f2-494c-b5a4-cb5241019c29 (guidance); for posted workers see lk-506b6c2c-6180-44c1-8489-fe60bf28ba48. As summarised by the sheet, arts. 4 and 5 of the 2014 agreement keep the same rule: proper board and lodging when daily return home is impossible, or a daily allowance instead.","Update 2026-12-10 (Opus): the PC 124 agreement of 12 June 2014 on various working conditions (123026/CO/124) is archived as pc124-cao-2014-06-12-board-lodging and was read. Its art. 8 puts it in force on 1 July 2014 and replaces chapters 11, 14, 16 and 17 of the agreement of 13 October 2011 (protective clothing, tools, board and lodging, medical selection and tachograph). Board and lodging is chapter 16 (arts. 31-32). Arts. 4 and 5 of the 2014 agreement repeat this rule in the same words, so the 2011 text recorded here is history from 1 July 2014; its binding royal decree is now archived (see the follow-up of 2026-12-10).","Follow-up 2026-12-10: the royal decree of 10 April 2015 making agreement 123026/CO/124 generally binding is now archived as pc124-cao-binding-2015-04-10-working-conditions-123026 (Gazette of 29 April 2015, pages 23725 to 23728, French and Dutch in two columns) and was read; a timing entry quoting it and art. 32 of the Act of 5 December 1968 was added, and arts. 4 and 5 of the annexed text (evidence from the Gazette) were added to the actor, action and condition. This replaces the earlier statements that the 2014 agreement or its binding decree was not archived or not checked. The decree date and Gazette date in the FPS Employment posting sheet (guidance: royal decree of 21 April 2015, Gazette 8 May 2015) are wrong; the Gazette shows 10 April 2015 and 29 April 2015. The effective date from 1 July 2014 is this reader's application of art. 32, for the reviewer to confirm. The only later amendment of 123026 seen in the archive is the agreement of 30 September 2019 (155211/CO/124, printed on the first page of pc124-cao-binding-2020-03-06-worker-categories-155214, passage p-96e003066a128ab2a4de4261), which adds a chapter Vbis (code 95 driver training costs borne by the employer, from 1 September 2019) and changes nothing else; amendments after 2019 were not searched for.","LR5 improvement 2026-12-11: stale notes corrected (no claim changed). The 2026-12-09 follow-up no longer says the rule is 'probably historical; do not use as the current rule', and the 2026-12-10 update no longer says the follow-up calls board and lodging chapter 14: the timing entry establishes from the archived royal decree of 10 April 2015 that arts. 4 and 5 of 123026/CO/124 carry the same rule from 1 July 2014; amendments after 2019 were not searched for.","LR5 improvement 2026-12-11: added a quantity with the art. 5 base amounts of 123026/CO/124 (EUR 12.47 lodging, EUR 26.11 board per working day from 1 July 2014) and the quarterly indexation, cross-referring to lk-a82a0bfb-4ea3-432e-b293-e200488e98bd for the full rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-0cfef628-0d3b-4647-84a3-9d3d8986eb28

- inputSha256: `67ecba7ccf13718ba6c8592ac2088db423fa00aefb4eb9945003a4508493b384`
- dependencyDigests: `{}`
- passages: ten-year-liability-insurance-act-2017/p-dacbaa59b1ff199b163302fa (cited), ten-year-liability-insurance-act-2017/p-ed06e887faccc786deb35a7d (cited), ten-year-liability-insurance-act-2017/p-39c70c9b6991eb3d2e283cd4 (context), ten-year-liability-insurance-act-2017/p-1ae061e0838f27ad45322ee4 (cited), ten-year-liability-insurance-act-2017/p-bcb68c6c6370f5c37696ad56 (context), ten-year-liability-insurance-act-2017/p-51e5a2e95055e78541b07969 (context), civil-code-book-7-act-2026/p-0a6c89a60d1c0ab1a60941b6 (context), civil-code-book-7-act-2026/p-a312a9d3346a8a92a60875d6 (cited), civil-code-book-7-act-2026/p-ca60cab7189bb50d0496d2fe (context), civil-code-book-7-act-2026/p-01593d547a6ddaa2caf5a56e (context), civil-code-book-7-act-2026/p-da7fd04b0ab41bd3c847781a (cited), civil-code-book-7-act-2026/p-816dfffbce92f163f1326254 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0cfef628-0d3b-4647-84a3-9d3d8986eb28","kind":"definition","title":"Ten-year liability insurance, limits and exclusions of the compulsory cover (Act of 31 May 2017, art. 3): the cover is limited to the solidity, stability and watertightness of the closed structural shell where that endangers the solidity or stability of the dwelling, and excludes radioactivity, bodily injury, aesthetic damage, purely immaterial damage, damage visible or known to the insured at provisional acceptance, non-accidental pollution, extra costs of changes or improvements after a claim, material and immaterial damage below EUR 2,500 (ABEX-indexed) and damage covered by terrorism-victim schemes, besides the exclusions of the insurance Act of 4 April 2014","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"ten-year-liability-insurance-act-2017","passageId":"p-ed06e887faccc786deb35a7d","quote":"beperkt tot de soliditeit, stabiliteit en waterdichtheid van de gesloten ruwbouw, wanneer deze laatste de soliditeit of de stabiliteit van de woning in gevaar brengt, met uitsluiting van:"},{"id":"e2","sourceId":"ten-year-liability-insurance-act-2017","passageId":"p-ed06e887faccc786deb35a7d","quote":"de schade ingevolge radioactiviteit;"},{"id":"e3","sourceId":"ten-year-liability-insurance-act-2017","passageId":"p-ed06e887faccc786deb35a7d","quote":"de schade voortvloeiend uit lichamelijke letsels"},{"id":"e4","sourceId":"ten-year-liability-insurance-act-2017","passageId":"p-ed06e887faccc786deb35a7d","quote":"de schade van esthetische aard;"},{"id":"e5","sourceId":"ten-year-liability-insurance-act-2017","passageId":"p-ed06e887faccc786deb35a7d","quote":"de zuivere immateri"},{"id":"e6","sourceId":"ten-year-liability-insurance-act-2017","passageId":"p-ed06e887faccc786deb35a7d","quote":"de zichtbare schade of schade die door de verzekerde is gekend op het moment van voorlopige oplevering of die rechtstreeks volgt uit fouten, gebreken of wanprestaties door hem gekend op het moment van voormelde oplevering;"},{"id":"e7","sourceId":"ten-year-liability-insurance-act-2017","passageId":"p-ed06e887faccc786deb35a7d","quote":"de schade ingevolge niet-accidentele pollutie;"},{"id":"e8","sourceId":"ten-year-liability-insurance-act-2017","passageId":"p-ed06e887faccc786deb35a7d","quote":"de meerkosten voortvloeiend uit de wijzigingen en/of verbeteringen aan de woning na schadegeval;"},{"id":"e9","sourceId":"ten-year-liability-insurance-act-2017","passageId":"p-ed06e887faccc786deb35a7d","quote":"schade lager dan 2 500 euro. Dit bedrag is verbonden met de ABEX-index, met als basisindex deze van het eerste semester van 2007"},{"id":"e10","sourceId":"ten-year-liability-insurance-act-2017","passageId":"p-ed06e887faccc786deb35a7d","quote":"schade voor dewelke de regelgeving een financi"},{"id":"e11","sourceId":"ten-year-liability-insurance-act-2017","passageId":"p-ed06e887faccc786deb35a7d","quote":"De uitsluitingen bepaald in de wet van 4 april 2014 betreffende de verzekeringen zijn eveneens van toepassing."},{"id":"e12","sourceId":"ten-year-liability-insurance-act-2017","passageId":"p-ed06e887faccc786deb35a7d","quote":"W 2019-05-09/16, art. 23, 003; Inwerkingtreding : 01-07-2018"},{"id":"e13","sourceId":"ten-year-liability-insurance-act-2017","passageId":"p-1ae061e0838f27ad45322ee4","quote":"Iedere architect, aannemer of andere dienstverlener van de bouwsector waarvan de tienjarige burgerlijke aansprakelijkheid in het gedrang kan komen als gevolg van handelingen die hij beroepshalve op in België gelegen woningen verricht of van handelingen van zijn aangestelden, wordt verplicht gedekt door een verzekering bedoeld in artikel 3."},{"id":"e14","sourceId":"ten-year-liability-insurance-act-2017","passageId":"p-dacbaa59b1ff199b163302fa","quote":"een bepaald onroerend werk op woningen die in België gelegen zijn te verrichten waarvoor de tussenkomst van een architect verplicht is krachtens artikel 4 van de wet van 20 februari 1939 op de bescherming van de titel en van het beroep van architect;"},{"id":"e15","sourceId":"civil-code-book-7-act-2026","passageId":"p-a312a9d3346a8a92a60875d6","quote":"worden de woorden \"de artikelen 1792 en 2270 van het Burgerlijk Wetboek dekt, voor een periode van tien jaar na de aanvaarding van de werken\" vervangen door de woorden \"artikel 7.4.57 van het Burgerlijk Wetboek dekt, voor elk conformiteitsgebrek dat zich voordoet ten laatste tien jaar vanaf de aanvaarding van het bouwwerk\"."},{"id":"e16","sourceId":"civil-code-book-7-act-2026","passageId":"p-da7fd04b0ab41bd3c847781a","quote":"Inwerkingtreding : 1 september 2027"}],"actor":{"text":"A contractor, architect or other construction service provider subject to the compulsory ten-year liability insurance (art. 5: professional acts on dwellings in Belgium; art. 2: works for which an architect is compulsory), and its insurer.","evidenceIds":["e13","e14"]},"action":{"text":"The compulsory ten-year liability insurance is limited to the solidity, stability and watertightness of the closed structural shell where that endangers the solidity or stability of the dwelling, with the exclusions listed in art. 3.","evidenceIds":["e1"]},"conditions":[{"text":"Cover only where the defect of the closed structural shell endangers the solidity or stability of the dwelling.","evidenceIds":["e1"]}],"exceptions":[{"text":"Excluded (art. 3, 1° to 9°): damage from radioactivity; damage resulting from bodily injury; aesthetic damage; purely immaterial damage; damage visible or known to the insured at provisional acceptance or following directly from faults, defects or non-performance known to it then; damage from non-accidental pollution; extra costs from changes or improvements to the dwelling after a claim; material and immaterial damage below EUR 2,500; damage for which regulations provide financial compensation for victims of terrorist acts. The exclusions of the insurance Act of 4 April 2014 also apply.","evidenceIds":["e2","e3","e4","e5","e6","e7","e8","e9","e10","e11"]}],"timing":[{"text":"Item 9° (terrorism) was added, and in item 2° the words limiting it to exposure to legally prohibited products were deleted, by the Act of 9 May 2019 (art. 23) with effect from 1 July 2018.","evidenceIds":["e12"]},{"text":"The Act of 22 July 2026 inserting Book 7 into the Civil Code (art. 38, in force 1 September 2027) replaces only the words on the liability basis and period in the introductory sentence of art. 3; it does not change the limits and exclusions recorded here (see lk-9ba672dc-336b-4de4-a8d6-77af3888638e). The transitional rule of art. 49 of that Act, written for the provisions of Book 7, is not relevant to the unchanged limits and exclusions.","evidenceIds":["e15","e16"]}],"quantities":[{"text":"Material and immaterial damage below EUR 2,500 is excluded; the amount is linked to the ABEX index, base index of the first half of 2007, applying the index at the time of the claim declaration.","evidenceIds":["e9"]}],"limitations":["Split on 2026-12-16 from lk-3bb1916e-f6cb-46c7-9ea9-18ad0374bda3 (research package rq-e5cfc3b2be2c2fc66be8bf0a6ec27559, passage p-ed06e887faccc786deb35a7d); the liability basis and ten-year period and their amendment from 1 September 2027 are in lk-9ba672dc-336b-4de4-a8d6-77af3888638e.","Source: Justel consolidated Dutch text of the Act of 31 May 2017 (text updated to 21 March 2024; on 9 December 2026 Justel served it byte-identical to the archived copy, last consolidated amending act 2024-02-09/19). Not the Official Gazette text.","The exclusion quotes therefore omit their item numbers and stop at such characters ('de zuivere immateri[ële schade]', 'schade voor dewelke de regelgeving een financi[ële tussenkomst voorziet ten voordele van slachtoffers van terreurdaden]', and item 8° begins 'de materiële en immateriële schade lager dan 2 500 euro' in the original).","Scope: the Act applies to works whose final planning permission was issued after 1 July 2018, with a one-year Breyne Act exception (art. 21, see lk-70808b07). Whether a project falls in scope must be decided by the company, not by Flie. 'Gesloten ruwbouw' is defined in art. 2, 8° (inserted by the Act of 9 May 2019, lk-53074c95). The content of the exclusions of the Act of 4 April 2014 was not researched here.","For Flie: Flie must not decide whether a defect is covered or excluded; it may show the excluded categories as information.","LR5 improvement 2026-12-16: blind Opus initial review run-lr5-opus-w11-1bb0-b found the original combined the unchanged cover limits and exclusions with the 2027 change of the liability basis and period; this successor holds the limits and all nine exclusions (previously partly only in a limitation) with the 2019 amendment marker.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from ten-year-liability-insurance-act-2017 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"relationships":[{"type":"SPLIT_FROM","target":"lk-3bb1916e-f6cb-46c7-9ea9-18ad0374bda3","evidenceIds":["e1","e4","e6","e9"],"note":"Atomic successor for the cover limits and exclusions of art. 3 of the compound original."}]}
```

## lk-0e7bd236-9ef8-4412-b086-0ee2765d4a12

- inputSha256: `c6eeab71ade0b893ac253c1ae7edb14ebafae206dd5b1c7a361f428a74783779`
- dependencyDigests: `{}`
- passages: construction-liability-insurance-act-2019/p-70697d083d4a9c116082506a (cited), construction-liability-insurance-act-2019/p-c893744171e5782bdb819d14 (cited), construction-liability-insurance-act-2019/p-1f7017abbd18c125a0c5a22c (context), construction-liability-insurance-act-2019/p-7c49996d36bcd2c6bee63f4d (context), construction-liability-insurance-act-2019/p-dcd339282cd53a018258d208 (context), construction-liability-insurance-act-2019/p-a04e18598b0c42384496a347 (cited), construction-liability-insurance-act-2019/p-9b8a1f94c3eaeebbcd536811 (context), civil-code-book-7-act-2026/p-ca60cab7189bb50d0496d2fe (context), civil-code-book-7-act-2026/p-ae98c82f9a537068d0a700de (cited), civil-code-book-7-act-2026/p-51027582bc5fd5cd18d441bc (context), civil-code-book-7-act-2026/p-7185c63506fb839b07bfd8b0 (context), civil-code-book-7-act-2026/p-9b050d20d4c883a5b70e6267 (cited), civil-code-book-7-act-2026/p-a1b1b703e0b194d9db44abbe (cited), civil-code-book-7-act-2026/p-5b6ea5b8f1133c3afcd8e3f1 (context), construction-liability-insurance-act-2019/p-3d8df315747e68dff943852c (context), construction-liability-insurance-act-2019/p-54add0896745b3da1b0c415a (cited), construction-liability-insurance-act-2019/p-9c9e201c318f601601bbba94 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-0e7bd236-9ef8-4412-b086-0ee2765d4a12","kind":"obligation","title":"Professional liability insurance for construction intellectual services","jurisdiction":"BE","regulatoryIds":["REG-4e0f2326-13fa-43e4-9c47-686b9783b0a4"],"evidence":[{"id":"e1","sourceId":"construction-liability-insurance-act-2019","passageId":"p-c893744171e5782bdb819d14","quote":"Elke architect, landmeter-expert, veiligheids- en gezondheidscoördinator of andere dienstverlener in de bouwsector"},{"id":"e2","sourceId":"construction-liability-insurance-act-2019","passageId":"p-c893744171e5782bdb819d14","quote":"met uitzondering van de tienjarige aansprakelijkheid bedoeld in de artikelen 1792 en 2270 van het Burgerlijk Wetboek"},{"id":"e3","sourceId":"construction-liability-insurance-act-2019","passageId":"p-c893744171e5782bdb819d14","quote":"wegens de intellectuele prestaties die zij beroepshalve stellen of de intellectuele prestaties van hun aangestelden, is verplicht gedekt door een verzekering."},{"id":"e4","sourceId":"construction-liability-insurance-act-2019","passageId":"p-70697d083d4a9c116082506a","quote":"voor zover zijn activiteit betrekking heeft op geleverde intellectuele prestaties in het kader van onroerende werken uitgevoerd in Belgi"},{"id":"e5","sourceId":"construction-liability-insurance-act-2019","passageId":"p-70697d083d4a9c116082506a","quote":"andere dienstverleners in de bouwsector: elke natuurlijke persoon of rechtspersoon, andere dan bouwpromotoren, die voor rekening van een derde en mits rechtstreekse of onrechtstreekse vergoeding zich ertoe verbindt, in volledige onafhankelijkheid, doch zonder vertegenwoordigingsbevoegdheid, hoofdzakelijk immateri"},{"id":"e6","sourceId":"construction-liability-insurance-act-2019","passageId":"p-70697d083d4a9c116082506a","quote":"onder prestaties voor rekening van derden vallen niet de prestaties die door de onderneming of de leden van een tijdelijke handelsvennootschap voor rekening van de onderneming zelf, een onderneming van de groep"},{"id":"e7","sourceId":"construction-liability-insurance-act-2019","passageId":"p-a04e18598b0c42384496a347","quote":"In afwijking van artikel 3 is de architect, de landmeter-expert, de veiligheids- en gezondheidsco"},{"id":"e8","sourceId":"civil-code-book-7-act-2026","passageId":"p-ae98c82f9a537068d0a700de","quote":"worden de woorden \"de artikelen 1792 en 2270\" vervangen door \"artikel 7.4.57\"."},{"id":"e9","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"Tenzij partijen anders zijn overeengekomen, zijn die bepalingen niet van toepassing en blijven de vorige regels van toepassing:"},{"id":"e10","sourceId":"civil-code-book-7-act-2026","passageId":"p-a1b1b703e0b194d9db44abbe","quote":"Deze wet treedt in werking op de eerste dag van de twaalfde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e11","sourceId":"construction-liability-insurance-act-2019","passageId":"p-54add0896745b3da1b0c415a","quote":"Wet van 22-07-2026 gepubliceerd op 23-09-2026"}],"actor":{"text":"Architect, surveyor-expert or safety and health coordinator as defined in article 2, 1 to 3 (authorised professionals, for intellectual services on immovable works executed in Belgium), or other construction service provider as defined in article 2, 4.","evidenceIds":["e1","e4","e5"]},"action":{"text":"Be covered by insurance for professional intellectual-service liability, apart from the specified ten-year liability.","evidenceIds":["e2","e3"]},"conditions":[{"text":"Liability can arise from professional intellectual services or those of their agents.","evidenceIds":["e3"]},{"text":"For an architect, surveyor-expert or coordinator: the activity concerns intellectual services for immovable works executed in Belgium.","evidenceIds":["e4"]},{"text":"For another construction service provider: not a developer; acts for a third party for direct or indirect remuneration, in full independence and without power of representation, providing mainly immaterial services for immovable works executed in Belgium.","evidenceIds":["e5"]}],"exceptions":[{"text":"Specified ten-year liability is outside this obligation.","evidenceIds":["e2"]},{"text":"Services by a company (or members of a temporary association) for the company itself, a group company or association members are not services for a third party when those members themselves carry out the construction works concerned; the King may exclude certain professions of the article 2, 4 category (no such decree archived).","evidenceIds":["e6"]},{"text":"Article 9 derogates from article 3 for a professional acting as an official of a public authority or dependent body whose liability that authority or body covers (lk-953caae6-39e6-4933-a536-a3f703db20ad).","evidenceIds":["e7"]}],"timing":[{"text":"The excluded ten-year liability is cited as Civil Code articles 1792 and 2270 until the Act of 22 July 2026 takes effect; its article 40 then replaces that reference by Civil Code article 7.4.57. The Act was published on 23 September 2026 and takes effect on the first day of the twelfth month after publication (1 September 2027 by that rule); under its article 49 the previous rules continue, unless the parties agree otherwise, for juridical acts and facts before that date and their future effects.","evidenceIds":["e2","e8","e9","e10","e11"]}],"limitations":["Verify article 2 definitions, current consolidation, implementing measures and separate ten-year insurance regime; ordinary execution contractors are not automatically within this intellectual-services regime.","Partial package research; empty claim arrays do not establish absence of conditions or exceptions. No executable rule.","LR5 improvement 2026-12-16: actor, conditions and exceptions now bind the article 2, 1 to 4 definitions and the article 2, 4 in-house exclusion, and link the article 9 derogation for public officials. Article 3, second paragraph (three-year run-off cover) and third paragraph (the employer insures an employee who performs these functions, except in article 9 cases, or uses an article 8 global policy) are separate rules not stated here. Sources: two blind Opus initial reviews run-lr5-opus-w7-ffc1-a and -b (package lp-ffc1448fd17d8fe4be271e22); GPT-6.2 review chatgpt-p1002-20261214 (findings f1, f2).","LR5 improvement 2026-12-16: added the future change of the ten-year liability cross-reference (Act of 22 July 2026, arts. 40, 49 and 50, archived as civil-code-book-7-act-2026). The archived consolidation of the Act of 9 May 2019 is updated only to 21 March 2024 and does not yet show the amended wording; the commencement date 1 September 2027 is computed from article 50, first paragraph, and the publication date in the Justel amendment list, not read from a consolidated text.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from construction-liability-insurance-act-2019 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-0ffcc0dc-3590-432a-ba7c-a409b4974031

- inputSha256: `000227be7e88be616a2c2dbe78431dabab50754cff407066eb675c53d2d6e5cf`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-ba26a39cd2bad151751ca144 (context), fps-employment-posting-sheet-pc124-en/p-26408cc76ead80c6c0ca28d1 (cited), fps-employment-posting-sheet-pc124-en/p-83a96805d70870efa39b588b (cited), fps-employment-posting-sheet-pc124-en/p-580b3607063b82a16b0b9547 (cited), fps-employment-posting-sheet-pc124-en/p-d462fa77aca15a4ce58f3444 (cited), fps-employment-posting-sheet-pc124-en/p-ebd8c5efc7ba1245654f3f0d (context), fps-employment-posting-sheet-pc124-fr/p-deae41a2d0d4ff9a29aada56 (context), fps-employment-posting-sheet-pc124-fr/p-4d789a9db4cc7ab79bd51a0e (cited), fps-employment-posting-sheet-pc124-fr/p-af1d38ee3476adf2f2d975c0 (cited), fps-employment-posting-sheet-pc124-fr/p-362dec85df35164842c49474 (context), fps-employment-posting-sheet-pc124-fr/p-cf20268c4056e2aee410f6e6 (cited), fps-employment-posting-sheet-pc124-fr/p-6648878b7afda4d1a5ef49ba (context), fps-employment-posting-sheet-pc124-nl/p-b5788a289d4fb633c7acb44b (context), fps-employment-posting-sheet-pc124-nl/p-cb40e55580f8dc3c7d7c1be3 (cited), fps-employment-posting-sheet-pc124-nl/p-c41695dea23aeea4ad0d6101 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-5a5776d92f1fffe336215e5b (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-3fe03841ddcede5f989af9e3 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-1ff947e94d116ec1264d4bcc (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-98289d18cea630c10b4f5fc9 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-f2508cdd54ddf66605b8e6a5 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-882fa18d3cbeb63fe9f2c651 (cited), pc124-cao-2011-10-13-conditions/p-3f85f47c66c24b91a7a0b6b2 (context), pc124-cao-2011-10-13-conditions/p-7c4296cc60e5c5d07cb8d749 (cited), pc124-cao-2011-10-13-conditions/p-277fe6d490c8b20243106362 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-ae0c654c1f1a29d990439f52 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-aad22f4b428cc007967513b0 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-903b1e9eb15ce8d0a59f77f6 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-99bd15ab06a6e7227a7487f4 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-07dc62f8c19c9365ba773406 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-29b88c4a09599f34b1290995 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-3a06133e552139c674bdb00f (context), pc124-wage-supplements-cao-binding-2015-04-10/p-4e02ea4cd78163852cdb8e4c (context), pc124-wage-supplements-cao-binding-2015-04-10/p-d7fb04535dfe3b853a1fb17b (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-fd58d9118fc006509f5857f0 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-6606ba3411b9e510e733ee83 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-6c0f9d22cc19a38477e939f5 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-940f9462d4d2f8cce4a7ee82 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-33a8a433b17da8ccb8efe4e3 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-b43fada2203d1ffa2198c653 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-6c08e612312e2041214b4815 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-167b1a9f743ac0ebbba20037 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-66bcf6b3bc44746783360b19 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-e2e8b457c1ae1751f7cca34f (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-7a5ef7877bc1f9e45de50333 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-0ffcc0dc-3590-432a-ba7c-a409b4974031","kind":"financial","title":"PC 124 wage allowances for unhealthy, harmful or difficult work (4% to 300%), only for the time the work is actually performed; combined allowances capped at 50% of normal wage, and items listed in the same article may not be combined (binding text: 2011 art. 24 and, from 1 July 2014, art. 4 of agreement 123049/CO/124; the posting sheet's 'same heading' is guidance)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-26408cc76ead80c6c0ca28d1","quote":"Art. 3. As for Art.2, the indicated wage allowances are, due to the particular nature of these activities,"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-26408cc76ead80c6c0ca28d1","quote":"• Working with a cutting disk for at least 1 hour uninterruptedly: 10%"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-26408cc76ead80c6c0ca28d1","quote":"• Pouring out bags of cement in the concrete mixer: 12,5%"},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-26408cc76ead80c6c0ca28d1","quote":"• This wage allowance is not applicable to the roofers."},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-26408cc76ead80c6c0ca28d1","quote":"• Digging wells and tunnels with the pick hammer: 25%"},{"id":"e6","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-83a96805d70870efa39b588b","quote":"• Tarring of cesspools, inside work with cement gum: 100%"},{"id":"e7","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-83a96805d70870efa39b588b","quote":"• Proceedings of blue collar workers entrusted with work of effective roofing: 4%"},{"id":"e8","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-83a96805d70870efa39b588b","quote":"• Handling a concrete breaker, the mechanical pile driver or the pneumatic hammer: 10%"},{"id":"e9","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-d462fa77aca15a4ce58f3444","quote":"Art. 4. In certain cases, the wage allowances referred to by the Articles 2 and 3 may be merged."},{"id":"e10","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-d462fa77aca15a4ce58f3444","quote":"Merging the allowances is however not possible for the activities mentioned in the same section."},{"id":"e11","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-d462fa77aca15a4ce58f3444","quote":"Moreover, merging of the wage allowances may not lead to a total amount that exceeds 50% of the"},{"id":"e12","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-4d789a9db4cc7ab79bd51a0e","quote":"• Travail à la disqueuse si le travail est fait de manière continue pendant au moins 1 heure"},{"id":"e13","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-af1d38ee3476adf2f2d975c0","quote":"• Goudronnage de fosses d’aisance ; travail au cement-gum à l'intérieur : 100%"},{"id":"e14","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-4d789a9db4cc7ab79bd51a0e","quote":"sont réellement effectués."},{"id":"e15","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-cf20268c4056e2aee410f6e6","quote":"Toutefois, le cumul des suppléments n'est pas possible entre les travaux énumérés dans un même"},{"id":"e16","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-83a96805d70870efa39b588b","quote":"• Operating a pneumatic rotary hammer or concrete breaker of at least 15 kilos: 15%"},{"id":"e17","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-580b3607063b82a16b0b9547","quote":"• Working with a thermal lance:"},{"id":"e18","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-580b3607063b82a16b0b9547","quote":"o 2,501 to 3,000 g / cm ²: 300%"},{"id":"e19","sourceId":"fps-employment-posting-sheet-pc124-nl","passageId":"p-cb40e55580f8dc3c7d7c1be3","quote":"Het samenvoegen van de bijslagen is evenwel niet mogelijk voor de in dezelfde rubriek vermelde"},{"id":"e20","sourceId":"fps-employment-posting-sheet-pc124-nl","passageId":"p-cb40e55580f8dc3c7d7c1be3","quote":"50% van het normale loon overschrijdt."},{"id":"e21","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-3fe03841ddcede5f989af9e3","quote":"Het samenvoegen van de bijslagen is evenwel niet mogelijk voor de in eenzelfde artikel vermelde werken. Bovendien mag de samenvoeging van de loonbijslagen niet leiden tot een totaal bedrag dat 50 pct. van het normale loon overschrijdt."},{"id":"e22","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-3fe03841ddcede5f989af9e3","quote":"Art. 24. In bepaalde gevallen kan men de loonbijslagen bepaald bij de artikelen 22 en 23 samenvoegen."},{"id":"e23","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-f2508cdd54ddf66605b8e6a5","quote":"Art. 23. Zoals voor artikel 22 zijn de aangegeven loonbijslagen wegens de bijzondere aard van deze werken alleen maar verschuldigd voor de tijd waarin bedoelde werken worden uitgevoerd.\nA. Lijst der ongezonde werken"},{"id":"e24","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-882fa18d3cbeb63fe9f2c651","quote":"B. Lijst der hinderlijke of lastige werken"},{"id":"e25","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-7c4296cc60e5c5d07cb8d749","quote":"sible entre les travaux énumérés dans un même arti-"},{"id":"e26","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-d462fa77aca15a4ce58f3444","quote":"This CLA comes into effect on 1 July 2014 and is concluded for an indefinite period"},{"id":"e27","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-aad22f4b428cc007967513b0","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e28","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-aad22f4b428cc007967513b0","quote":"wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,"},{"id":"e29","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-aad22f4b428cc007967513b0","quote":"de loontoeslagen (1)"},{"id":"e30","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-99bd15ab06a6e7227a7487f4","quote":"MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD 24699"},{"id":"e31","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-29b88c4a09599f34b1290995","quote":"onder het nummer 123049/CO/124)"},{"id":"e32","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-d7fb04535dfe3b853a1fb17b","quote":"1 juli 2014 en vervangt de hoofdstukken X, XII en XIII van de collectieve"},{"id":"e33","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-d7fb04535dfe3b853a1fb17b","quote":"Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat"},{"id":"e34","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e35","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e36","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6c0f9d22cc19a38477e939f5","quote":"Art. 4. Dans certains cas les suppléments de salaires prévus aux Art. 4. In bepaalde gevallen kan men de loonbijslagen bepaald bij de"},{"id":"e37","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6c0f9d22cc19a38477e939f5","quote":"articles 2 et 3 peuvent être cumulés. artikelen 2 en 3 samenvoegen."},{"id":"e38","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6c0f9d22cc19a38477e939f5","quote":"Toutefois, le cumul des suppléments n’est pas possible entre les Het samenvoegen van de bijslagen is evenwel niet mogelijk voor de"},{"id":"e39","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6c0f9d22cc19a38477e939f5","quote":"travaux énumérés dans un même article. De plus, le cumul ne peut in eenzelfde artikel vermelde werken. Bovendien mag de samenvoe-"},{"id":"e40","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6c0f9d22cc19a38477e939f5","quote":"conduire à un supplément de salaire total supérieur à 50 p.c. du salaire ging van de loonbijslagen niet leiden tot een totaal bedrag dat 50 pct."},{"id":"e41","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6c0f9d22cc19a38477e939f5","quote":"normal. van het normale loon overschrijdt."},{"id":"e42","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6c0f9d22cc19a38477e939f5","quote":"Comme pour les articles 2 et 3, c’est en raison de la nature spéciale de Net als bij de artikelen 2 en 3 zijn deze loonbijslagen, wegens de"},{"id":"e43","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6c0f9d22cc19a38477e939f5","quote":"dus pour le temps pendant lequel les travaux en cause sont réellement waarin bedoelde werken inderdaad worden uitgevoerd."},{"id":"e44","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-33a8a433b17da8ccb8efe4e3","quote":"Art. 2. Sans préjudice des dispositions impératives du Règlement Art. 2. Onverminderd de dwingende bepalingen van het Algemeen"},{"id":"e45","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-167b1a9f743ac0ebbba20037","quote":"II. Travaux insalubres, incommodes ou pénibles II. Ongezonde, hinderlijke of lastige werken"},{"id":"e46","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-66bcf6b3bc44746783360b19","quote":"Art. 3. Comme pour l’article 2, c’est en raison de la nature spéciale Art. 3. Zoals voor artikel 2 zijn de aangegeven loonbijslagen wegens"},{"id":"e47","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-66bcf6b3bc44746783360b19","quote":"A. Liste des travaux insalubres A. Lijst der ongezonde werken"},{"id":"e48","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-7a5ef7877bc1f9e45de50333","quote":"B. Liste des travaux incommodes ou pénibles B. Lijst der hinderlijke of lastige werken"},{"id":"e49","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-66bcf6b3bc44746783360b19","quote":"pendant au moins 1 heure d’affilée ......................................................... 10 broken wordt gewerkt ............................................................................... 10"},{"id":"e50","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-66bcf6b3bc44746783360b19","quote":"Vidage des sacs de ciment dans la bétonnière ............................... 12,5 Het uitgieten van zakken cement in de betonmolen .................... 12,5"},{"id":"e51","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-e2e8b457c1ae1751f7cca34f","quote":"façonnage des bois ainsi traités ............................................................... 15 en/of bewerking van het aldus behandelde hout ................................... 15"},{"id":"e52","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-e2e8b457c1ae1751f7cca34f","quote":"Travaux de creusage au marteau-pic de puits ou tunnels .............. 25 Graven van putten en tunnels met de kaphamer ............................ 25"},{"id":"e53","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-e2e8b457c1ae1751f7cca34f","quote":"émanations nocives; travail au cement-gum à l’extérieur .................. 50 het buitenwerk met het cementgum ....................................................... 50"},{"id":"e54","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-7a5ef7877bc1f9e45de50333","quote":"Goudronnage de fosses d’aisance; travail au cement-gum à l’inté- Het teren van beerputten, het binnenwerk met het cement-"},{"id":"e55","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-7a5ef7877bc1f9e45de50333","quote":"rieur ............................................................................................................. 100 gum ............................................................................................................ 100"},{"id":"e56","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-e2e8b457c1ae1751f7cca34f","quote":"Ce supplément de salaire n’est pas applicable aux ouvriers- Deze loonbijslag is niet toepasselijk op de dakdekkers."},{"id":"e57","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-7a5ef7877bc1f9e45de50333","quote":"Travail des ouvriers calorifugeurs employant l’ouate de verre en Werk van de kalorifugeurs wanneer zij los glaswol gebruiken ...... 5"},{"id":"e58","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-7a5ef7877bc1f9e45de50333","quote":"Maniement du brise-béton, de la dame mécanique ou du marteau Het hanteren van de betonbreker, het mechanische heiblok of de"},{"id":"e59","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-7a5ef7877bc1f9e45de50333","quote":"pneumatique ................................................................................................ 10 pneumatische hamer .................................................................................. 10"},{"id":"e60","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-7a5ef7877bc1f9e45de50333","quote":"Soufflage des joints de pavage par air comprimé ............................ 10 Uitblazen van bestratingsvoegen met samengeperste lucht ......... 10"},{"id":"e61","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-7a5ef7877bc1f9e45de50333","quote":"Travail à la lance thermique : Werken met een thermische lans :"},{"id":"e62","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-7a5ef7877bc1f9e45de50333","quote":"- à l’air libre ............................................................................................. 25 - buiten ...................................................................................................... 25"},{"id":"e63","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6606ba3411b9e510e733ee83","quote":"- à l’intérieur ............................................................................................ 50 - binnen ..................................................................................................... 50"},{"id":"e64","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-7a5ef7877bc1f9e45de50333","quote":"Travaux des ouvriers chargés effectivement des travaux de couver- Werkzaamheden van arbeiders belast met werken van effectieve"},{"id":"e65","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-7a5ef7877bc1f9e45de50333","quote":"ture .................................................................................................................. 4 dakbedekking ................................................................................................ 4"},{"id":"e66","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-7a5ef7877bc1f9e45de50333","quote":"Maniement du marteau pneumatique perforateur ou brise béton d’au Bedienen van een pneumatische boorhamer of betonbreker van"},{"id":"e67","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-7a5ef7877bc1f9e45de50333","quote":"moins 15 kilos .............................................................................................. 15 minstens 15 kilo .......................................................................................... 15"},{"id":"e68","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-7a5ef7877bc1f9e45de50333","quote":"Travaux de pavage ................................................................................. 10 Bestratingwerken .................................................................................... 10"},{"id":"e69","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6606ba3411b9e510e733ee83","quote":"Travail dans l’air comprimé : Werken in samengeperste lucht :"},{"id":"e70","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6606ba3411b9e510e733ee83","quote":"- 0 à 1 250 g/cm .................................................................................... 50 - 0 tot 1 250 g/cm2 .................................................................................. 50"},{"id":"e71","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6606ba3411b9e510e733ee83","quote":"- 2 501 à 3 000 g/cm ........................................................................... 300 - 2 501 tot 3 000 g/cm2 ......................................................................... 300"}],"actor":{"text":"Employer of PC 124 manual workers performing listed unhealthy, harmful or difficult work.","evidenceIds":["e1"]},"action":{"text":"Must pay the listed percentage allowance only for the time during which the work is actually performed.","evidenceIds":["e1","e14","e42","e43"]},"conditions":[{"text":"Examples: gas or arc cutting on painted/galvanised metal, spray painting, sandblasting, hot bitumen spraying, cutting disk for at least 1 hour continuously (10%); emptying cement bags into the mixer, loose cement exposure, heavy stucco scraping (12.5%); wood impregnation (15%, not for roofers); boiler repair, pick-hammer well and tunnel digging, tunnels in operation, serious exposure to decomposing matter, fire, water, radiation, gases, acids or dust in closed rooms (25%); old cesspools, industrial ovens, outside cement-gum work (50%); tarring cesspools, inside cement-gum (100%); effective roofing (4%); loose glass wool insulation (5%); concrete breaker or pneumatic hammer (10%; 15% for 15 kg or more); paving, joint blowing, road asphalt (10%); lime soil stabilisation, thermal lance outside (25%), inside (50%); compressed-air work 50% to 300% by pressure, with required shift patterns. These rows are binding as art. 3 A (unhealthy works) and B (troublesome or arduous works) of agreement 123049/CO/124 (2011 Art. 23), quoted here from the Gazette annex for the items listed; the full binding rows are in lk-47eacb02-0a9b-47d5-b6bf-b8ae66dcef11 (list A), lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64 and lk-4126323b-c74e-4de9-aa44-f19ca53a404e (list B). The sheet's list is guidance.","evidenceIds":["e2","e3","e4","e5","e6","e7","e8","e12","e13","e16","e17","e18","e47","e49","e50","e51","e52","e53","e54","e55","e56","e48","e57","e58","e59","e60","e61","e62","e63","e64","e65","e66","e67","e68","e69","e70","e71"]}],"timing":[{"text":"The posting sheet places these allowances under the agreement of 12 June 2014 (123049/CO/124), in force 1 July 2014 for an indefinite period. The binding text confirms it: art. 8 of that agreement puts it in force on 1 July 2014 for an indefinite period and replaces chapters X, XII and XIII of the agreement of 13 October 2011 (royal decree of 20 September 2012), whose arts. 23-24 carried the same lists and cumulation rule before. The agreement was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 6 May 2015, second edition); under art. 32 of the Act of 5 December 1968 the decree takes effect from the agreement's entry into force but never more than one year before its publication, so from 1 July 2014.","evidenceIds":["e26","e22","e27","e28","e29","e30","e31","e32","e33","e34","e35"]}],"quantities":[{"text":"Allowances may be combined in some cases, but the total may not exceed 50% of the normal wage. Which items may not be combined: the binding text says works listed in the same article. Art. 24 of the agreement of 13 October 2011 (made binding by royal decree of 20 September 2012), until 30 June 2014, and art. 4 of the agreement of 12 June 2014 (123049/CO/124, made binding by royal decree of 10 April 2015), from 1 July 2014, both read 'in eenzelfde artikel' (deposited French text 'dans un même article'). In both, one article holds the list of works causing feelings of insecurity (art. 22, now art. 2) and another holds both list A (unhealthy) and list B (troublesome or arduous) (art. 23, now art. 3), so under the binding text an item of list A cannot be combined with an item of list B, while an item of the first list can in some cases be combined with an item of list A or B. The posting sheet (guidance) renders the bar as EN 'same section' and NL 'in dezelfde rubriek' (same heading), FR 'même article'; read as 'same heading', an item of list A could be combined with one of list B. The binding instrument in force is the default (D-047877e9): 'same article'. The sheet's wording is guidance and does not change it.","evidenceIds":["e9","e10","e11","e15","e19","e20","e21","e22","e23","e24","e25","e36","e37","e38","e39","e40","e41","e44","e45","e46","e47","e48"]}],"limitations":["Research packages rq-0853f8fa53cce28e580ed95798aeb8c8, rq-45a441b61022837d9bd4a1968a2d0d57 (batch P1-034). Passages cited as surrounding context or as the parallel language version, outside these packages: p-cf20268c4056e2aee410f6e6.","Source: FPS Employment (FOD WASO) posting information sheet for joint committee 124, English version (latest modification 13/10/2026) and FPS Employment (SPF ETCS) posting information sheet for joint committee 124, French version (dernière adaptation 13/10/2026). Official guidance (INSTRUCTION), not law: it summarises collective labour agreements (CLAs) and royal decrees of joint committee 124. Check the underlying CLA text, the royal decree declaring it generally binding, its Gazette publication and later amendments before relying on this reading.","Special-work allowances CLA of 13 October 2011 (106851) and the later CLA of 12 June 2014 (123049) as summarised on the sheet (the sheet places a validity line \"1 July 2014\" at the end of the section).","Language difference: EN \"same section\", FR \"même article\" for the bar on combining. Compressed-air and thermal-lance items are in EN passage p-83a96805d70870efa39b588b and the passage after it (context). The list is summarised; read the passages before mapping any task.","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions.","Second-reader check 2026-12-08: the title said \"4% to 100%\", but the list on the sheet goes up to 300% (compressed-air work at 2,501 to 3,000 g/cm²; 200% at 2,001 to 2,500 g/cm²), so the title now reads \"4% to 300%\". The thermal-lance and compressed-air items in the examples had no cited quote; two quotes from EN passage p-580b3607063b82a16b0b9547 were added (e17, e18). How the 50% cap on combined allowances relates to single allowances above 50% is not stated on the sheet.","[Conclusion on the bar on combining withdrawn by the LR5 improvement of 2026-12-11; text kept for history.] Update 2026-12-10: the Dutch posting sheet (fps-employment-posting-sheet-pc124-nl, art. 4, passage p-cb40e55580f8dc3c7d7c1be3) is now archived and was read. It settles the EN/FR difference on the bar on combining: the Dutch text says 'in dezelfde rubriek' (the same heading of the list), as the English 'same section' does; the French 'même article' is the looser rendering, since all items of a list fall under one article (art. 2 or art. 3). The 50% cap reads the same in Dutch. The Dutch list also has the same percentages, from 4% (roofing) to 300% (compressed air at 2,501 to 3,000 g/cm²). Still open: how the 50% cap relates to single allowances above 50%; the deposited agreement and its binding decree were not read in this update.","[Superseded by the LR5 improvement of 2026-12-11 (second): the binding text of agreement 123049/CO/124 is now archived and sets the default; text kept for history.] LR5 improvement 2026-12-11: the posting sheet is guidance and cannot settle the bar on combining. The archived binding text (agreement of 13 October 2011, art. 24, made binding by royal decree of 20 September 2012, passage p-3fe03841ddcede5f989af9e3; deposited bilingual text p-7c4296cc60e5c5d07cb8d749) reads 'in eenzelfde artikel' / 'dans un même article' in both languages, whereas the Dutch and English sheet say 'rubriek' / 'section'. The current agreement of 12 June 2014 (123049/CO/124) and its binding decree are not archived, so the current wording is unknown; both readings are kept and no default is set. If Flie's behaviour depends on this point, it belongs once in the open-question register (D-047877e9) with both readings; this improvement did not edit the register. The art. 23 lists A and B of the 2011 binding text, as read, show the same items and percentages as the sheet's art. 3; an item-by-item comparison of the whole list was not made.","[The statement that no open question is needed and that the registers were not edited is withdrawn by the LR5 improvement of 2026-12-11 (re-review): the difference is recorded as row 67 of Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d; the rest stands; text kept for history.] LR5 improvement 2026-12-11: (second) agreement 123049/CO/124 and its binding royal decree of 10 April 2015 (pc124-wage-supplements-cao-binding-2015-04-10, Gazette of 6 May 2015, second edition, pp. 24699-24703) are now archived and were read. The sheet's attribution and date are confirmed: art. 8 puts the agreement in force on 1 July 2014 for an indefinite period and replaces chapters X, XII and XIII of the 2011 agreement; its art. 3 has lists A and B with the same items and percentages as the sheet's art. 3 (item-by-item comparison with the binding rows quoted in lk-47eacb02-0a9b-47d5-b6bf-b8ae66dcef11, lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64 and lk-4126323b-c74e-4de9-aa44-f19ca53a404e, which are not repeated here). Its art. 4 bars combining works 'in eenzelfde artikel' / 'dans un même article', like the 2011 art. 24, so the binding text in force now settles the question the earlier improvement left open: the default is 'same article' (lists A and B, both in art. 3, cannot be combined with each other). The Dutch and English sheet ('rubriek', 'section') differ from the binding text; that is guidance departing from the instrument, not a conflict between legal instruments, so no open question is needed for it under D-047877e9; the registers were not edited. Still open: the text caps only the combined total at 50% and does not address single allowances above 50% (for example compressed air or cement-gum work), which stand as listed. Title, timing and quantity were corrected and legalValidity added (schema 1.2.0). The effective date under art. 32 of the Act of 5 December 1968 is this reader's application.","LR5 improvement 2026-12-11 (re-review of package lp-3d277fcbb4253fbde9776d6a): under D-047877e9-2593-41f5-8123-bc55b8264a28 the difference between the binding text ('in eenzelfde artikel' / 'dans un même article', 2011 Art. 24 and art. 4 of agreement 123049/CO/124) and the posting sheet ('in dezelfde rubriek', 'same section'; guidance) is recorded once as row 67 of the open-question register entry Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d (docs/open-questions-details.md), with both readings and their sources; default: the instrument in force, 'same article'; documentation only while Flie computes no wage supplements, company value if built. The example list in the condition now also quotes the binding rows of art. 3 A and B of agreement 123049/CO/124 from the Gazette annex.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2014-07-01","evidenceIds":["e32","e27","e30","e34","e35"],"note":"Entry into force of agreement 123049/CO/124 (art. 8), the agreement the sheet summarises; the same lists and cumulation rule were in arts. 23-24 of the agreement of 13 October 2011 from 1 January 2011."},"applicationUntil":{"status":"OPEN_ENDED","note":"Concluded for an indefinite period (art. 8); no amending or replacing agreement found in the archive; amendments outside the archive were not searched."},"verifiedOn":"2026-12-11"},"lifecycle":{"state":"ACTIVE","reason":"The sheet summarises agreement 123049/CO/124, in force from 1 July 2014 and generally binding by the royal decree of 10 April 2015; the binding text was read and agrees with the record as corrected."}}
```

## lk-184a284d-0122-40b1-b4f1-5dfc6732683f

- inputSha256: `2de325920bcb072987238e208299cb4fe726197b175ff9e94457ace0424d6179`
- dependencyDigests: `{}`
- passages: pc124-travel-cao-2019-binding-2020-09-06/p-b2e31b08ac953248532881dc (context), pc124-travel-cao-2019-binding-2020-09-06/p-2ea7b7bdf00ece43f5a51340 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-a53255fc3d1bd0c39471a5c5 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-8f1e22026bff8b2811e48e85 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-e039303bf87e4359f6a75525 (context), pc124-travel-cao-2019-binding-2020-09-06/p-47a0d51bd5e07fe4c6e6d87e (context), pc124-travel-cao-2019-binding-2020-09-06/p-1e2cfa2094d9c720769c7c00 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-f225974f6fee2172acb7043b (cited), pc124-travel-cao-2019-binding-2020-09-06/p-f0ca026f5264d89acb617943 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-5b840e083428d4c78d360f4c (cited), pc124-travel-cao-2019-binding-2020-09-06/p-49dfe9b21cff230147645817 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-184a284d-0122-40b1-b4f1-5dfc6732683f","kind":"reference","title":"Royal decree of 6 September 2020 (Gazette 7 October 2020) declares generally binding the PC 124 travel-cost CAO of 30 September 2019 (156421/CO/124)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-2ea7b7bdf00ece43f5a51340","quote":"6 SEPTEMBER 2020. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 30 september 2019"},{"id":"e2","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-2ea7b7bdf00ece43f5a51340","quote":"Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comit"},{"id":"e3","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-2ea7b7bdf00ece43f5a51340","quote":"Gelet op het verzoek van het Paritair Comit"},{"id":"e4","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-a53255fc3d1bd0c39471a5c5","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 30 september 2019"},{"id":"e5","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-a53255fc3d1bd0c39471a5c5","quote":"betreffende de tegemoetkoming in de reiskosten."},{"id":"e6","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-8f1e22026bff8b2811e48e85","quote":"(Overeenkomst geregistreerd op 16 januari 2020 onder het nummer 156421/CO/124)"},{"id":"e7","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-1e2cfa2094d9c720769c7c00","quote":"Beeld van het Belgisch Staatsblad (pdf) van 7 oktober 2020"},{"id":"e8","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-f0ca026f5264d89acb617943","quote":"Deze collectieve arbeidsovereenkomst vervangt de collectieve arbeidsovereenkomst van 12 juni 2014"},{"id":"e9","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-5b840e083428d4c78d360f4c","quote":"de bepalingen van artikelen 1 en 10 uitwerking vanaf 1 januari 2019"},{"id":"e10","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-f225974f6fee2172acb7043b","quote":"Art. 12. § 1. Deze collectieve arbeidsovereenkomst treedt in werking op 1 december 2019"},{"id":"e11","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e12","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"The King (royal decree of 6 September 2020, on the request of the Joint Committee for the construction industry, PC 124).","evidenceIds":["e1","e3"]},"action":{"text":"Declares generally binding the PC 124 collective agreement of 30 September 2019 on the contribution to travel costs, reproduced as an annex to the decree.","evidenceIds":["e1","e4","e5"]},"conditions":[{"text":"Adopted under the Act of 5 December 1968 on collective agreements and joint committees, in particular its art. 28, at the request of the joint committee.","evidenceIds":["e2","e3"]}],"timing":[{"text":"Decree dated 6 September 2020; published in the Belgian Official Gazette of 7 October 2020 (Gazette PDF reference on the archived page).","evidenceIds":["e1","e7"]},{"text":"The annexed agreement (registered 16 January 2020, 156421/CO/124) replaces the travel-cost CAO of 12 June 2014; its arts. 1 and 10 take effect from 1 January 2019 (art. 12 §§ 2-3; its general entry into force, 1 December 2019, is in art. 12 § 1, recorded in existing proposition lk-9292201f-6ad0-475f-b1c2-eee0cf0b99a3).","evidenceIds":["e6","e8","e9"]},{"text":"Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but never more than one year before its publication. Published on 7 October 2020, the decree gives the agreement general binding effect from its entry into force on 1 December 2019 (art. 12, § 1), less than one year before publication; arts. 1 and 10, which the agreement makes effective from 1 January 2019 (art. 12, § 3), bind generally only from 7 October 2019.","evidenceIds":["e7","e9","e10","e11","e12"]}],"limitations":["Research package rq-ee324df86c968725d52f71e877e291fd. Assigned passages cited here: p-2ea7b7bdf00ece43f5a51340 (title and preamble), p-a53255fc3d1bd0c39471a5c5 (art. 1), p-8f1e22026bff8b2811e48e85 (art. 2 and annex heading), p-f0ca026f5264d89acb617943 (annex art. 12 § 2) and p-5b840e083428d4c78d360f4c (annex art. 12 § 3); p-1e2cfa2094d9c720769c7c00 (page footer with the Gazette image link) is context.","The substantive annex articles in this package (arts. 2 § 1, 2 § 2, 3, 4, 5 § 1, 5 § 5, 9, 10, 12 § 4) state the same rules already recorded from the deposited CAO (source pc124-cao-2019-09-30-travel) in existing propositions lk-940116fc-c2fe-44fd-b947-c654e43af560 (art. 2), lk-ce83c28d-5293-42c2-acc3-f4278fcfb23c (art. 3), lk-9747ec07-467f-4889-8ef5-66d5a5dcd787 (art. 4), lk-110377b1-8485-4e3d-a7bd-856be708a419 (art. 5 §§ 1-3), lk-4da50b71-aa03-4c62-a61d-d3dfbc2ae778 (art. 5 §§ 5-6), lk-c065dfa8-d7d3-4033-aba4-daff86430744 (art. 9), lk-dc69134c-7ddd-4499-a07d-0bf5ae5fcc5e (art. 10, original text), lk-9292201f-6ad0-475f-b1c2-eee0cf0b99a3 (art. 12 §§ 1-3) and lk-4c0758e1-a6d5-407f-b86e-24cff272902b (art. 12 § 4); the Gazette annex wording was compared with those propositions and no difference in substance was found, so they are not duplicated.","Later amendments: the agreement was amended by the PC 124 CAOs of 26 June 2023 (181686/CO/124, generally binding by royal decree of 1 September 2024, archived as pc124-travel-cao-binding-2024-09-01) and 5 February 2026 (198496/CO/124; no binding royal decree archived). The 2019 table amounts and the 43,000 km mobility-day threshold were changed by those agreements.","A royal decree declaring a joint-committee agreement generally binding under art. 28 of the Act of 5 December 1968 extends its normative provisions to all employers and workers within the committee's scope; that general effect is stated from the Act's mechanism and the decree's wording, and the date from which the binding effect runs follows from art. 32 of the Act (see timing: 1 December 2019; arts. 1 and 10 from 7 October 2019) [corrected LR5 2026-12-11; earlier text: not verified from the Act's text].","The Gazette publication date is taken from the archived page footer; the decree text itself does not state it.","For Flie, this decree is the evidence that the 2019 travel-cost rules (mileage allowances, monthly kilometre detail, mobility day) bind every PC 124 employer, not only members of signatory organisations.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: a timing entry quoting art. 32 of the Act of 5 December 1968 (e11, e12) and art. 12, § 1 of the annexed agreement (e10) was added: the decree, published on 7 October 2020, binds the agreement generally from 1 December 2019; the retroactive effect of arts. 1 and 10 from 1 January 2019 binds generally only from 7 October 2019. The limitation saying the binding date was not verified from the Act was corrected and its double comma removed.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d

- inputSha256: `62aa4acaa83669b406ff9324f21214ba3a9c4c713b3f19fa3fc62512f9232bb4`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-d2868f06c25eb3f900be961d (context), fps-employment-posting-sheet-pc124-en/p-f713545b5b1871805a26fa26 (cited), fps-employment-posting-sheet-pc124-en/p-f7e1aa2f4aacb1961feeb337 (context), pc124-cao-2014-06-12-worker-categories/p-3e7cdf1ddc1ea52ae0cf3913 (context), pc124-cao-2014-06-12-worker-categories/p-f7c24ccf32523a0794b6c081 (cited), pc124-cao-2014-06-12-worker-categories/p-0b3f3f55c4cf977d0fece055 (context), pc124-worker-categories-cao-binding-2015-04-10/p-b99871078c21f47b7dc24b1d (context), pc124-worker-categories-cao-binding-2015-04-10/p-0fc211e347dba439be36ab2a (cited), pc124-worker-categories-cao-binding-2015-04-10/p-4962b864d41cbe12267d8ccc (context), fps-employment-posting-sheet-pc124-en/p-0f121f79560c13055d43ef34 (cited), fps-employment-posting-sheet-pc124-en/p-5de34b6f9f8ab9ab550d87ac (context), pc124-cao-2014-06-12-worker-categories/p-4450e199c96195c8fbfb7918 (context), pc124-cao-2014-06-12-worker-categories/p-217e707b42c30b48cca0c5cc (cited), pc124-worker-categories-cao-binding-2015-04-10/p-56365ba80b77603adfd856eb (context), pc124-worker-categories-cao-binding-2015-04-10/p-643781e84eff6d4a22698310 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-11b8609f9cb61900f1cfb7d0 (context), pc124-worker-categories-cao-binding-2015-04-10/p-f027bc07e4321f64ce4aee15 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-d2909e4e07183525c5114f89 (context), pc124-worker-categories-cao-binding-2015-04-10/p-efaeb3e59ae2406a53feeb19 (context), pc124-worker-categories-cao-binding-2015-04-10/p-e0e0d220b057ce1e1d426af6 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-d5a322884fb004722f7e3360 (context), pc124-worker-categories-cao-binding-2015-04-10/p-84506925f001df52996d2eb0 (context), pc124-worker-categories-cao-binding-2015-04-10/p-24e406a644ff851ff24c1896 (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d","kind":"obligation","title":"PC 124 worker categories (agreement 123570, art. 12): only the employer assesses the degree of professionalism of each worker he employs and sets the corresponding wage on the basis of the scale, binding from 1 July 2014","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-f713545b5b1871805a26fa26","quote":"Art. 12. Only the employer shall assess the degree of professionalism of each worker he employs. The"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-f713545b5b1871805a26fa26","quote":"employer shall also determine the corresponding wages on the basis of the scale of the control"},{"id":"e3","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-f7c24ccf32523a0794b6c081","quote":"Article 12. Il appartient au seul employeur d'appré-"},{"id":"e4","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-0fc211e347dba439be36ab2a","quote":"Art. 12. Alleen de werkgever oordeelt de graad van beroepsbekwaam-"},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-0f121f79560c13055d43ef34","quote":"Art.15. This CLA comes into effect on 1 July 2014 and is concluded for an indefinite period."},{"id":"e6","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-217e707b42c30b48cca0c5cc","quote":"Artikel 15. Deze CAO treedt in werking op 1 juli 2014"},{"id":"e7","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-643781e84eff6d4a22698310","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e8","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-643781e84eff6d4a22698310","quote":"wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,"},{"id":"e9","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-f027bc07e4321f64ce4aee15","quote":"MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD"},{"id":"e10","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-e0e0d220b057ce1e1d426af6","quote":"onder het nummer 123570/CO/124)"},{"id":"e11","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-24e406a644ff851ff24c1896","quote":"1 juli 2014 en vervangt de hoofdstukken III, IV en IX van de collectieve"},{"id":"e12","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e13","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"Employer of PC 124 manual workers.","evidenceIds":["e1","e4"]},"action":{"text":"Only the employer assesses the degree of professionalism of each worker he employs and sets the corresponding wage on the basis of the scale of the agreement.","evidenceIds":["e1","e2","e3","e4"]},"timing":[{"text":"Job classification agreement in effect from 1 July 2014 for an indefinite period.","evidenceIds":["e5","e6"]},{"text":"Binding force: agreement 123570/CO/124 was made generally binding by the royal decree of 10 April 2015 (Gazette of 29 April 2015), which reproduces the agreement as annex, art. 12 included. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication: 123570 therefore binds generally from its start on 1 July 2014 (this reader's application of art. 32).","evidenceIds":["e7","e8","e9","e10","e11","e4","e12","e13"]}],"limitations":["Split from lk-123d339b-82fa-437d-aedb-84ce656e4e37 (improvement of the review package lp-c4307d20e1e561083232f4e0). The original record held the art. 11 task list, art. 11bis and art. 12 of the PC 124 worker-categories agreement as one bundle; it stays unchanged as history and its review binds only that original.","Primary source: the agreement of 12 June 2014 on worker categories (123570/CO/124, source pc124-cao-2014-06-12-worker-categories), made generally binding by the royal decree of 10 April 2015 (Gazette of 29 April 2015, source pc124-worker-categories-cao-binding-2015-04-10, which reproduces the agreement as annex), and, for art. 11bis, the amending agreement 172483/CO/124 and its binding decree of 14 October 2022 (Gazette of 22 December 2022). The FPS Employment posting sheets (guidance, not law) are secondary context only.","Under art. 32 of the Act of 5 December 1968 the effective dates of general binding force are this reader's application of the Act to the dates in the decrees, for the reviewer to confirm. Amendments after 2022 were not searched for. Research proposition only: not legal advice, no executable rule; empty arrays do not establish the absence of further conditions or exceptions.","The record states that the employer alone assesses and sets the wage; it does not state how disputes about the assessment are handled (not addressed in the cited passages).","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"relationships":[{"type":"SPLIT_FROM","target":"lk-123d339b-82fa-437d-aedb-84ce656e4e37","evidenceIds":["e1","e2","e3","e4"],"note":"Atomic successor for the art. 12 competence rule (only the employer assesses professionalism and sets the wage)."}]}
```

## lk-222cc63e-b5b1-454f-8633-1bb0fa5854ce

- inputSha256: `330d763963d7ced380cee7bee655d12ac8ead23705a6b30dc8fbc129adc77d6a`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-b5ba5eeb681e0dfd6db0b8ed (context), fps-employment-posting-sheet-pc124-en/p-17a0e00e2a07c11c2ffd4aa1 (cited), fps-employment-posting-sheet-pc124-en/p-fe51fc7a0168ae2eeca6b039 (cited), fps-employment-posting-sheet-pc124-en/p-be2ae0162b9b289cfe4a7154 (cited), fps-employment-posting-sheet-pc124-fr/p-bd602421f64c118b4668de02 (context), fps-employment-posting-sheet-pc124-fr/p-dbf3cc9ba37838441066c7d4 (cited), fps-employment-posting-sheet-pc124-fr/p-c8f623f83f1d5245a06805c7 (cited), fps-employment-posting-sheet-pc124-fr/p-0cd4f8345d5219d98c80b822 (context), fps-employment-posting-sheet-pc124-en/p-8652a895785e61eacc4b944c (context), pc124-cao-2009-05-14-seniority-bonus/p-65492bb022086b11994603a1 (cited), pc124-cao-2009-05-14-seniority-bonus/p-5fe4f31df8c59cdd3d586dea (context), pc124-cao-2009-05-14-seniority-bonus/p-23f290a7dfdcd896193d8dae (cited), pc124-cao-2009-05-14-seniority-bonus/p-8cf5419b2a4a576b619f69dc (cited), pc124-cao-2009-05-14-seniority-bonus/p-e66941a02872e23117b53828 (cited), pc124-cao-2009-05-14-seniority-bonus/p-30d88404ec1b8f2d002a1faa (cited), pc124-cao-2009-05-14-seniority-bonus/p-8e86ee5cb1c629bb58a47c23 (cited), pc124-cao-2009-05-14-seniority-bonus/p-d7ca0d1a511dd2581bb6583d (cited), pc124-seniority-bonus-cao-binding-2010-04-28/p-4e4723f304745cdb63c1b5b6 (cited), pc124-seniority-bonus-cao-binding-2010-04-28/p-8c0080f7e38e2009273a5b8e (context), pc124-seniority-bonus-cao-binding-2010-04-28/p-d6b4668561f7394a4a660ae8 (context), pc124-seniority-bonus-cao-binding-2010-04-28/p-cf710d441e444ff40c8f27d2 (cited), pc124-seniority-bonus-cao-binding-2010-04-28/p-df33359e71a8302b3ffa7051 (context), pc124-seniority-bonus-cao-binding-2010-04-28/p-0ede01a00cdd76b42b4dc58f (context), pc124-seniority-bonus-cao-binding-2010-04-28/p-b52d1f29ace498d874086b87 (cited), pc124-seniority-bonus-cao-binding-2010-04-28/p-8fb2f6bc016743cc5ebdebc9 (context), pc124-seniority-bonus-cao-binding-2010-04-28/p-7668d6bb12729e12bd0883ad (cited), pc124-seniority-bonus-cao-binding-2010-04-28/p-0b59ab5e154cf147d108ec0d (cited), pc124-seniority-bonus-cao-binding-2010-04-28/p-d513229099e749bcbff60d59 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-222cc63e-b5b1-454f-8633-1bb0fa5854ce","kind":"financial","title":"PC 124 seniority bonus: gross single premium of EUR 500 at 25 years and EUR 700 at 35 years of uninterrupted seniority, paid on the day reached or the next pay day","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-17a0e00e2a07c11c2ffd4aa1","quote":"Art. 2. The blue-collar worker who, as of 1st July 2009, has achieved an uninterrupted period of 25"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-17a0e00e2a07c11c2ffd4aa1","quote":"years of seniority in the same company shall be entitled to a gross single premium of EUR 500."},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-17a0e00e2a07c11c2ffd4aa1","quote":"For this purpose, the blue-collar worker must have worked at least one day during the period of one"},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-17a0e00e2a07c11c2ffd4aa1","quote":"The employer is required to pay the bonus on the day on which the worker acquires his seniority or, at"},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-fe51fc7a0168ae2eeca6b039","quote":"Art. 3. Without prejudice to Article 2, the blue-collar worker achieving, from 1st July 2009 on, an"},{"id":"e6","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-dbf3cc9ba37838441066c7d4","quote":"même entreprise, a droit à une prime unique brute de 500 EUR."},{"id":"e7","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-c8f623f83f1d5245a06805c7","quote":"ininterrompue de 35 ans dans la même entreprise, a droit à une prime unique brute de 700 EUR."},{"id":"e8","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-be2ae0162b9b289cfe4a7154","quote":"Art. 4. The present collective labour agreement is of a suppletive nature."},{"id":"e9","sourceId":"pc124-cao-2009-05-14-seniority-bonus","passageId":"p-65492bb022086b11994603a1","quote":"CAO van 14mei 2009 CCTdu14mei2009"},{"id":"e10","sourceId":"pc124-cao-2009-05-14-seniority-bonus","passageId":"p-23f290a7dfdcd896193d8dae","quote":"malige brutopremie van 500 €. unique brute de 500 €."},{"id":"e11","sourceId":"pc124-cao-2009-05-14-seniority-bonus","passageId":"p-23f290a7dfdcd896193d8dae","quote":"L'ouvrier doit à cet effet avoir travaillé au moins un"},{"id":"e12","sourceId":"pc124-cao-2009-05-14-seniority-bonus","passageId":"p-23f290a7dfdcd896193d8dae","quote":"tard, lors du prochain jour de paie."},{"id":"e13","sourceId":"pc124-cao-2009-05-14-seniority-bonus","passageId":"p-8cf5419b2a4a576b619f69dc","quote":"a droit à une prime unique brute de 700 €."},{"id":"e14","sourceId":"pc124-cao-2009-05-14-seniority-bonus","passageId":"p-e66941a02872e23117b53828","quote":"vail a un caractère supplétif."},{"id":"e15","sourceId":"pc124-cao-2009-05-14-seniority-bonus","passageId":"p-30d88404ec1b8f2d002a1faa","quote":"ne peuvent pas prétendre à la différence entre le"},{"id":"e16","sourceId":"pc124-cao-2009-05-14-seniority-bonus","passageId":"p-8e86ee5cb1c629bb58a47c23","quote":"prétendre à la différence entre le montant tel que"},{"id":"e17","sourceId":"pc124-cao-2009-05-14-seniority-bonus","passageId":"p-d7ca0d1a511dd2581bb6583d","quote":"treedt in werking op 1 juli 2009 en vervangt de CAO"},{"id":"e18","sourceId":"pc124-seniority-bonus-cao-binding-2010-04-28","passageId":"p-4e4723f304745cdb63c1b5b6","quote":"28 APRIL 2010. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e19","sourceId":"pc124-seniority-bonus-cao-binding-2010-04-28","passageId":"p-4e4723f304745cdb63c1b5b6","quote":"wordt verklaard de collectieve arbeidsovereenkomst van 14 mei 2009,"},{"id":"e20","sourceId":"pc124-seniority-bonus-cao-binding-2010-04-28","passageId":"p-4e4723f304745cdb63c1b5b6","quote":"BELGISCH STAATSBLAD — 16.06.2010 — MONITEUR BELGE"},{"id":"e21","sourceId":"pc124-seniority-bonus-cao-binding-2010-04-28","passageId":"p-cf710d441e444ff40c8f27d2","quote":"93291/CO/124)"},{"id":"e22","sourceId":"pc124-seniority-bonus-cao-binding-2010-04-28","passageId":"p-b52d1f29ace498d874086b87","quote":"1 juli 2009 en vervangt de collectieve arbeidsovereenkomst van"},{"id":"e23","sourceId":"pc124-seniority-bonus-cao-binding-2010-04-28","passageId":"p-7668d6bb12729e12bd0883ad","quote":"recht op een éénmalige brutopremie van 500 EUR."},{"id":"e24","sourceId":"pc124-seniority-bonus-cao-binding-2010-04-28","passageId":"p-0b59ab5e154cf147d108ec0d","quote":"ming bereikt, recht op een éénmalige brutopremie van 700 EUR;"},{"id":"e25","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e26","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"Employer of a PC 124 manual worker reaching 25 or 35 years of uninterrupted seniority in the same company from 1 July 2009.","evidenceIds":["e1","e5"]},"action":{"text":"Must pay a gross single premium of EUR 500 (25 years) and EUR 700 (35 years, without prejudice to the 25-year premium).","evidenceIds":["e2","e5","e6","e7","e10","e13"]},"conditions":[{"text":"The worker must have worked at least one day in the year before the day the seniority is reached.","evidenceIds":["e3","e11"]},{"text":"The agreement (art. 4) and the sheet state that the CLA is suppletive; neither explains what that means for companies with their own scheme.","evidenceIds":["e8","e14"]}],"exceptions":[{"text":"Transitional (agreement arts. 5 and 6): workers who already received the seniority bonus for 25 years under the agreements of 2 June 2005 and 21 June 2007, or for 35 years under the agreement of 21 June 2007, or any equivalent advantage, cannot claim the difference between that amount and the amount of art. 2 or art. 3.","evidenceIds":["e15","e16"]}],"timing":[{"text":"Payable on the day the seniority is acquired or at the latest on the next pay day.","evidenceIds":["e4","e12"]},{"text":"The agreement is dated 14 May 2009 (93291/CO/124); it enters into force on 1 July 2009 and replaces the agreement of 21 June 2007 on the seniority bonus.","evidenceIds":["e9","e17"]},{"text":"Binding force: agreement 93291/CO/124 was made generally binding by the royal decree of 28 April 2010 (Gazette of 16 June 2010), which dates the agreement 14 May 2009 and reproduces it as annex with the amounts of EUR 500 and EUR 700. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement starts on 1 July 2009, less than a year before 16 June 2010, so it binds all PC 124 employers and workers from 1 July 2009.","evidenceIds":["e18","e19","e20","e21","e22","e23","e24","e25","e26"]}],"quantities":[{"text":"EUR 500 gross at 25 years; EUR 700 gross at 35 years.","evidenceIds":["e2","e6","e7","e10","e13"]}],"limitations":["Research packages rq-0853f8fa53cce28e580ed95798aeb8c8, rq-45a441b61022837d9bd4a1968a2d0d57 (batch P1-034). Passages cited as surrounding context or as the parallel language version, outside these packages: p-be2ae0162b9b289cfe4a7154.","Source: FPS Employment (FOD WASO) posting information sheet for joint committee 124, English version (latest modification 13/10/2026) and FPS Employment (SPF ETCS) posting information sheet for joint committee 124, French version (dernière adaptation 13/10/2026). Official guidance (INSTRUCTION), not law: it summarises collective labour agreements (CLAs) and royal decrees of joint committee 124. Check the underlying CLA text, the royal decree declaring it generally binding, its Gazette publication and later amendments before relying on this reading.","CLA of 14 May 2009 (93291), in effect from 1 July 2009. The French sheet dates the CLA '19 mai 2009'; that is an error on the sheet, the agreement itself is dated 14 May 2009 in both languages. The agreement and the sheet call the CLA suppletive (art. 4, EN context passage p-be2ae0162b9b289cfe4a7154); what that means for companies with their own scheme is not explained. FR passages p-dbf3cc9ba37838441066c7d4 and p-c8f623f83f1d5245a06805c7 are the assigned parallels.","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions.","Text update 2026-12-08: the deposited text of agreement 93291/CO/124 (pc124-cao-2009-05-14-seniority-bonus, Dutch and French in two columns) is now archived. It settles the date (14 May 2009, not 19 May) and confirms EUR 500 at 25 years, EUR 700 at 35 years, the one-day-worked condition, the payment moment, the suppletive character and the start on 1 July 2009; the transitional arts. 5 and 6 were added as an exception. Still open: the royal decree declaring it binding (28 April 2010, Gazette 16 June 2010, according to the FOD WASO search) is not in the copy and was not read; later agreements amending or replacing 93291 were not searched for, so the amounts are those of 2009.","Update 2026-12-09: the royal decree of 28 April 2010 is now archived as pc124-seniority-bonus-cao-binding-2010-04-28 (Gazette of 16 June 2010, Dutch and French in two columns) and was read. It settles the point left open on 8 December: agreement 93291 is generally binding from 1 July 2009; the decree itself dates the agreement 14 May 2009, which confirms that '19 mai' on the French sheet is an error; the Gazette annex has the same amounts, the one-day-worked condition and art. 4 (suppletive). The effective dates are this reader's application of art. 32 to the dates in the decrees, for the reviewer to confirm. Still open: later agreements amending or replacing 93291 were not searched for, so the amounts are those of 2009; what 'suppletive' means for companies with their own scheme is still not explained.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-23236fa4-f425-4b38-80bf-a78114252b06

- inputSha256: `1bd1c2f46102026a238c5b60e9ed5034df7e157ce86c00cadc9ee9b505cfd4dd`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-a/p-afe74e8e30f4004fb79b57a3 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-638e29f8862107375ff24e08 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-5f7be50f40f1a0ddca275855 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-150b85320014a83cf4898dfc (context), pc124-travel-cao-binding-2015-04-10/p-1cd0f8e16e414ccd4c827a74 (context), pc124-travel-cao-binding-2015-04-10/p-2c36695fa71be414be30c851 (cited), pc124-travel-cao-binding-2015-04-10/p-24ff730dd2565320c7e476ad (context), pc124-travel-cao-binding-2015-04-10/p-3dd5dc2ffa780e7d52e631c4 (cited), pc124-travel-cao-binding-2015-04-10/p-f75dff7ef885f5e110c7999e (context), pc124-travel-cao-binding-2015-04-10/p-4746db85f08f33c27ef4746f (context), pc124-travel-cao-binding-2015-04-10/p-952176e8187fc951aa2fc823 (cited), pc124-travel-cao-binding-2015-04-10/p-67b327980df3f5b98664e477 (context), pc124-travel-cao-binding-2015-04-10/p-299fe52dcba03a63b09da961 (context), pc124-travel-cao-binding-2015-04-10/p-c4cff17a2a082e1f1c296475 (cited), pc124-travel-cao-binding-2015-04-10/p-410d04a0d55473da687e6bcd (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-23236fa4-f425-4b38-80bf-a78114252b06","kind":"obligation","title":"PC 124 employer contribution to commuting costs and mobility allowance","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-638e29f8862107375ff24e08","quote":"De verplaatsingen die de arbeiders moeten doen tussen hun woonplaats en de sociale zetel of de plaats van tewerkstelling dienen te gebeuren op eigen kracht uitgezonderd indien de werkgever voor deze verplaatsingen een voertuig ter beschikking stelt."},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-5f7be50f40f1a0ddca275855","quote":"De werkgever moet tussenkomen in de kosten die de arbeider daarvoor maakt. Deze tussenkomst omvat een terugbetaling van de reiskosten berekend op basis van de tarieven van het spoorwegvervoer wanneer de arbeider zich op eigen kracht verplaatst."},{"id":"e3","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-5f7be50f40f1a0ddca275855","quote":"Ze wordt aangevuld met een mobiliteitsvergoeding die de arbeider eveneens geniet wanneer hij zich verplaatst met een voertuig dat de werkgever ter beschikking stelt."},{"id":"e4","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-5f7be50f40f1a0ddca275855","quote":"genieten de arbeiders van een terugbetaling van de reiskosten zoals hierna bepaald voor de eventuele verplaatsing tussen hun woonplaats en de opstapplaats en van de mobiliteitsvergoeding over het ganse traject."},{"id":"e5","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-5f7be50f40f1a0ddca275855","quote":"Onder opstapplaats wordt verstaan de op ondernemingsniveau afgesproken plaats van waaruit en tot waar de arbeider gebruik maakt van het voertuig dat de werkgever ter beschikking stelt."},{"id":"e6","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-2c36695fa71be414be30c851","quote":"§ 2. De werkgever moet tussenkomen in de kosten die de arbeider"},{"id":"e7","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-2c36695fa71be414be30c851","quote":"De arbeider die zich met de fiets verplaatst ontvangt een fietsvergoe-"},{"id":"e8","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-3dd5dc2ffa780e7d52e631c4","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e9","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-3dd5dc2ffa780e7d52e631c4","quote":"24712 MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD"},{"id":"e10","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-952176e8187fc951aa2fc823","quote":"geregistreerd op 16 september 2014 onder het nummer 123377/CO/124)"},{"id":"e11","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-c4cff17a2a082e1f1c296475","quote":"1 juli 2014 en vervangt hoofdstuk 15 van de collectieve arbeidsovereen-"},{"id":"e12","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e13","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"PC 124 employers of workers commuting between home and the registered office or place of work.","evidenceIds":["e1","e2"]},"action":{"text":"Must contribute to commuting costs: reimbursement of travel costs based on rail tariffs when the worker travels by own means, plus a mobility allowance, which is also due when travelling in an employer-provided vehicle.","evidenceIds":["e2","e3"]},"conditions":[{"text":"Workers travel by their own means unless the employer provides a vehicle.","evidenceIds":["e1"]},{"text":"With an employer vehicle, travel-cost reimbursement covers home to pick-up point, and the mobility allowance covers the whole trajectory; the pick-up point is agreed at company level.","evidenceIds":["e4","e5"]}],"timing":[{"text":"Art. 30 of the agreement of 13 October 2011 (chapter XV) applied until 30 June 2014. From 1 July 2014 art. 11 of the PC 124 agreement of 12 June 2014 on travel costs (123377/CO/124) replaces chapter 15 of the 2011 agreement, and art. 2 of the 2014 agreement repeats the employer contribution (rail-tariff based reimbursement plus mobility allowance, also with an employer vehicle, and the pick-up point rule) and adds that a worker travelling by bicycle receives a bicycle allowance instead of both. That agreement was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 6 May 2015, second edition), which reproduces it with its scales as its annex; under art. 32 of the Act of 5 December 1968 the decree takes effect from the agreement's entry into force but never more than one year before its publication, so from 1 July 2014.","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e13"]}],"limitations":["Archived Belgisch Staatsblad text of the royal decree of 20 September 2012 making binding the PC 124 collective agreement of 13 October 2011 on working conditions (in force 1 January 2011, indefinite duration per Art. 35). Chapter XV (art. 30 and annexes 1 to 4) was replaced from 1 July 2014 by the travel agreement of 12 June 2014 (see timing), itself replaced from 1 December 2019.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule.","Second-reader check 2026-12-08: the stale limitation was completed. The archive shows that chapter 15 of this agreement (art. 30 and the scales in annexes 1 to 4) was replaced from 1 July 2014 by the PC 124 agreement of 12 June 2014 on travel costs (pc124-cao-2014-06-12-travel-costs, 123377/CO/124, art. 11), which was itself replaced by the agreement of 30 September 2019 (pc124-cao-2019-09-30-travel, art. 12, § 2; amended in 2023 and 2026). This proposition therefore records the 2011 wording and amounts as history only; the rule and amounts in force must be read from the later agreements and were not compared in this check.","Follow-up 2026-12-09: historical text only; do not use as the current rule. The current rule is art. 2 of the PC 124 travel agreement of 30 September 2019 (pc124-cao-2019-09-30-travel): lk-940116fc-c2fe-44fd-b947-c654e43af560; the mobility allowance itself is in lk-110377b1-8485-4e3d-a7bd-856be708a419, the bicycle allowance that replaces both in lk-1983b488-67dc-458e-af80-61a4e74a59df. Travel: the agreement of 12 June 2014 (123377/CO/124; made generally binding by the royal decree of 10 April 2015, Gazette of 6 May 2015, now archived as pc124-travel-cao-binding-2015-04-10) was replaced from 1 December 2019 by the agreement of 30 September 2019 (156421/CO/124), generally binding by the archived royal decree of 6 September 2020 (lk-184a284d-0122-40b1-b4f1-5dfc6732683f); it was amended by the agreement of 26 June 2023 (181686/CO/124, generally binding by the archived royal decree of 1 September 2024, lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9) and by the agreement of 5 February 2026 (198496/CO/124), for which no binding royal decree is archived (the French posting sheet of 13 October 2026, guidance, says binding force was requested).","Follow-up 2026-12-10: the royal decree of 10 April 2015 making the travel agreement of 12 June 2014 (123377/CO/124) generally binding is now archived as pc124-travel-cao-binding-2015-04-10 (Gazette of 6 May 2015, second edition, pages 24712 to 24721) and was read; a timing entry quoting it, art. 11 of the annexed agreement and art. 32 of the Act of 5 December 1968 was added, and the statement that no binding decree is archived was corrected. Art. 2 of the annexed text was quoted for the 2014 wording. The effective date from 1 July 2014 is this reader's application of art. 32, for the reviewer to confirm. The 2014 agreement is itself history from 1 December 2019 (see the follow-up of 2026-12-09).","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260

- inputSha256: `1d98f1988959c446ef05d7bc63bfcca57036325794a991c2151237aac804e91c`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-a/p-5f7be50f40f1a0ddca275855 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-150b85320014a83cf4898dfc (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-605abf84e2d27269a214178b (context), pc124-travel-cao-binding-2015-04-10/p-2c36695fa71be414be30c851 (context), pc124-travel-cao-binding-2015-04-10/p-24ff730dd2565320c7e476ad (cited), pc124-travel-cao-binding-2015-04-10/p-0aa82286abc791a91a873144 (cited), pc124-travel-cao-binding-2015-04-10/p-d9f4596174759da3571e8d14 (context), pc124-travel-cao-binding-2015-04-10/p-86ce34c41bf059fa55b0816c (cited), pc124-travel-cao-binding-2015-04-10/p-f9690e14723a534efa59fd75 (context), pc124-cao-2016-02-11-travel-baremas/p-8d994aa9657e5de7c9726964 (context), pc124-cao-2016-02-11-travel-baremas/p-92c5224ff56643e9da7c8f5c (cited), pc124-cao-2016-02-11-travel-baremas/p-9b9e9ab7b1f1726c8ca23618 (context), pc124-travel-cao-binding-2015-04-10/p-3dd5dc2ffa780e7d52e631c4 (cited), pc124-travel-cao-binding-2015-04-10/p-f75dff7ef885f5e110c7999e (context), pc124-travel-cao-binding-2015-04-10/p-4746db85f08f33c27ef4746f (context), pc124-travel-cao-binding-2015-04-10/p-952176e8187fc951aa2fc823 (cited), pc124-travel-cao-binding-2015-04-10/p-67b327980df3f5b98664e477 (context), pc124-travel-cao-binding-2015-04-10/p-299fe52dcba03a63b09da961 (context), pc124-travel-cao-binding-2015-04-10/p-c4cff17a2a082e1f1c296475 (cited), pc124-travel-cao-binding-2015-04-10/p-410d04a0d55473da687e6bcd (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260","kind":"threshold","title":"PC 124 commuting allowances: actual kilometres and 10 km exemption","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-150b85320014a83cf4898dfc","quote":"Het bedrag van de tussenkomsten van de werkgever wordt bepaald op basis van het aantal werkelijk afgelegde kilometers. De wijze en de modaliteiten van de berekening van de werkelijk afgelegde afstand, worden in overleg op ondernemingsniveau vastgesteld."},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-150b85320014a83cf4898dfc","quote":"Indien de berekeningswijze niet is vastgelegd op ondernemingsniveau of bij betwisting wordt het aantal te vergoeden kilometers bepaald met toepassing van de routeplanner Mappy"},{"id":"e3","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-150b85320014a83cf4898dfc","quote":"De werkgever is echter vrijgesteld van de betaling van de tussenkomsten indien de werkelijke totale afstand die die per dag wordt afgelegd minder dan 10 km bedraagt."},{"id":"e4","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-150b85320014a83cf4898dfc","quote":"- voor de verplaatsingen met de trein;"},{"id":"e5","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-150b85320014a83cf4898dfc","quote":"- wanneer de werkgever geen collectief vervoer organiseert en wanneer de arbeider zich op vraag van de werkgever met zijn eigen vervoermiddel van bij hem thuis rechtstreeks naar de mobiele bouwplaats moet verplaatsen."},{"id":"e6","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-150b85320014a83cf4898dfc","quote":"treedt het vorige lid, laatste streepje, in werking op 1 januari 2012."},{"id":"e7","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-150b85320014a83cf4898dfc","quote":"Voor verplaatsingen met de trein geldt ais werkelijk afgelegde afstand steeds het aantal kilometer vermeld op de treinkaart."},{"id":"e8","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-24ff730dd2565320c7e476ad","quote":"Art. 3. Het bedrag van de tussenkomsten van de werkgever wordt"},{"id":"e9","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-24ff730dd2565320c7e476ad","quote":"met toepassing van de routeplanner Mappy beschikbaar op het internet"},{"id":"e10","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-0aa82286abc791a91a873144","quote":"Art. 4. De terugbetaling van de reiskosten gebeurt vanaf de eerste"},{"id":"e11","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-86ce34c41bf059fa55b0816c","quote":"Art. 5. Voor zover de werkelijke totale afstand die per dag wordt"},{"id":"e12","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-86ce34c41bf059fa55b0816c","quote":"afgelegd minstens 10 km bedraagt, is de mobiliteitsvergoeding ver-"},{"id":"e13","sourceId":"pc124-cao-2016-02-11-travel-baremas","passageId":"p-92c5224ff56643e9da7c8f5c","quote":"Vanaf 1 februari 2016 met toepassing van de"},{"id":"e14","sourceId":"pc124-cao-2016-02-11-travel-baremas","passageId":"p-92c5224ff56643e9da7c8f5c","quote":"routeplanner Google Maps beschikbaar op het"},{"id":"e15","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-3dd5dc2ffa780e7d52e631c4","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e16","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-3dd5dc2ffa780e7d52e631c4","quote":"24712 MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD"},{"id":"e17","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-952176e8187fc951aa2fc823","quote":"geregistreerd op 16 september 2014 onder het nummer 123377/CO/124)"},{"id":"e18","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-c4cff17a2a082e1f1c296475","quote":"1 juli 2014 en vervangt hoofdstuk 15 van de collectieve arbeidsovereen-"},{"id":"e19","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e20","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"PC 124 employers paying commuting reimbursements and mobility allowances.","evidenceIds":["e1"]},"action":{"text":"Must calculate the contributions on actually travelled kilometres, with the method agreed at company level, or by the Mappy route planner when not agreed or disputed.","evidenceIds":["e1","e2"]},"conditions":[{"text":"For train journeys the distance is always the kilometres stated on the train ticket.","evidenceIds":["e7"]}],"exceptions":[{"text":"Until 30 June 2014: the employer is exempt where the actual total daily distance is under 10 km.","evidenceIds":["e3"]},{"text":"The exemption does not apply to travel-cost reimbursement for train journeys, nor where the employer organises no collective transport and asks the worker to travel with own means directly from home to the mobile site.","evidenceIds":["e4","e5"]}],"timing":[{"text":"The last exception (own means directly to mobile site) applies from 1 January 2012.","evidenceIds":["e6"]},{"text":"Art. 30 of the agreement of 13 October 2011 (chapter XV) applied until 30 June 2014. From 1 July 2014 art. 11 of the PC 124 agreement of 12 June 2014 on travel costs (123377/CO/124) replaces chapter 15 of the 2011 agreement, and the 2014 agreement changes the 10 km rule: art. 3 keeps actual kilometres, the company-level method and the Mappy route planner on dispute, art. 4 makes the travel-cost reimbursement due from the first kilometre, and art. 5 keeps the 10 km minimum only for the mobility allowance (due for all kilometres once the actual daily distance is at least 10 km). That agreement was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 6 May 2015, second edition), which reproduces it with its scales as its annex; under art. 32 of the Act of 5 December 1968 the decree takes effect from the agreement's entry into force but never more than one year before its publication, so from 1 July 2014.","evidenceIds":["e8","e9","e10","e11","e12","e15","e16","e17","e18","e19","e20"]},{"text":"From 1 February 2016 the PC 124 agreement of 11 February 2016 (132620/CO/124, deposited text) replaces art. 3, second paragraph, of the 2014 agreement: on dispute or without a company-level method, kilometres are set with Mappy until 31 January 2016 and with Google Maps from 1 February 2016, taking the route actually travelled into account.","evidenceIds":["e13","e14"]}],"quantities":[{"text":"Actual total daily distance below 10 km.","evidenceIds":["e3"]}],"limitations":["Archived Belgisch Staatsblad text of the royal decree of 20 September 2012 making binding the PC 124 collective agreement of 13 October 2011 on working conditions (in force 1 January 2011, indefinite duration per Art. 35). Chapter XV (art. 30 and annexes 1 to 4) was replaced from 1 July 2014 by the travel agreement of 12 June 2014 (see timing), itself replaced from 1 December 2019.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule.","Second-reader check 2026-12-08: the stale limitation was completed. The archive shows that chapter 15 of this agreement (art. 30 and the scales in annexes 1 to 4) was replaced from 1 July 2014 by the PC 124 agreement of 12 June 2014 on travel costs (pc124-cao-2014-06-12-travel-costs, 123377/CO/124, art. 11), which was itself replaced by the agreement of 30 September 2019 (pc124-cao-2019-09-30-travel, art. 12, § 2; amended in 2023 and 2026). This proposition therefore records the 2011 wording and amounts as history only; the rule and amounts in force must be read from the later agreements and were not compared in this check.","Follow-up 2026-12-09: historical text only; do not use as the current rule. The current rules are art. 3 of the PC 124 travel agreement of 30 September 2019 (actual kilometres, method agreed at company level, Google Maps instead of Mappy on dispute): lk-ce83c28d-5293-42c2-acc3-f4278fcfb23c; and art. 5 § 1 (mobility allowance for all kilometres once the actual daily distance is at least 10 km): lk-110377b1-8485-4e3d-a7bd-856be708a419. Travel: the agreement of 12 June 2014 (123377/CO/124; made generally binding by the royal decree of 10 April 2015, Gazette of 6 May 2015, now archived as pc124-travel-cao-binding-2015-04-10) was replaced from 1 December 2019 by the agreement of 30 September 2019 (156421/CO/124), generally binding by the archived royal decree of 6 September 2020 (lk-184a284d-0122-40b1-b4f1-5dfc6732683f); it was amended by the agreement of 26 June 2023 (181686/CO/124, generally binding by the archived royal decree of 1 September 2024, lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9) and by the agreement of 5 February 2026 (198496/CO/124), for which no binding royal decree is archived (the French posting sheet of 13 October 2026, guidance, says binding force was requested).","Follow-up 2026-12-10: the royal decree of 10 April 2015 making the travel agreement of 12 June 2014 (123377/CO/124) generally binding is now archived as pc124-travel-cao-binding-2015-04-10 (Gazette of 6 May 2015, second edition, pages 24712 to 24721) and was read; a timing entry quoting it, art. 11 of the annexed agreement and art. 32 of the Act of 5 December 1968 was added, and the statement that no binding decree is archived was corrected. This also corrects the reading of the 10 km exemption: from 1 July 2014 the travel-cost reimbursement is due from the first kilometre (art. 4) and only the mobility allowance keeps the 10 km minimum (art. 5); the exemption recorded here is now marked as applying until 30 June 2014. The limitation that Mappy might have been changed is settled: agreement 132620/CO/124 of 11 February 2016 (pc124-cao-2016-02-11-travel-baremas, deposited text; its binding decree is not archived) switched to Google Maps from 1 February 2016, as the 2019 agreement also has. The effective date from 1 July 2014 is this reader's application of art. 32, for the reviewer to confirm. The 2014 agreement is itself history from 1 December 2019 (see the follow-up of 2026-12-09).","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0

- inputSha256: `fff17ae6c50e2cba45ba829e5a9abf51739642a113bf2d0bb46dc5d009ffa092`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-a/p-4d7d1d9797b3e0ed7cefedb7 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-85809bdb7d406f58fe05f6a6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-90c779544b3dee3c80f784c6 (context), pc124-worker-categories-cao-binding-2015-04-10/p-56365ba80b77603adfd856eb (context), pc124-worker-categories-cao-binding-2015-04-10/p-643781e84eff6d4a22698310 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-11b8609f9cb61900f1cfb7d0 (context), pc124-worker-categories-cao-binding-2015-04-10/p-f027bc07e4321f64ce4aee15 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-d2909e4e07183525c5114f89 (context), pc124-worker-categories-cao-binding-2015-04-10/p-efaeb3e59ae2406a53feeb19 (context), pc124-worker-categories-cao-binding-2015-04-10/p-e0e0d220b057ce1e1d426af6 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-d5a322884fb004722f7e3360 (context), pc124-worker-categories-cao-binding-2015-04-10/p-84506925f001df52996d2eb0 (context), pc124-worker-categories-cao-binding-2015-04-10/p-24e406a644ff851ff24c1896 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-0fc211e347dba439be36ab2a (context), pc124-worker-categories-cao-binding-2015-04-10/p-4962b864d41cbe12267d8ccc (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-96e003066a128ab2a4de4261 (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-627ec4fcdbb885d3c86f02c3 (cited), pc124-cao-binding-2020-03-06-worker-categories-155214/p-9a63ae6a49cbc3c1df1ce297 (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-17104f53c206fbaf2713a53e (cited), pc124-cao-binding-2020-03-06-worker-categories-155214/p-22999a4469bac289f2390aff (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-ba8afcf862e55dadc8dc80f5 (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-13d771029f473ad6c454af37 (cited), pc124-cao-binding-2020-03-06-worker-categories-155214/p-ad5c41d5de691f84b0cb7a60 (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-a76bfce169f3edcfbba54941 (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-97e942f67aa2d19acfc56197 (cited), pc124-cao-binding-2020-03-06-worker-categories-155214/p-0fea81d1ee1ffa7ef86d4108 (cited)

```json
{"schemaVersion":"1.1.0","id":"lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0","kind":"financial","title":"PC 124 foreman (meestergast) minimum wage premium","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-85809bdb7d406f58fe05f6a6","quote":"De arbeider die blijk geeft van zijn vakbekwaamheid en de functie van meestergast uitoefent, heeft recht op een uurloon dat ten minste 20 pct. hoger ligt dan het loon van de arbeider van de categorie IV."},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-85809bdb7d406f58fe05f6a6","quote":"de verantwoordelijkheid op zich nemen voor de goede uitvoering van de werken die door het onder zijn gezag gestelde personeel worden verricht."},{"id":"e3","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-643781e84eff6d4a22698310","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e4","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-643781e84eff6d4a22698310","quote":"wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,"},{"id":"e5","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-f027bc07e4321f64ce4aee15","quote":"MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD"},{"id":"e6","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-e0e0d220b057ce1e1d426af6","quote":"onder het nummer 123570/CO/124)"},{"id":"e7","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-24e406a644ff851ff24c1896","quote":"1 juli 2014 en vervangt de hoofdstukken III, IV en IX van de collectieve"},{"id":"e8","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-4962b864d41cbe12267d8ccc","quote":"20 pct. hoger ligt dan het loon van de arbeider van de categorie IV."},{"id":"e9","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e10","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e11","sourceId":"pc124-cao-binding-2020-03-06-worker-categories-155214","passageId":"p-627ec4fcdbb885d3c86f02c3","quote":"6 MAART 2020. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e12","sourceId":"pc124-cao-binding-2020-03-06-worker-categories-155214","passageId":"p-17104f53c206fbaf2713a53e","quote":"BELGISCH STAATSBLAD — 13.05.2020 — MONITEUR BELGE 33849"},{"id":"e13","sourceId":"pc124-cao-binding-2020-03-06-worker-categories-155214","passageId":"p-13d771029f473ad6c454af37","quote":"onder het nummer 155214/CO/124)"},{"id":"e14","sourceId":"pc124-cao-binding-2020-03-06-worker-categories-155214","passageId":"p-97e942f67aa2d19acfc56197","quote":"Art. 3. Artikel 5 (categorie I A) van de voormelde collectieve"},{"id":"e15","sourceId":"pc124-cao-binding-2020-03-06-worker-categories-155214","passageId":"p-0fea81d1ee1ffa7ef86d4108","quote":"1 september 2019."}],"actor":{"text":"A PC 124 worker who shows professional skill and performs the function of foreman (meestergast).","evidenceIds":["e1"]},"action":{"text":"Is entitled to an hourly wage at least 20% above the category IV wage.","evidenceIds":["e1"]},"conditions":[{"text":"Skill is assessed against qualities expected of a foreman, including organising and coordinating crews, solving execution problems and taking responsibility for work by staff under his authority.","evidenceIds":["e2"]}],"timing":[{"text":"Historical: this 2011 text was replaced from 1 July 2014. Agreement 123570/CO/124 of 12 June 2014 was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 29 April 2015), which reproduces the agreement as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement starts on 1 July 2014, less than a year before 29 April 2015, so it binds all PC 124 employers and workers from 1 July 2014. In that decree, art. 13 of the binding text keeps the foreman at least 20% above the category IV wage.","evidenceIds":["e3","e4","e5","e6","e7","e8","e9","e10"]},{"text":"The amendment of 30 September 2019 to the worker-categories agreement (155214/CO/124), in force 1 September 2019, was made generally binding by the royal decree of 6 March 2020 (Belgian Official Gazette of 13 May 2020); its only amending article (art. 3) adds an indent to art. 5 (category I A), so it leaves art. 13 (foreman at least 20% above the category IV wage) unchanged.","evidenceIds":["e11","e12","e13","e14","e15"]}],"quantities":[{"text":"At least 20% above category IV hourly wage.","evidenceIds":["e1"]}],"limitations":["Archived Belgisch Staatsblad text of the royal decree of 20 September 2012 making binding the PC 124 collective agreement of 13 October 2011 on working conditions (in force 1 January 2011, indefinite duration per Art. 35). Art. 20 of this agreement was replaced from 1 July 2014; the same rule continues word for word as art. 13 of agreement 123570/CO/124, generally binding from 1 July 2014 and untouched by its amendments of 2019, 2020 and 2022 (see timing) [corrected LR5 2026-12-11; earlier text: very likely amended or replaced, current version not verified].","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule.","Second-reader check 2026-12-08: the stale limitation was completed. The archive shows that chapters 3, 4 and 9 of this agreement (arts. 5 to 13, 20 and 21) were replaced from 1 July 2014 by the PC 124 agreement of 12 June 2014 on worker categories (pc124-cao-2014-06-12-worker-categories, 123570/CO/124, art. 15; deposited text, binding decree not verified, later amended by pc124-cao-2019-09-30-worker-categories-amendment). This proposition therefore records the 2011 wording as history; whether the replacing text repeats the rule was not compared in this check.","Follow-up 2026-12-09: the 2011 wording is history, but the rule continues unchanged as art. 13 of 123570 [corrected LR5 2026-12-11; earlier text: historical text only; do not use as the current rule]. The current text is art. 13 of the PC 124 worker-categories agreement of 12 June 2014 (pc124-cao-2014-06-12-worker-categories), which keeps the foreman at least 20% above category IV: lk-97bd6450-8ae7-420f-bd35-e9bff2754e74 and lk-510c865b-c1e9-480f-b076-0cf8d9f5900f; current hourly amounts (guidance) in lk-9cf39851-dd75-45ad-a20b-92193a11f351. No royal decree making the worker-categories agreement of 12 June 2014 (123570/CO/124) or its amendments of 30 September 2019, 9 January 2020 and 20 January 2022 generally binding is archived; the FPS Employment posting sheet (guidance; for 123570 also the minimum-wage database) gives royal decrees of 10 April 2015, 6 March 2020, 22 June 2020 and 14 October 2022, not verified from the decrees. The amendments change only arts. 5 and 6 and add art. 11bis.","Update 2026-12-09: the royal decree of 10 April 2015 is now archived as pc124-worker-categories-cao-binding-2015-04-10 (Gazette of 29 April 2015, pages 23728 to 23733, Dutch and French in two columns) and was read. It settles the point left open above: the statements in the earlier lines that the binding decree was 'not verified' and that 'no royal decree making the worker-categories agreement of 12 June 2014 (123570/CO/124) or its amendments ... is archived' are superseded for 123570, 157427 and 172483. A timing entry with quotes from the decree and from art. 32 of the Act of 5 December 1968 was added; art. 13 of the binding text keeps the foreman at least 20% above the category IV wage, so the rule recorded here continued in generally binding form after 1 July 2014. The effective date is this reader's application of art. 32 to the dates in the decree, for the reviewer to confirm. The binding decrees for the amendments of 9 January 2020 (157427: royal decree of 22 June 2020, Gazette of 3 August 2020, pc124-worker-categories-amendment-cao-binding-2020-06-22) and of 20 January 2022 (172483: royal decree of 14 October 2022, Gazette of 22 December 2022, pc124-worker-categories-amendment-cao-binding-2022-10-14) are archived too. [Corrected 2026-12-10: the royal decree binding 155214 is now archived; see the follow-up of 2026-12-10.] Amendments after 2022 were not searched for.","Follow-up 2026-12-10: the royal decree of 6 March 2020 making the worker-categories amendment of 30 September 2019 (155214/CO/124) generally binding is now archived as pc124-cao-binding-2020-03-06-worker-categories-155214 (Gazette of 13 May 2020, pages 33849 and 33850) and was read, which settles the last point left open above; a timing entry quoting it was added. The amendment only adds to art. 5 (category I A) workers hired after an individual vocational training (IBO, FPIe, PFI): at least the category II wage after 6 months and category II A within 24 months at the same employer (recorded in lk-8c17c6ec-6ecd-452f-be3b-7c299b071967; the indent was replaced by the amendment of 9 January 2020, binding decree of 22 June 2020). It does not touch art. 13. All royal decrees binding 123570 and its three amendments (10 April 2015, 6 March 2020, 22 June 2020, 14 October 2022) are now archived; by art. 32 of the Act of 5 December 1968 the 2019 amendment binds from 1 September 2019, less than a year before its Gazette publication (this reader's application, for the reviewer to confirm).","LR5 improvement 2026-12-11: the stale and contradictory limitations were aligned with the timing entries: art. 13 of agreement 123570/CO/124 in the Gazette annex of 29 April 2015 (e8) repeats the 2011 rule (foreman at least 20% above the category IV wage), generally binding from 1 July 2014; the amendments 155214, 157427 and 172483 (all binding decrees archived) change only arts. 5 and 6 and add art. 11bis, so the rule in the actor, action and quantities is the rule in force. The 'not verified' statements in the second-reader check of 2026-12-08 and the follow-up of 2026-12-09 are superseded as stated in the update of 2026-12-09.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-285fa024-8cda-420a-af41-42a764199370

- inputSha256: `fccfffe810b1aeb0646602d091cf057a73873f9614a84f68f28e189413ba8b01`
- dependencyDigests: `{}`
- passages: civil-code-book-7-act-2026/p-7b0d5fd79f5cf80f1d7f60d0 (context), civil-code-book-7-act-2026/p-5d007007a379f99b36dc1eac (cited), civil-code-book-7-act-2026/p-19362ad67a902b1805972439 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-285fa024-8cda-420a-af41-42a764199370","kind":"deadline","title":"Book 7 consumer goods defect notification period","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-book-7-act-2026","passageId":"p-5d007007a379f99b36dc1eac","quote":"Bij een conformiteitsgebrek van een consumptiegoed is de redelijke termijn bedoeld in artikel 7.2.33 twee maanden vanaf de dag waarop de consument het conformiteitsgebrek heeft vastgesteld, tenzij een langere kennisgevingstermijn is overeengekomen."},{"id":"e2","sourceId":"civil-code-book-7-act-2026","passageId":"p-5d007007a379f99b36dc1eac","quote":"Bij een conformiteitsgebrek in een contract tot levering van een digitaal product vindt artikel 7.2.33, § 1, geen toepassing."}],"actor":{"text":"Consumer invoking a conformity defect in consumer goods.","evidenceIds":["e1"]},"action":{"text":"The reasonable notification period referred to in article 7.2.33 is two months from the consumer's detection of the defect, unless a longer period was agreed.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"A longer notification period may be agreed; the referenced article 7.2.33(1) does not apply to a digital-product supply defect.","evidenceIds":["e1","e2"]}],"quantities":[{"text":"Two months from actual detection, unless longer period agreed.","evidenceIds":["e1"]}],"limitations":["Research package rq-2bba7b9fe2b20564c70769c45489c001. Act of 22 July 2026, NUMAC 2026005775. General Book 7 commencement 1 September 2027, subject to articles 49 and 50; verify authentic current text and transition.","Read article 7.2.33 and the specific consumer regime together, including exceptions to forfeiture.","Independent review required. No executable rule; empty collections do not imply absence.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from civil-code-book-7-act-2026 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-33d17f42-06f7-4089-a4cc-99aaca8bf209

- inputSha256: `f1a49974bfcc402ef7ea15f6b0fb027ac0486ceb23a3122fbdfdc89ba5d31e6f`
- dependencyDigests: `{}`
- passages: pc124-cao-2011-10-13-conditions/p-a33c5a0540da3c6601520d67 (context), pc124-cao-2011-10-13-conditions/p-63d566f513e3286a09301489 (cited), pc124-cao-2011-10-13-conditions/p-fc77b9ad1279c86dde911ccf (context), pc124-cao-2014-06-12-worker-categories/p-eb71579dab24306c596eab3f (context), pc124-cao-2014-06-12-worker-categories/p-4450e199c96195c8fbfb7918 (cited), pc124-cao-2014-06-12-worker-categories/p-217e707b42c30b48cca0c5cc (context), pc124-worker-categories-cao-binding-2015-04-10/p-56365ba80b77603adfd856eb (context), pc124-worker-categories-cao-binding-2015-04-10/p-643781e84eff6d4a22698310 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-11b8609f9cb61900f1cfb7d0 (context), pc124-worker-categories-cao-binding-2015-04-10/p-f027bc07e4321f64ce4aee15 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-d2909e4e07183525c5114f89 (context), pc124-worker-categories-cao-binding-2015-04-10/p-efaeb3e59ae2406a53feeb19 (context), pc124-worker-categories-cao-binding-2015-04-10/p-e0e0d220b057ce1e1d426af6 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-d5a322884fb004722f7e3360 (context), pc124-worker-categories-cao-binding-2015-04-10/p-84506925f001df52996d2eb0 (context), pc124-worker-categories-cao-binding-2015-04-10/p-24e406a644ff851ff24c1896 (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-33d17f42-06f7-4089-a4cc-99aaca8bf209","kind":"financial","title":"PC 124 team leader (ploegbaas/chef d'équipe): at least 10% above own category wage","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-63d566f513e3286a09301489","quote":"Le chef d'équipe est celui qui est aidé de plusieurs"},{"id":"e2","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-63d566f513e3286a09301489","quote":"sant d'au moins 10% celui correspondant à sa propre"},{"id":"e3","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-63d566f513e3286a09301489","quote":"salaire conventionnel de l'ouvrier de la qualification"},{"id":"e4","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-63d566f513e3286a09301489","quote":"professionnelle la plus élevée, majoré de 10%."},{"id":"e5","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-4450e199c96195c8fbfb7918","quote":"Le chef d'équipe est celui qui est aidé de plusieurs"},{"id":"e6","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-4450e199c96195c8fbfb7918","quote":"sant d'au moins 10% celui correspondant à sa propre"},{"id":"e7","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-4450e199c96195c8fbfb7918","quote":"professionnelle la plus élevée, majoré de 10%."},{"id":"e8","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-4450e199c96195c8fbfb7918","quote":"cipation manuelle."},{"id":"e9","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-643781e84eff6d4a22698310","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e10","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-643781e84eff6d4a22698310","quote":"wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,"},{"id":"e11","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-f027bc07e4321f64ce4aee15","quote":"MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD"},{"id":"e12","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-e0e0d220b057ce1e1d426af6","quote":"onder het nummer 123570/CO/124)"},{"id":"e13","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-24e406a644ff851ff24c1896","quote":"1 juli 2014 en vervangt de hoofdstukken III, IV en IX van de collectieve"},{"id":"e14","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e15","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"PC 124 blue-collar team leader: a worker helped by several workers who supervises work requiring his own manual participation.","evidenceIds":["e1","e5","e8"]},"action":{"text":"Is entitled to an hourly wage at least 10% above the wage for his own professional qualification.","evidenceIds":["e2","e6"]},"conditions":[{"text":"When the team has workers of different qualifications, the team leader's wage may not be lower than the conventional wage of the highest qualification in the team plus 10%.","evidenceIds":["e3","e4","e7"]}],"timing":[{"text":"Agreement 123570/CO/124 of 12 June 2014 was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 29 April 2015), which reproduces the agreement as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement starts on 1 July 2014, less than a year before 29 April 2015, so it binds all PC 124 employers and workers from 1 July 2014.","evidenceIds":["e9","e10","e11","e12","e13","e14","e15"]}],"quantities":[{"text":"At least +10%.","evidenceIds":["e2","e4","e6","e7"]}],"limitations":["Research package rq-9fe44f07af77be7f15c3159ce389f9f4 and rq-38520710fc24fdff4a0e9ef4b9fa5cf3. The source is a PC 124 sectoral collective labour agreement (CAO/CCT), not legislation. PC 124 CAO of 13 October 2011 on working conditions (106851/CO/124), in force 1 January 2011 for an indefinite period (Art. 35); made generally binding by the royal decree of 20 September 2012 archived as pc124-conditions-cao-2011-binding-2012-09-20-a (Belgian Official Gazette of 11 October 2012; Art. 1 names the agreement registered as 106851/CO/124). The copy pc124-conditions-cao-2011-binding-2012-09-20-b binds a different agreement (106850/CO/124, for 2009-2010) and is not relevant here. From 1 July 2014 its chapters 2, 5-8 were replaced by the 12 June 2014 wage-scales agreement, chapters 3, 4 and 9 by the 12 June 2014 worker-categories agreement and chapter 15 by the 12 June 2014 travel-cost agreement (all archived). PC 124 CAO of 12 June 2014 on worker categories (123570/CO/124), in force 1 July 2014 for an indefinite period; it replaced chapters 3, 4 and 9 of the 2011 agreement. The archived amendment of 30 September 2019 only adds a category I A case (Art. 5). The royal decree of 10 April 2015 making the 2014 worker-categories agreement generally binding is archived since 9 December 2026 (pc124-worker-categories-cao-binding-2015-04-10); the binding decrees of its amendments (6 March 2020, 22 June 2020 and 14 October 2022) are archived too, and none of the amendments touches art. 14 [corrected LR5 2026-12-11; earlier text: later replacement was not verified].","The foreman (meestergast, at least 20% above category IV) is covered by existing proposition lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0. Possible relevance to Flie: a team-leader role in planning does not by itself establish the sectoral team-leader status.","Research proposition only: not legal advice and no executable rule. Empty arrays do not establish that no conditions, exceptions, timing or quantities exist.","Update 2026-12-09: the royal decree of 10 April 2015 is now archived as pc124-worker-categories-cao-binding-2015-04-10 (Gazette of 29 April 2015, pages 23728 to 23733, Dutch and French in two columns) and was read. It settles the open point on binding force: the first limitation was corrected and a timing entry with quotes from the decree and from art. 32 of the Act of 5 December 1968 was added. The effective date (1 July 2014) is this reader's application of art. 32 to the dates in the decree, for the reviewer to confirm. The claims were not re-compared word for word with the Gazette annex; the articles cited here appear in it under the same numbers. The binding decrees for the amendments of 9 January 2020 (157427: royal decree of 22 June 2020, Gazette of 3 August 2020, pc124-worker-categories-amendment-cao-binding-2020-06-22) and of 20 January 2022 (172483: royal decree of 14 October 2022, Gazette of 22 December 2022, pc124-worker-categories-amendment-cao-binding-2022-10-14) are archived too. [Corrected LR5 2026-12-11: the royal decree of 6 March 2020 binding the amendment of 30 September 2019 (155214) is archived as pc124-cao-binding-2020-03-06-worker-categories-155214 (Gazette of 13 May 2020); its only amending article (art. 3) adds an indent to art. 5.] Amendments after 2022 were not searched for.","LR5 improvement 2026-12-11: the stale notes were corrected. All four royal decrees binding 123570 and its amendments are archived (10 April 2015, 6 March 2020, 22 June 2020, 14 October 2022); the amendments change only art. 5 (155214, 157427), art. 6 and add art. 11bis (172483), so art. 14 (team leader at least 10% above the wage of his category) is unchanged. Art. 14 is also in the Gazette annex of 29 April 2015 (p-84506925f001df52996d2eb0, not quoted here).","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-37729e04-d652-4635-9d60-c67f5b99ee87

- inputSha256: `64e8e0b762bdfdf4b4f163c5f6c4f140f0e61a7a607b1851533a9f70101d948c`
- dependencyDigests: `{}`
- passages: pc124-cao-2014-06-12-travel-costs/p-9c0feb78f18b845b6f432a69 (context), pc124-cao-2014-06-12-travel-costs/p-bec3c5dc9ce277027d7cfd9f (cited), pc124-cao-2014-06-12-travel-costs/p-b1a9757e52a3e8c61431a4ed (cited), pc124-cao-2014-06-12-travel-costs/p-c31e6888f673350d891241db (cited), pc124-cao-2014-06-12-travel-costs/p-f91e917284f34772f988015d (context), pc124-cao-2019-09-30-travel/p-3fd7ab4fee623bcf7bf369cd (cited), pc124-cao-2019-09-30-travel/p-5324fda7d3e7536fdc511653 (cited), pc124-cao-2019-09-30-travel/p-6e8c6c669f9a0f79208290ac (context), pc124-cao-2019-09-30-travel/p-5745ea50a274910ddb0803a2 (context), pc124-cao-2019-09-30-travel/p-3c723f2d0ab71b83977b92d4 (cited), pc124-cao-2019-09-30-travel/p-1e70e0e4e2753fab4c9855d0 (cited), pc124-cao-2019-09-30-travel/p-d7fa09f1af2612c418597140 (cited), mobility-allowance-ceiling-royal-decree-2020-03-26/p-82f062b942a2ee055a68b900 (context), mobility-allowance-ceiling-royal-decree-2020-03-26/p-36155f2ea8f1a982378f3444 (cited), mobility-allowance-ceiling-royal-decree-2020-03-26/p-25408edea8ff105577f955e5 (cited), mobility-allowance-ceiling-royal-decree-2020-03-26/p-47e28ac1dd737b6defdb2df2 (context), mobility-allowance-ceiling-royal-decree-2020-03-26/p-16f7f6eeb8ab2ca0a992744a (cited), mobility-allowance-ceiling-royal-decree-2020-03-26/p-dd572bba56aa298adc8336a8 (context), mobility-allowance-ceiling-royal-decree-2020-03-26/p-1fe001d779309b2ab134adfd (context), pc124-travel-cao-binding-2015-04-10/p-f75dff7ef885f5e110c7999e (context), pc124-travel-cao-binding-2015-04-10/p-4746db85f08f33c27ef4746f (cited), pc124-travel-cao-binding-2015-04-10/p-952176e8187fc951aa2fc823 (context), pc124-travel-cao-binding-2015-04-10/p-3dd5dc2ffa780e7d52e631c4 (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-cao-2016-02-11-travel-baremas/p-bc54708bb6529720269343e3 (context), pc124-cao-2016-02-11-travel-baremas/p-2a03dae56bd7061af2337cd9 (cited), pc124-cao-2016-02-11-travel-baremas/p-86d305abe093f1e32819176b (context), pc124-cao-2016-02-11-travel-baremas/p-e24172c63dd45c4a7977409e (context), pc124-cao-2016-02-11-travel-baremas/p-8d994aa9657e5de7c9726964 (cited), pc124-cao-2016-02-11-travel-baremas/p-92c5224ff56643e9da7c8f5c (context), pc124-cao-2016-02-11-travel-baremas/p-9b9e9ab7b1f1726c8ca23618 (cited), pc124-cao-2016-02-11-travel-baremas/p-d75b395b1f6d6ae1e89a6564 (cited), pc124-cao-2016-02-11-travel-baremas/p-485696c976d3466102fc50ab (context)

```json
{"schemaVersion":"1.1.0","id":"lk-37729e04-d652-4635-9d60-c67f5b99ee87","kind":"financial","title":"PC 124 mobility allowance 2014-2019: due from 10 km per day; train EUR 0.0870/km; distance bands EUR 0.0516-0.0723/km; driver EUR 0.1316/km (kept until 30 April 2020)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-bec3c5dc9ce277027d7cfd9f","quote":"Artikel 5. Voor zover de werkelijke totale afstand die Article 5. Pour autant que la distance totale réelle"},{"id":"e2","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-bec3c5dc9ce277027d7cfd9f","quote":"per dag wordt afgelegd minstens 10 km bedraagt, is parcourue par jour est d'au moins 10 km, l'indemnité"},{"id":"e3","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-bec3c5dc9ce277027d7cfd9f","quote":"aan € 0,0870 vermenigvuldigd met het aantal € 0,0870 multiplié par le nombre de kilomètres men-"},{"id":"e4","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-bec3c5dc9ce277027d7cfd9f","quote":"door het basisbedrag te vermenigvuldigen met het parcourus."},{"id":"e5","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-b1a9757e52a3e8c61431a4ed","quote":"0 tot 59 km € 0,0516 0 à 59 km € 0,0516"},{"id":"e6","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-b1a9757e52a3e8c61431a4ed","quote":"260 km en meer € 0,0723 260 km et plus € 0,0723"},{"id":"e7","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-b1a9757e52a3e8c61431a4ed","quote":"forfaitaire. Celle-ci est égale à € 0,1316 par kilomètre"},{"id":"e8","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-b1a9757e52a3e8c61431a4ed","quote":"vanaf de eerste kilometer. Bestaande défraiements de frais existants, au moins équiva-"},{"id":"e9","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-b1a9757e52a3e8c61431a4ed","quote":"L'ouvrier qui conduit du personnel jusqu'au et du lieu"},{"id":"e10","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-c31e6888f673350d891241db","quote":"Indien de reistijd per rit de 2 uur overschrijdt, zijn er Si, par déplacement, le temps de parcours dépasse"},{"id":"e11","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-c31e6888f673350d891241db","quote":"l'indemnité de mobilité \"chauffeur\" pour le trajet"},{"id":"e12","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-c31e6888f673350d891241db","quote":"De bestuurder die geen personeel vervoert ontvangt Le chauffeur qui ne conduit pas de personnel reçoit"},{"id":"e13","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-5324fda7d3e7536fdc511653","quote":"§2. Deze cao vervangt de cao van 12 juni 2014 §2. La présente convention collective de travail"},{"id":"e14","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-3fd7ab4fee623bcf7bf369cd","quote":"Artikel 12. Deze cao treedt in werking op 1 §1er Cette CCT entre en vigueur le t= décembre"},{"id":"e15","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-3c723f2d0ab71b83977b92d4","quote":"§4. In afwijking van §1 heeft de bepaling van artikel §4. Par dérogation au 1er alinéa, la disposition de"},{"id":"e16","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-3c723f2d0ab71b83977b92d4","quote":"5, §5, slechts uitwerking op het ogenblik van de l'article 5, § 5, ne prend effet qu'à l'entrée en"},{"id":"e17","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-3c723f2d0ab71b83977b92d4","quote":"zekerheid der arbeiders, minimaal wordt verhoogd les dispositions suivantes restent d'application:"},{"id":"e18","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-1e70e0e4e2753fab4c9855d0","quote":"0,1316 per werkelijk afgelegde kilometer"},{"id":"e19","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-d7fa09f1af2612c418597140","quote":"overschrijdt, zijn er twee chauffeurs."},{"id":"e20","sourceId":"mobility-allowance-ceiling-royal-decree-2020-03-26","passageId":"p-36155f2ea8f1a982378f3444","quote":"worden de woorden \"0,1316 euro\" vervangen door de woorden \"0,1579 euro\"."},{"id":"e21","sourceId":"mobility-allowance-ceiling-royal-decree-2020-03-26","passageId":"p-16f7f6eeb8ab2ca0a992744a","quote":"Publicatie: 6 april 2020"},{"id":"e22","sourceId":"mobility-allowance-ceiling-royal-decree-2020-03-26","passageId":"p-25408edea8ff105577f955e5","quote":"Art. 2. Dit besluit treedt in werking op de eerste dag van de maand die volgt op het verstrijken van een termijn van tien dagen die ingaat de dag na de bekendmaking ervan in het Belgisch Staatsblad."},{"id":"e23","sourceId":"mobility-allowance-ceiling-royal-decree-2020-03-26","passageId":"p-16f7f6eeb8ab2ca0a992744a","quote":"Inwerkingtreding : 1 mei 2020"},{"id":"e24","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-4746db85f08f33c27ef4746f","quote":"Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e25","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-3dd5dc2ffa780e7d52e631c4","quote":"24712 MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD"},{"id":"e26","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e27","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e28","sourceId":"pc124-cao-2016-02-11-travel-baremas","passageId":"p-2a03dae56bd7061af2337cd9","quote":"280 106,80 20,2440 36,8480 320 108,90 23,1360 42,1120"},{"id":"e29","sourceId":"pc124-cao-2016-02-11-travel-baremas","passageId":"p-8d994aa9657e5de7c9726964","quote":"Artikel 2. Deze cao heeft tot doel de cao van 12 juni Article 2. La présente CCT a pour but de modifier la"},{"id":"e30","sourceId":"pc124-cao-2016-02-11-travel-baremas","passageId":"p-9b9e9ab7b1f1726c8ca23618","quote":"2016. De barema's A en B geldig vanaf 1 februari 1er février 2016. Les barèmes A et B valables à partir"},{"id":"e31","sourceId":"pc124-cao-2016-02-11-travel-baremas","passageId":"p-d75b395b1f6d6ae1e89a6564","quote":"Artikel 5. Deze cao treedt in werking op 1 februari Article 5. La présente CCT entre en vigueur le"}],"actor":{"text":"PC 124 blue-collar workers whose actual total daily travel distance is at least 10 km.","evidenceIds":["e1","e2"]},"action":{"text":"HISTORICAL rule (1 July 2014 - 30 November 2019; the driver allowance and its accompanying rules until 30 April 2020, see timing): the mobility allowance is due for all kilometres actually travelled: for train users EUR 0.0870 times the kilometres on the rail card; for other means a base amount per km by total daily distance band (EUR 0.0516 for 0-59 km up to EUR 0.0723 for 260 km and more) times all kilometres; a worker driving staff outside working hours in an employer vehicle receives a corrected allowance of EUR 0.1316 per km from the first km for the whole trip, including the part driven alone; a driver not carrying staff receives the passenger allowance.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e11","e12"]},"conditions":[{"text":"Total actual daily distance of at least 10 km (driver rate: from the first km).","evidenceIds":["e2","e7","e8"]}],"exceptions":[{"text":"Existing at least equivalent expense arrangements for drivers remain applicable.","evidenceIds":["e8"]}],"timing":[{"text":"The train and distance-band amounts and the 10 km threshold applied from 1 July 2014 until the agreement was replaced from 1 December 2019.","evidenceIds":["e13","e14"]},{"text":"Driver allowance: by way of derogation from the start of the replacing agreement of 30 September 2019 on 1 December 2019, its art. 12 §4 gives the new driver rate of its art. 5 §5 (EUR 0.1579) effect only when the royal decree raising the mobility-allowance ceiling of the royal decree of 28 November 1969 to at least EUR 0.1579 enters into force, and until then keeps in force the corrected allowance of EUR 0.1316 per km actually travelled from the first km for a worker driving staff outside working hours in an employer vehicle, existing at least equivalent arrangements, two drivers above 2 hours per trip and the driver allowance for the whole trip. The royal decree of 26 March 2020 (Art. 1) replaced '0,1316 euro' by '0,1579 euro' in art. 19 of the royal decree of 28 November 1969; published in the Belgian Official Gazette on 6 April 2020, it entered into force on the first day of the month following ten days after publication (Art. 2), 1 May 2020. So EUR 0.1316 applied to drivers until 30 April 2020, while the passenger bands changed on 1 December 2019.","evidenceIds":["e15","e16","e17","e18","e19","e20","e21","e22","e23"]},{"text":"Binding force: the agreement of 12 June 2014 on travel costs (123377/CO/124) was made generally binding by the royal decree of 10 April 2015 (Art. 1), published in the Belgian Official Gazette of 6 May 2015. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement started on 1 July 2014, less than a year before 6 May 2015, so it bound all PC 124 employers and blue-collar workers from 1 July 2014.","evidenceIds":["e24","e25","e26","e27"]}],"quantities":[{"text":"Train EUR 0.0870/km; bands EUR 0.0516-0.0723/km; driver EUR 0.1316/km; two drivers required if a trip exceeds 2 hours.","evidenceIds":["e3","e5","e6","e7","e10"]},{"text":"Scale B annexed to the amending agreement of 11 February 2016 (valid from 1 February 2016) keeps these per-km mobility amounts, e.g. 280 km a day: passenger EUR 20.2440 (= 280 x 0.0723), driver EUR 36.8480 (= 280 x 0.1316).","evidenceIds":["e28","e30","e31","e29"]}],"limitations":["Research package rq-f9f38321b9358ee80066568d5846632c. The source is a PC 124 sectoral collective labour agreement (CAO/CCT), not legislation. PC 124 CAO of 12 June 2014 on travel-cost contributions (123377/CO/124), in force 1 July 2014 for an indefinite period, replacing chapter 15 of the 13 October 2011 agreement. HISTORICAL: it was replaced by the PC 124 travel-cost CAO of 30 September 2019 from 1 December 2019 (archived pc124-cao-2019-09-30-travel, Art. 12), and later travel agreements (2023, 2026) are archived; current rules must be taken from those instruments, not from this one. The 2014 agreement was made generally binding by the royal decree of 10 April 2015 archived as pc124-travel-cao-binding-2015-04-10 (Belgian Official Gazette of 6 May 2015; Art. 1 read), with effect from 1 July 2014 under art. 32 of the Act of 5 December 1968 (see timing); the replacing agreement of 30 September 2019 was made generally binding by the royal decree of 6 September 2020 archived as pc124-travel-cao-2019-binding-2020-09-06 (Belgian Official Gazette of 7 October 2020).","It was amended by the PC 124 agreement of 11 February 2016 (132620/CO/124, archived as pc124-cao-2016-02-11-travel-baremas, in force 1 February 2016, Art. 5), which replaced art. 3, second paragraph (route planner Google Maps instead of Mappy from 1 February 2016, Art. 3) and annexed new scales A and B adapted to the rail tariffs of 1 February 2016 (Art. 4). Its annexed scale B keeps the art. 5 per-km mobility amounts (see quantities); other index or rail-tariff scale documents of 2014-2019 are not archived and were not checked. The continuation of EUR 0.1316 for drivers under art. 12 §4 of the 2019 agreement is also recorded in lk-4c0758e1-a6d5-407f-b86e-24cff272902b, and the driver rate of EUR 0.1579 in force since 1 May 2020 in lk-5c6e3d64-05e7-47b7-a494-1af97f74784c and lk-4da50b71-aa03-4c62-a61d-d3dfbc2ae778. Proposition lk-626f9514-9255-4ffa-bcc1-726b7479ea6b covers art. 5 §4 (a worker travelling alone in a company vehicle), not the driver carrying staff.","LR5 improvement 2026-12-11: the end of the EUR 0.1316 driver allowance corrected from 30 November 2019 to 30 April 2020 (art. 12 §4 of the 2019 travel agreement and the royal decree of 26 March 2020, in force 1 May 2020), with title, action and a timing entry; the wrong pointer to lk-626f9514 for driver amounts replaced; the binding royal decree of 10 April 2015 (effect 1 July 2014) cited instead of the stale 'not archived' sentence; the amendment of 11 February 2016 and its unchanged per-km amounts added.","Research proposition only: not legal advice and no executable rule. Empty arrays do not establish that no conditions, exceptions, timing or quantities exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-38f2bf6f-693c-4449-8968-15c819e9a432

- inputSha256: `eeaf46d1b6083b7922298ebb7f59ecbc1f2c36b11dd027d7211135b4eab3dfe1`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-a/p-99259751474a5a78caf73956 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-afe74e8e30f4004fb79b57a3 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-638e29f8862107375ff24e08 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-2070dd04b192864bc462a631 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-87eb9dd7bed8e7ac61130178 (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-408aba2b2bdc7d3e78f698aa (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-13894706699c67e8ae12d0c3 (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-24a1683fb97071a42659221f (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-4a9e5ea5e179cd4bc81ce6b5 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-c2c0ae38e398888d86f59aae (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-0da968be700c53621d3c56b2 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-413664857022c437399ab350 (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-79954457e6b2d80951e2e9bf (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-c2885f53596d5e439543c582 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-98757d8e8c1759f5d686f794 (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-690f3e0d762ca1fef3c8bb73 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-3874b65e820b4486bed8247a (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-5b2d817a0ef729f2b1a03ed0 (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-d7cb1aed208936c2a13a36d8 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-38f2bf6f-693c-4449-8968-15c819e9a432","kind":"financial","title":"PC 124 tool wear allowance and tools supplied by shell-construction firms","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-afe74e8e30f4004fb79b57a3","quote":"Een vergoeding wegens slijtage aan gereedschap ten belope van 0,035 EUR per uur werkelijke arbeid dient uitgekeerd te worden aan de metselaars die op de bouwplaats in het bezit zijn van het gereedschap vermeld in de lijst die op hen betrekking heeft."},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-afe74e8e30f4004fb79b57a3","quote":"Een vergoeding wegens slijtage aan gereedschap ten belope van 0,04 EUR per uur werkelijke arbeid dient uitgekeerd te worden aan de timmerlieden en timmerlieden-bekisters van ruwbouwondernemingen"},{"id":"e3","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-afe74e8e30f4004fb79b57a3","quote":"De betaling van de vergoeding wegens slijtage aan gereedschap wordt afhankelijk gesteld van het bezitten van alle in de lijst opgenomen werktuigen."},{"id":"e4","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-afe74e8e30f4004fb79b57a3","quote":"Het gebeurlijk ontbreken van bepaalde werktuigen die niet noodzakelijk zijn voor het uitvoeren van een werk op een bepaalde dag, mag geen reden betekenen om de vergoeding niet te betalen."},{"id":"e5","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-afe74e8e30f4004fb79b57a3","quote":"De vergoedingen moeten tweemaal per jaar worden uitgekeerd : dit wil zeggen respectievelijk op 15 april en 15 oktober (wanneer de arbeider niet meer tot het bedrijf behoort, dient men hem het verschuldigde bedrag uit te betalen tegelijk met de eindloonafrekening)."},{"id":"e6","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-afe74e8e30f4004fb79b57a3","quote":"De ruwbouwondernemingen zijn verplicht aan de grondwerkers en ijzervlechters alle gereedschappen ter hand te stellen die zij voor hun werk nodig hebben."},{"id":"e7","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-87eb9dd7bed8e7ac61130178","quote":"Art. 3. A. Vergoeding voor slijtage aan gereedschap"},{"id":"e8","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-408aba2b2bdc7d3e78f698aa","quote":"metselaars, die op de bouwplaats in het bezit zijn van het gereedschap,"},{"id":"e9","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-408aba2b2bdc7d3e78f698aa","quote":"timmerlieden en timmerlieden-bekisters van ruwbouwondernemingen,"},{"id":"e10","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-13894706699c67e8ae12d0c3","quote":"wil zeggen respectievelijk op 15 april en 15 oktober (wanneer de"},{"id":"e11","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-13894706699c67e8ae12d0c3","quote":"ijzervlechters alle gereedschappen ter hand te stellen die zij voor hun"},{"id":"e12","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-c2c0ae38e398888d86f59aae","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e13","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-413664857022c437399ab350","quote":"MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD 23725"},{"id":"e14","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-98757d8e8c1759f5d686f794","quote":"onder het nummer 123026/CO/124)"},{"id":"e15","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-5b2d817a0ef729f2b1a03ed0","quote":"1 juli 2014 en vervangt de hoofdstukken XI, XIV, XVI en XVII van de"},{"id":"e16","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-5b2d817a0ef729f2b1a03ed0","quote":"Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat"},{"id":"e17","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e18","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e19","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-408aba2b2bdc7d3e78f698aa","quote":"6o Une indemnité pour usure d’outils de 0,035 EUR l’heure de travail"},{"id":"e20","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-408aba2b2bdc7d3e78f698aa","quote":"effectif est due aux ouvriers charpentiers et charpentiers-coffreurs 0,04 EUR per uur werkelijke arbeid dient uitgekeerd te worden aan de"},{"id":"e21","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-13894706699c67e8ae12d0c3","quote":"wordt afhankelijk gesteld van het bezitten van alle in de lijst"}],"actor":{"text":"PC 124 employer of blue-collar workers of the listed trades (marble and stone workers, joiners, plumbers-zinc workers, plasterers, carpenters, masons, floor layers and others) who possess all tools on the list for their trade (for masons and shell-construction carpenters: on site); and shell-construction firms employing earthworkers and steel fixers (duty to supply the tools).","evidenceIds":["e1","e2","e3","e6","e7","e8","e9","e11","e21"]},"action":{"text":"Must pay a tool-wear allowance per hour of actual work; shell-construction firms must supply all necessary tools to earthworkers and steel fixers.","evidenceIds":["e1","e2","e6","e7","e11"]},"conditions":[{"text":"Payment depends on owning all tools on the list; occasional absence of tools not needed for that day's work is no reason to refuse payment.","evidenceIds":["e3","e4"]}],"timing":[{"text":"Paid twice a year, on 15 April and 15 October; on leaving, with the final pay settlement.","evidenceIds":["e5","e10"]},{"text":"Art. 29 of the agreement of 13 October 2011 (chapter XIV) applied until 30 June 2014. From 1 July 2014 art. 8 of the PC 124 agreement of 12 June 2014 on various working conditions (123026/CO/124, indefinite duration) replaces chapters XI, XIV, XVI and XVII of the 2011 agreement, and art. 3 of the 2014 agreement repeats the tool-wear allowance per hour of actual work for the same trades (masons EUR 0.035, shell-construction carpenters EUR 0.04), the condition of owning all listed tools, payment on 15 April and 15 October, and the duty of shell-construction firms to supply earthworkers and steel fixers with all tools. That agreement was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 29 April 2015), which reproduces it as its annex; under art. 32 of the Act of 5 December 1968 the decree takes effect from the agreement's entry into force but never more than one year before its publication, so from 1 July 2014.","evidenceIds":["e7","e8","e9","e10","e11","e12","e13","e14","e15","e16","e17","e18"]}],"quantities":[{"text":"0.035 or 0.04 EUR per hour of actual work depending on trade (e.g. masons 0.035, shell-construction carpenters 0.04), in the 2011 text and unchanged in art. 3 of agreement 123026/CO/124 from 1 July 2014.","evidenceIds":["e1","e2","e7","e19","e20","e8","e9"]}],"limitations":["Archived Belgisch Staatsblad text of the royal decree of 20 September 2012 making binding the PC 124 collective agreement of 13 October 2011 on working conditions (in force 1 January 2011, indefinite duration per Art. 35). Chapter XIV (art. 29, tools) was replaced from 1 July 2014 by art. 3 of agreement 123026/CO/124, which repeats the rule and the amounts for the trades named here (see timing).","Amounts: the 2011 amounts are repeated unchanged in art. 3 of agreement 123026/CO/124, in force from 1 July 2014 and generally binding; art. 3 contains no indexation clause (unlike art. 5 on board and lodging). Amendments of 123026 after 2019 were not searched for. [Corrected 2026-12-11: this line used to say the amounts were historical and subject to indexation, which art. 3 does not support.]","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule.","Update 2026-12-10 (Opus): the PC 124 agreement of 12 June 2014 on various working conditions (123026/CO/124) is archived as pc124-cao-2014-06-12-board-lodging and was read. Its art. 8 puts it in force on 1 July 2014 and replaces chapters 11, 14, 16 and 17 of the agreement of 13 October 2011 (protective clothing, tools, board and lodging, medical selection and tachograph). Art. 3 of the 2014 agreement repeats the tool-wear allowance, the list condition, the payment dates and the duty of shell-construction firms; the amounts for the trades named here (masons EUR 0.035, shell-construction carpenters EUR 0.04) are unchanged. The 2011 text recorded here is history from 1 July 2014; the 2014 binding royal decree is now archived (see the follow-up of 2026-12-10).","Follow-up 2026-12-10: the royal decree of 10 April 2015 making agreement 123026/CO/124 generally binding is now archived as pc124-cao-binding-2015-04-10-working-conditions-123026 (Gazette of 29 April 2015, pages 23725 to 23728, French and Dutch in two columns) and was read; a timing entry quoting it and art. 32 of the Act of 5 December 1968 was added, and art. 3 of the annexed text was added to the actor, action and payment timing. This replaces the earlier statements that the 2014 agreement or its binding decree was not archived or not checked. The decree date and Gazette date in the FPS Employment posting sheet (guidance: royal decree of 21 April 2015, Gazette 8 May 2015) are wrong; the Gazette shows 10 April 2015 and 29 April 2015. The effective date from 1 July 2014 is this reader's application of art. 32, for the reviewer to confirm. The only later amendment of 123026 seen in the archive is the agreement of 30 September 2019 (155211/CO/124, printed on the first page of pc124-cao-binding-2020-03-06-worker-categories-155214, passage p-96e003066a128ab2a4de4261), which adds a chapter Vbis (code 95 driver training costs borne by the employer, from 1 September 2019) and changes nothing else; amendments after 2019 were not searched for.","LR5 improvement 2026-12-11: the unsupported 'subject to indexation' limitation was replaced (art. 3 of 123026/CO/124, passages p-87eb9dd7bed8e7ac61130178 and p-408aba2b2bdc7d3e78f698aa, has fixed amounts and no indexation clause); the 2014 amounts for masons and shell-construction carpenters are quoted in the quantities; the actor now says it is the worker who possesses the listed tools and adds the shell-construction firms' duty to supply tools.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-4126323b-c74e-4de9-aa44-f19ca53a404e

- inputSha256: `803c922e6293ac5d58ce5b1ad06aa3ebac329e5a4755f352d867fed4e4680fa0`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-a/p-f2508cdd54ddf66605b8e6a5 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-882fa18d3cbeb63fe9f2c651 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-5a5776d92f1fffe336215e5b (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-3fe03841ddcede5f989af9e3 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-2df1826967734ad49ebf559c (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-9c80802500f02a3c75c49c3c (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-68550cecf3f2c69f0b4e8c77 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-ae0c654c1f1a29d990439f52 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-aad22f4b428cc007967513b0 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-903b1e9eb15ce8d0a59f77f6 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-99bd15ab06a6e7227a7487f4 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-07dc62f8c19c9365ba773406 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-29b88c4a09599f34b1290995 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-3a06133e552139c674bdb00f (context), pc124-wage-supplements-cao-binding-2015-04-10/p-4e02ea4cd78163852cdb8e4c (context), pc124-wage-supplements-cao-binding-2015-04-10/p-d7fb04535dfe3b853a1fb17b (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-fd58d9118fc006509f5857f0 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-e2e8b457c1ae1751f7cca34f (context), pc124-wage-supplements-cao-binding-2015-04-10/p-7a5ef7877bc1f9e45de50333 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-6606ba3411b9e510e733ee83 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-6c0f9d22cc19a38477e939f5 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-2e0e9c2149be74c81b5839dc (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-d48b0ff3e2349efc67b77c9a (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-f570259461c14d93bcf677e9 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-98289d18cea630c10b4f5fc9 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-167b1a9f743ac0ebbba20037 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-66bcf6b3bc44746783360b19 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-4126323b-c74e-4de9-aa44-f19ca53a404e","kind":"financial","title":"PC 124 troublesome or arduous work supplements (list B: roofing, heavy drills, paving, lime stabilisation) and compressed-air shifts: 2011 art. 23 B, same wording as art. 3 B of agreement 123049/CO/124 from 1 July 2014","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-882fa18d3cbeb63fe9f2c651","quote":"Werkzaamheden van arbeiders belast met werken van effectieve dakbedekking . . . . . 4"},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-882fa18d3cbeb63fe9f2c651","quote":"Bedienen van een pneumatische boorhamer of betonbreker van minstens 15 kilo . . . . . 15"},{"id":"e3","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-882fa18d3cbeb63fe9f2c651","quote":"Bestratingwerken . . . . . 10"},{"id":"e4","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-882fa18d3cbeb63fe9f2c651","quote":"Grondstabilisatiewerken met kalk met inbegrip van de chauffeurs doorlopend tewerkgesteld op een der gelijke bouwplaats . . . . . 25"},{"id":"e5","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-882fa18d3cbeb63fe9f2c651","quote":"Werken in samengeperste lucht :"},{"id":"e6","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-882fa18d3cbeb63fe9f2c651","quote":"0 tot 1.250 g/cm2 . . . . . 50"},{"id":"e7","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-5a5776d92f1fffe336215e5b","quote":"0 tot 1.250 g/cm2 : 3 ploegen van 8 uur"},{"id":"e8","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-5a5776d92f1fffe336215e5b","quote":"2.501 tot 3.000 g/cm2 : 8 ploegen van 3 uur"},{"id":"e9","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-5a5776d92f1fffe336215e5b","quote":"Voor de werken waarbij men zich bedient van botten of dijlaarzen, moeten deze door de werkgever ver-schaft worden."},{"id":"e10","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-9c80802500f02a3c75c49c3c","quote":"Art. 35. Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2011"},{"id":"e11","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-aad22f4b428cc007967513b0","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e12","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-aad22f4b428cc007967513b0","quote":"wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,"},{"id":"e13","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-aad22f4b428cc007967513b0","quote":"de loontoeslagen (1)"},{"id":"e14","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-99bd15ab06a6e7227a7487f4","quote":"MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD 24699"},{"id":"e15","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-29b88c4a09599f34b1290995","quote":"onder het nummer 123049/CO/124)"},{"id":"e16","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-d7fb04535dfe3b853a1fb17b","quote":"1 juli 2014 en vervangt de hoofdstukken X, XII en XIII van de collectieve"},{"id":"e17","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-d7fb04535dfe3b853a1fb17b","quote":"Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat"},{"id":"e18","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e19","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e20","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-7a5ef7877bc1f9e45de50333","quote":"B. Liste des travaux incommodes ou pénibles B. Lijst der hinderlijke of lastige werken"},{"id":"e21","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-7a5ef7877bc1f9e45de50333","quote":"Travaux des ouvriers chargés effectivement des travaux de couver- Werkzaamheden van arbeiders belast met werken van effectieve"},{"id":"e22","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-7a5ef7877bc1f9e45de50333","quote":"ture .................................................................................................................. 4 dakbedekking ................................................................................................ 4"},{"id":"e23","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-7a5ef7877bc1f9e45de50333","quote":"Maniement du marteau pneumatique perforateur ou brise béton d’au Bedienen van een pneumatische boorhamer of betonbreker van"},{"id":"e24","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-7a5ef7877bc1f9e45de50333","quote":"moins 15 kilos .............................................................................................. 15 minstens 15 kilo .......................................................................................... 15"},{"id":"e25","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-7a5ef7877bc1f9e45de50333","quote":"Travaux de pavage ................................................................................. 10 Bestratingwerken .................................................................................... 10"},{"id":"e26","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-7a5ef7877bc1f9e45de50333","quote":"Travaux de stabilisation de sol à la chaux, y compris les chauffeurs Grondstabilisatiewerken met kalk met inbegrip van de chauffeurs"},{"id":"e27","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-7a5ef7877bc1f9e45de50333","quote":"occupés en permanence sur ce genre de chantiers .............................. 25 doorlopend tewerkgesteld op een dergelijke bouwplaats .................. 25"},{"id":"e28","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6606ba3411b9e510e733ee83","quote":"Travail dans l’air comprimé : Werken in samengeperste lucht :"},{"id":"e29","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6606ba3411b9e510e733ee83","quote":"- 0 à 1 250 g/cm .................................................................................... 50 - 0 tot 1 250 g/cm2 .................................................................................. 50"},{"id":"e30","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6606ba3411b9e510e733ee83","quote":"- 0 à 1 250 g/cm2 : 3 équipes de 8 heures; - 0 tot 1 250 g/cm2 : 3 ploegen van 8 uur;"},{"id":"e31","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6606ba3411b9e510e733ee83","quote":"- 2 501 à 3 000 g/cm2 : 8 équipes de 3 heures; - 2 501 tot 3 000 g/cm2 : 8 ploegen van 3 uur."},{"id":"e32","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6606ba3411b9e510e733ee83","quote":"Pour les travaux où l’on se sert de bottes ou de cuissardes, celles-ci Voor de werken waarbij men zich bedient van botten of dijlaarzen,"},{"id":"e33","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6606ba3411b9e510e733ee83","quote":"doivent être fournies par l’employeur. moeten deze door de werkgever verschaft worden."},{"id":"e34","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-2e0e9c2149be74c81b5839dc","quote":"Inhoudstafel van 11 oktober 2012"},{"id":"e35","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-d48b0ff3e2349efc67b77c9a","quote":"20 SEPTEMBER 2012. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 13 oktober 2011"},{"id":"e36","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e37","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-f2508cdd54ddf66605b8e6a5","quote":"Art. 23. Zoals voor artikel 22 zijn de aangegeven loonbijslagen wegens de bijzondere aard van deze werken alleen maar verschuldigd voor de tijd waarin bedoelde werken worden uitgevoerd."},{"id":"e38","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-66bcf6b3bc44746783360b19","quote":"Art. 3. Comme pour l’article 2, c’est en raison de la nature spéciale Art. 3. Zoals voor artikel 2 zijn de aangegeven loonbijslagen wegens"},{"id":"e39","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-66bcf6b3bc44746783360b19","quote":"de ce genre de prestations que les suppléments de salaires indiqués ne de bijzondere aard van deze werken alleen maar verschuldigd voor de"},{"id":"e40","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-66bcf6b3bc44746783360b19","quote":"sont dus que pour le temps pendant lequel les travaux en cause sont tijd waarin bedoelde werken worden uitgevoerd."}],"actor":{"text":"PC 124 workers performing works on list B (troublesome or arduous works) of Art. 23 of the 2011 agreement (art. 3 of agreement 123049/CO/124 from 1 July 2014).","evidenceIds":["e1","e20"]},"action":{"text":"Are entitled to the listed percentage supplements; the employer must supply boots or thigh boots where such works require them.","evidenceIds":["e1","e9","e21","e32","e33"]},"conditions":[{"text":"Due only for the time during which the works are actually performed (2011 Art. 23, first paragraph; art. 3, first paragraph of agreement 123049/CO/124 from 1 July 2014).","evidenceIds":["e37","e38","e39","e40"]},{"text":"Effective roofing work: 4%; paving works: 10%; operating a pneumatic drill or concrete breaker of at least 15 kg: 15%; soil stabilisation with lime: 25%.","evidenceIds":["e1","e2","e3","e4","e21","e22","e23","e24","e25","e26","e27"]},{"text":"Work in compressed air: supplements from 50% (0-1,250 g/cm2) upward with pressure.","evidenceIds":["e5","e6","e28","e29"]}],"timing":[{"text":"Compressed-air work is organised in shifts: 3 shifts of 8 hours at 0-1,250 g/cm2 up to 8 shifts of 3 hours at 2,501-3,000 g/cm2.","evidenceIds":["e7","e8","e30","e31"]},{"text":"Art. 23 of the agreement of 13 October 2011 applied in this wording from 1 January 2011 until 30 June 2014. From 1 July 2014 art. 8 of the PC 124 agreement of 12 June 2014 on wage supplements (123049/CO/124), concluded for an indefinite period, replaces chapters X, XII and XIII of the 2011 agreement, and its art. 3 repeats the rule with the same wording, works and percentages. That agreement was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 6 May 2015, second edition), which reproduces it as its annex; under art. 32 of the Act of 5 December 1968 the decree takes effect from the agreement's entry into force but never more than one year before its publication, so from 1 July 2014. For employers outside the signatory organisations the 2011 wording applied only from 11 October 2011: the royal decree of 20 September 2012 making the agreement generally binding was published in the Belgian Official Gazette of 11 October 2012, and under art. 32 of the Act of 5 December 1968 it cannot take effect more than one year before its publication; before that the agreement bound only the signatory organisations and their member employers, from its entry into force (art. 19, 1° of that Act).","evidenceIds":["e10","e11","e12","e13","e14","e15","e16","e17","e18","e19","e35","e34","e36"]}],"limitations":["Archived Belgisch Staatsblad text of the royal decree of 20 September 2012 making binding the PC 124 collective agreement of 13 October 2011 on working conditions (in force 1 January 2011, indefinite duration per Art. 35). Chapter X (arts. 22-24) was replaced from 1 July 2014 by art. 8 of the PC 124 agreement of 12 June 2014 on wage supplements (123049/CO/124), whose art. 3 B repeats list B with the same rows, percentages, shifts and boots duty (see timing).","Only selected rows are recorded; the other list B rows (glass wool, breakers and pneumatic hammers, joint blowing, road asphalting, thermal lance) are in lk-b9fead0b-a2de-416c-b2d2-c74fd023fe64 and list A (unhealthy works) in lk-47eacb02-0a9b-47d5-b6bf-b8ae66dcef11. The cumulation rule (Art. 24; art. 4 of agreement 123049 from 1 July 2014: not within the same article, total at most 50% of the normal wage) is in lk-0ffcc0dc-3590-432a-ba7c-a409b4974031.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule.","[Last sentence superseded by the LR5 improvement of 2026-12-11: chapter 10 was replaced from 1 July 2014 by agreement 123049/CO/124, now archived; text kept for history.] Second-reader check 2026-12-08: title corrected from \"unhealthy or arduous\" to \"troublesome or arduous (Art. 23, list B)\": every recorded row comes from list B (hinderlijke of lastige werken); list A (unhealthy works) is not recorded here. Art. 23 also says these supplements are due only for the time the works are performed. No replacement of chapter 10 was found in the archive.","LR5 improvement 2026-12-11: currency settled from the archived binding text. The royal decree of 10 April 2015 (Gazette of 6 May 2015, second edition) makes agreement 123049/CO/124 generally binding; its art. 8 replaces chapters X, XII and XIII of the 2011 agreement from 1 July 2014, and its art. 3 B repeats the rows recorded here (roofing 4%, pneumatic drill or breaker of at least 15 kg 15%, paving 10%, lime stabilisation 25%, compressed air 50% to 300% with 3 shifts of 8 hours up to 8 shifts of 3 hours) and the boots duty with the same wording. 2014 quotations, a timing entry and legalValidity (2011-01-01, open-ended) were added; the 2011 text is history until 30 June 2014 and the same rule applies from 1 July 2014. The effective date under art. 32 of the Act of 5 December 1968 is this reader's application. No later amendment of agreement 123049 was found in the archive.","LR5 improvement 2026-12-11 (re-review of package lp-3d277fcbb4253fbde9776d6a): the 2011 dating now separates the agreement's own entry into force (1 January 2011, Art. 35; binding on the signatory organisations and their member employers under art. 19, 1° of the Act of 5 December 1968) from its generally binding effect: the royal decree of 20 September 2012 was published in the Belgian Official Gazette of 11 October 2012 (passage p-2e0e9c2149be74c81b5839dc, 'Inhoudstafel van 11 oktober 2012'), and art. 32 of that Act limits its retroactive effect to one year before publication, so the 2011 wording bound all PC 124 employers only from 11 October 2011 (this reader's application). entryIntoForce stays 2011-01-01; the timing entry and the legalValidity note say this.","LR5 improvement 2026-12-11 (re-review of package lp-3d277fcbb4253fbde9776d6a): the rule that the list B supplements are due only for the time the works are actually performed is now a condition quoting 2011 Art. 23 and art. 3 of agreement 123049/CO/124; before, it was stated only in the partly superseded second-reader note.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2011-01-01","evidenceIds":["e10","e35","e34","e36","e18","e19"],"note":"Entry into force of the agreement of 13 October 2011 (Art. 35), which first carried this rule in the wording recorded here. It bound the signatory organisations and their member employers from that date (art. 19, 1° of the Act of 5 December 1968); the royal decree of 20 September 2012 making it generally binding was published in the Belgian Official Gazette of 11 October 2012, so under art. 32 of that Act it bound all PC 124 employers only from 11 October 2011 (this reader's application)."},"applicationUntil":{"status":"OPEN_ENDED","note":"The 2011 wording applied until 30 June 2014; from 1 July 2014 the same rule is art. 3 B of agreement 123049/CO/124, concluded for an indefinite period (art. 8). No end date and no amending or replacing agreement were found in the archive; amendments outside the archive were not searched."},"verifiedOn":"2026-12-11"},"lifecycle":{"state":"ACTIVE","reason":"Rule in force: 2011 wording until 30 June 2014 and the same wording as art. 3 B of agreement 123049/CO/124 (generally binding by the royal decree of 10 April 2015) from 1 July 2014."}}
```

## lk-466e3159-65c2-42ba-98e3-7bfc553d166a

- inputSha256: `c08f1fb627e2d8adba0eb905717c9c21f484a62768e46798d6a141e7a36bf907`
- dependencyDigests: `{}`
- passages: civil-code-book-7-act-2026/p-2adfa98631eea0f9c49a610b (context), civil-code-book-7-act-2026/p-471ef16c342d590e9bf8c2af (cited), civil-code-book-7-act-2026/p-f83c490f687b0bcb32f8ecca (context)

```json
{"schemaVersion":"1.1.0","id":"lk-466e3159-65c2-42ba-98e3-7bfc553d166a","kind":"obligation","title":"Book 7 consumer repair or replacement includes removal and reinstallation","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-book-7-act-2026","passageId":"p-471ef16c342d590e9bf8c2af","quote":"Wanneer een herstelling of een vervanging de verwijdering vereist van het consumptiegoed dat in overeenstemming met zijn aard en doel was geïnstalleerd voordat het conformiteitsgebrek aan het licht kwam, omvat de verbintenis tot herstelling of vervanging van het consumptiegoed de verwijdering van het niet-conforme consumptiegoed en de installatie van een vervangend of hersteld consumptiegoed of het betalen van de kosten van de verwijdering en installatie."}],"actor":{"text":"Undertaking responsible for repair or replacement of a consumer good.","evidenceIds":["e1"]},"action":{"text":"Where necessary to remove a consumer good installed consistently with its nature and purpose before the defect emerged, repair or replacement includes removal and installation of the repaired or replacement good, or payment of those costs.","evidenceIds":["e1"]},"limitations":["Research package rq-2bba7b9fe2b20564c70769c45489c001. Act of 22 July 2026, NUMAC 2026005775. General Book 7 commencement 1 September 2027, subject to articles 49 and 50; verify authentic current text and transition.","Article 7.2.55 concerns consumer goods, not automatically every construction service or immovable work.","Independent review required. No executable rule; empty collections do not imply absence.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from civil-code-book-7-act-2026 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-5fc145fc-68ec-4a5f-b3f9-d481af35f95f

- inputSha256: `6474090e7437c0931a04e432806aa01ad40891dbc019b72b28beeb6a0a1dd300`
- dependencyDigests: `{}`
- passages: procurement-execution-rules-2013/p-5e6464ec498059f16dc1e739 (context), procurement-execution-rules-2013/p-53eb6b234052217936e49e2a (cited), procurement-execution-rules-2013/p-34e0145a00c17725cb55a2f9 (context), procurement-execution-rules-2013/p-ff7b03ef762392d0bfadf8bd (context), procurement-execution-rules-2013/p-bf355b96ce2626d94c21c835 (cited), procurement-execution-rules-2013/p-8d82c9f6a3a69ce72bbd158e (context), procurement-execution-rules-2013/p-2243daaf7e88c9c65cd0a3bc (context), procurement-execution-rules-2013/p-13520a31e0b7068cdf33235a (cited), procurement-execution-rules-2013/p-f883e0991051e43ee029f500 (cited), procurement-execution-rules-2013/p-4444dc1806b41c544e15e9f6 (context), procurement-execution-rules-2013/p-5c2d4a798845aba6825096cd (context), procurement-execution-rules-2013/p-35bfbb6cc2a21ad20599fa07 (cited), procurement-execution-rules-2013/p-d080b59fa98c13d2ec0983d5 (context), civil-code-book-7-act-2026/p-e0aa97535dcff3ab9446455a (context), civil-code-book-7-act-2026/p-d281bc665e87b0d940f4d2a4 (cited), civil-code-book-7-act-2026/p-2c26db7cc75caf9bf69ed9e2 (context), civil-code-book-7-act-2026/p-1477e804e70ba716e80208d2 (cited), civil-code-book-7-act-2026/p-4e0b07968594dcc79e269c00 (context), civil-code-book-7-act-2026/p-9b050d20d4c883a5b70e6267 (context), civil-code-book-7-act-2026/p-a1b1b703e0b194d9db44abbe (cited), civil-code-book-7-act-2026/p-5b6ea5b8f1133c3afcd8e3f1 (context), civil-code-book-7-act-2026/p-5d7861071eca0259415835fd (context), civil-code-book-7-act-2026/p-70a9addc495eb6389eccae37 (cited), civil-code-book-7-act-2026/p-231f8eb57d4d9d76bf27b425 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5fc145fc-68ec-4a5f-b3f9-d481af35f95f","kind":"obligation","title":"Royal decree of 14 January 2013 (general implementing rules for public contracts) art. 84 § 2: from provisional acceptance, and without prejudice to its duties during the guarantee period, the contractor of a public works contract is liable for the stability of the work and the proper execution of the works under old Civil Code arts. 1792 and 2270 (repealed from 1 September 2027 by the Act of 22 July 2026)","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-780d9ef1-f339-41fe-8732-1c158757b304","REG-4e0f2326-13fa-43e4-9c47-686b9783b0a4","REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"procurement-execution-rules-2013","passageId":"p-53eb6b234052217936e49e2a","quote":"is de aannemer aansprakelijk voor de stevigheid van het bouwwerk en voor de goede uitvoering van de werken, overeenkomstig de artikelen 1792 en 2270 van het Burgerlijk Wetboek."},{"id":"e2","sourceId":"procurement-execution-rules-2013","passageId":"p-bf355b96ce2626d94c21c835","quote":"Hetzelfde geldt wanneer de aannemer bij het verstrijken van de waarborgtermijn zijn verplichtingen overeenkomstig artikel 84, § 2, niet nakomt."},{"id":"e3","sourceId":"procurement-execution-rules-2013","passageId":"p-13520a31e0b7068cdf33235a","quote":"Dit besluit regelt de uitvoering van de opdrachten die onder het toepassings gebied van titels 2 en 3 van de wet en van titel 2 van de wet defensie en veiligheid vallen."},{"id":"e4","sourceId":"procurement-execution-rules-2013","passageId":"p-13520a31e0b7068cdf33235a","quote":"is dit besluit niet toepasselijk op de opdrachten waarvan het geraamd bedrag het bedrag van 30.000 euro niet bereikt."},{"id":"e5","sourceId":"procurement-execution-rules-2013","passageId":"p-f883e0991051e43ee029f500","quote":"is dit besluit, ongeacht het geraamde bedrag van de opdracht, niet toepasselijk op:"},{"id":"e6","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"Er mag slechts worden afgeweken van de andere verplichte bepalingen dan die bedoeld in de paragrafen 2 en 3 van dit artikel in behoorlijk verantwoorde gevallen, voor zover de bijzondere eisen van de opdracht dit noodzakelijk maken."},{"id":"e7","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"De afwijkingen op de artikelen 10, 12, 13, 18, 25 tot 30, 38/9, §§ 1 tot 3, 38/10, §§ 1 tot 3, 44 tot 61, 66, 68, 70 tot 73, 78, 79 tot 81, 84, 86, 96, 121, 123, 151 en 154 worden echter wel uitdrukkelijk gemotiveerd in het bestek. Indien deze motivering ontbreekt, wordt de afwijking voor niet geschreven gehouden."},{"id":"e8","sourceId":"civil-code-book-7-act-2026","passageId":"p-d281bc665e87b0d940f4d2a4","quote":"de artikelen 1787 tot 1797;"},{"id":"e9","sourceId":"civil-code-book-7-act-2026","passageId":"p-1477e804e70ba716e80208d2","quote":"artikel 2270;"},{"id":"e10","sourceId":"civil-code-book-7-act-2026","passageId":"p-a1b1b703e0b194d9db44abbe","quote":"Deze wet treedt in werking op de eerste dag van de twaalfde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e11","sourceId":"civil-code-book-7-act-2026","passageId":"p-70a9addc495eb6389eccae37","quote":"De Koning is bevoegd om elke wettelijke bepaling te wijzigen om de verwijzing naar een bepaling van het oud Burgerlijk Wetboek te vervangen door de overeenkomstige bepalingen van het Burgerlijk Wetboek."}],"actor":{"text":"The contractor (aannemer) of a public works contract within the decree's scope.","evidenceIds":["e1","e3"]},"action":{"text":"Is liable, from provisional acceptance, for the stability of the work and the proper execution of the works, in accordance with old Civil Code arts. 1792 and 2270.","evidenceIds":["e1"]},"conditions":[{"text":"If at the end of the guarantee period the contractor does not meet its obligations under art. 84 § 2, the contracting authority may, after formal notice by report, carry out or have carried out the works for its account (art. 87 § 3, second sentence).","evidenceIds":["e2"]},{"text":"Derogation in the contract documents only in duly justified cases where the special requirements of the contract make it necessary, and expressly justified in the specifications, failing which it is deemed unwritten unless the contract is signed by the parties (art. 9 § 4).","evidenceIds":["e6","e7"]}],"exceptions":[{"text":"Applies only to public contracts within the decree's scope: contracts within titles 2 and 3 of the Public Procurement Act and title 2 of the Defence and Security Act (art. 5, first paragraph); not to contracts whose estimated amount does not reach EUR 30,000, without prejudice to art. 6 § 5 (contract documents may declare non-mandatory provisions applicable) (art. 5, second paragraph); not, whatever their amount, to the contracts listed in art. 6 § 1. Private works for private clients are outside it.","evidenceIds":["e3","e4","e5"]}],"timing":[{"text":"From provisional acceptance. The referenced old Civil Code arts. 1792 and 2270 are repealed from 1 September 2027 (Act of 22 July 2026, arts. 45 and 50; art. 44 empowers the King to update references).","evidenceIds":["e1","e8","e9","e10","e11"]}],"limitations":["Civil Code references: the Act of 22 July 2026 repeals old Civil Code arts. 1787 to 1797 (thus art. 1792) and art. 2270 (art. 45, 48° and 82°) from its entry into force on the first day of the twelfth month after its publication (art. 50), i.e. 1 September 2027 given the publication on 23 September 2026 shown in its Justel header; its art. 49 keeps the previous rules for the future effects of earlier legal acts and facts and, unless the parties agree otherwise, for later acts and facts relating to an obligation arising from an earlier one; art. 44 empowers the King to replace references to the old Civil Code. The archived decree (text to 16 September 2024) still refers to arts. 1792 and 2270; no updating royal decree was found in the archive, and how the reference reads for contracts after 1 September 2027 is unknown.","The duration and content of the liability under arts. 1792 and 2270 are not restated here. Contract documents may derogate from this provision only in duly justified cases where the special requirements of the contract make it necessary (art. 9 § 4, first paragraph); the list of derogations is stated at the start of the specifications. The contract documents of a specific tender must be read for the rules that actually apply. Derogations from art. 84 must also be expressly justified in the specifications; without that justification the derogation is deemed unwritten, except in a contract signed by the parties (art. 9 § 4, third and fourth paragraphs).","Source: royal decree of 14 January 2013 laying down the general implementing rules for public contracts (algemene uitvoeringsregels), archived Justel consolidated Dutch text ('Inwerkingtreding : 1 juli 2013'; text updated to 16 September 2024; amended by royal decrees of 2014, 2017, 2018, 2023 and 2024). Some quotes were cut short where an earlier extraction had decoded characters wrongly. Amendments after 16 September 2024 and force on 9 December 2026 were not verified.","For Flie: An accepted work order in Flie is an internal sign-off, not a statutory provisional or final acceptance; Flie must not label it as such. Weather days recorded in Flie are internal records.","LR5 improvement 2026-12-16: split from the compound record lk-e94a1114-409c-495b-a225-4cc82c50d931, which two blind Opus initial reviews (run-lr5-opus-w7-a55c-a and -b, package lp-a55c4221f12de617be2c7543) found combined arts. 64, 65 § 2 and 84 with different scopes, actors and triggers; this record states art. 84 § 2 (stability and proper-execution liability from provisional acceptance under old Civil Code arts. 1792 and 2270). Quotations re-checked against the archived text; the art. 5-6 scope, the art. 9 derogation rules and the 1 September 2027 Civil Code repeal are recorded. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from procurement-execution-rules-2013 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-e94a1114-409c-495b-a225-4cc82c50d931","evidenceIds":["e1"],"note":"Atomic successor: art. 84 § 2 (stability and proper-execution liability from provisional acceptance under old Civil Code arts. 1792 and 2270)."}]}
```

## lk-676edce7-7de4-41e5-b939-fbdc1ed3e0bb

- inputSha256: `76d296766ee5e5e1ffd35147aadff2e6e39af1f468d3687365246703b7fafbed`
- dependencyDigests: `{}`
- passages: civil-code-book-7-act-2026/p-a272e4b4b423b2940a3ca0ee (context), civil-code-book-7-act-2026/p-00287c2f0a90f40f5fbb8765 (cited), civil-code-book-7-act-2026/p-75b24971ea3317c65b08bd7c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-676edce7-7de4-41e5-b939-fbdc1ed3e0bb","kind":"financial","title":"Book 7 agreed immovable rent indexation ceiling","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-book-7-act-2026","passageId":"p-00287c2f0a90f40f5fbb8765","quote":"Deze aanpassing wordt alleen gedaan als de belanghebbende partij daar schriftelijk om verzoekt."},{"id":"e2","sourceId":"civil-code-book-7-act-2026","passageId":"p-00287c2f0a90f40f5fbb8765","quote":"Als partijen bij de huur van een onroerend goed een indexering van de huurprijs overeenkomen op basis van de kosten van levensonderhoud, is de indexering maar een keer per huurjaar toegelaten en ten vroegste op de verjaardag van de inwerkingtreding van het huurcontract."},{"id":"e3","sourceId":"civil-code-book-7-act-2026","passageId":"p-00287c2f0a90f40f5fbb8765","quote":"De geïndexeerde huurprijs mag niet hoger zijn dan de basishuurprijs vermenigvuldigd met het nieuwe indexcijfer en gedeeld door het aanvangsindexcijfer."},{"id":"e4","sourceId":"civil-code-book-7-act-2026","passageId":"p-00287c2f0a90f40f5fbb8765","quote":"Het nieuwe indexcijfer is het gezondheidsindexcijfer van de maand die voorafgaat aan die van de verjaardag van de inwerkingtreding van de huur."},{"id":"e5","sourceId":"civil-code-book-7-act-2026","passageId":"p-00287c2f0a90f40f5fbb8765","quote":"Het aanvangsindexcijfer is het gezondheidsindexcijfer van de maand die voorafgaat aan de maand tijdens welke het contract is gesloten of van de maand waarop de huurprijsherziening is in werking getreden."},{"id":"e6","sourceId":"civil-code-book-7-act-2026","passageId":"p-00287c2f0a90f40f5fbb8765","quote":"Deze paragraaf is van dwingend recht ten voordele van de huurder."}],"actor":{"text":"Parties to immovable lease agreeing cost-of-living indexation.","evidenceIds":["e1"]},"action":{"text":"Article 7.3.18 permits agreed cost-of-living indexation once per rental year, earliest on the lease commencement anniversary, following written request; ceiling is base rent multiplied by new index divided by starting index.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"limitations":["Research package rq-2bba7b9fe2b20564c70769c45489c001. Act of 22 July 2026, NUMAC 2026005775. General commencement 1 September 2027, subject to articles 49 and 50; verify current consolidated and authentic text.","No automatic rent indexation; verify special regional lease rules and energy-related restrictions, base rent exclusions, one-year recovery limitation and actual official indices.","Independent review required. No executable rule; empty collections do not imply absence.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from civil-code-book-7-act-2026 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-851e9ada-270b-439c-be92-ee9afbffd5ba

- inputSha256: `63bd393ff49c1cbfc899ab022900cededed09928a0b5bed9f131ac815bdabb86`
- dependencyDigests: `{}`
- passages: social-penal-code-2010/p-849d25b0853d5228ebf286ab (context), social-penal-code-2010/p-2898e3d7faa38ec84176ed98 (cited), social-penal-code-2010/p-0e276246fe7c45c8c4a29448 (cited), social-penal-code-2010/p-c8dc74f40e8243c3b57e74a7 (context), social-penal-code-2010/p-4c3bdc6889985bcf36129f53 (cited), social-penal-code-2010/p-7ce9a3031f0ce58a2010394a (context), social-penal-code-2010/p-aec54f8ae180164c752c5cfe (context), social-penal-code-2010/p-ff956e1f5040ea3564f20762 (context), social-penal-code-2010/p-a82d57cfa4ba78d7371d4f6a (cited), social-penal-code-2010/p-6542167a0c20fcb63ebddfd8 (context), social-criminal-law-amendment-act-2026-03-16/p-7718f8c9c18de88e0b38507e (context), social-criminal-law-amendment-act-2026-03-16/p-7dc71b1cc1831547e73bfbe0 (cited), social-criminal-law-amendment-act-2026-03-16/p-44befc4c0baa93133152845c (context), social-criminal-law-amendment-act-2026-03-16/p-b6b3771e06703926feb5c48b (context), social-criminal-law-amendment-act-2026-03-16/p-439bc5a4d1330db3b847801d (cited), social-criminal-law-amendment-act-2026-03-16/p-4411f702b33e46aecdc7e7e4 (context), subcontracting-act-2024-05-15/p-c879b15785bfd6e695a37a1d (context), subcontracting-act-2024-05-15/p-d65a1f4731be8238e6669c1e (cited), subcontracting-act-2024-05-15/p-ea19893cef3279d9efdff27b (context), social-criminal-law-amendment-act-2026-03-16/p-77d9dbf6581a389801c339c1 (context), social-criminal-law-amendment-act-2026-03-16/p-5ed616d21d3cf9c0e780426d (cited), social-criminal-law-amendment-act-2026-03-16/p-f4811a4c5cfef356930d93b3 (context), criminal-surcharges-act-1952-03-05/p-89eb1a6ac3e921f13e3a70a0 (context), criminal-surcharges-act-1952-03-05/p-ffcd467d4bd7204ab2e43494 (cited), criminal-surcharges-act-1952-03-05/p-6d0586e79d3bb6823797130b (context), social-criminal-law-amendment-act-2026-03-16/p-5914a66e502a7134388b09ac (context), social-criminal-law-amendment-act-2026-03-16/p-c5d5cfd0758a573963a998bf (cited), social-criminal-law-amendment-act-2026-03-16/p-2af3c7ea6c46fcd72dd5ed20 (context), social-penal-code-2010/p-18e6e5f2c74ca7c2aeed4e4a (context), social-penal-code-2010/p-739c3b86722262f5c7dc1e2f (cited), social-penal-code-2010/p-1fa7b17269a71bb96f79837b (context), criminal-code-book-1-introduction-act-2024-02-29/p-718f24a32bc3e2508c2ff4bd (context), criminal-code-book-1-introduction-act-2024-02-29/p-e009e042cd21ea934f66fddb (cited), criminal-code-book-1-introduction-act-2024-02-29/p-81309e8beab4b58f7ec212df (context), criminal-code-book-1-introduction-act-2024-02-29/p-99df833b74d2e002d6d4276e (context), criminal-code-book-1-introduction-act-2024-02-29/p-9a6e1377e8647755f16c613a (cited), criminal-code-book-1-introduction-act-2024-02-29/p-2c025f9cf55afa75c207eb8e (context), criminal-code-book-1-introduction-act-2024-02-29/p-fb028193f1b787890a08092b (context), criminal-code-book-1-introduction-act-2024-02-29/p-f0803676ea34e8a468ce19c1 (cited), criminal-code-book-1-introduction-act-2024-02-29/p-c6839a807225a75185772b38 (context), criminal-code-harmonisation-act-ii-2026-03-30/p-d393b8e0105220cbd08e9584 (context), criminal-code-harmonisation-act-ii-2026-03-30/p-fec251b6d4ba6ab18f130cd2 (cited), criminal-code-harmonisation-act-ii-2026-03-30/p-45d3115ff5c697601d5570b1 (context), criminal-code-book-1-introduction-act-2024-02-29/p-aacf61062e4819fb2ca9069c (context), criminal-code-book-1-introduction-act-2024-02-29/p-dfc34090c97f54c48e6d52ac (cited), criminal-code-book-1-introduction-act-2024-02-29/p-2c9922a455045150e2f31e77 (context), social-penal-code-aggravation-act-2025-12-19/p-9d842bef04e5e17bfe606056 (context), social-penal-code-aggravation-act-2025-12-19/p-bb94911432f8080c435524d0 (cited), social-penal-code-aggravation-act-2025-12-19/p-44dbff1e5c209965abbb82c7 (context), social-penal-code-aggravation-act-2025-12-19/p-9cbd76465c29c156a7cc8ea1 (context), social-penal-code-aggravation-act-2025-12-19/p-896b7e4c44bf199b92deda4b (cited), social-penal-code-aggravation-act-2025-12-19/p-8b974c2a2c46cc29a7b78252 (context), chamber-doc-56-1373-001-social-penal-code-bill/p-dc91535363a859ccc5657335 (context), chamber-doc-56-1373-001-social-penal-code-bill/p-12fe0c0cad775cd933962218 (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-cf1ed301404a73ca32a7f939 (context), chamber-doc-56-1373-001-social-penal-code-bill/p-8b2b9918da3c6d18f783084c (context), chamber-doc-56-1373-001-social-penal-code-bill/p-cea0d2f18e3456d586e6a3f6 (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-d408216015168477b40adbda (context), chamber-doc-56-1373-001-social-penal-code-bill/p-236dd8ad99820ff0e4142145 (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-4bb460c053f8b886c60e501a (context), chamber-doc-56-1373-001-social-penal-code-bill/p-4e777d6e08874120257c81d8 (context), chamber-doc-56-1373-001-social-penal-code-bill/p-49bb14ca968181cc21ae7d51 (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-63c2af98375ccb0579620aed (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-8d4b7826c8e5a96d23688418 (context), chamber-doc-56-1373-001-social-penal-code-bill/p-b989d40f4018b0580352cce5 (context), chamber-doc-56-1373-001-social-penal-code-bill/p-137607982e6acc6e6ac2bd77 (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-9fd076c2139ca964584af954 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-851e9ada-270b-439c-be92-ee9afbffd5ba","kind":"prohibition","title":"Social Penal Code art. 234 § 1: intentionally false, incomplete or withheld declarations to pay no or lower social contributions are a level 4 offence; fine multiplied per worker for employers","jurisdiction":"BE","evidence":[{"id":"e1","sourceId":"social-penal-code-2010","passageId":"p-2898e3d7faa38ec84176ed98","quote":"§ 1. Met een sanctie van niveau 4 wordt bestraft eenieder die [1 opzettelijk]1 :"},{"id":"e2","sourceId":"social-penal-code-2010","passageId":"p-2898e3d7faa38ec84176ed98","quote":"1° een onjuiste of onvolledige verklaring heeft afgelegd om geen of minder bijdragen te betalen of te doen"},{"id":"e3","sourceId":"social-penal-code-2010","passageId":"p-2898e3d7faa38ec84176ed98","quote":"2° heeft nagelaten of geweigerd om een verplichte verklaring af te leggen of de inlichtingen te verstrekken die"},{"id":"e4","sourceId":"social-penal-code-2010","passageId":"p-2898e3d7faa38ec84176ed98","quote":"3° geen of minder bijdragen heeft betaald dan die welke hij verschuldigd is ingevolge een verklaring bedoeld in"},{"id":"e5","sourceId":"social-penal-code-2010","passageId":"p-2898e3d7faa38ec84176ed98","quote":"lasthebber, wordt de geldboete vermenigvuldigd met het aantal betrokken werknemers."},{"id":"e6","sourceId":"social-penal-code-2010","passageId":"p-4c3bdc6889985bcf36129f53","quote":"een bijdrage die verschuldigd of betaald is op grond van de wetten en besluiten"},{"id":"e7","sourceId":"social-penal-code-2010","passageId":"p-0e276246fe7c45c8c4a29448","quote":"(1)<W 2026-03-16/16, art. 57, 073; Inwerkingtreding : 01-09-2026>"},{"id":"e8","sourceId":"social-penal-code-2010","passageId":"p-a82d57cfa4ba78d7371d4f6a","quote":"5° een strafrechtelijke geldboete van 4800 tot 56.000 euro;"},{"id":"e9","sourceId":"social-penal-code-2010","passageId":"p-a82d57cfa4ba78d7371d4f6a","quote":"7° een administratieve geldboete van 2400 tot 28.000 euro."},{"id":"e10","sourceId":"social-penal-code-2010","passageId":"p-a82d57cfa4ba78d7371d4f6a","quote":"1° een gevangenisstraf van zes maanden tot drie jaar;"},{"id":"e11","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-7dc71b1cc1831547e73bfbe0","quote":"In artikel 234 van hetzelfde Wetboek, worden de volgende wijzigingen aangebracht:\n1° in de inleidende zin van paragraaf 1 worden de woorden \"wetens en willens\" vervangen door het woord \"opzettelijk\";"},{"id":"e12","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-439bc5a4d1330db3b847801d","quote":"treden in werking op de dag waarop de wet van 29 februari 2024 tot invoering van boek I van het Strafwetboek en de wet van 29 februari 2024 tot invoering van boek II van het Strafwetboek in werking treedt."},{"id":"e13","sourceId":"subcontracting-act-2024-05-15","passageId":"p-d65a1f4731be8238e6669c1e","quote":"hetzij uit een administratieve geldboete van 300 tot 3.500 euro."},{"id":"e14","sourceId":"subcontracting-act-2024-05-15","passageId":"p-d65a1f4731be8238e6669c1e","quote":"een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 7.000 euro"},{"id":"e15","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-5ed616d21d3cf9c0e780426d","quote":"Artikel 101 van hetzelfde Wetboek, vervangen door de wet van 15 mei 2024, wordt vervangen als volgt:"},{"id":"e16","sourceId":"criminal-surcharges-act-1952-03-05","passageId":"p-ffcd467d4bd7204ab2e43494","quote":"wordt met [3 2,5 opdecimes]3 verhoogd"},{"id":"e17","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-c5d5cfd0758a573963a998bf","quote":"in het eerste lid, worden de woorden \"negentig decimes\" vervangen door de woorden \"2,5 opdecimes\""},{"id":"e18","sourceId":"social-penal-code-2010","passageId":"p-739c3b86722262f5c7dc1e2f","quote":"zijn eveneens van toepassing op de administratieve geldboeten bedoeld bij dit"},{"id":"e19","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-e009e042cd21ea934f66fddb","quote":"1° opzet, voor de opzettelijke misdrijven;"},{"id":"e20","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-e009e042cd21ea934f66fddb","quote":"Het algemeen opzet bestaat uit het voornemen om met kennis van zaken het door de wet strafbaar gestelde gedrag aan te nemen."},{"id":"e21","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-e009e042cd21ea934f66fddb","quote":"Er is sprake van het met kennis van zaken aannemen van het gedrag indien een persoon zich er bewust van is dat een omstandigheid bestaat of kan bestaan in de normale gang van zaken"},{"id":"e22","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-e009e042cd21ea934f66fddb","quote":"Het bijzonder opzet bestaat, naast de vereisten gesteld aan het algemeen opzet, uit het voornemen om het door de wet bepaalde resultaat te bereiken of uit een door de wet bepaalde bijzondere geestesgesteldheid bij de dader."},{"id":"e23","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-9a6e1377e8647755f16c613a","quote":"worden de bepalingen van dit boek toegepast op de misdrijven die bij boek II alsook bij die bijzondere wetten en verordeningen strafbaar zijn gesteld."},{"id":"e24","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-f0803676ea34e8a468ce19c1","quote":"Deze wet treedt in werking [1 op 1 september 2026]1"},{"id":"e25","sourceId":"criminal-code-harmonisation-act-ii-2026-03-30","passageId":"p-fec251b6d4ba6ab18f130cd2","quote":"vervangen door de woorden \"op 1 september 2026\"."},{"id":"e26","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-dfc34090c97f54c48e6d52ac","quote":"Evenmin kan een zwaardere hoofd- of bijkomende straf worden opgelegd dan die waarin ten tijde van het plegen van het misdrijf bij wet was voorzien."},{"id":"e27","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-dfc34090c97f54c48e6d52ac","quote":"In geval van wijziging van de strafwet na het plegen van het misdrijf gelden de voor de dader meest gunstige bepalingen."},{"id":"e28","sourceId":"social-penal-code-aggravation-act-2025-12-19","passageId":"p-bb94911432f8080c435524d0","quote":"wordt het woord \"zeventig\" telkens vervangen door het woord \"negentig\"."},{"id":"e29","sourceId":"social-penal-code-aggravation-act-2025-12-19","passageId":"p-896b7e4c44bf199b92deda4b","quote":"Inwerkingtreding : 1 februari 2026"},{"id":"e30","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-12fe0c0cad775cd933962218","quote":"geldboeten worden met 8 vermenigvuldigd) en de wet"},{"id":"e31","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-12fe0c0cad775cd933962218","quote":"ficiënt van 2,5, waardoor de bedragen met 1,25 worden"},{"id":"e32","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-cea0d2f18e3456d586e6a3f6","quote":"feiten die dateren van voor deze inwerkingtreding indien"},{"id":"e33","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-cea0d2f18e3456d586e6a3f6","quote":"het nieuwe systeem in concreto tot een mildere straf leidt."},{"id":"e34","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-236dd8ad99820ff0e4142145","quote":"moet het algemeen opzet worden"},{"id":"e35","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-236dd8ad99820ff0e4142145","quote":"terminologie (wetens en willens) te vervangen door het"},{"id":"e36","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-49bb14ca968181cc21ae7d51","quote":"Dit artikel wijzigt artikel 234 van het Sociaal Straf-"},{"id":"e37","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-63c2af98375ccb0579620aed","quote":"artikel 31 van het wetsontwerp werd ontwikkeld, kan"},{"id":"e38","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-137607982e6acc6e6ac2bd77","quote":"duiden dat voor die misdrijven een algemeen opzet volstaat"}],"actor":{"text":"Anyone, in particular an employer, its appointee or agent, who must declare or pay social security contributions.","evidenceIds":["e1","e5"]},"action":{"text":"Commits a level 4 offence by intentionally making a false or incomplete declaration, or omitting or refusing a mandatory declaration or information, in order to pay (or have paid) no or lower contributions than he or another person owes, or by paying no or lower contributions than due as a result of such a declaration or omission or of an act referred to in arts. 232 and 235.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"'Contribution' (art. 230, 2°) means a contribution due or paid under laws on matters within the competence of the labour courts.","evidenceIds":["e6"]},{"text":"Meaning of 'opzettelijk' from 1 September 2026: art. 7 of the Penal Code (Book I, Act of 29 February 2024) lets the law require intent ('opzet') for intentional offences. General intent is the purpose of adopting, with knowledge of the facts, the conduct the law makes punishable; a person acts with knowledge when aware that a circumstance exists or can exist in the ordinary course of things. Special intent adds the purpose of reaching the result the law names, or a particular state of mind the law names. Art. 77 applies Book I to offences in special laws and regulations unless they provide otherwise. These legal texts do not classify art. 234. The explanatory memorandum of the bill behind the Act of 16 March 2026 (Chamber document 56 1373/001; a parliamentary document, not law) does: for art. 57, which amends art. 234, it refers to its commentary on the moral element under art. 31, which says that under the scheme of the new Penal Code the general intent must be named in the description of the offence, by replacing the present wording 'wetens en willens' with 'opzettelijk'. The Council of State's advice printed with the bill says the new Penal Code uses 'opzettelijk' to show that general intent suffices for those offences. On that reading art. 234 asks for general intent and the amendment restates the same mental element in new words. Whether purpose wording in the article itself (such as acting in order to obtain or keep an advantage) amounts to a special intent is a question for the courts and is not decided here.","evidenceIds":["e19","e20","e21","e22","e23","e34","e35","e36","e37","e38"]}],"timing":[{"text":"Until 31 August 2026 the introductory sentence of § 1 of art. 234 read 'wetens en willens' (knowingly and wilfully). Art. 57 of the Act of 16 March 2026 replaced those words by 'opzettelijk' (intentionally), in force on the day the new Penal Code entered into force (art. 64); that day is 1 September 2026 under art. 38 of the Act of 29 February 2024 introducing Book I, as amended by art. 252 of the Act of 30 March 2026. The offence therefore already had a mental element before that date; the amendment changed the word, not whether intent is required. The definition of intent in the new Penal Code is recorded as a condition.","evidenceIds":["e7","e11","e12","e24","e25"]},{"text":"For offences before 1 September 2026 the earlier art. 101 applies (as replaced by art. 45 of the Act of 15 May 2024): level 4 was imprisonment of six months to three years and a criminal fine of EUR 600-7,000, or one of those penalties alone, or an administrative fine of EUR 300-3,500, before surcharge. The Act of 16 March 2026 replaced that article.","evidenceIds":["e13","e14","e15"]},{"text":"Change of penalty regime on 1 September 2026: under art. 2 of the Penal Code (Book I, in force 1 September 2026) no heavier penalty may be imposed than the one provided by law when the offence was committed, and where the penal law changes after the offence the provisions most favourable to the offender apply; art. 77 applies Book I to offences in special laws unless they provide otherwise. For an act wholly before 1 September 2026 the penalty cannot exceed the one then in force; which regime is more favourable in a given case is not decided here, and the text does not say how an offence continuing across that date is treated. The same memorandum (not law) quotes point 9 of the Council of State's advice 78.472/16: the rules of Book I of the new Penal Code apply to acts committed from its entry into force, and to earlier acts if the new arrangement leads in concreto to a milder penalty; the memorandum answers that the bill does not aim to combine old and new rules to obtain the most favourable regime. Neither passage addresses an offence that continues across the date.","evidenceIds":["e26","e27","e23","e32","e33"]}],"quantities":[{"text":"When committed by the employer, its appointee or agent, the fine is multiplied by the number of workers concerned. Level 4 is one of several penalties, among them imprisonment of six months to three years, a criminal fine of EUR 4,800-56,000 or an administrative fine of EUR 2,400-28,000.","evidenceIds":["e5","e8","e9","e10"]},{"text":"Surcharge decimes come on top of the art. 101 amounts, for administrative fines too (art. 102). The Act of 5 March 1952 now increases fines by '2,5 opdecimes'; the Act of 16 March 2026 put those words in place of 'negentig decimes' (ninety decimes). 'Negentig' itself replaced 'zeventig' (seventy) from 1 February 2026 (Act of 19 December 2025, art. 2). Read arithmetically (a decime is one tenth) this is a factor 1.25 on the amounts in force from 1 September 2026, a factor 10 on the earlier amounts from 1 February to 31 August 2026, which gives the same totals, and a factor 8 on the earlier amounts before 1 February 2026; the legal texts state the number of decimes, not the factor. The explanatory memorandum of the bill behind the Act of 16 March 2026 (Chamber document 56 1373/001; a parliamentary document, not law) states two of these factors itself: the new Penal Code multiplies the fines by 8 to set the decimes counter to zero, and the coefficient of 2,5 multiplies the amounts by 1.25 ((0.025 + 0.1) x 10). The factor 10 for ninety decimes remains arithmetic.","evidenceIds":["e16","e17","e18","e28","e29","e30","e31"]}],"limitations":["Research package rq-4e59aa7e336914429df59c6fc40b9841 (p-2898e3d7faa38ec84176ed98, p-4c3bdc6889985bcf36129f53, p-0e276246fe7c45c8c4a29448). Context passage: p-a82d57cfa4ba78d7371d4f6a (art. 101).","Consolidated Dutch text of the Social Penal Code (Act of 6 June 2010) from the Belgian Official Gazette (Justel) PDF as archived, page footer dated 10-09-2026; later amendments and case law were not verified. Legislation.","Sanction amounts come from art. 101 as replaced with effect from 1 September 2026 (context passages p-ff956e1f5040ea3564f20762 and p-a82d57cfa4ba78d7371d4f6a). They exclude the surcharge decimes (opdeciemen) that art. 102 also applies to administrative fines (see the quantity claim on the surcharge); art. 103 caps a fine multiplied by the number of workers at 100 times the maximum fine (context passages p-739c3b86722262f5c7dc1e2f, p-1fa7b17269a71bb96f79837b). Whether a criminal or administrative route is taken is decided by the prosecutor and administration, not modelled here.","For Flie, payroll exports and DmfA-relevant hours come from the payroll provider; Flie's records should not be presented as declarations.","9 December 2026 follow-up: the wording before 1 September 2026 is settled from the archived Act of 16 March 2026 (art. 57): 'wetens en willens' was replaced by 'opzettelijk', so intent was already an element. The earlier art. 101 (Act of 15 May 2024, art. 45, source subcontracting-act-2024-05-15) and the surcharge rule (Act of 5 March 1952, art. 1, source criminal-surcharges-act-1952-03-05, as amended by art. 2 of the Act of 16 March 2026, source social-criminal-law-amendment-act-2026-03-16) are archived and are now cited.","9 December 2026, archived texts: Book I of the Penal Code (source criminal-code-book-1-introduction-act-2024-02-29, arts. 2, 7, 38 and 77) and the Act of 30 March 2026 (source criminal-code-harmonisation-act-ii-2026-03-30, art. 252) were read. 'Opzettelijk' now has a statutory definition (art. 7 § 2: general or special intent) and the date of 1 September 2026 rests on a legal text. The Act of 30 March 2026 amends Justice legislation and holds no provision on the Social Penal Code. Not settled by these legal texts (the parliamentary documents read later are recorded in the next line): whether art. 234 asks for general or special intent, and whether the earlier words 'wetens en willens' meant the same in practice (case law not read). Art. 2 of the Penal Code (source criminal-code-book-1-introduction-act-2024-02-29) is recorded for the change of penalty regime on 1 September 2026; how it applies to an offence that continues across that date, and whether art. 2 reaches administrative fines, is not said in the text read. The Act of 19 December 2025 (source social-penal-code-aggravation-act-2025-12-19) was also read: it raised the surcharge from seventy to ninety decimes from 1 February 2026, so three surcharge periods exist, not two; the earlier statement of a single factor 10 before 1 September 2026 was too broad and is corrected.","9 December 2026, later saved texts: the parliamentary documents of the bill behind the Act of 16 March 2026 are archived (sources chamber-doc-56-1373-001-social-penal-code-bill, -002 report, -003 text adopted in committee, -004 text adopted in plenary on 12 March 2026; parliamentary documents, not law) and were read. On intent, the memorandum's commentary on art. 57 (amending art. 234) and the Council of State's general remark 14 are now recorded in the condition on 'opzettelijk': the drafters meant general intent and a change of wording only. This is the legislature's stated intention, not a court's reading; case law on 'wetens en willens' was still not read. The memorandum states the surcharge factors 8 and 1.25, which were recorded before as arithmetic only, and reproduces the Council of State's remark on the application of Book I in time; both are added to existing claims. The memorandum still names 8 April 2026 as the day the new Penal Code enters into force; the Act of 30 March 2026 moved that day to 1 September 2026, so the memorandum's date is outdated and the legal date stands. Its Dutch text speaks of replacing 'zeventig opdecimes' where the Act as adopted replaces 'negentig decimes'; the Act is the legal text. The documents are printed in two columns and the extraction interleaves Dutch and French, so quotes are short fragments of single lines. Still not said in the texts read: how an offence continuing across 1 September 2026 is treated, and whether art. 2 of the Penal Code reaches administrative fines.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from criminal-code-book-1-introduction-act-2024-02-29, social-criminal-law-amendment-act-2026-03-16 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-9ba672dc-336b-4de4-a8d6-77af3888638e

- inputSha256: `27db2e11226d45a56674375184c3afcf3c654cd30bf0306527005a12b2c78b6c`
- dependencyDigests: `{}`
- passages: ten-year-liability-insurance-act-2017/p-dacbaa59b1ff199b163302fa (context), ten-year-liability-insurance-act-2017/p-ed06e887faccc786deb35a7d (cited), ten-year-liability-insurance-act-2017/p-39c70c9b6991eb3d2e283cd4 (context), ten-year-liability-insurance-act-2017/p-bcb68c6c6370f5c37696ad56 (context), ten-year-liability-insurance-act-2017/p-46474f927ee10df92f9b9ae7 (cited), ten-year-liability-insurance-act-2017/p-5be9be1bc982d0615d1d9626 (context), civil-code-book-7-act-2026/p-0a6c89a60d1c0ab1a60941b6 (context), civil-code-book-7-act-2026/p-a312a9d3346a8a92a60875d6 (cited), civil-code-book-7-act-2026/p-ca60cab7189bb50d0496d2fe (cited), civil-code-book-7-act-2026/p-ae98c82f9a537068d0a700de (context), civil-code-book-7-act-2026/p-9b050d20d4c883a5b70e6267 (cited), civil-code-book-7-act-2026/p-a1b1b703e0b194d9db44abbe (cited), civil-code-book-7-act-2026/p-5b6ea5b8f1133c3afcd8e3f1 (context), civil-code-book-7-act-2026/p-01593d547a6ddaa2caf5a56e (context), civil-code-book-7-act-2026/p-da7fd04b0ab41bd3c847781a (cited), civil-code-book-7-act-2026/p-816dfffbce92f163f1326254 (context), civil-code-book-7-act-2026/p-7185c63506fb839b07bfd8b0 (context), ten-year-liability-insurance-act-2017/p-1ae061e0838f27ad45322ee4 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-9ba672dc-336b-4de4-a8d6-77af3888638e","kind":"amendment","title":"Ten-year liability insurance, liability basis and cover period (Act of 31 May 2017, arts. 3 and 7), amended from 1 September 2027 by the Act of 22 July 2026 inserting Book 7 into the Civil Code (arts. 38, 39 and 50): until then the insurance covers liability under Civil Code arts. 1792 and 2270 for ten years after acceptance of the works and damage suffered during that period; from 1 September 2027 liability under Civil Code art. 7.4.57 for every conformity defect that arises at the latest ten years from acceptance of the building work; whether the Book 7 transitional rule (art. 49) governs these amendments is not established","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"ten-year-liability-insurance-act-2017","passageId":"p-ed06e887faccc786deb35a7d","quote":"de verzekering die de burgerlijke aansprakelijkheid bedoeld in de artikelen 1792 en 2270 van het Burgerlijk Wetboek dekt, voor een periode van tien jaar na de aanvaarding van de werken, beperkt tot de soliditeit, stabiliteit en waterdichtheid van de gesloten ruwbouw, wanneer deze laatste de soliditeit of de stabiliteit van de woning in gevaar brengt, met uitsluiting van:"},{"id":"e2","sourceId":"ten-year-liability-insurance-act-2017","passageId":"p-46474f927ee10df92f9b9ae7","quote":"De waarborg van de verzekering bedoeld in artikel 3 dekt de schade opgelopen gedurende de periode van tien jaar volgend op de aanvaarding van de werken en die het gevolg is van de aansprakelijkheid van de verzekeringsplichtige."},{"id":"e3","sourceId":"civil-code-book-7-act-2026","passageId":"p-a312a9d3346a8a92a60875d6","quote":"worden de woorden \"de artikelen 1792 en 2270 van het Burgerlijk Wetboek dekt, voor een periode van tien jaar na de aanvaarding van de werken\" vervangen door de woorden \"artikel 7.4.57 van het Burgerlijk Wetboek dekt, voor elk conformiteitsgebrek dat zich voordoet ten laatste tien jaar vanaf de aanvaarding van het bouwwerk\"."},{"id":"e4","sourceId":"civil-code-book-7-act-2026","passageId":"p-ca60cab7189bb50d0496d2fe","quote":"In artikel 7 van dezelfde wet worden de woorden \"gedurende de periode van tien jaar volgend op de aanvaarding van de werken en\" vervangen door de woorden \"voor elk conformiteitsgebrek dat zich voordoet ten laatste tien jaar vanaf de aanvaarding van het bouwwerk\"."},{"id":"e5","sourceId":"civil-code-book-7-act-2026","passageId":"p-a1b1b703e0b194d9db44abbe","quote":"Deze wet treedt in werking op de eerste dag van de twaalfde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e6","sourceId":"civil-code-book-7-act-2026","passageId":"p-a1b1b703e0b194d9db44abbe","quote":"In afwijking van het eerste lid treden de artikelen 6, 8, 11, 14 en 15 in werking de tiende dag na de bekendmaking van deze wet in het Belgisch Staatsblad."},{"id":"e7","sourceId":"civil-code-book-7-act-2026","passageId":"p-da7fd04b0ab41bd3c847781a","quote":"Publicatie: 23 september 2026"},{"id":"e8","sourceId":"civil-code-book-7-act-2026","passageId":"p-da7fd04b0ab41bd3c847781a","quote":"Inwerkingtreding : 1 september 2027"},{"id":"e9","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"De bepalingen van boek 7 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet."},{"id":"e10","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"Tenzij partijen anders zijn overeengekomen, zijn die bepalingen niet van toepassing en blijven de vorige regels van toepassing:"},{"id":"e11","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"op de toekomstige gevolgen van rechtshandelingen en rechtsfeiten die hebben plaatsgevonden voor de inwerkingtreding van deze wet;"},{"id":"e12","sourceId":"ten-year-liability-insurance-act-2017","passageId":"p-1ae061e0838f27ad45322ee4","quote":"Iedere architect, aannemer of andere dienstverlener van de bouwsector waarvan de tienjarige burgerlijke aansprakelijkheid in het gedrang kan komen als gevolg van handelingen die hij beroepshalve op in België gelegen woningen verricht of van handelingen van zijn aangestelden, wordt verplicht gedekt door een verzekering bedoeld in artikel 3."}],"actor":{"text":"A contractor, architect or other construction service provider subject to the compulsory ten-year liability insurance (art. 5), and its insurer.","evidenceIds":["e1","e12"]},"action":{"text":"The insurance covers the insured's liability for the closed structural shell for ten years from acceptance: under Civil Code arts. 1792 and 2270, for damage suffered during the ten years after acceptance of the works, until the amendment; from 1 September 2027 under Civil Code art. 7.4.57, for every conformity defect that arises at the latest ten years from acceptance of the building work.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"The limits of the cover (closed structural shell, endangering solidity or stability) and its exclusions are not amended; they are recorded in lk-0cfef628-0d3b-4647-84a3-9d3d8986eb28.","evidenceIds":["e1","e3"]}],"timing":[{"text":"Arts. 38 and 39 of the Book 7 Act enter into force on the first day of the twelfth month after its publication in the Belgian Official Gazette; the archived Justel header gives publication on 23 September 2026 and entry into force on 1 September 2027. The early entry into force of art. 50, second paragraph (tenth day after publication) covers only arts. 6, 8, 11, 14 and 15, not arts. 38 and 39.","evidenceIds":["e5","e6","e7","e8"]},{"text":"Transition: art. 49 of the Book 7 Act applies Book 7 to legal acts and facts after its entry into force and, unless the parties agreed otherwise, keeps the previous rules for the future effects of legal acts and facts before it. It is written for 'de bepalingen van boek 7 van het Burgerlijk Wetboek'; whether it also governs these amendments of the insurance Act, and so which wording applies to a policy or a project accepted before 1 September 2027, is not established and stays unknown.","evidenceIds":["e9","e10","e11"]}],"limitations":["Split on 2026-12-16 from lk-3bb1916e-f6cb-46c7-9ea9-18ad0374bda3 (follow-up to research package rq-e5cfc3b2be2c2fc66be8bf0a6ec27559, Q-ffecc6f5-561d-4cf0-9a89-9155f2253d13). Passages p-ed06e887faccc786deb35a7d and p-46474f927ee10df92f9b9ae7 (ten-year-liability-insurance-act-2017); p-a312a9d3346a8a92a60875d6, p-ca60cab7189bb50d0496d2fe, p-a1b1b703e0b194d9db44abbe, p-da7fd04b0ab41bd3c847781a and p-9b050d20d4c883a5b70e6267 (civil-code-book-7-act-2026). The cover limits and exclusions of art. 3 are in lk-0cfef628-0d3b-4647-84a3-9d3d8986eb28.","Sources: Justel consolidated Dutch text of the Act of 31 May 2017 (text updated to 21 March 2024; on 9 December 2026 Justel served it byte-identical to the archived copy, so the 2026 amendment is not yet consolidated there) and the archived Justel text of the Act of 22 July 2026, whose header states publication on 23 September 2026 and entry into force on 1 September 2027. Neither is the Official Gazette text.","Wording differences, not resolved here: the amended art. 3 says 'conformiteitsgebrek dat zich voordoet ten laatste tien jaar' (that arises), while Civil Code art. 7.4.57 § 1 (passage p-dc726d5a521de62433b65c05, see lk-69ea994f and lk-b44c371c) says 'dat aan het licht komt ten laatste tien jaar' (that comes to light) and covers defects that threaten stability or strength, whereas the insurance also names watertightness. Both readings are shown; the company and its insurer decide.","Scope (arts. 2 and 5): dwellings in Belgium for which an architect is compulsory; works whose final planning permission was issued after 1 July 2018 (art. 21, see lk-70808b07). Whether a project falls in scope must be decided by the company, not by Flie.","For Flie: a project's insurance record could show the acceptance date and the end of the ten-year period as information; Flie must not decide whether a defect is covered or which wording applies.","LR5 improvement 2026-12-16: blind Opus initial reviews run-lr5-opus-w11-1bb0-a and -b; this successor holds only the change of liability basis and period, cites the archived header of the Book 7 Act for publication and entry into force instead of the source registry title, states that art. 50, second paragraph does not cover arts. 38-39, and states the art. 49 transition in timing.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from ten-year-liability-insurance-act-2017 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"relationships":[{"type":"SPLIT_FROM","target":"lk-3bb1916e-f6cb-46c7-9ea9-18ad0374bda3","evidenceIds":["e1","e2","e3","e4","e5"],"note":"Atomic successor for the amendment of the liability basis and cover period of arts. 3 and 7 of the compound original."}]}
```

## lk-9c5651c0-bf66-477b-8b48-c118ba14b9be

- inputSha256: `3a41fb3d2aed1279dc0cc2137ed83a693366dc72a7796fb4a70e2769857ac443`
- dependencyDigests: `{}`
- passages: civil-code-book-7-act-2026/p-f5f6d388fc964aef626430d9 (context), civil-code-book-7-act-2026/p-177829e6c9f65c831e94cea7 (cited), civil-code-book-7-act-2026/p-7cbfe06e3e846334c00eb986 (context), civil-code-book-7-act-2026/p-9b050d20d4c883a5b70e6267 (cited), civil-code-book-7-act-2026/p-a1b1b703e0b194d9db44abbe (cited), civil-code-book-7-act-2026/p-5b6ea5b8f1133c3afcd8e3f1 (context), civil-code-book-7-act-2026/p-01593d547a6ddaa2caf5a56e (context), civil-code-book-7-act-2026/p-da7fd04b0ab41bd3c847781a (cited), civil-code-book-7-act-2026/p-816dfffbce92f163f1326254 (context), civil-code-book-7-act-2026/p-7185c63506fb839b07bfd8b0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9c5651c0-bf66-477b-8b48-c118ba14b9be","kind":"definition","title":"Book 7 sale classification for combined construction and property transfer (Civil Code art. 7.2.2 § 2): a contract by which one party undertakes, against a price in money, both to build, convert or demolish an immovable structure or an important part of it and to transfer ownership or a real right of use of the land or volume concerned is a sale; art. 7.4.57 §§ 1 to 3 still applies (§ 3); applies from 1 September 2027 subject to the transition of art. 49 of the Act of 22 July 2026","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-book-7-act-2026","passageId":"p-177829e6c9f65c831e94cea7","quote":"Is, in afwijking van paragraaf 1, tweede lid, een koop, het contract waarbij een partij zich tegen een prijs in geld verbindt tot de bouw, de omvorming of de afbraak van een onroerend bouwwerk of van een belangrijk deel ervan en tot de overdracht van de eigendom of het zakelijk gebruiksrecht op het erf waarop of het volume waarin het onroerend bouwwerk wordt gebouwd, omgevormd of afgebroken."},{"id":"e2","sourceId":"civil-code-book-7-act-2026","passageId":"p-177829e6c9f65c831e94cea7","quote":"Zelfs wanneer het contract als koop gekwalificeerd wordt, is op het contract betreffende de bouw, de omvorming of de afbraak van een onroerend bouwwerk of van een belangrijk deel ervan, met inbegrip van de daarmee verband houdende intellectuele diensten, artikel 7.4.57, § § 1 tot 3, van toepassing."},{"id":"e3","sourceId":"civil-code-book-7-act-2026","passageId":"p-177829e6c9f65c831e94cea7","quote":"Het contract tot overdracht van de eigendom van een te vervaardigen, voort te brengen of te bouwen goed tegen een prijs in geld is een koop."},{"id":"e4","sourceId":"civil-code-book-7-act-2026","passageId":"p-177829e6c9f65c831e94cea7","quote":"Niettemin is het een dienstencontract wanneer:"},{"id":"e5","sourceId":"civil-code-book-7-act-2026","passageId":"p-177829e6c9f65c831e94cea7","quote":"de opdrachtgever een wezenlijk deel van de benodigde grondstoffen verschaft;"},{"id":"e6","sourceId":"civil-code-book-7-act-2026","passageId":"p-177829e6c9f65c831e94cea7","quote":"het goed specifiek voor de behoeften van de opdrachtgever wordt vervaardigd, voortgebracht of gebouwd, tenzij het vooraf bepaalde keuzes of gestandaardiseerde aanpassingen van een gestandaardiseerd goed betreft."},{"id":"e7","sourceId":"civil-code-book-7-act-2026","passageId":"p-a1b1b703e0b194d9db44abbe","quote":"Deze wet treedt in werking op de eerste dag van de twaalfde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e8","sourceId":"civil-code-book-7-act-2026","passageId":"p-a1b1b703e0b194d9db44abbe","quote":"In afwijking van het eerste lid treden de artikelen 6, 8, 11, 14 en 15 in werking de tiende dag na de bekendmaking van deze wet in het Belgisch Staatsblad."},{"id":"e9","sourceId":"civil-code-book-7-act-2026","passageId":"p-da7fd04b0ab41bd3c847781a","quote":"Publicatie: 23 september 2026"},{"id":"e10","sourceId":"civil-code-book-7-act-2026","passageId":"p-da7fd04b0ab41bd3c847781a","quote":"Inwerkingtreding : 1 september 2027"},{"id":"e11","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"De bepalingen van boek 7 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet."},{"id":"e12","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"Tenzij partijen anders zijn overeengekomen, zijn die bepalingen niet van toepassing en blijven de vorige regels van toepassing:"},{"id":"e13","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"op de toekomstige gevolgen van rechtshandelingen en rechtsfeiten die hebben plaatsgevonden voor de inwerkingtreding van deze wet;"},{"id":"e14","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"op rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet die betrekking hebben op een verbintenis ontstaan uit een rechtshandeling die of een rechtsfeit dat heeft plaatsgevonden voor de inwerkingtreding van deze wet."}],"actor":{"text":"The parties to a contract by which one party undertakes, against a price in money, both to build, convert or demolish an immovable structure or an important part of it and to transfer ownership or a real right of use of the land on which, or the volume in which, that structure is built, converted or demolished.","evidenceIds":["e1"]},"action":{"text":"Article 7.2.2 § 2 classifies such a contract as a sale, in derogation from § 1, second subparagraph, under which a contract to transfer a good still to be made or built would otherwise be a service contract where the client supplies an essential part of the raw materials or the good is built specifically for the client’s needs. Even where the contract is classified as a sale, art. 7.4.57 §§ 1 to 3 applies to the contract concerning the building, conversion or demolition of an immovable structure or an important part of it, including related intellectual services (§ 3).","evidenceIds":["e1","e4","e5","e6","e2"]},"conditions":[{"text":"The undertaking is made against a price in money.","evidenceIds":["e1"]},{"text":"The same party undertakes both obligations, cumulatively: (1) to build, convert or demolish an immovable structure or an important part of it, and (2) to transfer ownership or a real right of use of the land on which, or the volume in which, the structure is built, converted or demolished. Works that do not concern an immovable structure or an important part of it, or that come without such a transfer of land or volume rights, are not caught by § 2 and are classified under § 1.","evidenceIds":["e1","e3","e4"]}],"timing":[{"text":"Not yet in force: the Act of 22 July 2026 was published on 23 September 2026 and enters into force on the first day of the twelfth month after publication, 1 September 2027 (art. 50, first paragraph, and the Justel header; the earlier start on the tenth day after publication, 3 October 2026, under art. 50, second paragraph, covers only arts. 6, 8, 11, 14 and 15 of the Act, not Book 7). Book 7 applies to juridical acts and facts that take place from then on; unless the parties agree otherwise, the previous rules keep applying to the future effects of juridical acts and facts that took place before that date, and to later acts and facts that relate to an obligation born from an earlier act or fact (art. 49).","evidenceIds":["e7","e8","e9","e10","e11","e12","e13","e14"]}],"limitations":["Research package rq-a0bff649abcccae705c8ef04f7f374d5. Act of 22 July 2026, NUMAC 2026005775. Book 7 enters into force on 1 September 2027 (art. 50), subject to the art. 49 transition stated under timing. Art. 7.2.2 is unchanged in the archived consolidated Book 7 (civil-code-book-7-2026), which lists only art. 7.2.5 as amended later (Acts of 27 August 2026 and 19 October 2026); the Official Gazette text was not read.","Even where the contract is classified as a sale, art. 7.4.57 §§ 1 to 3 (liability for defects threatening stability or solidity) applies to the contract concerning the building, conversion or demolition of an immovable structure or an important part of it, including related intellectual services (§ 3); do not conclude that sale classification removes that construction liability. The Breyne Act and compulsory insurance rules were not assessed for this record.","Kind \"definition\" is used for a classification rule. \"Important part\" of an immovable structure is not defined in the article and stays unknown.","Independent review required. No executable rule; empty collections do not imply absence.","LR5 improvement 2026-12-16: two blind Opus initial reviews (run-lr5-opus-w9-e48e-a and -b, 16 December 2026) (b: MAJOR scope; a: MINOR conditions; b: MINOR stale amendment note) found the actor and action omitted the money price, the immovable-structure and important-part limits and the cumulative land or volume transfer; actor, action and conditions now state them, § 1 is quoted for the derogation, the stale amendment note is corrected and the art. 49 transition is added under timing.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from civil-code-book-7-act-2026 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50

- inputSha256: `7d10e589f97f7851c28e3713fe9285706ba20887c90d8306012b1f848f17510e`
- dependencyDigests: `{}`
- passages: social-penal-code-2010/p-2898e3d7faa38ec84176ed98 (context), social-penal-code-2010/p-0e276246fe7c45c8c4a29448 (cited), social-penal-code-2010/p-aec54f8ae180164c752c5cfe (context), social-penal-code-2010/p-2c9274340d5d4490480358f1 (context), social-penal-code-2010/p-ff956e1f5040ea3564f20762 (cited), social-penal-code-2010/p-a82d57cfa4ba78d7371d4f6a (cited), social-penal-code-2010/p-6542167a0c20fcb63ebddfd8 (context), social-criminal-law-amendment-act-2026-03-16/p-7718f8c9c18de88e0b38507e (context), social-criminal-law-amendment-act-2026-03-16/p-7dc71b1cc1831547e73bfbe0 (cited), social-criminal-law-amendment-act-2026-03-16/p-44befc4c0baa93133152845c (context), social-criminal-law-amendment-act-2026-03-16/p-b6b3771e06703926feb5c48b (context), social-criminal-law-amendment-act-2026-03-16/p-439bc5a4d1330db3b847801d (cited), social-criminal-law-amendment-act-2026-03-16/p-4411f702b33e46aecdc7e7e4 (context), subcontracting-act-2024-05-15/p-c879b15785bfd6e695a37a1d (context), subcontracting-act-2024-05-15/p-d65a1f4731be8238e6669c1e (cited), subcontracting-act-2024-05-15/p-ea19893cef3279d9efdff27b (context), social-criminal-law-amendment-act-2026-03-16/p-77d9dbf6581a389801c339c1 (context), social-criminal-law-amendment-act-2026-03-16/p-5ed616d21d3cf9c0e780426d (cited), social-criminal-law-amendment-act-2026-03-16/p-f4811a4c5cfef356930d93b3 (context), criminal-surcharges-act-1952-03-05/p-89eb1a6ac3e921f13e3a70a0 (context), criminal-surcharges-act-1952-03-05/p-ffcd467d4bd7204ab2e43494 (cited), criminal-surcharges-act-1952-03-05/p-6d0586e79d3bb6823797130b (context), social-criminal-law-amendment-act-2026-03-16/p-5914a66e502a7134388b09ac (context), social-criminal-law-amendment-act-2026-03-16/p-c5d5cfd0758a573963a998bf (cited), social-criminal-law-amendment-act-2026-03-16/p-2af3c7ea6c46fcd72dd5ed20 (context), social-penal-code-2010/p-18e6e5f2c74ca7c2aeed4e4a (context), social-penal-code-2010/p-739c3b86722262f5c7dc1e2f (cited), social-penal-code-2010/p-1fa7b17269a71bb96f79837b (context), criminal-code-book-1-introduction-act-2024-02-29/p-718f24a32bc3e2508c2ff4bd (context), criminal-code-book-1-introduction-act-2024-02-29/p-e009e042cd21ea934f66fddb (cited), criminal-code-book-1-introduction-act-2024-02-29/p-81309e8beab4b58f7ec212df (context), criminal-code-book-1-introduction-act-2024-02-29/p-99df833b74d2e002d6d4276e (context), criminal-code-book-1-introduction-act-2024-02-29/p-9a6e1377e8647755f16c613a (cited), criminal-code-book-1-introduction-act-2024-02-29/p-2c025f9cf55afa75c207eb8e (context), criminal-code-book-1-introduction-act-2024-02-29/p-fb028193f1b787890a08092b (context), criminal-code-book-1-introduction-act-2024-02-29/p-f0803676ea34e8a468ce19c1 (cited), criminal-code-book-1-introduction-act-2024-02-29/p-c6839a807225a75185772b38 (context), criminal-code-harmonisation-act-ii-2026-03-30/p-d393b8e0105220cbd08e9584 (context), criminal-code-harmonisation-act-ii-2026-03-30/p-fec251b6d4ba6ab18f130cd2 (cited), criminal-code-harmonisation-act-ii-2026-03-30/p-45d3115ff5c697601d5570b1 (context), criminal-code-book-1-introduction-act-2024-02-29/p-aacf61062e4819fb2ca9069c (context), criminal-code-book-1-introduction-act-2024-02-29/p-dfc34090c97f54c48e6d52ac (cited), criminal-code-book-1-introduction-act-2024-02-29/p-2c9922a455045150e2f31e77 (context), social-penal-code-aggravation-act-2025-12-19/p-9d842bef04e5e17bfe606056 (context), social-penal-code-aggravation-act-2025-12-19/p-bb94911432f8080c435524d0 (cited), social-penal-code-aggravation-act-2025-12-19/p-44dbff1e5c209965abbb82c7 (context), social-penal-code-aggravation-act-2025-12-19/p-9cbd76465c29c156a7cc8ea1 (context), social-penal-code-aggravation-act-2025-12-19/p-896b7e4c44bf199b92deda4b (cited), social-penal-code-aggravation-act-2025-12-19/p-8b974c2a2c46cc29a7b78252 (context), chamber-doc-56-1373-001-social-penal-code-bill/p-dc91535363a859ccc5657335 (context), chamber-doc-56-1373-001-social-penal-code-bill/p-12fe0c0cad775cd933962218 (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-cf1ed301404a73ca32a7f939 (context), chamber-doc-56-1373-001-social-penal-code-bill/p-8b2b9918da3c6d18f783084c (context), chamber-doc-56-1373-001-social-penal-code-bill/p-cea0d2f18e3456d586e6a3f6 (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-d408216015168477b40adbda (context), chamber-doc-56-1373-001-social-penal-code-bill/p-236dd8ad99820ff0e4142145 (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-4bb460c053f8b886c60e501a (context), chamber-doc-56-1373-001-social-penal-code-bill/p-4e777d6e08874120257c81d8 (context), chamber-doc-56-1373-001-social-penal-code-bill/p-49bb14ca968181cc21ae7d51 (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-63c2af98375ccb0579620aed (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-8d4b7826c8e5a96d23688418 (context), chamber-doc-56-1373-001-social-penal-code-bill/p-b989d40f4018b0580352cce5 (context), chamber-doc-56-1373-001-social-penal-code-bill/p-137607982e6acc6e6ac2bd77 (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-9fd076c2139ca964584af954 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50","kind":"prohibition","title":"Social Penal Code art. 234 § 2: intentionally failing to declare loss of a contribution exemption or reduction is a level 3 offence","jurisdiction":"BE","evidence":[{"id":"e1","sourceId":"social-penal-code-2010","passageId":"p-0e276246fe7c45c8c4a29448","quote":"§ 2. Met een sanctie van niveau 3 wordt bestraft eenieder die [1 opzettelijk]1 heeft nagelaten te verklaren dat hij"},{"id":"e2","sourceId":"social-penal-code-2010","passageId":"p-0e276246fe7c45c8c4a29448","quote":"niet langer recht heeft op een bijdragevrijstelling of -vermindering, zelfs indien dit slechts gedeeltelijk is, om geen"},{"id":"e3","sourceId":"social-penal-code-2010","passageId":"p-0e276246fe7c45c8c4a29448","quote":"(1)<W 2026-03-16/16, art. 57, 073; Inwerkingtreding : 01-09-2026>"},{"id":"e4","sourceId":"social-penal-code-2010","passageId":"p-ff956e1f5040ea3564f20762","quote":"1° een strafrechtelijke geldboete van 1600 tot 16.000 euro;"},{"id":"e5","sourceId":"social-penal-code-2010","passageId":"p-a82d57cfa4ba78d7371d4f6a","quote":"5° een administratieve geldboete van 800 tot 8000 euro."},{"id":"e6","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-7dc71b1cc1831547e73bfbe0","quote":"In artikel 234 van hetzelfde Wetboek, worden de volgende wijzigingen aangebracht:\n1° in de inleidende zin van paragraaf 1 worden de woorden \"wetens en willens\" vervangen door het woord \"opzettelijk\";"},{"id":"e7","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-7dc71b1cc1831547e73bfbe0","quote":"in paragraaf 2 worden de woorden \"wetens en willens\" vervangen door het woord \"opzettelijk\"."},{"id":"e8","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-439bc5a4d1330db3b847801d","quote":"treden in werking op de dag waarop de wet van 29 februari 2024 tot invoering van boek I van het Strafwetboek en de wet van 29 februari 2024 tot invoering van boek II van het Strafwetboek in werking treedt."},{"id":"e9","sourceId":"subcontracting-act-2024-05-15","passageId":"p-d65a1f4731be8238e6669c1e","quote":"De sanctie van niveau 3 bestaat uit hetzij een strafrechtelijke geldboete van 200 tot 2.000 euro, hetzij een administratieve geldboete van 100 tot 1.000 euro."},{"id":"e10","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-5ed616d21d3cf9c0e780426d","quote":"Artikel 101 van hetzelfde Wetboek, vervangen door de wet van 15 mei 2024, wordt vervangen als volgt:"},{"id":"e11","sourceId":"criminal-surcharges-act-1952-03-05","passageId":"p-ffcd467d4bd7204ab2e43494","quote":"wordt met [3 2,5 opdecimes]3 verhoogd"},{"id":"e12","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-c5d5cfd0758a573963a998bf","quote":"in het eerste lid, worden de woorden \"negentig decimes\" vervangen door de woorden \"2,5 opdecimes\""},{"id":"e13","sourceId":"social-penal-code-2010","passageId":"p-739c3b86722262f5c7dc1e2f","quote":"zijn eveneens van toepassing op de administratieve geldboeten bedoeld bij dit"},{"id":"e14","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-e009e042cd21ea934f66fddb","quote":"1° opzet, voor de opzettelijke misdrijven;"},{"id":"e15","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-e009e042cd21ea934f66fddb","quote":"Het algemeen opzet bestaat uit het voornemen om met kennis van zaken het door de wet strafbaar gestelde gedrag aan te nemen."},{"id":"e16","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-e009e042cd21ea934f66fddb","quote":"Er is sprake van het met kennis van zaken aannemen van het gedrag indien een persoon zich er bewust van is dat een omstandigheid bestaat of kan bestaan in de normale gang van zaken"},{"id":"e17","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-e009e042cd21ea934f66fddb","quote":"Het bijzonder opzet bestaat, naast de vereisten gesteld aan het algemeen opzet, uit het voornemen om het door de wet bepaalde resultaat te bereiken of uit een door de wet bepaalde bijzondere geestesgesteldheid bij de dader."},{"id":"e18","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-9a6e1377e8647755f16c613a","quote":"worden de bepalingen van dit boek toegepast op de misdrijven die bij boek II alsook bij die bijzondere wetten en verordeningen strafbaar zijn gesteld."},{"id":"e19","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-f0803676ea34e8a468ce19c1","quote":"Deze wet treedt in werking [1 op 1 september 2026]1"},{"id":"e20","sourceId":"criminal-code-harmonisation-act-ii-2026-03-30","passageId":"p-fec251b6d4ba6ab18f130cd2","quote":"vervangen door de woorden \"op 1 september 2026\"."},{"id":"e21","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-dfc34090c97f54c48e6d52ac","quote":"Evenmin kan een zwaardere hoofd- of bijkomende straf worden opgelegd dan die waarin ten tijde van het plegen van het misdrijf bij wet was voorzien."},{"id":"e22","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-dfc34090c97f54c48e6d52ac","quote":"In geval van wijziging van de strafwet na het plegen van het misdrijf gelden de voor de dader meest gunstige bepalingen."},{"id":"e23","sourceId":"social-penal-code-aggravation-act-2025-12-19","passageId":"p-bb94911432f8080c435524d0","quote":"wordt het woord \"zeventig\" telkens vervangen door het woord \"negentig\"."},{"id":"e24","sourceId":"social-penal-code-aggravation-act-2025-12-19","passageId":"p-896b7e4c44bf199b92deda4b","quote":"Inwerkingtreding : 1 februari 2026"},{"id":"e25","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-12fe0c0cad775cd933962218","quote":"geldboeten worden met 8 vermenigvuldigd) en de wet"},{"id":"e26","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-12fe0c0cad775cd933962218","quote":"ficiënt van 2,5, waardoor de bedragen met 1,25 worden"},{"id":"e27","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-cea0d2f18e3456d586e6a3f6","quote":"feiten die dateren van voor deze inwerkingtreding indien"},{"id":"e28","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-cea0d2f18e3456d586e6a3f6","quote":"het nieuwe systeem in concreto tot een mildere straf leidt."},{"id":"e29","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-236dd8ad99820ff0e4142145","quote":"moet het algemeen opzet worden"},{"id":"e30","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-236dd8ad99820ff0e4142145","quote":"terminologie (wetens en willens) te vervangen door het"},{"id":"e31","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-49bb14ca968181cc21ae7d51","quote":"Dit artikel wijzigt artikel 234 van het Sociaal Straf-"},{"id":"e32","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-63c2af98375ccb0579620aed","quote":"artikel 31 van het wetsontwerp werd ontwikkeld, kan"},{"id":"e33","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-137607982e6acc6e6ac2bd77","quote":"duiden dat voor die misdrijven een algemeen opzet volstaat"}],"actor":{"text":"Anyone benefiting from a social security contribution exemption or reduction, typically an employer.","evidenceIds":["e1","e2"]},"action":{"text":"Commits a level 3 offence by intentionally failing to declare that he is no longer, even partly, entitled to a contribution exemption or reduction, in order to pay no or lower contributions than due.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Meaning of 'opzettelijk' from 1 September 2026: art. 7 of the Penal Code (Book I, Act of 29 February 2024) lets the law require intent ('opzet') for intentional offences. General intent is the purpose of adopting, with knowledge of the facts, the conduct the law makes punishable; a person acts with knowledge when aware that a circumstance exists or can exist in the ordinary course of things. Special intent adds the purpose of reaching the result the law names, or a particular state of mind the law names. Art. 77 applies Book I to offences in special laws and regulations unless they provide otherwise. These legal texts do not classify art. 234. The explanatory memorandum of the bill behind the Act of 16 March 2026 (Chamber document 56 1373/001; a parliamentary document, not law) does: for art. 57, which amends art. 234, it refers to its commentary on the moral element under art. 31, which says that under the scheme of the new Penal Code the general intent must be named in the description of the offence, by replacing the present wording 'wetens en willens' with 'opzettelijk'. The Council of State's advice printed with the bill says the new Penal Code uses 'opzettelijk' to show that general intent suffices for those offences. On that reading art. 234 asks for general intent and the amendment restates the same mental element in new words. Whether purpose wording in the article itself (such as acting in order to obtain or keep an advantage) amounts to a special intent is a question for the courts and is not decided here.","evidenceIds":["e14","e15","e16","e17","e18","e29","e30","e31","e32","e33"]}],"timing":[{"text":"Until 31 August 2026 the § 2 of art. 234 read 'wetens en willens' (knowingly and wilfully). Art. 57 of the Act of 16 March 2026 replaced those words by 'opzettelijk' (intentionally), in force on the day the new Penal Code entered into force (art. 64); that day is 1 September 2026 under art. 38 of the Act of 29 February 2024 introducing Book I, as amended by art. 252 of the Act of 30 March 2026. The offence therefore already had a mental element before that date; the amendment changed the word, not whether intent is required. The definition of intent in the new Penal Code is recorded as a condition.","evidenceIds":["e3","e6","e7","e8","e19","e20"]},{"text":"For offences before 1 September 2026 the earlier art. 101 applies (as replaced by art. 45 of the Act of 15 May 2024): level 3 was criminal EUR 200-2,000 or administrative EUR 100-1,000, before surcharge. The Act of 16 March 2026 replaced that article.","evidenceIds":["e9","e10"]},{"text":"Change of penalty regime on 1 September 2026: under art. 2 of the Penal Code (Book I, in force 1 September 2026) no heavier penalty may be imposed than the one provided by law when the offence was committed, and where the penal law changes after the offence the provisions most favourable to the offender apply; art. 77 applies Book I to offences in special laws unless they provide otherwise. For an act wholly before 1 September 2026 the penalty cannot exceed the one then in force; which regime is more favourable in a given case is not decided here, and the text does not say how an offence continuing across that date is treated. The same memorandum (not law) quotes point 9 of the Council of State's advice 78.472/16: the rules of Book I of the new Penal Code apply to acts committed from its entry into force, and to earlier acts if the new arrangement leads in concreto to a milder penalty; the memorandum answers that the bill does not aim to combine old and new rules to obtain the most favourable regime. Neither passage addresses an offence that continues across the date.","evidenceIds":["e21","e22","e18","e27","e28"]}],"quantities":[{"text":"Level 3 fines: criminal EUR 1,600-16,000 or administrative EUR 800-8,000.","evidenceIds":["e4","e5"]},{"text":"Surcharge decimes come on top of the art. 101 amounts, for administrative fines too (art. 102). The Act of 5 March 1952 now increases fines by '2,5 opdecimes'; the Act of 16 March 2026 put those words in place of 'negentig decimes' (ninety decimes). 'Negentig' itself replaced 'zeventig' (seventy) from 1 February 2026 (Act of 19 December 2025, art. 2). Read arithmetically (a decime is one tenth) this is a factor 1.25 on the amounts in force from 1 September 2026, a factor 10 on the earlier amounts from 1 February to 31 August 2026, which gives the same totals, and a factor 8 on the earlier amounts before 1 February 2026; the legal texts state the number of decimes, not the factor. The explanatory memorandum of the bill behind the Act of 16 March 2026 (Chamber document 56 1373/001; a parliamentary document, not law) states two of these factors itself: the new Penal Code multiplies the fines by 8 to set the decimes counter to zero, and the coefficient of 2,5 multiplies the amounts by 1.25 ((0.025 + 0.1) x 10). The factor 10 for ninety decimes remains arithmetic.","evidenceIds":["e11","e12","e13","e23","e24","e25","e26"]}],"limitations":["Research package rq-4e59aa7e336914429df59c6fc40b9841 (p-0e276246fe7c45c8c4a29448). Context passages: p-ff956e1f5040ea3564f20762 and p-a82d57cfa4ba78d7371d4f6a (art. 101).","Consolidated Dutch text of the Social Penal Code (Act of 6 June 2010) from the Belgian Official Gazette (Justel) PDF as archived, page footer dated 10-09-2026; later amendments and case law were not verified. Legislation.","Sanction amounts come from art. 101 as replaced with effect from 1 September 2026 (context passages p-ff956e1f5040ea3564f20762 and p-a82d57cfa4ba78d7371d4f6a). They exclude the surcharge decimes (opdeciemen) that art. 102 also applies to administrative fines (see the quantity claim on the surcharge); art. 103 caps a fine multiplied by the number of workers at 100 times the maximum fine (context passages p-739c3b86722262f5c7dc1e2f, p-1fa7b17269a71bb96f79837b). Whether a criminal or administrative route is taken is decided by the prosecutor and administration, not modelled here.","9 December 2026 follow-up: the wording before 1 September 2026 is settled from the archived Act of 16 March 2026 (art. 57): 'wetens en willens' was replaced by 'opzettelijk', so intent was already an element. The earlier art. 101 (Act of 15 May 2024, art. 45, source subcontracting-act-2024-05-15) and the surcharge rule (Act of 5 March 1952, art. 1, source criminal-surcharges-act-1952-03-05, as amended by art. 2 of the Act of 16 March 2026, source social-criminal-law-amendment-act-2026-03-16) are archived and are now cited.","9 December 2026, archived texts: Book I of the Penal Code (source criminal-code-book-1-introduction-act-2024-02-29, arts. 2, 7, 38 and 77) and the Act of 30 March 2026 (source criminal-code-harmonisation-act-ii-2026-03-30, art. 252) were read. 'Opzettelijk' now has a statutory definition (art. 7 § 2: general or special intent) and the date of 1 September 2026 rests on a legal text. The Act of 30 March 2026 amends Justice legislation and holds no provision on the Social Penal Code. Not settled by these legal texts (the parliamentary documents read later are recorded in the next line): whether art. 234 asks for general or special intent, and whether the earlier words 'wetens en willens' meant the same in practice (case law not read). Art. 2 of the Penal Code (source criminal-code-book-1-introduction-act-2024-02-29) is recorded for the change of penalty regime on 1 September 2026; how it applies to an offence that continues across that date, and whether art. 2 reaches administrative fines, is not said in the text read. The Act of 19 December 2025 (source social-penal-code-aggravation-act-2025-12-19) was also read: it raised the surcharge from seventy to ninety decimes from 1 February 2026, so three surcharge periods exist, not two; the earlier statement of a single factor 10 before 1 September 2026 was too broad and is corrected.","9 December 2026, later saved texts: the parliamentary documents of the bill behind the Act of 16 March 2026 are archived (sources chamber-doc-56-1373-001-social-penal-code-bill, -002 report, -003 text adopted in committee, -004 text adopted in plenary on 12 March 2026; parliamentary documents, not law) and were read. On intent, the memorandum's commentary on art. 57 (amending art. 234) and the Council of State's general remark 14 are now recorded in the condition on 'opzettelijk': the drafters meant general intent and a change of wording only. This is the legislature's stated intention, not a court's reading; case law on 'wetens en willens' was still not read. The memorandum states the surcharge factors 8 and 1.25, which were recorded before as arithmetic only, and reproduces the Council of State's remark on the application of Book I in time; both are added to existing claims. The memorandum still names 8 April 2026 as the day the new Penal Code enters into force; the Act of 30 March 2026 moved that day to 1 September 2026, so the memorandum's date is outdated and the legal date stands. Its Dutch text speaks of replacing 'zeventig opdecimes' where the Act as adopted replaces 'negentig decimes'; the Act is the legal text. The documents are printed in two columns and the extraction interleaves Dutch and French, so quotes are short fragments of single lines. Still not said in the texts read: how an offence continuing across 1 September 2026 is treated, and whether art. 2 of the Penal Code reaches administrative fines.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from criminal-code-book-1-introduction-act-2024-02-29, social-criminal-law-amendment-act-2026-03-16 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-c2ebf3c4-7a89-4765-aa5d-9f624fea63d3

- inputSha256: `8111d65cd4d991c17c336d1248e91591fe2d3985363fa5a9128087688684fe5b`
- dependencyDigests: `{}`
- passages: civil-code-book-7-2026/p-a99cd88a282a45bbd63d964e (context), civil-code-book-7-2026/p-d8a61f30b85b4318fd1f9eaa (cited), civil-code-book-7-2026/p-151eea8559310327779b8d3d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c2ebf3c4-7a89-4765-aa5d-9f624fea63d3","kind":"obligation","title":"Commercial guarantee certificate for consumer goods (Civil Code art. 7.2.67, not in force before 1 September 2027): the certificate must contain a clear statement that the consumer has statutory, free remedies against the business for a lack of conformity which the commercial guarantee does not affect, the guarantor's name and address, the procedure to obtain performance of the guarantee, the goods covered and the guarantee conditions; non-compliance does not affect the binding nature of the guarantee for the guarantor","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-book-7-2026","passageId":"p-d8a61f30b85b4318fd1f9eaa","quote":"Het commerciële garantiebewijs bevat de volgende elementen:"},{"id":"e2","sourceId":"civil-code-book-7-2026","passageId":"p-d8a61f30b85b4318fd1f9eaa","quote":"een duidelijke verklaring dat de consument bij wet recht heeft op kosteloze sancties tegen de onderneming bij een conformiteitsgebrek en dat de commerciële garantie geen afbreuk doet aan die sancties;"},{"id":"e3","sourceId":"civil-code-book-7-2026","passageId":"p-d8a61f30b85b4318fd1f9eaa","quote":"de naam en het adres van de garant;"},{"id":"e4","sourceId":"civil-code-book-7-2026","passageId":"p-d8a61f30b85b4318fd1f9eaa","quote":"de procedure die de consument moet volgen om de uitvoering van de commerciële garantie te verkrijgen;"},{"id":"e5","sourceId":"civil-code-book-7-2026","passageId":"p-d8a61f30b85b4318fd1f9eaa","quote":"de aanduiding van het goed dat onder de commerciële garantie valt; en"},{"id":"e6","sourceId":"civil-code-book-7-2026","passageId":"p-d8a61f30b85b4318fd1f9eaa","quote":"de commerciële garantievoorwaarden."},{"id":"e7","sourceId":"civil-code-book-7-2026","passageId":"p-d8a61f30b85b4318fd1f9eaa","quote":"Niet-naleving van het eerste lid heeft geen invloed op de bindende aard van de commerciële garantie voor de garant."}],"actor":{"text":"A guarantor giving a consumer a commercial guarantee under Book 7, title 2 (sale of consumer goods).","evidenceIds":["e1","e3"]},"action":{"text":"Include in the commercial guarantee certificate: a clear statement of the consumer's statutory free remedies for lack of conformity, unaffected by the guarantee; the guarantor's name and address; the procedure to claim; the goods covered; and the guarantee conditions.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"exceptions":[{"text":"Failure to include these elements does not affect the binding nature of the commercial guarantee for the guarantor.","evidenceIds":["e7"]}],"limitations":["Research package rq-b631e652dc261df03d209452b3efc450 (civil-code-book-7-2026). Assigned passage p-d8a61f30b85b4318fd1f9eaa.","Source: Justel consolidated Dutch text of Civil Code Book 7 (registry status FUTURE_EFFECTIVE, recorded effective from 1 September 2027). Not in force on 9 December 2026; the Book 7 Act's transitional rule (art. 49, already proposed from civil-code-book-7-act-2026) keeps contracts concluded before 1 September 2027 under the old law.","Whether this article also reaches guarantees given under a service or construction contract (Book 7 title 4) is not stated in the passage; On review on 10 December 2026 arts. 7.2.63-7.2.69 were read, not claimed: the guarantor is the business, including a producer, that undertakes more than the legal conformity guarantee (art. 7.2.63), and gives the certificate on a durable medium at the latest at delivery of the good, in clear and understandable language (art. 7.2.66). Until 1 September 2027 the rule in force is old Civil Code art. 1649septies, stated in lk-0f6a8227-3231-4f3e-8d5e-959d2fdbc539.","For Flie: if a company issues guarantee certificates for installed consumer goods from Flie, the template must hold these five elements as office-maintained text; Flie must not claim the certificate is compliant.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from civil-code-book-7-2026 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-d3eaa748-87dd-45b5-b718-b1dafbaefb15

- inputSha256: `6aa1388ae279fca84dc7012e31c6901702d1aa44c4cd3119769b674b69ff5fb3`
- dependencyDigests: `{}`
- passages: civil-code-book-5-obligations-2022/p-6201eacb2b16d6ec7715a24d (context), civil-code-book-5-obligations-2022/p-7bd549d26cbb47506caeef00 (cited), civil-code-book-5-obligations-2022/p-b2bb1cceb32b81ea2e0e5da1 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d3eaa748-87dd-45b5-b718-b1dafbaefb15","kind":"obligation","title":"Sanctions for contractual non-performance (Civil Code art. 5.83): unless agreed otherwise, a creditor facing attributable non-performance may claim performance in kind, damages, termination, price reduction or suspend its own performance; incompatible sanctions cannot be combined; the first four must be preceded by a formal notice under arts. 5.231 to 5.233","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-7bd549d26cbb47506caeef00","quote":"Tenzij partijen anders overeengekomen zijn, beschikt de schuldeiser over de volgende sancties bij een toerekenbare niet-nakoming van de schuldenaar:"},{"id":"e2","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-7bd549d26cbb47506caeef00","quote":"het recht op uitvoering in natura van de verbintenis;"},{"id":"e3","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-7bd549d26cbb47506caeef00","quote":"het recht op herstel van zijn schade;"},{"id":"e4","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-7bd549d26cbb47506caeef00","quote":"het recht op ontbinding van het contract;"},{"id":"e5","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-7bd549d26cbb47506caeef00","quote":"het recht op prijsvermindering;"},{"id":"e6","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-7bd549d26cbb47506caeef00","quote":"het recht om de uitvoering van zijn eigen verbintenis op te schorten."},{"id":"e7","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-7bd549d26cbb47506caeef00","quote":"Met elkaar onverenigbare sancties kunnen niet worden gecumuleerd."},{"id":"e8","sourceId":"civil-code-book-5-obligations-2022","passageId":"p-7bd549d26cbb47506caeef00","quote":"De in werking stelling van de sancties bedoeld in het eerste lid, 1° tot 4°, moet worden voorafgegaan door een ingebrekestelling, overeenkomstig de artikelen 5.231 tot 5.233."}],"actor":{"text":"A contractual creditor facing an attributable non-performance by its debtor (for example a client facing a late contractor, or a contractor facing an unpaid invoice).","evidenceIds":["e1"]},"action":{"text":"May use, unless agreed otherwise, performance in kind, damages, termination, price reduction or suspension of its own performance; before using the first four it must send the debtor a formal notice.","evidenceIds":["e1","e2","e3","e4","e5","e6","e8"]},"conditions":[{"text":"Incompatible sanctions cannot be combined.","evidenceIds":["e7"]}],"timing":[{"text":"The formal notice precedes the sanctions of points 1 to 4.","evidenceIds":["e8"]}],"limitations":["Research package rq-7beb1e43648eb0863f0f036b5d0731cf (civil-code-book-5-obligations-2022). Assigned passage p-7bd549d26cbb47506caeef00.","Source: Civil Code Book 5 'Obligations' (Act of 28 April 2022, civil-code-book-5-obligations-2022), Justel consolidated Dutch text as archived (header: in force 1 January 2023, text updated to 1 July 2024). Some quotes stop mid-sentence. Not the Official Gazette text; force on 9 December 2026 and later amendments were not verified.","9 December 2026 follow-up: under art. 64 of the Act of 28 April 2022 (in force 1 January 2023), Book 5 governs legal acts and facts after that date, but unless the parties agreed otherwise the old Civil Code still governs the future effects of earlier acts and facts, and later acts and facts concerning an obligation that arose from them (lk-b2febcb4-a032-45aa-ba3f-f40f8833e73d). Book 5 is supplementary law unless its text or scope shows a mandatory or public-order character (art. 5.3, p-865b9439c1c2416206e9c3d6), so contract terms may displace many of these rules.","What a formal notice is, when law, contract or good faith require a period for performance and when no notice is needed (arts. 5.231 and 5.233) are stated in lk-024a2515-e0e7-4a41-9f64-a4b7bad78aef; on 2026-12-09 those claims, first cited here as context, were merged there so that those articles are stated once. Consumer debt-collection rules (Code of Economic Law Book XIX) add requirements for reminders to consumers and were not re-read.","For Flie: a dated record of a formal notice sent to a subcontractor or customer (who, when, what was demanded, which period) could be kept with a work order or site; Flie must not decide that a notice was valid or that a sanction is available.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from civil-code-book-5-obligations-2022 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### civil-code-book-5-obligations-2022 p-bccd2fee97f000bf05ac91b0 (context by lk-01441f08-510f-43dd-b52c-67980a9027a2)

```text
Art. 5.73. Uitvoering te goeder trouw en verbod van rechtsmisbruik
Een contract moet te goeder trouw uitgevoerd worden.
Krachtens het eerste lid:
1° moet elk van de partijen zich bij de uitvoering van het contract gedragen zoals een voorzichtig en redelijk persoon in dezelfde omstandigheden geplaatst;
2° mag niemand misbruik maken van de rechten die hij aan het contract ontleent.
Elke afwijking van dit artikel wordt voor niet-geschreven gehouden.
```

### civil-code-book-5-obligations-2022 p-053c2d5997cd6ed8be36b88f (cited by lk-01441f08-510f-43dd-b52c-67980a9027a2)

```text
Art. 5.74. Verandering van omstandigheden
Elke partij moet haar verbintenissen nakomen, ook al zou de uitvoering ervan meer bezwarend geworden zijn ofwel doordat de kostprijs van de uitvoering is gestegen, ofwel doordat de waarde van de tegenprestatie is verminderd.
De schuldenaar kan evenwel aan de schuldeiser vragen om het contract opnieuw te onderhandelen met het oog op de aanpassing of beëindiging ervan indien aan de volgende vereisten is voldaan:
1° een verandering van omstandigheden maakt de uitvoering van het contract buitensporig bezwarend, dermate dat de uitvoering ervan redelijkerwijze niet langer kan worden geëist;
2° die verandering onvoorzienbaar was bij de contractsluiting;
3° die verandering is ontoerekenbaar in de zin van artikel 5.225 aan de schuldenaar;
4° de schuldenaar dit risico niet voor zijn rekening heeft genomen; en
5° de wet noch het contract die mogelijkheid uitsluiten.
De partijen blijven hun verbintenissen nakomen in de loop van de heronderhandelingen.
Bij afwijzing of mislukking van de heronderhandelingen binnen een redelijke termijn, kan de rechter, op verzoek van één van de partijen, ofwel het contract aanpassen om het in overeenstemming te brengen met hetgeen de partijen redelijkerwijze zouden zijn overeengekomen op het tijdstip van de contractsluiting indien zij rekening hadden gehouden met de verandering van omstandigheden, ofwel het contract geheel of gedeeltelijk beëindigen op een datum die niet mag voorafgaan aan de verandering van omstandigheden en volgens de nadere regels die de rechter vaststelt. De vordering wordt ingesteld en behandeld zoals in kort geding.
Onderafdeling 2. Duur van het contract
```

### civil-code-book-5-obligations-2022 p-ae55e817f5d4c23bdffa92e6 (context by lk-01441f08-510f-43dd-b52c-67980a9027a2)

```text
Art. 5.75. Contract van onbepaalde duur
Een contract wordt voor een onbepaalde duur gesloten wanneer het geen uitdovende tijdsbepaling bevat.
Iedere partij kan het te allen tijde opzeggen, met inachtneming van de vereisten die de wet of het contract oplegt of, bij gebreke daarvan, door de kennisgeving aan de andere partij van een opzegging die een redelijke opzegtermijn vermeldt.
```

### civil-code-book-7-act-2026 p-83f27e940685b403569b150e (context by lk-01441f08-510f-43dd-b52c-67980a9027a2)

```text
Art. 5. In artikel 5.11 van hetzelfde Wetboek worden de volgende wijzigingen aangebracht:
a) de woorden "in de zin van het Wetboek van economisch recht" worden opgeheven;
b) de woorden "in de zin van dat Wetboek" worden opgeheven.
```

### civil-code-book-7-act-2026 p-ebfe24441a9f734d245d20f1 (cited by lk-01441f08-510f-43dd-b52c-67980a9027a2)

```text
Art. 6. In artikel 5.74, tweede lid, 5°, wordt het woord "noch" toegevoegd voor de woorden "de wet".
```

### civil-code-book-7-act-2026 p-9018335caad3884ba01affb0 (context by lk-01441f08-510f-43dd-b52c-67980a9027a2)

```text
Art. 7. Artikel 5.80 van het Burgerlijk Wetboek wordt vervangen als volgt:
"Art. 5.80. Risico-overdracht
Tenzij anders bepaald door de partijen, resulteert de eigendomsoverdracht niet in de overgang van het risico. Het risico gaat pas over door de levering van het goed.
Indien het goed tenietgaat door overmacht voorafgaand aan de levering, kan de schuldeiser van het goed niet langer de levering ervan eisen, maar is hij op zijn beurt bevrijd van de verbintenis om de prijs ervan te betalen.
De levering houdt de materiële, symbolische of intellectuele overhandiging van het goed in.".
```

### civil-code-book-7-act-2026 p-9b050d20d4c883a5b70e6267 (cited by lk-01441f08-510f-43dd-b52c-67980a9027a2, lk-0e7bd236-9ef8-4412-b086-0ee2765d4a12, lk-5fc145fc-68ec-4a5f-b3f9-d481af35f95f, lk-9ba672dc-336b-4de4-a8d6-77af3888638e, lk-9c5651c0-bf66-477b-8b48-c118ba14b9be)

```text
Art. 49. De bepalingen van boek 7 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet.
Tenzij partijen anders zijn overeengekomen, zijn die bepalingen niet van toepassing en blijven de vorige regels van toepassing:
1° op de toekomstige gevolgen van rechtshandelingen en rechtsfeiten die hebben plaatsgevonden voor de inwerkingtreding van deze wet;
2° in afwijking van het eerste lid, op rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet die betrekking hebben op een verbintenis ontstaan uit een rechtshandeling die of een rechtsfeit dat heeft plaatsgevonden voor de inwerkingtreding van deze wet.
HOOFDSTUK 6. - Inwerkingtreding
```

### civil-code-book-7-act-2026 p-a1b1b703e0b194d9db44abbe (cited by lk-01441f08-510f-43dd-b52c-67980a9027a2, lk-0e7bd236-9ef8-4412-b086-0ee2765d4a12, lk-5fc145fc-68ec-4a5f-b3f9-d481af35f95f, lk-9ba672dc-336b-4de4-a8d6-77af3888638e, lk-9c5651c0-bf66-477b-8b48-c118ba14b9be)

```text
Art. 50. Deze wet treedt in werking op de eerste dag van de twaalfde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad.
In afwijking van het eerste lid treden de artikelen 6, 8, 11, 14 en 15 in werking de tiende dag na de bekendmaking van deze wet in het Belgisch Staatsblad.
```

### civil-code-book-7-act-2026 p-5b6ea5b8f1133c3afcd8e3f1 (context by lk-01441f08-510f-43dd-b52c-67980a9027a2, lk-0e7bd236-9ef8-4412-b086-0ee2765d4a12, lk-5fc145fc-68ec-4a5f-b3f9-d481af35f95f, lk-9ba672dc-336b-4de4-a8d6-77af3888638e, lk-9c5651c0-bf66-477b-8b48-c118ba14b9be)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : 56-0743 Integraal Verslag : 16 juli 2026
```

### civil-code-book-7-act-2026 p-01593d547a6ddaa2caf5a56e (context by lk-01441f08-510f-43dd-b52c-67980a9027a2, lk-0cfef628-0d3b-4647-84a3-9d3d8986eb28, lk-9ba672dc-336b-4de4-a8d6-77af3888638e, lk-9c5651c0-bf66-477b-8b48-c118ba14b9be)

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
Dossiernummer : 2026072212
Naar boven
Naar boven
```

### civil-code-book-7-act-2026 p-da7fd04b0ab41bd3c847781a (cited by lk-01441f08-510f-43dd-b52c-67980a9027a2, lk-0cfef628-0d3b-4647-84a3-9d3d8986eb28, lk-9ba672dc-336b-4de4-a8d6-77af3888638e, lk-9c5651c0-bf66-477b-8b48-c118ba14b9be)

```text
Titel
2026005775
22 JULI 2026. - Wet tot invoeging van boek 7 "Bijzondere contracten" in het Burgerlijk Wetboek en tot wijziging van de boeken 1, 5, 8 en 9 van hetzelfde Wetboek en diverse andere wetten (Inwerkingtreding: 01-09-2027)
Bron: Justitie
Publicatie: 23 september 2026
Nummer: 2026005775
bladzijde: 51210
Dossiernummer: 2026-07-22/12
Inwerkingtreding : 1 september 2027
Deze tekst heeft de volgende teksten gewijzigd:
1971070904 2017030353 2019012168 2019013002 1804032154 1804032155 2019A12168 2022A32057 2022A32058 2025A05089 2019A12565 1804032150 2019A40586
```

### civil-code-book-7-act-2026 p-816dfffbce92f163f1326254 (context by lk-01441f08-510f-43dd-b52c-67980a9027a2, lk-0cfef628-0d3b-4647-84a3-9d3d8986eb28, lk-9ba672dc-336b-4de4-a8d6-77af3888638e, lk-9c5651c0-bf66-477b-8b48-c118ba14b9be)

```text
Inhoudstafel
HOOFDSTUK 1. - Inleidende bepaling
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

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-13894706699c67e8ae12d0c3 (cited by lk-0bf95f62-8143-420e-9109-e76652bd6e80, lk-38f2bf6f-693c-4449-8968-15c819e9a432)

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

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-24a1683fb97071a42659221f (cited by lk-0bf95f62-8143-420e-9109-e76652bd6e80, lk-38f2bf6f-693c-4449-8968-15c819e9a432)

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

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-4a9e5ea5e179cd4bc81ce6b5 (context by lk-0bf95f62-8143-420e-9109-e76652bd6e80, lk-38f2bf6f-693c-4449-8968-15c819e9a432)

```text
travail pendant la fermeture annuelle). Sont intégrés en outre au calcul opgenomen in de berekening de eindejaarspremie, het werkgeversaan-
la prime de fin d’année, la part patronale des tickets repas, le simple deel van de maaltijdtickets, het enkel vakantiegeld en de 1/2 van het
pécule et la 1/2 du double pécule de vacances. dubbel vakantiegeld.
CHAPITRE III. — Validité HOOFDSTUK III. — Geldigheid
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-c2c0ae38e398888d86f59aae (cited by lk-0bf95f62-8143-420e-9109-e76652bd6e80, lk-38f2bf6f-693c-4449-8968-15c819e9a432)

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

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-0da968be700c53621d3c56b2 (context by lk-0bf95f62-8143-420e-9109-e76652bd6e80, lk-38f2bf6f-693c-4449-8968-15c819e9a432)

```text
artikel 28;
23726 MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD
Vu la demande de la Commission paritaire de la construction; Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Sur la proposition du Ministre de l’Emploi, Op de voordracht van de Minister van Werk,
Nous avons arrêté et arrêtons : Hebben Wij besloten en besluiten Wij :
er
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-413664857022c437399ab350 (cited by lk-0bf95f62-8143-420e-9109-e76652bd6e80, lk-38f2bf6f-693c-4449-8968-15c819e9a432)

```text
MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD 23725
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-79954457e6b2d80951e2e9bf (context by lk-0bf95f62-8143-420e-9109-e76652bd6e80, lk-38f2bf6f-693c-4449-8968-15c819e9a432)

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

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-c2885f53596d5e439543c582 (context by lk-0bf95f62-8143-420e-9109-e76652bd6e80, lk-38f2bf6f-693c-4449-8968-15c819e9a432)

```text
Article 1 . Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage
du 12 juin 2014, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 12 juni 2014, geslo-
paritaire de la construction, relative à diverses conditions de travail. ten in het Paritair Comité voor het bouwbedrijf, betreffende diverse
arbeidsvoorwaarden.
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-98757d8e8c1759f5d686f794 (cited by lk-0bf95f62-8143-420e-9109-e76652bd6e80, lk-38f2bf6f-693c-4449-8968-15c819e9a432)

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

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-690f3e0d762ca1fef3c8bb73 (context by lk-0bf95f62-8143-420e-9109-e76652bd6e80, lk-38f2bf6f-693c-4449-8968-15c819e9a432)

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

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-3874b65e820b4486bed8247a (context by lk-0bf95f62-8143-420e-9109-e76652bd6e80, lk-38f2bf6f-693c-4449-8968-15c819e9a432)

```text
Art. 7. L’employeur prend à sa charge les frais liés à la carte Art. 7. De werkgever neemt de kosten op zich die verbonden zijn
personnelle pour l’utilisation du tachygraphe. Si l’ouvrier concerné aan de persoonlijke kaart voor het gebruik van de tachograaf. Indien de
quitte volontairement l’entreprise ou est licencié pour motif grave dans betrokken arbeider binnen de 5 jaar de onderneming verlaat of
les 5 ans, il doit alors rembourser une partie de ces frais à l’employeur ontslagen wordt om dringende redenen, dan dient hij een deel van deze
(proportionnellement au temps écoulé). kost (pro rata temporis) terug te betalen.
CHAPITRE VI. — Durée de validité HOOFDSTUK VI. — Geldigheidsduur
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-5b2d817a0ef729f2b1a03ed0 (cited by lk-0bf95f62-8143-420e-9109-e76652bd6e80, lk-38f2bf6f-693c-4449-8968-15c819e9a432)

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

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-d7cb1aed208936c2a13a36d8 (context by lk-0bf95f62-8143-420e-9109-e76652bd6e80, lk-38f2bf6f-693c-4449-8968-15c819e9a432)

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

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (context by lk-0bf95f62-8143-420e-9109-e76652bd6e80, lk-0ffcc0dc-3590-432a-ba7c-a409b4974031, lk-184a284d-0122-40b1-b4f1-5dfc6732683f, lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d, lk-222cc63e-b5b1-454f-8633-1bb0fa5854ce, lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0, lk-33d17f42-06f7-4089-a4cc-99aaca8bf209, lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-38f2bf6f-693c-4449-8968-15c819e9a432, lk-4126323b-c74e-4de9-aa44-f19ca53a404e)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-0bf95f62-8143-420e-9109-e76652bd6e80, lk-0ffcc0dc-3590-432a-ba7c-a409b4974031, lk-184a284d-0122-40b1-b4f1-5dfc6732683f, lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d, lk-222cc63e-b5b1-454f-8633-1bb0fa5854ce, lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0, lk-33d17f42-06f7-4089-a4cc-99aaca8bf209, lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-38f2bf6f-693c-4449-8968-15c819e9a432, lk-4126323b-c74e-4de9-aa44-f19ca53a404e)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (context by lk-0bf95f62-8143-420e-9109-e76652bd6e80, lk-0ffcc0dc-3590-432a-ba7c-a409b4974031, lk-184a284d-0122-40b1-b4f1-5dfc6732683f, lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d, lk-222cc63e-b5b1-454f-8633-1bb0fa5854ce, lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0, lk-33d17f42-06f7-4089-a4cc-99aaca8bf209, lk-37729e04-d652-4635-9d60-c67f5b99ee87, lk-38f2bf6f-693c-4449-8968-15c819e9a432, lk-4126323b-c74e-4de9-aa44-f19ca53a404e)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

### ten-year-liability-insurance-act-2017 p-dacbaa59b1ff199b163302fa (cited by lk-0cfef628-0d3b-4647-84a3-9d3d8986eb28, lk-9ba672dc-336b-4de4-a8d6-77af3888638e)

```text
Art. 2.Voor de toepassing van deze wet wordt verstaan onder:
1° aannemer: iedere natuurlijke of rechtspersoon, die zich er toe verbindt om voor rekening van een ander en tegen rechtstreekse of onrechtstreekse vergoeding, in volledige onafhankelijkheid maar zonder vertegenwoordigingsbevoegdheid, een bepaald onroerend werk op woningen die in België gelegen zijn te verrichten waarvoor de tussenkomst van een architect verplicht is krachtens artikel 4 van de wet van 20 februari 1939 op de bescherming van de titel en van het beroep van architect;
2° architect: elke natuurlijke persoon of rechtspersoon die ertoe gemachtigd is het beroep van architect uit te oefenen overeenkomstig artikel 2 van de wet van 20 februari 1939 op de bescherming van de titel en van het beroep van architect wanneer zijn tussenkomst wettelijk verplicht is krachtens artikel 4 van dezelfde wet en voor zover zijn of haar activiteit betrekking heeft op in België uitgevoerde werken en geleverde prestaties;
3° andere dienstverleners in de bouwsector: elke natuurlijke persoon of rechtspersoon, andere dan bouwpromotoren, die voor rekening van een derde en mits rechtstreekse of onrechtstreekse vergoeding zich ertoe verbindt, in volledige onafhankelijkheid maar zonder vertegenwoordigingsbevoegdheid, immateriële prestaties te verrichten die betrekking hebben op een bepaald onroerend werk op woningen die in België gelegen zijn. Het betreft onroerende werken waarvoor de tussenkomst van de architect verplicht is krachtens artikel 4 van de wet van 20 februari 1939 op de bescherming van de titel en van het beroep van architect;
4° woning: gebouw bestemd voor bewoning;
Hieronder wordt verstaan een gebouw of het gedeelte van een gebouw, inzonderheid een eengezinswoning of een appartement, dat van bij de aanvang van de onroerende werken wegens zijn aard uitsluitend of hoofdzakelijk is bestemd voor bewoning door een gezin of door een alleenstaande, en waar de verschillende gezinsactiviteiten worden uitgeoefend.
Zijn geen woning in de zin van deze omschrijving: de kamers in gemeenschappelijke gebouwen, d.w.z. de gebouwen waarvan ten minste één woonplaats of een sanitair lokaal wordt gebruikt door meerdere personen die onderling geen familiale band met elkaar hebben.
De Koning kan specifieke vormen van bewoning uitsluiten van het begrip woning.
5° [1 verzekeringsonderneming: de verzekeringsonderneming zoals gedefinieerd door artikel 5, 6°, en 7°, van de wet van 4 april 2014 betreffende de verzekeringen;]1
[1 6° de FSMA: de Autoriteit voor Financiële Diensten en Markten, bedoeld in artikel 44 van de wet van 2 augustus 2002 betreffende het toezicht op de financiële sector en de financiële diensten;
7° de minister: de minister bevoegd [2 voor Verzekeringen;]2]1
[2 8° gesloten ruwbouw: de elementen die bijdragen tot de stabiliteit of de stevigheid van het bouwwerk alsook de elementen die voor de wind- en waterdichtheid van het bouwwerk zorgen.]2
----------
(1)<W 2018-07-30/47, art. 96, 002; Inwerkingtreding : 15-09-2018>
(2)<W 2019-05-09/16, art. 23, 003; Inwerkingtreding : 01-07-2018>
```

### ten-year-liability-insurance-act-2017 p-ed06e887faccc786deb35a7d (cited by lk-0cfef628-0d3b-4647-84a3-9d3d8986eb28, lk-9ba672dc-336b-4de4-a8d6-77af3888638e)

```text
Art. 3.Voor de toepassing van deze wet wordt met verzekering van de tienjarige burgerlijke aansprakelijkheid bedoeld, de verzekering die de burgerlijke aansprakelijkheid bedoeld in de artikelen 1792 en 2270 van het Burgerlijk Wetboek dekt, voor een periode van tien jaar na de aanvaarding van de werken, beperkt tot de soliditeit, stabiliteit en waterdichtheid van de gesloten ruwbouw, wanneer deze laatste de soliditeit of de stabiliteit van de woning in gevaar brengt, met uitsluiting van:
1° de schade ingevolge radioactiviteit;
2° de schade voortvloeiend uit lichamelijke letsels [1 ...]1;
3° de schade van esthetische aard;
4° de zuivere immateriële schade;
5° de zichtbare schade of schade die door de verzekerde is gekend op het moment van voorlopige oplevering of die rechtstreeks volgt uit fouten, gebreken of wanprestaties door hem gekend op het moment van voormelde oplevering;
6° de schade ingevolge niet-accidentele pollutie;
7° de meerkosten voortvloeiend uit de wijzigingen en/of verbeteringen aan de woning na schadegeval;
8° de materiële en immateriële schade lager dan 2 500 euro. Dit bedrag is verbonden met de ABEX-index, met als basisindex deze van het eerste semester van 2007 en de index te weerhouden voor de indexatie zijnde deze op het moment van de aangifte van het schadegeval;
[1 9° schade voor dewelke de regelgeving een financiële tussenkomst voorziet ten voordele van slachtoffers van terreurdaden.]1
De uitsluitingen bepaald in de wet van 4 april 2014 betreffende de verzekeringen zijn eveneens van toepassing.
----------
(1)<W 2019-05-09/16, art. 23, 003; Inwerkingtreding : 01-07-2018>
```

### ten-year-liability-insurance-act-2017 p-39c70c9b6991eb3d2e283cd4 (context by lk-0cfef628-0d3b-4647-84a3-9d3d8986eb28, lk-9ba672dc-336b-4de4-a8d6-77af3888638e)

```text
Art. 4. Wordt beschouwd als verzekerde, elke natuurlijke persoon of rechtspersoon die het beroep van architect, aannemer of andere dienstverlener van de bouwsector uitoefent en die vermeld wordt in de verzekeringsovereenkomst, evenals zijn aangestelden en onderaannemers.
Het personeel, de stagiairs, de leerlingen en andere medewerkers van een natuurlijke persoon of rechtspersoon die het beroep van architect, aannemer of andere dienstverlener van de bouwsector uitoefenen, worden beschouwd als zijn aangestelden wanneer zij voor zijn rekening handelen.
Zijn eveneens gedekt in het geval van een rechtspersoon, de bestuurders, zaakvoerders, leden van het directiecomité en alle andere organen van de rechtspersoon die belast zijn met het beheer of het bestuur van de rechtspersoon, welke de benaming van hun functie ook is, wanneer zij handelen voor rekening van de rechtspersoon in het kader van de uitoefening van het beroep van architect, van aannemer of van andere dienstverlener in de bouwsector.
Hoofdstuk 3. - Verplichting tot verzekering
```

### ten-year-liability-insurance-act-2017 p-1ae061e0838f27ad45322ee4 (cited by lk-0cfef628-0d3b-4647-84a3-9d3d8986eb28, lk-9ba672dc-336b-4de4-a8d6-77af3888638e)

```text
Art. 5. Iedere architect, aannemer of andere dienstverlener van de bouwsector waarvan de tienjarige burgerlijke aansprakelijkheid in het gedrang kan komen als gevolg van handelingen die hij beroepshalve op in België gelegen woningen verricht of van handelingen van zijn aangestelden, wordt verplicht gedekt door een verzekering bedoeld in artikel 3.
```

### ten-year-liability-insurance-act-2017 p-bcb68c6c6370f5c37696ad56 (context by lk-0cfef628-0d3b-4647-84a3-9d3d8986eb28, lk-9ba672dc-336b-4de4-a8d6-77af3888638e)

```text
Art. 6. In de verzekeringsovereenkomst mag de dekking van de aansprakelijkheid bedoeld in artikel 3, per schadegeval, voor het totaal van de materiële en immateriële schade niet lager zijn dan :
1° 500 000 euro, ingeval de waarde van de wederopbouw van het gebouw bestemd voor bewoning 500 000 euro overstijgt;
2° de waarde van de wederopbouw van de woning, indien de waarde van de wederopbouw van het gebouw bestemd voor bewoning minder bedraagt dan 500 000 euro.
De bedragen bedoeld in het eerste lid zijn gekoppeld aan de ABEX-index, met als basisindex deze van het eerste semester van 2007 en de index te weerhouden voor de indexatie zijnde deze op het moment van de aangifte van het schadegeval.
```

### ten-year-liability-insurance-act-2017 p-51e5a2e95055e78541b07969 (context by lk-0cfef628-0d3b-4647-84a3-9d3d8986eb28)

```text
Artikel 1. Deze wet regelt een aangelegenheid als bedoeld in artikel 74 van de Grondwet.
Hoofdstuk 2. - Toepassingsgebied
```

### civil-code-book-7-act-2026 p-0a6c89a60d1c0ab1a60941b6 (context by lk-0cfef628-0d3b-4647-84a3-9d3d8986eb28, lk-9ba672dc-336b-4de4-a8d6-77af3888638e)

```text
Art. 37. In artikel 2.4.2.2, § 3, van het Belgisch Scheepvaartwetboek, worden de woorden "Titel XIII van boek III van het Burgerlijk Wetboek" vervangen door "Titel 4 van boek 7 van het Burgerlijk Wetboek".
Afdeling 7. - Wijziging van de wet van 31 mei 2017 betreffende de verplichte verzekering van de tienjarige burgerlijke aansprakelijkheid van aannemers, architecten en andere dienstverleners in de bouwsector van werken in onroerende staat en tot wijziging van de wet van 20 februari 1939 op de bescherming van de titel en van het beroep van architect
```

### civil-code-book-7-act-2026 p-a312a9d3346a8a92a60875d6 (cited by lk-0cfef628-0d3b-4647-84a3-9d3d8986eb28, lk-9ba672dc-336b-4de4-a8d6-77af3888638e)

```text
Art. 38. In artikel 3, eerste lid, inleidende zin, van de wet van 31 mei 2017 betreffende de verplichte verzekering van de tienjarige burgerlijke aansprakelijkheid van aannemers, architecten en andere dienstverleners in de bouwsector van werken in onroerende staat en tot wijziging van de wet van 20 februari 1939 op de bescherming van de titel en van het beroep van architect worden de woorden "de artikelen 1792 en 2270 van het Burgerlijk Wetboek dekt, voor een periode van tien jaar na de aanvaarding van de werken" vervangen door de woorden "artikel 7.4.57 van het Burgerlijk Wetboek dekt, voor elk conformiteitsgebrek dat zich voordoet ten laatste tien jaar vanaf de aanvaarding van het bouwwerk".
```

### civil-code-book-7-act-2026 p-ca60cab7189bb50d0496d2fe (cited by lk-0cfef628-0d3b-4647-84a3-9d3d8986eb28, lk-0e7bd236-9ef8-4412-b086-0ee2765d4a12, lk-9ba672dc-336b-4de4-a8d6-77af3888638e)

```text
Art. 39. In artikel 7 van dezelfde wet worden de woorden "gedurende de periode van tien jaar volgend op de aanvaarding van de werken en" vervangen door de woorden "voor elk conformiteitsgebrek dat zich voordoet ten laatste tien jaar vanaf de aanvaarding van het bouwwerk".
Afdeling 8. - Wijziging van de wet van 9 mei 2019 betreffende de verplichte verzekering van de burgerlijke beroepsaansprakelijkheid van architecten, landmeters-experten, veiligheids- en gezondheidscoördinatoren en andere dienstverleners in de bouwsector van werken in onroerende staat en tot wijziging van diverse wetsbepalingen betreffende de verzekering burgerrechtelijke aansprakelijkheid in de bouwsector
```

### construction-liability-insurance-act-2019 p-70697d083d4a9c116082506a (cited by lk-0e7bd236-9ef8-4412-b086-0ee2765d4a12)

```text
Art. 2. Voor de toepassing van deze wet wordt verstaan onder :
1° architect: elke natuurlijke persoon of rechtspersoon die ertoe gemachtigd is het beroep van architect uit te oefenen overeenkomstig artikel 2 van de wet van 20 februari 1939 op de bescherming van de titel en van het beroep van architect en voor zover zijn activiteit betrekking heeft op geleverde intellectuele prestaties in het kader van onroerende werken uitgevoerd in België;
2° landmeter-expert: elke natuurlijke of rechtspersoon die ertoe gemachtigd werd om het beroep van landmeter-expert uit te oefenen in de zin van artikel 2 van de wet van 11 mei 2003 tot bescherming van de titel en van het beroep van landmeter-expert, en voor zover zijn activiteit betrekking heeft op geleverde intellectuele prestaties in het kader van onroerende werken uitgevoerd in België;
3° veiligheids- en gezondheidscoördinator: elke natuurlijke of rechtspersoon die ertoe gemachtigd werd om de functie van veiligheids- en gezondheidscoördinator uit te oefenen in de zin van artikel 3, § 1, 12° of 13°, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk, en voor zover hun activiteit betrekking heeft op geleverde intellectuele prestaties in het kader van onroerende werken uitgevoerd in België;
4° andere dienstverleners in de bouwsector: elke natuurlijke persoon of rechtspersoon, andere dan bouwpromotoren, die voor rekening van een derde en mits rechtstreekse of onrechtstreekse vergoeding zich ertoe verbindt, in volledige onafhankelijkheid, doch zonder vertegenwoordigingsbevoegdheid, hoofdzakelijk immateriële prestaties te verrichten in het kader van onroerende werken uitgevoerd in België; onder prestaties voor rekening van derden vallen niet de prestaties die door de onderneming of de leden van een tijdelijke handelsvennootschap voor rekening van de onderneming zelf, een onderneming van de groep, dan wel voor rekening van één of meerdere leden van de tijdelijke handelsvennootschap worden verricht, wanneer deze laatste zelf instaan voor de uitvoering van de bouwwerken waarop deze prestaties betrekking hebben; de Koning kan bepaalde beroepen van deze categorie uitsluiten;
5° verzekeringsonderneming: de verzekeringsonderneming zoals gedefinieerd door artikel 5, 6° en 7°, van de wet van 4 april 2014 betreffende de verzekeringen;
6° de wet betreffende de verplichte verzekering van de tienjarige burgerlijke aansprakelijkheid: de wet van 31 mei 2017 betreffende de verplichte verzekering van de tienjarige burgerlijke aansprakelijkheid van aannemers, architecten en andere dienstverleners in de bouwsector van werken in onroerende staat en tot wijziging van de wet van 20 februari 1939 op de bescherming van de titel en van het beroep van architect;
7° België: het Belgisch grondgebied en de maritieme gebieden onder Belgische jurisdictie, te weten de territoriale zee en de exclusieve economische zone vastgesteld door de wet van 22 april 1999 betreffende de exclusieve economische zone van België in de Noordzee;
8° de FSMA: de Autoriteit voor Financiële Diensten en Markten, bedoeld in artikel 44 van de wet van 2 augustus 2002 betreffende het toezicht op de financiële sector en de financiële diensten;
9° de minister: de minister bevoegd voor Verze-keringen.
HOOFDSTUK 3. - Verplichting tot verzekering
```

### construction-liability-insurance-act-2019 p-c893744171e5782bdb819d14 (cited by lk-0e7bd236-9ef8-4412-b086-0ee2765d4a12)

```text
Art. 3. Elke architect, landmeter-expert, veiligheids- en gezondheidscoördinator of andere dienstverlener in de bouwsector van wie de aansprakelijkheid, met uitzondering van de tienjarige aansprakelijkheid bedoeld in de artikelen 1792 en 2270 van het Burgerlijk Wetboek, in het gedrang kan komen wegens de intellectuele prestaties die zij beroepshalve stellen of de intellectuele prestaties van hun aangestelden, is verplicht gedekt door een verzekering.
Elke architect, landmeter-expert, veiligheids- en gezondheidscoördinator of andere dienstverlener in de bouwsector heeft eveneens de verplichting om een verzekering af te sluiten die zijn aansprakelijkheid dekt voor vorderingen die worden ingesteld binnen een termijn van drie jaar te rekenen vanaf de dag dat er een einde gesteld is aan de inschrijving op de tabel van architecten of landmetersexperten of vanaf de dag dat de dienstverlener in de bouwsector zijn activiteiten beëindigt.
Voor de persoon die als werknemer in de zin van artikel 2, § 1, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk, de functie of de taken van de architect, landmeter-expert, veiligheids- en gezondheidscoördinator of andere dienstverlener in de bouwsector uitoefent, onderschrijft de werkgever een verzekering voor de burgerlijke aansprakelijkheid, behalve voor de gevallen bedoeld in artikel 9 en onverminderd de mogelijkheid voor de werkgever om zichzelf of zijn werknemer een globale verzekering bepaald in artikel 8, tweede lid te laten genieten.
```

### construction-liability-insurance-act-2019 p-1f7017abbd18c125a0c5a22c (context by lk-0e7bd236-9ef8-4412-b086-0ee2765d4a12)

```text
Art. 4. De dekking in geval van burgerlijke aansprakelijkheid, bedoeld in artikel 3, waarin de verzekeringsovereenkomst voorziet, mag, per schadegeval, niet lager liggen dan:
1° 1 500 000 euro voor de schade voortvloeiend uit lichamelijke letsels;
2° 500 000 euro voor het totaal van de materiële en immateriële schade;
3° 10 000 euro voor de voorwerpen die aan de verzekerde zijn toevertrouwd door de bouwheer;
met een jaarlijkse limiet van 5 000 000 euro, alle schadegevallen gecombineerd.
Het bedrag in de bepaling onder 1° van het eerste lid is gekoppeld aan het indexcijfer der consumptieprijzen. De basisindex is deze van de maand april 2007. Voor de indexering neemt men de index van het moment waarop het schadegeval wordt gemeld, in aanmerking.
De bedragen in de bepalingen onder 2° en 3°, van het eerste lid zijn gekoppeld aan de ABEX-index. De basisindex is deze van het eerste semester van 2007. Voor de indexering neemt men de index van het moment waarop het schadegeval wordt gemeld, in aanmerking.
```

### construction-liability-insurance-act-2019 p-7c49996d36bcd2c6bee63f4d (context by lk-0e7bd236-9ef8-4412-b086-0ee2765d4a12)

```text
Artikel 1. Deze wet regelt een aangelegenheid als bedoeld in artikel 74 van de Grondwet.
HOOFDSTUK 2. - Definities
```

### construction-liability-insurance-act-2019 p-dcd339282cd53a018258d208 (context by lk-0e7bd236-9ef8-4412-b086-0ee2765d4a12)

```text
Art. 8. De verzekeringen bedoeld in deze wet en die de aansprakelijkheid dekken van de architecten, de landmeters-experten, de veiligheids- en gezondheidscoördinatoren en de andere dienstverleners in de bouwsector mogen worden onderschreven ofwel onder de vorm van een jaarpolis ofwel onder de vorm van een polis per project.
Deze verzekeringen kunnen deel uitmaken van een globale verzekering onderschreven voor rekening van alle verzekeringsplichtigen die op een bepaalde werf moeten optreden. In dit geval is de verzekeringnemer, behoudens andersluidend beding, steeds verzekerd.
```

### construction-liability-insurance-act-2019 p-a04e18598b0c42384496a347 (cited by lk-0e7bd236-9ef8-4412-b086-0ee2765d4a12)

```text
Art. 9. In afwijking van artikel 3 is de architect, de landmeter-expert, de veiligheids- en gezondheidscoördinator of de andere dienstverlener in de bouwsector, indien hij zijn activiteit uitoefent als ambtenaar van de overheid of een daarvan afhankelijk orgaan, niet gehouden een verzekeringsdekking te nemen, voor zover zijn aansprakelijkheid gedekt wordt door de overheid of een daarvan afhankelijk orgaan.
Bij gebrek aan een verzekering als bedoeld in het eerste lid, is de overheid of een daarvan afhankelijk orgaan aansprakelijk ten aanzien van de benadeelden, onder dezelfde voorwaarden als de verzekeringsonderneming binnen de limieten van de waarborg voorzien in de wet van 4 april 2014 betreffende de verzekeringen; op hen zijn met name de nadere regelen en voorwaarden van toepassing van de verzekeringen voorzien bij deze wet en haar uitvoeringsbesluiten.
HOOFDSTUK 4. - Tariferingsbureau
```

### construction-liability-insurance-act-2019 p-9b8a1f94c3eaeebbcd536811 (context by lk-0e7bd236-9ef8-4412-b086-0ee2765d4a12)

```text
Art. 10. § 1. Het Tariferingsbureau vermeld in hoofdstuk 4 van de wet betreffende de verplichte verzekering inzake de tienjarige burgerlijke aansprakelijkheid, is eveneens bevoegd om de premie en de voorwaarden waaronder een verzekeringsonderneming een persoon dekt die gehouden is tot de verzekeringsplicht krachtens deze wet, en die geen dekking vindt op de markt, vast te stellen.
§ 2. Iedere persoon onderworpen aan de verzekeringsplicht krachtens deze wet kan bij het Tariferingsbureau een aanvraag indienen als ten minste drie verzekeringsondernemingen waartoe de persoon zich heeft gewend, geweigerd hebben hem een dekking toe te staan.
De Koning kan bijkomende voorwaarden vastleggen voor aanvaarding van de verzekeringsaanvraag en deze moduleren voor bepaalde risicocategorieën die Hij bepaalt.
Het Tariferingsbureau legt de premie vast rekening houdend met het risico dat de verzekeringnemer vertoont. Het kan zelf voorwaarden opleggen om het risico dat de verzekeringnemer vertoont te verminderen.
Indien het Bureau een risico weigert te dekken, motiveert het zijn beslissing.
§ 3. De Koning legt de voorwaarden vast voor de werking van het Bureau en de verplichtingen van de verzekeringsondernemingen.
```

### civil-code-book-7-act-2026 p-ae98c82f9a537068d0a700de (cited by lk-0e7bd236-9ef8-4412-b086-0ee2765d4a12, lk-9ba672dc-336b-4de4-a8d6-77af3888638e)

```text
Art. 40. In artikel 3 van de wet van 9 mei 2019 betreffende de verplichte verzekering van de burgerlijke beroepsaansprakelijkheid van architecten, landmeters-experten, veiligheids- en gezondheidscoördinatoren en andere dienstverleners in de bouwsector van werken in onroerende staat en tot wijziging van diverse wetsbepalingen betreffende de verzekering burgerrechtelijke aansprakelijkheid in de bouwsector worden de woorden "de artikelen 1792 en 2270" vervangen door "artikel 7.4.57".
Afdeling 9. - Wijziging van de wet van 9 juli 1971 tot regeling van de woningbouw en de verkoop van te bouwen of in aanbouw zijnde woningen
```

### civil-code-book-7-act-2026 p-51027582bc5fd5cd18d441bc (context by lk-0e7bd236-9ef8-4412-b086-0ee2765d4a12)

```text
Art. 41. In artikel 5 van de wet van 9 juli 1971 tot regeling van de woningbouw en de verkoop van te bouwen of in aanbouw zijnde woningen worden de woorden "1788 en 1789" vervangen door de woorden "7.4.24 en 7.4.25".
```

### civil-code-book-7-act-2026 p-7185c63506fb839b07bfd8b0 (context by lk-0e7bd236-9ef8-4412-b086-0ee2765d4a12, lk-9ba672dc-336b-4de4-a8d6-77af3888638e, lk-9c5651c0-bf66-477b-8b48-c118ba14b9be)

```text
Art. 48. De artikelen VI.43 en VI.44 van het Wetboek van economisch recht worden opgeheven.
HOOFDSTUK 5. - Overgangsbepaling
```

### construction-liability-insurance-act-2019 p-3d8df315747e68dff943852c (context by lk-0e7bd236-9ef8-4412-b086-0ee2765d4a12)

```text
Aanhef
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
De Kamer van volksvertegenwoordigers heeft aangenomen en Wij bekrachtigen, hetgeen volgt :
```

### construction-liability-insurance-act-2019 p-54add0896745b3da1b0c415a (cited by lk-0e7bd236-9ef8-4412-b086-0ee2765d4a12)

```text
Wijziging(en)
Wet van 22-07-2026 gepubliceerd op 23-09-2026
Gewijzigd artikel :3
Wet van 09-02-2024 gepubliceerd op 21-03-2024
Gewijzigde artikelen :
16; 19; 19/1; 19/2; 19/3; 19/4; 19/5
```

### construction-liability-insurance-act-2019 p-9c9e201c318f601601bbba94 (context by lk-0e7bd236-9ef8-4412-b086-0ee2765d4a12)

```text
Links
https://www.ejustice.just.fgov.be/eli/wet/2019/05/09/2019013002/justel Link kopiëren
Beeld van de officiële publicatie
PDF geconsolideerde versie
```

### fps-employment-posting-sheet-pc124-en p-ba26a39cd2bad151751ca144 (context by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031)

```text
• For painters: work to cornices using hooked ladders, called "cornice ladders" whereby the
cornices are at least 15 meters above the ground: 10%
• Plumbers-zinc processors: working on cornices in space at an altitude of over 15 meters
insofar the blue collar workers are working from suspended ladders, suspended gangways,
suspended bridges or suspended scaffolding: 10%
JC 124 19
Latest modification: 13/10/2026
Activities in the cornices are excluded.
The wage allowances for erecting and dismantling of scaffolding at an altitude of over 15 meters in
space and activities to cornices on suspended ladders, suspended gangways, suspended bridges and
suspended scaffolding do not apply for the work performed by the roofers.
The indicated rates should be calculated on the basis of the arranged wage and need to be paid only
to the blue collar workers working on the different heights and for the hours spent on these activities.
2.2.7.5 Unhealthy, harmful or difficult activities
```

### fps-employment-posting-sheet-pc124-en p-26408cc76ead80c6c0ca28d1 (cited by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031)

```text
Art. 3. As for Art.2, the indicated wage allowances are, due to the particular nature of these activities,
only payable for the time during which the activities referred to are performed.
A. List of the unhealthy activities
• Working with a gas blowtorch or with electric arc flame on painted, galvanized or lead-covered
metals: 10%
• Pistol painting work and atomisation activities: 10%
• Pistol work in the plasterer branch: 10%
• Cleaning with sandblasting: 10%
• Work executed by blue collar workers spreading with a syringe liquid pressurised hydrocarbon
containing products (tar or bitumen), or who are directly in contact with these products: 10%
• Working with a cutting disk for at least 1 hour uninterruptedly: 10%
• Pouring out bags of cement in the concrete mixer: 12,5%
• Operations with loose cement when there are no special installations and the worker is
seriously exposed to gushing cement: 12,5%
• Important scrape work on stucco by blue collar workers plasterers: 12,5%
• Impregnation of wood by moistening it with harmful products and / or processing of the thus
treated wood surfaces: 15%
• This wage allowance is not applicable to the roofers.
• Repairing of boilers (refractory stones): 25%
• Digging wells and tunnels with the pick hammer: 25%
```

### fps-employment-posting-sheet-pc124-en p-83a96805d70870efa39b588b (cited by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031)

```text
• Working in tunnels that are already in operation: 25%
• Activities during the execution of which the worker risks serious exposure to the effects of
decomposing organic substances, of fire, of water, of radioactive irradiations, of swamps, of
mire, of soot, of gases, of caustics, of acids, of dust in closed premises ; of work for
unblocking sewers in buildings: 25%
• Cleaning and restoring of ancient cesspools; cleaning and repairing of industrial ovens, when
these exhale harmful gases; outside work with cement gum: 50%
• Tarring of cesspools, inside work with cement gum: 100%
B. List of harmful or difficult activities
• Proceedings of blue collar workers entrusted with work of effective roofing: 4%
• Work on the insulators when loose glass wool is used: 5%
• Handling a concrete breaker, the mechanical pile driver or the pneumatic hammer: 10%
JC 124 20
Latest modification: 13/10/2026
• Operating a pneumatic rotary hammer or concrete breaker of at least 15 kilos: 15%
• Paving work: 10%
• Blowing of paving joints with compressed air: 10%
• Applying roads asphalt: for the operators of the asphalt paver, the tampers, the rakes and the
roller operators: 10%
• Soil stabilization activities with lime, including the drivers continuously employed on such a
```

### fps-employment-posting-sheet-pc124-en p-580b3607063b82a16b0b9547 (cited by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031)

```text
building site: 25%
• Working with a thermal lance:
o outside: 25%
o inside: 50%
• Working in compressed air under a pressure of
o 0 to 1,250 g / cm ²: 50%
o 1,251 to 2,000 g / cm ²: 100%
o 2,001 to 2,500 g / cm ² 200%
o 2,501 to 3,000 g / cm ²: 300%
• The following performances are required from the blue collar workers under a pressure of
o 0 to 1,250 g / cm ²: 3 shifts of 8 hours
o 1,251 to 2,000 g / cm ²: 4 shifts of 6 hours
o 2,001 to 2,500 g / cm ²: 6 shifts of 4 hours
o 2,501 to 3,000 g / cm ²: 8 shifts of 3 hours.
2.2.7.6 Aggregation of the wage allowances for special works
```

### fps-employment-posting-sheet-pc124-en p-d462fa77aca15a4ce58f3444 (cited by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031)

```text
Art. 4. In certain cases, the wage allowances referred to by the Articles 2 and 3 may be merged.
Merging the allowances is however not possible for the activities mentioned in the same section.
Moreover, merging of the wage allowances may not lead to a total amount that exceeds 50% of the
normal wage.
Just as it is the case for the Articles 2 and 3, given the particular nature of these activities, these wage
allowances are only due for the time during which the activities referred are actually performed.
2.2.7.7 Validity
This CLA comes into effect on 1 July 2014 and is concluded for an indefinite period
2.2.8 Specific allowances in companies that produce and / or supply ready-mixed
concrete
CLA of 26 June 2006 (80435) (R.D.18/05/2008 - B.O.G.03/07/2008)
amended by the CLA of 8 October 2009 (96323) (R.D.13/06/2010 - B.O.G.20/08/2010)
2.2.8.1 Scope
```

### fps-employment-posting-sheet-pc124-en p-ebd8c5efc7ba1245654f3f0d (context by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031)

```text
Art. 1.This CLA applies to:
1. the blue collar workers employed by companies producing and / or supply ready-mixed
concrete;
2. the employers who employ blue collar workers referred to under 1 °.
JC 124 21
Latest modification: 13/10/2026
2.2.8.2 Organisation and
```

### fps-employment-posting-sheet-pc124-fr p-deae41a2d0d4ff9a29aada56 (context by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031)

```text
o au-dessus de 10 mètres de vide : 10%
o au-dessus de 15 mètres de vide : 25%
• Métier de plafonnage: travail aux corniches, sur échelles, passerelles, ponts et échafaudages
suspendus : 10%.
• Peintres : le travail aux corniches à l'aide de l'échelle à crochet dite "échelle à corniche", la dite
corniche se trouvant à minimum 15 mètres du sol : 10%
CP 124 20
Dernière adaptation: 13/10/2026
• Plombiers-zingueurs seulement : travaux aux corniches au-dessus du vide et à plus de 15
mètres de hauteur pour autant que les ouvriers se trouvent sur des échelles suspendues, des
passerelles suspendues, des ponts suspendus ou des échafaudages suspendus : 10%
Les travaux exécutés dans les corniches sont exclus.
Les suppléments de salaires pour le placement et l'enlèvement d'échafaudages au-dessus de 15
mètres de vide et pour le travail aux corniches, sur échelles, passerelles, ponts et échafaudages
suspendus ne sont pas applicables aux travaux exécutés par des ouvriers couvreurs.
Les pourcentages indiqués doivent être calculés sur le salaire conventionnel et ne doivent être payés
qu'aux seuls ouvriers travaillant aux diverses hauteurs citées et pour les heures consacrées à ces
travaux.
2.2.7.5 Travaux insalubres, incommodes ou pénibles
```

### fps-employment-posting-sheet-pc124-fr p-4d789a9db4cc7ab79bd51a0e (cited by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031)

```text
Art. 3. Comme pour l'article 2, c'est en raison de la nature spéciale de ce genre de prestations que les
suppléments de salaires indiqués ne sont dus que pour le temps pendant lequel les travaux en cause
sont réellement effectués.
A. Liste des travaux insalubres
• Travail au chalumeau à gaz ou à l'arc électrique sur métaux ayant été peint, galvanisés ou
plombés : 10%
• Travaux de peinture au pistolet et de vaporisation : 10%
• Travail au pistolet dans les travaux de plafonnage : 10%
• Nettoyage au jet de sable : 10%
• Travail effectué par les ouvriers affectés à l'épandage à la lance de produits hydrocarbonés
(goudron ou bitume) sous forme liquide et sous pression ou qui sont en contact direct avec
ces produits : 10%
• Travail à la disqueuse si le travail est fait de manière continue pendant au moins 1 heure
d'affilée : 10%
• Vidage des sacs de ciment dans la bétonnière : 12,5%
• Manipulation du ciment en vrac lorsqu'il n'y a pas d'installations spéciales et que l'ouvrier est
sérieusement exposé aux poussières de ciment : 12,5%
• Travaux importants de décapage de plafonnage effectués par des ouvriers plafonneurs :
12,5%
• Imprégnation des bois par trempage avec des produits nocifs et/ou façonnage des bois ainsi
```

### fps-employment-posting-sheet-pc124-fr p-af1d38ee3476adf2f2d975c0 (cited by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031)

```text
traités : 15%
Ce supplément de salaire n'est pas applicable aux ouvriers-couvreurs.
• Réparation de chaudières (briques réfractaires : 25%
• Travaux de creusage au marteau-pic de puits ou tunnels : 25%
• Travaux dans les tunnels en service : 25%
• Travaux pour l'exécution desquels l'ouvrier est sérieusement exposé au contact de matières
organiques en décomposition, à l'influence du feu, de l'eau, des radiations radioactives, des
marais de la boue, des suies, des gaz, de matières corrosives, d'acides, des poussières dans
les locaux fermés ; travaux de désobstruction d'égouts dans les bâtiments : : 25%
CP 124 21
Dernière adaptation: 13/10/2026
• Nettoyage et réparation d'anciennes fosses d’aisance ; nettoyage et réparation de fours
industriels dans le cas où se dégageraient des émanations nocives ; travail au cement-gum à
l'extérieur : 50%
• Goudronnage de fosses d’aisance ; travail au cement-gum à l'intérieur : 100%
B. Liste des travaux incommodes ou pénibles
• Travaux des ouvriers chargés effectivement des travaux de couverture : 4%
• Travail des ouvriers calorifugeurs employant l'ouate de verre en vrac : 5%
• Maniement du brise-béton, de la dame mécanique ou du marteau pneumatique : 10%
• Maniement du marteau pneumatique perforateur ou brise béton d'au moins 15 kilos : 15%
```

### fps-employment-posting-sheet-pc124-fr p-362dec85df35164842c49474 (context by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031)

```text
• Travaux de pavage : 10%
• Soufflage des joints de pavage par air comprimé : : 10%
• Travaux d'asphaltage des routes : pour les conducteurs de la finisseuse, les latteurs, les
ratisseurs et les cylindreurs : 10%
• Travaux de stabilisation de sol à la chaux, y compris les chauffeurs occupés en permanence
sur ce genre de chantiers : 25%
• Travail à la lance thermique :
o à l'air libre : 25%
o à l'intérieur : 50%
• Travail dans l'air comprimé. Pression de :
o 0 à 1.250 g/cm² : 50%
o 1.251 à 2.000 g/cm² : 100%
o 2.001 à 2.500 g/cm² 200%
o 2.501 à 3.000 g/cm² : 300%
• Les prestations réclamées des ouvriers sont les suivantes :
o 0 à 1.250 g/ cm² : 3 équipes de 8 heures
o 1.251 à 2.000 g/ cm² : 4 équipes de 6 heures
o 2.001 à 2.500 g/ cm² : 6 équipes de 4 heures
o 2.501 à 3.000 g/ cm² : 8 équipes de 3 heures
2.2.7.6 Cumul des suppléments de salaires pour travaux spéciaux
```

### fps-employment-posting-sheet-pc124-fr p-cf20268c4056e2aee410f6e6 (cited by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031)

```text
Art. 4. Dans certains cas les suppléments de salaires prévus aux articles 2 et 3 peuvent être cumulés.
Toutefois, le cumul des suppléments n'est pas possible entre les travaux énumérés dans un même
article. De plus, le cumul ne peut conduire à un supplément de salaire total supérieur à 50% du salaire
normal.
Comme pour les articles 2 et 3, c'est en raison de la nature spéciale de ce genre de prestations que
ces suppléments de salaire sont uniquement dus pour le temps pendant lequel les travaux en cause
sont réellement effectués.
CP 124 22
Dernière adaptation: 13/10/2026
2.2.7.7 Durée de validité
```

### fps-employment-posting-sheet-pc124-fr p-6648878b7afda4d1a5ef49ba (context by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031)

```text
Art. 8. La présente convention collective de travail entre en vigueur le 1er juillet 2014. Elle est conclue
pour une durée indéterminée.
2.2.8 Indemnités spécifiques dans les entreprises qui produisent et/ou fournissent
du béton prêt à l’emploi
CCT du 26 juin 2006 (80435) (A.R. 18/05/2008 - M.B. 03/07/2008)
modifiée par la CCT du 8 octobre 2009 (96323) (A.R. 13/06/2010 - M.B. 20/08/2010)
2.2.8.1 Champ d'application
```

### fps-employment-posting-sheet-pc124-nl p-b5788a289d4fb633c7acb44b (context by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031)

```text
• Grondstabilisatiewerken met kalk met inbegrip van de chauffeurs doorlopend tewerkgesteld
op een dergelijke bouwplaats: 25%
• Het werken met een thermische lans:
o buiten: 25%
o binnen: 50%
• Werken in samengeperste lucht: Druk van
o 0 tot 1.250 g/cm²: 50%
o 1.251 tot 2.000 g/cm²: 100%
o 2.001 tot 2.500 g/cm² 200%:
o 2.501 tot 3.000 g/cm²: 300%
• De volgende prestaties worden van de arbeiders gevraagd. Druk van :
o 0 tot 1.250 g/cm²: 3 ploegen van 8 uren
o 1.251 tot 2.000 g/cm²: 4 ploegen van 6 uren
o 2.001 tot 2.500 g/cm²: 6 ploegen van 4 uren
o 2.501 tot 3.000 g/cm²: 8 ploegen van 3 uren.
2.2.7.6 Samenvoeging van de loonbijslagen voor bijzondere werken
```

### fps-employment-posting-sheet-pc124-nl p-cb40e55580f8dc3c7d7c1be3 (cited by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031)

```text
Art. 4. In bepaalde gevallen kan men de loonbijslagen bepaald bij de artikelen 2 en 3 samenvoegen.
Het samenvoegen van de bijslagen is evenwel niet mogelijk voor de in dezelfde rubriek vermelde
werken. Bovendien mag de samenvoeging van de loonbijslagen niet leiden tot een totaalbedrag dat
50% van het normale loon overschrijdt.
Net als bij de artikelen 2 en 3 zijn deze loonbijslagen, wegens de bijzondere aard van deze werken,
alleen maar verschuldigd voor de tijd waarin bedoelde werken inderdaad worden uitgevoerd.
2.2.7.7 Geldigheidsduur
```

### fps-employment-posting-sheet-pc124-nl p-c41695dea23aeea4ad0d6101 (context by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031)

```text
Art. 8. Deze collectieve arbeidsovereenkomst treedt in werking op 1 juli 2014. Zij wordt gesloten voor
een onbepaalde tijd.
2.2.8 Specifieke vergoedingen in ondernemingen die stortklaar beton produceren
en/of leveren
CAO van 26 juni 2006 (80435) (K.B. 18/05/2008 - B.S. 03/07/2008)
PC 124 22
Laatste aanpassing: 13/10/2026
gewijzigd door de CAO van 8 oktober 2009 (96323) (K.B. 13/06/2010 - B.S. 20/08/2010)
2.2.8.1 Toepassingsgebied
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-5a5776d92f1fffe336215e5b (cited by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031, lk-4126323b-c74e-4de9-aa44-f19ca53a404e)

```text
Druk van :
0 tot 1.250 g/cm2 : 3 ploegen van 8 uur 0 à 1.250 g/cm2 : 3 équipes de 8 heures
1.251 tot 2.000 g/cm2 : 4 ploegen van 6 uur 1.251 à 2.000 g/cm2 : 4 équipes de 6 heures
2.001 tot 2.500 g/cm2 : 6 ploegen van 4 uur 2.001 à 2.500 g/cm2 : 6 équipes de 4 heures
2.501 tot 3.000 g/cm2 : 8 ploegen van 3 uur 2.501 à 3.000 g/cm2 : 8 équipes de 3 heures
Voor de werken waarbij men zich bedient van botten of dijlaarzen, moeten deze door de werkgever ver-schaft worden.
Samenvoeging van de loonbijslagen voor bijzondere werken
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-3fe03841ddcede5f989af9e3 (cited by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031, lk-4126323b-c74e-4de9-aa44-f19ca53a404e)

```text
Art. 24. In bepaalde gevallen kan men de loonbijslagen bepaald bij de artikelen 22 en 23 samenvoegen.
Het samenvoegen van de bijslagen is evenwel niet mogelijk voor de in eenzelfde artikel vermelde werken. Bovendien mag de samenvoeging van de loonbijslagen niet leiden tot een totaal bedrag dat 50 pct. van het normale loon overschrijdt.
Net als bij de artikelen 22 en 23 zijn deze loonbijslagen, wegens de bijzondere aard van deze werken, alleen maar verschuldigd voor de tijd waarin bedoelde werken inderdaad worden uitgevoerd.
HOOFDSTUK XI. - Beschermingskleding
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-1ff947e94d116ec1264d4bcc (context by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031)

```text
Art. 25. De werkgevers zijn verplicht beschermingskledij tegen regen en koude ter beschikking te stellen van de arbeiders die aan dergelijk weer zijn blootgesteld. De kledij moet de bescherming geven zoals bepaald in het ARAB, de Codex over het welzijn op het werk en de welzijnswet van 4 augustus 1996 en haar uitvoeringsbesluiten.
HOOFDSTUK XII. - Arbeid in opeenvolgende ploegen
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-98289d18cea630c10b4f5fc9 (context by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031, lk-4126323b-c74e-4de9-aa44-f19ca53a404e)

```text
- meer dan 10 meters in de ruimte . . . . . 10
- meer dan 15 meters in de ruimte . . . . . 25
Alleen voor stukadoorswerk : werken aan dakgoten, op hangladders, hangende loopplanken, hangbruggen en hangsteigers . . . . . 10
Voor de schilders : het werk aan dakgoten met behulp van de haakladders, "dakgootladder" genaamd waarbij genoemde dakgoot zich tenminste 15 meters boven de grond bevindt . . . . . 10
Voor de loodgieters-zinkbewerkers alleen : werken aan dakgoten in de ruimte en meer dan 15 meters hoog voorzover de arbeiders zich bevinden op hangladers, hangende loopplanken, hangbruggen of hangsteigers . . . . . 10
Werken in de dakgoten zijn uitgesloten.
De loonbijslagen voor het oprichten en het afbreken van steigers meer dan 15 meters in de ruimte en voor werken aan dakgoten op hangladders, hangende loopplanken, hangbruggen en hangsteigers zijn niet van toepassing voor de werken uitgevoerd door de dakdekkers.
De aangeduide percentages moeten berekend worden op het regelingsloon en hoeven slechts uitbetaald te worden aan de arbeiders die werken op de verschillende aangeduide hoogten en voor de uren die aan deze werken besteed worden.
II. Ongezonde, hinderlijke of lastige werken
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-f2508cdd54ddf66605b8e6a5 (cited by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031, lk-4126323b-c74e-4de9-aa44-f19ca53a404e)

```text
Art. 23. Zoals voor artikel 22 zijn de aangegeven loonbijslagen wegens de bijzondere aard van deze werken alleen maar verschuldigd voor de tijd waarin bedoelde werken worden uitgevoerd.
A. Lijst der ongezonde werken
Toe te kennen loonbijslag (pct.)
Werken met de steekvlam met gas of met elektrische boogvlam op geschilderde, gegalvaniseerde of verloodde metalen . . . . . 10
Pistoolschilderwerken en verstuivingwerken . . . . . 10
Het werk met pistool in de stukadoorwerken . . . . . 10
Reinigen met zandstralen . . . . . 10
Werk uitgeoefend door arbeiders die met de spuit koolwaterstofhoudende producten (teer of bitumen) in de vorm van vloeistof en onder druk spreiden, of die rechtstreeks in contact komen met die producten . . . . . 10
Het werken met een snijschijf als tenminste 1 uur lang ononderbroken wordt gewerkt . . . . . 10
Het uitgieten van zakken cernent in de betonmolen . . . . . 12,5
Behandeling van los cement wanneer er geen spe- ciale installaties zijn en de arbeider ernstig blootgesteld is aan stuivend cement . . . . . 12,5
Belangrijke schraapwerkzaamheden op stukadoorswerken door arbeiders stukadoors . . . . . 12,5
lmpregneren van hout door bevochtiging met schadelijke producten en/of bewerking van het aldus behandelde hout . . . . . 15
Deze loonbijslag is niet toepasselijk op de dakdekkers.
Herstelling van stookketels (vuurvaste stenen) . . . . . 25
Graven van putten en tunnels met de kaphamer . . . . . 25
Werken in ingebruik zijnde tunnels . . . . . 25
Werken bij de uitvoering waarvan de arbeider op ernstige wijze blootgesteld is aan aanrakingen met in ontbinding verkerende organische stoffen, aan de uitwerkselen van vuur, water, radioactieve bestralingen, moerassen, slijk, roet, gassen, bijtende stoffen, zuren, stof in gesloten lokalen; werken voor ontstopping van riolen in gebouwen . . . . . 25
Reinigen en herstellen van oude beerputten; reinigen en herstellen van nijverheidsovens, wanneer deze schadelijke gassen uitwasemen; het buitenwerk met het cementgum . . . . . 50
Het teren van beerputten, het binnenwerk met het cementgum . . . . . 100
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-882fa18d3cbeb63fe9f2c651 (cited by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031, lk-4126323b-c74e-4de9-aa44-f19ca53a404e)

```text
B. Lijst der hinderlijke of lastige werken
Toe te kennen loonbijslag (pct.)
Werkzaamheden van arbeiders belast met werken van effectieve dakbedekking . . . . . 4
Werk van de kalorifugeurs wanneer zij los glasvvol gebruiken . . . . . 5
Het hanteren van de betonbreker, het mechanische heiblok of de pneumatische hamer . . . . . 10
Bedienen van een pneumatische boorhamer of betonbreker van minstens 15 kilo . . . . . 15
Bestratingwerken . . . . . 10
Uitblazen van bestratingsvoegen met samengeperste lucht . . . . . 10
Aanleggen van wegenasfalt : voor de bestuurders van de afwerkmachine, de aanstampers, de harkers en de walsbestuurders . . . . . 10
Grondstabilisatiewerken met kalk met inbegrip van de chauffeurs doorlopend tewerkgesteld op een der gelijke bouwplaats . . . . . 25
Het werken met een thermische lans :
- buiten . . . . . 25
- binnen . . . . . 50
Werken in samengeperste lucht :
Druk van :
0 tot 1.250 g/cm2 . . . . . 50
1.251 tot 2.000 g/cm2 . . . . . 100
2.001 tot 2.500 g/cm2 . . . . . 200
2.501 tot 3.000 g/cm2 . . . . . 300
De volgende prestaties worden van de arbeiders gevraagd :
```

### pc124-cao-2011-10-13-conditions p-3f85f47c66c24b91a7a0b6b2 (context by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031)

```text
2.001 tot 2.500 g/cm2 200 2.001 à 2.500 g/cm2 200
2.501 tot 3.000 g/cm2 300 2.501 à 3.000 g/cm2 300
De volgende prestaties worden van de arbeiders ge- Les prestations réclamées des ouvriers sont les sui-
vraagd: vantes:
Druk van: Pression de:
0 tot 1.250 g/cm2: 3 ploegen van 8 uur 0 à 1.250 g/cm2: 3 équipes de 8 heures
1.251 tot 2.000 g/cm2: 4 ploegen van 6 uur 1.251 à 2.000 g/cm2: 4 équipes de 6 heures
2.001 tot 2.500 g/cm2: 6 ploegen van 4 uur 2.001 à 2.500 g/cm2: 6 équipes de 4 heures
2.501 tot 3.000 g/cm2: 8 ploegen van 3 uur 2.501 à 3.000 g/cm2: 8 équipes de 3 heures
Voor de werken waarbij men zich bedient van bonen Pour les travaux où l'on se sert de bottes ou de cuis-
of dijlaarzen, moeten deze door de werkgever ver- sardes, celles-ci doivent être fournies par l'em-
schaft worden. ployeur.
Samenvoeging van de loonbijslagen voor bijzon- III. Cumul des suppléments de salaires pour travaux
dere werken spéciaux
```

### pc124-cao-2011-10-13-conditions p-7c4296cc60e5c5d07cb8d749 (cited by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031)

```text
Artikel 24. In bepaalde gevallen kan men Article 24. Dans certains cas les suppléments de sa-
. de loonbij-
slagen bepaald bij de artikelen 22 en 23 samenvoe- laires prévus aux articles 22 et 23 peuvent être cu-
gen. mulés.
Het samenvoegen van de bijslagen is evenwel niet Toutefois, le cumul des suppléments n'est pas pos-
mogelijk voor de in eenzelfde artikel vermelde wer- sible entre les travaux énumérés dans un même arti-
ken. Bovendien mag de samenvoeging van de loon- cle. De plus, le cumul ne peut conduire à un supplé-
bijslagen niet leiden tot een totaal bedrag dat 50% ment de salaire total supérieur à 50% du salaire nor-
van het normale loon overschrijdt. mal.
Net ais bij de artikelen 22 en 23 zijn deze loonbijsla- Comme pour les articles 22 et 23, c'est en raison de
gen, wegens de bijzondere aard van deze werken, la nature spéciale de ce genre de prestations que
alleen maar verschuldigd voor de tijd waarin bedoel- ces suppléments de salaire sont uniquement dus
de werken inderdaad worden uitgevoerd. pour le temps pendant lequel les travaux en cause
sont réellement effectués.
Hoofdstuk 11 — Beschermingskleding Chapitre 11 — Vêtements de protection
```

### pc124-cao-2011-10-13-conditions p-277fe6d490c8b20243106362 (context by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031)

```text
Artikel 25. De werkgevers zijn verplicht bescher- Article 25. Les employeurs sont tenus de fournir des
mingskledij tegen regen en koude ter beschikking te vêtements de protection contre la pluie et le froid aux
stellen van de arbeiders die aan dergelijk weer zijn ouvriers soumis à de semblables intempéries. Les
blootgesteld. De kledij moet de bescherming geven vêtements doivent offrir la protection telle que déter-
zoals bepaald in het ARAB, de codex over het welzijn minée dans le RGPT, le codex sur le bien-être au
op het werk en de welzijnswet van 4 augustus 1996 travail et la loi du 4 août 1996 sur le bien-être et ses
en haar uitvoeringsbesluiten. arrêtés d'exécution.
Arbeidsvoorwaarden — CAO — 13/10/2011 — CCT — Conditions de travail —20
d
Hoofdstuk 12— Arbeid in opeenvolgende Chapitre 12 — Travail en équipes successives
ploegen
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-ae0c654c1f1a29d990439f52 (context by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031, lk-4126323b-c74e-4de9-aa44-f19ca53a404e)

```text
Art. 10. A l’article 14 de la convention collective de travail du Art. 10. In artikel 14 van de collectieve arbeidsovereenkomst van
25 juin 2009 - Octroi d’une prime à la formation, la date du 25 juni 2009 - Toekenning van een opleidingspremie, wordt datum
31 décembre 2013 est remplacée par ″31 décembre 2017″. 31 december 2013 door ″31 december 2017″ vervangen.
CHAPITRE V. — Dispositions finales HOOFDSTUK V. — Slotbepalingen
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-aad22f4b428cc007967513b0 (cited by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031, lk-4126323b-c74e-4de9-aa44-f19ca53a404e)

```text
Art. 11. Cette convention collective de travail est conclue pour une Art. 11. Deze collectieve arbeidsovereenkomst wordt gesloten voor
durée déterminée. Elle entre en vigueur le 1er janvier 2014 et expire le een bepaalde duur. Ze treedt in werking op 1 januari 2014 en verstrijkt
31 décembre 2017. op 31 december 2017.
Vu pour être annexé à l’arrêté royal du 10 avril 2015. Gezien om te worden gevoegd bij het koninklijk besluit van
10 april 2015.
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
*
SERVICE PUBLIC FEDERAL EMPLOI, FEDERALE OVERHEIDSDIENST WERKGELEGENHEID,
TRAVAIL ET CONCERTATION SOCIALE ARBEID EN SOCIAAL OVERLEG
[2015/200998] [2015/200998]
10 AVRIL 2015. — Arrêté royal rendant obligatoire la convention 10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend
collective de travail du 12 juin 2014, conclue au sein de la wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,
Commission paritaire de la construction, relative aux suppléments gesloten in het Paritair Comité voor het bouwbedrijf, betreffende
de salaires (1) de loontoeslagen (1)
PHILIPPE, Roi des Belges, FILIP, Koning der Belgen,
A tous, présents et à venir, Salut. Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Vu la loi du 5 décembre 1968 sur les conventions collectives de travail Gelet op de wet van 5 december 1968 betreffende de collectieve
et les commissions paritaires, notamment l’article 28; arbeidsovereenkomsten en de paritaire comités, inzonderheid op
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-903b1e9eb15ce8d0a59f77f6 (context by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031, lk-4126323b-c74e-4de9-aa44-f19ca53a404e)

```text
artikel 28;
Vu la demande de la Commission paritaire de la construction; Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Sur la proposition du Ministre de l’Emploi, Op de voordracht van de Minister van Werk,
Nous avons arrêté et arrêtons : Hebben Wij besloten en besluiten Wij :
er
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-99bd15ab06a6e7227a7487f4 (cited by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031, lk-4126323b-c74e-4de9-aa44-f19ca53a404e)

```text
MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD 24699
CHAPITRE IV. — Convention collective de travail du 25 juin 2009 HOOFDSTUK IV. — Collectieve arbeidsovereenkomst van 25 juni 2009
Octroi d’une prime à la formation Toekenning van een opleidingspremie
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-07dc62f8c19c9365ba773406 (context by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031, lk-4126323b-c74e-4de9-aa44-f19ca53a404e)

```text
Article 1 . Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage
du 12 juin 2014, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 12 juni 2014,
paritaire de la construction, relative aux suppléments de salaires. gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de
loontoeslagen.
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-29b88c4a09599f34b1290995 (cited by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031, lk-4126323b-c74e-4de9-aa44-f19ca53a404e)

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
Suppléments de salaires Loontoeslagen
(Convention enregistrée le 19 août 2014 (Overeenkomst geregistreerd op 19 augustus 2014
sous le numéro 123049/CO/124) onder het nummer 123049/CO/124)
CHAPITRE Ier. — Champ d’application HOOFDSTUK I. — Toepassingsgebied
er
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-3a06133e552139c674bdb00f (context by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031, lk-4126323b-c74e-4de9-aa44-f19ca53a404e)

```text
Article 1 . La présente convention collective de travail s’applique Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing
aux employeurs des entreprises ressortissant à la Commission paritaire op de werkgevers van de ondernemingen die ressorteren onder het
de la construction et aux ouvriers qu’ils occupent. Paritair Comité voor het bouwbedrijf en op de arbeiders die zij
tewerkstellen.
On entend par ″ouvriers″ : les ouvriers et les ouvrières occupés en Onder ″arbeiders″ verstaat men : de arbeiders en arbeidsters tewerk-
vertu d’un contrat de travail d’ouvrier, visé à l’article 2 de la loi du gesteld krachtens een arbeidsovereenkomst voor werklieden, bedoeld
3 juillet 1978 relative aux contrats de travail. in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereen-
komsten.
24700 MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD
CHAPITRE II. — Suppléments de salaire pour travaux spéciaux HOOFDSTUK II. — Loonbijslagen voor bijzondere werken
I. Travaux pour l’exécution desquels les ouvriers sont exposés à I. Werken bij de uitvoering waarvan de arbeiders gevoelens van
éprouver des sentiments d’insécurité, d’appréhension, d’inquiétude, onzekerheid, vrees, onrust, kunnen ondervinden, in weerwil van de
en dépit des mesures de sécurité prises getroffen veiligheidsmaatregelen
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-4e02ea4cd78163852cdb8e4c (context by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031, lk-4126323b-c74e-4de9-aa44-f19ca53a404e)

```text
Art. 7. Les heures prestées la nuit entre 22 et 6 heures sont payées à Art. 7. ’s Nachts gepresteerde uren tussen 22 en 6 uur worden
raison de 125 p.c. du salaire. betaald tegen 125 pct. van het loon.
Dans ce cas également, il est accordé une demi-heure d’interruption In dit geval wordt er eveneens een half uur dienstonderbreking voor
du travail sans perte de rémunération, destinée à la prise d’un repas. schafttijd toegekend, zonder loonverlies.
Pour les travaux subissant l’influence des marées (tels que les travaux Voor de werken die de invloed van de getijden ondergaan (zoals
aux digues et aux brise-lames), les heures prestées le matin entre 6 et werken aan dijken en golfbrekers), worden de ’s ochtends tussen 6 en
7 heures et les heures prestées le soir, entre 18 et 22 heures sont payées 7 uur en ’s avonds tussen 18 en 22 uur gepresteerde uren betaald tegen
à raison de 115 p.c. du salaire. 115 pct. van het loon.
Cette disposition ne peut toutefois pas entraîner la réduction de ce Deze bepaling mag echter niet tot gevolg hebben dat het bedrag
que l’employeur octroyait jusqu’ici en application de dispositions vermindert van hetgeen de werkgever tot hiertoe in het kader van de
propres à l’entreprise. beschikkingen eigen aan de onderneming, toekende.
CHAPITRE V. — Durée de validité HOOFDSTUK V. — Geldigheidsduur
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-d7fb04535dfe3b853a1fb17b (cited by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031, lk-4126323b-c74e-4de9-aa44-f19ca53a404e)

```text
Art. 8. La présente convention collective de travail entre en vigueur Art. 8. Deze collectieve arbeidsovereenkomst treedt in werking op
le 1er juillet 2014 et remplace les chapitres X, XII et XIII de la convention 1 juli 2014 en vervangt de hoofdstukken X, XII en XIII van de collectieve
collective de travail du 13 octobre 2011 relative aux conditions de travail arbeidsovereenkomst van 13 oktober 2011 betreffende de arbeidsvoor-
(numéro d’enregistrement : 106851/CO/124). waarden (registratienummer: 106851/CO/124).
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
[C − 2015/12066] [C − 2015/12066]
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-fd58d9118fc006509f5857f0 (context by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031, lk-4126323b-c74e-4de9-aa44-f19ca53a404e)

```text
10 AVRIL 2015. — Arrêté royal rendant obligatoire la convention 10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend
collective de travail du 12 juin 2014, conclue au sein de la wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,
Commission paritaire de la construction, relative à la modernisa- gesloten in het Paritair Comité voor het bouwbedrijf, betreffende
tion du droit du travail et la modification de différentes conven- de modernisering van het arbeidsrecht en wijziging van verschil-
tions collectives de travail relatives à l’organisation du temps de lende collectieve arbeidsovereenkomsten over arbeidstijdorganisa-
travail dans les entreprises qui ressortissent à la Commission tie in de ondernemingen die ressorteren onder het Paritair Comité
paritaire de la construction (1) voor het bouwbedrijf (1)
PHILIPPE, Roi des Belges, FILIP, Koning der Belgen,
A tous, présents et à venir, Salut. Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Vu la loi du 5 décembre 1968 sur les conventions collectives de travail Gelet op de wet van 5 december 1968 betreffende de collectieve
et les commissions paritaires, notamment l’article 28; arbeidsovereenkomsten en de paritaire comités, inzonderheid op
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-6606ba3411b9e510e733ee83 (cited by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031, lk-4126323b-c74e-4de9-aa44-f19ca53a404e)

```text
- à l’intérieur ............................................................................................ 50 - binnen ..................................................................................................... 50
Travail dans l’air comprimé : Werken in samengeperste lucht :
Pression de : Druk van :
2
- 0 à 1 250 g/cm .................................................................................... 50 - 0 tot 1 250 g/cm2 .................................................................................. 50
2
- 1 251 à 2 000 g/cm ........................................................................... 100 - 1 251 tot 2 000 g/cm2 ......................................................................... 100
- 2 001 à 2 500 g/cm2 ........................................................................... 200 - 2 001 tot 2 500 g/cm2 ......................................................................... 200
2
- 2 501 à 3 000 g/cm ........................................................................... 300 - 2 501 tot 3 000 g/cm2 ......................................................................... 300
Les prestations réclamées des ouvriers sont les suivantes : De volgende prestaties worden van de arbeiders gevraagd :
Pression de : Druk van :
- 0 à 1 250 g/cm2 : 3 équipes de 8 heures; - 0 tot 1 250 g/cm2 : 3 ploegen van 8 uur;
- 1 251 à 2 000 g/cm2 : 4 équipes de 6 heures; - 1 251 tot 2 000 g/cm2 : 4 ploegen van 6 uur;
2
- 2 001 à 2 500 g/cm : 6 équipes de 4 heures; - 2 001 tot 2 500 g/cm2 : 6 ploegen van 4 uur;
- 2 501 à 3 000 g/cm2 : 8 équipes de 3 heures; - 2 501 tot 3 000 g/cm2 : 8 ploegen van 3 uur.
Pour les travaux où l’on se sert de bottes ou de cuissardes, celles-ci Voor de werken waarbij men zich bedient van botten of dijlaarzen,
doivent être fournies par l’employeur. moeten deze door de werkgever verschaft worden.
III. Cumul des suppléments de salaires pour travaux spéciaux III. Samenvoeging van de loonbijslagen voor bijzondere werken
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-6c0f9d22cc19a38477e939f5 (cited by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031, lk-4126323b-c74e-4de9-aa44-f19ca53a404e)

```text
Art. 4. Dans certains cas les suppléments de salaires prévus aux Art. 4. In bepaalde gevallen kan men de loonbijslagen bepaald bij de
articles 2 et 3 peuvent être cumulés. artikelen 2 en 3 samenvoegen.
Toutefois, le cumul des suppléments n’est pas possible entre les Het samenvoegen van de bijslagen is evenwel niet mogelijk voor de
travaux énumérés dans un même article. De plus, le cumul ne peut in eenzelfde artikel vermelde werken. Bovendien mag de samenvoe-
conduire à un supplément de salaire total supérieur à 50 p.c. du salaire ging van de loonbijslagen niet leiden tot een totaal bedrag dat 50 pct.
normal. van het normale loon overschrijdt.
Comme pour les articles 2 et 3, c’est en raison de la nature spéciale de Net als bij de artikelen 2 en 3 zijn deze loonbijslagen, wegens de
ce genre de prestations que ces suppléments de salaire sont uniquement bijzondere aard van deze werken, alleen maar verschuldigd voor de tijd
dus pour le temps pendant lequel les travaux en cause sont réellement waarin bedoelde werken inderdaad worden uitgevoerd.
effectués.
MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD 24703
CHAPITRE III. — Travail en équipes successives HOOFDSTUK III. — Arbeid in opeenvolgende ploegen
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-940f9462d4d2f8cce4a7ee82 (context by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031)

```text
Art. 5. Pour le calcul de la rémunération pour travail en équipes, Art. 5. Bij het berekenen van de vergoeding voor ploegwerk, wordt
il est uniquement tenu compte de la période de vingt-quatre heures au enkel rekening gehouden met het tijdstip van het etmaal waarop de
cours de laquelle le travail est effectué. werken worden uitgevoerd.
Sans tenir compte ni de la dénomination des différentes équipes ni de Ongeacht de benaming van de verschillende ploegen en ongeacht het
l’heure à laquelle le travail est entamé ou terminé, les heures de uur waarop het werk wordt aangevat of beëindigd, worden de
prestation entre : uurprestaties tussen :
- 6 et 14 heures sont payées à raison de 110 p.c. du salaire; - 6 en 14 uur betaald tegen 110 pct. van het loon;
- 14 et 22 heures sont payées à raison de 110 p.c. du salaire; - 14 en 22 uur betaald tegen 110 pct. van het loon;
- 22 et 6 heures sont payées à raison de 125 p.c. du salaire. - 22 en 6 uur betaald tegen 125 pct. van het loon.
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-33a8a433b17da8ccb8efe4e3 (cited by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031)

```text
Art. 2. Sans préjudice des dispositions impératives du Règlement Art. 2. Onverminderd de dwingende bepalingen van het Algemeen
Général pour la Protection du Travail, du Codex sur le bien-être au Reglement voor de Arbeidsbescherming, de codex over het welzijn op
travail et de la loi du 4 août 1996 sur le bien-être et ses arrêtés het werk en de welzijnswet van 4 augustus 1996 en haar uitvoerings-
d’exécution, qui imposent des obligations aux ouvriers, la responsabi- besluiten, die verplichtingen opleggen aan de arbeiders, is de werkge-
lité d’assurer la sécurité du travail incombe à l’employeur. ver verantwoordelijk voor de arbeidsveiligheid.
En cela il est aidé par le service de prévention et de protection au Hierbij wordt hij bijgestaan door de dienst voor bescherming en
travail et, s’il y en a une, par la délégation syndicale. preventie op het werk en door de vakbondsafvaardiging, indien er
één is.
Les suppléments de salaires prévus au présent article ne sont pas De in dit artikel bedoelde loonbijslagen zijn dus niet bestemd tot
destinés à compenser le danger qu’il y aurait à effectuer les prestations compenseren van het gevaar dat eventueel bestaat bij de uitvoering van
en cause. de betrokken prestaties.
En effet, toutes précautions et mesures appropriées doivent toujours Alle voorzorgsmaatregelen en aangepaste maatregelen moeten immers
être prises pour que le travail puisse s’effectuer dans les conditions de steeds getroffen zijn om de uitvoering van het werk mogelijk te maken
sécurité et de protection suffisante. in omstandigheden die voldoende veiligheid en bescherming waar-
borgen.
Il n’en reste pas moins qu’en raison des caractéristiques propres à Het blijft niettemin waar dat het, wegens de bijzondere omstandig-
l’exécution de certaines tâches, il soit justifié d’y attacher un supplé- heden waarin bepaalde taken moeten uitgevoerd worden, gerechtvaar-
ment de salaire parce que les ouvriers ont à compter avec des digd is hiervoor een loonbijslag uit te keren aangezien de arbeiders af
contraintes ou des émotions résultant de circonstances sortant de te rekenen hebben met spanningen of emoties verbonden aan buiten-
l’ordinaire. gewone omstandigheden.
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-b43fada2203d1ffa2198c653 (context by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031)

```text
En conséquence, ces suppléments de salaires sont uniquement dus Deze loonbijslagen zijn bijgevolg enkel verschuldigd over de tijd
pour le temps pendant lequel les ouvriers sont occupés à des travaux waarin de arbeiders bezig zijn met de hierna nader omschreven
tels qu’ils se trouvent détaillés ci-après : werken :
Supplément de salaire à accorder p.c. Toe te kennen loonbijslag pct.
Réparation de couvertures en ardoises (naturelles ou artificielles) ou Herstelling van leidaken (natuurlijke of kunstmatige) of pannen-
en tuiles sur des toitures normales situées à un niveau minimum de daken op normaal dakwerk gelegen op minimum 20 m hoogte wanneer
20 mètres au-dessus du sol, quand il n’y a pas de corniche de er kroonlijsten ontbreken ........................................................................... 10
base .............................................................................................................. 10
Peinture de charpentes métalliques et de pylônes à une hauteur de 15 Schilderen van metalen gebinten en pylonen op een minimum van
mètres au minimum ................................................................................... 10 15 m hoogte ................................................................................................. 10
Travaux avec coffrage glissant continu à moins de 25 mètres de Werken met continu glijbekisting op minder dan 25 m hoogte .... 10
hauteur .......................................................................................................... 10
Travaux d’égouts et autres canalisations exécutés en tranchées Rioleringswerken en andere leidingen uitgevoerd in nauwe sleuven
étroites d’au moins 1,70 mètres de profondeur .................................... 10 met een diepte van ten minste 1,70 m .................................................... 10
Travaux en galeries : travaux de percement jusqu’à l’achèvement des Werken in galerijen: doorboringswerken tot bij de voltooiing van de
installations provisoires d’éclairage et de ventilation et que soit assurée voorlopige verlichtings- en ventilatieinstallaties en tot dat de veilig-
la sécurité conformément au Règlement général pour la Protection du heid, overeenkomstig het algemeen reglement voor de arbeidsbescher-
Travail ........................................................................................................... 10 ming, is gewaarborgd ................................................................................ 10
Préposés aux machines enripant des roches lorsque le travail doit être Bedienaars van rots-ripmachines als het werk in moeilijke omstan-
exécuté dans des conditions difficiles (talus rocheux et conditions digheden moet worden uitgevoerd (rotsachtig talud en gevaarlijke
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-6c08e612312e2041214b4815 (context by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031)

```text
- travaux à hauteur de 40 à 60 mètres ................................................ 20 - werken op een hoogte van 40 tot 60 meter .................................... 20
- travaux à hauteur de 60 à 80 mètres ................................................ 30 - werken op een hoogte van 60 tot 80 meter .................................... 30
- travaux à hauteur de 80 mètres et plus ........................................... 40 - werken op een hoogte van 80 meter en hoger ............................... 40
La hauteur est toujours calculée à partir du radier. De hoogte wordt altijd berekend van de funderingsplaat af.
Travaux de gros œuvre (immeubles-tours et buildings) effectués en In de hoogte uitgevoerde ruwbouwwerken (toren- en flatgebouwen),
hauteur, si celui qui les exécute se trouve directement au-dessus du wanneer degene die deze werken uitvoert zich rechtstreeks in de
vide : ruimte bevindt :
- travaux à hauteur de 25 à 40 mètres ................................................ 10 - werken op een hoogte van 25 tot 40 meter .................................... 10
- travaux à hauteur de 40 à 60 mètres ................................................ 20 - werken op een hoogte van 40 tot 60 meter .................................... 20
- travaux à hauteur de 60 à 80 mètres ................................................ 30 - werken op een hoogte van 60 tot 80 meter .................................... 30
- travaux à hauteur de 80 mètres et plus ........................................... 40 - werken op een hoogte van 80 meter en hoger ............................... 40
Le placement et l’enlèvement d’échafaudages : Het oprichten en het afbreken van steigers:
- au-dessus de 10 mètres de vide ........................................................ 10 - meer dan 10 meter in de ruimte ....................................................... 10
- au-dessus de 15 mètres de vide ........................................................ 25 - meer dan 15 meter in de ruimte ....................................................... 25
Pour le métier de plafonnage seulement : travail aux corniches, sur Alleen voor stukadoorswerk : werken aan dakgoten, op hangladders,
échelles, passerelles, ponts et échafaudages suspendus ...................... 10 hangende loopplanken, hangbruggen en hangsteigers ....................... 10
Pour les peintres : le travail aux corniches à l’aide de l’échelle à Voor de schilders : het werk aan dakgoten met behulp van de
crochet dite ″échelle à corniche″, la dite corniche se trouvant à haakladders, ″dakgootladder″ genaamd waarbij genoemde dakgoot
minimum 15 mètres du sol ....................................................................... 10 zich ten minste 15 meter boven de grond bevindt .............................. 10
Pour les plombiers-zingueurs seulement : travaux aux corniches Voor de loodgieters-zinkbewerkers alleen : werken aan dakgoten in
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-167b1a9f743ac0ebbba20037 (cited by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031, lk-4126323b-c74e-4de9-aa44-f19ca53a404e)

```text
au-dessus du vide et à plus de 15 mètres de hauteur pour autant de ruimte en meer dan 15 meter hoog voorzover de arbeiders zich
que les ouvriers se trouvent sur des échelles suspendues, bevinden op hangladders, hangende loopplanken, hangbruggen of
des passerelles suspendues, des ponts suspendus ou des échafaudages hangsteigers ................................................................................................. 10
suspendus ..................................................................................................... 10
Les travaux exécutés dans les corniches sont exclus. Werken in de dakgoten zijn uitgesloten.
Les suppléments de salaires pour le placement et l’enlèvement De loonbijslagen voor het oprichten en het afbreken van steigers
d’échafaudages au-dessus de 15 mètres de vide et pour le travail aux meer dan 15 meter in de ruimte en voor werken aan dakgoten op
corniches, sur échelles, passerelles, ponts et échafaudages suspendus ne hangladders, hangende loopplanken, hangbruggen en hangsteigers zijn
sont pas applicables aux travaux exécutés par des ouvriers couvreurs. niet van toepassing voor de werken uitgevoerd door de dakdekkers.
Les pourcentages indiqués doivent être calculés sur le salaire De aangeduide percentages moeten berekend worden op het rege-
conventionnel et ne doivent être payés qu’aux seuls ouvriers travaillant lingsloon en hoeven slechts uitbetaald te worden aan de arbeiders die
aux diverses hauteurs citées et pour les heures consacrées à ces travaux. werken op de verschillende aangeduide hoogten en voor de uren die
aan deze werken besteed worden.
II. Travaux insalubres, incommodes ou pénibles II. Ongezonde, hinderlijke of lastige werken
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-66bcf6b3bc44746783360b19 (cited by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031, lk-4126323b-c74e-4de9-aa44-f19ca53a404e)

```text
Art. 3. Comme pour l’article 2, c’est en raison de la nature spéciale Art. 3. Zoals voor artikel 2 zijn de aangegeven loonbijslagen wegens
de ce genre de prestations que les suppléments de salaires indiqués ne de bijzondere aard van deze werken alleen maar verschuldigd voor de
sont dus que pour le temps pendant lequel les travaux en cause sont tijd waarin bedoelde werken worden uitgevoerd.
réellement effectués.
A. Liste des travaux insalubres A. Lijst der ongezonde werken
Supplément de salaire à accorder p.c. Toe te kennen loonbijslag pct.
Travail au chalumeau à gaz ou à l’arc électrique sur métaux ayant été Werken met de steekvlam met gas of met elektrische boogvlam op
peints, galvanisés ou plombés .................................................................. 10 geschilderde, gegalvaniseerde of verloodde metalen .......................... 10
Travaux de peinture au pistolet et de vaporisation ......................... 10 Pistoolschilderwerken en verstuivingwerken .................................. 10
Travail au pistolet dans les travaux de plafonnage ......................... 10 Het werk met pistool in de stukadoorwerken ................................. 10
Nettoyage au jet de sable ...................................................................... 10 Reinigen met zandstralen ...................................................................... 10
Travail effectué par les ouvriers affectés à l’épandage à la lance de Werk uitgeoefend door arbeiders die met de spuit koolwaterstof-
produits hydrocarbonés (goudron ou bitume) sous forme liquide et houdende producten (teer of bitumen) in de vorm van vloeistof en
sous pression ou qui sont en contact direct avec ces produits .......... 10 onder druk spreiden, of die rechtstreeks in contact komen met die
producten ..................................................................................................... 10
Travail à la disqueuse si le travail est fait de manière continue Het werken met een snijschijf als tenminste 1 uur lang ononder-
pendant au moins 1 heure d’affilée ......................................................... 10 broken wordt gewerkt ............................................................................... 10
Vidage des sacs de ciment dans la bétonnière ............................... 12,5 Het uitgieten van zakken cement in de betonmolen .................... 12,5
Manipulation du ciment en vrac lorsqu’il n’y a pas d’installations Behandeling van los cement wanneer er geen speciale installaties zijn
spéciales et que l’ouvrier est sérieusement exposé aux poussières de en de arbeider ernstig blootgesteld is aan stuivend cement ........... 12,5
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-e2e8b457c1ae1751f7cca34f (cited by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031, lk-4126323b-c74e-4de9-aa44-f19ca53a404e)

```text
ciment ........................................................................................................ 12,5
24702 MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD
Travaux importants de décapage de plafonnage effectués par des Belangrijke schraapwerkzaamheden op stukadoorswerken door arbei-
ouvriers plafonneurs ............................................................................... 12,5 ders stukadoors ........................................................................................ 12,5
Imprégnation des bois par trempage avec des produits nocifs et/ou Impregneren van hout door bevochtiging met schadelijke producten
façonnage des bois ainsi traités ............................................................... 15 en/of bewerking van het aldus behandelde hout ................................... 15
Ce supplément de salaire n’est pas applicable aux ouvriers- Deze loonbijslag is niet toepasselijk op de dakdekkers.
couvreurs.
Réparation de chaudières (briques réfractaires) ............................... 25 Herstelling van stookketels (vuurvaste stenen) ................................ 25
Travaux de creusage au marteau-pic de puits ou tunnels .............. 25 Graven van putten en tunnels met de kaphamer ............................ 25
Travaux dans les tunnels en service .................................................... 25 Werken in ingebruik zijnde tunnels .................................................... 25
Travaux pour l’exécution desquels l’ouvrier est sérieusement exposé Werken bij de uitvoering waarvan de arbeider op ernstige wijze
au contact de matières organiques en décomposition, à l’influence du blootgesteld is aan aanrakingen met in ontbinding verkerende organi-
feu, de l’eau, des radiations radioactives, des marais, de la boue, des sche stoffen, aan de uitwerkselen van vuur, water, radioactieve
usines, des gaz, de matières corrosives, d’acides, des poussières dans bestralingen, moerassen, slijk, roet, gassen, bijtende stoffen, zuren,
les locaux fermés; travaux de désobstruction d’égouts dans les bâti- stof in gesloten lokalen; werken voor ontstopping van riolen in
ments ............................................................................................................. 25 gebouwen ..................................................................................................... 25
Nettoyage et réparation d’anciennes fosses d’aisance; nettoyage et Reinigen en herstellen van oude beerputten; reinigen en herstellen
réparation de fours industriels dans le cas où se dégageraient des van nijverheidsovens, wanneer deze schadelijke gassen uitwasemen;
émanations nocives; travail au cement-gum à l’extérieur .................. 50 het buitenwerk met het cementgum ....................................................... 50
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-7a5ef7877bc1f9e45de50333 (cited by lk-0ffcc0dc-3590-432a-ba7c-a409b4974031, lk-4126323b-c74e-4de9-aa44-f19ca53a404e)

```text
Goudronnage de fosses d’aisance; travail au cement-gum à l’inté- Het teren van beerputten, het binnenwerk met het cement-
rieur ............................................................................................................. 100 gum ............................................................................................................ 100
B. Liste des travaux incommodes ou pénibles B. Lijst der hinderlijke of lastige werken
Supplément de salaires à accorder p.c. Toe te kennen loonbijslag pct.
Travaux des ouvriers chargés effectivement des travaux de couver- Werkzaamheden van arbeiders belast met werken van effectieve
ture .................................................................................................................. 4 dakbedekking ................................................................................................ 4
Travail des ouvriers calorifugeurs employant l’ouate de verre en Werk van de kalorifugeurs wanneer zij los glaswol gebruiken ...... 5
vrac .................................................................................................................. 5
Maniement du brise-béton, de la dame mécanique ou du marteau Het hanteren van de betonbreker, het mechanische heiblok of de
pneumatique ................................................................................................ 10 pneumatische hamer .................................................................................. 10
Maniement du marteau pneumatique perforateur ou brise béton d’au Bedienen van een pneumatische boorhamer of betonbreker van
moins 15 kilos .............................................................................................. 15 minstens 15 kilo .......................................................................................... 15
Travaux de pavage ................................................................................. 10 Bestratingwerken .................................................................................... 10
Soufflage des joints de pavage par air comprimé ............................ 10 Uitblazen van bestratingsvoegen met samengeperste lucht ......... 10
Travaux d’asphaltage des routes : pour les conducteurs de la Aanleggen van wegenasfalt : voor de bestuurders van de afwerk-
finisseuse, les latteurs, les ratisseurs et les cylindreurs ....................... 10 machine, de aanstampers, de harkers en de walsbestuurders ........... 10
Travaux de stabilisation de sol à la chaux, y compris les chauffeurs Grondstabilisatiewerken met kalk met inbegrip van de chauffeurs
occupés en permanence sur ce genre de chantiers .............................. 25 doorlopend tewerkgesteld op een dergelijke bouwplaats .................. 25
Travail à la lance thermique : Werken met een thermische lans :
- à l’air libre ............................................................................................. 25 - buiten ...................................................................................................... 25
```

### pc124-travel-cao-2019-binding-2020-09-06 p-b2e31b08ac953248532881dc (context by lk-184a284d-0122-40b1-b4f1-5dfc6732683f)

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
Inhoudstafel van 7 oktober 2020
Numac : 2020042670
2020042670
```

### pc124-travel-cao-2019-binding-2020-09-06 p-2ea7b7bdf00ece43f5a51340 (cited by lk-184a284d-0122-40b1-b4f1-5dfc6732683f)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
6 SEPTEMBER 2020. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 30 september 2019, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de tegemoetkoming in de reiskosten (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-travel-cao-2019-binding-2020-09-06 p-a53255fc3d1bd0c39471a5c5 (cited by lk-184a284d-0122-40b1-b4f1-5dfc6732683f)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 30 september 2019, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de tegemoetkoming in de reiskosten.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-8f1e22026bff8b2811e48e85 (cited by lk-184a284d-0122-40b1-b4f1-5dfc6732683f)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 6 september 2020.
FILIP
Van Koningswege :
De Minister van Werk,
N. MUYLLE
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 30 september 2019
Tegemoetkoming in de reiskosten
(Overeenkomst geregistreerd op 16 januari 2020 onder het nummer 156421/CO/124)
```

### pc124-travel-cao-2019-binding-2020-09-06 p-e039303bf87e4359f6a75525 (context by lk-184a284d-0122-40b1-b4f1-5dfc6732683f)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren en op de arbeiders die zij tewerkstellen.
Onder "arbeiders" verstaat men : de arbeiders en arbeidsters tewerkgesteld krachtens een arbeidsovereenkomst voor werklieden, bedoeld in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
De bepalingen van deze collectieve arbeidsovereenkomst betreffende de toekenning van een mobiliteitsvergoeding zijn eveneens van toepassing op de jongeren tewerkgesteld met een overeenkomst in een stelsel van duaal leren.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-47a0d51bd5e07fe4c6e6d87e (context by lk-184a284d-0122-40b1-b4f1-5dfc6732683f)

```text
§ 4. In afwijking van § 1 heeft de bepaling van artikel 5, § 5 slechts uitwerking op het ogenblik van de inwerkingtreding van het koninklijk besluit waarbij het grensbedrag van de mobiliteitsvergoeding, bepaald in het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, minimaal wordt verhoogd tot 0,1579 EUR.
Tot het ogenblik van de inwerkingtreding van het koninklijk besluit waarbij het grensbedrag van de mobiliteitsvergoeding, bepaald in het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, minimaal wordt verhoogd tot 0,1579 EUR, blijven de volgende bepalingen van kracht :
1. De arbeider die personeel naar en van de werkplaats vervoert, buiten de werkuren met een voertuig ter beschikking gesteld door de werkgever, heeft, gelet op de afstanden die moeten worden afgelegd en de bijzondere onkosten eigen aan de werkgever, recht ten titel van forfaitaire compensatie op een gecorrigeerde mobiliteitsvergoeding. Deze is gelijk aan 0,1316 EUR per werkelijk afgelegde kilometer vanaf de eerste kilometer. Bestaande onkostenvergoedingen die minstens gelijkwaardig zijn blijven van kracht;
2. Indien de reistijd per rit de 2 uur overschrijdt, zijn er twee chauffeurs;
3. De chauffeur die in opdracht van de werkgever personeel naar de plaats van tewerkstelling vervoert en/of terug met een voertuig van de werkgever, ontvangt de mobiliteitsvergoeding "chauffeur" voor de volledige rit, dus ook voor het traject dat hij alleen rijdt.
Gezien om te worden gevoegd bij het koninklijk besluit van 6 september 2020.
De Minister van Werk,
N. MUYLLE
```

### pc124-travel-cao-2019-binding-2020-09-06 p-1e2cfa2094d9c720769c7c00 (cited by lk-184a284d-0122-40b1-b4f1-5dfc6732683f)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2020-10-07&lg_txt=n&numac_search=2020042670 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 7 oktober 2020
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

### pc124-travel-cao-2019-binding-2020-09-06 p-f225974f6fee2172acb7043b (cited by lk-184a284d-0122-40b1-b4f1-5dfc6732683f)

```text
Art. 12. § 1. Deze collectieve arbeidsovereenkomst treedt in werking op 1 december 2019 en wordt gesloten voor onbepaalde duur, met dien verstande dat deze ten allen tijde kan worden aangepast aan de bepalingen van andere collectieve arbeidsovereenkomsten gesloten in het Paritair Comité voor het bouwbedrijf.
Zij kan door één der ondertekenende partijen worden opgezegd met in achtneming van een opzeggingstermijn van zes maanden. De opzegging wordt betekend bij aangetekend schrijven, gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-f0ca026f5264d89acb617943 (cited by lk-184a284d-0122-40b1-b4f1-5dfc6732683f)

```text
§ 2. Deze collectieve arbeidsovereenkomst vervangt de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de tegemoetkoming in de reiskosten (registratienummer : 123377/CO/124).
```

### pc124-travel-cao-2019-binding-2020-09-06 p-5b840e083428d4c78d360f4c (cited by lk-184a284d-0122-40b1-b4f1-5dfc6732683f)

```text
§ 3. In afwijking van § 1 hebben de bepalingen van artikelen 1 en 10 uitwerking vanaf 1 januari 2019 en worden gesloten voor dezelfde geldigheidsduur en onder dezelfde voorwaarde als deze bepaald in § 1.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-49dfe9b21cff230147645817 (context by lk-184a284d-0122-40b1-b4f1-5dfc6732683f)

```text
Art. 11. De ondernemingen werken op bedrijfsniveau een mobiliteitsplan uit in overleg met de syndicale delegatie en de werknemers.
De werkgever zal de principes opstellen voor het vervoer van de arbeiders naar de bouwplaatsen, waarbij zal rekening gehouden worden met volgende elementen : de plaats van de bouwplaats, de woonplaats van de arbeiders en de competenties nodig op de bouwplaats.
```

### fps-employment-posting-sheet-pc124-en p-d2868f06c25eb3f900be961d (context by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d)

```text
Art. 11. The degree of professionalism of the blue collar workers who perform certain tasks or
functions specific to the work with ready-mixed concrete.
The activities and functions of the blue collar workers engaged in preparing or transporting the ready-
mixed concrete and in maintenance shall be paid at the rate that suits their qualification.
JC 124 10
Latest modification: 13/10/2026
Art.11bis. The provisions concerning the division into categories for workers engaged in the
demolition and/or removal of asbestos or materials containing asbestos also apply to workers
engaged in the processing and removal of weakly-bound asbestos waste.
2.1.3 Assessment of professional competence
```

### fps-employment-posting-sheet-pc124-en p-f713545b5b1871805a26fa26 (cited by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d)

```text
Art. 12. Only the employer shall assess the degree of professionalism of each worker he employs. The
employer shall also determine the corresponding wages on the basis of the scale of the control
wages.
2.1.4 Lower managerial staff
2.1.4.1 The foremen.
```

### fps-employment-posting-sheet-pc124-en p-f7e1aa2f4aacb1961feeb337 (context by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d)

```text
Art. 13. The blue collar worker demonstrating his competence and executing his function as a
foreman.
This competence will be assessed in the light of the qualities that may normally be expected of a
worker who has been designated as a "foreman", in particular:
• technical and practical knowledge necessary for organizing, conducting and co-ordinating the
activities of various working teams;
• taking into account the guidelines received from his superior and being capable to solve
personally the thereof resulting implementation difficulties;
• taking the responsibility for the appropriate execution of the work carried out by the personnel
under his authority.
2.1.4.2 The team-leaders
```

### pc124-cao-2014-06-12-worker-categories p-3e7cdf1ddc1ea52ae0cf3913 (context by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d)

```text
mecanicien, mecanicien elektricien, mecanicien mécanicien électricien, mécanicien diéséliste;
dieselist;
leidinggevend personeel: zie artikel 13. - personnel de maîtrise: voir article 13.
c) schippermotoristen: categorie IV (cf. aanvullende c) motoristes bateliers: catégories IV (cf. avenant
overeenkomst baggerwerken). dragage).
Hoofdstuk 3- Beoordeling van de Chapitre 3- Appréciation du degré de
beroepsbekwaamheid qualification
```

### pc124-cao-2014-06-12-worker-categories p-f7c24ccf32523a0794b6c081 (cited by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d)

```text
Artikel 12. Alleen de werkgever oordeelt de graad Article 12. Il appartient au seul employeur d'appré-
van beroepsbekwaamheid van ieder bij hem in dienst cier le degré de qualification professionnelle de cha-
zijnde arbeider. De werkgever bepaalt ook het hier- que ouvrier qu'il occupe. C'est également l'employeur
mee overeenstemmende loon op grond van de qui fixe la rémunération correspondante d'après les
schaal der regelingslonen. taux du barème conventionnel.
Hoofdstuk 4- Lager leidinggevend Chapitre 4- Personnel subalterne de
personeel maîtrise
```

### pc124-cao-2014-06-12-worker-categories p-0b3f3f55c4cf977d0fece055 (context by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d)

```text
Artikel 13. De meestergasten Article 13. Les contremaîtres
De arbeider die blijk geeft van zijn vakbekwaamheid L'ouvrier qui justifie de sa capacité professionnelle et
en de functie van meestergast uitoefent, heeft recht exerce la fonction de contremaître a droit à un salaire
op een uurloon dat ten minste 20% hoger ligt dan het horaire dépassant d'au moins 20% le salaire de l'ou-
loon van de arbeider van de categorie IV. vrier de la catégorie IV.
Deze vakbekwaamheid wordt beoordeeld in het licht Cette capacité professionnelle est appréciée par ré-
van de kwaliteiten die normaliter van een ais "mees- férence aux qualités pouvant être normalement at-
tergast" aangeduide arbeider mogen yen/vacht wor- tendues de l'ouvrier dénommé "contremaître", et no-
den, inzonderheid: tamment:
- technische en praktische kennis nodig voor het - connaissances techniques et pratiques nécessai-
organiseren, het leiden en coôrdineren van het res pour organiser, diriger et coordonner le travail
werk van verschillende arbeidersploegen; de plusieurs équipes d'ouvriers;
rekening houdend met de vanwege zijn chef ont- compte tenu des directives reçues de son supé-
vangen richtlijnen in staat zijn om persoonlijk de rieur, être en mesure de résoudre personnelle-
daaruit voortvloeiende uitvoeringsmoeilijkheden ment les difficultés d'exécution qui en résultent;
op te lossen;
de verantwoordelijkheid op zich nemen voor de assumer la responsabilité de la bonne exécution
goede uitvoering van de werken die door het on- des ouvrages réalisés par le personnel placé sous
der zijn gezag gestelde personeel worden ver- son autorité.
richt.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-b99871078c21f47b7dc24b1d (context by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d)

```text
d’obtenir l’attestation visée, passent automatiquement dans la catégo- automatisch over naar categorie IV;
rie IV;
- catégorie IV : chauffeur de bulldozer, grutier, doseur, dispatcher, - categorie IV : chauffeur bulldozer, kraanmachinist, doseerder,
laborantin qualifié avec un certificat reconnu en connaissance de base dispatcher, geschoolde laborant met een erkend certificaat in de
de la technologie du béton; basiskennis in de betontechnologie;
- personnel de maîtrise : voir l’article 13; - leidinggevend personeel: zie artikel 13;
MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD 23733
b) ouvriers occupés à l’entretien : b) arbeiders voor het onderhoud :
- catégorie III au moins (à déterminer par l’entreprise, selon les - minstens categorie III (te bepalen door de onderneming naar gelang
capacités) : mécanicien débutant, graisseur; de bekwaamheid) : beginnend mecanicien, invetter;
- catégorie IV : mécanicien, mécanicien général; - categorie IV : mecanicien, algemeen mecanicien;
- catégorie IV au moins (à déterminer par l’entreprise, selon les - minstens categorie IV (te bepalen door de onderneming naar gelang
capacités) : mécanicien bivalent, mécanicien électricien, mécanicien de bekwaamheid) : bivalent mecanicien, mecanicien elektricien, meca-
diéséliste; nicien dieselist;
- personnel de maîtrise : voir article 13; - leidinggevend personeel: zie artikel 13;
c) motoristes bateliers : catégorie IV (cf. avenant dragage). c) schippermotoristen : categorie IV (cf. aanvullende overeenkomst
baggerwerken).
CHAPITRE III. — Appréciation du degré de qualification HOOFDSTUK III. — Beoordeling van de beroepsbekwaamheid
```

### pc124-worker-categories-cao-binding-2015-04-10 p-0fc211e347dba439be36ab2a (cited by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d, lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0)

```text
Art. 12. Il appartient au seul employeur d’apprécier le degré de Art. 12. Alleen de werkgever oordeelt de graad van beroepsbekwaam-
qualification professionnelle de chaque ouvrier qu’il occupe. C’est éga- heid van ieder bij hem in dienst zijnde arbeider. De werkgever bepaalt
lement l’employeur qui fixe la rémunération correspondante d’après les ook het hier- mee overeenstemmende loon op grond van de schaal der
taux du barème conventionnel. regelingslonen.
CHAPITRE IV. — Personnel subalterne de maîtrise HOOFDSTUK IV. — Lager leidinggevend personeel
```

### pc124-worker-categories-cao-binding-2015-04-10 p-4962b864d41cbe12267d8ccc (cited by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d, lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0)

```text
Art. 13. Les contremaîtres. Art. 13. De meestergasten.
L’ouvrier qui justifie de sa capacité professionnelle et exerce la De arbeider die blijk geeft van zijn vakbekwaamheid en de functie
fonction de contremaître a droit à un salaire horaire dépassant d’au van meestergast uitoefent, heeft recht op een uurloon dat ten minste
moins 20 p.c. le salaire de l’ouvrier de la catégorie IV. 20 pct. hoger ligt dan het loon van de arbeider van de categorie IV.
Cette capacité professionnelle est appréciée par référence aux Deze vakbekwaamheid wordt beoordeeld in het licht van de
qualités pouvant être normalement attendues de l’ouvrier dénommé kwaliteiten die normaliter van een als ″meestergast″ aangeduide
″contremaître″, et notamment : arbeider mogen verwacht worden, inzonderheid :
- connaissances techniques et pratiques nécessaires pour organiser, - technische en praktische kennis nodig voor het organiseren, het
diriger et coordonner le travail de plusieurs équipes d’ouvriers; leiden en coördineren van het werk van verschillende arbeiders-
ploegen;
- compte tenu des directives reçues de son supérieur, être en mesure - rekening houdend met de vanwege zijn chef ontvangen richtlijnen
de résoudre personnellement les difficultés d’exécution qui en résultent; in staat zijn om persoonlijk de daaruit voortvloeiende uitvoeringsmoei-
lijkheden op te lossen;
- assumer la responsabilité de la bonne exécution des ouvrages - de verantwoordelijkheid op zich nemen voor de goede uitvoering
réalisés par le personnel placé sous son autorité. van de werken die door het onder zijn gezag gestelde personeel worden
verricht.
```

### fps-employment-posting-sheet-pc124-en p-0f121f79560c13055d43ef34 (cited by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d)

```text
Art. 14.. Under “team-leader” is to be understood: the blue-collar worker who is assisted by various
workers and who supervises the activities, which normally shall be pursued manually.
2.1.5 Validity
Art.15. This CLA comes into effect on 1 July 2014 and is concluded for an indefinite period.
2.2 Bonuses/Allocations
2.2.1 Fidelity stamps
CLA of 12 September 2013 (117345), (R.D.28/04/2014 - B.O.G.19/08/2014)
amended by the CLA of 14 February 2019 (151099) (R.D.23/06/2019 – B.O.G.11/07/2019)
Art.1§2 is amended by CLA 151099
```

### fps-employment-posting-sheet-pc124-en p-5de34b6f9f8ab9ab550d87ac (context by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d)

```text
art 1§3 is added by CLA 151099
2.2.1.1 Scope of application
```

### pc124-cao-2014-06-12-worker-categories p-4450e199c96195c8fbfb7918 (cited by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d, lk-33d17f42-06f7-4089-a4cc-99aaca8bf209)

```text
Artikel 14. De ploegbazen Article 14. Les chefs d'équipe
Onder ploegbaas wordt verstaan de arbeider die ge- Le chef d'équipe est celui qui est aidé de plusieurs
holpen wordt door verschillende arbeiders en die toe- ouvriers et qui surveille un travail requérant sa parti-
zicht houdt op de uit te voeren werken waarbij hij cipation manuelle.
handenarbeid pleegt te verrichten.
De ploegbaas heeft recht op een uurloon dat ten Le chef d'équipe a droit à un salaire horaire dépas-
minste 10% hoger Iigt dan datgene wat overeenkomt sant d'au moins 10% celui correspondant à sa propre
met zijn eigen beroepsbekwaamheid. qualification professionnelle.
Wanneer het een ploegbaas betreft die aan het hoofd Dans le cas du chef d'une équipe composée d'ou-
staat van een ploeg bestaande uit arbeiders met ver- vriers de qualifications professionnelles différentes, le
schillende beroepsbekwaamheden dan mag het aan salaire dû à ce chef d'équipe ne peut être inférieur au
deze ploegbaas verschuldigde bon niet lager liggen salaire conventionnel de l'ouvrier de la qualification
dan het regelingsloon van de arbeider met de hoog- professionnelle la plus élevée, majoré de 10%.
ste beroepsbekwaamheid, verhoogd met 10%.
Hoofdstuk 5 - Geldigheidsduur Chapitre 5 — Durée de validité
```

### pc124-cao-2014-06-12-worker-categories p-217e707b42c30b48cca0c5cc (cited by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d, lk-33d17f42-06f7-4089-a4cc-99aaca8bf209)

```text
Artikel 15. Deze CAO treedt in werking op 1 juli 2014 Article 15 La présente CCT entre en vigueur le
.
en vervangt de hoofdstukken 3, 4 en 9 van de CAO l er juillet 2014 et remplace les chapitres 3, 4 et 9 de
van 13 oktober 2011 betreffende de la CCT du 13 octobre 2011 relative aux conditions de
arbeidsvoorwaarden (registratienummer: 106851/C0/ travail (numéro d'enregistrement :
1240000). 106851/C0/1240000).
Zij wordt gesloten voor een onbepaalde tijd met dien Elle est conclue pour une durée indéterminée, étant
verstande dat ze te allen tijde kan worden aangepast entendu qu'elle peut, en tout temps, être mise en
aan bepalingen van andere in het Paritair Comité concordance avec les dispositions d'autres CCT
voor het Bouwbedrijf gesloten CAO's. conclues au sein de la Commission Paritaire de la
Construction.
Zij kan door één der partijen worden opgezegd met in Elle peut être dénoncée par une des parties, moyen-
achtneming van een opzeggingstermijn van zes nant un préavis de six mois. La dénonciation est si-
maanden. De opzegging wordt betekend bij gnifiée par lettre recommandée, adressée au Prési-
aarigetekend schrijven, gericht aan de Voorzitter van dent de la Commission Paritaire de la Construction.
het Pàritair Comité voor het Bouwbedrijf.
Arbeiderscategorien - CAO - 12/06/2014 - CCT - Catégories d'ouvriers -10
```

### pc124-worker-categories-cao-binding-2015-04-10 p-56365ba80b77603adfd856eb (context by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d, lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0, lk-33d17f42-06f7-4089-a4cc-99aaca8bf209)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-643781e84eff6d4a22698310 (cited by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d, lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0, lk-33d17f42-06f7-4089-a4cc-99aaca8bf209)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-11b8609f9cb61900f1cfb7d0 (context by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d, lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0, lk-33d17f42-06f7-4089-a4cc-99aaca8bf209)

```text
artikel 28;
Vu la demande de la Commission paritaire de la construction; Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Sur la proposition du Ministre de l’Emploi, Op de voordracht van de Minister van Werk,
Nous avons arrêté et arrêtons : Hebben Wij besloten en besluiten Wij :
```

### pc124-worker-categories-cao-binding-2015-04-10 p-f027bc07e4321f64ce4aee15 (cited by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d, lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0, lk-33d17f42-06f7-4089-a4cc-99aaca8bf209)

```text
23728 MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD
```

### pc124-worker-categories-cao-binding-2015-04-10 p-d2909e4e07183525c5114f89 (context by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d, lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0, lk-33d17f42-06f7-4089-a4cc-99aaca8bf209)

```text
Art. 7. L’employeur prend à sa charge les frais liés à la carte Art. 7. De werkgever neemt de kosten op zich die verbonden zijn
personnelle pour l’utilisation du tachygraphe. Si l’ouvrier concerné aan de persoonlijke kaart voor het gebruik van de tachograaf. Indien de
quitte volontairement l’entreprise ou est licencié pour motif grave dans betrokken arbeider binnen de 5 jaar de onderneming verlaat of
les 5 ans, il doit alors rembourser une partie de ces frais à l’employeur ontslagen wordt om dringende redenen, dan dient hij een deel van deze
(proportionnellement au temps écoulé). kost (pro rata temporis) terug te betalen.
CHAPITRE VI. — Durée de validité HOOFDSTUK VI. — Geldigheidsduur
```

### pc124-worker-categories-cao-binding-2015-04-10 p-efaeb3e59ae2406a53feeb19 (context by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d, lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0, lk-33d17f42-06f7-4089-a4cc-99aaca8bf209)

```text
Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage
du 12 juin 2014, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 12 juni 2014, geslo-
paritaire de la construction, relative aux catégories d’ouvriers. ten in het Paritair Comité voor het bouwbedrijf, betreffende de
arbeiderscategorieën.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-e0e0d220b057ce1e1d426af6 (cited by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d, lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0, lk-33d17f42-06f7-4089-a4cc-99aaca8bf209)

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
MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD 23729
Annexe Bijlage
Commission paritaire de la construction Paritair Comité voor het bouwbedrijf
Convention collective de travail du 12 juin 2014 Collectieve arbeidsovereenkomst van 12 juni 2014
Catégories d’ouvriers Arbeiderscategorieën
(Convention enregistrée le 25 septembre 2014 (Overeenkomst geregistreerd op 25 september 2014
sous le numéro 123570/CO/124) onder het nummer 123570/CO/124)
CHAPITRE Ier. — Champ d’application HOOFDSTUK I. — Toepassingsgebied
```

### pc124-worker-categories-cao-binding-2015-04-10 p-d5a322884fb004722f7e3360 (context by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d, lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0, lk-33d17f42-06f7-4089-a4cc-99aaca8bf209)

```text
Article 1er. La présente convention collective de travail s’applique Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing
aux employeurs des entreprises ressortissant à la Commission paritaire op de werkgevers van de ondernemingen die ressorteren onder het
de la construction et aux ouvriers qu’ils occupent. Paritair Comité voor het bouwbedrijf en op de arbeiders die zij
tewerkstellen.
On entend par ″ouvriers″ : les ouvriers et les ouvrières occupés en Onder ″arbeiders″ verstaat men : de arbeiders en arbeidsters tewerk-
vertu d’un contrat de travail d’ouvrier, visé à l’article 2 de la loi du gesteld krachtens een arbeidsovereenkomst voor werklieden, bedoeld
3 juillet 1978 relative aux contrats de travail. in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereen-
komsten.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-84506925f001df52996d2eb0 (context by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d, lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0, lk-33d17f42-06f7-4089-a4cc-99aaca8bf209)

```text
Art. 14. Les chefs d’équipe. Art. 14. De ploegbazen.
Le chef d’équipe est celui qui est aidé de plusieurs ouvriers et qui Onder ″ploegbaas″ wordt verstaan : de arbeider die geholpen wordt
surveille un travail requérant sa participation manuelle. door verschillende arbeiders en die toezicht houdt op de uit te voeren
werken waarbij hij handenarbeid pleegt te verrichten.
Le chef d’équipe a droit à un salaire horaire dépassant d’au moins De ploegbaas heeft recht op een uurloon dat ten minste 10 pct. hoger
10 p.c. celui correspondant à sa propre qualification professionnelle. ligt dan datgene wat overeenkomt met zijn eigen beroepsbekwaam-
heid.
Dans le cas du chef d’une équipe composée d’ouvriers de qualifica- Wanneer het een ploegbaas betreft die aan het hoofd staat van een
tions professionnelles différentes, le salaire dû à ce chef d’équipe ne ploeg bestaande uit arbeiders met verschillende beroepsbekwaamhe-
peut être inférieur au salaire conventionnel de l’ouvrier de la qualifi- den dan mag het aan deze ploegbaas verschuldigde loon niet lager
cation professionnelle la plus élevée, majoré de 10 p.c. liggen dan het regelingsloon van de arbeider met de hoogste beroeps-
bekwaamheid, verhoogd met 10 pct.
CHAPITRE V. — Durée de validité HOOFDSTUK V. — Geldigheidsduur
```

### pc124-worker-categories-cao-binding-2015-04-10 p-24e406a644ff851ff24c1896 (cited by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d, lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0, lk-33d17f42-06f7-4089-a4cc-99aaca8bf209)

```text
Art. 15. La présente convention collective de travail entre en vigueur Art. 15. Deze collectieve arbeidsovereenkomst treedt in werking op
le 1er juillet 2014 et remplace les chapitres III, IV et IX de la convention 1 juli 2014 en vervangt de hoofdstukken III, IV en IX van de collectieve
collective de travail du 13 octobre 2011 relative aux conditions de travail arbeidsovereenkomst van 13 oktober 2011 betreffende de arbeidsvoor-
(numéro d’enregistrement : 106851/CO/124). waarden (registratienummer : 106851/CO/124).
Elle est conclue pour une durée indéterminée, étant entendu qu’elle Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat
peut, en tout temps, être mise en concordance avec les dispositions ze te allen tijde kan worden aangepast aan bepalingen van andere in het
d’autres conventions collectives de travail conclues au sein de la Paritair Comité voor het bouwbedrijf gesloten collectieve arbeidsover-
Commission paritaire de la construction. eenkomsten.
Elle peut être dénoncée par une des parties, moyennant un préavis de Zij kan door één der partijen worden opgezegd met in achtneming
six mois. La dénonciation est signifiée par lettre recommandée, adressée van een opzeggingstermijn van zes maanden. De opzegging wordt
au président de la Commission paritaire de la construction. betekend bij aangetekend schrijven, gericht aan de voorzitter van het
van het Paritair Comité voor het bouwbedrijf.
Vu pour être annexé à l’arrêté royal du 10 avril 2015. Gezien om te worden gevoegd bij het koninklijk besluit van
10 april 2015.
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
```

### fps-employment-posting-sheet-pc124-en p-b5ba5eeb681e0dfd6db0b8ed (context by lk-222cc63e-b5b1-454f-8633-1bb0fa5854ce)

```text
Art. 26.This CLA comes into effect on 1 September 2013 and is concluded for an indefinite period.
2.2.2 Seniority bonus
CLA of 14 May 2009 (93291) (R.D.28/04/2010 – B.O.G.16/06/2010)
2.2.2.1 Granting of a seniority bonus
```

### fps-employment-posting-sheet-pc124-en p-17a0e00e2a07c11c2ffd4aa1 (cited by lk-222cc63e-b5b1-454f-8633-1bb0fa5854ce)

```text
Art. 2. The blue-collar worker who, as of 1st July 2009, has achieved an uninterrupted period of 25
years of seniority in the same company shall be entitled to a gross single premium of EUR 500.
For this purpose, the blue-collar worker must have worked at least one day during the period of one
year preceding the day on which he reaches that seniority.
The employer is required to pay the bonus on the day on which the worker acquires his seniority or, at
the latest, on the next pay day.
```

### fps-employment-posting-sheet-pc124-en p-fe51fc7a0168ae2eeca6b039 (cited by lk-222cc63e-b5b1-454f-8633-1bb0fa5854ce)

```text
Art. 3. Without prejudice to Article 2, the blue-collar worker achieving, from 1st July 2009 on, an
uninterrupted period of 35 years in the same company, is entitled to a gross single premium of EUR
700.
For this purpose, the blue-collar worker must have worked at least one day during the period of one
year preceding the day on which he reaches that seniority.
The employer is required to pay the bonus on the day on which the worker acquires his seniority or, at
the latest, on the next pay day.
2.2.2.2 Suppletive regime
```

### fps-employment-posting-sheet-pc124-en p-be2ae0162b9b289cfe4a7154 (cited by lk-222cc63e-b5b1-454f-8633-1bb0fa5854ce)

```text
Art. 4. The present collective labour agreement is of a suppletive nature.
JC 124 14
Latest modification: 13/10/2026
2.2.2.3 Validity
```

### fps-employment-posting-sheet-pc124-fr p-bd602421f64c118b4668de02 (context by lk-222cc63e-b5b1-454f-8633-1bb0fa5854ce)

```text
Art. 26. La présente convention collective de travail entre en vigueur le 1 er septembre 2013. Elle est
conclue pour une durée indéterminée.
2.2.2 Prime d'ancienneté
CCT du 19 mai 2009 (93291) (A.R. 28/04/2010 - M.B. 16/06/2010)
2.2.2.1 Octroi d'une prime d'ancienneté
```

### fps-employment-posting-sheet-pc124-fr p-dbf3cc9ba37838441066c7d4 (cited by lk-222cc63e-b5b1-454f-8633-1bb0fa5854ce)

```text
Art. 2. L'ouvrier qui atteint, à partir du 1er juillet 2009, une ancienneté ininterrompue de 25 ans dans la
même entreprise, a droit à une prime unique brute de 500 EUR.
L'ouvrier doit à cet effet avoir travaillé au moins un jour dans la période d'un an qui précède le jour où il
atteint cette ancienneté.
L'employeur est tenu de payer la prime visée le jour où le travailleur acquiert son ancienneté, ou au
plus tard, lors du prochain jour de paie.
```

### fps-employment-posting-sheet-pc124-fr p-c8f623f83f1d5245a06805c7 (cited by lk-222cc63e-b5b1-454f-8633-1bb0fa5854ce)

```text
Art. 3. Sans préjudice de l'article 2, l'ouvrier qui atteint, à partir du 1er juillet 2009, une ancienneté
ininterrompue de 35 ans dans la même entreprise, a droit à une prime unique brute de 700 EUR.
L'ouvrier doit à cet effet avoir travaillé au moins un jour dans la période d'un an qui précède le jour où il
atteint cette ancienneté.
L'employeur est tenu de payer la prime visée le jour où le travailleur acquiert son ancienneté, ou au
plus tard, lors du prochain jour de paie.
2.2.2.2 Régime supplétif
```

### fps-employment-posting-sheet-pc124-fr p-0cd4f8345d5219d98c80b822 (context by lk-222cc63e-b5b1-454f-8633-1bb0fa5854ce)

```text
Art. 4. La présente convention collective de travail a un caractère supplétif.
2.2.2.3 Durée de validité
```

### fps-employment-posting-sheet-pc124-en p-8652a895785e61eacc4b944c (context by lk-222cc63e-b5b1-454f-8633-1bb0fa5854ce)

```text
Art. 7. This CLA comes into effect on 1 July 2009 and is concluded for an indefinite period
2.2.3 Work in successive shifts
CLA of 12 June 2014 (123049) (R.D.10/04/2015 – B.O.G.06/05/2015)
2.2.3.1 Work in successive shifts
```

### pc124-cao-2009-05-14-seniority-bonus p-65492bb022086b11994603a1 (cited by lk-222cc63e-b5b1-454f-8633-1bb0fa5854ce)

```text
Neerlegging-Dépôt: 25/05/2009
Regist.-Enregistr.: 03/08/2009
N°: 93291/CO/124
PARITAIR COMITÉ VOOR HET COMMISSION PARITAIRE DE LA
BOUWBEDRIJF CONSTRUCTION
CAO van 14mei 2009 CCTdu14mei2009
Anciënniteitspremie Prime d'ancienneté
Hoofdstuk 1 - Toepassingsgebied Chapitre 1 e r - Champ d'application
```

### pc124-cao-2009-05-14-seniority-bonus p-5fe4f31df8c59cdd3d586dea (context by lk-222cc63e-b5b1-454f-8633-1bb0fa5854ce)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is Article 1 e r . La présente convention collective de
van toepassing op de werkgevers en de arbeiders travail s'applique aux employeurs et aux ouvriers
van de ondernemingen die onder de bevoegdheid des entreprises ressortissant à la Commission
van het Paritair Comité voor het Bouwbedrijf ressor- Paritaire de la Construction.
teren.
Onder "arbeiders" wordt verstaan, de arbeiders en L'on entend par "ouvriers", les ouvriers et les
de arbeidsters. ouvrières.
Hoofdstuk 2 - Toekenning van een Chapitre 2 - Octroi d'une prime
anciënniteitspremie d'ancienneté
```

### pc124-cao-2009-05-14-seniority-bonus p-23f290a7dfdcd896193d8dae (cited by lk-222cc63e-b5b1-454f-8633-1bb0fa5854ce)

```text
Artikel 2. Een arbeider, die vanaf 1 juli 2009 een Article 2. L'ouvrier qui atteint, à partir du 1erjuillet
ononderbroken anciënniteit van 25 jaar binnen de- 2009, une ancienneté ininterrompue de 25 ans
zelfde onderneming bereikt, heeft recht op een één- dans la même entreprise, a droit à une prime
malige brutopremie van 500 €. unique brute de 500 €.
Hiertoe is vereist dat de arbeider minstens één dag L'ouvrier doit à cet effet avoir travaillé au moins un
gewerkt heeft in een période van één jaar die voor- jour dans la période d'un an qui précède le jour où il
afgaat aan de dag waarop hij betreffende anciënni- atteint cette ancienneté.
teit bereikt.
De werkgever is gehouden de bedoelde premie te L'employeur est tenu de payer la prime visée le jour
betalen op de dag dat de werknemer zijn anciën- où le travailleur acquiert son ancienneté, ou au plus
niteit verwerft, of ten laatste, op de eerstvolgende tard, lors du prochain jour de paie.
betaaldag.
```

### pc124-cao-2009-05-14-seniority-bonus p-8cf5419b2a4a576b619f69dc (cited by lk-222cc63e-b5b1-454f-8633-1bb0fa5854ce)

```text
Artikel 3. Onverminderd artikel 2, heeft een arbei- Article 3. Sans préjudice de l'article 2, l'ouvrier qui
der die vanaf 1 juli 2009 een ononderbroken atteint, à partir du 1 e r juillet 2009, une ancienneté
anciënniteit van 35 jaar binnen dezelfde ininterrompue de 35 ans dans la même entreprise,
onderneming bereikt, recht op een éénmalige a droit à une prime unique brute de 700 €.
brutopremie van 700 €.
Hiertoe is vereist dat de arbeider minstens één dag L'ouvrier doit à cet effet avoir travaillé au moins un
gewerkt heeft in een période van één jaar die jour dans la période d'un an qui précède le jour où il
voorafgaat aan de dag waarop hij betreffende atteint cette ancienneté.
anciënniteit bereikt.
De werkgever is gehouden de bedoelde premie te L'employeur est tenu de payer la prime visée le jour
betalen op de dag dat de werknemer zijn où le travailleur acquiert son ancienneté, ou au plus
anciënniteit verwerft, of ten laatste, op de tard, lors du prochain jour de paie.
eerstvolgende betaaldag.
Anciënniteitspremie - CAO - 14/05/2009 - CCT - Prime d'ancienneté - 1
Hoofdstuk 3 - Suppletieve regeling Chapitre 3 - Régime supplétif
```

### pc124-cao-2009-05-14-seniority-bonus p-e66941a02872e23117b53828 (cited by lk-222cc63e-b5b1-454f-8633-1bb0fa5854ce)

```text
Artikel 4. Deze collectieve arbeidsovereenkomst is Article 4. La présente convention collective de tra-
suppletief. vail a un caractère supplétif.
Hoofdstuk 4 - Overgangsbepalingen Chapitre 4 - Dispositions transitoires
```

### pc124-cao-2009-05-14-seniority-bonus p-30d88404ec1b8f2d002a1faa (cited by lk-222cc63e-b5b1-454f-8633-1bb0fa5854ce)

```text
Artikel 5. De arbeiders die de anciënniteitspremie Article 5. Les ouvriers qui ont bénéficié de la prime
genoten hebben voor 25 jaar anciënniteit binnen d'ancienneté pour une ancienneté ininterrompue de
dezelfde onderneming, bepaald in de CAO's van 2 25 dans la même entreprise, fixée dans les CCT
juni 2005 en 21 juni 2007 betreffende de des 2 juin 2005 et 21 juin 2007 concernant la prime
anciënniteitspremie, of elk ander équivalent d'ancienneté, ou de tout autre avantage équivalent,
voordeel, hebben geen recht op het verschil tussen ne peuvent pas prétendre à la différence entre le
het bedrag bepaald in de voormelde CAO's en het montant tel que défini par les CCT précitées et le
bedrag bepaald in artikel 2 van deze overeenkomst. montant déterminé par l'article 2 de la présente
convention.
```

### pc124-cao-2009-05-14-seniority-bonus p-8e86ee5cb1c629bb58a47c23 (cited by lk-222cc63e-b5b1-454f-8633-1bb0fa5854ce)

```text
Artikel 6. De arbeiders die de anciënniteitspremie Article 6. Les ouvriers qui ont bénéficié de la prime
genoten hebben voor 35 jaar anciënniteit binnen d'ancienneté pour une ancienneté ininterrompue de
dezelfde onderneming, bepaald in de CAO van 21 35 dans la même entreprise, fixée dans la CCT du
juni betreffende de anciënniteitspremie, of elk ander 21 juin 2007 concernant la prime d'ancienneté, ou
équivalent voordeel, hebben geen recht op het de tout autre avantage équivalent, ne peuvent pas
verschil tussen het bedrag bepaald in de voormelde prétendre à la différence entre le montant tel que
CAO en het bedrag bepaald in artikel 3 van deze défini par la CCT précitée et le montant déterminé
overeenkomst. par l'article 3 de la présente convention.
Hoofdstuk 5 - Geldigheidsduur Chapitre 5 - Durée de validité
```

### pc124-cao-2009-05-14-seniority-bonus p-d7ca0d1a511dd2581bb6583d (cited by lk-222cc63e-b5b1-454f-8633-1bb0fa5854ce)

```text
Artikel 7. Deze collectieve arbeidsovereenkomst Article 7. La présente convention collective de
treedt in werking op 1 juli 2009 en vervangt de CAO travail entre en vigueur le 1 e r juillet 2009 et
van 21 juni 2007 betreffende de remplace la CCT du 21 juin 2007 concernant la
anciënniteitspremie. prime d'ancienneté .
Zij wordt gesloten voor een onbepaalde tijd met Elle est conclue pour une durée indéterminée, étant
dien verstande dat ze te allen tijde kan worden aan- entendu qu'elle peut, en tout temps, être mise en
gepast aan bepalingen van andere in het Paritair concordance avec les dispositions d'autres conven-
Comité voor het Bouwbedrijf gesloten collectieve tions collectives de travail conclues au sein de la
arbeidsovereenkomsten. Commission Paritaire de la Construction.
Zij kan door één der partijen worden opgezegd met Elle peut être dénoncée par l'une des parties,
in achtneming van een opzeggingstermijn van zes moyennant un préavis de six mois, signifié par let-
maanden. De opzegging wordt betekend bij aange- tre recommandée au Président de la Commission
tekend schrijven, gericht aan de Voorzitter van het Paritaire de la construction.
Paritair Comité voor het Bouwbedrijf.
Anciënniteitspremie - CAO - 14/05/2009 - CCT - Prime d'ancienneté - 2
```

### pc124-seniority-bonus-cao-binding-2010-04-28 p-4e4723f304745cdb63c1b5b6 (cited by lk-222cc63e-b5b1-454f-8633-1bb0fa5854ce)

```text
37534 BELGISCH STAATSBLAD — 16.06.2010 — MONITEUR BELGE
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
N. 2010 — 1932 [2010/202190] F. 2010 — 1932 [2010/202190]
28 APRIL 2010. — Koninklijk besluit waarbij algemeen verbindend 28 AVRIL 2010. — Arrêté royal rendant obligatoire la convention
wordt verklaard de collectieve arbeidsovereenkomst van 14 mei 2009, collective de travail du 14 mai 2009, conclue au sein de la
gesloten in het Paritair Comité voor het bouwbedrijf, betreffende Commission paritaire de la construction, relative à la prime
de anciënniteitspremie (1) d’ancienneté (1)
ALBERT II, Koning der Belgen, ALBERT II, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
Gelet op de wet van 5 december 1968 betreffende de collectieve Vu la loi du 5 décembre 1968 sur les conventions collectives de travail
arbeidsovereenkomsten en de paritaire comités, inzonderheid op et les commissions paritaires, notamment l’article 28;
```

### pc124-seniority-bonus-cao-binding-2010-04-28 p-8c0080f7e38e2009273a5b8e (context by lk-222cc63e-b5b1-454f-8633-1bb0fa5854ce)

```text
artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf; Vu la demande de la Commission paritaire de la construction;
Op de voordracht van de Minister van Werk, Sur la proposition de la Ministre de l’Emploi,
Hebben Wij besloten en besluiten Wij : Nous avons arrêté et arrêtons :
```

### pc124-seniority-bonus-cao-binding-2010-04-28 p-d6b4668561f7394a4a660ae8 (context by lk-222cc63e-b5b1-454f-8633-1bb0fa5854ce)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 14 mei 2009, geslo- du 14 mai 2009, reprise en annexe, conclue au sein de la Commission
ten in het Paritair Comité voor het bouwbedrijf, betreffende de paritaire de la construction, relative à la prime d’ancienneté.
anciënniteitspremie.
```

### pc124-seniority-bonus-cao-binding-2010-04-28 p-cf710d441e444ff40c8f27d2 (cited by lk-222cc63e-b5b1-454f-8633-1bb0fa5854ce)

```text
Art. 2. De Minister bevoegd voor Werk is belast met de uitvoering Art. 2. La Ministre qui a l’Emploi dans ses attributions est chargée
van dit besluit. de l’exécution du présent arrêté.
Gegeven te Brussel, 28 april 2010. Donné à Bruxelles, le 28 avril 2010.
ALBERT ALBERT
Van Koningswege : Par le Roi :
De Vice-Eerste Minister La Vice-Première Ministre
en Minister van Werk en Gelijke Kansen, et Ministre de l’Emploi et de l’Egalité des chances,
belast met het Migratie- en asielbeleid, chargée de la Politique de migration et d’asile,
Mevr. J. MILQUET Mme J. MILQUET
Nota Note
(1) Verwijzing naar het Belgisch Staatsblad : (1) Référence au Moniteur belge :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969. Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
Bijlage Annexe
Paritair Comité voor het bouwbedrijf Commission paritaire de la construction
Collectieve arbeidsovereenkomst van 14 mei 2009 Convention collective de travail du 14 mai 2009
Anciënniteitspremie Prime d’ancienneté
(Overeenkomst geregistreerd op 3 augustus 2009 onder het nummer (Convention enregistrée le 3 août 2009
93291/CO/124) sous le numéro 93291/CO/124)
HOOFDSTUK I. — Toepassingsgebied CHAPITRE Ier. — Champ d’application
```

### pc124-seniority-bonus-cao-binding-2010-04-28 p-df33359e71a8302b3ffa7051 (context by lk-222cc63e-b5b1-454f-8633-1bb0fa5854ce)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing Article 1er. La présente convention collective de travail s’applique
op de werkgevers en de arbeiders van de ondernemingen die onder de aux employeurs et aux ouvriers des entreprises ressortissant à la
bevoegdheid van het Paritair Comité voor het bouwbedrijf ressorteren. compétence de la Commission paritaire de la construction.
Onder ″arbeiders″ wordt verstaan : de arbeiders en de arbeidsters. L’on entend par ″ouvriers″ : les ouvriers et les ouvrières.
HOOFDSTUK II. - Toekenning van een anciënniteitspremie CHAPITRE II. — Octroi d’une prime d’ancienneté
```

### pc124-seniority-bonus-cao-binding-2010-04-28 p-0ede01a00cdd76b42b4dc58f (context by lk-222cc63e-b5b1-454f-8633-1bb0fa5854ce)

```text
Art. 6. De arbeiders die de anciënniteitspremie genoten hebben voor Art. 6. Les ouvriers qui ont bénéficié de la prime d’ancienneté pour
35 jaar anciënniteit binnen dezelfde onderneming, bepaald in de une ancienneté ininterrompue de 35 ans dans la même entreprise, fixée
collectieve arbeidsovereenkomst van 21 juni 2007 betreffende de dans la convention collective de travail du 21 juin 2007 concernant la
anciënniteitspremie, of elk ander equivalent voordeel, hebben geen prime d’ancienneté, ou de tout autre avantage équivalent, ne peuvent
recht op het verschil tussen het bedrag bepaalde in de voormelde pas prétendre à la différence entre le montant tel que défini par la
collectieve arbeidsovereenkomst en het bedrag in artikel 3 van deze convention collective de travail précitée et le montant déterminé par
overeenkomst. l’article 3 de la présente convention.
HOOFDSTUK V. — Geldigheidsduur CHAPITRE V. — Durée de validité
```

### pc124-seniority-bonus-cao-binding-2010-04-28 p-b52d1f29ace498d874086b87 (cited by lk-222cc63e-b5b1-454f-8633-1bb0fa5854ce)

```text
Art. 7. Deze collectieve arbeidsovereenkomst treedt in werking op Art. 7. La présente convention collective de travail entre en vigueur
1 juli 2009 en vervangt de collectieve arbeidsovereenkomst van le 1er juillet 2009 et remplace la convention collective de travail du
21 juni 2007 betreffende de anciënniteitspremie. 21 juin 2007 concernant la prime d’ancienneté.
Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat Elle est conclue pour une durée indéterminée, étant entendu qu’elle
ze ten allen tijde kan worden aangepast aan bepalingen van andere in peut, en tout temps, être mise en concordance avec les dispositions
het Paritair Comité voor het bouwbedrijf gesloten collectieve arbeids- d’autres conventions collectives de travail conclues au sein de la
overeenkomsten. Commission paritaire de la construction.
Zij kan door één van de partijen worden opgezegd met in achtne- Elle peut être dénoncée par l’une des parties, moyennant un préavis
ming van een opzeggingstermijn van zes maanden. De opzegging de six mois, signifié par lettre recommandée adressée au président de la
wordt betekend bij aangetekend schrijven, gericht aan de voorzitter van Commission paritaire de la construction.
het Paritair Comité voor het bouwbedrijf.
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 28 avril 2010.
28 april 2010.
De Vice-Eerste Minister La Vice-Première Ministre
en Minister van Werk en Gelijke Kansen, et Ministre de l’Emploi et de l’Egalité des chances,
belast met het Migratie- en asielbeleid, chargée de la Politique de migration et d’asile,
Mevr. J. MILQUET Mme J. MILQUET
*
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
```

### pc124-seniority-bonus-cao-binding-2010-04-28 p-8fb2f6bc016743cc5ebdebc9 (context by lk-222cc63e-b5b1-454f-8633-1bb0fa5854ce)

```text
N. 2010 — 1933 [C − 2010/12112] F. 2010 — 1933 [C − 2010/12112]
28 APRIL 2010. — Koninklijk besluit waarbij algemeen verbindend 28 AVRIL 2010. — Arrêté royal rendant obligatoire la convention
wordt verklaard de collectieve arbeidsovereenkomst van 16 decem- collective de travail du 16 décembre 2008, conclue au sein de la
ber 2008, gesloten in het Paritair Comité voor de bewakings- en/of Commission paritaire pour les services de gardiennage et/ou de
toezichtsdiensten, betreffende de barema’s van toepassing in de surveillance, relative aux barèmes en vigueur dans le secteur (1)
sector (1)
ALBERT II, Koning der Belgen, ALBERT II, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
Gelet op de wet van 5 december 1968 betreffende de collectieve Vu la loi du 5 décembre 1968 sur les conventions collectives de travail
arbeidsovereenkomsten en de paritaire comités, inzonderheid op et les commissions paritaires, notamment l’article 28;
```

### pc124-seniority-bonus-cao-binding-2010-04-28 p-7668d6bb12729e12bd0883ad (cited by lk-222cc63e-b5b1-454f-8633-1bb0fa5854ce)

```text
Art. 2. Een arbeider, die vanaf 1 juli 2009 een ononderbroken Art. 2. L’ouvrier qui atteint, à partir du 1er juillet 2009, une
anciënniteit van 25 jaar binnen dezelfde onderneming bereikt, heeft ancienneté ininterrompue de 25 ans dans la même entreprise, a droit à
recht op een éénmalige brutopremie van 500 EUR. une prime unique brute de 500 EUR.
Hiertoe is vereist dat de arbeider minstens één dag gewerkt heeft in L’ouvrier doit à cet effet avoir travaillé au moins un jour dans la
een periode van één jaar die voorafgaat aan de dag waarop hij période d’un an qui précède le jour où il atteint cette ancienneté.
betreffende anciënniteit bereikt.
De werkgever is gehouden de bedoelde premie te betalen op de dag L’employeur est tenu de payer la prime visée le jour où le travailleur
dat de werknemer zijn anciënniteit verwerft, of ten laatste, op de acquiert son ancienneté, ou au plus tard, lors du prochain jour de paie.
eerstvolgende betaaldag.
```

### pc124-seniority-bonus-cao-binding-2010-04-28 p-0b59ab5e154cf147d108ec0d (cited by lk-222cc63e-b5b1-454f-8633-1bb0fa5854ce)

```text
Art. 3. Onverminderd artikel 2, heeft een arbeider die vanaf 1 juli 2009 Art. 3. Sans préjudice de l’article 2, l’ouvrier qui atteint, à partir du
een ononderbroken anciënniteit van 35 jaar binnen dezelfde onderne- 1er juillet 2009, une ancienneté ininterrompue de 35 ans dans la même
ming bereikt, recht op een éénmalige brutopremie van 700 EUR; entreprise, a droit à une prime unique brute de 700 EUR.
BELGISCH STAATSBLAD — 16.06.2010 — MONITEUR BELGE 37535
Hiertoe is vereist dat de arbeider minstens één dag gewerkt heeft in L’ouvrier doit à cet effet avoir travaillé au moins un jour dans la
een periode van één jaar die voorafgaat aan de dag waarop hij période d’un an qui précède le jour où il atteint cette ancienneté.
betreffende anciënniteit bereikt.
De werkgever is gehouden de bedoelde premie te betalen op de dag L’employeur est tenu de payer la prime visée le jour où le travailleur
dat de werknemer zijn anciënniteit verwerft, of ten laatste, op de acquiert son ancienneté, ou au plus tard, lors du prochain jour de paie.
eerstvolgende betaaldag.
HOOFDSTUK III. — Suppletieve regeling CHAPITRE III. — Régime supplétif
```

### pc124-seniority-bonus-cao-binding-2010-04-28 p-d513229099e749bcbff60d59 (context by lk-222cc63e-b5b1-454f-8633-1bb0fa5854ce)

```text
Art. 4. Deze collectieve arbeidsovereenkomst is suppletief. Art. 4. La présente convention collective de travail a un caractère
supplétif.
HOOFDSTUK IV. — Overgangsbepalingen CHAPITRE IV. — Dispositions transitoires
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-afe74e8e30f4004fb79b57a3 (cited by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-38f2bf6f-693c-4449-8968-15c819e9a432)

```text
Art. 29. A. Vergoeding voor slijtage aan gereedschap
1° Een vergoeding voor slijtage aan gereedschap ten belope van 0,04 EUR per uur werkelijke arbeid, dient uitgekeerd te worden aan de marnnerbewerkers en steenhouwers, die in het bezit zijn van het gereedschap, vermeld in de lijsten die op hen betrekking hebben.
2° Een vergoeding voor slijtage aan gereedschap ten belope van 0,04 EUR per uur werkelijke arbeid dient uitgekeerd te worden aan de schrijnwerkers, timmerlieden en trapmakers, werkzaam in een schrijnwerkerij, en in het bezit van het gereedschap, vermeld in de lijsten die op hen betrekking hebben.
3° Een vergoeding wegens slijtage aan gereedschap ten belope van 0,04 EUR per uur werkelijke arbeid dient uitgekeerd te worden aan de loodgieters-zinkbewerkers die in het bezit zijn van het in goede staat verkerende gereedschap, vermeld in de lijst die op hen betrekking heeft.
4° Een vergoeding wegens slijtage aan gereedschap ten belope van 0,035 EUR per uur werkelijke arbeid dient uitgekeerd te worden aan de stukadoors die in het bezit zijn van het gereedschap vermeld in de lijst die op hen betrekking heeft.
5° Een vergoeding wegens slijtage aan gereedschap ten belope van 0,04 EUR per uur werkelijke arbeid dient uitgekeerd te worden aan de timmerlieden en timmerlieden-bekisters van ruwbouwondernemingen, die op de bouwplaats in het bezit zijn van het gereedschap vermeld in de lijst die op hen betrekking heeft.
6° Een vergoeding wegens slijtage aan gereedschap ten belope van 0,035 EUR per uur werkelijke arbeid dient uitgekeerd te worden aan de metselaars die op de bouwplaats in het bezit zijn van het gereedschap vermeld in de lijst die op hen betrekking heeft.
7° Een vergoeding wegens slijtage aan gereedschap ten belope van 0,04 EUR per uur werkelijke arbeid dient uitgekeerd te worden aan de witsteenzagers en -houwers, beeldhouwers en beeldhouwers ornamentwerkers, die met eigen gereedschap werken.
8° Een vergoeding wegens slijtage aan gereedschap ten belope van 0,035 EUR per uur werkelijke arbeid dient uitgekeerd te worden aan de bevloerders die in het bezit zijn van het gereedschap vermeld in de lijst die op hen betrekking heett.
De gereedschapslijsten waarvan hierboven sprake zijn die welke het voorwerp uitmaken van artikel 3 van de beslissing van 27 juni 1963 van het Paritair Comité voor het bouwbedrijf, algemeen verbindend verklaard bij koninklijk besluit van 5 september 1963 (Belgisch Staatsblad van 21 september 1963).
De betaling van de vergoeding wegens slijtage aan gereedschap wordt afhankelijk gesteld van het bezitten van alle in de lijst opgenomen werktuigen.
Het gebeurlijk ontbreken van bepaalde werktuigen die niet noodzakelijk zijn voor het uitvoeren van een werk op een bepaalde dag, mag geen reden betekenen om de vergoeding niet te betalen.
De vergoedingen moeten tweemaal per jaar worden uitgekeerd : dit wil zeggen respectievelijk op 15 april en 15 oktober (wanneer de arbeider niet meer tot het bedrijf behoort, dient men hem het verschuldigde bedrag uit te betalen tegelijk met de eindloonafrekening).
B. Verlening van gereedschap
De ruwbouwondernemingen zijn verplicht aan de grondwerkers en ijzervlechters alle gereedschappen ter hand te stellen die zij voor hun werk nodig hebben.
HOOFDSTUK XV. - Tegemoetkoming in de reiskosten
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-638e29f8862107375ff24e08 (cited by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-38f2bf6f-693c-4449-8968-15c819e9a432)

```text
Art. 30. § 1. De verplaatsingen die de arbeiders moeten doen tussen hun woonplaats en de sociale zetel of de plaats van tewerkstelling dienen te gebeuren op eigen kracht uitgezonderd indien de werkgever voor deze verplaatsingen een voertuig ter beschikking stelt.
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-5f7be50f40f1a0ddca275855 (cited by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260)

```text
§ 2. De werkgever moet tussenkomen in de kosten die de arbeider daarvoor maakt. Deze tussenkomst omvat een terugbetaling van de reiskosten berekend op basis van de tarieven van het spoorwegvervoer wanneer de arbeider zich op eigen kracht verplaatst. Ze wordt aangevuld met een mobiliteitsvergoeding die de arbeider eveneens geniet wanneer hij zich verplaatst met een voertuig dat de werkgever ter beschikking stelt.
Wanneer de werkgever voor de verplaatsingen een voertuig ter beschikking stelt, genieten de arbeiders van een terugbetaling van de reiskosten zoals hierna bepaald voor de eventuele verplaatsing tussen hun woonplaats en de opstapplaats en van de mobiliteitsvergoeding over het ganse traject. Onder opstapplaats wordt verstaan de op ondernemingsniveau afgesproken plaats van waaruit en tot waar de arbeider gebruik maakt van het voertuig dat de werkgever ter beschikking stelt.
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-150b85320014a83cf4898dfc (cited by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260)

```text
§ 3. Het bedrag van de tussenkomsten van de werkgever wordt bepaald op basis van het aantal werkelijk afgelegde kilometers. De wijze en de modaliteiten van de berekening van de werkelijk afgelegde afstand, worden in overleg op ondernemingsniveau vastgesteld. Voor verplaatsingen met de trein geldt ais werkelijk afgelegde afstand steeds het aantal kilometer vermeld op de treinkaart.
Indien de berekeningswijze niet is vastgelegd op ondernemingsniveau of bij betwisting wordt het aantal te vergoeden kilometers bepaald met toepassing van de routeplanner Mappy beschikbaar op het internet ().
De werkgever is echter vrijgesteld van de betaling van de tussenkomsten indien de werkelijke totale afstand die die per dag wordt afgelegd minder dan 10 km bedraagt.
Deze vrijstelling geldt niet voor de terugbetaling van de reiskosten :
- voor de verplaatsingen met de trein;
- wanneer de werkgever geen collectief vervoer organiseert en wanneer de arbeider zich op vraag van de werkgever met zijn eigen vervoermiddel van bij hem thuis rechtstreeks naar de mobiele bouwplaats moet verplaatsen.
In afwijking op artikel 35 van deze collectieve arbeidsovereenkomst, treedt het vorige lid, laatste streepje, in werking op 1 januari 2012.
```

### pc124-travel-cao-binding-2015-04-10 p-1cd0f8e16e414ccd4c827a74 (context by lk-23236fa4-f425-4b38-80bf-a78114252b06)

```text
Art. 2. § 1er. Les travailleurs doivent effectuer le déplacement entre Art. 2. § 1. De verplaatsingen die de arbeiders moeten doen tussen
leur domicile et le siège social ou le lieu de travail par leurs propres hun woonplaats en de sociale zetel of de plaats van tewerkstelling
moyens sauf si l’employeur met un véhicule à disposition pour ces dienen te gebeuren op eigen kracht uitgezonderd indien de werkgever
déplacements. voor deze verplaatsingen een voertuig ter beschikking stelt.
```

### pc124-travel-cao-binding-2015-04-10 p-2c36695fa71be414be30c851 (cited by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260)

```text
§ 2. L’employeur est tenu d’intervenir dans les frais supportés par § 2. De werkgever moet tussenkomen in de kosten die de arbeider
l’ouvrier. Cette intervention prend la forme d’un remboursement des daarvoor maakt. Deze tussenkomst omvat een terugbetaling van de
frais de déplacement, calculé sur la base des tarifs des chemins de fer, reiskosten berekend op basis van de tarieven van het spoorwegvervoer
lorsque l’ouvrier se déplace par ses propres moyens. Elle est complétée wanneer de arbeider zich op eigen kracht verplaatst. Ze wordt
par une indemnité de mobilité, dont l’ouvrier bénéficie également aangevuld met een mobiliteitsvergoeding die de arbeider eveneens
lorsqu’il se déplace avec un véhicule mis à disposition par l’employeur. geniet wanneer hij zich verplaatst met een voertuig dat de werkgever
ter beschikking stelt.
Le travailleur qui se déplace à vélo reçoit une indemnité de De arbeider die zich met de fiets verplaatst ontvangt een fietsvergoe-
déplacement à bicyclette au lieu d’un remboursement des frais de ding in plaats van een terugbetaling van de reiskosten en de
déplacement et de l’indemnité de mobilité. mobiliteitsvergoeding.
Lorsque l’employeur met un véhicule à disposition pour les dépla- Wanneer de werkgever voor de verplaatsingen een voertuig ter
cements, les travailleurs bénéficient du remboursement des frais de beschikking stelt, genieten de arbeiders van een terugbetaling van de
déplacement tel que prévu ci-après pour leur déplacement éventuel reiskosten zoals hierna bepaald voor de eventuele verplaatsing tussen
entre leur domicile et l’endroit de prise en charge, ainsi que de hun woonplaats en de opstapplaats en van de mobiliteitsvergoeding
l’indemnité de mobilité pour la totalité du trajet. L’endroit de ″prise en over het ganse traject. Onder ″opstapplaats″ wordt verstaan : de op
charge″ est : l’endroit convenu au niveau de l’entreprise à partir duquel ondernemingsniveau afgesproken plaats van waaruit en tot waar de
et jusqu’où l’ouvrier peut utiliser le véhicule mis à disposition par arbeider gebruik maakt van het voertuig dat de werkgever ter
l’employeur. beschikking stelt.
MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD 24713
```

### pc124-travel-cao-binding-2015-04-10 p-24ff730dd2565320c7e476ad (cited by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260)

```text
Art. 3. Le montant des interventions de l’employeur est calculé sur Art. 3. Het bedrag van de tussenkomsten van de werkgever wordt
la base du nombre réel de kilomètres parcourus. Le mode et les bepaald op basis van het aantal werkelijk afgelegde kilometers. De
modalités du calcul de la distance réellement parcourue sont fixés en wijze en de modaliteiten van de berekening van de werkelijk afgelegde
concertation au niveau de l’entreprise. En cas de déplacements en train, afstand, worden in overleg op ondernemingsniveau vastgesteld. Voor
la distance réellement parcourue sera toujours égale au nombre de verplaatsingen met de trein geldt als werkelijk afgelegde afstand steeds
kilomètres mentionné sur la carte-train ou sur le site web de la SNCB het aantal kilometer vermeld op de treinkaart of op de website van de
(distance à consulter via le module ″Recherche billets et abonnements″ NMBS (afstand te raadplegen via de module ″zoek biljetten en
sous ″titres de transport″ sur www.belgianrail.be). abonnementen″ onder ″vervoersbewijzen″ op www.belgianrail.be).
Si le mode de calcul n’est pas fixé au niveau de l’entreprise ou en cas Indien de berekeningswijze niet is vastgelegd op ondernemingsni-
de contestation, le nombre de kilomètres à indemniser est alors veau of bij betwisting wordt het aantal te vergoeden kilometers bepaald
déterminé à l’aide du calculateur d’itinéraires Mappy, disponible sur met toepassing van de routeplanner Mappy beschikbaar op het internet
internet (http://www.mappy.be). (http://www.mappy.be).
```

### pc124-travel-cao-binding-2015-04-10 p-3dd5dc2ffa780e7d52e631c4 (cited by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-37729e04-d652-4635-9d60-c67f5b99ee87)

```text
24712 MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD
SERVICE PUBLIC FEDERAL EMPLOI, FEDERALE OVERHEIDSDIENST WERKGELEGENHEID,
TRAVAIL ET CONCERTATION SOCIALE ARBEID EN SOCIAAL OVERLEG
[C − 2015/12046] [C − 2015/12046]
10 AVRIL 2015. — Arrêté royal rendant obligatoire la convention 10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend
collective de travail du 12 juin 2014, conclue au sein de la wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,
Commission paritaire de la construction, relative à l’intervention gesloten in het Paritair Comité voor het bouwbedrijf, betreffende
dans les frais de déplacement (1) de tegemoetkoming in de reiskosten (1)
PHILIPPE, Roi des Belges, FILIP, Koning der Belgen,
A tous, présents et à venir, Salut. Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Vu la loi du 5 décembre 1968 sur les conventions collectives de travail Gelet op de wet van 5 december 1968 betreffende de collectieve
et les commissions paritaires, notamment l’article 28; arbeidsovereenkomsten en de paritaire comités, inzonderheid op
```

### pc124-travel-cao-binding-2015-04-10 p-f75dff7ef885f5e110c7999e (context by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-37729e04-d652-4635-9d60-c67f5b99ee87)

```text
artikel 28;
Vu la demande de la Commission paritaire de la construction; Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Sur la proposition du Ministre de l’Emploi, Op de voordracht van de Minister van Werk,
Nous avons arrêté et arrêtons : Hebben Wij besloten en besluiten Wij :
```

### pc124-travel-cao-binding-2015-04-10 p-4746db85f08f33c27ef4746f (cited by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-37729e04-d652-4635-9d60-c67f5b99ee87)

```text
Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage
du 12 juin 2014, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 12 juni 2014, geslo-
paritaire de la construction, relative à l’intervention dans les frais de ten in het Paritair Comité voor het bouwbedrijf, betreffende de
déplacement. tegemoetkoming in de reiskosten.
```

### pc124-travel-cao-binding-2015-04-10 p-952176e8187fc951aa2fc823 (cited by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-37729e04-d652-4635-9d60-c67f5b99ee87)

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
Intervention dans les frais de déplacement (Convention Tegemoetkoming in de reiskosten (Overeenkomst
enregistrée le 16 septembre 2014 sous le numéro 123377/CO/124) geregistreerd op 16 september 2014 onder het nummer 123377/CO/124)
```

### pc124-travel-cao-binding-2015-04-10 p-67b327980df3f5b98664e477 (context by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260)

```text
Article 1er. La présente convention collective de travail s’applique Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing
aux employeurs des entreprises ressortissant à la Commission paritaire op de werkgevers van de ondernemingen die onder het Paritair Comité
de la construction et aux ouvriers qu’ils occupent. voor het bouwbedrijf ressorteren en op de arbeiders die zij tewerkstel-
len.
On entend par ″ouvriers″ : les ouvriers et les ouvrières occupés en Onder ″arbeiders″ verstaat men : de arbeiders en arbeidsters
vertu d’un contrat de travail d’ouvrier, visé à l’article 2 de la loi du tewerkgesteld krachtens een arbeidsovereenkomst voor werklieden,
3 juillet 1978 relative aux contrats de travail. bedoeld in artikel 2 van de wet van 3 juli 1978 betreffende de
arbeidsovereenkomsten.
```

### pc124-travel-cao-binding-2015-04-10 p-299fe52dcba03a63b09da961 (context by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260)

```text
Art. 10. Les entreprises établissent un plan de mobilité au niveau de Art. 10. De ondernemingen werken op bedrijfsniveau een mobili-
l’entreprise en concertation avec la délégation syndicale et les tra- teitsplan uit in overleg met de syndicale delegatie en de werknemers.
vailleurs.
L’employeur établira les principes pour le transport des ouvriers vers De werkgever zal de principes opstellen voor het vervoer van de
les chantiers, en tenant compte des éléments suivants : l’emplacement arbeiders naar de bouwplaatsen, waarbij zal rekening gehouden
du chantier, le lieu de résidence des ouvriers et les compétences worden met volgende elementen : de plaats van de bouwplaats, de
nécessaires sur le chantier. woonplaats van de arbeiders en de competenties nodig op de
bouwplaats.
```

### pc124-travel-cao-binding-2015-04-10 p-c4cff17a2a082e1f1c296475 (cited by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260)

```text
Art. 11. La présente convention collective de travail entre en vigueur Art. 11. Deze collectieve arbeidsovereenkomst treedt in werking op
le 1er juillet 2014 et remplace le chapitre 15 de la convention collective 1 juli 2014 en vervangt hoofdstuk 15 van de collectieve arbeidsovereen-
de travail du 13 octobre 2011 relative aux conditions de travail (numéro komst van 13 oktober 2011 betreffende de arbeidsvoorwaarden (regis-
d’enregistrement : 106851/CO/124). tratienummer : 106851/CO/124).
Elle est conclue pour une durée indéterminée, étant entendu qu’elle Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat
peut, en tout temps, être mise en concordance avec les dispositions ze te allen tijde kan worden aangepast aan bepalingen van andere in het
d’autres conventions collectives de travail conclues au sein de la Paritair Comité voor het bouwbedrijf gesloten collectieve arbeidsover-
Commission paritaire de la construction. eenkomsten.
Elle peut être dénoncée par une des parties, moyen- nant un préavis Zij kan door één der partijen worden opgezegd met in achtneming
de six mois. La dénonciation est signifiée par lettre recommandée, van een opzeggingstermijn van zes maanden. De opzegging wordt
adressée au président de la Commission paritaire de la construction. berekend bij aangetekend schrijven, gericht aan de voorzitter van het
Paritair Comité voor het bouwbedrijf.
Vu pour être annexé à l’arrêté royal du 10 avril 2015. Gezien om te worden gevoegd bij het koninklijk besluit van
10 april 2015.
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD 24715
Annexe à la convention collective de travail du 12 juin 2014, conclue au sein
de la Commission paritaire de la construction, relative à l’intervention dans les frais de déplacement
—
```

### pc124-travel-cao-binding-2015-04-10 p-410d04a0d55473da687e6bcd (context by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260)

```text
Bijlage aan de collectieve arbeidsovereenkomst van 12 juni 2014, gesloten
in het Paritair Comité voor het bouwbedrijf, betreffende de tegemoetkoming in de reiskosten
Barème A : Ouvriers qui se déplacent par chemin de fer
—
Barema A : Arbeiders die met de trein reizen
(valable à partir du 1er juillet 2014/geldig vanaf 1 juli 2014)
Déplacement Indemnité Déplacement Indemnité
quotidien de mobilité quotidien de mobilité
— — — —
Treinkaart Dagbedrag Treinkaart Dagbedrag
Distance en km per week Distance en km per week
— —
Afstand in km Carte train Montant Afstand in km Carte train Montant
hebdomadaire journalier hebdomadaire journalier
— — — —
Dagelijkse Mobiliteits- Dagelijkse Mobiliteits-
verplaatsing vergoeding verplaatsing vergoeding
1 10,00 39 35,50 3,3930
2 10,00 40 37,00 3,4800
3 10,00 41 37,00 3,5670
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-605abf84e2d27269a214178b (context by lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260)

```text
§ 4. Voor de arbeiders die zich met de trein verplaatsten is het bedrag van de terugbetaling van de reiskosten opgenomen in barema A. Dit barema bepaalt het wekelijks verschuldigd bedrag per afstand in kilometer, zoals vermeld op de treinkaart.
Voor de arbeiders die zich op eigen kracht met een ander vervoermiddel dan de trein verplaatsen is het bedrag van de terugbetaling van de reiskosten opgenomen in barema B. Dit barema bepaalt het wekelijks verschuldigd bedrag voor de werkelijke totale afstand die per dag wordt afgelegd.
Bij elke wijziging van de tarieven van het spoorwegvervoer wordt het bedrag van de terugbetaling van de reiskosten vermeld in de barema's A en B aangepast. De nieuwe barema's maken telkens het voorwerp uit van een document dat, na akkoord van de ondertekenende partijen van deze overeenkomst, wordt neergelegd op de Griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.
Ingeval de arbeider voor zijn verplaatsing gebruik maakt van meerdere vervoermiddelen (trein, autobus, persoonlijk vervoermiddel, enz.), moet de tegemoetkoming afzonderlijk berekend worden voor het traject dat de arbeider per trein aflegt (barema A) en voor het traject dat hij met andere vervoermiddelen aflegt (barema B), en worden de aldus bekomen bedragen opgeteld.
Als alle nodige gegevens voor de berekening van het overeenstemmend bedrag niet kunnen worden teruggevonden in de barema's, wordt voor de ontbrekende afstanden van minder dan 10 km gebruik gemaakt van een eenvormig valorisatietarief van 0,25 EUR per wekelijk afgelegde km.
```

### pc124-travel-cao-binding-2015-04-10 p-0aa82286abc791a91a873144 (cited by lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260)

```text
Art. 4. Le remboursement des frais de déplacement est effectif dès le Art. 4. De terugbetaling van de reiskosten gebeurt vanaf de eerste
premier kilomètre. kilometer.
Pour les ouvriers qui se déplacent en train, le montant du rembour- Voor de arbeiders die zich met de trein verplaatsten is het bedrag van
sement des frais de déplacement est repris dans le barème A. Ce barème de terugbetaling van de reiskosten opgenomen in barema A. Dit
détermine le montant hebdomadaire dû pour la distance en kilomètres barema bepaalt het wekelijks verschuldigd bedrag per afstand in
mentionnée sur la carte-train ou sur le site web de la SNCB. kilometer, zoals vermeld op de treinkaart of op de website van de
NMBS.
Pour les ouvriers qui utilisent un autre moyen de transport que le Voor de arbeiders die zich op eigen kracht met een ander vervoer-
train, le montant du remboursement des frais de déplacement est repris middel dan de trein verplaatsen is het bedrag van de terugbetaling van
dans le barème B. Ce barème détermine le montant hebdomadaire dû de reiskosten opgenomen in barema B. Dit barema bepaalt het
pour la distance totale réellement parcourue par jour. wekelijks verschuldigd bedrag voor de werkelijke totale afstand die per
dag wordt afgelegd.
A chaque modification des tarifs des chemins de fer, le montant du Bij elke wijziging van de tarieven van het spoorwegvervoer wordt
remboursement des frais de déplacement mentionné dans les barèmes het bedrag van de terugbetaling van de reiskosten vermeld in de
A et B est adapté. Les nouveaux barèmes feront à chaque fois l’objet barema’s A en B aangepast. De nieuwe barema’s maken telkens het
d’un document qui, après accord des parties signataires de la présente voorwerp uit van een document dat, na akkoord van de onderteken-
convention, est déposé au Greffe de l’Administration des Relations ende partijen van deze overeenkomst, wordt neergelegd op de Griffie
collectives de travail du Service Public Fédéral Emploi, Travail et van de Administratie van de Collectieve Arbeidsbetrekkingen van de
Concertation sociale. Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.
Dans le cas où l’ouvrier utilise plusieurs moyens de transport (train, Ingeval de arbeider voor zijn verplaatsing gebruik maakt van
```

### pc124-travel-cao-binding-2015-04-10 p-d9f4596174759da3571e8d14 (context by lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260)

```text
autobus, véhicule personnel, etc.) pour son déplacement, l’intervention meerdere vervoermiddelen (trein, autobus, persoonlijk vervoermiddel,
doit être calculée séparément pour le trajet pour lequel l’ouvrier utilise enz.), moet de tegemoetkoming afzonderlijk berekend worden voor het
le train (barème A) et pour le trajet pour lequel il utilise d’autres traject dat de arbeider per trein aflegt (barema A) en voor het traject dat
moyens de transport (barème B), et les montants ainsi obtenus sont hij met andere vervoermiddelen aflegt (barema B), en worden de aldus
ensuite additionnés. bekomen bedragen opgeteld.
```

### pc124-travel-cao-binding-2015-04-10 p-86ce34c41bf059fa55b0816c (cited by lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260)

```text
Art. 5. Pour autant que la distance totale réelle parcourue par jour Art. 5. Voor zover de werkelijke totale afstand die per dag wordt
est d’au moins 10 km, l’indemnité de mobilité est due pour tous les afgelegd minstens 10 km bedraagt, is de mobiliteitsvergoeding ver-
kilomètres réellement parcourus. schuldigd voor alle werkelijk afgelegde kilometers.
Pour les ouvriers qui se déplacent en train, le mon- tant journalier de Voor de arbeiders die zich met de trein verplaatsen is het dagbedrag
l’indemnité de mobilité est égal à 0,0870 EUR multiplié par le nombre van de mobiliteitsvergoeding gelijk aan 0,0870 EUR vermenigvuldigd
de kilomètres mentionné sur la carte-train ou sur le site web de la met het aantal kilometers vermeld op de treinkaart of op de website van
SNCB. de NMBS.
Pour les ouvriers qui utilisent un autre moyen de transport que le Voor de arbeiders die zich op eigen kracht met een ander vervoer-
train, le montant de l’indemnité de mobilité varie en fonction de la middel dan de trein verplaatsen is het basisbedrag van de mobiliteits-
distance totale réellement parcourue par jour, conformément au tableau vergoeding vastgesteld in functie van de werkelijke totale afstand die
ci-après. Le montant journalier de l’indemnité de mobilité est obtenu en per dag wordt afgelegd, overeenkomstig de hieronder vermelde tabel.
multipliant le montant de base par le nombre total de kilomètres Het per dag verschuldigde bedrag van de mobiliteitsvergoeding wordt
réellement parcourus. bekomen door het basisbedrag te vermenigvuldigen met het totaal
aantal werkelijk afgelegde kilometers.
Distance totale Indemnité de mobilité Werkelijke totale Mobiliteitsvergoeding
réellement parcourue par jour par km aller et retour afgelegde afstand per dag per km heen en terug
0 à 59 km 0,0516 EUR 0 tot 59 km 0,0516 EUR
60 à 77 km 0,0563 EUR 60 tot 77 km 0,0563 EUR
78 à 103 km 0,0583 EUR 78 tot 103 km 0,0583 EUR
104 à 129 km 0,0603 EUR 104 tot 129 km 0,0603 EUR
```

### pc124-travel-cao-binding-2015-04-10 p-f9690e14723a534efa59fd75 (context by lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260)

```text
130 à 155 km 0,0644 EUR 130 tot 155 km 0,0644 EUR
156 à 207 km 0,0682 EUR 156 tot 207 km 0,0682 EUR
208 à 259 km 0,0703 EUR 208 tot 259 km 0,0703 EUR
260 km et plus 0,0723 EUR 260 km en meer 0,0723 EUR
L’ouvrier qui conduit du personnel jusqu’au et du lieu de travail, en De arbeidser die personeel naar en van de werkplaats vervoert,
dehors des heures de travail, avec un véhicule mis à disposition par buiten de werkuren met een voertuig ter beschikking gesteld door de
l’employeur, a droit, eu égard aux distances à parcourir et aux frais werkgever, heeft, gelet op de afstanden die moeten worden afgelegd en
particuliers exposés pour compte de l’employeur, à une indemnité de bijzondere onkosten eigen aan de werkgever, recht ten titel van
corrigée de mobilité à titre de compensation forfaitaire. Celle-ci est forfaitaire compensatie op een gecorrigeerde mobiliteitsvergoeding.
égale à 0,1316 EUR par kilomètre réellement parcouru dès le premier Deze is gelijk aan 0,1316 EUR per werkelijk afgelegde kilometer vanaf
kilomètre. Les défraiements de frais existants, au moins équivalents, de eerste kilometer. Bestaande onkostenvergoedingen die minstens
restent d’application. gelijkwaardig zijn blijven van kracht.
Si, par déplacement, le temps de parcours dépasse 2 heures, il doit y Indien de reistijd per rit de 2 uur overschrijdt, zijn er twee chauffeurs.
avoir deux chauffeurs.
24714 MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD
Le chauffeur qui, à la demande de l’employeur, conduit du personnel De chauffeur die in opdracht van de werkgever personeel naar de
jusqu’au lieu de travail et/ou retour avec un véhicule de l’employeur plaats van tewerkstelling vervoert en/of terug met een voertuig van de
reçoit l’indemnité de mobilité ″chauffeur″ pour le trajet complet, donc werkgever, ontvangt de mobiliteitsvergoeding chauffeur voor de
également pour le trajet qu’il parcourt seul. volledig rit, dus ook voor het traject dat hij alleen rijdt.
Le chauffeur qui ne conduit pas de personnel reçoit l’indemnité De bestuurder die geen personeel vervoert ontvangt de mobiliteits-
```

### pc124-cao-2016-02-11-travel-baremas p-8d994aa9657e5de7c9726964 (cited by lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-37729e04-d652-4635-9d60-c67f5b99ee87)

```text
Artikel 2. Deze cao heeft tot doel de cao van 12 juni Article 2. La présente CCT a pour but de modifier la
2014 betreffende de tegoemoetkoming in de CCT du 12 juin 2014 relative à l'intervention dans les
reiskosten (registratienummer: 123377/CO/124) te frais de déplacement (numéro d'enregistrement:
wijzigen. 123377/CO/124).
Hoofdstuk 2 - Wijzigende bepaling Chapitre 2 - Disposition modificative
```

### pc124-cao-2016-02-11-travel-baremas p-92c5224ff56643e9da7c8f5c (cited by lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-37729e04-d652-4635-9d60-c67f5b99ee87)

```text
Artikel 3. Artikel 3, lid 2, van de voormelde cao van Article 3. L'article 3, alinéa 2, de la CGT précitée du
12 juni 2014 betreffende de tegoemoetkoming in de 12 juin 2014 relative à l'intervention dans les frais de
reiskosten, wordt vervangen door de volgende déplacement, est remplacé par la disposition
bepaling: suivante:
"Indien de berekeningswijze niet is vastgelegd op "Si le mode de calcul n'est pas fixé au niveau de l'en-
ondernemingsniveau of bij betwisting, wordt het treprise ou en cas de contestation, le nombre de kilo-
aantal te vergoeden kilometers bepaald: mètres à indemniser est alors déterminé:
- Tot 31 januari 2016 met toepassing van de - Jusqu'au 31 janvier 2016, à l'aide du calculateur
routeplanner Mappy beschikbaar op het internet d'itinéraires Mappy, disponible sur internet
(http://www.mappy.be); (http://www.mappy.be);
- Vanaf 1 februari 2016 met toepassing van de - A partir du 1er février 2016, à l'aide du calculateur
routeplanner Google Maps beschikbaar op het d'itinéraires Google Maps, disponible sur internet
internet (https://www.google.be/maps). Bij het (https://www.google.be/maps). Lors de l'usage de
gebruik van deze routeplanner moet rekening ce calculateur d'itinéraires, il y a lieu de tenir
gehouden worden met het reëel afgelegde compte du trajet réellement parcouru."
traject."
Tegemoetkoming reiskosten - CAO - 11/02/2016 - CCT -Intervention frais de déplacement - 1
Hoofdstuk 3 - Nieuwe barema's A en B Chapitre 3 - Nouveaux barèmes A et B
```

### pc124-cao-2016-02-11-travel-baremas p-9b9e9ab7b1f1726c8ca23618 (cited by lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-37729e04-d652-4635-9d60-c67f5b99ee87)

```text
Artikel 4. Conform artikel 4, 4e lid van de voormelde Article 4. Conformément à l'article 4, alinéa 4 de la
cao van 12 juni 2014, worden de bedragen van de CCT précitée du 12 juin 2014, les montants du
terugbetaling van de reiskosten aangepast aan de remboursement des frais de déplacement sont
wijziging van de tarieven van de NMBS per 1 februari adaptés à la modification des tarifs de la SNCB au
2016. De barema's A en B geldig vanaf 1 februari 1er février 2016. Les barèmes A et B valables à partir
2016 zijn als bijlage bij deze cao gevoegd. du 1er février 2016 sont mis en annexe de la présente
CCT.
Hoofdstuk 4 - Geldigheidsduur Chapitre 4 - Durée de validité
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-4d7d1d9797b3e0ed7cefedb7 (context by lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0)

```text
Art. 19. Het minimum uurloon voor de studenten die tewerkgesteld zijn in het kader van een overeenkomst voor studenten, bedoeld bij titel VII van de wet 3 juli 1978 op de arbeidsovereenkomsten, wordt per 1 januari 2011 als volgt vastgesteld, ongeacht de periode van tewerkstelling :
- voor de studenten die een bouwopleiding volgen : 9,018 EUR;
- voor de overige studenten : 8,273 EUR.
Deze uurlonen worden ieder jaar per 1 juli geïndexeerd. Het nieuwe minimumloon is gelijk aan het basisbedrag vermenigvuldigd met het nieuwe indexcijfer en gedeeld door het aanvangsindexcijfer.
Voor de toepassing van het 2de lid wordt verstaan onder :
- basisbedrag : het bedrag geldig op 1 januari 2011;
- het nieuwe indexcijfer : het gemiddelde van de viermaandelijkse gezondheidsindexcijfers voor april en mei van het jaar waarin de aanpassing gebeurt;
- het aanvangsindexcijfer : 112,10.
HOOFDSTUK IX. - Lager leidinggevend personeel
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-85809bdb7d406f58fe05f6a6 (cited by lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0)

```text
Art. 20. De meestergasten
De arbeider die blijk geeft van zijn vakbekwaamheid en de functie van meestergast uitoefent, heeft recht op een uurloon dat ten minste 20 pct. hoger ligt dan het loon van de arbeider van de categorie IV.
Deze vakbekwaamheid wordt beoordeeld in het licht van de kwaliteiten die normaliter van een als "meestergast" aangeduide arbeider mogen verwacht worden, inzonderheid :
- technische en praktische kennis nodig voor het organiseren, het leiden en coôrdineren van het werk van verschillende arbeidersploegen;
- rekening houdend met de vanwege zijn chef ontvangen richtlijnen in staat zijn om persoonlijk de daaruit voortvloeiende uitvoeringsmoeilijkheden op te lossen;
- de verantwoordelijkheid op zich nemen voor de goede uitvoering van de werken die door het onder zijn gezag gestelde personeel worden verricht.
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-90c779544b3dee3c80f784c6 (context by lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0)

```text
Art. 21. De ploegbazen
Onder ploegbaas wordt verstaan de arbeider die geholpen wordt door verschillende arbeiders en die toezicht houdt op de uit te voeren werken waarbij hij handenarbeid pleegt te verrichten.
De ploegbaas heeft recht op een uurloon dat tenminste 10 pct. hoger ligt dan datgene wat overeenkomt met zijn eigen beroepsbekwaamheid.
Wanneer het een ploegbaas betreft die aan het hoofd staat van een ploeg bestaande uit arbeiders met verschillende beroepsbekwaamheden dan mag het aan deze ploegbaas verschuldigde loon niet lager liggen dan het regelingsloon van de arbeider met de hoogste beroepsbekwaamheid, verhoogd met 10 pct.
HOOFDSTUK X. - Loonbijslagen voor bijzondere werken
I. Werken bij de uitvoering waarvan de arbeiders gevoelens van onzekerheid, vrees, onrust, kunnen ondervinden, in weerwil van de getroffen veiligheidsmaatregelen.
```

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-96e003066a128ab2a4de4261 (context by lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0)

```text
Art. 7bis. De opleidingskosten, verplaatsingskosten, examenkosten Art. 7bis. Les coûts de formation, de déplacement, d’examen et
en administratieve kosten van de opleidingen en de bijkomende administratifs des formations et des formations complémentaires
opleidingen van vakbekwaamheid chauffeurs (code 95), moeten gedra- d’aptitude professionnelle des chauffeurs (code 95), doivent être
gen worden door de werkgever.″. supportés par l’employeur.″.
HOOFDSTUK III. — Geldigheidsduur CHAPITRE III. — Durée de validité
```

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-627ec4fcdbb885d3c86f02c3 (cited by lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0)

```text
Art. 4. Deze collectieve arbeidsovereenkomst treedt in werking op Art. 4. La présente convention collective de travail entre en vigueur
1 september 2019. Degene die deze opleiding in 2019 heeft gevolgd, kan le 1er septembre 2019. Celui qui a suivi cette formation en 2019 peut
een aanvraag tot terugbetaling vanaf 1 oktober indienen. introduire une demande de remboursement du coût à partir du
1er octobre.
Zij heeft dezelfde geldigheidsduur en opzegmodaliteiten als de Sa durée de validité et ses modalités de dénonciation sont identiques
voormelde collectieve arbeidsovereenkomst van 12 juni 2014 betref- à celles de la convention collective de travail précitée du 12 juin 2014
fende diverse arbeidsvoorwaarden die zij wijzigt. relative aux conditions de travail diverses qu’elle modifie.
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 6 mars 2020.
6 maart 2020.
De Minister van Werk, La Ministre de l’Emploi,
N. MUYLLE N. MUYLLE
*
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
[2020/201008] [2020/201008]
6 MAART 2020. — Koninklijk besluit waarbij algemeen verbindend 6 MARS 2020. — Arrêté royal rendant obligatoire la convention
wordt verklaard de collectieve arbeidsovereenkomst van 30 sep- collective de travail du 30 septembre 2019, conclue au sein de la
tember 2019, gesloten in het Paritair Comité voor het bouwbedrijf, Commission paritaire de la construction, modifiant la convention
tot wijziging van de collectieve arbeidsovereenkomst van collective de travail du 12 juin 2014 relative aux catégories
12 juni 2014 betreffende de arbeiderscategorieën (1) d’ouvriers (1)
```

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-9a63ae6a49cbc3c1df1ce297 (context by lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0)

```text
FILIP, Koning der Belgen, PHILIPPE, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
Gelet op de wet van 5 december 1968 betreffende de collectieve Vu la loi du 5 décembre 1968 sur les conventions collectives de travail
arbeidsovereenkomsten en de paritaire comités, inzonderheid op et les commissions paritaires, notamment l’article 28;
```

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-17104f53c206fbaf2713a53e (cited by lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0)

```text
BELGISCH STAATSBLAD — 13.05.2020 — MONITEUR BELGE 33849
Bijlage Annexe
Paritair Comité voor het bouwbedrijf Commission paritaire de la construction
Collectieve arbeidsovereenkomst van 30 september 2019 Convention collective de travail du 30 septembre 2019
Wijziging van de collectieve arbeidsovereenkomst van 12 juni 2014 Modification de la convention collective de travail du 12 juin 2014
betreffende diverse arbeidsvoorwaarden (Overeenkomst geregis- relative aux conditions de travail diverses (Convention enregistrée le
treerd op 14 november 2019 onder het nummer 155211/CO/124) 14 novembre 2019 sous le numéro 155211/CO/124)
HOOFDSTUK I. — Toepassingsgebied CHAPITRE Ier. — Champ d’application
```

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-22999a4469bac289f2390aff (context by lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing Article 1er. Cette convention collective de travail s’applique aux
op de werkgevers van de ondernemingen die ressorteren onder het employeurs des entreprises ressortissant à la Commission paritaire de
Paritair Comité voor het bouwbedrijf en op de arbeiders die zij la construction et aux ouvriers qu’ils occupent.
tewerkstellen.
Onder ″arbeiders″ verstaat men : de arbeiders en arbeidsters tewerk- On entend par ″ouvriers″ : les ouvriers et les ouvrières occupés en
gesteld krachtens een arbeidsovereenkomst voor werklieden, bedoeld vertu d’un contrat de travail d’ouvrier, visé à l’article 2 de la loi du
in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereen- 3 juillet 1978 relative aux contrats de travail.
komsten.
```

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-ba8afcf862e55dadc8dc80f5 (context by lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 30 september 2019, du 30 septembre 2019, reprise en annexe, conclue au sein de la
gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van Commission paritaire de la construction, modifiant la convention
de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de collective de travail du 12 juin 2014 relative aux catégories d’ouvriers.
arbeiderscategorieën.
33850 BELGISCH STAATSBLAD — 13.05.2020 — MONITEUR BELGE
```

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-13d771029f473ad6c454af37 (cited by lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering Art. 2. Le ministre qui a l’Emploi dans ses attributions est chargé de
van dit besluit. l’exécution du présent arrêté.
Gegeven te Brussel, 6 maart 2020. Donné à Bruxelles, le 6 mars 2020.
FILIP PHILIPPE
Van Koningswege : Par le Roi :
De Minister van Werk, La Ministre de l’Emploi,
N. MUYLLE N. MUYLLE
Nota Note
(1) Verwijzing naar het Belgisch Staatsblad : (1) Référence au Moniteur belge :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969. Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
Bijlage Annexe
Paritair Comité voor het bouwbedrijf Commission paritaire de la construction
Collectieve arbeidsovereenkomst van 30 september 2019 Convention collective de travail du 30 septembre 2019
Wijziging van de collectieve arbeidsovereenkomst van 12 juni 2014 Modification de la convention collective de travail du 12 juin 2014
betreffende de arbeiderscatego-rieën (Overeenkomst geregistreerd op relative aux catégories d’ouvriers (Convention enregistrée le 14 novem-
14 november 2019 onder het nummer 155214/CO/124) bre 2019 sous le numéro 155214/CO/124)
HOOFDSTUK I. — Toepassingsgebied CHAPITRE Ier. — Champ d’application
```

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-ad5c41d5de691f84b0cb7a60 (context by lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing Article 1er. Cette convention collective de travail s’applique aux
op de werkgevers van de ondernemingen die ressorteren onder het employeurs des entreprises ressortissant à la Commission paritaire de
Paritair Comité voor het bouwbedrijf en op de arbeiders die zij la construction et aux ouvriers qu’ils occupent.
tewerkstellen.
Onder ″arbeiders″ verstaat men : de arbeiders en arbeidsters tewerk- On entend par ″ouvriers″ : les ouvriers et les ouvrières occupés en
gesteld krachtens een arbeidsovereenkomst voor werklieden, bedoeld vertu d’un contrat de travail d’ouvrier, visé à l’article 2 de la loi du
in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereen- 3 juillet 1978 relative aux contrats de travail.
komsten.
```

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-a76bfce169f3edcfbba54941 (context by lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0)

```text
Art. 2. Deze collectieve arbeidsovereenkomst heeft tot doel de Art. 2. Elle a pour but de modifier la convention collective de travail
collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de du 12 juin 2014 relative aux catégories d’ouvriers (numéro d’enregis-
arbeiderscategorieën (registratienummer : 123570/CO/124) te wijzi- trement : 123570/CO/124).
gen.
HOOFDSTUK II. — Wijzigende bepaling CHAPITRE II. — Disposition modificative
```

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-97e942f67aa2d19acfc56197 (cited by lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0)

```text
Art. 3. Artikel 5 (categorie I A) van de voormelde collectieve Art. 3. L’article 5 (catégorie I A) de la convention collective de travail
arbeidsovereenkomst van 12 juni 2014 betreffende de arbeiderscatego- précitée du 12 juin 2014 relative aux catégories d’ouvriers, est complété
rieën wordt aangevuld met het volgende streepje : par le tiret suivant :
″- de arbeiders die aangeworven worden na het voltooien van een ″- les ouvriers engagés après avoir terminé une ″individuele beroep-
″individuele beroepsopleiding″ (IBO via VDAB), een ″formation pro- sopleiding″ (IBO via VDAB), une ″formation professionnelle indivi-
fessionnelle individuelle en entreprise″ (FPIe via Bruxelles Formation) duelle en entreprise″ (FPIe via Bruxelles Formation) et un ″Plan
en een ″Plan Formation-Insertion″ (PFI via FOREM). Na 6 maanden Formation-Insertion″ (PFI via le FOREM). Après 6 mois, leur salaire
bedraagt hun loon minimaal dat van categorie II. Binnen een periode s’élève à au moins celui de la catégorie II. Dans une période de
van maximum 24 maanden vanaf de aanwerving, gaan zij over naar maximum 24 mois à compter de l’embauche, ils passent à la catégorie
categorie II A (zelfde werkgever). Naar het oordeel van de werkgever II A (même employeur). Cette période de 24 mois peut être réduite à
kan de periode van 24 maanden verminderd worden.″. l’appréciation de l’employeur.″.
HOOFDSTUK III. — Geldigheidsduur CHAPITRE III. — Durée de validité
```

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-0fea81d1ee1ffa7ef86d4108 (cited by lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0)

```text
Art. 4. Deze collectieve arbeidsovereenkomst treedt in werking op Art. 4. La présente convention collective de travail entre en vigueur
1 september 2019. le 1er septembre 2019.
Zij heeft dezelfde geldigheidsduur en opzegmodaliteiten als de Sa durée de validité et ses modalités de dénonciation sont identiques
voormelde collectieve arbeidsovereenkomst van 12 juni 2014 betref- à celles de la convention collective de travail précitée du 12 juin 2014
fende de arbeiderscategorieën die zij wijzigt. relative aux catégories d’ouvriers qu’elle modifie.
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 6 mars 2020.
6 maart 2020.
De Minister van Werk, La Ministre de l’Emploi,
N. MUYLLE N. MUYLLE
```

### civil-code-book-7-act-2026 p-7b0d5fd79f5cf80f1d7f60d0 (context by lk-285fa024-8cda-420a-af41-42a764199370)

```text
Art. 7.2.51. Kennisgevingstermijn
```

### civil-code-book-7-act-2026 p-5d007007a379f99b36dc1eac (cited by lk-285fa024-8cda-420a-af41-42a764199370)

```text
Artikel 7.2.33, § 1, is van overeenkomstige toepassing op deze afdeling.
Bij een conformiteitsgebrek van een consumptiegoed is de redelijke termijn bedoeld in artikel 7.2.33 twee maanden vanaf de dag waarop de consument het conformiteitsgebrek heeft vastgesteld, tenzij een langere kennisgevingstermijn is overeengekomen.
Bij een conformiteitsgebrek in een contract tot levering van een digitaal product vindt artikel 7.2.33, § 1, geen toepassing.
```

### civil-code-book-7-act-2026 p-19362ad67a902b1805972439 (context by lk-285fa024-8cda-420a-af41-42a764199370)

```text
Art. 7.2.52. Verjaringstermijn
De vordering wegens een conformiteitsgebrek verjaart overeenkomstig artikel 7.2.34.
Bij een contract tot levering van een digitaal product verjaart de vordering wegens een conformiteitsgebrek twee jaar te rekenen vanaf het moment dat de consument kennis had of redelijkerwijze moest hebben van het conformiteitsgebrek.
Onderafdeling 4. Sancties
```

### pc124-cao-2011-10-13-conditions p-a33c5a0540da3c6601520d67 (context by lk-33d17f42-06f7-4089-a4cc-99aaca8bf209)

```text
richt.
```

### pc124-cao-2011-10-13-conditions p-63d566f513e3286a09301489 (cited by lk-33d17f42-06f7-4089-a4cc-99aaca8bf209)

```text
Artikel 21. De ploegbazen Article 21. Les chefs d'équipe
Onder ploegbaas wordt verstaan de arbeider die ge- Le chef d'équipe est celui qui est aidé de plusieurs
holpen vvordt door verschillende arbeiders en die toe- ouvriers et qui surveille un travail requérant sa parti-
zicht houdt op de uit te voeren werken waarbij hij cipation manuelle.
handenarbeid pleegt te verrichten.
De ploegbaas heeft recht op een uurloon dat ten Le chef d'équipe a droit à un salaire horaire dépas-
minste 10% hoger ligt dan datgene wat overeenkomt sant d'au moins 10% celui correspondant à sa propre
met zijn eigen beroepsbekwaamheid. qualification professionnelle.
Wanneer het een ploegbaas betreft die aan het hoofd Dans le cas du chef d'une équipe composée d'ou-
staat van een ploeg bestaande uit arbeiders met ver- vriers de qualifications professionnelles différentes, le
schillende beroepsbekwaamheden dan mag het aan salaire dû à ce chef d'équipe ne peut être inférieur au
deze ploegbaas verschuldigde loon niet lager liggen salaire conventionnel de l'ouvrier de la qualification
dan het regelingsloon van de arbeider met de hoog- professionnelle la plus élevée, majoré de 10%.
ste beroepsbekwaamheid, verhoogd met 10%.
Hoofdstuk 10— Loonbijslagen voor Chapitre 10— Suppléments de salaire pour
bijzondere werken travaux spéciaux
I. Werken bij de uitvoering waarvan de arbeiders ge- I. Travaux pour l'exécution desquels les ouvriers sont
voelens van onzekerheid, vrees, onrust, kunnen on- exposés à éprouver des sentiments d'insécurité,
dervinden, in weerwil van de getroffen veiligheids- d'appréhension, d'inquiétude, en dépit des mesures
maatregelen. de sécurité prises.
```

### pc124-cao-2011-10-13-conditions p-fc77b9ad1279c86dde911ccf (context by lk-33d17f42-06f7-4089-a4cc-99aaca8bf209)

```text
Artikel 22. Onverminderd de dwingende bepalingen Article 22. Sans préjudice des dispositions impéra-
van het Algemeen Reglement voor de Arbeidsbe- tives du Règlement Général pour la Protection du
scherming, de codex over het welzijn op het werk en Travail, du Codex sur le bien-être au travail et de la
de welzijnswet van 4 augustus 1996 en haar uitvoe- loi du 4 août 1996 sur le bien-être et ses arrêtés
ringsbesluiten, die verplichtingen opleggen aan de d'exécution, qui imposent des obligations aux ou-
arbeiders, is de werkgever verantwoordelijk voor de vriers, la responsabilité d'assurer la sécurité du tra-
arbeidsveiligheid. vail incombe à l'employeur.
Hierbij wordt hij bijgestaan door de dienst voor be- En cela il est aidé par le service de prévention et de
scherming en preventie op het werk en door de vak- protection au travail et, s'il y en a une, par la déléga-
bondsaivaardiging, indien er één is. tion syndicale.
De in dit artikel bedoelde loonbijslagen zijn dus niet Les suppléments de salaires prévus au présent arti-
bestemd tot compenseren van het gevaar dat even- cle ne sont pas destinés à compenser le danger qu'il
tueel bestaat bij de uitvoering van de betrokken pres- y aurait à effectuer les prestations en cause.
tati es .
Arbeidsvoorwaarden — CAO — 13/10/2011 — CCT — Conditions de travail — 14
Aile voorzorgsmaatregelen en aangepaste maatrege- En effet, toutes précautions et mesures appropriées
len moeten immers steeds getroffen zijn om de uit- doivent toujours être prises pour que le travail puisse
voering van het werk mogelijk te maken in omstan- s'effectuer dans les conditions de sécurité et de pro-
digheden die voldoende veiligheid en bescherming tection suffisante.
waarborgen.
```

### pc124-cao-2014-06-12-worker-categories p-eb71579dab24306c596eab3f (context by lk-33d17f42-06f7-4089-a4cc-99aaca8bf209)

```text
Arbeiderscategorieên — CAO — 12/06/2014 — CCT — Catégories d'ouvriers —9
...feede/e" ..efeilier.e.e.OEMffeeffffeeleMeNgWeee,
SY ./.4.ffeeffle Me:Z.7 /Are
```

### pc124-cao-2014-06-12-travel-costs p-9c0feb78f18b845b6f432a69 (context by lk-37729e04-d652-4635-9d60-c67f5b99ee87)

```text
ondertekenende partijen van deze overeenkomst, signataires de la présente convention, est déposé au
wordt neergelegd op de griffie van- de administratie greffe de l'administration des relations collectives de
van de collectieve arbeidsbetrekkingen van de travail du Service Public Fédéral Emploi, Travail et
Federale Overheidsdienst Werkgelegenheid, Arbeid Concertation sociale.
en Sociaal Overleg.
Ingeval de arbeider voor zijn verplaatsing gebruik Dans le cas où l'ouvrier utilise plusieurs moyens de
maakt van meerdere vervoermiddelen (trein, auto- transport (train, autobus, véhicule personnel, etc.)
bus, persoonlijk vervoermiddel, enz.), moet de pour son déplacement, l'intervention doit être
tegemoetkoming afzonderlijk berekend worden voor calculée séparément pour le trajet pour lequel
het traject dat de arbeider per trein aflegt (barema A) l'ouvrier utilise le train (barème A) et pour le trajet
en voor het traject dat hij met andere pour lequel il utilise autres moyens de transport
vervoermiddelen aflegt (barema B), en worden de (barème B), et les montants ainsi obtenus sont
aldus bekomen bedragen opgeteld. ensuite additionnés.
Tegemoetkoming in de reiskosten — CAO — 12/06/2014— CCT — Intervention dans les frais de déplacement —2
```

### pc124-cao-2014-06-12-travel-costs p-bec3c5dc9ce277027d7cfd9f (cited by lk-37729e04-d652-4635-9d60-c67f5b99ee87)

```text
Artikel 5. Voor zover de werkelijke totale afstand die Article 5. Pour autant que la distance totale réelle
per dag wordt afgelegd minstens 10 km bedraagt, is parcourue par jour est d'au moins 10 km, l'indemnité
de mobiliteitsvergoeding verschuldigd voor aile de mobilité est due pour tous les kilomètres
werkelijk afgelegde kilometers. réellement parcourus.
Voor de arbeiders die zich met de trein verplaatsen Pour les ouvriers qui se déplacent en train, le mon-
is het dagbedrag van de mobiliteitsvergoeding gelijk tant journalier de l'indemnité de mobilité est égal à
aan € 0,0870 vermenigvuldigd met het aantal € 0,0870 multiplié par le nombre de kilomètres men-
kilometers vermeld op de treinkaart of op de website tionné sur la carte-train ou sur le site web de la
van de NMBS. SNCB.
Voor de arbeiders die zich op eigen kracht met een Pour les ouvriers qui utilisent un autre moyen de
ander vervoermiddel dan de trein verplaatsen is het transport que le train, le montant de l'indemnité de
basisbedrag van de mobiliteitsvergoeding vastge- mobilité varie en fonction de la distance totale réelle-
steld in functie van de werkelijke totale afstand die ment parcourue par jour, conformément au tableau
per dag wordt afgelegd, overeenkomstig de hieron- ci-après. Le montant journalier de l'indemnité de mo-
der vermelde tabel. Het per dag verschuldigde be- bilité est obtenu en multipliant le montant de base
drag van de mobiliteitsvergoeding wordt bekomen par le nombre total de kilomètres réellement
door het basisbedrag te vermenigvuldigen met het parcourus.
totaal aantal werkelijk afgelegde kilometers.
Werkelijke totale Mobiliteitsvergoeding Distance totale Indemnité de mobilité
afgelegde afstand per km heen en terug réellement par- par km aller et retour
```

### pc124-cao-2014-06-12-travel-costs p-b1a9757e52a3e8c61431a4ed (cited by lk-37729e04-d652-4635-9d60-c67f5b99ee87)

```text
per dag courue par jour
0 tot 59 km € 0,0516 0 à 59 km € 0,0516
60 tot 77 km € 0,0563 60 à 77 km € 0,0563
78 tot 103 km € 0,0583 78 à 103 km € 0,0583
104 tot 129 km € 0,0603 104 à 129 km € 0,0603
130 tot 155 km € 0,0644 130 à 155 km € 0,0644
156 tot 207 km € 0,0682 156 à 207 km € 0,0682
208 tot 259 km € 0,0703 208 à 259 km € 0,0703
260 km en meer € 0,0723 260 km et plus € 0,0723
De arbeider die personeel naar en van de L'ouvrier qui conduit du personnel jusqu'au et du lieu
werkplaats vervoert, buiten de werkuren met een de travail, en dehors des heures de travail, avec un
voertuig ter beschikking gesteld door de werkgever, véhicule mis à disposition par l'employeur, a droit, eu
'haeft, gelet op de afstanden die moeten worden égard aux distances à parcourir et aux frais particu-
afgelegd en de bijzondere onkosten eigen aan de liers exposés pour compte de l'employeur, à une in-
werkgever, recht ten titel van forfaitaire compensatie demnité corrigée de mobilité à titre de compensation
op een gecorrigeerde mobiliteitsvergoeding. Deze is forfaitaire. Celle-ci est égale à € 0,1316 par kilomètre
gelijk aan € 0,1316 per werkelijk afgelegde kilometer réellement parcouru dès le premier kilomètre. Les
vanaf de eerste kilometer. Bestaande défraiements de frais existants, au moins équiva-
onkostenvergoedingen die minstens gelijkwaardig lents, restent d'application.
zijn blijven van kracht.
```

### pc124-cao-2014-06-12-travel-costs p-c31e6888f673350d891241db (cited by lk-37729e04-d652-4635-9d60-c67f5b99ee87)

```text
Indien de reistijd per rit de 2 uur overschrijdt, zijn er Si, par déplacement, le temps de parcours dépasse
twee chauffeurs. 2 heures, il doit y avoir deux chauffeurs.
De chauffeur die in opdracht van de werkgever Le chauffeur qui, à la demande de l'employeur,
personeel naar de plaats van tewerkstelling vervoert conduit du personnel jusqu'au lieu de travail et/ou
en/of terug met een voertuig van de werkgever, retour avec un véhicule de l'employeur reçoit
ontvangt de mobiliteitsvergoeding chauffeur voor de l'indemnité de mobilité "chauffeur" pour le trajet
volledige rit, dus ook voor het traject dat hij alleen complet, donc également pour le trajet qu'il parcourt
rijdt. seul.
Tegemoetkoming in de reiskosten - CAO - 12/06/2014 - CCT - Intervention dané les frais de déplacement - 3
De bestuurder die geen personeel vervoert ontvangt Le chauffeur qui ne conduit pas de personnel reçoit
de mobiliteitsvergoeding passagier. l'indemnité "passager".
```

### pc124-cao-2014-06-12-travel-costs p-f91e917284f34772f988015d (context by lk-37729e04-d652-4635-9d60-c67f5b99ee87)

```text
Artikel 6. De arbeider die zich met de fiets Article 6. Le travailleur qui se déplace à vélo reçoit
verplaatst, ontvangt een fietsvergoeding in plaats une indemnité de déplacement à bicyclette au lieu
van de terugbetaling van de reiskosten en de d'un remboursement des frais de déplacement et de
mobiliteitsvergoeding bedoeld in de artikelen 4 en 5 l'indemnité de mobilité visés aux articles 4 et 5 de la
van deze cao. De fietsvergoeding bedraagt € 0,22 présente CCT. L'indemnité de déplacement à
per werkelijk afgelegde kilometer. bicyclette s'élève à € 0,22 par kilomètre
effectivement parcouru.
```

### pc124-cao-2019-09-30-travel p-3fd7ab4fee623bcf7bf369cd (cited by lk-37729e04-d652-4635-9d60-c67f5b99ee87)

```text
Artikel 12. Deze cao treedt in werking op 1 §1er Cette CCT entre en vigueur le t= décembre
december 2019 en wordt gesloten voor 2019 et est conclue pour une durée indéterminée,
onbepaalde duur, met dien verstande dat deze ten étant entendu qu'elle peut être modifiée à tout
allen tijde kan worden aangepast aan de moment pour tenir compte des dispositions
bepalingen van andere cao's gesloten in het d'autres CCT conclues au sein de la Commission
Paritair Comité voor het Bouwbedrijf. paritaire de la construction. .
Zij kan door één der partijen worden opgezegd met Elle peut être dénoncée par chaque partie
in achtneming van een opzeggingstermijn van zes signataire, moyennant un préavis de six mois. La
maanden. De opzegging wordt betekend bij dénonciation doit être signifiée par lettre
aangetekend schrijven, gericht aan de Voorzitter recommandée au Président de la Commission
van het Paritair Comité voor het Bouwbedrijf. paritaire.
```

### pc124-cao-2019-09-30-travel p-5324fda7d3e7536fdc511653 (cited by lk-37729e04-d652-4635-9d60-c67f5b99ee87)

```text
§2. Deze cao vervangt de cao van 12 juni 2014 §2. La présente convention collective de travail
betreffende de tegemoetkoming in de reiskosten remplace la CCT du 12 juin 2014 relative aux
(registratienummer 123377IC0/1240000) interventions dans les frais de déplacement
(numéro d'enregistrement: 123377ICOI 1240000).
```

### pc124-cao-2019-09-30-travel p-6e8c6c669f9a0f79208290ac (context by lk-37729e04-d652-4635-9d60-c67f5b99ee87)

```text
§3. In afwijking van §1 hebben de bepalingen van §3. Par dérogation au 1er alinéa, les dispositions
artikelen 1 en 10 uitwerking vanaf 1 januari 2019 des articles 1 et 10 produisent leur effets à partir du
en worden gesloten voor dezelfde 1er janvier 2019 et sont conclues pour la même
geldigheidsduur en onder dezelfde voorwaarde
durée de validité et à la même condition qu'au §1er
als deze bepaald in §1.
```

### pc124-cao-2019-09-30-travel p-5745ea50a274910ddb0803a2 (context by lk-37729e04-d652-4635-9d60-c67f5b99ee87)

```text
Article 12.
```

### pc124-cao-2019-09-30-travel p-3c723f2d0ab71b83977b92d4 (cited by lk-37729e04-d652-4635-9d60-c67f5b99ee87)

```text
§4. In afwijking van §1 heeft de bepaling van artikel §4. Par dérogation au 1er alinéa, la disposition de
5, §5, slechts uitwerking op het ogenblik van de l'article 5, § 5, ne prend effet qu'à l'entrée en
inwerkingtreding van het koninklijk besluit waarbij vigueur de l'arrêté royal par lequel la limite de
het grensbedrag van de mobiliteitsvergoeding,
l'allocation de mobilité prévue par l'AR du 28
bepaald in het KB van 28 november 1969 tot
uitvoering van de wet van 27 juni 1969 tot novembre 1969 pris en exécution de la loi du 27
herziening van de besluitwet van 28 december juin 1969 révisant l'arrêté-loi du 28 décembre 1944
Tegemoetkoming in de reiskosten - CAO - 30/09/2019 - CCT -Intervention dans les frais de déplacement - 6
1944 betreffende de maatschappelijke zekerheid concernant la sécurité sociale des travailleurs, est
der arbeiders, minimaal wordt verhoogd tot € portée au minimum à 0,1579 euro.
0,1579.
Jusqu'à l'entrée en vigueur de l'arrêté royal par
Tot het ogenblik van de inwerkingtreding van het
koninklijk besluit waarbij het grensbedrag van de lequella limite de l'allocation de mobilité prévue par
mobiliteitsvergoeding, bepaald in het KB van 28 l'AR du 28 novembre 1969 portant exécution de la
november 1969 tot uitvoering van de wet van 27 loi du 27 juin 1969 révisant l'arrêté-loi du 28
juni 1969 tot herziening van de besluitwet van 28 décembre 1944 concernant la sécurité sociale des
december 1944 betreffende de maatschappelijke travailleurs, est portée au minimum à 0,1579 euro,
zekerheid der arbeiders, minimaal wordt verhoogd les dispositions suivantes restent d'application:
```

### pc124-cao-2019-09-30-travel p-1e70e0e4e2753fab4c9855d0 (cited by lk-37729e04-d652-4635-9d60-c67f5b99ee87)

```text
tot € 0,1579, blijven de volgende bepalingen van
kracht:
1. De arbeider die personeel naar en van de 1. L'ouvrier qui transporte du personnel à
werkplaats vervoert, buiten de werkuren destination et en provenance du lieu de
met een voertuig ter beschikking gesteld travail, en dehors des heures de travail au
door de werkgever, heeft, gelet op de moyen d'un véhicule mis à la disposition
afstanden die moeten worden afgelegd en par l'employeur, a droit à une indemnité de
mobilité corrigée à titre de de
de bijzondere onkosten eigen aan de
compensation forfaitaire, compte tenu des
werkgever, recht ten titel van forfaitaire
distances à parcourir et des dépenses
compensatie op een gecorrigeerde
spéciales propres à l'employeur. Cette
mobiliteitsvergoeding. Deze is gelijk aan €
indemnité s'élève à 0,1316 Euro par
0,1316 per werkelijk afgelegde kilometer
kilomètre effectivement parcouru dès le
vanaf de eerste kilometer. Bestaande
premier kilomètre. Les défraiements
```

### pc124-cao-2019-09-30-travel p-d7fa09f1af2612c418597140 (cited by lk-37729e04-d652-4635-9d60-c67f5b99ee87)

```text
onkostenvergoedingen die minstens
existants au moins équivalents restent
gelijkwaardig zijn blijven van kracht.
d'application.
2. Si le temps de déplacement par trajet
2. Indien de reistijd per rit de 2 uur
dépasse 2 heures, il y a deux conducteurs.
overschrijdt, zijn er twee chauffeurs.
3. Le conducteur qui, au nom de l'employeur,
3. 3. De chauffeur die in opdracht van de
transporte du personnel au lieu
werkgever personeel naar de plaats van
d'affectation et lou revient avec un
tewerkstelling vervoert enlof terug met een véhicule de l'employeur, perçoit
voertuig van de werkgever, ontvangt de l'indemnité de mobilité du conducteur pour
mobiliteitsvergoeding chauffeur voor de l'ensemble du trajet, y compris le trajet qu'il
volledige rit, dus ook voor het traject dat hij effectue seul.
alleen rijdt.
Tegemoetkoming in de reiskosten CAO 30/09/2019 - CCT -Intervention dans les frais de déplacement - 7
```

### mobility-allowance-ceiling-royal-decree-2020-03-26 p-82f062b942a2ee055a68b900 (context by lk-37729e04-d652-4635-9d60-c67f5b99ee87)

```text
Tekst
```

### mobility-allowance-ceiling-royal-decree-2020-03-26 p-36155f2ea8f1a982378f3444 (cited by lk-37729e04-d652-4635-9d60-c67f5b99ee87)

```text
Artikel 1. In artikel 19, § 2, 4°, tweede lid, c), van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, gewijzigd bij de koninklijke besluiten van 19 juli 1995 en 13 februari 2009, worden de woorden "0,1316 euro" vervangen door de woorden "0,1579 euro".
```

### mobility-allowance-ceiling-royal-decree-2020-03-26 p-25408edea8ff105577f955e5 (cited by lk-37729e04-d652-4635-9d60-c67f5b99ee87)

```text
Art. 2. Dit besluit treedt in werking op de eerste dag van de maand die volgt op het verstrijken van een termijn van tien dagen die ingaat de dag na de bekendmaking ervan in het Belgisch Staatsblad.
```

### mobility-allowance-ceiling-royal-decree-2020-03-26 p-47e28ac1dd737b6defdb2df2 (context by lk-37729e04-d652-4635-9d60-c67f5b99ee87)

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
Dossiernummer : 2020032612
Naar boven
Naar boven
```

### mobility-allowance-ceiling-royal-decree-2020-03-26 p-16f7f6eeb8ab2ca0a992744a (cited by lk-37729e04-d652-4635-9d60-c67f5b99ee87)

```text
Titel
2020201745
26 MAART 2020. - Koninklijk besluit tot wijziging van artikel 19, § 2, 4°, tweede lid, c), van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders
Bron: Sociale Zekerheid - Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 6 april 2020
Nummer: 2020201745
bladzijde: 24668
Dossiernummer: 2020-03-26/12
Inwerkingtreding : 1 mei 2020
```

### mobility-allowance-ceiling-royal-decree-2020-03-26 p-dd572bba56aa298adc8336a8 (context by lk-37729e04-d652-4635-9d60-c67f5b99ee87)

```text
Inhoudstafel
```

### mobility-allowance-ceiling-royal-decree-2020-03-26 p-1fe001d779309b2ab134adfd (context by lk-37729e04-d652-4635-9d60-c67f5b99ee87)

```text
Art. 3. De minister bevoegd voor Sociale Zaken en de minister bevoegd voor Werk zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
```

### pc124-cao-2016-02-11-travel-baremas p-bc54708bb6529720269343e3 (context by lk-37729e04-d652-4635-9d60-c67f5b99ee87)

```text
249 95,70 17,5047 32,7684 289 108,90 20,8947 38,0324
250 95,70 17,5750 32,9000 290 108,90 20,9670 38,1640
251 95,70 17,6453 33,0316 291 108,90 21,0393 38,2956
252 95,70 17,7156 33,1632 292 108,90 21,1116 38,4272
253 96,75 17,7859 33,2948 293 108,90 21,1839 38,5588
254 97,80 17,8562 33,4264 294 108,90 21,2562 38,6904
255 97,80 17,9265 33,5580 295 108,90 21,3285 38,8220
256 97,80 17,9968 33,6896 296 108,90 21,4008 38,9536
257 97,80 18,0671 33,8212 297 108,90 21,4731 39,0852
258 97,80 18,1374 33,9528 298 108,90 21,5454 39,2168
259 99,00 18,2077 34,0844 299 108,90 21,6177 39,3484
260 100,20 18,7980 34,2160 300 108,90 21,6900 39,4800
261 101,25 18,8703 34,3476 301 108,90 21,7623 39,6116
262 102,30 18,9426 34,4792 302 108,90 21,8346 39,7432
263 102,30 19,0149 34,6108 303 108,90 21,9069 39,8748
264 102,30 19,0872 34,7424 304 108,90 21,9792 40,0064
265 102,30 19,1595 34,8740 305 108,90 22,0515 40,1380
266 102,30 19,2318 35,0056 306 108,90 22,1238 40,2696
267 102,30 19,3041 35,1372 307 108,90 22,1961 40,4012
268 102,30 19,3764 35,2688 308 108,90 22,2684 40,5328
```

### pc124-cao-2016-02-11-travel-baremas p-2a03dae56bd7061af2337cd9 (cited by lk-37729e04-d652-4635-9d60-c67f5b99ee87)

```text
269 103,35 19,4487 35,4004 309 108,90 22,3407 40,6644
270 104,40 19,5210 35,5320 310 108,90 22,4130 40,7960
271 104,40 19,5933 35,6636 311 108,90 22,4853 40,9276
272 104,40 19,6656 35,7952 312 108,90 22,5576 41,0592
273 104,40 19,7379 35,9268 313 108,90 22,6299 41,1908
274 104,40 19,8102 36,0584 314 108,90 22,7022 41,3224
275 105,60 19,8825 36,1900 315 108,90 22,7745 41,4540
276 106,80 19,9548 36,3216 316 108,90 22,8468 41,5856
277 106,80 20,0271 36,4532 317 108,90 22,9191 41,7172
278 106,80 20,0994 36,5848 318 108,90 22,9914 41,8488
279 106,80 20,1717 36,7164 319 108,90 23,0637 41,9804
280 106,80 20,2440 36,8480 320 108,90 23,1360 42,1120
Afstand dagelijkse Afstand dagelijkse mobiliteitsvergoeding
in km verplaatsin in km verplaatsing bedrag per dag
Werkelijke Werkelijke
totale Bedrag per totale Bedrag per
Passagier Bestuurder Passagier Bestuurder
afstand per week afstand per week
dag dag
Tegemoetkoming reiskosten - CAO - 11/02/2016 - CCT - tnterventien frais de déplacement - 8
```

### pc124-cao-2016-02-11-travel-baremas p-86d305abe093f1e32819176b (context by lk-37729e04-d652-4635-9d60-c67f5b99ee87)

```text
Barème B - Ouvriers qui se déplacent par tous autres moyens
Barema B - Arbeiders die zich met andere vervoermiddelen verplaatsen
(valable à partir du / geldig vanaf 01.02.2016)
Distance déplacement indemnité de mobilité Distance déplacement indemnité de mobilité
en km quotidien montant par jour en km quotidien montant par jour
Distance Distance
Montant par Montant par
totale réelle Passager Chauffeur totale réelle Passager Chauffeur
semaine semaine
par jour par jour
321 108,90 23,2083 42,2436 336 108,90 24,2928 44,2176
322 108,90 23,2806 42,3752 337 108,90 24,3651 44,3492
323 108,90 23,3529 42,5068 338 108,90 24,4374 44,4808
324 108,90 23,4252 42,6384 339 108,90 24,5097 44,6124
325 108,90 23,4975 42,7700 340 108,90 24,5820 44,7440
326 108,90 23,5698 42,9016 341 108,90 24,6543 44,8756
327 108,90 23,6421 43,0332 342 108,90 24,7266 45,0072
328 108,90 23,7144 43,1648 343 108,90 24,7989 45,1388
329 108,90 23,7867 43,2964 344 108,90 24,8712 45,2704
330 108,90 23,8590 43,4280 345 108,90 24,9435 45,4020
```

### pc124-cao-2016-02-11-travel-baremas p-e24172c63dd45c4a7977409e (context by lk-37729e04-d652-4635-9d60-c67f5b99ee87)

```text
Artikel 1. Deze cao is van toepassing op de werk- Article 1er• La présente convention collective de tra-
gevers van de ondernemingen die ressorteren onder vail s'applique aux employeurs des entreprises res-
het Paritair Comité voor het Bouwbedrijf en op de ar- sortissant à la Commission paritaire de la Construc-
beiders die zij tewerkstellen. tion et aux ouvriers qu'ils occupent.
Onder "arbeiders" verstaat men, de arbeiders en On entend par "ouvriers", les ouvriers et les ouvrières
arbeidsters tewerkgesteld krachtens een arbeids- occupés en vertu d'un contrat de travail d'ouvrier, vi-
overeenkomst voor werklieden, bedoeld in artikel 2 sé à l'article 2 de la loi du 3 juillet 1978 relative aux
van de wet van 3 juli 1978 betreffende de contrats de travail.
arbeidsovereenkomsten.
```

### pc124-cao-2016-02-11-travel-baremas p-d75b395b1f6d6ae1e89a6564 (cited by lk-37729e04-d652-4635-9d60-c67f5b99ee87)

```text
Artikel 5. Deze cao treedt in werking op 1 februari Article 5. La présente CCT entre en vigueur le
2016. 1er février 2016.
Zij heeft dezelfde geldigheidsduur en Sa durée de validité et ses modalités de dénonciation
opzegmodaliteiten als de voormelde cao van 12 juni sont identiques à celles de la CCT précitée du
2014 betreffende de tegoemoetkoming in de 12 juin 2014 relative à l'intervention dans les frais de
reiskosten, die zij wijzigt. déplacement, qu'elle modifie.
Tegemoetkoming reiskosten - CAO - 11/02/2016 - CCT -:-Intervention frais de déplacement - 2
Barème A: Ouvriers qui se déplacent par chemin de fer
Barema A: Arbeiders die met de trein reizen
(valable à partir du / geldig vanaf 01.02.2016)
Distance Déplacement Indemnité Distance Déplacement Indemnité
en km quotidien de mobilité en km uotidien de mobilité
Montant Montant journalier Montant Montant journalier
hebdomadaire hebdomadaire
1 10,05 39 36,00 3,3930
2 10,05 40 37,80 3,4800
3 10,05 41 37,80 3,5670
4 10,95 42 37,80 3,6540
5 11,85 0,4350 43 39,60 3,7410
6 12,60 0,5220 44 39,60 3,8280
```

### pc124-cao-2016-02-11-travel-baremas p-485696c976d3466102fc50ab (context by lk-37729e04-d652-4635-9d60-c67f5b99ee87)

```text
7 13,35 0,6090 45 39,60 3,9150
8 14,25 0,6960 46 41,40 4,0020
9 15,00 0,7830 47 41,40 4,0890
10 15,60 0,8700 48 41,40 4,1760
11 16,50 0,9570 49 43,50 4,2630
12 17,10 1,0440 50 43,50 4,3500
13 18,00 1,1310 51 43,50 4,4370
14 18,60 1,2180 52 44,70 4,5240
15 19,50 1,3050 53 44,70 4,6110
16 20,40 1,3920 54 44,70 4,6980
17 21,00 1,4790 55 45,90 4,7850
18 21,90 1,5660 56 . 45,90 4,8720
19 22,50 1,6530 57 45,90 4,9590
20 23,40 1,7400 58 47,40 5,0460
21 24,00 1,8270 59 47,40 5,1330
22 24,90 1,9140 60 47,40 5,2200
23 25,50 2,0010 61 49,20 5,3070
24 26,40 2,0880 62 49,20 5,3940
25 27,00 2,1750 63 49,20 5,4810
26 27,90 2,2620 64 49,20 5,5680
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-99259751474a5a78caf73956 (context by lk-38f2bf6f-693c-4449-8968-15c819e9a432)

```text
Art. 28. 's Nachts gepresteerde uren tussen 22 en 6 uur worden betaald tegen 125 pct. van het loon.
ln dit geval wordt er eveneens een half uur dienstonderbreking voor schafttijd toegekend, zonder loonverlies.
Voor de werken die de invloed van de getijden ondergaan (zoals werken aan dijken en golfbrekers), worden de 's ochtends tussen 6 en 7 uur en 's avonds tussen 18 en 22 uur gepresteerde uren betaald tegen 115 pct. van het loon.
Deze bepaling mag echter niet tot gevolg hebben dat het bedrag vermindert van hetgeen de werkgever tot hiertoe in het kader van de beschikkingen eigen aan de onderneming, toekende.
HOOFDSTUK XIV. - Gereedschap
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-2070dd04b192864bc462a631 (context by lk-38f2bf6f-693c-4449-8968-15c819e9a432)

```text
Art. 2. Les employeurs sont tenus de fournir des vêtements de Art. 2. De werkgevers zijn verplicht beschermingskledij tegen regen
protection contre la pluie et le froid aux ouvriers soumis à de en koude ter beschikking te stellen van de arbeiders die aan dergelijk
semblables intempéries. Les vêtements doivent offrir la protection telle weer zijn blootgesteld. De kledij moet de bescherming geven zoals
que déterminée dans le RGPT, le codex sur le bien-être au travail et la bepaald in het ARAB, de codex over het welzijn op het werk en de
loi du 4 août 1996 sur le bien-être et ses arrêtés d’exécution welzijnswet van 4 augustus 1996 en haar uitvoeringsbesluiten.
CHAPITRE III. — Outils HOOFDSTUK III. — Gereedschap
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-87eb9dd7bed8e7ac61130178 (cited by lk-38f2bf6f-693c-4449-8968-15c819e9a432)

```text
Art. 3. A. Indemnité pour usure d’outils Art. 3. A. Vergoeding voor slijtage aan gereedschap
1o Une indemnité pour usure d’outils de 0,04 EUR l’heure de travail 1o Een vergoeding voor slijtage aan gereedschap ten belope van
effectif est due aux ouvriers marbriers et tailleurs de pierre en 0,04 EUR per uur werkelijke arbeid dient uitgekeerd te worden aan de
possession des outils figurant respectivement sur les listes qui les marmerbewerkers en steenhouwers, die in het bezit zijn van het
concernent. gereedschap, vermeld in de lijsten die op hen betrekking hebben.
2o Une indemnité pour usure d’outils de 0,04 EUR l’heure de travail 2o Een vergoeding voor slijtage aan gereedschap ten belope van
effectif est due aux ouvriers menuisiers, charpentiers et escaliéteurs, 0,04 EUR per uur werkelijke arbeid dient uitgekeerd te worden aan de
occupés dans les entreprises de menuiserie, en possession des outils schrijnwerkers, timmerlieden en trapmakers, werkzaam in een schrijn-
figurant respectivement sur les listes qui les concernent. werkerij, en in het bezit van het gereedschap, vermeld in de lijsten die
op hen betrekking hebben.
3o Une indemnité pour usure d’outils de 0,04 EUR l’heure de travail 3o Een vergoeding wegens slijtage aan gereedschap ten belope van
effectif est due aux ouvriers plombiers-zingueurs en possession des 0,04 EUR per uur werkelijke arbeid dient uitgekeerd te worden aan de
outils, en bon état, figurant sur la liste qui les concerne. loodgieters-zinkbewerkers, die in het bezit zijn van het in goede staat
verkerende gereedschap, vermeld in de lijst die op hen betrekking
heeft.
4o Une indemnité pour usure d’outils de 0,035 EUR l’heure de travail 4o Een vergoeding wegens slijtage aan gereedschap ten belope van
effectif est due aux ouvriers plafonneurs en possession des outils 0,035 EUR per uur werkelijke arbeid dient uitgekeerd te worden aan de
figurant sur la liste qui les concerne. stukadoors, die in het bezit zijn van het gereedschap, vermeld in de lijst
die op hen betrekking heeft.
5o Une indemnité pour usure d’outils de 0,04 EUR l’heure de travail 5o Een vergoeding wegens slijtage aan gereedschap ten belope van
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-408aba2b2bdc7d3e78f698aa (cited by lk-38f2bf6f-693c-4449-8968-15c819e9a432)

```text
effectif est due aux ouvriers charpentiers et charpentiers-coffreurs 0,04 EUR per uur werkelijke arbeid dient uitgekeerd te worden aan de
occupés dans les entreprises de gros oeuvre, en possession sur le timmerlieden en timmerlieden-bekisters van ruwbouwondernemingen,
chantier des outils figurant sur la liste qui les concerne. die op de bouwplaats in het bezit zijn van het gereedschap, vermeld in
de lijst die op hen betrekking heeft.
MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD 23727
6o Une indemnité pour usure d’outils de 0,035 EUR l’heure de travail 6o Een vergoeding wegens slijtage aan gereedschap ten belope van
effectif est due aux ouvriers maçons en possession sur le chantier des 0,035 EUR per uur werkelijke arbeid dient uitgekeerd te worden aan de
outils figurant sur la liste qui les concerne. metselaars, die op de bouwplaats in het bezit zijn van het gereedschap,
vermeld in de lijst die op hen betrekking heeft.
7o Une indemnité pour usure d’outils de 0,04 EUR l’heure de travail 7o Een vergoeding wegens slijtage aan gereedschap ten belope van
effectif est due aux ouvriers scieurs de pierre blanche, tailleurs de pierre 0,04 EUR per uur werkelijke arbeid dient uitgekeerd te worden aan de
blanche, sculpteurs du bâtiment et sculpteurs ornemanistes qui utili- witsteenzagers en -houwers, beeldhouwers en beeldhouwers ornament-
sent leurs propres outils pour exécuter leur travail. werkers, die met eigen gereedschap werken.
8o Une indemnité pour usure d’outils de 0,035 EUR l’heure de travail 8o Een vergoeding wegens slijtage aan gereedschap ten belope van
effectif est due aux ouvriers carreleurs en possession des outils figurant 0,035 EUR per uur werkelijke arbeid dient uitgekeerd te worden aan de
sur la liste qui les concerne. bevloerders, die in het bezit zijn van het gereedschap, vermeld in de
lijst die op hen betrekking heeft.
Les listes d’outils dont question ci-avant sont celles reprises à De gereedschapslijsten waarvan hierboven sprake zijn die welke het
l’article 3 de la décision du 27 juin 1963 de la Commission paritaire de voorwerp uitmaken van artikel 3 van de beslissing van 27 juni 1963 van
la construction, rendue obligatoire par l’arrêté royal du 5 septem- het Paritair Comité voor het bouwbedrijf, algemeen verbindend
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-2df1826967734ad49ebf559c (context by lk-4126323b-c74e-4de9-aa44-f19ca53a404e)

```text
Art. 34. De werkgever neemt de kosten op zich die verbonden zijn aan de persoonlijke kaart voor het gebruik van de tachograaf. Indien de betrokken arbeider binnen de 5 jaar de onderneming verlaat of ontslagen wordt om dringende redenen, dan dient hij een deel van deze kost (pro rata temporis) terug te betalen.
HOOFDSTUK XVIII. - Geldigheidsduur
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-9c80802500f02a3c75c49c3c (cited by lk-4126323b-c74e-4de9-aa44-f19ca53a404e)

```text
Art. 35. Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2011 en vervangt de collectieve arbeidsovereenkomst van 21 juni 2007 betreffende de arbeidsvoorwaarden en de collectieve arbeidsovereenkomst van 13 oktober 2011 betreffende de arbeidsvoorwaarden, geldig van 1 januari 2009 tot 31 december 2010.
Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat ze te allen tijde kan worden aangepast aan bepalingen van andere in het Paritair Comité voor het bouwbedrijf gesloten collectieve arbeidsovereenkomsten.
Zij kan door één der partijen worden opgezegd met in achtneming van een opzeggingstermijn van zes maanden. De opzegging wordt betekend bij aangetekend schrijven, gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-68550cecf3f2c69f0b4e8c77 (context by lk-4126323b-c74e-4de9-aa44-f19ca53a404e)

```text
Art. 36. In afwijking op artikel 35, 1ste lid heeft artikel 17, 3de lid van deze overeenkomst pas uitwerking nadat een koninklijk besluit in uitvoering van artikel 19 van de arbeidswet van 16 maart 1971 werd genomen op verzoek van het paritair comité.
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-2e0e9c2149be74c81b5839dc (cited by lk-4126323b-c74e-4de9-aa44-f19ca53a404e)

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
Inhoudstafel van 11 oktober 2012
Numac : 2012012040
2012012040
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-d48b0ff3e2349efc67b77c9a (cited by lk-4126323b-c74e-4de9-aa44-f19ca53a404e)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
20 SEPTEMBER 2012. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 13 oktober 2011, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de arbeidsvoorwaarden (1)
ALBERT II, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-f570259461c14d93bcf677e9 (context by lk-4126323b-c74e-4de9-aa44-f19ca53a404e)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 13 oktober 2011, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de arbeidsvoorwaarden.
```

### collective-agreements-act-1968 p-a3ad05756a53178d34f9bc2b (context by lk-4126323b-c74e-4de9-aa44-f19ca53a404e)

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

### collective-agreements-act-1968 p-384076158ee5caffb9ca3388 (cited by lk-4126323b-c74e-4de9-aa44-f19ca53a404e)

```text
Art. 19. De overeenkomst is bindend voor :
1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;
2. de organisaties en werkgevers die tot de overeenkomst toetreden en de werkgevers die lid van die organisaties zijn, vanaf de toetreding;
3. de werkgevers die lid worden van een gebonden organisatie, vanaf de datum van hun lidmaatschap;
4. alle werknemers van een gebonden werkgever.
```

### collective-agreements-act-1968 p-f7af872a5b2e30a00d83a99b (context by lk-4126323b-c74e-4de9-aa44-f19ca53a404e)

```text
Art. 20. Wanneer een onderneming geheel of gedeeltelijk wordt overgedragen, moet de nieuwe werkgever de overeenkomst die de vroegere werkgever bond, eerbiedigen totdat zij ophoudt uitwerking te hebben.
```

### civil-code-book-7-act-2026 p-2adfa98631eea0f9c49a610b (context by lk-466e3159-65c2-42ba-98e3-7bfc553d166a)

```text
Art. 7.2.54. Primaire sancties
Bij een conformiteitsgebrek heeft de consument in eerste instantie recht op herstelling of vervanging van het goed.
Bij een conformiteitsgebrek van een consumptiegoed of huisdier komt de keuze tussen deze sancties toe aan de consument. Voordat de onderneming de goederen in conformiteit brengt, informeert zij de consument over zijn recht om te kiezen tussen herstelling en vervanging. Bij een contract tot levering van een digitaal product komt deze keuze toe aan de onderneming.
De consument kan zich niet beroepen op deze sancties als die onmogelijk zijn of rechtsmisbruik uitmaken.
```

### civil-code-book-7-act-2026 p-471ef16c342d590e9bf8c2af (cited by lk-466e3159-65c2-42ba-98e3-7bfc553d166a)

```text
Art. 7.2.55. Primaire sancties bij een consumptiegoed of digitaal product
De herstelling of de vervanging van een consumptiegoed of digitaal product wordt verricht:
1° zonder dat de consument gehouden is de noodzakelijke kosten te dragen om het consumptiegoed of het digitale product conform te maken, met name de kosten van verzending, vervoer, werkuren of materiaal;
2° binnen een redelijke termijn vanaf de kennisname door de onderneming van het conformiteitsgebrek; en
3° zonder ernstige overlast voor de consument, rekening houdend met de aard van het consumptiegoed of het digitale product en het doel waarvoor de consument het nodig heeft.
Wanneer een herstelling of een vervanging de verwijdering vereist van het consumptiegoed dat in overeenstemming met zijn aard en doel was geïnstalleerd voordat het conformiteitsgebrek aan het licht kwam, omvat de verbintenis tot herstelling of vervanging van het consumptiegoed de verwijdering van het niet-conforme consumptiegoed en de installatie van een vervangend of hersteld consumptiegoed of het betalen van de kosten van de verwijdering en installatie.
De onderneming neemt het te vervangen consumptiegoed op haar kosten terug. De consument is niet gehouden te betalen voor het normaal gebruik of genot van het vervangen consumptiegoed in de periode voorafgaand aan de vervanging.
Tijdens de herstelling kan de onderneming, afhankelijk van de specifieke kenmerken van de desbetreffende categorie goederen, met name de noodzaak van de consument om dergelijke goederen permanent beschikbaar te hebben, aan de consument kosteloos een vervangend goed, met inbegrip van een opgeknapt goed, uitlenen.
De onderneming kan op uitdrukkelijk verzoek van de consument een opgeknapt goed verstrekken om aan zijn verbintenis tot vervanging van het goed te voldoen.
```

### civil-code-book-7-act-2026 p-f83c490f687b0bcb32f8ecca (context by lk-466e3159-65c2-42ba-98e3-7bfc553d166a)

```text
Art. 7.2.56. Primaire sancties bij een huisdier
§ 1. De herstelling, inclusief de behandeling door een dierenarts, of de vervanging van een huisdier wordt verricht:
1° zonder dat de consument de noodzakelijke kosten moet dragen om het huisdier conform te maken, met dien verstande dat de kosten die de onderneming in voorkomend geval moet dragen om het huisdier te genezen, niet meer kunnen bedragen dan:
- driehonderd procent op de schijf van de aankoopprijs van het huisdier tussen 0,01 euro en 500 euro;
- tweehonderd procent op de schijf van de aankoopprijs van het huisdier tussen 500,01 euro en 1500 euro; en
- honderd procent op de schijf van de aankoopprijs van het huisdier die meer bedraagt dan 1500 euro.
De Koning kan, bij een besluit vastgelegd na overleg in de ministerraad, deze bedragen of percentages aanpassen.
De onderneming wijst de consument zowel in het contract als bij de uitoefening van het recht op herstelling van het huisdier op deze beperking.
Deze beperking is niet van toepassing als de onderneming te kwader trouw was of als deze de door of krachtens de wet vereiste erkennings-, vergunnings-, quarantaine- of kwekerijvoorwaarden niet heeft gerespecteerd;
2° binnen een redelijke termijn na het tijdstip waarop de onderneming door de consument in kennis is gesteld van het conformiteitsgebrek, met dien verstande dat de onderneming in voorkomend geval zo snel als mogelijk de nodige maatregelen moet nemen met het oog op de behandeling van het huisdier door een dierenarts; en
3° zonder ernstige overlast voor de consument of het huisdier. De onderneming kan de herstelling als sanctie weigeren als dit manifest in strijd is met het belang van het huisdier.
§ 2. Tenzij het huisdier is overleden als gevolg van een conformiteitsgebrek, stelt de consument het huisdier bij een herstelling of vervanging onverwijld ter beschikking van de onderneming. De onderneming neemt het te vervangen huisdier op haar kosten terug. In afwijking hiervan kan de consument, indien voor de gezondheid van het huisdier een onmiddellijke behandeling door een dierenarts redelijkerwijze noodzakelijk is, het huisdier voor genezing aanbieden aan een dierenarts naar zijn keuze. In voorkomend geval heeft de consument recht op een schadevergoeding ten belope van de kosten die de onderneming redelijkerwijze zelf had moeten dragen met het oog op de genezing van het huisdier indien het huisdier bij hem zou zijn aangeboden. Het komt aan de onderneming toe om, in voorkomend geval, de onredelijke aard van de ingeroepen kosten aan te tonen.
De beperking en de uitzondering van de kosten voor genezing uit paragraaf 1 zijn onverkort van toepassing. De consument die zich op het recht op behandeling door een eigen dierenarts wenst te beroepen, maakt aannemelijk dat voor de gezondheid van het huisdier een onmiddellijke behandeling door een dierenarts redelijkerwijze noodzakelijk was. Hij stelt de onderneming onverwijld op de hoogte van de behandeling door de dierenarts. Op vraag van de onderneming, bezorgt de consument de relevante bewijsstukken die de gemaakte kosten staven.
De consument is niet gehouden om te betalen voor het normaal gebruik of genot van het vervangen huisdier tijdens de periode die aan de vervanging voorafgaat.
§ 3. De vervanging van een huisdier verleent de consument een nieuwe conformiteitsgarantie op het nieuwe huisdier.
```

### procurement-execution-rules-2013 p-5e6464ec498059f16dc1e739 (context by lk-5fc145fc-68ec-4a5f-b3f9-d481af35f95f)

```text
Art. 83.§ 1. Een dagboek van de werken, opgemaakt in de door de [2 aanbesteder]2 aanvaarde vorm en door de aannemer geleverd, wordt op elke bouwplaats door de [2 aanbesteder]2 en uitsluitend door haar bijgehouden. Zij tekent er dagelijks onder meer de onderstaande inlichtingen in op :
1° de aanduiding van de weersomstandigheden, de werkonderbrekingen wegens ongunstige weersomstandigheden, de werkuren, het aantal en de hoedanigheid van de op de bouwplaats tewerkgestelde arbeiders, de aangevoerde materialen, het gebruikte materieel, het materieel buiten dienst, de ter plaatse gedane proeven, de verstuurde monsters, de onvoorziene omstandigheden, alsmede de louter toevallige en minder belangrijke bevelen aan de aannemer;
2° de gedetailleerde notities van alle op de bouwplaats controleerbare elementen, die nuttig zijn voor het berekenen van de aan de aannemer te verrichten betalingen, zoals uitgevoerde werken, uitgevoerde hoeveelheden, aangevoerde producten die in rekening mogen worden gebracht. Deze gedetailleerde notities maken integraal deel uit van het dagboek van de werken, maar kunnen in voorkomend geval in bijlagen van het dagboek worden opgetekend;
3° in voorkomend geval, de gegevens en opmerkingen die overeenstemmen met de inhoud van het coördinatiedagboek als bedoeld in de regelgeving betreffende de tijdelijke of mobiele bouwplaatsen.
§ 2. Onverminderd de eventuele verplichtingen inzake het bijhouden van het coördinatiedagboek, staat het de [2 aanbesteder]2 vrij geen dagboek van de werken of een gedeelte ervan bij te houden. In dat geval vermeldt zij dat in de opdrachtdocumenten.
Evenwel dienen de gedetailleerde notities steeds te worden bijgehouden ingeval van opdrachten tegen andere dan globale prijzen.
§ 3. De inlichtingen vermeld in het dagboek van de werken en in de gedetailleerde notities zijn afkomstig van de [2 aanbesteder]2, de aannemer en, in voorkomend geval, van de coördinator inzake veiligheid en gezondheid. Op verzoek van de aanbestedende overheid verstrekt de aannemer alle nuttige inlichtingen voor het regelmatig bijhouden van het dagboek van de werken.
De vermeldingen in het dagboek van de werken en in de gedetailleerde notities worden ondertekend door de [2 aanbesteder]2 en medeondertekend door de aannemer of zijn vertegenwoordiger, alsook, in voorkomend geval, door de coördinator inzake veiligheid en gezondheid.
§ 4. Indien hierover onenigheid is, maakt de aannemer bij [3 aangetekende zending of bij elektronische zending die op vergelijkbare wijze de exacte datum van de verzending waarborgt]3, verzonden binnen de vijftien dagen na de betwiste vermelding of gedetailleerde notities, zijn opmerkingen aan de [2 aanbesteder]2 bekend. Hij formuleert zijn opmerkingen op duidelijke en omstandige wijze.
Indien hij zijn opmerkingen niet mededeelt op de wijze en binnen de termijn zoals hierboven beschreven, wordt de aannemer geacht akkoord te gaan met de vermeldingen in het dagboek van de werken en in de gedetailleerde notities.
Wanneer deze opmerkingen niet als gegrond worden beschouwd, wordt de aannemer hierover per [3 aangetekende zending of bij elektronische zending die op vergelijkbare wijze de exacte datum van de verzending waarborgt]3 ingelicht.
----------
(1)<KB 2014-05-22/03, art. 3, 003; Inwerkingtreding : 09-06-2014; zie ook KB 2014-05-22/03, art. 21>
(2)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
(3)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
Aansprakelijkheid van de aannemer
```

### procurement-execution-rules-2013 p-53eb6b234052217936e49e2a (cited by lk-5fc145fc-68ec-4a5f-b3f9-d481af35f95f)

```text
Art. 84. § 1. De aannemer is aansprakelijk voor alle werken die door hem of door zijn onderaannemers zijn uitgevoerd tot de definitieve oplevering van het geheel van de werken.
Gedurende de waarborgtermijn moet de aannemer, naargelang de vereisten, aan het bouwwerk al de nodige werken en herstellingen uitvoeren om het in goede staat of in goede werking te houden.
Na de voorlopige oplevering is de aannemer evenwel niet aansprakelijk voor de schade waarvan de schuld niet bij hem ligt.
§ 2. Vanaf de voorlopige oplevering en onverminderd de bepalingen van paragraaf 1 betreffende zijn verplichtingen gedurende de waarborgtermijn, is de aannemer aansprakelijk voor de stevigheid van het bouwwerk en voor de goede uitvoering van de werken, overeenkomstig de artikelen 1792 en 2270 van het Burgerlijk Wetboek.
Middelen van optreden
Vermoeden van bedrog of slecht werk
```

### procurement-execution-rules-2013 p-34e0145a00c17725cb55a2f9 (context by lk-5fc145fc-68ec-4a5f-b3f9-d481af35f95f)

```text
Art. 85.Wordt bedrog of slecht werk vermoed, dan kan de aannemer verplicht worden het uitgevoerde werk geheel of gedeeltelijk te slopen en te herbouwen. De kosten van sloping en herbouw komen, naargelang het vermoeden bewaarheid wordt of niet voor rekening van de aannemer of voor de [1 aanbesteder]1.
----------
(1)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
Vertragingsboetes
```

### procurement-execution-rules-2013 p-ff7b03ef762392d0bfadf8bd (context by lk-5fc145fc-68ec-4a5f-b3f9-d481af35f95f)

```text
Art. 86. § 1. De vertragingsboetes worden berekend op grond van de formule :
R = 0,45 x ((M x n2) / N2)
waarin :
R = het bedrag van de toe te passen boete;
M = het oorspronkelijke opdrachtbedrag;
N = het aantal werkdagen vastgesteld voor de uitvoering bij de aanvang van de opdracht;
n = het aantal dagen vertraging.
Indien de factor M evenwel niet meer bedraagt dan vijfenzeventig duizend euro terwijl N niet groter is dan honderd en vijftig dagen, wordt de noemer N2 door 150 x N vervangen.
§ 2. Indien de uitvoeringstermijn een gunningscriterium van de opdracht vormt, wordt de berekeningswijze van de vertragingsboetes vastgesteld in de opdrachtdocumenten. Zo niet is de formule van paragraaf 1 van toepassing.
§ 3. Wanneer de uitvoeringstermijn niet in werkdagen is uitgedrukt, wordt het getal N in de formule conventioneel verkregen door het aantal dagen van de uitvoeringstermijn te vermenigvuldigen met 0,7. In het verkregen product wordt naar beneden afgerond.
§ 4. Wanneer de opdracht uit verschillende delen of fasen bestaat, ieder met een eigen uitvoeringstermijn N en een eigen bedrag M, wordt voor de toepassing van de boeten elk van de onderdelen met een afzonderlijke opdracht gelijkgesteld.
§ 5. Indien de opdracht niet uit delen of fasen in de zin van paragraaf 4 bestaat, doch de opdrachtdocumenten gedeeltelijke uitvoeringstermijnen bepalen zonder dat deze daarom ook bindend zijn, moeten deze termijnen als louter indicatief worden beschouwd voor de uitvoering van de opdracht en wordt voor de toepassing van de boetes alleen de eindtermijn in aanmerking genomen. Indien de opdrachtdocumenten daarentegen vermelden dat de gedeeltelijke uitvoeringstermijnen dwingend zijn, dan wordt het niet in acht nemen ervan bestraft door speciale in die documenten daartoe voorziene boetes of indien geen dergelijke bepaling voorkomt, door boetes die volgens de in de paragrafen 1 en 2 bedoelde formule zijn berekend en waarin de factoren M en N op de gehele opdracht betrekking hebben. De hoogste boete voor elke gedeeltelijke uitvoeringstermijn van P werkdagen bedraagt evenwel :
(M / 20) x (P / N)
Indien een gedeeltelijke uitvoeringstermijn niet in werkdagen is uitgedrukt, wordt paragraaf 3 toegepast.
§ 6. Het totaalbedrag van de vertragingsboetes dat op een opdracht wordt toegepast, mag niet hoger zijn dan vijf procent van het bedrag M, zoals bepaald in paragraaf 1. Wanneer de uitvoeringstermijn een gunningscriterium van de opdracht vormt, kunnen de opdrachtdocumenten het bovengenoemde percentage verhogen tot maximum tien procent. Dit percentage wordt vastgesteld in verhouding tot de relatieve belangrijkheid van het gunningscriterium betreffende de uitvoeringstermijn.
De boetes waarvan het totaal geen vijfenzeventig euro per opdracht bereikt, worden niet aangerekend.
Ambtshalve maatregelen
```

### procurement-execution-rules-2013 p-bf355b96ce2626d94c21c835 (cited by lk-5fc145fc-68ec-4a5f-b3f9-d481af35f95f)

```text
Art. 87.§ 1. Wanneer wordt vastgesteld dat de aannemer in gebreke is gebleven vóór het aanvangsbevel van de werken is afgeleverd, staat het uitblijven van dit bevel de toepassing van ambtshalve maatregelen niet in de weg.
Ingeval de werken reeds aangevat zijn, legt de in gebreke gebleven aannemer zijn werken stil vanaf de dag die hem wordt aangeduid. Alle werken die daarna wordt uitgevoerd, blijven kosteloos verworven door de aanbestedende overheid.
Nadat de aannemer hiervoor wordt opgeroepen, wordt de staat van de werken, het materieel en de materialen die op de bouwplaats zijn aangevoerd, opgemaakt.
De [2 aanbesteder]2 kan overgaan tot elke bouw of sloping of tot het nemen van elke andere maatregel die zij voor het behoud en de goede uitvoering van de werken nodig acht.
Behalve bij verbreking van de opdracht, is de [2 aanbesteder]2 gerechtigd, tegen vergoeding, van het materieel en de materialen van de aannemer waarvan zij hem de lijst bezorgt, gebruik te maken om de opdracht voort te zetten of te doen voortzetten.
De aannemer is verplicht binnen de kortst mogelijke tijd zijn materieel en materialen welke de [2 aanbesteder]2 niet wenst te behouden, van de bouwplaats te verwijderen.
De aannemer mag de voor zijn rekening verrichte werken volgen, evenwel zonder de uitvoering van de bevelen van de [2 aanbesteder]2 te hinderen.
De berichten betreffende de plaats en datum voor de oplevering van het voor zijn rekening uitgevoerde bouwwerk, worden aan de in gebreke gebleven aannemer betekend, hetzij bij [3 aangetekende zending of bij elektronische zending die op vergelijkbare wijze de exacte datum van de verzending waarborgt]3, hetzij via een schriftelijk stuk waarvan de aannemer de ontvangst bevestigt.
§ 2. Ingeval de maatregelen bedoeld in artikel 47, § 2, eerste lid, 2° en 3°, worden toegepast, worden de vertragingsboetes voor hun maximum bedrag opgelegd, overeenkomstig artikel 86, § 6.
Buiten het bedrag van de straffen, de boetes wegens laattijdige uitvoering en de slopingskosten, vallen de extra kosten ingevolge de nieuwe wijze van uitvoering ten laste van de in gebreke gebleven aannemer.
De voornoemde extra kosten maken het positief verschil uit tussen, enerzijds, het bedrag van de van ambtswege uitgevoerde werken desgevallend verhoogd met de belasting op de toegevoegde waarde en, anderzijds, het bedrag desgevallend verhoogd met de belasting op de toegevoegde waarde dat door de in gebreke gebleven aannemer voor die werken zou zijn aangerekend. Indien dat verschil negatief uitvalt, blijft het verworven door de [2 aanbesteder]2.
Komen niet in aanmerking voor de berekening van de extra kosten voor de werken voor rekening van de in gebreke gebleven aannemer :
1° binnen de perken van artikel 80, § 1, de werken in meer of in min die van ambtswege door de [2 aanbesteder]2 werden bevolen na kennisgeving van de beslissing tot het nemen van maatregelen van ambtswege;
2° [4 de prijsherzieningen bedoeld in artikel 38/7, § 1;]4
3° de nieuwe eenheidsprijzen overeengekomen met de aannemer belast met de uitvoering van de opdracht voor rekening, bij toepassing van artikel 80, § 2, en 81.
Vallen eveneens voor rekening van de in gebreke gebleven aannemer, de kosten van het voor rekening aangaan van de nieuwe opdracht of opdrachten. Ongeacht de voor de opdracht of opdrachten gebruikte gunningswijze, worden deze kosten op één percent van de oorspronkelijke aannemingssom van deze opdracht of opdrachten aangerekend, zonder vijftien duizend euro te overschrijden.
§ 3. Wanneer de aannemer gedurende de waarborgtermijn zijn verplichtingen overeenkomstig artikel 84, § 1, niet nakomt, kan de [2 aanbesteder]2, na ingebrekestelling bij proces-verbaal overeenkomstig artikel 44, § 2, de herstellings- en verbouwingswerken voor rekening van de in gebreke gestelde aannemer uitvoeren of doen uitvoeren.
Hetzelfde geldt wanneer de aannemer bij het verstrijken van de waarborgtermijn zijn verplichtingen overeenkomstig artikel 84, § 2, niet nakomt.
----------
(1)<KB 2014-05-22/03, art. 3, 003; Inwerkingtreding : 09-06-2014; zie ook KB 2014-05-22/03, art. 21>
```

### procurement-execution-rules-2013 p-8d82c9f6a3a69ce72bbd158e (context by lk-5fc145fc-68ec-4a5f-b3f9-d481af35f95f)

```text
(2)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
(3)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
(4)<KB 2017-06-22/01, art. 41, 004; Inwerkingtreding : 30-06-2017>
Inhoudingen voor niet betaalde lonen, sociale lasten en belastingen die zijn verschuldigd
```

### procurement-execution-rules-2013 p-2243daaf7e88c9c65cd0a3bc (context by lk-5fc145fc-68ec-4a5f-b3f9-d481af35f95f)

```text
Art. 4.Overeenkomstig [1 artikel 167 van de wet]1 en artikel 44 van de wet defensie en veiligheid zijn de in dit besluit vermelde termijnen in dagen te begrijpen als termijnen in kalenderdagen, behoudens wanneer een termijn uitdrukkelijk in werkdagen is bepaald.
----------
(1)<KB 2017-06-22/01, art. 5, 004; Inwerkingtreding : 30-06-2017>
Toepassingsgebied
```

### procurement-execution-rules-2013 p-13520a31e0b7068cdf33235a (cited by lk-5fc145fc-68ec-4a5f-b3f9-d481af35f95f)

```text
Art. 5.[1 Dit besluit regelt de uitvoering van de opdrachten die onder het toepassings gebied van titels 2 en 3 van de wet en van titel 2 van de wet defensie en veiligheid vallen.
Onverminderd artikel 6, § 5, is dit besluit niet toepasselijk op de opdrachten waarvan het geraamd bedrag het bedrag van 30.000 euro niet bereikt.]1
----------
(1)<KB 2017-06-22/01, art. 6, 004; Inwerkingtreding : 30-06-2017>
```

### procurement-execution-rules-2013 p-f883e0991051e43ee029f500 (cited by lk-5fc145fc-68ec-4a5f-b3f9-d481af35f95f)

```text
Art. 6.[1 § 1. Onverminderd de paragrafen 2 tot 4 is dit besluit, ongeacht het geraamde bedrag van de opdracht, niet toepasselijk op:
1° de opdrachten voor leveringen geplaatst bij onderhandelings procedure zonder voorafgaande bekendmaking of bij onderhandelingsprocedure zonder voorafgaande oproep tot mededinging overeenkomstig de artikelen 42, § 1, 3° en 4°, c), en 124, § 1, 9° tot 11°, van de wet en artikel 25, 3°, b) en c), van de wet defensie en veiligheid ;
2° de opdrachten voor verzekeringsdiensten, bankdiensten en diensten in verband met beleggingen van financiële instellingen die vallen onder de CPV-codes 66100000-1 tot en met 66720000-3 alsook de diensten van financiële instellingen van categorie 12 van bijlage 1 van de wet defensie en veiligheid;
3° de opdrachten inzake gezondheids- en sociale diensten van categorie 25 van bijlage 2 van de wet defensie en veiligheid;
4° de in bijlage III bij de wet bedoelde sociale diensten en andere specifieke diensten, met uitzondering van deze die zijn opgenomen in de voormelde bijlage onder de omschrijvingen "Hotels en restaurants" en "Juridische dienstverlening, voor zover niet uitgesloten op grond van artikel 28, § 1, eerste lid, 4° of 108, § 1, eerste lid, 2°, samen gelezen met artikel 28, § 1, eerste lid, 4° ";
5° de samengevoegde opdrachten van aanbestedende overheden van meerdere landen;
6° de opdrachten die betrekking hebben op de oprichting en de werking van een gemengde vennootschap met het oog op de uitvoering van een opdracht;
7° de opdrachten die onder het toepassingsgebied van titel 3 van de wet vallen en worden geplaatst ofwel door personen die genieten van bijzondere of alleenrechten, ofwel door overheidsbedrijven voor opdrachten die geen betrekking hebben op hun taken van openbare dienst in de zin van een wet, een decreet of een ordonnantie;
8° de opdrachten tot aanstelling van een bedrijfsrevisor.
§ 2. Op de in paragraaf 1, 1° tot 6°, bedoelde opdrachten, zijn de artikelen 1 tot 9, 67, 69, 95, 120, 127, 156 en 160 van toepassing.
Op de in het eerste lid bedoelde opdrachten, alsook op de in paragraaf 1, 7° en 8°, bedoelde opdrachten, zijn de artikelen 12, § 4, 12/1, 37 tot 38/6, 38/19, 62, eerste lid, 1°, en tweede lid, alsook artikel 62/1, van toepassing.
§ 3. Dit besluit is van toepassing op de in bijlage III bij de wet bedoelde juridische diensten met CPV-code 79100000-5 tot en met 79140000-7 en 75231100-5, voor zover het geen diensten betreft als bedoeld in het tweede lid.
Dit besluit is niet toepasselijk op de in artikel 28, § 1, eerste lid, 4°, a) en b), van de wet bedoelde opdrachten tot aanstelling van een advocaat in het kader van een vertegenwoordiging in rechte of ter voorbereiding van een procedure in rechte. Hetzelfde geldt voor de in artikel 28, § 1, eerste lid, 4°, c) tot e), van de wet bedoelde juridische diensten.
§ 4. Ongeacht het geraamde opdrachtbedrag zijn op de opdrachten geplaatst door de overheidsbedrijven en die ressorteren onder het toepassingsgebied van titel 3 van de wet en van titel 2 van de wet defensie en veiligheid, de artikelen 9, §§ 2 en 3, 69, 95, 127 en 160 van dit besluit niet toepasselijk.
§ 5. De bepalingen die krachtens dit besluit niet verplicht toepasselijk zijn, kunnen door de opdrachtdocumenten toepasselijk worden gemaakt op een bepaalde opdracht.]1
----------
(1)<KB 2017-06-22/01, art. 6, 004; Inwerkingtreding : 30-06-2017>
```

### procurement-execution-rules-2013 p-4444dc1806b41c544e15e9f6 (context by lk-5fc145fc-68ec-4a5f-b3f9-d481af35f95f)

```text
Art. 7.[1 Dit hoofdstuk en de artikelen 12, § 4, 37 tot 38/19 en 61 tot 63 zijn toepasselijk op de raamovereenkomst.
Wat de opdrachten betreft die op basis van de raamovereenkomst worden geplaatst, zijn alle bepalingen toepasselijk, onverminderd het bepaalde in de artikelen 5 en 6 en behoudens andersluidende bepaling in de opdrachtdocumenten. Voor de bedoelde opdrachten mag evenwel niet worden afgeweken van de bepalingen van de artikelen 9, §§ 2 en 3, 12/1, 37 tot 38/6, 38/8, 38/9, § 4, 38/10, § 4, 38/11 tot 38/19, 62, eerste lid, 1° en tweede lid, 62/1 en 69.]1
----------
(1)<KB 2017-06-22/01, art. 7, 004; Inwerkingtreding : 30-06-2017>
```

### procurement-execution-rules-2013 p-5c2d4a798845aba6825096cd (context by lk-5fc145fc-68ec-4a5f-b3f9-d481af35f95f)

```text
Art. 9.§ 1. [3 Voor zover ze toepasselijk zijn, overeenkomstig de artikelen 5, 6, §§ 1 tot 3, en artikel 7, mag niet worden afgeweken van de bepalingen van :
1° hoofdstuk 1;
2° de artikelen 12/1, 12/3, 37 tot 38/6, 38/19, 62, 62/1, 67, 69 en 78/1;
3° de artikelen 38/8, 38/9, § 4, 38/10, § 4, 38/11 tot 38/18.
Het eerste lid, 3°, is evenwel niet van toepassing is op de in paragraaf 4, derde lid, bedoelde opdrachten.]3
§ 2. [5 Tenzij wat de in paragraaf 3/1 bedoelde afwijkingsmogelijkheden betreft, mag in de opdrachtdocumenten niet worden afgeweken van de in de artikelen 95, §§ 3 en 4, 127 en 160 bedoelde termijn. Elke andersluidende bepaling wordt voor niet geschreven gehouden. Onverminderd de paragrafen 1 en 4 is het onderhavige lid echter niet toepasselijk mits voldaan is aan elk van de volgende voorwaarden:
1° de opdrachtdocumenten voorzien uitdrukkelijk in een langere behandelingstermijn;
2° deze afwijking is objectief gerechtvaardigd op grond van de bijzondere aard of eigenschappen van de opdracht;
3° de behandelingstermijn is in geen geval langer dan zestig dagen;
4° deze verlenging behelst jegens de opdrachtnemer geen kennelijke onbillijkheid als bedoeld in paragraaf 3.]5
§ 3. [5 Een contractuele bepaling of een praktijk die jegens de opdrachtnemer een kennelijke onbillijkheid behelst, zal met betrekking tot de behandelingsdatum of -termijn, de intrestvoet voor betalingsachterstand of de vergoeding van invorderingskosten voor niet geschreven worden gehouden.
Bij de beoordeling van de vraag of een contractuele bepaling of een praktijk jegens de opdrachtnemer een kennelijke onbillijkheid behelst, worden alle omstandigheden in aanmerking genomen, inzonderheid:
1° elke aanmerkelijke afwijking van de goede handelspraktijken die in strijd is met de goede trouw en de eerlijke behandeling;
2° de aard van de werken, leveringen of diensten;
3° de vraag of de aanbesteder objectieve redenen heeft om af te wijken van de in de artikelen 95, §§ 3 en 4, 127 en 160 bedoelde behandelingstermijn.
Voor de toepassing van deze paragraaf:
1° worden als kennelijk onbillijk beschouwd, contractuele bedingen en praktijken die de betaling van intrest voor betalingsachterstand uitsluiten;
2° worden als vermoedelijk kennelijk onbillijk beschouwd, contractuele bedingen en praktijken die een vergoeding van invorderingskosten uitsluiten.]5
[5 § 3/1. Voor overheidsopdrachten geplaatst door aanbesteders die gezondheidszorg verstrekken en die specifiek voor dat doel zijn erkend, zij het enkel voor opdrachten in verband met die specifieke activiteit, mag de aanbesteder, via een bepaling in die zin in de opdrachtdocumenten, afwijken van de in de artikelen 95, §§ 3 en 4, 127 of 160 bedoelde termijnen en voorzien dat gewerkt wordt met een afzonderlijke verificatietermijn van maximaal dertig dagen en een afzonderlijke betalingstermijn van zestig dagen, waarbij deze laatste termijn slechts ingaat vanaf de datum van beëindiging van de verificatie, voor zover de aanbesteder over de regelmatig opgemaakte factuur en de andere vereiste documenten beschikt. In dat geval wordt door de aanbesteder in de opdrachtdocumenten de looptijd van de verificatietermijn bepaald, die dertig niet mag overschrijden.
Er mag slechts gebruik gemaakt worden van de in het eerste lid bedoelde afwijkingsmogelijkheid, voor zover in de opdrachtdocumenten daadwerkelijk voorzien wordt in een procedure voor verificatie. De in het eerste lid bedoelde verificatietermijn mag daarenboven niet louter worden aangewend om tot een langere globale betalingstermijn te komen.
```

### procurement-execution-rules-2013 p-35bfbb6cc2a21ad20599fa07 (cited by lk-5fc145fc-68ec-4a5f-b3f9-d481af35f95f)

```text
Indien de aanbesteder gebruik maakt van de in het eerste lid bedoelde afwijkingsmogelijkheid voor een opdracht voor werken, gaat de verificatietermijn in vanaf de datum van ontvangst door de aanbesteder van de schuldvordering en de gedetailleerde staat van de gerealiseerde werken als bedoeld in artikel 95, § 1. Indien de aanbesteder gebruik maakt van de in het eerste lid bedoelde afwijkingsmogelijkheid voor een opdracht voor leveringen, gaat de verificatietermijn in vanaf de levering die wordt vastgesteld overeenkomstig artikel 120. Indien de aanbesteder gebruik maakt van de in het eerste lid bedoelde afwijkingsmogelijkheid voor een opdracht voor diensten, gaat de verificatietermijn in vanaf de datum van de volledige of gedeeltelijke beëindiging van de diensten die wordt vastgesteld overeenkomstig de bepalingen van de opdrachtdocumenten.
Indien toepassing wordt gemaakt van voornoemde afwijkingsmogelijkheid, wordt in geval van overschrijding van de toepasselijke verificatietermijn, de betalingstermijn verminderd naar rato van het aantal dagen overschrijding van de verificatietermijn. Omgekeerd wordt de betalingstermijn geschorst naar rato van het aantal dagen:
1° overschrijding van de termijn waarover de opdrachtnemer beschikt om zijn factuur in te dienen;
2° dat nodig is om het antwoord van de opdrachtnemer te ontvangen, wanneer de aanbesteder hem, in het kader van de hoofdelijke aansprakelijkheid, moet ondervragen over het werkelijke bedrag van zijn sociale of fiscale schuld als bedoeld in artikel 30bis, § 4, en 30ter, § 4, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, alsook in artikel 55 van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen.]5
§ 4. [3 Er mag slechts worden afgeweken van de andere verplichte bepalingen dan die bedoeld in de paragrafen 2 en 3 van dit artikel in behoorlijk verantwoorde gevallen, voor zover de bijzondere eisen van de opdracht dit noodzakelijk maken. Van de artikelen 38/7, 38/9, §§ 1 tot 3 en 38/10, §§ 1 tot 3 kan echter afgeweken worden in behoorlijk verantwoorde gevallen zonder dat het noodzakelijk karakter van de afwijking moet worden aangetoond.
De motiveringen van de afwijkingen moeten niet opgenomen worden in het bestek. De afwijkingen op de artikelen 10, 12, 13, 18, 25 tot 30, 38/9, §§ 1 tot 3, 38/10, §§ 1 tot 3, 44 tot 61, 66, 68, 70 tot 73, 78, 79 tot 81, 84, 86, 96, 121, 123, 151 en 154 worden echter wel uitdrukkelijk gemotiveerd in het bestek. Indien deze motivering ontbreekt, wordt de afwijking voor niet geschreven gehouden. Deze sanctionering geldt niet in onderstaande gevallen :
1° in geval van een door de partijen ondertekende overeenkomst;
2° [4 ...]4
Het eerste en tweede lid zijn niet van toepassing op de opdrachten die zowel betrekking hebben op de financiering, het ontwerp en op de uitvoering van werken en, in voorkomend geval, op elke dienstverlening in dat verband. Voor deze opdrachten mag afgeweken worden van de andere verplichte bepalingen dan die bedoeld in de paragrafen 2 en 3, mits naleving van het vierde lid.
De lijst van de bepalingen waarvan wordt afgeweken, wordt voor alle opdrachten uitdrukkelijk vooraan in het bestek vermeld.]3
----------
(1)<KB 2014-05-22/03, art. 5, 003; Inwerkingtreding : 09-06-2014; zie ook KB 2014-05-22/03, art. 21>
(2)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
(3)<KB 2017-06-22/01, art. 9, 004; Inwerkingtreding : 30-06-2017>
(4)<KB 2018-04-15/01, art. 7, 005; Inwerkingtreding : 28-04-2018>
(5)<KB 2024-08-12/15, art. 3, 008; Inwerkingtreding : 01-01-2025>
HOOFDSTUK 2. - Gemeenschappelijke bepalingen opdrachten voor werken, leveringen en diensten
Afdeling 1. - Algemeen kader
Gebruik elektronische middelen
```

### procurement-execution-rules-2013 p-d080b59fa98c13d2ec0983d5 (context by lk-5fc145fc-68ec-4a5f-b3f9-d481af35f95f)

```text
Art. 10.Ongeacht of elektronische middelen worden gebruikt of niet, vindt de mededeling, uitwisseling en opslag van informatie op zodanige wijze plaats dat de integriteit en de vertrouwelijkheid van de gegevens wordt gewaarborgd.
Elk schriftelijk stuk dat met elektronische middelen werd opgesteld en dat in de ontvangen versie een macro, computervirus of andere schadelijke instructie vertoont, kan in een veiligheidsarchief worden opgenomen. Voor zover technisch noodzakelijk, kan dit stuk als niet ontvangen worden beschouwd en wordt de afzender daarvan onmiddellijk op de hoogte gebracht.
De [1 aanbesteder]1 kan het gebruik van elektronische middelen toestaan [2 middelen toestaan]2 voor het uitwisselen van schriftelijke stukken. [2 ...]2
----------
(1)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
(2)<KB 2017-06-22/01, art. 10, 004; Inwerkingtreding : 30-06-2017>
Leidend ambtenaar
```

### civil-code-book-7-act-2026 p-e0aa97535dcff3ab9446455a (context by lk-5fc145fc-68ec-4a5f-b3f9-d481af35f95f)

```text
20° de artikelen 1719 tot 1728;
21° artikel 1728bis, ingevoegd bij de wet van 29 december 1983 en laatstelijk gewijzigd bij de wet van 13 april 1997;
22° artikel 1728ter, ingevoegd bij de wet van 29 december 1983;
23° artikel 1728quater, ingevoegd bij de wet van 29 december 1983;
24° artikel 1729;
25° artikel 1730, vervangen bij de wet van 29 december 1983 en gewijzigd bij de wet van 25 april 2007;
26° artikel 1731, vervangen bij de wet van 29 december 1983;
27° artikel 1732;
28° artikel 1733, vervangen bij de wet van 20 februari 1991;
29° artikel 1735;
30° artikel 1736, vervangen bij de wet van 20 februari 1991;
31° artikel 1737;
32° artikel 1738, vervangen bij de wet van 20 februari 1991;
33° artikel 1739;
34° artikel 1740, vervangen bij de wet van 20 februari 1991;
35° artikel 1741;
36° artikel 1742, gewijzigd bij de wet van 4 november 1969 en de wet van 20 februari 1991;
37° artikel 1743, gewijzigd bij de wet van 20 februari 1991;
38° artikel 1744;
39° artikel 1745, gewijzigd bij de wet van 20 februari 1991;
```

### civil-code-book-7-act-2026 p-d281bc665e87b0d940f4d2a4 (cited by lk-5fc145fc-68ec-4a5f-b3f9-d481af35f95f)

```text
40° artikel 1747;
41° artikel 1748, gewijzigd bij de wet van 7 maart 1929, de wet van 4 november 1969, en de wet van 20 februari 1991;
42° de artikelen 1749 tot 1752;
43° de artikel 1754 tot 1757;
44° artikel 1758, gewijzigd bij de wet van 20 februari 1991;
45° artikel 1760;
46° artikel 1762bis, ingevoegd bij de wet van 30 mei 1931;
47° de artikelen 1779 en 1780;
48° de artikelen 1787 tot 1797;
49° artikel 1798, vervangen bij de wet van 19 februari 1990 en gewijzigd bij de wet van 11 juli 2013;
50° artikel 1799;
51° de artikelen 1874 tot 1891;
52° artikel 1894;
53° de artikelen 1914 tot 1922;
54° artikel 1923, gewijzigd bij de wet van 10 december 1990 en het koninklijk besluit van 20 juli 2000;
55° artikel 1924, gewijzigd bij de wet van 10 december 1990 en het koninklijk besluit van 20 juli 2000;
56° de artikelen 1925 tot 1938;
57° artikel 1939, gewijzigd bij de wet van 15 december 1949;
58° artikel 1940, vervangen bij de wet van 13 februari 2003;
59° artikel 1941, gewijzigd bij de wet van 13 februari 2003;
```

### civil-code-book-7-act-2026 p-2c26db7cc75caf9bf69ed9e2 (context by lk-5fc145fc-68ec-4a5f-b3f9-d481af35f95f)

```text
60° de artikelen 1942 tot 1949;
61° artikel 1950, gewijzigd bij de wetten van 20 maart 1948 en 10 december 1990 en het koninklijk besluit van 20 juli 2000;
62° artikel 1951;
63° de artikelen 1952 tot 1954, vervangen bij de wet van 4 juli 1972;
64° de artikelen 1954bis tot 1954quater, ingevoegd bij de wet van 4 juli 1972;
65° de artikelen 1955 tot 1963;
66° artikel 1964, gewijzigd bij de wet van 8 mei 2019;
67° artikel 1965;
68° artikel 1966, gewijzigd bij de wet van 10 januari 2010;
69° de artikelen 1967 tot 1981;
70° de artikelen 1983 en 1984;
71° artikel 1984bis, ingevoegd bij de wet van 15 mei 2024;
72° de artikelen 1985 tot 1989;
73° artikel 1990, vervangen bij de wet van 14 juli 1976;
74° de artikelen 1991 tot 2002;
75° artikel 2003, gewijzigd bij de wet van 15 december 1949, de wet van 17 maart 2013, de wet van 25 april 2014 en de wet van 21 december 2018;
76° artikel 2004;
77° artikel 2005, gewijzigd bij de wet van 25 april 2014;
78° de artikelen 2006 tot 2010;
79° artikel 2044;
```

### civil-code-book-7-act-2026 p-1477e804e70ba716e80208d2 (cited by lk-5fc145fc-68ec-4a5f-b3f9-d481af35f95f)

```text
80° artikel 2045, laatstelijk gewijzigd bij de wet van 17 maart 2013;
81° de artikelen 2046 tot 2058;
82° artikel 2270;
83° artikel 2273.
Afdeling 2. - Opheffing van de wet van 25 augustus 1885 die de wetgeving betreffende de koopvernietigende gebreken herziet
```

### civil-code-book-7-act-2026 p-4e0b07968594dcc79e269c00 (context by lk-5fc145fc-68ec-4a5f-b3f9-d481af35f95f)

```text
Art. 46. De wet van 25 augustus 1885 die de wetgeving betreffende de koopvernietigende gebreken herziet wordt opgeheven.
Afdeling 3. - Opheffing in het Gerechtelijk Wetboek
```

### civil-code-book-7-act-2026 p-5d7861071eca0259415835fd (context by lk-5fc145fc-68ec-4a5f-b3f9-d481af35f95f)

```text
Art. 43. In artikel 16, § 1, 15° en 17°, van de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen gecoördineerd op 14 juli 1994 wordt het woord "2044" telkens vervangen door het woord "7.7.9".
Afdeling 11. - Verwijzingen
```

### civil-code-book-7-act-2026 p-70a9addc495eb6389eccae37 (cited by lk-5fc145fc-68ec-4a5f-b3f9-d481af35f95f)

```text
Art. 44. De Koning is bevoegd om elke wettelijke bepaling te wijzigen om de verwijzing naar een bepaling van het oud Burgerlijk Wetboek te vervangen door de overeenkomstige bepalingen van het Burgerlijk Wetboek.
HOOFDSTUK 4. - Opheffingsbepalingen
Afdeling 1. - Opheffingen in het oud Burgerlijk Wetboek
```

### civil-code-book-7-act-2026 p-231f8eb57d4d9d76bf27b425 (context by lk-5fc145fc-68ec-4a5f-b3f9-d481af35f95f)

```text
Art. 45. In het oud Burgerlijk Wetboek worden de volgende artikelen opgeheven:
1° de artikelen 1582 tot 1594;
2° artikel 1596;
3° artikel 1597, gewijzigd bij de wetten van 5 juli 1963 en van 17 juni 2008;
4° de artikelen 1598 tot 1603;
5° artikel 1604, gewijzigd bij de wet van 1 september 2004;
6° de artikelen 1605 tot 1649;
7° de artikelen 1649bis tot 1649octies, ingevoegd bij de wet van 1 september 2004 en laatstelijk gewijzigd bij de wet van 21 februari 2024;
8° artikel 1649nonies, ingevoegd bij de wet van 20 maart 2022;
9° de artikelen 1650 tot 1675;
10° artikel 1676, gewijzigd bij de wetten van 13 februari 2003, 9 mei 2007 en 17 maart 2013;
11° de artikelen 1677 tot 1687;
12° artikel 1688, gewijzigd bij de wetten van 15 december 1949 en van 5 mei 2014;
13° de artikelen 1701/1 tot 1701/19, ingevoegd bij de wet van 20 maart 2022;
14° de artikelen 1702 tot 1713;
15° artikel 1714, gewijzigd bij de wet van 20 februari 1991, de wet van 25 april 2007 en de wet van 21 december 2013;
16° artikel 1714bis, ingevoegd bij de wet van 25 april 2007;
17° artikel 1715, gewijzigd bij de wet van 20 februari 1991;
18° artikel 1716, hersteld bij de wet van 25 april 2007;
19° artikel 1717, eerste lid, gewijzigd bij de wet van 20 februari 1991 en de wet van 13 april 1997;
```

### civil-code-book-7-act-2026 p-a272e4b4b423b2940a3ca0ee (context by lk-676edce7-7de4-41e5-b939-fbdc1ed3e0bb)

```text
Art. 7.3.17. Beginsel
De huurder betaalt de huurprijs en de kosten te zijnen laste.
```

### civil-code-book-7-act-2026 p-00287c2f0a90f40f5fbb8765 (cited by lk-676edce7-7de4-41e5-b939-fbdc1ed3e0bb)

```text
Art. 7.3.18. Indexering van de huurprijs
§ 1. De huurprijs wordt niet geïndexeerd.
Wanneer partijen overeenkomen dat de huurprijs kan worden geïndexeerd, staat het hen vrij de index en de wijze van indexering van de prijs te bepalen. Deze aanpassing wordt alleen gedaan als de belanghebbende partij daar schriftelijk om verzoekt.
§ 2. Als partijen bij de huur van een onroerend goed een indexering van de huurprijs overeenkomen op basis van de kosten van levensonderhoud, is de indexering maar een keer per huurjaar toegelaten en ten vroegste op de verjaardag van de inwerkingtreding van het huurcontract. De huurprijs wordt aan de kosten van levensonderhoud aangepast op basis van de schommelingen van het indexcijfer dat daartoe berekend en benoemd wordt, hierna het gezondheidsindexcijfer genoemd.
De geïndexeerde huurprijs mag niet hoger zijn dan de basishuurprijs vermenigvuldigd met het nieuwe indexcijfer en gedeeld door het aanvangsindexcijfer.
De basishuurprijs is de prijs die volgt uit het contract of uit een vonnis, met uitsluiting van alle kosten en lasten die het contract uitdrukkelijk ten laste van de huurder legt.
Het nieuwe indexcijfer is het gezondheidsindexcijfer van de maand die voorafgaat aan die van de verjaardag van de inwerkingtreding van de huur.
Het aanvangsindexcijfer is het gezondheidsindexcijfer van de maand die voorafgaat aan de maand tijdens welke het contract is gesloten of van de maand waarop de huurprijsherziening is in werking getreden.
De vordering van de verhuurder tot betaling van het bedrag dat volgt uit de indexering van de huurprijs aan de kosten van levensonderhoud verjaart na een jaar vanaf de opeisbaarheid.
Deze paragraaf is van dwingend recht ten voordele van de huurder. Wanneer de contractuele bepalingen zouden leiden tot een hogere huurprijs dan diegene die berekend is volgens deze paragraaf, dan kan de huurprijs worden ingekort tot de prijs berekend volgens deze paragraaf.
```

### civil-code-book-7-act-2026 p-75b24971ea3317c65b08bd7c (context by lk-676edce7-7de4-41e5-b939-fbdc1ed3e0bb)

```text
Art. 7.3.19. Kosten
§ 1. De huurder draagt de kosten om het goed te gebruiken en het genot ervan te hebben.
De Koning kan een lijst vaststellen van de kosten om het goed te gebruiken en het genot ervan te hebben voor de huur van een onroerend goed.
§ 2. Bij de huur van een onroerend goed komen alle aan de huurder opgelegde kosten en belastingen overeen met de werkelijke uitgaven, tenzij wordt overeengekomen dat deze forfaitair worden bepaald.
De kosten en belastingen worden in een afzonderlijke rekening opgenomen. De stukken die van deze uitgaven doen blijken, worden fysiek of digitaal ter beschikking gesteld.
Bij de huur van een onroerend goed bestaande uit meerdere eenheden waarvan het beheer wordt waargenomen door een persoon, wordt aan de verplichting bedoeld in het tweede lid voldaan zodra de verhuurder aan de huurder een opgave van de kosten en belastingen doet toekomen en aan de huurder de mogelijkheid biedt de stukken in te zien zonder verplaatsing.
Deze paragraaf is van dwingend recht ten voordele van de huurder.
```

### social-penal-code-2010 p-849d25b0853d5228ebf286ab (context by lk-851e9ada-270b-439c-be92-ee9afbffd5ba)

```text
Art. 234. Onjuiste of onvolledige verklaringen betreffende de bijdragen
```

### social-penal-code-2010 p-2898e3d7faa38ec84176ed98 (cited by lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
§ 1. Met een sanctie van niveau 4 wordt bestraft eenieder die [1 opzettelijk]1 :
1° een onjuiste of onvolledige verklaring heeft afgelegd om geen of minder bijdragen te betalen of te doen
betalen dan die welke hij of een ander verschuldigd is;
2° heeft nagelaten of geweigerd om een verplichte verklaring af te leggen of de inlichtingen te verstrekken die
hij gehouden is te verstrekken om geen of minder bijdragen te betalen of te doen betalen dan die welk hij of een
ander verschuldigd is;
3° geen of minder bijdragen heeft betaald dan die welke hij verschuldigd is ingevolge een verklaring bedoeld in
het 1°, het nalaten of het weigeren om een verklaring af te leggen of inlichtingen te verstrekken bedoeld in het
2°, of een akte bedoeld in de artikelen 232 en 235.
Wanneer de inbreuken bedoeld in het eerste lid begaan zijn door de werkgever, zijn aangestelde of zijn
lasthebber, wordt de geldboete vermenigvuldigd met het aantal betrokken werknemers.
```

### social-penal-code-2010 p-0e276246fe7c45c8c4a29448 (cited by lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
§ 2. Met een sanctie van niveau 3 wordt bestraft eenieder die [1 opzettelijk]1 heeft nagelaten te verklaren dat hij
niet langer recht heeft op een bijdragevrijstelling of -vermindering, zelfs indien dit slechts gedeeltelijk is, om geen
of minder bijdragen te betalen dan die welke hij verschuldigd is.
----------
(1)<W 2026-03-16/16, art. 57, 073; Inwerkingtreding : 01-09-2026>
```

### social-penal-code-2010 p-c8dc74f40e8243c3b57e74a7 (context by lk-851e9ada-270b-439c-be92-ee9afbffd5ba)

```text
Art. 229. Tewerkstelling van een werkloze of van een persoon die een uitkeringsverzekering geniet
Met een sanctie van niveau 4 wordt bestraft, de werkgever, zijn aangestelde of zijn lasthebber die een persoon
doet werken of laat werken van wie hij weet dat deze uitkeringen wegens primaire ongeschiktheid of invaliditeit
geniet krachtens de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen,
gecoördineerd op 14 juli 1994, of dat die werkloosheidsuitkeringen geniet waarop hij geen recht heeft uit hoofde
van die tewerkstelling.
De geldboete wordt vermenigvuldigd met het aantal betrokken werknemers.
HOOFDSTUK 10. - De inbreuken van valsheid, van het gebruik van valse stukken, van onjuiste of onvolledige
verklaringen en van oplichting in het sociaal strafrecht
```

### social-penal-code-2010 p-4c3bdc6889985bcf36129f53 (cited by lk-851e9ada-270b-439c-be92-ee9afbffd5ba)

```text
Art. 230. Definities
Voor de toepassing van dit hoofdstuk wordt verstaan onder :
1° " sociaal voordeel " : een subsidie, een vergoeding, een uitkering of iedere andere financiële tegemoetkoming
die verleend of toegekend wordt op grond van de wetten en besluiten betreffende één van de aangelegenheden
die vallen onder de bevoegdheid van de arbeidsgerechten;
2° " bijdrage " : een bijdrage die verschuldigd of betaald is op grond van de wetten en besluiten betreffende één
van de aangelegenheden die vallen onder de bevoegdheid van de arbeidsgerechten.
```

### social-penal-code-2010 p-7ce9a3031f0ce58a2010394a (context by lk-851e9ada-270b-439c-be92-ee9afbffd5ba)

```text
Art. 231. Uitsluitingen
De in de artikelen 232 tot 235 bedoelde sancties worden toegepast met uitsluiting van de toepassing van [1 de
artikelen 451, 479, 480 en 691 van het Strafwetboek]1.
----------
(1)<W 2026-03-16/16, art. 55, 073; Inwerkingtreding : 01-09-2026>
```

### social-penal-code-2010 p-aec54f8ae180164c752c5cfe (context by lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 235. Oplichting in sociaal strafrecht
Met een sanctie van niveau 4 wordt bestraft eenieder die, met het oogmerk ofwel ten onrechte een sociaal
voordeel te bekomen of te doen bekomen, te behouden of te doen behouden, ofwel geen of minder bijdragen te
betalen of te doen betalen dan die welk hij of een ander verschuldigd is, gebruik heeft gemaakt van valse namen,
valse hoedanigheden of valse adressen, [1 constructies van ondernemingen]1 of enige andere frauduleuze
handeling aangewend heeft om te doen geloven aan het bestaan van een valse persoon, een valse onderneming,
een fictief ongeval of enige andere fictieve gebeurtenis of om op andere wijze misbruik te maken van het
vertrouwen.
Wanneer de in het eerste lid bedoelde inbreuk begaan is door de werkgever, zijn aangestelde of zijn lasthebber
om een sociaal voordeel waarop de werknemer geen recht heeft te doen bekomen of te doen behouden, wordt
de geldboete vermenigvuldigd met het aantal betrokken werknemers.
[2 De rechter kan bovendien de straffen bepaald in de artikelen 106 en 107 uitspreken.
De rechter kan enkel een exploitatieverbod, een beroepsverbod of een bedrijfssluiting opleggen indien de
inbreuk werd begaan door de werkgever, zijn aangestelde of zijn lasthebber.]2
----------
(1)<W 2024-05-15/19, art. 128, 068; Inwerkingtreding : 01-07-2024>
(2)<W 2026-03-16/16, art. 58, 073; Inwerkingtreding : 01-09-2026>
```

### social-penal-code-2010 p-ff956e1f5040ea3564f20762 (cited by lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 101.[1 De sanctieniveaus
De in Boek 2 bedoelde inbreuken worden bestraft met een sanctie van niveau 1, niveau 2, niveau 3 of niveau 4.
De sanctie van niveau 1 bestaat uit een administratieve geldboete van 80 tot 800 euro.
De sanctie van niveau 2 bestaat uit een van de volgende straffen:
1° een strafrechtelijke geldboete van 400 tot 4000 euro;
2° een probatiestraf van zes maanden tot ten hoogste twaalf maanden zoals bedoeld in artikel 44 van het
Strafwetboek;
3° een werkstraf van twintig uur tot ten hoogste honderdtwintig uur zoals bedoeld in artikel 45 van het
Strafwetboek;
4° een geldstraf vastgesteld op basis van het verwachte of uit het misdrijf behaalde voordeel bedoeld in artikel
55 van het Strafwetboek;
5° een administratieve geldboete van 200 tot 2000 euro.
De sanctie van niveau 3 bestaat uit een van de volgende straffen:
1° een strafrechtelijke geldboete van 1600 tot 16.000 euro;
2° een probatiestraf van zes maanden tot ten hoogste twaalf maanden zoals bedoeld in artikel 44 van het
Strafwetboek;
3° een werkstraf van twintig uur tot ten hoogste honderdtwintig uur zoals bedoeld in artikel 45 van het
Strafwetboek;
4° een geldstraf vastgesteld op basis van het verwachte of uit het misdrijf behaalde voordeel bedoeld in artikel
55 van het Strafwetboek;
```

### social-penal-code-2010 p-a82d57cfa4ba78d7371d4f6a (cited by lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
5° een administratieve geldboete van 800 tot 8000 euro.
De sanctie van niveau 4 bestaat uit een van de volgende straffen:
1° een gevangenisstraf van zes maanden tot drie jaar;
2° een straf onder elektronisch toezicht van een maand tot ten hoogste een jaar zoals bedoeld in artikel 43 van
het Strafwetboek;
3° de probatiestraf van meer dan twaalf maanden tot ten hoogste twee jaar zoals bedoeld in artikel 44 van het
Strafwetboek;
4° een werkstraf van meer dan honderdtwintig uur tot ten hoogste driehonderd uur zoals bedoeld in artikel 45
van het Strafwetboek;
5° een strafrechtelijke geldboete van 4800 tot 56.000 euro;
6° een cumulatie van een straf bedoeld in 1° tot en met 4° met een straf bedoeld in 5° ;
7° een administratieve geldboete van 2400 tot 28.000 euro.]1
Pagina 59 van 130 Copyright Belgisch S taatsblad 10-09-2026
----------
(1)<W 2026-03-16/16, art. 21, 073; Inwerkingtreding : 01-09-2026>
```

### social-penal-code-2010 p-6542167a0c20fcb63ebddfd8 (context by lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 101/1. [1 De strafrechtelijke geldboeten op rechtspersonen toepasselijk
De strafrechtelijke geldboeten toepasselijk op inbreuken gepleegd door rechtspersonen, zijn:
- voor niveau 4: [2 geldboete van minimum 4000 euro]2 vermenigvuldigd met het getal van de maanden van de
minimumvrijheidsstraf, doch niet lager dan de minimumgeldboete op het feit gesteld; [2 met als maximum 16.000
euro]2 vermenigvuldigd met het getal van de maanden van de maximumvrijheidsstraf, doch niet lager dan het
dubbele van de maximumgeldboete op het feit gesteld;
- voor niveau 2 en 3: minimum en maximum als door het boek 2 van dit Wetboek op het feit gesteld.]1
----------
(1)<W 2024-05-15/19, art. 46, 068; Inwerkingtreding : 08-04-2026>
(2)<W 2026-03-16/16, art. 22, 073; Inwerkingtreding : 01-09-2026>
```

### social-criminal-law-amendment-act-2026-03-16 p-7718f8c9c18de88e0b38507e (context by lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 56. In artikel 233 van hetzelfde Wetboek, gewijzigd bij de wet van 15 mei 2024, worden de volgende wijzigingen aangebracht:
1° in de inleidende zin van paragraaf 1 worden de woorden "wetens en willens" vervangen door het woord "opzettelijk";
2° in paragraaf 2 worden de woorden "wetens en willens" vervangen door het woord "opzettelijk".
```

### social-criminal-law-amendment-act-2026-03-16 p-7dc71b1cc1831547e73bfbe0 (cited by lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 57. In artikel 234 van hetzelfde Wetboek, worden de volgende wijzigingen aangebracht:
1° in de inleidende zin van paragraaf 1 worden de woorden "wetens en willens" vervangen door het woord "opzettelijk";
2° in paragraaf 2 worden de woorden "wetens en willens" vervangen door het woord "opzettelijk".
```

### social-criminal-law-amendment-act-2026-03-16 p-44befc4c0baa93133152845c (context by lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 58. Artikel 235 van hetzelfde Wetboek, gewijzigd bij de wet van 15 mei 2024, wordt aangevuld met twee leden luidende als volgt:
"De rechter kan bovendien de straffen bepaald in de artikelen 106 en 107 uitspreken.
De rechter kan enkel een exploitatieverbod, een beroepsverbod of een bedrijfssluiting opleggen indien de inbreuk werd begaan door de werkgever, zijn aangestelde of zijn lasthebber.".
```

### social-criminal-law-amendment-act-2026-03-16 p-b6b3771e06703926feb5c48b (context by lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 63. In artikel 17, 2°, van dezelfde wet worden de woorden "als dader, mededader of medeplichtige, in België of in het buitenland, tot een correctionele of criminele hoofdstraf, zelfs met uitstel, bestaande uit een gevangenisstraf, een geldboete, een werkstraf, een elektronisch toezicht of een autonome probatie" vervangen door de woorden "als dader of deelnemer, in België of in het buitenland, tot een in artikel 36 van het Strafwetboek bedoelde hoofdstraf, zelfs met uitstel, bestaande uit een gevangenisstraf, een geldboete, een werkstraf, een straf onder elektronisch toezicht of een probatiestraf".
HOOFDSTUK 9. - Inwerkingtreding
```

### social-criminal-law-amendment-act-2026-03-16 p-439bc5a4d1330db3b847801d (cited by lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 64. De artikelen 2, 3, 4, 6, 8, 9, 10, 11, 12, 14, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 37, 39, 40, 42, 43, 45, 1°, 46, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 61, 62, 63 en 64 van deze wet treden in werking op de dag waarop de wet van 29 februari 2024 tot invoering van boek I van het Strafwetboek en de wet van 29 februari 2024 tot invoering van boek II van het Strafwetboek in werking treedt.
```

### social-criminal-law-amendment-act-2026-03-16 p-4411f702b33e46aecdc7e7e4 (context by lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : 56-1373 Integraal Verslag : 10 maart 2026
```

### subcontracting-act-2024-05-15 p-c879b15785bfd6e695a37a1d (context by lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 44. In artikel 100 van hetzelfde Wetboek worden de woorden "artikel 15" vervangen door de woorden "artikel 15/1" en de woorden "in de procedures met betrekking tot illegale arbeid en sociale fraude" worden vervangen door de woorden "in de procedures met betrekking tot sociale fraude, illegale arbeid, en sociale dumping".
```

### subcontracting-act-2024-05-15 p-d65a1f4731be8238e6669c1e (cited by lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 45. Artikel 101 van hetzelfde Wetboek wordt vervangen als volgt:
"Art. 101. De sanctieniveaus
De inbreuken bedoeld in Boek 2 worden bestraft met een sanctie van niveau 1, niveau 2, niveau 3 of niveau 4.
De sanctie van niveau 1 bestaat uit een administratieve geldboete van 10 tot 100 euro.
De sanctie van niveau 2 bestaat uit hetzij een strafrechtelijke geldboete van 50 tot 500 euro, hetzij een administratieve geldboete van 25 tot 250 euro.
De sanctie van niveau 3 bestaat uit hetzij een strafrechtelijke geldboete van 200 tot 2.000 euro, hetzij een administratieve geldboete van 100 tot 1.000 euro.
De sanctie van niveau 4 bestaat uit hetzij een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 7.000 euro of uit één van die straffen alleen, hetzij uit een administratieve geldboete van 300 tot 3.500 euro.".
```

### subcontracting-act-2024-05-15 p-ea19893cef3279d9efdff27b (context by lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 46. In hetzelfde Wetboek wordt een artikel 101/1 ingevoegd, luidende:
"Art. 101/1. De strafrechtelijke geldboeten op rechtspersonen toepasselijk
De strafrechtelijke geldboeten toepasselijk op inbreuken gepleegd door rechtspersonen, zijn:
- voor niveau 4: geldboete van minimum vijfhonderd euro vermenigvuldigd met het getal van de maanden van de minimumvrijheidsstraf, doch niet lager dan de minimumgeldboete op het feit gesteld; met als maximum tweeduizend euro vermenigvuldigd met het getal van de maanden van de maximumvrijheidsstraf, doch niet lager dan het dubbele van de maximumgeldboete op het feit gesteld;
- voor niveau 2 en 3: minimum en maximum als door het boek 2 van dit Wetboek op het feit gesteld.".
```

### social-criminal-law-amendment-act-2026-03-16 p-77d9dbf6581a389801c339c1 (context by lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 20. In artikel 100/13, § 2, tweede lid, van hetzelfde Wetboek, ingevoegd bij de wet van 29 maart 2012 en vervangen door de wet van 13 mei 2023, worden de woorden "artikel 458" vervangen door de woorden "artikel 352".
```

### social-criminal-law-amendment-act-2026-03-16 p-5ed616d21d3cf9c0e780426d (cited by lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 21. Artikel 101 van hetzelfde Wetboek, vervangen door de wet van 15 mei 2024, wordt vervangen als volgt:
"Art. 101. De sanctieniveaus
De in Boek 2 bedoelde inbreuken worden bestraft met een sanctie van niveau 1, niveau 2, niveau 3 of niveau 4.
De sanctie van niveau 1 bestaat uit een administratieve geldboete van 80 tot 800 euro.
De sanctie van niveau 2 bestaat uit een van de volgende straffen:
1° een strafrechtelijke geldboete van 400 tot 4000 euro;
2° een probatiestraf van zes maanden tot ten hoogste twaalf maanden zoals bedoeld in artikel 44 van het Strafwetboek;
3° een werkstraf van twintig uur tot ten hoogste honderdtwintig uur zoals bedoeld in artikel 45 van het Strafwetboek;
4° een geldstraf vastgesteld op basis van het verwachte of uit het misdrijf behaalde voordeel bedoeld in artikel 55 van het Strafwetboek;
5° een administratieve geldboete van 200 tot 2000 euro.
De sanctie van niveau 3 bestaat uit een van de volgende straffen:
1° een strafrechtelijke geldboete van 1600 tot 16.000 euro;
2° een probatiestraf van zes maanden tot ten hoogste twaalf maanden zoals bedoeld in artikel 44 van het Strafwetboek;
3° een werkstraf van twintig uur tot ten hoogste honderdtwintig uur zoals bedoeld in artikel 45 van het Strafwetboek;
4° een geldstraf vastgesteld op basis van het verwachte of uit het misdrijf behaalde voordeel bedoeld in artikel 55 van het Strafwetboek;
5° een administratieve geldboete van 800 tot 8000 euro.
De sanctie van niveau 4 bestaat uit een van de volgende straffen:
1° een gevangenisstraf van zes maanden tot drie jaar;
2° een straf onder elektronisch toezicht van een maand tot ten hoogste een jaar zoals bedoeld in artikel 43 van het Strafwetboek;
3° de probatiestraf van meer dan twaalf maanden tot ten hoogste twee jaar zoals bedoeld in artikel 44 van het Strafwetboek;
```

### social-criminal-law-amendment-act-2026-03-16 p-f4811a4c5cfef356930d93b3 (context by lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
4° een werkstraf van meer dan honderdtwintig uur tot ten hoogste driehonderd uur zoals bedoeld in artikel 45 van het Strafwetboek;
5° een strafrechtelijke geldboete van 4800 tot 56.000 euro;
6° een cumulatie van een straf bedoeld in 1° tot en met 4° met een straf bedoeld in 5° ;
7° een administratieve geldboete van 2400 tot 28.000 euro.".
```

### criminal-surcharges-act-1952-03-05 p-89eb1a6ac3e921f13e3a70a0 (context by lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Tekst
```

### criminal-surcharges-act-1952-03-05 p-ffcd467d4bd7204ab2e43494 (cited by lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Artikel 1.Het bedrag der strafrechtelijke geldboeten uitgesproken door de hoven en rechtbanken krachtens het Strafwetboek en de bijzondere, zelfs van na deze wet daterende wetten en reglementen, wordt met [3 2,5 opdecimes]3 verhoogd, zonder dat die verhoging het juridisch karakter van die boeten wijzigt. <W 2000-06-26/42, art. 4, 006; Inwerkingtreding : 01-01-2002> <W 2003-02-07/38, art. 36, 007; Inwerkingtreding : 01-03-2004>
De hoven en rechtbanken stellen in hun arresten of vonnissen vast, dat de geldboeten ten laste van de beklaagde uitgesproken bij toepassing van het Strafwetboek, [3 wetten en]3 van de bijzondere reglementen, met [3 2,5 opdecimes]3 is verhoogd bij toepassing van deze wet; tevens wordt het uit die verhoging voortvloeiende cijfer vermeld. <W 2000-06-26/42, art. 4, 006; Inwerkingtreding : 01-01-2002> <W 2003-02-07/38, art. 36, 007; Inwerkingtreding : 01-03-2004>
[3 Voor de bijzondere wetten en reglementen die geen strafniveau bepalen, is artikel 78, § 1, tweede lid, van het Strafwetboek van 29 februari 2024 van toepassing.]3
De opdecimes worden terzelfdertijd en door dezelfde middelen als de hoofdsom geïnd, overeenkomstig de wet en het vonnis van veroordeling.
(NOTA : de opdecimes werden in het veleden verhoogd als volgt :
- 190 opdecimes bij W 1952-03-05/30, Inwerkingtreding : 13-04-1952 (oorspronkelijk aantal)
- 290 opdecimes bij W 22-12-1969, art. 1, Inwerkingtreding : 10-01-1970
- 390 opdecimes bij W 25-06-1975, art. 1, Inwerkingtreding : 03-08-1975
- 590 opdecimes bij W 02-07-1981, art. 36, Inwerkingtreding : 08-07-1981
- 790 opdecimes bij W 1989-12-22/31, art. 326, Inwerkingtreding : 09-01-1990
- 890 opdecimes bij W 1991-07-20/30, art. 48, Inwerkingtreding : 11-07-1991
- 990 opdecimes bij W 1996-06-26/30, art. 162, Inwerkingtreding : 10-07-1992
- 1490 opdecimes bij W 1993-12-24/33, art. 1, 1°, Inwerkingtreding : 01-01-1994)
----------
(1)<W 2016-12-25/01, art. 59, 010; Inwerkingtreding : 01-01-2017>
(2)<W 2025-12-19/18, art. 2, 011; Inwerkingtreding : 01-02-2026>
(3)<W 2026-03-16/16, art. 2, 012; Inwerkingtreding : 01-09-2026>
```

### criminal-surcharges-act-1952-03-05 p-6d0586e79d3bb6823797130b (context by lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 1bis. [1 opgeheven]1
----------
(1)<W 2010-06-06/06, art. 109, 13°, 008; Inwerkingtreding : 01-07-2011>
```

### social-criminal-law-amendment-act-2026-03-16 p-5914a66e502a7134388b09ac (context by lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Artikel 1. Deze wet regelt een aangelegenheid als bedoeld in artikel 74 van de Grondwet.
HOOFDSTUK 2. - Wijziging van de wet van 5 maart 1952 betreffende de opdecimes op de strafrechtelijke geldboeten
```

### social-criminal-law-amendment-act-2026-03-16 p-c5d5cfd0758a573963a998bf (cited by lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 2. In artikel 1 van de wet van 5 maart 1952 betreffende de opdecimes op de strafrechtelijke geldboeten, laatstelijk gewijzigd door de wet van 19 december 2025, worden de volgende wijzigingen aangebracht:
1° in het eerste lid, worden de woorden "negentig decimes" vervangen door de woorden "2,5 opdecimes";
2° in het tweede lid, worden de woorden "wet of van de bijzondere" vervangen door de woorden "wetten en" en worden de woorden "negentig decimes" vervangen door de woorden "2,5 opdecimes";
3° tussen het tweede en het derde lid wordt er een lid ingevoegd, luidende:
"Voor de bijzondere wetten en reglementen die geen strafniveau bepalen, is artikel 78, § 1, tweede lid, van het Strafwetboek van 29 februari 2024 van toepassing.".
HOOFDSTUK 3. - Wijziging van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk
```

### social-criminal-law-amendment-act-2026-03-16 p-2af3c7ea6c46fcd72dd5ed20 (context by lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 3. In artikel 32quinquiesdecies, eerste lid, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk, ingevoegd bij de wet van 10 januari 2007 en vervangen bij de wet van 28 februari 2014 worden de woorden "artikel 458" vervangen door de woorden "artikel 352".
HOOFDSTUK 4. - Wijziging van de wet van 10 augustus 2005 houdende begeleidende maatregelen met betrekking tot de instelling van een bijzondere onderhandelingsgroep, een vertegenwoordigingsorgaan en procedures betreffende de rol van de werknemers in de Europese Vennootschap
```

### social-penal-code-2010 p-18e6e5f2c74ca7c2aeed4e4a (context by lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 101/3. [1 De gelijkstelling van sancties van het Sociaal Strafwetboek met de straffen van het Strafwetboek
Voor de toepassing van de bepalingen van Boek I van het Strafwetboek worden de straffen van de niveaus 2
en 3 bepaald in artikel 101 gelijkgesteld met een straf van niveau 1 van het Strafwetboek en de straf van niveau 4
wordt gelijkgesteld met een straf van niveau 3 van het Strafwetboek.]1
----------
(1)<Ingevoegd bij W 2026-03-16/16, art. 24, 073; Inwerkingtreding : 01-09-2026>
```

### social-penal-code-2010 p-739c3b86722262f5c7dc1e2f (cited by lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 102. Opdeciemen
De opdeciemen bedoeld in artikel 1, eerste lid, van de wet van 5 maart 1952 betreffende de opdeciemen op
strafrechtelijke geldboeten zijn eveneens van toepassing op de administratieve geldboeten bedoeld bij dit
Wetboek.
De bevoegde administratie maakt in haar beslissing melding van de vermenigvuldiging ingevolge de voormelde
wet van 5 maart 1952 en vermeldt het getal dat het gevolg is van deze verhoging.
```

### social-penal-code-2010 p-1fa7b17269a71bb96f79837b (context by lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 103.Vermenigvuldiging van de geldboete
Wanneer de geldboete wordt vermenigvuldigd met het aantal betrokken werknemers, kandidaat-werknemers,
kinderen, [2 stagiairs, zelfstandigen, minderjarigen of sekswerkers]2 geldt de regel zowel voor de strafrechtelijke
als voor de administratieve geldboete.
De vermenigvuldigde geldboete mag niet meer dan het honderdvoud van de maximumgeldboete bedragen.
----------
(1)<W 2013-11-11/03, art. 9, 011; Inwerkingtreding : 01-07-2013>
(2)<W 2024-05-03/26, art. 20, 069; Inwerkingtreding : 01-12-2024>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-718f24a32bc3e2508c2ff4bd (context by lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 6. Materieel bestanddeel
Elk misdrijf vereist het bestaan van een materieel bestanddeel. Dit bestanddeel bestaat uit een handeling of een nalaten.
```

### criminal-code-book-1-introduction-act-2024-02-29 p-e009e042cd21ea934f66fddb (cited by lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 7. Moreel bestanddeel
§ 1. Elk misdrijf vereist het bestaan van een moreel bestanddeel bij de dader. Dit moreel bestanddeel houdt voor alle misdrijven in, het in staat zijn bewust en uit vrije wil te handelen.
Het in staat zijn van de dader om bewust en uit vrije wil te handelen, wordt vermoed zolang dit het bestaan van een schuldontheffingsgrond, zoals bedoeld in artikel 21, niet aannemelijk maakt.
Naast de vereisten bedoeld in het eerste lid kan de wet voor een bepaald misdrijf volgende bijkomende vereisten stellen opdat aan het moreel bestanddeel zou zijn voldaan:
1° opzet, voor de opzettelijke misdrijven;
2° zware fout, voor de onopzettelijke misdrijven.
§ 2. Het opzet kan bestaan uit een algemeen opzet of een bijzonder opzet.
Het algemeen opzet bestaat uit het voornemen om met kennis van zaken het door de wet strafbaar gestelde gedrag aan te nemen. Er is sprake van het met kennis van zaken aannemen van het gedrag indien een persoon zich er bewust van is dat een omstandigheid bestaat of kan bestaan in de normale gang van zaken of dat een gevolg zich zal voordoen of zou kunnen voordoen binnen het normale verloop van de gebeurtenissen.
Het bijzonder opzet bestaat, naast de vereisten gesteld aan het algemeen opzet, uit het voornemen om het door de wet bepaalde resultaat te bereiken of uit een door de wet bepaalde bijzondere geestesgesteldheid bij de dader. Indien het bijzonder opzet bestaat uit het voornemen om een bepaald resultaat te bereiken, wordt dit resultaat geacht te zijn nagestreefd door de dader wanneer hij dit resultaat als doel van zijn gedrag had of wanneer hij dit heeft aanvaard als een gevolg dat zich zou voordoen binnen het normale verloop van de gebeurtenissen.
§ 3. De zware fout bestaat uit een ernstig gebrek aan voorzorg of voorzichtigheid.
```

### criminal-code-book-1-introduction-act-2024-02-29 p-81309e8beab4b58f7ec212df (context by lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 8. Verzwarend bestanddeel
De wet kan voorzien in elementen, verzwarende bestanddelen genoemd, die tot gevolg hebben dat het misdrijf met een straf van één of meer niveaus hoger wordt bestraft.
Afdeling 2. Strafbare poging
```

### criminal-code-book-1-introduction-act-2024-02-29 p-99df833b74d2e002d6d4276e (context by lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 76. Gevolgen van de veroordelingen uitgesproken in een andere lidstaat van de Europese Unie
De veroordelingen uitgesproken door de strafgerechten van een andere lidstaat van de Europese Unie worden in aanmerking genomen onder dezelfde voorwaarden als de veroordelingen uitgesproken door de Belgische strafgerechten en hebben dezelfde rechtsgevolgen als deze veroordelingen. Indien de wet bepaalde vereisten stelt aan de door deze veroordeling opgelegde straf, wordt elke gelijkwaardige straf in aanmerking genomen.
```

### criminal-code-book-1-introduction-act-2024-02-29 p-9a6e1377e8647755f16c613a (cited by lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 77. Toepassing van de bepalingen van dit boek op boek II en de bijzondere wetten
Bij gebreke van andersluidende bepalingen in boek II en in de bijzondere wetten en verordeningen, worden de bepalingen van dit boek toegepast op de misdrijven die bij boek II alsook bij die bijzondere wetten en verordeningen strafbaar zijn gesteld.
```

### criminal-code-book-1-introduction-act-2024-02-29 p-2c025f9cf55afa75c207eb8e (context by lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 78. Omzetting en bepaling van de strafmaat in bijzondere wetten die geen strafniveau bepalen
§ 1. Indien de hoofdstraf in de bijzondere strafwet of in de uitvoering van de bijzondere strafwetten niet is omschreven als een straf van niveau 1 tot 8, moet de in de wet bepaalde straf als volgt worden gelezen:
1° indien het maximum van de hoofdstraf bestaat uit levenslange opsluiting of levenslange hechtenis, moet dit worden gelezen als een straf van niveau 8;
2° indien het maximum van de hoofdstraf bestaat uit meer dan twintig jaar opsluiting of hechtenis tot ten hoogste dertig jaar opsluiting of hechtenis, moet dit worden gelezen als een straf van niveau 7;
3° indien het maximum van de hoofdstraf bestaat uit meer dan vijftien jaar opsluiting of hechtenis tot ten hoogste twintig jaar opsluiting of hechtenis, moet dit worden gelezen als een straf van niveau 5;
4° indien het maximum van de hoofdstraf bestaat uit meer dan tien jaar opsluiting of hechtenis tot ten hoogste vijftien jaar opsluiting of hechtenis, moet dit worden gelezen als een straf van niveau 4;
5° indien het maximum van de hoofdstraf bestaat uit vijf jaar opsluiting of hechtenis tot ten hoogste tien jaar opsluiting of hechtenis, moet dit worden gelezen als een straf van niveau 3;
6° indien het maximum van de hoofdstraf bestaat uit meer dan drie jaar gevangenisstraf tot ten hoogste vijf jaar gevangenisstraf, moet dit worden gelezen als een straf van niveau 3;
7° indien het maximum van de hoofdstraf bestaat uit een jaar gevangenisstraf tot ten hoogste drie jaar gevangenisstraf, moet dit worden gelezen als een straf van niveau 2;
8° indien het maximum van de hoofdstraf bestaat uit acht dagen gevangenisstraf tot ten hoogste twaalf maanden gevangenisstraf, moet dit worden gelezen als een straf van niveau 1;
9° indien het maximum van de hoofdstraf bestaat uit een geldboete van meer dan 25 euro, moet dit worden gelezen als een straf van niveau 1.
In afwijking van artikel 36, achtste lid, 1°, en artikel 38, negende lid, 1°, bestaat het minimale en maximale bedrag van de geldboete uit het bedrag dat in de bijzondere strafwet respectievelijk is bepaald, vermenigvuldigd met 8, behoudens indien de feiten dateren van voor de inwerkingtreding van dit Wetboek. In dat laatste geval wordt het bedrag van de geldboete verhoogd overeenkomstig de op het moment van de feiten van toepassing zijnde opdeciemen zoals bepaald in artikel 1 van de wet van 5 maart 1952 betreffende de opdécimes op de strafrechtelijke geldboeten.
Indien het maximum van de hoofdstraf bestaat uit een gevangenisstraf van ten hoogste zeven dagen of een geldboete van ten hoogste 25 euro, moet de strafbaarstelling als opgeheven worden beschouwd.
§ 2. Indien naast de hoofdstraffen bedoeld in paragraaf 1, eerste lid, 1° tot 8°, de bijzondere wet voorziet in een geldboete als bijkomende straf, bestaat het minimale en maximale bedrag van de geldboete, in afwijking van artikel 52, § 1, uit het bedrag dat in de bijzondere wet respectievelijk is bepaald, vermenigvuldigd met 8, behoudens indien de feiten dateren van voor de inwerkingtreding van dit Wetboek. In dat laatste geval wordt het bedrag van de geldboete dat in de bijzondere wet respectievelijk is bepaald, verhoogd overeenkomstig de op het moment van de feiten van toepassing zijnde opdeciemen zoals bepaald in artikel 1 van de wet van 5 maart 1952 betreffende de opdécimes op de strafrechtelijke geldboeten.
§ 3. De poging tot het plegen van het misdrijf bestraft met een straf bedoeld in paragraaf 1, eerste lid, 6° tot 9°, is niet strafbaar.
§ 4. Behoudens indien de bijzondere strafwet een bepaling bevat die hoofdstuk VII van boek 1 van het Strafwetboek van 8 juni 1867 van toepassing verklaart, is artikel 19 niet van toepassing op de misdrijven bestraft met een straf omschreven in paragraaf 1, eerste lid, 1° tot 8°.
§ 5. Behoudens indien de bijzondere strafwet een bepaling bevat die artikel 85 van het Strafwetboek van 8 juni 1867 van toepassing verklaart, kunnen geen verzachtende omstandigheden worden aangenomen voor de misdrijven bestraft met een straf bedoeld in paragraaf 1, eerste lid, 6° tot 9°.
§ 6. Bij de keuze van de straf en de strafmaat binnen het na de toepassing van deze bepaling verkregen strafniveau legt de rechter geen zwaardere straf op dan diegene die in de bijzondere strafwet is bepaald.
§ 7. Indien de bijzondere strafwet verwijst naar "misdaden", zonder dat hierbij enige verwijzing wordt gemaakt naar een concrete strafmaat, moet dit worden gelezen als "misdrijven waarop een straf van niveau 4, 5, 6, 7 of 8 is gesteld".
Indien de bijzondere strafwet verwijst naar "wanbedrijven", zonder dat hierbij enige verwijzing wordt gemaakt naar een concrete strafmaat, moet dit worden gelezen als "misdrijven waarop een straf van niveau 1, 2 of 3 is gesteld".
```

### criminal-code-book-1-introduction-act-2024-02-29 p-fb028193f1b787890a08092b (context by lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 37/1. [1 De verjaring van de bijzondere verbeurdverklaringen, die in kracht van gewijsde zijn getreden voor de inwerkingtreding van deze wet en niet zijn verjaard voor die datum, blijft onderworpen aan de bepalingen van het Strafwetboek van 6 juni 1867, die van kracht waren voor de inwerkingtreding van deze wet.]1
----------
(1)<Ingevoegd bij W 2026-03-30/02, art. 106, 005; Inwerkingtreding : 01-09-2026>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-f0803676ea34e8a468ce19c1 (cited by lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 38.Deze wet treedt in werking [1 op 1 september 2026]1, met uitzondering van de artikelen 42 en 46 van het Strafwetboek [2 ...]2 die in werking treden op 1 januari 2035 [3 en met uitzondering van artikelen 47, zesde lid, 48, vierde lid, 49, zesde lid, en 57, derde lid, van het Strafwetboek, die in werking treden op een door de Koning te bepalen datum en uiterlijk op 30 juni 2029]3.
De Koning kan voor de artikelen 42 en 46 van het Strafwetboek en artikel 25 van deze wet een datum van inwerkingtreding bepalen voorafgaand aan de datum vermeld in het eerste lid.
----------
(1)<W 2026-03-30/01, art. 252, 002; Inwerkingtreding : 03-04-2026>
(2)<W 2026-03-16/08, art. 25, 003; Inwerkingtreding : 01-09-2026>
(3)<W 2026-03-30/02, art. 107, 005; Inwerkingtreding : 01-09-2026>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-c6839a807225a75185772b38 (context by lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : 55-3374 (2023-2024) Integraal verslag: 22 februari 2024.
```

### criminal-code-harmonisation-act-ii-2026-03-30 p-d393b8e0105220cbd08e9584 (context by lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
HOOFDSTUK 44. - Wijziging van de wet van 29 februari 2024 tot invoering van boek I van het Strafwetboek
```

### criminal-code-harmonisation-act-ii-2026-03-30 p-fec251b6d4ba6ab18f130cd2 (cited by lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 252. In artikel 38, eerste lid, van de wet van 29 februari 2024 tot invoering van boek I van het Strafwetboek, worden de woorden "twee jaar na de dag van de bekendmaking van deze wet in het Belgisch Staatsblad" vervangen door de woorden "op 1 september 2026".
HOOFDSTUK 45. - Wijziging van de wet van 29 februari 2024 tot invoering van boek II van het Strafwetboek
```

### criminal-code-harmonisation-act-ii-2026-03-30 p-45d3115ff5c697601d5570b1 (context by lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 253. In artikel 119 van de wet van 29 februari 2024 tot invoering van boek II van het Strafwetboek, worden de woorden "twee jaar na de dag van de bekendmaking ervan in het Belgisch Staatsblad" vervangen door de woorden "op 1 september 2026".
HOOFDSTUK 46. - Wijziging van de wet van 3 maart 2026 houdende harmonisatie van de geldende wetsbepalingen van Justitie met het Strafwetboek van 29 februari 2024
```

### criminal-code-book-1-introduction-act-2024-02-29 p-aacf61062e4819fb2ca9069c (context by lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 2. De hiernavolgende bepalingen vormen boek I van het Strafwetboek:
"Boek 1. Algemene regels van het strafrecht
Hoofdstuk 1. Strafwet Artikel 1. Legaliteitsbeginsel
Niemand kan worden gestraft voor een misdrijf waarvan de bestanddelen niet in de wet worden omschreven.
Niemand kan worden gestraft met een straf waarin de wet niet voorziet.
Dit artikel staat niet in de weg aan de berechting en bestraffing van iemand die schuldig is aan een handelen of nalaten dat, ten tijde van het handelen of nalaten, een misdrijf was overeenkomstig de algemene beginselen die door de internationale volkerengemeenschap worden erkend.
```

### criminal-code-book-1-introduction-act-2024-02-29 p-dfc34090c97f54c48e6d52ac (cited by lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 2. Toepassing van de strafwet in de tijd
Niemand kan worden bestraft voor een handelen of nalaten dat niet bij wet strafbaar was ten tijde van dat handelen of nalaten.
Evenmin kan een zwaardere hoofd- of bijkomende straf worden opgelegd dan die waarin ten tijde van het plegen van het misdrijf bij wet was voorzien.
In geval van wijziging van de strafwet na het plegen van het misdrijf gelden de voor de dader meest gunstige bepalingen.
```

### criminal-code-book-1-introduction-act-2024-02-29 p-2c9922a455045150e2f31e77 (context by lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 3. Toepassing van de strafwet in de ruimte
Behoudens de bij wet bepaalde uitzonderingen wordt het misdrijf, op Belgisch grondgebied door Belgen of vreemdelingen gepleegd, bestraft overeenkomstig de bepalingen van de Belgische wetten.
Het misdrijf, buiten het Belgisch grondgebied door Belgen of vreemdelingen gepleegd, wordt in België niet bestraft, behoudens in de bij wet bepaalde gevallen.
Het misdrijf is op het grondgebied van het Rijk gepleegd wanneer een van de constitutieve of verzwarende bestanddelen ervan materieel op dat grondgebied heeft plaatsgevonden.
```

### social-penal-code-aggravation-act-2025-12-19 p-9d842bef04e5e17bfe606056 (context by lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Artikel 1. Deze wet regelt een aangelegenheid als bedoeld in artikel 74 van de Grondwet.
HOOFDSTUK 2. - Verhoging van opdecimes
```

### social-penal-code-aggravation-act-2025-12-19 p-bb94911432f8080c435524d0 (cited by lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 2. In artikel 1, eerste en tweede lid, van de wet van 5 maart 1952 betreffende de opdecimes op de strafrechtelijke geldboeten, laatstelijk gewijzigd bij de wet van 25 december 2016, wordt het woord "zeventig" telkens vervangen door het woord "negentig".
HOOFDSTUK 3. - Geldboete voor inbreuk op het Sociaal Strafwetboek met een verzwarende factor
```

### social-penal-code-aggravation-act-2025-12-19 p-44dbff1e5c209965abbb82c7 (context by lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 3. Artikel 110/1 van het Sociaal Strafwetboek, ingevoegd bij de wet van 15 mei 2024, wordt aangevuld met twee leden, luidende:
"Als een strafrechtelijke geldboete opgelegd wordt, mag het bedrag ervan niet lager zijn dan de helft van het maximumbedrag van de strafrechtelijke geldboete voorzien in de sanctie van niveau 4 in artikel 101 van dit Wetboek.
De voorgaande leden zijn niet van toepassing op inbreuken waarbij het feit dat deze wetens en willens gepleegd werden reeds als verzwarend bestanddeel in aanmerking werd genomen om het toepasselijke sanctieniveau te verhogen van een lager sanctieniveau naar de sanctie van niveau 4.".
```

### social-penal-code-aggravation-act-2025-12-19 p-9cbd76465c29c156a7cc8ea1 (context by lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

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
Dossiernummer : 2025121918
Naar boven
Naar boven
```

### social-penal-code-aggravation-act-2025-12-19 p-896b7e4c44bf199b92deda4b (cited by lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Titel
2025009854
19 DECEMBER 2025. - Wet betreffende de verhoging van opdecimes en de verzwaring van de geldboete voor inbreuk op het Sociaal Strafwetboek met een verzwarende factor
Bron: Sociale Zekerheid
Publicatie: 30 december 2025
Nummer: 2025009854
bladzijde: 98735
Dossiernummer: 2025-12-19/18
Inwerkingtreding : 1 februari 2026
Deze tekst heeft de volgende teksten gewijzigd:
1952030505 2010A09589
```

### social-penal-code-aggravation-act-2025-12-19 p-8b974c2a2c46cc29a7b78252 (context by lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Inhoudstafel
HOOFDSTUK 1. - Voorafgaande bepaling
```

### chamber-doc-56-1373-001-social-penal-code-bill p-dc91535363a859ccc5657335 (context by lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
de opdecimes als die betreffende de toepassing van décimes additionnels et celles concernant l’application
de strafwet in de tijd. Het is echter niet de bedoeling de la loi pénale dans le temps. Cependant, l’intention
om de oude en nieuwe regels te combineren om zo n’est pas d’envisager de combiner les règles anciennes
het meest gunstige regime te verkrijgen. Het doel is et nouvelles afin d’obtenir le régime le plus favorable.
om de situatie te verduidelijken, aangezien er op korte L’objectif est de clarifier la situation, car deux changements
tijd twee wijzigingen plaatsvinden: enerzijds worden de interviennent en peu de temps: d’une part, les décimes
opdecimes verhoogd bij wet van 19 december 2025 be- sont augmentés par la loi du 19 décembre 2025 relative à
treffende de verhoging van de bijkomende opdecimes la majoration des décimes additionnels et à l’aggravation
en de verzwaring van de geldboeten in geval van een des amendes en cas d’infraction au Code pénal social
inbreuk op het Sociaal Strafwetboek begaan met een commise avec un facteur aggravant, et d’autre part, le
verzwarende omstandigheid, en anderzijds integreert het nouveau Code pénal intègre les décimes actuels dans
nieuwe Strafwetboek de huidige decimes in het bedrag le montant des amendes pénales.
van de strafrechtelijke geldboeten.
De tekst die aan de Raad van State ter advies werd Le texte soumis au Conseil d’État pour avis a été
voorgelegd, is volledig herwerkt om rekening te houden entièrement remanié afin de tenir compte des obser-
met de opmerkingen die in zijn advies zijn geformuleerd. vations formulées dans son avis.
De wijzigingen die op de wet van 5 maart 1952 worden Les modifications qui sont apportées à la loi
aangebracht, zijn als volgt: du 5 mars 1952 sont les suivantes:
In het eerste lid van de wet van 5 maart 1952 vervangt Dans l’alinéa 1er de la loi du 5 mars 1952, le projet de
het wetsontwerp de woorden “zeventig opdecimes” door loi remplace les mots “septante décimes” par les mots
```

### chamber-doc-56-1373-001-social-penal-code-bill p-12fe0c0cad775cd933962218 (cited by lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
de woorden “2,5 opdecimes”. Met de inwerkingtreding “2,5 décimes”. Avec l’entrée en vigueur du nouveau
van het nieuwe Strafwetboek (8 april 2026) worden alle Code pénal (8 avril 2026), toutes les amendes pénales
strafrechtelijke geldboeten die worden opgelegd op basis prononcées sur la base du nouveau Code pénal ainsi
van het nieuwe Strafwetboek en bijzondere wetten en que des lois et règlements particuliers sont augmentées
reglementen verhoogd met 2,5 opdecimes, zonder dat de 2,5 décimes, sans que cela ne change le caractère
dit het juridisch karakter van deze straffen wijzigt. juridique de la peine.
Het bedrag van de opdecimes wordt vastgesteld op 2,5, Le montant des décimes additionnels est fixé à 2,5, dès
aangezien het nieuwe Strafwetboek alle strafrechtelijke lors que le nouveau Code pénal augmente l’ensemble
geldboeten verhoogt om de teller van de opdecimes des amendes pénales afin de remettre le compteur des
op nul te zetten ten opzichte van de huidige situatie (de décimes additionnels à zéro par rapport à la situation
geldboeten worden met 8 vermenigvuldigd) en de wet actuelle (les amendes sont multipliées par 8) et que la
van 19 december 2025 betreffende de verhoging van loi du 19 décembre 2025 relative à la majoration des
opdecimes en de verzwaring van de geldboete voor in- décimes additionnels et à l’aggravation des amendes en
breuk op het Sociaal Strafwetboek met een verzwarende cas d’infraction au Code pénal social commise avec un
factor, de opdecimes verhoogt tot 90. De combinatie van facteur aggravant augmente les décimes additionnels
deze twee elementen leidt tot een toepasselijke coëf- à 90. La combinaison de ces deux éléments conduit
ficiënt van 2,5, waardoor de bedragen met 1,25 worden à fixer le coefficient applicable à 2,5, ce qui amène à
vermenigvuldigd ((0,025 + 0,1) × 10). multiplier les montants par 1,25 ((0,025 + 0,1) × 10).
K A M E R • 3 e Z I T T I N G VA N D E 5 6 e Z I T T I N G S P E R I O D E 2025 2026 CHAMBRE 3 e S E S S I O N D E L A 5 6 e L É G I S L AT U R E
14 DOC 56 1373/001
```

### chamber-doc-56-1373-001-social-penal-code-bill p-cf1ed301404a73ca32a7f939 (context by lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Het wetsontwerp wijzigt ook het tweede lid van de Le projet de loi modifie également l’alinéa 2 de la loi
wet van 5 maart 1952. De wijziging heeft tot doel niet du 5 mars 1952. La modification vise à se référer non plus
langer te verwijzen naar de bijzondere wet of naar bij- à la loi spéciale ou à des règlements particuliers mais
zondere reglementen, maar naar de bijzondere wetten aux lois et règlements particuliers. Ce changement est
en reglementen. Deze wijziging wordt voorgesteld in ad- proposé par l’avis 2025/008 du 19 novembre 2025 que
vies 2025/008 van 19 november 2025 dat de Adviesraad le Conseil consultatif a rendu sur le présent projet de
heeft uitgebracht over dit wetsontwerp. De Raad vraagt loi. Le Conseil se demande s’il ne conviendrait pas
zich af of het niet aangewezen is om na te gaan of het d’examiner s’il y a réellement lieu de mentionner les
werkelijk nodig is de term “loi spéciale” te vermelden, termes “loi spéciale”, compte tenu de la définition donnée
gelet op de definitie die aan dit begrip in het Belgische à cette notion en droit belge. De plus, il est opportun
recht wordt gegeven. Bovendien is het wenselijk om de d’utiliser la notion de “lois et règlements particuliers”
term “bijzondere wetten en reglementen” te gebruiken om afin d’assurer l’harmonisation avec le reste de l’article.
de harmonisatie met de rest van het artikel te waarbor- Les termes utilisés correspondent aussi à ceux qui sont
gen. De gebruikte termen stemmen eveneens overeen repris à l’article 77 du nouveau Code pénal qui stipule
met de termen die zijn opgenomen in artikel 77 van het ce qui suit: “À défaut de dispositions contraires dans
nieuwe Strafwetboek, dat als volgt luidt: “Bij gebreke van le livre II ainsi que dans les lois et règlements particu-
andersluidende bepalingen in boek II en in de bijzondere liers, les dispositions du présent livre s’appliquent aux
wetten en verordeningen, worden de bepalingen van dit infractions prévues au livre II ainsi que dans les lois et
boek toegepast op de misdrijven die bij boek II alsook règlements particuliers.”.
bij die bijzondere wetten en verordeningen strafbaar
```

### chamber-doc-56-1373-001-social-penal-code-bill p-8b2b9918da3c6d18f783084c (context by lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
artikel 78, § 1, tweede lid, van het nieuwe Strafwetboek nouveau Code pénal s’applique. Or, cet article distingue
van toepassing is. Dit artikel maakt echter een onder- selon que les faits sont antérieurs ou postérieurs à
scheid naargelang de feiten vóór of na de inwerkingtreding l’entrée en vigueur du nouveau Code pénal. L’exposé
van het nieuwe Strafwetboek hebben plaatsgevonden. des motifs indique pourtant que les amendes doivent
De memorie van toelichting geeft nochtans aan dat de être augmentées de nonante décimes additionnels,
geldboeten moeten worden verhoogd met negentig sans modifier l’article 78 précité. Le Conseil d’État
opdecimes, zonder artikel 78 zelf te wijzigen. De Raad recommande d’adapter directement l’article 78, § 1er,
van State beveelt aan artikel 78, § 1, tweede lid, van het alinéa 2, du nouveau Code pénal en prévoyant une
nieuwe Strafwetboek rechtstreeks aan te passen door multiplication par dix.
een vermenigvuldiging met tien te voorzien.
De opmerking van de Raad van State kan als volgt Il peut être répondu à la remarque du Conseil d’État
worden beantwoord: De aanpassing van artikel 78 van comme suit: L’adaptation de l’article 78 du nouveau Code
het nieuwe Strafwetboek is niet opgenomen in het huidige pénal ne figure pas dans le présent projet, dès lors qu’elle
ontwerp, aangezien zij zal worden uitgevoerd via een sera réalisée par voie d’amendement au projet de la loi
amendement op het wetsontwerp tot wijziging van de modifiant la loi du 29 février 2024 introduisant le livre Ier
wet van 29 februari 2024 tot invoering van Boek I van du Code pénal et la loi du 29 février 2024 introduisant
het Strafwetboek en de wet van 29 februari 2024 tot le livre II du Code pénal (Doc. parl., DOC 56 1160/002).
invoering van Boek II van het Strafwetboek (Parl. St.,
DOC 56 1160/002).
Volgens het derde lid in ontwerp blijven de feiten die Selon l’alinéa 3 en projet, les faits antérieurs à l’entrée
```

### chamber-doc-56-1373-001-social-penal-code-bill p-cea0d2f18e3456d586e6a3f6 (cited by lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
dateren van vóór de inwerkingtreding van het nieuwe en vigueur du nouveau Code pénal restent soumis à
Strafwetboek onderworpen aan het oude Strafwetboek l’ancien Code pénal et aux lois applicables au moment
en aan de wetten die van toepassing waren op het des faits. Pour le Conseil d’État, cette approche n’est pas
moment van de feiten. Voor de Raad van State is deze correcte: “Les règles énoncées au Livre Ier du nouveau
aanpak niet correct: “De regels van Boek I van het nieuw Code pénal s’appliquent aux faits commis à partir de
Strafwetboek zijn van toepassing op feiten gepleegd vanaf l’entrée en vigueur de ce nouveau code, ainsi qu’aux
de inwerkingtreding van dit nieuwe wetboek, alsook voor faits antérieurs à cette entrée en vigueur si le nouveau
K A M E R • 3 e Z I T T I N G VA N D E 5 6 e Z I T T I N G S P E R I O D E 2025 2026 CHAMBRE 3 e S E S S I O N D E L A 5 6 e L É G I S L AT U R E
DOC 56 1373/001 13
feiten die dateren van voor deze inwerkingtreding indien dispositif donne concrètement lieu à une peine moins
het nieuwe systeem in concreto tot een mildere straf leidt. sévère. Ni les mécanismes de conversion du nouveau
De conversiemechanismes uit het nieuw Strafwetboek Code pénal ni les dispositions de la loi du 5 mars 1952 ne
noch de bepalingen in de wet van 5 maart 1952, kunnen peuvent porter atteinte au principe de la non-rétroactivité
afbreuk doen aan het in artikel 2 nieuw Sw. bevestigde de la loi pénale, consacré par l’article 2 du nouveau C.
principe van de niet-retroactiveit van de strafwet, onder pén., sous réserve de l’application rétroactive des lois
voorbehoud van de retroactieve toepassing van de mil- pénales plus clémentes. (point 9)”.
dere strafwetten” (punt 9).
Deze opmerking van de Raad van State kan als Il peut être répondu à cette observation du Conseil
volgt worden beantwoord: De voorgestelde bepalingen d’État de la manière suivante: Les dispositions proposées
combineren zowel de regels inzake de toepassing van combinent à la fois les règles relatives à l’application des
```

### chamber-doc-56-1373-001-social-penal-code-bill p-d408216015168477b40adbda (context by lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
derde lid van artikel 110 van het Sociaal Strafwetboek différentes, un 3° est inséré dans cet article modificatif
echter verschillend zijn, wordt in een bepaling onder 3° au lieu d’insérer les deux modifications dans le 2°.
ingevoegd in dit artikel in plaats van beide wijzigingen
in de bepaling onder 2° op te nemen.
```

### chamber-doc-56-1373-001-social-penal-code-bill p-236dd8ad99820ff0e4142145 (cited by lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 31 Art. 31
Deze bepaling wijzigt artikel 110/1 van het Sociaal Cette disposition modifie l’article 110/1 du Code pénal
Strafwetboek. Het moreel bestanddeel wordt in dit social. La composante morale est adaptée dans cet
artikel aangepast. Overeenkomstig het opzet van het article. Conformément à l’économie du nouveau Code
nieuwe Strafwetboek moet het algemeen opzet worden pénal, l’intention générale doit être mentionnée dans
K A M E R • 3 e Z I T T I N G VA N D E 5 6 e Z I T T I N G S P E R I O D E 2025 2026 CHAMBRE 3 e S E S S I O N D E L A 5 6 e L É G I S L AT U R E
36 DOC 56 1373/001
vermeld in de beschrijving van de inbreukdoor de huidige la description de l’infraction par le remplacement de la
terminologie (wetens en willens) te vervangen door het terminologie actuelle (sciemment et volontairement) par
woord “opzettelijk”. le mot “délibérément”.
```

### chamber-doc-56-1373-001-social-penal-code-bill p-4bb460c053f8b886c60e501a (context by lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 32 Art. 32
Deze bepaling wijzigt artikel 113 van het Sociaal Cette disposition modifie l’article 113 du Code pénal
Strafwetboek. Het nieuwe Strafwetboek maakt een social. Le nouveau Code pénal met fin à la division
einde aan de driedeling tussen overtreding/wanbedrijf/ tripartite entre contravention/délit/crime. Dès lors, les
misdaad. Daarom worden de verwijzingen naar deze références à ces notions sont remplacées. Pour être en
begrippen vervangen. Om in overeenstemming te zijn concordance avec le nouveau Code pénal, il est proposé
met het nieuwe Strafwetboek, wordt voorgesteld om het de supprimer le mot “délictueuse” dans l’article 113.
woord “misdadig” in artikel 113 te schrappen.
Overeenkomstig advies nr. 78.472/16 van 24 decem- Conformément à l’avis n° 78.472/16 du 24 dé-
ber 2025 (punt 23) van de Raad van State worden de cembre 2025 (point 23) du Conseil d’État, les mots “à
woorden “driemaal” vervangen door de woorden “telkens”. trois reprises” sont remplacés par les mots “chaque fois”.
```

### chamber-doc-56-1373-001-social-penal-code-bill p-4e777d6e08874120257c81d8 (context by lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
artikel 31 van het wetsontwerp werd ontwikkeld, kan à l’article 31 du projet de loi peut être repris ici.
hier worden hernomen.
Naar aanleiding van advies nr. 78.472/16 van 24 de- Suite à l’avis n° 78.472/16 du 24 décembre 2025
cember 2025 (punt 23) van de Raad van State worden de (point 23) du Conseil d’État, les mots “à trois reprises”
woorden “driemaal” geschrapt omdat hun aanwezigheid sont supprimés car leur présence ne se justifie pas.
niet gerechtvaardigd is.
```

### chamber-doc-56-1373-001-social-penal-code-bill p-49bb14ca968181cc21ae7d51 (cited by lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 57 Art. 57
Dit artikel wijzigt artikel 234 van het Sociaal Straf- Cet article modifie l’article 234 du Code pénal social.
wetboek.
De toelichting over het moreel bestanddeel die in Le commentaire portant sur l’élément moral développé
```

### chamber-doc-56-1373-001-social-penal-code-bill p-63c2af98375ccb0579620aed (cited by lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
artikel 31 van het wetsontwerp werd ontwikkeld, kan à l’article 31 du projet de loi peut être repris ici.
hier worden hernomen.
Naar aanleiding van advies nr. 78.472/16 van 24 de- Suite à l’avis n° 78.472/16 du 24 décembre 2025
cember 2025 (punt 23) van de Raad van State worden de (point 23) du Conseil d’État, les mots “à trois reprises”
woorden “driemaal” geschrapt omdat hun aanwezigheid sont supprimés car leur présence ne se justifie pas.
niet gerechtvaardigd is.
```

### chamber-doc-56-1373-001-social-penal-code-bill p-8d4b7826c8e5a96d23688418 (context by lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
Art. 58 Art. 58
Dit artikel beoogt artikel 235 van het Sociaal Straf- Cet article vise à compléter l’article 235 du Code
wetboek aan te vullen met twee leden. Het houdt ver- pénal social par deux alinéas. Il est lié au contenu de la
band met de inhoud van de wijziging die door artike- modification apportée aux articles 106 et 107 du même
len 25 en 26 van het wetsontwerp wordt aangebracht in Code par les articles 25 et 26 du projet de loi.
de artikelen 106 en 107 van hetzelfde Wetboek.
De wijzigingen van de artikelen 106, 107 en 235 van Les modifications des articles 106, 107 et 235 du
voormeld Wetboek worden aanbevolen door de Code précité sont recommandées par le Conseil consul-
Adviesraad van het sociaal strafrecht in zijn ad- tatif du droit pénal social dans son avis n° 2025/001
vies nr. 2025/001 van 29 april 2025, dat op eigen initiatief du 29 avril 2025 rendu d’initiative concernant des modi-
werd uitgebracht, betreffende de noodzakelijk door te fications nécessaires à apporter au droit pénal social à
voeren wijzigingen in het sociaal strafrecht als gevolg la suite de modifications législatives antérieures.
van eerdere wetswijzigingen.
De artikelen 106 en 107 van het Sociaal Strafwetboek Les articles 106 et 107 du Code pénal social relatifs
over bijkomende straffen, nl. het exploitatieverbod, het aux peines accessoires que sont l’interdiction d’exploiter,
beroepsverbod en de sluiting van de onderneming, l’interdiction professionnelle et la fermeture de l’entreprise,
zijn enkel van toepassing als bedoeld in boek 2 van s’appliquent uniquement si l’incrimination prévue dans
het Sociaal Strafwetboek opgenomen strafbaarstelling le livre 2 du Code pénal social le prévoit.
daarin voorziet.
Sinds hun wijziging door de wet van 15 mei 2024 hou- Depuis leur modification par la loi du 15 mai 2024 mo-
```

### chamber-doc-56-1373-001-social-penal-code-bill p-b989d40f4018b0580352cce5 (context by lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
maken van het ondoorzichtige systeem van opdeciemen.
12. In dezelfde geest valt niet te begrijpen dat de artikelen 19 12. Dans le même ordre d’idées, il est incompréhensible que
en 20 van het voorontwerp voorzien in een actualisering van de les articles 19 et 20 de l’avant-projet prévoient une actualisa-
bedragen van de geldboeten (strafrechtelijk en administratief) tion des montants des amendes (pénales et administratives)
in het Sociaal Strafwetboek, gelijk aan de actualisering in het dans le Code pénal social, équivalente à l’actualisation dans
Strafwetboek (namelijk een vermenigvuldiging met acht) en le Code pénal (à savoir une multiplication par huit) et que les
de stellers tegelijkertijd uitgaan van een bijkomende actua- auteurs se fondent en même temps sur une actualisation
lisering aan de hand van de wet van 5 maart 1952 (namelijk supplémentaire en s’appuyant sur la loi du 5 mars 1952 (à
de verhoging met 2,5 deciemen, zoals opgenomen in artikel 2 savoir une majoration de 2,5 décimes, telle qu’elle est inscrite
van het voorontwerp). à l’article 2 de l’avant-projet).
Het ligt immers voor de hand de bedragen van de sanctie- Il va en effet de soi qu’il faut multiplier par dix (plutôt que
niveaus in de artikelen 101 en 101/1 Soc.Sw. onmiddellijk in par huit), immédiatement dans l’avant-projet, les montants des
het voorontwerp te vermenigvuldigen met tien (in de plaats niveaux de peine fixés aux articles 101 et 101/1 du C. pén.
van met acht), en dit met ingang van de datum van inwer- soc., et ce à partir de la date d’entrée en vigueur du nouveau
kingtreding van het nieuw Strafwetboek (namelijk de datum Code pénal (à savoir la date d’entrée en vigueur de la loi dont
van inwerkingtreding van de thans aan te nemen wet). Dit l’adoption est actuellement envisagée). Cela suppose l’abro-
veronderstelt de opheffing van artikel 102 Soc.Sw. Ook hier gation de l’article 102 du C. pén. soc. Sur ce point également,
staat het aan de toekomstige wetgever om te beslissen of hij il appartiendra au législateur futur de décider s’il procédera à
een actualisering van de geldboeten zal doorvoeren door een une actualisation des amendes en adaptant les articles 101 et
aanpassing van de artikelen 101 en 101/1 Soc.Sw., of door 101/1 du C. pén. soc. ou en recourant à nouveau au système
```

### chamber-doc-56-1373-001-social-penal-code-bill p-137607982e6acc6e6ac2bd77 (cited by lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
opnieuw gebruik te maken van het ondoorzichtige systeem opaque des décimes additionnels.
van opdeciemen.
HOOFDSTUK 3 - WIJZIGING VAN DE WET VAN 2 JUNI 2010 CHAPITRE 3 - MODIFICATION DE LA LOI DU 2 JUIN 2010
HOUDENDE BEPALINGEN VAN HET SOCIAAL STRAFRECHT COMPORTANT DES DISPOSITIONS DE DROIT PÉNAL
SOCIAL
13. Bij dit hoofdstuk worden geen opmerkingen gemaakt. 13. Ce chapitre n’appelle aucune observation.
HOOFDSTUK 4 - WIJZIGINGEN VAN HET SOCIAAL CHAPITRE 4 - MODIFICATIONS DU CODE PÉNAL SOCIAL
STRAFWETBOEK
Algemene opmerking Observation générale
14. In het nieuw Strafwetboek wordt het begrip “wetens 14. Dans le nouveau Code pénal, la notion de “sciemment
en willens” vervangen door het begrip “opzettelijk” om aan te et volontairement” est remplacée par la notion de “délibéré-
duiden dat voor die misdrijven een algemeen opzet volstaat ment” pour indiquer qu’en ce qui concerne ces infractions,
voor de strafbaarstelling. Eenzelfde werkwijze wordt gevolgd une intention générale suffit pour leur incrimination. Un même
voor onder andere het ontworpen artikel 110/1 Soc.Sw. (arti- procédé est suivi, entre autres, pour l’article 110/1, en projet,
kel 28 van het voorontwerp). du C. pén. soc. (article 28 de l’avant-projet).
Het voorontwerp brengt deze wijziging evenwel niet aan in L’avant-projet n’apporte toutefois pas cette modification
```

### chamber-doc-56-1373-001-social-penal-code-bill p-9fd076c2139ca964584af954 (context by lk-851e9ada-270b-439c-be92-ee9afbffd5ba, lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
artikel 237 Soc.Sw. waar het begrip “wetens en willens” ook à l’article 237 du C. pén. soc. où la notion de “sciemment et
voorkomt. Dit moet worden verholpen. volontairement” apparaît également. Il y a lieu d’y remédier.
K A M E R • 3 e Z I T T I N G VA N D E 5 6 e Z I T T I N G S P E R I O D E 2025 2026 CHAMBRE 3 e S E S S I O N D E L A 5 6 e L É G I S L AT U R E
80 DOC 56 1373/001
```

### ten-year-liability-insurance-act-2017 p-46474f927ee10df92f9b9ae7 (cited by lk-9ba672dc-336b-4de4-a8d6-77af3888638e)

```text
Art. 7. De waarborg van de verzekering bedoeld in artikel 3 dekt de schade opgelopen gedurende de periode van tien jaar volgend op de aanvaarding van de werken en die het gevolg is van de aansprakelijkheid van de verzekeringsplichtige.
```

### ten-year-liability-insurance-act-2017 p-5be9be1bc982d0615d1d9626 (context by lk-9ba672dc-336b-4de4-a8d6-77af3888638e)

```text
Art. 8. De verzekeringen bedoeld in deze wet en die de aansprakelijkheid dekken van de aannemers, architecten en andere dienstverleners in de bouwsector mogen worden onderschreven ofwel onder de vorm van een jaarpolis ofwel onder de vorm van een polis per project.
Deze verzekeringen kunnen deel uitmaken van een globale verzekering onderschreven voor rekening van alle verzekeringsplichtigen die op een bepaalde werf moeten optreden. In dit geval is de verzekeringnemer, behoudens andersluidend beding, steeds verzekerd.
In het geval dat er een globale verzekering wordt onderschreven voor een project, zullen alle betrokkenen, die door deze globale verzekering worden gedekt, vrijgesteld zijn van een individuele verzekering voor dat project.
```

### civil-code-book-7-act-2026 p-f5f6d388fc964aef626430d9 (context by lk-9c5651c0-bf66-477b-8b48-c118ba14b9be)

```text
Art. 7.2.1. Koop
Koop is een contract waarbij de verkoper zich ertoe verbindt aan de koper de eigendom van een goed over te dragen tegen een prijs in geld.
De regels van de koop zijn van overeenkomstige toepassing op een contract dat een zakelijk gebruiksrecht vestigt tegen een prijs in geld.
```

### civil-code-book-7-act-2026 p-177829e6c9f65c831e94cea7 (cited by lk-9c5651c0-bf66-477b-8b48-c118ba14b9be)

```text
Art. 7.2.2. Kwalificatie: koop of dienstencontract
§ 1. Het contract tot overdracht van de eigendom van een te vervaardigen, voort te brengen of te bouwen goed tegen een prijs in geld is een koop.
Niettemin is het een dienstencontract wanneer:
1° de opdrachtgever een wezenlijk deel van de benodigde grondstoffen verschaft; of
2° het goed specifiek voor de behoeften van de opdrachtgever wordt vervaardigd, voortgebracht of gebouwd, tenzij het vooraf bepaalde keuzes of gestandaardiseerde aanpassingen van een gestandaardiseerd goed betreft.
§ 2. Is, in afwijking van paragraaf 1, tweede lid, een koop, het contract waarbij een partij zich tegen een prijs in geld verbindt tot de bouw, de omvorming of de afbraak van een onroerend bouwwerk of van een belangrijk deel ervan en tot de overdracht van de eigendom of het zakelijk gebruiksrecht op het erf waarop of het volume waarin het onroerend bouwwerk wordt gebouwd, omgevormd of afgebroken.
§ 3. Zelfs wanneer het contract als koop gekwalificeerd wordt, is op het contract betreffende de bouw, de omvorming of de afbraak van een onroerend bouwwerk of van een belangrijk deel ervan, met inbegrip van de daarmee verband houdende intellectuele diensten, artikel 7.4.57, § § 1 tot 3, van toepassing.
```

### civil-code-book-7-act-2026 p-7cbfe06e3e846334c00eb986 (context by lk-9c5651c0-bf66-477b-8b48-c118ba14b9be)

```text
Art. 7.2.3. Ruil
§ 1. Ruil is een contract waarbij de partijen zich ertoe verbinden over en weer de eigendom van goederen over te dragen.
De regels van de ruil zijn van overeenkomstige toepassing op een contract waarbij een partij de eigendom van een goed overdraagt of een zakelijk gebruiksrecht vestigt op een goed tegen de vestiging van een zakelijk gebruiksrecht op een goed.
De verbintenis om een opleg te betalen sluit de kwalificatie als ruil uit wanneer deze meer bedraagt dan de helft van de waarde van het goed.
Iedere partij wordt geacht verkoper te zijn voor het over te dragen goed en koper voor het te ontvangen goed.
§ 2. De regels van de koop zijn van overeenkomstige toepassing op de ruil.
Ondertitel 2. Geldigheidsvereisten
Hoofdstuk 1. Bekwaamheid
```

### social-penal-code-2010 p-2c9274340d5d4490480358f1 (context by lk-9f7197ed-fe8d-4e56-b2e9-2f9a03128d50)

```text
uitzonderingsregel onmiddellijk opgeheven na de afsluiting van de controle of van het onderzoek. De functionaris
voor gegevensbescherming van de verwerkingsverantwoordelijke brengt de betrokkene hiervan onverwijld op de
hoogte.
Wanneer een dossier wordt overgemaakt aan de gerechtelijke overheid, worden de rechten van de betrokkene
pas hersteld na machtiging door de gerechtelijke overheid of nadat de gerechtelijke fase is beëindigd en, in
voorkomend geval, nadat de bevoegde dienst voor administratieve geldboeten een beslissing heeft genomen.
Evenwel mogen inlichtingen die werden ingewonnen tijdens de uitoefening van plichten voorgeschreven door de
rechterlijke overheid slechts worden meegedeeld mits uitdrukkelijke machtiging van deze laatste.
Wanneer een dossier wordt overgemaakt aan de administratie waarvan de inspectiedienst afhangt, of aan de
bevoegde instelling om over de bevindingen van het onderzoek te beslissen, worden de rechten pas hersteld
nadat de bevoegde administratie of instelling heeft beslist over het resultaat van het onderzoek.]1
----------
(1)<Ingevoegd bij W 2018-09-05/01, art. 67, 030; Inwerkingtreding : 10-09-2018>
(2)<W 2023-05-13/17, art. 36, 060; Inwerkingtreding : 22-06-2023>
TITEL 6. - Bestraffing van de inbreuken in het algemeen
HOOFDSTUK 1. - Algemeen
```

### civil-code-book-7-2026 p-a99cd88a282a45bbd63d964e (context by lk-c2ebf3c4-7a89-4765-aa5d-9f624fea63d3)

```text
Art. 7.2.66. Vorm en taal
De garantiegever verstrekt het commerciële garantiebewijs aan de consument op een duurzame gegevensdrager en dit ten laatste op het tijdstip van de levering van het goed.
De formulering van het commerciële garantiebewijs is duidelijk en verstaanbaar. Het wordt opgesteld in een voor de gemiddelde consument begrijpelijke taal.
Ook wanneer de garantiegever het eerste of het tweede lid niet naleeft, blijft hij ten aanzien van de consument door de commerciële garantie gebonden.
```

### civil-code-book-7-2026 p-d8a61f30b85b4318fd1f9eaa (cited by lk-c2ebf3c4-7a89-4765-aa5d-9f624fea63d3)

```text
Art. 7.2.67. Inhoud
Het commerciële garantiebewijs bevat de volgende elementen:
1° een duidelijke verklaring dat de consument bij wet recht heeft op kosteloze sancties tegen de onderneming bij een conformiteitsgebrek en dat de commerciële garantie geen afbreuk doet aan die sancties;
2° de naam en het adres van de garant;
3° de procedure die de consument moet volgen om de uitvoering van de commerciële garantie te verkrijgen;
4° de aanduiding van het goed dat onder de commerciële garantie valt; en
5° de commerciële garantievoorwaarden.
Niet-naleving van het eerste lid heeft geen invloed op de bindende aard van de commerciële garantie voor de garant.
```

### civil-code-book-7-2026 p-151eea8559310327779b8d3d (context by lk-c2ebf3c4-7a89-4765-aa5d-9f624fea63d3)

```text
Art. 7.2.68. Informatiedocument voor bepaalde categorieën van consumptiegoederen
De Koning kan, voor de consumptiegoederen of bepaalde categorieën van consumptiegoederen die Hij aanwijst, een gestandaardiseerd informatiedocument opleggen dat de rechten en plichten van de consument toelicht zoals deze afdeling bepaalt. Uiterlijk bij de levering van het consumptiegoed verstrekt de onderneming aan de consument, het gestandaardiseerde informatiedocument op een duurzame gegevensdrager.
```

### civil-code-book-5-obligations-2022 p-6201eacb2b16d6ec7715a24d (context by lk-d3eaa748-87dd-45b5-b718-b1dafbaefb15)

```text
Art. 5.82. Definitie van toerekenbaarheid
De niet-nakoming is toerekenbaar aan de schuldenaar in de zin van artikel 5.225.
```

### civil-code-book-5-obligations-2022 p-7bd549d26cbb47506caeef00 (cited by lk-d3eaa748-87dd-45b5-b718-b1dafbaefb15)

```text
Art. 5.83. Opsomming van de sancties
Tenzij partijen anders overeengekomen zijn, beschikt de schuldeiser over de volgende sancties bij een toerekenbare niet-nakoming van de schuldenaar:
1° het recht op uitvoering in natura van de verbintenis;
2° het recht op herstel van zijn schade;
3° het recht op ontbinding van het contract;
4° het recht op prijsvermindering;
5° het recht om de uitvoering van zijn eigen verbintenis op te schorten.
Met elkaar onverenigbare sancties kunnen niet worden gecumuleerd.
De in werking stelling van de sancties bedoeld in het eerste lid, 1° tot 4°, moet worden voorafgegaan door een ingebrekestelling, overeenkomstig de artikelen 5.231 tot 5.233.
Paragraaf 2. Uitvoering in natura
```

### civil-code-book-5-obligations-2022 p-b2bb1cceb32b81ea2e0e5da1 (context by lk-d3eaa748-87dd-45b5-b718-b1dafbaefb15)

```text
Art. 5.84. Recht op uitvoering in natura
De schuldeiser kan de uitvoering in natura van de verbintenis eisen overeenkomstig de artikelen 5.234 tot 5.236.
```

