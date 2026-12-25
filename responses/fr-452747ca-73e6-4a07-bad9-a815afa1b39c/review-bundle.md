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
  "detail": "run by the remote factory executor at 17577545105c976f3807cf459ccd3919d1048073"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.9,
  "detail": "run by the remote factory executor at 17577545105c976f3807cf459ccd3919d1048073"
 }
]
```

## lk-0390e07c-5232-4cca-9e3f-e27be4a882da

- inputSha256: `a897c2739008a793a859a5b050e7e118d31f9b73f573496b7fab4c8f1f35132d`
- dependencyDigests: `{}`
- passages: flemish-heritage-decree-2013/p-78768a8689465dd99a200a69 (cited), flemish-heritage-decree-2013/p-fa4777b5085532e6885425d3 (cited), flemish-heritage-decree-2013/p-1ec706e0c4d6ad30dbc56401 (context), flemish-heritage-decree-2013/p-e262affa7c0a5adcb7319a23 (context), flemish-heritage-decree-2013/p-ef9588df22ca4bfffe325d9b (cited), flemish-heritage-decree-2013/p-01b6023c81f23857cc107057 (context), flemish-heritage-decree-2013/p-807c5b5f940d34543805490c (context), flemish-heritage-decree-2013/p-2c18e5a136f8c1ae1f1cf73a (context), flemish-heritage-decree-2013/p-5851df158ca50db84d3e2603 (cited), flemish-heritage-decree-2013/p-5f334df279dbd3f3f7469f33 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0390e07c-5232-4cca-9e3f-e27be4a882da","kind":"obligation","title":"Intrusive archaeological preliminary investigation in the authorisation route of art. 5.4.6 (before the permit application): the recognised archaeologist appointed by the initiator carries it out per the execution method proposed in the authorisation request, any conditions and the code of good practice","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-decree-2013","passageId":"p-fa4777b5085532e6885425d3","versionId":"1349472","versionStart":"2019-04-01","quote":"Het archeologisch vooronderzoek met ingreep in de bodem moet worden uitgevoerd overeenkomstig de voorgestelde uitvoeringswijze in de aanvraag tot toelating, de eventuele voorwaarden van het agentschap of de erkende onroerenderfgoedgemeente en de code van goede praktijk."},{"id":"e2","sourceId":"flemish-heritage-decree-2013","passageId":"p-ef9588df22ca4bfffe325d9b","versionId":"1455667","versionStart":"2023-01-01","quote":"De door de initiatiefnemer aangestelde erkende archeoloog vraagt via het digitale platform dat het agentschap daarvoor beschikbaar stelt, aan het agentschap of in voorkomend geval aan de erkende onroerenderfgoedgemeente een toelating om een archeologisch vooronderzoek met ingreep in de bodem uit te voeren."},{"id":"e3","sourceId":"flemish-heritage-decree-2013","passageId":"p-78768a8689465dd99a200a69","versionId":"1349470","versionStart":"2019-04-01","quote":"Als het onmogelijk of juridisch, economisch of maatschappelijk onwenselijk is om voorafgaand aan het aanvragen van de omgevingsvergunning voor stedenbouwkundige handelingen of voor het verkavelen van gronden een archeologisch vooronderzoek met ingreep in de bodem uit te voeren, meldt de erkende archeoloog de resultaten van het archeologisch vooronderzoek zonder ingreep in de bodem bij het agentschap of in voorkomend geval bij de erkende onroerenderfgoedgemeente in de vorm van een archeologienota overeenkomstig onderafdeling 7 en volgt verder de procedure omschreven in die onderafdeling."},{"id":"e4","sourceId":"flemish-heritage-decree-2013","passageId":"p-5851df158ca50db84d3e2603","versionId":"1349479","versionStart":"2019-04-01","quote":"Het archeologisch vooronderzoek met ingreep in de bodem moet worden uitgevoerd overeenkomstig de uitvoeringswijze in de archeologienota waarvan akte is genomen, de eventuele voorwaarden van het agentschap of de erkende onroerenderfgoedgemeente in de aktename en de code van goede praktijk."}],"actor":{"text":"The recognised archaeologist appointed by the initiator who requested the authorisation (toelating) for the intrusive archaeological preliminary investigation under art. 5.4.6, § 1.","evidenceIds":["e1","e2"]},"action":{"text":"Carries out the intrusive archaeological preliminary investigation in accordance with the execution method proposed in the authorisation request, any conditions of the agency or the recognised heritage municipality and the code of good practice.","evidenceIds":["e1"]},"conditions":[{"text":"Applies to the route of chapter 5, section 4, subsection 3 of the decree (arts. 5.4.5 to 5.4.7, 'Verplichtingen aangestelde erkende archeoloog - Archeologisch vooronderzoek met ingreep in de bodem'): the intrusive investigation precedes the application for the environmental permit for urban-development acts or for parcelling land and is carried out under an authorisation requested under art. 5.4.6, § 1.","evidenceIds":["e2","e3"]}],"exceptions":[{"text":"Where an intrusive investigation before the permit application is impossible or legally, economically or socially undesirable, the recognised archaeologist reports the results of the non-intrusive investigation as an archaeology note under subsection 7 and follows that procedure (art. 5.4.5); the intrusive investigation is then carried out in accordance with the execution method in the acknowledged archaeology note, the conditions in the acknowledgement and the code of good practice (art. 5.4.15, held in lk-519ad82b-347a-4eb1-9c5e-e2c31aa89fa0), not with an authorisation request.","evidenceIds":["e3","e4"]}],"limitations":["Unreviewed research from archived Art. 5.4.7; version 1349472 (2019-04-01T00:00:00 to ?); batch P1-015 package rq-b805ead88cd2b27fb6742c4abec1cea5. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination.","Section headings are read from the Codex table of contents of the archived consolidation (not a quotable passage). Investigations with a view to scientific questions (chapter 5, section 5; own authorisation under art. 5.5.3) are outside this record. The code of good practice (art. 5.3.1) is not archived.","LR5 improvement 2026-12-25: actor narrowed to the recognised archaeologist appointed by the initiator (art. 5.4.6, § 1) and scope limited to the art. 5.4.6 authorisation route before the permit application, with the deferred subsection 7 route (arts. 5.4.5 and 5.4.15) stated as outside it, after two LR5 initial reviews (one MAJOR scope finding)."]}
```

## lk-2562eeb2-ccad-4bed-b1b4-3b0f37c586e2

- inputSha256: `39fcf7ade2fa075d8803a4640e3ca8bd79f996a085622a64f2ff946fb55442ba`
- dependencyDigests: `{}`
- passages: mvp-contractor-information-sheet/p-9cfea8d849d31da31e8a450b (cited), mvp-contractor-information-sheet/p-6d43f853bcb9d9c7fe0c44c9 (cited), mvp-contractor-information-sheet/p-617bd647639864e56b3e205a (cited), mvp-contractor-information-sheet/p-dac76564cedcc262e0f06524 (context), mvp-contractor-information-sheet/p-5ab7db4e0789ee47e0ddde69 (cited), mvp-contractor-information-sheet/p-80f5a5893488f50f5bd450a2 (cited), mvp-contractor-information-sheet/p-da2df13f6fb33d3ddcd407e3 (context), mvp-contractor-information-sheet/p-2357d544a5344ba4f15db658 (context), mvp-technical-ministerial-decree-2026/p-0239bd4a3f5e7803c12a6240 (context), mvp-technical-ministerial-decree-2026/p-0606e474f00fe97d63a01b4a (cited), mvp-technical-ministerial-decree-2026/p-64acc00a6cb6cabdeb957933 (cited), mvp-technical-ministerial-decree-2026/p-5a70408ba277ba7fcefa3b02 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-2562eeb2-ccad-4bed-b1b4-3b0f37c586e2","kind":"obligation","title":"Mijn VerbouwPremie contractor information sheet (published 1 June 2026): for most categories of works the contractor fills in a contractor certificate after the works, signs or stamps it (otherwise it is not valid) and hands it to the customer; the certificate is filled in by the contractor who carries out the works, which may be a subcontractor; other proof such as product labels or reports is the customer's responsibility, with which the contractor may help, and the certificates are required only for a premium application, not for a renovation loan application","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"mvp-contractor-information-sheet","passageId":"p-6d43f853bcb9d9c7fe0c44c9","quote":"Voor de meeste categorieën van werken moet u na de werken een aannemersattest invullen en aan uw klant afgeven."},{"id":"e2","sourceId":"mvp-contractor-information-sheet","passageId":"p-6d43f853bcb9d9c7fe0c44c9","quote":"Soms zijn ook andere bewijsstukken (bv. labels, rapporten) nodig, die de verantwoordelijkheid zijn van uw klant, maar\nwaarbij u uw klant kunt ondersteunen."},{"id":"e3","sourceId":"mvp-contractor-information-sheet","passageId":"p-5ab7db4e0789ee47e0ddde69","quote":"De aannemer die de werken uitvoert, vult het aannemersattest in. Het kan dus ook de onderaannemer zijn."},{"id":"e4","sourceId":"mvp-contractor-information-sheet","passageId":"p-6d43f853bcb9d9c7fe0c44c9","quote":"Enkel vereist bij een aanvraag MVP, niet bij een aanvraag MVL."},{"id":"e5","sourceId":"mvp-contractor-information-sheet","passageId":"p-9cfea8d849d31da31e8a450b","quote":"Naast facturen (en eventueel offertes), moet uw klant ook attesten en (soms) andere technische bewijsstukken aan zijn"},{"id":"e6","sourceId":"mvp-contractor-information-sheet","passageId":"p-617bd647639864e56b3e205a","quote":"aannemersattest i.v.m. plaatsing nieuwe ramen en deuren 3:"},{"id":"e7","sourceId":"mvp-contractor-information-sheet","passageId":"p-617bd647639864e56b3e205a","quote":"aannemersattest i.v.m. plaatsing nieuwe buitenmuurisolatie3:"},{"id":"e8","sourceId":"mvp-contractor-information-sheet","passageId":"p-617bd647639864e56b3e205a","quote":"aannemersattest i.v.m. plaatsing nieuwe isolatie3:"},{"id":"e9","sourceId":"mvp-contractor-information-sheet","passageId":"p-6d43f853bcb9d9c7fe0c44c9","quote":"aannemersattest i.v.m. plaatsing nieuwe dak- of zoldervloerisolat ie3:"},{"id":"e10","sourceId":"mvp-contractor-information-sheet","passageId":"p-80f5a5893488f50f5bd450a2","quote":"U bent als aannemer verplicht het aannemersattest te ondertekenen of af te stempelen, anders is het niet geldig."},{"id":"e11","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-0606e474f00fe97d63a01b4a","versionId":"1539776","versionStart":"2026-03-01","quote":"i) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken"},{"id":"e12","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-64acc00a6cb6cabdeb957933","versionId":"1539776","versionStart":"2026-03-01","quote":"c) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken"}],"actor":{"text":"The contractor who carries out the works, which may be a subcontractor.","evidenceIds":["e3"]},"action":{"text":"After the works, fills in the contractor certificate for the category of works, signs or stamps it (the sheet says it is otherwise not valid) and gives it to the customer, who adds it to the premium application.","evidenceIds":["e1","e5","e10"]},"conditions":[{"text":"Certificate forms are listed per category, among others roof or attic floor insulation, outer wall insulation, basement or floor insulation and new windows and doors.","evidenceIds":["e6","e7","e8","e9"]},{"text":"Other proof (labels, reports) is the customer's responsibility; the contractor may support the customer.","evidenceIds":["e2"]},{"text":"Law, for heat pumps and heat pump boilers only: the ministerial decree of 25 February 2026, art. 2, 1°, i) and 2°, c), lists the certificate 'door de aannemer ingevulde en ondertekende' (filled in and signed by the contractor) among the documents of the premium file. The binding requirements for the other categories of works were not read for this record.","evidenceIds":["e11","e12"]}],"exceptions":[{"text":"The certificates marked with footnote 3 are required only for a Mijn VerbouwPremie application, not for a Mijn VerbouwLening application.","evidenceIds":["e4"]}],"limitations":["Source: Flemish 'Informatieblad aannemers' for Mijn VerbouwPremie (MVP) and Mijn VerbouwLening (MVL), quotes, invoices and certificates, marked 'gepubliceerd op 1-jun-26', as archived (SHA-256 96b5ee5d…ed9b0). It is agency guidance (INSTRUCTION), not law; the binding conditions are in the Energiebesluit of 19 November 2010 (archived as flemish-energy-decree-2010), the Besluit Vlaamse Codex Wonen van 2021 and the ministerial decrees, and the guidance itself points to the agency web pages for the most recent information. Whether the sheet is still current on 9 December 2026 was not verified.","The sheet links to separate certificate forms by URL. Follow-up 10 December 2026: the forms for roof, floor and outer-wall insulation, heat pumps (residential and non-residential), heat pump boilers, asbestos roof removal, windows and doors and solar water heaters are archived (mvp-contractor-certificate-*, separate propositions); they were not compared with the sheet's links.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, building, work or person is covered, nor that anyone complies or that a premium will be granted. Empty arrays do not establish the absence of conditions or exceptions.","LR5 improvement 2026-12-25: added the sheet's statement that the contractor must sign or stamp the certificate or it is not valid (guidance), with the binding cross-reference to the signed contractor certificate of the ministerial decree of 25 February 2026, art. 2, 1°, i) and 2°, c) (heat pumps and heat pump boilers, version from 1 March 2026), and completed quotation e2, after two LR5 initial reviews (one MAJOR finding)."]}
```

## lk-48fa3b47-2d7b-48cf-835a-8be8b71e26a4

- inputSha256: `f9cbcc986988983cf170040c46dc86a5d1f3c4203b3ef53335d181b5ece0ee0a`
- dependencyDigests: `{}`
- passages: flemish-heritage-decree-2013/p-59d8f5a76b1ccc8e8ee6c2ca (context), flemish-heritage-decree-2013/p-969d98eb88b14458c4603427 (cited), flemish-heritage-decree-2013/p-c346ea6f00868d0223edb87c (context), flemish-heritage-decree-2013/p-ef9588df22ca4bfffe325d9b (context), flemish-heritage-decree-2013/p-01b6023c81f23857cc107057 (cited), flemish-heritage-decree-2013/p-7eebeb96d04eb5f7a421d170 (context), flemish-heritage-decree-2013/p-7eabe0505115ef06a717755c (cited), flemish-heritage-decree-2013/p-4abf168ae89e753d7fb1aae8 (cited), flemish-heritage-decree-2013/p-900af9c7c772191bdd534479 (cited), flemish-heritage-decree-2013/p-812599f2715b2c889604167c (context), flemish-heritage-government-decree-2014/p-e6314fb96bed4f57c3d42343 (context), flemish-heritage-government-decree-2014/p-294c085880bad5279c401a83 (cited), flemish-heritage-government-decree-2014/p-5c5171548188f49d7b1cf2f9 (context), flemish-heritage-government-decree-2014/p-18a6c9a8ac592f57fd622684 (context), flemish-heritage-government-decree-2014/p-f129009bba294cd143262132 (cited), flemish-heritage-government-decree-2014/p-e78cea73e1fb5ee9409afd44 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-48fa3b47-2d7b-48cf-835a-8be8b71e26a4","kind":"prohibition","title":"Archaeological investigation or artefact recovery authorisation","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-decree-2013","passageId":"p-969d98eb88b14458c4603427","versionId":"1349464","versionStart":"2019-04-01","quote":"Het is verboden zonder toelating van het agentschap of in voorkomend geval van de erkende onroerenderfgoedgemeente een archeologisch vooronderzoek met ingreep in de bodem, een archeologische opgraving of graafwerken uit te voeren met de bedoeling archeologische sites op te sporen en vrij te leggen of archeologische artefacten uit hun originele context te verwijderen."},{"id":"e2","sourceId":"flemish-heritage-decree-2013","passageId":"p-01b6023c81f23857cc107057","versionId":"1455667","versionStart":"2023-01-01","quote":"Als die termijn wordt overschreden, wordt de toelating geacht goedgekeurd te zijn."},{"id":"e3","sourceId":"flemish-heritage-decree-2013","passageId":"p-7eabe0505115ef06a717755c","versionId":"1455668","versionStart":"2023-01-01","quote":"In voorkomend geval geldt de aktename als toelating voor de in de archeologienota omschreven archeologische opgraving in de mate dat de vergunde werken, vermeld in artikel 5.4.1 en 5.4.2, overeenstemmen met de werken zoals omschreven in de archeologienota waarvan akte is genomen."},{"id":"e4","sourceId":"flemish-heritage-decree-2013","passageId":"p-900af9c7c772191bdd534479","versionId":"1455670","versionStart":"2023-01-01","quote":"In voorkomend geval geldt de aktename als toelating voor de in de nota omschreven archeologische opgraving in de mate dat de vergunde werken, vermeld in artikel 5.4.3, overeenstemmen met de werken zoals omschreven in de nota waarvan akte is genomen."},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-294c085880bad5279c401a83","versionId":"1361326","versionStart":"2019-04-01","quote":"Als de ingreep in de bodem van de vergunde werken afwijkt van de ingreep in de bodem van de werken, omschreven in de archeologienota waarvan akte is genomen, geldt de aktename niet als toelating voor de maatregelen die erin omschreven zijn. In voorkomend geval geldt de procedure overeenkomstig artikel 5.4.16 tot en met artikel 5.4.21 van het Onroerenderfgoeddecreet van 12 juli 2013."},{"id":"e6","sourceId":"flemish-heritage-decree-2013","passageId":"p-4abf168ae89e753d7fb1aae8","versionId":"1455669","versionStart":"2023-01-01","quote":"In voorkomend geval geldt de aktename als toelating voor het archeologisch vooronderzoek met ingreep in de bodem."},{"id":"e7","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-f129009bba294cd143262132","versionId":"1278820","versionStart":"2016-04-01","quote":"Met toepassing van artikel 5.1.4 van het Onroerenderfgoeddecreet van 12 juli 2013 en in afwijking van artikel 5.5.1 tot en met artikel 5.5.3, van dit besluit geldt voor archeologische vooronderzoeken met ingreep in de bodem en archeologische opgravingen die volgen op een toevalsvondst en uitgevoerd worden door het agentschap, een onmiddellijke toelating."}],"actor":{"text":"Person carrying out intrusive archaeological investigation, excavation or specified digging","evidenceIds":["e1"]},"action":{"text":"Obtain authorisation from the agency or recognised heritage municipality as applicable.","evidenceIds":["e1"]},"conditions":[{"text":"Archaeological purpose described in the provision; not a blanket rule for all construction digging.","evidenceIds":["e1"]},{"text":"Form of the authorisation (the prohibition itself is unchanged): an authorisation request for an intrusive preliminary investigation under art. 5.4.6 on which the agency or recognised heritage municipality does not decide within fifteen days is deemed approved (art. 5.4.6, § 2).","evidenceIds":["e2"]},{"text":"Form of the authorisation: where applicable, the acknowledgement (aktename) of an archaeology note counts as authorisation for the excavation described in it to the extent the permitted works match the works described in the acknowledged note (art. 5.4.9, fourth paragraph; for the note of the subsection 7 route, art. 5.4.17, fourth paragraph). Under the implementing Government decree of 16 May 2014 (art. 5.4.11) the acknowledgement does not count as authorisation where the ground intervention of the permitted works differs from that described in the acknowledged note; the procedure of decree arts. 5.4.16 to 5.4.21 then applies where relevant.","evidenceIds":["e3","e4","e5"]},{"text":"Form of the authorisation: in the subsection 7 route, where applicable, the acknowledgement of the archaeology note counts as authorisation for the intrusive preliminary investigation (art. 5.4.13, fourth paragraph).","evidenceIds":["e6"]},{"text":"Form of the authorisation: intrusive preliminary investigations and excavations that follow a chance find and are carried out by the agency have an immediate authorisation (implementing Government decree of 16 May 2014, art. 5.5.4, applying decree art. 5.1.4).","evidenceIds":["e7"]}],"limitations":["Unreviewed research from archived Art. 5.1.3; version 1349464 (2019-04-01T00:00:00 to ?); batch P1-015 package rq-b805ead88cd2b27fb6742c4abec1cea5. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination.","Investigations and excavations with a view to scientific questions need their own authorisation request under art. 5.5.3 (chapter 5, section 5); that procedure is not restated here. Penalty provisions for a breach of art. 5.1.3 were not read for this record.","LR5 improvement 2026-12-25: added, as forms of the authorisation and not as exemptions from the prohibition, the deemed approval of art. 5.4.6, § 2, the acknowledgement routes of arts. 5.4.9, 5.4.13 and 5.4.17 with the limit of implementing decree art. 5.4.11, and the immediate authorisation of implementing decree art. 5.5.4 after a chance find, after three LR5 initial reviews (one MAJOR finding)."]}
```

## lk-496e5b3c-98a7-422e-bb49-086c469c521a

- inputSha256: `d588645a780eac34b70d2c22885584221050231e63f08eb9d12e5fd6b81f26b2`
- dependencyDigests: `{}`
- passages: mvp-technical-ministerial-decree-2026/p-0239bd4a3f5e7803c12a6240 (context), mvp-technical-ministerial-decree-2026/p-0606e474f00fe97d63a01b4a (cited), mvp-technical-ministerial-decree-2026/p-64acc00a6cb6cabdeb957933 (context), flemish-energy-decree-2010/p-53cc2d1c60b9a94265eddfb6 (context), flemish-energy-decree-2010/p-5deac2a72663e3285c32b6ec (cited), flemish-energy-decree-2010/p-51982e1c55cac822aa1c2207 (cited), flemish-energy-decree-2010/p-81420ea41c11bbcbad85f728 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-496e5b3c-98a7-422e-bb49-086c469c521a","kind":"obligation","title":"Ministerial decree of 25 February 2026 (Mijn VerbouwPremie), art. 2, 1°, i), items 1–9 (from 1 March 2026): the application form, the contractor's filled-in and signed certificate, the invoices and other proof of a heat-pump energy premium under Energiebesluit art. 6.4.1/1/1 together contain at least the installation date, costs, kind/brand/type, thermal power, electric compressor or gas input power, the sole-central-heating declaration for air-to-water units, the label or efficiency proof and the validator's certification number (partial list; items 10–16 are held in other records)","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e3","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-0606e474f00fe97d63a01b4a","versionId":"1539776","versionStart":"2026-03-01","quote":"i) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken"},{"id":"e4","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-0606e474f00fe97d63a01b4a","versionId":"1539776","versionStart":"2026-03-01","quote":"bevatten samen minstens:"},{"id":"e5","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-0606e474f00fe97d63a01b4a","versionId":"1539776","versionStart":"2026-03-01","quote":"1) de datum waarop de warmtepomp werd geplaatst;"},{"id":"e6","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-0606e474f00fe97d63a01b4a","versionId":"1539776","versionStart":"2026-03-01","quote":"2) de kostprijs van het materiaal en de plaatsing van de warmtepomp;"},{"id":"e7","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-0606e474f00fe97d63a01b4a","versionId":"1539776","versionStart":"2026-03-01","quote":"3) de soort, het merk en het type van de geplaatste warmtepomp;"},{"id":"e8","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-0606e474f00fe97d63a01b4a","versionId":"1539776","versionStart":"2026-03-01","quote":"4) het thermisch vermogen van de geplaatste warmtepomp;"},{"id":"e9","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-0606e474f00fe97d63a01b4a","versionId":"1539776","versionStart":"2026-03-01","quote":"5) in geval van elektrische warmtepompen: het elektrisch compressorvermogen;"},{"id":"e10","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-0606e474f00fe97d63a01b4a","versionId":"1539776","versionStart":"2026-03-01","quote":"6) in geval van gaswarmtepompen: het geïnstalleerd gasvermogen;"},{"id":"e11","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-0606e474f00fe97d63a01b4a","versionId":"1539776","versionStart":"2026-03-01","quote":"7) voor lucht-waterwarmtepompen: een verklaring dat de warmtepomp de enige centrale verwarming is voor het gebouw;"},{"id":"e12","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-0606e474f00fe97d63a01b4a","versionId":"1539776","versionStart":"2026-03-01","quote":"het Europees productlabel, Europese productfiche of het Europees pakketlabel met de minimale seizoensgebonden energie-efficiëntie of een bewijs van de minimale energie-efficiëntie"},{"id":"e13","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-0606e474f00fe97d63a01b4a","versionId":"1539776","versionStart":"2026-03-01","quote":"9) het certificeringsnummer van de persoon die de kwaliteitsvolle uitvoering van de installatie valideert, vermeld op het certificaat van bekwaamheid, vermeld in artikel 8.5.1, § 1, 6° of 7°, van het Energiebesluit van 19 november 2010, zoals vermeld in 1°, g) en h);"},{"id":"e14","sourceId":"flemish-energy-decree-2010","passageId":"p-5deac2a72663e3285c32b6ec","versionId":"1536406","versionStart":"2026-01-08","quote":"Om de kwaliteit van aannemers en installateurs te garanderen wordt er op vrijwillige basis respectievelijk een certificaat van bekwaamheid ingevoerd voor de volgende categorieën van werken:"},{"id":"e15","sourceId":"flemish-energy-decree-2010","passageId":"p-5deac2a72663e3285c32b6ec","versionId":"1536406","versionStart":"2026-01-08","quote":"6° de installatie van warmtepompen, met uitzondering van ondiepe geothermische systemen, als vermeld in 7°;"},{"id":"e16","sourceId":"flemish-energy-decree-2010","passageId":"p-5deac2a72663e3285c32b6ec","versionId":"1536406","versionStart":"2026-01-08","quote":"7° de installatie van systemen voor de warmteterugwinning door ondiepe geothermische systemen op voorwaarde dat boringen zoals vermeld in artikel 6, 7°, van het VLAREL worden uitgevoerd door een erkend boorbedrijf;"},{"sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-0606e474f00fe97d63a01b4a","versionId":"1539776","versionStart":"2026-03-01","quote":"De technische eisen en nadere regels, vermeld in artikel 6.4.1/1/1, achtste en negende lid van het Energiebesluit van 19 november 2010, zijn de volgende:","id":"e17"},{"id":"e18","sourceId":"flemish-energy-decree-2010","passageId":"p-51982e1c55cac822aa1c2207","versionId":"1536406","versionStart":"2026-01-08","quote":"De certificaten die overeenkomstig de criteria van de richtlijn (EU) 2018/2001 werden uitgevaardigd door een door een ander gewest of een andere Europese lidstaat daarvoor gemachtigde instantie, zijn gelijkwaardig aan een certificaat van bekwaamheid dat werd afgeleverd door de instantie, vermeld in het eerste lid."}],"actor":{"text":"The contractor who fills in and signs the certificate, together with the applicant (application form, invoices and other proof).","evidenceIds":["e3"]},"action":{"text":"For the specified premium route, the application form, contractor's signed certificate, invoices and other proof together contain items 1–9: installation date, costs, kind/brand/type, thermal power, applicable electric compressor or gas input power, sole-central-heating declaration for air-to-water, applicable label or efficiency proof, and validator certification number. This is a partial checklist, not all dossier requirements.","evidenceIds":["e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13"]},"conditions":[{"text":"Item 9) is the certification number on the validator's certificate of competence under art. 8.5.1, § 1, 6° or 7° of the Energiebesluit, as referred to in art. 2, 1°, g) and h). The validator requirement of g) and h) itself is held in lk-5d754906-0da6-49f9-aeff-02812bbf8afc (conditions) and is not restated here.","evidenceIds":["e13"]},{"text":"The certificates of competence of art. 8.5.1, § 1 of the Energiebesluit are voluntary; 6° covers installing heat pumps other than shallow geothermal systems and 7° heat recovery by shallow geothermal systems, on condition that the drillings referred to in art. 6, 7° of VLAREL are carried out by a recognised drilling company. Under § 2, second paragraph, certificates issued under the criteria of Directive (EU) 2018/2001 by a body authorised for that purpose by another region or another EU Member State are equivalent to a certificate of competence issued by the authorised Flemish body.","evidenceIds":["e14","e15","e16","e18"]},{"text":"Applies to the specific energy-premium route under art. 6.4.1/1/1 and the heat pumps covered by art. 2, 1°; not a universal obligation for every installation, housing scheme or customer. Applicant eligibility and date must be determined separately.","evidenceIds":["e17","e3","e14"]}],"limitations":["Source: Flemish ministerial decree of 25 February 2026 on the rules and technical requirements under the Energiebesluit of 19 November 2010 and art. 5.189 of the Besluit Vlaamse Codex Wonen van 2021 (Mijn VerbouwPremie), Codex Vlaanderen open data, as archived (SHA-256 905c71fa…0e0436); Codex dates the cited article versions from 1 March 2026 with no end date. The authentic Belgian Official Gazette text and any later amendment were not verified.","Items 10) to 16) of the list are in the following passage p-64acc00a6cb6cabdeb957933 and are held in other records: 10) and 11) (air-to-air cooling sheet and declaration) in lk-6f2f05d8-a0e9-4d11-9334-10a67374926d, 12) (55 °C declaration) in lk-71271c4c-5c54-46c2-99d6-86015e774db1, and 13) to 16) (replacement of electric resistance heating, areas without a gas network, validator certificate declaration, refrigerant) in lk-5d754906-0da6-49f9-aeff-02812bbf8afc. Follow-up 10 December 2026: art. 8.5.1, § 1 of the Energiebesluit (flemish-energy-decree-2010, version from 8 January 2026) is quoted for what 6° and 7° cover; how the certificates are issued (§§ 2 to 7, seven-year validity) was read but not turned into claims, except the equivalence of § 2, second paragraph.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, building, work or person is covered, nor that anyone complies or that a premium will be granted. Empty arrays do not establish the absence of conditions or exceptions.","Items 7) and 9) are elaborated in lk-5d754906-0da6-49f9-aeff-02812bbf8afc and item 8) (label or efficiency proof under annex 1) in lk-2012e33e-179e-4109-979d-ad65cd9fa16c; check those and the records named for items 10) to 16) before representing a complete checklist. The housing-premium route requires separate review; no general certification mandate.","LR5 improvement 2026-12-25: narrowed to the file-data requirement of art. 2, 1°, i): the validator-certificate requirement of g) and h), which is also held as law in lk-5d754906-0da6-49f9-aeff-02812bbf8afc, was removed and is cross-referenced (quotations of g) and h) dropped), item 9) and the 7° wording were quoted in full, and the equivalence of Energiebesluit art. 8.5.1, § 2, second paragraph, was added, after two LR5 initial reviews (one MAJOR atomicity finding)."]}
```

## lk-4baedb0c-4cdc-44a7-a8c0-112f40c34b72

- inputSha256: `1218296ed8043dbc64e301ce7e86c6c584a3e896dd93ae3d2a5180976fef5484`
- dependencyDigests: `{}`
- passages: flemish-heritage-decree-2013/p-5851df158ca50db84d3e2603 (cited), flemish-heritage-decree-2013/p-5f334df279dbd3f3f7469f33 (cited), flemish-heritage-decree-2013/p-c935197ffa0a20ffb6494412 (context), flemish-heritage-decree-2013/p-807c5b5f940d34543805490c (context), flemish-heritage-decree-2013/p-78768a8689465dd99a200a69 (cited), flemish-heritage-decree-2013/p-fa4777b5085532e6885425d3 (context), flemish-heritage-decree-2013/p-935a8ae7415825bc013c553e (context), flemish-heritage-decree-2013/p-b00934c8434ed57c31128115 (cited), flemish-heritage-decree-2013/p-2c18e5a136f8c1ae1f1cf73a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4baedb0c-4cdc-44a7-a8c0-112f40c34b72","kind":"obligation","title":"Subsection 7 (deferred) archaeology route: after the intrusive preliminary investigation carried out under an acknowledged archaeology note, the recognised archaeologist notifies a note to the agency or recognised heritage municipality","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-decree-2013","passageId":"p-5f334df279dbd3f3f7469f33","versionId":"1349480","versionStart":"2019-04-01","quote":"Na het beëindigen van het archeologisch vooronderzoek met ingreep in de bodem meldt de erkende archeoloog een nota aan het agentschap of in voorkomend geval aan de erkende onroerenderfgoedgemeente."},{"id":"e2","sourceId":"flemish-heritage-decree-2013","passageId":"p-5f334df279dbd3f3f7469f33","versionId":"1349480","versionStart":"2019-04-01","quote":"Als de nota betrekking heeft op percelen die op het grondgebied van meerdere gemeenten liggen, meldt de erkende archeoloog de nota aan het agentschap."},{"id":"e3","sourceId":"flemish-heritage-decree-2013","passageId":"p-78768a8689465dd99a200a69","versionId":"1349470","versionStart":"2019-04-01","quote":"Als het onmogelijk of juridisch, economisch of maatschappelijk onwenselijk is om voorafgaand aan het aanvragen van de omgevingsvergunning voor stedenbouwkundige handelingen of voor het verkavelen van gronden een archeologisch vooronderzoek met ingreep in de bodem uit te voeren, meldt de erkende archeoloog de resultaten van het archeologisch vooronderzoek zonder ingreep in de bodem bij het agentschap of in voorkomend geval bij de erkende onroerenderfgoedgemeente in de vorm van een archeologienota overeenkomstig onderafdeling 7 en volgt verder de procedure omschreven in die onderafdeling."},{"id":"e4","sourceId":"flemish-heritage-decree-2013","passageId":"p-b00934c8434ed57c31128115","versionId":"1349476","versionStart":"2019-04-01","quote":"In het geval dat er alleen een archeologisch vooronderzoek zonder ingreep in de bodem plaatsvond omdat een archeologisch vooronderzoek met ingreep in de bodem onmogelijk of juridisch, economisch of maatschappelijk onwenselijk was voorafgaand aan het aanvragen van de omgevingsvergunning voor stedenbouwkundige handelingen of voor het verkavelen van gronden"},{"id":"e5","sourceId":"flemish-heritage-decree-2013","passageId":"p-5851df158ca50db84d3e2603","versionId":"1349479","versionStart":"2019-04-01","quote":"Het archeologisch vooronderzoek met ingreep in de bodem moet worden uitgevoerd overeenkomstig de uitvoeringswijze in de archeologienota waarvan akte is genomen, de eventuele voorwaarden van het agentschap of de erkende onroerenderfgoedgemeente in de aktename en de code van goede praktijk."}],"actor":{"text":"Recognised archaeologist","evidenceIds":["e1","e2"]},"action":{"text":"Notify agency or recognised heritage municipality of the note after completion of intrusive preliminary investigation.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Applies only in the procedure of chapter 5, section 4, subsection 7 of the decree: an intrusive preliminary investigation before the permit application was impossible or legally, economically or socially undesirable, only a non-intrusive investigation took place and the recognised archaeologist reported an archaeology note under art. 5.4.12 (art. 5.4.5); the intrusive investigation was then carried out in accordance with the acknowledged archaeology note (art. 5.4.15). In the ordinary route the preliminary investigation ends instead with an archaeology note under art. 5.4.8 (held in lk-e0c76551-7c7b-4dd1-9c14-01a05f4fc731).","evidenceIds":["e3","e4","e5"]}],"exceptions":[{"text":"For parcels in multiple municipalities notify agency.","evidenceIds":["e1","e2"]}],"timing":[{"text":"After completion.","evidenceIds":["e1","e2"]}],"limitations":["Unreviewed research from archived Art. 5.4.16; version 1349480 (2019-04-01T00:00:00 to ?); batch P1-015 package rq-662d19409f7ba5adf5b9fa4c7367f369. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination.","Outside this record: the minimum content of the note and what it may provide (art. 5.4.16, second and third paragraphs, and the additional items of the implementing Government decree of 16 May 2014, art. 5.4.9), and the acknowledgement of the note by the agency or municipality within fifteen days, with deemed acknowledgement and the acknowledgement counting as authorisation for the excavation (art. 5.4.17).","LR5 improvement 2026-12-25: the record is limited to the subsection 7 route (arts. 5.4.5, 5.4.12 and 5.4.15) and distinguished from the ordinary art. 5.4.8 note, and the note content and acknowledgement are stated as outside it, after three LR5 initial reviews (one MAJOR scope finding)."]}
```

## lk-5f137c2a-e16a-4e31-959b-4bb75355dcd1

- inputSha256: `6b4ee0a9719fd27ba7875e1db7370e949ae8c1c6889ba53c225d134075c238a7`
- dependencyDigests: `{}`
- passages: mvp-technical-ministerial-decree-2026/p-0239bd4a3f5e7803c12a6240 (context), mvp-technical-ministerial-decree-2026/p-0606e474f00fe97d63a01b4a (cited), mvp-technical-ministerial-decree-2026/p-64acc00a6cb6cabdeb957933 (context), mvp-technical-ministerial-decree-2026/p-ecff76706f78f9991acda914 (cited), mvp-technical-ministerial-decree-2026/p-d2ce736bf1a1c320abb08c75 (cited), mvp-technical-ministerial-decree-2026/p-2c44e5eada698716c7a4b1b3 (context), eu-space-heater-energy-labelling-regulation-811-2013/p-2928962c9debe07e05ffe779 (context), eu-space-heater-energy-labelling-regulation-811-2013/p-4ae78f30e0408e3636616760 (cited), eu-space-heater-energy-labelling-regulation-811-2013/p-6b0036df3de498e8edde146c (context), eu-space-heater-energy-labelling-regulation-811-2013/p-991d66d7a7de8d4b036dfd58 (context), eu-space-heater-energy-labelling-regulation-811-2013/p-7797db7034d65a09fb7ba485 (cited), eu-space-heater-energy-labelling-regulation-811-2013/p-a9dbe9bec59dbc1b5ab3a622 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5f137c2a-e16a-4e31-959b-4bb75355dcd1","kind":"threshold","title":"Ministerial decree of 25 February 2026 (Mijn VerbouwPremie), art. 2, 1°, a)-f) and annex 1 (from 1 March 2026): for the energy premium an air-to-water heat pump is the only central heating of the dwelling or building; a hybrid air-to-water heat pump combines a new electric air-to-water heat pump with a new or existing gas condensing boiler on the same emitters and a common control; an air-to-air heat pump may not be used for active cooling (a cooling function must be irreversibly disabled; software limits do not count) unless it is the only central heating and the building is fully fossil-free on the application date; heat pumps meet the annex 1 minimum per output class (ground-source label A++ up to 70 kW and 150 % ≤ ηs above; air-to-water label A+ up to 70 kW and 123 % ≤ ηs above; air-to-air label A+ up to 12 kW and 137 % ≤ ηs above, or 160 % without a combined label; hybrid package 110 % ≤ ηs) and heat is emitted at no more than 55 °C","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-0606e474f00fe97d63a01b4a","versionId":"1539776","versionStart":"2026-03-01","quote":"a) de lucht-waterwarmtepomp inclusief eventuele geïntegreerde weerstandsverwarming voor legionellabescherming is de enige centrale verwarming voor de premiewoning"},{"id":"e2","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-0606e474f00fe97d63a01b4a","versionId":"1539776","versionStart":"2026-03-01","quote":"b) de hybride lucht-waterwarmtepomp is de combinatie van een nieuwe elektrische lucht-waterwarmtepomp die minstens gebruikt wordt voor ruimteverwarming, met een nieuwe of bestaande gascondensatieketel, aangesloten op hetzelfde afgiftesysteem, die beiden worden aangestuurd met een gemeenschappelijke regeling"},{"id":"e3","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-0606e474f00fe97d63a01b4a","versionId":"1539776","versionStart":"2026-03-01","quote":"c) de lucht-luchtwarmtepomp kan niet worden gebruikt voor actieve koeling. Als de lucht-luchtwarmtepomp over een actieve koelfunctie beschikt, moet de actieve koelfunctie onomkeerbaar uitgeschakeld zijn."},{"id":"e4","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-0606e474f00fe97d63a01b4a","versionId":"1539776","versionStart":"2026-03-01","quote":"Als zijnde onomkeerbaar wordt niet beschouwd een softwarematige of andere tijdelijke manier van begrenzing;"},{"id":"e5","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-0606e474f00fe97d63a01b4a","versionId":"1539776","versionStart":"2026-03-01","quote":"d) in afwijking van 1°, c), mag de lucht-luchtwarmtepomp enkel gebruikt worden voor actieve koeling als deze lucht-luchtwarmtepomp de enige centrale verwarming is"},{"id":"e6","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-0606e474f00fe97d63a01b4a","versionId":"1539776","versionStart":"2026-03-01","quote":"volledig fossielvrij is op de datum van de premieaanvraag;"},{"id":"e7","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-0606e474f00fe97d63a01b4a","versionId":"1539776","versionStart":"2026-03-01","quote":"e) de warmtepomp voldoet aan de minimale energie-efficiëntie eisen, zoals bepaald in bijlage 1 bij dit besluit;"},{"id":"e8","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-0606e474f00fe97d63a01b4a","versionId":"1539776","versionStart":"2026-03-01","quote":"f) de warmteafgifte moet gebeuren via een systeem met een maximale afgiftetemperatuur van 55° C;"},{"id":"e9","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-d2ce736bf1a1c320abb08c75","versionId":"1539784","versionStart":"2026-03-01","quote":"2. Lucht/water A+ A+ 123% <= Ns*"},{"id":"e10","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-d2ce736bf1a1c320abb08c75","versionId":"1539784","versionStart":"2026-03-01","quote":"3. Lucht/lucht A+ 137% <= Ns**"},{"id":"e11","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-d2ce736bf1a1c320abb08c75","versionId":"1539784","versionStart":"2026-03-01","quote":"4. Hybride lucht/water 110% <= Ns*** 110% <= Ns*** 110% <= Ns***"},{"id":"e12","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-d2ce736bf1a1c320abb08c75","versionId":"1539784","versionStart":"2026-03-01","quote":"waarvoor geen Europees productlabel voor de combinatie van buiten- en binnenunits beschikbaar is de minimumeis voor verwarming 160% <= Ns"},{"id":"e13","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-d2ce736bf1a1c320abb08c75","versionId":"1539784","versionStart":"2026-03-01","quote":"Een eventueel zonthermisch systeem wordt niet beschouwd voor het behalen van deze minimale seizoensgebonden energie-efficiëntie."},{"id":"e14","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-0606e474f00fe97d63a01b4a","versionId":"1539776","versionStart":"2026-03-01","quote":"De technische eisen en nadere regels, vermeld in artikel 6.4.1/1/1, achtste en negende lid van het Energiebesluit van 19 november 2010, zijn de volgende:"},{"id":"e15","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-ecff76706f78f9991acda914","versionId":"1539784","versionStart":"2026-03-01","quote":"Minimaal Europees productlabel voor"},{"id":"e16","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-ecff76706f78f9991acda914","versionId":"1539784","versionStart":"2026-03-01","quote":"Type warmtepomp <= 12 kW > 12kW & <= 70 kW > 70 kW"},{"id":"e17","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-ecff76706f78f9991acda914","versionId":"1539784","versionStart":"2026-03-01","quote":"1.Geothermisch A++ A++ 150% <= Ns*"},{"id":"e18","sourceId":"eu-space-heater-energy-labelling-regulation-811-2013","passageId":"p-4ae78f30e0408e3636616760","quote":"ruimteverwarmingstoestellen en combinatieverwarmingstoestellen met een nominale warmteafgifte van ≤ 70 kW, pakketten van ruimteverwarmingstoestellen ≤ 70 kW"},{"id":"e19","sourceId":"eu-space-heater-energy-labelling-regulation-811-2013","passageId":"p-7797db7034d65a09fb7ba485","quote":"Seizoensgebonden energie-efficiëntieklasse voor ruimteverwarming van lagetemperatuur-warmtepompen en ruimteverwarmingstoestellen met warmtepomp voor lagetemperatuur-toepassingen"},{"id":"e20","sourceId":"eu-space-heater-energy-labelling-regulation-811-2013","passageId":"p-7797db7034d65a09fb7ba485","quote":"A++ | 150 ≤ ηs < 175"},{"id":"e21","sourceId":"eu-space-heater-energy-labelling-regulation-811-2013","passageId":"p-7797db7034d65a09fb7ba485","quote":"A+ | 123 ≤ ηs < 150"}],"actor":{"text":"The heat pump for which a Mijn VerbouwPremie energy premium under art. 6.4.1/1/1 of the Energiebesluit is requested (in practice its installer and the applicant).","evidenceIds":["e14"]},"action":{"text":"Meets the technical requirements of art. 2, 1°: sole central heating (air-to-water), the hybrid configuration, no active cooling for air-to-air units except as sole central heating in a fossil-free building, annex 1 minimum efficiency and a maximum emission temperature of 55 °C.","evidenceIds":["e1","e2","e3","e5","e7","e8"]},"conditions":[{"text":"Irreversible disabling of cooling can only be shown by 'reversible' not being a product option or the unit being non-reversible as standard; software or other temporary limits do not count.","evidenceIds":["e3","e4"]},{"text":"The exception for active cooling requires the air-to-air heat pump to be the sole central heating and the building to be fully fossil-free on the premium application date.","evidenceIds":["e5","e6"]}],"quantities":[{"text":"Annex 1 minimum European label or seasonal space-heating efficiency, by heat pump output (columns ≤ 12 kW, > 12 kW and ≤ 70 kW, > 70 kW): ground-source A++, A++, 150 % ≤ ηs; air-to-water A+, A+, 123 % ≤ ηs; air-to-air A+ up to 12 kW and 137 % ≤ ηs above (the row shows one label and two efficiency cells), or 160 % ≤ ηs where no EU label for the outdoor/indoor combination exists; hybrid air-to-water package 110 % ≤ ηs in every column, solar thermal not counted. Maximum emission temperature 55 °C.","evidenceIds":["e8","e9","e10","e11","e12","e13","e15","e16","e17"]},{"text":"Context from Regulation (EU) No 811/2013 as published: its labels cover space heaters and packages up to 70 kW, and for low-temperature heat pumps class A+ starts at ηs 123 % and A++ at 150 %, the values the > 70 kW column uses for air-to-water and ground-source heat pumps.","evidenceIds":["e18","e19","e20","e21"]}],"limitations":["Source: Flemish ministerial decree of 25 February 2026 on the rules and technical requirements under the Energiebesluit of 19 November 2010 and art. 5.189 of the Besluit Vlaamse Codex Wonen van 2021 (Mijn VerbouwPremie), Codex Vlaanderen open data, as archived (SHA-256 905c71fa…0e0436); Codex dates the cited article versions from 1 March 2026 with no end date. The authentic Belgian Official Gazette text and any later amendment were not verified.","Follow-up 10 December 2026: the table header and row 1 (passage p-ecff76706f78f9991acda914) were read. The columns are heat pump output classes (≤ 12 kW, > 12 kW and ≤ 70 kW, > 70 kW), not building types; the earlier reading of 123 % and 137 % as general minima was corrected to label requirements up to 70 kW (12 kW for air-to-air units) and efficiency requirements above. The air-to-air row is read from the extraction's cell order. Regulation 811/2013 (eu-space-heater-energy-labelling-regulation-811-2013) is archived as published; its amendments and the label rules for air-to-air units (Regulation 626/2011, not archived) were not checked.","The premium amounts and the categories of applicants are in art. 6.4.1/1/1 of the Energiebesluit (flemish-energy-decree-2010); they are not part of this proposition.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, building, work or person is covered, nor that anyone complies or that a premium will be granted. Empty arrays do not establish the absence of conditions or exceptions.","LR5 improvement 2026-12-25: split. The hybrid definition of art. 2, 1°, b) (with the best-efficiency control selection) is now held in lk-698ea4c1-5b9d-4485-ae72-2f5e977082fd and the 55 °C emission requirement of f) with its declaration i), 12) in lk-71271c4c-5c54-46c2-99d6-86015e774db1. The other parts are already held as law in ACTIVE records and are not restated in a successor: a) (sole central heating of an air-to-water heat pump) in lk-5d754906-0da6-49f9-aeff-02812bbf8afc, c) and d) (air-to-air active cooling) in lk-6f2f05d8-a0e9-4d11-9334-10a67374926d, and e) with annex 1 (including the footnote bases 813/2013, COP/2.5 and 206/2012) in lk-2012e33e-179e-4109-979d-ad65cd9fa16c. This record keeps its earlier text unchanged as history."],"lifecycle":{"state":"SPLIT","reason":"Compound record bundling the independently amendable technical requirements of art. 2, 1°, a) to f) of the ministerial decree of 25 February 2026, with different subjects; parts c)/d) and e) were also held in other ACTIVE records. LR5 initial review. Original meaning kept unchanged.","successorIds":["lk-698ea4c1-5b9d-4485-ae72-2f5e977082fd","lk-71271c4c-5c54-46c2-99d6-86015e774db1"]}}
```

## lk-698ea4c1-5b9d-4485-ae72-2f5e977082fd

- inputSha256: `6428fa6186f36a34e574a98cc5521afa32615a58886077aa90e849ccbc6d2c7d`
- dependencyDigests: `{}`
- passages: mvp-technical-ministerial-decree-2026/p-0239bd4a3f5e7803c12a6240 (context), mvp-technical-ministerial-decree-2026/p-0606e474f00fe97d63a01b4a (cited), mvp-technical-ministerial-decree-2026/p-64acc00a6cb6cabdeb957933 (context), mvp-technical-ministerial-decree-2026/p-785b981678b3fbf508619d1c (cited), mvp-technical-ministerial-decree-2026/p-2c44e5eada698716c7a4b1b3 (cited), mvp-technical-ministerial-decree-2026/p-ecff76706f78f9991acda914 (context), mvp-technical-ministerial-decree-2026/p-5a4c2e1b8e259c7b110d8d88 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-698ea4c1-5b9d-4485-ae72-2f5e977082fd","kind":"definition","title":"Ministerial decree of 25 February 2026 (Mijn VerbouwPremie), art. 2, 1°, b) (from 1 March 2026): for the energy premium a hybrid air-to-water heat pump is the combination of a new electric air-to-water heat pump used at least for space heating with a new or existing gas condensing boiler, connected to the same emission system, both driven by a common control that selects the generator or generators with the best efficiency","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-0606e474f00fe97d63a01b4a","versionId":"1539776","versionStart":"2026-03-01","quote":"De technische eisen en nadere regels, vermeld in artikel 6.4.1/1/1, achtste en negende lid van het Energiebesluit van 19 november 2010, zijn de volgende:"},{"id":"e2","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-0606e474f00fe97d63a01b4a","versionId":"1539776","versionStart":"2026-03-01","quote":"1° wat betreft de warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 4°, van het Energiebesluit van 19 november 2010:"},{"id":"e3","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-0606e474f00fe97d63a01b4a","versionId":"1539776","versionStart":"2026-03-01","quote":"b) de hybride lucht-waterwarmtepomp is de combinatie van een nieuwe elektrische lucht-waterwarmtepomp die minstens gebruikt wordt voor ruimteverwarming, met een nieuwe of bestaande gascondensatieketel, aangesloten op hetzelfde afgiftesysteem, die beiden worden aangestuurd met een gemeenschappelijke regeling die de opwekker of opwekkers met het beste rendement selecteert;"},{"id":"e9","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-2c44e5eada698716c7a4b1b3","versionId":"1539783","versionStart":"2026-03-01","quote":"Dit besluit treedt in werking op 1 maart 2026."},{"id":"e10","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-785b981678b3fbf508619d1c","versionId":"1539782","versionStart":"2026-03-01","quote":"blijven van toepassing op de premie-aanvragen die zijn aangevraagd voor 1 maart 2026."}],"actor":{"text":"The hybrid air-to-water heat pump for which a Mijn VerbouwPremie energy premium under art. 6.4.1/1/1 of the Energiebesluit is requested (in practice its installer and the applicant).","evidenceIds":["e1","e2"]},"action":{"text":"Qualifies as a hybrid air-to-water heat pump only as the combination of a new electric air-to-water heat pump used at least for space heating with a new or existing gas condensing boiler, connected to the same emission system, both driven by a common control that selects the generator or generators with the best efficiency.","evidenceIds":["e3"]},"timing":[{"text":"The ministerial decree of 25 February 2026 is in force on 1 March 2026 (art. 9); the provisions of the ministerial decree of 26 June 2025 remain applicable to premium applications made before 1 March 2026 (art. 8), which are not read for this proposition.","evidenceIds":["e9","e10"]}],"limitations":["Source: Flemish ministerial decree of 25 February 2026 on the rules and technical requirements under the Energiebesluit of 19 November 2010 and art. 5.189 of the Besluit Vlaamse Codex Wonen van 2021 (Mijn VerbouwPremie), Codex Vlaanderen open data, as archived (SHA-256 905c71fa…0e0436); Codex dates the cited article versions from 1 March 2026 with no end date. The authentic Belgian Official Gazette text and any later amendment were not verified.","Art. 2, 1° of the 2026 decree sets the rules for the heat pumps of Energiebesluit art. 6.4.1/1/1, first paragraph, 2° to 4°; which premium route a given application falls under depends on the applicant and the application date and was not established here. The premium amounts and categories of applicants are in art. 6.4.1/1/1 of the Energiebesluit and are not part of this proposition.","The minimum package efficiency of a hybrid air-to-water heat pump (annex 1: European package label with at least 110 %, solar thermal not counted) is held in lk-2012e33e-179e-4109-979d-ad65cd9fa16c, not here.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, building, work or person is covered, nor that anyone complies or that a premium will be granted. Empty arrays do not establish the absence of conditions or exceptions.","LR5 improvement 2026-12-25: split from lk-5f137c2a-e16a-4e31-959b-4bb75355dcd1 (art. 2, 1°, a) to f)), whose independently amendable requirements with different subjects were bundled (LR5 initial review, MAJOR atomicity finding); this record holds point b), quoted in full including the best-efficiency selection by the common control."],"relationships":[{"type":"SPLIT_FROM","target":"lk-5f137c2a-e16a-4e31-959b-4bb75355dcd1","evidenceIds":["e3"],"note":"Atomic successor for the hybrid air-to-water heat pump definition of art. 2, 1°, b)."}]}
```

## lk-71271c4c-5c54-46c2-99d6-86015e774db1

- inputSha256: `00414f23006ea8bbd63343a369a9de5aeb849b57abc2d9d6615082805b96b073`
- dependencyDigests: `{}`
- passages: mvp-technical-ministerial-decree-2026/p-0239bd4a3f5e7803c12a6240 (context), mvp-technical-ministerial-decree-2026/p-0606e474f00fe97d63a01b4a (cited), mvp-technical-ministerial-decree-2026/p-64acc00a6cb6cabdeb957933 (cited), mvp-technical-ministerial-decree-2026/p-5a70408ba277ba7fcefa3b02 (context), mvp-technical-ministerial-decree-2026/p-785b981678b3fbf508619d1c (cited), mvp-technical-ministerial-decree-2026/p-2c44e5eada698716c7a4b1b3 (cited), mvp-technical-ministerial-decree-2026/p-ecff76706f78f9991acda914 (context), mvp-technical-ministerial-decree-2026/p-5a4c2e1b8e259c7b110d8d88 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-71271c4c-5c54-46c2-99d6-86015e774db1","kind":"threshold","title":"Ministerial decree of 25 February 2026 (Mijn VerbouwPremie), art. 2, 1°, f) and i), 12) (from 1 March 2026): for the heat-pump energy premium the heat is emitted via a system with a maximum emission temperature of 55 °C, and the application file contains a declaration that it is","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-0606e474f00fe97d63a01b4a","versionId":"1539776","versionStart":"2026-03-01","quote":"De technische eisen en nadere regels, vermeld in artikel 6.4.1/1/1, achtste en negende lid van het Energiebesluit van 19 november 2010, zijn de volgende:"},{"id":"e2","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-0606e474f00fe97d63a01b4a","versionId":"1539776","versionStart":"2026-03-01","quote":"1° wat betreft de warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 4°, van het Energiebesluit van 19 november 2010:"},{"id":"e3","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-0606e474f00fe97d63a01b4a","versionId":"1539776","versionStart":"2026-03-01","quote":"f) de warmteafgifte moet gebeuren via een systeem met een maximale afgiftetemperatuur van 55° C;"},{"id":"e4","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-0606e474f00fe97d63a01b4a","versionId":"1539776","versionStart":"2026-03-01","quote":"i) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken"},{"id":"e5","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-0606e474f00fe97d63a01b4a","versionId":"1539776","versionStart":"2026-03-01","quote":"bevatten samen minstens:"},{"id":"e6","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-64acc00a6cb6cabdeb957933","versionId":"1539776","versionStart":"2026-03-01","quote":"12) een verklaring dat de warmteafgifte gebeurt via een systeem met een maximale afgiftetemperatuur van 55° C;"},{"id":"e9","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-2c44e5eada698716c7a4b1b3","versionId":"1539783","versionStart":"2026-03-01","quote":"Dit besluit treedt in werking op 1 maart 2026."},{"id":"e10","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-785b981678b3fbf508619d1c","versionId":"1539782","versionStart":"2026-03-01","quote":"blijven van toepassing op de premie-aanvragen die zijn aangevraagd voor 1 maart 2026."}],"actor":{"text":"The heat pump for which a Mijn VerbouwPremie energy premium under art. 6.4.1/1/1 of the Energiebesluit is requested (in practice its installer and the applicant, who files the application form, the contractor's certificate, the invoices and other proof).","evidenceIds":["e1","e2","e4"]},"action":{"text":"Emits heat via a system with a maximum emission temperature of 55 °C; the application form, the contractor's filled-in and signed certificate, the invoices and other proof together contain a declaration that the heat is emitted via such a system.","evidenceIds":["e3","e4","e5","e6"]},"timing":[{"text":"The ministerial decree of 25 February 2026 is in force on 1 March 2026 (art. 9); the provisions of the ministerial decree of 26 June 2025 remain applicable to premium applications made before 1 March 2026 (art. 8), which are not read for this proposition.","evidenceIds":["e9","e10"]}],"quantities":[{"text":"Maximum emission temperature of the heat emission system: 55 °C.","evidenceIds":["e3"]}],"limitations":["Source: Flemish ministerial decree of 25 February 2026 on the rules and technical requirements under the Energiebesluit of 19 November 2010 and art. 5.189 of the Besluit Vlaamse Codex Wonen van 2021 (Mijn VerbouwPremie), Codex Vlaanderen open data, as archived (SHA-256 905c71fa…0e0436); Codex dates the cited article versions from 1 March 2026 with no end date. The authentic Belgian Official Gazette text and any later amendment were not verified.","Art. 2, 1° of the 2026 decree sets the rules for the heat pumps of Energiebesluit art. 6.4.1/1/1, first paragraph, 2° to 4°; which premium route a given application falls under depends on the applicant and the application date and was not established here. The premium amounts and categories of applicants are in art. 6.4.1/1/1 of the Energiebesluit and are not part of this proposition.","The decree does not define here how the maximum emission temperature is determined or shown beyond the declaration of i), 12); guidance pages are not used for this record.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, building, work or person is covered, nor that anyone complies or that a premium will be granted. Empty arrays do not establish the absence of conditions or exceptions.","LR5 improvement 2026-12-25: split from lk-5f137c2a-e16a-4e31-959b-4bb75355dcd1 (art. 2, 1°, a) to f)), whose independently amendable requirements with different subjects were bundled (LR5 initial review, MAJOR atomicity finding); this record holds point f) with the matching file declaration of i), 12)."],"relationships":[{"type":"SPLIT_FROM","target":"lk-5f137c2a-e16a-4e31-959b-4bb75355dcd1","evidenceIds":["e3"],"note":"Atomic successor for the 55 °C maximum emission temperature of art. 2, 1°, f)."}]}
```

## lk-c3ff1747-3904-4137-9f02-09acd500b88f

- inputSha256: `4b3ff759da02e495c67159002ab8659d55c92575856636290eaca86f8e1b1ab8`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-548792c22869b91fb5037903 (context), flemish-energy-decree-2010/p-340f1787b5a6bce02506ad24 (cited), flemish-energy-decree-2010/p-e750025e269678049f07e8e4 (context), flemish-energy-climate-amending-decree-2026-05-29/p-46045bb50572ae134e67d5df (context), flemish-energy-climate-amending-decree-2026-05-29/p-af3bdf0dcf39ffa497ece9d5 (cited), flemish-energy-climate-amending-decree-2026-05-29/p-737d3511083b71c08399e922 (context), flemish-energy-climate-amending-decree-2026-05-29/p-d4008760a7613849a8f92e98 (context), flemish-energy-climate-amending-decree-2026-05-29/p-1ba85ef08a11d2f6708239f4 (cited), flemish-energy-climate-amending-decree-2026-05-29/p-b4c1b17f3920475d6ff06b0f (context), flemish-energy-decree-2010/p-6c7b806b5c9da7a25684c2b7 (context), flemish-energy-decree-2010/p-d7f10e3f5ed7f7517edec9e2 (cited), flemish-energy-decree-2010/p-6dcf9f3166849e51f554d76b (context), flemish-energy-decree-2010/p-99fe2fa32788d88b11a7d188 (context), flemish-energy-decree-2010/p-3519dac65fe6aacaac2e171b (cited), flemish-energy-decree-2010/p-0307b6c0903f1b4851a35497 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c3ff1747-3904-4137-9f02-09acd500b88f","kind":"deadline","title":"Flemish Energiebesluit: Specified energy premiums invoice lookback (version from 1 January 2027)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-340f1787b5a6bce02506ad24","versionId":"1545978","versionStart":"2027-01-01","quote":"De premies, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/5 en 6.4.1/5/1, kunnen alleen worden uitbetaald voor facturen die zijn gedateerd in de periode van 24 maanden die voorafgaan aan de aanvraagdatum."},{"id":"e2","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-af3bdf0dcf39ffa497ece9d5","quote":"Artikelen 17, 18 en 26 treden in werking op 1 januari 2027."},{"id":"e3","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-1ba85ef08a11d2f6708239f4","quote":"Art. 66. Artikel 6.4.1/5/2 en artikel 6.4.1/6 van het Energiebesluit van 19 november 2010, zoals van kracht op 31 december 2026, blijven van toepassing op de aanvragen op grond van artikel 6.4.1/5/2, § 1, § 2 en § 4 die zijn aangevraagd vóór 1 januari 2027."},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-d7f10e3f5ed7f7517edec9e2","versionId":"1536097","versionStart":"2026-01-01","quote":"De premies, vermeld in dit artikel, kunnen uiterlijk tot 28 februari 2026 worden aangevraagd."},{"id":"e5","sourceId":"flemish-energy-decree-2010","passageId":"p-3519dac65fe6aacaac2e171b","versionId":"1536098","versionStart":"2026-01-01","quote":"De premies, vermeld in dit artikel, kunnen uiterlijk tot 28 februari 2026 worden aangevraagd."}],"actor":{"text":"Energy premium applicant","evidenceIds":["e1"]},"action":{"text":"For the enumerated premiums, invoices must be dated within the 24-month period preceding the application date","evidenceIds":["e1"]},"timing":[{"text":"24 months before application date","evidenceIds":["e1"]},{"text":"This version applies from 1 January 2027 (art. 69 of the decree of 29 May 2026, which brings its arts. 17, 18 and 26 into force on that date).","evidenceIds":["e2"]},{"text":"The premiums of arts. 6.4.1/5 and 6.4.1/5/1 (versions from 1 January 2026) can each be applied for at the latest up to 28 February 2026, so from 1 January 2027 the rule has no effect for new applications for those two premiums.","evidenceIds":["e4","e5"]}],"limitations":["Successor of lk-b1db21a5-1ca3-4300-a568-eb03c0f8be64 for publisher version 1545978 (from 2027-01-01), the version that replaces the one the earlier proposition quotes. Comparison with the current version: the quoted wording is unchanged. Re-check of 9 December 2026: docs/legal-knowledge/research-results/version-recheck-2026-12-09.md. Amending act: Flemish government decree of 29 May 2026 on various energy and climate provisions (Gazette 10 July 2026, numac 2026005059), read on 9 December 2026.","Version dates are publisher metadata, not verified legal applicability. Verify the authentic amending act and its commencement before relying on this; empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from flemish-energy-climate-amending-decree-2026-05-29 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","LR5 improvement 2026-12-25: art. 66 of the decree of 29 May 2026 is no longer listed as an exception. It keeps arts. 6.4.1/5/2 and 6.4.1/6 as in force on 31 December 2026 applicable to applications under art. 6.4.1/5/2, §§ 1, 2 and 4 made before 1 January 2027 (e3). The 24-month sentence does not name the premiums of art. 6.4.1/5/2, and art. 18 of that decree changes only the phrase \"6.4.1/5/2, § 1,\" in the final-invoice sentence, so art. 66 does not change this rule.","LR5 improvement 2026-12-25: this record does not say that any listed premium can still be applied for. The premiums of arts. 6.4.1/5 and 6.4.1/5/1 closed to applications after 28 February 2026 (e4, e5); which premiums of arts. 6.4.1/1 and 6.4.1/1/1 remain open is recorded in lk-51506d46-fece-4f3c-9ec8-78c3a4c5107e. § 4 of art. 6.4.1/6 has the electricity distribution system operators grant some of these premiums to investors in buildings connected to closed or private distribution networks and applies the substantive premium conditions correspondingly; this record does not decide whether that carries the 24-month rule over to those premiums.","LR5 improvement 2026-12-25: open overlap. lk-b1db21a5-1ca3-4300-a568-eb03c0f8be64 (version 1527401, applicationUntil OPEN_ENDED) and lk-b1d68f6f-0163-4c33-99bd-2c04c56f3a37 (§ 5 as a whole, OPEN_ENDED) state the same 24-month sentence, so from 1 January 2027 more than one active record states this rule. The sentence is word for word the same in versions 1527401 and 1545978. The overlap is not resolved here because those records are outside this improvement."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e1","e2","e3"],"note":"Start of art. 6.4.1/6 of the Energiebesluit as changed by art. 18 of the decree of 29 May 2026, which enters into force on 1 January 2027 (art. 69 of that decree). An earlier version applies until 31 December 2026 and stays applicable to some older applications (art. 66)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c9cb0632-ec43-47af-bb9a-64318653bf61

- inputSha256: `eb309635f92361454b8f550212bc1d6b39afccffd77fa94bd257fd8ef7a18b91`
- dependencyDigests: `{}`
- passages: mvp-contractor-information-sheet/p-24d9ab76b87a7c7c2a095898 (context), mvp-contractor-information-sheet/p-17a9caa4c2727b2d91e48879 (cited), mvp-contractor-information-sheet/p-ff0e18942ace00ab83b606d5 (context), mvp-contractor-information-sheet/p-dac76564cedcc262e0f06524 (context), mvp-contractor-information-sheet/p-5ab7db4e0789ee47e0ddde69 (cited), mvp-contractor-information-sheet/p-80f5a5893488f50f5bd450a2 (context), mvp-guidance-heat-pump/p-a368c615cde2faa6a35632cf (context), mvp-guidance-heat-pump/p-b03c2375566a5d3c82f5fb81 (cited), mvp-guidance-heat-pump/p-fcebdeac8779e3b4ee6eb8d4 (context), flemish-energy-decree-2010/p-53cc2d1c60b9a94265eddfb6 (context), flemish-energy-decree-2010/p-5deac2a72663e3285c32b6ec (cited), flemish-energy-decree-2010/p-51982e1c55cac822aa1c2207 (cited), mvp-technical-ministerial-decree-2026/p-0239bd4a3f5e7803c12a6240 (context), mvp-technical-ministerial-decree-2026/p-0606e474f00fe97d63a01b4a (cited), mvp-technical-ministerial-decree-2026/p-64acc00a6cb6cabdeb957933 (context), flemish-energy-decree-2010/p-81420ea41c11bbcbad85f728 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c9cb0632-ec43-47af-bb9a-64318653bf61","kind":"obligation","title":"Mijn VerbouwPremie contractor information sheet of 1 June 2026 (agency guidance, not law), heat pumps: the heat pump must be installed by a RESCERT installer or, if the contractor lacks the right certification, the installation must be validated by one; the sheet lists the heat pumps that qualify and the proof to supply (product label, package label for a hybrid, deactivation proof, sole-heating proof); the binding decree rules are held in decree-level records","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"mvp-contractor-information-sheet","passageId":"p-17a9caa4c2727b2d91e48879","quote":"de warmtepomp moet geïnstalleerd worden/zijn door een RESCERT-installateur. Beschikt u zelf niet over de juiste"},{"id":"e2","sourceId":"mvp-contractor-information-sheet","passageId":"p-17a9caa4c2727b2d91e48879","quote":"certificatie, moet u de installatie laten valideren door een RESCERT-installateur."},{"id":"e3","sourceId":"mvp-contractor-information-sheet","passageId":"p-17a9caa4c2727b2d91e48879","quote":"geothermische warmtepompen met een Europees productlabel A++ of beter"},{"id":"e4","sourceId":"mvp-contractor-information-sheet","passageId":"p-17a9caa4c2727b2d91e48879","quote":"lucht-waterwarmtepompen met een Europees productlabel van A+ of beter"},{"id":"e5","sourceId":"mvp-contractor-information-sheet","passageId":"p-17a9caa4c2727b2d91e48879","quote":"nieuwe lucht-waterwarmtepomp en nieuwe regeling) met een pakketlabel 110% ≤ Ns"},{"id":"e6","sourceId":"mvp-contractor-information-sheet","passageId":"p-17a9caa4c2727b2d91e48879","quote":"lucht-luchtwarmtepompen zonder actieve koeling (aircofunctie) of waarvan de actieve koelfunctie"},{"id":"e7","sourceId":"mvp-contractor-information-sheet","passageId":"p-17a9caa4c2727b2d91e48879","quote":"enige centrale verwarming voor het hele woongebouw en het woongebouw is fossielvrij"},{"id":"e8","sourceId":"mvp-contractor-information-sheet","passageId":"p-5ab7db4e0789ee47e0ddde69","quote":"Europees productlabel van het toestel (tenzij hybride lucht-waterwarmtepomp)"},{"id":"e9","sourceId":"mvp-contractor-information-sheet","passageId":"p-5ab7db4e0789ee47e0ddde69","quote":"in geval van hybride lucht-waterwarmtepomp: Europees pakketlabel van het toestel. Bestaat er geen"},{"id":"e10","sourceId":"mvp-contractor-information-sheet","passageId":"p-5ab7db4e0789ee47e0ddde69","quote":"De aannemer die de werken uitvoert, vult het aannemersattest in. Het kan dus ook de onderaannemer zijn."},{"id":"e11","sourceId":"mvp-guidance-heat-pump","passageId":"p-b03c2375566a5d3c82f5fb81","quote":"voor de lucht-waterwarmtepomp, de hybride lucht-waterwarmtepomp of de lucht-luchtwarmtepomp: lijst van gecertificeerde installateurs (RESCert) voor warmtepompen"},{"id":"e12","sourceId":"mvp-guidance-heat-pump","passageId":"p-b03c2375566a5d3c82f5fb81","quote":"voor de geothermische warmtepomp: lijst van gecertificeerde installateurs voor ondiepe geothermische systemen of lijst van gecertificeerde installateurs (RESCert) voor warmtepompen"},{"id":"e13","sourceId":"flemish-energy-decree-2010","passageId":"p-5deac2a72663e3285c32b6ec","versionId":"1536406","versionStart":"2026-01-08","quote":"Om de kwaliteit van aannemers en installateurs te garanderen wordt er op vrijwillige basis respectievelijk een certificaat van bekwaamheid ingevoerd voor de volgende categorieën van werken:"},{"id":"e14","sourceId":"flemish-energy-decree-2010","passageId":"p-5deac2a72663e3285c32b6ec","versionId":"1536406","versionStart":"2026-01-08","quote":"6° de installatie van warmtepompen, met uitzondering van ondiepe geothermische systemen, als vermeld in 7°;"},{"id":"e15","sourceId":"flemish-energy-decree-2010","passageId":"p-5deac2a72663e3285c32b6ec","versionId":"1536406","versionStart":"2026-01-08","quote":"7° de installatie van systemen voor de warmteterugwinning door ondiepe geothermische systemen"},{"id":"e16","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-0606e474f00fe97d63a01b4a","versionId":"1539776","versionStart":"2026-03-01","quote":"c) de lucht-luchtwarmtepomp kan niet worden gebruikt voor actieve koeling. Als de lucht-luchtwarmtepomp over een actieve koelfunctie beschikt, moet de actieve koelfunctie onomkeerbaar uitgeschakeld zijn."},{"id":"e18","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-0606e474f00fe97d63a01b4a","versionId":"1539776","versionStart":"2026-03-01","quote":"d) in afwijking van 1°, c), mag de lucht-luchtwarmtepomp enkel gebruikt worden voor actieve koeling als deze lucht-luchtwarmtepomp de enige centrale verwarming is"},{"id":"e26","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-0606e474f00fe97d63a01b4a","versionId":"1539776","versionStart":"2026-03-01","quote":"De technische eisen en nadere regels, vermeld in artikel 6.4.1/1/1, achtste en negende lid van het Energiebesluit van 19 november 2010, zijn de volgende:"},{"id":"e27","sourceId":"mvp-contractor-information-sheet","passageId":"p-17a9caa4c2727b2d91e48879","quote":"- warmtepomp mag actief koelen, behalve toestellen enkel of hoofdzakelijk bestemd voor airco"},{"id":"e28","sourceId":"mvp-contractor-information-sheet","passageId":"p-5ab7db4e0789ee47e0ddde69","quote":"indien van toepassing: productfiche en eventueel aankoopfactuur van de uitschakelingsoptie, als bewijs dat de"},{"id":"e29","sourceId":"mvp-contractor-information-sheet","passageId":"p-5ab7db4e0789ee47e0ddde69","quote":"indien van toepassing -en de verantwoordelijkheid van uw klant: bewijs dat de warmtepomp de enige centrale"},{"id":"e30","sourceId":"flemish-energy-decree-2010","passageId":"p-51982e1c55cac822aa1c2207","versionId":"1536406","versionStart":"2026-01-08","quote":"De certificaten die overeenkomstig de criteria van de richtlijn (EU) 2018/2001 werden uitgevaardigd door een door een ander gewest of een andere Europese lidstaat daarvoor gemachtigde instantie, zijn gelijkwaardig aan een certificaat van bekwaamheid dat werd afgeleverd door de instantie, vermeld in het eerste lid."}],"actor":{"text":"The contractor installing a heat pump for which the customer applies for Mijn VerbouwPremie (the contractor who carries out the works fills in the contractor certificate, which may be a subcontractor).","evidenceIds":["e1","e10"]},"action":{"text":"Per the sheet (guidance): has the heat pump installed by a RESCERT installer or, lacking the right certification, has the installation validated by one; and supplies the European product label of the appliance (for a hybrid air-to-water heat pump the European package label) and, where applicable, the product fiche and any purchase invoice of the deactivation option as proof that the heat pump cannot (any longer) actively cool. Proof that the heat pump is the sole central heating, where that is the ground on which it may actively cool, is stated to be the customer's responsibility.","evidenceIds":["e1","e2","e10","e8","e9","e28","e29","e26"]},"conditions":[{"text":"The agency's heat pump page (guidance) names the RESCert list of certified installers for heat pumps for air-to-water, hybrid air-to-water and air-to-air heat pumps and, for geothermal heat pumps, the list of certified installers for shallow geothermal systems or the RESCert list for heat pumps. No archived legal text names RESCERT: the Energiebesluit sets voluntary certificates of competence for installing heat pumps (art. 8.5.1, § 1, 6°) and shallow geothermal heat recovery systems (7°), and under § 2, second paragraph, certificates issued under the criteria of Directive (EU) 2018/2001 by a body authorised by another region or another EU Member State are equivalent. The binding validator rule (ministerial decree of 25 February 2026, art. 2, 1°, g) and h)) is held in lk-5d754906-0da6-49f9-aeff-02812bbf8afc.","evidenceIds":["e11","e12","e13","e14","e15","e30"]},{"text":"The sheet (guidance) lists as qualifying: air-to-air heat pumps without active cooling or with the active cooling function irreversibly disabled; air-to-air heat pumps with active cooling only if they are the sole central heating of the whole residential building and the building is fossil-free; geothermal heat pumps with a European product label A++ or better; air-to-water heat pumps with A+ or better; hybrid air-to-water heat pumps with a package label of at least 110 %. These labels are those of annex 1 of the 2026 decree only up to 70 kW (up to 12 kW for air-to-air units); the binding efficiency minima are held in lk-2012e33e-179e-4109-979d-ad65cd9fa16c.","evidenceIds":["e3","e4","e5","e6","e7"]},{"text":"The sheet's general line that a heat pump may actively cool except units meant only or mainly for air conditioning is guidance. For air-to-air heat pumps the ministerial decree of 25 February 2026, art. 2, 1°, c) and d) (held in lk-6f2f05d8-a0e9-4d11-9334-10a67374926d) bars active cooling unless the unit is the sole central heating and the dwelling or building is fully fossil-free on the premium application date; where the sheet differs, the decree is the default.","evidenceIds":["e27","e16","e18"]}],"limitations":["Source: Flemish 'Informatieblad aannemers' for Mijn VerbouwPremie (MVP) and Mijn VerbouwLening (MVL), quotes, invoices and certificates, marked 'gepubliceerd op 1-jun-26', as archived (SHA-256 96b5ee5d…ed9b0). It is agency guidance (INSTRUCTION), not law; the binding conditions are in the Energiebesluit of 19 November 2010 (archived as flemish-energy-decree-2010), the Besluit Vlaamse Codex Wonen van 2021 and the ministerial decrees, and the guidance itself points to the agency web pages for the most recent information. Whether the sheet is still current on 9 December 2026 was not verified.","The binding requirements are in art. 2 of the ministerial decree of 25 February 2026 and its annex 1, held in decree-level records: the validator certificate (g), h)) in lk-5d754906-0da6-49f9-aeff-02812bbf8afc, air-to-air cooling (c), d)) in lk-6f2f05d8-a0e9-4d11-9334-10a67374926d, the annex 1 minima (e)) in lk-2012e33e-179e-4109-979d-ad65cd9fa16c and the file data (i)) in lk-496e5b3c-98a7-422e-bb49-086c469c521a. Follow-up 10 December 2026: the heat pump guidance page (mvp-guidance-heat-pump) links RESCert to the two certificate categories, but no archived legal text names RESCert. The sheet's labels are those of annex 1 for heat pumps up to 70 kW (up to 12 kW for air-to-air units); above those outputs the decree sets a minimum seasonal efficiency instead.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, building, work or person is covered, nor that anyone complies or that a premium will be granted. Empty arrays do not establish the absence of conditions or exceptions.","Binding art. 2 and annex 1 constrain this guidance and are not restated here; the art. 2, 1° chapeau (e26) is quoted only for the premium route the sheet's instruction serves. This is not a general statutory installer certification duty or an eligibility decision.","LR5 improvement 2026-12-25: narrowed to the sheet's and the heat pump page's guidance (RESCERT installation or validation, the qualifying list and the proof list, now including the deactivation and sole-heating proof); the restated binding cooling rule and annex 1 output classes were replaced by cross-references to the decree-level records (quotations of annex 1 and of the c) and d) detail dropped), the sheet's broader cooling line is recorded as guidance the decree overrides, quotation e12 was completed and the Energiebesluit art. 8.5.1, § 2 equivalence was added, after two LR5 initial reviews (one MAJOR atomicity finding)."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-heritage-decree-2013 p-78768a8689465dd99a200a69 (cited by lk-0390e07c-5232-4cca-9e3f-e27be4a882da, lk-4baedb0c-4cdc-44a7-a8c0-112f40c34b72)

```text
Als het onmogelijk of juridisch, economisch of maatschappelijk onwenselijk is om voorafgaand aan het aanvragen van de omgevingsvergunning voor stedenbouwkundige handelingen of voor het verkavelen van gronden een archeologisch vooronderzoek met ingreep in de bodem uit te voeren, meldt de erkende archeoloog de resultaten van het archeologisch vooronderzoek zonder ingreep in de bodem bij het agentschap of in voorkomend geval bij de erkende onroerenderfgoedgemeente in de vorm van een archeologienota overeenkomstig onderafdeling 7 en volgt verder de procedure omschreven in die onderafdeling.
Als de archeologienota betrekking heeft op percelen die op het grondgebied van meerdere gemeenten liggen, meldt de erkende archeoloog de archeologienota aan het agentschap.
```

### flemish-heritage-decree-2013 p-fa4777b5085532e6885425d3 (cited by lk-0390e07c-5232-4cca-9e3f-e27be4a882da, lk-4baedb0c-4cdc-44a7-a8c0-112f40c34b72)

```text
Het archeologisch vooronderzoek met ingreep in de bodem moet worden uitgevoerd overeenkomstig de voorgestelde uitvoeringswijze in de aanvraag tot toelating, de eventuele voorwaarden van het agentschap of de erkende onroerenderfgoedgemeente en de code van goede praktijk.
```

### flemish-heritage-decree-2013 p-1ec706e0c4d6ad30dbc56401 (context by lk-0390e07c-5232-4cca-9e3f-e27be4a882da)

```text
Na het beëindigen van het archeologisch vooronderzoek meldt de door de initiatiefnemer gemachtigde archeoloog een archeologienota aan het agentschap of in voorkomend geval aan de erkende onroerenderfgoedgemeente via het digitale platform dat het agentschap daarvoor beschikbaar stelt. Als de archeologienota betrekking heeft op percelen die op het grondgebied van meerdere gemeenten liggen, meldt de erkende archeoloog de archeologienota aan het agentschap.
Die archeologienota bevat minstens de volgende gegevens:
1° een plan waarop de betrokken percelen, de precieze plaats van het archeologisch vooronderzoek en de geplande werken nauwkeurig worden afgelijnd;
2° de resultaten van het archeologisch vooronderzoek;
3° een gemotiveerd advies over het al dan niet moeten nemen van maatregelen met in voorkomend geval een programma hierover;
4° in voorkomend geval de noodzakelijke competenties die de uitvoerders van de voorgestelde maatregelen moeten bezitten;
5° in voorkomend geval een kostenraming en de geschatte duur van de voorgestelde maatregelen;
6° in voorkomend geval een gemotiveerd voorstel over het bewaren of deponeren van het archeologisch ensemble dat het resultaat is van het archeologisch vooronderzoek en de archeologische opgraving.
De archeologienota kan:
1° voorzien in een fasering van de in voorkomend geval uit te voeren archeologische opgravingen;
2° voorzien dat delen van de kadastrale percelen waar de ingreep in de bodem is gepland van archeologische opgraving worden vrijgesteld.
De Vlaamse Regering kan de in de archeologienota op te nemen gegevens nader omschrijven of uitbreiden.
```

### flemish-heritage-decree-2013 p-e262affa7c0a5adcb7319a23 (context by lk-0390e07c-5232-4cca-9e3f-e27be4a882da)

```text
Voorafgaand aan het aanvragen van een omgevingsvergunning voor het verkavelen van gronden moet een archeologienota als vermeld in artikel 5.4.8 en artikel 5.4.12 opgesteld en gemeld worden in volgende situaties:
1° aanvragen met betrekking tot percelen die gelegen zijn in een voorlopig of definitief beschermde archeologische site;
2° aanvragen waarbij de totale oppervlakte van de kadastrale percelen waarop de vergunning betrekking heeft 300 m² of meer bedraagt en waarbij de betrokken kadastrale percelen geheel of gedeeltelijk gelegen zijn in archeologische zones, opgenomen in de vastgestelde inventaris van archeologische zones;
3° aanvragen waarbij de totale oppervlakte van de kadastrale percelen waarop de vergunning betrekking heeft 3000 m² of meer bedraagt en waarbij de betrokken kadastrale percelen helemaal buiten de archeologische zones, opgenomen in de vastgestelde inventaris van archeologische zones, liggen.
Voor de toepassing van het eerste lid, 2° en 3°, op terreinen zonder kadastraal nummer geldt de totale oppervlakte van de werf van de te vergunnen verkaveling.
Voor de toepassing van het eerste lid, 2° en 3°, dient enkel rekening gehouden te worden met de terreinen waarop werken uitgevoerd worden met het oog op het bouwrijp maken van de verkaveling en met de oppervlakte van de kavels die verkocht en verhuurd zullen worden voor meer dan negen jaar, waarop een recht van erfpacht of opstal gevestigd zal worden of waarvoor een van die overdrachtsvormen aangeboden zal worden, zulks met het oog op woningbouw of de oprichting van constructies.
In de volgende gevallen wordt de aanvrager van een omgevingsvergunning voor het verkavelen van gronden van de verplichting, vermeld in het eerste lid, vrijgesteld:
1° de aanvraag heeft betrekking op een gebied waar geen archeologisch erfgoed te verwachten valt of waar onderzoek van archeologisch erfgoed geen relevante kenniswinst oplevert, zoals vastgesteld door de Vlaamse Regering;
2° de aanvraag heeft geheel betrekking op percelen binnen het grondgebied van een erkende onroerenderfgoedgemeente waarvoor de gemeenteraad in een gemeentelijk reglement in een vrijstelling heeft voorzien. De vrijstellingen in het gemeentelijk reglement zijn gebaseerd op onderzoek naar de archeologische situatie in de gemeente in kwestie door een erkende archeoloog in dienst van de erkende onroerenderfgoedgemeente.
Bij de aanvraag voor het bijstellen van een omgevingsvergunning voor het verkavelen van gronden overeenkomstig artikel 85 en 86 van het decreet van 25 april 2014 betreffende de omgevingsvergunning moet geen gemelde archeologienota worden toegevoegd, voor zover dit niet gepaard gaat met bijkomende ingrepen in de bodem.
De aanvrager van een omgevingsvergunning voor het verkavelen van gronden kan een archeologienota waarvan al akte is genomen indienen, als de aanvraag betrekking heeft op dezelfde percelen en als de ingreep in de bodem van de te vergunnen werken overeenkomt met de ingreep in de bodem van de werken omschreven in de archeologienota waarvan akte is genomen. Als er in de archeologienota een archeologische opgraving werd opgelegd, moet deze zijn uitgevoerd en moet hierover een archeologierapport aan het agentschap zijn bezorgd. In het geval dat er gebruik is gemaakt van onderafdeling 7 van deze afdeling moet de nota waarvan akte is genomen zijn uitgevoerd. Als er in de nota een archeologische opgraving wordt opgelegd, moet daarover een archeologierapport aan het agentschap zijn bezorgd.
In het vierde lid, 1°, wordt verstaan onder gebieden waar geen archeologisch erfgoed te verwachten valt of waar onderzoek van archeologisch erfgoed geen relevante kenniswinst oplevert: de gebieden waar op basis van waarnemingen en wetenschappelijke argumenten onderbouwd kan worden dat ze met hoge waarschijnlijkheid geen archeologische waarde hebben, of waar op basis van waarnemingen en wetenschappelijke argumenten onderbouwd kan worden dat verder onderzoek van de aanwezige archeologische site en artefacten geen relevante kenniswinst oplevert.
De Vlaamse Regering kan de nadere regels voor deze vrijstellingen bepalen.
```

### flemish-heritage-decree-2013 p-ef9588df22ca4bfffe325d9b (cited by lk-0390e07c-5232-4cca-9e3f-e27be4a882da, lk-48fa3b47-2d7b-48cf-835a-8be8b71e26a4)

```text
§ 1. De door de initiatiefnemer aangestelde erkende archeoloog vraagt via het digitale platform dat het agentschap daarvoor beschikbaar stelt, aan het agentschap of in voorkomend geval aan de erkende onroerenderfgoedgemeente een toelating om een archeologisch vooronderzoek met ingreep in de bodem uit te voeren.
Als het archeologisch vooronderzoek met ingreep in de bodem betrekking heeft op percelen die op het grondgebied van meerdere gemeenten liggen, vraagt de erkende archeoloog een toelating tot het uitvoeren ervan aan het agentschap.
De aanvraag tot toelating bevat minstens de volgende gegevens:
1° de naam en het adres van de initiatiefnemer;
2° het erkenningsnummer van de erkende archeoloog;
3° de woonplaats of maatschappelijke zetel van de erkende archeoloog;
4° de locatie van het archeologisch vooronderzoek met in voorkomend geval de kadastrale gegevens van de betrokken percelen;
5° de aanleiding voor het archeologisch vooronderzoek;
6° de voorgestelde uitvoeringswijze.
De Vlaamse Regering kan de in de aanvraag tot toelating op te nemen gegevens nader omschrijven of uitbreiden.
```

### flemish-heritage-decree-2013 p-01b6023c81f23857cc107057 (cited by lk-0390e07c-5232-4cca-9e3f-e27be4a882da, lk-48fa3b47-2d7b-48cf-835a-8be8b71e26a4)

```text
§ 2. Het agentschap of in voorkomend geval de erkende onroerenderfgoedgemeente neemt een beslissing over de aanvraag tot toelating binnen een termijn van vijftien dagen, die ingaat op de dag na de dag waarop de aanvraag is ingediend. Als die termijn wordt overschreden, wordt de toelating geacht goedgekeurd te zijn. Het agentschap of in voorkomend geval de erkende onroerenderfgoedgemeente brengt de erkende archeoloog op de hoogte van de beslissing via het daarvoor voorziene digitale platform. De beslissing vermeldt de voorwaarden die van toepassing zijn. De erkende archeoloog brengt de initiatiefnemer schriftelijk op de hoogte van de beslissing.
```

### flemish-heritage-decree-2013 p-807c5b5f940d34543805490c (context by lk-0390e07c-5232-4cca-9e3f-e27be4a882da, lk-4baedb0c-4cdc-44a7-a8c0-112f40c34b72)

```text
De verlener van de omgevingsvergunning voor stedenbouwkundige handelingen of voor het verkavelen van gronden neemt, behoudens in de gevallen omschreven in artikel 5.4.1, derde lid, en artikel 5.4.2, vierde en vijfde lid, het naleven van de archeologienota waarvan akte is genomen en van dit decreet op als voorwaarde in de vergunning. De werken in de archeologienota waarvan akte is genomen overeenkomstig artikel 5.4.9 en in de nota waarvan akte is genomen overeenkomstig artikel 5.4.17 worden geacht te zijn vergund.
Een afschrift van de stedenbouwkundige vergunning of verkavelingsvergunning of van de omgevingsvergunning voor stedenbouwkundige handelingen of voor het verkavelen van gronden waarin het naleven van de archeologienota waarvan akte is genomen als voorwaarde wordt opgenomen, wordt door de vergunningverlener binnen een ordetermijn van tien dagen en schriftelijk bezorgd aan het agentschap.
De verlener in eerste of laatste administratieve aanleg van de omgevingsvergunning voor stedenbouwkundige handelingen of de omgevingsvergunning voor het verkavelen van gronden kan over een vergunningsaanvraag als vermeld in artikel 5.4.1 en 5.4.2 van dit decreet, waarbij een gemelde archeologienota toegevoegd is, alleen maar een beslissing nemen binnen de vervaltermijnen, vermeld in artikel 32, § 1, § 2 en § 3, artikel 46, § 1, en artikel 66, § 1, § 2, § 2/1 en § 3, van het decreet van 25 april 2014 betreffende de omgevingsvergunning, als de aktename van de gemelde archeologienota bezorgd is door de vergunningsaanvrager voorafgaand aan het verlenen van de vergunning.
```

### flemish-heritage-decree-2013 p-2c18e5a136f8c1ae1f1cf73a (context by lk-0390e07c-5232-4cca-9e3f-e27be4a882da, lk-4baedb0c-4cdc-44a7-a8c0-112f40c34b72)

```text
De erkende archeoloog aangesteld door de initiatiefnemer, meldt de aanvang van het archeologisch vooronderzoek met ingreep in de bodem, opgenomen in de archeologienota waarvan akte is genomen, aan het agentschap en in voorkomend geval aan de erkende onroerenderfgoedgemeente. De Vlaamse Regering kan de nadere regels daarvoor bepalen.
```

### flemish-heritage-decree-2013 p-5851df158ca50db84d3e2603 (cited by lk-0390e07c-5232-4cca-9e3f-e27be4a882da, lk-4baedb0c-4cdc-44a7-a8c0-112f40c34b72)

```text
Het archeologisch vooronderzoek met ingreep in de bodem moet worden uitgevoerd overeenkomstig de uitvoeringswijze in de archeologienota waarvan akte is genomen, de eventuele voorwaarden van het agentschap of de erkende onroerenderfgoedgemeente in de aktename en de code van goede praktijk.
```

### flemish-heritage-decree-2013 p-5f334df279dbd3f3f7469f33 (cited by lk-0390e07c-5232-4cca-9e3f-e27be4a882da, lk-4baedb0c-4cdc-44a7-a8c0-112f40c34b72)

```text
Na het beëindigen van het archeologisch vooronderzoek met ingreep in de bodem meldt de erkende archeoloog een nota aan het agentschap of in voorkomend geval aan de erkende onroerenderfgoedgemeente. Als de nota betrekking heeft op percelen die op het grondgebied van meerdere gemeenten liggen, meldt de erkende archeoloog de nota aan het agentschap.
Die nota bevat minstens de volgende gegevens:
1° de resultaten van het archeologisch vooronderzoek met ingreep in de bodem;
2° een gemotiveerd advies over het al dan niet moeten nemen van maatregelen met in voorkomend geval een programma hierover;
3° in voorkomend geval de noodzakelijke competenties die de uitvoerders van de voorgestelde maatregelen moeten bezitten;
4° in voorkomend geval een kostenraming en de geschatte duur van de voorgestelde maatregelen;
5° in voorkomend geval een gemotiveerd voorstel over het bewaren of deponeren van het archeologisch ensemble dat het resultaat is van het archeologisch vooronderzoek met ingreep in de bodem en de archeologische opgraving.
De nota kan:
1° voorzien in een fasering van de in voorkomend geval uit te voeren archeologische opgravingen;
2° voorzien dat delen van de kadastrale percelen waar de ingreep in de bodem is gepland van archeologische opgraving worden vrijgesteld.
De Vlaamse Regering kan de in de nota op te nemen gegevens nader omschrijven of uitbreiden.
```

### mvp-contractor-information-sheet p-9cfea8d849d31da31e8a450b (cited by lk-2562eeb2-ccad-4bed-b1b4-3b0f37c586e2)

```text
• werfadres en (contact)gegevens van uw klant(en)
• prijzen excl. en incl. btw
• de technische en energetische eigenschappen van de toegepaste materialen (bv. isolatie/hoogrendementsglas) en/of
van de geplaatste installatie (bv. warmtepomp(boiler)), zoals specifiek vermeld bij elke categorie van werken.1
• de oppervlakte(n) van de gerenoveerde constructies (bij dak, buitenmuur, vloer, ramen en deuren)
Aandachtspunten
• Vermeld zoveel mogelijk details op de factuur. Is dat niet mogelijk, verwijs op de factuur dan naar de gedetailleerde
offerte en vermeld offertenummer en -datum.
• Splits (in de mate van het mogelijke) voor elke categorie van werken de informatie op volgens de deelwerken die
uitgevoerd werden.2 Splits de kostprijs voor isolatie/beglazing/(asbestverwijdering) en andere renovatiewerken in
één categorie van werken (vb. dak) op.
• Mogelijke kosten die ook in aanmerking komen en apart te vermelden zijn:
o werfinrichting -gebruik van containers, stellingen en hoogtewerkers
o door de aannemer (aan 6% btw) gehuurd materiaal om de werken uit te voeren
o parkeerverbod
• Vul de vereiste attesten correct in. De MVP-aanvraag moet altijd vergezeld worden van een (of meerdere) correct
ingevulde aannemersattesten (zie ‘Attesten’).
ATTESTEN EN ANDERE BEWIJSSTUKKEN
Naast facturen (en eventueel offertes), moet uw klant ook attesten en (soms) andere technische bewijsstukken aan zijn
aanvraag MVP toevoegen.
```

### mvp-contractor-information-sheet p-6d43f853bcb9d9c7fe0c44c9 (cited by lk-2562eeb2-ccad-4bed-b1b4-3b0f37c586e2)

```text
Voor de meeste categorieën van werken moet u na de werken een aannemersattest invullen en aan uw klant afgeven.
Soms zijn ook andere bewijsstukken (bv. labels, rapporten) nodig, die de verantwoordelijkheid zijn van uw klant, maar
waarbij u uw klant kunt ondersteunen. Daarom werden ook die bewijsstukken toegevoegd aan het onderstaande
overzicht. Daar waar de bewijslast bij uw klant ligt, werd dit zo gespecifieerd.
Dak- of zoldervloerisolatie
• aannemersattest i.v.m. plaatsing nieuwe dak- of zoldervloerisolat ie3:
https://assets.vlaanderen.be/image/upload/v1770632352/repositories-
prd/Attest__dak_2026_Invulbaar_ccjcfy.pdf
aannemersattest i.v.m. asbestverwijdering bij gelijktijdige plaatsing van nieuwe
isolatie3 4: https://assets.vlaanderen.be/image/upload/v1772529724/repositories-
prd/Attest_asbestverwijdering_2025_p7hc6m.pdf
3
Enkel vereist bij een aanvraag MVP, niet bij een aanvraag MVL.
4
Als u of een werknemer van u asbest verwijdert, bent u onderhavig aan de veiligheidsplichten inzake asbest. Zie
https://www.asbestfonds.be/nl/topics/voor-professionals voor meer informatie. U bent onder andere verplicht om de werken tijdig
te melden bij de bevoegde instanties. Zie https://www.asbestfonds.be/nl/topics/voor-professionals/regionale-regels-rond-asbest.
instructies voor aannemers SNELSTARTKAART 2/9
OFFERTES, FACTUREN EN ATTESTEN gepubliceerd op 1-jun-26
INFORMATIEBLAD AANNEMERS Mijn VerbouwPremie (MVP)
```

### mvp-contractor-information-sheet p-617bd647639864e56b3e205a (cited by lk-2562eeb2-ccad-4bed-b1b4-3b0f37c586e2)

```text
offertes, facturen en attesten Mijn VerbouwLening (MVL)
Buitenmuurisolatie
• aannemersattest i.v.m. plaatsing nieuwe buitenmuurisolatie3:
https://assets.vlaanderen.be/image/upload/v1772527625/repositories-
prd/Attest_buitenmuurisolatie_juli_2025_klgntd.pdf
Kelder- of vloerisolatie
• aannemersattest i.v.m. plaatsing nieuwe isolatie3:
https://assets.vlaanderen.be/image/upload/v1770632419/repositories-
prd/Attest__vloerisolatie_2026_Invulbaar_phjjdu.pdf
Ramen en deuren
• aannemersattest i.v.m. plaatsing nieuwe ramen en deuren 3:
https://assets.vlaanderen.be/image/upload/v1770629293/repositories-prd/Attest__ramen-
deuren_2026_Invulbaar_hq50rk.pdf
• in geval van niet-vergunningsplichtige werken en er worden/werden ramen vervangen in droge ruimtes:
o Voor de premieaanvraag: factuur (en eventueel offerte) die bewijst dat u nieuwe ramen met ventilatieroosters
plaatste. Voor de lening: teken van intentie dat men aan de ventilatie-eisen zal voldoen, bv. door de raamroosters
op te nemen in de offerte van de ramen.
o of, als u geen nieuwe ramen met ventilatieroosters zal plaatsen/plaatste, kunt u uw klant erop wijzen dat hij een
bewijs van ventilatiesysteem zal moeten bezorgen (via factuur, meetrapport of nr. EPB-aangifte en foto
voorblad EPB) of een EPC waaruit voldoende ventilatie blijkt. Voor de lening: teken van intentie dat men aan de
```

### mvp-contractor-information-sheet p-dac76564cedcc262e0f06524 (context by lk-2562eeb2-ccad-4bed-b1b4-3b0f37c586e2, lk-c9cb0632-ec43-47af-bb9a-64318653bf61)

```text
ventilatie-eisen zal voldoen, door een aparte offerte voor het ventilatiesysteem.
Het bewijs dat bestaande (en behouden) ventilatieroosters aan de minimumeisen voldoen is ook de
verantwoordelijkheid van de aanvrager.
Voor meer informatie over de ventilatie-eisen bij plaatsing ramen en deuren:
▪ https://www.vlaanderen.be/premies-voor-renovatie/mijn-verbouwpremie/mijn-verbouwpremie-voor-
ramen-en-deuren/ventilatievoorwaarden-mijn-verbouwpremie
▪ https://www.vlaanderen.be/epb-pedia/epb-plichtig-toepassing-en-eisen/epb-eisen/ventilatie-eisen
Elektriciteit en sanitair
• indien van toepassing: bewijs dat de elektrische installatie AREI-conform is via een geldig keuringsattest3
o dat van toepassing is op de woning waarvoor de aanvraag MVP gebeurt,
o dat dateert van na de elektriciteitswerken en van voor de aanvraagdatum MVP,
o dat aangeeft dat de elektrische installatie conform het AREI is
o uitgeschreven is door een erkend keuringsorgaan
Warmtepompboiler
• aannemersattest i.v.m. de warmtepompboiler3:
https://assets.vlaanderen.be/image/upload/v1772528163/Attest_warmtepompboiler_bn4bu8.pdf
• Europees productlabel van het toestel (indien reeds gekend ook voor aanvraag MVL)
Warmtepomp
• aannemersattest i.v.m. de warmtepomp3:
o in een woongebouw: https://assets.vlaanderen.be/image/upload/v1772529604/repositories-
```

### mvp-contractor-information-sheet p-5ab7db4e0789ee47e0ddde69 (cited by lk-2562eeb2-ccad-4bed-b1b4-3b0f37c586e2, lk-c9cb0632-ec43-47af-bb9a-64318653bf61)

```text
prd/Attest_warmtepomp_woongebouw_08_2025_k4xzwg.pdf
o in een niet-woongebouw (voor aanvragen MVP t/m 28/02/2026):
https://assets.vlaanderen.be/image/upload/v1757931612/repositories-prd/Attest_warmtepomp_niet-
woongebouw_08_2025_cedt2k.pdf
• Europees productlabel van het toestel (tenzij hybride lucht-waterwarmtepomp) (indiens reeds gekend ook voor
aanvraag MVL)
• in geval van hybride lucht-waterwarmtepomp: Europees pakketlabel van het toestel. Bestaat er geen
pakketlabel van de combinatie gascondensatieketel+luchtwaterwarmtepomp in kwestie, dan kunt u als aannemer
instructies voor aannemers SNELSTARTKAART 3/9
OFFERTES, FACTUREN EN ATTESTEN gepubliceerd op 1-jun-26
INFORMATIEBLAD AANNEMERS Mijn VerbouwPremie (MVP)
offertes, facturen en attesten Mijn VerbouwLening (MVL)
aan de fabrikant vragen er een op te maken (bv. via de website https://tool.label-pack-a-
plus.eu/packagelabel/spaceheater/calculateprefheatpump)
• indien van toepassing: productfiche en eventueel aankoopfactuur van de uitschakelingsoptie, als bewijs dat de
warmtepomp niet (meer) actief kan koelen (geen airconditioning)
• indien van toepassing -en de verantwoordelijkheid van uw klant: bewijs dat de warmtepomp de enige centrale
verwarming is, als bewijs dat het toestel actief mag koelen (wel airconditioning)
Aandachtspunten
• De aannemer die de werken uitvoert, vult het aannemersattest in. Het kan dus ook de onderaannemer zijn.
```

### mvp-contractor-information-sheet p-80f5a5893488f50f5bd450a2 (cited by lk-2562eeb2-ccad-4bed-b1b4-3b0f37c586e2, lk-c9cb0632-ec43-47af-bb9a-64318653bf61)

```text
• U mag het aannemersattest digitaal of op papier invullen. Gebruik hoofdletters als u het formulier niet digitaal
invult. Als u een komma ziet staan in de invulvelden, vult u tot twee cijfers na de komma in.
• U bent als aannemer verplicht het aannemersattest te ondertekenen of af te stempelen, anders is het niet geldig.
• Het invullen van deze attesten en het opstellen van correcte en voldoende gedetailleerde offertes en facturen
behoort tot de normale, professionele dienstverlening van aannemers naar hun klanten toe. Het getuigt van een
goede praktijk dat deze activiteiten in de kosten inbegrepen zijn.
U vindt de aannemersattesten ook terug op de website van Mijn VerbouwPremie:
https://www.vlaanderen.be/premies-voor-renovatie/mijn-verbouwpremie/attesten-voor-de-aannemer.
instructies voor aannemers SNELSTARTKAART 4/9
OFFERTES, FACTUREN EN ATTESTEN gepubliceerd op 1-jun-26
INFORMATIEBLAD AANNEMERS Mijn VerbouwPremie (MVP)
offertes, facturen en attesten Mijn VerbouwLening (MVL)
BIJLAGE
Hierna vindt u voor elke categorie van werken een (niet exhaustief) overzicht van de deelwerken die wel en niet in
aanmerking komen voor MVL/MVP. Voor elke categorie van werken vermeldt u best de technische details (energetische
waarden, labels…) op de offertes en facturen. Welke details dat precies zijn, staat ook vermeld in de onderstaande tabel.
Dak
KOMT IN AANMERKING
enkel werken aan het dak van (in)direct verwarmde ruimtes
isolatiewerken:
```

### mvp-contractor-information-sheet p-da2df13f6fb33d3ddcd407e3 (context by lk-2562eeb2-ccad-4bed-b1b4-3b0f37c586e2)

```text
o werfinrichting -gebruik van containers, stellingen en hoogtewerkers
o door de aannemer (aan 6% btw) te huren materiaal om de werken uit te voeren
o parkeerverbod
1
Meer details hierover vindt u in het overzicht in Bijlage (‘technische info sterk aangeraden om te vermelden op de offerte/factuur’
van elke categorie van werken) op blz. 5 van dit instructieblad.
2
Een niet-exhaustief overzicht van de deelwerken per categorie van werken vindt u in bijlage van dit instructieblad.
instructies voor aannemers SNELSTARTKAART 1/9
OFFERTES, FACTUREN EN ATTESTEN gepubliceerd op 1-jun-26
INFORMATIEBLAD AANNEMERS Mijn VerbouwPremie (MVP)
offertes, facturen en attesten Mijn VerbouwLening (MVL)
FACTUREN
Waarvoor dienen de facturen?
Facturen zijn nodig om:
• een (stuk van) Mijn VerbouwLening uitbetaald te krijgen
• Mijn VerbouwPremie aan te vragen (max. 2 jaar oud, min. €1.000 excl. btw).
Welke informatie moet de factuur verplicht vermelden?
• uw adres- en bedrijfsgegevens en btw-nummer
• factuurnummer en -datum
```

### mvp-contractor-information-sheet p-2357d544a5344ba4f15db658 (context by lk-2562eeb2-ccad-4bed-b1b4-3b0f37c586e2)

```text
- plaatsing van nieuwe dak- of zolderisolatie voor (in)direct verwarmde ruimtes met Rd ≥ 4,5 m²K/W, eventueel
samen met verwijdering van asbesthoudende materialen in de dakbedekking of het onderdak 4
Bij asbestverwijdering4 moet de aannemer die het asbest verwijdert, de werken verplicht melden bij de
bevoegde diensten en het aangiftenummer van werken 30bis bij de Rijksdienst Sociale Zekerheid waarin de
asbestverwijderingswerken correct zijn gemeld toevoegen.
renovatiewerken, op voorwaarde dat er voldoende nieuwe isolatie geplaatst is:
- verwijdering van asbesthoudende materialen in de dakbedekking of in het onderdak4
- een overzetdak, op voorwaarde dat de oorspronkelijke dakbedekking geen asbest bevat
- afbraak en plaatsing van dakstructuren en vervanging door draagkrachtige elementen (bv. kepers), incl. de
draagvloeren voor hellende/platte daken, de houten dakconstructie, de dakplaten en de hellingslagen
- plaatsing van onderdak bij hellende daken met het oog op wind- en waterdichtheid
- plaatsing van waterdichte bedekking, bv. dakpannen, leien, roofing, riet
- preventieve en curatieve behandeling van houten dakstructuren tegen zwammen en insecten (bv. drenken,
injecteren met schimmel- en insectendodende producten)
- plaatsing van dakdoorbrekingen zoals dakramen en lichtkoepels met Ug ≤ 1,0 W/m²K3 en lichtkokers
- vervanging en plaatsing van dakgoten en afvoerpijpen. Ook de bekleding van bestaande dakgoten indien
samen met nieuwe waterdichte dakbedekking
- hellingschape of hellingsbeton bij de plaatsing van plat dak
- schouwwerken die gecombineerd zijn met werken aan draagstructuur/dakbedekking
KOMT NIET IN AANMERKING
```

### mvp-technical-ministerial-decree-2026 p-0239bd4a3f5e7803c12a6240 (context by lk-2562eeb2-ccad-4bed-b1b4-3b0f37c586e2, lk-496e5b3c-98a7-422e-bb49-086c469c521a, lk-5f137c2a-e16a-4e31-959b-4bb75355dcd1, lk-698ea4c1-5b9d-4485-ae72-2f5e977082fd, lk-71271c4c-5c54-46c2-99d6-86015e774db1, lk-c9cb0632-ec43-47af-bb9a-64318653bf61)

```text
In dit ministerieel besluit wordt verstaan onder:
1° beschermd volume: het beschermd volume zoals gedefinieerd in artikel 1.1.3, 14°, van het Energiedecreet van 8 mei 2009;
2° direct verwarmde ruimte: elke ruimte voorzien van een gebouwgebonden warmteafgiftetoestel;
3° indirect verwarmde ruimte: elke ruimte die zelf niet direct verwarmd wordt, maar die minstens één niet-permanente opening deelt met een direct verwarmde ruimte van dezelfde gebouweenheid. De openingen kunnen zich in horizontale, verticale en schuine scheidingsvlakken bevinden;
4° veranda: ruimte waarvan de dakbedekking voor minstens de helft transparant is en de toegevoegde wanden voor minstens de helft uit glas bestaan en die volledig kan afgesloten worden van de rest van de woning.
```

### mvp-technical-ministerial-decree-2026 p-0606e474f00fe97d63a01b4a (cited by lk-2562eeb2-ccad-4bed-b1b4-3b0f37c586e2, lk-496e5b3c-98a7-422e-bb49-086c469c521a, lk-5f137c2a-e16a-4e31-959b-4bb75355dcd1, lk-698ea4c1-5b9d-4485-ae72-2f5e977082fd, lk-71271c4c-5c54-46c2-99d6-86015e774db1, lk-c9cb0632-ec43-47af-bb9a-64318653bf61)

```text
De technische eisen en nadere regels, vermeld in artikel 6.4.1/1/1, achtste en negende lid van het Energiebesluit van 19 november 2010, zijn de volgende:
1° wat betreft de warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 4°, van het Energiebesluit van 19 november 2010:
a) de lucht-waterwarmtepomp inclusief eventuele geïntegreerde weerstandsverwarming voor legionellabescherming is de enige centrale verwarming voor de premiewoning, woongebouw, collectief woongebouw of nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw;
b) de hybride lucht-waterwarmtepomp is de combinatie van een nieuwe elektrische lucht-waterwarmtepomp die minstens gebruikt wordt voor ruimteverwarming, met een nieuwe of bestaande gascondensatieketel, aangesloten op hetzelfde afgiftesysteem, die beiden worden aangestuurd met een gemeenschappelijke regeling die de opwekker of opwekkers met het beste rendement selecteert;
c) de lucht-luchtwarmtepomp kan niet worden gebruikt voor actieve koeling. Als de lucht-luchtwarmtepomp over een actieve koelfunctie beschikt, moet de actieve koelfunctie onomkeerbaar uitgeschakeld zijn. Dit kan enkel aangetoond worden doordat 'omkeerbaar' een productoptie is die niet voorzien werd in de lucht-luchtwarmtepomp of de lucht-luchtwarmtepomp standaard niet omkeerbaar is. Als zijnde onomkeerbaar wordt niet beschouwd een softwarematige of andere tijdelijke manier van begrenzing;
d) in afwijking van 1°, c), mag de lucht-luchtwarmtepomp enkel gebruikt worden voor actieve koeling als deze lucht-luchtwarmtepomp de enige centrale verwarming is in de premiewoning, woongebouw, collectief woongebouw of nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw waar de lucht-luchtwarmtepomp wordt geplaatst en de premiewoning, woongebouw, collectief woongebouw of nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw waar de warmtepomp wordt geplaatst volledig fossielvrij is op de datum van de premieaanvraag;
e) de warmtepomp voldoet aan de minimale energie-efficiëntie eisen, zoals bepaald in bijlage 1 bij dit besluit;
f) de warmteafgifte moet gebeuren via een systeem met een maximale afgiftetemperatuur van 55° C;
g) de persoon die de kwaliteitsvolle uitvoering van de lucht-waterwarmtepomp, hybride lucht-waterwarmtepomp of de lucht-luchtwarmtepomp valideert moet beschikken over een certificaat van bekwaamheid, vermeld in artikel 8.5.1, §1, 6°, van het Energiebesluit van 19 november 2010;
h) de persoon die de kwaliteitsvolle uitvoering van de geothermische warmtepomp valideert moet beschikken over een certificaat van bekwaamheid, vermeld in artikel 8.5.1, § 1, 6° of 7°, van het Energiebesluit van 19 november 2010;
i) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de warmtepomp werd geplaatst;
2) de kostprijs van het materiaal en de plaatsing van de warmtepomp;
3) de soort, het merk en het type van de geplaatste warmtepomp;
4) het thermisch vermogen van de geplaatste warmtepomp;
5) in geval van elektrische warmtepompen: het elektrisch compressorvermogen;
6) in geval van gaswarmtepompen: het geïnstalleerd gasvermogen;
7) voor lucht-waterwarmtepompen: een verklaring dat de warmtepomp de enige centrale verwarming is voor het gebouw;
8) voor warmtepompen geplaatst in een premiewoning, woongebouw, collectief woongebouw of nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw: het Europees productlabel, Europese productfiche of het Europees pakketlabel met de minimale seizoensgebonden energie-efficiëntie of een bewijs van de minimale energie-efficiëntie, zoals vermeld in bijlage 1 bij dit besluit;
9) het certificeringsnummer van de persoon die de kwaliteitsvolle uitvoering van de installatie valideert, vermeld op het certificaat van bekwaamheid, vermeld in artikel 8.5.1, § 1, 6° of 7°, van het Energiebesluit van 19 november 2010, zoals vermeld in 1°, g) en h);
```

### mvp-technical-ministerial-decree-2026 p-64acc00a6cb6cabdeb957933 (cited by lk-2562eeb2-ccad-4bed-b1b4-3b0f37c586e2, lk-496e5b3c-98a7-422e-bb49-086c469c521a, lk-5f137c2a-e16a-4e31-959b-4bb75355dcd1, lk-698ea4c1-5b9d-4485-ae72-2f5e977082fd, lk-71271c4c-5c54-46c2-99d6-86015e774db1, lk-c9cb0632-ec43-47af-bb9a-64318653bf61)

```text
10) voor lucht-lucht warmtepompen, in voorkomend geval: de technische fiche waarop wordt aangetoond dat de lucht-luchtwarmtepomp niet kan worden gebruikt voor actieve koeling, zoals vermeld in 1°, c);
11) voor lucht-lucht warmtepompen waarvan de koelfunctie niet onomkeerbaar is uitgeschakeld: een verklaring dat de warmtepomp de enige centrale verwarming is in de premiewoning, woongebouw, collectief woongebouw of nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw en de premiewoning, woongebouw, collectief woongebouw of nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw geen fossiele brandstoffen gebruikt, wat kan worden aangetoond door, onder andere maar niet gelimiteerd tot, een bewijsstuk dat de installatie voor gebruik van fossiele brandstof permanent werd verwijderd zoals, in geval van verwarming met stookolie, een attest van buitengebruikstelling van de stookolietank conform de toepasselijke VLAREM regelgeving of in het geval van een gasaansluiting, een bewijsstuk dat de gasaansluiting werd verzegeld of verwijderd;
12) een verklaring dat de warmteafgifte gebeurt via een systeem met een maximale afgiftetemperatuur van 55° C;
13) in voorkomend geval: een verklaring dat de warmtepomp werd geïnstalleerd ter vervanging van de bestaande elektrische weerstandsverwarming in een premiewoning, nieuwe premiewoning, woongebouw, nieuw woongebouw, collectief woongebouw of nieuw collectief woongebouw die op het elektriciteitsdistributienet is aangesloten met toepassing van het uitsluitend nachttarief;
14) in voorkomend geval en voor een geothermische, lucht-water of lucht-lucht warmtepomp: een verklaring dat de warmtepomp werd geïnstalleerd in een gebouw gelegen in een gebied waar geen aardgasdistributienet aanwezig is op het ogenblik van de uitvoering van de werken;
15) een verklaring dat de persoon die de kwaliteitsvolle uitvoering van de installatie valideert beschikt over een certificaat van bekwaamheid, vermeld in artikel 8.5.1, § 1, 6° of 7°, van het Energiebesluit van 19 november 2010;
16) het koelmiddel van de geplaatste warmtepomp.
2° wat betreft de warmtepompboiler, vermeld in artikel 6.4.1/1/1, eerste lid, 5°, van het Energiebesluit van 19 november 2010:
a) de warmtepompboiler beschikt over een Europees productlabel toegekend volgens de Gedelegeerde Verordening 812/2013 betreffende energie-etikettering van waterverwarmingstoestellen, warmwatertanks en pakketten van waterverwarmingstoestellen en zonne-energie-installaties van A+ of beter;
b) voor een woongebouw of collectief woongebouw komt de gelijktijdige installatie van meerdere warmtepompboilers in aanmerking;
c) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de warmtepompboiler werd geplaatst;
2) de kostprijs van het materiaal en de plaatsing van de warmtepompboiler;
3) het merk en het type van de warmtepompboiler;
4) het thermisch vermogen van de warmtepompboiler;
5) het elektrisch compressorvermogen van de warmtepompboiler;
6) het aantal liter van het opslagvat;
7) het Europees productlabel toegekend volgens de Gedelegeerde Verordening 812/2013 betreffende energie-etikettering van waterverwarmingstoestellen, warmwatertanks en pakketten van waterverwarmingstoestellen en zonne-energie-installaties;
8) een verklaring dat de geïnstalleerde warmtepompboiler of warmtepompboilers beschikken over een regeling om de warm watertemperatuur te verhogen bij een extern signaal om zo aan thermische opslag te doen;
9) het type koelmiddel van de warmtepompboiler.
```

### mvp-technical-ministerial-decree-2026 p-5a70408ba277ba7fcefa3b02 (context by lk-2562eeb2-ccad-4bed-b1b4-3b0f37c586e2, lk-71271c4c-5c54-46c2-99d6-86015e774db1)

```text
De nadere regels en technische vereisten, vermeld in artikel 6.4.1/2, §2, juncto artikel 6.4.1/1, §1, achtste en negende lid, van het Energiebesluit van 19 november 2010, zijn de volgende:
1° wat betreft de nieuw geplaatste dak- of zoldervloerisolatie, vermeld in artikel 6.4.1/1, §1, eerste lid, 1°, van het Energiebesluit van 19 november 2010:
a) de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag mag niet mee worden verrekend om aan de minimumeis te komen;
b) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
c) de premie wordt berekend op basis van de dak- of zoldervloeroppervlakte die met het nieuw aangekochte isolatiemateriaal werd geïsoleerd en kan nooit het aantal vierkante meter aangekocht isolatiemateriaal overschrijden;
d) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn komt in aanmerking;
e) de premie is geldig voor ofwel dakisolatie ofwel zoldervloerisolatie binnen hetzelfde beschermd volume, niet voor beide;
f) zoldervloerisolatie wordt alleen als dakisolatie beschouwd wanneer het de vloer van een onverwarmde zolder betreft;
g) als het de isolatie van een hellend dak betreft, moet ook een dampscherm aanwezig zijn langs de binnenzijde van het gebouw;
h) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de werken werden uitgevoerd;
2) de soort, het merk en het type van het isolatiemateriaal;
3) de kostprijs van het materiaal en de plaatsing;
4) het aantal vierkante meter isolatiemateriaal;
5) de dikte van het geplaatste isolatiemateriaal;
6) de Rd-waarde van het geplaatste isolatiemateriaal;
7) de vermelding of de isolatie werd aangebracht in het dak dan wel op de zoldervloer;
8) een verklaring dat de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag niet is mee verrekend;
9) een verklaring dat de lambdawaarden die gebruikt werden voor de berekening van de Rd-waarde werden bepaald volgens de richtlijnen van ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
10) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van direct of indirect verwarmde ruimtes;
```

### flemish-heritage-decree-2013 p-59d8f5a76b1ccc8e8ee6c2ca (context by lk-48fa3b47-2d7b-48cf-835a-8be8b71e26a4)

```text
Iedereen die voor eigen rekening of als tussenpersoon een geïnventariseerd goed, overeenkomstig artikel 4.1.1, verkoopt, verhuurt voor meer dan negen jaar, inbrengt in een vennootschap, een erfpacht of een opstalrecht vestigt of overdraagt of op andere wijze de eigendomsoverdracht met een vergeldend karakter van het goed bewerkstelligt, vermeldt in de onderhandse of authentieke akte dat het onroerend goed opgenomen is in een van de vastgestelde inventarissen, vermeld in artikel 4.1.1, en de rechtsgevolgen die aan de opname verbonden zijn door een verwijzing naar hoofdstuk 4 van dit decreet in de akte op te nemen.
Als de instrumenterend ambtenaar een onderhandse akte in een authentieke akte dient op te nemen, waarbij de eerste niet beantwoordt aan de voorschriften van het eerste lid, dan wijst hij de partijen bij de opmaak van de akte op het eerste lid.
De Vlaamse Regering kan de nadere regels voor de informatieplicht bepalen.
```

### flemish-heritage-decree-2013 p-969d98eb88b14458c4603427 (cited by lk-48fa3b47-2d7b-48cf-835a-8be8b71e26a4)

```text
Het is verboden zonder toelating van het agentschap of in voorkomend geval van de erkende onroerenderfgoedgemeente een archeologisch vooronderzoek met ingreep in de bodem, een archeologische opgraving of graafwerken uit te voeren met de bedoeling archeologische sites op te sporen en vrij te leggen of archeologische artefacten uit hun originele context te verwijderen.
```

### flemish-heritage-decree-2013 p-c346ea6f00868d0223edb87c (context by lk-48fa3b47-2d7b-48cf-835a-8be8b71e26a4)

```text
De aanvrager van een omgevingsvergunning voor stedenbouwkundige handelingen met ingreep in de bodem of van een omgevingsvergunning voor het verkavelen van gronden stelt een erkend archeoloog aan in de gevallen, vermeld in artikel 5.4.1 en 5.4.2 om een archeologienota waarvan akte is genomen te verkrijgen.
De archeologienota waarvan akte is genomen of de gemelde archeologienota wordt toegevoegd bij de aanvraag van omgevingsvergunning voor stedenbouwkundige handelingen of de omgevingsvergunning voor het verkavelen van gronden.
Als bij de aanvraag een gemelde archeologienota is toegevoegd, bezorgt de aanvrager de archeologienota waarvan akte is genomen aan de vergunningverlenende overheid voor het verstrijken van de vervaltermijnen, vermeld in artikel 32, § 1, § 2 en § 3, artikel 46, § 1, en artikel 66, § 1, § 2, § 2/1 en § 3, van het decreet van 25 april 2014 betreffende de omgevingsvergunning.
```

### flemish-heritage-decree-2013 p-7eebeb96d04eb5f7a421d170 (context by lk-48fa3b47-2d7b-48cf-835a-8be8b71e26a4)

```text
§ 3. Als het agentschap of in voorkomend geval de erkende onroerenderfgoedgemeente het archeologisch vooronderzoek met ingreep in de bodem weigert of er voorwaarden aan koppelt, kan de initiatiefnemer, de door de initiatiefnemer aangestelde erkende archeoloog of het agentschap een georganiseerd administratief beroep instellen bij de Vlaamse Regering. De Vlaamse Regering kan over het beroepschrift advies inwinnen bij de Vlaamse Commissie Onroerend Erfgoed. De Vlaamse Regering bepaalt de nadere regels daarvoor.
```

### flemish-heritage-decree-2013 p-7eabe0505115ef06a717755c (cited by lk-48fa3b47-2d7b-48cf-835a-8be8b71e26a4)

```text
Het agentschap of in voorkomend geval de erkende onroerenderfgoedgemeente gaat na of de gemelde archeologienota in overeenstemming is met de code van goede praktijk, vermeld in artikel 5.3.1. In bevestigend geval neemt het agentschap of in voorkomend geval de erkende onroerenderfgoedgemeente akte van de melding. Als het voorgestelde programma van maatregelen in de gemelde archeologienota geen adequate omgang met het archeologisch erfgoed garandeert of geen nuttige kenniswinst oplevert, neemt het agentschap of de erkende onroerenderfgoedgemeente geen akte van de melding.
Het agentschap of, in voorkomend geval, de erkende onroerenderfgoedgemeente brengt de erkende archeoloog binnen een termijn van vijftien dagen die ingaat op de dag na de dag waarop de melding is ingediend, op de hoogte van de meldingsakte via het daarvoor voorziene digitale platform. De erkende archeoloog brengt de initiatiefnemer schriftelijk op de hoogte van de meldingsakte. Het agentschap of in voorkomend geval de erkende onroerenderfgoedgemeente kan in de meldingsakte voorwaarden opleggen. Als de termijn van vijftien dagen wordt overschreden, wordt het agentschap of in voorkomend geval de erkende onroerenderfgoedgemeente geacht akte te hebben genomen van de archeologienota. De Vlaamse Regering kan daarvoor de nadere regels bepalen.
Als het agentschap of de erkende onroerenderfgoedgemeente van de archeologienota akte neemt, er geen akte van neemt of er voorwaarden aan koppelt, kan de initiatiefnemer, de door de initiatiefnemer aangestelde erkende archeoloog of het agentschap een georganiseerd administratief beroep instellen bij de Vlaamse Regering. De Vlaamse Regering kan over het beroepschrift advies inwinnen bij de Vlaamse Commissie Onroerend Erfgoed. De Vlaamse Regering bepaalt de nadere regels daarvoor.
In voorkomend geval geldt de aktename als toelating voor de in de archeologienota omschreven archeologische opgraving in de mate dat de vergunde werken, vermeld in artikel 5.4.1 en 5.4.2, overeenstemmen met de werken zoals omschreven in de archeologienota waarvan akte is genomen. De Vlaamse Regering kan de nadere regels daarvoor bepalen.
De Vlaamse Regering bepaalt de nadere regels over het verspreiden van de informatie uit de archeologienota waarvan akte is genomen ten aanzien van alle belanghebbenden.
```

### flemish-heritage-decree-2013 p-4abf168ae89e753d7fb1aae8 (cited by lk-48fa3b47-2d7b-48cf-835a-8be8b71e26a4)

```text
Het agentschap of in voorkomend geval de erkende onroerenderfgoedgemeente gaat na of de gemelde archeologienota in overeenstemming is met de code van goede praktijk, vermeld in artikel 5.3.1. In bevestigend geval neemt het agentschap of in voorkomend geval de erkende onroerenderfgoedgemeente akte van de melding. Als het voorgestelde programma van maatregelen in de gemelde archeologienota geen adequate omgang met het archeologisch erfgoed garandeert of geen nuttige kenniswinst oplevert, neemt het agentschap of de erkende onroerenderfgoedgemeente geen akte van de melding.
Het agentschap of, in voorkomend geval, de erkende onroerenderfgoedgemeente brengt de erkende archeoloog binnen een termijn van vijftien dagen, die ingaat op de dag na de dag waarop de melding is ingediend, op de hoogte van de meldingsakte via het daarvoor voorziene digitale platform. De erkende archeoloog brengt de initiatiefnemer schriftelijk op de hoogte van de meldingsakte. Het agentschap of in voorkomend geval de erkende onroerenderfgoedgemeente kan in de meldingsakte voorwaarden opleggen. Als de termijn van vijftien dagen wordt overschreden, wordt het agentschap of in voorkomend geval de erkende onroerenderfgoedgemeente geacht akte te hebben genomen van de archeologienota. De Vlaamse Regering kan daarvoor de nadere regels bepalen.
Als het agentschap of de erkende onroerenderfgoedgemeente van de archeologienota akte neemt, er geen akte van neemt of er voorwaarden aan koppelt, kan de initiatiefnemer, de door de initiatiefnemer aangestelde erkende archeoloog of het agentschap een georganiseerd administratief beroep instellen bij de Vlaamse Regering. De Vlaamse Regering kan over het beroepschrift advies inwinnen bij de Vlaamse Commissie Onroerend Erfgoed. De Vlaamse Regering bepaalt de nadere regels daarvoor.
In voorkomend geval geldt de aktename als toelating voor het archeologisch vooronderzoek met ingreep in de bodem. De Vlaamse Regering kan de nadere regels daarvoor bepalen.
```

### flemish-heritage-decree-2013 p-900af9c7c772191bdd534479 (cited by lk-48fa3b47-2d7b-48cf-835a-8be8b71e26a4)

```text
Het agentschap of in voorkomend geval de erkende onroerenderfgoedgemeente gaat na of de gemelde nota in overeenstemming is met de code van goede praktijk, vermeld in artikel 5.3.1. In bevestigend geval neemt het agentschap of in voorkomend geval de erkende onroerenderfgoedgemeente akte van de melding. Als het voorgestelde programma van maatregelen in de gemelde nota geen adequate omgang met het archeologisch erfgoed garandeert of geen nuttige kenniswinst oplevert, neemt het agentschap of de erkende onroerenderfgoedgemeente geen akte van de melding.
Het agentschap of, in voorkomend geval, de erkende onroerenderfgoedgemeente brengt de erkende archeoloog binnen een termijn van vijftien dagen, die ingaat op de dag na de dag waarop de melding is ingediend, op de hoogte van de meldingsakte via het daarvoor voorziene digitale platform. De erkende archeoloog brengt de initiatiefnemer schriftelijk op de hoogte van de meldingsakte. Het agentschap of in voorkomend geval de erkende onroerenderfgoedgemeente kan in de meldingsakte voorwaarden opleggen. Als de termijn van vijftien dagen wordt overschreden, wordt het agentschap of in voorkomend geval de erkende onroerenderfgoedgemeente geacht akte te hebben genomen van de archeologienota. De Vlaamse Regering kan daarvoor de nadere regels bepalen.
Als het agentschap of de erkende onroerenderfgoedgemeente van de nota akte neemt, er geen akte van neemt of er voorwaarden aan koppelt, kan de initiatiefnemer, de door de initiatiefnemer aangestelde erkende archeoloog of het agentschap een georganiseerd administratief beroep instellen bij de Vlaamse Regering. De Vlaamse Regering kan over het beroepschrift advies inwinnen bij de Vlaamse Commissie Onroerend Erfgoed. De Vlaamse Regering bepaalt de nadere regels daarvoor.
In voorkomend geval geldt de aktename als toelating voor de in de nota omschreven archeologische opgraving in de mate dat de vergunde werken, vermeld in artikel 5.4.3, overeenstemmen met de werken zoals omschreven in de nota waarvan akte is genomen. De Vlaamse Regering kan de nadere regels daarvoor bepalen.
De Vlaamse Regering bepaalt de nadere regels over het verspreiden van de informatie uit de nota waarvan akte is genomen ten aanzien van alle belanghebbenden.
```

### flemish-heritage-decree-2013 p-812599f2715b2c889604167c (context by lk-48fa3b47-2d7b-48cf-835a-8be8b71e26a4)

```text
De door de Vlaamse Regering daartoe aangewezen personeelsleden hebben voor het onderzoek naar de erfgoedwaarden toegang tot de archeologische sites, monumenten, cultuurhistorische landschappen en stads- en dorpsgezichten die in aanmerking komen voor bescherming. Tot particuliere woningen en bedrijfslokalen hebben ze evenwel alleen toegang tussen negen uur en eenentwintig uur en met machtiging van de voorzitter van de rechtbank van eerste aanleg of na toestemming van de zakelijkrechthouder en in voorkomend geval de gebruiker.
```

### flemish-heritage-government-decree-2014 p-e6314fb96bed4f57c3d42343 (context by lk-48fa3b47-2d7b-48cf-835a-8be8b71e26a4)

```text
Als het agentschap of in voorkomend geval de erkende onroerenderfgoedgemeente akte neemt van de nota, er geen akte van neemt of er voorwaarden aan koppelt, kan de initiatiefnemer, de door hem aangestelde erkende archeoloog of het agentschap een georganiseerd administratief beroep instellen bij de minister volgens de procedure, vermeld in afdeling 6.
```

### flemish-heritage-government-decree-2014 p-294c085880bad5279c401a83 (cited by lk-48fa3b47-2d7b-48cf-835a-8be8b71e26a4)

```text
Als de ingreep in de bodem van de vergunde werken afwijkt van de ingreep in de bodem van de werken, omschreven in de archeologienota waarvan akte is genomen, geldt de aktename niet als toelating voor de maatregelen die erin omschreven zijn. In voorkomend geval geldt de procedure overeenkomstig artikel 5.4.16 tot en met artikel 5.4.21 van het Onroerenderfgoeddecreet van 12 juli 2013.
```

### flemish-heritage-government-decree-2014 p-5c5171548188f49d7b1cf2f9 (context by lk-48fa3b47-2d7b-48cf-835a-8be8b71e26a4)

```text
De erkende onroerenderfgoedgemeente bezorgt de archeologienota's en nota's waar ze akte van neemt aan het agentschap en in voorkomend geval aan de erkende intergemeentelijke onroerenderfgoeddienst waar ze deel van uitmaakt.
Het agentschap bezorgt de archeologienota's en nota's waar het akte van neemt in voorkomend geval aan de erkende intergemeentelijke onroerenderfgoeddienst.
Als de archeologienota of de nota betrekking heeft op percelen die op het grondgebied van verschillende gemeenten liggen, bezorgt het agentschap de archeologienota of nota waarvan akte is genomen aan de erkende onroerenderfgoedgemeente.
Het agentschap stelt de resultaten van het archeologisch vooronderzoek publiek beschikbaar op zijn website.
```

### flemish-heritage-government-decree-2014 p-18a6c9a8ac592f57fd622684 (context by lk-48fa3b47-2d7b-48cf-835a-8be8b71e26a4)

```text
De aanvraag tot toelating om een archeologisch vooronderzoek met ingreep in de bodem of een archeologische opgraving met het oog op wetenschappelijke vraagstellingen uit te voeren, bevat, naast de gegevens, vermeld in artikel 5.5.3 van het Onroerenderfgoeddecreet van 12 juli 2013, minstens de volgende bijkomende gegevens:
1° een samenvatting van de resultaten van het al uitgevoerde archeologisch vooronderzoek;
2° de competenties waarover de uitvoerders van het archeologisch vooronderzoek of de archeologische opgraving beschikken;
3° een gemotiveerd voorstel over het bewaren of deponeren van het archeologisch ensemble dat het resultaat is van het archeologisch vooronderzoek met ingreep in de bodem of de archeologische opgraving;
4° de plannen, kaarten en foto's, die noodzakelijk zijn voor een goed begrip van de aanvraag tot toelating.
```

### flemish-heritage-government-decree-2014 p-f129009bba294cd143262132 (cited by lk-48fa3b47-2d7b-48cf-835a-8be8b71e26a4)

```text
Met toepassing van artikel 5.1.4 van het Onroerenderfgoeddecreet van 12 juli 2013 en in afwijking van artikel 5.5.1 tot en met artikel 5.5.3, van dit besluit geldt voor archeologische vooronderzoeken met ingreep in de bodem en archeologische opgravingen die volgen op een toevalsvondst en uitgevoerd worden door het agentschap, een onmiddellijke toelating.
```

### flemish-heritage-government-decree-2014 p-e78cea73e1fb5ee9409afd44 (context by lk-48fa3b47-2d7b-48cf-835a-8be8b71e26a4)

```text
Als het agentschap de toelating om een archeologisch vooronderzoek met ingreep in de bodem of een archeologische opgraving met het oog op wetenschappelijke vraagstellingen uit te voeren, weigert of er voorwaarden aan koppelt, kan de erkende archeoloog een georganiseerd administratief beroep instellen bij de minister volgens de procedure, vermeld in afdeling 6.
```

### flemish-energy-decree-2010 p-53cc2d1c60b9a94265eddfb6 (context by lk-496e5b3c-98a7-422e-bb49-086c469c521a, lk-c9cb0632-ec43-47af-bb9a-64318653bf61)

```text
§6. Voor de controle op de voorwaarden tot deelname aan het centraal examen en de erkenningsvoorwaarden voor energiedeskundigen worden de volgende categorieën van persoonsgegevens verwerkt in de energieprestatiecertificatendatabank:
1° de identificatiegegevens van de energiedeskundige;
2° de datum van betaling van de retributie voor deelname aan het centraal examen;
3° de inschrijvingsdatum voor het centraal examen;
4° de datum van het examenresultaat;
5° het examenresultaat.
Het VEKA is de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming, van de gegevens die opgenomen worden in de Energieprestatiecertificatendatabank.
Bij de verwerking van de persoonsgegevens van de betrokkenen worden passende technische en organisatorische maatregelen gehandhaafd zodat de verwerking voldoet aan de vereisten van de algemene verordening gegevensbescherming en de bescherming van de rechten van de betrokkenen wordt gewaarborgd. Daarbij worden de passende technische en organisatorische maatregelen genomen om een overeenkomstig het risico afgestemd beveiligingsniveau te waarborgen conform artikel 32 van de algemene verordening gegevensbescherming.
Voor de verwerkingen van de persoonsgegevens van de betrokkenen worden de gepaste technische en organisatorische maatregelen tegen onbevoegde of onrechtmatige verwerking genomen en wordt op regelmatige basis de geschiktheid van die veiligheidsmaatregelen geëvalueerd en waar nodig aangepast.
Het VEKA neemt passende maatregelen opdat de betrokkenen overeenkomstig artikel 12 van de algemene verordening gegevensbescherming in een beknopte, transparante, begrijpelijke en gemakkelijk toegankelijke vorm en in duidelijke en eenvoudige taal toegang heeft tot de noodzakelijke informatie en communicatie in verband met de verwerking van zijn persoonsgegevens.
Bij de verwerking van de persoonsgegevens van de betrokkenen worden alle redelijke maatregelen genomen om ervoor te zorgen dat de persoonsgegevens juist zijn en indien nodig geactualiseerd worden. Onjuiste persoonsgegevens worden onmiddellijk gewist of verbeterd.
De betrokkenen bij de verwerking van de persoonsgegevens in het kader van het centraal examen zijn de energiedeskundigen.
Voor de verwerking van de persoonsgegevens, vermeld in het eerste lid, geldt een bewaartermijn van vijf jaar na het einde van de erkenning als energiedeskundige.
```

### flemish-energy-decree-2010 p-5deac2a72663e3285c32b6ec (cited by lk-496e5b3c-98a7-422e-bb49-086c469c521a, lk-c9cb0632-ec43-47af-bb9a-64318653bf61)

```text
§1. Om de kwaliteit van aannemers en installateurs te garanderen wordt er op vrijwillige basis respectievelijk een certificaat van bekwaamheid ingevoerd voor de volgende categorieën van werken:
1° de installatie van fotovoltaïsche zonne-energiesystemen, inclusief de integratie in en op dakbedekkingen;
1°/1 de installatie van fotovoltaïsche zonne-energiesystemen, inclusief de integratie in en op dakbedekkingen en met inbegrip van de opslag van energie, waaronder de opslag in thuisbatterijen, en oplaadpunten die vraagsturing mogelijk maken;
2° de installatie van thermische zonne-energiesystemen voor de productie van sanitair warm water, inclusief de integratie in en op dakbedekkingen;
3° de installatie van thermische zonne-energiesystemen voor de gecombineerde productie van sanitair warm water en verwarming, inclusief de integratie in en op dakbedekkingen;
4° de installatie van een biomassakachel voor gedecentraliseerde verwarming;
5° de installatie van een biomassaketel voor de productie van sanitair warm water of verwarming;
6° de installatie van warmtepompen, met uitzondering van ondiepe geothermische systemen, als vermeld in 7°;
7° de installatie van systemen voor de warmteterugwinning door ondiepe geothermische systemen op voorwaarde dat boringen zoals vermeld in artikel 6, 7°, van het VLAREL worden uitgevoerd door een erkend boorbedrijf;
8° de plaatsing van binnenmuurisolatie.
```

### flemish-energy-decree-2010 p-51982e1c55cac822aa1c2207 (cited by lk-496e5b3c-98a7-422e-bb49-086c469c521a, lk-c9cb0632-ec43-47af-bb9a-64318653bf61)

```text
§ 2. Het certificaat van bekwaamheid, vermeld in paragraaf 1, mogen alleen worden uitgereikt door een organisatie die daartoe door de minister is gemachtigd.
De certificaten die overeenkomstig de criteria van de richtlijn (EU) 2018/2001 werden uitgevaardigd door een door een ander gewest of een andere Europese lidstaat daarvoor gemachtigde instantie, zijn gelijkwaardig aan een certificaat van bekwaamheid dat werd afgeleverd door de instantie, vermeld in het eerste lid.
```

### flemish-energy-decree-2010 p-81420ea41c11bbcbad85f728 (context by lk-496e5b3c-98a7-422e-bb49-086c469c521a, lk-c9cb0632-ec43-47af-bb9a-64318653bf61)

```text
§ 3. Het certificaat van bekwaamheid kan alleen op individuele basis worden toegekend aan een natuurlijke persoon. Om te worden gecertificeerd voldoet de aanvrager die het certificaat wil verkrijgen aan de volgende voorwaarden :
1° voor die categorie de opleiding gevolgd hebben bij een door het VEKA erkende opleidingsinstelling;
2° beschikken over een getuigschrift waaruit blijkt dat hij voor die categorie geslaagd is voor het examen, vermeld in artikel 8.4.1, § 2, 1°, en dat niet ouder is dan twaalf maanden;
3° voor de categorie waarvoor de aanvraag tot het verkrijgen van het certificaat van bekwaamheid wordt gedaan, beschikken over minstens één maand relevante beroepservaring;
4° ...;
5° voldoen aan de door de minister vastgestelde voorwaarden betreffende basisopleiding of beroepsopleiding voor een basisberoep.
De minister kan nadere regels bepalen betreffende de inhoud van de beroepservaring, vermeld in het eerste lid, 3°.
```

### flemish-heritage-decree-2013 p-c935197ffa0a20ffb6494412 (context by lk-4baedb0c-4cdc-44a7-a8c0-112f40c34b72)

```text
De archeologische opgraving, beperkt tot de zone die daadwerkelijk verstoord wordt door de geplande ingreep in de bodem, moet worden uitgevoerd overeenkomstig de voorwaarden van de aktename en de code van goede praktijk.
Bij verkavelingsdossiers heeft de opgraving in voorkomend geval betrekking op de volledige zone die voor ontwikkeling in aanmerking komt en op het volledige projectgebied.
```

### flemish-heritage-decree-2013 p-935a8ae7415825bc013c553e (context by lk-4baedb0c-4cdc-44a7-a8c0-112f40c34b72)

```text
De archeologische opgraving, die beperkt is tot de zone die daadwerkelijk verstoord wordt door de geplande ingreep in de bodem, moet worden uitgevoerd overeenkomstig de voorwaarden van de aktename en de code van goede praktijk. Bij verkavelingsdossiers heeft de opgraving in voorkomend geval betrekking op de volledige zone die voor ontwikkeling in aanmerking komt en op het volledige projectgebied.
```

### flemish-heritage-decree-2013 p-b00934c8434ed57c31128115 (cited by lk-4baedb0c-4cdc-44a7-a8c0-112f40c34b72)

```text
In het geval dat er alleen een archeologisch vooronderzoek zonder ingreep in de bodem plaatsvond omdat een archeologisch vooronderzoek met ingreep in de bodem onmogelijk of juridisch, economisch of maatschappelijk onwenselijk was voorafgaand aan het aanvragen van de omgevingsvergunning voor stedenbouwkundige handelingen of voor het verkavelen van gronden, meldt de door de initiatiefnemer aangestelde erkende archeoloog een archeologienota aan het agentschap of in voorkomend geval aan de erkende onroerenderfgoedgemeente via het digitale platform dat het agentschap daarvoor beschikbaar stelt. Als de archeologienota betrekking heeft op percelen die op het grondgebied van meerdere gemeenten liggen, meldt de erkende archeoloog de archeologienota bij het agentschap.
Die archeologienota bevat minstens de volgende gegevens:
1° de naam en het adres van de initiatiefnemer;
2° het erkenningsnummer van de erkende archeoloog;
3° de woonplaats of maatschappelijke zetel van de erkende archeoloog;
4° de locatie van het archeologisch vooronderzoek met in voorkomend geval de kadastrale gegevens van de betrokken percelen;
5° de redenen en motivering waarom het vooronderzoek voor het indienen van de vergunning beperkt wordt tot een vooronderzoek zonder ingreep in de bodem;
6° de resultaten van het archeologisch vooronderzoek zonder ingreep in de bodem;
7° een plan waarop de betrokken percelen, de precieze plaats van het archeologisch vooronderzoek en de geplande werken nauwkeuring worden afgelijnd;
8° de voorgestelde uitvoeringswijze van het archeologisch vooronderzoek met ingreep in de bodem.
De Vlaamse Regering kan de in de archeologienota op te nemen gegevens nader omschrijven of uitbreiden.
```

### mvp-technical-ministerial-decree-2026 p-ecff76706f78f9991acda914 (cited by lk-5f137c2a-e16a-4e31-959b-4bb75355dcd1, lk-698ea4c1-5b9d-4485-ae72-2f5e977082fd, lk-71271c4c-5c54-46c2-99d6-86015e774db1)

```text
Minimale energie-efficiëntie eisen voor wat betreft de warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 4°, van het Energiebesluit van 19 november 2010
Definities:
- Verordening (EU) Nr. 811/2013: de Gedelegeerde Verordening (EU) Nr. 811/2013 van de Commissie van 18 februari 2013 ter aanvulling van Richtlijn 2010/30/EU van het Europees Parlement en de Raad wat de energie-etikettering van ruimteverwarmingstoestellen, combinatieverwarmingstoestellen, pakketten van ruimteverwarmingstoestellen, temperatuurregelaars en zonne-energie-installaties en pakketten van combinatieverwarmingstoestellen, temperatuurregelaars en zonne-energie-installaties betreft;
- Verordening (EU) Nr. 626/2011: de Gedelegeerde Verordening (EU) van de Commissie nr. 626/2011 van 4 mei 2011 houdende aanvulling van Richtlijn 2010/30/EU van het Europees Parlement en de Raad met betrekking tot de energie-etikettering van airconditioners;
- Het Europees productlabel voor geothermische warmtepompen en lucht/water warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 4°, van het Energiebesluit:
* Voor ruimteverwarmingstoestellen: het etiket dat in overeenstemming met punt 1 van bijlage III van de Verordening (EU) Nr. 811/2013 verstrekt wordt voor elk ruimteverwarmingstoestel, overeenkomstig de seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming die in punt 1 van bijlage II van de Verordening (EU) Nr. 811/2013 zijn vastgesteld;
* Voor combinatieverwarmingstoestellen: het etiket dat in overeenstemming met punt 2 van bijlage III van de Verordening (EU) Nr. 811/2013 verstrekt wordt voor elk combinatieverwarmingstoestel, overeenkomstig de seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming en de energie-efficiëntieklassen voor waterverwarming die in de punten 1 en 2 van bijlage II van de Verordening (EU) Nr. 811/2013 zijn vastgesteld;
- Het Europees productlabel voor lucht/lucht warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 4°, van het Energiebesluit: het etiket dat in overeenstemming met bijlage III van de Verordening (EU) Nr. 626/2011 verstrekt wordt, overeenkomstig de energie-efficiëntieklassen als beschreven in bijlage II van de Verordening (EU) Nr. 626/2011 en die in bijlage VII van de Verordening (EU) Nr. 626/2011 zijn vastgesteld
- Het Europees pakketlabel voor hybride lucht/water warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 4°, van het Energiebesluit:
* Voor pakketten van ruimteverwarmingstoestellen, warmteregelaars en zonne-energie-installaties: enerzijds het etiket dat in overeenstemming is met punt 3 van bijlage III van de Verordening (EU) nr. 811/2013 verstrekt wordt voor elk pakket van ruimteverwarmingstoestel, temperatuurregelaar en zonne-energie-installatie, overeenkomstig de seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming die in punt 1 van bijlage II van de Verordening (EU) nr. 811/2013 zijn vastgesteld, en anderzijds de productkaart die voor elk pakket van ruimteverwarmingstoestel, temperatuurregelaar en zonne-energie-installatie, zoals vastgesteld in punt 5 van bijlage IV van de Verordening (EU) nr. 811/2013, wordt verstrekt, met daarop vermeld de seizoensgebonden energie-efficiëntie van ruimteverwarming door het pakket.
* Voor pakketten van combinatieverwarmingstoestellen, temperatuurregelaars en zonne-energieinstallaties: enerzijds het etiket dat in overeenstemming is met punt 4 van bijlage III van de Verordening (EU) nr. 811/2013 verstrekt wordt voor elk pakket van combinatieverwarmingstoestellen, temperatuurregelaar en zonne-energie-installatie overeenkomstig de seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming die in punt 1 en punt 2 van bijlage II van de Verordening (EU) nr. 811/2013 zijn vastgesteld, en anderzijds de productkaart die voor elk pakket van combinatieverwarmingstoestel, temperatuurregelaar en zonne-energie-installatie, zoals vastgesteld in punt 6 van bijlage IV van de Verordening (EU) nr. 811/2013, wordt verstrekt, met daarop vermeld de seizoensgebonden energie-efficiëntie van ruimteverwarming door het pakket;
- Verordening (EU) Nr. 813/2013: de Gedelegeerde Verordening (EU) van de commissie nr. 813/2013 van 2 augustus 2013 tot uitvoering van Richtlijn 2009/125/EG van het Europees Parlement en de Raad wat eisen inzake ecologisch ontwerp voor ruimteverwarmingstoestellen en combinatieverwarmingstoestellen betreft;
- Verordening (EU) Nr. 2016/2281: de Gedelegeerde Verordening (EU) van de Commissie nr. 2016/2281 van 30 november 2016 tot uitvoering van Richtlijn 2009/125/EG van het Europees Parlement en de Raad betreffende de totstandbrenging van een kader voor het vaststellen van eisen inzake ecologisch ontwerp voor energiegerelateerde producten, wat betreft eisen inzake ecologisch ontwerp voor luchtverwarmingsproducten, koelproducten, hogetemperatuurproces-chillers en ventilatorluchtkoelers;
- De Europese productfiche voor geothermische en lucht/water warmtepompen: de productfiche die in overeenstemming met tabel 2 van bijlage II van de Verordening (EU) Nr. 813/2013 verstrekt wordt voor ruimteverwarmingstoestellen met warmtepomp en combinatieverwarmingstoestellen met warmtepomp;
- De Europese productfiche voor lucht/lucht warmtepompen: de productfiche die in overeenstemming met tabel 14 van bijlage II van de Verordening (EU) Nr. 2016/2281 verstrekt wordt voor lucht/lucht warmtepompen.
Tabel
Minimaal Europees productlabel voor
ruimteverwarming, minimale seizoensgebonden energie-efficiëntie of minimale Europese pakketlabeleis
Type warmtepomp <= 12 kW > 12kW & <= 70 kW > 70 kW
1.Geothermisch A++ A++ 150% <= Ns*
```

### mvp-technical-ministerial-decree-2026 p-d2ce736bf1a1c320abb08c75 (cited by lk-5f137c2a-e16a-4e31-959b-4bb75355dcd1)

```text
2. Lucht/water A+ A+ 123% <= Ns*
3. Lucht/lucht A+ 137% <= Ns**
137% <= Ns**
4. Hybride lucht/water 110% <= Ns*** 110% <= Ns*** 110% <= Ns***
waarin: Ns de seizoensgebonden energie-efficiëntie is van de warmtepomp volgens de Europese productfiche.
* bepaald wordt volgens Verordening 813/2013 van de Commissie van 2 augustus 2013 tot uitvoering van Richtlijn 2009/125/EG van het Europees Parlement en de Raad wat eisen inzake ecologisch ontwerp voor ruimteverwarmingstoestellen en combinatieverwarmingstoestellen betreft;
** als volgt wordt vastgelegd:
Ns = COP/2,5
waarbij COP de prestatiecoëfficiënt is die gemeten wordt bij 6° C natte bol buitentemperatuur en 20° C binnentemperatuur, volgens EN 14511;
*** de hybride warmtepomp beschikt over een Europees pakketlabel voor ruimteverwarmingstoestellen met warmtepomp en combinatieverwarmingstoestellen met warmtepomp als hoofdverwarming met een minimale seizoensgebonden energie-efficiëntie voor ruimteverwarming Ns door het pakket onder gemiddelde klimaatomstandigheden van 110% voor de combinatie van een gasketel, lucht-waterwarmtepomp en regeling. Een eventueel zonthermisch systeem wordt niet beschouwd voor het behalen van deze minimale seizoensgebonden energie-efficiëntie.
In afwijking van het minimaal Europees productlabel voor verwarming, vermeld in punt 3 van de tabel, is voor lucht/lucht warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 4°, van het Energiebesluit van 19 november 2010, waarvoor geen Europees productlabel voor de combinatie van buiten- en binnenunits beschikbaar is de minimumeis voor verwarming 160% <= Ns waarin Ns de seizoensgebonden energie-efficiëntie is van de warmtepomp volgens de Europese productfiche die bepaald wordt volgens Verordening (EU) 206/2012 van de Commissie van 6 maart 2012 tot uitvoering van Richtlijn 2009/125/EG van het Europees Parlement en de Raad wat eisen inzake ecologisch ontwerp voor airconditioners en ventilatoren betreft.
```

### mvp-technical-ministerial-decree-2026 p-2c44e5eada698716c7a4b1b3 (cited by lk-5f137c2a-e16a-4e31-959b-4bb75355dcd1, lk-698ea4c1-5b9d-4485-ae72-2f5e977082fd, lk-71271c4c-5c54-46c2-99d6-86015e774db1)

```text
Dit besluit treedt in werking op 1 maart 2026.
```

### eu-space-heater-energy-labelling-regulation-811-2013 p-2928962c9debe07e05ffe779 (context by lk-5f137c2a-e16a-4e31-959b-4bb75355dcd1)

```text
(11) | Voor het vaststellen van de eisen inzake ecologisch ontwerp, moet de op het etiket te vermelden informatie worden verkregen door middel van betrouwbare, nauwkeurige en reproduceerbare methoden die beantwoorden aan erkende moderne meet- en berekeningstechnieken, met inbegrip van, voor zover beschikbaar, geharmoniseerde normen die door Europese normalisatie-instanties zijn opgesteld op verzoek van de Commissie, in overeenstemming met de procedures bepaald in Richtlijn 98/34/EG van het Europees Parlement en de Raad van 22 juni 1998 betreffende een informatieprocedure op het gebied van normen en technische voorschriften en regels betreffende de diensten van de informatiemaatschappĳ (4).
(12) | In deze verordening moeten een eenvormig ontwerp en een eenduidige inhoud van de productetiketten voor ruimteverwarmingstoestellen en combinatieverwarmingstoestellen worden gespecificeerd.
(13) | Voorts moeten in deze verordening eisen worden vastgesteld voor de productkaart en de technische documentatie van ruimteverwarmingstoestellen en combinatieverwarmingstoestellen.
(14) | Daarnaast moeten bij deze verordening eisen worden vastgesteld voor de informatie die moet worden verstrekt bij elke vorm van verkoop op afstand van ruimteverwarmingstoestellen en combinatieverwarmingstoestellen, alsook in de reclame en het technisch promotiemateriaal voor deze verwarmingstoestellen.
(15) | Naast de bij deze verordening bepaalde productetiketten en de productkaarten voor onafhankelijk werkende ruimteverwarmingstoestellen en voor combinatieverwarmingstoestellen, moeten op de productkaarten van de leveranciers gebaseerde etiketten en productkaarten voor pakketten waarborgen dat de eindgebruiker een gemakkelijke toegang heeft tot informatie over de energieprestatie van pakketten van verwarmingstoestellen in combinatie met zonne-energie-installaties en/of temperatuurregelaars. Dergelijke pakketten kunnen de meest efficiënte klasse A+++ bereiken.
(16) | Het is passend deze verordening te herzien in het licht van de technologische vooruitgang,
HEEFT DE VOLGENDE VERORDENING VASTGESTELD:
```

### eu-space-heater-energy-labelling-regulation-811-2013 p-4ae78f30e0408e3636616760 (cited by lk-5f137c2a-e16a-4e31-959b-4bb75355dcd1)

```text
Artikel 1
Onderwerp en toepassingsgebied
1. Bij deze verordening worden eisen vastgesteld voor de energie-etikettering van en het verstrekken van aanvullende productinformatie voor ruimteverwarmingstoestellen en combinatieverwarmingstoestellen met een nominale warmteafgifte van ≤ 70 kW, pakketten van ruimteverwarmingstoestellen ≤ 70 kW, temperatuurregelaars en zonne-energie-installaties en pakketten van combinatieverwarmingstoestellen ≤ 70 kW, met temperatuurregelaars en zonne-energie-installaties.
2. Deze verordening is niet van toepassing op:
a) | verwarmingstoestellen die specifiek zijn ontworpen om te werken op gasvormige of vloeibare brandstoffen die voornamelijk zijn geproduceerd uit biomassa;
b) | verwarmingstoestellen die gebruikmaken van vaste brandstoffen;
c) | verwarmingstoestellen die binnen de werkingssfeer vallen van Richtlijn 2010/75/EU van het Europees Parlement en de Raad (5);
d) | verwarmingstoestellen die uitsluitend warmte opwekken voor het verstrekken van warm drinkwater en warm water voor sanitaire toepassingen;
e) | verwarmingstoestellen voor het opwarmen en distribueren van gasvormige media voor warmteoverdracht zoals damp of lucht;
f) | ruimteverwarmingstoestellen met warmtekrachtkoppeling met een maximaal elektrisch vermogen van 50 kW of hoger.
```

### eu-space-heater-energy-labelling-regulation-811-2013 p-6b0036df3de498e8edde146c (context by lk-5f137c2a-e16a-4e31-959b-4bb75355dcd1)

```text
Artikel 2
Definities
In aanvulling op de in artikel 2 van Richtlijn 2010/30/EG vastgestelde definities gelden voor de doeleinden van deze verordening de volgende definities:
1. „verwarmingstoestel”: een ruimteverwarmingstoestel of een combinatieverwarmingstoestel;
2. „ruimteverwarmingstoestel”: een toestel dat
a) | warmte levert aan een centraal verwarmingssysteem dat is gevuld met water, om de binnentemperatuur in een gesloten ruimte, zoals een gebouw, een woning, een verblijfplaats of een kamer op een gewenst niveau te brengen en te handhaven, en
b) | uitgerust is met één of meerdere warmtegeneratoren;
3. „combinatieverwarmingstoestel”: een ruimteverwarmingstoestel dat ook is ontworpen om warmte te leveren voor warm drinkwater of warm water voor sanitaire doeleinden op bepaalde temperaturen, in bepaalde hoeveelheden en aan bepaalde debieten met bepaalde tussenpozen, en dat gekoppeld is aan een externe voorziening van drinkwater of water voor sanitaire doeleinden;
4. „centraal verwarmingssysteem op basis van water”: een systeem dat water als middel voor de warmteoverdracht gebruikt om centraal opgewekte warmte te distribueren over warmtelichamen voor ruimteverwarming in gebouwen, of delen daarvan;
5. „warmtegenerator”: het onderdeel van een verwarmingstoestel dat de warmte genereert via een of meerdere van de volgende processen:
a) | verbranding van fossiele brandstoffen en/of biobrandstoffen;
b) | gebruik van het joule-effect in verwarmingselementen met elektrische weerstand;
c) | opvangen van omgevingswarmte uit een luchtbron, waterbron of grondbron, en/of afvalwarmte;
6. „nominale warmteafgifte” (Prated): de aangegeven warmteafgifte van het verwarmingstoestel bij het voorzien van ruimteverwarming onder nominale standaardomstandigheden, uitgedrukt in kW; voor ruimteverwarmingstoestellen met warmtepomp en combinatieverwarmingstoestellen met warmtepomp zijn de nominale standaardomstandigheden voor het vaststellen van de nominale warmteafgifte de referentieontwerpvoorwaarden, als bepaald in bijlage VII, tabel 10;
7. „nominale standaardomstandigheden”: de functioneringsomstandigheden van verwarmingstoestellen onder gemiddelde klimaatomstandigheden voor de vaststelling van de nominale warmteafgifte, de seizoensgebonden energie-efficiëntie voor ruimteverwarming, de energie-efficiëntie voor waterverwarming en het geluidsvermogensniveau;
8. „biomassa”: de biologisch afbreekbare fractie van producten, afvalstoffen en residuen van biologische herkomst uit de landbouw (met inbegrip van plantaardige en dierlijke stoffen), de bosbouw en aanverwante bedrijfstakken, alsmede de biologisch afbreekbare fractie van industrieel en huishoudelijk afval;
9. „biobrandstof”: een gasvormige of vloeibare brandstof die gewonnen is uit biomassa;
10. „fossiele brandstof”: een gasvormige of vloeibare brandstof van fossiele oorsprong;
11. „ruimteverwarmingstoestel met warmtekrachtkoppeling”: een toestel dat in een enkel proces zowel warmte als elektriciteit genereert;
12. „temperatuurregelaar”: het apparaat dat met de eindgebruiker communiceert ten aanzien van de waarden en tijden van de gewenste binnentemperatuur en dat relevante gegevens levert aan een interface van het verwarmingstoestel, zoals een centrale verwerkingseenheid, om de binnentemperatuur/-temperaturen te helpen regelen;
```

### eu-space-heater-energy-labelling-regulation-811-2013 p-991d66d7a7de8d4b036dfd58 (context by lk-5f137c2a-e16a-4e31-959b-4bb75355dcd1)

```text
| Definities in verband met zonne-energie-installaties: 69. | „jaarlijks aandeel van niet uit zonne-energie verkregen warmte”(Qnonsol ): het jaarlijkse aandeel elektriciteit (uitgedrukt in kWh in termen van primaire energie) en/of brandstoffen (uitgedrukt in kWh in termen van GCV) in de output van nuttige warmte van een pakket bestaande uit een combinatieverwarmingstoestel, temperatuurregelaar en zonne-energie-installatie, waarbij rekening wordt gehouden met de jaarlijkse hoeveelheid warmte die door de zonnecollector wordt opgevangen en met het warmteverlies van de warmwatertank op zonne-energie; 70. | „apertuuroppervlak van de collector” (Asol ), in het kader van afbeeldingen 1 tot en met 4 in bijlage IV wordt hiernaar verwezen als "collectorgrootte": het maximale bestraalde oppervlak waardoor ongeconcentreerde zonnestraling de collector binnenkomt, uitgedrukt in m2; 71. | „collectorefficiëntie” (ηcol ): de efficiëntie van de zonnecollector bij een temperatuurverschil tussen de zonnecollector en de omgevingslucht van 40 K en een totale zonnestraling van 1 000 W/m2, uitgedrukt in %; 72. | „warmhoudverlies” (S): het verwarmingsvermogen dat een warmwatertank op zonne-energie bij bepaalde water- en omgevingstemperaturen verliest, uitgedrukt in W; 73. | „opslagvolume” (V), in het kader van afbeeldingen 1 tot en met 4 in bijlage IV wordt hiernaar verwezen als "tankvolume", het nominale volume van een warmwatertank op zonne-energie, uitgedrukt in liter of m3; 74. | „supplementair elektriciteitsverbruik” (Qaux ), in het kader van afbeelding 5 in bijlage IV wordt hiernaar verwezen als "supplementaire stroom": het jaarlijkse elektriciteitsverbruik van een systeem uitsluitend op zonne-energie dat is toe te schrijven aan het energieverbruik van de pomp en het energieverbruik in stand-by-stand, uitgedrukt in kWh in termen van eindverbruik van energie; 75. | „energieverbruik van de pomp” (solpump): het nominale elektriciteitsverbruik van de pomp in het collectorcircuit van een systeem op zonne-energie, uitgedrukt in W; 76. | „energieverbruik in stand-by-stand” (solstandby): het nominale elektriciteitsverbruik van een systeem uitsluitend op zonne-energie wanneer de pomp en de warmtegenerator niet werken, uitgedrukt in W;
| Overige definities: 77. „gemiddelde klimaatomstandigheden”, "koudere klimaatomstandigheden" en "warmere klimaatomstandigheden": de omstandigheden op het gebied van temperatuur en totale zonnestraling die kenmerkend zijn voor respectievelijk de stad Straatsburg, de stad Helsinki en de stad Athene; 78. „typeaanduiding”: de doorgaans alfanumerieke code waarmee een specifiek model van ruimteverwarmingstoestel, combinatieverwarmingstoestel, temperatuurregelaar, zonne-energie-installatie, pakket van ruimteverwarmingstoestel, temperatuurregelaar en zonne-energie-installatie of pakket van combinatieverwarmingstoestel, temperatuurregelaar en zonne-energie-installatie wordt onderscheiden van andere modellen met hetzelfde handelsmerk, dezelfde leveranciersnaam of dezelfde handelaarsnaam.
(1) PB L 315 van 14.11.2012, blz. 1.
(2) PB L 390 van 31.12.2004, blz. 24.
BIJLAGE II
Energie-efficiëntieklassen
1. SEIZOENSGEBONDEN ENERGIE-EFFICIËNTIEKLASSEN VOOR RUIMTEVERWARMING
De seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming van een verwarmingstoestel, met uitzondering van lagetemperatuur-warmtepompen en ruimteverwarmingstoestellen met warmtepomp voor lagetemperatuur-toepassingen, worden bepaald op basis van de seizoensgebonden energie-efficiëntie voor ruimteverwarming, zoals aangegeven in tabel 1.
De seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming van lagetemperatuur-warmtepompen en ruimteverwarmingstoestellen met warmtepomp voor lagetemperatuur-toepassingen wordt bepaald op basis de seizoensgebonden energie-efficiëntie, zoals aangegeven in tabel 2.
De seizoensgebonden energie-efficiëntie voor ruimteverwarming van een verwarmingstoestel wordt berekend volgens de punten 3 en 4 van bijlage VII, voor ruimteverwarmingstoestellen met warmtepomp, combinatieverwarmingstoestellen met warmtepomp en lagetemperatuur-warmtepompen onder gemiddelde klimaatomstandigheden.
Tabel 1
Seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming van verwarmingstoestellen, met uitzondering van lagetemperatuur-warmtepompen en ruimteverwarmingstoestellen met warmtepomp voor lagetemperatuur-toepassingen
Seizoensgebonden energie-efficiëntieklasse voor ruimteverwarming | Seizoensgebonden energie-efficiëntie voor ruimteverwarming ηs in %
A+++ | ηs ≥ 150
A++ | 125 ≤ ηs < 150
A+ | 98 ≤ ηs < 125
A | 90 ≤ ηs < 98
B | 82 ≤ ηs < 90
C | 75 ≤ ηs < 82
D | 36 ≤ ηs < 75
```

### eu-space-heater-energy-labelling-regulation-811-2013 p-7797db7034d65a09fb7ba485 (cited by lk-5f137c2a-e16a-4e31-959b-4bb75355dcd1)

```text
E | 34 ≤ ηs < 36
F | 30 ≤ ηs < 34
G | ηs < 30
Tabel 2
Seizoensgebonden energie-efficiëntieklasse voor ruimteverwarming van lagetemperatuur-warmtepompen en ruimteverwarmingstoestellen met warmtepomp voor lagetemperatuur-toepassingen
Seizoensgebonden energie-efficiëntieklasse voor ruimteverwarming | Seizoensgebonden energie-efficiëntie voor ruimteverwarming ηs in %
A+++ | ηs ≥ 175
A++ | 150 ≤ ηs < 175
A+ | 123 ≤ ηs < 150
A | 115 ≤ ηs < 123
B | 107 ≤ ηs < 115
C | 100 ≤ ηs < 107
D | 61 ≤ ηs < 100
E | 59 ≤ ηs < 61
F | 55 ≤ ηs < 59
G | ηs < 55
2. ENERGIE-EFFICIËNTIEKLASSEN VOOR WATERVERWARMING
De energie-efficiëntieklasse voor waterverwarming van combinatieverwarmingstoestellen wordt bepaald op basis van de energie-efficiëntie voor waterverwarming van deze toestellen, zoals aangegeven in tabel 3.
De energie-efficiëntie voor waterverwarming van een combinatieverwarmingstoestel wordt berekend volgens punt 5 van bijlage VII.
Tabel 3
```

### eu-space-heater-energy-labelling-regulation-811-2013 p-a9dbe9bec59dbc1b5ab3a622 (context by lk-5f137c2a-e16a-4e31-959b-4bb75355dcd1)

```text
Energie-efficiëntieklassen voor waterverwarming van combinatieverwarmingstoestellen, ingedeeld volgens opgegeven capaciteitsprofielen, ηwh in %
| 3XS | XXS | XS | S | M | L | XL | XXL
A+++ | ηwh ≥ 62 | ηwh ≥ 62 | ηwh ≥ 69 | ηwh ≥ 90 | ηwh ≥ 163 | ηwh ≥ 188 | ηwh ≥ 200 | ηwh ≥ 213
A++ | 53 ≤ ηwh < 62 | 53 ≤ ηwh < 62 | 61 ≤ ηwh < 69 | 72 ≤ ηwh < 90 | 130 ≤ ηwh < 163 | 150 ≤ ηwh < 188 | 160 ≤ ηwh < 200 | 170 ≤ ηwh < 213
A+ | 44 ≤ ηwh < 53 | 44 ≤ ηwh < 53 | 53 ≤ ηwh < 61 | 55 ≤ ηwh < 72 | 100 ≤ ηwh < 130 | 115 ≤ ηwh < 150 | 123 ≤ ηwh < 160 | 131 ≤ ηwh < 170
A | 35 ≤ ηwh < 44 | 35 ≤ ηwh < 44 | 38 ≤ ηwh < 53 | 38 ≤ ηwh < 55 | 65 ≤ ηwh < 100 | 75 ≤ ηwh < 115 | 80 ≤ ηwh < 123 | 85 ≤ ηwh < 131
B | 32 ≤ ηwh < 35 | 32 ≤ ηwh < 35 | 35 ≤ ηwh < 38 | 35 ≤ ηwh < 38 | 39 ≤ ηwh < 65 | 50 ≤ ηwh < 75 | 55 ≤ ηwh < 80 | 60 ≤ ηwh < 85
C | 29 ≤ ηwh < 32 | 29 ≤ ηwh < 32 | 32 ≤ ηwh < 35 | 32 ≤ ηwh < 35 | 36 ≤ ηwh < 39 | 37 ≤ ηwh < 50 | 38 ≤ ηwh < 55 | 40 ≤ ηwh < 60
D | 26 ≤ ηwh < 29 | 26 ≤ ηwh < 29 | 29 ≤ ηwh < 32 | 29 ≤ ηwh < 32 | 33 ≤ ηwh < 36 | 34 ≤ ηwh < 37 | 35 ≤ ηwh < 38 | 36 ≤ ηwh < 40
E | 22 ≤ ηwh < 26 | 23 ≤ ηwh < 26 | 26 ≤ ηwh < 29 | 26 ≤ ηwh < 29 | 30 ≤ ηwh < 33 | 30 ≤ ηwh < 34 | 30 ≤ ηwh < 35 | 32 ≤ ηwh < 36
F | 19 ≤ ηwh < 22 | 20 ≤ ηwh < 23 | 23 ≤ ηwh < 26 | 23 ≤ ηwh < 26 | 27 ≤ ηwh < 30 | 27 ≤ ηwh < 30 | 27 ≤ ηwh < 30 | 28 ≤ ηwh < 32
G | ηwh < 19 | ηwh < 20 | ηwh < 23 | ηwh < 23 | ηwh < 27 | ηwh < 27 | ηwh < 27 | ηwh < 28
3. ENERGIE-EFFICIËNTIEKLASSEN VAN WARMWATERTANKS OP ZONNE-ENERGIE, INDIEN (ONDERDEEL VAN) EEN ZONNE-ENERGIE-INSTALLATIE
De energie-efficiëntieklasse van een warmwatertank op zonne-energie, indien (onderdeel van) een zonne-energie-installatie, wordt bepaald op basis van het warmhoudverlies van de tank, zoals aangegeven in tabel 4.
Tabel 4
Energie-efficiëntieklassen van warmwatertanks op zonne-energie, indien (onderdeel van) een zonne-energie-installatie
Energie-efficiëntieklasse | Warmhoudverlies S in Watt, met opslagvolume V in liter
A+ | [image: Formula]
A | [image: Formula]
B | [image: Formula]
```

### mvp-technical-ministerial-decree-2026 p-785b981678b3fbf508619d1c (cited by lk-698ea4c1-5b9d-4485-ae72-2f5e977082fd, lk-71271c4c-5c54-46c2-99d6-86015e774db1)

```text
De bepalingen van het ministerieel besluit van 26 juni 2025 tot vaststelling van de nadere regels en technische vereisten, vermeld in artikels 6.4.1/1, 6.4.1/1/1, 6.4.1/5, 6.4.1/1/4 en 6.4.1/5/1 van het Energiebesluit van 19 november 2010 blijven van toepassing op de premie-aanvragen die zijn aangevraagd voor 1 maart 2026.
```

### mvp-technical-ministerial-decree-2026 p-5a4c2e1b8e259c7b110d8d88 (context by lk-698ea4c1-5b9d-4485-ae72-2f5e977082fd, lk-71271c4c-5c54-46c2-99d6-86015e774db1)

```text
Het ministerieel besluit van 26 juni 2025 tot vaststelling van de nadere regels en technische vereisten, vermeld in artikels 6.4.1/1, 6.4.1/1/1, 6.4.1/5, 6.4.1/1/4 en 6.4.1/5/1 van het Energiebesluit van 19 november 2010 wordt opgeheven.
```

### flemish-energy-decree-2010 p-548792c22869b91fb5037903 (context by lk-c3ff1747-3904-4137-9f02-09acd500b88f)

```text
§4. De elektriciteitsdistributienetbeheerders kennen aan investeerders in andere gebouwen dan premiewoningen, woongebouwen of collectieve woongebouwen die aangesloten zijn op gesloten distributienetten die gekoppeld zijn aan hun net, de premies, vermeld in artikel 6.4.1/5, 6.4.1/5/1 en 6.4.1/5/2, § 1, § 2 en § 3, toe, als die gebouwen in het Vlaamse Gewest liggen. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing.
De elektriciteitsdistributienetbeheerders kennen aan investeerders in gebouwen in het Vlaamse Gewest die aangesloten zijn op privédistributienetten, vermeld in artikel 4.7.1, § 2, eerste lid, 1°, van het Energiedecreet van 8 mei 2009, de premies, vermeld in artikel 6.4.1/1 tot en met 6.4.1/5/2, toe. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing.
De beheerder van het plaatselijk vervoernet van elektriciteit kent aan investeerders in andere gebouwen dan woningen, wooneenheden of woongebouwen die aangesloten zijn op gesloten distributienetten die gekoppeld zijn aan zijn net, de premies, vermeld in artikel 6.4.1/5/2, § 3, toe, als die gebouwen in het Vlaamse Gewest liggen. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing.
```

### flemish-energy-decree-2010 p-340f1787b5a6bce02506ad24 (cited by lk-c3ff1747-3904-4137-9f02-09acd500b88f)

```text
§5. De premies, vermeld in artikel 6.4.1/1 tot en met 6.4.1/5/1, kunnen pas worden aangevraagd nadat de eindfactuur voor de uitgevoerde werkzaamheden is opgemaakt.
De premies, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/5 en 6.4.1/5/1, kunnen alleen worden uitbetaald voor facturen die zijn gedateerd in de periode van 24 maanden die voorafgaan aan de aanvraagdatum.
Het ventilatiesysteem, vermeld in artikel 6.4.1/1/3, eerste lid, kan alleen worden aangemeld voor facturen die gedateerd zijn in de periode van 24 maanden die voorafgaan aan de datum van de aanmelding.
Elke individuele premie en de som van de uitbetaalde premies, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/1/2, 6.4.1/1/3, 6.4.1/1/4, 6.4.1/1/5, 6.4.1/5, 6.4.1/5/1, 6.4.1/5/2 en 6.4.1/9, kan nooit hoger zijn dan het totale factuurbedrag, exclusief btw, dat betrekking heeft op de in aanmerking komende investeringskosten.
Het in aanmerking komend investeringsbedrag bedraagt minstens 1000 euro, exclusief btw, per categorie van energiebesparende werkzaamheden, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/5 en 6.4.1/5/1.
§5/1. In afwijking van paragraaf 5 kan de premie vermeld in artikel 6.4.1/1/6 worden aangevraagd op basis van een factuur voor het aangekochte en zelf geplaatste materiaal. Deze factuur vermeldt minstens de volgende gegevens:
1° naam en adres van de investeerder;
2° de soort, het merk en het type van het isolatiemateriaal;
3° de kostprijs van het materiaal;
4° het aantal vierkante meter isolatiemateriaal;
5° de dikte van het isolatiemateriaal;
6° de Rd-waarde van het isolatiemateriaal.
De som van de premie, vermeld in artikel 6.4.1/1/6, tweede lid, en de verhoging, vermeld in artikel 6.4.1/1/6, derde lid, inclusief de premie, vermeld in artikel 6.4.1/1/3, is begrensd tot 100% van de investeringskosten, vermeld op de betreffende facturen, exclusief btw.
De premies, vermeld in artikel 6.4.1/1/6, kunnen alleen worden uitbetaald voor facturen die zijn gedateerd in de periode 1 juli 2022 tot en met 30 juni 2024. De premie kan worden aangevraagd tot 24 maanden volgende op de factuurdatum.
```

### flemish-energy-decree-2010 p-e750025e269678049f07e8e4 (context by lk-c3ff1747-3904-4137-9f02-09acd500b88f)

```text
§6. In afwijking van 6.4.1/1, 6.4.1/1/1, 6.4.1/1/4, 6.4.1/1/5, 6.4.1/1/6 en 6.4.1/6 worden de premies niet verleend aan woonmaatschappijen voor woningen, wooneenheden en woongebouwen die het voorwerp uitmaken van hun opdrachten vermeld in artikel 4.40 van de Vlaamse Codex Wonen van 2021.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-46045bb50572ae134e67d5df (context by lk-c3ff1747-3904-4137-9f02-09acd500b88f)

```text
Artikel 35 en 53 zijn uitsluitend van toepassing op alle EPB-dossiers waarvoor op de datum van inwerkingtreding van artikel 53 de definitieve EPB-aangifte nog niet werd ingediend.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-af3bdf0dcf39ffa497ece9d5 (cited by lk-c3ff1747-3904-4137-9f02-09acd500b88f)

```text
Art. 69. Artikel 48 treedt in werking op de dag van de bekendmaking ervan in het Belgisch Staatsblad.
Artikelen 31 en 42 treden in werking op 1 juli 2026.
Artikelen 43 tot en met 47 treden in werking op 1 september 2026.
Artikelen 17, 18 en 26 treden in werking op 1 januari 2027.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-737d3511083b71c08399e922 (context by lk-c3ff1747-3904-4137-9f02-09acd500b88f)

```text
Art. 70. De Vlaamse minister, bevoegd voor de energie, en de Vlaamse minister, bevoegd voor het klimaat, zijn, ieder wat de eigen bevoegdheid betreft, belast met de uitvoering van dit besluit.
Brussel, 29 mei 2026.
De minister-president van de Vlaamse Regering,
M. DIEPENDAELE
De Vlaamse minister van Wonen, Energie en Klimaat, Toerisme en Jeugd,
H. BONTE
```

### flemish-energy-climate-amending-decree-2026-05-29 p-d4008760a7613849a8f92e98 (context by lk-c3ff1747-3904-4137-9f02-09acd500b88f)

```text
Art. 65. Artikel 36 van het decreet van 27 februari 2026 houdende diverse bepalingen inzake energie en klimaat treedt in werking op 1 september 2026.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-1ba85ef08a11d2f6708239f4 (cited by lk-c3ff1747-3904-4137-9f02-09acd500b88f)

```text
Art. 66. Artikel 6.4.1/5/2 en artikel 6.4.1/6 van het Energiebesluit van 19 november 2010, zoals van kracht op 31 december 2026, blijven van toepassing op de aanvragen op grond van artikel 6.4.1/5/2, § 1, § 2 en § 4 die zijn aangevraagd vóór 1 januari 2027.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-b4c1b17f3920475d6ff06b0f (context by lk-c3ff1747-3904-4137-9f02-09acd500b88f)

```text
Art. 67. Artikel 7.4.4, § 1, eerste lid, laatste zin van het Energiebesluit van 19 november 2010, zoals van kracht vóór de datum van de inwerkingtreding van artikel 25, 2° van dit besluit, blijft van toepassing op projecten waarvoor de steunaanvragen voor de datum van de inwerkingtreding van artikel 25, 2° van dit besluit zijn ingediend.
```

### flemish-energy-decree-2010 p-6c7b806b5c9da7a25684c2b7 (context by lk-c3ff1747-3904-4137-9f02-09acd500b88f)

```text
Aan de investeerder die een niet-commerciële instelling of coöperatieve vennootschap is en die daarvoor een aanvraag indient, worden premies verleend voor de volgende categorieën van energiebesparende werkzaamheden in andere bestaande gebouwen dan premiewoningen, woongebouwen en collectieve woongebouwen, of gebouwen die geheel of gedeeltelijk worden herbestemd tot nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw, en die in het Vlaamse Gewest liggen voor zover men eigenaar is van het desbetreffende gebouw of er een zakelijk recht op gevestigd heeft en het gebouw bestemd is voor eigen gebruik:
1° een premie van 4 euro per m2 voor door een aannemer nieuw geplaatste dak- of zoldervloerisolatie, op voorwaarde dat de warmteweerstand Rd van de nieuw aangebrachte isolatielaag minimaal 4,5 m2K/W bedraagt;
2° een premie van 5 euro per m2 voor door een aannemer nieuw geplaatste spouwmuurisolatie in een buitenmuur, op voorwaarde dat de gebruikte materialen, de plaatsingstechnieken en de plaatsers volledig voldoen aan de STS, vermeld in artikel 1, 1°, van het Koninklijk Besluit van 1 februari 2018 betreffende de statuten en de procedure voor de vaststelling van de Technische Specificaties, voor de plaatsing van isolatie in spouwmuren;
3° een premie voor nieuwe isolatie die een aannemer aan de buitenkant van een buitenmuur heeft geplaatst, op voorwaarde dat de warmteweerstand Rd van de nieuw aangebrachte isolatielaag minimaal 3 m2K/W bedraagt. De premie wordt op de volgende wijze vastgesteld:
criterium premie
premieaanvragen die vóór 1 juli 2025 zijn ingediend 30 euro per m2
premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 15 euro per m2
4° een premie voor nieuwe isolatie die een aannemer aan de binnenkant van een buitenmuur heeft geplaatst, op voorwaarde dat de warmteweerstand van de nieuw aangebrachte isolatielaag minimaal 2 m2K/W bedraagt. De premie wordt op de volgende wijze vastgesteld:
criterium premie bijkomende voorwaarden
premieaanvragen die vóór 1 juli 2025 zijn ingediend 15 euro per m2 de uitgevoerde werkzaamheden worden begeleid door een architect die ingeschreven is in de tabel van de Orde van Architecten en die een controletaak uitoefent op de werkzaamheden, of de isolatiematerialen worden geplaatst door een aannemer waarvan op het ogenblik van de uitvoering minstens de zaakvoerder of een werknemer beschikt over een certificaat van bekwaamheid voor de plaatsing van binnenmuurisolatie als vermeld in artikel 8.5.1, §1, 8°, van dit besluit. Als die aannemer niet beschikt over het certificaat van bekwaamheid voor de plaatsing van binnenmuurisolatie, vermeld in artikel 8.5.1, §1, 8°, van dit besluit, wordt de kwaliteitsvolle uitvoering gevalideerd door een persoon die beschikt over dat certificaat.
premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 10 euro per m2
5° een premie van 6 euro per m2 voor door een aannemer nieuw geplaatste vloerisolatie op volle grond of nieuw geplaatste isolatie op het plafond van een kelder of een verluchte ruimte onder een verwarmde ruimte, op voorwaarde dat de warmteweerstand van de nieuw aangebrachte isolatielaag minimaal 2 m2K/W bedraagt;
6° een premie van 16 euro per m2 voor door een aannemer nieuw geplaatste oppervlakte beglazing, op voorwaarde dat de nieuw geplaatste beglazing een warmtedoorgangscoëfficiënt U van maximaal 1,0 W/m2K heeft.
De premies, vermeld in het eerste lid, worden telkens begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw.
De premie voor nieuw geplaatste dak- of zoldervloerisolatie, vermeld in het eerste lid, 1°, wordt verhoogd met 8 euro per m2 als de plaatsing van de dak- of zoldervloerisolatie wordt voorafgegaan door de verwijdering van asbesthoudende dakbedekking of een asbesthoudend onderdak. De som van de premie, vermeld in het eerste lid, 1°, en de verhoging, vermeld in dit lid, is begrensd tot 50% van de investeringskosten, vermeld op de betreffende facturen, exclusief btw. De verhogingen zijn van toepassing op eindfacturen vanaf 1 januari 2021 en aanvragen die vóór 1 juli 2025 zijn ingediend.
De premie voor nieuw geplaatste isolatie aan de buitenkant van een buitenmuur, vermeld in het eerste lid, 3°, wordt verhoogd met 8 euro per m2 als de plaatsing van isolatie aan de buitenkant van een buitenmuur wordt voorafgegaan door de verwijdering van asbesthoudende gevelbekleding. De som van de premie, vermeld in het eerste lid, 3°, en de verhoging, vermeld in dit lid, is begrensd tot 50% van de investeringskosten, vermeld op de betreffende facturen, exclusief btw. De verhogingen zijn van toepassing op eindfacturen vanaf 1 januari 2021 en aanvragen die vóór 1 juli 2025 zijn ingediend.
Opdat de verwijdering van asbest, vermeld in het derde en vierde lid, wordt beschouwd als voorafgaand aan de plaatsing van nieuwe isolatie, moet voldaan zijn aan de volgende voorwaarden:
1° ...;
2° de eindfactuur van de eerste investering is niet vroeger gedateerd dan 1 januari 2021.
In afwijking van het eerste lid, 3°, bedraagt de premie voor door een aannemer nieuw geplaatste isolatie aan de buitenkant van een buitenmuur 15 euro per m2 voor eindfacturen tot en met 31 december 2020. De premie is begrensd tot 40% van de investeringskosten, vermeld op de betreffende facturen, exclusief btw.
```

### flemish-energy-decree-2010 p-d7f10e3f5ed7f7517edec9e2 (cited by lk-c3ff1747-3904-4137-9f02-09acd500b88f)

```text
In afwijking van het eerste lid, 6°, bedraagt de premie voor door een aannemer nieuw geplaatste oppervlakte beglazing 8 euro per m2 voor eindfacturen tot en met 31 december 2020. De premie is begrensd tot 40% van de investeringskosten, vermeld op de betreffende facturen, exclusief btw.
De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden, de producten en de gebouwschildelen, vermeld in het eerste, derde en vierde lid, of de uitvoerders van de werkzaamheden, respectievelijk de plaatsers van die werkzaamheden en producten moeten voldoen om in aanmerking te komen voor de premies, vermeld in het eerste lid, 1° tot en met 6°. De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden, producten en installaties of de uitvoerders respectievelijk plaatsers van die werkzaamheden, producten en installaties moeten voldoen om in aanmerking te komen voor de verhoogde premies, vermeld in het derde en vierde lid. De minister kan nadere regels bepalen voor de wijze waarop de asbestverwijdering kan worden aangetoond en kan de verhoogde isolatiepremies, vermeld in het derde en vierde lid koppelen aan het onderzoek van de haalbaarheid van een zonnedak. De minister kan bepalen welke investeringskosten in aanmerking komen voor de premies, vermeld in het eerste lid.
De premies, vermeld in dit artikel, kunnen uiterlijk tot 28 februari 2026 worden aangevraagd.
```

### flemish-energy-decree-2010 p-6dcf9f3166849e51f554d76b (context by lk-c3ff1747-3904-4137-9f02-09acd500b88f)

```text
Aan de investeerder die daarvoor een aanvraag indient, worden de volgende premies verleend voor de volgende categorieën van energiebesparende werkzaamheden in andere bestaande gebouwen dan premiewoningen, woongebouwen of collectieve woongebouwen, of gebouwen die geheel of gedeeltelijk worden herbestemd tot nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw, en die in het Vlaamse Gewest liggen voor zover men eigenaar is van het desbetreffende gebouw of er een zakelijk recht op gevestigd heeft en het gebouw bestemd is voor eigen gebruik:
1° een premie van 200 euro per m2 apertuuroppervlakte voor premieaanvragen die vóór 1 juli 2025 zijn ingediend voor een door een aannemer nieuw geplaatst thermisch zonnecollectorsysteem voor de productie van sanitair warm water, beperkt tot 20.000 euro per geplaatste installatie;
2° een premie voor een door een aannemer nieuw geplaatste warmtepomp, volgens de volgende criteria:
datum eindfactuur datum premieaanvraag type warmtepomp premie naargelang het elektrische compressorvermogen dan wel het geïnstalleerde gasvermogen, uitgedrukt in kW
/ / geothermische warmtepomp 1) tot en met 10 kW: 4000 euro
2) hoger dan 10 kW tot en met 25 kW: 4000 euro + 800 euro * (vermogen-10)
3) hoger dan 25 kW tot en met 45 kW: 16.000 euro + 600 euro (vermogen-25)
4) hoger dan 45 kW tot en met 60 kW: 28.000 euro + 400 euro * (vermogen-45)
5) hoger dan 60 kW tot en met 100 kW: 34.000 euro + 200 euro * (vermogen-60)
6) hoger dan 100 kW: 42.000 euro + 150 euro * (vermogen-100) met een maximum van 57.000 euro
tot en met 31 december 2021 / lucht-waterwarmtepomp 1) tot en met 10 kW: 1500 euro
2) hoger dan 10 kW tot en met 25 kW: 1500 euro + 300 euro * (vermogen-10)
3) hoger dan 25 kW tot en met 45 kW: 6000 euro + 230 euro (vermogen-25)
4) hoger dan 45 kW tot en met 60 kW: 10.600 euro + 160 euro * (vermogen-45)
5) hoger dan 60 kW tot en met 100 kW: 13.000 euro + 110 euro * (vermogen-60)
6) hoger dan 100 kW: 17.400 euro + 60 euro * (vermogen-100) met een maximum van 23.500 euro
vanaf 1 januari 2022 Tot en met 30 juni 2025 lucht-waterwarmtepomp 1) tot en met 10 kW: 3000 euro
2) hoger dan 10 kW tot en met 25 kW: 3000 euro + 600 euro * (vermogen-10)
3) hoger dan 25 kW tot en met 45 kW: 12.000 euro + 460 euro (vermogen-25)
4) hoger dan 45 kW tot en met 60 kW: 21.200 euro + 320 euro * (vermogen-45)
```

### flemish-energy-decree-2010 p-99fe2fa32788d88b11a7d188 (context by lk-c3ff1747-3904-4137-9f02-09acd500b88f)

```text
Vanaf 1 januari 2022 Tot en met 30 juni 2025 hybride lucht-waterwarmtepomp 1) tot en met 10 kW: 2000 euro
2) hoger dan 10 kW tot en met 25 kW: 2000 euro + 400 euro * (vermogen-10)
3) hoger dan 25 kW tot en met 45 kW: 8000 euro + 307,5 euro (vermogen-25)
4) hoger dan 45 kW tot en met 60 kW: 14.150 euro + 212,5 euro * (vermogen-45)
5) hoger dan 60 kW tot en met 100 kW: 17.337,5 euro + 145 euro * (vermogen-60)
6) hoger dan 100 kW: 23.137,5 euro + 80 euro * (vermogen-100) met een maximum van 31.250 euro
/ Vanaf 1 juli 2025 tot en met 28 februari 2026 hybride lucht-waterwarmtepomp 1) tot en met 10 kW: 1500 euro
2) hoger dan 10 kW tot en met 25 kW: 1500 euro + 300 euro * (vermogen-10)
3) hoger dan 25 kW tot en met 45 kW: 6000 euro + 230 euro (vermogen-25)
4) hoger dan 45 kW tot en met 60 kW: 10.600 euro + 160 euro * (vermogen-45)
5) hoger dan 60 kW tot en met 100 kW: 13.000 euro + 110 euro * (vermogen-60)
6) hoger dan 100 kW: 17.400 euro + 60 euro * (vermogen-100) met een maximum van 23.500 euro
3° een premie voor een door een aannemer nieuw geplaatste warmtepompboiler die uitsluitend gebruikt wordt voor de productie van sanitair warm water en beschikt over een regeling om de warmwatertemperatuur te verhogen bij een extern signaal om zo aan thermische opslag te kunnen doen, volgens de volgende criteria:
criterium vermogen premie
premieaanvragen die vanaf 1 juli 2022 zijn ingediend tot en met 2 kW 900 euro per geplaatste warmtepompboiler
hoger dan 2 kW 900 euro + 180 euro * (vermogen-2) met een maximum van 11.340 euro per geplaatste warmtepompboiler
Als de warmtepomp, vermeld in het eerste lid, 2°, wordt geplaatst in een ander gebouw dan een premiewoning, woongebouw of collectief woongebouw, of gebouwen die geheel of gedeeltelijk worden herbestemd tot nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw, gelegen in een gebied waar geen aardgasdistributienet aanwezig is op het ogenblik van de uitvoering van de werken wordt:
1° de premie en, in voorkomend geval, het maximum, vermeld in het eerste lid, 2°, verdubbeld voor premieaanvragen ingediend tot en met 30 juni 2025;
2° de premie voor premieaanvragen ingediend vanaf 1 juli 2025 tot en met 28 februari 2026 met 50% verhoogd.
De premies, vermeld in het eerste lid, worden telkens begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw. De verdubbeling, vermeld in het tweede lid wordt eveneens beperkt tot 40% van de in aanmerking komende investeringskosten, exclusief btw.
```

### flemish-energy-decree-2010 p-3519dac65fe6aacaac2e171b (cited by lk-c3ff1747-3904-4137-9f02-09acd500b88f)

```text
De premies voor een thermisch zonnecollectorsysteem en een warmtepompboiler zijn niet cumuleerbaar met elkaar. De premies voor een geothermische warmtepomp , een lucht-waterwarmtepomp of een hybride lucht-waterwarmtepomp en een warmtepompboiler zijn alleen cumuleerbaar met elkaar als de plaatsing en de factuurdatum van de warmtepompboiler voorafgaan aan die van de warmtepomp.
In afwijking van het eerste lid worden de premies, vermeld in het eerste lid, 1°, 2° en 3°, niet verleend aan een afnemer die behoort tot een doelgroep waarvoor de Vlaamse Regering een energiebeleidsovereenkomst definitief heeft goedgekeurd, die de afnemer niet heeft ondertekend of niet naleeft.
De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden en de installaties, vermeld in het eerste lid, of de uitvoerders van de werkzaamheden, respectievelijk de plaatsers van de installaties moeten voldoen om in aanmerking te komen voor de premies. De minister kan in het kader van de toepassing van de premies, vermeld in het eerste lid, kwaliteitseisen en kwaliteitscontroles opleggen aan installateurs van warmtepompen, thermische zonnecollectorsystemen en warmtepompboilers. De minister kan nadere regels bepalen voor de manier waarop die eisen en controles worden uitgevoerd. De minister kan eisen bepalen waaraan de personen of organisaties die de controles uitvoeren, moeten voldoen. De minister kan bepalen welke investeringskosten in aanmerking komen voor de premies, vermeld in het eerste lid.
De premies, vermeld in dit artikel, kunnen uiterlijk tot 28 februari 2026 worden aangevraagd.
De minister kan de bewijsstukken bepalen die nodig zijn om aan te tonen dat voldaan is aan de voorwaarden, vermeld in het zesde lid.
```

### flemish-energy-decree-2010 p-0307b6c0903f1b4851a35497 (context by lk-c3ff1747-3904-4137-9f02-09acd500b88f)

```text
§1. Kortingsbonnen als vermeld in artikel 6.4.1/4 die voorafgaand aan de inwerkingtreding van het besluit van de Vlaamse Regering van 4 maart 2025 tot wijziging van het Energiebesluit van 19 november 2010, wat betreft de premie voor de aankoop of verhuur van energiezuinige huishoudtoestellen, vermeld in artikel 6.4.1/4 van het voormelde besluit en wat betreft de verbouwlening, vermeld in artikel 7.9.2/0/7 e.v. van het voormelde besluit werden uitgegeven behouden hun geldigheid voor de duur en voor de huishoudtoestellen waarvoor ze werden uitgeven.
```

### mvp-contractor-information-sheet p-24d9ab76b87a7c7c2a095898 (context by lk-c9cb0632-ec43-47af-bb9a-64318653bf61)

```text
- plaatsen kerdidoeken
- plaatsen/vernieuwen kranen
- plaatsen/vervangen douchedeur
- handgrepen en verankerde douchezitjes
- afwerking van de muren (ook niet van de douche) en vloer (inc. vloer- en wandtegels)
- afbraakwerken oude badkamer
- plaatsing regenwaterinstallatie (ondergrondse put, pomp, leidingen)
- warmwaterboilers
instructies voor aannemers SNELSTARTKAART 8/9
OFFERTES, FACTUREN EN ATTESTEN gepubliceerd op 1-jun-26
INFORMATIEBLAD AANNEMERS Mijn VerbouwPremie (MVP)
offertes, facturen en attesten Mijn VerbouwLening (MVL)
- bubbelbaden, stoomdouches, badliften
- badkamermeubelen en –accessoires
- installatie/aankoop van waterverzachters
- septische putten
- verplaatsbare bovengrondse wateropvangsystemen (bv. regenton)
- epoxybehandeling van bestaande leidingen
- badkamerventilatie
- plaatsing van chape
```

### mvp-contractor-information-sheet p-17a9caa4c2727b2d91e48879 (cited by lk-c9cb0632-ec43-47af-bb9a-64318653bf61)

```text
- bronwaterpomp incl eventuele diepteboringen
- alternatieve wateropvangsystemen in bovengrondse vaten met pompsysteem
- bij afvoeren is een behandeling met epoxy van bestaande leidingen en afvoeren niet voldoende
- gasleidingen
- IBA (Individuele Behandeling van Afvalwater)
Warmtepomp
KOMT IN AANMERKING
de warmtepomp moet geïnstalleerd worden/zijn door een RESCERT-installateur. Beschikt u zelf niet over de juiste
certificatie, moet u de installatie laten valideren door een RESCERT-installateur.
- werken nodig voor installatie en werking van toestel: warmtepomp + toebehoren, montage (incl. boringen),
thermostaten of regelaars
- warmtepomp mag actief koelen, behalve toestellen enkel of hoofdzakelijk bestemd voor airco
- lucht-luchtwarmtepompen zonder actieve koeling (aircofunctie) of waarvan de actieve koelfunctie
onomkeerbaar werd uitgeschakeld
- lucht-luchtwarmtepompen met actieve koeling (aircofunctie), maar enkel op voorwaarde dat het gaat om de
enige centrale verwarming voor het hele woongebouw en het woongebouw is fossielvrij
- geothermische warmtepompen met een Europees productlabel A++ of beter
- lucht-waterwarmtepompen met een Europees productlabel van A+ of beter
- hybride lucht-waterwarmtepompen (combinatie van (bestaande/nieuwe) gascondensatieketel samen met
nieuwe lucht-waterwarmtepomp en nieuwe regeling) met een pakketlabel 110% ≤ Ns
```

### mvp-contractor-information-sheet p-ff0e18942ace00ab83b606d5 (context by lk-c9cb0632-ec43-47af-bb9a-64318653bf61)

```text
- lucht-luchtwarmtepompen met een Europees productlabel A+ of beter
KOMT NIET IN AANMERKING
- warmtepompen die niet voldoen aan de voorwaarde hierboven vermeld
- vervanging of plaatsing van aparte onderdelen van een warmtepomp
- voorbereidingswerken / kosten voor verwijderen van bestaande installatie5
- kosten voor de aankoop en plaatsing van het afgiftesysteem (bv. radiatoren en vloerverwarming) 5
- tweedehands warmtepomp
TECHNISCHE INFO STERK AANGERADEN OM TE VERMELDEN OP DE OFFERTE/FACTUUR
- merk en type, productlabel en/of minimale energie-efficiëntie voor verwarming, COP en thermisch vermogen
Warmtepompboiler
KOMT IN AANMERKING
Installatie die warmte uit de lucht haalt en afgeeft aan sanitair warm water (niet voor ruimteverwarming),
- bestaande uit een opslagvat of boiler, zonnecollectoren, een naverwarmingstoestel en leidingen
- met een Europees productlabel van A+ of beter
- en dat beschikt over een regeling om de warmwatertemperatuur te verhogen bij een extern signaal om zo aan
thermische opslag te doen.
Afgiftesystemen
Voorbereidende werken nodig voor de installatie van de warmtepomp
KOMT NIET IN AANMERKING
- vervanging of plaatsing van aparte onderdelen van een warmtepompboiler
```

### mvp-guidance-heat-pump p-a368c615cde2faa6a35632cf (context by lk-c9cb0632-ec43-47af-bb9a-64318653bf61)

```text
Gebouwen waarvoor u een premie kunt krijgen
Het gebouw moet aan een van deze voorwaarden voldoen:
Het gebouw was vóór 1 januari 2014 aangesloten op het elektriciteitsdistributienet.
De omgevingsvergunning voor stedenbouwkundige handelingen werd meer dan 5 jaar vóór de datum van de eindfactuur verleend. Het gebouw moet ook voldoen aan de geldende EPB-eisen en de EPB-aangifte moet op tijd zijn ingediend. Is de EPB-aangifte niet tijdig ingediend, dan mag de administratieve geldboete voor het niet naleven van de EPB-eisen niet meer dan 250 euro bedragen. Daarnaast moet:
het gebouw voldoen aan de EPB-eisen die erop van toepassing zijn;
de EPB-aangifte tijdig zijn ingediend. Is dat niet gebeurd, dan moet de administratieve geldboete voor het niet naleven van de EPB-eisen minder dan 250 euro bedragen.
Niet-woongebouwen komen voor aanvragen vanaf 1 maart 2026 niet meer in aanmerking voor Mijn VerbouwPremie.
```

### mvp-guidance-heat-pump p-b03c2375566a5d3c82f5fb81 (cited by lk-c9cb0632-ec43-47af-bb9a-64318653bf61)

```text
Voorwaarden
Algemene voorwaarden
De werken waarvoor u de premie aanvraagt zijn volledig uitgevoerd en u heeft hiervan een eindfactuur.
U kunt voor dezelfde woning maar één keer om de 10 jaar een premie voor een warmtepomp krijgen. Premies die u eerder van Fluvius kreeg, tellen ook mee.
De termijn van 10 jaar geldt voor dezelfde aanvrager en dezelfde woning. Dat betekent:
Heeft de woning een nieuwe eigenaar of investeerder? Dan kan die een premie aanvragen, ook als de termijn van 10 jaar nog niet voorbij is.
Wilt u als eigenaar of investeerder een warmtepomp plaatsen in een andere woning of een ander gebouw? Dan kunt u daarvoor ook binnen die termijn een premie aanvragen.
De warmtepomp staat in voor ruimteverwarming, eventueel in combinatie met productie van sanitair warm water en zwembadverwarming.
De lucht-waterwarmtepomp is de enige centrale verwarming (open definitie) voor het gebouw (open definitie) .
Een lucht-luchtwarmtepomp die actief kan koelen, komt enkel in aanmerking voor een premie
als die de enige centrale verwarming (open definitie) is voor het woongebouw
en als het woongebouw op de datum van de premieaanvraag volledig fossielvrij (open definitie) is.
Zijn deze voorwaarden niet voldaan? Dan moet de actieve koelfunctie onomkeerbaar uitgeschakeld zijn.
U laat de plaatsing uitvoeren door een aannemer. Eventueel kunt u bepaalde werken zelf uitvoeren onder begeleiding van een aannemer die voor de uiteindelijke plaatsing instaat.
De installatie of de validatie van de installatie van de warmtepomp moet gebeuren door een Rescert-installateur (open definitie) die minstens over één van onderstaande certificaten beschikt:
voor de lucht-waterwarmtepomp, de hybride lucht-waterwarmtepomp of de lucht-luchtwarmtepomp: lijst van gecertificeerde installateurs (RESCert) voor warmtepompen
voor de geothermische warmtepomp: lijst van gecertificeerde installateurs voor ondiepe geothermische systemen of lijst van gecertificeerde installateurs (RESCert) voor warmtepompen.
Voorwaarde energie-efficiëntie
De warmteafgiftetemperatuur van het systeem bedraagt maximaal 55°C.
Voor de energie-efficiëntie bij warmtepompen in woningen en appartementen kijken we naar het productlabel of het pakketlabel.
```

### mvp-guidance-heat-pump p-fcebdeac8779e3b4ee6eb8d4 (context by lk-c9cb0632-ec43-47af-bb9a-64318653bf61)

```text
Een geothermische warmtepomp, lucht-luchtwarmtepomp en lucht-waterwarmtepomp hebben een productlabel. Ze hebben maar 1 opwekker voor warmte, maar kunnen wel 2 verschillende functies hebben (ruimteverwarming en sanitair warm water). Zo’n productlabel bestaat uit een etiket (met kleurenbalkjes en een letter) en een productkaart (met meer detailinfo). Het etiket volstaat hier om de energie-efficiëntie aan te tonen.
een geothermische warmtepomp moet een Europees productlabel (open definitie) A++ of beter hebben voor verwarming
een lucht-luchtwarmtepomp moet een Europees productlabel A+ of beter hebben voor verwarming. Een lucht-luchtwarmtepomp waarvoor geen Europees productlabel voor de combinatie van de binnen- en buitenunit beschikbaar is, moet voldoen aan de minimale energie-efficiëntie eisen voor niet-woongebouwen voor verwarming
een lucht-waterwarmtepomp moet een Europees productlabel A+ of beter hebben voor verwarming
Een hybride lucht-waterwarmtepomp werkt samen met een gascondensatieketel en heeft een pakketlabel. Hier zijn dus twee verschillende opwerkkers voor warmte. Het pakketlabel geldt dus voor de combinatie van de gascondensatieketel en de lucht-waterwarmtepomp. Het pakketlabel bestaat ook uit een etiket (met kleurenbalkjes) en een productkaart met meer informatie. Bij een hybride warmtepomp volstaat het etiket niet, maar is ook de productkaart nodig. Het etiket geeft onvoldoende informatie, omdat dit enkel het label en niet de seizoensgebonden energie-efficiëntie vermeldt. U vindt een voorbeeld van een pakketlabel en productkaart op de pagina ‘Pakketlabel voor verwarmings- en warmwatertoestellen’
een hybride lucht-waterwarmtepomp moet een pakketlabel (open definitie) hebben met een minimale seizoensgebonden energie-efficiëntie ( Ns (open definitie) ) van 110% voor de combinatie van een gasketel, lucht-waterwarmtepomp en regeling. Een eventueel zonthermisch systeem voor sanitair warm water mag niet worden meegerekend. U voegt de productkaart van het pakketlabel van de hybride warmtepomp aan de premieaanvraag toe.
De energie-efficiëntie bij warmtepompen in niet-woongebouwen:
de warmtepomp moet voldoen aan de minimale seizoensgebonden energie-efficiëntie (Ns) zoals hieronder vermeld. De seizoensgebonden energie-efficiëntie wordt berekend als COP (open definitie) /2,5, waarbij COP (open definitie) de prestatiecoëfficiënt is.
Minimum-eis voor verwarming
bij warmtepomp
met vermogen ≤ 12 kW (open definitie) bij warmtepomp
met >12 kW (open definitie) en ≤ 70 kW (open definitie) bij warmtepomp
met > 70 kW (open definitie)
Geothermisch 150% ≤ Ns 150% ≤ Ns 150% ≤ Ns
Lucht-lucht
160% ≤ Ns
137% ≤ Ns
137% ≤ Ns
Lucht-water
123% ≤ Ns 123% ≤ Ns 123% ≤ Ns
```

