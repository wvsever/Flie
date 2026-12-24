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
  "seconds": 12.0,
  "detail": "run by the remote factory executor at e8b29d153c8d24b7bc494eaf4ca3ffea30432a88"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.1,
  "detail": "run by the remote factory executor at e8b29d153c8d24b7bc494eaf4ca3ffea30432a88"
 }
]
```

## lk-a92e5842-ff92-49bf-8046-8a300c596757

- inputSha256: `ab0cfd61335fe7b67d290f4459ac364f1807cad334bec3ba72325b17eaa4e340`
- dependencyDigests: `{}`
- passages: programme-act-2006-12-27/p-551e07b5f5dfff13ca796013 (context), programme-act-2006-12-27/p-53f4d577d01610752fb647a8 (cited), programme-act-2006-12-27/p-e7119f362778e61cd9ccc021 (context), programme-act-2006-12-27/p-ebf4260176f58a6228b75671 (context), programme-act-2006-12-27/p-2451785af2eaf4b45001c283 (cited), programme-act-2006-12-27/p-577b34ffebd96c6c280f17ec (context), rsz-client-report-about/p-5a8996b0c22714f4ce766b53 (context), rsz-client-report-about/p-3767af5c3abf2bdb193647fd (cited), rsz-client-report-about/p-b36f226717bf9dac966336ef (context), limosa-royal-decree-2007-03-20/p-33a20ccffeca2ab946a4ff73 (context), limosa-royal-decree-2007-03-20/p-13461db86d1b0f1c0c8a5cf2 (cited), limosa-royal-decree-2007-03-20/p-3ce913fdb589965d704d949f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a92e5842-ff92-49bf-8046-8a300c596757","kind":"reference","title":"Programme Act (I) 2006 art. 141, second paragraph (Limosa): the person who reports posted employees who cannot present a Limosa receipt receives a receipt for that report under art. 3 of the Act of 24 February 2003; RSZ guidance (not law) adds that the client must be able to show it to inspection services, which was not traced to a legal provision","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"relationships":[{"type":"SPLIT_FROM","target":"lk-9d209dad-1ddd-4eb4-9aa2-0dd775f88bd8","evidenceIds":["e6"],"note":"Atomic successor: the client's own report receipt (art. 141) with the RSZ guidance on showing it to inspectors."}],"evidence":[{"id":"e1","sourceId":"programme-act-2006-12-27","passageId":"p-53f4d577d01610752fb647a8","quote":"Zodra de melding bedoeld in het vorige lid is uitgevoerd, ontvangt de aangever een ontvangstbewijs overeenkomstig artikel 3 van de voornoemde wet van 24 februari 2003."},{"id":"e2","sourceId":"programme-act-2006-12-27","passageId":"p-53f4d577d01610752fb647a8","quote":"Iedere persoon bij wie of voor wie door personen bedoeld in artikel 137, 2"},{"id":"e3","sourceId":"programme-act-2006-12-27","passageId":"p-53f4d577d01610752fb647a8","quote":"rechtstreeks of via onderaanneming werkzaamheden verricht worden, moet via elektronische weg, voorafgaand aan het begin van de tewerkstelling van deze personen"},{"id":"e4","sourceId":"programme-act-2006-12-27","passageId":"p-53f4d577d01610752fb647a8","quote":"(1)<W 2013-11-11/03, art. 5, 017; Inwerkingtreding : 01-07-2013>"},{"id":"e5","sourceId":"programme-act-2006-12-27","passageId":"p-2451785af2eaf4b45001c283","quote":"Dit hoofdstuk treedt in werking op 1 april 2007."},{"id":"e6","sourceId":"rsz-client-report-about","passageId":"p-3767af5c3abf2bdb193647fd","quote":"Voor iedere melding die u doet, krijgt u zelf ook een specifiek Limosa-meldingsbewijs."},{"id":"e7","sourceId":"rsz-client-report-about","passageId":"p-3767af5c3abf2bdb193647fd","quote":"Dit document moet u kunnen tonen aan de inspectiediensten."},{"id":"e8","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-13461db86d1b0f1c0c8a5cf2","quote":"elke natuurlijke persoon, indien de tewerkstelling van de gedetacheerde werknemers of zelfstandigen bedoeld in artikel 141 of 155 van voornoemde programmawet van 27 december 2006 voor strikt private doeleinden geschiedt."}],"actor":{"text":"The person at whose place or for whom posted employees perform work, directly or through subcontracting, and who makes the art. 141 report (the Belgian client).","evidenceIds":["e2","e3"]},"action":{"text":"Binding rule: once the report is made, the reporter receives a receipt in accordance with art. 3 of the Act of 24 February 2003. Per RSZ guidance (INSTRUCTION, not law): the client receives its own specific Limosa report receipt for each report and must be able to show this document to inspection services.","evidenceIds":["e1","e6","e7"]},"exceptions":[{"text":"Royal decree of 20 March 2007 art. 8: a natural person for whom the posted persons work for strictly private purposes is exempt from the art. 141 report, so no report receipt arises.","evidenceIds":["e8"]}],"timing":[{"text":"The receipt follows once the report is made, and the report is due before the employment starts. Chapter in force from 1 April 2007; art. 141 in its wording since 1 July 2013 (Act of 11 November 2013).","evidenceIds":["e1","e3","e5","e4"]}],"limitations":["Binding text: Programme Act (I) of 27 December 2006 arts. 141 and 167 and royal decree of 20 March 2007 art. 8, read in the archived Justel consolidations; amendments after them were not verified. Art. 3 of the Act of 24 February 2003 is not archived and was not read. The RSZ page rsz-client-report-about is guidance (INSTRUCTION) and its currency was not verified.","No legal provision was located for a duty to show the report receipt to inspectors: art. 141 and the royal decree, as archived, only provide that a receipt is issued. The general powers of social inspectors (Social Penal Code) were not read for this record. Showing the receipt is RSZ guidance, not a verified legal duty.","The report duty itself is in lk-1ba03ece-a18f-4b53-ba04-6ee971a44f32 and lk-f6ab9fb8-392a-4eb3-8786-0f7312e17667; the declarant's Limosa-1 receipt is in lk-ac62d8f1-0f1d-4d50-a821-7defe8eb2be3.","For Flie: storing a reference to the client's report receipt is a product idea only, not a verified legal record-keeping duty or retention period.","Research proposition only, not legal advice and not an executable rule; review is pending.","LR5 improvement 2026-12-16: successor of lk-9d209dad-1ddd-4eb4-9aa2-0dd775f88bd8, split after two blind Opus initial reviews (run-lr5-opus-w13-b728-a and -b, package lp-b72895a0cf5ee7cdaad2c2e2) found an obligation record led only by the RSZ page with two actors and two receipts; this record keeps the client's report receipt, leads with art. 141, second paragraph, and states the duty to show it to inspectors as guidance without obligation modality."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2013-07-01","evidenceIds":["e4"],"note":"The amendment note under article 141 of the Programme Act of 27 December 2006 gives 1 July 2013 (Act of 11 November 2013, article 5). The social security web page cited is undated. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ac62d8f1-0f1d-4d50-a821-7defe8eb2be3

- inputSha256: `bda6154f216e7bf15d829cbd9c7f2737340c1121ffff2541a8ae5ad2efbc3695`
- dependencyDigests: `{}`
- passages: programme-act-2006-12-27/p-fbb20b225562a202705bfb59 (cited), programme-act-2006-12-27/p-aeeef0ced697c0a0d1007aa8 (cited), programme-act-2006-12-27/p-551e07b5f5dfff13ca796013 (context), programme-act-2006-12-27/p-ebf4260176f58a6228b75671 (context), programme-act-2006-12-27/p-2451785af2eaf4b45001c283 (cited), programme-act-2006-12-27/p-577b34ffebd96c6c280f17ec (context), rsz-client-report-about/p-585543c02d3c242254ad06b0 (context), rsz-client-report-about/p-677b5347d45df1aa48182103 (cited), rsz-client-report-about/p-5a8996b0c22714f4ce766b53 (context), programme-act-2006-12-27/p-32fb0c4d6e5f9900838228e4 (context), limosa-royal-decree-2007-03-20/p-7fb2897352be7e2694df91f9 (context), limosa-royal-decree-2007-03-20/p-d4495f87122afadeb081cf88 (cited), limosa-royal-decree-2007-03-20/p-023be845464bc5a72615278a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ac62d8f1-0f1d-4d50-a821-7defe8eb2be3","kind":"reference","title":"Programme Act (I) 2006 art. 139 (Limosa): once the prior declaration of a posted employee is made, the declarant receives a receipt under art. 3 of the Act of 24 February 2003 (for a declaration by fax or letter, an RSZ acknowledgement by fax or letter); RSZ guidance (not law) adds that the Limosa-1 is issued immediately and that its electronic version must be printed, which was not traced to a legal provision","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"relationships":[{"type":"SPLIT_FROM","target":"lk-9d209dad-1ddd-4eb4-9aa2-0dd775f88bd8","evidenceIds":["e6"],"note":"Atomic successor: the declarant's Limosa-1 receipt (art. 139) with the RSZ printing guidance."}],"evidence":[{"id":"e1","sourceId":"programme-act-2006-12-27","passageId":"p-aeeef0ced697c0a0d1007aa8","quote":"Zodra de melding bedoeld in de vorige leden is uitgevoerd, ontvangt de aangever een ontvangstbewijs overeenkomstig artikel 3 van de wet van 24 februari 2003"},{"id":"e2","sourceId":"programme-act-2006-12-27","passageId":"p-aeeef0ced697c0a0d1007aa8","quote":"Indien de melding is gedaan per fax of per brief, levert de Rijksdienst voor Sociale Zekerheid een ontvangstmelding af per fax of per brief overeenkomstig een model dat hij vaststelt."},{"id":"e3","sourceId":"programme-act-2006-12-27","passageId":"p-aeeef0ced697c0a0d1007aa8","quote":"Voorafgaandelijk aan de tewerkstelling van een werknemer gedetacheerd op het Belgische grondgebied moet zijn werkgever of een aangestelde of zijn lasthebber bij de Rijksdienst voor Sociale Zekerheid een elektronische melding doen"},{"id":"e4","sourceId":"programme-act-2006-12-27","passageId":"p-aeeef0ced697c0a0d1007aa8","quote":"(1)<W 2013-11-11/03, art. 4, 017; Inwerkingtreding : 01-07-2013>"},{"id":"e5","sourceId":"programme-act-2006-12-27","passageId":"p-2451785af2eaf4b45001c283","quote":"Dit hoofdstuk treedt in werking op 1 april 2007."},{"id":"e6","sourceId":"rsz-client-report-about","passageId":"p-677b5347d45df1aa48182103","quote":"Van elke aangifte ontvangt de aanvrager onmiddellijk een ontvangstbewijs Limosa-1"},{"id":"e7","sourceId":"rsz-client-report-about","passageId":"p-677b5347d45df1aa48182103","quote":"De elektronische versies van deze ontvangstbewijzen moeten afgedrukt worden."},{"id":"e8","sourceId":"programme-act-2006-12-27","passageId":"p-fbb20b225562a202705bfb59","quote":"de gedetacheerde werknemers en op hun werkgevers;"},{"id":"e9","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-d4495f87122afadeb081cf88","quote":"van gedetacheerde werknemers worden uit het toepassingsgebied van het Hoofdstuk 8 van Titel IV van de programmawet (I) van 27 december 2006 gesloten"},{"id":"e10","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-d4495f87122afadeb081cf88","quote":"(1)<KB 2022-07-30/07, art. 2, 008; Inwerkingtreding : 02-02-2022>"}],"actor":{"text":"The declarant of the prior Limosa declaration of a posted employee: the employer, an appointee or its agent (art. 139, first paragraph).","evidenceIds":["e3","e1"]},"action":{"text":"Binding rule: once the declaration is made, the declarant receives a receipt in accordance with art. 3 of the Act of 24 February 2003; where the declaration was made by fax or letter, RSZ issues an acknowledgement by fax or letter on a model it sets. Per RSZ guidance (INSTRUCTION, not law): the applicant receives a Limosa-1 receipt immediately for each declaration, and the electronic versions of these receipts must be printed.","evidenceIds":["e1","e2","e6","e7"]},"conditions":[{"text":"Applies within the scope of the Limosa chapter: posted employees and their employers (art. 138), minus the categories excluded by royal decree of 20 March 2007 art. 1 (see lk-38cf0f3c-6ea5-4d9f-ba25-6357660b7059).","evidenceIds":["e8","e9"]}],"timing":[{"text":"Binding rule: the receipt follows once the declaration is made ('Zodra'); per RSZ guidance it is issued immediately. Chapter in force from 1 April 2007; art. 139 in its wording since 1 July 2013 (Act of 11 November 2013).","evidenceIds":["e1","e6","e5","e4"]}],"limitations":["Binding text: Programme Act (I) of 27 December 2006 arts. 138, 139 and 167 and royal decree of 20 March 2007 art. 1, read in the archived Justel consolidations; amendments after them were not verified. Art. 3 of the Act of 24 February 2003 is not archived and was not read. The RSZ page rsz-client-report-about is guidance (INSTRUCTION) and its currency was not verified.","No legal provision was located for the printing requirement: Programme Act art. 139 and the royal decree of 20 March 2007, as archived, only provide that a receipt is issued. Printing is RSZ practice, not a verified legal duty.","The client's own receipt for an art. 141 report is in lk-a92e5842-ff92-49bf-8046-8a300c596757; the declaration duty itself is in the art. 139 records.","For Flie: storing a reference to the Limosa-1 receipt is a product idea only, not a verified legal record-keeping duty or retention period.","Research proposition only, not legal advice and not an executable rule; review is pending.","LR5 improvement 2026-12-16: successor of lk-9d209dad-1ddd-4eb4-9aa2-0dd775f88bd8, split after two blind Opus initial reviews (run-lr5-opus-w13-b728-a and -b, package lp-b72895a0cf5ee7cdaad2c2e2) found an obligation record led only by the RSZ page with two actors and two receipts; this record keeps the declarant's receipt, leads with art. 139 and states the printing requirement as guidance without obligation modality."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-02-02","evidenceIds":["e10"],"note":"The current wording of article 1, 1° of the Limosa Royal Decree of 20 March 2007 has effect from 2 February 2022; the amending decree is dated 30 July 2022. This is the latest start among the texts relied on. The reporting duty in the Programme Act of 27 December 2006 is older, so an earlier wording applied before this date. Any social security web page cited is undated."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b1deda27-253a-4c34-a6c2-53ce82f426a9

- inputSha256: `af5c53d5b060e5cff6a9e9f9736757e8980d49a9ee8b6d193c1cd6aaf3b42b68`
- dependencyDigests: `{"lk-5dd3dd5d-e394-43bc-8d68-1b5a85ba19c1": "5f8670ddc16385e7726a957a74b4e451e6215bd69e74013a0d93c6286cc91fbd"}`
- passages: programme-act-2006-12-27/p-1f804ff9a5094b13174e48b7 (context), programme-act-2006-12-27/p-d623cdda17108103f282c994 (cited), programme-act-2006-12-27/p-f42e4f4d9f717333bb3a32a9 (context), astrid-act-1998/p-3500358fca9fbd291c14c3f7 (context), astrid-act-1998/p-9803644a99f0b72d98f36d15 (cited), astrid-act-1998/p-9e1f62fc8750c3d2fabfd001 (context), astrid-safety-commission-royal-decree-2008-07-25/p-9ab07592bd1dfb3e06c54ed5 (context), astrid-safety-commission-royal-decree-2008-07-25/p-2070678e1514a4aed5aef86c (cited), astrid-safety-commission-royal-decree-2008-07-25/p-4b162989cfa9a7cfda08c0d4 (cited), astrid-safety-commission-royal-decree-2008-07-25/p-8ff2c79b6d0cf4c36ee88291 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b1deda27-253a-4c34-a6c2-53ce82f426a9","kind":"obligation","title":"ASTRID Act of 8 June 1998 art. 22 and royal decree of 25 July 2008 art. 9: the safety commission assesses whether submitted new large construction or infrastructure works must be provided with ASTRID radio coverage for the emergency and security services and decides to what extent; it sends its decision by registered letter to the bouwheer and the permitting authority at the latest 14 days before the end of the permit term; without a decision received in time, coverage is deemed not necessary","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e2","sourceId":"programme-act-2006-12-27","passageId":"p-d623cdda17108103f282c994","quote":"Deze veiligheidscommissie oordeelt of de voorgelegde bouw- en infrastructuurwerken uit veiligheidsoverwegingen moeten voorzien worden van ASTRID-radiodekking voor de hulp- en veiligheidsdiensten."},{"id":"e8","sourceId":"astrid-act-1998","passageId":"p-9803644a99f0b72d98f36d15","quote":"Nieuwe, grote bouw- en infrastructuurwerken, waarvan de radiodekking niet tot stand was gebracht in de bovenvermelde overheidsopdracht, moeten voor een veiligheidsevaluatie voorgelegd worden aan een veiligheidscommissie."},{"id":"e17","sourceId":"astrid-safety-commission-royal-decree-2008-07-25","passageId":"p-2070678e1514a4aed5aef86c","quote":"De overheid die een aanvraag voor een stedenbouwkundige vergunning heeft ontvangen voor een nieuw bouw- of infrastructuurwerk dat valt onder de criteria van het koninklijk besluit zoals bedoeld in artikel 22, derde lid, laatste zin, van de wet, maakt hiervan een dossier op en maakt het onverwijld over aan de commissie."},{"id":"e19","sourceId":"astrid-safety-commission-royal-decree-2008-07-25","passageId":"p-4b162989cfa9a7cfda08c0d4","quote":"per aangetekende brief opgestuurd naar de bouwheer en naar de overheid bedoeld in artikel 8."},{"id":"e20","sourceId":"astrid-safety-commission-royal-decree-2008-07-25","passageId":"p-4b162989cfa9a7cfda08c0d4","quote":"geen beslissing van de commissie heeft ontvangen binnen de termijn bedoeld in"},{"id":"e21","sourceId":"astrid-safety-commission-royal-decree-2008-07-25","passageId":"p-4b162989cfa9a7cfda08c0d4","quote":"dient de ASTRID-radiodekking niet noodzakelijk te worden geacht."},{"id":"e29","sourceId":"astrid-safety-commission-royal-decree-2008-07-25","passageId":"p-2070678e1514a4aed5aef86c","quote":"De bevoegde overheid vermeldt in het dossier de termijn waarbinnen de overheid de stedenbouwkundige vergunning dient af te leveren."},{"id":"e30","sourceId":"astrid-safety-commission-royal-decree-2008-07-25","passageId":"p-4b162989cfa9a7cfda08c0d4","quote":"De commissie beslist over de mate waarin het beschouwde bouw- of infrastructuurwerk van ASTRID-radiodekking moet worden voorzien."},{"id":"e31","sourceId":"astrid-safety-commission-royal-decree-2008-07-25","passageId":"p-2070678e1514a4aed5aef86c","quote":"<KB 2013-12-15/58, art. 3, 002; Inwerkingtreding : 01-05-2014>"}],"actor":{"text":"The safety commission set up under art. 22 of the ASTRID Act.","evidenceIds":["e2","e30"]},"action":{"text":"Assesses whether, for safety reasons, the submitted works must be provided with ASTRID coverage for the emergency and security services, decides to what extent, and sends its decision by registered letter to the bouwheer and to the permitting authority.","evidenceIds":["e2","e8","e30","e19"]},"conditions":[{"text":"The decision is sent at the latest 14 days before the end of the term, stated in the dossier, within which the authority must deliver the planning permit (art. 9, § 1, second paragraph, with art. 8, § 1).","evidenceIds":["e19","e29"]},{"text":"If the authority has not received a commission decision within that term, ASTRID coverage is deemed not necessary (art. 9, § 2).","evidenceIds":["e20","e21"]}],"limitations":["Research package rq-371ff573dd714cf19001db6c79edbbf5. Real article: art. 265 of the Programme Act (I) 2006, adding paragraphs to art. 22 of the Act of 8 June 1998 on radio communication of emergency and security services.","Current text read in the Justel consolidation of the ASTRID Act (astrid-act-1998, text updated to 25 September 2018): art. 22 keeps the paragraphs added in 2006, with one change, 'bouwheer' replaced by 'eigenaar van de voormelde bouw- en infrastructuurwerken' by the Act of 15 July 2018 (art. 1, in force 5 October 2018). Justel lists no later amendment of the Act. The implementing royal decrees are archived and read for the procedure and criteria: royal decree of 25 July 2008 on the safety commission (astrid-safety-commission-royal-decree-2008-07-25, arts. 8 and 9, art. 8 as amended by the royal decree of 15 December 2013, in force 1 May 2014) and royal decree of 15 December 2013 on the criteria (astrid-coverage-criteria-royal-decree-2013-12-15, art. 1). The royal decrees still name the bouwheer; whether they were adapted to the 2018 change to the owner was not verified. The date is corroborated by art. 4 of the 2013 decree and its publication on 4 February 2014; the official FPS Interior 2023 consolidation confirms the amendments took effect on 1 May 2014.","The extracted text renders accented characters and the section and degree signs as a replacement character; quotes keep it or stop before it, so article numbers such as 2° are partly paraphrased in the claims.","Royal decree of 25 July 2008 (astrid-safety-commission-royal-decree-2008-07-25), art. 9 read in the archived Justel consolidation; it still names the bouwheer; whether it was adapted to the 2018 change to the owner was not verified. The exact 14-day computation and the authentic Gazette text were not verified.","For Flie: concerns the commission, not contractors; documentation only.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-15: created as an atomic successor of lk-1a816371-209e-4a16-9ce1-baeef27d87e8, split because the GPT-6.2 final review of 14 December (ATOMICITY, SPLIT disposition) found that record conflated the owner's conditional installation and maintenance duty with the permitting authority's dossier duty and the safety commission's assessment and decision, which have different actors and triggers."],"relationships":[{"type":"SPLIT_FROM","target":"lk-1a816371-209e-4a16-9ce1-baeef27d87e8","evidenceIds":["e2"],"note":"Atomic successor: the safety commission's assessment and decision (art. 22 and royal decree of 25 July 2008, art. 9), which the original listed inside the owner's action and conditions."},{"type":"DEPENDS_ON","target":"lk-5dd3dd5d-e394-43bc-8d68-1b5a85ba19c1","evidenceIds":["e17"],"note":"The commission assesses the dossier that the permitting authority compiles and sends under art. 8, § 1 (or that the commission compiles itself under § 2), owned by the linked record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-05-01","evidenceIds":["e31"],"note":"Latest start among the parts used: art. 8 of the royal decree of 25 July 2008, whose dossier states the term used in art. 9, in its wording from 1 May 2014. Art. 22 of the ASTRID Act holds the commission's task since 1 July 2007 and art. 9 carries no marker. The 2018 change of art. 22 concerns only the installation duty, not this rule."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d472e5cd-0865-4e52-9c60-464f933204ae

- inputSha256: `693ffeacc4e1f5a78b3826a43fc84b7509037c41ff6b21eca923dca9db57ee97`
- dependencyDigests: `{"lk-b1deda27-253a-4c34-a6c2-53ce82f426a9": "af5c53d5b060e5cff6a9e9f9736757e8980d49a9ee8b6d193c1cd6aaf3b42b68"}`
- passages: programme-act-2006-12-27/p-1f804ff9a5094b13174e48b7 (context), programme-act-2006-12-27/p-d623cdda17108103f282c994 (cited), programme-act-2006-12-27/p-f42e4f4d9f717333bb3a32a9 (cited), programme-act-2006-12-27/p-c0165b02bb7c6bed9d4ee717 (context), programme-act-2006-12-27/p-dfc37636bab688fa50722423 (cited), programme-act-2006-12-27/p-73553fbc96b8253da6ef50e6 (context), programme-act-2006-12-27/p-e4b315befbfbf3ab1d7d950a (cited), programme-act-2006-12-27/p-3956ef9a6ee3c373def1179f (context), astrid-act-1998/p-3500358fca9fbd291c14c3f7 (context), astrid-act-1998/p-9803644a99f0b72d98f36d15 (cited), astrid-act-1998/p-9e1f62fc8750c3d2fabfd001 (context), astrid-act-1998/p-27f4d5820fc0684dae017313 (context), astrid-act-1998/p-e08f862c7f013d3a4d28f6b4 (cited), astrid-act-1998/p-a1886449b1a9ff22c9d57815 (context), astrid-act-1998/p-32ca45d6792817d584b0acef (context), astrid-act-1998/p-356e4580729d5ee2b332649f (cited), astrid-act-1998/p-9bb51525fb4f51f4d26767e9 (context), programme-act-2006-12-27/p-cc982feb558ca58a88d4608c (context), astrid-safety-commission-royal-decree-2008-07-25/p-2070678e1514a4aed5aef86c (context), astrid-safety-commission-royal-decree-2008-07-25/p-4b162989cfa9a7cfda08c0d4 (cited), astrid-safety-commission-royal-decree-2008-07-25/p-8ff2c79b6d0cf4c36ee88291 (context), astrid-coverage-criteria-royal-decree-2013-12-15/p-648ac594234e59763a56a371 (context), astrid-coverage-criteria-royal-decree-2013-12-15/p-dbcef822b7fc835adab00540 (cited), astrid-coverage-criteria-royal-decree-2013-12-15/p-70c67909d3109b9e0494f637 (context), astrid-coverage-criteria-royal-decree-2013-12-15/p-9c0ed0be320a1a8870cfd387 (context), astrid-coverage-criteria-royal-decree-2013-12-15/p-5b36e98e446acc5d5384b31e (cited), astrid-coverage-criteria-royal-decree-2013-12-15/p-152205d4146a0a51bc04d56e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d472e5cd-0865-4e52-9c60-464f933204ae","kind":"obligation","title":"ASTRID Act of 8 June 1998 art. 22 (paragraphs added by Programme Act (I) 2006 art. 265): when the safety commission considers it necessary, the owner of new large construction or infrastructure works (until 5 October 2018 the client, bouwheer) installs and maintains at its own cost equipment giving minimum ASTRID radio coverage for the emergency and security services in the works","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"programme-act-2006-12-27","passageId":"p-d623cdda17108103f282c994","quote":"Nieuwe, grote bouw- en infrastructuurwerken, waarvan de radiodekking niet tot stand was gebracht in de bovenvermelde overheidsopdracht, moeten voor een veiligheidsevaluatie voorgelegd worden aan een veiligheidscommissie."},{"id":"e2","sourceId":"programme-act-2006-12-27","passageId":"p-d623cdda17108103f282c994","quote":"Deze veiligheidscommissie oordeelt of de voorgelegde bouw- en infrastructuurwerken uit veiligheidsoverwegingen moeten voorzien worden van ASTRID-radiodekking voor de hulp- en veiligheidsdiensten."},{"id":"e3","sourceId":"programme-act-2006-12-27","passageId":"p-d623cdda17108103f282c994","quote":"Indien de veiligheidscommissie dit noodzakelijk oordeelt, wordt de bouwheer verplicht, te zijnen laste uitrustingen"},{"id":"e4","sourceId":"programme-act-2006-12-27","passageId":"p-d623cdda17108103f282c994","quote":"te installeren en te onderhouden om in deze bouw- en infrastructuurwerken een minimale radiodekking tot stand te brengen ten behoeve van het ASTRID-netwerk voor de elektronische communicatie van de hulp- en veiligheidsdiensten."},{"id":"e5","sourceId":"programme-act-2006-12-27","passageId":"p-d623cdda17108103f282c994","quote":"De Koning stelt, op advies van de commissie, eveneens bij een besluit vastgesteld na overleg in de Ministerraad, de criteria vast voor het bepalen van de bouw- en infrastructuurwerken, bedoeld in het eerste lid."},{"id":"e6","sourceId":"programme-act-2006-12-27","passageId":"p-dfc37636bab688fa50722423","quote":"Wijzigingen van de wet van 8 juni 1998 betreffende de radiocommunicatie van de hulp- en veiligheidsdiensten."},{"id":"e7","sourceId":"programme-act-2006-12-27","passageId":"p-e4b315befbfbf3ab1d7d950a","quote":"Inwerkingtreding : 7 januari 2007"},{"id":"e8","sourceId":"astrid-act-1998","passageId":"p-9803644a99f0b72d98f36d15","quote":"Nieuwe, grote bouw- en infrastructuurwerken, waarvan de radiodekking niet tot stand was gebracht in de bovenvermelde overheidsopdracht, moeten voor een veiligheidsevaluatie voorgelegd worden aan een veiligheidscommissie."},{"id":"e9","sourceId":"astrid-act-1998","passageId":"p-9803644a99f0b72d98f36d15","quote":"eigenaar van de voormelde bouw- en infrastructuurwerken]1 verplicht, te zijnen laste uitrustingen, met name radiostations in de zin van artikel 2, 38"},{"id":"e10","sourceId":"astrid-act-1998","passageId":"p-9803644a99f0b72d98f36d15","quote":"te installeren en te onderhouden om in deze bouw- en infrastructuurwerken een minimale radiodekking tot stand te brengen ten behoeve van het ASTRID-netwerk"},{"id":"e11","sourceId":"astrid-act-1998","passageId":"p-9803644a99f0b72d98f36d15","quote":"de criteria vast voor het bepalen van de bouw- en infrastructuurwerken, bedoeld in het eerste lid.)"},{"id":"e12","sourceId":"astrid-act-1998","passageId":"p-9803644a99f0b72d98f36d15","quote":"<L 2006-12-27/30, art. 265, 004; Inwerkingtreding : 01-07-2007>"},{"id":"e13","sourceId":"astrid-act-1998","passageId":"p-9803644a99f0b72d98f36d15","quote":"(1)<W 2018-07-15/08, art. 1, 005; Inwerkingtreding : 05-10-2018>"},{"id":"e14","sourceId":"astrid-act-1998","passageId":"p-e08f862c7f013d3a4d28f6b4","quote":"tekstbijwerking tot 25-09-2018"},{"id":"e15","sourceId":"astrid-act-1998","passageId":"p-356e4580729d5ee2b332649f","quote":"Wet van 15-07-2018 gepubliceerd op 25-09-2018"},{"id":"e16","sourceId":"programme-act-2006-12-27","passageId":"p-f42e4f4d9f717333bb3a32a9","quote":"Artikel 264 treedt in werking de dag waarop deze wet in het Belgisch Staatsblad wordt bekendgemaakt."},{"id":"e20","sourceId":"astrid-safety-commission-royal-decree-2008-07-25","passageId":"p-4b162989cfa9a7cfda08c0d4","quote":"geen beslissing van de commissie heeft ontvangen binnen de termijn bedoeld in"},{"id":"e21","sourceId":"astrid-safety-commission-royal-decree-2008-07-25","passageId":"p-4b162989cfa9a7cfda08c0d4","quote":"dient de ASTRID-radiodekking niet noodzakelijk te worden geacht."},{"id":"e22","sourceId":"astrid-coverage-criteria-royal-decree-2013-12-15","passageId":"p-dbcef822b7fc835adab00540","quote":"moet worden verstaan deze waarvoor een stedenbouwkundige aanvraag werd ingediend na de inwerkingtreding van het onderhavig besluit."},{"id":"e23","sourceId":"astrid-coverage-criteria-royal-decree-2013-12-15","passageId":"p-dbcef822b7fc835adab00540","quote":"voor publiek toegankelijke bouw- en infrastructuurwerken waar, omwille van de dagelijkse activiteiten of bijzondere evenementen die er plaats vinden, een toeloop van meer dan 150 mensen te verwachten valt;"},{"id":"e24","sourceId":"astrid-coverage-criteria-royal-decree-2013-12-15","passageId":"p-dbcef822b7fc835adab00540","quote":"bouw- en infrastructuurwerken die beschikken over een ondergrondse ruimte, groter dan 25 m2, die voor het publiek toegankelijk is of waarin gevaarlijke stoffen of preparaten"},{"id":"e25","sourceId":"astrid-coverage-criteria-royal-decree-2013-12-15","passageId":"p-dbcef822b7fc835adab00540","quote":"bouw- en infrastructuurwerken die al dan niet toegankelijk zijn voor het publiek waarvan de grondoppervlakte meer dan 2 500 m bedraagt."},{"id":"e28","sourceId":"astrid-coverage-criteria-royal-decree-2013-12-15","passageId":"p-5b36e98e446acc5d5384b31e","quote":"Dit besluit treedt in werking op de eerste dag van de derde maand na de bekendmaking ervan in het Belgisch Staatsblad."},{"id":"e31","sourceId":"astrid-coverage-criteria-royal-decree-2013-12-15","passageId":"p-dbcef822b7fc835adab00540","quote":"van het koninklijk besluit van 11 januari 1993 tot regeling van de indeling, de verpakking en het kenmerken van gevaarlijke mengsels met het oog op het op de markt brengen of het gebruik ervan opgeslagen zijn;"}],"actor":{"text":"The owner of new large construction or infrastructure works whose radio coverage was not provided under the original ASTRID public contract. The 2006 wording named the client (bouwheer); the Act of 15 July 2018 (art. 1) replaced it by the owner of the works from 5 October 2018.","evidenceIds":["e1","e3","e8","e9","e13","e15"]},"action":{"text":"Installs and maintains at its own cost equipment, in particular radio stations within the meaning of art. 2, 38° of the Electronic Communications Act of 13 June 2005, giving minimum ASTRID coverage for the emergency and security services within the works. The owner is not the one who submits the works to the commission (see the linked authority and commission records).","evidenceIds":["e3","e4","e9","e10"]},"conditions":[{"text":"Trigger: the safety commission has decided that the works must be provided with ASTRID coverage for safety reasons. Without such a decision there is no owner duty; if the permitting authority received no commission decision in time, coverage is deemed not necessary (royal decree of 25 July 2008, art. 9, § 2).","evidenceIds":["e3","e2","e20","e21"]},{"text":"The works are designated under criteria set by royal decree on the commission's advice; the commission's composition and working are also set by royal decree.","evidenceIds":["e5","e11"]},{"text":"Criteria (royal decree of 15 December 2013, art. 1): 'new' works are those whose planning application was filed after that decree entered into force (art. 4: the first day of the third month after publication in the Belgian Official Gazette; reported publication 4 February 2014, hence 1 May 2014, subject to the source limitation). 'Large' works meet at least one of these criteria, each a strict 'more than' threshold: publicly accessible works where more than 150 people are expected because of daily activities or special events (150 itself does not qualify); works with an underground space larger than 25 m² that is open to the public or in which dangerous substances or preparations within the meaning of art. 1, § 2 of the royal decree of 11 January 1993 are stored; or works, publicly accessible or not, whose ground surface is more than 2,500 m² (2,500 m² itself does not qualify). The archived Justel extraction omits the squared unit in the last criterion ('2 500 m'); the record relies on the published-language reproductions named in the limitations for m², and the authentic Gazette text remains to be verified.","evidenceIds":["e22","e23","e24","e31","e25","e28"]}],"timing":[{"text":"Justel's consolidation of the ASTRID Act gives 1 July 2007 as the entry into force of the paragraphs added by art. 265; the Programme Act itself has no specific entry-into-force rule for art. 265 (art. 266 concerns only art. 264), and its general date is 7 January 2007. The source of the 1 July 2007 date was not found. The owner replaced the client as the obliged person from 5 October 2018.","evidenceIds":["e6","e7","e12","e16","e13","e14"]}],"limitations":["Research package rq-371ff573dd714cf19001db6c79edbbf5. Real article: art. 265 of the Programme Act (I) 2006, adding paragraphs to art. 22 of the Act of 8 June 1998 on radio communication of emergency and security services.","Source: Justel consolidated Dutch text of the Programme Act (I) of 27 December 2006 (dossier 2006-12-27/30), text updated to 4 June 2024 (header of the archived copy); amendments after that date were not checked. It is legislation (an Act), so no generally-binding royal decree is involved.","Current text read in the Justel consolidation of the ASTRID Act (astrid-act-1998, text updated to 25 September 2018): art. 22 keeps the paragraphs added in 2006, with one change, 'bouwheer' replaced by 'eigenaar van de voormelde bouw- en infrastructuurwerken' by the Act of 15 July 2018 (art. 1, in force 5 October 2018). Justel lists no later amendment of the Act. The implementing royal decrees are archived and read for the procedure and criteria: royal decree of 25 July 2008 on the safety commission (astrid-safety-commission-royal-decree-2008-07-25, arts. 8 and 9, art. 8 as amended by the royal decree of 15 December 2013, in force 1 May 2014) and royal decree of 15 December 2013 on the criteria (astrid-coverage-criteria-royal-decree-2013-12-15, art. 1). The royal decrees still name the bouwheer; whether they were adapted to the 2018 change to the owner was not verified. The date is corroborated by art. 4 of the 2013 decree and its publication on 4 February 2014; the official FPS Interior 2023 consolidation confirms the amendments took effect on 1 May 2014.","The extracted text renders accented characters and the section and degree signs as a replacement character; quotes keep it or stop before it, so article numbers such as 2° are partly paraphrased in the claims.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Entry into force differs between sources: the Programme Act's general date is 7 January 2007 (title block of the Programme Act consolidation) and art. 266 sets a date only for art. 264, while the ASTRID consolidation annotates art. 22 with 'Inwerkingtreding : 01-07-2007'. No instrument fixing 1 July 2007 was found; no Flie behaviour depends on the date (documentation only).","For Flie: concerns the owner of large works (tunnels, large buildings), not ordinary contractors; at most a project-level note. No worker-facing behaviour.","External QA correction 2026-12-11 (GPT-6.2), issue #217: art. 8 § 2 condition is directly present in archived passage p-2070678e1514a4aed5aef86c and corroborated by FPS Interior's October 2023 consolidation, p. 2 (https://civieleveiligheid.be/sites/default/files/imported_files/2008-07-25kb_vi-iv_astrid_veiligheidscommissie._16-10-2023.pdf). Both Dutch and French reproductions of the original decree, NUMAC 2013000848, art. 1 § 2(3°), expressly show square metres (https://etaamb.openjustice.be/nl/koninklijk-besluit-van-15-december-2013_n2013000848 and https://etaamb.openjustice.be/fr/arrete-royal-du-15-decembre-2013_n2013000848). Art. 4 sets commencement on the first day of the third month after publication, i.e. 1 May 2014. Direct authentic Gazette retrieval failed; preserve archived e25 exactly and request authenticated source re-acquisition before factory acceptance. The 2023 official consolidation still uses bouwheer for procedural communications. This improvement is not an independent review or factory-ready approval. Boundary probes: authority inactive vs active; 150 vs 151 persons; 25 vs >25 m² with qualifying use; 2,500 vs >2,500 m²; no timely commission decision. No new proposition or executable rule.","Residual QA follow-up to PR #233 and merged PR #236: direct archived Article 4 evidence now supports the commencement condition; authentic Gazette verification remains open. No change to thresholds or procedural duties and no independent approval.","LR5 improvement 2026-12-15: created as an atomic successor of lk-1a816371-209e-4a16-9ce1-baeef27d87e8, split because the GPT-6.2 final review of 14 December (ATOMICITY, SPLIT disposition) found that record conflated the owner's conditional installation and maintenance duty with the permitting authority's dossier duty and the safety commission's assessment and decision, which have different actors and triggers."],"relationships":[{"type":"SPLIT_FROM","target":"lk-1a816371-209e-4a16-9ce1-baeef27d87e8","evidenceIds":["e3"],"note":"Atomic successor: the owner's conditional installation and maintenance duty under art. 22, without the authority's and commission's procedural actions."},{"type":"DEPENDS_ON","target":"lk-b1deda27-253a-4c34-a6c2-53ce82f426a9","evidenceIds":["e3"],"note":"The owner's duty arises only if the safety commission considers coverage necessary ('Indien de veiligheidscommissie dit noodzakelijk oordeelt'); the commission's assessment and decision are owned by the linked record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-10-05","evidenceIds":["e13"],"note":"Article 22 of the ASTRID Act of 8 June 1998 has its current wording on the owner's duty from 5 October 2018 (Act of 15 July 2018, article 1). The Royal Decree with the criteria has been in force since 1 May 2014. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f25a5845-cf0b-4211-8ad0-106ab19dd0dc

- inputSha256: `9b296fe29b4d52f347d29e4ffee335412e53493dbd2bf8d555a34545134c61be`
- dependencyDigests: `{}`
- passages: programme-act-2006-12-27/p-d10d6343da8952cda0030075 (context), programme-act-2006-12-27/p-2abb0c90b0716c1e7bff40cc (cited), programme-act-2006-12-27/p-e2aa1f2b9222527f22a4189e (cited), programme-act-2006-12-27/p-2609d9a6aa28741b18f1bf4b (context), programme-act-2006-12-27/p-ae098b2f87ecc456bec4bbb1 (context), programme-act-2006-12-27/p-32fb0c4d6e5f9900838228e4 (cited), programme-act-2006-12-27/p-fbb20b225562a202705bfb59 (cited), programme-act-2006-12-27/p-ebf4260176f58a6228b75671 (context), programme-act-2006-12-27/p-2451785af2eaf4b45001c283 (cited), programme-act-2006-12-27/p-577b34ffebd96c6c280f17ec (context), programme-act-2006-12-27-fr/p-66040b870d2528b9e7f3a96c (context), programme-act-2006-12-27-fr/p-1eba9e25b0d7492a5e48327f (cited), programme-act-2006-12-27-fr/p-30f0acd0e796f2dc578587f8 (context), programme-act-2006-12-27-gazette/p-30f0cbaf29de39f2755181a6 (context), programme-act-2006-12-27-gazette/p-def3153e633d38b2c8109f1b (cited), programme-act-2006-12-27-gazette/p-efa66e8ced311b1489cb337c (context), programme-act-2006-12-27-gazette-fr/p-b2be164e692999709275516a (context), programme-act-2006-12-27-gazette-fr/p-494875a935f9e4ee1752cd9a (cited), programme-act-2006-12-27-gazette-fr/p-4f2a55aa76faedee84cf11b2 (context), limosa-royal-decree-2007-03-20/p-023be845464bc5a72615278a (cited), limosa-royal-decree-2007-03-20/p-92e2747bcaa214842902fd28 (cited), limosa-royal-decree-2007-03-20/p-b0ee9b76d7ce79af5da1b7fa (cited), limosa-royal-decree-2007-03-20/p-15e0a93c2735a945a8df770a (context), limosa-royal-decree-2007-03-20/p-d4495f87122afadeb081cf88 (context), limosa-royal-decree-2007-03-20/p-3ce913fdb589965d704d949f (context), limosa-royal-decree-2007-03-20/p-7eba38c3e8d5524148ea23f7 (cited), limosa-royal-decree-2007-03-20/p-6db3443ed1bdfcc1fd2c2304 (context), programme-act-2006-12-27/p-aeeef0ced697c0a0d1007aa8 (context), limosa-royal-decree-2007-03-20/p-f67faf5d2ec97be97c762f2c (context), limosa-royal-decree-2007-03-20/p-b70c63f626fb5743a6c2a04e (cited), limosa-royal-decree-2007-03-20/p-c78c15240845e3e908efda69 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f25a5845-cf0b-4211-8ad0-106ab19dd0dc","kind":"obligation","title":"Programme Act (I) 2006 arts. 153-154 (consolidated): a posted self-employed person in a risk sector (from 1 January 2019) makes the electronic Limosa declaration to RSVZ before starting, with fax or letter fallback and a new declaration before an extended posting ends","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"programme-act-2006-12-27","passageId":"p-2abb0c90b0716c1e7bff40cc","quote":"Voorafgaandelijk aan de uitoefening van een beroepsactiviteit door een zelfstandige gedetacheerd op het Belgische grondgebied moet deze of zijn lasthebber bij het Rijksinstituut voor de sociale verzekeringen der zelfstandigen een elektronische melding doen"},{"id":"e2","sourceId":"programme-act-2006-12-27","passageId":"p-2abb0c90b0716c1e7bff40cc","quote":"mogen zij deze zenden per fax of per brief aan het Rijksinstituut voor de sociale verzekeringen der zelfstandigen"},{"id":"e3","sourceId":"programme-act-2006-12-27","passageId":"p-2abb0c90b0716c1e7bff40cc","quote":"Indien de detachering langer duurt dan de initieel voorziene duur, moet de aangever voorafgaand aan het einde van de initieel voorziene duur van de detachering, een nieuwe melding doen."},{"id":"e4","sourceId":"programme-act-2006-12-27","passageId":"p-e2aa1f2b9222527f22a4189e","quote":"De Koning bepaalt de groepen gegevens die in de voorafgaande melding zoals bedoeld in artikel 150 moeten worden opgenomen."},{"id":"e5","sourceId":"programme-act-2006-12-27","passageId":"p-32fb0c4d6e5f9900838228e4","quote":"zonder er permanent te verblijven en die gewoonlijk werken op het grondgebied van een of meer andere landen dan Belgi"},{"id":"e6","sourceId":"programme-act-2006-12-27","passageId":"p-32fb0c4d6e5f9900838228e4","quote":"Risicosectoren : sectoren die vastgesteld worden door de Koning bij een besluit vastgesteld na overleg in de Ministerraad"},{"id":"e7","sourceId":"programme-act-2006-12-27","passageId":"p-32fb0c4d6e5f9900838228e4","quote":"(3)<W 2015-11-16/05, art. 47, 2), 026; Inwerkingtreding : 01-01-2019>"},{"id":"e8","sourceId":"programme-act-2006-12-27","passageId":"p-2abb0c90b0716c1e7bff40cc","quote":"(1)<W 2013-11-11/03, art. 6, 017; Inwerkingtreding : 01-07-2013>"},{"id":"e9","sourceId":"programme-act-2006-12-27","passageId":"p-2451785af2eaf4b45001c283","quote":"Dit hoofdstuk treedt in werking op 1 april 2007."},{"id":"e10","sourceId":"programme-act-2006-12-27","passageId":"p-e2aa1f2b9222527f22a4189e","quote":"Het Rijksinstituut voor de sociale verzekeringen der zelfstandigen bepaalt de inhoud van deze groepen gegevens."},{"id":"e11","sourceId":"programme-act-2006-12-27-fr","passageId":"p-1eba9e25b0d7492a5e48327f","quote":"Art. 154. Le Roi détermine les groupes de données qui doivent figurer dans la déclaration préalable visée à l'article 153."},{"id":"e12","sourceId":"programme-act-2006-12-27-gazette","passageId":"p-def3153e633d38b2c8109f1b","quote":"Art. 154. De Koning bepaalt de groepen gegevens die in de voorafgaande melding zoals bedoeld in artikel 150 moeten worden opgenomen."},{"id":"e13","sourceId":"programme-act-2006-12-27-gazette-fr","passageId":"p-494875a935f9e4ee1752cd9a","quote":"Art. 154. Le Roi détermine les groupes de données qui doivent figurer dans la déclaration préalable visée à l'article 153."},{"id":"e14","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-92e2747bcaa214842902fd28","quote":"De risicosectoren als bedoeld in artikel 137, 6"},{"id":"e15","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-92e2747bcaa214842902fd28","quote":"bouwactiviteiten: de werkzaamheden vermeld in artikel 20, "},{"id":"e16","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-92e2747bcaa214842902fd28","quote":"voor zover deze activiteit ook binnen het toepassingsgebied van "},{"id":"e17","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-b0ee9b76d7ce79af5da1b7fa","quote":"(1)<KB 2018-12-21/16, art. 2, 007; Inwerkingtreding : 01-01-2019>"},{"id":"e18","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-023be845464bc5a72615278a","quote":"van gedetacheerde zelfstandigen worden uit het toepassingsgebied van het Hoofdstuk 8 van Titel IV van de programmawet (I) van 27 december 2006 gesloten :"},{"id":"e19","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-023be845464bc5a72615278a","quote":"wanneer de duur van de bedoelde werken niet meer dan acht dagen bedraagt. Deze afwijking geldt evenwel niet voor activiteiten in de bouwsector, zoals hierna gedefinieerd;"},{"id":"e20","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-023be845464bc5a72615278a","quote":"voorzover de duur van het verblijf, nodig voor hun activiteiten, geen 5 dagen per kalendermaand overschrijdt;"},{"id":"e21","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-023be845464bc5a72615278a","quote":"(1)<KB 2018-12-21/16, art. 1, 007; Inwerkingtreding : 01-01-2019>"},{"id":"e22","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-7eba38c3e8d5524148ea23f7","quote":"In de zin van dit besluit wordt verstaan onder activiteiten in de bouwsector : alle activiteiten in de bouwsector die betrekking hebben op van nature onroerende goederen of op onroerende goederen door incorporatie"},{"id":"e23","sourceId":"programme-act-2006-12-27","passageId":"p-fbb20b225562a202705bfb59","quote":"De Koning kan ook, in voorkomend geval, onder de voorwaarden die Hij bepaalt,"},{"id":"e24","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-b70c63f626fb5743a6c2a04e","quote":"tekstbijwerking tot 10-11-2022"}],"actor":{"text":"A self-employed person posted to Belgian territory, or that person's agent. Since 1 January 2019 a posted self-employed person is one who works temporarily or partly in Belgium in a risk sector designated by royal decree, without residing permanently and usually working outside Belgium, or who comes from abroad to work or settle temporarily in such a sector (art. 137, 6° and 8°).","evidenceIds":["e1","e5","e6","e7"]},"action":{"text":"Before starting the professional activity in Belgium, makes an electronic prior declaration (Limosa) to RSVZ with the data groups set by the King, whose content RSVZ defines.","evidenceIds":["e1","e4","e10","e11","e12","e13"]},"conditions":[{"text":"If electronic filing is impossible, the declaration may be sent by fax or letter to RSVZ under its arrangements.","evidenceIds":["e2"]},{"text":"Risk sectors (art. 137, 6°) are set by royal decree of 20 March 2007 art. 3 (from 1 January 2019): construction activities are the works listed in art. 20 § 2 of VAT royal decree no. 1, but only where the activity also falls within the scope of one of four listed joint-committee provisions (royal decrees of 18 May 1973 art. 1, 4 March 1975 art. 1, 5 July 1978 art. 1 § 1, 1) and 13 March 1985 art. 1, 1)); both tests are cumulative. Meat-sector activities in approved establishments (2°) and cleaning activities (3°) are the other risk sectors. Records: lk-88bfb069-9fc6-4654-89cf-681963ecfae8, lk-f77164ce-01a4-4c8a-b8c7-1229f386296f.","evidenceIds":["e6","e7","e14","e15","e16","e17","e24"]}],"exceptions":[{"text":"Royal decree of 20 March 2007 art. 2 (made under art. 138, third paragraph) excludes these categories of posted self-employed persons from the whole chapter: 1° initial assembly or first installation of supplied goods by the supplying self-employed person for at most eight days, which does not apply to activities in the construction sector as defined in art. 10; 2° urgent maintenance or repair of machines or equipment the person supplied, for a stay of at most 5 days per calendar month; 3° self-employed persons without main residence in Belgium giving or attending conferences; 4° such persons attending closed meetings (at most 60 days per calendar year and 20 consecutive days per meeting); 8° business people staying at most 5 days per calendar month; 9° company directors and officers attending boards and general meetings, at most 5 days per calendar month. Points 5°-7° were repealed from 1 January 2019. Record: lk-293d35e4-72e3-423f-ad1d-48a9e376bc96.","evidenceIds":["e23","e18","e19","e20","e21","e22","e24"]}],"timing":[{"text":"Before the activity starts; if the posting lasts longer than initially planned, a new declaration before the end of the initially planned duration. Chapter in force 1 April 2007; consolidated wording after the Act of 11 November 2013 (from 1 July 2013); risk-sector limitation of the definition from 1 January 2019.","evidenceIds":["e1","e3","e7","e8","e9"]}],"limitations":["Research package rq-961af47ce79863919bdd4fd6384f98d6. Real articles: art. 153 and art. 154, read with art. 137, 6° and 8° (context).","Sources: Justel consolidated Dutch text of the Programme Act (I) of 27 December 2006 (dossier 2006-12-27/30), text updated to 4 June 2024, and Justel consolidated text of the royal decree of 20 March 2007 executing its Chapter 8 (dossier 2007-03-20/31), text updated to 10 November 2022 (headers of the archived copies); amendments after those dates were not checked. The Act is legislation; the royal decree executes it and is generally binding.","Art. 154 (Dutch) refers to 'artikel 150', meaning art. 153: the French consolidated text (programme-act-2006-12-27-fr) reads 'l'article 153', and the bill's history shows a Dutch renumbering slip (see lk-c1d6b229, which records the same cross-reference issue in the original text). The original Gazette text of 28 December 2006 has the same wording in both languages (programme-act-2006-12-27-gazette p-def3153e633d38b2c8109f1b and programme-act-2006-12-27-gazette-fr p-494875a935f9e4ee1752cd9a, checked 9 December 2026). Neither erratum of 2007 (24 January: arts. 13, 29, 30, 38; 23 February: art. 150) corrected it. Existing proposition lk-36a0ac7a reads art. 153 in the original 2006 text, before the risk-sector limitation; this proposition adds the consolidated scope. Art. 154 (data groups) is evidenced by e4, e11, e12 and e13; the cross-reference note formerly listed as a condition is kept here.","The contents of art. 20 § 2 of VAT royal decree no. 1 and of the joint-committee decrees cited by royal decree art. 3, 1° are not restated here; whether a given construction activity meets both tests is set out in lk-88bfb069-9fc6-4654-89cf-681963ecfae8.","Some quotes stop before a sign that an earlier extraction had decoded wrongly, so article numbers such as 2° are partly paraphrased in the claims.","For Flie: a company that hires a foreign self-employed subcontractor working in Belgium should check the self-employed L-1 receipt where the activity is in a risk sector.","LR5 improvement 2026-12-16: two blind Opus reviews (run-lr5-opus-w13-8ada-a/-b) found that exceptions were empty and the risk-sector decree was called unread, although the royal decree of 20 March 2007 is archived. A condition now states the cumulative art. 3 risk-sector test, the exceptions state the art. 2 exclusions (with the construction carve-out of the eight-day assembly exclusion, art. 10), the art. 150/153 cross-reference note moved from conditions to limitations, and the source line names the decree.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from programme-act-2006-12-27-fr, programme-act-2006-12-27-gazette-fr wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-01-01","evidenceIds":["e7","e17","e21"],"note":"The amendment notes in the Programme Act of 27 December 2006 and the Limosa Royal Decree of 20 March 2007 give 1 January 2019 for the latest changes to the parts relied on. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f6ab9fb8-392a-4eb3-8786-0f7312e17667

- inputSha256: `b55ae716afc3650d294a5253f4007f02517553016ea345a4001db91f42eec54a`
- dependencyDigests: `{}`
- passages: programme-act-2006-12-27/p-551e07b5f5dfff13ca796013 (context), programme-act-2006-12-27/p-53f4d577d01610752fb647a8 (cited), programme-act-2006-12-27/p-e7119f362778e61cd9ccc021 (context), programme-act-2006-12-27/p-ae098b2f87ecc456bec4bbb1 (context), programme-act-2006-12-27/p-32fb0c4d6e5f9900838228e4 (cited), programme-act-2006-12-27/p-fbb20b225562a202705bfb59 (cited), programme-act-2006-12-27/p-ebf4260176f58a6228b75671 (context), programme-act-2006-12-27/p-2451785af2eaf4b45001c283 (cited), programme-act-2006-12-27/p-577b34ffebd96c6c280f17ec (context), programme-act-2006-12-27/p-aeeef0ced697c0a0d1007aa8 (context), limosa-royal-decree-2007-03-20/p-7fb2897352be7e2694df91f9 (context), limosa-royal-decree-2007-03-20/p-d4495f87122afadeb081cf88 (cited), limosa-royal-decree-2007-03-20/p-023be845464bc5a72615278a (context), limosa-royal-decree-2007-03-20/p-33a20ccffeca2ab946a4ff73 (cited), limosa-royal-decree-2007-03-20/p-13461db86d1b0f1c0c8a5cf2 (cited), limosa-royal-decree-2007-03-20/p-3ce913fdb589965d704d949f (context), limosa-royal-decree-2007-03-20/p-37df9272ebb51d2fc1e540d9 (context), limosa-royal-decree-2007-03-20/p-f67faf5d2ec97be97c762f2c (context), limosa-royal-decree-2007-03-20/p-b70c63f626fb5743a6c2a04e (cited), limosa-royal-decree-2007-03-20/p-c78c15240845e3e908efda69 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f6ab9fb8-392a-4eb3-8786-0f7312e17667","kind":"obligation","title":"Programme Act (I) 2006 art. 141 (consolidated): the Belgian user or client, directly or through subcontracting, electronically reports to RSZ before work starts the identity of posted employees who cannot show the Limosa receipt","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"programme-act-2006-12-27","passageId":"p-53f4d577d01610752fb647a8","quote":"Iedere persoon bij wie of voor wie door personen bedoeld in artikel 137, 2"},{"id":"e2","sourceId":"programme-act-2006-12-27","passageId":"p-53f4d577d01610752fb647a8","quote":"rechtstreeks of via onderaanneming werkzaamheden verricht worden, moet via elektronische weg, voorafgaand aan het begin van de tewerkstelling van deze personen, de identiteitsgegevens van deze personen die niet in de mogelijkheid zijn het ontvangstbewijs afgeleverd overeenkomstig artikel 139, vierde lid van dit hoofdstuk, voor te leggen, melden aan de Rijksdienst voor Sociale Zekerheid"},{"id":"e3","sourceId":"programme-act-2006-12-27","passageId":"p-53f4d577d01610752fb647a8","quote":"Zodra de melding bedoeld in het vorige lid is uitgevoerd, ontvangt de aangever een ontvangstbewijs"},{"id":"e4","sourceId":"programme-act-2006-12-27","passageId":"p-53f4d577d01610752fb647a8","quote":"De Koning kan de personen aanduiden die vrijgesteld zijn van deze verplichting."},{"id":"e5","sourceId":"programme-act-2006-12-27","passageId":"p-53f4d577d01610752fb647a8","quote":"(1)<W 2013-11-11/03, art. 5, 017; Inwerkingtreding : 01-07-2013>"},{"id":"e6","sourceId":"programme-act-2006-12-27","passageId":"p-32fb0c4d6e5f9900838228e4","quote":"gedetacheerde werknemers : de personen bedoeld in punt 1"},{"id":"e7","sourceId":"programme-act-2006-12-27","passageId":"p-2451785af2eaf4b45001c283","quote":"Dit hoofdstuk treedt in werking op 1 april 2007."},{"id":"e8","sourceId":"programme-act-2006-12-27","passageId":"p-fbb20b225562a202705bfb59","quote":"De Koning kan, in voorkomend geval, onder de voorwaarden die Hij bepaalt,"},{"id":"e9","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-d4495f87122afadeb081cf88","quote":"van gedetacheerde werknemers worden uit het toepassingsgebied van het Hoofdstuk 8 van Titel IV van de programmawet (I) van 27 december 2006 gesloten :"},{"id":"e10","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-d4495f87122afadeb081cf88","quote":"wanneer de duur van de bedoelde werken niet meer dan acht dagen bedraagt. Deze afwijking geldt evenwel niet voor activiteiten in de bouwsector, zoals hierna gedefinieerd;"},{"id":"e11","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-d4495f87122afadeb081cf88","quote":"mits hun verblijf nodig voor de activiteiten, niet meer dan 5 dagen per kalendermaand bedraagt;"},{"id":"e12","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-13461db86d1b0f1c0c8a5cf2","quote":"elke natuurlijke persoon, indien de tewerkstelling van de gedetacheerde werknemers of zelfstandigen bedoeld in artikel 141 of 155 van voornoemde programmawet van 27 december 2006 voor strikt private doeleinden geschiedt."},{"id":"e13","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-33a20ccffeca2ab946a4ff73","quote":"De melding bedoeld in artikelen 141 en 155 van voornoemde programmawet van 27 december 2006 bevat de volgende gegevens"},{"id":"e14","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-b70c63f626fb5743a6c2a04e","quote":"tekstbijwerking tot 10-11-2022"},{"id":"e15","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-d4495f87122afadeb081cf88","quote":"(1)<KB 2022-07-30/07, art. 2, 008; Inwerkingtreding : 02-02-2022>"}],"actor":{"text":"Every person with or for whom posted employees (art. 137, 2°) perform work, directly or through subcontracting (the end user or client).","evidenceIds":["e1","e2","e6"]},"action":{"text":"Reports electronically to RSZ the identity data of posted employees who cannot present the Limosa acknowledgement of receipt, and receives a receipt for that report. The report contains the data of royal decree of 20 March 2007 art. 7 (identification of the declarant, of the posted employee and of the employer).","evidenceIds":["e2","e3","e13"]},"conditions":[{"text":"Applies only to posted employees within the scope of the chapter who cannot show the receipt issued under art. 139, fourth paragraph.","evidenceIds":["e2"]}],"exceptions":[{"text":"Royal decree of 20 March 2007 art. 8 exempts every natural person when the posted workers or self-employed persons work for him or her for strictly private purposes (for example a private household client); a construction company acting for its business is not covered (lk-9e090a82-f863-4b13-b302-12c5aa2e9160). The power to exempt is in art. 141, last paragraph.","evidenceIds":["e4","e12","e14"]},{"text":"Categories of posted employees excluded from the chapter by royal decree of 20 March 2007 art. 1 (made under art. 138, second paragraph) need no Limosa declaration, so a missing receipt for them does not trigger this report: for example international transport (unless cabotage outside road transport), specialised technicians doing urgent repairs of machinery supplied by their foreign employer for at most 5 days per calendar month, and closed meetings. The eight-day assembly and installation exclusion does not apply to construction activities (art. 1, 2°, and art. 10). Records: lk-64f26606-534d-467d-889d-16e7930340c6 (1°-5°) and the successors of the split lk-d2e06824-c770-4fa7-b0c5-45f93ca6e68b (6°-11°).","evidenceIds":["e8","e9","e10","e11","e14"]}],"timing":[{"text":"Before the start of the posted employees' work. Chapter in force from 1 April 2007; trainees were removed from this article from 1 July 2013 (Act of 11 November 2013).","evidenceIds":["e2","e5","e7"]}],"limitations":["Research package rq-961af47ce79863919bdd4fd6384f98d6. Real article: art. 141 in the consolidated text.","Sources: Justel consolidated Dutch text of the Programme Act (I) of 27 December 2006 (dossier 2006-12-27/30), text updated to 4 June 2024, and Justel consolidated text of the royal decree of 20 March 2007 executing its Chapter 8 (dossier 2007-03-20/31), text updated to 10 November 2022 (headers of the archived copies); amendments after those dates were not checked. The Act is legislation; the royal decree executes it and is generally binding.","Existing proposition lk-3c848726 reads the original 2006 text (which also covered trainees) and lk-1ba03ece reads the RSZ instructions; this proposition records the consolidated wording without trainees. The King sets the modalities and data groups, RSZ their content (third and fourth paragraphs, not separately claimed).","The extracted text renders accented characters and the section and degree signs as a replacement character; quotes keep it or stop before it, so article numbers such as 2° are partly paraphrased in the claims.","For Flie: when a construction company engages a foreign subcontractor with posted staff, it should check each worker's L-1 receipt before work starts and otherwise make the report; Flie may record the check, but must not claim the report was made without RSZ's receipt.","lk-1ba03ece-a18f-4b53-ba04-6ee971a44f32 reads the same consolidated art. 141 with RSZ instructions 2026/4 as explanation; the two overlap. This record is the statute-only reading with the royal decree; no typed relationship is recorded (schema 1.1.0).","LR5 improvement 2026-12-16: two blind Opus reviews (run-lr5-opus-w13-8ada-a/-b) found that the record left the exemption power as unread and stated the report for every posted employee without a receipt, although the royal decree of 20 March 2007 is archived. The exceptions now state the art. 8 private-purpose exemption and the art. 1 exclusions from the chapter, the action names the art. 7 data, and the overlap with lk-1ba03ece is noted.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-02-02","evidenceIds":["e15"],"note":"The current wording of article 1, 1° of the Limosa Royal Decree of 20 March 2007 has effect from 2 February 2022; the amending decree is dated 30 July 2022. This is the latest start among the texts relied on. The reporting duty in the Programme Act of 27 December 2006 is older, so an earlier wording applied before this date. Any social security web page cited is undated."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-19248318-85b3-4c14-b4ed-e8bcdcaa0bb7

- inputSha256: `2998566357a406bb5a15ca269ba1fee874652ddb0c6d0fc1180859af7402bec8`
- dependencyDigests: `{}`
- passages: programme-act-2006-12-27-fr/p-270644a46b7c5996a2bad960 (context), programme-act-2006-12-27-fr/p-0c5e6089e2a9b7d9eb7f2000 (cited), programme-act-2006-12-27-fr/p-3cfb19c555473f239bd16bd4 (context), programme-act-2006-12-27/p-2580b30d47aef9daa76dee34 (context), programme-act-2006-12-27/p-ffd948d6158d0332701825ef (cited), programme-act-2006-12-27/p-94bf4ad3df8fccfbc363b83f (context), programme-act-2006-12-27-fr/p-5f92d0ee8d6788ec41de82d5 (context), programme-act-2006-12-27-fr/p-8b6060a70f20545a4c9d47b4 (cited), programme-act-2006-12-27-fr/p-6dea974edb3aceb0d86a6672 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-19248318-85b3-4c14-b4ed-e8bcdcaa0bb7","kind":"financial","title":"Programme Act (I) of 27 December 2006, art. 121: compensation for mesothelioma can be fully combined with any other social benefit","jurisdiction":"BE","regulatoryIds":["REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e1","sourceId":"programme-act-2006-12-27-fr","passageId":"p-0c5e6089e2a9b7d9eb7f2000","quote":"L'intervention du Fonds amiante en faveur des victimes du mésothéliome est intégralement cumulable avec toute prestation sociale, accordée en vertu d'une législation belge ou étrangère."},{"id":"e2","sourceId":"programme-act-2006-12-27","passageId":"p-ffd948d6158d0332701825ef","quote":"Dit hoofdstuk treedt in werking op 1 april 2007"},{"id":"e3","sourceId":"programme-act-2006-12-27-fr","passageId":"p-8b6060a70f20545a4c9d47b4","quote":"(2)<AR 2017-11-23/22, art. 225, 032; En vigueur : 01-01-2017>"}],"actor":{"text":"The Asbestos Fund, set up within Fedris.","evidenceIds":["e1"]},"action":{"text":"Pays the compensation in full alongside any other social benefit granted under Belgian or foreign legislation.","evidenceIds":["e1"]},"conditions":[{"text":"The victim has mesothelioma.","evidenceIds":["e1"]}],"timing":[{"text":"The chapter entered into force on 1 April 2007.","evidenceIds":["e2"]}],"limitations":["The archived Dutch text says \"elke andere uitkering\" and the archived French text \"toute prestation sociale\". Whether damages paid by a liable party are covered by this paragraph is not stated.","The benefit is paid by the Fund. The record creates no duty for an employer.","Read in the archived Dutch and French consolidations of the Programme Act (I) of 27 December 2006. The Dutch copy was updated to 4 June 2024. The Official Gazette texts of the amending acts and later amendments were not read.","Split on 24 December 2026 from lk-c76a76de-f1ba-43c6-a357-aa779370d306; this record states only the full combination for mesothelioma (art. 121, first paragraph).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-c76a76de-f1ba-43c6-a357-aa779370d306","evidenceIds":["e1"],"note":"Atomic successor: the full combination for mesothelioma (art. 121, first paragraph)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-01-01","evidenceIds":["e3"],"note":"The record describes the Asbestos Fund as set up within Fedris. That wording of art. 113 of the Programme Act (I) of 27 December 2006 applies from 1 January 2017 (royal decree of 23 November 2017, art. 225). The entitlement itself is older, so an earlier wording applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-262168ae-d4cf-47a8-8c10-73ed74866923

- inputSha256: `93898a81801f6cfddf8e1cab7451060f49bbbbc258354fc78849115e4f273d7a`
- dependencyDigests: `{"lk-6b377f42-77a7-401e-ba73-9e498a9c79db": "6eee76071bae03aeccbfa01b35c6dd291031184cdf6972de2987066e8914e99c"}`
- passages: programme-act-2006-12-27-fr/p-658f675f0604877cbfd5d809 (context), programme-act-2006-12-27-fr/p-7eb190e7f6197759aa74b6eb (cited), programme-act-2006-12-27-fr/p-1ab5f0f7007b6d3d68729500 (context), programme-act-2006-12-27/p-2580b30d47aef9daa76dee34 (context), programme-act-2006-12-27/p-ffd948d6158d0332701825ef (cited), programme-act-2006-12-27/p-94bf4ad3df8fccfbc363b83f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-262168ae-d4cf-47a8-8c10-73ed74866923","kind":"obligation","title":"Programme Act (I) of 27 December 2006, art. 119, § 2: applicants to the Asbestos Fund prove exposure to asbestos in Belgium","jurisdiction":"BE","regulatoryIds":["REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e1","sourceId":"programme-act-2006-12-27-fr","passageId":"p-7eb190e7f6197759aa74b6eb","quote":"Les demandeurs doivent apporter la preuve de l'exposition au risque de l'amiante en Belgique."},{"id":"e2","sourceId":"programme-act-2006-12-27-fr","passageId":"p-7eb190e7f6197759aa74b6eb","quote":"Sauf dans le cas où le demandeur est atteint du mésothéliome, la preuve doit être apportée au regard des critères d'exposition au risque de l'amiante ou des critères de diagnostic tels que déterminés par [1 Fedris]1."},{"id":"e3","sourceId":"programme-act-2006-12-27-fr","passageId":"p-7eb190e7f6197759aa74b6eb","quote":"Le Roi, par arrêté délibéré en Conseil des ministres, et après avis du Comité de gestion, peut, pour l'application du présent chapitre, fixer les critères visés à l'alinéa précédent. Les critères d'exposition peuvent différer suivant le type d'exposition au risque."},{"id":"e4","sourceId":"programme-act-2006-12-27","passageId":"p-ffd948d6158d0332701825ef","quote":"Dit hoofdstuk treedt in werking op 1 april 2007"},{"id":"e5","sourceId":"programme-act-2006-12-27-fr","passageId":"p-7eb190e7f6197759aa74b6eb","quote":"(1)<AR 2017-11-23/22, art. 226, 032; En vigueur : 01-01-2017>"}],"actor":{"text":"The applicant.","evidenceIds":["e1"]},"action":{"text":"Proves exposure to the asbestos risk in Belgium.","evidenceIds":["e1"]},"conditions":[{"text":"The proof is given against the exposure criteria or the diagnostic criteria set by Fedris.","evidenceIds":["e2"]},{"text":"The King may set these criteria by decree after advice of the management committee. The exposure criteria may differ by type of exposure.","evidenceIds":["e3"]}],"exceptions":[{"text":"An applicant who has mesothelioma does not have to meet the exposure or diagnostic criteria. Exposure in Belgium still has to be proven.","evidenceIds":["e2","e1"]}],"timing":[{"text":"The chapter entered into force on 1 April 2007.","evidenceIds":["e4"]}],"limitations":["The criteria set by Fedris were not read and are UNKNOWN here.","The benefit is paid by the Fund. The record creates no duty for an employer.","Read in the archived Dutch and French consolidations of the Programme Act (I) of 27 December 2006. The Dutch copy was updated to 4 June 2024. The Official Gazette texts of the amending acts and later amendments were not read.","Split on 24 December 2026 from lk-b31ac0fa-6683-4d5d-b3d8-0b4bb365d6e6; this record states only the proof of exposure (art. 119, § 2).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-b31ac0fa-6683-4d5d-b3d8-0b4bb365d6e6","evidenceIds":["e1"],"note":"Atomic successor: the proof of exposure (art. 119, § 2)."},{"type":"DEPENDS_ON","target":"lk-6b377f42-77a7-401e-ba73-9e498a9c79db","evidenceIds":["e1"],"note":"Applies to applicants with a disease of art. 118."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-01-01","evidenceIds":["e5"],"note":"Start of the present wording of art. 119 of the Programme Act (I) of 27 December 2006, which names Fedris (royal decree of 23 November 2017, art. 226, with effect from 1 January 2017). The rule itself is older: the chapter applies from 1 April 2007 (art. 133)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-49b60ea9-4978-46ac-987a-26d07ca4079d

- inputSha256: `d32404c31df00be2842a950f3fc2cac2608717c9c4c2ce16421c25bed7190061`
- dependencyDigests: `{"lk-6b377f42-77a7-401e-ba73-9e498a9c79db": "6eee76071bae03aeccbfa01b35c6dd291031184cdf6972de2987066e8914e99c"}`
- passages: programme-act-2006-12-27-fr/p-7eb190e7f6197759aa74b6eb (context), programme-act-2006-12-27-fr/p-1ab5f0f7007b6d3d68729500 (cited), programme-act-2006-12-27-fr/p-270644a46b7c5996a2bad960 (cited), programme-act-2006-12-27-fr/p-0c5e6089e2a9b7d9eb7f2000 (context), programme-act-2006-12-27-fr/p-5f92d0ee8d6788ec41de82d5 (context), programme-act-2006-12-27-fr/p-8b6060a70f20545a4c9d47b4 (cited), programme-act-2006-12-27-fr/p-6dea974edb3aceb0d86a6672 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-49b60ea9-4978-46ac-987a-26d07ca4079d","kind":"financial","title":"Programme Act (I) of 27 December 2006, art. 120, § 1: additional compensation from the Asbestos Fund when the victim regularly needs help from another person","jurisdiction":"BE","regulatoryIds":["REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e1","sourceId":"programme-act-2006-12-27-fr","passageId":"p-1ab5f0f7007b6d3d68729500","quote":"Si la personne atteinte de la maladie visée à l'article 118 requiert absolument et normalement, de par son état, l'assistance d'une autre personne, elle peut prétendre, à partir du jour où la demande est introduite, à une intervention complémentaire, fixée en fonction du degré de nécessité de cette assistance, sur la base du revenu minimum mensuel moyen garanti tel que fixé pour un travailleur à temps plein par convention collective de travail conclue au sein du Conseil national du travail et applicable à la date d'octroi de l'intervention complémentaire pour autant que cette personne ne bénéficie pas d'une indemnisation pour la même affection en vertu des lois relatives à la prévention des dommages résultant des maladies professionnelles et à la réparation des dommages résultant de celles-ci, coordonnées le 3 juin 1970, ou de la loi du 3 juillet 1967 sur la prévention ou la réparation des dommages résultant des accidents du travail, des accidents survenus sur le chemin du travail et des maladies professionnelles dans le secteur public."},{"id":"e2","sourceId":"programme-act-2006-12-27-fr","passageId":"p-270644a46b7c5996a2bad960","quote":"(1)<L 2014-02-26/08, art. 2, 019; En vigueur : 01-04-2014>"},{"id":"e3","sourceId":"programme-act-2006-12-27-fr","passageId":"p-8b6060a70f20545a4c9d47b4","quote":"(2)<AR 2017-11-23/22, art. 225, 032; En vigueur : 01-01-2017>"}],"actor":{"text":"The Asbestos Fund, set up within Fedris.","evidenceIds":["e1"]},"action":{"text":"Pays an additional compensation set according to how far the help is needed.","evidenceIds":["e1"]},"conditions":[{"text":"The condition of the person with a disease of art. 118 makes the regular help of another person absolutely necessary.","evidenceIds":["e1"]}],"exceptions":[{"text":"There is no additional compensation if the person receives compensation for the same condition under the coordinated occupational diseases laws of 3 June 1970 or the Act of 3 July 1967 for the public sector.","evidenceIds":["e1"]}],"timing":[{"text":"Can be claimed from the day of the application.","evidenceIds":["e1"]},{"text":"Applies from 1 April 2014 (Act of 26 February 2014).","evidenceIds":["e2"]}],"quantities":[{"text":"Calculated on the guaranteed average minimum monthly income for a full-time worker, set by collective agreement in the National Labour Council and applicable on the date of award.","evidenceIds":["e1"]}],"limitations":["The amount of the minimum income and the method for measuring the need for help were not read.","The benefit is paid by the Fund. The record creates no duty for an employer.","Read in the archived Dutch and French consolidations of the Programme Act (I) of 27 December 2006. The Dutch copy was updated to 4 June 2024. The Official Gazette texts of the amending acts and later amendments were not read.","Split on 24 December 2026 from lk-b31ac0fa-6683-4d5d-b3d8-0b4bb365d6e6; this record states only the compensation for help by another person (art. 120, § 1).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-b31ac0fa-6683-4d5d-b3d8-0b4bb365d6e6","evidenceIds":["e1"],"note":"Atomic successor: the compensation for help by another person (art. 120, § 1)."},{"type":"DEPENDS_ON","target":"lk-6b377f42-77a7-401e-ba73-9e498a9c79db","evidenceIds":["e1"],"note":"The compensation presupposes a disease of art. 118."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-01-01","evidenceIds":["e3"],"note":"The record describes the Asbestos Fund as set up within Fedris. That wording of art. 113 of the Programme Act (I) of 27 December 2006 applies from 1 January 2017 (royal decree of 23 November 2017, art. 225). The entitlement itself is older, so an earlier wording applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6b377f42-77a7-401e-ba73-9e498a9c79db

- inputSha256: `6eee76071bae03aeccbfa01b35c6dd291031184cdf6972de2987066e8914e99c`
- dependencyDigests: `{}`
- passages: programme-act-2006-12-27-fr/p-ef9a74e9026a155273a6102d (context), programme-act-2006-12-27-fr/p-658f675f0604877cbfd5d809 (cited), programme-act-2006-12-27-fr/p-7eb190e7f6197759aa74b6eb (context), programme-act-2006-12-27/p-e64b9a7ea280b2fc2c05d056 (context), programme-act-2006-12-27/p-6fdc9ccd29811a01a3e27779 (cited), programme-act-2006-12-27/p-e5b33c7758c2bc53eba3362a (context), programme-act-2006-12-27/p-2580b30d47aef9daa76dee34 (context), programme-act-2006-12-27/p-ffd948d6158d0332701825ef (cited), programme-act-2006-12-27/p-94bf4ad3df8fccfbc363b83f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6b377f42-77a7-401e-ba73-9e498a9c79db","kind":"definition","title":"Programme Act (I) of 27 December 2006, art. 118: which asbestos-related diseases give access to compensation from the Asbestos Fund","jurisdiction":"BE","regulatoryIds":["REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e1","sourceId":"programme-act-2006-12-27-fr","passageId":"p-658f675f0604877cbfd5d809","quote":"Peuvent prétendre à l'intervention du Fonds amiante, dans les conditions prévues par ou en vertu de la présente loi, les personnes - et les ayants droit de ces personnes - atteintes :"},{"id":"e2","sourceId":"programme-act-2006-12-27-fr","passageId":"p-658f675f0604877cbfd5d809","quote":"1° de mesothéliome;"},{"id":"e3","sourceId":"programme-act-2006-12-27-fr","passageId":"p-658f675f0604877cbfd5d809","quote":"2° d'asbestose;"},{"id":"e4","sourceId":"programme-act-2006-12-27-fr","passageId":"p-658f675f0604877cbfd5d809","quote":"4° de cancer du larynx provoqué par l'amiante;"},{"id":"e5","sourceId":"programme-act-2006-12-27-fr","passageId":"p-658f675f0604877cbfd5d809","quote":"5° de cancer du poumon provoqué par l'amiante;"},{"id":"e6","sourceId":"programme-act-2006-12-27-fr","passageId":"p-658f675f0604877cbfd5d809","quote":"6° de cancer de l'ovaire provoqué par l'amiante."},{"id":"e7","sourceId":"programme-act-2006-12-27-fr","passageId":"p-658f675f0604877cbfd5d809","quote":"3° d'autres maladies déterminées par le Roi, par arrêté délibéré en Conseil des ministres, et dont il est démontré qu'elles sont causées de façon déterminante par une exposition à l'amiante."},{"id":"e8","sourceId":"programme-act-2006-12-27-fr","passageId":"p-658f675f0604877cbfd5d809","quote":"En ce qui concerne les maladies visées aux points [2 4° à 6°]2, l'intervention du Fonds amiante suppose une exposition à l'amiante équivalente à celle qui est exigée pour la reconnaissance de ces affections en tant que maladies professionnelles."},{"id":"e9","sourceId":"programme-act-2006-12-27","passageId":"p-6fdc9ccd29811a01a3e27779","quote":"bedoelde ziekten wordt met het oog op de tegemoetkoming van het Asbestfonds verondersteld dat het slachtoffer op gelijkaardige wijze aan asbest werd blootgesteld als vereist voor de erkenning van deze aandoeningen als beroepsziekten."},{"id":"e10","sourceId":"programme-act-2006-12-27","passageId":"p-ffd948d6158d0332701825ef","quote":"Dit hoofdstuk treedt in werking op 1 april 2007"},{"id":"e11","sourceId":"programme-act-2006-12-27-fr","passageId":"p-658f675f0604877cbfd5d809","quote":"(1)<L 2019-05-05/07, art. 3, 035; En vigueur : 01-06-2019>"},{"id":"e12","sourceId":"programme-act-2006-12-27-fr","passageId":"p-658f675f0604877cbfd5d809","quote":"(2)<L 2022-06-14/14, art. 2, 043; En vigueur : 19-08-2022>"}],"actor":{"text":"The person who has the disease, or that person's dependants and other entitled persons (ayants droit).","evidenceIds":["e1"]},"action":{"text":"Can claim compensation from the Asbestos Fund.","evidenceIds":["e1"]},"conditions":[{"text":"The person has mesothelioma or asbestosis.","evidenceIds":["e2","e3"]},{"text":"Or the person has cancer of the larynx or of the lung caused by asbestos.","evidenceIds":["e4","e5"]},{"text":"Or the person has ovarian cancer caused by asbestos.","evidenceIds":["e6"]},{"text":"Or the person has another disease designated by the King, which is proven to be decisively caused by exposure to asbestos.","evidenceIds":["e7"]},{"text":"For cancer of the larynx and of the lung, compensation presupposes exposure to asbestos similar to that required to recognise the disease as an occupational disease.","evidenceIds":["e8","e9"]}],"timing":[{"text":"The chapter entered into force on 1 April 2007.","evidenceIds":["e10"]},{"text":"Cancer of the larynx and of the lung were added from 1 June 2019.","evidenceIds":["e11"]},{"text":"Ovarian cancer was added from 19 August 2022.","evidenceIds":["e12"]}],"limitations":["Whether the rule on similar exposure also covers ovarian cancer is UNKNOWN. The archived French text refers to points 4° to 6°, the archived Dutch text to points 4° and 5° only. The Official Gazette text of the Act of 14 June 2022 is needed in both languages.","No royal decree designating other diseases under point 3° was found among the texts read.","The benefit is paid by the Fund. The record creates no duty for an employer.","Read in the archived Dutch and French consolidations of the Programme Act (I) of 27 December 2006. The Dutch copy was updated to 4 June 2024. The Official Gazette texts of the amending acts and later amendments were not read.","Split on 24 December 2026 from lk-b31ac0fa-6683-4d5d-b3d8-0b4bb365d6e6; this record states only the eligible diseases (art. 118).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-b31ac0fa-6683-4d5d-b3d8-0b4bb365d6e6","evidenceIds":["e1"],"note":"Atomic successor: the eligible diseases (art. 118)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-08-19","evidenceIds":["e12"],"note":"Latest amendment marker on art. 118 of the Programme Act (I) of 27 December 2006 (Act of 14 June 2022, art. 2). Earlier wordings applied before this date; the chapter applies from 1 April 2007 (art. 133)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-746483ae-48dd-404b-b05a-cfb626d20046

- inputSha256: `3d007cfb74321c6eda48640da15ac2bb42e8621bb79ca73456108fb7074336cb`
- dependencyDigests: `{"lk-6b377f42-77a7-401e-ba73-9e498a9c79db": "6eee76071bae03aeccbfa01b35c6dd291031184cdf6972de2987066e8914e99c"}`
- passages: programme-act-2006-12-27-fr/p-7eb190e7f6197759aa74b6eb (context), programme-act-2006-12-27-fr/p-1ab5f0f7007b6d3d68729500 (cited), programme-act-2006-12-27-fr/p-270644a46b7c5996a2bad960 (context), asbestos-fund-royal-decree-2007-05-11/p-401b595ef3b88c025d36ff32 (context), asbestos-fund-royal-decree-2007-05-11/p-7b5f47f5aa1eeaadc206f250 (cited), asbestos-fund-royal-decree-2007-05-11/p-9a0e6be50aaa7ca8abf91a58 (context), asbestos-fund-royal-decree-2007-05-11/p-3e6cf0d41614a816a4acd62e (cited), asbestos-fund-royal-decree-2007-05-11/p-2659566c8b1d5f888d5e6a1a (cited), asbestos-fund-royal-decree-2007-05-11/p-0c660e7e7afb3466975fd4d1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-746483ae-48dd-404b-b05a-cfb626d20046","kind":"financial","title":"Programme Act (I) of 27 December 2006, art. 120, § 2, and royal decree of 11 May 2007, arts. 13 and 14: capital for the dependants of a victim who died of an asbestos disease","jurisdiction":"BE","regulatoryIds":["REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e1","sourceId":"programme-act-2006-12-27-fr","passageId":"p-1ab5f0f7007b6d3d68729500","quote":"Si la victime meurt des suites de la maladie visée à l'article 118, le Fonds amiante intervient en faveur des ayants droit de la victime à charge de celle-ci au moment de son décès."},{"id":"e2","sourceId":"programme-act-2006-12-27-fr","passageId":"p-1ab5f0f7007b6d3d68729500","quote":"L'intervention consiste en un capital. Par arrêté délibéré en Conseil des ministres, le Roi fixe les modalités de paiement et le montant de ce capital qui peut varier selon la maladie dont la victime était atteinte ainsi qu'en fonction de la catégorie à laquelle appartient l'ayant droit bénéficiaire."},{"id":"e3","sourceId":"programme-act-2006-12-27-fr","passageId":"p-1ab5f0f7007b6d3d68729500","quote":"1° le conjoint ni divorcé ni séparé de corps au moment du décès ou le partenaire qui cohabitait légalement avec la victime au moment du décès de celui-ci et qui avait établi avec lui, conformément à l'article 1478 du Code civil, un contrat obligeant les parties à un devoir de secours qui, même après une rupture éventuelle, peut avoir des conséquences financières, et à condition que :"},{"id":"e4","sourceId":"programme-act-2006-12-27-fr","passageId":"p-1ab5f0f7007b6d3d68729500","quote":"a) le mariage ait été contracté ou la cohabitation légale ait débuté à un moment où la victime n'était pas encore admise au bénéfice de la réparation organisée par la présente loi, ou"},{"id":"e5","sourceId":"programme-act-2006-12-27-fr","passageId":"p-1ab5f0f7007b6d3d68729500","quote":"b) le mariage ait été contracté ou la cohabitation légale ait débuté après le moment où la victime a été admise au bénéfice de la réparation organisée par la présente loi, pour autant que ce mariage ait été contracté ou cette cohabitation légale ait débuté au moins 365 jours avant le décès de la victime, ou"},{"id":"e6","sourceId":"programme-act-2006-12-27-fr","passageId":"p-1ab5f0f7007b6d3d68729500","quote":"c) un enfant soit issu du mariage ou de la cohabitation légale, ou"},{"id":"e7","sourceId":"programme-act-2006-12-27-fr","passageId":"p-1ab5f0f7007b6d3d68729500","quote":"d) au moment du décès, un enfant soit à charge des conjoints ou des cohabitants légaux pour lequel l'un d'eux bénéficiait des allocations familiales;"},{"id":"e8","sourceId":"programme-act-2006-12-27-fr","passageId":"p-1ab5f0f7007b6d3d68729500","quote":"2° le survivant, divorcé ou séparé de corps, qui bénéficiait d'une pension alimentaire légale ou fixée par convention à charge de la victime ainsi que le survivant d'une cohabitation légale dissoute qui bénéficiait d'une pension alimentaire fixée par convention à charge de la victime;"},{"id":"e9","sourceId":"programme-act-2006-12-27-fr","passageId":"p-1ab5f0f7007b6d3d68729500","quote":"3° les enfants tant qu'ils ont droit à des allocations familiales et en tout cas jusqu'à l'âge de 18 ans."},{"id":"e10","sourceId":"programme-act-2006-12-27-fr","passageId":"p-1ab5f0f7007b6d3d68729500","quote":"Si la victime n'a pas introduit de demande en application de la présente loi, les ayants droit disposent d'un délai de six mois à compter du décès de la victime pour introduire une demande, pour autant que la date du décès soit postérieure au 31 mars 2007."},{"id":"e11","sourceId":"asbestos-fund-royal-decree-2007-05-11","passageId":"p-7b5f47f5aa1eeaadc206f250","quote":"wordt in een keer aan de rechthebbende betaald, binnen de maand volgend op de ontvangst van het behoorlijk ingevuld formulier waarvan sprake in artikel 17, tweede lid."},{"id":"e12","sourceId":"programme-act-2006-12-27-fr","passageId":"p-1ab5f0f7007b6d3d68729500","quote":"<L 2007-05-11/53, art. 18, 003; En vigueur : 01-04-2007>"},{"id":"e13","sourceId":"asbestos-fund-royal-decree-2007-05-11","passageId":"p-2659566c8b1d5f888d5e6a1a","quote":"(1)<KB 2019-12-09/09, art. 4, 006; Inwerkingtreding : 01-06-2019>"},{"id":"e14","sourceId":"asbestos-fund-royal-decree-2007-05-11","passageId":"p-2659566c8b1d5f888d5e6a1a","quote":"(2)<KB 2022-11-07/02, art. 4, 008; Inwerkingtreding : 19-08-2022>"},{"id":"e15","sourceId":"asbestos-fund-royal-decree-2007-05-11","passageId":"p-3e6cf0d41614a816a4acd62e","quote":"1° een kapitaal van 30.000 EUR indien hij beantwoordt aan de voorwaarden bedoeld in artikel 120, § 2, eerste lid, 1° van de programmawet;"},{"id":"e16","sourceId":"asbestos-fund-royal-decree-2007-05-11","passageId":"p-3e6cf0d41614a816a4acd62e","quote":"1° een kapitaal van 15.000 EUR indien hij beantwoordt aan de voorwaarden bedoeld in artikel 120, § 2, eerste lid, 2° van de programmawet;"},{"id":"e17","sourceId":"asbestos-fund-royal-decree-2007-05-11","passageId":"p-3e6cf0d41614a816a4acd62e","quote":"3° een kapitaal van 25.000 EUR indien hij beantwoordt aan de voorwaarden bedoeld in artikel 120, § 2, eerste lid, 3° van de programmawet."},{"id":"e18","sourceId":"programme-act-2006-12-27-fr","passageId":"p-1ab5f0f7007b6d3d68729500","quote":"Les interventions du Fonds amiante [2 prévues aux §§ 1er, 2 et 3]2, sont indexées conformément aux dispositions de la loi du 2 août 1971"},{"id":"e19","sourceId":"asbestos-fund-royal-decree-2007-05-11","passageId":"p-2659566c8b1d5f888d5e6a1a","quote":"De rechthebbende van de persoon die overleden is aan de gevolgen van asbestose, larynxkanker veroorzaakt door asbest [2 longkanker veroorzaakt door asbest of ovariumcarcinoom veroorzaakt door asbest"},{"id":"e20","sourceId":"asbestos-fund-royal-decree-2007-05-11","passageId":"p-2659566c8b1d5f888d5e6a1a","quote":"1° een kapitaal van 15.000 EUR indien hij beantwoordt aan de voorwaarden bedoeld in artikel 120, § 2, eerste lid, 1° van de programmawet;"},{"id":"e21","sourceId":"asbestos-fund-royal-decree-2007-05-11","passageId":"p-2659566c8b1d5f888d5e6a1a","quote":"1° een kapitaal van 7.500 EUR indien hij beantwoordt aan de voorwaarden bedoeld in artikel 120, § 2, eerste lid, 2°, van de programmawet;"},{"id":"e22","sourceId":"asbestos-fund-royal-decree-2007-05-11","passageId":"p-2659566c8b1d5f888d5e6a1a","quote":"3° een kapitaal van 12.500 EUR indien hij beantwoordt aan de voorwaarden bedoeld in artikel 120, § 2, eerste lid, 3°, van de programmawet."}],"actor":{"text":"The Asbestos Fund, set up within Fedris.","evidenceIds":["e1"]},"action":{"text":"Pays a capital sum to the entitled persons who were dependent on the victim at the time of death.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The victim died as a result of a disease of art. 118.","evidenceIds":["e1"]},{"text":"1° The spouse, not divorced or separated, or the legal cohabitant with a contract of mutual support under art. 1478 of the Civil Code, in one of four cases: the marriage or cohabitation began before the victim was entitled to compensation; it began later but at least 365 days before the death; a child was born of it; or at the time of death there was a dependent child for whom one of them received child benefit.","evidenceIds":["e3","e4","e5","e6","e7"]},{"text":"2° The divorced or separated survivor who received maintenance from the victim by law or agreement, or the survivor of an ended legal cohabitation who received maintenance from the victim by agreement.","evidenceIds":["e8"]},{"text":"3° Children as long as they are entitled to child benefit, and in any case up to the age of 18.","evidenceIds":["e9"]}],"timing":[{"text":"If the victim made no application, the entitled persons have six months from the death to apply, provided the death occurred after 31 March 2007.","evidenceIds":["e10"]},{"text":"The capital is paid at once, within the month after receipt of the properly completed payment form.","evidenceIds":["e11"]},{"text":"This paragraph applies from 1 April 2007 (Act of 11 May 2007).","evidenceIds":["e12"]},{"text":"The royal decree covers cancer of the larynx and of the lung from 1 June 2019 and ovarian cancer from 19 August 2022.","evidenceIds":["e13","e14"]}],"quantities":[{"text":"Death from mesothelioma: EUR 30,000 under 1°, EUR 15,000 under 2° and EUR 25,000 under 3°, in the royal decree and before indexation.","evidenceIds":["e15","e16","e17","e18"]},{"text":"Death from asbestosis or from cancer of the larynx, lung or ovary caused by asbestos: EUR 15,000 under 1°, EUR 7,500 under 2° and EUR 12,500 under 3°, in the royal decree and before indexation.","evidenceIds":["e19","e20","e21","e22","e18"]}],"limitations":["The amounts are those stated in the Act or the royal decree. Art. 120, § 4, indexes the benefits; the amounts payable today are UNKNOWN because no official indexed amounts are archived.","In arts. 13 and 14 of the archived royal decree both the first and the second point are numbered 1°. The second refers to art. 120, § 2, first paragraph, 2°, and is read as point 2°.","The royal decree of 11 May 2007 was read in the archived Dutch consolidation, updated to 20 February 2023. Later amendments were not read.","The benefit is paid by the Fund. The record creates no duty for an employer.","Read in the archived Dutch and French consolidations of the Programme Act (I) of 27 December 2006. The Dutch copy was updated to 4 June 2024. The Official Gazette texts of the amending acts and later amendments were not read.","Split on 24 December 2026 from lk-b31ac0fa-6683-4d5d-b3d8-0b4bb365d6e6; this record states only the capital for survivors (art. 120, § 2).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-b31ac0fa-6683-4d5d-b3d8-0b4bb365d6e6","evidenceIds":["e1"],"note":"Atomic successor: the capital for survivors (art. 120, § 2)."},{"type":"DEPENDS_ON","target":"lk-6b377f42-77a7-401e-ba73-9e498a9c79db","evidenceIds":["e1"],"note":"The capital presupposes death from a disease of art. 118."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-08-19","evidenceIds":["e14"],"note":"Latest marker among the quoted parts: art. 14 of the royal decree of 11 May 2007 on the Asbestos Fund, as amended by the royal decree of 7 November 2022 (art. 4), with effect from 19 August 2022. Earlier wordings applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7fe76d2f-03fd-4d29-8414-08f922582825

- inputSha256: `ce7c0b4927583f698d3d81c1ec7ba4cc6d8cd6a040debb6368b70d481c072454`
- dependencyDigests: `{"lk-6b377f42-77a7-401e-ba73-9e498a9c79db": "6eee76071bae03aeccbfa01b35c6dd291031184cdf6972de2987066e8914e99c"}`
- passages: programme-act-2006-12-27-fr/p-7eb190e7f6197759aa74b6eb (context), programme-act-2006-12-27-fr/p-1ab5f0f7007b6d3d68729500 (cited), programme-act-2006-12-27-fr/p-270644a46b7c5996a2bad960 (cited), programme-act-2006-12-27-fr/p-0c5e6089e2a9b7d9eb7f2000 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7fe76d2f-03fd-4d29-8414-08f922582825","kind":"financial","title":"Programme Act (I) of 27 December 2006, art. 120, § 3: the Asbestos Fund compensates funeral costs up to EUR 1,000, before indexation","jurisdiction":"BE","regulatoryIds":["REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e1","sourceId":"programme-act-2006-12-27-fr","passageId":"p-1ab5f0f7007b6d3d68729500","quote":"Si la victime meurt des suites de la maladie visée à l'article 118, le Fonds amiante verse une indemnité pour frais funéraires équivalente aux frais réellement supportés, plafonnés à 1000,00 euros, à la personne qui a pris en charge ces frais, pour autant qu'aucune indemnité n'ait été accordée à ce titre en vertu des lois relatives à la prévention des dommages résultant des maladies professionnelles et à la réparation des dommages résultant de celles-ci, coordonnées le 3 juin 1970, ou de la loi du 3 juillet 1967 sur la prévention ou la réparation des dommages résultant des accidents du travail, des accidents survenus sur le chemin du travail et des maladies professionnelles dans le secteur public."},{"id":"e2","sourceId":"programme-act-2006-12-27-fr","passageId":"p-270644a46b7c5996a2bad960","quote":"(2)<L 2019-05-05/07, art. 4, 035; En vigueur : 01-06-2019>"},{"id":"e3","sourceId":"programme-act-2006-12-27-fr","passageId":"p-1ab5f0f7007b6d3d68729500","quote":"Les interventions du Fonds amiante [2 prévues aux §§ 1er, 2 et 3]2, sont indexées conformément aux dispositions de la loi du 2 août 1971"}],"actor":{"text":"The Asbestos Fund, set up within Fedris.","evidenceIds":["e1"]},"action":{"text":"Pays compensation for funeral costs to the person who bore them.","evidenceIds":["e1"]},"conditions":[{"text":"The victim died as a result of a disease of art. 118.","evidenceIds":["e1"]},{"text":"No compensation for funeral costs was granted under the coordinated occupational diseases laws of 3 June 1970 or the Act of 3 July 1967 for the public sector.","evidenceIds":["e1"]}],"timing":[{"text":"Applies from 1 June 2019 (Act of 5 May 2019).","evidenceIds":["e2"]}],"quantities":[{"text":"The actual costs, up to EUR 1,000 as stated in the Act, before indexation.","evidenceIds":["e1","e3"]}],"limitations":["The amounts are those stated in the Act or the royal decree. Art. 120, § 4, indexes the benefits; the amounts payable today are UNKNOWN because no official indexed amounts are archived.","The benefit is paid by the Fund. The record creates no duty for an employer.","Read in the archived Dutch and French consolidations of the Programme Act (I) of 27 December 2006. The Dutch copy was updated to 4 June 2024. The Official Gazette texts of the amending acts and later amendments were not read.","Split on 24 December 2026 from lk-b31ac0fa-6683-4d5d-b3d8-0b4bb365d6e6; this record states only the funeral costs (art. 120, § 3).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-b31ac0fa-6683-4d5d-b3d8-0b4bb365d6e6","evidenceIds":["e1"],"note":"Atomic successor: the funeral costs (art. 120, § 3)."},{"type":"DEPENDS_ON","target":"lk-6b377f42-77a7-401e-ba73-9e498a9c79db","evidenceIds":["e1"],"note":"The compensation presupposes death from a disease of art. 118."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-06-01","evidenceIds":["e2"],"note":"Latest marker on the quoted part of art. 120 of the Programme Act (I) of 27 December 2006 (Act of 5 May 2019, art. 4). The later marker of 19 August 2022 is on another part of art. 120. Earlier wordings may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-aef883bd-95c8-4e84-b6d4-c111b599fec6

- inputSha256: `e8b5e485cdceb3de33b7d58ab983ec8c7c98d0d9acf1675fab1b44e66bd284b4`
- dependencyDigests: `{}`
- passages: programme-act-2006-12-27-fr/p-270644a46b7c5996a2bad960 (context), programme-act-2006-12-27-fr/p-0c5e6089e2a9b7d9eb7f2000 (cited), programme-act-2006-12-27-fr/p-3cfb19c555473f239bd16bd4 (context), asbestos-fund-royal-decree-2007-05-11/p-4f3d727ac83799fa19238233 (context), asbestos-fund-royal-decree-2007-05-11/p-eadff31b9fbc53e2b2e0d518 (cited), asbestos-fund-royal-decree-2007-05-11/p-0c660e7e7afb3466975fd4d1 (context), programme-act-2006-12-27-fr/p-ef9a74e9026a155273a6102d (context), programme-act-2006-12-27-fr/p-658f675f0604877cbfd5d809 (cited), programme-act-2006-12-27-fr/p-7eb190e7f6197759aa74b6eb (context)

```json
{"schemaVersion":"1.2.0","id":"lk-aef883bd-95c8-4e84-b6d4-c111b599fec6","kind":"financial","title":"Programme Act (I) of 27 December 2006, art. 121, and royal decree of 11 May 2007, art. 11: the monthly allowance is halved when a victim of another asbestos disease is also compensated for the same condition","jurisdiction":"BE","regulatoryIds":["REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e1","sourceId":"programme-act-2006-12-27-fr","passageId":"p-0c5e6089e2a9b7d9eb7f2000","quote":"L'intervention du Fonds amiante en faveur des victimes d'une maladie visée par ou en vertu [1 de l'article 118, 2°, 3°, [2 4°, 5° et 6°]2]1, fait l'objet d'une réduction forfaitaire exprimée en pourcentage de l'intervention du Fonds Amiante lorsque la victime de cette maladie bénéficie d'une réparation, à l'exclusion de celles qui ont trait au remboursement des soins de santé, pour la même affection en vertu :"},{"id":"e2","sourceId":"asbestos-fund-royal-decree-2007-05-11","passageId":"p-eadff31b9fbc53e2b2e0d518","quote":"De maandelijkse forfaitaire rente bedoeld in artikel 10, 2° maakt het voorwerp uit van een forfaitaire vermindering van 50 % ingeval van cumulatie met een schadeloosstelling voor dezelfde aandoening bedoeld in artikel 121, tweede lid, van de programmawet."},{"id":"e3","sourceId":"programme-act-2006-12-27-fr","passageId":"p-658f675f0604877cbfd5d809","quote":"2° d'asbestose;"},{"id":"e4","sourceId":"programme-act-2006-12-27-fr","passageId":"p-658f675f0604877cbfd5d809","quote":"3° d'autres maladies déterminées par le Roi, par arrêté délibéré en Conseil des ministres, et dont il est démontré qu'elles sont causées de façon déterminante par une exposition à l'amiante."},{"id":"e5","sourceId":"programme-act-2006-12-27-fr","passageId":"p-658f675f0604877cbfd5d809","quote":"4° de cancer du larynx provoqué par l'amiante;"},{"id":"e6","sourceId":"programme-act-2006-12-27-fr","passageId":"p-658f675f0604877cbfd5d809","quote":"5° de cancer du poumon provoqué par l'amiante;"},{"id":"e7","sourceId":"programme-act-2006-12-27-fr","passageId":"p-658f675f0604877cbfd5d809","quote":"6° de cancer de l'ovaire provoqué par l'amiante."},{"id":"e8","sourceId":"programme-act-2006-12-27-fr","passageId":"p-0c5e6089e2a9b7d9eb7f2000","quote":"- soit des lois relatives à la réparation des dommages résultant des maladies professionnelles et à la répartition des dommages résultant de celle-ci, coordonnées le 3 juin 1970 ou de la loi du 3 juillet 1967 sur la prévention ou la réparation des dommages résultant des accidents du travail, des accidents survenus sur le chemin du travail et des maladies professionnelles dans le secteur public ou d'une législation étrangère équivalente;"},{"id":"e9","sourceId":"programme-act-2006-12-27-fr","passageId":"p-0c5e6089e2a9b7d9eb7f2000","quote":"- soit des indemnités d'incapacité primaire ou d'invalidité accordées dans le cadre de l'assurance obligatoire soins de santé et indemnités ou d'une législation étrangère équivalente;"},{"id":"e10","sourceId":"programme-act-2006-12-27-fr","passageId":"p-0c5e6089e2a9b7d9eb7f2000","quote":"- soit de toute législation ou réglementation relative aux absences pour maladie ou invalidité en vigueur dans le secteur public;"},{"id":"e11","sourceId":"programme-act-2006-12-27-fr","passageId":"p-0c5e6089e2a9b7d9eb7f2000","quote":"- soit d'un dédommagement versé par l'entreprise responsable du dommage dans le cadre d'une procédure judiciaire ou d'une transaction."},{"id":"e12","sourceId":"programme-act-2006-12-27-fr","passageId":"p-0c5e6089e2a9b7d9eb7f2000","quote":"L'intervention du Fonds amiante en faveur des victimes du mésothéliome est intégralement cumulable avec toute prestation sociale, accordée en vertu d'une législation belge ou étrangère."},{"id":"e13","sourceId":"programme-act-2006-12-27-fr","passageId":"p-0c5e6089e2a9b7d9eb7f2000","quote":"(1)<L 2019-05-05/07, art. 5, 035; En vigueur : 01-06-2019>"},{"id":"e14","sourceId":"programme-act-2006-12-27-fr","passageId":"p-0c5e6089e2a9b7d9eb7f2000","quote":"(2)<L 2022-06-14/14, art. 4, 043; En vigueur : 19-08-2022>"}],"actor":{"text":"The Asbestos Fund, set up within Fedris.","evidenceIds":["e1"]},"action":{"text":"Reduces the monthly allowance by a flat rate.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The victim has a disease within art. 118, 2° to 6°: asbestosis, another disease designated by the King, or cancer of the larynx, lung or ovary caused by asbestos.","evidenceIds":["e1","e3","e4","e5","e6","e7"]},{"text":"The victim receives compensation for the same condition under one of four headings: the occupational diseases laws of 3 June 1970, the Act of 3 July 1967 for the public sector, or similar foreign legislation; benefits for primary incapacity or invalidity under the compulsory health insurance or similar foreign legislation; rules on absence for sickness or invalidity in the public sector; or damages paid by the undertaking liable for the damage in court proceedings or a settlement.","evidenceIds":["e1","e8","e9","e10","e11"]}],"exceptions":[{"text":"Compensation that consists of the refund of health care does not lead to a reduction.","evidenceIds":["e1"]},{"text":"Compensation for mesothelioma is not reduced.","evidenceIds":["e12"]}],"timing":[{"text":"The reduction extends to cancer of the larynx and of the lung from 1 June 2019 and to ovarian cancer from 19 August 2022.","evidenceIds":["e13","e14"]}],"quantities":[{"text":"50% of the monthly flat-rate allowance of art. 10, 2°, of the royal decree.","evidenceIds":["e2"]}],"limitations":["Art. 11 of the royal decree applies the rate to the allowance of its art. 10, 2°. It sets no rate for other benefits of the Fund.","The royal decree of 11 May 2007 was read in the archived Dutch consolidation, updated to 20 February 2023. Later amendments were not read.","The benefit is paid by the Fund. The record creates no duty for an employer.","Read in the archived Dutch and French consolidations of the Programme Act (I) of 27 December 2006. The Dutch copy was updated to 4 June 2024. The Official Gazette texts of the amending acts and later amendments were not read.","Split on 24 December 2026 from lk-c76a76de-f1ba-43c6-a357-aa779370d306; this record states only the reduction for the other diseases (art. 121, second and third paragraphs).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-c76a76de-f1ba-43c6-a357-aa779370d306","evidenceIds":["e1"],"note":"Atomic successor: the reduction for the other diseases (art. 121, second and third paragraphs)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-08-19","evidenceIds":["e14"],"note":"Latest amendment marker on art. 121 of the Programme Act (I) of 27 December 2006 (Act of 14 June 2022, art. 4). Earlier wordings applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-be427032-f549-424d-9f6b-2188cb090e02

- inputSha256: `1b6d6c408ac790345f33b8e013f7c62b7ab032839da5082b72280d2e61904b32`
- dependencyDigests: `{"lk-6b377f42-77a7-401e-ba73-9e498a9c79db": "6eee76071bae03aeccbfa01b35c6dd291031184cdf6972de2987066e8914e99c"}`
- passages: programme-act-2006-12-27-fr/p-7eb190e7f6197759aa74b6eb (context), programme-act-2006-12-27-fr/p-1ab5f0f7007b6d3d68729500 (cited), programme-act-2006-12-27-fr/p-270644a46b7c5996a2bad960 (cited), programme-act-2006-12-27-fr/p-ef9a74e9026a155273a6102d (context), programme-act-2006-12-27-fr/p-658f675f0604877cbfd5d809 (cited), programme-act-2006-12-27-fr/p-0c5e6089e2a9b7d9eb7f2000 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-be427032-f549-424d-9f6b-2188cb090e02","kind":"financial","title":"Programme Act (I) of 27 December 2006, art. 120, § 1: one-off capital of EUR 10,000, before indexation, for victims of mesothelioma","jurisdiction":"BE","regulatoryIds":["REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e1","sourceId":"programme-act-2006-12-27-fr","passageId":"p-1ab5f0f7007b6d3d68729500","quote":"Lorsqu'il s'agit d'une maladie visée à l'article 118, 1°, il est versé, le mois suivant la décision positive, un capital de 10 000 euros."},{"id":"e2","sourceId":"programme-act-2006-12-27-fr","passageId":"p-658f675f0604877cbfd5d809","quote":"1° de mesothéliome;"},{"id":"e3","sourceId":"programme-act-2006-12-27-fr","passageId":"p-270644a46b7c5996a2bad960","quote":"(2)<L 2019-05-05/07, art. 4, 035; En vigueur : 01-06-2019>"},{"id":"e4","sourceId":"programme-act-2006-12-27-fr","passageId":"p-1ab5f0f7007b6d3d68729500","quote":"Les interventions du Fonds amiante [2 prévues aux §§ 1er, 2 et 3]2, sont indexées conformément aux dispositions de la loi du 2 août 1971"}],"actor":{"text":"The Asbestos Fund, set up within Fedris.","evidenceIds":["e1"]},"action":{"text":"Pays a capital sum.","evidenceIds":["e1"]},"conditions":[{"text":"The disease is mesothelioma (art. 118, 1°).","evidenceIds":["e1","e2"]},{"text":"Fedris has taken a positive decision.","evidenceIds":["e1"]}],"timing":[{"text":"Paid in the month after the positive decision.","evidenceIds":["e1"]},{"text":"The capital was introduced from 1 June 2019 (Act of 5 May 2019).","evidenceIds":["e3"]}],"quantities":[{"text":"EUR 10,000 as stated in the Act, before indexation.","evidenceIds":["e1","e4"]}],"limitations":["The amounts are those stated in the Act or the royal decree. Art. 120, § 4, indexes the benefits; the amounts payable today are UNKNOWN because no official indexed amounts are archived.","The benefit is paid by the Fund. The record creates no duty for an employer.","Read in the archived Dutch and French consolidations of the Programme Act (I) of 27 December 2006. The Dutch copy was updated to 4 June 2024. The Official Gazette texts of the amending acts and later amendments were not read.","Split on 24 December 2026 from lk-b31ac0fa-6683-4d5d-b3d8-0b4bb365d6e6; this record states only the capital for mesothelioma (art. 120, § 1).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-b31ac0fa-6683-4d5d-b3d8-0b4bb365d6e6","evidenceIds":["e1"],"note":"Atomic successor: the capital for mesothelioma (art. 120, § 1)."},{"type":"DEPENDS_ON","target":"lk-6b377f42-77a7-401e-ba73-9e498a9c79db","evidenceIds":["e1"],"note":"The capital presupposes mesothelioma within art. 118."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-06-01","evidenceIds":["e3"],"note":"Latest marker on the quoted part of art. 120 of the Programme Act (I) of 27 December 2006 (Act of 5 May 2019, art. 4). The later marker of 19 August 2022 is on another part of art. 120. Earlier wordings may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c336d464-4471-42b8-a5e7-328282b44da8

- inputSha256: `4296f461b673a4bf71547a60adb844a2874843bfc075c88769c0043983e29d3d`
- dependencyDigests: `{"lk-6b377f42-77a7-401e-ba73-9e498a9c79db": "6eee76071bae03aeccbfa01b35c6dd291031184cdf6972de2987066e8914e99c"}`
- passages: programme-act-2006-12-27-fr/p-658f675f0604877cbfd5d809 (context), programme-act-2006-12-27-fr/p-7eb190e7f6197759aa74b6eb (cited), programme-act-2006-12-27-fr/p-1ab5f0f7007b6d3d68729500 (context), asbestos-fund-royal-decree-2007-05-11/p-f12e5ea84ae8ee23aaef5bda (context), asbestos-fund-royal-decree-2007-05-11/p-0da2f6f67fb7892c56a8fec4 (cited), asbestos-fund-royal-decree-2007-05-11/p-91d70ec868d7d49651d03dad (context), asbestos-fund-royal-decree-2007-05-11/p-4863e24a4c32a01bcdae25ea (context), asbestos-fund-royal-decree-2007-05-11/p-268019894298f50be906d796 (cited), asbestos-fund-royal-decree-2007-05-11/p-4542984ba5714bc35f6c9053 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c336d464-4471-42b8-a5e7-328282b44da8","kind":"reference","title":"Programme Act (I) of 27 December 2006, art. 119, § 1: Fedris decides on written or electronic applications to the Asbestos Fund","jurisdiction":"BE","regulatoryIds":["REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e1","sourceId":"programme-act-2006-12-27-fr","passageId":"p-7eb190e7f6197759aa74b6eb","quote":"statue en application des dispositions de la présente loi, sur toute demande d'indemnisation [2 ainsi que sur toute demande de révision des indemnités acquises introduites]2 par les personnes visées à l'article 118. Ces demandes lui sont adressées par écrit ou au moyen d'un procédé électronique."},{"id":"e2","sourceId":"asbestos-fund-royal-decree-2007-05-11","passageId":"p-0da2f6f67fb7892c56a8fec4","quote":"De aanvraag om vergoeding alsmede iedere aanvraag om herziening van reeds toegekende vergoedingen, bedoeld in artikel 119, § 1, van de programmawet moeten, om ontvankelijk te zijn, ingediend worden door het slachtoffer of zijn rechthebbenden :"},{"id":"e3","sourceId":"asbestos-fund-royal-decree-2007-05-11","passageId":"p-0da2f6f67fb7892c56a8fec4","quote":"1° ofwel door middel van het gepaste formulier dat [1 Fedris]1 ter beschikking stelt van de betrokkenen."},{"id":"e4","sourceId":"asbestos-fund-royal-decree-2007-05-11","passageId":"p-0da2f6f67fb7892c56a8fec4","quote":"2° door middel van een door het [2 beheerscomité voor de beroepsziekten]2 goedgekeurd elektronisch model."},{"id":"e5","sourceId":"asbestos-fund-royal-decree-2007-05-11","passageId":"p-0da2f6f67fb7892c56a8fec4","quote":"In afwijking van § 1 geniet het slachtoffer, dat voor de datum van inwerkingtreding van dit besluit geniet van een schadeloosstelling voor mesothelioom bij toepassing van de gecoördineerde wetten, ambtshalve van de tussenkomst van het Asbestfonds vanaf de inwerkingtreding van dit besluit en is vrijgesteld om een aanvraag in te dienen."},{"id":"e6","sourceId":"asbestos-fund-royal-decree-2007-05-11","passageId":"p-268019894298f50be906d796","quote":"neemt een beslissing over iedere aanvraag betreffende mesothelioom binnen een termijn van twee maanden die begint te lopen vanaf het moment dat de aanvraag volledig is of vanaf de datum van het einde van het termijn bedoeld in artikel 6, laatste lid."},{"id":"e7","sourceId":"asbestos-fund-royal-decree-2007-05-11","passageId":"p-268019894298f50be906d796","quote":"De termijn wordt verlengd tot vier maanden wanneer de aanvraag een ziekte bedoeld in [4 artikel 118, eerste lid, 2°, 3°, [5 4°, 5° en 6°]5 van de programmawet]4 betreft."},{"id":"e8","sourceId":"programme-act-2006-12-27-fr","passageId":"p-7eb190e7f6197759aa74b6eb","quote":"(2)<L 2022-02-28/04, art. 30, 041; En vigueur : 19-03-2022>"},{"id":"e9","sourceId":"asbestos-fund-royal-decree-2007-05-11","passageId":"p-0da2f6f67fb7892c56a8fec4","quote":"(5)<KB 2023-02-03/06, art. 1, 009; Inwerkingtreding : 02-03-2023>"}],"actor":{"text":"Fedris.","evidenceIds":["e1"]},"action":{"text":"Decides on every application for compensation and every application to revise compensation already granted.","evidenceIds":["e1"]},"conditions":[{"text":"The application is sent in writing or electronically.","evidenceIds":["e1"]},{"text":"To be admissible, it is submitted by the victim or the entitled persons with the form that Fedris provides or with the approved electronic model.","evidenceIds":["e2","e3","e4"]}],"exceptions":[{"text":"A victim who already received compensation for mesothelioma under the coordinated occupational diseases laws before the royal decree took effect gets the benefit of the Fund without an application.","evidenceIds":["e5"]}],"timing":[{"text":"For mesothelioma Fedris decides within two months after the application is complete, or after the end of the reminder period of art. 6 of the royal decree.","evidenceIds":["e6"]},{"text":"For the other diseases the period is four months.","evidenceIds":["e7"]},{"text":"The rules on revision apply from 19 March 2022.","evidenceIds":["e8"]}],"limitations":["Art. 4, § 2, of the royal decree has further cases without an application, for asbestosis and for the cancers added later. They are not restated.","Revision by Fedris on its own initiative (art. 9/1 of the royal decree) is not covered.","The royal decree of 11 May 2007 was read in the archived Dutch consolidation, updated to 20 February 2023. Later amendments were not read.","The benefit is paid by the Fund. The record creates no duty for an employer.","Read in the archived Dutch and French consolidations of the Programme Act (I) of 27 December 2006. The Dutch copy was updated to 4 June 2024. The Official Gazette texts of the amending acts and later amendments were not read.","Split on 24 December 2026 from lk-b31ac0fa-6683-4d5d-b3d8-0b4bb365d6e6; this record states only the application and the decision (art. 119, § 1).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-b31ac0fa-6683-4d5d-b3d8-0b4bb365d6e6","evidenceIds":["e1"],"note":"Atomic successor: the application and the decision (art. 119, § 1)."},{"type":"DEPENDS_ON","target":"lk-6b377f42-77a7-401e-ba73-9e498a9c79db","evidenceIds":["e1"],"note":"Applies to applications by persons of art. 118."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-03-02","evidenceIds":["e9"],"note":"Latest start of the parts: art. 4, § 1 of the royal decree of 11 May 2007 has its latest wording from 2 March 2023 (royal decree of 3 February 2023, art. 1). Other parts have markers of 19 March and 19 August 2022, and art. 119 of the Programme Act (I) of 27 December 2006 is older; earlier wordings applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d104bdad-d179-4729-b61e-09ba3063f39e

- inputSha256: `cac019fcf3e644cc8fdb7396a39a5e32c84e3d7fcc594d18c8bc269f6be91aba`
- dependencyDigests: `{}`
- passages: programme-act-2006-12-27-fr/p-415a1cf2629da087cd49aab7 (context), programme-act-2006-12-27-fr/p-7799fb00585e1f50f43c0fec (cited), programme-act-2006-12-27-fr/p-1b28dc6df286a6ef844dc4b1 (context), programme-act-2006-12-27/p-2580b30d47aef9daa76dee34 (context), programme-act-2006-12-27/p-ffd948d6158d0332701825ef (cited), programme-act-2006-12-27/p-94bf4ad3df8fccfbc363b83f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d104bdad-d179-4729-b61e-09ba3063f39e","kind":"deadline","title":"Programme Act (I) of 27 December 2006, art. 124: appeal to the labour court against Asbestos Fund decisions within three months","jurisdiction":"BE","regulatoryIds":["REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e1","sourceId":"programme-act-2006-12-27-fr","passageId":"p-7799fb00585e1f50f43c0fec","quote":"Les décisions relatives à l'application du présent chapitre peuvent faire l'objet d'un recours devant le tribunal du travail."},{"id":"e2","sourceId":"programme-act-2006-12-27-fr","passageId":"p-7799fb00585e1f50f43c0fec","quote":"A peine de déchéance, il doit être introduit dans les trois mois de la notification de la décision contestée."},{"id":"e3","sourceId":"programme-act-2006-12-27","passageId":"p-ffd948d6158d0332701825ef","quote":"Dit hoofdstuk treedt in werking op 1 april 2007"}],"actor":{"text":"The person who contests a decision on the application of the chapter.","evidenceIds":["e1"]},"action":{"text":"May appeal to the labour court.","evidenceIds":["e1"]},"conditions":[{"text":"The decision concerns the application of the chapter on the Asbestos Fund.","evidenceIds":["e1"]}],"timing":[{"text":"The appeal is brought within three months after notification of the contested decision, on pain of forfeiture.","evidenceIds":["e2"]},{"text":"The chapter entered into force on 1 April 2007.","evidenceIds":["e3"]}],"limitations":["Art. 124 does not name who may appeal; naming the person concerned by the decision is a reading.","Read in the archived Dutch and French consolidations of the Programme Act (I) of 27 December 2006. The Dutch copy was updated to 4 June 2024. The Official Gazette texts of the amending acts and later amendments were not read.","Split on 24 December 2026 from lk-b31ac0fa-6683-4d5d-b3d8-0b4bb365d6e6; this record states only the appeal (art. 124).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-b31ac0fa-6683-4d5d-b3d8-0b4bb365d6e6","evidenceIds":["e1"],"note":"Atomic successor: the appeal (art. 124)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2007-04-01","evidenceIds":["e3"],"note":"Start of the Asbestos Fund chapter of the Programme Act (I) of 27 December 2006 (art. 133). The archived text shows no amendment marker on art. 124."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-eb770599-e4c1-4237-a34b-3bfc9f8536b1

- inputSha256: `8eff2b51b3d4526a0c06b789f22278b05d76f0c354ff94e8e4a8ee783704b8d3`
- dependencyDigests: `{"lk-6b377f42-77a7-401e-ba73-9e498a9c79db": "6eee76071bae03aeccbfa01b35c6dd291031184cdf6972de2987066e8914e99c"}`
- passages: programme-act-2006-12-27-fr/p-7eb190e7f6197759aa74b6eb (context), programme-act-2006-12-27-fr/p-1ab5f0f7007b6d3d68729500 (cited), programme-act-2006-12-27-fr/p-270644a46b7c5996a2bad960 (cited), programme-act-2006-12-27-fr/p-0c5e6089e2a9b7d9eb7f2000 (context), programme-act-2006-12-27-fr/p-5f92d0ee8d6788ec41de82d5 (context), programme-act-2006-12-27-fr/p-8b6060a70f20545a4c9d47b4 (cited), programme-act-2006-12-27-fr/p-6dea974edb3aceb0d86a6672 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-eb770599-e4c1-4237-a34b-3bfc9f8536b1","kind":"financial","title":"Programme Act (I) of 27 December 2006, art. 120, § 1: the Asbestos Fund refunds the patient's share of health care costs related to the disease","jurisdiction":"BE","regulatoryIds":["REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e1","sourceId":"programme-act-2006-12-27-fr","passageId":"p-1ab5f0f7007b6d3d68729500","quote":"Le Fonds amiante rembourse la quote-part du coût des soins de santé qui sont en rapport avec la maladie visée à l'article 118 et qui, conformément à la loi relative à l'assurance obligatoire soins de santé et indemnités coordonnée le 14 juillet 1994 et après l'intervention accordée sur la base de cette dernière, est à charge de la personne atteinte de cette maladie, pour autant que la personne ne bénéficie pas du remboursement des soins de santé pour la même affection en vertu des lois relatives à la prévention des dommages résultant des maladies professionnelles et à la réparation des dommages résultant de celles-ci, coordonnées le 3 juin 1970, ou de la loi du 3 juillet 1967 sur la prévention ou la réparation des dommages résultant des accidents du travail, des accidents survenus sur le chemin du travail et des maladies professionnelles dans le secteur public."},{"id":"e2","sourceId":"programme-act-2006-12-27-fr","passageId":"p-270644a46b7c5996a2bad960","quote":"(1)<L 2014-02-26/08, art. 2, 019; En vigueur : 01-04-2014>"},{"id":"e3","sourceId":"programme-act-2006-12-27-fr","passageId":"p-8b6060a70f20545a4c9d47b4","quote":"(2)<AR 2017-11-23/22, art. 225, 032; En vigueur : 01-01-2017>"}],"actor":{"text":"The Asbestos Fund, set up within Fedris.","evidenceIds":["e1"]},"action":{"text":"Refunds the share of the costs of health care related to the disease that remains payable by the patient after the compulsory health insurance has paid.","evidenceIds":["e1"]},"conditions":[{"text":"The health care is related to a disease of art. 118.","evidenceIds":["e1"]}],"exceptions":[{"text":"There is no refund if the person is refunded for health care for the same condition under the coordinated occupational diseases laws of 3 June 1970 or the Act of 3 July 1967 for the public sector.","evidenceIds":["e1"]}],"timing":[{"text":"Applies from 1 April 2014 (Act of 26 February 2014).","evidenceIds":["e2"]}],"limitations":["Art. 120, § 4, indexes the benefits of § 1. How this applies to a refund of actual costs is not stated.","The benefit is paid by the Fund. The record creates no duty for an employer.","Read in the archived Dutch and French consolidations of the Programme Act (I) of 27 December 2006. The Dutch copy was updated to 4 June 2024. The Official Gazette texts of the amending acts and later amendments were not read.","Split on 24 December 2026 from lk-b31ac0fa-6683-4d5d-b3d8-0b4bb365d6e6; this record states only the medical costs (art. 120, § 1).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-b31ac0fa-6683-4d5d-b3d8-0b4bb365d6e6","evidenceIds":["e1"],"note":"Atomic successor: the medical costs (art. 120, § 1)."},{"type":"DEPENDS_ON","target":"lk-6b377f42-77a7-401e-ba73-9e498a9c79db","evidenceIds":["e1"],"note":"The refund presupposes a disease of art. 118."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-01-01","evidenceIds":["e3"],"note":"The record describes the Asbestos Fund as set up within Fedris. That wording of art. 113 of the Programme Act (I) of 27 December 2006 applies from 1 January 2017 (royal decree of 23 November 2017, art. 225). The entitlement itself is older, so an earlier wording applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ef18e885-c99e-4bad-906d-94cae327b590

- inputSha256: `4413ca76dabcf4daf42cefe5059721af519896779dbba76683e9ef5def68387a`
- dependencyDigests: `{}`
- passages: programme-act-2006-12-27-fr/p-0c5e6089e2a9b7d9eb7f2000 (context), programme-act-2006-12-27-fr/p-3cfb19c555473f239bd16bd4 (cited), programme-act-2006-12-27-fr/p-415a1cf2629da087cd49aab7 (context), programme-act-2006-12-27/p-67449a80ee99bd5ed5fc619f (context), programme-act-2006-12-27/p-f75d55c62e8e2b079e2777b1 (cited), programme-act-2006-12-27/p-dbbbe3624ac733f12718dfd1 (context), programme-act-2006-12-27/p-2580b30d47aef9daa76dee34 (context), programme-act-2006-12-27/p-ffd948d6158d0332701825ef (cited), programme-act-2006-12-27/p-94bf4ad3df8fccfbc363b83f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ef18e885-c99e-4bad-906d-94cae327b590","kind":"exception","title":"Programme Act (I) of 27 December 2006, art. 122: compensation from the Asbestos Fund does not count as income for means-tested social benefits","jurisdiction":"BE","regulatoryIds":["REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e1","sourceId":"programme-act-2006-12-27-fr","passageId":"p-3cfb19c555473f239bd16bd4","quote":"L'intervention du Fonds amiante n'est pas prise en considération pour la détermination des ressources dont il est tenu compte pour l'octroi de prestations sociales liées aux ressources d'un bénéficiaire, de son conjoint, cohabitant, ménage ou personne à charge."},{"id":"e2","sourceId":"programme-act-2006-12-27","passageId":"p-f75d55c62e8e2b079e2777b1","quote":"afhankelijk van het inkomen van een begunstigde, zijn partner, samenwonende, huishouden of persoon ten laste."},{"id":"e3","sourceId":"programme-act-2006-12-27-fr","passageId":"p-3cfb19c555473f239bd16bd4","quote":"Ce principe s'applique notamment :"},{"id":"e4","sourceId":"programme-act-2006-12-27-fr","passageId":"p-3cfb19c555473f239bd16bd4","quote":"1° aux indemnités d'incapacité de travail primaire ou d'invalidité, octroyées dans le cadre de l'assurance obligatoire soins de santé et indemnités;"},{"id":"e5","sourceId":"programme-act-2006-12-27-fr","passageId":"p-3cfb19c555473f239bd16bd4","quote":"2° aux allocations pour handicapés;"},{"id":"e6","sourceId":"programme-act-2006-12-27-fr","passageId":"p-3cfb19c555473f239bd16bd4","quote":"3° au revenu d'intégration;"},{"id":"e7","sourceId":"programme-act-2006-12-27-fr","passageId":"p-3cfb19c555473f239bd16bd4","quote":"4° à l'aide sociale;"},{"id":"e8","sourceId":"programme-act-2006-12-27-fr","passageId":"p-3cfb19c555473f239bd16bd4","quote":"5° la garantie de revenus aux personnes âgées."},{"id":"e9","sourceId":"programme-act-2006-12-27","passageId":"p-ffd948d6158d0332701825ef","quote":"Dit hoofdstuk treedt in werking op 1 april 2007"}],"actor":{"text":"An institution that grants a social benefit dependent on income.","evidenceIds":["e1"]},"action":{"text":"Leaves the compensation from the Asbestos Fund out of account when determining income.","evidenceIds":["e1"]},"conditions":[{"text":"The social benefit depends on the income of a beneficiary or of the beneficiary's spouse or partner, cohabitant, household or dependant.","evidenceIds":["e1","e2"]},{"text":"This applies in particular to benefits for primary incapacity or invalidity, allowances for persons with a disability, the integration income, social assistance and the income guarantee for older persons.","evidenceIds":["e3","e4","e5","e6","e7","e8"]}],"timing":[{"text":"The chapter entered into force on 1 April 2007.","evidenceIds":["e9"]}],"limitations":["The list in art. 122 is not exhaustive (\"notamment\").","Art. 122 does not name the institutions; naming those that grant means-tested benefits is a reading.","Read in the archived Dutch and French consolidations of the Programme Act (I) of 27 December 2006. The Dutch copy was updated to 4 June 2024. The Official Gazette texts of the amending acts and later amendments were not read.","Split on 24 December 2026 from lk-c76a76de-f1ba-43c6-a357-aa779370d306; this record states only the disregard as income (art. 122).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-c76a76de-f1ba-43c6-a357-aa779370d306","evidenceIds":["e1"],"note":"Atomic successor: the disregard as income (art. 122)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2007-04-01","evidenceIds":["e9"],"note":"Start of the Asbestos Fund chapter of the Programme Act (I) of 27 December 2006 (art. 133). The archived text shows no amendment marker on art. 122."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f18e0634-1616-4d0c-bbb7-443161b8b85e

- inputSha256: `2ad9387bddaef7299db8fc98aed9528e98250ca6d88b2e45925e642898c5841f`
- dependencyDigests: `{"lk-6b377f42-77a7-401e-ba73-9e498a9c79db": "6eee76071bae03aeccbfa01b35c6dd291031184cdf6972de2987066e8914e99c"}`
- passages: programme-act-2006-12-27-fr/p-7eb190e7f6197759aa74b6eb (context), programme-act-2006-12-27-fr/p-1ab5f0f7007b6d3d68729500 (cited), programme-act-2006-12-27-fr/p-270644a46b7c5996a2bad960 (cited), asbestos-fund-royal-decree-2007-05-11/p-4542984ba5714bc35f6c9053 (context), asbestos-fund-royal-decree-2007-05-11/p-4f3d727ac83799fa19238233 (cited), asbestos-fund-royal-decree-2007-05-11/p-eadff31b9fbc53e2b2e0d518 (context), asbestos-fund-royal-decree-2007-05-11/p-0c660e7e7afb3466975fd4d1 (cited), asbestos-fund-royal-decree-2007-05-11/p-3e6cf0d41614a816a4acd62e (context), asbestos-fund-royal-decree-2007-05-11/p-2659566c8b1d5f888d5e6a1a (context), asbestos-fund-royal-decree-2007-05-11/p-401b595ef3b88c025d36ff32 (cited), asbestos-fund-royal-decree-2007-05-11/p-7b5f47f5aa1eeaadc206f250 (context), programme-act-2006-12-27-fr/p-0c5e6089e2a9b7d9eb7f2000 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f18e0634-1616-4d0c-bbb7-443161b8b85e","kind":"financial","title":"Programme Act (I) of 27 December 2006, art. 120, § 1, and royal decree of 11 May 2007, arts. 10 and 12: monthly flat-rate allowance from the Asbestos Fund","jurisdiction":"BE","regulatoryIds":["REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e1","sourceId":"programme-act-2006-12-27-fr","passageId":"p-1ab5f0f7007b6d3d68729500","quote":"L'intervention consiste en une rente mensuelle forfaitaire due à partir du 1er jour du mois au cours duquel l'existence de la maladie reconnue a été objectivée."},{"id":"e2","sourceId":"programme-act-2006-12-27-fr","passageId":"p-1ab5f0f7007b6d3d68729500","quote":"Le Fonds amiante intervient en faveur de chaque personne atteinte d'une maladie liée à l'amiante dont la demande fait l'objet d'une décision positive."},{"id":"e3","sourceId":"programme-act-2006-12-27-fr","passageId":"p-1ab5f0f7007b6d3d68729500","quote":"Dans les conditions et suivant les critères déterminés par le Roi, par arrêté délibéré en Conseil des ministres, la rente mensuelle forfaitaire pour les maladies visées à l'article 118, 2°, 3°, [3 4°, 5° et 6°]3, est réduite de manière inversement proportionnelle au dommage subi."},{"id":"e4","sourceId":"asbestos-fund-royal-decree-2007-05-11","passageId":"p-4f3d727ac83799fa19238233","quote":"een maandelijkse rente van 15 EUR per procent lichamelijke ongeschiktheid, indien hij getroffen is door asbestose, larynxkanker veroorzaakt door asbest [2 , longkanker veroorzaakt door asbest of ovariumcarcinoom veroorzaakt door asbest"},{"id":"e5","sourceId":"asbestos-fund-royal-decree-2007-05-11","passageId":"p-0c660e7e7afb3466975fd4d1","quote":"Indien het slachtoffer is getroffen door meerdere ziekten als gevolg van asbest, [1 mogen de maandelijkse renten gecumuleerd worden tot een maximale rente van 1.500 EUR"},{"id":"e6","sourceId":"programme-act-2006-12-27-fr","passageId":"p-1ab5f0f7007b6d3d68729500","quote":"Toutefois, l'indemnisation ne peut débuter, au plus tôt, que le 1er jour du 4ème mois précédent celui au cours duquel la demande a été introduite."},{"id":"e7","sourceId":"asbestos-fund-royal-decree-2007-05-11","passageId":"p-401b595ef3b88c025d36ff32","quote":"is maandelijks na vervallen termijn betaalbaar."},{"id":"e8","sourceId":"programme-act-2006-12-27-fr","passageId":"p-270644a46b7c5996a2bad960","quote":"(2)<L 2019-05-05/07, art. 4, 035; En vigueur : 01-06-2019>"},{"id":"e9","sourceId":"asbestos-fund-royal-decree-2007-05-11","passageId":"p-4f3d727ac83799fa19238233","quote":"(1)<KB 2019-12-09/09, art. 3, 006; Inwerkingtreding : 01-06-2019>"},{"id":"e10","sourceId":"asbestos-fund-royal-decree-2007-05-11","passageId":"p-4f3d727ac83799fa19238233","quote":"(2)<KB 2022-11-07/02, art. 3, 008; Inwerkingtreding : 19-08-2022>"},{"id":"e11","sourceId":"asbestos-fund-royal-decree-2007-05-11","passageId":"p-4f3d727ac83799fa19238233","quote":"1° een forfaitaire maandelijkse rente van 1.500 EUR indien hij getroffen is door mesothelioom;"},{"id":"e12","sourceId":"programme-act-2006-12-27-fr","passageId":"p-1ab5f0f7007b6d3d68729500","quote":"Les interventions du Fonds amiante [2 prévues aux §§ 1er, 2 et 3]2, sont indexées conformément aux dispositions de la loi du 2 août 1971"},{"id":"e13","sourceId":"programme-act-2006-12-27-fr","passageId":"p-270644a46b7c5996a2bad960","quote":"(3)<L 2022-06-14/14, art. 3, 043; En vigueur : 19-08-2022>"}],"actor":{"text":"The Asbestos Fund, set up within Fedris.","evidenceIds":["e1"]},"action":{"text":"Pays the victim a monthly flat-rate allowance.","evidenceIds":["e1"]},"conditions":[{"text":"The disease is one listed in or under art. 118 and the application led to a positive decision.","evidenceIds":["e2"]}],"exceptions":[{"text":"For diseases other than mesothelioma the allowance is reduced according to the damage suffered, under criteria set by the King. The royal decree sets an amount per percent of physical incapacity.","evidenceIds":["e3","e4"]},{"text":"A victim with several asbestos diseases can combine the allowances only up to EUR 1,500 a month.","evidenceIds":["e5"]}],"timing":[{"text":"Due from the first day of the month in which the existence of the recognised disease was objectively established.","evidenceIds":["e1"]},{"text":"It cannot start earlier than the first day of the fourth month before the month in which the application was submitted.","evidenceIds":["e6"]},{"text":"Payable monthly in arrears.","evidenceIds":["e7"]},{"text":"The present wording of these rules applies from 1 June 2019 (Act of 5 May 2019).","evidenceIds":["e8"]},{"text":"The royal decree covers cancer of the larynx and of the lung from 1 June 2019 and ovarian cancer from 19 August 2022.","evidenceIds":["e9","e10"]}],"quantities":[{"text":"Mesothelioma: EUR 1,500 a month in the royal decree, before indexation.","evidenceIds":["e11","e12"]},{"text":"Asbestosis and cancer of the larynx, lung or ovary caused by asbestos: EUR 15 a month per percent of physical incapacity in the royal decree, before indexation.","evidenceIds":["e4","e12"]}],"limitations":["The amounts are those stated in the Act or the royal decree. Art. 120, § 4, indexes the benefits; the amounts payable today are UNKNOWN because no official indexed amounts are archived.","A reduction for other compensation is governed by art. 121.","The royal decree of 11 May 2007 was read in the archived Dutch consolidation, updated to 20 February 2023. Later amendments were not read.","The benefit is paid by the Fund. The record creates no duty for an employer.","Read in the archived Dutch and French consolidations of the Programme Act (I) of 27 December 2006. The Dutch copy was updated to 4 June 2024. The Official Gazette texts of the amending acts and later amendments were not read.","Split on 24 December 2026 from lk-b31ac0fa-6683-4d5d-b3d8-0b4bb365d6e6; this record states only the monthly allowance (art. 120, § 1).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-b31ac0fa-6683-4d5d-b3d8-0b4bb365d6e6","evidenceIds":["e1"],"note":"Atomic successor: the monthly allowance (art. 120, § 1)."},{"type":"DEPENDS_ON","target":"lk-6b377f42-77a7-401e-ba73-9e498a9c79db","evidenceIds":["e1"],"note":"The allowance presupposes a disease of art. 118."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-08-19","evidenceIds":["e10","e13"],"note":"Latest marker among the quoted parts: art. 10 of the royal decree of 11 May 2007 on the Asbestos Fund (royal decree of 7 November 2022, art. 3) and art. 120 of the Programme Act (I) of 27 December 2006 (Act of 14 June 2022), both from 19 August 2022. Earlier wordings applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-26755c92-3bb8-470f-861c-748a218223a1

- inputSha256: `f355c23091f5eb7c945b2fa0b8e84cf87ebb56a9ecb209ba23c9bf0f1d7c0d80`
- dependencyDigests: `{}`
- passages: programme-act-2006-12-27-gazette/p-f22e114e9d0406cf288d5889 (cited), programme-act-2006-12-27-gazette/p-eb69082d36445aea0e4ce2b4 (cited), programme-act-2006-12-27-gazette/p-b258444eaa049fab798981bd (context), limosa-royal-decree-2007-03-20/p-b43b63788e420f6c6a4a32e6 (context), limosa-royal-decree-2007-03-20/p-37df9272ebb51d2fc1e540d9 (cited), limosa-royal-decree-2007-03-20/p-33a20ccffeca2ab946a4ff73 (context), programme-act-2006-12-27-gazette/p-b2a0d728185997bdc4c7849b (context), limosa-royal-decree-2007-03-20/p-7fb2897352be7e2694df91f9 (context), limosa-royal-decree-2007-03-20/p-d4495f87122afadeb081cf88 (cited), limosa-royal-decree-2007-03-20/p-023be845464bc5a72615278a (context), programme-act-2006-12-27-gazette/p-91cecdf207e737558c13908b (context), programme-act-2006-12-27-gazette/p-e4ead5edf3c99c17471ce635 (cited), programme-act-2006-12-27-gazette/p-94b6434a273b23af757c5857 (context), programme-act-2006-12-27-gazette/p-ad2369c3f0a4dabdb5fa3780 (context), programme-act-2006-12-27-gazette/p-077993a5c057b8f6ea7d10a9 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-26755c92-3bb8-470f-861c-748a218223a1","kind":"reference","title":"Programme Act (I) 2006 art. 139, fifth paragraph (original text, chapter in force from 1 April 2007): the King sets the period within which a Limosa declaration for a posted worker can be cancelled; Limosa royal decree art. 6 (from 1 July 2013) requires cancellation when the posting does not take place in the declared period, without stating a period","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"programme-act-2006-12-27-gazette","passageId":"p-eb69082d36445aea0e4ce2b4","quote":"De Koning bepaalt binnen welke termijn een voorafgaande melding kan worden geannuleerd."},{"id":"e2","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-37df9272ebb51d2fc1e540d9","quote":"Indien de detachering niet plaatsvindt in de gemelde periode, moet de aangever zijn melding annuleren"},{"id":"e3","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-37df9272ebb51d2fc1e540d9","quote":"(1)<KB 2013-03-19/01, art. 3, 003; Inwerkingtreding : 01-07-2013>"},{"id":"e4","sourceId":"programme-act-2006-12-27-gazette","passageId":"p-f22e114e9d0406cf288d5889","quote":"De Koning kan, in voorkomend geval, onder de voorwaarden die Hij bepaalt"},{"id":"e5","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-d4495f87122afadeb081cf88","quote":"Deze afwijking geldt evenwel niet voor activiteiten in de bouwsector, zoals hierna gedefinieerd"},{"id":"e6","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-d4495f87122afadeb081cf88","quote":"die door hun werkgever geleverd werden"},{"id":"e7","sourceId":"programme-act-2006-12-27-gazette","passageId":"p-e4ead5edf3c99c17471ce635","quote":"Art. 167. Dit hoofdstuk treedt in werking op 1 april 2007."},{"id":"e8","sourceId":"programme-act-2006-12-27-gazette","passageId":"p-077993a5c057b8f6ea7d10a9","quote":"verstrijkt de termijn voor het doen van de verplichte melding 6 maanden na de inwerkingtreding van dit hoofdstuk."},{"id":"e9","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-d4495f87122afadeb081cf88","quote":"(1)<KB 2022-07-30/07, art. 2, 008; Inwerkingtreding : 02-02-2022>"}],"actor":{"text":"The King (delegation); under the implementing decree, the declarant of the art. 139 declaration.","evidenceIds":["e1","e2"]},"action":{"text":"The King determines the period within which a prior declaration can be cancelled.","evidenceIds":["e1"]},"exceptions":[{"text":"Chapter VIII does not apply to the categories of posted workers and their employers excluded by the King under art. 138, second paragraph: Limosa royal decree of 20 March 2007, art. 1 (current wording read), for example specialised technicians doing urgent maintenance or repair of machines or equipment their employer supplied, for at most 5 days a calendar month; the exclusion for initial assembly or first installation of supplied goods (at most eight days) does not apply to construction activities.","evidenceIds":["e4","e5","e6"]}],"timing":[{"text":"Art. 6 of the Limosa royal decree of 20 March 2007, in its wording in force from 1 July 2013, obliges the declarant to cancel the declaration if the posting does not take place in the declared period; it states no cancellation period. Whether a period applied before 1 July 2013 is unknown (the earlier wording of art. 6 is not archived).","evidenceIds":["e2","e3"]},{"text":"Chapter VIII of Title IV (arts. 137-167) entered into force on 1 April 2007 (art. 167). For work in Belgium already started before the entry into force, the deadline for the compulsory declaration expired six months after the chapter entered into force (art. 165, spent transitional rule).","evidenceIds":["e7","e8"]}],"limitations":["Split in LR5 from lk-ad11ec94-8c45-427a-b96a-bfea4de21a26; passages: p-eb69082d36445aea0e4ce2b4, p-f22e114e9d0406cf288d5889, p-077993a5c057b8f6ea7d10a9, p-e4ead5edf3c99c17471ce635, p-d4495f87122afadeb081cf88, p-37df9272ebb51d2fc1e540d9.","Original Gazette text of 28 December 2006 (programme-act-2006-12-27-gazette, Dutch; French text programme-act-2006-12-27-gazette-fr), read with the Justel consolidation (programme-act-2006-12-27, text to 4 June 2024) and the Limosa royal decree of 20 March 2007 (limosa-royal-decree-2007-03-20, Justel consolidation; only its current wording is archived, so earlier wordings of its exclusions, among them art. 2, 5° to 7°, repealed from 1 January 2019, stay unknown). Historical reading of the 2006 text; force on 16 December 2026 not verified against the Belgian Official Gazette.","Current rule: lk-a322e43e-741e-4047-87ae-9f13d4d84f86 (art. 139 as consolidated); the prior declaration itself (art. 139, first paragraph) is lk-13331255-48a8-434a-a8c1-879138db2b42.","Art. 6 of the Limosa royal decree is recorded in lk-bf2d3057-78d6-42a9-af4b-28b21dd8ed4d.","The bill memorandum (Chamber document 51 2773/001, p. 97, parliamentary document, not law) explains that an unlimited right to cancel would be too dangerous because cancellations could be used to erase the traces after the work; context only.","LR5 improvement 2026-12-16: split from the compound record lk-ad11ec94-8c45-427a-b96a-bfea4de21a26, which a blind Opus initial review (run-lr5-opus-w13-c192-b, package lp-c1922cd020fb0fb05d8887fd) found bundled independently amendable rules; this record states the delegation of art. 139, fifth paragraph, on the cancellation period. Scope (art. 138 and the Limosa royal decree exclusions), entry into force (art. 167) and the spent transition (art. 165) added; quotations re-checked against the archived texts. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-ad11ec94-8c45-427a-b96a-bfea4de21a26","evidenceIds":["e1"],"note":"Atomic successor: art. 139, fifth paragraph (King sets the cancellation period)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-02-02","evidenceIds":["e9","e3","e7"],"note":"Start of the current list of excluded workers in art. 1 of the Limosa royal decree of 20 March 2007, to which the exception in this record refers. Only point 1° on international transport changed then; the two exclusions quoted here are older. Art. 6 of that decree has its cited wording since 1 July 2013, and art. 139 of the Programme Act (I) of 27 December 2006 applies since 1 April 2007 (art. 167)."},"applicationUntil":{"status":"UNKNOWN","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### programme-act-2006-12-27 p-551e07b5f5dfff13ca796013 (context by lk-a92e5842-ff92-49bf-8046-8a300c596757, lk-ac62d8f1-0f1d-4d50-a821-7defe8eb2be3, lk-f6ab9fb8-392a-4eb3-8786-0f7312e17667)

```text
Art. 140. De Koning bepaalt de groepen gegevens die in de voorafgaande melding zoals bedoeld in artikel 139 moeten worden opgenomen.
De Rijksdienst voor Sociale Zekerheid bepaalt de inhoud van deze groepen gegevens.
Onderafdeling 2. - Verplichtingen van de eindgebruikers of opdrachtgevers.
```

### programme-act-2006-12-27 p-53f4d577d01610752fb647a8 (cited by lk-a92e5842-ff92-49bf-8046-8a300c596757, lk-f6ab9fb8-392a-4eb3-8786-0f7312e17667)

```text
Art. 141.Iedere persoon bij wie of voor wie door personen bedoeld in artikel 137, 2� [1 ...]1, rechtstreeks of via onderaanneming werkzaamheden verricht worden, moet via elektronische weg, voorafgaand aan het begin van de tewerkstelling van deze personen, de identiteitsgegevens van deze personen die niet in de mogelijkheid zijn het ontvangstbewijs afgeleverd overeenkomstig artikel 139, vierde lid van dit hoofdstuk, voor te leggen, melden aan de Rijksdienst voor Sociale Zekerheid, volgens de modaliteiten bepaald door de Koning.
Zodra de melding bedoeld in het vorige lid is uitgevoerd, ontvangt de aangever een ontvangstbewijs overeenkomstig artikel 3 van de voornoemde wet van 24 februari 2003.
De Koning bepaalt de modaliteiten en de groepen gegevens die moeten voorkomen in deze melding.
De Rijksdienst voor Sociale Zekerheid bepaalt de inhoud van deze groepen gegevens.
De Koning kan de personen aanduiden die vrijgesteld zijn van deze verplichting.
----------
(1)<W 2013-11-11/03, art. 5, 017; Inwerkingtreding : 01-07-2013>
Onderafdeling 3. - Wijzigende en schorsende bepalingen.
Onderonderafdeling 1. - Wijziging van de wet van 5 maart 2002 tot omzetting van de richtlijn 96/71/EG van het Europees Parlement en de Raad van 16 december 1996 betreffende de terbeschikkingstelling van werknemers met het oog op het verrichten van diensten, en tot invoering van een vereenvoudigd stelsel betreffende het bijhouden van sociale documenten door ondernemingen die in Belgi� werknemers ter beschikking stellen.
```

### programme-act-2006-12-27 p-e7119f362778e61cd9ccc021 (context by lk-a92e5842-ff92-49bf-8046-8a300c596757, lk-f6ab9fb8-392a-4eb3-8786-0f7312e17667)

```text
Art. 142. Artikel 8 van de wet van 5 maart 2002 tot omzetting van de richtlijn 96/71/EG van het Europees Parlement en de Raad van 16 december 1996 betreffende de terbeschikkingstelling van werknemers met het oog op het verrichten van diensten, en tot invoering van een vereenvoudigd stelsel betreffende het bijhouden van sociale documenten door ondernemingen die in Belgi� werknemers ter beschikking stellen, wordt vervangen als volgt :
" Art. 8. - De werkgever die de voorafgaande melding, bedoeld bij het artikel 139 van de programmawet (I) van 27 december 2006, heeft verricht, en de werkgever die ervan vrijgesteld is krachtens artikel 138, tweede lid, van dezelfde wet, zijn niet gehouden gedurende een door de Koning vastgestelde periode tot het opstellen van het arbeidsreglement bedoeld bij artikel 4 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen.
Onder dezelfde voorwaarden zijn zij er niet toe gehouden de bepalingen opgenomen onder Titel II, Hoofdstuk IV, afdeling 2, van de programmawet van 22 december 1989 na te leven. ".
Onderonderafdeling 2. - Wijziging van het koninklijk besluit nr. 5 van 23 oktober 1978 betreffende het bijhouden van sociale documenten
```

### programme-act-2006-12-27 p-ebf4260176f58a6228b75671 (context by lk-a92e5842-ff92-49bf-8046-8a300c596757, lk-ac62d8f1-0f1d-4d50-a821-7defe8eb2be3, lk-f25a5845-cf0b-4211-8ad0-106ab19dd0dc, lk-f6ab9fb8-392a-4eb3-8786-0f7312e17667)

```text
Art. 166. Artikel 3, eerste lid, van de wet van 8 augustus 1983 tot regeling van een Rijksregister van de natuurlijke personen, gewijzigd bij de wetten van 24 mei 1994 en 25 maart 2003, wordt aangevuld als volgt :
" 14� de verblijfstoestand voor de vreemdelingen bedoeld in artikel 2. "
```

### programme-act-2006-12-27 p-2451785af2eaf4b45001c283 (cited by lk-a92e5842-ff92-49bf-8046-8a300c596757, lk-ac62d8f1-0f1d-4d50-a821-7defe8eb2be3, lk-f25a5845-cf0b-4211-8ad0-106ab19dd0dc, lk-f6ab9fb8-392a-4eb3-8786-0f7312e17667)

```text
Art. 167. Dit hoofdstuk treedt in werking op 1 april 2007.
HOOFDSTUK IX. - Gezinbijslag.
Afdeling 1. - Bevestiging van koninklijke besluiten.
```

### programme-act-2006-12-27 p-577b34ffebd96c6c280f17ec (context by lk-a92e5842-ff92-49bf-8046-8a300c596757, lk-ac62d8f1-0f1d-4d50-a821-7defe8eb2be3, lk-f25a5845-cf0b-4211-8ad0-106ab19dd0dc, lk-f6ab9fb8-392a-4eb3-8786-0f7312e17667)

```text
Art. 168. Het koninklijk besluit van 20 juli 2006 tot verhoging van de leeftijdstoeslagen bedoeld in de artikelen 44 en 44bis van de samengeordende wetten betreffende de kinderbijslag voor loonarbeiders en het koninklijk besluit van 20 juli 2006 tot verhoging van de leeftijdsbijslagen bedoeld in de artikelen 44 en 44bis van de samengeordende wetten betreffende de kinderbijslag voor loonarbeiders, en tot wijziging van het koninklijk besluit van 25 oktober 1971 tot uitvoering van de wet van 20 juli 1971 tot instelling van gewaarborgde gezinsbijslag, worden bevestigd bij deze wet.
```

### rsz-client-report-about p-5a8996b0c22714f4ce766b53 (context by lk-a92e5842-ff92-49bf-8046-8a300c596757, lk-ac62d8f1-0f1d-4d50-a821-7defe8eb2be3)

```text
QR-code
Sinds 1 maart 2014 bevat het meldingsbewijs L1 een QR-code. Daarmee kunt u personen die werken in onroerende staat uitvoeren, op een eenvoudige manier registreren in Checkinatwork. Vanaf 14 april 2015 bevat de QR-code ook de belangrijkste gegevens uit de Limosamelding.
Meer informatie over de QR-code
```

### rsz-client-report-about p-3767af5c3abf2bdb193647fd (cited by lk-a92e5842-ff92-49bf-8046-8a300c596757)

```text
Uw eigen meldingsbewijs
Voor iedere melding die u doet, krijgt u zelf ook een specifiek Limosa-meldingsbewijs.
Dit document moet u kunnen tonen aan de inspectiediensten.
```

### rsz-client-report-about p-b36f226717bf9dac966336ef (context by lk-a92e5842-ff92-49bf-8046-8a300c596757)

```text
Als u geen melding doet
Als u het ontbreken van een Limosa-1 niet meldt, kan dit aanleiding geven tot sancties.
Meer info over Als u geen melding doet
```

### limosa-royal-decree-2007-03-20 p-33a20ccffeca2ab946a4ff73 (cited by lk-a92e5842-ff92-49bf-8046-8a300c596757, lk-f6ab9fb8-392a-4eb3-8786-0f7312e17667, lk-26755c92-3bb8-470f-861c-748a218223a1)

```text
Art. 7.De melding bedoeld in artikelen 141 en 155 van voornoemde programmawet van 27 december 2006 bevat de volgende gegevens :
1° Identificatiegegevens van de aangever. In het geval dat deze reeds beschikt over een ondernemingsnummer of identificatienummer bij de sociale zekerheid, indien het gaat om een natuurlijke persoon die niet de hoedanigheid heeft van onderneming in de zin van de voormelde wet van 16 januari 2003, volstaat dit nummer.
2° Identificatiegegevens met betrekking tot de gedetacheerde werknemer of zelfstandige [1 ...]1. In het geval dat deze reeds beschikt over een identificatienummer van het Rijksregister of Identificatienummer van de Kruispuntbank bedoeld in artikel 8 van voornoemde wet van 15 januari 1990, volstaat dit nummer.
3° Identificatiegegevens met betrekking tot de werkgever van de gedetacheerde werknemer [1 ...]. [1 In het geval dat deze reeds beschikt]1 over een ondernemingsnummer of identificatienummer bij de sociale zekerheid, indien het gaat om een natuurlijke persoon die niet de hoedanigheid heeft van onderneming in de zin van de voormelde wet van 16 januari 2003, volstaat dit nummer.
----------
(1)<KB 2013-12-20/13, art. 3, 004; Inwerkingtreding : 01-07-2013>
```

### limosa-royal-decree-2007-03-20 p-13461db86d1b0f1c0c8a5cf2 (cited by lk-a92e5842-ff92-49bf-8046-8a300c596757, lk-f6ab9fb8-392a-4eb3-8786-0f7312e17667)

```text
Art. 8. Zijn vrijgesteld van de verplichting opgelegd door artikelen 141 en 155 van voornoemde programmawet van 27 december 2006 om via elektronische weg aan de bevoegde instelling de hierbij bedoelde werknemers of zelfstandigen te melden :
- elke natuurlijke persoon, indien de tewerkstelling van de gedetacheerde werknemers of zelfstandigen bedoeld in artikel 141 of 155 van voornoemde programmawet van 27 december 2006 voor strikt private doeleinden geschiedt.
```

### limosa-royal-decree-2007-03-20 p-3ce913fdb589965d704d949f (context by lk-a92e5842-ff92-49bf-8046-8a300c596757, lk-f25a5845-cf0b-4211-8ad0-106ab19dd0dc, lk-f6ab9fb8-392a-4eb3-8786-0f7312e17667)

```text
Art. 9.Worden, onverminderd de plichten van de officieren van gerechtelijke politie, aangewezen als ambtenaren en beambten belast met het toezicht op de uitvoering van Hoofdstuk 8 van Titel IV van de programmawet (I) van 27 december 2006 :
1° [2 ...]2
2° de [1 ...]1 inspecteurs van de Algemene directie Toezicht op de Sociale Wetten van de FOD Werkgelegenheid, Arbeid en Sociaal Overleg;
3° de sociale [1 ...]1 inspecteurs van de Algemene directie Inspectie van de Rijksdienst voor Sociale Zekerheid;
4° de [1 sociale inspecteurs]1 van de Algemene directie Toezicht op het Welzijn op het Werk van de FOD Werkgelegenheid, Arbeid en Sociaal Overleg;
5° de [1 sociale inspecteurs]1 van de Rijksdienst voor Arbeidsvoorziening, aangewezen overeenkomstig artikel 22 van de wet van 14 februari 1961 voor economische expansie;
6° de [1 sociale inspecteurs]1 van het Rijksinstituut voor de Sociale Verzekeringen der Zelfstandigen.
Als een van deze aangewezen ambtenaren feiten vaststelt die onder de bevoegdheid vallen van een andere dienst belast met het toezicht op de huidige wet, dan maakt deze ambtenaar onmiddellijk aan de bevoegde controledienst de elementen over die nodig zijn voor de vaststelling van de inbreuk.
----------
(1)<KB 2013-03-19/01, art. 4, 003; Inwerkingtreding : 01-07-2013>
(2)<KB 2017-06-22/02, art. 23, 005; Inwerkingtreding : 01-07-2017>
```

### programme-act-2006-12-27 p-fbb20b225562a202705bfb59 (cited by lk-ac62d8f1-0f1d-4d50-a821-7defe8eb2be3, lk-f25a5845-cf0b-4211-8ad0-106ab19dd0dc, lk-f6ab9fb8-392a-4eb3-8786-0f7312e17667)

```text
Art. 138.Dit hoofdstuk is van toepassing op :
- de gedetacheerde werknemers en op hun werkgevers;
- [1 ...]1
- de gedetacheerde zelfstandigen;
- [1 ...]1
De Koning kan, in voorkomend geval, onder de voorwaarden die Hij bepaalt, en rekening houdend met de duur van hun prestaties in Belgi� of met de aard van hun activiteiten, categorie�n van gedetacheerde werknemers en hun werkgevers [1 ...]1 uitsluiten van de toepassing van dit hoofdstuk.
De Koning kan ook, in voorkomend geval, onder de voorwaarden die Hij bepaalt, en rekening houdend met de duur van hun prestaties in Belgi� of met de aard van hun activiteiten, categorie�n van gedetacheerde zelfstandigen [1 ...]1 uitsluiten van de toepassing van dit hoofdstuk.
----------
(1)<W 2013-11-11/03, art. 3, 017; Inwerkingtreding : 01-07-2013>
Afdeling 2. - De voorafgaande melding voor gedetacheerde werknemers.
Onderafdeling 1. - De voorafgaande melding.
```

### programme-act-2006-12-27 p-aeeef0ced697c0a0d1007aa8 (cited by lk-ac62d8f1-0f1d-4d50-a821-7defe8eb2be3, lk-f25a5845-cf0b-4211-8ad0-106ab19dd0dc, lk-f6ab9fb8-392a-4eb3-8786-0f7312e17667)

```text
Art. 139.Voorafgaandelijk aan de tewerkstelling van een werknemer gedetacheerd op het Belgische grondgebied moet zijn werkgever of een aangestelde of zijn lasthebber bij de Rijksdienst voor Sociale Zekerheid een elektronische melding doen, opgemaakt overeenkomstig artikel 140, volgens de modaliteiten bepaald door de Koning.
[1 ...]1
Wanneer de werkgever of een aangestelde of zijn lasthebber [1 ...]1 in de onmogelijkheid verkeren om deze melding via elektronische weg te doen, mogen zij deze zenden per fax of per brief aan de Rijksdienst voor Sociale Zekerheid volgens de modaliteiten bepaald door deze Rijksdienst.
Zodra de melding bedoeld in de vorige leden is uitgevoerd, ontvangt de aangever een ontvangstbewijs overeenkomstig artikel 3 van de wet van 24 februari 2003 betreffende de modernisering van het beheer van de sociale zekerheid en betreffende de elektronische communicatie tussen ondernemingen en de federale overheid. Indien de melding is gedaan per fax of per brief, levert de Rijksdienst voor Sociale Zekerheid een ontvangstmelding af per fax of per brief overeenkomstig een model dat hij vaststelt.
De Koning bepaalt binnen welke termijn een voorafgaande melding kan worden geannuleerd.
Indien de detachering langer duurt dan de initieel gemelde duur, moet de aangever, voorafgaand aan het einde van de gemelde duur, een nieuwe melding doen.
----------
(1)<W 2013-11-11/03, art. 4, 017; Inwerkingtreding : 01-07-2013>
```

### rsz-client-report-about p-585543c02d3c242254ad06b0 (context by lk-ac62d8f1-0f1d-4d50-a821-7defe8eb2be3)

```text
Hoe melden?
U moet eerst een gebruikersnaam en een wachtwoord aanvragen.
Daarna kan u snel en eenvoudig een melding doen via de onlinedienst.
```

### rsz-client-report-about p-677b5347d45df1aa48182103 (cited by lk-ac62d8f1-0f1d-4d50-a821-7defe8eb2be3)

```text
Hoe ziet een Limosa-1 er uit?
Van elke aangifte ontvangt de aanvrager onmiddellijk een ontvangstbewijs Limosa-1 .pdf - Nieuw venster. De elektronische versies van deze ontvangstbewijzen moeten afgedrukt worden.
```

### programme-act-2006-12-27 p-32fb0c4d6e5f9900838228e4 (cited by lk-ac62d8f1-0f1d-4d50-a821-7defe8eb2be3, lk-f25a5845-cf0b-4211-8ad0-106ab19dd0dc, lk-f6ab9fb8-392a-4eb3-8786-0f7312e17667)

```text
Art. 137. Voor de toepassing van dit hoofdstuk en zijn uitvoeringsbesluiten, wordt begrepen onder :
1� werknemers : de personen die tegen loon en onder het gezag van een andere persoon, arbeidsprestaties leveren;
2� gedetacheerde werknemers : de personen bedoeld in punt 1� die in Belgi� tijdelijk of gedeeltelijk een arbeidsprestatie leveren en die hetzij,
a) gewoonlijk werken op het grondgebied van een of meer andere landen dan Belgi�,
b) zijn aangeworven in een ander land dan Belgi�;
3� werkgevers : de natuurlijke of rechtspersonen die de in 2� bedoelde werknemers tewerkstellen;
4� [1 ...]1
5� [1 ...]1
6� [2 Risicosectoren : sectoren die vastgesteld worden door de Koning bij een besluit vastgesteld na overleg in de Ministerraad waarvoor het risico geobjectiveerd werd door de sociale inlichtingen- en opsporingsdienst als bedoeld in artikel 6 van het Sociaal Strafwetboek en die voor advies voorgelegd zijn aan de betrokken sociale partners, ieder wat zijn bevoegdheid betreft, binnen een termijn van vier maanden na de vraag om advies, overeenkomstig de procedure als bepaald door de Koning;]2
7� [3 zelfstandigen : alle natuurlijke personen die een beroepsbezigheid uitoefenen waarvoor zij niet door een arbeidsovereenkomst of door een statuut verbonden zijn;]3
8� [3 gedetacheerde zelfstandigen :
a) de personen als bedoeld in punt 7�, die in Belgi� tijdelijk of gedeeltelijk een of meerdere zelfstandige activiteiten uitoefenen, behorende tot de in punt 6� beoogde risicosectoren, zonder er permanent te verblijven en die gewoonlijk werken op het grondgebied van een of meer andere landen dan Belgi�;
b) de personen die uit het buitenland komen en zich naar Belgi� begeven om er tijdelijk een zelfstandige beroepsactiviteit uit te oefenen in ��n van de in punt 6� beoogde risicosectoren, of om er zich tijdelijk te vestigen als zelfstandige om er een activiteit uit te oefenen in ��n van de in punt 6� beoogde risicosectoren;]3
9� [1 ...]1
10� [1 ...]1
11� [1 ...]1
----------
(1)<W 2013-11-11/03, art. 2, 017; Inwerkingtreding : 01-07-2013>
(2)<W 2015-11-16/05, art. 47, 026; Inwerkingtreding : 01-01-2017
(3)<W 2015-11-16/05, art. 47, 2), 026; Inwerkingtreding : 01-01-2019>
```

### limosa-royal-decree-2007-03-20 p-7fb2897352be7e2694df91f9 (context by lk-ac62d8f1-0f1d-4d50-a821-7defe8eb2be3, lk-f6ab9fb8-392a-4eb3-8786-0f7312e17667, lk-26755c92-3bb8-470f-861c-748a218223a1)

```text
Tekst
```

### limosa-royal-decree-2007-03-20 p-d4495f87122afadeb081cf88 (cited by lk-ac62d8f1-0f1d-4d50-a821-7defe8eb2be3, lk-f25a5845-cf0b-4211-8ad0-106ab19dd0dc, lk-f6ab9fb8-392a-4eb3-8786-0f7312e17667, lk-26755c92-3bb8-470f-861c-748a218223a1)

```text
Artikel 1.De volgende categorieën van gedetacheerde werknemers worden uit het toepassingsgebied van het Hoofdstuk 8 van Titel IV van de programmawet (I) van 27 december 2006 gesloten :
1° De werknemers tewerkgesteld in de sector van het internationaal vervoer van personen of goederen, tenzij deze werknemers cabotageactiviteiten op het Belgisch grondgebied verrichten [1 in een andere sector dan het wegvervoer]1;
2° De werknemers die naar België worden gedetacheerd voor de initiële assemblage en/of de eerste installatie van een goed, die een wezenlijk bestanddeel uitmaakt van een overeenkomst voor de levering van goederen en die noodzakelijk is voor het in werking stellen van het geleverde goed en die uitgevoerd wordt door gekwalificeerde en/of gespecialiseerde werknemers van de leverende onderneming, wanneer de duur van de bedoelde werken niet meer dan acht dagen bedraagt. Deze afwijking geldt evenwel niet voor activiteiten in de bouwsector, zoals hierna gedefinieerd;
3° De werknemers die als gespecialiseerde technici tewerkgesteld worden door een in het buitenland gevestigde werkgever en naar België komen om dringende onderhoudswerken of dringende reparatiewerken uit te voeren aan machines of apparatuur die door hun werkgever geleverd werden aan de in België gevestigde onderneming in dewelke de reparaties of het onderhoud plaatsvinden, mits hun verblijf nodig voor de activiteiten, niet meer dan 5 dagen per kalendermaand bedraagt;
4° De werknemers die naar België komen voor het bijwonen van wetenschappelijke congressen (...); <KB 2007-08-31/34, art. 1, 1°, 002; Inwerkingtreding : 01-04-2007>
5° De werknemers die naar België komen voor het bijwonen van vergaderingen in beperkte kring, (mits hun aanwezigheid op deze vergaderingen maximum 60 dagen per kalenderjaar niet overschrijdt, met een maximum van 20 opeenvolgende kalenderdagen per vergadering); <KB 2007-08-31/34, art. 1, 2°, 002; Inwerkingtreding : 01-04-2007>
6° De werknemers die door een overheidsdienst worden tewerkgesteld;
7° De werknemers die tewerkgesteld worden door een internationale instelling van publiek recht in België gevestigd en waarvan het statuut geregeld wordt door een in werking getreden verdrag;
8° De leden van een diplomatieke of consulaire zending;
9° De werknemers die in het buitenland verblijven, er tewerkgesteld worden door een in het buitenland gevestigde werkgever en die naar België komen om aan internationale sportwedstrijden deel te nemen evenals de scheidsrechters, begeleiders, officiële vertegenwoordigers, personeelsleden en alle andere personen geaccrediteerd en/of erkend door internationale of nationale sportfederaties, voorzover hun verblijf in het land, nodig voor deze activiteiten, de duur van de sportproef en hoogstens 3 maanden per kalenderjaar niet overschrijdt;
10° De artiesten met internationale faam evenals de begeleiders waarvan de aanwezigheid vereist is voor het schouwspel op voorwaarde dat hun verblijf in België, nodig voor deze activiteiten, niet meer dan 21 dagen per kwartaal bedraagt;
11° De vorsers en de leden van een wetenschappelijk team die in het buitenland verblijven en door een universiteit of een wetenschappelijke instelling gevestigd in het buitenland worden tewerkgesteld, die in België aan een wetenschappelijk programma in een onthaaluniversiteit of een wetenschappelijke instelling deelnemen, op voorwaarde dat hun verblijf, nodig voor deze activiteiten, niet meer dan 3 maanden per kalenderjaar bedraagt.
----------
(1)<KB 2022-07-30/07, art. 2, 008; Inwerkingtreding : 02-02-2022>
```

### limosa-royal-decree-2007-03-20 p-023be845464bc5a72615278a (cited by lk-ac62d8f1-0f1d-4d50-a821-7defe8eb2be3, lk-f25a5845-cf0b-4211-8ad0-106ab19dd0dc, lk-f6ab9fb8-392a-4eb3-8786-0f7312e17667, lk-26755c92-3bb8-470f-861c-748a218223a1)

```text
Art. 2.De volgende categorieën van gedetacheerde zelfstandigen worden uit het toepassingsgebied van het Hoofdstuk 8 van Titel IV van de programmawet (I) van 27 december 2006 gesloten :
1° de naar België gedetacheerde zelfstandige, voor de initiële assemblage en/of de eerste installatie van een goed, die een wezenlijk bestanddeel uitmaakt van een overeenkomst voor de levering van goederen en die noodzakelijk is voor het in werking stellen van het geleverde goed en die uitgevoerd wordt door de zelfstandige die het goed levert, wanneer de duur van de bedoelde werken niet meer dan acht dagen bedraagt. Deze afwijking geldt evenwel niet voor activiteiten in de bouwsector, zoals hierna gedefinieerd;
2° de naar België gedetacheerde zelfstandige om dringende onderhoudswerken of dringende reparatiewerken uit te voeren aan machines of apparatuur die door hem geleverd werden aan de in België gevestigde onderneming in dewelke de reparaties of het onderhoud plaatsvinden, mits zijn verblijf nodig voor de activiteiten, niet meer dan 5 dagen per kalendermaand bedraagt;
3° de zelfstandigen die geen hoofdverblijfplaats in België hebben en er conferenties geven, of hieraan deelnemen (...); <KB 2007-08-31/34, art. 2, 1°, 002; Inwerkingtreding : 01-04-2007>
4° de zelfstandigen die geen hoofdverblijfplaats in België hebben en er aan vergaderingen in beperkte kring deelnemen, (mits hun aanwezigheid op deze vergaderingen maximum 60 dagen per kalenderjaar niet overschrijdt, met een maximum van 20 opeenvolgende kalenderdagen per vergadering); <KB 2007-08-31/34, art. 2, 2°, 002; Inwerkingtreding : 01-04-2007>
5° [1 ...]1
6° [1 ...]1
7° [1 ...]1
8° de zakenlui die zich naar België begeven voorzover de duur van het verblijf, nodig voor hun activiteiten, geen 5 dagen per kalendermaand overschrijdt;
9° de bestuurders en de mandatarissen van vennootschappen die zich naar België begeven om deel te nemen aan raden van bestuur en algemene vergaderingen van vennootschappen, voor zover de duur van het verblijf, nodig voor deze activiteiten, geen 5 dagen per kalendermaand overschrijdt.
----------
(1)<KB 2018-12-21/16, art. 1, 007; Inwerkingtreding : 01-01-2019>
```

### programme-act-2006-12-27 p-1f804ff9a5094b13174e48b7 (context by lk-b1deda27-253a-4c34-a6c2-53ce82f426a9, lk-d472e5cd-0865-4e52-9c60-464f933204ae)

```text
Art. 264. In artikel 18 van de wet van 8 juni 1998 betreffende de radiocommunicatie van de hulp- en veiligheidsdiensten worden de volgende wijzigingen aangebracht :
1� in � 1 wordt het woord " vier " vervangen door het woord " twee ";
2� � 3 wordt vervangen als volgt :
" � 3. Een lid van het college van commissarissen wordt benoemd door het Rekenhof. Het andere lid wordt benoemd door de algemene vergadering van de aandeelhouders.
Het lid dat wordt benoemd door het Rekenhof, wordt benoemd onder de leden van het Rekenhof. Het andere lid wordt benoemd onder de leden, natuurlijke of rechtspersonen, van het Instituut der Bedrijfsrevisoren, in overeenstemming met artikel 130 van de wet van 7 mei 1999 houdende het Wetboek van vennootschappen. "
```

### programme-act-2006-12-27 p-d623cdda17108103f282c994 (cited by lk-b1deda27-253a-4c34-a6c2-53ce82f426a9, lk-d472e5cd-0865-4e52-9c60-464f933204ae)

```text
Art. 265. Artikel 22 van dezelfde wet wordt aangevuld met de volgende leden :
" Nieuwe, grote bouw- en infrastructuurwerken, waarvan de radiodekking niet tot stand was gebracht in de bovenvermelde overheidsopdracht, moeten voor een veiligheidsevaluatie voorgelegd worden aan een veiligheidscommissie. Deze veiligheidscommissie oordeelt of de voorgelegde bouw- en infrastructuurwerken uit veiligheidsoverwegingen moeten voorzien worden van ASTRID-radiodekking voor de hulp- en veiligheidsdiensten. Indien de veiligheidscommissie dit noodzakelijk oordeelt, wordt de bouwheer verplicht, te zijnen laste uitrustingen, met name radiostations in de zin van artikel 2, 38�, van de wet van 13 juni 2005 betreffende de elektronische communicatie, te installeren en te onderhouden om in deze bouw- en infrastructuurwerken een minimale radiodekking tot stand te brengen ten behoeve van het ASTRID-netwerk voor de elektronische communicatie van de hulp- en veiligheidsdiensten.
De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, de nadere regels voor de samenstelling en de werking van deze veiligheidscommissie en preciseert haar opdrachten. De Koning stelt, op advies van de commissie, eveneens bij een besluit vastgesteld na overleg in de Ministerraad, de criteria vast voor het bepalen van de bouw- en infrastructuurwerken, bedoeld in het eerste lid. "
```

### programme-act-2006-12-27 p-f42e4f4d9f717333bb3a32a9 (cited by lk-b1deda27-253a-4c34-a6c2-53ce82f426a9, lk-d472e5cd-0865-4e52-9c60-464f933204ae)

```text
Art. 266. Artikel 264 treedt in werking de dag waarop deze wet in het Belgisch Staatsblad wordt bekendgemaakt.
HOOFDSTUK III. - Federale politie.
Afdeling 1. - Wijziging van de programmawet van 31 december 2003.
```

### astrid-act-1998 p-3500358fca9fbd291c14c3f7 (context by lk-b1deda27-253a-4c34-a6c2-53ce82f426a9, lk-d472e5cd-0865-4e52-9c60-464f933204ae)

```text
Art. 21. Voor de toepassing van de wet van 2 april 1962 betreffende de Federale Investeringsmaatschappij en de gewestelijke investeringsmaatschappijen wordt de deelneming van de Federale Investeringsmaatschappij in het kapitaal van A.S.T.R.I.D. geacht te zijn verworven met toepassing van artikel 2, § 3, van dezelfde wet.
```

### astrid-act-1998 p-9803644a99f0b72d98f36d15 (cited by lk-b1deda27-253a-4c34-a6c2-53ce82f426a9, lk-d472e5cd-0865-4e52-9c60-464f933204ae)

```text
Art. 22.De lopende overheidsopdracht betreffende het digitaal trunking radiocommunicatienetwerk wordt door de Staat, vertegenwoordigd door de Minister van Binnenlandse Zaken, gegund voor rekening van A.S.T.R.I.D., overeenkomstig de wettelijke en reglementaire bepalingen waaraan deze opdracht thans is onderworpen.
(Nieuwe, grote bouw- en infrastructuurwerken, waarvan de radiodekking niet tot stand was gebracht in de bovenvermelde overheidsopdracht, moeten voor een veiligheidsevaluatie voorgelegd worden aan een veiligheidscommissie. Deze veiligheidscommissie oordeelt of de voorgelegde bouw- en infrastructuurwerken uit veiligheidsoverwegingen moeten voorzien worden van ASTRID-radiodekking voor de hulp- en veiligheidsdiensten. Indien de veiligheidscommissie dit noodzakelijk oordeelt, wordt de [1 eigenaar van de voormelde bouw- en infrastructuurwerken]1 verplicht, te zijnen laste uitrustingen, met name radiostations in de zin van artikel 2, 38°, van de wet van 13 juni 2005 betreffende de elektronische communicatie, te installeren en te onderhouden om in deze bouw- en infrastructuurwerken een minimale radiodekking tot stand te brengen ten behoeve van het ASTRID-netwerk voor de elektronische communicatie van de hulp- en veiligheidsdiensten.
De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, de nadere regels voor de samenstelling en de werking van deze veiligheidscommissie en preciseert haar opdrachten. De Koning stelt, op advies van de commissie, eveneens bij een besluit vastgesteld na overleg in de Ministerraad, de criteria vast voor het bepalen van de bouw- en infrastructuurwerken, bedoeld in het eerste lid.) <L 2006-12-27/30, art. 265, 004; Inwerkingtreding : 01-07-2007>
----------
(1)<W 2018-07-15/08, art. 1, 005; Inwerkingtreding : 05-10-2018>
```

### astrid-act-1998 p-9e1f62fc8750c3d2fabfd001 (context by lk-b1deda27-253a-4c34-a6c2-53ce82f426a9, lk-d472e5cd-0865-4e52-9c60-464f933204ae)

```text
Art. 23. Deze wet treedt in werking de dag waarop ze in het Belgisch Staatsblad wordt bekendgemaakt.
```

### astrid-safety-commission-royal-decree-2008-07-25 p-9ab07592bd1dfb3e06c54ed5 (context by lk-b1deda27-253a-4c34-a6c2-53ce82f426a9)

```text
Art. 7. § 1. Aan de leden van de commissie wordt een presentiegeld toegekend van 50 euro per vergadering van minstens twee uur.
Het federale Rijkspersoneel die lid zijn van de commissie ontvangen het presentiegeld uitsluitend voor vergaderingen die buiten de diensturen plaatshebben.
§ 2. De mobiliteitsregeling die geldt voor de wedden van het personeel van de federale overheidsdiensten is eveneens van toepassing op de presentiegelden bedoeld in § 1. Zij worden gekoppeld aan een spilindex 138,01.
```

### astrid-safety-commission-royal-decree-2008-07-25 p-2070678e1514a4aed5aef86c (cited by lk-b1deda27-253a-4c34-a6c2-53ce82f426a9, lk-d472e5cd-0865-4e52-9c60-464f933204ae)

```text
Art. 8.§ 1. De overheid die een aanvraag voor een stedenbouwkundige vergunning heeft ontvangen voor een nieuw bouw- of infrastructuurwerk dat valt onder de criteria van het koninklijk besluit zoals bedoeld in artikel 22, derde lid, laatste zin, van de wet, maakt hiervan een dossier op en maakt het onverwijld over aan de commissie.
[1 Het dossier bedoeld in het eerste lid bevat de volgende informatie :
1° de beschrijving van het gebouw, met inbegrip van de plannen;
2° de beschrijving van de bouwwerkzaamheden die het voorwerp zijn van de vergunning;
3° de onthaalcapaciteit van het bouw- of infrastructuurwerk (in aantal personen);
4° de activiteiten die georganiseerd worden in het bouw- of infrastructuurwerk;
5° de evaluatie van de risico's die aanwezig zijn in het bouw- of infrastructuurwerk.]1
De bevoegde overheid vermeldt in het dossier de termijn waarbinnen de overheid de stedenbouwkundige vergunning dient af te leveren.
§ 2. Bij stilzitten van de bevoegde overheid kan de commissie op eigen initiatief het dossier bedoeld in § 1 samenstellen.
De commissie kan alle nuttige informatie opvragen bij de bouwheer en bij de overheid bedoeld in § 1.
----------
(1)<KB 2013-12-15/58, art. 3, 002; Inwerkingtreding : 01-05-2014>
```

### astrid-safety-commission-royal-decree-2008-07-25 p-4b162989cfa9a7cfda08c0d4 (cited by lk-b1deda27-253a-4c34-a6c2-53ce82f426a9, lk-d472e5cd-0865-4e52-9c60-464f933204ae)

```text
Art. 9. § 1. De commissie beslist over de mate waarin het beschouwde bouw- of infrastructuurwerk van ASTRID-radiodekking moet worden voorzien.
De beslissing van de commissie wordt ten laatste 14 dagen voor het einde van de termijn bedoeld in artikel 8, § 1, tweede lid, per aangetekende brief opgestuurd naar de bouwheer en naar de overheid bedoeld in artikel 8.
§ 2. Indien de overheid bedoeld in artikel 8 geen beslissing van de commissie heeft ontvangen binnen de termijn bedoeld in § 1, tweede lid, dient de ASTRID-radiodekking niet noodzakelijk te worden geacht.
```

### astrid-safety-commission-royal-decree-2008-07-25 p-8ff2c79b6d0cf4c36ee88291 (context by lk-b1deda27-253a-4c34-a6c2-53ce82f426a9, lk-d472e5cd-0865-4e52-9c60-464f933204ae)

```text
Art. 10. Onze Minister van Binnenlandse Zaken is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 25 juli 2008.
ALBERT
Van Koningswege :
De Minister van Binnenlandse Zaken,
P. DEWAEL.
```

### programme-act-2006-12-27 p-c0165b02bb7c6bed9d4ee717 (context by lk-d472e5cd-0865-4e52-9c60-464f933204ae)

```text
Art. 262. In artikel 69, eerste lid, van de wet van 30 maart 1994 houdende sociale bepalingen, worden de woorden " of, voor de in 1� bedoelde overeenkomsten, meerjaarlijkse " ingevoegd tussen het woord " jaarlijkse " en het woord " toelage ".
Afdeling 2. - Wijziging van de programmawet van 2 januari 2001.
```

### programme-act-2006-12-27 p-dfc37636bab688fa50722423 (cited by lk-d472e5cd-0865-4e52-9c60-464f933204ae)

```text
Art. 263. Artikel 66, � 2, 1�, van de programmawet van 2 januari 2001, gewijzigd bij de programmawet van 30 december 2001, wordt aangevuld als volgt :
" Voor het begrotingsjaar 2007 wordt de doorstorting beperkt tot 20.902 duizend EUR. "
HOOFDSTUK II. - Wijzigingen van de wet van 8 juni 1998 betreffende de radiocommunicatie van de hulp- en veiligheidsdiensten.
```

### programme-act-2006-12-27 p-73553fbc96b8253da6ef50e6 (context by lk-d472e5cd-0865-4e52-9c60-464f933204ae)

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
Dossiernummer : 2006122730
Naar boven
Naar boven
```

### programme-act-2006-12-27 p-e4b315befbfbf3ab1d7d950a (cited by lk-d472e5cd-0865-4e52-9c60-464f933204ae)

```text
Titel
2006021362
27 DECEMBER 2006. - Programmawet (I). (NOTA : Raadpleging van vroegere versies vanaf 28-12-2006 en tekstbijwerking tot 04-06-2024)
Bron: Kanselarij van de Eerste Minister
Publicatie: 28 december 2006
Nummer: 2006021362
bladzijde: 75178
Dossiernummer: 2006-12-27/30
Inwerkingtreding : 7 januari 2007
Opheffing : 1 april 2007 (ART. 206)
Erratum :Publicatie van 24 januari 2007, nummer 2007200103, bladzijde 3067 beeld van de offici�le publicatie
Deze tekst heeft de volgende teksten gewijzigd:
2004003022 2005003682 2006003099 2006003339 2003012228 2006022887 2003003368 1991071751 2006014273 1968080501 2005021090 1971063001 1947062660 2006202314 2005021182 1993009167 1923053150 2006022703 2000003794 2003021248 2006022732 1939121901 1991022051 1978080401 2006202312 1978102310 2002012455 1967102410 2005021099 1997003241 1996022170 2000022082 1970060309 1971041001 2003003367 2003022481 2005021175 1970072012 1865050550 1936033102 1939113002 1984021127 1965041207 2006009449 1981001048 1991003014 1997022063 2001022201 1927030201 1944122850 1967101056 1969062710 2001012803 1998021488 1994021117 1984022160 1997022010 1967111030 2002021488 1969070305 2004021170 2003012302 1991021064
49 gearchiveerde versies
111 uitvoeringbesluiten
```

### programme-act-2006-12-27 p-3956ef9a6ee3c373def1179f (context by lk-d472e5cd-0865-4e52-9c60-464f933204ae)

```text
Inhoudstafel
TITEL I. - Algemene bepaling.
```

### astrid-act-1998 p-27f4d5820fc0684dae017313 (context by lk-d472e5cd-0865-4e52-9c60-464f933204ae)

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
Dossiernummer : 1998060833
Naar boven
Naar boven
```

### astrid-act-1998 p-e08f862c7f013d3a4d28f6b4 (cited by lk-d472e5cd-0865-4e52-9c60-464f933204ae)

```text
Titel
1998000389
8 JUNI 1998. - Wet betreffende de radiocommunicatie van de hulp- en veiligheidsdiensten. (NOTA : Raadpleging van vroegere versies vanaf 13-06-1998 en tekstbijwerking tot 25-09-2018)
Bron: Binnenlandse Zaken
Publicatie: 13 juni 1998
Nummer: 1998000389
bladzijde: 19453
Dossiernummer: 1998-06-08/33
Inwerkingtreding : 13 juni 1998
4 gearchiveerde versies
81 uitvoeringbesluiten
```

### astrid-act-1998 p-a1886449b1a9ff22c9d57815 (context by lk-d472e5cd-0865-4e52-9c60-464f933204ae)

```text
Inhoudstafel
```

### astrid-act-1998 p-32ca45d6792817d584b0acef (context by lk-d472e5cd-0865-4e52-9c60-464f933204ae)

```text
Aanhef
ALBERT II, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
De Kamers hebben aangenomen en Wij bekrachtigen hetgeen volgt :
```

### astrid-act-1998 p-356e4580729d5ee2b332649f (cited by lk-d472e5cd-0865-4e52-9c60-464f933204ae)

```text
Wijziging(en)
Wet van 15-07-2018 gepubliceerd op 25-09-2018
Gewijzigd artikel :22
Wet van 20-07-2005 gepubliceerd op 29-07-2005
Gewijzigde artikelen :
3; 12
Wet van 13-06-2005 gepubliceerd op 20-06-2005
Gewijzigde artikelen :
3; 12
```

### astrid-act-1998 p-9bb51525fb4f51f4d26767e9 (context by lk-d472e5cd-0865-4e52-9c60-464f933204ae)

```text
Links
https://www.ejustice.just.fgov.be/eli/wet/1998/06/08/1998000389/justel Link kopiëren
Beeld van de officiële publicatie
```

### programme-act-2006-12-27 p-cc982feb558ca58a88d4608c (context by lk-d472e5cd-0865-4e52-9c60-464f933204ae)

```text
Art. 267. In artikel 406, � 3, van de programmawet van 22 december 2003, gewijzigd bij de programmawet van 27 december 2004, worden de woorden " basisallocaties 17-90-31-1122 en 17-90-31-1223 " vervangen door de woorden " basisallocaties 17-90-61-1122 en 17-90-61-1223 ".
```

### astrid-coverage-criteria-royal-decree-2013-12-15 p-648ac594234e59763a56a371 (context by lk-d472e5cd-0865-4e52-9c60-464f933204ae)

```text
Tekst
```

### astrid-coverage-criteria-royal-decree-2013-12-15 p-dbcef822b7fc835adab00540 (cited by lk-d472e5cd-0865-4e52-9c60-464f933204ae)

```text
Artikel 1. § 1. Onder "nieuwe bouw- en infrastructuurwerken", zoals bedoeld in artikel 22 van de wet van 8 juni 1998 betreffende de radiocommunicatie van de hulp- en veiligheidsdiensten, moet worden verstaan deze waarvoor een stedenbouwkundige aanvraag werd ingediend na de inwerkingtreding van het onderhavig besluit.
§ 2. Onder "grote bouw- en infrastructuurwerken", zoals bedoeld in artikel 22 van dezelfde wet moet worden verstaan :
1° voor publiek toegankelijke bouw- en infrastructuurwerken waar, omwille van de dagelijkse activiteiten of bijzondere evenementen die er plaats vinden, een toeloop van meer dan 150 mensen te verwachten valt;
2° bouw- en infrastructuurwerken die beschikken over een ondergrondse ruimte, groter dan 25 m2, die voor het publiek toegankelijk is of waarin gevaarlijke stoffen of preparaten in de zin van artikel 1, § 2, van het koninklijk besluit van 11 januari 1993 tot regeling van de indeling, de verpakking en het kenmerken van gevaarlijke mengsels met het oog op het op de markt brengen of het gebruik ervan opgeslagen zijn;
3° bouw- en infrastructuurwerken die al dan niet toegankelijk zijn voor het publiek waarvan de grondoppervlakte meer dan 2 500 m bedraagt.
```

### astrid-coverage-criteria-royal-decree-2013-12-15 p-70c67909d3109b9e0494f637 (context by lk-d472e5cd-0865-4e52-9c60-464f933204ae)

```text
Art. 2. Artikel 6 van het koninklijk besluit van 25 juli 2008 tot vaststelling van de nadere regels voor de samenstelling en de werking van de ASTRID-veiligheidscommissie en tot precisering van de opdrachten daarvan, wordt aangevuld met een lid, luidende :
"Dit verslag kan eventueel voorstellen bevatten tot aanpassing van de criteria voor het bepalen van de bouw- en infrastructuurwerken zoals bedoeld in artikel 22 van de wet van 8 juni 1998 betreffende de radiocommunicatie van de hulp- en veiligheidsdiensten."
```

### astrid-coverage-criteria-royal-decree-2013-12-15 p-9c0ed0be320a1a8870cfd387 (context by lk-d472e5cd-0865-4e52-9c60-464f933204ae)

```text
Art. 3. In artikel 8, § 1, van hetzelfde besluit wordt tussen het eerste en het tweede lid een lid ingevoegd, luidende :
"Het dossier bedoeld in het eerste lid bevat de volgende informatie :
1° de beschrijving van het gebouw, met inbegrip van de plannen;
2° de beschrijving van de bouwwerkzaamheden die het voorwerp zijn van de vergunning;
3° de onthaalcapaciteit van het bouw- of infrastructuurwerk (in aantal personen);
4° de activiteiten die georganiseerd worden in het bouw- of infrastructuurwerk;
5° de evaluatie van de risico's die aanwezig zijn in het bouw- of infrastructuurwerk."
```

### astrid-coverage-criteria-royal-decree-2013-12-15 p-5b36e98e446acc5d5384b31e (cited by lk-d472e5cd-0865-4e52-9c60-464f933204ae)

```text
Art. 4. Dit besluit treedt in werking op de eerste dag van de derde maand na de bekendmaking ervan in het Belgisch Staatsblad.
```

### astrid-coverage-criteria-royal-decree-2013-12-15 p-152205d4146a0a51bc04d56e (context by lk-d472e5cd-0865-4e52-9c60-464f933204ae)

```text
Art. 5. Onze Minister van Binnenlandse Zaken is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 15 december 2013.
FILIP
Van Koningswege :
De Minister van Binnenlandse Zaken,
Mevr. J. MILQUET
```

### programme-act-2006-12-27 p-d10d6343da8952cda0030075 (context by lk-f25a5845-cf0b-4211-8ad0-106ab19dd0dc)

```text
Art. 152. In artikel 13ter van voornoemde wet van 30 juni 1971, ingevoegd bij de programmawet van 27 december 2005, worden de woorden " - 1bis, 5�, D, a en b " ingevoegd tussen de woorden " - 1bis, 5�, C " en de woorden " 1bis, 6�, a, b, c, d, e en f ".
Afdeling 3. - Voorafgaande melding voor gedetacheerde zelfstandigen.
Onderafdeling 1. - De voorafgaande melding.
```

### programme-act-2006-12-27 p-2abb0c90b0716c1e7bff40cc (cited by lk-f25a5845-cf0b-4211-8ad0-106ab19dd0dc)

```text
Art. 153.Voorafgaandelijk aan de uitoefening van een beroepsactiviteit door een zelfstandige gedetacheerd op het Belgische grondgebied moet deze of zijn lasthebber bij het Rijksinstituut voor de sociale verzekeringen der zelfstandigen een elektronische melding doen, opgemaakt overeenkomstig artikel 154, volgens de modaliteiten bepaald door de Koning.
[1 ...]1
Wanneer de gedetacheerde zelfstandige of zijn lasthebber, [1 ...]1 in de onmogelijkheid verkeren om deze melding via elektronische weg te doen, mogen zij deze zenden per fax of per brief aan het Rijksinstituut voor de sociale verzekeringen der zelfstandigen volgens de modaliteiten bepaald door deze instelling.
Zodra de melding bedoeld in de vorige leden is uitgevoerd, ontvangt de aangever een ontvangstbewijs overeenkomstig artikel 3 van voornoemde wet van 24 februari 2003. Indien de melding is gedaan per fax of per brief, levert het Rijksinstituut voor de sociale verzekeringen der zelfstandigen een ontvangstmelding per fax of per brief overeenkomstig een model dat hij vaststelt.
De Koning bepaalt binnen welke termijn een voorafgaande melding kan worden geannuleerd.
Indien de detachering langer duurt dan de initieel voorziene duur, moet de aangever voorafgaand aan het einde van de initieel voorziene duur van de detachering, een nieuwe melding doen.
----------
(1)<W 2013-11-11/03, art. 6, 017; Inwerkingtreding : 01-07-2013>
```

### programme-act-2006-12-27 p-e2aa1f2b9222527f22a4189e (cited by lk-f25a5845-cf0b-4211-8ad0-106ab19dd0dc)

```text
Art. 154. De Koning bepaalt de groepen gegevens die in de voorafgaande melding zoals bedoeld in artikel 150 moeten worden opgenomen.
Het Rijksinstituut voor de sociale verzekeringen der zelfstandigen bepaalt de inhoud van deze groepen gegevens.
Onderafdeling 2. - Verplichtingen van de eindgebruikers of opdrachtgevers.
```

### programme-act-2006-12-27 p-2609d9a6aa28741b18f1bf4b (context by lk-f25a5845-cf0b-4211-8ad0-106ab19dd0dc)

```text
Art. 155.Iedere persoon bij wie of voor wie door personen bedoeld in artikel 137, 8� [1 ...]1, rechtstreeks of via onderaanneming werkzaamheden verricht worden, moet via elektronische weg, voorafgaand aan het begin van de tewerkstelling van deze personen, de identiteitsgegevens van deze personen die niet in de mogelijkheid zijn het ontvangstbewijs afgeleverd overeenkomstig artikel 153, vierde lid, van dit hoofdstuk, voor te leggen, melden aan het Rijksinstituut voor de sociale verzekeringen der zelfstandigen, volgens de modaliteiten bepaald door de Koning.
Zodra de melding bedoeld in het vorige lid is uitgevoerd, ontvangt de aangever een ontvangstbewijs overeenkomstig artikel 3 van de voornoemde wet van 24 februari 2003.
De Koning bepaalt de modaliteiten en de groepen gegevens die moeten voorkomen in deze melding.
Het Rijksinstituut voor de sociale verzekeringen der zelfstandigen bepaalt de inhoud van deze groepen gegevens.
De Koning kan de personen aanduiden die vrijgesteld zijn van deze verplichting.
----------
(1)<W 2013-11-11/03, art. 7, 017; Inwerkingtreding : 01-07-2013>
Afdeling 4. - Toezicht en sancties.
```

### programme-act-2006-12-27 p-ae098b2f87ecc456bec4bbb1 (context by lk-f25a5845-cf0b-4211-8ad0-106ab19dd0dc, lk-f6ab9fb8-392a-4eb3-8786-0f7312e17667)

```text
Art. 136. Dit hoofdstuk treedt in werking op 1 januari 2007.
HOOFDSTUK VIII. - Voorafgaande melding voor gedetacheerde werknemers en zelfstandigen.
Afdeling 1. - Toepassingsgebied en omschrijvingen.
```

### programme-act-2006-12-27-fr p-66040b870d2528b9e7f3a96c (context by lk-f25a5845-cf0b-4211-8ad0-106ab19dd0dc)

```text
Art. 153.Préalablement à l'exercice de l'activité professionnelle d'un travailleur indépendant détaché sur le territoire belge, celui-ci ou son mandataire doit effectuer, auprès de l'Institut national d'assurances sociales pour travailleurs indépendants une déclaration par voie électronique, établie conformément à l'article 154, selon les modalités déterminées par le Roi.
[1 ...]1
Lorsque l'indépendant détaché ou son mandataire [1 ...]1 sont dans l'incapacité de faire cette déclaration par voie électronique, ils peuvent l'adresser, par fax ou par courrier, à l'Institut national d'assurances sociales pour travailleurs indépendants, selon les modalités fixées par cette institution.
Dès que la déclaration visée aux alinéas précédents est effectuée, le déclarant reçoit un accusé de réception conformément à l'article 3 de la loi précitée du 24 février 2003. Lorsque la déclaration a été faite par fax ou par courrier l'Institut national d'assurances sociales pour travailleurs indépendants délivre un accusé de réception par fax ou par courrier suivant un modèle qu'il établit.
Le Roi détermine le délai dans lequel une déclaration préalable peut être annulée.
Lorsque le détachement se prolonge au-delà de la durée initialement prévue, le déclarant doit procéder à une nouvelle déclaration préalablement à la fin de la durée du détachement initialement prévue.
----------
(1)<L 2013-11-11/03, art. 6, 017; En vigueur : 01-07-2013>
```

### programme-act-2006-12-27-fr p-1eba9e25b0d7492a5e48327f (cited by lk-f25a5845-cf0b-4211-8ad0-106ab19dd0dc)

```text
Art. 154. Le Roi détermine les groupes de données qui doivent figurer dans la déclaration préalable visée à l'article 153.
L'Institut national d'assurances sociales pour travailleurs indépendants définit le contenu de ces groupes de données.
Sous-section 2. - Obligation des utilisateurs finaux ou des commanditaires.
```

### programme-act-2006-12-27-fr p-30f0acd0e796f2dc578587f8 (context by lk-f25a5845-cf0b-4211-8ad0-106ab19dd0dc)

```text
Art. 155.Toute personne auprès de laquelle ou pour laquelle sont occupés, directement ou en sous-traitance, des personnes visés à l'article 137, 8° [1 ...]1, doit communiquer par voie électronique, préalablement au début de l'occupation de ces personnes, les données d'identification des personnes qui ne sont pas en mesure de présenter l'accusé de réception délivré conformément à l'article 153, alinéa 4, du présent chapitre, à l'Institut national d'assurances sociales pour travailleurs indépendants, selon le cas, suivant les modalités déterminées par le Roi.
Dès que la déclaration visée à l'alinéa précédent est effectuée, le déclarant reçoit un accusé de réception conformément à l'article 3 de la loi précitée du 24 février 2003.
Le Roi détermine les modalités et les groupes de données qui doivent figurer dans cette déclaration.
L'Institut national d'assurances sociales pour travailleurs indépendants définit le contenu de ces groupes de données.
Le Roi peut désigner les personnes dispensées de cette obligation.
----------
(1)<L 2013-11-11/03, art. 7, 017; En vigueur : 01-07-2013>
Section 4. - Surveillance et sanctions.
```

### programme-act-2006-12-27-gazette p-30f0cbaf29de39f2755181a6 (context by lk-f25a5845-cf0b-4211-8ad0-106ab19dd0dc)

```text
Art. 153. Voorafgaandelijk aan de uitoefening van een beroepsactiviteit door een zelfstandige gedetacheerd op het Belgische grondgebied moet deze of zijn lasthebber bij het Rijksinstituut voor de sociale verzekeringen der zelfstandigen een elektronische melding doen, opgemaakt overeenkomstig artikel 154, volgens de modaliteiten bepaald door de Koning.
Voorafgaandelijk aan de aanvang van zijn stage op het Belgische grondgebied, moet de gedetacheerde zelfstandige stagiair of de instelling waar hij zijn studies of beroepsopleiding volgt bij het Rijksinstituut voor de sociale verzekeringen der zelfstandigen een elektronische melding doen, opgemaakt overeenkomstig artikel 154, volgens de modaliteiten bepaald door de Koning.
Wanneer de gedetacheerde zelfstandige of zijn lasthebber, of de gedetacheerde zelfstandige stagiair of de instelling waar hij zijn studies of beroepsopleiding volgt, in de onmogelijkheid verkeren om deze melding via elektronische weg te doen, mogen zij deze zenden per fax of per brief aan het Rijksinstituut voor de sociale verzekeringen der zelfstandigen volgens de modaliteiten bepaald door deze instelling.
Zodra de melding bedoeld in de vorige leden is uitgevoerd, ontvangt de aangever een ontvangstbewijs overeenkomstig artikel 3 van voornoemde wet van 24 februari 2003. Indien de melding is gedaan per fax of per brief, levert het Rijksinstituut voor de sociale verzekeringen der zelfstandigen een ontvangstmelding per fax of per brief overeenkomstig een model dat hij vaststelt.
De Koning bepaalt binnen welke termijn een voorafgaande melding kan worden geannuleerd.
Indien de detachering langer duurt dan de initieel voorziene duur, moet de aangever voorafgaand aan het einde van de initieel voorziene duur van de detachering, een nieuwe melding doen.
```

### programme-act-2006-12-27-gazette p-def3153e633d38b2c8109f1b (cited by lk-f25a5845-cf0b-4211-8ad0-106ab19dd0dc)

```text
Art. 154. De Koning bepaalt de groepen gegevens die in de voorafgaande melding zoals bedoeld in artikel 150 moeten worden opgenomen.
Het Rijksinstituut voor de sociale verzekeringen der zelfstandigen bepaalt de inhoud van deze groepen gegevens.
Onderafdeling 2. - Verplichtingen
van de eindgebruikers of opdrachtgevers
```

### programme-act-2006-12-27-gazette p-efa66e8ced311b1489cb337c (context by lk-f25a5845-cf0b-4211-8ad0-106ab19dd0dc)

```text
Art. 155. Iedere persoon bij wie of voor wie door personen bedoeld in artikel 137, 8° en 10°, rechtstreeks of via onderaanneming werkzaamheden verricht worden, moet via elektronische weg, voorafgaand aan het begin van de tewerkstelling van deze personen, de identiteitsgegevens van deze personen die niet in de mogelijkheid zijn het ontvangstbewijs afgeleverd overeenkomstig artikel 153, vierde lid, van dit hoofdstuk, voor te leggen, melden aan het Rijksinstituut voor de sociale verzekeringen der zelfstandigen, volgens de modaliteiten bepaald door de Koning.
Zodra de melding bedoeld in het vorige lid is uitgevoerd, ontvangt de aangever een ontvangstbewijs overeenkomstig artikel 3 van de voornoemde wet van 24 februari 2003.
De Koning bepaalt de modaliteiten en de groepen gegevens die moeten voorkomen in deze melding.
Het Rijksinstituut voor de sociale verzekeringen der zelfstandigen bepaalt de inhoud van deze groepen gegevens.
De Koning kan de personen aanduiden die vrijgesteld zijn van deze verplichting.
Afdeling 4. - Toezicht en sancties
```

### programme-act-2006-12-27-gazette-fr p-b2be164e692999709275516a (context by lk-f25a5845-cf0b-4211-8ad0-106ab19dd0dc)

```text
Art. 153. Préalablement à l'exercice de l'activité professionnelle d'un travailleur indépendant détaché sur le territoire belge, celui-ci ou son mandataire doit effectuer, auprès de l'Institut national d'assurances sociales pour travailleurs indépendants une déclaration par voie électronique, établie conformément à l'article 154, selon les modalités déterminées par le Roi.
Préalablement au début de son stage sur le territoire belge, le stagiaire indépendant détaché ou l'institution auprès de laquelle il suit ses études ou sa formation professionnelle doit effectuer, auprès de l'Institut national d'assurances sociales pour travailleurs indépendants, une déclaration par voie électronique, établie conformément à l'article 154, selon les modalités déterminées par le Roi.
Lorsque l'indépendant détaché ou son mandataire ou le stagiaire indépendant détaché ou l'institution auprès de laquelle il suit ses études ou sa formation professionnelle sont dans l'incapacité de faire cette déclaration par voie électronique, ils peuvent l'adresser, par fax ou par courrier, à l'Institut national d'assurances sociales pour travailleurs indépendants, selon les modalités fixées par cette institution.
Dès que la déclaration visée aux alinéas précédents est effectuée, le déclarant reçoit un accusé de réception conformément à l'article 3 de la loi précitée du 24 février 2003. Lorsque la déclaration a été faite par fax ou par courrier l'Institut national d'assurances sociales pour travailleurs indépendants délivre un accusé de réception par fax ou par courrier suivant un modèle qu'il établit.
Le Roi détermine le délai dans lequel une déclaration préalable peut être annulée.
Lorsque le détachement se prolonge au-delà de la durée initialement prévue, le déclarant doit procéder à une nouvelle déclaration préalablement à la fin de la durée du détachement initialement prévue.
```

### programme-act-2006-12-27-gazette-fr p-494875a935f9e4ee1752cd9a (cited by lk-f25a5845-cf0b-4211-8ad0-106ab19dd0dc)

```text
Art. 154. Le Roi détermine les groupes de données qui doivent figurer dans la déclaration préalable visée à l'article 153.
L'Institut national d'assurances sociales pour travailleurs indépendants définit le contenu de ces groupes de données.
Sous-Section 2. - Obligation des utilisateurs
finaux ou des commanditaires
```

### programme-act-2006-12-27-gazette-fr p-4f2a55aa76faedee84cf11b2 (context by lk-f25a5845-cf0b-4211-8ad0-106ab19dd0dc)

```text
Art. 155. Toute personne auprès de laquelle ou pour laquelle sont occupés, directement ou en sous-traitance, des personnes visés à l'article 137, 8° et 10°, doit communiquer par voie électronique, préalablement au début de l'occupation de ces personnes, les données d'identification des personnes qui ne sont pas en mesure de présenter l'accusé de réception délivré conformément à l'article 153, alinéa 4, du présent chapitre, à l'Institut national d'assurances sociales pour travailleurs indépendants, selon le cas, suivant les modalités déterminées par le Roi.
Dès que la déclaration visée à l'alinéa précédent est effectuée, le déclarant reçoit un accusé de réception conformément à l'article 3 de la loi précitée du 24 février 2003.
Le Roi détermine les modalités et les groupes de données qui doivent figurer dans cette déclaration.
L'Institut national d'assurances sociales pour travailleurs indépendants définit le contenu de ces groupes de données.
Le Roi peut désigner les personnes dispensées de cette obligation.
Section 4. - Surveillance et sanctions
```

### limosa-royal-decree-2007-03-20 p-92e2747bcaa214842902fd28 (cited by lk-f25a5845-cf0b-4211-8ad0-106ab19dd0dc)

```text
Art. 3.[1 De risicosectoren als bedoeld in artikel 137, 6° van de programmawet (I) van 27 december 2006, zijn:
1° bouwactiviteiten: de werkzaamheden vermeld in artikel 20, § 2, van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde, voor zover deze activiteit ook binnen het toepassingsgebied van één van de volgende bepalingen valt:
a) artikel 1 van het koninklijk besluit van 18 mei 1973 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van het Paritair Comité voor de stoffering en de houtbewerking;
b) artikel 1 van het koninklijk besluit van 4 maart 1975 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van het Paritair Comité voor het bouwbedrijf en tot vaststelling van het aantal leden ervan;
c) artikel 1, § 1, 1), van het koninklijk besluit van 5 juli 1978 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van sommige paritaire comités en tot vaststelling van het aantal leden ervan;
d) artikel 1, 1), van het koninklijk besluit van 13 maart 1985 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van paritaire subcomités voor de sectors die aan de metaal-, machine-en elektrische bouw verwant zijn en tot vaststelling van het aantal leden ervan.
2° de activiteiten in de vleessector: de werken of diensten uitgevoerd in een slachthuis, uitsnijderij of een bedrijf voor vleesbereidingen en/of bereidingen van vleesproducten en die te dien einde een erkenning moeten bekomen van het Federaal Agentschap voor de veiligheid van de voedselketen, en die betrekking hebben op:
a) Wat de uitsnijderijen betreft:
a.1) Ontvangst grondstoffen, hulpgrondstoffen en verpakkingsmateriaal;
a.2) Primaire opslag;
a.3) Productie;
a.4) Finale opslag;
a.5) Verpakken en etiketteren van het eindproduct;
a.6) Opslag (gekoeld)en distributie (logistiek).
b) Wat de vleesbereidingen en vleesproducten betreft:
b.1) Ontvangst grondstoffen, hulpgrondstoffen en verpakkingsmateriaal;
b.2) Primaire opslag;
b.3) Grondstofvoorbereiding;
b.4) Productie van (verse) vleesbereidingen;
b.5) Productie van vleesproducten;
```

### limosa-royal-decree-2007-03-20 p-b0ee9b76d7ce79af5da1b7fa (cited by lk-f25a5845-cf0b-4211-8ad0-106ab19dd0dc)

```text
b.6) Finale opslag;
b.7) Verpakken en etiketteren van het eindproduct;
b.8) Opslag(gekoeld) en distributie(logistiek).
c) Wat het slachten van hoefdieren, gevogelte en konijnen betreft:
c.1) Ontvangst levende dieren, slachtingsaangifte, lossen en ante mortem-keuring;
c.2) Primaire opslag, wassen en ontsmetting van veewagens en kisten;
c.3) Slachtproces (onreine deel);
c.4) Afwerking van het slachtproces (reine deel);
c.5) Enkel bij gevogelte of konijnen, verpakken en etiketteren van het eindproduct;
c.6) Opslag (gekoeld) en distributie (logistiek);
De activiteiten zoals in 2° vermeld onder a) tot en met c) worden niet beoogd indien deze activiteiten worden uitgevoerd in een inrichting die een erkenning 1.1.3 (Slachting op landbouwbedrijven) moet verkrijgen, zoals voorzien in bijlage 2 van het koninklijk besluit van 16 januari 2006 tot vaststelling van de nadere regels van de erkenningen, toelatingen en voorafgaande registraties afgeleverd door het Federaal Agentschap voor de veiligheid van de voedselketen.
3° schoonmaakactiviteiten: de werken of diensten vermeld in artikel 1, § 1, vijfde lid van het koninklijk besluit van 9 februari 1971 tot oprichting van sommige paritaire comités en tot vaststelling van hun benaming en bevoegdheid.]1
----------
(1)<KB 2018-12-21/16, art. 2, 007; Inwerkingtreding : 01-01-2019>
```

### limosa-royal-decree-2007-03-20 p-15e0a93c2735a945a8df770a (context by lk-f25a5845-cf0b-4211-8ad0-106ab19dd0dc)

```text
Art. 4.§ 1. [3 Voor de gedetacheerde werknemers bevat de melding bedoeld in artikel 140 van voornoemde wet van 27 december 2006 de volgende categorieën gegevens :
1° Identificatiegegevens van de werknemer, waaronder het nationaal identificatienummer in het land van oorsprong, indien dit bestaat. Indien de werknemer beschikt over een identificatienummer van het Rijksregister of het nummer van de Kruispuntbank bedoeld in artikel 8 van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid, volstaat dit nummer;
2° De identificatiegegevens betreffende de werkgever en zijn lasthebber indien deze laatste de melding van detachering doet. In het geval dat de werkgever en zijn lasthebber reeds beschikken over een ondernemingsnummer of een identificatienummer bij de sociale zekerheid, ingeval het gaat om een natuurlijke persoon die niet de hoedanigheid heeft van een onderneming in de zin van de wet van 16 januari 2003 tot oprichting van een Kruispuntbank van Ondernemingen, tot modernisering van het handelsregister, tot oprichting van erkende ondernemingsloketten en houdende diverse bepalingen, volstaat dit nummer;
3° De identificatiegegevens van de Belgische gebruiker. In het geval dat deze reeds beschikt over een ondernemingsnummer of identificatienummer bij de sociale zekerheid, indien het gaat om een natuurlijke persoon die niet de hoedanigheid heeft van onderneming in de zin van de voornoemde wet van 16 januari 2003, volstaat dit nummer;
4° De voorziene begin- en einddatum van de detachering in België;
5° De aard van de diensten verricht in het kader van de detachering in België;
6° Ingeval van uitzendarbeid, het erkenningsnummer van het buitenlands uitzendbureau, wanneer deze erkenning voorgeschreven is;
7° Wanneer de arbeid betrekking heeft op ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf nr. 124, de vermelding of de arbeider, voor de periode van de tewerkstelling in België, in toepassing van de regelingen waaraan zijn werkgever in het land van vestiging is onderworpen, al dan niet voordelen geniet die vergelijkbaar zijn met de voordelen bedoeld bij de collectieve arbeidsovereenkomst van 12 september 2013 gesloten in het Paritair Comité voor het bouwbedrijf, geregistreerd onder het nummer 11735/CO/124 en algemeen verbindend verklaard bij koninklijk besluit van 28 april 2014;
8° De plaats waar, in België, de arbeidsprestaties worden geleverd;
9° Het werkrooster;
10° De identificatiegegevens en de contactgegevens van de verbindingspersoon [4 bedoeld in artikel 7/2, § 1, eerste lid,]4 van de wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan, waaronder :
- zijn naam, voornamen en geboortedatum. In het geval dat de verbindingspersoon beschikt over een Belgisch identificatienummer bij de sociale zekerheid, volstaat dit nummer;
- de hoedanigheid waarin deze verbindingspersoon optreedt;
- zijn fysieke en elektronische adressen alsook een telefoonnummer waarop hij kan worden gecontacteerd.]3
§ 2. [1 Voor de gedetacheerde zelfstandigen bevat de melding bedoeld in artikel 154 van voornoemde programmawet van 27 december 2006 de volgende gegevens :
1° Identificatiegegevens van de zelfstandige, waaronder zijn nationaal identificatienummer of btw-nummer in het land van oorsprong, indien dit bestaat. In het geval dat deze reeds beschikt over een ondernemingsnummer of identificatienummer bij de sociale zekerheid indien het gaat om een natuurlijke persoon die niet de hoedanigheid heeft van onderneming in de zin van de voornoemde wet van 16 januari 2003, volstaat dit nummer;
2° Identificatiegegevens betreffende de Belgische gebruiker. In het geval dat deze reeds beschikt over een ondernemingsnummer of identificatienummer bij de sociale zekerheid, indien het gaat om een natuurlijke persoon die niet de hoedanigheid heeft van onderneming in de zin van de voormelde wet van 16 januari 2003, volstaat dit nummer;
3° De voorziene begin- en einddatum van de detachering in België;
4° De plaats waar in België de arbeidsprestaties worden geleverd;
5° De vermelding of de zelfstandige in het kader van de detachering al dan niet activiteiten verricht in de bouwsector.]1
```

### limosa-royal-decree-2007-03-20 p-7eba38c3e8d5524148ea23f7 (cited by lk-f25a5845-cf0b-4211-8ad0-106ab19dd0dc)

```text
Art. 10. In de zin van dit besluit wordt verstaan onder activiteiten in de bouwsector : alle activiteiten in de bouwsector die betrekking hebben op van nature onroerende goederen of op onroerende goederen door incorporatie en die de verwezenlijking, het herstel, het onderhoud, de wijziging of de vernietiging van bouwwerken beogen, en met name de volgende werkzaamheden :
1° uitgravingswerk;
2° grondwerk;
3° opbouw;
4° montage en demontage van geprefabriceerde elementen;
5° inrichting of uitrusting;
6° verbouwing;
7° renovatie;
8° herstelling;
9° ontmanteling;
10° afbraak;
11° onderhoud;
12° onderhoud - schilder- en schoonmaakwerken;
13° sanering.
```

### limosa-royal-decree-2007-03-20 p-6db3443ed1bdfcc1fd2c2304 (context by lk-f25a5845-cf0b-4211-8ad0-106ab19dd0dc)

```text
Art. 11. De mededeling door andere instanties van gegevens die in de gegevensbank bedoeld in artikel 163, eerste lid, van voornoemde programmawet van 27 december 2006, moeten worden opgenomen, geschiedt via de Kruispuntbank van de Sociale Zekerheid.
```

### limosa-royal-decree-2007-03-20 p-f67faf5d2ec97be97c762f2c (context by lk-f25a5845-cf0b-4211-8ad0-106ab19dd0dc, lk-f6ab9fb8-392a-4eb3-8786-0f7312e17667)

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
Dossiernummer : 2007032031
Naar boven
Naar boven
```

### limosa-royal-decree-2007-03-20 p-b70c63f626fb5743a6c2a04e (cited by lk-f25a5845-cf0b-4211-8ad0-106ab19dd0dc, lk-f6ab9fb8-392a-4eb3-8786-0f7312e17667)

```text
Titel
2007022443
20 MAART 2007. - Koninklijk besluit tot uitvoering van het Hoofdstuk 8 van Titel IV van de programmawet (I) van 27 december 2006 tot voorafgaande melding voor gedetacheerde werknemers en zelfstandigen. (NOTA : Raadpleging van vroegere versies vanaf 28-03-2007 en tekstbijwerking tot 10-11-2022)
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg - Sociale Zekerheid
Publicatie: 28 maart 2007
Nummer: 2007022443
bladzijde: 16975
Dossiernummer: 2007-03-20/31
Inwerkingtreding : 1 april 2007
8 gearchiveerde versies
8 uitvoeringbesluiten
```

### limosa-royal-decree-2007-03-20 p-c78c15240845e3e908efda69 (context by lk-f25a5845-cf0b-4211-8ad0-106ab19dd0dc, lk-f6ab9fb8-392a-4eb3-8786-0f7312e17667)

```text
Inhoudstafel
```

### limosa-royal-decree-2007-03-20 p-37df9272ebb51d2fc1e540d9 (cited by lk-f6ab9fb8-392a-4eb3-8786-0f7312e17667, lk-26755c92-3bb8-470f-861c-748a218223a1)

```text
Art. 6.[1 Indien de detachering niet plaatsvindt in de gemelde periode, moet de aangever zijn melding annuleren]1
----------
(1)<KB 2013-03-19/01, art. 3, 003; Inwerkingtreding : 01-07-2013>
```

### programme-act-2006-12-27-fr p-270644a46b7c5996a2bad960 (cited by lk-19248318-85b3-4c14-b4ed-e8bcdcaa0bb7, lk-49b60ea9-4978-46ac-987a-26d07ca4079d, lk-746483ae-48dd-404b-b05a-cfb626d20046, lk-7fe76d2f-03fd-4d29-8414-08f922582825, lk-aef883bd-95c8-4e84-b6d4-c111b599fec6, lk-be427032-f549-424d-9f6b-2188cb090e02, lk-eb770599-e4c1-4237-a34b-3bfc9f8536b1, lk-f18e0634-1616-4d0c-bbb7-443161b8b85e)

```text
(1)<L 2014-02-26/08, art. 2, 019; En vigueur : 01-04-2014>
(2)<L 2019-05-05/07, art. 4, 035; En vigueur : 01-06-2019>
(3)<L 2022-06-14/14, art. 3, 043; En vigueur : 19-08-2022>
```

### programme-act-2006-12-27-fr p-0c5e6089e2a9b7d9eb7f2000 (cited by lk-19248318-85b3-4c14-b4ed-e8bcdcaa0bb7, lk-49b60ea9-4978-46ac-987a-26d07ca4079d, lk-7fe76d2f-03fd-4d29-8414-08f922582825, lk-aef883bd-95c8-4e84-b6d4-c111b599fec6, lk-be427032-f549-424d-9f6b-2188cb090e02, lk-eb770599-e4c1-4237-a34b-3bfc9f8536b1, lk-ef18e885-c99e-4bad-906d-94cae327b590, lk-f18e0634-1616-4d0c-bbb7-443161b8b85e)

```text
Art. 121.L'intervention du Fonds amiante en faveur des victimes du mésothéliome est intégralement cumulable avec toute prestation sociale, accordée en vertu d'une législation belge ou étrangère.
L'intervention du Fonds amiante en faveur des victimes d'une maladie visée par ou en vertu [1 de l'article 118, 2°, 3°, [2 4°, 5° et 6°]2]1, fait l'objet d'une réduction forfaitaire exprimée en pourcentage de l'intervention du Fonds Amiante lorsque la victime de cette maladie bénéficie d'une réparation, à l'exclusion de celles qui ont trait au remboursement des soins de santé, pour la même affection en vertu :
- soit des lois relatives à la réparation des dommages résultant des maladies professionnelles et à la répartition des dommages résultant de celle-ci, coordonnées le 3 juin 1970 ou de la loi du 3 juillet 1967 sur la prévention ou la réparation des dommages résultant des accidents du travail, des accidents survenus sur le chemin du travail et des maladies professionnelles dans le secteur public ou d'une législation étrangère équivalente;
- soit des indemnités d'incapacité primaire ou d'invalidité accordées dans le cadre de l'assurance obligatoire soins de santé et indemnités ou d'une législation étrangère équivalente;
- soit de toute législation ou réglementation relative aux absences pour maladie ou invalidité en vigueur dans le secteur public;
- soit d'un dédommagement versé par l'entreprise responsable du dommage dans le cadre d'une procédure judiciaire ou d'une transaction.
Le Roi fixe les modalités de calcul de la réduction forfaitaire visée à l'alinéa 2.
----------
(1)<L 2019-05-05/07, art. 5, 035; En vigueur : 01-06-2019>
(2)<L 2022-06-14/14, art. 4, 043; En vigueur : 19-08-2022>
```

### programme-act-2006-12-27-fr p-3cfb19c555473f239bd16bd4 (cited by lk-19248318-85b3-4c14-b4ed-e8bcdcaa0bb7, lk-aef883bd-95c8-4e84-b6d4-c111b599fec6, lk-ef18e885-c99e-4bad-906d-94cae327b590)

```text
Art. 122. L'intervention du Fonds amiante n'est pas prise en considération pour la détermination des ressources dont il est tenu compte pour l'octroi de prestations sociales liées aux ressources d'un bénéficiaire, de son conjoint, cohabitant, ménage ou personne à charge.
Ce principe s'applique notamment :
1° aux indemnités d'incapacité de travail primaire ou d'invalidité, octroyées dans le cadre de l'assurance obligatoire soins de santé et indemnités;
2° aux allocations pour handicapés;
3° au revenu d'intégration;
4° à l'aide sociale;
5° la garantie de revenus aux personnes âgées.
```

### programme-act-2006-12-27 p-2580b30d47aef9daa76dee34 (context by lk-19248318-85b3-4c14-b4ed-e8bcdcaa0bb7, lk-262168ae-d4cf-47a8-8c10-73ed74866923, lk-6b377f42-77a7-401e-ba73-9e498a9c79db, lk-d104bdad-d179-4729-b61e-09ba3063f39e, lk-ef18e885-c99e-4bad-906d-94cae327b590)

```text
Art. 132. In artikel 6 van de wetten betreffende de preventie van beroepsziekten en de vergoeding van de schade die uit die ziekten voortvloeit, geco�rdineerd op 3 juni 1970, wordt een 10� ingelast, luidende :
" 10� een tegemoetkoming te betalen aan de slachtoffers van asbest overeenkomstig Titel IV, Hoofdstuk VI, van de programmawet (I) van 27 december 2006 ".
Afdeling 7. - Slotbepaling.
```

### programme-act-2006-12-27 p-ffd948d6158d0332701825ef (cited by lk-19248318-85b3-4c14-b4ed-e8bcdcaa0bb7, lk-262168ae-d4cf-47a8-8c10-73ed74866923, lk-6b377f42-77a7-401e-ba73-9e498a9c79db, lk-d104bdad-d179-4729-b61e-09ba3063f39e, lk-ef18e885-c99e-4bad-906d-94cae327b590)

```text
Art. 133. Dit hoofdstuk treedt in werking op 1 april 2007 met uitzondering van de artikelen 116, 2� en 3�, en 125, �� 1 en 2.
De artikelen 116, 2� en 3�, en 125, �� 1 en 2 treden gelijktijdig in werking op een, door de Koning, bij een besluit vastgesteld na overleg in de Ministerraad, bepaalde datum.
(NOTA : Inwerkingtreding van artikelen 116, 2� en 3�, en 125, �� 1 en 2, vastgesteld op 01-04-2007 door KB 2007-05-11/35, art. 19)
HOOFDSTUK VII. - Dagbedrag van de minimum invaliditeitsuitkering.
```

### programme-act-2006-12-27 p-94bf4ad3df8fccfbc363b83f (context by lk-19248318-85b3-4c14-b4ed-e8bcdcaa0bb7, lk-262168ae-d4cf-47a8-8c10-73ed74866923, lk-6b377f42-77a7-401e-ba73-9e498a9c79db, lk-d104bdad-d179-4729-b61e-09ba3063f39e, lk-ef18e885-c99e-4bad-906d-94cae327b590)

```text
Art. 134. In artikel 87, laatste lid, van de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen, geco�rdineerd op 14 juli 1994, ingevoegd bij de wet van 24 december 2002, worden de woorden " 93 en 93bis " "vervangen door de woorden " 93, 93bis en 93ter ".
```

### programme-act-2006-12-27-fr p-5f92d0ee8d6788ec41de82d5 (context by lk-19248318-85b3-4c14-b4ed-e8bcdcaa0bb7, lk-49b60ea9-4978-46ac-987a-26d07ca4079d, lk-eb770599-e4c1-4237-a34b-3bfc9f8536b1)

```text
Art. 112. L'article 55, alinéa 2, de la loi-programme du 20 juillet 2006 est complété par la phrase suivante :
" En 2007, un transfert visé à la phrase précédente, au profit des travailleurs du secteur privé et du secteur public, sera effectué et s'élèvera à 6.717. 000 euros. "
CHAPITRE VI. - Fonds d'indemnisation des victimes de l'amiante.
Section 1re. - Mission et fonctionnement du Fonds amiante.
```

### programme-act-2006-12-27-fr p-8b6060a70f20545a4c9d47b4 (cited by lk-19248318-85b3-4c14-b4ed-e8bcdcaa0bb7, lk-49b60ea9-4978-46ac-987a-26d07ca4079d, lk-eb770599-e4c1-4237-a34b-3bfc9f8536b1)

```text
Art. 113.Au sein [2 de Fedris]2, visé par les lois relatives à la prévention des maladies professionnelles et à la réparation des dommages résultant de celles-ci, coordonnées le 3 juin 1970, est créé un " Fonds d'indemnisation des victimes de l'amiante ", ci-après dénommé " le Fonds amiante ".
Le Fonds amiante a pour objet de payer, dans les conditions énoncées par le présent chapitre, une indemnité en réparation des dommages résultant d'une exposition à l'amiante.
[1 Le Fonds amiante peut également, sur la proposition du Comité de gestion des maladies professionnelles, financer des projets de prévention [3 et/ou d'accompagnement des victimes]3 et d'études académiques en lien avec la problématique de l'amiante dans les limites visées à l'article 116, alinéa 1er, 1°.
Un montant forfaitaire de [3 ...]3 650 000 euros, prélevé des ressources visées à l'article 116, alinéa 1er, 1°, 2° et 3°, peut être attribué annuellement à ces projets, sur la proposition du Comité de gestion des maladies professionnelles [3 ...]3.
[3 Un montant supérieur à la limite portée à l'alinéa 4, peut être attribué annuellement à ces projets, sur la proposition du Comité de gestion des maladies professionnelles, par un arrêté délibéré en Conseil des ministres.]3
Le montant prélevé des ressources visées à l'article 116, alinéa 1er, 3°, équivaut à 5 % du montant forfaitaire visé à l'alinéa 4 et ne peut dépasser 50 000 euros par an. Ce montant est financé jusqu'en 2025 inclus par les excédents de financement provenant de la réserve du Fonds amiante qui a été constituée par la gestion financière globale du statut social des travailleurs indépendants visée à l'article 2, alinéa 1er, de l'arrêté royal du 18 novembre 1996 visant l'introduction d'une gestion financière globale dans le statut social des travailleurs indépendants, en application du chapitre I du titre VI de la loi du 26 juillet 1996 portant modernisation de la sécurité sociale et assurant la viabilité des régimes légaux des pensions.
Au 1er janvier 2019, le montant forfaitaire de 650 000 euros visé à l'alinéa 4 sera rattaché à l'indice-pivot qui sera en vigueur au mois de décembre 2018.
A partir de 2020, il sera indexé annuellement le 1er janvier conformément aux dispositions de la loi du 2 août 1971 organisant un régime de liaison à l'indice des prix à la consommation des traitements, salaires, pensions, allocations et subventions à charge du trésor public, de certaines prestations sociales, des limites de rémunération à prendre en considération pour le calcul de certaines cotisations de sécurité sociale des travailleurs, ainsi que des obligations imposées en matière sociale aux travailleurs indépendants.]1
----------
(1)<L 2017-05-25/04, art. 2, 031; En vigueur : 01-01-2017>
(2)<AR 2017-11-23/22, art. 225, 032; En vigueur : 01-01-2017>
(3)<L 2019-05-05/07, art. 2, 035; En vigueur : 01-06-2019>
```

### programme-act-2006-12-27-fr p-6dea974edb3aceb0d86a6672 (context by lk-19248318-85b3-4c14-b4ed-e8bcdcaa0bb7, lk-49b60ea9-4978-46ac-987a-26d07ca4079d, lk-eb770599-e4c1-4237-a34b-3bfc9f8536b1)

```text
Art. 114.§ 1er. [1 Le Fonds amiante est organiquement intégré [2à Fedris ]2.
Les frais d'administration afférents aux missions du Fonds amiante sont à la charge de celui-ci.]1
§ 2. [1 ...]1
----------
(1)<L 2015-07-20/13, art. 40, 024; En vigueur : 01-01-2015>
(2)<AR 2017-11-23/22, art. 227, 032; En vigueur : 01-01-2017>
```

### programme-act-2006-12-27-fr p-658f675f0604877cbfd5d809 (cited by lk-262168ae-d4cf-47a8-8c10-73ed74866923, lk-6b377f42-77a7-401e-ba73-9e498a9c79db, lk-aef883bd-95c8-4e84-b6d4-c111b599fec6, lk-be427032-f549-424d-9f6b-2188cb090e02, lk-c336d464-4471-42b8-a5e7-328282b44da8)

```text
Art. 118.Peuvent prétendre à l'intervention du Fonds amiante, dans les conditions prévues par ou en vertu de la présente loi, les personnes - et les ayants droit de ces personnes - atteintes :
1° de mesothéliome;
2° d'asbestose;
3° d'autres maladies déterminées par le Roi, par arrêté délibéré en Conseil des ministres, et dont il est démontré qu'elles sont causées de façon déterminante par une exposition à l'amiante.
[1 4° de cancer du larynx provoqué par l'amiante;]1
[1 5° de cancer du poumon provoqué par l'amiante;]1
[2 6° de cancer de l'ovaire provoqué par l'amiante.]2
[1 En ce qui concerne les maladies visées aux points [2 4° à 6°]2, l'intervention du Fonds amiante suppose une exposition à l'amiante équivalente à celle qui est exigée pour la reconnaissance de ces affections en tant que maladies professionnelles.]1
----------
(1)<L 2019-05-05/07, art. 3, 035; En vigueur : 01-06-2019>
(2)<L 2022-06-14/14, art. 2, 043; En vigueur : 19-08-2022>
```

### programme-act-2006-12-27-fr p-7eb190e7f6197759aa74b6eb (cited by lk-262168ae-d4cf-47a8-8c10-73ed74866923, lk-49b60ea9-4978-46ac-987a-26d07ca4079d, lk-6b377f42-77a7-401e-ba73-9e498a9c79db, lk-746483ae-48dd-404b-b05a-cfb626d20046, lk-7fe76d2f-03fd-4d29-8414-08f922582825, lk-aef883bd-95c8-4e84-b6d4-c111b599fec6, lk-be427032-f549-424d-9f6b-2188cb090e02, lk-c336d464-4471-42b8-a5e7-328282b44da8, lk-eb770599-e4c1-4237-a34b-3bfc9f8536b1, lk-f18e0634-1616-4d0c-bbb7-443161b8b85e)

```text
Art. 119.§ 1er. [1 Fedris]1 statue en application des dispositions de la présente loi, sur toute demande d'indemnisation [2 ainsi que sur toute demande de révision des indemnités acquises introduites]2 par les personnes visées à l'article 118. Ces demandes lui sont adressées par écrit ou au moyen d'un procédé électronique.
[2 Le Roi fixe les modalités selon lesquelles les demandes d'indemnisation ou de révision sont introduites et instruites, ainsi que les modalités selon lesquelles Fedris peut procéder à la révision d'office.]2
§ 2. Les demandeurs doivent apporter la preuve de l'exposition au risque de l'amiante en Belgique. Sauf dans le cas où le demandeur est atteint du mésothéliome, la preuve doit être apportée au regard des critères d'exposition au risque de l'amiante ou des critères de diagnostic tels que déterminés par [1 Fedris]1.
Le Roi, par arrêté délibéré en Conseil des ministres, et après avis du Comité de gestion, peut, pour l'application du présent chapitre, fixer les critères visés à l'alinéa précédent. Les critères d'exposition peuvent différer suivant le type d'exposition au risque.
----------
(1)<AR 2017-11-23/22, art. 226, 032; En vigueur : 01-01-2017>
(2)<L 2022-02-28/04, art. 30, 041; En vigueur : 19-03-2022>
Section 4. - De l'intervention du Fonds amiante.
```

### programme-act-2006-12-27-fr p-1ab5f0f7007b6d3d68729500 (cited by lk-262168ae-d4cf-47a8-8c10-73ed74866923, lk-49b60ea9-4978-46ac-987a-26d07ca4079d, lk-746483ae-48dd-404b-b05a-cfb626d20046, lk-7fe76d2f-03fd-4d29-8414-08f922582825, lk-be427032-f549-424d-9f6b-2188cb090e02, lk-c336d464-4471-42b8-a5e7-328282b44da8, lk-eb770599-e4c1-4237-a34b-3bfc9f8536b1, lk-f18e0634-1616-4d0c-bbb7-443161b8b85e)

```text
Art. 120.§ 1er. Le Fonds amiante intervient en faveur de chaque personne atteinte d'une maladie liée à l'amiante dont la demande fait l'objet d'une décision positive.
[2 L'intervention consiste en une rente mensuelle forfaitaire due à partir du 1er jour du mois au cours duquel l'existence de la maladie reconnue a été objectivée. Toutefois, l'indemnisation ne peut débuter, au plus tôt, que le 1er jour du 4ème mois précédent celui au cours duquel la demande a été introduite.]2
[2 Dans les conditions et suivant les critères déterminés par le Roi, par arrêté délibéré en Conseil des ministres, la rente mensuelle forfaitaire pour les maladies visées à l'article 118, 2°, 3°, [3 4°, 5° et 6°]3, est réduite de manière inversement proportionnelle au dommage subi.]2
Par arrêté délibéré en Conseil des ministres, le Roi fixe les montants, les conditions et les modalités d'octroi et de paiement de cette rente.
[1 Le Fonds amiante rembourse la quote-part du coût des soins de santé qui sont en rapport avec la maladie visée à l'article 118 et qui, conformément à la loi relative à l'assurance obligatoire soins de santé et indemnités coordonnée le 14 juillet 1994 et après l'intervention accordée sur la base de cette dernière, est à charge de la personne atteinte de cette maladie, pour autant que la personne ne bénéficie pas du remboursement des soins de santé pour la même affection en vertu des lois relatives à la prévention des dommages résultant des maladies professionnelles et à la réparation des dommages résultant de celles-ci, coordonnées le 3 juin 1970, ou de la loi du 3 juillet 1967 sur la prévention ou la réparation des dommages résultant des accidents du travail, des accidents survenus sur le chemin du travail et des maladies professionnelles dans le secteur public.
Si la personne atteinte de la maladie visée à l'article 118 requiert absolument et normalement, de par son état, l'assistance d'une autre personne, elle peut prétendre, à partir du jour où la demande est introduite, à une intervention complémentaire, fixée en fonction du degré de nécessité de cette assistance, sur la base du revenu minimum mensuel moyen garanti tel que fixé pour un travailleur à temps plein par convention collective de travail conclue au sein du Conseil national du travail et applicable à la date d'octroi de l'intervention complémentaire pour autant que cette personne ne bénéficie pas d'une indemnisation pour la même affection en vertu des lois relatives à la prévention des dommages résultant des maladies professionnelles et à la réparation des dommages résultant de celles-ci, coordonnées le 3 juin 1970, ou de la loi du 3 juillet 1967 sur la prévention ou la réparation des dommages résultant des accidents du travail, des accidents survenus sur le chemin du travail et des maladies professionnelles dans le secteur public.]1
[2 Lorsqu'il s'agit d'une maladie visée à l'article 118, 1°, il est versé, le mois suivant la décision positive, un capital de 10 000 euros.]2
§ 2. (Si la victime meurt des suites de la maladie visée à l'article 118, le Fonds amiante intervient en faveur des ayants droit de la victime à charge de celle-ci au moment de son décès. Par ayant droit à charge de la victime, il y à lieu d'entendre :
1° le conjoint ni divorcé ni séparé de corps au moment du décès ou le partenaire qui cohabitait légalement avec la victime au moment du décès de celui-ci et qui avait établi avec lui, conformément à l'article 1478 du Code civil, un contrat obligeant les parties à un devoir de secours qui, même après une rupture éventuelle, peut avoir des conséquences financières, et à condition que :
a) le mariage ait été contracté ou la cohabitation légale ait débuté à un moment où la victime n'était pas encore admise au bénéfice de la réparation organisée par la présente loi, ou
b) le mariage ait été contracté ou la cohabitation légale ait débuté après le moment où la victime a été admise au bénéfice de la réparation organisée par la présente loi, pour autant que ce mariage ait été contracté ou cette cohabitation légale ait débuté au moins 365 jours avant le décès de la victime, ou
c) un enfant soit issu du mariage ou de la cohabitation légale, ou
d) au moment du décès, un enfant soit à charge des conjoints ou des cohabitants légaux pour lequel l'un d'eux bénéficiait des allocations familiales;
2° le survivant, divorcé ou séparé de corps, qui bénéficiait d'une pension alimentaire légale ou fixée par convention à charge de la victime ainsi que le survivant d'une cohabitation légale dissoute qui bénéficiait d'une pension alimentaire fixée par convention à charge de la victime;
3° les enfants tant qu'ils ont droit à des allocations familiales et en tout cas jusqu'à l'âge de 18 ans.
L'intervention consiste en un capital. Par arrêté délibéré en Conseil des ministres, le Roi fixe les modalités de paiement et le montant de ce capital qui peut varier selon la maladie dont la victime était atteinte ainsi qu'en fonction de la catégorie à laquelle appartient l'ayant droit bénéficiaire.
Si la victime n'a pas introduit de demande en application de la présente loi, les ayants droit disposent d'un délai de six mois à compter du décès de la victime pour introduire une demande, pour autant que la date du décès soit postérieure au 31 mars 2007.) <L 2007-05-11/53, art. 18, 003; En vigueur : 01-04-2007>
[2 § 3. Si la victime meurt des suites de la maladie visée à l'article 118, le Fonds amiante verse une indemnité pour frais funéraires équivalente aux frais réellement supportés, plafonnés à 1000,00 euros, à la personne qui a pris en charge ces frais, pour autant qu'aucune indemnité n'ait été accordée à ce titre en vertu des lois relatives à la prévention des dommages résultant des maladies professionnelles et à la réparation des dommages résultant de celles-ci, coordonnées le 3 juin 1970, ou de la loi du 3 juillet 1967 sur la prévention ou la réparation des dommages résultant des accidents du travail, des accidents survenus sur le chemin du travail et des maladies professionnelles dans le secteur public.]2
[2 § 4. (avant § 3]2 Les interventions du Fonds amiante [2 prévues aux §§ 1er, 2 et 3]2, sont indexées conformément aux dispositions de la loi du 2 août 1971 organisant un régime de liaison à l'indice des prix à la consommation des traitements, salaires, pensions, allocations et subventions à charge du Trésor public, de certaines prestations sociales, des limites de rémunération à prendre en considération pour le calcul de certaines cotisations de sécurité sociale des travailleurs, ainsi que des obligations imposées en matière sociale aux travailleurs indépendants.
----------
```

### programme-act-2006-12-27-fr p-ef9a74e9026a155273a6102d (context by lk-6b377f42-77a7-401e-ba73-9e498a9c79db, lk-aef883bd-95c8-4e84-b6d4-c111b599fec6, lk-be427032-f549-424d-9f6b-2188cb090e02)

```text
Art. 117. Ce fonds est créé hors ONSS-gestion globale tel que visé à l'article 5, alinéa 1er, 2°, de la loi du 27 juin 1969 révisant l'arrêté-loi du 28 décembre 1944 concernant la sécurité sociale des travailleurs.
Section 3. - Champ d'application et procédure.
```

### programme-act-2006-12-27 p-e64b9a7ea280b2fc2c05d056 (context by lk-6b377f42-77a7-401e-ba73-9e498a9c79db)

```text
Art. 117. Dit fonds wordt buiten RSZ-globaal beheer zoals bedoeld in artikel 5, eerste lid, 2�, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders ingesteld.
Afdeling 3. - Toepassingsgebied en procedure.
```

### programme-act-2006-12-27 p-6fdc9ccd29811a01a3e27779 (cited by lk-6b377f42-77a7-401e-ba73-9e498a9c79db)

```text
Art. 118.Kunnen aanspraak maken op een tegemoetkoming door het Asbestfonds, onder de voorwaarden bepaald bij of krachtens deze wet de personen - alsook de rechthebbenden van deze personen - die getroffen zijn door :
1� mesothelioom;
2� asbestose;
3� andere ziekten bepaald door de Koning bij een besluit vastgesteld na overleg in de Ministerraad en waarvan is bewezen dat ze op een beslissende manier het gevolg zijn van een blootstelling aan asbest.
[1 4� larynxkanker veroorzaakt door asbest;]1
[1 5� longkanker veroorzaakt door asbest;]1
[2 6� eierstokkanker veroorzaakt door asbest.]2
[1 Aangaande de in 4� en 5�, bedoelde ziekten wordt met het oog op de tegemoetkoming van het Asbestfonds verondersteld dat het slachtoffer op gelijkaardige wijze aan asbest werd blootgesteld als vereist voor de erkenning van deze aandoeningen als beroepsziekten.]1
----------
(1)<W 2019-05-05/07, art. 3, 035; Inwerkingtreding : 01-06-2019>
(2)<W 2022-06-14/14, art. 2, 043; Inwerkingtreding : 19-08-2022>
```

### programme-act-2006-12-27 p-e5b33c7758c2bc53eba3362a (context by lk-6b377f42-77a7-401e-ba73-9e498a9c79db)

```text
Art. 119.� 1. [1 Fedris]1 doet uitspraak bij toepassing van de bepalingen van deze wet over iedere aanvraag om vergoeding [2 alsmede over iedere aanvraag om herziening van reeds toegekende vergoedingen]2 ingediend door de personen bedoeld in artikel 118. Deze aanvragen worden schriftelijk of door middel van een elektronische techniek aan het Fonds gericht.
[2 De Koning stelt de nadere regels vast volgens dewelke de aanvragen om vergoeding of herziening worden ingediend en onderzocht, alsmede de nadere regels volgens dewelke Fedris de herziening ambtshalve kan uitvoeren.]2
� 2. De aanvragers moeten het bewijs leveren van de blootstelling in Belgi� aan het asbestrisico. Behoudens indien de aanvrager door een mesothelioom getroffen is, moet het bewijs geleverd worden ten aanzien van de criteria van blootstelling aan het asbestrisico of de diagnostische criteria zoals bepaald door [1 Fedris]1.
De Koning kan voor de toepassing van dit hoofdstuk, bij een besluit vastgesteld na overleg in de Ministerraad, na advies van het Beheerscomit�, de in het vorige lid bedoelde criteria bepalen. De blootstellingcriteria kunnen verschillen volgens het type van blootstelling aan het risico.
----------
(1)<KB 2017-11-23/22, art. 226, 032; Inwerkingtreding : 01-01-2017>
(2)<W 2022-02-28/04, art. 30, 041; Inwerkingtreding : 19-03-2022>
Afdeling 4. - De tegemoetkoming van het Asbestfonds.
```

### asbestos-fund-royal-decree-2007-05-11 p-401b595ef3b88c025d36ff32 (cited by lk-746483ae-48dd-404b-b05a-cfb626d20046, lk-f18e0634-1616-4d0c-bbb7-443161b8b85e)

```text
Art. 15. De maandelijkse forfaitaire rente die krachtens het artikel 120, § 1, tweede lid, van de programmawet verschuldigd is, is maandelijks na vervallen termijn betaalbaar.
De maandelijkse forfaitaire rente in de maand van het overlijden blijft een verworven recht.
```

### asbestos-fund-royal-decree-2007-05-11 p-7b5f47f5aa1eeaadc206f250 (cited by lk-746483ae-48dd-404b-b05a-cfb626d20046, lk-f18e0634-1616-4d0c-bbb7-443161b8b85e)

```text
Art. 16. Het kapitaal dat krachtens artikel 120, § 2, tweede lid, van de programmawet verschuldigd is, wordt in een keer aan de rechthebbende betaald, binnen de maand volgend op de ontvangst van het behoorlijk ingevuld formulier waarvan sprake in artikel 17, tweede lid.
```

### asbestos-fund-royal-decree-2007-05-11 p-9a0e6be50aaa7ca8abf91a58 (context by lk-746483ae-48dd-404b-b05a-cfb626d20046)

```text
Art. 17.De tegemoetkomingen bedoeld in dit besluit worden door het Fonds betaald aan het slachtoffer of aan de rechthebbende door middel van overschrijvingen op zijn rekening bij een financiële instelling die met [1 Fedris]1 een overeenkomst gesloten heeft waarvan het model door de Minister van Sociale Zaken wordt vastgesteld.
Een formulier hiertoe wordt door [1 Fedris]1 ter beschikking gesteld van de betrokkene.
In afwijking van het eerste lid en op aanvraag van het slachtoffer ingediend met een gewone brief, kan de betaling van de maandelijkse forfaitaire rente ook gebeuren door middel van circulaire cheques, betaalbaar in handen van het slachtoffer.
----------
(1)<KB 2017-11-23/22, art. 229, 004; Inwerkingtreding : 01-01-2017>
HOOFDSTUK VII. - Slotbepalingen.
```

### asbestos-fund-royal-decree-2007-05-11 p-3e6cf0d41614a816a4acd62e (cited by lk-746483ae-48dd-404b-b05a-cfb626d20046, lk-f18e0634-1616-4d0c-bbb7-443161b8b85e)

```text
Art. 13. De rechthebbende van de persoon die overleden is aan de gevolgen van mesothelioom, heeft recht op :
1° een kapitaal van 30.000 EUR indien hij beantwoordt aan de voorwaarden bedoeld in artikel 120, § 2, eerste lid, 1° van de programmawet;
1° een kapitaal van 15.000 EUR indien hij beantwoordt aan de voorwaarden bedoeld in artikel 120, § 2, eerste lid, 2° van de programmawet;
3° een kapitaal van 25.000 EUR indien hij beantwoordt aan de voorwaarden bedoeld in artikel 120, § 2, eerste lid, 3° van de programmawet.
```

### asbestos-fund-royal-decree-2007-05-11 p-2659566c8b1d5f888d5e6a1a (cited by lk-746483ae-48dd-404b-b05a-cfb626d20046, lk-f18e0634-1616-4d0c-bbb7-443161b8b85e)

```text
Art. 14.[1 De rechthebbende van de persoon die overleden is aan de gevolgen van asbestose, larynxkanker veroorzaakt door asbest [2 longkanker veroorzaakt door asbest of ovariumcarcinoom veroorzaakt door asbest]2]1, heeft recht op :
1° een kapitaal van 15.000 EUR indien hij beantwoordt aan de voorwaarden bedoeld in artikel 120, § 2, eerste lid, 1° van de programmawet;
1° een kapitaal van 7.500 EUR indien hij beantwoordt aan de voorwaarden bedoeld in artikel 120, § 2, eerste lid, 2°, van de programmawet;
3° een kapitaal van 12.500 EUR indien hij beantwoordt aan de voorwaarden bedoeld in artikel 120, § 2, eerste lid, 3°, van de programmawet.
----------
(1)<KB 2019-12-09/09, art. 4, 006; Inwerkingtreding : 01-06-2019>
(2)<KB 2022-11-07/02, art. 4, 008; Inwerkingtreding : 19-08-2022>
HOOFDSTUK VI. - De betaling.
```

### asbestos-fund-royal-decree-2007-05-11 p-0c660e7e7afb3466975fd4d1 (cited by lk-746483ae-48dd-404b-b05a-cfb626d20046, lk-aef883bd-95c8-4e84-b6d4-c111b599fec6, lk-f18e0634-1616-4d0c-bbb7-443161b8b85e)

```text
Art. 12.Indien het slachtoffer is getroffen door meerdere ziekten als gevolg van asbest, [1 mogen de maandelijkse renten gecumuleerd worden tot een maximale rente van 1.500 EUR]1.
----------
(1)<KB 2023-02-03/06, art. 4, 009; Inwerkingtreding : 01-06-2019>
```

### asbestos-fund-royal-decree-2007-05-11 p-4f3d727ac83799fa19238233 (cited by lk-aef883bd-95c8-4e84-b6d4-c111b599fec6, lk-f18e0634-1616-4d0c-bbb7-443161b8b85e)

```text
Art. 10.De persoon bedoeld in artikel 120, § 1, van de programmawet heeft [1 ...]1 recht op :
1° een forfaitaire maandelijkse rente van 1.500 EUR indien hij getroffen is door mesothelioom;
2° [1 een maandelijkse rente van 15 EUR per procent lichamelijke ongeschiktheid, indien hij getroffen is door asbestose, larynxkanker veroorzaakt door asbest [2 , longkanker veroorzaakt door asbest of ovariumcarcinoom veroorzaakt door asbest]2.]1
----------
(1)<KB 2019-12-09/09, art. 3, 006; Inwerkingtreding : 01-06-2019>
(2)<KB 2022-11-07/02, art. 3, 008; Inwerkingtreding : 19-08-2022>
```

### asbestos-fund-royal-decree-2007-05-11 p-eadff31b9fbc53e2b2e0d518 (cited by lk-aef883bd-95c8-4e84-b6d4-c111b599fec6, lk-f18e0634-1616-4d0c-bbb7-443161b8b85e)

```text
Art. 11. De maandelijkse forfaitaire rente bedoeld in artikel 10, 2° maakt het voorwerp uit van een forfaitaire vermindering van 50 % ingeval van cumulatie met een schadeloosstelling voor dezelfde aandoening bedoeld in artikel 121, tweede lid, van de programmawet.
```

### asbestos-fund-royal-decree-2007-05-11 p-f12e5ea84ae8ee23aaef5bda (context by lk-c336d464-4471-42b8-a5e7-328282b44da8)

```text
Art. 3.§ 1. Het Asbestfonds wordt vanaf 1 april 2007 gefinancierd door het globaal financieel beheer in het sociaal statuut der zelfstandigen ingevoerd door het koninklijk besluit van 18 november 1996 strekkende tot invoering van een globaal financieel beheer in het sociaal statuut der zelfstandigen, met toepassing van hoofdstuk I van titel VI van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, ten belope van een jaarlijks bedrag dat bepaald wordt bij dit artikel.
§ 2. [1 Het in § 1 bedoelde jaarlijks bedrag wordt door de Koning in de loop van het eerste kwartaal dat volgt op het kalenderjaar X vastgelegd bij een in Ministerraad overlegd besluit. Dit bedrag stemt overeen met de in het kalenderjaar X door het Asbestfonds werkelijk verrichte tegemoetkomingen ten voordele van zelfstandigen die getroffen zijn door asbestose. Daartoe moet het bedrag van genoemde tegemoetkomingen van het Asbestfonds voor het jaar X door het Asbestfonds uiterlijk op 31 januari van het jaar dat volgt op het jaar X worden meegedeeld aan de [2 Directie-generaal Zelfstandigen]2 van de FOD Sociale Zekerheid. De [2 Directie-generaal Zelfstandigen]2 bezorgt ten laatste op 31 maart van het jaar dat volgt op het jaar X een kopie van het in Ministerraad overlegd besluit aan het RSVZ.
Het globaal financieel beheer in het sociaal statuut der zelfstandigen, ingevoerd door het koninklijk besluit van 18 november 1996 strekkende tot invoering van een globaal financieel beheer in het sociaal statuut der zelfstandigen, met toepassing van hoofdstuk I van titel VI van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, stort dit bedrag aan het Asbestfonds, uiterlijk de vijftiende werkdag die volgt op de bekendmaking van het in het eerste lid bedoelde besluit in het Belgisch Staatsblad.]1
----------
(1)<KB 2015-08-23/15, art. 1, 002; Inwerkingtreding : 30-12-2015>
(2)<KB 2019-06-23/15, art. 32, 005; Inwerkingtreding : 01-04-2019> <KB 2019-06-23/16, art. 32, 007; Inwerkingtreding : 01-04-2019>
HOOFDSTUK III. - De indiening van de aanvragen.
```

### asbestos-fund-royal-decree-2007-05-11 p-0da2f6f67fb7892c56a8fec4 (cited by lk-c336d464-4471-42b8-a5e7-328282b44da8)

```text
Art. 4.§ 1. [5 De aanvraag om vergoeding alsmede iedere aanvraag om herziening van reeds toegekende vergoedingen, bedoeld in artikel 119, § 1, van de programmawet moeten, om ontvankelijk te zijn, ingediend worden door het slachtoffer of zijn rechthebbenden :]5
1° ofwel door middel van het gepaste formulier dat [1 Fedris]1 ter beschikking stelt van de betrokkenen. Dit formulier, waarvan het model vastgesteld wordt door het [2 beheerscomité voor de beroepsziekten]2, is samengesteld uit een administratief en een medisch deel. Het moet vergezeld gaan van de gevraagde bewijsstukken. Het moet gedateerd en ondertekend worden door het slachtoffer of, ingeval deze laatste overleden is, door zijn rechthebbenden;
2° door middel van een door het [2 beheerscomité voor de beroepsziekten]2 goedgekeurd elektronisch model. Dit model moet ingevuld worden overeenkomstig de aanwijzingen die erin voorkomen.
§ 2. In afwijking van § 1 geniet het slachtoffer, dat voor de datum van inwerkingtreding van dit besluit geniet van een schadeloosstelling voor mesothelioom bij toepassing van de gecoördineerde wetten, ambtshalve van de tussenkomst van het Asbestfonds vanaf de inwerkingtreding van dit besluit en is vrijgesteld om een aanvraag in te dienen.
In afwijking van § 1 geniet het slachtoffer, dat voor de datum van inwerkingtreding van dit besluit geniet van een schadeloosstelling voor asbestose bij toepassing van de gecoördineerde wetten, ambtshalve van de tussenkomst van het Asbestfonds vanaf de inwerkingtreding van dit besluit, voor zover deze ziekte vanaf 1 januari 2001 erkend werd en is vrijgesteld om een aanvraag in te dienen.
Het slachtoffer die van een schadeloosstelling voor asbestose geniet bij toepassing van de gecoördineerde wetten ten gevolge een erkenning van vóór 1 januari 2001 moet een aanvraag indienen. Voor zover de aanvraag vóór 1 april 2010 ingediend wordt en gegrond wordt verklaard, wordt de aanvraag beschouwd als ingediend op de datum van inwerkingtreding van dit besluit.
[3 In afwijking van § 1 geniet het slachtoffer, dat op de eerste dag van de maand volgend op deze waarop de wet van 5 mei 2019 tot verbetering van de schadeloosstelling voor asbestslachtoffers in werking treedt, van een schadeloosstelling voor larynxkanker veroorzaakt door asbest of voor longkanker veroorzaakt door asbest bij toepassing van de gecoördineerde wetten, ambtshalve van de tussenkomst van het Asbestfonds vanaf deze datum.]3
[4 In afwijking van § 1, geniet het slachtoffer dat op de eerste dag van de maand volgend op deze waarop de wet van 14 juni 2022 tot wijziging van de programmawet (I) van 27 december 2006, teneinde eierstokkanker toe te voegen aan de lijst van de ziekten die door het Asbestfonds worden vergoed, in werking treedt, geniet van een schadeloosstelling voor ovariumcarcinoom veroorzaakt door asbest bij toepassing van de gecoördineerde wetten, ambtshalve van de tussenkomst van het Asbestfonds vanaf deze datum.]4
§ 3. [1 Fedris]1 bezorgt aan de rechthebbenden van een overleden persoon die van de tegemoetkoming bedoeld in artikel 120, § 1, van de programmawet genoot, een formulier om te bewijzen dat ze de voorwaarden vereist bij artikel 120, § 2, van voormelde wet vervullen.
Dit formulier wordt ambtshalve verstuurd naar de rechthebbenden die door [1 Fedris]1 kunnen worden geïdentificeerd na raadpleging van het Rijksregister van de natuurlijke personen. In de andere gevallen verstuurt [1 Fedris]1 dit formulier op verzoek van de rechthebbenden.
----------
(1)<KB 2017-11-23/22, art. 229, 004; Inwerkingtreding : 01-01-2017>
(2)<KB 2017-11-23/22, art. 230, 004; Inwerkingtreding : 01-01-2017>
(3)<KB 2019-12-09/09, art. 1, 006; Inwerkingtreding : 01-06-2019>
(4)<KB 2022-11-07/02, art. 1, 008; Inwerkingtreding : 19-08-2022>
(5)<KB 2023-02-03/06, art. 1, 009; Inwerkingtreding : 02-03-2023>
```

### asbestos-fund-royal-decree-2007-05-11 p-91d70ec868d7d49651d03dad (context by lk-c336d464-4471-42b8-a5e7-328282b44da8)

```text
Art. 5.[4 De aanvraag om vergoeding of de aanvraag om herziening van reeds toegekende vergoedingen die]4 [2 bij Fedris]2, overeenkomstig artikel 4, § 1, wordt ingediend, heeft als datum :
1° deze van het postmerk, wanneer zij wordt ingediend bij een ter post aangetekend schrijven;
2° deze van ontvangst van de aanvraag bij [1 Fedris]1, indien zij wordt ingediend per gewone brief;
3° deze van ontvangst van de elektronische aanvraag bij [1 Fedris]1, indien ze wordt ingediend door middel van het elektronische model bedoeld in artikel 4, § 1, 2°, van dit besluit.
Wanneer de [3 aan Fedris]3 toegezonden aanvraag werd ingediend overeenkomstig artikel 4, § 1, maar, bij vergissing, bij een onbevoegde Belgische of buitenlandse instelling van sociale zekerheid, heeft deze aanvraag als datum van ontvangst, deze van de indiening bij de onbevoegde instelling, te weten deze van het postmerk, wanneer zij werd ingediend bij een ter post aangetekend schrijven en indien dit niet het geval is, deze van de ontvangst van de aanvraag bij deze onbevoegde instelling.
----------
(1)<KB 2017-11-23/22, art. 229, 004; Inwerkingtreding : 01-01-2017>
(2)<KB 2017-11-23/22, art. 231, 004; Inwerkingtreding : 01-01-2017>
(3)<KB 2017-11-23/22, art. 232, 004; Inwerkingtreding : 01-01-2017>
(4)<KB 2023-02-03/06, art. 2, 009; Inwerkingtreding : 02-03-2023>
HOOFDSTUK IV. - Het onderzoek van de aanvragen.
```

### asbestos-fund-royal-decree-2007-05-11 p-4863e24a4c32a01bcdae25ea (context by lk-c336d464-4471-42b8-a5e7-328282b44da8)

```text
Art. 8.In het kader van het onderzoek van een aanvraag, kan [1 Fedris]1 alle noodzakelijke maatregelen nemen, onder meer overgaan tot een medisch onderzoek van het slachtoffer.
----------
(1)<KB 2017-11-23/22, art. 229, 004; Inwerkingtreding : 01-01-2017>
```

### asbestos-fund-royal-decree-2007-05-11 p-268019894298f50be906d796 (cited by lk-c336d464-4471-42b8-a5e7-328282b44da8)

```text
Art. 9.[1 Fedris]1 neemt een beslissing over iedere aanvraag betreffende mesothelioom binnen een termijn van twee maanden die begint te lopen vanaf het moment dat de aanvraag volledig is of vanaf de datum van het einde van het termijn bedoeld in artikel 6, laatste lid. De termijn wordt verlengd tot vier maanden wanneer de aanvraag een ziekte bedoeld in [4 artikel 118, eerste lid, 2°, 3°, [5 4°, 5° en 6°]5 van de programmawet]4 betreft.
De beslissing [3 van Fedris]3 is gemotiveerd en wordt ter kennis gebracht van de aanvrager of, als deze overleden is, van zijn rechthebbenden.
Deze kennisgeving geschiedt bij een ter post aangetekend schrijven. Het toezenden van stukken en de kennisgeving van beslissingen aan de betrokkene gebeuren op zijn hoofdverblijfplaats in de zin van artikel 3, eerste lid, 5°, van de wet van 8 augustus 1983 tot regeling van een Rijksregister van de natuurlijke personen. Van deze verplichting kan evenwel afgeweken worden op schriftelijk verzoek van de betrokkene gericht [2 aan Fedris]2.
----------
(1)<KB 2017-11-23/22, art. 229, 004; Inwerkingtreding : 01-01-2017>
(2)<KB 2017-11-23/22, art. 232, 004; Inwerkingtreding : 01-01-2017>
(3)<KB 2017-11-23/22, art. 233, 004; Inwerkingtreding : 01-01-2017>
(4)<KB 2019-12-09/09, art. 2, 006; Inwerkingtreding : 01-06-2019>
(5)<KB 2022-11-07/02, art. 2, 008; Inwerkingtreding : 19-08-2022>
HOOFDSTUK IV/1. [1 - Ambsthalve herziening]1
----------
(1)<Ingevoegd bij KB 2023-02-03/06, art. 3, 009; Inwerkingtreding : 02-03-2023>
```

### asbestos-fund-royal-decree-2007-05-11 p-4542984ba5714bc35f6c9053 (context by lk-c336d464-4471-42b8-a5e7-328282b44da8, lk-f18e0634-1616-4d0c-bbb7-443161b8b85e)

```text
Art. 9/1. [1 § 1. Fedris kan overgaan tot de ambtshalve herziening van een toegekend voordeel krachtens de programmawet (I) van 27 december 2006.
§ 2. Fedris kan hiertoe de voorlegging van documenten vragen.
Indien de betrokkene de gevraagde documenten niet binnen een maand na het verzoek verstrekt, stuurt Fedris hem daartoe een aangetekende aanmaningsbrief.
Indien de documenten niet binnen een maand na het verzoek per aangetekende brief worden verstrekt, beslist Fedris op basis van de documenten in zijn bezit.
§ 3. Fedris kan eveneens het slachtoffer oproepen en overgaan tot of laten overgaan tot een medisch onderzoek.
Als het slachtoffer, zonder geldige reden en na twee opeenvolgende oproepen, waarvan de laatste via een ter post aangetekende brief, zich niet meldt voor het medisch onderzoek waarvoor het slachtoffer in voorkomend geval is opgeroepen door Fedris, beslist Fedris door zich te baseren op de elementen waarvan het kennis heeft.]1
----------
(1)<Ingevoegd bij KB 2023-02-03/06, art. 3, 009; Inwerkingtreding : 02-03-2023>
HOOFDSTUK V. - De tegemoetkoming van het Asbestfonds.
```

### programme-act-2006-12-27-fr p-415a1cf2629da087cd49aab7 (context by lk-d104bdad-d179-4729-b61e-09ba3063f39e, lk-ef18e885-c99e-4bad-906d-94cae327b590)

```text
Art. 123. En cas de décès du bénéficiaire d'une prestation prévue par le présent chapitre, les arrérages échus et non payés sont versés conformément à l'article 64bis des lois relatives à la prévention des maladies professionnelles et à la réparation des dommages résultant de celles-ci, coordonnées le 3 juin 1970.
Section 5. - Contentieux et prescription.
```

### programme-act-2006-12-27-fr p-7799fb00585e1f50f43c0fec (cited by lk-d104bdad-d179-4729-b61e-09ba3063f39e)

```text
Art. 124. Les décisions relatives à l'application du présent chapitre peuvent faire l'objet d'un recours devant le tribunal du travail. A peine de déchéance, il doit être introduit dans les trois mois de la notification de la décision contestée.
```

### programme-act-2006-12-27-fr p-1b28dc6df286a6ef844dc4b1 (context by lk-d104bdad-d179-4729-b61e-09ba3063f39e)

```text
Art. 125.§ 1er. La victime et ses ayants droit qui ont été indemnisés en application du présent chapitre ou d'une législation étrangère équivalente pour une des maladies visées [3 à l'article 118]3, ne peuvent exercer un recours contre le tiers responsable du dommage, en ce compris ses éventuels préposés ou mandataires, aux fins d'obtenir une réparation intégrale de celui-ci que si ce dernier tombe sous le champ d'application des arrêtés d'exécution de l'article 116, 2° et 3°.
§ 2. Par dérogation au § 1er, l'action en responsabilité civile reste ouverte au profit de la victime ou de ses ayants droit contre le tiers responsable lorsque ce dernier a provoqué intentionnellement la maladie.
Est considéré comme ayant intentionnellement provoqué la maladie, tout tiers responsable qui a continué d'exposer la victime au risque d'une exposition à l'amiante, alors qu'une autorité publique lui a donné une injonction relative à l'amiante ou ayant une incidence sur l'exposition à l'amiante, à laquelle il n'a pas obtempéré ou à laquelle il ne s'est pas strictement conformé et ce dans les délais imposés.
§ 3. [1 Fedris]1 est subrogé dans les droits de la victime ou de ses ayants droit vis-à-vis du tiers responsable du dommage à concurrence du montant des interventions du Fonds amiante.
§ 4. La victime et ses ayants droit sont tenus de fournir [2 à Fedris]2 toutes les informations nécessaires à l'exercice de ce droit. Le Roi peut régler les modalités de cette obligation. La victime est tenue de soumettre préalablement au Fonds, pour accord, toute convention entre elle et le débiteur de la réparation.
[3 § 5. Dans les hypothèses où une action en responsabilité civile est ouverte à la victime en vertu des paragraphes 1er et 2, l'action en réparation du préjudice résultant des lésions corporelles ou du décès se prescrit par cinq ans à compter du jour suivant celui où la victime a eu connaissance du préjudice et de la personne qui en est responsable.]3
----------
(1)<AR 2017-11-23/22, art. 226, 032; En vigueur : 01-01-2017>
(2)<AR 2017-11-23/22, art. 227, 032; En vigueur : 01-01-2017>
(3)<L 2019-05-05/07, art. 6, 035; En vigueur : 01-06-2019>
Section 6. - Dispositions diverses.
```

### programme-act-2006-12-27 p-67449a80ee99bd5ed5fc619f (context by lk-ef18e885-c99e-4bad-906d-94cae327b590)

```text
Art. 121.De tegemoetkoming van het Asbestfonds ten gunste van de slachtoffers van mestohelioom is volledig cumuleerbaar met elke andere uitkering die krachtens een Belgische of buitenlandse wetgeving wordt toegekend.
De tussenkomst van het Asbestfonds ten gunste van de slachtoffers van een ziekte bedoeld in of krachtens [1 artikel 118, 2�, 3�, [2 4�, 5� en 6�]2]1 maakt het voorwerp van een forfaitaire vermindering uitgedrukt in percentage van de tussenkomst van het Asbestfonds uit wanneer de slachtoffer van deze ziekte geniet van een schadeloosstelling, uitgezonderd deze die op de terugbetaling van gezondheidszorgen betrekking hebben, voor dezelfde aandoening krachtens :
- hetzij de wetten betreffende de schadeloosstelling voor beroepsziekten en de vergoeding van de schade die uit die ziekten voortvloeit, geco�rdineerd op 3 juni 1970 of van de wet van 3 juli 1967 betreffende de preventie van of de schadevergoeding voor arbeidsongevallen, voor ongevallen op de weg naar en van het werk en voor beroepsziekten in de overheidssector of van een gelijkaardige buitenlandse wetgeving;
- hetzij de vergoedingen wegens primaire arbeidsongeschiktheid of invaliditeit toegekend in het kader van de verplichte verzekering gezondheidszorgen en invaliditeit of in een gelijkaardige buitenlandse wetgeving;
- hetzij elke wetgeving of reglementering met betrekking tot afwezigheden wegens ziekte of invaliditeit van toepassing in de overheidssector;
- hetzij een schadevergoeding gestort in het kader van een gerechtelijke procedure of een dading door de onderneming verantwoordelijk voor de schade.
De Koning bepaalt de berekeningswijze van de in het tweede lid bedoelde forfaitaire vermindering.
----------
(1)<W 2019-05-05/07, art. 5, 035; Inwerkingtreding : 01-06-2019>
(2)<W 2022-06-14/14, art. 4, 043; Inwerkingtreding : 19-08-2022>
```

### programme-act-2006-12-27 p-f75d55c62e8e2b079e2777b1 (cited by lk-ef18e885-c99e-4bad-906d-94cae327b590)

```text
Art. 122. De tegemoetkoming van het Asbestfonds wordt niet in aanmerking genomen voor de bepaling van de inkomsten waarmee rekening wordt gehouden voor de toekenning van sociale prestaties afhankelijk van het inkomen van een begunstigde, zijn partner, samenwonende, huishouden of persoon ten laste.
Dat beginsel geldt inzonderheid voor :
1� de vergoeding voor primaire arbeidsongeschiktheid of voor invaliditeit, toegekend in het kader van de verplichte verzekering voor geneeskundige verzorging en uitkeringen;
2� de tegemoetkomingen voor personen met een handicap;
3� het leefloon;
4� de sociale bijstand;
5� de inkomensgarantie voor ouderen.
```

### programme-act-2006-12-27 p-dbbbe3624ac733f12718dfd1 (context by lk-ef18e885-c99e-4bad-906d-94cae327b590)

```text
Art. 123. Ingeval van overlijden van een gerechtigde op een in dit hoofdstuk voorziene uitkering, worden de vervallen en niet uitgekeerde termijnen uitbetaald overeenkomstig artikel 64bis van de wetten betreffende de preventie van beroepsziekten en de vergoeding van de schade die uit die ziekten voortvloeit, geco�rdineerd op 3 juni 1970.
Afdeling 5. - Geschillen en verjaring.
```

### programme-act-2006-12-27-gazette p-f22e114e9d0406cf288d5889 (cited by lk-26755c92-3bb8-470f-861c-748a218223a1)

```text
Art. 138. Dit hoofdstuk is van toepassing op :
- de gedetacheerde werknemers en op hun werkgevers;
- de gedetacheerde stagiairs en, in voorkomend geval, op de instellingen waar zij hun studies of hun beroepsopleiding volgen;
- de gedetacheerde zelfstandigen;
- de gedetacheerde zelfstandige stagiairs en, in voorkomend geval, op de instellingen waar zij hun studies of hun opleiding voor de toegang tot een vrij beroep volgen.
De Koning kan, in voorkomend geval, onder de voorwaarden die Hij bepaalt, en rekening houdend met de duur van hun prestaties in België of met de aard van hun activiteiten, categorieën van gedetacheerde werknemers en hun werkgevers en categorieën van gedetacheerde stagiairs evenals de instellingen waar zij hun studies of hun beroepsopleiding volgen, uitsluiten van de toepassing van dit hoofdstuk.
De Koning kan ook, in voorkomend geval, onder de voorwaarden die Hij bepaalt, en rekening houdend met de duur van hun prestaties in België of met de aard van hun activiteiten, categorieën van gedetacheerde zelfstandigen en categorieën van gedetacheerde zelfstandige stagiairs evenals de instellingen waar zij hun studies of hun beroepsopleiding volgen, uitsluiten van de toepassing van dit hoofdstuk.
Afdeling 2. - De voorafgaande
melding voor gedetacheerde werknemers
Onderafdeling 1. - De voorafgaande melding
```

### programme-act-2006-12-27-gazette p-eb69082d36445aea0e4ce2b4 (cited by lk-26755c92-3bb8-470f-861c-748a218223a1)

```text
Art. 139. Voorafgaandelijk aan de tewerkstelling van een werknemer gedetacheerd op het Belgische grondgebied moet zijn werkgever of een aangestelde of zijn lasthebber bij de Rijksdienst voor Sociale Zekerheid een elektronische melding doen, opgemaakt overeenkomstig artikel 140, volgens de modaliteiten bepaald door de Koning.
Voorafgaandelijk aan aanvang van zijn stage op het Belgische grondgebied, moet de gedetacheerde stagiair of de instelling waar hij zijn studies of beroepsopleiding volgt bij de Rijksdienst voor Sociale Zekerheid een elektronische melding doen, opgemaakt overeenkomstig artikel 140, volgens de modaliteiten bepaald door de Koning.
Wanneer de werkgever of een aangestelde of zijn lasthebber of de gedetacheerde stagiair of de instelling waar hij zijn studies of beroepsopleiding volgt, in de onmogelijkheid verkeren om deze melding via elektronische weg te doen, mogen zij deze zenden per fax of per brief aan de Rijksdienst voor Sociale Zekerheid volgens de modaliteiten bepaald door deze Rijksdienst.
Zodra de melding bedoeld in de vorige leden is uitgevoerd, ontvangt de aangever een ontvangstbewijs overeenkomstig artikel 3 van de wet van 24 februari 2003 betreffende de modernisering van het beheer van de sociale zekerheid en betreffende de elektronische communicatie tussen ondernemingen en de federale overheid. Indien de melding is gedaan per fax of per brief, levert de Rijksdienst voor Sociale Zekerheid een ontvangstmelding af per fax of per brief overeenkomstig een model dat hij vaststelt.
De Koning bepaalt binnen welke termijn een voorafgaande melding kan worden geannuleerd.
Indien de detachering langer duurt dan de initieel gemelde duur, moet de aangever, voorafgaand aan het einde van de gemelde duur, een nieuwe melding doen.
```

### programme-act-2006-12-27-gazette p-b258444eaa049fab798981bd (context by lk-26755c92-3bb8-470f-861c-748a218223a1)

```text
Art. 140. De Koning bepaalt de groepen gegevens die in de voorafgaande melding zoals bedoeld in artikel 139 moeten worden opgenomen.
De Rijksdienst voor Sociale Zekerheid bepaalt de inhoud van deze groepen gegevens.
Onderafdeling 2. - Verplichtingen
van de eindgebruikers of opdrachtgevers
```

### limosa-royal-decree-2007-03-20 p-b43b63788e420f6c6a4a32e6 (context by lk-26755c92-3bb8-470f-861c-748a218223a1)

```text
Art. 5.[1 Voor gedetacheerde werknemers of gedetacheerde zelfstandigen die regelmatig werkzaamheden uitoefenen op het grondgebied van België en één of meerdere andere landen kan de melding zoals voorzien in artikel 4 gedaan worden voor een periode van maximaal 12 maanden en kan deze telkens na afloop van deze periode verlengd worden voor een volgende periode van maximaal 12 maanden.
De bepalingen van dit artikel gelden evenwel niet voor activiteiten in de bouwsector of in de sector van de uitzendarbeid.
In de zin van dit besluit wordt verstaan onder regelmatig werkzaamheden uitoefenen op het grondgebied van België en één of meerdere andere landen : een activiteit die structureel in verschillende landen wordt uitgeoefend waarvan een substantieel deel in België, waardoor de betrokken persoon frequent korte periodes in België voor beroepsredenen aanwezig is.]1
----------
(1)<KB 2013-03-19/01, art. 2, 003; Inwerkingtreding : 01-07-2013>
```

### programme-act-2006-12-27-gazette p-b2a0d728185997bdc4c7849b (context by lk-26755c92-3bb8-470f-861c-748a218223a1)

```text
Art. 137. Voor de toepassing van dit hoofdstuk en zijn uitvoeringsbesluiten, wordt begrepen onder :
1° werknemers : de personen die tegen loon en onder het gezag van een andere persoon, arbeidsprestaties leveren;
2° gedetacheerde werknemers : de personen bedoeld in punt 1° die in België tijdelijk of gedeeltelijk een arbeidsprestatie leveren en die hetzij,
a) gewoonlijk werken op het grondgebied van een of meer andere landen dan België,
b) zijn aangeworven in een ander land dan België;
3° werkgevers : de natuurlijke of rechtspersonen die de in 2° bedoelde werknemers tewerkstellen;
4° stagiairs : personen die in het kader van een studieprogramma of een beroepsopleiding een verplichte of vrijwillige stage doorlopen om het diploma of getuigschrift te verwerven of om praktijkervaring op te doen;
5° gedetacheerde stagiairs : de personen geviseerd in punt 4° die in het kader van een buitenlands studieprogramma of een buitenlandse beroepsopleiding op het belgische grondgebied een stage of een deel van een stage verrichten;
6° instelling waar de stagiair zijn studie of zijn beroepsopleiding volgt : het bedrijf, de openbare of privé onderwijsinstelling of elke andere entiteit voor dewelke de stage wordt uitgeoefend;
7° zelfstandigen : alle natuurlijke personen die een beroepsbezigheid uitoefenen waarvoor zij niet door een arbeidsovereenkomst of door een statuut verbonden zijn;
8° gedetacheerde zelfstandigen :
a) de personen bedoeld in punt 7° die in België tijdelijk of gedeeltelijk een of meerdere zelfstandige activiteiten uitoefenen zonder er permanent te verblijven en die gewoonlijk werken op het grondgebied van een of meer andere landen dan België,
b) de personen die uit het buitenland komen en zich naar België begeven om er tijdelijk een zelfstandige beroepsactiviteit uit te oefenen of om er zich tijdelijk te vestigen als zelfstandige;
9° zelfstandige stagiairs : personen die in het kader van een studieprogramma of een opleiding voor de toegang tot een vrij beroep een verplichte of vrijwillige stage uitvoeren om het diploma, titel of getuigschrift te verwerven of om praktijkervaring op te doen;
10° gedetacheerde zelfstandige stagiairs : de personen geviseerd in punt 9° die in het kader van een buitenlands studieprogramma of een buitenlandse beroepsopleiding op het belgische grondgebied een stage of een deel van een stage verrichten;
11° instelling waar de zelfstandige stagiair zijn studie of zijn opleiding voor de toegang tot een vrij beroep volgt : het bedrijf, de openbare of privé onderwijsinstelling of elke andere entiteit voor dewelke de stage wordt uitgeoefend.
```

### programme-act-2006-12-27-gazette p-91cecdf207e737558c13908b (context by lk-26755c92-3bb8-470f-861c-748a218223a1)

```text
Art. 166. Artikel 3, eerste lid, van de wet van 8 augustus 1983 tot regeling van een Rijksregister van de natuurlijke personen, gewijzigd bij de wetten van 24 mei 1994 en 25 maart 2003, wordt aangevuld als volgt :
« 14° de verblijfstoestand voor de vreemdelingen bedoeld in artikel 2. »
```

### programme-act-2006-12-27-gazette p-e4ead5edf3c99c17471ce635 (cited by lk-26755c92-3bb8-470f-861c-748a218223a1)

```text
Art. 167. Dit hoofdstuk treedt in werking op 1 april 2007.
HOOFDSTUK IX. - Gezinbijslag
Afdeling 1. - Bevestiging van koninklijke besluiten
```

### programme-act-2006-12-27-gazette p-94b6434a273b23af757c5857 (context by lk-26755c92-3bb8-470f-861c-748a218223a1)

```text
Art. 168. Het koninklijk besluit van 20 juli 2006 tot verhoging van de leeftijdstoeslagen bedoeld in de artikelen 44 en 44bis van de samengeordende wetten betreffende de kinderbijslag voor loonarbeiders en het koninklijk besluit van 20 juli 2006 tot verhoging van de leeftijdsbijslagen bedoeld in de artikelen 44 en 44bis van de samengeordende wetten betreffende de kinderbijslag voor loonarbeiders, en tot wijziging van het koninklijk besluit van 25 oktober 1971 tot uitvoering van de wet van 20 juli 1971 tot instelling van gewaarborgde gezinsbijslag, worden bevestigd bij deze wet.
```

### programme-act-2006-12-27-gazette p-ad2369c3f0a4dabdb5fa3780 (context by lk-26755c92-3bb8-470f-861c-748a218223a1)

```text
Art. 164. De verklaringen van terbeschikkingstelling, bedoeld in artikel 8 van de wet van 2 maart 2002 tot omzetting van de richtlijn 96/71/EG van het Europees Parlement en de Raad van 16 december 1996 betreffende de terbeschikkingstelling van werknemers met het oog op het verrichten van diensten, en tot invoering van een vereenvoudigd stelsel betreffende het bijhouden van sociale documenten door ondernemingen die in België werknemers ter beschikking stellen, en in artikel 6ter van het koninklijk besluit nr 5 betreffende het bijhouden van sociale documenten, die opgestuurd zijn voor de datum van inwerkingtreding van de huidige wet aan het DG Toezicht sociale wetten van de FOD Werkgelegenheid, Arbeid en Sociaal Overleg, zullen verder effect sorteren tot de voorziene datum van de terbeschikkingstelling in België die aangegeven is in de verklaring van terbeschikkingstelling, met een maximale duur van zes maanden.
```

### programme-act-2006-12-27-gazette p-077993a5c057b8f6ea7d10a9 (cited by lk-26755c92-3bb8-470f-861c-748a218223a1)

```text
Art. 165. Indien de werkzaamheden op het Belgische grondgebied zoals bepaald in artikelen 139 en 153, reeds een aanvang genomen hebben vóór de inwerkingtreding van de huidige wet, verstrijkt de termijn voor het doen van de verplichte melding 6 maanden na de inwerkingtreding van dit hoofdstuk.
Afdeling 6. - Rijksregister van de natuurlijke personen
```

