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
  "seconds": 22.6,
  "detail": "run by the remote factory executor at a912bbdfaa9ebf3913dcfb859dd8cbf3eacfb193"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.8,
  "detail": "run by the remote factory executor at a912bbdfaa9ebf3913dcfb859dd8cbf3eacfb193"
 }
]
```

## lk-0bf95f62-8143-420e-9109-e76652bd6e80

- inputSha256: `ab3e7741985896d5a2070809469920d69d1642635b74784ff4e6afc671d279cd`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-a/p-27888d2c0a0489815e29e4f5 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-cebd4326e27a88f31b4785d2 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-dc569a3834620489a02da508 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-678ef1314d89a07e1761b99f (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-13894706699c67e8ae12d0c3 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-24a1683fb97071a42659221f (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-62a424969c50b5880c737b80 (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-3a91be3ac39eb5894fabed00 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-4a9e5ea5e179cd4bc81ce6b5 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-c2c0ae38e398888d86f59aae (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-0da968be700c53621d3c56b2 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-413664857022c437399ab350 (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-79954457e6b2d80951e2e9bf (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-c2885f53596d5e439543c582 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-98757d8e8c1759f5d686f794 (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-690f3e0d762ca1fef3c8bb73 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-3874b65e820b4486bed8247a (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-5b2d817a0ef729f2b1a03ed0 (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-d7cb1aed208936c2a13a36d8 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-0bf95f62-8143-420e-9109-e76652bd6e80","kind":"obligation","title":"PC 124 board and lodging when daily return home is impossible","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-cebd4326e27a88f31b4785d2","quote":"Wanneer de arbeider werkzaam is op een werkplaats die zo ver van zijn woonplaats verwijderd is, dat hi] onmogelijk dagelijks naar huis kan terugkeren, moet de werkgever hem naar behoren kost en huisvesting verstrekken."},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-dc569a3834620489a02da508","quote":"Art. 32. De werkgever kan zich door uitkering van een vergoeding voor kost en huisvesting per werkdag, van de verplichting voorzien bij artikel 31 kwijten."},{"id":"e3","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-24a1683fb97071a42659221f","quote":"Art. 4. Wanneer de arbeider werkzaam is op een werkplaats die zo"},{"id":"e4","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-62a424969c50b5880c737b80","quote":"Art. 5. De werkgever kan zich door uitkering van een vergoeding"},{"id":"e5","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-c2c0ae38e398888d86f59aae","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e6","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-413664857022c437399ab350","quote":"MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD 23725"},{"id":"e7","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-98757d8e8c1759f5d686f794","quote":"onder het nummer 123026/CO/124)"},{"id":"e8","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-5b2d817a0ef729f2b1a03ed0","quote":"1 juli 2014 en vervangt de hoofdstukken XI, XIV, XVI en XVII van de"},{"id":"e9","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-5b2d817a0ef729f2b1a03ed0","quote":"Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat"},{"id":"e10","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e11","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e12","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-62a424969c50b5880c737b80","quote":"De vergoedingen geldig vanaf 1 juli 2014 bedragen :"},{"id":"e13","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-62a424969c50b5880c737b80","quote":"- huisvestingsvergoeding : 12,47 EUR;"},{"id":"e14","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-62a424969c50b5880c737b80","quote":"- kostvergoeding : 26,11 EUR."},{"id":"e15","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-62a424969c50b5880c737b80","quote":"Deze bedragen worden bij het begin van elk kwartaal aangepast aan"}],"actor":{"text":"PC 124 employer of a worker working at a site so far from home that daily return is impossible.","evidenceIds":["e1","e3"]},"action":{"text":"Must provide proper board and lodging, or may instead pay a board and lodging allowance per working day.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Daily return home is impossible because of the distance.","evidenceIds":["e1","e3"]}],"timing":[{"text":"Arts. 31-32 of the agreement of 13 October 2011 (chapter XVI) applied until 30 June 2014. From 1 July 2014 art. 8 of the PC 124 agreement of 12 June 2014 on various working conditions (123026/CO/124, indefinite duration) replaces chapters XI, XIV, XVI and XVII of the 2011 agreement, and arts. 4 and 5 of the 2014 agreement repeat the duty to provide proper board and lodging when daily return home is impossible and the option to pay a per-working-day allowance instead. That agreement was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 29 April 2015), which reproduces it as its annex; under art. 32 of the Act of 5 December 1968 the decree takes effect from the agreement's entry into force but never more than one year before its publication, so from 1 July 2014.","evidenceIds":["e3","e4","e5","e6","e7","e8","e9","e10","e11"]}],"quantities":[{"text":"Allowance instead of board and lodging (art. 5 of 123026/CO/124): from 1 July 2014 lodging allowance EUR 12.47 and board allowance EUR 26.11 per working day as base amounts, adjusted at the start of each quarter to the consumer price index; the full indexation rule (starting index 100.355, steps of EUR 0.02 and EUR 0.05) is recorded in lk-a82a0bfb-4ea3-432e-b293-e200488e98bd. Current indexed amounts are not archived here.","evidenceIds":["e12","e13","e14","e15"]}],"limitations":["Archived Belgisch Staatsblad text of the royal decree of 20 September 2012 making binding the PC 124 collective agreement of 13 October 2011 on working conditions (in force 1 January 2011, indefinite duration per Art. 35). Chapter XVI (arts. 31-32) was replaced from 1 July 2014 by arts. 4-5 of agreement 123026/CO/124, which repeat the rule (see timing).","The archived text contains an OCR defect ('hi]' for 'hij'). 'Impossible' is not quantified.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule.","Follow-up 2026-12-09 [wording corrected 2026-12-11: the 2011 text is history from 1 July 2014 and arts. 4 and 5 of agreement 123026/CO/124 carry the same rule now; see timing]: The FPS Employment posting sheet for PC 124 (guidance, EN and FR, latest modification 13/10/2026, passages p-c4d553fb5bbca9df40fa5cb1, p-39503ec3858501d21cafc093, p-c159ab0b42f9f54164fee580; FR p-ac99cfdccdfe9ea8d0499e3b, p-1eff2d88249700b155883a44) gives board and lodging under a PC 124 agreement of 12 June 2014 (123026/CO/124), in force 1 July 2014 for an indefinite period, made binding, according to the sheet, by royal decree of 21 April 2015 (Gazette 8 May 2015). [Corrected 2026-12-10: the agreement and its binding decree are now archived; it replaced chapter XVI, and the decree is of 10 April 2015, Gazette 29 April 2015.] The current rule as the sheet gives it is lk-d942da52-c3f2-494c-b5a4-cb5241019c29 (guidance); for posted workers see lk-506b6c2c-6180-44c1-8489-fe60bf28ba48. As summarised by the sheet, arts. 4 and 5 of the 2014 agreement keep the same rule: proper board and lodging when daily return home is impossible, or a daily allowance instead.","Update 2026-12-10 (Opus): the PC 124 agreement of 12 June 2014 on various working conditions (123026/CO/124) is archived as pc124-cao-2014-06-12-board-lodging and was read. Its art. 8 puts it in force on 1 July 2014 and replaces chapters 11, 14, 16 and 17 of the agreement of 13 October 2011 (protective clothing, tools, board and lodging, medical selection and tachograph). Board and lodging is chapter 16 (arts. 31-32). Arts. 4 and 5 of the 2014 agreement repeat this rule in the same words, so the 2011 text recorded here is history from 1 July 2014; its binding royal decree is now archived (see the follow-up of 2026-12-10).","Follow-up 2026-12-10: the royal decree of 10 April 2015 making agreement 123026/CO/124 generally binding is now archived as pc124-cao-binding-2015-04-10-working-conditions-123026 (Gazette of 29 April 2015, pages 23725 to 23728, French and Dutch in two columns) and was read; a timing entry quoting it and art. 32 of the Act of 5 December 1968 was added, and arts. 4 and 5 of the annexed text (evidence from the Gazette) were added to the actor, action and condition. This replaces the earlier statements that the 2014 agreement or its binding decree was not archived or not checked. The decree date and Gazette date in the FPS Employment posting sheet (guidance: royal decree of 21 April 2015, Gazette 8 May 2015) are wrong; the Gazette shows 10 April 2015 and 29 April 2015. The effective date from 1 July 2014 is this reader's application of art. 32, for the reviewer to confirm. The only later amendment of 123026 seen in the archive is the agreement of 30 September 2019 (155211/CO/124, printed on the first page of pc124-cao-binding-2020-03-06-worker-categories-155214, passage p-96e003066a128ab2a4de4261), which adds a chapter Vbis (code 95 driver training costs borne by the employer, from 1 September 2019) and changes nothing else; amendments after 2019 were not searched for.","LR5 improvement 2026-12-11: stale notes corrected (no claim changed). The 2026-12-09 follow-up no longer says the rule is 'probably historical; do not use as the current rule', and the 2026-12-10 update no longer says the follow-up calls board and lodging chapter 14: the timing entry establishes from the archived royal decree of 10 April 2015 that arts. 4 and 5 of 123026/CO/124 carry the same rule from 1 July 2014; amendments after 2019 were not searched for.","LR5 improvement 2026-12-11: added a quantity with the art. 5 base amounts of 123026/CO/124 (EUR 12.47 lodging, EUR 26.11 board per working day from 1 July 2014) and the quarterly indexation, cross-referring to lk-a82a0bfb-4ea3-432e-b293-e200488e98bd for the full rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-45a78abf-ab69-40f4-be77-e9fc063eab9c

- inputSha256: `c2e40103c7d4b60babef5787713d6e532f9fb31db2e29547b908b58b8d64cf07`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-a/p-678ef1314d89a07e1761b99f (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-2df1826967734ad49ebf559c (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-9c80802500f02a3c75c49c3c (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-92a00f778fd0a8e5a16bcb0a (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-3874b65e820b4486bed8247a (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-5b2d817a0ef729f2b1a03ed0 (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-4a9e5ea5e179cd4bc81ce6b5 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-c2c0ae38e398888d86f59aae (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-0da968be700c53621d3c56b2 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-413664857022c437399ab350 (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-79954457e6b2d80951e2e9bf (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-c2885f53596d5e439543c582 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-98757d8e8c1759f5d686f794 (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-690f3e0d762ca1fef3c8bb73 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-d7cb1aed208936c2a13a36d8 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-dc569a3834620489a02da508 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-45a78abf-ab69-40f4-be77-e9fc063eab9c","kind":"financial","title":"PC 124 employer bears tachograph driver card cost with pro-rata repayment","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-2df1826967734ad49ebf559c","quote":"Art. 34. De werkgever neemt de kosten op zich die verbonden zijn aan de persoonlijke kaart voor het gebruik van de tachograaf."},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-2df1826967734ad49ebf559c","quote":"Indien de betrokken arbeider binnen de 5 jaar de onderneming verlaat of ontslagen wordt om dringende redenen, dan dient hij een deel van deze kost (pro rata temporis) terug te betalen."},{"id":"e3","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-3874b65e820b4486bed8247a","quote":"Art. 7. De werkgever neemt de kosten op zich die verbonden zijn"},{"id":"e4","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-3874b65e820b4486bed8247a","quote":"aan de persoonlijke kaart voor het gebruik van de tachograaf. Indien de"},{"id":"e5","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-3874b65e820b4486bed8247a","quote":"kost (pro rata temporis) terug te betalen."},{"id":"e6","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-c2c0ae38e398888d86f59aae","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e7","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-413664857022c437399ab350","quote":"MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD 23725"},{"id":"e8","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-98757d8e8c1759f5d686f794","quote":"onder het nummer 123026/CO/124)"},{"id":"e9","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-5b2d817a0ef729f2b1a03ed0","quote":"1 juli 2014 en vervangt de hoofdstukken XI, XIV, XVI en XVII van de"},{"id":"e10","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-5b2d817a0ef729f2b1a03ed0","quote":"Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat"},{"id":"e11","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e12","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e13","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-3874b65e820b4486bed8247a","quote":"quitte volontairement l’entreprise ou est licencié pour motif grave dans"},{"id":"e14","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-3874b65e820b4486bed8247a","quote":"binnen de 5 jaar de onderneming verlaat of"},{"id":"e15","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-678ef1314d89a07e1761b99f","quote":"indien hij de onderneming vrijwillig verlaat of ontslagen wordt omwille van dringende reden"}],"actor":{"text":"PC 124 employers of workers who need a personal tachograph card.","evidenceIds":["e1","e3"]},"action":{"text":"Bear the cost of the personal tachograph card.","evidenceIds":["e1","e3","e4"]},"exceptions":[{"text":"The worker repays a pro-rata part if, within 5 years, he leaves the undertaking or is dismissed for serious cause. The two authentic texts differ: the Dutch says 'de onderneming verlaat' (leaves the undertaking; same in art. 34 of the 2011 text), the French of art. 7 of 123026/CO/124 says 'quitte volontairement l'entreprise' (leaves voluntarily). Whether an ordinary dismissal by the employer triggers repayment is therefore not settled by the text. Context only: in the same 2011 agreement, art. 33 (medical selection costs) says in Dutch 'indien hij de onderneming vrijwillig verlaat of ontslagen wordt omwille van dringende reden', which supports the voluntary reading but does not settle art. 7. Recorded as documentation only in row 66 of Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d (docs/open-questions-details.md).","evidenceIds":["e2","e5","e13","e14","e15"]}],"timing":[{"text":"Art. 34 of the agreement of 13 October 2011 (chapter XVII) applied until 30 June 2014. From 1 July 2014 art. 8 of the PC 124 agreement of 12 June 2014 on various working conditions (123026/CO/124, indefinite duration) replaces chapters XI, XIV, XVI and XVII of the 2011 agreement, and art. 7 of the 2014 agreement repeats that the employer bears the cost of the personal tachograph card and that a worker who leaves (French: 'voluntarily') or is dismissed for serious cause within 5 years repays a part pro rata temporis. That agreement was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 29 April 2015), which reproduces it as its annex; under art. 32 of the Act of 5 December 1968 the decree takes effect from the agreement's entry into force but never more than one year before its publication, so from 1 July 2014.","evidenceIds":["e3","e4","e5","e6","e7","e8","e9","e10","e11","e12"]}],"quantities":[{"text":"5-year pro-rata period.","evidenceIds":["e2"]}],"limitations":["Archived Belgisch Staatsblad text of the royal decree of 20 September 2012 making binding the PC 124 collective agreement of 13 October 2011 on working conditions (in force 1 January 2011, indefinite duration per Art. 35). Chapter XVII (art. 34) was replaced from 1 July 2014 by art. 7 of agreement 123026/CO/124, which repeats the rule (see timing).","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule.","Update 2026-12-10 (Opus): the PC 124 agreement of 12 June 2014 on various working conditions (123026/CO/124) is archived as pc124-cao-2014-06-12-board-lodging and was read. Its art. 8 puts it in force on 1 July 2014 and replaces chapters 11, 14, 16 and 17 of the agreement of 13 October 2011 (protective clothing, tools, board and lodging, medical selection and tachograph). Art. 7 of the 2014 agreement repeats the employer's cost of the tachograph card and the pro rata repayment within 5 years in the same words, so the 2011 text recorded here is history from 1 July 2014; the 2014 binding royal decree is now archived (see the follow-up of 2026-12-10).","Follow-up 2026-12-10: the royal decree of 10 April 2015 making agreement 123026/CO/124 generally binding is now archived as pc124-cao-binding-2015-04-10-working-conditions-123026 (Gazette of 29 April 2015, pages 23725 to 23728, French and Dutch in two columns) and was read; a timing entry quoting it and art. 32 of the Act of 5 December 1968 was added, and art. 7 of the annexed text was added to the actor, action and exception. The new chapter Vbis (code 95 training, transport, exam and administrative costs borne by the employer) is a separate rule that no proposition records yet. This replaces the earlier statements that the 2014 agreement or its binding decree was not archived or not checked. The decree date and Gazette date in the FPS Employment posting sheet (guidance: royal decree of 21 April 2015, Gazette 8 May 2015) are wrong; the Gazette shows 10 April 2015 and 29 April 2015. The effective date from 1 July 2014 is this reader's application of art. 32, for the reviewer to confirm. The only later amendment of 123026 seen in the archive is the agreement of 30 September 2019 (155211/CO/124, printed on the first page of pc124-cao-binding-2020-03-06-worker-categories-155214, passage p-96e003066a128ab2a4de4261), which adds a chapter Vbis (code 95 driver training costs borne by the employer, from 1 September 2019) and changes nothing else; amendments after 2019 were not searched for.","LR5 improvement 2026-12-11: language difference recorded, not resolved. Art. 7 of 123026/CO/124 (passage p-3874b65e820b4486bed8247a) says in French 'quitte volontairement l'entreprise ou est licencié pour motif grave' and in Dutch 'de onderneming verlaat of ontslagen wordt om dringende redenen'. Both are authentic; the contrast with dismissal for serious cause suggests the worker's own departure, but the Dutch does not say so. Flie must not compute a repayment after an ordinary dismissal by the employer without the company's own recorded decision. The register entry is now row 66 of Q-e694eb3e (see the next line).","LR5 improvement 2026-12-11: under D-047877e9-2593-41f5-8123-bc55b8264a28 the language difference of art. 7 is recorded once, as documentation only, in row 66 of Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d (docs/open-questions-details.md), because Flie computes no tachograph-card repayment; both readings are kept and neither is the default. Art. 33 of the 2011 agreement (p-678ef1314d89a07e1761b99f) added as context for the voluntary reading.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-4cdca7b6-f3cc-464e-8882-cf817b56965f

- inputSha256: `1a961003e4a8c7b0e0351de0a82ae9fe1a8e01b63d6d2343deeb6abbe89424f3`
- dependencyDigests: `{}`
- passages: pc124-cao-2014-06-12-travel-costs/p-190af72816ebb5acbf75e08b (context), pc124-cao-2014-06-12-travel-costs/p-aafdf4872ab8939051bf44ca (cited), pc124-cao-2014-06-12-travel-costs/p-34b15f19e5fb6ddd3504e932 (context), pc124-cao-2019-09-30-travel/p-3fd7ab4fee623bcf7bf369cd (cited), pc124-cao-2019-09-30-travel/p-5324fda7d3e7536fdc511653 (cited), pc124-cao-2019-09-30-travel/p-6e8c6c669f9a0f79208290ac (context), pc124-cao-2019-09-30-travel/p-5745ea50a274910ddb0803a2 (context), pc124-travel-cao-binding-2015-04-10/p-f75dff7ef885f5e110c7999e (context), pc124-travel-cao-binding-2015-04-10/p-4746db85f08f33c27ef4746f (cited), pc124-travel-cao-binding-2015-04-10/p-952176e8187fc951aa2fc823 (context), pc124-travel-cao-binding-2015-04-10/p-3dd5dc2ffa780e7d52e631c4 (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-cao-2019-09-30-travel/p-b0370f71ff5bf31e05189b19 (context), pc124-cao-2019-09-30-travel/p-b58ae6a35eb29b7e06bee24b (cited), pc124-cao-2019-09-30-travel/p-1afff080f2d15a104b222dca (context), pc124-cao-2016-02-11-travel-baremas/p-e24172c63dd45c4a7977409e (context), pc124-cao-2016-02-11-travel-baremas/p-8d994aa9657e5de7c9726964 (cited), pc124-cao-2016-02-11-travel-baremas/p-92c5224ff56643e9da7c8f5c (cited), pc124-cao-2016-02-11-travel-baremas/p-9b9e9ab7b1f1726c8ca23618 (context), pc124-cao-2016-02-11-travel-baremas/p-d75b395b1f6d6ae1e89a6564 (cited), pc124-cao-2016-02-11-travel-baremas/p-485696c976d3466102fc50ab (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4cdca7b6-f3cc-464e-8882-cf817b56965f","kind":"obligation","title":"PC 124 travel costs 2014-2019: mobility allowance on the pay slip and a monthly written detail of daily kilometres, unless waived","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-aafdf4872ab8939051bf44ca","quote":"Artikel 9. Op de loonfiche staat het bedrag vermeld Article 9. La fiche de salaire comprend le montant"},{"id":"e2","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-aafdf4872ab8939051bf44ca","quote":"De werkgever is verplicht om per maand een L'employeur est tenu de délivrer par mois un détail"},{"id":"e3","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-aafdf4872ab8939051bf44ca","quote":"afgegeven worden voor juli 2014. juillet 2014."},{"id":"e4","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-aafdf4872ab8939051bf44ca","quote":"Le détail comprend par jour le nombre réel de"},{"id":"e5","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-aafdf4872ab8939051bf44ca","quote":"die de werkgever toepast conform artikel 3 van deze appliqué par l'employeur conformément à l'article 3"},{"id":"e6","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-aafdf4872ab8939051bf44ca","quote":"met de loonfiche afgegeven. est délivré en même temps que la fiche de salaire."},{"id":"e7","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-aafdf4872ab8939051bf44ca","quote":"collectief kunnen de werkgever vrijstellen van deze collectivement peuvent dispenser l'employeur de"},{"id":"e8","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-aafdf4872ab8939051bf44ca","quote":"nieuw akkoord gesloten tegen 30 september 2014. nouvel accord est conclu pour le 30 septembre"},{"id":"e9","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-5324fda7d3e7536fdc511653","quote":"§2. Deze cao vervangt de cao van 12 juni 2014 §2. La présente convention collective de travail"},{"id":"e10","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-3fd7ab4fee623bcf7bf369cd","quote":"Artikel 12. Deze cao treedt in werking op 1 §1er Cette CCT entre en vigueur le t= décembre"},{"id":"e11","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-4746db85f08f33c27ef4746f","quote":"Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e12","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-3dd5dc2ffa780e7d52e631c4","quote":"24712 MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD"},{"id":"e13","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e14","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e15","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-b58ae6a35eb29b7e06bee24b","quote":"Artikel 9. Op de loonfiche staat het bedrag vermeld Article 9. La fiche de salaire comprend le montant"},{"id":"e16","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-b58ae6a35eb29b7e06bee24b","quote":"De werkgever is verplicht om per maand een L'employeur est tenu de délivrer par mois un détail"},{"id":"e17","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-b58ae6a35eb29b7e06bee24b","quote":"samen met de loonfiche afgegeven. délivré en même temps que la fiche de salaire."},{"id":"e18","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-b58ae6a35eb29b7e06bee24b","quote":"vrijstellen van deze verplichting. l'employeur de cette obligation."},{"id":"e19","sourceId":"pc124-cao-2016-02-11-travel-baremas","passageId":"p-8d994aa9657e5de7c9726964","quote":"Artikel 2. Deze cao heeft tot doel de cao van 12 juni Article 2. La présente CCT a pour but de modifier la"},{"id":"e20","sourceId":"pc124-cao-2016-02-11-travel-baremas","passageId":"p-d75b395b1f6d6ae1e89a6564","quote":"Artikel 5. Deze cao treedt in werking op 1 februari Article 5. La présente CCT entre en vigueur le"},{"id":"e21","sourceId":"pc124-cao-2016-02-11-travel-baremas","passageId":"p-92c5224ff56643e9da7c8f5c","quote":"- Vanaf 1 februari 2016 met toepassing van de - A partir du 1er février 2016, à l'aide du calculateur"}],"actor":{"text":"PC 124 employers paying the mobility allowance.","evidenceIds":["e1","e2"]},"action":{"text":"HISTORICAL rule (1 July 2014 - 30 November 2019): state the mobility allowance on the pay slip and give the worker each month, with the pay slip, a written detail of the actual kilometres per day under the calculation method applied and the amount granted, first for July 2014.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"exceptions":[{"text":"The worker individually or the union delegation collectively may release the employer from the detail; existing company agreements had to be reconfirmed or replaced by 30 September 2014.","evidenceIds":["e7","e8"]}],"timing":[{"text":"Monthly, with the pay slip, from July 2014; company agreements by 30 September 2014. The agreement applied until replaced from 1 December 2019.","evidenceIds":["e2","e3","e6","e8","e9","e10"]},{"text":"Binding force: the agreement of 12 June 2014 on travel costs (123377/CO/124) was made generally binding by the royal decree of 10 April 2015 (Art. 1), published in the Belgian Official Gazette of 6 May 2015. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement started on 1 July 2014, less than a year before 6 May 2015, so it bound all PC 124 employers and blue-collar workers from 1 July 2014.","evidenceIds":["e11","e12","e13","e14"]},{"text":"Continuation: art. 9 of the replacing agreement of 30 September 2019 (in force 1 December 2019) keeps the mention of the mobility allowance on the pay slip, the monthly written detail per day of the kilometres actually travelled under the art. 3 calculation method and the amount granted, delivered with the pay slip, and the individual or collective waiver, without the 2014 dates (first detail for July 2014, reconfirmation by 30 September 2014). Later amendments of art. 9 (2023, 2026) were not checked here.","evidenceIds":["e15","e16","e17","e18","e9","e10"]},{"text":"The art. 3 calculation method on which the monthly detail is based was amended by the agreement of 11 February 2016 (in force 1 February 2016): where the method is not fixed at company level or is disputed, the kilometres are determined with the route planner Google Maps from 1 February 2016 (Mappy until 31 January 2016).","evidenceIds":["e19","e21","e20"]}],"limitations":["Research package rq-f9f38321b9358ee80066568d5846632c. The source is a PC 124 sectoral collective labour agreement (CAO/CCT), not legislation. PC 124 CAO of 12 June 2014 on travel-cost contributions (123377/CO/124), in force 1 July 2014 for an indefinite period, replacing chapter 15 of the 13 October 2011 agreement. HISTORICAL: it was replaced by the PC 124 travel-cost CAO of 30 September 2019 from 1 December 2019 (archived pc124-cao-2019-09-30-travel, Art. 12), and later travel agreements (2023, 2026) are archived; current rules must be taken from those instruments, not from this one. The 2014 agreement was made generally binding by the royal decree of 10 April 2015 archived as pc124-travel-cao-binding-2015-04-10 (Belgian Official Gazette of 6 May 2015; Art. 1 read), with effect from 1 July 2014 under art. 32 of the Act of 5 December 1968 (see timing); the replacing agreement of 30 September 2019 was made generally binding by the royal decree of 6 September 2020 archived as pc124-travel-cao-2019-binding-2020-09-06 (Belgian Official Gazette of 7 October 2020).","Possible relevance to Flie: time and trip records could support such a monthly detail; art. 9 of the 2019 agreement keeps the obligation (see timing); later amendments of that article were not checked.","LR5 improvement 2026-12-11: the stale 'no binding royal decree archived' sentence replaced by the royal decree of 10 April 2015 (effect 1 July 2014, timing entry with quotes); continuation of the duty under art. 9 of the 2019 agreement and the 2016 amendment of the art. 3 calculation method (Google Maps from 1 February 2016) added.","Research proposition only: not legal advice and no executable rule. Empty arrays do not establish that no conditions, exceptions, timing or quantities exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-7428c7a2-e2b5-4617-a3b3-e682f259aa9e

- inputSha256: `bc444a61a29ff8dccb507c9605617082990744d82ab4539be054ccb188fb7932`
- dependencyDigests: `{}`
- passages: pc124-training-employment-cao-2021-12-16/p-f7555311eead3e5e649055b8 (context), pc124-training-employment-cao-2021-12-16/p-64f907bdd47ac3d1511e3f3c (cited), pc124-training-employment-cao-2021-12-16/p-50d0a4f8e20fcefb985feeac (cited), pc124-training-employment-cao-2021-12-16/p-f48cc3b9071087234b4a5cfb (context), pc124-training-employment-cao-2021-12-16/p-dbc951de9dbd883139962086 (context), pc124-training-employment-cao-2021-12-16/p-24eb0f022bb574667f1d0703 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-d23c1f7b072a5a3b99b2cf34 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eb3a2d1677a64b7bcf231253 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-b44c42ae752b8896aed383dc (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-a17050e697340b125590ae0d (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eac2f8ce51a973bfacd70aed (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7428c7a2-e2b5-4617-a3b3-e682f259aa9e","kind":"threshold","title":"PC 124 training CAO 2021 art. 47 §§ 1-2 (historical, 2021-2022): a master-mentor accompanies at most 3 workers at once in practical training and at most 9 in complementary theoretical training","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-64f907bdd47ac3d1511e3f3c","quote":"praktijkopleiding mag de meester-mentor bedoeld"},{"id":"e2","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-64f907bdd47ac3d1511e3f3c","quote":"bij artikel 39 gelijktijdig maximaal 3 arbeiders"},{"id":"e3","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-50d0a4f8e20fcefb985feeac","quote":"betrekking heeft op de aanvullende theoretische"},{"id":"e4","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-50d0a4f8e20fcefb985feeac","quote":"meester-mentor gelijktijdig maximaal 9 arbeiders"},{"id":"e5","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december"},{"id":"e6","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-d23c1f7b072a5a3b99b2cf34","quote":"Inhoudstafel van 30 januari 2023"},{"id":"e7","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"a) de als bijlage 1 overgenomen collectieve arbeidsovereenkomst van 16 december 2021"},{"id":"e8","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-a17050e697340b125590ae0d","quote":"(Overeenkomst geregistreerd op 8 maart 2022 onder het nummer 170940/CO/124)"},{"id":"e9","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"b) de als bijlage 2 overgenomen collectieve arbeidsovereenkomst van 12 mei 2022"},{"id":"e10","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e11","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e12","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"}],"actor":{"text":"Master-mentor in a PC 124 in-company training track.","evidenceIds":["e1","e2"]},"action":{"text":"HISTORICAL rule (1 September 2021 - 31 December 2022): May simultaneously accompany at most 3 workers for the practical part of the training programme and at most 9 workers for the complementary theoretical training adapted to the trade.","evidenceIds":["e1","e2","e3","e4"]},"timing":[{"text":"Agreement in force 1 September 2021 to 31 December 2022.","evidenceIds":["e5"]},{"text":"Generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023): art. 1 a) declares binding this agreement, reproduced as annex 1 (registered 8 March 2022 under 170940/CO/124); art. 1 b) declares binding the amending agreement of 12 May 2022 (174205/CO/124), reproduced as annex 2. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but never more than one year before its publication, so the general binding effect runs from 30 January 2022, not from 1 September 2021; from 1 September 2021 to 29 January 2022 the agreement (and the amending agreement of 12 May 2022, retroactive to 1 September 2021) bound the signatory organisations and their member employers (art. 19).","evidenceIds":["e6","e7","e8","e9","e10","e11","e12"]}],"quantities":[{"text":"Practical training: maximum 3 workers at once; theoretical training: maximum 9 workers at once.","evidenceIds":["e2","e4"]}],"limitations":["Research package rq-d708d598b8761c8a988612f635e0d84f. Passages p-64f907bdd47ac3d1511e3f3c (art. 47 § 1) and p-50d0a4f8e20fcefb985feeac (art. 47 § 2). Art. 47 § 3 (normal wage paid by the employer for in-company training hours) is outside the package; its 2023 successor is existing proposition lk-e15ee799-de6a-4478-8180-d32db1a8cf9e.","PC 124 collective agreement (CAO) of 16 December 2021 on the organisation of training and employment schemes (170940/CO/124); a sectoral collective agreement, not legislation. Art. 75 (p-24eb0f022bb574667f1d0703): concluded for a fixed term, in force 1 September 2021 and ending 31 December 2022, but it keeps its effects for the duration of agreements concluded during that period under Title II and Chapter 5 of Title III (the master-mentor annexes). From 1 January 2023 the subject is governed by the successor CAO of 26 June 2023 (181689/CO/124, archived as pc124-cao-2023-06-26-training-employment); no express repeal clause for the 2021 text was found in the 2023 text. The rule stated here is therefore historical (1 September 2021 to 31 December 2022, plus the survival of annexes concluded in that period).","Binding status: made generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023, numac 2022205126; archived as pc124-training-cao-2021-binding-royal-decree-2022-10-07), whose art. 1 declares binding this agreement as annex 1 and the amending agreement of 12 May 2022 (174205/CO/124) as annex 2; this confirms the date FOD WASO's agreement search gave. The amending agreement only replaces art. 37 (scope of the master-mentor track), in force 1 September 2021. A word-level comparison on 9 December 2026 of the Dutch annex 1 with the deposited Dutch text found editorial differences only ('Art.' for 'Artikel', 'collectieve arbeidsovereenkomst' for 'cao', amounts written as '700 EUR' or '10,00 EUR' for '€ 700' or '€ 10'), so the deposited-text quotes stand; the French Gazette text (pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr, Moniteur belge of 30 January 2023, numac 2022205126) was read on 2026-12-11 and agrees with the Dutch annex on art. 47, §§ 1 and 2 (maximum 3 and 9 workers) [corrected LR5 2026-12-11; earlier text: could not be read].","Successor 2023 rule: existing proposition lk-ab74e578-43fc-44f6-b51e-9255bb0d2cf7 (art. 54 §§ 1-2 of the CAO of 26 June 2023).","The archived PDF is a two-column Dutch/French text extracted line by line; quotes are fragments of the Dutch column on one extracted line and keep extraction errors exactly.","For Flie, a planning check could count the mentored workers assigned to one mentor; any such check would be a convenience warning, not a block.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: the binding-status timing entry now applies art. 32 of the Act of 5 December 1968 (e10, e11, e12): the decree published on 30 January 2023 makes the agreement generally binding from 30 January 2022, not from 1 September 2021; before that date it bound the signatory organisations and their members (art. 19), and whether it bound other PC 124 employers in that period (for example under art. 26 of the Act) is not established. Under art. 33 the binding decree of a fixed-term agreement ceases to have effect when its term expires (31 December 2022). The stale note that the French Gazette text could not be read was replaced: it is archived and was read for art. 47, §§ 1 and 2 (maximum 3 and 9 workers).","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9

- inputSha256: `c3d922fd3c3a4f43d023a66bcfe4046765ee7134a9c4ffdc5b3ed686254a065c`
- dependencyDigests: `{}`
- passages: pc124-cao-2014-06-12-travel-costs/p-7b48f22c0e61087a1fe0bf73 (context), pc124-cao-2014-06-12-travel-costs/p-75dc61cd48a8faeac3eb6436 (cited), pc124-cao-2014-06-12-travel-costs/p-1e3e1c4b4a839d5e46623338 (cited), pc124-cao-2014-06-12-travel-costs/p-6d16d0918e065840649fb6f5 (cited), pc124-cao-2014-06-12-travel-costs/p-0597d7b5821035a50f7fed70 (context), pc124-cao-2014-06-12-travel-costs/p-c31e6888f673350d891241db (context), pc124-cao-2014-06-12-travel-costs/p-f91e917284f34772f988015d (cited), pc124-cao-2014-06-12-travel-costs/p-f48a2d0387d149e449c02f16 (context), pc124-cao-2019-09-30-travel/p-3fd7ab4fee623bcf7bf369cd (cited), pc124-cao-2019-09-30-travel/p-5324fda7d3e7536fdc511653 (cited), pc124-cao-2019-09-30-travel/p-6e8c6c669f9a0f79208290ac (context), pc124-cao-2019-09-30-travel/p-5745ea50a274910ddb0803a2 (context), pc124-travel-cao-binding-2015-04-10/p-f75dff7ef885f5e110c7999e (context), pc124-travel-cao-binding-2015-04-10/p-4746db85f08f33c27ef4746f (cited), pc124-travel-cao-binding-2015-04-10/p-952176e8187fc951aa2fc823 (context), pc124-travel-cao-binding-2015-04-10/p-3dd5dc2ffa780e7d52e631c4 (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9","kind":"financial","title":"PC 124 travel costs 2014-2019: employer reimbursement based on rail tariffs plus mobility allowance; company vehicle and bicycle variants","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-75dc61cd48a8faeac3eb6436","quote":"Artikel 2. § 1. De verplaatsingen die de arbeiders Article 2. § l Les travailleurs doivent effectuer le"},{"id":"e2","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-75dc61cd48a8faeac3eb6436","quote":"le lieu de travail par leurs propres moyens sauf si"},{"id":"e3","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-1e3e1c4b4a839d5e46623338","quote":"§ 2. De werkgever moet tussenkomen in de kosten § 2. L'employeur est tenu d'intervenir dans les frais"},{"id":"e4","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-1e3e1c4b4a839d5e46623338","quote":"ment, calculé sur la base des tarifs des chemins de"},{"id":"e5","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-1e3e1c4b4a839d5e46623338","quote":"Ze wordt aangevuld met een mobiliteitsvergoeding moyens. Elle est complétée par une indemnité de"},{"id":"e6","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-1e3e1c4b4a839d5e46623338","quote":"De arbeider die zich met de fiets verplaatst ontvangt Le travailleur qui se déplace à vélo reçoit une"},{"id":"e7","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-1e3e1c4b4a839d5e46623338","quote":"du remboursement des frais de déplacement tel que"},{"id":"e8","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-1e3e1c4b4a839d5e46623338","quote":"que de l'indemnité de mobilité pour la totalité du"},{"id":"e9","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-6d16d0918e065840649fb6f5","quote":"nemingsniveau afgesproken plaats van waaruit en convenu au niveau de l'entreprise à partir duquel et"},{"id":"e10","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-f91e917284f34772f988015d","quote":"van de terugbetaling van de reiskosten en de d'un remboursement des frais de déplacement et de"},{"id":"e11","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-f91e917284f34772f988015d","quote":"per werkelijk afgelegde kilometer. bicyclette s'élève à € 0,22 par kilomètre"},{"id":"e12","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-5324fda7d3e7536fdc511653","quote":"§2. Deze cao vervangt de cao van 12 juni 2014 §2. La présente convention collective de travail"},{"id":"e13","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-3fd7ab4fee623bcf7bf369cd","quote":"Artikel 12. Deze cao treedt in werking op 1 §1er Cette CCT entre en vigueur le t= décembre"},{"id":"e14","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-4746db85f08f33c27ef4746f","quote":"Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e15","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-3dd5dc2ffa780e7d52e631c4","quote":"24712 MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD"},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e17","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"PC 124 employers and blue-collar workers travelling between home and the registered office or place of work.","evidenceIds":["e1","e2"]},"action":{"text":"HISTORICAL rule (1 July 2014 - 30 November 2019): workers travel by their own means unless the employer provides a vehicle; the employer must contribute through a reimbursement calculated on rail tariffs when the worker travels by own means, supplemented by a mobility allowance that is also due when travelling in an employer vehicle; with an employer vehicle the worker receives the reimbursement for the trip from home to the pick-up point agreed at company level and the mobility allowance for the whole trip; a cyclist receives a bicycle allowance instead of both.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9"]},"timing":[{"text":"Applied from 1 July 2014 until replaced from 1 December 2019.","evidenceIds":["e12","e13"]},{"text":"Binding force: the agreement of 12 June 2014 on travel costs (123377/CO/124) was made generally binding by the royal decree of 10 April 2015 (Art. 1), published in the Belgian Official Gazette of 6 May 2015. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement started on 1 July 2014, less than a year before 6 May 2015, so it bound all PC 124 employers and blue-collar workers from 1 July 2014.","evidenceIds":["e14","e15","e16","e17"]}],"quantities":[{"text":"Bicycle allowance EUR 0.22 per kilometre actually travelled (2014 text).","evidenceIds":["e10","e11"]}],"limitations":["Research package rq-f9f38321b9358ee80066568d5846632c. The source is a PC 124 sectoral collective labour agreement (CAO/CCT), not legislation. PC 124 CAO of 12 June 2014 on travel-cost contributions (123377/CO/124), in force 1 July 2014 for an indefinite period, replacing chapter 15 of the 13 October 2011 agreement. HISTORICAL: it was replaced by the PC 124 travel-cost CAO of 30 September 2019 from 1 December 2019 (archived pc124-cao-2019-09-30-travel, Art. 12), and later travel agreements (2023, 2026) are archived; current rules must be taken from those instruments, not from this one. The 2014 agreement was made generally binding by the royal decree of 10 April 2015 archived as pc124-travel-cao-binding-2015-04-10 (Belgian Official Gazette of 6 May 2015; Art. 1 read), with effect from 1 July 2014 under art. 32 of the Act of 5 December 1968 (see timing); the replacing agreement of 30 September 2019 was made generally binding by the royal decree of 6 September 2020 archived as pc124-travel-cao-2019-binding-2020-09-06 (Belgian Official Gazette of 7 October 2020).","The bicycle amount is in Art. 6 (p-f91e917284f34772f988015d), outside the assigned passages, cited as context. It was amended by the PC 124 agreement of 11 February 2016 (132620/CO/124, archived as pc124-cao-2016-02-11-travel-baremas, in force 1 February 2016, Art. 5), which replaced art. 3, second paragraph (route planner Google Maps instead of Mappy from 1 February 2016, Art. 3) and annexed new scales A and B adapted to the rail tariffs of 1 February 2016 (Art. 4). That amendment does not touch art. 2 or art. 6 recorded here; it adapts the rail-tariff reimbursement scales.","LR5 improvement 2026-12-11: the stale 'no binding royal decree archived' sentence replaced by the royal decree of 10 April 2015 (effect 1 July 2014, timing entry with quotes); the 2016 amendment named.","Research proposition only: not legal advice and no executable rule. Empty arrays do not establish that no conditions, exceptions, timing or quantities exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-8b66ad3e-e77a-4eea-9afc-831601c0d947

- inputSha256: `a9ea0696b159b7ab0f102ab59f86a1d91e420bc4d18d5216ef9975db0fae0bbd`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-a/p-150b85320014a83cf4898dfc (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-605abf84e2d27269a214178b (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-4a124631df4b1cfc024252cc (context), pc124-travel-cao-binding-2015-04-10/p-24ff730dd2565320c7e476ad (context), pc124-travel-cao-binding-2015-04-10/p-0aa82286abc791a91a873144 (cited), pc124-travel-cao-binding-2015-04-10/p-d9f4596174759da3571e8d14 (context), pc124-cao-2016-02-11-travel-baremas/p-92c5224ff56643e9da7c8f5c (context), pc124-cao-2016-02-11-travel-baremas/p-9b9e9ab7b1f1726c8ca23618 (cited), pc124-cao-2016-02-11-travel-baremas/p-d75b395b1f6d6ae1e89a6564 (context), pc124-travel-cao-binding-2015-04-10/p-3dd5dc2ffa780e7d52e631c4 (cited), pc124-travel-cao-binding-2015-04-10/p-f75dff7ef885f5e110c7999e (context), pc124-travel-cao-binding-2015-04-10/p-4746db85f08f33c27ef4746f (context), pc124-travel-cao-binding-2015-04-10/p-952176e8187fc951aa2fc823 (cited), pc124-travel-cao-binding-2015-04-10/p-67b327980df3f5b98664e477 (context), pc124-travel-cao-binding-2015-04-10/p-299fe52dcba03a63b09da961 (context), pc124-travel-cao-binding-2015-04-10/p-c4cff17a2a082e1f1c296475 (cited), pc124-travel-cao-binding-2015-04-10/p-410d04a0d55473da687e6bcd (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-travel-cao-binding-2015-04-10/p-35eb8cbe9a74438b62dc567b (context), pc124-travel-cao-binding-2015-04-10/p-14e191b543b3daaed826bb53 (cited), pc124-travel-cao-binding-2015-04-10/p-23058a67c2b04ad83fecbe2f (context), pc124-travel-cao-2019-binding-2020-09-06/p-c40548867028329640005dea (context), pc124-travel-cao-2019-binding-2020-09-06/p-cced9b5fcab7ed9996a0ea7d (cited), pc124-travel-cao-2019-binding-2020-09-06/p-395fa474b54ce7bd07c581f1 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-5f7be50f40f1a0ddca275855 (context), pc124-travel-cao-2019-binding-2020-09-06/p-49dfe9b21cff230147645817 (context), pc124-travel-cao-2019-binding-2020-09-06/p-f225974f6fee2172acb7043b (cited), pc124-travel-cao-2019-binding-2020-09-06/p-f0ca026f5264d89acb617943 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-5b840e083428d4c78d360f4c (context), pc124-travel-cao-2019-binding-2020-09-06/p-47a0d51bd5e07fe4c6e6d87e (context), pc124-travel-cao-2019-binding-2020-09-06/p-1e2cfa2094d9c720769c7c00 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-2df1826967734ad49ebf559c (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-9c80802500f02a3c75c49c3c (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-68550cecf3f2c69f0b4e8c77 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-bc9109a6b689bfcb9933c61f (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-b7fa779292bd989a25679cc1 (cited), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8b66ad3e-e77a-4eea-9afc-831601c0d947","kind":"financial","title":"PC 124 travel-cost reimbursement scales A and B (historical: 2011 text and 2014 agreement, until 30 November 2019)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-605abf84e2d27269a214178b","quote":"Voor de arbeiders die zich met de trein verplaatsten is het bedrag van de terugbetaling van de reiskosten opgenomen in barema A. Dit barema bepaalt het wekelijks verschuldigd bedrag per afstand in kilometer, zoals vermeld op de treinkaart."},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-605abf84e2d27269a214178b","quote":"Voor de arbeiders die zich op eigen kracht met een ander vervoermiddel dan de trein verplaatsen is het bedrag van de terugbetaling van de reiskosten opgenomen in barema B."},{"id":"e3","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-605abf84e2d27269a214178b","quote":"Bij elke wijziging van de tarieven van het spoorwegvervoer wordt het bedrag van de terugbetaling van de reiskosten vermeld in de barema's A en B aangepast."},{"id":"e4","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-605abf84e2d27269a214178b","quote":"moet de tegemoetkoming afzonderlijk berekend worden voor het traject dat de arbeider per trein aflegt (barema A) en voor het traject dat hij met andere vervoermiddelen aflegt (barema B), en worden de aldus bekomen bedragen opgeteld."},{"id":"e5","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-605abf84e2d27269a214178b","quote":"wordt voor de ontbrekende afstanden van minder dan 10 km gebruik gemaakt van een eenvormig valorisatietarief van 0,25 EUR per wekelijk afgelegde km."},{"id":"e6","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-0aa82286abc791a91a873144","quote":"Art. 4. De terugbetaling van de reiskosten gebeurt vanaf de eerste"},{"id":"e7","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-0aa82286abc791a91a873144","quote":"de terugbetaling van de reiskosten opgenomen in barema A. Dit"},{"id":"e8","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-0aa82286abc791a91a873144","quote":"barema’s A en B aangepast. De nieuwe barema’s maken telkens het"},{"id":"e9","sourceId":"pc124-cao-2016-02-11-travel-baremas","passageId":"p-9b9e9ab7b1f1726c8ca23618","quote":"2016. De barema's A en B geldig vanaf 1 februari"},{"id":"e10","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-3dd5dc2ffa780e7d52e631c4","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e11","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-3dd5dc2ffa780e7d52e631c4","quote":"24712 MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD"},{"id":"e12","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-952176e8187fc951aa2fc823","quote":"geregistreerd op 16 september 2014 onder het nummer 123377/CO/124)"},{"id":"e13","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-c4cff17a2a082e1f1c296475","quote":"1 juli 2014 en vervangt hoofdstuk 15 van de collectieve arbeidsovereen-"},{"id":"e14","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e15","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e16","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-14e191b543b3daaed826bb53","quote":"Art. 6. De arbeider die zich met de fiets verplaatst, ontvangt een"},{"id":"e17","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-14e191b543b3daaed826bb53","quote":"fietsvergoeding in plaats van de terugbetaling van de reiskosten en de"},{"id":"e18","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-14e191b543b3daaed826bb53","quote":"mobiliteitsvergoeding bedoeld in de artikelen 4 en 5 van deze"},{"id":"e19","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-cced9b5fcab7ed9996a0ea7d","quote":"Art. 6. De arbeider die zich met de fiets verplaatst, ontvangt een fietsvergoeding in plaats van de terugbetaling van de reiskosten en de mobiliteitsvergoeding bedoeld in de artikelen 4 en 5 van deze collectieve arbeidsovereenkomst."},{"id":"e20","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-150b85320014a83cf4898dfc","quote":"De werkgever is echter vrijgesteld van de betaling van de tussenkomsten indien de werkelijke totale afstand die die per dag wordt afgelegd minder dan 10 km bedraagt."},{"id":"e21","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-150b85320014a83cf4898dfc","quote":"Deze vrijstelling geldt niet voor de terugbetaling van de reiskosten :"},{"id":"e22","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-150b85320014a83cf4898dfc","quote":"- voor de verplaatsingen met de trein;"},{"id":"e23","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-150b85320014a83cf4898dfc","quote":"- wanneer de werkgever geen collectief vervoer organiseert en wanneer de arbeider zich op vraag van de werkgever met zijn eigen vervoermiddel van bij hem thuis rechtstreeks naar de mobiele bouwplaats moet verplaatsen."},{"id":"e24","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-150b85320014a83cf4898dfc","quote":"In afwijking op artikel 35 van deze collectieve arbeidsovereenkomst, treedt het vorige lid, laatste streepje, in werking op 1 januari 2012."},{"id":"e25","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-f225974f6fee2172acb7043b","quote":"Art. 12. § 1. Deze collectieve arbeidsovereenkomst treedt in werking op 1 december 2019"},{"id":"e26","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-f0ca026f5264d89acb617943","quote":"§ 2. Deze collectieve arbeidsovereenkomst vervangt de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de tegemoetkoming in de reiskosten (registratienummer : 123377/CO/124)."},{"id":"e27","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-1e2cfa2094d9c720769c7c00","quote":"Beeld van het Belgisch Staatsblad (pdf) van 7 oktober 2020"},{"id":"e28","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-9c80802500f02a3c75c49c3c","quote":"Art. 35. Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2011"},{"id":"e29","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-b7fa779292bd989a25679cc1","quote":"Beeld van het Belgisch Staatsblad (pdf) van 11 oktober 2012"},{"id":"e30","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"}],"actor":{"text":"PC 124 employers reimbursing commuting costs.","evidenceIds":["e1","e2"]},"action":{"text":"HISTORICAL rule (2011 text from 1 January 2011, continued by art. 4 of the 2014 agreement until 30 November 2019): must reimburse weekly amounts from scale A (train, per ticket distance) or scale B (other own means, per actual total daily distance), adjusted at every rail tariff change.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"For multimodal trips, train and other segments are calculated separately on scales A and B and added.","evidenceIds":["e4"]}],"exceptions":[{"text":"Bicycle (from 1 July 2014, art. 6 of agreement 123377/CO/124; kept from 1 December 2019 by art. 6 of agreement 156421/CO/124): a worker who travels by bicycle receives a bicycle allowance instead of the travel-cost reimbursement and the mobility allowance of arts. 4 and 5; the allowance amounts are outside this record.","evidenceIds":["e16","e17","e18","e19"]},{"text":"Until 30 June 2014 (art. 30, § 3, of the 2011 text): the employer was exempt from the interventions when the actual total distance travelled per day was below 10 km; this exemption did not apply to the reimbursement of travel costs for train travel nor, from 1 January 2012, where the employer organises no collective transport and the worker must travel at the employer's request with his own means directly from home to the mobile site.","evidenceIds":["e20","e21","e22","e23","e24"]}],"timing":[{"text":"The 2011 agreement entered into force on 1 January 2011 (art. 35); the royal decree of 20 September 2012 making it generally binding was published in the Gazette of 11 October 2012, so under art. 32 of the Act of 5 December 1968 its general binding effect runs from 11 October 2011 at the earliest. Before that date it bound the signatory organisations and their member employers (art. 19); its effect on other PC 124 employers in that period (art. 26) was not established.","evidenceIds":["e28","e29","e14","e15","e30"]},{"text":"Art. 30 of the agreement of 13 October 2011 (chapter XV) applied until 30 June 2014. From 1 July 2014 art. 11 of the PC 124 agreement of 12 June 2014 on travel costs (123377/CO/124) replaces chapter 15 of the 2011 agreement, and art. 4 of the 2014 agreement keeps scale A (train) and scale B (other own means), their adjustment at every rail tariff change and the separate calculation for combined means, and makes reimbursement due from the first kilometre; it no longer contains the flat EUR 0.25 rate for missing distances under 10 km. That agreement was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 6 May 2015, second edition), which reproduces it with its scales as its annex; under art. 32 of the Act of 5 December 1968 the decree takes effect from the agreement's entry into force but never more than one year before its publication, so from 1 July 2014.","evidenceIds":["e6","e7","e8","e10","e11","e12","e13","e14","e15"]},{"text":"New scales A and B valid from 1 February 2016 were annexed to the PC 124 agreement of 11 February 2016 (132620/CO/124, deposited text), adapted to the rail tariffs of 1 February 2016 under art. 4 of the 2014 agreement.","evidenceIds":["e9"]},{"text":"The 2014 agreement applied until 30 November 2019: the agreement of 30 September 2019 (156421/CO/124) enters into force on 1 December 2019 (art. 12, § 1) and replaces the agreement of 12 June 2014 (art. 12, § 2). It was made generally binding by the royal decree of 6 September 2020 (Gazette of 7 October 2020), less than one year after 1 December 2019, so under art. 32 from 1 December 2019. Its art. 4 keeps scales A and B from the first kilometre (current rule: lk-9747ec07-467f-4889-8ef5-66d5a5dcd787).","evidenceIds":["e25","e26","e27","e14","e15"]}],"quantities":[{"text":"Until 30 June 2014: missing distances under 10 km not in the scales: flat 0.25 EUR per weekly travelled km.","evidenceIds":["e5"]}],"limitations":["Archived Belgisch Staatsblad text of the royal decree of 20 September 2012 making binding the PC 124 collective agreement of 13 October 2011 on working conditions (in force 1 January 2011, indefinite duration per Art. 35). Chapter XV (art. 30 and annexes 1 to 4) was replaced from 1 July 2014 by the travel agreement of 12 June 2014 (see timing), itself replaced from 1 December 2019.","Amounts are historical (2011/2012 base) and subject to indexation and later sectoral agreements; do not use as current rates.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule.","Second-reader check 2026-12-08: the stale limitation was completed. The archive shows that chapter 15 of this agreement (art. 30 and the scales in annexes 1 to 4) was replaced from 1 July 2014 by the PC 124 agreement of 12 June 2014 on travel costs (pc124-cao-2014-06-12-travel-costs, 123377/CO/124, art. 11), which was itself replaced by the agreement of 30 September 2019 (pc124-cao-2019-09-30-travel, art. 12, § 2; amended in 2023 and 2026). This proposition therefore records the 2011 wording and amounts as history only; the rule and amounts in force must be read from the later agreements and were not compared in this check.","Follow-up 2026-12-09: historical text only; do not use as the current rule. The current rule is art. 4 of the PC 124 travel agreement of 30 September 2019 (scale A train, scale B other means, from the first kilometre): lk-9747ec07-467f-4889-8ef5-66d5a5dcd787; the scales in force from 1 February 2026 (union copy, secondary) are in lk-5309b0e4-be5c-462b-ac73-1713538c8623 and lk-e50847e7-af5c-4a78-a322-36c3079f3d7c. Travel: the agreement of 12 June 2014 (123377/CO/124; made generally binding by the royal decree of 10 April 2015, Gazette of 6 May 2015, now archived as pc124-travel-cao-binding-2015-04-10) was replaced from 1 December 2019 by the agreement of 30 September 2019 (156421/CO/124), generally binding by the archived royal decree of 6 September 2020 (lk-184a284d-0122-40b1-b4f1-5dfc6732683f); it was amended by the agreement of 26 June 2023 (181686/CO/124, generally binding by the archived royal decree of 1 September 2024, lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9) and by the agreement of 5 February 2026 (198496/CO/124), for which no binding royal decree is archived (the French posting sheet of 13 October 2026, guidance, says binding force was requested).","Follow-up 2026-12-10: the royal decree of 10 April 2015 making the travel agreement of 12 June 2014 (123377/CO/124) generally binding is now archived as pc124-travel-cao-binding-2015-04-10 (Gazette of 6 May 2015, second edition, pages 24712 to 24721) and was read; a timing entry quoting it, art. 11 of the annexed agreement and art. 32 of the Act of 5 December 1968 was added, and the statement that no binding decree is archived was corrected. Art. 4 of the annexed text and the 2016 scales agreement (pc124-cao-2016-02-11-travel-baremas, deposited text; its binding decree is not archived) were quoted; the flat-rate quantity is now marked as applying until 30 June 2014. The effective date from 1 July 2014 is this reader's application of art. 32, for the reviewer to confirm. The 2014 agreement is itself history from 1 December 2019 (see the follow-up of 2026-12-09).","LR5 improvement 2026-12-11: added two exceptions, quoted from the binding texts: the bicycle allowance that replaces the reimbursement and mobility allowance from 1 July 2014 (art. 6 of 123377, Gazette annex of 10 April 2015; kept by art. 6 of 156421, Gazette annex of the royal decree of 6 September 2020; art. 6 was later replaced by the agreement of 26 June 2023 with the CAO no. 164 rate, lk-1983b488-67dc-458e-af80-61a4e74a59df) and the under-10-km exemption of art. 30, § 3, of the 2011 text with its two exceptions (train; from 1 January 2012, travel from home to a mobile site at the employer's request with own means). Added timing entries for the end of the 2014 agreement on 30 November 2019 (art. 12, §§ 1-2, of 156421) and for the general binding effect of the 2011 text from 11 October 2011 (art. 32; Gazette of 11 October 2012); the title and action now mark the rule as historical.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-97bd6450-8ae7-420f-bd35-e9bff2754e74

- inputSha256: `27744d9b8a8d7e85a666bfe822ec01c79062ca2618c9b783463c34a3062213d0`
- dependencyDigests: `{}`
- passages: pc124-cao-2014-06-12-worker-categories/p-4450e199c96195c8fbfb7918 (context), pc124-cao-2014-06-12-worker-categories/p-217e707b42c30b48cca0c5cc (cited), pc124-cao-2014-06-12-worker-categories/p-1b64a89200ca7adeb71294a9 (context), pc124-cao-2014-06-12-worker-categories/p-29428bb129ef0b7681e39688 (cited), pc124-cao-2014-06-12-worker-categories/p-d88f10bd1a5b74549c3e4950 (context), pc124-cao-2014-06-12-worker-categories/p-7207cce3b408a1f752c3ca3c (cited), pc124-cao-2014-06-12-worker-categories/p-329bf2281c057d8c08e6b249 (cited), pc124-cao-2014-06-12-worker-categories/p-2141938c9f7229aa9628aa59 (context), pc124-cao-2014-06-12-worker-categories/p-f7c24ccf32523a0794b6c081 (context), pc124-cao-2014-06-12-worker-categories/p-0b3f3f55c4cf977d0fece055 (cited), pc124-cao-2014-06-12-worker-categories/p-eb71579dab24306c596eab3f (context), pc124-worker-categories-cao-binding-2015-04-10/p-56365ba80b77603adfd856eb (context), pc124-worker-categories-cao-binding-2015-04-10/p-643781e84eff6d4a22698310 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-11b8609f9cb61900f1cfb7d0 (context), pc124-worker-categories-cao-binding-2015-04-10/p-f027bc07e4321f64ce4aee15 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-d2909e4e07183525c5114f89 (context), pc124-worker-categories-cao-binding-2015-04-10/p-efaeb3e59ae2406a53feeb19 (context), pc124-worker-categories-cao-binding-2015-04-10/p-e0e0d220b057ce1e1d426af6 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-d5a322884fb004722f7e3360 (context), pc124-worker-categories-cao-binding-2015-04-10/p-84506925f001df52996d2eb0 (context), pc124-worker-categories-cao-binding-2015-04-10/p-24e406a644ff851ff24c1896 (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-cao-2014-06-12-worker-categories/p-3acc66e2a51a845db13ece8e (context), pc124-cao-2014-06-12-worker-categories/p-816e27f930a336af4d77439a (cited), pc124-worker-categories-cao-binding-2015-04-10/p-b256d3d1dc83811d2733949d (context), pc124-worker-categories-cao-binding-2015-04-10/p-e66567acab60cdc8a8565a3b (cited), pc124-worker-categories-cao-binding-2015-04-10/p-ae9af0b546140dc8994fe9d5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-97bd6450-8ae7-420f-bd35-e9bff2754e74","kind":"amendment","title":"PC 124 worker-categories CAO of 12 June 2014 replaced chapters 3, 4 and 9 of the 2011 agreement from 1 July 2014, restating category II A, IV and foreman rules","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-217e707b42c30b48cca0c5cc","quote":"Artikel 15. Deze CAO treedt in werking op 1 juli 2014 Article 15 La présente CCT entre en vigueur le"},{"id":"e2","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-217e707b42c30b48cca0c5cc","quote":"en vervangt de hoofdstukken 3, 4 en 9 van de CAO l er juillet 2014 et remplace les chapitres 3, 4 et 9 de"},{"id":"e3","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-29428bb129ef0b7681e39688","quote":"ais arbeiders van de categorie II A. comme des ouvriers de la catégorie II A."},{"id":"e4","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-29428bb129ef0b7681e39688","quote":"De chauffeurs van bedrijfsvoertuigen met een laad- Les chauffeurs de véhicules automobiles utilitaires de"},{"id":"e5","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-329bf2281c057d8c08e6b249","quote":"vermogen ontwikkelen van minstens 50 PK, het loon veloppent une puissance de 50 CV au moins, ont à"},{"id":"e6","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-329bf2281c057d8c08e6b249","quote":"minstens twee jaar praktijk hebben (de praktijk- ont une expérience pratique de deux années au"},{"id":"e7","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-0b3f3f55c4cf977d0fece055","quote":"op een uurloon dat ten minste 20% hoger ligt dan het horaire dépassant d'au moins 20% le salaire de l'ou-"},{"id":"e8","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-643781e84eff6d4a22698310","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e9","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-643781e84eff6d4a22698310","quote":"wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,"},{"id":"e10","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-f027bc07e4321f64ce4aee15","quote":"MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD"},{"id":"e11","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-e0e0d220b057ce1e1d426af6","quote":"onder het nummer 123570/CO/124)"},{"id":"e12","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-24e406a644ff851ff24c1896","quote":"1 juli 2014 en vervangt de hoofdstukken III, IV en IX van de collectieve"},{"id":"e13","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e14","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e15","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-816e27f930a336af4d77439a","quote":"De bestuurders van motorvoertuigen met een nuttig"},{"id":"e16","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-816e27f930a336af4d77439a","quote":"draagvermogen van 18 ton en meer worden gelijk-"},{"id":"e17","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-7207cce3b408a1f752c3ca3c","quote":"stuurders van de andere vrachtwagens worden even-"},{"id":"e18","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-7207cce3b408a1f752c3ca3c","quote":"als zij ten minste 3 jaren ervaring hebben."},{"id":"e19","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-e66567acab60cdc8a8565a3b","quote":"De bestuurders van de andere vrachtwagens worden"},{"id":"e20","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-e66567acab60cdc8a8565a3b","quote":"minste 3 jaar ervaring hebben."}],"actor":{"text":"Chapters 3, 4 and 9 of the PC 124 CAO of 13 October 2011 on working conditions (worker categories, classification and foremen).","evidenceIds":["e2"]},"action":{"text":"Were replaced from 1 July 2014 by the CAO of 12 June 2014 on worker categories, which restates among others that drivers of commercial vehicles under 18 tonnes payload are category II A (subject to the 3-year experience rule for lorry drivers in art. 8, see exceptions), that operators of listed machines of at least 50 hp with at least two years' practice receive the category IV wage, and that a qualified foreman is entitled to at least 20% above the category IV wage.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"exceptions":[{"text":"The category II A rule for drivers under 18 tonnes (art. 7, third paragraph) is limited by art. 8 (category III), last paragraph, of the same agreement, repeated in the generally binding annex of the royal decree of 10 April 2015: drivers of motor vehicles of 18 tonnes or more payload are assimilated to category III, and drivers of the other lorries ('andere vrachtwagens', that is lorries under 18 tonnes payload) are also assimilated to category III when they have at least 3 years' experience. A lorry driver under 18 tonnes is therefore category II A only until reaching 3 years' experience. The same rule is recorded in lk-ef249b10-115b-424c-9502-a48d47669865 and, for the 2011 wording, in lk-e6c17041-c675-454d-a202-c4d5122f36b8. Whether every commercial vehicle ('bedrijfsvoertuig') under 18 tonnes, such as a van, is a lorry ('vrachtwagen') in this sense is not settled by the text.","evidenceIds":["e15","e16","e17","e18","e19","e20"]}],"timing":[{"text":"From 1 July 2014.","evidenceIds":["e1","e2"]},{"text":"Agreement 123570/CO/124 of 12 June 2014 was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 29 April 2015), which reproduces the agreement as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement starts on 1 July 2014, less than a year before 29 April 2015, so it binds all PC 124 employers and workers from 1 July 2014.","evidenceIds":["e8","e9","e10","e11","e12","e13","e14"]}],"quantities":[{"text":"18 tonnes; 50 hp; two years' practice; at least +20%; 3 years' experience (lorry drivers under 18 tonnes assimilated to category III).","evidenceIds":["e4","e5","e6","e7","e18","e20"]}],"limitations":["Research package rq-38520710fc24fdff4a0e9ef4b9fa5cf3. The source is a PC 124 sectoral collective labour agreement (CAO/CCT), not legislation. PC 124 CAO of 12 June 2014 on worker categories (123570/CO/124), in force 1 July 2014 for an indefinite period, replacing chapters 3, 4 and 9 of the CAO of 13 October 2011. The archived amendment of 30 September 2019 only adds a category I A case (Art. 5). The royal decree of 10 April 2015 making the 2014 worker-categories agreement generally binding is archived since 9 December 2026 (pc124-worker-categories-cao-binding-2015-04-10); later replacement was not verified.","The restated rules match existing propositions lk-e6c17041-c675-454d-a202-c4d5122f36b8, lk-d8834d9f-1065-4251-bc28-88b037e5f2a0 and lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0 (2011 decree text), which should be read with this replacement; they are not duplicated. The one-year reduced practice period for trained operators is in the source but not analysed. Passage p-217e707b42c30b48cca0c5cc is outside the assigned passages and cited as context.","Research proposition only: not legal advice and no executable rule. Empty arrays do not establish that no conditions, exceptions, timing or quantities exist.","Update 2026-12-09: the royal decree of 10 April 2015 is now archived as pc124-worker-categories-cao-binding-2015-04-10 (Gazette of 29 April 2015, pages 23728 to 23733, Dutch and French in two columns) and was read. It settles the open point on binding force: the first limitation was corrected and a timing entry with quotes from the decree and from art. 32 of the Act of 5 December 1968 was added. The effective date (1 July 2014) is this reader's application of art. 32 to the dates in the decree, for the reviewer to confirm. The claims were not re-compared word for word with the Gazette annex; the articles cited here appear in it under the same numbers. The binding decrees for the amendments of 9 January 2020 (157427: royal decree of 22 June 2020, Gazette of 3 August 2020, pc124-worker-categories-amendment-cao-binding-2020-06-22) and of 20 January 2022 (172483: royal decree of 14 October 2022, Gazette of 22 December 2022, pc124-worker-categories-amendment-cao-binding-2022-10-14) are archived too. Still open: the royal decree binding the amendment of 30 September 2019 (155214; 6 March 2020 according to the posting sheet) is not archived; amendments after 2022 were not searched for.","LR5 improvement 2026-12-11: the point left open on 9 December is settled: the royal decree of 6 March 2020 binding the amendment of 30 September 2019 (155214/CO/124) is archived as pc124-cao-binding-2020-03-06-worker-categories-155214 (Belgian Official Gazette of 13 May 2020; passages p-ba8afcf862e55dadc8dc80f5 and p-97e942f67aa2d19acfc56197 read). Its annexed amendment only adds an indent to art. 5 (category I A, art. 3 of the amendment); like the amendments of 9 January 2020 and 20 January 2022 (art. 5, and art. 6 and new art. 11bis), it leaves arts. 7, 9, 13 and 15 recorded here unchanged. Amendments after 2022 were not searched for.","LR5 improvement 2026-12-11: a full-context reviewer found that the restated category II A rule for drivers under 18 tonnes was given without the counter-rule in art. 8, last paragraph, of the same agreement (drivers of 18 tonnes or more payload, and drivers of other lorries with at least 3 years' experience, are assimilated to category III). An exception quoting the deposited text (p-816e27f930a336af4d77439a, p-7207cce3b408a1f752c3ca3c) and the binding annex of the royal decree of 10 April 2015 (p-e66567acab60cdc8a8565a3b) was added, the action now points to it and the 3-year figure is in the quantities, consistent with the 2011 counterpart lk-e6c17041-c675-454d-a202-c4d5122f36b8. The amendments of 2019, 2020 and 2022 leave art. 8 unchanged.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1

- inputSha256: `115e9d90104ea766f8302c3a24412e22395f21add2b35366caf15254d3470660`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-477c493de4364d36d50e2b60 (context), fps-employment-posting-sheet-pc124-en/p-b42c5c5e1624312c1f06590e (cited), fps-employment-posting-sheet-pc124-en/p-5667e278739321fae39d34b3 (context), fps-employment-posting-sheet-pc124-fr/p-9465024ee3ca76d85f4b172c (context), fps-employment-posting-sheet-pc124-fr/p-96fb8e07d1421538dc84a3f1 (cited), fps-employment-posting-sheet-pc124-fr/p-a870c1b45e7d3a0799c769cc (cited), fps-employment-posting-sheet-pc124-fr/p-de44c6505a121e51502e2df0 (context), unified-status-act-2013-12-26/p-68cf02870ed91a1991a423aa (context), unified-status-act-2013-12-26/p-2185028e0bced4241a3cb164 (cited), unified-status-act-2013-12-26/p-cd367900023ca5b5fe4ebe1e (context), unified-status-act-2013-12-26/p-654313e464857f4a8a2e7f26 (context), unified-status-act-2013-12-26/p-bd45ff9525870db90fe97418 (cited), unified-status-act-2013-12-26/p-310075acd72bd755dcf9c7f6 (context), unified-status-act-2013-12-26/p-edf99391c00c44c565054b5d (context), unified-status-act-2013-12-26/p-5c4a9b47f4d1d138bbea1eca (cited), unified-status-act-2013-12-26/p-47141779587a13949be5ac3f (context), pc124-cao-2007-09-13-fixed-term-replacement-contracts/p-946f52437c3b8bf22358db00 (context), pc124-cao-2007-09-13-fixed-term-replacement-contracts/p-ed895d3aa7c10f178f560e68 (cited), pc124-cao-2007-09-13-fixed-term-replacement-contracts/p-93f3b199ebb686bcf71e5522 (cited), pc124-cao-2007-09-13-fixed-term-replacement-contracts/p-c0d8cfbdc1b366bdf15f091f (cited), pc124-cao-2007-09-13-fixed-term-replacement-contracts/p-bd9f5cb22e259ab03adecdc3 (cited), pc124-cao-binding-2008-05-18-fixed-term-replacement-85650/p-3fd745d2b4413e5fd7d7829b (cited), pc124-cao-binding-2008-05-18-fixed-term-replacement-85650/p-d63419f2cb3a498264218d84 (context), pc124-cao-binding-2008-05-18-fixed-term-replacement-85650/p-2e175a955f8d08087c488039 (cited), pc124-cao-binding-2008-05-18-fixed-term-replacement-85650/p-8fc179b92b0f2ce768c008cd (context), pc124-cao-binding-2008-05-18-fixed-term-replacement-85650/p-db978f72ddc1ffc78d53e1f1 (cited), pc124-cao-binding-2008-05-18-fixed-term-replacement-85650/p-1ed05876ecd27c77b29ae978 (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-cao-binding-2008-05-18-fixed-term-replacement-85650/p-b1795aef548165053468b9ae (context), pc124-cao-binding-2008-05-18-fixed-term-replacement-85650/p-23a7bc427457fe23d6738c9b (cited), fps-employment-posting-sheet-pc124-nl/p-f8c1742789f3c973337305d5 (context), fps-employment-posting-sheet-pc124-nl/p-c3ae467862c992d21a3236fe (cited), fps-employment-posting-sheet-pc124-nl/p-7887b7561a443442f336a316 (cited), fps-employment-posting-sheet-pc124-nl/p-214dfc248a27a1d65d432142 (context), employment-contracts-act-1978/p-338c65a89b82c464c2010fef (context), employment-contracts-act-1978/p-1f301fb5cb41c4ecdc16a91e (cited), employment-contracts-act-1978/p-48db36317e5d7756c02bcdec (cited), employment-contracts-act-1978/p-39beb5ef41a41f434b5ce2b0 (context), unified-status-act-2013-12-26/p-259cbe16b268befac66c9bd3 (context), unified-status-act-2013-12-26/p-121cac168b882ef0e255ed53 (cited), unified-status-act-2013-12-26/p-685c522352731d4143c80b7f (cited), unified-status-act-2013-12-26/p-4d493570f69d3307b88bc988 (cited), unified-status-act-2013-12-26/p-550aad9ed9b25c6984267dea (context), collective-agreements-act-1968/p-8b75a0431d13a6a55096730e (context), collective-agreements-act-1968/p-bc10252bc45e4d02fd929953 (cited), collective-agreements-act-1968/p-ddafc1f45f920c9184e1b48c (context), collective-agreements-act-1968/p-3c6444b488166fbcc6140a58 (context), collective-agreements-act-1968/p-920f95048c6992602c4a3b16 (cited), collective-agreements-act-1968/p-2f84901b25f47bcff4ec264d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1","kind":"obligation","title":"PC 124 (agreement 85650 of 13 September 2007): seniority under earlier fixed-term or replacement contracts with the same employer counts for the wage scale and, in the agreement's text, the notice period (for notices from 1 January 2014 the statutory notice rules of arts. 37/2-37/4 of the Employment Contracts Act govern; effect of the agreement on notice unknown); no new probationary period after such contracts of at least 6 months for the same job (only for contracts begun before 2014)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-b42c5c5e1624312c1f06590e","quote":"The seniority of a manual worker who, after a fixed-term contract or a replacement contract, is hired"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-b42c5c5e1624312c1f06590e","quote":"No new probationary period can be agreed upon if, after several fixed-term or replacement contracts"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-b42c5c5e1624312c1f06590e","quote":"This CLA comes into effect on 1 November 2007 for an indefinite period."},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-96fb8e07d1421538dc84a3f1","quote":"L'ancienneté d'un ouvrier qui, à l'issue d'un contrat à durée déterminée ou d'un contrat de"},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-a870c1b45e7d3a0799c769cc","quote":"Une nouvelle période d'essai ne peut être convenue, si à l'issue de plusieurs contrats à durée"},{"id":"e6","sourceId":"unified-status-act-2013-12-26","passageId":"p-2185028e0bced4241a3cb164","quote":"Art. 71. De proefbedingen opgenomen in een arbeidsovereenkomst waarvan de uitvoering een aanvang heeft genomen"},{"id":"e7","sourceId":"unified-status-act-2013-12-26","passageId":"p-2185028e0bced4241a3cb164","quote":"blijven hun gevolgen behouden tot het verstrijken van deze bedingen en de regels die gelden tot 31 december 2013 worden toegepast op deze proefbedingen tot het verstrijken van deze bedingen."},{"id":"e8","sourceId":"unified-status-act-2013-12-26","passageId":"p-bd45ff9525870db90fe97418","quote":"Art. 28. Artikel 48 van dezelfde wet wordt opgeheven."},{"id":"e9","sourceId":"unified-status-act-2013-12-26","passageId":"p-5c4a9b47f4d1d138bbea1eca","quote":"Deze wet treedt in werking op 1 januari 2014, met uitzondering van artikel 96"},{"id":"e10","sourceId":"pc124-cao-2007-09-13-fixed-term-replacement-contracts","passageId":"p-ed895d3aa7c10f178f560e68","quote":"van toepassing op de werkgevers en de arbeiders travail s'applique aux employeurs et aux ouvriers"},{"id":"e11","sourceId":"pc124-cao-2007-09-13-fixed-term-replacement-contracts","passageId":"p-93f3b199ebb686bcf71e5522","quote":"Artikel 2. De anciënniteit van een arbeider die bij Article 2. L'ancienneté d'un ouvrier qui, à l'issue\neenzelfde werkgever, na afloop van een contract d'un contrat à durée déterminée ou d'un contrat de\nvan bepaalde duur of een vervangingsovereen- remplacement, est engagé chez le même\nkomst wordt aangeworven met een contract van employeur dans le cadre d'un contrat à durée\nonbepaalde duur, wordt mee in rekening genomen indéterminée, est prise en considération pour la\nvoor de vaststelling van het loonbarema en van de fixation du barème salarial et du délai de préavis.\nopzeggingstermijn."},{"id":"e12","sourceId":"pc124-cao-2007-09-13-fixed-term-replacement-contracts","passageId":"p-c0d8cfbdc1b366bdf15f091f","quote":"Artikel 3. Er kan geen nieuwe proefperiode Article 3. Une nouvelle période d'essai ne peut\nworden overeengekomen indien een arbeider na être convenue, si à l'issue de plusieurs contrats à\nafloop van opeenvolgende contracten van durée déterminée ou de remplacement de 6 mois\nbepaalde duur of vervangingsovereenkomsten van au moins, un ouvrier est engagé pour la même\ntelkens minstens 6 maanden, voor dezelfde functie fonction avec un contrat à durée indéterminée.\nwordt aangeworven in een contract van\nonbepaalde duur."},{"id":"e13","sourceId":"pc124-cao-2007-09-13-fixed-term-replacement-contracts","passageId":"p-bd9f5cb22e259ab03adecdc3","quote":"treedt in werking op 1 november 2007. travail entre en vigueur le 1 er novembre 2007."},{"id":"e14","sourceId":"pc124-cao-2007-09-13-fixed-term-replacement-contracts","passageId":"p-bd9f5cb22e259ab03adecdc3","quote":"Zij wordt gesloten voor een onbepaalde tijd met Elle est conclue pour une durée indéterminée,"},{"id":"e15","sourceId":"pc124-cao-2007-09-13-fixed-term-replacement-contracts","passageId":"p-bd9f5cb22e259ab03adecdc3","quote":"in achtneming van een opzeggingstermijn van zes moyennant un préavis de six mois. La"},{"id":"e16","sourceId":"pc124-cao-binding-2008-05-18-fixed-term-replacement-85650","passageId":"p-3fd745d2b4413e5fd7d7829b","quote":"BELGISCH STAATSBLAD — 03.07.2008"},{"id":"e17","sourceId":"pc124-cao-binding-2008-05-18-fixed-term-replacement-85650","passageId":"p-3fd745d2b4413e5fd7d7829b","quote":"18 MEI 2008. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e18","sourceId":"pc124-cao-binding-2008-05-18-fixed-term-replacement-85650","passageId":"p-2e175a955f8d08087c488039","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e19","sourceId":"pc124-cao-binding-2008-05-18-fixed-term-replacement-85650","passageId":"p-3fd745d2b4413e5fd7d7829b","quote":"tember 2007, gesloten in het Paritair Comité voor het bouwbedrijf,"},{"id":"e20","sourceId":"pc124-cao-binding-2008-05-18-fixed-term-replacement-85650","passageId":"p-1ed05876ecd27c77b29ae978","quote":"Art. 4. Deze collectieve arbeidsovereenkomst treedt in werking op"},{"id":"e21","sourceId":"pc124-cao-binding-2008-05-18-fixed-term-replacement-85650","passageId":"p-1ed05876ecd27c77b29ae978","quote":"1 november 2007."},{"id":"e22","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e23","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e24","sourceId":"pc124-cao-binding-2008-05-18-fixed-term-replacement-85650","passageId":"p-23a7bc427457fe23d6738c9b","quote":"wordt mee in rekening genomen voor de vaststelling van het loon-"},{"id":"e25","sourceId":"pc124-cao-binding-2008-05-18-fixed-term-replacement-85650","passageId":"p-23a7bc427457fe23d6738c9b","quote":"barema en van de opzeggingstermijn."},{"id":"e26","sourceId":"pc124-cao-binding-2008-05-18-fixed-term-replacement-85650","passageId":"p-db978f72ddc1ffc78d53e1f1","quote":"bepaalde duur of vervangingsovereenkomsten van telkens minstens"},{"id":"e27","sourceId":"pc124-cao-binding-2008-05-18-fixed-term-replacement-85650","passageId":"p-1ed05876ecd27c77b29ae978","quote":"ze te allen tijde kan worden aangepast aan bepalingen van andere in het"},{"id":"e28","sourceId":"fps-employment-posting-sheet-pc124-nl","passageId":"p-c3ae467862c992d21a3236fe","quote":"wordt mee in rekening genomen voor de vaststelling van het loonbarema."},{"id":"e29","sourceId":"fps-employment-posting-sheet-pc124-nl","passageId":"p-7887b7561a443442f336a316","quote":"opeenvolgende contracten van bepaalde duur of vervangingsovereenkomsten van telkens minstens 6"},{"id":"e30","sourceId":"fps-employment-posting-sheet-pc124-nl","passageId":"p-7887b7561a443442f336a316","quote":"CAO van 13 september 2007 (85650) (K.B. 18/05/2008 - B.S. 03/07/2008)"},{"id":"e31","sourceId":"employment-contracts-act-1978","passageId":"p-1f301fb5cb41c4ecdc16a91e","quote":"Art. 37/3. [1 Van de opzeggingstermijnen bepaald in artikel 37/2, kan niet worden afgeweken bij een collectieve arbeidsovereenkomst gesloten in een paritair"},{"id":"e32","sourceId":"employment-contracts-act-1978","passageId":"p-1f301fb5cb41c4ecdc16a91e","quote":"(1)<Ingevoegd bij W 2013-12-26/08, art. 4, 080; Inwerkingtreding : 01-01-2014>"},{"id":"e33","sourceId":"employment-contracts-act-1978","passageId":"p-48db36317e5d7756c02bcdec","quote":"De opzeggingstermijnen worden berekend met inachtneming van de verworven"},{"id":"e34","sourceId":"employment-contracts-act-1978","passageId":"p-48db36317e5d7756c02bcdec","quote":"de periode gedurende dewelke de werknemer ononderbroken in dienst is gebleven van dezelfde onderneming."},{"id":"e35","sourceId":"employment-contracts-act-1978","passageId":"p-48db36317e5d7756c02bcdec","quote":"Wanneer de opzegging wordt gegeven door de werkgever, komt bovendien de vroegere periode van tewerkstelling, die een werknemer als uitzendkracht heeft verricht bij de werkgever in de hoedanigheid van gebruiker"},{"id":"e36","sourceId":"unified-status-act-2013-12-26","passageId":"p-121cac168b882ef0e255ed53","quote":"wordt vastgesteld door de twee termijnen die berekend worden zoals respectievelijk bepaald in de artikelen 68 en 69, op te tellen."},{"id":"e37","sourceId":"unified-status-act-2013-12-26","passageId":"p-685c522352731d4143c80b7f","quote":"Die termijn wordt vastgesteld op basis van de wettelijke, reglementaire en conventionele regels die gelden op 31 december 2013"},{"id":"e38","sourceId":"unified-status-act-2013-12-26","passageId":"p-4d493570f69d3307b88bc988","quote":"De termijn wordt vastgesteld volgens de wettelijke of reglementaire regels die gelden op het ogenblik van de kennisgeving van de opzegging."},{"id":"e40","sourceId":"collective-agreements-act-1968","passageId":"p-bc10252bc45e4d02fd929953","quote":"1. strijdig zijn met de dwingende bepalingen van wetten, besluiten en in Belgi"},{"id":"e41","sourceId":"collective-agreements-act-1968","passageId":"p-920f95048c6992602c4a3b16","quote":"1. de dwingende bepalingen van de wet;"}],"actor":{"text":"Employer that hires a PC 124 manual worker on an open-ended contract after fixed-term or replacement contracts with the same employer.","evidenceIds":["e1","e4","e10","e11"]},"action":{"text":"Must take the earlier seniority into account for the wage scale. Art. 2 of the agreement also counts it for the notice period; for a notice given from 1 January 2014 that limb is not a validated current obligation, because the statute fixes the notice periods and the seniority they are based on and a joint-committee agreement cannot deviate from those periods (see the fourth timing entry).","evidenceIds":["e1","e4","e11","e24","e25","e28","e31","e33","e34"]},"conditions":[{"text":"No new probationary period may be agreed if, after several fixed-term or replacement contracts of at least 6 months, the worker is hired for the same job on an open-ended contract (art. 3 of the agreement). The Dutch text of the agreement (also in the Gazette annex) and the Dutch posting sheet are more precise than the French text and the English and French sheets: successive contracts ('opeenvolgende') of at least 6 months each ('telkens minstens 6 maanden').","evidenceIds":["e2","e5","e12","e26","e29"]}],"timing":[{"text":"CLA of 13 September 2007 (85650), in effect from 1 November 2007 for an indefinite period (art. 4 of the agreement; the deposited text adds that either party may terminate it with six months' notice; the Gazette annex instead says it may at any time be brought into line with other agreements of the joint committee).","evidenceIds":["e3","e13","e14","e15","e27"]},{"text":"Probation after 2013: the Act of 26 December 2013, in force 1 January 2014, repealed art. 48 of the Employment Contracts Act (art. 28) and lets probation clauses in contracts whose performance began before 1 January 2014 keep their effects until they expire, under the rules that applied until 31 December 2013 (art. 71). The ban on a new probationary period in this agreement therefore only has an object for clauses from before 2014.","evidenceIds":["e6","e7","e8","e9"]},{"text":"Binding force: agreement 85650/CO/124 was made generally binding by the royal decree of 18 May 2008 (Gazette of 3 July 2008), which reproduces the agreement as annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement starts on 1 November 2007, less than a year before 3 July 2008, so it binds all PC 124 employers and manual workers from 1 November 2007.","evidenceIds":["e16","e17","e18","e19","e20","e21","e22","e23","e30"]},{"text":"Notice period from 1 January 2014: art. 37/3 of the Employment Contracts Act (inserted by art. 4 of the Act of 26 December 2013, in force 1 January 2014) provides that no collective agreement concluded in a joint committee may deviate from the notice periods of art. 37/2. Art. 37/4 computes them on the seniority acquired when the notice starts, meaning the period of uninterrupted service with the same undertaking, plus, for notice by the employer, up to one year of earlier work as an agency worker with that employer as user. For contracts that began before 1 January 2014, the employer's notice is the sum of two parts (art. 67 of the Act of 26 December 2013): the first based on uninterrupted service acquired on 31 December 2013 and the statutory, regulatory and conventional rules applying on that date (art. 68), the second based on uninterrupted service from 1 January 2014 and only the statutory or regulatory rules applying when notice is given (art. 69). Clauses of a collective agreement contrary to mandatory statute are void (art. 9 of the Act of 5 December 1968), and mandatory statute ranks above a generally binding agreement (art. 51). On these texts the statutory seniority of art. 37/4 is the default for a notice given from 1 January 2014; whether art. 2 of 85650 can still add earlier, interrupted fixed-term or replacement periods (for the second part, or for a contract begun from 2014) is unknown, as is its effect on the first part under art. 68. Where the earlier contracts followed each other without interruption, the service may already be uninterrupted under art. 37/4; that depends on facts and case law not read here. The wage-scale limb is not affected by these articles.","evidenceIds":["e31","e32","e33","e34","e35","e36","e37","e38","e9","e40","e41","e11","e24","e25"]}],"limitations":["Research packages rq-71b508a05695838280846127844d2d4f, rq-7ced6afe4056f7cb5631b0145eae8fc5 (batch P1-034). Passages cited as surrounding context or as the parallel language version, outside these packages: p-a870c1b45e7d3a0799c769cc.","Source: FPS Employment (FOD WASO) posting information sheet for joint committee 124, English version (latest modification 13/10/2026) and FPS Employment (SPF ETCS) posting information sheet for joint committee 124, French version (dernière adaptation 13/10/2026). Official guidance (INSTRUCTION), not law: it summarises collective labour agreements (CLAs) and royal decrees of joint committee 124. Check the underlying CLA text, the royal decree declaring it generally binding, its Gazette publication and later amendments before relying on this reading.","Probation clauses were abolished for contracts starting from 1 January 2014 by the Act of 26 December 2013 (see the update of 9 December 2026 below). FR p-a870c1b45e7d3a0799c769cc is context outside the packages.","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions.","Update 2026-12-09: the Act of 26 December 2013 is now archived (unified-status-act-2013-12-26) and was read. It settles the point this proposition left unverified: art. 28 repeals art. 48 of the Employment Contracts Act (marked as repealed from 1 January 2014 in the archived consolidated Act) and art. 41 repeals art. 67; art. 71 keeps only the probation clauses of contracts that started before 1 January 2014; arts. 13 and 18 to 20 replace 'during the probation period' by 'during the first six months' in other articles. What remains of probation in the Act is the first three working days of a student contract (art. 127 as replaced by art. 22) and the rule for temporary agency work (art. 74). So the probation sentence of the 2007 agreement has no practical effect for contracts started from 1 January 2014; the seniority sentence (wage scale and notice) is not affected. Still open: the text of agreement 85650 and its binding royal decree are not archived [the text is archived since the second update of 2026-12-09 below; the decree is not]; the wording of art. 48 before its repeal is not in the archive; how the agreement's seniority rule relates to art. 37/4 of the Employment Contracts Act (seniority for notice is the uninterrupted service with the same undertaking) was not analysed.","Update 2026-12-09 (second): the deposited text of the agreement of 13 September 2007 (pc124-cao-2007-09-13-fixed-term-replacement-contracts, registration 85650/CO/124, one page, Dutch and French in two columns) is now archived and was read in full (arts. 1 to 4). It settles that the sheets render the agreement correctly: art. 1 (employers and manual workers of the joint committee for construction), art. 2 (seniority counted for the wage scale and the notice period when the same employer hires the worker on an open-ended contract after a fixed-term or replacement contract), art. 3 (no new probationary period) and art. 4 (in force 1 November 2007, indefinite period, terminable with six months' notice). One nuance was added to the condition: the Dutch text of art. 3 requires successive contracts of at least 6 months each, where the French text and both sheets say 'several contracts of at least 6 months'. The quotes from the agreement are taken from a two-column extraction, so Dutch and French fragments alternate on each line; read the original PDF. Still open: the royal decree of 18 May 2008 declaring the agreement generally binding (Belgian Official Gazette of 3 July 2008, according to the FOD WASO search recorded in the source registry) is not in the copy and not archived; later amendments or termination of the agreement were not searched; the wording of art. 48 of the Employment Contracts Act before its repeal is not in the archive; the relation of art. 2 to art. 37/4 of the Employment Contracts Act was not analysed.","Update 2026-12-10: the royal decree of 18 May 2008 is now archived as pc124-cao-binding-2008-05-18-fixed-term-replacement-85650 (Gazette of 3 July 2008, edition 4, Dutch and French in two columns) and was read. It settles the point left open on 9 December: agreement 85650 is generally binding, from 1 November 2007 under art. 32 (a timing entry was added); the annex has art. 2 with both the wage scale and the notice period ('van het loonbarema en van de opzeggingstermijn') and art. 3 with 'telkens minstens 6 maanden'. One difference with the deposited text: the annex's art. 4 does not have the six-month notice for termination but says the agreement may at any time be brought into line with other agreements of the committee; the timing entry now records both. The Dutch posting sheet (fps-employment-posting-sheet-pc124-nl, passages p-c3ae467862c992d21a3236fe and p-7887b7561a443442f336a316) is also archived: it follows the Dutch text in art. 3 ('telkens minstens 6 maanden'), but its art. 2 mentions only the wage scale ('loonbarema') and leaves out the notice period, which the English and French sheets and the binding annex include. The effective dates are this reader's application of art. 32, for the reviewer to confirm. Still open: later amendments or termination of the agreement were not searched; the relation of art. 2 to art. 37/4 of the Employment Contracts Act and to the PC 124 notice-period decrees (pc124-notice-periods-royal-decree-2012-12-10, archived on 10 December) was not analysed.","LR5 improvement 2026-12-11: currency of the notice-period limb. Arts. 37/3 and 37/4 of the Employment Contracts Act (employment-contracts-act-1978, passages p-1f301fb5cb41c4ecdc16a91e and p-48db36317e5d7756c02bcdec), arts. 67 to 69 of the Act of 26 December 2013 (p-121cac168b882ef0e255ed53, p-685c522352731d4143c80b7f, p-4d493570f69d3307b88bc988) and arts. 9 and 51 of the Act of 5 December 1968 were read and cited (fourth timing entry, unresolved reference). The title and action no longer present the notice-period limb, or the probation limb, as current rules for every contract: the wage-scale limb stands; for notices from 1 January 2014 the statutory seniority of art. 37/4 is the default and the agreement's effect on notice is unknown; the probation limb concerns only contracts begun before 2014. The record was not split (the reviewers allowed a title fix instead). Under D-047877e9 the question whether art. 2 of 85650 can still lengthen a notice may need one open-question register entry with both readings; this improvement did not edit the register. Flie must not compute a notice period from the agreement's seniority without the company administrator's own recorded value, and never as validated compliance. This supersedes the 'not analysed' notes on art. 37/4 in the updates above.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"unresolvedReferences":[{"type":"CONFLICTS_WITH","citation":"Employment Contracts Act of 3 July 1978, arts. 37/2 to 37/4 (notice periods, no deviation by joint-committee agreement, seniority as uninterrupted service), and arts. 67 to 69 of the Act of 26 December 2013 (notice for contracts begun before 2014)","sourceId":"employment-contracts-act-1978","evidenceIds":["e31","e33","e34","e36","e37","e38"],"note":"No proposition records arts. 37/2 to 37/4 yet. The notice-period limb of art. 2 of agreement 85650 may conflict with them for notices from 1 January 2014; the probation limb is bounded separately by art. 71 of the Act of 26 December 2013."}]}
```

## lk-a82a0bfb-4ea3-432e-b293-e200488e98bd

- inputSha256: `5eb707150d5f46852162e32bffb40b153acb4799ce57cfa0d1b476b6968df0c0`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-a/p-cebd4326e27a88f31b4785d2 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-dc569a3834620489a02da508 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-678ef1314d89a07e1761b99f (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-24a1683fb97071a42659221f (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-62a424969c50b5880c737b80 (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-3a91be3ac39eb5894fabed00 (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-92a00f778fd0a8e5a16bcb0a (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-4a9e5ea5e179cd4bc81ce6b5 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-c2c0ae38e398888d86f59aae (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-0da968be700c53621d3c56b2 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-413664857022c437399ab350 (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-79954457e6b2d80951e2e9bf (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-c2885f53596d5e439543c582 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-98757d8e8c1759f5d686f794 (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-690f3e0d762ca1fef3c8bb73 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-3874b65e820b4486bed8247a (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-5b2d817a0ef729f2b1a03ed0 (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-d7cb1aed208936c2a13a36d8 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-27888d2c0a0489815e29e4f5 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-13894706699c67e8ae12d0c3 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-2e0e9c2149be74c81b5839dc (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-d48b0ff3e2349efc67b77c9a (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-f570259461c14d93bcf677e9 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a82a0bfb-4ea3-432e-b293-e200488e98bd","kind":"financial","title":"PC 124 board and lodging allowance amounts and quarterly indexation","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-dc569a3834620489a02da508","quote":"- huisvestingsvergoeding : 11,71 EUR;"},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-dc569a3834620489a02da508","quote":"- kostvergoeding : 24,21 EUR."},{"id":"e3","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-dc569a3834620489a02da508","quote":"Deze bedragen worden bij het begin van elk kwartaal aangepast aan de evolutie van het indexcijfer der consumptieprijzen. De nieuwe bedragen van de vergoedingen zijn gelijk aan de basisbedragen vermenigvuldigd met het nieuwe indexcijfer en gedeeld door het aanvangsindexcijfer."},{"id":"e4","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-dc569a3834620489a02da508","quote":"- het aanvangsindexcijfer : 114,48."},{"id":"e5","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-dc569a3834620489a02da508","quote":"- het nieuwe indexcijfer : het gemiddelde van de indexcijfers van de consumptieprijzen voor de eerste 2 maanden van het kwartaal voorgaand aan het kwartaal waarin de aanpassing gebeurt;"},{"id":"e6","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-dc569a3834620489a02da508","quote":"a) verhoging of verlaging met 0,02 EUR voor de huisvestingsvergoeding;"},{"id":"e7","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-dc569a3834620489a02da508","quote":"b) verhoging of verlaging met 0,05 EUR voor de kostvergoeding."},{"id":"e8","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-dc569a3834620489a02da508","quote":"De vergoedingen geldig vanaf 1 januari 2011 bedragen :"},{"id":"e9","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-62a424969c50b5880c737b80","quote":"De vergoedingen geldig vanaf 1 juli 2014 bedragen :"},{"id":"e10","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-62a424969c50b5880c737b80","quote":"- huisvestingsvergoeding : 12,47 EUR;"},{"id":"e11","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-62a424969c50b5880c737b80","quote":"- kostvergoeding : 26,11 EUR."},{"id":"e12","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-62a424969c50b5880c737b80","quote":"″het aanvangsindexcijfer″ : 100,355."},{"id":"e13","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-62a424969c50b5880c737b80","quote":"Deze bedragen worden bij het begin van elk kwartaal aangepast aan"},{"id":"e14","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-3a91be3ac39eb5894fabed00","quote":"a) verhoging of verlaging met 0,02 EUR voor de huisvestings-"},{"id":"e15","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-3a91be3ac39eb5894fabed00","quote":"b) verhoging of verlaging met 0,05 EUR voor de kostvergoeding."},{"id":"e16","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-c2c0ae38e398888d86f59aae","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e17","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-413664857022c437399ab350","quote":"MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD 23725"},{"id":"e18","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-98757d8e8c1759f5d686f794","quote":"onder het nummer 123026/CO/124)"},{"id":"e19","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-5b2d817a0ef729f2b1a03ed0","quote":"1 juli 2014 en vervangt de hoofdstukken XI, XIV, XVI en XVII van de"},{"id":"e20","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-5b2d817a0ef729f2b1a03ed0","quote":"Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat"},{"id":"e21","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e22","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e23","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-cebd4326e27a88f31b4785d2","quote":"Art. 31. Wanneer de arbeider werkzaam is op een werkplaats die zo ver van zijn woonplaats verwijderd is, dat hi] onmogelijk dagelijks naar huis kan terugkeren, moet de werkgever hem naar behoren kost en huisvesting verstrekken."},{"id":"e24","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-dc569a3834620489a02da508","quote":"Art. 32. De werkgever kan zich door uitkering van een vergoeding voor kost en huisvesting per werkdag, van de verplichting voorzien bij artikel 31 kwijten."},{"id":"e25","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-24a1683fb97071a42659221f","quote":"telle distance de son domicile qu’il ne peut rentrer journellement chez ver van zijn woonplaats verwijderd is, dat hij onmogelijk dagelijks naar"},{"id":"e26","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-62a424969c50b5880c737b80","quote":"Art. 5. De werkgever kan zich door uitkering van een vergoeding"},{"id":"e27","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-2e0e9c2149be74c81b5839dc","quote":"Inhoudstafel van 11 oktober 2012"},{"id":"e28","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-d48b0ff3e2349efc67b77c9a","quote":"20 SEPTEMBER 2012. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 13 oktober 2011"},{"id":"e29","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"}],"actor":{"text":"PC 124 employers paying the per-working-day allowance instead of providing board and lodging (Art. 31-32).","evidenceIds":["e1","e2"]},"action":{"text":"Pay a lodging allowance and a board allowance per working day, indexed quarterly.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Applies where the worker is employed on a worksite so far from his home that he cannot return home daily, so that the employer must provide proper board and lodging, and the employer chooses to discharge that duty by paying the per-working-day allowances instead (2011 arts. 31-32; arts. 4-5 of agreement 123026/CO/124 from 1 July 2014).","evidenceIds":["e23","e24","e25","e26"]},{"text":"Until 30 June 2014: new amount = base amount (1 January 2011) x new index / starting index 114.48; the new index is the average consumer price index of the first two months of the preceding quarter.","evidenceIds":["e3","e4","e5"]},{"text":"Amounts are only adjusted when indexation changes them by at least 0.02 EUR (lodging) or 0.05 EUR (board).","evidenceIds":["e6","e7"]}],"timing":[{"text":"Base amounts valid from 1 January 2011; adjusted at the start of each quarter. For employers outside the signatory organisations the 2011 wording applied only from 11 October 2011: the royal decree of 20 September 2012 making the agreement generally binding was published in the Belgian Official Gazette of 11 October 2012, and under art. 32 of the Act of 5 December 1968 it cannot take effect more than one year before its publication; before that the agreement bound only the signatory organisations and their member employers, from its entry into force (art. 19, 1° of that Act).","evidenceIds":["e3","e8","e28","e27","e29","e21","e22"]},{"text":"Arts. 31-32 of the agreement of 13 October 2011 (chapter XVI) applied until 30 June 2014. From 1 July 2014 art. 8 of the PC 124 agreement of 12 June 2014 on various working conditions (123026/CO/124, indefinite duration) replaces chapters XI, XIV, XVI and XVII of the 2011 agreement, and art. 5 of the 2014 agreement sets new base amounts valid from 1 July 2014. That agreement was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 29 April 2015), which reproduces it as its annex; under art. 32 of the Act of 5 December 1968 the decree takes effect from the agreement's entry into force but never more than one year before its publication, so from 1 July 2014.","evidenceIds":["e9","e16","e17","e18","e19","e20","e21","e22"]}],"quantities":[{"text":"Until 30 June 2014: lodging allowance 11.71 EUR and board allowance 24.21 EUR per working day (1 January 2011 base).","evidenceIds":["e1","e2"]},{"text":"From 1 July 2014 (art. 5 of agreement 123026/CO/124, generally binding): lodging allowance 12.47 EUR and board allowance 26.11 EUR per working day as base amounts, adjusted at the start of each quarter to the consumer price index on starting index 100.355, with the same method (average index of the first two months of the preceding quarter) and the same 0.02 EUR (lodging) and 0.05 EUR (board) adjustment steps.","evidenceIds":["e9","e10","e11","e12","e13","e14","e15"]}],"limitations":["Archived Belgisch Staatsblad text of the royal decree of 20 September 2012 making binding the PC 124 collective agreement of 13 October 2011 on working conditions (in force 1 January 2011, indefinite duration per Art. 35). Chapter XVI (arts. 31-32) and its 2011 amounts were replaced from 1 July 2014 by art. 5 of agreement 123026/CO/124 (see timing and the 2014 quantities).","The 2011 amounts are historical; the 2014 base amounts are indexed quarterly, so neither is a current rate. The indexed amounts for a given quarter were not computed from index figures here; the October 2026 amounts (EUR 16.95 and EUR 35.48) come only from the FPS Employment posting sheet (guidance).","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule.","[Superseded by the LR5 improvement of 2026-12-11 (re-review): 'probably historical; do not use as the current rule' no longer holds, since the record now carries the current base amounts of art. 5 of agreement 123026/CO/124 from 1 July 2014 (see legalValidity and lifecycle); text kept for history.] Follow-up 2026-12-09: probably historical; do not use as the current rule. The FPS Employment posting sheet for PC 124 (guidance, EN and FR, latest modification 13/10/2026, passages p-c4d553fb5bbca9df40fa5cb1, p-39503ec3858501d21cafc093, p-c159ab0b42f9f54164fee580; FR p-ac99cfdccdfe9ea8d0499e3b, p-1eff2d88249700b155883a44) gives board and lodging under a PC 124 agreement of 12 June 2014 (123026/CO/124), in force 1 July 2014 for an indefinite period, made binding, according to the sheet, by royal decree of 21 April 2015 (Gazette 8 May 2015). [Corrected 2026-12-10: the agreement and its binding decree are now archived; it replaced chapter XVI, and the decree is of 10 April 2015, Gazette 29 April 2015.] The current rule as the sheet gives it is lk-d942da52-c3f2-494c-b5a4-cb5241019c29 (guidance); for posted workers see lk-506b6c2c-6180-44c1-8489-fe60bf28ba48. As summarised by the sheet, the 2014 agreement sets new base amounts from 1 July 2014 (EUR 12.47 lodging, EUR 26.11 board, starting index 100.355, indexed quarterly; EUR 16.95 and EUR 35.48 in October 2026), replacing the 2011 amounts and index 114.48.","Update 2026-12-10 (Opus): the PC 124 agreement of 12 June 2014 on various working conditions (123026/CO/124) is archived as pc124-cao-2014-06-12-board-lodging and was read. Its art. 8 puts it in force on 1 July 2014 and replaces chapters 11, 14, 16 and 17 of the agreement of 13 October 2011 (protective clothing, tools, board and lodging, medical selection and tachograph). Board and lodging is chapter 16 (arts. 31-32), not chapter 14 as the follow-up above says. Art. 5 of the 2014 agreement sets new base amounts from 1 July 2014 (EUR 12.47 lodging, EUR 26.11 board, starting index 100.355) with the same quarterly indexation and the same EUR 0.02 and EUR 0.05 steps, so the 2011 amounts and index recorded here are history from 1 July 2014; its binding royal decree is now archived (see the follow-up of 2026-12-10).","Follow-up 2026-12-10: the royal decree of 10 April 2015 making agreement 123026/CO/124 generally binding is now archived as pc124-cao-binding-2015-04-10-working-conditions-123026 (Gazette of 29 April 2015, pages 23725 to 23728, French and Dutch in two columns) and was read; a timing entry quoting it and art. 32 of the Act of 5 December 1968 was added, together with a quantities entry for the 2014 base amounts, index and steps quoted from the Gazette; the 2011 condition and amounts are now marked as applying until 30 June 2014. This replaces the earlier statements that the 2014 agreement or its binding decree was not archived or not checked. The decree date and Gazette date in the FPS Employment posting sheet (guidance: royal decree of 21 April 2015, Gazette 8 May 2015) are wrong; the Gazette shows 10 April 2015 and 29 April 2015. The effective date from 1 July 2014 is this reader's application of art. 32, for the reviewer to confirm. The only later amendment of 123026 seen in the archive is the agreement of 30 September 2019 (155211/CO/124, printed on the first page of pc124-cao-binding-2020-03-06-worker-categories-155214, passage p-96e003066a128ab2a4de4261), which adds a chapter Vbis (code 95 driver training costs borne by the employer, from 1 September 2019) and changes nothing else; amendments after 2019 were not searched for.","LR5 improvement 2026-12-11: a condition now states the trigger of the underlying duty (worksite too far from home to return daily, 2011 art. 31 and 2014 art. 4) and that paying the allowances is the employer's option to discharge the board-and-lodging duty (2011 art. 32 and 2014 art. 5, 'kan zich ... kwijten'), with quotations from both texts.","LR5 improvement 2026-12-11 (re-review of package lp-3d277fcbb4253fbde9776d6a): the 2011 dating now separates the agreement's own entry into force (1 January 2011, Art. 35; binding on the signatory organisations and their member employers under art. 19, 1° of the Act of 5 December 1968) from its generally binding effect: the royal decree of 20 September 2012 was published in the Belgian Official Gazette of 11 October 2012 (passage p-2e0e9c2149be74c81b5839dc, 'Inhoudstafel van 11 oktober 2012'), and art. 32 of that Act limits its retroactive effect to one year before publication, so the 2011 wording bound all PC 124 employers only from 11 October 2011 (this reader's application). entryIntoForce stays 2011-01-01; the timing entry and the legalValidity note say this.","LR5 improvement 2026-12-11 (re-review of package lp-3d277fcbb4253fbde9776d6a): legalValidity and lifecycle added (schema 1.2.0). The rule recorded as current is art. 5 of agreement 123026/CO/124: in force from 1 July 2014 (art. 8), concluded for an indefinite period, generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 29 April 2015), so from 1 July 2014 under art. 32 of the Act of 5 December 1968 (this reader's application); the 2011 amounts are history until 30 June 2014. The only later amendment of agreement 123026 seen in the archive (155211/CO/124 of 30 September 2019) adds chapter Vbis and does not change arts. 4-5; amendments after 2019 were not searched. The posting sheet's different decree and Gazette dates (21 April 2015, Gazette 8 May 2015) are recorded once as row 59 of the open-question register entry Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d (documentation only); the binding text governs.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2014-07-01","evidenceIds":["e9","e19","e16","e17","e21","e22","e28","e27","e29"],"note":"Entry into force of art. 5 of agreement 123026/CO/124 (art. 8), which sets the current base amounts; generally binding by the royal decree of 10 April 2015 (Gazette of 29 April 2015), effective from 1 July 2014 under art. 32 of the Act of 5 December 1968 (this reader's application). The 2011 amounts of arts. 31-32 of the agreement of 13 October 2011 applied from 1 January 2011 (for employers outside the signatory organisations from 11 October 2011, the royal decree of 20 September 2012 having been published on 11 October 2012) until 30 June 2014."},"applicationUntil":{"status":"OPEN_ENDED","note":"Agreement 123026/CO/124 is concluded for an indefinite period (art. 8). The only later amendment seen in the archive (155211/CO/124 of 30 September 2019) does not change arts. 4-5; amendments after 2019 were not searched."},"verifiedOn":"2026-12-11"},"lifecycle":{"state":"ACTIVE","reason":"Current rule: art. 5 of agreement 123026/CO/124 (base amounts EUR 12.47 and EUR 26.11 from 1 July 2014, starting index 100.355, indexed quarterly), generally binding by the royal decree of 10 April 2015; the 2011 amounts recorded alongside are history until 30 June 2014."}}
```

## lk-aeab4141-11d3-4367-9a17-29192da1327c

- inputSha256: `f99843c1024dc9b481cfa1bf57ed6ae2f9b753ddae5fe3aed52604f9f66d1c68`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-a/p-68550cecf3f2c69f0b4e8c77 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-c08c2d5735bed063f12ca113 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-e62ec8f3e163a3bc368ec3d0 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-20b371f39fe7d2c1e614de38 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-3584e7c8b10aff7c282c4396 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-1cb9e8912d8cdb4518420f97 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-850a641e092b883b9cfee188 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-6eb79df602c7bac53e83d817 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-9ded36e78378a8a556dcf46b (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-c4482b64f0342c888313801f (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-3db7e2cded4cebdef0d376f6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-361fb58c775d0aeec5ef0350 (context), pc124-travel-cao-binding-2015-04-10/p-c4cff17a2a082e1f1c296475 (cited), pc124-travel-cao-binding-2015-04-10/p-410d04a0d55473da687e6bcd (cited), pc124-travel-cao-binding-2015-04-10/p-c25e6a35afa155fe950f00f5 (context), pc124-cao-2016-02-11-travel-baremas/p-485696c976d3466102fc50ab (context), pc124-cao-2016-02-11-travel-baremas/p-be0b0d189a43f90eb4d943e2 (cited), pc124-cao-2016-02-11-travel-baremas/p-d83b6988f87a543f8cd39f1b (context), pc124-travel-cao-binding-2015-04-10/p-3dd5dc2ffa780e7d52e631c4 (cited), pc124-travel-cao-binding-2015-04-10/p-f75dff7ef885f5e110c7999e (context), pc124-travel-cao-binding-2015-04-10/p-4746db85f08f33c27ef4746f (context), pc124-travel-cao-binding-2015-04-10/p-952176e8187fc951aa2fc823 (cited), pc124-travel-cao-binding-2015-04-10/p-67b327980df3f5b98664e477 (context), pc124-travel-cao-binding-2015-04-10/p-299fe52dcba03a63b09da961 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-aeab4141-11d3-4367-9a17-29192da1327c","kind":"reference","title":"PC 124 mobility scales A and B annexed for 2011 and 2012","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-c08c2d5735bed063f12ca113","quote":"Barema A. Arbeiders die met de trein reizen"},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-c08c2d5735bed063f12ca113","quote":"(geldig vanaf 1 februari 2011)"},{"id":"e3","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-3584e7c8b10aff7c282c4396","quote":"150 82,00 12,2700"},{"id":"e4","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-3584e7c8b10aff7c282c4396","quote":"Barema B. Arbeiders die zich met andere"},{"id":"e5","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-6eb79df602c7bac53e83d817","quote":"* De werkelijke totale afstand per dag is het totaal aantal km dat de arbeider werkelijk per dag aflegt, dus heen en terug opgeteld (10 km is bijv. gelijk aan 5 km heen en 5 km terug)."},{"id":"e6","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-6eb79df602c7bac53e83d817","quote":"(geldig vanaf 1 februari 2012)"},{"id":"e7","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-3db7e2cded4cebdef0d376f6","quote":"150 82,00 13,0500"},{"id":"e8","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-3db7e2cded4cebdef0d376f6","quote":"vemermiddelen verplaatsen (geldig vanaf 1 februari 2012)"},{"id":"e9","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-410d04a0d55473da687e6bcd","quote":"(valable à partir du 1er juillet 2014/geldig vanaf 1 juli 2014)"},{"id":"e10","sourceId":"pc124-cao-2016-02-11-travel-baremas","passageId":"p-be0b0d189a43f90eb4d943e2","quote":"(valable à partir du / geldig vanaf 01.02.2016)"},{"id":"e11","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-3dd5dc2ffa780e7d52e631c4","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e12","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-3dd5dc2ffa780e7d52e631c4","quote":"24712 MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD"},{"id":"e13","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-952176e8187fc951aa2fc823","quote":"geregistreerd op 16 september 2014 onder het nummer 123377/CO/124)"},{"id":"e14","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-c4cff17a2a082e1f1c296475","quote":"1 juli 2014 en vervangt hoofdstuk 15 van de collectieve arbeidsovereen-"},{"id":"e15","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"PC 124 employers applying the Art. 30 travel-cost reimbursement and mobility allowance.","evidenceIds":["e1","e4"]},"action":{"text":"Annexes 1-4 set the weekly train-ticket reimbursement and daily mobility allowance (scale A) and the weekly reimbursement and daily passenger/driver mobility allowance (scale B) per kilometre band.","evidenceIds":["e1","e4"]},"conditions":[{"text":"For scale B the actual total daily distance is the round-trip total (e.g. 10 km = 5 km out and 5 km back).","evidenceIds":["e5"]}],"timing":[{"text":"Annex 1-2 scales valid from 1 February 2011; Annex 3-4 scales valid from 1 February 2012.","evidenceIds":["e2","e6","e8"]},{"text":"Art. 30 of the agreement of 13 October 2011 (chapter XV) applied until 30 June 2014. From 1 July 2014 art. 11 of the PC 124 agreement of 12 June 2014 on travel costs (123377/CO/124) replaces chapter 15 of the 2011 agreement, and the 2014 agreement annexes new scales A and B valid from 1 July 2014. That agreement was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 6 May 2015, second edition), which reproduces it with its scales as its annex; under art. 32 of the Act of 5 December 1968 the decree takes effect from the agreement's entry into force but never more than one year before its publication, so from 1 July 2014.","evidenceIds":["e9","e11","e12","e13","e14","e15","e16"]},{"text":"Scales valid from 1 February 2016 were annexed to the PC 124 agreement of 11 February 2016 (132620/CO/124, deposited text).","evidenceIds":["e10"]}],"quantities":[{"text":"Example (scale A, 150 km): weekly train-ticket amount 82.00 EUR and daily mobility allowance 12.2700 EUR (2011) and 13.0500 EUR (2012), consistent with 0.0818 and 0.0870 EUR/km x 150.","evidenceIds":["e3","e7"]}],"limitations":["Archived Belgisch Staatsblad text of the royal decree of 20 September 2012 making binding the PC 124 collective agreement of 13 October 2011 on working conditions (in force 1 January 2011, indefinite duration per Art. 35). Chapter XV (art. 30 and annexes 1 to 4) was replaced from 1 July 2014 by the travel agreement of 12 June 2014 (see timing), itself replaced from 1 December 2019.","Amounts are historical (2011/2012 base) and subject to indexation and later sectoral agreements; do not use as current rates.","Table rows were extracted from HTML and column alignment was inferred; verify against the Belgisch Staatsblad image. Art. 37 (social peace clause until 31 December 2012) shares passage p-c08c2d5735bed063f12ca113 and was not proposed as it does not concern workforce management.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule.","Second-reader check 2026-12-08: the stale limitation was completed. The archive shows that chapter 15 of this agreement (art. 30 and the scales in annexes 1 to 4) was replaced from 1 July 2014 by the PC 124 agreement of 12 June 2014 on travel costs (pc124-cao-2014-06-12-travel-costs, 123377/CO/124, art. 11), which was itself replaced by the agreement of 30 September 2019 (pc124-cao-2019-09-30-travel, art. 12, § 2; amended in 2023 and 2026). This proposition therefore records the 2011 wording and amounts as history only; the rule and amounts in force must be read from the later agreements and were not compared in this check.","Follow-up 2026-12-09: historical text only; do not use as the current rule. The current scales are those issued under the PC 124 travel agreement of 30 September 2019; the scales in force from 1 February 2026 (union copy, secondary) are in lk-5309b0e4-be5c-462b-ac73-1713538c8623, lk-e50847e7-af5c-4a78-a322-36c3079f3d7c and lk-b8a1565d-56d8-401f-b010-ab69549d513a; the 2019 per-km base amounts are in lk-110377b1-8485-4e3d-a7bd-856be708a419 and the 2023 company-vehicle table in lk-626f9514-9255-4ffa-bcc1-726b7479ea6b. Travel: the agreement of 12 June 2014 (123377/CO/124; made generally binding by the royal decree of 10 April 2015, Gazette of 6 May 2015, now archived as pc124-travel-cao-binding-2015-04-10) was replaced from 1 December 2019 by the agreement of 30 September 2019 (156421/CO/124), generally binding by the archived royal decree of 6 September 2020 (lk-184a284d-0122-40b1-b4f1-5dfc6732683f); it was amended by the agreement of 26 June 2023 (181686/CO/124, generally binding by the archived royal decree of 1 September 2024, lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9) and by the agreement of 5 February 2026 (198496/CO/124), for which no binding royal decree is archived (the French posting sheet of 13 October 2026, guidance, says binding force was requested).","Follow-up 2026-12-10: the royal decree of 10 April 2015 making the travel agreement of 12 June 2014 (123377/CO/124) generally binding is now archived as pc124-travel-cao-binding-2015-04-10 (Gazette of 6 May 2015, second edition, pages 24712 to 24721) and was read; a timing entry quoting it, art. 11 of the annexed agreement and art. 32 of the Act of 5 December 1968 was added, and the statement that no binding decree is archived was corrected. The 2014 scales (valid from 1 July 2014) and the 2016 scales (valid from 1 February 2016; pc124-cao-2016-02-11-travel-baremas, deposited text, binding decree not archived) are cited only to date the replacement; their rows were not compared with the 2011 and 2012 tables. The effective date from 1 July 2014 is this reader's application of art. 32, for the reviewer to confirm. The 2014 agreement is itself history from 1 December 2019 (see the follow-up of 2026-12-09).","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44

- inputSha256: `8dbb7babb87ecc446157904d16639fd95d896ddbbcecf25026273005c9d3aa50`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-nl/p-c3355ff245fb9072e9d36945 (context), fps-employment-posting-sheet-pc124-nl/p-5d9494253d6f689d89c7d723 (cited), fps-employment-posting-sheet-pc124-nl/p-36b75fa9459c564933688621 (context), pc124-cao-2014-06-12-worker-categories/p-962be97e12d8f45b9f0182ed (context), pc124-cao-2014-06-12-worker-categories/p-ca6dbb4d9fe132dc1a568a3e (cited), pc124-cao-2014-06-12-worker-categories/p-56e50e519d099be439f396ce (cited), pc124-cao-2014-06-12-worker-categories/p-3e7cdf1ddc1ea52ae0cf3913 (cited), pc124-cao-2014-06-12-worker-categories/p-f7c24ccf32523a0794b6c081 (context), fps-employment-posting-sheet-pc124-en/p-f7e1aa2f4aacb1961feeb337 (context), fps-employment-posting-sheet-pc124-en/p-0f121f79560c13055d43ef34 (cited), fps-employment-posting-sheet-pc124-en/p-5de34b6f9f8ab9ab550d87ac (context), pc124-cao-2014-06-12-worker-categories/p-4450e199c96195c8fbfb7918 (context), pc124-cao-2014-06-12-worker-categories/p-217e707b42c30b48cca0c5cc (cited), pc124-worker-categories-cao-binding-2015-04-10/p-56365ba80b77603adfd856eb (context), pc124-worker-categories-cao-binding-2015-04-10/p-643781e84eff6d4a22698310 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-11b8609f9cb61900f1cfb7d0 (context), pc124-worker-categories-cao-binding-2015-04-10/p-f027bc07e4321f64ce4aee15 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-d2909e4e07183525c5114f89 (context), pc124-worker-categories-cao-binding-2015-04-10/p-efaeb3e59ae2406a53feeb19 (context), pc124-worker-categories-cao-binding-2015-04-10/p-e0e0d220b057ce1e1d426af6 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-d5a322884fb004722f7e3360 (context), pc124-worker-categories-cao-binding-2015-04-10/p-84506925f001df52996d2eb0 (context), pc124-worker-categories-cao-binding-2015-04-10/p-24e406a644ff851ff24c1896 (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-worker-categories-cao-binding-2015-04-10/p-940480ddfdeba0f123422c75 (context), pc124-worker-categories-cao-binding-2015-04-10/p-b99871078c21f47b7dc24b1d (cited), pc124-worker-categories-cao-binding-2015-04-10/p-0fc211e347dba439be36ab2a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44","kind":"obligation","title":"PC 124 worker categories (agreement 123570, art. 11): the tasks and functions of manual workers preparing and/or transporting ready-mixed concrete and in maintenance are paid at the level of the qualification listed against each of them (categories I to IV; maintenance entries 'at least' category III or IV), binding from 1 July 2014","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-nl","passageId":"p-5d9494253d6f689d89c7d723","quote":"stortklaar beton en met het onderhoud worden beloond aan het niveau dat tegenover hun kwalificatie"},{"id":"e2","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-ca6dbb4d9fe132dc1a568a3e","quote":"de la qualification figurant en regard de chacune d'el-"},{"id":"e3","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-ca6dbb4d9fe132dc1a568a3e","quote":"- catégorie I: préposés au nettoyage des cours, lo-"},{"id":"e4","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-ca6dbb4d9fe132dc1a568a3e","quote":"catégorie II: chargeurs, déchargeurs;"},{"id":"e5","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-ca6dbb4d9fe132dc1a568a3e","quote":"- catégorie III: aide à la production, aide aux pom-"},{"id":"e6","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-ca6dbb4d9fe132dc1a568a3e","quote":"- catégorie IV: chauffeur camions-mixer et préposé"},{"id":"e7","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-56e50e519d099be439f396ce","quote":"gaan automatisch over naar categorie IV;"},{"id":"e8","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-56e50e519d099be439f396ce","quote":"- catégorie IV: chauffeur de bulldozer, grutier, do-"},{"id":"e9","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-56e50e519d099be439f396ce","quote":"b) ouvriers occupés à l'entretien:"},{"id":"e10","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-56e50e519d099be439f396ce","quote":"- catégorie IV: mécanicien, mécanicien général;"},{"id":"e11","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-3e7cdf1ddc1ea52ae0cf3913","quote":"c) motoristes bateliers: catégories IV (cf. avenant"},{"id":"e12","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-0f121f79560c13055d43ef34","quote":"Art.15. This CLA comes into effect on 1 July 2014 and is concluded for an indefinite period."},{"id":"e13","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-217e707b42c30b48cca0c5cc","quote":"Artikel 15. Deze CAO treedt in werking op 1 juli 2014"},{"id":"e14","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-643781e84eff6d4a22698310","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e15","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-643781e84eff6d4a22698310","quote":"wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,"},{"id":"e16","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-f027bc07e4321f64ce4aee15","quote":"MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD"},{"id":"e17","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-e0e0d220b057ce1e1d426af6","quote":"onder het nummer 123570/CO/124)"},{"id":"e18","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-24e406a644ff851ff24c1896","quote":"1 juli 2014 en vervangt de hoofdstukken III, IV en IX van de collectieve"},{"id":"e19","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e20","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e21","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-ca6dbb4d9fe132dc1a568a3e","quote":"aan het niveau dat tegenover hun kwalificatie staat:"},{"id":"e22","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-b99871078c21f47b7dc24b1d","quote":"minstens categorie III (te bepalen door de onderneming naar gelang"},{"id":"e23","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-b99871078c21f47b7dc24b1d","quote":"minstens categorie IV (te bepalen door de onderneming naar gelang"}],"actor":{"text":"Employer of PC 124 manual workers who prepare and/or transport ready-mixed concrete or carry out maintenance.","evidenceIds":["e1"]},"action":{"text":"Pays the tasks and functions of those workers at the level of the qualification listed against each of them in art. 11 of agreement 123570 (as published in the Gazette annex of the binding royal decree).","evidenceIds":["e1","e21","e2"]},"conditions":[{"text":"(a) Production and transport: category I cleaners of yards, premises, canteens, sanitary facilities, walkways or conveyor belts and garages; category II loaders and unloaders; category III production helper, pump helper, assistant laboratory technician and newcomers to the jobs of mixer-truck driver and pump operator; category IV mixer-truck driver and pump operator after one year of experience if the certificate was obtained (newcomers not enrolled in that training during their first year move to category IV automatically); category IV bulldozer driver, crane operator, batcher, dispatcher and qualified laboratory technician with a recognised certificate. Supervisory staff: see art. 13.","evidenceIds":["e3","e4","e5","e6","e7","e8"]},{"text":"(b) Maintenance: at least category III beginner mechanic and greaser; category IV mechanic and general mechanic; at least category IV bivalent mechanic, mechanic-electrician and diesel mechanic. For both 'at least' groups the exact category above the minimum is to be determined by the undertaking according to ability (the agreement: 'te bepalen door de onderneming naar gelang de bekwaamheid'). Supervisory staff: see art. 13.","evidenceIds":["e9","e10","e22","e23"]},{"text":"(c) Skipper-motorists: category IV (see the amendment on dredging works).","evidenceIds":["e11"]}],"timing":[{"text":"Job classification agreement in effect from 1 July 2014 for an indefinite period.","evidenceIds":["e12","e13"]},{"text":"Binding force: agreement 123570/CO/124 was made generally binding by the royal decree of 10 April 2015 (Gazette of 29 April 2015), which reproduces the agreement as annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication: 123570 therefore binds generally from its start on 1 July 2014 (this reader's application of art. 32).","evidenceIds":["e14","e15","e16","e17","e18","e19","e20"]}],"limitations":["Split from lk-123d339b-82fa-437d-aedb-84ce656e4e37 (improvement of the review package lp-c4307d20e1e561083232f4e0). The original record held the art. 11 task list, art. 11bis and art. 12 of the PC 124 worker-categories agreement as one bundle; it stays unchanged as history and its review binds only that original.","Primary source: the agreement of 12 June 2014 on worker categories (123570/CO/124, source pc124-cao-2014-06-12-worker-categories), made generally binding by the royal decree of 10 April 2015 (Gazette of 29 April 2015, source pc124-worker-categories-cao-binding-2015-04-10, which reproduces the agreement as annex), and, for art. 11bis, the amending agreement 172483/CO/124 and its binding decree of 14 October 2022 (Gazette of 22 December 2022). The FPS Employment posting sheets (guidance, not law) are secondary context only.","Under art. 32 of the Act of 5 December 1968 the effective dates of general binding force are this reader's application of the Act to the dates in the decrees, for the reviewer to confirm. Amendments after 2022 were not searched for. Research proposition only: not legal advice, no executable rule; empty arrays do not establish the absence of further conditions or exceptions.","Where the Dutch and French texts of the category I cleaning list differ ('transportbanden' against 'passerelles') both are given. The English posting sheet says only that the tasks are paid 'at the rate that suits their qualification'; the French and Dutch sheets and the agreement refer to the level listed against each task. The classification decides the minimum wage; disputes about classification are not addressed. The archived amendments of 2019, 2020 and 2022 do not change the art. 11 task list according to the earlier readers of this package.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"relationships":[{"type":"SPLIT_FROM","target":"lk-123d339b-82fa-437d-aedb-84ce656e4e37","evidenceIds":["e1"],"note":"Atomic successor for the art. 11 task list (ready-mixed concrete and maintenance classification); the art. 11bis extension and the art. 12 competence rule became lk-e9100432-4505-45e0-8f68-dbe1270807b8 and lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d."}]}
```

## lk-eae89cc0-71cd-4a11-a804-8c60dd0de86e

- inputSha256: `5a124f25699cdaa0dfb84d68e29632de4e3f41696bb3893d09d543f5d984fb4d`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-a/p-3fe03841ddcede5f989af9e3 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-1ff947e94d116ec1264d4bcc (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-a767ecdbd12bc9b418962c83 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-690f3e0d762ca1fef3c8bb73 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-2070dd04b192864bc462a631 (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-87eb9dd7bed8e7ac61130178 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-4a9e5ea5e179cd4bc81ce6b5 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-c2c0ae38e398888d86f59aae (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-0da968be700c53621d3c56b2 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-413664857022c437399ab350 (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-79954457e6b2d80951e2e9bf (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-c2885f53596d5e439543c582 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-98757d8e8c1759f5d686f794 (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-3874b65e820b4486bed8247a (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-5b2d817a0ef729f2b1a03ed0 (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-d7cb1aed208936c2a13a36d8 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-eae89cc0-71cd-4a11-a804-8c60dd0de86e","kind":"obligation","title":"PC 124 employer must provide rain and cold protective clothing","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-1ff947e94d116ec1264d4bcc","quote":"Art. 25. De werkgevers zijn verplicht beschermingskledij tegen regen en koude ter beschikking te stellen van de arbeiders die aan dergelijk weer zijn blootgesteld."},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-1ff947e94d116ec1264d4bcc","quote":"De kledij moet de bescherming geven zoals bepaald in het ARAB, de Codex over het welzijn op het werk en de welzijnswet van 4 augustus 1996 en haar uitvoeringsbesluiten."},{"id":"e3","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-2070dd04b192864bc462a631","quote":"Art. 2. De werkgevers zijn verplicht beschermingskledij tegen regen"},{"id":"e4","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-2070dd04b192864bc462a631","quote":"en koude ter beschikking te stellen van de arbeiders die aan dergelijk"},{"id":"e5","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-c2c0ae38e398888d86f59aae","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e6","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-413664857022c437399ab350","quote":"MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD 23725"},{"id":"e7","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-98757d8e8c1759f5d686f794","quote":"onder het nummer 123026/CO/124)"},{"id":"e8","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-5b2d817a0ef729f2b1a03ed0","quote":"1 juli 2014 en vervangt de hoofdstukken XI, XIV, XVI en XVII van de"},{"id":"e9","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-5b2d817a0ef729f2b1a03ed0","quote":"Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat"},{"id":"e10","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e11","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"PC 124 employers.","evidenceIds":["e1","e3"]},"action":{"text":"Must make protective clothing against rain and cold available to workers exposed to such weather.","evidenceIds":["e1","e3","e4"]},"conditions":[{"text":"The clothing must give the protection required by ARAB, the Codex on well-being at work and the Well-being Act of 4 August 1996.","evidenceIds":["e2"]}],"timing":[{"text":"Art. 25 of the agreement of 13 October 2011 (chapter XI) applied until 30 June 2014. From 1 July 2014 art. 8 of the PC 124 agreement of 12 June 2014 on various working conditions (123026/CO/124, indefinite duration) replaces chapters XI, XIV, XVI and XVII of the 2011 agreement, and art. 2 of the 2014 agreement repeats the duty to make protective clothing against rain and cold available to exposed workers, with the same reference to the ARAB, the Codex on well-being at work and the Well-being Act of 4 August 1996. That agreement was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 29 April 2015), which reproduces it as its annex; under art. 32 of the Act of 5 December 1968 the decree takes effect from the agreement's entry into force but never more than one year before its publication, so from 1 July 2014.","evidenceIds":["e3","e4","e5","e6","e7","e8","e9","e10","e11"]}],"limitations":["Archived Belgisch Staatsblad text of the royal decree of 20 September 2012 making binding the PC 124 collective agreement of 13 October 2011 on working conditions (in force 1 January 2011, indefinite duration per Art. 35). Chapter XI (art. 25) was replaced from 1 July 2014 by art. 2 of agreement 123026/CO/124, which repeats the rule (see timing).","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule.","Follow-up 2026-12-10: the royal decree of 10 April 2015 making agreement 123026/CO/124 generally binding is now archived as pc124-cao-binding-2015-04-10-working-conditions-123026 (Gazette of 29 April 2015, pages 23725 to 23728, French and Dutch in two columns) and was read; a timing entry quoting it and art. 32 of the Act of 5 December 1968 was added, and art. 2 of the annexed text was added to the actor and action. This replaces the earlier statements that the 2014 agreement or its binding decree was not archived or not checked. The decree date and Gazette date in the FPS Employment posting sheet (guidance: royal decree of 21 April 2015, Gazette 8 May 2015) are wrong; the Gazette shows 10 April 2015 and 29 April 2015. The effective date from 1 July 2014 is this reader's application of art. 32, for the reviewer to confirm. The only later amendment of 123026 seen in the archive is the agreement of 30 September 2019 (155211/CO/124, printed on the first page of pc124-cao-binding-2020-03-06-worker-categories-155214, passage p-96e003066a128ab2a4de4261), which adds a chapter Vbis (code 95 driver training costs borne by the employer, from 1 September 2019) and changes nothing else; amendments after 2019 were not searched for.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-eb70b8c0-8ef3-4953-86a7-10193728baf3

- inputSha256: `b788f5d8667669dbf27f2c3f5e39fdfb732cf788c2e027bbdc0d72f6b4238d52`
- dependencyDigests: `{}`
- passages: pc124-cao-2014-06-12-travel-costs/p-5f1435077f86f1b3a1164769 (cited), pc124-cao-2014-06-12-travel-costs/p-7b48f22c0e61087a1fe0bf73 (context), pc124-cao-2014-06-12-travel-costs/p-e2915084e2999628771dc720 (context), pc124-cao-2014-06-12-travel-costs/p-898cb4f327f3aeec17cd45a1 (cited), pc124-cao-2014-06-12-travel-costs/p-cb953e0223bae1ca12747afc (context), pc124-cao-2019-09-30-travel/p-3fd7ab4fee623bcf7bf369cd (cited), pc124-cao-2019-09-30-travel/p-5324fda7d3e7536fdc511653 (cited), pc124-cao-2019-09-30-travel/p-6e8c6c669f9a0f79208290ac (context), pc124-cao-2019-09-30-travel/p-5745ea50a274910ddb0803a2 (context), pc124-travel-cao-binding-2015-04-10/p-f75dff7ef885f5e110c7999e (context), pc124-travel-cao-binding-2015-04-10/p-4746db85f08f33c27ef4746f (cited), pc124-travel-cao-binding-2015-04-10/p-952176e8187fc951aa2fc823 (context), pc124-travel-cao-binding-2015-04-10/p-3dd5dc2ffa780e7d52e631c4 (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-cao-2016-02-11-travel-baremas/p-e24172c63dd45c4a7977409e (context), pc124-cao-2016-02-11-travel-baremas/p-8d994aa9657e5de7c9726964 (cited), pc124-cao-2016-02-11-travel-baremas/p-92c5224ff56643e9da7c8f5c (cited), pc124-cao-2016-02-11-travel-baremas/p-9b9e9ab7b1f1726c8ca23618 (cited), pc124-cao-2016-02-11-travel-baremas/p-d75b395b1f6d6ae1e89a6564 (cited), pc124-cao-2016-02-11-travel-baremas/p-485696c976d3466102fc50ab (context)

```json
{"schemaVersion":"1.1.0","id":"lk-eb70b8c0-8ef3-4953-86a7-10193728baf3","kind":"amendment","title":"PC 124 travel-cost CAO of 12 June 2014 replaced chapter 15 of the 2011 conditions agreement from 1 July 2014 and was itself replaced from 1 December 2019","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-5f1435077f86f1b3a1164769","quote":"CAO van 12 juni 2014 CCT du 12 juin 2014"},{"id":"e2","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-898cb4f327f3aeec17cd45a1","quote":"Artikel 11. Deze CAO treedt in werking op 1 juli Article 11. La présente CCT entre en vigueur le"},{"id":"e3","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-898cb4f327f3aeec17cd45a1","quote":"2014 en vervangt hoofdstuk 15 van de CAO van 13 ler juillet 2014 et remplace le chapitre 15 de la CCT"},{"id":"e4","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-898cb4f327f3aeec17cd45a1","quote":"maanden. De opzegging wordt betekend bij gnifiée par lettre recommandée, adressée au Prési-"},{"id":"e5","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-5324fda7d3e7536fdc511653","quote":"§2. Deze cao vervangt de cao van 12 juni 2014 §2. La présente convention collective de travail"},{"id":"e6","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-3fd7ab4fee623bcf7bf369cd","quote":"Artikel 12. Deze cao treedt in werking op 1 §1er Cette CCT entre en vigueur le t= décembre"},{"id":"e7","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-4746db85f08f33c27ef4746f","quote":"Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e8","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-3dd5dc2ffa780e7d52e631c4","quote":"24712 MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD"},{"id":"e9","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e10","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e11","sourceId":"pc124-cao-2016-02-11-travel-baremas","passageId":"p-8d994aa9657e5de7c9726964","quote":"Artikel 2. Deze cao heeft tot doel de cao van 12 juni Article 2. La présente CCT a pour but de modifier la"},{"id":"e12","sourceId":"pc124-cao-2016-02-11-travel-baremas","passageId":"p-9b9e9ab7b1f1726c8ca23618","quote":"2016. De barema's A en B geldig vanaf 1 februari 1er février 2016. Les barèmes A et B valables à partir"},{"id":"e13","sourceId":"pc124-cao-2016-02-11-travel-baremas","passageId":"p-d75b395b1f6d6ae1e89a6564","quote":"Artikel 5. Deze cao treedt in werking op 1 februari Article 5. La présente CCT entre en vigueur le"},{"id":"e14","sourceId":"pc124-cao-2016-02-11-travel-baremas","passageId":"p-92c5224ff56643e9da7c8f5c","quote":"- Vanaf 1 februari 2016 met toepassing van de - A partir du 1er février 2016, à l'aide du calculateur"}],"actor":{"text":"The PC 124 travel-cost agreement of 12 June 2014.","evidenceIds":["e1"]},"action":{"text":"Entered into force on 1 July 2014 for an indefinite period and replaced chapter 15 of the CAO of 13 October 2011 on working conditions; it could be terminated with six months' notice by registered letter to the PC 124 chair; it was replaced by the travel-cost CAO of 30 September 2019, in force from 1 December 2019.","evidenceIds":["e2","e3","e4","e5","e6"]},"timing":[{"text":"In force 1 July 2014; replaced from 1 December 2019.","evidenceIds":["e2","e3","e6"]},{"text":"Binding force: the agreement of 12 June 2014 on travel costs (123377/CO/124) was made generally binding by the royal decree of 10 April 2015 (Art. 1), published in the Belgian Official Gazette of 6 May 2015. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement started on 1 July 2014, less than a year before 6 May 2015, so it bound all PC 124 employers and blue-collar workers from 1 July 2014.","evidenceIds":["e7","e8","e9","e10"]},{"text":"Amended during its life by the agreement of 11 February 2016 (132620/CO/124, in force 1 February 2016, with the same duration and notice terms): art. 3, second paragraph replaced (Google Maps instead of Mappy from 1 February 2016) and new scales A and B annexed, adapted to the rail tariffs of 1 February 2016.","evidenceIds":["e11","e12","e13","e14"]}],"limitations":["Research package rq-f9f38321b9358ee80066568d5846632c. The source is a PC 124 sectoral collective labour agreement (CAO/CCT), not legislation. PC 124 CAO of 12 June 2014 on travel-cost contributions (123377/CO/124), in force 1 July 2014 for an indefinite period, replacing chapter 15 of the 13 October 2011 agreement. HISTORICAL: it was replaced by the PC 124 travel-cost CAO of 30 September 2019 from 1 December 2019 (archived pc124-cao-2019-09-30-travel, Art. 12), and later travel agreements (2023, 2026) are archived; current rules must be taken from those instruments, not from this one. The 2014 agreement was made generally binding by the royal decree of 10 April 2015 archived as pc124-travel-cao-binding-2015-04-10 (Belgian Official Gazette of 6 May 2015; Art. 1 read), with effect from 1 July 2014 under art. 32 of the Act of 5 December 1968 (see timing); the replacing agreement of 30 September 2019 was made generally binding by the royal decree of 6 September 2020 archived as pc124-travel-cao-2019-binding-2020-09-06 (Belgian Official Gazette of 7 October 2020).","Existing proposition lk-aca396ce-45e2-4e06-8d12-16ab43cf9217 (2011 travel provisions, royal-decree text) should be read as superseded for home-site travel costs from 1 July 2014; this was not re-checked for each provision.","LR5 improvement 2026-12-11: the stale 'no binding royal decree archived' sentence replaced by the royal decree of 10 April 2015 (effect 1 July 2014, timing entry with quotes); the amending agreement of 11 February 2016 added to the history.","Research proposition only: not legal advice and no executable rule. Empty arrays do not establish that no conditions, exceptions, timing or quantities exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c

- inputSha256: `917b0fb1913ca664855a0ad8945c9dd55dc9d15946e25568973cb6fd418e9cd3`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-73c63ccbbc4ca3b9710e677c (cited), fps-employment-posting-sheet-pc124-en/p-41b446d05349fe404d59b5d4 (cited), fps-employment-posting-sheet-pc124-en/p-927f346d78496cc2a107dc6d (cited), fps-employment-posting-sheet-pc124-en/p-ebd8c5efc7ba1245654f3f0d (context), fps-employment-posting-sheet-pc124-en/p-e88ca8b9108ecb41a68007ab (context), pc124-cao-2006-06-22-ready-mixed-work-regimes/p-e5aea19b5570f74d9e619730 (context), pc124-cao-2006-06-22-ready-mixed-work-regimes/p-e9314f53589aeb32f3931dde (cited), pc124-cao-2006-06-22-ready-mixed-work-regimes/p-fba98551d6ff4b4a6abe13e4 (cited), pc124-cao-2006-06-22-ready-mixed-work-regimes/p-510eeb102fe6545ae73a5de3 (context), pc124-cao-2006-06-22-ready-mixed-work-regimes/p-8e621a5018fba82c21b5d594 (context), pc124-cao-2006-06-22-ready-mixed-work-regimes/p-541d74391833e1f1e27a5fac (cited), pc124-cao-2006-06-22-ready-mixed-work-regimes/p-e82fb505221191bf9f81339f (context), pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment/p-2daf2afadd7924b219a2c77c (context), pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment/p-bd9b4d8616997908cff4aecb (cited), pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment/p-4d92c63a1e92b15b9297791e (cited), pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment/p-687f69158c9553dc25e22d3b (cited), pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment/p-6c32c084910966b48b099de7 (context), pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment/p-676c6abd1bf6909b1f5b5326 (context), pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment/p-cf6bacf9d2b81d5c8cbabc7a (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-e6ec5df21883f33f8b677d52 (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-7e4aa98d8a98db856e7a15cd (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-1e3abba3a25342132e80ac79 (context), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-666ea0bd8932b84f56b5ad24 (context), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-1704ad5484a9f18c80b6c444 (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-7106f84ffa33bb2975393248 (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-b6a8003232284f9638d4c1f6 (context), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-a93bbef6228a10cf6903ad8f (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-d7cddc7fb9cd4e9e696565c1 (context), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-4b770df28f2cecafbb0ed788 (cited), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-c4c4a49c2fcce1687a6241e7 (context), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-2370a287d063c54bcc66f9da (context), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-5a701f8e812e1ea890d1b5ef (cited), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-0e937fb4b3b1387dc9f25c84 (context), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-b5c57316e61ae87e00f7eaf6 (cited), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-5acc2e6829642847142b06f8 (cited), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-9ff901e9d70df7ccfee1d7a4 (context), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-1871a46469b2d5845039bf58 (context), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-e912e9fa29063c71aaeaa0eb (cited), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-97ba58746f2ae32abe6948fd (context), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-67d96507cd12dc7b40c24541 (cited), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-7f3cfc57f909cb76c372e81e (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-fe7a0fca80c7dcf63e80acee (context), pc124-cao-2026-03-19-ready-mixed-amendment/p-68f439d28bc7cbd10352b8cb (context), pc124-cao-2026-03-19-ready-mixed-amendment/p-fd76cd7cb0360c900aedb733 (cited), pc124-cao-2026-03-19-ready-mixed-amendment/p-a8b019ec8bb31274bada1a60 (cited), pc124-cao-2026-03-19-ready-mixed-amendment/p-aa493a0d36f8041619027106 (context), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-502f72b2177cc902cc147674 (context), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-207049a491c4d0ee30d27243 (cited), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-3b9debf016b10b94e07b14fe (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c","kind":"obligation","title":"PC 124 ready-mixed concrete: start between 6 and 9 a.m.; worker entitled to a full 8-hour day, possibly on other plant tasks at the normal function's wage, save shorter days of at least 6 hours under the art. 4bis § 4 regime","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-41b446d05349fe404d59b5d4","quote":"§ 2. Regardless of the starting time of work, the blue collar worker shall be entitled to a full working"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-41b446d05349fe404d59b5d4","quote":"In order to guarantee a daily task of the 8 working hours the workers may be deployed to other tasks"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-41b446d05349fe404d59b5d4","quote":"such a case, the wages of their normal function are guaranteed."},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-73c63ccbbc4ca3b9710e677c","quote":"Art. 3. § 1. The normal starting time of the working day may be established between 6 a.m. and"},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-927f346d78496cc2a107dc6d","quote":"§ 3. The working hours are spread over the first five days of the week."},{"id":"e6","sourceId":"pc124-cao-2006-06-22-ready-mixed-work-regimes","passageId":"p-e9314f53589aeb32f3931dde","quote":"telle que fixée par le règlement de travail soit"},{"id":"e7","sourceId":"pc124-cao-2006-06-22-ready-mixed-work-regimes","passageId":"p-e9314f53589aeb32f3931dde","quote":"zoals vastgesteld in het arbeidsreglement wordt"},{"id":"e8","sourceId":"pc124-cao-2006-06-22-ready-mixed-work-regimes","passageId":"p-e9314f53589aeb32f3931dde","quote":"arbeidsdag kan worden vastgesteld tussen 6 uur"},{"id":"e9","sourceId":"pc124-cao-2006-06-22-ready-mixed-work-regimes","passageId":"p-fba98551d6ff4b4a6abe13e4","quote":"l'ouvrier se voit garantir une journée complète de"},{"id":"e10","sourceId":"pc124-cao-2006-06-22-ready-mixed-work-regimes","passageId":"p-fba98551d6ff4b4a6abe13e4","quote":"de leur fonction normale est garanti."},{"id":"e11","sourceId":"pc124-cao-2006-06-22-ready-mixed-work-regimes","passageId":"p-541d74391833e1f1e27a5fac","quote":"cinq premiers jours de la semaine."},{"id":"e12","sourceId":"pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment","passageId":"p-bd9b4d8616997908cff4aecb","quote":"Artikel 3. De artikelen 3 en 4 van de voormelde"},{"id":"e13","sourceId":"pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment","passageId":"p-bd9b4d8616997908cff4aecb","quote":"fixée par le règlement de travail soit respectée."},{"id":"e14","sourceId":"pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment","passageId":"p-4d92c63a1e92b15b9297791e","quote":"l'ouvrier se voit garantir une journée complète de"},{"id":"e15","sourceId":"pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment","passageId":"p-687f69158c9553dc25e22d3b","quote":"cinq premiers jours de la semaine."},{"id":"e16","sourceId":"pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment","passageId":"p-cf6bacf9d2b81d5c8cbabc7a","quote":"treedt in werking op 1 oktober 2009. Zij heeft"},{"id":"e17","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-7e4aa98d8a98db856e7a15cd","quote":"18 MEI 2008. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e18","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-7e4aa98d8a98db856e7a15cd","quote":"wordt verklaard de collectieve arbeidsovereenkomst van 26 juni 2006,"},{"id":"e19","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-e6ec5df21883f33f8b677d52","quote":"BELGISCH STAATSBLAD — 03.07.2008 − Ed. 4 — MONITEUR BELGE"},{"id":"e20","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-1704ad5484a9f18c80b6c444","quote":"mer 80435/CO/124)"},{"id":"e21","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-a93bbef6228a10cf6903ad8f","quote":"een onbepaalde tijd. Zij treedt in werking op 1 juli 2006."},{"id":"e22","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-4b770df28f2cecafbb0ed788","quote":"13 JUNI 2010. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e23","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-4b770df28f2cecafbb0ed788","quote":"van 22 juni 2006 betreffende de uitwerking van nieuwe arbeids-"},{"id":"e24","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-4b770df28f2cecafbb0ed788","quote":"BELGISCH STAATSBLAD — 20.08.2010 − Ed. 3 — MONITEUR BELGE"},{"id":"e25","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-5a701f8e812e1ea890d1b5ef","quote":"ber 2009 onder het nummer 96323/CO/124)"},{"id":"e26","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-5acc2e6829642847142b06f8","quote":"Art. 6. Deze collectieve arbeidsovereenkomst treedt in werking op Art. 6. Cette convention collective de travail entre en vigueur le\n1 oktober 2009."},{"id":"e27","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-e912e9fa29063c71aaeaa0eb","quote":"Art. 3. De artikelen 3 en 4 van de voormelde collectieve arbeidsover-"},{"id":"e28","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-67d96507cd12dc7b40c24541","quote":"§ 3. De arbeidsprestaties worden verdeeld over de eerste vijf dagen"},{"id":"e29","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e30","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e31","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-7106f84ffa33bb2975393248","quote":"die stortklaar beton produceren en/of leveren;"},{"id":"e32","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-7106f84ffa33bb2975393248","quote":"2° de werkgevers die de arbeiders en arbeidsters bedoeld onder 1°"},{"id":"e33","sourceId":"pc124-cao-2026-03-19-ready-mixed-amendment","passageId":"p-fd76cd7cb0360c900aedb733","quote":"déjà modifiée par la convention collective de"},{"id":"e34","sourceId":"pc124-cao-2026-03-19-ready-mixed-amendment","passageId":"p-fd76cd7cb0360c900aedb733","quote":"travail du 8 octobre 2009 (n"},{"id":"e35","sourceId":"pc124-cao-2026-03-19-ready-mixed-amendment","passageId":"p-a8b019ec8bb31274bada1a60","quote":"remplacé par la disposition suivante:"},{"id":"e36","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-207049a491c4d0ee30d27243","quote":"§ 4. Boven een pot van 24 uren die onder de vorm van volledige"},{"id":"e37","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-207049a491c4d0ee30d27243","quote":"uurrelingen van kortere duur dan in de artikel 3, § 2 van deze"},{"id":"e38","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-207049a491c4d0ee30d27243","quote":"dagelijkse arbeidsuur niet korter zijn dan 6 uur. De werkdag kan niet"},{"id":"e39","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-207049a491c4d0ee30d27243","quote":"onderbroken worden. Het is verboden om negatieve saldi te hebben."},{"id":"e40","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-b5c57316e61ae87e00f7eaf6","quote":"″ § 5. De door paragraaf 4 van artikel 4bis bepaalde arbeidsregeling"},{"id":"e41","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-b5c57316e61ae87e00f7eaf6","quote":"akkoord van de syndicale afvaardiging."},{"id":"e42","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-b5c57316e61ae87e00f7eaf6","quote":"Bij ontstentenis van een syndicale afvaardiging, kan deze arbeidsre-"},{"id":"e43","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-b5c57316e61ae87e00f7eaf6","quote":"akkoord wordt via een werkgeversorganisatie aan het paritair comité"},{"id":"e44","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-b5c57316e61ae87e00f7eaf6","quote":"ter goedkeuring voorgelegd."}],"actor":{"text":"Employer of manual workers in a company producing and/or supplying ready-mixed concrete.","evidenceIds":["e1","e31","e32"]},"action":{"text":"Must give the worker a full working day of 8 hours regardless of starting time, save where the shorter-schedule regime of art. 4bis § 4 has been introduced (see exceptions); to fill the day the worker may be deployed on other tasks inherent to the concrete plant, with the wage of the normal function guaranteed.","evidenceIds":["e1","e2","e3","e9","e10","e14"]},"conditions":[{"text":"Normal start between 6 a.m. and 9 a.m. at the latest; the start may change individually and from day to day provided the notification procedure laid down in the work rules is respected (art. 3 § 1, Dutch and French, in the 2006 text and unchanged in the text replaced by agreement 96323; the English sheet wrongly says 'laid down in the Labour Act'); hours spread over the first five days of the week (art. 3 § 3 as replaced).","evidenceIds":["e4","e5","e8","e6","e7","e11","e13","e15"]}],"exceptions":[{"text":"Art. 4bis § 4 of agreement 80435, inserted by art. 3 of agreement 96323 (generally binding from 1 October 2009): above a pot of 24 hours to be recovered as full days, the 40-hour weekly average of art. 4 § 2 may be kept by schedules shorter than the duration prescribed in art. 3 § 2; the daily working time may then not be less than 6 hours, the working day may not be interrupted and negative balances are forbidden. Under art. 7 § 5, added by art. 5 of agreement 96323, this regime may be introduced only with the agreement of the union delegation or, where there is none, of the workers, that agreement being submitted through an employers' organisation to the joint committee for approval. Without that agreement, or within the first 24 hours of the pot, the full 8-hour day of art. 3 § 2 applies. The regime itself is stated in lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d.","evidenceIds":["e27","e36","e37","e38","e39","e40","e41","e42","e43","e44"]}],"timing":[{"text":"Arts. 3 and 4 of agreement 80435 read as replaced by agreement 96323 of 8 October 2009, in force from 1 October 2009.","evidenceIds":["e12","e16"]},{"text":"Binding force: agreement 80435/CO/124 was made generally binding by the royal decree of 18 May 2008 (Gazette of 3 July 2008, fourth edition) and the amending agreement 96323/CO/124 by the royal decree of 13 June 2010 (Gazette of 20 August 2010, third edition); both reproduce the agreement as annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication: 80435 starts on 1 July 2006 and so binds generally from 3 July 2007 at the earliest; 96323 starts on 1 October 2009, less than a year before 20 August 2010, so the replaced arts. 3 and 4 bind generally from 1 October 2009.","evidenceIds":["e17","e18","e19","e20","e21","e22","e23","e24","e25","e26","e27","e28","e29","e30"]},{"text":"No later amendment of arts. 3 and 4 is recorded: the PC 124 agreement of 19 March 2026 (199091/CO/124, deposited text) describes agreement 80435 as already amended by agreement 96323 of 8 October 2009 only, and itself replaces art. 11 (meal allowance) only.","evidenceIds":["e33","e34","e35"]}],"limitations":["Research package rq-0853f8fa53cce28e580ed95798aeb8c8 (batch P1-034). Passages cited as surrounding context or as the parallel language version, outside these packages: p-73c63ccbbc4ca3b9710e677c, p-927f346d78496cc2a107dc6d.","Source: FPS Employment (FOD WASO) posting information sheet for joint committee 124, English version (latest modification 13/10/2026). Official guidance (INSTRUCTION), not law: it summarises collective labour agreements (CLAs) and royal decrees of joint committee 124. Check the underlying CLA text, the royal decree declaring it generally binding, its Gazette publication and later amendments before relying on this reading.","Ready-mixed concrete CLA 80435, amended by CLA of 8 October 2009 (96323), as summarised on the sheet, which dates 80435 '26 June 2006'; the agreement itself says 22 June 2006; applies to manual workers of companies producing and/or supplying ready-mixed concrete and their employers.","EN p-73c63ccbbc4ca3b9710e677c and p-927f346d78496cc2a107dc6d are context outside the packages.","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions.","Second-reader check 2026-12-08: no claim changed at that time. The French sheet version of art. 3, § 1 (FR p-38d80d16c3feaacb9148a9bd) makes the daily individual change of starting time conditional on 'la procédure de notification telle que fixée par le règlement de travail' (the notification procedure in the work rules), where the English sheet says 'laid down in the Labour Act'. § 2 and § 3 read the same (French: the worker 'se voit garantir' a full day of eight hours).","Text update 2026-12-08: checked against the deposited text of agreement 80435/CO/124 (pc124-cao-2006-06-22-ready-mixed-work-regimes). Art. 3 § 1 says in Dutch ('zoals vastgesteld in het arbeidsreglement') and in French that the notification procedure is the one in the work rules; the condition was corrected and the English sheet's 'Labour Act' is recorded as a sheet error. § 2 (full day of eight hours, other plant tasks, wage of the normal function) and § 3 (first five days of the week, printed after art. 4 § 2 in the 2006 text) are confirmed. Still open: the agreement does not describe the notification procedure, which each company's work rules must contain; for the amending agreement 96323 of 8 October 2009 see the second text update; the 2026 amendment 199091 changes art. 11 only; the royal decree of 18 May 2008 binding 80435 is not in the copy.","Text update 2026-12-08 (second): agreement 96323/CO/124 of 8 October 2009 (pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment) is now archived and was read. It replaces arts. 3 and 4 of 80435 from 1 October 2009. The replaced art. 3 keeps the same wording on the points claimed here: start between 6 and 9 a.m., notification procedure in the work rules, full day of eight hours with other plant tasks at the wage of the normal function (§ 2), and the first five days of the week, now placed as art. 3 § 3 as on the sheet. The claims are unchanged in substance; agreement quotes and a timing entry were added. Not described here: the replaced art. 4 and the new arts. 4bis and 4ter (10-hour day, 11 hours of rest, yearly average of 40 hours, compensatory rest). Still open: the binding royal decrees for 80435 and 96323 are not in the copies; other amendments of arts. 3 and 4 after 2009 were not searched for.","Update 2026-12-09: the royal decrees of 18 May 2008 (pc124-ready-mixed-work-regimes-cao-binding-2008-05-18) and 13 June 2010 (pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13) are now archived and were read. They settle the point left open on 8 December ('the binding royal decrees for 80435 and 96323 are not in the copies'): both agreements are generally binding, 80435 from 3 July 2007 at the earliest and the replaced arts. 3 and 4 from 1 October 2009. The Gazette annexes read as the deposited texts on the points claimed here (6 to 9 a.m.; notification procedure 'zoals vastgesteld in het arbeidsreglement'; full day of eight hours with other plant tasks at the wage of the normal function; first five days of the week as art. 3 § 3 in the 2009 text). The effective dates are this reader's application of art. 32 to the dates in the decrees, for the reviewer to confirm. Date of 80435: the royal decree of 18 May 2008 dates the agreement 26 June 2006 (title, art. 1 and annex heading, both languages), as the posting sheet does; the deposited text, the amending agreement 96323 and the royal decree of 13 June 2010 say 22 June 2006. Registration number 80435/CO/124 is the same in all, so it is one agreement; which date is right is not settled. Still open: amendments of arts. 3 and 4 after 2009 were not searched for; the notification procedure itself is left to each company's work rules.","LR5 improvement 2026-12-11: the actor now cites art. 1 of agreement 80435 in the Gazette annex of the royal decree of 18 May 2008, not only the posting sheet. The open point 'amendments of arts. 3 and 4 after 2009 were not searched for' (text updates of 8 and 9 December) is closed as far as the archive goes: the 2026 amending agreement 199091 names 96323 as the only earlier amendment and changes art. 11 only (timing entry). That agreement is deposited text without an archived binding decree, and no FOD WASO search for later agreements is archived.","LR5 improvement 2026-12-15: an independent review found that the record stated the full 8-hour day of art. 3 § 2 without its derogation. Art. 4bis § 4 (inserted by agreement 96323) allows, above a 24-hour pot recovered as full days, schedules shorter than the art. 3 § 2 duration with a minimum of 6 uninterrupted hours a day and no negative balance, subject to the agreement required by art. 7 § 5 (added by art. 5 of 96323). This exception was added from the Gazette annex of the royal decree of 13 June 2010 (Dutch quotes; the French column reads the same), and the title and action now name it. Whether a given company has introduced that regime with the required agreement and joint-committee approval is a company fact, unknown here. A negative scenario: a worker starting at 9 a.m. in a company without the art. 4bis § 4 regime who is sent home after 6 hours is outside the exception, so the full 8-hour day applies.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d

- inputSha256: `0b51414ec9b3dddc49b9588165ab6225e4e9ed39605a5e29f4caf41a1df9d243`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-927f346d78496cc2a107dc6d (context), fps-employment-posting-sheet-pc124-en/p-e88ca8b9108ecb41a68007ab (cited), fps-employment-posting-sheet-pc124-en/p-d8d80f6cf587bdce99268966 (context), fps-employment-posting-sheet-pc124-en/p-662cacc9c5b5b38d3436fcdb (cited), fps-employment-posting-sheet-pc124-en/p-826a3ddff4badd39074a973e (cited), fps-employment-posting-sheet-pc124-en/p-b0e705ea26b68bb4922309fc (context), fps-employment-posting-sheet-pc124-fr/p-ad89dc7cf6123530493c5567 (context), fps-employment-posting-sheet-pc124-fr/p-51bf59dda4d2799b79e95c31 (cited), fps-employment-posting-sheet-pc124-fr/p-82bec81c5947adebbe0506d3 (context), fps-employment-posting-sheet-pc124-en/p-67c76f2de85f22a2a95fbd7d (cited), fps-employment-posting-sheet-pc124-en/p-5888d9675434a7b370962362 (context), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-4b770df28f2cecafbb0ed788 (cited), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-c4c4a49c2fcce1687a6241e7 (context), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-2370a287d063c54bcc66f9da (context), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-5a701f8e812e1ea890d1b5ef (cited), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-0e937fb4b3b1387dc9f25c84 (context), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-b5c57316e61ae87e00f7eaf6 (cited), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-5acc2e6829642847142b06f8 (cited), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-9ff901e9d70df7ccfee1d7a4 (context), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-67d96507cd12dc7b40c24541 (context), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-7f3cfc57f909cb76c372e81e (cited), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-b5ce04b79083f3ce32b9bb53 (cited), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-66010546c6e6480ad1d6cd0b (cited), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-502f72b2177cc902cc147674 (cited), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-207049a491c4d0ee30d27243 (cited), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-3b9debf016b10b94e07b14fe (context), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-e6ec5df21883f33f8b677d52 (context), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-7e4aa98d8a98db856e7a15cd (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-1e3abba3a25342132e80ac79 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-1704ad5484a9f18c80b6c444 (context), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-7106f84ffa33bb2975393248 (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-fe7a0fca80c7dcf63e80acee (context), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-32af23e4046d664e29b8d8b3 (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-4d5c8eba83559f29ccd78abc (context), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-af79276fca6ec5c6abe54c5a (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-6a5a2f9f8b0ea80540768c2e (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-e20d759a4ea58abe5f765a46 (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-bfed1ca2fe44426c717d0937 (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-78732f57abcfe695be19e42f (context), pc124-cao-2026-03-19-ready-mixed-amendment/p-68f439d28bc7cbd10352b8cb (context), pc124-cao-2026-03-19-ready-mixed-amendment/p-fd76cd7cb0360c900aedb733 (cited), pc124-cao-2026-03-19-ready-mixed-amendment/p-a8b019ec8bb31274bada1a60 (cited), pc124-cao-2026-03-19-ready-mixed-amendment/p-aa493a0d36f8041619027106 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d","kind":"threshold","title":"PC 124 ready-mixed concrete: up to 10 hours a day, average 40 hours a week over 1 April to 31 March, kept as a rule by rest days; above a 24-hour pot, also by shorter days of at least 6 uninterrupted hours with the agreement of art. 7 § 5; no negative balance; schedules introduced after the information procedure of arts. 7 and 8","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-e88ca8b9108ecb41a68007ab","quote":"Art. 4. § 1. Pursuant to the provisions of Article 2, the working time may be set at 10 working hours per"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-e88ca8b9108ecb41a68007ab","quote":"day. § 2. The average weekly working time calculated on an annual basis from 1 April to 31 March of"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-e88ca8b9108ecb41a68007ab","quote":"As far as the conditions laid down by art.4bis are respected, the working week is observed by granting"},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-826a3ddff4badd39074a973e","quote":"the art.3 § 2 of this agreement. In this case, the minimum daily working hours may not be less than 6"},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-826a3ddff4badd39074a973e","quote":"hours. The working day cannot be interrupted. A negative balance shall not be tolerated."},{"id":"e6","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-51bf59dda4d2799b79e95c31","quote":"inférieure à la durée fixée à l'article 3, § 2 de cette convention. Dans ce cas, la durée minimale de"},{"id":"e7","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-51bf59dda4d2799b79e95c31","quote":"est interdit d'avoir des soldes négatifs."},{"id":"e8","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-67c76f2de85f22a2a95fbd7d","quote":"Art. 5. The overtime allowance is due when working hours exceed 10 hours per day or 1,752 hours"},{"id":"e9","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-662cacc9c5b5b38d3436fcdb","quote":"§ 4. On top of a pot of 24 hours to be recuperated in the form of full days, the weekly duration set in"},{"id":"e10","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-4b770df28f2cecafbb0ed788","quote":"13 JUNI 2010. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e11","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-4b770df28f2cecafbb0ed788","quote":"van 22 juni 2006 betreffende de uitwerking van nieuwe arbeids-"},{"id":"e12","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-4b770df28f2cecafbb0ed788","quote":"BELGISCH STAATSBLAD — 20.08.2010 − Ed. 3 — MONITEUR BELGE"},{"id":"e13","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-5a701f8e812e1ea890d1b5ef","quote":"ber 2009 onder het nummer 96323/CO/124)"},{"id":"e14","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-5acc2e6829642847142b06f8","quote":"Art. 6. Deze collectieve arbeidsovereenkomst treedt in werking op Art. 6. Cette convention collective de travail entre en vigueur le\n1 oktober 2009."},{"id":"e15","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-7f3cfc57f909cb76c372e81e","quote":"arbeidsduur vastgesteld worden op 10 uren per dag."},{"id":"e16","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-b5ce04b79083f3ce32b9bb53","quote":"gaande van 1 april tot 31 maart van het daaropvolgend jaar kan de 40"},{"id":"e17","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-207049a491c4d0ee30d27243","quote":"dagelijkse arbeidsuur niet korter zijn dan 6 uur. De werkdag kan niet"},{"id":"e18","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-207049a491c4d0ee30d27243","quote":"onderbroken worden. Het is verboden om negatieve saldi te hebben."},{"id":"e19","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-7e4aa98d8a98db856e7a15cd","quote":"18 MEI 2008. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e20","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e21","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e22","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-b5c57316e61ae87e00f7eaf6","quote":"§ 5. De door paragraaf 4 van artikel 4bis bepaalde arbeidsregeling"},{"id":"e23","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-b5c57316e61ae87e00f7eaf6","quote":"akkoord van de syndicale afvaardiging."},{"id":"e24","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-b5c57316e61ae87e00f7eaf6","quote":"Bij ontstentenis van een syndicale afvaardiging, kan deze arbeidsre-"},{"id":"e25","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-b5c57316e61ae87e00f7eaf6","quote":"akkoord wordt via een werkgeversorganisatie aan het paritair comité"},{"id":"e26","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-b5c57316e61ae87e00f7eaf6","quote":"ter goedkeuring voorgelegd."},{"id":"e27","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-7106f84ffa33bb2975393248","quote":"die stortklaar beton produceren en/of leveren;"},{"id":"e28","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-7106f84ffa33bb2975393248","quote":"2° de werkgevers die de arbeiders en arbeidsters bedoeld onder 1°"},{"id":"e29","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-66010546c6e6480ad1d6cd0b","quote":"Art. 4bis. § 1. In de regel wordt de door artikel 4, § 2, vastgestelde"},{"id":"e30","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-66010546c6e6480ad1d6cd0b","quote":"wekelijkse arbeidsduur door de toekenning van rustdagen nageleegd."},{"id":"e31","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-32af23e4046d664e29b8d8b3","quote":"§ 2. De compensatie gebeurt naar rato van één rustdag per 8"},{"id":"e32","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-502f72b2177cc902cc147674","quote":"de interne limiet van 65 uren, bedoeld in artikel 26bis van de"},{"id":"e33","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-7f3cfc57f909cb76c372e81e","quote":"is de rusttijd tussen twee prestaties ten minste 11 uren."},{"id":"e34","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-af79276fca6ec5c6abe54c5a","quote":"§ 2. De werkgever overhandigt aan de syndicale afvaardiging de"},{"id":"e35","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-af79276fca6ec5c6abe54c5a","quote":"diging tekenen een ontvangstbewijs en overhandigen dit aan de"},{"id":"e36","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-6a5a2f9f8b0ea80540768c2e","quote":"§ 3. Bij ontstentenis van een syndicale afvaardiging in de onderne-"},{"id":"e37","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-6a5a2f9f8b0ea80540768c2e","quote":"king van een bericht in de lokalen van de onderneming met de tekst"},{"id":"e38","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-e20d759a4ea58abe5f765a46","quote":"§ 4. Na de voorafgaandelijke informatie, informeren de ondernemin-"},{"id":"e39","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-e20d759a4ea58abe5f765a46","quote":"komst. Een kopie van het ontvangstbewijs wordt bij deze informatie"},{"id":"e40","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-bfed1ca2fe44426c717d0937","quote":"worden aangeplakt in de onderneming en maken integrerend deel uit"},{"id":"e41","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-bfed1ca2fe44426c717d0937","quote":"van het arbeidsreglement vanaf de verzending aan de voorzitter van"},{"id":"e42","sourceId":"pc124-cao-2026-03-19-ready-mixed-amendment","passageId":"p-fd76cd7cb0360c900aedb733","quote":"déjà modifiée par la convention collective de"},{"id":"e43","sourceId":"pc124-cao-2026-03-19-ready-mixed-amendment","passageId":"p-fd76cd7cb0360c900aedb733","quote":"travail du 8 octobre 2009 (n"},{"id":"e44","sourceId":"pc124-cao-2026-03-19-ready-mixed-amendment","passageId":"p-a8b019ec8bb31274bada1a60","quote":"remplacé par la disposition suivante:"}],"actor":{"text":"Employer of manual workers in a ready-mixed concrete company.","evidenceIds":["e1","e27","e28"]},"action":{"text":"May set working time at 10 hours per day, provided the average weekly working time over 1 April to 31 March does not exceed 40 hours, kept by paid full rest days and/or shorter schedules.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"As a rule the 40-hour average is kept by granting rest days (art. 4bis § 1), at one rest day per 8 additional hours worked (§ 2); the compensatory rest must fall on a day the worker would normally have worked. Rest must also be granted in full days when the internal limit of 65 hours of art. 26bis of the Labour Act of 16 March 1971 is reached, or when the days of §§ 1 and 2 do not suffice before the end of the 12-month period (§ 3).","evidenceIds":["e29","e30","e31","e32"]},{"text":"Beyond a pot of 24 hours recovered as full days, shorter schedules are allowed with a minimum of 6 hours a day, without interruption, and no negative balance.","evidenceIds":["e4","e5","e6","e7","e9"]},{"text":"The shorter-schedule regime of art. 4bis § 4 may be introduced only with the agreement of the union delegation or, where there is none, of the workers; that agreement is submitted through an employers' organisation to the joint committee for approval (art. 7 § 5 of agreement 80435 as completed by agreement 96323).","evidenceIds":["e22","e23","e24","e25","e26"]},{"text":"Where the starting time is changed under art. 3 § 1, the rest between two shifts is at least 11 hours (art. 4 § 1, third paragraph, as replaced).","evidenceIds":["e33"]},{"text":"Introduction of the new schedules (art. 7 of agreement 80435): the employer hands the agreement's text to the union delegation and informs its members beforehand, who sign a receipt (§ 2); without a union delegation, the workers are informed beforehand by posting a notice with the agreement's text in the company premises, and they sign a receipt, which may be a list of names and signatures (§ 3); after that prior information the company informs the chair of the joint committee, attaching a copy of the receipt (§ 4). The schedules are posted and form part of the work rules from the sending of that information to the chair (art. 8).","evidenceIds":["e34","e35","e36","e37","e38","e39","e40","e41"]}],"timing":[{"text":"The rules summarised here are art. 4 of agreement 80435/CO/124 as replaced, and art. 4bis as inserted, by art. 3 of agreement 96323/CO/124 of 8 October 2009, in force from 1 October 2009. Agreement 96323 was made generally binding by the royal decree of 13 June 2010 (Gazette of 20 August 2010, third edition); agreement 80435 by the royal decree of 18 May 2008. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; 1 October 2009 is less than a year before 20 August 2010, so the replaced art. 4 and the new art. 4bis bind generally from 1 October 2009.","evidenceIds":["e10","e11","e12","e13","e14","e15","e16","e17","e18","e19","e20","e21"]},{"text":"No later amendment of arts. 4 and 4bis is recorded: the PC 124 agreement of 19 March 2026 (199091/CO/124, deposited text) describes agreement 80435 as already amended by agreement 96323 of 8 October 2009 only, and itself replaces art. 11 (meal allowance) only.","evidenceIds":["e42","e43","e44"]}],"quantities":[{"text":"Overtime allowance due above 10 hours a day or 1,752 hours in the reference period.","evidenceIds":["e8"]}],"limitations":["Research packages rq-0853f8fa53cce28e580ed95798aeb8c8, rq-45a441b61022837d9bd4a1968a2d0d57, rq-835b074f5a2367847f413d16aacefef8 (batch P1-034). Passages cited as surrounding context or as the parallel language version, outside these packages: p-662cacc9c5b5b38d3436fcdb, p-67c76f2de85f22a2a95fbd7d.","Source: FPS Employment (FOD WASO) posting information sheet for joint committee 124, English version (latest modification 13/10/2026) and FPS Employment (SPF ETCS) posting information sheet for joint committee 124, French version (dernière adaptation 13/10/2026). Official guidance (INSTRUCTION), not law: it summarises collective labour agreements (CLAs) and royal decrees of joint committee 124. Check the underlying CLA text, the royal decree declaring it generally binding, its Gazette publication and later amendments before relying on this reading.","Ready-mixed concrete CLA of 26 June 2006 (80435), amended by CLA of 8 October 2009 (96323), as summarised on the sheet; applies to manual workers of companies producing and/or supplying ready-mixed concrete and their employers.","EN p-b0e705ea26b68bb4922309fc and p-67c76f2de85f22a2a95fbd7d (art. 4ter, art. 5) are context; art. 4ter keeps the inner limit of 130 hours under the CLA of 29 September 2005.","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions.","Update 2026-12-09: the royal decree of 13 June 2010 binding agreement 96323 is now archived as pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 (Gazette of 20 August 2010, annex in Dutch and French) and was read, with the royal decree of 18 May 2008 binding 80435 (pc124-ready-mixed-work-regimes-cao-binding-2008-05-18). They settle what the sheet only asserted: art. 4 § 1 (10 hours a day), art. 4 § 2 (weekly average of 40 hours over 1 April to 31 March, kept by paid full rest days and/or shorter schedules, subject to art. 4bis) and art. 4bis § 4 (above a pot of 24 hours recovered in full days, shorter schedules of at least 6 hours a day, without interruption, no negative balance) read as summarised here and are generally binding from 1 October 2009. The effective dates are this reader's application of art. 32 to the dates in the decrees, for the reviewer to confirm. Not described here and in the annex: art. 4 § 1 keeps 11 hours of rest between two shifts when the start time is changed under art. 3 § 1; art. 4bis §§ 1 to 3 make rest days the rule (one rest day per 8 additional hours, to be granted on bad-weather days or in periods of lack of work, and in full days when the internal limit of 65 hours is reached); under the new art. 7 § 5 the art. 4bis § 4 regime needs the agreement of the union delegation or, without one, of the workers with approval by the joint committee. Date of 80435: the royal decree of 18 May 2008 dates the agreement 26 June 2006 (title, art. 1 and annex heading, both languages), as the posting sheet does; the deposited text, the amending agreement 96323 and the royal decree of 13 June 2010 say 22 June 2006. Registration number 80435/CO/124 is the same in all, so it is one agreement; which date is right is not settled. The overtime thresholds are art. 5 of 80435 in the 2008 Gazette annex (supplement due when working time exceeds 10 hours a day or 1,752 hours over the period of art. 4 § 2), which 96323 does not change. Still open: amendments after 2009 were not searched for.","LR5 improvement 2026-12-11: the title now states rest days as the rule (art. 4bis § 1) and shorter days only above the 24-hour pot with the art. 7 § 5 agreement; conditions were added for art. 4bis §§ 1 to 3 (rest days, full days at the 65-hour internal limit), the 11-hour rest of art. 4 § 1 and the introduction procedure of arts. 7 §§ 2-4 and 8 (Gazette annex of 2008, which 96323 completes only with § 5); the actor now cites art. 1 of 80435. The open point 'amendments after 2009 were not searched for' is closed as far as the archive goes: agreement 199091 names 96323 as the only earlier amendment and changes art. 11 only; it is deposited text without an archived binding decree, and no FOD WASO search for later agreements is archived.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### pc124-conditions-cao-2011-binding-2012-09-20-a p-27888d2c0a0489815e29e4f5 (context by lk-0bf95f62-8143-420e-9109-e76652bd6e80, lk-a82a0bfb-4ea3-432e-b293-e200488e98bd)

```text
§ 9. Er wordt aanbevolen om in de ondernemingen een mobiliteitsplan op te stellen in overleg met de syndicale delegatie en de werknemers.
De werkgever zal de principes opstellen voor het vervoer van de arbeiders naar de bouwplaatsen, waarbij zal rekening gehouden worden met volgende elementen : de plaats van de bouwplaats, de woonplaats van de arbeiders en de competenties nodig op de bouwplaats.
HOOFDSTUK XVI. - Kost en huisvesting
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-cebd4326e27a88f31b4785d2 (cited by lk-0bf95f62-8143-420e-9109-e76652bd6e80, lk-a82a0bfb-4ea3-432e-b293-e200488e98bd)

```text
Art. 31. Wanneer de arbeider werkzaam is op een werkplaats die zo ver van zijn woonplaats verwijderd is, dat hi] onmogelijk dagelijks naar huis kan terugkeren, moet de werkgever hem naar behoren kost en huisvesting verstrekken.
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-dc569a3834620489a02da508 (cited by lk-0bf95f62-8143-420e-9109-e76652bd6e80, lk-45a78abf-ab69-40f4-be77-e9fc063eab9c, lk-a82a0bfb-4ea3-432e-b293-e200488e98bd)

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

### pc124-conditions-cao-2011-binding-2012-09-20-a p-678ef1314d89a07e1761b99f (cited by lk-0bf95f62-8143-420e-9109-e76652bd6e80, lk-45a78abf-ab69-40f4-be77-e9fc063eab9c, lk-a82a0bfb-4ea3-432e-b293-e200488e98bd)

```text
Art. 33. De kosten die verbonden zijn aan de geneeskundige schifting en het geneeskundig toezicht op de bestuurders van motorvoertuigen, ingesteld door het koninklijk besluit van 23 maart 1998 (Belgisch Staatsblad van 30 april 1998), worden gedragen door de werkgever. De administratieve kost wordt terugbetaald door de werknemer, indien hij de onderneming vrijwillig verlaat of ontslagen wordt omwille van dringende reden binnen het jaar van het bekomen van het bewijs.
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-13894706699c67e8ae12d0c3 (context by lk-0bf95f62-8143-420e-9109-e76652bd6e80, lk-a82a0bfb-4ea3-432e-b293-e200488e98bd)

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

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-24a1683fb97071a42659221f (cited by lk-0bf95f62-8143-420e-9109-e76652bd6e80, lk-a82a0bfb-4ea3-432e-b293-e200488e98bd)

```text
Art. 4. Lorsque l’ouvrier est occupé sur un lieu de travail situé à une Art. 4. Wanneer de arbeider werkzaam is op een werkplaats die zo
telle distance de son domicile qu’il ne peut rentrer journellement chez ver van zijn woonplaats verwijderd is, dat hij onmogelijk dagelijks naar
lui, l’employeur est tenu de lui fournir un logis et une nourriture huis kan terugkeren, moet de werkgever hem naar behoren kost en
convenables. huisvesting verstrekken.
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-62a424969c50b5880c737b80 (cited by lk-0bf95f62-8143-420e-9109-e76652bd6e80, lk-a82a0bfb-4ea3-432e-b293-e200488e98bd)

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

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-3a91be3ac39eb5894fabed00 (cited by lk-0bf95f62-8143-420e-9109-e76652bd6e80, lk-a82a0bfb-4ea3-432e-b293-e200488e98bd)

```text
Toutefois, le montant de ces indemnités n’est modifié que lorsque Het bedrag van die vergoedingen wordt evenwel slechts aangepast
l’incidence de la liaison à l’indice implique les changements suivants : wanneer de koppeling aan het indexcijfer volgende weerslag heeft :
a) une augmentation ou diminution de 0,02 EUR pour l’indemnité de a) verhoging of verlaging met 0,02 EUR voor de huisvestings-
logement; vergoeding;
b) une augmentation ou diminution de 0,05 EUR pour l’indemnité de b) verhoging of verlaging met 0,05 EUR voor de kostvergoeding.
nourriture.
CHAPITRE V. — Frais liés à la sélection médicale et au tachygraphe HOOFDSTUK V. — Kosten verbonden aan medische schifting en tachograaf
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-4a9e5ea5e179cd4bc81ce6b5 (context by lk-0bf95f62-8143-420e-9109-e76652bd6e80, lk-45a78abf-ab69-40f4-be77-e9fc063eab9c, lk-a82a0bfb-4ea3-432e-b293-e200488e98bd, lk-eae89cc0-71cd-4a11-a804-8c60dd0de86e)

```text
travail pendant la fermeture annuelle). Sont intégrés en outre au calcul opgenomen in de berekening de eindejaarspremie, het werkgeversaan-
la prime de fin d’année, la part patronale des tickets repas, le simple deel van de maaltijdtickets, het enkel vakantiegeld en de 1/2 van het
pécule et la 1/2 du double pécule de vacances. dubbel vakantiegeld.
CHAPITRE III. — Validité HOOFDSTUK III. — Geldigheid
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-c2c0ae38e398888d86f59aae (cited by lk-0bf95f62-8143-420e-9109-e76652bd6e80, lk-45a78abf-ab69-40f4-be77-e9fc063eab9c, lk-a82a0bfb-4ea3-432e-b293-e200488e98bd, lk-eae89cc0-71cd-4a11-a804-8c60dd0de86e)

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

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-0da968be700c53621d3c56b2 (context by lk-0bf95f62-8143-420e-9109-e76652bd6e80, lk-45a78abf-ab69-40f4-be77-e9fc063eab9c, lk-a82a0bfb-4ea3-432e-b293-e200488e98bd, lk-eae89cc0-71cd-4a11-a804-8c60dd0de86e)

```text
artikel 28;
23726 MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD
Vu la demande de la Commission paritaire de la construction; Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Sur la proposition du Ministre de l’Emploi, Op de voordracht van de Minister van Werk,
Nous avons arrêté et arrêtons : Hebben Wij besloten en besluiten Wij :
er
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-413664857022c437399ab350 (cited by lk-0bf95f62-8143-420e-9109-e76652bd6e80, lk-45a78abf-ab69-40f4-be77-e9fc063eab9c, lk-a82a0bfb-4ea3-432e-b293-e200488e98bd, lk-eae89cc0-71cd-4a11-a804-8c60dd0de86e)

```text
MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD 23725
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-79954457e6b2d80951e2e9bf (context by lk-0bf95f62-8143-420e-9109-e76652bd6e80, lk-45a78abf-ab69-40f4-be77-e9fc063eab9c, lk-a82a0bfb-4ea3-432e-b293-e200488e98bd, lk-eae89cc0-71cd-4a11-a804-8c60dd0de86e)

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

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-c2885f53596d5e439543c582 (context by lk-0bf95f62-8143-420e-9109-e76652bd6e80, lk-45a78abf-ab69-40f4-be77-e9fc063eab9c, lk-a82a0bfb-4ea3-432e-b293-e200488e98bd, lk-eae89cc0-71cd-4a11-a804-8c60dd0de86e)

```text
Article 1 . Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage
du 12 juin 2014, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 12 juni 2014, geslo-
paritaire de la construction, relative à diverses conditions de travail. ten in het Paritair Comité voor het bouwbedrijf, betreffende diverse
arbeidsvoorwaarden.
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-98757d8e8c1759f5d686f794 (cited by lk-0bf95f62-8143-420e-9109-e76652bd6e80, lk-45a78abf-ab69-40f4-be77-e9fc063eab9c, lk-a82a0bfb-4ea3-432e-b293-e200488e98bd, lk-eae89cc0-71cd-4a11-a804-8c60dd0de86e)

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

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-690f3e0d762ca1fef3c8bb73 (context by lk-0bf95f62-8143-420e-9109-e76652bd6e80, lk-45a78abf-ab69-40f4-be77-e9fc063eab9c, lk-a82a0bfb-4ea3-432e-b293-e200488e98bd, lk-eae89cc0-71cd-4a11-a804-8c60dd0de86e)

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

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-3874b65e820b4486bed8247a (cited by lk-0bf95f62-8143-420e-9109-e76652bd6e80, lk-45a78abf-ab69-40f4-be77-e9fc063eab9c, lk-a82a0bfb-4ea3-432e-b293-e200488e98bd, lk-eae89cc0-71cd-4a11-a804-8c60dd0de86e)

```text
Art. 7. L’employeur prend à sa charge les frais liés à la carte Art. 7. De werkgever neemt de kosten op zich die verbonden zijn
personnelle pour l’utilisation du tachygraphe. Si l’ouvrier concerné aan de persoonlijke kaart voor het gebruik van de tachograaf. Indien de
quitte volontairement l’entreprise ou est licencié pour motif grave dans betrokken arbeider binnen de 5 jaar de onderneming verlaat of
les 5 ans, il doit alors rembourser une partie de ces frais à l’employeur ontslagen wordt om dringende redenen, dan dient hij een deel van deze
(proportionnellement au temps écoulé). kost (pro rata temporis) terug te betalen.
CHAPITRE VI. — Durée de validité HOOFDSTUK VI. — Geldigheidsduur
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-5b2d817a0ef729f2b1a03ed0 (cited by lk-0bf95f62-8143-420e-9109-e76652bd6e80, lk-45a78abf-ab69-40f4-be77-e9fc063eab9c, lk-a82a0bfb-4ea3-432e-b293-e200488e98bd, lk-eae89cc0-71cd-4a11-a804-8c60dd0de86e)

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

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-d7cb1aed208936c2a13a36d8 (context by lk-0bf95f62-8143-420e-9109-e76652bd6e80, lk-45a78abf-ab69-40f4-be77-e9fc063eab9c, lk-a82a0bfb-4ea3-432e-b293-e200488e98bd, lk-eae89cc0-71cd-4a11-a804-8c60dd0de86e)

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

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (context by lk-0bf95f62-8143-420e-9109-e76652bd6e80, lk-45a78abf-ab69-40f4-be77-e9fc063eab9c, lk-4cdca7b6-f3cc-464e-8882-cf817b56965f, lk-7428c7a2-e2b5-4617-a3b3-e682f259aa9e, lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9, lk-8b66ad3e-e77a-4eea-9afc-831601c0d947, lk-97bd6450-8ae7-420f-bd35-e9bff2754e74, lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1, lk-a82a0bfb-4ea3-432e-b293-e200488e98bd, lk-aeab4141-11d3-4367-9a17-29192da1327c, lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44, lk-eae89cc0-71cd-4a11-a804-8c60dd0de86e, lk-eb70b8c0-8ef3-4953-86a7-10193728baf3, lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-0bf95f62-8143-420e-9109-e76652bd6e80, lk-45a78abf-ab69-40f4-be77-e9fc063eab9c, lk-4cdca7b6-f3cc-464e-8882-cf817b56965f, lk-7428c7a2-e2b5-4617-a3b3-e682f259aa9e, lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9, lk-8b66ad3e-e77a-4eea-9afc-831601c0d947, lk-97bd6450-8ae7-420f-bd35-e9bff2754e74, lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1, lk-a82a0bfb-4ea3-432e-b293-e200488e98bd, lk-aeab4141-11d3-4367-9a17-29192da1327c, lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44, lk-eae89cc0-71cd-4a11-a804-8c60dd0de86e, lk-eb70b8c0-8ef3-4953-86a7-10193728baf3, lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (context by lk-0bf95f62-8143-420e-9109-e76652bd6e80, lk-45a78abf-ab69-40f4-be77-e9fc063eab9c, lk-4cdca7b6-f3cc-464e-8882-cf817b56965f, lk-7428c7a2-e2b5-4617-a3b3-e682f259aa9e, lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9, lk-8b66ad3e-e77a-4eea-9afc-831601c0d947, lk-97bd6450-8ae7-420f-bd35-e9bff2754e74, lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1, lk-a82a0bfb-4ea3-432e-b293-e200488e98bd, lk-aeab4141-11d3-4367-9a17-29192da1327c, lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44, lk-eae89cc0-71cd-4a11-a804-8c60dd0de86e, lk-eb70b8c0-8ef3-4953-86a7-10193728baf3, lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-2df1826967734ad49ebf559c (cited by lk-45a78abf-ab69-40f4-be77-e9fc063eab9c, lk-8b66ad3e-e77a-4eea-9afc-831601c0d947)

```text
Art. 34. De werkgever neemt de kosten op zich die verbonden zijn aan de persoonlijke kaart voor het gebruik van de tachograaf. Indien de betrokken arbeider binnen de 5 jaar de onderneming verlaat of ontslagen wordt om dringende redenen, dan dient hij een deel van deze kost (pro rata temporis) terug te betalen.
HOOFDSTUK XVIII. - Geldigheidsduur
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-9c80802500f02a3c75c49c3c (cited by lk-45a78abf-ab69-40f4-be77-e9fc063eab9c, lk-8b66ad3e-e77a-4eea-9afc-831601c0d947)

```text
Art. 35. Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2011 en vervangt de collectieve arbeidsovereenkomst van 21 juni 2007 betreffende de arbeidsvoorwaarden en de collectieve arbeidsovereenkomst van 13 oktober 2011 betreffende de arbeidsvoorwaarden, geldig van 1 januari 2009 tot 31 december 2010.
Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat ze te allen tijde kan worden aangepast aan bepalingen van andere in het Paritair Comité voor het bouwbedrijf gesloten collectieve arbeidsovereenkomsten.
Zij kan door één der partijen worden opgezegd met in achtneming van een opzeggingstermijn van zes maanden. De opzegging wordt betekend bij aangetekend schrijven, gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-92a00f778fd0a8e5a16bcb0a (context by lk-45a78abf-ab69-40f4-be77-e9fc063eab9c, lk-a82a0bfb-4ea3-432e-b293-e200488e98bd)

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

### pc124-cao-2014-06-12-travel-costs p-190af72816ebb5acbf75e08b (context by lk-4cdca7b6-f3cc-464e-8882-cf817b56965f)

```text
Artikel 8. Het betalen van de mobiliteitsvergoeding Article 8. Le paiement de l'indemnité de mobilité a
gebeurt tezelfdertijd ais de terugbetaling van de prijs lieu en même temps que le remboursement des frais
van de reiskosten, die op die wijze wordt aangevuld. de déplacement, celui-ci étant ainsi complété.
```

### pc124-cao-2014-06-12-travel-costs p-aafdf4872ab8939051bf44ca (cited by lk-4cdca7b6-f3cc-464e-8882-cf817b56965f)

```text
Artikel 9. Op de loonfiche staat het bedrag vermeld Article 9. La fiche de salaire comprend le montant
van de mobiliteitsvergoeding. de l'indemnité de mobilité.
De werkgever is verplicht om per maand een L'employeur est tenu de délivrer par mois un détail
schriftelijk detail af te geven aan de arbeider. Dit écrit à l'ouvrier. Ce détail doit être délivré
detail moet voor de eerste maal maandelijks mensuellement pour la première fois pour
afgegeven worden voor juli 2014. juillet 2014.
Het detail vermeldt per dag het aantal werkelijk Le détail comprend par jour le nombre réel de
afgelegde kilometers volgens de berekeningswijze kilomètres parcourus selon le mode de calcul
die de werkgever toepast conform artikel 3 van deze appliqué par l'employeur conformément à l'article 3
cao, en het toegekende bedrag. Het wordt samen de la présente CCT et le montant octroyé. Le détail
met de loonfiche afgegeven. est délivré en même temps que la fiche de salaire.
De arbeider individueel of de syndicale afvaardiging L'ouvrier individuellement ou la délégation syndicale
collectief kunnen de werkgever vrijstellen van deze collectivement peuvent dispenser l'employeur de
verplichting. Daar waar op het niveau van de cette obligation. Là où il existe des accords au
onderneming akkoorden bestaan (individueel of niveau de l'entreprise (individuellement ou
collectief), worden ze herbevestigd of wordt er een collectivement), ceux-ci sont reconfirmés ou un
nieuw akkoord gesloten tegen 30 september 2014. nouvel accord est conclu pour le 30 septembre
2014.
Er wordt geen afbreuk gedaan aan de bestaande Aucune modification n'est apportée aux dispositions
regelingen op ondernemingsniveau met betrekking existantes au niveau de l'entreprise et relatives au
```

### pc124-cao-2014-06-12-travel-costs p-34b15f19e5fb6ddd3504e932 (context by lk-4cdca7b6-f3cc-464e-8882-cf817b56965f)

```text
tot de wijze en de modaliteiten van de berekening mode et modalités de calcul de la distance
van de werkelijk afgelegde afstand. réellement parcourue.
```

### pc124-cao-2019-09-30-travel p-3fd7ab4fee623bcf7bf369cd (cited by lk-4cdca7b6-f3cc-464e-8882-cf817b56965f, lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9, lk-eb70b8c0-8ef3-4953-86a7-10193728baf3)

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

### pc124-cao-2019-09-30-travel p-5324fda7d3e7536fdc511653 (cited by lk-4cdca7b6-f3cc-464e-8882-cf817b56965f, lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9, lk-eb70b8c0-8ef3-4953-86a7-10193728baf3)

```text
§2. Deze cao vervangt de cao van 12 juni 2014 §2. La présente convention collective de travail
betreffende de tegemoetkoming in de reiskosten remplace la CCT du 12 juin 2014 relative aux
(registratienummer 123377IC0/1240000) interventions dans les frais de déplacement
(numéro d'enregistrement: 123377ICOI 1240000).
```

### pc124-cao-2019-09-30-travel p-6e8c6c669f9a0f79208290ac (context by lk-4cdca7b6-f3cc-464e-8882-cf817b56965f, lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9, lk-eb70b8c0-8ef3-4953-86a7-10193728baf3)

```text
§3. In afwijking van §1 hebben de bepalingen van §3. Par dérogation au 1er alinéa, les dispositions
artikelen 1 en 10 uitwerking vanaf 1 januari 2019 des articles 1 et 10 produisent leur effets à partir du
en worden gesloten voor dezelfde 1er janvier 2019 et sont conclues pour la même
geldigheidsduur en onder dezelfde voorwaarde
durée de validité et à la même condition qu'au §1er
als deze bepaald in §1.
```

### pc124-cao-2019-09-30-travel p-5745ea50a274910ddb0803a2 (context by lk-4cdca7b6-f3cc-464e-8882-cf817b56965f, lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9, lk-eb70b8c0-8ef3-4953-86a7-10193728baf3)

```text
Article 12.
```

### pc124-travel-cao-binding-2015-04-10 p-f75dff7ef885f5e110c7999e (context by lk-4cdca7b6-f3cc-464e-8882-cf817b56965f, lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9, lk-8b66ad3e-e77a-4eea-9afc-831601c0d947, lk-aeab4141-11d3-4367-9a17-29192da1327c, lk-eb70b8c0-8ef3-4953-86a7-10193728baf3)

```text
artikel 28;
Vu la demande de la Commission paritaire de la construction; Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Sur la proposition du Ministre de l’Emploi, Op de voordracht van de Minister van Werk,
Nous avons arrêté et arrêtons : Hebben Wij besloten en besluiten Wij :
```

### pc124-travel-cao-binding-2015-04-10 p-4746db85f08f33c27ef4746f (cited by lk-4cdca7b6-f3cc-464e-8882-cf817b56965f, lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9, lk-8b66ad3e-e77a-4eea-9afc-831601c0d947, lk-aeab4141-11d3-4367-9a17-29192da1327c, lk-eb70b8c0-8ef3-4953-86a7-10193728baf3)

```text
Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage
du 12 juin 2014, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 12 juni 2014, geslo-
paritaire de la construction, relative à l’intervention dans les frais de ten in het Paritair Comité voor het bouwbedrijf, betreffende de
déplacement. tegemoetkoming in de reiskosten.
```

### pc124-travel-cao-binding-2015-04-10 p-952176e8187fc951aa2fc823 (cited by lk-4cdca7b6-f3cc-464e-8882-cf817b56965f, lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9, lk-8b66ad3e-e77a-4eea-9afc-831601c0d947, lk-aeab4141-11d3-4367-9a17-29192da1327c, lk-eb70b8c0-8ef3-4953-86a7-10193728baf3)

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

### pc124-travel-cao-binding-2015-04-10 p-3dd5dc2ffa780e7d52e631c4 (cited by lk-4cdca7b6-f3cc-464e-8882-cf817b56965f, lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9, lk-8b66ad3e-e77a-4eea-9afc-831601c0d947, lk-aeab4141-11d3-4367-9a17-29192da1327c, lk-eb70b8c0-8ef3-4953-86a7-10193728baf3)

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

### pc124-cao-2019-09-30-travel p-b0370f71ff5bf31e05189b19 (context by lk-4cdca7b6-f3cc-464e-8882-cf817b56965f)

```text
Artikel 8. Het betalen van de mobiliteitsvergoeding Article 8. Le paiement de l'indemnité de mobilité a
gebeurt tezelfdertijd als de terugbetaling van de lieu en même temps que le remboursement des
prijs van de reiskosten, die op die wijze wordt frais de déplacement, celui-ci étant ainsi complété.
aangevuld.
```

### pc124-cao-2019-09-30-travel p-b58ae6a35eb29b7e06bee24b (cited by lk-4cdca7b6-f3cc-464e-8882-cf817b56965f)

```text
Artikel 9. Op de loonfiche staat het bedrag vermeld Article 9. La fiche de salaire comprend le montant
van de mobiliteitsvergoeding. de l'indemnité de mobilité.
De werkgever is verplicht om per maand een L'employeur est tenu de délivrer par mois un détail
schriftelijk detail af te geven aan de arbeider. écrit à l'ouvrier.
Het detail vermeldt per dag het aantal werkelijk Le détail comprend par jour le nombre réel de
afgelegde kilometers volgens de berekeningswijze kilomètres parcourus selon le mode de calcul
die de werkgever toepast conform artikel 3 van appliqué par l'employeur conformément à l'article 3
deze cao, en het toegekende bedrag. Het wordt de cette CCT et le montant octroyé. Le détail est
samen met de loonfiche afgegeven. délivré en même temps que la fiche de salaire.
De arbeider individueel of de syndicale L'ouvrier individuellement ou la délégation
afvaardiging collectief kunnen de werkgever syndicale collectivement peuvent dispenser
vrijstellen van deze verplichting. l'employeur de cette obligation.
Er wordt geen afbreuk gedaan aan de bestaande Aucune modification n'est apportée aux
regelingen op ondernemingsniveau met betrekking dispositions existantes au niveau de l'entreprise et
tot de wijze en de modaliteiten van de berekening relatives au mode et modalités de calcul de la
van de werkelijk afgelegde afstand. distance réellement parcourue.
```

### pc124-cao-2019-09-30-travel p-1afff080f2d15a104b222dca (context by lk-4cdca7b6-f3cc-464e-8882-cf817b56965f)

```text
Artikel 10. De arbeider die op jaarbasis (januari- Article 10. l'ouvrier qui sur base annuelle (janvier-
december) een mobiliteitsvergoeding ontvangt décembre) reçoit une indemnité de mobilité pour
voor in totaa143.000 km of meer, heeft recht op een un total de 43.000 km ou plus, a droit à un « jour
"mobiliteitsdag", op te nemen in onderling akkoord mobilité », à prendre en accord avec l'employeur.
met de werkgever.
De werkgever betaalt voor de "mobiliteitsdag" het L'employeur paie le salaire normal pour le « jour
normaal loon, berekend conform het KB van 18 mobilité », calculé conformément à l'AR du 18 avril
april 1974 tot bepaling van de algemene wijze van 1974 déterminant les modalités générales
uitvoering van de wet van 4 januari 1974 d'exécution de la loi du 4 janvier 1974 relative aux
betreffende de feestdagen. jours fériés.
Tegemoetkoming in de reiskosten - CAO - 30/09/2019 - CCT - Intervention dans les frais de déplacement - 5
De "mobiliteitsdag" wordt in onderling akkoord met Le {(jour mobilité» est prise en accord avec
de werkgever opgenomen uiterlijk op 31 maart l'employeur au plus tard le 31 mars suivant l'année
volgend op het jaar waarop de "mobiliteitsdag" à laquelle se rapporte le {(jour mobilté ».
betrekking heeft.
De werkgever is het normaal loon enkel L'employeur ne doit le salaire normal que si le
verschuldigd indien de "mobiliteitsdag" effectief {(jour mobilité» est effectivement pris. II ne doit
wordt opgenomen. Hij moet het loon voor die dag pas verser de salaire pour ce jour si l'ouvrier ne
niet uitbetalen indien de arbeider de prend pas le {(jour mobilité» ou s'il n'a pas pu le
"mobiliteitsdag" niet opneemt of niet heeft kunnen prendre en raison d'une suspension ou de la
```

### pc124-cao-2016-02-11-travel-baremas p-e24172c63dd45c4a7977409e (context by lk-4cdca7b6-f3cc-464e-8882-cf817b56965f, lk-eb70b8c0-8ef3-4953-86a7-10193728baf3)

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

### pc124-cao-2016-02-11-travel-baremas p-8d994aa9657e5de7c9726964 (cited by lk-4cdca7b6-f3cc-464e-8882-cf817b56965f, lk-eb70b8c0-8ef3-4953-86a7-10193728baf3)

```text
Artikel 2. Deze cao heeft tot doel de cao van 12 juni Article 2. La présente CCT a pour but de modifier la
2014 betreffende de tegoemoetkoming in de CCT du 12 juin 2014 relative à l'intervention dans les
reiskosten (registratienummer: 123377/CO/124) te frais de déplacement (numéro d'enregistrement:
wijzigen. 123377/CO/124).
Hoofdstuk 2 - Wijzigende bepaling Chapitre 2 - Disposition modificative
```

### pc124-cao-2016-02-11-travel-baremas p-92c5224ff56643e9da7c8f5c (cited by lk-4cdca7b6-f3cc-464e-8882-cf817b56965f, lk-8b66ad3e-e77a-4eea-9afc-831601c0d947, lk-eb70b8c0-8ef3-4953-86a7-10193728baf3)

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

### pc124-cao-2016-02-11-travel-baremas p-9b9e9ab7b1f1726c8ca23618 (cited by lk-4cdca7b6-f3cc-464e-8882-cf817b56965f, lk-8b66ad3e-e77a-4eea-9afc-831601c0d947, lk-eb70b8c0-8ef3-4953-86a7-10193728baf3)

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

### pc124-cao-2016-02-11-travel-baremas p-d75b395b1f6d6ae1e89a6564 (cited by lk-4cdca7b6-f3cc-464e-8882-cf817b56965f, lk-8b66ad3e-e77a-4eea-9afc-831601c0d947, lk-eb70b8c0-8ef3-4953-86a7-10193728baf3)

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

### pc124-cao-2016-02-11-travel-baremas p-485696c976d3466102fc50ab (context by lk-4cdca7b6-f3cc-464e-8882-cf817b56965f, lk-aeab4141-11d3-4367-9a17-29192da1327c, lk-eb70b8c0-8ef3-4953-86a7-10193728baf3)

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

### pc124-training-employment-cao-2021-12-16 p-f7555311eead3e5e649055b8 (context by lk-7428c7a2-e2b5-4617-a3b3-e682f259aa9e)

```text
Artikel 46. De inhoud van het Article 46. Le contenu du programme de formation
opleidingsprogramma wordt opgesteld, op grond est établi, sur la base de l'évaluation visée à
van de evaluatie bedoeld bij artikel 45 van deze l'article 45 de cette convention, par l'employeur et
overeenkomst door de werkgever en de meester- Ie maître-mentor en collaboration avec
mentor in samenwerking met Constructiv. Het Constructiv. Le programme de formation est
opleidingsprogramma bestaat hoofdzakelijk uit uren composé principalement d'heures de formation
praktische opleiding en bijkomstig uit uren pratique et accessoirement d'heures de formation
aanvullende theoretische opleiding aangepast aan théorique complémentaire adaptée au métier.
het beroep.
```

### pc124-training-employment-cao-2021-12-16 p-64f907bdd47ac3d1511e3f3c (cited by lk-7428c7a2-e2b5-4617-a3b3-e682f259aa9e)

```text
Artikel 47. §1. Voor het deel van het Article 47. § 1er• Pour la partie du programme de
opleidingsprogramma dat betrekking heeft op de formation qui concerne la formation pratique, le
praktijkopleiding mag de meester-mentor bedoeld maître-mentor visé à l'article 39 peut assurer
bij artikel 39 gelijktijdig maximaal 3 arbeiders simultanément l'accompagnement de maximum
begeleiden. 3 ouvriers.
```

### pc124-training-employment-cao-2021-12-16 p-50d0a4f8e20fcefb985feeac (cited by lk-7428c7a2-e2b5-4617-a3b3-e682f259aa9e)

```text
§2. Voor het deel van het opleidingsprogramma dat § 2. Pour la partie du programme de formation qui
betrekking heeft op de aanvullende theoretische concerne la formation théorique complémentaire
opleiding aangepast aan het beroep mag een adaptée au métier, un maître-mentor peut assurer
meester-mentor gelijktijdig maximaal 9 arbeiders simultanément l'accompagnement de maximum
begeleiden 9 ouvriers.
```

### pc124-training-employment-cao-2021-12-16 p-f48cc3b9071087234b4a5cfb (context by lk-7428c7a2-e2b5-4617-a3b3-e682f259aa9e)

```text
§3. Voor de uren bedrijfsinterne opleiding heeft de § 3. L'ouvrier a droit à sa rémunération normale à
arbeider recht op de betaling, door de werkgever, charge de l'employeur pour les heures de
van zijn normale loon. formation interne en entreprise.
Organisatie opleidings/tewerkstellingsstelsels - CAO -16/12/2021 - CCT - Organisation régimes formation/emploi -17
```

### pc124-training-employment-cao-2021-12-16 p-dbc951de9dbd883139962086 (context by lk-7428c7a2-e2b5-4617-a3b3-e682f259aa9e)

```text
§ 4. Het uitvoerend bureau van het regionale § 4. Le bureau exécutif de la plateforme régionale
platform van Constructiv Building on People is de Constructiv Building on People, composé, de
paritair samengesteld uit vertegenwoordigers van manière paritaire, de représentants des
de patronale en syndicale organisaties van de organisations patronales et syndicales du secteur
bouwsector. Het spant zich over het algemeen in de la construction s'efforce de manière générale:
om: • de promouvoir la formation dans les métiers
• bouwopleidingen te bevorderen; de la construction;
• de beroepsoriëntatie van met name de .. de stimuler l'orientation professionnelle,
jongeren naar de bouwsector te stimuleren; notamment des jeunes, vers les emplois dans
.. de bijzonderheden van de plaatselijke le secteur de la construction;
arbeidsmarkt te analyseren en er de lessen uit ti d'analyser les particularités du marché local
te trekken voor de volbrenging van de du travail et d'en tirer les enseignements pour
algemene promotieactie. l'accomplissement de l'action générale de
promotion.
Organisatie opleidings/tewerkstellingsstelsels - CAO -16/12/2021 - CCT - Organisation régimes formation/emploi - 26
Titel VI. Slotbepalingen Titre VI. Dispositions finales
```

### pc124-training-employment-cao-2021-12-16 p-24eb0f022bb574667f1d0703 (cited by lk-7428c7a2-e2b5-4617-a3b3-e682f259aa9e)

```text
Artikel 75. Deze collectieve arbeidsovereenkomst Article 75. Cette convention collective de travail
wordt gesloten voor bepaalde duur. Deze est conclue pour une durée déterminée. Cette
collectieve arbeidsovereenkomst treedt in werking convention collective de travail entre en vigueur le
op 1 september 2021 en eindigt op 31 december 1er septembre 2021 et prend fin le 31 décembre
2022. 2022.
Ze behoudt echter haar uitwerking tijdens de Elle maintient toutefois ses effets pendant la durée
looptijd van de overeenkomsten die tijdens de in de validité des conventions conclues en application
lid 1 vastgestelde geldigheidsperiode werden des dispositions du Titre II et du Chapitre 5 du
gesloten overeenkomstig de bepalingen van titel II Titre III pendant la période de validité déterminée à
en van hoofdstuk 5 van titellil. l'alinéa 1er.
Organisatie opleidings/tewerkstellingsstelsels - CAO -16/12/2021 - CCT - Organisation régimes formation/emploi - 27
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-d23c1f7b072a5a3b99b2cf34 (cited by lk-7428c7a2-e2b5-4617-a3b3-e682f259aa9e)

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
Inhoudstafel van 30 januari 2023
Numac : 2022205126
2022205126
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-eb3a2d1677a64b7bcf231253 (context by lk-7428c7a2-e2b5-4617-a3b3-e682f259aa9e)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
7 OKTOBER 2022. - Koninklijk besluit waarbij algemeen verbindend worden verklaard : a) de collectieve arbeidsovereenkomst van 16 december 2021, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de organisatie van opleidings- en tewerkstellingsstelsels; b) de collectieve arbeidsovereenkomst van 12 mei 2022, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 16 december 2021 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-b44c42ae752b8896aed383dc (cited by lk-7428c7a2-e2b5-4617-a3b3-e682f259aa9e)

```text
Artikel 1. Algemeen verbindend worden verklaard :
a) de als bijlage 1 overgenomen collectieve arbeidsovereenkomst van 16 december 2021, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de organisatie van opleidings- en tewerkstellingsstelsels;
b) de als bijlage 2 overgenomen collectieve arbeidsovereenkomst van 12 mei 2022, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 16 december 2021 betreffende de organisatie van opleidings- en tewerkstellingsstelsels.
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-a17050e697340b125590ae0d (cited by lk-7428c7a2-e2b5-4617-a3b3-e682f259aa9e)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 7 oktober 2022.
FILIP
Van Koningswege :
De Minister van Werk,
P.-Y. DERMAGNE
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage 1
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 16 december 2021
Organisatie van opleidings- en tewerkstellingsstelsels (Overeenkomst geregistreerd op 8 maart 2022 onder het nummer 170940/CO/124)
TITEL I. - Algemene bepalingen
HOOFDSTUK I. - Toepassingsgebied, referenties en definities
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-eac2f8ce51a973bfacd70aed (context by lk-7428c7a2-e2b5-4617-a3b3-e682f259aa9e)

```text
Artikel 1. Deze overeenkomst is van toepassing op de werkgevers van de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren en op de arbeiders die zij tewerkstellen.
Onder "arbeiders" wordt verstaan : de arbeiders en arbeidsters.
```

### collective-agreements-act-1968 p-a3ad05756a53178d34f9bc2b (context by lk-7428c7a2-e2b5-4617-a3b3-e682f259aa9e, lk-8b66ad3e-e77a-4eea-9afc-831601c0d947, lk-a82a0bfb-4ea3-432e-b293-e200488e98bd)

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

### collective-agreements-act-1968 p-384076158ee5caffb9ca3388 (cited by lk-7428c7a2-e2b5-4617-a3b3-e682f259aa9e, lk-8b66ad3e-e77a-4eea-9afc-831601c0d947, lk-a82a0bfb-4ea3-432e-b293-e200488e98bd)

```text
Art. 19. De overeenkomst is bindend voor :
1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;
2. de organisaties en werkgevers die tot de overeenkomst toetreden en de werkgevers die lid van die organisaties zijn, vanaf de toetreding;
3. de werkgevers die lid worden van een gebonden organisatie, vanaf de datum van hun lidmaatschap;
4. alle werknemers van een gebonden werkgever.
```

### collective-agreements-act-1968 p-f7af872a5b2e30a00d83a99b (context by lk-7428c7a2-e2b5-4617-a3b3-e682f259aa9e, lk-8b66ad3e-e77a-4eea-9afc-831601c0d947, lk-a82a0bfb-4ea3-432e-b293-e200488e98bd)

```text
Art. 20. Wanneer een onderneming geheel of gedeeltelijk wordt overgedragen, moet de nieuwe werkgever de overeenkomst die de vroegere werkgever bond, eerbiedigen totdat zij ophoudt uitwerking te hebben.
```

### pc124-cao-2014-06-12-travel-costs p-7b48f22c0e61087a1fe0bf73 (context by lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9, lk-eb70b8c0-8ef3-4953-86a7-10193728baf3)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is Article 1er. La présente convention collective de
van toepassing op de werkgevers van de travail s'applique aux employeurs des entreprises
ondernemingen die onder het Paritair Comité voor ressortissant à la Commission paritaire de la cons-
het Bouwbedrijf ressorteren en op de arbeiders die truction et aux ouvriers qu'ils occupent.
zij tewerkstellen.
Onder "arbeiders" verstaat men, de arbeiders en ar- On entend par "ouvriers", les ouvriers et les
beidsters tewerkgesteld krachtens een arbeidsover- ouvrières occupés en vertu d'un contrat de travail
eenkomst voor werklieden, bedoeld in artikel 2 van d'ouvrier, visé à l'article 2 de la loi du 3 juillet 1978
de wet van 3 juli 1978 betreffende de arbeidsover- relative aux contrats de travail.
eenkomsten.
```

### pc124-cao-2014-06-12-travel-costs p-75dc61cd48a8faeac3eb6436 (cited by lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9)

```text
Artikel 2. § 1. De verplaatsingen die de arbeiders Article 2. § l Les travailleurs doivent effectuer le
.
moeten doen tussen hun woonplaats en de sociale déplacement entre leur domicile et le siège social ou
zetel of de plaats van tewerkstelling dienen te le lieu de travail par leurs propres moyens sauf si
gebeuren op eigen kracht uitgezonderd indien de l'employeur met un véhicule à disposition pour ces
werkgever voor deze verplaatsingen een voertuig ter déplacements.
beschikking stelt.
```

### pc124-cao-2014-06-12-travel-costs p-1e3e1c4b4a839d5e46623338 (cited by lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9)

```text
§ 2. De werkgever moet tussenkomen in de kosten § 2. L'employeur est tenu d'intervenir dans les frais
die de arbeider daarvoor maakt. Deze tussenkomst supportés par l'ouvrier. Cette intervention prend la
omvat een terugbetaling van de reiskosten berekend forme d'un remboursement des frais de déplace-
op basis van de tarieven van het spoorwegvervoer ment, calculé sur la base des tarifs des chemins de
wanneer de arbeider zich op eigen kracht verplaatst. fer, lorsque l'ouvrier se déplace par ses propres
Ze wordt aangevuld met een mobiliteitsvergoeding moyens. Elle est complétée par une indemnité de
die de arbeider eveneens geniet wanneer hij zich mobilité, dont l'ouvrier bénéficie également lorsqu'il
verplaatst met een voertuig dat de werkgever ter be- se déplace avec un véhicule mis à disposition par
schikking stelt. l'employeur.
De arbeider die zich met de fiets verplaatst ontvangt Le travailleur qui se déplace à vélo reçoit une
een fietsvergoeding in plaats van een terugbetaling indemnité de déplacement à bicyclette au lieu d'un
van de reiskosten en de mobiliteitsvergoeding. remboursement des frais de déplacement et de
l'indemnité de mobilité.
Wanneer de werkgever voor de verplaatsingen een Lorsque l'employeur met un véhicule à disposition
voertuig ter beschikking stelt, genieten de arbeiders pour les déplacements, les travailleurs bénéficient
van een terugbetaling van de reiskosten zoals hierna du remboursement des frais de déplacement tel que
bepaald voor de eventuele verplaatsing tussen hun prévu ci-après pour leur déplacement éventuel entre
woonplaats en de opstapplaats en van de leur domicile et l'endroit de prise en charge, ainsi
mobiliteitsvergoeding over het ganse traject. Onder que de l'indemnité de mobilité pour la totalité du
opstapplaats wordt verstaan de op onder- trajet. L'endroit de prise en charge est l'endroit
```

### pc124-cao-2014-06-12-travel-costs p-6d16d0918e065840649fb6f5 (cited by lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9)

```text
nemingsniveau afgesproken plaats van waaruit en convenu au niveau de l'entreprise à partir duquel et
tot waar de arbeider gebruik maakt van het voertuig jusqu'où l'ouvrier peut utiliser le véhicule mis à
dat de werkgever ter beschikking stelt. disposition par l'employeur.
Tegemoetkoming in de reiskosten — CAO — 12/06/2014— CCT — Intervention dans les frais de déplacement — 1
```

### pc124-cao-2014-06-12-travel-costs p-0597d7b5821035a50f7fed70 (context by lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9)

```text
Artikel 3. Het bedrag van de tussenkomsten van de Article 3. Le montant des interventions de
werkgever wordt bepaald op basis van het aantal l'employeur est calculé sur la base du nombre réel
werkelijk afgelegde kilometers. De wijze en de de kilomètres parcourus. Le mode et les modalités
modaliteiten van de berekening van de werkelijk du calcul de la distance réellement parcourue sont
afgelegde afstand, worden in overleg op fixés en concertation au niveau de l'entreprise. En
ondernemingsniveau vastgesteld. Voor cas de déplacements en train, la distance réellement
verplaatsingen met de trein geldt ais werkelijk parcourue sera toujours égale au nombre de
afgelegde afstand steeds het aantal kilometer kilomètres mentionné sur la carte-train ou sur le site
vermeld op de treinkaart of op de website van de web de la SNCB (distance à consulter via le module
NMBS (afstand te raadplegen via de 'module `zoek "Recherche billets & abonnements" sous "Titres de
biljetten en abonnementen' onder 'vervoersbewijzen' transport" sur www.belgianrail.be).
op www.beigianrail
Indien de berekeningswijze niet is vastgelegd op Si le mode de calcul n'est pas fixé au niveau de l'en-
ondernemingsniveau of bij betwisting wordt het treprise ou en cas de contestation, le nombre de
aantal te vergoeden kilometers bepaald met toepas- kilomètres à indemniser est alors déterminé à l'aide
sing van de routeplanner Mappy beschikbaar op het du calculateur d'itinéraires Mappy, disponible sur
internet (1-Mpeereeve.nuppy.t.)e). internet (http://www ,m_Lapny,tle
```

### pc124-cao-2014-06-12-travel-costs p-c31e6888f673350d891241db (context by lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9)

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

### pc124-cao-2014-06-12-travel-costs p-f91e917284f34772f988015d (cited by lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9)

```text
Artikel 6. De arbeider die zich met de fiets Article 6. Le travailleur qui se déplace à vélo reçoit
verplaatst, ontvangt een fietsvergoeding in plaats une indemnité de déplacement à bicyclette au lieu
van de terugbetaling van de reiskosten en de d'un remboursement des frais de déplacement et de
mobiliteitsvergoeding bedoeld in de artikelen 4 en 5 l'indemnité de mobilité visés aux articles 4 et 5 de la
van deze cao. De fietsvergoeding bedraagt € 0,22 présente CCT. L'indemnité de déplacement à
per werkelijk afgelegde kilometer. bicyclette s'élève à € 0,22 par kilomètre
effectivement parcouru.
```

### pc124-cao-2014-06-12-travel-costs p-f48a2d0387d149e449c02f16 (context by lk-8a076b7d-fc35-44fe-b4c8-4b2a8387ecc9)

```text
Artikel 7. De patronale tussenkomst wordt, voor wat Article 7. L'intervention patronale est scindée pour
betreft zijn berekeningswijze, in twee delen gesplitst. sa comptabilisation en deux parties. La première
Het eerste deel betreft de normale verplaatsing tus- concerne le déplacement normal courant entre le
sen de woonplaats en de sociale zetel of de opstap- domicile et le siège social ou l'endroit de prise en
plaats. Het tweede deel betreft de ex-sedentaire ver- charge. La deuxième concerne le déplacement
plaatsing tot aan de werf. excédentaire jusqu'au chantier.
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-150b85320014a83cf4898dfc (cited by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947)

```text
§ 3. Het bedrag van de tussenkomsten van de werkgever wordt bepaald op basis van het aantal werkelijk afgelegde kilometers. De wijze en de modaliteiten van de berekening van de werkelijk afgelegde afstand, worden in overleg op ondernemingsniveau vastgesteld. Voor verplaatsingen met de trein geldt ais werkelijk afgelegde afstand steeds het aantal kilometer vermeld op de treinkaart.
Indien de berekeningswijze niet is vastgelegd op ondernemingsniveau of bij betwisting wordt het aantal te vergoeden kilometers bepaald met toepassing van de routeplanner Mappy beschikbaar op het internet ().
De werkgever is echter vrijgesteld van de betaling van de tussenkomsten indien de werkelijke totale afstand die die per dag wordt afgelegd minder dan 10 km bedraagt.
Deze vrijstelling geldt niet voor de terugbetaling van de reiskosten :
- voor de verplaatsingen met de trein;
- wanneer de werkgever geen collectief vervoer organiseert en wanneer de arbeider zich op vraag van de werkgever met zijn eigen vervoermiddel van bij hem thuis rechtstreeks naar de mobiele bouwplaats moet verplaatsen.
In afwijking op artikel 35 van deze collectieve arbeidsovereenkomst, treedt het vorige lid, laatste streepje, in werking op 1 januari 2012.
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-605abf84e2d27269a214178b (cited by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947)

```text
§ 4. Voor de arbeiders die zich met de trein verplaatsten is het bedrag van de terugbetaling van de reiskosten opgenomen in barema A. Dit barema bepaalt het wekelijks verschuldigd bedrag per afstand in kilometer, zoals vermeld op de treinkaart.
Voor de arbeiders die zich op eigen kracht met een ander vervoermiddel dan de trein verplaatsen is het bedrag van de terugbetaling van de reiskosten opgenomen in barema B. Dit barema bepaalt het wekelijks verschuldigd bedrag voor de werkelijke totale afstand die per dag wordt afgelegd.
Bij elke wijziging van de tarieven van het spoorwegvervoer wordt het bedrag van de terugbetaling van de reiskosten vermeld in de barema's A en B aangepast. De nieuwe barema's maken telkens het voorwerp uit van een document dat, na akkoord van de ondertekenende partijen van deze overeenkomst, wordt neergelegd op de Griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.
Ingeval de arbeider voor zijn verplaatsing gebruik maakt van meerdere vervoermiddelen (trein, autobus, persoonlijk vervoermiddel, enz.), moet de tegemoetkoming afzonderlijk berekend worden voor het traject dat de arbeider per trein aflegt (barema A) en voor het traject dat hij met andere vervoermiddelen aflegt (barema B), en worden de aldus bekomen bedragen opgeteld.
Als alle nodige gegevens voor de berekening van het overeenstemmend bedrag niet kunnen worden teruggevonden in de barema's, wordt voor de ontbrekende afstanden van minder dan 10 km gebruik gemaakt van een eenvormig valorisatietarief van 0,25 EUR per wekelijk afgelegde km.
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-4a124631df4b1cfc024252cc (context by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947)

```text
§ 5. Voor zover de minimumafstand bepaald in § 3, laatste lid bereikt wordt, is de mobiliteitsvergoeding verschuldigd voor alle werkelijk afgelegde kilometers.
Voor de arbeiders die zich met de trein verplaatsen is het dagbedrag van de mobiliteitsvergoeding gelijk aan 0,0818 EUR vermenigvuldigd met het aantal kilometers vermeld op de treinkaart. Met ingang van 1 januari 2012 wordt dit bedrag verhoogd tot 0,0870 EUR.
Voor de arbeiders die zich op eigen kracht met een ander vervoermiddel dan de trein verplaatsen is het basisbedrag van de mobiliteitsvergoeding vastgesteld in functie van de werkelijke totale afstand die per dag wordt afgelegd, overeenkomstig de hieronder vermelde tabel. Het per dag verschuldigde bedrag van de mobiliteitsvergoeding wordt bekomen door het basisbedrag te vermenigvuldigen met het totaal aantal werkelijk afgelegde kilometers.
Werkelijke totale afgelegde afstand
per dag Mobiliteitsvergoeding per km heen en terug Distance totale
réllement parcourue
par jour Indemnité de mobilité par km aller et retour
Bedrag per 1 januari 2011 Bedrag vanaf 1 januari 2012 Montant au
1er janvier 2011 Montant à partir
du 1er janvier 2012
0 tot 59 km 0,0485 EUR 0,0516 EUR 0 à 59 km 0,0485 EUR 0,0516 EUR
60 tot 77 km 0,0529 EUR 0,0563 EUR 60 à 77 km 0,0529 EUR 0,0563 EUR
78 tot 103 km 0,0548 EUR 0,0583 EUR 78 à 103 km 0,0548 EUR 0,0583 EUR
104 tot 129 km 0,0567 EUR 0,0603 EUR 104 à 129 km 0,0567 EUR 0,0603 EUR
130 tot 155 km 0,0605 EUR 0,0644 EUR 130 à 155 km 0,0605 EUR 0,0644 EUR
156 tot 207 km 0,0641 EUR 0,0682 EUR 156 à 207 km 0,0641 EUR 0,0682 EUR
208 tot 259 km 0,0661 EUR 0,0703 EUR 208 à 259 km 0,0661 EUR 0,0703 EUR
260 km en meer 0,0680 EUR 0,0723 EUR 260 km et plus 0,0680 EUR 0,0723 EUR
De arbeider die personeel naar en van de werkplaats vervoert, buiten de werkuren met een voertuig ter beschikking gesteld door de werkgever, heeft, gelet op de afstanden die moeten worden afgelegd en de bijzondere onkosten eigen aan de werkgever, recht ten titel van forfaitaire compensatie op en gecorrigeerde mobiliteitsvergoeding. Deze is gelijk aan 0,1237 EUR per werkelijk afgelegde kilometer vanaf de eerste kilometer. Met ingang van 1 januari 2012 wordt dit laatste bedrag verhoogd tot 0,1316 EUR per werkelijk afgelegde kilometer. Bestaande onkostenvergoedingen die minstens gelijkwaardig zijn blijven van kracht.
Indien de reistijd per rit de 2 uur overschrijdt, zijn er twee chauffeurs.
```

### pc124-travel-cao-binding-2015-04-10 p-24ff730dd2565320c7e476ad (context by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947)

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

### pc124-travel-cao-binding-2015-04-10 p-0aa82286abc791a91a873144 (cited by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947)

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

### pc124-travel-cao-binding-2015-04-10 p-d9f4596174759da3571e8d14 (context by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947)

```text
autobus, véhicule personnel, etc.) pour son déplacement, l’intervention meerdere vervoermiddelen (trein, autobus, persoonlijk vervoermiddel,
doit être calculée séparément pour le trajet pour lequel l’ouvrier utilise enz.), moet de tegemoetkoming afzonderlijk berekend worden voor het
le train (barème A) et pour le trajet pour lequel il utilise d’autres traject dat de arbeider per trein aflegt (barema A) en voor het traject dat
moyens de transport (barème B), et les montants ainsi obtenus sont hij met andere vervoermiddelen aflegt (barema B), en worden de aldus
ensuite additionnés. bekomen bedragen opgeteld.
```

### pc124-travel-cao-binding-2015-04-10 p-67b327980df3f5b98664e477 (context by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947, lk-aeab4141-11d3-4367-9a17-29192da1327c)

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

### pc124-travel-cao-binding-2015-04-10 p-299fe52dcba03a63b09da961 (context by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947, lk-aeab4141-11d3-4367-9a17-29192da1327c)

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

### pc124-travel-cao-binding-2015-04-10 p-c4cff17a2a082e1f1c296475 (cited by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947, lk-aeab4141-11d3-4367-9a17-29192da1327c)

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

### pc124-travel-cao-binding-2015-04-10 p-410d04a0d55473da687e6bcd (cited by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947, lk-aeab4141-11d3-4367-9a17-29192da1327c)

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

### pc124-travel-cao-binding-2015-04-10 p-35eb8cbe9a74438b62dc567b (context by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947)

```text
″passager″. vergoeding passagier.
```

### pc124-travel-cao-binding-2015-04-10 p-14e191b543b3daaed826bb53 (cited by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947)

```text
Art. 6. Le travailleur qui se déplace à vélo reçoit une indemnité de Art. 6. De arbeider die zich met de fiets verplaatst, ontvangt een
déplacement à bicyclette au lieu d’un remboursement des frais de fietsvergoeding in plaats van de terugbetaling van de reiskosten en de
déplacement et de l’indemnité de mobilité visés aux articles 4 et 5 de la mobiliteitsvergoeding bedoeld in de artikelen 4 en 5 van deze
présente convention collective de travail. L’indemnité de déplacement collectieve arbeidsovereenkomst. De fietsvergoeding bedraagt 0,22 EUR
à bicyclette s’élève à 0,22 EUR par kilomètre effectivement parcouru. per werkelijk afgelegde kilometer.
```

### pc124-travel-cao-binding-2015-04-10 p-23058a67c2b04ad83fecbe2f (context by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947)

```text
Art. 7. L’intervention patronale est scindée pour sa comptabilisation Art. 7. De patronale tussenkomst wordt, voor wat betreft zijn
en deux parties. La première concerne le déplacement normal courant berekeningswijze, in twee delen gesplitst. Het eerste deel betreft de
entre le domicile et le siège social ou l’endroit de prise en charge. La normale verplaatsing tussen de woonplaats en de sociale zetel of de
deuxième concerne le déplacement excédentaire jusqu’au chantier. opstapplaats. Het tweede deel betreft de ex-sedentaire verplaatsing tot
aan de werf.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-c40548867028329640005dea (context by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947)

```text
§ 6. De bestuurder die geen personeel vervoert en niet voldoet aan de voorwaarden bepaald in § 4, ontvangt de mobiliteitsvergoeding "passagier" zoals bepaald in § 3.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-cced9b5fcab7ed9996a0ea7d (cited by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947)

```text
Art. 6. De arbeider die zich met de fiets verplaatst, ontvangt een fietsvergoeding in plaats van de terugbetaling van de reiskosten en de mobiliteitsvergoeding bedoeld in de artikelen 4 en 5 van deze collectieve arbeidsovereenkomst. De fietsvergoeding bedraagt 0,24 EUR per werkelijk afgelegde kilometer.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-395fa474b54ce7bd07c581f1 (context by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947)

```text
Art. 7. De patronale tussenkomst wordt, voor wat betreft zijn berekeningswijze, in twee delen gesplitst. Het eerste deel betreft de normale verplaatsing tussen de woonplaats en de sociale zetel of de opstapplaats. Het tweede deel betreft de ex-sedentaire verplaatsing tot aan de werf.
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-5f7be50f40f1a0ddca275855 (context by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947)

```text
§ 2. De werkgever moet tussenkomen in de kosten die de arbeider daarvoor maakt. Deze tussenkomst omvat een terugbetaling van de reiskosten berekend op basis van de tarieven van het spoorwegvervoer wanneer de arbeider zich op eigen kracht verplaatst. Ze wordt aangevuld met een mobiliteitsvergoeding die de arbeider eveneens geniet wanneer hij zich verplaatst met een voertuig dat de werkgever ter beschikking stelt.
Wanneer de werkgever voor de verplaatsingen een voertuig ter beschikking stelt, genieten de arbeiders van een terugbetaling van de reiskosten zoals hierna bepaald voor de eventuele verplaatsing tussen hun woonplaats en de opstapplaats en van de mobiliteitsvergoeding over het ganse traject. Onder opstapplaats wordt verstaan de op ondernemingsniveau afgesproken plaats van waaruit en tot waar de arbeider gebruik maakt van het voertuig dat de werkgever ter beschikking stelt.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-49dfe9b21cff230147645817 (context by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947)

```text
Art. 11. De ondernemingen werken op bedrijfsniveau een mobiliteitsplan uit in overleg met de syndicale delegatie en de werknemers.
De werkgever zal de principes opstellen voor het vervoer van de arbeiders naar de bouwplaatsen, waarbij zal rekening gehouden worden met volgende elementen : de plaats van de bouwplaats, de woonplaats van de arbeiders en de competenties nodig op de bouwplaats.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-f225974f6fee2172acb7043b (cited by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947)

```text
Art. 12. § 1. Deze collectieve arbeidsovereenkomst treedt in werking op 1 december 2019 en wordt gesloten voor onbepaalde duur, met dien verstande dat deze ten allen tijde kan worden aangepast aan de bepalingen van andere collectieve arbeidsovereenkomsten gesloten in het Paritair Comité voor het bouwbedrijf.
Zij kan door één der ondertekenende partijen worden opgezegd met in achtneming van een opzeggingstermijn van zes maanden. De opzegging wordt betekend bij aangetekend schrijven, gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-f0ca026f5264d89acb617943 (cited by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947)

```text
§ 2. Deze collectieve arbeidsovereenkomst vervangt de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de tegemoetkoming in de reiskosten (registratienummer : 123377/CO/124).
```

### pc124-travel-cao-2019-binding-2020-09-06 p-5b840e083428d4c78d360f4c (context by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947)

```text
§ 3. In afwijking van § 1 hebben de bepalingen van artikelen 1 en 10 uitwerking vanaf 1 januari 2019 en worden gesloten voor dezelfde geldigheidsduur en onder dezelfde voorwaarde als deze bepaald in § 1.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-47a0d51bd5e07fe4c6e6d87e (context by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947)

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

### pc124-travel-cao-2019-binding-2020-09-06 p-1e2cfa2094d9c720769c7c00 (cited by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947)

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

### pc124-conditions-cao-2011-binding-2012-09-20-a p-68550cecf3f2c69f0b4e8c77 (context by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947, lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
Art. 36. In afwijking op artikel 35, 1ste lid heeft artikel 17, 3de lid van deze overeenkomst pas uitwerking nadat een koninklijk besluit in uitvoering van artikel 19 van de arbeidswet van 16 maart 1971 werd genomen op verzoek van het paritair comité.
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-bc9109a6b689bfcb9933c61f (context by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947)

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

### pc124-conditions-cao-2011-binding-2012-09-20-a p-b7fa779292bd989a25679cc1 (cited by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947)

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

### pc124-cao-2014-06-12-worker-categories p-4450e199c96195c8fbfb7918 (context by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74, lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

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

### pc124-cao-2014-06-12-worker-categories p-217e707b42c30b48cca0c5cc (cited by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74, lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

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

### pc124-cao-2014-06-12-worker-categories p-1b64a89200ca7adeb71294a9 (context by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
Artikel 7. Categorie II A Article 7. Catégorie II A
Tot de categorie II A behoren de arbeiders bedoeld in Appartiennent à la catégorie II A, les ouvriers visés à
```

### pc124-cao-2014-06-12-worker-categories p-29428bb129ef0b7681e39688 (cited by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
artikel 6 die naar het oordeel van de werkgever blijk l'article 6 qui selon l'appréciation de l'employeur ont
geven van een meer dan gemiddelde bekwaamheid. une aptitude supérieure à la moyenne.
In de ondernemingen van marmerbewerking en in de Dans les entreprises de marbrerie et de taille de pier-
ondernemingen waar witte en blauwe steen wordt re bleue et blanche, les ouvriers tels que visés à l'ar-
gehouwen, worden de arbeiders zoals bedoeld in ar- ticle 6 sont considérés comme des ouvriers de la ca-
tikel 6 beschouwd ais arbeiders van de categorie II A. tégorie Il A.
De chauffeurs van bedrijfsvoertuigen met een laad- Les chauffeurs de véhicules automobiles utilitaires de
Vermogen van minder dan 18 ton worden beschouwd moins de 18 tonnes de charge utile sont considérés
ais arbeiders van de categorie II A. comme des ouvriers de la catégorie II A.
```

### pc124-cao-2014-06-12-worker-categories p-d88f10bd1a5b74549c3e4950 (context by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
Artikel 8. Categorie III Article 8. Catégorie III
Tot de categorie III behoren de arbeiders die hun vak Appartiennent à la catégorie III, les ouvriers qui pos-
grondig kennen, welke kennis slechts verworven sèdent la connaissance approfondie d'un métier qui
wordt dankzij een ernstige leertijd in de werkplaats, ne s'acquiert qu'à la faveur d'un apprentissage sé-
op de bouwplaats of in een vakschool, en dit vak se- rieux, soit à l'atelier ou sur un chantier, soit dans une
dert ten minste drie jaar met een normale vaardig- école professionnelle et exercent celui-ci depuis trois
heid en een normaal rendement uitoefenen. ans au moins avec une habileté et un rendement nor-
mal.
Dit driejarig tijdvak kan naar het oordeel van de Cette période de trois ans peut être réduite, selon
werkgever worden verminderd: l'appréciation de l'employeur:
- voor de arbeiders die in het bezit zijn van een - pour les ouvriers porteurs d'un diplôme de fin
einddiploma, uitgereikt door een vakschool; d'études d'une école professionnelle;
Arbeiderscategorien — CAO — 12/06/2014— CCT — Catégories d'ouvriers —3
- voor de afbrekers en verwijderaars van asbest of - pour les ouvriers affectés à la démolition et au re-
van asbesthoudende materialen. trait de l'asbeste ou de matériaux contenant de
l'asbeste.
Voor zover aan bovenvermelde eisen is voldaan, Sont notamment exercés par des ouvriers de la caté-
worden onder meer volgende taken en beroepen gorie III, pour autant que soient remplies les condi-
door arbeiders van de categorie Hl uitgeoefend: tions formulées ci-dessus, les fonctions et métiers
suivants:
```

### pc124-cao-2014-06-12-worker-categories p-7207cce3b408a1f752c3ca3c (cited by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
stuurders van de andere vrachtwagens worden even- camions sont également assimilés à des ouvriers de
eens gelijkgesteld met arbeiders van de categorie III la catégorie III s'ils possèdent une expérience de 3
als zij ten minste 3 jaren ervaring hebben. ans au moins.
Arbeiderscategorieën — CAO — 12/06/2014 — CCT — Catégories d'ouvriers — 4
```

### pc124-cao-2014-06-12-worker-categories p-329bf2281c057d8c08e6b249 (cited by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
Artikel 9. Categorie IV Article 9. Catégorie IV
Tot de categorie IV behoren de arbeiders wier be- Appartiennent à la catégorie IV, les ouvriers possé-
roepsbekwaamheid kennelijk hoger ligt dan die van dant des aptitudes nettement supérieures à celles
de arbeiders van categorie III. des ouvriers de la catégorie III.
Hun aantal ten opzichte van het totaal der arbeiders Leur nombre par rapport à l'effectif total peut varier
kan varièren naar gelang van de beschouwde beroe- suivant les' métiers en cause, entre autres:
pen, onder meer:
a) in de ruwbouwondernemingen kan het aantal ar- a) dans les entreprises de gros oeuvre, le nombre
beiders van de categorie IV de verhouding van één d'ouvriers de la catégorie IV peut excéder la pro-
op vijf tewerkgestelde arbeiders overtreffen, onge- portion d'un ouvrier par tranche de cinq ouvriers oc-
acht de beroepsbekwaamheid van deze laatsten. cupés, quelle que soit la qualification professionnelle
de ceux-ci.
De arbeiders die de onderstaande machines bestu- Toutefois, les ouvriers qui conduisent les engins
ren, dienen evenwel, wanneer deze machines een mentionnés ci-après, dès lors que ces engins dé-
vermogen ontwikkelen van minstens 50 PK, het loon veloppent une puissance de 50 CV au moins, ont à
van de arbeider van categorie IV te krijgen, als zij recevoir le salaire de l'ouvrier de la catégorie IV s'ils
minstens twee jaar praktijk hebben (de praktijk- ont une expérience pratique de deux années au
periode wordt tot één jaar teruggebracht voor arbei- moins (cette période de pratique est réduite à un an
ders die in centra voor bestuurders van machines pour les ouvriers ayant terminé avec succès les
van burgerlijke bouwkunde erkend door het Fonds cours d'un cycle de formation ou de formation accé-
```

### pc124-cao-2014-06-12-worker-categories p-2141938c9f7229aa9628aa59 (context by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
voor Vakopleiding voor het Bouwbedrijf, met succes lérée dans les centres pour conducteurs d'engins de
vakcursussen of cursussen voor versnelde beroeps- génie civil agréés par le Fonds de Formation profes-
opleiding hebben gevolgd): sionnelle de la Construction):
- asfaltgietmachines met doseerinrichting en silos; - asphalt-plants avec prédoseur et silos;
- drukwalsen op ballast banden, motorisch aange- - compacteurs sur pneus à ballaster, automoteurs
dreven of gesleept; ou à tracter;
- dieseldumpers; - dumpers diesel;
- emmergraafmachines op rupsbanden, diesel of - excavateurs à godets sur chenilles, diesel ou
elektrisch; électriques;
- portaalkranen; - grues-portique;
- torenkranen met een minimumcapaciteit van - grues-tour d'une capacité minimum de 50 ton-
50 ton/m; nes/mètre;
- wegenschaafmachines voor koolwaterstofverhar- - machines racleuses pour revêtement hydrocarbo-
dingen; né;
- dieselmotorscrapers met 2 of 3 assen, zelfladers, - motor-scrapers diesel à 2 ou 3 essieux, autochar-
diesel of elektrisch; geurs, diesel-électriques;
- nivelleermachines met dieselmotor; - niveleuses automotrices diesel;
- lepelexcavatoren, grijpers of draglines, op rups- - pelles mécaniques, excavateurs à grappin ou
banden, elektrisch, diesel of dieselelektrisch; draglines, sur chenilles, électriques, diesel ou die-
sel-électrique;
```

### pc124-cao-2014-06-12-worker-categories p-f7c24ccf32523a0794b6c081 (context by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74, lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

```text
Artikel 12. Alleen de werkgever oordeelt de graad Article 12. Il appartient au seul employeur d'appré-
van beroepsbekwaamheid van ieder bij hem in dienst cier le degré de qualification professionnelle de cha-
zijnde arbeider. De werkgever bepaalt ook het hier- que ouvrier qu'il occupe. C'est également l'employeur
mee overeenstemmende loon op grond van de qui fixe la rémunération correspondante d'après les
schaal der regelingslonen. taux du barème conventionnel.
Hoofdstuk 4- Lager leidinggevend Chapitre 4- Personnel subalterne de
personeel maîtrise
```

### pc124-cao-2014-06-12-worker-categories p-0b3f3f55c4cf977d0fece055 (cited by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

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

### pc124-cao-2014-06-12-worker-categories p-eb71579dab24306c596eab3f (context by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
Arbeiderscategorieên — CAO — 12/06/2014 — CCT — Catégories d'ouvriers —9
...feede/e" ..efeilier.e.e.OEMffeeffffeeleMeNgWeee,
SY ./.4.ffeeffle Me:Z.7 /Are
```

### pc124-worker-categories-cao-binding-2015-04-10 p-56365ba80b77603adfd856eb (context by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74, lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-643781e84eff6d4a22698310 (cited by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74, lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-11b8609f9cb61900f1cfb7d0 (context by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74, lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

```text
artikel 28;
Vu la demande de la Commission paritaire de la construction; Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Sur la proposition du Ministre de l’Emploi, Op de voordracht van de Minister van Werk,
Nous avons arrêté et arrêtons : Hebben Wij besloten en besluiten Wij :
```

### pc124-worker-categories-cao-binding-2015-04-10 p-f027bc07e4321f64ce4aee15 (cited by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74, lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

```text
23728 MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD
```

### pc124-worker-categories-cao-binding-2015-04-10 p-d2909e4e07183525c5114f89 (context by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74, lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

```text
Art. 7. L’employeur prend à sa charge les frais liés à la carte Art. 7. De werkgever neemt de kosten op zich die verbonden zijn
personnelle pour l’utilisation du tachygraphe. Si l’ouvrier concerné aan de persoonlijke kaart voor het gebruik van de tachograaf. Indien de
quitte volontairement l’entreprise ou est licencié pour motif grave dans betrokken arbeider binnen de 5 jaar de onderneming verlaat of
les 5 ans, il doit alors rembourser une partie de ces frais à l’employeur ontslagen wordt om dringende redenen, dan dient hij een deel van deze
(proportionnellement au temps écoulé). kost (pro rata temporis) terug te betalen.
CHAPITRE VI. — Durée de validité HOOFDSTUK VI. — Geldigheidsduur
```

### pc124-worker-categories-cao-binding-2015-04-10 p-efaeb3e59ae2406a53feeb19 (context by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74, lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

```text
Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage
du 12 juin 2014, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 12 juni 2014, geslo-
paritaire de la construction, relative aux catégories d’ouvriers. ten in het Paritair Comité voor het bouwbedrijf, betreffende de
arbeiderscategorieën.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-e0e0d220b057ce1e1d426af6 (cited by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74, lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-d5a322884fb004722f7e3360 (context by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74, lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-84506925f001df52996d2eb0 (context by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74, lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-24e406a644ff851ff24c1896 (cited by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74, lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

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

### pc124-cao-2014-06-12-worker-categories p-3acc66e2a51a845db13ece8e (context by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
- Algemene bouwwerken: asfaltwerkers; asfalthak- - Travaux généraux de construction: asphalteurs;
kers en asfalt-profielmeters van koolwaterstof- bétonneurs-spécialistes; boiseurs de galeries;
beton; bestuurders van mixer-wagen; bestuurders boute-feux; carreleurs; charpentiers; charpentiers-
van een voertuig met grindzuiger; betonpolijsters- coffreurs; conducteurs de camion-mixer; conduc-
special isten; betonwerkerspecialisten; bevloer- teurs de véhicule avec aspirateur de grenailles;
ders; bouwslopers-specialisten; bestuurders van couvreurs en ardoises ou en tuiles; cimentiers;
stamp- en trilmachines voor wegenwerken; bouw- débiteurs-appareilleurs de pierres opérant de m-
beeldhouwers; behangers; cementeerders; gidsen anière autonome selon plan; démolisseurs-spé-
van de bedienaar van grondwerkmachines; gips- cialistes; enrocheurs; ferrailleurs; forgerons, gui-
vormers en kartonneerders; glazenmakers voor des de l'opérateur d'engin de travaux de terrasse-
gewoon of kunstglas en spiegelplaatsers; heiers; ment; maçons; marbriers; menuisiers; menuisiers
ijzervlechters; kasseiers; lei- of pannendekkers; d'escaliers; menuisiers de volets mécaniques; mi-
leggers-nivelleerders van waterleidingen; loodgie- neurs; monteurs d'échafaudages; monteurs d'ins-
ters-zinkbewerkers; marmerhouwers, marmer- tallation d'aération; monteurs d'isolation thermi-
moeleerders en -plaatsers; metselaars; mijnleg- que; mosaïstes; mouleurs-cartonniers; mouleurs
gers; mijnontstekers; monteerders van verluch- de marbre; niveleurs-poseurs de rails; niveleurs-
tingsinstallaties; monteerders van thermische iso- poseurs de bordures pour les travaux routiers;
latie; mozaïekbewerkers; nivelleerders-spoorleg- niveleurs-poseurs de tuyaux d'égouts et d'ava-
gers; nivelleerders en leggers van kantstenen loirs; niveleurs-poseurs de conduites d'eau; pa-
voor wegenwerken; paklaagzetters; parketleg- veurs; peintres; piloteurs; placeurs de marbre;
```

### pc124-cao-2014-06-12-worker-categories p-816e27f930a336af4d77439a (cited by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
gers; plafonneerders; putgravers-beschoeiers; plafonneurs; plombiers-zingueurs; polisseurs de
rioolkolkleggers-nivelleerders; rioolleggers-nivel- béton spécialisés; poseurs de dalles; poseurs de
leerders; rolluikmakers; smeden; schrijnwerkers; miroiterie; poseurs de parquets; préposés à la
steigermakers; schilders; steenhouwers van witte conduite de la dameuse ou vibreuse pour les tra-
of blauwe steen; tegelleggers; timmerlieden; tim- vaux routiers; puisatiers-blindeurs; ratisseurs et
merlieden-bekisters; timmerlieden voor galerijen; latteurs de béton hydrocarboné; rejointoyeurs;
trapmakers; voegers; wittesteenzagers; zelfstan- scieurs de pierre blanche; sculpteurs du bâtiment;
dig werkende zager-bereider van stenen volgens tailleurs de pierre blanche ou bleue; tapissiers; vi-
plan; triers; vitriers d'art;
- Werken in samengeperste lucht: sasmeester - Travaux dans l'air comprimé: chefs de sas (pour
(voor het versassen van personnel); aangestelden l'éclusage du personnel); opérateurs de l'érecteur;
voor de erektor; ringplaatsers; duikers; placeurs d'anneaux; scaphandriers;
- Allerlei: boorders (putten); kraanmannen; machi- - Divers: foreurs (puits); grutiers; machinistes d'en-
nisten van mechanische werktuigen; machinisten gins mécaniques; machinistes de locomotives;
van locomotieven; mecaniciens voor het onder- mécaniciens d'entretien, monteurs de paratonner-
houd; monteerders van pylonen; peilers; plaatsers res; monteurs de pylônes; sondeurs.
van bliksemafleiders.
De bestuurders van motorvoertuigen met een nuttig Les chauffeurs de véhicules automobiles de 18 ton-
draagvermogen van 18 ton en meer worden gelijk- nes et plus de charge utile sont assimilés à des ou-
gesteld met arbeiders van de categorie III. De be- vriers de la catégorie III. Les chauffeurs des autres
```

### pc124-worker-categories-cao-binding-2015-04-10 p-b256d3d1dc83811d2733949d (context by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-e66567acab60cdc8a8565a3b (cited by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-ae9af0b546140dc8994fe9d5 (context by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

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

### fps-employment-posting-sheet-pc124-en p-477c493de4364d36d50e2b60 (context by lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

```text
January 2026: indexation%: 0.2185875
For companies where the payment periods do not begin to run on the first day of the month, the rule is
that wage adjustments resulting from the linking to the index apply with effect from the next payment
period onwards after the change.
CLA of 12 June 2014 (123 027) (R.D. 10/04/2015 – B.O.G. 06/05/2015)
This CLA comes into effect on 1 July 2014 for an indefinite period.
CLA of 1 December 2021 (170263) R.D. 26/06/2022 – B.O.G. 23/11/2022
This CLA comes into effect on 1 December 2021 for an indefinite period
2.1.1 Adults
Hourly schedule (on weekly basis) 40 hours/week – (Last update: 01/10/2026)
Category Hourly wage
Cat. I 18,747 €
Cat. IA (Cat. I + 5%) 19,680 €
Cat. II 19,985 €
Cat. IIA (Cat. II + 5%) 20,984 €
Cat. III 21,254 €
Cat. IV 22,561 €
Head of team (III) (Cat. III + 10%) 23,379 €
Head of team (IV) (Cat. IV + 10%) 24,790 €
Foreman (Cat. IV + 20%) 27,003 €
```

### fps-employment-posting-sheet-pc124-en p-b42c5c5e1624312c1f06590e (cited by lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

```text
The hourly wage of the Head of a team has to be at least 10% higher than the wage.
For the head of a team consisting of blue collar workers with different professional qualifications, the
wage paid to the head of a team may not be inferior to the conventional wage of the blue collar
workers with the highest professional qualifications, plus 10 %.
CLA of 12 June 2014 (123570) (R.D. 10/04/2015 – B.O.G. 29/04/2015)
This CLA comes into effect on 1 July 2014 for an indefinite period
The seniority of a manual worker who, after a fixed-term contract or a replacement contract, is hired
by the same employer with an open-ended contract, is taken into account for the determination of the
salary scale and the notice period.
No new probationary period can be agreed upon if, after several fixed-term or replacement contracts
of at least 6 months, a manual worker is hired for the same job with an open-ended contract.
CLA of 13 September 2007 (85650) R.D. 18/05/2008 – B.O.G. 03/07/2008
This CLA comes into effect on 1 November 2007 for an indefinite period.
JC 124 7
Latest modification: 13/10/2026
2.1.2 Job classification
CLA of 12 June 2014 (123570) (R.D. 10/04/2015 - B.O.G.29/04/2015)
amended by CLA of 30 September 2019 (155 214) (R.D. 06/03/2020 - B.O.G.13/05/2020)
amended by CLA of 9 January 2020 (157.427) (R.D. 22/06/2020 - B.O.G.03/08/2020)
amended by CLA of 20 January 2022 (172.483) (R.D.14/10/2022 - B.O.G.22/12/2022)
```

### fps-employment-posting-sheet-pc124-en p-5667e278739321fae39d34b3 (context by lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

```text
art.5 is amended by CLA 155214 et CLA 157427
Art.6, 3rd paragraph, 3rd indent is amended by CLA 172483
Art.11bis added by CLA 172483
2.1.2.1 Scope
```

### fps-employment-posting-sheet-pc124-fr p-9465024ee3ca76d85f4b172c (context by lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

```text
leur propre compte avec des ouvriers du bâtiment spécialement engagés à cet effet et en vue de
CP 124 6
Dernière adaptation: 13/10/2026
vendre cette construction en tout ou en partie. La compétence de la commission paritaire se limite à
la durée de ces travaux de construction et aux ouvriers précités.
La commission paritaire n’est pas compétente pour le personnel navigant des entreprises qui
effectuent des travaux de dragage sur mer.
2 Rémunération
2.1 Barème salarial (brut)
Pour les entreprises où les périodes de paiement ne prennent pas cours le premier jour du mois, les
adaptations salariales découlant de la liaison à l’index prennent cours à la première période de
paiement suivant la modification.
CCT du 12 juin 2014 (123027) (A.R. 10/04/2015 – M.B. 06/05/2015)
Cette CCT entre en vigueur le 1er juillet 2014 pour une durée indéterminée.
CCT du 1er décembre 2021 (170263) (A.R. 26/06/2022 – M.B. 23/11/2022)
Cette CCT entre en vigueur le 1er décembre 2021 pour une durée indéterminée
2.1.1 Majeurs
Régime (sur base hebdomadaire) 40 heures/semaine – (Dernière indexation : 01/10/2026)
Catégorie Salaire horaire
Cat. I 18,747 €
```

### fps-employment-posting-sheet-pc124-fr p-96fb8e07d1421538dc84a3f1 (cited by lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

```text
Cat. IA (Cat. I + 5%) 19,680 €
Cat. II 19,985 €
Cat. IIA (Cat. II + 5%) 20,984 €
Cat. III 21,254 €
Cat. IV 22,561 €
Chef d'équipe (III) (Cat. III + 10%) 23,379 €
Chef d'équipe (IV) (Cat. IV + 10%) 24,790 €
Contremaître (Cat. IV + 20%) 27,003 €
Le chef d'équipe a droit à un salaire horaire dépassant d'au moins 10% celui correspondant à sa
propre qualification professionnelle.
Dans le cas du chef d'une équipe composée d'ouvriers de qualifications professionnelles différentes,
le salaire dû à ce chef d'équipe ne peut être inférieur au salaire conventionnel de l'ouvrier de la
qualification professionnelle la plus élevée, majoré de 10%.
CCT du 12 juin 2014 (123570) (A.R. 10/04/2015 – M.B. 29/04/2015)
Cette CCT entre en vigueur le 1er janvier 2009 pour une durée indéterminée.
CP 124 7
Dernière adaptation: 13/10/2026
L'ancienneté d'un ouvrier qui, à l'issue d'un contrat à durée déterminée ou d'un contrat de
remplacement, est engagé chez le même employeur dans le cadre d'un contrat à durée indéterminée,
est prise en considération pour la fixation du barème salarial et du délai de préavis.
```

### fps-employment-posting-sheet-pc124-fr p-a870c1b45e7d3a0799c769cc (cited by lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

```text
Une nouvelle période d'essai ne peut être convenue, si à l'issue de plusieurs contrats à durée
déterminée ou de remplacement de 6 mois au moins, un ouvrier est engagé pour la même fonction
avec un contrat à durée indéterminée.
CCT du 13 septembre 2007 (85650) (A.R. 18/05/2008 – M.B. 03/07/2008)
Cette CCT entre en vigueur le 1er novembre 2007 pour une durée indéterminée
2.1.2 Classification des fonctions
CCT du 12 juin 2014 (123570) (A.R. 10/04/2015 - M.B. 29/04/2015)
modifiée par la CCT du 30 septembre 2019 (155214) (A.R. 06/03/2020 - M.B. 13/05/2020)
modifiée par la CCT du 9 janvier 2020 (157427) (A.R 22/06/2020 – M.B. 03/08/2020)
modifiée par la CCT du 20 janvier 2022 (172483) (A.R.14/10/2022 – M.B. 22/12/2022)
```

### fps-employment-posting-sheet-pc124-fr p-de44c6505a121e51502e2df0 (context by lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

```text
Article 5 est modifié par la CCT 155214 et par la CCT 157427
Art.6 3e alinéa 3e tiret est modifié par la CCT 172483
```

### unified-status-act-2013-12-26 p-68cf02870ed91a1991a423aa (context by lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

```text
r) saneringswerken;
s) afwerkingswerkzaamheden behorende bij één of meer werken bedoeld in de punten a) tot r).
(NOTA : bij arrest nr 116/2015 van 17-09-2015 (B.St. 13-11-2015,p. 68497), heeft het Grondwettelijk Hof dit artikel 70,§4 vernietigd en bediende inzake de opzegginstermijnen en de carenzdag en handhaaft de gevolgen van de vernietigde bepalingen tot 31 december 2017)
Afdeling 2. - Begeleidende maatregelen
```

### unified-status-act-2013-12-26 p-2185028e0bced4241a3cb164 (cited by lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

```text
Art. 71. De proefbedingen opgenomen in een arbeidsovereenkomst waarvan de uitvoering een aanvang heeft genomen vóór 1 januari 2014, blijven hun gevolgen behouden tot het verstrijken van deze bedingen en de regels die gelden tot 31 december 2013 worden toegepast op deze proefbedingen tot het verstrijken van deze bedingen.
```

### unified-status-act-2013-12-26 p-cd367900023ca5b5fe4ebe1e (context by lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

```text
Art. 72. De bedingen ingevoegd krachtens artikel 60 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, die betrekking hebben op een arbeidsovereenkomst waarvan de uitvoering is aangevangen voor 1 januari 2014, blijven hun gevolgen behouden tot het verstrijken ervan.
```

### unified-status-act-2013-12-26 p-654313e464857f4a8a2e7f26 (context by lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

```text
Art. 27. In artikel 39 van dezelfde wet worden de volgende wijzigingen aangebracht :
1° in § 1, eerste lid, worden de woorden "in artikel 38, § 3, van deze wet of" opgeheven;
2° paragraaf 2 wordt opgeheven.
```

### unified-status-act-2013-12-26 p-bd45ff9525870db90fe97418 (cited by lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

```text
Art. 28. Artikel 48 van dezelfde wet wordt opgeheven.
```

### unified-status-act-2013-12-26 p-310075acd72bd755dcf9c7f6 (context by lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

```text
Art. 29. In artikel 50 van dezelfde wet, laatstelijk gewijzigd bij de wet van 27 december 2012, wordt het zevende lid opgeheven.
```

### unified-status-act-2013-12-26 p-edf99391c00c44c565054b5d (context by lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

```text
Art. 109. Artikel 103, § 1, 3°, van dezelfde wet, gewijzigd bij het koninklijk besluit van 5 november 2002, wordt aangevuld met de woorden ", of op een ontslagcompensatievergoeding bedoeld in artikel 7, § 1, derde lid, zf), van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.".
HOOFDSTUK 6. - Inwerkingtreding en slotbepalingen
```

### unified-status-act-2013-12-26 p-5c4a9b47f4d1d138bbea1eca (cited by lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

```text
Art. 110.Deze wet treedt in werking op 1 januari 2014, met uitzondering van artikel 96, dat in werking treedt op een datum bepaald door de Koning.
(NOTA : Inwerkingtreding van art. 96 vastgesteld op 01-01-2016 door KB 2014-04-24/47, art. 6, 1°)
```

### unified-status-act-2013-12-26 p-47141779587a13949be5ac3f (context by lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

```text
Art. 111. De opzeggingen betekend vóór de inwerkingtreding van deze wet blijven al hun gevolgen behouden.
```

### pc124-cao-2007-09-13-fixed-term-replacement-contracts p-946f52437c3b8bf22358db00 (context by lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

```text
.MbfcKLEGGINô-DÉPûl REGISTR-ENREGISTR.
2 7 -09- 2007 0 8 -IV
PARITAIR COMITE VOOR HET COMMISSION PARITAIRE DE LA
BOUWBEDRIJF CONSTRUCTION
CAO van 13 september 2007 CCT du 13 septembre 2007
Contracter! van bepaalde duur en Contrats à durée déterminée et
vervangingsovereenkomsten contrats de remplacement
```

### pc124-cao-2007-09-13-fixed-term-replacement-contracts p-ed895d3aa7c10f178f560e68 (cited by lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is Article 1 e r . La présente convention collective de
van toepassing op de werkgevers en de arbeiders travail s'applique aux employeurs et aux ouvriers
van de ondememingen die onder de bevoegdheid des entreprises ressortissant à la Commission
van het Paritair Comité voor het Bouwbedrijf paritaire de la construction.
ressorteren.
Onder "arbeiders" wordt verstaan, de arbeiders en On entend par "ouvriers", les ouvriers et les
de arbeidsters. ouvrières.
```

### pc124-cao-2007-09-13-fixed-term-replacement-contracts p-93f3b199ebb686bcf71e5522 (cited by lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

```text
Artikel 2. De anciënniteit van een arbeider die bij Article 2. L'ancienneté d'un ouvrier qui, à l'issue
eenzelfde werkgever, na afloop van een contract d'un contrat à durée déterminée ou d'un contrat de
van bepaalde duur of een vervangingsovereen- remplacement, est engagé chez le même
komst wordt aangeworven met een contract van employeur dans le cadre d'un contrat à durée
onbepaalde duur, wordt mee in rekening genomen indéterminée, est prise en considération pour la
voor de vaststelling van het loonbarema en van de fixation du barème salarial et du délai de préavis.
opzeggingstermijn.
```

### pc124-cao-2007-09-13-fixed-term-replacement-contracts p-c0d8cfbdc1b366bdf15f091f (cited by lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

```text
Artikel 3. Er kan geen nieuwe proefperiode Article 3. Une nouvelle période d'essai ne peut
worden overeengekomen indien een arbeider na être convenue, si à l'issue de plusieurs contrats à
afloop van opeenvolgende contracten van durée déterminée ou de remplacement de 6 mois
bepaalde duur of vervangingsovereenkomsten van au moins, un ouvrier est engagé pour la même
telkens minstens 6 maanden, voor dezelfde functie fonction avec un contrat à durée indéterminée.
wordt aangeworven in een contract van
onbepaalde duur.
```

### pc124-cao-2007-09-13-fixed-term-replacement-contracts p-bd9f5cb22e259ab03adecdc3 (cited by lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

```text
Artikel 4. Deze collectieve arbeidsovereenkomst Article 4. La présente convention collective de
treedt in werking op 1 november 2007. travail entre en vigueur le 1 er novembre 2007.
Zij wordt gesloten voor een onbepaalde tijd met Elle est conclue pour une durée indéterminée,
dien verstande dat ze te allen tijde kan worden étant entendu qu'elle peut, en tout temps, être
aangepast aan bepalingen van andere in het mise en concordance avec les dispositions
Paritair Comité voor het Bouwbedrijf gesloten d'autres conventions collectives de travail conclues
collectieve arbeidsovereenkomsten. au sein de la Commission paritaire de la
construction.
Zij kan door één der partijen worden opgezegd met Elle peut être dénoncée par une des parties,
in achtneming van een opzeggingstermijn van zes moyennant un préavis de six mois. La
maanden. De opzegging wordt betekend bij dénonciation est signifiée par lettre recommandée,
aangetekend schrijven, gericht aan de Voorzitter adressée au président de la Commission paritaire
van het Paritair Comité voor het Bouwbedrijf. de la Construction.
CAO 13/09/2007 CCT 13/09/2007
Contracten bepaalde duur contrats à durée déterminée
```

### pc124-cao-binding-2008-05-18-fixed-term-replacement-85650 p-3fd745d2b4413e5fd7d7829b (cited by lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

```text
BELGISCH STAATSBLAD — 03.07.2008 − Ed. 4 — MONITEUR BELGE 35501
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
N. 2008 — 2202 [C − 2008/12572] F. 2008 — 2202 [C − 2008/12572]
18 MEI 2008. — Koninklijk besluit waarbij algemeen verbindend 18 MAI 2008. — Arrêté royal rendant obligatoire la convention
wordt verklaard de collectieve arbeidsovereenkomst van 13 sep- collective de travail du 13 septembre 2007, conclue au sein de la
tember 2007, gesloten in het Paritair Comité voor het bouwbedrijf, Commission paritaire de la construction, concernant les contrats à
betreffende de contracten van bepaalde duur en vervangingsover- durée déterminée et les contrats de remplacement (1)
eenkomsten (1)
ALBERT II, Koning der Belgen, ALBERT II, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
Gelet op de wet van 5 december 1968 betreffende de collectieve Vu la loi du 5 décembre 1968 sur les conventions collectives de travail
arbeidsovereenkomsten en de paritaire comités, inzonderheid op et les commissions paritaires, notamment l’article 28;
```

### pc124-cao-binding-2008-05-18-fixed-term-replacement-85650 p-d63419f2cb3a498264218d84 (context by lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

```text
artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf; Vu la demande de la Commission paritaire de la construction;
Op de voordracht van Onze Minister van Werk, Sur la proposition de Notre Ministre de l’Emploi,
Hebben Wij besloten en besluiten Wij : Nous avons arrêté et arrêtons :
```

### pc124-cao-binding-2008-05-18-fixed-term-replacement-85650 p-2e175a955f8d08087c488039 (cited by lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 13 september 2007, du 13 septembre 2007, reprise en annexe, conclue au sein de la
gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de Commission paritaire de la construction, concernant les contrats à
contracten van bepaalde duur en vervangingsovereenkomsten. durée déterminée et les contrats de remplacement.
```

### pc124-cao-binding-2008-05-18-fixed-term-replacement-85650 p-8fc179b92b0f2ce768c008cd (context by lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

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
Collectieve arbeidsovereenkomst van 13 september 2007 Convention collective de travail du 13 septembre 2007
Contracten van bepaalde duur en vervangingsovereenkomsten Contrats à durée déterminée et contrats de remplacement
(Overeenkomst geregistreerd op 8 november 2007 (Convention enregistrée le 8 novembre 2007
onder het nummer 85650/CO/124) sous le numéro 85650/CO/124)
```

### pc124-cao-binding-2008-05-18-fixed-term-replacement-85650 p-db978f72ddc1ffc78d53e1f1 (cited by lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

```text
Art. 3. Er kan geen nieuwe proefperiode worden overeengekomen Art. 3. Une nouvelle période d’essai ne peut être convenue, si à l’issue
indien een arbeider na afloop van opeenvolgende contracten van de plusieurs contrats à durée déterminée ou de remplacement de
bepaalde duur of vervangingsovereenkomsten van telkens minstens 6 mois au moins, un ouvrier est engagé pour la même fonction avec un
6 maanden, voor dezelfde functie wordt aangeworven in een contract contrat à durée indéterminée.
van onbepaalde duur.
```

### pc124-cao-binding-2008-05-18-fixed-term-replacement-85650 p-1ed05876ecd27c77b29ae978 (cited by lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

```text
Art. 4. Deze collectieve arbeidsovereenkomst treedt in werking op Art. 4. La présente convention collective de travail entre en vigueur
1 november 2007. le 1er novembre 2007.
Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat Elle est conclue pour une durée indéterminée, étant entendu qu’elle
ze te allen tijde kan worden aangepast aan bepalingen van andere in het peut, en tout temps, être mise ne concordance avec les dispositions
Paritair Comité voor het bouwbedrijf gesloten collectieve arbeidsover- d’autres conventions collectives de travail conclues au sein de la
eenkomsten. Commission paritaire de la construction.
```

### pc124-cao-binding-2008-05-18-fixed-term-replacement-85650 p-b1795aef548165053468b9ae (context by lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op Article 1er. La présente convention collective de travail s’applique
de werkgevers en de arbeiders van de ondernemingen die onder de aux employeurs et aux ouvriers des entreprises ressortissant à la
bevoegdheid van het ressorteren Paritair Comité voor het bouwbedrijf. Commission paritaire de la construction.
Onder « arbeiders » wordt verstaan : de arbeiders en de arbeidsters. On entend par « ouvriers » : les ouvriers et les ouvrières.
```

### pc124-cao-binding-2008-05-18-fixed-term-replacement-85650 p-23a7bc427457fe23d6738c9b (cited by lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

```text
Art. 2. De anciënniteit van een arbeider die bij eenzelfde werkgever, Art. 2. L’ancienneté d’un ouvrier qui, à l’issue d’un contrat à durée
na afloop van een contract van bepaalde duur of een vervangingsover- déterminée ou d’un contrat de remplacement, est engagé chez le même
eenkomst wordt aangeworven met een contract van onbepaalde duur, employeur dans le cadre d’un contrat à durée indéterminée, est prise en
wordt mee in rekening genomen voor de vaststelling van het loon- considération pour la fixation du barème salarial et du délai de préavis.
barema en van de opzeggingstermijn.
```

### fps-employment-posting-sheet-pc124-nl p-f8c1742789f3c973337305d5 (context by lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

```text
PC 124 6
Laatste aanpassing: 13/10/2026
of gedeeltelijk te verkopen. De bevoegdheid van het paritair comité is beperkt tot de duur van die
bouwwerken en tot voormelde werklieden.
Het paritair comité is niet bevoegd voor het varend personeel van de ondernemingen die
baggerwerken op zee uitvoeren.
2 Beloning
2.1 Loonbarema (bruto)
Voor de ondernemingen waar de betaalperioden niet op de eerste dag van de maand beginnen te
lopen, geldt de regel dat de loonaanpassingen ten gevolge van de koppeling aan het indexcijfer van
kracht worden met ingang van de eerstkomende betaalperiode na de wijziging.
CAO van 12 juni 2014 (123027) (K.B. 10/04/2015 – B.S. 06/05/2015)
Deze CAO treedt in werking op 1 juli 2014 voor onbepaalde duur.
CAO van 1 december 2021 (170263) (K.B. 26/06/2022 – B.S. 23/11/2022)
Deze CAO treedt in werking op 1 december 2021 voor onbepaalde duur.
2.1.1 Meerderjarigen
Uurstelsel (op weekbasis) 40 uur/week (Laatste indexering: 01/10/2026)
Categorie Uurloon
Cat. I 18,747 €
Cat. IA (Cat. I + 5%) 19,680 €
```

### fps-employment-posting-sheet-pc124-nl p-c3ae467862c992d21a3236fe (cited by lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

```text
Cat. II 19,985 €
Cat. IIA (Cat. II + 5%) 20,984 €
Cat. III 21,254 €
Cat. IV 22,561 €
Ploegbaas (III) (Cat. III + 10%) 23,379 €
Ploegbaas (IV) (Cat. IV + 10%) 24,790 €
Meestergast (Cat. IV + 20%) 27,003 €
De Ploegbaas heeft recht op een uurloon dat ten minste 10% hoger ligt dan datgene wat overeenkomt
met zijn eigen beroepsbekwaamheid.
Wanneer het een ploegbaas betreft die aan het hoofd staat van een ploeg bestaande uit arbeiders met
verschillende beroepsbekwaamheden, dan mag het aan deze ploegbaas verschuldigde loon niet lager
liggen dan het conventioneel loon van de arbeider met de hoogste beroepsbekwaamheid, verhoogd
met 10%.
CAO van 12 juni 2014 (123570) K.B. 10/04/2015 - B.S. 29/04/2015
Deze CAO treedt in werking op 1 juli 2014 voor een onbepaalde duur
PC 124 7
Laatste aanpassing: 13/10/2026
De anciënniteit van een arbeider die bij eenzelfde werkgever, na afloop van een contract van bepaalde
duur of een vervangingsovereenkomst, wordt aangeworven met een contract van onbepaalde duur,
wordt mee in rekening genomen voor de vaststelling van het loonbarema.
```

### fps-employment-posting-sheet-pc124-nl p-7887b7561a443442f336a316 (cited by lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

```text
Er kan geen nieuwe proefperiode worden overeengekomen indien een arbeider na afloop van
opeenvolgende contracten van bepaalde duur of vervangingsovereenkomsten van telkens minstens 6
maanden, voor dezelfde functie wordt aangeworven in een contract van onbepaalde duur.
CAO van 13 september 2007 (85650) (K.B. 18/05/2008 - B.S. 03/07/2008)
Deze CAO treedt in werking op 1 november 2007 voor een onbepaalde duur
2.1.2 Functieclassificatie
CAO van 12 juni 2014 (123570) (K.B. 10/04/2015 - B.S. 29/04/2015)
gewijzigd door CAO van 30 september 2019 (155.214) (K.B. 06/03/2020 - B.S 13/05/2020)
gewijzigd door CAO van 9 januari 2020 (157.427) (K.B. 22/06/2020 - B.S. 03/08/2020)
gewijzigd door CAO van 20 januari 2022 (172.483) (K.B.14/10/2022 - B.S 22/12/2022)
Art.5. is gewijzigd door CAO 155214 en door CAO 157427
Art.6 3de lid 3de streepje is gewijzigd door CAO 172483
```

### fps-employment-posting-sheet-pc124-nl p-214dfc248a27a1d65d432142 (context by lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

```text
Art 11bis is toegevoegd door CAO 172483
2.1.2.1 Toepassingsgebied
```

### employment-contracts-act-1978 p-338c65a89b82c464c2010fef (context by lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

```text
- zes weken wat de werknemers betreft die tussen twee jaar en minder dan vier jaar anci�nniteit tellen;
- zeven weken wat de werknemers betreft die tussen vier jaar en minder dan vijf jaar anci�nniteit tellen;
- negen weken wat de werknemers betreft die tussen vijf jaar en minder dan zes jaar anci�nniteit tellen;
- tien weken wat de werknemers betreft die tussen zes jaar en minder dan zeven jaar anci�nniteit tellen;
- twaalf weken wat de werknemers betreft die tussen zeven jaar en minder dan acht jaar anci�nniteit tellen;
- dertien weken wat de werknemers betreft die acht jaar of meer anci�nniteit tellen.]5
� 3. De werknemer die door zijn werkgever werd ontslagen door middel van een opzeggingstermijn, kan aan de overeenkomst een einde maken mits een verkorte opzeggingstermijn wanneer hij een andere dienstbetrekking heeft gevonden.
Deze opzegging wordt ter kennis gebracht overeenkomstig artikel 37, � 1, tweede tot derde lid.
[6 De opzeggingstermijn wordt vastgesteld op:
- ��n week wat de werknemer betreft die minder dan zes maanden anci�nniteit telt;
- drie weken wat de werknemer betreft die tussen zes maanden en minder dan een jaar anci�nniteit telt;
- vier weken wat de werknemer betreft die een jaar of meer anci�nniteit telt.]6
De opzeggingstermijnen, bedoeld in vorig lid, nemen een aanvang overeenkomstig artikel 37/1.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 3, 080; Inwerkingtreding : 01-01-2014>
(2)<W 2018-03-26/01, art. 2, 087; Inwerkingtreding : 01-05-2018>
(3)<W 2026-05-18/10, art. 24, 119; Inwerkingtreding : 01-06-2026>
(4)<W 2026-06-03/04, art. 2, 120; Inwerkingtreding : 01-08-2026>
(5)<W 2026-06-03/04, art. 3, 120; Inwerkingtreding : 01-08-2026>
(6)<W 2026-06-03/04, art. 4, 120; Inwerkingtreding : 01-08-2026>
```

### employment-contracts-act-1978 p-1f301fb5cb41c4ecdc16a91e (cited by lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

```text
Art. 37/3. [1 Van de opzeggingstermijnen bepaald in artikel 37/2, kan niet worden afgeweken bij een collectieve arbeidsovereenkomst gesloten in een paritair comit� of paritair subcomit�.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 4, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978 p-48db36317e5d7756c02bcdec (cited by lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

```text
Art. 37/4. [1 De opzeggingstermijnen worden berekend met inachtneming van de verworven anci�nniteit op het ogenblik dat de opzeggingstermijn ingaat.
Onder anci�nniteit wordt verstaan de periode gedurende dewelke de werknemer ononderbroken in dienst is gebleven van dezelfde onderneming.
Wanneer de opzegging wordt gegeven door de werkgever, komt bovendien de vroegere periode van tewerkstelling, die een werknemer als uitzendkracht heeft verricht bij de werkgever in de hoedanigheid van gebruiker, in aanmerking voor de berekening van de anci�nniteit met een maximum van ��n jaar, voor zover de aanwerving volgt op de periode van uitzendarbeid en de functie uitgeoefend bij de werkgever identiek is aan deze die als uitzendkracht werd uitgeoefend. Elke periode van inactiviteit van zeven dagen of minder geldt als een periode van tewerkstelling als uitzendkracht.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 5, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978 p-39beb5ef41a41f434b5ce2b0 (context by lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

```text
Art. 37/5. [1 De opzeggingstermijn die de werknemer moet naleven, wordt verkort tot zeven dagen in het kader van wedertewerkstellingsprogramma's bedoeld in artikel 6, � 1, IX, 2�, van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen.]1
----------
(1)<Ingevoegd bij W 2013-12-26/08, art. 6, 080; Inwerkingtreding : 01-01-2014>
```

### unified-status-act-2013-12-26 p-259cbe16b268befac66c9bd3 (context by lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

```text
Art. 66. In artikel 4 van de wet van 17 maart 1987 betreffende de invoering van nieuwe arbeidsregelingen in de ondernemingen wordt paragraaf 1 opgeheven.
HOOFDSTUK 4. - Overgangsbepalingen van toepassing in geval van ontslag door de werkgever of ontslag door de werknemer en bijzondere bepalingen
Afdeling 1. - Berekening van de duur van de opzeggingstermijnen en vergoedingen
```

### unified-status-act-2013-12-26 p-121cac168b882ef0e255ed53 (cited by lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

```text
Art. 67.De na te leven opzeggingstermijn in geval van ontslag door de werkgever [1 ...]1 van werknemers wier arbeidsovereenkomst een aanvang heeft genomen vóór 1 januari 2014, wordt vastgesteld door de twee termijnen die berekend worden zoals respectievelijk bepaald in de artikelen 68 en 69, op te tellen.
----------
(1)<W 2023-03-20/07, art. 2, 003; Inwerkingtreding : 28-10-2023>
```

### unified-status-act-2013-12-26 p-685c522352731d4143c80b7f (cited by lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

```text
Art. 68.Het eerste deel wordt berekend in functie van de ononderbroken dienstanciënniteit verworven op 31 december 2013.
Die termijn wordt vastgesteld op basis van de wettelijke, reglementaire en conventionele regels die gelden op 31 december 2013 en die van toepassing zijn in geval van opzegging ter kennis gebracht op deze datum.
[2 Voor de bedienden van wie het jaarlijks loon 32.254 euro overschrijdt op 31 december 2013, wordt die termijn, in afwijking van het tweede lid, vastgesteld op een maand per begonnen jaar anci&#1099;nniteit bij opzegging door de werkgever, met een minimum van drie maanden, tenzij op die datum van 31 december 2013 een geldige clausule inzake de opzeggingstermijn bestaat, in welk geval toepassing wordt gemaakt van die clausule.]2
----------
(1)<W 2023-03-20/07, art. 3, 003; Inwerkingtreding : 28-10-2023>
(2)<W 2023-11-05/04, art. 19, 004; Inwerkingtreding : 28-10-2023>
```

### unified-status-act-2013-12-26 p-4d493570f69d3307b88bc988 (cited by lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

```text
Art. 69.Het tweede deel wordt berekend in functie van de ononderbroken dienstanciënniteit verworven vanaf 1 januari 2014.
De termijn wordt vastgesteld volgens de wettelijke of reglementaire regels die gelden op het ogenblik van de kennisgeving van de opzegging.
[1 ...]1
----------
(1)<W 2023-03-20/07, art. 4, 003; Inwerkingtreding : 28-10-2023>
```

### unified-status-act-2013-12-26 p-550aad9ed9b25c6984267dea (context by lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

```text
Art. 70.§ 1. In afwijking van artikel 37/2, §§ 1 en 2, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten en artikel 67, moeten, voor de opzeggingen ter kennis gebracht tussen 1 januari 2014 en 31 december 2017, de opzeggingstermijnen bepaald in paragraaf 2 worden nageleefd, indien de opzeggingstermijn, in geval van opzegging gegeven door de werkgever, op 31 december 2013 werd vastgesteld door de Koning op basis van de artikelen 61 of 65/3, § 2, van voornoemde wet van 3 juli 1978 en op die datum lager was dan de termijn bepaald in paragraaf 2, eerste lid.
Het eerste lid is niet van toepassing wanneer de opzeggingstermijn, vastgesteld door de Koning op basis van de artikelen 61 of 65/3, § 2, van voornoemde wet van 3 juli 1978 en lager dan paragraaf 2, eerste lid, slechts betrekking heeft op een anciënniteit beperkt tot één jaar.
Dit artikel is evenwel niet van toepassing op de bij koninklijk besluit vastgestelde opzeggingstermijnen in het kader van een herstructurering, met het oog op een rustpensioen of in het kader van een stelsel van werkloosheid met bedrijfstoeslag.
§ 2. De na te leven opzeggingstermijnen in geval van kennisgeving van een opzegging door de werkgever in de omstandigheden bedoeld in paragraaf 1, zijn de volgende :
- twee weken wat de werknemers betreft die minder dan drie maanden anciënniteit tellen;
- vier weken wat de werknemers betreft die tussen drie maanden en minder dan zes maanden anciënniteit tellen;
- vijf weken wat de werknemers betreft die tussen zes maanden en minder dan vijf jaar anciënniteit tellen;
- zes weken wat de werknemers betreft die tussen vijf jaar en minder dan tien jaar anciënniteit tellen;
- acht weken wat de werknemers betreft die tussen tien jaar en minder dan vijftien jaar anciënniteit tellen;
- twaalf weken wat de werknemers betreft die tussen vijftien jaar en minder dan twintig jaar anciënniteit tellen;
- zestien weken wat de werknemers betreft die minstens twintig jaar anciënniteit tellen.
De na te leven opzeggingstermijnen in geval van kennisgeving van een opzegging door de werknemer in de omstandigheden bedoeld in paragraaf 1, zijn de volgende :
- een week wat de werknemers betreft die minder dan drie maanden anciënniteit tellen;
- twee weken wat de werknemers betreft die tussen drie maanden en minder dan vijf jaar anciënniteit tellen;
- drie weken wat de werknemers betreft die tussen vijf jaar en minder dan tien jaar anciënniteit tellen;
- vier weken wat de werknemers betreft die tussen tien jaar en minder dan vijftien jaar anciënniteit tellen;
- zes weken wat de werknemers betreft die tussen vijftien jaar en minder dan twintig jaar anciënniteit tellen;
- acht weken wat de werknemers betreft die minstens twintig jaar anciënniteit tellen.
§ 3. Bij collectieve arbeidsovereenkomst gesloten in een paritair comité of een paritair subcomité kunnen de bij paragraaf 2 bepaalde opzeggingstermijnen sneller evolueren in de richting van de opzeggingstermijnen bepaald in artikel 37/2, §§ 1 en 2 van voornoemde wet van 3 juli 1978.
§ 4. In afwijking van paragraaf 1, zijn de opzeggingstermijnen bepaald in paragraaf 2 van toepassing, op de werkgevers en de werknemers, indien cumulatief aan de volgende voorwaarden is voldaan :
```

### collective-agreements-act-1968 p-8b75a0431d13a6a55096730e (context by lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

```text
Art. 8. De Koning bepaalt, op eensluidend advies van het paritair comité, of de overeenkomsten gesloten in een bij artikel 37 bedoeld paritair subcomité, goedkeuring van het paritair comité behoeven.
Indien goedkeuring vereist is, beslist het paritair comité daarover binnen de maand die volgt op de datum waarop de overeenkomst aan het comité is toegestuurd, zoniet wordt zij geacht te zijn goedgekeurd.
```

### collective-agreements-act-1968 p-bc10252bc45e4d02fd929953 (cited by lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

```text
Art. 9. Nietig zijn de bepalingen van een overeenkomst die :
1. strijdig zijn met de dwingende bepalingen van wetten, besluiten en in België bindende internationale verdragen en verordeningen;
2. die regeling van de individuele geschillen aan scheidsrechters toevertrouwen.
```

### collective-agreements-act-1968 p-ddafc1f45f920c9184e1b48c (context by lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

```text
Art. 10. Nietig zijn :
1. de bepalingen van een overeenkomst gesloten in een paritair comité, die strijdig zijn met een overeenkomst gesloten in de Nationale Arbeidsraad;
2. de bepalingen van een overeenkomst gesloten in een paritair subcomité, die strijdig zijn met een overeenkomst gesloten in de Nationale Arbeidsraad of in het paritair comité waaronder het subcomité ressorteert;
3. de bepalingen van een overeenkomst gesloten buiten een paritair orgaan, die strijdig zijn met een overeenkomst gesloten in de Nationale Arbeidsraad of in een paritair comité of subcomité, waaronder de betrokken ondernemingen ressorteren.
```

### collective-agreements-act-1968 p-3c6444b488166fbcc6140a58 (context by lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

```text
Art. 50/2.
<Opgeheven bij W 2013-07-12/05, art. 3, 027; Inwerkingtreding : 01-07-2013>
HOOFDSTUK IV. _ BRONNEN VAN DE VERBINTENISSEN IN DE ARBEIDSBETREKKINGEN TUSSEN WERKGEVERS EN WERKNEMERS.
```

### collective-agreements-act-1968 p-920f95048c6992602c4a3b16 (cited by lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

```text
Art. 51. De hiërarchie van de bronnen der verbintenissen in de arbeidsbetrekkingen tussen werkgevers en werknemers is als volgt vastgesteld :
1. de dwingende bepalingen van de wet;
2. de algemeen verbindend verklaarde collectieve arbeidsovereenkomsten in volgende orde :
a) de overeenkomsten gesloten in de Nationale Arbeidsraad;
b) de overeenkomsten gesloten in een paritair comité;
c) de overeenkomsten gesloten in een paritair subcomité;
3. de niet algemeen verbindend verklaarde collectieve arbeidsovereenkomsten, wanneer de werkgever de overeenkomst ondertekend heeft of aangesloten is bij een organisatie die deze overeenkomsten heeft ondertekend, in volgende orde :
a) de overeenkomsten gesloten in de Nationale Arbeidsraad;
b) de overeenkomsten gesloten in een paritair comité;
c) de overeenkomsten gesloten in een paritair subcomité;
d) de overeenkomsten gesloten buiten een paritair orgaan;
4. de geschreven individuele overeenkomst;
5. de niet algemeen verbindend verklaarde collectieve arbeidsovereenkomst, gesloten in een paritair orgaan, wanneer de werkgever, hoewel hij de overeenkomst niet ondertekend heeft of niet aangesloten is bij een organisatie die deze heeft ondertekend, behoort tot het ressort van het paritair orgaan waarin de overeenkomst is gesloten;
6. het arbeidsreglement;
7. de aanvullende bepalingen van de wet;
8. de mondelinge individuele overeenkomst;
9. het gebruik.
```

### collective-agreements-act-1968 p-2f84901b25f47bcff4ec264d (context by lk-98b0c6b9-5280-4fd7-97dc-b02a1ac01ab1)

```text
Art. 51/1. [1 § 1. Voor de toepassing van dit artikel wordt verstaan onder:
1° Paritair comité: paritair comité of paritair subcomité:
2° Het oude paritair comité: het paritair comité of paritair subcomité waartoe de werkgevers en werknemers behoren voor deze wijzigingen;
3° Het nieuwe paritair comité: het paritair comité of paritair subcomité waartoe de werkgevers en werknemers behoren na deze wijzigingen;
§ 2. Wanneer de Koning de werkingssfeer van een paritair comité wijzigt of opheft of een paritair comité opricht op basis van de artikelen 35 tot 37, bepaalt hij, op eenparig advies van het oude paritair comité, de koninklijke besluiten inzake de loon- of arbeidsvoorwaarden in de schoot van het oude paritair comité, die van toepassing blijven na deze wijzigingen, alsook de werkgevers en werknemers die aan deze besluiten zijn onderworpen;
§ 3. Bij gebreke aan een eenparig advies van het oude paritair comité, uitgebracht vóór de inwerkingtreding van het op basis van de artikelen 35 tot 37 aangenomen koninklijk besluit, blijven de van het oude naar het nieuwe paritair comité overgegane werkgevers en werknemers onderworpen aan de op basis van de arbeidswetgeving aangenomen koninklijke besluiten tot vaststelling van loon- en arbeidsvoorwaarden binnen het oude paritair comité die op het ogenblik van de overgang op hen van toepassing zijn, totdat deze besluiten worden opgeheven of gewijzigd.]1
----------
(1)<Ingevoegd bij W 2022-12-26/27, art. 5, 034; Inwerkingtreding : 01-01-2023>
HOOFDSTUK V. _ TOEZICHT EN STRAFBEPALINGEN.
AFDELING I. _ TOEZICHT.
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-2e0e9c2149be74c81b5839dc (cited by lk-a82a0bfb-4ea3-432e-b293-e200488e98bd)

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

### pc124-conditions-cao-2011-binding-2012-09-20-a p-d48b0ff3e2349efc67b77c9a (cited by lk-a82a0bfb-4ea3-432e-b293-e200488e98bd)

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

### pc124-conditions-cao-2011-binding-2012-09-20-a p-f570259461c14d93bcf677e9 (context by lk-a82a0bfb-4ea3-432e-b293-e200488e98bd)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 13 oktober 2011, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de arbeidsvoorwaarden.
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-c08c2d5735bed063f12ca113 (cited by lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
Art. 37. 1° Gedurende een periode die verstrijkt op 31 december 2012, ontzeggen de ondertekenende partijen zich iedere actie buiten het paritair comité teneinde de overeengekomen bepalingen te wijzigen. Zij gaan de verbintenis aan alles in het werk te stellen om te zorgen voor de veralgemening en de strikte naleving ervan.
Tenslotte gaan de partijen de verbintenis aan geen bijzondere regelingen te treffen buiten het paritair comité die een streek of één der beroepen aanbelangen uit de bouwnijverheid welke afhangen van het Paritair Comité voor het bouwbedrijf.
2° Tijdens de duur van de periode waarvan sprake in 1°, zijn de partijen nochtans gemachtigd in het paritair comité een kwestie voor te leggen waarvan het onderzoek wenselijk wordt geoordeeld, zelfs indien het een wijziging betreft aan één der clausules van de van kracht zijnde collectieve arbeidsovereenkomst of een nieuwe bepaling.
Na uitspraak van het paritair comité zullen de partijen zich neerleggen bij de beslissing en de aangegane verbintenis niet trachten te wijzigen door middel van stappen en acties gevoerd buiten het paritair comité.
3° Ten vroegste zes maanden vóór de datum waarop de onder 1° bedoelde periode verstrijkt moeten de partijen hun voorstellen tot gedeeltelijke of totale herziening indienen door een omstandige mededeling, gericht aan de voorzitter van het paritair comité.
4° De partijen zijn het eens over het principe dat de voorstellen waarvan sprake in 30 moeten ingediend en onderzocht worden op geordende wijze.
Gezien om te worden gevoegd bij het koninklijk besluit van 20 september 2012.
De Minister van Werk,
Mevr. M. DE CONINCK
Bijlage 1 aan de collectieve arbeidsovereenkomst van 13 oktober 2011, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de arbeidsvoorwaarden
Barema A. Arbeiders die met de trein reizen
(geldig vanaf 1 februari 2011)
Afstand in km Dagelijkse verplaatsing Mobiliteits- vergoeding
Treinkaart per week Dagbedrag
Distance en km Déplacement quotidien Indemnité de mobilité
Carte train hebdomadaire Montant journalier
1 5,50
2 6,10
3 6,70
4 7,30
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-e62ec8f3e163a3bc368ec3d0 (context by lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
5 11,20 0,4090
6 11,90 0,4908
7 12,60 0,5726
8 13,30 0,6544
9 14,10 0,7362
10 14,80 0,8180
11 15,50 0,8998
12 16,20 0,9816
13 16,90 1,0634
14 17,60 1,1452
15 18,30 1,2270
16 19,10 1,3088
17 19,80 1,3906
18 20,50 1,4724
19 21,20 1,5542
20 21,90 1,6360
21 22,60 1,7178
22 23,40 1,7996
23 24,10 1,8814
24 24,80 1,9632
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-20b371f39fe7d2c1e614de38 (context by lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
125 71,00 10,2250
126 73,00 10,3068
127 73,00 10,3886
128 73,00 10,4704
129 73,00 10,5522
130 73,00 10,6340
131 75,00 10,7158
132 75,00 10,7976
133 75,00 10,8794
134 75,00 10,9612
135 75,00 11,0430
136 77,00 11,1248
137 77,00 11,2066
138 77,00 11,2884
139 77,00 11,3702
140 77,00 11,4520
141 80,00 11,5338
142 80,00 11,6156
143 80,00 11,6974
144 80,00 11,7792
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-3584e7c8b10aff7c282c4396 (cited by lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
145 80,00 11,8610
146 82,00 11,9428
147 82,00 12,0246
148 82,00 12,1064
149 82,00 12,1882
150 82,00 12,2700
Gezien om te worden gevoegd bij het koninklijk besluit van 20 september 2012.
De Minister van Werk,
Mevr. M. DE CONINCK
Bijlage 2 aan de collectieve arbeidsovereenkomst van 13 oktober 2011, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de arbeidsvoorwaarden
Barema B. Arbeiders die zich met andere
vemermiddelen verplaatsen
(geldig vanaf 1 februari 2011)
Afstand in km Dagelijkse verplaatsing Mobiliteitsvergoeding
Bedrag per dag
Werkelijke totale afstand per dag * Bedrag per week Passagier Bestuurder
Distance en km Dagelijkse verplaatsing Indemnité de mobilité
Montant par jour
Distance totale réelle par jour * Montant par semaine Passager Chauffeur
1 0,1237
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-1cb9e8912d8cdb4518420f97 (context by lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
2 0,2474
3 0,3711
4 0,4948
5 0,6185
6 0,7422
7 0,8659
8 0,9896
9 1,1133
10 11,20 0,4850 1,2370
11 11,55 0,5335 1,3607
12 11,90 0,5820 1,4844
13 12,25 0,6305 1,6081
14 12,60 0,6790 1,7318
15 12,95 0,7275 1,8555
16 13,30 0,7760 1,9792
17 14,05 0,8245 2,1029
18 14,80 0,8730 2,2266
19 15,15 0,9215 2,3503
20 15,50 0,9700 2,4740
21 15,85 1,0185 2,5977
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-850a641e092b883b9cfee188 (context by lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
322 102,00 21,8960 39,8314
323 102,00 21,9640 39,9551
324 102,00 22,0320 40,0788
325 102,00 22,1000 40,2025
326 102,00 22,1680 40,3262
327 102,00 22,2360 40,4499
328 102,00 22,3040 40,5736
329 102,00 22,3720 40,6973
330 102,00 22,4400 40,8210
331 102,00 22,5080 40,9447
332 102,00 22,5760 41,0684
333 102,00 22,6440 41,1921
334 102,00 22,7120 41,3158
335 102,00 22,7800 41,4395
336 102,00 22,8480 41,5632
337 102,00 22,9160 41,6869
338 102,00 22,9840 41,8106
339 102,00 23,0520 41,9343
340 102,00 23,1200 42,0580
341 102,00 23,1880 42,1817
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-6eb79df602c7bac53e83d817 (cited by lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
342 102,00 23,2560 42,3054
343 102,00 23,3240 42,4291
344 102,00 23,3920 42,5528
345 102,00 23,4600 42,6765
346 102,00 23,5280 42,8002
347 102,00 23,5960 42,9239
348 102,00 23,6640 43,0476
349 102,00 23,7320 43,1713
350 102,00 23,8000 43,2950
* De werkelijke totale afstand per dag is het totaal aantal km dat de arbeider werkelijk per dag aflegt, dus heen en terug opgeteld (10 km is bijv. gelijk aan 5 km heen en 5 km terug).
Gezien om te worden gevoegd bij het koninklijk besluit van 20 september 2012.
De Minister van Werk,
Mevr. M. DE CONINCK
Bijlage 3 aan de collectieve arbeidsovereenkomst van 13 oktober 2011, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de arbeidsvoorwaarden
Barema A. Arbeiders die met de trein reizen
(geldig vanaf 1 februari 2012)
Afstand in km Dagelijkse verplaatsing Mobiliteitsvergoeding
Treinkaart per week Dagbedrag
Distance en km Déplacement quotidien Indemnité de mobilité
Carte train hebdomadaire Montant journalier
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-9ded36e78378a8a556dcf46b (context by lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
1 5,50
2 6,10
3 6,70
4 7,30
5 11,20 0,4350
6 11,90 0,5220
7 12,60 0,6090
8 13,30 0,6960
9 14,10 0,7830
10 14,80 0,8700
11 15,50 0,9570
12 16,20 1,0440
13 16,90 1,1310
14 17,60 1,2180
15 18,30 1,3050
16 19,10 1,3920
17 19,80 1,4790
18 20,50 1,5660
19 21,20 1,6530
20 21,90 1,7400
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-c4482b64f0342c888313801f (context by lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
121 71,00 10,5270
122 71,00 10,6140
123 71,00 10,7010
124 71,00 10,7880
125 71,00 10,8750
126 73,00 10,9620
127 73,00 11,0490
128 73,00 11,1360
129 73,00 11,2230
130 73,00 11,3100
131 75,00 11,3970
132 75,00 11,4840
133 75,00 11,5710
134 75,00 11,6580
135 75,00 11,7450
136 77,00 11,8320
137 77,00 11,9190
138 77,00 12,0060
139 77,00 12,0930
140 77,00 12,1800
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-3db7e2cded4cebdef0d376f6 (cited by lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
141 80,00 12,2670
142 80,00 12,3540
143 80,00 12,4410
144 80,00 12,5280
145 80,00 12,6150
146 82,00 12,7020
147 82,00 12,7890
148 82,00 12,8760
149 82,00 12,9630
150 82,00 13,0500
Gezien om te worden gevoegd bij het koninklijk besluit van 20 september 2012.
De Minister van Werk,
Mevr. M. DE CONINCK
Bijlage 4 aan de collectieve arbeidsovereenkomst van 13 oktober 2011, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de arbeidsvoorwaarden
Barema B. Arbeiders die zich met andere
vemermiddelen verplaatsen (geldig vanaf 1 februari 2012)
Afstand in km Dagelijkse verplaatsing Mobiliteitsvergoeding
Bedrag per dag
Werkelijke totale afstand per dag * Bedrag per week Passagier Bestuurder
Distance en km Dagelijkse verplaatsing Indemnité de mobilité
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-361fb58c775d0aeec5ef0350 (context by lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
Montant par jour
Distance totale réelle par jour * Montant par semaine Passager Chauffeur
1 3,90 0,1316
2 7,80 0,2632
3 8,25 0,3948
4 8,70 0,5264
5 9,10 0,6580
6 9,50 0,7896
7 9,90 0,9212
8 10,30 1,0528
9 10,75 1,1844
10 11,20 0,5160 1,3160
11 11,55 0,5676 1,4476
12 11,90 0,6192 1,5792
13 12,25 0,6708 1,7108
14 12,60 0,7224 1,8424
15 12,95 0,7740 1,9740
16 13,30 0,8256 2,1056
17 14,05 0,8772 2,2372
18 14,80 0,9288 2,3688
```

### pc124-travel-cao-binding-2015-04-10 p-c25e6a35afa155fe950f00f5 (context by lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
4 10,90 42 37,00 3,6540
5 11,70 0,4350 43 39,00 3,7410
6 12,50 0,5220 44 39,00 3,8280
7 13,20 0,6090 45 39,00 3,9150
8 14,00 0,6960 46 41,00 4,0020
9 14,70 0,7830 47 41,00 4,0890
10 15,50 0,8700 48 41,00 4,1760
11 16,20 0,9570 49 43,00 4,2630
12 17,00 1,0440 50 43,00 4,3500
13 17,70 1,1310 51 43,00 4,4370
14 18,50 1,2180 52 44,00 4,5240
15 19,20 1,3050 53 44,00 4,6110
16 20,00 1,3920 54 44,00 4,6980
17 20,70 1,4790 55 45,50 4,7850
18 21,50 1,5660 56 45,50 4,8720
19 22,20 1,6530 57 45,50 4,9590
20 23,00 1,7400 58 46,50 5,0460
21 23,70 1,8270 59 46,50 5,1330
22 24,50 1,9140 60 46,50 5,2200
23 25,00 2,0010 61 48,50 5,3070
```

### pc124-cao-2016-02-11-travel-baremas p-be0b0d189a43f90eb4d943e2 (cited by lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
27 28,50 2,3490 65 49,20 5,6550
28 29,40 2,4360 66 51,30 5,7420
29 30,30 2,5230 67 51,30 5,8290
30 30,90 2,6100 68 51,30 5,9160
31 32,10 2,6970 69 51,30 6,0030
32 32,10 2,7840 70 51,30 6,0900
33 32,10 2,8710 71 53,70 6,1770
34 33,90 2,9580 72 53,70 6,2640
35 33,90 3,0450 73 53,70 6,3510
36 33,90 3,1320 74 53,70 6,4380
37 36,00 3,2190 75 53,70 6,5250
38 36,00 3,3060 . 76 55,80 6,6120
Afstand Bedrag Dagbedrag Afstand Bedrag Dagbedrag
in km per week in km erweek
Dagelijkse Mobiliteits- Dagelijkse Mobiliteits-
verolaatsinq vergoeding verplaatsin
Tegemoetkoming reiskosten - CAO - 11/02/2016 - CCT -Intervention frais de déplacement - 3
Barème A: Ouvriers qui se déplacent par chemin de fer
Barema A: Arbeiders die met de trein reizen
(valable à partir du / geldig vanaf 01.02.2016)
```

### pc124-cao-2016-02-11-travel-baremas p-d83b6988f87a543f8cd39f1b (context by lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
Distance Déplacement Indemnité Distance Déplacement Indemnité
en km quotidien de mobilité en km quotidien de mobilité
Montant Montant journalier Montant Montant journalier
hebdomadaire hebdomadaire
77 55,80 6,6990 114 71,40 9,9180
78 55,80 6,7860 115 71,40 10,0050
79 55,80 6,8730 116 73,50 10,0920
80 55,80 6,9600 117 73,50 10,1790
81 57,90 7,0470 118 73,50 10,2660
82 57,90 7,1340 119 73,50 10,3530
83 57,90 7,2210 120 73,50 10,4400
84 57,90 7,3080 121 75,60 10,5270
85 57,90 7,3950 122 75,60 10,6140
86 60,30 7,4820 123 75,60 10,7010
87 60,30 7,5690 124 75,60 10,7880
88 60,30 7,6560 125 75,60 10,8750
89 60,30 7,7430 126 78,00 10,9620
90 60,30 7,8300 127 78,00 11,0490
91 62,40 7,9170 128 78,00 11,1360
92 62,40 8,0040 129 78,00 11,2230
```

### fps-employment-posting-sheet-pc124-nl p-c3355ff245fb9072e9d36945 (context by lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

```text
gleiswerk";
e. in de ondernemingen voor het plaatsen van centrale verwarmingsinstallaties,
nijverheidsventilatie en -leidingen: al de monteerders - lassers;
PC 124 10
Laatste aanpassing: 13/10/2026
f. in de ondernemingen voor stukadoors-, cement- en voegwerk en in die waar ornemanisten en
stafwerkers tewerkgesteld zijn: de geschoolde arbeiders "stukadoorsafschrijvers van
lijstwerk" en "similistukadoors" genaamd. Onder "afschrijver van lijstwerk" wordt verstaan: de
arbeider die de nodige bekwaamheid bezit om zelf het lijstwerk af te schrijven en uit te voeren
en hiertoe al het nodige te doen;
g. in de ondernemingen voor afbraak en/of verwij¬dering van asbest of van asbesthoudende
materialen: de arbeiders die zelfstandig de werkplaats kunnen klaarmaken.
```

### fps-employment-posting-sheet-pc124-nl p-5d9494253d6f689d89c7d723 (cited by lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

```text
Art. 11. Graad van beroepsbekwaamheid van de arbeiders die zekere taken of functies eigen aan het
werk van stortklaar beton uitvoeren.
De taken en functies van de arbeiders die zich bezighouden met de bereiding of het vervoer van
stortklaar beton en met het onderhoud worden beloond aan het niveau dat tegenover hun kwalificatie
staat.
```

### fps-employment-posting-sheet-pc124-nl p-36b75fa9459c564933688621 (context by lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

```text
Art. 11bis. De bepalingen over de indeling in categorieën wat betreft de arbeiders tewerkgesteld aan
de afbraak en/of verwijdering van asbest of van asbesthoudende materialen, zijn eveneens van
toepassing op de arbeiders actief in de verwerking en het afvoeren van zwak gebonden asbestafval.
2.1.3 Beoordeling van de beroepsbekwaamheid
```

### pc124-cao-2014-06-12-worker-categories p-962be97e12d8f45b9f0182ed (context by lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

```text
de categorie III en de werkgever bepaalt het bedrag la catégorie III et le montant est laissé à l'apprécia-
van deze loonbijslag. tion de l'employeur.
```

### pc124-cao-2014-06-12-worker-categories p-ca6dbb4d9fe132dc1a568a3e (cited by lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

```text
Artikel 11. Graad van beroepsbekvvaamheid van de Article 11. Degré de qualification professionnelle
arbeiders die zekere taken of functies eigen aan het pour les ouvriers exerçant certaines tâches ou fonc-
werk van stortklaar beton uitvoeren. tions inhérentes au travail du béton préparé.
De taken en functies van de arbeiders die zich bezig- Les tâches et fonctions des ouvriers qui s'occupent
houden met de bereiding of het vervoer van stort- de la fabrication et/ou du transport du béton préparé
klaar beton en met het onderhoud worden beloond ainsi que de l'entretien sont rémunérées au niveau
aan het niveau dat tegenover hun kwalificatie staat: de la qualification figurant en regard de chacune d'el-
les:
a) arbeiders die zich bezighouden met de bereiding a) ouvriers occupés à la fabrication et/ou au transport
en/of vermer van stortklaar beton: du béton préparé:
- categorie I: werklui belast met het schoonmaken - catégorie I: préposés au nettoyage des cours, lo-
van binnenplaatsen, lokalen, eetzalen, sanitair, caux, réfectoires, sanitaires, passerelles et gara-
transportbanden en garages; ges;
- categorie II: laders, lossers; - catégorie II: chargeurs, déchargeurs;
- categorie III: hulp bij de productie, hulp bij de - catégorie III: aide à la production, aide aux pom-
pomp, hulplaborant, nieuwkomers in het beroep pes, aide laborantin, nouveaux entrants dans le
van betonmixerchauffeur en pompbedienaar; métier de chauffeur camion-mixer et de préposé
aux pompes;
categorie IV: betonmixerchauffeur en pompbe- - catégorie IV: chauffeur camions-mixer et préposé
dienaar, na 1 jaar ervaring in dit beroep op aux pompes, après 1 an d'expérience dans ce
```

### pc124-cao-2014-06-12-worker-categories p-56e50e519d099be439f396ce (cited by lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

```text
voorwaarde dat het attest van betonmixer- métier, à condition d'avoir obtenu l'attestation de
chauffeur en/of pompbedienaar werd behaald. De chauffeur camion-mixer et/ou préposé aux
nieuwkomers die gedurende hun eerste jaar pompes. Les nouveaux entrants qui, au cours de
ervaring in deze functie niet werden ingeschreven leur première année d'expérience dans cette
in de opleiding om het bedoelde attest te halen, fonction, n'ont pas été inscrits à cette formation
gaan automatisch over naar categorie IV; afin d'obtenir l'attestation visée, passent
automatiquement dans la catégorie IV;
- categorie IV: chauffeur bulldozer, kraanmachinist, - catégorie IV: chauffeur de bulldozer, grutier, do-
doseerder, dispatcher, geschoolde laborant met seur, dispatcher, laborantin qualifié avec un certi-
een erkend certificaat in de basiskennis in de be- ficat reconnu en connaissance de base de la
tontechnologie; technologie du béton;
- leidinggevend personeel: zie artikel 13. - personnel de maîtrise: voir l'article 13.
Arbeiderscategorien - CAO - 12/06/2014- CCT - Catégories d'ouvriers -8
b) arbeiders voor het onderhoud: b) ouvriers occupés à l'entretien:
minstens categorie III (te bepalen door de onder- catégorie III: au moins (à déterminer par l'entre-
neming naar gelang de bekwaamheid): beginnend prise, selon les capacités): mécanicien débutant,
mecanicien, invetter; graisseur;
- categorie IV: mecanicien, algemeen mecanicien; - catégorie IV: mécanicien, mécanicien général;
minstens categorie IV (te bepalen door de onder- catégorie IV: au moins (à déterminer par l'entre-
neming naar gelang de bekwaamheid): bivalent prise, selon les capacités): mécanicien bivalent,
```

### pc124-cao-2014-06-12-worker-categories p-3e7cdf1ddc1ea52ae0cf3913 (cited by lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

```text
mecanicien, mecanicien elektricien, mecanicien mécanicien électricien, mécanicien diéséliste;
dieselist;
leidinggevend personeel: zie artikel 13. - personnel de maîtrise: voir article 13.
c) schippermotoristen: categorie IV (cf. aanvullende c) motoristes bateliers: catégories IV (cf. avenant
overeenkomst baggerwerken). dragage).
Hoofdstuk 3- Beoordeling van de Chapitre 3- Appréciation du degré de
beroepsbekwaamheid qualification
```

### fps-employment-posting-sheet-pc124-en p-f7e1aa2f4aacb1961feeb337 (context by lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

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

### fps-employment-posting-sheet-pc124-en p-0f121f79560c13055d43ef34 (cited by lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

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

### fps-employment-posting-sheet-pc124-en p-5de34b6f9f8ab9ab550d87ac (context by lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

```text
art 1§3 is added by CLA 151099
2.2.1.1 Scope of application
```

### pc124-worker-categories-cao-binding-2015-04-10 p-940480ddfdeba0f123422c75 (context by lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

```text
Art. 11. Degré de qualification professionnelle pour les ouvriers Art. 11. Graad van beroepsbekwaamheid van de arbeiders die
exerçant certaines tâches ou fonctions inhérentes au travail du béton zekere taken of functies eigen aan het werk van stortklaar beton
préparé uitvoeren
Les tâches et fonctions des ouvriers qui s’occupent de la fabrication De taken en functies van de arbeiders die zich bezig houden met de
et/ou du transport du béton préparé ainsi que de l’entretien sont bereiding of het vervoer van stortklaar beton en met het onderhoud
rémunérées au niveau de la qualification figurant en regard de chacune worden beloond aan het niveau dat tegenover hun kwalificatie staat :
d’elles :
a) ouvriers occupés à la fabrication et/ou au transport du béton a) arbeiders die zich bezighouden met de bereiding en/of vervoer
préparé : van stortklaar beton :
- catégorie I : préposés au nettoyage des cours, locaux, réfectoires, - categorie I : werklui belast met het schoonmaken van binnenplaat-
sanitaires, passerelles et garages; sen, lokalen, eetzalen, sanitair, transportbanden en garages;
- catégorie II : chargeurs, déchargeurs; - categorie II : laders, lossers;
- catégorie III : aide à la production, aide aux pompes, aide - categorie III : hulp bij de productie, hulp bij de pomp, hulplaborant,
laborantin, nouveaux entrants dans le métier de chauffeur camion- nieuwkomers in het beroep van betonmixerchauffeur en pomp-
mixer et de préposé aux pompes; bedienaar;
- catégorie IV : chauffeur camions-mixer et préposé aux pompes, - categorie IV : betonmixerchauffeur en pompbedienaar, na 1 jaar
après 1 an d’expérience dans ce métier, à condition d’avoir obtenu ervaring in dit beroep op voorwaarde dat het attest van betonmixer-
l’attestation de chauffeur camion-mixer et/ou préposé aux pompes. chauffeur en/of pompbedienaar werd behaald. De nieuwkomers die
Les nouveaux entrants qui, au cours de leur première année d’expé- gedurende hun eerste jaar ervaring in deze functie niet werden
rience dans cette fonction, n’ont pas été inscrits à cette formation afin ingeschreven in de opleiding om het bedoelde attest te halen, gaan
```

### pc124-worker-categories-cao-binding-2015-04-10 p-b99871078c21f47b7dc24b1d (cited by lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-0fc211e347dba439be36ab2a (context by lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

```text
Art. 12. Il appartient au seul employeur d’apprécier le degré de Art. 12. Alleen de werkgever oordeelt de graad van beroepsbekwaam-
qualification professionnelle de chaque ouvrier qu’il occupe. C’est éga- heid van ieder bij hem in dienst zijnde arbeider. De werkgever bepaalt
lement l’employeur qui fixe la rémunération correspondante d’après les ook het hier- mee overeenstemmende loon op grond van de schaal der
taux du barème conventionnel. regelingslonen.
CHAPITRE IV. — Personnel subalterne de maîtrise HOOFDSTUK IV. — Lager leidinggevend personeel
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

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-2070dd04b192864bc462a631 (cited by lk-eae89cc0-71cd-4a11-a804-8c60dd0de86e)

```text
Art. 2. Les employeurs sont tenus de fournir des vêtements de Art. 2. De werkgevers zijn verplicht beschermingskledij tegen regen
protection contre la pluie et le froid aux ouvriers soumis à de en koude ter beschikking te stellen van de arbeiders die aan dergelijk
semblables intempéries. Les vêtements doivent offrir la protection telle weer zijn blootgesteld. De kledij moet de bescherming geven zoals
que déterminée dans le RGPT, le codex sur le bien-être au travail et la bepaald in het ARAB, de codex over het welzijn op het werk en de
loi du 4 août 1996 sur le bien-être et ses arrêtés d’exécution welzijnswet van 4 augustus 1996 en haar uitvoeringsbesluiten.
CHAPITRE III. — Outils HOOFDSTUK III. — Gereedschap
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-87eb9dd7bed8e7ac61130178 (context by lk-eae89cc0-71cd-4a11-a804-8c60dd0de86e)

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

### pc124-cao-2014-06-12-travel-costs p-5f1435077f86f1b3a1164769 (cited by lk-eb70b8c0-8ef3-4953-86a7-10193728baf3)

```text
Neerlegging-Dépôt: 20/06/2014
Regist.-Enregistr.: 16/09/2014
N°: 1233771C01124
PARITAIR COMITE VOOR HET COMMISSION PARITAIRE DE LA
BOUWBEDRIJF CONSTRUCTION
CAO van 12 juni 2014 CCT du 12 juin 2014
Tegemoetkoming in de reiskosten Intervention dans les frais de
déplacement
```

### pc124-cao-2014-06-12-travel-costs p-e2915084e2999628771dc720 (context by lk-eb70b8c0-8ef3-4953-86a7-10193728baf3)

```text
Artikel 10. De ondernemingen werken op Article 10. Les entreprises établissent un plan de
bedrijfsniveau een mobiliteitsplan uit in overleg met mobilité au niveau de l'entreprise en concertation
de syndicale delegatie en de werknemers. avec la délégation syndicale et les travailleurs.
De werkgever zal de principes opstellen voor het L'employeur établira les principes pour le transport
vervoer van de arbeiders naar de bouwplaatsen, des ouvriers vers les chantiers, en tenant compte
Tegemoetkoming in de reiskosten — CAO — 12/06/2014— CCT — Intervention dans les frais de déplacement — 4
waarbij zal rekening gehouden worden met volgende des éléments suivants: l'emplacement du chantier, le
elementen: de plaats van de bouwplaats, de lieu de résidence des ouvriers et les compétences
woonplaats van de arbeiders en de competenties nécessaires sur le chantier.
nodig op de bouwplaats.
```

### pc124-cao-2014-06-12-travel-costs p-898cb4f327f3aeec17cd45a1 (cited by lk-eb70b8c0-8ef3-4953-86a7-10193728baf3)

```text
Artikel 11. Deze CAO treedt in werking op 1 juli Article 11. La présente CCT entre en vigueur le
2014 en vervangt hoofdstuk 15 van de CAO van 13 ler juillet 2014 et remplace le chapitre 15 de la CCT
oktober 2011 betreffende de arbeidsvoorwaarden du 13 octobre 2011 relative aux conditions de travail
(reg istratienummer: 106851/C0/1240000). (numéro d'enregistrement: 106851/C0/1240000).
Zij wordt gesloten voor een onbepaalde tijd met dien Elle est conclue pour une durée indéterminée, étant
verstande dat ze te allen tijde kan worden aangepast entendu qu'elle peut, en tout temps, être mise en
aan bepalingen van andere in het Paritair Comité concordance avec les dispositions d'autres CCT
voor het Bouwbedrijf gesloten CAO's. conclues au sein de la Commission Paritaire de la
Construction.
Zij kan door één der partijen worden opgezegd met Elle peut être dénoncée par une des parties, moyen-
in achtneming van een opzeggingstermijn van zes nant un préavis de six mois. La dénonciation est si-
maanden. De opzegging wordt betekend bij gnifiée par lettre recommandée, adressée au Prési-
aangetekend schrijven, gericht aan de Voorzitter van dent de la Commission Paritaire de la Construction.
het Paritair Comité voor het Bouwbedrijf.
Tegemoetkoming in de reiskosten — CAO — 12/06/2014 — CCT — Intervention dans les frais de déplacement —5
Barème A: Ouvriers qui se déplacent par chemin de fer
Barema A: Arbeiders die met de trein reizen
(valable à partir du / geldig vanaf 01.07.2014)
Distance Déplacement Indemnité Distance Déplacement Indemnité
en km quotidien de mobilité en km quotidien de mobilité
```

### pc124-cao-2014-06-12-travel-costs p-cb953e0223bae1ca12747afc (context by lk-eb70b8c0-8ef3-4953-86a7-10193728baf3)

```text
Carte train Montant journalier Carte train Montant journalier
hebdomadaire hebdomadaire
10,00 39 35,50 3,3930
2 10,00 40 37,00 3,4800
3 10,00 41 37,00 3,5670
4 10,90 42 37,00 3,6540
5 11,70 0,4350 43 39,00 3,7410
6 12,50 0,5220 44 39,00 3,8280
7 13,20 0,6090 45 39,00 3,9150
8 14,00 0,6960 46 41,00 4,0020
9 14,70 0,7830 47 41,00 4,0890
10 15,50 0,8700 48 41,00 4,1760
11 16,20 0,9570 49 43,00 4,2630
12 17,00 1,0440 50 43,00 4,3500
13 17,70 1,1310 51 43,00 4,4370
14 18,50 1,2180 52 44,00 4,5240
15 19,20 1,3050 53 44,00 4,6110
16 20,00 1,3920 54 44,00 4,6980
17 20,70 1,4790 55 45,50 4,7850
18 21,50 1,5660 56 45,50 4,8720
```

### fps-employment-posting-sheet-pc124-en p-73c63ccbbc4ca3b9710e677c (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
Art. 3. § 1. The normal starting time of the working day may be established between 6 a.m. and
maximum 9 a.m.. The starting time may change daily and individually provided that the notification
procedure laid down in the Labour Act is respected.
```

### fps-employment-posting-sheet-pc124-en p-41b446d05349fe404d59b5d4 (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
§ 2. Regardless of the starting time of work, the blue collar worker shall be entitled to a full working
day of 8 working hours.
In order to guarantee a daily task of the 8 working hours the workers may be deployed to other tasks
or assignments than those they normally carry out, inherent to the operation of the concrete mills. In
such a case, the wages of their normal function are guaranteed.
```

### fps-employment-posting-sheet-pc124-en p-927f346d78496cc2a107dc6d (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
§ 3. The working hours are spread over the first five days of the week.
```

### fps-employment-posting-sheet-pc124-en p-ebd8c5efc7ba1245654f3f0d (context by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
Art. 1.This CLA applies to:
1. the blue collar workers employed by companies producing and / or supply ready-mixed
concrete;
2. the employers who employ blue collar workers referred to under 1 °.
JC 124 21
Latest modification: 13/10/2026
2.2.8.2 Organisation and
```

### fps-employment-posting-sheet-pc124-en p-e88ca8b9108ecb41a68007ab (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 4. § 1. Pursuant to the provisions of Article 2, the working time may be set at 10 working hours per
day. § 2. The average weekly working time calculated on an annual basis from 1 April to 31 March of
the following year may not exceed 40 hours.
As far as the conditions laid down by art.4bis are respected, the working week is observed by granting
paid full rest days and / or by entering schedules with a duration that is shorter than the weekly
working time set out in paragraph 1 of this section.
```

### pc124-cao-2006-06-22-ready-mixed-work-regimes p-e5aea19b5570f74d9e619730 (context by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
Artikel 2. Deze collectieve arbeidsovereenkomst Article 2. La présente convention collective de
heeft tôt doel nieuwe arbeidsregelingen in te travail a pour objet la mise en œuvre de nouveaux
voeren in de ondernemingen bedoeld in artikel 1. régimes de travail dans les entreprises visées à
l'article 1 e r .
Zij is gesloten in uitvoering van de bepalingen van
Elle est conclue en exécution des dispositions de
de wet van 17 maart 1987 en de collectieve
la loi du 17 mars 1987 et de la convention
arbeidsovereenkomst nr. 42 van 2 juni 1987
collective de travail n° 42 du 2 juin 1987 relatives à
betreffende de invoering van nieuwe
l'instauration de nouveaux régimes de travail dans
arbeidsregelingen in de ondernemingen
les entreprises.
Hoofdstuk 2 - Organisatie en arbeidsduur Chapitre 2 - Organisation et durée du
travail
```

### pc124-cao-2006-06-22-ready-mixed-work-regimes p-e9314f53589aeb32f3931dde (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
Artikel 3. §1 Het normale aanvangsuur van de Article 3. § 1 e r . L'heure normale de début de la
arbeidsdag kan worden vastgesteld tussen 6 uur journée de travail peut être fixée entre 6 et 9
en maximum 9 uur 's morgens. Het aanvangsuur heures du matin au plus tard. L'heure de début
kan individueel en dagelijks wijzigen op peut être modifiée individuellement et de jour en
voorwaarde dat de procédure van verwittiging jour, à la condition que la procédure de notification
zoals vastgesteld in het arbeidsreglement wordt telle que fixée par le règlement de travail soit
gerespecteerd. respectée.
NEERLEGGING-DÉPÔT REGISTR.-ENREGISTR.
CAO 22.06.2006 CCT 22.06.2006
Betoncentrales Centrales à béton
1 9 -07- 2006
1 1 -07- 2006
NR.
Nc
```

### pc124-cao-2006-06-22-ready-mixed-work-regimes p-fba98551d6ff4b4a6abe13e4 (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
§ 2. Ongeacht het beginuur van het werk, heeft de § 2. Quelle que soit l'heure de début des activités,
arbeider recht op een volledige arbeidsdag van l'ouvrier se voit garantir une journée complète de
acht arbeidsuren. huit heures de travail.
Ten einde een dagtaak van acht uren te kunnen Afin de garantir la journée complète de huit heures
waarborgen, kunnen de arbeiders ingezet worden de travail, les ouvriers peuvent être affectés à
om andere taken of opdrachten inhérent aan de d'autres tâches ou missions inhérentes à
exploitatie van de betoncentrales uit te voeren dan l'exploitation des centrales à béton que celles qu'ils
deze die zij normaal uitoefenen. In dergelijk geval effectuent habituellement. Dans ce cas, le salaire
is het loon van hun normale functie gewaarborgd. de leur fonction normale est garanti.
```

### pc124-cao-2006-06-22-ready-mixed-work-regimes p-510eeb102fe6545ae73a5de3 (context by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
Artikel 4. § 1. In uitvoering van de bepalingen van Article 4. § 1 e r . En exécution des dispositions
```

### pc124-cao-2006-06-22-ready-mixed-work-regimes p-8e621a5018fba82c21b5d594 (context by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
§ 2. De gemiddelde wekelijkse arbeidsduur § 2. La durée hebdomadaire moyenne du travail,
berekend op jaarbasis gaande van 1 april tôt 31 calculée sur une période d'un an débutant le 1 e r
maart van het daaropvolgend jaar kan de 40 uren avril et se terminant le 31 mars de l'année
ni et overschrijden. suivante, ne peut excéder 40 heures.
De inhaalrust wordt toegekend in voile dagen. Le repos compensatoire est attribué sous forme de
journées complètes.
```

### pc124-cao-2006-06-22-ready-mixed-work-regimes p-541d74391833e1f1e27a5fac (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
§ 3. De arbeidsprestaties worden verdeeld over de § 3. Les prestations de travail sont réparties sur les
eerste vijf dagen van de week. cinq premiers jours de la semaine.
```

### pc124-cao-2006-06-22-ready-mixed-work-regimes p-e82fb505221191bf9f81339f (context by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
Artikel 5. De toeslag voor overuren is verschuldigd Article 5. Le supplément de salaire pour heures
wanneer de arbeidstijd ofwel 10 uren per dag ofwel supplémentaires est dû lorsque le temps de travail
1752 uren tijdens de période zoals vastgesteld in dépasse soit 10 heures par jour soit 1752 heures
```

### pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment p-2daf2afadd7924b219a2c77c (context by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
Artikel 2. Deze collectieve arbeidsovereenkomst Article 2. Cette convention collective de travail a
heeft tôt doel de CAO van 22 juni 2006 tôt uitwerking pour objet de modifier la CCT du 22 juin 2006
van nieuwe arbeidsregelingen in de ondernemingen relative à la mise en œuvre de nouveaux régimes de
bedoeld in artikel 1 te wijzigen. travail dans les entreprises visées à l'article 1 er .
Zij is gesloten in uitvoering van de bepalingen van Elle est conclue en exécution des dispositions de la
de wet van 17 maart 1987 en de collectieve arbeids- loi du 17 mars 1987 et de la convention collective de
overeenkomst nr. 42 van 2 juni 1987 betreffende de travail n° 42 du 2 juin 1987 relatives à l'instauration
invoering van nieuwe arbeidsregelingen in de de nouveaux régimes de travail dans les entreprises.
ondernemingen.
Hoofdstuk 2 - Organisatie en arbeidsduur Chapitre 2 - Organisation et durée du travail
```

### pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment p-bd9b4d8616997908cff4aecb (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
Artikel 3. De artikelen 3 en 4 van de voormelde Article 3. Les articles 3 et 4 de la CCT du 22 juin
CAO van 22 juni 2006 worden vervangen door de 2006 précitée sont remplacés par les dispositions
volgende bepalingen: suivantes:
"Artikel 3. § 1. Het normale aanvangsuur van de "Article 3. § 1er. L'heure normale de début de la
arbeidsdag kan worden vastgesteld tussen 6 uur en journée de travail peut être fixée entre 6 et 9 heures
maximum 9 uur 's morgens. Het aanvangsuur kan du matin au plus tard. L'heure de début peut être
individueel en dagelijks wijzigen op voorwaarde dat modifiée individuellement et de jour en jour, à la
de procédure van verwittiging zoals vastgesteld in condition que la procédure de notification telle que
het arbeidsreglement wordt gerespecteerd. fixée par le règlement de travail soit respectée.
```

### pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment p-4d92c63a1e92b15b9297791e (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
§ 2. Ongeacht het beginuur van het werk, heeft de § 2. Quelle que soit l'heure de début des activités,
arbeider recht op een volledige arbeidsdag van acht l'ouvrier se voit garantir une journée complète de
arbeidsuren. huit heures de travail.
Nieuwe arbeidsregelingen betoncentrales - CAO - 08/10/2009 - CCT - Nouveaux régimes de travail centrales à béton - 1
Ten einde een dagtaak van acht uren te kunnen Afin de garantir la journée complète de huit heures
waarborgen, kunnen de arbeiders ingezet worden de travail, les ouvriers peuvent être affectés à
om andere taken of opdrachten inhérent aan de d'autres tâches ou missions inhérentes à
exploitatie van de betoncentrales uit te voeren dan l'exploitation des centrales à béton que celles qu'ils
deze die zij normaal uitoefenen. In dergelijk geval is effectuent habituellement. Dans ce cas, le salaire de
het loon van hun normale functie gewaarborgd. leur fonction normale est garanti.
```

### pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment p-687f69158c9553dc25e22d3b (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
§ 3. De arbeidsprestaties worden verdeeld over de § 3. Les prestations de travail sont réparties sur les
eerste vijf dagen van de week. cinq premiers jours de la semaine.
```

### pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment p-6c32c084910966b48b099de7 (context by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
Artikel 4. § 1. In uitvoering van de bepalingen van Article 4. § 1 er . En exécution des dispositions visées
```

### pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment p-676c6abd1bf6909b1f5b5326 (context by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
Artikel 4. Artikel 7 van de voormelde CAO van 22 Article 4. L'article 7 de la CCT du 22 juin 2006
juni 2006 wordt aangevuld met volgende bepaling: précitée est complété par la disposition suivante:
"§ 5. De door paragraaf 4 van artikel 4bis bepaalde "§ 5. Le régime de travail visé au paragraphe 4 de
arbeidsregeling kan in de in artikel 1 bedoelde l'article 4bis peut être instauré dans les entreprises
ondernemingen worden ingevoerd mits akkoord van visées à l'article 1 er moyennant l'accord de la
de syndicale afvaardiging. délégation syndicale.
Bij ontstentenis van een syndicale afvaardiging, kan A défaut de délégation syndicale, ce régime peut
deze arbeidsregeling mits akkoord van de werk- être instauré moyennant l'accord des travailleurs.
nemers worden ingevoerd. Dit akkoord wordt via een Cet accord est soumis par une organisation
werkgeversorganisatie aan het Paritair Comité ter patronale à la Commission paritaire pour
goedkeuring voorgelegd. approbation.
De organisaties die deze collectieve arbeidsovereen- Les organisations signataires de cette convention
komst hebben ondertekend, verbinden zich uitdruk- collective de travail s'engagent expressément à ne
kelijk niet te onderhandelen over bijkomende voor- pas négocier d'avantages supplémentaires lors de
delen bij de invoering van deze arbeidsregeling." l'introduction de ce régime de travail. "
Nieuwe arbeidsregelingen betoncentrales - CAO - 08/10/2009 - CCT - Nouveaux régimes de travail centrales à béton - 3
Hoofdstuk 3 - Slotbepalingen Chapitre 3 - Dispositions finales
```

### pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment p-cf6bacf9d2b81d5c8cbabc7a (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
Artikel 5. Deze collectieve arbeidsovereenkomst Article 5. Cette convention entre en vigueur le 1 er
treedt in werking op 1 oktober 2009. Zij heeft octobre 2009. Elle a une durée identique et des
dezelfde geldigheidsduur en dezelfde opzeggings- modalités de préavis identiques à la convention
modaliteiten als de collectieve arbeidsovereenkomst collective de travail qu'elle modifie,
die zij wijzigt.
Nieuwe arbeidsregelingen betoncentrales - CAO - 08/10/2009 - CCT - Nouveaux régimes de travail centrales à béton - 4
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-e6ec5df21883f33f8b677d52 (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
35496 BELGISCH STAATSBLAD — 03.07.2008 − Ed. 4 — MONITEUR BELGE
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-7e4aa98d8a98db856e7a15cd (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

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

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-1e3abba3a25342132e80ac79 (context by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
ALBERT II, Koning der Belgen, ALBERT II, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
Gelet op de wet van 5 december 1968 betreffende de collectieve Vu la loi du 5 décembre 1968 sur les conventions collectives de travail
arbeidsovereenkomsten en de paritaire comités, inzonderheid op et les commissions paritaires, notamment l’article 28;
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-666ea0bd8932b84f56b5ad24 (context by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 26 juni 2006, geslo- du 26 juin 2006, reprise en annexe, conclue au sein de la Commission
ten in het Paritair Comité voor het bouwbedrijf, tot uitwerking van paritaire de la construction, concernant la mise en œuvre de nouveaux
nieuwe arbeidsregelingen voor bepaalde ondernemingen die ressorte- régimes de travail dans certaines entreprises ressortissant à la Commis-
ren onder het Paritair Comité voor het bouwbedrijf. sion paritaire de la construction.
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-1704ad5484a9f18c80b6c444 (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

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

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-7106f84ffa33bb2975393248 (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst, is van toepassing Article 1er. La présente convention collective de travail est applica-
op : ble :
1° de arbeiders en arbeidsters tewerkgesteld door de ondernemingen 1° aux ouvriers et ouvrières occupés dans les entreprises qui
die stortklaar beton produceren en/of leveren; produisent et/ou fournissent du béton prêt à l’emploi;
2° de werkgevers die de arbeiders en arbeidsters bedoeld onder 1° 2° aux employeurs qui occupent des ouvriers et ouvrières visés au 1°.
tewerkstellen.
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-b6a8003232284f9638d4c1f6 (context by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
Art. 16. Bestaande akkoorden gesloten op het niveau van de Art. 16. Les accords d’entreprise existants qui comportent au moins
ondernemingen die globaal ten minste gelijkwaardige bepalingen globalement des dispositions équivalentes à celles de la présente
bevatten als deze geregeld door deze overeenkomst, worden door deze convention collective de travail ne sont pas modifiés par la présente
overeenkomst niet gewijzigd. De geldigheidsduur van deze overeen- convention. La durée de validité de ces accords d’entreprise peut être
komsten kan verlengd worden tijdens de geldigheidsduur zoals prolongée pendant la période de validité définie à l’article 17.
bepaald in artikel 17.
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-a93bbef6228a10cf6903ad8f (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
Art. 17. Deze collectieve arbeidsovereenkomst wordt gesloten voor Art. 17. La présente convention est conclue pour une durée
een onbepaalde tijd. Zij treedt in werking op 1 juli 2006. Zij kan worden indéterminée. Elle entre en vigueur le 1er juillet 2006. Elle peut être
opgezegd door één der partijen met een opzegtermijn van zes maanden dénoncée par chacune des parties moyennant un préavis de six mois
betekend bij een ter post aangetekende brief gericht aan de voorzitter notifié par lettre recommandée à la poste adressée au président de la
van het Paritair Comité voor het bouwbedrijf. Commission paritaire de la construction.
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-d7cddc7fb9cd4e9e696565c1 (context by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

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

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-4b770df28f2cecafbb0ed788 (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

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

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-c4c4a49c2fcce1687a6241e7 (context by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf; Vu la demande de la Commission paritaire de la construction;
Op de voordracht van de Minister van Werk, Sur la proposition de la Ministre de l’Emploi,
Hebben Wij besloten en besluiten Wij : Nous avons arrêté et arrêtons :
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-2370a287d063c54bcc66f9da (context by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 8 oktober 2009, du 8 octobre 2009, reprise en annexe, conclue au sein de la Commission
gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de paritaire de la construction, relative à la modification de la convention
wijziging van de collectieve arbeidsovereenkomst van 22 juni 2006 collective de travail du 22 juin 2006 relative à la mise en œuvre de
betreffende de uitwerking van nieuwe arbeidsregelingen voor bepaalde nouveaux régimes de travail dans certaines entreprises ressortissant à
ondernemingen die ressorteren onder het Paritair Comité voor het la Commission paritaire de la construction.
bouwbedrijf.
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-5a701f8e812e1ea890d1b5ef (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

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

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-0e937fb4b3b1387dc9f25c84 (context by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
HOOFDSTUK I. — Toepassingsgebied CHAPITRE Ier. — Champ d’application
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-b5c57316e61ae87e00f7eaf6 (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 5. Artikel 7 van de voormelde collectieve arbeidsovereenkomst Art. 5. L’article 7 de la convention collective de travail du 22 juin 2006
van 22 juni 2006 wordt aangevuld met volgende bepaling : précitée est complété par la dispositions suivante :
″ § 5. De door paragraaf 4 van artikel 4bis bepaalde arbeidsregeling ″ § 5. Le régime de travail visé au paragraphe 4 de l’article 4bis peut
kan in de in artikel 1 bedoelde ondernemingen worden ingevoerd mits être instauré dans les entreprises visées à l’article 1er moyennant
akkoord van de syndicale afvaardiging. l’accord de la délégation syndicale.
Bij ontstentenis van een syndicale afvaardiging, kan deze arbeidsre- A défaut de délégation syndicale, ce régime peut être instauré
geling mits akkoord van de werknemers worden ingevoerd. Dit moyennant l’accord des travailleurs. Cet accord est soumis par une
akkoord wordt via een werkgeversorganisatie aan het paritair comité organisation patronale à la commission paritaire pour approbation.
ter goedkeuring voorgelegd.
De organisaties die deze collectieve arbeidsovereenkomst hebben Les organisations signataires de cette convention collective de travail
ondertekend, verbinden zich uitdrukkelijk niet te onderhandelen over s’engagent expressément à ne pas négocier d’avantages supplémentai-
bijkomende voordelen bij de invoering van deze arbeidsregeling.″. res lors de l’introduction de ce régime de travail.″.
HOOFDSTUK III. — Slotbepalingen CHAPITRE III. — Dispositions finales
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-5acc2e6829642847142b06f8 (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 6. Deze collectieve arbeidsovereenkomst treedt in werking op Art. 6. Cette convention collective de travail entre en vigueur le
1 oktober 2009. Zij heeft dezelfde geldigheidsduur en dezelfde 1er octobre 2009. Elle a une durée identique et des modalités de préavis
opzeggingsmodaliteiten als de collectieve arbeidsovereenkomst die zij identiques à la convention collective de travail qu’elle modifie.
wijzigt.
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 13 juin 2010.
13 juni 2010.
De Vice-Eerste Minister La Vice-Première Ministre
en Minister van Werk en Gelijke Kansen, et Ministre de l’Emploi et de l’Egalité des chances,
belast met het Migratie- en asielbeleid, chargée de la Politique de migration et d’asile,
Mevr. J. MILQUET Mme J. MILQUET
*
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
N. 2010 — 2884 [2010/203216] F. 2010 — 2884 [2010/203216]
15 JUNI 2010. — Koninklijk besluit waarbij algemeen verbindend 15 JUIN 2010. — Arrêté royal rendant obligatoire la convention
wordt verklaard de collectieve arbeidsovereenkomst van 6 okto- collective de travail du 6 octobre 2009, conclue au sein de la
ber 2009, gesloten in het Paritair Comité voor de maatschappijen Commission paritaire pour les sociétés de prêts hypothécaires,
voor hypothecaire leningen, sparen en kapitalisatie, tot wijziging d’épargne et de capitalisation, modifiant la convention collective de
van de collectieve arbeidsovereenkomst van 19 september 2001 tot travail du 19 septembre 2001 déterminant l’intervention de
vaststelling van de tussenkomst van de werkgever in de vervoers- l’employeur dans les frais de transport des travailleurs (1)
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-9ff901e9d70df7ccfee1d7a4 (context by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
kosten van de werknemers (1)
ALBERT II, Koning der Belgen, ALBERT II, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
Gelet op de wet van 5 december 1968 betreffende de collectieve Vu la loi du 5 décembre 1968 sur les conventions collectives de travail
arbeidsovereenkomsten en de paritaire comités, inzonderheid op et les commissions paritaires, notamment l’article 28;
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-1871a46469b2d5845039bf58 (context by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
Art. 2. Deze collectieve arbeidsovereenkomst heeft tot doel de Art. 2. Cette convention collective de travail a pour objet de
collectieve arbeidsovereenkomst van 22 juni 2006 tot uitwerking van modifier la convention collective de travail du 22 juin 2006 relative à la
nieuwe arbeidsregelingen in de ondernemingen bedoeld in artikel 1 te mise en œuvre de nouveaux régimes de travail dans les entreprises
wijzigen. visées à l’article 1er.
Zij is gesloten in uitvoering van de bepalingen van de wet van Elle est conclue en exécution des dispositions de la loi du 17 mars 1987
17 maart 1987 en de collectieve arbeidsovereenkomst nr. 42 van et de la convention collective de travail no 42 du 2 juin 1987 relatives à
2 juni 1987 betreffende de invoering van nieuwe arbeidsregelingen in l’instauration de nouveaux régimes de travail dans les entreprises.
de ondernemingen.
BELGISCH STAATSBLAD — 20.08.2010 − Ed. 3 — MONITEUR BELGE 54223
HOOFDSTUK II. — Organisatie en arbeidsduur CHAPITRE II. — Organisation et durée du travail
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-e912e9fa29063c71aaeaa0eb (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
Art. 3. De artikelen 3 en 4 van de voormelde collectieve arbeidsover- Art. 3. Les articles 3 et 4 de la convention collective de travail du
eenkomst van 22 juni 2006 worden vervangen door de volgende 22 juin 2006 précitée sont remplacés par les dispositions suivantes :
bepalingen :
″Art. 3. § 1. Het normale aanvangsuur van de arbeidsdag kan worden ″Art. 3. § 1er. L’heure normale de début de la journée de travail peut
vastgesteld tussen 6 uur en maximum 9 uur ’s morgens. Het être fixée entre 6 et 9 heures du matin au plus tard. L’heure de début
aanvangsuur kan individueel en dagelijks wijzigen op voorwaarde dat peut être modifiée individuellement et de jour en jour, à la condition
de procedure van verwittiging zoals vastgesteld in het arbeidsregle- que la procédure de notification telle que fixée par le règlement de
ment wordt gerespecteerd. travail soit respectée.
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-97ba58746f2ae32abe6948fd (context by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
§ 2. Ongeacht het beginuur van het werk, heeft de arbeider recht op § 2. Quelle que soit l’heure de début des activités, l’ouvrier se voit
een volledige arbeidsdag van acht arbeidsuren. garantir une journée complète de huit heures de travail.
Teneinde een dagtaak van acht uren te kunnen waarborgen, kunnen Afin de garantir la journée complète de huit heures de travail, les
de arbeiders ingezet worden om andere taken of opdrachten inherent ouvriers peuvent être affectés à d’autres tâches ou missions inhérentes
aan de exploitatie van de betoncentrales uit te voeren dan deze die zij à l’exploitation des centrales à béton que celles qu’ils effectuent
normaal uitoefenen. In dergelijk geval is het loon van hun normale habituellement. Dans ce cas, le salaire de leur fonction normale est
functie gewaarborgd. garanti.
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-67d96507cd12dc7b40c24541 (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
§ 3. De arbeidsprestaties worden verdeeld over de eerste vijf dagen § 3. Les prestations de travail sont réparties sur les cinq premiers
van de week. jours de la semaine.
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-7f3cfc57f909cb76c372e81e (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 4. § 1. In uitvoering van de bepalingen van artikel 2, kan de Art. 4. § 1er. En exécution des dispositions visées à l’article 2, la
arbeidsduur vastgesteld worden op 10 uren per dag. durée du travail par jour peut être fixée à 10 heures.
De regel, zoals vastgesteld in de 1ste alinea, doet geen afbreuk aan de La règle fixée à l’alinéa 1er ne porte pas préjudice au temps de
toepassing van de beschikbaarheidstrijd zoals vastgesteld door het disponibilité tel que défini par l’arrêté royal portant exécution de
koninklijk besluit ter uitvoering van artikel 19, lid 3, 2o van de l’article 19, alinéa 3, 2o de la loi sur le travail du 16 mars 1971 dans les
arbeidswet van 16 maart 1971 in de ondernemingen bedoeld in artikel entreprises visées à l’article 1er de cette convention collective de travail.
1 van deze collectieve arbeidsovereenkomst.
Wanneer een beroep gedaan wordt op de bepaling van artikel 3, § 1, Lorsqu’il est fait application de l’article 3, § 1er, l’intervalle de repos
is de rusttijd tussen twee prestaties ten minste 11 uren. entre deux présentations est de minimum 11 heures.
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-fe7a0fca80c7dcf63e80acee (context by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 2. Deze collectieve arbeidsovereenkomst heeft tot doel nieuwe Art. 2. La présente convention collective de travail a pour objet la
arbeidsregelingen in te voeren in de ondernemingen bedoeld in mise en œuvre de nouveaux régimes de travail dans les entreprises
```

### pc124-cao-2026-03-19-ready-mixed-amendment p-68f439d28bc7cbd10352b8cb (context by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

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

### pc124-cao-2026-03-19-ready-mixed-amendment p-fd76cd7cb0360c900aedb733 (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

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

### pc124-cao-2026-03-19-ready-mixed-amendment p-a8b019ec8bb31274bada1a60 (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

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

### pc124-cao-2026-03-19-ready-mixed-amendment p-aa493a0d36f8041619027106 (context by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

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

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-502f72b2177cc902cc147674 (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
§ 3. De rust moet ook in volledige dagen op andere ogenblikken dan § 3. Le repos doit aussi être octroyé sous forme de journées complètes
bedoeld in paragraaf 2 worden toegekend wanneer : à d’autres moments que ceux visés au paragraphe 2 dans les cas où :
— de interne limiet van 65 uren, bedoeld in artikel 26bis van de — la limite interne de 65 heures visée à l’article 26bis de la loi sur le
arbeidswet van 16 maart 1971, werd bereikt; travail du 16 mars 1971 est atteinte;
— de dagen of periodes die in paragrafen 1 en 2 worden bepaald, — les journées ou périodes déterminées par les paragraphes 1er et 2
onvoldoende zijn om het saldo van bijkomende uren weg te werken sont insuffisantes pour résorber le solde d’heures complémentaires
vóór het einde van de ononderbroken periode van 12 maanden, avant la fin de la période ininterrompue de 12 mois visée à
bedoeld in artikel 4, § 2. l’article 4, § 2.
54224 BELGISCH STAATSBLAD — 20.08.2010 − Ed. 3 — MONITEUR BELGE
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-207049a491c4d0ee30d27243 (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
§ 4. Boven een pot van 24 uren die onder de vorm van volledige § 4. Au-delà d’un pot de 24 heures à récupérer sous forme de journées
dagen moeten gerecupereerd worden, kan de in artikel 4, § 2 complètes, le respect de la durée hebdomadaire fixée à l’article 4, § 2
vastgestelde wekelijkse duur worden nageleefd door het invoeren van peut être réalisé par l’introduction d’horaires d’une durée inférieure à
uurrelingen van kortere duur dan in de artikel 3, § 2 van deze la durée fixée à l’article 3, § 2 de cette convention. Dans ce cas, la durée
overeenkomst voorgeschreven duur. In dat geval mag de minimale minimale de travail par jour ne peut être inférieure à 6 heures. La
dagelijkse arbeidsuur niet korter zijn dan 6 uur. De werkdag kan niet journée de travail ne peut pas être entrecoupée. Il est interdit d’avoir
onderbroken worden. Het is verboden om negatieve saldi te hebben. des soldes négatifs.
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-3b9debf016b10b94e07b14fe (context by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 4ter. Artikel 4bis doet geen afbreuk aan de toepassing van de Art. 4ter. L’article 4bis ne porte pas préjudice à l’application de la
regel van de interne grens van 130 uren, vastgesteld bij artikel 3 van de règle de la limite interne des 130 heures, déterminée par l’article 3 de la
collectieve arbeidsovereenkomst van 29 september 2005 ter uitvoering convention collective de travail du 29 septembre 2005 portant exécution
van artikel 26bis van de arbeidswet van 16 maart 1971.″. de l’article 26bis de la loi sur le travail du 16 mars 1971.″.
```

### fps-employment-posting-sheet-pc124-en p-d8d80f6cf587bdce99268966 (context by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 4bis. § 1. As a rule, the weekly working hours set by art. 4, §2, are observed by granting rest days.
```

### fps-employment-posting-sheet-pc124-en p-662cacc9c5b5b38d3436fcdb (cited by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
§ 4. On top of a pot of 24 hours to be recuperated in the form of full days, the weekly duration set in
```

### fps-employment-posting-sheet-pc124-en p-826a3ddff4badd39074a973e (cited by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
art. 4 § 2, may be observed by entering schedules of shorter duration than the duration prescribed in
the art.3 § 2 of this agreement. In this case, the minimum daily working hours may not be less than 6
hours. The working day cannot be interrupted. A negative balance shall not be tolerated.
```

### fps-employment-posting-sheet-pc124-en p-b0e705ea26b68bb4922309fc (context by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 4ter. Art.4bis does not affect the application of the rule of the inner limit of 130 hours established
by art. 3 of the CLA of 29 September 2005 implementing art.26bis of the Labour Act of 16 March
1971.
```

### fps-employment-posting-sheet-pc124-fr p-ad89dc7cf6123530493c5567 (context by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 4bis. § 1er. En règle, le respect de la durée hebdomadaire fixée à l'article 4, § 2 est réalisé par
l'octroi de jours de repos.
```

### fps-employment-posting-sheet-pc124-fr p-51bf59dda4d2799b79e95c31 (cited by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
§ 4. Au-delà d'un pot de 24 heures à récupérer sous forme de journées complètes, le respect de la
durée hebdomadaire fixée à l'article 4, § 2 peut être réalisé par l'introduction d'horaires d'une durée
inférieure à la durée fixée à l'article 3, § 2 de cette convention. Dans ce cas, la durée minimale de
travail par jour ne peut être inférieure à 6 heures. La journée de travail ne peut pas être entrecoupée. Il
est interdit d'avoir des soldes négatifs.
```

### fps-employment-posting-sheet-pc124-fr p-82bec81c5947adebbe0506d3 (context by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 4ter. L'article 4bis ne porte pas préjudice à l'application de la règle de la limite interne des 130
heures, déterminée par l'article 3 de la CCT du 29 septembre 2005 portant exécution de l'article 26bis
de la loi sur le travail du 16 mars 1971."
CP 124 23
Dernière adaptation: 13/10/2026
```

### fps-employment-posting-sheet-pc124-en p-67c76f2de85f22a2a95fbd7d (cited by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 5. The overtime allowance is due when working hours exceed 10 hours per day or 1,752 hours
during the period fixed art.4 § 2.
2.2.8.3 Wage Supplement
```

### fps-employment-posting-sheet-pc124-en p-5888d9675434a7b370962362 (context by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 10. A wage supplement of 10% calculated on the scaled hourly wage is awarded for work
performed before 7 a.m. and after 7 p.m.
A wage supplement of 25% is granted for the performances rendered after 10 p.m. and before 6 a.m..
This supplement cannot be combined with a wage supplement as provided in the preceding
paragraph.
2.2.8.4 Meal allowance
Amended by the CLA of 19 March 2026 (199091) (The binding force has been requested.)
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-b5ce04b79083f3ce32b9bb53 (cited by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
§ 2. De gemiddelde wekelijkse arbeidsduur berekend op jaarbasis § 2. La durée hebdomadaire moyenne du travail, calculée sur une
gaande van 1 april tot 31 maart van het daaropvolgend jaar kan de 40 période d’un an débutant le 1er avril et se terminant le 31 mars de
uren niet overschrijden. l’année suivante, ne peut excéder 40 heures.
Voor zover de door artikel 4bis vastgelegde voorwaarden worden Pour autant que les conditions fixées par l’article 4bis soient
gerespecteerd, geschiedt het naleven van de wekelijkse arbeidsduur respectées, le respect de la durée hebdomadaire s’opère par l’octroi de
door de toekenning van betaalde volledige rustdagen en/of door het jours complets de repos rémunérés et/ou par l’introduction d’horaires
invoeren van uurregelingen met een duur die korter is dan de in alinea de travail d’une durée inférieure à la durée hebdomadaire fixée à
1 van deze paragraaf vastgestelde wekelijkse duur. l’alinéa 1er de ce paragraphe.
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-66010546c6e6480ad1d6cd0b (cited by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 4bis. § 1. In de regel wordt de door artikel 4, § 2, vastgestelde Art. 4bis. § 1er. En règle, le respect de la durée hebdomadaire fixée à
wekelijkse arbeidsduur door de toekenning van rustdagen nageleegd. l’article 4, § 2 est réalisé par l’octroi de jours de repos. Ce repos
De inhaalrust moet samenvallen met een dag waarop de arbeider compensatoire doit coïncider avec un jour durant lequel l’ouvrier aurait
normaal zou hebben gewerkt indien deze arbeider geen inhaalrust had normalement travaillé si cet ouvrier n’avait pas bénéficié du repos
genomen. compensatoire.
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-32af23e4046d664e29b8d8b3 (cited by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
§ 2. De compensatie gebeurt naar rato van één rustdag per 8 § 2. La compensation s’opère à raison d’un jour de repos par tranche
gepresteerde bijkomende uren. de 8 heures complémentaires prestées.
Zij moet aan de arbeiders worden toegekend tijdens de ononderbro- Elle doit être octroyée aux ouvriers durant la période ininterrompue
ken periode van 12 maanden, bedoeld in artikel 4, § 2 zodra : de 12 mois visée à l’article 4, § 2 dès que survient :
— één of meerdere dagen slecht weer voorkomen die, indien er geen — une ou plusieurs journées d’intempéries qui, à défaut de repos,
rustdagen waren geweest, de tijdelijke werkloosheid van deze arbei- auraient justifié la mise en chômage temporaire de ces ouvriers;
ders zouden gerechtvaardigd hebben;
— zich een periode van gebrek aan werk aandient die, indien er geen — une période de manque de travail pour causes économiques qui,
rustdagen waren geweest, de tijdelijke werkloosheid van deze arbei- à défaut de repos, aurait justifié la mise en chômage temporaire de ces
ders zou gerechtvaardigd hebben. ouvriers.
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-4d5c8eba83559f29ccd78abc (context by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 7. § 1. Deze collectieve arbeidsovereenkomst heeft een directe Art. 7. § 1er. La présente convention collective de travail a un effet
uitwerking in de ondernemingen bedoeld in artikel 1. direct dans les entreprises visées à l’article 1er.
35498 BELGISCH STAATSBLAD — 03.07.2008 − Ed. 4 — MONITEUR BELGE
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-af79276fca6ec5c6abe54c5a (cited by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
§ 2. De werkgever overhandigt aan de syndicale afvaardiging de § 2. Lorsqu’il y a une délégation syndicale dans l’entreprise,
tekst van deze collectieve arbeidsovereenkomst en informeert vooraf- l’employeur remet le texte de la présente convention collective de
gaandelijk de leden van de syndicale afvaardiging over de invoering travail et informe les membres de la délégation syndicale préalablement
van de nieuwe arbeidsuurroosters. De leden van de syndicale afvaar- à l’introduction des nouveaux horaires de travail. Les membres de la
diging tekenen een ontvangstbewijs en overhandigen dit aan de délégation syndicale signent un accusé de réception et le remettent à
werkgever. l’employeur.
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-6a5a2f9f8b0ea80540768c2e (cited by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
§ 3. Bij ontstentenis van een syndicale afvaardiging in de onderne- § 3. Lorsqu’il n’y a pas de délégation syndicale dans l’entreprise,
ming, informeert de werkgever de arbeiders. Deze informatie gaat de l’employeur procède à une information de ses travailleurs. Cette
invoering van de nieuwe arbeidsuurroosters vooraf, via een aanplak- information a lieu préalablement à l’introduction des nouveaux
king van een bericht in de lokalen van de onderneming met de tekst horaires de travail par affichage d’un avis et du texte de la présente
van deze collectieve arbeidsovereenkomst. De arbeiders van de onder- convention collective de travail dans les locaux de l’entreprise. Les
neming tekenen een ontvangstbewijs. Dit ontvangstbewijs kan de vorm travailleurs de l’entreprise signent un accusé de réception. Cet accusé
aannemen van een lijst met de naam van de arbeider, gevolgd door zijn de réception peut prendre la forme d’une liste reprenant le nom du
handtekening. travailleur et sa signature.
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-e20d759a4ea58abe5f765a46 (cited by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
§ 4. Na de voorafgaandelijke informatie, informeren de ondernemin- § 4. Au terme de la période d’information préalable, les entreprises
gen bedoeld in artikel 1 de voorzitter van het Paritair Comité voor het visées à l’article 1er informent par courrier le président de la Commis-
bouwbedrijf over de toepassing van deze collectieve arbeidsovereen- sion paritaire de la construction de l’application de la présente
komst. Een kopie van het ontvangstbewijs wordt bij deze informatie convention collective de travail dans l’entreprise. Une copie de l’accusé
gevoegd. de réception est jointe en annexe au courrier.
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-bfed1ca2fe44426c717d0937 (cited by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 8. De arbeidsuurroosters opgesteld overeenkomstig de bepalin- Art. 8. Les horaires de travail établis en application des dispositions
gen van hoofdstuk II van deze collectieve arbeidsovereenkomst, du chapitre II de la présente convention collective de travail sont
worden aangeplakt in de onderneming en maken integrerend deel uit affichés dans l’entreprise et font partie intégrante du règlement de
van het arbeidsreglement vanaf de verzending aan de voorzitter van travail dès l’envoi du courrier visé à l’article 7, § 4, au président de la
het Paritair Comité voor het bouwbedrijf van de informatie bedoeld in Commission paritaire de la construction.
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-78732f57abcfe695be19e42f (context by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
artikel 7, § 4.
```

