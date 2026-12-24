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
  "detail": "run by the remote factory executor at 5c6d7bce0d3a06f4c5e78dd56f4c8ebcbe383e82"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.1,
  "detail": "run by the remote factory executor at 5c6d7bce0d3a06f4c5e78dd56f4c8ebcbe383e82"
 }
]
```

## lk-a4c49678-5016-464e-8cdb-1cc0e2d08c13

- inputSha256: `320f5780779d51672e50ba44b951a7e91c1db572776a5732919d5e718a135bb0`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-373cbabf766284d31a30f363 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-8be5beafe9774b5a31875a07 (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-1e784e4c92e42ce37f2befa9 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-4349d07046d77e070535bf8a (context), flemish-central-heating-maintenance-decree-2006-12-08/p-d9bec3a37834d84cdc3003e3 (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-b0690b4b4186fac732ddacc4 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-dcd7dad47800ba41b337a4bc (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-7cbe20897bfbece1a8e09a80 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-4e7edad199579e18abe6860c (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-c90ed5593e03d4c2b486bac3 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-045547985e3d7e305a6b281d (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-7639db3215d3d9d6563feb16 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-ef8d1be09c7566dd253abf29 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-106972f6665d7c325021f19f (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-e4b98a74258fdbd527757179 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-7a3b7d9c4ceabaf187d71e15 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-4c9897f575ba170c8670cff4 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-9821ac0879adc3b2676e99bd (context), flemish-central-heating-maintenance-decree-2006-12-08/p-43c6bb433f894529855e947d (context), flemish-central-heating-maintenance-decree-2006-12-08/p-48a8f77c2be670e3172fad99 (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-6e7c86649098153e1c1f8e06 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-cd6a71735b1c71e642d60cd3 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-9e4b80101451184c3d1708af (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-d5a022ca93d454d31e0ef82d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a4c49678-5016-464e-8cdb-1cc0e2d08c13","kind":"amendment","title":"Flemish decree of 8 December 2006 on central heating appliances, art. 2, 5°, from 11 December 2026: the definition of \"the supervisor\" refers to art. 2, 10°, of the enforcement decree of 23 May 2025","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-8be5beafe9774b5a31875a07","versionStart":"2026-12-11","quote":"In artikel 2, punt 5° van het besluit van de Vlaamse Regering van 8 december 2006 betreffende het onderhoud en het nazicht van centrale stooktoestellen voor de verwarming van gebouwen of voor de aanmaak van warm verbruikswater"},{"id":"e2","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-8be5beafe9774b5a31875a07","versionStart":"2026-12-11","quote":"wordt de zinsnede “het besluit van de Vlaamse Regering van 12 december 2008 tot uitvoering van titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, die het toezicht uitoefent op de toepassing van de wet van 28 december 1964 betreffende de bestrijding van de luchtverontreiniging” vervangen door de zinsnede “artikel 2, 10° van het besluit van de Vlaamse Regering van 23 mei 2025 over de omgevingshandhaving”."},{"id":"e3","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-d9bec3a37834d84cdc3003e3","versionStart":"2026-12-11","quote":"5° de toezichthouder : de toezichthouder, vermeld in artikel 2, 10° van het besluit van de Vlaamse Regering van 23 mei 2025 over de omgevingshandhaving;"},{"id":"e4","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7cbe20897bfbece1a8e09a80","versionStart":"2026-07-23","quote":"10° toezichthouder, bevoegd voor omgevingshandhaving: elke toezichthouder als vermeld in artikel 8, §2, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, die bevoegd is voor de handhaving van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009 en/of de regelgeving, vermeld in artikel 16.1.1, §1, van het decreet van 5 april 1995, of onderdelen daarvan."},{"id":"e5","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-045547985e3d7e305a6b281d","versionStart":"2026-12-11","quote":"Dit besluit treedt in werking op 11 december 2026."},{"id":"e6","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-106972f6665d7c325021f19f","versionStart":"2024-07-01","versionEnd":"2026-12-10","quote":"5° de toezichthouder : de toezichthouder, vermeld in het besluit van de Vlaamse Regering van 12 december 2008 tot uitvoering van titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, die het toezicht uitoefent op de toepassing van de wet van 28 december 1964 betreffende de bestrijding van de luchtverontreiniging;"},{"id":"e7","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-4c9897f575ba170c8670cff4","versionStart":"2026-04-01","quote":"2° het besluit van de Vlaamse Regering van 12 december 2008 tot uitvoering van titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, het laatst gewijzigd bij besluit van de Vlaamse Regering van 31 januari 2025;"},{"id":"e8","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-4c9897f575ba170c8670cff4","versionStart":"2026-04-01","quote":"De volgende regelingen worden opgeheven:"},{"id":"e9","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-48a8f77c2be670e3172fad99","versionStart":"2024-07-01","quote":"§ 4. De attesten en rapporten, bedoeld in § 1 en § 2, worden ter beschikking gehouden van de toezichthouder en voorgelegd op eenvoudig verzoek."},{"id":"e10","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-9e4b80101451184c3d1708af","versionStart":"2024-07-01","quote":"Een duplicaat ervan houdt hij gedurende minstens één jaar ter beschikking van de toezichthouder."}],"actor":{"text":"The Flemish Government, amending the definition in the decree of 8 December 2006.","evidenceIds":["e1"]},"action":{"text":"Replaces in the definition of \"the supervisor\" (de toezichthouder) the reference to the decree of 12 December 2008 and the Act of 28 December 1964 by a reference to art. 2, 10°, of the enforcement decree of 23 May 2025.","evidenceIds":["e2","e3"]},"conditions":[{"text":"Art. 2, 10°, covers every supervisor under art. 8, § 2, of the Flemish enforcement framework decree of 14 July 2023 who is competent to enforce the Flemish Spatial Planning Code, the rules listed in art. 16.1.1, § 1, of the decree of 5 April 1995, or parts of them. It names no single body.","evidenceIds":["e4"]},{"text":"The new definition no longer requires that the supervisor supervises the application of the Act of 28 December 1964, as the former one did.","evidenceIds":["e3","e6"]},{"text":"The definition decides, among other things, for whom the reports and certificates of arts. 11 and 15 of the decree of 8 December 2006 are kept available.","evidenceIds":["e9","e10"]}],"timing":[{"text":"From 11 December 2026. The art. 2 version from 1 July 2024 to 10 December 2026 had the old reference.","evidenceIds":["e3","e5","e6"]},{"text":"The decree of 12 December 2008 is repealed by art. 20, 2°, of the enforcement decree, in the version from 1 April 2026.","evidenceIds":["e7","e8"]}],"limitations":["Art. 39 of the amending decree changes only this definition; a comparison of the two archived versions of art. 2 shows no other change. It contains no change to maintenance, inspection or technician duties. Which supervisors are competent for heating appliances in a particular case was not researched.","How the old reference worked between 1 April and 10 December 2026, after the repeal of the decree of 2008, is UNKNOWN. The amending decree has no transitional rule on it. Its explanatory report, which is not law, says that the provision of the enforcement decree replaces the former one from 1 April 2026.","Art. 2 of the enforcement decree is quoted from its version from 23 July 2026, which has no end date in the archived text.","Read in the archived text of Codex Vlaanderen. The Official Gazette text was not compared.","LR7 improvement 2026-12-24: start date recorded; the repeal of the decree of 2008 is quoted with its operative words; the narrower scope of the former definition and the use of the definition in arts. 11 and 15 are added. The record is current: only its quotation of the former wording (e6) ended on 10 December 2026.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, person, laboratory or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2026-12-11","evidenceIds":["e5"],"note":"Art. 42 of the amending decree."},"applicationFrom":{"status":"KNOWN","value":"2026-12-11","evidenceIds":["e3","e5"],"note":"Art. 42 of the amending decree; the art. 2 version from this date carries the new reference."},"applicationUntil":{"status":"OPEN_ENDED","note":"The art. 2 version from 11 December 2026 shows no end date."},"verifiedOn":"2026-12-24"}}
```

## lk-f22a4af5-4e14-412a-ac37-ae9cd27ad88e

- inputSha256: `e208d88eaeb9ec3fca5bc4fcb37ab7953e67e52e8f1abda9ad174d3bc37cc23b`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-2c1c256e6620333a0ccd02fe (cited), flemish-vlarel-2010/p-9b5e68cee2f72f0f9e49c5c4 (cited), flemish-vlarel-2010/p-6c68374504d9888f251e54f2 (context), flemish-vlarel-2010/p-eeeb36bf7260f9a9679f5e85 (context), flemish-vlarel-2010/p-44cb3ed30a162be9018d15e8 (context), flemish-vlarel-2010/p-7854467f0543ccb3765985b2 (cited), flemish-vlarel-2010/p-46b3e575b85bf330373e3693 (context), flemish-vlarel-2010/p-43463ff6f165fdd432007663 (context), flemish-vlarel-2010/p-32af783b4909785f1322ab00 (cited), flemish-vlarel-2010/p-12ac68192c4242feb91982df (context), flemish-vlarel-2010/p-f74e9e4c95cd430f64135d4a (cited), flemish-vlarel-2010/p-7fc6019a34d12a819c34a36c (context), flemish-vlarel-2010/p-d62194cccf309d6badd7ce17 (context), flemish-vlarel-2010/p-90dca65d0595dbe20a64e255 (cited), flemish-vlarel-2010/p-8cf2fac7aba6445c6e654217 (context), flemish-vlarel-2010/p-880b45f9edff0c1fba40ae8a (context), flemish-vlarel-2010/p-10feb13475555b3adcffdb45 (cited), flemish-vlarel-2010/p-2bdcd3c7fe1ec29387601495 (context), flemish-vlarel-2010/p-dd21ee0031dfe004fad89eaa (cited), flemish-vlarel-2010/p-70776ac28a89af87a215d368 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-d9bec3a37834d84cdc3003e3 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-b0690b4b4186fac732ddacc4 (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-69aadf019756ac9b460fd406 (cited), flemish-vlarel-2010/p-f6c6164ef053fcbf5348a2cc (context), flemish-vlarel-2010/p-249bc6a48b44d16b96006a10 (cited), flemish-vlarel-2010/p-418a79f396dce43d026840f9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f22a4af5-4e14-412a-ac37-ae9cd27ad88e","kind":"definition","title":"VLAREL art. 6, 2°, a) to d) (same wording in the versions from 1 January 2026, 11 December 2026 and 1 January 2027): the technician recognitions for heating are the liquid-fuel technician and the gaseous-fuel technician of art. 2 of the decree on the maintenance and inspection of central heating appliances, and the fuel-oil tank technician (stookolietechnicus) of VLAREM II art. 6.5.6.3; point c) has no content, and art. 6 has no solid-fuel or heating-audit technician category","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-9b5e68cee2f72f0f9e49c5c4","versionStart":"2026-12-11","versionEnd":"2026-12-31","quote":"2° technici :"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-9b5e68cee2f72f0f9e49c5c4","versionStart":"2026-12-11","versionEnd":"2026-12-31","quote":"a) technicus vloeibare brandstof als vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;"},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-9b5e68cee2f72f0f9e49c5c4","versionStart":"2026-12-11","versionEnd":"2026-12-31","quote":"b) technicus gasvormige brandstof als vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;"},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-9b5e68cee2f72f0f9e49c5c4","versionStart":"2026-12-11","versionEnd":"2026-12-31","quote":"c) ...;"},{"id":"e5","sourceId":"flemish-vlarel-2010","passageId":"p-9b5e68cee2f72f0f9e49c5c4","versionStart":"2026-12-11","versionEnd":"2026-12-31","quote":"d) stookolietechnicus : de erkende technicus als vermeld in artikel 6.5.6.3 van titel II van het VLAREM;"},{"id":"e6","sourceId":"flemish-vlarel-2010","passageId":"p-2c1c256e6620333a0ccd02fe","versionStart":"2026-12-11","versionEnd":"2026-12-31","quote":"ART. 6. (vanaf 2026-12-11 tot 2026-12-31)"},{"id":"e7","sourceId":"flemish-vlarel-2010","passageId":"p-7854467f0543ccb3765985b2","versionStart":"2024-07-01","quote":"ART. 16. (vanaf 2024-07-01)\n..."},{"id":"e8","sourceId":"flemish-vlarel-2010","passageId":"p-32af783b4909785f1322ab00","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"5° besluit inzake het onderhoud en nazicht van centrale stooktoestellen : het besluit van de Vlaamse Regering van 8 december 2006 betreffende het onderhoud en het nazicht van stooktoestellen voor verwarming van gebouwen of voor de aanmaak van warm verbruikswater;"},{"id":"e9","sourceId":"flemish-vlarel-2010","passageId":"p-f74e9e4c95cd430f64135d4a","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"b) voor de erkenning, vermeld in artikel 6, 1°, f), 2°, a) tot en met b) en e) tot en met i), 4°, b) tot en met d), f), en h) tot en met l), 7°, b) en c), en 8° : het Vlaams Energie- en Klimaatagentschap;"},{"id":"e10","sourceId":"flemish-vlarel-2010","passageId":"p-f74e9e4c95cd430f64135d4a","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"a) voor de erkenning, vermeld in artikel 6, 1°, a) tot en met e), en g), 2°, d), 3°, 4°, a) en e), en 5°, a) en b): de afdeling van het departement, bevoegd voor erkenningen;"},{"id":"e11","sourceId":"flemish-vlarel-2010","passageId":"p-90dca65d0595dbe20a64e255","versionStart":"2027-01-01","quote":"2° technici :\na) technicus vloeibare brandstof als vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;\nb) technicus gasvormige brandstof als vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;\nc) ...;\nd) stookolietechnicus : de erkende technicus als vermeld in artikel 6.5.6.3 van titel II van het VLAREM;"},{"id":"e12","sourceId":"flemish-vlarel-2010","passageId":"p-10feb13475555b3adcffdb45","versionStart":"2027-01-01","quote":"5° besluit inzake het onderhoud en nazicht van centrale stooktoestellen : het besluit van de Vlaamse Regering van 8 december 2006 betreffende het onderhoud en het nazicht van stooktoestellen voor verwarming van gebouwen of voor de aanmaak van warm verbruikswater;"},{"id":"e13","sourceId":"flemish-vlarel-2010","passageId":"p-dd21ee0031dfe004fad89eaa","versionStart":"2027-01-01","quote":"b) voor de erkenning, vermeld in artikel 6, 1°, f), 2°, a) tot en met b) en e) tot en met i), 4°, b) tot en met d), f), en h) tot en met l), 7°, b) en c), en 8° : het Vlaams Energie- en Klimaatagentschap;"},{"id":"e14","sourceId":"flemish-vlarel-2010","passageId":"p-dd21ee0031dfe004fad89eaa","versionStart":"2027-01-01","quote":"a) voor de erkenning, vermeld in artikel 6, 1°, a) tot en met e), en g), 2°, d), 4°, a) en e), en 5°, a) en b): de afdeling van het departement, bevoegd voor erkenningen;"},{"id":"e15","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-b0690b4b4186fac732ddacc4","versionStart":"2026-12-11","quote":"26° erkende technicus vloeibare brandstof : een technicus erkend volgens het besluit van de Vlaamse Regering tot vaststelling van het Vlaams reglement van 19 november 2010 inzake erkenningen met betrekking tot het leefmilieu, voor verbrandingscontrole en onderhoud van centrale stooktoestellen, gevoed met vloeibare brandstof;"},{"id":"e16","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-b0690b4b4186fac732ddacc4","versionStart":"2026-12-11","quote":"28° erkende technicus gasvormige brandstof : een technicus erkend volgens het besluit van de Vlaamse Regering tot vaststelling van het Vlaams reglement van 19 november 2010 inzake erkenningen met betrekking tot het leefmilieu, voor verbrandingscontrole en onderhoud van centrale stooktoestellen, gevoed met gasvormige brandstof;"},{"id":"e17","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-69aadf019756ac9b460fd406","versionStart":"2026-12-11","quote":"38° geschoolde vakman : persoon die vakbekwaam is in het onderhouden van een centraal stooktoestel, gevoed met vaste brandstof;"},{"id":"e18","sourceId":"flemish-vlarel-2010","passageId":"p-249bc6a48b44d16b96006a10","versionStart":"2026-01-01","versionEnd":"2026-12-10","quote":"2° technici :\na) technicus vloeibare brandstof als vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;\nb) technicus gasvormige brandstof als vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;\nc) ...;\nd) stookolietechnicus : de erkende technicus als vermeld in artikel 6.5.6.3 van titel II van het VLAREM;"}],"actor":{"text":"Persons recognised as technicians under VLAREL art. 6, 2°.","evidenceIds":["e1"]},"action":{"text":"Recognition categories for heating work: technician for liquid fuel (art. 6, 2°, a)) and technician for gaseous fuel (art. 6, 2°, b)), whom art. 2 of the decree of 8 December 2006 describes as recognised for the combustion check and maintenance of central heating appliances fired with that fuel, and the fuel-oil tank technician (art. 6, 2°, d)), defined by reference to VLAREM II art. 6.5.6.3.","evidenceIds":["e2","e3","e5","e8","e11","e12","e15","e16"]},"conditions":[{"text":"Competent authority: the Flemish Energy and Climate Agency (VEKA) for liquid-fuel and gaseous-fuel technicians; the department division competent for recognitions for the fuel-oil tank technician.","evidenceIds":["e9","e10","e13","e14"]}],"exceptions":[{"text":"Art. 6, 2°, c) and art. 16 show only '...' (no content). Art. 6 names no technician for solid fuel or for a heating audit. For appliances fired with solid fuel, the decree of 8 December 2006 defines a skilled professional (geschoolde vakman) without mentioning a recognition.","evidenceIds":["e4","e7","e11","e17"]}],"timing":[{"text":"Points a) to d) have the same wording in the art. 6 versions from 1 January to 10 December 2026, from 11 to 31 December 2026 and from 1 January 2027. Art. 16 has no content from 1 July 2024.","evidenceIds":["e6","e7","e11","e18","e2","e3","e4","e5"]}],"limitations":["Source: VLAREL (Flemish Government decree of 19 November 2010, Numac 2011035078), Codex Vlaanderen consolidated text archived on 9 December 2026 (SHA-256 a93b4ad3…8bb27f); each article heading gives the start (and, where shown, the end) date of the archived wording. The Belgian Official Gazette text was not compared.","What art. 6, 2°, c) and art. 16 covered before they lost their content is not shown in the archived text. The amendment of the heating decree by VLAREL art. 79 (version from 1 January 2011) defined a recognised technician for the heating audit; the current art. 2 of the heating decree has no content at the points 30° and 31° where that definition stood.","When a recognised technician is needed for inspection before first use and for maintenance is set by the decree of 8 December 2006; only its art. 2 was read for this record.","Art. 6, 2°, e) to i) lists other technicians (refrigeration, fire protection, switchgear, solvents, vehicle air conditioning). They are not heating technicians and are not restated.","LR7 improvement 2026-12-24: evidence now cites the art. 6 version from 11 December 2026 and the versions of arts. 4 and 6 from 1 January 2027; the definitions of art. 2 of the heating decree are read and quoted; 'repealed' is replaced by 'has no content', because the archived text shows only '...'.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, person, laboratory or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"UNKNOWN","note":"The oldest archived art. 6 version is dated from 1 January 2026; whether points a) to d) had the same wording earlier was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"The art. 6 version from 1 January 2027 keeps points a) to d) and shows no end date."},"verifiedOn":"2026-12-24"}}
```

## lk-4c0f421c-4df3-4003-9b3a-5d9e3db40141

- inputSha256: `25657da4ba87aafb735630d554e28e97b9671b1d3b0adf3987f60b19f2d4a4bf`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-8be5beafe9774b5a31875a07 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-1e784e4c92e42ce37f2befa9 (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-8e4e9c2364a21f1ef45e9a50 (context), flemish-vlarel-2010/p-9b5e68cee2f72f0f9e49c5c4 (context), flemish-vlarel-2010/p-6c68374504d9888f251e54f2 (cited), flemish-vlarel-2010/p-adf5222c998169ea3903e6c8 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-c90ed5593e03d4c2b486bac3 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-045547985e3d7e305a6b281d (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-7639db3215d3d9d6563feb16 (context), flemish-vlarel-2010/p-249bc6a48b44d16b96006a10 (context), flemish-vlarel-2010/p-418a79f396dce43d026840f9 (cited), flemish-vlarel-2010/p-14aee1e494f1d917ca142080 (context), flemish-vlarel-2010/p-90dca65d0595dbe20a64e255 (context), flemish-vlarel-2010/p-8cf2fac7aba6445c6e654217 (cited), flemish-vlarel-2010/p-ae87c213ab2f86a7df251f40 (context), flemish-dabm-decree-1995/p-604e200e6306738d62c52e30 (context), flemish-dabm-decree-1995/p-68e436eac444aa388c2eb20a (cited), flemish-dabm-decree-1995/p-ae1f15c2a2ed519e71cc5bb5 (context), flemish-dabm-decree-1995/p-962389b581952e79fff3a6cf (context), flemish-dabm-decree-1995/p-38040630e4c3320c10889f11 (cited), flemish-dabm-decree-1995/p-5a17b277c0b6a84cc32ff512 (context), flemish-dabm-decree-1995/p-ebd9895ec43c0ff1a8919df6 (context), flemish-dabm-decree-1995/p-18f7012c02dd98eb36529b3b (cited), flemish-dabm-decree-1995/p-1d3376743d25e79b5f130537 (context), flemish-dabm-decree-1995/p-47126fdacf5c534d081f08c9 (context), flemish-dabm-decree-1995/p-671503c436b526301d23d902 (cited), flemish-dabm-decree-1995/p-389d89e849abf799d3eb1c0c (context), flemish-dabm-decree-1995/p-2efe1df39370aaa12e17b03f (context), flemish-dabm-decree-1995/p-b808608fd86d6c8b50023c1d (cited), flemish-dabm-decree-1995/p-6ebdef777b6e439cd97475d8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4c0f421c-4df3-4003-9b3a-5d9e3db40141","kind":"amendment","title":"VLAREL art. 6, 5°, b), from 11 December 2026: the recognition category for laboratories in the discipline of air refers to title V, chapter 6 (recognitions), and title IX (air) of the decree of 5 April 1995 instead of the Act of 28 December 1964 on air pollution","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-1e784e4c92e42ce37f2befa9","versionStart":"2026-12-11","quote":"In artikel 6, punt 5°, b) van het besluit van de Vlaamse Regering van 19 november 2010 tot vaststelling van het Vlaams reglement inzake erkenningen met betrekking tot het leefmilieu"},{"id":"e2","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-1e784e4c92e42ce37f2befa9","versionStart":"2026-12-11","quote":"wordt de zinsnede “de wet van 28 december 1964 betreffende de bestrijding van de luchtverontreiniging” vervangen door “titel V, hoofdstuk 6 en titel IX van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid”."},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-6c68374504d9888f251e54f2","versionStart":"2026-12-11","versionEnd":"2026-12-31","quote":"b) laboratorium in de discipline lucht voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses in het kader van titel V, hoofdstuk 6 en titel IX van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, en de uitvoeringsbesluiten ervan, en titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 2°, die bij dit besluit is gevoegd;"},{"id":"e4","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-045547985e3d7e305a6b281d","versionStart":"2026-12-11","quote":"Dit besluit treedt in werking op 11 december 2026."},{"id":"e5","sourceId":"flemish-vlarel-2010","passageId":"p-418a79f396dce43d026840f9","versionStart":"2026-01-01","versionEnd":"2026-12-10","quote":"b) laboratorium in de discipline lucht voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses in het kader van de wet van 28 december 1964 betreffende de bestrijding van de luchtverontreiniging, en de uitvoeringsbesluiten ervan"},{"id":"e6","sourceId":"flemish-vlarel-2010","passageId":"p-8cf2fac7aba6445c6e654217","versionStart":"2027-01-01","quote":"b) laboratorium in de discipline lucht voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses in het kader van titel V, hoofdstuk 6 en titel IX van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, en de uitvoeringsbesluiten ervan"},{"id":"e7","sourceId":"flemish-dabm-decree-1995","passageId":"p-68e436eac444aa388c2eb20a","versionStart":"2017-02-23","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de erkenningen voorgeschreven bij of krachtens titel V en de andere titels van dit decreet, voor zover die titels naar de toepassing van de bepalingen van dit hoofdstuk verwijzen."},{"id":"e8","sourceId":"flemish-dabm-decree-1995","passageId":"p-38040630e4c3320c10889f11","versionStart":"2026-12-11","quote":"Deze titel is van toepassing op het luchtbeleid, vermeld in artikel 9.1.3, in het Vlaamse Gewest."},{"id":"e9","sourceId":"flemish-dabm-decree-1995","passageId":"p-18f7012c02dd98eb36529b3b","versionStart":"2026-12-03","quote":"5° de wet van 28 december 1964 betreffende de bestrijding van de luchtverontreiniging;"},{"id":"e10","sourceId":"flemish-dabm-decree-1995","passageId":"p-671503c436b526301d23d902","quote":"TITEL IX LUCHT"},{"id":"e11","sourceId":"flemish-dabm-decree-1995","passageId":"p-b808608fd86d6c8b50023c1d","quote":"HOOFDSTUK VI ERKENNINGEN"}],"actor":{"text":"The Flemish Government, amending VLAREL.","evidenceIds":["e1"]},"action":{"text":"Replaces in art. 6, 5°, b), the reference to the Act of 28 December 1964 on combating air pollution by a reference to title V, chapter 6, and title IX of the decree of 5 April 1995 on environmental policy.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Point 5°, b), concerns laboratories in the discipline of air that take samples and carry out measurements, tests and analyses for one or more of the packages of annex 3, 2°.","evidenceIds":["e3"]},{"text":"Title V, chapter 6, of the decree of 5 April 1995 contains the general rules on recognitions; title IX, dated from 11 December 2026, contains the rules on air policy in the Flemish Region.","evidenceIds":["e7","e8","e10","e11"]},{"text":"The Act of 28 December 1964 is still listed among the texts enforced under title XVI of the decree of 5 April 1995 (art. 16.1.1, § 1, 5°, version from 3 December 2026).","evidenceIds":["e9"]}],"timing":[{"text":"From 11 December 2026. The wording before that date referred to the Act of 1964; the versions of art. 6 from 11 December 2026 and from 1 January 2027 carry the new reference.","evidenceIds":["e4","e5","e3","e6"]}],"limitations":["The record does not show that any laboratory is recognised.","The comparison of the archived versions of point 5°, b), shows only the changed reference; the activities, VLAREM titles II and III and the packages of annex 3, 2° stay the same. Whether the new reference changes the scope of a recognition in a particular case is UNKNOWN.","The amending decree (arts. 39 to 43 read, the rest searched) has no transitional rule on existing laboratory recognitions and does not say that they must be renewed or adapted.","This record does not say whether or when the Act of 28 December 1964 is repealed.","Read in the archived texts of Codex Vlaanderen. The Official Gazette text was not compared.","LR7 improvement 2026-12-24: the content of the two new references is read and stated, the start date is recorded and the remarks on existing recognitions and on the Act of 1964 are made precise. The rule is current: only its quotation of the former wording (e5) ended on 10 December 2026.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, person, laboratory or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2026-12-11","evidenceIds":["e4"],"note":"Art. 42 of the amending decree."},"applicationFrom":{"status":"KNOWN","value":"2026-12-11","evidenceIds":["e3","e4"],"note":"Art. 42 of the amending decree; the art. 6 version from this date carries the new reference."},"applicationUntil":{"status":"OPEN_ENDED","note":"The art. 6 version from 1 January 2027 keeps the new reference and shows no end date."},"verifiedOn":"2026-12-24"}}
```

## lk-11769f61-fe07-4775-bbb1-9f240afa38a9

- inputSha256: `bd3628d4000b4ee8c37724b5542ab41ce2f9d883b1bbc922ffecf1bcba6d7a4c`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-1a0a3b769c70f93de90eae32 (context), flemish-energy-decree-2010/p-7c2021450c2127cb06af7d50 (cited), flemish-energy-decree-2010/p-7e977e0d0df80eaa28381df0 (cited), flemish-energy-decree-2010/p-829ee632c088e7f88e8190f4 (context), flemish-energy-decree-2010/p-edad1bc0abe1444ce5601f50 (cited), flemish-energy-decree-2010/p-fa7ad6633199bd06ae42b8c3 (cited), flemish-energy-decree-2010/p-823a18fb0d679ca8dc5f31d5 (context), flemish-energy-decree-2010/p-51a7f25739acf1e86d9de853 (context), flemish-energy-decree-2010/p-79d80464e114215e0b3a2445 (cited), flemish-energy-decree-2010/p-dbd6f3990481919f45e4e41a (cited), flemish-energy-decree-2010/p-7dd07d4fe80947e948be2e96 (context), flemish-energy-decree-2010/p-173c14482993b6a451eb5ed6 (cited), flemish-energy-decree-2010/p-216624c407b1becb7932774f (cited), flemish-energy-decree-2010/p-e7148795b0f4d77300ec59b0 (context), flemish-energy-decree-2010/p-a6ed129b25d42fd3032830cf (context), flemish-energy-decree-2010/p-fefdee3c1a89aaa44de7fa6c (cited), flemish-energy-decree-2010/p-13a618f326bae84e2b8c23e0 (context), flemish-energy-decree-2010/p-2390aefe683dad093559bc8c (context), flemish-energy-decree-2010/p-88287c8ca7f8844a161b441e (cited), flemish-energy-decree-2010/p-468516ec0598161f706a8331 (context), flemish-energy-decree-2010/p-e7e35217be8bdd125da67a49 (context), flemish-energy-decree-2010/p-c1bd7ff91e1e6804818b7f0f (cited), flemish-energy-decree-2010/p-2a1acc49ff737f3dd350cc60 (context), flemish-energy-decree-2010/p-ca73309b2420e30882c78401 (context), flemish-energy-decree-2010/p-548792c22869b91fb5037903 (cited), flemish-energy-decree-2010/p-340f1787b5a6bce02506ad24 (context), flemish-energy-climate-amending-decree-2026-05-29/p-0360603777c6b42f29da643f (context), flemish-energy-climate-amending-decree-2026-05-29/p-7369de9097f82bead196f68d (cited), flemish-energy-climate-amending-decree-2026-05-29/p-cb907779d5159db7e3920032 (context), flemish-energy-climate-amending-decree-2026-05-29/p-46045bb50572ae134e67d5df (context), flemish-energy-climate-amending-decree-2026-05-29/p-af3bdf0dcf39ffa497ece9d5 (cited), flemish-energy-climate-amending-decree-2026-05-29/p-737d3511083b71c08399e922 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-11769f61-fe07-4775-bbb1-9f240afa38a9","kind":"financial","title":"Flemish Energiebesluit art. 6.4.1/5/2, § 3 (unchanged from 1 January 2027): premium of EUR 12 per m² of roof for investors in non-residential buildings who remove a complete asbestos roof covering or underlay and place a new PV installation, activation requests until 31 December 2029","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b","REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-7c2021450c2127cb06af7d50","versionId":"1536374","versionStart":"2026-01-01","versionEnd":"2026-12-31","quote":"§ 3. Elke elektriciteitsdistributienetbeheerder verleent aan investeerders in andere gebouwen dan woningen, wooneenheden of woongebouwen die zijn aangesloten op het elektriciteitsdistributienet, een premie van 12 euro per m2 dakoppervlakte voor de gelijktijdige investering in de verwijdering van de volledige asbesthoudende dakbedekking of het volledige asbesthoudend onderdak en de plaatsing van een nieuwe fotovoltaïsche installatie op het dak van een gebouw op de eigen site en waarbij de oppervlakte van de nieuw geplaatste fotovoltaïsche zonnepanelen in verhouding tot de totale gesaneerde dakoppervlakte minstens 10% bedraagt."},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-7c2021450c2127cb06af7d50","versionId":"1536374","versionStart":"2026-01-01","versionEnd":"2026-12-31","quote":"De premie wordt begrensd tot 100% van de investeringskosten aangaande de verwijdering van de volledige asbesthoudende dakbedekking of het volledige asbesthoudend onderdak en de afvoer van het asbesthoudend materiaal, vermeld op de betreffende facturen, exclusief btw."},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-7c2021450c2127cb06af7d50","versionId":"1536374","versionStart":"2026-01-01","versionEnd":"2026-12-31","quote":"De premie, vermeld in het eerste lid, kan alleen worden toegekend als het gebouw is aangesloten op het elektriciteitsdistributienet voor 1 januari 2006 of als de aanvraag van een stedenbouwkundige vergunning voor het gebouw dateert van voor 1 januari 2006. Een herbouw, vermeld in artikel 1.1.1, 47/2°, komt niet in aanmerking."},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-7c2021450c2127cb06af7d50","versionId":"1536374","versionStart":"2026-01-01","versionEnd":"2026-12-31","quote":"De premie, vermeld in het eerste lid, kan alleen worden toegekend als de fotovoltaïsche installatie wordt geplaatst of gevalideerd door een persoon die beschikt over een certificaat van bekwaamheid, vermeld in artikel 8.5.1, § 1, 1°."},{"id":"e5","sourceId":"flemish-energy-decree-2010","passageId":"p-7c2021450c2127cb06af7d50","versionId":"1536374","versionStart":"2026-01-01","versionEnd":"2026-12-31","quote":"De premie wordt geactiveerd zodra de investeerder tijdens de periode van 1 januari 2022 tot en met 31 december 2029 hiervoor een aanvraag indient bij de elektriciteitsdistributienetbeheerder."},{"id":"e6","sourceId":"flemish-energy-decree-2010","passageId":"p-7c2021450c2127cb06af7d50","versionId":"1536374","versionStart":"2026-01-01","versionEnd":"2026-12-31","quote":"2° een ondertekende offerte of ondertekende bestelbon die betrekking heeft op de verwijdering van de volledige asbesthoudende dakbedekking of het volledige asbesthoudend onderdak en de afvoer van het asbesthoudend materiaal die dateert vanaf 1 januari 2022 en van maximaal twee jaar voor de aanvraag tot activatie;"},{"id":"e7","sourceId":"flemish-energy-decree-2010","passageId":"p-7c2021450c2127cb06af7d50","versionId":"1536374","versionStart":"2026-01-01","versionEnd":"2026-12-31","quote":"Deze aanmelding moet gebeuren tussen 1 januari 2022 en 30 september 2031 en binnen de twee jaar na de aanvraag tot activatie, vermeld in het vijfde lid. Ten laatste op 31 december 2031 en binnen de drie maanden na de aanmelding van de fotovoltaïsche installatie, dient de investeerder de aanvraag tot uitbetaling in."},{"id":"e8","sourceId":"flemish-energy-decree-2010","passageId":"p-7c2021450c2127cb06af7d50","versionId":"1536374","versionStart":"2026-01-01","versionEnd":"2026-12-31","quote":"2° de door de aannemer ingevulde en ondertekende attesten en de facturen die samen met het aanvraagformulier meegeleverd worden en die betrekking hebben op de verwijdering van de volledige asbesthoudende dakbedekking of het volledige asbesthoudend onderdak en de afvoer van het asbesthoudend materiaal, die samen minstens volgende vermeldingen bevatten:"},{"id":"e9","sourceId":"flemish-energy-decree-2010","passageId":"p-7e977e0d0df80eaa28381df0","versionId":"1536374","versionStart":"2026-01-01","versionEnd":"2026-12-31","quote":"d) Het aangiftenummer van de aangifte van werken 30bis bij de Rijksdienst Sociale Zekerheid waarin de asbestverwijderingswerken correct zijn gemeld;"},{"id":"e10","sourceId":"flemish-energy-decree-2010","passageId":"p-7e977e0d0df80eaa28381df0","versionId":"1536374","versionStart":"2026-01-01","versionEnd":"2026-12-31","quote":"c) de asbesthoudende dak- of onderdakoppervlakte in vierkante meter per type asbesthoudend materiaal (asbestcement onderdak, dakleien, golfplaten) dat werd verwijderd;"},{"id":"e11","sourceId":"flemish-energy-decree-2010","passageId":"p-7e977e0d0df80eaa28381df0","versionId":"1536374","versionStart":"2026-01-01","versionEnd":"2026-12-31","quote":"h) een verklaring dat de persoon die de asbestverwijdering uitvoerde, beschikt over een geldig attest eenvoudige handelingen conform de bepalingen in de Codex over het welzijn op het werk op het moment van uitvoering van de werken;"},{"id":"e12","sourceId":"flemish-energy-decree-2010","passageId":"p-7e977e0d0df80eaa28381df0","versionId":"1536374","versionStart":"2026-01-01","versionEnd":"2026-12-31","quote":"g) een verklaring dat de verwijdering van de volledige asbesthoudende dakbedekking of het volledige asbesthoudend onderdak betrekking heeft op een niet-verwarmd gebouw, dat geen woning, wooneenheid of woongebouw is;"},{"id":"e13","sourceId":"flemish-energy-decree-2010","passageId":"p-7e977e0d0df80eaa28381df0","versionId":"1536374","versionStart":"2026-01-01","versionEnd":"2026-12-31","quote":"Per gebouw, vermeld in het eerste lid, kan maar één premie voor de gelijktijdige asbestverwijdering en plaatsing van een fotovoltaïsche installatie worden toegekend."},{"id":"e14","sourceId":"flemish-energy-decree-2010","passageId":"p-7c2021450c2127cb06af7d50","versionId":"1536374","versionStart":"2026-01-01","versionEnd":"2026-12-31","quote":"In afwijking van het vijfde lid, 2°, volstaat als bewijs voor de afvoer van het asbesthoudend materiaal voor investeerders die deelnemen aan een sectorprotocol asbestafbouwbeleid waar de aanbesteding voor de afvoer van het asbesthoudend materiaal mee deel van uitmaakt, het bewijs van aanmelding bij dit sectorprotocol."},{"id":"e15","sourceId":"flemish-energy-decree-2010","passageId":"p-7e977e0d0df80eaa28381df0","versionId":"1536374","versionStart":"2026-01-01","versionEnd":"2026-12-31","quote":"In afwijking van het achtste lid, 2°, moeten investeerders die deelnemen aan een sectorprotocol asbestafbouwbeleid waar de aanbesteding voor de afvoer van het asbesthoudend materiaal mee deel van uitmaakt, geen factuur voorleggen voor wat betreft de afvoer van het asbesthoudend materiaal."},{"id":"e16","sourceId":"flemish-energy-decree-2010","passageId":"p-7e977e0d0df80eaa28381df0","versionId":"1536374","versionStart":"2026-01-01","versionEnd":"2026-12-31","quote":"i) een verklaring dat de uitvoerende werknemers of de zelfstandige aannemer het asbest verwijderde volgens de code van goede praktijk van OVAM \"Veilig werken met asbestdaken en -gevels\" ofwel de vermelding dat de aannemer lid is van het `Asbestcharter voor dakaannemers'."},{"id":"e17","sourceId":"flemish-energy-decree-2010","passageId":"p-7c2021450c2127cb06af7d50","versionId":"1536374","versionStart":"2026-01-01","versionEnd":"2026-12-31","quote":"De premie kan pas worden uitbetaald nadat de nieuwe fotovoltaïsche installatie is aangemeld bij de elektriciteitsdistributienetbeheerder of zijn werkmaatschappij, binnen een termijn van drie maanden na indienstname van de nieuwe fotovoltaïsche installatie."},{"id":"e18","sourceId":"flemish-energy-decree-2010","passageId":"p-7c2021450c2127cb06af7d50","versionId":"1536374","versionStart":"2026-01-01","versionEnd":"2026-12-31","quote":"De indienstname van de nieuwe fotovoltaïsche installatie is ten vroegste gedateerd op de datum van de eerste factuur die betrekking heeft op de verwijdering van de volledige asbesthoudende dakbedekking of het volledige asbesthoudend onderdak en de afvoer van het asbesthoudend materiaal."},{"id":"e19","sourceId":"flemish-energy-decree-2010","passageId":"p-7c2021450c2127cb06af7d50","versionId":"1536374","versionStart":"2026-01-01","versionEnd":"2026-12-31","quote":"eindfactuur of eindfacturen die betrekking hebben op de verwijdering van de volledige asbesthoudende dakbedekking of het volledige asbesthoudend onderdak en de afvoer van het asbesthoudend materiaal van minstens 10% van de totale kostprijs voor de verwijdering van de volledige asbesthoudende dakbedekking of het volledige asbesthoudend onderdak en de afvoer van het asbesthoudend materiaal die dateert vanaf 1 januari 2022 en van maximaal twee jaar voor de aanvraag tot activatie."},{"id":"e20","sourceId":"flemish-energy-decree-2010","passageId":"p-7c2021450c2127cb06af7d50","versionId":"1536374","versionStart":"2026-01-01","versionEnd":"2026-12-31","quote":"In afwijking van het vijfde lid, 3°, volstaat voor investeerders die deelnemen aan een sectorprotocol asbestafbouwbeleid waar de aanbesteding voor de afvoer van het asbesthoudend materiaal mee deel van uitmaakt, een voorschotfactuur of eindfactuur voor de verwijdering van de volledige asbesthoudende dakbedekking of het volledige asbesthoudend onderdak van minstens 10% van de totale kostprijs voor de verwijdering van de volledige asbesthoudende dakbedekking of het volledige asbesthoudend onderdak die dateert vanaf 1 januari 2022 en van maximaal twee jaar voor de aanvraag tot activatie, vermeld in het vijfde lid."},{"id":"e21","sourceId":"flemish-energy-decree-2010","passageId":"p-7c2021450c2127cb06af7d50","versionId":"1536374","versionStart":"2026-01-01","versionEnd":"2026-12-31","quote":"1° het ingevulde aanvraagformulier met minstens de vermelding van het aantal m2 dak waarvan het asbest wordt verwijderd en dat wordt vernieuwd;"},{"id":"e22","sourceId":"flemish-energy-decree-2010","passageId":"p-edad1bc0abe1444ce5601f50","versionId":"1536374","versionStart":"2026-01-01","versionEnd":"2026-12-31","quote":"Elke individuele premie, vermeld in paragraaf 2, 3 en 4, kan nooit hoger zijn dan het factuurbedrag exclusief btw."},{"id":"e23","sourceId":"flemish-energy-decree-2010","passageId":"p-fa7ad6633199bd06ae42b8c3","versionId":"1536374","versionStart":"2026-01-01","versionEnd":"2026-12-31","quote":"§ 6. In afwijking van paragraaf 1, 2, 3 en 4 wordt de premie niet verleend aan een afnemer die behoort tot een doelgroep waarvoor de Vlaamse Regering een energiebeleidsovereenkomst definitief heeft goedgekeurd, die de afnemer niet heeft ondertekend of niet naleeft."},{"id":"e24","sourceId":"flemish-energy-decree-2010","passageId":"p-79d80464e114215e0b3a2445","versionId":"1545977","versionStart":"2027-01-01","quote":"§ 3. Elke elektriciteitsdistributienetbeheerder verleent aan investeerders in andere gebouwen dan woningen, wooneenheden of woongebouwen die zijn aangesloten op het elektriciteitsdistributienet, een premie van 12 euro per m2 dakoppervlakte voor de gelijktijdige investering in de verwijdering van de volledige asbesthoudende dakbedekking of het volledige asbesthoudend onderdak en de plaatsing van een nieuwe fotovoltaïsche installatie op het dak van een gebouw op de eigen site en waarbij de oppervlakte van de nieuw geplaatste fotovoltaïsche zonnepanelen in verhouding tot de totale gesaneerde dakoppervlakte minstens 10% bedraagt."},{"id":"e25","sourceId":"flemish-energy-decree-2010","passageId":"p-79d80464e114215e0b3a2445","versionId":"1545977","versionStart":"2027-01-01","quote":"De premie wordt begrensd tot 100% van de investeringskosten aangaande de verwijdering van de volledige asbesthoudende dakbedekking of het volledige asbesthoudend onderdak en de afvoer van het asbesthoudend materiaal, vermeld op de betreffende facturen, exclusief btw."},{"id":"e26","sourceId":"flemish-energy-decree-2010","passageId":"p-79d80464e114215e0b3a2445","versionId":"1545977","versionStart":"2027-01-01","quote":"De premie, vermeld in het eerste lid, kan alleen worden toegekend als het gebouw is aangesloten op het elektriciteitsdistributienet voor 1 januari 2006 of als de aanvraag van een stedenbouwkundige vergunning voor het gebouw dateert van voor 1 januari 2006. Een herbouw, vermeld in artikel 1.1.1, 47/2°, komt niet in aanmerking."},{"id":"e27","sourceId":"flemish-energy-decree-2010","passageId":"p-79d80464e114215e0b3a2445","versionId":"1545977","versionStart":"2027-01-01","quote":"De premie, vermeld in het eerste lid, kan alleen worden toegekend als de fotovoltaïsche installatie wordt geplaatst of gevalideerd door een persoon die beschikt over een certificaat van bekwaamheid, vermeld in artikel 8.5.1, § 1, 1°."},{"id":"e28","sourceId":"flemish-energy-decree-2010","passageId":"p-79d80464e114215e0b3a2445","versionId":"1545977","versionStart":"2027-01-01","quote":"De premie wordt geactiveerd zodra de investeerder tijdens de periode van 1 januari 2022 tot en met 31 december 2029 hiervoor een aanvraag indient bij de elektriciteitsdistributienetbeheerder."},{"id":"e29","sourceId":"flemish-energy-decree-2010","passageId":"p-79d80464e114215e0b3a2445","versionId":"1545977","versionStart":"2027-01-01","quote":"Deze aanmelding moet gebeuren tussen 1 januari 2022 en 30 september 2031 en binnen de twee jaar na de aanvraag tot activatie, vermeld in het vijfde lid. Ten laatste op 31 december 2031 en binnen de drie maanden na de aanmelding van de fotovoltaïsche installatie, dient de investeerder de aanvraag tot uitbetaling in."},{"id":"e30","sourceId":"flemish-energy-decree-2010","passageId":"p-79d80464e114215e0b3a2445","versionId":"1545977","versionStart":"2027-01-01","quote":"2° de door de aannemer ingevulde en ondertekende attesten en de facturen die samen met het aanvraagformulier meegeleverd worden en die betrekking hebben op de verwijdering van de volledige asbesthoudende dakbedekking of het volledige asbesthoudend onderdak en de afvoer van het asbesthoudend materiaal, die samen minstens volgende vermeldingen bevatten:"},{"id":"e31","sourceId":"flemish-energy-decree-2010","passageId":"p-dbd6f3990481919f45e4e41a","versionId":"1545977","versionStart":"2027-01-01","quote":"Per gebouw, vermeld in het eerste lid, kan maar één premie voor de gelijktijdige asbestverwijdering en plaatsing van een fotovoltaïsche installatie worden toegekend."},{"id":"e32","sourceId":"flemish-energy-decree-2010","passageId":"p-173c14482993b6a451eb5ed6","versionId":"1545977","versionStart":"2027-01-01","quote":"Elke individuele premie, vermeld in paragraaf 3 kan nooit hoger zijn dan het factuurbedrag exclusief btw."},{"id":"e33","sourceId":"flemish-energy-decree-2010","passageId":"p-216624c407b1becb7932774f","versionId":"1545977","versionStart":"2027-01-01","quote":"§ 6. In afwijking van paragraaf 3 wordt de premie niet verleend aan een afnemer die behoort tot een doelgroep waarvoor de Vlaamse Regering een energiebeleidsovereenkomst definitief heeft goedgekeurd, die de afnemer niet heeft ondertekend of niet naleeft."},{"id":"e34","sourceId":"flemish-energy-decree-2010","passageId":"p-fefdee3c1a89aaa44de7fa6c","versionId":"1545945","versionStart":"2026-07-20","versionEnd":"2026-12-31","quote":"b) in afwijking van a), voor de toepassing van artikel 6.4.1/5/2, § 3, elk gebouw in zijn geheel of delen ervan die zijn ontworpen of aangepast om afzonderlijk te worden gebruikt en waar geen gebouwgebonden warmteafgiftetoestel voorzien is;"},{"id":"e35","sourceId":"flemish-energy-decree-2010","passageId":"p-88287c8ca7f8844a161b441e","versionId":"1552302","versionStart":"2027-01-01","quote":"b) in afwijking van a), voor de toepassing van artikel 6.4.1/5/2, § 3, elk gebouw in zijn geheel of delen ervan die zijn ontworpen of aangepast om afzonderlijk te worden gebruikt en waar geen gebouwgebonden warmteafgiftetoestel voorzien is;"},{"id":"e36","sourceId":"flemish-energy-decree-2010","passageId":"p-c1bd7ff91e1e6804818b7f0f","versionId":"1527401","versionStart":"2025-07-01","versionEnd":"2026-12-31","quote":"De elektriciteitsdistributienetbeheerders kennen aan investeerders in andere gebouwen dan premiewoningen, woongebouwen of collectieve woongebouwen die aangesloten zijn op gesloten distributienetten die gekoppeld zijn aan hun net, de premies, vermeld in artikel 6.4.1/5, 6.4.1/5/1 en 6.4.1/5/2, § 1, § 2 en § 3, toe, als die gebouwen in het Vlaamse Gewest liggen. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing."},{"id":"e37","sourceId":"flemish-energy-decree-2010","passageId":"p-c1bd7ff91e1e6804818b7f0f","versionId":"1527401","versionStart":"2025-07-01","versionEnd":"2026-12-31","quote":"De elektriciteitsdistributienetbeheerders kennen aan investeerders in gebouwen in het Vlaamse Gewest die aangesloten zijn op privédistributienetten, vermeld in artikel 4.7.1, § 2, eerste lid, 1°, van het Energiedecreet van 8 mei 2009, de premies, vermeld in artikel 6.4.1/1 tot en met 6.4.1/5/2, toe. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing."},{"id":"e38","sourceId":"flemish-energy-decree-2010","passageId":"p-c1bd7ff91e1e6804818b7f0f","versionId":"1527401","versionStart":"2025-07-01","versionEnd":"2026-12-31","quote":"De beheerder van het plaatselijk vervoernet van elektriciteit kent aan investeerders in andere gebouwen dan woningen, wooneenheden of woongebouwen die aangesloten zijn op gesloten distributienetten die gekoppeld zijn aan zijn net, de premies, vermeld in artikel 6.4.1/5/2, § 3, toe, als die gebouwen in het Vlaamse Gewest liggen. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing."},{"id":"e39","sourceId":"flemish-energy-decree-2010","passageId":"p-548792c22869b91fb5037903","versionId":"1545978","versionStart":"2027-01-01","quote":"De elektriciteitsdistributienetbeheerders kennen aan investeerders in andere gebouwen dan premiewoningen, woongebouwen of collectieve woongebouwen die aangesloten zijn op gesloten distributienetten die gekoppeld zijn aan hun net, de premies, vermeld in artikel 6.4.1/5, 6.4.1/5/1 en 6.4.1/5/2, § 1, § 2 en § 3, toe, als die gebouwen in het Vlaamse Gewest liggen. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing."},{"id":"e40","sourceId":"flemish-energy-decree-2010","passageId":"p-548792c22869b91fb5037903","versionId":"1545978","versionStart":"2027-01-01","quote":"De elektriciteitsdistributienetbeheerders kennen aan investeerders in gebouwen in het Vlaamse Gewest die aangesloten zijn op privédistributienetten, vermeld in artikel 4.7.1, § 2, eerste lid, 1°, van het Energiedecreet van 8 mei 2009, de premies, vermeld in artikel 6.4.1/1 tot en met 6.4.1/5/2, toe. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing."},{"id":"e41","sourceId":"flemish-energy-decree-2010","passageId":"p-548792c22869b91fb5037903","versionId":"1545978","versionStart":"2027-01-01","quote":"De beheerder van het plaatselijk vervoernet van elektriciteit kent aan investeerders in andere gebouwen dan woningen, wooneenheden of woongebouwen die aangesloten zijn op gesloten distributienetten die gekoppeld zijn aan zijn net, de premies, vermeld in artikel 6.4.1/5/2, § 3, toe, als die gebouwen in het Vlaamse Gewest liggen. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing."},{"id":"e42","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-7369de9097f82bead196f68d","quote":"1° paragraaf 1 wordt opgeheven;\n2° paragraaf 2 wordt opgeheven;\n3° paragraaf 4 wordt opgeheven;"},{"id":"e43","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-af3bdf0dcf39ffa497ece9d5","quote":"Artikelen 17, 18 en 26 treden in werking op 1 januari 2027."}],"actor":{"text":"The electricity distribution system operator grants the premium to the investor in the removal and disposal of the asbestos roofing of a non-residential building; the contractor completes and signs the certificates that accompany the payment request.","evidenceIds":["e1","e8","e24","e30"]},"action":{"text":"Grant EUR 12 per m² of roof for the simultaneous complete asbestos-roof removal and new PV installation, on an activation request and a later payment request whose contractor certificates and invoices together contain the listed statements.","evidenceIds":["e1","e5","e7","e8","e24","e28","e29","e30"]},"conditions":[{"text":"Building other than a dwelling, residential unit or residential building, connected to the electricity distribution grid; the PV panels newly placed cover at least 10 % of the total remediated roof area, on the roof of a building on the own site.","evidenceIds":["e1","e24"]},{"text":"The building has no building-bound heat-emission device: for § 3, \"building\" means a whole building, or a part designed or adapted for separate use, without such a device (art. 1.1.1, § 2, 44°, b).","evidenceIds":["e34","e35"]},{"text":"Connection to a closed or private distribution network also counts for buildings in the Flemish Region: the distribution system operator grants the premium for closed networks linked to its grid and for the private distribution networks of art. 4.7.1, § 2, first paragraph, 1° of the Energy Decree; the operator of the local electricity transport network grants it for closed networks linked to its network. The same premium conditions apply (art. 6.4.1/6, § 4).","evidenceIds":["e36","e37","e38","e39","e40","e41"]},{"text":"The building was connected to the grid before 1 January 2006, or its planning permit application dates from before then; a rebuild (art. 1.1.1, 47/2°) does not qualify.","evidenceIds":["e3","e26"]},{"text":"The PV installation is placed or validated by a person holding a certificate of competence under art. 8.5.1 § 1, 1°.","evidenceIds":["e4","e27"]},{"text":"The activation request includes at least the completed application form stating the m² of roof from which the asbestos is removed and which is renewed, the signed quote or order, and one or more advance or final invoices for the removal and disposal covering at least 10 % of the total removal and disposal cost, dated from 1 January 2022 and at most two years before the activation request.","evidenceIds":["e5","e21","e6","e19","e28"]},{"text":"The contractor's completed and signed certificates and the invoices together state at least, among other items, the removed asbestos roof or underlay area per material type, the 30bis declaration-of-works number at the National Social Security Office in which the removal was correctly declared, that the building is unheated and not a dwelling, that the remover held a valid simple-operations certificate under the Code on well-being at work, and that the OVAM code of good practice was followed or the contractor is a member of the Asbestcharter voor dakaannemers.","evidenceIds":["e8","e9","e10","e11","e12","e16","e30"]}],"exceptions":[{"text":"Investors taking part in a sector protocol for asbestos phase-out that includes the tender for disposal may show registration with the protocol instead of the disposal part of the quote or order; for the activation request an advance or final invoice for the removal only, of at least 10 % of the total removal cost and with the same dating rule, suffices; and they need not submit an invoice for the disposal with the payment request.","evidenceIds":["e14","e20","e15"]},{"text":"In derogation from §§ 1 to 4, the premium is not granted to a customer belonging to a target group for which the Flemish Government has finally approved an energy policy agreement ('energiebeleidsovereenkomst') that the customer has not signed or does not comply with (§ 6). Which target groups and agreements exist was not researched and is unknown from this record.","evidenceIds":["e23","e33"]}],"timing":[{"text":"Activation request from 1 January 2022 to 31 December 2029, with a signed quote or order dated from 1 January 2022 and at most two years before that request.","evidenceIds":["e5","e6","e28"]},{"text":"The premium can only be paid after the new PV installation is notified to the distribution system operator or its operating company within three months after the installation is commissioned; commissioning is dated no earlier than the first invoice for the asbestos removal and disposal.","evidenceIds":["e17","e18"]},{"text":"PV registration between 1 January 2022 and 30 September 2031 and within two years after the activation request; payment request by 31 December 2031 and within three months after the PV registration.","evidenceIds":["e7","e29"]},{"text":"The decree of 29 May 2026 repeals §§ 1, 2 and 4 of the article from 1 January 2027 but not § 3; the text of § 3 is the same before and after that date.","evidenceIds":["e42","e43","e24"]}],"quantities":[{"text":"EUR 12 per m² of roof, capped at 100 % of the removal and disposal costs on the invoices, excluding VAT, and never above the invoice amount excluding VAT (§ 5); one such premium per building; activation invoices cover at least 10 % of the total removal and disposal cost.","evidenceIds":["e1","e2","e22","e13","e19","e24","e25","e31","e32"]}],"limitations":["Source: Codex Vlaanderen consolidation, art. 6.4.1/5/2 in its version 1536374 (1 January to 31 December 2026) and its version 1545977 (from 1 January 2027). § 3 was compared in full: the text is the same. §§ 5 and 6 no longer refer to the repealed §§ 2 and 4; for the premium of § 3 their effect is the same. (The archived 2027 text of § 5 still prints the sentence on the 40% limit of § 1, although art. 17, 4° of the decree of 29 May 2026 repeals it.)","Successor of lk-5a15df81-77e4-4258-b70d-6a43778176b4, which records the 2022 wording inserted by the decree of 4 February 2022 (cap 50 %, activation requests until 31 March 2023, payment request by 31 March 2025, 30bis date or FPS-notification date). The transitional treatment of requests filed under the 2022 wording, and the dates on which the cap and periods changed, were not established; the amending decrees were not read.","Only the 30bis number is listed here; this version does not offer the FPS-notification-date alternative. When art. 30bis of the Act of 27 June 1969 requires a declaration of asbestos removal works was not read and is unknown from this record.","Of the general rules of art. 6.4.1/6, only § 4 (connection to closed and private networks) is restated. Art. 8.5.1 (PV certificate of competence) is not restated here.","The premium is paid to the investor, not to the contractor; a construction company is concerned as the contractor that removes the asbestos, places the PV installation and signs the certificates. Flie may help keep the data the certificates must contain but must not file applications, decide eligibility or claim a premium will be granted.","LR5 improvement 2026-12-15: created as the current-law successor of lk-5a15df81-77e4-4258-b70d-6a43778176b4, whose claims are the superseded 2022 wording; all values verified in the archived Energiebesluit version 1536374 and compared with version 1545977.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","LR5 improvement 2026-12-15 (final-review fix): added from the same version 1536374 the § 6 exclusion of customers in a target group with a finally approved energy policy agreement they have not signed or do not comply with, the § 5 cap at the invoice amount excluding VAT, the contents of the activation request (form, quote or order, invoices for at least 10 % of the cost; sector-protocol variant of the fifth paragraph, 3°) and the three-month notification of the PV installation after commissioning, with commissioning dated no earlier than the first removal invoice (§ 3). The other parts of § 5 concern the premiums of §§ 1, 2 and 4 and are not restated. All § 3 quotes, old and new, also occur unchanged in version 1545977 (from 1 January 2027); in that version §§ 5 and 6 name only § 3 ('Elke individuele premie, vermeld in paragraaf 3' and 'In afwijking van paragraaf 3'), with the same effect for this premium.","LR7 improvement 2026-12-24: the version from 1 January 2027 is now quoted next to the one ending on 31 December 2026, because § 3 continues; the title is shorter (its details are in the conditions and timing). Added: the definition of \"building\" that applies to § 3 (no building-bound heat-emission device) and the extension to closed and private networks in art. 6.4.1/6, § 4."],"relationships":[{"type":"SUPERSEDES","target":"lk-5a15df81-77e4-4258-b70d-6a43778176b4","evidenceIds":["e1","e2","e5","e7","e9"],"note":"States the operative Energiebesluit art. 6.4.1/5/2 § 3 that replaced the 2022 wording recorded in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Art. 6.4.1/5/2 (1 January 2026). An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version from 1 January 2027 shows no end date; later amendments not checked. The scheme limits itself through its own dates: activation requests until 31 December 2029 and payment requests until 31 December 2031."},"verifiedOn":"2026-12-24"}}
```

## lk-0b610e80-943b-4a63-99c8-f0cfd95cb4c8

- inputSha256: `059211095df15e70640742c18d322a5a9186152a086f7e17e12a0c138a5bdc35`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-3e94edd49a4a8fa500f0f6fc (context), flemish-vlarel-2010/p-bb6610a94e53cb2832426130 (cited), flemish-vlarel-2010/p-c76831eca22b2d101bb75219 (context), flemish-vlarel-2010/p-112460de9129c6bb3c5fad0f (context), flemish-vlarel-2010/p-de2d4314ea4e844ae97d4496 (cited), flemish-vlarel-2010/p-a4039eafd2c4dd2bc7214ccc (context), flemish-vlarel-2010/p-12ac68192c4242feb91982df (cited), flemish-vlarel-2010/p-f74e9e4c95cd430f64135d4a (cited), flemish-vlarel-2010/p-7fc6019a34d12a819c34a36c (context), flemish-vlarel-2010/p-32af783b4909785f1322ab00 (context), flemish-vlarel-2010/p-2bdcd3c7fe1ec29387601495 (cited), flemish-vlarel-2010/p-dd21ee0031dfe004fad89eaa (cited), flemish-vlarel-2010/p-70776ac28a89af87a215d368 (context), flemish-vlarel-2010/p-10feb13475555b3adcffdb45 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-c4e60d4d7f0c78b10430648c (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-0e8c2a379fa91ff41f199a3a (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-9c71cff23ff7ea37b50ee366 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-ffd13984297c0ee266b3748e (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-320a489a5918e8f01b126bcd (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-237647af439dc8d14a0e1e3d (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-2ff4013acf9f2da7caaf1394 (context), flemish-vlarel-2010/p-eeeb36bf7260f9a9679f5e85 (context), flemish-vlarel-2010/p-2c1c256e6620333a0ccd02fe (cited), flemish-vlarel-2010/p-9b5e68cee2f72f0f9e49c5c4 (context), flemish-vlarel-2010/p-6c68374504d9888f251e54f2 (cited), flemish-vlarel-2010/p-adf5222c998169ea3903e6c8 (cited), flemish-vlarel-2010/p-0783415fc995ea87fa41d188 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0b610e80-943b-4a63-99c8-f0cfd95cb4c8","kind":"reference","title":"VLAREL art. 56, § 1, art. 31, § 6, and art. 4, § 1, 43° (public lists of recognised persons): the competent division publishes on its website the recognition conditions, the requirements for filing an application, the procedure and the lists of recognised persons, but data of a recognised person can be left unpublished at the holder's request; titles found equivalent to a recognition are published in a list of equivalent titles; the competent division is, among others, the departmental recognitions division for noise and vibration experts and water and air laboratories, OVAM's waste and materials division for waste-material laboratories, and OVAM's soil management division for soil-remediation laboratories and soil remediation experts","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-bb6610a94e53cb2832426130","versionStart":"2013-05-03","quote":"De bevoegde afdeling publiceert op haar website de voorwaarden, de modaliteiten die moeten zijn vervuld bij de indiening van de erkenningsaanvraag, de procedure en de lijsten van de erkende personen."},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-bb6610a94e53cb2832426130","versionStart":"2013-05-03","quote":"Op vraag van de erkenninghouder kunnen gegevens van de erkende persoon niet gepubliceerd worden op de website van de bevoegde afdeling."},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-de2d4314ea4e844ae97d4496","versionStart":"2019-10-01","quote":"De titel die gelijkwaardig wordt bevonden aan een erkenning als vermeld in artikel 6, wordt opgenomen in de lijst van gelijkwaardige titels die wordt gepubliceerd op de website van de bevoegde afdeling."},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-f74e9e4c95cd430f64135d4a","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"a) voor de erkenning, vermeld in artikel 6, 1°, a) tot en met e), en g), 2°, d), 3°, 4°, a) en e), en 5°, a) en b): de afdeling van het departement, bevoegd voor erkenningen;"},{"id":"e5","sourceId":"flemish-vlarel-2010","passageId":"p-f74e9e4c95cd430f64135d4a","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"d) voor de erkenning, vermeld in artikel 6, 5°, e) : de afdeling, bevoegd voor afval- en materialenbeheer;"},{"id":"e6","sourceId":"flemish-vlarel-2010","passageId":"p-f74e9e4c95cd430f64135d4a","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"e) voor de erkenning, vermeld in artikel 6, 4°, g), 5°, f), en 6° : de afdeling, bevoegd voor bodembeheer;"},{"id":"e7","sourceId":"flemish-vlarel-2010","passageId":"p-12ac68192c4242feb91982df","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"31° afdeling, bevoegd voor bodembeheer : de afdeling Bodembeheer van de OVAM;"},{"id":"e8","sourceId":"flemish-vlarel-2010","passageId":"p-12ac68192c4242feb91982df","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"30° de afdeling, bevoegd voor afval- en materialenbeheer : de afdeling Afval- en Materialenbeheer van de OVAM;"},{"id":"e9","sourceId":"flemish-vlarel-2010","passageId":"p-dd21ee0031dfe004fad89eaa","versionStart":"2027-01-01","quote":"a) voor de erkenning, vermeld in artikel 6, 1°, a) tot en met e), en g), 2°, d), 4°, a) en e), en 5°, a) en b): de afdeling van het departement, bevoegd voor erkenningen;"},{"id":"e10","sourceId":"flemish-vlarel-2010","passageId":"p-dd21ee0031dfe004fad89eaa","versionStart":"2027-01-01","quote":"d) voor de erkenning, vermeld in artikel 6, 5°, e) : de afdeling, bevoegd voor afval- en materialenbeheer;"},{"id":"e11","sourceId":"flemish-vlarel-2010","passageId":"p-dd21ee0031dfe004fad89eaa","versionStart":"2027-01-01","quote":"e) voor de erkenning, vermeld in artikel 6, 4°, g), 5°, f), en 6° : de afdeling, bevoegd voor bodembeheer;"},{"id":"e12","sourceId":"flemish-vlarel-2010","passageId":"p-2bdcd3c7fe1ec29387601495","versionStart":"2027-01-01","quote":"30° de afdeling, bevoegd voor afval- en materialenbeheer : de afdeling Afval- en Materialenbeheer van de OVAM;\n31° afdeling, bevoegd voor bodembeheer : de afdeling Bodembeheer van de OVAM;"},{"id":"e13","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-0e8c2a379fa91ff41f199a3a","versionStart":"2027-01-01","quote":"wordt de zinsnede “2°, d), 3°, 4°, a) en e)” vervangen door de zinsnede “2°, d), 4°, a) en e)”."},{"id":"e14","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-9c71cff23ff7ea37b50ee366","versionStart":"2027-01-01","quote":"1° punt 3° wordt opgeheven;"},{"id":"e15","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-237647af439dc8d14a0e1e3d","versionStart":"2026-11-03","quote":"Artikel 51 tot en met 56, 58 tot en met 60 en 64 treden in werking op 1 januari 2027."},{"id":"e16","sourceId":"flemish-vlarel-2010","passageId":"p-2c1c256e6620333a0ccd02fe","versionStart":"2026-12-11","versionEnd":"2026-12-31","quote":"c) milieudeskundige in de discipline geluid en trillingen, vermeld in artikel 1.3.1.1, § 2, van titel II van het VLAREM"},{"id":"e17","sourceId":"flemish-vlarel-2010","passageId":"p-6c68374504d9888f251e54f2","versionStart":"2026-12-11","versionEnd":"2026-12-31","quote":"a) laboratorium in de discipline water"},{"id":"e18","sourceId":"flemish-vlarel-2010","passageId":"p-6c68374504d9888f251e54f2","versionStart":"2026-12-11","versionEnd":"2026-12-31","quote":"b) laboratorium in de discipline lucht"},{"id":"e19","sourceId":"flemish-vlarel-2010","passageId":"p-adf5222c998169ea3903e6c8","versionStart":"2026-12-11","versionEnd":"2026-12-31","quote":"e) laboratorium in de discipline afvalstoffen en andere materialen"},{"id":"e20","sourceId":"flemish-vlarel-2010","passageId":"p-adf5222c998169ea3903e6c8","versionStart":"2026-12-11","versionEnd":"2026-12-31","quote":"f) laboratorium in de discipline bodem, deeldomein bodemsanering"},{"id":"e21","sourceId":"flemish-vlarel-2010","passageId":"p-adf5222c998169ea3903e6c8","versionStart":"2026-12-11","versionEnd":"2026-12-31","quote":"6° bodemsaneringsdeskundigen : bodemsaneringsdeskundigen als vermeld in het Bodemdecreet, van type 1 of type 2 :"}],"actor":{"text":"The competent division for each recognition category (VLAREL art. 4, § 1, 43°): among others the departmental division competent for recognitions (noise and vibration experts, water and air laboratories), OVAM's waste and materials division (laboratories for waste and other materials) and OVAM's soil management division (soil-remediation laboratories and soil remediation experts).","evidenceIds":["e4","e5","e6","e7","e8","e9","e10","e11","e12","e16","e17","e18","e19","e20","e21"]},"action":{"text":"Publishes on its website the recognition conditions, the requirements for filing an application, the procedure and the lists of recognised persons, and the list of titles found equivalent to a recognition.","evidenceIds":["e1","e3"]},"exceptions":[{"text":"At the request of the holder of the recognition, data of the recognised person can be left unpublished on the website.","evidenceIds":["e2"]}],"timing":[{"text":"The allocation of the categories named here is the same in the art. 4 version until 31 December 2026 and in the version from 1 January 2027.","evidenceIds":["e4","e5","e6","e7","e8","e9","e10","e11","e12"]},{"text":"From 1 January 2027 art. 6, 3° (environmental coordinators and environmental verifiers) is repealed and art. 4, § 1, 43°, a) no longer names it, so VLAREL no longer has a competent division for that category.","evidenceIds":["e4","e9","e13","e14","e15"]}],"limitations":["Because a holder may opt out of publication, a name missing from the public list does not prove that a laboratory or expert is not recognised, and a listed name does not show which packages, disciplines or subdomains the recognition covers or that it is not suspended. A check of the list by the company is a manual step, not a validation by Flie. The website addresses were not recorded and not visited.","Art. 56, § 2 (general information on request), art. 56/1 (personal data processing for identification, supervision, fees and the published lists) and the list of registered samplers (art. 58/3, § 2, agricultural soil sampling) were read but not restated.","Part B reading (recognitions a construction company hires or meets rather than holds): the duty rests on the recognised laboratory or expert, not on the company that hires it. Flie may record the name, recognition number and report the company enters and show the company's own unvalidated entry, but must not mark a laboratory or expert as recognised, compliant or suitable on that basis.","Source: VLAREL (Flemish Government decree of 19 November 2010, Numac 2011035078), Codex Vlaanderen consolidated text archived on 9 December 2026 (SHA-256 a93b4ad3…8bb27f); each article heading gives the start (and, where shown, the end) date of the archived wording. The Belgian Official Gazette text was not compared.","The categories are quoted from the art. 6 version from 11 to 31 December 2026; they are still in the version from 1 January 2027. The other divisions and bodies named in art. 4, § 1, 43° (Flemish Energy and Climate Agency, Mestbank, VMM) were read and are not restated.","Whether the published lists keep showing former environmental coordinator recognitions after 31 December 2026 is not stated in the texts read.","LR7 improvement 2026-12-24: the art. 4 wording from 1 January 2027 is added as evidence, the art. 6 categories are quoted, the opt-out is worded as in the text ('kunnen ... niet gepubliceerd worden': data can be left unpublished), and the removal of the environmental coordinator category from 1 January 2027 is stated. The rule itself does not change.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, person, laboratory or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"UNKNOWN","note":"Arts. 56 and 31 are quoted from versions dated 3 May 2013 and 1 October 2019; whether the same wording applied earlier was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"Arts. 56 and 31 have no later version in the archived text, and the art. 4 version from 1 January 2027 keeps the quoted allocation."},"verifiedOn":"2026-12-24"}}
```

## lk-6e516e57-7e44-4d32-a986-3221bf767623

- inputSha256: `ab6640f4f7349280803c93c66c0cf282183740e6e3c368c072dc788f3959fa94`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-a2f55c5bc4aae5cbaf3e09c5 (context), flemish-vlarel-2010/p-4c0e5a6f5f41863bec3dea4a (cited), flemish-vlarel-2010/p-74af18caec36e0f8648a9ff1 (cited), flemish-vlarel-2010/p-90bb5697c77a526a3d608f02 (context), flemish-vlarel-2010/p-2c1c256e6620333a0ccd02fe (context), flemish-vlarel-2010/p-9b5e68cee2f72f0f9e49c5c4 (cited), flemish-vlarel-2010/p-6c68374504d9888f251e54f2 (context), flemish-vlarel-2010/p-838bfd55a70c736453870119 (context), flemish-vlarel-2010/p-703c7f8145ff1a2b35f861e6 (cited), flemish-vlarel-2010/p-5e66257c3c50671a5a39ea76 (context), flemish-vlarel-2010/p-40af349db8ce4902ccd16f5e (cited), flemish-vlarel-2010/p-92c93f871f810ae9ca235d5a (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-3016bfd2fa006a2eabd3c424 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-450c9af4a634cdc988605120 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-94e6a3a7c2f4cc3db956e103 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-320a489a5918e8f01b126bcd (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-237647af439dc8d14a0e1e3d (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-2ff4013acf9f2da7caaf1394 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-0e8c2a379fa91ff41f199a3a (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-9c71cff23ff7ea37b50ee366 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-ffd13984297c0ee266b3748e (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-3a03fceab1e064b7456bbe8b (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-f2816fb8b96d4590983c61b3 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-ae9c7e6c4331f20c3e1b730c (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-aa74449171bcb7b198ee4ed7 (context), flemish-vlarel-2010/p-15816095063903bab7f00bb9 (context), flemish-vlarel-2010/p-61589741969e7d047a5f0253 (cited), flemish-vlarel-2010/p-b5a98072ab1244c4ff762767 (cited), flemish-vlarel-2010/p-73173c2c41d52c6a8d576ae2 (context)

```json
{"schemaVersion":"1.2.0","kind":"deadline","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-1cc2f949-a294-424f-92f2-1da01744e317"],"authorityType":"LEGISLATION","quantities":[{"text":"Two consecutive calendar years.","evidenceIds":["e1"]}],"id":"lk-6e516e57-7e44-4d32-a986-3221bf767623","title":"VLAREL art. 55, § 2/1 (for environmental coordinators applicable until 31 December 2026): the recognition of an environmental coordinator lapses by law after two consecutive calendar years without the total hours of continuing training; from 1 January 2027 § 2/1 no longer covers coordinators, whose recognition category is repealed","evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-4c0e5a6f5f41863bec3dea4a","versionStart":"2025-01-01","versionEnd":"2026-12-31","quote":"De erkenning van een deskundige als vermeld in artikel 6, 1°, c), d), e) of g), of een milieucoördinator als vermeld in artikel 6, 3°, a), vervalt ook als hij gedurende twee opeenvolgende kalenderjaren het totale aantal te volgen uren van de bijscholing niet gevolgd heeft."},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-4c0e5a6f5f41863bec3dea4a","versionStart":"2025-01-01","versionEnd":"2026-12-31","quote":"In dat geval moet hij, voor de erkenning opnieuw kan worden verleend, het resterende aantal nog te volgen uren van de bijscholing volgen."},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-4c0e5a6f5f41863bec3dea4a","versionStart":"2025-01-01","versionEnd":"2026-12-31","quote":"Met behoud van de toepassing van hoofdstuk 9 en 13 van dit besluit zijn de bijzondere erkenningsvoorwaarden, vermeld in artikel 18, § 1, 2°, of § 2, 2°, niet van toepassing voor milieucoördinatoren die erkend zijn op basis van een aanvraag die is ingediend voor 1 januari 2016, en die opnieuw een erkenning willen verkrijgen nadat hun erkenning van rechtswege is vervallen."},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-4c0e5a6f5f41863bec3dea4a","versionStart":"2025-01-01","versionEnd":"2026-12-31","quote":"Met behoud van de toepassing van hoofdstuk 9 en 13 van dit besluit zijn de bijzondere erkenningsvoorwaarden, vermeld in artikel 18, § 1, 3°, of § 2, 3°, niet van toepassing voor milieucoördinatoren die erkend zijn op basis van een aanvraag die is ingediend voor 1 januari 2000, en die opnieuw een erkenning willen verkrijgen nadat hun erkenning van rechtswege is vervallen."},{"id":"e5","sourceId":"flemish-vlarel-2010","passageId":"p-74af18caec36e0f8648a9ff1","versionStart":"2025-01-01","versionEnd":"2026-12-31","quote":"§ 3. In afwijking van paragraaf 2, 2/1, 2/3 en 2/4, 1° vervalt de erkenning niet van rechtswege als de bevoegde afdeling beslist, op basis van de door de erkende persoon voor te leggen bewijzen, dat hij om redenen van overmacht niet in staat was de bijscholing te volgen of de proef af te leggen. Als de bevoegde afdeling tot die beslissing komt, zal ze de erkende persoon een nieuwe termijn opleggen waarbinnen die de bijscholing moet volgen of met gunstig gevolg de proef moet afleggen, opdat zijn erkenning niet van rechtswege zou vervallen."},{"id":"e6","sourceId":"flemish-vlarel-2010","passageId":"p-9b5e68cee2f72f0f9e49c5c4","versionStart":"2026-12-11","versionEnd":"2026-12-31","quote":"a) milieucoördinatoren als vermeld in artikel 4.1.9.1.2, § 2, 2°, d), van titel II van het VLAREM;"},{"id":"e7","sourceId":"flemish-vlarel-2010","passageId":"p-703c7f8145ff1a2b35f861e6","versionStart":"2025-01-01","versionEnd":"2026-12-31","quote":"ART. 55. (vanaf 2025-01-01 tot 2026-12-31)"},{"id":"e8","sourceId":"flemish-vlarel-2010","passageId":"p-40af349db8ce4902ccd16f5e","versionStart":"2027-01-01","quote":"§ 2/1. De erkenning van een deskundige als vermeld in artikel 6, 1°, c), d), e) of g), vervalt ook als hij gedurende twee opeenvolgende kalenderjaren het totale aantal te volgen uren van de bijscholing niet gevolgd heeft."},{"id":"e9","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-450c9af4a634cdc988605120","versionStart":"2027-01-01","quote":"1° in het eerste lid wordt de zinsnede “of een milieucoördinator als vermeld in artikel 6, 3°, a),” opgeheven;"},{"id":"e10","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-450c9af4a634cdc988605120","versionStart":"2027-01-01","quote":"2° het derde en het vierde lid worden opgeheven."},{"id":"e11","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-237647af439dc8d14a0e1e3d","versionStart":"2026-11-03","quote":"Artikel 51 tot en met 56, 58 tot en met 60 en 64 treden in werking op 1 januari 2027."},{"id":"e12","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-9c71cff23ff7ea37b50ee366","versionStart":"2027-01-01","quote":"1° punt 3° wordt opgeheven;"},{"id":"e13","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-f2816fb8b96d4590983c61b3","versionStart":"2026-11-03","quote":"In afwijking van het eerste lid kan een persoon die erkend werd als milieucoördinator door de Vlaamse minister op basis van een aanvraag die daarvoor is ingediend voor 1 januari 2027 of die voor 3 november 2026 als werknemer van de exploitant de taken van milieucoördinator uitoefende, als milieucoördinator worden aangesteld en aangesteld blijven voor het niveau, de inrichting, de activiteit of de milieutechnische eenheid waarvoor die voordien als milieucoördinator aangesteld was of kon worden aangesteld, alsook voor soortgelijke inrichtingen, activiteiten of milieutechnische eenheden."},{"id":"e14","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-ae9c7e6c4331f20c3e1b730c","versionStart":"2026-11-03","quote":"In afwijking van het eerste lid kan een persoon die erkend werd als milieucoördinator door de Vlaamse minister op basis van een aanvraag die daarvoor is ingediend voor 1 januari 2027 of die voor 3 november 2026 als werknemer van de exploitant de taken van milieucoördinator uitoefende, als milieucoördinator worden aangesteld en aangesteld blijven voor het niveau, de inrichting, de activiteit of de milieutechnische eenheid waarvoor die voordien als milieucoördinator aangesteld was of kon worden aangesteld, alsook voor soortgelijke inrichtingen, activiteiten of milieutechnische eenheden."},{"id":"e15","sourceId":"flemish-vlarel-2010","passageId":"p-61589741969e7d047a5f0253","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"2° de graad van master of een daarmee gelijkgeschakelde graad bezitten;"},{"id":"e16","sourceId":"flemish-vlarel-2010","passageId":"p-b5a98072ab1244c4ff762767","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"2° minstens de graad van bachelor of een daarmee gelijkgeschakelde graad bezitten;"},{"id":"e17","sourceId":"flemish-vlarel-2010","passageId":"p-61589741969e7d047a5f0253","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"3° in het bezit zijn van een getuigschrift van aanvullende vorming voor milieucoördinatoren van het eerste niveau of van het overgangsniveau"}],"actor":{"text":"An environmental coordinator recognised under VLAREL art. 6, 3°, a).","evidenceIds":["e1","e6"]},"action":{"text":"Loses the recognition by law if the total number of hours of continuing training was not followed during two consecutive calendar years.","evidenceIds":["e1"]},"conditions":[{"text":"Before the recognition can be granted again, the person must follow the remaining hours of continuing training.","evidenceIds":["e2"]},{"text":"A coordinator recognised on an application filed before 1 January 2016 who seeks a new recognition after the lapse need not meet the degree condition of art. 18, § 1, 2° or § 2, 2°. Chapters 9 and 13 continue to apply.","evidenceIds":["e3","e15","e16"]},{"text":"A coordinator recognised on an application filed before 1 January 2000 who seeks a new recognition after the lapse need not meet the condition of art. 18, § 1, 3° or § 2, 3° (certificate of supplementary training). Chapters 9 and 13 continue to apply.","evidenceIds":["e4","e17"]}],"exceptions":[{"text":"The recognition does not lapse if the competent division decides, on evidence that the person submits, that force majeure prevented the person from following the training or taking the test. The division then sets a new period for the training or the test.","evidenceIds":["e5"]}],"timing":[{"text":"The quoted version applies from 1 January 2025 to 31 December 2026.","evidenceIds":["e7"]},{"text":"On 1 January 2027 the environmental coordinator is removed from § 2/1, the paragraphs on a new recognition are repealed, and the recognition category of art. 6, 3° itself is repealed.","evidenceIds":["e8","e9","e10","e11","e12"]},{"text":"Under VLAREM II art. 4.1.9.2.2, §§ 2 and 3, a person recognised by the Flemish minister on an application filed before 1 January 2027 may, by derogation from the degree and experience conditions, be or stay appointed as environmental coordinator at the level and for the installations for which that was possible before, and for similar ones.","evidenceIds":["e13","e14"]}],"limitations":["Source: VLAREL (Flemish Government decree of 19 November 2010, Numac 2011035078), Codex Vlaanderen consolidated text archived on 9 December 2026 (SHA-256 a93b4ad3…8bb27f); each article heading gives the start (and, where shown, the end) date of the archived wording. The Belgian Official Gazette text was not compared.","The archived art. 55 version from 1 January 2027 still shows, after § 2/2, two paragraphs on a new recognition of environmental coordinators with the same text as the repealed third and fourth paragraphs of § 2/1. Art. 59 of the decree of 1 October 2026 repeals only the paragraphs of § 2/1. As art. 6, 3° and art. 18 have no content from that date, the effect of the remaining text is UNKNOWN.","Whether a recognition that lapsed under § 2/1 before 1 January 2027 still counts for the derogation in VLAREM II art. 4.1.9.2.2 is not stated in the texts read.","The duty of certain operators to appoint an environmental coordinator does not end: see the records on art. 3.2.1 of the decree of 5 April 1995 (lk-5dbc1ec9-6f6b-497f-b7ea-8115bc1e526b) and VLAREM II art. 4.1.9.2.1 (lk-3a982ea7-113f-4006-8d6f-d93051bd2e7a).","LR7 improvement 2026-12-24: split from lk-45727a71-5baa-4a00-9a5e-ca8aaf481f65, which joined environmental coordinators with experts for whom § 2/1 continues (see lk-11846edc-2e71-424b-937b-9bfd65e04f6f).","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, person, laboratory or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"legalValidity":{"applicationFrom":{"status":"UNKNOWN","note":"The oldest archived art. 55 version is dated from 1 January 2025; the earlier wording of § 2/1 was not checked."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e8","e9","e11"],"note":"Exclusive end: art. 59 of the decree of 1 October 2026, in force on 1 January 2027 under its art. 75."},"repeal":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e9","e11"],"note":"Repeal of the words on the environmental coordinator in § 2/1; the paragraph itself stays for the experts."},"transitional":[{"text":"A person recognised by the Flemish minister on an application filed before 1 January 2027 may be or stay appointed as environmental coordinator by derogation from the degree and experience conditions of VLAREM II art. 4.1.9.2.2, §§ 2 and 3.","evidenceIds":["e13","e14"]}],"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-45727a71-5baa-4a00-9a5e-ca8aaf481f65","evidenceIds":["e1","e9"],"note":"Successor for environmental coordinators, for whom the rule ends on 31 December 2026."}]}
```

## lk-ee1a482c-c1b6-4391-9932-d61462887b58

- inputSha256: `57e0aef64f298481f5a0c3b7e682df636d6843ccf1e713fe2d62974debd66e54`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-2c1c256e6620333a0ccd02fe (context), flemish-vlarel-2010/p-9b5e68cee2f72f0f9e49c5c4 (cited), flemish-vlarel-2010/p-6c68374504d9888f251e54f2 (context), flemish-vlarel-2010/p-e037c76115c398a01b18c8e1 (context), flemish-vlarel-2010/p-21e809de639142ac5015ab75 (cited), flemish-vlarel-2010/p-9d664c85229c7e0f3cec31bc (context), flemish-vlarel-2010/p-45e8a7f3f8ff9be486288012 (context), flemish-vlarel-2010/p-dc930ebbf9c2aa058e2e4f90 (cited), flemish-vlarel-2010/p-526068b0af03f07f67f4407e (cited), flemish-vlarel-2010/p-12ac68192c4242feb91982df (context), flemish-vlarel-2010/p-f74e9e4c95cd430f64135d4a (cited), flemish-vlarel-2010/p-7fc6019a34d12a819c34a36c (context), flemish-vlarel-2010/p-91228dfe74eae1f76ecdf5db (context), flemish-vlarel-2010/p-1c57a4c977ef2c4e79620047 (cited), flemish-vlarel-2010/p-51b97d46d0a78c39a0e3e32e (context), flemish-vlarel-2010/p-d62194cccf309d6badd7ce17 (context), flemish-vlarel-2010/p-90dca65d0595dbe20a64e255 (cited), flemish-vlarel-2010/p-8cf2fac7aba6445c6e654217 (context), flemish-vlarel-2010/p-5a6c960a6f4e6edeb1109b85 (context), flemish-vlarel-2010/p-e4bd613e027208511758215f (cited), flemish-vlarel-2010/p-4e9e00198ad5a2a7f8c7170b (cited), flemish-vlarel-2010/p-2bdcd3c7fe1ec29387601495 (context), flemish-vlarel-2010/p-dd21ee0031dfe004fad89eaa (cited), flemish-vlarel-2010/p-70776ac28a89af87a215d368 (context), flemish-vlarel-2010/p-3055dffbba9b9d5451d8814c (cited), flemish-vlarel-2010/p-f3fa961199e40ec881d162ff (cited), flemish-vlarel-2010/p-43c656f01510132aba3e3a4d (context), flemish-vlarel-2010/p-55aeb75fec277ebf43872f2b (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-a91363141e678620db90fb57 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-490876bbb803797d1105ec47 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-f42e30ce60c7f9c4057807f8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ee1a482c-c1b6-4391-9932-d61462887b58","kind":"obligation","title":"VLAREL arts. 6, 2°, d), 17 and 32, § 2, 4° (same wording for these points before and after 1 January 2027): the fuel-oil tank technician (stookolietechnicus), the technician of VLAREM II art. 6.5.6.3, is recognised by right as a natural person holding a certificate of competence for the inspection and maintenance of fuel-oil tanks issued by a recognised training centre after the training and a passed examination, with a passed refresher course if more than five years have gone by since that examination was passed; the recognition starts when its use is reported to the competent division, the department division for recognitions","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-9b5e68cee2f72f0f9e49c5c4","versionStart":"2026-12-11","versionEnd":"2026-12-31","quote":"d) stookolietechnicus : de erkende technicus als vermeld in artikel 6.5.6.3 van titel II van het VLAREM;"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-21e809de639142ac5015ab75","versionStart":"2022-11-26","quote":"1° een natuurlijke persoon zijn;"},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-21e809de639142ac5015ab75","versionStart":"2022-11-26","quote":"2° in het bezit zijn van een certificaat van bekwaamheid inzake de controle en het onderhoud van stookolietanks, dat uitgereikt is door een erkend opleidingscentrum als vermeld in artikel 6, 4°, e), nadat de persoon de opleiding gevolgd heeft en geslaagd is voor het bijhorende examen, vermeld in artikel 43/3, § 1."},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-21e809de639142ac5015ab75","versionStart":"2022-11-26","quote":"Als het certificaat van bekwaamheid ouder is dan vijf jaar na de datum van het slagen voor het examen, moet hij een bewijs voorleggen dat hij een bijscholing gevolgd heeft en geslaagd is voor het bijhorende examen"},{"id":"e5","sourceId":"flemish-vlarel-2010","passageId":"p-dc930ebbf9c2aa058e2e4f90","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"4° stookolietechnicus als vermeld in artikel 6, 2°, d) : de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 17;"},{"id":"e6","sourceId":"flemish-vlarel-2010","passageId":"p-f74e9e4c95cd430f64135d4a","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"a) voor de erkenning, vermeld in artikel 6, 1°, a) tot en met e), en g), 2°, d), 3°, 4°, a) en e), en 5°, a) en b): de afdeling van het departement, bevoegd voor erkenningen;"},{"id":"e7","sourceId":"flemish-vlarel-2010","passageId":"p-1c57a4c977ef2c4e79620047","versionStart":"2024-07-01","quote":"§3. de bevoegde afdeling kan een stookolietank die door een erkende stookolietechnicus gecontroleerd, onderhouden of buiten gebruik gesteld is als vermeld in afdeling 5.17.2, 5.17.3, 6.5.4 en 6.5.5 van titel II van het VLAREM, op ieder moment onderwerpen aan een controle door een keuringsinstelling die aangewezen is door de bevoegde afdeling."},{"id":"e8","sourceId":"flemish-vlarel-2010","passageId":"p-90dca65d0595dbe20a64e255","versionStart":"2027-01-01","quote":"d) stookolietechnicus : de erkende technicus als vermeld in artikel 6.5.6.3 van titel II van het VLAREM;"},{"id":"e9","sourceId":"flemish-vlarel-2010","passageId":"p-e4bd613e027208511758215f","versionStart":"2027-01-01","quote":"4° stookolietechnicus als vermeld in artikel 6, 2°, d) : de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 17;"},{"id":"e10","sourceId":"flemish-vlarel-2010","passageId":"p-dd21ee0031dfe004fad89eaa","versionStart":"2027-01-01","quote":"a) voor de erkenning, vermeld in artikel 6, 1°, a) tot en met e), en g), 2°, d), 4°, a) en e), en 5°, a) en b): de afdeling van het departement, bevoegd voor erkenningen;"},{"id":"e11","sourceId":"flemish-vlarel-2010","passageId":"p-526068b0af03f07f67f4407e","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"De erkenning, vermeld in het eerste lid, gaat in op de datum waarop het gebruik van de erkenning wordt gemeld aan dde bevoegde afdeling en de identificatiegegevens, vermeld in bijlage 19, die bij dit besluit is gevoegd, worden bezorgd aan de bevoegde afdeling."},{"id":"e12","sourceId":"flemish-vlarel-2010","passageId":"p-4e9e00198ad5a2a7f8c7170b","versionStart":"2027-01-01","quote":"De erkenning, vermeld in het eerste lid, gaat in op de datum waarop het gebruik van de erkenning wordt gemeld aan dde bevoegde afdeling en de identificatiegegevens, vermeld in bijlage 19, die bij dit besluit is gevoegd, worden bezorgd aan de bevoegde afdeling."},{"id":"e13","sourceId":"flemish-vlarel-2010","passageId":"p-3055dffbba9b9d5451d8814c","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"§ 3. De erkenning van rechtswege, vermeld in paragraaf 1 en 2, is niet van toepassing op personen die niet voldoen aan de algemene erkenningsvoorwaarden, vermeld in artikel 8."},{"id":"e14","sourceId":"flemish-vlarel-2010","passageId":"p-f3fa961199e40ec881d162ff","versionStart":"2027-01-01","quote":"§ 3. De erkenning van rechtswege, vermeld in paragraaf 1 en 2, is niet van toepassing op personen die niet voldoen aan de algemene erkenningsvoorwaarden, vermeld in artikel 8."},{"id":"e15","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-490876bbb803797d1105ec47","versionStart":"2013-05-03","quote":"De erkende stookolietechnicus is een natuurlijke persoon, erkend volgens het besluit van de Vlaamse Regering van 19 november 2010 tot vaststelling van het Vlaams reglement inzake erkenningen met betrekking tot het leefmilieu."},{"id":"e16","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-490876bbb803797d1105ec47","versionStart":"2013-05-03","quote":"Alleen de technici die krachtens de bepalingen van dit reglement zijn erkend, mogen de benaming « stookolietechnicus, in het bezit van het certificaat van bekwaamheid inzake de controle en het onderhoud van stookolietanks » voeren en de taken uitvoeren die door dit reglement aan hen worden toegewezen."}],"actor":{"text":"A person who wants to act as recognised fuel-oil tank technician (stookolietechnicus) under VLAREM II art. 6.5.6.3.","evidenceIds":["e1","e8","e15"]},"action":{"text":"Be a natural person with a certificate of competence for the inspection and maintenance of fuel-oil tanks, issued by a training centre recognised under art. 6, 4°, e) after the training was followed and the examination passed; the person is then recognised by right as stookolietechnicus. Only recognised technicians may use that name and carry out the tasks that VLAREM II assigns to them.","evidenceIds":["e2","e3","e5","e9","e16"]},"conditions":[{"text":"If the certificate is older than five years counted from the date on which the examination was passed, the person must also prove that a refresher course was followed and its examination passed.","evidenceIds":["e4"]},{"text":"The recognition starts on the date on which its use is reported to the competent division and the identification data of annex 19 are delivered to it.","evidenceIds":["e11","e12"]},{"text":"The competent division for this recognition is the department division competent for recognitions.","evidenceIds":["e6","e10"]},{"text":"A fuel-oil tank inspected, maintained or taken out of use by such a technician under VLAREM II sections 5.17.2, 5.17.3, 6.5.4 and 6.5.5 can at any time be subjected by the competent division to a check by an inspection body designated by that division.","evidenceIds":["e7"]}],"exceptions":[{"text":"Recognition by right does not apply to persons who do not meet the general recognition conditions of art. 8.","evidenceIds":["e13","e14"]}],"timing":[{"text":"The quoted points of arts. 4, 6 and 32 have the same wording in the versions until 31 December 2026 and from 1 January 2027 (only the list of categories in art. 4, § 1, 43°, a) loses the reference to art. 6, 3°).","evidenceIds":["e1","e5","e6","e8","e9","e10"]}],"limitations":["For Flie, a recognition number, certificate category or certificate date can only be stored as the company's own unvalidated data; Flie cannot confirm a recognition with the competent authority and must not present it as verified.","Source: VLAREL (Flemish Government decree of 19 November 2010, Numac 2011035078), Codex Vlaanderen consolidated text archived on 9 December 2026 (SHA-256 a93b4ad3…8bb27f); each article heading gives the start (and, where shown, the end) date of the archived wording. The Belgian Official Gazette text was not compared.","Which fuel-oil tanks must be checked by a recognised fuel-oil tank technician, and which by an environmental expert in the discipline of containers for gases or dangerous substances (art. 6, 1°, a)), is set by VLAREM II chapters 5.17 and 6.5. Only art. 6.5.6.3 was read for this record.","Art. 32, § 1 also gives recognition by right to holders of a title found equivalent under art. 31; that route is not restated. The general recognition conditions of art. 8 (no relevant environmental conviction in the last three years, no withdrawn recognition for the same subject in the last two years) are not restated in full.","LR7 improvement 2026-12-24: evidence now cites the art. 6 version from 11 December 2026 and the versions from 1 January 2027. The refresher condition is corrected (five years counted from the date the examination was passed), and the examination, the start of the recognition, the general conditions and VLAREM II art. 6.5.6.3 are added.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, person, laboratory or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"UNKNOWN","note":"Art. 17 is quoted from the version from 26 November 2022; whether the same rule applied earlier was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"Art. 17 has no later version in the archived text; the versions of arts. 6 and 32 from 1 January 2027 keep the quoted points."},"verifiedOn":"2026-12-24"}}
```

## lk-0bc81173-def5-421b-a095-a279504447f4

- inputSha256: `3741bdd356be038bbf5a2c0ba0c1767f877e07010678843687901dc6333436e3`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-bb9d5afd132f42d06c5b07af (context), flemish-vlarel-2010/p-06cb8a8db25aa51358e0f49c (cited), flemish-vlarel-2010/p-97f81b3139c4262e6cef0788 (context), flemish-vlarel-2010/p-02ef6a2b8a220e11af2219d0 (context), flemish-vlarel-2010/p-f7f08c3ed3758e785c6f3f9b (cited), flemish-vlarel-2010/p-16e9d3ca9cba3292df37f583 (cited), flemish-vlarel-2010/p-ee93d5869b05ba42c4aeac54 (context), flemish-vlarel-2010/p-7a638b41063392e22465d023 (context), flemish-vlarel-2010/p-396accb1a31fa2a2c575874f (cited), flemish-vlarel-2010/p-f8e0d81f68f9bcd790a21191 (context), flemish-vlarel-2010/p-5b1e53c1fb8f6c3a9f603c17 (context), flemish-vlarel-2010/p-bff4906aba0bcfe29f3f59ac (cited), flemish-vlarel-2010/p-ac782eee8cc7e6de59027777 (context), flemish-vlarel-2010/p-743f7c4bdc979e7b19b4cbf0 (context), flemish-vlarel-2010/p-671b168c3917a74eae75905a (cited), flemish-vlarel-2010/p-bf2368ed913f4ad41ded6ba7 (context), flemish-vlarel-2010/p-22dbcad7970e3eeb73072530 (context), flemish-vlarel-2010/p-895d00158733ce28b7a9a7f1 (cited), flemish-vlarel-2010/p-67247f086065dca14690e3ed (context), flemish-vlarel-2010/p-f2b5304d36a608f087734456 (cited), flemish-vlarel-2010/p-00d07ed4a213e557406e873b (cited), flemish-vlarel-2010/p-8fac6c71bf06a5331fd62132 (context), flemish-vlarel-2010/p-e71c015e562c06a16c163820 (context), flemish-vlarel-2010/p-10de66db6ee9b521f9c53c69 (context), flemish-vlarel-2010/p-45e8a7f3f8ff9be486288012 (cited), flemish-vlarel-2010/p-dc930ebbf9c2aa058e2e4f90 (context), flemish-vlarel-2010/p-d16b72d8cfff93a703dc59b9 (context), flemish-vlarel-2010/p-5a6c960a6f4e6edeb1109b85 (cited), flemish-vlarel-2010/p-e4bd613e027208511758215f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0bc81173-def5-421b-a095-a279504447f4","kind":"obligation","title":"VLAREL arts. 25/3, 8 and 29, § 4, with annex 16 (wording from 5 September 2016, 4 October 2014, 1 October 2019): to be recognised, a drilling company must have, for each operational drilling rig used for the requested discipline, a natural person in service with at least three years of practical experience in such work acquired within the five years before the application, or a certificate of the annex 16 general training (at least 16 hours of theory and 8 hours of practice) passed within those five years; the general conditions exclude applicants with a related environmental conviction in the past three years or a revoked recognition in the past two years; the recognition is granted for an indefinite term","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-06cb8a8db25aa51358e0f49c","versionStart":"2016-09-05","quote":"1° voor elk operationeel boortoestel voor het uitvoeren van de werken in het kader van de gewenste erkenning een natuurlijke persoon in dienst hebben die aan minstens een van de volgende voorwaarden voldoet :"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-06cb8a8db25aa51358e0f49c","versionStart":"2016-09-05","quote":"a) over minstens drie jaar praktische ervaring beschikken in het uitvoeren van werken in het kader van de gewenste erkenning, verworven binnen vijf jaar, voorafgaand aan de erkenningsaanvraag;"},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-06cb8a8db25aa51358e0f49c","versionStart":"2016-09-05","quote":"b) over een attest beschikken dat een algemene opleiding als vermeld in bijlage 16, die bij dit besluit is gevoegd, met gunstig gevolg werd gevolgd binnen vijf jaar, voorafgaand aan de erkenningsaanvraag."},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-f7f08c3ed3758e785c6f3f9b","versionStart":"2019-10-01","quote":"- 16 uur theoretisch onderricht en 8 uur praktisch onderricht voor de algemene opleiding;\n- 4 uur theoretisch onderricht en 4 uur praktisch onderricht voor een bijscholing."},{"id":"e5","sourceId":"flemish-vlarel-2010","passageId":"p-16e9d3ca9cba3292df37f583","versionStart":"2019-10-01","quote":"2° de verschillende boortechnieken;\n3° de bediening en werking van de machines;\n4° (hydro)geologie;\n5° geotechniek;"},{"id":"e6","sourceId":"flemish-vlarel-2010","passageId":"p-396accb1a31fa2a2c575874f","versionStart":"2014-10-04","quote":"1° de aanvrager van de erkenning en, in voorkomend geval, de natuurlijke personen waarvan de identiteit moet worden vermeld in de aanvraag, hebben in de periode van drie jaar die de erkenningsaanvraag voorafgaat, in een lidstaat van de Europese Economische Ruimte geen strafrechtelijke veroordeling opgelopen voor overtredingen van de milieuwetgeving die verband houden met het gebruik van de erkenning;"},{"id":"e7","sourceId":"flemish-vlarel-2010","passageId":"p-396accb1a31fa2a2c575874f","versionStart":"2014-10-04","quote":"2° in de periode van twee jaar die de erkenningsaanvraag voorafgaat, werd geen erkenning van de aanvrager met hetzelfde voorwerp opgeheven met toepassing van artikel 54, §1, 2°, wegens de schending van een of meer van de algemene of bijzondere gebruikseisen van de erkenning."},{"id":"e8","sourceId":"flemish-vlarel-2010","passageId":"p-bff4906aba0bcfe29f3f59ac","versionStart":"2019-10-01","quote":"§ 4. De erkenning wordt verleend voor onbepaalde termijn."},{"id":"e9","sourceId":"flemish-vlarel-2010","passageId":"p-671b168c3917a74eae75905a","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"- boorbedrijf\na) voor een eerste discipline | 500 euro\nb) per bijkomende discipline | 125 euro"},{"id":"e10","sourceId":"flemish-vlarel-2010","passageId":"p-06cb8a8db25aa51358e0f49c","versionStart":"2016-09-05","quote":"De hierna vermelde bijzondere erkenningsvoorwaarde geldt voor een boorbedrijf als vermeld in artikel 6, 7°, a) :"},{"id":"e11","sourceId":"flemish-vlarel-2010","passageId":"p-895d00158733ce28b7a9a7f1","versionStart":"2013-05-03","quote":"§ 1. De retributiebedragen, vermeld in bijlage 18, A, en 18, B, worden jaarlijks aangepast aan de schommelingen van de gezondheidsindex"},{"id":"e12","sourceId":"flemish-vlarel-2010","passageId":"p-00d07ed4a213e557406e873b","versionStart":"2027-01-01","quote":"- boorbedrijf\na) voor een eerste discipline | 500 euro\nb) per bijkomende discipline | 125 euro"},{"id":"e13","sourceId":"flemish-vlarel-2010","passageId":"p-f2b5304d36a608f087734456","versionStart":"2027-01-01","quote":"BIJLAGE 18. (vanaf 2027-01-01)"},{"id":"e14","sourceId":"flemish-vlarel-2010","passageId":"p-45e8a7f3f8ff9be486288012","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"§ 1. Personen die houder zijn van een titel die krachtens artikel 31 gelijkwaardig is bevonden aan een erkenning als vermeld in artikel 6, zijn voor die laatste erkenning van rechtswege erkend."},{"id":"e15","sourceId":"flemish-vlarel-2010","passageId":"p-5a6c960a6f4e6edeb1109b85","versionStart":"2027-01-01","quote":"§ 1. Personen die houder zijn van een titel die krachtens artikel 31 gelijkwaardig is bevonden aan een erkenning als vermeld in artikel 6, zijn voor die laatste erkenning van rechtswege erkend."},{"id":"e16","sourceId":"flemish-vlarel-2010","passageId":"p-f7f08c3ed3758e785c6f3f9b","versionStart":"2019-10-01","quote":"In de algemene opleiding komen, als dat relevant is, de volgende onderwerpen aan bod:"}],"actor":{"text":"A company applying for recognition as a drilling company (art. 6, 7°, a)).","evidenceIds":["e1","e10"]},"action":{"text":"Have in service, for each operational drilling rig for the requested discipline, a natural person with at least three years of practical experience in that work or an annex 16 general-training certificate.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The experience must have been acquired, or the training passed, within the five years before the application.","evidenceIds":["e2","e3"]},{"text":"General conditions (art. 8): no criminal conviction in an EEA state for environmental offences related to the use of the recognition in the three years before the application (applicant and, where applicable, the natural persons named in the application), and no recognition of the applicant with the same object revoked for breach of the use requirements in the two years before.","evidenceIds":["e6","e7"]},{"text":"Annex 16 training covers, where relevant, among other topics, drilling techniques, operation of machines, (hydro)geology and geotechnics.","evidenceIds":["e16","e5"]}],"exceptions":[{"text":"Holders of a title found equivalent under art. 31 to a recognition of art. 6 are recognised by right for that recognition (art. 32, § 1).","evidenceIds":["e14","e15"]}],"timing":[{"text":"The recognition is granted for an indefinite term (art. 29, § 4).","evidenceIds":["e8"]},{"text":"The version of annex 18 from 1 January 2027 keeps the same application-fee rows for a drilling company; the other provisions quoted have no end date.","evidenceIds":["e12","e13","e1","e6","e8","e4"]}],"quantities":[{"text":"Annex 16: general training at least 16 hours theory and 8 hours practice; refresher at least 4 hours theory and 4 hours practice.","evidenceIds":["e4"]},{"text":"Application fee: 500 euro for a first discipline and 125 euro per additional discipline, also from 1 January 2027. These are the annex 18, A, base amounts, adjusted every year to the health index (art. 54/2, § 1).","evidenceIds":["e9","e12","e11"]}],"limitations":["The general application procedure (art. 27 and following) and the decision time limits are not covered here.","Art. 29, § 4 sits in the article on the decision (wording from 1 October 2019); it is read here as applying to recognitions granted by decision, which include drilling companies; recognitions by right have no decision.","For Flie, a recognition number, certificate category or certificate date can only be stored as the company's own unvalidated data; Flie cannot confirm a recognition with the competent authority and must not present it as verified.","Archived Codex Vlaanderen consolidation of VLAREL (decree of the Flemish Government of 19 November 2010, source flemish-vlarel-2010, SHA-256 a93b4ad3…), plain text without version IDs; the article heading in the passage gives the start (and, where shown, end) date of the cited wording. The extraction files annex 18 in its version to 31 December 2026 under 'Art. 58/5' and in its version from 1 January 2027 under 'Art. 97'; the headings 'BIJLAGE 18' in the text show the annex and its dates. Later amendments and the authentic text in the Belgian Official Gazette were not checked.","The fee amounts are base amounts; the indexed amount for a given year follows the health-index formula of art. 54/2, § 1 (wording from 3 May 2013) and is not in the saved text.","The use requirements after recognition (art. 53/6) are not covered; from 1 January 2027 they include a GPS tracking duty (lk-cc9c7408-40f0-431c-a80c-49ac19bc691b).","LR7 improvement 2026-12-24: added the annex 18 version from 1 January 2027 as evidence for the unchanged fee rows, completed the quotation and the scope of the general conditions of art. 8, limited the annex 16 topics to 'where relevant', added recognition by right on an equivalent title, and removed notes on earlier reviews.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, worker or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-10-01","evidenceIds":["e8","e4"],"note":"Latest start date among the archived versions of the recognition provisions quoted (art. 29 and annex 16); art. 25/3 has had its wording since 5 September 2016 and art. 8 since 4 October 2014."},"applicationUntil":{"status":"OPEN_ENDED","note":"The versions quoted from 1 January 2027 and the other quoted versions have no end date in the archive."},"verifiedOn":"2026-12-24"}}
```

## lk-9ad43caf-ba81-43a6-a6f8-fce9bbafdb9e

- inputSha256: `1911ad4a73e414c8886996cf6a3ca4e2dd37a2388f47d0d5134a91f476f9e5e7`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-adf5222c998169ea3903e6c8 (context), flemish-vlarel-2010/p-0783415fc995ea87fa41d188 (cited), flemish-vlarel-2010/p-97f81b3139c4262e6cef0788 (context), flemish-vlarel-2010/p-44a5a9eaff3948a206206839 (cited), flemish-vlarel-2010/p-9ffc68ab9bf79a9f6f4888ac (context), flemish-vlarel-2010/p-c2027af0c9b7a886dbcdf122 (context), flemish-vlarel-2010/p-98d55ec38f3f2e31a3b01215 (cited), flemish-vlarel-2010/p-77599a0817932b03c4ed6fd3 (cited), flemish-vlarel-2010/p-0ca61ecdd7a34bcb013a44d1 (context), flemish-vlarel-2010/p-dc930ebbf9c2aa058e2e4f90 (context), flemish-vlarel-2010/p-526068b0af03f07f67f4407e (cited), flemish-vlarel-2010/p-3055dffbba9b9d5451d8814c (context), flemish-vlarel-2010/p-743f7c4bdc979e7b19b4cbf0 (context), flemish-vlarel-2010/p-671b168c3917a74eae75905a (cited), flemish-vlarel-2010/p-bf2368ed913f4ad41ded6ba7 (context), flemish-vlarel-2010/p-ae87c213ab2f86a7df251f40 (context), flemish-vlarel-2010/p-62eea6bc0b13542b0a4da616 (cited), flemish-vlarel-2010/p-a3e801ce585fea113235c833 (context), flemish-vlarel-2010/p-e4bd613e027208511758215f (context), flemish-vlarel-2010/p-4e9e00198ad5a2a7f8c7170b (cited), flemish-vlarel-2010/p-f3fa961199e40ec881d162ff (cited), flemish-vlarel-2010/p-f2b5304d36a608f087734456 (cited), flemish-vlarel-2010/p-00d07ed4a213e557406e873b (cited), flemish-vlarel-2010/p-8fac6c71bf06a5331fd62132 (context), flemish-vlarel-2010/p-30236fb6339ef5136e027471 (context), flemish-vlarel-2010/p-8b948536eb53fd474ec2bf38 (cited), flemish-vlarel-2010/p-10de66db6ee9b521f9c53c69 (context), flemish-vlarel-2010/p-be955aa247af83cbcbecd211 (context), flemish-vlarel-2010/p-48bf8829778c501dfdc24ae2 (cited), flemish-vlarel-2010/p-d16b72d8cfff93a703dc59b9 (context), flemish-vlarel-2010/p-7a638b41063392e22465d023 (context), flemish-vlarel-2010/p-396accb1a31fa2a2c575874f (cited), flemish-vlarel-2010/p-f8e0d81f68f9bcd790a21191 (context), flemish-vlarel-2010/p-22dbcad7970e3eeb73072530 (context), flemish-vlarel-2010/p-895d00158733ce28b7a9a7f1 (cited), flemish-vlarel-2010/p-67247f086065dca14690e3ed (context), flemish-vlarel-2010/p-e71c015e562c06a16c163820 (context), flemish-vlarel-2010/p-55aeb75fec277ebf43872f2b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9ad43caf-ba81-43a6-a6f8-fce9bbafdb9e","kind":"obligation","title":"VLAREL arts. 6, 7°, c), 25/5 and 53/8 (arts. 25/5 and 53/8: wording from 5 September 2016; art. 6, 7°, c) unchanged from 1 January 2027): a fire-protection equipment company employs at least one recognised fire-protection technician and enough of them for its expected activity and proves that instruments and procedures are available; once recognised it has recognition-bound work on stationary fire-protection equipment with fluorinated gases or ozone-depleting substances done only by recognised technicians, gives the owner or manager copies of the registrations, keeps them per operator and equipment together with purchased and disposed gas quantities for at least five years, and informs its staff about new technologies and legislation","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-156e4988-c82a-4661-955d-4c6d0841d0a4","REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-0783415fc995ea87fa41d188","versionStart":"2026-12-11","versionEnd":"2026-12-31","quote":"c) bedrijf voor brandbeveiligingsapparatuur als vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-44a5a9eaff3948a206206839","versionStart":"2016-09-05","quote":"1° minstens één erkende technicus voor brandbeveiligingsapparatuur als vermeld in artikel 32, § 2, eerste lid, 8°, in dienst hebben;\n2° voldoende erkende technici voor brandbeveiligingsapparatuur als vermeld in artikel 32, § 2, eerste lid, 8°, in dienst hebben om het verwachte activiteitenvolume te halen;"},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-44a5a9eaff3948a206206839","versionStart":"2016-09-05","quote":"3° het bewijs leveren dat de nodige instrumenten en procedures beschikbaar zijn voor de erkende technicus voor brandbeveiligingsapparatuur, vermeld in artikel 32, § 2, eerste lid, 8°."},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-98d55ec38f3f2e31a3b01215","versionStart":"2016-09-05","quote":"1° zorgt ervoor dat de erkenningsplichtige werkzaamheden aan stationaire brandbeveiligingsapparatuur met gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen uitgevoerd worden door personeel dat beschikt over een erkenning als technicus voor brandbeveiligingsapparatuur als vermeld in artikel 32, § 2, eerste lid, 8° ;"},{"id":"e5","sourceId":"flemish-vlarel-2010","passageId":"p-77599a0817932b03c4ed6fd3","versionStart":"2016-09-05","quote":"3° houdt de volgende zaken ten minste vijf jaar bij :\na) per exploitant en per brandbeveiligingsapparatuur : de registraties, vermeld in punt 2° ;\nb) de hoeveelheid gefluoreerde broeikasgassen die werden aangekocht met vermelding van de datum van aankoop en de naam van de leverancier;\nc) de hoeveelheid gefluoreerde broeikasgassen en ozonlaagafbrekende stoffen die werden afgevoerd met vermelding van de datum van afvoer, de naam van de vervoerder en de bestemming van die blusmiddelen;"},{"id":"e6","sourceId":"flemish-vlarel-2010","passageId":"p-77599a0817932b03c4ed6fd3","versionStart":"2016-09-05","quote":"8° licht het betrokken personeel in over nieuwe technologieën en nieuwe relevante milieuwetgeving met betrekking tot brandbeveiligingsapparatuur;"},{"id":"e7","sourceId":"flemish-vlarel-2010","passageId":"p-526068b0af03f07f67f4407e","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"13° bedrijf voor brandbeveiligingsapparatuur als vermeld in artikel 6, 7°, c) : de bedrijven die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 8 van verordening nr. 304/2008 een geldig certificaat hebben behaald;"},{"id":"e8","sourceId":"flemish-vlarel-2010","passageId":"p-671b168c3917a74eae75905a","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"- bedrijf voor brandbeveiligingsapparatuur | 500 euro"},{"id":"e9","sourceId":"flemish-vlarel-2010","passageId":"p-98d55ec38f3f2e31a3b01215","versionStart":"2016-09-05","quote":"2° bezorgt een afschrift van de volgende registraties aan de eigenaar of beheerder van de brandbeveiligingsapparatuur die gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevat :"},{"id":"e10","sourceId":"flemish-vlarel-2010","passageId":"p-62eea6bc0b13542b0a4da616","versionStart":"2027-01-01","quote":"c) bedrijf voor brandbeveiligingsapparatuur als vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;"},{"id":"e11","sourceId":"flemish-vlarel-2010","passageId":"p-4e9e00198ad5a2a7f8c7170b","versionStart":"2027-01-01","quote":"13° bedrijf voor brandbeveiligingsapparatuur als vermeld in artikel 6, 7°, c) : de bedrijven die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 8 van verordening nr. 304/2008 een geldig certificaat hebben behaald;"},{"id":"e12","sourceId":"flemish-vlarel-2010","passageId":"p-00d07ed4a213e557406e873b","versionStart":"2027-01-01","quote":"- bedrijf voor brandbeveiligingsapparatuur | 500 euro"},{"id":"e13","sourceId":"flemish-vlarel-2010","passageId":"p-526068b0af03f07f67f4407e","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"De erkenning, vermeld in het eerste lid, gaat in op de datum waarop het gebruik van de erkenning wordt gemeld aan dde bevoegde afdeling en de identificatiegegevens, vermeld in bijlage 19, die bij dit besluit is gevoegd, worden bezorgd aan de bevoegde afdeling. De persoon of het bedrijf, vermeld in het eerste lid, 7°, b), 8°, b), 9°, b), 10°, b), 11°, b), 12°, b), en 13°, beschikt over een vertaling van zijn certificaat naar het Nederlands, Frans, Duits of Engels als het certificaat in een andere taal dan in een van die talen werd afgegeven, en legt zijn certificaat en, in voorkomend geval, de vertaling ervan voor aan de bevoegde afdeling, bij de melding van het gebruik van de erkenning."},{"id":"e14","sourceId":"flemish-vlarel-2010","passageId":"p-4e9e00198ad5a2a7f8c7170b","versionStart":"2027-01-01","quote":"De erkenning, vermeld in het eerste lid, gaat in op de datum waarop het gebruik van de erkenning wordt gemeld aan dde bevoegde afdeling en de identificatiegegevens, vermeld in bijlage 19, die bij dit besluit is gevoegd, worden bezorgd aan de bevoegde afdeling. De persoon of het bedrijf, vermeld in het eerste lid, 7°, b), 8°, b), 9°, b), 10°, b), 11°, b), 12°, b), en 13°, beschikt over een vertaling van zijn certificaat naar het Nederlands, Frans, Duits of Engels als het certificaat in een andere taal dan in een van die talen werd afgegeven, en legt zijn certificaat en, in voorkomend geval, de vertaling ervan voor aan de bevoegde afdeling, bij de melding van het gebruik van de erkenning."},{"id":"e15","sourceId":"flemish-vlarel-2010","passageId":"p-8b948536eb53fd474ec2bf38","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"§ 6. Voor de aanvraag tot erkenning als vermeld in artikel 6, 1°, a) tot en met e) en g), 3°, a), 4°, a) tot en met f) en h) tot en met l), 5°, a) tot en met d), en 7°, a) en c), geeft de bevoegde afdeling een gemotiveerd eindadvies en maakt ze een voorstel van beslissing."},{"id":"e16","sourceId":"flemish-vlarel-2010","passageId":"p-48bf8829778c501dfdc24ae2","versionStart":"2027-01-01","quote":"§ 6. Voor de aanvraag tot erkenning als vermeld in artikel 6, 1°, a) tot en met e) en g), 4°, a) tot en met f) en h) tot en met l), 5°, a) tot en met d), en 7°, a) en c), geeft de bevoegde afdeling een gemotiveerd eindadvies en maakt ze een voorstel van beslissing."},{"id":"e17","sourceId":"flemish-vlarel-2010","passageId":"p-396accb1a31fa2a2c575874f","versionStart":"2014-10-04","quote":"De volgende algemene erkenningsvoorwaarden gelden voor alle erkenningen, vermeld in artikel 6:\n1° de aanvrager van de erkenning en, in voorkomend geval, de natuurlijke personen waarvan de identiteit moet worden vermeld in de aanvraag, hebben in de periode van drie jaar die de erkenningsaanvraag voorafgaat, in een lidstaat van de Europese Economische Ruimte geen strafrechtelijke veroordeling opgelopen voor overtredingen van de milieuwetgeving die verband houden met het gebruik van de erkenning;\n2° in de periode van twee jaar die de erkenningsaanvraag voorafgaat, werd geen erkenning van de aanvrager met hetzelfde voorwerp opgeheven met toepassing van artikel 54, §1, 2°, wegens de schending van een of meer van de algemene of bijzondere gebruikseisen van de erkenning."},{"id":"e18","sourceId":"flemish-vlarel-2010","passageId":"p-895d00158733ce28b7a9a7f1","versionStart":"2013-05-03","quote":"§ 1. De retributiebedragen, vermeld in bijlage 18, A, en 18, B, worden jaarlijks aangepast aan de schommelingen van de gezondheidsindex"},{"id":"e19","sourceId":"flemish-vlarel-2010","passageId":"p-77599a0817932b03c4ed6fd3","versionStart":"2016-09-05","quote":"4° toont op verzoek het materiaal dat gebruikt wordt bij de uitvoering van de werkzaamheden met betrekking tot de erkenning;\n5° zorgt ervoor dat de technicus voor brandbeveiligingsapparatuur gedurende de erkenningsplichtige werkzaamheden aan brandbeveiligingsapparatuur over de nodige apparatuur, instrumenten en materialen beschikt;\n6° doet al het mogelijke om lekkage van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen te voorkomen of tot een minimum te beperken;\n7° doet al het nodige voor de recycling, regeneratie of vernietiging van gefluoreerde broeikasgassen als een cilinder met dat broeikasgas verwijderd moet worden;"},{"id":"e20","sourceId":"flemish-vlarel-2010","passageId":"p-f2b5304d36a608f087734456","versionStart":"2027-01-01","quote":"BIJLAGE 18. (vanaf 2027-01-01)"},{"id":"e21","sourceId":"flemish-vlarel-2010","passageId":"p-f3fa961199e40ec881d162ff","versionStart":"2027-01-01","quote":"§ 3. De erkenning van rechtswege, vermeld in paragraaf 1 en 2, is niet van toepassing op personen die niet voldoen aan de algemene erkenningsvoorwaarden, vermeld in artikel 8."}],"actor":{"text":"A fire-protection equipment company of art. 6, 7°, c): a company that works on stationary fire-protection equipment with fluorinated greenhouse gases or ozone-depleting substances.","evidenceIds":["e1","e10","e4"]},"action":{"text":"To be recognised: employ at least one and enough recognised fire-protection technicians and prove that the needed instruments and procedures are available. Once recognised: have recognition-bound work done only by recognised technicians, give the owner or manager of the equipment a copy of the prescribed registrations and keep the prescribed records, inform its staff about new technologies and relevant new environmental legislation, show its working equipment on request, see that its technicians have the necessary equipment during the work, do everything possible to prevent or limit leaks, and see to the recycling, regeneration or destruction of the gas when a cylinder has to be removed.","evidenceIds":["e2","e3","e4","e9","e5","e6","e19"]},"conditions":[{"text":"A company that holds a valid certificate obtained in another Belgian region or an EEA state under art. 8 of Regulation 304/2008 is recognised by right (art. 32, § 2, 13°), from the date on which it notifies the use of the recognition and supplies the annex 19 identification data; it submits the certificate and, if the certificate is not in Dutch, French, German or English, a translation into one of them.","evidenceIds":["e7","e11","e13","e14"]},{"text":"Any other company applies for the recognition and gets a decision: art. 28, § 6 lists the application for a recognition of art. 6, 7°, c).","evidenceIds":["e15","e16"]},{"text":"General conditions (art. 8): in the three years before the application, no criminal conviction in an EEA state for environmental offences related to the use of the recognition (applicant and natural persons named in the application); in the two years before, no recognition of the applicant with the same object revoked for breach of the use requirements. The recognition by right does not apply to those who do not meet them (art. 32, § 3).","evidenceIds":["e17","e21"]}],"timing":[{"text":"Records kept at least five years: the registrations per operator and per equipment, the purchased quantities of fluorinated greenhouse gases with date and supplier, and the disposed quantities of fluorinated greenhouse gases and ozone-depleting substances with date, carrier and destination.","evidenceIds":["e5"]},{"text":"Arts. 25/5 and 53/8 have had this wording since 5 September 2016 and have no end date. The new versions of arts. 6, 28 and 32 and of annex 18 from 1 January 2027 leave the provisions on the fire-protection company unchanged.","evidenceIds":["e2","e4","e10","e11","e12","e14","e16","e20"]}],"quantities":[{"text":"Application fee: 500 euro as base amount (annex 18, A), adjusted every year to the health index (art. 54/2, § 1); the same base amount from 1 January 2027.","evidenceIds":["e8","e12","e18","e20"]}],"limitations":["Art. 25/5 has no inspection-body step, unlike the refrigeration company (art. 25/4, 4°).","Fire-protection equipment without fluorinated gases or ozone-depleting substances is outside these VLAREL duties as far as read. VLAREM II arts. 4.4.8.1 and 6.8.2.1, to which art. 6, 7°, c) refers, were not read here.","The text refers to Regulations 304/2008 and 517/2014 as written in the decree; whether they still apply at EU level, or have been replaced, was not checked here.","The indexed fee for a given year is not in the saved text. The yearly supervision fee is in lk-c3a006e8-ae94-428e-9469-85c41e2e846c.","Archived Codex Vlaanderen consolidation of VLAREL (decree of the Flemish Government of 19 November 2010, source flemish-vlarel-2010, SHA-256 a93b4ad3…), plain text without version IDs; the article heading in the passage gives the start (and, where shown, end) date of the cited wording. The extraction files annex 18 in its version to 31 December 2026 under 'Art. 58/5' and in its version from 1 January 2027 under 'Art. 97'; the headings 'BIJLAGE 18' in the text show the annex and its dates. Later amendments and the authentic text in the Belgian Official Gazette were not checked.","Re-cited on 11 December 2026: e1 from the art. 6 version from 11 to 31 December 2026, and e5 extended with art. 53/8, 3°, c).","LR7 improvement 2026-12-24: added the versions from 1 January 2027 as evidence (the provisions on this company are unchanged); settled from art. 28, § 6 that a company without a certificate from elsewhere is recognised by decision; added the general conditions, the remaining duties of art. 53/8, 4° to 7°, and the certificate and translation to be submitted; stated the fee as an indexed base amount; and limited the purchase records to fluorinated greenhouse gases.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, worker or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-09-05","evidenceIds":["e2","e4"],"note":"Start of the archived version of arts. 25/5 and 53/8 that is quoted; an earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The versions quoted from 1 January 2027 and the other quoted versions have no end date in the archive."},"verifiedOn":"2026-12-24"}}
```

## lk-00f1ceb3-848c-42d5-8ac9-3ca5a18ee94f

- inputSha256: `6262908c8af074d2af538b72483d4fb49e848c1920e5f36a8038deca7f9f8552`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-2c1c256e6620333a0ccd02fe (context), flemish-vlarel-2010/p-9b5e68cee2f72f0f9e49c5c4 (cited), flemish-vlarel-2010/p-6c68374504d9888f251e54f2 (context), flemish-vlarel-2010/p-e9fe6adf8511efc897f52738 (context), flemish-vlarel-2010/p-68ecd8b3f86c39cf703d3649 (cited), flemish-vlarel-2010/p-a24c2252bf52bf39e24ac122 (context), flemish-vlarel-2010/p-45e8a7f3f8ff9be486288012 (context), flemish-vlarel-2010/p-dc930ebbf9c2aa058e2e4f90 (cited), flemish-vlarel-2010/p-526068b0af03f07f67f4407e (cited), flemish-vlarel-2010/p-0a232e8b40c2c14e9d3dc819 (context), flemish-vlarel-2010/p-4928544dceeba0615a6167bf (cited), flemish-vlarel-2010/p-966d1b0d196c38925b00da98 (context), flemish-vlarel-2010/p-02ef6a2b8a220e11af2219d0 (context), flemish-vlarel-2010/p-f7f08c3ed3758e785c6f3f9b (cited), flemish-vlarel-2010/p-16e9d3ca9cba3292df37f583 (context), flemish-vlarel-2010/p-743f7c4bdc979e7b19b4cbf0 (context), flemish-vlarel-2010/p-671b168c3917a74eae75905a (cited), flemish-vlarel-2010/p-bf2368ed913f4ad41ded6ba7 (context), flemish-vlarel-2010/p-25a282975625d7921b7f5234 (context), flemish-vlarel-2010/p-6a50d54d2fddfcefb4c8a905 (cited), flemish-vlarel-2010/p-1ffdbd49b3cf6a7806733f38 (context), flemish-vlarel-2010/p-22dbcad7970e3eeb73072530 (context), flemish-vlarel-2010/p-895d00158733ce28b7a9a7f1 (cited), flemish-vlarel-2010/p-67247f086065dca14690e3ed (context), flemish-vlarel-2010/p-3055dffbba9b9d5451d8814c (cited), flemish-vlarel-2010/p-43c656f01510132aba3e3a4d (context), flemish-vlarel-2010/p-75218895d2230b033e383519 (cited), flemish-vlarel-2010/p-0cafff3531c292a2941c89a9 (context), flemish-vlarel-2010/p-d62194cccf309d6badd7ce17 (context), flemish-vlarel-2010/p-90dca65d0595dbe20a64e255 (cited), flemish-vlarel-2010/p-8cf2fac7aba6445c6e654217 (context), flemish-vlarel-2010/p-5a6c960a6f4e6edeb1109b85 (context), flemish-vlarel-2010/p-e4bd613e027208511758215f (cited), flemish-vlarel-2010/p-4e9e00198ad5a2a7f8c7170b (cited), flemish-vlarel-2010/p-f3fa961199e40ec881d162ff (cited), flemish-vlarel-2010/p-55aeb75fec277ebf43872f2b (context), flemish-vlarel-2010/p-f2b5304d36a608f087734456 (cited), flemish-vlarel-2010/p-00d07ed4a213e557406e873b (cited), flemish-vlarel-2010/p-8fac6c71bf06a5331fd62132 (context), flemish-vlarel-2010/p-05ca564b477692740f383bdc (context), flemish-vlarel-2010/p-299cc69857e00108a6372012 (cited), flemish-vlarel-2010/p-8b8dd39db440c2b699a22c88 (context), flemish-vlarel-2010/p-e71c015e562c06a16c163820 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-00f1ceb3-848c-42d5-8ac9-3ca5a18ee94f","kind":"obligation","title":"VLAREL arts. 6, 1°, f), 13/1, 32, § 2, 6°, 39/1, 6° and last paragraph, and annex 13 (arts. 13/1 and 39/1 and annex 13: wording from 1 January 2026; arts. 6 and 32 unchanged on this point from 1 January 2027): an airco-energy expert (airco-energiedeskundige), the expert who inspects air-conditioning systems or combined air-conditioning and ventilation systems with a rated output above 70 kW under VLAREM II art. 5.16.3.3, § 3, is recognised by right as a natural person who meets at least one annex 13 qualification (for example an F-gas certificate of category I or II, a listed engineering or bachelor degree, a refrigeration or 'installer of air-conditioning and heat pumps' certificate, or three years of proven experience) and holds the inspection certificate of competence from a recognised training centre, with a refresher and exam once the certificate is older than five years (art. 13/1, 3°: after the exam date; art. 39/1, last paragraph: after the issue date on the certificate) before the recognition by right may be used, and a refresher with exam every five years thereafter (art. 39/1, 6°)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-4819b631-7f3c-4896-8dbc-69b6f477665c","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-9b5e68cee2f72f0f9e49c5c4","versionStart":"2026-12-11","versionEnd":"2026-12-31","quote":"f) airco-energiedeskundige: deskundige voor het uitvoeren van keuringen aan airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW als vermeld in artikel 5.16.3.3, § 3, eerste lid, 4°, van titel II van het VLAREM;"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-68ecd8b3f86c39cf703d3649","versionStart":"2026-01-01","quote":"1° een natuurlijke persoon zijn;\n2° voldoen aan minstens een van de voorwaarden, vermeld in bijlage 13, die bij dit besluit is gevoegd;"},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-68ecd8b3f86c39cf703d3649","versionStart":"2026-01-01","quote":"3° in het bezit zijn van het certificaat van bekwaamheid inzake de keuring van airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW, dat uitgereikt is door een erkend opleidingscentrum als vermeld in artikel 6, 4°, f), nadat de persoon de opleiding gevolgd heeft en geslaagd is voor het bijhorende examen, vermeld in artikel 43/4, § 1."},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-68ecd8b3f86c39cf703d3649","versionStart":"2026-01-01","quote":"Als het certificaat van bekwaamheid ouder is dan vijf jaar na de datum van het slagen voor het examen, moet hij een bewijs voorleggen dat hij een bijscholing gevolgd heeft en geslaagd is voor het bijhorende examen"},{"id":"e5","sourceId":"flemish-vlarel-2010","passageId":"p-dc930ebbf9c2aa058e2e4f90","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"6° airco-energiedeskundige als vermeld in artikel 6, 1°, f) : de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 13/1."},{"id":"e6","sourceId":"flemish-vlarel-2010","passageId":"p-4928544dceeba0615a6167bf","versionStart":"2026-01-01","quote":"1° een certificaat van categorie I of II als vermeld in artikel 3, lid 2, van verordening nr. 2015/2067 behaald hebben;"},{"id":"e7","sourceId":"flemish-vlarel-2010","passageId":"p-4928544dceeba0615a6167bf","versionStart":"2026-01-01","quote":"b) een getuigschrift van installateur airco- en warmtepompen;"},{"id":"e8","sourceId":"flemish-vlarel-2010","passageId":"p-4928544dceeba0615a6167bf","versionStart":"2026-01-01","quote":"7° minstens drie jaar aantoonbare ervaring hebben in onderhoud en af regelaspecten van airconditioningsystemen met een nominaal koelvermogen van meer dan 70 kW."},{"id":"e9","sourceId":"flemish-vlarel-2010","passageId":"p-f7f08c3ed3758e785c6f3f9b","versionStart":"2019-10-01","quote":"2° De bijscholing met het bijhorende examen van een airco-energiedeskundige als vermeld in artikel 6, 1°, f), bestaat uit minstens 6 uren."},{"id":"e10","sourceId":"flemish-vlarel-2010","passageId":"p-671b168c3917a74eae75905a","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"- airco-energiedeskundige | 25 euro"},{"id":"e11","sourceId":"flemish-vlarel-2010","passageId":"p-6a50d54d2fddfcefb4c8a905","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"1° in geval van personen die van rechtswege erkend zijn conform artikel 32, § 2, eerste lid, 1° tot en met 10°, 12°, b), 13° en 15°, of van personen die met toepassing van artikel 32, § 1, op basis van een gelijkwaardige titel van rechtswege erkend zijn als technicus als vermeld in artikel 6, 2° : jaarlijks, te beginnen vanaf het jaar nadat het erkenningsbewijs verkregen is, uiterlijk op 31 mei van het betreffende jaar;"},{"id":"e12","sourceId":"flemish-vlarel-2010","passageId":"p-895d00158733ce28b7a9a7f1","versionStart":"2013-05-03","quote":"§ 1. De retributiebedragen, vermeld in bijlage 18, A, en 18, B, worden jaarlijks aangepast aan de schommelingen van de gezondheidsindex"},{"id":"e13","sourceId":"flemish-vlarel-2010","passageId":"p-526068b0af03f07f67f4407e","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"De erkenning, vermeld in het eerste lid, gaat in op de datum waarop het gebruik van de erkenning wordt gemeld aan dde bevoegde afdeling en de identificatiegegevens, vermeld in bijlage 19, die bij dit besluit is gevoegd, worden bezorgd aan de bevoegde afdeling."},{"id":"e14","sourceId":"flemish-vlarel-2010","passageId":"p-3055dffbba9b9d5451d8814c","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"§ 3. De erkenning van rechtswege, vermeld in paragraaf 1 en 2, is niet van toepassing op personen die niet voldoen aan de algemene erkenningsvoorwaarden, vermeld in artikel 8."},{"id":"e15","sourceId":"flemish-vlarel-2010","passageId":"p-75218895d2230b033e383519","versionStart":"2026-01-01","quote":"6° volgt vijfjaarlijks de bijscholing en slaagt voor het bijhorende examen, vermeld in artikel 43/4, 2°, in een erkend opleidingscentrum als vermeld in artikel 6, 4°, f)."},{"id":"e16","sourceId":"flemish-vlarel-2010","passageId":"p-75218895d2230b033e383519","versionStart":"2026-01-01","quote":"Als het certificaat van bekwaamheid inzake de keuring van airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW, vermeld in artikel 13/1, 3°, ouder is dan vijf jaar na de afgiftedatum, vermeld op het certificaat, moet de airco-energiedeskundige de bijscholing gevolgd hebben en voor het bijhorende examen geslaagd zijn, vermeld in het eerste lid, van dit artikel, voor hij de erkenning van rechtswege, vermeld in artikel 32, § 2, eerste lid, 6°, kan gebruiken."},{"id":"e17","sourceId":"flemish-vlarel-2010","passageId":"p-90dca65d0595dbe20a64e255","versionStart":"2027-01-01","quote":"f) airco-energiedeskundige: deskundige voor het uitvoeren van keuringen aan airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW als vermeld in artikel 5.16.3.3, § 3, eerste lid, 4°, van titel II van het VLAREM;"},{"id":"e18","sourceId":"flemish-vlarel-2010","passageId":"p-e4bd613e027208511758215f","versionStart":"2027-01-01","quote":"6° airco-energiedeskundige als vermeld in artikel 6, 1°, f) : de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 13/1."},{"id":"e19","sourceId":"flemish-vlarel-2010","passageId":"p-4e9e00198ad5a2a7f8c7170b","versionStart":"2027-01-01","quote":"De erkenning, vermeld in het eerste lid, gaat in op de datum waarop het gebruik van de erkenning wordt gemeld aan dde bevoegde afdeling en de identificatiegegevens, vermeld in bijlage 19, die bij dit besluit is gevoegd, worden bezorgd aan de bevoegde afdeling."},{"id":"e20","sourceId":"flemish-vlarel-2010","passageId":"p-f3fa961199e40ec881d162ff","versionStart":"2027-01-01","quote":"§ 3. De erkenning van rechtswege, vermeld in paragraaf 1 en 2, is niet van toepassing op personen die niet voldoen aan de algemene erkenningsvoorwaarden, vermeld in artikel 8."},{"id":"e21","sourceId":"flemish-vlarel-2010","passageId":"p-00d07ed4a213e557406e873b","versionStart":"2027-01-01","quote":"- airco-energiedeskundige | 25 euro"},{"id":"e22","sourceId":"flemish-vlarel-2010","passageId":"p-299cc69857e00108a6372012","versionStart":"2027-01-01","quote":"1° in geval van personen die van rechtswege erkend zijn conform artikel 32, § 2, eerste lid, 1° tot en met 4°, 6° tot en met 10°, 12°, b), en 13°, of van personen die met toepassing van artikel 32, § 1, op basis van een gelijkwaardige titel van rechtswege erkend zijn als technicus als vermeld in artikel 6, 2° : jaarlijks, te beginnen vanaf het jaar nadat het erkenningsbewijs verkregen is, uiterlijk op 31 mei van het betreffende jaar;"},{"id":"e23","sourceId":"flemish-vlarel-2010","passageId":"p-f2b5304d36a608f087734456","versionStart":"2027-01-01","quote":"BIJLAGE 18. (vanaf 2027-01-01)"}],"actor":{"text":"A person who inspects air-conditioning systems or combined air-conditioning and ventilation systems with a rated output above 70 kW under VLAREM II art. 5.16.3.3, § 3 (airco-energy expert).","evidenceIds":["e1","e17"]},"action":{"text":"Be a natural person meeting at least one annex 13 qualification and holding the inspection certificate of competence from a training centre recognised under art. 6, 4°, f); such persons are recognised by right.","evidenceIds":["e2","e3","e5","e18"]},"conditions":[{"text":"Annex 13 qualifications include a category I or II certificate under art. 3(2) of Regulation 2015/2067, a certificate of 'installateur airco- en warmtepompen', or at least three years of proven experience in maintenance and adjustment of air-conditioning systems with a rated cooling output above 70 kW.","evidenceIds":["e6","e7","e8"]},{"text":"Refresher with exam at a recognised training centre, with two reference dates that the texts state differently and that are recorded here without choosing between them: art. 13/1, 3° requires proof of a passed refresher when the certificate of competence is older than five years after the date of passing the exam; art. 39/1, last paragraph, requires the refresher and its exam to have been passed before the recognition by right of art. 32, § 2, first paragraph, 6° can be used when the certificate is older than five years after the issue date (afgiftedatum) stated on the certificate. In addition, art. 39/1, 6° obliges the recognised expert to follow the refresher and pass its exam every five years, so the condition recurs rather than applying once.","evidenceIds":["e4","e15","e16"]},{"text":"The recognition by right starts on the date on which the use of the recognition is notified to the competent division and the annex 19 identification data are supplied (art. 32, § 2, second paragraph); it does not apply to a person who does not meet the general recognition conditions of art. 8 (art. 32, § 3).","evidenceIds":["e13","e14","e19","e20"]}],"timing":[{"text":"The refresher with exam recurs every five years (art. 39/1, 6°).","evidenceIds":["e15"]},{"text":"Arts. 13/1 and 39/1 and annex 13 have had this wording since 1 January 2026 and have no end date. The new versions of arts. 6, 32 and 54/1 and of annex 18 from 1 January 2027 keep the airco-energy expert, the recognition by right, the due date and the base fee.","evidenceIds":["e2","e15","e17","e18","e19","e20","e21","e22","e23"]}],"quantities":[{"text":"Refresher with exam: at least 6 hours (annex 12, 2°); due every five years (art. 39/1, 6°).","evidenceIds":["e9","e15"]},{"text":"Supervision fee (annex 18, B): 25 euro as base amount, also from 1 January 2027, adjusted every year to the health index (art. 54/2, § 1); due every year by 31 May, starting the year after the proof of recognition was obtained (art. 54/1, § 2, 1°).","evidenceIds":["e10","e21","e23","e11","e22","e12"]}],"limitations":["The 70 kW threshold and when an inspection is due are set by VLAREM II art. 5.16.3.3, § 3, not read here.","For Flie, a recognition number, certificate category or certificate date can only be stored as the company's own unvalidated data; Flie cannot confirm a recognition with the competent authority and must not present it as verified.","Archived Codex Vlaanderen consolidation of VLAREL (decree of the Flemish Government of 19 November 2010, source flemish-vlarel-2010, SHA-256 a93b4ad3…), plain text without version IDs; the article heading in the passage gives the start (and, where shown, end) date of the cited wording. The extraction files annex 18 in its version to 31 December 2026 under 'Art. 58/5' and in its version from 1 January 2027 under 'Art. 97'; the headings 'BIJLAGE 18' in the text show the annex and its dates. Later amendments and the authentic text in the Belgian Official Gazette were not checked.","The indexed amount of the supervision fee for a given year is not in the saved text. The fee is stated in lk-c3a006e8-ae94-428e-9469-85c41e2e846c for all listed recognitions and is kept here as a quantity of the same actor.","The exam-date reference of art. 13/1, 3° and the issue-date reference of art. 39/1, last paragraph, are both stated and neither is chosen. The other duties of art. 39/1 are recorded in the successors of lk-c614948d-42b8-4803-b319-b4a13aa78f78, and the lapse of the recognition when the refresher is not followed (art. 55, § 2) in lk-97f53fc1-6bea-4407-9767-4d84a566f683.","LR7 improvement 2026-12-24: added the versions from 1 January 2027 of arts. 6, 32 and 54/1 and annex 18 as evidence (unchanged for this expert), stated the versions and the recurring refresher under timing, specified that the experience of annex 13, 7° concerns systems above 70 kW rated cooling output, and removed unsupported remarks and notes on earlier reviews.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, worker or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e2","e15"],"note":"Start of the archived version of arts. 13/1 and 39/1 that is quoted; an earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The versions quoted from 1 January 2027 and the other quoted versions have no end date in the archive."},"verifiedOn":"2026-12-24"}}
```

## lk-11846edc-2e71-424b-937b-9bfd65e04f6f

- inputSha256: `47368874fda05ccb86d575fa4d5cd44345104061e749e0e070ffe8c6ca55875a`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-a2f55c5bc4aae5cbaf3e09c5 (context), flemish-vlarel-2010/p-4c0e5a6f5f41863bec3dea4a (cited), flemish-vlarel-2010/p-74af18caec36e0f8648a9ff1 (cited), flemish-vlarel-2010/p-5e66257c3c50671a5a39ea76 (context), flemish-vlarel-2010/p-40af349db8ce4902ccd16f5e (cited), flemish-vlarel-2010/p-92c93f871f810ae9ca235d5a (cited), flemish-vlarel-2010/p-90bb5697c77a526a3d608f02 (context), flemish-vlarel-2010/p-ee65ef8e6b5eb45aab9672b2 (context), flemish-vlarel-2010/p-eeeb36bf7260f9a9679f5e85 (context), flemish-vlarel-2010/p-2c1c256e6620333a0ccd02fe (cited), flemish-vlarel-2010/p-9b5e68cee2f72f0f9e49c5c4 (cited), flemish-vlarel-2010/p-6c68374504d9888f251e54f2 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-3016bfd2fa006a2eabd3c424 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-450c9af4a634cdc988605120 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-94e6a3a7c2f4cc3db956e103 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-320a489a5918e8f01b126bcd (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-237647af439dc8d14a0e1e3d (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-2ff4013acf9f2da7caaf1394 (context)

```json
{"schemaVersion":"1.2.0","kind":"deadline","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-1cc2f949-a294-424f-92f2-1da01744e317"],"authorityType":"LEGISLATION","quantities":[{"text":"Two consecutive calendar years.","evidenceIds":["e1","e2"]}],"id":"lk-11846edc-2e71-424b-937b-9bfd65e04f6f","title":"VLAREL art. 55, § 2/1: the recognition of a noise and vibration expert, EIA (MER) expert, safety-report (VR) expert or EIA (MER) coordinator lapses by law after two consecutive calendar years without the total hours of continuing training","evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-4c0e5a6f5f41863bec3dea4a","versionStart":"2025-01-01","versionEnd":"2026-12-31","quote":"De erkenning van een deskundige als vermeld in artikel 6, 1°, c), d), e) of g), of een milieucoördinator als vermeld in artikel 6, 3°, a), vervalt ook als hij gedurende twee opeenvolgende kalenderjaren het totale aantal te volgen uren van de bijscholing niet gevolgd heeft."},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-40af349db8ce4902ccd16f5e","versionStart":"2027-01-01","quote":"§ 2/1. De erkenning van een deskundige als vermeld in artikel 6, 1°, c), d), e) of g), vervalt ook als hij gedurende twee opeenvolgende kalenderjaren het totale aantal te volgen uren van de bijscholing niet gevolgd heeft."},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-4c0e5a6f5f41863bec3dea4a","versionStart":"2025-01-01","versionEnd":"2026-12-31","quote":"In dat geval moet hij, voor de erkenning opnieuw kan worden verleend, het resterende aantal nog te volgen uren van de bijscholing volgen."},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-40af349db8ce4902ccd16f5e","versionStart":"2027-01-01","quote":"In dat geval moet hij, voor de erkenning opnieuw kan worden verleend, het resterende aantal nog te volgen uren van de bijscholing volgen."},{"id":"e5","sourceId":"flemish-vlarel-2010","passageId":"p-74af18caec36e0f8648a9ff1","versionStart":"2025-01-01","versionEnd":"2026-12-31","quote":"§ 3. In afwijking van paragraaf 2, 2/1, 2/3 en 2/4, 1° vervalt de erkenning niet van rechtswege als de bevoegde afdeling beslist, op basis van de door de erkende persoon voor te leggen bewijzen, dat hij om redenen van overmacht niet in staat was de bijscholing te volgen of de proef af te leggen. Als de bevoegde afdeling tot die beslissing komt, zal ze de erkende persoon een nieuwe termijn opleggen waarbinnen die de bijscholing moet volgen of met gunstig gevolg de proef moet afleggen, opdat zijn erkenning niet van rechtswege zou vervallen."},{"id":"e6","sourceId":"flemish-vlarel-2010","passageId":"p-92c93f871f810ae9ca235d5a","versionStart":"2027-01-01","quote":"§ 3. In afwijking van paragraaf 2, 2/1, 2/3 en 2/4, 1° vervalt de erkenning niet van rechtswege als de bevoegde afdeling beslist, op basis van de door de erkende persoon voor te leggen bewijzen, dat hij om redenen van overmacht niet in staat was de bijscholing te volgen of de proef af te leggen. Als de bevoegde afdeling tot die beslissing komt, zal ze de erkende persoon een nieuwe termijn opleggen waarbinnen die de bijscholing moet volgen of met gunstig gevolg de proef moet afleggen, opdat zijn erkenning niet van rechtswege zou vervallen."},{"id":"e7","sourceId":"flemish-vlarel-2010","passageId":"p-2c1c256e6620333a0ccd02fe","versionStart":"2026-12-11","versionEnd":"2026-12-31","quote":"c) milieudeskundige in de discipline geluid en trillingen"},{"id":"e8","sourceId":"flemish-vlarel-2010","passageId":"p-2c1c256e6620333a0ccd02fe","versionStart":"2026-12-11","versionEnd":"2026-12-31","quote":"d) MER-deskundige : deskundige voor het opstellen van milieueffectrapporten als vermeld in titel IV van het decreet Milieubeleid"},{"id":"e9","sourceId":"flemish-vlarel-2010","passageId":"p-9b5e68cee2f72f0f9e49c5c4","versionStart":"2026-12-11","versionEnd":"2026-12-31","quote":"e) VR-deskundige : deskundige voor het opstellen van omgevings- en ruimtelijke veiligheidsrapporten als vermeld in titel IV van het decreet Milieubeleid;"},{"id":"e10","sourceId":"flemish-vlarel-2010","passageId":"p-9b5e68cee2f72f0f9e49c5c4","versionStart":"2026-12-11","versionEnd":"2026-12-31","quote":"g) MER-coördinator: deskundige die het opstellen van milieueffectrapporten als vermeld in titel IV van het decreet Milieubeleid coördineert;"},{"id":"e11","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-450c9af4a634cdc988605120","versionStart":"2027-01-01","quote":"1° in het eerste lid wordt de zinsnede “of een milieucoördinator als vermeld in artikel 6, 3°, a),” opgeheven;"},{"id":"e12","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-237647af439dc8d14a0e1e3d","versionStart":"2026-11-03","quote":"Artikel 51 tot en met 56, 58 tot en met 60 en 64 treden in werking op 1 januari 2027."}],"actor":{"text":"An expert recognised under art. 6, 1°, c) (noise and vibration), d) (environmental impact assessment, MER), e) (safety reports, VR) or g) (MER coordinator).","evidenceIds":["e1","e2","e7","e8","e9","e10"]},"action":{"text":"Loses the recognition by law if the total number of hours of continuing training was not followed during two consecutive calendar years.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Before the recognition can be granted again, the person must follow the remaining hours of continuing training.","evidenceIds":["e3","e4"]}],"exceptions":[{"text":"The recognition does not lapse if the competent division decides, on evidence that the person submits, that force majeure prevented the person from following the training or taking the test. The division then sets a new period for the training or the test.","evidenceIds":["e5","e6"]}],"timing":[{"text":"The rule for these experts is the same in the version from 1 January 2025 to 31 December 2026 and in the version from 1 January 2027. On that date only the environmental coordinator is removed from § 2/1.","evidenceIds":["e1","e2","e11","e12"]}],"limitations":["Source: VLAREL (Flemish Government decree of 19 November 2010, Numac 2011035078), Codex Vlaanderen consolidated text archived on 9 December 2026 (SHA-256 a93b4ad3…8bb27f); each article heading gives the start (and, where shown, the end) date of the archived wording. The Belgian Official Gazette text was not compared.","How many hours or points of training each expert needs is set by other articles (arts. 37 to 39/2 and annex 26) and is not stated here.","The lapse for airco-energy experts, technicians, refrigeration technicians and flood-certificate experts follows other paragraphs of art. 55 and is not covered. § 3/0 (a decision that none of the recognised persons can follow the training) names other categories and is not covered.","LR7 improvement 2026-12-24: split from lk-45727a71-5baa-4a00-9a5e-ca8aaf481f65, which joined these experts with the environmental coordinators; § 2/1 ends for the coordinators on 31 December 2026 (see lk-6e516e57-7e44-4d32-a986-3221bf767623).","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, person, laboratory or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"legalValidity":{"applicationFrom":{"status":"UNKNOWN","note":"The oldest archived art. 55 version is dated from 1 January 2025; § 2/1 is older, but its earlier wording was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"The art. 55 version from 1 January 2027 keeps the rule for these experts and shows no end date."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-45727a71-5baa-4a00-9a5e-ca8aaf481f65","evidenceIds":["e1","e2"],"note":"Successor for the experts, for whom the rule continues after 31 December 2026."}]}
```

## lk-3e88c220-be60-46c0-9677-27acf17e9432

- inputSha256: `efbeac40074d7bb9af550314bc6258b489682ba6875383ab0c67ea3ac703b3d2`
- dependencyDigests: `{"lk-c3a006e8-ae94-428e-9469-85c41e2e846c": "c17d81262e983647865fe465a3f5ae4a22f5b0079a00c3147072eaddc14c6688"}`
- passages: flemish-vlarel-2010/p-9866c9806d67bd164138d519 (context), flemish-vlarel-2010/p-66b20a1590c4e70a716abf75 (cited), flemish-vlarel-2010/p-973ef77545704b99a006f985 (context), flemish-vlarel-2010/p-25a282975625d7921b7f5234 (context), flemish-vlarel-2010/p-6a50d54d2fddfcefb4c8a905 (cited), flemish-vlarel-2010/p-1ffdbd49b3cf6a7806733f38 (cited), flemish-vlarel-2010/p-aed38ff61fc47a975f6c7f93 (cited), flemish-vlarel-2010/p-f18698fe15aea237113d4cd9 (context), flemish-vlarel-2010/p-f90b682ce7bf7f9a7f62bb52 (cited), flemish-vlarel-2010/p-770f04f32997ca5ffa5d9a73 (context), flemish-vlarel-2010/p-05ca564b477692740f383bdc (context), flemish-vlarel-2010/p-299cc69857e00108a6372012 (cited), flemish-vlarel-2010/p-8b8dd39db440c2b699a22c88 (cited), flemish-vlarel-2010/p-c92d628ecb95fd10fc84e843 (cited), flemish-vlarel-2010/p-a1783c31a444c6e256d03d1e (context), flemish-vlarel-2010/p-d3e2c0b2088ecfe8d0048d03 (cited), flemish-vlarel-2010/p-79cff4229780f473ec515fbb (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-0e8c2a379fa91ff41f199a3a (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-9c71cff23ff7ea37b50ee366 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-ffd13984297c0ee266b3748e (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-ebd2c53ff3e35551fd2835fa (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-3016bfd2fa006a2eabd3c424 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-450c9af4a634cdc988605120 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-320a489a5918e8f01b126bcd (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-237647af439dc8d14a0e1e3d (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-2ff4013acf9f2da7caaf1394 (context), flemish-vlarel-2010/p-2c1c256e6620333a0ccd02fe (context), flemish-vlarel-2010/p-9b5e68cee2f72f0f9e49c5c4 (cited), flemish-vlarel-2010/p-6c68374504d9888f251e54f2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3e88c220-be60-46c0-9677-27acf17e9432","kind":"deadline","title":"VLAREL art. 34, § 9, read with art. 54/1, §§ 2 to 4 and 6 (art. 34, § 9: wording from 26 November 2022; art. 54/1: versions from 2 March 2025 to 31 December 2026 and from 1 January 2027, which no longer covers environmental coordinators and verifiers): a recognised person who owes the yearly supervision fee of art. 54/1, § 2 submits proof of its payment to the competent division each year by 31 May; the fee does not apply to training centres and inspection bodies or in the cases of art. 54/1, § 4 (for example the vehicle air-conditioning technician), can be waived wholly or partly in an individual case, and is first due in the year after the proof of recognition or the recognition was obtained","actor":{"text":"A holder of a VLAREL recognition who owes the supervision fee of art. 54/1, § 2 (charged to every natural or legal person holding a recognition listed in art. 6).","evidenceIds":["e1","e2","e9"]},"action":{"text":"Submit to the competent division each year, by 31 May of that year at the latest, proof of payment of the supervision fee of art. 54/1, § 2.","evidenceIds":["e1"]},"conditions":[{"text":"The fee of art. 54/1, § 2 is charged to every natural or legal person holding a recognition listed in art. 6.","evidenceIds":["e2","e9"]},{"text":"Until 31 December 2026 art. 6, 3° listed the environmental coordinator and the environmental verifier. Art. 6, 3° is repealed from 1 January 2027, and art. 54/1, § 2, 1° no longer names their points of art. 32, § 2 (5° and 15°).","evidenceIds":["e18","e15","e16","e17","e3","e10"]}],"exceptions":[{"text":"The fees of art. 54/1, §§ 1 and 2 do not apply to recognitions as training centre (art. 6, 4°) or inspection body (art. 6, 8°) (art. 54/1, § 3).","evidenceIds":["e5","e12"]},{"text":"Nor do they apply in the cases of art. 54/1, § 4, including the extension of a gaseous-fuel technician's recognition with module GII (4°), the extension of a refrigeration technician's recognition with another category (5°) and the recognition as technician for air-conditioning equipment in certain motor vehicles (art. 6, 2°, i)) (6°).","evidenceIds":["e6","e7","e13"]},{"text":"In exceptional cases the head of the competent division or that person's deputy may, on a reasoned request, exempt a person wholly or partly from a supervision fee that is due (art. 54/1, § 6).","evidenceIds":["e8","e14"]}],"timing":[{"text":"Each year by 31 May at the latest.","evidenceIds":["e1"]},{"text":"First year of the fee: for persons recognised by right under the points of art. 32, § 2, first subparagraph, listed in art. 54/1, § 2, 1°, or under art. 32, § 1 as technician of art. 6, 2°, the year after the proof of recognition was obtained; for a laboratory in the discipline soil, subdomain soil protection or fertilisation, the year after the sampler's registration was obtained; in all other cases the year after the recognition was granted. The fee is then due every year by 31 May.","evidenceIds":["e3","e10","e19","e20","e4","e11"]},{"text":"The listed points of art. 32, § 2 are 1° to 10°, 12°, b), 13° and 15° until 31 December 2026, and 1° to 4°, 6° to 10°, 12°, b), and 13° from 1 January 2027.","evidenceIds":["e3","e10","e16","e17"]}],"limitations":["Art. 34, § 9 refers only to proof of payment of 'the fee mentioned in art. 54/1, § 2'. That no proof is due in a year in which no fee is due (before the first year of liability, in the cases of art. 54/1, §§ 3 and 4, or after a full exemption under § 6) is this record's reading, not words of the text; what proof is expected after a partial exemption is not stated.","The fee amounts and the tension between art. 54/1, § 4, 6° and annex 18, B are recorded in lk-c3a006e8-ae94-428e-9469-85c41e2e846c; the suspension and lapse for an unpaid fee in lk-325bfcf5-c193-43ec-93be-67ae6b3d6ad6.","That environmental coordinators and verifiers owe no supervision fee, and so no proof of payment, from 2027 follows from the repeal of their recognition category in art. 6 and is this record's reading. The amending decree of 1 October 2026 has no transitional rule on the fee in arts. 51 to 64 or 74 to 76.","Not triggered: a recognised training centre (art. 6, 4°) owes no supervision fee under art. 54/1, § 3 and so, on this reading, no proof of payment.","Split on 11 December 2026 from the compound record lk-33cdd59a-d89f-4e80-9b11-b4b2cf43089c. This record carries only art. 34, § 9, with the fee limits of art. 54/1, §§ 2 to 4 and 6; the original keeps its text, evidence and history.","Archived Codex Vlaanderen consolidation of VLAREL (decree of the Flemish Government of 19 November 2010, source flemish-vlarel-2010, SHA-256 a93b4ad3…), plain text without version IDs; the article heading in the passage gives the start (and, where shown, end) date of the cited wording. The extraction files annex 18 in its version to 31 December 2026 under 'Art. 58/5' and in its version from 1 January 2027 under 'Art. 97'; the headings 'BIJLAGE 18' in the text show the annex and its dates. Later amendments and the authentic text in the Belgian Official Gazette were not checked.","LR7 improvement 2026-12-24: added the art. 54/1 version from 1 January 2027 and the amending articles as evidence, stated both lists of art. 54/1, § 2, 1° with their dates and the end of the category of environmental coordinators and verifiers, added the first fee year of soil laboratories, quoted the exempted extensions of art. 54/1, § 4, 4° and 5°, and pointed the references to the successors of the split record lk-47315b62-9bf3-4f48-9df3-9829e368f487.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, worker or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-66b20a1590c4e70a716abf75","versionStart":"2022-11-26","quote":"§ 9. De erkende persoon legt jaarlijks en dit ten laatste op 31 mei van het betreffende jaar een bewijs van betaling van de retributie, vermeld in artikel 54/1, § 2, voor aan de bevoegde afdeling."},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-6a50d54d2fddfcefb4c8a905","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"ten laste van elke natuurlijke persoon of rechtspersoon die in het bezit is van een erkenning als vermeld in artikel 6. Die retributie is op de volgende tijdstippen verschuldigd :"},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-6a50d54d2fddfcefb4c8a905","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"1° in geval van personen die van rechtswege erkend zijn conform artikel 32, § 2, eerste lid, 1° tot en met 10°, 12°, b), 13° en 15°, of van personen die met toepassing van artikel 32, § 1, op basis van een gelijkwaardige titel van rechtswege erkend zijn als technicus als vermeld in artikel 6, 2° : jaarlijks, te beginnen vanaf het jaar nadat het erkenningsbewijs verkregen is, uiterlijk op 31 mei van het betreffende jaar;"},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-6a50d54d2fddfcefb4c8a905","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"3° in alle andere gevallen dan de gevallen, vermeld in punt 1° en 2° : jaarlijks, te beginnen vanaf het jaar nadat de erkenning verleend is, uiterlijk op 31 mei van het betreffende jaar."},{"id":"e5","sourceId":"flemish-vlarel-2010","passageId":"p-1ffdbd49b3cf6a7806733f38","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"§ 3. De retributies, vermeld in paragraaf 1 en 2, gelden niet voor de volgende categorieën van erkenningen:\n1° de opleidingscentra, vermeld in artikel 6, 4° ;\n2° de keuringsinstellingen, vermeld in artikel 6, 8°."},{"id":"e6","sourceId":"flemish-vlarel-2010","passageId":"p-aed38ff61fc47a975f6c7f93","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"§ 4. De retributies, vermeld in paragraaf 1 en 2, gelden ook niet in de volgende gevallen :"},{"id":"e7","sourceId":"flemish-vlarel-2010","passageId":"p-aed38ff61fc47a975f6c7f93","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"4° bij een uitbreiding van de erkenning van een technicus gasvormige brandstof als vermeld in artikel 6, 2°, b), met de module GII.\n5° bij een uitbreiding van de erkenning van een koeltechnicus als vermeld in artikel 6, 2°, e), met een andere categorie;\n6° bij de erkenning als technicus voor klimaatregelingsapparatuur in bepaalde motorvoertuigen als vermeld in artikel 6, 2°, i);"},{"id":"e8","sourceId":"flemish-vlarel-2010","passageId":"p-f90b682ce7bf7f9a7f62bb52","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"§ 6. In uitzonderlijke gevallen kan het afdelingshoofd van de bevoegde afdeling of diens plaatsvervanger op basis van een gemotiveerde aanvraag beslissen een persoon geheel of gedeeltelijk vrij te stellen van een verschuldigde retributie, vermeld in paragraaf 2."},{"id":"e9","sourceId":"flemish-vlarel-2010","passageId":"p-299cc69857e00108a6372012","versionStart":"2027-01-01","quote":"ten laste van elke natuurlijke persoon of rechtspersoon die in het bezit is van een erkenning als vermeld in artikel 6. Die retributie is op de volgende tijdstippen verschuldigd :"},{"id":"e10","sourceId":"flemish-vlarel-2010","passageId":"p-299cc69857e00108a6372012","versionStart":"2027-01-01","quote":"1° in geval van personen die van rechtswege erkend zijn conform artikel 32, § 2, eerste lid, 1° tot en met 4°, 6° tot en met 10°, 12°, b), en 13°, of van personen die met toepassing van artikel 32, § 1, op basis van een gelijkwaardige titel van rechtswege erkend zijn als technicus als vermeld in artikel 6, 2° : jaarlijks, te beginnen vanaf het jaar nadat het erkenningsbewijs verkregen is, uiterlijk op 31 mei van het betreffende jaar;"},{"id":"e11","sourceId":"flemish-vlarel-2010","passageId":"p-299cc69857e00108a6372012","versionStart":"2027-01-01","quote":"3° in alle andere gevallen dan de gevallen, vermeld in punt 1° en 2° : jaarlijks, te beginnen vanaf het jaar nadat de erkenning verleend is, uiterlijk op 31 mei van het betreffende jaar."},{"id":"e12","sourceId":"flemish-vlarel-2010","passageId":"p-8b8dd39db440c2b699a22c88","versionStart":"2027-01-01","quote":"§ 3. De retributies, vermeld in paragraaf 1 en 2, gelden niet voor de volgende categorieën van erkenningen:\n1° de opleidingscentra, vermeld in artikel 6, 4° ;\n2° de keuringsinstellingen, vermeld in artikel 6, 8°."},{"id":"e13","sourceId":"flemish-vlarel-2010","passageId":"p-c92d628ecb95fd10fc84e843","versionStart":"2027-01-01","quote":"§ 4. De retributies, vermeld in paragraaf 1 en 2, gelden ook niet in de volgende gevallen :\n1° bij een uitbreiding van de erkenning van een milieudeskundige als vermeld in artikel 6, 1°, a) en c), in de discipline waarvoor de milieudeskundige erkend is;\n2° bij een uitbreiding van de erkenning van een MER-deskundige in de discipline waarvoor de MER-deskundige erkend is;\n3° bij de erkenning als MER-deskundige in de discipline geluid en trillingen als vermeld in artikel 6, 1°, d), 7);\n4° bij een uitbreiding van de erkenning van een technicus gasvormige brandstof als vermeld in artikel 6, 2°, b), met de module GII.\n5° bij een uitbreiding van de erkenning van een koeltechnicus als vermeld in artikel 6, 2°, e), met een andere categorie;\n6° bij de erkenning als technicus voor klimaatregelingsapparatuur in bepaalde motorvoertuigen als vermeld in artikel 6, 2°, i);\n7° bij de erkenning als laboratorium als vermeld in artikel 6, 5°, a), b), d), met betrekking tot de discipline diervoeder, e) en f);\n8° bij de erkenning als laboratorium als vermeld in artikel 6, 5°, d), met betrekking tot de discipline mest tenzij het laboratorium alleen erkend is voor het pakket M-M6 als vermeld in bijlage 3, 4°."},{"id":"e14","sourceId":"flemish-vlarel-2010","passageId":"p-d3e2c0b2088ecfe8d0048d03","versionStart":"2027-01-01","quote":"§ 6. In uitzonderlijke gevallen kan het afdelingshoofd van de bevoegde afdeling of diens plaatsvervanger op basis van een gemotiveerde aanvraag beslissen een persoon geheel of gedeeltelijk vrij te stellen van een verschuldigde retributie, vermeld in paragraaf 2."},{"id":"e15","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-9c71cff23ff7ea37b50ee366","versionStart":"2027-01-01","quote":"1° punt 3° wordt opgeheven;"},{"id":"e16","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-3016bfd2fa006a2eabd3c424","versionStart":"2027-01-01","quote":"wordt de zinsnede “1° tot en met 10°, 12°, b), 13° en 15°” vervangen door de zinsnede “1° tot en met 4°, 6° tot en met 10°, 12°, b), en 13°”."},{"id":"e17","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-237647af439dc8d14a0e1e3d","versionStart":"2026-11-03","quote":"Artikel 51 tot en met 56, 58 tot en met 60 en 64 treden in werking op 1 januari 2027."},{"id":"e18","sourceId":"flemish-vlarel-2010","passageId":"p-9b5e68cee2f72f0f9e49c5c4","versionStart":"2026-12-11","versionEnd":"2026-12-31","quote":"a) milieucoördinatoren als vermeld in artikel 4.1.9.1.2, § 2, 2°, d), van titel II van het VLAREM;\nb) milieuverificateurs, belast met de validatie van de decretaal verplichte milieuaudit als vermeld in artikel 4.1.9.2.5, § 3, van titel II van het VLAREM;"},{"id":"e19","sourceId":"flemish-vlarel-2010","passageId":"p-6a50d54d2fddfcefb4c8a905","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"2° in geval van een laboratorium in de discipline bodem, deeldomein bodembescherming of bemesting: jaarlijks, te beginnen vanaf het jaar nadat de registratie van de monsternemer verkregen is, uiterlijk op 31 mei van het betreffende jaar;"},{"id":"e20","sourceId":"flemish-vlarel-2010","passageId":"p-299cc69857e00108a6372012","versionStart":"2027-01-01","quote":"2° in geval van een laboratorium in de discipline bodem, deeldomein bodembescherming of bemesting: jaarlijks, te beginnen vanaf het jaar nadat de registratie van de monsternemer verkregen is, uiterlijk op 31 mei van het betreffende jaar;"}],"relationships":[{"type":"SPLIT_FROM","target":"lk-33cdd59a-d89f-4e80-9b11-b4b2cf43089c","evidenceIds":["e1"],"note":"Atomic successor for art. 34, § 9, with the art. 54/1 fee limits the compound record omitted."},{"type":"DEPENDS_ON","target":"lk-c3a006e8-ae94-428e-9469-85c41e2e846c","evidenceIds":["e1"],"note":"§ 9 requires proof of payment of 'de retributie, vermeld in artikel 54/1, § 2', the yearly supervision fee recorded in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-11-26","evidenceIds":["e1"],"note":"Start of the archived version of art. 34 that contains the quoted § 9; an earlier version may have applied before this date. The list in art. 54/1, § 2, 1° changes on 1 January 2027 (see timing)."},"applicationUntil":{"status":"OPEN_ENDED","note":"The versions quoted from 1 January 2027 and the other quoted versions have no end date in the archive."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-373cbabf766284d31a30f363 (context by lk-a4c49678-5016-464e-8cdb-1cc0e2d08c13)

```text
ART 38. (vanaf 2026-12-11)
In hetzelfde besluit worden de volgende bijlagen opgeheven:
1° bijlage 2.5.3.11, ingevoegd bij het besluit van de Vlaamse Regering van 14 januari 2011 en gewijzigd bij het besluit van de Vlaamse Regering van 23
december 2011;
2° bijlage 2.5.3.12, bijlage 5.3.13 en bijlage 2.5.3.14, ingevoegd bij het besluit van de Vlaamse Regering van 14 januari 2011;
3° bijlage 2.5.3.15, ingevoegd bij het besluit van de Vlaamse Regering van 14 januari 2011 en gewijzigd bij de besluiten van de Vlaamse Regering van 27 oktober 2017 en 3 mei 2019;
4° bijlage 2.5.3.16, ingevoegd bij het besluit van de Vlaamse Regering van 14 januari 2011;
5° bijlage 2.5.8, ingevoegd bij het besluit van de Vlaamse Regering van 22 december 2006 en gewijzigd bij de besluiten van de Vlaamse Regering van 16 december 2016, 10 februari 2017 en 28 april 2023.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-8be5beafe9774b5a31875a07 (cited by lk-a4c49678-5016-464e-8cdb-1cc0e2d08c13, lk-4c0f421c-4df3-4003-9b3a-5d9e3db40141)

```text
ART 39. (vanaf 2026-12-11)
In artikel 2, punt 5° van het besluit van de Vlaamse Regering van 8 december 2006 betreffende het onderhoud en het nazicht van centrale stooktoestellen voor de verwarming van gebouwen of voor de aanmaak van warm verbruikswater, vervangen bij het besluit van de Vlaamse Regering van 1 maart 2013 en gewijzigd bij het besluit van de Vlaamse Regering van 18 maart 2016, wordt de zinsnede “het besluit van de Vlaamse Regering van 12 december 2008 tot uitvoering van titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, die het toezicht uitoefent op de toepassing van de wet van 28 december 1964 betreffende de bestrijding van de luchtverontreiniging” vervangen door de zinsnede “artikel 2, 10° van het besluit van de Vlaamse Regering van 23 mei 2025 over de omgevingshandhaving”.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-1e784e4c92e42ce37f2befa9 (cited by lk-a4c49678-5016-464e-8cdb-1cc0e2d08c13, lk-4c0f421c-4df3-4003-9b3a-5d9e3db40141)

```text
ART 40. (vanaf 2026-12-11)
In artikel 6, punt 5°, b) van het besluit van de Vlaamse Regering van 19 november 2010 tot vaststelling van het Vlaams reglement inzake erkenningen met betrekking tot het leefmilieu, gewijzigd bij de besluiten van de Vlaamse Regering van 1 maart 2013, 18 maart 2016 en 3 mei 2019, wordt de zinsnede “de wet van 28 december 1964 betreffende de bestrijding van de luchtverontreiniging” vervangen door “titel V, hoofdstuk 6 en titel IX van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid”.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-4349d07046d77e070535bf8a (context by lk-a4c49678-5016-464e-8cdb-1cc0e2d08c13)

```text
§7. De persoon die de keuring of de volledige onderhoudsbeurt heeft uitgevoerd of zijn aangestelde doet melding van de kenmerken van het centraal stooktoestel zoals het type toestel, de locatie, het vermogen, de brandstof, de brandertechnologie, het bouwjaar en de kenmerken van de keuring of de volledige onderhoudsbeurt, zoals het type activiteit, de datum van uitvoering van de activiteit en de eindbeoordeling, en dit via de webapplicatie van het VEKA in de databank, vermeld in artikel 12.5.1 van het Energiedecreet van 8 mei 2009. De voormelde melding gebeurt volgens het formaat dat het VEKA vastlegt. De voormelde melding gebeurt binnen dertig dagen na de uitvoering van de keuring of de volledige onderhoudsbeurt.
TOEKOMSTIGE ARTIKELVERSIES
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-d9bec3a37834d84cdc3003e3 (cited by lk-a4c49678-5016-464e-8cdb-1cc0e2d08c13, lk-f22a4af5-4e14-412a-ac37-ae9cd27ad88e)

```text
ART. 2. (vanaf 2026-12-11)
Voor de toepassing van dit besluit wordt verstaan onder :
1° de minister : de Vlaamse minister, bevoegd voor het leefmilieu;
2° ...;
3° titel I van het Vlarem : het besluit van de Vlaamse Regering van 6 februari 1991 houdende vaststelling van het Vlaams reglement betreffende de milieuvergunning;
4° titel II van het Vlarem : het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne;
5° de toezichthouder : de toezichthouder, vermeld in artikel 2, 10° van het besluit van de Vlaamse Regering van 23 mei 2025 over de omgevingshandhaving;
6° stooktoestel : technisch toestel waarin vaste, vloeibare of gasvormige brandstof verbrand wordt om de gegenereerde warmte te gebruiken voor ruimteverwarming en optioneel voor de aanmaak van warm verbruikswater;
7° stooktoestel aangesloten als type B (open stooktoestel): een stooktoestel aangesloten op een rookgasafvoerkanaal, waarbij de verbrandingslucht ontnomen wordt uit het stooklokaal;
8° stooktoestel aangesloten als type C (gesloten stooktoestel): een stooktoestel, waarvan de verbrandingskamer gesloten is ten opzichte van het stooklokaal. De leidingen voor de aanvoer van de verbrandingslucht en de afvoer van de rookgassen en het eindstuk vormen een geheel met het toestel;
9° centraal stooktoestel : een stooktoestel met een centrale stookketel, en, optioneel, een aparte brander, waarbij de gegenereerde warmte via een geleid en gekanaliseerd transportsysteem gedistribueerd wordt naar meerdere, afzonderlijke ruimten waar deze warmte aangewend wordt om het binnenklimaat van de betreffende ruimte te conditioneren en, optioneel, naar een voorziening voor de productie van warm verbruikswater;
10° nieuw centraal stooktoestel : een centraal stooktoestel dat na de inwerkingtreding van dit besluit een van onderstaande handelingen heeft ondergaan :
a) het stooktoestel werd voor het eerst in gebruik genomen;
b) de ketel of brander van het stooktoestel werd vervangen;
c) het stooktoestel werd verbouwd;
d) het stooktoestel werd verplaatst.
11° bestaand centraal stooktoestel : een centraal stooktoestel dat niet beantwoordt aan de definitie van een nieuw centraal stooktoestel;
12° gasvormige brandstof : elke brandstof die bij een temperatuur van 15 °C onder een druk van 1 bar (0,1 MPa) in een gasvormige toestand verkeert;
13° gastoestel : een centraal stooktoestel, gevoed met gasvormige brandstof;
14° categorie : categorie waartoe een gastoestel behoort naargelang de gebruikte gasvormige brandstof en de technologische kenmerken, overeenkomstig de Europese norm EN 437 en addendum 1 - 1993;
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-b0690b4b4186fac732ddacc4 (cited by lk-a4c49678-5016-464e-8cdb-1cc0e2d08c13, lk-f22a4af5-4e14-412a-ac37-ae9cd27ad88e)

```text
15° ...
16° ...
17° ...
18° rookgasafvoerkanaal : constructie, bedoeld voor het afvoeren van de rookgassen;
19° stooklokaal : het lokaal waarin het stooktoestel zich bevindt;
20° bouwjaar : Het bouwjaar van het toestel, bepaald uit de informatie vermeld op de kenplaat van de ketel of brander. Indien geen kenplaat aanwezig is of indien de kenplaat onleesbaar is, dan wordt het bouwjaar van het toestel afgeleid uit de factuur van plaatsing, uit het keuringsrapport of uit de technische documentatie van de ketel. Indien het bouwjaar van de ketel verschilt van het bouwjaar van de brander, wordt het bouwjaar van het stooktoestel gelijkgesteld aan het bouwjaar van de ketel;
21° rookgassen (of verbrandingsproducten) : de gasvormige uitstoot van een stooktoestel als resultaat van de verbranding, met daarin vaste, vloeibare en gasvormige emissies;
22° controleproeven omtrent de goede werking : de controleproeven, beschreven in bijlage I bij dit besluit;
23° rookindex : maat voor de zwarting van de rookgassen van een stooktoestel, gevoed met vloeibare brandstof; het getal dat met de rookindexpomp wordt gemeten tijdens de controleproeven omtrent de goede staat van werking;
24° verbrandingsrendement : het verbrandingsrendement, berekend volgens de formule van Siegert;
25° code van goede praktijk : een geheel van geschreven en publiek toegankelijke regels over de bouw, de plaatsing, de aansluiting, het gebruik en het onderhoud van stooktoestellen, met inbegrip van de
toepasselijke productnormen en de algemeen aanvaarde regels van goed vakmanschap bij de beroepscategorieën in kwestie. Als code van goede praktijk gelden in elk geval :
a) de toepasselijke bepalingen in Belgische wetten en koninklijke besluiten, en in Vlaamse decreten en besluiten;
b) de bij het Belgisch Instituut voor Normalisatie geregistreerde toepasselijke normen;
c) de toepasselijke Europese normen;
d) de regels, uitgegeven door de beroepsfederaties van de fabrikanten en distributeurs van stooktoestellen.
Bij tegenstrijdigheden is de opgegeven volgorde bepalend;
26° erkende technicus vloeibare brandstof : een technicus erkend volgens het besluit van de Vlaamse Regering tot vaststelling van het Vlaams reglement van 19 november 2010 inzake erkenningen met betrekking tot het leefmilieu, voor verbrandingscontrole en onderhoud van centrale stooktoestellen, gevoed met vloeibare brandstof;
27° erkend opleidingscentrum vloeibare brandstof : een opleidingscentrum erkend volgens het besluit van de Vlaamse Regering tot vaststelling van het Vlaams reglement van 19 november 2010 inzake erkenningen met betrekking tot het leefmilieu, voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake vloeibare brandstof;
28° erkende technicus gasvormige brandstof : een technicus erkend volgens het besluit van de Vlaamse Regering tot vaststelling van het Vlaams reglement van 19 november 2010 inzake erkenningen met betrekking tot het leefmilieu, voor verbrandingscontrole en onderhoud van centrale stooktoestellen, gevoed met gasvormige brandstof;
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-dcd7dad47800ba41b337a4bc (context by lk-a4c49678-5016-464e-8cdb-1cc0e2d08c13)

```text
ART 9. (vanaf 2026-04-01)
In geval van een incident of ongeval dat de mens of het leefmilieu aanzienlijk beïnvloedt in een GPBV-installatie of in een installatie die organische oplosmiddelen gebruikt als vermeld in rubriek 59 van de indelingslijst, leggen de bevoegde toezichthouders of herstelinstanties de persoon die verantwoordelijk is voor het aanzienlijke risico, alle passende aanvullende maatregelen op die nodig zijn om de gevolgen voor de mens of het leefmilieu te beperken en om verdere mogelijke ongevallen en incidenten te voorkomen.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-7cbe20897bfbece1a8e09a80 (cited by lk-a4c49678-5016-464e-8cdb-1cc0e2d08c13)

```text
ART 2. (vanaf 2026-07-23)
In dit besluit wordt verstaan onder:
1° decreet van 5 april 1995: het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
2° departement: het departement Omgeving;
3° gemeentelijke stedenbouwkundige inspecteur: het personeelslid, vermeld in artikel 1.4.9, §1, derde lid, van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009;
4° GPBV-installatie: een GPBV-installatie als vermeld in artikel 5.1.1, 6°, van het decreet van 5 april 1995;
5° gewestelijke stedenbouwkundige inspecteur: het personeelslid, vermeld in artikel 1.4.9, §1, tweede lid, van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009;
6° indelingslijst: de indelingslijst, vermeld in artikel 5.1.1, 7°, van het decreet van 5 april 1995;
7° maatregelenregister: het maatregelenregister, vermeld in artikel 82 van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023;
8° milieuhygiëneregelgeving: de regelgeving, vermeld in artikel 16.1.1, §1, eerste lid, 1°, 5°, 5°/1, 6°, 8°, 9°, 10°, 12°, 13°bis, 17°, 17°bis, 18°, 19°, 19°bis, 19°ter, 21°, 23°, van het decreet van 5 april 1995, en de regelgeving, vermeld in artikel 3, 3°, 4°, 6°, 7°, 9° tot en met 12°, 14° t/m 21°, 23°, 25° tot en met 34°, en in artikel 4, van dit besluit;
9° referentiemeetmethode: een geschreven en publiek toegankelijke methode die voor een bepaalde meting is omschreven en die voldoet aan bepaalde vereisten zoals nader omschreven in artikel 9, §2;
10° toezichthouder, bevoegd voor omgevingshandhaving: elke toezichthouder als vermeld in artikel 8, §2, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, die bevoegd is voor de handhaving van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009 en/of de regelgeving, vermeld in artikel 16.1.1, §1, van het decreet van 5 april 1995, of onderdelen daarvan.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-4e7edad199579e18abe6860c (context by lk-a4c49678-5016-464e-8cdb-1cc0e2d08c13)

```text
ART 3. (vanaf 2026-07-23)
De volgende verordeningen en ook de verordeningen die door of krachtens die verordeningen worden uitgevaardigd, behoren tot de milieuregelgeving van de Europese Unie, vermeld in artikel 16.1.1, §1, tweede lid, van het decreet van 5 april 1995:
1° verordening (EEG) nr. 3254/91 van de Raad van 4 november 1991 houdende een verbod op het gebruik van de wildklem in de gemeenschap en op het binnenbrengen in de gemeenschap van pelzen en produkten die vervaardigd zijn van bepaalde in het wild levende diersoorten uit landen waar gebruik wordt gemaakt van de wildklem of andere vangmethoden die niet stroken met de internationale normen voor humane vangst met behulp van vallen;
2° verordening (EG) nr. 338/97 van de Raad van 9 december 1996 inzake de bescherming van in het wild levende dier- en plantensoorten door controle op het desbetreffende handelsverkeer;
3° verordening (EG) nr. 850/2004 van het Europees Parlement en de Raad van 29 april 2004 betreffende de persistente organische verontreinigde stoffen en tot wijziging van Richtlijn 97/117/EEG;
4° verordening (EG) nr. 166/2006 van het Europees Parlement en de Raad van 18 januari 2006 betreffende de instelling van een Europees register inzake de uitstoot en overbrenging van verontreinigende stoffen en tot wijziging van de Richtlijnen 91/689/EEG en 96/61/EG van de Raad;
5° verordening (EG) nr. 865/2006 van de Commissie van 4 mei 2006 houdende uitvoeringsbepalingen van Verordening (EG) nr. 338/97 van de Raad inzake de bescherming van in het wild levende dier- en plantensoorten door controle op het desbetreffende handelsverkeer;
6° verordening (EG) nr. 1013/2006 van het Europees Parlement en de Raad van 14 juni 2006 betreffende de overbrenging van afvalstoffen;
7° verordening (EG) nr. 1907/2006 van het Europees Parlement en de Raad van 18 december 2006 inzake de registratie en beoordeling van en de autorisatie en beperkingen ten aanzien van chemische stoffen (REACH), tot oprichting van een Europees Agentschap voor chemische stoffen, houdende wijziging van Richtlijn 1999/45/EG en houdende intrekking van Verordening (EEG) nr. 793/93 van de Raad en Verordening (EG) nr. 1488/94 van de Commissie alsmede Richtlijn 76/769/EEG van de Raad en de Richtlijnen 91/155/EEG, 93/67/EEG, 93/105/EG en 2000/21/EG van de Commissie;
8° verordening (EG) nr. 708/2007 van de Raad van 11 juni 2007 inzake het gebruik van uitheemse en plaatselijk niet-voorkomende soorten in de aquacultuur;
9° verordening (EG) nr. 1418/2007 van de Commissie van 29 november 2007 betreffende de uitvoer, met het oog op terugwinning, van bepaalde in bijlage III of III A bij Verordening (EG) nr. 1013/2006 van het Europees Parlement en de Raad genoemde afvalstoffen naar bepaalde landen waarop het OESO-besluit betreffende het toezicht op de grensoverschrijdende overbrenging van afvalstoffen niet van toepassing is;
10° verordening (EG) nr. 1497/2007 van de Commissie van 18 december 2007 tot vaststelling, ingevolge Verordening (EG) nr. 842/2006 van het Europees Parlement en de Raad, van basisvoorschriften inzake controle op lekkage van stationaire brandbeveiligingssystemen die bepaalde gefluoreerde broeikasgassen bevatten;
11° verordening (EG) nr. 1516/2007 van de Commissie van 19 december 2007 tot vaststelling, ingevolge Verordening (EG) nr. 842/2006 van het Europees Parlement en de Raad, van basisvoorschriften inzake controle op lekkage van stationaire koel-, klimaatregelings- en warmtepompapparatuur die bepaalde gefluoreerde broeikasgassen bevat;
12° verordening (EG) nr. 1102/2008 van het Europees Parlement en de Raad van 22 oktober 2008 inzake het verbod op de uitvoer van metallisch kwik en andere kwikverbindingen en -mengsels en de veilige opslag van metallisch kwik;
13° verordening (EG) nr. 359/2009 van de Commissie van 30 april 2009 tot schorsing van het binnenbrengen in de Gemeenschap van specimens van bepaalde in het wild levende dier- en plantensoorten;
14° verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen;
15° verordening (EG) nr. 1069/2009 van het Europees Parlement en de Raad van 21 oktober 2009 tot vaststelling van gezondheidsvoorschriften inzake niet voor menselijke consumptie bestemde dierlijke bijproducten en afgeleide producten en tot intrekking van Verordening (EG) nr. 1774/2002;
16° verordening (EU) nr. 142/2011 van de Commissie van 25 februari 2011 tot uitvoering van Verordening (EG) nr. 1069/2009 van het Europees Parlement en de Raad tot vaststelling van gezondheidsvoorschriften inzake niet voor menselijke consumptie bestemde dierlijke bijproducten en afgeleide producten en tot uitvoering van Richtlijn 97/78/EG van de Raad wat betreft bepaalde monsters en producten die vrijgesteld zijn van veterinaire controles aan de grens krachtens die richtlijn;
17° verordening (EU) nr. 333/2011 van de raad van 31 maart 2011 tot vaststelling van criteria die bepalen wanneer bepaalde soorten metaalschroot niet langer als afval worden aangemerkt overeenkomstig Richtlijn 2008/98/EG van het Europees Parlement en de Raad;
18° verordening (EU) nr. 601/2012 van de Commissie van 21 juni 2012 inzake de monitoring en rapportage van de emissies van broeikasgassen overeenkomstig Richtlijn 2003/87/EG van het Europees Parlement en de Raad;
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-c90ed5593e03d4c2b486bac3 (context by lk-a4c49678-5016-464e-8cdb-1cc0e2d08c13, lk-4c0f421c-4df3-4003-9b3a-5d9e3db40141)

```text
Artikel 10
10. Artikel 10, lid 1, tweede alinea, van richtlijn (EU) 2024/2881 schrijft voor dat lidstaten waarvan het grondgebied groter is dan 10.000 km² maar niet groter dan 100.000 km², ten minste één monitoringsupersite op een ruraleachtergrondlocatie instellen. Deze verplichting wordt niet hernomen in het ontworpen besluit.
In omzetting van artikel 10, lid 4, van richtlijn (EU) 2024/2881, bepaalt het ontworpen artikel 2.5.2.2.4, § 1, tweede lid, van titel II van het VLAREM:
“De Vlaamse Milieumaatschappij mag met de andere gewesten en/of met een of meer aangrenzende lidstaten van de Europese Unie samenwerken om een of meer bijkomende, gezamenlijke monitoringsupersites op stedelijkeachtergrondlocaties of rurale achtergrondlocaties in te stellen.”
Teneinde in een correcte omzetting van richtlijn (EU) 2024/2881 te voorzien, dient er daarbij over te worden gewaakt dat op het grondgebied van het Koninkrijk België minstens één monitoringsupersite op een ruraleachtergrondlocatie wordt ingesteld, al dan niet in samenwerking met andere bevoegde overheden.
Artikelen 43 tot 46
11. De artikelen 43 tot 46 dienen te worden vernummerd tot de artikelen 40 tot 43.
Bijlage 6
12. Verscheidene bepalingen van richtlijn (EU) 2024/2881 bevatten machtigingen aan de Europese Commissie. Dergelijke bepalingen behoeven, omwille van hun aard zelf, geen omzetting in de interne rechtsorde. Bovendien kan het omzetten van dergelijke bepalingen ten onrechte de indruk wekken dat de bevoegdheden van de Commissie worden ingeperkt door de ontworpen bepalingen, wat de rechtszekerheid niet ten goede komt.
In dit verband dient te worden gewezen op de hiernavolgende passage onder punt B van de ontworpen bijlage 2.5.3.6 bij titel II van het VLAREM (bijlage 6 bij het ontwerp):
“De Europese Commissie kan vereisen dat er een verslag wordt opgesteld en wordt ingediend dat de gelijkwaardigheid van de methode, overeenkomstig het eerste lid van dit punt aantoont.
Bij de beoordeling van de aanvaardbaarheid van het in het tweede lid van dit punt bedoelde verslag, verwijst de Europese Commissie naar haar richtsnoeren inzake het aantonen van gelijkwaardigheid. Als de Vlaamse Milieumaatschappij tussentijdse factoren heeft gebruikt om bij benadering tot gelijkwaardigheid te komen, wordt het feit dat er bij benadering sprake is van gelijkwaardigheid bevestigd of gewijzigd aan de hand van die richtsnoeren.”
Het verdient aanbeveling deze passage om te werken, zodat ze wordt benaderd vanuit het perspectief van de Vlaamse Milieumaatschappij.
TOEKOMSTIGE ARTIKELVERSIES
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-045547985e3d7e305a6b281d (cited by lk-a4c49678-5016-464e-8cdb-1cc0e2d08c13, lk-4c0f421c-4df3-4003-9b3a-5d9e3db40141)

```text
ART 42. (vanaf 2026-12-11)
Dit besluit treedt in werking op 11 december 2026.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-7639db3215d3d9d6563feb16 (context by lk-a4c49678-5016-464e-8cdb-1cc0e2d08c13, lk-4c0f421c-4df3-4003-9b3a-5d9e3db40141)

```text
ART 43. (vanaf 2026-12-11)
De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-ef8d1be09c7566dd253abf29 (context by lk-a4c49678-5016-464e-8cdb-1cc0e2d08c13)

```text
ART. 31. (vanaf 2023-08-28)
In afwijking van artikel 15, §7, in fine, gebeurt de melding voor het eerst vanaf 1 september 2023.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-106972f6665d7c325021f19f (cited by lk-a4c49678-5016-464e-8cdb-1cc0e2d08c13)

```text
ART. 2. (vanaf 2024-07-01 tot 2026-12-10)
Voor de toepassing van dit besluit wordt verstaan onder :
1° de minister : de Vlaamse minister, bevoegd voor het leefmilieu;
2° ...;
3° titel I van het Vlarem : het besluit van de Vlaamse Regering van 6 februari 1991 houdende vaststelling van het Vlaams reglement betreffende de milieuvergunning;
4° titel II van het Vlarem : het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne;
5° de toezichthouder : de toezichthouder, vermeld in het besluit van de Vlaamse Regering van 12 december 2008 tot uitvoering van titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, die het toezicht uitoefent op de toepassing van de wet van 28 december 1964 betreffende de bestrijding van de luchtverontreiniging;
6° stooktoestel : technisch toestel waarin vaste, vloeibare of gasvormige brandstof verbrand wordt om de gegenereerde warmte te gebruiken voor ruimteverwarming en optioneel voor de aanmaak van warm verbruikswater;
7° stooktoestel aangesloten als type B (open stooktoestel): een stooktoestel aangesloten op een rookgasafvoerkanaal, waarbij de verbrandingslucht ontnomen wordt uit het stooklokaal;
8° stooktoestel aangesloten als type C (gesloten stooktoestel): een stooktoestel, waarvan de verbrandingskamer gesloten is ten opzichte van het stooklokaal. De leidingen voor de aanvoer van de verbrandingslucht en de afvoer van de rookgassen en het eindstuk vormen een geheel met het toestel;
9° centraal stooktoestel : een stooktoestel met een centrale stookketel, en, optioneel, een aparte brander, waarbij de gegenereerde warmte via een geleid en gekanaliseerd transportsysteem gedistribueerd wordt naar meerdere, afzonderlijke ruimten waar deze warmte aangewend wordt om het binnenklimaat van de betreffende ruimte te conditioneren en, optioneel, naar een voorziening voor de productie van warm verbruikswater;
10° nieuw centraal stooktoestel : een centraal stooktoestel dat na de inwerkingtreding van dit besluit een van onderstaande handelingen heeft ondergaan :
a) het stooktoestel werd voor het eerst in gebruik genomen;
b) de ketel of brander van het stooktoestel werd vervangen;
c) het stooktoestel werd verbouwd;
d) het stooktoestel werd verplaatst.
11° bestaand centraal stooktoestel : een centraal stooktoestel dat niet beantwoordt aan de definitie van een nieuw centraal stooktoestel;
12° gasvormige brandstof : elke brandstof die bij een temperatuur van 15 °C onder een druk van 1 bar (0,1 MPa) in een gasvormige toestand verkeert;
13° gastoestel : een centraal stooktoestel, gevoed met gasvormige brandstof;
14° categorie : categorie waartoe een gastoestel behoort naargelang de gebruikte gasvormige brandstof en de technologische kenmerken, overeenkomstig de Europese norm EN 437 en addendum 1 - 1993;
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-e4b98a74258fdbd527757179 (context by lk-a4c49678-5016-464e-8cdb-1cc0e2d08c13)

```text
15° ...
16° ...
17° ...
18° rookgasafvoerkanaal : constructie, bedoeld voor het afvoeren van de rookgassen;
19° stooklokaal : het lokaal waarin het stooktoestel zich bevindt;
20° bouwjaar : Het bouwjaar van het toestel, bepaald uit de informatie vermeld op de kenplaat van de ketel of brander. Indien geen kenplaat aanwezig is of indien de kenplaat onleesbaar is, dan wordt het bouwjaar van het toestel afgeleid uit de factuur van plaatsing, uit het keuringsrapport of uit de technische documentatie van de ketel. Indien het bouwjaar van de ketel verschilt van het bouwjaar van de brander, wordt het bouwjaar van het stooktoestel gelijkgesteld aan het bouwjaar van de ketel;
21° rookgassen (of verbrandingsproducten) : de gasvormige uitstoot van een stooktoestel als resultaat van de verbranding, met daarin vaste, vloeibare en gasvormige emissies;
22° controleproeven omtrent de goede werking : de controleproeven, beschreven in bijlage I bij dit besluit;
23° rookindex : maat voor de zwarting van de rookgassen van een stooktoestel, gevoed met vloeibare brandstof; het getal dat met de rookindexpomp wordt gemeten tijdens de controleproeven omtrent de goede staat van werking;
24° verbrandingsrendement : het verbrandingsrendement, berekend volgens de formule van Siegert;
25° code van goede praktijk : een geheel van geschreven en publiek toegankelijke regels over de bouw, de plaatsing, de aansluiting, het gebruik en het onderhoud van stooktoestellen, met inbegrip van de
toepasselijke productnormen en de algemeen aanvaarde regels van goed vakmanschap bij de beroepscategorieën in kwestie. Als code van goede praktijk gelden in elk geval :
a) de toepasselijke bepalingen in Belgische wetten en koninklijke besluiten, en in Vlaamse decreten en besluiten;
b) de bij het Belgisch Instituut voor Normalisatie geregistreerde toepasselijke normen;
c) de toepasselijke Europese normen;
d) de regels, uitgegeven door de beroepsfederaties van de fabrikanten en distributeurs van stooktoestellen.
Bij tegenstrijdigheden is de opgegeven volgorde bepalend;
26° erkende technicus vloeibare brandstof : een technicus erkend volgens het besluit van de Vlaamse Regering tot vaststelling van het Vlaams reglement van 19 november 2010 inzake erkenningen met betrekking tot het leefmilieu, voor verbrandingscontrole en onderhoud van centrale stooktoestellen, gevoed met vloeibare brandstof;
27° erkend opleidingscentrum vloeibare brandstof : een opleidingscentrum erkend volgens het besluit van de Vlaamse Regering tot vaststelling van het Vlaams reglement van 19 november 2010 inzake erkenningen met betrekking tot het leefmilieu, voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake vloeibare brandstof;
28° erkende technicus gasvormige brandstof : een technicus erkend volgens het besluit van de Vlaamse Regering tot vaststelling van het Vlaams reglement van 19 november 2010 inzake erkenningen met betrekking tot het leefmilieu, voor verbrandingscontrole en onderhoud van centrale stooktoestellen, gevoed met gasvormige brandstof;
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-7a3b7d9c4ceabaf187d71e15 (context by lk-a4c49678-5016-464e-8cdb-1cc0e2d08c13)

```text
ART 25. (vanaf 2026-04-01)
De volgende regelgevende teksten treden in werking op 1 april 2026:
1° hoofdstuk 2 tot en met 10, 12 tot en met 14, 16 tot en met 22, 24, 28 en 29 van het decreet van 26 april 2024 tot wijziging van diverse decreten, wat betreft de implementatie van het kaderdecreet Vlaamse Handhaving van 14 juli 2023;
2° artikel 57ter van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu, ingevoegd bij decreet van 26 april 2019;
3° dit besluit, met uitzondering van artikel 18, dat in werking treedt op de dag die volgt op de bekendmaking ervan in het Belgisch Staatsblad.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-4c9897f575ba170c8670cff4 (cited by lk-a4c49678-5016-464e-8cdb-1cc0e2d08c13)

```text
ART 20. (vanaf 2026-04-01)
De volgende regelingen worden opgeheven:
1° het besluit van de Vlaamse regering van 28 april 2000 betreffende de administratieve geldboete voor het overtreden van een stakingsbevel, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 7 juli 2023;
2° het besluit van de Vlaamse Regering van 12 december 2008 tot uitvoering van titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, het laatst gewijzigd bij besluit van de Vlaamse Regering van 31 januari 2025;
3° het besluit van de Vlaamse Regering van 4 september 2009 betreffende de selectiecriteria en de vergoedings-, presentie- en reiskostenregeling van de leden van de Hoge Raad voor de Handhavingsuitvoering, gewijzigd bij het besluit van de Vlaamse Regering van 9 februari 2018;
4° het Handhavingsbesluit Ruimtelijke Ordening van 9 februari 2018, gewijzigd bij het besluit van 7 juli 2023;
5° het ministerieel besluit van 23 juli 2020 over het model tot aanvraag van een minnelijke schikking inzake ruimtelijke ordening;
6° het ministerieel besluit van 11 februari 2022 over het model tot aanvraagformulier en herstelattest inzake ruimtelijke ordening.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-9821ac0879adc3b2676e99bd (context by lk-a4c49678-5016-464e-8cdb-1cc0e2d08c13)

```text
ART 1. (vanaf 2026-04-01)
Dit besluit wordt aangehaald als: het Omgevingshandhavingsbesluit van 23 mei 2025.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-43c6bb433f894529855e947d (context by lk-a4c49678-5016-464e-8cdb-1cc0e2d08c13)

```text
§ 3. ...
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-48a8f77c2be670e3172fad99 (cited by lk-a4c49678-5016-464e-8cdb-1cc0e2d08c13)

```text
§ 4. De attesten en rapporten, bedoeld in § 1 en § 2, worden ter beschikking gehouden van de toezichthouder en voorgelegd op eenvoudig verzoek.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-6e7c86649098153e1c1f8e06 (context by lk-a4c49678-5016-464e-8cdb-1cc0e2d08c13)

```text
§ 5. De eigenaar van het toestel bezorgt een duplicaat van de attesten en rapporten, bedoeld in § 1 en § 2 aan een gebruiker.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-cd6a71735b1c71e642d60cd3 (context by lk-a4c49678-5016-464e-8cdb-1cc0e2d08c13)

```text
ART. 15. (vanaf 2024-07-01)
Afgeven en ter beschikking houden van attesten en rapporten
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-9e4b80101451184c3d1708af (cited by lk-a4c49678-5016-464e-8cdb-1cc0e2d08c13)

```text
§1. De persoon die de keuring van een nieuw centraal stooktoestel, bedoeld in artikel 7, uitvoert, overhandigt aan de eigenaar een behoorlijk ingevuld keuringsrapport en een verbrandingsattest. Een duplicaat ervan houdt hij gedurende minstens één jaar ter beschikking van de toezichthouder.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-d5a022ca93d454d31e0ef82d (context by lk-a4c49678-5016-464e-8cdb-1cc0e2d08c13)

```text
§2. De persoon die de gedeeltelijke of de volledige onderhoudsbeurt van artikel 8, 4°, heeft uitgevoerd overhandigt aan de gebruiker van het centrale stooktoestel het behoorlijk ingevulde reinigingsattest en/of het behoorlijk ingevulde verbrandingsattest. Een duplicaat ervan houdt hij gedurende minstens één jaar ter beschikking van de toezichthouder.
```

### flemish-vlarel-2010 p-2c1c256e6620333a0ccd02fe (cited by lk-f22a4af5-4e14-412a-ac37-ae9cd27ad88e, lk-0b610e80-943b-4a63-99c8-f0cfd95cb4c8, lk-6e516e57-7e44-4d32-a986-3221bf767623, lk-ee1a482c-c1b6-4391-9932-d61462887b58, lk-00f1ceb3-848c-42d5-8ac9-3ca5a18ee94f, lk-11846edc-2e71-424b-937b-9bfd65e04f6f, lk-3e88c220-be60-46c0-9677-27acf17e9432)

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

### flemish-vlarel-2010 p-9b5e68cee2f72f0f9e49c5c4 (cited by lk-f22a4af5-4e14-412a-ac37-ae9cd27ad88e, lk-4c0f421c-4df3-4003-9b3a-5d9e3db40141, lk-0b610e80-943b-4a63-99c8-f0cfd95cb4c8, lk-6e516e57-7e44-4d32-a986-3221bf767623, lk-ee1a482c-c1b6-4391-9932-d61462887b58, lk-00f1ceb3-848c-42d5-8ac9-3ca5a18ee94f, lk-11846edc-2e71-424b-937b-9bfd65e04f6f, lk-3e88c220-be60-46c0-9677-27acf17e9432)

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

### flemish-vlarel-2010 p-6c68374504d9888f251e54f2 (cited by lk-f22a4af5-4e14-412a-ac37-ae9cd27ad88e, lk-4c0f421c-4df3-4003-9b3a-5d9e3db40141, lk-0b610e80-943b-4a63-99c8-f0cfd95cb4c8, lk-6e516e57-7e44-4d32-a986-3221bf767623, lk-ee1a482c-c1b6-4391-9932-d61462887b58, lk-00f1ceb3-848c-42d5-8ac9-3ca5a18ee94f, lk-11846edc-2e71-424b-937b-9bfd65e04f6f, lk-3e88c220-be60-46c0-9677-27acf17e9432)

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

### flemish-vlarel-2010 p-eeeb36bf7260f9a9679f5e85 (context by lk-f22a4af5-4e14-412a-ac37-ae9cd27ad88e, lk-0b610e80-943b-4a63-99c8-f0cfd95cb4c8, lk-11846edc-2e71-424b-937b-9bfd65e04f6f)

```text
b) per bijkomende discipline | 25 euro
- koeltechnisch bedrijf | 100 euro
- bedrijf voor brandbeveiligingsapparatuur | 100 euro
```

### flemish-vlarel-2010 p-44cb3ed30a162be9018d15e8 (context by lk-f22a4af5-4e14-412a-ac37-ae9cd27ad88e)

```text
§ 9. ...
```

### flemish-vlarel-2010 p-7854467f0543ccb3765985b2 (cited by lk-f22a4af5-4e14-412a-ac37-ae9cd27ad88e)

```text
ART. 16. (vanaf 2024-07-01)
...
```

### flemish-vlarel-2010 p-46b3e575b85bf330373e3693 (context by lk-f22a4af5-4e14-412a-ac37-ae9cd27ad88e)

```text
ART. 23. (vanaf 2024-07-01)
...
```

### flemish-vlarel-2010 p-43463ff6f165fdd432007663 (context by lk-f22a4af5-4e14-412a-ac37-ae9cd27ad88e)

```text
ART. 4. (vanaf 2025-03-02 tot 2026-12-31)
```

### flemish-vlarel-2010 p-32af783b4909785f1322ab00 (cited by lk-f22a4af5-4e14-412a-ac37-ae9cd27ad88e, lk-0b610e80-943b-4a63-99c8-f0cfd95cb4c8)

```text
§ 1. Voor de toepassing van dit besluit wordt verstaan onder :
1° wet Geluidshinder : de wet van 18 juli 1973 betreffende de bestrijding van de geluidshinder;
2° decreet Milieubeleid : het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
3° ...;
4° titel II van het VLAREM : het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne;
5° besluit inzake het onderhoud en nazicht van centrale stooktoestellen : het besluit van de Vlaamse Regering van 8 december 2006 betreffende het onderhoud en het nazicht van stooktoestellen voor verwarming van gebouwen of voor de aanmaak van warm verbruikswater;
6° het departement: het Departement Omgeving;
7° ...
8° ...
9° ...
10° ...
11°...
12° ...
13° ...
14° ...
15° het één-loket : het ondernemingsloket, vermeld in het besluit van de Vlaamse Regering van 11 december 2009 tot gedeeltelijke omzetting van artikel 6 en 8 van Richtlijn 2006/123/EG van het Europees Parlement en de Raad van 12 december 2006 betreffende diensten op de interne markt;
16° de minister : de Vlaamse minister, bevoegd voor het leefmilieu en het waterbeleid;
17° gebruik van de erkenning : het uitvoeren van bepaalde werkzaamheden of keuringen, het uitoefenen van bepaalde functies, het verstrekken van opleidingen, het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses waarvoor de erkenning geldt;
18° referentielaboratorium : geaccrediteerde organisatie of internationaal of nationaal erkende organisatie die voldoet aan de eisen van ISO/IEC 17043 en die programma's van geschiktheidsbeproeving organiseert voor de laboratoria, vermeld in artikel 6, 5°, voor een gedeelte van een pakket of een volledig pakket als vermeld in bijlage 3, die bij dit besluit is gevoegd, in voorkomend geval op concentratieniveaus die door de minister vastgelegd kunnen worden;
19° drinkwater : water, bestemd voor menselijke consumptie, als vermeld in het artikel 2.1.2. van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018;
```

### flemish-vlarel-2010 p-12ac68192c4242feb91982df (cited by lk-f22a4af5-4e14-412a-ac37-ae9cd27ad88e, lk-0b610e80-943b-4a63-99c8-f0cfd95cb4c8, lk-ee1a482c-c1b6-4391-9932-d61462887b58)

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

### flemish-vlarel-2010 p-f74e9e4c95cd430f64135d4a (cited by lk-f22a4af5-4e14-412a-ac37-ae9cd27ad88e, lk-0b610e80-943b-4a63-99c8-f0cfd95cb4c8, lk-ee1a482c-c1b6-4391-9932-d61462887b58)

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

### flemish-vlarel-2010 p-7fc6019a34d12a819c34a36c (context by lk-f22a4af5-4e14-412a-ac37-ae9cd27ad88e, lk-0b610e80-943b-4a63-99c8-f0cfd95cb4c8, lk-ee1a482c-c1b6-4391-9932-d61462887b58)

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

### flemish-vlarel-2010 p-d62194cccf309d6badd7ce17 (context by lk-f22a4af5-4e14-412a-ac37-ae9cd27ad88e, lk-ee1a482c-c1b6-4391-9932-d61462887b58, lk-00f1ceb3-848c-42d5-8ac9-3ca5a18ee94f)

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

### flemish-vlarel-2010 p-90dca65d0595dbe20a64e255 (cited by lk-f22a4af5-4e14-412a-ac37-ae9cd27ad88e, lk-4c0f421c-4df3-4003-9b3a-5d9e3db40141, lk-ee1a482c-c1b6-4391-9932-d61462887b58, lk-00f1ceb3-848c-42d5-8ac9-3ca5a18ee94f)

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

### flemish-vlarel-2010 p-8cf2fac7aba6445c6e654217 (cited by lk-f22a4af5-4e14-412a-ac37-ae9cd27ad88e, lk-4c0f421c-4df3-4003-9b3a-5d9e3db40141, lk-ee1a482c-c1b6-4391-9932-d61462887b58, lk-00f1ceb3-848c-42d5-8ac9-3ca5a18ee94f)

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

### flemish-vlarel-2010 p-880b45f9edff0c1fba40ae8a (context by lk-f22a4af5-4e14-412a-ac37-ae9cd27ad88e)

```text
ART. 4. (vanaf 2027-01-01)
```

### flemish-vlarel-2010 p-10feb13475555b3adcffdb45 (cited by lk-f22a4af5-4e14-412a-ac37-ae9cd27ad88e, lk-0b610e80-943b-4a63-99c8-f0cfd95cb4c8)

```text
§ 1. Voor de toepassing van dit besluit wordt verstaan onder :
1° wet Geluidshinder : de wet van 18 juli 1973 betreffende de bestrijding van de geluidshinder;
2° decreet Milieubeleid : het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
3° ...;
4° titel II van het VLAREM : het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne;
5° besluit inzake het onderhoud en nazicht van centrale stooktoestellen : het besluit van de Vlaamse Regering van 8 december 2006 betreffende het onderhoud en het nazicht van stooktoestellen voor verwarming van gebouwen of voor de aanmaak van warm verbruikswater;
6° het departement: het Departement Omgeving;
7° ...
8° ...
9° ...
10° ...
11°...
12° ...
13° ...
14° ...
15° het één-loket : het ondernemingsloket, vermeld in het besluit van de Vlaamse Regering van 11 december 2009 tot gedeeltelijke omzetting van artikel 6 en 8 van Richtlijn 2006/123/EG van het Europees Parlement en de Raad van 12 december 2006 betreffende diensten op de interne markt;
16° de minister : de Vlaamse minister, bevoegd voor het leefmilieu en het waterbeleid;
17° gebruik van de erkenning : het uitvoeren van bepaalde werkzaamheden of keuringen, het uitoefenen van bepaalde functies, het verstrekken van opleidingen, het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses waarvoor de erkenning geldt;
18° referentielaboratorium : geaccrediteerde organisatie of internationaal of nationaal erkende organisatie die voldoet aan de eisen van ISO/IEC 17043 en die programma's van geschiktheidsbeproeving organiseert voor de laboratoria, vermeld in artikel 6, 5°, voor een gedeelte van een pakket of een volledig pakket als vermeld in bijlage 3, die bij dit besluit is gevoegd, in voorkomend geval op concentratieniveaus die door de minister vastgelegd kunnen worden;
19° drinkwater : water, bestemd voor menselijke consumptie, als vermeld in het artikel 2.1.2. van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018;
```

### flemish-vlarel-2010 p-2bdcd3c7fe1ec29387601495 (cited by lk-f22a4af5-4e14-412a-ac37-ae9cd27ad88e, lk-0b610e80-943b-4a63-99c8-f0cfd95cb4c8, lk-ee1a482c-c1b6-4391-9932-d61462887b58)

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

### flemish-vlarel-2010 p-dd21ee0031dfe004fad89eaa (cited by lk-f22a4af5-4e14-412a-ac37-ae9cd27ad88e, lk-0b610e80-943b-4a63-99c8-f0cfd95cb4c8, lk-ee1a482c-c1b6-4391-9932-d61462887b58)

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

### flemish-vlarel-2010 p-70776ac28a89af87a215d368 (context by lk-f22a4af5-4e14-412a-ac37-ae9cd27ad88e, lk-0b610e80-943b-4a63-99c8-f0cfd95cb4c8, lk-ee1a482c-c1b6-4391-9932-d61462887b58)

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

### flemish-central-heating-maintenance-decree-2006-12-08 p-69aadf019756ac9b460fd406 (cited by lk-f22a4af5-4e14-412a-ac37-ae9cd27ad88e)

```text
29° erkend opleidingscentrum gasvormige brandstof : een opleidingscentrum erkend volgens het besluit van de Vlaamse Regering tot vaststelling van het Vlaams reglement van 19 november 2010 inzake erkenningen met betrekking tot het leefmilieu, voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake gasvormige brandstof;
30° ...;
31° ...;
32° reinigingsattest: het attest dat opgemaakt wordt na het beëindigen van de reinigingsbeurt van het centrale stooktoestel of het rookgasafvoerkanaal;
33° verbrandingsattest: het attest dat opgemaakt wordt na de verbrandingscontrole van het centrale stooktoestel;
34° keuringsrapport: het rapport dat opgemaakt wordt na de keuring voor de eerste ingebruikname van het centrale stooktoestel;
35° ...;
36° ...;
37° schoorsteenveger : persoon, die vakbekwaam is in het reinigen en controleren van het rookgasafvoerkanaal van een stooktoestel;
38° geschoolde vakman : persoon die vakbekwaam is in het onderhouden van een centraal stooktoestel, gevoed met vaste brandstof;
39° energieaudit : audit uitgevoerd conform het besluit van de Vlaamse Regering van 11 januari 2008 houdende de invoering van het energieprestatiecertificaat residentiële gebouwen bij verkoop en verhuur en de uitvoering van de energieaudit;
40° gebouw : een overdekte constructie met muren waarvoor energie gebruikt wordt om het binnenklimaat te regelen;
41° nominaal vermogen : het maximale verwarmingsvermogen, uitgedrukt in kW, dat door de fabrikant voor continu gebruik is aangegeven en gegarandeerd, waarbij het door hem aangegeven nuttig rendement wordt gehaald.
42° niet-premix-brander: een brander waarbij maar een deel van de verbrandingslucht gemengd wordt met de brandstof vóór de aanvang van de verbranding;
43° premix-brander: een brander waarbij alle verbrandingslucht gemengd wordt met de brandstof vóór de aanvang van de verbranding;
44° ketel met ventilatorbrander: een ketel met brander die los van de verwarmingsketel verkocht mag worden, waarbij de verbrandingslucht wordt aangevoerd met behulp van een ventilator. De ketel beantwoordt aan de norm EN 676 voor gasvormige brandstoffen en aan de norm EN 267 voor vloeibare brandstoffen;
45° toestel type B1: toestel type B uitgerust met een valwindafleider/trekonderbreker, dat zijn verbrandingslucht haalt uit het lokaal waar het geplaatst is en dat aangesloten dient te worden op een leiding voor de afvoer voor verbrandingsgassen met natuurlijke trek.
.
```

### flemish-vlarel-2010 p-f6c6164ef053fcbf5348a2cc (context by lk-f22a4af5-4e14-412a-ac37-ae9cd27ad88e)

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

### flemish-vlarel-2010 p-249bc6a48b44d16b96006a10 (cited by lk-f22a4af5-4e14-412a-ac37-ae9cd27ad88e, lk-4c0f421c-4df3-4003-9b3a-5d9e3db40141)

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

### flemish-vlarel-2010 p-418a79f396dce43d026840f9 (cited by lk-f22a4af5-4e14-412a-ac37-ae9cd27ad88e, lk-4c0f421c-4df3-4003-9b3a-5d9e3db40141)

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

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-8e4e9c2364a21f1ef45e9a50 (context by lk-4c0f421c-4df3-4003-9b3a-5d9e3db40141)

```text
ART 41. (vanaf 2026-12-11)
In artikel 1, 1° van Bijlage 3 bij het besluit van de Vlaamse Regering van 23 mei 2025 over de omgevingshandhaving wordt tussen de zinsnede “titel III” en de zinsnede “van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid” de zinsnede “titel IX” ingevoegd.
BIJLAGE 1 (vanaf 2026-12-11)
Vervanging van bijlage 2.5.3.1 bij het besluit van de Vlaamse Regering tot wijziging van het besluit van de Vlaamse regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne
Bijlage 2.5.3.1. Luchtkwaliteitsnormen
Afdeling 1. Grenswaarden voor de bescherming van de gezondheid van de mens
Tabel 1. Grenswaarden voor de bescherming van de gezondheid van de mens die uiterlijk op 1 januari 2030 moeten zijn bereikt
middelingstijd | grenswaarde
PM2,5
1 dag | mag niet vaker dan 18 keer per kalenderjaar worden 25 μg/m3 overschreden
kalenderjaar | 10 µg/m³
PM10
1 dag | mag niet vaker dan 18 keer per kalenderjaar worden 45 μg/m3 overschreden
kalenderjaar | 20 μg/m3
stikstofdioxide (NO2)
1 uur | mag niet vaker dan 3 keer per kalenderjaar worden 200 μg/m3 overschreden
1 dag | mag niet vaker dan 18 keer per kalenderjaar worden 50 µg/m3 overschreden
kalenderjaar | 20 μg/m3
zwaveldioxide (SO2)
1 uur | mag niet vaker dan 3 keer per kalenderjaar worden 350 μg/m3 overschreden
```

### flemish-vlarel-2010 p-adf5222c998169ea3903e6c8 (cited by lk-4c0f421c-4df3-4003-9b3a-5d9e3db40141, lk-0b610e80-943b-4a63-99c8-f0cfd95cb4c8, lk-9ad43caf-ba81-43a6-a6f8-fce9bbafdb9e)

```text
d) laboratorium in de discipline bodem, deeldomein bemesting, de discipline mest en de discipline diervoeder, voor het nemen van monsters en het uitvoeren van analyses op bodem, meststoffen en diervoeders in het kader van het Mestdecreet en de uitvoeringsbesluiten ervan, voor een of meer van de pakketten, vermeld in bijlage 3, 4°, die bij dit besluit is gevoegd;
e) laboratorium in de discipline afvalstoffen en andere materialen voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses ter uitvoering van titel II en III van het VLAREM en het Materialendecreet en de uitvoeringsbesluiten ervan, voor een of meer van de pakketten, vermeld in bijlage 3, 5°, die bij dit besluit is gevoegd;
f) laboratorium in de discipline bodem, deeldomein bodemsanering, voor het uitvoeren van analyses op bodem ter uitvoering van het Bodemdecreet en zijn uitvoeringsbesluiten en de toepassing van die analyses ter uitvoering van titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 6°, die bij dit besluit is gevoegd;
6° bodemsaneringsdeskundigen : bodemsaneringsdeskundigen als vermeld in het Bodemdecreet, van type 1 of type 2 :
Een bodemsaneringsdeskundige van type 1 kan de volgende taken uitvoeren in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan :
a) het leiden van de uitvoering van een oriënterend bodemonderzoek;
b) het voorstellen en het leiden van de uitvoering van voorzorgsmaatregelen en veiligheidsmaatregelen, voor zover die maatregelen geen grondwateronttrekkingen omvatten;
c) het leiden van het opstellen van een technisch verslag;
d) het leiden van het opstellen van een studie van de ontvangende grond;
e) het opstellen van een evaluatierapport als vermeld in artikel 78 van het Bodemdecreet.
Een bodemsaneringsdeskundige van type 2 kan alle taken uitvoeren die in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan aan een bodemsaneringsdeskundige zijn toegewezen;
7° bedrijven :
a) boorbedrijf met betrekking tot een of meer van de volgende disciplines, waarbij de boringen die uitgevoerd worden in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan, funderingsboringen, draineringen, handboringen en horizontale boringen voor zover die niet vergunningsplichtig zijn, worden uitgesloten van het toepassingsgebied van deze disciplines :
1) bemalingen, met inbegrip van proefbemalingen als vermeld in rubriek 53.1, 1°, van de indelingslijst, die is opgenomen in bijlage 1 bij titel II van het VLAREM;
2) andere grondwaterwinningen : andere grondwaterwinningen dan de grondwaterwinningen, vermeld in punt 1) en beperkt tot een diepte van minder dan 500 meter onder het maaiveld;
3) stabiliteitsboringen en geotechnische boringen, met uitzondering van stabiliteitsboringen en geotechnische boringen als vermeld in rubriek 55.2 en 55.3 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet Milieubeleid;
4) verticale boringen:
a) verticale boringen als vermeld in rubriek 55.1 van de indelingslijst die is opgenomen in bijlage 1 bij titel II van het VLAREM, met uitzondering van de boringen, vermeld in punt 3);
b) boringen die vallen onder de uitzondering, vermeld in rubriek 55.1 van de indelingslijst die is opgenomen in bijlage 1 bij titel II van het VLAREM, met uitzondering van de boringen, vermeld in punt 3);
5) andere boringen : andere boringen dan de boringen, vermeld in punt 1) tot en met 4);
```

### flemish-vlarel-2010 p-14aee1e494f1d917ca142080 (context by lk-4c0f421c-4df3-4003-9b3a-5d9e3db40141)

```text
d) laboratorium in de discipline bodem, deeldomein bemesting, de discipline mest en de discipline diervoeder, voor het nemen van monsters en het uitvoeren van analyses op bodem, meststoffen en diervoeders in het kader van het Mestdecreet en de uitvoeringsbesluiten ervan, voor een of meer van de pakketten, vermeld in bijlage 3, 4°, die bij dit besluit is gevoegd;
e) laboratorium in de discipline afvalstoffen en andere materialen voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses ter uitvoering van titel II en III van het VLAREM en het Materialendecreet en de uitvoeringsbesluiten ervan, voor een of meer van de pakketten, vermeld in bijlage 3, 5°, die bij dit besluit is gevoegd;
f) laboratorium in de discipline bodem, deeldomein bodemsanering, voor het uitvoeren van analyses op bodem ter uitvoering van het Bodemdecreet en zijn uitvoeringsbesluiten en de toepassing van die analyses ter uitvoering van titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 6°, die bij dit besluit is gevoegd;
6° bodemsaneringsdeskundigen : bodemsaneringsdeskundigen als vermeld in het Bodemdecreet, van type 1 of type 2 :
Een bodemsaneringsdeskundige van type 1 kan de volgende taken uitvoeren in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan :
a) het leiden van de uitvoering van een oriënterend bodemonderzoek;
b) het voorstellen en het leiden van de uitvoering van voorzorgsmaatregelen en veiligheidsmaatregelen, voor zover die maatregelen geen grondwateronttrekkingen omvatten;
c) het leiden van het opstellen van een technisch verslag;
d) het leiden van het opstellen van een studie van de ontvangende grond;
e) het opstellen van een evaluatierapport als vermeld in artikel 78 van het Bodemdecreet.
Een bodemsaneringsdeskundige van type 2 kan alle taken uitvoeren die in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan aan een bodemsaneringsdeskundige zijn toegewezen;
7° bedrijven :
a) boorbedrijf met betrekking tot een of meer van de volgende disciplines, waarbij de boringen die uitgevoerd worden in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan, funderingsboringen, draineringen, handboringen en horizontale boringen voor zover die niet vergunningsplichtig zijn, worden uitgesloten van het toepassingsgebied van deze disciplines :
1) bemalingen, met inbegrip van proefbemalingen als vermeld in rubriek 53.1, 1°, van de indelingslijst, die is opgenomen in bijlage 1 bij titel II van het VLAREM;
2) andere grondwaterwinningen : andere grondwaterwinningen dan de grondwaterwinningen, vermeld in punt 1) en beperkt tot een diepte van minder dan 500 meter onder het maaiveld;
3) stabiliteitsboringen en geotechnische boringen, met uitzondering van stabiliteitsboringen en geotechnische boringen als vermeld in rubriek 55.2 en 55.3 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet Milieubeleid;
4) verticale boringen:
a) verticale boringen als vermeld in rubriek 55.1 van de indelingslijst die is opgenomen in bijlage 1 bij titel II van het VLAREM, met uitzondering van de boringen, vermeld in punt 3);
b) boringen die vallen onder de uitzondering, vermeld in rubriek 55.1 van de indelingslijst die is opgenomen in bijlage 1 bij titel II van het VLAREM, met uitzondering van de boringen, vermeld in punt 3);
5) andere boringen : andere boringen dan de boringen, vermeld in punt 1) tot en met 4);
```

### flemish-vlarel-2010 p-ae87c213ab2f86a7df251f40 (context by lk-4c0f421c-4df3-4003-9b3a-5d9e3db40141, lk-9ad43caf-ba81-43a6-a6f8-fce9bbafdb9e)

```text
f) laboratorium in de discipline bodem, deeldomein bodemsanering, voor het uitvoeren van analyses op bodem ter uitvoering van het Bodemdecreet en zijn uitvoeringsbesluiten en de toepassing van die analyses ter uitvoering van titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 6°, die bij dit besluit is gevoegd;
6° bodemsaneringsdeskundigen : bodemsaneringsdeskundigen als vermeld in het Bodemdecreet, van type 1 of type 2 :
Een bodemsaneringsdeskundige van type 1 kan de volgende taken uitvoeren in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan :
a) het leiden van de uitvoering van een oriënterend bodemonderzoek;
b) het voorstellen en het leiden van de uitvoering van voorzorgsmaatregelen en veiligheidsmaatregelen, voor zover die maatregelen geen grondwateronttrekkingen omvatten;
c) het leiden van het opstellen van een technisch verslag;
d) het leiden van het opstellen van een studie van de ontvangende grond;
e) het opstellen van een evaluatierapport als vermeld in artikel 78 van het Bodemdecreet.
Een bodemsaneringsdeskundige van type 2 kan alle taken uitvoeren die in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan aan een bodemsaneringsdeskundige zijn toegewezen;
7° bedrijven :
a) boorbedrijf met betrekking tot een of meer van de volgende disciplines, waarbij de boringen die uitgevoerd worden in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan, funderingsboringen, draineringen, handboringen en horizontale boringen voor zover die niet vergunningsplichtig zijn, worden uitgesloten van het toepassingsgebied van deze disciplines :
1) bemalingen, met inbegrip van proefbemalingen als vermeld in rubriek 53.1, 1°, van de indelingslijst, die is opgenomen in bijlage 1 bij titel II van het VLAREM;
2) andere grondwaterwinningen : andere grondwaterwinningen dan de grondwaterwinningen, vermeld in punt 1) en beperkt tot een diepte van minder dan 500 meter onder het maaiveld;
3) stabiliteitsboringen en geotechnische boringen, met uitzondering van stabiliteitsboringen en geotechnische boringen als vermeld in rubriek 55.2 en 55.3 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet Milieubeleid;
4) verticale boringen:
a) verticale boringen als vermeld in rubriek 55.1 van de indelingslijst die is opgenomen in bijlage 1 bij titel II van het VLAREM, met uitzondering van de boringen, vermeld in punt 3);
b) boringen die vallen onder de uitzondering, vermeld in rubriek 55.1 van de indelingslijst die is opgenomen in bijlage 1 bij titel II van het VLAREM, met uitzondering van de boringen, vermeld in punt 3);
5) andere boringen : andere boringen dan de boringen, vermeld in punt 1) tot en met 4);
De houders van een erkenning in een van de disciplines, vermeld in het eerste lid, 7°, a), zijn ook erkend voor de aanleg, wijziging en verbouwing van peilputten.
b) koeltechnisch bedrijf als vermeld in artikel 5.16.3.3, § 1bis, of artikel 6.8.1.1 van titel II van het VLAREM;
```

### flemish-dabm-decree-1995 p-604e200e6306738d62c52e30 (context by lk-4c0f421c-4df3-4003-9b3a-5d9e3db40141)

```text
§ 4. De voorwaarden die door de bevoegde overheid aan de toelating verbonden worden, worden beschouwd als de voorwaarden, vermeld in artikel 72 van het decreet van 25 april 2014 betreffende de omgevingsvergunning.
```

### flemish-dabm-decree-1995 p-68e436eac444aa388c2eb20a (cited by lk-4c0f421c-4df3-4003-9b3a-5d9e3db40141)

```text
ART. 5.6.1. (vanaf 2017-02-23)
De bepalingen van dit hoofdstuk zijn van toepassing op de erkenningen voorgeschreven bij of krachtens titel V en de andere titels van dit decreet, voor zover die titels naar de toepassing van de bepalingen van dit hoofdstuk verwijzen.
De bepalingen van dit hoofdstuk zijn ook van toepassing op de erkenningen, voorgeschreven bij of krachtens andere wetten en decreten, voor zover die wetten en decreten naar de toepassing van de bepalingen van dit hoofdstuk verwijzen.
```

### flemish-dabm-decree-1995 p-ae1f15c2a2ed519e71cc5bb5 (context by lk-4c0f421c-4df3-4003-9b3a-5d9e3db40141)

```text
ART. 5.6.2. (vanaf 2017-02-23)
De uitoefening van bepaalde functies, het verstrekken van opleidingen, het nemen van monsters en de uitvoering van metingen, beproevingen en analyses door rechtspersonen of natuurlijke personen kan afhankelijk worden gemaakt van het voorafgaand verkrijgen van een erkenning.
De erkenningen, vermeld in het eerste lid, worden op grond van de aard ervan in categorieën ingedeeld.
De rechtspersonen of natuurlijke personen die in het bezit zijn van een bepaalde titel die door de Vlaamse overheid of door een door haar erkende organisatie is uitgereikt, krijgen van rechtswege een erkenning als vermeld in het eerste lid.
Rechtspersonen of natuurlijke personen die in het bezit zijn van een bepaalde titel die in een andere lidstaat van de Europese Economische Ruimte of in België is uitgereikt door een andere overheid of organisatie dan de overheid of organisatie, vermeld in het derde lid, en waarvan ten aanzien van een bepaalde erkenning voorafgaandelijk de gelijkwaardigheid is vastgesteld, krijgen van rechtswege een erkenning als vermeld in het eerste lid.
In afwijking van het eerste lid kan bij een tijdelijke en incidentele uitoefening van de erkenningsplichtige handelingen, vermeld in het eerste lid, voor een persoon die niet is gevestigd in het Vlaamse Gewest alleen een voorafgaande kennisgeving worden vereist. Die procedure wordt ingesteld op voorwaarde dat door de aard van de specifieke handelingen een tijdelijke en incidentele uitoefening in redelijkheid mogelijk is en de voorwaarden alleen betrekking hebben op het bezit van beroepskwalificaties.
De Vlaamse Regering bepaalt voor welke functies, opleidingen en handelingen als vermeld in het eerste lid, de erkenningsplicht en, in voorkomend geval, de kennisgevingsplicht, vermeld in het vijfde lid, geldt. Ze stelt tevens de nadere regels vast met het oog op de uitvoering van de bepalingen van de leden 2 tot en met 5.
```

### flemish-dabm-decree-1995 p-962389b581952e79fff3a6cf (context by lk-4c0f421c-4df3-4003-9b3a-5d9e3db40141)

```text
§2. In deze titel wordt verstaan onder:
1° emissieplafond: de emissiereductie die ten minste moet worden bereikt in een vooropgesteld kalenderjaar, weergegeven als een percentage van de totale vrijgekomen emissies tijdens het referentiejaar 2005;
2° emissiereductieprogramma: een programma ter beheersing van de luchtverontreiniging om de vastgelegde emissieplafonds tijdig te behalen;
3° gebied: geografisch afgebakende zone met een verhoogde luchtverontreiniging;
4° gevoelige bevolkingsgroepen en kwetsbare groepen: de bevolkingsgroepen die permanent of tijdelijk gevoeliger of kwetsbaarder zijn voor de gevolgen van luchtverontreiniging dan de gemiddelde bevolking, vanwege specifieke kenmerken die de gevolgen van blootstelling voor de gezondheid groter maken of omdat zij een hogere gevoeligheid of een lagere drempelwaarde voor gezondheidseffecten hebben of minder goed in staat zijn zichzelf te beschermen;
5° kortetermijnactieplan: een plan met noodmaatregelen die op korte termijn moeten worden genomen om het onmiddellijke risico of de duur van de overschrijding van de alarmdrempels te verminderen;
6° exploitant: de natuurlijke persoon of rechtspersoon die een ingedeelde inrichting exploiteert of voor de rekening van wie ze wordt geëxploiteerd;
7° luchtkwaliteitsnormen: de grenswaarden, de streefwaarden, de verplichting om de gemiddelde blootstelling te verminderen, de concentratiedoelstellingen voor gemiddelde blootstelling, de kritieke niveaus, de alarmdrempels, de informatiedrempels en de langetermijndoelstellingen;
8° luchtkwaliteitsplan: een plan met beleidslijnen en maatregelen om de grenswaarden, streefwaarden of verplichtingen om de gemiddelde blootstelling te verminderen na te leven als die worden overschreden;
9° luchtverontreiniging: de verontreiniging, vermeld in artikel 1.1.2, §1, 5°, van de atmosfeer;
10° routekaart inzake luchtkwaliteit: een luchtkwaliteitsplan dat is vastgesteld vóór het tijdstip waarop aan de grenswaarden en streefwaarden moet worden voldaan, met beleidslijnen en maatregelen om uiterlijk op dat tijdstip aan die grenswaarden en streefwaarden te voldoen;
11° sector: een categorie van economische en maatschappelijke activiteiten die bijdragen aan luchtverontreiniging;
12° verontreinigende stof: een stof die zich in de lucht bevindt en die waarschijnlijk schadelijke gevolgen voor de gezondheid van de mens of het milieu heeft;
13° VMM: de Vlaamse Milieumaatschappij, opgericht bij artikel 10.2.1.
```

### flemish-dabm-decree-1995 p-38040630e4c3320c10889f11 (cited by lk-4c0f421c-4df3-4003-9b3a-5d9e3db40141)

```text
ART 9.1.2. (vanaf 2026-12-11)
Deze titel is van toepassing op het luchtbeleid, vermeld in artikel 9.1.3, in het Vlaamse Gewest.
```

### flemish-dabm-decree-1995 p-5a17b277c0b6a84cc32ff512 (context by lk-4c0f421c-4df3-4003-9b3a-5d9e3db40141)

```text
ART 9.1.3. (vanaf 2026-12-11)
Het luchtbeleid streeft naar een luchtkwaliteit die niet schadelijk is voor de gezondheid van de mens, de natuurlijke ecosystemen en de biodiversiteit, en komt tegemoet aan de behoefte van de huidige generaties zonder de mogelijkheden van de toekomstige generaties om aan hun behoefte te voldoen, in het gedrang te brengen.
```

### flemish-dabm-decree-1995 p-ebd9895ec43c0ff1a8919df6 (context by lk-4c0f421c-4df3-4003-9b3a-5d9e3db40141)

```text
ART. 16.1.1. (vanaf 2026-12-03)
```

### flemish-dabm-decree-1995 p-18f7012c02dd98eb36529b3b (cited by lk-4c0f421c-4df3-4003-9b3a-5d9e3db40141)

```text
§1. De bepalingen van deze titel zijn van toepassing op de hiernavolgende wetten en decreten, wat betreft de bevoegdheden van het Vlaamse Gewest, met inbegrip van de uitvoeringsbesluiten ervan en de verplichtingen opgelegd krachtens de volgende wetten en decreten en de uitvoeringsbesluiten ervan :
1° alle titels van dit decreet, met uitzondering van titel I - Algemene bepalingen, titel II - Besluitvorming en inspraak, titel X - Agentschappen, titel XI - Strategische Adviesraden en titel VIII - Klimaat;
2° het Boswetboek van 19 december 1854;
3° de wet van 1 juli 1954 op de riviervisserij;
4° de Jachtwet van 28 februari 1882;
5° de wet van 28 december 1964 betreffende de bestrijding van de luchtverontreiniging;
5° /1 de wet van 28 december 1967 betreffende de onbevaarbare waterlopen;
5°/2 de wet van 24 december 1970 betreffende de te nemen veiligheidsmaatregelen bij de oprichting en bij de exploitatie van gasdistributie-installaties;
6° de wet van 26 maart 1971 op de bescherming van de oppervlaktewateren tegen verontreiniging;
6°/1 ...;
7° de wet van 12 juli 1973 op het natuurbehoud;
8° de wet van 18 juli 1973 betreffende de bestrijding van de geluidshinder;
9° de wet van 10 januari 1977 houdende regeling van de schadeloosstelling voor schade veroorzaakt door het winnen en het pompen van grondwater;
10° het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen;
11° de wet van 28 juli 1981 houdende goedkeuring van de Overeenkomst inzake de internationale handel in bedreigde in het wild levende dier- en plantensoorten, en van de Bijlagen, opgemaakt te Washington op 3 maart 1973;
12° het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer;
13° ...;
13°bis de wet van 12 juli 1985 betreffende de bescherming van de mens en van het leefmilieu tegen de schadelijke effecten en de hinder van niet-ioniserende stralingen, infrasonen en ultrasonen;
14° het Bosdecreet van 13 juni 1990;
15° het Jachtdecreet van 24 juli 1991;
```

### flemish-dabm-decree-1995 p-1d3376743d25e79b5f130537 (context by lk-4c0f421c-4df3-4003-9b3a-5d9e3db40141)

```text
16° het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu;
17° het decreet van 4 april 2003 betreffende de oppervlaktedelfstoffen;
17° bis het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018, wat betreft artikel 1.3.1.1, artikel 1.3.2.2 tot en met 1.3.3.3.1, artikel 1.7.3.3, artikel 1.7.5.4, afdeling 2, van hoofdstuk VI van titel II en hoofdstuk 2 van titel III;
18° het decreet van 27 oktober 2006 betreffende de bodemsanering en de bodembescherming;
19° het decreet van 22 december 2006 houdende de bescherming van water tegen de verontreiniging door nitraten uit agrarische bronnen, met behoud van de toepassing van artikel 61, § 2, van dat decreet;
19°bis het decreet van 8 mei 2009 betreffende de diepe ondergrond;
19° ter : het decreet van 25 april 2014 betreffende de omgevingsvergunning voor zover het projecten betreft bedoeld in artikel 5, 1°, c, en 2°, b.
20° het Energiedecreet van 8 mei 2009, wat artikel 4.1.11/8 betreft;
21° het decreet van 8 februari 2013 houdende duurzaam gebruik van pesticiden in het Vlaamse Gewest;
22° het decreet van 28 maart 2014 betreffende de preventie, surveillance en bestrijding van ziekten bij in het wild levende dieren;
23° het decreet van 21 december 2018 houdende de luchtkwaliteit in het binnenmilieu van voertuigen;
24° het decreet van 26 januari 2024 over de programmatische aanpak stikstof;
25° het decreet van 3 juli 2026 over afwijkingen op de omgevingsvergunningsplicht, omgevingsmelding en andere toelatingen in geval van een defensiegerelateerde uitzonderingssituatie, voor zover ze betrekking hebben op een aangelegenheid die geregeld wordt door de overige regelgeving die valt onder het toepassingsgebied van deze titel;
25° het decreet van 30 oktober 2026 over de vermindering van methaanemissies in de energiesector.
Hoofdstuk IV, afdeling III en V, van deze titel is van toepassing op hoofdstuk VI van het decreet van 15 juli 2016 betreffende het integraal handelsvestigingsbeleid.
De bepalingen van deze titel zijn ook van toepassing op de milieuregelgeving van de Europese Unie en de internationale milieuregelgeving, die de Vlaamse Regering bepaalt, alsook op de door of krachtens de voormelde regelgeving uitgevaardigde bepalingen en opgelegde verplichtingen, wat betreft de bevoegdheden van het Vlaamse Gewest.
```

### flemish-dabm-decree-1995 p-47126fdacf5c534d081f08c9 (context by lk-4c0f421c-4df3-4003-9b3a-5d9e3db40141)

```text
[HOOFDSTUK IV STEUNPROGRAMMA'S VOOR DE TOEPASSING VAN FLEXIBILITEITSMECHANISMEN (ing. decr. 14 februari 2014, art. 20, I: 6 mei 2014)]
[AFDELING 1 ALGEMENE BEPALING (ing. decr. 14 februari 2014, art. 21, I: 6 mei 2014)]
8.4.1.
8.4.1. (06/05/2014 - ...)
[AFDELING 2 HOOGTE VAN DE TEGEMOETKOMING (ing. decr. 14 februari 2014, art. 23, I: 6 mei 2014)]
8.4.2.
8.4.2. (06/05/2014 - ...)
8.4.3.
8.4.3. (06/05/2014 - ...)
[HOOFDSTUK V SANCTIES (ing. decr. 14 februari 2014, art. 26, I: 6 mei 2014)]
8.5.1.
8.5.1. (10/05/2026 - ...)
8.5.2.
8.5.2. (06/05/2014 - ...)
8.5.3.
8.5.3. (06/05/2014 - ...)
8.5.3bis.
8.5.3bis. (10/05/2026 - ...)
8.5.4.
8.5.4. (10/05/2026 - ...)
```

### flemish-dabm-decree-1995 p-671503c436b526301d23d902 (cited by lk-4c0f421c-4df3-4003-9b3a-5d9e3db40141)

```text
8.5.5.
8.5.5. (06/05/2014 - ...)
TITEL IX LUCHT
Hoofdstuk I. Algemene bepalingen
9.1.1.
9.1.2.
9.1.3.
9.1.4.
Hoofdstuk II. Kortetermijnactieplan
9.2.1.
Hoofdstuk III. Luchtbeleidsplan
9.3.1.
9.3.2.
9.3.3.
9.3.4.
Hoofdstuk IV. Schadevergoeding voor gezondheidsschade
9.4.1.
Hoofdstuk V. Sancties
9.5.1.
[TITEL X AGENTSCHAPPEN
```

### flemish-dabm-decree-1995 p-389d89e849abf799d3eb1c0c (context by lk-4c0f421c-4df3-4003-9b3a-5d9e3db40141)

```text
HOOFDSTUK I INLEIDENDE BEPALINGEN (ing. decr. 7 mei 2004, art. 5)]
10.1.1.
10.1.1. (01/01/2019 - ...)
[HOOFDSTUK II DE VLAAMSE MILIEUMAATSCHAPPIJ
AFDELING 1 OPRICHTING (ing. decr. 7 mei 2004, art. 5)]
10.2.1.
10.2.1. (01/01/2019 - ...)
[AFDELING 2 MISSIE, TAKEN EN BEVOEGDHEDEN (ing. decr. 7 mei 2004, art. 5)]
10.2.2.
10.2.2. (01/01/2019 - ...)
10.2.3.
10.2.3. (23/01/2023 - ...)
10.2.4.
10.2.4. (04/08/2011 - ...)
[AFDELING 3 FINANCIËLE MIDDELEN (ing. decr. 7 mei 2004, art. 5)]
10.2.5.
10.2.5. (01/01/2026 - ...)
[HOOFDSTUK III DE OPENBARE VLAAMSE AFVALSTOFFENMAATSCHAPPIJ
AFDELING 1 OPRICHTING (ing. decr. 7 mei 2004, art. 5)]
10.3.1.
```

### flemish-dabm-decree-1995 p-2efe1df39370aaa12e17b03f (context by lk-4c0f421c-4df3-4003-9b3a-5d9e3db40141)

```text
5.4.11.
5.4.11. (01/01/2018 - ...)
5.4.12.
5.4.12. (23/02/2017 - ...)
5.4.13.
5.4.13. (23/02/2017 - ...)
5.4.14.
5.4.14. (23/02/2017 - ...)
[Afdeling 6 Bijzondere validatie (ing. decr. 17 juli 2020, art. 2, I: 24 juli 2020)]
Onderafdeling 1. Bijzondere validatie van de sectorale milieuvoorwaarden voor windturbines
5.4.15.
5.4.15. (24/07/2020 - ...)
Onderafdeling 2. Bijzondere validatie van algemene en sectorale bepalingen inzake milieuhygiëne
5.4.16.
5.4.16. (24/07/2020 - ...)
5.4.17.
5.4.17. (03/04/2025 - ...)
[HOOFDSTUK V GENETISCH GEMODIFICEERDE ORGANISMEN OF PATHOGENE ORGANISMEN (ing. decr. 25 april 2014, art. 207)]
5.5.1.
5.5.1. (01/01/2018 - ...)
```

### flemish-dabm-decree-1995 p-b808608fd86d6c8b50023c1d (cited by lk-4c0f421c-4df3-4003-9b3a-5d9e3db40141)

```text
5.5.2.
5.5.2. (23/02/2017 - ...)
[HOOFDSTUK VI ERKENNINGEN (ing. 25 april 2014, art. 210)]
5.6.1.
5.6.1. (23/02/2017 - ...)
5.6.2.
5.6.2. (23/02/2017 - ...)
5.6.3.
5.6.3. (23/02/2017 - ...)
5.6.4.
5.6.4. (03/11/2026 - ...)
5.6.5.
5.6.5. (30/12/2017 - ...)
5.6.6.
5.6.6. (23/02/2017 - ...)
5.6.7.
5.6.7. (23/02/2017 - ...)
5.6.8.
5.6.8. (20/07/2024 - ...)
[TITEL VI MILIEUBELEIDSOVEREENKOMSTEN (ing. Decr. 16 november 2012, art. 2, I: 1 januari 2013)]
```

### flemish-dabm-decree-1995 p-6ebdef777b6e439cd97475d8 (context by lk-4c0f421c-4df3-4003-9b3a-5d9e3db40141)

```text
[HOOFDSTUK I ALGEMENE BEPALINGEN (ing. Decr. 16 november 2012, art. 3, I: 1 januari 2013)]
6.1.1.
6.1.1. (01/01/2013 - ...)
6.1.2.
6.1.2. (01/01/2013 - ...)
6.1.3.
6.1.3. (01/01/2013 - ...)
6.1.4.
6.1.4. (01/01/2013 - ...)
[HOOFDSTUK II TOTSTANDKOMING, TOETREDING, WIJZIGING EN BEËINDIGING (ing. Decr. 16 november 2012, art. 8, I: 1 januari 2013)]
6.2.1.
6.2.1. (01/01/2013 - ...)
6.2.2.
6.2.2 (01/01/2013 - ...)
6.2.3.
6.2.3. (01/01/2013 - ...)
6.2.4.
6.2.4. (01/01/2013 - ...)
6.2.5.
6.2.5. (01/01/2013 - ...)
```

### flemish-energy-decree-2010 p-1a0a3b769c70f93de90eae32 (context by lk-11769f61-fe07-4775-bbb1-9f240afa38a9)

```text
§ 2. Elke elektriciteitsdistributienetbeheerder verleent aan investeerders in andere gebouwen dan woningen, wooneenheden of woongebouwen in het Vlaamse Gewest die op datum van de premie-activatie als vermeld in het tweede lid, minstens 5 jaar oud zijn, een premie als een uitgevoerde energiestudie of energieaudit aantoont dat een investering in het gebouw een belangrijke energiebesparing oplevert in vergelijking met de bestaande situatie en als die investering ook daadwerkelijk is uitgevoerd.
De premie, vermeld in het eerste lid, wordt geactiveerd zodra de investeerder de aanvraag indient en voordat de investering, vermeld in het eerste lid, is uitgevoerd. Om in aanmerking te komen voor de premie, moet de investeerder bij de activatie van de premie een uitgevoerde energiestudie of energieaudit voorleggen. De elektriciteitsdistributienetbeheerder kan een administratieve controle uitvoeren op de energiestudies of de energieaudits die bij een premie-activatie zijn gevoegd. Het VEKA voert na de premie-activatie inhoudelijke en technische controles uit op de premievoorwaarden en op de energiestudies of de energieaudits die bij de premie-activatie zijn gevoegd. Het VEKA beslist, na ontvangst van het ontvankelijke aanvraagdossier, of de investeerder in aanmerking kan komen voor de premie en brengt de aanvrager hiervan op de hoogte.
De aanvraag tot uitbetaling van de premie wordt ingediend nadat de investering is uitgevoerd. Bij de aanvraag tot uitbetaling van de premie worden facturen als bewijs van uitvoering van de investering door de aanvrager ingediend. Enkel investeringen die volledig worden uitgevoerd na de datum van de goedkeuring van de premie-activatie door het VEKA komen in aanmerking voor een definitieve toekenning van de premie. Investeringen in warmte-krachtkoppeling komen niet in aanmerking.
De premie, vermeld in het eerste lid, wordt berekend als een percentage van de meerkosten van de investering ten opzichte van de standaardinvestering. Bij een vervangingsinvestering wordt het louter vervangen van de bestaande situatie gezien als de standaardinvestering, en bedragen de meerkosten de extra kosten die gemaakt worden om meer energiebesparing te realiseren of energie-efficiëntie te verhogen ten opzichte van een standaard vervanging. Bij een nieuwe installatie wordt de volledige investering beschouwd als meerkosten. De premie, vermeld in het eerste lid, is afhankelijk van de berekende interne rentevoet van de maatregel in de energiestudie of energieaudit. Het steunpercentage bedraagt (13 - IRR) * 20 % van de meerkost van de investering, waar 0% steun wordt gegeven bij een investering met een IRR van 13% of hoger en maximaal 60% steun wordt gegeven bij een IRR van 10% of lager. De premie, vermeld in het eerste lid, bedraagt maximaal 100.000 euro per investering met een maximaal cumulatief plafond van 100.000 euro voor drie opeenvolgende belastingjaren per eindafnemer. Als na controle blijkt dat de IRR of de meerkosten verkeerd zijn berekend in de energiestudie of in de energieaudit, wordt de steun berekend op basis van de gecorrigeerde IRR of de meerkosten. Als na controle blijkt dat de interne rentevoet groter is dan of gelijk is aan 13%, wordt de premie tot 0 euro teruggebracht. De tijd tussen de goedkeuring van de premie-activatie door het VEKA en de aanvraag tot uitbetaling van de premie mag maximaal twee jaar bedragen. Bij een langere tijd tussen de goedkeuring van de premie-activatie door het VEKAen de aanvraag tot uitbetaling van de premie wordt de premie tot nul euro teruggebracht.
Het VEKA kan nadere regels vastleggen over de manier waarop de interne rentevoet en de finale energiebesparing in de energiestudie of energieaudit moeten worden berekend.
De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden, producten en installaties of de uitvoerders respectievelijk plaatsers van die werkzaamheden, producten en installaties moeten voldoen om in aanmerking te komen voor de investeringssteun.
De premie kan niet worden toegekend voor de maatregelen, vermeld in artikel 6.4.1/5, artikel 6.4.1/5/1 en artikel 6.4.1/5/2, § 1, en kan niet worden gecumuleerd met andere premies of groenestroomcertificaten of warmtekrachtcertificaten van de Vlaamse overheid voor dezelfde investering. Cumulatie met waarborgen die verleend zijn door de Vlaamse overheid, of ecologiesteun voor dezelfde investering is wel toegelaten.
```

### flemish-energy-decree-2010 p-7c2021450c2127cb06af7d50 (cited by lk-11769f61-fe07-4775-bbb1-9f240afa38a9)

```text
§ 3. Elke elektriciteitsdistributienetbeheerder verleent aan investeerders in andere gebouwen dan woningen, wooneenheden of woongebouwen die zijn aangesloten op het elektriciteitsdistributienet, een premie van 12 euro per m2 dakoppervlakte voor de gelijktijdige investering in de verwijdering van de volledige asbesthoudende dakbedekking of het volledige asbesthoudend onderdak en de plaatsing van een nieuwe fotovoltaïsche installatie op het dak van een gebouw op de eigen site en waarbij de oppervlakte van de nieuw geplaatste fotovoltaïsche zonnepanelen in verhouding tot de totale gesaneerde dakoppervlakte minstens 10% bedraagt. De premie wordt begrensd tot 100% van de investeringskosten aangaande de verwijdering van de volledige asbesthoudende dakbedekking of het volledige asbesthoudend onderdak en de afvoer van het asbesthoudend materiaal, vermeld op de betreffende facturen, exclusief btw.
De premie, vermeld in het eerste lid, kan alleen worden toegekend als het gebouw is aangesloten op het elektriciteitsdistributienet voor 1 januari 2006 of als de aanvraag van een stedenbouwkundige vergunning voor het gebouw dateert van voor 1 januari 2006. Een herbouw, vermeld in artikel 1.1.1, 47/2°, komt niet in aanmerking.
De premie, vermeld in het eerste lid, kan alleen worden toegekend als de fotovoltaïsche installatie wordt geplaatst of gevalideerd door een persoon die beschikt over een certificaat van bekwaamheid, vermeld in artikel 8.5.1, § 1, 1°.
De premie, vermeld in het eerste lid, wordt uitbetaald aan de investeerder in de verwijdering van de volledige asbesthoudende dakbedekking of het volledige asbesthoudend onderdak en de afvoer van het asbesthoudend materiaal.
De premie wordt geactiveerd zodra de investeerder tijdens de periode van 1 januari 2022 tot en met 31 december 2029 hiervoor een aanvraag indient bij de elektriciteitsdistributienetbeheerder. Deze aanvraag omvat:
1° het ingevulde aanvraagformulier met minstens de vermelding van het aantal m2 dak waarvan het asbest wordt verwijderd en dat wordt vernieuwd;
2° een ondertekende offerte of ondertekende bestelbon die betrekking heeft op de verwijdering van de volledige asbesthoudende dakbedekking of het volledige asbesthoudend onderdak en de afvoer van het asbesthoudend materiaal die dateert vanaf 1 januari 2022 en van maximaal twee jaar voor de aanvraag tot activatie;
3° een voorschotfactuur of voorschotfacturen of eindfactuur of eindfacturen die betrekking hebben op de verwijdering van de volledige asbesthoudende dakbedekking of het volledige asbesthoudend onderdak en de afvoer van het asbesthoudend materiaal van minstens 10% van de totale kostprijs voor de verwijdering van de volledige asbesthoudende dakbedekking of het volledige asbesthoudend onderdak en de afvoer van het asbesthoudend materiaal die dateert vanaf 1 januari 2022 en van maximaal twee jaar voor de aanvraag tot activatie.
In afwijking van het vijfde lid, 2°, volstaat als bewijs voor de afvoer van het asbesthoudend materiaal voor investeerders die deelnemen aan een sectorprotocol asbestafbouwbeleid waar de aanbesteding voor de afvoer van het asbesthoudend materiaal mee deel van uitmaakt, het bewijs van aanmelding bij dit sectorprotocol.
In afwijking van het vijfde lid, 3°, volstaat voor investeerders die deelnemen aan een sectorprotocol asbestafbouwbeleid waar de aanbesteding voor de afvoer van het asbesthoudend materiaal mee deel van uitmaakt, een voorschotfactuur of eindfactuur voor de verwijdering van de volledige asbesthoudende dakbedekking of het volledige asbesthoudend onderdak van minstens 10% van de totale kostprijs voor de verwijdering van de volledige asbesthoudende dakbedekking of het volledige asbesthoudend onderdak die dateert vanaf 1 januari 2022 en van maximaal twee jaar voor de aanvraag tot activatie, vermeld in het vijfde lid.
De premie kan pas worden uitbetaald nadat de nieuwe fotovoltaïsche installatie is aangemeld bij de elektriciteitsdistributienetbeheerder of zijn werkmaatschappij, binnen een termijn van drie maanden na indienstname van de nieuwe fotovoltaïsche installatie. De indienstname van de nieuwe fotovoltaïsche installatie is ten vroegste gedateerd op de datum van de eerste factuur die betrekking heeft op de verwijdering van de volledige asbesthoudende dakbedekking of het volledige asbesthoudend onderdak en de afvoer van het asbesthoudend materiaal. Deze aanmelding moet gebeuren tussen 1 januari 2022 en 30 september 2031 en binnen de twee jaar na de aanvraag tot activatie, vermeld in het vijfde lid. Ten laatste op 31 december 2031 en binnen de drie maanden na de aanmelding van de fotovoltaïsche installatie, dient de investeerder de aanvraag tot uitbetaling in. Deze aanvraag omvat minstens:
1° het ingevulde aanvraagformulier met minstens de volgende vermeldingen:
a) het aantal nieuw geplaatste fotovoltaïsche zonnepanelen;
b) de oppervlakte per nieuw geplaatst fotovoltaïsch zonnepaneel;
c) het g-nummer dat door de elektriciteitsdistributienetbeheerder toegekend wordt aan de fotovoltaïsche installatie bij aanmelding;
d) een verklaring dat de fotovoltaïsche zonnepanelen werden geplaatst op het dak van een gebouw op de eigen site;
e) een verklaring dat de persoon die de kwaliteitsvolle uitvoering van de plaatsing van de fotovoltaïsche zonnepanelen valideert, beschikt over een certificaat van bekwaamheid, vermeld in artikel 8.5.1, § 1, 1°, alsook het certificeringsnummer van deze persoon;
2° de door de aannemer ingevulde en ondertekende attesten en de facturen die samen met het aanvraagformulier meegeleverd worden en die betrekking hebben op de verwijdering van de volledige asbesthoudende dakbedekking of het volledige asbesthoudend onderdak en de afvoer van het asbesthoudend materiaal, die samen minstens volgende vermeldingen bevatten:
a) de kostprijs van de verwijdering van de volledige asbesthoudende dakbedekking of het volledige asbesthoudend onderdak;
b) de kostprijs van de afvoer van het asbesthoudend materiaal;
```

### flemish-energy-decree-2010 p-7e977e0d0df80eaa28381df0 (cited by lk-11769f61-fe07-4775-bbb1-9f240afa38a9)

```text
c) de asbesthoudende dak- of onderdakoppervlakte in vierkante meter per type asbesthoudend materiaal (asbestcement onderdak, dakleien, golfplaten) dat werd verwijderd;
d) Het aangiftenummer van de aangifte van werken 30bis bij de Rijksdienst Sociale Zekerheid waarin de asbestverwijderingswerken correct zijn gemeld;
e) een verklaring dat het asbest volledig werd verwijderd van het dak of onderdak;
f) een verklaring dat het volledige asbesthoudende dakdeel werd vernieuwd;
g) een verklaring dat de verwijdering van de volledige asbesthoudende dakbedekking of het volledige asbesthoudend onderdak betrekking heeft op een niet-verwarmd gebouw, dat geen woning, wooneenheid of woongebouw is;
h) een verklaring dat de persoon die de asbestverwijdering uitvoerde, beschikt over een geldig attest eenvoudige handelingen conform de bepalingen in de Codex over het welzijn op het werk op het moment van uitvoering van de werken;
i) een verklaring dat de uitvoerende werknemers of de zelfstandige aannemer het asbest verwijderde volgens de code van goede praktijk van OVAM "Veilig werken met asbestdaken en -gevels" ofwel de vermelding dat de aannemer lid is van het `Asbestcharter voor dakaannemers'.
In afwijking van het achtste lid, 2°, moeten investeerders die deelnemen aan een sectorprotocol asbestafbouwbeleid waar de aanbesteding voor de afvoer van het asbesthoudend materiaal mee deel van uitmaakt, geen factuur voorleggen voor wat betreft de afvoer van het asbesthoudend materiaal.
Per gebouw, vermeld in het eerste lid, kan maar één premie voor de gelijktijdige asbestverwijdering en plaatsing van een fotovoltaïsche installatie worden toegekend.
```

### flemish-energy-decree-2010 p-829ee632c088e7f88e8190f4 (context by lk-11769f61-fe07-4775-bbb1-9f240afa38a9)

```text
§ 4. De beheerder van het plaatselijk vervoernet van elektriciteit verleent aan investeerders in andere gebouwen dan woningen, wooneenheden, woongebouwen of collectieve woongebouwen die zijn aangesloten op het plaatselijk vervoernet van elektriciteit of die aangesloten zijn op gesloten distributienetten die gekoppeld zijn aan zijn plaatselijk vervoernet van elektriciteit, investeringssteun voor energiebesparende werkzaamheden in de gebouwen in kwestie, als die gebouwen in het Vlaamse Gewest liggen.
De investeringssteun kan alleen worden toegekend als een uitgevoerde energiestudie of energieaudit aantoont dat een investering in het gebouw een belangrijke energiebesparing oplevert in vergelijking met de bestaande situatie, als de investering een interne rentevoet na belastingen kleiner dan 13% heeft en als de investering ook daadwerkelijk is uitgevoerd. Investeringen in warmte-krachtkoppeling komen niet in aanmerking.
De investeringssteun is afhankelijk van de berekende interne rentevoet na belastingen in de energiestudie of energieaudit die door de beheerder van het plaatselijk vervoernet van elektriciteit is goedgekeurd. Bij het bepalen van de hoogte van de investeringssteun worden enkel de meerkosten in rekening gebracht, met een maximum van 200.000 euro investeringssteun per investering met een maximaal cumulatief plafond van 200.000 euro investeringssteun voor drie opeenvolgende belastingjaren per eindafnemer. Bij een vervangingsinvestering wordt het louter vervangen van de bestaande situatie gezien als de standaardinvestering, en bedragen de meerkosten de extra kosten die gemaakt worden om meer energiebesparing te realiseren of energie-efficiëntie te verhogen ten opzichte van een standaard vervanging. Bij een nieuwe installatie wordt de volledige investering beschouwd als meerkosten De afnemer die eigenaar, vruchtgebruiker, huurder of verhuurder is van andere gebouwen dan woningen, wooneenheden of woongebouwen die zijn aangesloten op het plaatselijk vervoernet van elektriciteit, moet de energiestudie of energieaudit, alvorens de investering uit te voeren, ter goedkeuring voorleggen aan de beheerder van het plaatselijk vervoernet van elektriciteit. Als na controle blijkt dat de interne rentevoet na belastingen of de meerkosten verkeerd is berekend in de energiestudie of energieaudit, wordt de steun toegekend op basis van de gecorrigeerde interne rentevoet na belastingen of de gecorrigeerde meerkosten. Als na controle blijkt dat de interne rentevoet na belastingen groter is dan 13%, wordt de premie niet toegekend. De minister kan de hoogte van de investeringssteun nader bepalen afhankelijk van de goedgekeurde interne rentevoet na belastingen. De tijd tussen de premieaanvraag en de aanvraag tot uitbetaling van de premie mag maximaal twee jaar bedragen. Bij een langere tijd tussen de premieaanvraag en de aanvraag tot uitbetaling van de premie wordt de premie tot nul euro teruggebracht.
De investeringssteun kan niet worden gecumuleerd met andere premies of groenestroomcertificaten of warmtekrachtcertificaten van de Vlaamse overheid voor dezelfde investering. Cumulatie met waarborgen die verleend zijn door de Vlaamse overheid, of ecologiesteun voor dezelfde investering is wel toegelaten.
De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden, producten en installaties, vermeld in het eerste lid, of de uitvoerders respectievelijk aannemers van die werkzaamheden, producten en installaties moeten voldoen om in aanmerking te komen voor de investeringssteun.
```

### flemish-energy-decree-2010 p-edad1bc0abe1444ce5601f50 (cited by lk-11769f61-fe07-4775-bbb1-9f240afa38a9)

```text
§ 5. De premie vermeld in paragraaf 1, wordt altijd begrensd tot maximum 40% van de in aanmerking komende investeringskosten, exclusief btw. Elke individuele premie, vermeld in paragraaf 2, 3 en 4, kan nooit hoger zijn dan het factuurbedrag exclusief btw.
De premies, vermeld in paragraaf 1, kunnen alleen worden uitbetaald voor facturen die zijn gedateerd in de periode van 24 maanden die voorafgaan aan de datum van de indiening van de aanvraag.
De premies, vermeld in paragraaf 2 en 4, worden pas uitbetaald als de facturen voor de uitgevoerde investeringen die zijn aangegeven in de energiestudie of energieaudit, worden voorgelegd. Die facturen moeten gedateerd zijn na de datum van de uitvoering van de energieaudit of de energiestudie en mogen daarenboven maximaal één jaar oud zijn op de datum van de indiening van de factuur.
```

### flemish-energy-decree-2010 p-fa7ad6633199bd06ae42b8c3 (cited by lk-11769f61-fe07-4775-bbb1-9f240afa38a9)

```text
§ 6. In afwijking van paragraaf 1, 2, 3 en 4 wordt de premie niet verleend aan een afnemer die behoort tot een doelgroep waarvoor de Vlaamse Regering een energiebeleidsovereenkomst definitief heeft goedgekeurd, die de afnemer niet heeft ondertekend of niet naleeft.
```

### flemish-energy-decree-2010 p-823a18fb0d679ca8dc5f31d5 (context by lk-11769f61-fe07-4775-bbb1-9f240afa38a9)

```text
Voor elk van de premies, vermeld in artikel 6.4.1/1/2, 6.4.1/1/3, 6.4.1/1/4, 6.4.1/1/5, 6.4.1/4, 6.4.1/5/2, 6.4.1/9 en 6.4.1/9/1, legt de elektriciteitsdistributienetbeheerder het ontwerp-aanvraagformulier en in voorkomend geval de bijbehorende attesten die moeten worden gebruikt om de premies te verkrijgen, voor aan het VEKA, alsook iedere wijziging aan dat ontwerp-aanvraagformulier en de bijbehorende attesten. Het VEKA beoordeelt voor de inwerkingtreding van de nieuwe premie of nieuwe premievoorwaarden de voorgelegde ontwerp-aanvraagformulieren en attesten.
```

### flemish-energy-decree-2010 p-51a7f25739acf1e86d9de853 (context by lk-11769f61-fe07-4775-bbb1-9f240afa38a9)

```text
§ 2. ...
```

### flemish-energy-decree-2010 p-79d80464e114215e0b3a2445 (cited by lk-11769f61-fe07-4775-bbb1-9f240afa38a9)

```text
§ 3. Elke elektriciteitsdistributienetbeheerder verleent aan investeerders in andere gebouwen dan woningen, wooneenheden of woongebouwen die zijn aangesloten op het elektriciteitsdistributienet, een premie van 12 euro per m2 dakoppervlakte voor de gelijktijdige investering in de verwijdering van de volledige asbesthoudende dakbedekking of het volledige asbesthoudend onderdak en de plaatsing van een nieuwe fotovoltaïsche installatie op het dak van een gebouw op de eigen site en waarbij de oppervlakte van de nieuw geplaatste fotovoltaïsche zonnepanelen in verhouding tot de totale gesaneerde dakoppervlakte minstens 10% bedraagt. De premie wordt begrensd tot 100% van de investeringskosten aangaande de verwijdering van de volledige asbesthoudende dakbedekking of het volledige asbesthoudend onderdak en de afvoer van het asbesthoudend materiaal, vermeld op de betreffende facturen, exclusief btw.
De premie, vermeld in het eerste lid, kan alleen worden toegekend als het gebouw is aangesloten op het elektriciteitsdistributienet voor 1 januari 2006 of als de aanvraag van een stedenbouwkundige vergunning voor het gebouw dateert van voor 1 januari 2006. Een herbouw, vermeld in artikel 1.1.1, 47/2°, komt niet in aanmerking.
De premie, vermeld in het eerste lid, kan alleen worden toegekend als de fotovoltaïsche installatie wordt geplaatst of gevalideerd door een persoon die beschikt over een certificaat van bekwaamheid, vermeld in artikel 8.5.1, § 1, 1°.
De premie, vermeld in het eerste lid, wordt uitbetaald aan de investeerder in de verwijdering van de volledige asbesthoudende dakbedekking of het volledige asbesthoudend onderdak en de afvoer van het asbesthoudend materiaal.
De premie wordt geactiveerd zodra de investeerder tijdens de periode van 1 januari 2022 tot en met 31 december 2029 hiervoor een aanvraag indient bij de elektriciteitsdistributienetbeheerder. Deze aanvraag omvat:
1° het ingevulde aanvraagformulier met minstens de vermelding van het aantal m2 dak waarvan het asbest wordt verwijderd en dat wordt vernieuwd;
2° een ondertekende offerte of ondertekende bestelbon die betrekking heeft op de verwijdering van de volledige asbesthoudende dakbedekking of het volledige asbesthoudend onderdak en de afvoer van het asbesthoudend materiaal die dateert vanaf 1 januari 2022 en van maximaal twee jaar voor de aanvraag tot activatie;
3° een voorschotfactuur of voorschotfacturen of eindfactuur of eindfacturen die betrekking hebben op de verwijdering van de volledige asbesthoudende dakbedekking of het volledige asbesthoudend onderdak en de afvoer van het asbesthoudend materiaal van minstens 10% van de totale kostprijs voor de verwijdering van de volledige asbesthoudende dakbedekking of het volledige asbesthoudend onderdak en de afvoer van het asbesthoudend materiaal die dateert vanaf 1 januari 2022 en van maximaal twee jaar voor de aanvraag tot activatie.
In afwijking van het vijfde lid, 2°, volstaat als bewijs voor de afvoer van het asbesthoudend materiaal voor investeerders die deelnemen aan een sectorprotocol asbestafbouwbeleid waar de aanbesteding voor de afvoer van het asbesthoudend materiaal mee deel van uitmaakt, het bewijs van aanmelding bij dit sectorprotocol.
In afwijking van het vijfde lid, 3°, volstaat voor investeerders die deelnemen aan een sectorprotocol asbestafbouwbeleid waar de aanbesteding voor de afvoer van het asbesthoudend materiaal mee deel van uitmaakt, een voorschotfactuur of eindfactuur voor de verwijdering van de volledige asbesthoudende dakbedekking of het volledige asbesthoudend onderdak van minstens 10% van de totale kostprijs voor de verwijdering van de volledige asbesthoudende dakbedekking of het volledige asbesthoudend onderdak die dateert vanaf 1 januari 2022 en van maximaal twee jaar voor de aanvraag tot activatie, vermeld in het vijfde lid.
De premie kan pas worden uitbetaald nadat de nieuwe fotovoltaïsche installatie is aangemeld bij de elektriciteitsdistributienetbeheerder of zijn werkmaatschappij, binnen een termijn van drie maanden na indienstname van de nieuwe fotovoltaïsche installatie. De indienstname van de nieuwe fotovoltaïsche installatie is ten vroegste gedateerd op de datum van de eerste factuur die betrekking heeft op de verwijdering van de volledige asbesthoudende dakbedekking of het volledige asbesthoudend onderdak en de afvoer van het asbesthoudend materiaal. Deze aanmelding moet gebeuren tussen 1 januari 2022 en 30 september 2031 en binnen de twee jaar na de aanvraag tot activatie, vermeld in het vijfde lid. Ten laatste op 31 december 2031 en binnen de drie maanden na de aanmelding van de fotovoltaïsche installatie, dient de investeerder de aanvraag tot uitbetaling in. Deze aanvraag omvat minstens:
1° het ingevulde aanvraagformulier met minstens de volgende vermeldingen:
a) het aantal nieuw geplaatste fotovoltaïsche zonnepanelen;
b) de oppervlakte per nieuw geplaatst fotovoltaïsch zonnepaneel;
c) het g-nummer dat door de elektriciteitsdistributienetbeheerder toegekend wordt aan de fotovoltaïsche installatie bij aanmelding;
d) een verklaring dat de fotovoltaïsche zonnepanelen werden geplaatst op het dak van een gebouw op de eigen site;
e) een verklaring dat de persoon die de kwaliteitsvolle uitvoering van de plaatsing van de fotovoltaïsche zonnepanelen valideert, beschikt over een certificaat van bekwaamheid, vermeld in artikel 8.5.1, § 1, 1°, alsook het certificeringsnummer van deze persoon;
2° de door de aannemer ingevulde en ondertekende attesten en de facturen die samen met het aanvraagformulier meegeleverd worden en die betrekking hebben op de verwijdering van de volledige asbesthoudende dakbedekking of het volledige asbesthoudend onderdak en de afvoer van het asbesthoudend materiaal, die samen minstens volgende vermeldingen bevatten:
a) de kostprijs van de verwijdering van de volledige asbesthoudende dakbedekking of het volledige asbesthoudend onderdak;
b) de kostprijs van de afvoer van het asbesthoudend materiaal;
```

### flemish-energy-decree-2010 p-dbd6f3990481919f45e4e41a (cited by lk-11769f61-fe07-4775-bbb1-9f240afa38a9)

```text
c) de asbesthoudende dak- of onderdakoppervlakte in vierkante meter per type asbesthoudend materiaal (asbestcement onderdak, dakleien, golfplaten) dat werd verwijderd;
d) Het aangiftenummer van de aangifte van werken 30bis bij de Rijksdienst Sociale Zekerheid waarin de asbestverwijderingswerken correct zijn gemeld;
e) een verklaring dat het asbest volledig werd verwijderd van het dak of onderdak;
f) een verklaring dat het volledige asbesthoudende dakdeel werd vernieuwd;
g) een verklaring dat de verwijdering van de volledige asbesthoudende dakbedekking of het volledige asbesthoudend onderdak betrekking heeft op een niet-verwarmd gebouw, dat geen woning, wooneenheid of woongebouw is;
h) een verklaring dat de persoon die de asbestverwijdering uitvoerde, beschikt over een geldig attest eenvoudige handelingen conform de bepalingen in de Codex over het welzijn op het werk op het moment van uitvoering van de werken;
i) een verklaring dat de uitvoerende werknemers of de zelfstandige aannemer het asbest verwijderde volgens de code van goede praktijk van OVAM "Veilig werken met asbestdaken en -gevels" ofwel de vermelding dat de aannemer lid is van het `Asbestcharter voor dakaannemers'.
In afwijking van het achtste lid, 2°, moeten investeerders die deelnemen aan een sectorprotocol asbestafbouwbeleid waar de aanbesteding voor de afvoer van het asbesthoudend materiaal mee deel van uitmaakt, geen factuur voorleggen voor wat betreft de afvoer van het asbesthoudend materiaal.
Per gebouw, vermeld in het eerste lid, kan maar één premie voor de gelijktijdige asbestverwijdering en plaatsing van een fotovoltaïsche installatie worden toegekend.
```

### flemish-energy-decree-2010 p-7dd07d4fe80947e948be2e96 (context by lk-11769f61-fe07-4775-bbb1-9f240afa38a9)

```text
§ 4. ...
```

### flemish-energy-decree-2010 p-173c14482993b6a451eb5ed6 (cited by lk-11769f61-fe07-4775-bbb1-9f240afa38a9)

```text
§ 5. De premie vermeld in paragraaf 1, wordt altijd begrensd tot maximum 40% van de in aanmerking komende investeringskosten, exclusief btw. Elke individuele premie, vermeld in paragraaf 3 kan nooit hoger zijn dan het factuurbedrag exclusief btw.
```

### flemish-energy-decree-2010 p-216624c407b1becb7932774f (cited by lk-11769f61-fe07-4775-bbb1-9f240afa38a9)

```text
§ 6. In afwijking van paragraaf 3 wordt de premie niet verleend aan een afnemer die behoort tot een doelgroep waarvoor de Vlaamse Regering een energiebeleidsovereenkomst definitief heeft goedgekeurd, die de afnemer niet heeft ondertekend of niet naleeft.
```

### flemish-energy-decree-2010 p-e7148795b0f4d77300ec59b0 (context by lk-11769f61-fe07-4775-bbb1-9f240afa38a9)

```text
§1. De premies, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/1/4, 6.4.1/5 en 6.4.1/5/1, kunnen alleen worden aangevraagd via het unieke loket, vermeld in artikel 1 van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021.
```

### flemish-energy-decree-2010 p-a6ed129b25d42fd3032830cf (context by lk-11769f61-fe07-4775-bbb1-9f240afa38a9; excerpt; retrieve the complete passage with source.passages)

```text
b) over de nodige expertise en kritische capaciteit beschikken op technisch, juridisch, financieel en boekhoudkundig vlak;
c) kunnen werken volgens het derde investeerderprincipe en fungeren als lokale ESCO in het kader van de financiering van tussenkomsten voor de doelgroep;
d) de sociale begeleiding van de doelgroep kunnen garanderen;
34° energie-intensieve vestiging: een vestiging van een onderneming, niet-commerciële instelling of publiekrechtelijke rechtspersoon met een jaarlijks finaal energiegebruik van ten minste 0,1 PJ;
35° energieprestatiecertificaat bij de bouw : het certificaat waarin het resultaat is vermeld van de berekening van de totale energie-efficiëntie van een nieuw gebouw, uitgedrukt in een of meer numerieke indicatoren;
35° /1 ...;
35° /2 energieprestatiecertificaat kleine niet-residentiële gebouwen: het certificaat waarin het resultaat is vermeld van de berekening van de totale energie-efficiëntie van een bestaand kleine niet-residentiële eenheid, uitgedrukt in een of meer numerieke indicatoren;
35° /3 energieprestatiecertificaat gemeenschappelijke delen: het certificaat waarin het resultaat is vermeld van de berekening van de energie-efficiëntie van de gemeenschappelijke delen van een bestaand appartementsgebouw, uitgedrukt in één of meer numerieke indicatoren;
36° energieprestatiecertificaat niet-residentiële gebouwen: het certificaat waarin het resultaat is vermeld van de bepaling van de totale energie-efficiëntie van een bestaand niet-residentieel gebouw of een bestaande niet-residentiële eenheid, uitgedrukt in een of meer numerieke indicatoren;
37° energieprestatiecertificaat residentiële gebouwen : het certificaat waarin het resultaat is vermeld van de berekening van de totale energie-efficiëntie van een bestaand residentieel gebouw of een bestaande residentiële eenheid, uitgedrukt in één of meer numerieke indicatoren
38° energiescan: een doorlichting die, op basis van een bezoek ter plaatse, een eerste beeld geeft van de energiesituatie en het energiebesparingspotentieel op het vlak van gebouwschil, verwarming, sanitair warm water, verlichting, elektrische apparaten en gedrag, en waarbij tijdens het eerste bezoek de energiefactuur kan worden gescreend met het oog op optimalisatie op basis van onder meer een leveranciersvergelijking, premies voor energiebesparende investeringen kunnen worden toegelicht en op de plaatsen waar dat zinvol wordt geacht, spaarlampen, een spaardouchekop, radiatorfolie, buisisolatie, tochtstrips, een timer voor een waterboiler, een stroomverdeeldoos met schakelaar kunnen worden geplaatst en radiatoren kunnen worden ontlucht, of een daaropvolgende dienstverlening ofwel eenmalig een dienstverlening gericht op begeleiding op maat voor kwetsbare groepen ofwel dienstverlening gericht op begeleiding bij de uitvoering van energiebesparende investeringen. In tegenstelling tot het eerste type dienstverlening kan het tweede type dienstverlening wel meerdere malen uitgevoerd worden op voorwaarde dat hierbij telkens andere soorten investeringen beoogd worden;
39° energiezorgsysteem : een systeem dat systematisch het energieverbruik in eigen beheer controleert en dat tot eenvoudige ingrepen leidt om onnodig energieverbruik te vermijden en het duurzame energiebeleid te versterken. De energieboekhouding vormt het geraamte van energiezorg. Een energieaudit van een of meer entiteiten kan ook een onderdeel zijn van een energiezorgsysteem voor zover de resultaten ervan leiden tot concrete besparingsmaatregelen met controleerbare effecten. Ook de effectieve besparingsmaatregelen vormen een onderdeel van een energiezorgsysteem;
40° EPB-haalbaarheidsstudie : studie waaruit blijkt dat de technische, milieukundige en economische haalbaarheid van alternatieve energiesystemen voor de start van de bouw in aanmerking werd genomen;
40/1° EPN-eenheid : elke eenheid van aangrenzende lokalen die in hetzelfde gebouw liggen, die het voorwerp zijn van werken van dezelfde aard, die ontworpen of aangepast zijn om afzonderlijk te worden gebruikt en die een niet-residentiële bestemming hebben met uitzondering van industriële gebouwen;
40/2° EPW-eenheid : elke eenheid van aangrenzende lokalen die in hetzelfde gebouw liggen, die het voorwerp zijn van werken van dezelfde aard, die ontworpen of aangepast zijn om afzonderlijk te worden gebruikt, die een residentiële bestemming hebben en slechts één wooneenheid bevatten;
40° /3 ESCO : voor de toepassing van titel VII, hoofdstuk IX van dit besluit is het energiehuis de ESCO, en werkt volgens het derde-investeerdersprincipe voor de prioritaire doelgroep en waarbij de terugbetaling van de energielening gebeurt op basis van de terugverdientijd van de investering;
40° /3/1° expertisedossier: een dossier over de aanvraag tot toekenning van groenestroomcertificaten, warmte-krachtcertificaten en garanties van oorsprong aan een warmte-krachtinstallatie of installatie die elektriciteit produceert uit hernieuwbare energiebronnen, met uitzondering van zonne-energie, met inbegrip van de wijzigingen, rapporteringen en controles in dit dossier na de goedkeuring ervan;
40/4° externe koudelevering : voor de toepassing van titel IX worden volgende gevallen als externe koudelevering beschouwd : de distributie van thermische energie in de vorm van gekoelde vloeistoffen of gassen vanuit één of meerdere productie-installaties via een netwerk dat verbonden is met minstens twee gebouwen waarvan minstens één zich niet op de eigen site bevindt, voor het koelen van ruimten of processen;
40/5° externe warmtelevering : voor de toepassing van titel IX worden volgende gevallen als externe warmtelevering beschouwd : de distributie van thermische energie in de vorm van opgewarmde vloeistoffen of gassen vanuit één of meerdere productie-installaties via een netwerk dat verbonden is met minstens twee gebouwen waarvan minstens één zich niet op de eigen site bevindt, voor het verwarmen van ruimten of processen;
40° /6 factureringsinformatie: de informatie die word
[... 78 more characters]
```

### flemish-energy-decree-2010 p-fefdee3c1a89aaa44de7fa6c (cited by lk-11769f61-fe07-4775-bbb1-9f240afa38a9)

```text
41° feitelijke waarde: de broeikasgasemissiereductie die bereikt wordt met bepaalde of met alle stappen van een specifiek productieproces voor vloeibare biomassa of biomassabrandstof. Ze wordt berekend conform de methode, vermeld in deel B van bijlage XI, die bij dit besluit is gevoegd;
41°/1 finaal energiegebruik: wat hoofdstuk V van titel VI betreft: het energetische eindverbruik van energiedragers waarbij de energie-inhoud ervan benut wordt in een vestiging van een onderneming, niet-commerciële instelling of publiekrechtelijke rechtspersoon;
41°/2 fotovoltaïsch-thermische installatie: een installatie die bestaat uit zonnepanelen die elektriciteit en nuttige warmte opwekt;
42° gasvormige biomassa: een gasvormige brandstof voor andere energiedoeleinden dan vervoer, waaronder elektriciteit, verwarming en koeling, die geproduceerd is uit biomassa;
43° ...;
44° gebouw:
a) voor de toepassing van titel VI, hoofdstuk IV, afdeling I, titel VIII, titel IX en titel IX/1, elk gebouw in zijn geheel of delen ervan die zijn ontworpen of aangepast om afzonderlijk te worden gebruikt en waarvoor energie verbruikt wordt om een specifieke binnentemperatuur te bereiken;
b) in afwijking van a), voor de toepassing van artikel 6.4.1/5/2, § 3, elk gebouw in zijn geheel of delen ervan die zijn ontworpen of aangepast om afzonderlijk te worden gebruikt en waar geen gebouwgebonden warmteafgiftetoestel voorzien is;
c) in afwijking van a), voor de toepassing van artikel 6.4.1/1/2, 6.4.1/5/2, § 1, § 2 en § 4 en artikel 7.14.1, elk gebouw in zijn geheel of delen ervan die zijn ontworpen of aangepast om afzonderlijk te worden gebruikt;
44° /1 gebouweenheid: de kleinste eenheid binnen een gebouw die voldoet aan al de volgende voorwaarden:
a) geschikt zijn voor woon-, bedrijfsmatige, of recreatieve doeleinden of een gemeenschappelijk deel zijn;
b) ontsloten worden via een eigen afsluitbare toegang vanaf de openbare weg, een erf of een gedeelde circulatieruimte;
c) in functioneel opzicht zelfstandig zijn;
45° geconcentreerde zonnethermie-installatie: een installatie die ingestraalde zonne-energie concentreert voor nuttige toepassing door van reflecterende oppervlakken gebruik te maken;
46° ...
46/2° gedeeltelijke herbouw: het bouwen van een nieuw gebouw na voorafgaande sloopwerken van een deel van een bestaand gebouw, al dan niet gecombineerd met de renovatie van overblijvende delen van het bestaande gebouw, waarbij het nieuwe deel een beschermd volume heeft dat groter is dan 800m3 of minstens een wooneenheid bevat of een renovatie van een bestaand gebouw, waarbij minstens 75% van de scheidingsconstructies die het totale beschermd volume van het gebouw na de werken omhullen en die grenzen aan de buitenomgeving, nieuw zijn;
47° gezondheidsvoorziening : een organisatie die erkend is door de Vlaamse Gemeenschap en activiteiten uitoefent op het gebied van de zorgverstrekking, de gezondheidsopvoeding en de preventieve gezondheidszorg, vermeld in artikel 5, § 1, I, van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen, met uitzondering van de voorzieningen werkzaam op het vlak van de medisch verantwoorde sportbeoefening;
47° /1 grote niet-residentiële eenheid: een niet-residentiële eenheid die geen kleine niet-residentiële eenheid is;
47°/1/1 herbebossing: het herstel van een bosareaal langs natuurlijke of kunstmatige weg, nadat de vorige begroeiing door het omhakken ervan of als gevolg van natuurlijke oorzaken, zoals brand of storm, is verwijderd;
47/2° herbouw: het bouwen van een nieuw gebouw na de voorafgaande volledige sloop van een bestaand gebouw;
```

### flemish-energy-decree-2010 p-13a618f326bae84e2b8c23e0 (context by lk-11769f61-fe07-4775-bbb1-9f240afa38a9)

```text
47° /2/1 hoofdbestemming: voor een gebouweenheid die bestaat uit verschillende gebouwdelen met een verschillende bestemming, wordt de hoofdbestemming van de gebouweenheid bepaald op basis van de totale bruikbare vloeroppervlakte die ingenomen is door elke bestemming in de gebouweenheid. Als gebouwdelen met de bestemming industrie meer dan 70% van de bruikbare vloeroppervlakte innemen, is de hoofdbestemming industrie. In alle andere gevallen wordt de hoofdbestemming gelijkgesteld aan de bestemming van de gebouwdelen met een andere bestemming dan industrie die de grootste bruikbare vloeroppervlakte beslaan. Als er geen grootste bruikbare vloeroppervlakte bepaald kan worden, is de hoofdbestemming niet residentieel;
47° /3 hoofdkrediet: een hypothecair krediet met een onroerende bestemming, als vermeld in artikel I.9, 53/1°, van het Wetboek van economisch recht, dat uitsluitend of hoofdzakelijk bestemd is om het verwerven van woningen of appartementen te financieren, en dat wanneer er in dit kader meerdere kredieten werden afgesloten aan de volgende cumulatieve voorwaarden voldoet:
a) het hoofdkrediet kan nooit een overbruggingskrediet zijn;
b) het hoofdkrediet is het krediet dat betrekking heeft op het hoogste bedrag;
47° /3/1 horizontale dakoppervlakte: voor de toepassing van titel VI, hoofdstuk VII, de oppervlakte van de projectie van de buitenafmetingen van de overdekte constructie op een horizontaal vlak;
47/4° houtplantage: bos bestaande uit gelijkjarige bomen van één of enkele soorten, meestal exoten, aangelegd in een gelijkmatig verband door planten of zaaien met houtproductie als doel;
48° huishoudelijke eindafnemer : ofwel elke natuurlijke persoon die elektriciteit afneemt om te voorzien in zijn behoeften of die van de personen die samen met hem in de woning in kwestie verblijven, behalve als het leveringscontract voor de levering van elektriciteit op het afnamepunt in kwestie werd gesloten door een rechtspersoon, ofwel de eigenaar van de woning in kwestie, behalve als het leveringscontract voor de levering van elektriciteit op het afnamepunt in kwestie werd gesloten door een rechtspersoon;
48° /0 hypothecair krediet: een hypothecair krediet als vermeld in artikel I.9, 53/1°, van het Wetboek van economisch recht;
48/1° individuele verbruiksmeter voor het warmte-, koelings- of warmwaterverbruik: een instrument dat ontworpen is om het verbruik van verwarming, koeling en warm water in een eenheid te meten, op te slaan en weer te geven;
49° industrieel gebouw : gebouw dat bestemd is voor de productie, de bewerking, de opslag of manipulatie van goederen;
50° ingrijpende energetische renovatie : een functiewijziging met een beschermd volume groter dan 800 m3 of een renovatie waarbij minstens de opwekkers om een specifiek binnenklimaat te realiseren volledig worden vervangen en minstens 75% van de bestaande en nieuwe scheidingsconstructies die het beschermd volume omhullen en die grenzen aan de buitenomgeving worden geïsoleerd, voor zover het geen ontmanteling, gedeeltelijke herbouw of herbouw betreft;
50° /1 ingrijpende renovatie: voor de toepassing van titel IX/1, de renovatie van een gebouw of parkeergebouw, waarbij meer dan 25% van de oppervlakte van de bouwschil een renovatie ondergaat;
51° inspectieprotocol niet-residentieel: het document dat de minister bepaalt en dat de werkwijze vastlegt voor de opmaak van het EPC. De minister bepaalt minstens op welke wijze de inspectie ter plaatse wordt uitgevoerd, op welke wijze het projectdossier wordt samengesteld alsook de manier waarop de energiedeskundige type D de gegevens op een uniforme manier moet verzamelen, meten en omzetten bij gebruik van de certificatiesoftware niet-residentieel;
52° inspectieprotocol residentieel : het document dat de minister bepaalt en dat de werkwijze vastlegt voor de opmaak van het EPC. De minister bepaalt minstens op welke wijze de inspectie ter plaatse wordt uitgevoerd, op welke wijze het projectdossier wordt samengesteld alsook de manier waarop de energiedeskundige type A de gegevens op een uniforme manier moet verzamelen, meten en omzetten bij gebruik van de certificatiesoftware residentieel;
53° Inspectieprotocol : inspectieprotocol residentieel of inspectieprotocol niet-residentieel;
53° /1 integraal milieujaarverslag: het verslag waarvan het model is opgenomen in bijlage I die gevoegd is bij het besluit van de Vlaamse Regering van 2 april 2004 tot invoering van het integrale milieujaarverslag;
54° intern verzelfstandigd agentschap: een agentschap als vermeld in artikel III.1, tweede lid, van het bestuursdecreet van 7 december 2018;
55° inventaris van het bouwkundig erfgoed : de inventaris van het bouwkundig erfgoed, vermeld in artikel 4.1.1 van het Onroerenderfgoeddecreet van 12 juli 2013;
55° /1 investeerder: de natuurlijke persoon of rechtspersoon die de werkzaamheden financiert en aan wie de facturen voor de werkzaamheden gericht zijn
56° kantoorgebouw : gebouw dat bestemd is voor een dienstverleningsfunctie, waarin voornamelijk administratief werk wordt verricht, en waaronder ook de gebouwen vallen die bestemd zijn om te worden gebruikt voor de uitoefening van een vrij beroep als vermeld in artikel I.8, 35° van het Wetboek van economisch recht (tweede vermelding);
```

### flemish-energy-decree-2010 p-2390aefe683dad093559bc8c (context by lk-11769f61-fe07-4775-bbb1-9f240afa38a9)

```text
a) over rechtspersoonlijkheid beschikken;
b) over de nodige expertise en kritische capaciteit beschikken op technisch, juridisch, financieel en boekhoudkundig vlak;
c) kunnen werken volgens het derde investeerderprincipe en fungeren als lokale ESCO in het kader van de financiering van tussenkomsten voor de doelgroep;
d) de sociale begeleiding van de doelgroep kunnen garanderen;
34° energie-intensieve vestiging: een vestiging van een onderneming, niet-commerciële instelling of publiekrechtelijke rechtspersoon met een jaarlijks finaal energiegebruik van ten minste 0,1 PJ;
35° energieprestatiecertificaat bij de bouw : het certificaat waarin het resultaat is vermeld van de berekening van de totale energie-efficiëntie van een nieuw gebouw, uitgedrukt in een of meer numerieke indicatoren;
35° /1 ...;
35° /2 energieprestatiecertificaat kleine niet-residentiële gebouwen: het certificaat waarin het resultaat is vermeld van de berekening van de totale energie-efficiëntie van een bestaand kleine niet-residentiële eenheid, uitgedrukt in een of meer numerieke indicatoren;
35° /3 energieprestatiecertificaat gemeenschappelijke delen: het certificaat waarin het resultaat is vermeld van de berekening van de energie-efficiëntie van de gemeenschappelijke delen van een bestaand appartementsgebouw, uitgedrukt in één of meer numerieke indicatoren;
36° energieprestatiecertificaat niet-residentiële gebouwen: het certificaat waarin het resultaat is vermeld van de bepaling van de totale energie-efficiëntie van een bestaand niet-residentieel gebouw of een bestaande niet-residentiële eenheid, uitgedrukt in een of meer numerieke indicatoren;
37° energieprestatiecertificaat residentiële gebouwen : het certificaat waarin het resultaat is vermeld van de berekening van de totale energie-efficiëntie van een bestaand residentieel gebouw of een bestaande residentiële eenheid, uitgedrukt in één of meer numerieke indicatoren
38° energiescan: een doorlichting die, op basis van een bezoek ter plaatse, een eerste beeld geeft van de energiesituatie en het energiebesparingspotentieel op het vlak van gebouwschil, verwarming, sanitair warm water, verlichting, elektrische apparaten en gedrag, en waarbij tijdens het eerste bezoek de energiefactuur kan worden gescreend met het oog op optimalisatie op basis van onder meer een leveranciersvergelijking, premies voor energiebesparende investeringen kunnen worden toegelicht en op de plaatsen waar dat zinvol wordt geacht, spaarlampen, een spaardouchekop, radiatorfolie, buisisolatie, tochtstrips, een timer voor een waterboiler, een stroomverdeeldoos met schakelaar kunnen worden geplaatst en radiatoren kunnen worden ontlucht, of een daaropvolgende dienstverlening ofwel eenmalig een dienstverlening gericht op begeleiding op maat voor kwetsbare groepen ofwel dienstverlening gericht op begeleiding bij de uitvoering van energiebesparende investeringen. In tegenstelling tot het eerste type dienstverlening kan het tweede type dienstverlening wel meerdere malen uitgevoerd worden op voorwaarde dat hierbij telkens andere soorten investeringen beoogd worden;
39° energiezorgsysteem : een systeem dat systematisch het energieverbruik in eigen beheer controleert en dat tot eenvoudige ingrepen leidt om onnodig energieverbruik te vermijden en het duurzame energiebeleid te versterken. De energieboekhouding vormt het geraamte van energiezorg. Een energieaudit van een of meer entiteiten kan ook een onderdeel zijn van een energiezorgsysteem voor zover de resultaten ervan leiden tot concrete besparingsmaatregelen met controleerbare effecten. Ook de effectieve besparingsmaatregelen vormen een onderdeel van een energiezorgsysteem;
40° EPB-haalbaarheidsstudie : studie waaruit blijkt dat de technische, milieukundige en economische haalbaarheid van alternatieve energiesystemen voor de start van de bouw in aanmerking werd genomen;
40/1° EPN-eenheid : elke eenheid van aangrenzende lokalen die in hetzelfde gebouw liggen, die het voorwerp zijn van werken van dezelfde aard, die ontworpen of aangepast zijn om afzonderlijk te worden gebruikt en die een niet-residentiële bestemming hebben met uitzondering van industriële gebouwen;
40/2° EPW-eenheid : elke eenheid van aangrenzende lokalen die in hetzelfde gebouw liggen, die het voorwerp zijn van werken van dezelfde aard, die ontworpen of aangepast zijn om afzonderlijk te worden gebruikt, die een residentiële bestemming hebben en slechts één wooneenheid bevatten;
40° /3 ESCO : voor de toepassing van titel VII, hoofdstuk IX van dit besluit is het energiehuis de ESCO, en werkt volgens het derde-investeerdersprincipe voor de prioritaire doelgroep en waarbij de terugbetaling van de energielening gebeurt op basis van de terugverdientijd van de investering;
40° /3/1° expertisedossier: een dossier over de aanvraag tot toekenning van groenestroomcertificaten, warmte-krachtcertificaten en garanties van oorsprong aan een warmte-krachtinstallatie of installatie die elektriciteit produceert uit hernieuwbare energiebronnen, met uitzondering van zonne-energie, met inbegrip van de wijzigingen, rapporteringen en controles in dit dossier na de goedkeuring ervan;
40/4° externe koudelevering : voor de toepassing van titel IX worden volgende gevallen als externe koudelevering beschouwd : de distributie van thermische energie in de vorm van gekoelde vloeistoffen of gassen vanuit één of meerdere productie-installaties via een netwerk dat verbonden is met minstens twee gebouwen waarvan minstens één zich niet op de eigen site bevindt, voor het koelen van ruimten of processen;
40/5° externe warmtelevering : voor de toepassing van titel IX worden volgende gevallen als externe warmtelevering beschouwd : de distributie van thermische energie in de vorm van opgewarmde vloeistoffen of gassen vanuit één of meerdere productie-installaties via een netwerk dat verbonden is met minstens twee gebouwen waarvan minstens één zich niet op de eigen site bevindt, voor het verwarmen van ruimten of processen;
```

### flemish-energy-decree-2010 p-88287c8ca7f8844a161b441e (cited by lk-11769f61-fe07-4775-bbb1-9f240afa38a9)

```text
40° /6 factureringsinformatie: de informatie die wordt verstrekt op een factuur van een afnemer, afgezien van een betalingsverzoek;
41° feitelijke waarde: de broeikasgasemissiereductie die bereikt wordt met bepaalde of met alle stappen van een specifiek productieproces voor vloeibare biomassa of biomassabrandstof. Ze wordt berekend conform de methode, vermeld in deel B van bijlage XI, die bij dit besluit is gevoegd;
41°/1 finaal energiegebruik: wat hoofdstuk V van titel VI betreft: het energetische eindverbruik van energiedragers waarbij de energie-inhoud ervan benut wordt in een vestiging van een onderneming, niet-commerciële instelling of publiekrechtelijke rechtspersoon;
41°/2 fotovoltaïsch-thermische installatie: een installatie die bestaat uit zonnepanelen die elektriciteit en nuttige warmte opwekt;
42° gasvormige biomassa: een gasvormige brandstof voor andere energiedoeleinden dan vervoer, waaronder elektriciteit, verwarming en koeling, die geproduceerd is uit biomassa;
43° ...;
44° gebouw:
a) voor de toepassing van titel VI, hoofdstuk IV, afdeling I, titel VIII, titel IX en titel IX/1, elk gebouw in zijn geheel of delen ervan die zijn ontworpen of aangepast om afzonderlijk te worden gebruikt en waarvoor energie verbruikt wordt om een specifieke binnentemperatuur te bereiken;
b) in afwijking van a), voor de toepassing van artikel 6.4.1/5/2, § 3, elk gebouw in zijn geheel of delen ervan die zijn ontworpen of aangepast om afzonderlijk te worden gebruikt en waar geen gebouwgebonden warmteafgiftetoestel voorzien is;
c) in afwijking van a), voor de toepassing van artikel 6.4.1/1/2, 6.4.1/5/2, § 1, § 2 en § 4 en artikel 7.14.1, elk gebouw in zijn geheel of delen ervan die zijn ontworpen of aangepast om afzonderlijk te worden gebruikt;
44° /1 gebouweenheid: de kleinste eenheid binnen een gebouw die voldoet aan al de volgende voorwaarden:
a) geschikt zijn voor woon-, bedrijfsmatige, of recreatieve doeleinden of een gemeenschappelijk deel zijn;
b) ontsloten worden via een eigen afsluitbare toegang vanaf de openbare weg, een erf of een gedeelde circulatieruimte;
c) in functioneel opzicht zelfstandig zijn;
45° geconcentreerde zonnethermie-installatie: een installatie die ingestraalde zonne-energie concentreert voor nuttige toepassing door van reflecterende oppervlakken gebruik te maken;
46° ...
46/2° gedeeltelijke herbouw: het bouwen van een nieuw gebouw na voorafgaande sloopwerken van een deel van een bestaand gebouw, al dan niet gecombineerd met de renovatie van overblijvende delen van het bestaande gebouw, waarbij het nieuwe deel een beschermd volume heeft dat groter is dan 800m3 of minstens een wooneenheid bevat of een renovatie van een bestaand gebouw, waarbij minstens 75% van de scheidingsconstructies die het totale beschermd volume van het gebouw na de werken omhullen en die grenzen aan de buitenomgeving, nieuw zijn;
47° gezondheidsvoorziening : een organisatie die erkend is door de Vlaamse Gemeenschap en activiteiten uitoefent op het gebied van de zorgverstrekking, de gezondheidsopvoeding en de preventieve gezondheidszorg, vermeld in artikel 5, § 1, I, van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen, met uitzondering van de voorzieningen werkzaam op het vlak van de medisch verantwoorde sportbeoefening;
47° /1 grote niet-residentiële eenheid: een niet-residentiële eenheid die geen kleine niet-residentiële eenheid is;
47°/1/1 herbebossing: het herstel van een bosareaal langs natuurlijke of kunstmatige weg, nadat de vorige begroeiing door het omhakken ervan of als gevolg van natuurlijke oorzaken, zoals brand of storm, is verwijderd;
```

### flemish-energy-decree-2010 p-468516ec0598161f706a8331 (context by lk-11769f61-fe07-4775-bbb1-9f240afa38a9)

```text
47/2° herbouw: het bouwen van een nieuw gebouw na de voorafgaande volledige sloop van een bestaand gebouw;
47° /2/1 hoofdbestemming: voor een gebouweenheid die bestaat uit verschillende gebouwdelen met een verschillende bestemming, wordt de hoofdbestemming van de gebouweenheid bepaald op basis van de totale bruikbare vloeroppervlakte die ingenomen is door elke bestemming in de gebouweenheid. Als gebouwdelen met de bestemming industrie meer dan 70% van de bruikbare vloeroppervlakte innemen, is de hoofdbestemming industrie. In alle andere gevallen wordt de hoofdbestemming gelijkgesteld aan de bestemming van de gebouwdelen met een andere bestemming dan industrie die de grootste bruikbare vloeroppervlakte beslaan. Als er geen grootste bruikbare vloeroppervlakte bepaald kan worden, is de hoofdbestemming niet residentieel;
47° /3 hoofdkrediet: een hypothecair krediet met een onroerende bestemming, als vermeld in artikel I.9, 53/1°, van het Wetboek van economisch recht, dat uitsluitend of hoofdzakelijk bestemd is om het verwerven van woningen of appartementen te financieren, en dat wanneer er in dit kader meerdere kredieten werden afgesloten aan de volgende cumulatieve voorwaarden voldoet:
a) het hoofdkrediet kan nooit een overbruggingskrediet zijn;
b) het hoofdkrediet is het krediet dat betrekking heeft op het hoogste bedrag;
47° /3/1 horizontale dakoppervlakte: voor de toepassing van titel VI, hoofdstuk VII, de oppervlakte van de projectie van de buitenafmetingen van de overdekte constructie op een horizontaal vlak;
47/4° houtplantage: bos bestaande uit gelijkjarige bomen van één of enkele soorten, meestal exoten, aangelegd in een gelijkmatig verband door planten of zaaien met houtproductie als doel;
48° huishoudelijke eindafnemer : ofwel elke natuurlijke persoon die elektriciteit afneemt om te voorzien in zijn behoeften of die van de personen die samen met hem in de woning in kwestie verblijven, behalve als het leveringscontract voor de levering van elektriciteit op het afnamepunt in kwestie werd gesloten door een rechtspersoon, ofwel de eigenaar van de woning in kwestie, behalve als het leveringscontract voor de levering van elektriciteit op het afnamepunt in kwestie werd gesloten door een rechtspersoon;
48° /0 hypothecair krediet: een hypothecair krediet als vermeld in artikel I.9, 53/1°, van het Wetboek van economisch recht;
48/1° individuele verbruiksmeter voor het warmte-, koelings- of warmwaterverbruik: een instrument dat ontworpen is om het verbruik van verwarming, koeling en warm water in een eenheid te meten, op te slaan en weer te geven;
49° industrieel gebouw : gebouw dat bestemd is voor de productie, de bewerking, de opslag of manipulatie van goederen;
50° ingrijpende energetische renovatie : een functiewijziging met een beschermd volume groter dan 800 m3 of een renovatie waarbij minstens de opwekkers om een specifiek binnenklimaat te realiseren volledig worden vervangen en minstens 75% van de bestaande en nieuwe scheidingsconstructies die het beschermd volume omhullen en die grenzen aan de buitenomgeving worden geïsoleerd, voor zover het geen ontmanteling, gedeeltelijke herbouw of herbouw betreft;
50° /1 ingrijpende renovatie: voor de toepassing van titel IX/1, de renovatie van een gebouw of parkeergebouw, waarbij meer dan 25% van de oppervlakte van de bouwschil een renovatie ondergaat;
51° inspectieprotocol niet-residentieel: het document dat de minister bepaalt en dat de werkwijze vastlegt voor de opmaak van het EPC. De minister bepaalt minstens op welke wijze de inspectie ter plaatse wordt uitgevoerd, op welke wijze het projectdossier wordt samengesteld alsook de manier waarop de energiedeskundige type D de gegevens op een uniforme manier moet verzamelen, meten en omzetten bij gebruik van de certificatiesoftware niet-residentieel;
52° inspectieprotocol residentieel : het document dat de minister bepaalt en dat de werkwijze vastlegt voor de opmaak van het EPC. De minister bepaalt minstens op welke wijze de inspectie ter plaatse wordt uitgevoerd, op welke wijze het projectdossier wordt samengesteld alsook de manier waarop de energiedeskundige type A de gegevens op een uniforme manier moet verzamelen, meten en omzetten bij gebruik van de certificatiesoftware residentieel;
53° Inspectieprotocol : inspectieprotocol residentieel of inspectieprotocol niet-residentieel;
53° /1 integraal milieujaarverslag: het verslag waarvan het model is opgenomen in bijlage I die gevoegd is bij het besluit van de Vlaamse Regering van 2 april 2004 tot invoering van het integrale milieujaarverslag;
54° intern verzelfstandigd agentschap: een agentschap als vermeld in artikel III.1, tweede lid, van het bestuursdecreet van 7 december 2018;
55° inventaris van het bouwkundig erfgoed : de inventaris van het bouwkundig erfgoed, vermeld in artikel 4.1.1 van het Onroerenderfgoeddecreet van 12 juli 2013;
55° /1 investeerder: de natuurlijke persoon of rechtspersoon die de werkzaamheden financiert en aan wie de facturen voor de werkzaamheden gericht zijn
```

### flemish-energy-decree-2010 p-e7e35217be8bdd125da67a49 (context by lk-11769f61-fe07-4775-bbb1-9f240afa38a9)

```text
§3. De premies, vermeld in artikel 6.4.1/1, eerste lid, 2°, 3° en 4°, worden beschouwd als één categorie van werkzaamheden en kunnen slechts in eenzelfde premieaanvraag worden aangevraagd.
De premies, vermeld in artikel 6.4.1/5, eerste lid, 2°, 3° en 4°, worden beschouwd als één categorie van werkzaamheden en kunnen slechts in eenzelfde premieaanvraag worden aangevraagd.
Gedurende een periode van vijf jaar te rekenen vanaf de aanvraagdatum van de toegekende aanvraag van een premie, vermeld in artikel 6.4.1/1 en 6.4.1/5, kan dezelfde investeerder voor dezelfde categorie van werken waarvoor een premie is toegekend, niet opnieuw een premie aanvragen voor hetzelfde gebouw.
Gedurende een periode van tien jaar te rekenen vanaf de aanvraagdatum van de toegekende aanvraag van een premie, vermeld in artikel 6.4.1/1/1 en 6.4.1/5/1, kan dezelfde investeerder voor dezelfde categorie van werken waarvoor een premie is toegekend, niet opnieuw een premie aanvragen voor hetzelfde gebouw.
```

### flemish-energy-decree-2010 p-c1bd7ff91e1e6804818b7f0f (cited by lk-11769f61-fe07-4775-bbb1-9f240afa38a9)

```text
§4. De elektriciteitsdistributienetbeheerders kennen aan investeerders in andere gebouwen dan premiewoningen, woongebouwen of collectieve woongebouwen die aangesloten zijn op gesloten distributienetten die gekoppeld zijn aan hun net, de premies, vermeld in artikel 6.4.1/5, 6.4.1/5/1 en 6.4.1/5/2, § 1, § 2 en § 3, toe, als die gebouwen in het Vlaamse Gewest liggen. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing.
De elektriciteitsdistributienetbeheerders kennen aan investeerders in gebouwen in het Vlaamse Gewest die aangesloten zijn op privédistributienetten, vermeld in artikel 4.7.1, § 2, eerste lid, 1°, van het Energiedecreet van 8 mei 2009, de premies, vermeld in artikel 6.4.1/1 tot en met 6.4.1/5/2, toe. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing.
De beheerder van het plaatselijk vervoernet van elektriciteit kent aan investeerders in andere gebouwen dan woningen, wooneenheden of woongebouwen die aangesloten zijn op gesloten distributienetten die gekoppeld zijn aan zijn net, de premies, vermeld in artikel 6.4.1/5/2, § 3, toe, als die gebouwen in het Vlaamse Gewest liggen. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing.
```

### flemish-energy-decree-2010 p-2a1acc49ff737f3dd350cc60 (context by lk-11769f61-fe07-4775-bbb1-9f240afa38a9)

```text
§5. De premies, vermeld in artikel 6.4.1/1 tot en met 6.4.1/5/2, § 1, kunnen pas worden aangevraagd nadat de eindfactuur voor de uitgevoerde werkzaamheden is opgemaakt.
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

### flemish-energy-decree-2010 p-ca73309b2420e30882c78401 (context by lk-11769f61-fe07-4775-bbb1-9f240afa38a9)

```text
§3. De premies, vermeld in artikel 6.4.1/1, eerste lid, 2°, 3° en 4°, worden beschouwd als één categorie van werkzaamheden en kunnen slechts in eenzelfde premieaanvraag worden aangevraagd.
De premies, vermeld in artikel 6.4.1/5, eerste lid, 2°, 3° en 4°, worden beschouwd als één categorie van werkzaamheden en kunnen slechts in eenzelfde premieaanvraag worden aangevraagd.
Gedurende een periode van vijf jaar te rekenen vanaf de aanvraagdatum van de toegekende aanvraag van een premie, vermeld in artikel 6.4.1/1 en 6.4.1/5, kan dezelfde investeerder voor dezelfde categorie van werken waarvoor een premie is toegekend, niet opnieuw een premie aanvragen voor hetzelfde gebouw.
Gedurende een periode van tien jaar te rekenen vanaf de aanvraagdatum van de toegekende aanvraag van een premie, vermeld in artikel 6.4.1/1/1 en 6.4.1/5/1, kan dezelfde investeerder voor dezelfde categorie van werken waarvoor een premie is toegekend, niet opnieuw een premie aanvragen voor hetzelfde gebouw.
```

### flemish-energy-decree-2010 p-548792c22869b91fb5037903 (cited by lk-11769f61-fe07-4775-bbb1-9f240afa38a9)

```text
§4. De elektriciteitsdistributienetbeheerders kennen aan investeerders in andere gebouwen dan premiewoningen, woongebouwen of collectieve woongebouwen die aangesloten zijn op gesloten distributienetten die gekoppeld zijn aan hun net, de premies, vermeld in artikel 6.4.1/5, 6.4.1/5/1 en 6.4.1/5/2, § 1, § 2 en § 3, toe, als die gebouwen in het Vlaamse Gewest liggen. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing.
De elektriciteitsdistributienetbeheerders kennen aan investeerders in gebouwen in het Vlaamse Gewest die aangesloten zijn op privédistributienetten, vermeld in artikel 4.7.1, § 2, eerste lid, 1°, van het Energiedecreet van 8 mei 2009, de premies, vermeld in artikel 6.4.1/1 tot en met 6.4.1/5/2, toe. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing.
De beheerder van het plaatselijk vervoernet van elektriciteit kent aan investeerders in andere gebouwen dan woningen, wooneenheden of woongebouwen die aangesloten zijn op gesloten distributienetten die gekoppeld zijn aan zijn net, de premies, vermeld in artikel 6.4.1/5/2, § 3, toe, als die gebouwen in het Vlaamse Gewest liggen. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing.
```

### flemish-energy-decree-2010 p-340f1787b5a6bce02506ad24 (context by lk-11769f61-fe07-4775-bbb1-9f240afa38a9)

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

### flemish-energy-climate-amending-decree-2026-05-29 p-0360603777c6b42f29da643f (context by lk-11769f61-fe07-4775-bbb1-9f240afa38a9)

```text
Art. 16. In artikel 5.7.1, eerste lid, 1°, o) van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 4 februari 2022, worden de woorden "professioneel invorderingsbureau" vervangen door de zinsnede "onderneming die voor rekening van de leverancier onbetaalde schulden minnelijk zal invorderen of die tegen betaling overgenomen schuldvorderingen minnelijk zal invorderen, in het kader van de toepassing van artikel XIX.20, § 1 van het Wetboek van economisch recht".
```

### flemish-energy-climate-amending-decree-2026-05-29 p-7369de9097f82bead196f68d (cited by lk-11769f61-fe07-4775-bbb1-9f240afa38a9)

```text
Art. 17. In artikel 6.4.1/5/2 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 4 februari 2022 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 12 december 2025 worden de volgende wijzigingen aangebracht:
1° paragraaf 1 wordt opgeheven;
2° paragraaf 2 wordt opgeheven;
3° paragraaf 4 wordt opgeheven;
4° in paragraaf 5, eerste lid wordt de zin "De premie vermeld in paragraaf 1, wordt altijd begrensd tot maximum 40% van de in aanmerking komende investeringskosten, exclusief btw." opgeheven;
5° in paragraaf 5, eerste lid wordt de zinsnede "2," opgeheven;
6° in paragraaf 5, eerste lid wordt de zinsnede "en 4," opgeheven;
7° in paragraaf 5, worden het tweede lid tot en met het derde lid opgeheven;
8° in paragraaf 6 wordt de zinsnede "1, 2," opgeheven;
9° in paragraaf 6 wordt de zinsnede "en 4" opgeheven.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-cb907779d5159db7e3920032 (context by lk-11769f61-fe07-4775-bbb1-9f240afa38a9)

```text
Art. 18. In artikel 6.4.1/6, § 5, eerste lid van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 4 februari 2022, wordt de zinsnede "6.4.1/5/2, § 1," vervangen door de zinsnede "6.4.1/5/1,".
```

### flemish-energy-climate-amending-decree-2026-05-29 p-46045bb50572ae134e67d5df (context by lk-11769f61-fe07-4775-bbb1-9f240afa38a9)

```text
Artikel 35 en 53 zijn uitsluitend van toepassing op alle EPB-dossiers waarvoor op de datum van inwerkingtreding van artikel 53 de definitieve EPB-aangifte nog niet werd ingediend.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-af3bdf0dcf39ffa497ece9d5 (cited by lk-11769f61-fe07-4775-bbb1-9f240afa38a9)

```text
Art. 69. Artikel 48 treedt in werking op de dag van de bekendmaking ervan in het Belgisch Staatsblad.
Artikelen 31 en 42 treden in werking op 1 juli 2026.
Artikelen 43 tot en met 47 treden in werking op 1 september 2026.
Artikelen 17, 18 en 26 treden in werking op 1 januari 2027.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-737d3511083b71c08399e922 (context by lk-11769f61-fe07-4775-bbb1-9f240afa38a9)

```text
Art. 70. De Vlaamse minister, bevoegd voor de energie, en de Vlaamse minister, bevoegd voor het klimaat, zijn, ieder wat de eigen bevoegdheid betreft, belast met de uitvoering van dit besluit.
Brussel, 29 mei 2026.
De minister-president van de Vlaamse Regering,
M. DIEPENDAELE
De Vlaamse minister van Wonen, Energie en Klimaat, Toerisme en Jeugd,
H. BONTE
```

### flemish-vlarel-2010 p-3e94edd49a4a8fa500f0f6fc (context by lk-0b610e80-943b-4a63-99c8-f0cfd95cb4c8)

```text
ART. 56. (vanaf 2013-05-03)
```

### flemish-vlarel-2010 p-bb6610a94e53cb2832426130 (cited by lk-0b610e80-943b-4a63-99c8-f0cfd95cb4c8)

```text
§ 1. De bevoegde afdeling publiceert op haar website de voorwaarden, de modaliteiten die moeten zijn vervuld bij de indiening van de erkenningsaanvraag, de procedure en de lijsten van de erkende personen. Op vraag van de erkenninghouder kunnen gegevens van de erkende persoon niet gepubliceerd worden op de website van de bevoegde afdeling.
```

### flemish-vlarel-2010 p-c76831eca22b2d101bb75219 (context by lk-0b610e80-943b-4a63-99c8-f0cfd95cb4c8)

```text
§ 2. De bevoegde afdeling verschaft op eenvoudig verzoek alle algemene informatie over de procedure tot erkenning en de toepassing van de erkenningsvoorwaarden.
```

### flemish-vlarel-2010 p-112460de9129c6bb3c5fad0f (context by lk-0b610e80-943b-4a63-99c8-f0cfd95cb4c8)

```text
§ 5. De gelijkwaardigheid van een bepaalde titel ten aanzien van een erkenning geldt voor alle andere identieke titels.
```

### flemish-vlarel-2010 p-de2d4314ea4e844ae97d4496 (cited by lk-0b610e80-943b-4a63-99c8-f0cfd95cb4c8)

```text
§ 6. De titel die gelijkwaardig wordt bevonden aan een erkenning als vermeld in artikel 6, wordt opgenomen in de lijst van gelijkwaardige titels die wordt gepubliceerd op de website van de bevoegde afdeling.
```

### flemish-vlarel-2010 p-a4039eafd2c4dd2bc7214ccc (context by lk-0b610e80-943b-4a63-99c8-f0cfd95cb4c8)

```text
ART 37. (vanaf 2019-10-01)
De erkende milieudeskundige in de discipline geluid en trillingen, vermeld in artikel 6, 1°, c), 1) en 2) :
1° beschikt minstens over de apparatuur, vermeld in bijlage 8, die bij dit besluit is gevoegd;
2° kan de nodige software voor het uitvoeren van zijn taken hanteren en de resultaten ervan correct interpreteren;
3° houdt een kwaliteitshandboek bij dat minstens de inhoud, vermeld in bijlage 7, die bij dit besluit is gevoegd, bevat;
4° beschikt over de nodige vakliteratuur en gegevens over de uit te voeren taken met betrekking tot de erkenning;
5° blijft op de hoogte van de recentste ontwikkelingen en wetgeving inzake de discipline geluid en trillingen door jaarlijks een bijscholing van minstens acht uur te volgen;
6° keurt de sonometers die door de overheden, belast met de controle op de toepassing van de wet Geluidshinder en de uitvoeringsbesluiten ervan, worden aangeboden, en levert daarvan een attest af dat de deugdelijkheid en de nauwkeurigheid van de apparatuur waarborgt voor een periode van twaalf maanden;
7° heeft geen rechtstreeks belang in een bedrijf dat apparaten, toestellen of andere akoestische producten die met geluidsmeting of lawaaibestrijding te maken hebben, fabriceert of verhandelt.
8° houdt de logboeken en de procedures, vermeld in bijlage 7/1, die bij dit besluit is gevoegd, ten minste vijf jaar bij;
9° kalibreert de meetapparatuur op de tijdstippen die hieronder aangegeven worden, en houdt de resultaten daarvan bij in een logboek :
a) eerstelijnskalibratie : ijking van meetapparatuur voor en na elke meting;
b) tweedelijnskalibratie : jaarlijkse reciproque ijking van meetapparatuur met behulp van een extern gekalibreerd referentiemeetapparaat;
c) derdelijnskalibratie : tweejaarlijkse externe ijking van een referentiemeetapparaat;
10° houdt de meetgegevens van onderzoeken in het kader van de erkenning ten minste vijf jaar bij.
11° mag zijn erkenning niet gebruiken als :
a) hij, in rechte of in feite, bestuursmandaten opneemt of bestuursfuncties uitoefent bij de opdrachtgever;
b) de opdrachtgever, zelf of met een tussenpersoon, in rechte of in feite bestuursmandaten opneemt of bestuursfuncties uitoefent bij de erkende persoon;
c) hij bloed- of aanverwant in de rechte lijn tot en met de derde graad en in de zijlijn tot en met de vierde graad is met de opdrachtgever;
d) er financiële banden zijn tussen hem en de opdrachtgever;
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-c4e60d4d7f0c78b10430648c (context by lk-0b610e80-943b-4a63-99c8-f0cfd95cb4c8)

```text
Artikel 76
6. Luidens artikel 76 heeft het te nemen besluit (Met uitzondering van de bepalingen genoemd in artikel 75 van het ontwerp.) uitwerking met terugwerkende kracht, met ingang van 1 juli 2026.
Gevraagd naar een verantwoording voor de terugwerkende kracht, verklaarde de gemachtigde het volgende:
“1 juli 2026 is de datum waarop de herziene RIE omgezet moest zijn en die daarom vooropgesteld werd als datum van inwerkingtreding van het wijzigingsbesluit. Aangezien we deze datum niet gehaald hebben, zal de datum van inwerkingtreding aangepast worden naar een latere datum (allicht 3 november).”
Rekening houdend met hetgeen hiervoor werd opgemerkt over de rechtsgrondbiedende bepalingen van het DABM die worden vervangen bij het decreet van 10 juli 2026 (opmerking 3.2.1), kan hiermee worden ingestemd.
TOEKOMSTIGE ARTIKELVERSIES
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-0e8c2a379fa91ff41f199a3a (cited by lk-0b610e80-943b-4a63-99c8-f0cfd95cb4c8, lk-6e516e57-7e44-4d32-a986-3221bf767623, lk-3e88c220-be60-46c0-9677-27acf17e9432)

```text
ART 51. (vanaf 2027-01-01)
In artikel 4, 43°, a), van het VLAREL van 19 november 2010, ingevoegd bij het besluit van de Vlaamse Regering van 1 maart 2013 en vervangen bij het besluit van de Vlaamse Regering van 31 januari 2025, wordt de zinsnede “2°, d), 3°, 4°, a) en e)” vervangen door de zinsnede “2°, d), 4°, a) en e)”.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-9c71cff23ff7ea37b50ee366 (cited by lk-0b610e80-943b-4a63-99c8-f0cfd95cb4c8, lk-6e516e57-7e44-4d32-a986-3221bf767623, lk-3e88c220-be60-46c0-9677-27acf17e9432)

```text
ART 52. (vanaf 2027-01-01)
In artikel 6 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 21 juni 2024, worden de volgende wijzigingen aangebracht:
1° punt 3° wordt opgeheven;
2° in punt 4° wordt de zinsnede “artikel 4.1.9.1.2, §3,” vervangen door de zinsnede “artikel 4.1.9.2.2, §2 en 3,”.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-ffd13984297c0ee266b3748e (context by lk-0b610e80-943b-4a63-99c8-f0cfd95cb4c8, lk-6e516e57-7e44-4d32-a986-3221bf767623, lk-3e88c220-be60-46c0-9677-27acf17e9432)

```text
ART 53. (vanaf 2027-01-01)
In hoofdstuk 4, afdeling 3, van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 6 december 2024, wordt onderafdeling 3, die bestaat uit artikel 18 en 19, opgeheven.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-320a489a5918e8f01b126bcd (context by lk-0b610e80-943b-4a63-99c8-f0cfd95cb4c8, lk-6e516e57-7e44-4d32-a986-3221bf767623, lk-11846edc-2e71-424b-937b-9bfd65e04f6f, lk-3e88c220-be60-46c0-9677-27acf17e9432)

```text
ART 75. (vanaf 2026-11-03)
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-237647af439dc8d14a0e1e3d (cited by lk-0b610e80-943b-4a63-99c8-f0cfd95cb4c8, lk-6e516e57-7e44-4d32-a986-3221bf767623, lk-11846edc-2e71-424b-937b-9bfd65e04f6f, lk-3e88c220-be60-46c0-9677-27acf17e9432)

```text
Artikel 51 tot en met 56, 58 tot en met 60 en 64 treden in werking op 1 januari 2027.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-2ff4013acf9f2da7caaf1394 (context by lk-0b610e80-943b-4a63-99c8-f0cfd95cb4c8, lk-6e516e57-7e44-4d32-a986-3221bf767623, lk-11846edc-2e71-424b-937b-9bfd65e04f6f, lk-3e88c220-be60-46c0-9677-27acf17e9432)

```text
ART 76. (vanaf 2026-11-03)
De volgende regelgevende teksten treden in werking op 3 november 2026:
1° het decreet van 10 juli 2026 tot wijziging van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid en het decreet van 25 april 2014 betreffende de omgevingsvergunning, wat betreft de omzetting van richtlijn (EU) 2024/1785 van het Europees Parlement en de Raad van 24 april 2024 tot wijziging van Richtlijn 2010/75/EU van het Europees Parlement en de Raad inzake industriële emissies (geïntegreerde preventie en bestrijding van verontreiniging) en Richtlijn 1999/31/EG van de Raad betreffende het storten van afvalstoffen en andere diverse wijzigingen ter optimalisatie;
2° dit besluit, met uitzondering van artikel 51 tot en met 56, 58 tot en met 60 en 64.
```

### flemish-vlarel-2010 p-0783415fc995ea87fa41d188 (cited by lk-0b610e80-943b-4a63-99c8-f0cfd95cb4c8, lk-9ad43caf-ba81-43a6-a6f8-fce9bbafdb9e)

```text
De houders van een erkenning in een van de disciplines, vermeld in het eerste lid, 7°, a), zijn ook erkend voor de aanleg, wijziging en verbouwing van peilputten.
b) koeltechnisch bedrijf als vermeld in artikel 5.16.3.3, § 1bis, of artikel 6.8.1.1 van titel II van het VLAREM;
c) bedrijf voor brandbeveiligingsapparatuur als vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;
8° keuringsinstelling voor het keuren van een koeltechnisch bedrijf als vermeld in artikel 25/4, 4°.
```

### flemish-vlarel-2010 p-a2f55c5bc4aae5cbaf3e09c5 (context by lk-6e516e57-7e44-4d32-a986-3221bf767623, lk-11846edc-2e71-424b-937b-9bfd65e04f6f)

```text
§ 1. De erkenning vervalt van rechtswege op de dag dat de erkenninghouder aan de bevoegde afdeling de stopzetting van het gebruik van de erkenning meedeelt.
§1/1. De erkenning als laboratorium als vermeld in artikel 6, 5°, a), voor een deeldomein van een pakket vervalt van rechtswege als het deeldomein niet meer vastgelegd is door de minister.
```

### flemish-vlarel-2010 p-4c0e5a6f5f41863bec3dea4a (cited by lk-6e516e57-7e44-4d32-a986-3221bf767623, lk-11846edc-2e71-424b-937b-9bfd65e04f6f)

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

### flemish-vlarel-2010 p-74af18caec36e0f8648a9ff1 (cited by lk-6e516e57-7e44-4d32-a986-3221bf767623, lk-11846edc-2e71-424b-937b-9bfd65e04f6f)

```text
§ 3. In afwijking van paragraaf 2, 2/1, 2/3 en 2/4, 1° vervalt de erkenning niet van rechtswege als de bevoegde afdeling beslist, op basis van de door de erkende persoon voor te leggen bewijzen, dat hij om redenen van overmacht niet in staat was de bijscholing te volgen of de proef af te leggen. Als de bevoegde afdeling tot die beslissing komt, zal ze de erkende persoon een nieuwe termijn opleggen waarbinnen die de bijscholing moet volgen of met gunstig gevolg de proef moet afleggen, opdat zijn erkenning niet van rechtswege zou vervallen.
§3/0. In afwijking van paragraaf 2, 2/1 en 2/3 vervallen de erkenningen voor deskundigen en technici, vermeld in artikel 6, 1°, f) en 2°, a), b), d), e) en f) niet van rechtswege als de bevoegde afdeling beslist dat geen van de erkende personen om redenen van overmacht in staat is de bijscholing te volgen of de proef af te leggen. Als de bevoegde afdeling tot die beslissing komt, zal ze die erkende personen een nieuwe termijn opleggen waarbinnen de bijscholing wordt gevolgd of met gunstig gevolg de proef wordt afgelegd, opdat de erkenning niet van rechtswege vervalt.
§ 3/1. De erkenning van een bodemsaneringsdeskundige als vermeld in artikel 6, 6°, vervalt van rechtswege in de volgende gevallen :
1° als het gaat om een bodemsaneringsdeskundige van type 1 : hij beschikt gedurende een periode van negentig opeenvolgende dagen niet over minstens één persoon met een individuele handtekeningsbevoegdheid als vermeld in artikel 53/4, § 2, eerste lid;
2° als het gaat om een bodemsaneringsdeskundige van type 2 : hij beschikt gedurende een periode van negentig opeenvolgende dagen niet over minstens één persoon met een individuele handtekeningsbevoegdheid als vermeld in artikel 53/4, § 2, tweede lid.
```

### flemish-vlarel-2010 p-90bb5697c77a526a3d608f02 (context by lk-6e516e57-7e44-4d32-a986-3221bf767623, lk-11846edc-2e71-424b-937b-9bfd65e04f6f)

```text
§ 4. De bevoegde afdeling brengt de persoon op de hoogte van de schorsing of het verval van rechtswege van zijn erkenning.
```

### flemish-vlarel-2010 p-838bfd55a70c736453870119 (context by lk-6e516e57-7e44-4d32-a986-3221bf767623)

```text
- boorbedrijf
a) voor een eerste discipline | 100 euro
b) per bijkomende discipline | 25 euro
- koeltechnisch bedrijf | 100 euro
- bedrijf voor brandbeveiligingsapparatuur | 100 euro
BIJLAGE 23 (vanaf 2025-03-02)
Bijlage 23. Onderdelen van de opleiding voor de monsternemer, vermeld in artikel 53/1, §6, en 53/2, §6
De opleiding bestaat uit ten minste de volgende onderdelen:
1° een theoretisch onderdeel:
a) de kwaliteitsprocedures en technische procedures van het erkende laboratorium in wiens opdracht de monsternemer monsternames wenst uit te voeren en dit met betrekking tot het nemen van bodemmonsters conform het BOC of het BAM;
b) het VLAREL inzake de registratie als monsternemer;
c) het BAM inzake het nemen van bodemmonsters voor een registratie als monsternemer in het kader van het Mestdecreet en de uitvoeringsbesluiten;
d) het BOC inzake het nemen van bodemmonsters voor een registratie als monsternemer in het kader van het besluit van de Vlaamse Regering van 21 april 2023 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van het gemeenschappelijk landbouwbeleid;
2° een praktisch onderdeel:
a) het correct uitvoeren van een monstername conform het BAM voor een registratie als monsternemer in het kader van het Mestdecreet en de uitvoeringsbesluiten;
b) het correct uitvoeren van een monstername conform het BOC voor een registratie als monsternemer in het kader van het besluit van de Vlaamse Regering van 21 april 2023 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van het gemeenschappelijk landbouwbeleid;
c) de bewaring en het transport van bodemmonsters;
d) de bediening en het onderhoud van alle apparatuur in het kader van monsternames.
```

### flemish-vlarel-2010 p-703c7f8145ff1a2b35f861e6 (cited by lk-6e516e57-7e44-4d32-a986-3221bf767623)

```text
ART. 55. (vanaf 2025-01-01 tot 2026-12-31)
```

### flemish-vlarel-2010 p-5e66257c3c50671a5a39ea76 (context by lk-6e516e57-7e44-4d32-a986-3221bf767623, lk-11846edc-2e71-424b-937b-9bfd65e04f6f)

```text
§ 1. De erkenning vervalt van rechtswege op de dag dat de erkenninghouder aan de bevoegde afdeling de stopzetting van het gebruik van de erkenning meedeelt.
§1/1. De erkenning als laboratorium als vermeld in artikel 6, 5°, a), voor een deeldomein van een pakket vervalt van rechtswege als het deeldomein niet meer vastgelegd is door de minister.
```

### flemish-vlarel-2010 p-40af349db8ce4902ccd16f5e (cited by lk-6e516e57-7e44-4d32-a986-3221bf767623, lk-11846edc-2e71-424b-937b-9bfd65e04f6f)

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

### flemish-vlarel-2010 p-92c93f871f810ae9ca235d5a (cited by lk-6e516e57-7e44-4d32-a986-3221bf767623, lk-11846edc-2e71-424b-937b-9bfd65e04f6f)

```text
§ 3. In afwijking van paragraaf 2, 2/1, 2/3 en 2/4, 1° vervalt de erkenning niet van rechtswege als de bevoegde afdeling beslist, op basis van de door de erkende persoon voor te leggen bewijzen, dat hij om redenen van overmacht niet in staat was de bijscholing te volgen of de proef af te leggen. Als de bevoegde afdeling tot die beslissing komt, zal ze de erkende persoon een nieuwe termijn opleggen waarbinnen die de bijscholing moet volgen of met gunstig gevolg de proef moet afleggen, opdat zijn erkenning niet van rechtswege zou vervallen.
§3/0. In afwijking van paragraaf 2, 2/1 en 2/3 vervallen de erkenningen voor deskundigen en technici, vermeld in artikel 6, 1°, f) en 2°, a), b), d), e) en f) niet van rechtswege als de bevoegde afdeling beslist dat geen van de erkende personen om redenen van overmacht in staat is de bijscholing te volgen of de proef af te leggen. Als de bevoegde afdeling tot die beslissing komt, zal ze die erkende personen een nieuwe termijn opleggen waarbinnen de bijscholing wordt gevolgd of met gunstig gevolg de proef wordt afgelegd, opdat de erkenning niet van rechtswege vervalt.
§ 3/1. De erkenning van een bodemsaneringsdeskundige als vermeld in artikel 6, 6°, vervalt van rechtswege in de volgende gevallen :
1° als het gaat om een bodemsaneringsdeskundige van type 1 : hij beschikt gedurende een periode van negentig opeenvolgende dagen niet over minstens één persoon met een individuele handtekeningsbevoegdheid als vermeld in artikel 53/4, § 2, eerste lid;
2° als het gaat om een bodemsaneringsdeskundige van type 2 : hij beschikt gedurende een periode van negentig opeenvolgende dagen niet over minstens één persoon met een individuele handtekeningsbevoegdheid als vermeld in artikel 53/4, § 2, tweede lid.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-3016bfd2fa006a2eabd3c424 (cited by lk-6e516e57-7e44-4d32-a986-3221bf767623, lk-11846edc-2e71-424b-937b-9bfd65e04f6f, lk-3e88c220-be60-46c0-9677-27acf17e9432)

```text
ART 58. (vanaf 2027-01-01)
In artikel 54/1, §2, eerste lid, 1°, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 1 maart 2013, vervangen bij het besluit van de Vlaamse Regering van 18 maart 2016 en gewijzigd bij het besluit van de Vlaamse Regering van 31 januari 2025, wordt de zinsnede “1° tot en met 10°, 12°, b), 13° en 15°” vervangen door de zinsnede “1° tot en met 4°, 6° tot en met 10°, 12°, b), en 13°”.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-450c9af4a634cdc988605120 (cited by lk-6e516e57-7e44-4d32-a986-3221bf767623, lk-11846edc-2e71-424b-937b-9bfd65e04f6f, lk-3e88c220-be60-46c0-9677-27acf17e9432)

```text
ART 59. (vanaf 2027-01-01)
In artikel 55, §2/1 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 1 maart 2013 en gewijzigd bij het besluit van de Vlaamse Regering van 3 mei 2019 worden de volgende wijzigingen aangebracht:
1° in het eerste lid wordt de zinsnede “of een milieucoördinator als vermeld in artikel 6, 3°, a),” opgeheven;
2° het derde en het vierde lid worden opgeheven.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-94e6a3a7c2f4cc3db956e103 (context by lk-6e516e57-7e44-4d32-a986-3221bf767623, lk-11846edc-2e71-424b-937b-9bfd65e04f6f)

```text
ART 60. (vanaf 2027-01-01)
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-3a03fceab1e064b7456bbe8b (context by lk-6e516e57-7e44-4d32-a986-3221bf767623)

```text
Art. 4.1.9.2.2. §1. Met behoud van de toepassing van artikel 3.2.3 van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid beschikt de milieucoördinator over voldoende kennis van de milieuregelgeving die van toepassing is op de ingedeelde inrichtingen of activiteiten waarop zijn aanstelling betrekking heeft. De milieucoördinator bezit de nodige technische kennis om mogelijke milieuproblemen binnen die ingedeelde inrichtingen of activiteiten te bestuderen.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-f2816fb8b96d4590983c61b3 (cited by lk-6e516e57-7e44-4d32-a986-3221bf767623)

```text
§2. Voor de inrichtingen of activiteiten die in de vijfde kolom van de indelingslijst met de letter “A” zijn aangeduid of voor de milieutechnische eenheid of een groep van inrichtingen of activiteiten die een dergelijke inrichting of activiteit omvat, beschikt de milieucoördinator over minstens een van de volgende kwalificaties:
1° de graad van master of een daarmee gelijkgeschakelde graad als vermeld in artikel II.60 en II.377 van de Codex Hoger Onderwijs van 11 oktober 2013, uit een afstudeerrichting voor master als vermeld in bijlage 4.1.9.2.2 die bij dit besluit is gevoegd;
2° de graad van master of een daarmee gelijkgeschakelde graad als vermeld in artikel II.60 en II.377 van de Codex Hoger Onderwijs van 11 oktober 2013 en een nuttige ervaring van minstens drie jaar met betrekking tot bedrijfsinterne milieuzorg;
3° de graad van bachelor of een daarmee gelijkgeschakelde graad als vermeld in artikel II.59, II.60 en II.378 van de Codex Hoger Onderwijs van 11 oktober 2013, uit een afstudeerrichting voor bachelor als vermeld in bijlage 4.1.9.2.2 die bij dit besluit is gevoegd en een nuttige ervaring van minstens drie jaar met betrekking tot bedrijfsinterne milieuzorg;
4° de graad van bachelor of een daarmee gelijkgeschakelde graad als vermeld in de Codex Hoger Onderwijs van 11 oktober 2013 en een nuttige ervaring van minstens vijf jaar met betrekking tot bedrijfsinterne milieuzorg.
Tenzij de milieucoördinator, vermeld in het eerste lid, erkend is als milieucoördinator door de Vlaamse minister op basis van een aanvraag die daarvoor is ingediend voor 1 januari 2000, voldoet de milieucoördinator bovendien aan minstens een van de volgende voorwaarden:
1° met vrucht een cursus aanvullende vorming voor milieucoördinatoren van het eerste niveau hebben afgerond die verstrekt is door een opleidingscentrum dat erkend is met toepassing van het VLAREL van 19 november 2010;
2° met vrucht een overgangscursus van het tweede naar het eerste niveau hebben afgerond die verstrekt is door een opleidingscentrum dat erkend is met toepassing van het VLAREL van 19 november 2010;
3° beschikken over de erkende beroepskwalificatie van milieucoördinator type A, ingeschaald op niveau 7 van de Vlaamse kwalificatiestructuur met toepassing van artikel 12 van het decreet van 30 april 2009 betreffende de kwalificatiestructuur, waarvan de inhoud in overeenstemming is met bijlage 2 van het VLAREL van 19 november 2010.
In afwijking van het eerste lid kan een persoon die erkend werd als milieucoördinator door de Vlaamse minister op basis van een aanvraag die daarvoor is ingediend voor 1 januari 2027 of die voor 3 november 2026 als werknemer van de exploitant de taken van milieucoördinator uitoefende, als milieucoördinator worden aangesteld en aangesteld blijven voor het niveau, de inrichting, de activiteit of de milieutechnische eenheid waarvoor die voordien als milieucoördinator aangesteld was of kon worden aangesteld, alsook voor soortgelijke inrichtingen, activiteiten of milieutechnische eenheden.
In afwijking van het tweede lid kan een persoon die werknemer is van de exploitant eenmalig en voor een periode van maximaal drie jaar als milieucoördinator worden aangesteld op voorwaarde dat die ingeschreven is voor de cursus aanvullende vorming voor milieucoördinatoren.
In afwijking van het eerste en tweede lid kan een persoon die de taken van milieucoördinator als werknemer van de exploitant al uitoefende voor 4 juli 1996, als milieucoördinator worden aangesteld en aangesteld blijven voor de inrichting, activiteit of milieutechnische eenheid waarin die is tewerkgesteld, alsook voor soortgelijke inrichtingen, activiteiten of milieutechnische eenheden.
Tot 1 januari 2027 is het vereist dat de milieucoördinator die geen werknemer is van de exploitant en als milieucoördinator wordt aangesteld voor twee of meer ingedeelde inrichtingen of activiteiten die samen geen milieutechnische eenheid vormen, met toepassing van het VLAREL van 19 november 2010 als milieucoördinator is erkend.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-ae9c7e6c4331f20c3e1b730c (cited by lk-6e516e57-7e44-4d32-a986-3221bf767623)

```text
§3. Voor de inrichtingen of activiteiten die in de vijfde kolom van de indelingslijst met de letter “B” zijn aangeduid of voor de milieutechnische een-heid of een groep van inrichtingen of activiteiten die een dergelijke inrichting of activiteit omvat en die geen inrichting of activiteit als vermeld in paragraaf 2 omvat, beschikt de milieucoördinator over minstens een van de volgende kwalificaties:
1° de graad van bachelor of een daarmee gelijkgeschakelde graad als vermeld in artikel II.59 en II.378 van de Codex Hoger Onderwijs van 11 oktober 2013, uit een afstudeerrichting voor bachelor als vermeld in bijlage 4.1.9.2.2 die bij dit besluit is gevoegd;
2° de graad van bachelor of een daarmee gelijkgeschakelde graad als vermeld in artikel II.59 en II.378 van de Codex Hoger Onderwijs van 11 oktober 2013 en een nuttige ervaring van minstens drie jaar met betrekking tot bedrijfsin-terne milieuzorg;
3° een diploma van het hoger beroepsonderwijs of een studiebewijs dat krachtens een wettelijke norm, een Europese richtlijn of een internationale overeenkomst hiermee als gelijkwaardig wordt erkend, als vermeld in artikel II.176 van de Codex Hoger Onderwijs van 11 oktober 2013, uit een afstudeerrichting voor gegradueerden als vermeld in bijlage 4.1.9.2.2 die bij dit besluit is gevoegd en een nuttige ervaring van minstens drie jaar met betrekking tot bedrijfsinterne milieuzorg;
4° een diploma secundair onderwijs of een gelijkwaardig getuigschrift of certificaat, uit een afstudeerrichting voor secundair onderwijs als vermeld in bijlage 4.1.9.2.2 die bij dit besluit is gevoegd en een nuttige ervaring van minstens vijf jaar met betrekking tot bedrijfsinterne milieuzorg.
Tenzij de milieucoördinator, vermeld in het eerste lid, erkend is als milieucoördinator door de Vlaamse minister op basis van een aanvraag die daarvoor is ingediend voor 1 januari 2000, voldoet de milieucoördinator bovendien aan minstens een van de volgende voorwaarden:
1° met vrucht een cursus aanvullende vorming voor milieucoördinatoren van het tweede niveau hebben afgerond die verstrekt is door een opleidingscentrum, dat erkend is met toepassing van het VLAREL van 19 november 2010;
2° beschikken over de erkende beroepskwalificatie van milieucoördinator type B, ingeschaald op niveau 6 van de Vlaamse kwalificatiestructuur met toepassing van artikel 12 van het decreet van 30 april 2009 betreffende de kwalificatiestructuur, waarvan de inhoud in overeenstemming is met bijlage 2 van het VLAREL van 19 november 2010.
In afwijking van het eerste lid kan een persoon die erkend werd als milieucoördinator door de Vlaamse minister op basis van een aanvraag die daarvoor is ingediend voor 1 januari 2027 of die voor 3 november 2026 als werknemer van de exploitant de taken van milieucoördinator uitoefende, als milieucoördinator worden aangesteld en aangesteld blijven voor het niveau, de inrichting, de activiteit of de milieutechnische eenheid waarvoor die voordien als milieucoördinator aangesteld was of kon worden aangesteld, alsook voor soortgelijke inrichtingen, activiteiten of milieutechnische eenheden.
In afwijking van het tweede lid kan een persoon die werknemer is van de exploitant eenmalig en voor een periode van maximaal drie jaar als milieucoördinator worden aangesteld op voorwaarde dat die ingeschreven is voor de cursus aanvullende vorming voor milieucoördinatoren.
In afwijking van het eerste en tweede lid kan een persoon die de taken van milieucoördinator als werknemer van de exploitant al uitoefende voor 4 juli 1996, als milieucoördinator worden aangesteld en aangesteld blijven voor de inrichting, activiteit of milieutechnische eenheid waarin die is tewerkgesteld, alsook voor soortgelijke inrichtingen, activiteiten of milieutechnische eenheden.
Een persoon die voor 3 november 2026 ingeschreven was voor de cursus aanvullende vorming voor milieucoördinatoren van het tweede niveau, vermeld in het tweede lid, en die de opleiding met vrucht afrondt, wordt voor de toepassing van het eerste lid, 3° en 4°, geacht te beschikken over een diploma uit een afstudeerrichting als vermeld in bijlage 4.1.9.2.2 die bij dit besluit is gevoegd.
Tot 1 januari 2027 is het vereist dat de milieucoördinator die geen werknemer is van de exploitant en als milieucoördinator wordt aangesteld voor twee of meer ingedeelde inrichtingen of activiteiten die samen geen milieutechnische eenheid vormen, met toepassing van het VLAREL van 19 november 2010 als milieucoördinator is erkend.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-aa74449171bcb7b198ee4ed7 (context by lk-6e516e57-7e44-4d32-a986-3221bf767623)

```text
§4. De milieucoördinator schoolt zich permanent bij inzake milieuweten-schappen, inclusief milieutechnologie en -recht door relevante bijscholingen te volgen.
De bijscholing van de milieucoördinator bedraagt ten minste dertig uur per kalenderjaar en de tijd die besteed wordt aan de bijscholing, wordt beschouwd als normale werktijd als de milieucoördinator een werknemer is van de exploitant van de ingedeelde inrichting of activiteit. De kosten die horen bij de bijscholing, worden vergoed door de exploitant.
De milieucoördinator is vrijgesteld van de jaarlijkse bijscholing in een kalenderjaar voor het aantal uren dat die in datzelfde kalenderjaar de aanvullende vorming volgt, vermeld in paragraaf 2 en 3.
```

### flemish-vlarel-2010 p-15816095063903bab7f00bb9 (context by lk-6e516e57-7e44-4d32-a986-3221bf767623)

```text
ART. 18. (vanaf 2025-03-02 tot 2026-12-31)
```

### flemish-vlarel-2010 p-61589741969e7d047a5f0253 (cited by lk-6e516e57-7e44-4d32-a986-3221bf767623)

```text
§ 1. De hierna vermelde bijzondere erkenningsvoorwaarden gelden voor de milieucoördinator, vermeld in artikel 6, 3°, a), voor het uitoefenen van de functie bij inrichtingen, aangeduid met de kenletter A in de vijfde kolom van de lijst van de als hinderlijk beschouwde inrichtingen, vastgesteld in de indelingslijst vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid:
1° een natuurlijke persoon zijn;
2° de graad van master of een daarmee gelijkgeschakelde graad bezitten;
3° in het bezit zijn van een getuigschrift van aanvullende vorming voor milieucoördinatoren van het eerste niveau of van het overgangsniveau dat, nadat de persoon het vastgelegde onderricht heeft gevolgd en geslaagd is voor het examen, vermeld in bijlage 2, die bij dit besluit is gevoegd, uitgereikt is door een erkend opleidingscentrum als vermeld in artikel 6, 4°, a) ;
4° ...
```

### flemish-vlarel-2010 p-b5a98072ab1244c4ff762767 (cited by lk-6e516e57-7e44-4d32-a986-3221bf767623)

```text
§ 2. De hierna vermelde bijzondere erkenningsvoorwaarden gelden voor de milieucoördinator, vermeld in artikel 6, 3°, a), voor het uitoefenen van de functie bij inrichtingen, aangeduid met de kenletter B in de vijfde kolom van de lijst van de als hinderlijk beschouwde inrichtingen, vastgesteld in de indelingslijst vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid:
1° een natuurlijke persoon zijn;
2° minstens de graad van bachelor of een daarmee gelijkgeschakelde graad bezitten;
3° in het bezit zijn van een getuigschrift van aanvullende vorming voor milieucoördinatoren van het tweede niveau dat, nadat de persoon het vastgelegde onderricht heeft gevolgd en geslaagd is voor het examen, vermeld in bijlage 2, die bij dit besluit is gevoegd, uitgereikt is door een erkend opleidingscentrum als vermeld in artikel 6, 4°, a) ;
4° ...
```

### flemish-vlarel-2010 p-73173c2c41d52c6a8d576ae2 (context by lk-6e516e57-7e44-4d32-a986-3221bf767623)

```text
ART. 28. (vanaf 2025-03-02 tot 2026-12-31)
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

### flemish-vlarel-2010 p-45e8a7f3f8ff9be486288012 (cited by lk-ee1a482c-c1b6-4391-9932-d61462887b58, lk-0bc81173-def5-421b-a095-a279504447f4, lk-00f1ceb3-848c-42d5-8ac9-3ca5a18ee94f)

```text
§ 1. Personen die houder zijn van een titel die krachtens artikel 31 gelijkwaardig is bevonden aan een erkenning als vermeld in artikel 6, zijn voor die laatste erkenning van rechtswege erkend.
De erkenning gaat in op de datum waarop het gebruik van de erkenning wordt gemeld aan de bevoegde afdeling, de identificatiegegevens, vermeld in bijlage 19, die bij dit besluit is gevoegd, worden bezorgd aan de bevoegde afdeling.
```

### flemish-vlarel-2010 p-dc930ebbf9c2aa058e2e4f90 (cited by lk-ee1a482c-c1b6-4391-9932-d61462887b58, lk-0bc81173-def5-421b-a095-a279504447f4, lk-9ad43caf-ba81-43a6-a6f8-fce9bbafdb9e, lk-00f1ceb3-848c-42d5-8ac9-3ca5a18ee94f)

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

### flemish-vlarel-2010 p-526068b0af03f07f67f4407e (cited by lk-ee1a482c-c1b6-4391-9932-d61462887b58, lk-9ad43caf-ba81-43a6-a6f8-fce9bbafdb9e, lk-00f1ceb3-848c-42d5-8ac9-3ca5a18ee94f)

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

### flemish-vlarel-2010 p-5a6c960a6f4e6edeb1109b85 (cited by lk-ee1a482c-c1b6-4391-9932-d61462887b58, lk-0bc81173-def5-421b-a095-a279504447f4, lk-00f1ceb3-848c-42d5-8ac9-3ca5a18ee94f)

```text
§ 1. Personen die houder zijn van een titel die krachtens artikel 31 gelijkwaardig is bevonden aan een erkenning als vermeld in artikel 6, zijn voor die laatste erkenning van rechtswege erkend.
De erkenning gaat in op de datum waarop het gebruik van de erkenning wordt gemeld aan de bevoegde afdeling, de identificatiegegevens, vermeld in bijlage 19, die bij dit besluit is gevoegd, worden bezorgd aan de bevoegde afdeling.
```

### flemish-vlarel-2010 p-e4bd613e027208511758215f (cited by lk-ee1a482c-c1b6-4391-9932-d61462887b58, lk-0bc81173-def5-421b-a095-a279504447f4, lk-9ad43caf-ba81-43a6-a6f8-fce9bbafdb9e, lk-00f1ceb3-848c-42d5-8ac9-3ca5a18ee94f)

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

### flemish-vlarel-2010 p-4e9e00198ad5a2a7f8c7170b (cited by lk-ee1a482c-c1b6-4391-9932-d61462887b58, lk-9ad43caf-ba81-43a6-a6f8-fce9bbafdb9e, lk-00f1ceb3-848c-42d5-8ac9-3ca5a18ee94f)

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

### flemish-vlarel-2010 p-3055dffbba9b9d5451d8814c (cited by lk-ee1a482c-c1b6-4391-9932-d61462887b58, lk-9ad43caf-ba81-43a6-a6f8-fce9bbafdb9e, lk-00f1ceb3-848c-42d5-8ac9-3ca5a18ee94f)

```text
§ 3. De erkenning van rechtswege, vermeld in paragraaf 1 en 2, is niet van toepassing op personen die niet voldoen aan de algemene erkenningsvoorwaarden, vermeld in artikel 8.
```

### flemish-vlarel-2010 p-f3fa961199e40ec881d162ff (cited by lk-ee1a482c-c1b6-4391-9932-d61462887b58, lk-9ad43caf-ba81-43a6-a6f8-fce9bbafdb9e, lk-00f1ceb3-848c-42d5-8ac9-3ca5a18ee94f)

```text
§ 3. De erkenning van rechtswege, vermeld in paragraaf 1 en 2, is niet van toepassing op personen die niet voldoen aan de algemene erkenningsvoorwaarden, vermeld in artikel 8.
```

### flemish-vlarel-2010 p-43c656f01510132aba3e3a4d (context by lk-ee1a482c-c1b6-4391-9932-d61462887b58, lk-00f1ceb3-848c-42d5-8ac9-3ca5a18ee94f)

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

### flemish-vlarel-2010 p-55aeb75fec277ebf43872f2b (context by lk-ee1a482c-c1b6-4391-9932-d61462887b58, lk-9ad43caf-ba81-43a6-a6f8-fce9bbafdb9e, lk-00f1ceb3-848c-42d5-8ac9-3ca5a18ee94f)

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

### flemish-vlarel-2010 p-bb9d5afd132f42d06c5b07af (context by lk-0bc81173-def5-421b-a095-a279504447f4)

```text
ART 24/5. (vanaf 2016-09-05)
De hierna vermelde bijzondere erkenningsvoorwaarden gelden voor een opleidingscentrum voor het uitreiken van het certificaat van bekwaamheid voor elektrische schakelinrichtingen, vermeld in artikel 6, 4°, j) :
1° beschikken over degelijke procedures om het examen, vermeld in artikel 43/8, § 1, te organiseren;
2° een examenjury samenstellen, waarbij aan de volgende voorwaarden wordt voldaan :
a) de jury bestaat uit minstens twee personen van wie een wordt aangewezen als voorzitter;
b) de juryleden voldoen ten minste aan een van de volgende voorwaarden :
1) in het bezit zijn van een diploma van master in de ingenieurswetenschappen, master in de bio-ingenieurswetenschappen of master in de industriële wetenschappen;
2) beschikken over minstens drie jaar aantoonbare ervaring in het afnemen van examens over een of meer vaardigheden of onderwerpen als vermeld in bijlage 1 van verordening nr. 2015/2066;
3) beschikken over minstens drie jaar aantoonbare ervaring in een of meer vaardigheden of onderwerpen als vermeld in bijlage 1 van verordening nr. 2015/2066;
c) de persoon die de jury bijstaat tijdens het praktijkgedeelte van het examen, heeft praktijkervaring met de toestellen waarop het examen plaatsvindt.
```

### flemish-vlarel-2010 p-06cb8a8db25aa51358e0f49c (cited by lk-0bc81173-def5-421b-a095-a279504447f4)

```text
ART. 25/3. (vanaf 2016-09-05)
De hierna vermelde bijzondere erkenningsvoorwaarde geldt voor een boorbedrijf als vermeld in artikel 6, 7°, a) :
1° voor elk operationeel boortoestel voor het uitvoeren van de werken in het kader van de gewenste erkenning een natuurlijke persoon in dienst hebben die aan minstens een van de volgende voorwaarden voldoet :
a) over minstens drie jaar praktische ervaring beschikken in het uitvoeren van werken in het kader van de gewenste erkenning, verworven binnen vijf jaar, voorafgaand aan de erkenningsaanvraag;
b) over een attest beschikken dat een algemene opleiding als vermeld in bijlage 16, die bij dit besluit is gevoegd, met gunstig gevolg werd gevolgd binnen vijf jaar, voorafgaand aan de erkenningsaanvraag.
```

### flemish-vlarel-2010 p-97f81b3139c4262e6cef0788 (context by lk-0bc81173-def5-421b-a095-a279504447f4, lk-9ad43caf-ba81-43a6-a6f8-fce9bbafdb9e)

```text
ART 25/4. (vanaf 2016-09-05)
De hierna vermelde bijzondere erkenningsvoorwaarden gelden voor een koeltechnisch bedrijf als vermeld in artikel 6, 7°, b) :
1° minstens één erkende koeltechnicus als vermeld in artikel 32, § 2, eerste lid, 7°, in dienst hebben;
2° voldoende erkende koeltechnici als vermeld in artikel 32, § 2, eerste lid, 7°, in dienst hebben om het verwachte activiteitenvolume te halen;
3° het bewijs leveren dat de nodige instrumenten en procedures beschikbaar zijn voor de erkende koeltechnicus, vermeld in artikel 32, § 2, eerste lid, 7° ;
4° met goed gevolg gekeurd zijn door een erkende keuringsinstelling als vermeld in artikel 32, § 2, eerste lid, 14°, waarbij de voorwaarden, vermeld in punt 1° tot en met 3°, nagegaan worden.
```

### flemish-vlarel-2010 p-02ef6a2b8a220e11af2219d0 (context by lk-0bc81173-def5-421b-a095-a279504447f4, lk-00f1ceb3-848c-42d5-8ac9-3ca5a18ee94f)

```text
3° het bijwonen van een typische meting door het referentielaboratorium van het Vlaamse Gewest. Daarbij wordt aan het laboratorium gevraagd om de specifieke aspecten van de meting toe te lichten of te demonstreren. Daarvan wordt door het referentielaboratorium van het Vlaamse Gewest een verslag opgesteld met vermelding van de vastgestelde tekortkomingen. Een laboratorium is geslaagd als de tekortkomingen die zijn opgenomen in het verslag, werden weggewerkt. De nodige evidentie daarvoor wordt bezorgd aan en geëvalueerd door het referentielaboratorium van het Vlaamse Gewest;
4° een documentaire controle door het referentielaboratorium van het Vlaamse Gewest van de inhoud van de rapporten. Daarvan wordt door het referentielaboratorium van het Vlaamse Gewest een verslag opgemaakt met vermelding van de vastgestelde tekortkomingen. Een laboratorium is geslaagd als de tekortkomingen die zijn opgenomen in het verslag, werden weggewerkt. De nodige evidentie daarvoor wordt bezorgd aan en geëvalueerd door het referentielaboratorium van het Vlaamse Gewest;
5° de controle door het referentielaboratorium van het Vlaamse Gewest van de gehanteerde berekenings- en rapportagewijze. Daarvan wordt door het referentielaboratorium van het Vlaamse Gewest een verslag opgemaakt met vermelding van de vastgestelde tekortkomingen. Een laboratorium is geslaagd als de tekortkomingen, vermeld in het verslag, werden weggewerkt. De nodige evidentie daarvoor wordt bezorgd aan en geëvalueerd door het referentielaboratorium van het Vlaamse Gewest;
6° het uitvoeren van een meting op een door het referentielaboratorium van het Vlaamse Gewest aangeboden proefobject. Een laboratorium is geslaagd als de resultaten van die meting niet meer afwijken van de referentiewaarde dan de toegelaten afwijkingen die zijn meegedeeld voorafgaand aan de uitvoering van de technische proef;
7° een documentaire controle door het referentielaboratorium van het Vlaamse Gewest van het validatiedossier en de berekende meetonzekerheid, opgesteld door het laboratorium. Daarvan wordt door het referentielaboratorium van het Vlaamse Gewest een verslag opgemaakt met vermelding van de vastgestelde tekortkomingen. Een laboratorium is geslaagd als de tekortkomingen die zijn opgenomen in het verslag, werden weggewerkt. De nodige evidentie daarvoor wordt bezorgd aan en geëvalueerd door het referentielaboratorium van het Vlaamse Gewest;
8° het deelnemen aan een multiplechoice-examen, georganiseerd door het referentielaboratorium van het Vlaamse Gewest. Een laboratorium is geslaagd als voldaan wordt aan de voorwaarden die zijn meegedeeld voorafgaand aan de deelname aan het examen.
BIJLAGE 12. (vanaf 2019-10-01)
Bijlage 12 bij het VLAREL
Bijlage 12. Opleiding en bijscholing met bijhorend examen als vermeld in artikel 43/4, 1° en 2°
1° De opleiding met het bijhorende examen van een airco-energiedeskundige als vermeld in artikel 6, 1°, f), bestaat uit minstens 32 uren. In de opleiding komen de volgende onderwerpen aan bod:
a) module 1: wetgeving:
1) titel Il van het VLAREM inzake koelinstallaties;
2) certificeringsplichtige handelingen aan koelinstallaties;
3) het VLAREL met betrekking tot airco-energiedeskundigen;
4) Europese regelgeving met betrekking tot energieprestaties van gebouwen;
5) energiedeskundigen;
b) module 2: energetische aspecten:
1) inzicht in het energetische concept en beheer van gebouwen;
2) elektriciteit;
3) verlichting;
```

### flemish-vlarel-2010 p-f7f08c3ed3758e785c6f3f9b (cited by lk-0bc81173-def5-421b-a095-a279504447f4, lk-00f1ceb3-848c-42d5-8ac9-3ca5a18ee94f)

```text
4) energetische aspecten van koeltechniek:
- invloed van verschillende parameters;
- met betrekking tot de verschillende onderdelen van een koelinstallatie;
- met betrekking tot de werking en regeling van een koelinstallatie;
- energiebesparing bij koelinstallaties;
- soorten koelafgiftesystemen en hun invloed op het energieverbruik;
- met betrekking tot directe en indirecte koelsystemen;
- met betrekking tot warmtepompen;
5) soorten, opbouw, werking en regeling van luchtbehandelingssystemen en hun invloed op het energieverbruik;
6) warmteafgiftesystemen: soorten warmteafgiftesystemen en hun invloed op het energieverbruik;
c) module 3: het correct uitvoeren van de keuring, vermeld in artikel 5.16.3.3, § 3, 4°, van titel II van het VLAREM.
2° De bijscholing met het bijhorende examen van een airco-energiedeskundige als vermeld in artikel 6, 1°, f), bestaat uit minstens 6 uren. De bijscholing bestaat uit een herhaling van de belangrijkste aspecten, vermeld in punt 1°, rekening houdend met de evolutie van de regelgeving en de technieken, en eventuele wijzigingen in de uitvoering van de keuring, vermeld in artikel 5.16.3.3, § 3, 4°, van titel Il van het VLAREM.
BIJLAGE 16. (vanaf 2019-10-01)
Inhoud van de algemene opleiding en bijscholing, vermeld in artikel 25/3, 1°, b), en artikel 53/6, 2° en 3°
De programma's van de algemene opleiding en bijscholing beantwoorden ten minste aan de volgende voorwaarden:
1° ze zijn zo opgevat dat ze de kandidaat in staat stellen de nodige kennis en bekwaamheid te verwerven voor het vervullen van het geheel van de decretale en reglementaire taken;
2° ze omvatten ten minste:
- 16 uur theoretisch onderricht en 8 uur praktisch onderricht voor de algemene opleiding;
- 4 uur theoretisch onderricht en 4 uur praktisch onderricht voor een bijscholing.
In de algemene opleiding komen, als dat relevant is, de volgende onderwerpen aan bod:
```

### flemish-vlarel-2010 p-16e9d3ca9cba3292df37f583 (cited by lk-0bc81173-def5-421b-a095-a279504447f4, lk-00f1ceb3-848c-42d5-8ac9-3ca5a18ee94f)

```text
1° wetgeving:
a) titel Il van het VLAREM met betrekking tot de werken, vermeld in artikel 6, 7°, a), van het VLAREL;
b) het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer en de uitvoeringsbesluiten ervan met betrekking tot de werken, vermeld in artikel 6, 7°, a) van het VLAREL;
c) VLAREL met betrekking tot boorbedrijven;
2° de verschillende boortechnieken;
3° de bediening en werking van de machines;
4° (hydro)geologie;
5° geotechniek;
6° de monsternames;
7° de afwerking van pomp- en peilputten en boringen;
8° het buiten gebruik stellen van pomp- en peilputten en boringen;
9° het boorverslag;
10° informatiebronnen.
De bijscholing bestaat uit een herhaling van de belangrijkste aspecten van de algemene opleiding, rekening houdend met de evolutie van de regelgeving en de technieken, en de disciplines waarvoor het boorbedrijf erkend is.
BIJLAGE 21 (vanaf 2019-10-01)
Minimale technische uitrusting als vermeld in artikel 53/7, 6°
| cat. I | cat. II | cat. III | cat. IV
manifold met soepele verbindingen | X | X | X
recuperatiegroep voor koelmiddelen waarbij na het overpompen een druk van 0,5 bar absoluut wordt bereikt | X | X | X
koelmiddelcilinder (nieuw of gerecycleerd) met geldige keuring voor het benodigde gas + lege koelmiddelcilinder met geldige keuring en met dubbele afsluiters, geschikt voor de recuperatie en afvalophaling van koelgassen | X | X | X
```

### flemish-vlarel-2010 p-ee93d5869b05ba42c4aeac54 (context by lk-0bc81173-def5-421b-a095-a279504447f4)

```text
tweetrapsvacuümpomp | X | X
weegschaal met een aanwijsnauwkeurigheid van minimaal 0,01 kg voor koelmiddelcilinders met een inhoud aan koelmiddel die kleiner is dan 30 kg, met een aanwijsnauwkeurigheid van minimaal 0,1 kg voor koelmiddelcilinders met een koelmiddelinhoud die groter is dan of gelijk is aan 30 kg, en met een minimale aanwijsnauwkeurigheid van 0,3% van de koelmiddelinhoud van de koelmiddelcilinder voor koelmiddelcilinders met een inhoud vanaf 300 kg | X | X | X
vacuümmeter | X | X
elektronische lekdetector met een lekdetectiegevoeligheid van ten minste 5 g/jaar | X | X | | X
zeepoplossing of een vergelijkbaar product | X | X
cilinder met een inert gas (droge stikstof, argon of helium), voorzien van reduceerventiel en debietmeter | X | X
digitale thermometer met contactsonde of infraroodthermometer | X | X
hardsoldeerinstallatie met gasdrukregelaar en zuurstofdrukregelaar en leidingen, voorzien van terugslagkleppen | X | X
elektrische multimeter | X | X
ampèremeter | X | X
BIJLAGE 24 (vanaf 2019-10-01)
Bijlage 24. Lijst met minimumgegevens van het certificaat als vermeld in artikel 53/9, 3°
1° de naam, het adres, het telefoonnummer en het e-mailadres van de keuringsinstelling;
2° het erkenningsnummer dat is toegekend door de Vlaamse overheid aan de keuringsinstelling;
3° het logo van de keuringsinstelling;
4° de naam van het koeltechnisch bedrijf;
5° de rechtsvorm van het bedrijf;
6° het adres van de maatschappelijke zetel van het bedrijf;
7° de voor- en achternaam en de handtekening van de directeur van de keuringsinstelling;
8° het certificaat- en erkenningsnummer die toegekend worden aan het bedrijf en de aanvangsdatum van de erkenning;
```

### flemish-vlarel-2010 p-7a638b41063392e22465d023 (context by lk-0bc81173-def5-421b-a095-a279504447f4, lk-9ad43caf-ba81-43a6-a6f8-fce9bbafdb9e)

```text
3° het concentratieniveau van de te bepalen parameters moet relevant zijn voor de toetsingswaarden die opgenomen zijn in de wetgeving die van toepassing is in het Vlaamse Gewest. Als in die wetgeving een meetbereik is vastgelegd, moet het concentratieniveau bij de ringtesten daaraan voldoen;
4° de te bepalen componenten in de monsters moeten overeenstemmen met die welke opgelijst zijn in de verschillende analysemethodes, beschreven in het desbetreffende compendium. Van die componenten moet voor iedere analysemethode minstens hetzelfde aantal aanwezig zijn in een concentratie die niet lager is dan tweemaal de rapportagegrens volgens de wetgeving die van toepassing is in het Vlaamse Gewest, en niet hoger dan vijfmaal de toetsingswaarde die van toepassing is in het Vlaamse Gewest, als in een vergelijkbare ringtest, georganiseerd door het referentielaboratorium van het Vlaamse Gewest;
5° de ringtest moet, wat de algemene bepalingen, gegevensverwerking en beoordeling betreft, voldoen aan alle criteria die opgenomen zijn in hoofdstuk 1 van bijlage 10;
6° als bij de beoordeling een scoringssysteem gebruikt wordt op basis van een consensuswaarde of spreiding van de deelnemers, moeten die waarden gebaseerd zijn op minimaal vijf laboratoria, en mogen daarbij alleen resultaten in rekening gebracht worden die verkregen zijn volgens de methode, vastgelegd in artikel 45;
7° in geval van een ringtest waarbij de beoordeling berust op vergelijking met een vaste toegestane afwijking, moeten de resultaten beoordeeld worden op basis van de vaste toegestane afwijking die gebruikt wordt in de ringtest, georganiseerd door het referentielaboratorium van het Vlaamse Gewest.
```

### flemish-vlarel-2010 p-396accb1a31fa2a2c575874f (cited by lk-0bc81173-def5-421b-a095-a279504447f4, lk-9ad43caf-ba81-43a6-a6f8-fce9bbafdb9e)

```text
ART. 8. (vanaf 2014-10-04)
De volgende algemene erkenningsvoorwaarden gelden voor alle erkenningen, vermeld in artikel 6:
1° de aanvrager van de erkenning en, in voorkomend geval, de natuurlijke personen waarvan de identiteit moet worden vermeld in de aanvraag, hebben in de periode van drie jaar die de erkenningsaanvraag voorafgaat, in een lidstaat van de Europese Economische Ruimte geen strafrechtelijke veroordeling opgelopen voor overtredingen van de milieuwetgeving die verband houden met het gebruik van de erkenning;
2° in de periode van twee jaar die de erkenningsaanvraag voorafgaat, werd geen erkenning van de aanvrager met hetzelfde voorwerp opgeheven met toepassing van artikel 54, §1, 2°, wegens de schending van een of meer van de algemene of bijzondere gebruikseisen van de erkenning.
```

### flemish-vlarel-2010 p-f8e0d81f68f9bcd790a21191 (context by lk-0bc81173-def5-421b-a095-a279504447f4, lk-9ad43caf-ba81-43a6-a6f8-fce9bbafdb9e)

```text
ART. 22. (vanaf 2014-10-04)
De hierna vermelde bijzondere erkenningsvoorwaarden gelden voor een opleidingscentrum voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake gasvormige brandstof, vermeld in artikel 6, 4°, c) :
1° beschikken over degelijke procedures om de opleiding of de opleiding en de bijscholing inzake gasvormige brandstof module GI of de modules GI en GII met het bijhorende examen, vermeld in artikel 43/1, § 1 en § 2, te organiseren;
2° beschikken over bevoegd technisch personeel dat belast wordt met het theoretische en praktische onderricht. Het personeel dat belast wordt met het onderricht, beschikt over een erkenning als technicus gasvormige brandstof als vermeld in artikel 32, § 2, eerste lid, 2°. Het certificaat van bekwaamheid inzake gasvormige brandstof werd behaald in een ander opleidingscentrum dan waar het personeelslid onderricht geeft;
3° een examenjury samenstellen, waarbij aan de volgende voorwaarden wordt voldaan :
a) de jury bestaat uit minstens drie specialisten in de onderwezen vakken en staat onder het voorzitterschap van een master of een bachelor uit een afstudeerrichting of opleiding als vermeld in bijlage 5, die bij dit besluit is gevoegd, of een persoon met minstens tien jaar ervaring in de materie die erkend is als technicus gasvormige brandstof en die actief is in het vak;
b) minstens twee juryleden beschikken over een erkenning als technicus gasvormige brandstof als vermeld in artikel 32, § 2, eerste lid, 2°. Het certificaat van bekwaamheid inzake gasvormige brandstof werd behaald in een ander opleidingscentrum dan waar ze jureren;
c) minstens een van de leden van de examenjury is een erkende technicus gasvormige brandstof die extern is aan het opleidingscentrum en die actief is in de verwarmingswereld.
```

### flemish-vlarel-2010 p-5b1e53c1fb8f6c3a9f603c17 (context by lk-0bc81173-def5-421b-a095-a279504447f4)

```text
§ 3. De beslissingstermijnen, vermeld in paragraaf 1 en 2, worden voor de toepassing van dit besluit geacht termijnen van orde te zijn.
```

### flemish-vlarel-2010 p-bff4906aba0bcfe29f3f59ac (cited by lk-0bc81173-def5-421b-a095-a279504447f4)

```text
§ 4. De erkenning wordt verleend voor onbepaalde termijn.
```

### flemish-vlarel-2010 p-ac782eee8cc7e6de59027777 (context by lk-0bc81173-def5-421b-a095-a279504447f4)

```text
ART. 31. (vanaf 2019-10-01)
```

### flemish-vlarel-2010 p-743f7c4bdc979e7b19b4cbf0 (context by lk-0bc81173-def5-421b-a095-a279504447f4, lk-9ad43caf-ba81-43a6-a6f8-fce9bbafdb9e, lk-00f1ceb3-848c-42d5-8ac9-3ca5a18ee94f)

```text
§ 6. Als de procedure tot schorsing of opheffing van de registratie wordt stopgezet, worden de monsternemer en het erkende laboratorium waarvoor de monsternemer geregistreerd is, daarvan op de hoogte gebracht.
BIJLAGE 18. (vanaf 2025-03-02 tot 2026-12-31)
Retributies voor de behandeling van de aanvraag en de uitoefening van het toezicht op de erkenningen met betrekking tot het leefmilieu
A. Retributie voor de behandeling van de aanvraag tot erkenning
categorie erkenning | bedrag
deskundigen
- milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen | 500 euro
- milieudeskundige in de discipline bodemcorrosie | 500 euro
- milieudeskundige in de discipline geluid en trillingen | 500 euro
- MER-deskundige
a) voor een eerste discipline indien niet erkend als MER-coördinator | 500 euro
b) voor een eerste discipline indien erkend als MER-coördinator | 125 euro
c) per bijkomende discipline | 125 euro
- VR-deskundige | 500 euro
- MER-coördinator
a) indien niet erkend als MER-deskundige | 500 euro
b) indien erkend als MER-deskundige | 125 euro
- deskundige overstromingsattest | 500 euro
bodemsaneringsdeskundigen
a) type 1 | 250 euro
```

### flemish-vlarel-2010 p-671b168c3917a74eae75905a (cited by lk-0bc81173-def5-421b-a095-a279504447f4, lk-9ad43caf-ba81-43a6-a6f8-fce9bbafdb9e, lk-00f1ceb3-848c-42d5-8ac9-3ca5a18ee94f)

```text
b) type 2 | 500 euro
bedrijven
- boorbedrijf
a) voor een eerste discipline | 500 euro
b) per bijkomende discipline | 125 euro
- bedrijf voor brandbeveiligingsapparatuur | 500 euro
B. Retributie voor de uitoefening van het toezicht op de erkenning
categorie erkenning | bedrag
deskundigen
- milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen | 100 euro
- milieudeskundige in de discipline bodemcorrosie | 100 euro
- milieudeskundige in de discipline geluid en trillingen | 100 euro
- MER-deskundige
a) voor een eerste discipline | 100 euro
b) per bijkomende discipline | 25 euro
- VR-deskundige | 100 euro
- airco-energiedeskundige | 25 euro
- MER-coördinator
a) indien niet erkend als MER-deskundige | 100 euro
b) indien erkend als MER-deskundige | 25 euro
```

### flemish-vlarel-2010 p-bf2368ed913f4ad41ded6ba7 (context by lk-0bc81173-def5-421b-a095-a279504447f4, lk-9ad43caf-ba81-43a6-a6f8-fce9bbafdb9e, lk-00f1ceb3-848c-42d5-8ac9-3ca5a18ee94f)

```text
- deskundige overstromingsattest | 100 euro
technici
- technicus vloeibare brandstof | 25 euro
- technicus gasvormige brandstof | 25 euro
- technicus stookolietanks | 25 euro
- koeltechnicus | 25 euro
- technicus voor brandbeveiligingsapparatuur | 25 euro
- technicus voor elektrische schakelinrichtingen | 25 euro
- technicus voor apparatuur die oplosmiddelen bevat | 25 euro
- technicus voor klimaatregelingsapparatuur in bepaalde motorvoertuigen | 30 euro
milieucoördinatoren en milieuverificateurs
- milieucoördinatoren | 50 euro
- milieuverificateurs | 50 euro
laboratoria
- laboratorium in de discipline bodem, deeldomein bodembescherming of bemesting: per geregistreerd monsternemer | 50 euro
- laboratorium in de discipline mest voor het pakket M-M6 | 100 euro
bodemsaneringsdeskundigen
a) type 1 | 50 euro
b) type 2 | 100 euro
bedrijven
```

### flemish-vlarel-2010 p-22dbcad7970e3eeb73072530 (context by lk-0bc81173-def5-421b-a095-a279504447f4, lk-9ad43caf-ba81-43a6-a6f8-fce9bbafdb9e, lk-00f1ceb3-848c-42d5-8ac9-3ca5a18ee94f)

```text
ART. 54/2. (vanaf 2013-05-03)
```

### flemish-vlarel-2010 p-895d00158733ce28b7a9a7f1 (cited by lk-0bc81173-def5-421b-a095-a279504447f4, lk-9ad43caf-ba81-43a6-a6f8-fce9bbafdb9e, lk-00f1ceb3-848c-42d5-8ac9-3ca5a18ee94f)

```text
§ 1. De retributiebedragen, vermeld in bijlage 18, A, en 18, B, worden jaarlijks aangepast aan de schommelingen van de gezondheidsindex op basis van de volgende formule :
retributiebedrag x het nieuwe indexcijfer / het basisindexcijfer.
Het nieuwe indexcijfer is de gezondheidsindex van de maand oktober van het voorgaande jaar, en het basisindexcijfer is de gezondheidsindex van oktober 2010, namelijk 113,46 met het jaar 2004 als basisjaar. De retributiebedragen worden afgerond op een geheel getal.
```

### flemish-vlarel-2010 p-67247f086065dca14690e3ed (context by lk-0bc81173-def5-421b-a095-a279504447f4, lk-9ad43caf-ba81-43a6-a6f8-fce9bbafdb9e, lk-00f1ceb3-848c-42d5-8ac9-3ca5a18ee94f)

```text
§ 2. De geïndexeerde retributiebedragen worden jaarlijks gepubliceerd op de website van de bevoegde afdeling, uiterlijk vijftien dagen voorafgaand aan het jaar waarvoor de retributiebedragen gelden.
```

### flemish-vlarel-2010 p-f2b5304d36a608f087734456 (cited by lk-0bc81173-def5-421b-a095-a279504447f4, lk-9ad43caf-ba81-43a6-a6f8-fce9bbafdb9e, lk-00f1ceb3-848c-42d5-8ac9-3ca5a18ee94f)

```text
ART. 97. (vanaf 2027-01-01)
...
BIJLAGE 18. (vanaf 2027-01-01)
Retributies voor de behandeling van de aanvraag en de uitoefening van het toezicht op de erkenningen met betrekking tot het leefmilieu
A. Retributie voor de behandeling van de aanvraag tot erkenning
categorie erkenning | bedrag
deskundigen
- milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen | 500 euro
- milieudeskundige in de discipline bodemcorrosie | 500 euro
- milieudeskundige in de discipline geluid en trillingen | 500 euro
- MER-deskundige
a) voor een eerste discipline indien niet erkend als MER-coördinator | 500 euro
b) voor een eerste discipline indien erkend als MER-coördinator | 125 euro
c) per bijkomende discipline | 125 euro
- VR-deskundige | 500 euro
- MER-coördinator
a) indien niet erkend als MER-deskundige | 500 euro
b) indien erkend als MER-deskundige | 125 euro
- deskundige overstromingsattest | 500 euro
bodemsaneringsdeskundigen
```

### flemish-vlarel-2010 p-00d07ed4a213e557406e873b (cited by lk-0bc81173-def5-421b-a095-a279504447f4, lk-9ad43caf-ba81-43a6-a6f8-fce9bbafdb9e, lk-00f1ceb3-848c-42d5-8ac9-3ca5a18ee94f)

```text
a) type 1 | 250 euro
b) type 2 | 500 euro
bedrijven
- boorbedrijf
a) voor een eerste discipline | 500 euro
b) per bijkomende discipline | 125 euro
- bedrijf voor brandbeveiligingsapparatuur | 500 euro
B. Retributie voor de uitoefening van het toezicht op de erkenning
categorie erkenning | bedrag
deskundigen
- milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen | 100 euro
- milieudeskundige in de discipline bodemcorrosie | 100 euro
- milieudeskundige in de discipline geluid en trillingen | 100 euro
- MER-deskundige
a) voor een eerste discipline | 100 euro
b) per bijkomende discipline | 25 euro
- VR-deskundige | 100 euro
- airco-energiedeskundige | 25 euro
- MER-coördinator
a) indien niet erkend als MER-deskundige | 100 euro
```

### flemish-vlarel-2010 p-8fac6c71bf06a5331fd62132 (context by lk-0bc81173-def5-421b-a095-a279504447f4, lk-9ad43caf-ba81-43a6-a6f8-fce9bbafdb9e, lk-00f1ceb3-848c-42d5-8ac9-3ca5a18ee94f)

```text
b) indien erkend als MER-deskundige | 25 euro
- deskundige overstromingsattest | 100 euro
technici
- technicus vloeibare brandstof | 25 euro
- technicus gasvormige brandstof | 25 euro
- technicus stookolietanks | 25 euro
- koeltechnicus | 25 euro
- technicus voor brandbeveiligingsapparatuur | 25 euro
- technicus voor elektrische schakelinrichtingen | 25 euro
- technicus voor apparatuur die oplosmiddelen bevat | 25 euro
- technicus voor klimaatregelingsapparatuur in bepaalde motorvoertuigen | 30 euro
laboratoria
- laboratorium in de discipline bodem, deeldomein bodembescherming of bemesting: per geregistreerd monsternemer | 50 euro
- laboratorium in de discipline mest voor het pakket M-M6 | 100 euro
bodemsaneringsdeskundigen
a) type 1 | 50 euro
b) type 2 | 100 euro
bedrijven
- boorbedrijf
a) voor een eerste discipline | 100 euro
```

### flemish-vlarel-2010 p-e71c015e562c06a16c163820 (context by lk-0bc81173-def5-421b-a095-a279504447f4, lk-9ad43caf-ba81-43a6-a6f8-fce9bbafdb9e, lk-00f1ceb3-848c-42d5-8ac9-3ca5a18ee94f)

```text
ART. 96. (vanaf 2027-01-01)
...
```

### flemish-vlarel-2010 p-10de66db6ee9b521f9c53c69 (context by lk-0bc81173-def5-421b-a095-a279504447f4, lk-9ad43caf-ba81-43a6-a6f8-fce9bbafdb9e)

```text
ART. 32. (vanaf 2025-03-02 tot 2026-12-31)
```

### flemish-vlarel-2010 p-d16b72d8cfff93a703dc59b9 (context by lk-0bc81173-def5-421b-a095-a279504447f4, lk-9ad43caf-ba81-43a6-a6f8-fce9bbafdb9e)

```text
ART. 32. (vanaf 2027-01-01)
```

### flemish-vlarel-2010 p-44a5a9eaff3948a206206839 (cited by lk-9ad43caf-ba81-43a6-a6f8-fce9bbafdb9e)

```text
ART 25/5. (vanaf 2016-09-05)
De hierna vermelde bijzondere erkenningsvoorwaarden gelden voor een bedrijf voor brandbeveiligingsapparatuur als vermeld in artikel 6, 7°, c) :
1° minstens één erkende technicus voor brandbeveiligingsapparatuur als vermeld in artikel 32, § 2, eerste lid, 8°, in dienst hebben;
2° voldoende erkende technici voor brandbeveiligingsapparatuur als vermeld in artikel 32, § 2, eerste lid, 8°, in dienst hebben om het verwachte activiteitenvolume te halen;
3° het bewijs leveren dat de nodige instrumenten en procedures beschikbaar zijn voor de erkende technicus voor brandbeveiligingsapparatuur, vermeld in artikel 32, § 2, eerste lid, 8°.
```

### flemish-vlarel-2010 p-9ffc68ab9bf79a9f6f4888ac (context by lk-9ad43caf-ba81-43a6-a6f8-fce9bbafdb9e)

```text
ART 25/6. (vanaf 2016-09-05)
De hierna vermelde bijzondere erkenningsvoorwaarde geldt voor een keuringsinstelling als vermeld in artikel 6, 8° :
1° ofwel geaccrediteerd zijn als keuringsinstelling van het type A op basis van de criteria van de norm ISO/IEC 17020 voor de keuring, vermeld in artikel 25/4, 4°, ofwel geaccrediteerd zijn als keuringsinstelling van het type A op basis van de criteria van de norm ISO/IEC 17020 en een bewijs leveren dat een aanvraag voor de accreditatie als keuringsinstelling van het type A op basis van de criteria van de norm ISO/IEC 17020 voor de keuring, vermeld in artikel 25/4, 4°, aanvaard is door BELAC of een gelijkwaardig accreditatiesysteem.
```

### flemish-vlarel-2010 p-c2027af0c9b7a886dbcdf122 (context by lk-9ad43caf-ba81-43a6-a6f8-fce9bbafdb9e)

```text
ART. 53. (vanaf 2016-09-05)
Het erkende laboratorium voert de opdrachten met betrekking tot de erkenning zelf uit, tenzij in een van de volgende gevallen :
1° bij tijdelijke en onvoorziene omstandigheden, waarbij de opdracht uitbesteed wordt aan een laboratorium dat erkend is voor het pakket inzake de uitvoering van de opdracht;
2° als een erkend laboratorium als vermeld in artikel 6, 5°, e) of f), gebruikmaakt van de mogelijkheid, vermeld in artikel 25, vierde lid;
3° bij monsterneming inzake een erkend laboratorium als vermeld in artikel 6, 5°, a), c), d) en e) waarbij de opdracht uitbesteed wordt aan een derde die niet erkend is voor de betreffende monsterneming;
4° bij dataverwerking waarbij de opdracht uitbesteed wordt aan een derde die niet erkend is voor de betreffende meting, beproeving of analyse en mits voorafgaande goedkeuring door de bevoegde afdeling.
Voor de gevallen, vermeld in punt 1° en 2°, moet het erkende laboratorium dat de opdracht uitbesteedt, kunnen aantonen dat dit besluit voor de desbetreffende uitbesteding nageleefd wordt. Het erkende laboratorium dat de opdracht uitbesteedt, is verantwoordelijk voor de correcte overdracht van de monsters naar of vanuit het andere erkende laboratorium en voor de rapportage, inclusief de correcte vermelding in het verslag van de resultaten en gegevens, verstrekt door het andere erkende laboratorium. Het erkende laboratorium dat de opdracht uitvoert, is voor het overige deel van de opdracht verantwoordelijk. De uitbesteding moet vermeld worden op de verslagen en andere documenten die afgeleverd worden door het erkende laboratorium dat de opdracht uitbesteed heeft.
Voor de gevallen, vermeld in punt 3° en 4°, is het erkende laboratorium verantwoordelijk voor de correcte uitvoering van de gehele opdracht. Het erkende laboratorium moet kunnen aantonen dat dit besluit voor de desbetreffende uitbesteding nageleefd wordt.
```

### flemish-vlarel-2010 p-98d55ec38f3f2e31a3b01215 (cited by lk-9ad43caf-ba81-43a6-a6f8-fce9bbafdb9e)

```text
ART 53/8. (vanaf 2016-09-05)
Het erkende bedrijf voor brandbeveiligingsapparatuur, vermeld in artikel 6, 7°, c) :
1° zorgt ervoor dat de erkenningsplichtige werkzaamheden aan stationaire brandbeveiligingsapparatuur met gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen uitgevoerd worden door personeel dat beschikt over een erkenning als technicus voor brandbeveiligingsapparatuur als vermeld in artikel 32, § 2, eerste lid, 8° ;
2° bezorgt een afschrift van de volgende registraties aan de eigenaar of beheerder van de brandbeveiligingsapparatuur die gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevat :
a) bij de initiële installatie of een aanpassing van de brandbeveiligingsapparatuur waardoor de nominale inhoud aan blusmiddel of het type blusmiddel wijzigt :
1) de nominale inhoud, uitgedrukt in metrische eenheid, en, in geval van gefluoreerde broeikasgassen, eveneens in ton CO2-equivalent;
2) het type blusmiddel;
3) indien bij de installatie gerecycleerde of geregenereerde gefluoreerde broeikasgassen gebruikt worden : de vermelding hiervan en de naam en het adres van het recyclage- of regeneratiebedrijf;
4) de voor- en achternaam en het erkenningsnummer van de technicus voor brandbeveiligingsapparatuur die de initiële installatie of de aanpassing uitgevoerd heeft;
5) de naam en het erkenningsnummer van het bedrijf voor brandbeveiligingsapparatuur waar de technicus werkt;
b) als gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen werden bijgevuld of afgetapt :
1) het type blusmiddel;
2) de hoeveelheid, uitgedrukt in metrische eenheid;
3) de datum van bijvulling of aftapping;
4) de reden van bijvulling of aftapping;
5) de voor- en achternaam en het erkenningsnummer van de technicus voor brandbeveiligingsapparatuur die de bijvulling of aftapping uitgevoerd heeft;
6) als dat van toepassing is : de naam en het erkenningsnummer van het bedrijf voor brandbeveiligingsapparatuur waar de technicus werkt;
c) als lekkagecontroles als vermeld in artikel 4 van verordening nr. 517/2014 of artikel 23 van verordening nr. 1005/2009 uitgevoerd worden :
1) de datum van de lekkagecontrole;
2) een beschrijving en de resultaten van de uitgevoerde controles;
```

### flemish-vlarel-2010 p-77599a0817932b03c4ed6fd3 (cited by lk-9ad43caf-ba81-43a6-a6f8-fce9bbafdb9e)

```text
3) de voor- en achternaam en het erkenningsnummer van de technicus voor brandbeveiligingsapparatuur die de lekkagecontrole uitgevoerd heeft;
d) de nominale inhoud van de brandbeveiligingsapparatuur, uitgedrukt in metrische eenheid, en, in geval van gefluoreerde broeikasgassen, eveneens in ton CO2-equivalent, als die niet gekend is;
e) bij een buitendienststelling :
1) de datum van de buitendienststelling;
2) de maatregelen die genomen zijn om de gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen terug te winnen en te verwijderen;
3) de voor- en achternaam en het erkenningsnummer van de technicus voor brandbeveiligingsapparatuur die de installatie buiten dienst gesteld heeft;
4) de naam en het erkenningsnummer van het bedrijf voor brandbeveiligingsapparatuur waar de technicus werkt;
3° houdt de volgende zaken ten minste vijf jaar bij :
a) per exploitant en per brandbeveiligingsapparatuur : de registraties, vermeld in punt 2° ;
b) de hoeveelheid gefluoreerde broeikasgassen die werden aangekocht met vermelding van de datum van aankoop en de naam van de leverancier;
c) de hoeveelheid gefluoreerde broeikasgassen en ozonlaagafbrekende stoffen die werden afgevoerd met vermelding van de datum van afvoer, de naam van de vervoerder en de bestemming van die blusmiddelen;
4° toont op verzoek het materiaal dat gebruikt wordt bij de uitvoering van de werkzaamheden met betrekking tot de erkenning;
5° zorgt ervoor dat de technicus voor brandbeveiligingsapparatuur gedurende de erkenningsplichtige werkzaamheden aan brandbeveiligingsapparatuur over de nodige apparatuur, instrumenten en materialen beschikt;
6° doet al het mogelijke om lekkage van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen te voorkomen of tot een minimum te beperken;
7° doet al het nodige voor de recycling, regeneratie of vernietiging van gefluoreerde broeikasgassen als een cilinder met dat broeikasgas verwijderd moet worden;
8° licht het betrokken personeel in over nieuwe technologieën en nieuwe relevante milieuwetgeving met betrekking tot brandbeveiligingsapparatuur;
9° beschikt over een vertaling van zijn certificaat naar het Nederlands, Frans, Duits of Engels als het certificaat in een andere taal dan in een van die talen werd afgegeven.
```

### flemish-vlarel-2010 p-0ca61ecdd7a34bcb013a44d1 (context by lk-9ad43caf-ba81-43a6-a6f8-fce9bbafdb9e)

```text
ART 36. (vanaf 2016-09-05)
De erkende milieudeskundige in de discipline bodemcorrosie, vermeld in artikel 6, 1°, b) :
1° beschikt over het behoorlijk onderhouden materiaal dat voldoet aan alle reglementaire eisen en dat noodzakelijk is voor de uitvoering van de taken waarvoor de erkenning werd verkregen;
2° beschikt over de nodige vakliteratuur en technische gegevens over de uit te voeren taken met betrekking tot de erkenning.
3° mag zijn erkenning niet gebruiken als :
a) hij, in rechte of in feite, bestuursmandaten opneemt of bestuursfuncties uitoefent bij de opdrachtgever;
b) de opdrachtgever, zelf of met een tussenpersoon, in rechte of in feite bestuursmandaten opneemt of bestuursfuncties uitoefent bij de erkende persoon;
c) hij bloed- of aanverwant in de rechte lijn tot en met de derde graad en in de zijlijn tot en met de vierde graad is met de opdrachtgever;
d) er financiële banden zijn tussen hem en de opdrachtgever;
e) hij rechtstreeks of onrechtstreeks, geheel of gedeeltelijk, gecontroleerd of beheerd wordt door de opdrachtgever.
Art. (vanaf 2016-09-05)
...
Art. (vanaf 2016-09-05)
De technische opleiding gasvormige brandstof, module GII, omvat 56 uur met betrekking tot gasketels met ventilatorbrander, waarbij het totale aantal te besteden lesuren en, in voorkomend geval, het aantal te besteden lesuren als programmaonderdeel als richtwaarden gelden. Het programma bestaat uit de volgende onderdelen (niet limitatief) :
1° technologie (14 uur) :
a) aangeblazen gasbranders : bouw, werking;
b) gaskleppen;
c) eentrapsbranders, tweetrapsbranders, modulerende branders;
d) servo motoren;
2° branderautomaten en toegepaste elektriciteit (14 uur) :
```

### flemish-vlarel-2010 p-62eea6bc0b13542b0a4da616 (cited by lk-9ad43caf-ba81-43a6-a6f8-fce9bbafdb9e)

```text
c) bedrijf voor brandbeveiligingsapparatuur als vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;
8° keuringsinstelling voor het keuren van een koeltechnisch bedrijf als vermeld in artikel 25/4, 4°.
```

### flemish-vlarel-2010 p-a3e801ce585fea113235c833 (context by lk-9ad43caf-ba81-43a6-a6f8-fce9bbafdb9e)

```text
ART. 18. (vanaf 2027-01-01)
...
```

### flemish-vlarel-2010 p-30236fb6339ef5136e027471 (context by lk-9ad43caf-ba81-43a6-a6f8-fce9bbafdb9e)

```text
§ 5. Als de aanvrager vraagt om gehoord te worden of de bevoegde afdeling het nuttig acht, organiseert de bevoegde afdeling een hoorzitting waarop de aanvrager wordt uitgenodigd.
```

### flemish-vlarel-2010 p-8b948536eb53fd474ec2bf38 (cited by lk-9ad43caf-ba81-43a6-a6f8-fce9bbafdb9e)

```text
§ 6. Voor de aanvraag tot erkenning als vermeld in artikel 6, 1°, a) tot en met e) en g), 3°, a), 4°, a) tot en met f) en h) tot en met l), 5°, a) tot en met d), en 7°, a) en c), geeft de bevoegde afdeling een gemotiveerd eindadvies en maakt ze een voorstel van beslissing.
```

### flemish-vlarel-2010 p-be955aa247af83cbcbecd211 (context by lk-9ad43caf-ba81-43a6-a6f8-fce9bbafdb9e)

```text
§ 5. Als de aanvrager vraagt om gehoord te worden of de bevoegde afdeling het nuttig acht, organiseert de bevoegde afdeling een hoorzitting waarop de aanvrager wordt uitgenodigd.
```

### flemish-vlarel-2010 p-48bf8829778c501dfdc24ae2 (cited by lk-9ad43caf-ba81-43a6-a6f8-fce9bbafdb9e)

```text
§ 6. Voor de aanvraag tot erkenning als vermeld in artikel 6, 1°, a) tot en met e) en g), 4°, a) tot en met f) en h) tot en met l), 5°, a) tot en met d), en 7°, a) en c), geeft de bevoegde afdeling een gemotiveerd eindadvies en maakt ze een voorstel van beslissing.
```

### flemish-vlarel-2010 p-e9fe6adf8511efc897f52738 (context by lk-00f1ceb3-848c-42d5-8ac9-3ca5a18ee94f)

```text
De houders van een erkenning in een van de disciplines, vermeld in het eerste lid, 7°, a), zijn ook erkend voor de aanleg, wijziging en verbouwing van peilputten.
b) koeltechnisch bedrijf als vermeld in artikel 5.16.3.3, § 1bis, of artikel 6.8.1.1 van titel II van het VLAREM;
c) bedrijf voor brandbeveiligingsapparatuur als vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;
8° keuringsinstelling voor het keuren van een koeltechnisch bedrijf als vermeld in artikel 25/4, 4°.
```

### flemish-vlarel-2010 p-68ecd8b3f86c39cf703d3649 (cited by lk-00f1ceb3-848c-42d5-8ac9-3ca5a18ee94f)

```text
ART. 13/1. (vanaf 2026-01-01)
De hierna vermelde bijzondere erkenningsvoorwaarden gelden voor de airco-energiedeskundige, vermeld in artikel 6, 1°, f) :
1° een natuurlijke persoon zijn;
2° voldoen aan minstens een van de voorwaarden, vermeld in bijlage 13, die bij dit besluit is gevoegd;
3° in het bezit zijn van het certificaat van bekwaamheid inzake de keuring van airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW, dat uitgereikt is door een erkend opleidingscentrum als vermeld in artikel 6, 4°, f), nadat de persoon de opleiding gevolgd heeft en geslaagd is voor het bijhorende examen, vermeld in artikel 43/4, § 1. Als het certificaat van bekwaamheid ouder is dan vijf jaar na de datum van het slagen voor het examen, moet hij een bewijs voorleggen dat hij een bijscholing gevolgd heeft en geslaagd is voor het bijhorende examen, vermeld in artikel 43/4, § 2, in een erkend opleidingscentrum als vermeld in artikel 6, 4°, f);
4° ...
```

### flemish-vlarel-2010 p-a24c2252bf52bf39e24ac122 (context by lk-00f1ceb3-848c-42d5-8ac9-3ca5a18ee94f)

```text
ART. 24/1. (vanaf 2026-01-01)
De hierna vermelde bijzondere erkenningsvoorwaarden gelden voor een opleidingscentrum voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake de keuring van airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW als vermeld in artikel 6, 4°, f) :
1° beschikken over degelijke procedures om de opleiding en de bijscholing met het bijhorende examen, vermeld in artikel 43/4, § 1 en § 2, te organiseren, waarbij alleen de personen tot de opleiding worden toegelaten die voldoen aan minstens een van de voorwaarden, vermeld in bijlage 13, die bij dit besluit is gevoegd;
2° het personeel dat belast wordt met het onderricht, beschikt over een erkenning als airco-energiedeskundige als vermeld in artikel 32, § 2, eerste lid, 6° ;
3° een examenjury samenstellen, waarbij aan de volgende voorwaarden wordt voldaan :
a) de examenjury bestaat uit minstens twee specialisten in de onderwezen vakken en staat onder het voorzitterschap van een master in de ingenieurswetenschappen, master in de bio-ingenieurswetenschappen, master in de industriële wetenschappen, bachelor in de elektromechanica met afstudeerrichting klimatisering, of een persoon met minstens drie jaar praktijkervaring in de koelsector;
b) minstens één examenjurylid beschikt over een erkenning als airco-energiedeskundige als vermeld in artikel 32, § 2, eerste lid, 6°.
```

### flemish-vlarel-2010 p-0a232e8b40c2c14e9d3dc819 (context by lk-00f1ceb3-848c-42d5-8ac9-3ca5a18ee94f)

```text
§ 9. Het erkende opleidingscentrum, vermeld in paragraaf 1, behandelt en onderzoekt klachten, ingediend door de bevoegde afdeling.
```

### flemish-vlarel-2010 p-4928544dceeba0615a6167bf (cited by lk-00f1ceb3-848c-42d5-8ac9-3ca5a18ee94f)

```text
ART. 103/1. (vanaf 2026-01-01)
...
BIJLAGE 13. (vanaf 2026-01-01)
Bijlage 13. Bijzondere erkenningsvoorwaarde als vermeld in artikel 13/1, 2°, en toelatingsvoorwaarden voor de opleiding voor het behalen van het certificaat van bekwaamheid inzake de keuring van airconditioningsystemen met een nominaal koelvermogen van meer dan 70 kW als vermeld in artikel 24/1, 1°
Een airco-energiedeskundige als vermeld in artikel 6, 1°, f), voldoet aan minstens een van de volgende voorwaarden:
1° een certificaat van categorie I of II als vermeld in artikel 3, lid 2, van verordening nr. 2015/2067 behaald hebben;
2° een master in de Ingenieurswetenschappen, een master in de Bioingenieurswetenschappen, een master in de Industriële Wetenschappen of een bachelor in de Elektromechanica, afstudeerrichting Klimatisering behaald hebben;
3° een diploma van het secundair onderwijs in koel- en warmtetechnieken, industriële koeltechnieken of koeltechnische installaties behaald hebben;
4° een van de volgende door de Vlaamse overheid erkende getuigschriften behaald hebben:
a) een getuigschrift van technicus klimaatbeheersing - airconditioning;
b) een getuigschrift van installateur airco- en warmtepompen;
c) een getuigschrift van koeltechnicus;
d) een modulegetuigschrift airco;
5° in het volwassenenonderwijs het diploma van koeltechnicus, het certificaat van aircotechnicus of het certificaat van koeltechnicus behaald hebben;
6° onderdaan zijn van een lidstaat van de Europese Economische Ruimte en in het bezit zijn van de kwalificatie of erkenning die in het andere gewest of in de andere lidstaat van de Europese Economische Ruimte verplicht wordt gesteld voor de keuring van airconditioningsystemen als vermeld in artikel 15 van richtlijn 2010/31/EU van het Europees Parlement en de Raad van 19 mei 2010 betreffende de energieprestatie van gebouwen (herschikking);
7° minstens drie jaar aantoonbare ervaring hebben in onderhoud en af regelaspecten van airconditioningsystemen met een nominaal koelvermogen van meer dan 70 kW.
Een opleidingscentrum als vermeld in artikel 6, 4°, f), laat alleen personen tot de opleiding toe die voldoen aan minstens een van de bovenstaande voorwaarden.
BIJLAGE 3 (vanaf 2026-02-07)
Lijst met pakketten voor de laboratoria, vermeld in artikel 6, 5°, van dit besluit
1° lijst met pakketten voor een laboratorium als vermeld in artikel 6, 5°, a):
```

### flemish-vlarel-2010 p-966d1b0d196c38925b00da98 (context by lk-00f1ceb3-848c-42d5-8ac9-3ca5a18ee94f)

```text
W.1 monsternemingen, inclusief conservering, transport en metingen ter plaatse:
W.1.1 ogenblikkelijke staalname (aan kraan) van water:
W.1.1 .1 voor chemische analyses
W.1.1.2 voor bacteriologische analyses
Pakket W.1.1 is een uitbreiding van pakket W.1.5.1.
W.1.2 ogenblikkelijke staalname (schepstaal) van water
W.1.3 tijds- en/of debietsgebonden staalname
W.1.4 staalname van water uit peilbuizen:
W.1.4.1 met ondiepe (<30 m) waterstand
W.1.4.2 met diepe (≥ 30 m) waterstand
De pakketten onder W.1.4 zijn telkens een uitbreiding van pakket W.1.5.1 en W.1.5.2.
W.1.5 meting ter plaatse van de volgende parameters:
W.1.5.1 temperatuur
W.1.5.2 zuurtegraad en elektrische geleidbaarheid
W.1.6 meting ter plaatse van opgeloste zuurstof
W.1. 7 meting ter plaatse van vrije chloor en gebonden chloor
W.1.8 afmeting zwevende stoffen"
W.1.9 ...
W.2 organoleptische parameters in water, bestemd voor menselijke consumptie:
W.2.1 kleur, troebelingsgraad en de kwalitatieve bepaling van reuk en smaak
```

### flemish-vlarel-2010 p-25a282975625d7921b7f5234 (context by lk-00f1ceb3-848c-42d5-8ac9-3ca5a18ee94f, lk-3e88c220-be60-46c0-9677-27acf17e9432)

```text
§ 1. Voor de behandeling van een aanvraag tot erkenning wordt een retributie geheven, waarvan de opbrengst rechtstreeks en integraal in het Fonds voor de behandeling van de erkenningsaanvragen en de uitoefening van het toezicht op de erkenningen met betrekking tot het leefmilieu wordt gestort, ten laste van elke natuurlijke persoon of rechtspersoon die een aanvraag tot erkenning als vermeld in artikel 6, indient.
De bedragen van die retributie worden vastgesteld in bijlage 18, A, die bij dit besluit is gevoegd.
```

### flemish-vlarel-2010 p-6a50d54d2fddfcefb4c8a905 (cited by lk-00f1ceb3-848c-42d5-8ac9-3ca5a18ee94f, lk-3e88c220-be60-46c0-9677-27acf17e9432)

```text
§ 2. Voor de uitoefening van het toezicht op de erkenning wordt een retributie geheven, waarvan de opbrengst rechtstreeks en integraal in het Fonds voor de behandeling van de erkenningsaanvragen en de uitoefening van het toezicht op de erkenningen met betrekking tot het leefmilieu wordt gestort, ten laste van elke natuurlijke persoon of rechtspersoon die in het bezit is van een erkenning als vermeld in artikel 6. Die retributie is op de volgende tijdstippen verschuldigd :
1° in geval van personen die van rechtswege erkend zijn conform artikel 32, § 2, eerste lid, 1° tot en met 10°, 12°, b), 13° en 15°, of van personen die met toepassing van artikel 32, § 1, op basis van een gelijkwaardige titel van rechtswege erkend zijn als technicus als vermeld in artikel 6, 2° : jaarlijks, te beginnen vanaf het jaar nadat het erkenningsbewijs verkregen is, uiterlijk op 31 mei van het betreffende jaar;
2° in geval van een laboratorium in de discipline bodem, deeldomein bodembescherming of bemesting: jaarlijks, te beginnen vanaf het jaar nadat de registratie van de monsternemer verkregen is, uiterlijk op 31 mei van het betreffende jaar;
3° in alle andere gevallen dan de gevallen, vermeld in punt 1° en 2° : jaarlijks, te beginnen vanaf het jaar nadat de erkenning verleend is, uiterlijk op 31 mei van het betreffende jaar.
De bedragen van die retributie worden vastgesteld in bijlage 18, B, die bij dit besluit is gevoegd.
```

### flemish-vlarel-2010 p-1ffdbd49b3cf6a7806733f38 (cited by lk-00f1ceb3-848c-42d5-8ac9-3ca5a18ee94f, lk-3e88c220-be60-46c0-9677-27acf17e9432)

```text
§ 3. De retributies, vermeld in paragraaf 1 en 2, gelden niet voor de volgende categorieën van erkenningen:
1° de opleidingscentra, vermeld in artikel 6, 4° ;
2° de keuringsinstellingen, vermeld in artikel 6, 8°.
```

### flemish-vlarel-2010 p-75218895d2230b033e383519 (cited by lk-00f1ceb3-848c-42d5-8ac9-3ca5a18ee94f)

```text
ART 39/1. (vanaf 2026-01-01)
De erkende airco-energiedeskundige, vermeld in artikel 6, 1°, f) :
1° toont op verzoek het materiaal dat hij gebruikt bij de uitvoering van de werkzaamheden met betrekking tot de erkenning;
2° voert de keuring, vermeld in artikel 5.16.3.3, § 3, 4°, van titel II van het VLAREM correct uit en interpreteert de resultaten correct;
3° bezorgt na iedere keuring van airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW als vermeld in artikel 5.16.3.3, § 3, 4°, van titel II van het VLAREM, een verslag van de keuring aan de exploitant van het gebouw met het airconditioningsysteem. Het keuringsverslag bevat het resultaat van de keuring, alsook aanbevelingen voor een kostenefficiënte verbetering van de energieprestatie van het gekeurde systeem en, in voorkomend geval, de evaluatie van de aanbevelingen die bij de vorige keuring werden geformuleerd;
4° houdt alle gegevens van de keuring op dusdanige wijze bij dat een controle op het verloop van de keuring mogelijk is. Die gegevens en het keuringsverslag worden gedurende ten minste drie jaar bewaard en worden ter beschikking gehouden van de bevoegde afdeling en de keuringsinstelling, vermeld in artikel 58/2;
5° houdt een overzichtslijst bij van alle keuringen als vermeld in artikel 5.16.3.3, § 3, 4°, van titel II van het VLAREM, die hij in het voorbije kalenderjaar uitgevoerd heeft;
6° volgt vijfjaarlijks de bijscholing en slaagt voor het bijhorende examen, vermeld in artikel 43/4, 2°, in een erkend opleidingscentrum als vermeld in artikel 6, 4°, f).
Als het certificaat van bekwaamheid inzake de keuring van airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW, vermeld in artikel 13/1, 3°, ouder is dan vijf jaar na de afgiftedatum, vermeld op het certificaat, moet de airco-energiedeskundige de bijscholing gevolgd hebben en voor het bijhorende examen geslaagd zijn, vermeld in het eerste lid, van dit artikel, voor hij de erkenning van rechtswege, vermeld in artikel 32, § 2, eerste lid, 6°, kan gebruiken.
```

### flemish-vlarel-2010 p-0cafff3531c292a2941c89a9 (context by lk-00f1ceb3-848c-42d5-8ac9-3ca5a18ee94f)

```text
ART. 43/4. (vanaf 2026-01-01)
```

### flemish-vlarel-2010 p-05ca564b477692740f383bdc (context by lk-00f1ceb3-848c-42d5-8ac9-3ca5a18ee94f, lk-3e88c220-be60-46c0-9677-27acf17e9432)

```text
§ 1. Voor de behandeling van een aanvraag tot erkenning wordt een retributie geheven, waarvan de opbrengst rechtstreeks en integraal in het Fonds voor de behandeling van de erkenningsaanvragen en de uitoefening van het toezicht op de erkenningen met betrekking tot het leefmilieu wordt gestort, ten laste van elke natuurlijke persoon of rechtspersoon die een aanvraag tot erkenning als vermeld in artikel 6, indient.
De bedragen van die retributie worden vastgesteld in bijlage 18, A, die bij dit besluit is gevoegd.
```

### flemish-vlarel-2010 p-299cc69857e00108a6372012 (cited by lk-00f1ceb3-848c-42d5-8ac9-3ca5a18ee94f, lk-3e88c220-be60-46c0-9677-27acf17e9432)

```text
§ 2. Voor de uitoefening van het toezicht op de erkenning wordt een retributie geheven, waarvan de opbrengst rechtstreeks en integraal in het Fonds voor de behandeling van de erkenningsaanvragen en de uitoefening van het toezicht op de erkenningen met betrekking tot het leefmilieu wordt gestort, ten laste van elke natuurlijke persoon of rechtspersoon die in het bezit is van een erkenning als vermeld in artikel 6. Die retributie is op de volgende tijdstippen verschuldigd :
1° in geval van personen die van rechtswege erkend zijn conform artikel 32, § 2, eerste lid, 1° tot en met 4°, 6° tot en met 10°, 12°, b), en 13°, of van personen die met toepassing van artikel 32, § 1, op basis van een gelijkwaardige titel van rechtswege erkend zijn als technicus als vermeld in artikel 6, 2° : jaarlijks, te beginnen vanaf het jaar nadat het erkenningsbewijs verkregen is, uiterlijk op 31 mei van het betreffende jaar;
2° in geval van een laboratorium in de discipline bodem, deeldomein bodembescherming of bemesting: jaarlijks, te beginnen vanaf het jaar nadat de registratie van de monsternemer verkregen is, uiterlijk op 31 mei van het betreffende jaar;
3° in alle andere gevallen dan de gevallen, vermeld in punt 1° en 2° : jaarlijks, te beginnen vanaf het jaar nadat de erkenning verleend is, uiterlijk op 31 mei van het betreffende jaar.
De bedragen van die retributie worden vastgesteld in bijlage 18, B, die bij dit besluit is gevoegd.
```

### flemish-vlarel-2010 p-8b8dd39db440c2b699a22c88 (cited by lk-00f1ceb3-848c-42d5-8ac9-3ca5a18ee94f, lk-3e88c220-be60-46c0-9677-27acf17e9432)

```text
§ 3. De retributies, vermeld in paragraaf 1 en 2, gelden niet voor de volgende categorieën van erkenningen:
1° de opleidingscentra, vermeld in artikel 6, 4° ;
2° de keuringsinstellingen, vermeld in artikel 6, 8°.
```

### flemish-vlarel-2010 p-ee65ef8e6b5eb45aab9672b2 (context by lk-11846edc-2e71-424b-937b-9bfd65e04f6f)

```text
§ 4. De bevoegde afdeling brengt de persoon op de hoogte van de schorsing of het verval van rechtswege van zijn erkenning.
```

### flemish-vlarel-2010 p-9866c9806d67bd164138d519 (context by lk-3e88c220-be60-46c0-9677-27acf17e9432)

```text
§ 8. De erkende persoon verleent zijn medewerking aan periodieke evaluaties die door de bevoegde afdeling worden opgezet.
```

### flemish-vlarel-2010 p-66b20a1590c4e70a716abf75 (cited by lk-3e88c220-be60-46c0-9677-27acf17e9432)

```text
§ 9. De erkende persoon legt jaarlijks en dit ten laatste op 31 mei van het betreffende jaar een bewijs van betaling van de retributie, vermeld in artikel 54/1, § 2, voor aan de bevoegde afdeling.
```

### flemish-vlarel-2010 p-973ef77545704b99a006f985 (context by lk-3e88c220-be60-46c0-9677-27acf17e9432)

```text
§ 10. De erkende natuurlijke persoon toont op verzoek van de klant een geldig identiteitsbewijs.
```

### flemish-vlarel-2010 p-aed38ff61fc47a975f6c7f93 (cited by lk-3e88c220-be60-46c0-9677-27acf17e9432)

```text
§ 4. De retributies, vermeld in paragraaf 1 en 2, gelden ook niet in de volgende gevallen :
1° bij een uitbreiding van de erkenning van een milieudeskundige als vermeld in artikel 6, 1°, a) en c), in de discipline waarvoor de milieudeskundige erkend is;
2° bij een uitbreiding van de erkenning van een MER-deskundige in de discipline waarvoor de MER-deskundige erkend is;
3° bij de erkenning als MER-deskundige in de discipline geluid en trillingen als vermeld in artikel 6, 1°, d), 7);
4° bij een uitbreiding van de erkenning van een technicus gasvormige brandstof als vermeld in artikel 6, 2°, b), met de module GII.
5° bij een uitbreiding van de erkenning van een koeltechnicus als vermeld in artikel 6, 2°, e), met een andere categorie;
6° bij de erkenning als technicus voor klimaatregelingsapparatuur in bepaalde motorvoertuigen als vermeld in artikel 6, 2°, i);
7° bij de erkenning als laboratorium als vermeld in artikel 6, 5°, a), b), d), met betrekking tot de discipline diervoeder, e) en f);
8° bij de erkenning als laboratorium als vermeld in artikel 6, 5°, d), met betrekking tot de discipline mest tenzij het laboratorium alleen erkend is voor het pakket M-M6 als vermeld in bijlage 3, 4°.
```

### flemish-vlarel-2010 p-f18698fe15aea237113d4cd9 (context by lk-3e88c220-be60-46c0-9677-27acf17e9432)

```text
§ 5. De retributie, vermeld in paragraaf 1, is niet van toepassing:
1° op de personen die van rechtswege erkend zijn conform artikel 32;
2° voor de eerste aanvraag tot erkenning als laboratorium als vermeld in artikel 6, 5°, d), met betrekking tot de discipline mest voor het pakket M-M6 als vermeld in bijlage 3, 4°.
```

### flemish-vlarel-2010 p-f90b682ce7bf7f9a7f62bb52 (cited by lk-3e88c220-be60-46c0-9677-27acf17e9432)

```text
§ 6. In uitzonderlijke gevallen kan het afdelingshoofd van de bevoegde afdeling of diens plaatsvervanger op basis van een gemotiveerde aanvraag beslissen een persoon geheel of gedeeltelijk vrij te stellen van een verschuldigde retributie, vermeld in paragraaf 2.
```

### flemish-vlarel-2010 p-770f04f32997ca5ffa5d9a73 (context by lk-3e88c220-be60-46c0-9677-27acf17e9432)

```text
ART 56/1. (vanaf 2025-03-02)
```

### flemish-vlarel-2010 p-c92d628ecb95fd10fc84e843 (cited by lk-3e88c220-be60-46c0-9677-27acf17e9432)

```text
§ 4. De retributies, vermeld in paragraaf 1 en 2, gelden ook niet in de volgende gevallen :
1° bij een uitbreiding van de erkenning van een milieudeskundige als vermeld in artikel 6, 1°, a) en c), in de discipline waarvoor de milieudeskundige erkend is;
2° bij een uitbreiding van de erkenning van een MER-deskundige in de discipline waarvoor de MER-deskundige erkend is;
3° bij de erkenning als MER-deskundige in de discipline geluid en trillingen als vermeld in artikel 6, 1°, d), 7);
4° bij een uitbreiding van de erkenning van een technicus gasvormige brandstof als vermeld in artikel 6, 2°, b), met de module GII.
5° bij een uitbreiding van de erkenning van een koeltechnicus als vermeld in artikel 6, 2°, e), met een andere categorie;
6° bij de erkenning als technicus voor klimaatregelingsapparatuur in bepaalde motorvoertuigen als vermeld in artikel 6, 2°, i);
7° bij de erkenning als laboratorium als vermeld in artikel 6, 5°, a), b), d), met betrekking tot de discipline diervoeder, e) en f);
8° bij de erkenning als laboratorium als vermeld in artikel 6, 5°, d), met betrekking tot de discipline mest tenzij het laboratorium alleen erkend is voor het pakket M-M6 als vermeld in bijlage 3, 4°.
```

### flemish-vlarel-2010 p-a1783c31a444c6e256d03d1e (context by lk-3e88c220-be60-46c0-9677-27acf17e9432)

```text
§ 5. De retributie, vermeld in paragraaf 1, is niet van toepassing:
1° op de personen die van rechtswege erkend zijn conform artikel 32;
2° voor de eerste aanvraag tot erkenning als laboratorium als vermeld in artikel 6, 5°, d), met betrekking tot de discipline mest voor het pakket M-M6 als vermeld in bijlage 3, 4°.
```

### flemish-vlarel-2010 p-d3e2c0b2088ecfe8d0048d03 (cited by lk-3e88c220-be60-46c0-9677-27acf17e9432)

```text
§ 6. In uitzonderlijke gevallen kan het afdelingshoofd van de bevoegde afdeling of diens plaatsvervanger op basis van een gemotiveerde aanvraag beslissen een persoon geheel of gedeeltelijk vrij te stellen van een verschuldigde retributie, vermeld in paragraaf 2.
```

### flemish-vlarel-2010 p-79cff4229780f473ec515fbb (context by lk-3e88c220-be60-46c0-9677-27acf17e9432)

```text
ART. 55. (vanaf 2027-01-01)
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-ebd2c53ff3e35551fd2835fa (context by lk-3e88c220-be60-46c0-9677-27acf17e9432)

```text
ART 56. (vanaf 2027-01-01)
In hoofdstuk 8, afdeling 3, van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 31 januari 2025, wordt onderafdeling 3, die bestaat uit artikel 41, opgeheven.
```

