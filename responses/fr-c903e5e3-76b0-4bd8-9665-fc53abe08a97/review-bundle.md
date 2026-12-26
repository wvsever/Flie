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
  "seconds": 13.2,
  "detail": "run by the remote factory executor at 3b7e8085dc1fc615ad708b37df197672408a19b6"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.2,
  "detail": "run by the remote factory executor at 3b7e8085dc1fc615ad708b37df197672408a19b6"
 }
]
```

## lk-1c2e9c51-8b40-4662-acee-8a8acbcbdd83

- inputSha256: `d8d99eaceba9d61ba98f2e36bd7151046551a454d432038aaa503272b6cab60e`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-a902922af71ad1e23f99c848 (context), eu-reach-regulation-1907-2006/p-773fac9bd20bf4bbeb911b74 (cited), eu-reach-regulation-1907-2006/p-e5eba2ac8f73340b35fe4a69 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-1c2e9c51-8b40-4662-acee-8a8acbcbdd83","kind":"obligation","title":"REACH Article 36(1) — information on authority request","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-773fac9bd20bf4bbeb911b74","quote":"Deze informatie wordt, onverminderd de titels II en VI, door de bedoelde fabrikant, importeur, downstreamgebruiker of distributeur op verzoek onverwijld verstrekt of beschikbaar gesteld aan een bevoegde instantie van de lidstaat waar hij is gevestigd of aan het Agentschap."}],"actor":{"text":"Manufacturer, importer, downstream user or distributor.","evidenceIds":["e1"]},"action":{"text":"Provide or make the required information available to the competent authority of the Member State of establishment or ECHA upon request.","evidenceIds":["e1"]},"conditions":[{"text":"Request for Article 36 information.","evidenceIds":["e1"]}],"timing":[{"text":"Without delay.","evidenceIds":["e1"]}],"limitations":["Subject to Titles II and VI; verify authority identity, scope of request and secure disclosure.","Draft reading of the archived Dutch consolidation of 22 June 2026. Verify authentic publication, amendments, effective period, scope and exceptions independently. Empty arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-52b26fdd-39d2-4c6d-bf07-7efd47ca45c3

- inputSha256: `1c5dbaf9e6c514d83581b6e117918864437a2c31d90e1cc84e1ad6a42e85dd03`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-2c07e7517fbd8b506c025bb2 (context), eu-reach-regulation-1907-2006/p-a3c7d6537782822f2fabb8b0 (cited), eu-reach-regulation-1907-2006/p-e5d0a9e4b11877d83c9fb178 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-52b26fdd-39d2-4c6d-bf07-7efd47ca45c3","kind":"exception","title":"REACH Article 31(4) — public sales and requested safety data sheets","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-a3c7d6537782822f2fabb8b0","quote":"Het veiligheidsinformatieblad dient niet te worden verstrekt voor aan het grote publiek aangeboden of verkochte gevaarlijke stoffen of mengsels die vergezeld gaan van voldoende informatie om gebruikers in staat te stellen de nodige maatregelen op het gebied van de bescherming van de gezondheid, de veiligheid en het milieu te nemen, tenzij een downstreamgebruiker of distributeur daarom vraagt."}],"actor":{"text":"Supplier of hazardous substances or mixtures offered or sold to the general public.","evidenceIds":["e1"]},"action":{"text":"May omit the safety data sheet in the stated public-sale circumstances.","evidenceIds":["e1"]},"conditions":[{"text":"Sufficient information accompanies the product to enable necessary health, safety and environmental protection measures.","evidenceIds":["e1"]}],"exceptions":[{"text":"A downstream user or distributor requests the sheet.","evidenceIds":["e1"]}],"limitations":["Do not generalise this exception to professional supplies; verify Articles 31(1) and 31(3).","Draft reading of the archived Dutch consolidation of 22 June 2026. Verify authentic publication, amendments, effective period, scope and exceptions independently. Empty arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-76ee7029-b10d-4b0e-99bf-51cf3716b11e

- inputSha256: `be7121ab444d733ff0817eb5bf226073d156947a0f2f4600fa779e7aeee9517c`
- dependencyDigests: `{"lk-03c3850a-79e4-437e-bb3d-23c42d7f0580": "78f7c1a4197ef56ece2dba82536b5189006e4ee02adb8d10833e60bacbaf1f77"}`
- passages: eu-reach-regulation-1907-2006/p-0f7cef38ac2831358a42b610 (context), eu-reach-regulation-1907-2006/p-f4427e67485e037aa0792851 (cited), eu-reach-regulation-1907-2006/p-b196152b124e0262551535e7 (cited), eu-reach-regulation-1907-2006/p-9230ea8aaa0ab57b0dd1e4da (cited), eu-reach-regulation-1907-2006/p-eed0b9c2e83f3cc98f37b5e9 (context), eu-reach-regulation-1907-2006/p-cbffb5f457b22c7c3009a9e7 (cited), eu-reach-regulation-1907-2006/p-b3cd4f746183c5f904dffe22 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-76ee7029-b10d-4b0e-99bf-51cf3716b11e","kind":"exception","title":"REACH Annex XVII entry 82, paragraph 5(b): until 23 April 2027 inclusive, PFAS alcohol-resistant firefighting foam in portable extinguishers may be placed on the market at 1 mg/l or more for the sum of all PFAS","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f4427e67485e037aa0792851","quote":"In afwijking van lid 1 mogen PFAS in een concentratie van 1 mg/l of meer voor de som van alle PFAS in de handel worden gebracht:"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f4427e67485e037aa0792851","quote":"tot en met 23 april 2027 in alcoholbestendig blusschuim in draagbare blustoestellen;"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-9230ea8aaa0ab57b0dd1e4da","quote":"a) “draagbaar blustoestel”: een blustoestel dat is ontworpen om handmatig te worden gedragen en bediend en waarvan het bedrijfsklare gewicht niet meer dan 20 kg bedraagt, overeenkomstig norm EN 3-7; een verrijdbaar blustoestel van maximaal 150 liter, overeenkomstig norm EN 1866; en een spuitbus voor blustoepassingen overeenkomstig norm EN 16856;"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f4427e67485e037aa0792851","quote":"In afwijking van lid 1 mogen PFAS in blusschuim worden gebruikt in een concentratie van 1 mg/l of meer voor de som van alle PFAS:"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-b196152b124e0262551535e7","quote":"tot en met 31 december 2030 in draagbare blustoestellen;"},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f4427e67485e037aa0792851","quote":"Mogen vanaf 23 oktober 2030 niet in de handel worden gebracht of worden gebruikt in blusschuim in een concentratie van1 mg/l of meer voor de som van alle PFAS."},{"id":"e7","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f4427e67485e037aa0792851","quote":"perfluoroctaansulfonzuur (PFOS), zouten daarvan en aanverwante verbindingen C8F17SO2X, perfluoroctaanzuur (PFOA), zouten daarvan en aanverwante verbindingen, en perfluorhexaansulfonzuur (PFHxS), zouten daarvan en aanverwante verbindingen, die in bijlage I bij Verordening (EU) 2019/1021 zijn opgenomen;"},{"id":"e8","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f4427e67485e037aa0792851","quote":"waarvoor een beperking geldt op grond van vermelding 68;"},{"id":"e9","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f4427e67485e037aa0792851","quote":"undecafluorhexaanzuur (PFHxA), zouten daarvan en aanverwante stoffen, voor toepassingen waarvoor een beperking geldt op grond van vermelding 79."},{"id":"e10","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f4427e67485e037aa0792851","quote":"Lid 1 is niet van toepassing op:"},{"id":"e11","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-cbffb5f457b22c7c3009a9e7","quote":"02006R1907 — NL — 22.06.2026 — 069.002"}],"actor":{"text":"Anyone who places PFAS in alcohol-resistant firefighting foam in portable extinguishers on the market","evidenceIds":["e1","e2"]},"action":{"text":"May, by derogation from paragraph 1 and until 23 April 2027 inclusive, place PFAS on the market in a concentration of 1 mg/l or more for the sum of all PFAS in alcohol-resistant firefighting foam in portable extinguishers.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Portable fire extinguisher: an extinguisher designed to be carried and operated by hand with a working mass of no more than 20 kg (EN 3-7), a wheeled extinguisher of up to 150 litres (EN 1866), or an aerosol dispenser for fire extinguishing (EN 16856) (paragraph 11(a)).","evidenceIds":["e3"]},{"text":"The derogation covers placing on the market only. Use of portable extinguishers has its own derogation in paragraph 6(b) (lk-5596f916-b0d7-4e74-a871-537807035b73).","evidenceIds":["e1","e4","e5"]},{"text":"Paragraph 5 derogates only from paragraph 1 of entry 82. Paragraph 1 does not cover PFOS, PFOA and PFHxS with their salts and related compounds listed in Annex I to Regulation (EU) 2019/1021, C9-C14 PFCAs restricted under entry 68, and PFHxA with its salts and related substances for uses restricted under entry 79 (paragraph 2). For those substances the other rules decide, so this derogation is no permission for foam that contains them.","evidenceIds":["e1","e10","e7","e8","e9"]}],"timing":[{"text":"Until 23 April 2027 inclusive.","evidenceIds":["e2"]},{"text":"The prohibition of paragraph 1, from which this derogates, starts on 23 October 2030.","evidenceIds":["e6"]}],"quantities":[{"text":"1 mg/l or more for the sum of all PFAS.","evidenceIds":["e1"]}],"limitations":["UNKNOWN: the legal effect of a derogation that ends before 23 October 2030. The general prohibition in paragraph 1 starts only on that date, while this derogation ends on 23 April 2027. Read literally, paragraph 1 does not yet prohibit the activity in between; read by the purpose of a dated derogation, the activity would already have to stop at the end date. The archived text does not settle this. Do not infer from the date of 23 October 2030 that the activity is still permitted after the earlier end date.","\"Alcohol-resistant\" is not defined in the archived paragraph 11. For other foam in portable extinguishers the term in point (a) ended on 23 October 2026: lk-c4113cdd-27a2-46a5-bcfd-9057f5a90a69.","Split on 25 December 2026 from lk-2e436e67-e4bb-489c-a2c0-205d97b60746, which joined points (a) and (b) with different end dates.","Read in the archived Dutch consolidation of Regulation (EC) No 1907/2006 only; the English wording is a translation. The authentic text and the recitals of Regulation (EU) 2025/1988, which introduced the entry, are not archived. Belgian provisions were not checked.","LR7 improvement 2026-12-25: the limit of the derogation (paragraph 2) and a start date \"at the latest\" are added.","Research proposition, not an executable rule. Empty claim lists do not establish that no other condition or exception exists."],"relationships":[{"type":"SPLIT_FROM","target":"lk-2e436e67-e4bb-489c-a2c0-205d97b60746","evidenceIds":["e1","e2"],"note":"Paragraph 5(b) only."},{"type":"EXCEPTION_TO","target":"lk-03c3850a-79e4-437e-bb3d-23c42d7f0580","evidenceIds":["e1"],"note":"Paragraph 5 derogates from the prohibition in paragraph 1."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-06-22","evidenceIds":["e11","e1","e2"],"note":"Paragraph 5 stood in entry 82 in this wording at the latest on the date of the archived EUR-Lex consolidation, 22 June 2026. It was introduced by Regulation (EU) 2025/1988, published on 3 October 2025, whose start clause is not archived, so it very probably applied earlier. The date says nothing about the effect of the derogation before the ban of paragraph 1 starts (see limitations)."},"applicationUntil":{"status":"KNOWN","value":"2027-04-24","evidenceIds":["e2"],"note":"Exclusive: the text says 'tot en met', so 23 April 2027 is the last day."},"verifiedOn":"2026-12-25"}}
```

## lk-8f7e14cd-3a4b-4dcf-ace9-3db5c8115c44

- inputSha256: `3f7470f4c80b573fe8fb9e32cfd265f45da0383df69cca9d919f5114642a84f5`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-2c07e7517fbd8b506c025bb2 (cited), eu-reach-regulation-1907-2006/p-a3c7d6537782822f2fabb8b0 (cited), eu-reach-regulation-1907-2006/p-e5d0a9e4b11877d83c9fb178 (context), eu-reach-regulation-1907-2006/p-24609967f83c1cfcca4b56ac (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8f7e14cd-3a4b-4dcf-ace9-3db5c8115c44","kind":"obligation","title":"REACH Article 31(3)(c) — requested safety sheet for mixture with occupational exposure limit substance","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-a3c7d6537782822f2fabb8b0","quote":"een stof bevat waarvoor in de Gemeenschap grenzen voor de blootstelling op het werk zijn."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2c07e7517fbd8b506c025bb2","quote":"De leverancier verstrekt de afnemer op diens verzoek een overeenkomstig bijlage II opgesteld veiligheidsinformatieblad wanneer een mengsel overeenkomstig de titels I en II van Verordening (EG) nr. 1272/2008 niet aan de criteria voor indeling als gevaarlijk voldoet, maar:"}],"actor":{"text":"Supplier of a mixture not classified as hazardous within Article 31(3).","evidenceIds":["e1","e2"]},"action":{"text":"Provide an Annex II safety data sheet on the recipient's request if the mixture contains a substance with a Community occupational exposure limit.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Recipient requests the sheet; mixture contains a substance with a Community occupational exposure limit; mixture meets Article 31(3) introductory conditions.","evidenceIds":["e1","e2"]}],"limitations":["The introductory conditions and request are in Article 31(3), preceding passage; check applicable exposure limits and the full paragraph. Other triggers in points (a) and (b) are separate.","Draft reading of the archived Dutch consolidation of 22 June 2026. Verify authentic publication, amendments, effective period, scope and exceptions independently. Empty arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-bcace21f-f640-44e8-a436-4418fcfca9f9

- inputSha256: `c0986db1bd2e6f9b7bd6850595acb283f9615315eaab85255426995c93d808fd`
- dependencyDigests: `{}`
- passages: fluvius-gas-connection-guide-medium-pressure-2021/p-964c236adec58a5ef1dba4c5 (context), fluvius-gas-connection-guide-medium-pressure-2021/p-1c4955e3ef6e7e84de4cab76 (cited), fluvius-gas-connection-guide-medium-pressure-2021/p-8962e07350a19b7e0356da77 (cited), fluvius-gas-connection-guide-medium-pressure-2021/p-881079ad040000010d8aeb2a (cited), fluvius-gas-connection-guide-medium-pressure-2021/p-7632ae0e070b029488ffa23e (cited), fluvius-gas-connection-guide-medium-pressure-2021/p-d5c19e3b512669ec3a8a5269 (context), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-90725dad6a3871a9e893b0e3 (context), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-b13646de338eab8b82ed33c6 (cited), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-6b757d4846db502ea0116646 (context), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-aac9b92b494f580bde582114 (context), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-c518a591c8b56810a9595ca2 (cited), flemish-natural-gas-distribution-safety-decree-2026-05-29/p-a20f3de007063811cddb9c42 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bcace21f-f640-44e8-a436-4418fcfca9f9","kind":"obligation","title":"Fluvius medium-pressure gas connection guide (version 14-01-21, operator rule, not law): conformity of the interior installation is shown on the completed 'Getuigschrift aan de distributienetbeheerder' ('Blauwe vlam'), filled in by a Cerga installer or, for another installer, accompanied by a positive report of an accredited inspection body; the documents stay on site and are handed over at commissioning","jurisdiction":"BE-VLG","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46"],"evidence":[{"id":"e1","sourceId":"fluvius-gas-connection-guide-medium-pressure-2021","passageId":"p-1c4955e3ef6e7e84de4cab76","quote":"Wanneer je binneninstallatie is geplaatst, moet worden nagegaan of voldaan is aan de norm"},{"id":"e2","sourceId":"fluvius-gas-connection-guide-medium-pressure-2021","passageId":"p-1c4955e3ef6e7e84de4cab76","quote":"distributienetbeheerder” (document “Blauwe vlam”) en dat kan op twee manieren:"},{"id":"e3","sourceId":"fluvius-gas-connection-guide-medium-pressure-2021","passageId":"p-1c4955e3ef6e7e84de4cab76","quote":"Werd je binneninstallatie geplaatst door een Cerga installateur, dan duidt hij dit aan en vult"},{"id":"e4","sourceId":"fluvius-gas-connection-guide-medium-pressure-2021","passageId":"p-1c4955e3ef6e7e84de4cab76","quote":"hij het document volledig in."},{"id":"e5","sourceId":"fluvius-gas-connection-guide-medium-pressure-2021","passageId":"p-1c4955e3ef6e7e84de4cab76","quote":"Werd je binneninstallatie geplaatst door een niet-Cerga installateur, duid dit aan en laat de"},{"id":"e6","sourceId":"fluvius-gas-connection-guide-medium-pressure-2021","passageId":"p-1c4955e3ef6e7e84de4cab76","quote":"installatie keuren door een geaccrediteerd keuringsorganisme."},{"id":"e7","sourceId":"fluvius-gas-connection-guide-medium-pressure-2021","passageId":"p-1c4955e3ef6e7e84de4cab76","quote":"“Blauwe vlam” aan de netbeheerder te worden overhandigd."},{"id":"e8","sourceId":"fluvius-gas-connection-guide-medium-pressure-2021","passageId":"p-8962e07350a19b7e0356da77","quote":"Stuur deze documenten nooit op, maar laat ze ter plaatse en overhandig ze"},{"id":"e9","sourceId":"fluvius-gas-connection-guide-medium-pressure-2021","passageId":"p-881079ad040000010d8aeb2a","quote":"moment van indienststellingdeel 1 van het originele getuigschrift opgevraagd."},{"id":"e10","sourceId":"fluvius-gas-connection-guide-medium-pressure-2021","passageId":"p-7632ae0e070b029488ffa23e","quote":"het moment van indienststelling het controleverslag van een"},{"id":"e11","sourceId":"fluvius-gas-connection-guide-medium-pressure-2021","passageId":"p-7632ae0e070b029488ffa23e","quote":"geaccrediteerd keuringsorganisme opgevraagd."},{"id":"e12","sourceId":"fluvius-gas-connection-guide-medium-pressure-2021","passageId":"p-1c4955e3ef6e7e84de4cab76","quote":"dan krijg je een positief keuringsverslag. Het keuringsverslag dient samen met het document"},{"id":"e13","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-b13646de338eab8b82ed33c6","quote":"Voor de ingebruikname van een geheel of gedeeltelijk nieuwe binneninstallatie legt de distributienetgebruiker een conformiteitsattest voor aan de distributienetbeheerder waaruit blijkt dat de installatie beantwoordt aan de voorschriften van de overeenstemmende geldende NBN-normen."},{"id":"e14","sourceId":"flemish-natural-gas-distribution-safety-decree-2026-05-29","passageId":"p-c518a591c8b56810a9595ca2","quote":"Inwerkingtreding : 26 juli 2026"}],"actor":{"text":"The customer, its installer (Cerga or not) and, where needed, an accredited inspection body.","evidenceIds":["e3","e5","e6"]},"action":{"text":"Show that the interior installation meets NBN D51-003 or NBN D51-004 by the completed certificate to the distribution network operator (\"Blauwe vlam\").","evidenceIds":["e1","e2"]},"conditions":[{"text":"Cerga installer: the installer ticks this and fills in the document completely.","evidenceIds":["e3","e4"]},{"text":"Other installer: tick this and have the installation inspected by an accredited inspection body; if it conforms the customer gets a positive inspection report, which is handed to the network operator together with the \"Blauwe vlam\" document.","evidenceIds":["e5","e6","e7","e12"]},{"text":"Separately from the guide, Flemish law requires the certificate: before a wholly or partly new interior installation is put into use, the distribution network user submits to the network operator a conformity certificate showing that the installation meets the applicable NBN standards (Flemish government decree of 29 May 2026, art. 72, in force 26 July 2026).","evidenceIds":["e13","e14"]}],"timing":[{"text":"The documents are never sent in; they stay on site and are handed over when the Fluvius employee asks.","evidenceIds":["e8"]},{"text":"At commissioning Fluvius asks for part 1 of the original certificate (Cerga installer) or the accredited body's inspection report (other installer).","evidenceIds":["e9","e10","e11"]}],"limitations":["Research package rq-8f3ebb94ceacbb5905cee4e1c3086cb2 (batch P1-120).","Source: Fluvius connection guide for high and very high capacity gas installations on the medium-pressure network, version 14-01-21 (fluvius-gas-connection-guide-medium-pressure-2021, archived PDF, TECHNICAL_SPEC). It is a network operator's customer guide, not legislation: its 'you' is the customer and the installer under the operator's offer and its general conditions, which were not read. Whether this version is still the one Fluvius uses on 9 December 2026 was not verified. It applies only to connections on the Fluvius network in Flanders.","Since 26 July 2026 the certificate has a legal basis apart from the guide: art. 72 of the Flemish government decree of 29 May 2026 (saved as flemish-natural-gas-distribution-safety-decree-2026-05-29, read on the second reading of 10 December 2026) makes the distribution network user submit a conformity certificate against the applicable NBN standards to the network operator before a wholly or partly new interior installation is put into use, and its art. 77 repeals the royal decree of 28 June 1971. The guide predates that decree; its Cerga and inspection-body route is the operator's practice, not the decree's wording. The NBN standards named are paid standards and were not read.","Passage p-8962e07350a19b7e0356da77 lies outside the assigned package and is cited as context. The extraction joins some words (\"indienststellingdeel\"); the quotation keeps them as extracted.","For Flie: at most an office checklist item on a Flemish gas-connection job, sourced to the guide as an operator rule, never presented as a legal duty, a compliance result or a block on a worker.","The statutory certificate duty of art. 72 is stated in lk-c9fd8c4d-96a9-4839-bd58-6a246e793643.","LR5 improvement 2026-12-26: the separate record on art. 72 named.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."]}
```

## lk-c4113cdd-27a2-46a5-bcfd-9057f5a90a69

- inputSha256: `38264db7c3bcda3f12ac0a9c98feebddaa410a22c262ee194993388fb4d8ef4b`
- dependencyDigests: `{"lk-03c3850a-79e4-437e-bb3d-23c42d7f0580": "78f7c1a4197ef56ece2dba82536b5189006e4ee02adb8d10833e60bacbaf1f77"}`
- passages: eu-reach-regulation-1907-2006/p-0f7cef38ac2831358a42b610 (context), eu-reach-regulation-1907-2006/p-f4427e67485e037aa0792851 (cited), eu-reach-regulation-1907-2006/p-b196152b124e0262551535e7 (cited), eu-reach-regulation-1907-2006/p-9230ea8aaa0ab57b0dd1e4da (cited), eu-reach-regulation-1907-2006/p-eed0b9c2e83f3cc98f37b5e9 (context), eu-reach-regulation-1907-2006/p-cbffb5f457b22c7c3009a9e7 (cited), eu-reach-regulation-1907-2006/p-b3cd4f746183c5f904dffe22 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c4113cdd-27a2-46a5-bcfd-9057f5a90a69","kind":"exception","title":"REACH Annex XVII entry 82, paragraph 5(a), ended on 23 October 2026: derogation under which PFAS firefighting foam in portable extinguishers could be placed on the market at 1 mg/l or more for the sum of all PFAS","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f4427e67485e037aa0792851","quote":"In afwijking van lid 1 mogen PFAS in een concentratie van 1 mg/l of meer voor de som van alle PFAS in de handel worden gebracht:"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f4427e67485e037aa0792851","quote":"tot en met 23 oktober 2026 in blusschuim in draagbare blustoestellen;"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-9230ea8aaa0ab57b0dd1e4da","quote":"a) “draagbaar blustoestel”: een blustoestel dat is ontworpen om handmatig te worden gedragen en bediend en waarvan het bedrijfsklare gewicht niet meer dan 20 kg bedraagt, overeenkomstig norm EN 3-7; een verrijdbaar blustoestel van maximaal 150 liter, overeenkomstig norm EN 1866; en een spuitbus voor blustoepassingen overeenkomstig norm EN 16856;"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f4427e67485e037aa0792851","quote":"In afwijking van lid 1 mogen PFAS in blusschuim worden gebruikt in een concentratie van 1 mg/l of meer voor de som van alle PFAS:"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-b196152b124e0262551535e7","quote":"tot en met 31 december 2030 in draagbare blustoestellen;"},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f4427e67485e037aa0792851","quote":"Mogen vanaf 23 oktober 2030 niet in de handel worden gebracht of worden gebruikt in blusschuim in een concentratie van1 mg/l of meer voor de som van alle PFAS."},{"id":"e7","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f4427e67485e037aa0792851","quote":"perfluoroctaansulfonzuur (PFOS), zouten daarvan en aanverwante verbindingen C8F17SO2X, perfluoroctaanzuur (PFOA), zouten daarvan en aanverwante verbindingen, en perfluorhexaansulfonzuur (PFHxS), zouten daarvan en aanverwante verbindingen, die in bijlage I bij Verordening (EU) 2019/1021 zijn opgenomen;"},{"id":"e8","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f4427e67485e037aa0792851","quote":"waarvoor een beperking geldt op grond van vermelding 68;"},{"id":"e9","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f4427e67485e037aa0792851","quote":"undecafluorhexaanzuur (PFHxA), zouten daarvan en aanverwante stoffen, voor toepassingen waarvoor een beperking geldt op grond van vermelding 79."},{"id":"e10","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f4427e67485e037aa0792851","quote":"Lid 1 is niet van toepassing op:"},{"id":"e11","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-cbffb5f457b22c7c3009a9e7","quote":"02006R1907 — NL — 22.06.2026 — 069.002"}],"actor":{"text":"Anyone who placed PFAS in firefighting foam in portable extinguishers on the market","evidenceIds":["e1","e2"]},"action":{"text":"Could, by derogation from paragraph 1 and until 23 October 2026 inclusive, place PFAS on the market in a concentration of 1 mg/l or more for the sum of all PFAS in firefighting foam in portable extinguishers.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Portable fire extinguisher: an extinguisher designed to be carried and operated by hand with a working mass of no more than 20 kg (EN 3-7), a wheeled extinguisher of up to 150 litres (EN 1866), or an aerosol dispenser for fire extinguishing (EN 16856) (paragraph 11(a)).","evidenceIds":["e3"]},{"text":"The derogation covered placing on the market only. Use of portable extinguishers has its own derogation in paragraph 6(b) (lk-5596f916-b0d7-4e74-a871-537807035b73).","evidenceIds":["e1","e4","e5"]},{"text":"Paragraph 5 derogated only from paragraph 1 of entry 82. Paragraph 1 does not cover PFOS, PFOA and PFHxS with their salts and related compounds listed in Annex I to Regulation (EU) 2019/1021, C9-C14 PFCAs restricted under entry 68, and PFHxA with its salts and related substances for uses restricted under entry 79 (paragraph 2). For those substances the other rules decide, so this derogation is no permission for foam that contains them.","evidenceIds":["e1","e10","e7","e8","e9"]}],"timing":[{"text":"Until 23 October 2026 inclusive.","evidenceIds":["e2"]},{"text":"The prohibition of paragraph 1, from which this derogates, starts on 23 October 2030.","evidenceIds":["e6"]}],"quantities":[{"text":"1 mg/l or more for the sum of all PFAS.","evidenceIds":["e1"]}],"limitations":["UNKNOWN: the legal effect of a derogation that ends before 23 October 2030. The general prohibition in paragraph 1 starts only on that date, while this derogation ended on 23 October 2026. Read literally, paragraph 1 does not yet prohibit the activity in between; read by the purpose of a dated derogation, the activity would already have to stop at the end date. The archived text does not settle this. Do not infer from the date of 23 October 2030 that the activity is still permitted after the earlier end date.","Alcohol-resistant foam has a longer term in point (b): lk-76ee7029-b10d-4b0e-99bf-51cf3716b11e. \"Alcohol-resistant\" is not defined in the archived paragraph 11.","Split on 25 December 2026 from lk-2e436e67-e4bb-489c-a2c0-205d97b60746, which joined points (a) and (b) with different end dates.","Read in the archived Dutch consolidation of Regulation (EC) No 1907/2006 only; the English wording is a translation. The authentic text and the recitals of Regulation (EU) 2025/1988, which introduced the entry, are not archived. Belgian provisions were not checked.","LR7 improvement 2026-12-25: the limit of the derogation (paragraph 2) and a start date \"at the latest\" are added.","Research proposition, not an executable rule. Empty claim lists do not establish that no other condition or exception exists."],"relationships":[{"type":"SPLIT_FROM","target":"lk-2e436e67-e4bb-489c-a2c0-205d97b60746","evidenceIds":["e1","e2"],"note":"Paragraph 5(a) only."},{"type":"EXCEPTION_TO","target":"lk-03c3850a-79e4-437e-bb3d-23c42d7f0580","evidenceIds":["e1"],"note":"Paragraph 5 derogates from the prohibition in paragraph 1."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-06-22","evidenceIds":["e11","e1","e2"],"note":"Paragraph 5 stood in entry 82 in this wording at the latest on the date of the archived EUR-Lex consolidation, 22 June 2026. It was introduced by Regulation (EU) 2025/1988, published on 3 October 2025, whose start clause is not archived, so it very probably applied earlier. The date says nothing about the effect of the derogation before the ban of paragraph 1 starts (see limitations)."},"applicationUntil":{"status":"KNOWN","value":"2026-10-24","evidenceIds":["e2"],"note":"Exclusive: the text says 'tot en met', so 23 October 2026 is the last day."},"verifiedOn":"2026-12-25"}}
```

## lk-c6c22eb9-47c0-476f-b2d2-3e11f1366771

- inputSha256: `ea2ccfebddf4af5fa6bb17b49b5d3a2593f63af0f3e3d65f240e1e3d7fc4bdaf`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-305-2011/p-7525164ddf25a8189a7df9b1 (cited), eu-construction-products-regulation-305-2011/p-82682cb35a04b6fa866b93c5 (cited), eu-construction-products-regulation-305-2011/p-fcba70975d1bbe4067e5d859 (context), eu-construction-products-regulation-2024-3110/p-b00b697c73e5c88ab1c28501 (cited), eu-construction-products-regulation-2024-3110/p-a0e7fd422e46bd34110ee851 (cited), eu-construction-products-regulation-2024-3110/p-d092721a41fab0b38bc03787 (cited), eu-construction-products-regulation-305-2011/p-f75f403bf8766fdac31b6d2a (context), eu-32026d0284-nl-original/p-4caf5d6600b0e7fe0009b0bb (cited), eu-32026d0284-nl-original/p-7bab6a0adf3ffd3dd9588eeb (context), eu-32026d0284-nl-original/p-0bbd34437fd40b6eaf4159d9 (context), eu-32026d0284-nl-original/p-75c638d60c421fae3afddfe9 (cited), eu-32026d0284-nl-original/p-b48186828c2f845fabb0e62a (cited), eu-32026d0284-nl-original/p-d8c1b14ed5c0312d77b8fdb6 (cited), eu-32026d0284-nl-original/p-9ac1d4dbf47abcc1e3ac5dcf (cited), eu-construction-products-regulation-2024-3110/p-9e93fdff5ab50b23d24ec7d7 (context), eu-construction-products-regulation-2024-3110/p-a15a9059c4e1af7f0f0083fe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c6c22eb9-47c0-476f-b2d2-3e11f1366771","kind":"obligation","title":"Regulation 305/2011, Article 17(5): from the end of the coexistence period the harmonised standard is the only means of drawing up a declaration of performance for a product it covers (legacy products only)","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-82682cb35a04b6fa866b93c5","quote":"Onverminderd de artikelen 36 tot en met 38, is vanaf de einddatum van de co-existentieperiode de geharmoniseerde norm de enige wijze voor het opstellen van een prestatieverklaring voor een bouwproduct dat onder deze norm valt."},{"id":"e2","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Artikel 2, de artikelen 4 tot en met 9, de artikelen 11 tot en met 18, de artikelen 27 en 28, de artikelen 36 tot en met 40, de artikelen 47 tot en met 49, de artikelen 52 en 53, artikel 55, en de artikelen 60 tot en met 64 van Verordening (EU) nr. 305/2011 zijn alleen van toepassing op producten die onder de in lid 3 van dit artikel bedoelde normen vallen of op producten die onder de in lid 4 van dit artikel bedoelde Europese beoordelingsdocumenten vallen."},{"id":"e3","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Geharmoniseerde normen waarvan de referentienummers zijn opgenomen in de overeenkomstig artikel 17, lid 5, van Verordening (EU) nr. 305/2011 bekendgemaakte lijst en die op 8 januari 2026 van kracht zijn, blijven uit hoofde van Verordening (EU) nr. 305/2011 geldig totdat ze door de Commissie of anderszins worden ingetrokken."},{"id":"e4","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-7525164ddf25a8189a7df9b1","quote":"Voor elke geharmoniseerde norm in de lijst wordt het volgende vermeld:"},{"id":"e5","sourceId":"eu-construction-products-regulation-305-2011","passageId":"p-82682cb35a04b6fa866b93c5","quote":"einddatum van de co-existentieperiode."},{"id":"e6","sourceId":"eu-32026d0284-nl-original","passageId":"p-4caf5d6600b0e7fe0009b0bb","quote":"9.2.2026"},{"id":"e7","sourceId":"eu-32026d0284-nl-original","passageId":"p-75c638d60c421fae3afddfe9","quote":"Bijlage I bij Uitvoeringsbesluit (EU) 2019/451 wordt gewijzigd overeenkomstig de bijlage bij dit besluit."},{"id":"e8","sourceId":"eu-32026d0284-nl-original","passageId":"p-b48186828c2f845fabb0e62a","quote":"Dit besluit treedt in werking op de dag van de bekendmaking ervan in het Publicatieblad van de Europese Unie."},{"id":"e9","sourceId":"eu-32026d0284-nl-original","passageId":"p-d8c1b14ed5c0312d77b8fdb6","quote":"“13.\nEN 1-2:2025\nHuishoudelijke branders op vloeibare brandstof — Deel 2: Met olie gestookte ovens met verdampingsbranders en schoorsteenaansluiting\nEN 1:1998\nMet olie gestookte kachels met verdampingsbranders en schoorsteenaansluiting\nEN 1:1998/A1:2007\n9.2.2026\n9.2.2027"},{"id":"e10","sourceId":"eu-32026d0284-nl-original","passageId":"p-9ac1d4dbf47abcc1e3ac5dcf","quote":"17.\nEN 17235:2024\nVaste verankeringsvoorzieningen en veiligheidshaken\n9.2.2026\n9.8.2027”"},{"id":"e11","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-b00b697c73e5c88ab1c28501","quote":"Verordening (EU) nr. 305/2011 wordt ingetrokken met ingang van 8 januari 2026, met uitzondering van artikel 2, de artikelen 4 tot en met 9, de artikelen 11 tot en met 18, de artikelen 27 en 28, de artikelen 36 tot en met 40, de artikelen 47 tot en met 49, de artikelen 52 en 53, artikel 55, en de artikelen 60 tot en met 64 van die verordening en de bijlagen III en V daarbij, die worden ingetrokken met ingang van 8 januari 2040."},{"id":"e12","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-d092721a41fab0b38bc03787","quote":"Zij is van toepassing met ingang van 8 januari 2026, met uitzondering van de artikelen 1 tot en met artikel 4, artikel 5, leden 1 tot en met 7, artikel 7, lid 1, artikel 9, artikel 10, artikel 12, lid 1, eerste alinea, artikel 16, lid 3, artikel 37, lid 4, artikel 63, artikel 89 en artikel 90, en bijlagen I, II, III, IV, VII, IX en X daarbij, die van toepassing zijn met ingang van 7 januari 2025, en artikel 92, dat van toepassing is met ingang van 8 januari 2027."}],"actor":{"text":"Manufacturer drawing up a declaration of performance for a construction product covered by the harmonised standard","evidenceIds":["e1"]},"action":{"text":"Must use the harmonised standard: from the end date of its coexistence period it is the only means of drawing up a declaration of performance for a product covered by it.","evidenceIds":["e1"]},"conditions":[{"text":"The product is covered by the harmonised standard.","evidenceIds":["e1"]},{"text":"The product is covered by a harmonised standard whose reference is in the list published under Article 17(5) of Regulation (EU) No 305/2011 and that was in force on 8 January 2026, as long as that standard has not been withdrawn. The articles of Regulation 305/2011 that remain, including Article 17, no longer apply to products outside the legacy regime of Regulation (EU) 2024/3110, Article 95(3), (4) and (8).","evidenceIds":["e2","e3"]}],"exceptions":[{"text":"The rule is without prejudice to Articles 36 to 38: use of appropriate technical documentation, simplified procedures for micro-enterprises and other simplified procedures. Their own conditions are not worked out here.","evidenceIds":["e1"]}],"timing":[{"text":"From the end date of the coexistence period, which the Commission publishes for each standard in the list in the Official Journal (Article 17(5)(c)).","evidenceIds":["e1","e4","e5"]},{"text":"Example of published dates: Implementing Decision (EU) 2026/284, in force on the day of its publication (9 February 2026), added EN 1-2:2025 with a coexistence period from 9 February 2026 to 9 February 2027 and EN 17235:2024 (permanent anchor devices and safety hooks) with a period from 9 February 2026 to 9 August 2027.","evidenceIds":["e6","e7","e8","e9","e10"]},{"text":"Article 17 is among the provisions of Regulation (EU) No 305/2011 that were kept when the rest was repealed from 8 January 2026; it is repealed from 8 January 2040, so 7 January 2040 is the last day on which it applies (Regulation (EU) 2024/3110, Article 94).","evidenceIds":["e11"]}],"limitations":["UNKNOWN: which products are still in the legacy regime. The Article 17(5) list is only partly archived: Implementing Decision (EU) 2019/451 as published (annex entries 1 to 6 and Annex II) and Implementing Decision (EU) 2026/284 (entries 13 to 17). The main list (OJ C 92 of 9 March 2018, p. 139) and entries 7 to 12 are not archived.","Implementing Decision (EU) 2026/284 added entries 13 to 17 to the Article 17(5) list with effect from 9 February 2026, after the date of 8 January 2026 in Article 95(3). The archived texts do not say how products covered only by those later entries fit the wording of Article 95(3) and (8): UNKNOWN.","For products governed by Regulation (EU) 2024/3110 that Regulation has its own rules, which are not covered here. When they start to apply to a product family depends on implementing acts (Article 95(9)); that was not established for any family.","The start and end dates differ per standard. They must be read in the Article 17(5) list; only the entries named above are archived. In the archived Dutch text of Decision 2019/451 several dates are unfilled placeholders (\"xx.yy.2019\").","During the coexistence period the harmonised standard may be used but is not yet the only means: see lk-86b9c0c1-beec-4bcb-b2bb-c456aef122e1.","Regulation 305/2011 was read in the archived Dutch consolidation dated 29 May 2026, which has no legal force of its own; the English wording is a translation.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-c86f2a19-e4b7-4a2d-9f31-c1b8d7a20001","evidenceIds":["e1"],"note":"Exclusive method from the end of the coexistence period, split from the composite record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-08","evidenceIds":["e11","e2","e12"],"note":"Start of the present scope, legacy products only: Article 95(8) of Regulation (EU) 2024/3110, which applies from 8 January 2026 because Article 96 does not list Article 95 among the exceptions. The rule itself is older; its first start date is not in the archived texts. For each standard the rule starts on the end date of its coexistence period (see timing)."},"applicationUntil":{"status":"KNOWN","value":"2040-01-08","evidenceIds":["e11","e3"],"note":"Exclusive: 7 January 2040 is the last day. For a product it can end earlier, when the harmonised standard is withdrawn (Article 95(3))."},"repeal":{"status":"KNOWN","value":"2040-01-08","evidenceIds":["e11"],"note":"Article 94 of Regulation (EU) 2024/3110."},"verifiedOn":"2026-12-25"}}
```

## lk-e69b5b28-7c94-4d96-b9e5-4fd963ef5027

- inputSha256: `7362849675e949d47f7186da86cb9ba3df76bdaeb02b9d32d7a66f537378d461`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-7087a1f822f460abb6f42631 (context), eu-clp-regulation-1272-2008/p-a0b3355eee7dfeec6b5a7846 (cited), eu-clp-regulation-1272-2008/p-b61c16bc80b24b5b2bcc4854 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e69b5b28-7c94-4d96-b9e5-4fd963ef5027","kind":"reference","title":"CLP Annex IV: P314 medical advice precaution","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-a0b3355eee7dfeec6b5a7846","quote":"Bij onwel voelen een arts raadplegen."}],"actor":{"text":"Safety professional recording supplier precautionary statements.","evidenceIds":["e1"]},"action":{"text":"Preserve applicable P314 advice for relevant repeated-exposure target organ hazards.","evidenceIds":["e1"]},"limitations":["Not a diagnosis or substitute for emergency medical advice.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-e8267430-b738-4d73-8885-4a9ba23be7f3

- inputSha256: `28d57fcae64eb90a4a3a14a74db024ba5ed43ff1c992fd70505978a640d67607`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-61cd2a31e9b52b3136954791 (context), eu-clp-regulation-1272-2008/p-d96e06a8aeaa6bdf07a449d1 (cited), eu-clp-regulation-1272-2008/p-6cae4502e68066d33c1d5a58 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e8267430-b738-4d73-8885-4a9ba23be7f3","kind":"obligation","title":"CLP Article 4(4): hazardous product labelling and packaging","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d96e06a8aeaa6bdf07a449d1","quote":"Indien een stof of mengsel als gevaarlijk is ingedeeld, zorgen de leveranciers ervoor dat die stof of dat mengsel geëtiketteerd en verpakt wordt overeenkomstig de titels III en IV voordat zij het in de handel brengen."}],"actor":{"text":"Suppliers.","evidenceIds":["e1"]},"action":{"text":"Ensure hazardous substance or mixture is labelled and packaged under Titles III and IV.","evidenceIds":["e1"]},"conditions":[{"text":"Classified as hazardous.","evidenceIds":["e1"]}],"timing":[{"text":"Before placing it on market.","evidenceIds":["e1"]}],"limitations":["Check exemptions, transitional dates and supplier role.","Archived consolidated wording only; effective period, authentic publication, amendments, exceptions and company applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-ed299e8f-9a50-4bc3-b6f9-647f0e92e55c

- inputSha256: `1ae2c3a6c2d8152843ce6ae45308aa458ad10ae6b7776855f7d583ca8faf5732`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-e5d0a9e4b11877d83c9fb178 (context), eu-reach-regulation-1907-2006/p-c104dc3a25c3c7fa91c1b676 (cited), eu-reach-regulation-1907-2006/p-3322fd2f0a6771672b0a6645 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ed299e8f-9a50-4bc3-b6f9-647f0e92e55c","kind":"deadline","title":"REACH Article 31(8) — first delivery of safety data sheet","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c104dc3a25c3c7fa91c1b676","quote":"Een veiligheidsinformatieblad wordt gratis op papier of elektronisch verstrekt uiterlijk op de datum waarop de stof of het mengsel voor het eerst is geleverd."}],"actor":{"text":"Supplier required to provide a safety data sheet.","evidenceIds":["e1"]},"action":{"text":"Supply the sheet free of charge on paper or electronically.","evidenceIds":["e1"]},"conditions":[{"text":"A safety data sheet is required under Article 31.","evidenceIds":["e1"]}],"timing":[{"text":"No later than the date of first delivery.","evidenceIds":["e1"]}],"limitations":["This timing rule does not itself determine whether a sheet is required; check Article 31(1)–(4) and Annex II.","Draft reading of the archived Dutch consolidation of 22 June 2026. Verify authentic publication, amendments, effective period, scope and exceptions independently. Empty arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-reach-regulation-1907-2006 p-a902922af71ad1e23f99c848 (context by lk-1c2e9c51-8b40-4662-acee-8a8acbcbdd83)

```text
Artikel 35
Toegang van werknemers tot informatie
Werknemers en hun vertegenwoordigers krijgen van hun werkgever toegang tot de overeenkomstig de artikelen 31 en 32 verstrekte informatie over de stoffen of ►M3 mengsels ◄ die zij bij hun werk gebruiken of waaraan zij bij hun werk kunnen worden blootgesteld.
```

### eu-reach-regulation-1907-2006 p-773fac9bd20bf4bbeb911b74 (cited by lk-1c2e9c51-8b40-4662-acee-8a8acbcbdd83)

```text
Artikel 36
Verplichting om informatie te bewaren
1.
Elke fabrikant, importeur, downstreamgebruiker of distributeur verzamelt alle informatie die hij nodig heeft om zijn verplichtingen krachtens deze verordening te vervullen en houdt die informatie beschikbaar gedurende ten minste tien jaar nadat hij de stof of het ►M3 mengsel ◄ voor het laatst heeft vervaardigd, ingevoerd, geleverd of gebruikt. Deze informatie wordt, onverminderd de titels II en VI, door de bedoelde fabrikant, importeur, downstreamgebruiker of distributeur op verzoek onverwijld verstrekt of beschikbaar gesteld aan een bevoegde instantie van de lidstaat waar hij is gevestigd of aan het Agentschap.
2.
Indien een registrant, downstreamgebruiker of distributeur zijn activiteiten beëindigt, of zijn activiteiten geheel of gedeeltelijk overdraagt aan een derde, is degene die verantwoordelijk is voor de liquidatie van de onderneming van de registrant, downstreamgebruiker of distributeur of die de verantwoordelijkheid op zich neemt om de stof of het ►M3 mengsel ◄ in kwestie in de handel te brengen, gehouden aan de verplichting van lid 1 in plaats van de registrant, downstreamgebruiker of distributeur.
TITEL V
DOWNSTREAMGEBRUIKERS
```

### eu-reach-regulation-1907-2006 p-e5eba2ac8f73340b35fe4a69 (context by lk-1c2e9c51-8b40-4662-acee-8a8acbcbdd83)

```text
Artikel 37
Beoordeling van de chemische veiligheid door downstreamgebruikers en verplichting om risicobeperkende maatregelen vast te stellen, toe te passen en aan te bevelen
1.
Downstreamgebruikers of distributeurs mogen informatie verstrekken om te helpen bij de opstelling van een registratie.
2.
Elke downstreamgebruiker heeft het recht een bepaald gebruik, minimaal in de vorm van de beknopte algemene beschrijving van het gebruik, schriftelijk (op papier of elektronisch) aan de fabrikant, importeur, downstreamgebruiker of distributeur die hem een stof als zodanig of in een ►M3 mengsel ◄ levert, mee te delen teneinde er een geïdentificeerd gebruik van te maken. Bij het meedelen van een gebruik verstrekt hij voldoende informatie om de fabrikant, importeur of downstreamgebruiker die de stof heeft geleverd, in staat te stellen een blootstellingsscenario of in voorkomend geval een gebruiks- en blootstellingscategorie, voor dit gebruik op te stellen in het kader van de chemischeveiligheidsbeoordeling door de fabrikant, importeur of downstreamgebruiker.
De distributeurs geven die informatie door aan de vorige actor of distributeur in de toeleveringsketen. Downstreamgebruikers die deze informatie ontvangen, kunnen een blootstellingsscenario voor de geïdentificeerde vorm(en) van gebruik opstellen, of de informatie doorgeven aan de vorige actor in de toeleveringsketen.
3.
Voor geregistreerde stoffen voldoet de fabrikant, importeur of downstreamgebruiker aan de verplichtingen van artikel 14 voordat hij de stof als zodanig of in een ►M3 mengsel ◄ levert aan de downstreamgebruiker die het in lid 2 van dit artikel bedoelde verzoek doet, mits het verzoek ten minste een maand voor de levering is gedaan, of binnen een maand na het verzoek indien dat later is.
Voor geleidelijk geïntegreerde stoffen voldoet de fabrikant, importeur of downstreamgebruiker aan dit verzoek en aan de verplichtingen van artikel 14 voor het verstrijken van de toepasselijke in artikel 23 gestelde termijn, mits de downstreamgebruiker zijn verzoek ten minste twaalf maanden voor die uiterste termijn doet.
Indien de fabrikant, importeur of downstreamgebruiker na beoordeling van het gebruik overeenkomstig artikel 14 niet in staat is het om redenen van bescherming van de gezondheid van de mens of van het milieu als een geïdentificeerd gebruik op te nemen, deelt hij onverwijld schriftelijk aan het Agentschap en de downstreamgebruiker de reden(en) voor dat besluit mee en verstrekt hij downstreamgebruikers de stof niet zonder de redenen op te nemen in de in artikel 31 of 32 bedoelde informatie. De fabrikant of importeur vermeldt dit gebruik in bijlage VI, punt 3.7, in zijn bijwerking van de registratie overeenkomstig artikel 22, lid 1, onder d).
4.
De downstreamgebruiker van een stof, als zodanig of in een ►M3 mengsel ◄ , stelt een chemischeveiligheidsrapport overeenkomstig bijlage XII op voor elk gebruik dat niet overeenkomt met de voorwaarden die beschreven zijn in een blootstellingsscenario dat, of in voorkomend geval in een gebruiks- en blootstellingscategorie die, hem in een veiligheidsinformatieblad is verstrekt of voor elk gebruik dat hem door zijn leverancier is afgeraden.
De downstreamgebruiker hoeft geen chemischeveiligheidsrapport op te stellen in de volgende gevallen:
a)
het is niet verplicht, overeenkomstig artikel 31, bij de stof of het ►M3 mengsel ◄ een veiligheidsinformatieblad te verstrekken;
b)
zijn leverancier is niet verplicht, overeenkomstig artikel 14, een chemischeveiligheidsrapport op te stellen;
c)
de downstreamgebruiker gebruikt in totaal minder dan 1 ton van de stof als zodanig of in een of meer ►M3 mengsels ◄ per jaar;
```

### eu-reach-regulation-1907-2006 p-2c07e7517fbd8b506c025bb2 (cited by lk-52b26fdd-39d2-4c6d-bf07-7efd47ca45c3, lk-8f7e14cd-3a4b-4dcf-ace9-3db5c8115c44)

```text
Artikel 31
Voorschriften voor veiligheidsinformatiebladen
1.
De leverancier van een stof of ►M3 mengsel ◄ verstrekt de afnemer van de stof of het ►M3 mengsel ◄ een overeenkomstig bijlage II opgesteld veiligheidsinformatieblad:
▼M3
a)
indien een stof of mengsel voldoet aan de criteria voor indeling als gevaarlijk overeenkomstig Verordening (EG) nr. 1272/2008; of
▼C1
b)
indien de stof persistent, bioaccumulerend en toxisch, dan wel zeer persistent en sterk bioaccumulerend is volgens de criteria van bijlage XIII, of
c)
indien de stof om andere dan de onder a) en b) genoemde redenen is opgenomen in de overeenkomstig artikel 59, lid 1, opgestelde lijst.
2.
Elke actor in de toeleveringsketen die krachtens artikel 14 of 37 voor een stof een chemischeveiligheidsbeoordeling moet uitvoeren, zorgt ervoor dat de informatie in het veiligheidsinformatieblad overeenkomt met de informatie in die beoordeling. Indien het veiligheidsinformatieblad voor een ►M3 mengsel ◄ wordt opgesteld en de actor in de toeleveringsketen voor dat ►M3 mengsel ◄ een chemischeveiligheidsbeoordeling heeft uitgevoerd, volstaat het dat de informatie in het veiligheidsinformatieblad overeenkomt met het chemischeveiligheidsrapport voor het ►M3 mengsel ◄ in plaats van met het chemischeveiligheidsrapport voor elke stof in het ►M3 mengsel ◄ .
▼M3
3.
De leverancier verstrekt de afnemer op diens verzoek een overeenkomstig bijlage II opgesteld veiligheidsinformatieblad wanneer een mengsel overeenkomstig de titels I en II van Verordening (EG) nr. 1272/2008 niet aan de criteria voor indeling als gevaarlijk voldoet, maar:
▼C8
a)
in een afzonderlijke concentratie van ≥ 0,1 gewichtsprocent voor niet-gasvormige mengsels en ≥ 0,2 volumeprocent voor gasvormige mengsels ten minste één stof bevat met gevaarlijke preparaten voor de gezondheid of het milieu; of
```

### eu-reach-regulation-1907-2006 p-a3c7d6537782822f2fabb8b0 (cited by lk-52b26fdd-39d2-4c6d-bf07-7efd47ca45c3, lk-8f7e14cd-3a4b-4dcf-ace9-3db5c8115c44)

```text
▼M3
b)
in een afzonderlijke concentratie van ≥ 0,1 gewichtsprocent voor niet-gasvormige mengsels ten minste één stof bevat die kankerverwekkend van categorie 2, giftig voor de voortplanting van categorie 1A, 1B en 2, gevoelig voor de huid categorie 1 is, effecten op of via lactatie heeft, dan wel persistent, bioaccumulerend en toxisch (PBT) is volgens de criteria van bijlage XIII, of zeer persistent en sterk bioaccumulerend (zPzB) is volgens de criteria van bijlage XIII, of om andere dan de onder a) genoemde redenen is opgenomen in de overeenkomstig artikel 59, lid 1, opgestelde lijst,; of
c)
een stof bevat waarvoor in de Gemeenschap grenzen voor de blootstelling op het werk zijn.
4.
Het veiligheidsinformatieblad dient niet te worden verstrekt voor aan het grote publiek aangeboden of verkochte gevaarlijke stoffen of mengsels die vergezeld gaan van voldoende informatie om gebruikers in staat te stellen de nodige maatregelen op het gebied van de bescherming van de gezondheid, de veiligheid en het milieu te nemen, tenzij een downstreamgebruiker of distributeur daarom vraagt.
▼C1
5.
Het veiligheidsinformatieblad wordt verstrekt in een officiële taal van de lidstaat (lidstaten) waar de stof of het ►M3 mengsel ◄ in de handel wordt gebracht, tenzij door de betrokken lidstaat (lidstaten) anders wordt bepaald.
6.
Het veiligheidsinformatieblad wordt van een datum voorzien en bevat de volgende rubrieken:
1.
identificatie van de stof of het ►M3 mengsel ◄ en van de onderneming;
2.
identificatie van de gevaren;
3.
samenstelling en informatie over de bestanddelen;
4.
eerstehulpmaatregelen;
```

### eu-reach-regulation-1907-2006 p-e5d0a9e4b11877d83c9fb178 (context by lk-52b26fdd-39d2-4c6d-bf07-7efd47ca45c3, lk-8f7e14cd-3a4b-4dcf-ace9-3db5c8115c44, lk-ed299e8f-9a50-4bc3-b6f9-647f0e92e55c)

```text
5.
brandbestrijdingsmaatregelen;
6.
maatregelen bij accidenteel vrijkomen van de stof of het ►M3 mengsel ◄ ;
7.
hantering en opslag;
8.
maatregelen ter beheersing van blootstelling/persoonlijke bescherming;
9.
fysische en chemische eigenschappen;
10.
stabiliteit en reactiviteit;
11.
toxicologische informatie;
12.
ecologische informatie;
13.
instructies voor verwijdering;
14.
informatie met betrekking tot het vervoer;
```

### eu-reach-regulation-1907-2006 p-0f7cef38ac2831358a42b610 (context by lk-76ee7029-b10d-4b0e-99bf-51cf3716b11e, lk-c4113cdd-27a2-46a5-bcfd-9057f5a90a69)

```text
4. Mogen vanaf 10 april 2026 niet in de handel worden gebracht of worden gebruikt in een concentratie gelijk aan of groter dan 25 ppb voor de som van PFHxA en zouten daarvan, of 1 000 ppb voor de som van aan PFHxA-verwante stoffen, in:
a) brandblusschuim en brandbestrijdingsschuimconcentraten voor opleiding en voor tests, met uitzondering van het functioneel testen van de brandbestrijdingssystemen, mits alle lozingen onder controle zijn;
b) brandblusschuim en brandbestrijdingsschuimconcentraten voor openbare brandweerdiensten, behalve wanneer deze diensten ingrijpen bij industriële branden in inrichtingen die onder Richtlijn 2012/18/EU van het Europees Parlement en de Raad (*31) vallen en zij het schuim en de uitrusting uitsluitend voor dat doel gebruiken.
5. Mogen vanaf 10 oktober 2029 niet in de handel worden gebracht of worden gebruikt in brandblusschuim en brandbestrijdingsschuimconcentraten voor de burgerluchtvaart (met inbegrip van burgerluchthavens) in een concentratie gelijk aan of groter dan 25 ppb voor de som van PFHxA en zouten daarvan, of 1 000 ppb voor de som van aan PFHxA verwante stoffen.
6. De leden 1, 2, 4 en 5 zijn niet van toepassing op stoffen met een perfluoralkylgroep met de formule C6F13- die rechtstreeks met een zwavelatoom is verbonden, die verboden zijn in bijlage I bij Verordening (EU) 2019/1021 van het Europees Parlement en de Raad (*32).
7. In afwijking van lid 1 is dat lid niet van toepassing op voorwerpen en mengsels die vóór 10 oktober 2026 in de handel zijn gebracht.
8. In afwijking van lid 2 is dat lid niet van toepassing op voorwerpen die vóór 10 oktober 2027 in de handel zijn gebracht.
9. Voor de toepassing van deze vermelding zijn aan PFHxA verwante stoffen stoffen die gezien hun moleculaire structuur worden geacht te kunnen vervallen tot of worden omgezet in PFHxA.
▼M81
80. N,N-Dimethylaceetamide (DMAC)
CAS-nr. 127-19-5
EG-nr. 204-826-4
1. Mag niet in de handel worden gebracht als stof als zodanig, als bestanddeel van andere stoffen of in mengsels in een concentratie gelijk aan of groter dan 0,3 % na 23 december 2026 tenzij de fabrikanten, importeurs en downstreamgebruikers afgeleide doses zonder effect (DNEL’s) voor blootstelling van werknemers van 13 mg/m3 voor langetermijnblootstelling via inademing en 1,8 mg/kg lichaamsgewicht/dag voor langetermijnblootstelling via de huid hebben opgenomen in de desbetreffende chemischeveiligheidsrapporten en veiligheidsinformatiebladen.
2. Mag niet worden vervaardigd of worden gebruikt als stof als zodanig, als bestanddeel van andere stoffen of in mengsels in een concentratie gelijk aan of groter dan 0,3 % na 23 december 2026 tenzij de fabrikanten en downstreamgebruikers passende risicobeheersmaatregelen nemen en zorgen voor passende operationele omstandigheden die garanderen dat de blootstelling van werknemers lager is dan de in punt 1 vastgestelde DNEL’s.
3. In afwijking van de punten 1 en 2 zijn de daarin vervatte verplichtingen met ingang van 23 juni 2029 van toepassing op het in de handel brengen voor gebruik of op het gebruik als oplosmiddel bij de vervaardiging van synthetische of kunstmatige vezels.
81. 1-ethylpyrrolidine-2-on (NEP)
CAS-nr. 2687-91-4
EG-nr. 220-250-6
1. Mag niet in de handel worden gebracht als stof als zodanig, als bestanddeel van andere stoffen of in mengsels in een concentratie gelijk aan of groter dan 0,3 % na 23 december 2026 tenzij de fabrikanten, importeurs en downstreamgebruikers afgeleide doses zonder effect (DNEL’s) voor blootstelling van werknemers van 4,0 mg/m3 voor langetermijnblootstelling via inademing en 2,4 mg/kg lichaamsgewicht/dag voor langetermijnblootstelling via de huid hebben opgenomen in de desbetreffende chemischeveiligheidsrapporten en veiligheidsinformatiebladen.
2. Mag niet worden vervaardigd of worden gebruikt als stof als zodanig, als bestanddeel van andere stoffen of in mengsels in een concentratie gelijk aan of groter dan 0,3 % na 23 december 2026 tenzij de fabrikanten en downstreamgebruikers passende risicobeheersmaatregelen nemen en zorgen voor passende operationele omstandigheden die garanderen dat de blootstelling van werknemers lager is dan de in punt 1 vastgestelde DNEL’s.
```

### eu-reach-regulation-1907-2006 p-f4427e67485e037aa0792851 (cited by lk-76ee7029-b10d-4b0e-99bf-51cf3716b11e, lk-c4113cdd-27a2-46a5-bcfd-9057f5a90a69)

```text
▼M83
82. Per- en polyfluoralkylstoffen (PFAS), gedefinieerd als: stoffen die ten minste één volledig gefluoreerd methyl- (CF3) of methyleen- (CF2) koolstofatoom bevatten (zonder eraan gebonden H/Cl/Br/I).
1. Mogen vanaf 23 oktober 2030 niet in de handel worden gebracht of worden gebruikt in blusschuim in een concentratie van1 mg/l of meer voor de som van alle PFAS.
2. Lid 1 is niet van toepassing op:
a) ►C15 perfluoroctaansulfonzuur (PFOS), zouten daarvan en aanverwante verbindingen C8F17SO2X, perfluoroctaanzuur (PFOA), zouten daarvan en aanverwante verbindingen, en perfluorhexaansulfonzuur (PFHxS), zouten daarvan en aanverwante verbindingen, die in bijlage I bij Verordening (EU) 2019/1021 zijn opgenomen; ◄
b) ►C15 lineaire en vertakte perfluorcarbonzuren met de formule CnF2n+1-C(= O)OH, waarbij n = 8, 9, 10, 11, 12 of 13 (C9-C14 PFCA’s), met inbegrip van zouten daarvan en alle combinaties van deze producten, waarvoor een beperking geldt op grond van vermelding 68; ◄
c) undecafluorhexaanzuur (PFHxA), zouten daarvan en aanverwante stoffen, voor toepassingen waarvoor een beperking geldt op grond van vermelding 79.
3. Bij het bepalen van de concentratie van de som van alle PFAS worden de stoffen waarop de afwijking van lid 2 van toepassing is, in de bepaling opgenomen.
4. In afwijking van lid 1 mag de concentratie van PFAS in fluorvrij blusschuim afkomstig van de volgens de beste beschikbare technieken gereinigde apparatuur, met uitzondering van draagbare blustoestellen, niet hoger zijn dan 50 mg/l voor de som van alle PFAS.
De Commissie evalueert deze afwijking uiterlijk op 23 oktober 2030.
5. In afwijking van lid 1 mogen PFAS in een concentratie van 1 mg/l of meer voor de som van alle PFAS in de handel worden gebracht:
a) tot en met 23 oktober 2026 in blusschuim in draagbare blustoestellen;
b) tot en met 23 april 2027 in alcoholbestendig blusschuim in draagbare blustoestellen;
c) tot en met 23 oktober 2035 in blusschuim voor:
i) inrichtingen die onder Richtlijn 2012/18/EU vallen. Burgerluchtvaart (met inbegrip van burgerluchthavens) valt niet onder deze afwijking;
ii) installaties die deel uitmaken van de offshore olie- en gasindustrie;
iii) militaire vaartuigen;
iv) civiele schepen die vóór 23 oktober 2025 werden uitgerust met blusschuim aan boord.
6. In afwijking van lid 1 mogen PFAS in blusschuim worden gebruikt in een concentratie van 1 mg/l of meer voor de som van alle PFAS:
a) tot en met 23 april 2027 voor:
```

### eu-reach-regulation-1907-2006 p-b196152b124e0262551535e7 (cited by lk-76ee7029-b10d-4b0e-99bf-51cf3716b11e, lk-c4113cdd-27a2-46a5-bcfd-9057f5a90a69)

```text
i) opleiding en tests, met uitzondering van het functioneel testen van de brandbestrijdingssystemen, mits alle lozingen onder controle zijn;
ii) openbare brandweerdiensten en particuliere brandweerdiensten die de functie van openbare brandweer uitoefenen, behalve wanneer deze diensten ingrijpen bij industriële branden in inrichtingen die onder Richtlijn 2012/18/EU vallen en zij het schuim en de apparatuur uitsluitend voor dat doel gebruiken;
b) tot en met 31 december 2030 in draagbare blustoestellen;
c) tot en met 23 oktober 2035 voor de in lid 5, punt c), vermelde gevallen.
De Commissie evalueert de in punt c) bedoelde afwijkingen vóór het einde van de geldigheidsduur van die afwijking.
7. Met ingang van 23 oktober 2026 wordt het gebruik van PFAS in blusschuim in een concentratie van 1 mg/l of meer voor de som van alle PFAS overeenkomstig lid 1 en lid 6, punt c), onderworpen aan de voorwaarden van dit lid. De gebruiker:
a) zorgt ervoor dat blusschuim uitsluitend wordt gebruikt voor branden waarbij ontvlambare vloeistoffen zijn betrokken (branden van klasse B);
b) beperkt de emissies naar de milieucompartimenten en de rechtstreekse en onrechtstreekse blootstelling van de mens aan blusschuim tot het laagste technisch en praktisch haalbare niveau;
c) zorgt ervoor dat voorraden niet-gebruikt blusschuim evenals PFAS-houdend afval, met inbegrip van afvalwater, afkomstig van het gebruik van blusschuim, voor zover dat technisch en praktisch mogelijk is, gescheiden worden ingezameld en worden verwerkt met het oog op een passende behandeling op zodanige wijze dat de aanwezige hoeveelheid PFAS wordt vernietigd of onomkeerbaar wordt omgezet;
d) stelt een beheerplan voor PFAS-houdend blusschuim op dat specifiek betrekking heeft op de locatie waar het PFAS-houdend blusschuim wordt gebruikt, met daarin onder meer:
i) bijzonderheden over de gebruiksomstandigheden en de volumes van het blusschuim op de locatie, waarbij wordt gedocumenteerd hoe aan de voorwaarden van punt b) is voldaan;
ii) informatie over de inzameling en de passende behandeling overeenkomstig punt c);
iii) bijzonderheden over het soort reiniging, de reinigingsmethoden en het onderhoud van de apparatuur;
iv) plannen die moeten worden uitgevoerd in geval van accidentele lekkage/lozing van blusschuim, in voorkomend geval met inbegrip van de documentatie van de follow-upmaatregelen;
v) een strategie voor de vervanging van PFAS-houdend blusschuim door fluorvrij blusschuim.
Het beheerplan wordt jaarlijks herzien en wordt ten minste 15 jaar ter beschikking gehouden voor inspectie, op verzoek, door de bevoegde autoriteiten.
8. Met ingang van 23 oktober 2026 wordt blusschuim dat in een concentratie van 1 mg/l of meer voor de som van alle PFAS in de handel wordt gebracht, met uitzondering van draagbare blustoestellen, overeenkomstig lid 10 geëtiketteerd. Tenzij anders bepaald door de betrokken lidsta(a)t(en), wordt het etiket opgesteld in de officiële taal of talen van de lidsta(a)t(en) waar het blusschuim in de handel wordt gebracht.
9. Met ingang van 23 oktober 2026 zorgen gebruikers van PFAS-houdend blusschuim ervoor dat voorraden niet-gebruikt blusschuim evenals PFAS-houdend afval, met inbegrip van afvalwater, afkomstig van het gebruik van blusschuim, overeenkomstig lid 10 worden geëtiketteerd indien de concentratie van de som van alle PFAS 1 mg/l of meer bedraagt. Tenzij anders bepaald door de betrokken lidsta(a)t(en), wordt het etiket opgesteld in de officiële taal of talen van de lidsta(a)t(en) waar de voorraden niet-gebruikt blusschuim evenals PFAS-houdend afval, met inbegrip van afvalwater, afkomstig van het gebruik van blusschuim, ontstaan en worden behandeld.
10. Voor de toepassing van de leden 8 en 9 wordt op het etiket onder meer het volgende vermeld: “WAARSCHUWING: Bevat per- en polyfluoralkylstoffen (PFAS) met een concentratie van 1 mg/l of meer voor de som van alle PFAS.”. Deze informatie wordt zichtbaar, leesbaar en onuitwisbaar aangebracht.
11. Voor de toepassing van deze vermelding wordt verstaan onder:
```

### eu-reach-regulation-1907-2006 p-9230ea8aaa0ab57b0dd1e4da (cited by lk-76ee7029-b10d-4b0e-99bf-51cf3716b11e, lk-c4113cdd-27a2-46a5-bcfd-9057f5a90a69)

```text
a) “draagbaar blustoestel”: een blustoestel dat is ontworpen om handmatig te worden gedragen en bediend en waarvan het bedrijfsklare gewicht niet meer dan 20 kg bedraagt, overeenkomstig norm EN 3-7; een verrijdbaar blustoestel van maximaal 150 liter, overeenkomstig norm EN 1866; en een spuitbus voor blustoepassingen overeenkomstig norm EN 16856;
b) “blusschuim”: elk mengsel voor de bestrijding van branden met schuim, met inbegrip van, maar niet beperkt tot, brandbestrijdingsschuimconcentraten en -oplossingen voor de productie van schuim;
c) “voorraden niet-gebruikt blusschuim”: blusschuim dat nog niet is gebruikt om branden te bestrijden.
▼M84
83. 2,4-Dinitrotolueen
CAS-nr. 121-14-2
EG-nr. 204-450-0
1. Mag na 10 mei 2027 niet als stof in voorwerpen voor professionele gebruikers of het grote publiek, in een concentratie gelijk aan of groter dan 0,1 gewichtsprocent, in de handel worden gebracht of worden gebruikt.
2. Voor de toepassing van deze vermelding wordt onder “professionele gebruiker” elke werknemer of zelfstandige beroepsbeoefenaar verstaan die buiten industriële locaties werkzaam is.
3. Punt 1 is niet van toepassing op:
a) explosieven, zoals gedefinieerd in artikel 2, punt 1, van Richtlijn 2014/28/EU;
b) voorwerpen voor militair gebruik;
c) munitie voor gebruik, in overeenstemming met het nationale recht, door de politie of andere veiligheidsdiensten;
d) speelgoed dat binnen het toepassingsgebied van Verordening (EU) 2025/2509 van het Europees Parlement en de Raad valt (*33);
e) hulpmiddelen die binnen het toepassingsgebied van Verordening (EU) 2017/745 vallen;
f) voorwerpen die bestemd zijn om met levensmiddelen in contact te komen en binnen het toepassingsgebied van Verordening (EG) nr. 1935/2004 vallen.
4. Punt 3, a), heeft geen betrekking op:
a) pyrotechnische voorwerpen, zoals gedefinieerd in artikel 3, punt 1, van Richtlijn 2013/29/EU;
b) munitie.
5. Punt 1 is van toepassing met ingang van 11 mei 2029 voor het in de handel brengen en het gebruik van 2,4-dinitrotolueen in de volgende toepassingen, indien zij in de handel worden gebracht voor gebruik in of worden gebruikt in motorvoertuigen zoals gedefinieerd in artikel 3, punt 16, van Verordening (EU) 2018/858 van het Europees Parlement en de Raad (*34):
```

### eu-reach-regulation-1907-2006 p-eed0b9c2e83f3cc98f37b5e9 (context by lk-76ee7029-b10d-4b0e-99bf-51cf3716b11e, lk-c4113cdd-27a2-46a5-bcfd-9057f5a90a69)

```text
a) microgasgeneratoren voor gordelspanners en motorkapactuatoren;
b) reserveonderdelen.
6. Punt 1 is niet van toepassing op in punt 5 bedoelde motorvoertuigen die:
a) tussen 11 mei 2027 en 11 mei 2029 in de handel worden gebracht en
b) alleen 2,4-dinitrotolueen in de in punt 5, a) of b), vermelde toepassingen bevatten.
7. Punt 1 is niet van toepassing op 2,4-dinitrotolueen in voorwerpen die voor 11 mei 2027 in de Unie in de handel zijn gebracht.
(*1)
PB L 256 van 7.9.1987, blz. 42.
(*2)
PB L 147 van 9.6.1975, blz. 40.
(*3)
PB L 37 van 13.2.2003, blz. 19.
(*4)
PB L 263 van 9.10.2007, blz. 1.
(*5)
PB L 171 van 9.7.2003, blz. 1.
(*6)
PB L 124 van 9.5.2002, blz. 1.
(*7)
PB L 24 van 29.1.2008, blz. 8.
```

### eu-reach-regulation-1907-2006 p-cbffb5f457b22c7c3009a9e7 (cited by lk-76ee7029-b10d-4b0e-99bf-51cf3716b11e, lk-c4113cdd-27a2-46a5-bcfd-9057f5a90a69)

```text
02006R1907 — NL — 22.06.2026 — 069.002
Onderstaande tekst dient louter ter informatie en is juridisch niet bindend. De EU-instellingen zijn niet aansprakelijk voor de inhoud. Alleen de besluiten die zijn gepubliceerd in het Publicatieblad van de Europese Unie (te raadplegen in EUR-Lex) zijn authentiek. Deze officiële versies zijn rechtstreeks toegankelijk via de links in dit document
►B
▼C1
VERORDENING (EG) Nr. 1907/2006 VAN HET EUROPEES PARLEMENT EN DE RAAD
van 18 december 2006
inzake de registratie en beoordeling van en de autorisatie en beperkingen ten aanzien van chemische stoffen (REACH), tot oprichting van een Europees Agentschap voor chemische stoffen, houdende wijziging van Richtlijn 1999/45/EG en houdende intrekking van Verordening (EEG) nr. 793/93 van de Raad en Verordening (EG) nr. 1488/94 van de Commissie alsmede Richtlijn 76/769/EEG van de Raad en de Richtlijnen 91/155/EEG, 93/67/EEG, 93/105/EG en 2000/21/EG van de Commissie
(Voor de EER relevante tekst)
▼B
(PB L 396 van 30.12.2006, blz. 1)
Gewijzigd bij:
Publicatieblad
nr.
blz.
datum
M1
VERORDENING (EG) Nr. 1354/2007 VAN DE RAAD van 15 november 2007
L 304
1
22.11.2007
```

### eu-reach-regulation-1907-2006 p-b3cd4f746183c5f904dffe22 (context by lk-76ee7029-b10d-4b0e-99bf-51cf3716b11e, lk-c4113cdd-27a2-46a5-bcfd-9057f5a90a69)

```text
►M2
VERORDENING (EG) Nr. 987/2008 VAN DE COMMISSIE van 8 oktober 2008
L 268
14
9.10.2008
►M3
VERORDENING (EG) Nr. 1272/2008 VAN HET EUROPEES PARLEMENT EN DE RAAD van 16 december 2008
L 353
1
31.12.2008
►M4
VERORDENING (EG) Nr. 134/2009 VAN DE COMMISSIE van 16 februari 2009
L 46
3
17.2.2009
►M5
VERORDENING (EG) Nr. 552/2009 VAN DE COMMISSIE van 22 juni 2009
L 164
7
26.6.2009
```

### eu-reach-regulation-1907-2006 p-24609967f83c1cfcca4b56ac (context by lk-8f7e14cd-3a4b-4dcf-ace9-3db5c8115c44)

```text
Artikel 30
Gezamenlijk gebruik van gegevens
1.
Voordat proeven worden uitgevoerd om aan de informatie-eisen voor registratie te voldoen, informeert een SIEF-deelnemer bij zijn SIEF of een relevant onderzoek reeds beschikbaar is. Indien binnen het SIEF een relevant onderzoek op basis van proeven op gewervelde dieren beschikbaar is, verzoekt een SIEF-deelnemer om het verslag van dat onderzoek. Indien binnen het SIEF een relevant onderzoek beschikbaar is waarbij geen proeven op gewervelde dieren zijn verricht, kan een SIEF-deelnemer om het verslag van dat onderzoek verzoeken.
Binnen één maand na het verzoek verstrekt de eigenaar van het onderzoek de deelnemers die een verzoek hebben ingediend een bewijs van de gemaakte kosten. De deelnemer(s) en de eigenaar stellen alles in het werk om ervoor te zorgen dat de kosten van het gezamenlijke gebruik van de informatie op een billijke, transparante en niet-discriminerende wijze worden vastgesteld. Hiervoor kunnen richtsnoeren voor kostendeling op grond van bovengenoemde beginselen worden gevolgd die worden vastgesteld overeenkomstig artikel 77, lid 2, onder g). Indien zij daarover geen overeenstemming bereiken, worden de kosten gelijkelijk gedeeld. De eigenaar geeft binnen twee weken na ontvangst van de betaling toestemming om voor de registratie naar het volledige onderzoeksverslag te verwijzen. Registranten dienen enkel te delen in de kosten van de informatie die zij moeten indienen om aan hun registratie-eisen te voldoen.
2.
Indien een relevant op proeven gebaseerd onderzoek niet in het SIEF beschikbaar is, wordt er in elk SIEF slechts één onderzoek per informatie-eis uitgevoerd door een van zijn deelnemers, die namens de anderen optreedt. Zij nemen alle redelijke stappen om binnen de door het Agentschap gestelde termijn overeen te komen wie namens de andere deelnemers de proef moet uitvoeren en bij het Agentschap een onderzoekssamenvatting of uitgebreide onderzoekssamenvatting moet indienen. Indien er geen overeenstemming wordt bereikt bepaalt het Agentschap welke registrant of downstreamgebruiker de proef moet uitvoeren. Alle deelnemers aan het SIEF die een onderzoek behoeven, dragen bij aan de kosten van het onderzoek naar rato van het aantal deelnemende potentiële registranten. Deelnemers die het onderzoek niet zelf uitvoeren, hebben er recht op het volledige onderzoeksverslag te ontvangen binnen twee weken na betaling aan de deelnemer die het onderzoek heeft uitgevoerd.
3.
Indien de eigenaar van een onderzoek, als bedoeld in lid 1, op basis van proeven op gewervelde dieren, weigert een bewijs van de kosten van het onderzoek dan wel het onderzoeksverslag zelf te verstrekken aan een of meer andere deelnemers, kan hij zijn registratie niet verder afwikkelen totdat hij de informatie aan de andere deelnemer(s) verstrekt. De andere deelnemer(s) wikkelen de registratie verder af zonder aan de betrokken informatie-eis te voldoen, met vermelding van de reden hiervoor in het registratiedossier. Het onderzoek wordt niet herhaald, tenzij de eigenaar van die informatie dit niet aan hen heeft verstrekt binnen twaalf maanden na de datum van registratie van de andere deelnemer(s), en het Agentschap besluit dat de proef door hen moet worden herhaald. Indien een registratie met deze informatie echter al door een andere registrant is ingediend, geeft het Agentschap de andere deelnemer(s) de toestemming naar de informatie in diens registratiedossier(s) te verwijzen. De andere registrant kan een gelijk deel van de kosten eisen van de andere deelnemer(s), mits hij hen het volledige onderzoeksverslag ter beschikking stelt; het betrokken bedrag kan voor de nationale rechter worden gevorderd.
4.
Indien de eigenaar van een onderzoek, als bedoeld in lid 1, dat niet is gebaseerd op proeven op gewervelde dieren, weigert een bewijs van de kosten van het onderzoek dan wel het onderzoeksverslag zelf te verstrekken aan een of meer andere deelnemers, wikkelen de andere deelnemers van het SIEF de registratie verder af alsof er geen desbetreffend onderzoek in het SIEF beschikbaar is.
5.
Tegen de besluiten van het Agentschap overeenkomstig de leden 2 en 3 van dit artikel kan overeenkomstig de artikelen 91, 92 en 93 beroep worden ingesteld.
6.
Aan de eigenaar van het onderzoek die heeft geweigerd de kosten op te geven of het onderzoeksverslag te verstrekken, als bedoeld in lid 3 of lid 4, wordt een sanctie opgelegd overeenkomstig artikel 126.
TITEL IV
INFORMATIE IN DE TOELEVERINGSKETEN
```

### fluvius-gas-connection-guide-medium-pressure-2021 p-964c236adec58a5ef1dba4c5 (context by lk-bcace21f-f640-44e8-a436-4418fcfca9f9)

```text
Raken de voorbereidende werken niet op tijd klaar, breng dan Fluvius
hiervan op de hoogte, zodat we een nieuwe uitvoeringstermijn kunnen
voorzien.
4
De aansluitgids – Hoog – en Zeer Hoog Vermogen Middendruk • versie • 14-01-21
Plaats je binneninstallatie3
De binneninstallatie laat je plaatsen door je installateur. Hou daarbij rekening met:
- De voorschriften:
 Plaats de binneninstallatie conform de norm NBN D51-003 of NBN D51-004.
 Plaats de binneninstallatie conform de voorschriften ATEX voor explosiegevaar.
- De technische voorwaarden op de offerte:
 Ga na wat de geleverde gasdruk aan de uitgang van de klantcabine is. Dit is belangrijk
voor een juiste dimensionering van en de te gebruiken componenten in je
binneninstallatie (PS-klasse).
 Heb je voor de monitoring van je energie pulsen op de uitgang van je aardgasmeter
aangevraagd, raadpleeg hiervoor de technische bijlages voor pulsuitlezingen aan de
aardgasmeetinstallatie met teleopnamesysteem (voorzie hierbij een duidelijk
aangegeven aansluiting van 230V) en zonder teleopnamesysteem, en de technische
bijlages met schema van de impulskast en bedrading van de impulskast.
Opgelet: Tussen de gascabine en de eerste verbruiker voorzie je een buffer volume van minimaal 1
```

### fluvius-gas-connection-guide-medium-pressure-2021 p-1c4955e3ef6e7e84de4cab76 (cited by lk-bcace21f-f640-44e8-a436-4418fcfca9f9)

```text
liter per m³n/h. Dit kan in de leiding (voorkeur) of d.m.v. expansievat (regelgeving/vergunning) .
Door het plotse afschakelen van verbruikers ontstaan er namelijk drukgolven die de
afslagveiligheden in de gascabine activeren en als gevolg de gascabine uitschakelen. Je mag de
afslagveiligheid nooit zelf bedienen. Fluvius komt ter plaatse om de gascabine opnieuw in te
schakelen tegen een vergoeding. De bufferleiding vermijdt de uitschakeling van de gascabine.
Wat doe ik zelf? Plaats de binneninstallatie volgens de voorschriften en rekening houdende
met de technische voorwaarden vermeld op de offerte.
Laat je binneninstallatie keuren
Wanneer je binneninstallatie is geplaatst, moet worden nagegaan of voldaan is aan de norm
NBN D51-003 of NBN D51-004. Dat gebeurt op basis van een ingevuld “Getuigschrift aan de
distributienetbeheerder” (document “Blauwe vlam”) en dat kan op twee manieren:
- Werd je binneninstallatie geplaatst door een Cerga installateur, dan duidt hij dit aan en vult
hij het document volledig in.
- Werd je binneninstallatie geplaatst door een niet-Cerga installateur, duid dit aan en laat de
installatie keuren door een geaccrediteerd keuringsorganisme. Daarbij wordt nagegaan of
de binneninstallatie voldoet aan de norm NBN D51-003 of NBN D51-004. Is dat het geval,
dan krijg je een positief keuringsverslag. Het keuringsverslag dient samen met het document
“Blauwe vlam” aan de netbeheerder te worden overhandigd.
3 De binneninstallatie bevat de aardgasleiding van aan de klantcabine tot aan je eigen installatie(s). De binneninstallatie ligt op
jouw terrein en is jouw eigendom.
```

### fluvius-gas-connection-guide-medium-pressure-2021 p-8962e07350a19b7e0356da77 (cited by lk-bcace21f-f640-44e8-a436-4418fcfca9f9)

```text
5
De aansluitgids – Hoog – en Zeer Hoog Vermogen Middendruk • versie • 14-01-21
Wat doe ik zelf? Vraag je Cerga installateur om een geldig getuigschrift of laat je binnen-
installatie keuren door een erkend keuringsorganisme.
Stuur deze documenten nooit op, maar laat ze ter plaatse en overhandig ze
op vraag van de Fluvius-medewerker.
Stap 3: Plaatsing en indienstname klantcabine door Fluvius
(voor jou en je installateur)
Fluvius plaatst de klantcabine
Fluvius komt langs op de afgesproken datum. Daarbij worden sleuven en putten gegraven en de
dienstleiding in de sleuf gelegd. De basis van de klantcabine (grondpost, funderingsplaat en sokkel)
en de klantcabine worden geplaatst. Indien er een vernieuwing of verzwaring van de plaatselijke
netten nodig is, voert Fluvius deze werken uit op het openbaar domein.
Als alle werken door Fluvius zijn uitgevoerd, sluit je de binnenleiding aan op de cabine. Enkel indien
jouw installateur de binneninstallatie aanlegt voor de plaatsing van de klantcabine, kan Fluvius de
aansluiting uitvoeren. Je zorgt daarnaast ook zelf voor de afwerking van de putten, sleuven en
muurdoorvoeren op het private domein. Voer de afwerking zo uit, dat de cabine gemakkelijk
bereikbaar is en blijft. Voorzie daarom best een harde ondergrond (bv. tegels).
Wij zorgen voor de afwerking op het openbare domein.
Let op!
```

### fluvius-gas-connection-guide-medium-pressure-2021 p-881079ad040000010d8aeb2a (cited by lk-bcace21f-f640-44e8-a436-4418fcfca9f9)

```text
- De richting van de leidingen van de grondpost mag na de werken door Fluvius niet gewijzigd
worden.
- De grondpost mag niet meer verplaatst worden na de werken door Fluvius.
Wat doe ik zelf? Zorg ervoor dat op de afgesproken uitvoeringsdatum iemand aanwezig is
die namens jou een document mag ondertekenen. Zorg er ook voor dat alle
voorbereidende werken afgewerkt zijn en dat eventuele opmerkingen uit
het controlebezoek werden verwerkt.
Wat doet Fluvius? Fluvius voert de graafwerken uit en plaatst een dienstleiding, de basis van
de klantcabine en de klantcabine zelf. Mogelijks worden ook werken op het
openbare domein uitgevoerd.
6
De aansluitgids – Hoog – en Zeer Hoog Vermogen Middendruk • versie • 14-01-21
Fluvius controleert het technisch dossier werkvoorbereiding
Voordat Fluvius de klantcabine in dienst kan stellen, moet aan een aantal vereisten voldaan zijn. Die
vereisten zijn noodzakelijk voor een veilige en vlotte indienststelling.
- Maak de attesten beschikbaar op moment van indienststelling
Bewijs dat je binneninstallatie aardgas is geplaatst volgens de norm NBND51-003 of
NBND51-004door een geldig attestvoor te leggen:
o Als je binneninstallatie is geplaatst is door een Cergainstallateur, wordt op het
moment van indienststellingdeel 1 van het originele getuigschrift opgevraagd.
```

### fluvius-gas-connection-guide-medium-pressure-2021 p-7632ae0e070b029488ffa23e (cited by lk-bcace21f-f640-44e8-a436-4418fcfca9f9)

```text
o Als je binneninstallatie is geplaatst door een niet-Cerga installateur, wordt op
het moment van indienststelling het controleverslag van een
geaccrediteerd keuringsorganisme opgevraagd.
- Lever de nodige documenten aan via je klantbeheerder
 Het ondertekende aansluitingscontract, enkel bij installaties > 300 m³n/uur
- Werk de binneninstallatie en de aansluiting van de klantcabine af (indien nog nodig)
Zorg ervoor dat de klantcabine geplaatst en aangesloten is. Ook de binneninstallatie moet
correct afgewerkt zijn.
- Sluit een geldig leveringscontract af
Heb je nog geen aardgasleverancier, sluit dan een leveringscontract af met een leverancier
naar keuze. Hiervoor heb je de EAN-code op je offerte nodig. Een EAN-code bestaat uit 18
cijfers en begint met 54144.
Wat doe ik zelf? Maak de attesten beschikbaar, werk de binneninstallatie en de aansluiting
volledig af en zorg voor een geldig leveringscontract.
Wat doet Fluvius? Fluvius gaat na of aan alle vereisten is voldaan.
Fluvius stelt de klantcabine in dienst
Indien aan alle vereisten werd voldaan en de lekproef correct is verlopen, stelt Fluvius de
klantcabine in dienst. Vanaf dan wordt jouw binneninstallatie van aardgas voorzien.
Wat doet Fluvius? Fluvius stelt de klantcabine in dienst.
7
```

### fluvius-gas-connection-guide-medium-pressure-2021 p-d5c19e3b512669ec3a8a5269 (context by lk-bcace21f-f640-44e8-a436-4418fcfca9f9)

```text
De aansluitgids – Hoog – en Zeer Hoog Vermogen Middendruk • versie • 14-01-21
Stap 4: Facturatie van de uitgevoerde werken (voor jou)
Na de uitvoering van de werken ontvang je van Fluvius een factuur voor de geleverde diensten en
het geplaatste materiaal. De factuur bestaat uit de offerteprijs, verminderd met het voorschot
(i.v.t.), en de kosten voor eventuele nutteloze verplaatsingen. We hanteren tarieven die zijn
goedgekeurd door de Vlaamse Regulator van de Elektriciteits- en Gasmarkt (VREG) en van
toepassing zijn voor een welbepaalde termijn.
Wat doet Fluvius? Fluvius stuurt je de factuur van de uitgevoerde werken.
8
De aansluitgids – Hoog – en Zeer Hoog Vermogen Middendruk • versie • 14-01-21
Dringende oproepen aan Fluvius
9
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-90725dad6a3871a9e893b0e3 (context by lk-bcace21f-f640-44e8-a436-4418fcfca9f9)

```text
Art. 71. Wanneer de distributienetbeheerder tussenkomt, stemt die af met de hulpdiensten die ter plaatse aanwezig zijn.
De distributienetbeheerder en de hulpdiensten houden enerzijds rekening met de eventuele noodzaak om gasbranden te doven en anderzijds met de vereisten inzake veiligheid van andere distributienetgebruikers en van het behoud van de bevoorradingszekerheid.
HOOFDSTUK 11. - Procedure bij de opening van een meter voor een distributienetgebruiker
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-b13646de338eab8b82ed33c6 (cited by lk-bcace21f-f640-44e8-a436-4418fcfca9f9)

```text
Art. 72. Bij de opening van de gasmeter controleert de distributienetbeheerder of de binneninstallaties gasdicht zijn voor de bedrijfsdruk.
Voor de ingebruikname van een geheel of gedeeltelijk nieuwe binneninstallatie legt de distributienetgebruiker een conformiteitsattest voor aan de distributienetbeheerder waaruit blijkt dat de installatie beantwoordt aan de voorschriften van de overeenstemmende geldende NBN-normen.
De bijzondere technische bepalingen vermelden:
1° de voorwaarden bij het openen van een meter voor een geheel of gedeeltelijke nieuwe binneninstallatie;
2° de voorwaarden bij het heropenen van een meter na afsluiting als gevolg van een gaslek, werken of een andere interventie.
HOOFDSTUK 12. - Beheer van informatie over de herstelde gaslekken en grote incidenten
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-6b757d4846db502ea0116646 (context by lk-bcace21f-f640-44e8-a436-4418fcfca9f9)

```text
Art. 73. De distributienetbeheerder meldt onmiddellijk elk groot incident aan de toezichthouders, per telefoon en per e-mail. Zo snel mogelijk daarna wordt ook het eindverslag van het incident per e-mail doorgestuurd.
Alle incidenten komen via een geautomatiseerd systeem terecht in een databank bij de toezichthouders.
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-aac9b92b494f580bde582114 (context by lk-bcace21f-f640-44e8-a436-4418fcfca9f9)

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
Dossiernummer : 2026052909
Naar boven
Naar boven
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-c518a591c8b56810a9595ca2 (cited by lk-bcace21f-f640-44e8-a436-4418fcfca9f9)

```text
Titel
2026005281
29 MEI 2026. - Besluit van de Vlaamse Regering tot regeling van de veiligheidsmaatregelen bij de oprichting en exploitatie van aardgasdistributie-installaties en bij werken in de nabijheid van die installaties
Bron: Vlaamse Overheid
Publicatie: 16 juli 2026
Nummer: 2026005281
bladzijde: 38375
Dossiernummer: 2026-05-29/09
Inwerkingtreding : 26 juli 2026
Deze tekst wijzigt de volgende tekst:
1971062803
```

### flemish-natural-gas-distribution-safety-decree-2026-05-29 p-a20f3de007063811cddb9c42 (context by lk-bcace21f-f640-44e8-a436-4418fcfca9f9)

```text
Inhoudstafel
HOOFDSTUK 1. - Definities en toepassingsgebied
Afdeling 1. - Definities
```

### eu-construction-products-regulation-305-2011 p-7525164ddf25a8189a7df9b1 (cited by lk-c6c22eb9-47c0-476f-b2d2-3e11f1366771)

```text
Artikel 17
Geharmoniseerde normen
1.
Geharmoniseerde normen worden vastgesteld door de in bijlage I bij Richtlijn 98/34/EG genoemde Europese normalisatie-instellingen, op grond van verzoeken (hierna „mandaten” genoemd) die de Commissie overeenkomstig artikel 6 van die richtlijn afgeeft, na raadpleging van het permanent comité voor de bouw bedoeld in artikel 64 van deze verordening (hierna „permanent comité voor de bouw” genoemd).
2.
Indien belanghebbenden betrokken zijn bij de ontwikkeling van geharmoniseerde normen in overeenstemming met dit artikel, moeten de Europese normalisatie-instellingen ervoor zorgen dat de verschillende categorieën belanghebbenden in alle stadia op een eerlijke en evenwichtige manier vertegenwoordigd zijn.
3.
Geharmoniseerde normen voorzien in de methoden en criteria om de prestaties van bouwproducten met betrekking tot hun essentiële kenmerken te beoordelen.
Indien zulks in het desbetreffende mandaat is bepaald, wordt in een geharmoniseerde norm het beoogd gebruik vermeld van de producten die eronder vallen.
Geharmoniseerde normen voorzien in voorkomend geval in minder belastende methoden dan de tests om de prestaties van bouwproducten met betrekking tot hun essentiële kenmerken te beoordelen, zonder dat daarbij de nauwkeurigheid, betrouwbaarheid en bestendigheid van de testresultaten in het gedrang komen.
4.
De Europese normalisatie-instellingen leggen in geharmoniseerde normen de toepasselijke productiecontrole in de fabriek vast, rekening houdend met de specifieke omstandigheden van het fabricageproces van het betrokken bouwproduct.
De geharmoniseerde norm omvat de technische details die nodig zijn voor de toepassing van het systeem voor de beoordeling en verificatie van de prestatiebestendigheid.
5.
De Commissie beoordeelt de conformiteit van de door de Europese normalisatie-instellingen vastgestelde geharmoniseerde normen met de betrokken mandaten.
De Commissie maakt in het Publicatieblad van de Europese Unie de lijst bekend met de referentienummers van de geharmoniseerde normen die conform de betrokken mandaten zijn.
Voor elke geharmoniseerde norm in de lijst wordt het volgende vermeld:
a)
in voorkomend geval, referentienummers van achterhaalde geharmoniseerde technische specificaties;
b)
```

### eu-construction-products-regulation-305-2011 p-82682cb35a04b6fa866b93c5 (cited by lk-c6c22eb9-47c0-476f-b2d2-3e11f1366771)

```text
begindatum van de co-existentieperiode;
c)
einddatum van de co-existentieperiode.
De Commissie maakt alle bijwerkingen van die lijst bekend.
Vanaf de begindatum van de co-existentieperiode kan een geharmoniseerde norm worden gebruikt voor het opstellen van een prestatieverklaring voor een bouwproduct dat onder deze norm valt. Nationale normalisatie-instellingen zijn verplicht de geharmoniseerde normen om te zetten overeenkomstig Richtlijn 98/34/EG.
Onverminderd de artikelen 36 tot en met 38, is vanaf de einddatum van de co-existentieperiode de geharmoniseerde norm de enige wijze voor het opstellen van een prestatieverklaring voor een bouwproduct dat onder deze norm valt.
Na afloop van de co-existentieperiode worden met elkaar strijdige nationale normen ingetrokken en beëindigen de lidstaten de geldigheid van alle met elkaar strijdige nationale bepalingen.
```

### eu-construction-products-regulation-305-2011 p-fcba70975d1bbe4067e5d859 (context by lk-c6c22eb9-47c0-476f-b2d2-3e11f1366771)

```text
Artikel 18
Formeel bezwaar tegen geharmoniseerde normen
1.
Indien een lidstaat of de Commissie van mening is dat een geharmoniseerde norm niet geheel voldoet aan de in het desbetreffende mandaat beschreven eisen, legt de betrokken lidstaat of de Commissie, na raadpleging van het permanent comité voor de bouw, de aangelegenheid met vermelding van argumenten voor aan het bij artikel 5 van Richtlijn 98/34/EG ingestelde comité. Dat comité brengt na overleg met de betrokken Europese normalisatie-instellingen onverwijld advies uit.
2.
Op basis van het advies van het bij artikel 5 van Richtlijn 98/34/EG ingestelde comité beslist de Commissie of zij de referentienummers van de betrokken geharmoniseerde norm in het Publicatieblad van de Europese Unie bekendmaakt, niet bekendmaakt, met beperkingen bekendmaakt, handhaaft, met beperkingen handhaaft of intrekt.
3.
De Commissie brengt de betrokken Europese normalisatie-instelling op de hoogte van haar beslissing en verzoekt zo nodig om herziening van de geharmoniseerde norm in kwestie.
▼M6 —————
▼B
```

### eu-construction-products-regulation-2024-3110 p-b00b697c73e5c88ab1c28501 (cited by lk-c6c22eb9-47c0-476f-b2d2-3e11f1366771)

```text
Artikel 94
Intrekking
Verordening (EU) nr. 305/2011 wordt ingetrokken met ingang van 8 januari 2026, met uitzondering van artikel 2, de artikelen 4 tot en met 9, de artikelen 11 tot en met 18, de artikelen 27 en 28, de artikelen 36 tot en met 40, de artikelen 47 tot en met 49, de artikelen 52 en 53, artikel 55, en de artikelen 60 tot en met 64 van die verordening en de bijlagen III en V daarbij, die worden ingetrokken met ingang van 8 januari 2040.
Verwijzingen naar de ingetrokken verordening gelden als verwijzingen naar deze verordening en worden gelezen volgens de in bijlage XI bij deze verordening opgenomen concordantietabel.
```

### eu-construction-products-regulation-2024-3110 p-a0e7fd422e46bd34110ee851 (cited by lk-c6c22eb9-47c0-476f-b2d2-3e11f1366771)

```text
Artikel 95
Afwijkingen en overgangsbepalingen
1. Uit hoofde van Verordening (EU) nr. 305/2011 aangewezen productcontactpunten voor de bouw worden ook geacht te zijn aangewezen uit hoofde van deze verordening.
2. Uit hoofde van Verordening (EU) nr. 305/2011 aangewezen of aangemelde TBI’s en aangemelde instanties worden ook geacht te zijn aangewezen of aangemeld uit hoofde van deze verordening. Zij worden echter opnieuw beoordeeld en aangewezen door de aanwijzende lidstaten in overeenstemming met hun periodieke herbeoordelingscyclus en uiterlijk op 8 januari 2030. De bezwaarprocedure van artikel 51, lid 5, van deze verordening is van toepassing.
3. Geharmoniseerde normen waarvan de referentienummers zijn opgenomen in de overeenkomstig artikel 17, lid 5, van Verordening (EU) nr. 305/2011 bekendgemaakte lijst en die op 8 januari 2026 van kracht zijn, blijven uit hoofde van Verordening (EU) nr. 305/2011 geldig totdat ze door de Commissie of anderszins worden ingetrokken.
4. Europese beoordelingsdocumenten waarvan de referentienummers uiterlijk op 8 januari 2026 in de overeenkomstig artikel 22 van Verordening (EU) nr. 305/2011 bekendgemaakte lijst zijn opgenomen, blijven geldig tot 9 januari 2031, tenzij ze om andere redenen zijn vervallen. Producten worden niet in de handel gebracht op basis van Europese technische beoordelingen die na 9 januari 2036 overeenkomstig die Europese beoordelingsdocumenten zijn afgegeven.
5. Wanneer een overeenkomstig artikel 5, lid 8, of artikel 6, lid 1, van deze verordening vastgestelde geharmoniseerde technische specificatie betrekking heeft op hetzelfde product en hetzelfde beoogde gebruik als een Europees beoordelingsdocument waarvan het referentienummer is opgenomen in de overeenkomstig artikel 22 van Verordening (EU) nr. 305/2011 bekendgemaakte lijst, wordt het Europees beoordelingsdocument niet langer gebruikt voor de toepassing van deze verordening en worden producten niet in de handel gebracht op basis van Europese technische beoordelingen die overeenkomstig dat Europees beoordelingsdocument zijn afgegeven.
6. Europese technische beoordelingen die zijn afgegeven op grond van Europese beoordelingsdocumenten waarvan de referentienummers op 8 januari 2026 niet in de overeenkomstig artikel 22 van Verordening (EU) nr. 305/2011 bekendgemaakte lijst zijn opgenomen, worden behandeld als verzoeken om Europese technische beoordeling in het kader van deze verordening. De administratieve overdracht vindt voor de fabrikant kosteloos plaats.
7. Certificaten, testverslagen en Europese technische beoordelingen die uit hoofde van Verordening (EU) nr. 305/2011 zijn afgegeven, kunnen worden gebruikt als technische basis om aan te tonen dat een product aan deze verordening voldoet wanneer het producttype overeenkomt met een producttype uit hoofde van deze verordening, en wanneer de vereisten en beoordelingsmethoden geldig zijn in het licht van de toepasselijke geharmoniseerde technische specificatie of het toepasselijke Europese beoordelingsdocument. Dergelijke documenten kunnen onder de voorwaarden van artikel 62 van deze verordening, die op overeenkomstige wijze worden toegepast, worden erkend.
8. Artikel 2, de artikelen 4 tot en met 9, de artikelen 11 tot en met 18, de artikelen 27 en 28, de artikelen 36 tot en met 40, de artikelen 47 tot en met 49, de artikelen 52 en 53, artikel 55, en de artikelen 60 tot en met 64 van Verordening (EU) nr. 305/2011 zijn alleen van toepassing op producten die onder de in lid 3 van dit artikel bedoelde normen vallen of op producten die onder de in lid 4 van dit artikel bedoelde Europese beoordelingsdocumenten vallen.
Voor de toepassing van artikel 5, lid 7, artikel 6, lid 1, en artikel 31, lid 2, van deze verordening worden geharmoniseerde normen waarvan de referentienummers zijn opgenomen in de overeenkomstig artikel 17, lid 5, van Verordening (EU) nr. 305/2011 bekendgemaakte lijst en die niet zijn ingetrokken, behandeld als geharmoniseerde prestatienormen.
9. De in de hoofdstukken I tot en met III vastgestelde vereisten en verplichtingen voor marktdeelnemers zijn alleen van toepassing op een bepaalde productfamilie of een bepaalde productcategorie binnen een dergelijke familie vanaf één jaar na de datum van vaststelling van een in artikel 5, lid 8, bedoelde uitvoeringshandeling die een geharmoniseerde norm verplicht stelt of een in artikel 6, lid 1, bedoelde uitvoeringshandeling die betrekking heeft op die productfamilie of -categorie, tenzij in de uitvoeringshandeling een latere toepassingsdatum is vastgesteld. Marktdeelnemers kunnen er niettemin voor kiezen die geharmoniseerde technische specificaties vanaf de inwerkingtreding ervan toe te passen door de procedure te volgen die tot een prestatie- en conformiteitsverklaring leidt.
10. Uiterlijk één jaar na de datum van toepassing van vereisten en verplichtingen met betrekking tot een bepaalde productfamilie of -categorie zoals bedoeld in lid 9 van dit artikel, schrapt de Commissie de referentienummers van geharmoniseerde normen en Europese beoordelingsdocumenten of delen daarvan, die overeenkomstig artikel 17, lid 5, en artikel 22 van Verordening (EU) nr. 305/2011 zijn bekendgemaakt, uit het Publicatieblad van de Europese Unie indien ze betrekking hebben op dezelfde productfamilie of -categorie.
```

### eu-construction-products-regulation-2024-3110 p-d092721a41fab0b38bc03787 (cited by lk-c6c22eb9-47c0-476f-b2d2-3e11f1366771)

```text
Artikel 96
Inwerkingtreding
Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie.
Zij is van toepassing met ingang van 8 januari 2026, met uitzondering van de artikelen 1 tot en met artikel 4, artikel 5, leden 1 tot en met 7, artikel 7, lid 1, artikel 9, artikel 10, artikel 12, lid 1, eerste alinea, artikel 16, lid 3, artikel 37, lid 4, artikel 63, artikel 89 en artikel 90, en bijlagen I, II, III, IV, VII, IX en X daarbij, die van toepassing zijn met ingang van 7 januari 2025, en artikel 92, dat van toepassing is met ingang van 8 januari 2027.
Deze verordening is verbindend in al haar onderdelen en is rechtstreeks toepasselijk in elke lidstaat.
Gedaan te Straatsburg, 27 november 2024.
Voor het Europees Parlement
De voorzitter
R. METSOLA
Voor de Raad
De voorzitter
BÓKA J.
(1) PB C 75 van 28.2.2023, blz. 159.
(2) Standpunt van het Europees Parlement van 10 april 2024 (nog niet in het Publicatieblad bekendgemaakt) en besluit van de Raad van 5 november 2024.
(3) Verordening (EU) nr. 305/2011 van het Europees Parlement en de Raad van 9 maart 2011 tot vaststelling van geharmoniseerde voorwaarden voor het verhandelen van bouwproducten en tot intrekking van Richtlijn 89/106/EEG van de Raad (PB L 88 van 4.4.2011, blz. 5).
(4) PB C 474 van 24.11.2021, blz. 41.
(5) Richtlijn 2014/35/EU van het Europees Parlement en de Raad van 26 februari 2014 betreffende de harmonisatie van de wetgevingen van de lidstaten inzake het op de markt aanbieden van elektrisch materiaal bestemd voor gebruik binnen bepaalde spanningsgrenzen (PB L 96 van 29.3.2014, blz. 357).
(6) Richtlijn 2014/30/EU van het Europees Parlement en de Raad van 26 februari 2014 betreffende de harmonisatie van de wetgevingen van de lidstaten inzake elektromagnetische compatibiliteit (PB L 96 van 29.3.2014, blz. 79).
(7) Richtlijn 2014/53/EU van het Europees Parlement en de Raad van 16 april 2014 betreffende de harmonisatie van de wetgevingen van de lidstaten inzake het op de markt aanbieden van radioapparatuur en tot intrekking van Richtlijn 1999/5/EG (PB L 153 van 22.5.2014, blz. 62).
(8) Richtlijn 2001/95/EG van het Europees Parlement en de Raad van 3 december 2001 inzake algemene productveiligheid (PB L 11 van 15.1.2002, blz. 4).
```

### eu-construction-products-regulation-305-2011 p-f75f403bf8766fdac31b6d2a (context by lk-c6c22eb9-47c0-476f-b2d2-3e11f1366771)

```text
Artikel 16
Identificatie van marktdeelnemers
Gedurende de in artikel 11, lid 2, bedoelde termijn delen marktdeelnemers markttoezichtautoriteiten op verzoek het volgende mee:
a)
welke marktdeelnemer hun een product heeft verstrekt;
b)
aan welke marktdeelnemer zij een product hebben verstrekt.
HOOFDSTUK IV
GEHARMONISEERDE TECHNISCHE SPECIFICATIES
```

### eu-32026d0284-nl-original p-4caf5d6600b0e7fe0009b0bb (cited by lk-c6c22eb9-47c0-476f-b2d2-3e11f1366771)

```text
Publicatieblad
van de Europese Unie
NL
L-serie
2026/284
9.2.2026
UITVOERINGSBESLUIT (EU) 2026/284 VAN DE COMMISSIE
van 6 februari 2026
tot wijziging van Uitvoeringsbesluit (EU) 2019/451 inzake de geharmoniseerde normen voor bouwproducten die zijn opgesteld ter ondersteuning van Verordening (EU) nr. 305/2011 van het Europees Parlement en de Raad
(Voor de EER relevante tekst)
DE EUROPESE COMMISSIE,
Gezien het Verdrag betreffende de werking van de Europese Unie,
Gezien Verordening (EU) nr. 305/2011 van het Europees Parlement en de Raad van 9 maart 2011 tot vaststelling van geharmoniseerde voorwaarden voor het verhandelen van bouwproducten en tot intrekking van Richtlijn 89/106/EEG van de Raad (1), en met name artikel 17, lid 5,
Overwegende hetgeen volgt:
(1)
Overeenkomstig Verordening (EU) nr. 305/2011 moeten fabrikanten de methoden en criteria van de geharmoniseerde normen waarvan de referentienummers zijn bekendgemaakt in het Publicatieblad van de Europese Unie, gebruiken om de prestaties van de onder die normen vallende bouwproducten met betrekking tot hun essentiële kenmerken te beoordelen.
(2)
De Commissie heeft het Europees Comité voor Normalisatie (CEN) bij Uitvoeringsbesluit C(2021) 5359 van de Commissie (2), zoals gewijzigd bij Uitvoeringsbesluit C(2025) 455 van de Commissie (3), verzocht om geharmoniseerde normen ter ondersteuning van Verordening (EU) nr. 305/2011 met betrekking tot voorzieningen voor ruimteverwarming op te stellen en te herzien.
(3)
Op basis van het verzoek in Uitvoeringsbesluit C(2021) 5359, zoals gewijzigd bij Uitvoeringsbesluit C(2025) 455, heeft het CEN de volgende geharmoniseerde normen herzien: EN 1:1998/A1:2007 en EN 1:1998 — Met olie gestookte ovens met verdampingsbranders; EN 15250:2007 — Accumulerende toestellen gestookt met vaste brandstof — Eisen en beproevingsmethoden; en EN 15821:2010 — Met houtblokken gestookte saunakachels — Eisen en beproevingsmethoden. De referentienummers van die normen worden bekendgemaakt in de C-reeks van het Publicatieblad van de Europese Unie (4).
```

### eu-32026d0284-nl-original p-7bab6a0adf3ffd3dd9588eeb (context by lk-c6c22eb9-47c0-476f-b2d2-3e11f1366771)

```text
(4)
De herziening van die normen heeft geleid tot de vaststelling van de herziene geharmoniseerde normen EN 1-2:2025 — Huishoudelijke branders op vloeibare brandstof — Deel 2: Met olie gestookte ovens met verdampingsbranders en schoorsteenaansluiting; EN 16510-2-5:2025 — Huishoudelijke verbrandingstoestellen voor vaste brandstoffen — Deel 2-5: Apparaten met langzame warmteafgifte; en EN 16510-2-10:2025 — Huishoudelijke verbrandingstoestellen voor vaste brandstoffen — Deel 2-10: Meervoudige saunakachels gestookt met natuurhoutblokken.
(5)
Op basis van het verzoek in Uitvoeringsbesluit C(2021) 5359, zoals gewijzigd bij Uitvoeringsbesluit C(2025) 455, heeft het CEN nieuwe geharmoniseerde norm EN 16510-2-7:2025 — Huishoudelijke verbrandingstoestellen voor vaste brandstoffen — Deel 2-7: Toestellen die gecombineerd met houtblokken en pellets worden gestookt, vastgesteld.
(6)
De Commissie is nagegaan of de drie herziene geharmoniseerde normen en de nieuwe door het CEN vastgestelde geharmoniseerde norm beantwoorden aan het in Uitvoeringsbesluit C(2021) 5359 geformuleerde verzoek en aan Verordening (EU) nr. 305/2011.
(7)
De drie herziene geharmoniseerde normen en de nieuwe door het CEN vastgestelde geharmoniseerde norm zijn in overeenstemming met Uitvoeringsbesluit C(2021) 5359, zoals gewijzigd bij Uitvoeringsbesluit C(2025) 455, en met Verordening (EU) nr. 305/2011. Daarom moeten de referentienummers van die normen worden bekendgemaakt in het Publicatieblad van de Europese Unie.
(8)
Aangezien Huishoudelijke verbrandingstoestellen voor vaste brandstoffen — Toestellen die gecombineerd met houtblokken en pellets worden gestookt onder het toepassingsgebied van twee normen vallen, EN 13240:2001 — Met vaste brandstof gestookte ruimteverwarmingen — Eisen en beproevingsmethoden (met inbegrip van de wijzigingen daarvan) en EN 14785:2006 — Huishoudelijke ruimteverwarmingstoestellen gestookt met geperst hout — Eisen en beproevingsmethoden, en aangezien zij overeenkomstig beide zijn voorzien van een CE-markering, moet worden verduidelijkt dat deze geharmoniseerde normen van toepassing blijven op deze producten tot het einde van de co-existentieperiode van EN 16510-2-7:2025 wat betreft de verplichtingen uit hoofde van Verordening (EU) nr. 305/2011.
(9)
Bij brief M/122 van 6 juli 1998 heeft de Commissie het Europees Comité voor Normalisatie (CEN) verzocht geharmoniseerde normen op te stellen ter ondersteuning van Richtlijn 89/106/EEG van de Raad (5) (“het mandaat”). Het mandaat maakt het mogelijk geharmoniseerde normen vast te stellen die op basis daarvan zijn opgesteld, met name voor permanente verankeringsvoorzieningen en veiligheidshaken.
(10)
Op basis van het mandaat heeft het CEN een nieuwe geharmoniseerde norm EN 17235:2024 voor vaste verankeringsvoorzieningen en veiligheidshaken opgesteld.
(11)
Bij Gedelegeerde Verordening (EU) 2025/695 van de Commissie (6) zijn de drempelniveaus en prestatieklassen voor permanente verankeringsvoorzieningen en veiligheidshaken vastgesteld die van toepassing zijn op producten die vallen onder EN 17235:2024 — Vaste verankeringsvoorzieningen en veiligheidshaken.
(12)
De Commissie heeft beoordeeld of EN 17235:2024 in overeenstemming is met het mandaat, Gedelegeerde Verordening (EU) 2025/695 en Verordening (EU) nr. 305/2011.
(13)
De door het CEN vastgestelde geharmoniseerde norm EN 17235:2024 is in overeenstemming met het mandaat, Gedelegeerde Verordening (EU) 2025/695 en Verordening (EU) nr. 305/2011. Daarom moet de referentie van die norm worden bekendgemaakt in het Publicatieblad van de Europese Unie.
```

### eu-32026d0284-nl-original p-0bbd34437fd40b6eaf4159d9 (context by lk-c6c22eb9-47c0-476f-b2d2-3e11f1366771)

```text
(14)
Bijlage I bij Uitvoeringsbesluit (EU) 2019/451 van de Commissie (7) bevat de referentienummers van de ter ondersteuning van Verordening (EU) nr. 305/2011 opgestelde geharmoniseerde normen. Om ervoor te zorgen dat de referentienummers van die normen in één handeling worden vermeld, moeten de referentienummers van de geharmoniseerde normen EN 1-2:2025; EN 16510-2-10:2025; EN 16510-2-5:2025; EN 16510-2-7:2025 en EN 17235:2024 in die bijlage worden opgenomen.
(15)
Overeenkomstig artikel 17, lid 5, van Verordening (EU) nr. 305/2011 moet voor elke geharmoniseerde norm die een andere geharmoniseerde norm vervangt een co-existentieperiode worden vermeld.
(16)
Uitvoeringsbesluit (EU) 2019/451 moet daarom dienovereenkomstig worden gewijzigd.
(17)
Om de fabrikanten in staat te stellen de herziene geharmoniseerde norm zo spoedig mogelijk toe te passen, moet dit besluit in werking treden op de dag van de bekendmaking ervan in het Publicatieblad van de Europese Unie,
HEEFT HET VOLGENDE BESLUIT VASTGESTELD:
```

### eu-32026d0284-nl-original p-75c638d60c421fae3afddfe9 (cited by lk-c6c22eb9-47c0-476f-b2d2-3e11f1366771)

```text
Artikel 1
Bijlage I bij Uitvoeringsbesluit (EU) 2019/451 wordt gewijzigd overeenkomstig de bijlage bij dit besluit.
```

### eu-32026d0284-nl-original p-b48186828c2f845fabb0e62a (cited by lk-c6c22eb9-47c0-476f-b2d2-3e11f1366771)

```text
Artikel 2
Dit besluit treedt in werking op de dag van de bekendmaking ervan in het Publicatieblad van de Europese Unie.
Gedaan te Brussel, 6 februari 2026.
Voor de Commissie
De voorzitter
Ursula VON DER LEYEN
(1) PB L 88 van 4.4.2011, blz. 5, ELI: http://data.europa.eu/eli/reg/2011/305/oj.
(2) Uitvoeringsbesluit C(2021) 5359 van de Commissie van 29 juli 2021 betreffende een normalisatieverzoek aan het Europees Comité voor Normalisatie met betrekking tot voorzieningen voor ruimteverwarming ter ondersteuning van Verordening (EU) nr. 305/2011 van het Europees Parlement en de Raad.
(3) Uitvoeringsbesluit C(2025) 455 van de Commissie van 28 januari 2025 tot wijziging van Uitvoeringsbesluit C(2021) 5359 wat betreft geharmoniseerde normen voor voorzieningen voor ruimteverwarming en de termijnen voor de vaststelling van die normen.
(4) Mededeling van de Commissie in het kader van de uitvoering van Verordening (EU) nr. 305/2011 van het Europees Parlement en de Raad tot vaststelling van geharmoniseerde voorwaarden voor het verhandelen van bouwproducten en tot intrekking van Richtlijn 89/106/EEG van de Raad (Bekendmaking van titels en referentienummers van geharmoniseerde normen in het kader van de harmonisatiewetgeving van de Unie) Verordening (EU) nr. 305/2011 heeft voorrang op alle daarmee strijdige bepalingen in de geharmoniseerde normen (PB C 92 van 9.3.2018, blz. 139).
(5) Richtlijn 89/106/EEG van de Raad van 21 december 1988 betreffende de onderlinge aanpassing van de wettelijke en bestuursrechtelijke bepalingen der lidstaten inzake voor de bouw bestemde producten (PB L 40 van 11.2.1989, blz. 12, ELI: http://data.europa.eu/eli/dir/1989/106/oj).
(6) Gedelegeerde Verordening (EU) 2025/695 van de Commissie van 9 april 2025 tot aanvulling van Verordening (EU) nr. 305/2011 van het Europees Parlement en de Raad door de vaststelling van drempelniveaus en prestatieklassen voor permanente verankeringsvoorzieningen en veiligheidshaken (PB L, 2025/695, 22.7.2025, ELI: http://data.europa.eu/eli/reg_del/2025/695/oj).
(7) Uitvoeringsbesluit (EU) 2019/451 van de Commissie van 19 maart 2019 inzake de geharmoniseerde normen voor bouwproducten die zijn opgesteld ter ondersteuning van Verordening (EU) nr. 305/2011 van het Europees Parlement en de Raad (PB L 77 van 20.3.2019, blz. 80, ELI: http://data.europa.eu/eli/dec_impl/2019/451/oj).
BIJLAGE
In bijlage I bij Uitvoeringsbesluit (EU) 2019/451 worden de volgende vermeldingen toegevoegd:
Nr.
Referentie van de norm
Referentie van de vervangen norm
Begindatum van de co-existentieperiode (dd.mm.jjjj.)
Einddatum van de co-existentieperiode (dd.mm.jjjj.)
```

### eu-32026d0284-nl-original p-d8c1b14ed5c0312d77b8fdb6 (cited by lk-c6c22eb9-47c0-476f-b2d2-3e11f1366771)

```text
“13.
EN 1-2:2025
Huishoudelijke branders op vloeibare brandstof — Deel 2: Met olie gestookte ovens met verdampingsbranders en schoorsteenaansluiting
EN 1:1998
Met olie gestookte kachels met verdampingsbranders en schoorsteenaansluiting
EN 1:1998/A1:2007
9.2.2026
9.2.2027
14.
EN 16510-2-5:2025
Huishoudelijke verbrandingstoestellen voor vaste brandstoffen — Deel 2-5: Apparaten met langzame warmteafgifte
EN 15250:2007
Accumulerende toestellen gestookt met vaste brandstof — Eisen en beproevingsmethoden
9.2.2026
9.2.2027
15.
EN 16510-2-7:2025
Huishoudelijke verbrandingstoestellen voor vaste brandstoffen — Deel 2-7: Toestellen die gecombineerd met houtblokken en pellets worden gestookt
Tijdens de co-existentieperiode zijn EN 13240:2001 en EN 14785:2006 van toepassing op toestellen die gecombineerd met houtblokken en pellets worden gestookt.
9.2.2026
```

### eu-32026d0284-nl-original p-9ac1d4dbf47abcc1e3ac5dcf (cited by lk-c6c22eb9-47c0-476f-b2d2-3e11f1366771)

```text
9.2.2027
16.
EN 16510-2-10:2025
Huishoudelijke verbrandingstoestellen voor vaste brandstoffen — Deel 2-10: Meervoudige saunakachels gestookt met natuurhoutblokken
EN 15821:2010
Met houtblokken gestookte saunakachels — Eisen en beproevingsmethoden
9.2.2026
9.2.2027
17.
EN 17235:2024
Vaste verankeringsvoorzieningen en veiligheidshaken
9.2.2026
9.8.2027”
ELI: http://data.europa.eu/eli/dec_impl/2026/284/oj
ISSN 1977-0758 (electronic edition)
```

### eu-construction-products-regulation-2024-3110 p-9e93fdff5ab50b23d24ec7d7 (context by lk-c6c22eb9-47c0-476f-b2d2-3e11f1366771)

```text
Artikel 93
Evaluatie
Uiterlijk op 9 januari 2033, en vervolgens ten minste om de zes jaar, voert de Commissie een evaluatie uit van deze verordening en van de bijdrage ervan aan de werking van de interne markt en de verbetering van de ecologische duurzaamheid van producten en bouwwerken en de gebouwde omgeving. Bij die evaluatie wordt onder meer gekeken naar de samenhang tussen deze verordening en Verordening (EU) 2024/1781 en naar de potentiële ecologische en economische voordelen en het effect van uitgebreide producentenverantwoordelijkheid voor fabrikanten van bepaalde bouwproducten, alsook van de terugname van overtollige en onverkochte producten op het niveau van de Unie. De Commissie evalueert tevens het effect van de toepassing van deze verordening op de marktsituatie voor verschillende categorieën gebruikte producten. De Commissie gaat na of de door de lidstaten opgelegde sancties doeltreffend zijn en of zij leiden tot versnippering van de interne markt. Indien nodig stelt de Commissie voor hoe die sancties kunnen worden geharmoniseerd.
De Commissie legt een verslag over haar belangrijkste bevindingen voor aan het Europees Parlement, de Raad, het Europees Economisch en Sociaal Comité en het Comité van de Regio’s. De lidstaten verstrekken de Commissie de nodige gegevens voor de opstelling van dat verslag.
Indien nodig gaat het verslag vergezeld van een wetgevingsvoorstel tot wijziging van de desbetreffende bepalingen van deze verordening.
```

### eu-construction-products-regulation-2024-3110 p-a15a9059c4e1af7f0f0083fe (context by lk-c6c22eb9-47c0-476f-b2d2-3e11f1366771; excerpt; retrieve the complete passage with source.passages)

```text
(9) Verordening (EU) nr. 1025/2012 van het Europees Parlement en de Raad van 25 oktober 2012 betreffende Europese normalisatie, tot wijziging van de Richtlijnen 89/686/EEG en 93/15/EEG van de Raad alsmede de Richtlijnen 94/9/EG, 94/25/EG, 95/16/EG, 97/23/EG, 98/34/EG, 2004/22/EG, 2007/23/EG, 2009/23/EG en 2009/105/EG van het Europees Parlement en de Raad en tot intrekking van Beschikking 87/95/EEG van de Raad en Besluit nr. 1673/2006/EG van het Europees Parlement en de Raad (PB L 316 van 14.11.2012, blz. 12).
(10) Besluit nr. 768/2008/EG van het Europees Parlement en de Raad van 9 juli 2008 betreffende een gemeenschappelijk kader voor het verhandelen van producten en tot intrekking van Besluit 93/465/EEG van de Raad (PB L 218 van 13.8.2008, blz. 82).
(11) Richtlijn 89/106/EEG van de Raad van 21 december 1988 betreffende de onderlinge aanpassing van de wettelijke en bestuursrechtelijke bepalingen der lidstaten inzake voor de bouw bestemde producten (PB L 40 van 11.2.1989, blz. 12).
(12) Verordening (EU) 2024/1781 van het Europees Parlement en de Raad van 13 juni 2024 betreffende de totstandbrenging van een kader voor het vaststellen van vereisten inzake ecologisch ontwerp voor duurzame producten, tot wijziging van Richtlijn (EU) 2020/1828 en Verordening (EU) 2023/1542, en tot intrekking van Richtlijn 2009/125/EG (PB L, 2024/1781, 28.6.2024, ELI: http://data.europa.eu/eli/reg/2024/1781/oj).
(13) Richtlijn 2008/98/EG van het Europees Parlement en de Raad van 19 november 2008 betreffende afvalstoffen en tot intrekking van een aantal richtlijnen (PB L 312 van 22.11.2008, blz. 3).
(14) Verordening (EG) nr. 765/2008 van het Europees Parlement en de Raad van 9 juli 2008 tot vaststelling van de eisen inzake accreditatie en tot intrekking van Verordening (EEG) nr. 339/93 (PB L 218 van 13.8.2008, blz. 30).
(15) Verordening (EU) 2019/1020 van het Europees Parlement en de Raad van 20 juni 2019 betreffende markttoezicht en conformiteit van producten en tot wijziging van Richtlijn 2004/42/EG en de Verordeningen (EG) nr. 765/2008 en (EU) nr. 305/2011 (PB L 169 van 25.6.2019, blz. 1).
(16) Verordening (EU) 2023/988 van het Europees Parlement en de Raad van 10 mei 2023 inzake algemene productveiligheid, tot wijziging van Verordening (EU) nr. 1025/2012 van het Europees Parlement en de Raad en Richtlijn (EU) 2020/1828 van het Europees Parlement en de Raad, en tot intrekking van Richtlijn 2001/95/EG van het Europees Parlement en de Raad en Richtlijn 87/357/EEG van de Raad (PB L 135 van 23.5.2023, blz. 1).
(17) PB L 123 van 12.5.2016, blz. 1.
(18) Verordening (EU) 2024/2748 van het Europees Parlement en de Raad van 9 oktober 2024 tot wijziging van de Verordeningen (EU) nr. 305/2011, (EU) 2016/424, (EU) 2016/425, (EU) 2016/426, (EU) 2023/988 en (EU) 2023/1230 inzake noodprocedures voor conformiteitsbeoordeling, vermoeden van conformiteit, vaststelling van gemeenschappelijke specificaties en markttoezicht in geval van noodsituaties op de interne markt (PB L, 2024/2748, 8.11.2024, ELI: http://data.europa.eu/eli/reg/2024/2748/oj).
(19) Verordening (EU) nr. 182/2011 van het Europees Parlement en de Raad van 16 februari 2011 tot vaststelling van de algemene voorschriften en beginselen die van toepassing zijn op de wijze waarop de lidstaten de uitoefening van de uitvoeringsbevoegdheden door de Commissie controleren (PB L 55 van 28.2.2011, blz. 13).
(20) Verordening (EU) nr. 910/2014 van het Europees Parlement en de Raad van 23 juli 2014 betreffende elektronische identificatie en vertrouwensdiensten voor elektronische transacties in de interne markt en tot intrekking van Richtlijn 1999/93/EG (PB L 257 van 28.8.2014, blz. 73).
(21) Richtlijn 2014/33/EU van het Europees Parlement en de Raad van 26 februari 2014 betreffende de harmonisatie van de wetgevingen van de lidstaten inzake liften en veiligheidscomponenten voor liften (PB L 96 van 29.3.2014, blz. 251).
(22) Richtlijn (EU) 2020/2184 van het Europees Parlement en de Raad van 16 december 2020 betreffende de kwaliteit van voor menselijke consumptie bestemd water (PB L 435 van 23.12.2020, blz. 1).
(23) Aanbeveling 2003/361/EG van de Commissie van 6 mei 2003 betreffende de definitie van kleine, middelgrote en micro-ondernemingen (PB L 124 van 20.5.2003, blz. 36).
(24) Verordening (EU) 2024/2747 van het Europees Parlement en de Raad van 9 oktober 2024 tot vaststelling van een kader van maatregelen in verband met noodsituaties op de interne markt en met de veerkracht van de interne markt en tot wijziging van Verordening (EG) nr. 2679/98 van de Raad (Verordening inzake noodsituaties op de interne markt en veerkracht van de interne markt) (PB L, 2024/2747, 8.11.2024, ELI: http://data.europa.eu/eli/reg/2024/2747/oj).
(25) Verordening (EU) 2018/1724 van het Europees Parlement en de Raad van 2 oktober 2018 tot oprichting van één digitale toegangspoort voor informatie, procedures en diensten voor ondersteuning en probleemoplossing en houdende wijziging van Verordening (EU) nr. 1024/2012 (PB L 295 van 21.11.2018, blz. 1).
(26) Richtlijn (EU) 2015/1535 van het Europees Parlement en de Raad van 9 september 2015 betreffende een informatieprocedure op het gebied van technische voorschriften en regels betreffende de diensten van de informatiemaatschappij (PB L 241 van 17.9.2015, blz. 1).
(27) Verordening (EG) nr. 1907/2006 van het Europees Parlement en de Raad van 18 december 2006 inzake de registratie en beoordeling van en de autorisatie en beperkingen ten aanzien van chemische stoffen (REACH), tot oprichting van een Europees Agentschap voor chemische stoffen, houdende wijziging van Richtlijn 1999/45/EG en houdende intrekking van Verordening (EEG) nr. 793/93 van de Raad en Verordening (EG) nr. 1488/94 van de Commissie alsmede Richtlijn 76/769/EEG van de Raad en de Richtlijnen 91/155/EEG, 93/67/EEG, 93/105/EG en 2000/21/EG van de Commissie (PB L 396 van 30.12.2006, blz. 1).
(28) Verordening (EU) 2022/2065 van het Europees Parlement en de Raad van 19 oktober 2022 betreffende een een
[... 144 more characters]
```

### eu-clp-regulation-1272-2008 p-7087a1f822f460abb6f42631 (context by lk-e69b5b28-7c94-4d96-b9e5-4fd963ef5027)

```text
▼M4
P310 | Onmiddellijk een ANTIGIFCENTRUM/arts/… raadplegen | Acute orale toxiciteit (sectie 3.1) | 1, 2, 3 | … De fabrikant/leverancier moet een geschikte bron van spoedeisend medisch advies specificeren.
Acute dermale toxiciteit (sectie 3.1) | 1, 2
Acute toxiciteit bij inademing (sectie 3.1) | 1, 2
Huidcorrosie (sectie 3.2) | 1A, 1B, 1C
Ernstig oogletsel/oogirritatie (punt 3.3) | 1
Aspiratiegevaar (sectie 3.10) | 1
P311 | Een ANTIGIFCENTRUM/arts/… raadplegen | Acute toxiciteit bij inademing (sectie 3.1) | 3 | … De fabrikant/leverancier moet een geschikte bron van spoedeisend medisch advies specificeren.
Sensibilisatie van de luchtwegen (sectie 3.4) | 1, 1A, 1B
Specifieke doelorgaantoxiciteit bij eenmalige blootstelling (sectie 3.8) | 1, 2
▼M12
P312 | Bij onwel voelen een ANTIGIFCENTRUM/arts/… raadplegen. | Acute toxiciteit bij orale blootstelling (afdeling 3.1) | 4 | …De fabrikant/leverancier moet een geschikte bron van spoedeisend medisch advies specificeren.
Acute dermale toxiciteit (afdeling 3.1) | 3, 4
Acute toxiciteit bij inademing (afdeling 3.1) | 4
Specifieke doelorgaantoxiciteit bij eenmalige blootstelling; irritatie van de luchtwegen (afdeling 3.8) | 3
Specifieke doelorgaantoxiciteit bij eenmalige blootstelling; narcotische werking (afdeling 3.8) | 3
▼M2
P313 | Een arts raadplegen. | Huidirritatie (afdeling 3.2) | 2, 3
Oogirritatie (afdeling 3.3) | 2
Huidsensibilisatie (afdeling 3.4) | 1, 1A, 1B
```

### eu-clp-regulation-1272-2008 p-a0b3355eee7dfeec6b5a7846 (cited by lk-e69b5b28-7c94-4d96-b9e5-4fd963ef5027)

```text
Mutageniteit in geslachtscellen (afdeling 3.5) | 1A, 1B, 2
Kankerverwekkendheid (afdeling 3.6) | 1A, 1B, 2
Voortplantingstoxiciteit (afdeling 3.7) | 1A, 1B, 2
Voortplantingstoxiciteit — effecten op of via lactatie (afdeling 3.7) | Aanvullende categorie
▼B
P314 | Bij onwel voelen een arts raadplegen. | Specifieke doelorgaantoxiciteit bij herhaalde blootstelling (afdeling 3.9) | 1, 2
P315 | Onmiddellijk een arts raadplegen. | Gassen onder druk (afdeling 2.5) | Sterk gekoeld vloeibaar gas
▼M12
P320 | Specifieke behandeling dringend vereist (zie … op dit etiket). | Acute toxiciteit bij inademing (afdeling 3.1) | 1, 2 | — indien onmiddellijk een antidotum moet worden toegediend. … Verwijzen naar aanvullende eerstehulpmaatregel.
P321 | Specifieke behandeling vereist (zie … op dit etiket). | Acute toxiciteit bij orale blootstelling (afdeling 3.1) | 1, 2, 3 | — indien onmiddellijk een antidotum moet worden toegediend. … Verwijzen naar aanvullende eerstehulpmaatregel.
Acute dermale toxiciteit (afdeling 3.1) | 1, 2, 3, 4 | — indien aangeraden wordt onmiddellijk maatregelen te nemen, bijvoorbeeld een specifiek reinigingsmiddel te gebruiken. … Verwijzen naar aanvullende eerstehulpmaatregel.
Acute toxiciteit bij inademing (afdeling 3.1) | 3 | — indien onmiddellijk specifieke maatregelen moeten worden genomen. … Verwijzen naar aanvullende eerstehulpmaatregel.
Huidcorrosie (afdeling 3.2) | 1, 1A, 1B, 1C | … Verwijzen naar aanvullende eerstehulpmaatregel. De fabrikant/leverancier kan in voorkomend geval een reinigingsmiddel specificeren.
Huidirritatie (afdeling 3.2) | 2
Huidsensibilisatie (afdeling 3.4) | 1, 1A, 1B
Specifieke doelorgaantoxiciteit bij eenmalige blootstelling (afdeling 3.8) | 1 | — indien onmiddellijk maatregelen moeten worden genomen. … Verwijzen naar aanvullende eerstehulpmaatregel.
▼M4 —————
▼B
P330 | De mond spoelen. | Acute orale toxiciteit (afdeling 3.1) | 1, 2, 3, 4
Huidcorrosie (afdeling 3.2) | 1A, 1B, 1C
```

### eu-clp-regulation-1272-2008 p-b61c16bc80b24b5b2bcc4854 (context by lk-e69b5b28-7c94-4d96-b9e5-4fd963ef5027)

```text
P331 | GEEN braken opwekken. | Huidcorrosie (afdeling 3.2) | 1A, 1B, 1C
Aspiratiegevaar (afdeling 3.10) | 1
▼M19
P332 | Bij huidirritatie: | Huidirritatie (afdeling 3.2) | 2 | mag weggelaten worden als P333 op het etiket staat.
▼M2
P333 | Bij huidirritatie of uitslag: | Huidsensibilisatie (afdeling 3.4) | 1, 1A, 1B
▼M12
P334 | In koud water onderdompelen [of nat verband aanbrengen]. | Pyrofore vloeistoffen (afdeling 2.9) | 1 | — de tekst tussen vierkante haakjes moet gebruikt worden voor pyrofore vloeistoffen en pyrofore vaste stoffen
Pyrofore vaste stoffen (afdeling 2.10) | 1
Stoffen en mengsels die in contact met water ontvlambare gassen ontwikkelen (afdeling 2.12) | 1, 2 | Alleen „in koud water onderdompelen” gebruiken. De tekst tussen vierkante haakjes moet niet worden gebruikt.
▼B
P335 | Losse deeltjes van de huid afvegen. | Pyrofore vaste stoffen (afdeling 2.10) | 1
Stoffen en mengsels die in contact met water ontvlambare gassen ontwikkelen (afdeling 2.12) | 1, 2
P336 | Bevroren lichaamsdelen met lauw water ontdooien. Niet wrijven. | Gassen onder druk (afdeling 2.5) | Sterk gekoeld vloeibaar gas
P337 | Bij aanhoudende oogirritatie: | Oogirritatie (afdeling 3.3) | 2
P338 | Contactlenzen verwijderen, indien mogelijk; blijven spoelen. | Huidcorrosie (afdeling 3.2) | 1A, 1B, 1C
Ernstig oogletsel/oogirritatie (afdeling 3.3) | 1
Oogirritatie (afdeling 3.3) | 2
▼M4
P340 | De persoon in de frisse lucht brengen en ervoor zorgen dat deze gemakkelijk kan ademen. | Acute toxiciteit bij inademing (sectie 3.1) | 1, 2, 3, 4
```

### eu-clp-regulation-1272-2008 p-61cd2a31e9b52b3136954791 (context by lk-e8267430-b738-4d73-8885-4a9ba23be7f3)

```text
Artikel 3
Gevaarlijke stoffen en mengsels en specificatie van de gevarenklassen
Een stof of mengsel waarvoor de criteria voor fysische gevaren, gezondheidsgevaren of milieugevaren van de delen 2 tot en met 5 van bijlage I vervuld zijn, is gevaarlijk en wordt ingedeeld in de toepasselijke gevarenklassen van die bijlage.
Indien in bijlage I de gevarenklassen onderverdeeld zijn op grond van de blootstellingsroute of de aard van de effecten, wordt de stof of het mengsel volgens die onderverdeling ingedeeld.
```

### eu-clp-regulation-1272-2008 p-d96e06a8aeaa6bdf07a449d1 (cited by lk-e8267430-b738-4d73-8885-4a9ba23be7f3)

```text
Artikel 4
Algemene indelings-, etiketterings- en verpakkingsverplichtingen
1. Fabrikanten, importeurs en downstreamgebruikers delen stoffen en mengsels in overeenkomstig titel II alvorens zij ze in de handel brengen.
2. Onverminderd de in lid 1 bedoelde verplichtingen, delen fabrikanten, producenten van voorwerpen en importeurs stoffen die niet op de markt verkrijgbaar zijn in overeenkomstig titel II:
a) indien een stof op grond van artikel 6, artikel 7, lid 1 of lid 5, artikel 17 of artikel 18 van Verordening (EG) nr. 1907/2006 moet worden geregistreerd;
b) indien een stof op grond van artikel 7, lid 2, of artikel 9 van Verordening (EG) nr. 1907/2006 moet worden aangemeld.
▼M37
3. Indien voor een stof een geharmoniseerde indeling en etikettering overeenkomstig titel V geldt op grond van een vermelding in deel 3 van bijlage VI wordt de stof overeenkomstig die vermelding ingedeeld en wordt de indeling van de stof overeenkomstig titel II voor de onder die vermelding vallende gevarenklassen, onderverdelingen, of vormen of fysische toestanden niet bepaald.
De geharmoniseerde indeling van die stof is van toepassing op alle vormen of fysische toestanden ervan, tenzij een vermelding in deel 3 van bijlage VI bepaalt dat een geharmoniseerde indeling van toepassing is op een specifieke vorm of fysische toestand van die stof.
Wanneer de stof echter ook binnen een of meer gevarenklassen of onderverdelingen daarvan valt of zich in een vorm of fysische toestand bevindt die niet onder een vermelding in bijlage VI, deel 3, valt, wordt voor die gevarenklassen, onderverdelingen en vormen of fysische toestanden de indeling van die stof bepaald overeenkomstig titel II.
▼B
4. Indien een stof of mengsel als gevaarlijk is ingedeeld, zorgen de leveranciers ervoor dat die stof of dat mengsel geëtiketteerd en verpakt wordt overeenkomstig de titels III en IV voordat zij het in de handel brengen.
5. Bij het vervullen van hun verantwoordelijkheden als bedoeld in lid 4, kunnen distributeurs de indeling van een stof of mengsel gebruiken zoals die overeenkomstig titel II door een actor in de toeleveringsketen is bepaald.
6. Bij het vervullen van hun verantwoordelijkheden als bedoeld in de leden 1 en 4, kunnen downstreamgebruikers de indeling van een stof of mengsel gebruiken zoals die overeenkomstig titel II door een actor in de toeleveringsketen is bepaald, mits zij de samenstelling van de stof of het mengsel niet wijzigen.
7. Een mengsel als bedoeld in bijlage II, deel 2, dat een stof bevat die als gevaarlijk is ingedeeld, mag niet in de handel worden gebracht, tenzij het overeenkomstig titel III is geëtiketteerd.
8. Voor de toepassing van deze verordening worden de in bijlage I, punt 2.1, bedoelde voorwerpen ingedeeld, geëtiketteerd en verpakt overeenkomstig de voorschriften voor stoffen en mengsels, voordat zij in de handel worden gebracht.
9. Leveranciers in een toeleveringsketen werken samen om aan de indelings-, etiketterings- en verpakkingsverplichtingen van deze verordening te voldoen.
10. Stoffen en mengsels worden uitsluitend in de handel gebracht indien zij voldoen aan deze verordening.
▼M37
11. Een stof of mengsel wordt alleen in de handel gebracht als een in de Unie gevestigde leverancier die op het etiket wordt vermeld, tijdens een industriële of beroepsactiviteit voldoet aan de voorschriften van deze verordening met betrekking tot de desbetreffende stoffen of het desbetreffende mengsel.
```

### eu-clp-regulation-1272-2008 p-6cae4502e68066d33c1d5a58 (context by lk-e8267430-b738-4d73-8885-4a9ba23be7f3)

```text
▼B
TITEL II
GEVARENINDELING
HOOFDSTUK 1
Inventarisatie en bestudering van informatie
```

### eu-reach-regulation-1907-2006 p-c104dc3a25c3c7fa91c1b676 (cited by lk-ed299e8f-9a50-4bc3-b6f9-647f0e92e55c)

```text
15.
wettelijk verplichte informatie;
16.
overige informatie.
7.
Alle actoren in de toeleveringsketen die overeenkomstig artikel 14 of 37 een chemischveiligheidsrapport moeten opstellen, nemen de relevante blootstellingsscenario's (met inbegrip van de gebruiks- en de blootstellingscategorieën, naargelang het geval) op in een bijlage bij het veiligheidsinformatieblad met de geïdentificeerde vormen van gebruik, waarin de specifieke omstandigheden zijn opgenomen die uit de toepassing van bijlage XI, punt 3, voortvloeien.
Elke downstreamgebruiker neemt de relevante blootstellingsscenario's op en gebruikt andere relevante informatie uit het hem verstrekte veiligheidsinformatieblad bij het opstellen van zijn eigen veiligheidsinformatieblad voor geïdentificeerde vormen van gebruik.
Elke distributeur verstrekt relevante blootstellingsscenario's en gebruikt andere relevante informatie uit het hem verstrekte veiligheidsinformatieblad bij het opstellen van zijn eigen veiligheidsinformatieblad voor vormen van gebruik waarvoor hij overeenkomstig artikel 37, lid 2, informatie heeft verstrekt.
▼M3
8.
Een veiligheidsinformatieblad wordt gratis op papier of elektronisch verstrekt uiterlijk op de datum waarop de stof of het mengsel voor het eerst is geleverd.;
▼C1
9.
De leveranciers passen het onverwijld aan in de volgende gevallen:
a)
zodra er nieuwe informatie die van invloed kan zijn op de risicobeheersmaatregelen of nieuwe informatie over de gevaren beschikbaar komt;
b)
zodra een autorisatie is verleend of geweigerd;
c)
zodra een beperking is opgelegd.
```

### eu-reach-regulation-1907-2006 p-3322fd2f0a6771672b0a6645 (context by lk-ed299e8f-9a50-4bc3-b6f9-647f0e92e55c)

```text
De nieuwe gedagtekende versie van de informatie, voorzien van de vermelding „Herziening van ... (datum)”, wordt gratis op papier of elektronisch verstrekt aan alle eerdere afnemers aan wie zij de stof of het ►M3 mengsel ◄ in de voorafgaande twaalf maanden hebben geleverd. Elke aanpassing na de registratie bevat het registratienummer.
▼M3
10.
Indien stoffen in de periode tussen de inwerkingtreding van Verordening (EG) nr. 1272/2008 en 1 december 2010 overeenkomstig die verordening worden ingedeeld, kan die indeling samen met de indeling overeenkomstig Richtlijn 67/548/EEG in het veiligheidsinformatieblad worden opgenomen.
Van 1 december 2010 tot 1 juni 2015 wordt in de veiligheidsinformatiebladen voor stoffen zowel de indeling overeenkomstig Richtlijn 67/548/EEG als die overeenkomstig Verordening (EG) nr. 1272/2008 vermeld.
Indien mengsels in de periode tussen de inwerkingtreding van Verordening (EG) nr. 1272/2008 en 1 juni 2015 overeenkomstig die verordening worden ingedeeld, kan die indeling samen met de indeling overeenkomstig Richtlijn 1999/45/EG in het veiligheidsinformatieblad worden opgenomen. Tot 1 juni 2015 wordt de indeling van stoffen of mengsels die zowel ingedeeld als geëtiketteerd zijn overeenkomstig Verordening (EG) nr. 1272/2008 evenwel samen met de indeling van de stof, het mengsel of de bestanddelen daarvan overeenkomstig Richtlijn 67/548/EEG, respectievelijk Richtlijn 1999/45/EG in het veiligheidsinformatieblad opgenomen.
▼C1
```

