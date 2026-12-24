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
  "seconds": 17.1,
  "detail": "run by the remote factory executor at 606717b61716be963bbdce00ee953b55e0d2a2d8"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 8.5,
  "detail": "run by the remote factory executor at 606717b61716be963bbdce00ee953b55e0d2a2d8"
 }
]
```

## lk-49b2896c-7f49-4c48-bef4-d61bb7fe8ea1

- inputSha256: `297fa90b8ea1732dd6522b0bf6beaf07d1a32bfe390c9cfcca3b4ecbbf11ee69`
- dependencyDigests: `{}`
- passages: arei-amendment-royal-decree-2026-07-20/p-e13d9cb3a07979bae0b41847 (context), arei-amendment-royal-decree-2026-07-20/p-871f20b189d407abda5374df (cited), arei-amendment-royal-decree-2026-07-20/p-9e962b10a4ccd34d25c23d69 (context), arei-amendment-royal-decree-2026-07-20/p-c6150b9715ee7f61d4ea7bac (context), arei-amendment-royal-decree-2026-07-20/p-023941382c71827971e97f83 (cited), arei-amendment-royal-decree-2026-07-20/p-43a419b99cb925f7dee013ed (context)

```json
{"schemaVersion":"1.1.0","id":"lk-49b2896c-7f49-4c48-bef4-d61bb7fe8ea1","kind":"amendment","title":"AREI Book 3 revisions to metal support provisions and table references","jurisdiction":"BE","regulatoryIds":["REG-36746b90-b0ee-4a77-aa2a-efbe3ec886d7"],"evidence":[{"id":"e1","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-871f20b189d407abda5374df","quote":"de titel van het punt d.7.1. wordt opgeheven;"},{"id":"e2","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-871f20b189d407abda5374df","quote":"Met uitzondering van hoogspanningslijnen van 2e categorie met vakwerkpylonen (zie punt 2. hierna) zijn de volgende voorschriften van toepassing.\" vervangen door de woorden \"De volgende voorschriften zijn van toepassing:"},{"id":"e3","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-871f20b189d407abda5374df","quote":"de tabel 7.10 vernummerd en wordt tabel 7.9.;"},{"id":"e4","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-023941382c71827971e97f83","quote":"De voorschriften hieronder vermeldt in de punten d.1. tot en met d.10. zijn van toepassing op steunen van luchtlijnen op laagspanning en van hoogspanningsluchtlijnen van de 1e categorie."},{"id":"e5","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-871f20b189d407abda5374df","quote":"Voor de met enkelvoudige afschuiving belaste bouten worden de hierboven voorgeschreven grenswaarden voor de gemiddelde druk op het diametrale contactoppervlak met 1/5 verminderd."}],"actor":{"text":"Technical provisions for overhead line supports in subsection 7.1.6.3(d.7).","evidenceIds":["e1"]},"action":{"text":"Article 25 removes the former d.7.1 title, replaces its introductory exception wording, renumbers table 7.10 to 7.9 and revises specified calculations and wording.","evidenceIds":["e1","e2","e3","e4","e5"]},"limitations":["Research package rq-edaf4f19e610056a7f5a14b304891048; Royal Decree of 20 July 2026, NUMAC 2026005788. Book 3 chapter 7.1 concerns electricity transmission and distribution installations; not general building wiring. Independent verification required.","Article 25 contains further detailed substitutions and a repeal of d.7.2; this proposition records the selected structural amendments, not complete engineering requirements. Read the full article, following passage and consolidated tables. Article 17 supplies the overarching scope.","No executable rule. Empty collections do not imply absence. Commencement must be verified against article 36 and authentic publication."]}
```

## lk-6733a4fd-805b-458e-82de-a9de4349f4d0

- inputSha256: `b778ed79991a4b647816b98d834cb7309206ca97a18971fd889554100915b83b`
- dependencyDigests: `{}`
- passages: arei-amendment-royal-decree-2026-07-20/p-7424b8cb0225f1f5d562c4dd (context), arei-amendment-royal-decree-2026-07-20/p-b6db403200fb7de955e2c989 (cited), arei-amendment-royal-decree-2026-07-20/p-7da455f2ad6172d83b58a7a5 (context), arei-amendment-royal-decree-2026-07-20/p-c6150b9715ee7f61d4ea7bac (context), arei-amendment-royal-decree-2026-07-20/p-023941382c71827971e97f83 (cited), arei-amendment-royal-decree-2026-07-20/p-43a419b99cb925f7dee013ed (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6733a4fd-805b-458e-82de-a9de4349f4d0","kind":"amendment","title":"AREI Book 3 amendment of overturning-moment criterion","jurisdiction":"BE","regulatoryIds":["REG-36746b90-b0ee-4a77-aa2a-efbe3ec886d7"],"evidence":[{"id":"e1","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-b6db403200fb7de955e2c989","quote":"In de veronderstelling van het grootste kipmoment is hij ten minste gelijk aan 1,25 wanneer de windbelasting berekend is voor zijn normale maximumkracht of zijn herleide kracht."},{"id":"e2","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-023941382c71827971e97f83","quote":"De voorschriften hieronder vermeldt in de punten d.1. tot en met d.10. zijn van toepassing op steunen van luchtlijnen op laagspanning en van hoogspanningsluchtlijnen van de 1e categorie."}],"actor":{"text":"Technical stability provisions for overhead line supports in subsection 7.1.6.3(d.10).","evidenceIds":["e1"]},"action":{"text":"Article 28 replaces the fourth paragraph with the stated minimum criterion for the greatest overturning moment when wind load is calculated for normal maximum or reduced force.","evidenceIds":["e1","e2"]},"quantities":[{"text":"The replacement paragraph specifies a minimum of 1.25 under its stated conditions.","evidenceIds":["e1"]}],"limitations":["Research package rq-edaf4f19e610056a7f5a14b304891048; Royal Decree of 20 July 2026, NUMAC 2026005788. Book 3 chapter 7.1 concerns electricity transmission and distribution installations; not general building wiring. Independent verification required.","The pronoun hij refers to a quantity defined by the surrounding consolidated text; its exact definition and calculation must be verified before interpretation. This is not a standalone calculation.","No executable rule. Empty collections do not imply absence. Commencement must be verified against article 36 and authentic publication."]}
```

## lk-8c821449-f71c-44d4-b0aa-727d30648191

- inputSha256: `38fdef5820fcc64a1382077c10a2aa1eb6d13f78fe338d1fdd7102ca82ebe6b2`
- dependencyDigests: `{}`
- passages: arei-amendment-royal-decree-2026-07-20/p-46b69ed35f3fd23eb415bbcd (context), arei-amendment-royal-decree-2026-07-20/p-8c15d628bfbb8220527bb507 (cited), arei-amendment-royal-decree-2026-07-20/p-a1f695b402d74d2c96e1d23d (cited), arei-amendment-royal-decree-2026-07-20/p-8e019539eb8b91450c2e7f71 (context), arei-amendment-royal-decree-2026-07-20/p-834d3f92542077d599b40ae9 (cited), arei-amendment-royal-decree-2026-07-20/p-9c9f2b7ae1f4afcfd96acb31 (cited), arei-amendment-royal-decree-2026-07-20/p-28d3f08b96956e202ffe98f2 (cited), arei-amendment-royal-decree-2026-07-20/p-19b7ee91aab76e3576f0d868 (cited), arei-amendment-royal-decree-2026-07-20/p-0d5d5786b08e3c2e47d537b9 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8c821449-f71c-44d4-b0aa-727d30648191","kind":"amendment","title":"AREI Book 3 Dutch wording substitutions in articles 2–8","jurisdiction":"BE","regulatoryIds":["REG-36746b90-b0ee-4a77-aa2a-efbe3ec886d7"],"evidence":[{"id":"e1","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-8c15d628bfbb8220527bb507","quote":"worden de woorden \"moet elektrisch en mechanisch verzekerd worden\" vervangen door de woorden \"wordt elektrisch en mechanisch verzekerd\";"},{"id":"e2","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-8c15d628bfbb8220527bb507","quote":"2� in de Nederlandse tekst, tweede alinea, worden de woorden \"moet verwezenlijkt worden\" vervangen door de woorden \"wordt verwezenlijkt\";\n3� in de Nederlandse tekst, derde alinea, worden de woorden \"moet verwezenlijkt worden\" vervangen door de woorden \"wordt verwezenlijkt\"."},{"id":"e3","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-a1f695b402d74d2c96e1d23d","quote":"de woorden \"moeten deze kabels tegen mechanische inwerkingen beschermd worden\" vervangen door de woorden \"worden deze kabels tegen mechanische inwerking beschermd\"."},{"id":"e4","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-834d3f92542077d599b40ae9","quote":"de woorden \"moet op 4 m gebracht worden\" vervangen door de woorden \"wordt op 4 m gebracht\"."},{"id":"e5","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-9c9f2b7ae1f4afcfd96acb31","quote":"de woorden \"moeten ge�soleerd worden\" vervangen door de woorden \"worden ge�soleerd\"."},{"id":"e6","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-28d3f08b96956e202ffe98f2","quote":"de woorden \"moet verwezenlijkt worden\" vervangen door de woorden \"wordt verwezenlijkt\"."},{"id":"e7","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-19b7ee91aab76e3576f0d868","quote":"de woorden \"moeten uitgevoerd worden\" vervangen door de woorden \"worden uitgevoerd\"."}],"actor":{"text":"AREI Book 3 chapter 7.1 provisions for electricity transmission and distribution installations.","evidenceIds":["e1"]},"action":{"text":"Articles 2, 3 and 5–8 replace specified Dutch modal wording in subsections 7.1.3.1, 7.1.3.3(b), 7.1.3.6(c.2), 7.1.4.2, 7.1.5.1 and 7.1.5.2. The amendment retains the stated four-metre value in article 5; no independent new technical duty is inferred.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"limitations":["Research package rq-edaf4f19e610056a7f5a14b304891048; Royal Decree of 20 July 2026, NUMAC 2026005788. General commencement discrepancy remains unresolved. Consult article 36 and authentic publication.","The four-metre reference and insulation wording are not standalone specifications. Determine the subject, scope and conditions from the consolidated text. The archived extractor replaces some legacy characters with U+FFFD.","Exact quotations from the successful structured-document artifact. Independent review required. No executable rule; empty collections do not imply absence."]}
```

## lk-90619c70-a9c9-454c-afb2-0fc26dcd3739

- inputSha256: `facfe4f89fefc4ec81924873d946078d3646c9721563e59b97e73b91e7cb8f05`
- dependencyDigests: `{}`
- passages: arei-amendment-royal-decree-2026-07-20/p-8561c9d579ec47e868d24e1e (context), arei-amendment-royal-decree-2026-07-20/p-1733c44866731c63e4306ee3 (cited), arei-amendment-royal-decree-2026-07-20/p-e13d9cb3a07979bae0b41847 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-90619c70-a9c9-454c-afb2-0fc26dcd3739","kind":"amendment","title":"AREI Book 3 aerodynamic coefficient and associated table amendments","jurisdiction":"BE","regulatoryIds":["REG-36746b90-b0ee-4a77-aa2a-efbe3ec886d7"],"evidence":[{"id":"e1","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-1733c44866731c63e4306ee3","quote":"- actieve geleiders, waakdraden en aardgeleiders:\nde waarde van de aerodynamische co�ffici�nt bedraagt 1,45."},{"id":"e2","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-1733c44866731c63e4306ee3","quote":"het tweede streepje en de tabel 7.6. worden opgeheven;"},{"id":"e3","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-1733c44866731c63e4306ee3","quote":"de tabel 7.7. wordt vernummerd en wordt de tabel 7.6.;"},{"id":"e4","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-1733c44866731c63e4306ee3","quote":"de tabel 7.8. wordt vernummerd en wordt de tabel 7.7."}],"actor":{"text":"Design documentation for active conductors, guard wires and earth conductors in the scope of subsection 7.1.6.3(d.5).","evidenceIds":["e1"]},"action":{"text":"Article 23 replaces the first dash, repeals the second dash and table 7.6, and renumbers tables 7.7 and 7.8.","evidenceIds":["e1","e2","e3","e4"]},"quantities":[{"text":"The replacement text specifies an aerodynamic coefficient of 1.45 for the listed conductors.","evidenceIds":["e1"]}],"limitations":["Research package rq-edaf4f19e610056a7f5a14b304891048; Royal Decree of 20 July 2026, NUMAC 2026005788. Book 3 chapter 7.1 concerns electricity transmission and distribution installations; not general building wiring. Independent verification required.","This is a research reading of a specific technical clause, not a standalone calculation or permission to apply the coefficient to unrelated structures. The extracted quotation contains U+FFFD for legacy-encoded characters; verify the original.","No executable rule. Empty collections do not imply absence. Commencement must be verified against article 36 and authentic publication."]}
```

## lk-bdd58f43-6933-4f82-b34f-4157b575d534

- inputSha256: `33c6be93f47473ca5adf3a1852fd73da0d29ee24d900fb5a3324fcdd4c10f6b9`
- dependencyDigests: `{}`
- passages: arei-amendment-royal-decree-2026-07-20/p-0d5d5786b08e3c2e47d537b9 (context), arei-amendment-royal-decree-2026-07-20/p-b81f09fbddd13f13007c5fec (cited), arei-amendment-royal-decree-2026-07-20/p-8889de344c86fd742ed3eb6e (cited), arei-amendment-royal-decree-2026-07-20/p-e19af7943fe17db537b3a3f9 (cited), arei-amendment-royal-decree-2026-07-20/p-470e57b5780cfbd7ba7b882c (cited), arei-amendment-royal-decree-2026-07-20/p-4dca679c7803382e7a285ffb (context), arei-amendment-royal-decree-2026-07-20/p-bb300560ccaee39c4be39b42 (cited), arei-amendment-royal-decree-2026-07-20/p-c6150b9715ee7f61d4ea7bac (context), arei-amendment-royal-decree-2026-07-20/p-023941382c71827971e97f83 (context), arei-amendment-royal-decree-2026-07-20/p-43a419b99cb925f7dee013ed (cited), arei-amendment-royal-decree-2026-07-20/p-5cca744d5272151192c9abab (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bdd58f43-6933-4f82-b34f-4157b575d534","kind":"amendment","title":"AREI Book 3 Dutch wording substitutions in articles 10–18","jurisdiction":"BE","regulatoryIds":["REG-36746b90-b0ee-4a77-aa2a-efbe3ec886d7"],"evidence":[{"id":"e1","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-b81f09fbddd13f13007c5fec","quote":"de woorden \"moeten samengesteld zijn\" vervangen door de woorden \"zijn samengesteld\"."},{"id":"e2","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-8889de344c86fd742ed3eb6e","quote":"de woorden \"moet geen enkele controle op hun weerstand uitgevoerd worden\" vervangen door de woorden \"wordt geen enkele controle op hun weerstand uitgevoerd\" en worden de woorden \"moet de maximum toegelaten belasting berekend worden\" vervangen door de woorden \"wordt de maximum toegelaten belasting berekend\"."},{"id":"e3","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-e19af7943fe17db537b3a3f9","quote":"de woorden \"moeten de bevestigingsstukken van de geleiders aan de isolatoren het verschuiven verhinderen\" vervangen door de woorden \"verhinderen de bevestigingsstukken van de geleiders aan de isolatoren het verschuiven\"."},{"id":"e4","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-470e57b5780cfbd7ba7b882c","quote":"de woorden \"moeten beschermd zijn\" vervangen door de woorden \"zijn beschermd\" en worden de woorden \"moet verzekerd zijn\" vervangen door de woorden \"is verzekerd\"."},{"id":"e5","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-bb300560ccaee39c4be39b42","quote":"de woorden \"De tuikabels moeten geaard zijn\" vervangen door de woorden \"De tuikabels zijn geaard\"."},{"id":"e6","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-43a419b99cb925f7dee013ed","quote":"de woorden \"moeten berekend worden\" vervangen door de woorden \"worden berekend\"."}],"actor":{"text":"AREI Book 3 chapter 7.1 provisions for electricity transmission and distribution installations.","evidenceIds":["e1"]},"action":{"text":"Articles 10–13, 15 and 18 replace specified Dutch wording relating to composition, resistance checks and maximum load, conductor attachment, protection, guy-wire earthing and calculation. These are textual amendments to existing provisions, not blanket exemptions from testing or protection.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"limitations":["Research package rq-edaf4f19e610056a7f5a14b304891048; Royal Decree of 20 July 2026, NUMAC 2026005788. General commencement discrepancy remains unresolved. Consult article 36 and authentic publication.","The referenced subsections and the scope rule in article 17 must be read in full. No inference that removing modal verbs removes safety obligations.","Exact quotations from the successful structured-document artifact. Independent review required. No executable rule; empty collections do not imply absence."]}
```

## lk-c820c7bc-dce2-48f5-8ee3-1d3ac255ed67

- inputSha256: `99491c4c2438d56992d1441ee681ccbccb3b30bf285a92decfa6c89caee85da3`
- dependencyDigests: `{}`
- passages: arei-amendment-royal-decree-2026-07-20/p-2524cd2f109f4b3b3c2a05a5 (context), arei-amendment-royal-decree-2026-07-20/p-8561c9d579ec47e868d24e1e (cited), arei-amendment-royal-decree-2026-07-20/p-1733c44866731c63e4306ee3 (context), arei-amendment-royal-decree-2026-07-20/p-7d92c2a690729fd2be794ea1 (context), arei-amendment-royal-decree-2026-07-20/p-7424b8cb0225f1f5d562c4dd (cited), arei-amendment-royal-decree-2026-07-20/p-b6db403200fb7de955e2c989 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c820c7bc-dce2-48f5-8ee3-1d3ac255ed67","kind":"amendment","title":"AREI Book 3 Dutch wording substitutions in articles 22 and 27","jurisdiction":"BE","regulatoryIds":["REG-36746b90-b0ee-4a77-aa2a-efbe3ec886d7"],"evidence":[{"id":"e1","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-8561c9d579ec47e868d24e1e","quote":"de woorden \"moet de in aanmerking te nemen effectieve dynamische druk gelijk genomen worden aan 0,25 qb\" vervangen door de woorden \"wordt de in aanmerking te nemen effectieve dynamische druk gelijk genomen aan 0,25 qb\"."},{"id":"e2","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-7424b8cb0225f1f5d562c4dd","quote":"de woorden \"Houten palen moeten voldoen aan\" vervangen door de woorden \"Houten palen voldoen aan\" en worden de woorden \"moeten houten palen berekend worden\" vervangen door de woorden \"worden houten palen berekend\"."}],"actor":{"text":"AREI Book 3 chapter 7.1 provisions for electricity transmission and distribution installations.","evidenceIds":["e1"]},"action":{"text":"Articles 22 and 27 revise the Dutch wording of the effective dynamic pressure clause and wooden-pole clauses; article 22 retains the value 0.25 qb.","evidenceIds":["e1","e2"]},"limitations":["Research package rq-edaf4f19e610056a7f5a14b304891048; Royal Decree of 20 July 2026, NUMAC 2026005788. General commencement discrepancy remains unresolved. Consult article 36 and authentic publication.","The amendments do not provide the definition of qb or a complete design method. Read consolidated d.4 and d.9 and article 17; no engineering calculation is authorised.","Exact quotations from the successful structured-document artifact. Independent review required. No executable rule; empty collections do not imply absence."]}
```

## lk-ec1d2af8-7452-42e5-bf1f-c91f7b26435f

- inputSha256: `b437b990856961cc2dc13aecab540e930b9906f164ad60835eaeff8b164bcc2b`
- dependencyDigests: `{}`
- passages: arei-amendment-royal-decree-2026-07-20/p-9e962b10a4ccd34d25c23d69 (context), arei-amendment-royal-decree-2026-07-20/p-7d92c2a690729fd2be794ea1 (cited), arei-amendment-royal-decree-2026-07-20/p-7424b8cb0225f1f5d562c4dd (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ec1d2af8-7452-42e5-bf1f-c91f7b26435f","kind":"amendment","title":"AREI Book 3 restructuring of subsection 7.1.6.3(d.8)","jurisdiction":"BE","regulatoryIds":["REG-36746b90-b0ee-4a77-aa2a-efbe3ec886d7"],"evidence":[{"id":"e1","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-7d92c2a690729fd2be794ea1","quote":"de titel van het punt 8.1. wordt opgeheven;"},{"id":"e2","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-7d92c2a690729fd2be794ea1","quote":"in de Nederlandse tekst van het vroegere punt d.8.1 wordt het woord \"moeten\" opgeheven;"},{"id":"e3","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-7d92c2a690729fd2be794ea1","quote":"het punt d.8.2. wordt opgeheven."}],"actor":{"text":"Subsection 7.1.6.3(d.8) in Book 3.","evidenceIds":["e1"]},"action":{"text":"Article 26 removes the title of point 8.1, deletes the word moeten in the former Dutch d.8.1 text and repeals d.8.2.","evidenceIds":["e1","e2","e3"]},"limitations":["Research package rq-edaf4f19e610056a7f5a14b304891048; Royal Decree of 20 July 2026, NUMAC 2026005788. Book 3 chapter 7.1 concerns electricity transmission and distribution installations; not general building wiring. Independent verification required.","Do not infer that the entire d.8 obligation is repealed. Compare the consolidated subsection and article 17 before use.","No executable rule. Empty collections do not imply absence. Commencement must be verified against article 36 and authentic publication."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### arei-amendment-royal-decree-2026-07-20 p-e13d9cb3a07979bae0b41847 (context by lk-49b2896c-7f49-4c48-bef4-d61bb7fe8ea1, lk-90619c70-a9c9-454c-afb2-0fc26dcd3739)

```text
Art. 24. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.6., onderafdeling 7.1.6.3., punt d.6., van hetzelfde besluit, worden de volgende wijzigingen aangebracht:
1° in de eerste alinea worden de woorden "tabel 7.9." vervangen door de woorden "tabel 7.8.";
2° de tabel 7.9. wordt vernummerd en wordt de tabel 7.8.;
3° de tweede alinea wordt opgeheven.
```

### arei-amendment-royal-decree-2026-07-20 p-871f20b189d407abda5374df (cited by lk-49b2896c-7f49-4c48-bef4-d61bb7fe8ea1)

```text
Art. 25. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.6., onderafdeling 7.1.6.3., punt d.7., van hetzelfde besluit, worden de volgende wijzigingen aangebracht:
1° de titel van het punt d.7.1. wordt opgeheven;
2° in het vroegere punt d.7.1., worden de woorden "Met uitzondering van hoogspanningslijnen van 2e categorie met vakwerkpylonen (zie punt 2. hierna) zijn de volgende voorschriften van toepassing." vervangen door de woorden "De volgende voorschriften zijn van toepassing:";
3° in de Nederlandse tekst van het vroegere punt d.7.1., eerste streepje, worden de woorden "moeten de " netto " doorsneden beschouwd worden" vervangen door de woorden "worden de " netto " doorsneden beschouwd";
4° in de Nederlandse tekst van het vroegere punt d.7.1., tweede streepje, eerste alinea, worden de woorden "moeten zodanig berekend worden" vervangen door de woorden "worden zodanig berekend";
5° in het vroegere punt d.7.1., tweede streepje, tweede alinea, worden de woorden "tabel 7.10." vervangen door de woorden "tabel 7.9.";
6° in het vroegere punt d.7.1., tweede streepje, wordt de tabel 7.10 vernummerd en wordt tabel 7.9.;
7° in de Nederlandse tekst van het vroegere punt d.7.1., tweede streepje, derde alinea, worden de woorden "De herleide doorsnede moet voor de meest ongunstige slankheid berekend worden." vervangen door de woorden "De herleide doorsnede wordt voor de meest ongunstige slankheid berekend.";
8° in de Nederlandse tekst van het vroegere punt d.7.1., derde streepje, eerste alinea, worden de woorden "moet de herleidingsfactor van het gehele stuk bepaald worden" vervangen door de woorden "wordt de herleidingsfactor van het gehele stuk bepaald";
9° in het vroegere punt d.7.1., derde streepje, eerste alinea, worden de woorden "tabel 7.10." vervangen door de woorden "tabel 7.9.";
10° in de Nederlandse tekst van het vroegere punt d.7.1., derde streepje, tweede alinea, worden de woorden "moet bepaald worden" vervangen door de woorden "wordt bepaald";
11° in de Nederlandse tekst van het vroegere punt d.7.1., derde streepje, derde alinea, worden de woorden "moet enkel de vermindering van het geheel in aanmerking genomen worden" vervangen door de woorden "wordt enkel de vermindering van het geheel in aanmerking genomen";
12° in de Nederlandse tekst van het vroegere punt d.7.1. vierde streepje, eerste alinea, worden de woorden "moet de in aanmerking te nemen traagheidsstraal voor de berekening van de herleide doorsnede gelijk zijn aan de minimale traagheidsstraal." vervangen door de woorden "is de in aanmerking te nemen traagheidsstraal voor de berekening van de herleide doorsnede gelijk aan de minimale traagheidsstraal.";
13° in de Nederlandse tekst van het vroegere punt d.7.1., vierde streepje, derde alinea, worden de woorden "in welk geval 8/10 van deze lengte moet genomen worden." vervangen door de woorden "in welk geval 8/10 van deze lengte wordt genomen.";
14° in de Nederlandse tekst van het vroegere punt d.7.1., vijfde streepje, wordt de eerste alinea vervangen als volgt:
"Wanneer een stuk tegelijkertijd gedrukt en gebogen is, worden de spanningen met gelijk teken voortkomende uit beide krachten samengesteld. De drukspanning wordt daarbij berekend op de herleide doorsnede overeenstemmend met het meest waarschijnlijke knikvlak en de buigspanning wordt verhoogd om rekening te houden met de weerstand tegen zijdelingse knik van de op druk belaste hoekstijl.";
15° in de Nederlandse tekst van het vroegere punt d.7.1., vijfde streepje, tweede alinea, worden de woorden "moet gelijk genomen worden aan:" vervangen door de woorden "wordt gelijk genomen aan:";
16° in de Nederlandse tekst van het vroegere punt d.7.1., zesde streepje, wordt de derde alinea vervangen als volgt:
"Voor de met enkelvoudige afschuiving belaste bouten worden de hierboven voorgeschreven grenswaarden voor de gemiddelde druk op het diametrale contactoppervlak met 1/5 verminderd.";
17° in de Nederlandse tekst van het vroegere punt d.7.1., zevende streepje, worden de woorden "Gelaste verbindingen moeten, voor de hoogste kracht waaraan zij worden onderworpen, een veiligheidscoëfficiënt hebben" vervangen door de woorden "Gelaste verbindingen hebben, voor de hoogste kracht waaraan zij worden onderworpen, een veiligheidscoëfficiënt";
```

### arei-amendment-royal-decree-2026-07-20 p-9e962b10a4ccd34d25c23d69 (context by lk-49b2896c-7f49-4c48-bef4-d61bb7fe8ea1, lk-ec1d2af8-7452-42e5-bf1f-c91f7b26435f)

```text
18° het punt d.7.2. wordt opgeheven.
```

### arei-amendment-royal-decree-2026-07-20 p-c6150b9715ee7f61d4ea7bac (context by lk-49b2896c-7f49-4c48-bef4-d61bb7fe8ea1, lk-6733a4fd-805b-458e-82de-a9de4349f4d0, lk-bdd58f43-6933-4f82-b34f-4157b575d534)

```text
Art. 16. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.6., onderafdeling 7.1.6.3., van hetzelfde besluit, wordt het punt c.3. aangevuld met een derde streepje, luidende:
"- bij gebruik van tijdelijke hoogspanningsluchtlijnen.".
```

### arei-amendment-royal-decree-2026-07-20 p-023941382c71827971e97f83 (cited by lk-49b2896c-7f49-4c48-bef4-d61bb7fe8ea1, lk-6733a4fd-805b-458e-82de-a9de4349f4d0, lk-bdd58f43-6933-4f82-b34f-4157b575d534)

```text
Art. 17. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.6., onderafdeling 7.1.6.3., van hetzelfde besluit, worden vóór het punt d.1. drie alinea's ingevoegd, luidende:
"De voorschriften hieronder vermeldt in de punten d.1. tot en met d.10. zijn van toepassing op steunen van luchtlijnen op laagspanning en van hoogspanningsluchtlijnen van de 1e categorie.
De nieuwe steunen en aanpassingen van bestaande steunen van hoogspanningsluchtlijnen van de 2e categorie worden uitgevoerd volgens de regels van goed vakmanschap wat betreft hun mechanische stabiliteit.
In afwijking van het voorgaande alinea is het toegestaan om voor de bestaande steunen van hoogspanningsluchtlijnen van de 2e categorie te voldoen aan de regels van goed vakmanschap van toepassing op het ogenblik van hun installatie wat betreft hun mechanische stabiliteit.".
```

### arei-amendment-royal-decree-2026-07-20 p-43a419b99cb925f7dee013ed (cited by lk-49b2896c-7f49-4c48-bef4-d61bb7fe8ea1, lk-6733a4fd-805b-458e-82de-a9de4349f4d0, lk-bdd58f43-6933-4f82-b34f-4157b575d534)

```text
Art. 18. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.6., onderafdeling 7.1.6.3., punt d.1., eerste alinea, van hetzelfde besluit, worden in de Nederlandse tekst de woorden "moeten berekend worden" vervangen door de woorden "worden berekend".
```

### arei-amendment-royal-decree-2026-07-20 p-7424b8cb0225f1f5d562c4dd (cited by lk-6733a4fd-805b-458e-82de-a9de4349f4d0, lk-c820c7bc-dce2-48f5-8ee3-1d3ac255ed67, lk-ec1d2af8-7452-42e5-bf1f-c91f7b26435f)

```text
Art. 27. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.6., onderafdeling 7.1.6.3., punt d.9., van hetzelfde besluit, worden in de Nederlandse tekst de woorden "Houten palen moeten voldoen aan" vervangen door de woorden "Houten palen voldoen aan" en worden de woorden "moeten houten palen berekend worden" vervangen door de woorden "worden houten palen berekend".
```

### arei-amendment-royal-decree-2026-07-20 p-b6db403200fb7de955e2c989 (cited by lk-6733a4fd-805b-458e-82de-a9de4349f4d0, lk-c820c7bc-dce2-48f5-8ee3-1d3ac255ed67)

```text
Art. 28. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.6., onderafdeling 7.1.6.3., punt d.10., van hetzelfde besluit, worden de volgende wijzigingen aangebracht:
1° in de Nederlandse tekst, eerste alinea, worden de woorden "moet berekend worden" vervangen door de woorden "wordt berekend";
2° de vierde alinea wordt vervangen als volgt:
"In de veronderstelling van het grootste kipmoment is hij ten minste gelijk aan 1,25 wanneer de windbelasting berekend is voor zijn normale maximumkracht of zijn herleide kracht.".
```

### arei-amendment-royal-decree-2026-07-20 p-7da455f2ad6172d83b58a7a5 (context by lk-6733a4fd-805b-458e-82de-a9de4349f4d0)

```text
Art. 29. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.6., onderafdeling 7.1.6.3., van hetzelfde besluit, wordt het punt d.11. opgeheven.
```

### arei-amendment-royal-decree-2026-07-20 p-46b69ed35f3fd23eb415bbcd (context by lk-8c821449-f71c-44d4-b0aa-727d30648191)

```text
Artikel 1. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.2., van het koninklijk besluit van 8 september 2019 tot vaststelling van Boek 1 betreffende de elektrische installaties op laagspanning en op zeer lage spanning, Boek 2 betreffende de elektrische installaties op hoogspanning en Boek 3 betreffende de installaties voor transmissie en distributie van elektrische energie, wordt de onderafdeling 7.1.2.2. aangevuld met een alinea, luidende:
"Ontdubbelingsbretel: tegen de geleider geplaatste ontdubbelingsgeleider die aan weerszijde van het bevestigingspunt wordt vastgemaakt.".
```

### arei-amendment-royal-decree-2026-07-20 p-8c15d628bfbb8220527bb507 (cited by lk-8c821449-f71c-44d4-b0aa-727d30648191)

```text
Art. 2. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.3., onderafdeling 7.1.3.1., van hetzelfde besluit, worden de volgende wijzigingen aangebracht:
1° in de Nederlandse tekst, eerste alinea, worden de woorden "moet elektrisch en mechanisch verzekerd worden" vervangen door de woorden "wordt elektrisch en mechanisch verzekerd";
2° in de Nederlandse tekst, tweede alinea, worden de woorden "moet verwezenlijkt worden" vervangen door de woorden "wordt verwezenlijkt";
3° in de Nederlandse tekst, derde alinea, worden de woorden "moet verwezenlijkt worden" vervangen door de woorden "wordt verwezenlijkt".
```

### arei-amendment-royal-decree-2026-07-20 p-a1f695b402d74d2c96e1d23d (cited by lk-8c821449-f71c-44d4-b0aa-727d30648191)

```text
Art. 3. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.3., onderafdeling 7.1.3.3., punt b., derde alinea, van hetzelfde besluit, worden in de Nederlandse tekst de woorden "moeten deze kabels tegen mechanische inwerkingen beschermd worden" vervangen door de woorden "worden deze kabels tegen mechanische inwerking beschermd".
```

### arei-amendment-royal-decree-2026-07-20 p-8e019539eb8b91450c2e7f71 (context by lk-8c821449-f71c-44d4-b0aa-727d30648191)

```text
Art. 4. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.3., onderafdeling 7.1.3.4., van hetzelfde besluit, wordt de tweede alinea aangevuld met een punt 3, luidende:
"3. voor de steunen van tijdelijke hoogspanningsluchtlijnen op voorwaarde van het nemen van technische maatregelen (met materiële elementen) en/of organisatorische maatregelen die ten minste een gelijkwaardig veiligheidsniveau bieden (bijvoorbeeld door het verhinderen van de toegang door middel van een afsluiting, camerabewaking, toegangsdetectie).".
```

### arei-amendment-royal-decree-2026-07-20 p-834d3f92542077d599b40ae9 (cited by lk-8c821449-f71c-44d4-b0aa-727d30648191)

```text
Art. 5. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.3., onderafdeling 7.1.3.6., punt c.2., tweede streepje, van hetzelfde besluit, worden in de Nederlandse tekst de woorden "moet op 4 m gebracht worden" vervangen door de woorden "wordt op 4 m gebracht".
```

### arei-amendment-royal-decree-2026-07-20 p-9c9f2b7ae1f4afcfd96acb31 (cited by lk-8c821449-f71c-44d4-b0aa-727d30648191)

```text
Art. 6. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.4., onderafdeling 7.1.4.2., eerste alinea, van hetzelfde besluit, worden in de Nederlandse tekst de woorden "moeten geïsoleerd worden" vervangen door de woorden "worden geïsoleerd".
```

### arei-amendment-royal-decree-2026-07-20 p-28d3f08b96956e202ffe98f2 (cited by lk-8c821449-f71c-44d4-b0aa-727d30648191)

```text
Art. 7. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.5., onderafdeling 7.1.5.1., eerste alinea, van hetzelfde besluit, worden in de Nederlandse tekst de woorden "moet verwezenlijkt worden" vervangen door de woorden "wordt verwezenlijkt".
```

### arei-amendment-royal-decree-2026-07-20 p-19b7ee91aab76e3576f0d868 (cited by lk-8c821449-f71c-44d4-b0aa-727d30648191)

```text
Art. 8. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.5., onderafdeling 7.1.5.2., van hetzelfde besluit, worden in de Nederlandse tekst de woorden "moeten uitgevoerd worden" vervangen door de woorden "worden uitgevoerd".
```

### arei-amendment-royal-decree-2026-07-20 p-0d5d5786b08e3c2e47d537b9 (context by lk-8c821449-f71c-44d4-b0aa-727d30648191, lk-bdd58f43-6933-4f82-b34f-4157b575d534)

```text
Art. 9. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.6., onderafdeling 7.1.6.1., vijfde alinea, van hetzelfde besluit, wordt het woord "bretel" vervangen door het woord "ontdubbelingsbretel".
```

### arei-amendment-royal-decree-2026-07-20 p-8561c9d579ec47e868d24e1e (cited by lk-90619c70-a9c9-454c-afb2-0fc26dcd3739, lk-c820c7bc-dce2-48f5-8ee3-1d3ac255ed67)

```text
Art. 22. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.6., onderafdeling 7.1.6.3., punt d.4., van hetzelfde besluit, worden in de Nederlandse tekst de woorden "moet de in aanmerking te nemen effectieve dynamische druk gelijk genomen worden aan 0,25 qb" vervangen door de woorden "wordt de in aanmerking te nemen effectieve dynamische druk gelijk genomen aan 0,25 qb".
```

### arei-amendment-royal-decree-2026-07-20 p-1733c44866731c63e4306ee3 (cited by lk-90619c70-a9c9-454c-afb2-0fc26dcd3739, lk-c820c7bc-dce2-48f5-8ee3-1d3ac255ed67)

```text
Art. 23. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.6., onderafdeling 7.1.6.3., punt d.5., van hetzelfde besluit, worden de volgende wijzigingen aangebracht:
1° de woorden "Waarden van de aerodynamische coëfficiënt c bij:" worden vervangen door de woorden "De waarde van de aerodynamische coëfficiënt c:";
2° het eerste streepje wordt vervangen als volgt:
"- actieve geleiders, waakdraden en aardgeleiders:
de waarde van de aerodynamische coëfficiënt bedraagt 1,45.";
3° het tweede streepje en de tabel 7.6. worden opgeheven;
4° in de Nederlandse tekst van het derde streepje worden de woorden "moeten worden gehanteerd" vervangen door de woorden "gehanteerd worden";
5° de tabel 7.7. wordt vernummerd en wordt de tabel 7.6.;
6° de tabel 7.8. wordt vernummerd en wordt de tabel 7.7.
```

### arei-amendment-royal-decree-2026-07-20 p-b81f09fbddd13f13007c5fec (cited by lk-bdd58f43-6933-4f82-b34f-4157b575d534)

```text
Art. 10. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.6., onderafdeling 7.1.6.2., punt a.2., van hetzelfde besluit, worden in de Nederlandse tekst de woorden "moeten samengesteld zijn" vervangen door de woorden "zijn samengesteld".
```

### arei-amendment-royal-decree-2026-07-20 p-8889de344c86fd742ed3eb6e (cited by lk-bdd58f43-6933-4f82-b34f-4157b575d534)

```text
Art. 11. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.6., onderafdeling 7.1.6.2., punt b., eerste alinea, van hetzelfde besluit, worden in de Nederlandse tekst de woorden "moet geen enkele controle op hun weerstand uitgevoerd worden" vervangen door de woorden "wordt geen enkele controle op hun weerstand uitgevoerd" en worden de woorden "moet de maximum toegelaten belasting berekend worden" vervangen door de woorden "wordt de maximum toegelaten belasting berekend".
```

### arei-amendment-royal-decree-2026-07-20 p-e19af7943fe17db537b3a3f9 (cited by lk-bdd58f43-6933-4f82-b34f-4157b575d534)

```text
Art. 12. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.6., onderafdeling 7.1.6.2., punt d.1., van hetzelfde besluit, worden in de Nederlandse tekst de woorden "moeten de bevestigingsstukken van de geleiders aan de isolatoren het verschuiven verhinderen" vervangen door de woorden "verhinderen de bevestigingsstukken van de geleiders aan de isolatoren het verschuiven".
```

### arei-amendment-royal-decree-2026-07-20 p-470e57b5780cfbd7ba7b882c (cited by lk-bdd58f43-6933-4f82-b34f-4157b575d534)

```text
Art. 13. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.6., onderafdeling 7.1.6.3., punt a.1., tweede alinea, van hetzelfde besluit, worden in de Nederlandse tekst de woorden "moeten beschermd zijn" vervangen door de woorden "zijn beschermd" en worden de woorden "moet verzekerd zijn" vervangen door de woorden "is verzekerd".
```

### arei-amendment-royal-decree-2026-07-20 p-4dca679c7803382e7a285ffb (context by lk-bdd58f43-6933-4f82-b34f-4157b575d534)

```text
Art. 14. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.6., onderafdeling 7.1.6.3., punt b.2., van hetzelfde besluit, wordt de eerste alinea vervangen als volgt:
"Steunen van hoogspanningsluchtlijnen worden bevestigd op of in funderingen met uitzondering van steunen van tijdelijke hoogspanningsluchtlijnen.".
```

### arei-amendment-royal-decree-2026-07-20 p-bb300560ccaee39c4be39b42 (cited by lk-bdd58f43-6933-4f82-b34f-4157b575d534)

```text
Art. 15. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.6., onderafdeling 7.1.6.3., punt c.1., van hetzelfde besluit, worden in de Nederlandse tekst de woorden "De tuikabels moeten geaard zijn" vervangen door de woorden "De tuikabels zijn geaard".
```

### arei-amendment-royal-decree-2026-07-20 p-5cca744d5272151192c9abab (context by lk-bdd58f43-6933-4f82-b34f-4157b575d534)

```text
Art. 19. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.6., onderafdeling 7.1.6.3., punt d.1., tweede alinea, van hetzelfde besluit, worden de woorden "bij een temperatuur van +15 ° C, met zijn normale of uitzonderlijke maximumkracht;" vervangen door de woorden "bij een temperatuur van +15 ° C, met zijn normale maximumkracht;".
```

### arei-amendment-royal-decree-2026-07-20 p-2524cd2f109f4b3b3c2a05a5 (context by lk-c820c7bc-dce2-48f5-8ee3-1d3ac255ed67)

```text
Art. 21. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.6., onderafdeling 7.1.6.3., van hetzelfde besluit, wordt het punt d.3. vervangen als volgt:
"d.3 Normale horizontale maximum windbelasting
Voor de berekening van de windbelasting op de steunen, armen, isolatoren wordt de dynamische druk q gelijk aan 0,8 qb voor normale horizontale maximumwind.
Voor de berekening van de windbelasting op de actieve geleiders, de waakdraden en de aardgeleiders wordt de dynamische druk q gelijk aan:
-voor spanwijdten kleiner of gelijk aan 100 m 0,7 qb voor normale horizontale wind;
- voor spanwijdten groter dan 100 m 0,5 qb voor normale horizontale wind.".
```

### arei-amendment-royal-decree-2026-07-20 p-7d92c2a690729fd2be794ea1 (cited by lk-c820c7bc-dce2-48f5-8ee3-1d3ac255ed67, lk-ec1d2af8-7452-42e5-bf1f-c91f7b26435f)

```text
Art. 26. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.6., onderafdeling 7.1.6.3., punt d.8., van hetzelfde besluit, worden de volgende wijzigingen aangebracht:
1° de titel van het punt 8.1. wordt opgeheven;
2° in de Nederlandse tekst van het vroegere punt d.8.1 wordt het woord "moeten" opgeheven;
3° het punt d.8.2. wordt opgeheven.
```

