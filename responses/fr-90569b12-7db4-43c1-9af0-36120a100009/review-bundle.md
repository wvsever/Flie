# Blind review bundle

Other reviewers' conclusions (`review`, `secondOpinions`) are removed. Do not open `docs/legal-knowledge/review/results/` or `docs/legal-knowledge/research-results/` for these IDs before your own assessment is written.

## Checks run by the orchestrator

The orchestrator ran these corpus checks at the base commit. Copy the entries unchanged into the result's `checks` array and do not run the two checks yourself.

```json
[
 {
  "command": "python3 scripts/legal-review.py check --blind",
  "result": "PASS",
  "kind": "EVIDENCE",
  "seconds": 9.0,
  "detail": "run by the remote factory executor at c0aafd325381fbe2354763ffcefb1dba9150d8d4"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 2.8,
  "detail": "run by the remote factory executor at c0aafd325381fbe2354763ffcefb1dba9150d8d4"
 }
]
```

## lk-b10e7fb2-7644-4a4b-8d35-775428940dcc

- inputSha256: `bc320a5fe430621659183aeffaad19d3962de9d15bc37a038ebfc729b1064629`
- dependencyDigests: `{}`
- passages: p-8ae280be87ceb59a7c68ba7c (context), p-097bcd5d7ec882c4a7d2202b (cited), p-3ef6aee48e5bf3bcc7717fc2 (cited), p-91b384087c9ead6fedf813f5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b10e7fb2-7644-4a4b-8d35-775428940dcc","kind":"threshold","title":"Green roof fire compartment length","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-097bcd5d7ec882c4a7d2202b","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de groendaken bedoeld in het punt 8.1 van de bijlage 5/1 en het punt 6.6 van de bijlage 6 van dit besluit."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-097bcd5d7ec882c4a7d2202b","quote":"De groendaken worden opgedeeld in compartimenten met een maximale lengte van 40 m."},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"Aan weerskanten van de grens van het compartiment is de hoogte van de omliggende vegetatie lager dan of gelijk aan de grens van de omliggende vegetatie die berekend werd ten opzichte van de grens van het compartiment (zie bijlage 1 \"Terminologie\")."},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"Indien er een wand E 30 is op de grens van het compartiment, dan is he gelijk aan de hoogte ervan."}],"actor":{"text":"Covered green roof design and installation; duty-holder not stated.","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Divide the green roof into compartments and limit vegetation height on both sides of each compartment boundary by the calculated surrounding vegetation limit.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Green roofs referred to in annex 5/1 point 8.1 and annex 6 point 6.6.","evidenceIds":["e1","e2","e3","e4"]}],"quantities":[{"text":"Maximum compartment length 40 m.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Point 5.4; verify annex 1 terminology and E 30 wall treatment of he. The archived illustration is not present; retrieve original diagram before geometric computation.","Archived text only. Verify authentic publication, applicable version, building and permit classification, referenced standards and other derogations. Latin-1 accents may appear as replacement characters in the existing indexed text. Not an executable rule; empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-1ac95ab0-3718-4d58-bb38-5cc458277d23

- inputSha256: `e605f7bc534412c385475c578c42e2170d1dcef7a964597ddb13201190f5afc4`
- dependencyDigests: `{}`
- passages: p-8ae280be87ceb59a7c68ba7c (context), p-097bcd5d7ec882c4a7d2202b (cited), p-3ef6aee48e5bf3bcc7717fc2 (cited), p-91b384087c9ead6fedf813f5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-1ac95ab0-3718-4d58-bb38-5cc458277d23","kind":"obligation","title":"Green roof noncombustible vegetation-free strip","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-097bcd5d7ec882c4a7d2202b","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de groendaken bedoeld in het punt 8.1 van de bijlage 5/1 en het punt 6.6 van de bijlage 6 van dit besluit."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"Indien er een strook is langs de grens van het compartiment, de middenas of de opening waarin geen vegetatie mag zijn omdat de grens van de omliggende vegetatie er negatief of te klein is, dan moet deze strook gerealiseerd worden in materialen van minimum klasse A2FL-s2."}],"actor":{"text":"Covered green roof design and installation; duty-holder not stated.","evidenceIds":["e1","e2"]},"action":{"text":"Use material of at least class A2FL-s2 for a required vegetation-free strip along a compartment boundary, median axis or opening.","evidenceIds":["e1","e2"]},"conditions":[{"text":"A strip cannot contain vegetation because the computed surrounding vegetation limit is negative or too small.","evidenceIds":["e1","e2"]}],"quantities":[{"text":"Minimum material class A2FL-s2.","evidenceIds":["e1","e2"]}],"limitations":["Point 5.8; verify annex 1 calculation, points 5.4–5.7, classification and authentic missing illustration. No fixed strip width inferred.","Annex 5/1 point 8.1 and annex 6 point 6.6 lift their BROOF (t1) roof requirement for green roofs that meet annex 7 point 5; these rules are thus the conditions of that relief. The saved text does not say whether a green roof that does not meet point 5 may instead meet BROOF (t1).","Archived text only. Verify authentic publication, applicable version, building and permit classification, referenced standards and other derogations. Latin-1 accents may appear as replacement characters in the existing indexed text. Not an executable rule; empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-ace55480-b20f-4709-9634-dd265e061228

- inputSha256: `2be5d56fa0af32e54f44376ab1d72633a6440025ad8e85d814064feedec125b5`
- dependencyDigests: `{}`
- passages: p-8ae280be87ceb59a7c68ba7c (context), p-097bcd5d7ec882c4a7d2202b (cited), p-3ef6aee48e5bf3bcc7717fc2 (cited), p-91b384087c9ead6fedf813f5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ace55480-b20f-4709-9634-dd265e061228","kind":"obligation","title":"Green roof separation from adjacent buildings","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-097bcd5d7ec882c4a7d2202b","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de groendaken bedoeld in het punt 8.1 van de bijlage 5/1 en het punt 6.6 van de bijlage 6 van dit besluit."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"5.5 Scheiding tussen de groendaken en de aangrenzende gebouwen."},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"Aan weerskanten van de middenas is de hoogte van de omliggende vegetatie lager dan of gelijk aan de grens van de omliggende vegetatie die berekend werd ten opzichte van de middenas (zie bijlage 1 \"Terminologie\")."},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"Indien er een wand E 30 is op de middenas, dan is he gelijk aan de hoogte ervan."}],"actor":{"text":"Responsible green-roof designer or installer","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Limit surrounding vegetation height on both sides of centreline to calculated vegetation limit relative to centreline; if E 30 wall at centreline use wall height as he.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Green roofs in annex 5/1 point 8.1 and annex 6 point 6.6.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Point 5.5; verify annex 1 terminology, definition of centreline and original figures.","Archived wording only; verify authentic publication, applicable version, building and annex classification, project dates and cross-referenced standards. The index decodes Latin-1 HTML as UTF-8; replacement characters mirror indexed text, not original spelling. Independent review required; not an executable rule."]}
```

## lk-1bcf66ef-c71f-4fa9-8a18-e949c67e63a6

- inputSha256: `9cf20c58ae4c9745d07c0a952ef149e902e84ecf42b36575f811df831048252f`
- dependencyDigests: `{}`
- passages: p-8ae280be87ceb59a7c68ba7c (context), p-097bcd5d7ec882c4a7d2202b (cited), p-3ef6aee48e5bf3bcc7717fc2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-1bcf66ef-c71f-4fa9-8a18-e949c67e63a6","kind":"obligation","title":"Green roof substrate thickness and organic material limits","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-097bcd5d7ec882c4a7d2202b","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de groendaken bedoeld in het punt 8.1 van de bijlage 5/1 en het punt 6.6 van de bijlage 6 van dit besluit."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-097bcd5d7ec882c4a7d2202b","quote":"De substraatlaag is minimum 3 cm dik."},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-097bcd5d7ec882c4a7d2202b","quote":"Indien de substraatlaag een dikte heeft van minder dan of gelijk aan 10 cm, bevat het substraat maximum 20% organische stoffen (in massapercentage)."},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-097bcd5d7ec882c4a7d2202b","quote":"Indien de substraatlaag niet voldoet aan de in de eerste twee leden vermelde vereisten, kan deze substraatlaag toch toegepast worden mits de laag behoort tot klasse BROOF (t1) volgens een test conform de norm CEN/TS 1187 onder een hoek van 15� in droge toestand en zonder plantenbegroeiing."},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-097bcd5d7ec882c4a7d2202b","quote":"In industriegebouwen mag de dikte van de substraatlaag niet meer dan 10 cm bedragen."}],"actor":{"text":"Covered green roof design and installation; duty-holder not stated.","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"Provide substrate at least 3 cm thick; if thickness is at most 10 cm, organic material must be at most 20% by mass. Industrial buildings have a 10 cm maximum thickness.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Green roofs referred to in annex 5/1 point 8.1 and annex 6 point 6.6.","evidenceIds":["e1","e2","e3","e4","e5"]}],"exceptions":[{"text":"Substrate not meeting the first two requirements may be used if it meets BROOF (t1) after testing under CEN/TS 1187 at 15 degrees in dry state without vegetation. This does not waive the separate industrial maximum.","evidenceIds":["e1","e2","e3","e4","e5"]}],"quantities":[{"text":"Minimum 3 cm; for thickness <=10 cm, maximum 20% organic mass; industrial maximum thickness 10 cm.","evidenceIds":["e1","e2","e3","e4","e5"]}],"limitations":["Point 5.3; verify authentic test criteria and annex classification. The degree symbol is replaced in the existing index; verify original 15°.","Annex 5/1 point 8.1 and annex 6 point 6.6 lift their BROOF (t1) roof requirement for green roofs that meet annex 7 point 5; these rules are thus the conditions of that relief. The saved text does not say whether a green roof that does not meet point 5 may instead meet BROOF (t1).","Archived text only. Verify authentic publication, applicable version, building and permit classification, referenced standards and other derogations. Latin-1 accents may appear as replacement characters in the existing indexed text. Not an executable rule; empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-a8662c98-97d2-48bc-8ab6-8a5e47b79bbd

- inputSha256: `a384dfcdff706abb4d579d3dbd3b583e81937d5fda503d8dbaf461fa8676aa86`
- dependencyDigests: `{}`
- passages: p-8ae280be87ceb59a7c68ba7c (context), p-097bcd5d7ec882c4a7d2202b (cited), p-3ef6aee48e5bf3bcc7717fc2 (cited), p-91b384087c9ead6fedf813f5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a8662c98-97d2-48bc-8ab6-8a5e47b79bbd","kind":"obligation","title":"Green roof vegetation height at compartment boundaries","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-097bcd5d7ec882c4a7d2202b","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de groendaken bedoeld in het punt 8.1 van de bijlage 5/1 en het punt 6.6 van de bijlage 6 van dit besluit."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-097bcd5d7ec882c4a7d2202b","quote":"5.4 Compartimentering van de groendaken."},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-097bcd5d7ec882c4a7d2202b","quote":"De groendaken worden opgedeeld in compartimenten met een maximale lengte van 40 m."},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"Aan weerskanten van de grens van het compartiment is de hoogte van de omliggende vegetatie lager dan of gelijk aan de grens van de omliggende vegetatie die berekend werd ten opzichte van de grens van het compartiment (zie bijlage 1 \"Terminologie\")."},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"Indien er een wand E 30 is op de grens van het compartiment, dan is he gelijk aan de hoogte ervan."}],"actor":{"text":"Responsible green-roof designer or installer","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"Limit surrounding vegetation height on both sides of compartment boundary to calculated vegetation limit relative to that boundary; if an E 30 wall is present at boundary, use its height as he.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Green roofs in annex 5/1 point 8.1 and annex 6 point 6.6.","evidenceIds":["e1","e2","e3","e4","e5"]}],"limitations":["Point 5.4; calculation in annex 1 terminology must be consulted; not a numeric vegetation-height rule.","Archived wording only; verify authentic publication, applicable version, building and annex classification, project dates and cross-referenced standards. The index decodes Latin-1 HTML as UTF-8; replacement characters mirror indexed text, not original spelling. Independent review required; not an executable rule."]}
```

## lk-68f735df-6c8c-46c5-af3a-0411fcb4a771

- inputSha256: `ba377a47df342eed43ee1b76434e82545bd1bab431d47eb7079f6ac9323a093d`
- dependencyDigests: `{}`
- passages: p-8ae280be87ceb59a7c68ba7c (context), p-097bcd5d7ec882c4a7d2202b (cited), p-3ef6aee48e5bf3bcc7717fc2 (cited), p-91b384087c9ead6fedf813f5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-68f735df-6c8c-46c5-af3a-0411fcb4a771","kind":"obligation","title":"Green roof vegetation limits around facing facade openings","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-097bcd5d7ec882c4a7d2202b","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de groendaken bedoeld in het punt 8.1 van de bijlage 5/1 en het punt 6.6 van de bijlage 6 van dit besluit."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"5.7 Vensters, ventilators, rookafvoerbuizen of openingen die ingebouwd zijn in de gevels die uitgeven op de groendaken."},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"De hoogte van de omliggende vegetatie is lager dan of gelijk aan de grens van de omliggende vegetatie die berekend werd ten opzichte van de opening in de gevel (zie bijlage 1 \"Terminologie\"), zowel loodrecht als parallel met de gevel."},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"Indien de opening een steunmuur E 30 heeft, dan is he gelijk aan de hoogte ervan."}],"actor":{"text":"Responsible green-roof designer or installer","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Limit surrounding vegetation height to calculated limit relative to facade opening perpendicular and parallel to facade; if opening has E 30 supporting wall use its height as he.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Covered green roof with windows, fans, smoke exhaust pipes or openings in facade facing green roof.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Point 5.7; consult annex 1 terminology and original diagram.","Archived wording only; verify authentic publication, applicable version, building and annex classification, project dates and cross-referenced standards. The index decodes Latin-1 HTML as UTF-8; replacement characters mirror indexed text, not original spelling. Independent review required; not an executable rule."]}
```

## lk-52cd32c1-1b78-43c0-883a-25304730da88

- inputSha256: `389112f2c3d5807d9fab7705abf7add263e22c55265c7a7ba3829a4b7df0dc58`
- dependencyDigests: `{}`
- passages: p-8ae280be87ceb59a7c68ba7c (context), p-097bcd5d7ec882c4a7d2202b (cited), p-3ef6aee48e5bf3bcc7717fc2 (cited), p-91b384087c9ead6fedf813f5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-52cd32c1-1b78-43c0-883a-25304730da88","kind":"obligation","title":"Green roof vegetation limits around roof openings","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-097bcd5d7ec882c4a7d2202b","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de groendaken bedoeld in het punt 8.1 van de bijlage 5/1 en het punt 6.6 van de bijlage 6 van dit besluit."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"5.6 Lichtkoepels, ventilators, rookafvoerbuizen of openingen in de groendaken."},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"De hoogte van de omliggende vegetatie is lager dan of gelijk aan de grens van de omliggende vegetatie die berekend werd ten opzichte van de rand van de opening (zie bijlage 1 \"Terminologie\")."},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"Indien de opening verhoogd is door wanden E 30, dan is he gelijk aan hun hoogte."}],"actor":{"text":"Responsible green-roof designer or installer","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Limit surrounding vegetation height to calculated limit relative to edge of roof opening; where opening raised by E 30 walls use wall height as he.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Covered green roof with skylights, fans, smoke exhaust pipes or openings.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Point 5.6; consult annex 1 terminology and original diagram.","Annex 5/1 point 8.1 and annex 6 point 6.6 lift their BROOF (t1) roof requirement for green roofs that meet annex 7 point 5; these rules are thus the conditions of that relief. The saved text does not say whether a green roof that does not meet point 5 may instead meet BROOF (t1).","Archived wording only; verify authentic publication, applicable version, building and annex classification, project dates and cross-referenced standards. The index decodes Latin-1 HTML as UTF-8; replacement characters mirror indexed text, not original spelling. Independent review required; not an executable rule."]}
```

## lk-f9011f22-d116-4de8-b33a-c13dc73441bc

- inputSha256: `b64083a3c721d6bca5a6d918dd8af91cde9f34b3b7d5cb18daa8c719409d1d61`
- dependencyDigests: `{}`
- passages: p-fa76fb3c5407806ed6242a6d (context), p-27d6753db17f3229c5b9ca96 (cited), p-d49c680e04eff7146a085b71 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f9011f22-d116-4de8-b33a-c13dc73441bc","kind":"threshold","title":"Industrial building evacuation passage width","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-27d6753db17f3229c5b9ca96","quote":"De nuttige breedte van de deuren en ontruimingswegen die uitgeven naar buiten of naar een veilige plaats is minstens gelijk aan 0,8 m. Ze is groter of gelijk aan de vereiste nuttige breedte br berekend volgens bijlage 1, rekening houdende met het maximaal aantal personen die zich in normale omstandigheden in het compartiment bevinden."}],"actor":{"text":"Doors and evacuation routes leading outside or to a safe place","evidenceIds":["e1"]},"action":{"text":"Provide clear width of at least 0.8 m and no less than the required clear width calculated under Annex 1 for normal maximum compartment occupancy.","evidenceIds":["e1"]},"quantities":[{"text":"Minimum 0.8 m, and calculated required width if greater.","evidenceIds":["e1"]}],"limitations":["Archived Dutch consolidated Royal Decree. Confirm applicable annex, building classification, permit date, exclusions, design conditions and authority interpretation. Do not treat this proposition as a design certificate or a blanket requirement for all construction work.","Unreviewed research; no effective period established. Empty exception list is not proof of no exceptions."]}
```

## lk-56f2ac91-3e84-4b57-8da6-0e61c7f93b25

- inputSha256: `1404ae48cdd52927db73339d49c65fd848b258aac6c4f9987444ca57ef91e044`
- dependencyDigests: `{}`
- passages: p-27d6753db17f3229c5b9ca96 (context), p-d49c680e04eff7146a085b71 (cited), p-e99e147582f9239107ca3408 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-56f2ac91-3e84-4b57-8da6-0e61c7f93b25","kind":"obligation","title":"Industrial building extinguishing equipment","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-d49c680e04eff7146a085b71","quote":"In het industriegebouw zijn voldoende aangepaste blusmiddelen aanwezig."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-d49c680e04eff7146a085b71","quote":"De aard en de hoeveelheid worden in overleg met de territoriaal bevoegde brandweer bepaald door de exploitant in functie van de aard en de omvang van het brandrisico."}],"actor":{"text":"Industrial building operator","evidenceIds":["e1","e2"]},"action":{"text":"Provide sufficient adapted extinguishing equipment, with nature and amount determined with the competent fire brigade based on fire risk.","evidenceIds":["e1","e2"]},"limitations":["Archived consolidated decree. Verify applicable annex, building classification, permit date, exclusions, amendments and competent authority interpretation before project use. Not a certification or executable safety rule.","Unreviewed research; no effective period or final applicability decision asserted."]}
```

## lk-f2c8a9e3-7d54-4b16-b093-61e7c2d85f4a

- inputSha256: `683ef3c9aec2a95ba6675cd7053f463dcf9b6dfcb56efd9178cbe77a5c1b7dde`
- dependencyDigests: `{}`
- passages: p-27d6753db17f3229c5b9ca96 (context), p-d49c680e04eff7146a085b71 (cited), p-e99e147582f9239107ca3408 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f2c8a9e3-7d54-4b16-b093-61e7c2d85f4a","kind":"obligation","title":"Industrial building intervention plan information","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-d49c680e04eff7146a085b71","quote":"Indien de territoriaal bevoegde brandweer daarom verzoekt, dient de exploitant van het industriegebouw de nodige informatie ter beschikking te stellen van de brandweer voor de opmaak van een interventieplan voor het industriegebouw."}],"actor":{"text":"Operator of an industrial building","evidenceIds":["e1"]},"action":{"text":"Provide the fire brigade the information needed to prepare an intervention plan when requested.","evidenceIds":["e1"]},"conditions":[{"text":"Request from the territorially competent fire brigade.","evidenceIds":["e1"]}],"limitations":["Archived consolidated decree. Verify applicable annex, building classification, permit date, exclusions, amendments and competent authority interpretation before project use. Not a certification or executable safety rule.","Unreviewed research; no effective period or final applicability decision asserted."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### fire-safety-royal-decree-1994 p-8ae280be87ceb59a7c68ba7c (context by lk-b10e7fb2, lk-1ac95ab0, lk-ace55480, lk-1bcf66ef, lk-a8662c98, lk-68f735df, lk-52cd32c1)

```text
Door het ontgassen van pellets en storingen in het verbrandingstoestel kunnen giftige gassen, zoals koolstofmonoxide, in de silo vrijkomen. E�n van de volgende twee bepalingen is derhalve van toepassing:
- ofwel moet de silo luchtdicht zijn;
- ofwel moet de brandstofopslagruimte luchtdicht ten opzichte van de rest van het gebouw en naar buiten verlucht zijn, hetzij rechtstreeks, hetzij via een kanaalstelsel, om de opeenhoping van giftige gassen te voorkomen.
Bij de ingang van de brandstofopslagruimte wijst een specifieke signalisatie op de veiligheidsvoorschriften:
- de toegang tot de brandstofopslagruimte is voorbehouden voor bevoegde personen;
- alvorens de brandstofopslagruimte te betreden, moet deze zodanig worden verlucht zodat een gevaarlijke concentratie van giftige gassen wordt vermeden.
4.7 Leidingen en kanalen in de stooklokalen met verbrandingstoestellen met een gecumuleerd verbrandingsdebiet groter dan of gelijk aan 75 kW en brandstofopslagruimtes
Leidingen voor gas, flu�da, vaste stoffen, elektriciteit of elektromagnetische golven en ventilatie-, rook- en verbrandingsluchttoevoerkanalen zijn alleen toegelaten als zij slechts dienen voor de werking van de uitrustingen die in deze stookafdelingen ge�nstalleerd zijn.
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
Voor de gebouwen waarvoor de aanvraag voor de bouw werd ingediend v��r 1 juli 2022, gelden de volgende afwijkende bepalingen:
```

### fire-safety-royal-decree-1994 p-097bcd5d7ec882c4a7d2202b (cited by lk-b10e7fb2, lk-1ac95ab0, lk-ace55480, lk-1bcf66ef, lk-a8662c98, lk-68f735df, lk-52cd32c1)

```text
- Punt 4.3: Niet van toepassing op verbrandingstoestellen die v��r 1 juli 2022 zijn ge�nstalleerd;
- Punten 4.5.1 en 4.6.1: Niet van toepassing op uitrustingen die v��r 1 juli 2022 zijn ge�nstalleerd;
- Punten 4.5.2.1, 4.5.2.3 en 4.5.2.4: Enkel van toepassing op stooklokalen waarin ��n of meerdere verbrandingstoestellen ge�nstalleerd of gemoderniseerd werden vanaf 1 juli 2022;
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
Indien de substraatlaag niet voldoet aan de in de eerste twee leden vermelde vereisten, kan deze substraatlaag toch toegepast worden mits de laag behoort tot klasse BROOF (t1) volgens een test conform de norm CEN/TS 1187 onder een hoek van 15� in droge toestand en zonder plantenbegroeiing.
In industriegebouwen mag de dikte van de substraatlaag niet meer dan 10 cm bedragen.
5.4 Compartimentering van de groendaken.
De groendaken worden opgedeeld in compartimenten met een maximale lengte van 40 m.
```

### fire-safety-royal-decree-1994 p-3ef6aee48e5bf3bcc7717fc2 (cited by lk-b10e7fb2, lk-1ac95ab0, lk-ace55480, lk-1bcf66ef, lk-a8662c98, lk-68f735df, lk-52cd32c1)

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

### fire-safety-royal-decree-1994 p-91b384087c9ead6fedf813f5 (context by lk-b10e7fb2, lk-1ac95ab0, lk-ace55480, lk-a8662c98, lk-68f735df, lk-52cd32c1)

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

### fire-safety-royal-decree-1994 p-fa76fb3c5407806ed6242a6d (context by lk-f9011f22)

```text
7.1.1 Algemene regel
De gebruikers beschikken over ten minste twee uitgangen die toegang geven tot een veilige plaats. Het eerste gedeelte van de af te leggen weg naar deze uitgangen mag gemeenschappelijk zijn.
De uitgangen zijn gelegen in tegenovergestelde zones.
7.1.2 Slechts ��n uitgang
E�n uitgang is slechts noodzakelijk :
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

### fire-safety-royal-decree-1994 p-27d6753db17f3229c5b9ca96 (cited by lk-f9011f22, lk-56f2ac91, lk-f2c8a9e3)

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
In de nabijheid van het industriegebouw zijn ��n of meerdere veilige en doelmatige opstelplaatsen ingericht die te allen tijde gemakkelijk bereikbaar zijn voor de voertuigen van de brandweer.
Het aantal en de ligging van de opstelplaatsen zijn, in akkoord met de bevoegde brandweer, zo bepaald dat :
1� de afstand van de brandweertoegang van het gebouw tot een opstelplaats beperkt is;
2� ten minste de helft van de buitenwanden van gebouwen met een [11 grondoppervlakte]11 groter dan of gelijk aan 2 500 m2 bereikbaar is;
3� alle buitenwanden van gebouwen met een [11 grondoppervlakte]11 groter dan of gelijk aan 5 000 m2 bereikbaar zijn en de toegangswegen daartoe niet doodlopend zijn;
4� het opgestelde voertuig geen schade kan oplopen door de brand.
8.1.2 Verbeterde bereikbaarheid
De toelaatbare oppervlakte van de compartimenten van de industriegebouwen kan voor bepaalde klassen (zie tabel 2) verhoogd worden indien deze compartimenten vlot bereikbaar zijn voor de brandbestrijding.
```

### fire-safety-royal-decree-1994 p-d49c680e04eff7146a085b71 (cited by lk-f9011f22, lk-56f2ac91, lk-f2c8a9e3)

```text
De volgende voorwaarden worden nageleefd :
1� het terrein waarop het gebouw gelegen is, is bereikbaar langs twee onafhankelijke ingangen; deze ingangen zijn op het perceel met elkaar verbonden door een toegangsweg voor de brandweer;
2� minstens de helft van de wanden van het compartiment zijn buitenwanden die bereikbaar zijn voor de brandweer.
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

### fire-safety-royal-decree-1994 p-e99e147582f9239107ca3408 (context by lk-56f2ac91, lk-f2c8a9e3)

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
De bepalingen van het huidige hoofdstuk zijn van toepassing op de doorvoeringen doorheen bouwelementen van leidingen voor flu�da, vaste stoffen, elektriciteit of elektromagnetische golven, die de vereiste weerstand tegen brand van deze elementen niet nadelig mogen be�nvloeden.
Deze bepalingen zijn niet van toepassing op de luchtkanalen, verluchtingskokers, rookkanalen en brandwerende kleppen.
```

