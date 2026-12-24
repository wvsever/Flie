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
  "seconds": 13.4,
  "detail": "run by the remote factory executor at 4e610ab0d730311df95b43b4a14a86bf54081146"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.9,
  "detail": "run by the remote factory executor at 4e610ab0d730311df95b43b4a14a86bf54081146"
 }
]
```

## lk-98bdb417-219e-4e16-a98c-53cfbd270007

- inputSha256: `7106e135e18d3bd6175ba4e29b586d54b4f181ea9e4c8b06744662f5d965a5d5`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-5058ee12799d18401111187b (context), fire-safety-royal-decree-1994/p-7d971c4afcfeeff80f5b67e5 (cited), fire-safety-royal-decree-1994/p-429b16e8e197f0f7d9a37c80 (context), fire-safety-royal-decree-1994/p-097bcd5d7ec882c4a7d2202b (context), fire-safety-royal-decree-1994/p-3ef6aee48e5bf3bcc7717fc2 (cited), fire-safety-royal-decree-1994/p-91b384087c9ead6fedf813f5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-98bdb417-219e-4e16-a98c-53cfbd270007","kind":"exception","title":"Parking smoke extraction autonomous power exception","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-7d971c4afcfeeff80f5b67e5","quote":"In afwijking van de norm NBN S 21-208-2 en van het punt 6.5.3 van de bijlagen 2/1, 3/1 en 4/1, moet de RWA-installatie niet gevoed worden met een autonome stroombron voor de parkings die een totale oppervlakte kleiner dan of gelijk aan 2500 m2 hebben."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"<KB 2022-05-20/16, art. 51, 010; Inwerkingtreding : 01-07-2022>"}],"actor":{"text":"Parking RWA designer","evidenceIds":["e1"]},"action":{"text":"Under the specified derogation, a parking RWA installation does not require autonomous power when the total parking area is at most 2500 m2.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidated Royal Decree. Confirm applicable annex, classification, permit date, exclusions, referenced tables, standards and fire authority interpretation. Missing figures require authentic publication. Not a design certificate.","Proposed research; independent full-context review and applicability verification remain pending. Empty claim arrays are not proof that no conditions or exceptions exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-01","evidenceIds":["e2"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 7. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-98bdb417-219e-4e16-a98c-53cfbd270008

- inputSha256: `e34937b092a2cb8b2e4e60244e2d1b67516a7e22852e3c01288ea156891ea318`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-7d971c4afcfeeff80f5b67e5 (context), fire-safety-royal-decree-1994/p-429b16e8e197f0f7d9a37c80 (cited), fire-safety-royal-decree-1994/p-e8d893a58b89e6a4f1454dbf (context), fire-safety-royal-decree-1994/p-097bcd5d7ec882c4a7d2202b (context), fire-safety-royal-decree-1994/p-3ef6aee48e5bf3bcc7717fc2 (cited), fire-safety-royal-decree-1994/p-91b384087c9ead6fedf813f5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-98bdb417-219e-4e16-a98c-53cfbd270008","kind":"exception","title":"Smoke damper classification for multiple parking subcompartments","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-429b16e8e197f0f7d9a37c80","quote":"In afwijking van het punt 6.7.4 van de bijlagen 2/1, 3/1 et 4/1, wanneer de RWA-installatie meerdere deelcompartimenten bedient, mogen de rookkleppen en -registerkleppen op de grenzen van het deelcompartiment behoren tot klasse E600 60 (ve-ho i(-)o) MA single volgens de norm NBN EN 12101-8."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"<KB 2022-05-20/16, art. 51, 010; Inwerkingtreding : 01-07-2022>"}],"actor":{"text":"Parking RWA designer","evidenceIds":["e1"]},"action":{"text":"Where the RWA system serves multiple subcompartments, the stated derogation allows smoke and register dampers at subcompartment boundaries in class E600 60 (ve-ho i(-)o) MA single under NBN EN 12101-8.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidated Royal Decree. Confirm applicable annex, classification, permit date, exclusions, referenced tables, standards and fire authority interpretation. Missing figures require authentic publication. Not a design certificate.","Proposed research; independent full-context review and applicability verification remain pending. Empty claim arrays are not proof that no conditions or exceptions exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-01","evidenceIds":["e2"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 7. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-98bdb417-219e-4e16-a98c-53cfbd270009

- inputSha256: `dc367acd8f46429d917b7f2c6de2ef726cb8b2cc018a567eeafa6912b906735e`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-429b16e8e197f0f7d9a37c80 (context), fire-safety-royal-decree-1994/p-e8d893a58b89e6a4f1454dbf (cited), fire-safety-royal-decree-1994/p-89445d89c39bc4ad17761097 (context), fire-safety-royal-decree-1994/p-097bcd5d7ec882c4a7d2202b (context), fire-safety-royal-decree-1994/p-3ef6aee48e5bf3bcc7717fc2 (cited), fire-safety-royal-decree-1994/p-91b384087c9ead6fedf813f5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-98bdb417-219e-4e16-a98c-53cfbd270009","kind":"threshold","title":"Type 3 parking smoke exhaust flow","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-e8d893a58b89e6a4f1454dbf","quote":"Het rookafvoersysteem verzekert een afvoerdebiet van minstens 120.000 m3/h."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"<KB 2022-05-20/16, art. 51, 010; Inwerkingtreding : 01-07-2022>"}],"actor":{"text":"Parking RWA type 3 designer","evidenceIds":["e1"]},"action":{"text":"Provide a smoke extraction flow rate of at least 120000 m3/h under the eligible type 3 design.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidated Royal Decree. Confirm applicable annex, classification, permit date, exclusions, referenced tables, standards and fire authority interpretation. Missing figures require authentic publication. Not a design certificate.","Check type 3 eligibility under point 3.3.3.3 before applying this value.","Proposed research; independent full-context review and applicability verification remain pending. Empty claim arrays are not proof that no conditions or exceptions exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-01","evidenceIds":["e2"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 7. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-98bdb417-219e-4e16-a98c-53cfbd27000a

- inputSha256: `34b6fd148840a1cff48c0ea3fde06f88647c5583fe272bb5c2c7c250ee72f092`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-89445d89c39bc4ad17761097 (context), fire-safety-royal-decree-1994/p-1f82148e90e52876bb7df46f (cited), fire-safety-royal-decree-1994/p-9c908d86969acde3ab2424a1 (context), fire-safety-royal-decree-1994/p-097bcd5d7ec882c4a7d2202b (context), fire-safety-royal-decree-1994/p-3ef6aee48e5bf3bcc7717fc2 (cited), fire-safety-royal-decree-1994/p-91b384087c9ead6fedf813f5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-98bdb417-219e-4e16-a98c-53cfbd27000a","kind":"obligation","title":"Parking subcompartment wall fire resistance","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-1f82148e90e52876bb7df46f","quote":"De wanden van een deelcompartiment hebben EI 60."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"<KB 2022-05-20/16, art. 51, 010; Inwerkingtreding : 01-07-2022>"}],"actor":{"text":"Parking subcompartment designer","evidenceIds":["e1"]},"action":{"text":"Provide EI60 walls for subcompartments; separately verify opening and closure requirements and whether subcompartmentation is required.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidated Royal Decree. Confirm applicable annex, classification, permit date, exclusions, referenced tables, standards and fire authority interpretation. Missing figures require authentic publication. Not a design certificate.","Proposed research; independent full-context review and applicability verification remain pending. Empty claim arrays are not proof that no conditions or exceptions exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-01","evidenceIds":["e2"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 7. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-98bdb417-219e-4e16-a98c-53cfbd27000b

- inputSha256: `2fea34478522fe5c955770d57ad4bdafb0caabf487f59a8321fbe5e359d275b1`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-1f82148e90e52876bb7df46f (context), fire-safety-royal-decree-1994/p-9c908d86969acde3ab2424a1 (cited), fire-safety-royal-decree-1994/p-bd457bd8be7f722ea44c74fa (context), fire-safety-royal-decree-1994/p-097bcd5d7ec882c4a7d2202b (context), fire-safety-royal-decree-1994/p-3ef6aee48e5bf3bcc7717fc2 (cited), fire-safety-royal-decree-1994/p-91b384087c9ead6fedf813f5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-98bdb417-219e-4e16-a98c-53cfbd27000b","kind":"obligation","title":"Automatic parking subcompartment closure in fire","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-9c908d86969acde3ab2424a1","quote":"De deuren en afsluitingen van de deelcompartimenten sluiten automatisch bij brand, behalve deze die nodig zijn voor de werking van de eventuele RWA-installatie."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"<KB 2022-05-20/16, art. 51, 010; Inwerkingtreding : 01-07-2022>"}],"actor":{"text":"Parking subcompartment designer and operator","evidenceIds":["e1"]},"action":{"text":"Ensure subcompartment doors and closures close automatically in case of fire, except those needed for operation of any RWA system.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidated Royal Decree. Confirm applicable annex, classification, permit date, exclusions, referenced tables, standards and fire authority interpretation. Missing figures require authentic publication. Not a design certificate.","Proposed research; independent full-context review and applicability verification remain pending. Empty claim arrays are not proof that no conditions or exceptions exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-01","evidenceIds":["e2"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 7. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-98bdb417-219e-4e16-a98c-53cfbd27000c

- inputSha256: `a4e52992f45a6c11ade5b1fb5a154cd5c8a594f38807b11e32694be0afbbe6bc`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-9c908d86969acde3ab2424a1 (cited), fire-safety-royal-decree-1994/p-bd457bd8be7f722ea44c74fa (cited), fire-safety-royal-decree-1994/p-50da9d75fd857cc05738c05e (context), fire-safety-royal-decree-1994/p-db365f71a2b12d78682f68e2 (context), fire-safety-royal-decree-1994/p-0d598006d532b120476fadf5 (cited), fire-safety-royal-decree-1994/p-5058ee12799d18401111187b (context), fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (context), fire-safety-royal-decree-1994/p-097bcd5d7ec882c4a7d2202b (context), fire-safety-royal-decree-1994/p-3ef6aee48e5bf3bcc7717fc2 (cited), fire-safety-royal-decree-1994/p-91b384087c9ead6fedf813f5 (context), fire-safety-royal-decree-1994/p-1f82148e90e52876bb7df46f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-98bdb417-219e-4e16-a98c-53cfbd27000c","kind":"threshold","title":"Parking ventilation opening dimensions","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-bd457bd8be7f722ea44c74fa","quote":"De verluchtingsopening heeft een doorsnede van minstens 5 m2. De doorsnede van de verluchtingsopening wordt bepaald door eventuele obstructies aan de binnenkant van het afvoersysteem af te trekken, zoals bedieningen, verluchtingsluiken en schoepen."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-bd457bd8be7f722ea44c74fa","quote":"De kleinste afmeting van de verluchtingsopening is groter dan of gelijk aan dan 1 m."},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0d598006d532b120476fadf5","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de parkings bedoeld in het punt 5.2.4 van de bijlagen 2/1, 3/1 et 4/1 van dit besluit."},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de op te richten gebouwen;"},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de uitbreidingen aan bestaande gebouwen maar beperkt tot het gedeelte van de uitbreiding."},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"De basisnormen zijn niet van toepassing op bestaande gebouwen."},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de hoge en middelhoge gebouwen waarvoor de bouwaanvraag werd ingediend vóór 26 mei 1995;"},{"id":"e8","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de lage gebouwen waarvoor de bouwaanvraag werd ingediend vóór 1 januari 1998."},{"id":"e9","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"(4)<KB 2022-05-20/16, art. 51, 010; Inwerkingtreding : 01-07-2022>"},{"id":"e10","sourceId":"fire-safety-royal-decree-1994","passageId":"p-9c908d86969acde3ab2424a1","quote":"Dit beveiligingstype is slechts van toepassing op een deelcompartiment:"},{"id":"e11","sourceId":"fire-safety-royal-decree-1994","passageId":"p-9c908d86969acde3ab2424a1","quote":"a) met een oppervlakte kleiner dan of gelijk aan 1250 m2 en bovengronds;"},{"id":"e12","sourceId":"fire-safety-royal-decree-1994","passageId":"p-9c908d86969acde3ab2424a1","quote":"b) met een oppervlakte kleiner dan of gelijk aan 1250 m2 en een diepte kleiner dan of gelijk aan 7 m;"},{"id":"e13","sourceId":"fire-safety-royal-decree-1994","passageId":"p-9c908d86969acde3ab2424a1","quote":"waarvan de afstand d groter dan of gelijk is aan 0,6 D (zie plaat 7.5);"},{"id":"e14","sourceId":"fire-safety-royal-decree-1994","passageId":"p-9c908d86969acde3ab2424a1","quote":"en op voorwaarde dat de totale oppervlakte van de parking kleiner dan of gelijk is aan 60 000 m2."},{"id":"e15","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"<KB 2022-05-20/16, art. 53, 010; Inwerkingtreding : 01-07-2022>"},{"id":"e16","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"<KB 2003-04-04/58, art. 1, 005; Inwerkingtreding : 04-04-2003>"}],"actor":{"text":"Parking designer applying the ventilation opening protection type","evidenceIds":["e1","e2"]},"action":{"text":"Provide at least 5 m2 clear cross section after deducting obstructions and a minimum opening dimension of at least 1 m.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Applies only to the parkings referred to in point 5.2.4 of annexes 2/1, 3/1 and 4/1 (low, medium-high and high buildings) (annex 7 point 3.2). Point 5.2.4 of those annexes is archived only as an image, so which parkings it covers stays unknown. Parkings of industrial buildings under annex 6 are not referred to by point 3.2.","evidenceIds":["e3"]},{"text":"The annexes apply only to buildings to be constructed and to extensions of existing buildings, limited to the extension (art. 1); they do not apply to existing buildings, that is high and medium-high buildings whose building application was submitted before 26 May 1995 and low buildings whose building application was submitted before 1 January 1998.","evidenceIds":["e4","e5","e6","e7","e8"]},{"text":"The \"Ventilatieopening\" (ventilation opening) protection type of point 3.3.6 may be used only for a subcompartment of at most 1250 m2 that is above ground or at most 7 m deep, whose distance d is at least 0.6 D (D and d as defined in point 3.3.6; plate 7.5 is an image and not archived), and only if the parking's total area is at most 60 000 m2.","evidenceIds":["e10","e11","e12","e13","e14"]}],"timing":[{"text":"Chapter 3 of annex 7 was inserted by the royal decree of 20 May 2022 (art. 51), in force from 1 July 2022. Chapter 3 itself contains no transitional provision; which buildings it governs by building application date depends on the transitional and entry-into-force rules of that decree and of annexes 2/1, 3/1 and 4/1, which are not archived, so applicability by date stays unknown.","evidenceIds":["e9"]}],"quantities":[{"text":"Clear cross-section of the ventilation opening: at least 5 m2 (inclusive), measured after deducting internal obstructions of the exhaust system such as controls, ventilation hatches and blades.","evidenceIds":["e1"]},{"text":"Smallest dimension of the ventilation opening: at least 1 m (inclusive).","evidenceIds":["e2"]}],"limitations":["Archived Dutch consolidated Royal Decree. Confirm applicable annex, classification, permit date, exclusions, referenced tables, standards and fire authority interpretation. Missing figures require authentic publication. Not a design certificate.","LR5 improvement 2026-12-16: two blind Opus initial reviews (run-lr5-opus-w11-41e4-a and -b, package lp-41e47743ede97b41b0fdd216) found that the record read as applying to every parking. Added the chapter scope of annex 7 point 3.2 (parkings referred to in point 5.2.4 of annexes 2/1, 3/1 and 4/1) and the art. 1 scope (new buildings and extensions; existing buildings excluded with their application-date cut-offs) as conditions, and the insertion of chapter 3 from 1 July 2022 as timing. Annexes 2/1, 3/1 and 4/1 are archived only as images and annex 1 (terminology) is not reproduced, so their content, the royal decree of 20 May 2022 (its own transitional rules) and any later annex version remain unknown. Under art. 2, second paragraph, a building meeting the matching specifications for a later application of the same category is presumed compliant. Regional rules may add requirements. Not a design certificate. The quantities and the point 3.3.6 eligibility limits of the ventilation-opening type are now stated explicitly.","Proposed research; independent full-context review and applicability verification remain pending. Empty claim arrays are not proof that no conditions or exceptions exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from fire-safety-royal-decree-1994 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-01","evidenceIds":["e15","e16"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 7, Art. 1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-98bdb417-219e-4e16-a98c-53cfbd27000d

- inputSha256: `c10f6630ec2146f6e5af663f9215286b8576617a729a775721d9669aa8c5057a`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-bd457bd8be7f722ea44c74fa (context), fire-safety-royal-decree-1994/p-50da9d75fd857cc05738c05e (cited), fire-safety-royal-decree-1994/p-2f34daf29b79eeea15044877 (context), fire-safety-royal-decree-1994/p-db365f71a2b12d78682f68e2 (context), fire-safety-royal-decree-1994/p-0d598006d532b120476fadf5 (cited), fire-safety-royal-decree-1994/p-5058ee12799d18401111187b (context), fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (context), fire-safety-royal-decree-1994/p-097bcd5d7ec882c4a7d2202b (context), fire-safety-royal-decree-1994/p-3ef6aee48e5bf3bcc7717fc2 (cited), fire-safety-royal-decree-1994/p-91b384087c9ead6fedf813f5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-98bdb417-219e-4e16-a98c-53cfbd27000d","kind":"exception","title":"Parking hose reel exception for sprinkler protection","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-50da9d75fd857cc05738c05e","quote":"In afwijking van het punt 6.8.5.3 van de bijlagen 2/1, 3/1 en 4/1 is voor de parkeerbouwlagen uitgerust met een sprinklerinstallatie geen enkele muurhaspel vereist. De specifieke eisen voor muurhydranten blijven van toepassing."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0d598006d532b120476fadf5","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de parkings bedoeld in het punt 5.2.4 van de bijlagen 2/1, 3/1 et 4/1 van dit besluit."},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de op te richten gebouwen;"},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de uitbreidingen aan bestaande gebouwen maar beperkt tot het gedeelte van de uitbreiding."},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"De basisnormen zijn niet van toepassing op bestaande gebouwen."},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de hoge en middelhoge gebouwen waarvoor de bouwaanvraag werd ingediend vóór 26 mei 1995;"},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de lage gebouwen waarvoor de bouwaanvraag werd ingediend vóór 1 januari 1998."},{"id":"e8","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"(4)<KB 2022-05-20/16, art. 51, 010; Inwerkingtreding : 01-07-2022>"},{"id":"e9","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"<KB 2022-05-20/16, art. 53, 010; Inwerkingtreding : 01-07-2022>"},{"id":"e10","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"<KB 2003-04-04/58, art. 1, 005; Inwerkingtreding : 04-04-2003>"}],"actor":{"text":"Parking fire protection designer","evidenceIds":["e1"]},"action":{"text":"By derogation from point 6.8.5.3 of annexes 2/1, 3/1 and 4/1, no wall-mounted hose reel is required for parking floors equipped with a sprinkler installation; the specific requirements for wall hydrants continue to apply.","evidenceIds":["e1"]},"conditions":[{"text":"Applies only to the parkings referred to in point 5.2.4 of annexes 2/1, 3/1 and 4/1 (low, medium-high and high buildings) (annex 7 point 3.2). Point 5.2.4 of those annexes is archived only as an image, so which parkings it covers stays unknown. Parkings of industrial buildings under annex 6 are not referred to by point 3.2.","evidenceIds":["e2"]},{"text":"The annexes apply only to buildings to be constructed and to extensions of existing buildings, limited to the extension (art. 1); they do not apply to existing buildings, that is high and medium-high buildings whose building application was submitted before 26 May 1995 and low buildings whose building application was submitted before 1 January 1998.","evidenceIds":["e3","e4","e5","e6","e7"]}],"timing":[{"text":"Chapter 3 of annex 7 was inserted by the royal decree of 20 May 2022 (art. 51), in force from 1 July 2022. Chapter 3 itself contains no transitional provision; which buildings it governs by building application date depends on the transitional and entry-into-force rules of that decree and of annexes 2/1, 3/1 and 4/1, which are not archived, so applicability by date stays unknown.","evidenceIds":["e8"]}],"limitations":["Archived Dutch consolidated Royal Decree. Confirm applicable annex, classification, permit date, exclusions, referenced tables, standards and fire authority interpretation. Missing figures require authentic publication. Not a design certificate.","LR5 improvement 2026-12-16: two blind Opus initial reviews (run-lr5-opus-w11-41e4-a and -b, package lp-41e47743ede97b41b0fdd216) found that the record read as applying to every parking. Added the chapter scope of annex 7 point 3.2 (parkings referred to in point 5.2.4 of annexes 2/1, 3/1 and 4/1) and the art. 1 scope (new buildings and extensions; existing buildings excluded with their application-date cut-offs) as conditions, and the insertion of chapter 3 from 1 July 2022 as timing. Annexes 2/1, 3/1 and 4/1 are archived only as images and annex 1 (terminology) is not reproduced, so their content, the royal decree of 20 May 2022 (its own transitional rules) and any later annex version remain unknown. Under art. 2, second paragraph, a building meeting the matching specifications for a later application of the same category is presumed compliant. Regional rules may add requirements. Not a design certificate. The derogated provision, point 6.8.5.3 of annexes 2/1, 3/1 and 4/1, is now named in the action and recorded as an unresolved EXCEPTION_TO reference because its text is not archived.","Proposed research; independent full-context review and applicability verification remain pending. Empty claim arrays are not proof that no conditions or exceptions exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from fire-safety-royal-decree-1994 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"unresolvedReferences":[{"type":"EXCEPTION_TO","citation":"Point 6.8.5.3 of annexes 2/1, 3/1 and 4/1 to the royal decree of 7 July 1994 (hose-reel requirement)","evidenceIds":["e1"],"sourceId":"fire-safety-royal-decree-1994","note":"Annexes 2/1, 3/1 and 4/1 are archived only as images; the content of the derogated point 6.8.5.3 is unknown and no proposition records it."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-01","evidenceIds":["e9","e10"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 7, Art. 1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-98bdb417-219e-4e16-a98c-53cfbd27000f

- inputSha256: `b40843c666ceb446a7f6314f501ff81e26fb2be39811e3db021f33a25d7d454c`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-2f34daf29b79eeea15044877 (context), fire-safety-royal-decree-1994/p-cc0fa5eed8ce0646df3db43c (cited), fire-safety-royal-decree-1994/p-6b95eb3db7ca40a567fe7f07 (cited), fire-safety-royal-decree-1994/p-b9dca0cac0892553208bed84 (context), fire-safety-royal-decree-1994/p-db365f71a2b12d78682f68e2 (context), fire-safety-royal-decree-1994/p-0d598006d532b120476fadf5 (cited), fire-safety-royal-decree-1994/p-5058ee12799d18401111187b (context), fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (context), fire-safety-royal-decree-1994/p-097bcd5d7ec882c4a7d2202b (context), fire-safety-royal-decree-1994/p-3ef6aee48e5bf3bcc7717fc2 (cited), fire-safety-royal-decree-1994/p-91b384087c9ead6fedf813f5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-98bdb417-219e-4e16-a98c-53cfbd27000f","kind":"obligation","title":"Parking floor minimum exit count","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cc0fa5eed8ce0646df3db43c","quote":"minstens twee uitgangen"},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-6b95eb3db7ca40a567fe7f07","quote":"enkele uitgang per parkeerbouwlaag voldoende"},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-6b95eb3db7ca40a567fe7f07","quote":"de parking zich in de hoogte uitstrekt over maximum twee bouwlagen"},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-6b95eb3db7ca40a567fe7f07","quote":"ondergronds bevindt op een diepte groter dan 7 m of bovengronds hoger dan 7 m"},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-6b95eb3db7ca40a567fe7f07","quote":"15m bevindt van de toegang tot de evacuatieweg die naar de uitgang leidt"},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-6b95eb3db7ca40a567fe7f07","quote":"30m van de toegang tot de uitgang bevindt"},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0d598006d532b120476fadf5","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de parkings bedoeld in het punt 5.2.4 van de bijlagen 2/1, 3/1 et 4/1 van dit besluit."},{"id":"e8","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de op te richten gebouwen;"},{"id":"e9","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de uitbreidingen aan bestaande gebouwen maar beperkt tot het gedeelte van de uitbreiding."},{"id":"e10","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"De basisnormen zijn niet van toepassing op bestaande gebouwen."},{"id":"e11","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de hoge en middelhoge gebouwen waarvoor de bouwaanvraag werd ingediend vóór 26 mei 1995;"},{"id":"e12","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de lage gebouwen waarvoor de bouwaanvraag werd ingediend vóór 1 januari 1998."},{"id":"e13","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"(4)<KB 2022-05-20/16, art. 51, 010; Inwerkingtreding : 01-07-2022>"},{"id":"e14","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"<KB 2022-05-20/16, art. 53, 010; Inwerkingtreding : 01-07-2022>"},{"id":"e15","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"<KB 2003-04-04/58, art. 1, 005; Inwerkingtreding : 04-04-2003>"}],"actor":{"text":"Parking evacuation designer","evidenceIds":["e1"]},"action":{"text":"Provide at least two exits per parking floor, subject to the separate conditional single-exit derogation.","evidenceIds":["e1"]},"conditions":[{"text":"Applies only to the parkings referred to in point 5.2.4 of annexes 2/1, 3/1 and 4/1 (low, medium-high and high buildings) (annex 7 point 3.2). Point 5.2.4 of those annexes is archived only as an image, so which parkings it covers stays unknown. Parkings of industrial buildings under annex 6 are not referred to by point 3.2.","evidenceIds":["e7"]},{"text":"The annexes apply only to buildings to be constructed and to extensions of existing buildings, limited to the extension (art. 1); they do not apply to existing buildings, that is high and medium-high buildings whose building application was submitted before 26 May 1995 and low buildings whose building application was submitted before 1 January 1998.","evidenceIds":["e8","e9","e10","e11","e12"]}],"exceptions":[{"text":"One exit per parking floor suffices only if the parking spans at most two floors; neither is more than 7 m below or above ground; every point is within 15 m of access to an evacuation route leading to the exit and within 30 m of access to the exit.","evidenceIds":["e2","e3","e4","e5","e6"]}],"timing":[{"text":"Chapter 3 of annex 7 was inserted by the royal decree of 20 May 2022 (art. 51), in force from 1 July 2022. Chapter 3 itself contains no transitional provision; which buildings it governs by building application date depends on the transitional and entry-into-force rules of that decree and of annexes 2/1, 3/1 and 4/1, which are not archived, so applicability by date stays unknown.","evidenceIds":["e13"]}],"limitations":["Archived Dutch consolidated Royal Decree. Confirm applicable annex, classification, permit date, exclusions, referenced tables, standards and fire authority interpretation. Missing figures require authentic publication. Not a design certificate.","Read Annex 7 points 3.2 and 3.7.1–3.7.3 together; the single-exit derogation is cumulative. Establish the applicable permit regime, relevant annex and height/depth reference before applying it.","LR5 improvement 2026-12-16: two blind Opus initial reviews (run-lr5-opus-w11-41e4-a and -b, package lp-41e47743ede97b41b0fdd216) found that the record read as applying to every parking. Added the chapter scope of annex 7 point 3.2 (parkings referred to in point 5.2.4 of annexes 2/1, 3/1 and 4/1) and the art. 1 scope (new buildings and extensions; existing buildings excluded with their application-date cut-offs) as conditions, and the insertion of chapter 3 from 1 July 2022 as timing. Annexes 2/1, 3/1 and 4/1 are archived only as images and annex 1 (terminology) is not reproduced, so their content, the royal decree of 20 May 2022 (its own transitional rules) and any later annex version remain unknown. Under art. 2, second paragraph, a building meeting the matching specifications for a later application of the same category is presumed compliant. Regional rules may add requirements. Not a design certificate.","Proposed research; independent full-context review and applicability verification remain pending. Empty claim arrays are not proof that no conditions or exceptions exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from fire-safety-royal-decree-1994 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-01","evidenceIds":["e14","e15"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 7, Art. 1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-98bdb417-219e-4e16-a98c-53cfbd270010

- inputSha256: `9da0b6ef7c72281d070f9c9f20f6bc41559bd7ef856a3feb399fb8c96f41b765`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-cc0fa5eed8ce0646df3db43c (context), fire-safety-royal-decree-1994/p-6b95eb3db7ca40a567fe7f07 (cited), fire-safety-royal-decree-1994/p-b9dca0cac0892553208bed84 (context), fire-safety-royal-decree-1994/p-db365f71a2b12d78682f68e2 (context), fire-safety-royal-decree-1994/p-0d598006d532b120476fadf5 (cited), fire-safety-royal-decree-1994/p-5058ee12799d18401111187b (context), fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (context), fire-safety-royal-decree-1994/p-097bcd5d7ec882c4a7d2202b (context), fire-safety-royal-decree-1994/p-3ef6aee48e5bf3bcc7717fc2 (cited), fire-safety-royal-decree-1994/p-91b384087c9ead6fedf813f5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-98bdb417-219e-4e16-a98c-53cfbd270010","kind":"threshold","title":"Parking evacuation minimum useful widths","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-6b95eb3db7ca40a567fe7f07","quote":"De nuttige breedte van de evacuatiewegen, vluchtterrassen, uitgangen en hun toegangs-, uitgangs- of doorgangsdeuren bedraagt ten minste 0,80 m voor de evacuatiewegen, de uitgangen en de deuren en ten minste 0,60 m voor de vluchtterrassen."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0d598006d532b120476fadf5","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de parkings bedoeld in het punt 5.2.4 van de bijlagen 2/1, 3/1 et 4/1 van dit besluit."},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de op te richten gebouwen;"},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de uitbreidingen aan bestaande gebouwen maar beperkt tot het gedeelte van de uitbreiding."},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"De basisnormen zijn niet van toepassing op bestaande gebouwen."},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de hoge en middelhoge gebouwen waarvoor de bouwaanvraag werd ingediend vóór 26 mei 1995;"},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de lage gebouwen waarvoor de bouwaanvraag werd ingediend vóór 1 januari 1998."},{"id":"e8","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"(4)<KB 2022-05-20/16, art. 51, 010; Inwerkingtreding : 01-07-2022>"},{"id":"e9","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"<KB 2022-05-20/16, art. 53, 010; Inwerkingtreding : 01-07-2022>"},{"id":"e10","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"<KB 2003-04-04/58, art. 1, 005; Inwerkingtreding : 04-04-2003>"}],"actor":{"text":"Parking evacuation designer","evidenceIds":["e1"]},"action":{"text":"Provide at least 0.80 m useful width for evacuation routes, exits and doors and at least 0.60 m for escape terraces.","evidenceIds":["e1"]},"conditions":[{"text":"Applies only to the parkings referred to in point 5.2.4 of annexes 2/1, 3/1 and 4/1 (low, medium-high and high buildings) (annex 7 point 3.2). Point 5.2.4 of those annexes is archived only as an image, so which parkings it covers stays unknown. Parkings of industrial buildings under annex 6 are not referred to by point 3.2.","evidenceIds":["e2"]},{"text":"The annexes apply only to buildings to be constructed and to extensions of existing buildings, limited to the extension (art. 1); they do not apply to existing buildings, that is high and medium-high buildings whose building application was submitted before 26 May 1995 and low buildings whose building application was submitted before 1 January 1998.","evidenceIds":["e3","e4","e5","e6","e7"]}],"timing":[{"text":"Chapter 3 of annex 7 was inserted by the royal decree of 20 May 2022 (art. 51), in force from 1 July 2022. Chapter 3 itself contains no transitional provision; which buildings it governs by building application date depends on the transitional and entry-into-force rules of that decree and of annexes 2/1, 3/1 and 4/1, which are not archived, so applicability by date stays unknown.","evidenceIds":["e8"]}],"limitations":["Archived Dutch consolidated Royal Decree. Confirm applicable annex, classification, permit date, exclusions, referenced tables, standards and fire authority interpretation. Missing figures require authentic publication. Not a design certificate.","LR5 improvement 2026-12-16: two blind Opus initial reviews (run-lr5-opus-w11-41e4-a and -b, package lp-41e47743ede97b41b0fdd216) found that the record read as applying to every parking. Added the chapter scope of annex 7 point 3.2 (parkings referred to in point 5.2.4 of annexes 2/1, 3/1 and 4/1) and the art. 1 scope (new buildings and extensions; existing buildings excluded with their application-date cut-offs) as conditions, and the insertion of chapter 3 from 1 July 2022 as timing. Annexes 2/1, 3/1 and 4/1 are archived only as images and annex 1 (terminology) is not reproduced, so their content, the royal decree of 20 May 2022 (its own transitional rules) and any later annex version remain unknown. Under art. 2, second paragraph, a building meeting the matching specifications for a later application of the same category is presumed compliant. Regional rules may add requirements. Not a design certificate. Point 3.7.4 also makes the evacuation routes of a parking subject to point 4.4 of annexes 2/1, 3/1 and 4/1 (not archived), so any further width rule there is unknown.","Proposed research; independent full-context review and applicability verification remain pending. Empty claim arrays are not proof that no conditions or exceptions exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from fire-safety-royal-decree-1994 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-01","evidenceIds":["e9","e10"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 7, Art. 1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-98bdb417-219e-4e16-a98c-53cfbd270011

- inputSha256: `99b65e567812438ffa30527997329c29d8cb30d76161e1274fb3831cf08d6596`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-6b95eb3db7ca40a567fe7f07 (context), fire-safety-royal-decree-1994/p-b9dca0cac0892553208bed84 (cited), fire-safety-royal-decree-1994/p-3263ada213a4e01118f846d1 (context), fire-safety-royal-decree-1994/p-db365f71a2b12d78682f68e2 (context), fire-safety-royal-decree-1994/p-0d598006d532b120476fadf5 (cited), fire-safety-royal-decree-1994/p-5058ee12799d18401111187b (context), fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (context), fire-safety-royal-decree-1994/p-097bcd5d7ec882c4a7d2202b (context), fire-safety-royal-decree-1994/p-3ef6aee48e5bf3bcc7717fc2 (cited), fire-safety-royal-decree-1994/p-91b384087c9ead6fedf813f5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-98bdb417-219e-4e16-a98c-53cfbd270011","kind":"obligation","title":"Fire-service access for sprinkler-protected parking","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-b9dca0cac0892553208bed84","quote":"3.8.1.2 Beveiligingstype \"Sprinkler\""},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-b9dca0cac0892553208bed84","quote":"- ofwel via een helling zonder parkeerzones voor voertuigen;"},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-b9dca0cac0892553208bed84","quote":"- ofwel via een uitgang van de parking (cf. punt 3.7.1);"},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-b9dca0cac0892553208bed84","quote":"- ofwel rechtstreeks vanaf de ingang van de parking bestemd voor de tussenkomst van de brandweer (cf. punt 7.2 van de bijlage 1)."},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-b9dca0cac0892553208bed84","quote":"Ter hoogte van het getroffen deelcompartiment moet de toegang tot dit deelcompartiment vanaf deze helling, de uitgang van de parking of de ingang van de parking bestemd voor de tussenkomst van de brandweer rechtstreeks zijn."},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0d598006d532b120476fadf5","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de parkings bedoeld in het punt 5.2.4 van de bijlagen 2/1, 3/1 et 4/1 van dit besluit."},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de op te richten gebouwen;"},{"id":"e8","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de uitbreidingen aan bestaande gebouwen maar beperkt tot het gedeelte van de uitbreiding."},{"id":"e9","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"De basisnormen zijn niet van toepassing op bestaande gebouwen."},{"id":"e10","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de hoge en middelhoge gebouwen waarvoor de bouwaanvraag werd ingediend vóór 26 mei 1995;"},{"id":"e11","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de lage gebouwen waarvoor de bouwaanvraag werd ingediend vóór 1 januari 1998."},{"id":"e12","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"(4)<KB 2022-05-20/16, art. 51, 010; Inwerkingtreding : 01-07-2022>"},{"id":"e13","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"<KB 2022-05-20/16, art. 53, 010; Inwerkingtreding : 01-07-2022>"},{"id":"e14","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"<KB 2003-04-04/58, art. 1, 005; Inwerkingtreding : 04-04-2003>"}],"actor":{"text":"Parking designer using sprinkler protection type","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"Provide fire-service intervention via a ramp without parking spaces, a parking exit or the designated fire-service entrance; access from the selected route to the affected subcompartment must be direct.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Applies only to the parkings referred to in point 5.2.4 of annexes 2/1, 3/1 and 4/1 (low, medium-high and high buildings) (annex 7 point 3.2). Point 5.2.4 of those annexes is archived only as an image, so which parkings it covers stays unknown. Parkings of industrial buildings under annex 6 are not referred to by point 3.2.","evidenceIds":["e6"]},{"text":"The annexes apply only to buildings to be constructed and to extensions of existing buildings, limited to the extension (art. 1); they do not apply to existing buildings, that is high and medium-high buildings whose building application was submitted before 26 May 1995 and low buildings whose building application was submitted before 1 January 1998.","evidenceIds":["e7","e8","e9","e10","e11"]},{"text":"The parking floor uses the \"Sprinkler\" protection type (point 3.8.1.2); other protection types have their own intervention-route rules in points 3.8.1.1, 3.8.1.3 and 3.8.1.4.","evidenceIds":["e1"]}],"timing":[{"text":"Chapter 3 of annex 7 was inserted by the royal decree of 20 May 2022 (art. 51), in force from 1 July 2022. Chapter 3 itself contains no transitional provision; which buildings it governs by building application date depends on the transitional and entry-into-force rules of that decree and of annexes 2/1, 3/1 and 4/1, which are not archived, so applicability by date stays unknown.","evidenceIds":["e12"]}],"limitations":["Archived Dutch consolidated Royal Decree. Confirm applicable annex, classification, permit date, exclusions, referenced tables, standards and fire authority interpretation. Missing figures require authentic publication. Not a design certificate.","LR5 improvement 2026-12-16: two blind Opus initial reviews (run-lr5-opus-w11-41e4-a and -b, package lp-41e47743ede97b41b0fdd216) found that the record read as applying to every parking. Added the chapter scope of annex 7 point 3.2 (parkings referred to in point 5.2.4 of annexes 2/1, 3/1 and 4/1) and the art. 1 scope (new buildings and extensions; existing buildings excluded with their application-date cut-offs) as conditions, and the insertion of chapter 3 from 1 July 2022 as timing. Annexes 2/1, 3/1 and 4/1 are archived only as images and annex 1 (terminology) is not reproduced, so their content, the royal decree of 20 May 2022 (its own transitional rules) and any later annex version remain unknown. Under art. 2, second paragraph, a building meeting the matching specifications for a later application of the same category is presumed compliant. Regional rules may add requirements. Not a design certificate.","Proposed research; independent full-context review and applicability verification remain pending. Empty claim arrays are not proof that no conditions or exceptions exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from fire-safety-royal-decree-1994 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-01","evidenceIds":["e13","e14"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 7, Art. 1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9d842d55-f914-4555-907d-9084fca6c153

- inputSha256: `9d80ed7717af4d95021bf4462d2a399080d43c3472d80984a87dbc49f13c3c4e`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-2b875e301a928e0600cc0a97 (cited), fire-safety-royal-decree-1994/p-78eef66e950c559626319777 (cited), fire-safety-royal-decree-1994/p-c9132d78cf8069fe6fb3f442 (context), fire-safety-royal-decree-1994/p-8ae280be87ceb59a7c68ba7c (cited), fire-safety-royal-decree-1994/p-097bcd5d7ec882c4a7d2202b (cited), fire-safety-royal-decree-1994/p-3ef6aee48e5bf3bcc7717fc2 (cited), fire-safety-royal-decree-1994/p-b9dca0cac0892553208bed84 (context), fire-safety-royal-decree-1994/p-3263ada213a4e01118f846d1 (cited), fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (context), fire-safety-royal-decree-1994/p-91b384087c9ead6fedf813f5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9d842d55-f914-4555-907d-9084fca6c153","kind":"obligation","title":"Automatic energy shut-off and damper opening in gas boiler rooms of 75 kW or more","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-78eef66e950c559626319777","quote":"4.5.2.3 De automatische uitschakeling van de energietoevoer en de opening van de eventuele gemotoriseerde verluchtingskleppen wordt als volgt bevolen:"},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-78eef66e950c559626319777","quote":"- automatisch bij de detectie van een gaslek in het stooklokaal ;"},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-78eef66e950c559626319777","quote":"- automatisch bij de detectie van een brand in het stooklokaal;"},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-78eef66e950c559626319777","quote":"- automatisch bij een defect aan de energiebron, de voeding of de bediening (toestel met positieve veiligheid)."},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-8ae280be87ceb59a7c68ba7c","quote":"Voor de gebouwen waarvoor de aanvraag voor de bouw werd ingediend vóór 1 juli 2022, gelden de volgende afwijkende bepalingen:"},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-097bcd5d7ec882c4a7d2202b","quote":"- Punten 4.5.2.1, 4.5.2.3 en 4.5.2.4: Enkel van toepassing op stooklokalen waarin één of meerdere verbrandingstoestellen geïnstalleerd of gemoderniseerd werden vanaf 1 juli 2022;"},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3263ada213a4e01118f846d1","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de stookafdelingen bedoeld in het punt 5.1.2.2 van de bijlagen 2/1, 3/1 en 4/1 van dit besluit."},{"id":"e8","sourceId":"fire-safety-royal-decree-1994","passageId":"p-2b875e301a928e0600cc0a97","quote":"4.5 Stooklokalen met verbrandingstoestellen met een gecumuleerd verbrandingsdebiet groter dan of gelijk aan 75 kW"},{"id":"e9","sourceId":"fire-safety-royal-decree-1994","passageId":"p-2b875e301a928e0600cc0a97","quote":"4.5.2 Stooklokalen die gevoed worden met gasvormige brandstof"},{"id":"e10","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de op te richten gebouwen;"},{"id":"e11","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de uitbreidingen aan bestaande gebouwen maar beperkt tot het gedeelte van de uitbreiding."},{"id":"e12","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"De basisnormen zijn niet van toepassing op bestaande gebouwen."},{"id":"e13","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de hoge en middelhoge gebouwen waarvoor de bouwaanvraag werd ingediend vóór 26 mei 1995;"},{"id":"e14","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de lage gebouwen waarvoor de bouwaanvraag werd ingediend vóór 1 januari 1998."},{"id":"e15","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"(5)<KB 2022-05-20/16, art. 52, 010; Inwerkingtreding : 01-07-2022>"},{"id":"e16","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"<KB 2022-05-20/16, art. 53, 010; Inwerkingtreding : 01-07-2022>"},{"id":"e17","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"<KB 2003-04-04/58, art. 1, 005; Inwerkingtreding : 04-04-2003>"}],"actor":{"text":"Not named in the text; the requirement concerns the safety installation of a gas-fuelled boiler room within chapter 4 of annex 7.","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Automatically shut off energy supply and open any motorised ventilation dampers on the specified trigger events.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Applies only to heating departments referred to in point 5.1.2.2 of annexes 2/1, 3/1 and 4/1 (annex 7 point 4.2); that point is archived only as an image, so which installations it covers stays unknown. Industrial buildings under annex 6 are not referred to by point 4.2.","evidenceIds":["e7"]},{"text":"The boiler room contains combustion appliances with a cumulative combustion input of 75 kW or more (inclusive) (point 4.5).","evidenceIds":["e8"]},{"text":"The boiler room is supplied with gaseous fuel (point 4.5.2).","evidenceIds":["e9"]},{"text":"The annexes apply only to buildings to be constructed and to extensions of existing buildings, limited to the extension (art. 1); they do not apply to existing buildings, that is high and medium-high buildings whose building application was submitted before 26 May 1995 and low buildings whose building application was submitted before 1 January 1998.","evidenceIds":["e10","e11","e12","e13","e14"]},{"text":"Detection of gas leak, detection of fire, or defect in energy source, supply or control.","evidenceIds":["e1","e2","e3","e4"]}],"exceptions":[{"text":"For buildings whose building application was submitted before 1 July 2022, points 4.5.2.1, 4.5.2.3 and 4.5.2.4 apply only if one or more combustion appliances were installed or modernised from 1 July 2022.","evidenceIds":["e5","e6"]}],"timing":[{"text":"Chapter 4 of annex 7 was inserted by the royal decree of 20 May 2022 (art. 52), in force from 1 July 2022; point 4.9 sets the derogations for buildings whose building application was submitted before that date.","evidenceIds":["e15"]}],"limitations":["Chapter 4.5.2.3; see chapter 4.5 for aggregate input >=75 kW and chapter 4.2 for annex scope. Not a complete fire-safety design specification.","Archived text only; verify authentic publication, permit date, applicable building and annex classification, derogations and amendments. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule.","Point 4.9 transition explicitly recorded.","LR5 improvement 2026-12-16: two blind Opus initial reviews (run-lr5-opus-w11-41e4-a and -b, package lp-41e47743ede97b41b0fdd216) found that the 75 kW threshold, the gaseous-fuel condition and the chapter 4 scope (point 4.2) appeared only in a limitation. They are now conditions with quotations, together with the art. 1 scope (new buildings and extensions; existing buildings excluded with their application-date cut-offs) and the 1 July 2022 insertion of chapter 4 as timing. Annexes 2/1, 3/1 and 4/1 are archived only as images and the royal decree of 20 May 2022 is not archived; their content remains unknown. Regional rules may add requirements.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from fire-safety-royal-decree-1994 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-01","evidenceIds":["e16","e17"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 7, Art. 1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a8662c98-97d2-48bc-8ab6-8a5e47b79bbd

- inputSha256: `70f558dbf4f13d902f528c29deb74c9082fc6919cdc31389ad0d17861d58a152`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-8ae280be87ceb59a7c68ba7c (context), fire-safety-royal-decree-1994/p-097bcd5d7ec882c4a7d2202b (cited), fire-safety-royal-decree-1994/p-3ef6aee48e5bf3bcc7717fc2 (cited), fire-safety-royal-decree-1994/p-91b384087c9ead6fedf813f5 (context), fire-safety-royal-decree-1994/p-f9a8ad2f57d010c53215eb33 (context), fire-safety-royal-decree-1994/p-4a78e8f2a68352b36815597f (cited), fire-safety-royal-decree-1994/p-f0982cac7c39b2b9cf0c5204 (context), fire-safety-royal-decree-1994/p-ba7d4ae9cd7edc03748bf8ee (context), fire-safety-royal-decree-1994/p-319a66ef291578190b0e6c61 (cited), fire-safety-royal-decree-1994/p-fa76fb3c5407806ed6242a6d (context), fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a8662c98-97d2-48bc-8ab6-8a5e47b79bbd","kind":"obligation","title":"Green roof vegetation height at compartment boundaries","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-097bcd5d7ec882c4a7d2202b","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de groendaken bedoeld in het punt 8.1 van de bijlage 5/1 en het punt 6.6 van de bijlage 6 van dit besluit."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-097bcd5d7ec882c4a7d2202b","quote":"5.4 Compartimentering van de groendaken."},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-097bcd5d7ec882c4a7d2202b","quote":"De groendaken worden opgedeeld in compartimenten met een maximale lengte van 40 m."},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"Aan weerskanten van de grens van het compartiment is de hoogte van de omliggende vegetatie lager dan of gelijk aan de grens van de omliggende vegetatie die berekend werd ten opzichte van de grens van het compartiment (zie bijlage 1 \"Terminologie\")."},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"Indien er een wand E 30 is op de grens van het compartiment, dan is he gelijk aan de hoogte ervan."},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-4a78e8f2a68352b36815597f","quote":"De producten voor de dakbekleding vertonen de kenmerken van de klasse BROOF (t1) of zijn dakbedekkingen bedoeld in punt 3bis3 van bijlage 1."},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-4a78e8f2a68352b36815597f","quote":"Deze vereiste is niet van toepassing op groendaken die beantwoorden aan de bepalingen van punt 5 van bijlage 7."},{"id":"e8","sourceId":"fire-safety-royal-decree-1994","passageId":"p-319a66ef291578190b0e6c61","quote":"De dakbedekking van het industriegebouw behoort tot klasse BROOF (t1)."},{"id":"e9","sourceId":"fire-safety-royal-decree-1994","passageId":"p-319a66ef291578190b0e6c61","quote":"Deze vereiste is niet van toepassing op groendaken die beantwoorden aan de bepalingen van punt 5 van bijlage 7."},{"id":"e10","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de op te richten gebouwen;"},{"id":"e11","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de uitbreidingen aan bestaande gebouwen maar beperkt tot het gedeelte van de uitbreiding."},{"id":"e12","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"De basisnormen zijn niet van toepassing op bestaande gebouwen."},{"id":"e13","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de hoge en middelhoge gebouwen waarvoor de bouwaanvraag werd ingediend vóór 26 mei 1995;"},{"id":"e14","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de lage gebouwen waarvoor de bouwaanvraag werd ingediend vóór 1 januari 1998."},{"id":"e15","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"(6)<KB 2022-05-20/16, art. 53, 010; Inwerkingtreding : 01-07-2022>"},{"id":"e16","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"<KB 2022-05-20/16, art. 53, 010; Inwerkingtreding : 01-07-2022>"},{"id":"e17","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"<KB 2003-04-04/58, art. 1, 005; Inwerkingtreding : 04-04-2003>"}],"actor":{"text":"Not named in the text; the rule concerns the design and execution of a green roof that relies on chapter 5 of annex 7.","evidenceIds":["e1"]},"action":{"text":"On both sides of each compartment boundary of the green roof, keep the height of the surrounding vegetation at or below the surrounding-vegetation limit calculated relative to that boundary (see annex 1, \"Terminologie\"); if there is an E 30 wall on the boundary, he equals the height of that wall.","evidenceIds":["e4","e5"]},"conditions":[{"text":"Applies where a green roof relies on the exemption from the BROOF(t1) roof-covering requirement: annex 5/1 point 8.1 (buildings of annexes 2/1, 3/1 and 4/1) and annex 6 point 6.6 (industrial buildings) require a BROOF(t1) roof covering and disapply that requirement only for green roofs that meet point 5 of annex 7; chapter 5 applies to the green roofs referred to in those two points (point 5.2). It is the condition of that exemption, not a stand-alone duty for every green roof; a roof whose covering meets BROOF(t1) is not shown to need these vegetation limits.","evidenceIds":["e1","e6","e7","e8","e9"]},{"text":"The compartment boundaries are those of the division of the green roof into compartments with a maximum length of 40 m (point 5.4, first paragraph), a separate requirement used here only to locate the boundary.","evidenceIds":["e2","e3"]},{"text":"The annexes apply only to buildings to be constructed and to extensions of existing buildings, limited to the extension (art. 1); they do not apply to existing buildings, that is high and medium-high buildings whose building application was submitted before 26 May 1995 and low buildings whose building application was submitted before 1 January 1998.","evidenceIds":["e10","e11","e12","e13","e14"]}],"timing":[{"text":"Chapter 5 of annex 7 was inserted by the royal decree of 20 May 2022 (art. 53), in force from 1 July 2022; the transitional rules of that decree are not archived, so which buildings it governs by building application date stays unknown.","evidenceIds":["e15"]}],"limitations":["Point 5.4; calculation in annex 1 terminology must be consulted; not a numeric vegetation-height rule.","LR5 improvement 2026-12-16: two blind Opus initial reviews (run-lr5-opus-w11-41e4-a and -b, package lp-41e47743ede97b41b0fdd216) found the record stated an unconditional duty for every green roof. The condition now ties chapter 5 to the BROOF(t1) exemption of annex 5/1 point 8.1 and annex 6 point 6.6, with the art. 1 scope and the 1 July 2022 insertion of chapter 5; the actor no longer infers a duty-holder. \"he\" and the surrounding-vegetation limit are defined in annex 1 (terminology), which is not reproduced in the archived consolidation, so their meaning and the calculation remain unknown; plate 7.6 (green roofs) is an image. Annex 6 itself applies to industrial buildings with a building application from 15 August 2009, subject to the exclusions of its point 1.2.2. Regional rules may add requirements.","Archived wording only; verify authentic publication, applicable version, building and annex classification, project dates and cross-referenced standards. Independent review required; not an executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from fire-safety-royal-decree-1994 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-01","evidenceIds":["e16","e17"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 7, Art. 1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b0e631a5-f81c-44b0-b46b-a66395a71d09

- inputSha256: `cb72de039fddc70fb4bd6e736dc0dcf91ffa795c8015c1bcc752ac02cbfb049a`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-78eef66e950c559626319777 (context), fire-safety-royal-decree-1994/p-c9132d78cf8069fe6fb3f442 (cited), fire-safety-royal-decree-1994/p-8ae280be87ceb59a7c68ba7c (cited), fire-safety-royal-decree-1994/p-b9dca0cac0892553208bed84 (context), fire-safety-royal-decree-1994/p-3263ada213a4e01118f846d1 (cited), fire-safety-royal-decree-1994/p-2b875e301a928e0600cc0a97 (context), fire-safety-royal-decree-1994/p-097bcd5d7ec882c4a7d2202b (cited), fire-safety-royal-decree-1994/p-3ef6aee48e5bf3bcc7717fc2 (cited), fire-safety-royal-decree-1994/p-91b384087c9ead6fedf813f5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b0e631a5-f81c-44b0-b46b-a66395a71d09","kind":"obligation","title":"Solid fuel transport protection against flame flashback","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-c9132d78cf8069fe6fb3f442","quote":"Het transportsysteem tussen het stooklokaal en de brandstofopslagruimte is uitgerust met een geschikte uitrusting die de terugslag van vlammen vermijdt om de brandverspreiding te voorkomen."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3263ada213a4e01118f846d1","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de stookafdelingen bedoeld in het punt 5.1.2.2 van de bijlagen 2/1, 3/1 en 4/1 van dit besluit."},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-8ae280be87ceb59a7c68ba7c","quote":"Voor de gebouwen waarvoor de aanvraag voor de bouw werd ingediend vóór 1 juli 2022, gelden de volgende afwijkende bepalingen:"},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-097bcd5d7ec882c4a7d2202b","quote":"- Punten 4.5.2.2, 4.6.2, 4.6.3 en 4.7: Niet van toepassing."},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"<KB 2022-05-20/16, art. 52, 010; Inwerkingtreding : 01-07-2022>"}],"actor":{"text":"Covered solid fuel storage and transport installation; duty-holder not stated.","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Equip the transport system between the boiler room and the fuel storage room with suitable equipment preventing flame flashback and fire spread.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Heating departments within the referenced annexes.","evidenceIds":["e1","e2","e3","e4"]}],"exceptions":[{"text":"Point 4.6.3 is not applicable where the building application was filed before 1 July 2022.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Point 4.6.3.1 and 4.9. No specific equipment model or test standard established.","Archived text only. Verify authentic publication, applicable version, building and permit classification, referenced standards and other derogations. Not an executable rule; empty arrays do not establish absence of conditions or exceptions.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from fire-safety-royal-decree-1994 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-01","evidenceIds":["e5"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 7. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000a

- inputSha256: `b16d34900c10e87a9fecb10d9400331819e15d8a0250377226ea35b3ea669546`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-319a66ef291578190b0e6c61 (context), fire-safety-royal-decree-1994/p-fa76fb3c5407806ed6242a6d (cited), fire-safety-royal-decree-1994/p-27d6753db17f3229c5b9ca96 (context), fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (cited), fire-safety-royal-decree-1994/p-611a2d01d1699e8ef3873114 (context), fire-safety-royal-decree-1994/p-f0982cac7c39b2b9cf0c5204 (context), fire-safety-royal-decree-1994/p-0c0fb7880965a83132f48876 (cited), fire-safety-royal-decree-1994/p-fcc659e703cd72986f0939b7 (cited), fire-safety-royal-decree-1994/p-41c512336d42681b83131b97 (context), fire-safety-royal-decree-1994/p-d49c680e04eff7146a085b71 (cited), fire-safety-royal-decree-1994/p-e99e147582f9239107ca3408 (context), fire-safety-royal-decree-1994/p-097bcd5d7ec882c4a7d2202b (context), fire-safety-royal-decree-1994/p-3ef6aee48e5bf3bcc7717fc2 (cited), fire-safety-royal-decree-1994/p-91b384087c9ead6fedf813f5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000a","kind":"obligation","title":"Industrial building evacuation exits","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fa76fb3c5407806ed6242a6d","quote":"De gebruikers beschikken over ten minste twee uitgangen die toegang geven tot een veilige plaats. Het eerste gedeelte van de af te leggen weg naar deze uitgangen mag gemeenschappelijk zijn."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fa76fb3c5407806ed6242a6d","quote":"De uitgangen zijn gelegen in tegenovergestelde zones."},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fa76fb3c5407806ed6242a6d","quote":"- voor de lokalen, compartimenten of bouwlagen waar tijdens de normale bedrijfsactiviteiten sporadisch een beperkt aantal personen aanwezig zijn voor onderhoud en controle van de installaties;"},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fa76fb3c5407806ed6242a6d","quote":"- wanneer voor lokalen, compartimenten of bouwlagen met minder dan 50 gebruikers, de af te leggen weg om een veilige plaats te bereiken kleiner is dan deze die gemeenschappelijk mag zijn zoals bepaald in punt 7.2."},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fa76fb3c5407806ed6242a6d","quote":"Als de ruimte van het lokaal, compartiment of bouwlaag voorzien is op een mogelijke aanwezigheid van meer dan 500 personen, dan zijn er meer dan twee uitgangen noodzakelijk. Het aantal uitgangen wordt bepaald zoals aangegeven in Tabel 5."},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de op te richten gebouwen;\n- de uitbreidingen aan bestaande gebouwen maar beperkt tot het gedeelte van de uitbreiding."},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"De basisnormen zijn niet van toepassing op bestaande gebouwen."},{"id":"e8","sourceId":"fire-safety-royal-decree-1994","passageId":"p-82402def7f88840bbc03af64","quote":"geldt dat een gebouw wordt verondersteld eveneens aan bepaalde technische specificaties te voldoen indien dit gebouw aan de overeenstemmende technische specificaties voldoet die van toepassing zijn op een willekeurig gebouw van dezelfde categorie waarvoor de aanvraag voor de bouw later werd ingediend."},{"id":"e9","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0c0fb7880965a83132f48876","quote":"1.2.1 Deze bijlage is van toepassing op de volgende op te richten gebouwen en de volgende uitbreidingen van bestaande gebouwen, waarvoor de aanvraag voor de bouw wordt ingediend vanaf 15 augustus 2009 :\n1. de industriegebouwen;\n2. uitbreidingen die na realisatie een industriegebouw zijn;"},{"id":"e10","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"1.2.2 Uitgesloten van het toepassingsgebied van deze bijlage zijn echter :"},{"id":"e11","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"bouwlaag, waarvan de totale oppervlakte kleiner dan of gelijk aan 100 m is;"},{"id":"e12","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"activiteiten die niet in gebouwen gelegen zijn;"},{"id":"e13","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"plaats vinden en waarvan de totale oppervlakte van de bouwlagen per compartiment groter is dan 100 m, behalve de delen van industriegebouwen bedoeld in punt 3 van het voormelde punt 1.2.1;"},{"id":"e14","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"4. de lokalen of delen van gebouwen bedoeld in punt 3 van het punt 0.2.1 van de bijlagen 2, 2/1, 3, 3/1, 4 en 4/1."},{"id":"e15","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0c0fb7880965a83132f48876","quote":"Ingevoegd bij KB 2009-03-01/42, art. 7, 007; Inwerkingtreding : 15-08-2009"},{"id":"e16","sourceId":"fire-safety-royal-decree-1994","passageId":"p-d49c680e04eff7146a085b71","quote":"KB 2016-12-07/20, art. 91, 009; Inwerkingtreding : 01-04-2017"},{"id":"e17","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"<KB 2016-12-07/20, art. 93, 009; Inwerkingtreding : 01-04-2017>"},{"id":"e18","sourceId":"fire-safety-royal-decree-1994","passageId":"p-82402def7f88840bbc03af64","quote":"<KB 2016-12-07/20, art. 2, 009; Inwerkingtreding : 01-04-2017>"},{"id":"e19","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"<KB 2003-04-04/58, art. 1, 005; Inwerkingtreding : 04-04-2003>"}],"actor":{"text":"Duty-holder not named in the text (the person who designs, builds or operates the industrial building is an inference, not a statutory allocation). The users are the persons protected.","evidenceIds":["e1"]},"action":{"text":"Users have at least two exits giving access to a safe place, located in opposite zones; the first part of the route to them may be common (point 7.1.1). Where the room, compartment or storey is designed for the possible presence of more than 500 persons, more than two exits are required and their number is set by Table 5 (point 7.1.3).","evidenceIds":["e1","e2","e5"]},"conditions":[{"text":"Only new buildings and extensions: the annexes apply to buildings to be erected and to extensions of existing buildings, limited to the extension; the basic standards do not apply to existing buildings (royal decree of 7 July 1994, art. 1).","evidenceIds":["e6","e7"]},{"text":"Annex 6 scope (point 1.2.1): industrial buildings to be erected and extensions of existing buildings that are an industrial building once completed, for which the building application is filed from 15 August 2009; also, under the cumulative conditions of point 1.2.1(3), rooms or parts of industrial buildings with non-industrial activities of at most 500 m2 per compartment.","evidenceIds":["e9"]}],"exceptions":[{"text":"One exit is enough (point 7.1.2) either (a) for rooms, compartments or storeys where, during normal operations, a limited number of persons is only sporadically present for maintenance and checks of the installations, or (b) for rooms, compartments or storeys with fewer than 50 users where the route to a safe place is shorter than (strictly less than) the part that may be common under point 7.2 (Table 6). The two grounds are alternatives.","evidenceIds":["e3","e4"]},{"text":"Excluded from annex 6 (point 1.2.2): (1) single-storey industrial buildings with a total area of at most 100 m2; (2) industrial installations and activities not located in buildings; (3) parts of industrial buildings without industrial activity whose total storey area per compartment exceeds 100 m2, except the parts of point 1.2.1(3); (4) the rooms or parts of buildings referred to in point 3 of point 0.2.1 of annexes 2, 2/1, 3, 3/1, 4 and 4/1 (those annexes are not archived as text, so what they cover is unknown).","evidenceIds":["e10","e11","e12","e13","e14"]},{"text":"Alternative: a building is presumed to meet a technical specification if it meets the corresponding specification that applies to any building of the same category whose building application was filed later (art. 2, second sentence, in force 1 April 2017).","evidenceIds":["e8"]}],"timing":[{"text":"Annex 6 was inserted by the royal decree of 1 March 2009 (art. 7), in force 15 August 2009, and applies to building applications filed from 15 August 2009; its scope point 1.2 was replaced by the royal decree of 7 December 2016 (art. 91), in force 1 April 2017 (Justel footnotes). The quoted point carries no later amendment marker in the archived consolidation.","evidenceIds":["e9","e15","e16"]}],"quantities":[{"text":"At least two exits as the general rule; more than two where the design provides for the possible presence of more than 500 persons, the number following Table 5 (not archived); one exit only under point 7.1.2, with fewer than 50 users as one of its grounds.","evidenceIds":["e1","e4","e5"]}],"limitations":["Archived Dutch consolidated Royal Decree. Confirm applicable annex, classification, permit date, exclusions, referenced tables, standards and fire authority interpretation. Missing table images must be consulted in the authentic publication. Not a design certificate.","Table 5 (number of exits) and Table 6 (route lengths) are images not reproduced in the archive (B.St. 15-07-2009, p. 49396); the number of exits above 500 persons, the permitted common route length and whether the table treats exactly 500 persons differently from the prose 'meer dan 500' stay unknown. This record does not state that two exits suffice at exactly 500 persons; check the authentic table.","Annex 1 (terminology, e.g. 'industriegebouw', 'veilige plaats') and annexes 2 to 4/1 are not reproduced in the archived consolidation (images or not included), so defined terms and the rooms excluded by point 1.2.2(4) stay unknown. The archived extraction drops the exponent of 'm2' in points 1.2.1-1.2.2 ('500 m', '100 m'). Regional or municipal rules and the fire service's advice may add requirements; not checked.","LR5 improvement 2026-12-16 (run-lr5-opus-w11-a672-imp): after blind initial reviews run-lr5-opus-w11-a672-a and -b and the GPT-6.2 review chatgpt-p1-009 (SCOPE, MAJOR), the annex 6 scope (art. 1, annex 6 points 1.2.1-1.2.2, applications from 15 August 2009, exclusions), the art. 2 later-standard alternative and the annex version dates are stated as conditions, exceptions and timing; the actor no longer names a thing as duty-holder. The one-exit grounds are stated as alternatives with the strict 'kleiner is dan' comparison, and the unarchived Tables 5 and 6 (including the 500-person boundary raised by chatgpt-p1-009 f2) are stated as unknown.","Research only; no effective period established. Empty claim arrays do not establish absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-04-01","evidenceIds":["e17","e18","e19"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 7, Art. 2, Art. 1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000b

- inputSha256: `d893e116e66e6dc2118cb19da6c4aeea14399029f25ad0e705fa5556c9b7dd7a`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-319a66ef291578190b0e6c61 (context), fire-safety-royal-decree-1994/p-fa76fb3c5407806ed6242a6d (cited), fire-safety-royal-decree-1994/p-27d6753db17f3229c5b9ca96 (context), fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (cited), fire-safety-royal-decree-1994/p-611a2d01d1699e8ef3873114 (context), fire-safety-royal-decree-1994/p-f0982cac7c39b2b9cf0c5204 (context), fire-safety-royal-decree-1994/p-0c0fb7880965a83132f48876 (cited), fire-safety-royal-decree-1994/p-fcc659e703cd72986f0939b7 (cited), fire-safety-royal-decree-1994/p-41c512336d42681b83131b97 (context), fire-safety-royal-decree-1994/p-d49c680e04eff7146a085b71 (cited), fire-safety-royal-decree-1994/p-e99e147582f9239107ca3408 (context), fire-safety-royal-decree-1994/p-097bcd5d7ec882c4a7d2202b (context), fire-safety-royal-decree-1994/p-3ef6aee48e5bf3bcc7717fc2 (cited), fire-safety-royal-decree-1994/p-91b384087c9ead6fedf813f5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000b","kind":"obligation","title":"Industrial building evacuation routes kept clear","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fa76fb3c5407806ed6242a6d","quote":"De wegen naar die uitgangen worden vrij gehouden. Ze zijn zodanig ingeplant dat de aanwezige personen ongehinderd een veilige plaats kunnen bereiken."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fa76fb3c5407806ed6242a6d","quote":"Elke uitgang of ontruimingsweg kan in geval van brand onmiddellijk gebruikt worden om het gebouw te verlaten of een veilige plaats te bereiken."},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de op te richten gebouwen;\n- de uitbreidingen aan bestaande gebouwen maar beperkt tot het gedeelte van de uitbreiding."},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"De basisnormen zijn niet van toepassing op bestaande gebouwen."},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-82402def7f88840bbc03af64","quote":"geldt dat een gebouw wordt verondersteld eveneens aan bepaalde technische specificaties te voldoen indien dit gebouw aan de overeenstemmende technische specificaties voldoet die van toepassing zijn op een willekeurig gebouw van dezelfde categorie waarvoor de aanvraag voor de bouw later werd ingediend."},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0c0fb7880965a83132f48876","quote":"1.2.1 Deze bijlage is van toepassing op de volgende op te richten gebouwen en de volgende uitbreidingen van bestaande gebouwen, waarvoor de aanvraag voor de bouw wordt ingediend vanaf 15 augustus 2009 :\n1. de industriegebouwen;\n2. uitbreidingen die na realisatie een industriegebouw zijn;"},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"1.2.2 Uitgesloten van het toepassingsgebied van deze bijlage zijn echter :"},{"id":"e8","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"bouwlaag, waarvan de totale oppervlakte kleiner dan of gelijk aan 100 m is;"},{"id":"e9","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"activiteiten die niet in gebouwen gelegen zijn;"},{"id":"e10","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"plaats vinden en waarvan de totale oppervlakte van de bouwlagen per compartiment groter is dan 100 m, behalve de delen van industriegebouwen bedoeld in punt 3 van het voormelde punt 1.2.1;"},{"id":"e11","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"4. de lokalen of delen van gebouwen bedoeld in punt 3 van het punt 0.2.1 van de bijlagen 2, 2/1, 3, 3/1, 4 en 4/1."},{"id":"e12","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0c0fb7880965a83132f48876","quote":"Ingevoegd bij KB 2009-03-01/42, art. 7, 007; Inwerkingtreding : 15-08-2009"},{"id":"e13","sourceId":"fire-safety-royal-decree-1994","passageId":"p-d49c680e04eff7146a085b71","quote":"KB 2016-12-07/20, art. 91, 009; Inwerkingtreding : 01-04-2017"},{"id":"e14","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"<KB 2016-12-07/20, art. 93, 009; Inwerkingtreding : 01-04-2017>"},{"id":"e15","sourceId":"fire-safety-royal-decree-1994","passageId":"p-82402def7f88840bbc03af64","quote":"<KB 2016-12-07/20, art. 2, 009; Inwerkingtreding : 01-04-2017>"},{"id":"e16","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"<KB 2003-04-04/58, art. 1, 005; Inwerkingtreding : 04-04-2003>"}],"actor":{"text":"Duty-holder not named in the text (the person who designs, builds or operates the industrial building is an inference, not a statutory allocation).","evidenceIds":["e1","e2"]},"action":{"text":"The routes to the exits are kept clear and laid out so that the persons present can reach a safe place unhindered; every exit or evacuation route can be used immediately in a fire to leave the building or reach a safe place (annex 6 point 7.2.1).","evidenceIds":["e1","e2"]},"conditions":[{"text":"Only new buildings and extensions: the annexes apply to buildings to be erected and to extensions of existing buildings, limited to the extension; the basic standards do not apply to existing buildings (royal decree of 7 July 1994, art. 1).","evidenceIds":["e3","e4"]},{"text":"Annex 6 scope (point 1.2.1): industrial buildings to be erected and extensions of existing buildings that are an industrial building once completed, for which the building application is filed from 15 August 2009; also, under the cumulative conditions of point 1.2.1(3), rooms or parts of industrial buildings with non-industrial activities of at most 500 m2 per compartment.","evidenceIds":["e6"]}],"exceptions":[{"text":"Excluded from annex 6 (point 1.2.2): (1) single-storey industrial buildings with a total area of at most 100 m2; (2) industrial installations and activities not located in buildings; (3) parts of industrial buildings without industrial activity whose total storey area per compartment exceeds 100 m2, except the parts of point 1.2.1(3); (4) the rooms or parts of buildings referred to in point 3 of point 0.2.1 of annexes 2, 2/1, 3, 3/1, 4 and 4/1 (those annexes are not archived as text, so what they cover is unknown).","evidenceIds":["e7","e8","e9","e10","e11"]},{"text":"Alternative: a building is presumed to meet a technical specification if it meets the corresponding specification that applies to any building of the same category whose building application was filed later (art. 2, second sentence, in force 1 April 2017).","evidenceIds":["e5"]}],"timing":[{"text":"Annex 6 was inserted by the royal decree of 1 March 2009 (art. 7), in force 15 August 2009, and applies to building applications filed from 15 August 2009; its scope point 1.2 was replaced by the royal decree of 7 December 2016 (art. 91), in force 1 April 2017 (Justel footnotes). The quoted point carries no later amendment marker in the archived consolidation.","evidenceIds":["e6","e12","e13"]}],"limitations":["Archived Dutch consolidated Royal Decree. Confirm applicable annex, classification, permit date, exclusions, referenced tables, standards and fire authority interpretation. Missing table images must be consulted in the authentic publication. Not a design certificate.","Annex 1 (terminology, e.g. 'industriegebouw', 'veilige plaats') and annexes 2 to 4/1 are not reproduced in the archived consolidation (images or not included), so defined terms and the rooms excluded by point 1.2.2(4) stay unknown. The archived extraction drops the exponent of 'm2' in points 1.2.1-1.2.2 ('500 m', '100 m'). Regional or municipal rules and the fire service's advice may add requirements; not checked.","LR5 improvement 2026-12-16 (run-lr5-opus-w11-a672-imp): after blind initial reviews run-lr5-opus-w11-a672-a and -b and the GPT-6.2 review chatgpt-p1-009 (SCOPE, MAJOR), the annex 6 scope (art. 1, annex 6 points 1.2.1-1.2.2, applications from 15 August 2009, exclusions), the art. 2 later-standard alternative and the annex version dates are stated as conditions, exceptions and timing; the actor no longer names a thing as duty-holder. The action now names point 7.2.1 and covers both the layout and the keep-clear requirement.","Research only; no effective period established. Empty claim arrays do not establish absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-04-01","evidenceIds":["e14","e15","e16"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 7, Art. 2, Art. 1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000c

- inputSha256: `fabe7790f0167d42674c5c5d85003252fa5950fc2e8859f8f6c25ca50ed5af60`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-fa76fb3c5407806ed6242a6d (context), fire-safety-royal-decree-1994/p-27d6753db17f3229c5b9ca96 (cited), fire-safety-royal-decree-1994/p-d49c680e04eff7146a085b71 (cited), fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (cited), fire-safety-royal-decree-1994/p-611a2d01d1699e8ef3873114 (context), fire-safety-royal-decree-1994/p-f0982cac7c39b2b9cf0c5204 (context), fire-safety-royal-decree-1994/p-0c0fb7880965a83132f48876 (cited), fire-safety-royal-decree-1994/p-fcc659e703cd72986f0939b7 (cited), fire-safety-royal-decree-1994/p-41c512336d42681b83131b97 (context), fire-safety-royal-decree-1994/p-e99e147582f9239107ca3408 (context), wellbeing-at-work-code-2017/p-fe04fc1f0fa84e69984aecee (context), wellbeing-at-work-code-2017/p-0bdbe2186828903c869c44d3 (cited), wellbeing-at-work-code-2017/p-bac494fe8d0e6b08f8928002 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context), fire-safety-royal-decree-1994/p-097bcd5d7ec882c4a7d2202b (context), fire-safety-royal-decree-1994/p-3ef6aee48e5bf3bcc7717fc2 (cited), fire-safety-royal-decree-1994/p-91b384087c9ead6fedf813f5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000c","kind":"obligation","title":"Industrial building: signage of exits, evacuation routes and fire protection equipment, and safety lighting (annex 6 point 7.4, first paragraph)","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-27d6753db17f3229c5b9ca96","quote":"De uitgangen, ontruimingswegen en brandbeveiligingsmiddelen worden aangeduid met goed waarneembare en herkenbare signalisatie die voldoet aan de bepalingen betreffende de veiligheids- en gezondheidssignalering op het werk. Ze worden uitgerust met een veiligheidsverlichting."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de op te richten gebouwen;\n- de uitbreidingen aan bestaande gebouwen maar beperkt tot het gedeelte van de uitbreiding."},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"De basisnormen zijn niet van toepassing op bestaande gebouwen."},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-82402def7f88840bbc03af64","quote":"geldt dat een gebouw wordt verondersteld eveneens aan bepaalde technische specificaties te voldoen indien dit gebouw aan de overeenstemmende technische specificaties voldoet die van toepassing zijn op een willekeurig gebouw van dezelfde categorie waarvoor de aanvraag voor de bouw later werd ingediend."},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0c0fb7880965a83132f48876","quote":"1.2.1 Deze bijlage is van toepassing op de volgende op te richten gebouwen en de volgende uitbreidingen van bestaande gebouwen, waarvoor de aanvraag voor de bouw wordt ingediend vanaf 15 augustus 2009 :\n1. de industriegebouwen;\n2. uitbreidingen die na realisatie een industriegebouw zijn;"},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"1.2.2 Uitgesloten van het toepassingsgebied van deze bijlage zijn echter :"},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"bouwlaag, waarvan de totale oppervlakte kleiner dan of gelijk aan 100 m is;"},{"id":"e8","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"activiteiten die niet in gebouwen gelegen zijn;"},{"id":"e9","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"plaats vinden en waarvan de totale oppervlakte van de bouwlagen per compartiment groter is dan 100 m, behalve de delen van industriegebouwen bedoeld in punt 3 van het voormelde punt 1.2.1;"},{"id":"e10","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"4. de lokalen of delen van gebouwen bedoeld in punt 3 van het punt 0.2.1 van de bijlagen 2, 2/1, 3, 3/1, 4 en 4/1."},{"id":"e11","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0c0fb7880965a83132f48876","quote":"Ingevoegd bij KB 2009-03-01/42, art. 7, 007; Inwerkingtreding : 15-08-2009"},{"id":"e12","sourceId":"fire-safety-royal-decree-1994","passageId":"p-d49c680e04eff7146a085b71","quote":"KB 2016-12-07/20, art. 91, 009; Inwerkingtreding : 01-04-2017"},{"id":"e13","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0bdbe2186828903c869c44d3","quote":"Deze titel is van toepassing op de veiligheids- en gezondheidssignalering op het werk."},{"id":"e14","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"},{"id":"e15","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"<KB 2016-12-07/20, art. 93, 009; Inwerkingtreding : 01-04-2017>"},{"id":"e16","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"<KB 2003-04-04/58, art. 1, 005; Inwerkingtreding : 04-04-2003>"},{"id":"e17","sourceId":"fire-safety-royal-decree-1994","passageId":"p-82402def7f88840bbc03af64","quote":"<KB 2016-12-07/20, art. 2, 009; Inwerkingtreding : 01-04-2017>"}],"actor":{"text":"Duty-holder not named in the text (the person who designs, builds or operates the industrial building is an inference, not a statutory allocation).","evidenceIds":["e1"]},"action":{"text":"Exits, evacuation routes and fire protection equipment are marked with clearly perceptible and recognisable signage that complies with the provisions on safety and health signage at work (Codex on well-being at work, Book III, title 6), and are fitted with safety lighting.","evidenceIds":["e1","e13"]},"conditions":[{"text":"Only new buildings and extensions: the annexes apply to buildings to be erected and to extensions of existing buildings, limited to the extension; the basic standards do not apply to existing buildings (royal decree of 7 July 1994, art. 1).","evidenceIds":["e2","e3"]},{"text":"Annex 6 scope (point 1.2.1): industrial buildings to be erected and extensions of existing buildings that are an industrial building once completed, for which the building application is filed from 15 August 2009; also, under the cumulative conditions of point 1.2.1(3), rooms or parts of industrial buildings with non-industrial activities of at most 500 m2 per compartment.","evidenceIds":["e5"]}],"exceptions":[{"text":"Excluded from annex 6 (point 1.2.2): (1) single-storey industrial buildings with a total area of at most 100 m2; (2) industrial installations and activities not located in buildings; (3) parts of industrial buildings without industrial activity whose total storey area per compartment exceeds 100 m2, except the parts of point 1.2.1(3); (4) the rooms or parts of buildings referred to in point 3 of point 0.2.1 of annexes 2, 2/1, 3, 3/1, 4 and 4/1 (those annexes are not archived as text, so what they cover is unknown).","evidenceIds":["e6","e7","e8","e9","e10"]},{"text":"Alternative: a building is presumed to meet a technical specification if it meets the corresponding specification that applies to any building of the same category whose building application was filed later (art. 2, second sentence, in force 1 April 2017).","evidenceIds":["e4"]}],"timing":[{"text":"Annex 6 was inserted by the royal decree of 1 March 2009 (art. 7), in force 15 August 2009, and applies to building applications filed from 15 August 2009; its scope point 1.2 was replaced by the royal decree of 7 December 2016 (art. 91), in force 1 April 2017 (Justel footnotes). The quoted point carries no later amendment marker in the archived consolidation.","evidenceIds":["e5","e11","e12"]}],"limitations":["Archived Dutch consolidated Royal Decree. Confirm applicable annex, classification, permit date, exclusions, referenced tables, standards and fire authority interpretation. Missing table images must be consulted in the authentic publication. Not a design certificate.","The signage must comply with the provisions on safety and health signage at work; within the archived Codex on well-being at work these are Book III, title 6 (art. III.6-1 scope). The detailed sign specifications of that title and its annexes were not read for this record and are not stated here; the Codex itself binds employers towards their workers, while annex 6 point 7.4 uses it only as the technical reference for the signage. The safety-lighting performance is not specified in point 7.4 and stays unknown. The second paragraph of point 7.4 (storey numbers on landings and in evacuation routes at stairs and lifts) is a separate rule, not covered here.","Annex 1 (terminology, e.g. 'industriegebouw', 'veilige plaats') and annexes 2 to 4/1 are not reproduced in the archived consolidation (images or not included), so defined terms and the rooms excluded by point 1.2.2(4) stay unknown. The archived extraction drops the exponent of 'm2' in points 1.2.1-1.2.2 ('500 m', '100 m'). Regional or municipal rules and the fire service's advice may add requirements; not checked.","LR5 improvement 2026-12-16 (run-lr5-opus-w11-a672-imp): after blind initial reviews run-lr5-opus-w11-a672-a and -b and the GPT-6.2 review chatgpt-p1-009 (SCOPE, MAJOR), the annex 6 scope (art. 1, annex 6 points 1.2.1-1.2.2, applications from 15 August 2009, exclusions), the art. 2 later-standard alternative and the annex version dates are stated as conditions, exceptions and timing; the actor no longer names a thing as duty-holder. Following chatgpt-p1-009 f2 (EVIDENCE, MAJOR), the workplace signage provisions are identified as Codex Book III, title 6 (art. III.6-1) and the record is limited to the first paragraph of point 7.4.","Research only; no effective period established. Empty claim arrays do not establish absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e14","e15","e16","e17"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. III.6-1, Art. 7, Art. 1, Art. 2."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000d

- inputSha256: `e0ab59dc4405cf40d8b26837d460d07557f5eb250ea805fd61b1fc7db306f7a9`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-fa76fb3c5407806ed6242a6d (context), fire-safety-royal-decree-1994/p-27d6753db17f3229c5b9ca96 (cited), fire-safety-royal-decree-1994/p-d49c680e04eff7146a085b71 (cited), fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (cited), fire-safety-royal-decree-1994/p-611a2d01d1699e8ef3873114 (context), fire-safety-royal-decree-1994/p-f0982cac7c39b2b9cf0c5204 (context), fire-safety-royal-decree-1994/p-0c0fb7880965a83132f48876 (cited), fire-safety-royal-decree-1994/p-fcc659e703cd72986f0939b7 (cited), fire-safety-royal-decree-1994/p-41c512336d42681b83131b97 (context), fire-safety-royal-decree-1994/p-e99e147582f9239107ca3408 (context), fire-safety-royal-decree-1994/p-097bcd5d7ec882c4a7d2202b (context), fire-safety-royal-decree-1994/p-3ef6aee48e5bf3bcc7717fc2 (cited), fire-safety-royal-decree-1994/p-91b384087c9ead6fedf813f5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000d","kind":"threshold","title":"Industrial building: timely fire warning of all users, with an alarm installation from 500 m2 (annex 6 point 7.5)","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-27d6753db17f3229c5b9ca96","quote":"Alle gebruikers worden tijdig op de hoogte gebracht dat er brand is en dat er mogelijkerwijs tot ontruiming van het gebouw overgegaan moet worden."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-27d6753db17f3229c5b9ca96","quote":"De industriegebouwen met een oppervlakte groter dan of gelijk aan 500 m2 dienen daartoe uitgerust te zijn met een gepaste alarminstallatie."},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de op te richten gebouwen;\n- de uitbreidingen aan bestaande gebouwen maar beperkt tot het gedeelte van de uitbreiding."},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"De basisnormen zijn niet van toepassing op bestaande gebouwen."},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-82402def7f88840bbc03af64","quote":"geldt dat een gebouw wordt verondersteld eveneens aan bepaalde technische specificaties te voldoen indien dit gebouw aan de overeenstemmende technische specificaties voldoet die van toepassing zijn op een willekeurig gebouw van dezelfde categorie waarvoor de aanvraag voor de bouw later werd ingediend."},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0c0fb7880965a83132f48876","quote":"1.2.1 Deze bijlage is van toepassing op de volgende op te richten gebouwen en de volgende uitbreidingen van bestaande gebouwen, waarvoor de aanvraag voor de bouw wordt ingediend vanaf 15 augustus 2009 :\n1. de industriegebouwen;\n2. uitbreidingen die na realisatie een industriegebouw zijn;"},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"1.2.2 Uitgesloten van het toepassingsgebied van deze bijlage zijn echter :"},{"id":"e8","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"bouwlaag, waarvan de totale oppervlakte kleiner dan of gelijk aan 100 m is;"},{"id":"e9","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"activiteiten die niet in gebouwen gelegen zijn;"},{"id":"e10","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"plaats vinden en waarvan de totale oppervlakte van de bouwlagen per compartiment groter is dan 100 m, behalve de delen van industriegebouwen bedoeld in punt 3 van het voormelde punt 1.2.1;"},{"id":"e11","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"4. de lokalen of delen van gebouwen bedoeld in punt 3 van het punt 0.2.1 van de bijlagen 2, 2/1, 3, 3/1, 4 en 4/1."},{"id":"e12","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0c0fb7880965a83132f48876","quote":"Ingevoegd bij KB 2009-03-01/42, art. 7, 007; Inwerkingtreding : 15-08-2009"},{"id":"e13","sourceId":"fire-safety-royal-decree-1994","passageId":"p-d49c680e04eff7146a085b71","quote":"KB 2016-12-07/20, art. 91, 009; Inwerkingtreding : 01-04-2017"},{"id":"e14","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"<KB 2016-12-07/20, art. 93, 009; Inwerkingtreding : 01-04-2017>"},{"id":"e15","sourceId":"fire-safety-royal-decree-1994","passageId":"p-82402def7f88840bbc03af64","quote":"<KB 2016-12-07/20, art. 2, 009; Inwerkingtreding : 01-04-2017>"},{"id":"e16","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"<KB 2003-04-04/58, art. 1, 005; Inwerkingtreding : 04-04-2003>"}],"actor":{"text":"Duty-holder not named in the text (the person who designs, builds or operates the industrial building is an inference, not a statutory allocation).","evidenceIds":["e1","e2"]},"action":{"text":"All users are informed in time that there is a fire and that evacuation of the building may be needed; this applies whatever the building's area. For that purpose, industrial buildings with an area of 500 m2 or more are equipped with a suitable alarm installation.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Only new buildings and extensions: the annexes apply to buildings to be erected and to extensions of existing buildings, limited to the extension; the basic standards do not apply to existing buildings (royal decree of 7 July 1994, art. 1).","evidenceIds":["e3","e4"]},{"text":"Annex 6 scope (point 1.2.1): industrial buildings to be erected and extensions of existing buildings that are an industrial building once completed, for which the building application is filed from 15 August 2009; also, under the cumulative conditions of point 1.2.1(3), rooms or parts of industrial buildings with non-industrial activities of at most 500 m2 per compartment.","evidenceIds":["e6"]},{"text":"Alarm installation only: industrial building with an area of 500 m2 or more (boundary inclusive: 'groter dan of gelijk aan 500 m2').","evidenceIds":["e2"]}],"exceptions":[{"text":"Excluded from annex 6 (point 1.2.2): (1) single-storey industrial buildings with a total area of at most 100 m2; (2) industrial installations and activities not located in buildings; (3) parts of industrial buildings without industrial activity whose total storey area per compartment exceeds 100 m2, except the parts of point 1.2.1(3); (4) the rooms or parts of buildings referred to in point 3 of point 0.2.1 of annexes 2, 2/1, 3, 3/1, 4 and 4/1 (those annexes are not archived as text, so what they cover is unknown).","evidenceIds":["e7","e8","e9","e10","e11"]},{"text":"Alternative: a building is presumed to meet a technical specification if it meets the corresponding specification that applies to any building of the same category whose building application was filed later (art. 2, second sentence, in force 1 April 2017).","evidenceIds":["e5"]}],"timing":[{"text":"Annex 6 was inserted by the royal decree of 1 March 2009 (art. 7), in force 15 August 2009, and applies to building applications filed from 15 August 2009; its scope point 1.2 was replaced by the royal decree of 7 December 2016 (art. 91), in force 1 April 2017 (Justel footnotes). The quoted point carries no later amendment marker in the archived consolidation.","evidenceIds":["e6","e12","e13"]}],"quantities":[{"text":"Alarm installation threshold: area >= 500 m2 (inclusive).","evidenceIds":["e2"]}],"limitations":["Archived Dutch consolidated Royal Decree. Confirm applicable annex, classification, permit date, exclusions, referenced tables, standards and fire authority interpretation. Missing table images must be consulted in the authentic publication. Not a design certificate.","'Oppervlakte' in point 7.5 is not defined in the archived text (annex 1 terminology is not archived); whether it means total floor area or ground area stays unknown (point 8.1.1 uses 'grondoppervlakte' separately). Below 500 m2 the timely-warning duty still applies but the text does not prescribe the means. The third paragraph of point 7.5 (users can warn the fire service in time; the fire service can contact a responsible person of the building) and the automatic fire detection of point 5.2 are separate rules, not covered here; the alarm installation is not an automatic detection installation.","Annex 1 (terminology, e.g. 'industriegebouw', 'veilige plaats') and annexes 2 to 4/1 are not reproduced in the archived consolidation (images or not included), so defined terms and the rooms excluded by point 1.2.2(4) stay unknown. The archived extraction drops the exponent of 'm2' in points 1.2.1-1.2.2 ('500 m', '100 m'). Regional or municipal rules and the fire service's advice may add requirements; not checked.","LR5 improvement 2026-12-16 (run-lr5-opus-w11-a672-imp): after blind initial reviews run-lr5-opus-w11-a672-a and -b and the GPT-6.2 review chatgpt-p1-009 (SCOPE, MAJOR), the annex 6 scope (art. 1, annex 6 points 1.2.1-1.2.2, applications from 15 August 2009, exclusions), the art. 2 later-standard alternative and the annex version dates are stated as conditions, exceptions and timing; the actor no longer names a thing as duty-holder. Following chatgpt-p1-009 f2 (SCOPE, MAJOR), the action now separates the general timely-warning duty (all industrial buildings in scope) from the alarm installation required from 500 m2, and the other point 7.5 duties are named as outside this record.","Research only; no effective period established. Empty claim arrays do not establish absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-04-01","evidenceIds":["e14","e15","e16"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 7, Art. 2, Art. 1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### fire-safety-royal-decree-1994 p-5058ee12799d18401111187b (context by lk-98bdb417-219e-4e16-a98c-53cfbd270007, lk-98bdb417-219e-4e16-a98c-53cfbd27000c, lk-98bdb417-219e-4e16-a98c-53cfbd27000d, lk-98bdb417-219e-4e16-a98c-53cfbd27000f, lk-98bdb417-219e-4e16-a98c-53cfbd270010, lk-98bdb417-219e-4e16-a98c-53cfbd270011)

```text
- RWA
- Sprinkler
- Ventilatieopening
- Open
In de parkings met een totale oppervlakte groter dan 250 m2 (*), moet één van deze beveiligingstypes worden toegepast op iedere parkeerbouwlaag, zoals aangegeven in onderstaande tabel:
(Beeld niet opgenomen om technische redenen, zie B.St. van 23-06-2022, p. 52259)
(*) Voor de parkings zonder autolift, wordt deze grens verhoogd tot 625 m2 op voorwaarde dat geen enkel punt van de parking zich verder dan 45 m van de ingang van de parking bestemd voor de tussenkomst van de brandweer (cf. punt 7.2 van de bijlage 1) bevindt.
RWA# = RWA type #
Sprinkler# = Sprinkler type #
Alle ondergrondse parkeerbouwlagen, met uitzondering van de open bouwlagen, moeten van hetzelfde beveiligingstype zijn. Alle bovengrondse parkeerbouwlagen, met uitzondering van de open bouwlagen, moeten van hetzelfde beveiligingstype zijn. Het beveiligingstype van de bovengrondse bouwlagen mag wel verschillen van dat van de ondergrondse bouwlagen.
3.3.2 Branddetectie- en alarminstallatie
De parkeerbouwlagen zijn uitgerust met een automatische branddetectie- en alarminstallatie die de hele parking bewaakt (met inbegrip van de in het compartiment aanwezige lokalen).
Deze vereiste is niet van toepassing op:
a) de parkings met een totale oppervlakte kleiner dan of gelijk aan de grens vermeld in punt 3.3.1 waarboven één van de beveiligingstypes dient toegepast te worden op elke parkeerbouwlaag;
b) de parkings van uitsluitend type "Ventilatieopening" of "Open", op voorwaarde:
- dat er geen deelcompartimenten zijn;
- dat, behalve bij brand zelfsluitende deuren, er geen andere uitrusting aanwezig is waarvoor de bediening door de branddetectie vereist is;
- en dat ze geen autolift heeft.
3.3.2.1 Uitvoering van de branddetectie-installatie
De automatische branddetectie-installatie is ontworpen en uitgevoerd volgens de norm NBN S 21-100-1. De keuze van de detectoren is aangepast aan de aanwezige risico's en in functie van een snelle ontdekking van de brand.
```

### fire-safety-royal-decree-1994 p-7d971c4afcfeeff80f5b67e5 (cited by lk-98bdb417-219e-4e16-a98c-53cfbd270007, lk-98bdb417-219e-4e16-a98c-53cfbd270008)

```text
Voor de parkeerbouwlagen uitgerust met een sprinklerinstallatie, kan deze installatie de functie van automatische branddetectie verzekeren in de zones die zij beschermt, op voorwaarde:
- dat de sprinklers een nominale werkingstemperatuur hebben van ten hoogste 68° C en deze van het type quick response zijn;
- dat het leidingnet van de sprinklerinstallatie is uitgerust met waterstroomdetectors en/of drukschakelaars die het leidingnet opdelen in detectiezones;
- dat deze detectiezones voldoen aan de overeenkomstige voorschriften van de norm NBN S 21-100-1;
- dat voor de parkeerbouwlagen van het type "RWA & Sprinkler", elke detectiezone ten hoogste één RWA-zone omvat;
- dat elke onderverdeling van het leidingnet is voorzien van een testklep;
- en dat deze installatie in de omgeving van bij brand zelfsluitende deuren aangevuld wordt met rookdetectoren.
De branddetectie-installatie geeft automatisch een aanduiding van de brandmelding en de plaats ervan.
3.3.2.2 Werking van de alarminstallatie
Alle gebruikers van het gebouw worden tijdig op de hoogte gebracht dat er brand is in de parking en dat er tot ontruiming van het gebouw overgegaan moet worden.
Wanneer de parking onder toezicht staat van één of meer bevoegde personen, dan wordt een voorafgaande waarschuwing gestuurd naar die personen die de passende maatregelen nemen en de brandweer verwittigen.
3.3.3 RWA-installatie
Voor de parkeerbouwlagen uitgerust met een rook- en warmteafvoerinstallatie (RWA-installatie), moet deze installatie de parkeerplaatsen van de voertuigen, de circulatiewegen en de hellingen beveiligen. Het is niet vereist om in een installatie te voorzien voor de in het compartiment aanwezige lokalen en de parkeerboxen.
3.3.3.1 Uitvoering van de RWA-installatie
De RWA-installatie is ontworpen en uitgevoerd:
- ofwel volgens de norm NBN S 21-208-2 voor een RWA-installatie type 1 of 2;
- ofwel volgens de bepalingen van het punt 3.3.3.3 voor een RWA-installatie type 3;
De rookafvoer van het getroffen deelcompartiment mag niet gebeuren via een ander deelcompartiment, met uitzondering voor de rookafvoer van de hellingen zonder parkeerzones voor voertuigen. De luchttoevoer naar het getroffen deelcompartiment kan daarentegen gebeuren via een ander deelcompartiment.
3.3.3.1.1 Afwijkingsbepaling - Autonome stroombron.
In afwijking van de norm NBN S 21-208-2 en van het punt 6.5.3 van de bijlagen 2/1, 3/1 en 4/1, moet de RWA-installatie niet gevoed worden met een autonome stroombron voor de parkings die een totale oppervlakte kleiner dan of gelijk aan 2500 m2 hebben.
```

### fire-safety-royal-decree-1994 p-429b16e8e197f0f7d9a37c80 (cited by lk-98bdb417-219e-4e16-a98c-53cfbd270007, lk-98bdb417-219e-4e16-a98c-53cfbd270008, lk-98bdb417-219e-4e16-a98c-53cfbd270009)

```text
3.3.3.1.2 Afwijkingsbepaling - Brandwerende kleppen.
In afwijking van het punt 6.7.4 van de bijlagen 2/1, 3/1 et 4/1, wanneer de RWA-installatie meerdere deelcompartimenten bedient, mogen de rookkleppen en -registerkleppen op de grenzen van het deelcompartiment behoren tot klasse E600 60 (ve-ho i(-)o) MA single volgens de norm NBN EN 12101-8.
3.3.3.2 RWA-installatie type 2
Voor een deelcompartiment met beveiligingstype "RWA":
a) met een oppervlakte kleiner dan of gelijk aan 2500 m2 en bovengronds;
b) met een oppervlakte kleiner dan of gelijk aan 2500 m2 en een diepte kleiner dan of gelijk aan 7 m;
c) met een oppervlakte kleiner dan of gelijk aan 1250 m2 en een diepte kleiner dan of gelijk aan 14 m;
en op voorwaarde dat de totale oppervlakte van de parking kleiner dan of gelijk is aan 10 000 m2;
worden de volgende afwijkingen op bijlage A van de norm NBN S 21-208-2 toegekend:
- het deelcompartiment wordt opgesplitst in RWA-zones met een oppervlakte kleiner dan of gelijk aan 1250 m2;
- de breedte wref van het deelcompartiment kan groter zijn dan 20 m. In dit geval is de vereiste snelheid die in rekening dient gebracht te worden, gegeven in tabel A.1 voor een breedte w van 20 m.
- het ontwerpdebiet Qd is de grootste waarde tussen de debieten Qmin et Qin.
3.3.3.3 RWA-installatie type 3
Het principe houdt in de brandweer toe te laten een horizontale ventilatie tot stand te brengen zonder gebruik te maken van hun eigen ventilatoren, om een interventieweg relatief rookvrij te maken vanaf de ingang van de parking tot in de nabijheid van de brandhaard.
Deze vereenvoudigde type-oplossing is slechts van toepassing op een deelcompartiment van het type "RWA":
a) met een oppervlakte kleiner dan of gelijk aan 1250 m2 en bovengronds;
b) met een oppervlakte kleiner dan of gelijk aan 1250 m2 en een diepte kleiner dan of gelijk aan 7 m;
waarvan de afstand d groter dan of gelijk is aan 0,6 D (zie plaat 7.5);
en op voorwaarde dat de totale oppervlakte van de parking kleiner dan of gelijk is aan 60 000 m2.
(Beeld niet opgenomen om technische redenen, zie B.St. van 23-06-2022, p. 52262)
```

### fire-safety-royal-decree-1994 p-097bcd5d7ec882c4a7d2202b (cited by lk-98bdb417-219e-4e16-a98c-53cfbd270007, lk-98bdb417-219e-4e16-a98c-53cfbd270008, lk-98bdb417-219e-4e16-a98c-53cfbd270009, lk-98bdb417-219e-4e16-a98c-53cfbd27000a, lk-98bdb417-219e-4e16-a98c-53cfbd27000b, lk-98bdb417-219e-4e16-a98c-53cfbd27000c, lk-98bdb417-219e-4e16-a98c-53cfbd27000d, lk-98bdb417-219e-4e16-a98c-53cfbd27000f, lk-98bdb417-219e-4e16-a98c-53cfbd270010, lk-98bdb417-219e-4e16-a98c-53cfbd270011, lk-9d842d55-f914-4555-907d-9084fca6c153, lk-a8662c98-97d2-48bc-8ab6-8a5e47b79bbd, lk-b0e631a5-f81c-44b0-b46b-a66395a71d09, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000a, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000b, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000c, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000d)

```text
- Punt 4.3: Niet van toepassing op verbrandingstoestellen die vóór 1 juli 2022 zijn geïnstalleerd;
- Punten 4.5.1 en 4.6.1: Niet van toepassing op uitrustingen die vóór 1 juli 2022 zijn geïnstalleerd;
- Punten 4.5.2.1, 4.5.2.3 en 4.5.2.4: Enkel van toepassing op stooklokalen waarin één of meerdere verbrandingstoestellen geïnstalleerd of gemoderniseerd werden vanaf 1 juli 2022;
- Punten 4.5.2.2, 4.6.2, 4.6.3 en 4.7: Niet van toepassing.]5
[6 5 GROENDAKEN
5.1 Voorwerp
Dit hoofdstuk bepaalt de voorwaarden waaraan het ontwerp, de bouw en de inrichting van de groendaken moeten voldoen om:
a) het ontstaan, de ontwikkeling en de voortplanting van brand te voorkomen;
b) de veiligheid van de aanwezigen te waarborgen;
c) preventief het ingrijpen van de brandweer te vergemakkelijken.
5.2 Toepassingsgebied
De bepalingen van dit hoofdstuk zijn van toepassing op de groendaken bedoeld in het punt 8.1 van de bijlage 5/1 en het punt 6.6 van de bijlage 6 van dit besluit.
(Beeld niet opgenomen om technische redenen, zie B.St. van 23-06-2022, p. 52273)
5.3 Substraatlaag.
De substraatlaag is minimum 3 cm dik.
Indien de substraatlaag een dikte heeft van minder dan of gelijk aan 10 cm, bevat het substraat maximum 20% organische stoffen (in massapercentage).
Indien de substraatlaag niet voldoet aan de in de eerste twee leden vermelde vereisten, kan deze substraatlaag toch toegepast worden mits de laag behoort tot klasse BROOF (t1) volgens een test conform de norm CEN/TS 1187 onder een hoek van 15° in droge toestand en zonder plantenbegroeiing.
In industriegebouwen mag de dikte van de substraatlaag niet meer dan 10 cm bedragen.
5.4 Compartimentering van de groendaken.
De groendaken worden opgedeeld in compartimenten met een maximale lengte van 40 m.
```

### fire-safety-royal-decree-1994 p-3ef6aee48e5bf3bcc7717fc2 (cited by lk-98bdb417-219e-4e16-a98c-53cfbd270007, lk-98bdb417-219e-4e16-a98c-53cfbd270008, lk-98bdb417-219e-4e16-a98c-53cfbd270009, lk-98bdb417-219e-4e16-a98c-53cfbd27000a, lk-98bdb417-219e-4e16-a98c-53cfbd27000b, lk-98bdb417-219e-4e16-a98c-53cfbd27000c, lk-98bdb417-219e-4e16-a98c-53cfbd27000d, lk-98bdb417-219e-4e16-a98c-53cfbd27000f, lk-98bdb417-219e-4e16-a98c-53cfbd270010, lk-98bdb417-219e-4e16-a98c-53cfbd270011, lk-9d842d55-f914-4555-907d-9084fca6c153, lk-a8662c98-97d2-48bc-8ab6-8a5e47b79bbd, lk-b0e631a5-f81c-44b0-b46b-a66395a71d09, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000a, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000b, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000c, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000d)

```text
Aan weerskanten van de grens van het compartiment is de hoogte van de omliggende vegetatie lager dan of gelijk aan de grens van de omliggende vegetatie die berekend werd ten opzichte van de grens van het compartiment (zie bijlage 1 "Terminologie").
Indien er een wand E 30 is op de grens van het compartiment, dan is he gelijk aan de hoogte ervan.
5.5 Scheiding tussen de groendaken en de aangrenzende gebouwen.
Aan weerskanten van de middenas is de hoogte van de omliggende vegetatie lager dan of gelijk aan de grens van de omliggende vegetatie die berekend werd ten opzichte van de middenas (zie bijlage 1 "Terminologie").
Indien er een wand E 30 is op de middenas, dan is he gelijk aan de hoogte ervan.
5.6 Lichtkoepels, ventilators, rookafvoerbuizen of openingen in de groendaken.
De hoogte van de omliggende vegetatie is lager dan of gelijk aan de grens van de omliggende vegetatie die berekend werd ten opzichte van de rand van de opening (zie bijlage 1 "Terminologie").
Indien de opening verhoogd is door wanden E 30, dan is he gelijk aan hun hoogte.
5.7 Vensters, ventilators, rookafvoerbuizen of openingen die ingebouwd zijn in de gevels die uitgeven op de groendaken.
De hoogte van de omliggende vegetatie is lager dan of gelijk aan de grens van de omliggende vegetatie die berekend werd ten opzichte van de opening in de gevel (zie bijlage 1 "Terminologie"), zowel loodrecht als parallel met de gevel.
Indien de opening een steunmuur E 30 heeft, dan is he gelijk aan de hoogte ervan.
5.8 Niet-brandbare strook.
Indien er een strook is langs de grens van het compartiment, de middenas of de opening waarin geen vegetatie mag zijn omdat de grens van de omliggende vegetatie er negatief of te klein is, dan moet deze strook gerealiseerd worden in materialen van minimum klasse A2FL-s2.]6
----------
(1)<KB 2016-12-07/20, art. 93, 009; Inwerkingtreding : 01-04-2017>
(2)<KB 2022-05-20/16, art. 49, 010; Inwerkingtreding : 01-07-2022>
(3)<KB 2022-05-20/16, art. 50, 010; Inwerkingtreding : 01-07-2022>
(4)<KB 2022-05-20/16, art. 51, 010; Inwerkingtreding : 01-07-2022>
(5)<KB 2022-05-20/16, art. 52, 010; Inwerkingtreding : 01-07-2022>
(6)<KB 2022-05-20/16, art. 53, 010; Inwerkingtreding : 01-07-2022>
```

### fire-safety-royal-decree-1994 p-91b384087c9ead6fedf813f5 (context by lk-98bdb417-219e-4e16-a98c-53cfbd270007, lk-98bdb417-219e-4e16-a98c-53cfbd270008, lk-98bdb417-219e-4e16-a98c-53cfbd270009, lk-98bdb417-219e-4e16-a98c-53cfbd27000a, lk-98bdb417-219e-4e16-a98c-53cfbd27000b, lk-98bdb417-219e-4e16-a98c-53cfbd27000c, lk-98bdb417-219e-4e16-a98c-53cfbd27000d, lk-98bdb417-219e-4e16-a98c-53cfbd27000f, lk-98bdb417-219e-4e16-a98c-53cfbd270010, lk-98bdb417-219e-4e16-a98c-53cfbd270011, lk-9d842d55-f914-4555-907d-9084fca6c153, lk-a8662c98-97d2-48bc-8ab6-8a5e47b79bbd, lk-b0e631a5-f81c-44b0-b46b-a66395a71d09, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000a, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000b, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000c, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000d)

```text
Handtekening
Gegeven te Brussel, 7 juli 1994.
ALBERT
Van Koningswege :
De Minister van Binnenlandse Zaken,
L. TOBBACK
De Minister van Wetenschapsbeleid en van Infrastructuur,
J.-M. DEHOUSSE
De Minister van Tewerkstelling en Arbeid,
Mevr. M. SMET
```

### fire-safety-royal-decree-1994 p-e8d893a58b89e6a4f1454dbf (cited by lk-98bdb417-219e-4e16-a98c-53cfbd270008, lk-98bdb417-219e-4e16-a98c-53cfbd270009)

```text
waarbij
D de kortste horizontale afstand is af te leggen binnen het deelcompartiment tussen de verst gelegen punten van dit deelcompartiment;
d de kortste horizontale afstand is af te leggen binnen het deelcompartiment tussen het midden van de luchtuitlaatmond en de meest nabijgelegen rand van de luchtinlaatmond;
Elk deelcompartiment vormt een RWA-zone.
3.3.3.3.1 Uitvoering van de RWA-installatie type 3
Het rookafvoersysteem verzekert een afvoerdebiet van minstens 120.000 m3/h.
Het rookafvoersysteem kan ook gebruikt worden voor het beheersen van de reglementair bepaalde maximale concentratie aan schadelijke gassen, zoals vereist bij permanente ventilatie (zonder brand). In geval van brand moet de aansturing van het rookafvoersysteem voorrang hebben op de sturing van de permanente ventilatie.
De rookafzuigtoestellen moeten voldoen aan de norm NBN EN 12101-3. Hun toebehoren (rookkleppen, rookregisters, ...) die hen beschermen ten opzichte van de buitenomgeving moeten voldoen aan de norm NBN EN 12101-2. De afzuigtoestellen en hun toebehoren moeten eveneens voldoen aan de prestatie-eisen volgens de vereiste klassering gedefinieerd in de tabel hieronder:
Prestatie-eisen Vereiste klassen Referentienormen
Weerstand tegen hitte van de ventilator F 300 NBN EN 12101-3
(proef: Bijlage C)
Werking onder sneeuwlast van het toebehoren van de ventilator, geplaatst op het eind van een netwerk en in buitenomgeving, behalve bij verwarmde gebouwen waarbij het toebehoren niet thermisch geïsoleerd is SL 125 NBN EN 12101-3
(proef: Bijlage E)
Werking van het toebehoren van de ventilator dat kan worden blootgesteld aan lage omgevingstemperatuur en dat niet werkt door het drukverschil geproduceerd door de ventilator T (-15) NBN EN 12101-2
(proef: Bijlage E)
Betrouwbaarheid van het toebehoren van de ventilator dat niet werkt door het drukverschil geproduceerd door de ventilator Re 1000 (*) NBN EN 12101-2
(proef: Bijlage C)
(*) Als het afvoersysteem twee functies heeft, moeten 10 000 cycli worden uitgevoerd in de normale positie voor comfortventilatie, vooraleer over te gaan tot de test om de betrouwbaarheidsklasse ervan te bepalen.
De afzuigkanalen, hun toebehoren en hun ophangingen moeten zijn uitgevoerd in staal.
3.3.3.4 Bediening van de RWA-installatie
```

### fire-safety-royal-decree-1994 p-89445d89c39bc4ad17761097 (context by lk-98bdb417-219e-4e16-a98c-53cfbd270009, lk-98bdb417-219e-4e16-a98c-53cfbd27000a)

```text
De RWA-installatie wordt bediend door de automatische branddetectie-installatie voorzien in punt 3.3.2.
De RWA-installatie moet ook manueel kunnen worden bediend.
3.3.3.4.1 Afwijkingsbepaling - Norm NBN S 21-208-2
In afwijking van de norm NBN S 21-208-2, voor de parkeerbouwlagen met beveiligingstype "RWA & Sprinkler":
- kan de automatische sturing worden verzekerd door een branddetectie-installatie waarvan de functie van automatische branddetectie gebeurt via de sprinklerinstallatie in de zones die zij beschermt, zoals voorzien in punt 3.3.2.1;
- dient de rookafvoer ten vroegste 3 minuten na de ontvangst van het signaal van het waterstromingsalarm van de sprinklerinstallatie in regime zijn.
3.3.4 Sprinklerinstallatie
Voor de parkeerbouwlagen uitgerust met een sprinklerinstallatie, moet deze installatie de parkeerplaatsen van de voertuigen, de circulatiewegen en de hellingen en de lokalen in het compartiment beveiligen, behalve deze die door brandwerende wanden en deuren van de rest van het parkeercompartiment zijn gescheiden.
3.3.4.1 Uitvoering van de sprinklerinstallatie
De sprinklerinstallatie is ontworpen en uitgevoerd volgens de norm NBN EN 12845, de norm NFPA 13 of iedere andere regel van goed vakmanschap met een gelijkaardig veiligheidsniveau. Die normen en regels van goed vakmanschap moeten integraal toegepast worden, zonder hun specificaties onderling te mengen.
3.3.4.1.1 Afwijkingsbepaling - Autonome stroombron.
In afwijking van het punt 6.5.3 van de bijlagen 2/1, 3/1 en 4/1, moeten eventuele elektrische pompen van de sprinklerinstallatie niet gevoed worden met een autonome stroombron voor de parkings met het beveiligingstype "Sprinkler" die een totale oppervlakte kleiner dan of gelijk aan 2500 m2 hebben.
3.3.4.2 Sprinklerinstallatie type 2
Voor een deelcompartiment met het beveiligingstype "Sprinkler":
a) met een oppervlakte kleiner dan of gelijk aan 1250 m2 en bovengronds;
b) met een oppervlakte kleiner dan of gelijk aan 1250 m2 en een diepte kleiner dan of gelijk aan 7 m;
en op voorwaarde dat de totale oppervlakte van de parking kleiner dan of gelijk is aan 10 000 m2;
worden de volgende afwijkingen op de norm NBN EN 12845 of NFPA 13 toegekend:
- voor de norm NBN EN 12845, is de risicoklasse OH1;
- voor de norm NFPA 13, is de risicoklasse LH met een ontwerpdichtheid van minstens 4 mm/min;
```

### fire-safety-royal-decree-1994 p-1f82148e90e52876bb7df46f (cited by lk-98bdb417-219e-4e16-a98c-53cfbd27000a, lk-98bdb417-219e-4e16-a98c-53cfbd27000b, lk-98bdb417-219e-4e16-a98c-53cfbd27000c)

```text
- de watervoorraad moet een voldoende capaciteit hebben om gedurende 30 minuten de voorwaarden van druk/debiet vereist voor het systeem te verzekeren.
3.3.5 Deelcompartimentering
Het principe geldt van de automatische onderverdeling bij brand van de parkeerbouwlagen in verschillende deelcompartimenten om de branduitbreiding te vertragen en de geteisterde oppervlakte te beperken.
De oppervlakte van een deelcompartiment is beperkt in functie van de diepte ervan, teneinde rekening te houden met de moeilijke interventie van de brandweer in de diepste bouwlagen.
Deze vereiste is niet van toepassing:
a) op de parkings met een totale oppervlakte kleiner dan of gelijk aan de grens vermeld in punt 3.3.1 waarboven één van de beveiligingstypes dient toegepast te worden op elke parkeerbouwlaag;
b) op de parkings met een totale oppervlakte kleiner dan of gelijk aan 2500 m2 die zich in de hoogte over maximum twee bouwlagen uitstrekken;
c) op de parkings van het beveiligingstype "RWA & Sprinkler" of "Open".
Een parkeerbouwlaag kan een enkel deelcompartiment vormen op voorwaarde dat de voorschriften hieronder worden nageleefd.
3.3.5.1 Afmeting van de deelcompartimenten
Het parkeercompartiment is derwijze in verschillende deelcompartimenten onderverdeeld dat:
- de oppervlakte van elk deelcompartiment kleiner is dan of gelijk aan de grens vermeld in punt 3.3.1 in functie van de diepte van het parkeerbouwlaag en het toegepaste beveiligingstype;
- elk deelcompartiment zich over slechts een parkeerbouwlaag uitstrekt;
- het oppervlak van de vloer van elk deelcompartiment continu is; het oppervlak kan horizontaal zijn of in helling, maar er mag geen onderbreking zijn (bijvoorbeeld: vloer in schaar of met split-levels).
3.3.5.2 Wanden van een deelcompartiment
De wanden van een deelcompartiment hebben EI 60.
Elke opening in de wanden van een deelcompartiment bestemd voor doorgang van de bezetters en de brandweer is afgesloten:
- ofwel door een sas met wanden EI 60 en zelfsluitende of bij brand zelfsluitende deuren EI1 30;
- ofwel door een zelfsluitende of bij brand zelfsluitende deur EI1 60.
De openingen in de wanden voor deelcompartimentering voor de doorgang van voertuigen zijn uitgerust met bij brand zelfsluitende afsluitingen E 60, zoals draaideuren, schuifwanden, oprolbare luiken en schermen.
```

### fire-safety-royal-decree-1994 p-9c908d86969acde3ab2424a1 (cited by lk-98bdb417-219e-4e16-a98c-53cfbd27000a, lk-98bdb417-219e-4e16-a98c-53cfbd27000b, lk-98bdb417-219e-4e16-a98c-53cfbd27000c)

```text
In geval van activering van de afsluitingen vermeld in het derde lid van dit punt, moet de verbinding met ieder deelcompartiment verzekerd blijven:
- ofwel via een opening conform het tweede lid van dit punt, voorzien in de nabijheid van elk van de openingen bedoeld in het derde lid van dit punt;
- ofwel via een andere welbepaalde toegang, bepaald in overeenstemming met de brandweer.
Doorvoeringen doorheen wanden van leidingen voor fluïda of voor elektriciteit en de uitzetvoegen van een bouwelement mogen de vereiste weerstand tegen brand van dit bouwelement niet nadelig beïnvloeden.
3.3.5.3 Werking bij brand
De deuren en afsluitingen van de deelcompartimenten sluiten automatisch bij brand, behalve deze die nodig zijn voor de werking van de eventuele RWA-installatie.
3.3.6 Verluchtingsopening
Het principe houdt in de brandweer toe te laten een horizontale ventilatie tot stand te brengen door gebruik te maken van hun eigen ventilatoren, om zodoende een interventieweg vanaf de ingang van de parking tot in de nabijheid van de brandhaard relatief rookvrij te maken.
Dit beveiligingstype is slechts van toepassing op een deelcompartiment:
a) met een oppervlakte kleiner dan of gelijk aan 1250 m2 en bovengronds;
b) met een oppervlakte kleiner dan of gelijk aan 1250 m2 en een diepte kleiner dan of gelijk aan 7 m;
waarvan de afstand d groter dan of gelijk is aan 0,6 D (zie plaat 7.5);
en op voorwaarde dat de totale oppervlakte van de parking kleiner dan of gelijk is aan 60 000 m2.
(Beeld niet opgenomen om technische redenen, zie B.St. van 23-06-2022, p. 52265)
waarbij
D de kortste horizontale afstand is af te leggen binnen het deelcompartiment tussen de verst gelegen punten van dit deelcompartiment;
d de kortste horizontale afstand is af te leggen binnen het deelcompartiment tussen het midden van de verluchtingsopening en de meest nabijgelegen rand van de ingang van het deelcompartiment bestemd voor de tussenkomst van de brandweer;
De rookafvoer en de luchttoevoer van het getroffen deelcompartiment mag niet gebeuren via een ander deelcompartiment.
3.3.6.1 Uitvoering van de verluchtingsopening
De verluchtingsopening mondt rechtstreeks uit in open lucht. Deze opening kan uitgerust zijn met een klep of een kleppenregister.
```

### fire-safety-royal-decree-1994 p-bd457bd8be7f722ea44c74fa (cited by lk-98bdb417-219e-4e16-a98c-53cfbd27000b, lk-98bdb417-219e-4e16-a98c-53cfbd27000c, lk-98bdb417-219e-4e16-a98c-53cfbd27000d)

```text
De verluchtingsopening heeft een doorsnede van minstens 5 m2. De doorsnede van de verluchtingsopening wordt bepaald door eventuele obstructies aan de binnenkant van het afvoersysteem af te trekken, zoals bedieningen, verluchtingsluiken en schoepen.
De kleinste afmeting van de verluchtingsopening is groter dan of gelijk aan dan 1 m.
De verluchtingsopening kan ook gebruikt worden voor het beheersen van de reglementair bepaalde maximale concentratie aan schadelijke gassen, zoals vereist bij permanente ventilatie (zonder brand). In geval van brand moet de aansturing van het rookafvoersysteem voorrang hebben op de sturing van de permanente ventilatie.
De prestaties van de eventuele klep of kleppenregister van de verluchtingsopening worden bepaald overeenkomstig de proefmethoden bepaald door de norm NBN EN 12101-2. De volgende tabel definieert de klassen waaraan de klep of kleppenregister moet voldoen:
Prestatie-eisen Vereiste klassen Referentienormen
Weerstand tegen hitte B 300 NBN EN 12101-2
(proef: Bijlage G)
Opening onder sneeuwlast SL 125 (**) (* * *) NBN EN 12101-2
(proef: Bijlage D)
Opening aan lage omgevingstemperatuur T (-15) NBN EN 12101-2
(proef: Bijlage E)
Betrouwbaarheid Re 50 (*) NBN EN 12101-2
(proef: Bijlage C)
Weerstand tegen windbelasting WL 1500 NBN EN 12101-2
(proef: Bijlage F)
(*) Als het afvoersysteem twee functies heeft, moeten 10 000 cycli worden uitgevoerd in de normale positie voor comfortventilatie, vooraleer over te gaan tot de test om de betrouwbaarheidsklasse ervan te bepalen
(**) Een afvoersysteem geklasseerd als SL 0 kan worden geïnstalleerd overeenkomstig de instructies van de fabrikant, met een minimale installatiehoek groter dan 45° (hellingen van het dak en van het evacuatiesysteem opgeteld in gesloten stand), behalve als de sneeuw niet van het afvoersysteem kan afglijden (door winddeflectoren bijvoorbeeld).
(* * *) Met uitzondering van de afvoersystemen geklasseerd als SL 0, volstaat het voor de afvoersystemen uitgerust met deflectoren of gelijkaardige elementen, dat de classificatie van de sneeuwbelasting niet lager is dan SL = 2000 d, waarbij d staat voor de sneeuwdikte, uitgedrukt in meters, die kan worden tegengehouden binnen de grenzen van de deflectoren.
De opening van de eventuele klep of kleppenregister van elke ventilatieopening wordt als volgt bevolen:
- automatisch bij brand in de parking;
```

### fire-safety-royal-decree-1994 p-50da9d75fd857cc05738c05e (cited by lk-98bdb417-219e-4e16-a98c-53cfbd27000c, lk-98bdb417-219e-4e16-a98c-53cfbd27000d)

```text
- automatisch bij een defect aan de energiebron, de voeding of de bediening (toestel met positieve veiligheid);
- manueel via een bediening bestemd voor de brandweer.
3.3.7 Open parkeerbouwlagen
Dit beveiligingstype is slechts van toepassing op een open parkeerbouwlaag (cf. punt 7.4 van de bijlage 1).
Het principe bestaat erin dat deze parkeerbouwlaag voldoende verlucht wordt, waardoor er bij brand een vlotte afvoer van rook en warmte en aanvoer van verse lucht is, en dat actieve beschermingsmaatregelen in deze bouwlaag niet nodig zijn.
3.3.8 Centrale controle- en bedieningspost
Het toezicht op de werking en de bediening van de verschillende actieve brandbeveiligingsinstallaties gebeuren vanuit een centrale controle- en bedieningspost.
De centrale controle- en bedieningspost heeft een synoptisch bord waarop de brand kan gelokaliseerd worden, waarmee de verschillende voorziene beschermingsmiddelen kunnen worden vastgesteld en waarmee hun activering kan worden gecontroleerd.
De ligging van de centrale controle- en bedieningspost wordt bepaald in overleg met de territoriaal bevoegde brandweer.
De centrale controle- en bedieningspost wordt aangegeven met een signalisatie die duidelijk zichtbaar en herkenbaar is door de brandweer, en is uitgerust met veiligheidsverlichting.
3.4 Blusmiddelen
In afwijking van het punt 6.8.5.3 van de bijlagen 2/1, 3/1 en 4/1 is voor de parkeerbouwlagen uitgerust met een sprinklerinstallatie geen enkele muurhaspel vereist. De specifieke eisen voor muurhydranten blijven van toepassing.
3.5 In het compartiment aanwezige lokalen
In het parkeercompartiment mogen de volgende lokalen worden opgenomen:
- niet voor verblijf bestemde lokalen (bijvoorbeeld: technische lokalen, transformatorlokalen, bergingen, archieflokalen, lokalen voor vuilnisopslag, tellerlokalen, verwarmingslokalen,...);
- de lokalen die rechtstreeks dienen voor de uitbating van de parking (betaalposten, bewakingslokalen, sanitair, kantoren, werkplaatsen,...).
Het is niet toegelaten om in het parkeercompartiment bijkomende activiteiten uit te voeren zoals automatische carwash-stations, laadkades, tankstations of vulstations voor brandstof.
3.5.1 Binnenwanden en -deuren
De binnenwanden van de in het compartiment aanwezige lokalen hebben dezelfde brandweerstand als de wanden van het parkeercompartiment en:
- ofwel geschiedt de toegang door een sas met wanden die dezelfde brandweerstand hebben als de wanden van het parkeercompartiment en zelfsluitende of bij brand zelfsluitende deuren EI1 30;
```

### fire-safety-royal-decree-1994 p-db365f71a2b12d78682f68e2 (context by lk-98bdb417-219e-4e16-a98c-53cfbd27000c, lk-98bdb417-219e-4e16-a98c-53cfbd27000d, lk-98bdb417-219e-4e16-a98c-53cfbd27000f, lk-98bdb417-219e-4e16-a98c-53cfbd270010, lk-98bdb417-219e-4e16-a98c-53cfbd270011)

```text
De leidingen moeten opgehangen en bevestigd worden zoals voorzien in punt 1.5.6.
1.8 Typeoplossing C - Rechtstreekse aansluiting op een hangtoilet
De aansluiting op een hangtoilet beïnvloedt de vereiste brandweerstand niet nadelig, indien voldaan aan volgende voorwaarden :
- de diameter van de leiding bedraagt maximaal 110 mm;
- de afdichting met mortel of met steenwol voldoet aan punt 1.6.3 of 1.6.4;
- het toilet wordt tegen een bouwelement in metselwerk of beton bevestigd;
- de maximale vereiste tijdsduur is gelijk aan 30 minuten.
[1 2 DE SASSEN
2.1 Toepassingsgebied
De bepalingen van dit hoofdstuk zijn van toepassing op sassen vereist door de bijlagen 2, 2/1, 3, 3/1, 4 en 4/1 van dit besluit.
2.2 Uitrusting
Alleen de volgende voorwerpen zijn toegelaten in de sassen :
- detectiemiddelen;
- blusmiddelen;
- signalisatietoestellen;
- verlichtingstoestellen;
- verwarmingstoestellen;
- ventilatieinrichtingen;
- ontrokingsinrichtingen.
De elektrische leidingen, de verluchtingskokers en de ontrokingskokers zijn alleen toegelaten :
```

### fire-safety-royal-decree-1994 p-0d598006d532b120476fadf5 (cited by lk-98bdb417-219e-4e16-a98c-53cfbd27000c, lk-98bdb417-219e-4e16-a98c-53cfbd27000d, lk-98bdb417-219e-4e16-a98c-53cfbd27000f, lk-98bdb417-219e-4e16-a98c-53cfbd270010, lk-98bdb417-219e-4e16-a98c-53cfbd270011)

```text
- als zij slechts dienen voor de werking van de voornoemde voorwerpen die in de sas geïnstalleerd zijn,
- of als de sas slechts uitgeeft op niet voor verblijf bestemde lokalen (bijvoorbeeld : technische ruimten, transformatorlokalen, bergingen, archieflokalen, lokalen voor de opslag van het huisvuil, lokalen voor tellers, verwarmingslokalen,...) of [3 parkings]3.
Waterleidingen zijn toegelaten in de sassen.
Elke andere leiding is verboden in de sassen.]1
[4 3 DE PARKINGS
3.1 Voorwerp
Dit hoofdstuk bepaalt de voorwaarden waaraan het ontwerp, de bouw en de inrichting van de parkings moeten voldoen om:
a) het ontstaan, de ontwikkeling en de voortplanting van brand te voorkomen;
b) de veiligheid van de aanwezigen te waarborgen;
c) preventief het ingrijpen van de brandweer te vergemakkelijken.
3.2 Toepassingsgebied
De bepalingen van dit hoofdstuk zijn van toepassing op de parkings bedoeld in het punt 5.2.4 van de bijlagen 2/1, 3/1 et 4/1 van dit besluit.
3.3 Brandbeveiliging
Het ontwerp, de uitvoering, het gebruik en het nazicht van de brandbeveiligingsinstallaties voldoen aan de regels van goed vakmanschap en aan de geldende normen terzake.
De actieve brandbeveiligingsinstallaties zijn daarbij zo uitgevoerd dat de verschillende componenten onderling compatibel zijn. Zij werken in synergie zodat de werking of het defect van een component, de werking van de andere installaties en componenten niet in het gedrang brengt.
De actieve brandbeveiligingsinstallaties worden op regelmatige tijdstippen nagekeken en onderhouden door een ter zake bevoegd organisme of persoon.
De specifieke voorschriften betreffende de elektrische leidingen voor bediening en voeding van de actieve brandbeveiligingsinstallaties blijven van toepassing.
3.3.1 Beveiligingstype
Er worden verschillende beveiligingstypes geïdentificeerd op basis van het toegepaste brandbeveiligingsconcept:
- RWA & Sprinkler
```

### fire-safety-royal-decree-1994 p-926f7104e483401b3cace260 (context by lk-98bdb417-219e-4e16-a98c-53cfbd27000c, lk-98bdb417-219e-4e16-a98c-53cfbd27000d, lk-98bdb417-219e-4e16-a98c-53cfbd27000f, lk-98bdb417-219e-4e16-a98c-53cfbd270010, lk-98bdb417-219e-4e16-a98c-53cfbd270011, lk-9d842d55-f914-4555-907d-9084fca6c153, lk-a8662c98-97d2-48bc-8ab6-8a5e47b79bbd, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000a, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000b, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000c, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000d)

```text
Tekst
```

### fire-safety-royal-decree-1994 p-cf0feb19503e93013f112731 (cited by lk-98bdb417-219e-4e16-a98c-53cfbd27000c, lk-98bdb417-219e-4e16-a98c-53cfbd27000d, lk-98bdb417-219e-4e16-a98c-53cfbd27000f, lk-98bdb417-219e-4e16-a98c-53cfbd270010, lk-98bdb417-219e-4e16-a98c-53cfbd270011, lk-9d842d55-f914-4555-907d-9084fca6c153, lk-a8662c98-97d2-48bc-8ab6-8a5e47b79bbd, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000a, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000b, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000c, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000d)

```text
Artikel 1. <KB 2003-04-04/58, art. 1, 005; Inwerkingtreding : 04-04-2003> De technische specificaties die opgenomen zijn in de bijlagen van dit besluit zijn van toepassing op :
- de op te richten gebouwen;
- de uitbreidingen aan bestaande gebouwen maar beperkt tot het gedeelte van de uitbreiding.
De basisnormen zijn niet van toepassing op bestaande gebouwen.
Als " bestaande gebouwen " worden beschouwd :
- de hoge en middelhoge gebouwen waarvoor de bouwaanvraag werd ingediend vóór 26 mei 1995;
- de lage gebouwen waarvoor de bouwaanvraag werd ingediend vóór 1 januari 1998.
```

### fire-safety-royal-decree-1994 p-82402def7f88840bbc03af64 (cited by lk-98bdb417-219e-4e16-a98c-53cfbd27000c, lk-98bdb417-219e-4e16-a98c-53cfbd27000d, lk-98bdb417-219e-4e16-a98c-53cfbd27000f, lk-98bdb417-219e-4e16-a98c-53cfbd270010, lk-98bdb417-219e-4e16-a98c-53cfbd270011, lk-9d842d55-f914-4555-907d-9084fca6c153, lk-a8662c98-97d2-48bc-8ab6-8a5e47b79bbd, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000a, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000b, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000c, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000d)

```text
Art. 2.Deze technische specificaties zijn van toepassing op alle [1 ...]1 gebouwen zoals gedefinieerd in de bijlagen bij dit besluit ongeacht hun bestemming.
[1 Ongeacht of een technische specificatie een versoepeling of een verzwaring van de eis inzake brandveiligheid inhoudt, geldt dat een gebouw wordt verondersteld eveneens aan bepaalde technische specificaties te voldoen indien dit gebouw aan de overeenstemmende technische specificaties voldoet die van toepassing zijn op een willekeurig gebouw van dezelfde categorie waarvoor de aanvraag voor de bouw later werd ingediend.]1
----------
(1)<KB 2016-12-07/20, art. 2, 009; Inwerkingtreding : 01-04-2017>
```

### fire-safety-royal-decree-1994 p-2f34daf29b79eeea15044877 (context by lk-98bdb417-219e-4e16-a98c-53cfbd27000d, lk-98bdb417-219e-4e16-a98c-53cfbd27000f)

```text
- ofwel geschiedt de toegang tot elk lokaal door een zelfsluitende of bij brand zelfsluitende deur EI1 60.
Deze vereiste is niet van toepassing op de betaalposten, de bewakingslokalen, het sanitair en de kantoren die rechtstreeks dienen voor de uitbating van de parking.
3.5.2 Specifieke lokalen
De specifieke voorschriften betreffende de stookafdelingen, de transformatorlokalen en de lokalen voor vuilnisopslag blijven van toepassing (cf. respectievelijk de punten 5.1.2, 5.1.3 en 5.1.4 van de bijlagen 2/1, 3/1 en 4/1).
3.6 Uitrusting
3.6.1 Autoliften
De specifieke voorschriften betreffende de liften blijven van toepassing (cf. punten 6.1 van de bijlagen 2/1, 3/1 en 4/1), met toepassing van de volgende afwijkingsbepalingen:
- het punt 6.1.4.1 van de bijlagen 2/1, 3/1 en 4/1 is niet van toepassing;
- bij branddetectie worden de kooien van de autoliften naar het aangeduide bordes gebracht zodat de passagiers kunnen uitstappen, vervolgens worden ze uit normale dienst gehaald, behalve bij storing van de stroomvoorziening;
- bij storing van de stroomvoorziening worden de kooien van de liften naar het eerste bordes gebracht dat technisch mogelijk is, zodat de passagiers kunnen uitstappen, vervolgens worden ze uit normale dienst gehaald. Hiertoe beschikt elke autolift over een autonome stroombron met een toereikende capaciteit en vermogen.
3.6.2 Parkeerbox
De parkeerboxen maken deel uit van de parkeerzones en hun hoofdactiviteit moet het parkeren van voertuigen blijven.
De oppervlakte van een parkeerbox is beperkt tot maximaal twee parkeerplaatsen.
De wanden en deuren die de parkeerboxen scheiden van de parkeerzones voor voertuigen en de circulatiewegen, zijn niet onderworpen aan een vereiste inzake brandweerstand. De vereisten inzake reactie bij brand blijven van toepassing.
Elke parkeerbox moet uitgerust zijn met twee verluchtingsopeningen:
- één bovenaan, met een oppervlakte van minstens 500 cm2 en een hoogte van minstens 15 cm;
- de andere onderaan, met een oppervlakte van minstens 200 cm2.
Deze verluchtingsopeningen verbinden elke parkeerbox rechtstreeks met een circulatieweg van de parking.
Deze verluchtingsopeningen mogen met een traliewerk tegen inbraak voorzien zijn.
De wanden die de parkeerboxen van elkaar of van de parkeerzones voor voertuigen scheiden hebben geen openingen of verluchtingsopeningen.
```

### fire-safety-royal-decree-1994 p-cc0fa5eed8ce0646df3db43c (cited by lk-98bdb417-219e-4e16-a98c-53cfbd27000f, lk-98bdb417-219e-4e16-a98c-53cfbd270010)

```text
3.6.3 Gasleidingen
De aanwezigheid van gasleidingen in de parking is toegelaten op voorwaarde:
- dat deze gasleidingen uit staal zijn en gelast;
- dat de leidingonderdelen en de toestellen van deze gasleidingen van het type RHT zijn, zoals bepaald in de normen NBN D 51-003 en NBN D 51-004;
- dat deze gasleidingen beschermd zijn tegen eventuele schokken afkomstig van voertuigen;
- dat deze gasleidingen boven de circulatiewegen worden geplaatst.
Wanneer de positie van de binnenkomende of van de verticale aansluiting zich evenwel boven een parkeerplaats bevindt, dan is een verbindingsleiding naar de leidingen boven de circulatiewegen toegestaan;
- en dat een afsluitklep voor de gasvoorziening wordt voorzien aan de buitenzijde van het parkeercompartiment, die door de brandweer kan worden gebruikt.
3.7 Evacuatie
3.7.1 Aantal uitgangen
Elke parkeerbouwlaag beschikt over minstens twee uitgangen.
De uitgangen van een parking voldoen aan het eerste lid van punt 4.4.1.2 van de bijlagen 2/1, 3/1 en 4/1, met de volgende aanpassingen:
- de verbinding met een trappenhuis mag geschieden door bij brand zelfsluitende deuren;
- de verbinding met een evacuatieweg uit het parkeercompartiment moet geschieden door een verbinding conform het punt 5.2.2 van de bijlagen 2/1, 3/1 en 4/1.
De uitgangen bevinden zich in de tegenovergestelde zones van de parkeerbouwlagen en moeten toegankelijk blijven in geval van activering van eventuele rookschermen voor de RWA-installatie en van eventuele afsluitingen van de deelcompartimentering.
De te openen deuren tot de uitgangen mogen geen vergrendeling hebben die het openen in de vluchtrichting verhindert.
3.7.2 Af te leggen afstand
Geen enkel punt van de parking mag zich bevinden op een afstand van meer dan:
- 45 m van de toegang tot een evacuatieweg die naar een uitgang leidt, behalve voor de open parkeerbouwlagen;
- 60 m van de toegang tot een uitgang.
```

### fire-safety-royal-decree-1994 p-6b95eb3db7ca40a567fe7f07 (cited by lk-98bdb417-219e-4e16-a98c-53cfbd27000f, lk-98bdb417-219e-4e16-a98c-53cfbd270010, lk-98bdb417-219e-4e16-a98c-53cfbd270011)

```text
Deze afstanden worden gemeten rekening houdend met het sluiten van de eventuele afsluitingen van de deelcompartimentering.
3.7.3 Eén enkele uitgang
In afwijking van het punt 3.7.1 is één enkele uitgang per parkeerbouwlaag voldoende, op voorwaarde:
- dat de parking zich in de hoogte uitstrekt over maximum twee bouwlagen;
- dat geen enkele van deze beide bouwlagen zich ondergronds bevindt op een diepte groter dan 7 m of bovengronds hoger dan 7 m;
- dat geen enkel punt van de parking zich op een afstand verder dan 15m bevindt van de toegang tot de evacuatieweg die naar de uitgang leidt;
- en dat geen enkel punt van de parking zich op een afstand verder dan 30m van de toegang tot de uitgang bevindt.
3.7.4 Evacuatiewegen
De evacuatiewegen in een parking voldoen aan het punt 4.4 van de bijlagen 2/1, 3/1 en 4/1, met de volgende aanpassingen:
- de binnenwanden van de evacuatiewegen hebben EI 60 en de deuren die er toegang tot geven hebben EI1 30 en zijn zelfsluitend of zelfsluitend bij brand;
- de verbinding tussen de trappen moet niet verplicht worden verzekerd door evacuatiewegen of vluchtterrassen;
- voor de open parkeerbouwlagen kan de verbinding tussen de parking en een binnentrappenhuis dat enkel de parking bedient, verzekerd worden door een zelfsluitende of bij brand zelfsluitende deur EI1 30.
Op een evacuatieniveau, wanneer het traject van binnentrappenhuizen tot de openbare weg of tot een buitenruimte die het mogelijk maakt deze te bereiken, geschiedt via een parking, dan wordt die verbinding verzekerd door een evacuatieweg.
3.7.5 Breedte van de uitgangen en evacuatiewegen
De nuttige breedte van de evacuatiewegen, vluchtterrassen, uitgangen en hun toegangs-, uitgangs- of doorgangsdeuren bedraagt ten minste 0,80 m voor de evacuatiewegen, de uitgangen en de deuren en ten minste 0,60 m voor de vluchtterrassen.
3.7.6 Signalisatie en veiligheidsverlichting
De uitgangen, evacuatiewegen en brandbeveiligingsmiddelen worden aangeduid met goed waarneembare en herkenbare signalisatie die voldoet aan de bepalingen betreffende de veiligheids- en gezondheidssignalering op het werk. Zij zijn uitgerust met een veiligheidsverlichting. De specifieke voorschriften hiervoor blijven van toepassing (cf. punt 6.5.4 van de bijlagen 2/1, 3/1 en 4/1).
Het volgnummer van elke bouwlaag wordt duidelijk aangebracht op de overlopen en in de vluchtruimten bij trappenhuizen, liften en hellingen.
3.8 Interventie
3.8.1 Interventiewegen
```

### fire-safety-royal-decree-1994 p-b9dca0cac0892553208bed84 (cited by lk-98bdb417-219e-4e16-a98c-53cfbd27000f, lk-98bdb417-219e-4e16-a98c-53cfbd270010, lk-98bdb417-219e-4e16-a98c-53cfbd270011, lk-9d842d55-f914-4555-907d-9084fca6c153, lk-b0e631a5-f81c-44b0-b46b-a66395a71d09)

```text
De specifieke eisen betreffende de interventiewegen hangen af van het beveiligingstype van de parkeerbouwlaag.
3.8.1.1 Beveiligingstype "RWA"
De interventie van de brandweer moet kunnen gebeuren:
- ofwel via een helling zonder parkeerzones voor voertuigen;
- ofwel rechtstreeks vanaf de ingang van de parking bestemd voor de tussenkomst van de brandweer (cf. punt 7.2 van de bijlage 1).
Ter hoogte van het getroffen deelcompartiment moet de toegang tot dit deelcompartiment vanaf deze helling of de ingang van de parking bestemd voor de tussenkomst van de brandweer:
- ofwel rechtstreeks gebeuren;
- ofwel via ten hoogste één ander deelcompartiment.
3.8.1.2 Beveiligingstype "Sprinkler"
De interventie van de brandweer moet kunnen gebeuren:
- ofwel via een helling zonder parkeerzones voor voertuigen;
- ofwel via een uitgang van de parking (cf. punt 3.7.1);
- ofwel rechtstreeks vanaf de ingang van de parking bestemd voor de tussenkomst van de brandweer (cf. punt 7.2 van de bijlage 1).
Ter hoogte van het getroffen deelcompartiment moet de toegang tot dit deelcompartiment vanaf deze helling, de uitgang van de parking of de ingang van de parking bestemd voor de tussenkomst van de brandweer rechtstreeks zijn.
3.8.1.3 Beveiligingstype "Ventilatieopening"
De interventie van de brandweer moet kunnen gebeuren:
- ofwel via een helling zonder parkeerzones voor voertuigen;
- ofwel rechtstreeks vanaf de ingang van de parking bestemd voor de tussenkomst van de brandweer (cf. punt 7.2 van de bijlage 1).
Ter hoogte van het getroffen deelcompartiment moet de toegang tot dit deelcompartiment vanaf deze helling of de ingang van de parking bestemd voor de tussenkomst van de brandweer rechtstreeks zijn.
3.8.1.4 Beveiligingstype "RWA & Sprinkler" of "Open"
```

### fire-safety-royal-decree-1994 p-3263ada213a4e01118f846d1 (cited by lk-98bdb417-219e-4e16-a98c-53cfbd270011, lk-9d842d55-f914-4555-907d-9084fca6c153, lk-b0e631a5-f81c-44b0-b46b-a66395a71d09)

```text
De interventie van de brandweer moet kunnen gebeuren:
- ofwel via een helling zonder parkeerzones voor voertuigen;
- ofwel via een uitgang van de parking (cf. punt 3.7.1);
- ofwel rechtstreeks vanaf de ingang van de parking bestemd voor de tussenkomst van de brandweer (cf. punt 7.2 van de bijlage 1).
De deelcompartimentering is niet van toepassing op de parkings van het beveiligingstype "RWA & Sprinkler" of "Open" (cf. punt 3.3.5).
3.8.2 Centrale controle- en bedieningspost
Bij elke ingang van de parking bestemd voor de tussenkomst van de brandweer geeft een signalisatie die duidelijk zichtbaar en herkenbaar is voor de brandweer, aan of de parking beschikt over een centrale controle- en bedieningspost en de plaats ervan in het gebouw.
3.8.3 Plannen van de parking
Een exemplaar van de plannen van de parking (inplanting, plannen, doorsnedes, ...) is ter beschikking van de brandweer in de centrale controle- en bedieningspost, of als het niet over een dergelijke post beschikt, bij elke ingang van de parking bestemd voor de tussenkomst van de brandweer.
De beschermingsmiddelen, blusmiddelen en interventiewegen zijn aangegeven op die plannen.]4
[5 4 DE STOOKAFDELINGEN
4.1 Voorwerp
Dit hoofdstuk bepaalt de voorwaarden waaraan het ontwerp, de bouw en de inrichting van de stookafdelingen moeten voldoen om:
a) het ontstaan, de ontwikkeling en de voortplanting van brand te voorkomen;
b) de veiligheid van de aanwezigen te waarborgen;
c) preventief het ingrijpen van de brandweer te vergemakkelijken.
4.2 Toepassingsgebied
De bepalingen van dit hoofdstuk zijn van toepassing op de stookafdelingen bedoeld in het punt 5.1.2.2 van de bijlagen 2/1, 3/1 en 4/1 van dit besluit.
4.3 Algemeen
Verbrandingstoestellen mogen niet worden geïnstalleerd in trappenhuizen en evacuatiewegen.
```

### fire-safety-royal-decree-1994 p-2b875e301a928e0600cc0a97 (cited by lk-9d842d55-f914-4555-907d-9084fca6c153, lk-b0e631a5-f81c-44b0-b46b-a66395a71d09)

```text
4.4 Installaties voor opslag en drukreductie van vloeibaar petroleumgas
De installaties voor opslag en drukreductie van vloeibaar petroleumgas, gebruikt voor de verwarming van het gebouw en de productie van warm water, liggen buiten het gebouw.
Dit voorschrift is niet van toepassing op de individuele tweedetrapsdrukregelaar(s) onmiddellijk vóór het verbrandingstoestel van een installatie met dubbele ontspanning die voldoet aan de voorschriften van de norm NBN D 51-006.
4.5 Stooklokalen met verbrandingstoestellen met een gecumuleerd verbrandingsdebiet groter dan of gelijk aan 75 kW
4.5.1 Toegelaten uitrustingen
Alleen de volgende uitrustingen zijn toegelaten in de stooklokalen met verbrandingstoestellen met een gecumuleerd verbrandingsdebiet groter dan of gelijk aan 75 kW :
- toestellen die rechtstreeks betrokken zijn bij de werking van de verbrandingstoestellen, zoals laders, inrichtingen voor het behandelen van de as en individuele tweedetrapsdrukregelaars bedoeld in de uitzondering opgenomen in punt 4.4;
- elektrische toestellen bestemd voor de centrale verwarming of voor de productie van warm water, zoals elektrische warmtepompen, elektrische ketels en elektrische warmwatertoestellen;
- toestellen die deel uitmaken van de centrale verwarmingsinstallatie of van de installatie voor het aanmaken van warm water, zoals pomp, circulatiepompen, hydrofoorgroep, warmtewisselaar, warmwateraccumulator, toestel voor de brandstofbehandeling (voorverwarmer, filter, pomp, ... ), watermeter en elektriciteitsbord dat enkel de stookafdeling bedient;
- taakgerichte uitrustingen, zoals kunstlicht en gasmeter, en de veiligheidsuitrustingen, zoals de brandbestrijdingsmiddelen, die enkel de stookafdeling bedienen;
- ventilatie-uitrustingen die enkel de stookafdeling bedienen;
- uitrustingen voor de behandeling van water, zoals filter en waterverzachter.
4.5.2 Stooklokalen die gevoed worden met gasvormige brandstof
4.5.2.1 De energietoevoer (elektrisch en brandstof) van het stooklokaal is uitgerust met een automatische uitschakeling.
De automatische uitschakeling van de brandstoftoevoer wordt verzekerd door een magneetafsluiter die zich bevindt:
- hetzij in het stooklokaal waar de gastoevoerleiding binnenkomt;
- hetzij in open lucht.
4.5.2.2 Het stooklokaal is voorzien van twee verluchtingsopeningen, één bovenaan, de andere onderaan, elk met een doorsnede van minstens 4 dm2. Deze verluchtingsopeningen verbinden het stooklokaal met de open lucht, hetzij rechtstreeks, hetzij via een kanaalstelsel. Bovendien:
- als de brandstof lichter is dan lucht:
- bevindt de bovenrand van de bovenste verluchtingsopening zich op minder dan 30 cm van het hoogste punt van het stooklokaal;
```

### fire-safety-royal-decree-1994 p-78eef66e950c559626319777 (cited by lk-9d842d55-f914-4555-907d-9084fca6c153, lk-b0e631a5-f81c-44b0-b46b-a66395a71d09)

```text
- bevindt de onderrand van de onderste verluchtingsopening zich op minder dan 30 cm van het laagste punt van het stooklokaal;
- mag het kanaal of het kanaalstelsel van de bovenste verluchtingsopening die het stooklokaal met de buitenlucht verbindt, geen neerwaartse helling hebben.
- als de brandstof zwaarder is dan lucht:
- bevindt de bovenrand van de bovenste verluchtingsopening zich op minder dan 30 cm van het hoogste punt van het stooklokaal;
- bevindt de onderrand van de onderste verluchtingsopening zich gelijk met de vloer van het stooklokaal;
- mag het kanaal of het kanaalstelsel van de onderste verluchtingsopening die het stooklokaal met de buitenlucht verbindt, geen opwaartse helling hebben;
- mogen de vloeren van de lokalen die aan het stooklokaal grenzen en daarmee in verbinding staan, zich niet op een lager peil dan dat van de vloer van het stooklokaal bevinden.
De verluchtingsopeningen mogen uitgerust worden met gemotoriseerde verluchtingskleppen.
4.5.2.3 De automatische uitschakeling van de energietoevoer en de opening van de eventuele gemotoriseerde verluchtingskleppen wordt als volgt bevolen:
- automatisch bij de detectie van een gaslek in het stooklokaal ;
- automatisch bij de detectie van een brand in het stooklokaal;
- automatisch bij een defect aan de energiebron, de voeding of de bediening (toestel met positieve veiligheid).
4.5.2.4 Bovendien, moet het mogelijk zijn om de energietoevoer (elektrisch en brandstof) manueel uit te schakelen via een bediening gelegen buiten het stooklokaal.
De manuele uitschakeling van de brandstoftoevoer wordt verzekerd door een handmatig bediende sectioneerkraan voorzien in de gastoevoer naar de stookafdeling, zodat de gastoevoer van buiten de stookafdeling, op een bereikbare plaats buiten het gebouw of een ruimte binnen het gebouw waartoe men toegang heeft zonder sleutel, op een afstand van maximum 20 van de stookafdeling, zonder hulpmiddelen kan worden bediend in geval van nood.
De kraan van de gasmeter of tussengasmeter kan de functie van deze sectioneerkraan vervullen indien aan bovenstaande voorwaarden voldaan is.
4.6 Brandstofopslagruimtes
4.6.1 Toegelaten uitrustingen
Alleen de volgende uitrustingen zijn toegelaten in de brandstofopslagruimtes:
- uitrustingen voor de opslag of het vervoer van brandstoffen;
- taakgerichte uitrustingen, zoals kunstlicht en gasmeter, en de veiligheidsuitrustingen, zoals de brandbestrijdingsmiddelen, die enkel de stookafdeling bedienen;
```

### fire-safety-royal-decree-1994 p-c9132d78cf8069fe6fb3f442 (cited by lk-9d842d55-f914-4555-907d-9084fca6c153, lk-b0e631a5-f81c-44b0-b46b-a66395a71d09)

```text
- ventilatie-uitrustingen die enkel de stookafdeling bedienen.
4.6.2 Opslagruimtes voor vloeibare brandstof
Voor brandstofopslagruimtes gelden de voorschriften van titel 5 "Opslagplaatsen voor ontvlambare vloeistoffen" van boek III van de codex over het welzijn op het werk.
Deze voorschriften gelden ook voor brandstofopslagruimtes in gebouwen waar geen arbeidsplaatsen zijn, mits volgende wijzigingen:
- artikel III.5-8 en punt 2.1 van bijlage III.5-1, die verwijzen naar de voorschriften van artikel 52 van het Algemeen reglement op de arbeidsbescherming (ARAB), zijn niet van toepassing;
- de beheerder van het gebouw houdt de verslagen van de beproevingen en dichtheidsonderzoeken ter beschikking van de met het toezicht belaste ambtenaren.
4.6.3 Opslagruimtes voor vaste brandstof
4.6.3.1 Bescherming tegen vlamterugslag
Het transportsysteem tussen het stooklokaal en de brandstofopslagruimte is uitgerust met een geschikte uitrusting die de terugslag van vlammen vermijdt om de brandverspreiding te voorkomen.
4.6.3.2 Opslagruimte voor een grote hoeveelheid brandstof
In brandstofopslagruimtes waarvan de capaciteit zodanig is dat de totale brandlast van de brandstofopslagruimte groter is dan 187,5 GJ :
- moeten de toestellen minstens van categorie 3 zijn (toestellen die ontworpen zijn om een normaal beschermingsniveau te bieden in een omgeving die weinig waarschijnlijk explosief is en waar een dergelijk gevaar van korte duur is) overeenkomstig de ATEX-reglementering;
- moeten de elektrische toestellen minstens IP 54 zijn.
Bovendien, moeten deze brandstofopslagruimtes toegankelijk zijn om de brandweer in staat te stellen tussen te komen en de brandstof af te voeren nadat de brand is geblust.
4.6.3.3 Bijzondere bepalingen voor pelletsilo's
De pellets worden opgeslagen in silo's. In het gebouw moeten deze silo's opgesteld worden in een brandstofopslagruimte. De brandstofopslagruimte kan ook meteen als silo (silo op maat) worden gebruikt.
4.6.3.3.1 Laden van de silo's
Bij pneumatisch vullen mag er geen sprake zijn van overdruk of onderdruk in een silo. Het is noodzakelijk om de silo uit te rusten met minstens één aansluiting voor het inblazen van de pellets en één aansluiting voor het aanzuigen.
De transportleidingen en hun ophangingen moeten uit staal zijn en zijn verbonden met de hoofdaardingsklem door een hoofdequipotentiale geleider overeenkomstig het Algemeen reglement op de elektrische installaties (A.R.E.I.).
4.6.3.3.2 Bescherming tegen giftige gassen
```

### fire-safety-royal-decree-1994 p-8ae280be87ceb59a7c68ba7c (cited by lk-9d842d55-f914-4555-907d-9084fca6c153, lk-a8662c98-97d2-48bc-8ab6-8a5e47b79bbd, lk-b0e631a5-f81c-44b0-b46b-a66395a71d09)

```text
Door het ontgassen van pellets en storingen in het verbrandingstoestel kunnen giftige gassen, zoals koolstofmonoxide, in de silo vrijkomen. Eén van de volgende twee bepalingen is derhalve van toepassing:
- ofwel moet de silo luchtdicht zijn;
- ofwel moet de brandstofopslagruimte luchtdicht ten opzichte van de rest van het gebouw en naar buiten verlucht zijn, hetzij rechtstreeks, hetzij via een kanaalstelsel, om de opeenhoping van giftige gassen te voorkomen.
Bij de ingang van de brandstofopslagruimte wijst een specifieke signalisatie op de veiligheidsvoorschriften:
- de toegang tot de brandstofopslagruimte is voorbehouden voor bevoegde personen;
- alvorens de brandstofopslagruimte te betreden, moet deze zodanig worden verlucht zodat een gevaarlijke concentratie van giftige gassen wordt vermeden.
4.7 Leidingen en kanalen in de stooklokalen met verbrandingstoestellen met een gecumuleerd verbrandingsdebiet groter dan of gelijk aan 75 kW en brandstofopslagruimtes
Leidingen voor gas, fluïda, vaste stoffen, elektriciteit of elektromagnetische golven en ventilatie-, rook- en verbrandingsluchttoevoerkanalen zijn alleen toegelaten als zij slechts dienen voor de werking van de uitrustingen die in deze stookafdelingen geïnstalleerd zijn.
Water- en waterafvoerleidingen zijn toegelaten in deze stookafdelingen.
Elke andere leiding is verboden in deze stookafdelingen.
4.8 Rook- en verbrandingsluchttoevoerkanalen
De rookkanalen:
1. Hetzij dezelfde brandweerstand hebben als vereist is voor de technische kokers;
2. Hetzij worden ze in een eigen technische koker geplaatst;
3. Hetzij worden ze in een technische koker die gedeeld wordt met andere leidingen en kanalen, maar daarvan gescheiden is door een wand EI 30.
In de gevallen 2 en 3 mogen de verbrandingsluchttoevoerkanalen in dezelfde koker of deel van koker worden geplaatst als de rookkanalen.
Het ontwerp, de installatie en de uitvoering van de rook- en verbrandingsluchttoevoerkanalen voldoen aan de regels van goed vakmanschap en aan de geldende normen terzake.
De doorvoeringen van brandwerende wanden door rook- en verbrandingsluchttoevoerkanalen die ontworpen en uitgevoerd zijn volgens de regels van goed vakmanschap en aan de geldende normen terzake, worden verondersteld te voldoen aan de voorschriften van punt 3.1 van de bijlagen 2/1, 3/1 en 4/1.
4.9 Afwijkende bepalingen
Voor de gebouwen waarvoor de aanvraag voor de bouw werd ingediend vóór 1 juli 2022, gelden de volgende afwijkende bepalingen:
```

### fire-safety-royal-decree-1994 p-f9a8ad2f57d010c53215eb33 (context by lk-a8662c98-97d2-48bc-8ab6-8a5e47b79bbd)

```text
Voor de hoge gebouwen kunnen de wezenlijke onderdelen van de gevel klasse E vertonen indien alle wezenlijke onderdelen, met uitzondering van de buitenbekleding, volledig zijn beschermd ten opzichte van de brand (cf. punt (4) van de tabel V van de punt 6.1.1), en indien de gevel voldoet aan de volgende type-oplossing.
Ter hoogte van de vloer tussen de 1ste verdieping en de 2de verdieping moet er een brandwerend scherm worden geplaatst. Indien de verticale afstand tussen dit brandwerend scherm en het maaiveld groter is dan 8 m, moeten er om de 8 m één of meerdere brandwerende schermen worden toegevoegd. (plaat 5.3)
Na het vorige brandwerende scherm, moet een brandwerend scherm om de 2 bouwlagen worden geplaatst.
(Beeld niet opgenomen om technische redenen, zie B.St. van 23-06-2022, p. 52254)
Een brandwerend scherm is een voorziening die het isolatiemateriaal en de eventuele luchtspouw onderbreekt, om het risico op verspreiding van de brand binnen de gevel te beperken.
De hieronder beschreven type-oplossing maakt het mogelijk om aan deze vereiste te voldoen:
- Een onderbreking over de volledige breedte van de gevel door een horizontale strook uit steenwol.
De strook uit steenwol heeft ten minste de volgende kenmerken:
- Hoogte/Breedte: 20 cm
- Brandreactieklasse: A2-s3, d0
- Densiteit: 60 kg/m3
- Mechanisch bevestigd
Bovendien zijn verluchtingsopeningen toegestaan in de brandwerende schermen a rato van maximum 100 cm2 per lopende meter.
6.2 Grootschalige proef
Het punt 6.1 is niet van toepassing op een gevel die werd getest volgens één van de volgende testnormen en die voldeed aan de prestatiecriteria gedefinieerd in de volgende documenten:
Testnorm Document waarin de prestatiecriteria worden vermeld
H.G. M.G. L.G.
BS 8414-1 LPS 1581 BRE 135
BS 8414-2 LPS 1582 BRE 135
DIN 4102-20 / Document HR 1882 van de Hoge Raad voor beveiliging tegen brand en ontploffing
```

### fire-safety-royal-decree-1994 p-4a78e8f2a68352b36815597f (cited by lk-a8662c98-97d2-48bc-8ab6-8a5e47b79bbd)

```text
LEPIR 2 Arrêté français du 10 septembre 1970 relatif à la classification des façades vitrées par rapport au danger d'incendie
H.G. hoge gebouwen
M.G. middelhoge gebouwen
L.G. lage gebouwen
6.3 Gebouwen met verschillende delen van verschillende hoogten
Voor de gebouwen die verschillende delen van verschillende hoogten bevatten is een verticale opdeling in functie van de conventionele hoogte van elk deel van het gebouw toegestaan.
De voorschriften van punten 6.1 en 6.2 die van toepassing zijn, zijn dan de voorschriften die overeenstemmen met de conventionele hoogte van het beschouwde deel, maar enkel vanaf een horizontale afstand van 5 m van de gevel die het beschouwde deel domineert. (plaat 5.4)
(Beeld niet opgenomen om technische redenen, zie B.St. van 23-06-2022, p. 52255)
6.4 Afwijkende bepalingen
De punten 6.1 tot 6.3 zijn niet van toepassing op de gevels van een gebouw waarvoor de aanvraag voor de bouw werd ingediend vóór 1 juli 2022 als het voldoet aan de volgende voorwaarden.
De gevelbekledingen van de lage gebouwen vertonen klasse D-s3, d1.
De gevelbekledingen van de middelhoge en hoge gebouwen vertonen klasse B-s3, d1.
Een maximum van 5 % van de zichtbare oppervlakte van de gevels is niet onderworpen aan deze vereiste.]2
7. Verhoogde vloeren
In de evacuatiewegen vertonen de blootgestelde oppervlakken onder de verhoogde vloeren klasse B-s1, d2.
In de lokalen die geen evacuatieweg zijn, vertonen de blootgestelde oppervlakken onder de verhoogde vloeren klasse C-s1, d2.
De in de twee eerste alinea's vermelde vereisten zijn niet van toepassing op de elektrische- en datakabels.
8. Daken
8.1. Daken van het gebouw
De producten voor de dakbekleding vertonen de kenmerken van de klasse BROOF (t1) of zijn dakbedekkingen bedoeld in punt 3bis3 van bijlage 1. [3 Deze vereiste is niet van toepassing op groendaken die beantwoorden aan de bepalingen van punt 5 van bijlage 7.]3
```

### fire-safety-royal-decree-1994 p-f0982cac7c39b2b9cf0c5204 (context by lk-a8662c98-97d2-48bc-8ab6-8a5e47b79bbd, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000a, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000b, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000c, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000d)

```text
8.2 Daken van bijgebouwen.
Indien de beglaasde gevels van een gebouw uitsteken boven bouwwerken, al dan niet met inbegrip van uitspringende daken, luifels, uitkragende delen of andere dergelijke toevoegingen, dan vertonen de eindlaagmaterialen van de dakbedekking van deze bouwwerken de reactie bij brand die bepaald is in punt 8.1 over een afstand, te tellen vanaf de voet van de gevels :
- voor de HG van ten minste 8 m;
- voor de MG en de LG van ten minste 6 m.
8.3 Balkons, galerijen, terrassen
De bekleding van de balkons, galerijen en terrassen vertoont de reactie bij brand die bepaald is in punt 8.1.
[4 Een houten terras op een plat dak wordt verondersteld aan de voorschriften vermeld onder de punt 8.1 te voldoen, met andere woorden aan de klasse BROOF (t1), op voorwaarde dat er aan de volgende voorwaarden voldaan wordt:
- houten terrasplanken: minimale densiteit van 750 kg/m3, dikte van 21 tot 40 mm, minimale breedte van 120 mm, mechanische bevestiging op een houten draagstructuur, evenwijdig met of loodrecht op de dakhelling
- breedte van de voegen tussen de planken: 4 tot 6 mm
- houten draagstructuur: houten onderliggers (minimale densiteit van 750 kg/m3, sectie van 60 x 40 mm), rechtstreeks op het dak geplaatst of met tussenplaatsing van polypropyleen terrasdragers (max. 6 per m2)
- daken onder het houten terras: alle platte daken (helling van 0 tot 20° ) die tot de klasse BROOF (t1) behoren.]4
8.4 [5 ...]5
9. De onderstaande tabel V geeft de klassen weer volgens het in bijlage 5 beschreven classificatiesysteem, die aanvaard kunnen worden voor alle bouwproducten met uitzondering van de vloerbekledingen, ten opzichte van de vereisten van de tabellen I, II, III en IV van de bijlage bij dit besluit. De producten worden beproefd in hun uiteindelijke toepassingsvoorwaarden.
TABEL V
(Tabel niet opgenomen om technische redenen, zie B.St. van 21-09-2012, p. 58557)
10. De onderstaande tabel VI geeft de klassen weer volgens het in bijlage 5 beschreven classificatiesysteem die aanvaard kunnen worden voor de vloerbekledingen, ten opzichte van de voorschriften van de tabellen I, II, III en IV van de bijlage bij dit besluit.
De producten worden beproefd in hun uiteindelijke toepassingsvoorwaarden.
TABEL VI
(Tabel niet opgenomen om technische redenen, zie B.St. van 21-09-2012, p. 58558)
----------
```

### fire-safety-royal-decree-1994 p-ba7d4ae9cd7edc03748bf8ee (context by lk-a8662c98-97d2-48bc-8ab6-8a5e47b79bbd)

```text
2. een industriegebouw of compartiment dat in klasse B is ingedeeld en waarvan de totale vloeroppervlakte kleiner is dan of gelijk is aan 500 m2;
3. compartimenten voorzien van een [7 automatische watermist-, schuim- of gasblusinstallatie]7 of een ESFR-sprinklerinstallatie.
5.3.1 Uitvoering van de RWA-installatie
De RWA-installatie voldoet aan de voorwaarden vastgelegd in de norm NBN S 21-208-1, behoudens punten 18 en 19 van deze norm.
Voor compartimenten waarvan de [8 totale]8 vloeroppervlakte kleiner is dan of gelijk is aan 2 000 m2 wordt evenwel de [8 geometrische]8 oppervlakte van de RWA-verluchters en de luchttoevoer berekend à rato van ten minste [8 3 %]8 van de [8 totale vloeroppervlakte]8, dit op voorwaarde dat de hoogte van de gestapelde goederen en de hoogte van de bovenkant van de luchttoevoeropeningen maximaal 70 % van de hoogte tot de RWA-verluchters bedragen.
5.3.2 Bediening van de RWA-installatie
De RWA-installatie wordt bediend door de automatische branddetectie-installatie, met uitzondering van die gevallen waarin het compartiment uitgerust is met een automatische blusinstallatie van het type sprinkler of ruimtebeveiliging. Ze moet eveneens handmatig kunnen worden bediend.
Indien een compartiment uitgerust is met een sprinklerinstallatie, wordt de RWA-installatie, in afwijking van NBN S 21-208-1, automatisch bediend door de alarmklep van de sprinklerinstallatie.
5.4 Automatische blusinstallatie
Wanneer een industriegebouw of een compartiment uitgerust is met een algemene automatische blusinstallatie, beantwoordt deze aan de volgende voorwaarden.
1° De automatische blusinstallatie voldoet aan de regels van goed vakmanschap.
2° De installatie wordt gecontroleerd bij de indienststelling en vervolgens jaarlijks. Voor sprinklerinstallaties gebeurt de controle zesmaandelijks. Die controle wordt uitgevoerd door een controle-instelling geaccrediteerd overeenkomstig de wet van 20 juli 1990 betreffende de accreditatie van instellingen voor de conformiteitsbeoordeling of volgens een gelijkwaardige [9 erkenningsprocedure]9 van een andere Lidstaat van de Europese Gemeenschap of van Turkije of uit een E.V.A.-land dat partij is bij de overeenkomst betreffende de Europese Economische Ruimte.
5.5 Doormelding van de brand
Elk begin van brand wordt aan de territoriaal bevoegde brandweer gemeld. Daartoe staan de signalen van de branddetectiecentrale en van automatische blusinstallaties doorlopend onder toezicht van een of meerdere bekwame personen en dit lokaal, op afstand of een combinatie van beide.
Bij de aankomst op de interventieplaats moet de brandweer in contact kunnen treden met een verantwoordelijke van het industriegebouw.
5.6 Centrale controle- en bedieningspost
Het toezicht op de werking en de bediening van de verschillende actieve brandbeveiligingsinstallaties van het gebouw gebeuren vanuit een centrale controle- en bedieningspost. De wanden die dit lokaal scheiden van de rest van het gebouw hebben minstens EI 60.
De ligging van het lokaal wordt bepaald in overleg met de territoriaal bevoegde brandweer, zodat de maximale loopafstand van buiten tot het lokaal 15 m bedraagt. Het lokaal is van buiten toegankelijk ofwel rechtstreeks ofwel via een gang met wanden die minstens EI 60 hebben en deuren die minstens EI1 30 hebben.
Het lokaal is uitgerust met veiligheidsverlichting.
6. AFSTAND TUSSEN GEBOUWEN
```

### fire-safety-royal-decree-1994 p-319a66ef291578190b0e6c61 (cited by lk-a8662c98-97d2-48bc-8ab6-8a5e47b79bbd, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000a, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000b)

```text
6.1 Algemeenheden
Om te vermijden dat een brand tussen twee tegenoverstaande gebouwen kan overslaan, mag de straling van een brand op de tegenoverstaande gebouwen niet meer dan 15 kW/m2 bedragen.
Een industriegebouw wordt verondersteld hieraan te voldoen als de afstand ten opzichte van tegenoverstaande gebouwen - in functie van de brandweerstand van de gevel en van de openingen in de gevel - groter is dan of gelijk aan de afstand zoals bepaald in tabel 4.
(Beeld niet opgenomen om technische redenen, zie B.St. van 15-07-2009, p. 49395)
Als de tegenoverstaande gebouwen op hetzelfde perceel zijn gelegen, wordt de afstand bepaald in functie van de gevel met de hoogste brandwerendheid.
Als de tegenoverstaande gebouwen op hetzelfde perceel zijn gelegen, volstaat voor beide gevels E60 als de tussenafstand tussen beide gevels groter is dan of gelijk is aan de hoogte van de hoogste gevel.
6.2 Spiegelsymmetrie ten opzichte van de perceelsgrens
Bij de bepaling van de tussenafstand ten opzichte van gebouwen op naburige percelen dient de afstand tot aan de perceelsgrens groter of gelijk te zijn aan de helft van de minimale tussenafstand.
6.3 Brandbare gestapelde goederen
Opslag van brandbare goederen is enkel toegelaten indien deze goederen op een afstand van tegenoverstaande gebouwen liggen die minstens gelijk is aan de afstand zoals respectievelijk bepaald in punt 6.1 resp. punt 6.2.
6.4 Gebouwen uitgerust met een automatische blusinstallatie
De minimale tussenafstand bepaald in tabel 4 wordt voor de gevels van gebouwen uitgerust met een sprinklerinstallatie gehalveerd.
Indien gebouwen bovendien op hetzelfde perceel gelegen zijn en beide gebouwen uitgerust zijn met een automatische blusinstallatie, is er geen minimale tussenafstand vereist.
6.5 Gemeenschappelijke wanden
De gemeenschappelijke wanden van belendende gebouwen moeten voldoen aan de voorschriften van compartimentwanden, zoals bepaald in 3.4.
6.6 Brandgedrag van daken
De dakbedekking van het industriegebouw behoort tot klasse BROOF (t1).
[10 Deze vereiste is niet van toepassing op groendaken die beantwoorden aan de bepalingen van punt 5 van bijlage 7.]10
7. EVACUATIE
7.1 Aantal uitgangen
```

### fire-safety-royal-decree-1994 p-fa76fb3c5407806ed6242a6d (cited by lk-a8662c98-97d2-48bc-8ab6-8a5e47b79bbd, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000a, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000b, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000c, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000d)

```text
7.1.1 Algemene regel
De gebruikers beschikken over ten minste twee uitgangen die toegang geven tot een veilige plaats. Het eerste gedeelte van de af te leggen weg naar deze uitgangen mag gemeenschappelijk zijn.
De uitgangen zijn gelegen in tegenovergestelde zones.
7.1.2 Slechts één uitgang
Eén uitgang is slechts noodzakelijk :
- voor de lokalen, compartimenten of bouwlagen waar tijdens de normale bedrijfsactiviteiten sporadisch een beperkt aantal personen aanwezig zijn voor onderhoud en controle van de installaties;
- wanneer voor lokalen, compartimenten of bouwlagen met minder dan 50 gebruikers, de af te leggen weg om een veilige plaats te bereiken kleiner is dan deze die gemeenschappelijk mag zijn zoals bepaald in punt 7.2.
7.1.3 Meer dan twee uitgangen
Als de ruimte van het lokaal, compartiment of bouwlaag voorzien is op een mogelijke aanwezigheid van meer dan 500 personen, dan zijn er meer dan twee uitgangen noodzakelijk. Het aantal uitgangen wordt bepaald zoals aangegeven in Tabel 5.
(Beeld niet opgenomen om technische redenen, zie B.St. van 15-07-2009, p. 49396)
7.2 Af te leggen weg tot een uitgang
[2 7.2.1]2 De af te leggen weg tot een uitgang wordt beperkt tot de afstand vermeld in Tabel 6.
(Beeld niet opgenomen om technische redenen, zie B.St. van 15-07-2009, p. 49396)
De wegen naar die uitgangen worden vrij gehouden. Ze zijn zodanig ingeplant dat de aanwezige personen ongehinderd een veilige plaats kunnen bereiken.
Elke uitgang of ontruimingsweg kan in geval van brand onmiddellijk gebruikt worden om het gebouw te verlaten of een veilige plaats te bereiken.
[2 7.2.2 In de lokalen en delen van gebouwen bedoeld in punt 3 van het punt 1.2.1 is de afstand die in geval van evacuatie dient afgelegd te worden niet hoger dan :
- 30 m tot aan een uitgang naar een veilige plaats;
- 45 m tot aan een uitgang naar een veilige plaats wanneer de toegang naar die uitgang via een evacuatieweg of een trappenhuis geschiedt en op voorwaarde dat er niet meer dan 30 m hoeft afgelegd te worden tot aan die evacuatieweg of dat trappenhuis.
Bovendien hebben de wanden van die evacuatieweg en van het trappenhuis een brandweerstand EI 60 en zijn ze uitgerust met brandwerende deuren EI1 30.]2
7.3 Breedte van de uitgangen en ontruimingswegen
```

### fire-safety-royal-decree-1994 p-27d6753db17f3229c5b9ca96 (cited by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000a, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000b, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000c, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000d)

```text
De nuttige breedte van de deuren en ontruimingswegen die uitgeven naar buiten of naar een veilige plaats is minstens gelijk aan 0,8 m. Ze is groter of gelijk aan de vereiste nuttige breedte br berekend volgens bijlage 1, rekening houdende met het maximaal aantal personen die zich in normale omstandigheden in het compartiment bevinden.
Enkel deuren die in de vluchtzin opendraaien komen in aanmerking voor de bepaling van de nuttige breedte.
7.4 Veiligheidssignalering en -verlichting
De uitgangen, ontruimingswegen en brandbeveiligingsmiddelen worden aangeduid met goed waarneembare en herkenbare signalisatie die voldoet aan de bepalingen betreffende de veiligheids- en gezondheidssignalering op het werk. Ze worden uitgerust met een veiligheidsverlichting.
Het volgnummer van elke bouwlaag is duidelijk aangebracht op de overlopen en in ontruimingswegen ter hoogte van trappen en liften.
7.5 Alarm en melding
Alle gebruikers worden tijdig op de hoogte gebracht dat er brand is en dat er mogelijkerwijs tot ontruiming van het gebouw overgegaan moet worden.
De industriegebouwen met een oppervlakte groter dan of gelijk aan 500 m2 dienen daartoe uitgerust te zijn met een gepaste alarminstallatie.
In geval van brand, kunnen de gebruikers de brandweer tijdig verwittigen en kan de brandweer in contact treden met een verantwoordelijke van het industriegebouw.
8 VEILIGHEID VAN DE HULPPLOEGEN
8.1 Bereikbaarheid en toegankelijkheid
8.1.1 Algemeenheden
In de nabijheid van het industriegebouw zijn één of meerdere veilige en doelmatige opstelplaatsen ingericht die te allen tijde gemakkelijk bereikbaar zijn voor de voertuigen van de brandweer.
Het aantal en de ligging van de opstelplaatsen zijn, in akkoord met de bevoegde brandweer, zo bepaald dat :
1° de afstand van de brandweertoegang van het gebouw tot een opstelplaats beperkt is;
2° ten minste de helft van de buitenwanden van gebouwen met een [11 grondoppervlakte]11 groter dan of gelijk aan 2 500 m2 bereikbaar is;
3° alle buitenwanden van gebouwen met een [11 grondoppervlakte]11 groter dan of gelijk aan 5 000 m2 bereikbaar zijn en de toegangswegen daartoe niet doodlopend zijn;
4° het opgestelde voertuig geen schade kan oplopen door de brand.
8.1.2 Verbeterde bereikbaarheid
De toelaatbare oppervlakte van de compartimenten van de industriegebouwen kan voor bepaalde klassen (zie tabel 2) verhoogd worden indien deze compartimenten vlot bereikbaar zijn voor de brandbestrijding.
```

### fire-safety-royal-decree-1994 p-611a2d01d1699e8ef3873114 (context by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000a, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000b, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000c, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000d)

```text
Art. 3.De test- en klasseringsmethoden bedoeld in de bijlagen bij dit besluit zijn van toepassing zolang zij niet zijn vervangen door technische specificaties geconcretiseerd ter uitvoering [1 van de Verordening (EU) nr. 305/2011, van het Europees parlement en de Raad van 9 maart 2011 tot vaststelling van geharmoniseerde voorwaarden voor het verhandelen van bouwproducten en tot intrekking van Richtlijn 89/106/EEG van de Raad]1.
Wanneer, gedurende diezelfde periode, met de nodige dokumenten wordt bewezen dat een produkt voldoet aan de eisen van onderhavig besluit, overeenkomstig met gelijkwaardige test- en klasseringsmethodes in een andere Lid-Staat van de E.E.G., wordt dit produkt geacht te voldoen aan de technische specificaties vastgesteld in dit besluit.
----------
(1)<KB 2016-12-07/20, art. 3, 009; Inwerkingtreding : 01-04-2017>
```

### fire-safety-royal-decree-1994 p-0c0fb7880965a83132f48876 (cited by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000a, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000b, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000c, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000d)

```text
(1)<KB 2022-05-20/16, art. 24, 010; Inwerkingtreding : 01-07-2022>
(2)<KB 2022-05-20/16, art. 27, 010; Inwerkingtreding : 01-07-2022>
(3)<KB 2022-05-20/16, art. 28, 010; Inwerkingtreding : 01-07-2022>
(4)<KB 2022-05-20/16, art. 29, 010; Inwerkingtreding : 01-07-2022>
(5)<KB 2022-05-20/16, art. 30, 010; Inwerkingtreding : 01-07-2022>
Art. N6. BIJLAGE 6. - Industriegebouwen
<Ingevoegd bij KB 2009-03-01/42, art. 7, 007; Inwerkingtreding : 15-08-2009>
1. ALGEMEENHEDEN
1.1 Doelstelling
Deze bijlage bepaalt de eisen waaraan het ontwerp, de bouw en de inrichting van industriegebouwen moeten voldoen om :
a) het ontstaan, de ontwikkeling en de voortplanting van brand te voorkomen;
b) de veiligheid van de aanwezigen te waarborgen;
c) preventief het ingrijpen van de brandweer te vergemakkelijken.
1.2 [1 Toepassingsgebied
1.2.1 Deze bijlage is van toepassing op de volgende op te richten gebouwen en de volgende uitbreidingen van bestaande gebouwen, waarvoor de aanvraag voor de bouw wordt ingediend vanaf 15 augustus 2009 :
1. de industriegebouwen;
2. uitbreidingen die na realisatie een industriegebouw zijn;
3. de lokalen of delen van industriegebouwen waarin niet-industriële activiteiten plaatsvinden en waarvan de totale oppervlakte per compartiment kleiner is dan of gelijk aan 500 m, onder volgende voorwaarden :
- in het compartiment hoofdzakelijk industriële activiteiten plaats vinden; de totale oppervlakte van de lokalen voor industriële activiteit is groter dan de overblijvende oppervlakte van het compartiment;
- de niet-industriële activiteiten in deze lokalen de industriële activiteiten in hetzelfde gebouw ondersteunen;
```

### fire-safety-royal-decree-1994 p-fcc659e703cd72986f0939b7 (cited by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000a, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000b, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000c, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000d)

```text
- deze lokalen zich niet onder het evacuatieniveau bevinden;
- het compartiment waarin niet-industriële activiteiten plaats vinden, is niet bestemd voor nachtbezetting;
- het gebouw uitgerust is met een automatische branddetectie-installatie van het type [3 totale]3 bewaking en een alarminstallatie;
- de lokalen waarin niet-industriële activiteiten plaatsvinden, voldoen aan dezelfde voorschriften als diegene die voortvloeien uit de industriële activiteiten in hetzelfde compartiment, met uitzondering van in voorkomend geval de rook- en warmteafvoerinstallatie.
- de evacuatie van die lokalen met niet-industriële activiteiten gebeurt overeenkomstig punt 7.2.2.
1.2.2 Uitgesloten van het toepassingsgebied van deze bijlage zijn echter :
1. de industriegebouwen met slechts één bouwlaag, waarvan de totale oppervlakte kleiner dan of gelijk aan 100 m is;
2. de industriële installaties en industriële activiteiten die niet in gebouwen gelegen zijn;
3. de delen van industriegebouwen, waarin geen industriële activiteiten plaats vinden en waarvan de totale oppervlakte van de bouwlagen per compartiment groter is dan 100 m, behalve de delen van industriegebouwen bedoeld in punt 3 van het voormelde punt 1.2.1;
4. de lokalen of delen van gebouwen bedoeld in punt 3 van het punt 0.2.1 van de bijlagen 2, 2/1, 3, 3/1, 4 en 4/1.]1
2. INDELING VAN DE INDUSTRIEGEBOUWEN
De industriegebouwen of delen daarvan kunnen in functie van de maatgevende brandbelasting qfi,d, ingedeeld worden in de volgende klassen :
Klasse Aqfi,d = 350 MJ/m2
Klasse B 350 MJ/m2 < qfi,d = 900 MJ/m2
Klasse C 900 MJ/m2 < qfi,d
Een industriegebouw of delen daarvan, opgericht voor een bepaalde maatgevende brandbelasting of klasse, mag enkel gebruikt worden voor activiteiten met dezelfde of een lagere maatgevende brandbelasting of voor activiteiten die leiden tot de indeling in dezelfde klasse of een klasse met een lagere maatgevende brandbelasting.
Als een industriegebouw uit meerdere compartimenten bestaat, kan voor ieder compartiment afzonderlijk de overeenstemmende maatgevende brandbelasting of klasse worden bepaald en blijven de bijhorende voorschriften beperkt tot het desbetreffende compartiment.
De bouwheer bepaalt de klasse en eventueel de maatgevende brandbelasting waarin het industriegebouw of delen ervan met betrekking tot de brandbelasting worden ingedeeld.
Bij ontstentenis hiervan, wordt automatisch verondersteld dat het gebouw niet uitsluitend voor opslag wordt gebruikt en tot klasse C behoort.
3. STRUCTURELE ELEMENTEN EN GROOTTE VAN HET COMPARTIMENT
```

### fire-safety-royal-decree-1994 p-41c512336d42681b83131b97 (context by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000a, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000b, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000c, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000d)

```text
3.1 Stabiliteit bij brand van de structurele elementen
Bij de bepaling van de stabiliteit bij brand van de structurele elementen houdt men rekening met de algemene stabiliteit van het gebouw en de invloed van de structurele elementen op elkaar. Daarbij houdt men rekening met de uitzettingen en vervormingen van de structurele elementen ten gevolge van de blootstelling aan de brand.
De minimale brandweerstand van de structurele elementen type I is :
1° voor een gebouw of deel ervan van klasse A : R 60;
2° voor een gebouw of deel ervan van klasse B of C : R 120.
De structurele elementen type II mogen bij een blootstelling aan de standaard temperatuur-tijdkromme, bepaald in NBN EN 1363-1, niet bezwijken binnen een tijdspanne gelijk aan de equivalente tijdsduur te,d, bepaald op basis van de norm NBN EN 1991-1-2:2003, waarbij deltaq1 bepaald is op basis van een aanvaardbare faalkans van instorting gelijk aan 10-3 per jaar.
De brandweerstand van tussenvloeren en hun draagstructuur is ten minste gelijk aan R 30.
3.2 Grootte van de compartimenten
De oppervlakte van een industriegebouw of van een compartiment daarvan wordt beperkt zodat de totale brandbelasting per compartiment kleiner is dan of gelijk aan 5700 GJ. Indien dit gebouw gesprinklerd is bedraagt deze 34 200 GJ.
De maximaal toelaatbare oppervlakte wordt bepaald door deling van bovenvermelde energiewaarden door de maatgevende brandbelasting.
Indien in het compartiment meerdere tussenvloeren zijn, wordt de maximaal toelaatbare oppervlakte van een compartiment verminderd door vermenigvuldiging met de waarden uit tabel 1a.
(Beeld niet opgenomen om technische redenen, zie B.St. van 15-07-2009, p. 49391)
Tabel 1a - Reductiefactoren voor de toelaatbare oppervlakte van een compartiment in functie van het aantal tussenvloeren in het compartiment
Indien het gebouw of bouwdeel uit meerdere boven elkaar gelegen compartimenten bestaat, wordt de maximaal toelaatbare oppervlakte van een compartiment verminderd door vermenigvuldiging met de waarden uit tabel 1b.
(Beeld niet opgenomen om technische redenen, zie B.St. van 15-07-2009, p. 49392)
Tabel 1b - Reductiefactoren voor de toelaatbare oppervlakte van een compartiment
3.3 Typeoplossingen
Een industriegebouw met slechts één bouwlaag, of de compartimenten van dat gebouw, wordt (worden) verondersteld aan de voorschriften vermeld onder de punten 3.1 en 3.2 te voldoen als de oppervlakte ervan kleiner is dan of gelijk aan de maximaal toelaatbare oppervlakte zoals bepaald in tabel 2. Deze oppervlakte is functie van de klasse, de brandweerstand van de structurele elementen en het al dan niet aanwezig zijn van een sprinklerinstallatie.
De brandweerstand van de structurele elementen is deze van het structureel element met de laagste brandweerstand.
(Beeld niet opgenomen om technische redenen, zie B.St. van 15-07-2009, p. 49392)
```

### fire-safety-royal-decree-1994 p-d49c680e04eff7146a085b71 (cited by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000a, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000b, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000c, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000d)

```text
De volgende voorwaarden worden nageleefd :
1° het terrein waarop het gebouw gelegen is, is bereikbaar langs twee onafhankelijke ingangen; deze ingangen zijn op het perceel met elkaar verbonden door een toegangsweg voor de brandweer;
2° minstens de helft van de wanden van het compartiment zijn buitenwanden die bereikbaar zijn voor de brandweer.
8.2 Blusmiddelen en bluswatervoorziening
8.2.1 Blusmiddelen
In het industriegebouw zijn voldoende aangepaste blusmiddelen aanwezig. De aard en de hoeveelheid worden in overleg met de territoriaal bevoegde brandweer bepaald door de exploitant in functie van de aard en de omvang van het brandrisico.
8.2.2 Bluswatervoorziening
In de onmiddellijke nabijheid van het industriegebouw beschikt de brandweer over een primaire bluswatervoorziening die snel door de brandweer kan gebruikt worden.
Deze primaire bluswatervoorziening kan, in overleg met de brandweer, aangevuld worden met een secundaire en eventueel tertiaire bluswatervoorziening.
8.3 Monodisciplinaire interventieplannen
Indien de territoriaal bevoegde brandweer daarom verzoekt, dient de exploitant van het industriegebouw de nodige informatie ter beschikking te stellen van de brandweer voor de opmaak van een interventieplan voor het industriegebouw.]1
----------
(1)<KB 2016-12-07/20, art. 91, 009; Inwerkingtreding : 01-04-2017>
(2)<KB 2016-12-07/20, art. 92, 009; Inwerkingtreding : 01-04-2017>
(3)<KB 2022-05-20/16, art. 31, 010; Inwerkingtreding : 01-07-2022>
(4)<KB 2022-05-20/16, art. 35, 010; Inwerkingtreding : 01-07-2022>
(5)<KB 2022-05-20/16, art. 36, 010; Inwerkingtreding : 01-07-2022>
(6)<KB 2022-05-20/16, art. 37, 010; Inwerkingtreding : 01-07-2022>
(7)<KB 2022-05-20/16, art. 38, 010; Inwerkingtreding : 01-07-2022>
(8)<KB 2022-05-20/16, art. 39, 010; Inwerkingtreding : 01-07-2022>
```

### fire-safety-royal-decree-1994 p-e99e147582f9239107ca3408 (context by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000a, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000b, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000c, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000d)

```text
(9)<KB 2022-05-20/16, art. 40, 010; Inwerkingtreding : 01-07-2022>
(10)<KB 2022-05-20/16, art. 42, 010; Inwerkingtreding : 01-07-2022>
(11)<KB 2022-05-20/16, art. 48, 010; Inwerkingtreding : 01-07-2022>
Art. N7. Bijlage 7. Gemeenschappelijke bepalingen.
<Ingevoegd bij KB 2012-07-12/38, art. 24, 008; Inwerkingtreding : 01-12-2012>
0 ALGEMEEN
0.1 Toepassingsgebied
Deze bijlage bevat voorschriften die van toepassing zijn op de lage, middelhoge en hoge gebouwen en op industriegebouwen.
0.2 Platen
Platen 7.1a en 7.1b - Doorvoeringen van bouwelementen
Plaat 7.2 - Doorvoeringen van bouwelementen
Plaat 7.3 - Doorvoeringen van bouwelementen
Plaat 7.4 - Doorvoeringen van bouwelementen
[2 Plaat 7.5 - Relatieve positie van luchtinlaten en luchtuitlaten (principeschema's)
Plaat 7.6 - Groendaken]2
(Figuren niet opgenomen om technische redenen, zie B.St. van 21-09-2012, p. 58559)
1 DE DOORVOERINGEN VAN BOUWELEMENTEN
1.1 Toepassingsgebied
De bepalingen van het huidige hoofdstuk zijn van toepassing op de doorvoeringen doorheen bouwelementen van leidingen voor fluïda, vaste stoffen, elektriciteit of elektromagnetische golven, die de vereiste weerstand tegen brand van deze elementen niet nadelig mogen beïnvloeden.
Deze bepalingen zijn niet van toepassing op de luchtkanalen, verluchtingskokers, rookkanalen en brandwerende kleppen.
```

### wellbeing-at-work-code-2017 p-fe04fc1f0fa84e69984aecee (context by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000c)

```text
Art. III.5-67. De op 25 mei 1998 bestaande tanks die niet volledig voldoen aan alle bepalingen van de artikelen III.5-39 tot III.5-44 mogen slechts verder in gebruik gehouden worden, indien het gaat om vergunde tanks.
TITEL 6. - VEILIGHEIDS- EN GEZONDHEIDSSIGNALERING
```

### wellbeing-at-work-code-2017 p-0bdbe2186828903c869c44d3 (cited by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000c)

```text
Art. III.6-1. Deze titel is van toepassing op de veiligheids- en gezondheidssignalering op het werk.
Deze titel is niet van toepassing op:
1� de signalering voorgeschreven voor het op de markt brengen van gevaarlijke stoffen en mengsels, producten en uitrusting;
2� de signalering gebruikt voor het weg- en spoorwegverkeer, de binnen- en zeescheepvaart en het luchtverkeer.
```

### wellbeing-at-work-code-2017 p-bac494fe8d0e6b08f8928002 (context by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000c)

```text
Art. III.6-2. Voor de toepassing van deze titel wordt verstaan onder:
1� verbodssignaal: een signaal dat een handelswijze, waardoor gevaar zou kunnen worden gelopen of gevaar zou kunnen ontstaan, verbiedt;
2� waarschuwingssignaal: een signaal dat voor een risico of een gevaar waarschuwt;
3� gebodssignaal: een signaal dat een bepaalde handelswijze voorschrijft;
4� reddings- of hulpsignaal: een signaal dat aanwijzingen geeft met betrekking tot nooduitgangen of hulp- of reddingsmiddelen;
5� aanwijzingssignaal: een signaal dat andere aanwijzingen geeft dan die bedoeld onder 1� tot 4� ;
6� bord: een signaal dat door de combinatie van een geometrische vorm, kleuren en een symbool of een pictogram een bepaalde aanwijzing verstrekt en waarvan de zichtbaarheid van het bord wordt gegarandeerd door een voldoende sterke verlichting;
7� aanvullend bord: een bord dat samen met een onder 6� genoemd bord wordt gebruikt en dat aanvullende aanwijzingen verstrekt;
8� veiligheidskleur: een kleur waaraan een bepaalde betekenis is toegekend;
9� symbool of pictogram: een afbeelding die een situatie beschrijft of een bepaalde handelswijze voorschrijft en die wordt aangebracht op een bord of een verlicht oppervlak;
10� lichtsignaal: een signaal, uitgezonden door een inrichting bestaande uit doorzichtig of doorschijnend materiaal dat van binnen uit of van achteren wordt verlicht, zodat een lichtgevend oppervlak wordt waargenomen;
11� akoestisch signaal: een gecodeerd geluidssignaal, uitgezonden en verspreid door een daartoe ontworpen inrichting, zonder gebruikmaking van de menselijke stem of van spraaksynthese;
12� mondelinge mededeling: een overeengekomen mondelinge boodschap, met gebruikmaking van de menselijke stem of van spraaksynthese;
13� hand- of armsein: een beweging of stand van de armen of handen in gecodeerde vorm, bedoeld om aanwijzingen te geven aan personen die handelingen verrichten waarbij risico of gevaar voor werknemers bestaat;
14� etikettering: de etikettering zoals bedoeld in Verordening (EG) nr. 1272/2008 van het Europees Parlement en de Raad van 16 december 2008 betreffende de indeling, etikettering en verpakking van stoffen en mengsels, tot wijziging en intrekking van de Richtlijnen 67/548/EEG en 1999/45/EG, en tot wijziging van Verordening (EG) nr. 1907/2006.
```

### wellbeing-at-work-code-2017 p-f708e3f8567fb96ca0372518 (context by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000c)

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
Dossiernummer : 2017042827
Naar boven
Naar boven
```

### wellbeing-at-work-code-2017 p-bb19f0c489db9f3087b57d4d (cited by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000c)

```text
Titel
2017A10461
28 APRIL 2017. - Codex over het welzijn op het werk (2017)(NOTA : Raadpleging van vroegere versies vanaf 02-06-2017 en tekstbijwerking tot 03-06-2026)
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 2 juni 2017
Nummer: 2017A10461
bladzijde: 60905
Dossiernummer: 2017-04-28/27
Inwerkingtreding : 12 juni 2017
33 gearchiveerde versies
24 uitvoeringbesluiten
```

### wellbeing-at-work-code-2017 p-27b0bec4def42d8a7cd9b9e0 (context by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000c)

```text
Inhoudstafel
BOEK I. - ALGEMENE BEGINSELEN
TITEL 1. - INLEIDENDE BEPALINGEN
HOOFDSTUK I. - Oorsprong van de bepalingen
```

