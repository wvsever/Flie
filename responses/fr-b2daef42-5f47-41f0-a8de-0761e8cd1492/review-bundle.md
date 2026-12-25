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
  "seconds": 16.2,
  "detail": "run by the remote factory executor at 7af0f307c027db97ebf94c2d997fabf9b4083058"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 10.2,
  "detail": "run by the remote factory executor at 7af0f307c027db97ebf94c2d997fabf9b4083058"
 }
]
```

## lk-bdc07ae4-b505-40bd-8822-f8d62d3c04b2

- inputSha256: `8b30cb92e44d03cca4626394b04ac14d9a135cb35a579543c78e367cd480297b`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995-codex-2026-12-13/p-b0b6ffa160c0c2ee06a933d6 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-60c08c22d6f7ea1d47f31e3d (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-9cc7bd580decffd86f33ddef (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-fd04dca2c0b1e71653676c50 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-4b1ad2f235ecee5f845fb190 (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-1d3508299b3281f11d303abd (context), flemish-vlarem-ii-1995/p-211c61e48fc39e90f116888e (context), flemish-vlarem-ii-1995/p-fa5f1909fafb810eaaf34cf6 (cited), flemish-vlarem-ii-1995/p-447ba3d0307c36d2eeb1000f (context), flemish-vlarem-ii-art-1-1-2-2026-12-11/p-4e3619dafd4acb891319edc3 (context), flemish-vlarem-ii-art-1-1-2-2026-12-11/p-ed299257eba36b99343b7ab7 (cited), flemish-vlarem-ii-art-1-1-2-2026-12-11/p-55b3df298cf7a2ab5c2b3516 (context), flemish-vlarem-ii-1995/p-4a30d9fa6b37e3d2e557c4bb (context), flemish-vlarem-ii-1995/p-48da6d7684e6d9148a1ac489 (cited), flemish-vlarem-ii-1995/p-1d26ed08da7f0a08e7467395 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bdc07ae4-b505-40bd-8822-f8d62d3c04b2","kind":"definition","title":"VLAREM II art. 1.1.2, water definitions (in force; version from 12 December 2026): the public sewer is the public pipes and open ditches for collecting and carrying waste water; a separated sewer is a double system, one for waste water and one for rainwater; an artificial rainwater drain is the ditches, culverts and pipes for carrying off rainwater, soil water, groundwater, dewatering water and, where applicable, treated waste water; ordinary surface water excludes artificial rainwater drains and open ditches of the public sewer","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-60c08c22d6f7ea1d47f31e3d","versionStart":"2026-12-12","quote":"ART. 1.1.2. (vanaf 2026-12-12)"},{"id":"e2","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-4b1ad2f235ecee5f845fb190","versionId":"1533300","versionStart":"2026-12-12","quote":"- \"gewone oppervlaktewateren\": alle oppervlaktewateren met uitzondering van de kunstmatige afvoerwegen voor hemelwater en de openluchtgreppels, behorend tot de openbare riolering;"},{"id":"e3","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-4b1ad2f235ecee5f845fb190","versionId":"1533300","versionStart":"2026-12-12","quote":"- \"openbare riolering\": het geheel van openbare leidingen en openluchtgreppels bestemd voor het opvangen en transporteren van afvalwater;"},{"id":"e4","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-4b1ad2f235ecee5f845fb190","versionId":"1533300","versionStart":"2026-12-12","quote":"- \"gescheiden riolering\": een dubbel stelsel van leidingen of openluchtgreppels waarvan het ene stelsel bestemd is voor het opvangen en transporteren van afvalwater en het andere stelsel bestemd is voor de afvoer van hemelwater;"},{"id":"e5","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-4b1ad2f235ecee5f845fb190","versionId":"1533300","versionStart":"2026-12-12","quote":"- \"kunstmatige afvoerweg voor hemelwater\": de greppels, grachten, duikers en leidingen bestemd voor het afvoeren van hemelwater, bodemwater, grondwater, bemalingswater en desgevallend ook afvalwater, behandeld conform de van toepassing zijnde wetgeving;"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fa5f1909fafb810eaaf34cf6","versionStart":"2026-11-03","versionEnd":"2026-12-10","quote":"- \"gewone oppervlaktewateren\": alle oppervlaktewateren met uitzondering van de kunstmatige afvoerwegen voor hemelwater en de openluchtgreppels, behorend tot de openbare riolering;"},{"id":"e7","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-11","passageId":"p-ed299257eba36b99343b7ab7","versionId":"1553446","versionStart":"2026-12-11","versionEnd":"2026-12-11","quote":"- \"gewone oppervlaktewateren\": alle oppervlaktewateren met uitzondering van de kunstmatige afvoerwegen voor hemelwater en de openluchtgreppels, behorend tot de openbare riolering;"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fa5f1909fafb810eaaf34cf6","versionStart":"2026-11-03","versionEnd":"2026-12-10","quote":"- \"openbare riolering\": het geheel van openbare leidingen en openluchtgreppels bestemd voor het opvangen en transporteren van afvalwater;"},{"id":"e9","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-11","passageId":"p-ed299257eba36b99343b7ab7","versionId":"1553446","versionStart":"2026-12-11","versionEnd":"2026-12-11","quote":"- \"openbare riolering\": het geheel van openbare leidingen en openluchtgreppels bestemd voor het opvangen en transporteren van afvalwater;"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fa5f1909fafb810eaaf34cf6","versionStart":"2026-11-03","versionEnd":"2026-12-10","quote":"- \"gescheiden riolering\": een dubbel stelsel van leidingen of openluchtgreppels waarvan het ene stelsel bestemd is voor het opvangen en transporteren van afvalwater en het andere stelsel bestemd is voor de afvoer van hemelwater;"},{"id":"e11","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-11","passageId":"p-ed299257eba36b99343b7ab7","versionId":"1553446","versionStart":"2026-12-11","versionEnd":"2026-12-11","quote":"- \"gescheiden riolering\": een dubbel stelsel van leidingen of openluchtgreppels waarvan het ene stelsel bestemd is voor het opvangen en transporteren van afvalwater en het andere stelsel bestemd is voor de afvoer van hemelwater;"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fa5f1909fafb810eaaf34cf6","versionStart":"2026-11-03","versionEnd":"2026-12-10","quote":"- \"kunstmatige afvoerweg voor hemelwater\": de greppels, grachten, duikers en leidingen bestemd voor het afvoeren van hemelwater, bodemwater, grondwater, bemalingswater en desgevallend ook afvalwater, behandeld conform de van toepassing zijnde wetgeving;"},{"id":"e13","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-11","passageId":"p-ed299257eba36b99343b7ab7","versionId":"1553446","versionStart":"2026-12-11","versionEnd":"2026-12-11","quote":"- \"kunstmatige afvoerweg voor hemelwater\": de greppels, grachten, duikers en leidingen bestemd voor het afvoeren van hemelwater, bodemwater, grondwater, bemalingswater en desgevallend ook afvalwater, behandeld conform de van toepassing zijnde wetgeving;"},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-48da6d7684e6d9148a1ac489","versionStart":"2026-11-03","versionEnd":"2026-12-10","quote":"ART. 1.1.2. (vanaf 2026-11-03 tot 2026-12-10)"}],"actor":{"text":"Anyone choosing a discharge route for site water (for example dewatering water) under VLAREM II.","evidenceIds":["e5"]},"action":{"text":"Distinguishes the public sewer (pipes and open ditches for waste water), the separated sewer (separate systems for waste water and rainwater), the artificial rainwater drain (ditches, culverts and pipes for rainwater, soil water, groundwater, dewatering water and, where applicable, treated waste water) and ordinary surface water (all surface water except artificial rainwater drains and open ditches of the public sewer).","evidenceIds":["e2","e3","e4","e5"]},"timing":[{"text":"The current version of art. 1.1.2 starts on 12 December 2026; the four definitions read the same in the versions from 3 November to 10 December 2026 and of 11 December 2026.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14"]}],"limitations":["Archived Codex Vlaanderen texts of VLAREM II art. 1.1.2. The version from 12 December 2026 (flemish-vlarem-ii-art-1-1-2-2026-12-12) is quoted as current; it has no end date in the archive. The whole article was compared in its versions from 3 November to 10 December 2026, of 11 December 2026 and from 12 December 2026: from 11 December only the air-quality definitions (deel 2) differ (art. 1 of the decree of 1 October 2026 on air quality), and from 12 December only the definitions on fugitive VOC emissions (art. 2, 4° to 14°, of the decree of 12 September 2025) and the spelling of one word in the definition 'locatie'. The definitions stated here, the other definitions of art. 1.1.2 they use and the articles and laws they name are written the same in all three versions. Later amendments and the authentic text in the Belgian Official Gazette were not checked.","The start date of this wording is not known from the archive: the oldest archived consolidated version of art. 1.1.2 starts on 3 November 2026 and already contains them, and the decree that produced that version (art. 2 of the Flemish Government decree of 1 October 2026 on industrial emissions) does not touch them, so they are older than 3 November 2026.","Definitions only; which route a given site may use and the limits per route are set elsewhere: art. 5.53.6.1.3 (lk-a1f28b26-9ed2-44e4-aa0c-e5e4a9fad2fd), art. 4.2.1.3 (lk-08ae4a2a-71f4-408e-ab23-19e8bc70fd9c, lk-5c6717c2-2d8b-43bd-b718-02fd799f6f03 and lk-5810ea80-dd8b-4706-9f5c-aefabad0bcca) and art. 6.2.2.1.2.","The waste water that an artificial rainwater drain may carry is waste water 'treated in accordance with the applicable legislation'; the definition does not say which treatment is required.","LR7 improvement 2026-12-24: moved the evidence to the version of art. 1.1.2 from 12 December 2026 after comparing the three versions (the four definitions are unchanged), removed the statement that no later version was archived, stated that the start date of the wording is unknown, and replaced the reference to a split record by its three successors.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"UNKNOWN","note":"The oldest archived version (from 3 November 2026) already contains the wording; the decree that introduced it is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived version from 12 December 2026 has no end date."},"verifiedOn":"2026-12-24"}}
```

## lk-beb49ef9-9d52-4c4c-9ed2-9834f02e29ec

- inputSha256: `289bcd57b50d0376e1ec219dae6dc61a1f14cb6c3c678ad747d4cf5ebfa9aa01`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-f389c90800b415a2062c326b (cited), flemish-vlarem-ii-1995/p-17ee8dc7a007885350b9db94 (cited), flemish-vlarem-ii-1995/p-4ece3137865d15b43b3ee835 (context), flemish-vlarem-ii-1995/p-a5c1dd727db59d640acc8adb (context), flemish-vlarem-ii-1995/p-b450be85c9d09d3ac9634d51 (context), flemish-vlarem-ii-1995/p-e5105981344cd985ee9aa7db (cited), flemish-vlarem-ii-1995/p-add271578a63200e28dfba34 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-beb49ef9-9d52-4c4c-9ed2-9834f02e29ec","kind":"obligation","title":"VLAREM archived groundwater level monitoring for large groundwater abstractions","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-17ee8dc7a007885350b9db94","versionStart":"2019-10-01","quote":"§ 1. Het grondwaterpeil in de meest cen­traal gelegen productieput en in de peilputten wordt minimaal maande­lijks gemeten."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-17ee8dc7a007885350b9db94","versionStart":"2019-10-01","quote":"Eénmaal per jaar na het stilleggen van een grondwaterwinning gedurende ten minste 24 uur tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, wordt het grondwaterpeil in de productieputten en de peil­putten gemeten."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-17ee8dc7a007885350b9db94","versionStart":"2019-10-01","quote":"In afwijking van het eerste lid, is het stilleggen van de grondwaterwinning gedurende ten minste 24 uur niet vereist als het grondwaterpeil in de meest centraal gelegen productieput en in elke peilfilter in de watervoerende laag waaruit grondwater gewonnen wordt, minstens 6-uurlijks gemeten wordt met een automatisch peilregistratiesysteem."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f389c90800b415a2062c326b","versionStart":"2019-10-01","quote":"ART. 5.53.4.6. (vanaf 2019-10-01)"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e5105981344cd985ee9aa7db","versionStart":"2025-04-08","quote":"§ 1. Deze afdeling is alleen van toepassing op activiteiten die in de eerste klasse ingedeeld zijn van rubriek 53.5.2°, c), 53.6, 53.7, 53.8 en 53.12."}],"actor":{"text":"Operator of a groundwater abstraction to which section 5.53.4 applies: since 8 April 2025 only activities classified in the first class of rubrics 53.5, 2°, c), 53.6, 53.7, 53.8 and 53.12 (the section heading in the table of contents still speaks of a permitted volume above 30,000 m3 a year).","evidenceIds":["e5","e4"]},"action":{"text":"Measure the groundwater level in the most central production well and the monitoring wells at least monthly, and once a year after stopping abstraction for at least 24 hours.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"The 24-hour stop is not required with automatic level recording at least every 6 hours in the central well and every monitoring filter.","evidenceIds":["e3"]},{"text":"The annual stop duration can differ if the permit says otherwise.","evidenceIds":["e2"]}],"timing":[{"text":"At least monthly; once a year after a stop of at least 24 hours.","evidenceIds":["e1","e2"]}],"quantities":[{"text":"Automatic recording at least every 6 hours.","evidenceIds":["e3"]}],"limitations":["Scope: art. 5.53.4.1 § 1 (version from 8 April 2025, quoted as e5) limits section 5.53.4 to first-class activities of rubrics 53.5, 2°, c), 53.6, 53.7, 53.8 and 53.12; the older section heading ('vergunde volume meer dan 30.000 kubieke meter per jaar', table-of-contents passage p-8865362775946ceefe7fda60) no longer describes the scope on its own. Construction dewatering of subrubric 53.2 is not in that list and has its own rules in subsection 5.53.6.1.","The register duty in paragraph 2 (passage p-4ece3137865d15b43b3ee835, outside this batch) is not cited.","Archived VLAREM II consolidation only (source SHA-256 1acee144…); the passage carries the marker 'vanaf 2019-10-01' but no verified end date, and VLAREM II has been amended many times since. Verify the current consolidated text, authentic publication in the Belgisch Staatsblad, the classification rubric and any permit-specific conditions before use.","Research proposition only; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."]}
```

## lk-c13acc08-3737-4e12-88ab-5babd6f4b188

- inputSha256: `a1cb9c0f473aa92c969cdc689f731190679bcb97bfd3ebae89de9249c7ce29b6`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-070110455d009df6ac93da7e (context), flemish-vlarem-ii-1995/p-a4f719620cb1b8ebb3676a11 (cited), flemish-vlarem-ii-1995/p-b98214dd7a96cf00315ddee4 (context), flemish-vlarem-ii-1995/p-e3b915f8b49a954309af79ea (context), flemish-vlarem-ii-1995/p-3891b22d79b716bd4e93370d (cited), flemish-vlarem-ii-1995/p-06e50ffb12389ad913b211ba (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c13acc08-3737-4e12-88ab-5babd6f4b188","kind":"obligation","title":"VLAREM II art. 6.9.1.1, first paragraph, second sentence (chapter 6.9, non-classified groundwater extractions and borings, version from 6 October 2024): from 1 January 2015 carrying out a boring, constructing or changing the well construction of a groundwater extraction or the construction in a borehole, and taking a groundwater extraction or boring out of service may only be done by a drilling company recognised under VLAREL for the discipline of its art. 6, 7°, a), unless the activity is excluded from that discipline's scope","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f719620cb1b8ebb3676a11","versionStart":"2024-10-06","quote":"ART. 6.9.1.1. (vanaf 2024-10-06)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f719620cb1b8ebb3676a11","versionStart":"2024-10-06","quote":"Het uitvoeren van een boring, aanleggen of wijzigen van de putconstructie van een grondwaterwinning of de constructie in een boorgat, en buiten dienst stellen van een grondwaterwinning of boring mag vanaf 1 januari 2015 alleen gebeuren door een boorbedrijf, erkend volgens het VLAREL, voor de desbetreffende discipline, vermeld in artikel 6, 7°, a) van het voormelde besluit, als die activiteit niet uitgesloten is van het toepassingsgebied van een boorbedrijf, vermeld in artikel 6, 7°, a), van het voormelde besluit."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3891b22d79b716bd4e93370d","versionStart":"2010-03-05","quote":"Dit hoofdstuk is van toepassing op niet ingedeelde lozingen in grondwater, winning van grondwater en boringen."}],"actor":{"text":"Whoever has a boring carried out, a well or borehole construction built or changed, or a groundwater extraction or boring taken out of service, for a non-classified groundwater extraction or boring (chapter 6.9); the work itself may only be done by a drilling company recognised under VLAREL. The sentence does not name who must ensure this.","evidenceIds":["e2","e3"]},"action":{"text":"Has these works carried out only by a drilling company recognised under VLAREL for the relevant discipline of VLAREL art. 6, 7°, a).","evidenceIds":["e2"]},"conditions":[{"text":"Applies within chapter 6.9 of VLAREM II, which covers non-classified discharges into groundwater, groundwater extraction and borings (art. 6.9.0.1).","evidenceIds":["e3"]}],"exceptions":[{"text":"Does not apply to an activity that is excluded from the scope of a drilling company under VLAREL art. 6, 7°, a).","evidenceIds":["e2"]}],"timing":[{"text":"From 1 January 2015; article version from 6 October 2024.","evidenceIds":["e1","e2"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995): art. 6.9.1.1 in its version from 6 October 2024 and art. 6.9.0.1 in its version from 5 March 2010, both without end date; the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 lists the same open-ended versions with the same wording of art. 6.9.1.1. The authentic Belgian Official Gazette text was not checked.","VLAREL art. 6, 7°, a) (the drilling-company discipline and the activities excluded from it) was not read for this record; which activities are excluded stays unknown here. The code of good practice of the same paragraph is in lk-1eae5233-c357-4937-8091-eec7f4db8996 and the prior notice of the supervisor in lk-58cb5d44-4bb7-4ade-bb1b-2645a3ea62a8.","LR5 improvement 2026-12-25: split from the compound record lk-44ed7feb-9d40-4cf0-a1e5-3770b168e89f; this record states the second sentence of art. 6.9.1.1, first paragraph (recognised drilling company from 1 January 2015, with its exclusion). Quotations re-checked against the archived text.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-44ed7feb-9d40-4cf0-a1e5-3770b168e89f","evidenceIds":["e2"],"note":"Atomic successor: art. 6.9.1.1, first paragraph, second sentence (recognised drilling company)."}]}
```

## lk-c2ca2bb2-b687-4122-ac3b-0499a7c49b0e

- inputSha256: `896e6ea78adb9f7f95c099a6d94ea3fbc671c14f25c30c752c3d0ec2e020b300`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-00d2dad59d42dfd1eafaa7dc (context), flemish-vlarem-ii-1995/p-c2ca2bb2b687b1228c3b0499 (cited), flemish-vlarem-ii-1995/p-878ac20ba193d46bbf327089 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c2ca2bb2-b687-4122-ac3b-0499a7c49b0e","kind":"obligation","title":"Separate sewer system on public sewer installation or renewal","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c2ca2bb2b687b1228c3b0499","versionStart":"2008-08-01","quote":"Bij aanleg en heraanleg van een openbare riolering, ongeacht het gebied, moet een gescheiden stelsel worden aangelegd, tenzij anders bepaald in het uitvoeringsplan."}],"actor":{"text":"Party responsible for installation or renewal of a public sewer","evidenceIds":["e1"]},"action":{"text":"Install a separate sewer system regardless of area.","evidenceIds":["e1"]},"conditions":[{"text":"Public sewer installation or renewal.","evidenceIds":["e1"]}],"exceptions":[{"text":"Implementation plan may provide otherwise.","evidenceIds":["e1"]}],"limitations":["Draft reading of the archived plain-text VLAREM II version; article scope, current consolidated and authentic publication, permit conditions, amendments, referenced annexes and transitional rules require verification. The role may be implicit in the passage; confirm the responsible actor. Empty arrays are not findings of absence. No executable rule."]}
```

## lk-c47525bf-329a-4925-ab9c-4a8bdcc775ca

- inputSha256: `227c7d9e39130e257c8fb8766a351c8c1c393b553eb452e8b2391fe8024fadce`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-0c16efa622a21cc35d4efaa5 (context), flemish-vlarem-ii-1995/p-e81a5ebb6b77c37ef6410193 (cited), flemish-vlarem-ii-1995/p-3d162f367b04abe444413af8 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c47525bf-329a-4925-ab9c-4a8bdcc775ca","kind":"threshold","title":"VLAREM II annex 1, rubric 53.1 (version from 3 November 2026 to 25 September 2027): building and operating a groundwater extraction for test dewatering of less than one month, or for test pumping for other groundwater extractions of less than three months, including returning the water to the same aquifer and useful use of up to 5,000 m³, is class 3 (notification); the flows in rubric 53 are the total capacity of all extractions of one environmental-technical unit","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e81a5ebb6b77c37ef6410193","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"53.1. | aanleg en exploitatie van een grondwaterwinning, met inbegrip van het weer in de ondergrond brengen van grondwater in dezelfde watervoerende laag en het nuttige gebruik tot maximaal 5000 m³ grondwater, voor de uitvoering van:"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e81a5ebb6b77c37ef6410193","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"| 1° proefbemalingen gedurende minder dan één maand; | 3"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e81a5ebb6b77c37ef6410193","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"| 2° proefpompingen voor andere grondwaterwinningen dan bemalingen gedurende minder dan drie maanden. | 3"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e81a5ebb6b77c37ef6410193","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"(De hierna vermelde debieten betreffen de totale capaciteit van alle grondwaterwinningen die samen met andere inrichtingen als een geheel moet worden beschouwd overeenkomstig de definitie van milieutechnische eenheid, vermeld in artikel 1.1.2 van van dit besluit.)"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e81a5ebb6b77c37ef6410193","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"Uitzondering: De hierna vermelde inrichtingen die buiten beschermingszone type III liggen zijn niet ingedeeld:"}],"actor":{"text":"The operator of a test dewatering or test pumping (on a building site, typically the contractor or the dewatering company acting for the client).","evidenceIds":["e1"]},"action":{"text":"Must notify a test dewatering shorter than one month or a test pumping for another extraction shorter than three months as a class 3 activity under subrubric 53.1.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The subrubric includes returning the groundwater to the same aquifer and useful use of at most 5,000 m³ of groundwater.","evidenceIds":["e1"]},{"text":"Flows mentioned in rubric 53 are the total capacity of all groundwater extractions that, with other installations, form one environmental-technical unit (art. 1.1.2).","evidenceIds":["e4"]}],"exceptions":[{"text":"Rubric 53 itself lists installations outside protection zone type III that are not classified (such as hand-pumped extractions and small dewaterings within set volumes); whether one of them covers a given test dewatering or test pumping was not determined.","evidenceIds":["e5"]}],"timing":[{"text":"Test dewatering: less than one month; test pumping for other extractions than dewatering: less than three months.","evidenceIds":["e2","e3"]}],"quantities":[{"text":"Useful use up to 5,000 m³ of groundwater is included.","evidenceIds":["e1"]}],"limitations":["Source: plain-text Codex Vlaanderen consolidation of VLAREM II archived with SHA-256 1acee144…dedbe744c. The classification list (annex 1, formerly VLAREM I) is embedded in this text and its rows are mechanically labelled 'Art. 5.59.1.2 §3' by the extraction; the label is wrong and the passage is annex 1 text, not art. 5.59.1.2.","Rubrics 46 to 56.2 are shown in the annex 1 version headed 'Rubriek 46 tot 56.2. (vanaf 2026-11-03 tot 2027-09-25)'. Codex lists a later version from 26 September 2027 whose text is not archived, so the thresholds may change from that date. Whether the archived version is in force on 9 December 2026 was not verified against the Belgian Official Gazette.","Only the description and the class (1, 2 or 3; class 3 is a notification, classes 1 and 2 need an environmental permit) are read from each row; the further columns (codes such as W, T, N, M, A, B, O) were not interpreted.","Not established here: which subrubric applies to a test dewatering lasting a month or longer (probably 53.2 for works, see lk-5875fe4f-d972-44ae-8b6a-f33198eb3a8d), and the sectoral conditions for pumping tests (arts. 5.53.6.5.x, see research result P1-090). Drilling the wells is reserved to a VLAREL-recognised drilling company whose discipline 1 covers dewatering including test dewatering of rubric 53.1, 1° (lk-3adfe32a-6449-4417-ba2a-5e9aa7129e7b).","Whether a given site activity is classified, in which class, and who is the operator (contractor, specialised subcontractor or client) depends on the facts and on the permit or notification; Flie must not decide classification.","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-c7305b85-b891-4177-aae5-3b60c9e62d0e

- inputSha256: `8595d899d544a0d1a98fc39dc90dab32d6f4e047b53b116392ed1463566e2c08`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-6c38d5718d72e9ec632f8207 (context), flemish-vlarem-ii-1995/p-c7305b85b89161777ae53b60 (cited), flemish-vlarem-ii-1995/p-bf639296fe836e07187147e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c7305b85-b891-4177-aae5-3b60c9e62d0e","kind":"obligation","title":"Archived contained-use definitive classification verification","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c7305b85b89161777ae53b60","versionStart":"2006-08-01","quote":"7° De definitieve indeling van het ingeperkt gebruik moet worden bevestigd door middel van een toetsing van de afgerond analyse, bedoeld in artikel 5.51.3.1."}],"actor":{"text":"Party determining contained-use classification","evidenceIds":["e1"]},"action":{"text":"Confirm definitive classification by verifying completed analysis under article 5.51.3.1.","evidenceIds":["e1"]},"limitations":["Draft archived reading only; verify original, applicable version, sector scope, references, amendments, permits and effective dates. Actor may be implicit. Empty arrays do not establish absence. No executable rule.","Technical annex passage with inherited article label; exact annex and scope require original-source verification."]}
```

## lk-ca022fc5-1bd7-45aa-a53b-02b3a7c49b24

- inputSha256: `1d242bf4e4bf5ee5a22d5a56939dc4460a7b5cf3f70d772b9ddda30f165d6a3c`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-2004d9b3c754b0decca56af1 (context), flemish-vlarem-ii-1995/p-ca022fc51bd765aac53b02b3 (cited), flemish-vlarem-ii-1995/p-3367e0e06712d3d70eb3fd35 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ca022fc5-1bd7-45aa-a53b-02b3a7c49b24","kind":"threshold","title":"Fuel tank slope and manhole requirements","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ca022fc51bd765aac53b02b3","versionStart":"2009-03-01","quote":"De houder moet afhellen onder een helling van minstens 1cm/m in de richting van het mangat of de vul- of peilopening. Van zodra de waterinhoud van de houder gelijk is aan of groter is dan 3.000 liter moet een mangat aanwezig zijn met een opening waarvan de ingeschreven cirkel een diameter van ten minste 0,50 m heeft."}],"actor":{"text":"Party installing a tank within the scope of article 6.5.3.5","evidenceIds":["e1"]},"action":{"text":"Slope the tank towards the manhole or fill/level opening and provide a manhole when the water-capacity threshold is reached.","evidenceIds":["e1"]},"quantities":[{"text":"Slope at least 1 cm/m; for water capacity at least 3,000 litres, manhole inscribed circle diameter at least 0.50 m.","evidenceIds":["e1"]}],"limitations":["Draft reading of the archived plain-text VLAREM II version; article scope, current consolidated and authentic publication, permit conditions, amendments, referenced annexes and transitional rules require verification. The role may be implicit in the passage; confirm the responsible actor. Empty arrays are not findings of absence. No executable rule."]}
```

## lk-cdf3b74b-d27d-4ae5-aea7-2c8fb1bb8434

- inputSha256: `b1eff46bce4f384f74554ccbaa5041da1ad4753e5fe367833387edbf41c4f0c6`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-d39c921b1966fad187a5c447 (context), flemish-vlarem-ii-1995/p-284b0a5087c1acc8ee9a0d63 (cited), flemish-vlarem-ii-1995/p-052c41a519fa0dac1bcb47a5 (context), flemish-vlarem-ii-1995/p-4159ba1181a172f86de7bf39 (context), flemish-vlarem-ii-1995/p-1c2759759b4315dd5594c710 (cited), flemish-vlarem-ii-1995/p-2cafc00278df0126aa3c5101 (context), flemish-vlarem-ii-1995/p-fb9904cf6cac8210dfd71c00 (cited), flemish-vlarem-ii-1995/p-086976b085a6314103af797c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-cdf3b74b-d27d-4ae5-aea7-2c8fb1bb8434","kind":"threshold","title":"VLAREM II art. 5.53.6.1.3 § 2, fifth to eighth subparagraphs (construction dewatering): unless the permit states otherwise and if the water meets the quality requirements, at least part of the dewatering water of an excavation active for more than 30 days is returned underground where an infiltration facility can be placed on public domain or site land reachable with a pipe of at most 200 m from the pump (500 m for class 1 excavations active more than six months), and at least 75% of the extracted flow is returned for parts of an installation active more than 30 days lowering the groundwater more than 6 m below ground level; not for activities permitted or acknowledged before 1 July 2025 and started by 31 December 2026","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-284b0a5087c1acc8ee9a0d63","versionStart":"2025-04-08","quote":"De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.2 van de indelingslijst."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1c2759759b4315dd5594c710","versionStart":"2025-04-08","quote":"ART 5.53.6.1.3. (vanaf 2025-04-08)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fb9904cf6cac8210dfd71c00","versionStart":"2025-04-08","quote":"Tenzij het anders vermeld is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, wordt, als het bemalingswater voldoet aan de kwaliteitsvereisten, vermeld in het tweede en derde lid, minstens een gedeelte van het bemalingswater, afkomstig van bemalingen die gekoppeld zijn aan een bouwput die langer actief zijn dan dertig dagen, weer in de ondergrond gebracht als er een infiltratievoorziening aangebracht kan worden, op openbaar domein of op terreinen van de werf, die bereikt kan worden via openbaar domein of via terrein van de werf met een leiding van maximaal 200 meter vanaf de locatie waar de bemalingspomp staat."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fb9904cf6cac8210dfd71c00","versionStart":"2025-04-08","quote":"Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, wordt de afstand, vermeld in het vijfde lid, verhoogd tot 500 meter voor bemalingen die gekoppeld zijn aan een bouwput die in klasse 1 ingedeeld zijn en die langer dan zes maanden actief zijn."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fb9904cf6cac8210dfd71c00","versionStart":"2025-04-08","quote":"Tenzij het anders bepaald is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, wordt, als het bemalingswater voldoet aan de kwaliteitsvereisten, vermeld in het tweede en derde lid, bij de delen van de bemalingsinstallatie voor een bouwput die langer actief is dan dertig dagen waarbij de maximale verlaging van het grondwaterpeil meer dan zes meter onder het maaiveld bedraagt, het bemalingswater voor minimaal 75% van het onttrokken debiet weer in de ondergrond gebracht."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fb9904cf6cac8210dfd71c00","versionStart":"2025-04-08","quote":"Het vijfde, zesde en zevende lid zijn niet van toepassing op activiteiten die voor 1 juli 2025 vergund zijn of waarvan akte genomen is, en die uiterlijk zijn opgestart op 31 december 2026."}],"actor":{"text":"Operator of a construction dewatering (subrubric 53.2) linked to an excavation.","evidenceIds":["e1","e3"]},"action":{"text":"Returns at least part of the dewatering water underground, or at least 75% of the extracted flow for deep lowering, when the conditions are met.","evidenceIds":["e3","e5"]},"conditions":[{"text":"The dewatering water meets the quality requirements of the second and third subparagraphs.","evidenceIds":["e3","e5"]},{"text":"Partial return: excavation active more than 30 days and an infiltration facility can be placed on public domain or on site land, reachable via public domain or site land with a pipe of at most 200 m from the pump.","evidenceIds":["e3"]},{"text":"75% return: parts of the installation for an excavation active more than 30 days with maximum lowering more than six metres below ground level.","evidenceIds":["e5"]}],"exceptions":[{"text":"The environmental permit may provide otherwise.","evidenceIds":["e3","e4","e5"]},{"text":"Not applicable to activities permitted or acknowledged before 1 July 2025 that started by 31 December 2026.","evidenceIds":["e6"]}],"timing":[{"text":"Article version from 8 April 2025.","evidenceIds":["e2"]}],"quantities":[{"text":"Distance 200 m, raised to 500 m for dewatering linked to a class 1 excavation active more than six months; 30 days; 6 m; at least 75% of the extracted flow.","evidenceIds":["e3","e4","e5"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); art. 5.53.6.1.3 is shown in its version 'vanaf 2025-04-08'. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Subsection 5.53.6.1 applies to activities of subrubric 53.2 of the classification list (art. 5.53.6.1.1); the text of rubric 53.2 (understood as dewatering for construction works) is in VLAREM I and was not checked, nor were the permit or notification conditions that may override these rules.","'Class 1' refers to the classification of the dewatering in VLAREM I, not checked here. Distances and durations are inputs a planner could show; Flie must not decide on its own whether infiltration is technically possible.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-d0738024-aea3-4d32-a4d4-e5b0c9e62d14

- inputSha256: `6474f5f4630d87af98190a8b285ea8ee301039a167255719fd49fb0e60e57834`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-df5211b697bf0147f795cc1b (context), flemish-vlarem-ii-1995/p-d0738024aea3cd3244d4e5b0 (cited), flemish-vlarem-ii-1995/p-1f30ead0ad14996071444017 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d0738024-aea3-4d32-a4d4-e5b0c9e62d14","kind":"prohibition","title":"Archived sector-specific prohibited substances","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d0738024aea3cd3244d4e5b0","versionStart":"2009-03-01","quote":"§ 3. Onderstaande stoffen mogen niet gebruikt worden :"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d0738024aea3cd3244d4e5b0","versionStart":"2009-03-01","quote":"1° kankerverwekkende azo-kleurstoffen en azo-kleurstoffen die onder reductieve omstandigheden kankerverwekkende aromatische amines afsplitsen."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d0738024aea3cd3244d4e5b0","versionStart":"2009-03-01","quote":"2° pentachloorfenol (PCP) houdende kleurstoffen"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d0738024aea3cd3244d4e5b0","versionStart":"2009-03-01","quote":"3° Cr VI voor oxidatie van zwavel en kuipkleurstoffen."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d0738024aea3cd3244d4e5b0","versionStart":"2009-03-01","quote":"4° arseen, pentachloorfenol en organotinverbindingen voor rotwerende, motwerende en antimijtbehandelingen."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d0738024aea3cd3244d4e5b0","versionStart":"2009-03-01","quote":"5° ethyleendiaminetetraazijnzuur (EDTA) en diethyleentriaminepentaazijnzuur (DTPA) voor het ontharden van proceswater."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d0738024aea3cd3244d4e5b0","versionStart":"2009-03-01","quote":"6° distearyldimethylammoniumchloride (DSDMAC), di(geharde talk)dimethylammoniumchloride (DHTDMAC) en bis (gehydrogeneerde talkalkyl) dimethylammoniumchloride (DTDMAC)."}],"actor":{"text":"Operator within article 5.41.1.5 scope","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"action":{"text":"Do not use the enumerated substances or substance groups for the purposes specified in §3.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"limitations":["Draft archived reading only; verify original, applicable version, sector scope, references, amendments, permits and effective dates. Actor may be implicit. Empty arrays do not establish absence. No executable rule."]}
```

## lk-d15624e2-ede4-4f25-a8f7-4c11c9e62d17

- inputSha256: `fceeb4a0af50605cecc7a7e90b5094a7e6037c4ee8dbdbdad41081738a447552`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-abe1c419dcdd3e2b1f23129a (context), flemish-vlarem-ii-1995/p-d15624e2ede4cf25c8f74c11 (cited), flemish-vlarem-ii-1995/p-84a2a056303b4e3e08c6dade (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d15624e2-ede4-4f25-a8f7-4c11c9e62d17","kind":"prohibition","title":"Archived pig farm location prohibitions","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d15624e2ede4cf25c8f74c11","versionStart":"2010-03-05","quote":"Het is verboden varkenshouderijen te exploiteren, indien zij gelegen zijn :"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d15624e2ede4cf25c8f74c11","versionStart":"2010-03-05","quote":"1° geheel of gedeeltelijk in een waterwingebied en/of een beschermingszone type I, II of III;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d15624e2ede4cf25c8f74c11","versionStart":"2010-03-05","quote":"2° geheel of gedeeltelijk in een gebied ander dan agrarische gebieden."}],"actor":{"text":"Pig farm operator","evidenceIds":["e1","e2","e3"]},"action":{"text":"Do not operate where located wholly or partly in a water extraction area or protection zone type I, II or III, or wholly or partly outside agricultural areas.","evidenceIds":["e1","e2","e3"]},"limitations":["Draft archived reading only; verify original, applicable version, sector scope, references, amendments, permits and effective dates. Actor may be implicit. Empty arrays do not establish absence. No executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995-codex-2026-12-13 p-b0b6ffa160c0c2ee06a933d6 (context by lk-bdc07ae4-b505-40bd-8822-f8d62d3c04b2)

```text
§3. In de inrichting is voldoende absorptiema­te­riaal aanwe­zig. Ver­ont­reinigd absorp­tiema­teriaal wordt afge­voerd naar een daartoe ge­schikte inrich­ting.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-60c08c22d6f7ea1d47f31e3d (cited by lk-bdc07ae4-b505-40bd-8822-f8d62d3c04b2)

```text
ART. 1.1.2. (vanaf 2026-12-12)
Tenzij het in dit besluit andersluidend is bepaald, zijn de definities, vermeld in artikel 2 van het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning, ook van toepassing in dit besluit.
Voor de toepassing van dit besluit gelden bijkomend de hierna opgenomen definities. Deze zijn thematisch gerangschikt in functie van de betrokken tekstonderdelen, maar zijn - behoudens afwijkende bepaling - eveneens van toepassing op dezelfde termen en begrippen in andere tekstonderdelen.
DEFINITIES ALGEMEEN
- decreet van 25 april 2014 : het decreet van 25 april 2014 betreffende de omgevingsvergunning.
- "verontreinigingsfactoren": vaste stoffen, vloeistoffen, gassen, micro-organismen, energievormen zoals warmte, stralingen, licht, geluid en andere trillingen;
- "immissie": de wijziging van de aanwezigheid van verontreinigingsfactoren in atmosfeer, bodem of water rond één of meer bronnen van verontreiniging ten gevolge van emissie uit deze bron of bronnen;
- "waterwingebied" en "beschermingszone type I, II en III": het als dusdanig in toepassing van het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer afgebakende gebied, respectievelijk zone;
- "bijlage 2B": lijst 2B van bijlage 2 bij Titel I van het VLAREM
- "bijlage 2C": lijst 2C van bijlage 2 bij Titel I van het VLAREM
- "code van goede praktijk": geschreven en publiek toegankelijke regels met betrekking tot de bouw, het transport, het plaatsen, het uitbaten, het onderhouden en het eventueel ontmantelen van een inrichting of een onderdeel ervan, met inbegrip van de toepasselijke productnormen en de bij de betrokken beroepscategorieën algemeen aanvaarde regels van goed vakmanschap.
Worden in elk geval beschouwd als code van goede praktijk:
a. de toepasselijke bepalingen in de Belgische wetten, decreten en besluiten,
b. de Belgische normen,
c. de normen uitgegeven door het Comité Européen de Normalisation (C.E.N.),
d. de normen uitgegeven door de Vlaamse Instelling voor Technologisch Onderzoek (VITO),
e. de normen uitgegeven door de International Organisation for Standardisation (I.S.O.),
f. de regels uitgegeven door de erkende controle-instellingen of de milieudeskundigen, erkend in de toepasselijke disciplines,
g. de regels uitgegeven door de constructeurs of verdelers van installaties of onderdelen ervan;
in geval van onderlinge tegenstrijdigheden is bovenvermelde volgorde bepalend;
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-9cc7bd580decffd86f33ddef (context by lk-bdc07ae4-b505-40bd-8822-f8d62d3c04b2)

```text
- "Milieutechnische eenheid": verschillende ingedeelde inrichtingen, met inbegrip van hun exploitatieterrein en de overige onroerende goederen waarmee zij verbonden zijn, die als een geheel moeten worden beschouwd met het oog op het beoordelen van het nadeel dat zij kunnen berokkenen aan mens of milieu.
Een gegeven dat kan wijzen op de aanwezigheid van een milieutechnische eenheid is de onderlinge geografische, materiële of operationele samenhang van inrichtingen, die gepaard gaat met een relatieve afscheiding van het geheel van deze inrichtingen ten opzichte van andere inrichtingen.
Het feit dat verschillende inrichtingen een verschillend eigendomsstatuut hebben, belet niet dat zij een milieutechnische eenheid kunnen vormen.
- "bestaande ingedeelde inrichting": tenzij anders in de bepalingen (met inbegrip van de andere definities) van dit besluit vermeld, de ingedeelde inrichtingen of onderdelen van ingedeelde inrichtingen:
- waarvoor de exploitatie op 1 januari 1993 was vergund, of waarvoor vóór 1 september 1991 een vergunningsaanvraag is ingedien;
- of, die op 1 januari 1993 in bedrijf zijn gesteld, vóór 1 september 1991 niet vergunningsplichtig waren, en waarvoor voor 1 maart 1993 een vergunningsaanvraag is ingediend;
- of, wanneer het in de derde klasse ingedeelde inrichtingen betreft, die op 1 januari 1993 in bedrijf zijn gesteld en waarvoor de melding gebeurde voor 1 maart 1993;
- of, die op 1 januari 1993 niet ingedeeld waren, en het tengevolge een wijziging van of aanvulling op de indelingslijst nadien wel werden of worden, en die op dat ogenblik reeds in uitbating of gebruik waren of zijn.
- "nieuwe ingedeelde inrichting":
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-fd04dca2c0b1e71653676c50 (context by lk-bdc07ae4-b505-40bd-8822-f8d62d3c04b2)

```text
2° open zwemgelegenheden en zones voor waterrecreatie: de vijvers, meren en niet-openbare waterlopen, met uitzondering van zeebadzones, waar een of meer van de volgende activiteiten worden beoefend: zwemmen, duiken, windsurfen, waterskiën;
3° vers water: het water dat voldoet aan de microbiologische parameters in de volgende tabel. In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of de akte van melding kunnen op advies van de afdeling, bevoegd voor het toezicht op de volksgezondheid, bijkomende kwaliteitseisen worden opgelegd.
parameter | parameterwaarde
Escherichia coli | 0/100 ml
enterokokken | 0/100 ml
4° toezichthoudend persoon: elke persoon die de exploitant op een bepaald ogenblik aangewezen heeft is voor het toezicht op de veiligheid van de baders (redders en toezichters);
5° toezichter: een toezichthoudend persoon die geen redder is en die, als de veiligheid van de baders in het gedrang komt, de aanwezige redder waarschuwt;
6° vrije zwemzone: oppervlaktewater dat niet specifiek voor het zwemmen is ingericht, maar waar zonder toezicht gezwommen kan en mag worden, of inrichtingen als vermeld in de rubriek 32.8.2 van bijlage 1, die bij dit besluit is gevoegd, waar buiten de openingsuren zonder toezicht gezwommen kan en mag worden.
OMLOPEN VOOR MOTORVOERTUIGEN (afdeling 5.32.10.)
- "omloop": de in niet gesloten ruimten en niet op de openbare weg of openbare waterweg gelegen terreinen of wateren, of gedeelten van terreinen of wateren, waarop snelheidswedstrijden, hinderniswedstrijden, testritten, oefenritten of an-der recreatief gebruik van motorvoertuigen plaatsvindt;
- "stilte-behoevende inrichting": verplegingsinrichting, bejaardentehuis, wetenschappelijke en onderwijsinrichting, cultureel centrum, openbare bibliotheek of museum, in gebruik tijdens de exploitatie van een omloop voor motorvoer-tuigen;
- "natuurreservaat, natuurpark, bosreservaat": de gebieden als bedoeld in artikel 13 van het koninklijk besluit van 28 de-cember 1972 betreffende de inrichting en de toepassing van de ontwerp-gewestplannen en gewestplannen, als bedoeld in het Bosdecreet van 13 juli 1990 en als bedoeld in de wet van 12 juli 1973 op het natuurbehoud.
DIGITALE BIOSCOPEN (afdeling 5.32.5bis)
1° "digitale bioscoop" : een inrichting waar als hoofdactiviteit beelden op een scherm worden geprojecteerd met behulp van een digitale cinema projector en geluiden worden weergegeven met behulp van een digitale cinema audio processor;
2° "geluidzorgsysteem" : de geschreven en voor het publiek toegankelijke regels en richtlijnen met betrekking tot het uitbaten en het onderhouden van een digitale bioscoop met het oog op de zorg voor het geluid en het beheersen van de geluidsniveaus in de bioscoop, met inbegrip van de toepasselijke in de sector geldende standaarden en de bij de betrokken beroepscategorie algemeen aanvaarde regels van goed vakmanschap.
HIPPOTHERAPIE
1° hippotherapie : het doelgericht therapeutisch (be)handelen met het paard als medium.
DEFINITIES OPPERVLAKTEWATER- EN GRONDWATERBESCHERMING (INTEGRAAL WATERBELEID) (Hoofdstukken 2.3., 4.2., 5.3. en 6.2. (oppervlaktewater) en 2.4., 4.3., 5.52., 5.53., 5.54., 5.55 en 6.9 (grondwater))
INTEGRAAL WATERBELEID
(EG-richtlijn 2000/60/EG van 23 oktober 2000 tot vaststelling van een kader voor communautaire maatregelen betreffende het waterbeleid)
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-4b1ad2f235ecee5f845fb190 (cited by lk-bdc07ae4-b505-40bd-8822-f8d62d3c04b2)

```text
De begrippen en definities, vermeld in artikel 1.1.3, § 2, van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018 en de definities, vermeld in artikel 2 van het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer zijn ook van toepassing op dit besluit.
ALGEMEEN
- "estuarium": het overgangsgebied aan de monding van een rivier, tussen zoet water en kustwateren;
- "hemelwater": verzamelnaam voor regen, sneeuw en hagel, met inbegrip van dooiwater;
- "bemalingswater": opgepompt grond- en bodemwater bij een bemaling;
- "bodemwater": het water aanwezig in de onverzadigde zone tussen het aardoppervlak en de grondwatertafel;
- "lozing van afvalwater": de emissie van afvalwater door daartoe bestemde afvoerkanalen;
- "gewone oppervlaktewateren": alle oppervlaktewateren met uitzondering van de kunstmatige afvoerwegen voor hemelwater en de openluchtgreppels, behorend tot de openbare riolering;
- "openbare riolering": het geheel van openbare leidingen en openluchtgreppels bestemd voor het opvangen en transporteren van afvalwater;
- "gescheiden riolering": een dubbel stelsel van leidingen of openluchtgreppels waarvan het ene stelsel bestemd is voor het opvangen en transporteren van afvalwater en het andere stelsel bestemd is voor de afvoer van hemelwater;
- "collector(en)": de bovengemeentelijke openbare leidingen die bestemd zijn om de openbare riolering te verbinden met een openbare afvalwaterzuiveringsinstallatie en die beheerd worden door de in artikel 2.6.1.1.1. van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018 bedoelde vennootschap;
- "openbare afvalwaterzuiveringsinstallatie": een openbare installatie waarin afvalwater wordt gezuiverd; hiermee worden gelijkgesteld de installaties die beheerd worden door de in artikel 2.6.1.1.1. van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018 bedoelde vennootschap;
- "kunstmatige afvoerweg voor hemelwater": de greppels, grachten, duikers en leidingen bestemd voor het afvoeren van hemelwater, bodemwater, grondwater, bemalingswater en desgevallend ook afvalwater, behandeld conform de van toepassing zijnde wetgeving;
- "'individuele voorbehandelingsinstallatie' : septische putten of gelijkaardige inrichtingen voor de behandeling van huishoudelijk afvalwater ter verwijdering van vetstoffen, bezinkbare en drijvende stoffen;
- "septisch materiaal: bijzondere afvalstoffen afkomstig van septische putten resulterend uit bezinkingsprocessen en biologische omzettingsprocessen;
- "eutrofiëring": aanrijking van het oppervlaktewater door voedingsstoffen, vooral stikstof- en fosforverbindingen, die leidt tot een versnelde groei van algen en hogere plantaardige levensvormen met als gevolg een ongewenste verstoring van het evenwicht tussen de verschillende in het water aanwezige organismen en verslechtering van de waterkwaliteit;
- "sanering" :
het ondernemen van alle acties nodig voor de organisatie en de uitvoering van het opvangen, transporteren, collecteren en zuiveren van afvalwater;
- "het centrale gebied" :
het deel van het gemeentelijke grondgebied dat geheel of gedeeltelijk deel uitmaakt van een of meer agglomeraties;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-1d3508299b3281f11d303abd (context by lk-bdc07ae4-b505-40bd-8822-f8d62d3c04b2)

```text
- "het buitengebied" :
het deel van het gemeentelijke grondgebied dat niet binnen het centrale gebied ligt;
- "het collectief geoptimaliseerde buitengebied" :
het deel van het buitengebied waar, om de bestaande sanering van het afvalwater te optimaliseren, gekozen is voor collectieve inzameling en zuivering en waar die reeds gerealiseerd is;
- "het collectief te optimaliseren buitengebied" :
het deel van het buitengebied waar om de bestaande sanering van het afvalwater te optimaliseren, gekozen is voor collectieve inzameling en zuivering en waar die nog te realiseren is
- "het individueel te optimaliseren buitengebied" :
het deel van het buitengebied waar, om de bestaande sanering van het afvalwater te optimaliseren, gekozen is voor individuele afvalwaterzuivering en waar voor de burger overeenkomstig dit besluit een individuele zuiveringsplicht geldt;
- "het gemeentelijk zoneringsplan" :
het plan dat voor een gemeente een onderscheid maakt tussen de gebieden met collectieve sanering en de gebieden met individuele sanering. In het centrale gebied werd reeds in collectieve sanering voorzien;
- "het uitvoeringsplan" :
het plan dat de uitvoering en de timing van de projecten regelt met betrekking tot de gemeentelijke en de bovengemeentelijke saneringsverplichting, evenals de noodzakelijke afstemming van de projecten;
- "individuele behandelingsinstallatie voor afvalwater" of IBA :
een lekvrije installatie die huishoudelijk afvalwater behandelt tot de vooropgestelde normen;
- "afvalwater" : het verontreinigde water waarvan men zich ontdoet, zich moet ontdoen of de intentie heeft zich van te ontdoen, met uitzondering van hemelwater dat niet in aanraking is geweest met verontreinigende stoffen, en water afkomstig van een drainering;
- "hemelwater dat niet in aanraking is geweest met verontreinigende stoffen”: hemelwater afkomstig van:
1° dakoppervlakken en parkeerplaatsen, opstijg-, start-, landingsbanen of -plaatsen en taxiwegen, omlopen voor motorvoertuigen, wandel- en fietspaden;
2° andere verharde oppervlakken die niet behoren tot een ingedeelde inrichting of activiteit;
3° andere verharde oppervlakken die behoren tot een ingedeelde inrichting of activiteit, als er op die oppervlakken geen verontreinigende stoffen terechtkomen ingevolge de activiteiten van die ingedeelde inrichting of activiteit.
- "bedrijfsafvalwater" : alle afvalwater dat niet voldoet aan de bepalingen van huishoudelijk afvalwater, koelwater of bemalingswater;
```

### flemish-vlarem-ii-1995 p-211c61e48fc39e90f116888e (context by lk-bdc07ae4-b505-40bd-8822-f8d62d3c04b2)

```text
6° vrije zwemzone: oppervlaktewater dat niet specifiek voor het zwemmen is ingericht, maar waar zonder toezicht gezwommen kan en mag worden, of inrichtingen als vermeld in de rubriek 32.8.2 van bijlage 1, die bij dit besluit is gevoegd, waar buiten de openingsuren zonder toezicht gezwommen kan en mag worden.
OMLOPEN VOOR MOTORVOERTUIGEN (afdeling 5.32.10.)
- "omloop": de in niet gesloten ruimten en niet op de openbare weg of openbare waterweg gelegen terreinen of wateren, of gedeelten van terreinen of wateren, waarop snelheidswedstrijden, hinderniswedstrijden, testritten, oefenritten of an-der recreatief gebruik van motorvoertuigen plaatsvindt;
- "stilte-behoevende inrichting": verplegingsinrichting, bejaardentehuis, wetenschappelijke en onderwijsinrichting, cultureel centrum, openbare bibliotheek of museum, in gebruik tijdens de exploitatie van een omloop voor motorvoer-tuigen;
- "natuurreservaat, natuurpark, bosreservaat": de gebieden als bedoeld in artikel 13 van het koninklijk besluit van 28 de-cember 1972 betreffende de inrichting en de toepassing van de ontwerp-gewestplannen en gewestplannen, als bedoeld in het Bosdecreet van 13 juli 1990 en als bedoeld in de wet van 12 juli 1973 op het natuurbehoud.
DIGITALE BIOSCOPEN (afdeling 5.32.5bis)
1° "digitale bioscoop" : een inrichting waar als hoofdactiviteit beelden op een scherm worden geprojecteerd met behulp van een digitale cinema projector en geluiden worden weergegeven met behulp van een digitale cinema audio processor;
2° "geluidzorgsysteem" : de geschreven en voor het publiek toegankelijke regels en richtlijnen met betrekking tot het uitbaten en het onderhouden van een digitale bioscoop met het oog op de zorg voor het geluid en het beheersen van de geluidsniveaus in de bioscoop, met inbegrip van de toepasselijke in de sector geldende standaarden en de bij de betrokken beroepscategorie algemeen aanvaarde regels van goed vakmanschap.
HIPPOTHERAPIE
1° hippotherapie : het doelgericht therapeutisch (be)handelen met het paard als medium.
DEFINITIES OPPERVLAKTEWATER- EN GRONDWATERBESCHERMING (INTEGRAAL WATERBELEID) (Hoofdstukken 2.3., 4.2., 5.3. en 6.2. (oppervlaktewater) en 2.4., 4.3., 5.52., 5.53., 5.54., 5.55 en 6.9 (grondwater))
INTEGRAAL WATERBELEID
(EG-richtlijn 2000/60/EG van 23 oktober 2000 tot vaststelling van een kader voor communautaire maatregelen betreffende het waterbeleid)
De begrippen en definities, vermeld in artikel 1.1.3, § 2, van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018 en de definities, vermeld in artikel 2 van het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer zijn ook van toepassing op dit besluit.
ALGEMEEN
- "estuarium": het overgangsgebied aan de monding van een rivier, tussen zoet water en kustwateren;
- "hemelwater": verzamelnaam voor regen, sneeuw en hagel, met inbegrip van dooiwater;
- "bemalingswater": opgepompt grond- en bodemwater bij een bemaling;
- "bodemwater": het water aanwezig in de onverzadigde zone tussen het aardoppervlak en de grondwatertafel;
- "lozing van afvalwater": de emissie van afvalwater door daartoe bestemde afvoerkanalen;
```

### flemish-vlarem-ii-1995 p-fa5f1909fafb810eaaf34cf6 (cited by lk-bdc07ae4-b505-40bd-8822-f8d62d3c04b2)

```text
- "gewone oppervlaktewateren": alle oppervlaktewateren met uitzondering van de kunstmatige afvoerwegen voor hemelwater en de openluchtgreppels, behorend tot de openbare riolering;
- "openbare riolering": het geheel van openbare leidingen en openluchtgreppels bestemd voor het opvangen en transporteren van afvalwater;
- "gescheiden riolering": een dubbel stelsel van leidingen of openluchtgreppels waarvan het ene stelsel bestemd is voor het opvangen en transporteren van afvalwater en het andere stelsel bestemd is voor de afvoer van hemelwater;
- "collector(en)": de bovengemeentelijke openbare leidingen die bestemd zijn om de openbare riolering te verbinden met een openbare afvalwaterzuiveringsinstallatie en die beheerd worden door de in artikel 2.6.1.1.1. van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018 bedoelde vennootschap;
- "openbare afvalwaterzuiveringsinstallatie": een openbare installatie waarin afvalwater wordt gezuiverd; hiermee worden gelijkgesteld de installaties die beheerd worden door de in artikel 2.6.1.1.1. van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018 bedoelde vennootschap;
- "kunstmatige afvoerweg voor hemelwater": de greppels, grachten, duikers en leidingen bestemd voor het afvoeren van hemelwater, bodemwater, grondwater, bemalingswater en desgevallend ook afvalwater, behandeld conform de van toepassing zijnde wetgeving;
- "'individuele voorbehandelingsinstallatie' : septische putten of gelijkaardige inrichtingen voor de behandeling van huishoudelijk afvalwater ter verwijdering van vetstoffen, bezinkbare en drijvende stoffen;
- "septisch materiaal: bijzondere afvalstoffen afkomstig van septische putten resulterend uit bezinkingsprocessen en biologische omzettingsprocessen;
- "eutrofiëring": aanrijking van het oppervlaktewater door voedingsstoffen, vooral stikstof- en fosforverbindingen, die leidt tot een versnelde groei van algen en hogere plantaardige levensvormen met als gevolg een ongewenste verstoring van het evenwicht tussen de verschillende in het water aanwezige organismen en verslechtering van de waterkwaliteit;
- "sanering" :
het ondernemen van alle acties nodig voor de organisatie en de uitvoering van het opvangen, transporteren, collecteren en zuiveren van afvalwater;
- "het centrale gebied" :
het deel van het gemeentelijke grondgebied dat geheel of gedeeltelijk deel uitmaakt van een of meer agglomeraties;
- "het buitengebied" :
het deel van het gemeentelijke grondgebied dat niet binnen het centrale gebied ligt;
- "het collectief geoptimaliseerde buitengebied" :
het deel van het buitengebied waar, om de bestaande sanering van het afvalwater te optimaliseren, gekozen is voor collectieve inzameling en zuivering en waar die reeds gerealiseerd is;
- "het collectief te optimaliseren buitengebied" :
het deel van het buitengebied waar om de bestaande sanering van het afvalwater te optimaliseren, gekozen is voor collectieve inzameling en zuivering en waar die nog te realiseren is
- "het individueel te optimaliseren buitengebied" :
```

### flemish-vlarem-ii-1995 p-447ba3d0307c36d2eeb1000f (context by lk-bdc07ae4-b505-40bd-8822-f8d62d3c04b2)

```text
het deel van het buitengebied waar, om de bestaande sanering van het afvalwater te optimaliseren, gekozen is voor individuele afvalwaterzuivering en waar voor de burger overeenkomstig dit besluit een individuele zuiveringsplicht geldt;
- "het gemeentelijk zoneringsplan" :
het plan dat voor een gemeente een onderscheid maakt tussen de gebieden met collectieve sanering en de gebieden met individuele sanering. In het centrale gebied werd reeds in collectieve sanering voorzien;
- "het uitvoeringsplan" :
het plan dat de uitvoering en de timing van de projecten regelt met betrekking tot de gemeentelijke en de bovengemeentelijke saneringsverplichting, evenals de noodzakelijke afstemming van de projecten;
- "individuele behandelingsinstallatie voor afvalwater" of IBA :
een lekvrije installatie die huishoudelijk afvalwater behandelt tot de vooropgestelde normen;
- "afvalwater" : het verontreinigde water waarvan men zich ontdoet, zich moet ontdoen of de intentie heeft zich van te ontdoen, met uitzondering van hemelwater dat niet in aanraking is geweest met verontreinigende stoffen, en water afkomstig van een drainering;
- "hemelwater dat niet in aanraking is geweest met verontreinigende stoffen”: hemelwater afkomstig van:
1° dakoppervlakken en parkeerplaatsen, opstijg-, start-, landingsbanen of -plaatsen en taxiwegen, omlopen voor motorvoertuigen, wandel- en fietspaden;
2° andere verharde oppervlakken die niet behoren tot een ingedeelde inrichting of activiteit;
3° andere verharde oppervlakken die behoren tot een ingedeelde inrichting of activiteit, als er op die oppervlakken geen verontreinigende stoffen terechtkomen ingevolge de activiteiten van die ingedeelde inrichting of activiteit.
- "bedrijfsafvalwater" : alle afvalwater dat niet voldoet aan de bepalingen van huishoudelijk afvalwater, koelwater of bemalingswater;
- "huishoudelijk afvalwater" : afvalwater dat alleen bestaat uit het water dat afkomstig is van :
1° normale huishoudelijke activiteiten;
2° sanitaire installaties;
3° keukens;
4° het reinigen van gebouwen, zoals woningen, kantoren, plaatsen waar groot- of kleinhandel wordt gedreven, zalen voor vertoningen, kazernen, kampeerterreinen, gevangenissen, onderwijsinrichtingen met of zonder internaat, zwembaden, hotels, restaurants, drankgelegenheden, kapsalons;
5° wassalons, waar de toestellen uitsluitend door het cliënteel zelf worden bediend.
Afvalwaterstromen van verzorgingsinstellingen die voldoen aan de voorwaarden, vermeld in artikel 5.49.0.4, worden voor de toepassing van dit besluit gelijkgesteld met huishoudelijk afvalwater;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-11 p-4e3619dafd4acb891319edc3 (context by lk-bdc07ae4-b505-40bd-8822-f8d62d3c04b2)

```text
parameter | parameterwaarde
Escherichia coli | 0/100 ml
enterokokken | 0/100 ml
4° toezichthoudend persoon: elke persoon die de exploitant op een bepaald ogenblik aangewezen heeft is voor het toezicht op de veiligheid van de baders (redders en toezichters);
5° toezichter: een toezichthoudend persoon die geen redder is en die, als de veiligheid van de baders in het gedrang komt, de aanwezige redder waarschuwt;
6° vrije zwemzone: oppervlaktewater dat niet specifiek voor het zwemmen is ingericht, maar waar zonder toezicht gezwommen kan en mag worden, of inrichtingen als vermeld in de rubriek 32.8.2 van bijlage 1, die bij dit besluit is gevoegd, waar buiten de openingsuren zonder toezicht gezwommen kan en mag worden.
OMLOPEN VOOR MOTORVOERTUIGEN (afdeling 5.32.10.)
- "omloop": de in niet gesloten ruimten en niet op de openbare weg of openbare waterweg gelegen terreinen of wateren, of gedeelten van terreinen of wateren, waarop snelheidswedstrijden, hinderniswedstrijden, testritten, oefenritten of an-der recreatief gebruik van motorvoertuigen plaatsvindt;
- "stilte-behoevende inrichting": verplegingsinrichting, bejaardentehuis, wetenschappelijke en onderwijsinrichting, cultureel centrum, openbare bibliotheek of museum, in gebruik tijdens de exploitatie van een omloop voor motorvoer-tuigen;
- "natuurreservaat, natuurpark, bosreservaat": de gebieden als bedoeld in artikel 13 van het koninklijk besluit van 28 de-cember 1972 betreffende de inrichting en de toepassing van de ontwerp-gewestplannen en gewestplannen, als bedoeld in het Bosdecreet van 13 juli 1990 en als bedoeld in de wet van 12 juli 1973 op het natuurbehoud.
DIGITALE BIOSCOPEN (afdeling 5.32.5bis)
1° "digitale bioscoop" : een inrichting waar als hoofdactiviteit beelden op een scherm worden geprojecteerd met behulp van een digitale cinema projector en geluiden worden weergegeven met behulp van een digitale cinema audio processor;
2° "geluidzorgsysteem" : de geschreven en voor het publiek toegankelijke regels en richtlijnen met betrekking tot het uitbaten en het onderhouden van een digitale bioscoop met het oog op de zorg voor het geluid en het beheersen van de geluidsniveaus in de bioscoop, met inbegrip van de toepasselijke in de sector geldende standaarden en de bij de betrokken beroepscategorie algemeen aanvaarde regels van goed vakmanschap.
HIPPOTHERAPIE
1° hippotherapie : het doelgericht therapeutisch (be)handelen met het paard als medium.
DEFINITIES OPPERVLAKTEWATER- EN GRONDWATERBESCHERMING (INTEGRAAL WATERBELEID) (Hoofdstukken 2.3., 4.2., 5.3. en 6.2. (oppervlaktewater) en 2.4., 4.3., 5.52., 5.53., 5.54., 5.55 en 6.9 (grondwater))
INTEGRAAL WATERBELEID
(EG-richtlijn 2000/60/EG van 23 oktober 2000 tot vaststelling van een kader voor communautaire maatregelen betreffende het waterbeleid)
De begrippen en definities, vermeld in artikel 1.1.3, § 2, van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018 en de definities, vermeld in artikel 2 van het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer zijn ook van toepassing op dit besluit.
ALGEMEEN
```

### flemish-vlarem-ii-art-1-1-2-2026-12-11 p-ed299257eba36b99343b7ab7 (cited by lk-bdc07ae4-b505-40bd-8822-f8d62d3c04b2)

```text
- "estuarium": het overgangsgebied aan de monding van een rivier, tussen zoet water en kustwateren;
- "hemelwater": verzamelnaam voor regen, sneeuw en hagel, met inbegrip van dooiwater;
- "bemalingswater": opgepompt grond- en bodemwater bij een bemaling;
- "bodemwater": het water aanwezig in de onverzadigde zone tussen het aardoppervlak en de grondwatertafel;
- "lozing van afvalwater": de emissie van afvalwater door daartoe bestemde afvoerkanalen;
- "gewone oppervlaktewateren": alle oppervlaktewateren met uitzondering van de kunstmatige afvoerwegen voor hemelwater en de openluchtgreppels, behorend tot de openbare riolering;
- "openbare riolering": het geheel van openbare leidingen en openluchtgreppels bestemd voor het opvangen en transporteren van afvalwater;
- "gescheiden riolering": een dubbel stelsel van leidingen of openluchtgreppels waarvan het ene stelsel bestemd is voor het opvangen en transporteren van afvalwater en het andere stelsel bestemd is voor de afvoer van hemelwater;
- "collector(en)": de bovengemeentelijke openbare leidingen die bestemd zijn om de openbare riolering te verbinden met een openbare afvalwaterzuiveringsinstallatie en die beheerd worden door de in artikel 2.6.1.1.1. van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018 bedoelde vennootschap;
- "openbare afvalwaterzuiveringsinstallatie": een openbare installatie waarin afvalwater wordt gezuiverd; hiermee worden gelijkgesteld de installaties die beheerd worden door de in artikel 2.6.1.1.1. van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018 bedoelde vennootschap;
- "kunstmatige afvoerweg voor hemelwater": de greppels, grachten, duikers en leidingen bestemd voor het afvoeren van hemelwater, bodemwater, grondwater, bemalingswater en desgevallend ook afvalwater, behandeld conform de van toepassing zijnde wetgeving;
- "'individuele voorbehandelingsinstallatie' : septische putten of gelijkaardige inrichtingen voor de behandeling van huishoudelijk afvalwater ter verwijdering van vetstoffen, bezinkbare en drijvende stoffen;
- "septisch materiaal: bijzondere afvalstoffen afkomstig van septische putten resulterend uit bezinkingsprocessen en biologische omzettingsprocessen;
- "eutrofiëring": aanrijking van het oppervlaktewater door voedingsstoffen, vooral stikstof- en fosforverbindingen, die leidt tot een versnelde groei van algen en hogere plantaardige levensvormen met als gevolg een ongewenste verstoring van het evenwicht tussen de verschillende in het water aanwezige organismen en verslechtering van de waterkwaliteit;
- "sanering" :
het ondernemen van alle acties nodig voor de organisatie en de uitvoering van het opvangen, transporteren, collecteren en zuiveren van afvalwater;
- "het centrale gebied" :
het deel van het gemeentelijke grondgebied dat geheel of gedeeltelijk deel uitmaakt van een of meer agglomeraties;
- "het buitengebied" :
het deel van het gemeentelijke grondgebied dat niet binnen het centrale gebied ligt;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-11 p-55b3df298cf7a2ab5c2b3516 (context by lk-bdc07ae4-b505-40bd-8822-f8d62d3c04b2)

```text
- "het collectief geoptimaliseerde buitengebied" :
het deel van het buitengebied waar, om de bestaande sanering van het afvalwater te optimaliseren, gekozen is voor collectieve inzameling en zuivering en waar die reeds gerealiseerd is;
- "het collectief te optimaliseren buitengebied" :
het deel van het buitengebied waar om de bestaande sanering van het afvalwater te optimaliseren, gekozen is voor collectieve inzameling en zuivering en waar die nog te realiseren is
- "het individueel te optimaliseren buitengebied" :
het deel van het buitengebied waar, om de bestaande sanering van het afvalwater te optimaliseren, gekozen is voor individuele afvalwaterzuivering en waar voor de burger overeenkomstig dit besluit een individuele zuiveringsplicht geldt;
- "het gemeentelijk zoneringsplan" :
het plan dat voor een gemeente een onderscheid maakt tussen de gebieden met collectieve sanering en de gebieden met individuele sanering. In het centrale gebied werd reeds in collectieve sanering voorzien;
- "het uitvoeringsplan" :
het plan dat de uitvoering en de timing van de projecten regelt met betrekking tot de gemeentelijke en de bovengemeentelijke saneringsverplichting, evenals de noodzakelijke afstemming van de projecten;
- "individuele behandelingsinstallatie voor afvalwater" of IBA :
een lekvrije installatie die huishoudelijk afvalwater behandelt tot de vooropgestelde normen;
- "afvalwater" : het verontreinigde water waarvan men zich ontdoet, zich moet ontdoen of de intentie heeft zich van te ontdoen, met uitzondering van hemelwater dat niet in aanraking is geweest met verontreinigende stoffen, en water afkomstig van een drainering;
- "hemelwater dat niet in aanraking is geweest met verontreinigende stoffen”: hemelwater afkomstig van:
1° dakoppervlakken en parkeerplaatsen, opstijg-, start-, landingsbanen of -plaatsen en taxiwegen, omlopen voor motorvoertuigen, wandel- en fietspaden;
2° andere verharde oppervlakken die niet behoren tot een ingedeelde inrichting of activiteit;
3° andere verharde oppervlakken die behoren tot een ingedeelde inrichting of activiteit, als er op die oppervlakken geen verontreinigende stoffen terechtkomen ingevolge de activiteiten van die ingedeelde inrichting of activiteit.
- "bedrijfsafvalwater" : alle afvalwater dat niet voldoet aan de bepalingen van huishoudelijk afvalwater, koelwater of bemalingswater;
- "huishoudelijk afvalwater" : afvalwater dat alleen bestaat uit het water dat afkomstig is van :
1° normale huishoudelijke activiteiten;
```

### flemish-vlarem-ii-1995 p-4a30d9fa6b37e3d2e557c4bb (context by lk-bdc07ae4-b505-40bd-8822-f8d62d3c04b2)

```text
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | | B | M2 | O
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | | B | M2 | O
45.16. | De bewerking en verwerking, behalve het uitsluitend verpakken, van de volgende grondstoffen, al dan niet eerder bewerkt of onbewerkt, voor de fabricage van levensmiddelen of voeder van :
1° | uitsluitend dierlijke grondstoffen (andere dan uitsluitend melk) met een productiecapaciteit van meer dan 75 ton per dag eindproducten | 1 | M,X | A | M1 | O,S
2° | uitsluitend plantaardige grondstoffen met een productiecapaciteit van meer dan:
a) 300 ton per dag eindproducten | 1 | M,X | A | M1 | O,S
b) 600 ton per dag eindproducten als de installatie gedurende een periode van niet meer dan 90 opeenvolgende dagen in om het even welk jaar in bedrijf is | 1 | M,X | A | M1 | O,S
3° | dierlijke en plantaardige grondstoffen, zowel in gecombineerde als in afzonderlijke producten. Deze rubriek is van toepassing indien de productiecapaciteit in ton per dag één van de volgende drempels overschrijdt: | 1 | X | A
- 75 als A gelijk is aan of hoger is dan 10,
- [300- (22,5 x A)] in alle andere gevallen, waarin "A" het aandeel dierlijk materiaal is (in gewichtspercentage) van de productiecapaciteit in eindproducten. De verpakking is niet inbegrepen in het eindgewicht van het product. Deze onderafdeling is niet van toepassing als de grondstof uitsluitend melk is. (voetnoot C zie achteraan bijlage 1)
45.17. | [...]
45.18. | dierlijke bijproducten als vermeld in het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen De bewerking en verwerking van dierlijke mest vallen onder de toepassing van rubriek 28.3. Voor de toepassing van deze subrubriek gelden de bepalingen conform de verordening dierlijke bijproducten en de uitvoerende verordening (EU) nr. 142/2011.
1° | op- en overslag van dierlijke bijproducten | 3
2° | opslag en activiteiten van:
| a) | categorie 3-materiaal | 2 | G,T
| b) | categorie 2-materiaal | 1 | G,M,T | B | M2
| c) | categorie 1-materiaal | 1 | G,M,T | A | M2
[RP1]Hoe verhoudt zich dit tot de installatie?
```

### flemish-vlarem-ii-1995 p-48da6d7684e6d9148a1ac489 (cited by lk-bdc07ae4-b505-40bd-8822-f8d62d3c04b2)

```text
ART. 1.1.2. (vanaf 2026-11-03 tot 2026-12-10)
Tenzij het in dit besluit andersluidend is bepaald, zijn de definities, vermeld in artikel 2 van het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning, ook van toepassing in dit besluit.
Voor de toepassing van dit besluit gelden bijkomend de hierna opgenomen definities. Deze zijn thematisch gerangschikt in functie van de betrokken tekstonderdelen, maar zijn - behoudens afwijkende bepaling - eveneens van toepassing op dezelfde termen en begrippen in andere tekstonderdelen.
DEFINITIES ALGEMEEN
- decreet van 25 april 2014 : het decreet van 25 april 2014 betreffende de omgevingsvergunning.
- "verontreinigingsfactoren": vaste stoffen, vloeistoffen, gassen, micro-organismen, energievormen zoals warmte, stralingen, licht, geluid en andere trillingen;
- "immissie": de wijziging van de aanwezigheid van verontreinigingsfactoren in atmosfeer, bodem of water rond één of meer bronnen van verontreiniging ten gevolge van emissie uit deze bron of bronnen;
- "waterwingebied" en "beschermingszone type I, II en III": het als dusdanig in toepassing van het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer afgebakende gebied, respectievelijk zone;
- "bijlage 2B": lijst 2B van bijlage 2 bij Titel I van het VLAREM
- "bijlage 2C": lijst 2C van bijlage 2 bij Titel I van het VLAREM
- "code van goede praktijk": geschreven en publiek toegankelijke regels met betrekking tot de bouw, het transport, het plaatsen, het uitbaten, het onderhouden en het eventueel ontmantelen van een inrichting of een onderdeel ervan, met inbegrip van de toepasselijke productnormen en de bij de betrokken beroepscategorieën algemeen aanvaarde regels van goed vakmanschap.
Worden in elk geval beschouwd als code van goede praktijk:
a. de toepasselijke bepalingen in de Belgische wetten, decreten en besluiten,
b. de Belgische normen,
c. de normen uitgegeven door het Comité Européen de Normalisation (C.E.N.),
d. de normen uitgegeven door de Vlaamse Instelling voor Technologisch Onderzoek (VITO),
e. de normen uitgegeven door de International Organisation for Standardisation (I.S.O.),
f. de regels uitgegeven door de erkende controle-instellingen of de milieudeskundigen, erkend in de toepasselijke disciplines,
g. de regels uitgegeven door de constructeurs of verdelers van installaties of onderdelen ervan;
in geval van onderlinge tegenstrijdigheden is bovenvermelde volgorde bepalend;
```

### flemish-vlarem-ii-1995 p-1d26ed08da7f0a08e7467395 (context by lk-bdc07ae4-b505-40bd-8822-f8d62d3c04b2)

```text
- "Milieutechnische eenheid": verschillende ingedeelde inrichtingen, met inbegrip van hun exploitatieterrein en de overige onroerende goederen waarmee zij verbonden zijn, die als een geheel moeten worden beschouwd met het oog op het beoordelen van het nadeel dat zij kunnen berokkenen aan mens of milieu.
Een gegeven dat kan wijzen op de aanwezigheid van een milieutechnische eenheid is de onderlinge geografische, materiële of operationele samenhang van inrichtingen, die gepaard gaat met een relatieve afscheiding van het geheel van deze inrichtingen ten opzichte van andere inrichtingen.
Het feit dat verschillende inrichtingen een verschillend eigendomsstatuut hebben, belet niet dat zij een milieutechnische eenheid kunnen vormen.
- "bestaande ingedeelde inrichting": tenzij anders in de bepalingen (met inbegrip van de andere definities) van dit besluit vermeld, de ingedeelde inrichtingen of onderdelen van ingedeelde inrichtingen:
- waarvoor de exploitatie op 1 januari 1993 was vergund, of waarvoor vóór 1 september 1991 een vergunningsaanvraag is ingedien;
- of, die op 1 januari 1993 in bedrijf zijn gesteld, vóór 1 september 1991 niet vergunningsplichtig waren, en waarvoor voor 1 maart 1993 een vergunningsaanvraag is ingediend;
- of, wanneer het in de derde klasse ingedeelde inrichtingen betreft, die op 1 januari 1993 in bedrijf zijn gesteld en waarvoor de melding gebeurde voor 1 maart 1993;
- of, die op 1 januari 1993 niet ingedeeld waren, en het tengevolge een wijziging van of aanvulling op de indelingslijst nadien wel werden of worden, en die op dat ogenblik reeds in uitbating of gebruik waren of zijn.
- "nieuwe ingedeelde inrichting":
```

### flemish-vlarem-ii-1995 p-f389c90800b415a2062c326b (cited by lk-beb49ef9-9d52-4c4c-9ed2-9834f02e29ec)

```text
ART. 5.53.4.6. (vanaf 2019-10-01)
```

### flemish-vlarem-ii-1995 p-17ee8dc7a007885350b9db94 (cited by lk-beb49ef9-9d52-4c4c-9ed2-9834f02e29ec)

```text
§ 1. Het grondwaterpeil in de meest cen­traal gelegen productieput en in de peilputten wordt minimaal maande­lijks gemeten. Hierbij wordt het onon­derbroken gewonnen volume gedurende één uur voor­afgaand aan de meting geno­teerd. Eénmaal per jaar na het stilleggen van een grondwaterwinning gedurende ten minste 24 uur tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, wordt het grondwaterpeil in de productieputten en de peil­putten gemeten. De tijd van stilstand van de grond­waterwinning en de peilmetingen worden zorgvuldig genoteerd.
In afwijking van het eerste lid, is het stilleggen van de grondwaterwinning gedurende ten minste 24 uur niet vereist als het grondwaterpeil in de meest centraal gelegen productieput en in elke peilfilter in de watervoerende laag waaruit grondwater gewonnen wordt, minstens 6-uurlijks gemeten wordt met een automatisch peilregistratiesysteem. Synchroon met de peilmeting wordt ook het totaal gewonnen volume per watervoerende laag geregistreerd. Eénmaal per jaar worden de grondwaterpeilmetingen van het automatisch peilregistratiesysteem gekalibreerd aan de hand van een manuele peilmeting. In elke productieput waarin geen automatisch peilregistratiesysteem aanwezig is, wordt ook minimaal éénmaal per jaar het grondwaterpeil gemeten.
```

### flemish-vlarem-ii-1995 p-4ece3137865d15b43b3ee835 (context by lk-beb49ef9-9d52-4c4c-9ed2-9834f02e29ec)

```text
§ 2. De gegevens, bedoeld in artikel 5.53.4.5 en § 1, worden door de exploitant bijgehouden in een regis­ter, dat ter plaatse of in een gecentraliseerde data­bank van het bedrijf ter inzage wordt gehouden van de toezicht­houdende ambtenaren.
```

### flemish-vlarem-ii-1995 p-a5c1dd727db59d640acc8adb (context by lk-beb49ef9-9d52-4c4c-9ed2-9834f02e29ec)

```text
ART 5.45.1.7. (vanaf 2019-10-01)
Tenzij het anders vermeld is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, worden in de waterzuivering, inclusief de slibontwatering, polymeren gebruikt die geen minerale olie bevatten.
```

### flemish-vlarem-ii-1995 p-b450be85c9d09d3ac9634d51 (context by lk-beb49ef9-9d52-4c4c-9ed2-9834f02e29ec)

```text
ART. 5.53.4.1. (vanaf 2025-04-08)
```

### flemish-vlarem-ii-1995 p-e5105981344cd985ee9aa7db (cited by lk-beb49ef9-9d52-4c4c-9ed2-9834f02e29ec)

```text
§ 1. Deze afdeling is alleen van toepassing op activiteiten die in de eerste klasse ingedeeld zijn van rubriek 53.5.2°, c), 53.6, 53.7, 53.8 en 53.12.
```

### flemish-vlarem-ii-1995 p-add271578a63200e28dfba34 (context by lk-beb49ef9-9d52-4c4c-9ed2-9834f02e29ec)

```text
§ 2. Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, is de aanleg van de volgende peilputten verplicht:
1° voor grondwaterwinningen uitsluitend uit freatische watervoerende lagen:
a) voor de schijf van 30001 m³ tot 1 miljoen m³ per jaar vergund debiet: één peilput per begonnen eenheid van 200.000 m³ per jaar vergund debiet;
b) voor de schijf van 1 miljoen of meer m³ per jaar vergund debiet: één peilput per begonnen eenheid van 500.000 m³ per jaar vergund debiet;
2° voor grondwaterwinningen uitsluitend uit afgesloten watervoerende lagen:
a) voor de schijf van 30.001 m³ tot 500.000 m³ per jaar vergund debiet: één peilput;
b) voor de schijf van 500.000 of meer m³ per jaar vergund debiet: één peilput per begonnen eenheid van 500.000 m³ per jaar vergund debiet met een maximum van drie peilputten;
3° voor grondwaterwinningen zowel uit freatische als uit afgesloten watervoerende lagen:
a) voor zowel de freatische watervoerende laag als de afgesloten watervoerende lagen wordt met toepassing van punt 1° en 2° het aantal peilputten vastgelegd;
b) onafhankelijk van het aantal peilputten dat met toepassing van punt a) verkregen wordt, moet er minimaal één peilput zijn met filters in de diepste watervoerende laag waaruit grondwater gewonnen wordt en alle bovenliggende watervoerende lagen;
4° voor grondwaterwinningen uit verschillende afgesloten watervoerende lagen:
a) voor elk van de afgesloten watervoerende lagen afzonderlijk worden met toepassing van punt 2° het aantal peilputten vastgelegd;
b) onafhankelijk van het aantal peilputten dat met toepassing van punt a) verkregen wordt, moet er minimaal één peilput zijn met filters in de diepste watervoerende laag waaruit grondwater gewonnen wordt en alle bovenliggende watervoerende lagen.
De peilputten worden aangelegd volgens de regels van het goede vakmanschap, vermeld in artikel 5.53.1.2, 5.53.2.1 en 5.53.2.2. Elke peilput wordt voorzien van peilbuizen met filters in de watervoerende laag waaruit grondwater gewonnen wordt en in alle daarboven gelegen watervoerende lagen. Als de peilbuizen in meerdere peilputten worden geïnstalleerd, worden de gesplitste peilputten maar als één peilput beschouwd bij het bepalen van het aantal peilputten. De ligging van de peilputten moet in overleg met een MER-deskundige in de discipline water, deeldomein geohydrologie als vermeld in artikel 6, 1°, d), 4), van het VLAREL, zo worden bepaald dat de afpompingskegel van de waterwinning in de aangesproken watervoerende laag en de invloed in de bovenliggende watervoerende lagen door meting bepaald kan worden. De diameter van de peilbuis in de watervoerende laag waaruit water gewonnen wordt, moet ook het nemen van waterstalen mogelijk maken.
```

### flemish-vlarem-ii-1995 p-070110455d009df6ac93da7e (context by lk-c13acc08-3737-4e12-88ab-5babd6f4b188)

```text
§5. Bemalingswater mag pas geloosd worden als dat conform de stappen van de bemalingscascade, vermeld in artikel 5.53.6.1.3, 5.53.6.1/1.3 en 5.53.6.5.2, is toegelaten.
Het te lozen bemalingswater dat voor de lozing niet ingedeeld is, voldoet aan de volgende voorwaarden:
1° de pH van het geloosde bemalingswater bedraagt niet meer dan 9 of niet minder dan 6,5. Voor de bepaling van de grenswaarden van de pH kan de natuurlijke pH van het grondwater, vermeld in artikel 2 van bijlage 2.4.1, die bij dit besluit is gevoegd, aangenomen worden als die pH meer dan 9 of minder dan 6,5 bedraagt;
2° het biochemische zuurstofverbruik in vijf dagen bij 20 °C in het geloosde bemalingswater bedraagt niet meer dan 25 milligram zuurstofverbruik per liter;
3° in het geloosde bemalingswater wordt 60 milligram per liter voor de zwevende stoffen niet overschreden.
Volumes groter dan 10 m³ per uur worden alleen geloosd in een openbare riolering die is aangesloten op een rioolwaterzuiveringsinstallatie, na de uitdrukkelijke toelating van de exploitant van die installatie.
```

### flemish-vlarem-ii-1995 p-a4f719620cb1b8ebb3676a11 (cited by lk-c13acc08-3737-4e12-88ab-5babd6f4b188)

```text
ART. 6.9.1.1. (vanaf 2024-10-06)
Grondwaterwinningen en boringen worden aangelegd, gewijzigd, verbouwd en geëxploiteerd volgens de regels van goed vakmanschap, die opgenomen zijn in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vermeld in bijlage 5.53.1, die bij dit besluit is gevoegd. Het uitvoeren van een boring, aanleggen of wijzigen van de putconstructie van een grondwaterwinning of de constructie in een boorgat, en buiten dienst stellen van een grondwaterwinning of boring mag vanaf 1 januari 2015 alleen gebeuren door een boorbedrijf, erkend volgens het VLAREL, voor de desbetreffende discipline, vermeld in artikel 6, 7°, a) van het voormelde besluit, als die activiteit niet uitgesloten is van het toepassingsgebied van een boorbedrijf, vermeld in artikel 6, 7°, a), van het voormelde besluit.
De toezichthouder wordt minimaal twee dagen vóór de start van de werkzaamheden op de hoogte gebracht dat boringen in het kader van de aanleg van de grondwaterwinningen, vermeld in het eerste lid, worden uitgevoerd.
De bepalingen van het tweede lid zijn van toepassing vanaf 1 juli 2025 voor grondwaterwinningen voor handpompen.
```

### flemish-vlarem-ii-1995 p-b98214dd7a96cf00315ddee4 (context by lk-c13acc08-3737-4e12-88ab-5babd6f4b188)

```text
ART 6.9.1.1quater. (vanaf 2024-10-06)
```

### flemish-vlarem-ii-1995 p-e3b915f8b49a954309af79ea (context by lk-c13acc08-3737-4e12-88ab-5babd6f4b188)

```text
§ 7. Ventilatie- en andere openingen zijn voorzien van roos­ters en/of vliegengaas.
```

### flemish-vlarem-ii-1995 p-3891b22d79b716bd4e93370d (cited by lk-c13acc08-3737-4e12-88ab-5babd6f4b188)

```text
ART. 6.9.0.1. (vanaf 2010-03-05)
Dit hoofdstuk is van toepassing op niet ingedeelde lozingen in grondwater, winning van grondwater en boringen.
```

### flemish-vlarem-ii-1995 p-06e50ffb12389ad913b211ba (context by lk-c13acc08-3737-4e12-88ab-5babd6f4b188)

```text
ART. 6.9.1.2. (vanaf 2010-03-05)
Het boorgat wordt bovenaan afgedicht om verontreiniging van de grondwaterlagen te voorkomen. Het is verboden om verschillende watervoerende lagen met elkaar in verbinding te brengen, zowel via meerdere filters in één boorgat als via de ruimte tussen de boorput en de wand van het boorgat. Het plaatsen van kleistoppen ter hoogte van de scheidende lagen of het cementeren van de ruimte tussen de ingebrachte buizen en de wand van het boorgat is verplicht.
BIJLAGE 4.2.5.2.(deel 2) (vanaf 2010-03-05)
Pesticiden
Organochloorpesticiden (OCP)
α-hexachloorcyclohexaan (alpha-HCH) | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
β-hexachloorcyclohexaan (ss-HCH) | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
γ-hexachloorcyclohexaan (gamma-HCH, lindaan) | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
δ-hexachloorcyclohexaan (delta-HCH) | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
aldrin | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
isodrin | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
dieldrin | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
endrin | 1000 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
telodrin | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
hexachloorbenzeen (HCB) | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
heptachloor | 500 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
heptachloorepoxide | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
α-endosulfan | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
β-endosulfan | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
endosulfansulfaat | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
```

### flemish-vlarem-ii-1995 p-00d2dad59d42dfd1eafaa7dc (context by lk-c2ca2bb2-b687-4122-ac3b-0499a7c49b0e)

```text
ART. 5.53.6.3.2. (vanaf 2008-05-21)
De exploitant van een grondwaterwinning, bedoeld in subrubriek 53.7 van de indelingslijst, maakt per periode van vijf jaren een rapport op met de volgende inhoud:
1° de beschrijving van de evolutie van de opgepompte debieten en overeenkomstige peilen in de productieputten en de peilputten over de afgelopen periode (ev. weergegeven in tijdsreeksen) alsook een evaluatie hiervan;
2° de beschrijving van de eventuele mogelijke vastgestelde invloeden op de bovengrondse eigendommen, zowel wat betreft stabiliteit van de grond als de mogelijke invloed op gewassen en het natuurlijk milieu;
3° bij grondwaterwinningen met vijf peilputten en meer, twee stijghoogtekaarten respectievelijk in de aangepompte watervoerende laag en de freatische watervoerende laag van de omgeving, opgemaakt op basis van de reële metingen, één met de hoogste en één met de laagste gemeten grondwaterstand.
De exploitant bezorgt een kopie van dit rapport aan de vergunningverlenende overheid alsook aan de afdeling van de Vlaamse Milieumaatschappij, bevoegd voor grondwater.
```

### flemish-vlarem-ii-1995 p-c2ca2bb2b687b1228c3b0499 (cited by lk-c2ca2bb2-b687-4122-ac3b-0499a7c49b0e)

```text
ART. 2.3.6.4. (vanaf 2008-08-01)
De sanering van het collectief te optimaliseren buitengebied gebeurt door middel van een gescheiden stelsel en binnen de timing zoals die in het uitvoeringsplan is bepaald.
Bij aanleg en heraanleg van een openbare riolering, ongeacht het gebied, moet een gescheiden stelsel worden aangelegd, tenzij anders bepaald in het uitvoeringsplan.
```

### flemish-vlarem-ii-1995 p-878ac20ba193d46bbf327089 (context by lk-c2ca2bb2-b687-4122-ac3b-0499a7c49b0e)

```text
ART. 4.2.2.3.2. (vanaf 2008-08-01)
In een gemeente waarvoor het gemeentelijk zoneringsplan definitief is vastgesteld, moet de lozing van bedrijfsafvalwater, dat geen gevaarlijke stoffen bevat, gelegen in het individueel te optimaliseren buitengebied, beantwoorden aan de voorwaarden van artikel 4.2.2.1.1.
```

### flemish-vlarem-ii-1995 p-0c16efa622a21cc35d4efaa5 (context by lk-c47525bf-329a-4925-ab9c-4a8bdcc775ca)

```text
48.2. | ...
48.3. | ...
49. | Verzorgingsinstellingen
49.1. | poliklinieken en woonzorgcentra die erkend zijn door de Vlaamse Gemeenschap conform artikel 38 van het Woonzorgdecreet van 15 februari 2019 | 3
49.2. | ziekenhuizen, erkend door de Vlaamse Gemeenschap met toepassing van het koninklijk besluit van 10 juli 2008 houdende coördinatie van de wet betreffende de ziekenhuizen en andere verzorgingsinrichtingen | 2 | G
49.3. | […] | 2 | G
50. | Zout (strooizout) opslagplaatsen van strooizout, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, van meer dan 20 ton | 2 | | | | A
51. | INGEPERKT GEBRUIK VAN GENETISCH GEMODIFICEERDE OF PATHOGENE ORGANISMEN In deze rubriek wordt verstaan onder risiconiveau het risiconiveau dat resulteert uit de analyse van de risico’s van het gebruik van genetisch gemodificeerde organismen of pathogene organismen op de gezondheid van de mens en op het leefmilieu, volgens de voorschriften van afdeling 5.51.3 van dit besluit.
51.1. | genetisch gemodificeerde organismen (ggo’s): inrichtingen voor activiteiten, waarbij organismen genetisch worden gemodificeerd, of waar dergelijke genetisch gemodificeerde organismen worden gekweekt, opgeslagen, getransporteerd, vernietigd, verwijderd of anderszins gebruikt
Uitzondering: Deze rubriek is niet van toepassing op inrichtingen: - waar micro-organismen ontstaan door de aanwending van technieken of methoden van genetische modificatie, die opgesomd staan in bijlage 1.5.1.1.B van dit besluit; - waar ingeperkt gebruik plaatsvindt van uitsluitend typen van genetisch gemodificeerde micro-organismen (ggm’s) die op basis van de criteria van bijlage 1.5.1.2.A van dit besluit onschadelijk zijn voor de menselijke gezondheid en het milieu, opgesomd in bijlage 1.5.1.2.B van dit besluit; - waar de opslag, de kweek, het transport, de vernietiging, de verwijdering of het gebruik plaatsvindt van genetisch gemodificeerde organismen die op de markt zijn gebracht overeenkomstig richtlijn 2001/18/EG of krachtens andere communautaire wetgeving die voorziet in een specifieke milieurisicobeoordeling die vergelijkbaar is met die van richtlijn 2001/18/EG, op voorwaarde dat het ingeperkte gebruik in overeenstemming is met de voorwaarden die eventueel aan de toestemming of vergunning tot op de markt brengen zijn verbonden.
1° | inrichtingen voor activiteiten van risiconiveau 1 | 3
2° | inrichtingen voor activiteiten van maximaal risiconiveau 2 | 1 | G | N
3° | inrichtingen voor activiteiten van maximaal risiconiveau 3 | 1 | G | A | M2
4° | inrichtingen voor activiteiten van maximaal risiconiveau 4 | 1 | G | A | M2
51.2. | Pathogene organismen
andere inrichtingen dan de inrichtingen, vermeld in rubriek 51.1, voor activiteiten waarbij doelbewust pathogene organismen worden gekweekt, opgeslagen, getransporteerd, vernietigd, verwijderd of anderszins gebruikt :
1° | inrichtingen voor activiteiten van maximaal risiconiveau 2 | 1 | G | N
2° | inrichtingen voor activiteiten van maximaal risiconiveau 3 | 1 | G | A | M2
3° | inrichtingen voor activiteiten van maximaal risiconiveau 4 | 1 | G | A | M2
52. | Indirecte lozingen in grondwater Uitzonderingen: 1° indirecte lozingen in grondwater waarvoor een toelating verleend is of een melding met aktename gedaan is overeenkomstig het besluit van de Vlaamse Regering van 14 juli 2023 houdende reglementering inzake de kwaliteit en de productie, de levering en het gebruik van teruggewonnen water; 2° op voorwaarde dat de wettelijke bepalingen worden toegepast: a) de uitspreiding van meststoffen en pesticiden; b) de injectie van kooldioxidestromen met het oog op opslag in geologische formaties die door hun aard blijvend ongeschikt zijn voor andere doeleinden; c) het terugvoeren van bij de winning van aardwarmte opgepompt water in hetzelfde geothermische reservoir.
```

### flemish-vlarem-ii-1995 p-e81a5ebb6b77c37ef6410193 (cited by lk-c47525bf-329a-4925-ab9c-4a8bdcc775ca)

```text
52.1. | handelingen binnen de waterwingebieden en de beschermingszone type I, II of III
52.1.1. | indirecte lozing in grondwater:
1° | indirecte lozing van huishoudelijk afvalwater in grondwater | 2 | W
2° | indirecte lozing van bedrijfsafvalwater in grondwater | 1 | M,W | A | M2 | O
52.1.2. | binnen de beschermingszones type III: niet elders ingedeelde handelingen die krachtens artikel 3 van het besluit van de Vlaamse Regering van 27 maart 1985 houdende reglementering van de handelingen binnen de waterwingebieden en de beschermingszones verboden zijn binnen de beschermingszones type II | 2 | W | | | A
52.2. | handelingen buiten de waterwingebieden en de beschermingszones type I, II of III: Uitzondering: 1° indirecte lozing van huishoudelijk afvalwater in grondwater is niet ingedeeld. 2° indirecte lozing van bedrijfsafvalwater in grondwater | 2 | W | | | O
53. | Winning van grondwater (De hierna vermelde debieten betreffen de totale capaciteit van alle grondwaterwinningen die samen met andere inrichtingen als een geheel moet worden beschouwd overeenkomstig de definitie van milieutechnische eenheid, vermeld in artikel 1.1.2 van van dit besluit.) Uitzondering: De hierna vermelde inrichtingen die buiten beschermingszone type III liggen zijn niet ingedeeld: a. een grondwaterwinning waaruit het water uitsluitend met een hand-, voet-, of neuspomp wordt opgepompt b. een grondwaterwinning tot maximaal 150 m³ per jaar, waarvan het water uitsluitend voor huishoudelijke doeleinden wordt gebruikt; c. een bemaling met een netto opgepompt debiet van maximaal 150 m³ per jaar, noodzakelijk om een van de volgende activiteiten uit te voeren: 1) het gebruik of de exploitatie van constructies of terreinen mogelijk maken of houden; 2) onderhoudswerken uitvoeren aan die constructies die op het terrein aanwezig zijn, en voor andere toepassingen dan de toepassingen die ingedeeld zijn in rubriek 53.5, 1°, of 53.5, 2°, van de indelingslijst; d. een bemaling die technisch noodzakelijk is voor de volledige verwezenlijking van werken of de aanleg van nutsvoorzieningen, of die uitgevoerd wordt in het kader van een archeologisch vooronderzoek als vermeld in en conform het Onroerenderfgoeddecreet van 12 juli 2013, met inbegrip van het opnieuw in de ondergrond brengen van bemalingswater, met een opgepompt debiet van minder dan 1000 m³ per dag en minder dan 10.000 m³ per jaar en een verlaging van het grondwaterpeil tot maximaal vier meter onder het maaiveld gedurende een periode van maximaal veertien dagen na de opstart van de bemaling. Het nuttige gebruik tot 5000 m³ bemalingswater per jaar is inbegrepen in deze uitzondering.
| De hierna vermelde inrichtingen zijn niet ingedeeld, ongeacht de ligging in beschermingszone type III: een drainering bij particuliere wooneenheden uitvoeren of ter naleving van wettelijke verplichtingen voor de exploitatie van inrichtingen of voor de exploitatie van openbare wegen (met inbegrip van tunnels) of infrastructuur voor openbaar vervoer
53.1. | aanleg en exploitatie van een grondwaterwinning, met inbegrip van het weer in de ondergrond brengen van grondwater in dezelfde watervoerende laag en het nuttige gebruik tot maximaal 5000 m³ grondwater, voor de uitvoering van:
| 1° proefbemalingen gedurende minder dan één maand; | 3
| 2° proefpompingen voor andere grondwaterwinningen dan bemalingen gedurende minder dan drie maanden. | 3
53.2. | bemaling die technisch noodzakelijk is voor de verwezenlijking van werken of de aanleg van nutsvoorzieningen, allebei met inbegrip van het weer in de ondergrond brengen van bemalingswater en het nuttige gebruik tot maximaal 5000 m³ bemalingswater per jaar:
1° | met een netto opgepompt volume per IIOA van maximaal 30.000 m3 | 3
2° | met een netto opgepompt volume per IIOA van meer dan 30.000 m3 en maximaal 180.000 m³, en
a) | de verlaging van het grondwaterpeil wordt beperkt tot maximaal vier meter onder het maaiveld, en
| 1° het netto opgepompt volume per dag bedraagt maximaal 1000 m³; | 3
| 2° het netto opgepompt volume per dag bedraagt meer dan 1000 m³; | 2 | W, T | N
b) | de verlaging van het grondwaterpeil bedraagt minstens voor een deel van de bemaling meer dan vier meter onder het maaiveld | 2 | W, T | N
| 3° | met een netto opgepompt volume per IIOA van meer dan 180.000 m³ | 1 | W, T | N
53.3. | drainering om het gebruik of de exploitatie van gronden of terreinen mogelijk te maken of te houden, met inbegrip van herinfiltratie en lozing van drainagewater. Als het gedraineerde grondwater niet gravitair wordt afgevoerd, geldt naargelang de toepassing rubriek 53.2, 53.5, 53.8, 53.10 of 53.11, en niet rubriek 53.3.
```

### flemish-vlarem-ii-1995 p-3d162f367b04abe444413af8 (context by lk-c47525bf-329a-4925-ab9c-4a8bdcc775ca)

```text
1° een drainering voor landbouwdoeleinden op aaneengesloten percelen met een oppervlakte van 50 ha of meer | 1
2° andere bestaande drainering dan de drainering, vermeld in punt 1° | 3
3° andere historische drainering dan de drainering, vermeld in punt 1° en punt 2° | 3 | | N
4° nieuwe drainering, die minstens gedeeltelijk in of op een afstand van minder dan 500 meter van speciale beschermingszones of het Vlaams Ecologisch Netwerk of "valleigebied" of "vallei- en brongebied" ligt | 2
5° andere drainering, dan de drainering, vermeld in punt 1°, punt 2°, punt 3° en punt 4° | 3
53.4. | ...
53.5. | bemaling noodzakelijk om: 1) het gebruik of de exploitatie van constructies of terreinen mogelijk te maken of te houden; 2) onderhoudswerken uit te voeren aan de constructies die op het terrein aanwezig zijn.
In deze rubriek is inbegrepen: het nuttige gebruik van bemalingswater tot maximaal 5000 m³ per jaar en het weer in de ondergrond brengen van bemalingswater. De bemaling is noodzakelijk voor:
1° | de exploitatie van openbare wegen (met inbegrip van tunnels) of infrastructuur voor openbaar vervoer
| a) met een netto opgepompt debiet van maximaal 30.000 m³ per jaar | 3
| b) met een netto opgepompt debiet van meer dan 30.000 m³ per jaar; | 2 | W
2° | de waterbeheersing van mijnverzakkingsgebieden, ook als dat water wordt gebruikt voor de openbare watervoorziening, als de diepte van de waterwinning:
| | a) minder dan 10 m bedraagt, met een opgepompt debiet van maximaal 5000 m3 per jaar; | 3
| | b) minder dan 10 m bedraagt, met een opgepompt debiet van meer dan 5000 m3 per jaar tot en met 30.000 m3 per jaar; | 2 | W | N
| | c) 10 m of meer bedraagt, of met een opgepompt debiet van meer dan 30.000 m3 per jaar; | 1 | W | N
| 3° | voor andere doeleinden dan de doeleinden, vermeld in punt 1° en 2°
| | a) met een netto opgepompt debiet van meer dan 150 m³ per jaar tot maximaal 5000 m³ per jaar; | 3
| | b) met een netto opgepompt debiet van meer dan 5000 m3 per jaar tot en met 30.000 m3 per jaar; | 2 | W | N
| | c) met een netto opgepompt debiet van meer dan 30.000 m3 per jaar | 1 | W | N
53.6. | aanleg en exploitatie van een grondwaterwinning die gebruikt wordt voor thermische energieopslag in watervoerende lagen, met inbegrip van terugpompingen en het nuttige gebruik van het spuiwater:
```

### flemish-vlarem-ii-1995 p-6c38d5718d72e9ec632f8207 (context by lk-c7305b85-b891-4177-aae5-3b60c9e62d0e)

```text
12 | monitoring van biologische vloeistoffen, uitscheidingen, afscheidingen | optioneel | optioneel | optioneel
BIJLAGE 5.51.3. (vanaf 2006-08-01)
Deel 1
A elementen van de evaluatie
1° Als mogelijke affecten moeten worden beschouwd:
a) ziekten bij de mens, met inbegrip van allergene of toxische effecten;
b) ziekten bij dier of plant;
c) schadelijke effecten als gevolg van de onmogelijkheid om een ziekte te behandelen of over een doeltreffende profylaxe te beschikken
d) schadelijke effecten als gevolg van vestiging of verspreiding in het milieu;
e) schadelijke effecten als gevolg van de natuurlijke overdracht van geïnsereerd genetisch materiaal naar andere organismen.
2° De in artikel 5.51.3.1 bedoelde analyse moet worden gebaseerd op:
a) de vaststelling van alle potentieel schadelijke effecten, met name die welke veroorzaakt worden door:
1° het recipiënte organisme;
2° het geïnsereerde genetisch materiaal (afkomstig van het donororganisme);
3°de vector;
4° het als donor fungerende organisme (zolang het als donor fungerende organisme bij de activiteit zelf wordt gebruikt);
5° het resulterende GGO;
b)° de aard van de activiteit;
c)° de ernst van de potentieel schadelijke effecten;
d)° de kans dat de mogelijke effecten zich werkelijk voordoen.
```

### flemish-vlarem-ii-1995 p-c7305b85b89161777ae53b60 (cited by lk-c7305b85-b891-4177-aae5-3b60c9e62d0e)

```text
B Procedure
1° Bij wijze van eerste stap in het analyseproces moeten de schadelijke eigenschappen van het recipiënte organisme en, indien nodig, van het als donor fungerende organisme, de schadelijke effecten die verband houden met de vector of het geïnsereerde materiaal, met inbegrip van elke wijziging van de actuele eigenschappen van het recipiënte organisme, worden vastgesteld.
2° In het algemeen zullen enkel de GGO’s die voldoen aan de criteria van classificatie opgenomen in bijlage 5.51.3 deel 2, tot risicoklasse 1 gerekend worden.
3° Alvorens kennis te nemen van de voor de aanwending van deze procedure nodige informatie, kan de gebruiker bijlage 5.51.3, deel 3 en bijlage 5.51.3, deel 4 van dit besluit, in aanmerking nemen. Deze laatste bijlage neemt de relevante communautaire wetgeving in aanmerking, in het bijzonder richtlijn 2000/54/EG van het Europees Parlement en de Raad van 18 september 2000 (1), evenals internationale of nationale classificatiesystemen (bv. Die van de WHO, het NIH enz.) zoals gewijzigd in het licht van nieuwe wetenschappelijke gegevens en de vooruitgang van de techniek. In de bijlagen worden organismen ingedeeld in vier risicoklassen die als leidraad kunnen worden gebruikt bij de indeling van de activiteiten met ingeperkt gebruik in vier risiconiveaus als bedoeld in artikel 5.51.3.1. De bedoelde classificatiesystemen geven slechts een voorlopige indicatie van het risiconiveau van de activiteit en de ter zake te nemen inperkings- en controlemaatregelen.
4° Het omschrijven van de gevaren, uitgevoerd overeenkomstig punt 1 tot en met 3, moet leiden tot identificatie van het aan de GGO’s en/of pathogenen verbonden risiconiveau.
5° Vervolgens moeten op basis van de aan de GGO’s en/of pathogenen verbonden risiconiveaus inperkings- en andere beschermingsmaatregelen worden gekozen, waarbij de volgende zaken in acht moeten worden genomen:
a) de kenmerken van het milieu dat aan de GGO’s en/of pathogenen kan worden blootgesteld (bijvoorbeeld of in het milieu dat aan de GGO’s en/of pathogenen kan worden blootgesteld, levende wezens voorkomen waarvan bekend is dat zij schade kunnen ondervinden van de micro-organismen die bij het ingeperkt gebruik worden ingezet);
b) de kenmerken van de activiteiten (bijvoorbeeld de aard en de omvang daarvan);
c) alle niet-standaardactiviteiten (bijvoorbeeld het inenten van dieren met GGO’s en/of pathogenen, apparaten die aërosols kunnen produceren).
De inachtneming van de punten a) tot en met c) voor de specifieke activiteit kan de aan de GGO’s en/of pathogenen verbonden risiconiveaus als omschreven in punt 4 verhogen, verlagen of ongewijzigd laten.
6° De volgens voorgaande beschrijving uitgevoerde analyse leidt uiteindelijk tot het onderbrengen van de activiteit onder een van de in artikel 5.51.3.1, § 2, omschreven risiconiveaus.
7° De definitieve indeling van het ingeperkt gebruik moet worden bevestigd door middel van een toetsing van de afgerond analyse, bedoeld in artikel 5.51.3.1.
Nota: (1) PB L 262 van 17.10.2000, blz. 21 A Micro-organismen.
(verv. B.V.R. 6 februari 2004, art. 10, I: 1 april 2004)]
```

### flemish-vlarem-ii-1995 p-bf639296fe836e07187147e4 (context by lk-c7305b85-b891-4177-aae5-3b60c9e62d0e)

```text
ART. 4.1.6.4. (vanaf 2009-03-01)
...
```

### flemish-vlarem-ii-1995 p-2004d9b3c754b0decca56af1 (context by lk-ca022fc5-1bd7-45aa-a53b-02b3a7c49b24)

```text
ART. 6.5.3.4. (vanaf 2009-03-01)
Voor zover er een risico van oplichting van de houder ten gevolge van een onderdompeling in (grond)water bestaat, dient de houder stevig en onvervormbaar bevestigd aan een fundering of ballast waarvan het gewicht groter is dan de grootst mogelijk optredende opwaartse kracht.
```

### flemish-vlarem-ii-1995 p-ca022fc51bd765aac53b02b3 (cited by lk-ca022fc5-1bd7-45aa-a53b-02b3a7c49b24)

```text
ART. 6.5.3.5. (vanaf 2009-03-01)
De houder moet afhellen onder een helling van minstens 1cm/m in de richting van het mangat of de vul- of peilopening. Van zodra de waterinhoud van de houder gelijk is aan of groter is dan 3.000 liter moet een mangat aanwezig zijn met een opening waarvan de ingeschreven cirkel een diameter van ten minste 0,50 m heeft.
BIJLAGE 4.8. (vanaf 2009-03-01)
...
BIJLAGE 5.16.4. (vanaf 2009-03-01)
...
```

### flemish-vlarem-ii-1995 p-3367e0e06712d3d70eb3fd35 (context by lk-ca022fc5-1bd7-45aa-a53b-02b3a7c49b24)

```text
ART. 6.1.0.3. (vanaf 2009-06-25)
```

### flemish-vlarem-ii-1995 p-d39c921b1966fad187a5c447 (context by lk-cdf3b74b-d27d-4ae5-aea7-2c8fb1bb8434)

```text
§2 ...
```

### flemish-vlarem-ii-1995 p-284b0a5087c1acc8ee9a0d63 (cited by lk-cdf3b74b-d27d-4ae5-aea7-2c8fb1bb8434)

```text
ART. 5.53.6.1.1. (vanaf 2025-04-08)
De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.2 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-052c41a519fa0dac1bcb47a5 (context by lk-cdf3b74b-d27d-4ae5-aea7-2c8fb1bb8434)

```text
ART. 5.53.6.1.2. (vanaf 2025-04-08)
```

### flemish-vlarem-ii-1995 p-4159ba1181a172f86de7bf39 (context by lk-cdf3b74b-d27d-4ae5-aea7-2c8fb1bb8434)

```text
§5. De pompen van een bemaling worden zodanig automatisch gestuurd dat het grondwaterpeil niet verder wordt verlaagd dan nodig is om de noodzakelijke verlaging van het grondwaterpeil te bereiken.
Er wordt gestuurd op het grondwaterpeil in de pompput of verzamelput, of op het grondwaterpeil in aparte peilputten.
Bij retourbemalingen mag het technisch minimaal noodzakelijke debiet voor de werking van de retour opgepompt worden.
Om vorstschade te vermijden, mag het hiervoor technisch noodzakelijke minimale debiet verpompt worden.
De noodzakelijke verlaging wordt per bouwfase bepaald en de regeling van de peilsturing wordt bijgesteld naargelang van de vordering van de bouwwerken.
Voor activiteiten die voor 1 juli 2025 zijn vergund of waarvan akte genomen is, gelden de bepalingen van deze paragraaf vanaf 1 juli 2026.
```

### flemish-vlarem-ii-1995 p-1c2759759b4315dd5594c710 (cited by lk-cdf3b74b-d27d-4ae5-aea7-2c8fb1bb8434)

```text
ART 5.53.6.1.3. (vanaf 2025-04-08)
```

### flemish-vlarem-ii-1995 p-2cafc00278df0126aa3c5101 (context by lk-cdf3b74b-d27d-4ae5-aea7-2c8fb1bb8434)

```text
§1. Om het effect van de bemaling op de grondwatervoorraad zo veel mogelijk te beperken, wordt een bemalingscascade toegepast waarin in volgorde van prioritering de volgende stappen worden toegepast:
1° stap 1: het beperken van het onttrokken volume bemalingswater als vermeld in paragraaf 2;
2° stap 2: het nuttige gebruik van bemalingswater als vermeld in paragraaf 3;
3° stap 3: het lozen van bemalingswater in oppervlaktewater, in een kunstmatige afvoerweg voor hemelwater of in het gedeelte van de gescheiden riolering dat bestemd is voor de afvoer van hemelwater, vermeld in paragraaf 4;
4° stap 4: het lozen van bemalingswater in de openbare riolering, vermeld in paragraaf 5.
```

### flemish-vlarem-ii-1995 p-fb9904cf6cac8210dfd71c00 (cited by lk-cdf3b74b-d27d-4ae5-aea7-2c8fb1bb8434)

```text
§2. Het netto onttrokken volume bemalingswater wordt maximaal beperkt of maximaal weer in de ondergrond gebracht, telkens door gebruik te maken van de beste beschikbare technieken. Bemalingswater weer in de ondergrond brengen is mogelijk door te retourneren via retourputten in de watervoerende laag waaruit het is onttrokken, of door het bemalingswater te infiltreren via een infiltratievoorziening zoals een infiltratieput, een infiltratiebekken of een infiltratiegracht. Het weer in de ondergrond brengen veroorzaakt geen wateroverlast voor derden.
Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, voldoet het bemalingswater dat weer in de ondergrond wordt ingebracht, aan:
1° de milieukwaliteitsnormen voor grondwater voor ongewenste stoffen, voor toxische stoffen en voor de pH, vermeld in artikel 2.4.1.1, §2, eerste lid, van dit besluit;
2° de richtwaarde voor grondwater, vermeld in bijlage II van het VLAREBO-besluit van 14 december 2007, als er voor de stof geen milieukwaliteitsnorm gedefinieerd is conform artikel 2.4.1.1, §2, eerste lid, van dit besluit;
3° voor gevaarlijke stoffen, als een waarde voor de stof ontbreekt als vermeld in punt 1° en 2°: de rapportagegrens voor grondwater volgens de referentiemeetmethode.
Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, mag:
1° bemalingswater met een geleidbaarheid bij 20 °C hoger dan 1600 μS/cm alleen weer in de ondergrond gebracht worden als het ontvangende grondwater dezelfde of een hogere geleidbaarheid heeft;
2° bemalingswater met een chlorideconcentratie hoger dan 250 mg/l alleen weer in de ondergrond gebracht worden als het ontvangende grondwater dezelfde of een hogere chlorideconcentratie heeft.
Voor bestaande ingedeelde inrichtingen of activiteiten geldt een nieuwe, strengere waarde als vermeld in het tweede lid, na achttien maanden. Die termijn begint te lopen vanaf de datum van de publicatie van de nieuwe waarden. Onder bestaande ingedeelde inrichtingen of activiteiten worden de ingedeelde inrichtingen of activiteiten verstaan die vergund zijn, waarvan akte genomen is, waarvoor een melding is gedaan, of waarvoor een aanvraag van een omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit is ingediend voor de publicatie van de nieuwe waarde.
Tenzij het anders vermeld is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, wordt, als het bemalingswater voldoet aan de kwaliteitsvereisten, vermeld in het tweede en derde lid, minstens een gedeelte van het bemalingswater, afkomstig van bemalingen die gekoppeld zijn aan een bouwput die langer actief zijn dan dertig dagen, weer in de ondergrond gebracht als er een infiltratievoorziening aangebracht kan worden, op openbaar domein of op terreinen van de werf, die bereikt kan worden via openbaar domein of via terrein van de werf met een leiding van maximaal 200 meter vanaf de locatie waar de bemalingspomp staat.
Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, wordt de afstand, vermeld in het vijfde lid, verhoogd tot 500 meter voor bemalingen die gekoppeld zijn aan een bouwput die in klasse 1 ingedeeld zijn en die langer dan zes maanden actief zijn.
Tenzij het anders bepaald is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, wordt, als het bemalingswater voldoet aan de kwaliteitsvereisten, vermeld in het tweede en derde lid, bij de delen van de bemalingsinstallatie voor een bouwput die langer actief is dan dertig dagen waarbij de maximale verlaging van het grondwaterpeil meer dan zes meter onder het maaiveld bedraagt, het bemalingswater voor minimaal 75% van het onttrokken debiet weer in de ondergrond gebracht.
Het vijfde, zesde en zevende lid zijn niet van toepassing op activiteiten die voor 1 juli 2025 vergund zijn of waarvan akte genomen is, en die uiterlijk zijn opgestart op 31 december 2026.
```

### flemish-vlarem-ii-1995 p-086976b085a6314103af797c (context by lk-cdf3b74b-d27d-4ae5-aea7-2c8fb1bb8434)

```text
§3. Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, kan het gedeelte van het bemalingswater dat niet opnieuw in de ondergrond gebracht wordt, nuttig gebruikt worden, behalve het deel van het bemalingswater dat afkomstig is van bemalingsfilters of onttrekkingspunten die hetzij volledig of gedeeltelijk liggen op, hetzij op een afstand van minder dan 20 meter liggen van een perceel dat aan minstens een van de volgende voorwaarden voldoet:
1° het perceel behoort tot een risicogrond als vermeld in het Bodemdecreet van 27 oktober 2006, tenzij er voor de betreffende risicoactiviteit een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 is uitgevoerd;
2° voor het perceel is een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 uitgevoerd;
3° op het perceel heeft zich een schadegeval voorgedaan als vermeld in het VLAREBO-besluit van 27 oktober 2006;
4° op minstens een deel van het perceel zijn door de overheid voorwaarden of beperkende maatregelen voor het gebruik van grondwater afgekondigd vanwege de vermoedelijke of aangetoonde aanwezigheid van verontreinigende stoffen.
Tenzij de bepalingen van het besluit van de Vlaamse regering van 13 december 2002 houdende reglementering inzake de kwaliteit en levering van water, bestemd voor menselijke consumptie, worden nageleefd, voorziet de exploitant aan elk aftappunt in duidelijke signalisatie dat het water niet bestemd is voor menselijke consumptie.
De exploitant neemt bij het beschikbaar stellen van bemalingswater alle mogelijke maatregelen om bijkomende hinder te voorkomen. Er wordt in aftappunten voorzien op veilig bereikbare plaatsen. Als een motorvoertuig wordt gebruikt om bemalingswater te transporteren, gebeurt het aftappen niet voor 7 uur en niet na 19 uur, en ook niet op zon- en feestdagen, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit. De uren waarop bemalingswater beschikbaar gesteld wordt, worden duidelijk geafficheerd bij het aftappunt.
```

### flemish-vlarem-ii-1995 p-df5211b697bf0147f795cc1b (context by lk-d0738024-aea3-4d32-a4d4-e5b0c9e62d14)

```text
§ 2. Onderstaande stoffen/stofgroepen dienen maximaal te worden vervangen :
1° alkylfenolethoxilaten.
2° PAK houdende minerale oliën.
3° natriumhypochloriet voor bleektoepassingen, met uitzondering voor hoge witheidseisen en gevoelige weefsels (acryl).
4° cadmium houdende pigmenten.
5° chloorhoudende carriers : vb. 1,2 dichloorbenzeen; 1,2,4 trichloorbenzeen; dichloortolueen.
```

### flemish-vlarem-ii-1995 p-d0738024aea3cd3244d4e5b0 (cited by lk-d0738024-aea3-4d32-a4d4-e5b0c9e62d14)

```text
§ 3. Onderstaande stoffen mogen niet gebruikt worden :
1° kankerverwekkende azo-kleurstoffen en azo-kleurstoffen die onder reductieve omstandigheden kankerverwekkende aromatische amines afsplitsen.
2° pentachloorfenol (PCP) houdende kleurstoffen
3° Cr VI voor oxidatie van zwavel en kuipkleurstoffen.
4° arseen, pentachloorfenol en organotinverbindingen voor rotwerende, motwerende en antimijtbehandelingen.
5° ethyleendiaminetetraazijnzuur (EDTA) en diethyleentriaminepentaazijnzuur (DTPA) voor het ontharden van proceswater.
6° distearyldimethylammoniumchloride (DSDMAC), di(geharde talk)dimethylammoniumchloride (DHTDMAC) en bis (gehydrogeneerde talkalkyl) dimethylammoniumchloride (DTDMAC).
```

### flemish-vlarem-ii-1995 p-1f30ead0ad14996071444017 (context by lk-d0738024-aea3-4d32-a4d4-e5b0c9e62d14)

```text
§ 4. Procesbaden met broomhoudende vlamvertragers of antimoon mogen niet worden geloosd.
```

### flemish-vlarem-ii-1995 p-abe1c419dcdd3e2b1f23129a (context by lk-d15624e2-ede4-4f25-a8f7-4c11c9e62d17)

```text
ART. 4.2.8.4.1. (vanaf 2010-03-05)
...
```

### flemish-vlarem-ii-1995 p-d15624e2ede4cf25c8f74c11 (cited by lk-d15624e2-ede4-4f25-a8f7-4c11c9e62d17)

```text
ART. 5.9.4.3. (vanaf 2010-03-05)
Het is verboden varkenshouderijen te exploiteren, indien zij gelegen zijn :
1° geheel of gedeeltelijk in een waterwingebied en/of een beschermingszone type I, II of III;
2° geheel of gedeeltelijk in een gebied ander dan agrarische gebieden.
```

### flemish-vlarem-ii-1995 p-84a2a056303b4e3e08c6dade (context by lk-d15624e2-ede4-4f25-a8f7-4c11c9e62d17)

```text
ART. 5.9.4.4. (vanaf 2010-03-05)
Tussen elke stal en/of opslag van vaste dierlijke mest of mengmest van de inrichting gelegen in agrarisch gebied enerzijds en elk op het gewestplan aangegeven woonuitbreidingsgebied, natuurgebied met wetenschappelijke waarde of natuurreservaat, gebied voor verblijfsrecreatie en woongebied ander dan een woongebied met een landelijk karakter en ten opzichte van elk in het bosdecreet van 13 juni 1990 aangegeven bosreservaat anderzijds, moet in functie van het aantal varkens dat in de inrichting wordt gehouden, uitgedrukt in varkenseenheden, en van het overeenkomstig artikel 5.9.4.2 voor de inrichting berekend aantal waarderingspunten, ten minste de volgende afstand bestaan :
Waarderingspunten, toegekend aan de inrichting | Minimale afstand in meter bij volgend aantal varkenseenheden
van 100 tot 500 | van 501 tot 1050 | van 1051 tot 1575 | van 1576 tot 2100 | van 2101 tot 2625 | meer dan 2625
< 50 | 250 | 300 | 350 | verbod | verbod | verbod
50 -100 | 200 | 225 | 250 | 300 | 350 | 400
101 - 150 | 100 | 150 | 200 | 250 | 300 | 350
151 - 200 | 50 | 100 | 150 | 200 | 250 | 300
> 200 | 50 | 50 | 100 | 150 | 200 | 300
voor de toepassing van voormelde bepalingen wordt :
- één zeug inclusief biggen gelijkgesteld aan 2,5 varkenseenheden;
- een ander varken > 10 weken gelijkgesteld aan 1 varkenseenheid.
```

