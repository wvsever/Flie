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
  "seconds": 12.3,
  "detail": "run by the remote factory executor at 4a1764bd580912320fbda93404c8085bac642dc1"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.0,
  "detail": "run by the remote factory executor at 4a1764bd580912320fbda93404c8085bac642dc1"
 }
]
```

## lk-20c462d7-0f4b-4a55-8d2d-4d39dd15d0e4

- inputSha256: `e4a287a089679264c80ced92e40142e5f2c5e891e14e55247be411d90efcd33a`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-a24c2252bf52bf39e24ac122 (context), flemish-vlarel-2010/p-75218895d2230b033e383519 (cited), flemish-vlarel-2010/p-0cafff3531c292a2941c89a9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-20c462d7-0f4b-4a55-8d2d-4d39dd15d0e4","kind":"obligation","title":"VLAREL art. 39/1, first subparagraph, 1° and 2° (wording from 1 January 2026): a recognised airco-energy expert shows on request the equipment he uses for the works under the recognition, and carries out the inspection of VLAREM II art. 5.16.3.3, § 3, 4° correctly and interprets its results correctly","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-75218895d2230b033e383519","versionStart":"2026-01-01","quote":"De erkende airco-energiedeskundige, vermeld in artikel 6, 1°, f) :"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-75218895d2230b033e383519","versionStart":"2026-01-01","quote":"1° toont op verzoek het materiaal dat hij gebruikt bij de uitvoering van de werkzaamheden met betrekking tot de erkenning;"},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-75218895d2230b033e383519","versionStart":"2026-01-01","quote":"2° voert de keuring, vermeld in artikel 5.16.3.3, § 3, 4°, van titel II van het VLAREM correct uit en interpreteert de resultaten correct;"}],"actor":{"text":"A recognised airco-energy expert (art. 6, 1°, f)).","evidenceIds":["e1"]},"action":{"text":"Show on request the equipment used for the works under the recognition; carry out the inspection correctly and interpret the results correctly.","evidenceIds":["e2","e3"]},"limitations":["Art. 39/1 is archived only in its version from 1 January 2026 (passage p-75218895d2230b033e383519).","The five-yearly refresher with exam (art. 39/1, first subparagraph, 6°) and the last subparagraph of art. 39/1 are stated in lk-00f1ceb3-848c-42d5-8ac9-3ca5a18ee94f and are not restated in the successors of lk-c614948d-42b8-4803-b319-b4a13aa78f78.","Archived Codex Vlaanderen consolidation of VLAREL (decree of the Flemish Government of 19 November 2010, source flemish-vlarel-2010, SHA-256 a93b4ad3…), plain text without version IDs; the article heading in the passage gives the start (and, where shown, end) date of the cited wording. Later amendments and the authentic text in the Belgian Official Gazette were not checked.","LR5 improvement 2026-12-23: split from the compound record lk-c614948d-42b8-4803-b319-b4a13aa78f78, which two blind Opus initial reviews of package lp-76ebe38e3b498343bdcee9c0 (claude-w25-rev-a and claude-w25-rev-b) and the overlapping package lp-6a98f951f92a63f3366e6dcf found joined use requirements of the airco-energy expert in art. 39/1 with different triggers and a power of another actor in art. 58/1, § 2; this record states only points 1° and 2° (conduct of the inspection). Quotations re-checked against the archived VLAREL text. The original keeps its text and history.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, worker or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-c614948d-42b8-4803-b319-b4a13aa78f78","evidenceIds":["e2","e3"],"note":"Successor for art. 39/1, first subparagraph, 1° and 2°."}]}
```

## lk-325bfcf5-c193-43ec-93be-67ae6b3d6ad6

- inputSha256: `4455ec2db3f734c9a461fd7a68d5c0e024af5ba70bd65de76750090170a8cd29`
- dependencyDigests: `{"lk-c3a006e8-ae94-428e-9469-85c41e2e846c": "f5b6f8475ff0a6090e0f729bf998437ea934e5f03b72683c0332778f62ee0226"}`
- passages: flemish-vlarel-2010/p-a2f55c5bc4aae5cbaf3e09c5 (context), flemish-vlarel-2010/p-4c0e5a6f5f41863bec3dea4a (cited), flemish-vlarel-2010/p-74af18caec36e0f8648a9ff1 (context), flemish-vlarel-2010/p-5e66257c3c50671a5a39ea76 (context), flemish-vlarel-2010/p-40af349db8ce4902ccd16f5e (cited), flemish-vlarel-2010/p-92c93f871f810ae9ca235d5a (context), flemish-vlarel-2010/p-25a282975625d7921b7f5234 (context), flemish-vlarel-2010/p-6a50d54d2fddfcefb4c8a905 (cited), flemish-vlarel-2010/p-1ffdbd49b3cf6a7806733f38 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-325bfcf5-c193-43ec-93be-67ae6b3d6ad6","kind":"obligation","title":"VLAREL art. 55, § 2/2 (wording from 1 January 2025 to 31 December 2026; same wording in the version from 1 January 2027): a recognition is suspended by right if the yearly supervision fee of art. 54/1, § 2 is not paid after the recognised person has been given formal notice; the suspension starts thirty days after the date the notice is sent and lasts until the day the fee is paid, and the recognition lapses by right if the fee is still unpaid thirty days after the suspension began","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-4c0e5a6f5f41863bec3dea4a","versionStart":"2025-01-01","versionEnd":"2026-12-31","quote":"§ 2/2. Een erkenning is van rechtswege geschorst als de retributie, vermeld in artikel 54/1, § 2, na ingebrekestelling van de erkende persoon niet wordt betaald. De schorsing van de erkenning gaat in dertig dagen na de datum van de verzending van de ingebrekestelling en duurt tot de dag waarop de retributie betaald wordt. De erkenning vervalt van rechtswege als de retributie nog altijd niet betaald is dertig dagen na de datum van de aanvang van de schorsing van de erkenning."},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-40af349db8ce4902ccd16f5e","versionStart":"2027-01-01","quote":"§ 2/2. Een erkenning is van rechtswege geschorst als de retributie, vermeld in artikel 54/1, § 2, na ingebrekestelling van de erkende persoon niet wordt betaald. De schorsing van de erkenning gaat in dertig dagen na de datum van de verzending van de ingebrekestelling en duurt tot de dag waarop de retributie betaald wordt. De erkenning vervalt van rechtswege als de retributie nog altijd niet betaald is dertig dagen na de datum van de aanvang van de schorsing van de erkenning."},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-6a50d54d2fddfcefb4c8a905","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"§ 2. Voor de uitoefening van het toezicht op de erkenning wordt een retributie geheven"}],"actor":{"text":"A holder of a VLAREL recognition who owes the yearly supervision fee of art. 54/1, § 2.","evidenceIds":["e1","e3"]},"action":{"text":"Pay the supervision fee after the formal notice; if it stays unpaid, the recognition is suspended by right and then lapses by right.","evidenceIds":["e1"]},"conditions":[{"text":"The consequence follows only after a formal notice (ingebrekestelling) of the recognised person; § 2/2 does not say who sends it or in what form.","evidenceIds":["e1"]}],"timing":[{"text":"Suspension from thirty days after the date the formal notice is sent until the day the fee is paid; lapse by right if the fee is still unpaid thirty days after the suspension began.","evidenceIds":["e1","e2"]}],"quantities":[{"text":"Thirty days from sending the notice to the start of the suspension; thirty more days from the start of the suspension to the lapse.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREL (decree of the Flemish Government of 19 November 2010, source flemish-vlarel-2010, SHA-256 a93b4ad3…), plain text without version IDs; the article heading in the passage gives the start (and, where shown, end) date of the cited wording. Later amendments and the authentic text in the Belgian Official Gazette were not checked.","Successor wording (checked 23 December 2026 in the same saved Codex copy): § 2/2 keeps the same wording in the art. 55 version from 1 January 2027 (passage p-40af349db8ce4902ccd16f5e, e2).","How a lapsed recognition is obtained again, and what follows for works carried out during the suspension, is not stated in § 2/2 and was not researched.","LR5 improvement 2026-12-23: split from the compound record lk-47315b62-9bf3-4f48-9df3-9829e368f487, which two blind Opus initial reviews of package lp-76ebe38e3b498343bdcee9c0 (claude-w25-rev-a and claude-w25-rev-b) and the overlapping package lp-6a98f951f92a63f3366e6dcf found joined the yearly supervision fee of art. 54/1, § 2 with the separate suspension and lapse rule of art. 55, § 2/2 and presented the annex 18, B base amounts as the amounts payable; this record states only the suspension and lapse by right of art. 55, § 2/2. Quotations re-checked against the archived VLAREL text. The original keeps its text and history.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, worker or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-47315b62-9bf3-4f48-9df3-9829e368f487","evidenceIds":["e1"],"note":"Successor for the suspension and lapse rule of art. 55, § 2/2."},{"type":"DEPENDS_ON","target":"lk-c3a006e8-ae94-428e-9469-85c41e2e846c","evidenceIds":["e1","e3"],"note":"§ 2/2 applies to 'de retributie, vermeld in artikel 54/1, § 2', the yearly supervision fee recorded in the target."}]}
```

## lk-45f7f24c-4bdf-4846-b338-e05e5fddc21b

- inputSha256: `42a00ca2b94fd0d305bb02ec7949a51d6bc40429d4e0affc40b4de42d591621b`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-bc89f6459e3f72dfe019f4ab (context), flemish-vlarel-2010/p-845b0f007a8dcbd78183f0e1 (cited), flemish-vlarel-2010/p-308148606eb1e7f5dcd435ee (context)

```json
{"schemaVersion":"1.2.0","id":"lk-45f7f24c-4bdf-4846-b338-e05e5fddc21b","kind":"obligation","title":"VLAREL art. 53/6, 8° (wording from 8 April 2025 to 31 December 2026; repeated from 1 January 2027): a recognised drilling company keeps available for the supervisors an inventory of all works carried out in the last five years, each with the unique code obtained from the Databank Ondergrond Vlaanderen, a drilling report and the date of the permit or acknowledged notification or a statement that the works concerned a non-classified installation","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-845b0f007a8dcbd78183f0e1","versionStart":"2025-04-08","versionEnd":"2026-12-31","quote":"Het erkende boorbedrijf, vermeld in artikel 6, 7°, a) :"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-845b0f007a8dcbd78183f0e1","versionStart":"2025-04-08","versionEnd":"2026-12-31","quote":"8° houdt een inventaris ter beschikking van de toezichthouders van alle werken die de laatste vijf jaar zijn uitgevoerd, met telkens de unieke code die verkregen is bij de Databank Ondergrond Vlaanderen, een boorverslag en de datum van de vergunning of aktename dan wel een verklaring dat het werken betrof voor een niet-ingedeelde inrichting;"}],"actor":{"text":"A recognised drilling company (art. 6, 7°, a)).","evidenceIds":["e1"]},"action":{"text":"Keep an inventory of all works carried out in the last five years available for the supervisors.","evidenceIds":["e2"]},"conditions":[{"text":"The inventory gives, per work, the unique DOV code, a drilling report and the date of the permit or acknowledged notification, or a statement that the work concerned a non-classified installation.","evidenceIds":["e2"]}],"timing":[{"text":"The inventory covers the works of the last five years.","evidenceIds":["e2"]}],"quantities":[{"text":"Five years.","evidenceIds":["e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREL (decree of the Flemish Government of 19 November 2010, source flemish-vlarel-2010, SHA-256 a93b4ad3…), plain text without version IDs; the article heading in the passage gives the start (and, where shown, end) date of the cited wording. Later amendments and the authentic text in the Belgian Official Gazette were not checked.","Successor wording (checked 23 December 2026 in the same saved Codex copy): the quoted point keeps the same wording in the art. 53/6 version from 1 January 2027 (passage p-092a2bc275e1c228fb9e8f81), whose only change is a new point 11° (GPS tracking of drilling equipment, lk-cc9c7408-40f0-431c-a80c-49ac19bc691b).","LR5 improvement 2026-12-23: split from the compound record lk-665d775a-17cd-46af-8a23-a553b05a875a, which two blind Opus initial reviews of package lp-76ebe38e3b498343bdcee9c0 (claude-w25-rev-a and claude-w25-rev-b) and the overlapping package lp-6a98f951f92a63f3366e6dcf found joined five use requirements of art. 53/6 with different triggers and deadlines; this record states only point 8° (inventory kept for the supervisors). Quotations re-checked against the archived texts. The original keeps its text and history.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, worker or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-665d775a-17cd-46af-8a23-a553b05a875a","evidenceIds":["e2"],"note":"Successor for art. 53/6, 8°."}]}
```

## lk-5c93f4ac-a5dc-459c-ba60-3c7f147668f4

- inputSha256: `628c9e20f6b0b20b2b8c9b9b94a4845eecc34292a12365abc8d7401d901f9dbf`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-a24c2252bf52bf39e24ac122 (context), flemish-vlarel-2010/p-75218895d2230b033e383519 (cited), flemish-vlarel-2010/p-0cafff3531c292a2941c89a9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5c93f4ac-a5dc-459c-ba60-3c7f147668f4","kind":"obligation","title":"VLAREL art. 39/1, first subparagraph, 4° and 5° (wording from 1 January 2026): a recognised airco-energy expert keeps all inspection data in such a way that the course of the inspection can be checked, keeps those data and the inspection report for at least three years at the disposal of the competent division and the inspection body of art. 58/2, and keeps an overview list of all inspections under VLAREM II art. 5.16.3.3, § 3, 4° carried out in the previous calendar year","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-75218895d2230b033e383519","versionStart":"2026-01-01","quote":"De erkende airco-energiedeskundige, vermeld in artikel 6, 1°, f) :"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-75218895d2230b033e383519","versionStart":"2026-01-01","quote":"4° houdt alle gegevens van de keuring op dusdanige wijze bij dat een controle op het verloop van de keuring mogelijk is."},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-75218895d2230b033e383519","versionStart":"2026-01-01","quote":"Die gegevens en het keuringsverslag worden gedurende ten minste drie jaar bewaard en worden ter beschikking gehouden van de bevoegde afdeling en de keuringsinstelling, vermeld in artikel 58/2;"},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-75218895d2230b033e383519","versionStart":"2026-01-01","quote":"5° houdt een overzichtslijst bij van alle keuringen als vermeld in artikel 5.16.3.3, § 3, 4°, van titel II van het VLAREM, die hij in het voorbije kalenderjaar uitgevoerd heeft;"}],"actor":{"text":"A recognised airco-energy expert (art. 6, 1°, f)).","evidenceIds":["e1"]},"action":{"text":"Keep all inspection data so that the course of the inspection can be checked; keep the data and the inspection report available to the competent division and the inspection body; keep an overview list of the inspections of the previous calendar year.","evidenceIds":["e2","e3","e4"]},"timing":[{"text":"Inspection data and reports are kept for at least three years; the overview list covers the previous calendar year.","evidenceIds":["e3","e4"]}],"quantities":[{"text":"At least three years.","evidenceIds":["e3"]}],"limitations":["Art. 39/1 is archived only in its version from 1 January 2026 (passage p-75218895d2230b033e383519).","Archived Codex Vlaanderen consolidation of VLAREL (decree of the Flemish Government of 19 November 2010, source flemish-vlarel-2010, SHA-256 a93b4ad3…), plain text without version IDs; the article heading in the passage gives the start (and, where shown, end) date of the cited wording. Later amendments and the authentic text in the Belgian Official Gazette were not checked.","LR5 improvement 2026-12-23: split from the compound record lk-c614948d-42b8-4803-b319-b4a13aa78f78, which two blind Opus initial reviews of package lp-76ebe38e3b498343bdcee9c0 (claude-w25-rev-a and claude-w25-rev-b) and the overlapping package lp-6a98f951f92a63f3366e6dcf found joined use requirements of the airco-energy expert in art. 39/1 with different triggers and a power of another actor in art. 58/1, § 2; this record states only points 4° and 5° (record keeping). Quotations re-checked against the archived VLAREL text. The original keeps its text and history.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, worker or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-c614948d-42b8-4803-b319-b4a13aa78f78","evidenceIds":["e2","e3","e4"],"note":"Successor for art. 39/1, first subparagraph, 4° and 5°."}]}
```

## lk-5eb64146-ae50-4668-8dc3-f6dac509f450

- inputSha256: `451a7cc9735f0f309d680068fc354470b6a4e2331bb75465e737151136b4406b`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-bf6830a23512227aff866b4e (context), flemish-vlarem-ii-1995/p-ad2057b3fb29f367f1e29850 (cited), flemish-vlarem-ii-1995/p-fd31c82a7a5c35d1e4e534e7 (cited), flemish-vlarem-ii-1995/p-da22ed0b9544e428d3702f4d (context), flemish-vlarem-ii-1995/p-9133059840163eac5e6d5a88 (context), flemish-vlarem-ii-1995/p-78498d83e9de3a3fd789bb48 (cited), flemish-vlarem-ii-1995/p-48ead7d927e1c88ddc1ddafc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5eb64146-ae50-4668-8dc3-f6dac509f450","kind":"exception","title":"VLAREM II arts. 6.5.7.1 and 6.5.7.2 (private heating-oil storage, versions from 1 January 2025): tanks first filled before 1 August 1995 are existing tanks, to which the chapter's prohibition and distance rules and construction and installation methods do not apply, but a replacement tank must meet the chapter except for the prohibition and distance rules; installations with underground tanks put into use before 1 January 2025 keep the date of their next control, after which the five-yearly periodicity of art. 6.5.5.1 applies","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ad2057b3fb29f367f1e29850","versionStart":"2025-01-01","quote":"ART. 6.5.7.1. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ad2057b3fb29f367f1e29850","versionStart":"2025-01-01","quote":"Als bestaande houders worden beschouwd de houders die vóór 1 augustus 1995 een eerste maal zijn gevuld."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ad2057b3fb29f367f1e29850","versionStart":"2025-01-01","quote":"Onverminderd de overige bepalingen van dit hoofdstuk zijn de bepalingen van dit hoofdstuk betreffende de verbods- en/of afstandsregels alsmede de constructie- en de installatiewijzen niet van toepassing op bestaande houders."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ad2057b3fb29f367f1e29850","versionStart":"2025-01-01","quote":"Bij vervanging van de bestaande houder dient de nieuwe houder aan de voorschriften van dit hoofdstuk te voldoen, behalve voor wat betreft de verbods- en/of afstandsregels."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fd31c82a7a5c35d1e4e534e7","versionStart":"2025-01-01","quote":"ART. 6.5.7.2. (vanaf 2025-01-01)"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fd31c82a7a5c35d1e4e534e7","versionStart":"2025-01-01","quote":"Opslaginstallaties met ondergrondse houders die in gebruik zijn genomen vóór 1 januari 2025, blijven, in afwijking van artikel 6.5.5.1, de datum van de eerstvolgende controle behouden.\nNa de controle, vermeld in het eerste lid, worden de periodieke controles uitgevoerd conform de periodiciteit, vermeld in artikel 6.5.5.1."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-78498d83e9de3a3fd789bb48","versionStart":"2025-01-01","quote":"§1. Opslaginstallaties met ondergrondse houders worden vanaf de datum van de plaatsing vijfjaarlijks onderworpen aan een periodieke controle."}],"actor":{"text":"Owner or operator of a private heating-oil tank first filled before 1 August 1995, or of an underground-tank installation put into use before 1 January 2025.","evidenceIds":["e2","e6"]},"action":{"text":"Is exempt from the chapter's prohibition and distance rules and construction and installation methods for an existing tank, and keeps the next-control date of an underground installation put into use before 2025.","evidenceIds":["e3","e6"]},"conditions":[{"text":"When the existing tank is replaced, the new tank must meet the chapter, except the prohibition and distance rules.","evidenceIds":["e4"]},{"text":"After the retained next control, periodic controls follow the periodicity of art. 6.5.5.1.","evidenceIds":["e6","e7"]}],"timing":[{"text":"Existing tanks: first filled before 1 August 1995; retained control date for underground installations in use before 1 January 2025; article versions from 1 January 2025.","evidenceIds":["e2","e6","e1","e5"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); arts. 6.5.7.1 and 6.5.7.2 are shown in the version 'vanaf 2025-01-01', the only version of these provisions in the archived text. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Chapter 6.5 (part 6, rules for installations that are not classified) applies to private storage installations whose fuel-oil tank holds less than 5,000 kg and serves to heat a building used mainly as a dwelling (art. 6.5.1.1); it is the regime most relevant to heating installers and renovation contractors. Whether an installation falls under chapter 6.5 or a classified regime was not verified for any case.","Extraction anomaly: the passage p-fd31c82a7a5c35d1e4e534e7 is mechanically labelled art. 6.5.7.2 but continues with the start of annex 5.17.2; only the article sentences are used here. The same passage is cited by lk-deb5acad-1ee4-4256-906a-17370f0b9c32 and lk-ef7779ee-54ba-43bc-9d7b-71ab67dc9d42 for annex 5.17.2.","For renovation work, the replacement rule matters: a new tank for an old installation must meet current chapter 6.5 rules.","LR5 improvement 2026-12-23: split into lk-48513488-4ec0-419b-862a-f3289e0ec0b7 (art. 6.5.7.1) and lk-2d3cfaa0-27cc-4bd9-b9a8-ceb160d28f96 (art. 6.5.7.2) after two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-c639aee8c61ef8a99578eb2d); this record is kept unchanged as history.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"lifecycle":{"state":"SPLIT","reason":"Compound record joining two independent transitional rules of chapter 6.5 (art. 6.5.7.1 existing tanks and replacement; art. 6.5.7.2 retained control date and periodicity); two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-c639aee8c61ef8a99578eb2d) asked for a split. Original meaning and history are kept unchanged.","successorIds":["lk-48513488-4ec0-419b-862a-f3289e0ec0b7","lk-2d3cfaa0-27cc-4bd9-b9a8-ceb160d28f96"]}}
```

## lk-8e3b9b81-9844-4d02-99c1-3e04bd50fd71

- inputSha256: `837bb57369c3e49890821a49c776c2605ab3b18684602a5cb13d1f904541b5bb`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-bc89f6459e3f72dfe019f4ab (context), flemish-vlarel-2010/p-845b0f007a8dcbd78183f0e1 (cited), flemish-vlarel-2010/p-308148606eb1e7f5dcd435ee (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8e3b9b81-9844-4d02-99c1-3e04bd50fd71","kind":"obligation","title":"VLAREL art. 53/6, 9° (wording from 8 April 2025 to 31 December 2026; repeated from 1 January 2027): a recognised drilling company sends at least every two months, through a Databank Ondergrond Vlaanderen web application, an inventory of the works carried out in the past period, with the drilling reports delivered digitally in the format set by the Databank Ondergrond Vlaanderen","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-845b0f007a8dcbd78183f0e1","versionStart":"2025-04-08","versionEnd":"2026-12-31","quote":"Het erkende boorbedrijf, vermeld in artikel 6, 7°, a) :"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-845b0f007a8dcbd78183f0e1","versionStart":"2025-04-08","versionEnd":"2026-12-31","quote":"9° bezorgt minimaal tweemaandelijks via een webapplicatie van de Databank Ondergrond Vlaanderen een inventaris van de werken die de voorbije periode zijn uitgevoerd, waarbij de boorverslagen in het formaat, vastgesteld door de Databank Ondergrond Vlaanderen, digitaal worden bezorgd;"}],"actor":{"text":"A recognised drilling company (art. 6, 7°, a)).","evidenceIds":["e1"]},"action":{"text":"Send, through the DOV web application, an inventory of the works carried out in the past period.","evidenceIds":["e2"]},"conditions":[{"text":"The drilling reports are delivered digitally in the format set by DOV.","evidenceIds":["e2"]}],"timing":[{"text":"At least every two months.","evidenceIds":["e2"]}],"limitations":["Flie sends nothing to the Databank Ondergrond Vlaanderen; a drilling company would file there itself. Flie could at most show which works still lack a DOV code, as company-entered data.","Archived Codex Vlaanderen consolidation of VLAREL (decree of the Flemish Government of 19 November 2010, source flemish-vlarel-2010, SHA-256 a93b4ad3…), plain text without version IDs; the article heading in the passage gives the start (and, where shown, end) date of the cited wording. Later amendments and the authentic text in the Belgian Official Gazette were not checked.","Successor wording (checked 23 December 2026 in the same saved Codex copy): the quoted point keeps the same wording in the art. 53/6 version from 1 January 2027 (passage p-092a2bc275e1c228fb9e8f81), whose only change is a new point 11° (GPS tracking of drilling equipment, lk-cc9c7408-40f0-431c-a80c-49ac19bc691b).","LR5 improvement 2026-12-23: split from the compound record lk-665d775a-17cd-46af-8a23-a553b05a875a, which two blind Opus initial reviews of package lp-76ebe38e3b498343bdcee9c0 (claude-w25-rev-a and claude-w25-rev-b) and the overlapping package lp-6a98f951f92a63f3366e6dcf found joined five use requirements of art. 53/6 with different triggers and deadlines; this record states only point 9° (periodic DOV inventory). Quotations re-checked against the archived texts. The original keeps its text and history.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, worker or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-665d775a-17cd-46af-8a23-a553b05a875a","evidenceIds":["e2"],"note":"Successor for art. 53/6, 9°."}]}
```

## lk-9bec2a04-1cf7-4f3c-aa98-f9dbea41a722

- inputSha256: `59d5b667d9e198770d5f17bd7e5db54d88d64f41a5c3aa446d1640a680a204b5`
- dependencyDigests: `{"lk-8a43afdf-d5d4-459a-b13d-1fb56916d123": "a2477c5551341885ac3fdc8d66442097cc8dc9c7c4cf64fb9707bfb0a52962d5"}`
- passages: flemish-vlarel-2010/p-bc89f6459e3f72dfe019f4ab (context), flemish-vlarel-2010/p-845b0f007a8dcbd78183f0e1 (cited), flemish-vlarel-2010/p-308148606eb1e7f5dcd435ee (context), flemish-vlarem-ii-1995/p-29bcdbf5c41399bc0d098737 (context), flemish-vlarem-ii-1995/p-21a8abe9eb453e638317e326 (cited), flemish-vlarem-ii-1995/p-c173523186ba029dda012685 (context), flemish-vlarem-ii-1995/p-d39c921b1966fad187a5c447 (context), flemish-vlarem-ii-1995/p-284b0a5087c1acc8ee9a0d63 (cited), flemish-vlarem-ii-1995/p-052c41a519fa0dac1bcb47a5 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-9bec2a04-1cf7-4f3c-aa98-f9dbea41a722","kind":"obligation","title":"VLAREL art. 53/6, 12° (wording from 8 April 2025 to 31 December 2026; repeated from 1 January 2027), read with VLAREM II art. 5.53.6.1.2, § 2 (version from 8 April 2025): a recognised drilling company sends through a Databank Ondergrond Vlaanderen web application the dewatering flow-meter data of VLAREM II art. 5.53.6.1.2, § 2 within the terms set there, that is by the third working day after a dewatering pump is placed and by the third working day after the dewatering installation is dismantled; under VLAREM II those data duties do not apply to activities permitted or acknowledged before 1 July 2025 and started by 31 December 2026","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-845b0f007a8dcbd78183f0e1","versionStart":"2025-04-08","versionEnd":"2026-12-31","quote":"Het erkende boorbedrijf, vermeld in artikel 6, 7°, a) :"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-845b0f007a8dcbd78183f0e1","versionStart":"2025-04-08","versionEnd":"2026-12-31","quote":"12° bezorgt de gegevens, vermeld in artikel 5.53.6.1.2, §2, van titel II van het VLAREM, binnen de vastgestelde termijnen via een webapplicatie van de Databank Ondergrond Vlaanderen."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-21a8abe9eb453e638317e326","versionStart":"2025-04-08","quote":"§2. Een bemalingspomp mag alleen geplaatst worden door een boorbedrijf dat erkend is volgens het VLAREL van 19 november 2010 voor de discipline, vermeld in artikel 6, 7°, a), 1), van het voormelde besluit. Uiterlijk de derde werkdag nadat een bemalingspomp is geplaatst, bezorgt het erkende boorbedrijf van elke debietmeter die bedoeld is voor de registratie van het opgepompte en weer in de ondergrond gebrachte debiet, de volgende informatie via een webapplicatie van de Databank Ondergrond Vlaanderen:\n1° het merk en serienummer;\n2° het tijdstip van de plaatsing en de tellerstand op het moment van de plaatsing."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-21a8abe9eb453e638317e326","versionStart":"2025-04-08","quote":"Bij het ontmantelen van de bemalingsinstallatie bezorgt het erkende boorbedrijf uiterlijk de derde werkdag na de ontmanteling het tijdstip van de ontmanteling en de tellerstand op het moment van de ontmanteling via een webapplicatie van de Databank Ondergrond Vlaanderen."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-21a8abe9eb453e638317e326","versionStart":"2025-04-08","quote":"Het eerste en tweede lid van deze paragraaf zijn niet van toepassing op activiteiten die voor 1 juli 2025 vergund zijn of waarvan akte genomen is, en uiterlijk opgestart zijn op 31 december 2026."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-284b0a5087c1acc8ee9a0d63","versionStart":"2025-04-08","quote":"De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.2 van de indelingslijst."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-052c41a519fa0dac1bcb47a5","versionStart":"2025-04-08","quote":"ART. 5.53.6.1.2. (vanaf 2025-04-08)"}],"actor":{"text":"A recognised drilling company (art. 6, 7°, a)).","evidenceIds":["e1"]},"action":{"text":"Send the data of VLAREM II art. 5.53.6.1.2, § 2 through the DOV web application within the terms set there.","evidenceIds":["e2"]},"conditions":[{"text":"The data are, per flow meter registering the volume pumped and returned underground, the brand and serial number and the time and meter reading at placement, and at dismantling the time and the meter reading; VLAREM II subsection 5.53.6.1 applies to activities of subrubric 53.2 of the classification list.","evidenceIds":["e3","e4","e6"]}],"exceptions":[{"text":"Transitional: the first and second subparagraphs of VLAREM II art. 5.53.6.1.2, § 2 do not apply to activities permitted or acknowledged before 1 July 2025 and started by 31 December 2026; the texts do not say whether point 12° then still requires anything for those activities.","evidenceIds":["e5"]}],"timing":[{"text":"By the third working day after a dewatering pump is placed; by the third working day after the dewatering installation is dismantled.","evidenceIds":["e3","e4"]},{"text":"VLAREM II art. 5.53.6.1.2 quoted in its version from 8 April 2025.","evidenceIds":["e7"]}],"quantities":[{"text":"Third working day after placement; third working day after dismantling.","evidenceIds":["e3","e4"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREL (decree of the Flemish Government of 19 November 2010, source flemish-vlarel-2010, SHA-256 a93b4ad3…), plain text without version IDs; the article heading in the passage gives the start (and, where shown, end) date of the cited wording. Later amendments and the authentic text in the Belgian Official Gazette were not checked.","Archived Codex Vlaanderen consolidation of VLAREM II (source flemish-vlarem-ii-1995, SHA-256 1acee144…), plain text without version IDs; the article heading gives the start date of the cited wording. Later amendments and the authentic Gazette text were not checked.","Successor wording (checked 23 December 2026 in the same saved Codex copy): the quoted point keeps the same wording in the art. 53/6 version from 1 January 2027 (passage p-092a2bc275e1c228fb9e8f81), whose only change is a new point 11° (GPS tracking of drilling equipment, lk-cc9c7408-40f0-431c-a80c-49ac19bc691b).","The substantive duty of VLAREM II art. 5.53.6.1.2, § 2, with its third subparagraph on moved or added flow meters, is recorded in lk-8a43afdf-d5d4-459a-b13d-1fb56916d123; this record adds only that VLAREL makes sending those data a use requirement of the recognition.","LR5 improvement 2026-12-23: split from the compound record lk-665d775a-17cd-46af-8a23-a553b05a875a, which two blind Opus initial reviews of package lp-76ebe38e3b498343bdcee9c0 (claude-w25-rev-a and claude-w25-rev-b) and the overlapping package lp-6a98f951f92a63f3366e6dcf found joined five use requirements of art. 53/6 with different triggers and deadlines; this record states only point 12°, with the terms and the transitional exclusion of VLAREM II art. 5.53.6.1.2, § 2 that the compound record left out. Quotations re-checked against the archived texts. The original keeps its text and history.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, worker or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-665d775a-17cd-46af-8a23-a553b05a875a","evidenceIds":["e2"],"note":"Successor for art. 53/6, 12°."},{"type":"DEPENDS_ON","target":"lk-8a43afdf-d5d4-459a-b13d-1fb56916d123","evidenceIds":["e2","e3"],"note":"Point 12° refers to the data and terms of VLAREM II art. 5.53.6.1.2, § 2, recorded in the target."}]}
```

## lk-a1ef41bf-0f96-489a-ba68-5867006e620f

- inputSha256: `b3351814a1f3d04326e42d8e6fa06bba6f8a8d2ccb59f3be48923f862829708b`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-a24c2252bf52bf39e24ac122 (context), flemish-vlarel-2010/p-75218895d2230b033e383519 (cited), flemish-vlarel-2010/p-0cafff3531c292a2941c89a9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a1ef41bf-0f96-489a-ba68-5867006e620f","kind":"obligation","title":"VLAREL art. 39/1, first subparagraph, 3° (wording from 1 January 2026): after each inspection of air-conditioning systems or combined air-conditioning and ventilation systems with a rated output above 70 kW under VLAREM II art. 5.16.3.3, § 3, 4°, a recognised airco-energy expert gives the operator of the building with the air-conditioning system an inspection report with the result of the inspection, recommendations for cost-effective improvement of the energy performance of the inspected system and, where applicable, an evaluation of the recommendations of the previous inspection","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-75218895d2230b033e383519","versionStart":"2026-01-01","quote":"De erkende airco-energiedeskundige, vermeld in artikel 6, 1°, f) :"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-75218895d2230b033e383519","versionStart":"2026-01-01","quote":"3° bezorgt na iedere keuring van airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW als vermeld in artikel 5.16.3.3, § 3, 4°, van titel II van het VLAREM, een verslag van de keuring aan de exploitant van het gebouw met het airconditioningsysteem."},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-75218895d2230b033e383519","versionStart":"2026-01-01","quote":"Het keuringsverslag bevat het resultaat van de keuring, alsook aanbevelingen voor een kostenefficiënte verbetering van de energieprestatie van het gekeurde systeem en, in voorkomend geval, de evaluatie van de aanbevelingen die bij de vorige keuring werden geformuleerd;"}],"actor":{"text":"A recognised airco-energy expert (art. 6, 1°, f)).","evidenceIds":["e1"]},"action":{"text":"After each inspection, give the operator of the building with the air-conditioning system an inspection report.","evidenceIds":["e2"]},"conditions":[{"text":"Applies to inspections of air-conditioning systems or combined air-conditioning and ventilation systems with a rated output above 70 kW.","evidenceIds":["e2"]},{"text":"The report contains the inspection result, recommendations for cost-effective improvement of the energy performance and, where applicable, an evaluation of the previous recommendations.","evidenceIds":["e3"]}],"timing":[{"text":"After each inspection; no further term is stated.","evidenceIds":["e2"]}],"quantities":[{"text":"Rated output above 70 kW.","evidenceIds":["e2"]}],"limitations":["The report goes to the 'exploitant van het gebouw' (operator of the building); a contractor doing the inspection on behalf of a client should check who that is in each case.","Art. 39/1 is archived only in its version from 1 January 2026 (passage p-75218895d2230b033e383519).","Archived Codex Vlaanderen consolidation of VLAREL (decree of the Flemish Government of 19 November 2010, source flemish-vlarel-2010, SHA-256 a93b4ad3…), plain text without version IDs; the article heading in the passage gives the start (and, where shown, end) date of the cited wording. Later amendments and the authentic text in the Belgian Official Gazette were not checked.","LR5 improvement 2026-12-23: split from the compound record lk-c614948d-42b8-4803-b319-b4a13aa78f78, which two blind Opus initial reviews of package lp-76ebe38e3b498343bdcee9c0 (claude-w25-rev-a and claude-w25-rev-b) and the overlapping package lp-6a98f951f92a63f3366e6dcf found joined use requirements of the airco-energy expert in art. 39/1 with different triggers and a power of another actor in art. 58/1, § 2; this record states only point 3° (inspection report to the building operator). Quotations re-checked against the archived VLAREL text. The original keeps its text and history.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, worker or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-c614948d-42b8-4803-b319-b4a13aa78f78","evidenceIds":["e2"],"note":"Successor for art. 39/1, first subparagraph, 3°."}]}
```

## lk-a7efa27e-7c78-4477-b590-80aabb1616fc

- inputSha256: `0f84a4c7180cb426bea195b401b5180bad7190b3c6fb0269a25b560d7ff0cd2b`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-bc89f6459e3f72dfe019f4ab (context), flemish-vlarel-2010/p-845b0f007a8dcbd78183f0e1 (cited), flemish-vlarel-2010/p-308148606eb1e7f5dcd435ee (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a7efa27e-7c78-4477-b590-80aabb1616fc","kind":"obligation","title":"VLAREL art. 53/6, 7° (wording from 8 April 2025 to 31 December 2026; repeated from 1 January 2027): a recognised drilling company carries out works concerning classified installations only when the necessary permit or acknowledged notification is available, notifies the start of all drilling and backfilling works in advance through a Databank Ondergrond Vlaanderen web application to the competent division and the department, and complies with the applicable environmental conditions","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-845b0f007a8dcbd78183f0e1","versionStart":"2025-04-08","versionEnd":"2026-12-31","quote":"Het erkende boorbedrijf, vermeld in artikel 6, 7°, a) :"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-845b0f007a8dcbd78183f0e1","versionStart":"2025-04-08","versionEnd":"2026-12-31","quote":"7° voert alleen werken uit met betrekking tot ingedeelde inrichtingen als de nodige vergunning of aktename daarvoor voorhanden is en meldt de start van alle boor- en opvulwerken voorafgaandelijk via een webapplicatie van de Databank Ondergrond Vlaanderen aan de bevoegde afdeling en het departement, en houdt zich aan de geldende milieuvoorwaarden;"}],"actor":{"text":"A recognised drilling company (art. 6, 7°, a)).","evidenceIds":["e1"]},"action":{"text":"Carry out works concerning classified installations only with the necessary permit or acknowledged notification in hand; notify the start of all drilling and backfilling works in advance through the DOV web application to the competent division and the department; comply with the applicable environmental conditions.","evidenceIds":["e2"]},"conditions":[{"text":"The permit or acknowledgement precondition concerns works for classified installations (ingedeelde inrichtingen); the prior start notification covers all drilling and backfilling works.","evidenceIds":["e2"]}],"timing":[{"text":"Start of all drilling and backfilling notified in advance; VLAREL sets no minimum notice period.","evidenceIds":["e2"]}],"limitations":["The two-day prior notice for groundwater extractions and boreholes comes from VLAREM II (existing propositions lk-2a600532-88b4-42c4-bcb0-160650067ecc and lk-44ed7feb-9d40-4cf0-a1e5-3770b168e89f), not from VLAREL.","Flie sends nothing to the Databank Ondergrond Vlaanderen; a drilling company would file there itself. Flie could at most show which works still lack a DOV code, as company-entered data.","Archived Codex Vlaanderen consolidation of VLAREL (decree of the Flemish Government of 19 November 2010, source flemish-vlarel-2010, SHA-256 a93b4ad3…), plain text without version IDs; the article heading in the passage gives the start (and, where shown, end) date of the cited wording. Later amendments and the authentic text in the Belgian Official Gazette were not checked.","Successor wording (checked 23 December 2026 in the same saved Codex copy): the quoted point keeps the same wording in the art. 53/6 version from 1 January 2027 (passage p-092a2bc275e1c228fb9e8f81), whose only change is a new point 11° (GPS tracking of drilling equipment, lk-cc9c7408-40f0-431c-a80c-49ac19bc691b).","LR5 improvement 2026-12-23: split from the compound record lk-665d775a-17cd-46af-8a23-a553b05a875a, which two blind Opus initial reviews of package lp-76ebe38e3b498343bdcee9c0 (claude-w25-rev-a and claude-w25-rev-b) and the overlapping package lp-6a98f951f92a63f3366e6dcf found joined five use requirements of art. 53/6 with different triggers and deadlines; this record states only point 7°, including its last clause on the applicable environmental conditions. Quotations re-checked against the archived texts. The original keeps its text and history.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, worker or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-665d775a-17cd-46af-8a23-a553b05a875a","evidenceIds":["e2"],"note":"Successor for art. 53/6, 7°."}]}
```

## lk-b3e938dd-5f03-4367-b5a5-b7955d6f06b8

- inputSha256: `5765c7ac0099b64db245f8ef38c67aa989d843d2596bb4772b8d5eaedd681097`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-bc89f6459e3f72dfe019f4ab (context), flemish-vlarel-2010/p-845b0f007a8dcbd78183f0e1 (cited), flemish-vlarel-2010/p-308148606eb1e7f5dcd435ee (context), flemish-vlarem-ii-1995/p-31a3d9a5f8de656e1954d3e2 (context), flemish-vlarem-ii-1995/p-da69295135ab934e4098902b (cited), flemish-vlarem-ii-1995/p-3d25c71d28919df1e643aaae (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b3e938dd-5f03-4367-b5a5-b7955d6f06b8","kind":"obligation","title":"VLAREL art. 53/6, 13° (wording from 8 April 2025 to 31 December 2026; repeated from 1 January 2027), read with VLAREM II art. 5.53.6.6.1, fourth subparagraph (version from 6 October 2024): a recognised drilling company sends through a Databank Ondergrond Vlaanderen web application, within two months, the report of the at least ten-yearly check and maintenance of permit-requiring groundwater extractions of rubric 53.8 that have been in operation for more than ten years, which describes the conclusions of the check and the adjustments and works carried out and still to be carried out","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-845b0f007a8dcbd78183f0e1","versionStart":"2025-04-08","versionEnd":"2026-12-31","quote":"Het erkende boorbedrijf, vermeld in artikel 6, 7°, a) :"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-845b0f007a8dcbd78183f0e1","versionStart":"2025-04-08","versionEnd":"2026-12-31","quote":"13° bezorgt het rapport, vermeld in artikel 5.53.6.6.1, vierde lid, van titel II van het VLAREM, binnen twee maanden via een webapplicatie van de Databank Ondergrond Vlaanderen."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-da69295135ab934e4098902b","versionStart":"2024-10-06","quote":"De bepalingen van dit artikel zijn van toepassing op de activiteiten, vermeld in rubriek 53.8 van de indelingslijst."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-da69295135ab934e4098902b","versionStart":"2024-10-06","quote":"Vergunningsplichtige grondwaterwinningen die langer dan tien jaar in exploitatie zijn, met uitzondering van de grondwaterwinningen waarvan de aanleg uitgesloten is van het toepassingsgebied van een boorbedrijf als vermeld in artikel 6, 7°, a), van het VLAREL, worden minimaal één keer om de tien jaar nagekeken en onderhouden door een boorbedrijf als vermeld in artikel 6,7°, a), van het VLAREL dat erkend is volgens de bepalingen van het VLAREL. Bij die controle wordt de staat van de winningsputten, de peilputten en de debietmeters nagekeken op conformiteit met de code van goede praktijk. De conclusies van die controle en alle uitgevoerde en nog uit te voeren aanpassingen en werkzaamheden worden beschreven in een rapport voor de exploitant dat ter inzage van de toezichthouders wordt gehouden."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-da69295135ab934e4098902b","versionStart":"2024-10-06","quote":"Voor grondwaterwinningen die voor 1 januari 2020 vergund zijn of waarvan voor 1 januari 2020 akte genomen is, wordt de eerste controle uiterlijk op 31 december 2029 uitgevoerd."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-da69295135ab934e4098902b","versionStart":"2024-10-06","quote":"ART 5.53.6.6.1. (vanaf 2024-10-06)"}],"actor":{"text":"A recognised drilling company (art. 6, 7°, a)).","evidenceIds":["e1"]},"action":{"text":"Send the report of VLAREM II art. 5.53.6.6.1, fourth subparagraph, through the DOV web application within two months.","evidenceIds":["e2"]},"conditions":[{"text":"The report concerns the check and maintenance, at least once every ten years, by a recognised drilling company of permit-requiring groundwater extractions of rubric 53.8 in operation for more than ten years, except extractions whose construction is outside the scope of a drilling company; the check covers the state of the extraction wells, piezometers and flow meters against the code of good practice, and the report, drawn up for the operator and kept available for the supervisors, describes the conclusions and the adjustments and works carried out and still to be carried out.","evidenceIds":["e3","e4"]}],"timing":[{"text":"Within two months; point 13° does not say from which event the two months run.","evidenceIds":["e2"]},{"text":"Under VLAREM II, the first check of groundwater extractions permitted or acknowledged before 1 January 2020 is carried out by 31 December 2029.","evidenceIds":["e5"]},{"text":"VLAREM II art. 5.53.6.6.1 quoted in its version from 6 October 2024.","evidenceIds":["e6"]}],"quantities":[{"text":"Two months; check at least once every ten years for extractions in operation for more than ten years.","evidenceIds":["e2","e4"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREL (decree of the Flemish Government of 19 November 2010, source flemish-vlarel-2010, SHA-256 a93b4ad3…), plain text without version IDs; the article heading in the passage gives the start (and, where shown, end) date of the cited wording. Later amendments and the authentic text in the Belgian Official Gazette were not checked.","Archived Codex Vlaanderen consolidation of VLAREM II (source flemish-vlarem-ii-1995, SHA-256 1acee144…), plain text without version IDs; the article heading gives the start date of the cited wording. Later amendments and the authentic Gazette text were not checked.","Successor wording (checked 23 December 2026 in the same saved Codex copy): the quoted point keeps the same wording in the art. 53/6 version from 1 January 2027 (passage p-092a2bc275e1c228fb9e8f81), whose only change is a new point 11° (GPS tracking of drilling equipment, lk-cc9c7408-40f0-431c-a80c-49ac19bc691b).","The other subparagraphs of VLAREM II art. 5.53.6.6.1 (household-use limits and the ban from 1 July 2025 in spatially vulnerable areas) and the code of good practice were not restated; no other record cites passage p-da69295135ab934e4098902b.","LR5 improvement 2026-12-23: split from the compound record lk-665d775a-17cd-46af-8a23-a553b05a875a, which two blind Opus initial reviews of package lp-76ebe38e3b498343bdcee9c0 (claude-w25-rev-a and claude-w25-rev-b) and the overlapping package lp-6a98f951f92a63f3366e6dcf found joined five use requirements of art. 53/6 with different triggers and deadlines; this record states only point 13°, with the report of VLAREM II art. 5.53.6.6.1, fourth subparagraph, which the compound record had not read. Quotations re-checked against the archived texts. The original keeps its text and history.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, worker or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-665d775a-17cd-46af-8a23-a553b05a875a","evidenceIds":["e2"],"note":"Successor for art. 53/6, 13°."}]}
```

## lk-c3a006e8-ae94-428e-9469-85c41e2e846c

- inputSha256: `f5b6f8475ff0a6090e0f729bf998437ea934e5f03b72683c0332778f62ee0226`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-25a282975625d7921b7f5234 (context), flemish-vlarel-2010/p-6a50d54d2fddfcefb4c8a905 (cited), flemish-vlarel-2010/p-1ffdbd49b3cf6a7806733f38 (cited), flemish-vlarel-2010/p-671b168c3917a74eae75905a (cited), flemish-vlarel-2010/p-bf2368ed913f4ad41ded6ba7 (cited), flemish-vlarel-2010/p-838bfd55a70c736453870119 (cited), flemish-vlarel-2010/p-743f7c4bdc979e7b19b4cbf0 (context), flemish-vlarel-2010/p-703c7f8145ff1a2b35f861e6 (context), flemish-vlarel-2010/p-aed38ff61fc47a975f6c7f93 (cited), flemish-vlarel-2010/p-f18698fe15aea237113d4cd9 (cited), flemish-vlarel-2010/p-f90b682ce7bf7f9a7f62bb52 (cited), flemish-vlarel-2010/p-770f04f32997ca5ffa5d9a73 (context), flemish-vlarel-2010/p-22dbcad7970e3eeb73072530 (cited), flemish-vlarel-2010/p-895d00158733ce28b7a9a7f1 (cited), flemish-vlarel-2010/p-67247f086065dca14690e3ed (cited), flemish-vlarel-2010/p-3e94edd49a4a8fa500f0f6fc (context), flemish-vlarel-2010/p-3dad9bd69c68bfa71ab9d39d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c3a006e8-ae94-428e-9469-85c41e2e846c","kind":"financial","title":"VLAREL art. 54/1, §§ 2 to 6, with annex 18, B, and art. 54/2 (wording from 2 March 2025 and from 3 May 2013; base amounts unchanged in the version from 1 January 2027): holders of the recognitions listed below pay a yearly supervision fee by 31 May, starting the year after the proof of recognition or the recognition was obtained; annex 18, B gives base amounts that art. 54/2, § 1 adjusts every year to the health index (index of October of the previous year over the October 2010 index of 113.46, base year 2004, rounded to a whole number), and the indexed amounts are published yearly on the competent division's website: base 25 euro for liquid-fuel, gaseous-fuel, fuel-oil tank, refrigeration, fire-protection, switchgear and solvent-equipment technicians and the airco-energy expert, 30 euro listed for vehicle air-conditioning technicians (whose recognition art. 54/1, § 4, 6° exempts from the fees), 100 euro for a drilling company's first discipline plus 25 euro per additional discipline, and 100 euro for a refrigeration or fire-protection company; training centres and inspection bodies pay no fee","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-6a50d54d2fddfcefb4c8a905","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"§ 2. Voor de uitoefening van het toezicht op de erkenning wordt een retributie geheven"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-6a50d54d2fddfcefb4c8a905","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"1° in geval van personen die van rechtswege erkend zijn conform artikel 32, § 2, eerste lid, 1° tot en met 10°, 12°, b), 13° en 15°, of van personen die met toepassing van artikel 32, § 1, op basis van een gelijkwaardige titel van rechtswege erkend zijn als technicus als vermeld in artikel 6, 2° : jaarlijks, te beginnen vanaf het jaar nadat het erkenningsbewijs verkregen is, uiterlijk op 31 mei van het betreffende jaar;"},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-6a50d54d2fddfcefb4c8a905","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"3° in alle andere gevallen dan de gevallen, vermeld in punt 1° en 2° : jaarlijks, te beginnen vanaf het jaar nadat de erkenning verleend is, uiterlijk op 31 mei van het betreffende jaar."},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-bf2368ed913f4ad41ded6ba7","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"- technicus vloeibare brandstof | 25 euro\n- technicus gasvormige brandstof | 25 euro\n- technicus stookolietanks | 25 euro\n- koeltechnicus | 25 euro\n- technicus voor brandbeveiligingsapparatuur | 25 euro\n- technicus voor elektrische schakelinrichtingen | 25 euro\n- technicus voor apparatuur die oplosmiddelen bevat | 25 euro\n- technicus voor klimaatregelingsapparatuur in bepaalde motorvoertuigen | 30 euro"},{"id":"e5","sourceId":"flemish-vlarel-2010","passageId":"p-671b168c3917a74eae75905a","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"- airco-energiedeskundige | 25 euro"},{"id":"e6","sourceId":"flemish-vlarel-2010","passageId":"p-838bfd55a70c736453870119","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"- boorbedrijf\na) voor een eerste discipline | 100 euro\nb) per bijkomende discipline | 25 euro\n- koeltechnisch bedrijf | 100 euro\n- bedrijf voor brandbeveiligingsapparatuur | 100 euro"},{"id":"e8","sourceId":"flemish-vlarel-2010","passageId":"p-f18698fe15aea237113d4cd9","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"1° op de personen die van rechtswege erkend zijn conform artikel 32;"},{"id":"e11","sourceId":"flemish-vlarel-2010","passageId":"p-aed38ff61fc47a975f6c7f93","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"§ 4. De retributies, vermeld in paragraaf 1 en 2, gelden ook niet in de volgende gevallen :"},{"id":"e12","sourceId":"flemish-vlarel-2010","passageId":"p-aed38ff61fc47a975f6c7f93","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"6° bij de erkenning als technicus voor klimaatregelingsapparatuur in bepaalde motorvoertuigen als vermeld in artikel 6, 2°, i);"},{"id":"e13","sourceId":"flemish-vlarel-2010","passageId":"p-f90b682ce7bf7f9a7f62bb52","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"§ 6. In uitzonderlijke gevallen kan het afdelingshoofd van de bevoegde afdeling of diens plaatsvervanger op basis van een gemotiveerde aanvraag beslissen een persoon geheel of gedeeltelijk vrij te stellen van een verschuldigde retributie, vermeld in paragraaf 2."},{"id":"e14","sourceId":"flemish-vlarel-2010","passageId":"p-895d00158733ce28b7a9a7f1","versionStart":"2013-05-03","quote":"§ 1. De retributiebedragen, vermeld in bijlage 18, A, en 18, B, worden jaarlijks aangepast aan de schommelingen van de gezondheidsindex op basis van de volgende formule :\nretributiebedrag x het nieuwe indexcijfer / het basisindexcijfer."},{"id":"e15","sourceId":"flemish-vlarel-2010","passageId":"p-895d00158733ce28b7a9a7f1","versionStart":"2013-05-03","quote":"Het nieuwe indexcijfer is de gezondheidsindex van de maand oktober van het voorgaande jaar, en het basisindexcijfer is de gezondheidsindex van oktober 2010, namelijk 113,46 met het jaar 2004 als basisjaar. De retributiebedragen worden afgerond op een geheel getal."},{"id":"e16","sourceId":"flemish-vlarel-2010","passageId":"p-67247f086065dca14690e3ed","versionStart":"2013-05-03","quote":"§ 2. De geïndexeerde retributiebedragen worden jaarlijks gepubliceerd op de website van de bevoegde afdeling, uiterlijk vijftien dagen voorafgaand aan het jaar waarvoor de retributiebedragen gelden."},{"id":"e17","sourceId":"flemish-vlarel-2010","passageId":"p-1ffdbd49b3cf6a7806733f38","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"§ 3. De retributies, vermeld in paragraaf 1 en 2, gelden niet voor de volgende categorieën van erkenningen:\n1° de opleidingscentra, vermeld in artikel 6, 4° ;\n2° de keuringsinstellingen, vermeld in artikel 6, 8°."},{"id":"e18","sourceId":"flemish-vlarel-2010","passageId":"p-22dbcad7970e3eeb73072530","versionStart":"2013-05-03","quote":"ART. 54/2. (vanaf 2013-05-03)"}],"actor":{"text":"Holders of the VLAREL recognitions named in the quantities (the listed technicians, the airco-energy expert, drilling, refrigeration and fire-protection companies), including persons recognised by right; annex 18, B has further rows (for example environmental experts, laboratories and soil remediation experts) that are not restated here.","evidenceIds":["e1","e2","e4","e5","e6"]},"action":{"text":"Pay the yearly supervision fee into the fund for recognitions by 31 May of each year.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Persons recognised by right pay no application fee (art. 54/1, § 5, 1°), only the yearly supervision fee.","evidenceIds":["e8"]}],"exceptions":[{"text":"Art. 54/1, § 4, 6° says the fees of §§ 1 and 2 do not apply to the recognition as vehicle air-conditioning technician, although annex 18, B still lists 30 euro for that category; how the two fit together is not settled by the text.","evidenceIds":["e11","e12","e4"]},{"text":"In exceptional cases the head of the competent division may, on a reasoned request, exempt a person wholly or partly from a supervision fee that is due (art. 54/1, § 6).","evidenceIds":["e13"]},{"text":"The fees of art. 54/1, §§ 1 and 2 do not apply to recognitions as training centre (art. 6, 4°) or inspection body (art. 6, 8°) (art. 54/1, § 3).","evidenceIds":["e17"]}],"timing":[{"text":"For persons recognised by right: yearly from the year after the proof of recognition was obtained, by 31 May; in other cases (such as drilling companies) yearly from the year after the recognition was granted, by 31 May.","evidenceIds":["e2","e3"]},{"text":"The indexed amounts are published on the competent division's website at the latest fifteen days before the year for which they apply (art. 54/2, § 2).","evidenceIds":["e16"]}],"quantities":[{"text":"Base amounts per year (annex 18, B): 25 euro for liquid-fuel, gaseous-fuel, fuel-oil tank, refrigeration, fire-protection, switchgear and solvent-equipment technicians; 30 euro listed for vehicle air-conditioning technicians (but see the exception of art. 54/1, § 4, 6°).","evidenceIds":["e4"]},{"text":"Base amount per year (annex 18, B): 25 euro for the airco-energy expert.","evidenceIds":["e5"]},{"text":"Base amounts per year (annex 18, B): drilling company 100 euro for a first discipline plus 25 euro per additional discipline; refrigeration company 100 euro; fire-protection company 100 euro.","evidenceIds":["e6"]},{"text":"Every year the base amounts are multiplied by the health index of October of the previous year and divided by the base index of October 2010 (113.46, base year 2004), and rounded to a whole number (art. 54/2, § 1, version from 3 May 2013); the amount due in a given year is that indexed amount.","evidenceIds":["e14","e15","e18"]}],"limitations":["The indexed amounts published on the competent division's website (art. 54/2, § 2) are not archived and the health index figures were not read, so the amount actually due in a given year is unknown here.","The application fee table (annex 18, A) and fee procedure belong to part B, except the drilling and fire-protection company rows cited in other propositions.","Archived Codex Vlaanderen consolidation of VLAREL (decree of the Flemish Government of 19 November 2010, source flemish-vlarel-2010, SHA-256 a93b4ad3…), plain text without version IDs; the article heading in the passage gives the start (and, where shown, end) date of the cited wording. Later amendments and the authentic text in the Belgian Official Gazette were not checked.","Successor wording (checked 10 December 2026 in the same saved Codex copy, as recorded in lk-47315b62-9bf3-4f48-9df3-9829e368f487): the art. 54/1 version from 1 January 2027 (passages p-482fa78652b49843b57c8df2, p-05ca564b477692740f383bdc, p-299cc69857e00108a6372012, p-8b8dd39db440c2b699a22c88, p-c92d628ecb95fd10fc84e843, p-a1783c31a444c6e256d03d1e and p-d3e2c0b2088ecfe8d0048d03) only changes § 2, 1°, which lists art. 32, § 2, first subparagraph, '1° tot en met 4°, 6° tot en met 10°, 12°, b), en 13°' instead of '1° tot en met 10°, 12°, b), 13° en 15°' (the emptied points 5° and 15° for environmental verifiers and coordinators); the technicians and companies named here stay in § 2, 1° and 3°, and §§ 3, 4, 5 and 6 keep the same wording; the supervision-fee rows named here are unchanged in annex 18 from 1 January 2027 (passages p-f2b5304d36a608f087734456, p-00d07ed4a213e557406e873b, p-8fac6c71bf06a5331fd62132 and p-eeeb36bf7260f9a9679f5e85), which only drops the rows for environmental coordinators and verifiers. The archive shows art. 54/2 only in its version from 3 May 2013 (e18).","Suspension and lapse by right of a recognition whose fee stays unpaid after a formal notice (art. 55, § 2/2) is stated in lk-325bfcf5-c193-43ec-93be-67ae6b3d6ad6.","LR5 improvement 2026-12-23: split from the compound record lk-47315b62-9bf3-4f48-9df3-9829e368f487, which two blind Opus initial reviews of package lp-76ebe38e3b498343bdcee9c0 (claude-w25-rev-a and claude-w25-rev-b) and the overlapping package lp-6a98f951f92a63f3366e6dcf found joined the yearly supervision fee of art. 54/1, § 2 with the separate suspension and lapse rule of art. 55, § 2/2 and presented the annex 18, B base amounts as the amounts payable; this record states the fee duty with its due dates, the art. 54/1, §§ 3, 4 and 6 limits and the mandatory yearly indexation of art. 54/2. Quotations re-checked against the archived VLAREL text. The original keeps its text and history.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, worker or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-47315b62-9bf3-4f48-9df3-9829e368f487","evidenceIds":["e1","e4"],"note":"Successor for the yearly supervision fee of art. 54/1, § 2, with annex 18, B and the indexation of art. 54/2."}]}
```

## lk-f574fa51-cbd1-40d1-b654-136d5223491c

- inputSha256: `73c954e3d031a39547604c2d7e446ebcee5104adf09ddae1632a0c50d9af484d`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-b45c4a293b17f42b460d83d3 (context), flemish-vlarel-2010/p-91228dfe74eae1f76ecdf5db (cited), flemish-vlarel-2010/p-1c57a4c977ef2c4e79620047 (context), flemish-vlarel-2010/p-642778fa3541c677c557c503 (context), flemish-vlarel-2010/p-3caf20b1616d3c6ce8fc069b (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-f574fa51-cbd1-40d1-b654-136d5223491c","kind":"obligation","title":"VLAREL art. 58/1, § 2 (wording from 1 July 2024): the competent division may at any time have the inspections of air-conditioning systems (art. 39/1, first subparagraph, 2°) or the inspection reports (art. 39/1, first subparagraph, 3°) of airco-energy experts checked by an inspection body it designates; a random selection of at least a statistically relevant percentage of all inspection reports issued each year is checked","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-91228dfe74eae1f76ecdf5db","versionStart":"2024-07-01","quote":"§ 2. de bevoegde afdeling kan de keuringen, vermeld in artikel 39/1, eerste lid, 2°, of de keuringsverslagen, vermeld in artikel 39/1, eerste lid, 3°, op ieder moment onderwerpen aan een controle door een keuringsinstelling die aangewezen is door de bevoegde afdeling."},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-91228dfe74eae1f76ecdf5db","versionStart":"2024-07-01","quote":"Een willekeurige selectie van ten minste een statistisch relevant percentage van alle keuringsverslagen die jaarlijks worden verstrekt, wordt aan een controle onderworpen."},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-3caf20b1616d3c6ce8fc069b","versionStart":"2024-07-01","quote":"ART. 58/1. (vanaf 2024-07-01)"}],"actor":{"text":"The competent division (bevoegde afdeling), through an inspection body it designates.","evidenceIds":["e1"]},"action":{"text":"May at any time have the inspections or the inspection reports of airco-energy experts checked; has a random selection of at least a statistically relevant percentage of the yearly inspection reports checked.","evidenceIds":["e1","e2"]},"timing":[{"text":"Checks may take place at any time; the random selection concerns the inspection reports issued each year.","evidenceIds":["e1","e2"]},{"text":"Art. 58/1 quoted in its version from 1 July 2024.","evidenceIds":["e3"]}],"quantities":[{"text":"At least a statistically relevant percentage of the yearly inspection reports; the percentage is not stated.","evidenceIds":["e2"]}],"limitations":["Art. 58/1, § 1 (central heating appliances) and § 3 (fuel-oil tanks) concern other recognitions and are not restated; any further paragraphs were not read; what follows from a negative check is not stated in § 2 and was not researched.","For a company whose employee is an airco-energy expert: the expert's inspections and reports may be checked; Flie cannot know of or record such a check other than as company-entered data.","Archived Codex Vlaanderen consolidation of VLAREL (decree of the Flemish Government of 19 November 2010, source flemish-vlarel-2010, SHA-256 a93b4ad3…), plain text without version IDs; the article heading in the passage gives the start (and, where shown, end) date of the cited wording. Later amendments and the authentic text in the Belgian Official Gazette were not checked.","LR5 improvement 2026-12-23: split from the compound record lk-c614948d-42b8-4803-b319-b4a13aa78f78, which two blind Opus initial reviews of package lp-76ebe38e3b498343bdcee9c0 (claude-w25-rev-a and claude-w25-rev-b) and the overlapping package lp-6a98f951f92a63f3366e6dcf found joined use requirements of the airco-energy expert in art. 39/1 with different triggers and a power of another actor in art. 58/1, § 2; this record states only art. 58/1, § 2 (supervisory checks by the competent division). Quotations re-checked against the archived VLAREL text. The original keeps its text and history.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, worker or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-c614948d-42b8-4803-b319-b4a13aa78f78","evidenceIds":["e1","e2"],"note":"Successor for art. 58/1, § 2."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarel-2010 p-a24c2252bf52bf39e24ac122 (context by lk-20c462d7-0f4b-4a55-8d2d-4d39dd15d0e4, lk-5c93f4ac-a5dc-459c-ba60-3c7f147668f4, lk-a1ef41bf-0f96-489a-ba68-5867006e620f)

```text
ART. 24/1. (vanaf 2026-01-01)
De hierna vermelde bijzondere erkenningsvoorwaarden gelden voor een opleidingscentrum voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake de keuring van airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW als vermeld in artikel 6, 4°, f) :
1° beschikken over degelijke procedures om de opleiding en de bijscholing met het bijhorende examen, vermeld in artikel 43/4, § 1 en § 2, te organiseren, waarbij alleen de personen tot de opleiding worden toegelaten die voldoen aan minstens een van de voorwaarden, vermeld in bijlage 13, die bij dit besluit is gevoegd;
2° het personeel dat belast wordt met het onderricht, beschikt over een erkenning als airco-energiedeskundige als vermeld in artikel 32, § 2, eerste lid, 6° ;
3° een examenjury samenstellen, waarbij aan de volgende voorwaarden wordt voldaan :
a) de examenjury bestaat uit minstens twee specialisten in de onderwezen vakken en staat onder het voorzitterschap van een master in de ingenieurswetenschappen, master in de bio-ingenieurswetenschappen, master in de industriële wetenschappen, bachelor in de elektromechanica met afstudeerrichting klimatisering, of een persoon met minstens drie jaar praktijkervaring in de koelsector;
b) minstens één examenjurylid beschikt over een erkenning als airco-energiedeskundige als vermeld in artikel 32, § 2, eerste lid, 6°.
```

### flemish-vlarel-2010 p-75218895d2230b033e383519 (cited by lk-20c462d7-0f4b-4a55-8d2d-4d39dd15d0e4, lk-5c93f4ac-a5dc-459c-ba60-3c7f147668f4, lk-a1ef41bf-0f96-489a-ba68-5867006e620f)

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

### flemish-vlarel-2010 p-0cafff3531c292a2941c89a9 (context by lk-20c462d7-0f4b-4a55-8d2d-4d39dd15d0e4, lk-5c93f4ac-a5dc-459c-ba60-3c7f147668f4, lk-a1ef41bf-0f96-489a-ba68-5867006e620f)

```text
ART. 43/4. (vanaf 2026-01-01)
```

### flemish-vlarel-2010 p-a2f55c5bc4aae5cbaf3e09c5 (context by lk-325bfcf5-c193-43ec-93be-67ae6b3d6ad6)

```text
§ 1. De erkenning vervalt van rechtswege op de dag dat de erkenninghouder aan de bevoegde afdeling de stopzetting van het gebruik van de erkenning meedeelt.
§1/1. De erkenning als laboratorium als vermeld in artikel 6, 5°, a), voor een deeldomein van een pakket vervalt van rechtswege als het deeldomein niet meer vastgelegd is door de minister.
```

### flemish-vlarel-2010 p-4c0e5a6f5f41863bec3dea4a (cited by lk-325bfcf5-c193-43ec-93be-67ae6b3d6ad6)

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

### flemish-vlarel-2010 p-74af18caec36e0f8648a9ff1 (context by lk-325bfcf5-c193-43ec-93be-67ae6b3d6ad6)

```text
§ 3. In afwijking van paragraaf 2, 2/1, 2/3 en 2/4, 1° vervalt de erkenning niet van rechtswege als de bevoegde afdeling beslist, op basis van de door de erkende persoon voor te leggen bewijzen, dat hij om redenen van overmacht niet in staat was de bijscholing te volgen of de proef af te leggen. Als de bevoegde afdeling tot die beslissing komt, zal ze de erkende persoon een nieuwe termijn opleggen waarbinnen die de bijscholing moet volgen of met gunstig gevolg de proef moet afleggen, opdat zijn erkenning niet van rechtswege zou vervallen.
§3/0. In afwijking van paragraaf 2, 2/1 en 2/3 vervallen de erkenningen voor deskundigen en technici, vermeld in artikel 6, 1°, f) en 2°, a), b), d), e) en f) niet van rechtswege als de bevoegde afdeling beslist dat geen van de erkende personen om redenen van overmacht in staat is de bijscholing te volgen of de proef af te leggen. Als de bevoegde afdeling tot die beslissing komt, zal ze die erkende personen een nieuwe termijn opleggen waarbinnen de bijscholing wordt gevolgd of met gunstig gevolg de proef wordt afgelegd, opdat de erkenning niet van rechtswege vervalt.
§ 3/1. De erkenning van een bodemsaneringsdeskundige als vermeld in artikel 6, 6°, vervalt van rechtswege in de volgende gevallen :
1° als het gaat om een bodemsaneringsdeskundige van type 1 : hij beschikt gedurende een periode van negentig opeenvolgende dagen niet over minstens één persoon met een individuele handtekeningsbevoegdheid als vermeld in artikel 53/4, § 2, eerste lid;
2° als het gaat om een bodemsaneringsdeskundige van type 2 : hij beschikt gedurende een periode van negentig opeenvolgende dagen niet over minstens één persoon met een individuele handtekeningsbevoegdheid als vermeld in artikel 53/4, § 2, tweede lid.
```

### flemish-vlarel-2010 p-5e66257c3c50671a5a39ea76 (context by lk-325bfcf5-c193-43ec-93be-67ae6b3d6ad6)

```text
§ 1. De erkenning vervalt van rechtswege op de dag dat de erkenninghouder aan de bevoegde afdeling de stopzetting van het gebruik van de erkenning meedeelt.
§1/1. De erkenning als laboratorium als vermeld in artikel 6, 5°, a), voor een deeldomein van een pakket vervalt van rechtswege als het deeldomein niet meer vastgelegd is door de minister.
```

### flemish-vlarel-2010 p-40af349db8ce4902ccd16f5e (cited by lk-325bfcf5-c193-43ec-93be-67ae6b3d6ad6)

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

### flemish-vlarel-2010 p-92c93f871f810ae9ca235d5a (context by lk-325bfcf5-c193-43ec-93be-67ae6b3d6ad6)

```text
§ 3. In afwijking van paragraaf 2, 2/1, 2/3 en 2/4, 1° vervalt de erkenning niet van rechtswege als de bevoegde afdeling beslist, op basis van de door de erkende persoon voor te leggen bewijzen, dat hij om redenen van overmacht niet in staat was de bijscholing te volgen of de proef af te leggen. Als de bevoegde afdeling tot die beslissing komt, zal ze de erkende persoon een nieuwe termijn opleggen waarbinnen die de bijscholing moet volgen of met gunstig gevolg de proef moet afleggen, opdat zijn erkenning niet van rechtswege zou vervallen.
§3/0. In afwijking van paragraaf 2, 2/1 en 2/3 vervallen de erkenningen voor deskundigen en technici, vermeld in artikel 6, 1°, f) en 2°, a), b), d), e) en f) niet van rechtswege als de bevoegde afdeling beslist dat geen van de erkende personen om redenen van overmacht in staat is de bijscholing te volgen of de proef af te leggen. Als de bevoegde afdeling tot die beslissing komt, zal ze die erkende personen een nieuwe termijn opleggen waarbinnen de bijscholing wordt gevolgd of met gunstig gevolg de proef wordt afgelegd, opdat de erkenning niet van rechtswege vervalt.
§ 3/1. De erkenning van een bodemsaneringsdeskundige als vermeld in artikel 6, 6°, vervalt van rechtswege in de volgende gevallen :
1° als het gaat om een bodemsaneringsdeskundige van type 1 : hij beschikt gedurende een periode van negentig opeenvolgende dagen niet over minstens één persoon met een individuele handtekeningsbevoegdheid als vermeld in artikel 53/4, § 2, eerste lid;
2° als het gaat om een bodemsaneringsdeskundige van type 2 : hij beschikt gedurende een periode van negentig opeenvolgende dagen niet over minstens één persoon met een individuele handtekeningsbevoegdheid als vermeld in artikel 53/4, § 2, tweede lid.
```

### flemish-vlarel-2010 p-25a282975625d7921b7f5234 (context by lk-325bfcf5-c193-43ec-93be-67ae6b3d6ad6, lk-c3a006e8-ae94-428e-9469-85c41e2e846c)

```text
§ 1. Voor de behandeling van een aanvraag tot erkenning wordt een retributie geheven, waarvan de opbrengst rechtstreeks en integraal in het Fonds voor de behandeling van de erkenningsaanvragen en de uitoefening van het toezicht op de erkenningen met betrekking tot het leefmilieu wordt gestort, ten laste van elke natuurlijke persoon of rechtspersoon die een aanvraag tot erkenning als vermeld in artikel 6, indient.
De bedragen van die retributie worden vastgesteld in bijlage 18, A, die bij dit besluit is gevoegd.
```

### flemish-vlarel-2010 p-6a50d54d2fddfcefb4c8a905 (cited by lk-325bfcf5-c193-43ec-93be-67ae6b3d6ad6, lk-c3a006e8-ae94-428e-9469-85c41e2e846c)

```text
§ 2. Voor de uitoefening van het toezicht op de erkenning wordt een retributie geheven, waarvan de opbrengst rechtstreeks en integraal in het Fonds voor de behandeling van de erkenningsaanvragen en de uitoefening van het toezicht op de erkenningen met betrekking tot het leefmilieu wordt gestort, ten laste van elke natuurlijke persoon of rechtspersoon die in het bezit is van een erkenning als vermeld in artikel 6. Die retributie is op de volgende tijdstippen verschuldigd :
1° in geval van personen die van rechtswege erkend zijn conform artikel 32, § 2, eerste lid, 1° tot en met 10°, 12°, b), 13° en 15°, of van personen die met toepassing van artikel 32, § 1, op basis van een gelijkwaardige titel van rechtswege erkend zijn als technicus als vermeld in artikel 6, 2° : jaarlijks, te beginnen vanaf het jaar nadat het erkenningsbewijs verkregen is, uiterlijk op 31 mei van het betreffende jaar;
2° in geval van een laboratorium in de discipline bodem, deeldomein bodembescherming of bemesting: jaarlijks, te beginnen vanaf het jaar nadat de registratie van de monsternemer verkregen is, uiterlijk op 31 mei van het betreffende jaar;
3° in alle andere gevallen dan de gevallen, vermeld in punt 1° en 2° : jaarlijks, te beginnen vanaf het jaar nadat de erkenning verleend is, uiterlijk op 31 mei van het betreffende jaar.
De bedragen van die retributie worden vastgesteld in bijlage 18, B, die bij dit besluit is gevoegd.
```

### flemish-vlarel-2010 p-1ffdbd49b3cf6a7806733f38 (cited by lk-325bfcf5-c193-43ec-93be-67ae6b3d6ad6, lk-c3a006e8-ae94-428e-9469-85c41e2e846c)

```text
§ 3. De retributies, vermeld in paragraaf 1 en 2, gelden niet voor de volgende categorieën van erkenningen:
1° de opleidingscentra, vermeld in artikel 6, 4° ;
2° de keuringsinstellingen, vermeld in artikel 6, 8°.
```

### flemish-vlarel-2010 p-bc89f6459e3f72dfe019f4ab (context by lk-45f7f24c-4bdf-4846-b338-e05e5fddc21b, lk-8e3b9b81-9844-4d02-99c1-3e04bd50fd71, lk-9bec2a04-1cf7-4f3c-aa98-f9dbea41a722, lk-a7efa27e-7c78-4477-b590-80aabb1616fc, lk-b3e938dd-5f03-4367-b5a5-b7955d6f06b8)

```text
8° toegepaste elektriciteit (16 uur) :
a) opzoeken van fouten;
b) lezen van een elektrisch schema;
c) meten van een spanning;
d) meten van een weerstand;
9° onderhoud, nazicht en ontstoring van het gastoestel (11 uur) :
a) onderhoud en nazicht van de brander en de warmtewisselaar;
b) onderhoud en nazicht van de onderdelen;
c) opsporen en verhelpen van storingen;
d) controle van het toestel na onderhoud en ontstoring;
e) uitvoeren van de controleproeven;
f) het verbrandingsrendement;
g) invullen van de verschillende attesten;
10° ...
Art. (vanaf 2024-07-01)
...
Art. (vanaf 2024-07-01)
...
```

### flemish-vlarel-2010 p-845b0f007a8dcbd78183f0e1 (cited by lk-45f7f24c-4bdf-4846-b338-e05e5fddc21b, lk-8e3b9b81-9844-4d02-99c1-3e04bd50fd71, lk-9bec2a04-1cf7-4f3c-aa98-f9dbea41a722, lk-a7efa27e-7c78-4477-b590-80aabb1616fc, lk-b3e938dd-5f03-4367-b5a5-b7955d6f06b8)

```text
ART. 53/6. (vanaf 2025-04-08 tot 2026-12-31)
Het erkende boorbedrijf, vermeld in artikel 6, 7°, a) :
1° beschikt over de nodige actuele vakliteratuur en technische gegevens over de uit te voeren werken met betrekking tot de erkenning;
2° zorgt ervoor dat een van de volgende voorwaarden vervuld is :
a) ieder boortoestel wordt bediend door, of de bediening staat onder het directe toezicht van een verantwoordelijke die over minstens drie jaar praktische ervaring beschikt in het uitvoeren van werken in het kader van de erkenning;
b) ieder boortoestel wordt bediend door een werknemer die beschikt over een attest dat hij de algemene opleiding, vermeld in bijlage 16, die bij dit besluit is gevoegd, met gunstig gevolg heeft gevolgd;
3° zorgt ervoor dat het personeel dat de werken in het kader van de erkenning uitvoert, vijfjaarlijks een opleiding met gunstig gevolg volgt. Die opleiding bestaat uit de algemene opleiding, vermeld in bijlage 16, die bij dit besluit is gevoegd, of uit een bijscholing als vermeld in dezelfde bijlage, voor het personeel dat de algemene opleiding al met gunstig gevolg heeft gevolgd;
4° zorgt ervoor dat het personeel dat de werken in het kader van de erkenning uitvoert, over het meest geschikte en in goede staat verkerende materieel beschikt dat voldoet aan alle reglementaire eisen en dat noodzakelijk is voor de uitvoering van de werken waarvoor de erkenning werd verkregen;
5° zorgt ervoor dat het personeel de nodige notities neemt tijdens de werken in het kader van de erkenning en, in voorkomend geval, een volledig boorverslag als vermeld in bijlage 5.53.1 van titel II van het VLAREM, opstelt;
6° blijft op de hoogte van de recentste ontwikkelingen en wetgeving inzake de werken waarvoor de erkenning werd verkregen;
7° voert alleen werken uit met betrekking tot ingedeelde inrichtingen als de nodige vergunning of aktename daarvoor voorhanden is en meldt de start van alle boor- en opvulwerken voorafgaandelijk via een webapplicatie van de Databank Ondergrond Vlaanderen aan de bevoegde afdeling en het departement, en houdt zich aan de geldende milieuvoorwaarden;
8° houdt een inventaris ter beschikking van de toezichthouders van alle werken die de laatste vijf jaar zijn uitgevoerd, met telkens de unieke code die verkregen is bij de Databank Ondergrond Vlaanderen, een boorverslag en de datum van de vergunning of aktename dan wel een verklaring dat het werken betrof voor een niet-ingedeelde inrichting;
9° bezorgt minimaal tweemaandelijks via een webapplicatie van de Databank Ondergrond Vlaanderen een inventaris van de werken die de voorbije periode zijn uitgevoerd, waarbij de boorverslagen in het formaat, vastgesteld door de Databank Ondergrond Vlaanderen, digitaal worden bezorgd;
10° informeert de klant voor de start van de boorwerkzaamheden schriftelijk, al dan niet digitaal, ten minste over de verplichtingen die verband houden met de geldende milieuvoorwaarden, de heffingsplicht grondwater en de heffingsplicht waterverontreiniging. Voor inrichtingen opgenomen in bijlage 1 van titel II van het VLAREM betreft het op zijn minst informatie over, wanneer dit van toepassing is, hoofdstukken 4.1, 5.53 en 5.55 van titel II van het VLAREM en hoofdstuk 2 van titel IV van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018. Voor inrichtingen die niet ingedeeld zijn, betreft het op zijn minst informatie over afdeling 6.9.1 van titel II van het VLAREM en, wanneer dit van toepassing is, hoofdstuk 2 van titel IV van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018. De minister kan nadere regels vastleggen met betrekking tot de invulling van deze informatieplicht;
12° bezorgt de gegevens, vermeld in artikel 5.53.6.1.2, §2, van titel II van het VLAREM, binnen de vastgestelde termijnen via een webapplicatie van de Databank Ondergrond Vlaanderen.
13° bezorgt het rapport, vermeld in artikel 5.53.6.6.1, vierde lid, van titel II van het VLAREM, binnen twee maanden via een webapplicatie van de Databank Ondergrond Vlaanderen.
```

### flemish-vlarel-2010 p-308148606eb1e7f5dcd435ee (context by lk-45f7f24c-4bdf-4846-b338-e05e5fddc21b, lk-8e3b9b81-9844-4d02-99c1-3e04bd50fd71, lk-9bec2a04-1cf7-4f3c-aa98-f9dbea41a722, lk-a7efa27e-7c78-4477-b590-80aabb1616fc, lk-b3e938dd-5f03-4367-b5a5-b7955d6f06b8)

```text
ART. 25/1. (vanaf 2025-01-23)
De hierna vermelde bijzondere erkenningsvoorwaarden gelden voor een bodemsaneringsdeskundige van type 1 als vermeld in artikel 6, 6° :
1° beschikken over :
a) ofwel minstens de graad van master of een daarmee gelijkgeschakelde graad in een opleiding waarin de discipline scheikunde aan bod komt;
b) ofwel minstens de graad van bachelor of een daarmee gelijkgeschakelde graad in een dergelijke opleiding en minstens zes jaar praktische ervaring in het uitvoeren van bodemonderzoeken, verworven binnen tien jaar, voorafgaand aan de erkenningsaanvraag;
2° beschikken over :
a) ofwel minstens de graad van master of een daarmee gelijkgeschakelde graad in een opleiding waarin de disciplines geologie en bodemkunde aan bod komen;
b) ofwel minstens de graad van bachelor of een daarmee gelijkgeschakelde graad in een dergelijke opleiding en minstens zes jaar praktische ervaring hebben in het uitvoeren van bodemonderzoeken, verworven binnen tien jaar, voorafgaand aan de erkenningsaanvraag;
3° beschikken over minstens drie jaar praktische ervaring in een milieusector die relevant is voor het onderzoek inzake bodemverontreiniging, verworven binnen zes jaar, voorafgaand aan de erkenningsaanvraag;
4° beschikken over een getuigschrift van aanvullende vorming voor bodemsaneringsdeskundigen, module 1, dat door een erkend opleidingscentrum als vermeld in artikel 6, 4°, g), is uitgereikt met toepassing van de bepalingen van bijlage 17, die bij dit besluit is gevoegd;
5° beschikken over een kwaliteitsverantwoordelijke met minstens drie jaar praktische ervaring in een milieusector die relevant is voor het onderzoek inzake bodemverontreiniging, verworven binnen zes jaar voorafgaand aan de aanvraag, die bij de bodemsaneringsdeskundige de taken, vermeld in artikel 53/3, §1, 8°, uitvoert.
```

### flemish-vlarem-ii-1995 p-bf6830a23512227aff866b4e (context by lk-5eb64146-ae50-4668-8dc3-f6dac509f450)

```text
ART. 6.5.6.1. (vanaf 2025-01-01)
Onder gecertificeerde onderdelen van een installatie wordt verstaan de onderdelen waarvoor in uitvoering van ofwel de wet van 20 juli 1990 betreffende de accreditatie van instellingen voor de conformiteitsbeoordeling, ofwel een andere door de Vlaamse Regering goedgekeurde certificeringprocedure een attest van overeenkomst met de code van goede praktijk of technische specificatie werd afgeleverd.
```

### flemish-vlarem-ii-1995 p-ad2057b3fb29f367f1e29850 (cited by lk-5eb64146-ae50-4668-8dc3-f6dac509f450)

```text
ART. 6.5.7.1. (vanaf 2025-01-01)
Als bestaande houders worden beschouwd de houders die vóór 1 augustus 1995 een eerste maal zijn gevuld.
Onverminderd de overige bepalingen van dit hoofdstuk zijn de bepalingen van dit hoofdstuk betreffende de verbods- en/of afstandsregels alsmede de constructie- en de installatiewijzen niet van toepassing op bestaande houders.
Bij vervanging van de bestaande houder dient de nieuwe houder aan de voorschriften van dit hoofdstuk te voldoen, behalve voor wat betreft de verbods- en/of afstandsregels.
```

### flemish-vlarem-ii-1995 p-fd31c82a7a5c35d1e4e534e7 (cited by lk-5eb64146-ae50-4668-8dc3-f6dac509f450)

```text
ART. 6.5.7.2. (vanaf 2025-01-01)
Opslaginstallaties met ondergrondse houders die in gebruik zijn genomen vóór 1 januari 2025, blijven, in afwijking van artikel 6.5.5.1, de datum van de eerstvolgende controle behouden.
Na de controle, vermeld in het eerste lid, worden de periodieke controles uitgevoerd conform de periodiciteit, vermeld in artikel 6.5.5.1.
BIJLAGE 5.17.2. (vanaf 2025-01-01)
Bijlage 5.17.2. Bouw en controle van vaste houders
1. Algemeen
Als in deze bijlage wordt verwezen naar een deskundige, wordt hier specifiek bedoeld een bevoegde deskundige of een milieudeskundige in de discipline houders voor gassen en gevaarlijke stoffen die erkend is in de toepasselijke (deel)domeinen.
De controle op de bouw van in serie gebouwde houders mag beperkt worden tot één prototype per model.
Afzonderlijk gebouwde houders worden individueel gecontroleerd op de bouw. Dit betreft een ‘stukkeuring’.
De bouw en de controle op de bouw of prototypekeuring van alle vaste houders voor opslag van brandbare vloeistoffen en gevaarlijke vloeistoffen moeten gebeuren overeenkomstig de geldende Belgische of Europese normen of een andere code van goede praktijk, aanvaard door een deskundige.
De volgende bepalingen worden in elk geval beschouwd als code van goede praktijk in deze bijlage:
1° de toepasselijke bepalingen in de Belgische wetten, decreten en besluiten;
2° de geharmoniseerde Europese normen, uitgegeven door het CEN op verzoek van de Europese Commissie, die in België in NBN-normen omgezet zijn;
3° de Europese normen, uitgegeven door het CEN, die in België in NBN-normen omgezet zijn;
4° de door de ISO uitgegeven standaarden;
5° de Belgische normen, uitgegeven door het NBN;
6° de (technische) richtlijnen, uitgegeven door de Vlaamse Instelling voor Technologische Onderzoek (VITO);
7° de internationale codes van goede praktijk van Europese lidstaten (onder meer DIN en NF);
8° de internationale codes van goede praktijk van niet-Europese lidstaten (API, ASME);
9° de technische voorschriften, uitgegeven in het kader van productcertificatie (onder meer Benor, KIWA, DIBt);
```

### flemish-vlarem-ii-1995 p-da22ed0b9544e428d3702f4d (context by lk-5eb64146-ae50-4668-8dc3-f6dac509f450)

```text
10° de regels, uitgegeven door de constructeurs, aanvaard door een deskundige;
11° de regels, uitgegeven door een deskundige.
In geval van onderlinge tegenstrijdigheden is de voormelde volgorde bepalend.
Van de voormelde volgorde kan alleen afgeweken worden na een gedetailleerde schriftelijke motivering van de deskundige die de controle op de bouw of prototypekeuring uitvoert. De afwijking resulteert in een systeem dat op het vlak van bodem- en grondwaterverontreiniging gelijkwaardige bescherming als de toepassing van de bovenstaande volgorde. Het attest van de motivering wordt op verzoek van de toezichthouder voorgelegd door de deskundige of de exploitant. Het attest van de motivering wordt toegevoegd aan het verslag van de controle op de bouw of aan de prototypekeuring. Een kopie van het attest wordt door de exploitant bezorgd aan de afdeling Milieu, bevoegd voor de omgevingsvergunning.
Als in een geldende constructiecode een kruisreferentie wordt gemaakt naar intussen geschrapte of gewijzigde normen, worden de vervangende normen of de meest recente normen toegepast.
Supplementaire eisen:
1° ongeacht de eisen in de constructiecode wordt de houder uitgerust met ten minste één mangat per compartiment en twee mangaten zodra de mantellengte van het compartiment meer dan 10 meter bedraagt;
2° voor een horizontale houder is geen enkel punt meer dan 5 meter verwijderd van een mangat;
3° voor verticale houders met een nominale hoogte van meer dan 10 meter wordt in een mangat onderaan in de cilindrische wand voorzien (bij dubbelwandige houders is dat dubbelwandig uitgevoerd);
4° mangaten hebben een diameter van minimaal 600 millimeter, tenzij de uitvoering van de constructie dat niet toelaat;
5° voor houders met een inhoud < 3,5 m³ mag het mangat vervangen worden door een inspectieopening met een diameter tussen 120 en 300 millimeter;
6° de supplementaire eisen zijn van toepassing op houders gebouwd vanaf 1 januari 2025.
Verder wordt in een voldoende aantal buisstukken van voldoende grote diameter voorzien voor onder meer het leegpompen, de vulling, de ontluchting, het peilen, de overvulbeveiliging, de zuig- en terugvoerleiding.
Een dubbelwandige houder is een houder die voldoet aan de toepasselijke code van goede praktijk voor de bouw van houders met dubbele wand en die beschikt over een permanent lekdetectiesysteem conform bijlage 5.17.3.
Bij dubbelwandige houders worden alle aansluitingen via het dak of de bovenste beschrijvende van de houder uitgevoerd. Het is immers weinig zinvol om een houder te voorzien van een dubbele wand als die niet bewaakt doorboord wordt onder het vloeistofniveau. Als dat niet mogelijk is (onder meer omdat de houder te hoog of de vloeistof te zwaar is of door een historische opstelling), kan een aansluiting onder het vloeistofniveau gebruikt worden. Die aansluitingen onder het vloeistofniveau moeten bewaakte doorboringen zijn. Bewaakte doorboringen zijn dubbelwandig uitgevoerd waarbij de tussenruimte wordt aangesloten op een lekdetectiesysteem van de houder of een apart lekdetectiesystem. In beide gevallen wordt in een alarmsignaal voorzien en wordt de klep in de aanzuigleiding automatisch gesloten als een lek wordt gedetecteerd.
Bij aansluitingen via het dak moet hevelwerking voorkomen worden.
Aanzuigleidingen zijn bij voorkeur de enige doorvoer onder het vloeistofniveau. Het aantal bewaakte doorvoeren onder het vloeistofniveau wordt maximaal beperkt.
Voor particuliere stookolietanks met een inhoud van minder dan 5000 kilogram worden alle openingen en aansluitingen aan de houder geplaatst boven het maximumpeil van de opgeslagen brandstof, behalve voor bovengrondse houders die dienen voor verwarmingsinstallaties zonder aanzuiging, zoals kachels.
Enkele voorbeelden:
1° mangat in de zijwand
```

### flemish-vlarem-ii-1995 p-9133059840163eac5e6d5a88 (context by lk-5eb64146-ae50-4668-8dc3-f6dac509f450)

```text
ART. 6.5.5.1. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-78498d83e9de3a3fd789bb48 (cited by lk-5eb64146-ae50-4668-8dc3-f6dac509f450)

```text
§1. Opslaginstallaties met ondergrondse houders worden vanaf de datum van de plaatsing vijfjaarlijks onderworpen aan een periodieke controle.
De periodieke controle, vermeld in het eerste lid, wordt uitgevoerd door een erkende technicus of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen.
```

### flemish-vlarem-ii-1995 p-48ead7d927e1c88ddc1ddafc (context by lk-5eb64146-ae50-4668-8dc3-f6dac509f450)

```text
§2. De periodieke controle, vermeld in paragraaf 1, omvat:
1° een controle van de opslaginstallatie met inbegrip van een controle van de wanden van de houder als dat niet het uitgraven van de houder of het verwijderen van het aanvullingsmateriaal vereist;
2° een controle op verontreiniging in de directe omgeving van de opslaginstallatie;
3° een controle van het systeem tegen overvulling;
4° een controle op de aanwezigheid van water en slib in de houder;
5° een controle van de doeltreffendheid van het eventueel aanwezige lekdetectiesysteem;
6° een controle van het attest van de vorige controle;
7° als dat mogelijk is, een meting van het potentiaalverschil tussen de rechtstreeks in de grond ingegraven metalen houder en de omhullende bodem of aanvulling;
8° de uitvoering van een dichtheidsbeproeving op rechtstreeks in de grond ingegraven houders die niet zijn uitgerust met een permanent lekdetectiesysteem en de niet-toegankelijke enkelwandige leidingen, waarbij maximaal gezocht wordt naar het detecteren van niet-dichte houders of het classificeren van houders naargelang de kwaliteitstoestand. De voormelde dichtheidsbeproeving wordt uitgevoerd conform een code van goede praktijk die de afdeling Milieu, bevoegd voor de omgevingsvergunning, heeft aanvaard.
```

### flemish-vlarem-ii-1995 p-29bcdbf5c41399bc0d098737 (context by lk-9bec2a04-1cf7-4f3c-aa98-f9dbea41a722)

```text
§1. Elke bemaling wordt gedimensioneerd en geëxploiteerd volgens een code van goede praktijk.
```

### flemish-vlarem-ii-1995 p-21a8abe9eb453e638317e326 (cited by lk-9bec2a04-1cf7-4f3c-aa98-f9dbea41a722)

```text
§2. Een bemalingspomp mag alleen geplaatst worden door een boorbedrijf dat erkend is volgens het VLAREL van 19 november 2010 voor de discipline, vermeld in artikel 6, 7°, a), 1), van het voormelde besluit. Uiterlijk de derde werkdag nadat een bemalingspomp is geplaatst, bezorgt het erkende boorbedrijf van elke debietmeter die bedoeld is voor de registratie van het opgepompte en weer in de ondergrond gebrachte debiet, de volgende informatie via een webapplicatie van de Databank Ondergrond Vlaanderen:
1° het merk en serienummer;
2° het tijdstip van de plaatsing en de tellerstand op het moment van de plaatsing.
Bij het ontmantelen van de bemalingsinstallatie bezorgt het erkende boorbedrijf uiterlijk de derde werkdag na de ontmanteling het tijdstip van de ontmanteling en de tellerstand op het moment van de ontmanteling via een webapplicatie van de Databank Ondergrond Vlaanderen.
Als debietmeters worden verplaatst of toegevoegd, gelden de bepalingen van artikel 5.53.3.3, §6.
Het eerste en tweede lid van deze paragraaf zijn niet van toepassing op activiteiten die voor 1 juli 2025 vergund zijn of waarvan akte genomen is, en uiterlijk opgestart zijn op 31 december 2026.
```

### flemish-vlarem-ii-1995 p-c173523186ba029dda012685 (context by lk-9bec2a04-1cf7-4f3c-aa98-f9dbea41a722)

```text
§3. Met behoud van de toepassing van artikel 5.53.3.3, §8, wordt de tellerstand van elke debietmeter op de eerste vijf werkdagen na de opstart en vervolgens wekelijks geregistreerd. Bij die registratie wordt ook de goede werking van de debietmeter gecontroleerd.
In afwijking van artikel 5.53.3.3, §8, hoeft geen tellerstand genoteerd te worden op de laatste dag van het jaar als de bemaling al is stopgezet en de tellerstand met toepassing van paragraaf 2 is doorgegeven via de webapplicatie van de Databank Ondergrond Vlaanderen.
Het eerste lid van deze paragraaf is niet van toepassing op activiteiten die voor 1 juli 2025 vergund zijn of waarvan akte genomen is, en uiterlijk opgestart zijn op 31 december 2026.
```

### flemish-vlarem-ii-1995 p-d39c921b1966fad187a5c447 (context by lk-9bec2a04-1cf7-4f3c-aa98-f9dbea41a722)

```text
§2 ...
```

### flemish-vlarem-ii-1995 p-284b0a5087c1acc8ee9a0d63 (cited by lk-9bec2a04-1cf7-4f3c-aa98-f9dbea41a722)

```text
ART. 5.53.6.1.1. (vanaf 2025-04-08)
De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.2 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-052c41a519fa0dac1bcb47a5 (cited by lk-9bec2a04-1cf7-4f3c-aa98-f9dbea41a722)

```text
ART. 5.53.6.1.2. (vanaf 2025-04-08)
```

### flemish-vlarem-ii-1995 p-31a3d9a5f8de656e1954d3e2 (context by lk-b3e938dd-5f03-4367-b5a5-b7955d6f06b8)

```text
§2. Tijdens de proefbemaling worden geen uitgravingen onder het natuurlijke grondwaterpeil uitgevoerd.
```

### flemish-vlarem-ii-1995 p-da69295135ab934e4098902b (cited by lk-b3e938dd-5f03-4367-b5a5-b7955d6f06b8)

```text
ART 5.53.6.6.1. (vanaf 2024-10-06)
De bepalingen van dit artikel zijn van toepassing op de activiteiten, vermeld in rubriek 53.8 van de indelingslijst.
Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, wordt voor huishoudelijke doeleinden het grondwatergebruik beperkt tot maximaal 30 m³ per jaar en per gedomicilieerde in de wooneenheden waarvoor de grondwaterwinning gebruikt wordt en tot maximaal 15 m³ per jaar en per geregistreerde in het bevolkingsregister in het kader van gedeeld verblijf voor de betrokken wooneenheden waarvoor de grondwaterwinning gebruikt wordt.
Het is vanaf 1 juli 2025 verboden de vergunningsplichtige grondwaterwinningen, vermeld in rubriek 53.8 van de indelingslijst, aan te leggen als ze geheel of gedeeltelijk in een ruimtelijk kwetsbaar gebied liggen, zoals bepaald in artikel 1.1.2 van de Vlaamse Codex Ruimtelijke Ordening, én niet verenigbaar zijn met de bestemmingsvoorschriften.
Vergunningsplichtige grondwaterwinningen die langer dan tien jaar in exploitatie zijn, met uitzondering van de grondwaterwinningen waarvan de aanleg uitgesloten is van het toepassingsgebied van een boorbedrijf als vermeld in artikel 6, 7°, a), van het VLAREL, worden minimaal één keer om de tien jaar nagekeken en onderhouden door een boorbedrijf als vermeld in artikel 6,7°, a), van het VLAREL dat erkend is volgens de bepalingen van het VLAREL. Bij die controle wordt de staat van de winningsputten, de peilputten en de debietmeters nagekeken op conformiteit met de code van goede praktijk. De conclusies van die controle en alle uitgevoerde en nog uit te voeren aanpassingen en werkzaamheden worden beschreven in een rapport voor de exploitant dat ter inzage van de toezichthouders wordt gehouden.
Voor grondwaterwinningen die voor 1 januari 2020 vergund zijn of waarvan voor 1 januari 2020 akte genomen is, wordt de eerste controle uiterlijk op 31 december 2029 uitgevoerd.
```

### flemish-vlarem-ii-1995 p-3d25c71d28919df1e643aaae (context by lk-b3e938dd-5f03-4367-b5a5-b7955d6f06b8)

```text
ART. 5.54.2. (vanaf 2024-10-06)
```

### flemish-vlarel-2010 p-671b168c3917a74eae75905a (cited by lk-c3a006e8-ae94-428e-9469-85c41e2e846c)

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

### flemish-vlarel-2010 p-bf2368ed913f4ad41ded6ba7 (cited by lk-c3a006e8-ae94-428e-9469-85c41e2e846c)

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

### flemish-vlarel-2010 p-838bfd55a70c736453870119 (cited by lk-c3a006e8-ae94-428e-9469-85c41e2e846c)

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

### flemish-vlarel-2010 p-743f7c4bdc979e7b19b4cbf0 (context by lk-c3a006e8-ae94-428e-9469-85c41e2e846c)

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

### flemish-vlarel-2010 p-703c7f8145ff1a2b35f861e6 (context by lk-c3a006e8-ae94-428e-9469-85c41e2e846c)

```text
ART. 55. (vanaf 2025-01-01 tot 2026-12-31)
```

### flemish-vlarel-2010 p-aed38ff61fc47a975f6c7f93 (cited by lk-c3a006e8-ae94-428e-9469-85c41e2e846c)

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

### flemish-vlarel-2010 p-f18698fe15aea237113d4cd9 (cited by lk-c3a006e8-ae94-428e-9469-85c41e2e846c)

```text
§ 5. De retributie, vermeld in paragraaf 1, is niet van toepassing:
1° op de personen die van rechtswege erkend zijn conform artikel 32;
2° voor de eerste aanvraag tot erkenning als laboratorium als vermeld in artikel 6, 5°, d), met betrekking tot de discipline mest voor het pakket M-M6 als vermeld in bijlage 3, 4°.
```

### flemish-vlarel-2010 p-f90b682ce7bf7f9a7f62bb52 (cited by lk-c3a006e8-ae94-428e-9469-85c41e2e846c)

```text
§ 6. In uitzonderlijke gevallen kan het afdelingshoofd van de bevoegde afdeling of diens plaatsvervanger op basis van een gemotiveerde aanvraag beslissen een persoon geheel of gedeeltelijk vrij te stellen van een verschuldigde retributie, vermeld in paragraaf 2.
```

### flemish-vlarel-2010 p-770f04f32997ca5ffa5d9a73 (context by lk-c3a006e8-ae94-428e-9469-85c41e2e846c)

```text
ART 56/1. (vanaf 2025-03-02)
```

### flemish-vlarel-2010 p-22dbcad7970e3eeb73072530 (cited by lk-c3a006e8-ae94-428e-9469-85c41e2e846c)

```text
ART. 54/2. (vanaf 2013-05-03)
```

### flemish-vlarel-2010 p-895d00158733ce28b7a9a7f1 (cited by lk-c3a006e8-ae94-428e-9469-85c41e2e846c)

```text
§ 1. De retributiebedragen, vermeld in bijlage 18, A, en 18, B, worden jaarlijks aangepast aan de schommelingen van de gezondheidsindex op basis van de volgende formule :
retributiebedrag x het nieuwe indexcijfer / het basisindexcijfer.
Het nieuwe indexcijfer is de gezondheidsindex van de maand oktober van het voorgaande jaar, en het basisindexcijfer is de gezondheidsindex van oktober 2010, namelijk 113,46 met het jaar 2004 als basisjaar. De retributiebedragen worden afgerond op een geheel getal.
```

### flemish-vlarel-2010 p-67247f086065dca14690e3ed (cited by lk-c3a006e8-ae94-428e-9469-85c41e2e846c)

```text
§ 2. De geïndexeerde retributiebedragen worden jaarlijks gepubliceerd op de website van de bevoegde afdeling, uiterlijk vijftien dagen voorafgaand aan het jaar waarvoor de retributiebedragen gelden.
```

### flemish-vlarel-2010 p-3e94edd49a4a8fa500f0f6fc (context by lk-c3a006e8-ae94-428e-9469-85c41e2e846c)

```text
ART. 56. (vanaf 2013-05-03)
```

### flemish-vlarel-2010 p-3dad9bd69c68bfa71ab9d39d (context by lk-c3a006e8-ae94-428e-9469-85c41e2e846c)

```text
ART. 24/2. (vanaf 2013-05-03)
De hierna vermelde bijzondere erkenningsvoorwaarden gelden voor een opleidingscentrum voor het verstrekken van de aanvullende vorming voor bodemsaneringsdeskundigen, vermeld in artikel 6, 4°, g) :
1° de cursussen en de examens organiseren, waarvan het programma minstens beantwoordt aan de voorwaarden, vermeld in bijlage 17, die bij dit besluit is gevoegd;
2° over in de materie onderlegde docenten beschikken die de graad van master of een daarmee gelijkgeschakelde graad bezitten, of die meer dan vijf jaar ervaring hebben in het lesdomein in kwestie;
3° over een opvolgingscommissie beschikken die de organisatie en de programma-inhoud van de cursussen bewaakt.
```

### flemish-vlarel-2010 p-b45c4a293b17f42b460d83d3 (context by lk-f574fa51-cbd1-40d1-b654-136d5223491c)

```text
§ 1. De bevoegde afdeling kan een centraal stooktoestel dat door een erkende technicus gekeurd is vóór de eerste ingebruikname, onderhouden is als vermeld in het besluit inzake het onderhoud en nazicht van centrale stooktoestellen, op ieder moment onderwerpen aan een controle door een keuringsinstelling die aangewezen is door de de bevoegde afdeling.
Een willekeurige selectie van ten minste een statistisch relevant percentage van alle attesten van de onderhoudsbeurten die jaarlijks worden verstrekt, wordt aan een controle onderworpen.
```

### flemish-vlarel-2010 p-91228dfe74eae1f76ecdf5db (cited by lk-f574fa51-cbd1-40d1-b654-136d5223491c)

```text
§ 2. de bevoegde afdeling kan de keuringen, vermeld in artikel 39/1, eerste lid, 2°, of de keuringsverslagen, vermeld in artikel 39/1, eerste lid, 3°, op ieder moment onderwerpen aan een controle door een keuringsinstelling die aangewezen is door de bevoegde afdeling.
Een willekeurige selectie van ten minste een statistisch relevant percentage van alle keuringsverslagen die jaarlijks worden verstrekt, wordt aan een controle onderworpen.
```

### flemish-vlarel-2010 p-1c57a4c977ef2c4e79620047 (context by lk-f574fa51-cbd1-40d1-b654-136d5223491c)

```text
§3. de bevoegde afdeling kan een stookolietank die door een erkende stookolietechnicus gecontroleerd, onderhouden of buiten gebruik gesteld is als vermeld in afdeling 5.17.2, 5.17.3, 6.5.4 en 6.5.5 van titel II van het VLAREM, op ieder moment onderwerpen aan een controle door een keuringsinstelling die aangewezen is door de bevoegde afdeling.
```

### flemish-vlarel-2010 p-642778fa3541c677c557c503 (context by lk-f574fa51-cbd1-40d1-b654-136d5223491c)

```text
ART. 43/2. (vanaf 2024-07-01)
...
```

### flemish-vlarel-2010 p-3caf20b1616d3c6ce8fc069b (cited by lk-f574fa51-cbd1-40d1-b654-136d5223491c)

```text
ART. 58/1. (vanaf 2024-07-01)
```

