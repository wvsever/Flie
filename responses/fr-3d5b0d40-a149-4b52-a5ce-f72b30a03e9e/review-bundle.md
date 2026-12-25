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
  "seconds": 15.4,
  "detail": "run by the remote factory executor at 5cd53addfdfcdcfd0a71bc0cae3d3bfd54b0c69f"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 9.4,
  "detail": "run by the remote factory executor at 5cd53addfdfcdcfd0a71bc0cae3d3bfd54b0c69f"
 }
]
```

## lk-0bf95f62-8143-420e-9109-e76652bd6e80

- inputSha256: `a9c10b87a6a66e515a7515c9549bba33a2323666f44b683df6db5f51099e9a1d`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-a/p-27888d2c0a0489815e29e4f5 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-cebd4326e27a88f31b4785d2 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-dc569a3834620489a02da508 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-678ef1314d89a07e1761b99f (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-13894706699c67e8ae12d0c3 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-24a1683fb97071a42659221f (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-62a424969c50b5880c737b80 (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-3a91be3ac39eb5894fabed00 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-4a9e5ea5e179cd4bc81ce6b5 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-c2c0ae38e398888d86f59aae (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-0da968be700c53621d3c56b2 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-413664857022c437399ab350 (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-79954457e6b2d80951e2e9bf (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-c2885f53596d5e439543c582 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-98757d8e8c1759f5d686f794 (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-690f3e0d762ca1fef3c8bb73 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-3874b65e820b4486bed8247a (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-5b2d817a0ef729f2b1a03ed0 (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-d7cb1aed208936c2a13a36d8 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), fps-employment-posting-sheet-pc124-nl/p-abc0e522e4ff09306949a46f (context), fps-employment-posting-sheet-pc124-nl/p-39d0db25e4bf88ea0d5e4fd7 (cited), fps-employment-posting-sheet-pc124-nl/p-4b35eaa6cf1e59a5b51d03f4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0bf95f62-8143-420e-9109-e76652bd6e80","kind":"obligation","title":"PC 124 board and lodging when daily return home is impossible","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-cebd4326e27a88f31b4785d2","quote":"Wanneer de arbeider werkzaam is op een werkplaats die zo ver van zijn woonplaats verwijderd is, dat hi] onmogelijk dagelijks naar huis kan terugkeren, moet de werkgever hem naar behoren kost en huisvesting verstrekken."},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-dc569a3834620489a02da508","quote":"Art. 32. De werkgever kan zich door uitkering van een vergoeding voor kost en huisvesting per werkdag, van de verplichting voorzien bij artikel 31 kwijten."},{"id":"e3","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-24a1683fb97071a42659221f","quote":"Art. 4. Wanneer de arbeider werkzaam is op een werkplaats die zo"},{"id":"e4","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-62a424969c50b5880c737b80","quote":"Art. 5. De werkgever kan zich door uitkering van een vergoeding"},{"id":"e5","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-c2c0ae38e398888d86f59aae","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e6","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-413664857022c437399ab350","quote":"MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD 23725"},{"id":"e7","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-98757d8e8c1759f5d686f794","quote":"onder het nummer 123026/CO/124)"},{"id":"e8","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-5b2d817a0ef729f2b1a03ed0","quote":"1 juli 2014 en vervangt de hoofdstukken XI, XIV, XVI en XVII van de"},{"id":"e9","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-5b2d817a0ef729f2b1a03ed0","quote":"Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat"},{"id":"e10","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e11","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e12","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-62a424969c50b5880c737b80","quote":"De vergoedingen geldig vanaf 1 juli 2014 bedragen :"},{"id":"e13","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-62a424969c50b5880c737b80","quote":"- huisvestingsvergoeding : 12,47 EUR;"},{"id":"e14","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-62a424969c50b5880c737b80","quote":"- kostvergoeding : 26,11 EUR."},{"id":"e15","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-62a424969c50b5880c737b80","quote":"Deze bedragen worden bij het begin van elk kwartaal aangepast aan"},{"id":"e16","sourceId":"fps-employment-posting-sheet-pc124-nl","passageId":"p-39d0db25e4bf88ea0d5e4fd7","quote":"CAO van 12 juni 2014 (123026)"},{"id":"e17","sourceId":"fps-employment-posting-sheet-pc124-nl","passageId":"p-39d0db25e4bf88ea0d5e4fd7","quote":"Geïndexeerde huisvestingsvergoeding: 16,95 EUR (10/2026)\nGeïndexeerde kostvergoeding: 35,48 EUR (10/2026)"}],"actor":{"text":"PC 124 employer of a worker working at a site so far from home that daily return is impossible.","evidenceIds":["e1","e3"]},"action":{"text":"Must provide proper board and lodging, or may instead pay a board and lodging allowance per working day.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Daily return home is impossible because of the distance.","evidenceIds":["e1","e3"]}],"timing":[{"text":"Arts. 31-32 of the agreement of 13 October 2011 (chapter XVI) applied until 30 June 2014. From 1 July 2014 art. 8 of the PC 124 agreement of 12 June 2014 on various working conditions (123026/CO/124, indefinite duration) replaces chapters XI, XIV, XVI and XVII of the 2011 agreement, and arts. 4 and 5 of the 2014 agreement repeat the duty to provide proper board and lodging when daily return home is impossible and the option to pay a per-working-day allowance instead. That agreement was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 29 April 2015), which reproduces it as its annex; under art. 32 of the Act of 5 December 1968 the decree takes effect from the agreement's entry into force but never more than one year before its publication, so from 1 July 2014.","evidenceIds":["e3","e4","e5","e6","e7","e8","e9","e10","e11"]}],"quantities":[{"text":"Allowance instead of board and lodging (art. 5 of 123026/CO/124): from 1 July 2014 lodging allowance EUR 12.47 and board allowance EUR 26.11 per working day as base amounts, adjusted at the start of each quarter to the consumer price index; the full indexation rule (starting index 100.355, steps of EUR 0.02 and EUR 0.05) is recorded in lk-a82a0bfb-4ea3-432e-b293-e200488e98bd. Indexed amounts for October 2026 according to the FPS Employment posting sheet for PC 124 (Dutch version, last changed 13 October 2026; guidance, not law): lodging EUR 16.95 and board EUR 35.48 per working day; they were not recomputed from the index figures.","evidenceIds":["e12","e13","e14","e15","e16","e17"]}],"limitations":["Archived Belgisch Staatsblad text of the royal decree of 20 September 2012 making binding the PC 124 collective agreement of 13 October 2011 on working conditions (in force 1 January 2011, indefinite duration per Art. 35). Chapter XVI (arts. 31-32) was replaced from 1 July 2014 by arts. 4-5 of agreement 123026/CO/124, which repeat the rule (see timing).","The archived text contains an OCR defect ('hi]' for 'hij'). 'Impossible' is not quantified.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule.","Follow-up 2026-12-09 [wording corrected 2026-12-11: the 2011 text is history from 1 July 2014 and arts. 4 and 5 of agreement 123026/CO/124 carry the same rule now; see timing]: The FPS Employment posting sheet for PC 124 (guidance, EN and FR, latest modification 13/10/2026, passages p-c4d553fb5bbca9df40fa5cb1, p-39503ec3858501d21cafc093, p-c159ab0b42f9f54164fee580; FR p-ac99cfdccdfe9ea8d0499e3b, p-1eff2d88249700b155883a44) gives board and lodging under a PC 124 agreement of 12 June 2014 (123026/CO/124), in force 1 July 2014 for an indefinite period, made binding, according to the sheet, by royal decree of 21 April 2015 (Gazette 8 May 2015). [Corrected 2026-12-10: the agreement and its binding decree are now archived; it replaced chapter XVI, and the decree is of 10 April 2015, Gazette 29 April 2015.] The current rule as the sheet gives it is lk-d942da52-c3f2-494c-b5a4-cb5241019c29 (guidance); for posted workers see lk-506b6c2c-6180-44c1-8489-fe60bf28ba48. As summarised by the sheet, arts. 4 and 5 of the 2014 agreement keep the same rule: proper board and lodging when daily return home is impossible, or a daily allowance instead.","Update 2026-12-10: the PC 124 agreement of 12 June 2014 on various working conditions (123026/CO/124) is archived as pc124-cao-2014-06-12-board-lodging and was read. Its art. 8 puts it in force on 1 July 2014 and replaces chapters 11, 14, 16 and 17 of the agreement of 13 October 2011 (protective clothing, tools, board and lodging, medical selection and tachograph). Board and lodging is chapter 16 (arts. 31-32). Arts. 4 and 5 of the 2014 agreement repeat this rule in the same words, so the 2011 text recorded here is history from 1 July 2014; its binding royal decree is now archived (see the follow-up of 2026-12-10).","Follow-up 2026-12-10: the royal decree of 10 April 2015 making agreement 123026/CO/124 generally binding is now archived as pc124-cao-binding-2015-04-10-working-conditions-123026 (Gazette of 29 April 2015, pages 23725 to 23728, French and Dutch in two columns) and was read; a timing entry quoting it and art. 32 of the Act of 5 December 1968 was added, and arts. 4 and 5 of the annexed text (evidence from the Gazette) were added to the actor, action and condition. This replaces the earlier statements that the 2014 agreement or its binding decree was not archived or not checked. The decree date and Gazette date in the FPS Employment posting sheet (guidance: royal decree of 21 April 2015, Gazette 8 May 2015) are wrong; the Gazette shows 10 April 2015 and 29 April 2015. The start of general binding force (1 July 2014) follows from applying art. 32 to the dates in the decree and the agreement. The only later amendment of 123026 seen in the archive is the agreement of 30 September 2019 (155211/CO/124, printed on the first page of pc124-cao-binding-2020-03-06-worker-categories-155214, passage p-96e003066a128ab2a4de4261), which adds a chapter Vbis (code 95 driver training costs borne by the employer, from 1 September 2019) and changes nothing else; amendments after 2019 were not searched for.","LR5 improvement 2026-12-11: stale notes corrected (no claim changed). The 2026-12-09 follow-up no longer says the rule is 'probably historical; do not use as the current rule', and the 2026-12-10 update no longer says the follow-up calls board and lodging chapter 14: the timing entry establishes from the archived royal decree of 10 April 2015 that arts. 4 and 5 of 123026/CO/124 carry the same rule from 1 July 2014; amendments after 2019 were not searched for.","LR5 improvement 2026-12-11: added a quantity with the art. 5 base amounts of 123026/CO/124 (EUR 12.47 lodging, EUR 26.11 board per working day from 1 July 2014) and the quarterly indexation, cross-referring to lk-a82a0bfb-4ea3-432e-b293-e200488e98bd for the full rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-10-01","evidenceIds":["e17","e8"],"note":"FPS Employment posting sheet for joint committee 124: the indexed amounts quoted (accommodation EUR 16.95, board EUR 35.48) are labelled 10/2026. The duty itself and the base amounts, in agreement 123026, arts. 4 and 5, apply since 1 July 2014. The date here is the start of the indexed amounts, which rests on official guidance; other amounts applied in earlier quarters."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text, but the amounts are adjusted at the start of each quarter; later amounts not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-138d7efb-e296-4da6-908d-b6dccf6f4f6f

- inputSha256: `51f8f514b2d4953086916d4fd74a8fe1371eda6ddfdf80caf54ad8f6179a2776`
- dependencyDigests: `{}`
- passages: pc200-cao-2016-06-09-eco-cheques/p-620c5320028427d2d4bfcca8 (cited), pc200-cao-2016-06-09-eco-cheques/p-3b1cdb2f7947869cd0807250 (cited), pc200-cao-2016-06-09-eco-cheques/p-61dff09d5458e92c04c4cc40 (context), pc200-cao-2016-06-09-eco-cheques/p-34d9ba5fd49171cf5ff623a9 (context), pc200-cao-2016-06-09-eco-cheques/p-13de81aa5b4d40712c2bb84e (cited), pc200-cao-2016-06-09-eco-cheques/p-d7d6f8ff3ad211ec3796e0c1 (context), pc200-cao-2016-06-09-eco-cheques/p-64686182cd6716db9ddb2a78 (context), pc200-cao-2016-06-09-eco-cheques/p-0507730ed4c77ccfa2a5e094 (cited), pc200-cao-2016-06-09-eco-cheques/p-3854d7ea672d350a6910895c (context), pc200-cao-2016-06-09-eco-cheques/p-a1f767dc75af3c58496caa06 (cited), pc200-cao-2016-06-09-eco-cheques/p-845a8fb1a69341c036f22bff (cited), pc200-eco-cheques-binding-royal-decree-2017-01-31/p-38e4b3d77ffa13404436014e (cited), pc200-eco-cheques-binding-royal-decree-2017-01-31/p-e303ca8e2325e6cc0ff0de9d (cited), pc200-eco-cheques-binding-royal-decree-2017-01-31/p-4eafb370bbe0e66c997103d1 (cited), pc200-eco-cheques-binding-royal-decree-2017-01-31/p-fafe3a6540baf7a7f0100cfd (cited), pc200-eco-cheques-binding-royal-decree-2017-01-31/p-80a4c54b3a3cb88a0e8dc9f6 (context), pc200-eco-cheques-binding-royal-decree-2017-01-31/p-b83f6befd6cd97856f167943 (context), pc200-eco-cheques-binding-royal-decree-2017-01-31/p-75c6aa91a65011fea1d540a9 (cited), pc200-eco-cheques-binding-royal-decree-2017-01-31/p-edf7e2253d245d8c2bc7b3ad (context), cao-deposit-notice-2026-04-23/p-9826725a4a6b2df2609045f3 (context), cao-deposit-notice-2026-04-23/p-0f3684be46b33186f3665cc8 (cited), cao-deposit-notice-2026-04-23/p-d89aac6f7201353e472b3605 (context), pc200-eco-cheques-binding-royal-decree-2017-01-31/p-2aed4c3521dce96553481cd6 (context), pc200-eco-cheques-binding-royal-decree-2017-01-31/p-32ad89676890064fc8ccc54f (cited), pc200-eco-cheques-binding-royal-decree-2017-01-31/p-c5b82f31d64aed4f1a6736dd (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-138d7efb-e296-4da6-908d-b6dccf6f4f6f","kind":"exception","title":"PC 200 eco-cheques (agreement of 9 June 2016, 134425/CO/200): a company may convert them into an equivalent benefit from the following year if it does so by 31 October of the year the eco-cheques were paid (new companies by 31 May of their first payment year), by written agreement with the union delegation or, without one, by prior information to the employees; the converted benefit may not cost more than the sector scheme; otherwise the sector fallback applies; an amending agreement 198967 from 1 June 2026 is listed in a deposit notice but not archived","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-620c5320028427d2d4bfcca8","quote":"W: 134425/CO/200"},{"id":"e2","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-620c5320028427d2d4bfcca8","quote":"Regist.-Enregistr.: 03/08/2016"},{"id":"e3","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-3b1cdb2f7947869cd0807250","quote":"toepassing op de werkgevers en op de bedienden"},{"id":"e4","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-3b1cdb2f7947869cd0807250","quote":"die onder de bevoegdheid van het Aanvullend"},{"id":"e5","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-3b1cdb2f7947869cd0807250","quote":"Paritair Comité voor de Bedienden behoren."},{"id":"e6","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-13de81aa5b4d40712c2bb84e","quote":"treedt in werking op 1 juli 2016. Zij werd"},{"id":"e7","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-13de81aa5b4d40712c2bb84e","quote":"gesloten voor onbepaalde duur en kan door"},{"id":"e8","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-0507730ed4c77ccfa2a5e094","quote":"§1 De voordelen uit dit akkoord kunnen tot"},{"id":"e9","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-0507730ed4c77ccfa2a5e094","quote":"uiterlijk_31 oktober van het jaar waarin"},{"id":"e10","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-0507730ed4c77ccfa2a5e094","quote":"in een gelijkwaardig voordeel met ingang van het"},{"id":"e11","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-0507730ed4c77ccfa2a5e094","quote":"31 mei van het jaar waarin ze de eerste uitbetaling"},{"id":"e12","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-0507730ed4c77ccfa2a5e094","quote":"dit via een schriftelijk akkoord met de syndicale"},{"id":"e13","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-0507730ed4c77ccfa2a5e094","quote":"syndicale vertegenwoordiging gebeurt dit via een"},{"id":"e14","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-0507730ed4c77ccfa2a5e094","quote":"voorafgaandelijke informatie door de werkgever"},{"id":"e15","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-0507730ed4c77ccfa2a5e094","quote":"Bij gebrek hieraan uiterlijk op deze datum is de"},{"id":"e16","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-0507730ed4c77ccfa2a5e094","quote":"suppletieve sectorale regeling van toepassing"},{"id":"e17","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-a1f767dc75af3c58496caa06","quote":"§2 De totale patronale kost van de omgezette"},{"id":"e18","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-a1f767dc75af3c58496caa06","quote":"voordelen mag in geen geval hoger zijn dan de"},{"id":"e19","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-a1f767dc75af3c58496caa06","quote":"sectorale suppletieve stelsel, alle lasten"},{"id":"e20","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-a1f767dc75af3c58496caa06","quote":"In dat kader kan van de schijven van het sectoraal"},{"id":"e21","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-845a8fb1a69341c036f22bff","quote":"hebben op de omzetting van de ecocheques."},{"id":"e22","sourceId":"pc200-eco-cheques-binding-royal-decree-2017-01-31","passageId":"p-38e4b3d77ffa13404436014e","quote":"Inhoudstafel van 14 februari 2017"},{"id":"e23","sourceId":"pc200-eco-cheques-binding-royal-decree-2017-01-31","passageId":"p-e303ca8e2325e6cc0ff0de9d","quote":"31 JANUARI 2017. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 9 juni 2016"},{"id":"e24","sourceId":"pc200-eco-cheques-binding-royal-decree-2017-01-31","passageId":"p-4eafb370bbe0e66c997103d1","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 9 juni 2016"},{"id":"e25","sourceId":"pc200-eco-cheques-binding-royal-decree-2017-01-31","passageId":"p-fafe3a6540baf7a7f0100cfd","quote":"(Overeenkomst geregistreerd op 3 augustus 2016 onder het nummer 134425/CO/200)"},{"id":"e26","sourceId":"pc200-eco-cheques-binding-royal-decree-2017-01-31","passageId":"p-75c6aa91a65011fea1d540a9","quote":"kunnen tot uiterlijk 31 oktober van het jaar waarin ecocheques werden uitbetaald omgezet worden in een gelijkwaardig voordeel met ingang van het daaropvolgende jaar."},{"id":"e27","sourceId":"cao-deposit-notice-2026-04-23","passageId":"p-0f3684be46b33186f3665cc8","quote":"PARITAIR COMITE VOOR DE STOFFERING EN DE HOUTBEWERKING\nCollectieve arbeidsovereenkomst gesloten op 11/03/2026, neergelegd op 17/03/2026 en geregistreerd op 31/03/2026."},{"id":"e28","sourceId":"cao-deposit-notice-2026-04-23","passageId":"p-0f3684be46b33186f3665cc8","quote":"Wijziging van de cao van 9 juni 2016 betreffende de"},{"id":"e29","sourceId":"cao-deposit-notice-2026-04-23","passageId":"p-0f3684be46b33186f3665cc8","quote":"- wijziging van overeenkomst nummer 134425 van 09/06/2016\n- geldigheidsduur : m.i.v. 01/06/2026, voor onbepaalde duur\n- registratienummer : 198967/CO/1260000."},{"id":"e30","sourceId":"pc200-eco-cheques-binding-royal-decree-2017-01-31","passageId":"p-32ad89676890064fc8ccc54f","quote":"Art. 8. Onderhavige collectieve arbeidsovereenkomst treedt in werking op 1 juli 2016."},{"id":"e31","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan"},{"id":"e32","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e33","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"Employers within the competence of PC 200, with the union delegation of the white-collar employees where there is one.","evidenceIds":["e3","e4","e5","e12"]},"action":{"text":"The benefits of the agreement may be converted into an equivalent benefit, taking effect from the year after the year in which eco-cheques were paid; the company-level consultation may only cover this conversion.","evidenceIds":["e8","e9","e10","e21"]},"conditions":[{"text":"In companies with a union delegation for white-collar staff the conversion requires a written agreement with that delegation; in companies without one, prior information by the employer to the white-collar employees.","evidenceIds":["e12","e13","e14"]},{"text":"The total employer cost of the converted benefits may in no case exceed the total employer cost of the sector fallback scheme's bands, all employer charges included; within that limit the bands may be departed from.","evidenceIds":["e17","e18","e19","e20"]}],"exceptions":[{"text":"If no conversion is arranged by the deadline, the supplementary sector scheme (the eco-cheques of lk-2e2aca63-c412-4f4c-877f-2a95b418d83a) applies.","evidenceIds":["e15","e16"]}],"timing":[{"text":"Deadline: 31 October of the year in which the eco-cheques were paid, for effect from the following year; for new companies, 31 May of the year in which they would make their first payment. Agreement in force 1 July 2016 for an indefinite period (registered 3 August 2016, 134425/CO/200).","evidenceIds":["e9","e10","e11","e6","e7","e1","e2"]},{"text":"Generally binding by royal decree of 31 January 2017 (art. 1), Gazette 14 February 2017; the annexed agreement is the one registered on 3 August 2016 under 134425/CO/200. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 July 2016, less than a year before 14 February 2017, so it is generally binding on all PC 200 employers and their white-collar employees (art. 31 of that Act) from 1 July 2016.","evidenceIds":["e22","e23","e24","e25","e26","e30","e31","e32","e33"]},{"text":"Possible amendment from 1 June 2026 (unresolved): the Gazette deposit notice of 23 April 2026 lists an agreement concluded on 11 March 2026 (deposited 17 March 2026, registered 31 March 2026) whose subject is the amendment of the agreement of 9 June 2016 on eco-cheques for white-collar employees, 'wijziging van overeenkomst nummer 134425 van 09/06/2016', valid from 1 June 2026 for an indefinite period, registration 198967/CO/1260000. The notice prints it under the heading of the joint committee for upholstery and woodworking (PC 126) with a PC 126 registration suffix, although 134425 is the PC 200 agreement (e1); the notice is internally inconsistent on the committee. The text of agreement 198967 and any binding royal decree are not archived, so whether, and how, the conversion regime recorded here (deadlines of 31 October and 31 May, consultation route, cost ceiling) changed from 1 June 2026 is unknown; the record is confirmed only for the period up to 31 May 2026.","evidenceIds":["e27","e28","e29","e1"]}],"limitations":["Source: deposited bilingual text of the PC 200 agreement of 9 June 2016 on eco-cheques (pc200-cao-2016-06-09-eco-cheques, CAO, VERIFIED; deposited 23 June 2016, registered 3 August 2016 under 134425/CO/200), read 9 December 2026. The agreement was made generally binding by royal decree of 31 January 2017, published in the Belgian Official Gazette of 14 February 2017 (pc200-eco-cheques-binding-royal-decree-2017-01-31, Justel/Gazette Dutch text, LEGISLATION, read 9 December 2026), so it binds every PC 200 employer, not only members of the signatory organisations. The annexed text matches the deposited text article by article (same amounts, bands, June payment, June-May reference period, conversion deadlines, cost ceiling, information duties and art. 8). Differences of form only: the Gazette names the former committee 'Aanvullend Nationaal Paritair Comité voor de bedienden' where the deposited copy says 'PC 218'/'m.218', writes the dates in full (1 april 2015) and the amounts as '250 EUR', and has no underscore in 'uiterlijk 31 oktober'. The text of no later PC 200 agreement amending or replacing this one is archived (the only PC 200 eco-cheque agreement text in scripts/legal-sources.ts is this one), but the Gazette deposit notice of 23 April 2026 (cao-deposit-notice-2026-04-23) lists agreement 198967 of 11 March 2026 amending 134425 from 1 June 2026 (see the timing entry and the unresolved reference); its content is unknown, so this text is confirmed only up to 31 May 2026. Whether FOD WASO lists further amendments was not verified here (open point).","Scope: the agreement binds every employer within the competence of the auxiliary joint committee for white-collar workers (PC 200) and its white-collar employees (art. 1), so it also covers the white-collar (office, site-management, technical) staff of construction companies, who fall under PC 200 when no other joint committee is competent (lk-864b7114-818c-4e3b-afd6-127fb496bb51); the manual workers of those companies fall under PC 124, whose sector eco-cheques ended on 31 March 2026 (last grant in May 2026) for employers bound by the agreement of 19 March 2026 (199088/CO/124); for other PC 124 employers that end is unknown, because the agreement of 26 June 2023 (181687/CO/124) was made generally binding by the royal decree of 12 September 2024 and no repeal of that decree is archived (lk-30cb5482-0dde-44c4-8039-0b2ab66c28fa). Which joint committee covers an employee is the company's own setting, not something Flie infers.","'Gelijkwaardig voordeel' (equivalent benefit) is not defined beyond the employer-cost ceiling; whether a given benefit is exempt from social security or tax depends on its own rules, not on this agreement. The Dutch text has an underscore in 'uiterlijk_31 oktober' from the deposited copy.","Art. 7 of the agreement binds the unions represented in PC 200 not to make further demands on these matters at sector or company level while it is in force (social peace clause; not quoted).","For Flie: out of scope; Flie does not grant, convert or calculate eco-cheques. Contract dates, working-time fractions and approved absences held in Flie could be inputs for the payroll provider. Research proposition based on the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-12: the Gazette deposit notice of 23 April 2026 (cao-deposit-notice-2026-04-23) lists agreement 198967 of 11 March 2026 amending 134425 from 1 June 2026 (labelled PC 126 although 134425 is the PC 200 agreement); see the timing entry and the unresolved DEPENDS_ON reference, as in lk-d1a0d09a-3f1d-4aa0-9c69-e3bbbbfe5628. The conversion rules are confirmed only up to 31 May 2026; whether the 31 October 2026 deadline, the consultation route or the cost ceiling still apply to a conversion decided after that date depends on 198967, whose content was not inferred."],"unresolvedReferences":[{"type":"DEPENDS_ON","citation":"Collective agreement of 11 March 2026 amending agreement 134425 of 9 June 2016 on eco-cheques for white-collar employees, registered 198967/CO/1260000, valid from 1 June 2026 for an indefinite period (Gazette deposit notice of 23 April 2026); text and any binding royal decree not archived","sourceId":"cao-deposit-notice-2026-04-23","evidenceIds":["e27","e28","e29"],"note":"Whether the conversion rules recorded here (31 October / 31 May deadlines, consultation route, cost ceiling) still apply from 1 June 2026 depends on the content of 198967, which is unknown. The notice labels the agreement PC 126 (heading and registration suffix) although 134425 is the PC 200 agreement; this inconsistency is unresolved."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-07-01","evidenceIds":["e6"],"note":"The PC 200 agreement of 9 June 2016 (134425/CO/200) states that it enters into force on 1 July 2016 (art. 8). The agreement was made generally binding by a royal decree published on 14 February 2017."},"applicationUntil":{"status":"UNKNOWN","note":"The agreement was concluded for an indefinite period, but a deposit notice of 23 April 2026 lists an amending agreement of 11 March 2026 (no. 198967) from 1 June 2026. Its text is not archived, so it is unknown whether this wording still applies after 31 May 2026."},"verifiedOn":"2026-12-24"}}
```

## lk-184a284d-0122-40b1-b4f1-5dfc6732683f

- inputSha256: `929670880cecee630a1b7e9b6af5d83d6ce22b144794245413317b6da69fb7cd`
- dependencyDigests: `{}`
- passages: pc124-travel-cao-2019-binding-2020-09-06/p-b2e31b08ac953248532881dc (context), pc124-travel-cao-2019-binding-2020-09-06/p-2ea7b7bdf00ece43f5a51340 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-a53255fc3d1bd0c39471a5c5 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-8f1e22026bff8b2811e48e85 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-e039303bf87e4359f6a75525 (context), pc124-travel-cao-2019-binding-2020-09-06/p-47a0d51bd5e07fe4c6e6d87e (cited), pc124-travel-cao-2019-binding-2020-09-06/p-1e2cfa2094d9c720769c7c00 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-f225974f6fee2172acb7043b (cited), pc124-travel-cao-2019-binding-2020-09-06/p-f0ca026f5264d89acb617943 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-5b840e083428d4c78d360f4c (cited), pc124-travel-cao-2019-binding-2020-09-06/p-49dfe9b21cff230147645817 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-184a284d-0122-40b1-b4f1-5dfc6732683f","kind":"reference","title":"Royal decree of 6 September 2020 (Gazette 7 October 2020) declares generally binding the PC 124 travel-cost CAO of 30 September 2019 (156421/CO/124)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-2ea7b7bdf00ece43f5a51340","quote":"6 SEPTEMBER 2020. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 30 september 2019"},{"id":"e2","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-2ea7b7bdf00ece43f5a51340","quote":"Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comit"},{"id":"e3","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-2ea7b7bdf00ece43f5a51340","quote":"Gelet op het verzoek van het Paritair Comit"},{"id":"e4","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-a53255fc3d1bd0c39471a5c5","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 30 september 2019"},{"id":"e5","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-a53255fc3d1bd0c39471a5c5","quote":"betreffende de tegemoetkoming in de reiskosten."},{"id":"e6","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-8f1e22026bff8b2811e48e85","quote":"(Overeenkomst geregistreerd op 16 januari 2020 onder het nummer 156421/CO/124)"},{"id":"e7","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-1e2cfa2094d9c720769c7c00","quote":"Beeld van het Belgisch Staatsblad (pdf) van 7 oktober 2020"},{"id":"e8","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-f0ca026f5264d89acb617943","quote":"Deze collectieve arbeidsovereenkomst vervangt de collectieve arbeidsovereenkomst van 12 juni 2014"},{"id":"e9","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-5b840e083428d4c78d360f4c","quote":"de bepalingen van artikelen 1 en 10 uitwerking vanaf 1 januari 2019"},{"id":"e10","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-f225974f6fee2172acb7043b","quote":"Art. 12. § 1. Deze collectieve arbeidsovereenkomst treedt in werking op 1 december 2019"},{"id":"e11","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e12","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e13","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-47a0d51bd5e07fe4c6e6d87e","quote":"§ 4. In afwijking van § 1 heeft de bepaling van artikel 5, § 5 slechts uitwerking op het ogenblik van de inwerkingtreding van het koninklijk besluit waarbij het grensbedrag van de mobiliteitsvergoeding, bepaald in het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, minimaal wordt verhoogd tot 0,1579 EUR."}],"actor":{"text":"The King (royal decree of 6 September 2020, on the request of the Joint Committee for the construction industry, PC 124).","evidenceIds":["e1","e3"]},"action":{"text":"Declares generally binding the PC 124 collective agreement of 30 September 2019 on the contribution to travel costs, reproduced as an annex to the decree.","evidenceIds":["e1","e4","e5"]},"conditions":[{"text":"Adopted under the Act of 5 December 1968 on collective agreements and joint committees, in particular its art. 28, at the request of the joint committee.","evidenceIds":["e2","e3"]}],"timing":[{"text":"Decree dated 6 September 2020; published in the Belgian Official Gazette of 7 October 2020 (Gazette PDF reference on the archived page).","evidenceIds":["e1","e7"]},{"text":"The annexed agreement (registered 16 January 2020, 156421/CO/124) replaces the travel-cost CAO of 12 June 2014; its arts. 1 and 10 take effect from 1 January 2019 (art. 12 §§ 2-3; its general entry into force, 1 December 2019, is in art. 12 § 1, recorded in existing proposition lk-9292201f-6ad0-475f-b1c2-eee0cf0b99a3).","evidenceIds":["e6","e8","e9"]},{"text":"Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but never more than one year before its publication. Published on 7 October 2020, the decree gives the agreement general binding effect from its entry into force on 1 December 2019 (art. 12, § 1), less than one year before publication; arts. 1 and 10, which the agreement makes effective from 1 January 2019 (art. 12, § 3), bind generally only from 7 October 2019.","evidenceIds":["e7","e9","e10","e11","e12"]},{"text":"By derogation from art. 12, § 1, art. 5, § 5 of the annexed agreement takes effect only when the royal decree enters into force that raises the ceiling for the mobility allowance in the royal decree of 28 November 1969 to at least EUR 0.1579; until then the earlier driver rules listed in art. 12, § 4 stay in force, with EUR 0.1316 per kilometre (rule recorded in lk-4c0758e1-a6d5-407f-b86e-24cff272902b).","evidenceIds":["e13"]}],"limitations":["Research package rq-ee324df86c968725d52f71e877e291fd. Assigned passages cited here: p-2ea7b7bdf00ece43f5a51340 (title and preamble), p-a53255fc3d1bd0c39471a5c5 (art. 1), p-8f1e22026bff8b2811e48e85 (art. 2 and annex heading), p-f0ca026f5264d89acb617943 (annex art. 12 § 2) and p-5b840e083428d4c78d360f4c (annex art. 12 § 3); p-1e2cfa2094d9c720769c7c00 (page footer with the Gazette image link) is context.","The substantive annex articles in this package (arts. 2 § 1, 2 § 2, 3, 4, 5 § 1, 5 § 5, 9, 10, 12 § 4) state the same rules already recorded from the deposited CAO (source pc124-cao-2019-09-30-travel) in existing propositions lk-940116fc-c2fe-44fd-b947-c654e43af560 (art. 2), lk-ce83c28d-5293-42c2-acc3-f4278fcfb23c (art. 3), lk-9747ec07-467f-4889-8ef5-66d5a5dcd787 (art. 4), lk-110377b1-8485-4e3d-a7bd-856be708a419 (art. 5 §§ 1-3), lk-4da50b71-aa03-4c62-a61d-d3dfbc2ae778 (art. 5 §§ 5-6), lk-c065dfa8-d7d3-4033-aba4-daff86430744 (art. 9), lk-dc69134c-7ddd-4499-a07d-0bf5ae5fcc5e (art. 10, original text), lk-9292201f-6ad0-475f-b1c2-eee0cf0b99a3 (art. 12 §§ 1-3) and lk-4c0758e1-a6d5-407f-b86e-24cff272902b (art. 12 § 4); the Gazette annex wording was compared with those propositions and no difference in substance was found, so they are not duplicated.","Later amendments: the agreement was amended by the PC 124 CAOs of 26 June 2023 (181686/CO/124, generally binding by royal decree of 1 September 2024, archived as pc124-travel-cao-binding-2024-09-01) and 5 February 2026 (198496/CO/124; no binding royal decree archived). The 2019 table amounts and the 43,000 km mobility-day threshold were changed by those agreements.","A royal decree declaring a joint-committee agreement generally binding under art. 28 of the Act of 5 December 1968 extends its normative provisions to all employers and workers within the committee's scope; that general effect is stated from the Act's mechanism and the decree's wording, and the date from which the binding effect runs follows from art. 32 of the Act (see timing: 1 December 2019; arts. 1 and 10 from 7 October 2019) [corrected LR5 2026-12-11; earlier text: not verified from the Act's text].","The Gazette publication date is taken from the archived page footer; the decree text itself does not state it.","For Flie, this decree is the evidence that the 2019 travel-cost rules (mileage allowances, monthly kilometre detail, mobility day) bind every PC 124 employer, not only members of signatory organisations.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: a timing entry quoting art. 32 of the Act of 5 December 1968 (e11, e12) and art. 12, § 1 of the annexed agreement (e10) was added: the decree, published on 7 October 2020, binds the agreement generally from 1 December 2019; the retroactive effect of arts. 1 and 10 from 1 January 2019 binds generally only from 7 October 2019. The limitation saying the binding date was not verified from the Act was corrected and its double comma removed.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the delayed effect of art. 5, § 5, under art. 12, § 4, is stated in the timing."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-12-01","evidenceIds":["e7","e10","e11","e12"],"note":"Start of the general binding force: the agreement of 30 September 2019 is in force from 1 December 2019 (art. 12, § 1) and the decree was published on 7 October 2020, less than one year later (Act of 5 December 1968, art. 32). As the record says, arts. 1 and 10 bind from 7 October 2019, and art. 5, § 5 only from a later date that depends on another royal decree."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text. The content of the agreement was amended by the agreements of 26 June 2023 (181686) and 5 February 2026 (198496)."},"verifiedOn":"2026-12-24"}}
```

## lk-1d03b9ac-7087-448d-8b51-6aa666b3bead

- inputSha256: `e92110ed6978313216e8250eceaace437add62642a5c6c4c0ac7d00a656f1d4e`
- dependencyDigests: `{}`
- passages: pc124-wage-scales-cao-binding-2015-04-10/p-5872aa79f2686d24bb20b939 (context), pc124-wage-scales-cao-binding-2015-04-10/p-e2b8c5b88e47eeee9a034075 (cited), pc124-wage-scales-cao-binding-2015-04-10/p-00407e8b060a8b7ea89297ad (context), pc124-wage-scales-cao-binding-2015-04-10/p-99713c8655cb1befaf26bedd (context), pc124-wage-scales-cao-binding-2015-04-10/p-069a7d65cf9989efc6ed0de6 (cited), pc124-wage-scales-cao-binding-2015-04-10/p-6926ea9932cf28451ca813cd (context), pc124-wage-scales-cao-binding-2015-04-10/p-d5eba4aea34d80da9eaa7685 (context), pc124-wage-scales-cao-binding-2015-04-10/p-efd654be7d561dbf05b1eae7 (cited), pc124-wage-scales-cao-binding-2015-04-10/p-39ac4e92aa0e38a268a17fbc (context), programme-act-2026/p-f213934d6810efc081cd4681 (cited), programme-act-2026/p-4706fdcae1579d7590d21e03 (cited), programme-act-2026/p-d42c6588c92330adc657a591 (cited), programme-act-2026/p-92c633ae72c8adfefd68aa51 (context), programme-act-2026/p-7112f73158e086df0f18ea08 (context), programme-act-2026/p-da9119f4a57261d0a5799a49 (cited), programme-act-2026/p-385220488e8a6cbcf6a31f8f (context), programme-act-2026/p-b6ccf84820ed6d103e96b3a9 (cited), programme-act-2026/p-385d25ca99d1d9232e71ebd3 (context), pc124-wage-scales-cao-binding-2015-04-10/p-372a1a2ae52f30f5b81e6fbd (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), programme-act-2026/p-74d8ff1a3571aa807755d5f4 (context), programme-act-2026/p-5769e094b53bee7945bbdfe1 (cited), programme-act-2026/p-d216b62af9b6c4206b22a63f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1d03b9ac-7087-448d-8b51-6aa666b3bead","kind":"obligation","title":"PC 124 wage-scales CAO 2014 art. 6, fourth paragraph (generally binding, royal decree of 10 April 2015): an employer paying above the minimum adds the agreed increases, including quarterly index adjustments, to all wages actually paid, the index part subject since 1 June 2026 to the statutory wage moderation (Programme Act of 30 May 2026)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-e2b8c5b88e47eeee9a034075","quote":"Zo de werkgever hogere lonen uitkeert, dan moeten de bij overeenkomst bepaalde verhogingen, inclusief de kwartaalaanpassingen ten gevolge van de koppeling van de minimumlonen aan het gezondheidsindexcijfer, gevoegd worden bij al de lonen die werkelijk uitbetaald worden op het ogenblik waarop de wijziging intreedt."},{"id":"e2","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-e2b8c5b88e47eeee9a034075","quote":"De loonsverhogingen ten gevolge van de wijzigingen van de minimumlonen en de effectieve lonen gaan in op de in artikel 4 opgegeven datum."},{"id":"e3","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-e2b8c5b88e47eeee9a034075","quote":"Onverminderd het bepaalde in de volgende zin, is de werkgever in orde met zijn verplichtingen"},{"id":"e4","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-069a7d65cf9989efc6ed0de6","quote":"Deze collectieve arbeidsovereenkomst treedt in werking op 1 juli 2014 en vervangt de hoofdstukken 2, 5, 6, 7 en 8 van de collectieve arbeidsovereenkomst van 13 oktober 2011 betreffende de arbeidsvoorwaarden"},{"id":"e5","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-efd654be7d561dbf05b1eae7","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 12 juni 2014"},{"id":"e6","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-e2b8c5b88e47eeee9a034075","quote":"Voor de ondernemingen waar de betaalperioden niet op de eerste dag van de maand beginnen te lopen, geldt de regel dat de loonaanpassingen ten gevolge van de koppeling aan het gezondheidsindexcijfer van kracht worden met ingang van de eerstkomende betaalperiode na de wijziging."},{"id":"e7","sourceId":"programme-act-2026","passageId":"p-4706fdcae1579d7590d21e03","quote":"Vanaf 1 juni 2026 hebben de wettelijke, reglementaire en statutaire bepalingen evenals de bedingen van de individuele en collectieve arbeidsovereenkomsten en eenzijdige beslissingen, die voorzien in de koppeling van de baremieke en reële basislonen aan een indexeringsmechanisme, slechts uitwerking ten belope van 2 procent van het referteloon begrensd tot een bedrag van 4000 euro."},{"id":"e8","sourceId":"programme-act-2026","passageId":"p-f213934d6810efc081cd4681","quote":"Art. 58. De bepalingen van dit hoofdstuk zijn van toepassing op de personen bedoeld in artikel 57 wiens referteloon het bedrag van 4000 euro overschrijdt.\nOm de in het eerste lid bedoelde overschrijding te bepalen, wordt het referteloon beoordeeld op het moment waarop het indexeringsmechanisme wordt toegepast."},{"id":"e9","sourceId":"programme-act-2026","passageId":"p-da9119f4a57261d0a5799a49","quote":"bepaald door het uurloon te vermenigvuldigen met de voltijdse wekelijkse arbeidsduur voor de functie, vermenigvuldigd met dertien en gedeeld door drie."},{"id":"e10","sourceId":"programme-act-2026","passageId":"p-da9119f4a57261d0a5799a49","quote":"of wanneer het contractueel loon hoger is dan het baremiek basisloon."},{"id":"e11","sourceId":"programme-act-2026","passageId":"p-4706fdcae1579d7590d21e03","quote":"door de optelling van de indexpercentages die sinds de aanvang van de matigingsperiode van toepassing zijn, zou zijn geïndexeerd tot een totaal van 2 procent."},{"id":"e12","sourceId":"programme-act-2026","passageId":"p-4706fdcae1579d7590d21e03","quote":"hoger is dan 2 procent, wordt het volledige referteloon geïndexeerd ten belope van het verschil tussen dit reële indexeringspercentage en 2 procent.\n§ 5. Vanaf het ogenblik waarop het effect van de loonmatiging overeenkomstig paragrafen 2 en 3 is bereikt, hebben de in paragraaf 1 bedoelde indexeringsmechanismen opnieuw volledige uitwerking."},{"id":"e13","sourceId":"programme-act-2026","passageId":"p-d42c6588c92330adc657a591","quote":"Art. 60. § 1. Vanaf 1 januari 2028 hebben de wettelijke, reglementaire en statutaire bepalingen evenals de bedingen van de individuele en collectieve arbeidsovereenkomsten en eenzijdige beslissingen"},{"id":"e14","sourceId":"programme-act-2026","passageId":"p-b6ccf84820ed6d103e96b3a9","quote":"toe te passen overeenkomstig de bepalingen van deze wet. Elk tegenstrijdig beding wordt als niet-bestaande beschouwd."},{"id":"e15","sourceId":"programme-act-2026","passageId":"p-da9119f4a57261d0a5799a49","quote":"5° tweede matigingsperiode: periode die aanvangt op 1 januari 2028 of op de dag vastgesteld door de Koning in toepassing van artikel 60, § 7"},{"id":"e16","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-372a1a2ae52f30f5b81e6fbd","quote":"Inhoudstafel van 6 mei 2015"},{"id":"e17","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e18","sourceId":"programme-act-2026","passageId":"p-5769e094b53bee7945bbdfe1","quote":"Publicatie: 1 juni 2026"}],"actor":{"text":"A PC 124 employer that pays its workers wages higher than the art. 4 minimum wages of the wage-scales agreement of 12 June 2014.","evidenceIds":["e1"]},"action":{"text":"Must add the increases fixed by agreement, including the quarterly adjustments resulting from the link of the minimum wages to the health index, to all wages actually paid at the moment the change takes effect; since 1 June 2026 the index adjustments are added only within the limits of the statutory wage moderation (see exceptions).","evidenceIds":["e1","e7"]},"conditions":[{"text":"Applies only where the employer pays higher wages; otherwise the employer complies by paying the art. 4 minimum wages (the sentence before e1 is expressly 'without prejudice to' this rule).","evidenceIds":["e1","e3"]}],"exceptions":[{"text":"Since 1 June 2026 the index part of this rule is limited for workers whose reference wage exceeds EUR 4,000 a month at the moment the index is applied (Programme Act of 30 May 2026, arts. 56 to 61; see lk-9c245777-4bd8-40a0-b16b-6098eb3df50e). A clause of a collective agreement that links scale and real basic wages to an index then has effect only up to 2 percent of the reference wage capped at EUR 4,000, until, for that worker, the index percentages since the start of the moderation period add up to 2 percent; any part above 2 percent is then applied to the whole reference wage, and indexation again has full effect. The contractual wage is the reference wage where it is higher than the scale wage; for hourly wages it is the hourly wage multiplied by the full-time weekly working time for the function, multiplied by thirteen and divided by three. Contrary clauses are treated as non-existent.","evidenceIds":["e7","e8","e9","e10","e11","e12","e14"]},{"text":"The limit concerns index links only: agreed increases that are not index adjustments still have to be added in full to the wages actually paid.","evidenceIds":["e1","e7"]}],"timing":[{"text":"Increases to minimum and actual wages take effect on the date stated in art. 4; in undertakings whose pay periods do not start on the first day of the month, adjustments resulting from the link to the health index take effect from the first pay period after the change (art. 6, second paragraph). Agreement in force from 1 July 2014, replacing chapters 2, 5, 6, 7 and 8 of the 2011 working-conditions agreement; generally binding by royal decree of 10 April 2015 (Belgian Official Gazette of 6 May 2015): under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication, so here from 1 July 2014.","evidenceIds":["e2","e4","e5","e6","e16","e17"]},{"text":"Statutory wage moderation: first period from 1 June 2026 until the end date set by the King; a second period, with the EUR 4,000 limit first adjusted to the index, from 1 January 2028 or a later date set by the King (Programme Act of 30 May 2026, arts. 56, 59 and 60).","evidenceIds":["e7","e13","e15"]}],"quantities":[{"text":"Wage moderation: reference wage above EUR 4,000 a month (at a full-time week of 40 hours, an hourly wage above about EUR 23.08: EUR 4,000 x 3 / 13 / 40); index effect limited to 2 percent of at most EUR 4,000 per moderation period.","evidenceIds":["e7","e8","e9"]}],"limitations":["This record states the current text of the rule that historical proposition lk-350a901b-b074-4ac6-b67f-f6455c9fae30 records from art. 15 of the 2011 working-conditions agreement (chapter 6, replaced from 1 July 2014). The other sentences of art. 6 are already stated from the 2014 text in lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd (index adjustments from the first pay period, compliance with the art. 4 minimum), lk-d8a8fb64-b07e-462c-8db5-cf4247636ed1 (pay day, final pay, new-employer rule) and lk-ec262ecf-1e1b-43e0-a0b6-aebccd539101 (stamp cards, equal pay); except for the start of the index adjustments, given in the timing, they are not repeated.","Instrument: the deposited agreement (123027/CO/124, archived as pc124-cao-2014-06-12-wage-scales) is a sectoral collective agreement, not legislation; the source cited is the royal decree of 10 April 2015 declaring it generally binding, with the agreement as annex (Gazette 6 May 2015 per the table of contents and footer of the archived page). The Gazette annex wording of art. 6 matches the deposited Dutch text read from the PDF.","Later amendments: the archived binding decrees of 12 December 2016, 31 January 2018, 3 December 2019 and 26 June 2022 bind agreements that add §§ 2 to 5 to art. 4 (further increases of minimum and actual wages); those of 8 January 2024 and 15 September 2026 replace art. 10 and insert art. 8/1. None of them amends art. 6, as far as their amending articles were scanned on 9 December 2026. Agreements after the 2026 amendment were not looked for. The art. 4 amounts and dates themselves were not read for this proposition.","Wage moderation: that art. 6, fourth paragraph, is a clause within art. 59, § 1, of the Programme Act of 30 May 2026 follows from its wording (it carries the index adjustment of the minimum wages over to all wages actually paid). No archived text shows how PC 124 applies the moderation, and none shows when the 2 percent is reached; no royal decree under art. 62 or ending the first period was found in the archive.","Differing guidance: the FOD WASO minimum-wage page for PC 124 (pc124-minimum-wages-2026, last edited 8 October 2026, p-f05d945692af1c368dbca72d) says that in case of indexation under the sector agreements only the minimum wages are indexed ('worden enkel de minimumlonen geïndexeerd'). That page is guidance, not law; the generally binding text of art. 6, fourth paragraph, says that the quarterly index adjustments are added to all wages actually paid where the employer pays higher wages.","Whether a wage above the minimum that results from an individual contract or a company agreement is a 'hoger loon' in this sense, and how the increase is computed when the higher wage is not hourly, is not addressed by the text and was not researched.","For Flie: wages and indexation belong to payroll, which Flie exports; Flie should not compute indexed actual wages.","Research proposition read against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-06-01","evidenceIds":["e7","e18"],"note":"Latest start among the parts: the limit on index adjustments applies from 1 June 2026 (Programme Act of 30 May 2026, art. 59, § 1; the chapter entered into force on publication, 1 June 2026). The duty of art. 6 of the wage-scales agreement itself is older: in force, and generally binding, from 1 July 2014."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-20da07c3-f72b-41ab-b3c8-5cef954a4a14

- inputSha256: `4773b25e87bb9567a149567d0b9830db3374d1afca3b31a87afa24f2a6143312`
- dependencyDigests: `{}`
- passages: pc200-cao-2016-06-09-eco-cheques/p-620c5320028427d2d4bfcca8 (cited), pc200-cao-2016-06-09-eco-cheques/p-3b1cdb2f7947869cd0807250 (cited), pc200-cao-2016-06-09-eco-cheques/p-61dff09d5458e92c04c4cc40 (context), pc200-cao-2016-06-09-eco-cheques/p-34d9ba5fd49171cf5ff623a9 (context), pc200-cao-2016-06-09-eco-cheques/p-13de81aa5b4d40712c2bb84e (cited), pc200-cao-2016-06-09-eco-cheques/p-d7d6f8ff3ad211ec3796e0c1 (context), pc200-eco-cheques-binding-royal-decree-2017-01-31/p-38e4b3d77ffa13404436014e (cited), pc200-eco-cheques-binding-royal-decree-2017-01-31/p-e303ca8e2325e6cc0ff0de9d (cited), pc200-eco-cheques-binding-royal-decree-2017-01-31/p-4eafb370bbe0e66c997103d1 (cited), pc200-eco-cheques-binding-royal-decree-2017-01-31/p-fafe3a6540baf7a7f0100cfd (cited), pc200-eco-cheques-binding-royal-decree-2017-01-31/p-80a4c54b3a3cb88a0e8dc9f6 (context), pc200-eco-cheques-binding-royal-decree-2017-01-31/p-2aed4c3521dce96553481cd6 (context), pc200-eco-cheques-binding-royal-decree-2017-01-31/p-32ad89676890064fc8ccc54f (cited), pc200-eco-cheques-binding-royal-decree-2017-01-31/p-c5b82f31d64aed4f1a6736dd (context), cao-deposit-notice-2026-04-23/p-9826725a4a6b2df2609045f3 (context), cao-deposit-notice-2026-04-23/p-0f3684be46b33186f3665cc8 (cited), cao-deposit-notice-2026-04-23/p-d89aac6f7201353e472b3605 (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-20da07c3-f72b-41ab-b3c8-5cef954a4a14","kind":"reference","title":"PC 200 eco-cheque agreement of 9 June 2016 (134425/CO/200): in force 1 July 2016 for an indefinite period, terminable on three months' notice; it repeals the eco-cheque part of the purchasing-power agreement of 16 July 2009 of the former auxiliary national committee for white-collar workers (PC 218, 95416), taken over in PC 200 by the agreement of 1 April 2015 (126638); amended by agreement 198967 of 11 March 2026 from 1 June 2026 according to a Gazette deposit notice (text not archived)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-620c5320028427d2d4bfcca8","quote":"W: 134425/CO/200"},{"id":"e2","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-620c5320028427d2d4bfcca8","quote":"Regist.-Enregistr.: 03/08/2016"},{"id":"e3","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-3b1cdb2f7947869cd0807250","quote":"toepassing op de werkgevers en op de bedienden"},{"id":"e4","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-3b1cdb2f7947869cd0807250","quote":"die onder de bevoegdheid van het Aanvullend"},{"id":"e5","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-3b1cdb2f7947869cd0807250","quote":"Paritair Comité voor de Bedienden behoren."},{"id":"e6","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-13de81aa5b4d40712c2bb84e","quote":"treedt in werking op 1 juli 2016. Zij werd"},{"id":"e7","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-13de81aa5b4d40712c2bb84e","quote":"gesloten voor onbepaalde duur en kan door"},{"id":"e8","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-620c5320028427d2d4bfcca8","quote":"Neerlegging-Dépôt: 23/06/2016"},{"id":"e9","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-3b1cdb2f7947869cd0807250","quote":"De sluiting van onderhavige cao heeft tot"},{"id":"e10","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-3b1cdb2f7947869cd0807250","quote":"de coördinatie van deze overgedragen"},{"id":"e11","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-13de81aa5b4d40712c2bb84e","quote":"Deze collectieve arbeidsovereenkomst heft de"},{"id":"e12","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-13de81aa5b4d40712c2bb84e","quote":"collectieve arbeidsovereenkomst op van 16 juli"},{"id":"e13","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-13de81aa5b4d40712c2bb84e","quote":"koopkracht luik ecocheques (geregistreerd"},{"id":"e14","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-13de81aa5b4d40712c2bb84e","quote":"1.04.2015"},{"id":"e15","sourceId":"pc200-eco-cheques-binding-royal-decree-2017-01-31","passageId":"p-38e4b3d77ffa13404436014e","quote":"Inhoudstafel van 14 februari 2017"},{"id":"e16","sourceId":"pc200-eco-cheques-binding-royal-decree-2017-01-31","passageId":"p-e303ca8e2325e6cc0ff0de9d","quote":"31 JANUARI 2017. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 9 juni 2016"},{"id":"e17","sourceId":"pc200-eco-cheques-binding-royal-decree-2017-01-31","passageId":"p-4eafb370bbe0e66c997103d1","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 9 juni 2016"},{"id":"e18","sourceId":"pc200-eco-cheques-binding-royal-decree-2017-01-31","passageId":"p-fafe3a6540baf7a7f0100cfd","quote":"(Overeenkomst geregistreerd op 3 augustus 2016 onder het nummer 134425/CO/200)"},{"id":"e19","sourceId":"pc200-eco-cheques-binding-royal-decree-2017-01-31","passageId":"p-32ad89676890064fc8ccc54f","quote":"Gezien om te worden gevoegd bij het koninklijk besluit van 31 januari 2017."},{"id":"e20","sourceId":"pc200-eco-cheques-binding-royal-decree-2017-01-31","passageId":"p-32ad89676890064fc8ccc54f","quote":"gesloten in het Aanvullend Nationaal Paritair Comit"},{"id":"e21","sourceId":"cao-deposit-notice-2026-04-23","passageId":"p-0f3684be46b33186f3665cc8","quote":"PARITAIR COMITE VOOR DE STOFFERING EN DE HOUTBEWERKING\nCollectieve arbeidsovereenkomst gesloten op 11/03/2026, neergelegd op 17/03/2026 en geregistreerd op 31/03/2026."},{"id":"e22","sourceId":"cao-deposit-notice-2026-04-23","passageId":"p-0f3684be46b33186f3665cc8","quote":"Wijziging van de cao van 9 juni 2016 betreffende de"},{"id":"e23","sourceId":"cao-deposit-notice-2026-04-23","passageId":"p-0f3684be46b33186f3665cc8","quote":"- wijziging van overeenkomst nummer 134425 van 09/06/2016\n- geldigheidsduur : m.i.v. 01/06/2026, voor onbepaalde duur\n- registratienummer : 198967/CO/1260000."},{"id":"e24","sourceId":"pc200-eco-cheques-binding-royal-decree-2017-01-31","passageId":"p-32ad89676890064fc8ccc54f","quote":"Art. 8. Onderhavige collectieve arbeidsovereenkomst treedt in werking op 1 juli 2016."},{"id":"e25","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan"},{"id":"e26","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e27","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e28","sourceId":"pc200-eco-cheques-binding-royal-decree-2017-01-31","passageId":"p-32ad89676890064fc8ccc54f","quote":"kan door één van de partijen opgezegd worden mits een opzegging van 3 maanden, gericht bij aangetekende brief aan de voorzitter van het Aanvullend Paritair Comité voor de bedienden en aan de ondertekenende organisaties."}],"actor":{"text":"The auxiliary joint committee for white-collar workers (PC 200), its employers and white-collar employees.","evidenceIds":["e3","e4","e5"]},"action":{"text":"Consolidates the eco-cheque rules transferred from PC 218 and repeals the PC 218 agreement of 16 July 2009 on purchasing power, eco-cheque part (95416), as taken over by the PC 200 agreement of 1 April 2015 on continuity (126638).","evidenceIds":["e9","e10","e11","e12","e13","e14"]},"timing":[{"text":"Deposited 23 June 2016, registered 3 August 2016 under 134425/CO/200; in force 1 July 2016, concluded for an indefinite period and terminable by either party on three months' notice by registered letter to the chairman of PC 200 and the signatory organisations.","evidenceIds":["e8","e2","e1","e6","e7","e28"]},{"text":"Generally binding by royal decree of 31 January 2017 (art. 1), Gazette 14 February 2017; the annexed agreement is the one registered on 3 August 2016 under 134425/CO/200. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 July 2016, less than a year before 14 February 2017, so it is generally binding on all PC 200 employers and their white-collar employees (art. 31 of that Act) from 1 July 2016.","evidenceIds":["e15","e16","e17","e18","e19","e20","e24","e25","e26","e27"]},{"text":"Possible amendment from 1 June 2026 (unresolved): the Gazette deposit notice of 23 April 2026 lists an agreement concluded on 11 March 2026 (deposited 17 March 2026, registered 31 March 2026) whose subject is the amendment of the agreement of 9 June 2016 on eco-cheques for white-collar employees, 'wijziging van overeenkomst nummer 134425 van 09/06/2016', valid from 1 June 2026 for an indefinite period, registration 198967/CO/1260000. The notice prints it under the heading of the joint committee for upholstery and woodworking (PC 126) with a PC 126 registration suffix, although 134425 is the PC 200 agreement (e1); the notice is internally inconsistent on the committee. The text of agreement 198967 and any binding royal decree are not archived, so whether, and how, the 2016 regime (amounts, bands, payment, reference period, conversion) changed from 1 June 2026 is unknown; the record is confirmed only for the period up to 31 May 2026.","evidenceIds":["e21","e22","e23","e1"]}],"limitations":["Source: deposited bilingual text of the PC 200 agreement of 9 June 2016 on eco-cheques (pc200-cao-2016-06-09-eco-cheques, CAO, VERIFIED; deposited 23 June 2016, registered 3 August 2016 under 134425/CO/200), read 9 December 2026. The agreement was made generally binding by royal decree of 31 January 2017, published in the Belgian Official Gazette of 14 February 2017 (pc200-eco-cheques-binding-royal-decree-2017-01-31, Justel/Gazette Dutch text, LEGISLATION, read 9 December 2026), so it binds every PC 200 employer, not only members of the signatory organisations. The annexed text matches the deposited text article by article (same amounts, bands, June payment, June-May reference period, conversion deadlines, cost ceiling, information duties and art. 8). Differences of form only: the Gazette names the former committee 'Aanvullend Nationaal Paritair Comité voor de bedienden' where the deposited copy says 'PC 218'/'m.218', writes the dates in full (1 april 2015) and the amounts as '250 EUR', and has no underscore in 'uiterlijk 31 oktober'. The text of no later PC 200 agreement amending or replacing this one is archived (the only PC 200 eco-cheque agreement text in scripts/legal-sources.ts is this one), but the Gazette deposit notice of 23 April 2026 (cao-deposit-notice-2026-04-23) lists agreement 198967 of 11 March 2026 amending 134425 from 1 June 2026 (see the timing entry and the unresolved reference); its content is unknown, so this text is confirmed only up to 31 May 2026. Whether FOD WASO lists further amendments was not verified here (open point).","Scope: the agreement binds every employer within the competence of the auxiliary joint committee for white-collar workers (PC 200) and its white-collar employees (art. 1), so it also covers the white-collar (office, site-management, technical) staff of construction companies, who fall under PC 200 when no other joint committee is competent (lk-864b7114-818c-4e3b-afd6-127fb496bb51); the manual workers of those companies fall under PC 124, whose sector eco-cheques ended on 31 March 2026 (last grant in May 2026) for employers bound by the agreement of 19 March 2026 (199088/CO/124); for other PC 124 employers that end is unknown, because the agreement of 26 June 2023 (181687/CO/124) was made generally binding by the royal decree of 12 September 2024 and no repeal of that decree is archived (lk-30cb5482-0dde-44c4-8039-0b2ab66c28fa). Which joint committee covers an employee is the company's own setting, not something Flie infers.","Content recorded in lk-2e2aca63-c412-4f4c-877f-2a95b418d83a (entitlement and amounts), lk-d1a0d09a-3f1d-4aa0-9c69-e3bbbbfe5628 (reference period, payment in June, pro rata, information) and lk-138d7efb-e296-4da6-908d-b6dccf6f4f6f (conversion into an equivalent benefit). The 2009 PC 218 agreement and the 2015 continuity agreement are not archived.","Suggested download (not done here): the amending agreement of 11 March 2026 (198967/CO/1260000, valid from 1 June 2026) and any royal decree making it generally binding, and any other later PC 200 agreement on eco-cheques listed by FOD WASO's agreement search for joint committee 200; the binding decree of 31 January 2017 is now archived.","For Flie: out of scope; Flie does not grant, convert or calculate eco-cheques. Contract dates, working-time fractions and approved absences held in Flie could be inputs for the payroll provider. Research proposition based on the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-12: the Gazette deposit notice of 23 April 2026 (cao-deposit-notice-2026-04-23) lists agreement 198967 of 11 March 2026 amending 134425 from 1 June 2026 (labelled PC 126 although 134425 is the PC 200 agreement); see the timing entry and the unresolved DEPENDS_ON reference, as in lk-d1a0d09a-3f1d-4aa0-9c69-e3bbbbfe5628. The 2016 agreement's start, indefinite term, notice and repeal of 95416 are unchanged by this; its content from 1 June 2026 is unknown and was not inferred."],"unresolvedReferences":[{"type":"DEPENDS_ON","citation":"Collective agreement of 11 March 2026 amending agreement 134425 of 9 June 2016 on eco-cheques for white-collar employees, registered 198967/CO/1260000, valid from 1 June 2026 for an indefinite period (Gazette deposit notice of 23 April 2026); text and any binding royal decree not archived","sourceId":"cao-deposit-notice-2026-04-23","evidenceIds":["e21","e22","e23"],"note":"The status of the 2016 agreement as the applicable version from 1 June 2026 depends on the content of 198967, which is unknown. The notice labels the agreement PC 126 (heading and registration suffix) although 134425 is the PC 200 agreement; this inconsistency is unresolved."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-07-01","evidenceIds":["e6"],"note":"The PC 200 agreement of 9 June 2016 (134425/CO/200) states that it enters into force on 1 July 2016 (art. 8). The agreement was made generally binding by a royal decree published on 14 February 2017."},"applicationUntil":{"status":"UNKNOWN","note":"The agreement was concluded for an indefinite period, but a deposit notice of 23 April 2026 lists an amending agreement of 11 March 2026 (no. 198967) from 1 June 2026. Its text is not archived, so it is unknown whether this wording still applies after 31 May 2026."},"verifiedOn":"2026-12-24"}}
```

## lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0

- inputSha256: `587c435e6a2b0b3cd4b1bc70af012828c415ab3df0764118e546ddb537e1f756`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-a/p-4d7d1d9797b3e0ed7cefedb7 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-85809bdb7d406f58fe05f6a6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-90c779544b3dee3c80f784c6 (context), pc124-worker-categories-cao-binding-2015-04-10/p-56365ba80b77603adfd856eb (context), pc124-worker-categories-cao-binding-2015-04-10/p-643781e84eff6d4a22698310 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-11b8609f9cb61900f1cfb7d0 (context), pc124-worker-categories-cao-binding-2015-04-10/p-f027bc07e4321f64ce4aee15 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-d2909e4e07183525c5114f89 (context), pc124-worker-categories-cao-binding-2015-04-10/p-efaeb3e59ae2406a53feeb19 (context), pc124-worker-categories-cao-binding-2015-04-10/p-e0e0d220b057ce1e1d426af6 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-d5a322884fb004722f7e3360 (context), pc124-worker-categories-cao-binding-2015-04-10/p-84506925f001df52996d2eb0 (context), pc124-worker-categories-cao-binding-2015-04-10/p-24e406a644ff851ff24c1896 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-0fc211e347dba439be36ab2a (context), pc124-worker-categories-cao-binding-2015-04-10/p-4962b864d41cbe12267d8ccc (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-96e003066a128ab2a4de4261 (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-627ec4fcdbb885d3c86f02c3 (cited), pc124-cao-binding-2020-03-06-worker-categories-155214/p-9a63ae6a49cbc3c1df1ce297 (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-17104f53c206fbaf2713a53e (cited), pc124-cao-binding-2020-03-06-worker-categories-155214/p-22999a4469bac289f2390aff (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-ba8afcf862e55dadc8dc80f5 (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-13d771029f473ad6c454af37 (cited), pc124-cao-binding-2020-03-06-worker-categories-155214/p-ad5c41d5de691f84b0cb7a60 (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-a76bfce169f3edcfbba54941 (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-97e942f67aa2d19acfc56197 (cited), pc124-cao-binding-2020-03-06-worker-categories-155214/p-0fea81d1ee1ffa7ef86d4108 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-2df1826967734ad49ebf559c (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-9c80802500f02a3c75c49c3c (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-68550cecf3f2c69f0b4e8c77 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-bc9109a6b689bfcb9933c61f (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-b7fa779292bd989a25679cc1 (cited), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0","kind":"financial","title":"PC 124 foreman (meestergast) minimum wage premium","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-85809bdb7d406f58fe05f6a6","quote":"De arbeider die blijk geeft van zijn vakbekwaamheid en de functie van meestergast uitoefent, heeft recht op een uurloon dat ten minste 20 pct. hoger ligt dan het loon van de arbeider van de categorie IV."},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-85809bdb7d406f58fe05f6a6","quote":"de verantwoordelijkheid op zich nemen voor de goede uitvoering van de werken die door het onder zijn gezag gestelde personeel worden verricht."},{"id":"e3","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-643781e84eff6d4a22698310","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e4","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-643781e84eff6d4a22698310","quote":"wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,"},{"id":"e5","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-f027bc07e4321f64ce4aee15","quote":"MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD"},{"id":"e6","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-e0e0d220b057ce1e1d426af6","quote":"onder het nummer 123570/CO/124)"},{"id":"e7","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-24e406a644ff851ff24c1896","quote":"1 juli 2014 en vervangt de hoofdstukken III, IV en IX van de collectieve"},{"id":"e8","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-4962b864d41cbe12267d8ccc","quote":"20 pct. hoger ligt dan het loon van de arbeider van de categorie IV."},{"id":"e9","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e10","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e11","sourceId":"pc124-cao-binding-2020-03-06-worker-categories-155214","passageId":"p-627ec4fcdbb885d3c86f02c3","quote":"6 MAART 2020. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e12","sourceId":"pc124-cao-binding-2020-03-06-worker-categories-155214","passageId":"p-17104f53c206fbaf2713a53e","quote":"BELGISCH STAATSBLAD — 13.05.2020 — MONITEUR BELGE 33849"},{"id":"e13","sourceId":"pc124-cao-binding-2020-03-06-worker-categories-155214","passageId":"p-13d771029f473ad6c454af37","quote":"onder het nummer 155214/CO/124)"},{"id":"e14","sourceId":"pc124-cao-binding-2020-03-06-worker-categories-155214","passageId":"p-97e942f67aa2d19acfc56197","quote":"Art. 3. Artikel 5 (categorie I A) van de voormelde collectieve"},{"id":"e15","sourceId":"pc124-cao-binding-2020-03-06-worker-categories-155214","passageId":"p-0fea81d1ee1ffa7ef86d4108","quote":"1 september 2019."},{"id":"e16","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-9c80802500f02a3c75c49c3c","quote":"Art. 35. Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2011"},{"id":"e17","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-b7fa779292bd989a25679cc1","quote":"Beeld van het Belgisch Staatsblad (pdf) van 11 oktober 2012"},{"id":"e18","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"}],"actor":{"text":"A PC 124 worker who shows professional skill and performs the function of foreman (meestergast).","evidenceIds":["e1"]},"action":{"text":"Is entitled to an hourly wage at least 20% above the category IV wage.","evidenceIds":["e1"]},"conditions":[{"text":"Skill is assessed against qualities expected of a foreman, including organising and coordinating crews, solving execution problems and taking responsibility for work by staff under his authority.","evidenceIds":["e2"]}],"timing":[{"text":"The 2011 agreement entered into force on 1 January 2011 (art. 35); the royal decree of 20 September 2012 making it generally binding was published in the Gazette of 11 October 2012, so under art. 32 of the Act of 5 December 1968 its general binding effect runs from 11 October 2011 at the earliest. Before that date it bound the signatory organisations and their member employers (art. 19); its effect on other PC 124 employers in that period (art. 26) was not established.","evidenceIds":["e16","e17","e9","e10","e18"]},{"text":"Historical: this 2011 text was replaced from 1 July 2014. Agreement 123570/CO/124 of 12 June 2014 was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 29 April 2015), which reproduces the agreement as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement starts on 1 July 2014, less than a year before 29 April 2015, so it binds all PC 124 employers and workers from 1 July 2014. In that decree, art. 13 of the binding text keeps the foreman at least 20% above the category IV wage.","evidenceIds":["e3","e4","e5","e6","e7","e8","e9","e10"]},{"text":"The amendment of 30 September 2019 to the worker-categories agreement (155214/CO/124), in force 1 September 2019, was made generally binding by the royal decree of 6 March 2020 (Belgian Official Gazette of 13 May 2020); its only amending article (art. 3) adds an indent to art. 5 (category I A), so it leaves art. 13 (foreman at least 20% above the category IV wage) unchanged.","evidenceIds":["e11","e12","e13","e14","e15"]}],"quantities":[{"text":"At least 20% above category IV hourly wage.","evidenceIds":["e1"]}],"limitations":["Archived Belgisch Staatsblad text of the royal decree of 20 September 2012 making binding the PC 124 collective agreement of 13 October 2011 on working conditions (in force 1 January 2011, indefinite duration per Art. 35). Art. 20 of this agreement was replaced from 1 July 2014; the same rule continues word for word as art. 13 of agreement 123570/CO/124, generally binding from 1 July 2014 and untouched by its amendments of 2019, 2020 and 2022 (see timing) [corrected LR5 2026-12-11; earlier text: very likely amended or replaced, current version not verified].","Current records of the rule: art. 13 of the agreement of 12 June 2014 is in lk-97bd6450-8ae7-420f-bd35-e9bff2754e74 and lk-510c865b-c1e9-480f-b076-0cf8d9f5900f; hourly amounts (guidance) are in lk-9cf39851-dd75-45ad-a20b-92193a11f351.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule.","Update 2026-12-09: the royal decree of 10 April 2015 is now archived as pc124-worker-categories-cao-binding-2015-04-10 (Gazette of 29 April 2015, pages 23728 to 23733, Dutch and French in two columns) and was read. A timing entry with quotes from the decree and from art. 32 of the Act of 5 December 1968 was added; art. 13 of the binding text keeps the foreman at least 20% above the category IV wage, so the rule recorded here continued in generally binding form after 1 July 2014. The effective date is this reader's application of art. 32 to the dates in the decree, to be confirmed. The binding decrees for the amendments of 9 January 2020 (157427: royal decree of 22 June 2020, Gazette of 3 August 2020, pc124-worker-categories-amendment-cao-binding-2020-06-22) and of 20 January 2022 (172483: royal decree of 14 October 2022, Gazette of 22 December 2022, pc124-worker-categories-amendment-cao-binding-2022-10-14) are archived too. [Corrected 2026-12-10: the royal decree binding 155214 is now archived; see the follow-up of 2026-12-10.] Amendments after 2022 were not searched for.","Follow-up 2026-12-10: the royal decree of 6 March 2020 making the worker-categories amendment of 30 September 2019 (155214/CO/124) generally binding is now archived as pc124-cao-binding-2020-03-06-worker-categories-155214 (Gazette of 13 May 2020, pages 33849 and 33850) and was read; a timing entry quoting it was added. The amendment only adds to art. 5 (category I A) workers hired after an individual vocational training (IBO, FPIe, PFI): at least the category II wage after 6 months and category II A within 24 months at the same employer (recorded in lk-8c17c6ec-6ecd-452f-be3b-7c299b071967; the indent was replaced by the amendment of 9 January 2020, binding decree of 22 June 2020). It does not touch art. 13. All royal decrees binding 123570 and its three amendments (10 April 2015, 6 March 2020, 22 June 2020, 14 October 2022) are now archived; by art. 32 of the Act of 5 December 1968 the 2019 amendment binds from 1 September 2019, less than a year before its Gazette publication (this reader's application, to be confirmed).","LR5 improvement 2026-12-11: the stale and contradictory limitations were aligned with the timing entries: art. 13 of agreement 123570/CO/124 in the Gazette annex of 29 April 2015 (e8) repeats the 2011 rule (foreman at least 20% above the category IV wage), generally binding from 1 July 2014; the amendments 155214, 157427 and 172483 (all binding decrees archived) change only arts. 5 and 6 and add art. 11bis, so the rule in the actor, action and quantities is the rule in force.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: superseded notes were removed and the start of the 2011 text was added to the timing."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-07-01","evidenceIds":["e7","e8"],"note":"Start set by art. 15 of the agreement of 12 June 2014 on worker categories (123570/CO/124), whose art. 13 holds the rule today in the same words. The record quotes the older text of the agreement of 13 October 2011, in force from 1 January 2011 (art. 35), so the same rule applied before this date. The archived amendments of 2019, 2020 and 2022 change only arts. 5 and 6 and add art. 11bis."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-29ce1a3e-476f-4e7f-97f7-e1b9974304e3

- inputSha256: `7b5bff5a586587cdba515aaea9bd7914be0fcb7d7fd62ad87bb60b4b604bfa8d`
- dependencyDigests: `{}`
- passages: pc124-wage-scales-cao-binding-2026-09-15/p-9d4962d4f1f47897d048447e (context), pc124-wage-scales-cao-binding-2026-09-15/p-39be859d5fa10df36c3d8d33 (cited), pc124-wage-scales-cao-binding-2026-09-15/p-129446ddbf8be24ffa04c06a (cited), pc124-wage-scales-cao-binding-2026-09-15/p-e973d331f6ba81f33f3f0096 (cited), pc124-wage-scales-cao-binding-2026-09-15/p-f2ccec3880456e06204156cf (cited), pc124-wage-scales-cao-binding-2026-09-15/p-b97acb5ed674d24b62476bfe (context), pc124-wage-scales-cao-binding-2026-09-15/p-02d65746d8bb6bf349f2f645 (cited), pc124-wage-scales-cao-binding-2026-09-15/p-075400cfd85e849c087911a7 (context), pc124-wage-scales-cao-binding-2026-09-15/p-119270b42376ae94f319fa92 (cited), pc124-wage-scales-cao-binding-2026-09-15/p-2cff09d857b9eee8915077a1 (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-29ce1a3e-476f-4e7f-97f7-e1b9974304e3","kind":"reference","title":"Royal decree of 15 September 2026 (Gazette 7 October 2026) declares generally binding the PC 124 CAO of 19 March 2026 (199089/CO/124), which adds art. 8/1 on health surveillance during paid working time from 1 April 2026","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66"],"evidence":[{"id":"e1","sourceId":"pc124-wage-scales-cao-binding-2026-09-15","passageId":"p-39be859d5fa10df36c3d8d33","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 19 maart 2026"},{"id":"e2","sourceId":"pc124-wage-scales-cao-binding-2026-09-15","passageId":"p-129446ddbf8be24ffa04c06a","quote":"Gegeven te Brussel, 15 september 2026."},{"id":"e3","sourceId":"pc124-wage-scales-cao-binding-2026-09-15","passageId":"p-129446ddbf8be24ffa04c06a","quote":"(Overeenkomst geregistreerd op 7 april 2026 onder het nummer 199089/CO/124)"},{"id":"e4","sourceId":"pc124-wage-scales-cao-binding-2026-09-15","passageId":"p-f2ccec3880456e06204156cf","quote":"Publicatie van 7 oktober 2026"},{"id":"e5","sourceId":"pc124-wage-scales-cao-binding-2026-09-15","passageId":"p-02d65746d8bb6bf349f2f645","quote":"wordt aangevuld met een artikel 8/1, dat als volgt luidt"},{"id":"e6","sourceId":"pc124-wage-scales-cao-binding-2026-09-15","passageId":"p-02d65746d8bb6bf349f2f645","quote":"moet het gezondheidstoezicht op de arbeiders plaatsvinden tijdens de arbeidstijd."},{"id":"e7","sourceId":"pc124-wage-scales-cao-binding-2026-09-15","passageId":"p-02d65746d8bb6bf349f2f645","quote":"De tijd die de arbeider hieraan besteed wordt als arbeidstijd bezoldigd en de verplaatsingskosten zijn ten laste van de werkgever."},{"id":"e8","sourceId":"pc124-wage-scales-cao-binding-2026-09-15","passageId":"p-119270b42376ae94f319fa92","quote":"Deze collectieve arbeidsovereenkomst treedt in werking op 1 april 2026."},{"id":"e9","sourceId":"pc124-wage-scales-cao-binding-2026-09-15","passageId":"p-02d65746d8bb6bf349f2f645","quote":"In overeenstemming met artikel I.4-11 van de Codex over het welzijn op het werk"},{"id":"e10","sourceId":"pc124-wage-scales-cao-binding-2026-09-15","passageId":"p-e973d331f6ba81f33f3f0096","quote":"is van toepassing op de werkgevers van de ondernemingen die onder het Paritair Comit"},{"id":"e11","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan"},{"id":"e12","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan"}],"actor":{"text":"The King (royal decree of 15 September 2026); the annexed agreement applies to PC 124 employers and the manual workers they employ.","evidenceIds":["e1","e2","e10"]},"action":{"text":"Declares generally binding the PC 124 agreement of 19 March 2026, whose art. 3 adds art. 8/1 to the wage-scales CAO of 12 June 2014: in line with art. I.4-11 of the Code on well-being at work, the manual workers' (arbeiders) health surveillance must take place during working time, the time spent is paid as working time and travel costs are borne by the employer.","evidenceIds":["e1","e5","e6","e7","e9"]},"timing":[{"text":"The annexed agreement (registered 7 April 2026) enters into force on 1 April 2026; decree dated 15 September 2026, published in the Official Gazette of 7 October 2026.","evidenceIds":["e2","e3","e4","e8"]},{"text":"Under arts. 31 and 32 of the Act of 5 December 1968 the decree binds all employers and workers in the committee's scope with effect from the agreement's entry into force, at most one year before publication: the agreement entered into force on 1 April 2026 and the decree was published on 7 October 2026, so the generally binding effect runs from 1 April 2026.","evidenceIds":["e4","e8","e11","e12"]}],"limitations":["Research package rq-0a449029635846eb45b7d6453fe2e05a. Assigned passage p-02d65746d8bb6bf349f2f645 (annex art. 3 inserting art. 8/1); decree art. 1 (p-39be859d5fa10df36c3d8d33), art. 2 with annex heading (p-129446ddbf8be24ffa04c06a), annex art. 1 (p-e973d331f6ba81f33f3f0096), annex art. 5 (p-119270b42376ae94f319fa92) and the page header (p-f2ccec3880456e06204156cf) are context.","Overlap: the substance of art. 8/1 is existing proposition lk-77bda091-5e7d-4363-8746-dedbe7612fcc, written from the deposited CAO (source pc124-cao-2026-03-19-wage-scales), whose limitations already name this decree; the Gazette annex wording matches the deposited text (the extraction here reads 'I.4-11' correctly, where the PDF extraction read 'artikell.4-11'). This proposition records the generally binding decree as the instrument; it does not restate the rule as a separate claim.","Annex art. 5: the agreement has the same validity and notice terms as the CAO of 12 June 2014 (indefinite). The same agreement's art. 4 (student minimum hourly wage EUR 16.000 from 1 April 2026, indexed each 1 July) is outside this package.","A royal decree declaring a joint-committee agreement generally binding under art. 28 of the Act of 5 December 1968 makes it binding on all employers and workers within the joint committee's scope as defined in the agreement (art. 31, p-577d811dd337a771f8867700), with effect from the agreement's entry into force but never more than one year before publication (art. 32, p-0bdd4ed71d11f396d4bbc92d).","Art. I.4-11 of the Code on well-being at work (the statutory rule that health surveillance happens during working time and at the employer's cost) was not read here.","For Flie, medical-examination time is paid working time and the travel is an employer cost for the manual workers (arbeiders) of every PC 124 employer from 1 April 2026; white-collar employees fall under the Code rule, not this agreement.","LR5 improvement 2026-12-10: the stale 'binding date not verified' limitation was replaced by arts. 31 and 32 of the archived Act of 5 December 1968 (binding effect from 1 April 2026, added as timing); the action and the Flie note are limited to manual workers (arbeiders) per annex art. 1.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-04-01","evidenceIds":["e8"],"note":"The PC 124 agreement of 19 March 2026 (199089/CO/124) enters into force on 1 April 2026 (art. 5). It was made generally binding by the royal decree of 15 September 2026, published 7 October 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-361a8202-b12d-45c0-b4c0-1ef23f679c93

- inputSha256: `ebc242fa460cb6f053e97dfaa4f6c6a0d94827b99fd16180fb17112332938619`
- dependencyDigests: `{}`
- passages: pc124-cao-binding-2015-04-10-working-conditions-123026/p-2070dd04b192864bc462a631 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-87eb9dd7bed8e7ac61130178 (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-408aba2b2bdc7d3e78f698aa (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-99259751474a5a78caf73956 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-afe74e8e30f4004fb79b57a3 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-638e29f8862107375ff24e08 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-13894706699c67e8ae12d0c3 (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-24a1683fb97071a42659221f (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-4a9e5ea5e179cd4bc81ce6b5 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-c2c0ae38e398888d86f59aae (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-0da968be700c53621d3c56b2 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-413664857022c437399ab350 (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-79954457e6b2d80951e2e9bf (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-c2885f53596d5e439543c582 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-98757d8e8c1759f5d686f794 (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-690f3e0d762ca1fef3c8bb73 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-3874b65e820b4486bed8247a (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-5b2d817a0ef729f2b1a03ed0 (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-d7cb1aed208936c2a13a36d8 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-361a8202-b12d-45c0-b4c0-1ef23f679c93","kind":"financial","title":"PC 124 tool-wear allowance (agreement 123026, art. 3 A): EUR 0.04 or EUR 0.035 per hour of actual work for listed trades whose workers have all tools on the list for their trade","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-87eb9dd7bed8e7ac61130178","quote":"Art. 3. A. Vergoeding voor slijtage aan gereedschap"},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-afe74e8e30f4004fb79b57a3","quote":"Een vergoeding wegens slijtage aan gereedschap ten belope van 0,035 EUR per uur werkelijke arbeid dient uitgekeerd te worden aan de metselaars die op de bouwplaats in het bezit zijn van het gereedschap vermeld in de lijst die op hen betrekking heeft."},{"id":"e3","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-afe74e8e30f4004fb79b57a3","quote":"Een vergoeding wegens slijtage aan gereedschap ten belope van 0,04 EUR per uur werkelijke arbeid dient uitgekeerd te worden aan de timmerlieden en timmerlieden-bekisters van ruwbouwondernemingen"},{"id":"e4","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-408aba2b2bdc7d3e78f698aa","quote":"6o Une indemnité pour usure d’outils de 0,035 EUR l’heure de travail"},{"id":"e5","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-408aba2b2bdc7d3e78f698aa","quote":"effectif est due aux ouvriers charpentiers et charpentiers-coffreurs 0,04 EUR per uur werkelijke arbeid dient uitgekeerd te worden aan de"},{"id":"e6","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-13894706699c67e8ae12d0c3","quote":"wordt afhankelijk gesteld van het bezitten van alle in de lijst"},{"id":"e7","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-408aba2b2bdc7d3e78f698aa","quote":"metselaars, die op de bouwplaats in het bezit zijn van het gereedschap,"},{"id":"e8","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-408aba2b2bdc7d3e78f698aa","quote":"timmerlieden en timmerlieden-bekisters van ruwbouwondernemingen,"},{"id":"e9","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-afe74e8e30f4004fb79b57a3","quote":"De betaling van de vergoeding wegens slijtage aan gereedschap wordt afhankelijk gesteld van het bezitten van alle in de lijst opgenomen werktuigen."},{"id":"e10","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-afe74e8e30f4004fb79b57a3","quote":"Het gebeurlijk ontbreken van bepaalde werktuigen die niet noodzakelijk zijn voor het uitvoeren van een werk op een bepaalde dag, mag geen reden betekenen om de vergoeding niet te betalen."},{"id":"e11","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-afe74e8e30f4004fb79b57a3","quote":"3° Een vergoeding wegens slijtage aan gereedschap ten belope van 0,04 EUR per uur werkelijke arbeid dient uitgekeerd te worden aan de loodgieters-zinkbewerkers die in het bezit zijn van het in goede staat verkerende gereedschap, vermeld in de lijst die op hen betrekking heeft."},{"id":"e12","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-87eb9dd7bed8e7ac61130178","quote":"loodgieters-zinkbewerkers, die in het bezit zijn van het in goede staat"},{"id":"e13","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-afe74e8e30f4004fb79b57a3","quote":"7° Een vergoeding wegens slijtage aan gereedschap ten belope van 0,04 EUR per uur werkelijke arbeid dient uitgekeerd te worden aan de witsteenzagers en -houwers, beeldhouwers en beeldhouwers ornamentwerkers, die met eigen gereedschap werken."},{"id":"e14","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-408aba2b2bdc7d3e78f698aa","quote":"werkers, die met eigen gereedschap werken."},{"id":"e15","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-afe74e8e30f4004fb79b57a3","quote":"De gereedschapslijsten waarvan hierboven sprake zijn die welke het voorwerp uitmaken van artikel 3 van de beslissing van 27 juni 1963 van het Paritair Comité voor het bouwbedrijf, algemeen verbindend verklaard bij koninklijk besluit van 5 september 1963 (Belgisch Staatsblad van 21 september 1963)."},{"id":"e16","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-afe74e8e30f4004fb79b57a3","quote":"De vergoedingen moeten tweemaal per jaar worden uitgekeerd : dit wil zeggen respectievelijk op 15 april en 15 oktober (wanneer de arbeider niet meer tot het bedrijf behoort, dient men hem het verschuldigde bedrag uit te betalen tegelijk met de eindloonafrekening)."},{"id":"e17","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-13894706699c67e8ae12d0c3","quote":"wil zeggen respectievelijk op 15 april en 15 oktober (wanneer de"},{"id":"e18","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-c2c0ae38e398888d86f59aae","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e19","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-413664857022c437399ab350","quote":"MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD 23725"},{"id":"e20","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-98757d8e8c1759f5d686f794","quote":"onder het nummer 123026/CO/124)"},{"id":"e21","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-5b2d817a0ef729f2b1a03ed0","quote":"1 juli 2014 en vervangt de hoofdstukken XI, XIV, XVI en XVII van de"},{"id":"e22","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-5b2d817a0ef729f2b1a03ed0","quote":"Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat"},{"id":"e23","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e24","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e25","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-afe74e8e30f4004fb79b57a3","quote":"1° Een vergoeding voor slijtage aan gereedschap ten belope van 0,04 EUR per uur werkelijke arbeid, dient uitgekeerd te worden aan de marnnerbewerkers en steenhouwers, die in het bezit zijn van het gereedschap, vermeld in de lijsten die op hen betrekking hebben."},{"id":"e26","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-afe74e8e30f4004fb79b57a3","quote":"2° Een vergoeding voor slijtage aan gereedschap ten belope van 0,04 EUR per uur werkelijke arbeid dient uitgekeerd te worden aan de schrijnwerkers, timmerlieden en trapmakers, werkzaam in een schrijnwerkerij, en in het bezit van het gereedschap, vermeld in de lijsten die op hen betrekking hebben."},{"id":"e27","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-afe74e8e30f4004fb79b57a3","quote":"4° Een vergoeding wegens slijtage aan gereedschap ten belope van 0,035 EUR per uur werkelijke arbeid dient uitgekeerd te worden aan de stukadoors die in het bezit zijn van het gereedschap vermeld in de lijst die op hen betrekking heeft."},{"id":"e28","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-afe74e8e30f4004fb79b57a3","quote":"8° Een vergoeding wegens slijtage aan gereedschap ten belope van 0,035 EUR per uur werkelijke arbeid dient uitgekeerd te worden aan de bevloerders die in het bezit zijn van het gereedschap vermeld in de lijst die op hen"}],"actor":{"text":"PC 124 employer of blue-collar workers in the listed trades.","evidenceIds":["e1"]},"action":{"text":"Pays an allowance for wear of tools per hour of actual work to workers of the listed trades who have the tools on the list for their trade.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"The worker has all tools on the list for the trade; for shell-construction carpenters and masons, on the site. That tools not needed for the work of the day are occasionally missing is no reason to refuse payment.","evidenceIds":["e6","e7","e8","e9","e10"]},{"text":"Plumbers and zinc workers must have the listed tools in good condition (3°).","evidenceIds":["e11","e12"]},{"text":"White-stone sawyers and cutters, sculptors and ornamental sculptors qualify when they work with their own tools; for them the text does not refer to a list (7°).","evidenceIds":["e13","e14"]},{"text":"The lists are those of art. 3 of the decision of 27 June 1963 of the joint committee, made binding by the royal decree of 5 September 1963; they are not archived.","evidenceIds":["e15"]}],"timing":[{"text":"Paid twice a year, on 15 April and 15 October; on leaving, with the final pay settlement.","evidenceIds":["e16","e17"]},{"text":"Agreement 123026/CO/124 of 12 June 2014 applies from 1 July 2014 for an indefinite period and replaces, among others, chapter XIV (art. 29) of the agreement of 13 October 2011, which held the same rule. It was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 29 April 2015). Under art. 32 of the Act of 5 December 1968 such a decree takes effect from the entry into force of the agreement, but never more than one year before its publication, so from 1 July 2014.","evidenceIds":["e1","e18","e19","e20","e21","e22","e23","e24"]}],"quantities":[{"text":"EUR 0.04 per hour of actual work: marble workers and stone cutters (1°); joiners, carpenters and stair makers in a joinery (2°); plumbers and zinc workers (3°); carpenters and formwork carpenters of shell-construction firms (5°); white-stone sawyers and cutters, sculptors and ornamental sculptors (7°).","evidenceIds":["e25","e26","e11","e3","e13","e5"]},{"text":"EUR 0.035 per hour of actual work: plasterers (4°); masons (6°); floor layers (8°).","evidenceIds":["e27","e2","e28","e4"]}],"limitations":["The amounts per trade are quoted from art. 29 A of the agreement of 13 October 2011; art. 3 A of agreement 123026 was compared item by item and gives the same trades and amounts. Its archived text is printed in two columns, so quotations from it are short. Art. 3 has no indexation clause. Amendments of agreement 123026 after 2019 were not searched for.","Split on 23 December 2026 from lk-38f2bf6f-693c-4449-8968-15c819e9a432; this record states only the tool-wear allowance of art. 3 A.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"CAO","relationships":[{"type":"SPLIT_FROM","target":"lk-38f2bf6f-693c-4449-8968-15c819e9a432","evidenceIds":["e1"],"note":"Atomic successor: the tool-wear allowance of art. 3 A."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-07-01","evidenceIds":["e21","e19","e23","e24"],"note":"Agreement 123026, art. 3 A (tool wear allowance), of 12 June 2014 (joint committee 124) is in force from 1 July 2014. It was made generally binding by the royal decree of 10 April 2015, published on 29 April 2015; under art. 32 of the Act of 5 December 1968 that has effect from the start of the agreement, which is less than one year before publication. The 2011 agreement already held a similar rule, so an earlier wording may have applied."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-45a78abf-ab69-40f4-be77-e9fc063eab9c

- inputSha256: `ecee98870966c9441f8382994b13047c2ee3ed4c7d79acc78f377045b7cdce27`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-a/p-678ef1314d89a07e1761b99f (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-2df1826967734ad49ebf559c (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-9c80802500f02a3c75c49c3c (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-92a00f778fd0a8e5a16bcb0a (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-3874b65e820b4486bed8247a (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-5b2d817a0ef729f2b1a03ed0 (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-4a9e5ea5e179cd4bc81ce6b5 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-c2c0ae38e398888d86f59aae (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-0da968be700c53621d3c56b2 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-413664857022c437399ab350 (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-79954457e6b2d80951e2e9bf (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-c2885f53596d5e439543c582 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-98757d8e8c1759f5d686f794 (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-690f3e0d762ca1fef3c8bb73 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-d7cb1aed208936c2a13a36d8 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-dc569a3834620489a02da508 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-45a78abf-ab69-40f4-be77-e9fc063eab9c","kind":"financial","title":"PC 124 employer bears tachograph driver card cost with pro-rata repayment","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-2df1826967734ad49ebf559c","quote":"Art. 34. De werkgever neemt de kosten op zich die verbonden zijn aan de persoonlijke kaart voor het gebruik van de tachograaf."},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-2df1826967734ad49ebf559c","quote":"Indien de betrokken arbeider binnen de 5 jaar de onderneming verlaat of ontslagen wordt om dringende redenen, dan dient hij een deel van deze kost (pro rata temporis) terug te betalen."},{"id":"e3","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-3874b65e820b4486bed8247a","quote":"Art. 7. De werkgever neemt de kosten op zich die verbonden zijn"},{"id":"e4","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-3874b65e820b4486bed8247a","quote":"aan de persoonlijke kaart voor het gebruik van de tachograaf. Indien de"},{"id":"e5","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-3874b65e820b4486bed8247a","quote":"kost (pro rata temporis) terug te betalen."},{"id":"e6","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-c2c0ae38e398888d86f59aae","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e7","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-413664857022c437399ab350","quote":"MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD 23725"},{"id":"e8","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-98757d8e8c1759f5d686f794","quote":"onder het nummer 123026/CO/124)"},{"id":"e9","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-5b2d817a0ef729f2b1a03ed0","quote":"1 juli 2014 en vervangt de hoofdstukken XI, XIV, XVI en XVII van de"},{"id":"e10","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-5b2d817a0ef729f2b1a03ed0","quote":"Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat"},{"id":"e11","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e12","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e13","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-3874b65e820b4486bed8247a","quote":"quitte volontairement l’entreprise ou est licencié pour motif grave dans"},{"id":"e14","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-3874b65e820b4486bed8247a","quote":"binnen de 5 jaar de onderneming verlaat of"},{"id":"e15","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-678ef1314d89a07e1761b99f","quote":"indien hij de onderneming vrijwillig verlaat of ontslagen wordt omwille van dringende reden"}],"actor":{"text":"PC 124 employers of workers who need a personal tachograph card.","evidenceIds":["e1","e3"]},"action":{"text":"Bear the cost of the personal tachograph card.","evidenceIds":["e1","e3","e4"]},"exceptions":[{"text":"The worker repays a pro-rata part if, within 5 years, he leaves the undertaking or is dismissed for serious cause. The two authentic texts differ: the Dutch says 'de onderneming verlaat' (leaves the undertaking; same in art. 34 of the 2011 text), the French of art. 7 of 123026/CO/124 says 'quitte volontairement l'entreprise' (leaves voluntarily). Whether an ordinary dismissal by the employer triggers repayment is therefore not settled by the text. Context only: in the same 2011 agreement, art. 33 (medical selection costs) says in Dutch 'indien hij de onderneming vrijwillig verlaat of ontslagen wordt omwille van dringende reden', which supports the voluntary reading but does not settle art. 7. Recorded as documentation only in row 66 of Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d (docs/open-questions-details.md).","evidenceIds":["e2","e5","e13","e14","e15"]}],"timing":[{"text":"Art. 34 of the agreement of 13 October 2011 (chapter XVII) applied until 30 June 2014. From 1 July 2014 art. 8 of the PC 124 agreement of 12 June 2014 on various working conditions (123026/CO/124, indefinite duration) replaces chapters XI, XIV, XVI and XVII of the 2011 agreement, and art. 7 of the 2014 agreement repeats that the employer bears the cost of the personal tachograph card and that a worker who leaves (French: 'voluntarily') or is dismissed for serious cause within 5 years repays a part pro rata temporis. That agreement was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 29 April 2015), which reproduces it as its annex; under art. 32 of the Act of 5 December 1968 the decree takes effect from the agreement's entry into force but never more than one year before its publication, so from 1 July 2014.","evidenceIds":["e3","e4","e5","e6","e7","e8","e9","e10","e11","e12"]}],"quantities":[{"text":"5-year pro-rata period.","evidenceIds":["e2"]}],"limitations":["Archived Belgisch Staatsblad text of the royal decree of 20 September 2012 making binding the PC 124 collective agreement of 13 October 2011 on working conditions (in force 1 January 2011, indefinite duration per Art. 35). Chapter XVII (art. 34) was replaced from 1 July 2014 by art. 7 of agreement 123026/CO/124, which repeats the rule (see timing).","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule.","Update 2026-12-10 (Opus): the PC 124 agreement of 12 June 2014 on various working conditions (123026/CO/124) is archived as pc124-cao-2014-06-12-board-lodging and was read. Its art. 8 puts it in force on 1 July 2014 and replaces chapters 11, 14, 16 and 17 of the agreement of 13 October 2011 (protective clothing, tools, board and lodging, medical selection and tachograph). Art. 7 of the 2014 agreement repeats the employer's cost of the tachograph card and the pro rata repayment within 5 years in the same words, so the 2011 text recorded here is history from 1 July 2014; the 2014 binding royal decree is now archived (see the follow-up of 2026-12-10).","Follow-up 2026-12-10: the royal decree of 10 April 2015 making agreement 123026/CO/124 generally binding is now archived as pc124-cao-binding-2015-04-10-working-conditions-123026 (Gazette of 29 April 2015, pages 23725 to 23728, French and Dutch in two columns) and was read; a timing entry quoting it and art. 32 of the Act of 5 December 1968 was added, and art. 7 of the annexed text was added to the actor, action and exception. The new chapter Vbis (code 95 training, transport, exam and administrative costs borne by the employer) is a separate rule that no proposition records yet. This replaces the earlier statements that the 2014 agreement or its binding decree was not archived or not checked. The decree date and Gazette date in the FPS Employment posting sheet (guidance: royal decree of 21 April 2015, Gazette 8 May 2015) are wrong; the Gazette shows 10 April 2015 and 29 April 2015. The effective date from 1 July 2014 is this reader's application of art. 32, for the reviewer to confirm. The only later amendment of 123026 seen in the archive is the agreement of 30 September 2019 (155211/CO/124, printed on the first page of pc124-cao-binding-2020-03-06-worker-categories-155214, passage p-96e003066a128ab2a4de4261), which adds a chapter Vbis (code 95 driver training costs borne by the employer, from 1 September 2019) and changes nothing else; amendments after 2019 were not searched for.","LR5 improvement 2026-12-11: language difference recorded, not resolved. Art. 7 of 123026/CO/124 (passage p-3874b65e820b4486bed8247a) says in French 'quitte volontairement l'entreprise ou est licencié pour motif grave' and in Dutch 'de onderneming verlaat of ontslagen wordt om dringende redenen'. Both are authentic; the contrast with dismissal for serious cause suggests the worker's own departure, but the Dutch does not say so. Flie must not compute a repayment after an ordinary dismissal by the employer without the company's own recorded decision. The register entry is now row 66 of Q-e694eb3e (see the next line).","LR5 improvement 2026-12-11: under D-047877e9-2593-41f5-8123-bc55b8264a28 the language difference of art. 7 is recorded once, as documentation only, in row 66 of Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d (docs/open-questions-details.md), because Flie computes no tachograph-card repayment; both readings are kept and neither is the default. Art. 33 of the 2011 agreement (p-678ef1314d89a07e1761b99f) added as context for the voluntary reading.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-07-01","evidenceIds":["e9","e7","e11","e12"],"note":"Agreement 123026, art. 7 (tachograph card), of 12 June 2014 (joint committee 124) is in force from 1 July 2014. It was made generally binding by the royal decree of 10 April 2015, published on 29 April 2015; under art. 32 of the Act of 5 December 1968 that has effect from the start of the agreement, which is less than one year before publication. The 2011 agreement already held a similar rule, so an earlier wording may have applied."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-77bda091-5e7d-4363-8746-dedbe7612fcc

- inputSha256: `733950c8591ed0e633d67cbc2b9e1576ae092412e606e9c2be309112bba5ae34`
- dependencyDigests: `{}`
- passages: pc124-cao-2026-03-19-wage-scales/p-88cb85192d6c6d462b3ebea6 (cited), pc124-cao-2026-03-19-wage-scales/p-079976db765c7d8375289568 (cited), pc124-cao-2026-03-19-wage-scales/p-1f48dd69719f144b2775c294 (context), pc124-cao-2026-03-19-wage-scales/p-f88a903671b318cb5bebb6b6 (cited), pc124-wage-scales-cao-binding-2026-09-15/p-9d4962d4f1f47897d048447e (context), pc124-wage-scales-cao-binding-2026-09-15/p-39be859d5fa10df36c3d8d33 (cited), pc124-wage-scales-cao-binding-2026-09-15/p-129446ddbf8be24ffa04c06a (context), pc124-wage-scales-cao-binding-2026-09-15/p-f2ccec3880456e06204156cf (cited), pc124-wage-scales-cao-binding-2026-09-15/p-075400cfd85e849c087911a7 (context), pc124-wage-scales-cao-binding-2026-09-15/p-119270b42376ae94f319fa92 (cited), pc124-wage-scales-cao-binding-2026-09-15/p-2cff09d857b9eee8915077a1 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-77bda091-5e7d-4363-8746-dedbe7612fcc","kind":"obligation","title":"PC 124 health surveillance during working time: time paid as working time and travel costs borne by the employer (art. 8/1 wage-scale CAO, from 1 April 2026)","jurisdiction":"BE","regulatoryIds":["REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2026-03-19-wage-scales","passageId":"p-079976db765c7d8375289568","quote":"Artil<eL 3. Hoofdstuk 5 (Vaststelling van de"},{"id":"e2","sourceId":"pc124-cao-2026-03-19-wage-scales","passageId":"p-079976db765c7d8375289568","quote":"overeenkomst van 12 juni 2014 betreffende de"},{"id":"e3","sourceId":"pc124-cao-2026-03-19-wage-scales","passageId":"p-079976db765c7d8375289568","quote":"\"Artikel8/1. In overeenstemming met artikell.4-"},{"id":"e4","sourceId":"pc124-cao-2026-03-19-wage-scales","passageId":"p-079976db765c7d8375289568","quote":"11 van de Codex over het welzijn op het werk,"},{"id":"e5","sourceId":"pc124-cao-2026-03-19-wage-scales","passageId":"p-079976db765c7d8375289568","quote":"moet het gezondheidstoezicht op de arbeiders"},{"id":"e6","sourceId":"pc124-cao-2026-03-19-wage-scales","passageId":"p-079976db765c7d8375289568","quote":"plaatsvinden tijdens de arbeidstijd. De tijd die de"},{"id":"e7","sourceId":"pc124-cao-2026-03-19-wage-scales","passageId":"p-079976db765c7d8375289568","quote":"arbeider hieraan besteed wordt als arbeidstijd"},{"id":"e8","sourceId":"pc124-cao-2026-03-19-wage-scales","passageId":"p-079976db765c7d8375289568","quote":"bezoldigd en de verplaatsingskosten zijn ten"},{"id":"e9","sourceId":"pc124-cao-2026-03-19-wage-scales","passageId":"p-079976db765c7d8375289568","quote":"laste van de werkgever.\""},{"id":"e10","sourceId":"pc124-cao-2026-03-19-wage-scales","passageId":"p-f88a903671b318cb5bebb6b6","quote":"I<omsttreedt in werl<ing op 1 apri12026."},{"id":"e11","sourceId":"pc124-cao-2026-03-19-wage-scales","passageId":"p-f88a903671b318cb5bebb6b6","quote":"Zij heeft dezelfde geldigheidsduur en"},{"id":"e12","sourceId":"pc124-cao-2026-03-19-wage-scales","passageId":"p-88cb85192d6c6d462b3ebea6","quote":"arbeiders die zij tewerkstellen."},{"id":"e13","sourceId":"pc124-wage-scales-cao-binding-2026-09-15","passageId":"p-39be859d5fa10df36c3d8d33","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 19 maart 2026, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de sectorale loonschalen."},{"id":"e14","sourceId":"pc124-wage-scales-cao-binding-2026-09-15","passageId":"p-f2ccec3880456e06204156cf","quote":"Publicatie van 7 oktober 2026"},{"id":"e15","sourceId":"pc124-wage-scales-cao-binding-2026-09-15","passageId":"p-119270b42376ae94f319fa92","quote":"Deze collectieve arbeidsovereenkomst treedt in werking op 1 april 2026."},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e17","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."}],"actor":{"text":"PC 124 employer, for the manual workers (arbeiders, under a contract of employment for manual workers) it employs (new art. 8/1 of the wage-scale CAO of 12 June 2014).","evidenceIds":["e1","e2","e3","e12"]},"action":{"text":"Has the health surveillance take place during working hours, pays the time spent as working time and bears the travel costs.","evidenceIds":["e5","e6","e7","e8","e9"]},"conditions":[{"text":"Stated as applying art. I.4-11 of the Code on well-being at work.","evidenceIds":["e3","e4"]}],"timing":[{"text":"In force from 1 April 2026, with the same validity and notice terms as the CAO of 12 June 2014 it amends.","evidenceIds":["e10","e11"]},{"text":"General binding force: the agreement (199089/CO/124) was made generally binding by the royal decree of 15 September 2026 (Belgian Official Gazette of 7 October 2026), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 April 2026, less than a year before 7 October 2026, so it is generally binding from 1 April 2026.","evidenceIds":["e13","e14","e15","e16"]}],"limitations":["Research package rq-6fd78c0403253c6e97708f1b385798fa (p-079976db765c7d8375289568). The assigned passage contains no wage table: the 2026 CAO inserts art. 8/1 (health surveillance) and replaces art. 10 (student minimum hourly wage EUR 16.000 from 1 April 2026, indexed each 1 July, on p-1f48dd69719f144b2775c294, outside this package). No wage-scale amounts are stated here.","Art. I.4-11 of the Code on well-being at work (the statutory basis) was not read; OCR renders it \"artikell.4-11\".","For Flie, medical-examination time should be recorded as paid working time and any travel as an employer cost.","Sectoral collective agreement (CAO) of Joint Committee 124 as deposited and registered; it is not legislation. The amending CAO of 19 March 2026 (199089/CO/124) was declared generally binding by royal decree of 15 September 2026 (archived as pc124-wage-scales-cao-binding-2026-09-15, Official Gazette 7 October 2026), whose annex reproduces the agreement. Evidence quotes come from the deposited copy, not from the Gazette text; the start of the general binding force is in the timing claims.","The archived PDF is a two-column Dutch/French text extracted line by line; evidence quotes are short fragments of the Dutch column on one extracted line and keep OCR errors exactly as extracted (for example 'Artil<el', 'l' for '1', 'S' for '5'). Check the original PDF visually before relying on numbers.","LR5 improvement 2026-12-10: actor limited to the manual workers (arbeiders) of PC 124 employers per art. 1 of the agreement (p-88cb85192d6c6d462b3ebea6).","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-04-01","evidenceIds":["e15","e14","e17"],"note":"Art. 5 of the PC 124 agreement of 19 March 2026 sets 1 April 2026. The royal decree making it generally binding was published on 7 October 2026, less than a year later, so it reaches back to that date (art. 32 of the Act of 5 December 1968)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88

- inputSha256: `101e8eccf91efb45d3afdbaef741b3aaeb2bbd796e9bd99d025c18ead8a43ba2`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-a/p-b0568dcc185d4c86a3d400bb (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-948013620fc8ef188e242203 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-9bf0845b30ceb160c39d9220 (context), pc124-dredging-binding-royal-decree-2014-02-21/p-3c723680a539f7f1bf3f34d1 (context), pc124-dredging-binding-royal-decree-2014-02-21/p-2109e81955699d9c951b60e1 (cited), pc124-dredging-binding-royal-decree-2014-02-21/p-51baf6717d5dbd4c165b16f4 (cited), pc124-dredging-binding-royal-decree-2014-02-21/p-529eb1e5026491ad1fa4269b (cited), pc124-dredging-binding-royal-decree-2014-02-21/p-4f766f064a00ed0a02fd4ad1 (cited), pc124-dredging-binding-royal-decree-2014-02-21/p-b906e9b405fd296b0b473222 (context), pc124-dredging-binding-royal-decree-2014-02-21/p-835b2c9ad791b50810309f9d (context), pc124-dredging-binding-royal-decree-2014-02-21/p-83d69724943f608b0c938a41 (cited), pc124-dredging-binding-royal-decree-2014-02-21/p-732a35d0ce4bc3572b452ca1 (context), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-666ea0bd8932b84f56b5ad24 (context), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-1704ad5484a9f18c80b6c444 (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-7106f84ffa33bb2975393248 (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-e6ec5df21883f33f8b677d52 (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-7e4aa98d8a98db856e7a15cd (context), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-fe7a0fca80c7dcf63e80acee (context), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-b6a8003232284f9638d4c1f6 (context), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-a93bbef6228a10cf6903ad8f (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-d7cddc7fb9cd4e9e696565c1 (context), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-2370a287d063c54bcc66f9da (context), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-5a701f8e812e1ea890d1b5ef (cited), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-0e937fb4b3b1387dc9f25c84 (context), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-4b770df28f2cecafbb0ed788 (cited), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-c4c4a49c2fcce1687a6241e7 (context), pc124-cao-2026-03-19-ready-mixed-amendment/p-68f439d28bc7cbd10352b8cb (cited), pc124-cao-2026-03-19-ready-mixed-amendment/p-fd76cd7cb0360c900aedb733 (context), pc124-cao-2026-03-19-ready-mixed-amendment/p-a8b019ec8bb31274bada1a60 (cited), pc124-cao-2026-03-19-ready-mixed-amendment/p-aa493a0d36f8041619027106 (cited), pc124-cao-2026-03-19-ready-mixed-amendment/p-7992372b030b85a5940e165f (cited), pc124-wage-scales-cao-binding-2015-04-10/p-af16c06ac84c0dffaf60f039 (context), pc124-wage-scales-cao-binding-2015-04-10/p-559ea82fb4991c1eda4dda4c (cited), pc124-wage-scales-cao-binding-2015-04-10/p-8434fbfd7071750e6c344477 (context), pc124-wage-scales-cao-binding-2015-04-10/p-99713c8655cb1befaf26bedd (context), pc124-wage-scales-cao-binding-2015-04-10/p-069a7d65cf9989efc6ed0de6 (cited), pc124-wage-scales-cao-binding-2015-04-10/p-6926ea9932cf28451ca813cd (context), pc124-cao-2014-06-12-worker-categories/p-4450e199c96195c8fbfb7918 (context), pc124-cao-2014-06-12-worker-categories/p-217e707b42c30b48cca0c5cc (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-3874b65e820b4486bed8247a (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-5b2d817a0ef729f2b1a03ed0 (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-d7cb1aed208936c2a13a36d8 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-f570259461c14d93bcf677e9 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-801aaba49d1d31ea97643de5 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-a2740c39a6fd8e047bba761b (context), pc124-wage-supplements-cao-binding-2015-04-10/p-4e02ea4cd78163852cdb8e4c (context), pc124-wage-supplements-cao-binding-2015-04-10/p-d7fb04535dfe3b853a1fb17b (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-fd58d9118fc006509f5857f0 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-07dc62f8c19c9365ba773406 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-29b88c4a09599f34b1290995 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-3a06133e552139c674bdb00f (context), pc124-travel-cao-binding-2015-04-10/p-299fe52dcba03a63b09da961 (context), pc124-travel-cao-binding-2015-04-10/p-c4cff17a2a082e1f1c296475 (cited), pc124-travel-cao-binding-2015-04-10/p-410d04a0d55473da687e6bcd (context), pc124-travel-cao-binding-2015-04-10/p-4746db85f08f33c27ef4746f (context), pc124-travel-cao-binding-2015-04-10/p-952176e8187fc951aa2fc823 (cited), pc124-travel-cao-binding-2015-04-10/p-67b327980df3f5b98664e477 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-678ef1314d89a07e1761b99f (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-2df1826967734ad49ebf559c (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-9c80802500f02a3c75c49c3c (context), pc124-dredging-binding-royal-decree-2014-02-21/p-1ec3a6c108d4c166b9866019 (cited), pc124-dredging-binding-royal-decree-2014-02-21/p-c7221b6ba3eed084566aa24e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88","kind":"reference","title":"PC 124 working-conditions CAO: dredging and ready-mix concrete supplementary agreements","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-948013620fc8ef188e242203","quote":"Art. 3. Een aanvullende overeenkomst regelt bepaalde arbeidsvoorwaarden van de aan boord van het baggermaterieel tewerkgestelde arbeiders"},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-948013620fc8ef188e242203","quote":"Een andere aanvullende overeenkomst regelt bepaalde arbeidsvoorwaarden van de arbeiders tewerkgesteld in de betoncentrales die stortklaar beton produceren en leveren aan derden."},{"id":"e3","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-948013620fc8ef188e242203","quote":"Voor de bij deze aanvullende overeenkomsten niet beoogde gevallen, geldt de huidige collectieve arbeidsovereenkomst."},{"id":"e4","sourceId":"pc124-dredging-binding-royal-decree-2014-02-21","passageId":"p-2109e81955699d9c951b60e1","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 13 juni 2013"},{"id":"e5","sourceId":"pc124-dredging-binding-royal-decree-2014-02-21","passageId":"p-51baf6717d5dbd4c165b16f4","quote":"Gegeven te Brussel, 21 februari 2014."},{"id":"e6","sourceId":"pc124-dredging-binding-royal-decree-2014-02-21","passageId":"p-4f766f064a00ed0a02fd4ad1","quote":"Inhoudstafel van 5 augustus 2014"},{"id":"e7","sourceId":"pc124-dredging-binding-royal-decree-2014-02-21","passageId":"p-529eb1e5026491ad1fa4269b","quote":"waarvan de gewone activiteit bestaat in het uitvoeren van baggerwerken."},{"id":"e8","sourceId":"pc124-dredging-binding-royal-decree-2014-02-21","passageId":"p-83d69724943f608b0c938a41","quote":"Art. 23. Deze collectieve arbeidsovereenkomst treedt in werking op 1 augustus 2013."},{"id":"e9","sourceId":"pc124-dredging-binding-royal-decree-2014-02-21","passageId":"p-83d69724943f608b0c938a41","quote":"Deze collectieve arbeidsovereenkomst wordt gesloten voor onbepaalde duur"},{"id":"e10","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-1704ad5484a9f18c80b6c444","quote":"Gegeven te Brussel, 18 mei 2008."},{"id":"e11","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-e6ec5df21883f33f8b677d52","quote":"35496 BELGISCH STAATSBLAD — 03.07.2008"},{"id":"e12","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-1704ad5484a9f18c80b6c444","quote":"mer 80435/CO/124)"},{"id":"e13","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-7106f84ffa33bb2975393248","quote":"die stortklaar beton produceren en/of leveren;"},{"id":"e14","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-a93bbef6228a10cf6903ad8f","quote":"een onbepaalde tijd. Zij treedt in werking op 1 juli 2006. Zij kan worden"},{"id":"e15","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-5a701f8e812e1ea890d1b5ef","quote":"Gegeven te Brussel, 13 juni 2010."},{"id":"e16","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-4b770df28f2cecafbb0ed788","quote":"54222 BELGISCH STAATSBLAD — 20.08.2010"},{"id":"e17","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-5a701f8e812e1ea890d1b5ef","quote":"96323/CO/124"},{"id":"e18","sourceId":"pc124-cao-2026-03-19-ready-mixed-amendment","passageId":"p-68f439d28bc7cbd10352b8cb","quote":"199091"},{"id":"e19","sourceId":"pc124-cao-2026-03-19-ready-mixed-amendment","passageId":"p-a8b019ec8bb31274bada1a60","quote":"montant de 6,00 € est accordée lorsque le"},{"id":"e20","sourceId":"pc124-cao-2026-03-19-ready-mixed-amendment","passageId":"p-aa493a0d36f8041619027106","quote":"montant de 6,50 € est accordée lorsque le"},{"id":"e21","sourceId":"pc124-cao-2026-03-19-ready-mixed-amendment","passageId":"p-7992372b030b85a5940e165f","quote":"entre en vigueur le 1er avril 2026."},{"id":"e22","sourceId":"pc124-cao-2026-03-19-ready-mixed-amendment","passageId":"p-7992372b030b85a5940e165f","quote":"en vigueur le 1er avril 2027."},{"id":"e23","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-948013620fc8ef188e242203","quote":"met uitzondering van diegenen die tewerkgesteld zijn aan de voorbereiding van het stort en aan het ophogen van de dijken."},{"id":"e24","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-559ea82fb4991c1eda4dda4c","quote":"Art. 3. Een aanvullende overeenkomst regelt bepaalde arbeidsvoorwaarden van de aan boord van het baggermaterieel tewerkgestelde arbeiders"},{"id":"e25","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-559ea82fb4991c1eda4dda4c","quote":"Voor de bij deze aanvullende overeenkomsten niet beoogde gevallen, geldt de huidige collectieve arbeidsovereenkomst."},{"id":"e26","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-069a7d65cf9989efc6ed0de6","quote":"Art. 11. Deze collectieve arbeidsovereenkomst treedt in werking op 1 juli 2014 en vervangt de hoofdstukken 2, 5, 6, 7 en 8 van de collectieve arbeidsovereenkomst van 13 oktober 2011 betreffende de arbeidsvoorwaarden (registratienummer : 106851/CO/124)."},{"id":"e27","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-217e707b42c30b48cca0c5cc","quote":"en vervangt de hoofdstukken 3, 4 en 9 van de CAO"},{"id":"e28","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-5b2d817a0ef729f2b1a03ed0","quote":"vervangt de hoofdstukken XI, XIV, XVI en XVII van de"},{"id":"e29","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-801aaba49d1d31ea97643de5","quote":"HOOFDSTUK I. - Toepassingsgebied"},{"id":"e30","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-d7fb04535dfe3b853a1fb17b","quote":"1 juli 2014 en vervangt de hoofdstukken X, XII en XIII van de collectieve"},{"id":"e31","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-29b88c4a09599f34b1290995","quote":"123049/CO/124"},{"id":"e32","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-c4cff17a2a082e1f1c296475","quote":"1 juli 2014 en vervangt hoofdstuk 15 van de collectieve arbeidsovereen-"},{"id":"e33","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-952176e8187fc951aa2fc823","quote":"123377/CO/124"},{"id":"e34","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-2df1826967734ad49ebf559c","quote":"HOOFDSTUK XVIII. - Geldigheidsduur"},{"id":"e35","sourceId":"pc124-dredging-binding-royal-decree-2014-02-21","passageId":"p-1ec3a6c108d4c166b9866019","quote":"Art. 3. Dit hoofdstuk genomen in uitvoering van artikel 3 van de collectieve arbeidsovereenkomst gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de arbeidsvoorwaarden"}],"actor":{"text":"Workers on board dredging equipment, workers on spoil sites (the dump) after dyke construction, except those preparing the dump or raising the dykes, and workers in ready-mix concrete plants producing and supplying ready-mixed concrete to third parties, under PC 124.","evidenceIds":["e1","e2","e23"]},"action":{"text":"Certain working conditions for these workers are governed by separate supplementary agreements; the general working-conditions agreement applies to cases they do not cover.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Dredging: the PC 124 agreement of 13 June 2013 (116029/CO/124), applying to PC 124 undertakings whose usual activity is dredging, in force 1 August 2013 for an indefinite period, was made generally binding by the royal decree of 21 February 2014 (Belgian Official Gazette of 5 August 2014). Its chapter II (wages and working conditions) states that it implements art. 3 of the working-conditions agreement (art. 3).","evidenceIds":["e4","e5","e6","e7","e8","e9","e35"]},{"text":"Ready-mixed concrete: the PC 124 agreement on new work regimes (80435/CO/124), applying to workers of undertakings that produce and/or deliver ready-mixed concrete and their employers, in force 1 July 2006 for an indefinite period, was made generally binding by the royal decree of 18 May 2008 (Belgian Official Gazette of 3 July 2008); its amendment of 8 October 2009 (96323/CO/124) by the royal decree of 13 June 2010 (Gazette of 20 August 2010).","evidenceIds":["e10","e11","e12","e13","e14","e15","e16","e17"]}],"timing":[{"text":"The PC 124 agreement of 19 March 2026 (199091/CO/124, deposited text) amends the ready-mixed concrete agreement from 1 April 2026: the meal allowance of its art. 11 becomes EUR 6.00 (additional allowance EUR 3.25), and EUR 6.50 (EUR 3.75) from 1 April 2027.","evidenceIds":["e18","e19","e20","e21","e22"]},{"text":"Art. 3 (chapter I) still stands: from 1 July 2014 the 2014 agreements replace chapters 2, 5, 6, 7 and 8 (wage-scale agreement of 12 June 2014, art. 11), chapters 3, 4 and 9 (worker-categories agreement of 12 June 2014, art. 15), chapters X, XII and XIII (wage-supplements agreement of 12 June 2014, 123049/CO/124, art. 8), chapter XV (travel agreement of 12 June 2014, 123377/CO/124, art. 11) and chapters XI, XIV, XVI and XVII (working-conditions agreement 123026, art. 8) of the 2011 agreement, so that only chapter I (scope) and chapter XVIII (duration) are not replaced; and the wage-scale agreement of 12 June 2014 (generally binding by royal decree of 10 April 2015) restates the same carve-out in its own art. 3, keeping the general agreement for cases not covered.","evidenceIds":["e24","e25","e26","e27","e28","e29","e30","e31","e32","e33","e34"]}],"limitations":["Archived Belgisch Staatsblad text of the royal decree of 20 September 2012 making binding the PC 124 collective agreement of 13 October 2011 on working conditions (in force 1 January 2011, indefinite duration per Art. 35). The general agreement has been largely replaced by later PC 124 agreements from 1 July 2014 (chapters II to XVII; see the timing entry); art. 3, in chapter I, is not among the replaced chapters and is restated in art. 3 of the wage-scale agreement of 12 June 2014.","[Corrected 2026-12-10: the supplementary agreements are now identified; see the follow-up of 2026-12-10.]","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule.","Follow-up 2026-12-10: the supplementary agreements are now archived and identified: dredging agreement 116029/CO/124 with its binding royal decree of 21 February 2014 (pc124-dredging-binding-royal-decree-2014-02-21, Justel/Gazette page with the agreement annexed; also pc124-cao-2013-06-13-dredging-conditions, deposited text, and a French copy), and the ready-mixed concrete agreement 80435/CO/124 with its binding royal decrees of 18 May 2008 and 13 June 2010 for the 2009 amendment (pc124-ready-mixed-work-regimes-cao-binding-2008-05-18, -amendment-cao-binding-2010-06-13; deposited texts pc124-cao-2006-06-22-ready-mixed-work-regimes and pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment). Two conditions and a timing entry quote them. The 2011 text does not name the 'aanvullende overeenkomsten' of art. 3. For dredging the link is stated in the agreement itself: its scope is undertakings whose usual activity is dredging, and its art. 3 says that its chapter II implements art. 3 of the working-conditions agreement for workers on board dredging equipment and on the dump, with the same exclusion. For ready-mixed concrete the match is this reader's identification, because that agreement concerns new work regimes and does not mention art. 3. The binding decree dates the ready-mix agreement 26 June 2006, the deposited text and the 2026 amendment 22 June 2006. The 2026 amendment (199091/CO/124) is deposited text only; no royal decree making it generally binding is archived, so its meal-allowance amounts bind only as an agreement for now. The contents of the two agreements are not part of this record: rules of the ready-mix agreement are recorded for example in lk-9b544207-a699-4a65-aef1-e76b97525ff7, lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287 and lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d, and the wage rules of the dredging agreement in lk-cdf16042-0bae-485c-9609-f7a238c273ed.","LR5 improvement 2026-12-11: the open point 'whether art. 3 itself still stands was not checked' (and the unverified chapter list 'III, IV, IX, XI, XIV to XVII') was replaced by the replacement clauses of the 2014 agreements and art. 3 of the wage-scale agreement of 12 June 2014 (timing entry); the actor now carries art. 3's exclusion of dump-preparation and dyke-raising workers and the 'to third parties' limit for concrete plants. The 2026 amending agreement 199091 describes 80435 as 'already amended' by 96323 only (lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-04-01","evidenceIds":["e21"],"note":"Start of the latest part in effect: art. 5 of the PC 124 agreement of 19 March 2026 (199091/CO/124), which sets the meal allowance of EUR 6.00. The EUR 6.50 starts only on 1 April 2027 (same article). The other parts are older: the split in art. 3 since 1 January 2011, the dredging agreement since 1 August 2013 and the 2014 replacements since 1 July 2014. No royal decree making agreement 199091 generally binding is archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-cdf16042-0bae-485c-9609-f7a238c273ed

- inputSha256: `0db87cc58480eea579401de89a647f311e7dfa1534c378ff8e448b65fa9d0d5f`
- dependencyDigests: `{}`
- passages: pc124-minimum-wages-2026/p-725db387d7dcc078637b1cec (context), pc124-minimum-wages-2026/p-f05d945692af1c368dbca72d (cited), pc124-minimum-wages-2026/p-535ece6e007827b015d42115 (context), pc124-minimum-wages-2026/p-6eac5af87b072bbd76189866 (context), pc124-minimum-wages-2026/p-8ef5530aac2a40f14c624623 (cited), pc124-minimum-wages-2026/p-657514fd8c67748467b9cd31 (context), pc124-cao-2013-06-13-dredging-conditions/p-ec46a32fd3561b59ab9ebe70 (context), pc124-cao-2013-06-13-dredging-conditions/p-f417fa8d68d52dfbec6b85a3 (cited), pc124-cao-2013-06-13-dredging-conditions/p-df2b300056cda7bb14eea197 (context), pc124-cao-2013-06-13-dredging-conditions/p-07f377dc2c14d722ea25c5d5 (context), pc124-cao-2013-06-13-dredging-conditions/p-fddad3cf716c63b397b7017a (cited), pc124-cao-2013-06-13-dredging-conditions/p-843e9779ca542f25a95fdfe2 (context), pc124-dredging-binding-royal-decree-2014-02-21/p-4f766f064a00ed0a02fd4ad1 (cited), pc124-dredging-binding-royal-decree-2014-02-21/p-3c723680a539f7f1bf3f34d1 (context), pc124-dredging-binding-royal-decree-2014-02-21/p-2109e81955699d9c951b60e1 (cited), pc124-dredging-binding-royal-decree-2014-02-21/p-51baf6717d5dbd4c165b16f4 (cited), pc124-dredging-binding-royal-decree-2014-02-21/p-529eb1e5026491ad1fa4269b (context), pc124-dredging-binding-royal-decree-2014-02-21/p-835b2c9ad791b50810309f9d (context), pc124-dredging-binding-royal-decree-2014-02-21/p-83d69724943f608b0c938a41 (cited), pc124-dredging-binding-royal-decree-2014-02-21/p-732a35d0ce4bc3572b452ca1 (context), pc124-cao-2013-06-13-dredging-conditions/p-187ebc2438781e8ef3f6fd9f (context), pc124-cao-2013-06-13-dredging-conditions/p-637b9f57f2678e79518c7936 (cited), pc124-cao-2013-06-13-dredging-conditions/p-654ffba2f48510e762d16c0b (context), pc124-dredging-binding-royal-decree-2014-02-21/p-1ec3a6c108d4c166b9866019 (cited), pc124-dredging-binding-royal-decree-2014-02-21/p-c7221b6ba3eed084566aa24e (cited), pc124-dredging-binding-royal-decree-2014-02-21/p-e1bce366edea9824e1ae2bd4 (context), pc124-dredging-binding-royal-decree-2014-02-21-fr/p-77df2446dc12d4b6f9701cff (context), pc124-dredging-binding-royal-decree-2014-02-21-fr/p-f1add0623ade89446129103a (cited), pc124-dredging-binding-royal-decree-2014-02-21-fr/p-f5335060b0bb55e8985d12a0 (context), pc124-dredging-binding-royal-decree-2014-02-21-fr/p-621c5d5cf70b7768fec23b45 (context), pc124-dredging-binding-royal-decree-2014-02-21-fr/p-8a7e0cfa6edf5cddeb1b90b1 (cited), pc124-dredging-binding-royal-decree-2014-02-21-fr/p-5c7e4bf3e9de249b11a96896 (context), pc124-dredging-binding-royal-decree-2014-02-21/p-b906e9b405fd296b0b473222 (context), pc124-dredging-binding-royal-decree-2014-02-21/p-a1d75ec1ff6129b17ca663a6 (context), pc124-dredging-binding-royal-decree-2014-02-21/p-de596aa1e535c9f47289e1d2 (cited), pc124-dredging-binding-royal-decree-2014-02-21/p-e3793630c9eaab00312b3124 (context), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-144d8c996ebbe9f4c1eb2ab5 (context), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-cccc1acf11550cebf4167fb7 (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-6780e0cfdd15b51e9c38671c (context), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-666ea0bd8932b84f56b5ad24 (context), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-1704ad5484a9f18c80b6c444 (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-7106f84ffa33bb2975393248 (context), pc124-wage-scales-cao-binding-2015-04-10/p-af16c06ac84c0dffaf60f039 (context), pc124-wage-scales-cao-binding-2015-04-10/p-559ea82fb4991c1eda4dda4c (cited), pc124-wage-scales-cao-binding-2015-04-10/p-8434fbfd7071750e6c344477 (context), pc124-wage-scales-cao-binding-2015-04-10/p-99713c8655cb1befaf26bedd (context), pc124-wage-scales-cao-binding-2015-04-10/p-069a7d65cf9989efc6ed0de6 (cited), pc124-wage-scales-cao-binding-2015-04-10/p-6926ea9932cf28451ca813cd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cdf16042-0bae-485c-9609-f7a238c273ed","kind":"reference","title":"FOD WASO minimum-wage database (instruction): wages of PC 124 dredging, dump and ready-mix concrete plant workers are regulated by supplementary agreements (dredging: CAO of 13 June 2013, 116029, generally binding by royal decree of 21 February 2014; ready-mix: CAO 80435), which build on the general PC 124 category wages; the general agreement governs cases they do not cover","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-minimum-wages-2026","passageId":"p-f05d945692af1c368dbca72d","quote":"De lonen van de arbeiders die tewerkgesteld zijn aan boord van het baggermaterieel"},{"id":"e2","sourceId":"pc124-minimum-wages-2026","passageId":"p-f05d945692af1c368dbca72d","quote":"en van de arbeiders tewerkgesteld in de betoncentrales die stortklaar beton produceren en leveren aan derden, worden geregeld in andere overeenkomsten dan die waarvan de lonen hier worden vermeld."},{"id":"e3","sourceId":"pc124-minimum-wages-2026","passageId":"p-8ef5530aac2a40f14c624623","quote":"Toepassingsgebied: werkliedenpersoneel in de ondernemingen waarvan de gewone activiteit bestaat in het uitvoeren van baggerwerken"},{"id":"e4","sourceId":"pc124-minimum-wages-2026","passageId":"p-8ef5530aac2a40f14c624623","quote":"Datum ondertekening: 13/06/2013"},{"id":"e5","sourceId":"pc124-minimum-wages-2026","passageId":"p-8ef5530aac2a40f14c624623","quote":"Registratienummer: 116029"},{"id":"e6","sourceId":"pc124-minimum-wages-2026","passageId":"p-8ef5530aac2a40f14c624623","quote":"Datum koninklijk besluit: 21/02/2014"},{"id":"e7","sourceId":"pc124-minimum-wages-2026","passageId":"p-8ef5530aac2a40f14c624623","quote":"Datum Belgisch Staatsblad: 05/08/2014"},{"id":"e8","sourceId":"pc124-minimum-wages-2026","passageId":"p-8ef5530aac2a40f14c624623","quote":"loon- en arbeidsvoorwaarden"},{"id":"e9","sourceId":"pc124-cao-2013-06-13-dredging-conditions","passageId":"p-f417fa8d68d52dfbec6b85a3","quote":"activiteit bestaat in het uitvoeren van baggerwerken."},{"id":"e10","sourceId":"pc124-cao-2013-06-13-dredging-conditions","passageId":"p-fddad3cf716c63b397b7017a","quote":"Artikel 23. Deze cao treedt in werking op 1 augustus"},{"id":"e11","sourceId":"pc124-cao-2013-06-13-dredging-conditions","passageId":"p-fddad3cf716c63b397b7017a","quote":"Zij vervangt de cao van 10 januari 2013 tot vast-"},{"id":"e12","sourceId":"pc124-cao-2013-06-13-dredging-conditions","passageId":"p-fddad3cf716c63b397b7017a","quote":"Deze cao wordt gesloten voor onbepaalde duur, met"},{"id":"e13","sourceId":"pc124-dredging-binding-royal-decree-2014-02-21","passageId":"p-4f766f064a00ed0a02fd4ad1","quote":"Inhoudstafel van 5 augustus 2014"},{"id":"e14","sourceId":"pc124-dredging-binding-royal-decree-2014-02-21","passageId":"p-2109e81955699d9c951b60e1","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 13 juni 2013"},{"id":"e15","sourceId":"pc124-dredging-binding-royal-decree-2014-02-21","passageId":"p-51baf6717d5dbd4c165b16f4","quote":"(Overeenkomst geregistreerd op 10 juli 2013 onder het nummer 116029/CO/124)"},{"id":"e16","sourceId":"pc124-dredging-binding-royal-decree-2014-02-21","passageId":"p-83d69724943f608b0c938a41","quote":"Art. 23. Deze collectieve arbeidsovereenkomst treedt in werking op 1 augustus 2013."},{"id":"e17","sourceId":"pc124-cao-2013-06-13-dredging-conditions","passageId":"p-637b9f57f2678e79518c7936","quote":"Tweede WTK IV Mécanicien en second IV"},{"id":"e18","sourceId":"pc124-dredging-binding-royal-decree-2014-02-21","passageId":"p-c7221b6ba3eed084566aa24e","quote":"- Cutterzuigers van 1 500 PK en meer en baggermolens van 600 liter en meer emmerinhoud :"},{"id":"e19","sourceId":"pc124-dredging-binding-royal-decree-2014-02-21","passageId":"p-c7221b6ba3eed084566aa24e","quote":"Tweede WTK - Mécanicien en second III"},{"id":"e20","sourceId":"pc124-dredging-binding-royal-decree-2014-02-21-fr","passageId":"p-f1add0623ade89446129103a","quote":"(Convention enregistrée le 10 juillet 2013 sous le numéro 116029/CO/124)"},{"id":"e21","sourceId":"pc124-dredging-binding-royal-decree-2014-02-21-fr","passageId":"p-8a7e0cfa6edf5cddeb1b90b1","quote":"- Cutters de 1 500 CV et plus et dragues à godets de 600 litres et plus :"},{"id":"e22","sourceId":"pc124-dredging-binding-royal-decree-2014-02-21-fr","passageId":"p-8a7e0cfa6edf5cddeb1b90b1","quote":"Tweede WTK - Mécanicien en second III"},{"id":"e24","sourceId":"pc124-dredging-binding-royal-decree-2014-02-21","passageId":"p-1ec3a6c108d4c166b9866019","quote":"Voor de bij deze aanvullende collectieve arbeidsovereenkomst niet beoogde gevallen geldt de collectieve overeenkomst."},{"id":"e25","sourceId":"pc124-dredging-binding-royal-decree-2014-02-21","passageId":"p-c7221b6ba3eed084566aa24e","quote":"Art. 4. Het loon van de arbeiders wordt als volgt vastgesteld :"},{"id":"e26","sourceId":"pc124-dredging-binding-royal-decree-2014-02-21","passageId":"p-c7221b6ba3eed084566aa24e","quote":"Eerste stuurman - Premier officier IV + 15 pct./p.c."},{"id":"e27","sourceId":"pc124-dredging-binding-royal-decree-2014-02-21","passageId":"p-de596aa1e535c9f47289e1d2","quote":"vermenigvuldigd met het uurloon van de arbeider van categorie II, vastgesteld door de collectieve overeenkomst, verhoogd met 5 pct."},{"id":"e28","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-cccc1acf11550cebf4167fb7","quote":"Art. 10. Een loontoeslag van 10 pct. berekend op het baremieke"},{"id":"e29","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-1704ad5484a9f18c80b6c444","quote":"mer 80435/CO/124)"},{"id":"e30","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-559ea82fb4991c1eda4dda4c","quote":"Art. 3. Een aanvullende overeenkomst regelt bepaalde arbeidsvoorwaarden van de aan boord van het baggermaterieel tewerkgestelde arbeiders"},{"id":"e31","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-559ea82fb4991c1eda4dda4c","quote":"Een andere aanvullende overeenkomst regelt bepaalde arbeidsvoorwaarden van de arbeiders tewerkgesteld in de betoncentrales die stortklaar beton produceren en leveren aan derden."},{"id":"e32","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-559ea82fb4991c1eda4dda4c","quote":"Voor de bij deze aanvullende overeenkomsten niet beoogde gevallen, geldt de huidige collectieve arbeidsovereenkomst."},{"id":"e33","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-069a7d65cf9989efc6ed0de6","quote":"Art. 11. Deze collectieve arbeidsovereenkomst treedt in werking op 1 juli 2014 en vervangt de hoofdstukken 2, 5, 6, 7 en 8 van de collectieve arbeidsovereenkomst van 13 oktober 2011 betreffende de arbeidsvoorwaarden (registratienummer : 106851/CO/124)."},{"id":"e34","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-069a7d65cf9989efc6ed0de6","quote":"Zij wordt gesloten voor een onbepaalde tijd"},{"id":"e35","sourceId":"pc124-dredging-binding-royal-decree-2014-02-21","passageId":"p-de596aa1e535c9f47289e1d2","quote":"verhoogd met 5 pct. behalve wanneer de wacht gedaan wordt in stromen, rivieren en kanalen bevaarbaar voor schepen van 650 ton en minder. In dat geval wordt een vergoeding betaald gelijk aan het aantal wachturen, vermenigvuldigd met het uurloon van de arbeider van categorie I, vastgesteld in de collectieve overeenkomst."},{"id":"e36","sourceId":"pc124-dredging-binding-royal-decree-2014-02-21","passageId":"p-1ec3a6c108d4c166b9866019","quote":"Art. 3. Dit hoofdstuk genomen in uitvoering van artikel 3 van de collectieve arbeidsovereenkomst gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de arbeidsvoorwaarden, hieronder genoemd \"collectieve overeenkomst\", regelt de arbeidsvoorwaarden van de arbeiders die tewerkgesteld zijn aan boord van het baggermaterieel, voor welke doeleinden dit ook wordt gebruikt."},{"id":"e37","sourceId":"pc124-dredging-binding-royal-decree-2014-02-21","passageId":"p-de596aa1e535c9f47289e1d2","quote":"Wanneer gedurende de wachturen bepaalde taken aan boord worden opgedragen aan een arbeider van categorie II, III of IV die met de wacht belast is, wordt de hieraan door deze arbeider bestede tijd vergoed tegen het uurloon van zijn kwalificatie."},{"id":"e38","sourceId":"pc124-dredging-binding-royal-decree-2014-02-21","passageId":"p-de596aa1e535c9f47289e1d2","quote":"b) In uitzonderlijke gevallen waarin een wacht aan boord overdag en 's nachts moet worden verzekerd, met andere woorden, wanneer het personeel niet werkt ten gevolge van het slecht weder of van tijdelijk stilleggen van het werk, ontvangen de met deze wacht belaste arbeiders een vergoeding gelijk aan het loon van de categorie waartoe ze behoren."}],"actor":{"text":"PC 124 employers of workers on board dredging equipment, workers on the dump after the dikes are built (except dump preparation and dike raising) and workers of ready-mix concrete plants supplying third parties.","evidenceIds":["e1","e2"]},"action":{"text":"For these workers the supplementary agreements set specific wage conditions on top of the general PC 124 category minimums, which still apply to cases they do not cover: the dredging agreement fixes each function's wage, per vessel type, as a PC 124 category with or without a percentage supplement (art. 4) and pays standby on board at the category II hourly wage of the general agreement increased by 5%, or at the category I hourly wage where the standby is on streams, rivers and canals navigable for vessels of 650 tonnes or less (art. 9, a), except that the time a category II, III or IV worker on watch spends on tasks ordered on board is paid at the hourly wage of the worker's own qualification (art. 9, a, second paragraph) and that, where exceptionally a watch on board must be kept day and night because the crew does not work owing to bad weather or a temporary stoppage of the work, the workers on watch are paid the wage of the category to which they belong (art. 9, b); the ready-mix concrete agreement grants supplements calculated on the scale hourly wage (art. 10). The page's statement that their wages are 'regulated in other agreements' does not mean the general category minimums are displaced.","evidenceIds":["e1","e2","e3","e4","e8","e36","e24","e25","e26","e27","e28","e29","e30","e31","e32","e35","e37","e38"]},"timing":[{"text":"Dredging agreement: signed 13 June 2013, registration 116029; generally binding by royal decree of 21 February 2014, Official Gazette 5 August 2014 (as listed on the page).","evidenceIds":["e4","e5","e6","e7"]},{"text":"Dredging agreement (deposited text): applies to PC 124 employers and workers whose usual activity is dredging (art. 1); in force 1 August 2013 for an indefinite period, replacing the agreement of 10 January 2013 (113954) (art. 23).","evidenceIds":["e9","e10","e11","e12"]},{"text":"Royal decree of 21 February 2014 (Official Gazette 5 August 2014), art. 1: the annexed dredging agreement of 13 June 2013 (registered 10 July 2013 under 116029/CO/124) is declared generally binding; the annex keeps the entry into force of 1 August 2013 (art. 23).","evidenceIds":["e13","e14","e15","e16"]},{"text":"The carve-out in force: art. 3 of the PC 124 wage-scale agreement of 12 June 2014 (generally binding by royal decree of 10 April 2015), in force from 1 July 2014 for an indefinite period, restates it and keeps the general agreement for cases the supplementary agreements do not cover; that agreement replaces chapters 2, 5, 6, 7 and 8 of the working-conditions agreement of 13 October 2011 (art. 11).","evidenceIds":["e30","e31","e32","e33","e34"]}],"quantities":[{"text":"Art. 4 wage table, cutter suction dredgers of 1,500 hp or more and bucket dredgers of 600 litres or more, second engineer ('Tweede WTK', 'Mécanicien en second'): category IV in the deposited agreement; category III in the Gazette annex of the royal decree of 21 February 2014, in both its Dutch and its French publication (documentation only; see limitations).","evidenceIds":["e17","e18","e19","e20","e21","e22"]}],"limitations":["Research package rq-b2f2ab07cb0133622279bc9be33d56a9 (batch P1-041). Assigned passages: p-f05d945692af1c368dbca72d and p-8ef5530aac2a40f14c624623 (metadata pop-up of the dredging agreement; it ends with the start of the next entry, the wage-scale agreement of 12 June 2014, continued in p-657514fd8c67748467b9cd31).","Administrative database page of the FPS Employment (instruction), not legislation. The dredging agreement is now archived as pc124-cao-2013-06-13-dredging-conditions (deposited text, 116029/CO/124); art. 4 sets the wages of the functions on each type of vessel as PC 124 categories with percentage supplements. Its binding royal decree (21 February 2014, Official Gazette 5 August 2014, numac 2014012000) is now archived as pc124-dredging-binding-royal-decree-2014-02-21 and confirms the date on the page and in FOD WASO's agreement search read 8 December 2026. FOD WASO's agreement search found no later dredging agreement on 8 December 2026; that search is not archived. The ready-mix concrete agreement is not identified on the page; it is the PC 124 agreement on new work regimes 80435/CO/124 (generally binding by royal decree of 18 May 2008), amended by 96323/CO/124 and 199091/CO/124 (see lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88).","The same carve-out appears in art. 3 of the 2009-2010 and 2011 working-conditions agreements (lk-b2ec4db5 for 2011 and lk-2903c68b for 2009-2010) and, in force, in art. 3 of the PC 124 agreements of 12 June 2014 on sectoral wage scales and on worker categories (cited here from the Gazette annex of the royal decree of 10 April 2015 binding the wage-scale agreement). The dredging agreement's art. 3 refers to art. 3 of the working-conditions agreement; the ready-mix agreement 80435 applies to undertakings that produce and/or supply ready-mixed concrete, while art. 3 speaks of plants that produce and supply it to third parties.","For Flie: a company in dredging or ready-mix concrete still uses the general PC 124 category minimums as the base for those workers; Flie should let the administrator mark such workers and record the function-to-category mapping with its percentage supplement (dredging) and the agreements' own supplements (for example the ready-mix early, late and night supplements), not a separate wage table.","Text difference between the deposited agreement and the Gazette annex (documentation only; the wage table is not used by Flie): in the art. 4 table for cutter suction dredgers of 1,500 hp or more and bucket dredgers of 600 litres or more, the deposited text gives the second engineer ('Tweede WTK', 'Mécanicien en second') category IV in both language columns (passage p-637b9f57f2678e79518c7936 of pc124-cao-2013-06-13-dredging-conditions, extracted line 42: 'Tweede WTK IV Mécanicien en second IV'; checked visually on PDF page 2), while the Dutch Gazette annex of the binding royal decree lists 'Tweede WTK - Mécanicien en second' in category III (passage p-c7221b6ba3eed084566aa24e of pc124-dredging-binding-royal-decree-2014-02-21, block 65). A word-level comparison of the rest of the Dutch texts on 9 December 2026 found editorial differences only ('pct./p.c.' for '%', 'collectieve arbeidsovereenkomst' for 'cao'). The French Gazette text of the same decree (pc124-dredging-binding-royal-decree-2014-02-21-fr, read 9 December 2026) prints the same bilingual table and also lists 'Tweede WTK - Mécanicien en second' in category III (passage p-8a7e0cfa6edf5cddeb1b90b1, block 65; evidence e21 and e22); a row-by-row comparison of the art. 4 table in the Dutch and French Gazette texts found identical function rows and categories, only the vessel-type headings being translated. So both Gazette publications give category III and only the deposited agreement gives category IV; the difference is between the agreement as deposited and as published, not between languages. Which reading is binding (the agreement as concluded, or as published in the annex) was not analysed.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from pc124-dredging-binding-royal-decree-2014-02-21, pc124-dredging-binding-royal-decree-2014-02-21-fr wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the standby pay of art. 9 of the dredging agreement, a) and b), is stated in full."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-07-01","evidenceIds":["e33","e16"],"note":"Latest start among the agreements on which this record rests: art. 11 of the PC 124 wage-scale agreement of 12 June 2014, in force on 1 July 2014. The dredging agreement applies from 1 August 2013 (art. 23) and the ready-mixed concrete agreement is older. The database page itself (guidance) gives no start date for this rule."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d1a0d09a-3f1d-4aa0-9c69-e3bbbbfe5628

- inputSha256: `8d6f4d0640b4f6a660a97789252d140c836b9feda1e2d207efb8ffb1d1fbae75`
- dependencyDigests: `{}`
- passages: pc200-cao-2016-06-09-eco-cheques/p-620c5320028427d2d4bfcca8 (cited), pc200-cao-2016-06-09-eco-cheques/p-3b1cdb2f7947869cd0807250 (cited), pc200-cao-2016-06-09-eco-cheques/p-61dff09d5458e92c04c4cc40 (context), pc200-cao-2016-06-09-eco-cheques/p-34d9ba5fd49171cf5ff623a9 (cited), pc200-cao-2016-06-09-eco-cheques/p-13de81aa5b4d40712c2bb84e (cited), pc200-cao-2016-06-09-eco-cheques/p-d7d6f8ff3ad211ec3796e0c1 (context), pc200-cao-2016-06-09-eco-cheques/p-3e4e7fdc6b2df345499ae8ef (context), pc200-cao-2016-06-09-eco-cheques/p-5d1bd2ac50f3fc48ad24eaa5 (cited), pc200-cao-2016-06-09-eco-cheques/p-9a363df5dfce767d5242671f (cited), pc200-cao-2016-06-09-eco-cheques/p-64686182cd6716db9ddb2a78 (cited), pc200-cao-2016-06-09-eco-cheques/p-0507730ed4c77ccfa2a5e094 (cited), pc200-cao-2016-06-09-eco-cheques/p-845a8fb1a69341c036f22bff (context), pc200-eco-cheques-binding-royal-decree-2017-01-31/p-38e4b3d77ffa13404436014e (cited), pc200-eco-cheques-binding-royal-decree-2017-01-31/p-e303ca8e2325e6cc0ff0de9d (cited), pc200-eco-cheques-binding-royal-decree-2017-01-31/p-4eafb370bbe0e66c997103d1 (cited), pc200-eco-cheques-binding-royal-decree-2017-01-31/p-fafe3a6540baf7a7f0100cfd (cited), pc200-eco-cheques-binding-royal-decree-2017-01-31/p-80a4c54b3a3cb88a0e8dc9f6 (context), pc200-eco-cheques-binding-royal-decree-2017-01-31/p-bb8cda3e69b10ece17808184 (context), pc200-eco-cheques-binding-royal-decree-2017-01-31/p-7ea36083d719d412f6eac336 (cited), pc200-eco-cheques-binding-royal-decree-2017-01-31/p-d1891d6dd4350b7414084933 (cited), pc200-eco-cheques-binding-royal-decree-2017-01-31/p-b83f6befd6cd97856f167943 (context), pc200-eco-cheques-binding-royal-decree-2017-01-31/p-75c6aa91a65011fea1d540a9 (cited), pc200-eco-cheques-binding-royal-decree-2017-01-31/p-edf7e2253d245d8c2bc7b3ad (context), pc200-cao-2016-06-09-eco-cheques/p-3854d7ea672d350a6910895c (context), pc200-eco-cheques-binding-royal-decree-2017-01-31/p-f791bce7fb324729afd8a34a (cited), pc200-eco-cheques-binding-royal-decree-2017-01-31/p-8e15751fef073fc5c2c63917 (context), cao-deposit-notice-2026-04-23/p-9826725a4a6b2df2609045f3 (context), cao-deposit-notice-2026-04-23/p-0f3684be46b33186f3665cc8 (cited), cao-deposit-notice-2026-04-23/p-d89aac6f7201353e472b3605 (context), pc200-eco-cheques-binding-royal-decree-2017-01-31/p-2aed4c3521dce96553481cd6 (context), pc200-eco-cheques-binding-royal-decree-2017-01-31/p-32ad89676890064fc8ccc54f (cited), pc200-eco-cheques-binding-royal-decree-2017-01-31/p-c5b82f31d64aed4f1a6736dd (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d1a0d09a-3f1d-4aa0-9c69-e3bbbbfe5628","kind":"deadline","title":"PC 200 eco-cheques (agreement of 9 June 2016, 134425/CO/200): unless the company converted them in time into an equivalent benefit, paid once a year in June for the reference period June of the previous year to May; an incomplete reference period or a switch between full-time and part-time gives a pro rata amount based on actual work and periods assimilated under CAO 98; on leaving, the employer tells the employee how much is still owed; separately (art. 6), the employer informs employees of the CAO 98 eco-cheque list at the first hand-over and each time it changes; an amending agreement 198967 from 1 June 2026 is listed in a deposit notice but not archived","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-620c5320028427d2d4bfcca8","quote":"W: 134425/CO/200"},{"id":"e2","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-620c5320028427d2d4bfcca8","quote":"Regist.-Enregistr.: 03/08/2016"},{"id":"e3","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-3b1cdb2f7947869cd0807250","quote":"toepassing op de werkgevers en op de bedienden"},{"id":"e4","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-3b1cdb2f7947869cd0807250","quote":"die onder de bevoegdheid van het Aanvullend"},{"id":"e5","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-3b1cdb2f7947869cd0807250","quote":"Paritair Comité voor de Bedienden behoren."},{"id":"e6","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-13de81aa5b4d40712c2bb84e","quote":"treedt in werking op 1 juli 2016. Zij werd"},{"id":"e7","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-13de81aa5b4d40712c2bb84e","quote":"gesloten voor onbepaalde duur en kan door"},{"id":"e8","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-5d1bd2ac50f3fc48ad24eaa5","quote":"§3 De betaling van deze ecocheques vindt plaats"},{"id":"e9","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-5d1bd2ac50f3fc48ad24eaa5","quote":"één keer per jaar op het volgende tijdstip:"},{"id":"e10","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-5d1bd2ac50f3fc48ad24eaa5","quote":"elk kalenderjaar in de loop van de maandjuni."},{"id":"e11","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-9a363df5dfce767d5242671f","quote":"§4 De bovenvermelde bedragen zijn verschuldigd"},{"id":"e12","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-9a363df5dfce767d5242671f","quote":"referteperiode. De referteperiode is de periode"},{"id":"e13","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-9a363df5dfce767d5242671f","quote":"van 12 maanden die loopt vanaf de maand juni"},{"id":"e14","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-9a363df5dfce767d5242671f","quote":"van het voorgaande kalenderjaar tot en met de"},{"id":"e15","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-9a363df5dfce767d5242671f","quote":"maand mei van het betrokken kalenderjaar."},{"id":"e16","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-9a363df5dfce767d5242671f","quote":"pro rata van de werkelijke prestaties en daarmee"},{"id":"e17","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-9a363df5dfce767d5242671f","quote":"volgens de cao nr.98 gelijkstelde periodes"},{"id":"e18","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-9a363df5dfce767d5242671f","quote":"De prorata regeling geldt eveneens bij overgang"},{"id":"e19","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-9a363df5dfce767d5242671f","quote":"van statuut voltijds naar deeltijds en omgekeerd."},{"id":"e20","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-64686182cd6716db9ddb2a78","quote":"§5 Bij uitdiensttreding van de werknemer"},{"id":"e21","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-64686182cd6716db9ddb2a78","quote":"informeert de werkgever de werknemer over het"},{"id":"e22","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-64686182cd6716db9ddb2a78","quote":"nog verschuldigde bedrag aan ecocheques"},{"id":"e23","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-34d9ba5fd49171cf5ff623a9","quote":"informeert de werkgever hen met alle dienstige"},{"id":"e24","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-34d9ba5fd49171cf5ff623a9","quote":"ook telkenmale dat ze door de Nationaal"},{"id":"e25","sourceId":"pc200-eco-cheques-binding-royal-decree-2017-01-31","passageId":"p-38e4b3d77ffa13404436014e","quote":"Inhoudstafel van 14 februari 2017"},{"id":"e26","sourceId":"pc200-eco-cheques-binding-royal-decree-2017-01-31","passageId":"p-e303ca8e2325e6cc0ff0de9d","quote":"31 JANUARI 2017. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 9 juni 2016"},{"id":"e27","sourceId":"pc200-eco-cheques-binding-royal-decree-2017-01-31","passageId":"p-4eafb370bbe0e66c997103d1","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 9 juni 2016"},{"id":"e28","sourceId":"pc200-eco-cheques-binding-royal-decree-2017-01-31","passageId":"p-fafe3a6540baf7a7f0100cfd","quote":"(Overeenkomst geregistreerd op 3 augustus 2016 onder het nummer 134425/CO/200)"},{"id":"e29","sourceId":"pc200-eco-cheques-binding-royal-decree-2017-01-31","passageId":"p-7ea36083d719d412f6eac336","quote":"elk kalenderjaar in de loop van de maand juni."},{"id":"e30","sourceId":"pc200-eco-cheques-binding-royal-decree-2017-01-31","passageId":"p-d1891d6dd4350b7414084933","quote":"De referteperiode is de periode van 12 maanden die loopt vanaf de maand juni van het voorgaande kalenderjaar tot en met de maand mei van het betrokken kalenderjaar."},{"id":"e31","sourceId":"pc200-eco-cheques-binding-royal-decree-2017-01-31","passageId":"p-75c6aa91a65011fea1d540a9","quote":"De voordelen uit dit akkoord kunnen tot uiterlijk 31 oktober van het jaar waarin ecocheques werden uitbetaald omgezet worden in een gelijkwaardig voordeel met ingang van het daaropvolgende jaar."},{"id":"e32","sourceId":"pc200-eco-cheques-binding-royal-decree-2017-01-31","passageId":"p-75c6aa91a65011fea1d540a9","quote":"Voor nieuwe ondernemingen moet dit gebeurd zijn uiterlijk op 31 mei van het jaar waarin ze de eerste uitbetaling zouden moeten doen."},{"id":"e33","sourceId":"pc200-eco-cheques-binding-royal-decree-2017-01-31","passageId":"p-75c6aa91a65011fea1d540a9","quote":"In ondernemingen met een syndicale vertegenwoordiging van de bedienden, gebeurt dit via een schriftelijk akkoord met de syndicale vertegenwoordiging. In ondernemingen zonder syndicale vertegenwoordiging gebeurt dit via een voorafgaandelijke informatie door de werkgever aan de bedienden."},{"id":"e34","sourceId":"pc200-eco-cheques-binding-royal-decree-2017-01-31","passageId":"p-75c6aa91a65011fea1d540a9","quote":"Bij gebrek hieraan uiterlijk op deze datum is de suppletieve sectorale regeling van toepassing."},{"id":"e35","sourceId":"pc200-cao-2016-06-09-eco-cheques","passageId":"p-0507730ed4c77ccfa2a5e094","quote":"suppletieve sectorale regeling van toepassing"},{"id":"e36","sourceId":"pc200-eco-cheques-binding-royal-decree-2017-01-31","passageId":"p-f791bce7fb324729afd8a34a","quote":"Het bedrijfsoverleg kan enkel betrekking hebben op de omzetting van de ecocheques."},{"id":"e37","sourceId":"cao-deposit-notice-2026-04-23","passageId":"p-0f3684be46b33186f3665cc8","quote":"PARITAIR COMITE VOOR DE STOFFERING EN DE HOUTBEWERKING\nCollectieve arbeidsovereenkomst gesloten op 11/03/2026, neergelegd op 17/03/2026 en geregistreerd op 31/03/2026."},{"id":"e38","sourceId":"cao-deposit-notice-2026-04-23","passageId":"p-0f3684be46b33186f3665cc8","quote":"Wijziging van de cao van 9 juni 2016 betreffende de"},{"id":"e39","sourceId":"cao-deposit-notice-2026-04-23","passageId":"p-0f3684be46b33186f3665cc8","quote":"- wijziging van overeenkomst nummer 134425 van 09/06/2016\n- geldigheidsduur : m.i.v. 01/06/2026, voor onbepaalde duur\n- registratienummer : 198967/CO/1260000."},{"id":"e40","sourceId":"pc200-eco-cheques-binding-royal-decree-2017-01-31","passageId":"p-32ad89676890064fc8ccc54f","quote":"Art. 8. Onderhavige collectieve arbeidsovereenkomst treedt in werking op 1 juli 2016."},{"id":"e41","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan"},{"id":"e42","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e43","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"Employers within the competence of PC 200, for their white-collar employees.","evidenceIds":["e3","e4","e5"]},"action":{"text":"Pay the eco-cheques once a year, in the course of June of each calendar year, for the 12-month reference period running from June of the previous calendar year to May of the calendar year concerned.","evidenceIds":["e8","e9","e10","e12","e13","e14","e15"]},"conditions":[{"text":"The full amounts are due only to employees with a complete reference period; employees with an incomplete reference period receive the band amount pro rata of the work actually performed and the periods assimilated under CAO no. 98 (the agreement cites its art. 6, § 3).","evidenceIds":["e11","e16","e17"]},{"text":"The pro rata rule also applies when an employee switches from full-time to part-time or the other way round.","evidenceIds":["e18","e19"]},{"text":"When an employee leaves, the employer informs the employee of the amount of eco-cheques still owed.","evidenceIds":["e20","e21","e22"]},{"text":"Separate information duty (art. 6), not a condition of the June payment or of the pro rata rule: when eco-cheques are first handed over, and each time the National Labour Council changes the list, the employer informs the employees concerned of the list annexed to CAO no. 98 by all appropriate means.","evidenceIds":["e23","e24"]}],"exceptions":[{"text":"The June payment is the suppletive sector regime (art. 5, § 1): a company may convert the eco-cheques into an equivalent benefit taking effect from the following year, at the latest by 31 October of the year in which eco-cheques were paid (a new company at the latest by 31 May of the year in which it would have to make its first payment), by written agreement with the union delegation of the white-collar employees or, in a company without one, by prior information from the employer to the employees. Only where nothing is arranged by that date does the sector regime, and so this June payment, apply. Company-level consultation may only concern this conversion (art. 5, § 3). The conversion and its cost ceiling (art. 5, § 2) are recorded in lk-138d7efb-e296-4da6-908d-b6dccf6f4f6f.","evidenceIds":["e31","e32","e33","e34","e35","e36"]}],"timing":[{"text":"Payment date: once a year, in June. Reference period: June of year N-1 to May of year N. In force from 1 July 2016 for an indefinite period (registered 3 August 2016, 134425/CO/200).","evidenceIds":["e10","e13","e14","e15","e6","e7","e1","e2"]},{"text":"Generally binding by royal decree of 31 January 2017 (art. 1), Gazette 14 February 2017; the annexed agreement is the one registered on 3 August 2016 under 134425/CO/200. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 July 2016, less than a year before 14 February 2017, so it is generally binding on all PC 200 employers and their white-collar employees (art. 31 of that Act) from 1 July 2016.","evidenceIds":["e25","e26","e27","e28","e29","e30","e40","e41","e42","e43"]},{"text":"Possible amendment from 1 June 2026 (unresolved): the Gazette deposit notice of 23 April 2026 lists an agreement concluded on 11 March 2026 (deposited 17 March 2026, registered 31 March 2026) whose subject is the amendment of the agreement of 9 June 2016 on eco-cheques for white-collar employees, 'wijziging van overeenkomst nummer 134425 van 09/06/2016', valid from 1 June 2026 for an indefinite period, registration 198967/CO/1260000. The notice prints it under the heading of the joint committee for upholstery and woodworking (PC 126) with a PC 126 registration suffix, although 134425 is the PC 200 agreement (e1); the notice is internally inconsistent on the committee. The text of agreement 198967 and any binding royal decree are not archived, so whether, and how, the 2016 regime recorded here (June payment, June-May reference period, pro rata rules, conversion) changed from 1 June 2026 is unknown; the record is confirmed only for the period up to 31 May 2026.","evidenceIds":["e37","e38","e39","e1"]}],"limitations":["Source: deposited bilingual text of the PC 200 agreement of 9 June 2016 on eco-cheques (pc200-cao-2016-06-09-eco-cheques, CAO, VERIFIED; deposited 23 June 2016, registered 3 August 2016 under 134425/CO/200), read 9 December 2026. The agreement was made generally binding by royal decree of 31 January 2017, published in the Belgian Official Gazette of 14 February 2017 (pc200-eco-cheques-binding-royal-decree-2017-01-31, Justel/Gazette Dutch text, LEGISLATION, read 9 December 2026), so it binds every PC 200 employer, not only members of the signatory organisations. The annexed text matches the deposited text article by article (same amounts, bands, June payment, June-May reference period, conversion deadlines, cost ceiling, information duties and art. 8). Differences of form only: the Gazette names the former committee 'Aanvullend Nationaal Paritair Comité voor de bedienden' where the deposited copy says 'PC 218'/'m.218', writes the dates in full (1 april 2015) and the amounts as '250 EUR', and has no underscore in 'uiterlijk 31 oktober'. The text of no later PC 200 agreement amending or replacing this one is archived (the only PC 200 eco-cheque agreement text in scripts/legal-sources.ts is this one), but the Gazette deposit notice of 23 April 2026 (cao-deposit-notice-2026-04-23) lists agreement 198967 of 11 March 2026 amending 134425 from 1 June 2026 (see the timing entry and the unresolved reference); its content is unknown, so this text is confirmed only up to 31 May 2026. Whether FOD WASO lists further amendments was not verified here (open point).","Scope: the agreement binds every employer within the competence of the auxiliary joint committee for white-collar workers (PC 200) and its white-collar employees (art. 1), so it also covers the white-collar (office, site-management, technical) staff of construction companies, who fall under PC 200 when no other joint committee is competent (lk-864b7114-818c-4e3b-afd6-127fb496bb51); the manual workers of those companies fall under PC 124, whose sector eco-cheques ended on 31 March 2026 (last grant in May 2026) for employers bound by the agreement of 19 March 2026 (199088/CO/124); for other PC 124 employers that end is unknown, because the agreement of 26 June 2023 (181687/CO/124) was made generally binding by the royal decree of 12 September 2024 and no repeal of that decree is archived (lk-30cb5482-0dde-44c4-8039-0b2ab66c28fa). Which joint committee covers an employee is the company's own setting, not something Flie infers.","The agreement does not itself say how the pro rata is computed (days, hours or months) beyond 'actual work and periods assimilated under CAO 98'; national CAO no. 98, art. 6, sets the floor for part-year workers, changes of category and suspension (lk-80e0eba0-01d0-41d6-871e-47eb74b488ea), and its arts. 5 and 5bis the information duties (lk-d334ae8a-d663-4e38-bfa7-8ee9ce335e61). The cited 'artikel 6, § 3' of CAO 98 is the assimilation rule as amended by 98bis. Whether the sector reference period (June-May) overrides the calendar-year wording of CAO 98, art. 6, was not examined.","Late or missing grant of due eco-cheques is a level-2 offence under art. 166/1 of the Social Penal Code (lk-c8bd5893-1177-4075-94ac-944be24cb219).","For Flie: out of scope; Flie does not grant, convert or calculate eco-cheques. Contract dates, working-time fractions and approved absences held in Flie could be inputs for the payroll provider. Research proposition based on the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: the fourth condition (art. 6) is a separate employer information duty with its own trigger, not a condition of the payment rule; it is now marked as such and named in the title. It was not split into its own record: it has no other dependants and stays bound to the same evidence (e23, e24).","LR5 improvement 2026-12-11: the June payment is not unconditional: art. 5, § 1, of the agreement (quoted from the annex of the binding royal decree of 31 January 2017 and the deposited text) makes the sector regime suppletive where the company converts the eco-cheques into an equivalent benefit by 31 October (new companies 31 May); added as an exception with § 3, cross-referencing lk-138d7efb. The Gazette deposit notice of 23 April 2026 (cao-deposit-notice-2026-04-23) lists agreement 198967 of 11 March 2026 amending 134425 from 1 June 2026, labelled PC 126 although 134425 is a PC 200 agreement; this is recorded as a timing entry and an unresolved reference (schema 1.2.0), and the regime from 1 June 2026 is unknown because 198967 is not archived; its content was not inferred. The art. 6 information duty stays marked as a separate duty in this record and was not split."],"unresolvedReferences":[{"type":"DEPENDS_ON","citation":"Collective agreement of 11 March 2026 amending agreement 134425 of 9 June 2016 on eco-cheques for white-collar employees, registered 198967/CO/1260000, valid from 1 June 2026 for an indefinite period (Gazette deposit notice of 23 April 2026); text and any binding royal decree not archived","sourceId":"cao-deposit-notice-2026-04-23","evidenceIds":["e37","e38","e39"],"note":"Whether this record still states the regime from 1 June 2026 depends on the content of 198967, which is unknown. The notice labels the agreement PC 126 (heading and registration suffix) although 134425 is the PC 200 agreement; this inconsistency is unresolved."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-07-01","evidenceIds":["e6"],"note":"The PC 200 agreement of 9 June 2016 (134425/CO/200) states that it enters into force on 1 July 2016 (art. 8). The agreement was made generally binding by a royal decree published on 14 February 2017."},"applicationUntil":{"status":"UNKNOWN","note":"The agreement was concluded for an indefinite period, but a deposit notice of 23 April 2026 lists an amending agreement of 11 March 2026 (no. 198967) from 1 June 2026. Its text is not archived, so it is unknown whether this wording still applies after 31 May 2026."},"verifiedOn":"2026-12-24"}}
```

## lk-d7dd6a88-2cb0-4543-8c8a-1cd8d18f4162

- inputSha256: `2223f850b64f9c759b386da8b7bf2437da08dde767014bcf00023f9d2a02d00b`
- dependencyDigests: `{}`
- passages: pc124-cao-binding-2015-04-10-working-conditions-123026/p-408aba2b2bdc7d3e78f698aa (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-13894706699c67e8ae12d0c3 (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-24a1683fb97071a42659221f (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-99259751474a5a78caf73956 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-afe74e8e30f4004fb79b57a3 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-638e29f8862107375ff24e08 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-2070dd04b192864bc462a631 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-87eb9dd7bed8e7ac61130178 (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-4a9e5ea5e179cd4bc81ce6b5 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-c2c0ae38e398888d86f59aae (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-0da968be700c53621d3c56b2 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-413664857022c437399ab350 (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-79954457e6b2d80951e2e9bf (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-c2885f53596d5e439543c582 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-98757d8e8c1759f5d686f794 (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-690f3e0d762ca1fef3c8bb73 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-3874b65e820b4486bed8247a (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-5b2d817a0ef729f2b1a03ed0 (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-d7cb1aed208936c2a13a36d8 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d7dd6a88-2cb0-4543-8c8a-1cd8d18f4162","kind":"obligation","title":"PC 124 (agreement 123026, art. 3 B): shell-construction firms must supply earthworkers and steel fixers with all tools they need for their work","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-13894706699c67e8ae12d0c3","quote":"De ruwbouwondernemingen zijn verplicht aan de grondwerkers en"},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-afe74e8e30f4004fb79b57a3","quote":"De ruwbouwondernemingen zijn verplicht aan de grondwerkers en ijzervlechters alle gereedschappen ter hand te stellen die zij voor hun werk nodig hebben."},{"id":"e3","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-13894706699c67e8ae12d0c3","quote":"ijzervlechters alle gereedschappen ter hand te stellen die zij voor hun"},{"id":"e4","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-87eb9dd7bed8e7ac61130178","quote":"Art. 3. A. Vergoeding voor slijtage aan gereedschap"},{"id":"e5","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-c2c0ae38e398888d86f59aae","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e6","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-413664857022c437399ab350","quote":"MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD 23725"},{"id":"e7","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-98757d8e8c1759f5d686f794","quote":"onder het nummer 123026/CO/124)"},{"id":"e8","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-5b2d817a0ef729f2b1a03ed0","quote":"1 juli 2014 en vervangt de hoofdstukken XI, XIV, XVI en XVII van de"},{"id":"e9","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-5b2d817a0ef729f2b1a03ed0","quote":"Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat"},{"id":"e10","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e11","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"Shell-construction firms (ruwbouwondernemingen) under joint committee 124.","evidenceIds":["e1","e2"]},"action":{"text":"Supply earthworkers and steel fixers with all tools they need for their work.","evidenceIds":["e1","e3","e2"]},"timing":[{"text":"Agreement 123026/CO/124 of 12 June 2014 applies from 1 July 2014 for an indefinite period and replaces, among others, chapter XIV (art. 29) of the agreement of 13 October 2011, which held the same rule. It was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 29 April 2015). Under art. 32 of the Act of 5 December 1968 such a decree takes effect from the entry into force of the agreement, but never more than one year before its publication, so from 1 July 2014.","evidenceIds":["e4","e5","e6","e7","e8","e9","e10","e11"]}],"limitations":["Art. 3 B gives no list of tools and no allowance instead of supply. Amendments of agreement 123026 after 2019 were not searched for.","Split on 23 December 2026 from lk-38f2bf6f-693c-4449-8968-15c819e9a432; this record states only the supply of tools of art. 3 B.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"CAO","relationships":[{"type":"SPLIT_FROM","target":"lk-38f2bf6f-693c-4449-8968-15c819e9a432","evidenceIds":["e1"],"note":"Atomic successor: the supply of tools of art. 3 B."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-07-01","evidenceIds":["e8","e6","e10","e11"],"note":"Agreement 123026, art. 3 B (supply of tools), of 12 June 2014 (joint committee 124) is in force from 1 July 2014. It was made generally binding by the royal decree of 10 April 2015, published on 29 April 2015; under art. 32 of the Act of 5 December 1968 that has effect from the start of the agreement, which is less than one year before publication. The 2011 agreement already held a similar rule, so an earlier wording may have applied."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d8a8fb64-b07e-462c-8db5-cf4247636ed1

- inputSha256: `ece94a7ea871e017b7b1a9c19ef7346c2a3538f65952483bb989874f1e503c11`
- dependencyDigests: `{}`
- passages: pc124-wage-scales-cao-binding-2015-04-10/p-5872aa79f2686d24bb20b939 (context), pc124-wage-scales-cao-binding-2015-04-10/p-e2b8c5b88e47eeee9a034075 (cited), pc124-wage-scales-cao-binding-2015-04-10/p-00407e8b060a8b7ea89297ad (context), pc124-wage-scales-cao-binding-2015-04-10/p-99713c8655cb1befaf26bedd (context), pc124-wage-scales-cao-binding-2015-04-10/p-069a7d65cf9989efc6ed0de6 (cited), pc124-wage-scales-cao-binding-2015-04-10/p-6926ea9932cf28451ca813cd (context), pc124-wage-scales-cao-binding-2015-04-10/p-d5eba4aea34d80da9eaa7685 (context), pc124-wage-scales-cao-binding-2015-04-10/p-efd654be7d561dbf05b1eae7 (cited), pc124-wage-scales-cao-binding-2015-04-10/p-39ac4e92aa0e38a268a17fbc (context), pc124-stamps-cao-binding-2014-04-28/p-c2ff1f919cfa03878d81dd12 (context), pc124-stamps-cao-binding-2014-04-28/p-43d5c786f145b7d240f499d4 (cited), pc124-stamps-cao-binding-2014-04-28/p-86b0d51516299fee0733f35e (cited), pc124-stamps-cao-binding-2014-04-28/p-cea96cc76c8a7e296a9d3b4d (context), pc124-stamps-cao-binding-2014-04-28/p-59206bc2ca404f7f97f6fb10 (cited), pc124-stamps-cao-binding-2014-04-28/p-fa9133424e4ebd4d8ab067ee (context), pc124-stamps-cao-binding-2014-04-28/p-3225c4af9b6ef6a930554311 (context), pc124-stamps-cao-binding-2014-04-28/p-e95e3a7d1f0bdd36b33230ed (cited), pc124-stamps-cao-binding-2014-04-28/p-f9b1e9865fdddb8948c9df9f (context), pc124-stamps-cao-binding-2014-04-28/p-2adc7c8aee3ca2770448b434 (cited), pc124-stamps-cao-binding-2014-04-28/p-4a2c0a2ca99ff4acae8d7bf9 (context), pc124-stamps-cao-binding-2014-04-28/p-d10d46e958a471bce2ddb2db (cited), pc124-stamps-cao-binding-2014-04-28/p-f5040f5c90ba411d942d3ec3 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-wage-scales-cao-binding-2015-04-10/p-372a1a2ae52f30f5b81e6fbd (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-d8a8fb64-b07e-462c-8db5-cf4247636ed1","kind":"obligation","title":"PC 124 wage-scales CAO 2014 art. 6 (generally binding, royal decree of 10 April 2015): wages paid before the end of the pay day; on dismissal, final pay at the latest four days after notice ends; the worker must also be given the stamped bad-weather and loyalty cards, which the collection body sends under the stamps agreement of 12 September 2013 (also in lk-ec262ecf); no duty to match a previous employer's higher wage","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-e2b8c5b88e47eeee9a034075","quote":"De uitbetaling van het loon aan de arbeiders geschiedt normaal v"},{"id":"e2","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-e2b8c5b88e47eeee9a034075","quote":"r het einde van de arbeidsdag tijdens dewelke het loon overeenkomstig het arbeidsreglement wordt betaald."},{"id":"e3","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-e2b8c5b88e47eeee9a034075","quote":"Onverminderd de bepalingen van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers wordt, in geval van afdanking van een arbeider, het hem verschuldigde loon vereffend op het einde van de opzeggingstermijn of uiterlijk binnen vier dagen na het einde van deze termijn."},{"id":"e4","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-e2b8c5b88e47eeee9a034075","quote":"Wanneer een arbeider van een vorige werkgever een hoger loon verkregen heeft dan in artikel 4 is vastgelegd, bestaat er voor de nieuwe werkgever geen verplichting hem hetzelfde loon uit te betalen."},{"id":"e5","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-e2b8c5b88e47eeee9a034075","quote":"De indienstneming mag bijgevolg altijd geschieden met strikte toepassing van de bedragen die voorkomen in artikel 4."},{"id":"e6","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-e2b8c5b88e47eeee9a034075","quote":"is de werkgever in orde met zijn verplichtingen, zodra hij de lonen welke voorkomen in artikel 4 betaalt"},{"id":"e7","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-069a7d65cf9989efc6ed0de6","quote":"Deze collectieve arbeidsovereenkomst treedt in werking op 1 juli 2014"},{"id":"e8","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-efd654be7d561dbf05b1eae7","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 12 juni 2014"},{"id":"e9","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-e2b8c5b88e47eeee9a034075","quote":"Binnen de termijnen bepaald bij de desbetreffende overeenkomst, moet hem eveneens zijn \"weerverletkaart\" en zijn \"getrouwheidskaart\" voorzien van de nodige zegels, overhandigd worden."},{"id":"e10","sourceId":"pc124-stamps-cao-binding-2014-04-28","passageId":"p-43d5c786f145b7d240f499d4","quote":"Op het einde van het dienstjaar maakt het in artikel 6 bedoelde inningsorganisme het in artikel 10, 1ste lid bedoelde document op en stuurt het naar de arbeider, uiterlijk op :"},{"id":"e11","sourceId":"pc124-stamps-cao-binding-2014-04-28","passageId":"p-43d5c786f145b7d240f499d4","quote":"1° 31 oktober volgend op het einde van het in artikel 11, 2e lid, 1°, vastgestelde dienstjaar, als het de getrouwheidszegel betreft;"},{"id":"e12","sourceId":"pc124-stamps-cao-binding-2014-04-28","passageId":"p-43d5c786f145b7d240f499d4","quote":"2° 29 april volgend op het einde van het in artikel 11, 2e lid, 2°, vastgestelde dienstjaar, als het de weerverletzegel betreft."},{"id":"e13","sourceId":"pc124-stamps-cao-binding-2014-04-28","passageId":"p-59206bc2ca404f7f97f6fb10","quote":"1° 1 juli en 30 juni van het volgende jaar, wat de getrouwheidszegels betreft;"},{"id":"e14","sourceId":"pc124-stamps-cao-binding-2014-04-28","passageId":"p-59206bc2ca404f7f97f6fb10","quote":"2° 1 januari en 31 december van hetzelfde jaar, wat de weerverletzegels betreft."},{"id":"e15","sourceId":"pc124-stamps-cao-binding-2014-04-28","passageId":"p-86b0d51516299fee0733f35e","quote":"wordt, in afwijking op het vorige artikel, het in artikel 10, 1e lid bedoelde document aan de werkgever of diens vertegenwoordiger in België opgestuurd."},{"id":"e16","sourceId":"pc124-stamps-cao-binding-2014-04-28","passageId":"p-86b0d51516299fee0733f35e","quote":"De buitenlandse werkgever of diens vertegenwoordigers in België zijn gehouden het document aan de betrokken arbeiders te overhandigen"},{"id":"e17","sourceId":"pc124-stamps-cao-binding-2014-04-28","passageId":"p-e95e3a7d1f0bdd36b33230ed","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 12 september 2013"},{"id":"e18","sourceId":"pc124-stamps-cao-binding-2014-04-28","passageId":"p-2adc7c8aee3ca2770448b434","quote":"Inhoudstafel van 19 augustus 2014"},{"id":"e19","sourceId":"pc124-stamps-cao-binding-2014-04-28","passageId":"p-d10d46e958a471bce2ddb2db","quote":"Deze collectieve arbeidsovereenkomst treedt in werking op 1 september 2013."},{"id":"e20","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e21","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e22","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-372a1a2ae52f30f5b81e6fbd","quote":"Inhoudstafel van 6 mei 2015"}],"actor":{"text":"PC 124 employer paying manual workers (arbeiders).","evidenceIds":["e1","e6"]},"action":{"text":"Pays the wage normally before the end of the working day on which pay is due under the work rules; on dismissal, settles the wage due at the end of the notice period or at the latest within four days after it. Art. 6 adds, without naming who does so, that the worker must also be given the bad-weather and loyalty cards with the necessary stamps within the periods set by the agreement concerned; under that agreement (stamps agreement of 12 September 2013, 117345/CO/124, art. 13) the collection body, not the employer, draws up the document with the stamps and sends it to the worker.","evidenceIds":["e1","e2","e3","e9","e10"]},"conditions":[{"text":"The dismissal settlement applies without prejudice to the Wage Protection Act of 12 April 1965.","evidenceIds":["e3"]}],"exceptions":[{"text":"A new employer is not obliged to pay a worker the higher wage he received from a previous employer; hiring may always take place at the strict art. 4 minimum amounts, and the employer complies once it pays the art. 4 wages (higher wages are at the employer's discretion, subject to the rule that agreed increases are added to actual wages).","evidenceIds":["e4","e5","e6"]},{"text":"For workers posted to Belgium by a foreign employer, the collection body sends the stamp document to the employer or its representative in Belgium, who must hand it to the workers by the same dates (stamps agreement, art. 14).","evidenceIds":["e15","e16"]}],"timing":[{"text":"Final pay: end of notice period, at the latest four days after it. Agreement in force 1 July 2014, indefinite; generally binding by royal decree of 10 April 2015 (Gazette 6 May 2015).","evidenceIds":["e3","e7","e8"]},{"text":"Stamp documents (stamps agreement, arts. 11 and 13): sent to the worker at the end of the reference year, not at the dismissal: loyalty stamps by 31 October after the year 1 July to 30 June, bad-weather stamps by 29 April after the calendar year.","evidenceIds":["e10","e11","e12","e13","e14"]},{"text":"The stamps agreement is in force from 1 September 2013 and was made generally binding by the royal decree of 28 April 2014 (Belgian Official Gazette of 19 August 2014). Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication, so here from 1 September 2013.","evidenceIds":["e17","e18","e19","e20","e21"]}],"quantities":[{"text":"Four days after the end of the notice period.","evidenceIds":["e3"]}],"limitations":["Research package rq-3f492a019aea9fcaef5ca9d4a6ec7f6a. Passage p-e2b8c5b88e47eeee9a034075 is art. 6 of the annexed PC 124 CAO of 12 June 2014 on sectoral wage scales (123027/CO/124); p-069a7d65cf9989efc6ed0de6 (art. 11) and p-efd654be7d561dbf05b1eae7 (decree art. 1) are context.","Instrument: the deposited PC 124 agreement is a sectoral collective agreement; this source is the royal decree of 10 April 2015 declaring it generally binding (archived as pc124-wage-scales-cao-binding-2015-04-10; Gazette 6 May 2015 per the archived page footer). Art. 11: in force 1 July 2014 for an indefinite period, replacing chapters 2, 5, 6, 7 and 8 of the CAO of 13 October 2011 (106851/CO/124). The archived amending agreements (binding decrees of 12 December 2016, 31 January 2018, 3 December 2019, 26 June 2022, 8 January 2024 and 15 September 2026) amend arts. 4 and 10 or insert art. 8/1; none of them amends art. 6, as far as their amending articles were scanned.","Overlap: the same wording in the 2011 conditions agreement is recorded in existing propositions lk-c6ec76a3-1089-4218-ad4f-398493c09b68 (payment timing and final pay, 2011 text) and lk-350a901b-b074-4ac6-b67f-f6455c9fae30 (increases and the new-employer rule, 2011 text); the index-linking and minimum-compliance sentences of the 2014 text are in lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd, and the stamp cards and equal pay in lk-ec262ecf-1e1b-43e0-a0b6-aebccd539101. This proposition records the 2014 replacement text in its generally binding form for the payment-timing, final-pay and new-employer rules, which no existing proposition states from the 2014 text.","Art. 6 speaks of the 'weerverletkaart' and the 'getrouwheidskaart' provided with stamps; the stamps agreement of 12 September 2013 (archived as pc124-stamps-cao-binding-2014-04-28) speaks of a document with the stamps that the collection body makes per employer (arts. 10 and 13). Reading art. 6 as referring to that document follows from its words 'desbetreffende overeenkomst'; art. 6 does not name the agreement. The amending agreement of 14 February 2019 (archived as pc124-stamps-cao-binding-2019-06-23) changes only art. 1 of the stamps agreement, not arts. 13 and 14. The art. 4 wage amounts were not read for this proposition.","For Flie, pay-day and final-pay deadlines belong to payroll, which Flie exports; Flie should not compute wages owed on dismissal.","Research proposition read against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: the clause on the stamped bad-weather and loyalty cards (e9), which follows the dismissal sentence of art. 6, is named in the title. It duplicates lk-ec262ecf-1e1b-43e0-a0b6-aebccd539101, which is the primary record for the stamp cards; the clause and its evidence are kept here so that the dismissal rules of art. 6 read together, and any change to the stamp-card rule must be made in both records."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-07-01","evidenceIds":["e7","e20","e21","e22"],"note":"The PC 124 wage-scales agreement of 12 June 2014 entered into force on 1 July 2014. It was made generally binding by a royal decree published within a year of that start, so under art. 32 of the Act of 5 December 1968 it binds the whole sector from the same date. Other agreements that the record mentions are older."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e6c17041-c675-454d-a202-c4d5122f36b8

- inputSha256: `4b4d79a5cffe441d1134c5af9b22e3262b115f255745a875862aee534e8e5777`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-a/p-57a3981b8a3fa0ab127feb5b (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-f873fcda1d69ae500b49e940 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-176325024dd1390703c07732 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-56365ba80b77603adfd856eb (context), pc124-worker-categories-cao-binding-2015-04-10/p-643781e84eff6d4a22698310 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-11b8609f9cb61900f1cfb7d0 (context), pc124-worker-categories-cao-binding-2015-04-10/p-f027bc07e4321f64ce4aee15 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-d2909e4e07183525c5114f89 (context), pc124-worker-categories-cao-binding-2015-04-10/p-efaeb3e59ae2406a53feeb19 (context), pc124-worker-categories-cao-binding-2015-04-10/p-e0e0d220b057ce1e1d426af6 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-d5a322884fb004722f7e3360 (context), pc124-worker-categories-cao-binding-2015-04-10/p-84506925f001df52996d2eb0 (context), pc124-worker-categories-cao-binding-2015-04-10/p-24e406a644ff851ff24c1896 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-b9e32635c48d9dbfaa44adcd (context), pc124-worker-categories-cao-binding-2015-04-10/p-7f1d17a2c7c0ae515dcf59c8 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-f0d4151a0fc2f7ae704f606d (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-96e003066a128ab2a4de4261 (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-627ec4fcdbb885d3c86f02c3 (cited), pc124-cao-binding-2020-03-06-worker-categories-155214/p-9a63ae6a49cbc3c1df1ce297 (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-17104f53c206fbaf2713a53e (cited), pc124-cao-binding-2020-03-06-worker-categories-155214/p-22999a4469bac289f2390aff (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-ba8afcf862e55dadc8dc80f5 (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-13d771029f473ad6c454af37 (cited), pc124-cao-binding-2020-03-06-worker-categories-155214/p-ad5c41d5de691f84b0cb7a60 (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-a76bfce169f3edcfbba54941 (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-97e942f67aa2d19acfc56197 (cited), pc124-cao-binding-2020-03-06-worker-categories-155214/p-0fea81d1ee1ffa7ef86d4108 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-54b25dbd55c9d19a80c164ce (context), pc124-worker-categories-cao-binding-2015-04-10/p-b256d3d1dc83811d2733949d (context), pc124-worker-categories-cao-binding-2015-04-10/p-e66567acab60cdc8a8565a3b (cited), pc124-worker-categories-cao-binding-2015-04-10/p-ae9af0b546140dc8994fe9d5 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-2df1826967734ad49ebf559c (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-9c80802500f02a3c75c49c3c (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-68550cecf3f2c69f0b4e8c77 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-bc9109a6b689bfcb9933c61f (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-b7fa779292bd989a25679cc1 (cited), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e6c17041-c675-454d-a202-c4d5122f36b8","kind":"definition","title":"PC 124 wage category II A: three alternative routes (2011 wording, art. 8; continued from 1 July 2014 as art. 7 of 123570/CO/124)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-f873fcda1d69ae500b49e940","quote":"Tot de categorie II A behoren de arbeiders bedoeld in artikel 7 die naar het oordeel van de werkgever blijk geven van een meer dan gemiddelde bekwaamheid."},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-f873fcda1d69ae500b49e940","quote":"worden de arbeiders zoals bedoeld in artikel 7 beschouwd als arbeiders van de categorie II A."},{"id":"e3","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-f873fcda1d69ae500b49e940","quote":"De chauffeurs van bedrijfsvoertuigen met een laadvermogen van minder dan 18 ton worden beschouwd als arbeiders van de categorie II A."},{"id":"e4","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-643781e84eff6d4a22698310","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e5","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-643781e84eff6d4a22698310","quote":"wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,"},{"id":"e6","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-f027bc07e4321f64ce4aee15","quote":"MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD"},{"id":"e7","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-e0e0d220b057ce1e1d426af6","quote":"onder het nummer 123570/CO/124)"},{"id":"e8","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-24e406a644ff851ff24c1896","quote":"1 juli 2014 en vervangt de hoofdstukken III, IV en IX van de collectieve"},{"id":"e9","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-7f1d17a2c7c0ae515dcf59c8","quote":"minder dan 18 ton worden beschouwd als arbeiders van de catego-"},{"id":"e10","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e11","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e12","sourceId":"pc124-cao-binding-2020-03-06-worker-categories-155214","passageId":"p-627ec4fcdbb885d3c86f02c3","quote":"6 MAART 2020. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e13","sourceId":"pc124-cao-binding-2020-03-06-worker-categories-155214","passageId":"p-17104f53c206fbaf2713a53e","quote":"BELGISCH STAATSBLAD — 13.05.2020 — MONITEUR BELGE 33849"},{"id":"e14","sourceId":"pc124-cao-binding-2020-03-06-worker-categories-155214","passageId":"p-13d771029f473ad6c454af37","quote":"onder het nummer 155214/CO/124)"},{"id":"e15","sourceId":"pc124-cao-binding-2020-03-06-worker-categories-155214","passageId":"p-97e942f67aa2d19acfc56197","quote":"Art. 3. Artikel 5 (categorie I A) van de voormelde collectieve"},{"id":"e16","sourceId":"pc124-cao-binding-2020-03-06-worker-categories-155214","passageId":"p-0fea81d1ee1ffa7ef86d4108","quote":"1 september 2019."},{"id":"e17","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-176325024dd1390703c07732","quote":"De bestuurders van de andere vrachtvvagens worden eveneens gelijkgesteld met arbeiders van de categorie III als zij tenminste 3 jaren ervaring hebben."},{"id":"e18","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-e66567acab60cdc8a8565a3b","quote":"De bestuurders van de andere vrachtwagens worden"},{"id":"e19","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-e66567acab60cdc8a8565a3b","quote":"eveneens gelijkgesteld met arbeiders van de categorie III als zij ten"},{"id":"e20","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-e66567acab60cdc8a8565a3b","quote":"minste 3 jaar ervaring hebben."},{"id":"e21","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-9c80802500f02a3c75c49c3c","quote":"Art. 35. Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2011"},{"id":"e22","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-b7fa779292bd989a25679cc1","quote":"Beeld van het Belgisch Staatsblad (pdf) van 11 oktober 2012"},{"id":"e23","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e24","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-7f1d17a2c7c0ae515dcf59c8","quote":"18 tonnes de charge utile sont considérés comme des ouvriers de la"}],"actor":{"text":"PC 124 blue-collar workers of category II (art. 7, 2011 numbering) and drivers of commercial vehicles with a load capacity under 18 tonnes.","evidenceIds":["e1","e3"]},"action":{"text":"Are classified in category II A by any one of three alternative routes (any one suffices; they are not cumulative): (a) category II workers who, in the employer's judgement, show above-average skill; (b) category II workers in marble-working undertakings and undertakings cutting white and blue stone, treated as category II A without that judgement; (c) drivers of commercial vehicles with a load capacity under 18 tonnes, treated as category II A.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"Route (c) is limited by the next article (2011 art. 9, last paragraph; art. 8 of the 2014 worker-categories agreement 123570/CO/124 as made binding by the royal decree of 10 April 2015): drivers of the other lorries ('andere vrachtwagens', that is lorries below the 18 tonnes payload that art. 9 assimilates to category III) are also assimilated to category III workers when they have at least 3 years' experience. A lorry driver under 18 tonnes is therefore category II A only until reaching 3 years' experience. The same rule is recorded in lk-ef249b10-115b-424c-9502-a48d47669865 and lk-849c8580-7c9d-4845-a986-e24a5e657d3e. Whether every commercial vehicle ('bedrijfsvoertuig') under 18 tonnes, such as a van, is a lorry ('vrachtwagen') in this sense is not settled by the text.","evidenceIds":["e17","e18","e19","e20"]}],"timing":[{"text":"The 2011 agreement entered into force on 1 January 2011 (art. 35); the royal decree of 20 September 2012 making it generally binding was published in the Gazette of 11 October 2012, so under art. 32 of the Act of 5 December 1968 its general binding effect runs from 11 October 2011 at the earliest. Before that date it bound the signatory organisations and their member employers (art. 19); its effect on other PC 124 employers in that period (art. 26) was not established.","evidenceIds":["e21","e22","e10","e11","e23"]},{"text":"Historical: this 2011 text was replaced from 1 July 2014. Agreement 123570/CO/124 of 12 June 2014 was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 29 April 2015), which reproduces the agreement as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement starts on 1 July 2014, less than a year before 29 April 2015, so it binds all PC 124 employers and workers from 1 July 2014. In that decree, art. 7 of the binding text keeps drivers under 18 tonnes payload in category II A.","evidenceIds":["e4","e5","e6","e7","e8","e9","e10","e11"]},{"text":"The amendment of 30 September 2019 to the worker-categories agreement (155214/CO/124), in force 1 September 2019, was made generally binding by the royal decree of 6 March 2020 (Belgian Official Gazette of 13 May 2020); its only amending article (art. 3) adds an indent to art. 5 (category I A), so it leaves art. 7 (category II A, including drivers under 18 tonnes payload) unchanged.","evidenceIds":["e12","e13","e14","e15","e16"]}],"quantities":[{"text":"Load capacity under 18 tonnes.","evidenceIds":["e3"]}],"limitations":["Archived Belgisch Staatsblad text of the royal decree of 20 September 2012 making binding the PC 124 collective agreement of 13 October 2011 on working conditions (in force 1 January 2011, indefinite duration per Art. 35). Historical wording: chapters 3, 4 and 9 of this agreement (arts. 5 to 13, 20 and 21) were replaced from 1 July 2014 by the PC 124 agreement of 12 June 2014 on worker categories (123570/CO/124, art. 15), generally binding by the royal decree of 10 April 2015 (see timing). Its art. 7 repeats the three routes, referring to art. 6 instead of art. 7 for category II (e9 for the drivers' route): lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30 and lk-97bd6450-8ae7-420f-bd35-e9bff2754e74. Do not use this record as the current rule.","Later classification reforms (PC 124 function classification) were not verified.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule.","Change 2026-12-08: the stale limitation was completed. The archive shows that chapters 3, 4 and 9 of this agreement (arts. 5 to 13, 20 and 21) were replaced from 1 July 2014 by the PC 124 agreement of 12 June 2014 on worker categories (pc124-cao-2014-06-12-worker-categories, 123570/CO/124, art. 15; deposited text, binding decree not verified, later amended by pc124-cao-2019-09-30-worker-categories-amendment). This proposition therefore records the 2011 wording as history; whether the replacing text repeats the rule was not compared in this check. [Superseded on the binding status: the binding royal decree of 10 April 2015 is archived and was read; see the update of 2026-12-09.]","Follow-up 2026-12-09: historical text only; do not use as the current rule. The current text is art. 7 of the PC 124 worker-categories agreement of 12 June 2014 (category II workers of above-average ability in the employer's judgement; category II workers in marble and stone-cutting firms; drivers under 18 tonnes payload): lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30 (posting-sheet guidance; on 9 December 2026 compared with art. 7 of the deposited text, which reads the same) and lk-97bd6450-8ae7-420f-bd35-e9bff2754e74 (drivers); asbestos workers' route to II A under the 2022 amendment in lk-69851fdc-ced9-456e-86f0-5c1685dc143d and lk-123d339b-82fa-437d-aedb-84ce656e4e37. No royal decree making the worker-categories agreement of 12 June 2014 (123570/CO/124) or its amendments of 30 September 2019, 9 January 2020 and 20 January 2022 generally binding is archived; the FPS Employment posting sheet (guidance; for 123570 also the minimum-wage database) gives royal decrees of 10 April 2015, 6 March 2020, 22 June 2020 and 14 October 2022, not verified from the decrees. The amendments change only arts. 5 and 6 and add art. 11bis. [Superseded on the binding status: all royal decrees binding 123570 and its three amendments are now archived and were read; see the update of 2026-12-09 and the follow-up of 2026-12-10.]","Update 2026-12-09: the royal decree of 10 April 2015 is now archived as pc124-worker-categories-cao-binding-2015-04-10 (Gazette of 29 April 2015, pages 23728 to 23733, Dutch and French in two columns) and was read. It settles the point left open above: the statements in the earlier lines that the binding decree was 'not verified' and that 'no royal decree making the worker-categories agreement of 12 June 2014 (123570/CO/124) or its amendments ... is archived' are superseded for 123570, 157427 and 172483. A timing entry with quotes from the decree and from art. 32 of the Act of 5 December 1968 was added; art. 7 of the binding text keeps drivers under 18 tonnes payload in category II A, so the rule recorded here continued in generally binding form after 1 July 2014. The effective date is this reader's application of art. 32 to the dates in the decree, to be confirmed. The binding decrees for the amendments of 9 January 2020 (157427: royal decree of 22 June 2020, Gazette of 3 August 2020, pc124-worker-categories-amendment-cao-binding-2020-06-22) and of 20 January 2022 (172483: royal decree of 14 October 2022, Gazette of 22 December 2022, pc124-worker-categories-amendment-cao-binding-2022-10-14) are archived too. [Corrected 2026-12-10: the royal decree binding 155214 is now archived; see the follow-up of 2026-12-10.] Amendments after 2022 were not searched for.","Follow-up 2026-12-10: the royal decree of 6 March 2020 making the worker-categories amendment of 30 September 2019 (155214/CO/124) generally binding is now archived as pc124-cao-binding-2020-03-06-worker-categories-155214 (Gazette of 13 May 2020, pages 33849 and 33850) and was read, which settles the last point left open above; a timing entry quoting it was added. The amendment only adds to art. 5 (category I A) workers hired after an individual vocational training (IBO, FPIe, PFI): at least the category II wage after 6 months and category II A within 24 months at the same employer (recorded in lk-8c17c6ec-6ecd-452f-be3b-7c299b071967; the indent was replaced by the amendment of 9 January 2020, binding decree of 22 June 2020). It does not touch art. 7. It does add a second route into category II A for those trainees (within 24 months); the amendment of 20 January 2022 (172483, binding decree of 14 October 2022) adds another for asbestos workers with the personal certificate (lk-69851fdc-ced9-456e-86f0-5c1685dc143d); neither changes the category II A wording recorded here. All royal decrees binding 123570 and its three amendments (10 April 2015, 6 March 2020, 22 June 2020, 14 October 2022) are now archived; by art. 32 of the Act of 5 December 1968 the 2019 amendment binds from 1 September 2019, less than a year before its Gazette publication (this reader's application, to be confirmed).","LR5 improvement 2026-12-11: the three alternative routes into category II A (employer's judgement of above-average skill; category II workers in marble and stone-cutting firms; drivers of commercial vehicles under 18 tonnes) were recorded as the action plus two conditions, which the record format reads as cumulative prerequisites; they are now stated as alternatives in the action and the conditions are empty. The actor was limited to category II workers, which does not hold for the drivers' route (art. 8, third paragraph, has no reference to art. 7); it now names both. The title marks the 2011 wording and numbering. Later routes into II A added by amendments (trainees after IBO/FPIe/PFI, asbestos workers) are noted in the follow-up of 2026-12-10 and are not part of this record.","LR5 improvement 2026-12-11: route (c) (drivers under 18 tonnes in category II A) was stated without its counter-rule. 2011 art. 9, last paragraph, and art. 8 of the binding 2014 text assimilate drivers of the other lorries to category III once they have at least 3 years' experience; this was added as an exception quoting both texts, with cross-references to lk-ef249b10 and lk-849c8580, and the open point whether 'bedrijfsvoertuig' is wider than 'vrachtwagen'. The 2026-12-08 and 2026-12-09 lines that call the binding decree unverified or unarchived are now marked superseded in place.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the start of the 2011 text and the date of its general binding effect were added to the timing."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-07-01","evidenceIds":["e8","e24"],"note":"Start set by art. 15 of the agreement of 12 June 2014 on worker categories (123570/CO/124), whose arts. 7 and 8 hold the same three routes and the 3-year limit today. The record quotes the older text of the agreement of 13 October 2011, in force from 1 January 2011 (art. 35), so the same rule applied before this date. The archived amendments of 2019, 2020 and 2022 change only arts. 5 and 6 and add art. 11bis."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-eae89cc0-71cd-4a11-a804-8c60dd0de86e

- inputSha256: `31b698d00561d7f29d4a914fd2508e234bf66e41ca89fb66f895d4f86b8de5d6`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-a/p-3fe03841ddcede5f989af9e3 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-1ff947e94d116ec1264d4bcc (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-a767ecdbd12bc9b418962c83 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-690f3e0d762ca1fef3c8bb73 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-2070dd04b192864bc462a631 (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-87eb9dd7bed8e7ac61130178 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-4a9e5ea5e179cd4bc81ce6b5 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-c2c0ae38e398888d86f59aae (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-0da968be700c53621d3c56b2 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-413664857022c437399ab350 (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-79954457e6b2d80951e2e9bf (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-c2885f53596d5e439543c582 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-98757d8e8c1759f5d686f794 (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-3874b65e820b4486bed8247a (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-5b2d817a0ef729f2b1a03ed0 (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-d7cb1aed208936c2a13a36d8 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-eae89cc0-71cd-4a11-a804-8c60dd0de86e","kind":"obligation","title":"PC 124 employer must provide rain and cold protective clothing","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-1ff947e94d116ec1264d4bcc","quote":"Art. 25. De werkgevers zijn verplicht beschermingskledij tegen regen en koude ter beschikking te stellen van de arbeiders die aan dergelijk weer zijn blootgesteld."},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-1ff947e94d116ec1264d4bcc","quote":"De kledij moet de bescherming geven zoals bepaald in het ARAB, de Codex over het welzijn op het werk en de welzijnswet van 4 augustus 1996 en haar uitvoeringsbesluiten."},{"id":"e3","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-2070dd04b192864bc462a631","quote":"Art. 2. De werkgevers zijn verplicht beschermingskledij tegen regen"},{"id":"e4","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-2070dd04b192864bc462a631","quote":"en koude ter beschikking te stellen van de arbeiders die aan dergelijk"},{"id":"e5","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-c2c0ae38e398888d86f59aae","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e6","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-413664857022c437399ab350","quote":"MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD 23725"},{"id":"e7","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-98757d8e8c1759f5d686f794","quote":"onder het nummer 123026/CO/124)"},{"id":"e8","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-5b2d817a0ef729f2b1a03ed0","quote":"1 juli 2014 en vervangt de hoofdstukken XI, XIV, XVI en XVII van de"},{"id":"e9","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-5b2d817a0ef729f2b1a03ed0","quote":"Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat"},{"id":"e10","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e11","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"PC 124 employers.","evidenceIds":["e1","e3"]},"action":{"text":"Must make protective clothing against rain and cold available to workers exposed to such weather.","evidenceIds":["e1","e3","e4"]},"conditions":[{"text":"The clothing must give the protection required by ARAB, the Codex on well-being at work and the Well-being Act of 4 August 1996.","evidenceIds":["e2"]}],"timing":[{"text":"Art. 25 of the agreement of 13 October 2011 (chapter XI) applied until 30 June 2014. From 1 July 2014 art. 8 of the PC 124 agreement of 12 June 2014 on various working conditions (123026/CO/124, indefinite duration) replaces chapters XI, XIV, XVI and XVII of the 2011 agreement, and art. 2 of the 2014 agreement repeats the duty to make protective clothing against rain and cold available to exposed workers, with the same reference to the ARAB, the Codex on well-being at work and the Well-being Act of 4 August 1996. That agreement was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 29 April 2015), which reproduces it as its annex; under art. 32 of the Act of 5 December 1968 the decree takes effect from the agreement's entry into force but never more than one year before its publication, so from 1 July 2014.","evidenceIds":["e3","e4","e5","e6","e7","e8","e9","e10","e11"]}],"limitations":["Archived Belgisch Staatsblad text of the royal decree of 20 September 2012 making binding the PC 124 collective agreement of 13 October 2011 on working conditions (in force 1 January 2011, indefinite duration per Art. 35). Chapter XI (art. 25) was replaced from 1 July 2014 by art. 2 of agreement 123026/CO/124, which repeats the rule (see timing).","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule.","Follow-up 2026-12-10: the royal decree of 10 April 2015 making agreement 123026/CO/124 generally binding is now archived as pc124-cao-binding-2015-04-10-working-conditions-123026 (Gazette of 29 April 2015, pages 23725 to 23728, French and Dutch in two columns) and was read; a timing entry quoting it and art. 32 of the Act of 5 December 1968 was added, and art. 2 of the annexed text was added to the actor and action. This replaces the earlier statements that the 2014 agreement or its binding decree was not archived or not checked. The decree date and Gazette date in the FPS Employment posting sheet (guidance: royal decree of 21 April 2015, Gazette 8 May 2015) are wrong; the Gazette shows 10 April 2015 and 29 April 2015. The effective date from 1 July 2014 is this reader's application of art. 32, for the reviewer to confirm. The only later amendment of 123026 seen in the archive is the agreement of 30 September 2019 (155211/CO/124, printed on the first page of pc124-cao-binding-2020-03-06-worker-categories-155214, passage p-96e003066a128ab2a4de4261), which adds a chapter Vbis (code 95 driver training costs borne by the employer, from 1 September 2019) and changes nothing else; amendments after 2019 were not searched for.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-07-01","evidenceIds":["e8","e6","e10","e11"],"note":"Agreement 123026, art. 2 (protective clothing), of 12 June 2014 (joint committee 124) is in force from 1 July 2014. It was made generally binding by the royal decree of 10 April 2015, published on 29 April 2015; under art. 32 of the Act of 5 December 1968 that has effect from the start of the agreement, which is less than one year before publication. The 2011 agreement already held a similar rule, so an earlier wording may have applied."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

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

### pc124-conditions-cao-2011-binding-2012-09-20-a p-dc569a3834620489a02da508 (cited by lk-0bf95f62-8143-420e-9109-e76652bd6e80, lk-45a78abf-ab69-40f4-be77-e9fc063eab9c)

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

### pc124-conditions-cao-2011-binding-2012-09-20-a p-678ef1314d89a07e1761b99f (cited by lk-0bf95f62-8143-420e-9109-e76652bd6e80, lk-45a78abf-ab69-40f4-be77-e9fc063eab9c, lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88)

```text
Art. 33. De kosten die verbonden zijn aan de geneeskundige schifting en het geneeskundig toezicht op de bestuurders van motorvoertuigen, ingesteld door het koninklijk besluit van 23 maart 1998 (Belgisch Staatsblad van 30 april 1998), worden gedragen door de werkgever. De administratieve kost wordt terugbetaald door de werknemer, indien hij de onderneming vrijwillig verlaat of ontslagen wordt omwille van dringende reden binnen het jaar van het bekomen van het bewijs.
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-13894706699c67e8ae12d0c3 (cited by lk-0bf95f62-8143-420e-9109-e76652bd6e80, lk-361a8202-b12d-45c0-b4c0-1ef23f679c93, lk-d7dd6a88-2cb0-4543-8c8a-1cd8d18f4162)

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

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-24a1683fb97071a42659221f (cited by lk-0bf95f62-8143-420e-9109-e76652bd6e80, lk-361a8202-b12d-45c0-b4c0-1ef23f679c93, lk-d7dd6a88-2cb0-4543-8c8a-1cd8d18f4162)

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

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-4a9e5ea5e179cd4bc81ce6b5 (context by lk-0bf95f62-8143-420e-9109-e76652bd6e80, lk-361a8202-b12d-45c0-b4c0-1ef23f679c93, lk-45a78abf-ab69-40f4-be77-e9fc063eab9c, lk-d7dd6a88-2cb0-4543-8c8a-1cd8d18f4162, lk-eae89cc0-71cd-4a11-a804-8c60dd0de86e)

```text
travail pendant la fermeture annuelle). Sont intégrés en outre au calcul opgenomen in de berekening de eindejaarspremie, het werkgeversaan-
la prime de fin d’année, la part patronale des tickets repas, le simple deel van de maaltijdtickets, het enkel vakantiegeld en de 1/2 van het
pécule et la 1/2 du double pécule de vacances. dubbel vakantiegeld.
CHAPITRE III. — Validité HOOFDSTUK III. — Geldigheid
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-c2c0ae38e398888d86f59aae (cited by lk-0bf95f62-8143-420e-9109-e76652bd6e80, lk-361a8202-b12d-45c0-b4c0-1ef23f679c93, lk-45a78abf-ab69-40f4-be77-e9fc063eab9c, lk-d7dd6a88-2cb0-4543-8c8a-1cd8d18f4162, lk-eae89cc0-71cd-4a11-a804-8c60dd0de86e)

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

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-0da968be700c53621d3c56b2 (context by lk-0bf95f62-8143-420e-9109-e76652bd6e80, lk-361a8202-b12d-45c0-b4c0-1ef23f679c93, lk-45a78abf-ab69-40f4-be77-e9fc063eab9c, lk-d7dd6a88-2cb0-4543-8c8a-1cd8d18f4162, lk-eae89cc0-71cd-4a11-a804-8c60dd0de86e)

```text
artikel 28;
23726 MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD
Vu la demande de la Commission paritaire de la construction; Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Sur la proposition du Ministre de l’Emploi, Op de voordracht van de Minister van Werk,
Nous avons arrêté et arrêtons : Hebben Wij besloten en besluiten Wij :
er
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-413664857022c437399ab350 (cited by lk-0bf95f62-8143-420e-9109-e76652bd6e80, lk-361a8202-b12d-45c0-b4c0-1ef23f679c93, lk-45a78abf-ab69-40f4-be77-e9fc063eab9c, lk-d7dd6a88-2cb0-4543-8c8a-1cd8d18f4162, lk-eae89cc0-71cd-4a11-a804-8c60dd0de86e)

```text
MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD 23725
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-79954457e6b2d80951e2e9bf (context by lk-0bf95f62-8143-420e-9109-e76652bd6e80, lk-361a8202-b12d-45c0-b4c0-1ef23f679c93, lk-45a78abf-ab69-40f4-be77-e9fc063eab9c, lk-d7dd6a88-2cb0-4543-8c8a-1cd8d18f4162, lk-eae89cc0-71cd-4a11-a804-8c60dd0de86e)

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

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-c2885f53596d5e439543c582 (context by lk-0bf95f62-8143-420e-9109-e76652bd6e80, lk-361a8202-b12d-45c0-b4c0-1ef23f679c93, lk-45a78abf-ab69-40f4-be77-e9fc063eab9c, lk-d7dd6a88-2cb0-4543-8c8a-1cd8d18f4162, lk-eae89cc0-71cd-4a11-a804-8c60dd0de86e)

```text
Article 1 . Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage
du 12 juin 2014, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 12 juni 2014, geslo-
paritaire de la construction, relative à diverses conditions de travail. ten in het Paritair Comité voor het bouwbedrijf, betreffende diverse
arbeidsvoorwaarden.
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-98757d8e8c1759f5d686f794 (cited by lk-0bf95f62-8143-420e-9109-e76652bd6e80, lk-361a8202-b12d-45c0-b4c0-1ef23f679c93, lk-45a78abf-ab69-40f4-be77-e9fc063eab9c, lk-d7dd6a88-2cb0-4543-8c8a-1cd8d18f4162, lk-eae89cc0-71cd-4a11-a804-8c60dd0de86e)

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

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-690f3e0d762ca1fef3c8bb73 (context by lk-0bf95f62-8143-420e-9109-e76652bd6e80, lk-361a8202-b12d-45c0-b4c0-1ef23f679c93, lk-45a78abf-ab69-40f4-be77-e9fc063eab9c, lk-d7dd6a88-2cb0-4543-8c8a-1cd8d18f4162, lk-eae89cc0-71cd-4a11-a804-8c60dd0de86e)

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

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-3874b65e820b4486bed8247a (cited by lk-0bf95f62-8143-420e-9109-e76652bd6e80, lk-361a8202-b12d-45c0-b4c0-1ef23f679c93, lk-45a78abf-ab69-40f4-be77-e9fc063eab9c, lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88, lk-d7dd6a88-2cb0-4543-8c8a-1cd8d18f4162, lk-eae89cc0-71cd-4a11-a804-8c60dd0de86e)

```text
Art. 7. L’employeur prend à sa charge les frais liés à la carte Art. 7. De werkgever neemt de kosten op zich die verbonden zijn
personnelle pour l’utilisation du tachygraphe. Si l’ouvrier concerné aan de persoonlijke kaart voor het gebruik van de tachograaf. Indien de
quitte volontairement l’entreprise ou est licencié pour motif grave dans betrokken arbeider binnen de 5 jaar de onderneming verlaat of
les 5 ans, il doit alors rembourser une partie de ces frais à l’employeur ontslagen wordt om dringende redenen, dan dient hij een deel van deze
(proportionnellement au temps écoulé). kost (pro rata temporis) terug te betalen.
CHAPITRE VI. — Durée de validité HOOFDSTUK VI. — Geldigheidsduur
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-5b2d817a0ef729f2b1a03ed0 (cited by lk-0bf95f62-8143-420e-9109-e76652bd6e80, lk-361a8202-b12d-45c0-b4c0-1ef23f679c93, lk-45a78abf-ab69-40f4-be77-e9fc063eab9c, lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88, lk-d7dd6a88-2cb0-4543-8c8a-1cd8d18f4162, lk-eae89cc0-71cd-4a11-a804-8c60dd0de86e)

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

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-d7cb1aed208936c2a13a36d8 (context by lk-0bf95f62-8143-420e-9109-e76652bd6e80, lk-361a8202-b12d-45c0-b4c0-1ef23f679c93, lk-45a78abf-ab69-40f4-be77-e9fc063eab9c, lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88, lk-d7dd6a88-2cb0-4543-8c8a-1cd8d18f4162, lk-eae89cc0-71cd-4a11-a804-8c60dd0de86e)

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

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (cited by lk-0bf95f62-8143-420e-9109-e76652bd6e80, lk-138d7efb-e296-4da6-908d-b6dccf6f4f6f, lk-184a284d-0122-40b1-b4f1-5dfc6732683f, lk-1d03b9ac-7087-448d-8b51-6aa666b3bead, lk-20da07c3-f72b-41ab-b3c8-5cef954a4a14, lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0, lk-29ce1a3e-476f-4e7f-97f7-e1b9974304e3, lk-361a8202-b12d-45c0-b4c0-1ef23f679c93, lk-45a78abf-ab69-40f4-be77-e9fc063eab9c, lk-77bda091-5e7d-4363-8746-dedbe7612fcc, lk-d1a0d09a-3f1d-4aa0-9c69-e3bbbbfe5628, lk-d7dd6a88-2cb0-4543-8c8a-1cd8d18f4162, lk-d8a8fb64-b07e-462c-8db5-cf4247636ed1, lk-e6c17041-c675-454d-a202-c4d5122f36b8, lk-eae89cc0-71cd-4a11-a804-8c60dd0de86e)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-0bf95f62-8143-420e-9109-e76652bd6e80, lk-138d7efb-e296-4da6-908d-b6dccf6f4f6f, lk-184a284d-0122-40b1-b4f1-5dfc6732683f, lk-1d03b9ac-7087-448d-8b51-6aa666b3bead, lk-20da07c3-f72b-41ab-b3c8-5cef954a4a14, lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0, lk-29ce1a3e-476f-4e7f-97f7-e1b9974304e3, lk-361a8202-b12d-45c0-b4c0-1ef23f679c93, lk-45a78abf-ab69-40f4-be77-e9fc063eab9c, lk-77bda091-5e7d-4363-8746-dedbe7612fcc, lk-d1a0d09a-3f1d-4aa0-9c69-e3bbbbfe5628, lk-d7dd6a88-2cb0-4543-8c8a-1cd8d18f4162, lk-d8a8fb64-b07e-462c-8db5-cf4247636ed1, lk-e6c17041-c675-454d-a202-c4d5122f36b8, lk-eae89cc0-71cd-4a11-a804-8c60dd0de86e)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (context by lk-0bf95f62-8143-420e-9109-e76652bd6e80, lk-138d7efb-e296-4da6-908d-b6dccf6f4f6f, lk-184a284d-0122-40b1-b4f1-5dfc6732683f, lk-1d03b9ac-7087-448d-8b51-6aa666b3bead, lk-20da07c3-f72b-41ab-b3c8-5cef954a4a14, lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0, lk-29ce1a3e-476f-4e7f-97f7-e1b9974304e3, lk-361a8202-b12d-45c0-b4c0-1ef23f679c93, lk-45a78abf-ab69-40f4-be77-e9fc063eab9c, lk-77bda091-5e7d-4363-8746-dedbe7612fcc, lk-d1a0d09a-3f1d-4aa0-9c69-e3bbbbfe5628, lk-d7dd6a88-2cb0-4543-8c8a-1cd8d18f4162, lk-d8a8fb64-b07e-462c-8db5-cf4247636ed1, lk-e6c17041-c675-454d-a202-c4d5122f36b8, lk-eae89cc0-71cd-4a11-a804-8c60dd0de86e)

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

### pc200-cao-2016-06-09-eco-cheques p-620c5320028427d2d4bfcca8 (cited by lk-138d7efb-e296-4da6-908d-b6dccf6f4f6f, lk-20da07c3-f72b-41ab-b3c8-5cef954a4a14, lk-d1a0d09a-3f1d-4aa0-9c69-e3bbbbfe5628)

```text
Neerlegging-Dépôt: 23/06/2016
Regist.-Enregistr.: 03/08/2016
W: 134425/CO/200
COLLECTIEVEARBEIDSOVEREENKOMST VAN 9 CONVENTION COLLECTIVE DE TRAVAIL DU 9 JUIN
JUNI 2016 GESLOTEN IN HET AANVULLEND 2016 CONCLUE AU SEIN DE LA COMMISSION
PARITAIR COMITE VOOR DE BEDIENDEN PARITAIRE AUXILIAIRE POUR EMPLOYES
BETREFFENDEDE CONCERNANT LESECOCHEQUES
ECOCHEQUES
Preambule Préambule
De cao's gesloten op het niveau van het Les CCT conclues au niveau de la CP 218,
PC 218, zoals toepasselijk en in werking telles qu'applicables et en vigueur à la veille
aan de vooravond van de de l'entrée en vigueur de l'arrêté portant
inwerkingtreding van het besluit nomination des membres de la CP 200, ont
houdende de benoeming van de leden été transférées à la CP 200 par la CCT du
van het PC 200, werden bij cao van 1.04.2015 (numéro d'enregistrement
1.04.2015 (registratienr. 126638) 126638).
overgedragen naar het PC 200. Ces CCT sont donc intégralement
Deze cao's werden bijgevolg integraal van d'application au niveau de la CP 200 et elles
toepassing op het niveau van het PC 200 lient les employeurs et les travailleurs qui
en binden de werkgevers en werknemers relèvent de celle-ci.
```

### pc200-cao-2016-06-09-eco-cheques p-3b1cdb2f7947869cd0807250 (cited by lk-138d7efb-e296-4da6-908d-b6dccf6f4f6f, lk-20da07c3-f72b-41ab-b3c8-5cef954a4a14, lk-d1a0d09a-3f1d-4aa0-9c69-e3bbbbfe5628)

```text
die ressorteren onder het PC 200. La conclusion de la présente CCT a pour
De sluiting van onderhavige cao heeft tot objectif, dans le cadre de la continuité,
doelom in het kader van de continuïteit d'optimaliser la coordination des CCT
de coördinatie van deze overgedragen transférées.
cao's te optimaliseren.
Hoofdstuk I: Toepassingsgebied Chapitre I : Champ d'application
Artikell Article 1
Deze collectieve arbeidsovereenkomst is van La présente convention collective de travail
toepassing op de werkgevers en op de bedienden s'applique aux employeurs et employés des
die onder de bevoegdheid van het Aanvullend entreprises relevant de la compétence de la
Paritair Comité voor de Bedienden behoren. Commission Paritaire Auxiliaire pour Employés.
Onder "bedienden" wordt verstaan, de mannelijke On entend par "employés", les employés et les
en vrouwelijke bedienden. employées.
Hoofdstuk II: Definitie Chapitre 2: Définition
Artikel2 Article 2
Deze collectieve arbeidsovereenkomst wordt Cette convention collective de travail est conclue
gesloten in uitvoering van de collectieve en exécution de la convention collective de travail
arbeidsovereenkomst nr. 98 betreffende de n° 98 concernant les éco-chèques, conclue au
ecocheques, gesloten in de Nationale Arbeidsraad Conseil National du Travaille 20 février 2009 et
op 20 februari 2009 en zoals later gewijzigd. telle que modifiée ultérieurement.
```

### pc200-cao-2016-06-09-eco-cheques p-61dff09d5458e92c04c4cc40 (context by lk-138d7efb-e296-4da6-908d-b6dccf6f4f6f, lk-20da07c3-f72b-41ab-b3c8-5cef954a4a14, lk-d1a0d09a-3f1d-4aa0-9c69-e3bbbbfe5628)

```text
Artikel3 Article 3
```

### pc200-cao-2016-06-09-eco-cheques p-34d9ba5fd49171cf5ff623a9 (cited by lk-138d7efb-e296-4da6-908d-b6dccf6f4f6f, lk-20da07c3-f72b-41ab-b3c8-5cef954a4a14, lk-d1a0d09a-3f1d-4aa0-9c69-e3bbbbfe5628)

```text
Article 6
Artikel6 Lors de la première remise d'éco-chèques aux
Als de ecocheques voor het eerst aan de travailleurs concernés, l'employeur les informe du
betrokken werknemers worden afgegeven, contenu de la liste de la convention collective de
informeert de werkgever hen met alle dienstige travail n° 98 par tous moyens utiles, ainsi que
middelen over de inhoud van de in de collectieve chaque fois qu'elle est modifiée par le Conseil
arbeidsovereenkomst nr. 98 genoemde lijst en national du travail.
ook telkenmale dat ze door de Nationaal
arbeidsraad wordt gewijzigd.
Hoofdstuk V: Slotbepalingen Chapitre V : Dispositions finales
Artikel7
De in het APCB vertegenwoordigde Article 7
vakorganisaties verbinden zich ertoe om Les organisations syndicales représentées à la
tijdens de geldigheidsduur van deze CPAE s' engagent à ne pas introduire pendant
overeenkomst, geen bijkomende eisen te la durée de validité de la présente convention,
stellen op het niveau van het paritair comité en des revendications supplémentaires au niveau
van de ondernemingen in verband met de de la commission paritaire et des entreprises
materies die in deze overeenkomst zijn vervat. concernant les matières reprises dans la
présente convention.
Artikel S
```

### pc200-cao-2016-06-09-eco-cheques p-13de81aa5b4d40712c2bb84e (cited by lk-138d7efb-e296-4da6-908d-b6dccf6f4f6f, lk-20da07c3-f72b-41ab-b3c8-5cef954a4a14, lk-d1a0d09a-3f1d-4aa0-9c69-e3bbbbfe5628)

```text
Onderhavige collectieve arbeidsovereenkomst
treedt in werking op 1 juli 2016. Zij werd Article S
gesloten voor onbepaalde duur en kan door La présente convention collective de travail
één van de partijen opgezegd worden mits een entre en vigueur le 1 juillet 2016. Elle est
opzegging van 3 maanden, gericht bij conclue pour une durée indéterminée et peut
aangetekende brief aan de Voorzitter van het être dénoncée par une des parties, moyennant
Aanvullend Paritair Comité voor de Bedienden un préavis de trois mois notifié par lettre
en aan de ondertekenende organisaties. recommandée à la poste adressée au président
Deze collectieve arbeidsovereenkomst heft de de la commission paritaire auxiliaire pour
collectieve arbeidsovereenkomst op van 16 juli employés et aux organisations signataires.
2009 gesloten in het Aanvullend Nationaal La présente convention abroge la CCT du 16
Paritair Comité voor Bedienden betreffende de juillet 2009 conclue au sein de la Commission
koopkracht luik ecocheques (geregistreerd Paritaire Nationale Auxiliaire pour Employés
onder het nr 95416), zoals integraal concernant le pouvoir d'achat volet
overgenomen door de cao van 1.04.2015 écocheques, (enregistrée sous le n° 95416),
gesloten in de schoot van het PC 200 m.b.t. de telle que reprise intégralement par la CCT du
continuïteit van de collectieve 1.04.2015, conclue au sein de la CP 200,
arbeidsovereenkomsten en akkoorden gesloten relative à la continuité des conventions
op het niveau van het paritair comité m.218 collectives de travail et des accords conclus au
(geregistreerd onder het nr. 126638), en zoals niveau de commission paritaire 218
```

### pc200-cao-2016-06-09-eco-cheques p-d7d6f8ff3ad211ec3796e0c1 (context by lk-138d7efb-e296-4da6-908d-b6dccf6f4f6f, lk-20da07c3-f72b-41ab-b3c8-5cef954a4a14, lk-d1a0d09a-3f1d-4aa0-9c69-e3bbbbfe5628)

```text
opgenomen in de inventaris in bijlage van deze (enregistrée sous le n° 126638), et telle qu'elle
laatste cao. figure à l'inventaire en annexe à cette dernière
CCT.
```

### pc200-cao-2016-06-09-eco-cheques p-64686182cd6716db9ddb2a78 (cited by lk-138d7efb-e296-4da6-908d-b6dccf6f4f6f, lk-d1a0d09a-3f1d-4aa0-9c69-e3bbbbfe5628)

```text
§5 Bij uitdiensttreding van de werknemer §5 En cas de départ du travailleur, l'employeur
informeert de werkgever de werknemer over het informe le travailleur du montant qui lui est
nog verschuldigde bedrag aan ecocheques encore dû en écochèques.
Hoofdstuk IV: Omzetting in de ondernemingen Chapitre IV: Conversion en entreprises
Artikel5 ARTICLE5
```

### pc200-cao-2016-06-09-eco-cheques p-0507730ed4c77ccfa2a5e094 (cited by lk-138d7efb-e296-4da6-908d-b6dccf6f4f6f, lk-d1a0d09a-3f1d-4aa0-9c69-e3bbbbfe5628)

```text
§1 De voordelen uit dit akkoord kunnen tot §1 Les avantages issus de cet accord peuvent être
uiterlijk_31 oktober van het jaar waarin transposés au plus tard le 31 octobre de l'année
ecocheques werden uitbetaald omgezet worden au cours de laquelle les écocheques ont été payés
in een gelijkwaardig voordeel met ingang van het en un avantage équivalent à partir de l'année
daaropvolgende jaar. Voor nieuwe suivante Pour les nouvelles entreprises cette
ondernemingen moet dit gebeurd zijn uiterlijk op conversion devra avoir lieu au plus tard le 31 mai
31 mei van het jaar waarin ze de eerste uitbetaling de l'année où elles devraient procéder à leur
zouden moeten doen. premier paiement.
In ondernemingen met een syndicale Dans les entreprises avec une représentation
vertegenwoordiging van de bedienden, gebeurt syndicale des employés, cela se fait via un accord
dit via een schriftelijk akkoord met de syndicale écrit avec la représentation syndicale. Dans des
vertegenwoordiging. In ondernemingen zonder entreprises sans représentation syndicale ceci se
syndicale vertegenwoordiging gebeurt dit via een fait via une information préalable fournie par
voorafgaandelijke informatie door de werkgever l'employeur aux employés.
aan de bedienden. Si aucune disposition n'est prise au plus tard à
cette date, le régime sectoriel supplétif est
Bij gebrek hieraan uiterlijk op deze datum is de d'application.
suppletieve sectorale regeling van toepassing
```

### pc200-cao-2016-06-09-eco-cheques p-3854d7ea672d350a6910895c (context by lk-138d7efb-e296-4da6-908d-b6dccf6f4f6f, lk-d1a0d09a-3f1d-4aa0-9c69-e3bbbbfe5628)

```text
§2 Le coût patronal total de ces avantages
```

### pc200-cao-2016-06-09-eco-cheques p-a1f767dc75af3c58496caa06 (cited by lk-138d7efb-e296-4da6-908d-b6dccf6f4f6f)

```text
§2 De totale patronale kost van de omgezette convertis ne peut en aucun cas être supérieur au
voordelen mag in geen geval hoger zijn dan de coût patronal total de l'application des paliers
totale patronale kost van de toepassing van de prévue dans le système sectoriel supplétif, toutes
nettoverhoging in schijven zoals voorzien in het charges comprises pour les employeurs. Dans ce
sectorale suppletieve stelsel, alle lasten cadre, il peut être dérogé aux paliers du système
inbegrepen voor de werkgevers. sectoriel supplétif.
In dat kader kan van de schijven van het sectoraal
suppletief systeem worden afgeweken. §3 La concertation en entreprise ne peut porter
que sur la conversion des eco-chèques.
```

### pc200-cao-2016-06-09-eco-cheques p-845a8fb1a69341c036f22bff (cited by lk-138d7efb-e296-4da6-908d-b6dccf6f4f6f, lk-d1a0d09a-3f1d-4aa0-9c69-e3bbbbfe5628)

```text
§3 Het bedrijfsoverleg kan enkel betrekking
hebben op de omzetting van de ecocheques.
Hoofdstuk V: Informatieverstrekking aan de Chapitre V: Information des travailleurs
werknemers
```

### pc200-eco-cheques-binding-royal-decree-2017-01-31 p-38e4b3d77ffa13404436014e (cited by lk-138d7efb-e296-4da6-908d-b6dccf6f4f6f, lk-20da07c3-f72b-41ab-b3c8-5cef954a4a14, lk-d1a0d09a-3f1d-4aa0-9c69-e3bbbbfe5628)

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
Inhoudstafel van 14 februari 2017
Numac : 2017010207
2017010207
```

### pc200-eco-cheques-binding-royal-decree-2017-01-31 p-e303ca8e2325e6cc0ff0de9d (cited by lk-138d7efb-e296-4da6-908d-b6dccf6f4f6f, lk-20da07c3-f72b-41ab-b3c8-5cef954a4a14, lk-d1a0d09a-3f1d-4aa0-9c69-e3bbbbfe5628)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
31 JANUARI 2017. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 9 juni 2016, gesloten in het Aanvullend Paritair Comité voor de bedienden, betreffende de ecocheques (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Aanvullend Paritair Comité voor de bedienden;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc200-eco-cheques-binding-royal-decree-2017-01-31 p-4eafb370bbe0e66c997103d1 (cited by lk-138d7efb-e296-4da6-908d-b6dccf6f4f6f, lk-20da07c3-f72b-41ab-b3c8-5cef954a4a14, lk-d1a0d09a-3f1d-4aa0-9c69-e3bbbbfe5628)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 9 juni 2016, gesloten in het Aanvullend Paritair Comité voor de bedienden, betreffende de ecocheques.
```

### pc200-eco-cheques-binding-royal-decree-2017-01-31 p-fafe3a6540baf7a7f0100cfd (cited by lk-138d7efb-e296-4da6-908d-b6dccf6f4f6f, lk-20da07c3-f72b-41ab-b3c8-5cef954a4a14, lk-d1a0d09a-3f1d-4aa0-9c69-e3bbbbfe5628)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 31 januari 2017.
FILIP
Van Koningswege :
De Minister van Werk,
K. PEETERS
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Aanvullend Paritair Comité voor de bedienden
Collectieve arbeidsovereenkomst van 9 juni 2016
Ecocheques
(Overeenkomst geregistreerd op 3 augustus 2016 onder het nummer 134425/CO/200)
Preambule
De collectieve arbeidsovereenkomsten gesloten op het niveau van het Aanvullend Nationaal Paritair Comité voor de bedienden, zoals toepasselijk en in werking aan de vooravond van de inwerkingtreding van het besluit houdende de benoeming van de leden van het Aanvullend Paritair Comité voor de bedienden, werden bij collectieve arbeidsovereenkomst van 1 april 2015 (registratienummer 126638) overgedragen naar het Aanvullend Paritair Comité voor de bedienden.
Deze collectieve arbeidsovereenkomsten werden bijgevolg integraal van toepassing op het niveau van het Aanvullend Paritair Comité voor de bedienden en binden de werkgevers en werknemers die ressorteren onder het Aanvullend Paritair Comité voor de bedienden.
De sluiting van onderhavige collectieve arbeidsovereenkomst heeft tot doel om in het kader van de continuïteit de coördinatie van deze overgedragen collectieve arbeidsovereenkomsten te optimaliseren.
HOOFDSTUK I. - Toepassingsgebied
```

### pc200-eco-cheques-binding-royal-decree-2017-01-31 p-80a4c54b3a3cb88a0e8dc9f6 (context by lk-138d7efb-e296-4da6-908d-b6dccf6f4f6f, lk-20da07c3-f72b-41ab-b3c8-5cef954a4a14, lk-d1a0d09a-3f1d-4aa0-9c69-e3bbbbfe5628)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers en op de bedienden die onder de bevoegdheid van het Aanvullend Paritair Comité voor de bedienden behoren.
Onder "bedienden" wordt verstaan : de mannelijke en vrouwelijke bedienden.
HOOFDSTUK II. - Definitie
```

### pc200-eco-cheques-binding-royal-decree-2017-01-31 p-b83f6befd6cd97856f167943 (context by lk-138d7efb-e296-4da6-908d-b6dccf6f4f6f, lk-d1a0d09a-3f1d-4aa0-9c69-e3bbbbfe5628)

```text
§ 5. Bij uitdiensttreding van de werknemer informeert de werkgever de werknemer over het nog verschuldigde bedrag aan ecocheques.
HOOFDSTUK IV. - Omzetting in de ondernemingen
```

### pc200-eco-cheques-binding-royal-decree-2017-01-31 p-75c6aa91a65011fea1d540a9 (cited by lk-138d7efb-e296-4da6-908d-b6dccf6f4f6f, lk-d1a0d09a-3f1d-4aa0-9c69-e3bbbbfe5628)

```text
Art. 5. § 1. De voordelen uit dit akkoord kunnen tot uiterlijk 31 oktober van het jaar waarin ecocheques werden uitbetaald omgezet worden in een gelijkwaardig voordeel met ingang van het daaropvolgende jaar. Voor nieuwe ondernemingen moet dit gebeurd zijn uiterlijk op 31 mei van het jaar waarin ze de eerste uitbetaling zouden moeten doen.
In ondernemingen met een syndicale vertegenwoordiging van de bedienden, gebeurt dit via een schriftelijk akkoord met de syndicale vertegenwoordiging. In ondernemingen zonder syndicale vertegenwoordiging gebeurt dit via een voorafgaandelijke informatie door de werkgever aan de bedienden.
Bij gebrek hieraan uiterlijk op deze datum is de suppletieve sectorale regeling van toepassing.
```

### pc200-eco-cheques-binding-royal-decree-2017-01-31 p-edf7e2253d245d8c2bc7b3ad (context by lk-138d7efb-e296-4da6-908d-b6dccf6f4f6f, lk-d1a0d09a-3f1d-4aa0-9c69-e3bbbbfe5628)

```text
§ 2. De totale patronale kost van de omgezette voordelen mag in geen geval hoger zijn dan de totale patronale kost van de toepassing van de nettoverhoging in schijven zoals voorzien in het sectorale suppletieve stelsel, alle lasten inbegrepen voor de werkgevers.
In dat kader kan van de schijven van het sectoraal suppletief systeem worden afgeweken.
```

### cao-deposit-notice-2026-04-23 p-9826725a4a6b2df2609045f3 (context by lk-138d7efb-e296-4da6-908d-b6dccf6f4f6f, lk-20da07c3-f72b-41ab-b3c8-5cef954a4a14, lk-d1a0d09a-3f1d-4aa0-9c69-e3bbbbfe5628)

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

### cao-deposit-notice-2026-04-23 p-0f3684be46b33186f3665cc8 (cited by lk-138d7efb-e296-4da6-908d-b6dccf6f4f6f, lk-20da07c3-f72b-41ab-b3c8-5cef954a4a14, lk-d1a0d09a-3f1d-4aa0-9c69-e3bbbbfe5628)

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

### cao-deposit-notice-2026-04-23 p-d89aac6f7201353e472b3605 (context by lk-138d7efb-e296-4da6-908d-b6dccf6f4f6f, lk-20da07c3-f72b-41ab-b3c8-5cef954a4a14, lk-d1a0d09a-3f1d-4aa0-9c69-e3bbbbfe5628)

```text
- geldigheidsduur : van 01/07/2025 tot 31/12/2025
- registratienummer : 198968/CO/1020700.
PARITAIR COMITE VOOR HET DRUKKERIJ-, GRAFISCHE KUNST- EN DAGBLADBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 18/03/2026, neergelegd op 20/03/2026 en geregistreerd op 31/03/2026.
- onderwerp : Bepaling van het bedrag, de wijzen van toekenning en vereffening van een sluitingstoelage aan de werknemers getroffen door de sluiting vaneen onderneming waar minder dan 20 werknemers (minder dan 5 in geval van faillissement) zijn tewerkgesteld op het ogenblik dat de onderneminghaar activiteit stillegt
- uitvoeringsmodaliteiten van overeenkomst nummer 185340 van 19/10/2023
- vervanging van overeenkomst nummer 191705 van 23/01/2025
- geldigheidsduur : m.i.v. 01/01/2026, voor onbepaalde duur
- registratienummer : 198969/CO/1300000.
PARITAIR COMITE VOOR HET VERVOER EN DE LOGISTIEK
Collectieve arbeidsovereenkomst gesloten op 19/03/2026, neergelegd op 23/03/2026 en geregistreerd op 31/03/2026.
- toepassingsgebied :
- werkgevers van de subsector van het gemeenschappelijk personenvervoer over de weg en wiens activiteit bestaat uit het verzekeren van geregeld vervoer in opdracht van de Vlaamse Vervoermaatschappij en de OTW-TEC en hun rijdend personeel
- onderwerp : Wijziging van de cao van 30 april 1979 tot vaststelling van de minimumuurlonen en de arbeidsvoorwaarden van het rijdend personeel van de ondernemingen van openbare autobusdiensten
- wijziging van overeenkomst nummer 005649 van 30/04/1979
- geldigheidsduur : m.i.v. 01/12/2025, voor onbepaalde duur
- registratienummer : 198970/CO/1400000.
PARITAIR COMITE VOOR HET VERVOER EN DE LOGISTIEK
Collectieve arbeidsovereenkomst gesloten op 19/03/2026, neergelegd op 23/03/2026 en geregistreerd op 31/03/2026.
- toepassingsgebied :
```

### pc200-eco-cheques-binding-royal-decree-2017-01-31 p-2aed4c3521dce96553481cd6 (context by lk-138d7efb-e296-4da6-908d-b6dccf6f4f6f, lk-20da07c3-f72b-41ab-b3c8-5cef954a4a14, lk-d1a0d09a-3f1d-4aa0-9c69-e3bbbbfe5628)

```text
Art. 7. De in het APCB vertegenwoordigde vakorganisaties verbinden zich ertoe om tijdens de geldigheidsduur van deze overeenkomst geen bijkomende eisen te stellen op het niveau van het paritair comité en van de ondernemingen in verband met de materies die in deze overeenkomst zijn vervat.
```

### pc200-eco-cheques-binding-royal-decree-2017-01-31 p-32ad89676890064fc8ccc54f (cited by lk-138d7efb-e296-4da6-908d-b6dccf6f4f6f, lk-20da07c3-f72b-41ab-b3c8-5cef954a4a14, lk-d1a0d09a-3f1d-4aa0-9c69-e3bbbbfe5628)

```text
Art. 8. Onderhavige collectieve arbeidsovereenkomst treedt in werking op 1 juli 2016. Zij werd gesloten voor onbepaalde duur en kan door één van de partijen opgezegd worden mits een opzegging van 3 maanden, gericht bij aangetekende brief aan de voorzitter van het Aanvullend Paritair Comité voor de bedienden en aan de ondertekenende organisaties.
Deze collectieve arbeidsovereenkomst heft de collectieve arbeidsovereenkomst op van 16 juli 2009, gesloten in het Aanvullend Nationaal Paritair Comité voor de bedienden, betreffende de koopkracht, luik ecocheques (geregistreerd onder het nr. 95416), zoals integraal overgenomen door de collectieve arbeidsovereenkomst van 1 april 2015, gesloten in de schoot van het Aanvullend Paritair Comité voor de bedienden, met betrekking tot de continuïteit van de collectieve arbeidsovereenkomsten en akkoorden gesloten op het niveau van het Aanvullend Nationaal Paritair Comité voor de bedienden (geregistreerd onder het nr. 126638), en zoals opgenomen in de inventaris in bijlage van deze laatste collectieve arbeidsovereenkomst.
Gezien om te worden gevoegd bij het koninklijk besluit van 31 januari 2017.
De Minister van Werk,
K. PEETERS
```

### pc200-eco-cheques-binding-royal-decree-2017-01-31 p-c5b82f31d64aed4f1a6736dd (context by lk-138d7efb-e296-4da6-908d-b6dccf6f4f6f, lk-20da07c3-f72b-41ab-b3c8-5cef954a4a14, lk-d1a0d09a-3f1d-4aa0-9c69-e3bbbbfe5628)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2017-02-14&lg_txt=n&numac_search=2017010207 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 14 februari 2017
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

### collective-agreements-act-1968 p-a7ce1092ff0d21bb87c13459 (context by lk-138d7efb-e296-4da6-908d-b6dccf6f4f6f, lk-20da07c3-f72b-41ab-b3c8-5cef954a4a14, lk-29ce1a3e-476f-4e7f-97f7-e1b9974304e3, lk-d1a0d09a-3f1d-4aa0-9c69-e3bbbbfe5628)

```text
Art. 30. Het beschikkend gedeelte van de algemeen verbindend verklaarde overeenkomst wordt als bijlage bij het koninklijk besluit tot algemeen verbindend verklaring in het Belgisch Staatsblad bekendgemaakt.
Wanneer de overeenkomst in een taal is gesteld, geschiedt de bekendmaking ervan evenwel in het Nederlands en in het Frans.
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

### pc124-travel-cao-2019-binding-2020-09-06 p-47a0d51bd5e07fe4c6e6d87e (cited by lk-184a284d-0122-40b1-b4f1-5dfc6732683f)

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

### pc124-wage-scales-cao-binding-2015-04-10 p-5872aa79f2686d24bb20b939 (context by lk-1d03b9ac-7087-448d-8b51-6aa666b3bead, lk-d8a8fb64-b07e-462c-8db5-cf4247636ed1)

```text
Art. 5. De in artikel 4 opgenomen minimumlonen worden per kwartaal aangepast aan de evolutie van het gezondheidsindexcijfer waarbij het indexpercentage gelijk is aan de breuk van het gemiddelde van de eerste twee maanden van het laatste kwartaal gedeeld door het gemiddelde van de eerste twee maanden van het voorlaatste kwartaal, hetzij :
a) de minimumlonen voor het 1ste kwartaal (januari, februari, maart) worden verkregen door de minimumlonen van het 4de kwartaal te vermenigvuldigen met het gemiddelde van de viermaandelijkse indexcijfers voor oktober en november, gedeeld door het gemiddelde van de viermaandelijkse indexcijfers voor juli en augustus;
b) de minimumlonen voor het 2de kwartaal (april, mei, juni) worden verkregen door de minimumlonen van het 1ste kwartaal te vermenigvuldigen met het gemiddelde van de viermaandelijkse indexcijfers voor januari en februari, gedeeld door het gemiddelde van de viermaandelijkse indexcijfers voor oktober en november;
c) de minimumlonen voor het 3de kwartaal (juli, augustus, september) worden verkregen door de minimumlonen van het 2de kwartaal te vermenigvuldigen met het gemiddelde van de viermaandelijkse indexcijfers voor april en mei, gedeeld door het gemiddelde van de viermaandelijkse indexcijfers voor januari en februari;
d) de minimumlonen voor het 4de kwartaal (oktober, november, december) worden verkregen door de minimumlonen van het 3de kwartaal te vermenigvuldigden met het gemiddelde van de viermaandelijkse indexcijfer van juli en augustus, gedeeld door het gemiddelde van de viermaandelijkse indexcijfers voor april en mei.
Indien het resultaat van deze berekening een negatief bedrag geeft, wordt dit bedrag niet toegepast, maar verrekend met het volgend kwartaal. In dit geval worden de minimumlonen van dat volgend kwartaal aangepast, rekening houdend met het feit dat de noemer van de breuk gevormd wordt door de noemer dienstig voor de berekening van de lonen van het voorgaand kwartaal.
Het op deze wijze verkregen uurloon, wordt afgerond tot op drie decimalen volgens volgende methode :
- indien de vierde decimaal gelijk is aan of kleiner dan 4, blijft de derde decimaal ongewijzigd;
- indien de vierde decimaal gelijk is aan of hoger dan 5, wordt de derde decimaal met één eenheid vermeerderd.
HOOFDSTUK IV. - Verschillende modaliteiten
```

### pc124-wage-scales-cao-binding-2015-04-10 p-e2b8c5b88e47eeee9a034075 (cited by lk-1d03b9ac-7087-448d-8b51-6aa666b3bead, lk-d8a8fb64-b07e-462c-8db5-cf4247636ed1)

```text
Art. 6. De loonsverhogingen ten gevolge van de wijzigingen van de minimumlonen en de effectieve lonen gaan in op de in artikel 4 opgegeven datum.
Voor de ondernemingen waar de betaalperioden niet op de eerste dag van de maand beginnen te lopen, geldt de regel dat de loonaanpassingen ten gevolge van de koppeling aan het gezondheidsindexcijfer van kracht worden met ingang van de eerstkomende betaalperiode na de wijziging.
Onverminderd het bepaalde in de volgende zin, is de werkgever in orde met zijn verplichtingen, zodra hij de lonen welke voorkomen in artikel 4 betaalt; de toekenning van hogere lonen wordt alleen door de werkgever beoordeeld.
Zo de werkgever hogere lonen uitkeert, dan moeten de bij overeenkomst bepaalde verhogingen, inclusief de kwartaalaanpassingen ten gevolge van de koppeling van de minimumlonen aan het gezondheidsindexcijfer, gevoegd worden bij al de lonen die werkelijk uitbetaald worden op het ogenblik waarop de wijziging intreedt.
Wanneer een arbeider van een vorige werkgever een hoger loon verkregen heeft dan in artikel 4 is vastgelegd, bestaat er voor de nieuwe werkgever geen verplichting hem hetzelfde loon uit te betalen.
De indienstneming mag bijgevolg altijd geschieden met strikte toepassing van de bedragen die voorkomen in artikel 4.
De uitbetaling van het loon aan de arbeiders geschiedt normaal vóór het einde van de arbeidsdag tijdens dewelke het loon overeenkomstig het arbeidsreglement wordt betaald.
Onverminderd de bepalingen van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers wordt, in geval van afdanking van een arbeider, het hem verschuldigde loon vereffend op het einde van de opzeggingstermijn of uiterlijk binnen vier dagen na het einde van deze termijn.
Binnen de termijnen bepaald bij de desbetreffende overeenkomst, moet hem eveneens zijn "weerverletkaart" en zijn "getrouwheidskaart" voorzien van de nodige zegels, overhandigd worden.
Overeenkomstig artikel 141 van het Verdrag van 25 maart 1957 tot oprichting van de europese Gemeenschap wordt de gelijke beloning verzekerd aan de arbeiders en arbeidsters die hetzelfde werk verrichten.
Gelijkheid van beloning in de zin van vorig lid houdt in :
a) dat de beloning voor gelijke arbeid in stukloon wordt vastgesteld op basis van eenzelfde maatstaf;
b) dat de beloning voor arbeid in tijdloon dezelfde is voor eenzelfde functie.
HOOFDSTUK V. - Vaststelling van de lonen
```

### pc124-wage-scales-cao-binding-2015-04-10 p-00407e8b060a8b7ea89297ad (context by lk-1d03b9ac-7087-448d-8b51-6aa666b3bead, lk-d8a8fb64-b07e-462c-8db5-cf4247636ed1)

```text
Art. 7. De lonen worden bepaald naar gelang van :
a) de beroepsbekwaamheid van de arbeiders (zie collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de arbeiders-categorieën);
b) de leeftijd van de jonge arbeiders (zie artikel 9).
```

### pc124-wage-scales-cao-binding-2015-04-10 p-99713c8655cb1befaf26bedd (context by lk-1d03b9ac-7087-448d-8b51-6aa666b3bead, lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88, lk-cdf16042-0bae-485c-9609-f7a238c273ed, lk-d8a8fb64-b07e-462c-8db5-cf4247636ed1)

```text
Art. 10. Het minimum uurloon voor de studenten die tewerkgesteld zijn in het kader van een overeenkomst voor studenten, bedoeld bij titel VII van de wet van 3 juli 1978 op de arbeidsovereenkomsten, wordt per 1 juli 2014 als volgt vastgesteld, ongeacht de periode van tewerkstelling :
- voor de studenten die een bouwopleiding volgen : 9,775 EUR;
- voor de overige studenten : 8,967 EUR.
Deze uurlonen worden ieder jaar per 1 juli geïndexeerd. Het nieuwe minimumloon is gelijk aan het basisbedrag vermenigvuldigd met het nieuwe indexcijfer en gedeeld door het aanvangsindexcijfer.
Voor de toepassing van het 2de lid wordt verstaan onder :
- "basisbedrag" : het bedrag geldig op 1 juli 2014;
- het "nieuwe indexcijfer" : het gemiddelde van de viermaandelijkse gezondheidsindexcijfers voor april en mei van het jaar waarin de aanpassing gebeurt;
- het "aanvangsindexcijfer" : 100,61.
HOOFDSTUK VII. - Geldigheidsduur
```

### pc124-wage-scales-cao-binding-2015-04-10 p-069a7d65cf9989efc6ed0de6 (cited by lk-1d03b9ac-7087-448d-8b51-6aa666b3bead, lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88, lk-cdf16042-0bae-485c-9609-f7a238c273ed, lk-d8a8fb64-b07e-462c-8db5-cf4247636ed1)

```text
Art. 11. Deze collectieve arbeidsovereenkomst treedt in werking op 1 juli 2014 en vervangt de hoofdstukken 2, 5, 6, 7 en 8 van de collectieve arbeidsovereenkomst van 13 oktober 2011 betreffende de arbeidsvoorwaarden (registratienummer : 106851/CO/124).
Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat ze te allen tijde kan worden aangepast aan bepalingen van andere in het Paritair Comité voor het bouwbedrijf gesloten collectieve arbeidsovereenkomsten.
Zij kan door één der partijen worden opgezegd met in achtneming van een opzeggingstermijn van zes maanden. De opzegging wordt betekend bij aangetekend schrijven, gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
```

### pc124-wage-scales-cao-binding-2015-04-10 p-6926ea9932cf28451ca813cd (context by lk-1d03b9ac-7087-448d-8b51-6aa666b3bead, lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88, lk-cdf16042-0bae-485c-9609-f7a238c273ed, lk-d8a8fb64-b07e-462c-8db5-cf4247636ed1)

```text
Art. 12. In afwijking op artikel 11, 1ste lid heeft artikel 8, 3de lid van deze overeenkomst pas uitwerking nadat een koninklijk besluit in uitvoering van artikel 19 van de arbeidswet van 16 maart 1971 werd genomen op verzoek van het paritair comité.
Gezien om te worden gevoegd bij het koninklijk besluit van 10 april 2015.
De Minister van Werk,
K. PEETERS
```

### pc124-wage-scales-cao-binding-2015-04-10 p-d5eba4aea34d80da9eaa7685 (context by lk-1d03b9ac-7087-448d-8b51-6aa666b3bead, lk-d8a8fb64-b07e-462c-8db5-cf4247636ed1)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
10 APRIL 2015. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de sectorale loonschalen (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-wage-scales-cao-binding-2015-04-10 p-efd654be7d561dbf05b1eae7 (cited by lk-1d03b9ac-7087-448d-8b51-6aa666b3bead, lk-d8a8fb64-b07e-462c-8db5-cf4247636ed1)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 12 juni 2014, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de sectorale loonschalen.
```

### pc124-wage-scales-cao-binding-2015-04-10 p-39ac4e92aa0e38a268a17fbc (context by lk-1d03b9ac-7087-448d-8b51-6aa666b3bead, lk-d8a8fb64-b07e-462c-8db5-cf4247636ed1)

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
Sectorale loonschalen
(Overeenkomst geregistreerd op 19 augustus 2014 onder het nummer 123027/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### programme-act-2026 p-f213934d6810efc081cd4681 (cited by lk-1d03b9ac-7087-448d-8b51-6aa666b3bead)

```text
Art. 58. De bepalingen van dit hoofdstuk zijn van toepassing op de personen bedoeld in artikel 57 wiens referteloon het bedrag van 4000 euro overschrijdt.
Om de in het eerste lid bedoelde overschrijding te bepalen, wordt het referteloon beoordeeld op het moment waarop het indexeringsmechanisme wordt toegepast.
Dit hoofdstuk is eveneens van toepassing op de loonschalen, bedragen en barema's vastgesteld op sectoraal of ondernemingsniveau Binnen sectoren en ondernemingen die onder het toepassingsgebied van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités vallen.
```

### programme-act-2026 p-4706fdcae1579d7590d21e03 (cited by lk-1d03b9ac-7087-448d-8b51-6aa666b3bead)

```text
Art. 59. § 1. Vanaf 1 juni 2026 hebben de wettelijke, reglementaire en statutaire bepalingen evenals de bedingen van de individuele en collectieve arbeidsovereenkomsten en eenzijdige beslissingen, die voorzien in de koppeling van de baremieke en reële basislonen aan een indexeringsmechanisme, slechts uitwerking ten belope van 2 procent van het referteloon begrensd tot een bedrag van 4000 euro.
Het in het eerste lid vastgestelde grensbedrag van 4000 euro is een vast bedrag dat gedurende de eerste matigingsperiode niet wordt geïndexeerd.
§ 2. Het effect van de loonmatiging bestaat, per werknemer, in het verschil tussen:
1° het loon dat de werknemer zou hebben ontvangen indien geen loonmatiging was toegepast verhoogd met de daarop verschuldigde globale werkgeversbijdrage; en
2° het overeenkomstig paragraaf 1 gematigde loon verschuldigd aan de werknemer, verhoogd met de daarop verschuldigde globale werkgeversbijdrage.
§ 3. Het in paragraaf 2 bedoelde effect van de loonmatiging wordt geacht te zijn bereikt op het ogenblik waarop het referteloon van de betrokken werknemer, zonder toepassing van de loonmatiging, door de optelling van de indexpercentages die sinds de aanvang van de matigingsperiode van toepassing zijn, zou zijn geïndexeerd tot een totaal van 2 procent.
§ 4. Indien op het in paragraaf 3 bedoelde ogenblik het reële cumulatieve indexpercentage, hoger is dan 2 procent, wordt het volledige referteloon geïndexeerd ten belope van het verschil tussen dit reële indexeringspercentage en 2 procent.
§ 5. Vanaf het ogenblik waarop het effect van de loonmatiging overeenkomstig paragrafen 2 en 3 is bereikt, hebben de in paragraaf 1 bedoelde indexeringsmechanismen opnieuw volledige uitwerking.
De volgende indexaanpassingen geschieden op basis van de lonen, geïndexeerd overeenkomstig de bepalingen van dit hoofdstuk.
§ 6. Het referteloon van de personen bedoeld in artikel 57 die in dienst zijn getreden na de aanvangsdatum van de eerste matigingsperiode, wordt geacht de indexaanpassingen te hebben ondergaan vanaf de aanvangsdatum van de eerste matigingsperiode.
```

### programme-act-2026 p-d42c6588c92330adc657a591 (cited by lk-1d03b9ac-7087-448d-8b51-6aa666b3bead)

```text
Art. 60. § 1. Vanaf 1 januari 2028 hebben de wettelijke, reglementaire en statutaire bepalingen evenals de bedingen van de individuele en collectieve arbeidsovereenkomsten en eenzijdige beslissingen, die voorzien in een koppeling van de baremieke en reële basislonen aan een indexeringsmechanisme, slechts uitwerking ten belope van 2 procent van het referteloon begrensd tot een bedrag van 4000 euro.
Op de eerste dag van de tweede matigingsperiode wordt het in het eerste lid en het in artikel 58, eerste lid, bedoelde grensbedrag van 4000 euro, gekoppeld aan de spilindex die van kracht is op 1 juni 2026 en wordt het geïndexeerd overeenkomstig de bepalingen van de wet van 2 augustus 1971 houdende inrichting van een stelsel waarbij de wedden, lonen, pensioenen, toelagen en tegemoetkomingen ten laste van de openbare schatkist, sommige sociale uitkeringen, de bezoldigingsgrenzen waarmee rekening dient gehouden bij de berekening van sommige bijdragen van de sociale zekerheid der arbeiders, alsmede de verplichtingen op sociaal gebied opgelegd aan de zelfstandigen, aan het indexcijfer van de consumptieprijzen worden gekoppeld.
Het overeenkomstig het eerste en tweede lid vastgestelde grensbedrag betreft een vast bedrag dat gedurende de tweede matigingsperiode niet wordt geïndexeerd.
§ 2. Het effect van de loonmatiging bestaat, per werknemer in het verschil tussen:
1° het loon dat de werknemer zou hebben ontvangen indien geen loonmatiging was toegepast verhoogd met de daarop verschuldigde globale werkgeversbijdrage; en
2° het overeenkomstig paragraaf 1 gematigd loon verschuldigd aan de werknemer, verhoogd met de daarop verschuldigde globale werkgeversbijdrage.
§ 3. Het in paragraaf 2 bedoelde effect van de loonmatiging wordt geacht te zijn bereikt op het ogenblik waarop het referteloon van de betrokken werknemer, zonder toepassing van de loonmatiging, door de optelling van de indexpercentages die sinds de aanvang van de matigingsperiode van toepassing zijn, zou zijn geïndexeerd tot een totaal van 2 procent.
§ 4. Indien op het in paragraaf 3 bedoelde ogenblik het reële cumulatieve indexpercentage hoger is dan 2 procent, wordt het volledige referteloon geïndexeerd ten belope van het verschil tussen dit reële indexpercentage en 2 procent.
§ 5. Vanaf het ogenblik waarop het effect van de loonmatiging overeenkomstig paragrafen 2 en 3 is bereikt, hebben de in paragraaf 1 bedoelde indexeringsmechanismen opnieuw volledige uitwerking.
De volgende indexaanpassingen geschieden op basis van de lonen, geïndexeerd overeenkomstig de bepalingen van dit hoofdstuk.
§ 6. Het referteloon van de in artikel 57 bedoelde personen die na 1 januari 2028 in dienst zijn getreden bij betreffende werkgever, wordt geacht de indexaanpassingen te hebben ondergaan vanaf de aanvang van de tweede matigingsperiode op 1 januari 2028.
§ 7. Wanneer het in artikel 59 beoogde matigingseffect nog niet op 1 januari 2028 werd bereikt voor alle lonen waarop een indexmechanisme van toepassing is, dan wordt de in dit artikel vermelde datum van 1 januari 2028, bij een besluit vastgesteld na overleg in de Ministerraad, telkens vervangen door de datum vastgesteld door de Koning.
```

### programme-act-2026 p-92c633ae72c8adfefd68aa51 (context by lk-1d03b9ac-7087-448d-8b51-6aa666b3bead)

```text
§ 4. De Koning kan het toepassingsgebied van deze bepaling nader bepalen bij een besluit vastgesteld na overleg in de Ministerraad.
```

### programme-act-2026 p-7112f73158e086df0f18ea08 (context by lk-1d03b9ac-7087-448d-8b51-6aa666b3bead)

```text
Art. 55. In dezelfde wet wordt een artikel 28/1 ingevoegd, luidende:
"Art. 28/1. In afwijking van artikel 22 worden de in bewaring gegeven goederen waarvan de in artikel 22, eerste lid, 1° en 2° bedoelde verjaringstermijnen op het moment van de inwerkingtreding van dit artikel zijn verstreken, onmiddellijk aan de Schatkist toegewezen.".
TITEL 3. - Maatregelen met betrekking tot de index
HOOFDSTUK 1. - Loonmatiging door tijdelijke beperking van de aanpassing van de lonen overeenkomstig een indexeringsmechanisme
```

### programme-act-2026 p-da9119f4a57261d0a5799a49 (cited by lk-1d03b9ac-7087-448d-8b51-6aa666b3bead)

```text
Art. 56. Voor de toepassing van dit hoofdstuk wordt verstaan onder:
1° referteloon: het geïndexeerd vast baremiek maandelijks basisloon of, in voorkomend geval, het geïndexeerd contractueel maandelijks basisloon uitgedrukt op voltijdse basis.
Het in het eerste lid, 1°, bedoelde referteloon wordt bepaald op basis van het geïndexeerd contractueel basisloon wanneer geen baremiek basisloon werd vastgesteld of wanneer het contractueel loon hoger is dan het baremiek basisloon.
Het in het eerste lid, 1°, bedoelde referteloon wordt voor deeltijdse werknemers bepaald door het deeltijds loon overeenkomstig de tewerkstellingsbreuk om te rekenen naar voltijdse basis.
Het in het eerste lid, 1°, bedoelde referteloon wordt voor werknemers voor wie het basisloon wordt uitgedrukt als uurloon, bepaald door het uurloon te vermenigvuldigen met de voltijdse wekelijkse arbeidsduur voor de functie, vermenigvuldigd met dertien en gedeeld door drie.
Voor werknemers van wie het basisloon wordt uitgedrukt als dagloon wordt het maandloon in een vijfdagenweek bepaald door het dagloon te vermenigvuldigen met vijfenzestig en te delen door drie.
2° tewerkstellingsbreuk: de verhouding tussen het gemiddeld aantal uren per week gedurende dewelke de werknemer geacht wordt arbeid te verrichten en het gemiddeld aantal uren per week gedurende dewelke de maatpersoon geacht wordt deze arbeid te verrichten;
3° globale werkgeversbijdrage: de som van de basiswerkgeversbijdrage bedoeld in artikel 38, § 3, eerste lid, 1°, 2° of 3°, van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers, en de loonmatigingsbijdrage bedoeld in artikel 38, § 3bis, van dezelfde wet;
4° eerste matigingsperiode: periode die aanvangt op 1 juni 2026 en eindigt op de dag waarop het in artikel 59 beoogde matigingseffect werd bereikt voor alle lonen waarop een indexeringsmechanisme van toepassing is, zoals vastgesteld door de Koning bij een besluit vastgesteld na overleg in de Ministerraad;
5° tweede matigingsperiode: periode die aanvangt op 1 januari 2028 of op de dag vastgesteld door de Koning in toepassing van artikel 60, § 7, en die eindigt op de dag waarop het in artikel 60 beoogde matigingseffect werd bereikt voor alle lonen waarop een indexeringsmechanisme van toepassing is, zoals vastgesteld door de Koning bij een besluit vastgesteld na overleg in de Ministerraad.
```

### programme-act-2026 p-385220488e8a6cbcf6a31f8f (context by lk-1d03b9ac-7087-448d-8b51-6aa666b3bead)

```text
Art. 57. § 1. De bepalingen van dit hoofdstuk zijn van toepassing op de werknemers en de werkgevers verbonden door een arbeidsovereenkomst en op de hiermee gelijkgestelde personen als bedoeld in de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en diens uitvoeringsbesluiten.
§ 2. De bepalingen van dit hoofdstuk zijn eveneens van toepassing op de in vast verband benoemde, stagedoende, contractuele en hulppersoneelsleden van de werkgevers van de publieke sector, met name:
1° de administraties en andere diensten van de federale overheid, met inbegrip van het Ministerie van Defensie, de federale politie, de rechterlijke macht, de Raad van State en het Grondwettelijk Hof;
2° de instellingen van openbaar nut en de openbare instellingen onderworpen aan het toezicht van de federale overheid;
3° de autonome overheidsbedrijven die vallen onder het toepassingsgebied van de wet van 21 maart 1991 betreffende de hervorming van sommige economische overheidsbedrijven en HR Rail;
4° de administraties en andere diensten van de Gemeenschappen en de Gewesten;
5° de instellingen van openbaar nut en de openbare instellingen onderworpen aan het toezicht van de gemeenschappen en de gewesten, de Gemeenschappelijke Gemeenschapscommissie, de Vlaamse Gemeenschapscommissie en de Franse Gemeenschapscommissie;
6° de administraties en diensten van de provincies en gemeenten, evenals de instellingen van openbaar nut en publiekrechtelijke verenigingen onderworpen aan hun toezicht of voogdij, de agglomeraties en federaties van gemeenten en van elke publiekrechtelijke rechtspersoon opgericht en ingericht door of krachtens een wet, een decreet of een ordonnantie;
7° de door de gemeenschappen of de federale overheid gesubsidieerde officiële en vrije onderwijsinrichtingen, met daarin begrepen het universitair onderwijs en de door de gemeenschappen gesubsidieerde officiële en vrije psycho-medico-sociale centra;
8° de verenigingen van openbare besturen of gemengde economie, de verenigingen zonder winstoogmerk en de instellingen van openbaar nut in wiens oprichting of beheer een overwicht van de openbare overheid aanwezig is;
9° de lokale politie;
10° de administratieve rechtscolleges ingesteld krachtens artikel 161 van de Grondwet;
11° de wetgevende vergaderingen en de diensten die ervan afhangen behoudens andersluidende wettelijke, reglementaire of statutaire bepalingen die voorzien in een meer verregaande beperking van de indexering.
§ 3. De bepalingen van dit hoofdstuk zijn eveneens van toepassing op:
1° de ministers en Staatssecretarissen behoudens andersluidende wettelijke, reglementaire of statutaire bepalingen die voorzien in een meer verregaande beperking van de indexering, de magistraten van de hoven en rechtbanken en van de Raad van State, de leden van het Rekenhof en het Grondwettelijk Hof en van de Vaste Comités van toezicht op de politie- en inlichtingendiensten;
2° de Gemeenschaps- en Gewestministers, de gewestelijke Staatssecretarissen behoudens andersluidende wettelijke, reglementaire of statutaire bepalingen die voorzien in een meer verregaande beperking van de indexering;
3° de bedienaars van erkende erediensten en de lekenraadgevers die op de begroting van een ministerieel departement zijn ingeschreven;
4° de provinciegouverneurs, de vice-gouverneur van Brabant, de leden van de bestendige deputaties, de arrondissementscommissarissen, en adjunct-arrondissementscommissarissen, de provinciale griffiers, de gewestelijke ontvangers, de burgemeesters en de schepenen, de voorzitters van de Raden voor maatschappelijk welzijn en op het geheel der mandatarissen die genieten van een wedde ten laste van de in paragraaf 2, 2°, 3°, 4° en 6° bedoelde rechtspersonen;
5° de leden van de raad van bestuur, het beheerscomité en andere beheersorganen van de in paragraaf 2, 2°, 3°, 5°, 6° en 8° bedoelde rechtspersonen;
6° de werknemers, werkgevers en hiermee gelijkgestelde personen die onder het toepassingsgebied vallen van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, voor zover zij niet reeds door de paragrafen 1 tot 3, 1° tot 5°, zijn omvat.
```

### programme-act-2026 p-b6ccf84820ed6d103e96b3a9 (cited by lk-1d03b9ac-7087-448d-8b51-6aa666b3bead)

```text
Art. 61. De in artikel 57 bedoelde werkgevers worden voor de toepassing van dit hoofdstuk geacht de wettelijke en reglementaire bepalingen, evenals de bedingen van de individuele en collectieve arbeidsovereenkomsten, waardoor baremieke en reële basislonen gekoppeld worden aan een indexmechanisme, toe te passen overeenkomstig de bepalingen van deze wet. Elk tegenstrijdig beding wordt als niet-bestaande beschouwd.
```

### programme-act-2026 p-385d25ca99d1d9232e71ebd3 (context by lk-1d03b9ac-7087-448d-8b51-6aa666b3bead)

```text
Art. 62. De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, de nadere regels en voorwaarden voor de loonmatiging bepalen.
```

### pc124-wage-scales-cao-binding-2015-04-10 p-372a1a2ae52f30f5b81e6fbd (cited by lk-1d03b9ac-7087-448d-8b51-6aa666b3bead, lk-d8a8fb64-b07e-462c-8db5-cf4247636ed1)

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
Numac : 2015012048
2015012048
```

### programme-act-2026 p-74d8ff1a3571aa807755d5f4 (context by lk-1d03b9ac-7087-448d-8b51-6aa666b3bead)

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
Dossiernummer : 2026053001
Naar boven
Naar boven
```

### programme-act-2026 p-5769e094b53bee7945bbdfe1 (cited by lk-1d03b9ac-7087-448d-8b51-6aa666b3bead)

```text
Titel
2026003986
30 MEI 2026. - Programmawet
Bron: Kanselarij van de Eerste Minister
Publicatie: 1 juni 2026
Nummer: 2026003986
bladzijde: 29687
Dossiernummer: 2026-05-30/01
Inwerkingtreding : 1 juni 2026
Erratum :Publicatie van 19 juni 2026, nummer 2026201633, bladzijde 32763 beeld van de officiële publicatie
Deze tekst heeft de volgende teksten gewijzigd:
1981001048 1991003014 1996012650 2000022052 2008202687 2011009491 1927030201 2018040362 2006022888 1969062710 2010A09589 2002021488 1967072702 2004021170 2025005578 2003012302
3 uitvoeringbesluiten
```

### programme-act-2026 p-d216b62af9b6c4206b22a63f (context by lk-1d03b9ac-7087-448d-8b51-6aa666b3bead)

```text
Inhoudstafel
TITEL 1. - Algemene bepaling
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

### pc124-worker-categories-cao-binding-2015-04-10 p-56365ba80b77603adfd856eb (context by lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0, lk-e6c17041-c675-454d-a202-c4d5122f36b8)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-643781e84eff6d4a22698310 (cited by lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0, lk-e6c17041-c675-454d-a202-c4d5122f36b8)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-11b8609f9cb61900f1cfb7d0 (context by lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0, lk-e6c17041-c675-454d-a202-c4d5122f36b8)

```text
artikel 28;
Vu la demande de la Commission paritaire de la construction; Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Sur la proposition du Ministre de l’Emploi, Op de voordracht van de Minister van Werk,
Nous avons arrêté et arrêtons : Hebben Wij besloten en besluiten Wij :
```

### pc124-worker-categories-cao-binding-2015-04-10 p-f027bc07e4321f64ce4aee15 (cited by lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0, lk-e6c17041-c675-454d-a202-c4d5122f36b8)

```text
23728 MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD
```

### pc124-worker-categories-cao-binding-2015-04-10 p-d2909e4e07183525c5114f89 (context by lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0, lk-e6c17041-c675-454d-a202-c4d5122f36b8)

```text
Art. 7. L’employeur prend à sa charge les frais liés à la carte Art. 7. De werkgever neemt de kosten op zich die verbonden zijn
personnelle pour l’utilisation du tachygraphe. Si l’ouvrier concerné aan de persoonlijke kaart voor het gebruik van de tachograaf. Indien de
quitte volontairement l’entreprise ou est licencié pour motif grave dans betrokken arbeider binnen de 5 jaar de onderneming verlaat of
les 5 ans, il doit alors rembourser une partie de ces frais à l’employeur ontslagen wordt om dringende redenen, dan dient hij een deel van deze
(proportionnellement au temps écoulé). kost (pro rata temporis) terug te betalen.
CHAPITRE VI. — Durée de validité HOOFDSTUK VI. — Geldigheidsduur
```

### pc124-worker-categories-cao-binding-2015-04-10 p-efaeb3e59ae2406a53feeb19 (context by lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0, lk-e6c17041-c675-454d-a202-c4d5122f36b8)

```text
Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage
du 12 juin 2014, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 12 juni 2014, geslo-
paritaire de la construction, relative aux catégories d’ouvriers. ten in het Paritair Comité voor het bouwbedrijf, betreffende de
arbeiderscategorieën.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-e0e0d220b057ce1e1d426af6 (cited by lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0, lk-e6c17041-c675-454d-a202-c4d5122f36b8)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-d5a322884fb004722f7e3360 (context by lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0, lk-e6c17041-c675-454d-a202-c4d5122f36b8)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-84506925f001df52996d2eb0 (context by lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0, lk-e6c17041-c675-454d-a202-c4d5122f36b8)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-24e406a644ff851ff24c1896 (cited by lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0, lk-e6c17041-c675-454d-a202-c4d5122f36b8)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-0fc211e347dba439be36ab2a (context by lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0)

```text
Art. 12. Il appartient au seul employeur d’apprécier le degré de Art. 12. Alleen de werkgever oordeelt de graad van beroepsbekwaam-
qualification professionnelle de chaque ouvrier qu’il occupe. C’est éga- heid van ieder bij hem in dienst zijnde arbeider. De werkgever bepaalt
lement l’employeur qui fixe la rémunération correspondante d’après les ook het hier- mee overeenstemmende loon op grond van de schaal der
taux du barème conventionnel. regelingslonen.
CHAPITRE IV. — Personnel subalterne de maîtrise HOOFDSTUK IV. — Lager leidinggevend personeel
```

### pc124-worker-categories-cao-binding-2015-04-10 p-4962b864d41cbe12267d8ccc (cited by lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0)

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

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-96e003066a128ab2a4de4261 (context by lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0, lk-e6c17041-c675-454d-a202-c4d5122f36b8)

```text
Art. 7bis. De opleidingskosten, verplaatsingskosten, examenkosten Art. 7bis. Les coûts de formation, de déplacement, d’examen et
en administratieve kosten van de opleidingen en de bijkomende administratifs des formations et des formations complémentaires
opleidingen van vakbekwaamheid chauffeurs (code 95), moeten gedra- d’aptitude professionnelle des chauffeurs (code 95), doivent être
gen worden door de werkgever.″. supportés par l’employeur.″.
HOOFDSTUK III. — Geldigheidsduur CHAPITRE III. — Durée de validité
```

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-627ec4fcdbb885d3c86f02c3 (cited by lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0, lk-e6c17041-c675-454d-a202-c4d5122f36b8)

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

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-9a63ae6a49cbc3c1df1ce297 (context by lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0, lk-e6c17041-c675-454d-a202-c4d5122f36b8)

```text
FILIP, Koning der Belgen, PHILIPPE, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
Gelet op de wet van 5 december 1968 betreffende de collectieve Vu la loi du 5 décembre 1968 sur les conventions collectives de travail
arbeidsovereenkomsten en de paritaire comités, inzonderheid op et les commissions paritaires, notamment l’article 28;
```

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-17104f53c206fbaf2713a53e (cited by lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0, lk-e6c17041-c675-454d-a202-c4d5122f36b8)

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

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-22999a4469bac289f2390aff (context by lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0, lk-e6c17041-c675-454d-a202-c4d5122f36b8)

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

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-ba8afcf862e55dadc8dc80f5 (context by lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0, lk-e6c17041-c675-454d-a202-c4d5122f36b8)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 30 september 2019, du 30 septembre 2019, reprise en annexe, conclue au sein de la
gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van Commission paritaire de la construction, modifiant la convention
de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de collective de travail du 12 juin 2014 relative aux catégories d’ouvriers.
arbeiderscategorieën.
33850 BELGISCH STAATSBLAD — 13.05.2020 — MONITEUR BELGE
```

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-13d771029f473ad6c454af37 (cited by lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0, lk-e6c17041-c675-454d-a202-c4d5122f36b8)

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

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-ad5c41d5de691f84b0cb7a60 (context by lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0, lk-e6c17041-c675-454d-a202-c4d5122f36b8)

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

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-a76bfce169f3edcfbba54941 (context by lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0, lk-e6c17041-c675-454d-a202-c4d5122f36b8)

```text
Art. 2. Deze collectieve arbeidsovereenkomst heeft tot doel de Art. 2. Elle a pour but de modifier la convention collective de travail
collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de du 12 juin 2014 relative aux catégories d’ouvriers (numéro d’enregis-
arbeiderscategorieën (registratienummer : 123570/CO/124) te wijzi- trement : 123570/CO/124).
gen.
HOOFDSTUK II. — Wijzigende bepaling CHAPITRE II. — Disposition modificative
```

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-97e942f67aa2d19acfc56197 (cited by lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0, lk-e6c17041-c675-454d-a202-c4d5122f36b8)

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

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-0fea81d1ee1ffa7ef86d4108 (cited by lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0, lk-e6c17041-c675-454d-a202-c4d5122f36b8)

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

### pc124-conditions-cao-2011-binding-2012-09-20-a p-2df1826967734ad49ebf559c (cited by lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0, lk-45a78abf-ab69-40f4-be77-e9fc063eab9c, lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88, lk-e6c17041-c675-454d-a202-c4d5122f36b8)

```text
Art. 34. De werkgever neemt de kosten op zich die verbonden zijn aan de persoonlijke kaart voor het gebruik van de tachograaf. Indien de betrokken arbeider binnen de 5 jaar de onderneming verlaat of ontslagen wordt om dringende redenen, dan dient hij een deel van deze kost (pro rata temporis) terug te betalen.
HOOFDSTUK XVIII. - Geldigheidsduur
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-9c80802500f02a3c75c49c3c (cited by lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0, lk-45a78abf-ab69-40f4-be77-e9fc063eab9c, lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88, lk-e6c17041-c675-454d-a202-c4d5122f36b8)

```text
Art. 35. Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2011 en vervangt de collectieve arbeidsovereenkomst van 21 juni 2007 betreffende de arbeidsvoorwaarden en de collectieve arbeidsovereenkomst van 13 oktober 2011 betreffende de arbeidsvoorwaarden, geldig van 1 januari 2009 tot 31 december 2010.
Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat ze te allen tijde kan worden aangepast aan bepalingen van andere in het Paritair Comité voor het bouwbedrijf gesloten collectieve arbeidsovereenkomsten.
Zij kan door één der partijen worden opgezegd met in achtneming van een opzeggingstermijn van zes maanden. De opzegging wordt betekend bij aangetekend schrijven, gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-68550cecf3f2c69f0b4e8c77 (context by lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0, lk-e6c17041-c675-454d-a202-c4d5122f36b8)

```text
Art. 36. In afwijking op artikel 35, 1ste lid heeft artikel 17, 3de lid van deze overeenkomst pas uitwerking nadat een koninklijk besluit in uitvoering van artikel 19 van de arbeidswet van 16 maart 1971 werd genomen op verzoek van het paritair comité.
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-bc9109a6b689bfcb9933c61f (context by lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0, lk-e6c17041-c675-454d-a202-c4d5122f36b8)

```text
339 102,00 24,5097 44,6124
340 102,00 24,5820 44,7440
341 102,00 24,6543 44,8756
342 102,00 24,7266 45,0072
343 102,00 24,7989 45,1388
344 102,00 24,8712 45,2704
345 102,00 24,9435 45,4020
346 102,00 25,0158 45,5336
347 102,00 25,0881 45,6652
348 102,00 25,1604 45,7968
349 102,00 25,2327 45,9284
350 102,00 25,3050 46,0600
* De werkelijke totale afstand per dag is het totaal aantal km dat de arbeider werkelijk per dag aflegt, dus heen en terug opgeteld (10 km is bijv. gelijk aan 5 km heen en 5 km terug).
Gezien om te worden gevoegd bij het koninklijk besluit van 20 september 2012.
De Minister van Werk,
Mevr. M. DE CONINCK
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-b7fa779292bd989a25679cc1 (cited by lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0, lk-e6c17041-c675-454d-a202-c4d5122f36b8)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2012-10-11&lg_txt=n&numac_search=2012012040 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 11 oktober 2012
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

### collective-agreements-act-1968 p-a3ad05756a53178d34f9bc2b (context by lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0, lk-e6c17041-c675-454d-a202-c4d5122f36b8)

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

### collective-agreements-act-1968 p-384076158ee5caffb9ca3388 (cited by lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0, lk-e6c17041-c675-454d-a202-c4d5122f36b8)

```text
Art. 19. De overeenkomst is bindend voor :
1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;
2. de organisaties en werkgevers die tot de overeenkomst toetreden en de werkgevers die lid van die organisaties zijn, vanaf de toetreding;
3. de werkgevers die lid worden van een gebonden organisatie, vanaf de datum van hun lidmaatschap;
4. alle werknemers van een gebonden werkgever.
```

### collective-agreements-act-1968 p-f7af872a5b2e30a00d83a99b (context by lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0, lk-e6c17041-c675-454d-a202-c4d5122f36b8)

```text
Art. 20. Wanneer een onderneming geheel of gedeeltelijk wordt overgedragen, moet de nieuwe werkgever de overeenkomst die de vroegere werkgever bond, eerbiedigen totdat zij ophoudt uitwerking te hebben.
```

### pc124-wage-scales-cao-binding-2026-09-15 p-9d4962d4f1f47897d048447e (context by lk-29ce1a3e-476f-4e7f-97f7-e1b9974304e3, lk-77bda091-5e7d-4363-8746-dedbe7612fcc)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
15 SEPTEMBER 2026. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 19 maart 2026, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de sectorale loonschalen (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-wage-scales-cao-binding-2026-09-15 p-39be859d5fa10df36c3d8d33 (cited by lk-29ce1a3e-476f-4e7f-97f7-e1b9974304e3, lk-77bda091-5e7d-4363-8746-dedbe7612fcc)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 19 maart 2026, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de sectorale loonschalen.
```

### pc124-wage-scales-cao-binding-2026-09-15 p-129446ddbf8be24ffa04c06a (cited by lk-29ce1a3e-476f-4e7f-97f7-e1b9974304e3, lk-77bda091-5e7d-4363-8746-dedbe7612fcc)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 15 september 2026.
FILIP
Van Koningswege :
De Minister van Werk,
D. CLARINVAL
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 19 maart 2026
Wijziging van de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de sectorale loonschalen (Overeenkomst geregistreerd op 7 april 2026 onder het nummer 199089/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### pc124-wage-scales-cao-binding-2026-09-15 p-e973d331f6ba81f33f3f0096 (cited by lk-29ce1a3e-476f-4e7f-97f7-e1b9974304e3)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren en op de arbeiders die zij tewerkstellen.
Onder "arbeiders" verstaat men : de arbeiders en arbeidsters tewerkgesteld krachtens een arbeidsovereenkomst voor werklieden, bedoeld in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
```

### pc124-wage-scales-cao-binding-2026-09-15 p-f2ccec3880456e06204156cf (cited by lk-29ce1a3e-476f-4e7f-97f7-e1b9974304e3, lk-77bda091-5e7d-4363-8746-dedbe7612fcc)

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
Inhoudstafel van 0 x
Zoeken
Lijst
Numac : 2026202196
Publicatie van 7 oktober 2026
2026202196
```

### pc124-wage-scales-cao-binding-2026-09-15 p-b97acb5ed674d24b62476bfe (context by lk-29ce1a3e-476f-4e7f-97f7-e1b9974304e3)

```text
Art. 2. Deze collectieve arbeidsovereenkomst heeft tot doel de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de sectorale loonschalen (registratienummer : 123027/CO/124) te wijzigen.
HOOFDSTUK II. - Wijzigende bepalingen
```

### pc124-wage-scales-cao-binding-2026-09-15 p-02d65746d8bb6bf349f2f645 (cited by lk-29ce1a3e-476f-4e7f-97f7-e1b9974304e3)

```text
Art. 3. Hoofdstuk V (Vaststelling van de lonen) van de voormelde collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de sectorale loonschalen, wordt aangevuld met een artikel 8/1, dat als volgt luidt :
"Art. 8/1. In overeenstemming met artikel I.4-11 van de Codex over het welzijn op het werk, moet het gezondheidstoezicht op de arbeiders plaatsvinden tijdens de arbeidstijd. De tijd die de arbeider hieraan besteed wordt als arbeidstijd bezoldigd en de verplaatsingskosten zijn ten laste van de werkgever.".
```

### pc124-wage-scales-cao-binding-2026-09-15 p-075400cfd85e849c087911a7 (context by lk-29ce1a3e-476f-4e7f-97f7-e1b9974304e3, lk-77bda091-5e7d-4363-8746-dedbe7612fcc)

```text
Art. 4. Artikel 10 van de voormelde collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de sectorale loonschalen wordt vervangen door de volgende bepalingen :
"Art. 10. Het minimum uurloon voor de studenten die tewerkgesteld zijn in het kader van een overeenkomst voor studenten, bedoeld bij titel VII van de wet van 3 juli 1978 op de arbeidsovereenkomsten, wordt vastgesteld op 16,000 EUR, ongeacht de periode van tewerkstelling.
Dit uurloon wordt ieder jaar per 1 juli geïndexeerd. Het nieuwe minimumloon is gelijk aan het basisbedrag vermenigvuldigd met het nieuwe indexcijfer en gedeeld door het aanvangsindexcijfer.
Voor de toepassing van het 2de lid wordt verstaan onder :
- "Basisbedrag" : het bedrag geldig op 1 april 2026;
- "Het nieuwe indexcijfer" : het gemiddelde van de viermaandelijkse gezondheidsindexcijfers voor april en mei van het jaar waarin de aanpassing gebeurt;
- "Het aanvangsindexcijfer" : 98,935 (basisjaar 2025 = 100).".
HOOFDSTUK III. - Geldigheidsduur
```

### pc124-wage-scales-cao-binding-2026-09-15 p-119270b42376ae94f319fa92 (cited by lk-29ce1a3e-476f-4e7f-97f7-e1b9974304e3, lk-77bda091-5e7d-4363-8746-dedbe7612fcc)

```text
Art. 5. Deze collectieve arbeidsovereenkomst treedt in werking op 1 april 2026.
Zij heeft dezelfde geldigheidsduur en opzegmodaliteiten als de voormelde collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de sectorale loonschalen die zij wijzigt.
Gezien om te worden gevoegd bij het koninklijk besluit van 15 september 2026.
De Minister van Werk,
D. CLARINVAL
```

### pc124-wage-scales-cao-binding-2026-09-15 p-2cff09d857b9eee8915077a1 (context by lk-29ce1a3e-476f-4e7f-97f7-e1b9974304e3, lk-77bda091-5e7d-4363-8746-dedbe7612fcc)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2026-10-07&lg_txt=N&numac_search=2026202196 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 7 oktober 2026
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

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-2070dd04b192864bc462a631 (cited by lk-361a8202-b12d-45c0-b4c0-1ef23f679c93, lk-d7dd6a88-2cb0-4543-8c8a-1cd8d18f4162, lk-eae89cc0-71cd-4a11-a804-8c60dd0de86e)

```text
Art. 2. Les employeurs sont tenus de fournir des vêtements de Art. 2. De werkgevers zijn verplicht beschermingskledij tegen regen
protection contre la pluie et le froid aux ouvriers soumis à de en koude ter beschikking te stellen van de arbeiders die aan dergelijk
semblables intempéries. Les vêtements doivent offrir la protection telle weer zijn blootgesteld. De kledij moet de bescherming geven zoals
que déterminée dans le RGPT, le codex sur le bien-être au travail et la bepaald in het ARAB, de codex over het welzijn op het werk en de
loi du 4 août 1996 sur le bien-être et ses arrêtés d’exécution welzijnswet van 4 augustus 1996 en haar uitvoeringsbesluiten.
CHAPITRE III. — Outils HOOFDSTUK III. — Gereedschap
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-87eb9dd7bed8e7ac61130178 (cited by lk-361a8202-b12d-45c0-b4c0-1ef23f679c93, lk-d7dd6a88-2cb0-4543-8c8a-1cd8d18f4162, lk-eae89cc0-71cd-4a11-a804-8c60dd0de86e)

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

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-408aba2b2bdc7d3e78f698aa (cited by lk-361a8202-b12d-45c0-b4c0-1ef23f679c93, lk-d7dd6a88-2cb0-4543-8c8a-1cd8d18f4162)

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

### pc124-conditions-cao-2011-binding-2012-09-20-a p-99259751474a5a78caf73956 (context by lk-361a8202-b12d-45c0-b4c0-1ef23f679c93, lk-d7dd6a88-2cb0-4543-8c8a-1cd8d18f4162)

```text
Art. 28. 's Nachts gepresteerde uren tussen 22 en 6 uur worden betaald tegen 125 pct. van het loon.
ln dit geval wordt er eveneens een half uur dienstonderbreking voor schafttijd toegekend, zonder loonverlies.
Voor de werken die de invloed van de getijden ondergaan (zoals werken aan dijken en golfbrekers), worden de 's ochtends tussen 6 en 7 uur en 's avonds tussen 18 en 22 uur gepresteerde uren betaald tegen 115 pct. van het loon.
Deze bepaling mag echter niet tot gevolg hebben dat het bedrag vermindert van hetgeen de werkgever tot hiertoe in het kader van de beschikkingen eigen aan de onderneming, toekende.
HOOFDSTUK XIV. - Gereedschap
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-afe74e8e30f4004fb79b57a3 (cited by lk-361a8202-b12d-45c0-b4c0-1ef23f679c93, lk-d7dd6a88-2cb0-4543-8c8a-1cd8d18f4162)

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

### pc124-conditions-cao-2011-binding-2012-09-20-a p-638e29f8862107375ff24e08 (context by lk-361a8202-b12d-45c0-b4c0-1ef23f679c93, lk-d7dd6a88-2cb0-4543-8c8a-1cd8d18f4162)

```text
Art. 30. § 1. De verplaatsingen die de arbeiders moeten doen tussen hun woonplaats en de sociale zetel of de plaats van tewerkstelling dienen te gebeuren op eigen kracht uitgezonderd indien de werkgever voor deze verplaatsingen een voertuig ter beschikking stelt.
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-92a00f778fd0a8e5a16bcb0a (context by lk-45a78abf-ab69-40f4-be77-e9fc063eab9c)

```text
Art. 6. Les frais liés à la sélection et à la surveillance médicale des Art. 6. De kosten die verbonden zijn aan de geneeskundige schifting
conducteurs de véhicules à moteur, tel qu’instauré par l’arrêté royal en het geneeskundig toezicht op de bestuurders van motorvoertuigen,
du 23 mars 1998 (Moniteur belge du 30 avril 1998), sont pris en charge ingesteld door het koninklijk besluit van 23 maart 1998 (Belgisch
par l’employeur. Le coût administratif est remboursé par le travailleur Staatsblad van 30 april 1998), worden gedragen door de werkgever. De
s’il quitte volontairement l’entreprise ou est licencié pour motif grave administratieve kost wordt terugbetaald door de werknemer, indien hij
dans l’année d’obtention du permis. de onderneming vrijwillig verlaat of ontslagen wordt omwille van
dringende reden binnen het jaar van het bekomen van het bewijs.
23728 MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD
```

### pc124-cao-2026-03-19-wage-scales p-88cb85192d6c6d462b3ebea6 (cited by lk-77bda091-5e7d-4363-8746-dedbe7612fcc)

```text
Neerlegging-Dépôt: 25/03/2026
Regist. -Enregistr.: 07/04/2026
W: 199089/CO/124
PARITAIR COMITE VOOR HET COMMISSION PARITAIRE DE LA
BOUWBEDRUF CONSTRUCTION
CoUectieve arbeidsovereenkomst Convention collective de travail
van 19 maart 2026 du 19 mars 2026
Wijziging van de cao van 12 [uni Modification de la CCT du
2014 betreffende de sectoraLe 12juin 2014 relative aux barèmes
LoonschaLen des salaires sectoriels
Hoofdstul< 1 - Toepassingsgebied Chapitre T" - Champ d'application
Artil<el 1. Deze collectieve arbeidsovereen- Article 1er• La présente convention collective de
komst is van toepassing op de werkgevers van travail s'applique aux employeurs des
de ondernemingen die ressorteren onder het entreprises ressortissant à la Commission
Paritair Comité voor het Bouwbedrijf en op de paritaire de la Construction et aux ouvriers qu'ils
arbeiders die zij tewerkstellen. occupent.
Onder "arbeiders" verstaat men, de arbeiders en On entend par "ouvriers", les ouvriers et les
arbeidsters tewerkgesteld krachtens een ouvrières occupés en vertu d'un contrat de
arbeidsovereenkomst voor werldieden, bedoeld travail d'ouvrier, visé à l'article 2 de la loi du 3
in artikel2 van de wet van 3 juli 1978 betreffende juillet 1978 relative aux contrats de travail.
```

### pc124-cao-2026-03-19-wage-scales p-079976db765c7d8375289568 (cited by lk-77bda091-5e7d-4363-8746-dedbe7612fcc)

```text
de arbeidsovereenkomsten.
Artil<el 2. Deze collectieve arbeidsovereen- Article 2. La présente convention collective de
komst heeft tot doel de collectieve arbeids- travail a pour but de modifier la convention
overeenkomst van 12 juni 2014 betreffende de collective de travail du 12 juin 2014 relative aux
sectorale loonschalen (registratienummer: barèmes des salaires sectoriels (numéro
123027/CO/124) te wijzigen. d'enregistrement: 123027/CO/124).
Hoofdstul< 2 - Wijzigende bepalingen Chapitre 2 - Dispositions modificatives
Artil<eL 3. Hoofdstuk 5 (Vaststelling van de Article 3. Le chapitre 5 (Fixation des salaires) de
lonen) van de voormelde collectieve arbeids- la convention collective de travail précitée du 12
overeenkomst van 12 juni 2014 betreffende de juin 2014 relative aux barèmes des salaires
sectorale loonschalen, wordt aangevuld met sectorielles, est complété par un article 8/1,
een artikel8/1, dat als volgt luidt: rédigé comme suit:
"Artikel8/1. In overeenstemming met artikell.4- "Article 8/1. Conformément à l'article 1.4-11 du
11 van de Codex over het welzijn op het werk, Code du bien-être au travail, la surveillance de la
moet het gezondheidstoezicht op de arbeiders santé des ouvriers doit avoir lieu pendant les
plaatsvinden tijdens de arbeidstijd. De tijd die de heures de travail. Le temps que l'ouvrier y
arbeider hieraan besteed wordt als arbeidstijd consacre est rémunéré comme temps de travail
bezoldigd en de verplaatsingskosten zijn ten et les frais de déplacement sont à charge de
laste van de werkgever." l'employeur."
Secotrale loonschalen - cao -19/03/2026 - CCT- Barèmes des salaires sectoriels - 1
```

### pc124-cao-2026-03-19-wage-scales p-1f48dd69719f144b2775c294 (context by lk-77bda091-5e7d-4363-8746-dedbe7612fcc)

```text
Artlkel 4. Artil<el 10 van de voormelde Article 4. L'article 10 de la convention collective
collectieve arbeidsovereenl<omst van de travail précitée du 12 juin 2014 relative aux
12 juni 2014 betreffende de sectorale barèmes des salaires sectoriels est remplacé
loonschalen wordt vervangen door de volgende par les dispositions suivantes:
bepalingen:
"Artikel 1O. Het minimum uurloon voor de "Article 10. Le salaire horaire minimum des
studenten die tewerl<gesteld zijn in het I<adervan étudiants mis au travail dans le cadre d'un
een overeenl<omst voor studenten, bedoeld bij contrat d'occupation d'étudiants, visé au titre VII
titel VII van de wet 3 juli 1978 op de de la loi du 3 juillet 1978 relative aux contrats de
arbeidsovereenl<omsten, wordt vastgesteld op travail, est fixé à 16,000 euros, quelle que soit
16,000 euro, ongeacht de periode van leur période d'occupation."
tewerl<stelling."
Dit uurloon wordt ieder jaar per 1 juli Ce salaire horaire est indexé au l' juillet de
geïndexeerd. Het nieuwe minimumloon is gelijk chaque année. Le nouveau salaire minimum est
aan het basisbedrag vermenigvuldigd met het égal au montant de base, multiplié par le nouvel
nieuwe indexcijfer en gedeeld door het indice et divisé par l'indice de départ.
aanvangsindexcijfe r.
Voor de toepassing van het 2de lid wordt verstaan Pour l'application de l'alinéa 2, il faut entendre
onder: par:
Basisbedrag: het bedrag geldig op 1 april Montant de base: le montant en vigueur au
```

### pc124-cao-2026-03-19-wage-scales p-f88a903671b318cb5bebb6b6 (cited by lk-77bda091-5e7d-4363-8746-dedbe7612fcc)

```text
2026; 1er avril 2026 ;
Het nieuwe indexcijfer: het gemiddelde van Le nouvel indice: la moyenne des indices
de viermaandelijl<se gezondheidsindex- santés quadrimestriels des mois d'avril et
cijfers voor april en mei van het jaar waarin mai de l'année au cours de laquelle
de aanpassing gebeurt; l'adaptation a lieu;
Het aanvangsindexcijfer: 98,935 (basisjaar L'indice de départ: 98,935 (année de base
2025 = 100)." 2025 = 100)."
Hoofdstul< 3 - Geldigheidsduur Chapitre 3 - Durée de validité
Artlkel 5. Deze collectieve arbeidsovereen- Article 5. La présente convention collective de
I<omsttreedt in werl<ing op 1 apri12026. travail entre en vigueur le 1er avril 2026.
Zij heeft dezelfde geldigheidsduur en Sa durée de validité et ses modalités de
opzegmodaliteiten ats de voormelde collectieve dénonciation sont identiques à celles de la
arbeidsovereenl<omst van 12 juni 2014 convention collective de travail précitée du
betreffende de sectorale loonschalen die zij 12 juin 2014 relative aux barèmes des salaires
wijzigt. sectoriels qu'elle modifie.
Secotrale loonschalen - cao - 19/03/2026 - CCT- Barèmes des salaires sectoriels - 2
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-b0568dcc185d4c86a3d400bb (context by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88)

```text
Art. 2. Onverminderd de bevoegdheid van de andere paritaire comités, zijn de arbeidsvoorwaarden bepaald in deze collectieve arbeidsovereenkomst ook van toepassing op de arbeiders in dienst van gedeelten van ondernemingen, zoals bedoeld in artikel 1, die werken uitvoeren die niet gerekend worden tot het bouwbedrijf, maar die in wezen bijdragen tot de verwezenlijking van de hoofdbedrijvigheid van die ondernemingen.
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-948013620fc8ef188e242203 (cited by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88)

```text
Art. 3. Een aanvullende overeenkomst regelt bepaalde arbeidsvoorwaarden van de aan boord van het baggermaterieel tewerkgestelde arbeiders, alsmede van de arbeiders die na het aanleggen van de dijken op het stort zijn tewerkgesteld, met uitzondering van diegenen die tewerkgesteld zijn aan de voorbereiding van het stort en aan het ophogen van de dijken.
Een andere aanvullende overeenkomst regelt bepaalde arbeidsvoorwaarden van de arbeiders tewerkgesteld in de betoncentrales die stortklaar beton produceren en leveren aan derden.
Voor de bij deze aanvullende overeenkomsten niet beoogde gevallen, geldt de huidige collectieve arbeidsovereenkomst.
HOOFDSTUK II. - Lonen, basisschalen
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-9bf0845b30ceb160c39d9220 (context by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88)

```text
Art. 4. De minimumlonen van de arbeiders tewerkgesteld in de ondernemingen bedoeld in artikel 1, zijn per 1 januari 2011 als volgt vastgesteld :
Categorie I 12,429 EUR Catégorie I 12,429 EUR
Categorie I A 13,049 EUR Catégorie I A 13,049 EUR
Categorie II 13,249 EUR Catégorie II 13,249 EUR
Categorie II A 13,911 EUR Catégorie II A 13,911 EUR
Categorie III 14,090 EUR Catégorie III 14,090 EUR
Categorie IV 14,958 EUR Catégorie IV 14,958 EUR
De minimumlonen en de effectieve lonen wordt met 0,3 pct. verhoogd op 1 januari 2012.
De samenloop op 1 januari 2012 van de kwartaalaanpassing ten gevolge van de koppeling van de minimumlonen aan het gezondheidsindexcijfer en de conventionele verhoging wordt als volgt geregeld :
- de kwartaalaanpassing ten gevolge van de koppeling van de minimumlonen aan het gezondheidsindexcijfer wordt berekend op de minimumlonen voor het 4e kwartaal 2011 (conform artikel 14 van deze collectieve arbeidsovereenkomst);
- de conventionele verhoging wordt berekend op de lonen geldig op 31 december 2011;
- de totale verhoging op 1 januari 2012 is gelijk aan de som van het resultaat van de beide berekeningen.
HOOFDSTUK III. - Categorieën van arbeiders : definities
```

### pc124-dredging-binding-royal-decree-2014-02-21 p-3c723680a539f7f1bf3f34d1 (context by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88, lk-cdf16042-0bae-485c-9609-f7a238c273ed)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
21 FEBRUARI 2014. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 13 juni 2013, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de vaststelling van specifieke bepalingen met betrekking tot de tewerkstelling van arbeiders in de ondernemingen waarvan de gewone activiteit bestaat in het uitvoeren van baggerwerken (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-dredging-binding-royal-decree-2014-02-21 p-2109e81955699d9c951b60e1 (cited by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88, lk-cdf16042-0bae-485c-9609-f7a238c273ed)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 13 juni 2013, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de vaststelling van specifieke bepalingen met betrekking tot de tewerkstelling van arbeiders in de ondernemingen waarvan de gewone activiteit bestaat in het uitvoeren van baggerwerken.
```

### pc124-dredging-binding-royal-decree-2014-02-21 p-51baf6717d5dbd4c165b16f4 (cited by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88, lk-cdf16042-0bae-485c-9609-f7a238c273ed)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 21 februari 2014.
FILIP
Van Koningswege :
De Minister van Werk,
Mevr. M. DE CONINCK
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 13 juni 2013
Vaststelling van specifieke bepalingen met betrekking tot de tewerkstelling van arbeiders in de ondernemingen waarvan de gewone activiteit bestaat in het uitvoeren van baggerwerken (Overeenkomst geregistreerd op 10 juli 2013 onder het nummer 116029/CO/124)
```

### pc124-dredging-binding-royal-decree-2014-02-21 p-529eb1e5026491ad1fa4269b (cited by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88, lk-cdf16042-0bae-485c-9609-f7a238c273ed)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers en de arbeiders van de ondernemingen, behorend tot het Paritair Comité voor het bouwbedrijf, waarvan de gewone activiteit bestaat in het uitvoeren van baggerwerken.
HOOFDSTUK I. - Minimumleeftijd
```

### pc124-dredging-binding-royal-decree-2014-02-21 p-4f766f064a00ed0a02fd4ad1 (cited by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88, lk-cdf16042-0bae-485c-9609-f7a238c273ed)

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
Inhoudstafel van 5 augustus 2014
Numac : 2014012000
2014012000
```

### pc124-dredging-binding-royal-decree-2014-02-21 p-b906e9b405fd296b0b473222 (context by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88, lk-cdf16042-0bae-485c-9609-f7a238c273ed)

```text
Art. 2. Jeugdige arbeiders beneden 16 jaar mogen niet aan boord van baggermaterieel tewerkgesteld worden.
HOOFDSTUK II. - Loon- en arbeidsvoorwaarden
```

### pc124-dredging-binding-royal-decree-2014-02-21 p-835b2c9ad791b50810309f9d (context by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88, lk-cdf16042-0bae-485c-9609-f7a238c273ed)

```text
Art. 22. Alle voornoemde bepalingen doen geen afbreuk aan de algemeen reeds van toepassing zijnde wetgeving en vigerende bepalingen ter zake.
HOOFDSTUK V. - Inwerkingtreding
```

### pc124-dredging-binding-royal-decree-2014-02-21 p-83d69724943f608b0c938a41 (cited by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88, lk-cdf16042-0bae-485c-9609-f7a238c273ed)

```text
Art. 23. Deze collectieve arbeidsovereenkomst treedt in werking op 1 augustus 2013.
Zij vervangt de collectieve arbeidsovereenkomst van 10 januari 2013 tot vaststelling van specifieke bepalingen met betrekking tot de tewerkstelling van arbeiders in de ondernemingen waarvan de gewone activiteit bestaat in het uitvoeren van baggerwerken (registratienummer : 113954/CO/124).
Deze collectieve arbeidsovereenkomst wordt gesloten voor onbepaalde duur, met dien verstande dat ze te allen tijde kan worden aangepast aan bepalingen van andere in het Paritair Comité voor het bouwbedrijf gesloten collectieve arbeidsovereenkomsten.
Zij kan door één der partijen worden opgezegd met in achtneming van een opzeggingstermijn van zes maanden. De opzegging wordt betekend bij aangetekend schrijven, gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
Gezien om te worden gevoegd bij het koninklijk besluit van 21 februari 2014.
De Minister van Werk,
Mevr. M. DE CONINCK
```

### pc124-dredging-binding-royal-decree-2014-02-21 p-732a35d0ce4bc3572b452ca1 (context by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88, lk-cdf16042-0bae-485c-9609-f7a238c273ed)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2014-08-05&lg_txt=n&numac_search=2014012000 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 5 augustus 2014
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

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-666ea0bd8932b84f56b5ad24 (context by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88, lk-cdf16042-0bae-485c-9609-f7a238c273ed)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 26 juni 2006, geslo- du 26 juin 2006, reprise en annexe, conclue au sein de la Commission
ten in het Paritair Comité voor het bouwbedrijf, tot uitwerking van paritaire de la construction, concernant la mise en œuvre de nouveaux
nieuwe arbeidsregelingen voor bepaalde ondernemingen die ressorte- régimes de travail dans certaines entreprises ressortissant à la Commis-
ren onder het Paritair Comité voor het bouwbedrijf. sion paritaire de la construction.
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-1704ad5484a9f18c80b6c444 (cited by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88, lk-cdf16042-0bae-485c-9609-f7a238c273ed)

```text
Art. 2. Onze Minister van Werk is belast met de uitvoering van dit Art. 2. Notre Ministre de l’Emploi est chargée de l’exécution du
besluit. présent arrêté.
Gegeven te Brussel, 18 mei 2008. Donné à Bruxelles, le 18 mai 2008.
ALBERT ALBERT
Van Koningswege : Par le Roi :
De Vice-Eerste Minister La Vice-Première Ministre
en Minister van Werk en Gelijke Kansen, et Ministre de l’Emploi et de l’Egalité des Chances,
Mevr. J. MILQUET Mme J. MILQUET
Nota Note
(1) Verwijzing naar het Belgisch Staatsblad : (1) Référence au Moniteur belge :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969. Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
Bijlage Annexe
Paritair Comité voor het bouwbedrijf Commission paritaire de la construction
Collectieve arbeidsovereenkomst van 26 juni 2006 Convention collective de travail du 26 juin 2006
Uitwerking van nieuwe arbeidsregelingen voor bepaalde ondernemin- Mise en œuvre de nouveaux régimes de travail dans certaines
gen die ressorteren onder het Paritair Comité voor het bouwbedrijf entreprises ressortissant à la Commission paritaire de la construc-
(Overeenkomst geregistreerd op 19 juli 2007 onder het num- tion (Convention enregistrée le 19 juillet 2007 sous le
mer 80435/CO/124) numéro 80435/CO/124)
HOOFDSTUK I. — Toepassingsgebied CHAPITRE Ier. — Champ d’application
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-7106f84ffa33bb2975393248 (cited by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88, lk-cdf16042-0bae-485c-9609-f7a238c273ed)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst, is van toepassing Article 1er. La présente convention collective de travail est applica-
op : ble :
1° de arbeiders en arbeidsters tewerkgesteld door de ondernemingen 1° aux ouvriers et ouvrières occupés dans les entreprises qui
die stortklaar beton produceren en/of leveren; produisent et/ou fournissent du béton prêt à l’emploi;
2° de werkgevers die de arbeiders en arbeidsters bedoeld onder 1° 2° aux employeurs qui occupent des ouvriers et ouvrières visés au 1°.
tewerkstellen.
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-e6ec5df21883f33f8b677d52 (cited by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88)

```text
35496 BELGISCH STAATSBLAD — 03.07.2008 − Ed. 4 — MONITEUR BELGE
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-7e4aa98d8a98db856e7a15cd (context by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88)

```text
Art. 3. Deze collectieve arbeidsovereenkomst wordt gesloten voor Art. 3. La présente convention collective de travail est conclue pour
een bepaalde duur. Ze treedt in werking op 1 juni 2007 en houdt op van une durée déterminée. Elle entre en vigueur le 1er juin 2007 et expire le
kracht te zijn op 31 december 2008. 31 décembre 2008.
De ondertekenende partijen gaan de verbintenis aan om tegen Les parties signataires s’engagent à transformer ce barème en un
uiterlijk 1 januari 2009 dit barema te wijzigen in een anciënniteitbarema. barème d’ancienneté pour le 1er janvier 2009 au plus tard. Ils souhaitent
De motivering berust bij het feit dat zij een ander regime voor de en effet instaurer un autre régime pour le travail à temps partiel des
deeltijdse arbeid voor leerplichtigen wensen in te voeren. jeunes en obligation scolaire.
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 19 mars 2008.
19 maart 2008.
De Minister van Werk, Le Ministre de l’Emploi,
J. PIETTE J. PIETTE
*
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
N. 2008 — 2200 [C − 2008/12612] F. 2008 — 2200 [C − 2008/12612]
18 MEI 2008. — Koninklijk besluit waarbij algemeen verbindend 18 MAI 2008. — Arrêté royal rendant obligatoire la convention
wordt verklaard de collectieve arbeidsovereenkomst van 26 juni 2006, collective de travail du 26 juin 2006, conclue au sein de la
gesloten in het Paritair Comité voor het bouwbedrijf, tot uitwer- Commission paritaire de la construction, concernant la mise en
king van nieuwe arbeidsregelingen voor bepaalde ondernemingen œuvre de nouveaux régimes de travail dans certaines entreprises
die ressorteren onder het Paritair Comité voor het bouwbedrijf (1) ressortissant à la Commission paritaire de la construction (1)
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-fe7a0fca80c7dcf63e80acee (context by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88)

```text
Art. 2. Deze collectieve arbeidsovereenkomst heeft tot doel nieuwe Art. 2. La présente convention collective de travail a pour objet la
arbeidsregelingen in te voeren in de ondernemingen bedoeld in mise en œuvre de nouveaux régimes de travail dans les entreprises
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-b6a8003232284f9638d4c1f6 (context by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88)

```text
Art. 16. Bestaande akkoorden gesloten op het niveau van de Art. 16. Les accords d’entreprise existants qui comportent au moins
ondernemingen die globaal ten minste gelijkwaardige bepalingen globalement des dispositions équivalentes à celles de la présente
bevatten als deze geregeld door deze overeenkomst, worden door deze convention collective de travail ne sont pas modifiés par la présente
overeenkomst niet gewijzigd. De geldigheidsduur van deze overeen- convention. La durée de validité de ces accords d’entreprise peut être
komsten kan verlengd worden tijdens de geldigheidsduur zoals prolongée pendant la période de validité définie à l’article 17.
bepaald in artikel 17.
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-a93bbef6228a10cf6903ad8f (cited by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88)

```text
Art. 17. Deze collectieve arbeidsovereenkomst wordt gesloten voor Art. 17. La présente convention est conclue pour une durée
een onbepaalde tijd. Zij treedt in werking op 1 juli 2006. Zij kan worden indéterminée. Elle entre en vigueur le 1er juillet 2006. Elle peut être
opgezegd door één der partijen met een opzegtermijn van zes maanden dénoncée par chacune des parties moyennant un préavis de six mois
betekend bij een ter post aangetekende brief gericht aan de voorzitter notifié par lettre recommandée à la poste adressée au président de la
van het Paritair Comité voor het bouwbedrijf. Commission paritaire de la construction.
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-d7cddc7fb9cd4e9e696565c1 (context by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88)

```text
Art. 18. Het Paritair Comité voor het bouwbedrijf zal de toepassing Art. 18. La Commission paritaire de la construction effectuera une
van deze collectieve arbeidsovereenkomst evalueren op aanvraag van évaluation de l’application de cette convention collective de travail à la
de meeste gerede partij. demande de la partie la plus diligente.
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 18 mai 2008.
18 mei 2008.
ALBERT ALBERT
Van Koningswege : Par le Roi :
De Vice-Eerste Minister La Vice-Première Ministre
en Minister van Werk en Gelijke Kansen, et Ministre de l’Emploi et de l’Egalité des Chances,
Mevr. J. MILQUET Mme J. MILQUET
*
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
N. 2008 — 2201 [C − 2008/12543] F. 2008 — 2201 [C − 2008/12543]
18 MEI 2008. — Koninklijk besluit waarbij algemeen verbindend 18 MAI 2008. — Arrêté royal rendant obligatoire la convention
wordt verklaard de collectieve arbeidsovereenkomst van 13 sep- collective de travail du 13 septembre 2007, conclue au sein de la
tember 2007, gesloten in het Paritair Comité voor het bouwbedrijf, Commission paritaire de la construction, modifiant la convention
tot wijziging van de collectieve arbeidsovereenkomst van 16 novem- collective de travail du 16 novembre 2006 instaurant un ″Fonds de
ber 2006 tot oprichting van een ″Fonds voor bestaanszekerheid sécurité d’existence pour les pensions complémentaires des ouvriers
voor de aanvullende pensioenen van de werklieden uit het de la construction″ (1)
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-2370a287d063c54bcc66f9da (context by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 8 oktober 2009, du 8 octobre 2009, reprise en annexe, conclue au sein de la Commission
gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de paritaire de la construction, relative à la modification de la convention
wijziging van de collectieve arbeidsovereenkomst van 22 juni 2006 collective de travail du 22 juin 2006 relative à la mise en œuvre de
betreffende de uitwerking van nieuwe arbeidsregelingen voor bepaalde nouveaux régimes de travail dans certaines entreprises ressortissant à
ondernemingen die ressorteren onder het Paritair Comité voor het la Commission paritaire de la construction.
bouwbedrijf.
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-5a701f8e812e1ea890d1b5ef (cited by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88)

```text
Art. 2. De Minister bevoegd voor Werk is belast met de uitvoering Art. 2. Le Ministre qui a l’Emploi dans ses attributions est chargé
van dit besluit. de l’exécution du présent arrêté.
Gegeven te Brussel, 13 juni 2010. Donné à Bruxelles, le 13 juin 2010.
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
Collectieve arbeidsovereenkomst van 8 oktober 2009 Convention collective de travail du 8 octobre 2009
Wijziging van de collectieve arbeidsovereenkomst van 22 juni 2006 Modification de la convention collective de travail du 22 juin 2006
betreffende de uitwerking van nieuwe arbeidsregelingen voor relative à la mise en œuvre de nouveaux régimes de travail dans
bepaalde ondernemingen die ressorteren onder het Paritair Comité certaines entreprises ressortissant à la Commission paritaire de la
voor het bouwbedrijf (Overeenkomst geregistreerd op 10 decem- construction (Convention enregistrée le 10 décembre 2009 sous le
ber 2009 onder het nummer 96323/CO/124) numéro 96323/CO/124)
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-0e937fb4b3b1387dc9f25c84 (context by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88)

```text
HOOFDSTUK I. — Toepassingsgebied CHAPITRE Ier. — Champ d’application
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-4b770df28f2cecafbb0ed788 (cited by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88)

```text
54222 BELGISCH STAATSBLAD — 20.08.2010 − Ed. 3 — MONITEUR BELGE
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
N. 2010 — 2883 [2010/202919] F. 2010 — 2883 [2010/202919]
13 JUNI 2010. — Koninklijk besluit waarbij algemeen verbindend 13 JUIN 2010. — Arrêté royal rendant obligatoire la convention
wordt verklaard de collectieve arbeidsovereenkomst van 8 okto- collective de travail du 8 octobre 2009, conclue au sein de la
ber 2009, gesloten in het Paritair Comité voor het bouwbedrijf, Commission paritaire de la construction, relative à la modification
betreffende de wijziging van de collectieve arbeidsovereenkomst de la convention collective de travail du 22 juin 2006 relative à la
van 22 juni 2006 betreffende de uitwerking van nieuwe arbeids- mise en œuvre de nouveaux régimes de travail dans certaines
regelingen voor bepaalde ondernemingen die ressorteren onder entreprises ressortissant à la Commission paritaire de la construc-
het Paritair Comité voor het bouwbedrijf (1) tion (1)
ALBERT II, Koning der Belgen, ALBERT II, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
Gelet op de wet van 5 december 1968 betreffende de collectieve Vu la loi du 5 décembre 1968 sur les conventions collectives de travail
arbeidsovereenkomsten en de paritaire comités, inzonderheid op et les commissions paritaires, notamment l’article 28;
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-c4c4a49c2fcce1687a6241e7 (context by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88)

```text
artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf; Vu la demande de la Commission paritaire de la construction;
Op de voordracht van de Minister van Werk, Sur la proposition de la Ministre de l’Emploi,
Hebben Wij besloten en besluiten Wij : Nous avons arrêté et arrêtons :
```

### pc124-cao-2026-03-19-ready-mixed-amendment p-68f439d28bc7cbd10352b8cb (cited by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88)

```text
Neerlegging-Dépôt: 25/03/2026
Regist.-Enregistr.: 07/04/2026
W: 199091/(0/124
PARITAIR COMITE VOOR HET COMMISSION PARITAIRE DE LA
BOUWBEDRIJF CONSTRUCTION
Collectieve arbeidsovereenkomst Convention collective de travail
van 19 maart 2026 du 19 mars 2026
Wijziging van de coUectieve Modification de la convention
arbeidsovereenkomst van 22 juni collective de travail du 22 juin 2006
2006 tot uitwerking van nieuwe relative à la mise en œuvre de
arbeidsregetingen voor bepaaLde nouveaux régimes de travail dans
ondernemingen die ressorteren certaines entreprises
onder het Paritair Comité voor het ressortissant à la Commission
Bouwbedrijf paritaire de la Construction
Hoofdstul< 1 - Toepassingsgebied Chapitre 1er - Champ d'application
Artil<el 1. Deze collectieve arbeidsovereen- Article 1er. Cette convention collective de
komst, is van toepassing op: travail est applicable:
1° de arbeiders en arbeidsters tewerkgesteld 1° aux ouvriers et ouvrières occupés dans les
door de ondernemingen die stortklaar beton entreprises qui produisent et/ou fournissent du
produceren en/of leveren; béton prêt à l'emploi;
```

### pc124-cao-2026-03-19-ready-mixed-amendment p-fd76cd7cb0360c900aedb733 (context by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88)

```text
2° de werkgevers die de arbeiders en 2° aux employeurs qui occupent des ouvriers et
arbeidsters bedoeld onder 1° tewerkstellen. ouvrières visés au 1°.
Artil<el 2. Deze collectieve arbeidsovereen- Article 2. Cette convention collective de travail
komst heeft tot doel de collectieve arbeids- a pour objet de modifier la convention
overeenkomst van 22 juni 2006 tot uitwerking collective de travail du 22 juin 2006 relative à la
van nieuwe arbeidsregelingen in de onder- mise en œuvre de nouveaux régimes de travail
nemingen bedoeld in artikel 1 (registratie- dans les entreprises visées à l'article 1er (n°
nummer 80435/CO/124) zoals reeds gewijzigd d'enregistrement 80435/CO/124), telle que
door de collectieve arbeidsovereenl<omst van déjà modifiée par la convention collective de
s oktober 2009 (registratienummer 96323/ travail du 8 octobre 2009 (n" d'enregistrement
CO/124) te wijzigen. 96323/CO/124).
Zij is gesloten in uitvoering van de bepalingen Elle est conclue en exécution des dispositions
van de wet van 17 maart 1987 en de collectieve de la loi du 17 mars 1987 et de la convention
arbeidsovereenkomst nr. 42 van 2 juni 1987 collective de travail n° 42 du 2 juin 1987
betreffende de invoering van nieuwe relatives à l'instauration de nouveaux régimes
arbeidsregelingen in de ondernemingen. de travail dans les entreprises.
Nieuwe arbeidsregelingen betoncentrales - CAO - 19/03/2026 - CCT - Nouveaux régimes de travail centrales à béton - 1
Hoofdstul< 2 - Wijzigende bepalingen Chapitre 2 - Dispositions modificatives
Artlkel 3. Vanaf 1 april 2026 worden de Article3.Apartirdu 1eravril2026, les montants
bedragen bepaald in artil<el 11 van de définis à l'article 11 de la convention collective
```

### pc124-cao-2026-03-19-ready-mixed-amendment p-a8b019ec8bb31274bada1a60 (cited by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88)

```text
bovengenoemde collectieve arbeidsovereen- de travail du 22 juin 2006 précitée sont
I<omst van 22 juni 2006 verhoogd met € 0,50. augmentés de 0,50 €. A cette fin, l'article 11 est
Daartoe wordt artil<el 11 vervangen door de remplacé par la disposition suivante:
volgende bepaling:
"Artikel11. Een maaltijdvergoeding van € 6,00 "Article 11. Une indemnité de repas d'un
wordt uitbetaald tell<ens de arbeidstijd montant de 6,00 € est accordée lorsque le
gecumuleerd met de beschil<baarheidstijd de 9 temps de travail cumulé au temps de
uur overschrijdt, rusttijden niet inbegrepen. disponibilité dépasse 9 heures par jour, non
compris les temps de repos.
Een bijl<omende maaltijdvergoeding van € 3,25 Une indemnité complémentaire de repas d'un
wordt uitbetaald, indien de arbeidstijd montant de 3,25 € est accordée lorsque le
gecumuleerd met de beschil<baarheidstijd de temps de travail cumulé au temps de
11 uur overschrijdt." disponibilité dépasse 11 heures par jour."
```

### pc124-cao-2026-03-19-ready-mixed-amendment p-aa493a0d36f8041619027106 (cited by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88)

```text
Artikel 4. Vanaf 1 april 2027 worden de Article 4. A partir du 1er avril 2027, les montants
bedragen bepaald in artil<el 11 van de définis à l'article 11 de la CCT du 22 juin 2006
bovengenoemde cao van 22 juni 2006 verhoogd précitée sont augmentés de 0,50 €. A cette fin,
met € 0,50. Daartoe wordt artil<el 11 vervangen l'article 11 est remplacé par la disposition
door de volgende bepaling: suivante:
"Artikel11. Een maaltijdvergoeding van € 6,50 "Article 11. Une indemnité de repas d'un
wordt uitbetaald tell<ens de arbeidstijd montant de 6,50 € est accordée lorsque le
gecumuleerd met de beschil<baarheidstijd de 9 temps de travail cumulé au temps de
uur overschrijdt, rusttijden niet inbegrepen. disponibilité dépasse 9 heures par jour, non
compris les temps de repos.
Een bijl<omende maaltijdvergoeding van € 3,75 Une indemnité complémentaire de repas d'un
wordt uitbetaald, indien de arbeidstijd montant de 3,75 € est accordée lorsque le
gecumuleerd met de beschil<baarheidstijd de temps de travail cumulé au temps de
11 uur overschrijdt." disponibilité dépasse 11 heures par jour."
Hootdstuk 3 - Slotbepalingen Chapitre 3 - Dispositions finales
```

### pc124-cao-2026-03-19-ready-mixed-amendment p-7992372b030b85a5940e165f (cited by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88)

```text
Artikel 5. Deze collectieve arbeidsovereen- Article 5. Cette convention collective de travail
I<omsttreedt in werl<ing op 1 april2026. Zij heeft entre en vigueur le 1er avril 2026. Elle a une
dezelfde geldigheidsduur en dezelfde durée identique et des modalités de préavis
opzeggingsmodaliteiten als de collectieve identiques à la convention collective de travail
arbeidsovereenl<omst die zij wijzigt. qu'elle modifie.
ln afwijl<ing op het vorige lid treedt artil<el4 van Par dérogation à l'alinéa précédent, l'article 4
deze collectieve arbeidsovereenl<omst in de cette convention collective de travail entre
werl<ing op 1 april2027. en vigueur le 1er avril 2027.
Nieuwe arbeidsregelingen betoncentrales - CAO - 19/03/2026 CCT - Nouveaux régimes de travail centrales à béton - 2
```

### pc124-wage-scales-cao-binding-2015-04-10 p-af16c06ac84c0dffaf60f039 (context by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88, lk-cdf16042-0bae-485c-9609-f7a238c273ed)

```text
Art. 2. Onverminderd de bevoegdheid van de andere paritaire comités, zijn de arbeidsvoorwaarden bepaald in deze collectieve arbeidsovereenkomst ook van toepassing op de arbeiders in dienst van gedeelten van ondernemingen, zoals bedoeld in artikel 1, die werken uitvoeren die niet gerekend worden tot het bouwbedrijf, maar die in wezen bijdragen tot de verwezenlijking van de hoofdbedrijvigheid van die ondernemingen.
```

### pc124-wage-scales-cao-binding-2015-04-10 p-559ea82fb4991c1eda4dda4c (cited by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88, lk-cdf16042-0bae-485c-9609-f7a238c273ed)

```text
Art. 3. Een aanvullende overeenkomst regelt bepaalde arbeidsvoorwaarden van de aan boord van het baggermaterieel tewerkgestelde arbeiders, alsmede van de arbeiders die na het aanleggen van de dijken op het stort zijn tewerkgesteld, met uitzondering van diegenen die tewerkgesteld zijn aan de voorbereiding van het stort en aan het ophogen van de dijken.
Een andere aanvullende overeenkomst regelt bepaalde arbeidsvoorwaarden van de arbeiders tewerkgesteld in de betoncentrales die stortklaar beton produceren en leveren aan derden.
Voor de bij deze aanvullende overeenkomsten niet beoogde gevallen, geldt de huidige collectieve arbeidsovereenkomst.
HOOFDSTUK II. - Lonen, basisschalen
```

### pc124-wage-scales-cao-binding-2015-04-10 p-8434fbfd7071750e6c344477 (context by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88, lk-cdf16042-0bae-485c-9609-f7a238c273ed)

```text
Art. 4. De minimumlonen van de arbeiders tewerkgesteld in de ondernemingen bedoeld in artikel 1, zijn per 1 juli 2014 als volgt vastgesteld :
Categorie/Catégorie I : 13,379 EUR
Categorie/Catégorie I A : 14,045 EUR
Categorie/Catégorie II : 14,261 EUR
Categorie/Catégorie II A : 14,973 EUR
Categorie/Catégorie III : 15,168 EUR
Categorie/Catégorie IV : 16,099 EUR
HOOFDSTUK III. - Koppeling aan het gezondheidsindexcijfer
```

### pc124-cao-2014-06-12-worker-categories p-4450e199c96195c8fbfb7918 (context by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88)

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

### pc124-cao-2014-06-12-worker-categories p-217e707b42c30b48cca0c5cc (cited by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88)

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

### pc124-conditions-cao-2011-binding-2012-09-20-a p-f570259461c14d93bcf677e9 (context by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 13 oktober 2011, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de arbeidsvoorwaarden.
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-801aaba49d1d31ea97643de5 (cited by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Trapani, 20 september 2012.
ALBERT
Van Koningswege :
De Minister van Werk,
Mevr. M. DE CONINCK
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 13 oktober 2011
Arbeidsvoorwaarden
(Overeenkomst geregistreerd op 14 november 2011 onder het nummer 106851/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-a2740c39a6fd8e047bba761b (context by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf en op de arbeiders die zij tewerkstellen.
Onder "arbeiders" verstaat men : de arbeiders en ar- beidsters tewerkgesteld krachtens een arbeidsover eenkomst voor werklieden, bedoeld in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-4e02ea4cd78163852cdb8e4c (context by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88)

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

### pc124-wage-supplements-cao-binding-2015-04-10 p-d7fb04535dfe3b853a1fb17b (cited by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88)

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

### pc124-wage-supplements-cao-binding-2015-04-10 p-fd58d9118fc006509f5857f0 (context by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88)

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

### pc124-wage-supplements-cao-binding-2015-04-10 p-07dc62f8c19c9365ba773406 (context by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88)

```text
Article 1 . Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage
du 12 juin 2014, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 12 juni 2014,
paritaire de la construction, relative aux suppléments de salaires. gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de
loontoeslagen.
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-29b88c4a09599f34b1290995 (cited by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88)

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

### pc124-wage-supplements-cao-binding-2015-04-10 p-3a06133e552139c674bdb00f (context by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88)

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

### pc124-travel-cao-binding-2015-04-10 p-299fe52dcba03a63b09da961 (context by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88)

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

### pc124-travel-cao-binding-2015-04-10 p-c4cff17a2a082e1f1c296475 (cited by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88)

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

### pc124-travel-cao-binding-2015-04-10 p-410d04a0d55473da687e6bcd (context by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88)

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

### pc124-travel-cao-binding-2015-04-10 p-4746db85f08f33c27ef4746f (context by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88)

```text
Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage
du 12 juin 2014, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 12 juni 2014, geslo-
paritaire de la construction, relative à l’intervention dans les frais de ten in het Paritair Comité voor het bouwbedrijf, betreffende de
déplacement. tegemoetkoming in de reiskosten.
```

### pc124-travel-cao-binding-2015-04-10 p-952176e8187fc951aa2fc823 (cited by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88)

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

### pc124-travel-cao-binding-2015-04-10 p-67b327980df3f5b98664e477 (context by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88)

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

### pc124-dredging-binding-royal-decree-2014-02-21 p-1ec3a6c108d4c166b9866019 (cited by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88, lk-cdf16042-0bae-485c-9609-f7a238c273ed)

```text
Art. 3. Dit hoofdstuk genomen in uitvoering van artikel 3 van de collectieve arbeidsovereenkomst gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de arbeidsvoorwaarden, hieronder genoemd "collectieve overeenkomst", regelt de arbeidsvoorwaarden van de arbeiders die tewerkgesteld zijn aan boord van het baggermaterieel, voor welke doeleinden dit ook wordt gebruikt. Dit hoofdstuk regelt eveneens de arbeidsvoorwaarden van de arbeiders die na het aanleggen van de dijken op het stort zijn tewerkgesteld, met uitzondering van de arbeiders die tewerkgesteld zijn aan de voorbereiding van het stort en aan het ophogen van de dijken.
Voor de bij deze aanvullende collectieve arbeidsovereenkomst niet beoogde gevallen geldt de collectieve overeenkomst.
```

### pc124-dredging-binding-royal-decree-2014-02-21 p-c7221b6ba3eed084566aa24e (cited by lk-b2ec4db5-1649-4324-9a09-32f7a34e9f88, lk-cdf16042-0bae-485c-9609-f7a238c273ed)

```text
Art. 4. Het loon van de arbeiders wordt als volgt vastgesteld :
Scheepstypes :
- Hopperzuigers :
Functies - Fonctions
Categorieën - Catégories
Eerste stuurman - Premier officier IV + 15 pct./p.c.
Eerste WTK - Premier mécanicien IV + 10 pct./p.c.
Tweede stuurman, tweede WTK - Officier en second, mécanicien en second IV
Pijpman - Piperman III + 5 pct./p.c.
Derde WTK - Troisième mécanicien III + 3 pct./p.c.
Bootsman - Maître d'équipage III
Matroos, smeerder - Matelot, graisseur II + 5 pct./p.c.
Bij een tewerkstelling in een ploegensysteem waarbij de functies van kapitein of HWTK uitgeoefend worden door werknemers met een arbeidersstatuut, hebben deze werknemers gedurende deze periode recht op het uurloon van eerste stuurman + 10 pct. (voor de functie van kapitein) of eerste WTK + 10 pct. (voor de functie van HWTK).
- Cutterzuigers van 1 500 PK en meer en baggermolens van 600 liter en meer emmerinhoud :
Functies - Fonctions
Categorieën - Catégories
Eerste cutter- of eerste molenbaas - Chef de drague IV + 10 pct./p.c.
Eerste WTK - Premier mécanicien IV + 10 pct./p.c.
Tweede cutter- of tweede molenbaas - Chef de drague adjoint IV
Tweede WTK - Mécanicien en second III
```

### pc124-minimum-wages-2026 p-725db387d7dcc078637b1cec (context by lk-cdf16042-0bae-485c-9609-f7a238c273ed)

```text
NL
FR
Andere informatie en diensten van de overheid: www.belgium.be
Databank minimumlonen
Info
Bevoegdheidsgebied
CAO Zoeken
Detachering
Contact
```

### pc124-minimum-wages-2026 p-f05d945692af1c368dbca72d (cited by lk-cdf16042-0bae-485c-9609-f7a238c273ed)

```text
Paritair Comité 1240000: BOUWBEDRIJF
afdrukken
Inwerkingtreding 01/10/2026 Toon historiek Paritair Comité.
( Laatst bewerkt: 08/10/2026 )
Indexatie met 0,834833% in 10/2026.
In geval van indexatie in toepassing van de sectorale CAO’s worden enkel de minimumlonen geïndexeerd.
Afschaffing specifiek studentenbarema op 1/2024. Het minimumloon voor studenten wordt vastgesteld op basis van het uurloon van cat.I. De indexatie van de loontoeslag voor gepresteerde uren binnen de sector van de petrochemische bedrijven, van de huisvestings- en voedingskostenvergoeding.
Voor de ondernemingen waar de betalingsperioden niet op de eerste dag van de maand beginnen te lopen, geldt de regel dat de loonaanpassingen ten gevolge van de koppeling aan het indexcijfer van kracht worden met ingang van de eerstkomende betaalperiode na de wijziging.
Onderstaande minimumlonen gelden voor arbeiders tewerkgesteld krachtens een arbeidsovereenkomst voor werklieden, bedoeld in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten. Voor arbeiders onderworpen aan de deeltijdse leerplicht gelden andere bepalingen.
De lonen van de arbeiders die tewerkgesteld zijn aan boord van het baggermaterieel, van de arbeiders die na het aanleggen van de dijken op het stort zijn tewerkgesteld (met uitzondering van diegenen die tewerkgesteld zijn aan de voorbereiding van het stort en aan het ophogen van de dijken), en van de arbeiders tewerkgesteld in de betoncentrales die stortklaar beton produceren en leveren aan derden, worden geregeld in andere overeenkomsten dan die waarvan de lonen hier worden vermeld.
```

### pc124-minimum-wages-2026 p-535ece6e007827b015d42115 (context by lk-cdf16042-0bae-485c-9609-f7a238c273ed)

```text
Inhoudstafel
1. LONEN : MEERDERJARIGEN
2. LONEN : JONGEREN ONDERWORPEN AAN DE DEELTIJDSE LEERPLICHT
4. LONEN : PREMIES
5. LONEN : VERGOEDINGEN KOST EN HUISVESTING
6. LONEN : Studenten
```

### pc124-minimum-wages-2026 p-6eac5af87b072bbd76189866 (context by lk-cdf16042-0bae-485c-9609-f7a238c273ed)

```text
6. LONEN : Studenten
Minimum uurloon 16,1755
↑ Top
X
CAO's van toepassing op het loonbarema
beloning van de arbeiders onderworpen aan de deeltijdse leerplicht
Nummer paritair comité: 1240000
Benaming paritair comité: BOUWBEDRIJF
Datum ondertekening: 14/05/2009
Einde geldigheidsduur:
Neerleggingsdatum: 25/05/2009
Registratiedatum: 03/08/2009
Registratienummer: 93292
Datum bericht van neerlegging Belgisch Staatsblad: 14/08/2009
Algemeen verbindend verklaring gevraagd: Ja
Datum koninklijk besluit: 28/04/2010
Datum Belgisch Staatsblad: 16/06/2010
inforco.col.subjects: JONGERENLONEN (NIET STUDENTENLONEN), LONEN, JONGE WERKNEMERS: LONEN
Sluiten
X
```

### pc124-minimum-wages-2026 p-8ef5530aac2a40f14c624623 (cited by lk-cdf16042-0bae-485c-9609-f7a238c273ed)

```text
CAO's van toepassing op het loonbarema
loon- en arbeidsvoorwaarden
Nummer paritair comité: 1240000
Benaming paritair comité: BOUWBEDRIJF
Toepassingsgebied: werkliedenpersoneel in de ondernemingen waarvan de gewone activiteit bestaat in het uitvoeren van baggerwerken
Datum ondertekening: 13/06/2013
Einde geldigheidsduur:
Neerleggingsdatum: 28/06/2013
Registratiedatum: 10/07/2013
Registratienummer: 116029
Datum bericht van neerlegging Belgisch Staatsblad: 06/08/2013
Algemeen verbindend verklaring gevraagd: Ja
Datum koninklijk besluit: 21/02/2014
Datum Belgisch Staatsblad: 05/08/2014
inforco.col.subjects: ALLE PREMIES EN VERGOEDINGEN VOOR DE ACTIEVE WERKNEMER, FUNCTIECLASSIFICATIE, MINIMUMUUR- EN MAANDLONEN, NACHTARBEID (EXCL. E-COMMERCE), PREMIE EIGEN AAN DE SECTOR OF AAN DE ONDERNEMING, SYNDICALE AFVAARDIGING, SYNDICALE AFVAARDIGING, WERKKLEDIJ, ARBEID TIJDENS WEEKENDS EN OP FEESTDAGEN (EXCL. E-COMMERCE), OVERUREN - VERGOEDING EN/OF RECUPERATIE, OVERLOON, WACHTTIJD, WACHTTIJD - PREMIE, LONEN, ALTERNATIEVE VOORDELEN EN BELONINGSWIJZEN (EXCL. PREMIES, CHEQUES, BON, FUNCTIECLASSIFICATIE, PLOEGEN- EN NACHTARBEID, KOSTENVERGOEDINGEN (EXCL. VERPLAATSINGSKOSTEN), PREMIE EIGEN AAN DE SECTOR OF AAN DE ONDERNEMING, ARBEID TIJDENS WEEKENDS EN OP FEESTDAGEN, ARBEIDSDUURFLEXIBILITEIT, OVERUREN, WERKING ONDERNEMING/OVERLEGORGANEN, SYNDICALE AFVAARDIGING
Sluiten
X
CAO's van toepassing op het loonbarema
sectorale loonschalen
Nummer paritair comité: 1240000
```

### pc124-minimum-wages-2026 p-657514fd8c67748467b9cd31 (context by lk-cdf16042-0bae-485c-9609-f7a238c273ed)

```text
Benaming paritair comité: BOUWBEDRIJF
Toepassingsgebied: delen van ondernemingen die werken uitvoeren die niet gerekend wordentot het bouwbedrijf, maar die in wezen bijdragen tot de verwezenlijking van de hoofdbedrijvigheid van die ondernemingen
Datum ondertekening: 12/06/2014
Einde geldigheidsduur:
Neerleggingsdatum: 20/06/2014
Registratiedatum: 19/08/2014
Registratienummer: 123027
Datum bericht van neerlegging Belgisch Staatsblad: 18/09/2014
Algemeen verbindend verklaring gevraagd: Ja
Datum koninklijk besluit: 10/04/2015
Datum Belgisch Staatsblad: 06/05/2015
inforco.col.subjects: LOONSVERHOGINGEN, MINIMUMUUR- EN MAANDLONEN, INDEXERINGSBEPALINGEN, JONGERENLONEN (NIET STUDENTENLONEN), STUDENTENLONEN, LONEN, JONGE WERKNEMERS: LONEN
Sluiten
X
CAO's van toepassing op het loonbarema
arbeiderscategorieën
Nummer paritair comité: 1240000
Benaming paritair comité: BOUWBEDRIJF
Toepassingsgebied: ook van toepassing op delen van ondernemingen die werken uitvoeren die niet gerekend wordentot het bouwbedrijf, maar die in wezen bijdragentot de verwezenlijking van de hoofdbedrijvigheid van die ondernemingen
Datum ondertekening: 12/06/2014
```

### pc124-cao-2013-06-13-dredging-conditions p-ec46a32fd3561b59ab9ebe70 (context by lk-cdf16042-0bae-485c-9609-f7a238c273ed)

```text
Neerlegging-Dépôt: 28/06/2013
Regist.-Enregistr.: 10/07/2013
N°: 116029/C0/124
PARITAIR CONTE VOOR HET COMMISSION PARITAIRE DE LA
BOUWBEDRIJF CONSTRUCTION
CAO van 13 juni 2013 CCT du 13 juin 2013
Vaststelling van specifieke Fixation des dispositions
bepalingen met betrekking tot de spécifiques s'appliquant aux
tewerkstelling van arbeiders in de ouvriers occupés par des
ondernemingen waarvan de entreprises dont l'activité
gewone activiteit bestaat in het habituelle est l'exécution de
uitvoeren van baggerwerken travaux de dragage
```

### pc124-cao-2013-06-13-dredging-conditions p-f417fa8d68d52dfbec6b85a3 (cited by lk-cdf16042-0bae-485c-9609-f7a238c273ed)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is Article t er . La présente convention collective de
van toepassing op de werkgevers en de arbeiders travail, est d'application aux employeurs et aux
van de ondernemingen, behorend tot het Paritair ouvriers qui ressortissent à la Commission Paritaire
Comité voor het Bouwbedrijf, waarvan de gewone de la Construction, dont l'activité habituelle est
activiteit bestaat in het uitvoeren van baggerwerken. l'exécution de travaux de dragage.
Hoofdstuk 1 — Minimumleeftijd Chapitre 1 — Age minimum
```

### pc124-cao-2013-06-13-dredging-conditions p-df2b300056cda7bb14eea197 (context by lk-cdf16042-0bae-485c-9609-f7a238c273ed)

```text
Artikel 2. Jeugdige arbeiders beneden 16 jaar Article 2. Les jeunes ouvriers de moins de 16 ans ne
mogen niet aan boord van baggermaterieel peuvent pas être occupés à bord du matériel de
tewerkgesteld worden. dragage.
Hoofdstuk 2 — Loon- en arbeidsvoorwaarden Chapitre 2 — Salaires et conditions de travail
```

### pc124-cao-2013-06-13-dredging-conditions p-07f377dc2c14d722ea25c5d5 (context by lk-cdf16042-0bae-485c-9609-f7a238c273ed)

```text
Artikel 22. Alle voornoemde bepalingen doen geen Article 22. Toutes les dispositions précitées ne
afbreuk aan de algemeen reeds van toepassing peuvent porter préjudice à la législation générale
zijnde wetgeving en vigerende bepalingen ter zake. déjà d'application et autres dispositions en vigueur
en la matière.
Hoofdstuk 5 — lnwerkingtreding Chapitre 5 — Entrée en vigueur
```

### pc124-cao-2013-06-13-dredging-conditions p-fddad3cf716c63b397b7017a (cited by lk-cdf16042-0bae-485c-9609-f7a238c273ed)

```text
Artikel 23. Deze cao treedt in werking op 1 augustus Article 23. La présente convention collective de
2013. travail entre en vigueur le l e ' août 2013.
Zij vervangt de cao van 10 januari 2013 tot vast- Elle remplace la CCT du 10 janvier 2013 fixant des
stelling van specifieke bepalingen met betrekking tot dispositions spécifiques s'appliquant aux ouvriers
de tewerkstelling van arbeiders in de ondernemingen occupés par des entreprises dont l'activité habituelle
waarvan de gewone activiteit bestaat in het uitvoeren est l'exécution de travaux de dragage (numéro
van baggerwerken (registratienummer: 113954/C0/ d'enregistrement: 113954/C0/1240000).
1240000).
Deze cao wordt gesloten voor onbepaalde duur, met La présente convention est conclue pour une durée
dien verstande dat ze te allen tijde kan worden indéterminée, étant entendu qu'elle peut être, en tout
aangepast aan bepalingen van andere in het Paritair temps, mise en correspondance avec les dispositions
Comité voor het Bouwbedrijf gesloten collectieve d'autres conventions collectives de travail conclues
arbeidsovereenkomsten. au sein de la Commission paritaire de la
Construction.
CAO — Baggerwerken — 13/06/2013 — CCT — Travaux de dragage — 8
d ". . ......... ..................... ... ... ...... ............ ...................................................................................... •
Zij kan door één der partijen worden opgezegd met in Elle peut être dénoncée par une des parties
achtneming van een opzeggingstermijn van 6 moyennant un préavis de six mois notifié par lettre
maanden. De opzegging wordt betekend bij recommandée adressée au Président de la
aangetekend schrijven, gericht aan de Voorzitter van Commission paritaire de la Construction.
```

### pc124-cao-2013-06-13-dredging-conditions p-843e9779ca542f25a95fdfe2 (context by lk-cdf16042-0bae-485c-9609-f7a238c273ed)

```text
het Paritair Comité voor het Bouwbedrijf.
CAO — Baggerwerken — 13/06/2013 — CCT — Travaux de dragage — 9
```

### pc124-cao-2013-06-13-dredging-conditions p-187ebc2438781e8ef3f6fd9f (context by lk-cdf16042-0bae-485c-9609-f7a238c273ed)

```text
Artikel 4. Het bon van de arbeiders wordt als volgt Article 4. Le salaire des ouvriers est fixé comme suit:
vastgesteld:
Scheepstypes: Types d'engins:
• Hopperzuigers: • Suceuses-porteuses automotrices:
Functies Categorieén Fonctions Catégories
Eerste stuurman IV + 15% Premier officier IV + 15%
Eerste WTK IV + 10% Premier mécanicien IV + 10%
Tweede stuurman, tweede Officier en second,
IV IV
WTK mécanicien en second
Pijpman III + 5% Pipeman III + 5%
Derde WTK III + 3% Troisième mécanicien III + 3%
Bootsman III Maître d'équipage III
Matroos, smeerder Il + 5% Matelot, graisseur II + 5%
Bij een tewerkstelling in een ploegensysteem waarbij Lors d'un travail dans un système d'équipes, les
de functies van kapitein of HWTK uitgeoefend fonctions de capitaine ou de mécanicien en chef
worden door werknemers met een arbeidersstatuut, étant exécutées par des travailleurs à statut
hebben deze werknemers gedurende deze periode d'ouvrier, lesdits travailleurs ont droit, durant cette
recht op het uurloon van eerste stuurman + 10% période, au salaire horaire de premier officier + 10%
(voor de functie van kapitein) of eerste WTK + 10% (pour la fonction de capitaine) ou de premier
```

### pc124-cao-2013-06-13-dredging-conditions p-637b9f57f2678e79518c7936 (cited by lk-cdf16042-0bae-485c-9609-f7a238c273ed)

```text
(voor de functie van HWTK). mécanicien + 10% (pour la fonction de mécanicien
en chef).
• Cutterzuigers van 1.500 PK en meer en bag- • Cutters de 1.500 CV et plus et dragues à godets
germolens van 600 liter en meer emmerinhoud: de 600 litres et plus:
Functies Categorieén Fonctions Catégories
Eerste cutter- of eerste
IV + 10% Chef de drague IV + 10%
molenbaas
Eerste WTK IV + 10% Premier mécanicien IV + 10%
Tweede cutter- of tweede IV
IV Chef de drague adjoint
molenbaas
Tweede WTK IV Mécanicien en second IV
Derde WTK III + 3% Troisième mécanicien III + 3%
Maître d'équipage ou chef
Bootsman of achterman III III
de treuil arrière
Matroos, smeerder Il + 5% Matelot, graisseur Il + 5%
• Cutterzuigers van minder dan 1.500 PK en bag- • Cutters de moins de 1.500 CV et dragues à
germolens van minder dan 600 liter godets de moins de 600 litres:
```

### pc124-cao-2013-06-13-dredging-conditions p-654ffba2f48510e762d16c0b (context by lk-cdf16042-0bae-485c-9609-f7a238c273ed)

```text
emmerinhoud:
Functies Categorieén Fonctions Catégories
Eerste cutter- of eerste
IV + 5% Chef de drague IV + 5%
molenbaas
Eerste WTK IV + 5% Premier mécanicien IV + 5%
Tweede cutter- of tweede III
III + 5% Chef de drague adjoint + 5%
molenbaas
Tweede WTK III + 5% Mécanicien en second III + 5%
Derde WTK III + 3% Troisième mécanicien III + 3%
Maître d'équipage ou III
Bootsman of achterman III
chef de treuil arrière
Matroos, smeerder Il + 5% Matelot, graisseur Il + 5%
CAO - Baggerwerken - 13/06/2013 - CCT - Travaux de dragage - 2
• Zelfvarende bakken en sleepboten: • Chalands automoteurs et remorqueurs:
Functies Categorieën Fonctions Catégories
Schipper, motorist IV Batelier, motoriste IV
Matroos, smeerder Il + 5% Matelot, graisseur Il + 5%
```

### pc124-dredging-binding-royal-decree-2014-02-21 p-e1bce366edea9824e1ae2bd4 (context by lk-cdf16042-0bae-485c-9609-f7a238c273ed)

```text
Derde WTK - Troisième mécanicien III + 3 pct./p.c.
Bootsman of achterman - Maître d'équipage ou chef de treuil arrière III
Matroos, smeerder - Matelot, graisseur II + 5 pct./p.c.
- Cutterzuigers van minder dan 1 500 PK en baggermolens van minder dan 600 liter emmerinhoud :
Functies - Fonctions
Categorieën - Catégories
Eerste cutter- of eerste molenbaas - Chef de drague IV + 5 pct./p.c.
Eerste WTK - Premier mécanicien IV + 5 pct./p.c.
Tweede cutter- of tweede molenbaas - Chef de drague adjoint III + 5 pct./p.c.
Tweede WTK - Mécanicien en second III + 5 pct./p.c.
Derde WTK - Troisième mécanicien III + 3 pct./p.c.
Bootsman of achterman - Maître d'équipage ou chef de treuil arrière III
Matroos, smeerder - Matelot, graisseur II + 5 pct./p.c.
- Zelfvarende bakken en sleepboten :
Functies - Fonctions
Categorieën - Catégories
Schipper, motorist - Batelier, motoriste IV
Matroos, smeerder - Matelot, graisseur II + 5 pct./p.c.
Matroos - Matelot II
- Bakkenzuigers :
```

### pc124-dredging-binding-royal-decree-2014-02-21-fr p-77df2446dc12d4b6f9701cff (context by lk-cdf16042-0bae-485c-9609-f7a238c273ed)

```text
Article 1er. Est rendue obligatoire la convention collective de travail du 13 juin 2013, reprise en annexe, conclue au sein de la Commission paritaire de la construction, relative à la fixation de dispositions spécifiques s'appliquant aux ouvriers occupés par des entreprises dont l'activité habituelle est l'exécution de travaux de dragage.
```

### pc124-dredging-binding-royal-decree-2014-02-21-fr p-f1add0623ade89446129103a (cited by lk-cdf16042-0bae-485c-9609-f7a238c273ed)

```text
Art. 2. Le ministre qui a l'Emploi dans ses attributions est chargé de l'exécution du présent arrêté.
Donné à Bruxelles, le 21 février 2014.
PHILIPPE
Par le Roi :
La Ministre de l'Emploi,
Mme M. DE CONINCK
_______
Note
(1) Référence au Moniteur belge :
Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
Annexe
Commission paritaire de la construction
Convention collective de travail du 13 juin 2013
Fixation de dispositions spécifiques s'appliquant aux ouvriers occupés par des entreprises dont l'activité habituelle est l'exécution de travaux de dragage (Convention enregistrée le 10 juillet 2013 sous le numéro 116029/CO/124)
```

### pc124-dredging-binding-royal-decree-2014-02-21-fr p-f5335060b0bb55e8985d12a0 (context by lk-cdf16042-0bae-485c-9609-f7a238c273ed)

```text
Article 1er. La présente convention collective de travail est d'application aux employeurs et aux ouvriers qui ressortissent à la Commission paritaire de la construction, dont l'activité habituelle est l'exécution de travaux de dragage.
CHAPITRE Ier. - Age minimum
```

### pc124-dredging-binding-royal-decree-2014-02-21-fr p-621c5d5cf70b7768fec23b45 (context by lk-cdf16042-0bae-485c-9609-f7a238c273ed)

```text
Art. 3. Ce chapitre, pris en exécution de l'article 3 de la convention collective de travail conclue au sein de la Commission paritaire de la construction, relative aux conditions de travail, appelée ci-après "convention collective", régit les conditions de travail des ouvriers occupés à bord du matériel de dragage, quelle que soit la nature des travaux effectués. Ce chapitre régit également les conditions de travail des ouvriers occupés à la déverse après confection des digues, à l'exclusion de ceux occupés à la préparation de la déverse et au surhaussement des digues.
Les cas non visés par la présente convention collective de travail complémentaire tombent sous l'application de la convention collective.
```

### pc124-dredging-binding-royal-decree-2014-02-21-fr p-8a7e0cfa6edf5cddeb1b90b1 (cited by lk-cdf16042-0bae-485c-9609-f7a238c273ed)

```text
Art. 4. Le salaire des ouvriers est fixé comme suit :
Types d'engins :
- Suceuses-porteuses automotrices :
Functies - Fonctions
Categorieën - Catégories
Eerste stuurman - Premier officier IV + 15 pct./p.c.
Eerste WTK - Premier mécanicien IV + 10 pct./p.c.
Tweede stuurman, tweede WTK - Officier en second, mécanicien en second IV
Pijpman - Piperman III + 5 pct./p.c.
Derde WTK - Troisième mécanicien III + 3 pct./p.c.
Bootsman - Maître d'équipage III
Matroos, smeerder - Matelot, graisseur II + 5 pct./p.c.
Lors d'un travail dans un système d'équipes, les fonctions de capitaine ou de mécanicien en chef étant exécutées par des travailleurs à statut d'ouvrier, lesdits travailleurs ont droit, durant cette période, au salaire horaire de premier officier + 10 p.c. (pour la fonction de capitaine) ou de premier mécanicien + 10 p.c. (pour la fonction de mécanicien en chef).
- Cutters de 1 500 CV et plus et dragues à godets de 600 litres et plus :
Functies - Fonctions
Categorieën - Catégories
Eerste cutter- of eerste molenbaas - Chef de drague IV + 10 pct./p.c.
Eerste WTK - Premier mécanicien IV + 10 pct./p.c.
Tweede cutter- of tweede molenbaas - Chef de drague adjoint IV
Tweede WTK - Mécanicien en second III
```

### pc124-dredging-binding-royal-decree-2014-02-21-fr p-5c7e4bf3e9de249b11a96896 (context by lk-cdf16042-0bae-485c-9609-f7a238c273ed)

```text
Derde WTK - Troisième mécanicien III + 3 pct./p.c.
Bootsman of achterman - Maître d'équipage ou chef de treuil arrière III
Matroos, smeerder - Matelot, graisseur II + 5 pct./p.c.
- Cutters de moins de 1 500 CV et dragues à godets de moins de 600 litres :
Functies - Fonctions
Categorieën - Catégories
Eerste cutter- of eerste molenbaas - Chef de drague IV + 5 pct./p.c.
Eerste WTK - Premier mécanicien IV + 5 pct./p.c.
Tweede cutter- of tweede molenbaas - Chef de drague adjoint III + 5 pct./p.c.
Tweede WTK - Mécanicien en second III + 5 pct./p.c.
Derde WTK - Troisième mécanicien III + 3 pct./p.c.
Bootsman of achterman - Maître d'équipage ou chef de treuil arrière III
Matroos, smeerder - Matelot, graisseur II + 5 pct./p.c.
- Chalands automoteurs et remorqueurs :
Functies - Fonctions
Categorieën - Catégories
Schipper, motorist - Batelier, motoriste IV
Matroos, smeerder - Matelot, graisseur II + 5 pct./p.c.
Matroos - Matelot II
- Suceuses-refouleuses de chalands :
```

### pc124-dredging-binding-royal-decree-2014-02-21 p-a1d75ec1ff6129b17ca663a6 (context by lk-cdf16042-0bae-485c-9609-f7a238c273ed)

```text
Art. 8. Het personeel tewerkgesteld op stilliggend materieel of op materieel in herstelling, behoudt het loon van zijn categorie.
```

### pc124-dredging-binding-royal-decree-2014-02-21 p-de596aa1e535c9f47289e1d2 (cited by lk-cdf16042-0bae-485c-9609-f7a238c273ed)

```text
Art. 9. a) De arbeiders van wacht aan boord ontvangen een vergoeding gelijk aan het aantal wachturen, vermenigvuldigd met het uurloon van de arbeider van categorie II, vastgesteld door de collectieve overeenkomst, verhoogd met 5 pct. behalve wanneer de wacht gedaan wordt in stromen, rivieren en kanalen bevaarbaar voor schepen van 650 ton en minder. In dat geval wordt een vergoeding betaald gelijk aan het aantal wachturen, vermenigvuldigd met het uurloon van de arbeider van categorie I, vastgesteld in de collectieve overeenkomst.
Wanneer gedurende de wachturen bepaalde taken aan boord worden opgedragen aan een arbeider van categorie II, III of IV die met de wacht belast is, wordt de hieraan door deze arbeider bestede tijd vergoed tegen het uurloon van zijn kwalificatie.
b) In uitzonderlijke gevallen waarin een wacht aan boord overdag en 's nachts moet worden verzekerd, met andere woorden, wanneer het personeel niet werkt ten gevolge van het slecht weder of van tijdelijk stilleggen van het werk, ontvangen de met deze wacht belaste arbeiders een vergoeding gelijk aan het loon van de categorie waartoe ze behoren.
```

### pc124-dredging-binding-royal-decree-2014-02-21 p-e3793630c9eaab00312b3124 (context by lk-cdf16042-0bae-485c-9609-f7a238c273ed)

```text
Art. 10. Overnachting aan boord van de in werking zijnde schepen is maar toegelaten voorzover deze schepen aan de arbeiders de normale verblijfsvoorwaarden waarborgen.
Hieruit volgt dat de elders vermelde betalingsvoorwaarden integraal van toepassing zijn, en dit zonder speciale verhogingen.
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-144d8c996ebbe9f4c1eb2ab5 (context by lk-cdf16042-0bae-485c-9609-f7a238c273ed)

```text
Art. 9. De werkgever moet, elke maand, een prestatiestaat aan elke Art. 9. L’employeur est, chaque mois, tenu de délivrer un état des
werknemer afleveren die, voor elke dag van deze maand en in totaal prestations à chaque travailleur reprenant, pour chaque jour de ce mois
voor alle dagen van deze maand, de volgende elementen bevat : et au total pour l’ensemble des jours de ce mois, les éléments suivants :
- het aantal effectieve gepresteerde uren; - le nombre d’heures effectivement prestées;
- het aantal uren beschikbaarheidstijd; - le nombre d’heures de disponibilité;
- het aantal uren die recht geven op een toeslag; - le nombre d’heures donnant droit à sursalaire;
- het aantal uren in te halen. - le nombre d’heures à récupérer.
HOOFDSTUK V. — Loontoeslag CHAPITRE V. — Supplément de salaire
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-cccc1acf11550cebf4167fb7 (cited by lk-cdf16042-0bae-485c-9609-f7a238c273ed)

```text
Art. 10. Een loontoeslag van 10 pct. berekend op het baremieke Art. 10. Un supplément de salaire égal à 10 p.c. du taux horaire
uurloon wordt toegekend voor de arbeidsprestaties verricht voor 7 uur barémique est accordé pour les prestations effectuées avant 7 heures le
’s morgens en na 19 uur ’s avonds. matin et après 19 heures le soir.
Een loontoeslag van 25 pct. wordt toegekend voor de prestaties Un supplément de salaire égal à 25 p.c. est accordé pour les
verricht na 22 uur ’s avonds en voor 6 uur ’s morgens. Deze toeslag is prestations effectuées après 22 heures le soir et avant 6 heures le matin.
niet cumuleerbaar met de loonstoeslag zoals voorzien in de vorige lid. Ce supplément ne peut être cumulé avec le supplément de salaire visé
à l’alinéa précédant.
HOOFDSTUK VI. — Maaltijdvergoeding CHAPITRE VI. — Indemnité de repas
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-6780e0cfdd15b51e9c38671c (context by lk-cdf16042-0bae-485c-9609-f7a238c273ed)

```text
Art. 11. Een maaltijdvergoeding van 5,5 EUR wordt uitbetaald Art. 11. Une indemnité de repas d’un montant de 5,5 EUR est
telkens de arbeidstijd gecumuleerd met de beschikbaarheidstijd de 9 accordée lorsque le temps de travail cumulé au temps de disponibilité
uur overschrijdt, rusttijden niet inbegrepen. dépasse 9 heures par jour, non compris les temps de repos.
Een bijkomende maaltijdvergoeding van 2,75 EUR wordt uitbetaald, Une indemnité complémentaire de repas d’un montant de 2,75 EUR
indien de arbeidstijd gecumuleerd met de beschikbaarheidtijd de est accordée lorsque le temps de travail cumulé au temps de
11 uren overschrijdt. disponibilité dépasse 11 heures par jour.
HOOFDSTUK VII. — Maatregelen inzake opleiding en veiligheid CHAPITRE VII. — Mesures en matière de formation et sécurité
```

### pc200-cao-2016-06-09-eco-cheques p-3e4e7fdc6b2df345499ae8ef (context by lk-d1a0d09a-3f1d-4aa0-9c69-e3bbbbfe5628)

```text
Moins d'l / 2 € 100
Minder dan € 100 d'une
1/2 van een occupation à
voltijdse temps plein
betrekking
```

### pc200-cao-2016-06-09-eco-cheques p-5d1bd2ac50f3fc48ad24eaa5 (cited by lk-d1a0d09a-3f1d-4aa0-9c69-e3bbbbfe5628)

```text
§3 De betaling van deze ecocheques vindt plaats §3 Le paiement de ces éco-chèques se fera une
één keer per jaar op het volgende tijdstip: fois par an à la date suivante:
elk kalenderjaar in de loop van de maandjuni. chaque année calendrier dans le courant du mois
de juin.
```

### pc200-cao-2016-06-09-eco-cheques p-9a363df5dfce767d5242671f (cited by lk-d1a0d09a-3f1d-4aa0-9c69-e3bbbbfe5628)

```text
§4 De bovenvermelde bedragen zijn verschuldigd
aan de bedienden met een volledige §4 Les montants susmentionnés ne sont dus
referteperiode. De referteperiode is de periode qu'aux employés avec une période de référence
van 12 maanden die loopt vanaf de maand juni complète. La période de référence est la période
van het voorgaande kalenderjaar tot en met de de 12 mois qui court depuis le mois de juin de
maand mei van het betrokken kalenderjaar. l'année calendrier précédente jusque et en ce
Aan de bedienden met een onvolledige compris le mois de mai de l'année calendrier
referteperiode, zal het bedrag vastgesteld volgens concernée. Aux employés ayant une période de
de hierboven vermelde schijven, betaald worden référence incomplète, le montant fixé suivant le
pro rata van de werkelijke prestaties en daarmee tableau ci-dessus sera payé au prorata des
volgens de cao nr.98 gelijkstelde periodes prestations réellement effectuées et assimilées
(artikeI6,§3). selon la CCT n098 (artikeI6,§3).
De prorata regeling geldt eveneens bij overgang Le régime prorata est également d'application lors
van statuut voltijds naar deeltijds en omgekeerd. du passage du statut temps plein vers le temps
partiel et inversement.
```

### pc200-eco-cheques-binding-royal-decree-2017-01-31 p-bb8cda3e69b10ece17808184 (context by lk-d1a0d09a-3f1d-4aa0-9c69-e3bbbbfe5628)

```text
§ 2. Aan de deeltijdse bedienden zullen de ecocheques worden betaald volgens de volgende schijven :
Durée de travail hebdomadaire - Wekelijkse arbeidsduur -
A partir de 4/5 d'une occupation
à temps plein 250 EUR Vanaf 4/5 van een voltijdse betrekking 250 EUR
A partir de 3/5 d'une occupation
à temps plein 200 EUR Vanaf 3/5 van een voltijdse betrekking 200 EUR
A partir de 1/2 d'une occupation
à temps plein 150 EUR Vanaf 1/2 van een voltijdse betrekking 150 EUR
Moins de l/2 d'une occupation
à temps plein 100 EUR Minder dan 1/2 van een voltijdse betrekking 100 EUR
```

### pc200-eco-cheques-binding-royal-decree-2017-01-31 p-7ea36083d719d412f6eac336 (cited by lk-d1a0d09a-3f1d-4aa0-9c69-e3bbbbfe5628)

```text
§ 3. De betaling van deze ecocheques vindt plaats één keer per jaar op het volgende tijdstip : elk kalenderjaar in de loop van de maand juni.
```

### pc200-eco-cheques-binding-royal-decree-2017-01-31 p-d1891d6dd4350b7414084933 (cited by lk-d1a0d09a-3f1d-4aa0-9c69-e3bbbbfe5628)

```text
§ 4. De bovenvermelde bedragen zijn verschuldigd aan de bedienden met een volledige referteperiode. De referteperiode is de periode van 12 maanden die loopt vanaf de maand juni van het voorgaande kalenderjaar tot en met de maand mei van het betrokken kalenderjaar.
Aan de bedienden met een onvolledige referteperiode zal het bedrag vastgesteld volgens de hierboven vermelde schijven, betaald worden pro rata van de werkelijke prestaties en daarmee volgens de collectieve arbeidsovereenkomst nr. 98 gelijkstelde periodes (artikel 6, § 3).
De pro rata regeling geldt eveneens bij overgang van statuut voltijds naar deeltijds en omgekeerd.
```

### pc200-eco-cheques-binding-royal-decree-2017-01-31 p-f791bce7fb324729afd8a34a (cited by lk-d1a0d09a-3f1d-4aa0-9c69-e3bbbbfe5628)

```text
§ 3. Het bedrijfsoverleg kan enkel betrekking hebben op de omzetting van de ecocheques.
HOOFDSTUK V. - Informatieverstrekking aan de werknemers
```

### pc200-eco-cheques-binding-royal-decree-2017-01-31 p-8e15751fef073fc5c2c63917 (context by lk-d1a0d09a-3f1d-4aa0-9c69-e3bbbbfe5628)

```text
Art. 6. Als de ecocheques voor het eerst aan de betrokken werknemers worden afgegeven, informeert de werkgever hen met alle dienstige middelen over de inhoud van de in de collectieve arbeidsovereenkomst nr. 98 genoemde lijst en ook telkenmale dat ze door de Nationaal Arbeidsraad wordt gewijzigd.
HOOFDSTUK VI. - Slotbepalingen
```

### pc124-stamps-cao-binding-2014-04-28 p-c2ff1f919cfa03878d81dd12 (context by lk-d8a8fb64-b07e-462c-8db5-cf4247636ed1)

```text
Art. 12. De gegevens uit de DMFA-aangiften en de bijzondere aangiftestaten worden opgetekend en per bijdrageplichtige werkgever op een individuele rekening genoteerd.
Op het einde van elk halfjaar van het dienstjaar sluit het in artikel 6 bedoelde inningsorganisme de individuele rekening af en maakt een vergelijking tussen het resultaat en de gegevens uit de aangiften, bedoeld in het vorige lid.
De aldus opgemaakte verrekening wordt meegedeeld aan de werkgevers die hun verplichtingen niet zijn nagekomen.
HOOFDSTUK V. - Bepalingen betreffende de verzending van de zegels
```

### pc124-stamps-cao-binding-2014-04-28 p-43d5c786f145b7d240f499d4 (cited by lk-d8a8fb64-b07e-462c-8db5-cf4247636ed1)

```text
Art. 13. Op het einde van het dienstjaar maakt het in artikel 6 bedoelde inningsorganisme het in artikel 10, 1ste lid bedoelde document op en stuurt het naar de arbeider, uiterlijk op :
1° 31 oktober volgend op het einde van het in artikel 11, 2e lid, 1°, vastgestelde dienstjaar, als het de getrouwheidszegel betreft;
2° 29 april volgend op het einde van het in artikel 11, 2e lid, 2°, vastgestelde dienstjaar, als het de weerverletzegel betreft.
Het voormelde inningsorganisme stuurt tegelijk het in artikel 10, 3e lid bedoelde overzichtsdocument aan de werkgever.
```

### pc124-stamps-cao-binding-2014-04-28 p-86b0d51516299fee0733f35e (cited by lk-d8a8fb64-b07e-462c-8db5-cf4247636ed1)

```text
Art. 14. Voor de arbeiders die in het dienstjaar naar België werden gedetacheerd in dienst van een buitenlandse werkgever, wordt, in afwijking op het vorige artikel, het in artikel 10, 1e lid bedoelde document aan de werkgever of diens vertegenwoordiger in België opgestuurd.
De buitenlandse werkgever of diens vertegenwoordigers in België zijn gehouden het document aan de betrokken arbeiders te overhandigen uiterlijk op het in vorig artikel vermelde data.
```

### pc124-stamps-cao-binding-2014-04-28 p-cea96cc76c8a7e296a9d3b4d (context by lk-d8a8fb64-b07e-462c-8db5-cf4247636ed1)

```text
Art. 10. Het in artikel 6 bedoelde inningsorganisme is belast met het vervaardigen van de documenten met de zegels die aan de arbeiders toekomen en waarvoor hun werkgever de bijdragen heeft gestort die hij in toepassing van hoofdstuk II van deze overeenkomst verschuldigd is voor alle kwartalen van het betrokken dienstjaar. Het maakt een document op per werkgever waarbij de arbeider in dienst geweest is in de loop van het betrokken dienstjaar. Voor ieder dienstjaar wordt een andere kleur gebruikt op het document.
De zegels vertegenwoordigen, conform de artikelen 2 en 3, 9 pct. van de bezoldiging voor de toekenning van getrouwheidszegels en 2 pct. van de bezoldiging voor de toekenning van weerverletzegels.
Het voormelde inningsorganisme is tevens belast met het opmaken van een document bestemd voor de werkgever dat een overzicht bevat van de uitgegeven zegels voor de arbeiders die bij hem in dienst waren tijdens het dienstjaar.
```

### pc124-stamps-cao-binding-2014-04-28 p-59206bc2ca404f7f97f6fb10 (cited by lk-d8a8fb64-b07e-462c-8db5-cf4247636ed1)

```text
Art. 11. Onder dienstjaar verstaat men de periode van 12 maand begrepen tussen :
1° 1 juli en 30 juni van het volgende jaar, wat de getrouwheidszegels betreft;
2° 1 januari en 31 december van hetzelfde jaar, wat de weerverletzegels betreft.
```

### pc124-stamps-cao-binding-2014-04-28 p-fa9133424e4ebd4d8ab067ee (context by lk-d8a8fb64-b07e-462c-8db5-cf4247636ed1)

```text
Art. 15. Zo de arbeider op de in artikel 14 vermelde data zijn document niet heeft ontvangen, neemt hij zo snel mogelijk contact op met zijn vakorganisatie of het in artikel 6 bedoelde inningsorganisme, ten einde de reden te kennen.
```

### pc124-stamps-cao-binding-2014-04-28 p-3225c4af9b6ef6a930554311 (context by lk-d8a8fb64-b07e-462c-8db5-cf4247636ed1)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
28 APRIL 2014. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 12 september 2013, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de toekenning van getrouwheidszegels en weerverletzegels (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-stamps-cao-binding-2014-04-28 p-e95e3a7d1f0bdd36b33230ed (cited by lk-d8a8fb64-b07e-462c-8db5-cf4247636ed1)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 12 september 2013, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de toekenning van getrouwheidszegels en weerverletzegels.
```

### pc124-stamps-cao-binding-2014-04-28 p-f9b1e9865fdddb8948c9df9f (context by lk-d8a8fb64-b07e-462c-8db5-cf4247636ed1)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 28 april 2014.
FILIP
Van Koningswege :
De Minister van Werk,
Mevr. M. DE CONINCK
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 12 september 2013
Toekenning van getrouwheidszegels en weerverletzegels (Overeenkomst geregistreerd op 11 oktober 2013 onder het nummer 117345/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### pc124-stamps-cao-binding-2014-04-28 p-2adc7c8aee3ca2770448b434 (cited by lk-d8a8fb64-b07e-462c-8db5-cf4247636ed1)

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
Inhoudstafel van 19 augustus 2014
Numac : 2014201989
2014201989
```

### pc124-stamps-cao-binding-2014-04-28 p-4a2c0a2ca99ff4acae8d7bf9 (context by lk-d8a8fb64-b07e-462c-8db5-cf4247636ed1)

```text
Art. 25. De Patronale Dienst voor Organisatie en Kontrole van de Bestaanszekerheidsstelsels, vereniging zonder winstbejag, is onder de bij artikel 23 van de statuten van het "Fonds voor bestaanszekerheid van de werklieden uit het bouwbedrijf" gestelde voorwaarden, belast met de administratieve, boekhoudkundige en financiële organisatie van de verrichtingen die voortvloeien uit de toepassing van deze collectieve arbeidsovereenkomst.
Inzonderheid eist het van de in artikel 21 bedoelde betalingsinstellingen, de nodige rechtvaardigingsstaten met het oog op de toekenning van de bedragen die deze instellingen nodig hebben om hun verplichtingen na te komen.
HOOFDSTUK VIII. - Geldigheidsduur
```

### pc124-stamps-cao-binding-2014-04-28 p-d10d46e958a471bce2ddb2db (cited by lk-d8a8fb64-b07e-462c-8db5-cf4247636ed1)

```text
Art. 26. Deze collectieve arbeidsovereenkomst treedt in werking op 1 september 2013. De nieuwe bepalingen over het opmaken en verzenden van de documenten van de zegels zijn van toepassing voor elke uitgifte van zegels vanaf die datum, ook met betrekking tot voorbije dienstjaren.
Deze overeenkomst vervangt de collectieve arbeidsovereenkomst van 13 september 2007 betreffende de toekenning van getrouwheidszegels en weerverletzegels (registratienummer : 87528/CO/124).
Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat ze te allen tijde kan worden aangepast aan bepalingen van andere in het Paritair Comité voor het bouwbedrijf gesloten collectieve arbeidsovereenkomsten.
Zij kan door één der partijen worden opgezegd met inachtneming van een opzeggingstermijn van twee jaar. De opzegging wordt betekend bij aangetekend schrijven, gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
Gezien om te worden gevoegd bij het koninklijk besluit van 28 april 2014.
De Minister van Werk,
Mevr. M. DE CONINCK
```

### pc124-stamps-cao-binding-2014-04-28 p-f5040f5c90ba411d942d3ec3 (context by lk-d8a8fb64-b07e-462c-8db5-cf4247636ed1)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2014-08-19&lg_txt=n&numac_search=2014201989 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 19 augustus 2014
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

### pc124-conditions-cao-2011-binding-2012-09-20-a p-57a3981b8a3fa0ab127feb5b (context by lk-e6c17041-c675-454d-a202-c4d5122f36b8)

```text
Art. 7. Categorie II
Tot de categorie II behoren de arbeiders die niet volledig vertrouwd zijn met één der in de artikelen 9 en 10 opgesomde beroepen.
Behoren verder tot deze categorie : de arbeiders die bij de uitvoering van hun gewoon werk enige vaardigheid aan de dag leggen.
Onder meer worden volgende taken door de arbeiders van categorie II uitgeoefend :
- Algemene bouwwerken : aanstampers van kasseiwerken; bestuurders van betonmengmachines; dekapeerders met zandstraal; gasfitters; gewone betonwerkers; gewone polijsters van beton; grondwerkers; helpermetselaars; helpers-mijnleggers; helpers-ovenmetsers; helpers-plafonneerders; marmerpolijsters; nivelleerders-voorbereiders der bekisting (wegenwerken); slopers; spoorleggers; teerders; voegleggers bij stampmachines (wegenwerken); voorbereiders van gegoten asfalt;
- Werken in samengeperste lucht : boutenklinkers; cementspuiters; loodmateerders;
- Afbraak en/of verwijdering van asbest of van asbesthoudende materialen : arbeiders die specifieke beschermingsmiddelen gebruiken en die blootgesteld zijn aan het asbestrisico;
- Allerlei : bedieners van eenvoudige hijstoestellen; stokers van vaste of beweegbare stoommachines; voerlui.
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-f873fcda1d69ae500b49e940 (cited by lk-e6c17041-c675-454d-a202-c4d5122f36b8)

```text
Art. 8. Categorie II A
Tot de categorie II A behoren de arbeiders bedoeld in artikel 7 die naar het oordeel van de werkgever blijk geven van een meer dan gemiddelde bekwaamheid.
ln de ondernemingen van marmerbewerking en in de ondernemingen waar witte en blauwe steen wordt gehouwen, worden de arbeiders zoals bedoeld in artikel 7 beschouwd als arbeiders van de categorie II A.
De chauffeurs van bedrijfsvoertuigen met een laadvermogen van minder dan 18 ton worden beschouwd als arbeiders van de categorie II A.
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-176325024dd1390703c07732 (cited by lk-e6c17041-c675-454d-a202-c4d5122f36b8)

```text
Art. 9. Categorie III
Tot de categorie III behoren de arbeiders die hun vak grondig kennen, welke kennis slechts verworven wordt dankzij een ernstige leertijd in de werkplaats, op de bouwplaats of in een vakschool, en dit vak sedert tenminste drie jaar met een normale vaardigheid en een normaal rendement uitoefenen.
Dit driejarig tijdvak kan naar het oordeel van de werkgever worden verminderd :
- voor de arbeiders die in het bezit zijn van een einddiploma, uitgereikt door een vakschool;
- voor de afbrekers en verwijderaars van asbest of van asbesthoudende materialen.
Voor zover aan bovenvermelde eisen is voldaan, worden onder meer volgende taken en beroepen door arbeiders van de categorie III uitgeoefend :
- Algemene bouwwerken : asfaltwerkers; asfalthakkers en asfalt-profielmeters van koolwaterstofbeton; bestuurders van mixer-wagen; bestuurders van een voertuig met grindzuiger; betonpolijsters-specialisten; betonwerkerspecialisten; bevloerders; bouwslopers-specialisten; bestuurders van stampen trilmachines voor wegenwerken; bouwbeeldhouwers; behangers; cementeerders; gidsen van de bedienaar van grondwerkrriachines; gipsvormers en kartonneerders; glazenmakers voor gewoon of kunstglas en spiegelplaatsers; heiers; ijzervlechters; kasseiers; lei- of pannendekkers; leggers-nivelleerders van waterleidingen; loodgieters-zinkbewerkers; marmerhouwers, marmermoeleerders en -plaatsers; metselaars; mijnleggers; mijnontstekers; monteerders van verluchtingsinstallaties; monteerders van thermische isolatie; mozaïekbewerkers; nivelleerders-spoorleggers; nivelleerders en leggers van kantstenen voor wegenwerken; paklaagzetters; parketleggers; plafonneerders; putgravers-beschoeiers; rioolkolkleggers-nivelleerders; rioolleggers-nivelleerders; rolluikmakers; smeden; schrijnwerkers; steigermakers; schilders; steenhouwers van witte of blauwe steen; tegelleggers; timmerlieden; timmerlieden-bekisters; timmerlieden voor galerijen; trapmakers; voegers; wittesteenzagers; zelfstandig werkende zager-bereider van stenen volgens plan;
- Werken in samengeperste lucht : sasmeester (voor het versassen van personeel); aangestelden voor de erektor; ringplaatsers; duikers;
- Allerlei : boorders (putten); kraanmannen; machinisten van mechanische werktuigen; machinisten van locomotieven; mecaniciens voor het onderhoud; monteerders van pylonen; peilers; plaatsers van bliksemafleiders.
De bestuurders van motorvoertuigen met een nuttig draagvermogen van 18 ton en meer worden gelijkgesteld met arbeiders van de categorie III. De bestuurders van de andere vrachtvvagens worden eveneens gelijkgesteld met arbeiders van de categorie III als zij tenminste 3 jaren ervaring hebben.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-b9e32635c48d9dbfaa44adcd (context by lk-e6c17041-c675-454d-a202-c4d5122f36b8)

```text
ques et qui sont exposés à l’asbeste; en die blootgesteld zijn aan het asbestrisico;
- Divers : charretiers; chauffeurs de machines à va- peur fixes ou - Allerlei : bedieners van eenvoudige hijstoestellen; stokers van vaste
mobiles; préposés aux appareils simples de levage. of beweegbare stoommachines; voerlui.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-7f1d17a2c7c0ae515dcf59c8 (cited by lk-e6c17041-c675-454d-a202-c4d5122f36b8)

```text
Art. 7. Catégorie II A. Art. 7. Categorie II A.
Appartiennent à la catégorie II A, les ouvriers visés à l’article 6 qui Tot de categorie II A behoren de arbeiders bedoeld in artikel 6 die
selon l’appréciation de l’employeur ont une aptitude supérieure à la naar het oordeel van de werkgever blijk geven van een meer dan
moyenne. gemiddelde bekwaamheid.
Dans les entreprises de marbrerie et de taille de pierre bleue et In de ondernemingen van marmerbewerking en in de ondernemin-
blanche, les ouvriers tels que visés à l’article 6 sont considérés comme gen waar witte en blauwe steen wordt gehouwen, worden de arbeiders
des ouvriers de la catégorie Il A. zoals bedoeld in artikel 6 beschouwd als arbeiders van de catego-
rie II A.
Les chauffeurs de véhicules automobiles utilitaires de moins de De chauffeurs van bedrijfsvoertuigen met een laad- vermogen van
18 tonnes de charge utile sont considérés comme des ouvriers de la minder dan 18 ton worden beschouwd als arbeiders van de catego-
catégorie II A. rie II A.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-f0d4151a0fc2f7ae704f606d (context by lk-e6c17041-c675-454d-a202-c4d5122f36b8)

```text
Art. 8. Catégorie III. Art. 8. Categorie III.
Appartiennent à la catégorie III, les ouvriers qui possèdent la Tot de categorie III behoren de arbeiders die hun vak grondig
connaissance approfondie d’un métier qui ne s’acquiert qu’à la faveur kennen, welke kennis slechts verworven wordt dankzij een ernstige
d’un apprentissage sérieux, soit à l’atelier ou sur un chantier, soit dans leertijd in de werkplaats, op de bouwplaats of in een vakschool, en dit
une école professionnelle et exercent celui-ci depuis trois ans au moins vak sedert ten minste drie jaar met een normale vaardigheid en een
avec une habileté et un rendement normal. normaal rendement uitoefenen.
Cette période de trois ans peut être réduite, selon l’appréciation de Dit driejarig tijdvak kan naar het oordeel van de werkgever worden
l’employeur : verminderd :
- pour les ouvriers porteurs d’un diplôme de fin d’études d’une école - voor de arbeiders die in het bezit zijn van een einddiploma,
professionnelle; uitgereikt door een vakschool;
- pour les ouvriers affectés à la démolition et au retrait de l’asbeste ou - voor de afbrekers en verwijderaars van asbest of van asbest-
de matériaux contenant de l’asbeste. houdende materialen.
Sont notamment exercés par des ouvriers de la catégorie III, Voor zover aan bovenvermelde eisen is voldaan, worden onder meer
pour autant que soient remplies les conditions formulées ci-dessus, volgende taken en beroepen door arbeiders van de categorie III
les fonctions et métiers suivants : uitgeoefend :
- Travaux généraux de construction : asphalteurs; bétonneurs- - Algemene bouwwerken : asfaltwerkers; asfalthakkers en asfalt-
spécialistes; boiseurs de galeries; boute-feux; carreleurs; charpentiers; profielmeters van koolwaterstofbeton; bestuurders van mixer-wagen;
charpentierscoffreurs; conducteurs de camion-mixer; conducteurs de bestuurders van een voertuig met grindzuiger; betonpolijstersspecialis-
véhicule avec aspirateur de grenailles; couvreurs en ardoises ou en ten; betonwerkerspecialisten; bevloerders; bouwslopers-specialisten;
tuiles; cimentiers; débiteurs-appareilleurs de pierres opérant de manière bestuurders van stamp- en trilmachines voor wegenwerken; bouw-
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-54b25dbd55c9d19a80c164ce (context by lk-e6c17041-c675-454d-a202-c4d5122f36b8)

```text
Art. 10. Categorie IV
Tot de categorie IV behoren de arbeiders wier beroepsbekwaamheid kennelijk hoger ligt dan die van de arbeiders van categorie III.
Hun aantal ten opzichte van het totaal der arbeiders kan variëren naar gelang van de beschouwde beroepen, onder meer :
a) in de ruwbouwondernemingen kan het aantal arbeiders van de categorie IV de verhouding van één op vijf tewerkgestelde arbeiders overtreffen, ongeacht de beroepsbekwaamheid van deze laatsten.
De arbeiders die de onderstaande machines besturen, dienen evenwel, wanneer de machines een vermogen ontwikkelen van minstens 50 PK, het loon van de arbeider van categorie IV te krijgen, als zij minstens twee jaar praktijk hebben (de praktijkperiode wordt tot één jaar teruggebracht voor arbeiders die in centra voor bestuurders van machines van burgerlijke bouwkunde erkend door het "Fonds voor Vakopleiding voor het bouwbedrijf", met succes vakcursussen of cursussen voor versnelde beroepsopleiding hebben gevolgd) :
- asfaltgietmachines met doseerinrichting en silo's;
- drukwalsen op ballast banden, motorisch aange- dreven of gesleept;
- dieseldumpers;
- emmergraafmachines op rupsbanden, diesel of elektrisch;
- portaalkranen;
- torenkranen met een minimumcapaciteit van 50 ton/meter;
- wegenschaafmachines voor koolwaterstofverhardingen;
- dieselmotorscrapers met 2 of 3 assen, zelfladers, diesel of elektrisch;
- nivelleermachines met dieselmotor;
- lepelexcavatoren, grijpers of draglines, op rupsbanden, elektrisch, diesel of dieselelektrisch;
- lepelexcavatoren, grijpers of draglines op vrachtwagen gemonteerd;
- hydraulische bediende lepelexcavatoren en graafmachines, op rupsbanden of op vrachtwagen gemonteerd;
- grondverplaatsers en dieselladers, op rupsbanden of luchtbanden;
- duwtractoren op luchtbanden;
- dieselwalsrollen (type "driewieler" of "tandem") met gladde loopvlakken, motorisch aangedreven trilwalsen met gladde loopvlakken;
```

### pc124-worker-categories-cao-binding-2015-04-10 p-b256d3d1dc83811d2733949d (context by lk-e6c17041-c675-454d-a202-c4d5122f36b8)

```text
autonome selon plan; démolisseurs-spécialistes; enrocheurs; fer- beeldhouwers; behangers; cementeerders; gidsen van de bedienaar van
railleurs; forgerons, guides de l’opérateur d’engin de travaux de grondwerkmachines; gipsvormers en kartonneerders; glazenmakers
terrassement; maçons; marbriers; menuisiers; menuisiers d’escaliers; voor gewoon of kunstglas en spiegelplaatsers; heiers; ijzervlechters;
menuisiers de volets mécaniques; mineurs; monteurs d’échafaudages; kasseiers; lei- of pannendekkers; leggers-nivelleerders van waterleidin-
monteurs d’installation d’aération; monteurs d’isolation thermique; gen; loodgieters-zinkbewerkers; marmerhouwers, marmermoeleerders
mosaïstes; mouleurs-cartonniers; mouleurs de marbre; niveleurs- en -plaatsers; metselaars; mijnleggers; mijnontstekers; monteerders van
poseurs de rails; niveleurs-poseurs de bordures pour les travaux verluchtingsinstallaties; monteerders van thermische isolatie; mozaïek-
routiers; niveleurs-poseurs de tuyaux d’égouts et d’avaloirs; niveleurs- bewerkers; nivelleerders-spoorleggers; nivelleerders en leggers van
poseurs de conduites d’eau; paveurs; peintres; piloteurs; placeurs de kantstenen voor wegenwerken; paklaagzetters; parketleggers; plafon-
marbre; plafonneurs; plombiers-zingueurs; polisseurs de béton spécia- neerders; putgravers-beschoeiers; rioolkolkleggers-nivelleerders;
lisés; poseurs de dalles; poseurs de miroiterie; poseurs de parquets; rioolleggers-nivelleerders; rolluikmakers; smeden; schrijnwerkers; stei-
préposés à la conduite de la dameuse ou vibreuse pour les travaux germakers; schilders; steenhouwers van witte of blauwe steen; tegel-
routiers; puisatiers-blindeurs; ratisseurs et latteurs de béton hydrocar- leggers; timmerlieden; timmerlieden-bekisters; timmerlieden voor gale-
boné; rejointoyeurs; scieurs de pierre blanche; sculpteurs du bâtiment; rijen; trapmakers; voegers; wittesteenzagers; zelfstandig werkende
tailleurs de pierre blanche ou bleue; tapissiers; vitriers; vitriers d’art; zager-bereider van stenen volgens plan;
- Travaux dans l’air comprimé : chefs de sas (pour l’éclusage du - Werken in samengeperste lucht : sasmeester (voor het versassen van
personnel); opérateurs de l’érecteur; placeurs d’anneaux; scaphan- personnel); aangestelden voor de erektor; ringplaatsers; duikers;
driers;
- Divers : foreurs (puits); grutiers; machinistes d’engins mécaniques; - Allerlei : boorders (putten); kraanmannen; machinisten van mecha-
machinistes de locomotives; mécaniciens d’entretien; monteurs de nische werktuigen; machinisten van locomotieven; mecaniciens voor
```

### pc124-worker-categories-cao-binding-2015-04-10 p-e66567acab60cdc8a8565a3b (cited by lk-e6c17041-c675-454d-a202-c4d5122f36b8)

```text
paratonnerres; monteurs de pylônes; sondeurs. het onderhoud; monteerders van pylonen; peilers; plaatsers van
bliksemafleiders.
Les chauffeurs de véhicules automobiles de 18 tonnes et plus de De bestuurders van motorvoertuigen met een nuttig draagvermogen
charge utile sont assimilés à des ouvriers de la catégorie III. Les chauf- van 18 ton en meer worden gelijkgesteld met arbeiders van de
feurs des autres camions sont également assimilés à des ouvriers de la categorie III. De bestuurders van de andere vrachtwagens worden
catégorie III s’ils possèdent une expérience de 3 ans au moins. eveneens gelijkgesteld met arbeiders van de categorie III als zij ten
minste 3 jaar ervaring hebben.
MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD 23731
```

### pc124-worker-categories-cao-binding-2015-04-10 p-ae9af0b546140dc8994fe9d5 (context by lk-e6c17041-c675-454d-a202-c4d5122f36b8)

```text
Art. 9. Catégorie IV. Art. 9. Categorie IV.
Appartiennent à la catégorie IV, les ouvriers possé- dant des Tot de categorie IV behoren de arbeiders wier beroepsbekwaamheid
aptitudes nettement supérieures à celles des ouvriers de la catégorie III. kennelijk hoger ligt dan die van de arbeiders van categorie III.
Leur nombre par rapport à l’effectif total peut varier suivant les Hun aantal ten opzichte van het totaal der arbeiders kan variëren
métiers en cause, entre autres : naar gelang van de beschouwde beroepen, onder meer :
a) dans les entreprises de gros œuvre, le nombre d’ouvriers de la a) in de ruwbouwondernemingen kan het aantal arbeiders van de
catégorie IV peut excéder la pro- portion d’un ouvrier par tranche de categorie IV de verhouding van één op vijf tewerkgestelde arbeiders
cinq ouvriers occupés, quelle que soit la qualification professionnelle de overtreffen, ongeacht de beroepsbekwaamheid van deze laatsten.
ceux-ci.
Toutefois, les ouvriers qui conduisent les engins mentionnés ci-après, De arbeiders die de onderstaande machines besturen, dienen even-
dès lors que ces engins développent une puissance de 50 CV au moins, wel, wanneer deze machines een vermogen ontwikkelen van minstens
ont à recevoir le salaire de l’ouvrier de la catégorie IV s’ils ont une 50 PK, het loon van de arbeider van categorie IV te krijgen, als zij
expérience pratique de deux années au moins (cette période de pratique minstens twee jaar praktijk hebben (de praktijkperiode wordt tot één
est réduite à un an pour les ouvriers ayant terminé avec succès les cours jaar teruggebracht voor arbeiders die in centra voor bestuurders van
d’un cycle de formation ou de formation accélérée dans les centres pour machines van burgerlijke bouwkunde erkend door het ″Fonds voor
conducteurs d’engins de génie civil agréés par le ″Fonds de formation vakopleiding voor het bouwbedrijf″, met succes vakcursussen of
professionnelle de la construction″) : cursussen voor versnelde beroepsopleiding hebben gevolgd) :
- asphalt-plants avec prédoseur et silos; - asfaltgietmachines met doseerinrichting en silo’s;
- compacteurs sur pneus à ballaster, automoteurs ou à tracter; - drukwalsen op ballast banden, motorisch aangedreven of gesleept;
- dumpers diesel; - dieseldumpers;
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-3fe03841ddcede5f989af9e3 (context by lk-eae89cc0-71cd-4a11-a804-8c60dd0de86e)

```text
Art. 24. In bepaalde gevallen kan men de loonbijslagen bepaald bij de artikelen 22 en 23 samenvoegen.
Het samenvoegen van de bijslagen is evenwel niet mogelijk voor de in eenzelfde artikel vermelde werken. Bovendien mag de samenvoeging van de loonbijslagen niet leiden tot een totaal bedrag dat 50 pct. van het normale loon overschrijdt.
Net als bij de artikelen 22 en 23 zijn deze loonbijslagen, wegens de bijzondere aard van deze werken, alleen maar verschuldigd voor de tijd waarin bedoelde werken inderdaad worden uitgevoerd.
HOOFDSTUK XI. - Beschermingskleding
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-1ff947e94d116ec1264d4bcc (cited by lk-eae89cc0-71cd-4a11-a804-8c60dd0de86e)

```text
Art. 25. De werkgevers zijn verplicht beschermingskledij tegen regen en koude ter beschikking te stellen van de arbeiders die aan dergelijk weer zijn blootgesteld. De kledij moet de bescherming geven zoals bepaald in het ARAB, de Codex over het welzijn op het werk en de welzijnswet van 4 augustus 1996 en haar uitvoeringsbesluiten.
HOOFDSTUK XII. - Arbeid in opeenvolgende ploegen
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-a767ecdbd12bc9b418962c83 (context by lk-eae89cc0-71cd-4a11-a804-8c60dd0de86e)

```text
Art. 26. Bij het berekenen van de vergoeding voor ploegwerk, wordt enkel rekening gehouden met het tijdstip van het etmaal waarop de werken worden uitgevoerd.
Ongeacht de benaming van de verschillende ploegen en ongeacht het uur waarop het werk wordt aangevat of beëindigd, worden de uurprestaties tussen :
- 6 en 14 uur betaald tegen 110 pct. van het loon;
- 14 en 22 uur betaald tegen 110 pct. van het loon;
- 22 en 6 uur betaald tegen 125 pct. van het loon.
```

