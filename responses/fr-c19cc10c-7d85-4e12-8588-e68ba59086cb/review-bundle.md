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
  "seconds": 14.4,
  "detail": "run by the remote factory executor at d0edce4dbbd2e876ee0fc6a58230a364218e2265"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.4,
  "detail": "run by the remote factory executor at d0edce4dbbd2e876ee0fc6a58230a364218e2265"
 }
]
```

## lk-060ed2d4-19d0-40d9-9d48-ca2d7cfbd088

- inputSha256: `769d744cf4d064bd765a810209dfdee5019de66c7a085a72a9a7b884e535507d`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995-codex-2026-12-13/p-b0b6ffa160c0c2ee06a933d6 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-60c08c22d6f7ea1d47f31e3d (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-9cc7bd580decffd86f33ddef (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-29d2d7beb1c19ebd1607500f (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-1fa3e0a0ec8802f8a57443a8 (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-50dc06c0a5bf03a117b989af (context), flemish-vlarem-ii-1995/p-447ba3d0307c36d2eeb1000f (context), flemish-vlarem-ii-1995/p-6a97b8d51be813ee378a00cc (cited), flemish-vlarem-ii-1995/p-aa8a2f03cb23065d2cd62f5a (context), flemish-vlarem-ii-art-1-1-2-2026-12-11/p-e4db1db6bd81d71a385fdb6b (context), flemish-vlarem-ii-art-1-1-2-2026-12-11/p-fcbe9ecd1fb5d2229cbb1f0a (cited), flemish-vlarem-ii-art-1-1-2-2026-12-11/p-0d40bdfad6eadde8b8581959 (context), flemish-vlarem-ii-1995/p-4a30d9fa6b37e3d2e557c4bb (context), flemish-vlarem-ii-1995/p-48da6d7684e6d9148a1ac489 (cited), flemish-vlarem-ii-1995/p-1d26ed08da7f0a08e7467395 (context), flemish-vlarem-amendment-2022-06-24/p-6d85906538db1e4d1ff7246c (context), flemish-vlarem-amendment-2022-06-24/p-a58ddaa99651b5ec841901b7 (cited), flemish-vlarem-amendment-2022-06-24/p-c2f89c0ea8c39bb1ee3ca19e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-060ed2d4-19d0-40d9-9d48-ca2d7cfbd088","kind":"definition","title":"VLAREM II art. 1.1.2, water definitions (in force; version from 12 December 2026): the groundwater lowering for a dewatering (verlaging van het grondwaterpeil bij een bemaling) is the minimum lowering needed to carry out the intended work, set at 0.5 metre below the intended excavation level of the construction pit or trench","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-60c08c22d6f7ea1d47f31e3d","versionStart":"2026-12-12","quote":"ART. 1.1.2. (vanaf 2026-12-12)"},{"id":"e2","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-1fa3e0a0ec8802f8a57443a8","versionId":"1533300","versionStart":"2026-12-12","quote":"- \"verlaging van het grondwaterpeil bij een bemaling\": minimale verlaging van het grondwaterpeil om de beoogde werkzaamheden te kunnen uitvoeren, vastgelegd op 0,5 meter onder het beoogde uitgravingspeil van de bouwput of -sleuf;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6a97b8d51be813ee378a00cc","versionStart":"2026-11-03","versionEnd":"2026-12-10","quote":"- \"verlaging van het grondwaterpeil bij een bemaling\": minimale verlaging van het grondwaterpeil om de beoogde werkzaamheden te kunnen uitvoeren, vastgelegd op 0,5 meter onder het beoogde uitgravingspeil van de bouwput of -sleuf;"},{"id":"e4","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-11","passageId":"p-fcbe9ecd1fb5d2229cbb1f0a","versionId":"1553446","versionStart":"2026-12-11","versionEnd":"2026-12-11","quote":"- \"verlaging van het grondwaterpeil bij een bemaling\": minimale verlaging van het grondwaterpeil om de beoogde werkzaamheden te kunnen uitvoeren, vastgelegd op 0,5 meter onder het beoogde uitgravingspeil van de bouwput of -sleuf;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-48da6d7684e6d9148a1ac489","versionStart":"2026-11-03","versionEnd":"2026-12-10","quote":"ART. 1.1.2. (vanaf 2026-11-03 tot 2026-12-10)"},{"id":"e6","sourceId":"flemish-vlarem-amendment-2022-06-24","passageId":"p-a58ddaa99651b5ec841901b7","quote":"Artikel 2. ( 26/11/2022 - ... )"},{"id":"e7","sourceId":"flemish-vlarem-amendment-2022-06-24","passageId":"p-a58ddaa99651b5ec841901b7","quote":"\"ALGEMEEN\" worden de volgende definities toegevoegd:\n\"- \"verlaging van het grondwaterpeil bij een bemaling\": minimale verlaging van het grondwaterpeil om de beoogde werkzaamheden te kunnen uitvoeren, vastgelegd op 0,5 meter onder het beoogde uitgravingspeil van de bouwput of -sleuf;"}],"actor":{"text":"A contractor planning or running a construction dewatering for a pit or trench.","evidenceIds":["e2"]},"action":{"text":"Takes as the groundwater lowering of a dewatering the minimum lowering needed for the intended work, fixed at 0.5 m below the intended excavation level of the construction pit or trench.","evidenceIds":["e2"]},"timing":[{"text":"The definition was added to art. 1.1.2 on 26 November 2022 (art. 2, 10°, of the Flemish government decree of 24 June 2022). It reads the same in the versions from 3 November to 10 December 2026, of 11 December 2026 and from 12 December 2026, the current one.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]}],"quantities":[{"text":"0.5 metre below the intended excavation level.","evidenceIds":["e2"]}],"limitations":["Archived Codex Vlaanderen texts of VLAREM II art. 1.1.2. The version from 12 December 2026 (flemish-vlarem-ii-art-1-1-2-2026-12-12) is quoted as current; it has no end date in the archive. The whole article was compared in its versions from 3 November to 10 December 2026, of 11 December 2026 and from 12 December 2026: from 11 December only the air-quality definitions (deel 2) differ (art. 1 of the decree of 1 October 2026 on air quality), and from 12 December only the definitions on fugitive VOC emissions (art. 2, 4° to 14°, of the decree of 12 September 2025) and the spelling of one word in the definition 'locatie'. The definitions stated here, the other definitions of art. 1.1.2 they use and the articles and laws they name are written the same in all three versions. Later amendments and the authentic text in the Belgian Official Gazette were not checked.","The start date rests on the Codex Vlaanderen text of the decree of 24 June 2022, which added the definition. The versions of art. 1.1.2 between 26 November 2022 and 2 November 2026 are not archived; the added wording and the archived versions are the same.","Definition only; how the lowering is controlled and limited per construction phase is in the construction-dewatering articles (lk-9bbb5a8f-4814-4e66-9b44-b8d7db2f9cb6 and lk-666b5097-fc2d-4bff-a635-05ed3fb5aa20).","LR7 improvement 2026-12-24: moved the evidence to the version of art. 1.1.2 from 12 December 2026 after comparing the three versions (the definition is unchanged), removed the statement that no later version was archived, and stated that the start date of the wording is unknown.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-11-26","evidenceIds":["e6","e7","e2"],"note":"Art. 2, 10°, of the Flemish government decree of 24 June 2022 added the definition to VLAREM II art. 1.1.2, word for word as quoted here, from 26 November 2022."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived version from 12 December 2026 has no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-bdc07ae4-b505-40bd-8822-f8d62d3c04b2

- inputSha256: `3826d1c9e3a445dcb109dbf0af73f39a83e2221211429965b152a403577e4e73`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995-codex-2026-12-13/p-b0b6ffa160c0c2ee06a933d6 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-60c08c22d6f7ea1d47f31e3d (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-9cc7bd580decffd86f33ddef (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-fd04dca2c0b1e71653676c50 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-4b1ad2f235ecee5f845fb190 (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-1d3508299b3281f11d303abd (context), flemish-vlarem-ii-1995/p-211c61e48fc39e90f116888e (context), flemish-vlarem-ii-1995/p-fa5f1909fafb810eaaf34cf6 (cited), flemish-vlarem-ii-1995/p-447ba3d0307c36d2eeb1000f (context), flemish-vlarem-ii-art-1-1-2-2026-12-11/p-4e3619dafd4acb891319edc3 (context), flemish-vlarem-ii-art-1-1-2-2026-12-11/p-ed299257eba36b99343b7ab7 (cited), flemish-vlarem-ii-art-1-1-2-2026-12-11/p-55b3df298cf7a2ab5c2b3516 (context), flemish-vlarem-ii-1995/p-4a30d9fa6b37e3d2e557c4bb (context), flemish-vlarem-ii-1995/p-48da6d7684e6d9148a1ac489 (cited), flemish-vlarem-ii-1995/p-1d26ed08da7f0a08e7467395 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bdc07ae4-b505-40bd-8822-f8d62d3c04b2","kind":"definition","title":"VLAREM II art. 1.1.2, water definitions (in force; version from 12 December 2026): the public sewer is the public pipes and open ditches for collecting and carrying waste water; a separated sewer is a double system, one for waste water and one for rainwater; an artificial rainwater drain is the ditches, culverts and pipes for carrying off rainwater, soil water, groundwater, dewatering water and, where applicable, treated waste water; ordinary surface water excludes artificial rainwater drains and open ditches of the public sewer","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-60c08c22d6f7ea1d47f31e3d","versionStart":"2026-12-12","quote":"ART. 1.1.2. (vanaf 2026-12-12)"},{"id":"e2","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-4b1ad2f235ecee5f845fb190","versionId":"1533300","versionStart":"2026-12-12","quote":"- \"gewone oppervlaktewateren\": alle oppervlaktewateren met uitzondering van de kunstmatige afvoerwegen voor hemelwater en de openluchtgreppels, behorend tot de openbare riolering;"},{"id":"e3","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-4b1ad2f235ecee5f845fb190","versionId":"1533300","versionStart":"2026-12-12","quote":"- \"openbare riolering\": het geheel van openbare leidingen en openluchtgreppels bestemd voor het opvangen en transporteren van afvalwater;"},{"id":"e4","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-4b1ad2f235ecee5f845fb190","versionId":"1533300","versionStart":"2026-12-12","quote":"- \"gescheiden riolering\": een dubbel stelsel van leidingen of openluchtgreppels waarvan het ene stelsel bestemd is voor het opvangen en transporteren van afvalwater en het andere stelsel bestemd is voor de afvoer van hemelwater;"},{"id":"e5","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-4b1ad2f235ecee5f845fb190","versionId":"1533300","versionStart":"2026-12-12","quote":"- \"kunstmatige afvoerweg voor hemelwater\": de greppels, grachten, duikers en leidingen bestemd voor het afvoeren van hemelwater, bodemwater, grondwater, bemalingswater en desgevallend ook afvalwater, behandeld conform de van toepassing zijnde wetgeving;"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fa5f1909fafb810eaaf34cf6","versionStart":"2026-11-03","versionEnd":"2026-12-10","quote":"- \"gewone oppervlaktewateren\": alle oppervlaktewateren met uitzondering van de kunstmatige afvoerwegen voor hemelwater en de openluchtgreppels, behorend tot de openbare riolering;"},{"id":"e7","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-11","passageId":"p-ed299257eba36b99343b7ab7","versionId":"1553446","versionStart":"2026-12-11","versionEnd":"2026-12-11","quote":"- \"gewone oppervlaktewateren\": alle oppervlaktewateren met uitzondering van de kunstmatige afvoerwegen voor hemelwater en de openluchtgreppels, behorend tot de openbare riolering;"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fa5f1909fafb810eaaf34cf6","versionStart":"2026-11-03","versionEnd":"2026-12-10","quote":"- \"openbare riolering\": het geheel van openbare leidingen en openluchtgreppels bestemd voor het opvangen en transporteren van afvalwater;"},{"id":"e9","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-11","passageId":"p-ed299257eba36b99343b7ab7","versionId":"1553446","versionStart":"2026-12-11","versionEnd":"2026-12-11","quote":"- \"openbare riolering\": het geheel van openbare leidingen en openluchtgreppels bestemd voor het opvangen en transporteren van afvalwater;"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fa5f1909fafb810eaaf34cf6","versionStart":"2026-11-03","versionEnd":"2026-12-10","quote":"- \"gescheiden riolering\": een dubbel stelsel van leidingen of openluchtgreppels waarvan het ene stelsel bestemd is voor het opvangen en transporteren van afvalwater en het andere stelsel bestemd is voor de afvoer van hemelwater;"},{"id":"e11","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-11","passageId":"p-ed299257eba36b99343b7ab7","versionId":"1553446","versionStart":"2026-12-11","versionEnd":"2026-12-11","quote":"- \"gescheiden riolering\": een dubbel stelsel van leidingen of openluchtgreppels waarvan het ene stelsel bestemd is voor het opvangen en transporteren van afvalwater en het andere stelsel bestemd is voor de afvoer van hemelwater;"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fa5f1909fafb810eaaf34cf6","versionStart":"2026-11-03","versionEnd":"2026-12-10","quote":"- \"kunstmatige afvoerweg voor hemelwater\": de greppels, grachten, duikers en leidingen bestemd voor het afvoeren van hemelwater, bodemwater, grondwater, bemalingswater en desgevallend ook afvalwater, behandeld conform de van toepassing zijnde wetgeving;"},{"id":"e13","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-11","passageId":"p-ed299257eba36b99343b7ab7","versionId":"1553446","versionStart":"2026-12-11","versionEnd":"2026-12-11","quote":"- \"kunstmatige afvoerweg voor hemelwater\": de greppels, grachten, duikers en leidingen bestemd voor het afvoeren van hemelwater, bodemwater, grondwater, bemalingswater en desgevallend ook afvalwater, behandeld conform de van toepassing zijnde wetgeving;"},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-48da6d7684e6d9148a1ac489","versionStart":"2026-11-03","versionEnd":"2026-12-10","quote":"ART. 1.1.2. (vanaf 2026-11-03 tot 2026-12-10)"}],"actor":{"text":"Anyone choosing a discharge route for site water (for example dewatering water) under VLAREM II.","evidenceIds":["e5"]},"action":{"text":"Distinguishes the public sewer (pipes and open ditches for waste water), the separated sewer (separate systems for waste water and rainwater), the artificial rainwater drain (ditches, culverts and pipes for rainwater, soil water, groundwater, dewatering water and, where applicable, treated waste water) and ordinary surface water (all surface water except artificial rainwater drains and open ditches of the public sewer).","evidenceIds":["e2","e3","e4","e5"]},"timing":[{"text":"The current version of art. 1.1.2 starts on 12 December 2026; the four definitions read the same in the versions from 3 November to 10 December 2026 and of 11 December 2026.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14"]}],"limitations":["Archived Codex Vlaanderen texts of VLAREM II art. 1.1.2. The version from 12 December 2026 (flemish-vlarem-ii-art-1-1-2-2026-12-12) is quoted as current; it has no end date in the archive. The whole article was compared in its versions from 3 November to 10 December 2026, of 11 December 2026 and from 12 December 2026: from 11 December only the air-quality definitions (deel 2) differ (art. 1 of the decree of 1 October 2026 on air quality), and from 12 December only the definitions on fugitive VOC emissions (art. 2, 4° to 14°, of the decree of 12 September 2025) and the spelling of one word in the definition 'locatie'. The definitions stated here, the other definitions of art. 1.1.2 they use and the articles and laws they name are written the same in all three versions. Later amendments and the authentic text in the Belgian Official Gazette were not checked.","The start date of this wording is not known from the archive: the oldest archived consolidated version of art. 1.1.2 starts on 3 November 2026 and already contains them, and the decree that produced that version (art. 2 of the Flemish Government decree of 1 October 2026 on industrial emissions) does not touch them, so they are older than 3 November 2026. That day is used as a safe start date.","Definitions only; which route a given site may use and the limits per route are set elsewhere: art. 5.53.6.1.3 (lk-a1f28b26-9ed2-44e4-aa0c-e5e4a9fad2fd), art. 4.2.1.3 (lk-08ae4a2a-71f4-408e-ab23-19e8bc70fd9c, lk-5c6717c2-2d8b-43bd-b718-02fd799f6f03 and lk-5810ea80-dd8b-4706-9f5c-aefabad0bcca) and art. 6.2.2.1.2.","The waste water that an artificial rainwater drain may carry is waste water 'treated in accordance with the applicable legislation'; the definition does not say which treatment is required.","LR7 improvement 2026-12-24: moved the evidence to the version of art. 1.1.2 from 12 December 2026 after comparing the three versions (the four definitions are unchanged), removed the statement that no later version was archived, stated that the start date of the wording is unknown, and replaced the reference to a split record by its three successors.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e14","e6","e8","e10","e12"],"note":"Later than strictly necessary: start of the oldest archived version of VLAREM II art. 1.1.2. The decree of 1 October 2026 that produced that version does not touch these definitions, so they are older, but since when is not shown."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived version from 12 December 2026 has no end date and repeats the four definitions; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-713c7116-fd45-48bb-9d26-45caa4531473

- inputSha256: `a7ce43595aadf981bc4bef13c02f2f652d4830a5bcda4e776ef0fae7efaf4f79`
- dependencyDigests: `{"lk-dc50d988-4eeb-4ec5-a9bc-73165921a779": "c6525c4f15efa77ee4bbe70010cd938f3aab94f4613349edeb82429066458c57"}`
- passages: flemish-vlarem-ii-1995/p-ca218ef03b41c02d4bdccda2 (context), flemish-vlarem-ii-1995/p-f3c31035d6bd16f1f0309ea1 (cited), flemish-vlarem-ii-1995/p-babac1b7475ab9c097dcd10e (context), flemish-sewage-plant-discharge-decree-2014/p-200fc8e16e24fda813b5f2de (context), flemish-sewage-plant-discharge-decree-2014/p-15128e1911ae8518f0c7f65f (cited), flemish-sewage-plant-discharge-decree-2014/p-29361e8d12a648e6f96c6f0a (context), flemish-vlarem-ii-1995/p-7dd52f5af161c5e386c953b0 (context), flemish-vlarem-ii-1995/p-8c6590ee880f7a94eb9e9b61 (cited), flemish-vlarem-ii-1995/p-89e4683ae3557a04d5534fc0 (context), flemish-vlarem-ii-1995/p-c2ca2bb2b687b1228c3b0499 (context), flemish-vlarem-ii-1995/p-878ac20ba193d46bbf327089 (cited), flemish-vlarem-ii-1995/p-4ade900fb6d850442a939c75 (cited), flemish-vlarem-ii-1995/p-df66a17f420f743e8c0479df (context), flemish-vlarem-ii-1995/p-8f3d86b3f8a916990ed963d7 (context), flemish-vlarem-ii-1995/p-e6602274ca4bd4c996879389 (cited), flemish-vlarem-ii-1995/p-3308133f00125722077959d6 (context), flemish-vlarem-ii-1995/p-0e9d7bc21b66e92bc2bce96d (context), flemish-vlarem-ii-1995/p-daba1ad11a1c421daa62aa5a (cited), flemish-vlarem-ii-1995/p-f5d820cbdf247c4823fea65f (context), flemish-vlarem-ii-1995/p-1e592a5d08a38b4a0855c069 (context), flemish-vlarem-ii-1995/p-c26d8e280186c83daef79937 (cited), flemish-vlarem-ii-1995/p-345a438ed7400b87dc66780e (cited), flemish-vlarem-ii-1995/p-fa5f1909fafb810eaaf34cf6 (context), flemish-vlarem-ii-1995/p-447ba3d0307c36d2eeb1000f (cited), flemish-vlarem-ii-1995/p-6a97b8d51be813ee378a00cc (context), flemish-vlarem-ii-1995/p-2d72fa730f31273990bc64b4 (context), flemish-vlarem-ii-1995/p-4411380cae45dd9afbe2dacc (context), flemish-vlarem-ii-1995/p-7731d5b223eff5621f830f7f (cited), flemish-vlarem-ii-1995/p-7342487f745b6fe9297611e4 (context), flemish-vlarem-ii-1995/p-8786652f7f162a1500019892 (context), flemish-vlarem-ii-1995/p-b40130dc14432f85fcc2b473 (cited), flemish-vlarem-ii-1995/p-769507f84b034630248afc91 (context), flemish-vlarem-ii-1995/p-3b7febc7834c3e5e2f2a09cc (cited), flemish-vlarem-ii-1995/p-de7c264f1883a93a698b69e6 (context), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-1ecd083a4a2928bc193ca3b2 (context), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-5a21df2a304171c44103cddb (cited), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-feb5ff32856e85da5a15671c (cited), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-7cc766fe0a4334822966952c (context), flemish-vlarem-ii-1995/p-98e485dc9a4e8e263c9b4f4a (context), flemish-vlarem-ii-1995/p-2d3453c245856b65012f9482 (cited), flemish-vlarem-ii-1995/p-ec7d9c56113851331edd2d20 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-4b1ad2f235ecee5f845fb190 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-1d3508299b3281f11d303abd (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-29d2d7beb1c19ebd1607500f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-713c7116-fd45-48bb-9d26-45caa4531473","kind":"threshold","title":"VLAREM II art. 4.2.2.3.1 (Part 4, subsection 4.2.2.3, discharge of industrial wastewater without dangerous substances into the public sewer, version from 19 April 2014): in a municipality whose zoning plan is finally adopted, a discharge in the central area, the collectively optimised or the collectively to-be-optimised outlying area meets the following general conditions, except where annex 5.3.2 sets emission limits for that type of activity, which then apply instead of the general emission limits (art. 5.3.2.4, § 1, 1°): pH between 6 and 9.5, at most 45 °C, suspended matter at most 1 cm and not hampering pumping and treatment stations by its structure, no dissolved flammable or explosive gases nor products that can release them, no spreading of fumes that spoil the environment, at most 1 g/l suspended solids and 0.5 g/l petroleum-ether extractable substances, and without express permit no substances that endanger sewer and treatment staff, damage or block pipes, hamper pumping and treatment installations or can heavily pollute the receiving surface water; a discharge onto a public sewage treatment plant is judged by the criteria of arts. 2 and 3 of the decree of 21 February 2014","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f3c31035d6bd16f1f0309ea1","versionStart":"2014-04-19","quote":"ART. 4.2.2.3.1. (vanaf 2014-04-19)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f3c31035d6bd16f1f0309ea1","versionStart":"2014-04-19","quote":"In een gemeente waarvoor het gemeentelijk zoneringsplan definitief is vastgesteld, moet de lozing van bedrijfsafvalwater, dat geen gevaarlijke stoffen bevat, gelegen in het centraal gebied, het collectief geoptimaliseerde buitengebied en/of het collectief te optimaliseren buitengebied, beantwoorden aan de volgende algemene voorwaarden :"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f3c31035d6bd16f1f0309ea1","versionStart":"2014-04-19","quote":"1° de pH van het geloosde bedrijfsafvalwater ligt tussen 6 en 9,5;\n2° de temperatuur van het geloosde bedrijfsafvalwater bedraagt maximaal 45° C;\n3° de afmetingen van de zwevende stoffen die in het geloosde bedrijfsafvalwater aanwezig zijn, zijn maximaal 1 cm. Die stoffen hinderen de goede werking van de pomp- en zuiveringsstations niet door hun structuur;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f3c31035d6bd16f1f0309ea1","versionStart":"2014-04-19","quote":"4° het geloosde bedrijfsafvalwater bevat geen opgeloste, ontvlambare of ontplofbare gassen, noch producten die de afscheiding van dergelijke gassen kunnen teweegbrengen. Het geloosde bedrijfsafvalwater veroorzaakt geen verspreiding van uitwasemingen waardoor het milieu wordt bedorven;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f3c31035d6bd16f1f0309ea1","versionStart":"2014-04-19","quote":"a) 1 g/l zwevende stoffen;\nb) 0,5 g/l stoffen, extraheerbaar met petroleumether;"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f3c31035d6bd16f1f0309ea1","versionStart":"2014-04-19","quote":"6° het geloosde bedrijfsafvalwater bevat zonder uitdrukkelijke vergunning geen stoffen die :"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f3c31035d6bd16f1f0309ea1","versionStart":"2014-04-19","quote":"a) een gevaar betekenen voor het onderhoudspersoneel van de riolering en de zuiveringsinstallaties;\nb) de leidingen kunnen beschadigen of verstoppen;\nc) een beletsel vormen voor de goede werking van de pomp- en zuiveringsinstallaties;\nd) een zware verontreiniging van het ontvangende oppervlaktewater kunnen veroorzaken of die het ontvangende oppervlaktewater waarin het water van de openbare riool wordt geloosd, zwaar kunnen verontreinigen;"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f3c31035d6bd16f1f0309ea1","versionStart":"2014-04-19","quote":"7° om het lozen van bedrijfsafvalwater op een rioolwaterzuiveringsinstallatie te beoordelen, gelden als regels de criteria, vermeld in artikel 2 en 3 van het besluit van de Vlaamse Regering van 21 februari 2014"},{"id":"e9","sourceId":"flemish-sewage-plant-discharge-decree-2014","passageId":"p-15128e1911ae8518f0c7f65f","versionId":"1237974","versionStart":"2014-04-19","quote":"In artikel 4.2.2.3.1 van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, ingevoegd bij het besluit van de Vlaamse Regering van 9 mei 2008 en gewijzigd bij het besluit van de Vlaamse Regering van 23 december 2011, wordt punt 7° vervangen door wat volgt:"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8c6590ee880f7a94eb9e9b61","quote":"Subafdeling 4.2.2.3. [Lozing van bedrijfsafvalwater dat geen gevaarlijke stoffen bevat, in de openbare riolering (verv. BVR 23 december 2011, art. 43, I: 31 maart 2012)]"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-878ac20ba193d46bbf327089","versionStart":"2008-08-01","quote":"In een gemeente waarvoor het gemeentelijk zoneringsplan definitief is vastgesteld, moet de lozing van bedrijfsafvalwater, dat geen gevaarlijke stoffen bevat, gelegen in het individueel te optimaliseren buitengebied, beantwoorden aan de voorwaarden van artikel 4.2.2.1.1."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4ade900fb6d850442a939c75","versionStart":"2008-08-01","quote":"Voor de bestaande vergunde of gemelde lozingen gaan de voorwaarden van deze subafdeling die in strengere zin afwijken van de situatie zoals die bestond voor de definitieve vaststelling van het gemeentelijk zoneringsplan, in voege de eerste van de 29e maand na de definitieve vaststelling van het gemeentelijk zoneringsplan."},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e6602274ca4bd4c996879389","quote":"DEEL 4 ALGEMENE MILIEUVOORWAARDEN VOOR INGEDEELDE INRICHTINGEN"},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-daba1ad11a1c421daa62aa5a","versionStart":"2017-02-23","quote":"Ze zijn van toepassing alle ingedeelde inrichtingen of activiteiten, vermeld in artikel 5.1.1, 8°, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid."},{"id":"e15","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c26d8e280186c83daef79937","versionStart":"2025-04-08","quote":"- bedrijfsafvalwater, bemalingswater en koelwater als vermeld in rubriek 3.4, 3.5, 3.7 en 3.8;"},{"id":"e16","sourceId":"flemish-vlarem-ii-1995","passageId":"p-447ba3d0307c36d2eeb1000f","versionStart":"2026-11-03","versionEnd":"2026-12-10","quote":"- \"bedrijfsafvalwater\" : alle afvalwater dat niet voldoet aan de bepalingen van huishoudelijk afvalwater, koelwater of bemalingswater;"},{"id":"e17","sourceId":"flemish-vlarem-ii-1995","passageId":"p-345a438ed7400b87dc66780e","versionStart":"2025-04-08","quote":"Het mengsel van bedrijfsaf­valwater met huis­houdelijk afvalwa­ter en/of koelwater en/of hemelwater dat niet in aanraking is geweest met verontreinigende stoffen, af­komstig van de­zelfde mi­lieutechni­sche eenheid, dat via een niet-gescheiden rio­leringsnet samen wordt geloosd en zonder dat de ver­schillende deel­stromen apart kun­nen worden ge­con­tro­leerd, wordt integraal beschouwd als be­drijfsaf­val­water."},{"id":"e18","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7731d5b223eff5621f830f7f","versionStart":"2017-02-23","quote":"Het onder deze afdeling bedoelde bedrijfsafvalwater, ongeacht of het in gewone oppervlak-tewateren dan wel in de openbare riolering wordt geloosd, mag binnen de in art. 1.1.2. gegeven omschrijving, geen stoffen bevatten in concentraties hoger dan de indelingscriteria, vermeld in de kolom « indelingscriterium GS (gevaarlijke stoffen) » van artikel 3 van bijlage 2.3.1, die conform bijlage 2C als gevaarlijke stof zijn te beschouwen of die behoren tot de families en groepen van stoffen vermeld in deze bijlage 2C, noch enige andere stoffen met een gehalte dat rechtstreeks of onrechtstreeks schadelijk zou kunnen zijn voor de gezondheid van de mens, van de flora of de fauna."},{"id":"e19","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b40130dc14432f85fcc2b473","versionStart":"2022-11-26","quote":"§ 1. In afwijking van de algemene emissiegrenswaarden vastgesteld in hoofdstuk 4.2, gelden voor de lozingen van bedrijfsafvalwaters in functie van de aard van de bedrijvigheid voor de lozingen :\n1° in openbare riolering in het centrale gebied, een collectief geoptimaliseerde buitengebied of een collectief te optimaliseren buitengebied van een gemeente waarvoor een definitief gemeentelijk zoneringsplan is vastgesteld, de in bijlage 5.3.2 bepaalde emissiegrenswaarden voor lozing in openbare riolering;"},{"id":"e20","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3b7febc7834c3e5e2f2a09cc","versionStart":"2022-11-26","quote":"§ 3. De vergunningverlenende overheid kan op basis van vergaande waterbesparende maatregelen in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit voor bepaalde parameters hogere emissiegrenswaarden toestaan dan de emissiegrenswaarden, vermeld in paragraaf 1"},{"id":"e21","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-5a21df2a304171c44103cddb","versionId":"1553162","versionStart":"2026-11-03","quote":"3. | 2. | De hierna vermelde inrichtingen zijn niet ingedeeld:"},{"id":"e22","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-feb5ff32856e85da5a15671c","versionId":"1553162","versionStart":"2026-11-03","quote":"3. | | j) | | het lozen van waswater, afkomstig van de reiniging van wanden van tunnels, op voorwaarde dat de gebruikte detergenten volledig biologisch afbreekbaar zijn"},{"id":"e23","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2d3453c245856b65012f9482","versionStart":"2025-04-08","quote":"3° om bemalingswater te lozen in een openbare riolering die is aangesloten op een rioolwaterzuiveringsinstallatie, gelden de volgende voorwaarden, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit:"},{"id":"e24","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-1d3508299b3281f11d303abd","versionId":"1533300","versionStart":"2026-12-12","quote":"- \"bedrijfsafvalwater\" : alle afvalwater dat niet voldoet aan de bepalingen van huishoudelijk afvalwater, koelwater of bemalingswater;"}],"actor":{"text":"Operator of a classified installation or activity (Parts 3, 4 and 5 apply to classified installations or activities, art. 3.1.1, § 1) that discharges industrial wastewater ('bedrijfsafvalwater') without dangerous substances into the public sewer in the zones named. The article is worded passively and does not name the responsible person.","evidenceIds":["e2","e10","e13","e14"]},"action":{"text":"Keeps the discharged wastewater within the general conditions of points 1° to 6°: pH, temperature, size and structure of suspended matter, no dissolved flammable or explosive gases or gas-releasing products and no spreading of fumes that spoil the environment, the content limits, and no harmful substances without an express permit.","evidenceIds":["e3","e4","e5","e6","e7"]},"conditions":[{"text":"The municipality's zoning plan is finally adopted and the discharge is in the central area or in the collectively optimised or collectively to-be-optimised outlying area.","evidenceIds":["e2"]},{"text":"Subsection 4.2.2.3 is headed 'Lozing van bedrijfsafvalwater dat geen gevaarlijke stoffen bevat, in de openbare riolering'; Part 4 sets general environmental conditions for classified installations (art. 3.1.1, § 1).","evidenceIds":["e10","e13","e14"]},{"text":"Substances that endanger sewer and treatment staff, can damage or block pipes, hamper pumping and treatment installations or can heavily pollute the receiving surface water are allowed only with an express permit.","evidenceIds":["e6","e7"]},{"text":"To judge a discharge onto a public sewage treatment plant, the criteria of arts. 2 and 3 of the Flemish Government decree of 21 February 2014 on discharging industrial wastewater onto a public sewage treatment plant apply (point 7°, as replaced by art. 36 of that decree); the art. 2 criteria are stated in lk-dc50d988-4eeb-4ec5-a9bc-73165921a779.","evidenceIds":["e8","e9"]},{"text":"Industrial wastewater is all wastewater that is not domestic wastewater, cooling water or dewatering water (art. 1.1.2). A mixture of industrial wastewater with domestic wastewater, cooling water and/or uncontaminated rainwater from the same environmental-technical unit, discharged together through a non-separated sewer network without the streams being separately controllable, counts as industrial wastewater as a whole (art. 4.2.1.2). Chapter 4.2 covers the discharges of industrial wastewater of rubrics 3.4 and following (art. 4.2.1.1).","evidenceIds":["e16","e24","e17","e15"]},{"text":"'Without dangerous substances' means that the wastewater contains no substances of annex 2C in concentrations above the classification criteria of art. 3 of annex 2.3.1, nor any other substance at a level that could be directly or indirectly harmful to the health of people, flora or fauna (art. 4.2.2.1).","evidenceIds":["e18"]}],"exceptions":[{"text":"A discharge of such wastewater in the individually to-be-optimised outlying area must instead meet the conditions of art. 4.2.2.1.1 (art. 4.2.2.3.2).","evidenceIds":["e11"]},{"text":"Sector limits: by way of derogation from the general emission limits of chapter 4.2, discharges of industrial wastewater into the public sewer in these areas follow, according to the type of activity, the emission limits that annex 5.3.2 sets for discharge into the public sewer (art. 5.3.2.4, § 1, 1°). Check annex 5.3.2 for the activity first.","evidenceIds":["e19"]},{"text":"On the basis of far-reaching water-saving measures the permit authority may allow higher limits for certain parameters than those of art. 5.3.2.4, § 1, under the conditions of art. 5.3.2.4, § 3.","evidenceIds":["e20"]},{"text":"Dewatering water is not industrial wastewater: its discharge into a public sewer connected to a sewage treatment plant has its own conditions in art. 4.2.9.1, § 3, 3° (lk-5a71b8f4-b8bd-408e-88fa-99f7f7b729dd).","evidenceIds":["e16","e24","e23"]},{"text":"Discharges that rubric 3 does not classify are not discharges of the rubrics to which chapter 4.2 applies; an example is washing water from cleaning tunnel walls with fully biodegradable detergents (rubric 3, note 2, j); the full list is longer).","evidenceIds":["e21","e22","e15","e14"]}],"timing":[{"text":"Article version from 19 April 2014.","evidenceIds":["e1"]},{"text":"For existing permitted or notified discharges, conditions of subsection 4.2.2.3 that are stricter than the situation before the final adoption of the municipal zoning plan take effect on the first day of the 29th month after that final adoption (art. 4.2.2.3.3, stated in lk-4ade900f-b6d8-4044-ba93-9c75b8d51c12).","evidenceIds":["e12"]}],"quantities":[{"text":"pH 6-9.5; at most 45 °C; suspended matter at most 1 cm; at most 1 g/l suspended solids and 0.5 g/l petroleum-ether extractable substances.","evidenceIds":["e3","e5"]}],"limitations":["Research package rq-a56d1e1a1d9539d84ec20ed2585c767e (flemish-vlarem-ii-1995). Assigned passage p-f3c31035d6bd16f1f0309ea1.","Source: VLAREM II (Flemish government decree of 1 June 1995, numac 1995035883), Codex Vlaanderen open-data copy converted to plain text; the passages carry no version ID. Force check (phase-2 follow-up of 9 December 2026): Codex Vlaanderen's consolidation of 9 December 2026 shows art. 4.2.2.3.1 (version from 19 April 2014) as the current version, with no later or announced future version. A consolidation is not the Official Gazette: the Gazette texts of the amending decrees were not read. The dated copy flemish-vlarem-ii-1995-codex-2026-12-13 lists art. 4.2.2.3.1 as (19/04/2014 - ...) with the same wording, and arts. 4.2.2.3.2 and 4.2.2.3.3 as open-ended versions from 1 August 2008.","Subsection 4.2.2.3 concerns industrial wastewater without dangerous substances discharged into the public sewer; art. 4.2.2.3.2 (context p-878ac20ba193d46bbf327089) sends discharges in the individually to-be-optimised outlying area to art. 4.2.2.1.1. Annexes 2C, 2.3.1 and 5.3.2 and permit conditions were not read for this record. The criteria of art. 2 of the decree of 21 February 2014 to which point 7° refers are stated in lk-dc50d988-4eeb-4ec5-a9bc-73165921a779; art. 3 of that decree (emergency connections) is not claimed. The classification of the discharge under annex 1, rubric 3.4 is stated in lk-f80622b4-a288-4de8-9d82-02193918dd5d.","For Flie: wash water from cleaning tools, concrete trucks or a depot yard may be industrial wastewater. Flie cannot test water; the office may record the company's discharge permit and conditions as its own data.","LR5 improvement 2026-12-25: split from the compound record lk-b90a71b4-c8fe-4ce0-86f2-763f02c89725; this record states the general conditions of art. 4.2.2.3.1, now including the second sentence of point 4° (no spreading of fumes that spoil the environment), the classified-installation scope of Part 4 (art. 3.1.1, § 1), the art. 4.2.2.3.2 exception and the art. 4.2.2.3.3 transition. Quotations re-checked against the archived text.","LR7 improvement 2026-12-26: the sector limits of annex 5.3.2 (art. 5.3.2.4), the meaning of industrial wastewater and of no dangerous substances, the exclusion of dewatering water and unclassified discharges, and a start date were added.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-b90a71b4-c8fe-4ce0-86f2-763f02c89725","evidenceIds":["e2","e3"],"note":"Atomic successor: art. 4.2.2.3.1, points 1° to 7° (general discharge conditions)."},{"type":"DEPENDS_ON","target":"lk-dc50d988-4eeb-4ec5-a9bc-73165921a779","evidenceIds":["e8","e9"],"note":"Point 7° makes the criteria of art. 2 of the decree of 21 February 2014, stated in the target, the rules for judging a discharge onto a public sewage treatment plant."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e1","e16","e24","e21","e22","e15","e19"],"note":"Latest start among the quoted parts: rubric 3 of the classification list and the definition of industrial wastewater (art. 1.1.2) are archived in versions from 3 November 2026. Later than strictly necessary: art. 4.2.2.3.1 of VLAREM II stands in its version from 19 April 2014, art. 5.3.2.4 in that from 26 November 2022 and arts. 4.2.1.1, 4.2.1.2 and 4.2.9.1 in those from 8 April 2025. For existing discharges stricter conditions start on the first day of the 29th month after the final adoption of the zoning plan (art. 4.2.2.3.3). The version of art. 1.1.2 from 12 December 2026 repeats the definition."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-878ac20b-a193-446b-bf32-7089b8d51c11

- inputSha256: `5f9dc640ea7b391b3f7db96260785bd7166b8f3b48cbed69406aed2607b86d32`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-c2ca2bb2b687b1228c3b0499 (context), flemish-vlarem-ii-1995/p-878ac20ba193d46bbf327089 (cited), flemish-vlarem-ii-1995/p-4ade900fb6d850442a939c75 (cited), flemish-vlarem-ii-1995/p-1e592a5d08a38b4a0855c069 (context), flemish-vlarem-ii-1995/p-c26d8e280186c83daef79937 (cited), flemish-vlarem-ii-1995/p-345a438ed7400b87dc66780e (context), flemish-vlarem-ii-1995/p-df66a17f420f743e8c0479df (context), flemish-vlarem-ii-1995/p-4411380cae45dd9afbe2dacc (context), flemish-vlarem-ii-1995/p-7731d5b223eff5621f830f7f (cited), flemish-vlarem-ii-1995/p-7342487f745b6fe9297611e4 (context), flemish-vlarem-ii-1995/p-b9a42b4b6ac6d8f803830a7d (context), flemish-vlarem-ii-1995/p-1313a067a5d2c7e6b91dfc78 (cited), flemish-vlarem-ii-1995/p-2eb61809fb5745631e5d644d (context), flemish-vlarem-ii-1995/p-8786652f7f162a1500019892 (cited), flemish-vlarem-ii-1995/p-b40130dc14432f85fcc2b473 (cited), flemish-vlarem-ii-1995/p-769507f84b034630248afc91 (cited), flemish-vlarem-ii-1995/p-3b7febc7834c3e5e2f2a09cc (cited), flemish-vlarem-ii-1995/p-de7c264f1883a93a698b69e6 (context), flemish-vlarem-ii-1995/p-bac9655d73b7a06f5f25f927 (context), flemish-vlarem-ii-1995/p-9f7cbb6acb8603031a222b6b (cited), flemish-vlarem-ii-1995/p-e0a268e1fb586c12b5a395f2 (context), flemish-vlarem-ii-1995/p-7dd52f5af161c5e386c953b0 (context), flemish-vlarem-ii-1995/p-8c6590ee880f7a94eb9e9b61 (cited), flemish-vlarem-ii-1995/p-89e4683ae3557a04d5534fc0 (context), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-1ecd083a4a2928bc193ca3b2 (context), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-5a21df2a304171c44103cddb (cited), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-feb5ff32856e85da5a15671c (cited), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-7cc766fe0a4334822966952c (cited), flemish-vlarem-ii-1995/p-1e0f6f9db646da6b40ef1695 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-4b1ad2f235ecee5f845fb190 (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-1d3508299b3281f11d303abd (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-29d2d7beb1c19ebd1607500f (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-1fa3e0a0ec8802f8a57443a8 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-fd04dca2c0b1e71653676c50 (context), flemish-vlarem-ii-1995/p-8a3063657d44c3313626995d (context), flemish-vlarem-ii-1995/p-9594fc4aefe84d6c98cbbaec (cited), flemish-vlarem-ii-1995/p-98e485dc9a4e8e263c9b4f4a (cited), flemish-vlarem-ii-1995/p-2d3453c245856b65012f9482 (cited), flemish-vlarem-ii-1995/p-ec7d9c56113851331edd2d20 (cited), flemish-vlarem-ii-1995/p-f5f2a076f03a6212de1d3216 (context), flemish-vlarem-ii-1995/p-09787f3f20b4f9d28d51b5c5 (context), flemish-vlarem-ii-1995/p-070110455d009df6ac93da7e (cited), flemish-vlarem-ii-1995/p-a4f719620cb1b8ebb3676a11 (context), flemish-vlarem-ii-1995/p-05b9c306ade37ffa09c11006 (cited), flemish-vlarem-ii-1995/p-60390f0c9b0b84ab403e9029 (context), flemish-vlarem-ii-1995/p-a2fad665bb2bae1c33e1731e (cited), flemish-vlarem-ii-1995/p-0a5c381b24ba21474e8165dc (context), flemish-vlarem-ii-1995/p-e2c17a683d18253824b0bf2e (context), flemish-vlarem-ii-1995/p-e0e10f44d8d991926264bdb4 (cited), flemish-vlarem-ii-1995/p-b9ec46674464ef73449fedb3 (context), flemish-vlarem-ii-1995/p-4140b83a8ad20e7b1d9dadf6 (context), flemish-vlarem-ii-1995/p-3d112a522461e64f6d17efe1 (cited), flemish-vlarem-ii-1995/p-9b5a378b2a2061b2b0f0841c (context), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-038ce67f10dff6c94c3455a6 (cited), flemish-vlarem-ii-1995/p-fa5f1909fafb810eaaf34cf6 (context), flemish-vlarem-ii-1995/p-447ba3d0307c36d2eeb1000f (cited), flemish-vlarem-ii-1995/p-6a97b8d51be813ee378a00cc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-878ac20b-a193-446b-bf32-7089b8d51c11","kind":"obligation","title":"VLAREM II art. 4.2.2.3.2 (chapter 4.2, version from 1 August 2008): in a municipality whose zoning plan has been finally adopted, a classified discharge of company wastewater without dangerous substances (not dewatering water, cooling water or domestic wastewater, which have their own conditions) in the outlying area to be optimised individually meets the general conditions of art. 4.2.2.1.1, except where annex 5.3.2 sets emission limits for that type of activity, which then replace the general limits (art. 5.3.2.4, § 1), and except where the permit sets stricter limits for the quality of the receiving water (§ 2) or higher ones for far-reaching water saving (§ 3); for existing permitted or notified discharges, stricter conditions take effect on the first day of the 29th month after the final adoption (art. 4.2.2.3.3)","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-878ac20ba193d46bbf327089","versionStart":"2008-08-01","quote":"In een gemeente waarvoor het gemeentelijk zoneringsplan definitief is vastgesteld, moet de lozing van bedrijfsafvalwater, dat geen gevaarlijke stoffen bevat, gelegen in het individueel te optimaliseren buitengebied, beantwoorden aan de voorwaarden van artikel 4.2.2.1.1."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c26d8e280186c83daef79937","versionStart":"2025-04-08","quote":"De bepalingen van dit hoofd­stuk zijn van toe­passing op de lozing van:\n- bedrijfsafvalwater, bemalingswater en koelwater als vermeld in rubriek 3.4, 3.5, 3.7 en 3.8;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4ade900fb6d850442a939c75","versionStart":"2008-08-01","quote":"Voor de bestaande vergunde of gemelde lozingen gaan de voorwaarden van deze subafdeling die in strengere zin afwijken van de situatie zoals die bestond voor de definitieve vaststelling van het gemeentelijk zoneringsplan, in voege de eerste van de 29e maand na de definitieve vaststelling van het gemeentelijk zoneringsplan."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7731d5b223eff5621f830f7f","versionStart":"2017-02-23","quote":"Het onder deze afdeling bedoelde bedrijfsafvalwater, ongeacht of het in gewone oppervlak-tewateren dan wel in de openbare riolering wordt geloosd, mag binnen de in art. 1.1.2. gegeven omschrijving, geen stoffen bevatten in concentraties hoger dan de indelingscriteria, vermeld in de kolom « indelingscriterium GS (gevaarlijke stoffen) » van artikel 3 van bijlage 2.3.1, die conform bijlage 2C als gevaarlijke stof zijn te beschouwen of die behoren tot de families en groepen van stoffen vermeld in deze bijlage 2C, noch enige andere stoffen met een gehalte dat rechtstreeks of onrechtstreeks schadelijk zou kunnen zijn voor de gezondheid van de mens, van de flora of de fauna."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1313a067a5d2c7e6b91dfc78","versionStart":"2012-03-31","quote":"De algemene voorwaarden voor het lozen in de gewone oppervlaktewateren en/of voor lozingen gelegen in het individueel te optimaliseren buitengebied van bedrijfsafvalwater dat geen gevaarlijke stoffen bevat, luiden als volgt :"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b40130dc14432f85fcc2b473","versionStart":"2022-11-26","quote":"§ 1. In afwijking van de algemene emissiegrenswaarden vastgesteld in hoofdstuk 4.2, gelden voor de lozingen van bedrijfsafvalwaters in functie van de aard van de bedrijvigheid voor de lozingen :"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b40130dc14432f85fcc2b473","versionStart":"2022-11-26","quote":"2° in oppervlaktewater, respectievelijk een individueel te optimaliseren buitengebied van een gemeente waarvoor een definitief gemeentelijk zoneringsplan is vastgesteld, de in bijlage 5.3.2 bepaalde emissiegrenswaarden voor de lozing in oppervlaktewater."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3b7febc7834c3e5e2f2a09cc","versionStart":"2022-11-26","quote":"§ 3. De vergunningverlenende overheid kan op basis van vergaande waterbesparende maatregelen in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit voor bepaalde parameters hogere emissiegrenswaarden toestaan dan de emissiegrenswaarden, vermeld in paragraaf 1"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9f7cbb6acb8603031a222b6b","versionStart":"2019-10-01","quote":"§ 6. Voor de lozingen van afvalwater die niet zijn opgenomen in een van de op de zoneringsplannen aangeduide zuiveringszones, gelden - tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit - de lozingsvoorwaarden die in deel 4 en 5 van dit besluit zijn vastgesteld voor lozingen gelegen in het individueel te optimaliseren buitengebied."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8c6590ee880f7a94eb9e9b61","quote":"Subafdeling 4.2.2.3. [Lozing van bedrijfsafvalwater dat geen gevaarlijke stoffen bevat, in de openbare riolering (verv. BVR 23 december 2011, art. 43, I: 31 maart 2012)]"},{"id":"e11","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-5a21df2a304171c44103cddb","versionId":"1553162","versionStart":"2026-11-03","quote":"3. | 2. | De hierna vermelde inrichtingen zijn niet ingedeeld:"},{"id":"e12","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-feb5ff32856e85da5a15671c","versionId":"1553162","versionStart":"2026-11-03","quote":"3. | | h) | | de lozing van bemalingswater dat uitgezonderd is in rubriek 53;"},{"id":"e13","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-feb5ff32856e85da5a15671c","versionId":"1553162","versionStart":"2026-11-03","quote":"3. | | j) | | het lozen van waswater, afkomstig van de reiniging van wanden van tunnels, op voorwaarde dat de gebruikte detergenten volledig biologisch afbreekbaar zijn"},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8786652f7f162a1500019892","versionStart":"2022-11-26","quote":"ART. 5.3.2.4. (vanaf 2022-11-26)"},{"id":"e15","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-1d3508299b3281f11d303abd","versionId":"1533300","versionStart":"2026-12-12","quote":"- \"bedrijfsafvalwater\" : alle afvalwater dat niet voldoet aan de bepalingen van huishoudelijk afvalwater, koelwater of bemalingswater;"},{"id":"e16","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-1d3508299b3281f11d303abd","versionId":"1533300","versionStart":"2026-12-12","quote":"- \"afvalwater\" : het verontreinigde water waarvan men zich ontdoet, zich moet ontdoen of de intentie heeft zich van te ontdoen, met uitzondering van hemelwater dat niet in aanraking is geweest met verontreinigende stoffen, en water afkomstig van een drainering;"},{"id":"e17","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-29d2d7beb1c19ebd1607500f","versionId":"1533300","versionStart":"2026-12-12","quote":"- \"koelwater\" : het water dat in de nijverheid voor afkoeling gebruikt wordt en dat niet in aanraking is gekomen met af te koelen stoffen of met andere verontreinigende stoffen;"},{"id":"e18","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-4b1ad2f235ecee5f845fb190","versionId":"1533300","versionStart":"2026-12-12","quote":"- \"bemalingswater\": opgepompt grond- en bodemwater bij een bemaling;"},{"id":"e19","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c26d8e280186c83daef79937","versionStart":"2025-04-08","quote":"- afvalwater, afkomstig van afvalwaterzuive­rings-in­stal­laties zoals bedoeld in rubriek 3.6.,"},{"id":"e20","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9594fc4aefe84d6c98cbbaec","versionStart":"2025-04-08","quote":"De bepalingen van dit artikel zijn van toepassing op het lozen van bemalingswater als vermeld in rubriek 3.8 van de indelingslijst."},{"id":"e21","sourceId":"flemish-vlarem-ii-1995","passageId":"p-98e485dc9a4e8e263c9b4f4a","versionStart":"2025-04-08","quote":"§2. Het volume en de kwaliteit van het geloosde bemalingswater worden gecontroleerd met een meetmethode conform afdeling 5.53.3 en onderafdeling 5.53.6.1 en 5.53.6.1/1."},{"id":"e22","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2d3453c245856b65012f9482","versionStart":"2025-04-08","quote":"§3. Voor het lozen van bemalingswater gelden de volgende lozingsvoorwaarden:"},{"id":"e23","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ec7d9c56113851331edd2d20","versionStart":"2025-04-08","quote":"e) volumes groter dan 10 m³ per uur mogen alleen geloosd worden in een openbare riolering die is aangesloten op een rioolwaterzuiveringsinstallatie, na de uitdrukkelijke toelating van de exploitant van die installatie;"},{"id":"e24","sourceId":"flemish-vlarem-ii-1995","passageId":"p-070110455d009df6ac93da7e","versionStart":"2025-04-08","quote":"Het te lozen bemalingswater dat voor de lozing niet ingedeeld is, voldoet aan de volgende voorwaarden:"},{"id":"e25","sourceId":"flemish-vlarem-ii-1995","passageId":"p-05b9c306ade37ffa09c11006","versionStart":"2017-02-23","quote":"§ 1. De algemene voorwaarden voor het lozen van koelwater in de gewone oppervlaktewateren en in de kunstmatige afvoerwegen voor hemelwater en voor het lozen van koelwater, ingedeeld in klasse 3, in de openbare riolering en de collectoren, luiden als volgt:"},{"id":"e26","sourceId":"flemish-vlarem-ii-1995","passageId":"p-769507f84b034630248afc91","versionStart":"2022-11-26","quote":"§ 2. Indien dit nodig is om de voor het ontvangende oppervlak­tewater geldende kwaliteitsnormen te kun­nen bereiken, wor­den overeenkomstig het bepaalde in arti­kel 3.3.0.1. in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit emissiegrens­waarden opgelegd die stren­ger zijn dan de algemene of sectorale voorwaarden. Voor de parameters die in de sectorale voorwaarden met de nota v.g.t.g. zijn aange­duid wor­den in de vergunning emissiegrens­waarden opgelegd."},{"id":"e27","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a2fad665bb2bae1c33e1731e","versionStart":"2022-11-26","quote":"§ 5. In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen voor parameters, waarvoor voor het ontvan­gende oppervlaktewater mi­lieukwali­teitsnormen van kracht zijn, maar geen emis­sie­grenswaarde is bepaald in de algemene of sectoriële voorwaarden, emissie­grens­waarden worden opgelegd in functie van de te bereiken kwa­liteitsnor­men."},{"id":"e28","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3b7febc7834c3e5e2f2a09cc","versionStart":"2022-11-26","quote":"als aan al de volgende voorwaarden is voldaan :"},{"id":"e29","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e0e10f44d8d991926264bdb4","versionStart":"2019-10-01","quote":"§ 1. De lozing van bedrijfsafvalwater in de kunstmatige afvoerwegen voor hemelwater of in het gedeelte van een gescheiden riolering voor de afvoer van hemelwater is verboden, behalve - mits uitdrukkelijke vergunning - indien het bedrijfsafvalwater betreft dat voldoet aan de bijzondere voorwaarden zoals bepaald in de vergunning."},{"id":"e30","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3d112a522461e64f6d17efe1","versionStart":"2019-01-01","quote":"2° Voor de lozing van bedrijfsafvalwater dat één of meer gevaarlijke stoffen van bijlage 2C bevat gelden dezelfde algemene emissiegrenswaarden als in de Afdeling 4.2.2. voorgeschreven voor de lozing van bedrijfsafvalwater dat geen gevaarlijke stoffen bevat, behoudens het bepaalde onder 3° hierna."},{"id":"e31","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7731d5b223eff5621f830f7f","versionStart":"2017-02-23","quote":"Hetzelfde geldt eveneens voor de lozing in oppervlaktewateren van stoffen die eutrofiring van de ontvangende wateren kunnen veroorzaken."},{"id":"e32","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c26d8e280186c83daef79937","versionStart":"2025-04-08","quote":"- huishoudelijk afvalwater zoals bedoeld in de ru­briek 3.2."},{"id":"e33","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-feb5ff32856e85da5a15671c","versionId":"1553162","versionStart":"2026-11-03","quote":"3.4. | het, zonder behandeling in een afvalwaterzuiveringsinstallatie, lozen van bedrijfsafvalwater"},{"id":"e34","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-038ce67f10dff6c94c3455a6","versionId":"1553162","versionStart":"2026-11-03","quote":"3.7. | Het lozen van bedrijfsafvalwater afkomstig van het gebruik van oppervlaktewater uitsluitend voor thermische energieopslag"},{"id":"e35","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-7cc766fe0a4334822966952c","versionId":"1553162","versionStart":"2026-11-03","quote":"3.6. | 3. | voor de behandeling van bedrijfsafvalwater"},{"id":"e36","sourceId":"flemish-vlarem-ii-1995","passageId":"p-447ba3d0307c36d2eeb1000f","versionStart":"2026-11-03","versionEnd":"2026-12-10","quote":"- \"bedrijfsafvalwater\" : alle afvalwater dat niet voldoet aan de bepalingen van huishoudelijk afvalwater, koelwater of bemalingswater;"}],"actor":{"text":"Operator of a classified discharge of company wastewater ('bedrijfsafvalwater') within chapter 4.2 of VLAREM II. Someone who discharges only dewatering water, cooling water or domestic wastewater is not addressed by this article. The sentence is worded passively ('moet de lozing ... beantwoorden') and does not name the person; that this is the operator is a reading.","evidenceIds":["e1","e2","e15"]},"action":{"text":"Ensures that the discharge meets the general conditions of art. 4.2.2.1.1, which are the general conditions for discharging company wastewater without dangerous substances into ordinary surface water or in the outlying area still to be optimised individually. Where annex 5.3.2 sets emission limits for the type of activity, those limits apply instead of the general limits (see exceptions).","evidenceIds":["e1","e5","e6","e7"]},"conditions":[{"text":"The water is company wastewater. Art. 1.1.2 defines this as all wastewater that is not domestic wastewater, cooling water or dewatering water. Wastewater is polluted water that one discards, must discard or intends to discard; rainwater that has not touched polluting substances and water from a drainage are not wastewater.","evidenceIds":["e15","e16","e1"]},{"text":"The discharge is within chapter 4.2 (art. 4.2.1.1) and so classified. For company wastewater the rubrics are 3.4 (discharge without treatment in a wastewater treatment plant), 3.7 (surface water used only for thermal energy storage) and, for wastewater from treatment plants, 3.6, with 3.6.3 for the treatment of company wastewater. The chapter also covers dewatering water (3.8), cooling water (3.5) and domestic wastewater (3.2), but this article does not.","evidenceIds":["e2","e19","e32","e33","e34","e35","e15"]},{"text":"The municipal zoning plan of the municipality has been finally adopted.","evidenceIds":["e1"]},{"text":"The discharge is located in the outlying area still to be optimised individually (individueel te optimaliseren buitengebied).","evidenceIds":["e1"]},{"text":"The company wastewater contains no dangerous substances: under art. 4.2.2.1 the company wastewater of this section may contain no substances in concentrations above the classification criteria in the column 'indelingscriterium GS (gevaarlijke stoffen)' of art. 3 of annex 2.3.1 that are to be regarded as dangerous substances under annex 2C or belong to the families and groups of substances listed there, nor any other substance in a level that could be directly or indirectly harmful to human health, flora or fauna. The same applies to discharging into surface water substances that can cause eutrophication of the receiving water.","evidenceIds":["e1","e4","e31"]},{"text":"Subsection 4.2.2.3 is headed 'Lozing van bedrijfsafvalwater dat geen gevaarlijke stoffen bevat, in de openbare riolering' (discharge into the public sewer). Art. 4.2.2.3.2 itself does not repeat that limit. Art. 4.2.2.1.1 sets the same conditions for discharges into ordinary surface water and for discharges in this area.","evidenceIds":["e10","e1","e5"]},{"text":"Discharges that are not in any treatment zone of the zoning plans follow the conditions of parts 4 and 5 for this same area, unless the environmental permit provides otherwise (art. 4.2.1.3, § 6).","evidenceIds":["e9"]}],"exceptions":[{"text":"Sector limits: by way of derogation from the general emission limits of chapter 4.2, discharges of company wastewater follow, according to the type of activity, the emission limits of annex 5.3.2. In this area those are the annex limits for discharge into surface water (art. 5.3.2.4, § 1, 2°, version from 26 November 2022). Only the emission limits are replaced. Check annex 5.3.2 for the activity first.","evidenceIds":["e6","e7","e14"]},{"text":"Stricter permit limits: where this is needed to reach the quality standards of the receiving surface water, the environmental permit imposes emission limits stricter than the general or sector conditions, and it sets the limits for parameters marked 'v.g.t.g.' in the sector conditions (art. 5.3.2.4, § 2). It can also set limits for parameters that have a quality standard for the receiving water but no general or sector limit (§ 5). So check the permit as well.","evidenceIds":["e26","e27"]},{"text":"Higher permit limits: on the basis of far-reaching water-saving measures the permit authority may allow higher limits than those of § 1 for certain parameters, only if all conditions of art. 5.3.2.4, § 3 are met.","evidenceIds":["e8","e28"]},{"text":"Dewatering water ('bemalingswater': groundwater and soil water pumped up in a dewatering) is not company wastewater and does not follow this article. If its discharge is classified in rubric 3.8, art. 4.2.9.1 applies (version from 8 April 2025): its own discharge conditions in § 3, a check of the volume and quality discharged (§ 2) and, for more than 10 m³ an hour into a public sewer connected to a sewage treatment plant, the express consent of the operator of that plant. If its discharge is not classified, art. 6.2.2.1.2, § 5 sets the conditions. See lk-e30c5ee8-ea4e-46fb-a98a-aa20627272af (surface water), lk-5a71b8f4-b8bd-408e-88fa-99f7f7b729dd (public sewer) and lk-7b940a3b-d70e-4225-92d9-29eb66c0892e (not classified).","evidenceIds":["e18","e15","e20","e21","e22","e23","e24","e11","e12"]},{"text":"Cooling water (water used in industry for cooling that has not touched the substances to be cooled or other polluting substances) follows section 4.2.4, starting with art. 4.2.4.1, not this article.","evidenceIds":["e17","e15","e25"]},{"text":"Company wastewater that contains dangerous substances follows section 4.2.3. Art. 4.2.3.1, 2° applies the same general emission limits as section 4.2.2 to it, subject to 3° of that article.","evidenceIds":["e30"]},{"text":"Discharging company wastewater into artificial rainwater drains or into the rainwater part of a separated sewer is prohibited, except, with an express permit, company wastewater that meets the special conditions of the permit (art. 4.2.1.3, § 1; lk-08ae4a2a-71f4-408e-ab23-19e8bc70fd9c). Meeting art. 4.2.2.1.1 does not lift that prohibition.","evidenceIds":["e29"]},{"text":"Discharges that rubric 3 of the classification list does not classify are outside the rubrics to which chapter 4.2 applies. An example is washing water from cleaning tunnel walls, on condition that the detergents used are fully biodegradable (rubric 3, note 2, j), version from 3 November 2026; the full list is longer).","evidenceIds":["e11","e13","e2"]}],"timing":[{"text":"For existing permitted or notified discharges, the conditions of subsection 4.2.2.3 that are stricter than the situation before the final adoption of the municipal zoning plan take effect on the first day of the 29th month after that final adoption (art. 4.2.2.3.3).","evidenceIds":["e3"]},{"text":"Art. 4.2.2.3.2 is archived in its version from 1 August 2008; the definitions of art. 1.1.2 are quoted from the version from 12 December 2026 and had the same wording in the version from 3 November 2026.","evidenceIds":["e1","e15","e36"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995): arts. 4.2.2.3.2 and 4.2.2.3.3 in their versions from 1 August 2008, art. 4.2.2.1.1 from 31 March 2012, art. 4.2.2.1 from 23 February 2017, arts. 4.2.1.1, 4.2.9.1 and 6.2.2.1.2 from 8 April 2025 and art. 5.3.2.4 from 26 November 2022, all without end date; the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 lists arts. 4.2.1.1, 4.2.2.1.1, 4.2.2.3.2 and 4.2.2.3.3 in the same open-ended versions and shows art. 4.2.2.3.2 with the same wording. Art. 1.1.2 is quoted from the version from 12 December 2026 (flemish-vlarem-ii-art-1-1-2-2026-12-12); the definitions used have the same wording in the archived versions from 3 November and 11 December 2026. The authentic Belgian Official Gazette text, the municipal zoning plans, annexes 2C, 2.3.1 and 5.3.2 and permit conditions were not checked.","Art. 4.2.2.1.1 sets, among others, a pH between 6.5 and 9, a five-day biochemical oxygen demand of at most 25 mg/l, a temperature of at most 30 °C (up to 35 °C only if the permit says so and in the cases named there) and at most 60 mg/l suspended solids; it also has rules for disinfection, settleable matter, oils and surfactants, and adjusts some values where surface water or groundwater was used. Its conditions are not restated in full here. Nor are the duties on a control point, sampling and self-monitoring of section 4.2.5. The deferred effect of art. 4.2.2.3.3 is also stated in lk-4ade900f-b6d8-4044-ba93-9c75b8d51c12. A discharge in the central area or the collectively optimised or to-be-optimised outlying area falls under art. 4.2.2.3.1 instead (lk-713c7116-fd45-48bb-9d26-45caa4531473).","The Dutch term 'individueel te optimaliseren buitengebied' is rendered as the outlying area still to be optimised individually.","Research proposition, not validated. Empty arrays do not establish the absence of further conditions, exceptions or deadlines. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e11","e12","e13","e1","e2","e3","e4","e5","e6","e7","e14","e36"],"note":"Later than strictly necessary. Latest start among the quoted parts: rubric 3 of the classification list is archived in the version from 3 November 2026, and the oldest archived version of the definitions in art. 1.1.2 has the same date (the current version, from 12 December 2026, has the same wording for the parts used). Art. 4.2.2.3.2 itself starts on 1 August 2008, art. 5.3.2.4 is archived from 26 November 2022 and the scope article 4.2.1.1 from 8 April 2025. For existing discharges in a given municipality the stricter conditions start on the first day of the 29th month after the final adoption of its zoning plan."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-d3f9e0a5-bf0e-40eb-b1ae-f969b8d51c10

- inputSha256: `a466807d16b07b0f94738f56abfe0048879dfc90185210d46d6172559fe6b8c9`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-68ca1dfd2e8d66f27330c037 (cited), flemish-vlarem-ii-1995/p-d3f9e0a5bf0e10eb91aef969 (cited), flemish-vlarem-ii-1995/p-24c934246efdd847667575d5 (cited), flemish-vlarem-ii-1995/p-d03b634d01b0d16ad2f819b9 (context), flemish-vlarem-ii-1995/p-bd79acb8b16ec50968d6c9bf (context), flemish-vlarem-ii-1995/p-e8b83401d97fa00c81dfe5af (cited), flemish-vlarem-ii-1995/p-a0649d6b6fa10acd6ef4d3a1 (context), flemish-vlarem-ii-1995/p-f56c4d71e20a7ddb7a5234b2 (context), flemish-vlarem-ii-1995/p-f5c36cd1fcec142f7ef44543 (cited), flemish-vlarem-ii-1995/p-0e9db84cb237e9642be7e03e (context), flemish-vlarem-ii-1995/p-c3abc7ad3902d7fc9b3b6fa4 (context), flemish-vlarem-ii-1995/p-c608d367eeaccc16ad48542e (cited), flemish-vlarem-ii-1995/p-a0b74376fdcf3c78108c966e (cited), flemish-vlarem-ii-1995/p-291f901eb8866f8f2efb11ff (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-38a7810f60b05bad2e4408fa (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-cd80f0ade0773ec46a574d8a (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-bf2a3d108e46d82c59dbecac (context), flemish-vlarem-ii-1995/p-dd80d0b977ea1a66a5b73c85 (context), flemish-vlarem-ii-1995/p-e4b39dd5f777c1d214d91bc8 (cited), flemish-vlarem-ii-1995/p-6518232bcec7a36ed158dfcb (cited), flemish-vlarem-ii-1995/p-c0690100b031bffcc5725bad (context), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-ad806de9b3d556aa9cc9dd4a (cited), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-4bc47cd66237cba60e49a3bd (cited), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-f37a045ffd60f80f30ffa8c5 (cited), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-1ecd083a4a2928bc193ca3b2 (context), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-5a21df2a304171c44103cddb (cited), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-feb5ff32856e85da5a15671c (context), flemish-vlarem-ii-1995/p-a46850660d3fb5606a479aa3 (context), flemish-vlarem-ii-1995/p-a141c62ce520c22f5603ea60 (cited), flemish-vlarem-ii-1995/p-c4bb227662c871635a9bdb4b (context), flemish-vlarem-ii-1995/p-6eb424741a9f3027c662b231 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-159c6f8b2c506a1ff14ea4d7 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-cfef7a8f2323413e87bfb5a1 (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-10f8f76dfc275523d7cd707a (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-624daf98c9489a69537fac4b (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-e3d742ec1ab40b8a78082527 (context), flemish-vlarem-ii-1995/p-b688eab79a6e7d09f805dff6 (context), flemish-vlarem-ii-1995/p-55fb1f2f63dc6b839fae3466 (cited), flemish-vlarem-ii-1995/p-5bd70ce325f0b210fcd56147 (context), flemish-vlarem-ii-1995/p-c2e5f27ad3b90a8dd390467e (context), flemish-vlarem-ii-1995/p-45dc20f17f0d1c3ad87eb4dc (cited), flemish-vlarem-ii-1995/p-777020df381d12ddd1a46b58 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d3f9e0a5-bf0e-40eb-b1ae-f969b8d51c10","kind":"obligation","title":"VLAREM II art. 5.2.4.6.1, §§ 1 and 2 (section 5.2.4, landfills of rubrics 2.3.6 and 2.4.4; a mono-landfill for dredged material is outside rubric 2.3.6 but can fall under rubric 2.4.4 if it receives more than 10 tonnes a day or has a capacity above 25,000 tonnes and is not for inert waste; special transitional rules for landfills permitted before 16 July 2001, whose parts finished by 31 December 2005 can fall outside the aftercare conditions): the landfill operator carries out a control and supervision programme in the operation and aftercare phases, whose control procedures check at least waste acceptance, the landfill processes, the environmental protection systems and the permit conditions","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d3f9e0a5bf0e10eb91aef969","versionStart":"2008-05-21","quote":"§ 1. Deze subafdeling bepaalt de controleprocedures die minimaal moeten worden uitge-voerd om na te gaan:"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d3f9e0a5bf0e10eb91aef969","versionStart":"2008-05-21","quote":"- of de afvalstoffen in overeenstemming met de criteria voor de betrokken stortplaatsklasse voor verwijdering zijn aanvaard;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d3f9e0a5bf0e10eb91aef969","versionStart":"2008-05-21","quote":"- of de processen op de stortplaats naar wens verlopen;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d3f9e0a5bf0e10eb91aef969","versionStart":"2008-05-21","quote":"- of de werking van de milieubeschermingssystemen volledig aan de verwachting beantwoordt;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d3f9e0a5bf0e10eb91aef969","versionStart":"2008-05-21","quote":"- of aan de vergunningsvoorwaarden voor de stortplaats voldaan is."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-24c934246efdd847667575d5","versionStart":"2008-05-21","quote":"§ 2. De exploitant van een stortplaats voert in de exploitatie- en nazorgfase een controle- en toezichtprogramma uit, als verder bepaald."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e8b83401d97fa00c81dfe5af","versionStart":"2013-09-20","quote":"De afdeling is van toepassing op de inrichtingen, vermeld in rubriek 2.3.6 en rubriek 2.4.4 van de indelingslijst."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f5c36cd1fcec142f7ef44543","quote":"Afdeling 5.2.4. [Stortplaatsen van afvalstoffen in of op de bodem]"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c608d367eeaccc16ad48542e","quote":"[Subafdeling 5.2.4.6. Controle- en toezichtsprocedures in de exploitatie- en nazorgfase]"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-68ca1dfd2e8d66f27330c037","versionStart":"2008-05-21","quote":"ART. 5.2.4.6.1. (vanaf 2008-05-21)"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-cd80f0ade0773ec46a574d8a","quote":"5.2.4.6.1. (21/05/2008 - ...)"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e4b39dd5f777c1d214d91bc8","versionStart":"2017-02-23","quote":"Voor de stortplaatsen, vergund vóór 16 juli 2001 gelden de volgende overgangsbepalingen:"},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e4b39dd5f777c1d214d91bc8","versionStart":"2017-02-23","quote":"1. De voorwaarden inzake inrichting en infrastructuur zijn van kracht voor die stortplaatsen of die gedeelten van de stortplaatsen die worden ingericht na 16 juli 2001.\nDe voorwaarden inzake de uitbating van de stortplaats en de aanvaarding van afvalstoffen op de stortplaats met inbegrip van de algemene bepalingen van afdeling 5.2.1 worden voor alle bestaande stortplaatsen van kracht de eerste van de vierde maand volgend op datum van publicatie van dit besluit in het Belgisch Staatsblad."},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e4b39dd5f777c1d214d91bc8","versionStart":"2017-02-23","quote":"De voorwaarden inzake afwerking en nazorg worden van kracht voor die gedeelten van de stortplaats die:\n- worden ingericht na 16 juli 2001, of\n- worden in gebruik genomen na publicatie van dit besluit in het Belgisch Staatsblad, of\n- niet definitief zijn afgewerkt op 31 december 2005."},{"id":"e15","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6518232bcec7a36ed158dfcb","versionStart":"2017-02-23","quote":"De stortplaatsen waarvoor geen vergunning tot voortzetting van de exploitatie wordt verleend moeten zo spoedig mogelijk en uiterlijk tegen 31 december 2005 worden gesloten overeenkomstig de bepalingen van de eerdere vergunning inzake sluiting en nazorgprocedure."},{"id":"e16","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6518232bcec7a36ed158dfcb","versionStart":"2017-02-23","quote":"Indien de exploitant niet tijdig een aanpassingsplan indient, moet de stortplaats zo spoedig mogelijk en uiterlijk tegen 31 december 2005 worden gesloten. De stortplaats moet in dat geval worden afgewerkt overeenkomstig de in de vergunning opgelegde voorwaarden."},{"id":"e17","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e4b39dd5f777c1d214d91bc8","versionStart":"2017-02-23","quote":"2. de bepalingen inzake de periode van nazorg en de nazorgactiviteiten op stortplaatsen (art. 5.2.4.4.6.) gelden vanaf 1 januari 1996 voor de stortplaatsen die niet definitief zijn afgewerkt op 31 december 1995;"},{"id":"e18","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e4b39dd5f777c1d214d91bc8","versionStart":"2017-02-23","quote":"ART. 5.2.4.0.3. (vanaf 2017-02-23)"},{"id":"e19","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-ad806de9b3d556aa9cc9dd4a","versionId":"1553162","versionStart":"2026-11-03","quote":"2.3.6. | andere stortplaatsen dan de stortplaatsen, vermeld in rubriek 2.3.7, van: Het rechtstreeks terugstorten op de plaats van ontginning, van materialen of stoffen in hun natuurlijke staat, voor zover ze afkomstig zijn van geologische afzettingen die tot het tertiare of het kwartaire tijdperk behoren (zand-, klei-, leem-, mergel- en grindafzettingen) is geen stortactiviteit."},{"id":"e20","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-4bc47cd66237cba60e49a3bd","versionId":"1553162","versionStart":"2026-11-03","quote":"2.3.7. | a) | monostortplaatsen voor bagger- of ruimingsspecie"},{"id":"e21","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-5a21df2a304171c44103cddb","versionId":"1553162","versionStart":"2026-11-03","quote":"2.4.4. | a) stortplaatsen die meer dan 10 ton per dag ontvangen met uitzondering van stortplaatsen voor inerte afvalstoffen"},{"id":"e22","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-5a21df2a304171c44103cddb","versionId":"1553162","versionStart":"2026-11-03","quote":"2.4.4. | b) stortplaatsen die een totale capaciteit van meer dan 25.000 ton hebben, met uitzondering van stortplaatsen voor inerte afvalstoffen"},{"id":"e23","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-f37a045ffd60f80f30ffa8c5","versionId":"1553162","versionStart":"2026-11-03","quote":"2.4. | afvalbeheer in het kader van industriële emissies Voor rubriek 2.4.1 en 2.4.3, a) en b), wordt de capaciteit bepaald op dit rubrieksniveau en niet op het niveau van de onderliggende opsplitsing van die rubrieken. (Er kan een overlapping zijn met andere subrubrieken van rubriek 2.)"},{"id":"e24","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a141c62ce520c22f5603ea60","versionStart":"2017-02-23","quote":"Tenzij anders bepaald in de toepasselijke reglementeringen of in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit moeten de inrichtingen bedoeld in de rubriek 2.3.7, a) van de indelingslijst voldoen aan de door deze subafdeling vastgestelde milieuvoorwaarden."},{"id":"e25","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a0b74376fdcf3c78108c966e","quote":"[Afdeling 5.2.5. Monostortplaatsen voor baggerspecie afkomstig uit de oppervlaktewateren behorende tot het openbaar hydrografisch net (ing. BVR 19 september 2008)]"},{"id":"e26","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-ad806de9b3d556aa9cc9dd4a","versionId":"1553162","versionStart":"2026-11-03","quote":"2.3.6. | a) | categorie 3: stortplaats voor inerte afvalstoffen"},{"id":"e27","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-4bc47cd66237cba60e49a3bd","versionId":"1553162","versionStart":"2026-11-03","quote":"2.3.6. | a) | 2° | | monostortplaats voor inerte afvalstoffen"},{"id":"e28","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-4bc47cd66237cba60e49a3bd","versionId":"1553162","versionStart":"2026-11-03","quote":"2.3.6. | b) | 4° | | monostortplaats voor andere niet-gevaarlijke afvalstoffen dan inerte afvalstoffen"},{"id":"e29","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-4bc47cd66237cba60e49a3bd","versionId":"1553162","versionStart":"2026-11-03","quote":"2.3.6. | c) | 2° | | monostortplaats voor gevaarlijke afvalstoffen"},{"id":"e30","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-4bc47cd66237cba60e49a3bd","versionId":"1553162","versionStart":"2026-11-03","quote":"2.3.6. | c) | 3° | | monostortplaatsen voor gevaarlijke afvalstoffen die bestaan uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is"},{"id":"e31","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-cfef7a8f2323413e87bfb5a1","versionId":"1533300","versionStart":"2026-12-12","quote":"- \"stortplaats\": een afvalverwijderingsterrein voor het storten van afvalstoffen op of in de bodem, met inbegrip van:"},{"id":"e32","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-10f8f76dfc275523d7cd707a","versionId":"1533300","versionStart":"2026-12-12","quote":"- interne afvalstortplaatsen (d.w.z. waar een afvalproduct zijn eigen afval op de plaats van de productie verwijdert, en\n- een terrein dat permanent (d.w.z. meer dan een jaar lang) wordt gebruikt voor de tijdelijke opslag, maar met uitsluiting van:\n- voorzieningen waar afvalstoffen worden uitgeladen ter voorbereiding van verder transport voor terugwinning, behandeling of verwijdering elders, en\n- van opslag van afval voorafgaand aan terugwinning of behandeling voor een periode van in de regel minder dan drie jaar, of\n- van opslag van afvalstoffen voorafgaand aan verwijdering, voor een periode van minder dan een jaar."},{"id":"e33","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-624daf98c9489a69537fac4b","versionId":"1533300","versionStart":"2026-12-12","quote":"- \"exploitatiefase\": periode gedurende de welke de stortplaats wordt uitgebaat met inbegrip van de definitieve afwerking van de stortplaats;\n- \"nazorgfase\": periode volgend op de exploitatiefase."},{"id":"e34","sourceId":"flemish-vlarem-ii-1995","passageId":"p-55fb1f2f63dc6b839fae3466","versionStart":"2013-09-20","quote":"§ 1. De periode van nazorg voor een categorie 1, 2 en 3 stortplaats bedraagt ten minste 30 jaar. De periode van nazorg vangt aan op datum van het proces-verbaal van de toezichthouder houdende vaststelling van de definitieve afwerking van de stortplaats."},{"id":"e35","sourceId":"flemish-vlarem-ii-1995","passageId":"p-55fb1f2f63dc6b839fae3466","versionStart":"2013-09-20","quote":"De vergunningverlenende overheid kan de periode van nazorg verlengen"},{"id":"e36","sourceId":"flemish-vlarem-ii-1995","passageId":"p-45dc20f17f0d1c3ad87eb4dc","versionStart":"2026-11-03","versionEnd":"2026-12-10","quote":"- \"stortplaats\": een afvalverwijderingsterrein voor het storten van afvalstoffen op of in de bodem, met inbegrip van:"}],"actor":{"text":"Operator (exploitant) of a landfill under section 5.2.4 of VLAREM II, which applies to installations of rubrics 2.3.6 and 2.4.4 of the classification list (art. 5.2.4.0.1).","evidenceIds":["e6","e7","e8"]},"action":{"text":"Carries out a control and supervision programme in the operation and aftercare phases, as further laid down in subsection 5.2.4.6. Under § 1 the control procedures of that subsection are the minimum needed to check that the waste is accepted for disposal in line with the criteria for the landfill class concerned, that the processes on the landfill run as intended, that the environmental protection systems work fully as expected and that the permit conditions for the landfill are met.","evidenceIds":["e6","e1","e2","e3","e4","e5","e9"]},"conditions":[{"text":"Landfill within section 5.2.4: an installation of rubric 2.3.6 or 2.4.4 of the classification list (art. 5.2.4.0.1). Falling under one of the two is enough: rubric 2.4 says that it can overlap with other subrubrics of rubric 2 (annex 1, version from 3 November 2026).","evidenceIds":["e7","e8","e23"]},{"text":"Rubric 2.3.6 covers landfills other than those of rubric 2.3.7, without a minimum size: landfills for inert, non-hazardous and hazardous waste, including mono-landfills for such waste, for example for asbestos cement and other building materials with bonded asbestos.","evidenceIds":["e19","e26","e27","e28","e29","e30"]},{"text":"Rubric 2.4.4 covers landfills that receive more than 10 tonnes a day or have a total capacity of more than 25,000 tonnes, except landfills for inert waste. An inert-waste landfill is therefore covered through rubric 2.3.6, a), not through rubric 2.4.4.","evidenceIds":["e21","e22","e26"]},{"text":"Landfill means a waste disposal site for depositing waste on or in the ground. It includes internal sites where waste is disposed of at the place of production, and a site used permanently (more than one year) for temporary storage. It does not include facilities where waste is unloaded to prepare it for transport elsewhere, storage before recovery or treatment for, as a rule, less than three years, or storage before disposal for less than one year (art. 1.1.2).","evidenceIds":["e31","e32"]}],"exceptions":[{"text":"Not landfilling, and so not under rubric 2.3.6: putting materials or substances in their natural state directly back at the place of extraction, if they come from Tertiary or Quaternary deposits (sand, clay, loam, marl and gravel).","evidenceIds":["e19"]},{"text":"Mono-landfills for dredged or cleared sediment belong to rubric 2.3.7, a), so rubric 2.3.6 does not bring them under section 5.2.4. That does not put them outside the section in all cases: one that receives more than 10 tonnes a day or has a total capacity of more than 25,000 tonnes, and is not a landfill for inert waste, also meets the wording of rubric 2.4.4, which has no exception for dredged material. It then falls under section 5.2.4, including this programme. In any case landfills of rubric 2.3.7, a) have their own conditions in section 5.2.5 (art. 5.2.5.1.1). That both sections can apply together is a reading of the rubrics and art. 5.2.4.0.1; the text read does not say how the two sections relate.","evidenceIds":["e19","e20","e21","e22","e23","e7","e24","e25"]},{"text":"Landfills permitted before 16 July 2001 (art. 5.2.4.0.3, point 2): the conditions on finishing and aftercare apply only to parts laid out after 16 July 2001, or taken into use after publication of the amending decree in the Belgian Official Gazette, or not definitively finished on 31 December 2005. A part that meets none of these is outside those conditions. The article does not name subsection 5.2.4.6; that its aftercare checks belong to the conditions on aftercare is a reading. Conditions on layout and infrastructure apply only to landfills or parts laid out after 16 July 2001. Conditions on operation and on accepting waste have applied to all existing landfills since the first day of the fourth month after that publication.","evidenceIds":["e12","e13","e14"]},{"text":"Landfills that got no permission to continue had to close by 31 December 2005 at the latest under the closure and aftercare rules of their earlier permit. Landfills whose operator filed no adaptation plan in time had to close by the same date and be finished under the permit conditions (art. 5.2.4.0.3, point 2).","evidenceIds":["e15","e16"]},{"text":"Older transition (art. 5.2.4.0.3, point 1): the provisions on the aftercare period and activities (then art. 5.2.4.4.6) applied from 1 January 1996 to landfills not definitively finished on 31 December 1995.","evidenceIds":["e17"]}],"timing":[{"text":"During the operation phase and the aftercare phase of the landfill. The operation phase includes the definitive finishing of the landfill; the aftercare phase follows it (art. 1.1.2).","evidenceIds":["e6","e9","e33"]},{"text":"Aftercare lasts at least 30 years for landfills of categories 1, 2 and 3, counted from the date of the supervisor's report establishing the definitive finishing; the permit authority can extend it (art. 5.2.4.5.4, § 1, version from 20 September 2013).","evidenceIds":["e34","e35"]},{"text":"Art. 5.2.4.6.1 in the version from 21 May 2008, listed with no end date in the Codex copy of 13 December 2026 (21/05/2008 - ...); art. 5.2.4.0.1 in the version from 20 September 2013.","evidenceIds":["e10","e11","e7"]},{"text":"Art. 5.2.4.0.3 (version from 23 February 2017) holds the transitional provisions; its dates have passed, but they still decide which old landfills or parts are covered (see exceptions).","evidenceIds":["e12","e14","e18"]}],"limitations":["Paragraph 1 sets out what the control procedures of subsection 5.2.4.6 must at least check and imposes no duty by itself; the duty to carry out the programme is in § 2. The procedures themselves are not restated: they are in arts. 5.2.4.6.2 (water, leachate and gas), 5.2.4.6.3 (groundwater), 5.2.4.6.4 (topography), 5.2.4.6.5 (report at least once a year) and 5.2.4.6.6 (temporary storage of metallic mercury for more than a year). They differ by landfill category and phase. Paragraphs 3 (notifying significant adverse environmental effects and following the corrective measures decided by the supervising authority) and 4 (analyses by a recognised laboratory, lk-4b960715-2235-4b4d-aa5d-6789a7c49b0c) are not stated here.","Transitional art. 5.2.4.0.3 was read. The publication date of the amending decree and the individual adaptation plans, which can set their own transition up to 16 July 2009, were not checked. Point 3 of that article concerns waste acceptance (subsection 5.2.4.1) and the category of existing landfills, not this programme.","Archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995) and the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13); rubrics 2.3.6, 2.3.7, 2.4 and 2.4.4 are quoted from annex 1 in the version from 3 November 2026. Art. 1.1.2 is quoted from the version from 12 December 2026 (flemish-vlarem-ii-art-1-1-2-2026-12-12); the definitions used have the same wording in the archived versions from 3 November and 11 December 2026. The Official Gazette texts and the permit were not read. The further conditions of section 5.2.5 for mono-landfills for dredged material are not stated here.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e19","e20","e21","e22","e7","e18","e10","e1","e6","e23","e36"],"note":"Later than strictly necessary. Latest start among the quoted parts: rubrics 2.3.6, 2.3.7, 2.4 and 2.4.4 of the classification list are archived in the version from 3 November 2026, and the oldest archived version of the definitions in art. 1.1.2 has the same date (the current version, from 12 December 2026, has the same wording for the parts used). Art. 5.2.4.6.1 itself starts on 21 May 2008, the scope article 5.2.4.0.1 on 20 September 2013 and the archived version of art. 5.2.4.0.3 on 23 February 2017."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-e8e9ccdb-c348-4429-b339-e048b8d51c20

- inputSha256: `cdd3ebed108408229fd7d53dbb054504ff16f524944d070400a3ac7e2bfddb17`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-27e88419b2eb1cd22dae86f2 (context), flemish-vlarem-ii-1995/p-e8e9ccdbc3482429f339e048 (cited), flemish-vlarem-ii-1995/p-3649200ba22cc5b5e8e6d832 (context), flemish-vlarem-ii-1995/p-dbb91123f49de3b3af9b78c6 (context), flemish-vlarem-ii-1995/p-6b41eed069b5a47e27bb2daf (cited), flemish-vlarem-ii-1995/p-65b8aee2c5415ac26efb8617 (context), flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03/p-e589999519d0f5401ab02d14 (context), flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03/p-37c7ca19bfb27e376a197f9e (cited), flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03/p-9691dbddea79ed479596f1e5 (context), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-e5ca982197ccde158177b23f (cited), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-a9bf651e42ad60929745d4da (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e8e9ccdb-c348-4429-b339-e048b8d51c20","kind":"definition","title":"VLAREM II art. 5.4.3.2.1 (scope of subsection 5.4.3.2, vehicle refinishing; article version from 7 September 2009): the subsection applies to installations of subrubric 59.3, 2° (coating of trailers), and to installations of subrubric 4.3 only as far as they coat vehicles or parts of them for repair, protection or decoration outside the factory; it does not apply where the spraying is directly linked to the production of new vehicles in the same installation","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e8e9ccdbc3482429f339e048","versionStart":"2009-09-07","quote":"De bepalingen van deze subafdeling gelden met behoud van de toepassing van de bepalingen van subafdeling 5.4.3.1 en hoofdstuk 5.59. Ze zijn van toepassing op de inrichtingen, vermeld in subrubriek 59.3, 2°, van de indelingslijst. Ze zijn tevens van toepassing op de inrichtingen, vermeld in subrubriek 4.3, voor zover er de activiteit « aanbrengen van een coating op voertuigen of een deel daarvan als onderdeel van de reparatie, de bescherming of de decoratie van voertuigen buiten de fabriek » wordt uitgeoefend. De bepalingen van deze subafdeling gelden niet als de spuitactiviteiten rechtstreeks gekoppeld zijn aan de productie van nieuwe voertuigen binnen dezelfde inrichting."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6b41eed069b5a47e27bb2daf","quote":"De bepalingen van dit hoofdstuk zijn niet van toepassing op de drooginstallaties die een integrerend deel uitmaken van de spuitcabine met als enig doel het drogingsproces te activeren en waarvan de objecttemperatuur de 100°C niet overschrijdt."},{"id":"e3","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-37c7ca19bfb27e376a197f9e","versionId":"1553172","versionStart":"2026-11-03","quote":"59.3. | overspuiten van voertuigen alle industriële of commerciële activiteiten en daarmee verband houdende ontvettingsactiviteiten waaronder: | | | | 3 | | | | A"},{"id":"e4","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-37c7ca19bfb27e376a197f9e","versionId":"1553172","versionStart":"2026-11-03","quote":"59.3. | 2° | | | het aanbrengen van een coating op aanhangwagens (met inbegrip van opleggers), gedefinieerd als categorie O in artikel 1, §1, 3°, van het koninklijk besluit van 15 maart 1968 houdende algemeen reglement op de technische eisen waaraan de auto’s, hun aanhangwagens, hun onderdelen en hun veiligheidstoebehoren moeten voldoen"},{"id":"e5","sourceId":"flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03","passageId":"p-e5ca982197ccde158177b23f","versionId":"1553163","versionStart":"2026-11-03","quote":"inrichtingen voor het mechanisch, pneumatisch of elektrostatisch aanbrengen van bedekkingsmiddelen Uitzondering (uitgezonderd het aanbrengen van bedekkingsmiddelen met behulp van rol, spuitbus, kwast of borstel, het aanbrengen van bedekkingsmiddelen aan een gebouw of een andere vaste constructie, en het aanbrengen van wegmarkeringen en de activiteiten, vermeld in rubriek 11 (drukken))"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e8e9ccdbc3482429f339e048","versionStart":"2009-09-07","quote":"ART. 5.4.3.2.1. (vanaf 2009-09-07)"}],"actor":{"text":"Operator of a classified installation who must know whether subsection 5.4.3.2 applies. The article names no addressee; the operator is inferred.","evidenceIds":["e1"]},"action":{"text":"Apply subsection 5.4.3.2 to (1) installations of subrubric 59.3, 2°, and (2) installations of subrubric 4.3, but only as far as they coat vehicles or parts of vehicles as part of the repair, protection or decoration of vehicles outside the factory.","evidenceIds":["e1"]},"conditions":[{"text":"Subrubric 59.3, 2°, in the classification list from 3 November 2026: under vehicle refinishing, the coating of trailers, including semi-trailers (category O).","evidenceIds":["e3","e4"]},{"text":"Subrubric 4.3 in the same list: installations for the mechanical, pneumatic or electrostatic application of coatings. It excepts application with a roller, spray can or brush, coating of a building or other fixed construction, road markings, and the activities of rubric 11 (printing).","evidenceIds":["e5"]},{"text":"The subsection applies without prejudice to subsection 5.4.3.1 and chapter 5.59, so those rules can apply as well.","evidenceIds":["e1"]}],"exceptions":[{"text":"The subsection does not apply where the spraying is directly linked to the production of new vehicles in the same installation.","evidenceIds":["e1"]},{"text":"Chapter 5.4 as a whole does not apply to drying installations that are an integral part of the spray booth, serve only to speed up drying and keep the object temperature at or below 100 °C (art. 5.4.1.1).","evidenceIds":["e2"]}],"limitations":["Read in the archived Codex Vlaanderen copy of VLAREM II (flemish-vlarem-ii-1995): art. 5.4.3.2.1 in its version from 7 September 2009, art. 5.4.1.1 without a printed start date. The Belgian Official Gazette text and permit conditions were not checked.","What subrubrics 59.3, 2°, and 4.3 said when art. 5.4.3.2.1 took effect is not archived. The capacity thresholds and classes of subrubric 4.3 are not stated here; whether an installation is classified must be checked in the list.","Research proposition only, not legal advice and not an executable rule. Empty arrays do not establish that no other conditions or exceptions exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e3","e4","e5","e6","e1","e2"],"note":"Later than strictly necessary: start of the archived version of the classification list, whose rubrics 4.3 and 59.3 the record describes. The scope article 5.4.3.2.1 itself is archived from 7 September 2009 and applied in these words from then, with an earlier version of the list."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text (Codex Vlaanderen copy of 13 December 2026); later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-beb49ef9-9d52-4c4c-9ed2-9834f02e29ec

- inputSha256: `1036bbf6e6ca741eeecd18281c1c7594629e571f9899ad75f1763bb235396ae7`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-f389c90800b415a2062c326b (cited), flemish-vlarem-ii-1995/p-17ee8dc7a007885350b9db94 (cited), flemish-vlarem-ii-1995/p-4ece3137865d15b43b3ee835 (context), flemish-vlarem-ii-1995/p-a5c1dd727db59d640acc8adb (context), flemish-vlarem-ii-1995/p-b450be85c9d09d3ac9634d51 (context), flemish-vlarem-ii-1995/p-e5105981344cd985ee9aa7db (cited), flemish-vlarem-ii-1995/p-add271578a63200e28dfba34 (context), flemish-vlarem-ii-1995/p-7b114f9e74269e71ff6f8325 (context), flemish-vlarem-ii-1995/p-e82c354fc99b52790dd7b76f (cited), flemish-vlarem-ii-1995/p-1c5a4bebefe103b8bd55e340 (context), flemish-vlarem-ii-1995/p-464746ec4d83dd7210468eb0 (context), flemish-vlarem-ii-1995/p-026bb255a560453825cf219a (cited), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-616080d736b9a0de54f47319 (cited), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-c71c1ef07d662b2559e980e2 (cited), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-b9dbddf4eef21b1827f6c1d6 (cited), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-c6834de3be56f462fcd8ba52 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-e1549afe69e01a3c7a3eb9b9 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-cf4220667155f539c1545c86 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-d67951eff2b1a61459ede122 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-73d703103a355fb4ae3727bd (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-5915d93bf1f422629071057a (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-f730e32aeba3b6012f5f231e (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-7fc0aeceae4d5d3fa56e8cda (context)

```json
{"schemaVersion":"1.2.0","id":"lk-beb49ef9-9d52-4c4c-9ed2-9834f02e29ec","kind":"obligation","title":"VLAREM II art. 5.53.4.6 § 1 (groundwater abstractions of section 5.53.4: first-class activities of rubrics 53.5, 2°, c), 53.6, 53.7, 53.8 and 53.12), where the flows of all extractions of the same environmental-technical unit count together: groundwater level measurements in the production and monitoring wells, monthly and once a year after a stop of at least 24 hours, with the automatic-recording derogation","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-17ee8dc7a007885350b9db94","versionStart":"2019-10-01","quote":"§ 1. Het grondwaterpeil in de meest cen­traal gelegen productieput en in de peilputten wordt minimaal maande­lijks gemeten."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-17ee8dc7a007885350b9db94","versionStart":"2019-10-01","quote":"Eénmaal per jaar na het stilleggen van een grondwaterwinning gedurende ten minste 24 uur tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, wordt het grondwaterpeil in de productieputten en de peil­putten gemeten."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-17ee8dc7a007885350b9db94","versionStart":"2019-10-01","quote":"In afwijking van het eerste lid, is het stilleggen van de grondwaterwinning gedurende ten minste 24 uur niet vereist als het grondwaterpeil in de meest centraal gelegen productieput en in elke peilfilter in de watervoerende laag waaruit grondwater gewonnen wordt, minstens 6-uurlijks gemeten wordt met een automatisch peilregistratiesysteem."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f389c90800b415a2062c326b","versionStart":"2019-10-01","quote":"ART. 5.53.4.6. (vanaf 2019-10-01)"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e5105981344cd985ee9aa7db","versionStart":"2025-04-08","quote":"§ 1. Deze afdeling is alleen van toepassing op activiteiten die in de eerste klasse ingedeeld zijn van rubriek 53.5.2°, c), 53.6, 53.7, 53.8 en 53.12."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-17ee8dc7a007885350b9db94","versionStart":"2019-10-01","quote":"Hierbij wordt het onon­derbroken gewonnen volume gedurende één uur voor­afgaand aan de meting geno­teerd. Eénmaal per jaar na het stilleggen van een grondwaterwinning gedurende ten minste 24 uur tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, wordt het grondwaterpeil in de productieputten en de peil­putten gemeten. De tijd van stilstand van de grond­waterwinning en de peilmetingen worden zorgvuldig genoteerd."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-17ee8dc7a007885350b9db94","versionStart":"2019-10-01","quote":"De tijd van stilstand van de grond­waterwinning en de peilmetingen worden zorgvuldig genoteerd."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-17ee8dc7a007885350b9db94","versionStart":"2019-10-01","quote":"Synchroon met de peilmeting wordt ook het totaal gewonnen volume per watervoerende laag geregistreerd. Eénmaal per jaar worden de grondwaterpeilmetingen van het automatisch peilregistratiesysteem gekalibreerd aan de hand van een manuele peilmeting. In elke productieput waarin geen automatisch peilregistratiesysteem aanwezig is, wordt ook minimaal éénmaal per jaar het grondwaterpeil gemeten."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e82c354fc99b52790dd7b76f","versionStart":"2025-04-08","quote":"Voor de grondwaterwinningen, vermeld in rubriek 53.6, 3°, en rubriek 53.6, 4°, van de indelingslijst, worden in afwijking van artikel 5.53.4.6 met de productieput of -putten ook de injectieput of -putten bedoeld."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-026bb255a560453825cf219a","versionStart":"2025-04-08","quote":"§2. In afwijking van artikel 5.53.4.1, §2, en artikel 5.53.4.2 is, voor de grondwaterwinningen, vermeld in rubriek 53.6, 4°, van de indelingslijst, de aanleg van peilputten niet verplicht."},{"id":"e11","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-c71c1ef07d662b2559e980e2","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"53.6. | aanleg en exploitatie van een grondwaterwinning die gebruikt wordt voor thermische energieopslag in watervoerende lagen, met inbegrip van terugpompingen en het nuttige gebruik van het spuiwater:"},{"id":"e12","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-b9dbddf4eef21b1827f6c1d6","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"| 3° | | | met een opgepompt debiet van meer dan 100.000 m³/jaar, en alle putten zijn minder diep dan 500 meter ten opzichte van het maaiveld | | | | 1 | W | N"},{"id":"e13","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-b9dbddf4eef21b1827f6c1d6","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"| 4° | | | met een diepte van 500 m of meer ten opzichte van het maaiveld. | | | | 1 | W, N | N"},{"id":"e14","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-cf4220667155f539c1545c86","quote":"5.53.4.6. (01/10/2019 - ...)"},{"id":"e15","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-cf4220667155f539c1545c86","quote":"5.53.4.1. (08/04/2025 - ...)"},{"id":"e16","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-5915d93bf1f422629071057a","quote":"5.53.6.2.6. (08/04/2025 - ...)"},{"id":"e17","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"53. | Winning van grondwater (De hierna vermelde debieten betreffen de totale capaciteit van alle grondwaterwinningen die samen met andere inrichtingen als een geheel moet worden beschouwd overeenkomstig de definitie van milieutechnische eenheid, vermeld in artikel 1.1.2 van van dit besluit.)"},{"id":"e18","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-c71c1ef07d662b2559e980e2","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"| | | | c) 10 m of meer bedraagt, of met een opgepompt debiet van meer dan 30.000 m3 per jaar; | | | | 1 | W | N"},{"id":"e19","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-c71c1ef07d662b2559e980e2","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"53.5. | 2° | | | de waterbeheersing van mijnverzakkingsgebieden, ook als dat water wordt gebruikt voor de openbare watervoorziening, als de diepte van de waterwinning:"},{"id":"e20","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-b9dbddf4eef21b1827f6c1d6","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"53.7. | andere boringen van grondwaterwinningsputten en grondwaterwinning voor de openbare watervoorziening dan de boringen, vermeld in subrubriek 53.1 | | | | | | | 1 | W | N"},{"id":"e21","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-b9dbddf4eef21b1827f6c1d6","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"53.8. | 3° | | | het totaal opgepompte debiet groter is dan 30.000 m³ per jaar | | | | 1 | T, W | N"},{"id":"e22","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-b9dbddf4eef21b1827f6c1d6","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"53.12. | 2° | | | het totale netto opgepompte debiet groter is dan 30.000 m³ per jaar | | | | 1 | W | N"},{"id":"e23","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-b9dbddf4eef21b1827f6c1d6","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"53.8. | andere boringen van grondwaterwinningsputten en grondwaterwinning dan de boringen, vermeld in rubriek 53.1 tot en met 53.7 en 53.12, waarvan"},{"id":"e24","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-b9dbddf4eef21b1827f6c1d6","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"53.12. | boren van grondwaterwinningsputten en grondwaterwinning met inbegrip van terugpompingen van belucht grondwater in dezelfde freatische watervoerende laag voor ondergrondse beluchting, waarbij:"}],"actor":{"text":"Operator of a groundwater abstraction to which section 5.53.4 applies: since 8 April 2025 only activities classified in the first class of rubrics 53.5, 2°, c), 53.6, 53.7, 53.8 and 53.12 (the section heading in the table of contents still speaks of a permitted volume above 30,000 m3 a year).","evidenceIds":["e5","e4"]},"action":{"text":"Measures the groundwater level at least monthly in the most central production well and in the monitoring wells, noting the volume abstracted without interruption during the hour before the measurement; once a year, after stopping the abstraction for at least 24 hours (unless the environmental permit states otherwise), measures the groundwater level in the production wells and the monitoring wells; carefully notes the stop time and the level readings.","evidenceIds":["e1","e6","e2","e7"]},"conditions":[{"text":"For groundwater abstractions of rubric 53.6, 3° and 4° (thermal energy storage in aquifers; both first class in annex 1, version from 3 November 2026), the production well or wells in art. 5.53.4.6 also mean the injection well or wells (art. 5.53.6.2.6), so the measurements in production wells also cover the injection wells. For rubric 53.6, 4°, monitoring wells are not mandatory (art. 5.53.6.2.5 § 2).","evidenceIds":["e9","e11","e12","e13","e5","e10"]},{"text":"First class in annex 1 (version from 3 November 2026): rubric 53.5, 2°, c) (water control in mining-subsidence areas, extraction depth of 10 m or more or more than 30,000 m³ a year); 53.6, 3° (more than 100,000 m³ a year, all wells less than 500 m deep) and 4° (500 m or deeper); 53.7 (public water supply); 53.8, 3° (other extractions, more than 30,000 m³ a year in total); and 53.12, 2° (underground aeration, more than 30,000 m³ net a year).","evidenceIds":["e19","e18","e11","e12","e13","e20","e23","e21","e24","e22"]},{"text":"Counting rule of rubric 53: the flows concern the total capacity of all groundwater extractions that, together with other installations, must be regarded as a whole under the definition of environmental-technical unit. An extraction that is below the first-class limit on its own can therefore fall under section 5.53.4 together with the others.","evidenceIds":["e17","e5"]}],"exceptions":[{"text":"In derogation from the first subparagraph, the 24-hour stop is not required if the groundwater level in the most central production well and in every monitoring filter in the aquifer from which groundwater is abstracted is measured at least every 6 hours with an automatic level recording system. In that case the total volume abstracted per aquifer is also registered at the same time as each level measurement, the automatic readings are calibrated once a year against a manual level measurement, and every production well without an automatic level recording system is still measured at least once a year.","evidenceIds":["e3","e8"]},{"text":"The annual stop duration can differ if the permit says otherwise.","evidenceIds":["e2"]}],"timing":[{"text":"At least monthly; once a year after a stop of at least 24 hours, or without a stop under the automatic-recording derogation, which also requires yearly calibration and a yearly measurement in each production well without automatic recording.","evidenceIds":["e1","e2","e3","e8"]},{"text":"Art. 5.53.4.6 in the version from 1 October 2019 and arts. 5.53.4.1 and 5.53.6.2.6 in the version from 8 April 2025, listed with no end date in the Codex copy of 13 December 2026.","evidenceIds":["e4","e14","e5","e15","e16"]}],"quantities":[{"text":"Automatic recording at least every 6 hours; stop of at least 24 hours; measurement during the hour before the monthly reading.","evidenceIds":["e3","e2","e6"]}],"limitations":["Scope: art. 5.53.4.1 § 1 (version from 8 April 2025, quoted as e5) limits section 5.53.4 to first-class activities of rubrics 53.5, 2°, c), 53.6, 53.7, 53.8 and 53.12; the older section heading ('vergunde volume meer dan 30.000 kubieke meter per jaar', table-of-contents passage p-8865362775946ceefe7fda60) no longer describes the scope on its own. Construction dewatering of subrubric 53.2 is not in that list and has its own rules in subsection 5.53.6.1.","The register duty in paragraph 2 (passage p-4ece3137865d15b43b3ee835, outside this batch) is not cited.","Archived VLAREM II consolidation (source SHA-256 1acee144…) and the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13), whose table of contents lists art. 5.53.4.6 from 1 October 2019 and arts. 5.53.4.1 and 5.53.6.2.6 from 8 April 2025 without an end date. The Official Gazette texts, the classification of the specific abstraction and any permit-specific conditions were not checked.","Art. 5.53.6.2.5 § 2 (version from 8 April 2025) makes monitoring wells not mandatory for abstractions of rubric 53.6, 4°; how the measurements in monitoring wells apply where none have been built is not settled by the text read. The archived annex 1 version from 26 September 2027 repeats the quoted parts of rubric 53.","LR5 improvement 2026-12-25: the action now covers all production wells in the yearly measurement and the noting duties of § 1, first subparagraph; the automatic-recording derogation carries its accompanying duties and is limited to the monitoring filters in the abstracted aquifer; the injection-well rule of art. 5.53.6.2.6 for rubric 53.6, 3° and 4° and the currency of the Codex copy of 13 December 2026 were added.","LR7 improvement 2026-12-26: the counting rule of rubric 53 and the first-class limits of the rubrics named, and a start date, were added.","Research proposition only; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e11","e17","e21","e4","e5","e9"],"note":"Latest start among the quoted parts: rubric 53 of the classification list (annex 1 of VLAREM II), which decides which extractions are first class, is archived in its version from 3 November 2026. Later than strictly necessary: art. 5.53.4.6 stands in its version from 1 October 2019 and the scope articles 5.53.4.1 and 5.53.6.2.6 in those from 8 April 2025."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text. The quoted version of rubrics 46 to 56 ends on 25 September 2027, but the archived version from 26 September 2027 repeats the quoted parts; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-b92de4f0-b63c-48fc-906e-f722a023b1d5

- inputSha256: `a46cfd535aa87de688d478e50253dea2ff42d09d2cc9df0d7cf3f2e455fd76f1`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-6c08047a9c470738e5a54834 (context), flemish-vlarem-ii-1995/p-7381abcb682cd388c348ec47 (cited), flemish-vlarem-ii-1995/p-7d06dd26fbb65b7964bf56f8 (cited), flemish-vlarem-ii-1995/p-9d87b1d3bdb3d85ebd6f1ecc (context), flemish-vlarem-ii-1995/p-b006366cb1108faae43652c3 (cited), flemish-vlarem-ii-1995/p-f23aefc5662f85a6e11b0703 (context), flemish-vlarem-ii-1995/p-292b8c8bc6effe3f6e6bd3ef (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-b9dbddf4eef21b1827f6c1d6 (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-c6834de3be56f462fcd8ba52 (cited), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-779b8663826b4b9250478780 (context), flemish-vlarem-ii-1995/p-a37693d879125ce572552bf9 (context), flemish-vlarem-ii-1995/p-846bb2ff64bc429ad8f7c223 (cited), flemish-vlarem-ii-1995/p-d39c921b1966fad187a5c447 (context), flemish-vlarem-ii-1995/p-070110455d009df6ac93da7e (context), flemish-vlarem-ii-1995/p-a4f719620cb1b8ebb3676a11 (cited), flemish-vlarem-ii-1995/p-b98214dd7a96cf00315ddee4 (context), flemish-vlarem-ii-1995/p-e3b915f8b49a954309af79ea (context), flemish-vlarem-ii-1995/p-3891b22d79b716bd4e93370d (cited), flemish-vlarem-ii-1995/p-06e50ffb12389ad913b211ba (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b92de4f0-b63c-48fc-906e-f722a023b1d5","kind":"obligation","title":"VLAREM II art. 5.55.1.3 § 1 (chapter 5.55, classified borings of rubric 55, which leaves out among others foundation borings, monitoring wells for soil and groundwater analyses and most geotechnical borings; wording from 26 November 2022): when the operator takes a borehole, the installation in it or a part of it out of service, the operator covers the exposure of the aquifer with an impermeable material (swelling clay, cement) to prevent pollution or water loss","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7381abcb682cd388c348ec47","versionStart":"2022-11-26","quote":"ART. 5.55.1.3. (vanaf 2022-11-26)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b006366cb1108faae43652c3","versionStart":"2012-03-31","quote":"Dit hoofdstuk is van toepassing op de inrichtingen, vermeld in rubriek 55 van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b006366cb1108faae43652c3","versionStart":"2012-03-31","quote":"ART. 5.55.1.1. (vanaf 2012-03-31)"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7d06dd26fbb65b7964bf56f8","versionStart":"2022-11-26","quote":"Als de exploitant een boorgat of de erin aangebrachte installatie of een onderdeel ervan, buiten dienst stelt, dekt hij de ontsluiting van de watervoerende laag af met een ondoorlatend materiaal (zwelklei, cement) om verontreiniging of waterverlies te voorkomen."},{"id":"e5","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-c6834de3be56f462fcd8ba52","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"andere verticale boringen dan de boringen, vermeld in rubriek 52, 53, 54 en 55.3. De volgende boringen zijn niet ingedeeld: 1) boringen voor de aanleg van peilputten in het kader van bodem- en grondwateranalyses; 2) boringen voor de aanleg van peilputten ter naleving van de milieuvoorwaarden voor de exploitatie van inrichtingen; 3) boringen ter naleving van wettelijke verplichtingen; 4) funderingsboringen; 5) geotechnische boringen voor het onderzoek naar de stabiliteit van de grond tot 2,5 m onder het maaiveld. De volgende boringen die buiten beschermingszone type III liggen, zijn niet ingedeeld: 1) geotechnische boringen voor het onderzoek naar de stabiliteit van de grond dieper dan 2,5 m onder het maaiveld; 2) boringen in het kader van thermische energieopslag in boorgaten waarvan de diepte beperkt blijft tot maximaal het dieptecriterium, zoals weergegeven op de kaart in bijlage 2quinquies, die bij dit besluit is gevoegd."},{"id":"e6","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-c6834de3be56f462fcd8ba52","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"55.2. | boringen vanaf een diepte van 500 meter ten opzichte van het maaiveld, die niet ingedeeld zijn in de rubriek 53.6.3 | | | | | | | 1 | W,N | N"},{"id":"e7","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-c6834de3be56f462fcd8ba52","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"55.3. | boringen in verband met de opslag van kernafval, vanaf een diepte van 100 meter ten opzichte van het maaiveld | | | | | | | 1 | W,N | N"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-846bb2ff64bc429ad8f7c223","versionStart":"2024-10-06","quote":"§1. De exploitant stelt een tijdelijk of definitief verlaten grondwaterwinning buiten dienst conform de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vastgesteld in bijlage 5.53.1, die bij dit besluit is gevoegd."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f719620cb1b8ebb3676a11","versionStart":"2024-10-06","quote":"Grondwaterwinningen en boringen worden aangelegd, gewijzigd, verbouwd en geëxploiteerd volgens de regels van goed vakmanschap, die opgenomen zijn in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vermeld in bijlage 5.53.1, die bij dit besluit is gevoegd."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3891b22d79b716bd4e93370d","versionStart":"2010-03-05","quote":"Dit hoofdstuk is van toepassing op niet ingedeelde lozingen in grondwater, winning van grondwater en boringen."}],"actor":{"text":"The operator of a borehole within chapter 5.55 (rubric 55).","evidenceIds":["e4","e2"]},"action":{"text":"Covers the exposure of the aquifer with an impermeable material such as swelling clay or cement, to prevent pollution or water loss.","evidenceIds":["e4"]},"conditions":[{"text":"Applies when the operator takes a borehole, the installation in it or a part of it out of service.","evidenceIds":["e4"]},{"text":"Chapter 5.55 applies to installations of rubric 55 of the classification list (art. 5.55.1.1).","evidenceIds":["e2","e3"]},{"text":"Rubric 55 covers vertical borings other than those of rubrics 52, 53, 54 and 55.3 (55.1), borings from a depth of 500 m that are not classified in rubric 53.6.3 (55.2), and borings for the storage of nuclear waste from a depth of 100 m (55.3) (annex 1, version from 3 November 2026).","evidenceIds":["e5","e6","e7"]}],"exceptions":[{"text":"Not classified under rubric 55.1, so outside chapter 5.55 and this duty: borings for monitoring wells for soil and groundwater analyses or to meet environmental conditions, borings to meet legal obligations, foundation borings, and geotechnical borings for ground stability up to 2.5 m below ground level. Outside protection zone type III also: deeper geotechnical borings for ground stability, and borings for borehole thermal energy storage no deeper than the depth criterion on the map of annex 2quinquies. Non-classified borings follow chapter 6.9 instead: they are constructed, changed, rebuilt and operated under the code of good practice of annex 5.53.1 (art. 6.9.1.1, first paragraph).","evidenceIds":["e5","e9","e10"]},{"text":"A well for a groundwater extraction of rubric 53 is not a boring of rubric 55.1. For a classified groundwater extraction that is temporarily or definitively abandoned, art. 5.53.5.1, § 1 applies: the operator takes it out of service under the code of good practice of annex 5.53.1.","evidenceIds":["e5","e8"]}],"timing":[{"text":"Article wording from 26 November 2022.","evidenceIds":["e1"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995), plain text without version IDs; the article heading gives the start date of the archived wording. Force: the archived Codex Vlaanderen consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists art. 5.55.1.3 only as '26/11/2022 - ...' with the same wording; a consolidation is not the Belgian Official Gazette, whose texts were not read.","Chapter 5.55 applies to installations of rubric 55 of the classification list (art. 5.55.1.1); rubric 55 is quoted from the version from 3 November 2026; whether a given borehole is classified depends on its purpose, depth and location, which this record does not decide. Art. 5.55.1.2 (version from 6 October 2024) requires that from 1 January 2015 taking a boring out of service is done only by a drilling company recognised under VLAREL for the relevant discipline, unless the activity is excluded from that discipline's scope; that rule is stated in lk-7535fbb8-0f35-422e-98fe-82fa10096346.","Art. 5.55.1.3 § 3 (the supervising authority is informed at least two days in advance of constructing or filling a boring subject to permit or notification) is not stated in this record; the proposition on art. 5.53.5.2 (lk-2a600532-88b4-42c4-bcb0-160650067ecc) mentions it.","LR5 improvement 2026-12-25 (split from lk-a540a991-9766-44b2-b878-8815f76c6342): this record states § 1 only; the filling duty of § 2 is in lk-d50504ea-2ba6-4851-b9d4-a1cf0fd2c994.","LR7 improvement 2026-12-26: what rubric 55 covers and leaves out, the rule for groundwater wells (art. 5.53.5.1) and a start date were added.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions or exceptions, and applicability to a given company, site or installation (classification in the list, permit conditions) was not checked."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-a540a991-9766-44b2-b878-8815f76c6342","evidenceIds":["e4"],"note":"Atomic successor: art. 5.55.1.3 § 1 (sealing the aquifer exposure on decommissioning)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e5","e1","e3","e4"],"note":"Latest start among the quoted parts: rubric 55 of the classification list (annex 1 of VLAREM II) is archived in its version from 3 November 2026. Later than strictly necessary: art. 5.55.1.3 stands in its version from 26 November 2022 and the scope article 5.55.1.1 in that from 31 March 2012."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text. The quoted version of rubrics 46 to 56 ends on 25 September 2027, but the archived version from 26 September 2027 repeats the quoted parts; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-d50504ea-2ba6-4851-b9d4-a1cf0fd2c994

- inputSha256: `7f7f7caf67550f27cc68339ac20dbff0a4000227963d0085070df11a2cc1c32f`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-6c08047a9c470738e5a54834 (context), flemish-vlarem-ii-1995/p-7381abcb682cd388c348ec47 (cited), flemish-vlarem-ii-1995/p-7d06dd26fbb65b7964bf56f8 (context), flemish-vlarem-ii-1995/p-9d87b1d3bdb3d85ebd6f1ecc (context), flemish-vlarem-ii-1995/p-b006366cb1108faae43652c3 (cited), flemish-vlarem-ii-1995/p-f23aefc5662f85a6e11b0703 (context), flemish-vlarem-ii-1995/p-292b8c8bc6effe3f6e6bd3ef (cited), flemish-vlarem-ii-1995/p-3c70bc5d0260b18722a80c34 (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-b9dbddf4eef21b1827f6c1d6 (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-c6834de3be56f462fcd8ba52 (cited), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-779b8663826b4b9250478780 (context), flemish-vlarem-ii-1995/p-a37693d879125ce572552bf9 (context), flemish-vlarem-ii-1995/p-846bb2ff64bc429ad8f7c223 (cited), flemish-vlarem-ii-1995/p-d39c921b1966fad187a5c447 (context), flemish-vlarem-ii-1995/p-070110455d009df6ac93da7e (context), flemish-vlarem-ii-1995/p-a4f719620cb1b8ebb3676a11 (cited), flemish-vlarem-ii-1995/p-b98214dd7a96cf00315ddee4 (context), flemish-vlarem-ii-1995/p-e3b915f8b49a954309af79ea (context), flemish-vlarem-ii-1995/p-3891b22d79b716bd4e93370d (cited), flemish-vlarem-ii-1995/p-06e50ffb12389ad913b211ba (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d50504ea-2ba6-4851-b9d4-a1cf0fd2c994","kind":"obligation","title":"VLAREM II art. 5.55.1.3 § 2 (chapter 5.55, classified borings of rubric 55, which leaves out among others foundation borings, monitoring wells for soil and groundwater analyses and most geotechnical borings; wording from 26 November 2022): the operator fills a borehole taken out of service, or a part of it, where it is a potential danger to groundwater quality, in accordance with the code of good practice for drilling, exploiting and closing groundwater wells in annex 5.53.1","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7381abcb682cd388c348ec47","versionStart":"2022-11-26","quote":"ART. 5.55.1.3. (vanaf 2022-11-26)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b006366cb1108faae43652c3","versionStart":"2012-03-31","quote":"Dit hoofdstuk is van toepassing op de inrichtingen, vermeld in rubriek 55 van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b006366cb1108faae43652c3","versionStart":"2012-03-31","quote":"ART. 5.55.1.1. (vanaf 2012-03-31)"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-292b8c8bc6effe3f6e6bd3ef","versionStart":"2022-11-26","quote":"De exploitant is verplicht een buiten dienst gesteld boorgat of een onderdeel daarvan op te vullen als het een potentieel gevaar betekent voor de kwaliteit van het grondwater. Het boorgat of het onderdeel ervan wordt opgevuld overeenkomstig de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vastgesteld in bijlage 5.53.1 bij dit besluit."},{"id":"e5","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-c6834de3be56f462fcd8ba52","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"andere verticale boringen dan de boringen, vermeld in rubriek 52, 53, 54 en 55.3. De volgende boringen zijn niet ingedeeld: 1) boringen voor de aanleg van peilputten in het kader van bodem- en grondwateranalyses; 2) boringen voor de aanleg van peilputten ter naleving van de milieuvoorwaarden voor de exploitatie van inrichtingen; 3) boringen ter naleving van wettelijke verplichtingen; 4) funderingsboringen; 5) geotechnische boringen voor het onderzoek naar de stabiliteit van de grond tot 2,5 m onder het maaiveld. De volgende boringen die buiten beschermingszone type III liggen, zijn niet ingedeeld: 1) geotechnische boringen voor het onderzoek naar de stabiliteit van de grond dieper dan 2,5 m onder het maaiveld; 2) boringen in het kader van thermische energieopslag in boorgaten waarvan de diepte beperkt blijft tot maximaal het dieptecriterium, zoals weergegeven op de kaart in bijlage 2quinquies, die bij dit besluit is gevoegd."},{"id":"e6","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-c6834de3be56f462fcd8ba52","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"55.2. | boringen vanaf een diepte van 500 meter ten opzichte van het maaiveld, die niet ingedeeld zijn in de rubriek 53.6.3 | | | | | | | 1 | W,N | N"},{"id":"e7","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-c6834de3be56f462fcd8ba52","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"55.3. | boringen in verband met de opslag van kernafval, vanaf een diepte van 100 meter ten opzichte van het maaiveld | | | | | | | 1 | W,N | N"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-846bb2ff64bc429ad8f7c223","versionStart":"2024-10-06","quote":"§1. De exploitant stelt een tijdelijk of definitief verlaten grondwaterwinning buiten dienst conform de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vastgesteld in bijlage 5.53.1, die bij dit besluit is gevoegd."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f719620cb1b8ebb3676a11","versionStart":"2024-10-06","quote":"Grondwaterwinningen en boringen worden aangelegd, gewijzigd, verbouwd en geëxploiteerd volgens de regels van goed vakmanschap, die opgenomen zijn in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vermeld in bijlage 5.53.1, die bij dit besluit is gevoegd."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3891b22d79b716bd4e93370d","versionStart":"2010-03-05","quote":"Dit hoofdstuk is van toepassing op niet ingedeelde lozingen in grondwater, winning van grondwater en boringen."}],"actor":{"text":"The operator of a borehole within chapter 5.55 (rubric 55).","evidenceIds":["e4","e2"]},"action":{"text":"Fills the decommissioned borehole or the part of it in accordance with the code of good practice for drilling, exploiting and closing groundwater wells (annex 5.53.1).","evidenceIds":["e4"]},"conditions":[{"text":"Applies to a borehole, or a part of it, that has been taken out of service and is a potential danger to the quality of the groundwater.","evidenceIds":["e4"]},{"text":"Chapter 5.55 applies to installations of rubric 55 of the classification list (art. 5.55.1.1).","evidenceIds":["e2","e3"]},{"text":"Rubric 55 covers vertical borings other than those of rubrics 52, 53, 54 and 55.3 (55.1), borings from a depth of 500 m that are not classified in rubric 53.6.3 (55.2), and borings for the storage of nuclear waste from a depth of 100 m (55.3) (annex 1, version from 3 November 2026).","evidenceIds":["e5","e6","e7"]}],"exceptions":[{"text":"Not classified under rubric 55.1, so outside chapter 5.55 and this duty: borings for monitoring wells for soil and groundwater analyses or to meet environmental conditions, borings to meet legal obligations, foundation borings, and geotechnical borings for ground stability up to 2.5 m below ground level. Outside protection zone type III also: deeper geotechnical borings for ground stability, and borings for borehole thermal energy storage no deeper than the depth criterion on the map of annex 2quinquies. Non-classified borings follow chapter 6.9 instead: they are constructed, changed, rebuilt and operated under the code of good practice of annex 5.53.1 (art. 6.9.1.1, first paragraph).","evidenceIds":["e5","e9","e10"]},{"text":"A well for a groundwater extraction of rubric 53 is not a boring of rubric 55.1. For a classified groundwater extraction that is temporarily or definitively abandoned, art. 5.53.5.1, § 1 applies: the operator takes it out of service under the code of good practice of annex 5.53.1.","evidenceIds":["e5","e8"]}],"timing":[{"text":"Article wording from 26 November 2022.","evidenceIds":["e1"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995), plain text without version IDs; the article heading gives the start date of the archived wording. Force: the archived Codex Vlaanderen consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists art. 5.55.1.3 only as '26/11/2022 - ...' with the same wording; a consolidation is not the Belgian Official Gazette, whose texts were not read.","Chapter 5.55 applies to installations of rubric 55 of the classification list (art. 5.55.1.1); rubric 55 is quoted from the version from 3 November 2026; whether a given borehole is classified depends on its purpose, depth and location, which this record does not decide. Art. 5.55.1.2 (version from 6 October 2024) requires that from 1 January 2015 taking a boring out of service is done only by a drilling company recognised under VLAREL for the relevant discipline, unless the activity is excluded from that discipline's scope; that rule is stated in lk-7535fbb8-0f35-422e-98fe-82fa10096346.","Art. 5.55.1.3 § 3 (the supervising authority is informed at least two days in advance of constructing or filling a boring subject to permit or notification) is not stated in this record; the proposition on art. 5.53.5.2 (lk-2a600532-88b4-42c4-bcb0-160650067ecc) mentions it.","Annex 5.53.1 (code of good practice) is archived as a Belgian Official Gazette scan of 27 January 2009 in two parts (flemish-vlarem-ii-annex-5-53-1-gazette-2009-01-27-part-1 and -part-2); its filling and closing method was not read for this record, and later amendments of the annex were not checked. Who decides whether a borehole is a 'potential danger' to groundwater quality is not stated in the article.","LR5 improvement 2026-12-25 (split from lk-a540a991-9766-44b2-b878-8815f76c6342): this record states § 2 only; the sealing duty of § 1 is in lk-b92de4f0-b63c-48fc-906e-f722a023b1d5.","LR7 improvement 2026-12-26: what rubric 55 covers and leaves out, the rule for groundwater wells (art. 5.53.5.1) and a start date were added.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions or exceptions, and applicability to a given company, site or installation (classification in the list, permit conditions) was not checked."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-a540a991-9766-44b2-b878-8815f76c6342","evidenceIds":["e4"],"note":"Atomic successor: art. 5.55.1.3 § 2 (filling under annex 5.53.1 where there is a potential danger to groundwater quality)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e5","e1","e3","e4"],"note":"Latest start among the quoted parts: rubric 55 of the classification list (annex 1 of VLAREM II) is archived in its version from 3 November 2026. Later than strictly necessary: art. 5.55.1.3 stands in its version from 26 November 2022 and the scope article 5.55.1.1 in that from 31 March 2012."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text. The quoted version of rubrics 46 to 56 ends on 25 September 2027, but the archived version from 26 September 2027 repeats the quoted parts; later amendments not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000015

- inputSha256: `84dc4cd53f55cb17418962af380f5249a4a8449964c541e243a20e3f1ecc78b9`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-0b51862bac06df15f9cb9289 (context), flemish-vlarem-ii-1995/p-9706b9a81ae8469647d98d50 (cited), flemish-vlarem-ii-1995/p-9c51ab8e48cb5b0274cd3b25 (context), flemish-vlarem-ii-1995/p-149e0225adb13bd1ac71d973 (context), flemish-vlarem-ii-1995/p-e441ea997c66d07e30e989d8 (cited), flemish-vlarem-ii-1995/p-7bbafd93063866bf37a58586 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-fce077407baa88e74a356b08 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-0d72c7e08c0708f8aa9ff89c (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-b71f7b37dbcf6dd2d5f21a8f (context), flemish-vlarem-ii-1995/p-f0205d4e3a8188f227d0ee04 (context), flemish-vlarem-ii-1995/p-177ef3b38459a606f3451472 (cited), flemish-vlarem-ii-1995/p-d9bd884cb76ac9a5eb268ef8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000015","kind":"obligation","title":"VLAREM II art. 5.9.2.1 § 1 (classified animal installations, chapter 5.9): a stable is built of durable and sound materials to a code of good practice, or failing one to the rules of good workmanship, under the supervision of one of the listed qualified professionals, so that environmental nuisance is prevented or limited to the normal neighbourhood burden","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9706b9a81ae8469647d98d50","quote":"§ 1. Een stal dient gebouwd uit duurzame en degelijke materialen overeenkomstig een code van goede praktijk, of bij ontstentenis daarvan volgens de regels van goed vakmanschap, onder het toezicht van een architekt, een ingenieur-architect, een burgerlijk bouwkundig ingenieur, een industrieel ingenieur bouwkunde of een landbouwkundig ingenieur of een bio-ingenieur derwijze dat de hinder voor het leefmilieu wordt voorkomen of beperkt tot de normale burenlast."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e441ea997c66d07e30e989d8","versionStart":"2022-11-26","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in de sub-rubrieken 9.1, 9.2, 9.3, 9.4, 9.5, 9.6, 9.7, 9.8 en 9.9 van de indelingslijst alsmede op de opslagplaatsen van dierlijke mest bedoeld in subrubriek 28.2 van de indelingslijst die zijn gehecht aan voormelde inrichtingen."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-0d72c7e08c0708f8aa9ff89c","quote":"5.9.2.1. (... - ...)"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-177ef3b38459a606f3451472","versionStart":"2017-02-23","quote":"dienen de bestaande stallen en mestopslagplaatsen binnen een termijn van 1 jaar vanaf de datum van inwerkingtreding van dit besluit te voldoen aan de voorwaarden bepaald in artikel 5.9.2.1., § 3, 5.9.2.2. § 1, 2 en 4 en 5.9.2.3., § 1 en in de afdelingen 5.9.7. tot en met 5.9.9. van dit besluit."}],"actor":{"text":"Operator of a classified animal installation covered by chapter 5.9. The paragraph names no addressee; the operator is inferred from the nature of VLAREM II operating conditions. Builders and supervising professionals are not named as addressees.","evidenceIds":["e1","e2"]},"action":{"text":"Have a stable built of durable and sound materials in accordance with a code of good practice or, where there is none, the rules of good workmanship, under the supervision of an architect, an engineer-architect, a civil construction engineer (burgerlijk bouwkundig ingenieur), an industrial engineer in construction (industrieel ingenieur bouwkunde), an agricultural engineer (landbouwkundig ingenieur) or a bio-engineer, in such a way that nuisance to the environment is prevented or limited to the normal neighbourhood burden (normale burenlast).","evidenceIds":["e1"]},"conditions":[{"text":"Chapter 5.9 applies to installations of subrubrics 9.1 to 9.9 of the classification list and to stores of animal manure of subrubric 28.2 that are attached to them (art. 5.9.1.1, version from 26 November 2022).","evidenceIds":["e2"]}],"timing":[{"text":"The archived Codex lists art. 5.9.2.1 as one version without a recorded start or end date ('(... - ...)'), still listed in the copy with the versions in force on 13 December 2026. Since when this wording applies is not recorded; the start date of this record is a later, safe date.","evidenceIds":["e1","e3"]},{"text":"Art. 5.9.10.1 (version from 23 February 2017) gives existing stables and manure stores one year from the entry into force of the decree to meet art. 5.9.2.1 § 3 and other listed provisions; it does not list § 1. The archived text does not say how § 1 applies to stables built before it took effect.","evidenceIds":["e4"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (Flemish government decree of 1 June 1995). The text of art. 5.9.2.1 is identical in the archived copy with the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13). The Belgian Official Gazette text was not archived and not compared, so wording and dates rest on the publisher.","Art. 5.9.1.2 (version from 1 March 2009), in the scope section of chapter 5.9, is archived only as '...'; its content is unknown and may limit or extend the scope.","Not every stable is classified: rubric 9 sets its own animal numbers and rubric 28.2 excludes some storage of solid manure on farmland (annex 1 in the copy of 13 December 2026, p-0d454e3acd2dd706f556b876 and p-b5901fb5180ea7e05a06eb67). Rules for stables that are not classified were not checked.","The article names no code of good practice and does not say who must arrange the supervision; no code of good practice was read.","§§ 2 and 3 of the article (manure-tight solid floors; no overflows or diversion channels) are separate records: lk-7016b71a-2f4a-42a2-af92-000000000016 and lk-7016b71a-2f4a-42a2-af92-000000000017.","LR5 improvement 2026-12-25: actor and condition limited to chapter 5.9, the six supervising qualifications and the nuisance purpose stated, 'covered' stable removed, missing transition for existing stables noted, title and version note corrected.","The register link (water management and groundwater extraction) is inherited from the original research and does not describe this subject; no better register entry was chosen.","Research proposition only; empty arrays do not establish the absence of conditions. Whether an installation is classified, its permit conditions and later changes must be checked before use. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-11-26","evidenceIds":["e2"],"note":"Later than strictly necessary: start of the archived version of VLAREM II art. 5.9.1.1 (scope), the latest start among the quoted parts. Art. 5.9.2.1 has no printed start date and appears to be older; that is an inference, not a recorded date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text (Codex Vlaanderen copy of 13 December 2026); later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000016

- inputSha256: `2ea8b2a504a920a95e8cc6aa9f581860e33a4bc4d0fa229c946ef12dcd6c5058`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-9706b9a81ae8469647d98d50 (context), flemish-vlarem-ii-1995/p-9c51ab8e48cb5b0274cd3b25 (cited), flemish-vlarem-ii-1995/p-d728504d920e414c530ce438 (context), flemish-vlarem-ii-1995/p-149e0225adb13bd1ac71d973 (context), flemish-vlarem-ii-1995/p-e441ea997c66d07e30e989d8 (cited), flemish-vlarem-ii-1995/p-7bbafd93063866bf37a58586 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-fce077407baa88e74a356b08 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-0d72c7e08c0708f8aa9ff89c (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-b71f7b37dbcf6dd2d5f21a8f (context), flemish-vlarem-ii-1995/p-f0205d4e3a8188f227d0ee04 (context), flemish-vlarem-ii-1995/p-177ef3b38459a606f3451472 (cited), flemish-vlarem-ii-1995/p-d9bd884cb76ac9a5eb268ef8 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-250105fbd372b82b61d3b7f1 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-2d8611463e548640f87050fb (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-2c8828b4eef2965779fa72f3 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-d5e59bf2a03207531bb665cd (context), flemish-vlarem-ii-1995/p-f85245b462920e9390f2f163 (context), flemish-vlarem-ii-1995/p-e032e7321bad36f5c8cb80d8 (cited), flemish-vlarem-ii-1995/p-1587211e3bc08e95ea1b1d77 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000016","kind":"obligation","title":"VLAREM II art. 5.9.2.1 § 2 (classified animal installations, chapter 5.9): the solid floors of a stable are of hardened material and manure-tight, with a manure-resistant sealing layer where needed, and slope so that manure, slurry or rinse water drains off easily","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9c51ab8e48cb5b0274cd3b25","quote":"§ 2. De volle vloeren van een stal zijn uitgevoerd in verhard materiaal. Ze moeten mestdicht zijn. Indien nodig dient de mestdichtheid verzekerd te worden door een mestbestendige afdichtingslaag. Deze vloeren hellen af teneinde een gemakkelijke afvoer van mest, mengmest of spoelwaters te verzekeren."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e441ea997c66d07e30e989d8","versionStart":"2022-11-26","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in de sub-rubrieken 9.1, 9.2, 9.3, 9.4, 9.5, 9.6, 9.7, 9.8 en 9.9 van de indelingslijst alsmede op de opslagplaatsen van dierlijke mest bedoeld in subrubriek 28.2 van de indelingslijst die zijn gehecht aan voormelde inrichtingen."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-0d72c7e08c0708f8aa9ff89c","quote":"5.9.2.1. (... - ...)"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-177ef3b38459a606f3451472","versionStart":"2017-02-23","quote":"dienen de bestaande stallen en mestopslagplaatsen binnen een termijn van 1 jaar vanaf de datum van inwerkingtreding van dit besluit te voldoen aan de voorwaarden bepaald in artikel 5.9.2.1., § 3, 5.9.2.2. § 1, 2 en 4 en 5.9.2.3., § 1 en in de afdelingen 5.9.7. tot en met 5.9.9. van dit besluit."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-2d8611463e548640f87050fb","versionStart":"2026-12-12","quote":"Definities dieren/opslag mest (hoofdstuk 5.9 en 5.28):"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-2c8828b4eef2965779fa72f3","versionStart":"2026-12-12","quote":"26° mestdicht: met een zodanig kleine doorlatendheid ten opzichte van dierlijke mest of andere meststoffen dat verontreiniging van bodem, grond- en oppervlaktewater is uitgesloten;"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e032e7321bad36f5c8cb80d8","versionStart":"2026-11-03","versionEnd":"2026-12-10","quote":"26° mestdicht: met een zodanig kleine doorlatendheid ten opzichte van dierlijke mest of andere meststoffen dat verontreiniging van bodem, grond- en oppervlaktewater is uitgesloten;"}],"actor":{"text":"Operator of a classified animal installation covered by chapter 5.9. The paragraph names no addressee; the operator is inferred from the nature of VLAREM II operating conditions. Builders and supervising professionals are not named as addressees.","evidenceIds":["e1","e2"]},"action":{"text":"Make the solid floors (volle vloeren) of a stable of hardened material and manure-tight; where needed, ensure the manure-tightness by a manure-resistant sealing layer; make these floors slope so that manure, slurry (mengmest) or rinse water drains off easily.","evidenceIds":["e1"]},"conditions":[{"text":"Chapter 5.9 applies to installations of subrubrics 9.1 to 9.9 of the classification list and to stores of animal manure of subrubric 28.2 that are attached to them (art. 5.9.1.1, version from 26 November 2022).","evidenceIds":["e2"]},{"text":"Manure-tight (mestdicht) is defined for chapters 5.9 and 5.28 as having so low a permeability to animal manure or other fertilisers that pollution of soil, groundwater and surface water is excluded (art. 1.1.2, definitions for animals and manure storage, 26°).","evidenceIds":["e5","e6","e7"]}],"timing":[{"text":"The archived Codex lists art. 5.9.2.1 as one version without a recorded start or end date ('(... - ...)'), still listed in the copy with the versions in force on 13 December 2026. Since when this wording applies is not recorded; the start date of this record is a later, safe date.","evidenceIds":["e1","e3"]},{"text":"Art. 5.9.10.1 (version from 23 February 2017) gives existing stables and manure stores one year from the entry into force of the decree to meet art. 5.9.2.1 § 3 and other listed provisions; it does not list § 2. The archived text does not say how § 2 applies to stables built before it took effect.","evidenceIds":["e4"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (Flemish government decree of 1 June 1995). The text of art. 5.9.2.1 is identical in the archived copy with the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13). The Belgian Official Gazette text was not archived and not compared, so wording and dates rest on the publisher.","Art. 5.9.1.2 (version from 1 March 2009), in the scope section of chapter 5.9, is archived only as '...'; its content is unknown and may limit or extend the scope.","Not every stable is classified: rubric 9 sets its own animal numbers and rubric 28.2 excludes some storage of solid manure on farmland (annex 1 in the copy of 13 December 2026, p-0d454e3acd2dd706f556b876 and p-b5901fb5180ea7e05a06eb67). Rules for stables that are not classified were not checked.","The paragraph covers solid floors only; other floor types (such as slatted floors) are not addressed by it.","§§ 1 and 3 of the article (building materials and supervision; no overflows or diversion channels) are separate records: lk-7016b71a-2f4a-42a2-af92-000000000015 and lk-7016b71a-2f4a-42a2-af92-000000000017.","LR5 improvement 2026-12-25: actor and condition limited to chapter 5.9, the definition of manure-tight, the conditional sealing layer and the drained liquids stated, missing transition for existing stables noted, title and version note corrected.","The register link (water management and groundwater extraction) is inherited from the original research and does not describe this subject; no better register entry was chosen.","Research proposition only; empty arrays do not establish the absence of conditions. Whether an installation is classified, its permit conditions and later changes must be checked before use. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e7","e2"],"note":"Later than strictly necessary: start of the oldest archived version of VLAREM II art. 1.1.2, which defines manure-tight. The scope article 5.9.1.1 is archived from 26 November 2022. Art. 5.9.2.1 itself has no printed start date and appears to be older; that is an inference, not a recorded date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text (Codex Vlaanderen copy of 13 December 2026); later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995-codex-2026-12-13 p-b0b6ffa160c0c2ee06a933d6 (context by lk-060ed2d4-19d0-40d9-9d48-ca2d7cfbd088, lk-bdc07ae4-b505-40bd-8822-f8d62d3c04b2)

```text
§3. In de inrichting is voldoende absorptiema­te­riaal aanwe­zig. Ver­ont­reinigd absorp­tiema­teriaal wordt afge­voerd naar een daartoe ge­schikte inrich­ting.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-60c08c22d6f7ea1d47f31e3d (cited by lk-060ed2d4-19d0-40d9-9d48-ca2d7cfbd088, lk-bdc07ae4-b505-40bd-8822-f8d62d3c04b2)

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

### flemish-vlarem-ii-1995-codex-2026-12-13 p-9cc7bd580decffd86f33ddef (context by lk-060ed2d4-19d0-40d9-9d48-ca2d7cfbd088, lk-bdc07ae4-b505-40bd-8822-f8d62d3c04b2)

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

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-29d2d7beb1c19ebd1607500f (cited by lk-060ed2d4-19d0-40d9-9d48-ca2d7cfbd088, lk-713c7116-fd45-48bb-9d26-45caa4531473, lk-878ac20b-a193-446b-bf32-7089b8d51c11)

```text
- "huishoudelijk afvalwater" : afvalwater dat alleen bestaat uit het water dat afkomstig is van :
1° normale huishoudelijke activiteiten;
2° sanitaire installaties;
3° keukens;
4° het reinigen van gebouwen, zoals woningen, kantoren, plaatsen waar groot- of kleinhandel wordt gedreven, zalen voor vertoningen, kazernen, kampeerterreinen, gevangenissen, onderwijsinrichtingen met of zonder internaat, zwembaden, hotels, restaurants, drankgelegenheden, kapsalons;
5° wassalons, waar de toestellen uitsluitend door het cliënteel zelf worden bediend.
Afvalwaterstromen van verzorgingsinstellingen die voldoen aan de voorwaarden, vermeld in artikel 5.49.0.4, worden voor de toepassing van dit besluit gelijkgesteld met huishoudelijk afvalwater;
- "koelwater" : het water dat in de nijverheid voor afkoeling gebruikt wordt en dat niet in aanraking is gekomen met af te koelen stoffen of met andere verontreinigende stoffen;
- "grondwater" : al het water dat zich onder het bodemoppervlak in de verzadigde zone bevindt en dat in direct contact met bodem of ondergrond staat;
- "gevaarlijke stoffen" : met toepassing van artikel 1.4.1.2, § 5, en bijlage 2 van dit besluit, afdeling 2.4.3, 4.2.2, 4.2.3, 4.2.5 en 4.3.1, artikel 2.3.6.1, 5.3.2.4, § 7, artikel 3 van bijlage 2.3.1 en bijlage 5.3.2, 21 van dit besluit, de toxische, persistente en bioaccumuleerbare stoffen of groepen van stoffen en andere stoffen of groepen van stoffen die aanleiding geven tot evenveel bezorgdheid;
- "ontvangend waterlichaam" : oppervlaktewater, grondwater en overgangswater als vermeld in artikel 1.1.3, § 2, 3°, 4° en 11°, van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018;
- "prioritaire stoffen" : de stoffen die conform artikel 1.1.3, § 2, 20°, van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018 zijn opgesomd in lijst III van bijlage 2C bij dit besluit. Tot die stoffen behoren prioritaire gevaarlijke stoffen waarvoor maatregelen moeten worden getroffen conform artikel 1.2.2, eerste lid, 2°, van het voormelde decreet;
- "verontreinigende stoffen" : iedere stof die tot verontreiniging kan leiden, als vermeld in bijlage 2A, die bij dit besluit is gevoegd;
- “directe lozing in grondwater: de inleiding in het grondwater zonder doorsijpeling door bodem of ondergrond van stoffen als vermeld in bijlage 2B, die bij dit besluit is gevoegd, in een zodanige hoeveelheid en concentratie dat er potentieel een gevaar is voor de verontreiniging van het ontvangende grondwater, op een andere wijze dan via de kunstmatige aanvulling van grondwater of het weer in de ondergrond brengen van bemalingswater;
- “indirecte lozing in grondwater: de inleiding in het grondwater na doorsijpeling door bodem of ondergrond van stoffen als vermeld in bijlage 2B, die bij dit besluit is gevoegd, in een zodanige hoeveelheid en concentratie dat er potentieel een gevaar is voor de verontreiniging van het ontvangende grondwater, op een andere wijze dan via irrigatie, de kunstmatige aanvulling van grondwater of het weer in de ondergrond brengen van bemalingswater;
- “potentieel verontreinigd bemalingswater: bemalingswater dat is opgepompt op een locatie waar verontreinigende stoffen potentieel in het grondwater aanwezig zijn. Daaronder wordt verstaan:
bemalingswater dat afkomstig is van een of meer filters of onttrekkingspunten die hetzij volledig of gedeeltelijk liggen op, hetzij op een afstand van minder dan twintig meter liggen van een perceel dat aan minstens een van de volgende voorwaarden voldoet:
1° het perceel behoort tot een risicogrond als vermeld in het Bodemdecreet van 27 oktober 2006, tenzij er voor de betreffende risicoactiviteit een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 is uitgevoerd;
2° voor het perceel is een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 uitgevoerd;
3° op het perceel heeft zich een schadegeval voorgedaan als vermeld in het Bodemdecreet van 27 oktober 2006;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-1fa3e0a0ec8802f8a57443a8 (cited by lk-060ed2d4-19d0-40d9-9d48-ca2d7cfbd088, lk-878ac20b-a193-446b-bf32-7089b8d51c11)

```text
4° op minstens een deel van het perceel zijn door de overheid voorwaarden of beperkende maatregelen voor het gebruik van grondwater afgekondigd vanwege de vermoedelijke of aangetoonde aanwezigheid van verontreinigende stoffen;
- "watervoerende laag" : een of meer ondergrondse rotslagen of andere geologische lagen die voldoende poreus en doorlatend zijn voor een belangrijke grondwaterstroming of de onttrekking van aanzienlijke hoeveelheden grondwater;
- "verlaging van het grondwaterpeil bij een bemaling": minimale verlaging van het grondwaterpeil om de beoogde werkzaamheden te kunnen uitvoeren, vastgelegd op 0,5 meter onder het beoogde uitgravingspeil van de bouwput of -sleuf;
- "aantoonbaarheidsgrens": het uitgangssignaal of de concentratie waarboven met een vermeld betrouwbaarheidsniveau kan worden gesteld dat een monster verschilt van een blanco monster dat geen relevante te bepalen grootheid bevat;
- "bepalingsgrens": een vermeld veelvoud van de aantoonbaarheidsgrens bij een concentratie van de te bepalen grootheid die redelijkerwijs met een aanvaardbaar nauwkeurigheids- en precisieniveau kan worden bepaald. De bepalingsgrens kan met behulp van een geschikte standaard of een geschikt monster worden berekend en kan vanaf het laagste kalibratiepunt op de kalibratiecurve, met uitzondering van de blanco, worden verkregen;
- "rapportagegrens": de waarde beneden welke een component als niet kwantificeerbaar ('<') wordt gerapporteerd, deze bedraagt minimaal de bepalingsgrens;
- "referentiemeetmethode": methode die voor de bepaling van een bepaalde parameter toegepast moet worden. Deze methode wordt beschreven in het compendium voor analyse van water (WAC), tenzij anders vermeld. Het compendium is een bundel met methoden voor het nemen van monsters en het uitvoeren van metingen en analyses, die Europese (EN), internationale (ISO) of andere genormeerde methoden of methoden die door het referentielaboratorium van het Vlaamse Gewest werden gevalideerd in opdracht van de Vlaamse overheid, omvatten, in voorkomend geval met inbegrip van de validatie- en kwaliteitseisen voor die methoden. Het compendium wordt goedgekeurd bij ministerieel besluit en de inhoudstabel van het WAC wordt bij uittreksel bekendgemaakt in het Belgisch Staatsblad.
MILIEUKWALITEITSNORMEN VOOR OPPERVLAKTEWATER (UITGEZONDERD BEHEER VAN ZWEMWATERKWALITEIT)
- "oppervlaktewater":
- het stilstaande of stromende zoet, brak of zout water dat permanent of op geregelde tijdstippen op natuurlijke of kunstmatige wijze een deel van het aardoppervlak inneemt en dat deel uitmaakt van een waterhuishoudkundig systeem;
- het stilstaande water dat permanent of op geregelde tijdstippen op natuurlijke wijze een deel van het aardoppervlak inneemt, dat niet in verbinding staat met het waterhuishoudkundig systeem maar wordt gevoed door hemelwater;
- "zoetwatergrens": de plaats in een waterloop waar bij hoog tij en in een periode met gering zoetwaterdebiet, het zout-gehalte stijgt ten gevolge van de aanwezigheid van al dan niet fossiel zeewater;
- "brak water": de wateren waarvan het chloridegehalte op natuurlijke wijze 600 mg Cl/l kan overschrijden;
- "zoet water": de oppervlaktewateren in het binnenland tot de plaats waar bij hoog tij en in een periode met gering zoet-waterdebiet, het zoutgehalte stijgt ten gevolge van de aanwezigheid van zeewater;
- "drinkwater A1, A2 en A3": de niet brakke oppervlaktewateren bestemd voor de produktie van drinkwater vermeld in het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018, die als dusdanig zijn aangeduid door het besluit van de Vlaamse Regering van 8 december 1998 tot aanduiding van de oppervlaktewateren bestemd voor de productie van drinkwater categorie A1, A2 en A3, zwemwater, viswater en schelpdierwater en waarbij onder de groepen A1, A2 en A3 wordt verstaan de volgende wijze van behandeling waardoor het oppervlaktewater tot drinkwater kan worden verwerkt:
a. groep A1: eenvoudige fysische behandeling en desinfectie, bij voorbeeld: snelle filtratie en desinfectie ;
b. groep A2: normale fysische en chemische behandeling en desinfectie, bij voorbeeld: voorbehandeling met chloor, coagulatie, uitvlokking, decanteren, filtratie, desinfectie (definitieve behandeling met chloor) ;
c. groep A3: grondige chemische en fysische behandeling, raffinage en desinfectie, bij voorbeeld: chloorbehandeling op het "break point", coagulatie, uitvlokking, decanteren, filtratie, raffinage (actieve kool), desinfectie (ozon, definitieve chloorbehandeling) ;
- "schelpdierwater": de oppervlaktewateren die zo zijn aangeduid door de Vlaamse Regering;
- "winplaats": de plaats waar het oppervlaktewater voor drinkwaterproduktie vóór de zuiveringsbehandeling wordt ont-trokken;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-50dc06c0a5bf03a117b989af (context by lk-060ed2d4-19d0-40d9-9d48-ca2d7cfbd088)

```text
- "natuurlijke aanrijking": het proces waarbij water, zonder invloed van de mens, bepaalde in de bodem aanwezige stoffen opneemt;
- "verontreiniging": het direct of indirect door de mens lozen van stoffen of energie in het aquatisch milieu, ten gevolge waarvan de gezondheid van de mens in gevaar kan worden gebracht, het leven en de eco-systemen in het water kunnen worden geschaad, of enig rechtmatig gebruik van het water kan worden gehinderd;
- « ecologische kwaliteitscoëfficiënt (EKC) » : geeft de verhouding aan tussen de waarde van de voor een bepaald waterlichaam vastgestelde biologische parameter en de waarde van die parameter onder de voor dat lichaam geldende referentieomstandigheden. De coëfficiënt wordt uitgedrukt in een getalswaarde tussen nul en één, waarbij de waarden in de buurt van één op een zeer goede ecologische toestand wijzen en de waarden in de buurt van nul op een slechte ecologische toestand.
ZWEMWATERKWALITEIT (EG-Richtlijn 2006/7/EG van 15 februari 2006 betreffende het beheer van de zwemwaterkwaliteit en tot intrekking van Richtlijn 76/160/EEG) (afdeling 2.3.3, afdeling 2.3.7, artikel 5.32.9.8.2 en deel II van bijlage 2.3.3)
1° "oppervlaktewater" : binnenwateren, met uitzondering van grondwater; overgangswater en strandwateren;
2° "binnenwater" : al het stilstaande of stromende water op het landoppervlak en al het grondwater aan de landzijde van de basislijn vanwaar de breedte van de territoriale wateren wordt gemeten;
3° "overgangswater" : een oppervlaktewaterlichaam in de nabijheid van een riviermonding dat gedeeltelijk zout is door de nabijheid van kustwateren, maar dat in belangrijke mate door zoetwaterstromen beïnvloed wordt;
4° "strandwater" : de oppervlaktewateren, gelegen aan de landzijde van de basislijn vanwaar de breedte van de territoriale wateren wordt gemeten, zo nodig uitgebreid tot de buitengrens van een overgangswater;
5° "stroomgebied" : een gebied vanwaar al het over het oppervlak lopende water via een reeks stromen, rivieren en eventueel meren door één riviermond, estuarium of delta in zee stroomt;
6° "permanent" : met betrekking tot een zwemverbod of een negatief zwemadvies, voor de duur van ten minste één volledig badseizoen;
7° "groot aantal" : met betrekking tot zwemmers, een aantal dat op het ogenblik van de aanduiding als zwemwater, overeenkomstig de bepalingen van dit besluit, groot wordt geacht, met name gelet op tendensen uit het verleden of op de beschikbare infrastructuur of faciliteiten, dan wel op de maatregelen die getroffen zijn ter bevordering van het zwemmen;
8° "verontreiniging" : de aanwezigheid van microbiologische besmetting of van andere organismen of afval, die de zwemwaterkwaliteit aantast en een risico voor de gezondheid van de zwemmers inhoudt, vermeld in artikel 2.3.7.5.2, 2.3.7.5.3 en 2.3.7.5.4 en in artikel 1, § 1, kolom A van deel II van bijlage 2.3.3;
9° "badseizoen" : de periode waarin grote aantallen zwemmers kunnen worden verwacht;
10° "beheersmaatregelen" : de volgende maatregelen die met betrekking tot zwemwater worden genomen :
a) vaststelling en actualisering van een zwemwaterprofiel;
b) vaststelling van een tijdschema voor controle;
c) controle van het zwemwater;
d) beoordeling van de zwemwaterkwaliteit;
e) indeling van het zwemwater;
f) een beschrijving en beoordeling van oorzaken van verontreiniging die het zwemwater kunnen aantasten en schade toebrengen aan de gezondheid van de zwemmers;
```

### flemish-vlarem-ii-1995 p-447ba3d0307c36d2eeb1000f (cited by lk-060ed2d4-19d0-40d9-9d48-ca2d7cfbd088, lk-bdc07ae4-b505-40bd-8822-f8d62d3c04b2, lk-713c7116-fd45-48bb-9d26-45caa4531473, lk-878ac20b-a193-446b-bf32-7089b8d51c11)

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

### flemish-vlarem-ii-1995 p-6a97b8d51be813ee378a00cc (cited by lk-060ed2d4-19d0-40d9-9d48-ca2d7cfbd088, lk-713c7116-fd45-48bb-9d26-45caa4531473, lk-878ac20b-a193-446b-bf32-7089b8d51c11)

```text
- "koelwater" : het water dat in de nijverheid voor afkoeling gebruikt wordt en dat niet in aanraking is gekomen met af te koelen stoffen of met andere verontreinigende stoffen;
- "grondwater" : al het water dat zich onder het bodemoppervlak in de verzadigde zone bevindt en dat in direct contact met bodem of ondergrond staat;
- "gevaarlijke stoffen" : met toepassing van artikel 1.4.1.2, § 5, en bijlage 2 van dit besluit, afdeling 2.4.3, 4.2.2, 4.2.3, 4.2.5 en 4.3.1, artikel 2.3.6.1, 5.3.2.4, § 7, artikel 3 van bijlage 2.3.1 en bijlage 5.3.2, 21 van dit besluit, de toxische, persistente en bioaccumuleerbare stoffen of groepen van stoffen en andere stoffen of groepen van stoffen die aanleiding geven tot evenveel bezorgdheid;
- "ontvangend waterlichaam" : oppervlaktewater, grondwater en overgangswater als vermeld in artikel 1.1.3, § 2, 3°, 4° en 11°, van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018;
- "prioritaire stoffen" : de stoffen die conform artikel 1.1.3, § 2, 20°, van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018 zijn opgesomd in lijst III van bijlage 2C bij dit besluit. Tot die stoffen behoren prioritaire gevaarlijke stoffen waarvoor maatregelen moeten worden getroffen conform artikel 1.2.2, eerste lid, 2°, van het voormelde decreet;
- "verontreinigende stoffen" : iedere stof die tot verontreiniging kan leiden, als vermeld in bijlage 2A, die bij dit besluit is gevoegd;
- “directe lozing in grondwater: de inleiding in het grondwater zonder doorsijpeling door bodem of ondergrond van stoffen als vermeld in bijlage 2B, die bij dit besluit is gevoegd, in een zodanige hoeveelheid en concentratie dat er potentieel een gevaar is voor de verontreiniging van het ontvangende grondwater, op een andere wijze dan via de kunstmatige aanvulling van grondwater of het weer in de ondergrond brengen van bemalingswater;
- “indirecte lozing in grondwater: de inleiding in het grondwater na doorsijpeling door bodem of ondergrond van stoffen als vermeld in bijlage 2B, die bij dit besluit is gevoegd, in een zodanige hoeveelheid en concentratie dat er potentieel een gevaar is voor de verontreiniging van het ontvangende grondwater, op een andere wijze dan via irrigatie, de kunstmatige aanvulling van grondwater of het weer in de ondergrond brengen van bemalingswater;
- “potentieel verontreinigd bemalingswater: bemalingswater dat is opgepompt op een locatie waar verontreinigende stoffen potentieel in het grondwater aanwezig zijn. Daaronder wordt verstaan:
bemalingswater dat afkomstig is van een of meer filters of onttrekkingspunten die hetzij volledig of gedeeltelijk liggen op, hetzij op een afstand van minder dan twintig meter liggen van een perceel dat aan minstens een van de volgende voorwaarden voldoet:
1° het perceel behoort tot een risicogrond als vermeld in het Bodemdecreet van 27 oktober 2006, tenzij er voor de betreffende risicoactiviteit een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 is uitgevoerd;
2° voor het perceel is een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 uitgevoerd;
3° op het perceel heeft zich een schadegeval voorgedaan als vermeld in het Bodemdecreet van 27 oktober 2006;
4° op minstens een deel van het perceel zijn door de overheid voorwaarden of beperkende maatregelen voor het gebruik van grondwater afgekondigd vanwege de vermoedelijke of aangetoonde aanwezigheid van verontreinigende stoffen;
- "watervoerende laag" : een of meer ondergrondse rotslagen of andere geologische lagen die voldoende poreus en doorlatend zijn voor een belangrijke grondwaterstroming of de onttrekking van aanzienlijke hoeveelheden grondwater;
- "verlaging van het grondwaterpeil bij een bemaling": minimale verlaging van het grondwaterpeil om de beoogde werkzaamheden te kunnen uitvoeren, vastgelegd op 0,5 meter onder het beoogde uitgravingspeil van de bouwput of -sleuf;
- "aantoonbaarheidsgrens": het uitgangssignaal of de concentratie waarboven met een vermeld betrouwbaarheidsniveau kan worden gesteld dat een monster verschilt van een blanco monster dat geen relevante te bepalen grootheid bevat;
- "bepalingsgrens": een vermeld veelvoud van de aantoonbaarheidsgrens bij een concentratie van de te bepalen grootheid die redelijkerwijs met een aanvaardbaar nauwkeurigheids- en precisieniveau kan worden bepaald. De bepalingsgrens kan met behulp van een geschikte standaard of een geschikt monster worden berekend en kan vanaf het laagste kalibratiepunt op de kalibratiecurve, met uitzondering van de blanco, worden verkregen;
- "rapportagegrens": de waarde beneden welke een component als niet kwantificeerbaar ('<') wordt gerapporteerd, deze bedraagt minimaal de bepalingsgrens;
- "referentiemeetmethode": methode die voor de bepaling van een bepaalde parameter toegepast moet worden. Deze methode wordt beschreven in het compendium voor analyse van water (WAC), tenzij anders vermeld. Het compendium is een bundel met methoden voor het nemen van monsters en het uitvoeren van metingen en analyses, die Europese (EN), internationale (ISO) of andere genormeerde methoden of methoden die door het referentielaboratorium van het Vlaamse Gewest werden gevalideerd in opdracht van de Vlaamse overheid, omvatten, in voorkomend geval met inbegrip van de validatie- en kwaliteitseisen voor die methoden. Het compendium wordt goedgekeurd bij ministerieel besluit en de inhoudstabel van het WAC wordt bij uittreksel bekendgemaakt in het Belgisch Staatsblad.
```

### flemish-vlarem-ii-1995 p-aa8a2f03cb23065d2cd62f5a (context by lk-060ed2d4-19d0-40d9-9d48-ca2d7cfbd088)

```text
MILIEUKWALITEITSNORMEN VOOR OPPERVLAKTEWATER (UITGEZONDERD BEHEER VAN ZWEMWATERKWALITEIT)
- "oppervlaktewater":
- het stilstaande of stromende zoet, brak of zout water dat permanent of op geregelde tijdstippen op natuurlijke of kunstmatige wijze een deel van het aardoppervlak inneemt en dat deel uitmaakt van een waterhuishoudkundig systeem;
- het stilstaande water dat permanent of op geregelde tijdstippen op natuurlijke wijze een deel van het aardoppervlak inneemt, dat niet in verbinding staat met het waterhuishoudkundig systeem maar wordt gevoed door hemelwater;
- "zoetwatergrens": de plaats in een waterloop waar bij hoog tij en in een periode met gering zoetwaterdebiet, het zout-gehalte stijgt ten gevolge van de aanwezigheid van al dan niet fossiel zeewater;
- "brak water": de wateren waarvan het chloridegehalte op natuurlijke wijze 600 mg Cl/l kan overschrijden;
- "zoet water": de oppervlaktewateren in het binnenland tot de plaats waar bij hoog tij en in een periode met gering zoet-waterdebiet, het zoutgehalte stijgt ten gevolge van de aanwezigheid van zeewater;
- "drinkwater A1, A2 en A3": de niet brakke oppervlaktewateren bestemd voor de produktie van drinkwater vermeld in het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018, die als dusdanig zijn aangeduid door het besluit van de Vlaamse Regering van 8 december 1998 tot aanduiding van de oppervlaktewateren bestemd voor de productie van drinkwater categorie A1, A2 en A3, zwemwater, viswater en schelpdierwater en waarbij onder de groepen A1, A2 en A3 wordt verstaan de volgende wijze van behandeling waardoor het oppervlaktewater tot drinkwater kan worden verwerkt:
a. groep A1: eenvoudige fysische behandeling en desinfectie, bij voorbeeld: snelle filtratie en desinfectie ;
b. groep A2: normale fysische en chemische behandeling en desinfectie, bij voorbeeld: voorbehandeling met chloor, coagulatie, uitvlokking, decanteren, filtratie, desinfectie (definitieve behandeling met chloor) ;
c. groep A3: grondige chemische en fysische behandeling, raffinage en desinfectie, bij voorbeeld: chloorbehandeling op het "break point", coagulatie, uitvlokking, decanteren, filtratie, raffinage (actieve kool), desinfectie (ozon, definitieve chloorbehandeling) ;
- "schelpdierwater": de oppervlaktewateren die zo zijn aangeduid door de Vlaamse Regering;
- "winplaats": de plaats waar het oppervlaktewater voor drinkwaterproduktie vóór de zuiveringsbehandeling wordt ont-trokken;
- "natuurlijke aanrijking": het proces waarbij water, zonder invloed van de mens, bepaalde in de bodem aanwezige stoffen opneemt;
- "verontreiniging": het direct of indirect door de mens lozen van stoffen of energie in het aquatisch milieu, ten gevolge waarvan de gezondheid van de mens in gevaar kan worden gebracht, het leven en de eco-systemen in het water kunnen worden geschaad, of enig rechtmatig gebruik van het water kan worden gehinderd;
- « ecologische kwaliteitscoëfficiënt (EKC) » : geeft de verhouding aan tussen de waarde van de voor een bepaald waterlichaam vastgestelde biologische parameter en de waarde van die parameter onder de voor dat lichaam geldende referentieomstandigheden. De coëfficiënt wordt uitgedrukt in een getalswaarde tussen nul en één, waarbij de waarden in de buurt van één op een zeer goede ecologische toestand wijzen en de waarden in de buurt van nul op een slechte ecologische toestand.
ZWEMWATERKWALITEIT (EG-Richtlijn 2006/7/EG van 15 februari 2006 betreffende het beheer van de zwemwaterkwaliteit en tot intrekking van Richtlijn 76/160/EEG) (afdeling 2.3.3, afdeling 2.3.7, artikel 5.32.9.8.2 en deel II van bijlage 2.3.3)
1° "oppervlaktewater" : binnenwateren, met uitzondering van grondwater; overgangswater en strandwateren;
2° "binnenwater" : al het stilstaande of stromende water op het landoppervlak en al het grondwater aan de landzijde van de basislijn vanwaar de breedte van de territoriale wateren wordt gemeten;
3° "overgangswater" : een oppervlaktewaterlichaam in de nabijheid van een riviermonding dat gedeeltelijk zout is door de nabijheid van kustwateren, maar dat in belangrijke mate door zoetwaterstromen beïnvloed wordt;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-11 p-e4db1db6bd81d71a385fdb6b (context by lk-060ed2d4-19d0-40d9-9d48-ca2d7cfbd088)

```text
2° sanitaire installaties;
3° keukens;
4° het reinigen van gebouwen, zoals woningen, kantoren, plaatsen waar groot- of kleinhandel wordt gedreven, zalen voor vertoningen, kazernen, kampeerterreinen, gevangenissen, onderwijsinrichtingen met of zonder internaat, zwembaden, hotels, restaurants, drankgelegenheden, kapsalons;
5° wassalons, waar de toestellen uitsluitend door het cliënteel zelf worden bediend.
Afvalwaterstromen van verzorgingsinstellingen die voldoen aan de voorwaarden, vermeld in artikel 5.49.0.4, worden voor de toepassing van dit besluit gelijkgesteld met huishoudelijk afvalwater;
- "koelwater" : het water dat in de nijverheid voor afkoeling gebruikt wordt en dat niet in aanraking is gekomen met af te koelen stoffen of met andere verontreinigende stoffen;
- "grondwater" : al het water dat zich onder het bodemoppervlak in de verzadigde zone bevindt en dat in direct contact met bodem of ondergrond staat;
- "gevaarlijke stoffen" : met toepassing van artikel 1.4.1.2, § 5, en bijlage 2 van dit besluit, afdeling 2.4.3, 4.2.2, 4.2.3, 4.2.5 en 4.3.1, artikel 2.3.6.1, 5.3.2.4, § 7, artikel 3 van bijlage 2.3.1 en bijlage 5.3.2, 21 van dit besluit, de toxische, persistente en bioaccumuleerbare stoffen of groepen van stoffen en andere stoffen of groepen van stoffen die aanleiding geven tot evenveel bezorgdheid;
- "ontvangend waterlichaam" : oppervlaktewater, grondwater en overgangswater als vermeld in artikel 1.1.3, § 2, 3°, 4° en 11°, van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018;
- "prioritaire stoffen" : de stoffen die conform artikel 1.1.3, § 2, 20°, van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018 zijn opgesomd in lijst III van bijlage 2C bij dit besluit. Tot die stoffen behoren prioritaire gevaarlijke stoffen waarvoor maatregelen moeten worden getroffen conform artikel 1.2.2, eerste lid, 2°, van het voormelde decreet;
- "verontreinigende stoffen" : iedere stof die tot verontreiniging kan leiden, als vermeld in bijlage 2A, die bij dit besluit is gevoegd;
- “directe lozing in grondwater: de inleiding in het grondwater zonder doorsijpeling door bodem of ondergrond van stoffen als vermeld in bijlage 2B, die bij dit besluit is gevoegd, in een zodanige hoeveelheid en concentratie dat er potentieel een gevaar is voor de verontreiniging van het ontvangende grondwater, op een andere wijze dan via de kunstmatige aanvulling van grondwater of het weer in de ondergrond brengen van bemalingswater;
- “indirecte lozing in grondwater: de inleiding in het grondwater na doorsijpeling door bodem of ondergrond van stoffen als vermeld in bijlage 2B, die bij dit besluit is gevoegd, in een zodanige hoeveelheid en concentratie dat er potentieel een gevaar is voor de verontreiniging van het ontvangende grondwater, op een andere wijze dan via irrigatie, de kunstmatige aanvulling van grondwater of het weer in de ondergrond brengen van bemalingswater;
- “potentieel verontreinigd bemalingswater: bemalingswater dat is opgepompt op een locatie waar verontreinigende stoffen potentieel in het grondwater aanwezig zijn. Daaronder wordt verstaan:
bemalingswater dat afkomstig is van een of meer filters of onttrekkingspunten die hetzij volledig of gedeeltelijk liggen op, hetzij op een afstand van minder dan twintig meter liggen van een perceel dat aan minstens een van de volgende voorwaarden voldoet:
1° het perceel behoort tot een risicogrond als vermeld in het Bodemdecreet van 27 oktober 2006, tenzij er voor de betreffende risicoactiviteit een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 is uitgevoerd;
2° voor het perceel is een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 uitgevoerd;
3° op het perceel heeft zich een schadegeval voorgedaan als vermeld in het Bodemdecreet van 27 oktober 2006;
4° op minstens een deel van het perceel zijn door de overheid voorwaarden of beperkende maatregelen voor het gebruik van grondwater afgekondigd vanwege de vermoedelijke of aangetoonde aanwezigheid van verontreinigende stoffen;
- "watervoerende laag" : een of meer ondergrondse rotslagen of andere geologische lagen die voldoende poreus en doorlatend zijn voor een belangrijke grondwaterstroming of de onttrekking van aanzienlijke hoeveelheden grondwater;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-11 p-fcbe9ecd1fb5d2229cbb1f0a (cited by lk-060ed2d4-19d0-40d9-9d48-ca2d7cfbd088)

```text
- "verlaging van het grondwaterpeil bij een bemaling": minimale verlaging van het grondwaterpeil om de beoogde werkzaamheden te kunnen uitvoeren, vastgelegd op 0,5 meter onder het beoogde uitgravingspeil van de bouwput of -sleuf;
- "aantoonbaarheidsgrens": het uitgangssignaal of de concentratie waarboven met een vermeld betrouwbaarheidsniveau kan worden gesteld dat een monster verschilt van een blanco monster dat geen relevante te bepalen grootheid bevat;
- "bepalingsgrens": een vermeld veelvoud van de aantoonbaarheidsgrens bij een concentratie van de te bepalen grootheid die redelijkerwijs met een aanvaardbaar nauwkeurigheids- en precisieniveau kan worden bepaald. De bepalingsgrens kan met behulp van een geschikte standaard of een geschikt monster worden berekend en kan vanaf het laagste kalibratiepunt op de kalibratiecurve, met uitzondering van de blanco, worden verkregen;
- "rapportagegrens": de waarde beneden welke een component als niet kwantificeerbaar ('<') wordt gerapporteerd, deze bedraagt minimaal de bepalingsgrens;
- "referentiemeetmethode": methode die voor de bepaling van een bepaalde parameter toegepast moet worden. Deze methode wordt beschreven in het compendium voor analyse van water (WAC), tenzij anders vermeld. Het compendium is een bundel met methoden voor het nemen van monsters en het uitvoeren van metingen en analyses, die Europese (EN), internationale (ISO) of andere genormeerde methoden of methoden die door het referentielaboratorium van het Vlaamse Gewest werden gevalideerd in opdracht van de Vlaamse overheid, omvatten, in voorkomend geval met inbegrip van de validatie- en kwaliteitseisen voor die methoden. Het compendium wordt goedgekeurd bij ministerieel besluit en de inhoudstabel van het WAC wordt bij uittreksel bekendgemaakt in het Belgisch Staatsblad.
MILIEUKWALITEITSNORMEN VOOR OPPERVLAKTEWATER (UITGEZONDERD BEHEER VAN ZWEMWATERKWALITEIT)
- "oppervlaktewater":
- het stilstaande of stromende zoet, brak of zout water dat permanent of op geregelde tijdstippen op natuurlijke of kunstmatige wijze een deel van het aardoppervlak inneemt en dat deel uitmaakt van een waterhuishoudkundig systeem;
- het stilstaande water dat permanent of op geregelde tijdstippen op natuurlijke wijze een deel van het aardoppervlak inneemt, dat niet in verbinding staat met het waterhuishoudkundig systeem maar wordt gevoed door hemelwater;
- "zoetwatergrens": de plaats in een waterloop waar bij hoog tij en in een periode met gering zoetwaterdebiet, het zout-gehalte stijgt ten gevolge van de aanwezigheid van al dan niet fossiel zeewater;
- "brak water": de wateren waarvan het chloridegehalte op natuurlijke wijze 600 mg Cl/l kan overschrijden;
- "zoet water": de oppervlaktewateren in het binnenland tot de plaats waar bij hoog tij en in een periode met gering zoet-waterdebiet, het zoutgehalte stijgt ten gevolge van de aanwezigheid van zeewater;
- "drinkwater A1, A2 en A3": de niet brakke oppervlaktewateren bestemd voor de produktie van drinkwater vermeld in het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018, die als dusdanig zijn aangeduid door het besluit van de Vlaamse Regering van 8 december 1998 tot aanduiding van de oppervlaktewateren bestemd voor de productie van drinkwater categorie A1, A2 en A3, zwemwater, viswater en schelpdierwater en waarbij onder de groepen A1, A2 en A3 wordt verstaan de volgende wijze van behandeling waardoor het oppervlaktewater tot drinkwater kan worden verwerkt:
a. groep A1: eenvoudige fysische behandeling en desinfectie, bij voorbeeld: snelle filtratie en desinfectie ;
b. groep A2: normale fysische en chemische behandeling en desinfectie, bij voorbeeld: voorbehandeling met chloor, coagulatie, uitvlokking, decanteren, filtratie, desinfectie (definitieve behandeling met chloor) ;
c. groep A3: grondige chemische en fysische behandeling, raffinage en desinfectie, bij voorbeeld: chloorbehandeling op het "break point", coagulatie, uitvlokking, decanteren, filtratie, raffinage (actieve kool), desinfectie (ozon, definitieve chloorbehandeling) ;
- "schelpdierwater": de oppervlaktewateren die zo zijn aangeduid door de Vlaamse Regering;
- "winplaats": de plaats waar het oppervlaktewater voor drinkwaterproduktie vóór de zuiveringsbehandeling wordt ont-trokken;
- "natuurlijke aanrijking": het proces waarbij water, zonder invloed van de mens, bepaalde in de bodem aanwezige stoffen opneemt;
- "verontreiniging": het direct of indirect door de mens lozen van stoffen of energie in het aquatisch milieu, ten gevolge waarvan de gezondheid van de mens in gevaar kan worden gebracht, het leven en de eco-systemen in het water kunnen worden geschaad, of enig rechtmatig gebruik van het water kan worden gehinderd;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-11 p-0d40bdfad6eadde8b8581959 (context by lk-060ed2d4-19d0-40d9-9d48-ca2d7cfbd088)

```text
- « ecologische kwaliteitscoëfficiënt (EKC) » : geeft de verhouding aan tussen de waarde van de voor een bepaald waterlichaam vastgestelde biologische parameter en de waarde van die parameter onder de voor dat lichaam geldende referentieomstandigheden. De coëfficiënt wordt uitgedrukt in een getalswaarde tussen nul en één, waarbij de waarden in de buurt van één op een zeer goede ecologische toestand wijzen en de waarden in de buurt van nul op een slechte ecologische toestand.
ZWEMWATERKWALITEIT (EG-Richtlijn 2006/7/EG van 15 februari 2006 betreffende het beheer van de zwemwaterkwaliteit en tot intrekking van Richtlijn 76/160/EEG) (afdeling 2.3.3, afdeling 2.3.7, artikel 5.32.9.8.2 en deel II van bijlage 2.3.3)
1° "oppervlaktewater" : binnenwateren, met uitzondering van grondwater; overgangswater en strandwateren;
2° "binnenwater" : al het stilstaande of stromende water op het landoppervlak en al het grondwater aan de landzijde van de basislijn vanwaar de breedte van de territoriale wateren wordt gemeten;
3° "overgangswater" : een oppervlaktewaterlichaam in de nabijheid van een riviermonding dat gedeeltelijk zout is door de nabijheid van kustwateren, maar dat in belangrijke mate door zoetwaterstromen beïnvloed wordt;
4° "strandwater" : de oppervlaktewateren, gelegen aan de landzijde van de basislijn vanwaar de breedte van de territoriale wateren wordt gemeten, zo nodig uitgebreid tot de buitengrens van een overgangswater;
5° "stroomgebied" : een gebied vanwaar al het over het oppervlak lopende water via een reeks stromen, rivieren en eventueel meren door één riviermond, estuarium of delta in zee stroomt;
6° "permanent" : met betrekking tot een zwemverbod of een negatief zwemadvies, voor de duur van ten minste één volledig badseizoen;
7° "groot aantal" : met betrekking tot zwemmers, een aantal dat op het ogenblik van de aanduiding als zwemwater, overeenkomstig de bepalingen van dit besluit, groot wordt geacht, met name gelet op tendensen uit het verleden of op de beschikbare infrastructuur of faciliteiten, dan wel op de maatregelen die getroffen zijn ter bevordering van het zwemmen;
8° "verontreiniging" : de aanwezigheid van microbiologische besmetting of van andere organismen of afval, die de zwemwaterkwaliteit aantast en een risico voor de gezondheid van de zwemmers inhoudt, vermeld in artikel 2.3.7.5.2, 2.3.7.5.3 en 2.3.7.5.4 en in artikel 1, § 1, kolom A van deel II van bijlage 2.3.3;
9° "badseizoen" : de periode waarin grote aantallen zwemmers kunnen worden verwacht;
10° "beheersmaatregelen" : de volgende maatregelen die met betrekking tot zwemwater worden genomen :
a) vaststelling en actualisering van een zwemwaterprofiel;
b) vaststelling van een tijdschema voor controle;
c) controle van het zwemwater;
d) beoordeling van de zwemwaterkwaliteit;
e) indeling van het zwemwater;
f) een beschrijving en beoordeling van oorzaken van verontreiniging die het zwemwater kunnen aantasten en schade toebrengen aan de gezondheid van de zwemmers;
g) verstrekken van informatie aan het publiek;
h) uitvoering van maatregelen om blootstelling van zwemmers aan verontreiniging te voorkomen;
```

### flemish-vlarem-ii-1995 p-4a30d9fa6b37e3d2e557c4bb (context by lk-060ed2d4-19d0-40d9-9d48-ca2d7cfbd088, lk-bdc07ae4-b505-40bd-8822-f8d62d3c04b2)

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

### flemish-vlarem-ii-1995 p-48da6d7684e6d9148a1ac489 (cited by lk-060ed2d4-19d0-40d9-9d48-ca2d7cfbd088, lk-bdc07ae4-b505-40bd-8822-f8d62d3c04b2)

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

### flemish-vlarem-ii-1995 p-1d26ed08da7f0a08e7467395 (context by lk-060ed2d4-19d0-40d9-9d48-ca2d7cfbd088, lk-bdc07ae4-b505-40bd-8822-f8d62d3c04b2)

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

### flemish-vlarem-amendment-2022-06-24 p-6d85906538db1e4d1ff7246c (context by lk-060ed2d4-19d0-40d9-9d48-ca2d7cfbd088)

```text
HOOFDSTUK 2. Wijzigingen van titel II van het VLAREM (... - ...)
```

### flemish-vlarem-amendment-2022-06-24 p-a58ddaa99651b5ec841901b7 (cited by lk-060ed2d4-19d0-40d9-9d48-ca2d7cfbd088)

```text
Artikel 2. ( 26/11/2022 - ... )
In artikel 1.1.2 van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 8 januari 2021, worden de volgende wijzigingen aangebracht:
1° in de "Definities dieren/opslag mest (hoofdstuk 5.9 en 5.28)" wordt in de definitie "kinderboerderij" de datum "10 augustus 1998" telkens vervangen door de datum "8 juni 2018";
2° in de definities "KOELINSTALLATIES" wordt het opschrift "KOELINSTALLATIES" vervangen door het opschrift "DEFINITIES KOELINSTALLATIES EN WARMTEPOMPEN";
3° in de definities "KOELINSTALLATIES" worden in de definitie "koelmiddel" tussen de woorden "een koelinstallatie" en de woorden "wordt gebruikt voor warmtetransport" de woorden "of een warmtepomp" ingevoegd;
4° in de definities "KOELINSTALLATIES" worden in de definitie "nominale koelmiddelinhoud" tussen de woorden "de koelinstallatie" en de woorden "is verbonden" de woorden "of de warmtepomp" ingevoegd;
5°in de definities "KOELINSTALLATIES" worden in de definitie "relatief lekverlies" tussen de woorden "de koelinstallatie" en de zinsnede "(kg)" de woorden "of de warmtepomp" ingevoegd;
6° in de definities "KOELINSTALLATIES" worden in de definitie "bevoegde koeltechnicus" tussen de woorden "aan koelinstallaties" en de woorden "op een verantwoorde manier uit te voeren" de woorden "en warmtepompen" ingevoegd;
7°in de definities "KOELINSTALLATIES" worden in de definitie "bevoegde koeltechnicus" tussen de woorden "aan de koelinstallatie" en het woord "uitvoert" de woorden "of de warmtepomp" ingevoegd;
8°in de definities "KOELINSTALLATIES" worden in de definitie "bevoegde koeltechnicus" tussen de woorden "aan koelinstallaties" en de woorden "met gefluoreerde broeikasgassen" de woorden "of warmtepompen" ingevoegd;
9°in de "DEFINITIES GEVAARLIJKE PRODUCTEN EN BRANDBARE VLOEISTOFFEN (Hoofdstukken 4.1, 5.17, en 6.5 en afdelingen 5.6.2 en 5.6.3)", "ALGEMENE DEFINITIES" wordt aan de tweede alinea van de definitie "opslagplaats" een punt e) toegevoegd, dat luidt als volgt:
"e) de vaste houders (onder andere bladdertanks) voor de opslag van blus- of schuimmiddelen, aangesloten op een blus- of sprinklerinstallatie;";
10°aan de "DEFINITIES OPPERVLAKTEWATER- EN GRONDWATERBESCHERMING (INTEGRAAL WATERBELEID) (Hoofdstukken 2.3., 4.2., 5.3 en 6.2 (oppervlaktewater) en 2.4., 4.3., 5.52., 5.53., 5.54., 5.55 en 6.9 (grondwater)", "ALGEMEEN" worden de volgende definities toegevoegd:
"- "verlaging van het grondwaterpeil bij een bemaling": minimale verlaging van het grondwaterpeil om de beoogde werkzaamheden te kunnen uitvoeren, vastgelegd op 0,5 meter onder het beoogde uitgravingspeil van de bouwput of -sleuf;
- "aantoonbaarheidsgrens": het uitgangssignaal of de concentratie waarboven met een vermeld betrouwbaarheidsniveau kan worden gesteld dat een monster verschilt van een blanco monster dat geen relevante te bepalen grootheid bevat;
- "bepalingsgrens": een vermeld veelvoud van de aantoonbaarheidsgrens bij een concentratie van de te bepalen grootheid die redelijkerwijs met een aanvaardbaar nauwkeurigheids- en precisieniveau kan worden bepaald. De bepalingsgrens kan met behulp van een geschikte standaard of een geschikt monster worden berekend en kan vanaf het laagste kalibratiepunt op de kalibratiecurve, met uitzondering van de blanco, worden verkregen;
- "rapportagegrens": de waarde beneden welke een component als niet kwantificeerbaar ('<') wordt gerapporteerd, deze bedraagt minimaal de bepalingsgrens;
- "referentiemeetmethode": methode die voor de bepaling van een bepaalde parameter toegepast moet worden. Deze methode wordt beschreven in het compendium voor analyse van water (WAC), tenzij anders vermeld. Het compendium is een bundel met methoden voor het nemen van monsters en het uitvoeren van metingen en analyses, die Europese (EN), internationale (ISO) of andere genormeerde methoden of methoden die door het referentielaboratorium van het Vlaamse Gewest werden gevalideerd in opdracht van de Vlaamse overheid, omvatten, in voorkomend geval met inbegrip van de validatie- en kwaliteitseisen voor die methoden. Het compendium wordt goedgekeurd bij ministerieel besluit en de inhoudstabel van het WAC wordt bij uittreksel bekendgemaakt in het Belgisch Staatsblad.";
11°in de "DEFINITIES OPPERVLAKTEWATER- EN GRONDWATERBESCHERMING (INTEGRAAL WATERBELEID) (Hoofdstukken 2.3., 4.2., 5.3 en 6.2 (oppervlaktewater) en 2.4., 4.3., 5.52., 5.53., 5.54., 5.55 en 6.9 (grondwater)", "AFVALWATERCONTROLES" worden volgende definities opgeheven:
- Aantoonbaarheidsgrens;
```

### flemish-vlarem-amendment-2022-06-24 p-c2f89c0ea8c39bb1ee3ca19e (context by lk-060ed2d4-19d0-40d9-9d48-ca2d7cfbd088)

```text
- Bepalingsgrens;
- Rapportagegrens;
- Referentiemeetmethode".
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-fd04dca2c0b1e71653676c50 (context by lk-bdc07ae4-b505-40bd-8822-f8d62d3c04b2, lk-878ac20b-a193-446b-bf32-7089b8d51c11)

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

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-4b1ad2f235ecee5f845fb190 (cited by lk-bdc07ae4-b505-40bd-8822-f8d62d3c04b2, lk-713c7116-fd45-48bb-9d26-45caa4531473, lk-878ac20b-a193-446b-bf32-7089b8d51c11)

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

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-1d3508299b3281f11d303abd (cited by lk-bdc07ae4-b505-40bd-8822-f8d62d3c04b2, lk-713c7116-fd45-48bb-9d26-45caa4531473, lk-878ac20b-a193-446b-bf32-7089b8d51c11)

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

### flemish-vlarem-ii-1995 p-fa5f1909fafb810eaaf34cf6 (cited by lk-bdc07ae4-b505-40bd-8822-f8d62d3c04b2, lk-713c7116-fd45-48bb-9d26-45caa4531473, lk-878ac20b-a193-446b-bf32-7089b8d51c11)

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

### flemish-vlarem-ii-1995 p-ca218ef03b41c02d4bdccda2 (context by lk-713c7116-fd45-48bb-9d26-45caa4531473)

```text
ART. 5.32.5bis.2. (vanaf 2014-02-22)
Het geluidzorgsysteem, vermeld in artikel 5.32.5bis.1., eerste lid, bestaat uit maatregelen die betrekking hebben op het onderhoud en de kalibratie van de zalen, en op instellingen van het digitale geluidsysteem. Dat geluidzorgsysteem bevat ook meet- en registratieverplichtingen, indicatieve geluidsniveaus en maatregelen die de bewustmaking van de bioscoopbezoeker beogen.
```

### flemish-vlarem-ii-1995 p-f3c31035d6bd16f1f0309ea1 (cited by lk-713c7116-fd45-48bb-9d26-45caa4531473)

```text
ART. 4.2.2.3.1. (vanaf 2014-04-19)
In een gemeente waarvoor het gemeentelijk zoneringsplan definitief is vastgesteld, moet de lozing van bedrijfsafvalwater, dat geen gevaarlijke stoffen bevat, gelegen in het centraal gebied, het collectief geoptimaliseerde buitengebied en/of het collectief te optimaliseren buitengebied, beantwoorden aan de volgende algemene voorwaarden :
1° de pH van het geloosde bedrijfsafvalwater ligt tussen 6 en 9,5;
2° de temperatuur van het geloosde bedrijfsafvalwater bedraagt maximaal 45° C;
3° de afmetingen van de zwevende stoffen die in het geloosde bedrijfsafvalwater aanwezig zijn, zijn maximaal 1 cm. Die stoffen hinderen de goede werking van de pomp- en zuiveringsstations niet door hun structuur;
4° het geloosde bedrijfsafvalwater bevat geen opgeloste, ontvlambare of ontplofbare gassen, noch producten die de afscheiding van dergelijke gassen kunnen teweegbrengen. Het geloosde bedrijfsafvalwater veroorzaakt geen verspreiding van uitwasemingen waardoor het milieu wordt bedorven;
5° in het geloosde bedrijfsafvalwater worden de volgende gehaltes niet overschreden :
a) 1 g/l zwevende stoffen;
b) 0,5 g/l stoffen, extraheerbaar met petroleumether;
6° het geloosde bedrijfsafvalwater bevat zonder uitdrukkelijke vergunning geen stoffen die :
a) een gevaar betekenen voor het onderhoudspersoneel van de riolering en de zuiveringsinstallaties;
b) de leidingen kunnen beschadigen of verstoppen;
c) een beletsel vormen voor de goede werking van de pomp- en zuiveringsinstallaties;
d) een zware verontreiniging van het ontvangende oppervlaktewater kunnen veroorzaken of die het ontvangende oppervlaktewater waarin het water van de openbare riool wordt geloosd, zwaar kunnen verontreinigen;
7° om het lozen van bedrijfsafvalwater op een rioolwaterzuiveringsinstallatie te beoordelen, gelden als regels de criteria, vermeld in artikel 2 en 3 van het besluit van de Vlaamse Regering van 21 februari 2014 houdende vaststelling van de regels inzake het lozen van bedrijfsafvalwater op een openbare rioolwaterzuiveringsinstallatie.
```

### flemish-vlarem-ii-1995 p-babac1b7475ab9c097dcd10e (context by lk-713c7116-fd45-48bb-9d26-45caa4531473)

```text
ART. 1.2.2bis.1. (vanaf 2014-10-02)
...
```

### flemish-sewage-plant-discharge-decree-2014 p-200fc8e16e24fda813b5f2de (context by lk-713c7116-fd45-48bb-9d26-45caa4531473)

```text
Het besluit van de Vlaamse Regering van 21 oktober 2005 houdende vaststelling van de regels inzake contractuele sanering van bedrijfsafvalwater op een openbare rioolwaterzuiveringsinstallatie, gewijzigd bij het besluit van de Vlaamse Regering van 29 mei 2009, en de omzendbrief LNW 2005/01 met betrekking tot verwerking van het bedrijfsafvalwater via de openbare zuiveringsinfrastructuur van 23 september 2005, worden opgeheven.
Behalve in geval van tegenstrijdige wettelijke bepalingen blijven de saneringscontracten die gesloten zijn ter uitvoering van het besluit, vermeld in het eerste lid, geldig.
```

### flemish-sewage-plant-discharge-decree-2014 p-15128e1911ae8518f0c7f65f (cited by lk-713c7116-fd45-48bb-9d26-45caa4531473)

```text
In artikel 4.2.2.3.1 van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, ingevoegd bij het besluit van de Vlaamse Regering van 9 mei 2008 en gewijzigd bij het besluit van de Vlaamse Regering van 23 december 2011, wordt punt 7° vervangen door wat volgt:
"7° om het lozen van bedrijfsafvalwater op een rioolwaterzuiveringsinstallatie te beoordelen, gelden als regels de criteria, vermeld in artikel 2 en 3 van het besluit van de Vlaamse Regering van 21 februari 2014 houdende vaststelling van de regels inzake het lozen van bedrijfsafvalwater op een openbare rioolwaterzuiveringsinstallatie.".
```

### flemish-sewage-plant-discharge-decree-2014 p-29361e8d12a648e6f96c6f0a (context by lk-713c7116-fd45-48bb-9d26-45caa4531473)

```text
De Vlaamse minister, bevoegd voor het leefmilieu en het waterbeleid, is belast met de uitvoering van dit besluit.
```

### flemish-vlarem-ii-1995 p-7dd52f5af161c5e386c953b0 (context by lk-713c7116-fd45-48bb-9d26-45caa4531473, lk-878ac20b-a193-446b-bf32-7089b8d51c11)

```text
4.1.12.5. (20/09/2013 - ...)
[Afdeling 4.1.13. GPBV-installaties (ing. BVR 7 juni 2013, art. 74, I: 1 september 2013)]
4.1.13.1.
4.1.13.1. (02/10/2014 - ...)
4.1.13.2.
4.1.13.2. (02/10/2014 - ...)
4.1.13.3.
4.1.13.3. (02/10/2014 - ...)
4.1.13.4.
4.1.13.4. (02/10/2014 - ...)
4.1.13.5.
4.1.13.5. (02/10/2014 - ...)
HOOFDSTUK 4.2. BEHEERSING VAN OPPERVLAKTEWATERVERONTREINIGING
Afdeling 4.2.1. Toepassingsgebied en algemene bepalingen
4.2.1.1.
4.2.1.1. (08/04/2025 - ...)
4.2.1.2.
4.2.1.2. (08/04/2025 - ...)
4.2.1.3.
4.2.1.3. (01/10/2019 - ...)
```

### flemish-vlarem-ii-1995 p-8c6590ee880f7a94eb9e9b61 (cited by lk-713c7116-fd45-48bb-9d26-45caa4531473, lk-878ac20b-a193-446b-bf32-7089b8d51c11)

```text
4.2.1.4.
4.2.1.4. (03/11/2026 - ...)
TUSSENTITEL: LOZING VAN BEDRIJFSAFVALWATER EN KOELWATER
Afdeling 4.2.2. Lozing van bedrijfsafvalwater dat geen gevaarlijke stoffen bevat
4.2.2.1.
4.2.2.1. (23/02/2017 - ...)
Subafdeling 4.2.2.1. Lozing van bedrijfsafvalwater dat geen gevaarlijke stoffen bevat in de gewone oppervlaktewateren [... (geschr. BVR 23 december 2011, art. 40, I: 31 maart 2012)]
4.2.2.1.1.
4.2.2.1.1. (31/03/2012 - ...)
Subafdeling 4.2.2.2. [... (opgeh. BVR 23 december 2011, art. 42, I: 31 maart 2012)]
4.2.2.2.1.
4.2.2.2.1. (31/03/2012 - ...)
4.2.2.2.2.
4.2.2.2.2. (31/03/2012 - ...)
Subafdeling 4.2.2.3. [Lozing van bedrijfsafvalwater dat geen gevaarlijke stoffen bevat, in de openbare riolering (verv. BVR 23 december 2011, art. 43, I: 31 maart 2012)]
4.2.2.3.1.
4.2.2.3.1. (19/04/2014 - ...)
4.2.2.3.2.
4.2.2.3.2. (01/08/2008 - ...)
4.2.2.3.3.
```

### flemish-vlarem-ii-1995 p-89e4683ae3557a04d5534fc0 (context by lk-713c7116-fd45-48bb-9d26-45caa4531473, lk-878ac20b-a193-446b-bf32-7089b8d51c11)

```text
4.2.2.3.3. (01/08/2008 - ...)
Afdeling 4.2.3. Lozing van bedrijfsafvalwater dat één of meer gevaarlijke stoffen bevat
4.2.3.1.
4.2.3.1. (01/01/2019 - ...)
[Afdeling 4.2.3bis. Werking en onderhoud van een koolwaterstofafscheider (ing. BVR 3 mei 2019, art. 18, I: 1 oktober 2019)]
4.2.3bis.1.
4.2.3bis.1. (01/10/2019 - ...)
4.2.3bis.2.
4.2.3bis.2. (01/10/2019 - ...)
4.2.3bis.3.
4.2.3bis.3. (01/10/2019 - ...)
4.2.3bis.4.
4.2.3bis.4. (01/10/2019 - ...)
4.2.3bis.5.
4.2.3bis.5. (01/01/2025 - ...)
Afdeling 4.2.4. Lozing van koelwater
4.2.4.1.
4.2.4.1. (23/02/2017 - ...)
TUSSENTITEL: METINGEN EN CONTROLE BIJ LOZING VAN BEDRIJFSAFVALWATER, BEMALINGSWATER, KOELWATER EN INFLUENT/EFFLUENT VAN WATERZUIVERINGSINSTALLATIES
Afdeling 4.2.5. Metingen en controle
```

### flemish-vlarem-ii-1995 p-c2ca2bb2b687b1228c3b0499 (context by lk-713c7116-fd45-48bb-9d26-45caa4531473, lk-878ac20b-a193-446b-bf32-7089b8d51c11)

```text
ART. 2.3.6.4. (vanaf 2008-08-01)
De sanering van het collectief te optimaliseren buitengebied gebeurt door middel van een gescheiden stelsel en binnen de timing zoals die in het uitvoeringsplan is bepaald.
Bij aanleg en heraanleg van een openbare riolering, ongeacht het gebied, moet een gescheiden stelsel worden aangelegd, tenzij anders bepaald in het uitvoeringsplan.
```

### flemish-vlarem-ii-1995 p-878ac20ba193d46bbf327089 (cited by lk-713c7116-fd45-48bb-9d26-45caa4531473, lk-878ac20b-a193-446b-bf32-7089b8d51c11)

```text
ART. 4.2.2.3.2. (vanaf 2008-08-01)
In een gemeente waarvoor het gemeentelijk zoneringsplan definitief is vastgesteld, moet de lozing van bedrijfsafvalwater, dat geen gevaarlijke stoffen bevat, gelegen in het individueel te optimaliseren buitengebied, beantwoorden aan de voorwaarden van artikel 4.2.2.1.1.
```

### flemish-vlarem-ii-1995 p-4ade900fb6d850442a939c75 (cited by lk-713c7116-fd45-48bb-9d26-45caa4531473, lk-878ac20b-a193-446b-bf32-7089b8d51c11)

```text
ART. 4.2.2.3.3. (vanaf 2008-08-01)
Voor de bestaande vergunde of gemelde lozingen gaan de voorwaarden van deze subafdeling die in strengere zin afwijken van de situatie zoals die bestond voor de definitieve vaststelling van het gemeentelijk zoneringsplan, in voege de eerste van de 29e maand na de definitieve vaststelling van het gemeentelijk zoneringsplan.
```

### flemish-vlarem-ii-1995 p-df66a17f420f743e8c0479df (context by lk-713c7116-fd45-48bb-9d26-45caa4531473, lk-878ac20b-a193-446b-bf32-7089b8d51c11)

```text
ART. 4.2.8.1.2. (vanaf 2008-08-01)
Wanneer de openbare weg niet van openbare riolering is voorzien en het bovendien niet mogelijk blijkt het afvalwater overeenkomstig de wetten en reglementen, in een naburige waterloop te lozen, is de lozing van huishoudelijk afvalwater in een kunstmatige afvoerweg voor hemelwater in toepassing van artikel 4.2.1.3 toegelaten onder dezelfde voorwaarden als deze van artikel 4.2.8.1.1.
```

### flemish-vlarem-ii-1995 p-8f3d86b3f8a916990ed963d7 (context by lk-713c7116-fd45-48bb-9d26-45caa4531473)

```text
DEEL 3 TOEPASSINGSGEBIED VAN EN OVERGANGSBEPALINGEN VOOR DE MILIEUVOORWAARDEN VOOR INGEDEELDE IN-RICHTINGEN; HET OPLEGGEN VAN BIJZONDERE VER-GUNNINGSVOORWAARDEN
HOOFDSTUK 3.1. TOEPASSINGSGEBIED
3.1.1.
3.1.1. (23/02/2017 - ...)
HOOFDSTUK 3.2. OVERGANGSBEPALINGEN
Afdeling 3.2.1. Overgangsbepalingen voor bestaande inrichtingen
3.2.1.1.
3.2.1.1. (31/03/2012 - ...)
3.2.1.2.
3.2.1.2. (23/02/2017 - ...)
Afdeling 3.2.2. Veranderingen aan bestaande inrichtingen
3.2.2.1.
3.2.2.1. (31/03/2012 - ...)
3.2.2.2.
3.2.2.2. (23/02/2017 - ...)
[Afdeling 3.2.3. Overgangsbepalingen voor bestaande opslag van gevaarlijke producten en brandbare vloeistoffen (ing. BVR 16 mei 2014, art. 60, I: 4 oktober 2014)]
3.2.3.1.
3.2.3.1. (04/10/2014 - ...)
3.2.3.2.
3.2.3.2. (04/10/2014 - ...)
```

### flemish-vlarem-ii-1995 p-e6602274ca4bd4c996879389 (cited by lk-713c7116-fd45-48bb-9d26-45caa4531473)

```text
3.2.3.3.
3.2.3.3. (05/09/2016 - ...)
3.2.3.4.
3.2.3.4. (04/10/2014 - ...)
[Afdeling 3.2.4. Overgangsbepalingen voor bestaande vaste baden, open zwemgelegenheden en zones voor waterrecreatie (ing. BVR 3 mei 2019, art. 9, I: 1 oktober 2019)]
3.2.4.1.
3.2.4.1. (01/10/2019 - ...)
3.2.4.2.
3.2.4.2. (01/10/2019 - ...)
[HOOFDSTUK 3.3. BIJZONDERE MILIEUVOORWAARDEN (verv. BVR 27 november 2015, art. 192, I: 23 februari 2017)]
3.3.0.1.
3.3.0.1. (23/02/2017 - ...)
3.3.0.2.
3.3.0.2. (03/11/2026 - ...)
3.3.0.3.
3.3.0.3. (03/11/2026 - ...)
DEEL 4 ALGEMENE MILIEUVOORWAARDEN VOOR INGEDEELDE INRICHTINGEN
HOOFDSTUK 4.1. ALGEMENE VOORSCHRIFTEN
4.1.0.1.
4.1.0.1. (... - ...)
```

### flemish-vlarem-ii-1995 p-3308133f00125722077959d6 (context by lk-713c7116-fd45-48bb-9d26-45caa4531473)

```text
Afdeling 4.1.1. Algemeen inplantingsvoorschrift voor inrichtingen van derde klasse.
4.1.1.1.
4.1.1.1. (... - ...)
Afdeling 4.1.2. Beste Beschikbare Technieken (BBT)
4.1.2.1.
4.1.2.1. (23/02/2017 - ...)
Afdeling 4.1.3. [Hygiëne en hinderbeheersing (verv. BVR7 juni 2013, art. 65, I: 20 september 2013)]
4.1.3.1.
4.1.3.1. (01/10/2019 - ...)
4.1.3.2.
4.1.3.2. (20/09/2013 - ...)
4.1.3.3.
4.1.3.3. (20/09/2013 - ...)
4.1.3.4.
4.1.3.4. (20/09/2013 - ...)
Afdeling 4.1.4. [Meet- en registratieverplichtingen]
4.1.4.1.
4.1.4.1. (23/02/2017 - ...)
4.1.4.2.
4.1.4.2. (23/02/2017 - ...)
```

### flemish-vlarem-ii-1995 p-0e9d7bc21b66e92bc2bce96d (context by lk-713c7116-fd45-48bb-9d26-45caa4531473)

```text
ART. 3.1.1. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-daba1ad11a1c421daa62aa5a (cited by lk-713c7116-fd45-48bb-9d26-45caa4531473)

```text
§ 1. De bepalingen van de delen 3, 4 en 5 van dit besluit zijn getroffen ter uitvoering van het decreet van 28 juni 1985 betreffende de milieuvergunning, titel III of titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid. Ze zijn van toepassing alle ingedeelde inrichtingen of activiteiten, vermeld in artikel 5.1.1, 8°, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid.
```

### flemish-vlarem-ii-1995 p-f5d820cbdf247c4823fea65f (context by lk-713c7116-fd45-48bb-9d26-45caa4531473)

```text
§ 2. Voor nieuwe inrichtingen gelden ze onmiddellijk. Ze gelden eveneens onmiddellijk voor:
- inrichtingen of onderdelen ervan waarvan de exploitatie niet meer vergund is en waarvoor voor het verstrijken van de vergunningstermijn geen aanvraag tot hervergunning is ingediend of melding is gebeurd,
- inrichtingen of onderdelen ervan waarvan de exploitatie na uitputting van de beroepsmiddelen definitief geweigerd werd.
```

### flemish-vlarem-ii-1995 p-1e592a5d08a38b4a0855c069 (context by lk-713c7116-fd45-48bb-9d26-45caa4531473, lk-878ac20b-a193-446b-bf32-7089b8d51c11)

```text
ART. 2.4.3.5. (vanaf 2024-10-06)
...
```

### flemish-vlarem-ii-1995 p-c26d8e280186c83daef79937 (cited by lk-713c7116-fd45-48bb-9d26-45caa4531473, lk-878ac20b-a193-446b-bf32-7089b8d51c11)

```text
ART. 4.2.1.1. (vanaf 2025-04-08)
De bepalingen van dit hoofd­stuk zijn van toe­passing op de lozing van:
- bedrijfsafvalwater, bemalingswater en koelwater als vermeld in rubriek 3.4, 3.5, 3.7 en 3.8;
- afvalwater, afkomstig van afvalwaterzuive­rings-in­stal­laties zoals bedoeld in rubriek 3.6.,
- huishoudelijk afvalwater zoals bedoeld in de ru­briek 3.2.
Zijn opgenomen in deel 6 :
- de voorwaarden voor het lozen van huishoudelijk afvalwater afkomstig van woongelegenheden, met inbegrip van de eventueel bijbehorende afvalwaterzuiveringsinstallatie;
- de voorwaarden voor het lozen van huishoudelijk afvalwater, ander dan afkomstig van woongelegenheden, waarvan het debiet maximaal 600 m3/jaar bedraagt, met inbegrip van de eventueel bijbehorende afvalwaterzuiveringsinstallatie.
```

### flemish-vlarem-ii-1995 p-345a438ed7400b87dc66780e (cited by lk-713c7116-fd45-48bb-9d26-45caa4531473, lk-878ac20b-a193-446b-bf32-7089b8d51c11)

```text
ART. 4.2.1.2. (vanaf 2025-04-08)
Het mengsel van bedrijfsaf­valwater met huis­houdelijk afvalwa­ter en/of koelwater en/of hemelwater dat niet in aanraking is geweest met verontreinigende stoffen, af­komstig van de­zelfde mi­lieutechni­sche eenheid, dat via een niet-gescheiden rio­leringsnet samen wordt geloosd en zonder dat de ver­schillende deel­stromen apart kun­nen worden ge­con­tro­leerd, wordt integraal beschouwd als be­drijfsaf­val­water. In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen in dat geval de emissie­grenswaarden bepaald worden in functie van de verhouding tussen de ver­schillende deelstromen.
Het mengsel van bemalingswater met hemelwater dat niet in aanraking is geweest met verontreinigende stoffen, dat samen wordt geloosd zonder dat de verschillende deelstromen apart kunnen worden gecontroleerd, wordt integraal beschouwd als bemalingswater. In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen in dat geval de emissiegrenswaarden bepaald worden op basis van de verhouding tussen de verschillende deelstromen. Voor een bemaling als vermeld in rubriek 53.5 van de indelingslijst, die noodzakelijk is om het gebruik of de exploitatie van constructies of terreinen die al gebouwd waren, mogelijk te maken of te houden, kan in de omgevingsvergunning of de aktename van de melding een werkwijze worden vastgesteld om bij lozing van een gemengde stroom, van bemalingswater en van hemelwater dat niet in aanraking is geweest met verontreinigende stoffen, het aandeel van beide stromen in het totale dag- en jaardebiet en de emissiegrenswaarden te bepalen.
```

### flemish-vlarem-ii-1995 p-2d72fa730f31273990bc64b4 (context by lk-713c7116-fd45-48bb-9d26-45caa4531473)

```text
ART. 4.2.6.1. (vanaf 2025-04-08)
```

### flemish-vlarem-ii-1995 p-4411380cae45dd9afbe2dacc (context by lk-713c7116-fd45-48bb-9d26-45caa4531473, lk-878ac20b-a193-446b-bf32-7089b8d51c11)

```text
§ 2. De gevalideerde milieuaudit moet door de exploitant gedurende ten minste 5 jaar bewaard worden en ter beschikking gehouden van de toezichthouder.
```

### flemish-vlarem-ii-1995 p-7731d5b223eff5621f830f7f (cited by lk-713c7116-fd45-48bb-9d26-45caa4531473, lk-878ac20b-a193-446b-bf32-7089b8d51c11)

```text
ART. 4.2.2.1. (vanaf 2017-02-23)
Het onder deze afdeling bedoelde bedrijfsafvalwater, ongeacht of het in gewone oppervlak-tewateren dan wel in de openbare riolering wordt geloosd, mag binnen de in art. 1.1.2. gegeven omschrijving, geen stoffen bevatten in concentraties hoger dan de indelingscriteria, vermeld in de kolom « indelingscriterium GS (gevaarlijke stoffen) » van artikel 3 van bijlage 2.3.1, die conform bijlage 2C als gevaarlijke stof zijn te beschouwen of die behoren tot de families en groepen van stoffen vermeld in deze bijlage 2C, noch enige andere stoffen met een gehalte dat rechtstreeks of onrechtstreeks schadelijk zou kunnen zijn voor de gezondheid van de mens, van de flora of de fauna. Hetzelfde geldt eveneens voor de lozing in oppervlaktewateren van stoffen die eutrofiring van de ontvangende wateren kunnen veroorzaken.
```

### flemish-vlarem-ii-1995 p-7342487f745b6fe9297611e4 (context by lk-713c7116-fd45-48bb-9d26-45caa4531473, lk-878ac20b-a193-446b-bf32-7089b8d51c11)

```text
ART. 4.2.4.1. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-8786652f7f162a1500019892 (cited by lk-713c7116-fd45-48bb-9d26-45caa4531473, lk-878ac20b-a193-446b-bf32-7089b8d51c11)

```text
ART. 5.3.2.4. (vanaf 2022-11-26)
```

### flemish-vlarem-ii-1995 p-b40130dc14432f85fcc2b473 (cited by lk-713c7116-fd45-48bb-9d26-45caa4531473, lk-878ac20b-a193-446b-bf32-7089b8d51c11)

```text
§ 1. In afwijking van de algemene emissiegrenswaarden vastgesteld in hoofdstuk 4.2, gelden voor de lozingen van bedrijfsafvalwaters in functie van de aard van de bedrijvigheid voor de lozingen :
1° in openbare riolering in het centrale gebied, een collectief geoptimaliseerde buitengebied of een collectief te optimaliseren buitengebied van een gemeente waarvoor een definitief gemeentelijk zoneringsplan is vastgesteld, de in bijlage 5.3.2 bepaalde emissiegrenswaarden voor lozing in openbare riolering;
2° in oppervlaktewater, respectievelijk een individueel te optimaliseren buitengebied van een gemeente waarvoor een definitief gemeentelijk zoneringsplan is vastgesteld, de in bijlage 5.3.2 bepaalde emissiegrenswaarden voor de lozing in oppervlaktewater.
Bij overschrijding van de temperatuursdrempels, vermeld in artikel 4.2.2.1.1, 4° geldt eveneens de in dat artikel vermelde mogelijkheid om bij wege van uitdrukkelijke vergunning een afwijking toe te staan.
```

### flemish-vlarem-ii-1995 p-769507f84b034630248afc91 (cited by lk-713c7116-fd45-48bb-9d26-45caa4531473, lk-878ac20b-a193-446b-bf32-7089b8d51c11)

```text
§ 2. Indien dit nodig is om de voor het ontvangende oppervlak­tewater geldende kwaliteitsnormen te kun­nen bereiken, wor­den overeenkomstig het bepaalde in arti­kel 3.3.0.1. in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit emissiegrens­waarden opgelegd die stren­ger zijn dan de algemene of sectorale voorwaarden. Voor de parameters die in de sectorale voorwaarden met de nota v.g.t.g. zijn aange­duid wor­den in de vergunning emissiegrens­waarden opgelegd.
```

### flemish-vlarem-ii-1995 p-3b7febc7834c3e5e2f2a09cc (cited by lk-713c7116-fd45-48bb-9d26-45caa4531473, lk-878ac20b-a193-446b-bf32-7089b8d51c11)

```text
§ 3. De vergunningverlenende overheid kan op basis van vergaande waterbesparende maatregelen in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit voor bepaalde parameters hogere emissiegrenswaarden toestaan dan de emissiegrenswaarden, vermeld in paragraaf 1, zo nodig in combinatie met emissiegrenswaarden uitgedrukt in de vorm van vrachten, als aan al de volgende voorwaarden is voldaan :
1° het betreffen parameters die aanleiding geven tot concentratieverhoging;
2° de exploitant stelt lozingsvoorwaarden voor, rekening houdend met het overeenstemmende debiet (waterbesparing);
3° de exploitant toont aan dat :
a) de BBT inzake preventie en waterzuivering wordt toegepast om de lozing van de parameters in kwestie te beperken;
b) technieken worden toegepast die op een intensieve wijze het waterverbruik beperken;
c) de milieukwaliteitsdoelstellingen van het ontvangende oppervlaktewater daardoor niet in het gedrang komen door de toepassing van de hogere emissiegrenswaarden;
d) er geen acute toxiciteit wordt veroorzaakt in het oppervlaktewater door de toepassing van hogere emissiegrenswaarden;
4° de exploitant maakt een waterbalans op.
```

### flemish-vlarem-ii-1995 p-de7c264f1883a93a698b69e6 (context by lk-713c7116-fd45-48bb-9d26-45caa4531473, lk-878ac20b-a193-446b-bf32-7089b8d51c11)

```text
§ 4. In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kan het voorwerp van de vergunning worden beperkt door oplegging van de maximum hoeveelheid afvalwater die per uur, per dag, per maand en/of per jaar mag worden geloosd.
```

### flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03 p-1ecd083a4a2928bc193ca3b2 (context by lk-713c7116-fd45-48bb-9d26-45caa4531473, lk-878ac20b-a193-446b-bf32-7089b8d51c11, lk-d3f9e0a5-bf0e-40eb-b1ae-f969b8d51c10)

```text
| b) | fysisch-chemische behandeling | | | | | | 1 | G,M,O,T,X | A | M1 | B,S
| c) | mengen of vermengen voorafgaand aan een van de behandelingen, vermeld in rubriek 2.4.1 en 2.4.2
| d) | herverpakking, voorafgaand aan een van de behandelingen, vermeld in rubriek 2.4.1 en 2.4.2 | | | | | | 1 | G,M,O,T,X | A | M1 | B,S
| e) | terugwinning/regeneratie van oplosmiddelen | | | | | | 1 | G,M,O,T,X | A | M1 | B,S
| f) | recycling/terugwinning van andere anorganische materialen dan metalen of metaalverbindingen | | | | | | 1 | G,M,O,T,X | A | M1 | B,S
| g) | regeneratie van zuren of basen | | | | | | 1 | G,M,O,T,X | A | M1 | B,S
| h) | terugwinning van bestanddelen die worden gebruikt om vervuiling tegen te gaan | | | | | | 1 | G,M,O,T,X | A | M1 | B,S
| i) | terugwinning van bestanddelen uit katalysatoren | | | | | | 1 | G,M,O,T,X | A | M1 | B,S
| j) | herraffinage van olie en ander hergebruik van olie | | | | | | 1 | G,M,O,T,X | A | M1 | B,S
| k) | opslag in waterbekkens | | | | | | 1 | G,M,O,T,X | A | M1 | B,S
2.4.2. | de verwijdering of nuttige toepassing van afvalstoffen in afvalverbrandings- of afvalmeeverbrandingsinstallaties voor:
| a) | niet-gevaarlijke afvalstoffen met een capaciteit van meer dan 3 ton per uur | | | | | | 1 | E,G,O,M,T,X | A | M1 | A,S
| b) | gevaarlijke afvalstoffen met een capaciteit van meer dan 10 ton per dag | | | | | | 1 | E,G,O,M,T,X | A | M1 | B,S
2.4.3. | a) | de verwijdering van niet-gevaarlijke afvalstoffen met een capaciteit van meer dan 50 ton per dag door middel van een of meer van de volgende activiteiten, met uitzondering van de activiteiten, vermeld in rubriek 3.6.4:
| | 1° | | | biologische behandeling, , zoals anaerobe vergisting of covergisting | | | 1 | G,M,O,T,X | A | M1 | A,S
| | 2° | | | fysisch-chemische behandeling | | | 1 | G,M,O,T,X | A | M1 | A,S
| | 3° | | | voorbehandeling van afval voor verbranding of meeverbranding | | | 1 | G,M,O,T,X | A | M1 | A,S
| | 4° | | | behandeling van slakken en as | | | 1 | G,M,O,T,X | A | M1 | A,S
| | 5° | | | behandeling in shredders van metaalafval, met inbegrip van afgedankte elektrische en elektronische apparatuur en voertuigwrakken en de onderdelen daarvan | | | 1 | G,M,O,T,X | A | M1 | A,S
| b) | nuttige toepassing, of een combinatie van nuttige toepassing en verwijdering, van niet-gevaarlijke afvalstoffen met een capaciteit van meer dan 75 ton per dag, door middel van een of meer van de volgende activiteiten, met uitzondering van de activiteiten, vermeld in rubriek 3.6.4: (Als de behandeling van het afval beperkt blijft tot anaerobe vergisting, bedraagt de capaciteitsdrempelwaarde voor die activiteit 100 ton per dag.)
```

### flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03 p-5a21df2a304171c44103cddb (cited by lk-713c7116-fd45-48bb-9d26-45caa4531473, lk-878ac20b-a193-446b-bf32-7089b8d51c11, lk-d3f9e0a5-bf0e-40eb-b1ae-f969b8d51c10)

```text
| | 1° | | | | | biologische behandeling, , zoals anaerobe vergisting of covergisting | 1 | G,M,O,T,X | A | M1 | A,S
| | 2° | | | | | voorbehandeling van afval voor verbranding of meeverbranding | 1 | G,M,O,T,X | A | M1 | A,S
| | 3° | | | | | behandeling van slakken en as | 1 | G,M,O,T,X | A | M1 | B,S
| | 4° | | | | | behandeling in shredders van metaalafval, met inbegrip van afgedankte elektrische en elektronische apparatuur en voertuigwrakken en de onderdelen daarvan | 1 | G,M,O,T,X | A | M1 | B,S
2.4.4. | a) stortplaatsen die meer dan 10 ton per dag ontvangen met uitzondering van stortplaatsen voor inerte afvalstoffen | | | | | | | 1 | G,O,T,X | A | M1 | B,S
2.4.4. | b) stortplaatsen die een totale capaciteit van meer dan 25.000 ton hebben, met uitzondering van stortplaatsen voor inerte afvalstoffen | | | | | | | 1 | G,O,T,X | A | M1 | B,S
2.4.5. | tijdelijke opslag van gevaarlijke afvalstoffen die niet onder rubriek 2.4.4 vallen, in afwachting van de behandelingen, vermeld in rubriek 2.4.1, 2.4.2, 2.4.4 en 2.4.6, met een totale capaciteit van meer dan 50 ton, met uitsluiting van tijdelijke opslag op de plaats van de productie die aan de inzameling voorafgaat | | | | | | | 1 | G,O,T,X | A | M1 | B,S
2.4.6. | ondergrondse opslag van gevaarlijke afvalstoffen met een totale capaciteit van meer dan 50 ton | | | | | | | 1 | N,O,W,T,X | A | M1 | B,S
2.4.7. | de destructie of verwerking van kadavers of dierlijk afval met een verwerkingscapaciteit van meer dan 10 ton per dag | | | | | | | 1 | G,O,W,T,X | A | M1 | A,S
3. | Lozen van afvalwater en koelwater, op een andere wijze dan de wijze, vermeld in rubriek 52 en 54
3. | Opmerkingen:
3. | 1. | Als de lozing niet kan worden ingedeeld volgens de debietsafhankelijke criteria, kunnen de volgende omrekeningseenheden worden toegepast om de klasse te bepalen : - indelingscriterium x 10 = m3/dag - indelingscriterium x 200 = m3/maand - indelingscriterium x 2000 = m3/jaar
3. | 2. | De hierna vermelde inrichtingen zijn niet ingedeeld:
3. | 2. | a) | | het lozen van huishoudelijk afvalwater, met inbegrip van de eventueel bijbehorende afvalwaterzuiveringsinstallatie, voor zover dat afvalwater afkomstig is van woongelegenheden
3. | 2. | b) | | het lozen van ander huishoudelijk afvalwater dan huishoudelijk afvalwater dat afkomstig is van woongelegenheden, met inbegrip van de eventueel bijbehorende afvalwaterzuiveringsinstallatie, voor zover die niet meer bedraagt dan 600 m³/jaar
3. | 2. | c) | | het beheren van inrichtingsmaatregelen in een onbevaarbare waterloop of een kunstmatige afvoerweg voor hemelwater die tot doel hebben het zelfzuiverende vermogen van de waterloop te verbeteren
3. | 2. | d) | | het afscheiden van grove bestanddelen uit het waterige medium door middel van een zeef of een rooster
3. | 2. | e) | | het scheiden van bestanddelen die aanwezig zijn in het waterige medium, op basis van het verschil in dichtheid tussen de aanwezige vervuilde bestanddelen en het waterige medium (bijvoorbeeld KWS-afscheider, vetvanger), uitgezonderd centrifuges
3. | 2. | f) | | een septische put die hoort bij de lozing van huishoudelijk afvalwater
3. | 2. | g) | | het lozen van poriënwater in de waterloop vanwaaruit de te ontwateren specie afkomstig is, bij de tijdelijke oeverdeponie van bagger- of ruimingsspecie die wordt uitgevoerd conform de bepalingen van titel III, hoofdstuk XIII, van het VLAREBO-besluit van 14 december 2007, op voorwaarde dat dat poriënwater niet aangerijkt is met polluenten.
```

### flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03 p-feb5ff32856e85da5a15671c (cited by lk-713c7116-fd45-48bb-9d26-45caa4531473, lk-878ac20b-a193-446b-bf32-7089b8d51c11, lk-d3f9e0a5-bf0e-40eb-b1ae-f969b8d51c10)

```text
3. | | h) | | de lozing van bemalingswater dat uitgezonderd is in rubriek 53;
3. | | i) | | het lozen van de spui van het mechanisch regenereren van de grondwaterwinningen voor thermische energieopslag;
3. | | j) | | het lozen van waswater, afkomstig van de reiniging van wanden van tunnels, op voorwaarde dat de gebruikte detergenten volledig biologisch afbreekbaar zijn conform verordening 648/2004 van het Europees Parlement en de Raad van 31 maart 2004 betreffende de detergentia.
3. | 3. | Voor de toepassing van deze rubriek wordt:
3. | 3. | a) | | onder “het gemeentelijk zoneringsplan” verstaan, het zoneringsplan, vermeld in artikel 1, 6°, van het besluit van de Vlaamse Regering van 10 maart 2006 houdende de vaststelling van de regels voor de scheiding tussen de gemeentelijke en bovengemeentelijke saneringsverplichting en de vaststelling van de zoneringsplannen
3. | 3. | b) | | voor de definitie van het begrip “inwonersequivalent” verwezen naar artikel 1.1.2 van dit besluit onder de subtitel “Stedelijk afvalwater”.
3.1. | […]
3.2. | het, zonder behandeling in een afvalwaterzuiveringsinstallatie, lozen van ander huishoudelijk afvalwater dan huishoudelijk afvalwater dat afkomstig is van woongelegenheden, met een debiet van meer dan 600 m³/jaar:
3.2. | 1° | […]
3.2. | 2° | als het lozingspunt is gelegen in een gemeente waarvoor het gemeentelijke zoneringsplan definitief is vastgesteld:
3.2. | 2° | a) | | het lozingspunt ligt in een centraal gebied of een collectief geoptimaliseerd en individueel te optimaliseren buitengebied of buiten het zoneringsplan | | | | 3
3.2. | 2° | b) | | het lozingspunt ligt in een collectief te optimaliseren buitengebied | | | | 2 | T
3.3. | […]
3.4. | het, zonder behandeling in een afvalwaterzuiveringsinstallatie, lozen van bedrijfsafvalwater dat al of niet een of meer van de gevaarlijke stoffen, vermeld in bijlage 2C, bevat in concentraties die hoger zijn dan de indelingscriteria, vermeld in de kolom “indelingscriterium GS (gevaarlijke stoffen)” van artikel 3 van bijlage 2.3.1 van dit besluit, met een debiet: Opmerking: Als het indelingscriterium GS voor een lozingsparameter lager ligt dan de rapportagegrens, vermeld in artikel 4 van bijlage 4.2.5.2 van dit besluit, wordt voor deze parameter de rapportagegrens gehanteerd.
3.4. | 1° | tot en met 2 m3/h:
3.4. | | a) | | als het bedrijfsafvalwater geen hogere concentratie van gevaarlijke stoffen dan de voormelde concentraties bevat | | | | 3
3.4. | | b) | | als het bedrijfsafvalwater een of meer gevaarlijke stoffen in een hogere concentratie dan de voormelde concentraties bevat | | | | 2 | M,T
3.4. | 2° | van meer dan 2 m³/h tot en met 100 m3/h | | | | | | 2 | M,T
3.4. | 3° | van meer dan 100 m3/h | | | | | | 1 | M | A | M2
3.5. | het lozen van koelwater, met een debiet: Opmerking: Als het indelingscriterium GS voor een lozingsparameter lager ligt dan de rapportagegrens, vermeld in artikel 4 van bijlage 4.2.5.2 van dit besluit, wordt voor deze parameter de rapportagegrens gehanteerd.
```

### flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03 p-7cc766fe0a4334822966952c (cited by lk-713c7116-fd45-48bb-9d26-45caa4531473, lk-878ac20b-a193-446b-bf32-7089b8d51c11)

```text
3.5. | 1° | tot en met 2 m3/h | | | | | | 3
3.5. | 2° | van meer dan 2 m3/h tot en met 100 m3/h | | | | | | 2 | M,T
3.5. | 3° | van meer dan 100 m3/h | | | | | | 1 | M,T | B | M2
3.6. | afvalwaterzuiveringsinstallaties, met inbegrip van het lozen van het effluentwater en het ontwateren van de bijbehorende slibproductie:
3.6. | 1. | voor de behandeling van ander huishoudelijk afvalwater dan huishoudelijk afvalwater dat afkomstig is van woongelegenheden, met een debiet van meer dan 600 m³/jaar | | | | | | 3
3.6. | 2. | […]
3.6. | 3. | voor de behandeling van bedrijfsafvalwater dat al of niet een of meer van de gevaarlijke stoffen, vermeld in bijlage 2C, bevat in hogere concentraties dan de indelingscriteria, vermeld in de kolom “indelingscriterium GS (gevaarlijke stoffen)” van artikel 3 van bijlage 2.3.1 van dit besluit, met uitzondering van de inrichtingen die in rubriek 3.6.5 ingedeeld zijn, met een effluent: Opmerking: Als het indelingscriterium GS voor een lozingsparameter lager ligt dan de rapportagegrens, vermeld in artikel 4 van bijlage 4.2.5.2 bij dit besluit, wordt voor deze parameter de rapportagegrens gehanteerd.
3.6. | 3. | 1° | | tot en met 5 m3/h:
3.6. | 3. | a) | | als het effluentwater geen hogere concentratie van gevaarlijke stoffen dan de voormelde concentraties bevat | | | | 3
3.6. | 3. | b) | | als het effluentwater een of meer gevaarlijke stoffen in een hogere concentratie dan de voormelde concentraties bevat | | | | 2 | M,T
3.6. | 3. | 2° | | van meer dan 5 m3/h tot en met 50 m3/h | | | | 2 | M,T | | | A
3.6. | 3. | 3° | | van meer dan 50 m3/h | | | | 1 | M | A | M2 | B
3.6. | 4. | voor de behandeling van afvalwater, aangevoerd via openbare riolen of collectoren met een zuiveringscapaciteit:
3.6. | 4. | 1° | | […]
3.6. | 4. | 2° | | van meer dan 20 tot 500 inwonerequivalenten | | | | 2 | M,T
3.6. | 4. | 3° | | met een capaciteit van 500 tot 100.000 inwonerequivalenten | | | | 1 | M | A | M2 | O
3.6. | 4. | 4° | | met een capaciteit van 100.000 inwonerequivalenten of meer | | | | 1 | M | A | M1 | A
3.6. | 5. | voor de behandeling van kwikhoudend afvalwater, afkomstig van tandartspraktijken (amalgaamafscheiders) | | | | | | 3
3.6. | 6. | [...]
| 7. | een zelfstandige geëxploiteerde behandeling, met uitzondering van de behandelingen inzake stedelijk afvalwater, van afvalwater ten dienste van een of meer activiteiten, aangeduid met een “X” in de vierde kolom van deze lijst | | | | | | 1 | M,X | A | M1 | A,S
```

### flemish-vlarem-ii-1995 p-98e485dc9a4e8e263c9b4f4a (cited by lk-713c7116-fd45-48bb-9d26-45caa4531473, lk-878ac20b-a193-446b-bf32-7089b8d51c11)

```text
§2. Het volume en de kwaliteit van het geloosde bemalingswater worden gecontroleerd met een meetmethode conform afdeling 5.53.3 en onderafdeling 5.53.6.1 en 5.53.6.1/1.
```

### flemish-vlarem-ii-1995 p-2d3453c245856b65012f9482 (cited by lk-713c7116-fd45-48bb-9d26-45caa4531473, lk-878ac20b-a193-446b-bf32-7089b8d51c11)

```text
§3. Voor het lozen van bemalingswater gelden de volgende lozingsvoorwaarden:
1° onverminderd de emissiegrenswaarden die in dit besluit zijn vastgesteld, wordt de lozing van de gevaarlijke stoffen die zijn opgenomen in bijlage 2C, die bij dit besluit is gevoegd, zo veel mogelijk voorkomen door de beste beschikbare technieken toe te passen;
2° voor andere lozingen dan de lozingen, vermeld in punt 3°, gelden de volgende voorwaarden om bemalingswater rechtstreeks of onrechtstreeks in de gewone oppervlaktewateren te lozen, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit:
a) de pH van het geloosde bemalingswater bedraagt niet meer dan 9 of niet minder dan 6,5. Voor de bepaling van de grenswaarden van de pH kan de natuurlijke pH van het grondwater, vermeld in artikel 2 van bijlage 2.4.1, die bij dit besluit is gevoegd, aangenomen worden als die pH meer dan 9 of minder dan 6,5 bedraagt;
b) het biochemische zuurstofverbruik in vijf dagen bij 20 °C in het geloosde bemalingswater bedraagt niet meer dan 25 milligram zuurstofverbruik per liter;
c) in het geloosde bemalingswater worden de volgende gehalten niet overschreden:
1) 0,5 milliliter per liter voor de bezinkbare stoffen (tijdens een statische bezinking van twee uur);
2) 60 milligram per liter voor de zwevende stoffen;
3) 5 milligram per liter voor de perchloorethyleenextraheerbare apolaire stoffen;
4) 3 milligram per liter voor de som van anionische, niet-ionogene en kationische oppervlakteactieve stoffen;
3° om bemalingswater te lozen in een openbare riolering die is aangesloten op een rioolwaterzuiveringsinstallatie, gelden de volgende voorwaarden, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit:
a) de pH van het geloosde bemalingswater ligt tussen 6 en 9,5;
b) in het geloosde bemalingswater worden de volgende gehaltes niet overschreden:
1) 1 g/l zwevende stoffen;
2) 0,5 g/l stoffen, extraheerbaar met petroleumether;
c) het geloosde bemalingswater bevat zonder uitdrukkelijke vergunning geen stoffen die aan een van de volgende voorwaarden voldoen:
1) ze betekenen een gevaar voor het onderhoudspersoneel van de riolering en de zuiveringsinstallaties;
2) ze kunnen de leidingen beschadigen of verstoppen;
3) ze vormen een beletsel voor de goede werking van de pomp- en zuiveringsinstallaties;
4) ze kunnen een verontreiniging van het ontvangende oppervlaktewater veroorzaken of ze kunnen het ontvangende oppervlaktewater waarin het water van de openbare riool wordt geloosd, verontreinigen;
```

### flemish-vlarem-ii-1995 p-ec7d9c56113851331edd2d20 (cited by lk-713c7116-fd45-48bb-9d26-45caa4531473, lk-878ac20b-a193-446b-bf32-7089b8d51c11)

```text
d) om het lozen van bemalingswater op een rioolwaterzuiveringsinstallatie te beoordelen, gelden de criteria, vermeld in artikel 2 en 3 van het besluit van de Vlaamse Regering van 21 februari 2014 houdende vaststelling van de regels inzake het lozen van bedrijfsafvalwater op een openbare rioolwaterzuiveringsinstallatie;
e) volumes groter dan 10 m³ per uur mogen alleen geloosd worden in een openbare riolering die is aangesloten op een rioolwaterzuiveringsinstallatie, na de uitdrukkelijke toelating van de exploitant van die installatie;
4° gevaarlijke stoffen als vermeld in bijlage 2C, die bij dit besluit is gevoegd, worden alleen geloosd als in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit emissiegrenswaarden zijn vastgesteld conform artikel 2.3.6.1 van dit besluit, of als de concentratie lager is dan het indelingscriterium, vermeld in de kolom «indelingscriterium GS (gevaarlijke stoffen)» van artikel 3 van bijlage 2.3.1, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995 p-b9a42b4b6ac6d8f803830a7d (context by lk-878ac20b-a193-446b-bf32-7089b8d51c11)

```text
ART. 3.2.2.1. (vanaf 2012-03-31)
Met behoud van de afwijkende regeling inzake toepassing van de inplantingsregels, vermeld in artikel 3.2.1.1 en 3.2.2.2, gelden de overgangsbepalingen voor bestaande inrichtingen, vermeld in afdeling 3.2.1, niet voor onderdelen van een inrichting die na 1 januari 1993 bij een bestaande inrichting werden of worden gevoegd, ongeacht de grootte ervan.
```

### flemish-vlarem-ii-1995 p-1313a067a5d2c7e6b91dfc78 (cited by lk-878ac20b-a193-446b-bf32-7089b8d51c11)

```text
ART. 4.2.2.1.1. (vanaf 2012-03-31)
De algemene voorwaarden voor het lozen in de gewone oppervlaktewateren en/of voor lozingen gelegen in het individueel te optimaliseren buitengebied van bedrijfsafvalwater dat geen gevaarlijke stoffen bevat, luiden als volgt :
1° het te lozen bedrijfsafvalwater dat in zoda­nige hoe­veelheid pathogene kiemen bevat dat het ontvan­gende water er gevaar­lijk door kan worden besmet, moet ont­smet worden;
2° de pH van het geloosde bedrijfsafvalwa­ter mag niet meer dan 9 of niet minder dan 6,5 bedragen; indien het geloosde bedijf­safvalwater afkomstig is van het gebruik van een gewoon opper­vlaktewater en/of van grondwa­ter, kan voor de bepa­ling van de grens­waarden van de pH de natuur­lijke pH van het bedoel­de opper­vlak­tewa­ter en/of grondwa­ter aange­nomen worden indien die pH meer dan 9 of minder dan 6,5 bedraagt;
3° het biochemische zuurstofverbruik in vijf dagen bij 20°C in het geloosde bedijfsafval­wa­ter mag niet meer bedragen dan 25 mil­ligram zuurstofverbruik per liter;
4° de temperatuur van het geloosde bedrijfs­af­valwa­ter mag 30°C niet over­schrij­den; mits uitdrukkelijk in de vergunning opge­nomen, is bij een buitentempe­ratuur van 25°C of meer of bij een koelwaterinname met een temperatuur van 20°C of meer evenwel een over­schrijding tot 35°C toege­staan, in zoverre hier­door de temperatuur, vermeld in de milieukwaliteits­normen voor het ontvangende oppervlaktewa­ter niet wordt over­schreden;
5° in het geloosde bedijfsafvalwater mogen de vol­gende gehal­ten niet over­schre­den worden:
a) 0,5 milliliter per liter voor de bezink­bare stof­fen (tij­dens een stati­sche bezin­king van twee uur);
b) 60 milligram per liter voor de zweven­de stof­fen;
c) 5 milligram per liter voor de perchloorethyleenextraheerbare apolaire stoffen
d) 3 milligram per liter voor de som van anionische, niet-ionogene en kationische oppervlakteactieve stoffen
6° indien het geloosde bedrijfsafvalwater af­komstig is van het gebruik van een gewoon opper­vlaktewater en/of van grondwater kun­nen de waarden vastgelegd in sub 3° en sub 5° van dit ar­tikel vermeer­derd wor­den met het gehalte in het opgeno­men water;
7° een representatief monster van het ge­loosde be­drijfs­afval­water mag geen oliën, vetten of andere drijvende stoffen be­vatten in zulke hoeveelheden dat een drijven­de laag op ondub­bel­zinnige wijze kan vastgesteld wor­den; in geval van twij­fel, kan dit vast­ge­steld worden door het monster over te gieten in een scheit­rechter en door vervolgens na te gaan of twee fasen gescheiden kunnen wor­den.
```

### flemish-vlarem-ii-1995 p-2eb61809fb5745631e5d644d (context by lk-878ac20b-a193-446b-bf32-7089b8d51c11)

```text
ART. 4.2.2.2.1. (vanaf 2012-03-31)
...
```

### flemish-vlarem-ii-1995 p-bac9655d73b7a06f5f25f927 (context by lk-878ac20b-a193-446b-bf32-7089b8d51c11)

```text
§ 5. Onverminderd andere wettelijke bepalingen, bijzondere milieuvoorwaarden in de omgevingsvergunning uit dit reglement of milieuvergunningsvoorwaarden, moet voor de afvoer van hemelwater de voorkeur gegeven worden aan de afvoerwijzen zoals hierna in afnemende graad van prioriteit vermeld :
1° opvang voor hergebruik;
2° infiltratie op eigen terrein;
3° buffering met vertraagd lozen in een oppervlaktewater of een kunstmatige afvoerweg voor hemelwater;
4° lozing in de regenwaterafvoerleiding (RWA) in de straat.
Slechts wanneer de beste beschikbare technieken geen van de voornoemde afvoerwijzen toelaten, mag het hemelwater overeenkomstig de wettelijke bepalingen worden geloosd in de openbare riolering.
```

### flemish-vlarem-ii-1995 p-9f7cbb6acb8603031a222b6b (cited by lk-878ac20b-a193-446b-bf32-7089b8d51c11)

```text
§ 6. Voor de lozingen van afvalwater die niet zijn opgenomen in een van de op de zoneringsplannen aangeduide zuiveringszones, gelden - tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit - de lozingsvoorwaarden die in deel 4 en 5 van dit besluit zijn vastgesteld voor lozingen gelegen in het individueel te optimaliseren buitengebied.
```

### flemish-vlarem-ii-1995 p-e0a268e1fb586c12b5a395f2 (context by lk-878ac20b-a193-446b-bf32-7089b8d51c11)

```text
ART 4.2.3bis.1. (vanaf 2019-10-01)
Deze afdeling is van toepassing op koolwaterstofafscheiders die als voorwaarde zijn opgelegd in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
```

### flemish-vlarem-ii-1995 p-1e0f6f9db646da6b40ef1695 (context by lk-878ac20b-a193-446b-bf32-7089b8d51c11)

```text
§ 7. In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kan een afwijking worden toegestaan van artikel 5.2.1.2, § 1, voor het toezicht van de exploitant of zijn bevoegde afgevaardigde op de afvoer van afvalstoffen buiten de reguliere openingsuren van het park. De exploitant maakt in dat geval de volgende richtlijnen over aan de inzamelaars, makelaars of handelaars die verantwoordelijk zijn voor de afvoer:
1° de richtlijnen over het beperken van lawaaihinder bij de manipulatie van de containers;
2° de richtlijnen over het ontoegankelijk maken van het recyclagepark voor particulieren op het moment dat de inzamelaars, makelaars of handelaars aanwezig zijn op het terrein.
```

### flemish-vlarem-ii-1995 p-8a3063657d44c3313626995d (context by lk-878ac20b-a193-446b-bf32-7089b8d51c11)

```text
ART 4.2.9.1. (vanaf 2025-04-08)
```

### flemish-vlarem-ii-1995 p-9594fc4aefe84d6c98cbbaec (cited by lk-878ac20b-a193-446b-bf32-7089b8d51c11)

```text
§1. De bepalingen van dit artikel zijn van toepassing op het lozen van bemalingswater dat conform de stappen van de bemalingscascade, vermeld in artikel 5.53.6.1.3, artikel 5.53.6.1/1.3 en artikel 5.53.6.5.2, geloosd mag worden.
De bepalingen van dit artikel zijn van toepassing op het lozen van bemalingswater als vermeld in rubriek 3.8 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-f5f2a076f03a6212de1d3216 (context by lk-878ac20b-a193-446b-bf32-7089b8d51c11)

```text
§4. Voor bestaande lozingen van bemalingswater gelden nieuwe of geactualiseerde toetsingswaarden als vermeld in paragraaf 3, 4°, binnen een termijn van achttien maanden. Die termijn begint te lopen vanaf de datum van de publicatie van het besluit van de nieuwe of geactualiseerde toetsingswaarden.
In deze paragraaf wordt verstaan onder bestaande lozingen van bemalingswater: de lozingen van bemalingswater die zijn vergund, waarvan akte genomen is, waarvoor een melding is gedaan, of waarvoor een aanvraag van een omgevingsvergunning voor de exploitatie van een ingedeelde inrichting of activiteit is ingediend voor de datum van de publicatie van het besluit van de nieuwe of geactualiseerde toetsingswaarden.
In afwachting gelden de toetsingswaarden, vermeld in paragraaf 3, 4°, als richtwaarde.
```

### flemish-vlarem-ii-1995 p-09787f3f20b4f9d28d51b5c5 (context by lk-878ac20b-a193-446b-bf32-7089b8d51c11)

```text
§4. Onverminderd andere wettelijke bepalingen, milieuvoorwaarden uit dit reglement of bijzondere milieuvoorwaarden, moet voor de afvoer van hemelwater de voorkeur gegeven worden aan de afvoerwijzen zoals hierna in afnemende graad van prioriteit vermeld :
1° opvang voor hergebruik;
2° infiltratie op eigen terrein;
3° buffering met vertraagd lozen in een oppervlaktewater of een kunstmatige afvoerweg voor hemelwater;
4° lozing in de regenwaterafvoerleiding (RWA) in de straat.
Slechts wanneer de beste beschikbare technieken geen van de voornoemde afvoerwijzen toelaten, mag het hemelwater overeenkomstig de wettelijke bepalingen worden geloosd in de openbare riolering.
```

### flemish-vlarem-ii-1995 p-070110455d009df6ac93da7e (cited by lk-878ac20b-a193-446b-bf32-7089b8d51c11, lk-b92de4f0-b63c-48fc-906e-f722a023b1d5, lk-d50504ea-2ba6-4851-b9d4-a1cf0fd2c994)

```text
§5. Bemalingswater mag pas geloosd worden als dat conform de stappen van de bemalingscascade, vermeld in artikel 5.53.6.1.3, 5.53.6.1/1.3 en 5.53.6.5.2, is toegelaten.
Het te lozen bemalingswater dat voor de lozing niet ingedeeld is, voldoet aan de volgende voorwaarden:
1° de pH van het geloosde bemalingswater bedraagt niet meer dan 9 of niet minder dan 6,5. Voor de bepaling van de grenswaarden van de pH kan de natuurlijke pH van het grondwater, vermeld in artikel 2 van bijlage 2.4.1, die bij dit besluit is gevoegd, aangenomen worden als die pH meer dan 9 of minder dan 6,5 bedraagt;
2° het biochemische zuurstofverbruik in vijf dagen bij 20 °C in het geloosde bemalingswater bedraagt niet meer dan 25 milligram zuurstofverbruik per liter;
3° in het geloosde bemalingswater wordt 60 milligram per liter voor de zwevende stoffen niet overschreden.
Volumes groter dan 10 m³ per uur worden alleen geloosd in een openbare riolering die is aangesloten op een rioolwaterzuiveringsinstallatie, na de uitdrukkelijke toelating van de exploitant van die installatie.
```

### flemish-vlarem-ii-1995 p-a4f719620cb1b8ebb3676a11 (cited by lk-878ac20b-a193-446b-bf32-7089b8d51c11, lk-b92de4f0-b63c-48fc-906e-f722a023b1d5, lk-d50504ea-2ba6-4851-b9d4-a1cf0fd2c994)

```text
ART. 6.9.1.1. (vanaf 2024-10-06)
Grondwaterwinningen en boringen worden aangelegd, gewijzigd, verbouwd en geëxploiteerd volgens de regels van goed vakmanschap, die opgenomen zijn in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vermeld in bijlage 5.53.1, die bij dit besluit is gevoegd. Het uitvoeren van een boring, aanleggen of wijzigen van de putconstructie van een grondwaterwinning of de constructie in een boorgat, en buiten dienst stellen van een grondwaterwinning of boring mag vanaf 1 januari 2015 alleen gebeuren door een boorbedrijf, erkend volgens het VLAREL, voor de desbetreffende discipline, vermeld in artikel 6, 7°, a) van het voormelde besluit, als die activiteit niet uitgesloten is van het toepassingsgebied van een boorbedrijf, vermeld in artikel 6, 7°, a), van het voormelde besluit.
De toezichthouder wordt minimaal twee dagen vóór de start van de werkzaamheden op de hoogte gebracht dat boringen in het kader van de aanleg van de grondwaterwinningen, vermeld in het eerste lid, worden uitgevoerd.
De bepalingen van het tweede lid zijn van toepassing vanaf 1 juli 2025 voor grondwaterwinningen voor handpompen.
```

### flemish-vlarem-ii-1995 p-05b9c306ade37ffa09c11006 (cited by lk-878ac20b-a193-446b-bf32-7089b8d51c11)

```text
§ 1. De algemene voorwaarden voor het lozen van koelwater in de gewone oppervlaktewateren en in de kunstmatige afvoerwegen voor hemelwater en voor het lozen van koelwater, ingedeeld in klasse 3, in de openbare riolering en de collectoren, luiden als volgt:
1° het te lozen koelwater dat in zodanige hoeveelheid pathogene kiemen bevat dat het ontvangende water er gevaarlijk door kan worden besmet moet ontsmet worden;
2° de pH van het geloosde koelwater mag niet meer dan 8,5 of niet minder dan 6,5 bedragen; indien het geloosde koelwater afkomstig is van het gebruik van een oppervlaktewater en/of van grondwater kan voor de bepaling van de emissiegrenswaarde van de pH, de natuurlijke pH van het bedoelde oppervlaktewater en/of grondwater aangenomen worden indien die pH meer dan 8,5 of minder dan 6,5 bedraagt;
3° het gehalte aan opgeloste zuurstof van het geloosde koelwater moet tenminste 4 milligram per liter bedragen; indien het geloosde koelwater afkomstig is van het gebruik van een gewoon oppervlaktewater waarvan het gehalte aan opgeloste zuurstof minder dan 4 mg/l bedraagt, moet het gehalte aan opgeloste zuurstof van het geloosde koelwater minstens gelijk zijn aan dat van het ontvangende oppervlaktewater stroomopwaarts van de waterwinning;
4° de temperatuur van het geloosde koelwater mag 30°C niet overschrijden; mits uitdrukkelijk in de vergunning opgenomen is bij een buitentemperatuur van 25°C of meer of bij een koelwaterinname met een temperatuur van 20°C of meer evenwel een overschrijding tot 35°C toegestaan, in zoverre hierdoor de temperatuur, vermeld in de milieukwaliteitsnormen voor het ontvangende oppervlaktewater niet wordt overschreden;
5° het geloosde koelwater mag zonder uitdrukkelijke vergunning, te verlenen overeenkomstig het bepaalde in de art. 2.3.6.1. en 2.3.6.2., geen stoffen bevatten die behoren tot de families en groepen van stoffen vermeld in de bijlage 2C, noch alle andere stoffen met een gehalte dat rechtstreeks of onrechtstreeks schadelijk zou kunnen zijn voor de gezondheid van de mens, voor de flora en de fauna; dit geldt eveneens voor de stoffen die eutrofiëring van de ontvan-gende wateren kunnen veroorzaken;
6° het verschil in het chemisch zuurstofverbruik van het geloosde koelwater en het opgenomen gewoon oppervlak-tewater en/of grondwater mag 30 milligram zuurstofverbruik per liter niet overschrijden.
```

### flemish-vlarem-ii-1995 p-60390f0c9b0b84ab403e9029 (context by lk-878ac20b-a193-446b-bf32-7089b8d51c11)

```text
§ 2. Het koelwater dient bij voorkeur in een gesloten circuit te worden aangewend.
```

### flemish-vlarem-ii-1995 p-a2fad665bb2bae1c33e1731e (cited by lk-878ac20b-a193-446b-bf32-7089b8d51c11)

```text
§ 5. In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen voor parameters, waarvoor voor het ontvan­gende oppervlaktewater mi­lieukwali­teitsnormen van kracht zijn, maar geen emis­sie­grenswaarde is bepaald in de algemene of sectoriële voorwaarden, emissie­grens­waarden worden opgelegd in functie van de te bereiken kwa­liteitsnor­men.
```

### flemish-vlarem-ii-1995 p-0a5c381b24ba21474e8165dc (context by lk-878ac20b-a193-446b-bf32-7089b8d51c11)

```text
§ 6. ...
```

### flemish-vlarem-ii-1995 p-e2c17a683d18253824b0bf2e (context by lk-878ac20b-a193-446b-bf32-7089b8d51c11)

```text
ART. 4.2.1.3. (vanaf 2019-10-01)
```

### flemish-vlarem-ii-1995 p-e0e10f44d8d991926264bdb4 (cited by lk-878ac20b-a193-446b-bf32-7089b8d51c11)

```text
§ 1. De lozing van bedrijfsafvalwater in de kunstmatige afvoerwegen voor hemelwater of in het gedeelte van een gescheiden riolering voor de afvoer van hemelwater is verboden, behalve - mits uitdrukkelijke vergunning - indien het bedrijfsafvalwater betreft dat voldoet aan de bijzondere voorwaarden zoals bepaald in de vergunning.
```

### flemish-vlarem-ii-1995 p-b9ec46674464ef73449fedb3 (context by lk-878ac20b-a193-446b-bf32-7089b8d51c11)

```text
§ 2. De lozing van koelwater, ingedeeld in klasse 1 of 2, is verboden in openbare riolering en collectoren, behalve in het gedeelte van een gescheiden riolering, bestemd voor de afvoer van hemelwater.
```

### flemish-vlarem-ii-1995 p-4140b83a8ad20e7b1d9dadf6 (context by lk-878ac20b-a193-446b-bf32-7089b8d51c11)

```text
ART. 2.3.6.2. (vanaf 2019-01-01)
Overeenkomstig de bepalingen van de Richtlijn 91/271/EEG:
- worden de controlegegevens met betrekking tot de naleving van de door dit reglement aan stedelijke water-zuiveringsinstallaties gestelde eisen bewaard en binnen 6 maanden na ontvangst van een verzoek daartoe door de Vlaamse Milieumaatschappij via de geëigende kanalen ter beschikking gesteld van de EU-Commissie;
- wordt door de Vlaamse Milieumaatschappij via de geëigende kanalen aan de EU-Commissie uiterlijk op 1 januari 1996 informatie verstrekt over het programma dat voor de tenuitvoerlegging van de Richtlijn 91/271/EEG inzake de behandeling van stedelijk afvalwater dient opgesteld.
- dient de Vlaamse Milieumaatschappij om de twee jaar een rapport te publiceren over de situatie inzake de afvoer van stedelijk afvalwater en slib in het Vlaamse Gewest. De in artikel 2.6.1.1.1. van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018 bedoelde vennootschap moet hiertoe aan de Vlaamse Milieumaatschappij de nodige informatie betreffende de afvoer van slib verstrekken. Deze rapporten worden be-schikbaar gehouden voor overmaking aan de Commissie.
- stelt de Vlaamse Milieumaatschappij om de twee jaar het programma voor de behandeling van stedelijk afvalwater voor het Vlaamse Gewest op overeenkomstig de tabellen in Beschikking 93/481/EU. Deze informatie wordt conform artikel 17 van de richtlijn via de geigende kanalen aan de Commissie ter beschikking gesteld telkens uiterlijk op 30 juni en het volgende programma uiterlijk op 30 juni 1996.
- moet de Vlaamse Milieumaatschappij het net voor het meten van de waterkwaliteit van de oppervlaktewateren permanent afstemmen op de lozingen van de zuiveringsinstallaties en op de rechtstreekse lozingen van bedrijven wan-neer mag worden verwacht dat het ontvangende milieu significant zal worden benvloed, en dit indien het lozingen betreft van installaties die tenminste 4.000 i.e. vertegenwoordigen (onder rechtstreekse lozing wordt verstaan elke lo-zing die niet via openbare waterzuiveringssystemen in ontvangende wateren wordt geloosd).
- organiseert de Vlaamse Milieumaatschappij, indien het Vlaams Gewest in kennis wordt gesteld van een nadelige beïnvloeding van wateren die onder de jurisdictie van een Lidstaat van de EU of de bevoegdheid van het Brusselse Hoofdstedelijk Gewest of het Waalse Gewest vallen door lozingen van stedelijk afvalwater uit het Vlaamse Gewest, het nodige overleg om na te gaan om welke lozingen het gaat en welke maatregelen aan de bron moeten worden genomen om de getroffen wateren te beschermen.
- worden alle oppervlaktewateren van het Vlaamse Gewest overeenkomstig art. 5, lid 1 van Richtlijn 91/271/EEG aan-geduid als "kwetsbaar gebied". In het Vlaamse Gewest worden geen "minder kwetsbare gebieden" als bedoeld in art. 6, lid 1 van dezelfde Richtlijn, aangewezen.
- wordt op het gehele grondgebied van het Vlaamse Gewest een minimumpercentage van de vermindering van de totale vracht voor de totaliteit van de openbare waterzuiveringsinstallaties vastgelegd van tenminste 75 % voor de totale fosfor en tenminste 75 % voor de totale stikstof.
- indien de in artikel 2.6.1.1.1. van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018 bedoelde vennootschap gebruik wenst te maken van de uitzonderingsbepaling opgenomen in voetnoot (5) bij bijlage 5.3.1.a. van titel II van het VLAREM, is deze vennootschap gelast op basis van een wetenschappelijke studie aan te tonen dat hiermee op jaarbasis hetzelfde beschermingsniveau wordt verkregen; in dit geval stelt de Vlaamse Mi-lieumaatschappij, via de geëigende kanalen, de Commissie hiervan in kennis.
```

### flemish-vlarem-ii-1995 p-3d112a522461e64f6d17efe1 (cited by lk-878ac20b-a193-446b-bf32-7089b8d51c11)

```text
ART. 4.2.3.1. (vanaf 2019-01-01)
1° Onverminderd de in dit besluit vastgestelde emissiegrenswaarden dient de lozing van gevaarlijke stoffen van bijlage 2C maximaal te worden voorkomen door de toepassing van de beste beschikbare technieken.
2° Voor de lozing van bedrijfsafvalwater dat één of meer gevaarlijke stoffen van bijlage 2C bevat gelden dezelfde algemene emissiegrenswaarden als in de Afdeling 4.2.2. voorgeschreven voor de lozing van bedrijfsafvalwater dat geen gevaarlijke stoffen bevat, behoudens het bepaalde onder 3° hierna.
3° Van de gevaarlijke stoffen als bedoeld in bijlage 2C, mogen in concentraties hoger dan de indelingscriteria, vermeld in de kolom « indelingscriterium GS (gevaarlijke stoffen) » van artikel 3 van bijlage 2.3.1, enkel die stoffen worden geloosd waarvoor in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit emissiegrenswaarden zijn vastgesteld overeenkomstig het bepaalde in art. 2.3.6.1.
Deze emissiegrenswaarden bepalen:
a) de in de lozingen toelaatbare maximumconcentratie van een stof; in geval van verdunning moet de in dit besluit voor bedoelde stof vastgestelde emissiegrenswaarde worden gedeeld door de verdunningsfactor;
b) de in de lozingen toelaatbare maximumhoeveelheid van een stof tijdens een of meer bepaalde perioden; zo nodig kan deze hoeveelheid bovendien worden uitgedrukt in een gewichtseenheid van de verontreinigende stof per eenheid van het element dat kenmerkend is voor de verontreinigende werkzaamheid (bijvoorbeeld gewichtseenheid per grondstof of per eenheid produkt).
c) als het geloosde bedrijfsafvalwater afkomstig is van het gebruik van gewoon oppervlaktewater of van grondwater of van water bestemd voor menselijke consumptie als vermeld in artikel 2.1.2, 32°, van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018, kunnen de emissiegrenswaarden, vermeld in punt a) en b), vermeerderd worden met het gehalte of de hoeveelheid in het opgenomen water, als dat principe vermeld is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit bijkomend aan de opgelegde norm.
```

### flemish-vlarem-ii-1995 p-9b5a378b2a2061b2b0f0841c (context by lk-878ac20b-a193-446b-bf32-7089b8d51c11)

```text
ART. 5.2.1.4. (vanaf 2019-01-01)
```

### flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03 p-038ce67f10dff6c94c3455a6 (cited by lk-878ac20b-a193-446b-bf32-7089b8d51c11)

```text
3.7. | Het lozen van bedrijfsafvalwater afkomstig van het gebruik van oppervlaktewater uitsluitend voor thermische energieopslag en teruglozing in hetzelfde oppervlaktewater met een debiet:
3.7. | 1° | tot en met 2 m3/h | | | | | | 3
3.7. | 2° | van meer dan 2 m3/h tot 100 m3/h | | | | | | 2 | M
3.7. | 3° | van meer dan 100 m3/h | | | | | | 1 | M
3.8 | | Het lozen van bemalingswater, afkomstig van een bemaling, ingedeeld in rubriek 53.1, 1°, 53.2 of 53.5. Opmerkingen: Het toepassen van een afvalwaterzuiveringsinstallatie is inbegrepen in deze rubriek. De volgende inrichtingen zijn niet ingedeeld in deze rubriek: a) het, al dan niet via een afvalwaterzuiveringsinstallatie, lozen van bemalingswater dat geen gevaarlijke stoffen bevat als vermeld in bijlage 2C, die bij dit besluit is gevoegd, in concentraties die hoger zijn dan de toetsingswaarden, vermeld in artikel 4.2.9.1, §3, 4°, van dit besluit; b) het, al dan niet via een afvalwaterzuiveringsinstallatie, lozen van bemalingswater dat geen gevaarlijke stoffen bevat als vermeld in bijlage 2C, die bij dit besluit is gevoegd, in concentraties die hoger zijn dan tien keer de toetsingswaarden, vermeld in artikel 4.2.9.1, §3, 4°, van dit besluit, met een maximaal debiet van 1000 m³ per dag bij een bemaling met een duur van maximaal zes maanden; c) het, al dan niet via een afvalwaterzuiveringsinstallatie, lozen van ander bemalingswater dan potentieel verontreinigd bemalingswater van maximaal 1000m³ per dag bij een bemaling van maximaal zes maanden; d) het, al dan niet via een afvalwaterzuiveringsinstallatie, lozen van ander bemalingswater dan potentieel verontreinigd bemalingswater van maximaal 1000m³ per dag bij een bemaling voor de aanleg van lijninfrastructuur met openbaar karakter voor de duur van de werken.
| 1° | met een geloosd debiet van maximaal 2500 m³ per dag
| | a) afkomstig van een bemaling met een duur van maximaal twaalf maanden, en de concentraties aan gevaarlijke stoffen als vermeld in bijlage 2C, die bij dit besluit is gevoegd, zijn lager of gelijk aan 1) voor de prioritair gevaarlijke stoffen: de toetsingswaarden, vermeld in artikel 4.2.9.1, §3, 4°, van dit besluit , en 2) voor de overige gevaarlijke stoffen tien keer de toetsingswaarden, vermeld in artikel 4.2.9.1, §3, 4°, van dit besluit | | | | | | 3
| | b) afkomstig van een andere bemaling dan de bemaling, vermeld in 1°, a) | | | | | | 2 | M, T
| 2° | met een geloosd debiet van meer dan 2500 m³ per dag | | | | | | 1 | M, T
```

### flemish-vlarem-ii-1995 p-68ca1dfd2e8d66f27330c037 (cited by lk-d3f9e0a5-bf0e-40eb-b1ae-f969b8d51c10)

```text
ART. 5.2.4.6.1. (vanaf 2008-05-21)
```

### flemish-vlarem-ii-1995 p-d3f9e0a5bf0e10eb91aef969 (cited by lk-d3f9e0a5-bf0e-40eb-b1ae-f969b8d51c10)

```text
§ 1. Deze subafdeling bepaalt de controleprocedures die minimaal moeten worden uitge-voerd om na te gaan:
- of de afvalstoffen in overeenstemming met de criteria voor de betrokken stortplaatsklasse voor verwijdering zijn aanvaard;
- of de processen op de stortplaats naar wens verlopen;
- of de werking van de milieubeschermingssystemen volledig aan de verwachting beantwoordt;
- of aan de vergunningsvoorwaarden voor de stortplaats voldaan is.
```

### flemish-vlarem-ii-1995 p-24c934246efdd847667575d5 (cited by lk-d3f9e0a5-bf0e-40eb-b1ae-f969b8d51c10)

```text
§ 2. De exploitant van een stortplaats voert in de exploitatie- en nazorgfase een controle- en toezichtprogramma uit, als verder bepaald.
```

### flemish-vlarem-ii-1995 p-d03b634d01b0d16ad2f819b9 (context by lk-d3f9e0a5-bf0e-40eb-b1ae-f969b8d51c10)

```text
§ 3. De exploitant stelt de toezichthoudende overheid en de Openbare Vlaamse Afvalstoffenmaat­schappij in kennis van alle significante nadelige milieueffecten die bij de controle- en toezichtprocedures aan het licht zijn gekomen en geeft gevolg aan het besluit van de toezichthoudende overheid over de aard en het tijdstip van de uit te voeren corrigerende maatregelen. Deze maatregelen worden op kosten van de exploitant genomen.
```

### flemish-vlarem-ii-1995 p-bd79acb8b16ec50968d6c9bf (context by lk-d3f9e0a5-bf0e-40eb-b1ae-f969b8d51c10)

```text
ART. 5.2.3bis.4.22. (vanaf 2013-09-20)
...
```

### flemish-vlarem-ii-1995 p-e8b83401d97fa00c81dfe5af (cited by lk-d3f9e0a5-bf0e-40eb-b1ae-f969b8d51c10)

```text
ART. 5.2.4.0.1. (vanaf 2013-09-20)
De afdeling is van toepassing op de inrichtingen, vermeld in rubriek 2.3.6 en rubriek 2.4.4 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-a0649d6b6fa10acd6ef4d3a1 (context by lk-d3f9e0a5-bf0e-40eb-b1ae-f969b8d51c10)

```text
ART. 5.2.4.1.11/1. (vanaf 2013-09-20)
Criteria voor de tijdelijke opslag van metallisch kwik gedurende meer dan een jaar
```

### flemish-vlarem-ii-1995 p-f56c4d71e20a7ddb7a5234b2 (context by lk-d3f9e0a5-bf0e-40eb-b1ae-f969b8d51c10)

```text
5.2.3bis.4.14. (20/09/2013 - ...)
5.2.3bis.4.15.
5.2.3bis.4.15. (20/09/2013 - ...)
5.2.3bis.4.16.
5.2.3bis.4.16. (20/09/2013 - ...)
5.2.3bis.4.17.
5.2.3bis.4.17. (20/09/2013 - ...)
5.2.3bis.4.18.
5.2.3bis.4.18. (20/09/2013 - ...)
5.2.3bis.4.18bis.
5.2.3bis.4.18bis. (20/09/2013 - ...)
5.2.3bis.4.19.
5.2.3bis.4.19. (20/09/2013 - ...)
5.2.3bis.4.19bis.
5.2.3bis.4.19bis. (20/09/2013 - ...)
5.2.3bis.4.20.
5.2.3bis.4.20. (20/09/2013 - ...)
5.2.3bis.4.20bis.
5.2.3bis.4.20bis. (20/09/2013 - ...)
5.2.3bis.4.21.
```

### flemish-vlarem-ii-1995 p-f5c36cd1fcec142f7ef44543 (cited by lk-d3f9e0a5-bf0e-40eb-b1ae-f969b8d51c10)

```text
5.2.3bis.4.21. (20/09/2013 - ...)
5.2.3bis.4.22.
5.2.3bis.4.22. (20/09/2013 - ...)
Afdeling 5.2.4. [Stortplaatsen van afvalstoffen in of op de bodem]
5.2.4.0.1.
5.2.4.0.1. (20/09/2013 - ...)
5.2.4.0.2.
5.2.4.0.2. (... - ...)
5.2.4.0.3.
5.2.4.0.3. (23/02/2017 - ...)
Subafdeling 5.2.4.1. [De aanvaarding van afvalstoffen op de stortplaats]
5.2.4.1.1.
5.2.4.1.1. (01/08/2006 - ...)
5.2.4.1.2.
5.2.4.1.2. (23/02/2017 - ...)
A. Procedure voor het aanvaarden van afvalstoffen op stortplaatsen
5.2.4.1.3.
5.2.4.1.3. (04/10/2014 - ...)
5.2.4.1.4.
5.2.4.1.4. (04/10/2014 - ...)
```

### flemish-vlarem-ii-1995 p-0e9db84cb237e9642be7e03e (context by lk-d3f9e0a5-bf0e-40eb-b1ae-f969b8d51c10)

```text
5.2.4.1.5.
5.2.4.1.5. (04/10/2014 - ...)
B. Criteria voor de aanvaarding van afvalstoffen
5.2.4.1.6.
5.2.4.1.6. (04/10/2014 - ...)
5.2.4.1.7.
5.2.4.1.7. (08/04/2024 - ...)
5.2.4.1.8.
5.2.4.1.8. (08/04/2024 - ...)
5.2.4.1.9.
5.2.4.1.9. (01/10/2019 - ...)
5.2.4.1.10.
5.2.4.1.10. (01/10/2019 - ...)
5.2.4.1.11.
5.2.4.1.11. (04/10/2014 - ...)
5.2.4.1.11/1.
5.2.4.1.11/1. (20/09/2013 - ...)
C. Bemonsterings- en testmethoden
5.2.4.1.12
5.2.4.1.12. (14/10/2024 - ...)
```

### flemish-vlarem-ii-1995 p-c3abc7ad3902d7fc9b3b6fa4 (context by lk-d3f9e0a5-bf0e-40eb-b1ae-f969b8d51c10)

```text
Subafdeling 5.2.4.4. [De uitbating]
5.2.4.4.1.
5.2.4.4.1. (23/02/2017 - ...)
5.2.4.4.2.
5.2.4.4.2. (01/01/2019 - ...)
5.2.4.4.3.
5.2.4.4.3. (... - ...)
5.2.4.4.4.
5.2.4.4.4. (... - ...)
5.2.4.4.5.
5.2.4.4.5. (23/02/2017 - ...)
5.2.4.4.6.
5.2.4.4.6. (23/02/2017 - ...)
5.2.4.4.7.
5.2.4.4.7. (... - ...)
5.2.4.4.8.
5.2.4.4.8. (... - ...)
Subafdeling 5.2.4.5. [De afwerking en nazorg]
5.2.4.5.1.
5.2.4.5.1. (23/02/2017 - ...)
```

### flemish-vlarem-ii-1995 p-c608d367eeaccc16ad48542e (cited by lk-d3f9e0a5-bf0e-40eb-b1ae-f969b8d51c10)

```text
5.2.4.5.2.
5.2.4.5.2. (23/02/2017 - ...)
5.2.4.5.3.
5.2.4.5.3. (23/02/2017 - ...)
5.2.4.5.4.
5.2.4.5.4. (20/09/2013 - ...)
[Subafdeling 5.2.4.6. Controle- en toezichtsprocedures in de exploitatie- en nazorgfase]
5.2.4.6.1.
5.2.4.6.1. (21/05/2008 - ...)
5.2.4.6.2.
5.2.4.6.2. (04/10/2014 - ...)
5.2.4.6.3.
5.2.4.6.3. (23/02/2017 - ...)
5.2.4.6.4.
5.2.4.6.4. (... - ...)
5.2.4.6.6.
5.2.4.6.6. (20/09/2013 - ...)
5.2.4.6.5.
5.2.4.6.5. (01/10/2019 - ...)
[Subafdeling 5.2.4.7 Financiële zekerheid]
```

### flemish-vlarem-ii-1995 p-a0b74376fdcf3c78108c966e (cited by lk-d3f9e0a5-bf0e-40eb-b1ae-f969b8d51c10)

```text
5.2.4.7.1.
5.2.4.7.1. (23/02/2017 - ...)
5.2.4.7.2.
5.2.4.7.2. (21/05/2008 - ...)
[Afdeling 5.2.5. Monostortplaatsen voor baggerspecie afkomstig uit de oppervlaktewateren behorende tot het openbaar hydrografisch net (ing. BVR 19 september 2008)]
Subafdeling 5.2.5.1. Algemene bepalingen
5.2.5.1.1.
5.2.5.1.1. (23/02/2017 - ...)
5.2.5.1.2.
5.2.5.1.2. (01/03/2009 - ...)
Subafdeling 5.2.5.2. De aanvaarding van baggerspecie op de monostortplaats
5.2.5.2.1.
5.2.5.2.1. (01/06/2015 - ...)
5.2.5.2.2.
5.2.5.2.2. (01/06/2012 - ...)
5.2.5.2.3.
5.2.5.2.3. (01/03/2009 - ...)
Subafdeling 5.2.5.3. Criteria voor de aanvaarding van baggerspecie
5.2.5.3.1.
5.2.5.3.1. (25/07/2009 - ...)
```

### flemish-vlarem-ii-1995 p-291f901eb8866f8f2efb11ff (context by lk-d3f9e0a5-bf0e-40eb-b1ae-f969b8d51c10)

```text
ART. 4.4.5.5. (vanaf 2008-05-21)
De Afdeling, bevoegd voor milieuhandhaving deelt aan de betrokken exploitanten mee wanneer de waarschu-wingsfase of de alarmfase ingaan en ook wanneer ze eindigen. Deze gegevens worden tegelijkertijd meegedeeld aan de andere gewesten, aan de buurlanden en aan de pers.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-38a7810f60b05bad2e4408fa (context by lk-d3f9e0a5-bf0e-40eb-b1ae-f969b8d51c10)

```text
5.2.4.3.8.
5.2.4.3.8. (... - ...)
Subafdeling 5.2.4.4. [De uitbating]
5.2.4.4.1.
5.2.4.4.1. (23/02/2017 - ...)
5.2.4.4.2.
5.2.4.4.2. (01/01/2019 - ...)
5.2.4.4.3.
5.2.4.4.3. (... - ...)
5.2.4.4.4.
5.2.4.4.4. (... - ...)
5.2.4.4.5.
5.2.4.4.5. (23/02/2017 - ...)
5.2.4.4.6.
5.2.4.4.6. (23/02/2017 - ...)
5.2.4.4.7.
5.2.4.4.7. (... - ...)
5.2.4.4.8.
5.2.4.4.8. (... - ...)
Subafdeling 5.2.4.5. [De afwerking en nazorg]
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-cd80f0ade0773ec46a574d8a (cited by lk-d3f9e0a5-bf0e-40eb-b1ae-f969b8d51c10)

```text
5.2.4.5.1.
5.2.4.5.1. (23/02/2017 - ...)
5.2.4.5.2.
5.2.4.5.2. (23/02/2017 - ...)
5.2.4.5.3.
5.2.4.5.3. (23/02/2017 - ...)
5.2.4.5.4.
5.2.4.5.4. (20/09/2013 - ...)
[Subafdeling 5.2.4.6. Controle- en toezichtsprocedures in de exploitatie- en nazorgfase]
5.2.4.6.1.
5.2.4.6.1. (21/05/2008 - ...)
5.2.4.6.2.
5.2.4.6.2. (04/10/2014 - ...)
5.2.4.6.3.
5.2.4.6.3. (23/02/2017 - ...)
5.2.4.6.4.
5.2.4.6.4. (... - ...)
5.2.4.6.6.
5.2.4.6.6. (20/09/2013 - ...)
5.2.4.6.5.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-bf2a3d108e46d82c59dbecac (context by lk-d3f9e0a5-bf0e-40eb-b1ae-f969b8d51c10)

```text
5.2.4.6.5. (01/10/2019 - ...)
[Subafdeling 5.2.4.7 Financiële zekerheid]
5.2.4.7.1.
5.2.4.7.1. (23/02/2017 - ...)
5.2.4.7.2.
5.2.4.7.2. (21/05/2008 - ...)
[Afdeling 5.2.5. Monostortplaatsen voor baggerspecie afkomstig uit de oppervlaktewateren behorende tot het openbaar hydrografisch net (ing. BVR 19 september 2008)]
Subafdeling 5.2.5.1. Algemene bepalingen
5.2.5.1.1.
5.2.5.1.1. (23/02/2017 - ...)
5.2.5.1.2.
5.2.5.1.2. (01/03/2009 - ...)
Subafdeling 5.2.5.2. De aanvaarding van baggerspecie op de monostortplaats
5.2.5.2.1.
5.2.5.2.1. (01/06/2015 - ...)
5.2.5.2.2.
5.2.5.2.2. (01/06/2012 - ...)
5.2.5.2.3.
5.2.5.2.3. (01/03/2009 - ...)
Subafdeling 5.2.5.3. Criteria voor de aanvaarding van baggerspecie
```

### flemish-vlarem-ii-1995 p-dd80d0b977ea1a66a5b73c85 (context by lk-d3f9e0a5-bf0e-40eb-b1ae-f969b8d51c10)

```text
ART 2.8.2.3. (vanaf 2017-02-23)
Er wordt een stuurgroep opgericht. Die stuurgroep wordt voorgezeten door de afdeling Milieu, bevoegd voor de omgevingsvergunning, en bestaat uit vertegenwoordigers van de adviesverlenende overheidsorganen, vermeld in artikel 20, § 1, van titel I van het VLAREM, en de afdeling Milieu-Inspectie. De stuurgroep bepaalt de richtlijnen en de werkwijze van de informatie-uitwisseling. De stuurgroep maakt een voorstel op van het werkprogramma van de door de Vlaamse Regering aangewezen onderzoeksinstelling om Vlaamse BBT-studies op te stellen of te herzien.
De stuurgroep consulteert jaarlijks de leden van de Milieu- en Natuurraad van Vlaanderen over het voorstel van het werkprogramma voor het komende jaar.
De stuurgroep legt het voorstel van het werkprogramma voor het komende jaar ter goedkeuring voor aan de Vlaamse minister.
```

### flemish-vlarem-ii-1995 p-e4b39dd5f777c1d214d91bc8 (cited by lk-d3f9e0a5-bf0e-40eb-b1ae-f969b8d51c10)

```text
ART. 5.2.4.0.3. (vanaf 2017-02-23)
Overgangsbepalingen
1. Overgangsbepalingen d.d. 1 juni 1995 (samen te lezen met de tekst van het besluit van de Vlaamse regering van 1 juni 1995 B.S., 31 juli 1995).
In afwijking van het bepaalde in artikel 3.2.1.2. gelden voor bestaande stortplaatsen de volgende overgangsbepalingen:
1. de verbodsbepalingen van art. 5.2.4.1.2. en de aanvaardingscriteria van art. 5.2.4.1.3.§ 3 en van art. 5.2.4.1.4. § 2 voor afvalstoffen op stortplaatsen gelden voor alle bestaande stortplaatsen vanaf 1 januari 1997;
2. de bepalingen inzake de periode van nazorg en de nazorgactiviteiten op stortplaatsen (art. 5.2.4.4.6.) gelden vanaf 1 januari 1996 voor de stortplaatsen die niet definitief zijn afgewerkt op 31 december 1995;
3. het jaarlijks rapport waarin verslag wordt uitgebracht van de stortexploitatie of de nazorgactiviteit (art. 5.2.4.4.8.) wordt voor alle bestaande stortplaatsen een eerste maal ingediend 18 maanden na de datum van in werking treden van dit besluit.
2. Overgangsbepalingen in het kader van de implementatie van de Europese richtlijn 1999/31/EG van 26 april 1999 betreffende het storten van afvalstoffen.
Voor de stortplaatsen, vergund vóór 16 juli 2001 gelden de volgende overgangsbepalingen:
1. De voorwaarden inzake inrichting en infrastructuur zijn van kracht voor die stortplaatsen of die gedeelten van de stortplaatsen die worden ingericht na 16 juli 2001.
De voorwaarden inzake de uitbating van de stortplaats en de aanvaarding van afvalstoffen op de stortplaats met inbegrip van de algemene bepalingen van afdeling 5.2.1 worden voor alle bestaande stortplaatsen van kracht de eerste van de vierde maand volgend op datum van publicatie van dit besluit in het Belgisch Staatsblad.
De voorwaarden inzake afwerking en nazorg worden van kracht voor die gedeelten van de stortplaats die:
- worden ingericht na 16 juli 2001, of
- worden in gebruik genomen na publicatie van dit besluit in het Belgisch Staatsblad, of
- niet definitief zijn afgewerkt op 31 december 2005.
2. De exploitant stelt een aanpassingsplan op.
Dit aanpassingsplan dient volgende gegevens te bevatten:
° een toetsing van de bestaande exploitatievoorwaarden aan de bepalingen van afdeling 5.2.1 (met uitzondering van artikel 5.2.1.4) en afdeling 5.2.4;
° de nodige corrigerende maatregelen om de bestaande exploitatie in overeenstemming te brengen met de nieuwe bepalingen van afdeling 5.2.1 (met uitzondering van artikel 5.2.1.4) en van afdeling 5.2.4;
° een plan met de aanduiding van het gedeelte van de stortplaats dat zal worden afgewerkt volgens de oude voorwaarden en van het gedeelte dat volgens de nieuwe voorwaarden zal worden afgewerkt;
```

### flemish-vlarem-ii-1995 p-6518232bcec7a36ed158dfcb (cited by lk-d3f9e0a5-bf0e-40eb-b1ae-f969b8d51c10)

```text
° een voorstel tot financiële zekerheid overeenkomstig de bepalingen van deze afdeling.
Uiterlijk 16 juli 2002 wordt dit aanpassingsplan in 4 exemplaren ingediend bij de Bestendige Deputatie van de provincie tot wiens ambtsgebied de percelen van de stortplaats behoren.
De vergunningverlenende overheid maakt één exemplaar van het aanpassingsplan over aan de Openbare Vlaamse Afvalstoffenmaatschappij en de afdeling Milieu, bevoegd voor de omgevingsvergunning met de vraag om advies en aan de afdeling, bevoegd voor milieuhandhaving met de vraag om een verslag. De adviezen en het verslag worden binnen de 2 maanden uitgebracht.
Op basis van het aanpassingsplan beslist de vergunningverlenende overheid of de exloitatie al dan niet mag worden voortgezet. Op basis van het goedgekeurde aanpassingsplan voor de stortplaats geeft de vergunningverlenende overheid toestemming voor de noodzakelijke werkzaamheden en bepaalt zij een overgangsperiode voor de uitvoering van het plan. Deze overgangsperiode kan uiterlijk tot 16 juli 2009 lopen. Het door de vergunningverlenende overheid goedgekeurde aanpassingsplan geldt als aanpassing van de lopende vergunning met behoud van de looptijd van de vergunning.
De stortplaatsen waarvoor geen vergunning tot voortzetting van de exploitatie wordt verleend moeten zo spoedig mogelijk en uiterlijk tegen 31 december 2005 worden gesloten overeenkomstig de bepalingen van de eerdere vergunning inzake sluiting en nazorgprocedure.
Indien de exploitant niet tijdig een aanpassingsplan indient, moet de stortplaats zo spoedig mogelijk en uiterlijk tegen 31 december 2005 worden gesloten. De stortplaats moet in dat geval worden afgewerkt overeenkomstig de in de vergunning opgelegde voorwaarden.
3. Overgangsbepalingen met betrekking tot subafdeling 5.2.4.1 in het kader van de implementatie van de Europese beschikking 2003/33/EG van 19 december 2002 tot vaststelling van criteria en procedures voor het aanvaarden van afvalstoffen op stortplaatsen overeenkomstig artikel 16 en bijlage II van Richtlijn 1999/31/EG betreffende het storten van afvalstoffen.
a) Overeenkomstig artikel 7 van de Europese beschikking 2003/33/EG heeft de subafdeling 5.2.4.1 en de bijlage 5.2.4.1 uitwerking met ingang van 16 juli 2004, met uitzondering van de criteria van punt B die van kracht worden op 16 juli 2005.
b) Voor de op 16 juli 2005 bestaande en vergunde stortplaatsen waarvoor een toelating tot verdere uitbating is verleend met toepassing van de overgangsbepalingen van punt 2 van onderhavig artikel, gelden de volgende overgangsbepalingen :
1) de stortplaatsen die onder de vroegere subrubriek 2.3.6, a) als categorie 3-stortplaats zijn vergund, blijven voor de termijn van de lopende vergunning als dusdanig vergund onder de nieuwe subrubriek 2.3.6, a) ; de bepalingen van subafdeling 5.2.4.1 voor stortplaatsen categorie 3 zijn hierop van toepassing;
2) de bestaande en vergunde stortplaatsen voor asbestcementafval die als categorie 3-stortplaats zijn vergund, blijven voor de termijn van de lopende vergunning vergund, opgesplitst in enerzijds onder de nieuwe subrubriek 2.3.6.c).3) als monostortplaats voor asbesthoudend bouwmateriaal waarin asbest in gebonden vorm aanwezig is en anderzijds onder de nieuwe subrubriek 2.3.6.a).1) als stortplaats voor inerte afvalstoffen;
3) de stortplaatsen die onder de vroegere subrubriek 2.3.6, b) als categorie 2-stortplaats zijn vergund, blijven voor de termijn van de lopende vergunning als dusdanig vergund onder de nieuwe subrubriek 2.3.6, b) ; de bepalingen van subafdeling 5.2.4.1 voor stortplaatsen categorie 2 zijn hierop van toepassing;
4) de stortplaatsen die onder de vroegere subrubriek 2.3.6, c) als categorie 1-stortplaats zijn vergund, blijven voor de termijn van de lopende vergunning vergund als opgesplitst in enerzijds een categorie 1-stortplaats en anderzijds een categorie 2-stortplaats onder de nieuwe subrubriek 2.3.6, b) ; de bepalingen van subafdeling 5.2.4.1 voor stortplaatsen categorie 1 respectievelijk stortplaatsen categorie 2 zijn hierop van toepassing;
5) voor alle bestaande vergunde stortplaatsen geldt dat enkel die afvalstoffen of groepen van afvalstoffen mogen worden aanvaard waarvoor in de milieuvergunning expliciet vergunning is verleend;
6) de exploitant van een stortplaats als bedoeld in punt 3) of 4) is er toe gehouden uiterlijk voor 1 december 2006 bij wijze van mededeling kleine verandering aan de vergunning verlenende overheid kenbaar te maken onder welke subcategorieën van categorie 2 en/of van categorie 1 de bestaande stortplaats valt.
```

### flemish-vlarem-ii-1995 p-c0690100b031bffcc5725bad (context by lk-d3f9e0a5-bf0e-40eb-b1ae-f969b8d51c10)

```text
ART. 4.1.7.2. (vanaf 2017-02-23)
Gevaarlijke vloeistoffen
```

### flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03 p-ad806de9b3d556aa9cc9dd4a (cited by lk-d3f9e0a5-bf0e-40eb-b1ae-f969b8d51c10)

```text
2.3.4.2. | opslag en meeverbranding van:
2.3.4.2. | a) | biomassa-afval :
2.3.4.2. | a) | 1° | | - plantaardig afval van land- en bosbouw - plantaardig afval van de levensmiddelenindustrie - vezelachtig plantaardig afval, afkomstig van de productie van ruwe pulp en van de productie van papier uit pulp, dat op de plaats van productie wordt meeverbrand en waarvan de vrijgekomen energie wordt teruggewonnen - kurkafval onbehandeld houtafval, met een nominaal thermisch vermogen van:
2.3.4.2. | a) | 1° | | 1° tot en met 5 MW | | | | 2 | O,T
2.3.4.2. | a) | 1° | | 2° meer dan 5 MW | | | | 1 | M,O,T | B | M2
2.3.4.2. | a) | 2° | | niet-verontreinigd behandeld houtafval, met een nominaal thermisch vermogen van:
2.3.4.2. | a) | 2° | | 1° tot en met 5 MW | | | | 2 | M,O,T
2.3.4.2. | a) | 2° | | 2° meer dan 5 MW | | | | 1 | M,O,T | B | M2
2.3.4.2. | b) | verontreinigd behandeld houtafval | | | | | | 1 | M,O,T | B | M2 | A
2.3.4.2. | c) | afgewerkte olie | | | | | | 1 | M,O,T | B | M2 | A
2.3.4.2. | d) | andere niet-gevaarlijke afvalstoffen | | | | | | 1 | M,O,T | B | M2 | A
2.3.4.2. | e) | andere gevaarlijke afvalstoffen | | | | | | 1 | M,O,T | A | M2 | A
2.3.4.2. | f) | dierlijk afval, met uitzondering van krengen in dierencrematoria | | | | | | 1 | G,M,O,T | | | A
2.3.4.2. | g) | Waterzuiveringsslib | | | | | | 1 | M,O,T | B | M2 | A
2.3.4.3. | experimentele verbranding of meeverbranding waar minder dan 50 ton afval per jaar wordt verbrand of meeverbrand. Als minder dan 50 ton afval per jaar wordt verbrand of meeverbrand, zijn de rubrieken 2.3.4.1 of 2.3.4.2 niet van toepassing. Als meer dan 50 ton afval per jaar wordt verbrand of meeverbrand, wordt de inrichting ingedeeld onder 2.3.4.1 of 2.3.4.2. | | | | | | | 1 | M,O,T | B | M2
2.3.4.4. | installaties voor het verbranden van stedelijk afval, met een totaal nominaal thermisch ingangsvermogen van meer dan 20 MW | | | | | | | 1 | Yk | | M1
2.3.5. | opslag en reiniging van metalen recipiënten door uitbranden | | | | | | | 1 | M,O,T | B | M2 | B
2.3.6. | andere stortplaatsen dan de stortplaatsen, vermeld in rubriek 2.3.7, van: Het rechtstreeks terugstorten op de plaats van ontginning, van materialen of stoffen in hun natuurlijke staat, voor zover ze afkomstig zijn van geologische afzettingen die tot het tertiare of het kwartaire tijdperk behoren (zand-, klei-, leem-, mergel- en grindafzettingen) is geen stortactiviteit.
2.3.6. | a) | categorie 3: stortplaats voor inerte afvalstoffen
2.3.6. | a) | 1° | | stortplaats voor inerte afvalstoffen | | | | 1 | O,W | B | M2 | A
```

### flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03 p-4bc47cd66237cba60e49a3bd (cited by lk-d3f9e0a5-bf0e-40eb-b1ae-f969b8d51c10)

```text
2.3.6. | a) | 2° | | monostortplaats voor inerte afvalstoffen | | | | 1 | O,W | B | M2 | A
2.3.6. | b) | categorie 2: stortplaats voor niet-gevaarlijke afvalstoffen
2.3.6. | b) | 1° | | stortplaats voor gemengde niet-gevaarlijke huishoudelijke vaste afvalstoffen met hoog gehalte aan organisch/bioafbreekbaar en anorganisch afval | | | | 1 | G,O,W | A | M2 | B
2.3.6. | b) | 2° | | stortplaats voor voornamelijk organisch niet-gevaarlijke afvalstoffen | | | | 1 | G,O,W | A | M2 | B
2.3.6. | b) | 3° | | stortplaats voor anorganische niet-gevaarlijke afvalstoffen met laag organisch/bioafbreekbaar gehalte | | | | 1 | G,O,W | A | M2 | B
2.3.6. | b) | 4° | | monostortplaats voor andere niet-gevaarlijke afvalstoffen dan inerte afvalstoffen | | | | 1 | G,O,W | A | M2 | B
2.3.6. | b) | 5° | | stortplaats voor niet-gevaarlijke afvalstoffen van iedere andere oorsprong die voldoen aan de criteria voor de aanvaarding van afvalstoffen op stortplaatsen voor niet-gevaarlijk afval (criteria: zie afdeling 5.2.4 van dit besluit) | | | | 1 | G,O,W | A | M2 | B
2.3.6. | b) | 6° | | stortplaats voor stabiele, niet-reactieve gevaarlijke afvalstoffen (bijvoorbeeld verharde of verglaasde afvalstoffen) met een uitlooggedrag dat gelijkwaardig is aan dat van de niet-gevaarlijke afvalstoffen, vermeld in 5°, die voldoen aan de relevante aanvaardingscriteria (criteria: zie afdeling 5.2.4 van dit besluit) Die gevaarlijke afvalstoffen worden niet gestort in cellen die voor biologisch afbreekbare niet-gevaarlijke afvalstoffen bestemd zijn. | | | | 1 | G,O,W | A | M2 | B
2.3.6. | c) | categorie 1: stortplaats voor gevaarlijke afvalstoffen
2.3.6. | c) | 1° | | stortplaats voor gevaarlijke afvalstoffen die voldoen aan de criteria voor de aanvaarding van afvalstoffen op stortplaatsen voor gevaarlijke afvalstoffen (criteria: zie afdeling 5.2.4 van dit besluit) | | | | 1 | G,O,W | A | M2 | B
2.3.6. | c) | 2° | | monostortplaats voor gevaarlijke afvalstoffen | | | | 1 | G,O,W | A | M2 | B
2.3.6. | c) | 3° | | monostortplaatsen voor gevaarlijke afvalstoffen die bestaan uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is | | | | 1 | G,O,W | B | M2 | B
2.3.6. | c) | 4° | | ondergrondse opslagplaats voor gevaarlijke afvalstoffen | | | | 1 | N,G,O,W | B | M2 | B
2.3.7. | opslag en behandeling van bagger- of ruimingsspecie die niet voldoet aan de bepalingen voor het gebruik van bodemmaterialen, vermeld in het Bodemdecreet van 27 oktober 2006 en het VLAREBO-besluit van 14 december 2007 Uitzondering : De tijdelijke oeverdeponie bij de ontwatering van bagger- of ruimingsspecie of bij noodruiming die wordt uitgevoerd overeenkomstig de procedure voor tijdelijke oeverdeponie bij de ontwatering van bagger- of ruimingsspecie, respectievelijk de procedure voor tijdelijke oeverdeponie bij noodruiming van bagger- of ruimingsspecie, vermeld in het VLAREBO-besluit van 14 december 2007, is niet vergunningsplichtig en is dus niet ingedeeld in deze rubriek.
2.3.7. | a) | monostortplaatsen voor bagger- of ruimingsspecie | | | | | | 1 | N,O,W | B | M2 | A
2.3.7. | b) | terugstorten van bagger- of ruimingsspecie in de waterloop waaruit ze afkomstig is | | | | | | 2 | O,T
2.3.7. | c) | opslag van bagger- of ruimingsspecie in afwachting van behandeling | | | | | | 2 | O,T | | | A
2.3.7. | d) | mechanische, fysisch-chemische of biologische behandeling van bagger- of ruimingsspecie | | | | | | 2 | O,T | | | A
2.3.8. | […]
2.3.9. | ...
```

### flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03 p-f37a045ffd60f80f30ffa8c5 (cited by lk-d3f9e0a5-bf0e-40eb-b1ae-f969b8d51c10)

```text
2.3.10. | […]
2.3.11. | Het verzamelen of storten van winningsafval op een terrein, ongeacht of dat afval zich in vaste vorm, in een oplossing, in een suspensie, of in vloeibare toestand bevindt, gedurende de volgende termijnen:
2.3.11. | uitzondering: Het volgende valt niet onder subrubriek 2.3.11:
2.3.11. | 1° | | afval dat wordt gegenereerd door de prospectie, winning en behandeling van mineralen en de exploitatie van groeven, maar dat niet rechtstreeks afkomstig is van die activiteiten
2.3.11. | 2° | | afval dat afkomstig is van de offshoreprospectie, -winning en behandeling van mineralen
2.3.11. | 3° | | de volgende handelingen voor zover ze niet verboden zijn en als ze vergund zijn, overeenkomstig dit besluit:
2.3.11. | 3° | | a) | | | injectie van water dat stoffen bevat ingevolge exploratie- en winningsactiviteiten van koolwaterstoffen of mijnbouw, en injectie van water om technische redenen, in geologische formaties waaruit koolwaterstoffen of andere stoffen zijn gewonnen, of in geologische formaties die van nature blijvend ongeschikt zijn voor andere doeleinden. Dergelijke injecties mogen geen andere stoffen bevatten dan die welke het gevolg zijn van de hierboven vermelde activiteiten
2.3.11. | 3° | | b) | | | herinjectie van uit mijnen en steengroeven gepompt grondwater of met civieltechnische bouw- of onderhoudswerkzaamheden geassocieerd grondwater
2.3.11. | 4° | | niet-verontreinigde bodem en niet-commercialiseerbare fracties oppervlaktedelfstoffen
2.3.11. | opmerking: De definities, vermeld in dit besluit onder “Afval van winningsindustrieën”, zijn ook van toepassing. Tot de hieronder vermelde voorzieningen worden dammen of andere structuren gerekend voor het bevatten, vasthouden, beperken of anderszins ondersteunen van een dergelijke voorziening, alsook, maar niet uitsluitend, afvalbergen en bekkens, maar met uitzondering van uitgravingen waarin afval wordt teruggeplaatst na extractie van het mineraal met het oog op rehabilitatie- en bouwdoeleinden.
2.3.11. | a) | | geen termijn voor afvalvoorzieningen van categorie A en voorzieningen voor in het afvalbeheersplan als gevaarlijk gekarakteriseerd afval | | | | | 1 | G,M,N,O | B | M2 | A
2.3.11. | b) | | een termijn van meer dan zes maanden voor voorzieningen voor gevaarlijk afval dat onverwacht wordt gegenereerd | | | | | 1 | G,M,N,O | B | M2 | A
2.3.11. | c) | | een termijn van meer dan één jaar voor voorzieningen voor niet-gevaarlijk niet-inert afval | | | | | 2 | G,M,N,O
2.3.11. | d) | | een termijn van meer dan drie jaar voor voorzieningen voor niet-gevaarlijk afval uit prospectie, afval uit de winning, de behandeling en de opslag van turf en inert afval | | | | | 2 | G,M,N,O
2.3.12. | dierenbegraafplaatsen | | | | | | | 2 | O,W | N
2.3.13. | opslag en behandeling met vochtige hitte en mechanische verkleining van infectieuze afvalstoffen met uitzondering van dierlijke bijproducten | | | | | | | 1 | G,O,M,T | A | M2 | O
2.3.14. | Andere dan onder rubriek 2.2.9, 2.3.6, 2.3.7 en 2.3.11 vallende ingrepen in een stortplaats | | | | | | | 1 | G,O,M | A | M2
2.4. | afvalbeheer in het kader van industriële emissies Voor rubriek 2.4.1 en 2.4.3, a) en b), wordt de capaciteit bepaald op dit rubrieksniveau en niet op het niveau van de onderliggende opsplitsing van die rubrieken. (Er kan een overlapping zijn met andere subrubrieken van rubriek 2.)
2.4.1. | de verwijdering of nuttige toepassing van gevaarlijke afvalstoffen met een capaciteit van meer dan 10 ton per dag door middel van een of meer van de volgende activiteiten:
| a) | biologische behandeling | | | | | | 1 | G,M,O,T,X | A | M1 | B,S
```

### flemish-vlarem-ii-1995 p-a46850660d3fb5606a479aa3 (context by lk-d3f9e0a5-bf0e-40eb-b1ae-f969b8d51c10)

```text
§ 10. Het proces-verbaal, vermeld in § 7, 8 en 9 dient door de toezichthoudende overheid te worden opgesteld binnen de 90 werkdagen na ontvangst van de vraag van de exploitant.
```

### flemish-vlarem-ii-1995 p-a141c62ce520c22f5603ea60 (cited by lk-d3f9e0a5-bf0e-40eb-b1ae-f969b8d51c10)

```text
ART. 5.2.5.1.1. (vanaf 2017-02-23)
Tenzij anders bepaald in de toepasselijke reglementeringen of in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit moeten de inrichtingen bedoeld in de rubriek 2.3.7, a) van de indelingslijst voldoen aan de door deze subafdeling vastgestelde milieuvoorwaarden.
In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kan worden afgeweken van de door deze afdeling vastgestelde milieuvoorwaarden op voorwaarde dat wordt voldaan aan de bepalingen van de Europese richtlijn 1999/31/EG van 26 april 1999 betreffende het storten van afvalstoffen.
```

### flemish-vlarem-ii-1995 p-c4bb227662c871635a9bdb4b (context by lk-d3f9e0a5-bf0e-40eb-b1ae-f969b8d51c10)

```text
ART. 5.2.5.5.1. (vanaf 2017-02-23)
In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kan worden opgelegd dat een installatie voor wielwassing, al of niet manueel te bedienen, aan de uitrit wordt geïnstalleerd. In bevestigend geval waakt de exploitant er over dat de wielwassing wordt uitgevoerd.
Het indringen van grondwater of afvloeiwater van naburige percelen wordt voorkomen. Dat kan gebeuren door het aanleggen van een kwelsloot rond de stortplaats of een drainagesysteem. De diepte en de plaats van de kwelsloot of de uitvoering van het drainagesysteem worden bepaald op basis van de hydrogeologische toestand van de vestigingsplaats zoals deze blijkt uit de hydrogeologische studie en/of het aanvraagdossier, en desgevallend nader in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit is bepaald.
```

### flemish-vlarem-ii-1995 p-6eb424741a9f3027c662b231 (context by lk-d3f9e0a5-bf0e-40eb-b1ae-f969b8d51c10)

```text
5.2.5.3.2.
5.2.5.3.2. (08/04/2024 - ...)
5.2.5.3.3.
5.2.5.3.3. (01/10/2019 - ...)
Subafdeling 5.2.5.4. Werkplan
5.2.5.4.1.
5.2.5.4.1. (20/09/2013 - ...)
5.2.5.4.2.
5.2.5.4.2. (... - ...)
5.2.5.4.3.
5.2.5.4.3. (... - ...)
5.2.5.4.4.
5.2.5.4.4. (... - ...)
5.2.5.4.5.
5.2.5.4.5. (... - ...)
5.2.5.4.6.
5.2.5.4.6. (... - ...)
Subafdeling 5.2.5.5. Inrichting, infrastructuur en afwerking van de stortplaats
5.2.5.5.1.
5.2.5.5.1. (23/02/2017 - ...)
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-159c6f8b2c506a1ff14ea4d7 (context by lk-d3f9e0a5-bf0e-40eb-b1ae-f969b8d51c10)

```text
- "stortplaatsgas": alle gassen die door de gestorte afvalstoffen worden gevormd;
- "eluaat": de oplossing die wordt verkregen door een doorsijpelingstest in het laboratorium;
- "afvalstoffen" : de afvalstoffen, vermeld in artikel 3, 1°, van het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, en de uitvoeringsbesluiten ervan. De definities, vermeld in het voormelde decreet en de uitvoeringsbesluiten ervan, gelden ook voor de toepassing van dit besluit;
- "collectief begraven van krengen van gezelschapsdieren" : alle andere begravingen van krengen van gezelschapsdieren dan de individuele begraving in de eigen tuin door de eigenaar van het kreng;
- "dierenbegraafplaats" : een plaats waar collectief krengen van gezelschapsdieren worden begraven;
- "ondergrondse opslag van afvalstoffen" : een permanente afvalopslagvoorziening in een diepe onderaardse ruimte zoals een zout- of kaliummijn;
- voertuigwrak: elk motorvoertuig dat een afvalstof is als vermeld in artikel 3, 1°, van het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen;
- geaccidenteerd motorvoertuig: elk motorvoertuig dat ten gevolge van een ongeval ernstige schade vertoont waardoor er een risico bestaat dat vloeistoffen lekken;
- afgedankt voertuig: elk voertuig als vermeld in artikel 1.2.1, § 3, 7°, van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen (VLAREMA), dat een afvalstof is als vermeld in artikel 3, 1°, van het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, en elk voertuig als vermeld in artikel 5.2.4.2 van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen (VLAREMA);
- recyclagepark: historisch gekend als containerpark. Een inrichting waar particulieren en eventueel ook bedrijven onder toezicht op vastgestelde dagen en uren bepaalde huishoudelijke afvalstoffen en eventueel met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen kunnen deponeren;
- minirecyclagepark: een vast recyclagepark waar kleine hoeveelheden huishoudelijke afvalstoffen of met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen aangebracht, ingezameld en opgeslagen worden;
VERBRANDINGSINRICHTINGEN VOOR AFVALSTOFFEN
- "as": de as van de verbranding van afvalstoffen, o.m. opgevangen als bodemas, roosteras, met uitzondering van vliegas;
- "vliegas": de fijne as van de verbranding van de afvalstoffen die wordt opgevangen bij de ontstoffing of een andere be-handeling van de afgassen.
VERBRANDINGS- EN MEEVERBRANDINGSINSTALLATIES VOOR AFVALSTOFFEN
- verbrandingsinstallatie: een vaste of mobiele technische eenheid of inrichting die specifiek bestemd is voor de thermische behandeling van afval, al dan niet met terugwinning van de geproduceerde verbrandingswarmte. Dit bevat onder meer de verbranding door oxidatie van afval alsmede andere thermische behandelingsprocessen zoals pyrolyse, vergassing en plasmaproces, voorzover de producten van de behandeling vervolgens worden verbrand.
- meeverbrandingsinstallatie: een vaste of mobiele installatie die in hoofdzaak bestemd is voor de opwekking van energie of de fabricage van materiële producten waarin afval als normale of aanvullende brandstof wordt gebruikt, of waarin afval thermisch wordt behandeld voor verwijdering door de verbranding door oxidatie van afval alsmede andere thermische behandelingsprocessen zoals pyrolyse, vergassing en plasmaproces voor zover de producten van de behandeling vervolgens worden verbrand .
- experimentele verbrandings- of meeverbrandingsinstallatie: een installatie die voor onderzoek, ontwikkeling en beproeving ter verbetering van het verbrandings- of meeverbrandingsproces van afvalstoffen wordt gebruikt. Het kan zowel een installatie betreffen die uitsluitend geëxploiteerd wordt voor experimenten, als een bestaande verbrandings- of meeverbrandingsinstallatie die gebruikt wordt voor één of meer experimenten;
- bestaande verbrandings-of meeverbrandingsinstallatie: een verbrandings- of meeverbrandingsinstallatie die vóór 28 december 2002 over een omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit beschikt en vóór 28 december 2002 in werking werd gesteld voor de verbranding of meeverbranding van afvalstoffen;
- nieuwe verbrandings- of meeverbrandingsinstallatie: een verbrandings- of meeverbrandingsinstallatie die op of na 28 december 2002 in werking wordt gesteld en over een omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit beschikt voor de verbranding of meeverbranding van afvalstoffen;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-cfef7a8f2323413e87bfb5a1 (cited by lk-d3f9e0a5-bf0e-40eb-b1ae-f969b8d51c10)

```text
- nominale capaciteit: de gezamenlijke verbrandingscapaciteit van de ovens waaruit de installatie bestaat, zoals berekend door de fabrikant en bevestigd door de exploitant, met inachtneming van in het bijzonder de calorische waarde van de afvalstoffen, uitgedrukt als de hoeveelheid afvalstoffen die per uur kan worden verbrand of meeverbrand;
- totale capaciteit: de nominale capaciteit per jaar berekend, rekening houdend met de calorische waarde van de afvalstoffen en de gemiddelde beschikbaarheid van de installatie. Deze totale capaciteit wordt bij voorkeur afgeleid uit het stookdiagram;
- residu: een vloeibaar of vast materiaal (met inbegrip van bodemas, slakken, vliegas en ketelas, vaste reactieproducten die ontstaan bij de gasreiniging, zuiveringsslib van de zuivering van afvalwater, afgewerkte katalysatoren en afgewerkte actieve kool) dat valt onder de omschrijving van afvalstoffen, zoals gedefinieerd in artikel 2 van het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen en dat wordt geproduceerd bij het verbrandings- of meeverbrandingsproces, de zuivering van afgassen of afvalwater of andere processen in de verbrandings- of meeverbrandingsinstallatie.
VERBRANDINGS- EN MEEVERBRANDINGSINSTALLATIES VOOR BIOMASSA-AFVAL
- bestaande verbrandings-of meeverbrandingsinstallatie voor biomassa-afval: een verbrandings- of meeverbrandings-installatie die vóór 28 december 2002 over een omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit beschikt en in werking werd gesteld voor de verbranding of meeverbranding van biomassa-afval;
- nieuwe verbrandings- of meeverbrandingsinstallatie voor biomassa-afval: een verbrandings- of meever-brandingsinstallatie die op of na 28 december 2002 in werking wordt gesteld en over een omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit beschikt voor de verbranding of meeverbranding van biomassa-afval;
- nominaal thermisch vermogen: de warmte-inhoud van de nominale hoeveelheid brandstof die per tijdseenheid kan worden toegevoerd aan een verbrandingsinstallatie of meeverbrandingsinstallatie, uitgedrukt in MW, en die is vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit voor de installatie in kwestie;
- « biomassa » : producten die bestaan uit plantaardig landbouw- of bosbouwmateriaal dat gebruikt kan worden als brandstof om de energetische inhoud ervan te benutten alsook biomassa-afval;
- « biomassa-afval » : de volgende afvalstoffen :
a) plantaardig afval van land- en bosbouw;
b) plantaardig afval van de levensmiddelenindustrie, als de opgewekte warmte wordt teruggewonnen;
c) vezelachtig plantaardig afval afkomstig van de productie van ruwe pulp en van de productie van papier uit pulp, als het op de plaats van productie wordt meeverbrand en de opgewekte warmte wordt teruggewonnen;
d) kurkafval;
e) onbehandeld of louter mechanisch behandeld houtafval;
f) niet-verontreinigd behandeld houtafval, dus uitgezonderd houtmateriaal dat ten gevolge van een behandeling met houtbeschermingsmiddelen of door het aanbrengen van een beschermingslaag, gehalogeneerde organische verbindingen of zware metalen kan bevatten. Dat is in het bijzonder het geval voor houtafval, afkomstig van bouw- en sloopafval;
-“verontreinigd behandeld houtafval”: houtafval dat ten gevolge van een behandeling met houtbeschermingsmiddelen of door het aanbrengen van een beschermingslaag, gehalogeneerde organische verbindingen of zware metalen kan bevatten. Dat is in het bijzonder het geval voor houtafval, afkomstig van bouw- en sloopafval;
DIERLIJK AFVAL
- "meelproduktie": hierbij wordt meestal het gescheiden materiaal geperst tot een perskoek, tenzij dit reeds vooraf is gebeurd; vervolgens wordt de perskoek/het meel gemalen en wordt voor distributie geschikt meel verkregen.
STORTPLAATSEN
- "stortplaats": een afvalverwijderingsterrein voor het storten van afvalstoffen op of in de bodem, met inbegrip van:
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-10f8f76dfc275523d7cd707a (cited by lk-d3f9e0a5-bf0e-40eb-b1ae-f969b8d51c10)

```text
- interne afvalstortplaatsen (d.w.z. waar een afvalproduct zijn eigen afval op de plaats van de productie verwijdert, en
- een terrein dat permanent (d.w.z. meer dan een jaar lang) wordt gebruikt voor de tijdelijke opslag, maar met uitsluiting van:
- voorzieningen waar afvalstoffen worden uitgeladen ter voorbereiding van verder transport voor terugwinning, behandeling of verwijdering elders, en
- van opslag van afval voorafgaand aan terugwinning of behandeling voor een periode van in de regel minder dan drie jaar, of
- van opslag van afvalstoffen voorafgaand aan verwijdering, voor een periode van minder dan een jaar.
- "monostortplaats": elke stortplaats waar een bepaalde afvalstof die in grote hoeveelheden ontstaat afzonderlijk wordt gestort;
- "stortvak": genummerd onderdeel van het totale beschikbare stortvolume;
- "stortzone": zone van de stortplaats waar de stort- en verdichtingsactiviteiten geschieden en waar de afvalstoffen in de loop van de werkdag niet hoeven afgedekt te worden;
- "stortfront": breedte van de stortzone waar de aflaadactiviteiten van afvalstoffen geschieden;
- "afsluitlaag": laag op bodem en wanden van de stortplaats die het doorsijpelen van percolaat naar bodem en grondwater moet verhinderen;
- "afdichtlaag": laag aangebracht op een stortvak waar de stortactiviteiten definitief beëindigd zijn en die het binnen-dringen van water in de gestorte afvalstoffen moet beletten;
- "eindafdek": laag aangebracht op een stortvak boven op de afdichtlaag bij de definitieve beindiging van de stortactivi-teiten;
- "percolaat": iedere vloeistof die door de gestorte afvalstoffen sijpelt en afkomstig is uit de stortplaats of zich daarin bevindt;
- "steekvast" (inzake slibvormige afvalstoffen): voldoende ontwaterd zodat de betreedbaarheid en de stabiliteit van de stortplaats nooit in het gedrang komen;
- "solidificatie": fysico-chemische behandeling waarbij de in de afvalstof aanwezige gevaarlijke stoffen worden ge-mmobiliseerd via chemische of fysico-chemische omlegging;
- "openbare stortplaats": iedere stortplaats die krachtens het Afvalstoffenplan een openbare functie heeft;
- "stortdijken": dijken die de stortplaats begrenzen;
"dijkbelopen": schuine gedeelten (taluds) van de dijken;
binnenbeloop: talud aan de zijde waar gestort wordt;
buitenbeloop: talud aan de zijde van de omliggende percelen;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-624daf98c9489a69537fac4b (cited by lk-d3f9e0a5-bf0e-40eb-b1ae-f969b8d51c10)

```text
"dijkkruin": bovenste horizontale gedeelte van de dijk tussen binnen- en buitenbeloop;
- "exploitatiefase": periode gedurende de welke de stortplaats wordt uitgebaat met inbegrip van de definitieve afwerking van de stortplaats;
- "nazorgfase": periode volgend op de exploitatiefase.
DECONTAMINATIE VAN INFECTUEUS AFVAL(subafdeling 5.2.2.13)
1° "decontaminatie" : het proces waarbij de belading met micro-organismen op infectieuze afvalstoffen wordt teruggebracht tot een niveau waar de kans op besmetting voldoende klein wordt geacht. In het kader van decontaminatie van infectieuze afvalstoffen gaat het om de behandeling van dat afval met verzadigde vochtige hitte;
2° "vochtige hitte" : opwarming van afval met behulp van verzadigde stoom, een agens dat zijn warmte op een efficiëntere wijze afgeeft aan de afvalstoffen dan droge lucht;
3° "shredder" : toestel dat afvalstoffen verkleint tot ze een gewenste grootte hebben bereikt;
4° "verkleining" : proces waarbij afvalstoffen mechanisch worden verkleind;
5° "decontaminatieproces" : geheel van alle stappen die nodig zijn om afvalstoffen te decontamineren, vanaf de belading van het toestel tot en met de ontlading van het toestel, met inbegrip van de mechanische verkleining van de afvalstoffen;
6° "decontaminatiefase" : de fase van het decontaminatieproces waarin met behulp van verzadigde stoom de procestemperatuur minstens gelijk aan de doeltemperatuur wordt gehouden;
7° "decontaminatieprogramma" : set van procesparameters en vooropgestelde tijdsduur die de afvalstoffen moeten doorbrengen in de decontaminatiefase;
8° "decontaminatiecyclus" : één enkele uitvoering van het decontaminatieproces;
9° "decontaminatie-installatie" : het volledige toestel dat instaat voor het decontaminatieproces, inclusief toebehoren dat noodzakelijk is om risico's voor mens en milieu toe te beperken, zoals shredders, filters, en dergelijke;
10° "infectieus" : de stoffen en preparaten die levensvatbare micro-organismen of hun toxinen bevatten, waarvan bekend is of waarvan sterk wordt vermoed dat ze ziekten bij de mens of bij andere levende organismen veroorzaken.
DEFINITIES ASBESTBEHEERSING
(Hoofdstukken 2.6, 4.7 en 6.4)
- "asbest": de vezelachtige silicaten actinoliet, amosiet (bruin asbest), anthofylliet, chrysotiel (wit asbest), crocidoliet (blauw asbest) en tremoliet;
- "ruw asbest": het produkt verkregen bij een eerste verbrijzeling van asbesthoudend gesteente;
- « Hechtgebonden asbest » : asbestcement, asbesthoudende vloertegels en vloerbekledingen, asbesthoudende bitumen en roofingproducten en asbesthoudende pakkingen en dichtingen waarvan het bindmiddel bestaat uit cement, bitumen, kunststof of lijm;
- « Niet hechtgebonden asbest » : alle andere asbesthoudende materialen;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-e3d742ec1ab40b8a78082527 (context by lk-d3f9e0a5-bf0e-40eb-b1ae-f969b8d51c10)

```text
- "gebruik van asbest": werkzaamheden waarbij per jaar een hoeveelheid van meer dan 100 kg ruwe asbest wordt behandeld en die betrekking hebben op:
a) de produktie van ruw asbest uit asbest-houdend gesteente met uitzondering van alle procédé's die rechtstreeks verbonden zijn met het winnen van het gesteente; en/of
b) de vervaardiging en industriële afwerking van produkten die ruwe asbest bevatten, zoals asbestfrictiemateriaal, asbestfilters, asbestweefsels, asbestpapier en -karton, koppelings-, dichtings-, verpakkings- en verstevigingsmateriaal van asbest, vloerbedekkingen van asbest en asbesthoudende vulmiddelen;
- "werken met asbesthoudende produkten": andere werkzaamheden dan gebruik van asbest, ten gevolge waarvan asbest in het milieu terecht kan komen.
DEFINITIES BEDEKKINGSMIDDELEN
(Hoofdstuk 5.4.)
- "verf of lak": bereidingen met inbegrip van alle componenten nodig voor het aanbrengen ervan, die in een continue laag op een voorwerp worden aangebracht om daaraan een decoratief, beschermend of ander functioneel effect te verlenen;
- "organische oplosmiddelen": iedere organische stof die bij een temperatuur van 293,15 °K een dampdruk heeft van 0,133 kPa of hoger, of die onder de specifieke gebruiksomstandigheden een overeenkomstige vluchtigheid heeft, en die:
- ofwel afzonderlijk of in combinatie met andere agentia gebruikt wordt om grondstoffen, produkten, of afvalstoffen op te lossen;
- ofwel als een reinigingsprodukt gebruikt wordt om verontreinigende stoffen op te lossen of als een oplossend pro-dukt of als een dispersiemedium of als een viscositeitsregelend produkt, of als een weekmaker of als een bewaarmiddel;
- "voorbehandeling": het verwijderen van vuil, olie en vet, hamerslag, gloei-, wals- of lashuid, roest of andere corrosie-produkten, oude laklagen, enz. van voorwerpen die moeten worden geverfd, gelakt of vernist;
- "mechanische voorbehandeling": voorbehandeling op mechanische wijze zoals bikken, borstelen, schuren en (pneumatisch, werp- of nat)stralen;
- "thermische voorbehandeling": voorbehandeling door het afbranden of het vlamstralen;
- "chemische voorbehandeling":
a) het chemisch reinigen met:
- een alkalisch ontvettingsmiddel in ontvettingsbaden, in sproeitunnels of met een stoomstraal;
- organische oplosmiddelen in dompelbakken, sproeitunnels, met de hand of in dampontvettingstoestellen;
- emulsies of met produkten die tijdens het reinigen emulsies vormen;
b) het beitsen om oxyden of een walshuid te verwijderen;
c) het aanbrengen van anorganische conversielagen gevormd door inwerking van chemische stoffen waarbij het metaal zelf aan de deklaag meewerkt;
```

### flemish-vlarem-ii-1995 p-b688eab79a6e7d09f805dff6 (context by lk-d3f9e0a5-bf0e-40eb-b1ae-f969b8d51c10)

```text
ART. 5.2.4.5.4. (vanaf 2013-09-20)
```

### flemish-vlarem-ii-1995 p-55fb1f2f63dc6b839fae3466 (cited by lk-d3f9e0a5-bf0e-40eb-b1ae-f969b8d51c10)

```text
§ 1. De periode van nazorg voor een categorie 1, 2 en 3 stortplaats bedraagt ten minste 30 jaar. De periode van nazorg vangt aan op datum van het proces-verbaal van de toezichthouder houdende vaststelling van de definitieve afwerking van de stortplaats. De vergunningverlenende overheid kan de periode van nazorg verlengen op verzoek van de toezichthoudende overheid of van de Openbare Vlaamse Afvalstoffenmaatschappij en op basis van de evolutie van de grondwaterkwaliteit, het gedrag van de stortplaats, zetting, de vorming van percolaat of stortgassen, of andere gebeurtenissen die een nadelige invloed op het milieu hebben.
```

### flemish-vlarem-ii-1995 p-5bd70ce325f0b210fcd56147 (context by lk-d3f9e0a5-bf0e-40eb-b1ae-f969b8d51c10)

```text
§ 2. De nazorgactiviteiten omvatten minstens volgende punten:
1. de instandhouding en het onderhoud van volgende infrastructuur:
- de omheining en toegangspoorten;
- de wegenis op het afgewerkte terrein;
2. het beheer van de begroeiing;
3. de regelmatige controle van de toestand van de afwerkingslagen, stortdijken en taluds met het oog op nagaan van eventuele zettingen en erosie, met inbegrip van eventuele herstelwerkzaamheden;
4. de instandhouding en het onderhoud van de drainagesystemen met inbegrip van het afpompen en het zuiveren van het nog gevormde percolaat;
5. de instandhouding, het onderhoud en de uitbating van de ontgassingsinfrastructuur, met inbegrip van de gasfakkel;
6. de instandhouding en het onderhoud van de meetputten voor grondwater met inbegrip van het uitvoeren van de in de vergunning opgelegde controles en metingen;
7. de jaarlijkse rapportering zoals opgelegd in de vergunning.
```

### flemish-vlarem-ii-1995 p-c2e5f27ad3b90a8dd390467e (context by lk-d3f9e0a5-bf0e-40eb-b1ae-f969b8d51c10)

```text
- "stortplaatsgas": alle gassen die door de gestorte afvalstoffen worden gevormd;
- "eluaat": de oplossing die wordt verkregen door een doorsijpelingstest in het laboratorium;
- "afvalstoffen" : de afvalstoffen, vermeld in artikel 3, 1°, van het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, en de uitvoeringsbesluiten ervan. De definities, vermeld in het voormelde decreet en de uitvoeringsbesluiten ervan, gelden ook voor de toepassing van dit besluit;
- "collectief begraven van krengen van gezelschapsdieren" : alle andere begravingen van krengen van gezelschapsdieren dan de individuele begraving in de eigen tuin door de eigenaar van het kreng;
- "dierenbegraafplaats" : een plaats waar collectief krengen van gezelschapsdieren worden begraven;
- "ondergrondse opslag van afvalstoffen" : een permanente afvalopslagvoorziening in een diepe onderaardse ruimte zoals een zout- of kaliummijn;
- voertuigwrak: elk motorvoertuig dat een afvalstof is als vermeld in artikel 3, 1°, van het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen;
- geaccidenteerd motorvoertuig: elk motorvoertuig dat ten gevolge van een ongeval ernstige schade vertoont waardoor er een risico bestaat dat vloeistoffen lekken;
- afgedankt voertuig: elk voertuig als vermeld in artikel 1.2.1, § 3, 7°, van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen (VLAREMA), dat een afvalstof is als vermeld in artikel 3, 1°, van het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, en elk voertuig als vermeld in artikel 5.2.4.2 van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen (VLAREMA);
- recyclagepark: historisch gekend als containerpark. Een inrichting waar particulieren en eventueel ook bedrijven onder toezicht op vastgestelde dagen en uren bepaalde huishoudelijke afvalstoffen en eventueel met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen kunnen deponeren;
- minirecyclagepark: een vast recyclagepark waar kleine hoeveelheden huishoudelijke afvalstoffen of met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen aangebracht, ingezameld en opgeslagen worden;
VERBRANDINGSINRICHTINGEN VOOR AFVALSTOFFEN
- "as": de as van de verbranding van afvalstoffen, o.m. opgevangen als bodemas, roosteras, met uitzondering van vliegas;
- "vliegas": de fijne as van de verbranding van de afvalstoffen die wordt opgevangen bij de ontstoffing of een andere be-handeling van de afgassen.
VERBRANDINGS- EN MEEVERBRANDINGSINSTALLATIES VOOR AFVALSTOFFEN
- verbrandingsinstallatie: een vaste of mobiele technische eenheid of inrichting die specifiek bestemd is voor de thermische behandeling van afval, al dan niet met terugwinning van de geproduceerde verbrandingswarmte. Dit bevat onder meer de verbranding door oxidatie van afval alsmede andere thermische behandelingsprocessen zoals pyrolyse, vergassing en plasmaproces, voorzover de producten van de behandeling vervolgens worden verbrand.
- meeverbrandingsinstallatie: een vaste of mobiele installatie die in hoofdzaak bestemd is voor de opwekking van energie of de fabricage van materiële producten waarin afval als normale of aanvullende brandstof wordt gebruikt, of waarin afval thermisch wordt behandeld voor verwijdering door de verbranding door oxidatie van afval alsmede andere thermische behandelingsprocessen zoals pyrolyse, vergassing en plasmaproces voor zover de producten van de behandeling vervolgens worden verbrand .
- experimentele verbrandings- of meeverbrandingsinstallatie: een installatie die voor onderzoek, ontwikkeling en beproeving ter verbetering van het verbrandings- of meeverbrandingsproces van afvalstoffen wordt gebruikt. Het kan zowel een installatie betreffen die uitsluitend geëxploiteerd wordt voor experimenten, als een bestaande verbrandings- of meeverbrandingsinstallatie die gebruikt wordt voor één of meer experimenten;
- bestaande verbrandings-of meeverbrandingsinstallatie: een verbrandings- of meeverbrandingsinstallatie die vóór 28 december 2002 over een omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit beschikt en vóór 28 december 2002 in werking werd gesteld voor de verbranding of meeverbranding van afvalstoffen;
- nieuwe verbrandings- of meeverbrandingsinstallatie: een verbrandings- of meeverbrandingsinstallatie die op of na 28 december 2002 in werking wordt gesteld en over een omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit beschikt voor de verbranding of meeverbranding van afvalstoffen;
```

### flemish-vlarem-ii-1995 p-45dc20f17f0d1c3ad87eb4dc (cited by lk-d3f9e0a5-bf0e-40eb-b1ae-f969b8d51c10)

```text
- nominale capaciteit: de gezamenlijke verbrandingscapaciteit van de ovens waaruit de installatie bestaat, zoals berekend door de fabrikant en bevestigd door de exploitant, met inachtneming van in het bijzonder de calorische waarde van de afvalstoffen, uitgedrukt als de hoeveelheid afvalstoffen die per uur kan worden verbrand of meeverbrand;
- totale capaciteit: de nominale capaciteit per jaar berekend, rekening houdend met de calorische waarde van de afvalstoffen en de gemiddelde beschikbaarheid van de installatie. Deze totale capaciteit wordt bij voorkeur afgeleid uit het stookdiagram;
- residu: een vloeibaar of vast materiaal (met inbegrip van bodemas, slakken, vliegas en ketelas, vaste reactieproducten die ontstaan bij de gasreiniging, zuiveringsslib van de zuivering van afvalwater, afgewerkte katalysatoren en afgewerkte actieve kool) dat valt onder de omschrijving van afvalstoffen, zoals gedefinieerd in artikel 2 van het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen en dat wordt geproduceerd bij het verbrandings- of meeverbrandingsproces, de zuivering van afgassen of afvalwater of andere processen in de verbrandings- of meeverbrandingsinstallatie.
VERBRANDINGS- EN MEEVERBRANDINGSINSTALLATIES VOOR BIOMASSA-AFVAL
- bestaande verbrandings-of meeverbrandingsinstallatie voor biomassa-afval: een verbrandings- of meeverbrandings-installatie die vóór 28 december 2002 over een omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit beschikt en in werking werd gesteld voor de verbranding of meeverbranding van biomassa-afval;
- nieuwe verbrandings- of meeverbrandingsinstallatie voor biomassa-afval: een verbrandings- of meever-brandingsinstallatie die op of na 28 december 2002 in werking wordt gesteld en over een omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit beschikt voor de verbranding of meeverbranding van biomassa-afval;
- nominaal thermisch vermogen: de warmte-inhoud van de nominale hoeveelheid brandstof die per tijdseenheid kan worden toegevoerd aan een verbrandingsinstallatie of meeverbrandingsinstallatie, uitgedrukt in MW, en die is vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit voor de installatie in kwestie;
- « biomassa » : producten die bestaan uit plantaardig landbouw- of bosbouwmateriaal dat gebruikt kan worden als brandstof om de energetische inhoud ervan te benutten alsook biomassa-afval;
- « biomassa-afval » : de volgende afvalstoffen :
a) plantaardig afval van land- en bosbouw;
b) plantaardig afval van de levensmiddelenindustrie, als de opgewekte warmte wordt teruggewonnen;
c) vezelachtig plantaardig afval afkomstig van de productie van ruwe pulp en van de productie van papier uit pulp, als het op de plaats van productie wordt meeverbrand en de opgewekte warmte wordt teruggewonnen;
d) kurkafval;
e) onbehandeld of louter mechanisch behandeld houtafval;
f) niet-verontreinigd behandeld houtafval, dus uitgezonderd houtmateriaal dat ten gevolge van een behandeling met houtbeschermingsmiddelen of door het aanbrengen van een beschermingslaag, gehalogeneerde organische verbindingen of zware metalen kan bevatten. Dat is in het bijzonder het geval voor houtafval, afkomstig van bouw- en sloopafval;
-“verontreinigd behandeld houtafval”: houtafval dat ten gevolge van een behandeling met houtbeschermingsmiddelen of door het aanbrengen van een beschermingslaag, gehalogeneerde organische verbindingen of zware metalen kan bevatten. Dat is in het bijzonder het geval voor houtafval, afkomstig van bouw- en sloopafval;
DIERLIJK AFVAL
- "meelproduktie": hierbij wordt meestal het gescheiden materiaal geperst tot een perskoek, tenzij dit reeds vooraf is gebeurd; vervolgens wordt de perskoek/het meel gemalen en wordt voor distributie geschikt meel verkregen.
STORTPLAATSEN
- "stortplaats": een afvalverwijderingsterrein voor het storten van afvalstoffen op of in de bodem, met inbegrip van:
```

### flemish-vlarem-ii-1995 p-777020df381d12ddd1a46b58 (context by lk-d3f9e0a5-bf0e-40eb-b1ae-f969b8d51c10)

```text
- interne afvalstortplaatsen (d.w.z. waar een afvalproduct zijn eigen afval op de plaats van de productie verwijdert, en
- een terrein dat permanent (d.w.z. meer dan een jaar lang) wordt gebruikt voor de tijdelijke opslag, maar met uitsluiting van:
- voorzieningen waar afvalstoffen worden uitgeladen ter voorbereiding van verder transport voor terugwinning, behandeling of verwijdering elders, en
- van opslag van afval voorafgaand aan terugwinning of behandeling voor een periode van in de regel minder dan drie jaar, of
- van opslag van afvalstoffen voorafgaand aan verwijdering, voor een periode van minder dan een jaar.
- "monostortplaats": elke stortplaats waar een bepaalde afvalstof die in grote hoeveelheden ontstaat afzonderlijk wordt gestort;
- "stortvak": genummerd onderdeel van het totale beschikbare stortvolume;
- "stortzone": zone van de stortplaats waar de stort- en verdichtingsactiviteiten geschieden en waar de afvalstoffen in de loop van de werkdag niet hoeven afgedekt te worden;
- "stortfront": breedte van de stortzone waar de aflaadactiviteiten van afvalstoffen geschieden;
- "afsluitlaag": laag op bodem en wanden van de stortplaats die het doorsijpelen van percolaat naar bodem en grondwater moet verhinderen;
- "afdichtlaag": laag aangebracht op een stortvak waar de stortactiviteiten definitief beëindigd zijn en die het binnen-dringen van water in de gestorte afvalstoffen moet beletten;
- "eindafdek": laag aangebracht op een stortvak boven op de afdichtlaag bij de definitieve beindiging van de stortactivi-teiten;
- "percolaat": iedere vloeistof die door de gestorte afvalstoffen sijpelt en afkomstig is uit de stortplaats of zich daarin bevindt;
- "steekvast" (inzake slibvormige afvalstoffen): voldoende ontwaterd zodat de betreedbaarheid en de stabiliteit van de stortplaats nooit in het gedrang komen;
- "solidificatie": fysico-chemische behandeling waarbij de in de afvalstof aanwezige gevaarlijke stoffen worden ge-mmobiliseerd via chemische of fysico-chemische omlegging;
- "openbare stortplaats": iedere stortplaats die krachtens het Afvalstoffenplan een openbare functie heeft;
- "stortdijken": dijken die de stortplaats begrenzen;
"dijkbelopen": schuine gedeelten (taluds) van de dijken;
binnenbeloop: talud aan de zijde waar gestort wordt;
buitenbeloop: talud aan de zijde van de omliggende percelen;
```

### flemish-vlarem-ii-1995 p-27e88419b2eb1cd22dae86f2 (context by lk-e8e9ccdb-c348-4429-b339-e048b8d51c20)

```text
ART. 5.2.5.3.1. (vanaf 2009-07-25)
Deze subafdeling beschrijft de criteria voor het aanvaarden van baggerspecie in elke stortplaatscategorie.
In bepaalde gevallen zijn maximaal driemaal zo hoge grenswaarden toegestaan voor de specifieke parameters, vermeld in deze subafdeling, als aan de volgende twee voorwaarden is voldaan :
1° dit is bepaald in de afvalspecifieke vergunning voor de ontvangende stortplaats, waarbij rekening wordt gehouden met de kenmerken van de stortplaats en haar omgeving;
2° de emissies (inclusief percolaat) van de stortplaats, rekening houdend met de grenswaarden voor die specifieke parameters, vermeld in dit deel, zullen, op basis van een risicoanalyse, geen extra risico voor het milieu opleveren.
De voorziene toelating, van maximaal driemaal zo hoge grenswaarden, vermeld in het tweede lid, geldt niet voor :
- opgeloste organische koolstof ("Dissolved Organic Carbon" of "DOC"), vermeld in artikel 5.2.5.3.2, § 2, en in artikel 5.2.5.3.3;
- totaal organische koolstof ("Total Organic Carbon" of "TOC"), vermeld in artikel 5.2.5.3.3;
- pH, vermeld in artikel 5.2.5.3.3;
- gewichtsverlies bij gloeien ("Loss on Ignition" of "LOI"), vermeld in artikel 5.2.5.3.3.
```

### flemish-vlarem-ii-1995 p-e8e9ccdbc3482429f339e048 (cited by lk-e8e9ccdb-c348-4429-b339-e048b8d51c20)

```text
ART. 5.4.3.2.1. (vanaf 2009-09-07)
De bepalingen van deze subafdeling gelden met behoud van de toepassing van de bepalingen van subafdeling 5.4.3.1 en hoofdstuk 5.59. Ze zijn van toepassing op de inrichtingen, vermeld in subrubriek 59.3, 2°, van de indelingslijst. Ze zijn tevens van toepassing op de inrichtingen, vermeld in subrubriek 4.3, voor zover er de activiteit « aanbrengen van een coating op voertuigen of een deel daarvan als onderdeel van de reparatie, de bescherming of de decoratie van voertuigen buiten de fabriek » wordt uitgeoefend. De bepalingen van deze subafdeling gelden niet als de spuitactiviteiten rechtstreeks gekoppeld zijn aan de productie van nieuwe voertuigen binnen dezelfde inrichting.
```

### flemish-vlarem-ii-1995 p-3649200ba22cc5b5e8e6d832 (context by lk-e8e9ccdb-c348-4429-b339-e048b8d51c20)

```text
ART. 5.4.3.2.5. (vanaf 2009-09-07)
Voor de activiteit « aanbrengen van een coating op voertuigen of een deel daarvan als onderdeel van de reparatie, de bescherming of de decoratie van voertuigen buiten de fabriek » geldt artikel 5.4.3.2.3, § 4, pas vanaf 1 januari 2010.
```

### flemish-vlarem-ii-1995 p-dbb91123f49de3b3af9b78c6 (context by lk-e8e9ccdb-c348-4429-b339-e048b8d51c20)

```text
ART. 5.3.2.2. (vanaf )
Voor de lozingen van bedrijfsafval­wa­ters in openbare riolering dienen ze vóór de lozing in een opvang­sys­teem of in een afval­wa­ter­behan­delings­in­stal­latie voor stede­lijk afval­water tenmin­ste een zo­danige voorbe­hande­ling te hebben onder­gaan als nodig is om, on­verminderd de emissie­grens­waarden die door dit regle­ment zijn opgelegd:
1° de gezondheid te beschermen van het personeel dat werkzaam is bij de opvangsystemen en de afval­water­behandelingsinstalla­ties;
2° ervoor te zorgen dat het opvangsysteem, de afval­waterbehan­de­lingsinstalla­tie en de bijhorende appara­tuur niet worden beschadigd;
3° ervoor te zorgen dat de werking van de afvalwa­ter­behande­lingsinstallatie en de zuivering van het slib niet worden gehinderd;
4° ervoor te zorgen dat lozingen uit de afvalwater­zui­verings­installaties geen nadelige invloed op het milieu hebben of verhinderen dat de ontvangende wateren aan de door dit regle­ment voorgeschreven milieu­kwaliteits­doelstellin­gen voldoen;
5° ervoor te zorgen dat slib op een uit milieu-oog­punt verant­woorde wijze veilig kan worden afge­voerd.
```

### flemish-vlarem-ii-1995 p-6b41eed069b5a47e27bb2daf (cited by lk-e8e9ccdb-c348-4429-b339-e048b8d51c20)

```text
ART. 5.4.1.1. (vanaf )
De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in de rubrieken 4 en 21 van de indelingslijst, zoals nader gepreciseerd in de hierna volgende afdelingen. De bepalingen van dit hoofdstuk zijn niet van toepassing op de drooginstallaties die een integrerend deel uitmaken van de spuitcabine met als enig doel het drogingsproces te activeren en waarvan de objecttemperatuur de 100°C niet overschrijdt.
```

### flemish-vlarem-ii-1995 p-65b8aee2c5415ac26efb8617 (context by lk-e8e9ccdb-c348-4429-b339-e048b8d51c20)

```text
ART. 5.4.2.4. (vanaf )
Onverminderd de verbodsbepalingen van artikel 5.4.1.3., § 2 is het berei­den van loodwit onder­wor­pen aan de volgende voorwaar­den:
1° het smelten van het lood moet gebeuren in een afzonderlijk uit­slui­tend daartoe bestemd lokaal; de smeltverrichtin­gen mogen uitslui­tend gebeuren onder een mechani­sche rookvang die de dampen en nevels naar een filterinstal­latie afvoert; tij­dens het aftappen van het gesmolten lood moet de opening in deze rook­vang beperkt zijn tot het voor de uitvoe­ring van de ver­rich­tin­gen strikt nood­zake­lijke; deze opening moet verder maximaal volledig gesloten worden gehouden;
2° de nodige maatregelen dienen getroffen om te ver­mijden dat het wegnemen van de roosters, de plaatjes of de mest het minste stof zou veroorzaken; indien nodig zullen deze roos­ters, plaatjes of elk mestbed hiertoe op voldoen­de wijze bevochtigd wor­den;
3° het manueel afkloppen, afbijten en zeven is ver­bo­den; vanaf het afbijten van de roosters tot na het einde van het verbrij­zelen met water, moet het lood­wit volledig machinaal worden gemanipu­leerd;
4° de loodwitbroodjes moeten machinaal verbrijzeld worden en de verbrijzel-, maal- en builtoestellen dienen derwijze opge­steld dat het loodwit automatisch van het een in het ander toestel komt; deze toestellen dienen eveneens in een afzonder­lijk uitsluitend daar­toe be­stemd lokaal opgesteld; de niet in het water gedompel­de machina­le bijt- of verbrijzeltoestellen alsmede de maal- en buil­toestellen moeten voorzien zijn van goed dicht­ge­sloten metalen bekledingen welke verbonden zijn met een voldoende krachtige stofafzuigingsin­stalla­tie, derwij­ze geplaatst dat de emissies van loodhou­dend stof naar een filter­installa­tie worden afgevoerd; voor­melde toe­stel­len mogen slechts geopend worden na volledige neerslag van het poeder­ach­tige stof;
5° het verpakken van droog loodwit mag uitsluitend machinaal gebeuren en moet derwijze geschieden dat hoege­naamd geen stof kan ontsnappen;
6° het loodwitpoeder mag enkel machinaal in de laad­trechter van de pletma­chine met olie gebracht wor­den, derwijze dat er hoegenaamd geen stof kan ont­staan; deze trechter dient voor­zien van een bekle­ding verbon­den met een stofafzuigingsinstal­la­tie aangeslo­ten op een filter­installatie;
7° het mengen van het droog lood met de olie alsook de eerste ver­brij­zelverrichtin­gen moeten in een vol­komen dicht gesloten toestel ge­schieden; vanuit dit toestel moet de loodwitdeeg automa­tisch naar de ver­schillende pletrollen worden gevoerd.
```

### flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03 p-e589999519d0f5401ab02d14 (context by lk-e8e9ccdb-c348-4429-b339-e048b8d51c20)

```text
59.1.3.1. | 2° | | | met een jaarlijks oplosmiddelverbruik van meer dan 25 ton | 1 | | A | M2 | B
59.1.3.2. | inrichtingen voor lamineren, samenhangend met een drukproces: de samenhechting van twee of meer flexibele materialen tot een laminaat
59.1.3.2. | 1° | | | met een jaarlijks oplosmiddelverbruik van 15 ton tot en met 25 ton | 2 | | | | A
59.1.3.2. | 2° | | | met een jaarlijks oplosmiddelverbruik van meer dan 25 ton | 1 | | A | M2 | B
59.1.3.3. | inrichtingen voor rotatiediepdruk: een drukactiviteit, waarbij wordt gebruikgemaakt van een cilindrische beelddrager, waarop de drukkende delen lager liggen dan de niet-drukkende delen, en vloeibare inkt die door verdamping droogt. De napjes worden met inkt gevuld en het overschot wordt van de niet-drukkende delen verwijderd voor het te bedrukken oppervlak contact met de cilinder maakt en de inkt uit de napjes trekt. Het gaat om andere inrichtingen dan de inrichtingen, vermeld in subrubriek 59.1.2.
59.1.3.3. | 1° | | | met een jaarlijks oplosmiddelverbruik van 15 ton tot en met 25 ton | 2 | | | | A
59.1.3.3. | 2° | | | met een jaarlijks oplosmiddelverbruik van meer dan 25 ton | 1 | | A | M2 | B
59.1.3.4. | inrichtingen voor rotatiezeefdruk: een rotatiedrukactiviteit waarbij de inkt door een poreuze beelddrager wordt geperst, waarbij de drukkende delen open zijn en het niet-drukkende deel wordt afgedekt, en zo op het te bedrukken oppervlak wordt gebracht, waarbij wordt gebruikgemaakt van vloeibare inkt die uitsluitend door verdamping droogt. Bij een rotatief drukproces wordt het te bedrukken materiaal niet als aparte vellen maar van een rol in de machine gebracht.
59.1.3.4. | 1° | | | met een jaarlijks oplosmiddelverbruik van 15 ton tot en met 25 ton | 2 | | | | A
59.1.3.4. | 2° | | | met een jaarlijks oplosmiddelverbruik van meer dan 25 ton | 1 | | A | M2 | B
59.1.3.5. | inrichtingen voor rotatiezeefdruk, zoals in rubriek 59.1.3.4 met als beelddrager textiel of karton
59.1.3.5. | 1° | | | met een jaarlijks oplosmiddelverbruik van meer dan 30 ton | 1 | | A | M2 | B
59.1.3.6. | Inrichtingen voor lakken: een proces waarbij een lak of een kleefstof, om later het verpakkingsmateriaal af te sluiten, op een flexibel materiaal wordt aangebracht
59.1.3.6. | 1° | | | met een jaarlijks oplosmiddelverbruik van 15 ton tot en met 25 ton | 2 | | | | A
59.1.3.6. | 2° | | | met een jaarlijks oplosmiddelverbruik van meer dan 25 ton | 1 | | A | M2 | B
59.2. | oppervlaktereiniging Alle activiteiten, met uitzondering van chemisch reinigen, waarbij organische oplosmiddelen worden gebruikt om verontreiniging van het oppervlak van materialen te verwijderen, met inbegrip van ontvetting. Een uit meer dan een stap bestaande reinigingsactiviteit die niet wordt onderbroken door een andere stap, wordt als één oppervlaktereinigingsactiviteit beschouwd. Deze activiteit betreft niet het reinigen van apparatuur, maar het reinigen van het oppervlak van producten.
59.2.1. | oppervlaktereiniging die gebruikmaakt van de stoffen, vermeld in artikel 5.59.2.2, §1 en §3, van dit besluit
59.2.1. | 1° | | | met een jaarlijks oplosmiddelverbruik van 1 ton tot en met 5 ton | 2 | | | | B
59.2.1. | 2° | | | met een jaarlijks oplosmiddelverbruik van meer dan 5 ton | 1 | | A | M2 | B
59.2.2. | oppervlaktereiniging die niet gebruikmaakt van de stoffen, vermeld in artikel 5.59.2.2, §1 en §3, van dit besluit
```

### flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03 p-37c7ca19bfb27e376a197f9e (cited by lk-e8e9ccdb-c348-4429-b339-e048b8d51c20)

```text
59.2.2. | 1° | | | met een jaarlijks oplosmiddelverbruik van 2 ton tot en met 10 ton | 2 | | | | B
59.2.2. | 2° | | | met een jaarlijks oplosmiddelverbruik van meer dan 10 ton | 1 | | A | M2 | B
59.3. | overspuiten van voertuigen alle industriële of commerciële activiteiten en daarmee verband houdende ontvettingsactiviteiten waaronder: | | | | 3 | | | | A
59.3. | 1° | | | het aanbrengen van de oorspronkelijke coating op voertuigen, of een deel daarvan, met voor het overspuiten gebruikelijke coatings op een andere plaats dan de oorspronkelijke fabricagelijn
59.3. | 2° | | | het aanbrengen van een coating op aanhangwagens (met inbegrip van opleggers), gedefinieerd als categorie O in artikel 1, §1, 3°, van het koninklijk besluit van 15 maart 1968 houdende algemeen reglement op de technische eisen waaraan de auto’s, hun aanhangwagens, hun onderdelen en hun veiligheidstoebehoren moeten voldoen
59.4. | Bandlakken elke activiteit waarbij band van staal, roestvrij staal, bekleed staal, koperlegeringen of aluminiumband in een continu procedé wordt bekleed met een filmvormende of laminaatcoating
59.4. | 1° | | | met een jaarlijks oplosmiddelverbruik van meer dan 25 ton | 1 | | A | M2 | A
59.5. | Coatingwerkzaamheden Hieronder valt niet de coating van substraten met metalen met behulp van elektroforese en chemische spuittechnieken. Als de coatingactiviteit ook een stap omvat waarbij hetzelfde artikel wordt bedrukt, ongeacht de daarbij gebruikte techniek, wordt die stap als onderdeel van de coatingactiviteit beschouwd. Drukactiviteiten die als afzonderlijke activiteiten plaatsvinden, vallen hier niet onder.
59.5.1 . | coating van motorvoertuigen Alle activiteiten waarbij een of meer ononderbroken lagen van een coating worden aangebracht op de volgende motorvoertuigen: 1° nieuwe personenwagens die in artikel 1, §1, 1°, van het koninklijk besluit van 15 maart 1968 houdende algemeen reglement op de technische eisen waaraan de personenwagens, hun aanhangwagens, hun onderdelen en hun veiligheidstoebehoren moeten voldoen worden gedefinieerd als motorvoertuigen van categorie M1, voor zover de coating plaatsvindt in dezelfde installatie als motorvoertuigen van categorie M1, van categorie N1, zoals gedefinieerd in artikel 1, §1, 2°, van het koninklijk besluit van 15 maart 1968 2° vrachtwagencabines, gedefinieerd als de behuizing voor de chauffeur en de daarmee geïntegreerde behuizing voor de technische apparatuur van motorvoertuigen die in artikel 1, §1, 2°, van het koninklijk besluit van 15 maart 1968 als motorvoertuigen van categorie N2 en N3 worden gedefinieerd 3° bestelwagens en vrachtwagens, in artikel 1, §1, 2°, van het koninklijk besluit van 15 maart 1968 gedefinieerd als motorvoertuigen van categorie N1, N2 en N3, met uitzondering van vrachtwagencabines 4° autobussen, in artikel 1, §1, 1°, van het koninklijk besluit van 15 maart 1968 gedefinieerd als motorvoertuigen van categorie M2 en M3.
59.5.1 . | 1° | | | met een jaarlijks oplosmiddelverbruik van 15 ton of minder | 2 | | | | A
59.5.1 . | 2° | | | met een jaarlijks oplosmiddelverbruik van meer dan 15 ton | 1 | | A | M2 | A
59.5.2. | coating van andere producten alle activiteiten waarbij een of meer ononderbroken lagen van een coating worden aangebracht op: 1° aanhangwagens, gedefinieerd in categorie O1, O2, O3 en O4 in artikel 1, §1, 3°, van het koninklijk besluit van 15 maart 1968 2° metalen en kunststofoppervlakken, met inbegrip van oppervlakken van vliegtuigen, schepen, treinen enzovoort 3° textiel, stoffen, film en papieroppervlakken
59.5.2. | 1° | | | met een jaarlijks oplosmiddelverbruik van 5 ton tot en met 15 ton | 2 | | | | B
59.5.2. | 2° | | | met een jaarlijks oplosmiddelverbruik van meer dan 15 ton | 1 | | A | M2 | B
59.6. | coating van wikkeldraad elke coatingactiviteit van metalen geleiders die worden gebruikt om spoelen voor transformatoren, motoren enzovoort mee te wikkelen
59.6. | 1° | | | met een jaarlijks oplosmiddelverbruik van meer dan 5 ton | 1 | | A | M2 | B
59.7. | coating van houten oppervlakken. Daaronder valt niet de coating van substraten met metalen met behulp van elektroforese en chemische spuittechnieken. Als de coatingactiviteit ook een stap omvat waarbij hetzelfde artikel wordt bedrukt, ongeacht de daarbij gebruikte techniek, wordt die stap als onderdeel van de coatingactiviteit beschouwd. Drukactiviteiten die als afzonderlijke activiteiten plaatsvinden, vallen daar niet onder.
59.7. | 1° | | | met een jaarlijks oplosmiddelverbruik van 15 ton tot en met 25 ton | 2 | | | | B
59.7. | 2° | | | met een jaarlijks oplosmiddelverbruik van meer dan 25 ton | 1 | | A | M2 | B
59.8. | chemisch reinigen alle industriële of commerciële activiteiten waarbij VOS worden gebruikt in een installatie voor het schoonmaken van kleren, meubelstoffen en soortgelijke consumptiegoederen, met uitzondering van het handmatig verwijderen van vlekken in de textiel- en de kledingindustrie | | | | 3 | | | | A
```

### flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03 p-9691dbddea79ed479596f1e5 (context by lk-e8e9ccdb-c348-4429-b339-e048b8d51c20)

```text
59.9. | impregneren van houten oppervlakken elke activiteit waarbij een houtverduurzamingsmiddel in het hout wordt gebracht
59.9. | 1° | | | met een jaarlijks oplosmiddelverbruik van meer dan 25 ton | 1 | | A | M2 | B
59.10. | coating van leder Daaronder valt niet de coating van substraten met metalen met behulp van elektroforese en chemische spuittechnieken. Als de coatingactiviteit ook een stap omvat waarbij hetzelfde artikel wordt bedrukt, ongeacht de daarbij gebruikte techniek, wordt die stap als onderdeel van de coatingactiviteit beschouwd. Drukactiviteiten die als afzonderlijke activiteiten plaatsvinden, vallen daar niet onder.
59.10. | 1° | | | met een jaarlijks oplosmiddelverbruik van 10 ton tot en met 25 ton | 2 | | | | B
59.10. | 2° | | | met een jaarlijks oplosmiddelverbruik van meer dan 25 ton | 1 | | A | M2 | B
59.11. | fabricage van schoeisel elke activiteit met betrekking tot de fabricage van volledig schoeisel of delen daarvan
59.11. | 1° | | | met een jaarlijks oplosmiddelverbruik van meer dan 5 ton | 1 | | A | M2 | B
59.12. | lamineren van hout en kunststof elke activiteit met het oog op het aaneenhechten van hout of kunststof voor de vervaardiging van laminaten
59.12. | 1° | | | met een jaarlijks oplosmiddelverbruik van meer dan 5 ton | 1 | | A | M2 | B
59.13. | aanbrengen van lijmlagen activiteiten waarbij een kleefstof op een oppervlak wordt aangebracht, met uitzondering van het aanbrengen van lijmlagen en lamineren samenhangend met drukprocessen
59.13. | 1° | | | met een jaarlijks oplosmiddelverbruik van 5 ton tot en met 15 ton | 2 | | | | B
59.13. | 2° | | | met een jaarlijks oplosmiddelverbruik van meer dan 15 ton | 1 | | A | M2 | B
59.14. | vervaardiging van coatingmengsels, lak, inkt en kleefstoffen de vervaardiging van de bovenvermelde eindproducten en, als dat in dezelfde inrichting gebeurt, van halffabrikaten door het mengen van pigmenten, hars en kleefstoffen met organische oplosmiddelen of andere draagstoffen, waaronder dispergeren en predispergeren, aanpassen van de viscositeit en de kleur en bewerkingen om de verpakking te vullen met het eindproduct
59.14. | 1° | | | met een jaarlijks oplosmiddelverbruik van 100 ton tot en met 1000 ton | 2 | | | | B
59.14. | 2° | | | met een jaarlijks oplosmiddelverbruik van meer dan 1000 ton | 1 | | A | M2 | B
59.15. | bewerking van natuurlijke of synthetische rubber elke activiteit met betrekking tot het mengen, malen, vermengen, kalanderen, extruderen en vulkaniseren van natuurlijke of synthetische rubber en alle nevenbewerkingen om natuurlijke of synthetische rubber te bewerken tot eindproduct
59.15. | 1° | | | met een jaarlijks oplosmiddelverbruik van meer dan 15 ton | 1 | | A | M2 | B
59.16. | extractie van plantaardige oliën en dierlijke vetten en raffinage van plantaardige oliën alle activiteiten waarbij plantaardige olie uit zaden en ander plantaardig materiaal wordt geëxtraheerd, droge residuen tot diervoeder worden verwerkt, of vetten en plantaardige olie uit zaden, plantaardig materiaal of dierlijk materiaal worden geraffineerd
59.16. | 1° | | | met een jaarlijks oplosmiddelverbruik van meer dan 10 ton | 1 | | A | M2 | A
59.17. | vervaardiging van geneesmiddelen de chemische synthese, fermentatie, extractie, formulering en afwerking van geneesmiddelen en de vervaardiging van halffabrikaten, voor zover die op dezelfde plaats gebeuren
```

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-e5ca982197ccde158177b23f (cited by lk-e8e9ccdb-c348-4429-b339-e048b8d51c20)

```text
4. | Bedekkingsmiddelen (verven, vernissen, inkten, emails, metaalpoeders en analoge producten, afbijt- en beitsmiddelen, oppervlaktebehandeling)
| Opmerking: onder afbijtmiddelen vallen hier niet de beitsmiddelen, die vallen onder rubriek 29.5.7, die gebruikt worden voor het verwijderen van anorganische verontreinigingen van een metallisch substraat.
4.1. | inrichtingen voor de productie van lak, verf, drukinkten of pigmenten, alsook voor het bereiden van bedekkingsmiddelen, met een geïnstalleerde totale drijfkracht van:
4.1. | 1° | 5 kW tot en met 10 kW | | | | | | 3
4.1. | 2° | meer dan 10 kW tot en met 200 kW | | | | | | 2 | T | | | B
4.1. | 3° | meer dan 200 kW | | | | | | 1 | M,T | A | M2 | B
4.2. | inrichtingen voor het aanbrengen van bedekkingsmiddelen door indompeling | | | | | | | 2 | | | | B
4.3. | inrichtingen voor het mechanisch, pneumatisch of elektrostatisch aanbrengen van bedekkingsmiddelen Uitzondering (uitgezonderd het aanbrengen van bedekkingsmiddelen met behulp van rol, spuitbus, kwast of borstel, het aanbrengen van bedekkingsmiddelen aan een gebouw of een andere vaste constructie, en het aanbrengen van wegmarkeringen en de activiteiten, vermeld in rubriek 11 (drukken)) Opmerking
4.3. | a) | inrichtingen, voorzien van een filterinstallatie met gebruik van actieve kool voor de adsorptie van de afvalgassen of een gelijkwaardige installatie, alsook inrichtingen waar uitsluitend bedekkingsmiddelen met minder dan 150 g VOS/l worden aangebracht, met een geïnstalleerde totale drijfkracht van:
4.3. | a) | 1° | | | i) | | 5 kW tot en met 60 kW, als de inrichting volledig is gelegen in een industriegebied | 3 | | | | A
4.3. | a) | 1° | | | ii) | | 5 kW tot en met 25 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied ander dan het industriegebied, vermeld in i) | 3 | | | | A
4.3. | a) | 2° | | | i) | | meer dan 60 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | T,G | | | A
4.3. | a) | 2° | | | ii) | | meer dan 25 kW tot en met 200 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan het industriegebied, vermeld in i) | 2 | T,G | | | A
4.3. | a) | 3° | | | meer dan 200 kW | | | 2 | T,G | B | | A
4.3. | b) | inrichtingen waarin bedekkingsmiddelen worden aangebracht met een maximaal gehalte aan vluchtige organische stoffen, zoals conform de EG-richtlijn 2004/42/EG, bepaald in bijlage 2A en 2B van het koninklijk besluit van 7 oktober 2005 inzake de reductie van het gehalte aan vluchtige organische stoffen in bepaalde verven en vernissen en in producten voor het overspuiten van voertuigen (voetnoot zie achteraan bijlage 1), met een geïnstalleerde totale drijfkracht van:
4.3. | b) | 1° | | | i) | 5 kW tot en met 60 kW, als de inrichting volledig is gelegen in een industriegebied | | 3 | | | | A
4.3. | b) | 1° | | | ii) | 5 kW tot en met 25 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan het industriegebied, vermeld in i) | | 3 | | | | A
4.3. | b) | 2° | | | i) | meer dan 60 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | | 2 | T,G | | | A
4.3. | b) | 2° | | | ii) | meer dan 25 kW tot en met 200 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan het industriegebied, vermeld in i) | | 2 | T,G | | | A
4.3. | b) | 3° | | | | meer dan 200 kW | | 2 | T,G | B | | A
```

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-a9bf651e42ad60929745d4da (context by lk-e8e9ccdb-c348-4429-b339-e048b8d51c20)

```text
4.3. | c) | andere inrichtingen voor het mechanisch, pneumatisch of elektrostatisch aanbrengen van bedekkingsmiddelen dan de inrichtingen, vermeld in a) en b), met een geïnstalleerde totale drijfkracht van:
4.3. | c) | 1° | | | i) | 5 kW tot en met 25 kW, als de inrichting volledig is gelegen in een industriegebied | | 3 | | | | A
4.3. | c) | 1° | | | ii) | 5 kW tot en met 10 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan het industriegebied, vermeld in i) | | 3 | | | | A
4.3. | c) | 2° | | | i) | meer dan 25 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | | 2 | T | | | A
4.3. | c) | 2° | | | ii) | meer dan 10 kW tot en met 200 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan het industriegebied, vermeld in i) | | 2 | T | | | A
4.3. | c) | 3° | | | | meer dan 200 kW | | 2 | T,G | A | | A
4.4. | inrichtingen voor het thermisch behandelen (bij een temperatuur van 100 °C of meer) van voorwerpen, bedekt met bedekkingsmiddelen, als het inwendige volume van de ovens groter is dan 0,25 m3 | | | | | | | 2 | | | | A
4.5. | opslagplaatsen voor meer dan 10 ton bedekkingsmiddelen, met uitzondering van de opslagplaatsen, vermeld in rubriek 17 en 48 | | | | | | | 2 | T | | | A
4.6. | de oppervlaktebehandeling van stoffen, voorwerpen of producten met behulp van organische oplosmiddelen, in het bijzonder voor het appreteren, bedrukken, het aanbrengen van een laag, het ontvetten, het vochtdicht maken, lijmen, verven reinigen of impregneren, met een verbruikscapaciteit van : Er kan overlapping zijn met deelrubrieken van rubriek 29 en 41
4.6. | a) meer dan 150 kg organisch oplosmiddel per uur | | | | | | | 1 | G,M,T,X | A | M1 | B,S
4.6. | b) meer dan 200 ton per jaar | | | | | | | 1 | G,M,T,X | A | M1 | B,S
5. | Pesticiden (biociden en gewasbeschermingsmiddelen)
5.1. | inrichtingen voor het bereiden of het formuleren van pesticiden | | | | | | | 1 | G,M | A | M2 | B
5.2. | inrichtingen voor het verpakken van pesticiden | | | | | | | 2 | G | | | B
5.3. | opslagplaatsen, met uitzondering van de opslagplaatsen, vermeld in rubriek 17 en 48, voor pesticiden van:
5.3. | 1° | a) | | meer dan 0,5 ton tot en met 1 ton | | | | 3
5.3. | | b) | | meer dan 1 ton tot en met 2 ton | | | | 3 | | | | A
5.3. | 2° | meer dan 2 ton | | | | | | 2 | G,T | | | A
5.4. | [...]
5.5. | fabricage van pesticiden (Onder fabricage in de zin van deze rubriek wordt verstaan de fabricage van de stoffen of groepen stoffen, vermeld in deze rubriek, op industriële schaal door chemische of biologische omzetting.) | | | | | | | 1 | G,M,X | A | M1 | B,S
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

### flemish-vlarem-ii-1995 p-7b114f9e74269e71ff6f8325 (context by lk-beb49ef9-9d52-4c4c-9ed2-9834f02e29ec)

```text
§3. Voor de grondwaterwinningen, vermeld in rubriek 53.6, 3°, en rubriek 53.6, 4°, van de indelingslijst, wordt in afwijking van artikel 5.53.4.5, §2, het grondwater uit zowel een onttrekkings- als injectiefilter jaarlijks geanalyseerd door een erkend laboratorium in de discipline water, deeldomein grondwater, als vermeld in artikel 6, 5°, a), van het VLAREL. Als er verschillende bronparen zijn, wordt altijd hetzelfde bronpaar gevolgd en bij voorkeur het paar met het grootste debiet.
```

### flemish-vlarem-ii-1995 p-e82c354fc99b52790dd7b76f (cited by lk-beb49ef9-9d52-4c4c-9ed2-9834f02e29ec)

```text
ART. 5.53.6.2.6. (vanaf 2025-04-08)
Voor de grondwaterwinningen, vermeld in rubriek 53.6, 3°, en rubriek 53.6, 4°, van de indelingslijst, worden in afwijking van artikel 5.53.4.6 met de productieput of -putten ook de injectieput of -putten bedoeld.
```

### flemish-vlarem-ii-1995 p-1c5a4bebefe103b8bd55e340 (context by lk-beb49ef9-9d52-4c4c-9ed2-9834f02e29ec)

```text
ART. 5.53.6.2.7. (vanaf 2025-04-08)
De putten worden geregenereerd op mechanische wijze. Als een chemische reiniging noodzakelijk is, legt de exploitant voorafgaandelijk een plan van aanpak ter goedkeuring voor aan de entiteit van de Vlaamse Milieumaatschappij die bevoegd is voor grondwateradvisering.
Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, blijft de spui bij de regeneratie van de putten beperkt tot maximaal 500 m3 per put per jaar. Spuiwater dat niet afkomstig is van de chemische regeneratie van de putten, wordt bij voorkeur geherinfiltreerd of, als dat niet mogelijk is, nuttig gebruikt.
Het spuiwater dat niet afkomstig is van de chemische regeneratie van de putten en dat niet geherinfiltreerd of nuttig hergebruikt kan worden, wordt geloosd in oppervlaktewater, in een kunstmatige afvoerweg voor hemelwater of in het gedeelte van de gescheiden riolering dat bestemd is voor de afvoer van hemelwater, tenzij die conform de beste beschikbare technieken niet bereikbaar zijn.
Lozing van het spuiwater dat niet afkomstig is van de chemische regeneratie van de putten op een openbare riolering, is alleen toegestaan als het conform de beste beschikbare technieken niet mogelijk is om zich op een andere manier van dat water te ontdoen. Volumes groter dan 10 m³ per uur worden alleen geloosd in een openbare riolering die aangesloten is op een rioolwaterzuiveringsinstallatie, na de uitdrukkelijke toelating van de exploitant van die installatie.
De lozing van het spuiwater veroorzaakt geen wateroverlast voor derden.
```

### flemish-vlarem-ii-1995 p-464746ec4d83dd7210468eb0 (context by lk-beb49ef9-9d52-4c4c-9ed2-9834f02e29ec)

```text
§1. In afwijking van artikel 5.53.4.1, §2, en artikel 5.53.4.2 is voor de grondwaterwinningen, vermeld in rubriek 53.6, 3°, van de indelingslijst, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, de aanleg van de volgende peilputten verplicht:
1° voor de schijf van 100.001 m³ tot en met 500.000 m³ per jaar vergund debiet: één peilput;
2° voor de schijf van meer dan 500.000 m³ per jaar vergund debiet: één peilput per begonnen eenheid van 500.000 m³ per jaar vergund debiet met een maximum van drie peilputten.
De peilputten worden aangelegd volgens de regels van het goede vakmanschap, vermeld in artikel 5.53.1.2, 5.53.2.1 en 5.53.2.2. Elke peilput wordt voorzien van peilbuizen met filters in de watervoerende laag waaruit grondwater gewonnen wordt en in alle watervoerende lagen die daarboven liggen. Als de peilbuizen in verschillende peilputten worden geïnstalleerd, worden de gesplitste peilputten maar als één peilput beschouwd bij het bepalen van het aantal peilputten. De ligging van de peilputten moet in overleg met een MER-deskundige in de discipline water, deeldomein geohydrologie, als vermeld in artikel 6, 1°, d), 4), van het VLAREL, zo worden bepaald dat minstens in één peilput de thermische interferentie van het geothermiesysteem door meting bepaald kan worden. Bij meerdere peilputten wordt de ligging van de bijkomende peilputten zo bepaald dat ofwel de thermische interferentie van het geothermiesysteem door meting bepaald kan worden ofwel de afpompingskegel van de waterwinning in de aangesproken watervoerende laag en de invloed in de bovenliggende watervoerende lagen door meting bepaald kunnen worden. De diameter van de peilbuis in de watervoerende laag waaruit water gewonnen wordt, moet ook het nemen van waterstalen mogelijk maken.
Voor de grondwaterwinningen, vermeld in rubriek 53.6, 3°, van de indelingslijst, die aangelegd zijn voor 1 juli 2025, worden peilputten die aangelegd zijn in overeenstemming met artikel 5.53.4.1, §2, ook aanvaard.
```

### flemish-vlarem-ii-1995 p-026bb255a560453825cf219a (cited by lk-beb49ef9-9d52-4c4c-9ed2-9834f02e29ec)

```text
§2. In afwijking van artikel 5.53.4.1, §2, en artikel 5.53.4.2 is, voor de grondwaterwinningen, vermeld in rubriek 53.6, 4°, van de indelingslijst, de aanleg van peilputten niet verplicht.
```

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-616080d736b9a0de54f47319 (cited by lk-beb49ef9-9d52-4c4c-9ed2-9834f02e29ec)

```text
52.1.1. | 2° | | | indirecte lozing van bedrijfsafvalwater in grondwater | | | | 1 | M,W | A | M2 | O
52.1.2. | binnen de beschermingszones type III: niet elders ingedeelde handelingen die krachtens artikel 3 van het besluit van de Vlaamse Regering van 27 maart 1985 houdende reglementering van de handelingen binnen de waterwingebieden en de beschermingszones verboden zijn binnen de beschermingszones type II | | | | | | | 2 | W | | | A
52.2. | handelingen buiten de waterwingebieden en de beschermingszones type I, II of III: Uitzondering: 1° indirecte lozing van huishoudelijk afvalwater in grondwater is niet ingedeeld. 2° indirecte lozing van bedrijfsafvalwater in grondwater | | | | | | | 2 | W | | | O
53. | Winning van grondwater (De hierna vermelde debieten betreffen de totale capaciteit van alle grondwaterwinningen die samen met andere inrichtingen als een geheel moet worden beschouwd overeenkomstig de definitie van milieutechnische eenheid, vermeld in artikel 1.1.2 van van dit besluit.) Uitzondering: De hierna vermelde inrichtingen die buiten beschermingszone type III liggen zijn niet ingedeeld: a. een grondwaterwinning waaruit het water uitsluitend met een hand-, voet-, of neuspomp wordt opgepompt b. een grondwaterwinning tot maximaal 150 m³ per jaar, waarvan het water uitsluitend voor huishoudelijke doeleinden wordt gebruikt; c. een bemaling met een netto opgepompt debiet van maximaal 150 m³ per jaar, noodzakelijk om een van de volgende activiteiten uit te voeren: 1) het gebruik of de exploitatie van constructies of terreinen mogelijk maken of houden; 2) onderhoudswerken uitvoeren aan die constructies die op het terrein aanwezig zijn, en voor andere toepassingen dan de toepassingen die ingedeeld zijn in rubriek 53.5, 1°, of 53.5, 2°, van de indelingslijst; d. een bemaling die technisch noodzakelijk is voor de volledige verwezenlijking van werken of de aanleg van nutsvoorzieningen, of die uitgevoerd wordt in het kader van een archeologisch vooronderzoek als vermeld in en conform het Onroerenderfgoeddecreet van 12 juli 2013, met inbegrip van het opnieuw in de ondergrond brengen van bemalingswater, met een opgepompt debiet van minder dan 1000 m³ per dag en minder dan 10.000 m³ per jaar en een verlaging van het grondwaterpeil tot maximaal vier meter onder het maaiveld gedurende een periode van maximaal veertien dagen na de opstart van de bemaling. Het nuttige gebruik tot 5000 m³ bemalingswater per jaar is inbegrepen in deze uitzondering.
| De hierna vermelde inrichtingen zijn niet ingedeeld, ongeacht de ligging in beschermingszone type III: een drainering bij particuliere wooneenheden uitvoeren of ter naleving van wettelijke verplichtingen voor de exploitatie van inrichtingen of voor de exploitatie van openbare wegen (met inbegrip van tunnels) of infrastructuur voor openbaar vervoer
53.1. | aanleg en exploitatie van een grondwaterwinning, met inbegrip van het weer in de ondergrond brengen van grondwater in dezelfde watervoerende laag en het nuttige gebruik tot maximaal 5000 m³ grondwater, voor de uitvoering van:
| 1° proefbemalingen gedurende minder dan één maand; | | | | | | | 3
| 2° proefpompingen voor andere grondwaterwinningen dan bemalingen gedurende minder dan drie maanden. | | | | | | | 3
53.2. | bemaling die technisch noodzakelijk is voor de verwezenlijking van werken of de aanleg van nutsvoorzieningen, allebei met inbegrip van het weer in de ondergrond brengen van bemalingswater en het nuttige gebruik tot maximaal 5000 m³ bemalingswater per jaar:
53.2. | 1° | | met een netto opgepompt volume per IIOA van maximaal 30.000 m3 | | | | | 3
53.2. | 2° | | met een netto opgepompt volume per IIOA van meer dan 30.000 m3 en maximaal 180.000 m³, en
53.2. | 2° | | a) | | | | de verlaging van het grondwaterpeil wordt beperkt tot maximaal vier meter onder het maaiveld, en
53.2. | 2° | | | | | | 1° het netto opgepompt volume per dag bedraagt maximaal 1000 m³; | 3
53.2. | 2° | | | | | | 2° het netto opgepompt volume per dag bedraagt meer dan 1000 m³; | 2 | W, T | N
53.2. | 2° | | b) | | | | de verlaging van het grondwaterpeil bedraagt minstens voor een deel van de bemaling meer dan vier meter onder het maaiveld | 2 | W, T | N
| 3° | | met een netto opgepompt volume per IIOA van meer dan 180.000 m³ | | | | | 1 | W, T | N
53.3. | drainering om het gebruik of de exploitatie van gronden of terreinen mogelijk te maken of te houden, met inbegrip van herinfiltratie en lozing van drainagewater. Als het gedraineerde grondwater niet gravitair wordt afgevoerd, geldt naargelang de toepassing rubriek 53.2, 53.5, 53.8, 53.10 of 53.11, en niet rubriek 53.3.
53.3. | 1° een drainering voor landbouwdoeleinden op aaneengesloten percelen met een oppervlakte van 50 ha of meer | | | | | | | 1
53.3. | 2° andere bestaande drainering dan de drainering, vermeld in punt 1° | | | | | | | 3
53.3. | 3° andere historische drainering dan de drainering, vermeld in punt 1° en punt 2° | | | | | | | 3 | | N
```

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-c71c1ef07d662b2559e980e2 (cited by lk-beb49ef9-9d52-4c4c-9ed2-9834f02e29ec)

```text
53.3. | 4° nieuwe drainering, die minstens gedeeltelijk in of op een afstand van minder dan 500 meter van speciale beschermingszones of het Vlaams Ecologisch Netwerk of "valleigebied" of "vallei- en brongebied" ligt | | | | | | | 2
53.3. | 5° andere drainering, dan de drainering, vermeld in punt 1°, punt 2°, punt 3° en punt 4° | | | | | | | 3
53.4. | ...
53.5. | bemaling noodzakelijk om: 1) het gebruik of de exploitatie van constructies of terreinen mogelijk te maken of te houden; 2) onderhoudswerken uit te voeren aan de constructies die op het terrein aanwezig zijn.
53.5. | In deze rubriek is inbegrepen: het nuttige gebruik van bemalingswater tot maximaal 5000 m³ per jaar en het weer in de ondergrond brengen van bemalingswater. De bemaling is noodzakelijk voor:
53.5. | 1° | | | de exploitatie van openbare wegen (met inbegrip van tunnels) of infrastructuur voor openbaar vervoer
53.5. | | | | a) met een netto opgepompt debiet van maximaal 30.000 m³ per jaar | | | | 3
53.5. | | | | b) met een netto opgepompt debiet van meer dan 30.000 m³ per jaar; | | | | 2 | W
53.5. | 2° | | | de waterbeheersing van mijnverzakkingsgebieden, ook als dat water wordt gebruikt voor de openbare watervoorziening, als de diepte van de waterwinning:
| | | | a) minder dan 10 m bedraagt, met een opgepompt debiet van maximaal 5000 m3 per jaar; | | | | 3
| | | | b) minder dan 10 m bedraagt, met een opgepompt debiet van meer dan 5000 m3 per jaar tot en met 30.000 m3 per jaar; | | | | 2 | W | N
| | | | c) 10 m of meer bedraagt, of met een opgepompt debiet van meer dan 30.000 m3 per jaar; | | | | 1 | W | N
| 3° | | | voor andere doeleinden dan de doeleinden, vermeld in punt 1° en 2°
| | | | a) met een netto opgepompt debiet van meer dan 150 m³ per jaar tot maximaal 5000 m³ per jaar; | | | | 3
| | | | b) met een netto opgepompt debiet van meer dan 5000 m3 per jaar tot en met 30.000 m3 per jaar; | | | | 2 | W | N
| | | | c) met een netto opgepompt debiet van meer dan 30.000 m3 per jaar | | | | 1 | W | N
53.6. | aanleg en exploitatie van een grondwaterwinning die gebruikt wordt voor thermische energieopslag in watervoerende lagen, met inbegrip van terugpompingen en het nuttige gebruik van het spuiwater:
53.6. | 1° | | | met een opgepompt debiet van maximaal 30.000 m3/jaar, en
53.6. | | | | a) alle putten hebben een diepte die kleiner is dan of gelijk is aan het locatiespecifieke dieptecriterium, zoals weergegeven op de kaart die is opgenomen in bijlage 2quater, die bij dit besluit is gevoegd; | | | | 3
53.6. | | | | b) minstens 1 put heeft een diepte die groter is dan het locatiespecifieke dieptecriterium, zoals weergegeven op de kaart die is opgenomen in bijlage 2quater, die bij dit besluit is gevoegd, en alle putten zijn minder diep dan 500 m ten opzichte van het maaiveld; | | | | 2 | W | N
```

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-b9dbddf4eef21b1827f6c1d6 (cited by lk-beb49ef9-9d52-4c4c-9ed2-9834f02e29ec, lk-b92de4f0-b63c-48fc-906e-f722a023b1d5, lk-d50504ea-2ba6-4851-b9d4-a1cf0fd2c994)

```text
53.6. | 2° | | | met een opgepompt debiet van meer dan 30.000 m3/jaar en maximaal 100.000 m³/jaar, en alle putten zijn minder diep dan 500 m ten opzichte van het maaiveld; | | | | 2 | W | N
| 3° | | | met een opgepompt debiet van meer dan 100.000 m³/jaar, en alle putten zijn minder diep dan 500 meter ten opzichte van het maaiveld | | | | 1 | W | N
| 4° | | | met een diepte van 500 m of meer ten opzichte van het maaiveld. | | | | 1 | W, N | N
53.7. | andere boringen van grondwaterwinningsputten en grondwaterwinning voor de openbare watervoorziening dan de boringen, vermeld in subrubriek 53.1 | | | | | | | 1 | W | N
53.8. | andere boringen van grondwaterwinningsputten en grondwaterwinning dan de boringen, vermeld in rubriek 53.1 tot en met 53.7 en 53.12, waarvan
53.8. | 1° | | | het totaal opgepompte debiet kleiner is dan of gelijk is aan 5000 m³ per jaar en
53.8. | 1° | | | a) alle putten een diepte hebben die kleiner is dan of gelijk is aan het locatiespecifieke dieptecriterium, zoals weergegeven op de kaart in bijlage 2ter van dit besluit en niet ingedeeld in rubriek 53.8.1° c) | | | | 3
53.8. | 1° | | | b) minimaal één put een diepte heeft die groter is dan het locatiespecifieke dieptecriterium, zoals weergegeven op de kaart in bijlage 2ter van dit besluit en niet ingedeeld in rubriek 53.8.1° c) | | | | 2 | T, W | N
53.8. | | | | c) het grondwater uitsluitend met een hand-, voet- of neuspomp wordt gewonnen, en die gelegen zijn binnen beschermingszone type III | | | | 3
53.8. | 2° | | | het totaal opgepompte debiet groter is dan 5000 m³ per jaar en kleiner is dan of gelijk is aan 30.000 m³ per jaar | | | | 2 | T, W | N
53.8. | 3° | | | het totaal opgepompte debiet groter is dan 30.000 m³ per jaar | | | | 1 | T, W | N
53.9. | [...]
53.10. | ...
53.11. | werken voor het onttrekken van grondwater: Er kan overlapping zijn met een of meer subrubrieken van rubriek 53.
53.11. | 1° | | | | onttrekken van grondwater, met inbegrip van het weer in de ondergrond brengen van grondwater, met een netto onttrokken debiet van 2500 m³ per dag of meer, andere dan die welke ingedeeld zijn in rubriek 53.11, 2° | | | 1 | W | N
53.11. | 2° | | | | onttrekken van grondwater met een debiet van 1000 m3 per dag of meer als de activiteit gelegen is in of een aanzienlijke invloed kan hebben op een gebied, zoals aangeduid ter uitvoering van het decreet van 14 juli 1993 houdende maatregelen ter bescherming van de kustduinen, of als de activiteit een betekenisvolle aantasting van de natuurlijke kenmerken van een speciale beschermingszone kan veroorzaken | | | 1 | W | N
53.12. | boren van grondwaterwinningsputten en grondwaterwinning met inbegrip van terugpompingen van belucht grondwater in dezelfde freatische watervoerende laag voor ondergrondse beluchting, waarbij:
53.12. | 1° | | | het totale netto opgepompte debiet kleiner is dan of gelijk is aan 30.000 m³ per jaar | | | | 2 | W | N
53.12. | 2° | | | het totale netto opgepompte debiet groter is dan 30.000 m³ per jaar | | | | 1 | W | N
54. | kunstmatig aanvullen van grondwater (op een andere wijze dan de wijzen, vermeld in rubriek 52, 53.1, 53.2, 53.5, 53.6, 53.12 en 64)
```

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-c6834de3be56f462fcd8ba52 (cited by lk-beb49ef9-9d52-4c4c-9ed2-9834f02e29ec, lk-b92de4f0-b63c-48fc-906e-f722a023b1d5, lk-d50504ea-2ba6-4851-b9d4-a1cf0fd2c994)

```text
54. | het kunstmatig aanvullen van grondwater Opmerking: Onder deze rubriek valt niet: a. de infiltratie in de verzadigde en in de onverzadigde zone van hemelwater dat niet in aanraking is geweest met verontreinigende stoffen; b. de infiltratie van water via bekkens voor openbare watervoorziening; c. de irrigatie, zowel oppervlakkig als rechtstreeks in de wortelzone.
| a) met een debiet van minder dan 2500 m³ per dag, en de inbrenging van het water gebeurt:
| 1° volledig in de onverzadigde zone of via een bovengrondse infiltratievoorziening; | | | | | | | 2 | W | N
| 2° minstens gedeeltelijk in de verzadigde zone van een freatische watervoerende laag, en niet via een bovengrondse infiltratievoorziening; | | | | | | | 1 | W | N
| 3° minstens gedeeltelijk in de verzadigde zone, en niet volledig in een freatische watervoerende laag. | | | | | | | 1 | W | N
| b) met een debiet van 2500 m³ per dag of meer, en de inbrenging van het water gebeurt:
| 1° volledig in de onverzadigde zone of via een bovengrondse infiltratievoorziening; | | | | | | | 1 | W | N
| 2° minstens gedeeltelijk in de verzadigde zone van een freatische watervoerende laag, en niet via een bovengrondse infiltratievoorziening; | | | | | | | 1 | W | N
| 3° minstens gedeeltelijk in de verzadigde zone, en niet volledig in een freatische watervoerende laag. | | | | | | | 1 | W | N
55. | Boringen
55.1. | andere verticale boringen dan de boringen, vermeld in rubriek 52, 53, 54 en 55.3. De volgende boringen zijn niet ingedeeld: 1) boringen voor de aanleg van peilputten in het kader van bodem- en grondwateranalyses; 2) boringen voor de aanleg van peilputten ter naleving van de milieuvoorwaarden voor de exploitatie van inrichtingen; 3) boringen ter naleving van wettelijke verplichtingen; 4) funderingsboringen; 5) geotechnische boringen voor het onderzoek naar de stabiliteit van de grond tot 2,5 m onder het maaiveld. De volgende boringen die buiten beschermingszone type III liggen, zijn niet ingedeeld: 1) geotechnische boringen voor het onderzoek naar de stabiliteit van de grond dieper dan 2,5 m onder het maaiveld; 2) boringen in het kader van thermische energieopslag in boorgaten waarvan de diepte beperkt blijft tot maximaal het dieptecriterium, zoals weergegeven op de kaart in bijlage 2quinquies, die bij dit besluit is gevoegd.
55.1. | 1° | tot en met een diepte van het dieptecriterium, zoals weergegeven op de kaart in bijlage 2quinquies bij dit besluit, en die liggen buiten een beschermingszone type III; | | | | | | 3
55.1. | 2° | dieper dan het dieptecriterium, zoals weergegeven op de kaart in bijlage 2quinquies bij dit besluit, of die liggen binnen een beschermingszone type III, met een diepte van minder dan 500 meter ten opzichte van het maaiveld. | | | | | | 2 | W | N
55.2. | boringen vanaf een diepte van 500 meter ten opzichte van het maaiveld, die niet ingedeeld zijn in de rubriek 53.6.3 | | | | | | | 1 | W,N | N
55.3. | boringen in verband met de opslag van kernafval, vanaf een diepte van 100 meter ten opzichte van het maaiveld | | | | | | | 1 | W,N | N
56. | Stuwen en overbrenging van water
56.1. | andere overbrenging van water dan de overbrenging van via leidingen aangevoerd drinkwater
56.1. | 1° | projecten voor de overbrenging van water tussen de stroomgebieden als die overbrenging tot doel heeft eventuele waterschaarste te voorkomen en de hoeveelheid overgebracht water 75 miljoen m³ of meer per jaar bedraagt | | | | | | 1 | W | B | M2
56.1. | 2° | in alle andere gevallen, projecten voor de overbrenging van water tussen stroomgebieden als het meerjarige gemiddelde jaardebiet van het bekken waaraan het water wordt onttrokken, meer bedraagt dan 2000 miljoen m3 en de hoeveelheid overgebracht water 5% van dat debiet overschrijdt | | | | | | 1 | W | B | M2
56.2. | stuwdammen en andere inrichtingen voor het stuwen of permanent of voor lange termijn opslaan van water
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-e1549afe69e01a3c7a3eb9b9 (context by lk-beb49ef9-9d52-4c4c-9ed2-9834f02e29ec)

```text
5.52.0.1. (... - ...)
[HOOFDSTUK 5.53. WINNING VAN GRONDWATER]
[Afdeling 5.53.1. Algemene bepalingen]
5.53.1.1.
5.53.1.1. (26/11/2022 - ...)
5.53.1.2.
5.53.1.2. (06/10/2024 - ...)
5.53.1.3.
5.53.1.3. (... - ...)
5.53.1.4.
5.53.1.4. (31/03/2012 - ...)
[Afdeling 5.53.2. Algemene voorwaarden (ing. B.V.R. 19 januari 1999, art. 240)]
5.53.2.1.
5.53.2.1. (... - ...)
5.53.2.2.
5.53.2.2. (06/10/2024 - ...)
5.53.2.3.
5.53.2.3. (04/10/2014 - ...)
[Afdeling 5.53.3. Meetinrichtingen voor het opgepompte grondwater (ing. B.V.R. 19 januari 1999, art. 240)]
5.53.3.1.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-cf4220667155f539c1545c86 (cited by lk-beb49ef9-9d52-4c4c-9ed2-9834f02e29ec)

```text
5.53.3.1. (26/11/2022 - ...)
5.53.3.2.
5.53.3.2. (06/10/2024 - ...)
5.53.3.3.
5.53.3.3. (06/10/2024 - ...)
[Afdeling 5.53.4. Grondwaterwinningen waarvan het vergunde volume meer dan 30.000 kubieke meter per jaar bedraagt (ing. B.V.R. 19 januari 1999, art. 240)]
5.53.4.1.
5.53.4.1. (08/04/2025 - ...)
5.53.4.2.
5.53.4.2. (23/02/2017 - ...)
5.53.4.3.
5.53.4.3. (... - ...)
5.53.4.4.
5.53.4.4. (... - ...)
5.53.4.5.
5.53.4.5. (23/02/2017 - ...)
5.53.4.6.
5.53.4.6. (01/10/2019 - ...)
5.53.4.7.
5.53.4.7. (06/10/2024 - ...)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-d67951eff2b1a61459ede122 (context by lk-beb49ef9-9d52-4c4c-9ed2-9834f02e29ec)

```text
5.53.4.8.
5.53.4.8. (24/06/2021 - ...)
[Afdeling 5.53.5. Aanleg, wijziging of verbouwing van een grondwaterwinning buitendienststellingen (ing. B.V.R. 19 januari 1999, art. 240)]
5.53.5.1.
5.53.5.1. (06/10/2024 - ...)
5.53.5.2.
5.53.5.2. (26/11/2022 - ...)
[Afdeling 5.53.6. Specifieke voorschriften (ing. B.V.R. 19 januari 1999, art. 240)]
Onderafdeling 5.53.6.1. Bemalingen die technisch noodzakelijk zijn voor de verwezenlijking van werken of de aanleg van nutsvoorzieningen
5.53.6.1.1.
5.53.6.1.1. (08/04/2025 - ...)
5.53.6.1.2.
5.53.6.1.2. (08/04/2025 - ...)
5.53.6.1.3.
5.53.6.1.3. (08/04/2025 - ...)
5.53.6.1.4.
5.53.6.1.4. (08/04/2025 - ...)
5.53.6.1.5.
5.53.6.1.5. (08/04/2025 - ...)
5.53.6.1.6.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-73d703103a355fb4ae3727bd (context by lk-beb49ef9-9d52-4c4c-9ed2-9834f02e29ec)

```text
5.53.6.1.6. (08/04/2025 - ...)
Onderafdeling 5.53.6.1/1. Bemalingen die noodzakelijk zijn om het gebruik of de exploitatie van constructies of terreinen mogelijk te maken of te houden of om onderhoudswerken uit te voeren
5.53.6.1/1.1.
5.53.6.1/1.1. (08/04/2025 - ...)
5.53.6.1/1.2.
5.53.6.1/1.2. (08/04/2025 - ...)
5.53.6.1/1.3.
5.53.6.1/1.3. (08/04/2025 - ...)
5.53.6.1/1.4.
5.53.6.1/1.4. (08/04/2025 - ...)
Onderafdeling 5.53.6.1/2. Draineringen
5.53.6.1/2.1.
5.53.6.1/2.1. (06/10/2024 - ...)
5.53.6.1/2.2.
5.53.6.1/2.2. (06/10/2024 - ...)
5.53.6.1/2.3.
5.53.6.1/2.3. (06/10/2024 - ...)
[Onderafdeling 5.53.6.2. (ing. BVR 19 januari 1999] [Grondwaterwinningen voor thermische energieopslag in watervoerende lagen met inbegrip van terugpompingen (verv. BVR 23 december 2011, art. 137, I: 31 maart 2012)]
5.53.6.2.1.
5.53.6.2.1. (08/04/2025 - ...)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-5915d93bf1f422629071057a (cited by lk-beb49ef9-9d52-4c4c-9ed2-9834f02e29ec)

```text
5.53.6.2.2.
5.53.6.2.2. (08/04/2025 - ...)
5.53.6.2.3.
5.53.6.2.3. (08/04/2025 - ...)
5.53.6.2.4.
5.53.6.2.4. (04/10/2014 - ...)
5.53.6.2.5.
5.53.6.2.5. (08/04/2025 - ...)
5.53.6.2.6.
5.53.6.2.6. (08/04/2025 - ...)
5.53.6.2.7.
5.53.6.2.7. (08/04/2025 - ...)
5.53.6.2.8.
5.53.6.2.8. (31/03/2012 - ...)
5.53.6.2.9.
5.53.6.2.9. (08/04/2025 - ...)
5.53.6.2.10.
5.53.6.2.10. (31/03/2012 - ...)
[Onderafdeling 5.53.6.3. Grondwaterwinningen voor de openbare watervoorziening]
5.53.6.3.1.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-f730e32aeba3b6012f5f231e (context by lk-beb49ef9-9d52-4c4c-9ed2-9834f02e29ec)

```text
5.53.6.3.1. (23/02/2017 - ...)
5.53.6.3.2.
5.53.6.3.2. (21/05/2008 - ...)
5.53.6.3.2/1.
5.53.6.3.2/1. (06/10/2024 - ...)
5.53.6.3.3.
5.53.6.3.3. (06/10/2024 - ...)
[Onderafdeling 5.53.6.4. Grondwaterwinningen met ondergronds beluchten van grondwater (ing. BVR 16 mei 2014, art. 408, I: 4 oktober 2014)]
5.53.6.4.1.
5.53.6.4.1. (04/10/2014 - ...)
5.53.6.4.2.
5.53.6.4.2. (04/10/2014 - ...)
5.53.6.4.3.
5.53.6.4.3. (04/10/2014 - ...)
5.53.6.4.4.
5.53.6.4.4. (04/10/2014 - ...)
5.53.6.4.5.
5.53.6.4.5. (23/02/2017 - ...)
Onderafdeling 5.53.6.5. Proefpompingen en proefbemalingen
5.53.6.5.1.
```

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-7fc0aeceae4d5d3fa56e8cda (context by lk-beb49ef9-9d52-4c4c-9ed2-9834f02e29ec)

```text
49.1. | poliklinieken en woonzorgcentra die erkend zijn door de Vlaamse Gemeenschap conform artikel 38 van het Woonzorgdecreet van 15 februari 2019 | | | | | | | 3
49.2. | ziekenhuizen, erkend door de Vlaamse Gemeenschap met toepassing van het koninklijk besluit van 10 juli 2008 houdende coördinatie van de wet betreffende de ziekenhuizen en andere verzorgingsinrichtingen | | | | | | | 2 | G
49.3. | […] | | | | | | | 2 | G
50. | Zout (strooizout) opslagplaatsen van strooizout, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, van meer dan 20 ton | | | | | | | 2 | | | | A
51. | INGEPERKT GEBRUIK VAN GENETISCH GEMODIFICEERDE OF PATHOGENE ORGANISMEN In deze rubriek wordt verstaan onder risiconiveau het risiconiveau dat resulteert uit de analyse van de risico’s van het gebruik van genetisch gemodificeerde organismen of pathogene organismen op de gezondheid van de mens en op het leefmilieu, volgens de voorschriften van afdeling 5.51.3 van dit besluit.
51.1. | genetisch gemodificeerde organismen (ggo’s): inrichtingen voor activiteiten, waarbij organismen genetisch worden gemodificeerd, of waar dergelijke genetisch gemodificeerde organismen worden gekweekt, opgeslagen, getransporteerd, vernietigd, verwijderd of anderszins gebruikt
51.1. | Uitzondering: Deze rubriek is niet van toepassing op inrichtingen: - waar micro-organismen ontstaan door de aanwending van technieken of methoden van genetische modificatie, die opgesomd staan in bijlage 1.5.1.1.B van dit besluit; - waar ingeperkt gebruik plaatsvindt van uitsluitend typen van genetisch gemodificeerde micro-organismen (ggm’s) die op basis van de criteria van bijlage 1.5.1.2.A van dit besluit onschadelijk zijn voor de menselijke gezondheid en het milieu, opgesomd in bijlage 1.5.1.2.B van dit besluit; - waar de opslag, de kweek, het transport, de vernietiging, de verwijdering of het gebruik plaatsvindt van genetisch gemodificeerde organismen die op de markt zijn gebracht overeenkomstig richtlijn 2001/18/EG of krachtens andere communautaire wetgeving die voorziet in een specifieke milieurisicobeoordeling die vergelijkbaar is met die van richtlijn 2001/18/EG, op voorwaarde dat het ingeperkte gebruik in overeenstemming is met de voorwaarden die eventueel aan de toestemming of vergunning tot op de markt brengen zijn verbonden.
51.1. | 1° | | | inrichtingen voor activiteiten van risiconiveau 1 | | | | 3
51.1. | 2° | | | inrichtingen voor activiteiten van maximaal risiconiveau 2 | | | | 1 | G | N
51.1. | 3° | | | inrichtingen voor activiteiten van maximaal risiconiveau 3 | | | | 1 | G | A | M2
51.1. | 4° | | | inrichtingen voor activiteiten van maximaal risiconiveau 4 | | | | 1 | G | A | M2
51.2. | Pathogene organismen
51.2. | andere inrichtingen dan de inrichtingen, vermeld in rubriek 51.1, voor activiteiten waarbij doelbewust pathogene organismen worden gekweekt, opgeslagen, getransporteerd, vernietigd, verwijderd of anderszins gebruikt :
51.2. | 1° | inrichtingen voor activiteiten van maximaal risiconiveau 2 | | | | | | 1 | G | N
51.2. | 2° | inrichtingen voor activiteiten van maximaal risiconiveau 3 | | | | | | 1 | G | A | M2
51.2. | 3° | inrichtingen voor activiteiten van maximaal risiconiveau 4 | | | | | | 1 | G | A | M2
52. | Indirecte lozingen in grondwater Uitzonderingen: 1° indirecte lozingen in grondwater waarvoor een toelating verleend is of een melding met aktename gedaan is overeenkomstig het besluit van de Vlaamse Regering van 14 juli 2023 houdende reglementering inzake de kwaliteit en de productie, de levering en het gebruik van teruggewonnen water; 2° op voorwaarde dat de wettelijke bepalingen worden toegepast: a) de uitspreiding van meststoffen en pesticiden; b) de injectie van kooldioxidestromen met het oog op opslag in geologische formaties die door hun aard blijvend ongeschikt zijn voor andere doeleinden; c) het terugvoeren van bij de winning van aardwarmte opgepompt water in hetzelfde geothermische reservoir.
52.1. | handelingen binnen de waterwingebieden en de beschermingszone type I, II of III
52.1.1. | indirecte lozing in grondwater:
52.1.1. | 1° | | | indirecte lozing van huishoudelijk afvalwater in grondwater | | | | 2 | W
```

### flemish-vlarem-ii-1995 p-6c08047a9c470738e5a54834 (context by lk-b92de4f0-b63c-48fc-906e-f722a023b1d5, lk-d50504ea-2ba6-4851-b9d4-a1cf0fd2c994)

```text
§ 2. ...
```

### flemish-vlarem-ii-1995 p-7381abcb682cd388c348ec47 (cited by lk-b92de4f0-b63c-48fc-906e-f722a023b1d5, lk-d50504ea-2ba6-4851-b9d4-a1cf0fd2c994)

```text
ART. 5.55.1.3. (vanaf 2022-11-26)
```

### flemish-vlarem-ii-1995 p-7d06dd26fbb65b7964bf56f8 (cited by lk-b92de4f0-b63c-48fc-906e-f722a023b1d5, lk-d50504ea-2ba6-4851-b9d4-a1cf0fd2c994)

```text
§ 1. Als de exploitant een boorgat of de erin aangebrachte installatie of een onderdeel ervan, buiten dienst stelt, dekt hij de ontsluiting van de watervoerende laag af met een ondoorlatend materiaal (zwelklei, cement) om verontreiniging of waterverlies te voorkomen.
```

### flemish-vlarem-ii-1995 p-9d87b1d3bdb3d85ebd6f1ecc (context by lk-b92de4f0-b63c-48fc-906e-f722a023b1d5, lk-d50504ea-2ba6-4851-b9d4-a1cf0fd2c994)

```text
ART. 5.55.2.9. (vanaf 2012-03-31)
Als een of meer leidingen van de inrichting buiten dienst worden gesteld, wordt de vloeistof die erin aanwezig is, met antivriesmiddel afgepompt en vervangen door water dat voldoet aan de milieukwaliteitsnormen voor grondwater. Vervolgens wordt de leiding definitief afgesloten en wordt de put buitengebruik gesteld conform de voorwaarden, vermeld in artikel 5.55.1.3.
```

### flemish-vlarem-ii-1995 p-b006366cb1108faae43652c3 (cited by lk-b92de4f0-b63c-48fc-906e-f722a023b1d5, lk-d50504ea-2ba6-4851-b9d4-a1cf0fd2c994)

```text
ART. 5.55.1.1. (vanaf 2012-03-31)
Dit hoofdstuk is van toepassing op de inrichtingen, vermeld in rubriek 55 van de indelingslijst.
Het is verboden die inrichtingen aan te leggen of te exploiteren als ze zich dieper dan 2,5 m onder het maaiveld bevinden en geheel of gedeeltelijk liggen in een beschermingszone van het type I of II van grondwaterwinningen, bestemd voor de openbare watervoorziening, zoals afgebakend ter uitvoering van het besluit van de Vlaamse Regering van 27 maart 1985 houdende nadere regelen voor de afbakening van waterwingebieden en beschermingszones.
```

### flemish-vlarem-ii-1995 p-f23aefc5662f85a6e11b0703 (context by lk-b92de4f0-b63c-48fc-906e-f722a023b1d5, lk-d50504ea-2ba6-4851-b9d4-a1cf0fd2c994)

```text
ART. 6.2.1.1. (vanaf 2012-03-31)
...
```

### flemish-vlarem-ii-1995 p-292b8c8bc6effe3f6e6bd3ef (cited by lk-b92de4f0-b63c-48fc-906e-f722a023b1d5, lk-d50504ea-2ba6-4851-b9d4-a1cf0fd2c994)

```text
§ 2. De exploitant is verplicht een buiten dienst gesteld boorgat of een onderdeel daarvan op te vullen als het een potentieel gevaar betekent voor de kwaliteit van het grondwater. Het boorgat of het onderdeel ervan wordt opgevuld overeenkomstig de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vastgesteld in bijlage 5.53.1 bij dit besluit.
```

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-779b8663826b4b9250478780 (context by lk-b92de4f0-b63c-48fc-906e-f722a023b1d5, lk-d50504ea-2ba6-4851-b9d4-a1cf0fd2c994)

```text
56.2. | 1° | als een nieuwe of extra hoeveelheid water:
56.2. | 1° | a) van 1 tot en met 10 miljoen m³ wordt gestuwd of opgeslagen | | | | | | 2 | W | N
56.2. | 1° | b) van meer dan 10 miljoen m³ wordt gestuwd of opgeslagen | | | | | | 1 | W | B | M2
56.2. | 2° | met een oppervlakte van 15 ha of meer of met een nuttige inhoud van 1 miljoen m³ of meer | | | | | | 1 | W | B | M2
```

### flemish-vlarem-ii-1995 p-a37693d879125ce572552bf9 (context by lk-b92de4f0-b63c-48fc-906e-f722a023b1d5, lk-d50504ea-2ba6-4851-b9d4-a1cf0fd2c994)

```text
ART. 5.53.5.1. (vanaf 2024-10-06)
```

### flemish-vlarem-ii-1995 p-846bb2ff64bc429ad8f7c223 (cited by lk-b92de4f0-b63c-48fc-906e-f722a023b1d5, lk-d50504ea-2ba6-4851-b9d4-a1cf0fd2c994)

```text
§1. De exploitant stelt een tijdelijk of definitief verlaten grondwaterwinning buiten dienst conform de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vastgesteld in bijlage 5.53.1, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995 p-d39c921b1966fad187a5c447 (context by lk-b92de4f0-b63c-48fc-906e-f722a023b1d5, lk-d50504ea-2ba6-4851-b9d4-a1cf0fd2c994)

```text
§2 ...
```

### flemish-vlarem-ii-1995 p-b98214dd7a96cf00315ddee4 (context by lk-b92de4f0-b63c-48fc-906e-f722a023b1d5, lk-d50504ea-2ba6-4851-b9d4-a1cf0fd2c994)

```text
ART 6.9.1.1quater. (vanaf 2024-10-06)
```

### flemish-vlarem-ii-1995 p-e3b915f8b49a954309af79ea (context by lk-b92de4f0-b63c-48fc-906e-f722a023b1d5, lk-d50504ea-2ba6-4851-b9d4-a1cf0fd2c994)

```text
§ 7. Ventilatie- en andere openingen zijn voorzien van roos­ters en/of vliegengaas.
```

### flemish-vlarem-ii-1995 p-3891b22d79b716bd4e93370d (cited by lk-b92de4f0-b63c-48fc-906e-f722a023b1d5, lk-d50504ea-2ba6-4851-b9d4-a1cf0fd2c994)

```text
ART. 6.9.0.1. (vanaf 2010-03-05)
Dit hoofdstuk is van toepassing op niet ingedeelde lozingen in grondwater, winning van grondwater en boringen.
```

### flemish-vlarem-ii-1995 p-06e50ffb12389ad913b211ba (context by lk-b92de4f0-b63c-48fc-906e-f722a023b1d5, lk-d50504ea-2ba6-4851-b9d4-a1cf0fd2c994)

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

### flemish-vlarem-ii-1995 p-3c70bc5d0260b18722a80c34 (context by lk-d50504ea-2ba6-4851-b9d4-a1cf0fd2c994)

```text
§ 3. De toezichthoudende overheid wordt minimaal twee dagen vooraf op de hoogte gebracht van het aanleggen of opvullen van een vergunnings- en meldingsplichtige boring, zodat haar toezichthouders mogelijk aanwezig kunnen zijn.
```

### flemish-vlarem-ii-1995 p-0b51862bac06df15f9cb9289 (context by lk-7016b71a-2f4a-42a2-af92-000000000015)

```text
ART. 5.9.2.1. (vanaf )
```

### flemish-vlarem-ii-1995 p-9706b9a81ae8469647d98d50 (cited by lk-7016b71a-2f4a-42a2-af92-000000000015, lk-7016b71a-2f4a-42a2-af92-000000000016)

```text
§ 1. Een stal dient gebouwd uit duurzame en degelijke materialen overeenkomstig een code van goede praktijk, of bij ontstentenis daarvan volgens de regels van goed vakmanschap, onder het toezicht van een architekt, een ingenieur-architect, een burgerlijk bouwkundig ingenieur, een industrieel ingenieur bouwkunde of een landbouwkundig ingenieur of een bio-ingenieur derwijze dat de hinder voor het leefmilieu wordt voorkomen of beperkt tot de normale burenlast.
```

### flemish-vlarem-ii-1995 p-9c51ab8e48cb5b0274cd3b25 (cited by lk-7016b71a-2f4a-42a2-af92-000000000015, lk-7016b71a-2f4a-42a2-af92-000000000016)

```text
§ 2. De volle vloeren van een stal zijn uitgevoerd in verhard materiaal. Ze moeten mestdicht zijn. Indien nodig dient de mestdichtheid verzekerd te worden door een mestbestendige afdichtingslaag. Deze vloeren hellen af teneinde een gemakkelijke afvoer van mest, mengmest of spoelwaters te verzekeren.
```

### flemish-vlarem-ii-1995 p-149e0225adb13bd1ac71d973 (context by lk-7016b71a-2f4a-42a2-af92-000000000015, lk-7016b71a-2f4a-42a2-af92-000000000016)

```text
§ 8. In de gevallen waarin de overwogen maatregelen op techni­sche gronden niet overeenstemmen met de beste beschikbare technieken dient voorafgaan­delijk een toelating tot afwij­king van de bepa­lingen van § 7 over­eenkomstig het bepaal­de in hoofdstuk 1.2. van dit besluit bekomen. Onge­acht de gekozen metho­de en voordat de toelating tot afwijking respec­tievelijk de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit ­wordt ver­leend, wordt de recht­vaar­diging van deze gron­den, via de geëigende kana­len aan de EU-Commis­sie medege­deeld.
```

### flemish-vlarem-ii-1995 p-e441ea997c66d07e30e989d8 (cited by lk-7016b71a-2f4a-42a2-af92-000000000015, lk-7016b71a-2f4a-42a2-af92-000000000016)

```text
ART. 5.9.1.1. (vanaf 2022-11-26)
De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in de sub-rubrieken 9.1, 9.2, 9.3, 9.4, 9.5, 9.6, 9.7, 9.8 en 9.9 van de indelingslijst alsmede op de opslagplaatsen van dierlijke mest bedoeld in subrubriek 28.2 van de indelingslijst die zijn gehecht aan voormelde inrichtingen.
```

### flemish-vlarem-ii-1995 p-7bbafd93063866bf37a58586 (context by lk-7016b71a-2f4a-42a2-af92-000000000015, lk-7016b71a-2f4a-42a2-af92-000000000016)

```text
ART 5.9.11.3. (vanaf 2022-11-26)
Het gebruik van bedrijfseigen kippenmest als brandstof is toegestaan als aan de bepalingen uit de EU-Verordening nr. 592/2014 is voldaan en de vrijkomende energie steeds nuttig kan worden toegepast. In afwijking van artikel 5.9.11.2 dient niet voldaan te worden aan de bepalingen vermeld in artikel 5.28.3.5.1.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-fce077407baa88e74a356b08 (context by lk-7016b71a-2f4a-42a2-af92-000000000015, lk-7016b71a-2f4a-42a2-af92-000000000016)

```text
5.7.15.2. (23/02/2017 - ...)
[Afdeling 5.7.16. Batchprocessen in de fijnchemie en de farmacie]
5.7.16.1.
5.7.16.1. (... - ...)
[Afdeling 5.7.17. Productie van soda (ing. BVR 16 mei 2014, art. 174, I: 4 oktober 2014)]
5.7.17.1.
5.7.17.1. (03/11/2026 - ...)
5.7.17.2.
5.7.17.2. (04/10/2014 - ...)
HOOFDSTUK 5.8. DIAMANTBEWERKING
5.8.0.1.
5.8.0.1. (04/10/2014 - ...)
HOOFDSTUK 5.9. DIEREN
Afdeling 5.9.1. Toepassingsgebied
5.9.1.1.
5.9.1.1. (26/11/2022 - ...)
5.9.1.2.
5.9.1.2. (01/03/2009 - ...)
Afdeling 5.9.2. [Bijkomende voorwaarden voor de beperking van ammoniakemissie (verv. BVR 18 maart 2016, art. 53, I: 5 september 2016)]
Stallen
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-0d72c7e08c0708f8aa9ff89c (cited by lk-7016b71a-2f4a-42a2-af92-000000000015, lk-7016b71a-2f4a-42a2-af92-000000000016)

```text
5.9.2.1.
5.9.2.1. (... - ...)
Bijkomende [constructie- en gebruiksvoorwaarden (verv. BVR 7 juni 2013, art. 133, I: 20 september 2013)] voor stallen met betrekking tot de beperking van ammoniakemissie
5.9.2.1bis.
5.9.2.1bis. (16/10/2023 - ...)
Opslagplaatsen voor vaste dierlijke mest buiten de stal
5.9.2.2.
5.9.2.2. (01/10/2019 - ...)
Opslagplaatsen voor mengmest
5.9.2.3.
5.9.2.3. (... - ...)
5.9.2.3. (23/02/2017 - ...)
[Plaatsen voorzien voor mestbewerkings of mestverwerkingsinstallaties]
5.9.2.4.
5.9.2.4. (... - ...)
Afdeling 5.9.3. Algemene voorwaarden met betrekking tot de ligging van stallen
5.9.3.1.
5.9.3.1. (01/03/2009 - ...)
Afdeling 5.9.4. Bijkomende voorwaarden met betrekking tot de ligging van varkensstallen
Waarderingspunten
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-b71f7b37dbcf6dd2d5f21a8f (context by lk-7016b71a-2f4a-42a2-af92-000000000015, lk-7016b71a-2f4a-42a2-af92-000000000016)

```text
5.9.4.1.
5.9.4.1. (23/02/2017 - ...)
Waarderingspunten per inrichting
5.9.4.2.
5.9.4.2. (... - ...)
Verbods- en afstandsregels
5.9.4.3.
5.9.4.3. (05/03/2010 - ...)
5.9.4.4.
5.9.4.4. (05/03/2010 - ...)
5.9.4.5.
5.9.4.5. (01/03/2009 - ...)
5.9.4.6.
5.9.4.6. (05/03/2010 - ...)
Afdeling 5.9.5. Bijkomende voorwaarden met betrekking tot de ligging van pluimveestallen
Waarderingspunten
5.9.5.1.
5.9.5.1. (23/02/2017 - ...)
Waarderingspunten per inrichting
5.9.5.2.
```

### flemish-vlarem-ii-1995 p-f0205d4e3a8188f227d0ee04 (context by lk-7016b71a-2f4a-42a2-af92-000000000015, lk-7016b71a-2f4a-42a2-af92-000000000016)

```text
Voor nieuwe systemen, die niet in deze tabel voor­ko­men, kan de aanvra­ger, steunend op een gelijk­waar­dige benadering als deze van voormelde tabel, een gemoti­veerd voorstel doen van bepa­ling van het aan­tal pun­ten. Dit voorstel kan gevoegd worden, hetzij bij het dossier voor een omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, hetzij bij een afwij­kingsaan­vraag op bepalin­gen van dit reglement.
```

### flemish-vlarem-ii-1995 p-177ef3b38459a606f3451472 (cited by lk-7016b71a-2f4a-42a2-af92-000000000015, lk-7016b71a-2f4a-42a2-af92-000000000016)

```text
ART. 5.9.10.1. (vanaf 2017-02-23)
Onverminderd de in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit opgelegde voorwaarden dienen de bestaande stallen en mestopslagplaatsen binnen een termijn van 1 jaar vanaf de datum van inwerkingtreding van dit besluit te voldoen aan de voorwaarden bepaald in artikel 5.9.2.1., § 3, 5.9.2.2. § 1, 2 en 4 en 5.9.2.3., § 1 en in de afdelingen 5.9.7. tot en met 5.9.9. van dit besluit.
```

### flemish-vlarem-ii-1995 p-d9bd884cb76ac9a5eb268ef8 (context by lk-7016b71a-2f4a-42a2-af92-000000000015, lk-7016b71a-2f4a-42a2-af92-000000000016)

```text
ART. 5.9.12.2. (vanaf 2017-02-23)
De inrichting is voorzien van een omheining die de dieren belet te ontsnappen. Aan de zijkanten die uitgeven op andermans woning en op de openbare weg, moet die omheining uit ondoorzichtige elementen met een minimale hoogte van twee meter bestaan. Er moet in een afsluitpoort voorzien worden zodat onbevoegden geen toegang hebben.
De hokken moeten een afdoende geluidsisolatie hebben en rond de hokken en de speelweiden moet er een beplanting worden aangebracht zodat de dieren niet gestoord worden door de omgeving.
Het is verboden inrichtingen waarin meer dan tien honden worden gehouden te exploiteren die geheel gelegen zijn in een woongebied, ander dan een woongebied met een landelijk karakter, of in een woonuitbreidingsgebied.
Alle rustverstorende activiteiten zijn verboden tussen 22 en 7 uur.
De honden worden tussen 22 en 7 uur binnengehouden, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
Kadavers van honden moeten door een destructiebedrijf verwijderd worden. In afwachting van ophaling worden ze in een gesloten recipiënt bewaard.
```

### flemish-vlarem-ii-1995 p-d728504d920e414c530ce438 (context by lk-7016b71a-2f4a-42a2-af92-000000000016)

```text
§ 3. Het is verboden vloeren van stallen, mestkanalen en mestkelders te voorzien van overstorten of afleidingskanalen naar een oppervlaktewater, een openbare riolering, een kunstmatige afvoerweg voor regenwater of naar een verliesput.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-250105fbd372b82b61d3b7f1 (context by lk-7016b71a-2f4a-42a2-af92-000000000016)

```text
- "pneumatisch spuiten": het verstuiven van verf door een snelle luchtstroom;
- "warm spuiten": het spuiten van verf waarvan de viscositeit van de verf is verlaagd door het verhogen van de tempera-tuur van de verf;
- "airless spuiten": het verstuiven van de verf zonder luchtstroom door deze onder zeer hoge druk van circa 4.000 tot circa 20.000 kPa door een nauwe hardmetalen sproeier te spuiten;
- "elektrostatisch spuiten": het verstuiven van verf door middel van een elektrische hoogspanning van circa 90 tot circa 175 kV;
- "elektroforetisch lakken": het aanbrengen van lak door middel van een dompeltank waarin zich de met water verdunbare lak bevindt en waarbij tussen het voorwerp en de wand van de tank een elektrische gelijkspanning wordt aangelegd.
- "emailleren": het op voorwerpen tot smelten brengen van een glasachtige massa die vervolgens in een emailleeroven op hoge temperatuur (circa 800 tot circa 900° C) wordt gebrand met email als resultaat;
- "moffelen": het versneld laten drogen en doorharden van laklagen op voorwerpen door toepassing van objecttempera-turen boven 100 °C.
DEFINITIES BODEM
1° bodem : de bovenste laag van de aardkorst die begrensd is door het vaste gesteente en het aardoppervlak. De bodem bestaat uit minerale deeltjes, organisch materiaal, water, lucht en levende organismen;
2° ondergrond : het gedeelte van de aardkorst dat onder de bodem ligt;
3° bodemmaterialen : de bodemmaterialen, vermeld in artikel 2, 33°, van het Bodemdecreet van 27 oktober 2006.
DEFINITIES PESTICIDEN (hoofdstuk 5.5.)
1° « pesticide » :
a) een gewasbeschermingsmiddel : een gewasbeschermingsmiddel als vermeld in artikel 2 van Verordening (EG) nr. 1107/2009 van het Europees Parlement en de Raad van 21 oktober 2009 betreffende het op de markt brengen van gewasbeschermingsmiddelen en tot intrekking van de Richtlijnen 79/117/EEG en 91/414/EEG van de Raad;
b) een biocide : een biocide als vermeld in artikel 1, § 1, 1°, van het koninklijk besluit van 22 mei 2003 betreffende het op de markt brengen en het gebruiken van biociden;
2° « restvloeistoffen » :
met gewasbeschermingsmiddelen gecontamineerde vloeistoffen, namelijk :
a) de sterk verdunde tankmengsels die overblijven, na doeltreffende reiniging op het veld, van de apparatuur, voor de toepassing van gewasbeschermingsmiddelen;
b) vloeistoffen van het morsen tijdens het vullen van de apparatuur voor de toepassing van gewasbeschermingsmiddelen;
c) vloeistoffen, afkomstig van een inrichting voor het schoonmaken van apparatuur, met uitzondering van hand- en rugspuitapparatuur, voor de toepassing van gewasbeschermingsmiddelen, horende bij een inrichting voor de opslag en het behandelen van restvloeistoffen;
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-2d8611463e548640f87050fb (cited by lk-7016b71a-2f4a-42a2-af92-000000000016)

```text
d) vloeistoffen afkomstig van de reiniging van een inrichting voor het schoonmaken van apparatuur, met uitzondering van hand- en rugspuitapparatuur, voor de toepassing van gewasbeschermingsmiddelen, die horen bij een inrichting voor de opslag en het behandelen van restvloeistoffen.
Definities dieren/opslag mest (hoofdstuk 5.9 en 5.28):
1° vee: alle dieren die voor gebruiks- of winstdoeleinden worden gehouden;
2° gevogelte: alle vogels die ouder zijn dan één week en die in gevangenschap worden gehouden;
3° varkens: zeugen, beren of gebruiksvarkens die ouder zijn dan tien weken;
4° zeug: een vrouwelijk varken dat na de eerste worp in productie wordt gehouden;
5° gedekte jonge zeug: een gedekt vrouwelijk varken, ongeacht de leeftijd, tot het moment van de eerste worp;
6° grote zoogdieren: dieren zoals paarden, koeien en runderen die gespeend zijn;
7° kleine herkauwers: dieren zoals geiten, schapen, hertachtigen, alpaca's en lama's die gespeend zijn;
8° kleine zoogdieren: dieren zoals konijnen, knaagdieren en katten die gespeend zijn;
9° pelsdieren: dieren zoals vossen, marterachtigen, beverachtigen en chinchilla's die gespeend zijn;
10° honden: honden vanaf een leeftijd van zes maanden;
11° meststof: elke stof die een of meer stikstof- of fosforverbindingen bevat en die op het land wordt gebruikt ter bevordering van de gewasgroei, met inbegrip van dierlijke mest, afval van visteeltbedrijven en zuiveringsslib;
12° kunstmest: elke speciaal vervaardigde stof die een of meer mineralen bevat en die wordt aangebracht ter bevordering van de gewasgroei;
13° dierlijke mest: de excrementen van vee of een mengsel van strooisel en excrementen van vee, alsook producten daarvan, met inbegrip van champost en van afval van visteeltbedrijven;
14° andere meststoffen: alle meststoffen die noch kunstmest, noch dierlijke mest zijn;
15° mengmest: dierlijke mest in vloeibare vorm waarvan het gehalte aan droge stof lager dan 20% is;
16° vaste dierlijke mest: andere dierlijke mest dan mengmest;
17° andere vaste meststoffen: andere meststoffen met een droge stofgehalte van ten minste 20%;
18° andere vloeibare meststoffen: andere meststoffen die noch andere vaste meststoffen noch effluenten zijn;
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-2c8828b4eef2965779fa72f3 (cited by lk-7016b71a-2f4a-42a2-af92-000000000016)

```text
19° effluenten: de meststoffen die ontstaan zijn uit de biologische behandeling door middel van nitrificatie en denitrificatie van dierlijke mest of andere meststoffen, met uitzondering van het ontstane slib van de biologische verwerking;
20° opslagplaats voor vaste dierlijke mest: een permanente stapelplaats voor vaste dierlijke mest;
21° opslagplaats voor mengmest: een boven- of ondergronds reservoir voor de opslag van mengmest;
22° foliebassin: een opslagplaats voor mengmest of andere vloeibare meststoffen, uitgevoerd als een met folie beklede grondput;
23° mestzak: een opslagplaats voor mengmest of andere vloeibare meststoffen, die geheel of gedeeltelijk boven het maaiveld ligt, en die voornamelijk gebouwd is uit kunststoffolies waarvan de bodemafdichting en afdichting één geheel vormen;
24° mestkelder: een opslagplaats voor mengmest of andere vloeibare meststoffen, die geheel of gedeeltelijk ligt onder het maaiveld en voorzien is van een afdekking die als vloer kan fungeren;
25° mestsilo: een opslagplaats voor mengmest of andere vloeibare meststoffen, met uitzondering van een foliebassin, een mestzak of een mestkelder;
26° mestdicht: met een zodanig kleine doorlatendheid ten opzichte van dierlijke mest of andere meststoffen dat verontreiniging van bodem, grond- en oppervlaktewater is uitgesloten;
27° kwetsbare zones: de geografisch afgebakende zones die vanuit milieuoogpunt als uiterst bijzonder kwetsbaar, zeer bijzonder kwetsbaar of bijzonder kwetsbaar beschouwd moeten worden ten aanzien van verontreiniging uit organische bronnen;
28° ammoniakemissiearme stal: een stal die gebouwd is volgens een van de technieken zoals beschreven in de lijst vast te stellen bij besluit van de Vlaamse minister;
29° stalmest: een mengsel van stro en uitwerpselen van runderen, paarden, kleine herkauwers of varkens, met een drogestofgehalte van ten minste 20%, waarbij het mengsel als vaste mest is ontstaan door die dieren in ingestrooide stallen te huisvesten of door dierlijke mest met stro te bewerken. Mengsels met uitwerpselen van pluimvee worden niet beschouwd als stalmest, ongeacht het drogestofgehalte of de ontstaanswijze;
30° pluimvee: kippen, kalkoenen, parelhoenders, eenden, ganzen, kwartels, duiven, fazanten en patrijzen, die in gevangenschap worden opgefokt of gehouden voor de fokkerij, voor de productie van vlees of van consumptie-eieren of om in het wild te worden uitgezet;
31° dierentuin: elke inrichting die voor het publiek toegankelijk is gedurende zeven dagen of meer per jaar, met inbegrip van dierenparken, safariparken, dolfinaria, aquaria en gespecialiseerde verzamelingen, waar levende dieren van niet-gedomesticeerde soorten worden gehouden en tentoongesteld;
32° dierenasiel: een instelling, al dan niet openbaar, die beschikt over de gepaste inrichting om onderdak en de nodige verzorging te verschaffen aan dieren die verloren, achtergelaten, verwaarloosd, in beslag genomen of verbeurdverklaard zijn;
33° kinderboerderij: een boerderij die openbaar toegankelijk is en een educatieve functie heeft die erop gericht is kinderen te laten kennismaken met boerderijdieren, zijnde gedomesticeerde dieren (zie bijlage 1 bij het besluit van de Vlaamse Regering van 8 juni 2018 betreffende de erkenning van dierentuinen) aangevuld met de dieren, vermeld in bijlage 2 bij het besluit van de Vlaamse Regering van 8 juni 2018 betreffende de erkenning van dierentuinen.
Definities dierlijke bijproducten (hoofdstuk 5.2, afdeling 5.2.1 en hoofdstuk 5.43)
1° dierlijke bijproducten : de niet voor menselijke consumptie bestemde dierlijke bijproducten en afgeleide producten, vermeld in de verordening Dierlijke Bijproducten (EG) nr. 1069/2009 en haar uitvoerende verordening (EU) nr. 142/2011;
2° verordening Dierlijke Bijproducten (EG) nr. 1069/2009 : verordening (EG) nr. 1069/2009 van het Europees Parlement en de Raad van 21 oktober 2009 tot vaststelling van gezondheidsvoorschriften inzake niet voor menselijke consumptie bestemde dierlijke bijproducten en afgeleide producten en tot intrekking van Verordening (EG) nr. 1774/2002;
3° verordening (EG) nr. 142/2011 : verordening (EG) nr. 142/2011 van de Commissie van 25 februari 2011 tot uitvoering van Verordening (EG) nr. 1069/2009 van het Europees Parlement en de Raad tot vaststelling van gezondheidsvoorschriften inzake niet voor menselijke consumptie bestemde dierlijke bijproducten en afgeleide producten en tot uitvoering van Richtlijn 97/78/EG van de Raad wat betreft bepaalde monsters en producten die vrijgesteld zijn van veterinaire controles aan de grens krachtens die richtlijn;
4° verordening (EU) nr. 592/2014: verordening (EU) nr. 592/2014 van de Commissie van 3 juni 2014 tot wijziging van Verordening (EU) nr. 142/2011 voor wat betreft het gebruik van dierlijke bijproducten en afgeleide producten als brandstof in stookinstallaties.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-d5e59bf2a03207531bb665cd (context by lk-7016b71a-2f4a-42a2-af92-000000000016)

```text
DEFINITIES EMISSIEJAARVERSLAG (HOOFDSTUK 4.1)
- uitstoot: iedere handeling waarbij een verontreinigende stof in het milieu wordt gebracht als gevolg van een menselijke activiteit, ongeacht de vraag of dat opzettelijk of accidenteel, routinematig of anderszins gebeurt, met inbegrip van morsen, emitteren, lozen, injecteren, verwijderen of storten, dan wel via rioleringen zonder voorziening voor de eindbehandeling van afvalwater.
DEFINITIES BEHANDELEN VAN GASSEN (Hoofdstuk 5.16)
- « LPG-station » :
publiek toegankelijke verdeelinstallatie voor de bevoorrading van motorvoertuigen met vloeibaar gemaakte petroleumgassen (LPG);
- "kwetsbare locatie":
een gebied met kwetsbare locatie is een terrein waarop zich een school, een ziekenhuis of een rust- of verzorgingsinstelling bevindt. Met scholen worden de basisscholen (kleuter- en lager onderwijs) en de secundaire scholen bedoeld.;
- « potentiële woning » :
een woning die volgens de regelgeving inzake ruimtelijke ordening op een onbebouwd bouwperceel kan worden gebouwd.
-“lpg-reservoir”:
vaste houder voor de opslag van onder druk vloeibaar gemaakte petroleumgassen, zijnde gassen of mengsels van gassen die rechtstreeks kunnen gevormd worden uit de raffinage van ruwe olie
OZONLAAGAFBREKENDE STOFFEN EN GEFLUOREERDE BROEIKASGASSEN
- "ozonlaagafbrekende stoffen": de stoffen opgesomd in de tabel in bijlage I van verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen en haar latere wijzigingen, met inbegrip van de isomeren ervan, afzonderlijk of in een mengsel, ongeacht of het nieuw geproduceerde, teruggewonnen, gerecycleerde of gegenereerde stoffen betreft;
- "chloorfluorkoolstoffen (CFK's)": de stoffen die zijn opgenomen in groep I van de tabel in bijlage I van verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen en haar latere wijzigingen, met inbegrip van de isomeren ervan;
- "halonen": de stoffen die zijn opgenomen in groep III van de tabel in bijlage I van verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen en haar latere wijzigingen, met inbegrip van de isomeren ervan;
- "gefluoreerde broeikasgassen" : fluorkoolwaterstoffen (HFK's), perfluorkoolstoffen (PFK's), zwavelhexafluoride en andere broeikasgassen die fluor bevatten, vermeld in bijlage I van verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van verordening (EG) nr. 842/2006, afzonderlijk of in een mengsel;
- "fluorkoolwaterstoffen (HFK's)" : de fluorkoolwaterstoffen (HFK's), vermeld in deel 1 van bijlage I van verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van verordening (EG) nr. 842/2006;
- "perfluorkoolstoffen (PFK's)" : de perfluorkoolstoffen (PFK's), vermeld in deel 2 van bijlage I van verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van verordening (EG) nr. 842/2006.
DEFINITIES KOELINSTALLATIES EN WARMTEPOMPEN
- "koelinstallaties": het geheel van de onderdelen en apparaten die nodig zijn voor de werking van een koelsysteem; het gaat hier ook om luchtconditioneringsinstallaties en warmtepompen die een koelsysteem bevatten;
```

### flemish-vlarem-ii-1995 p-f85245b462920e9390f2f163 (context by lk-7016b71a-2f4a-42a2-af92-000000000016)

```text
d) vloeistoffen afkomstig van de reiniging van een inrichting voor het schoonmaken van apparatuur, met uitzondering van hand- en rugspuitapparatuur, voor de toepassing van gewasbeschermingsmiddelen, die horen bij een inrichting voor de opslag en het behandelen van restvloeistoffen.
Definities dieren/opslag mest (hoofdstuk 5.9 en 5.28):
1° vee: alle dieren die voor gebruiks- of winstdoeleinden worden gehouden;
2° gevogelte: alle vogels die ouder zijn dan één week en die in gevangenschap worden gehouden;
3° varkens: zeugen, beren of gebruiksvarkens die ouder zijn dan tien weken;
4° zeug: een vrouwelijk varken dat na de eerste worp in productie wordt gehouden;
5° gedekte jonge zeug: een gedekt vrouwelijk varken, ongeacht de leeftijd, tot het moment van de eerste worp;
6° grote zoogdieren: dieren zoals paarden, koeien en runderen die gespeend zijn;
7° kleine herkauwers: dieren zoals geiten, schapen, hertachtigen, alpaca's en lama's die gespeend zijn;
8° kleine zoogdieren: dieren zoals konijnen, knaagdieren en katten die gespeend zijn;
9° pelsdieren: dieren zoals vossen, marterachtigen, beverachtigen en chinchilla's die gespeend zijn;
10° honden: honden vanaf een leeftijd van zes maanden;
11° meststof: elke stof die een of meer stikstof- of fosforverbindingen bevat en die op het land wordt gebruikt ter bevordering van de gewasgroei, met inbegrip van dierlijke mest, afval van visteeltbedrijven en zuiveringsslib;
12° kunstmest: elke speciaal vervaardigde stof die een of meer mineralen bevat en die wordt aangebracht ter bevordering van de gewasgroei;
13° dierlijke mest: de excrementen van vee of een mengsel van strooisel en excrementen van vee, alsook producten daarvan, met inbegrip van champost en van afval van visteeltbedrijven;
14° andere meststoffen: alle meststoffen die noch kunstmest, noch dierlijke mest zijn;
15° mengmest: dierlijke mest in vloeibare vorm waarvan het gehalte aan droge stof lager dan 20% is;
16° vaste dierlijke mest: andere dierlijke mest dan mengmest;
17° andere vaste meststoffen: andere meststoffen met een droge stofgehalte van ten minste 20%;
18° andere vloeibare meststoffen: andere meststoffen die noch andere vaste meststoffen noch effluenten zijn;
```

### flemish-vlarem-ii-1995 p-e032e7321bad36f5c8cb80d8 (cited by lk-7016b71a-2f4a-42a2-af92-000000000016)

```text
19° effluenten: de meststoffen die ontstaan zijn uit de biologische behandeling door middel van nitrificatie en denitrificatie van dierlijke mest of andere meststoffen, met uitzondering van het ontstane slib van de biologische verwerking;
20° opslagplaats voor vaste dierlijke mest: een permanente stapelplaats voor vaste dierlijke mest;
21° opslagplaats voor mengmest: een boven- of ondergronds reservoir voor de opslag van mengmest;
22° foliebassin: een opslagplaats voor mengmest of andere vloeibare meststoffen, uitgevoerd als een met folie beklede grondput;
23° mestzak: een opslagplaats voor mengmest of andere vloeibare meststoffen, die geheel of gedeeltelijk boven het maaiveld ligt, en die voornamelijk gebouwd is uit kunststoffolies waarvan de bodemafdichting en afdichting één geheel vormen;
24° mestkelder: een opslagplaats voor mengmest of andere vloeibare meststoffen, die geheel of gedeeltelijk ligt onder het maaiveld en voorzien is van een afdekking die als vloer kan fungeren;
25° mestsilo: een opslagplaats voor mengmest of andere vloeibare meststoffen, met uitzondering van een foliebassin, een mestzak of een mestkelder;
26° mestdicht: met een zodanig kleine doorlatendheid ten opzichte van dierlijke mest of andere meststoffen dat verontreiniging van bodem, grond- en oppervlaktewater is uitgesloten;
27° kwetsbare zones: de geografisch afgebakende zones die vanuit milieuoogpunt als uiterst bijzonder kwetsbaar, zeer bijzonder kwetsbaar of bijzonder kwetsbaar beschouwd moeten worden ten aanzien van verontreiniging uit organische bronnen;
28° ammoniakemissiearme stal: een stal die gebouwd is volgens een van de technieken zoals beschreven in de lijst vast te stellen bij besluit van de Vlaamse minister;
29° stalmest: een mengsel van stro en uitwerpselen van runderen, paarden, kleine herkauwers of varkens, met een drogestofgehalte van ten minste 20%, waarbij het mengsel als vaste mest is ontstaan door die dieren in ingestrooide stallen te huisvesten of door dierlijke mest met stro te bewerken. Mengsels met uitwerpselen van pluimvee worden niet beschouwd als stalmest, ongeacht het drogestofgehalte of de ontstaanswijze;
30° pluimvee: kippen, kalkoenen, parelhoenders, eenden, ganzen, kwartels, duiven, fazanten en patrijzen, die in gevangenschap worden opgefokt of gehouden voor de fokkerij, voor de productie van vlees of van consumptie-eieren of om in het wild te worden uitgezet;
31° dierentuin: elke inrichting die voor het publiek toegankelijk is gedurende zeven dagen of meer per jaar, met inbegrip van dierenparken, safariparken, dolfinaria, aquaria en gespecialiseerde verzamelingen, waar levende dieren van niet-gedomesticeerde soorten worden gehouden en tentoongesteld;
32° dierenasiel: een instelling, al dan niet openbaar, die beschikt over de gepaste inrichting om onderdak en de nodige verzorging te verschaffen aan dieren die verloren, achtergelaten, verwaarloosd, in beslag genomen of verbeurdverklaard zijn;
33° kinderboerderij: een boerderij die openbaar toegankelijk is en een educatieve functie heeft die erop gericht is kinderen te laten kennismaken met boerderijdieren, zijnde gedomesticeerde dieren (zie bijlage 1 bij het besluit van de Vlaamse Regering van 8 juni 2018 betreffende de erkenning van dierentuinen) aangevuld met de dieren, vermeld in bijlage 2 bij het besluit van de Vlaamse Regering van 8 juni 2018 betreffende de erkenning van dierentuinen.
Definities dierlijke bijproducten (hoofdstuk 5.2, afdeling 5.2.1 en hoofdstuk 5.43)
1° dierlijke bijproducten : de niet voor menselijke consumptie bestemde dierlijke bijproducten en afgeleide producten, vermeld in de verordening Dierlijke Bijproducten (EG) nr. 1069/2009 en haar uitvoerende verordening (EU) nr. 142/2011;
2° verordening Dierlijke Bijproducten (EG) nr. 1069/2009 : verordening (EG) nr. 1069/2009 van het Europees Parlement en de Raad van 21 oktober 2009 tot vaststelling van gezondheidsvoorschriften inzake niet voor menselijke consumptie bestemde dierlijke bijproducten en afgeleide producten en tot intrekking van Verordening (EG) nr. 1774/2002;
3° verordening (EG) nr. 142/2011 : verordening (EG) nr. 142/2011 van de Commissie van 25 februari 2011 tot uitvoering van Verordening (EG) nr. 1069/2009 van het Europees Parlement en de Raad tot vaststelling van gezondheidsvoorschriften inzake niet voor menselijke consumptie bestemde dierlijke bijproducten en afgeleide producten en tot uitvoering van Richtlijn 97/78/EG van de Raad wat betreft bepaalde monsters en producten die vrijgesteld zijn van veterinaire controles aan de grens krachtens die richtlijn;
4° verordening (EU) nr. 592/2014: verordening (EU) nr. 592/2014 van de Commissie van 3 juni 2014 tot wijziging van Verordening (EU) nr. 142/2011 voor wat betreft het gebruik van dierlijke bijproducten en afgeleide producten als brandstof in stookinstallaties.
```

### flemish-vlarem-ii-1995 p-1587211e3bc08e95ea1b1d77 (context by lk-7016b71a-2f4a-42a2-af92-000000000016)

```text
DEFINITIES EMISSIEJAARVERSLAG (HOOFDSTUK 4.1)
- uitstoot: iedere handeling waarbij een verontreinigende stof in het milieu wordt gebracht als gevolg van een menselijke activiteit, ongeacht de vraag of dat opzettelijk of accidenteel, routinematig of anderszins gebeurt, met inbegrip van morsen, emitteren, lozen, injecteren, verwijderen of storten, dan wel via rioleringen zonder voorziening voor de eindbehandeling van afvalwater.
DEFINITIES BEHANDELEN VAN GASSEN (Hoofdstuk 5.16)
- « LPG-station » :
publiek toegankelijke verdeelinstallatie voor de bevoorrading van motorvoertuigen met vloeibaar gemaakte petroleumgassen (LPG);
- "kwetsbare locatie":
een gebied met kwetsbare locatie is een terrein waarop zich een school, een ziekenhuis of een rust- of verzorgingsinstelling bevindt. Met scholen worden de basisscholen (kleuter- en lager onderwijs) en de secundaire scholen bedoeld.;
- « potentiële woning » :
een woning die volgens de regelgeving inzake ruimtelijke ordening op een onbebouwd bouwperceel kan worden gebouwd.
-“lpg-reservoir”:
vaste houder voor de opslag van onder druk vloeibaar gemaakte petroleumgassen, zijnde gassen of mengsels van gassen die rechtstreeks kunnen gevormd worden uit de raffinage van ruwe olie
OZONLAAGAFBREKENDE STOFFEN EN GEFLUOREERDE BROEIKASGASSEN
- "ozonlaagafbrekende stoffen": de stoffen opgesomd in de tabel in bijlage I van verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen en haar latere wijzigingen, met inbegrip van de isomeren ervan, afzonderlijk of in een mengsel, ongeacht of het nieuw geproduceerde, teruggewonnen, gerecycleerde of gegenereerde stoffen betreft;
- "chloorfluorkoolstoffen (CFK's)": de stoffen die zijn opgenomen in groep I van de tabel in bijlage I van verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen en haar latere wijzigingen, met inbegrip van de isomeren ervan;
- "halonen": de stoffen die zijn opgenomen in groep III van de tabel in bijlage I van verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen en haar latere wijzigingen, met inbegrip van de isomeren ervan;
- "gefluoreerde broeikasgassen" : fluorkoolwaterstoffen (HFK's), perfluorkoolstoffen (PFK's), zwavelhexafluoride en andere broeikasgassen die fluor bevatten, vermeld in bijlage I van verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van verordening (EG) nr. 842/2006, afzonderlijk of in een mengsel;
- "fluorkoolwaterstoffen (HFK's)" : de fluorkoolwaterstoffen (HFK's), vermeld in deel 1 van bijlage I van verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van verordening (EG) nr. 842/2006;
- "perfluorkoolstoffen (PFK's)" : de perfluorkoolstoffen (PFK's), vermeld in deel 2 van bijlage I van verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van verordening (EG) nr. 842/2006.
DEFINITIES KOELINSTALLATIES EN WARMTEPOMPEN
- "koelinstallaties": het geheel van de onderdelen en apparaten die nodig zijn voor de werking van een koelsysteem; het gaat hier ook om luchtconditioneringsinstallaties en warmtepompen die een koelsysteem bevatten;
```

