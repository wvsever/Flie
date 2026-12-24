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
  "seconds": 15.1,
  "detail": "run by the remote factory executor at 220400b8f71d5c35511112c2c36055dfb1392805"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.5,
  "detail": "run by the remote factory executor at 220400b8f71d5c35511112c2c36055dfb1392805"
 }
]
```

## lk-17b9a2c6-4d85-4be0-a36d-75c30fd80004

- inputSha256: `60778701ddea6d73814d0994b9a5fcc29d960cfdc2ef55f646666bdc79d59fd1`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-0d947975155735b1b0def7a2 (context), fire-safety-royal-decree-1994/p-4f002fb0ff14e78f12f87843 (cited), fire-safety-royal-decree-1994/p-8b7525834def6a781f70a824 (context), fire-safety-royal-decree-1994/p-a1371e72711b3bb31589b2f5 (context), fire-safety-royal-decree-1994/p-6db266901b33ad7e4380dbc3 (cited), fire-safety-royal-decree-1994/p-89afcca1f93051bc633dba18 (context), fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (context), fire-safety-royal-decree-1994/p-f0982cac7c39b2b9cf0c5204 (context), fire-safety-royal-decree-1994/p-0c0fb7880965a83132f48876 (cited), fire-safety-royal-decree-1994/p-fcc659e703cd72986f0939b7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-17b9a2c6-4d85-4be0-a36d-75c30fd80004","kind":"exception","title":"Facade window and door profiles and glazing","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-4f002fb0ff14e78f12f87843","quote":"(5) de raam- en deurprofielen en de beglazing van de gevel zijn niet onderworpen aan de eisen."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-6db266901b33ad7e4380dbc3","quote":"zijn van toepassing op de gebouwen bedoeld in de bijlagen 2/1, 3/1 en 4/1 van dit besluit."},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de op te richten gebouwen;"},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de uitbreidingen aan bestaande gebouwen maar beperkt tot het gedeelte van de uitbreiding."},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"<KB 2003-04-04/58, art. 1, 005; Inwerkingtreding : 04-04-2003>"},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0c0fb7880965a83132f48876","quote":"(2)<KB 2022-05-20/16, art. 27, 010; Inwerkingtreding : 01-07-2022>"}],"actor":{"text":"Building facade designer applying Table V","evidenceIds":["e1"]},"action":{"text":"Under Annex 5/1 Table V footnote (5), window and door profiles and facade glazing are exempt from the requirements of that table; the exemption does not waive other applicable fire-safety obligations.","evidenceIds":["e1"]},"conditions":[{"text":"The applicable building or extension falls within the Royal Decree's Annex 5/1 scope, including the relevant Annex 2/1, 3/1 or 4/1 and Article 1 scope. Establish the applicable permit regime.","evidenceIds":["e2","e3","e4"]}],"limitations":["Archived Dutch consolidated Royal Decree. Confirm applicable annex, classification, permit date, exclusions, referenced tables, standards and fire authority interpretation. Missing table images require authentic publication. Not a design certificate.","Candidate revision; verify exact applicable annex, permit-date rules including Article 2, any derogation and source version before project use. Independent reviews of the revised digest remain required."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-01","evidenceIds":["e7","e6"],"note":"Start of the present wording of annex 5/1, point 6 (Table V, footnote 5), set by art. 27 of the royal decree of 20 May 2022. The quoted parts of Art. 1 are older. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-17b9a2c6-4d85-4be0-a36d-75c30fd80005

- inputSha256: `99b5c8632836920bf1e6f91b36527563a647329bd43bf3690b134923a5f008e4`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-0d947975155735b1b0def7a2 (cited), fire-safety-royal-decree-1994/p-4f002fb0ff14e78f12f87843 (cited), fire-safety-royal-decree-1994/p-8b7525834def6a781f70a824 (context), fire-safety-royal-decree-1994/p-e9ccac870a2f02cfa3aa0b3b (context), fire-safety-royal-decree-1994/p-a1371e72711b3bb31589b2f5 (context), fire-safety-royal-decree-1994/p-6db266901b33ad7e4380dbc3 (cited), fire-safety-royal-decree-1994/p-89afcca1f93051bc633dba18 (context), fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (context), fire-safety-royal-decree-1994/p-86271f54fa3c25359dce8730 (context), fire-safety-royal-decree-1994/p-f9a8ad2f57d010c53215eb33 (cited), fire-safety-royal-decree-1994/p-4a78e8f2a68352b36815597f (cited), fire-safety-royal-decree-1994/p-f0982cac7c39b2b9cf0c5204 (context), fire-safety-royal-decree-1994/p-0c0fb7880965a83132f48876 (cited), fire-safety-royal-decree-1994/p-fcc659e703cd72986f0939b7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-17b9a2c6-4d85-4be0-a36d-75c30fd80005","kind":"exception","title":"Facade small equipment and decoration exemption from the Table V outer-cladding requirement","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-4f002fb0ff14e78f12f87843","quote":"(6) de deuren, de gevelversieringen, de voegen en de technische uitrustingen in de gevel, zoals uithangborden, verlichtingstoestellen, verluchtingsroosters, afvoergoten, plantenbakken en muurdoorvoeren van verwarmingsinstallaties, zijn niet onderworpen aan de eisen voor zover de totale zichtbare oppervlakte ervan kleiner is dan 5 % van de zichtbare oppervlakte van de desbetreffende gevel."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0d947975155735b1b0def7a2","quote":"Buitenbekleding (6) in uiteindelijke toepassings-voorwaarden (1)"},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-6db266901b33ad7e4380dbc3","quote":"zijn van toepassing op de gebouwen bedoeld in de bijlagen 2/1, 3/1 en 4/1 van dit besluit."},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de op te richten gebouwen;"},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de uitbreidingen aan bestaande gebouwen maar beperkt tot het gedeelte van de uitbreiding."},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"De basisnormen zijn niet van toepassing op bestaande gebouwen."},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-f9a8ad2f57d010c53215eb33","quote":"Het punt 6.1 is niet van toepassing op een gevel die werd getest volgens"},{"id":"e8","sourceId":"fire-safety-royal-decree-1994","passageId":"p-4a78e8f2a68352b36815597f","quote":"De punten 6.1 tot 6.3 zijn niet van toepassing op de gevels van een gebouw waarvoor de aanvraag voor de bouw werd ingediend"},{"id":"e9","sourceId":"fire-safety-royal-decree-1994","passageId":"p-4a78e8f2a68352b36815597f","quote":"1 juli 2022 als het voldoet aan de volgende voorwaarden."},{"id":"e10","sourceId":"fire-safety-royal-decree-1994","passageId":"p-4a78e8f2a68352b36815597f","quote":"Een maximum van 5 % van de zichtbare oppervlakte van de gevels is niet onderworpen aan deze vereiste."},{"id":"e11","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0c0fb7880965a83132f48876","quote":"(2)<KB 2022-05-20/16, art. 27, 010; Inwerkingtreding : 01-07-2022>"},{"id":"e13","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"<KB 2003-04-04/58, art. 1, 005; Inwerkingtreding : 04-04-2003>"}],"actor":{"text":"Building facade designer applying Table V","evidenceIds":["e1"]},"action":{"text":"Under Annex 5/1 Table V footnote (6), attached to the outer-cladding row, the facade's doors, facade decorations, joints and technical equipment in the facade (such as signs, light fittings, ventilation grilles, gutters, planters and wall passages of heating installations) are not subject to the Table V outer-cladding requirements, provided their total visible area is less than 5% of the visible area of the facade concerned. The exemption does not waive other fire-safety requirements.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Scope: the building is a new building, or an extension of an existing building and then only the extension part (Art. 1; the basic standards do not apply to existing buildings, defined in Art. 1 as high and medium-rise buildings whose building application was filed before 26 May 1995 and low buildings whose application was filed before 1 January 1998), and it is a building referred to in Annex 2/1, 3/1 or 4/1 (Annex 5/1 point 1). Which version of the annexes applies depends on the date of the building permit application; the scope points of Annexes 2/1, 3/1 and 4/1 and the Annex 1 definitions are archived only as images, so the exact scope and exclusions of those annexes (for example single-family houses) remain unknown. Industrial buildings fall under Annex 6 (from applications filed on or after 15 August 2009, Annex 6 point 1.2.1).","evidenceIds":["e3","e4","e5","e6"]}],"exceptions":[{"text":"Point 6.1 (including Table V and its type solutions) does not apply to a facade tested to one of the test standards listed in point 6.2 that met the performance criteria of the documents listed there (large-scale test).","evidenceIds":["e7"]},{"text":"Points 6.1 to 6.3 do not apply to the facades of a building whose building application was filed before 1 July 2022 if it meets point 6.4 instead: facade claddings class D-s3,d1 (low buildings) or B-s3,d1 (medium-rise and high buildings), with at most 5% of the visible area of the facades not subject to that requirement.","evidenceIds":["e8","e9","e10"]}],"timing":[{"text":"Point 6 (facades) of Annex 5/1 is in its current wording from 1 July 2022 (royal decree of 20 May 2022, art. 27); facades of buildings whose application was filed before that date may use point 6.4 instead.","evidenceIds":["e11"]}],"quantities":[{"text":"Total visible area of the listed items, taken together, strictly less than 5% of the visible area of the facade concerned; exactly 5% does not qualify. (Point 6.4 has its own separate allowance of at most 5%, inclusive.)","evidenceIds":["e1"]}],"limitations":["Archived Dutch consolidated Royal Decree. Confirm applicable annex, classification, permit date, exclusions, referenced tables, standards and fire authority interpretation. Missing table images require authentic publication. Not a design certificate.","Art. 2 second paragraph (since 1 April 2017): a building is also deemed to meet a technical specification if it meets the corresponding specification that applies to a building of the same category whose building application was filed later. Annexes 1, 2/1, 3/1 and 4/1 are archived only as images: their definitions (such as low, medium-rise and high building) and scope points stay unknown here. Regional rules may add requirements.","LR5 improvement 2026-12-16: added the Annex 5/1 and Art. 1 scope condition, tied the exemption to the Table V outer-cladding row, added the point 6.2 large-scale-test and point 6.4 (applications before 1 July 2022) exceptions, the strict 5% boundary and the 1 July 2022 wording date; removed the stale 'unreviewed research' note. Independent review of the new digest is required."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-01","evidenceIds":["e11","e13"],"note":"Start of the present wording of annex 5/1, point 6 (Table V, footnote 6), set by art. 27 of the royal decree of 20 May 2022. The quoted parts of Art. 1 are older. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-17b9a2c6-4d85-4be0-a36d-75c30fd80006

- inputSha256: `1de01d3e918105833b7e1bfc851cf400d773b36ad51b74e5e3af6500c7ac63cc`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-0d947975155735b1b0def7a2 (context), fire-safety-royal-decree-1994/p-4f002fb0ff14e78f12f87843 (cited), fire-safety-royal-decree-1994/p-8b7525834def6a781f70a824 (context), fire-safety-royal-decree-1994/p-a1371e72711b3bb31589b2f5 (context), fire-safety-royal-decree-1994/p-6db266901b33ad7e4380dbc3 (cited), fire-safety-royal-decree-1994/p-89afcca1f93051bc633dba18 (context), fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (context), fire-safety-royal-decree-1994/p-86271f54fa3c25359dce8730 (context), fire-safety-royal-decree-1994/p-f9a8ad2f57d010c53215eb33 (cited), fire-safety-royal-decree-1994/p-4a78e8f2a68352b36815597f (cited), fire-safety-royal-decree-1994/p-f0982cac7c39b2b9cf0c5204 (context), fire-safety-royal-decree-1994/p-0c0fb7880965a83132f48876 (cited), fire-safety-royal-decree-1994/p-fcc659e703cd72986f0939b7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-17b9a2c6-4d85-4be0-a36d-75c30fd80006","kind":"obligation","title":"No EPS or XPS insulation when a medium-rise facade uses the continuous-cavity type solution (Annex 5/1 point 6.1.2.1)","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-4f002fb0ff14e78f12f87843","quote":"6.1.2.1 Typeoplossing voor gevel met doorlopende luchtspouw"},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-4f002fb0ff14e78f12f87843","quote":"De isolatie mag niet van het type EPS"},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-4f002fb0ff14e78f12f87843","quote":"of XPS"},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-4f002fb0ff14e78f12f87843","quote":"Voor de middelhoge gebouwen kunnen de wezenlijke onderdelen van de gevel klasse E vertonen indien de gevel voldoet aan"},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-6db266901b33ad7e4380dbc3","quote":"zijn van toepassing op de gebouwen bedoeld in de bijlagen 2/1, 3/1 en 4/1 van dit besluit."},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de op te richten gebouwen;"},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de uitbreidingen aan bestaande gebouwen maar beperkt tot het gedeelte van de uitbreiding."},{"id":"e8","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"De basisnormen zijn niet van toepassing op bestaande gebouwen."},{"id":"e9","sourceId":"fire-safety-royal-decree-1994","passageId":"p-f9a8ad2f57d010c53215eb33","quote":"Het punt 6.1 is niet van toepassing op een gevel die werd getest volgens"},{"id":"e10","sourceId":"fire-safety-royal-decree-1994","passageId":"p-4a78e8f2a68352b36815597f","quote":"De punten 6.1 tot 6.3 zijn niet van toepassing op de gevels van een gebouw waarvoor de aanvraag voor de bouw werd ingediend"},{"id":"e11","sourceId":"fire-safety-royal-decree-1994","passageId":"p-4a78e8f2a68352b36815597f","quote":"1 juli 2022 als het voldoet aan de volgende voorwaarden."},{"id":"e12","sourceId":"fire-safety-royal-decree-1994","passageId":"p-4a78e8f2a68352b36815597f","quote":"Een maximum van 5 % van de zichtbare oppervlakte van de gevels is niet onderworpen aan deze vereiste."},{"id":"e13","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0c0fb7880965a83132f48876","quote":"(2)<KB 2022-05-20/16, art. 27, 010; Inwerkingtreding : 01-07-2022>"},{"id":"e15","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"<KB 2003-04-04/58, art. 1, 005; Inwerkingtreding : 04-04-2003>"}],"actor":{"text":"Designer or contractor of the facade of a medium-rise building that relies on the type solution of point 6.1.2.1","evidenceIds":["e1","e4"]},"action":{"text":"In the type solution for a facade with a continuous air cavity (point 6.1.2.1), the insulation must not be EPS (expanded polystyrene) or XPS (extruded polystyrene). This is a condition of using that optional type solution, not a general ban on EPS or XPS in facades.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The building is medium-rise and its essential facade components are class E instead of meeting the Table V requirement of A2-s3,d0, which point 6.1.2 allows only if the facade meets one of the type solutions; this record covers the continuous-air-cavity type solution of point 6.1.2.1.","evidenceIds":["e4","e1"]},{"text":"Scope: the building is a new building, or an extension of an existing building and then only the extension part (Art. 1; the basic standards do not apply to existing buildings, defined in Art. 1 as high and medium-rise buildings whose building application was filed before 26 May 1995 and low buildings whose application was filed before 1 January 1998), and it is a building referred to in Annex 2/1, 3/1 or 4/1 (Annex 5/1 point 1). Which version of the annexes applies depends on the date of the building permit application; the scope points of Annexes 2/1, 3/1 and 4/1 and the Annex 1 definitions are archived only as images, so the exact scope and exclusions of those annexes (for example single-family houses) remain unknown. Industrial buildings fall under Annex 6 (from applications filed on or after 15 August 2009, Annex 6 point 1.2.1).","evidenceIds":["e5","e6","e7","e8"]}],"exceptions":[{"text":"Point 6.1 (including Table V and its type solutions) does not apply to a facade tested to one of the test standards listed in point 6.2 that met the performance criteria of the documents listed there (large-scale test).","evidenceIds":["e9"]},{"text":"Points 6.1 to 6.3 do not apply to the facades of a building whose building application was filed before 1 July 2022 if it meets point 6.4 instead: facade claddings class D-s3,d1 (low buildings) or B-s3,d1 (medium-rise and high buildings), with at most 5% of the visible area of the facades not subject to that requirement.","evidenceIds":["e10","e11","e12"]}],"timing":[{"text":"Point 6 (facades) of Annex 5/1 is in its current wording from 1 July 2022 (royal decree of 20 May 2022, art. 27); facades of buildings whose application was filed before that date may use point 6.4 instead.","evidenceIds":["e13"]}],"limitations":["Archived Dutch consolidated Royal Decree. Confirm applicable annex, classification, permit date, exclusions, referenced tables, standards and fire authority interpretation. Missing table images require authentic publication. Not a design certificate.","Art. 2 second paragraph (since 1 April 2017): a building is also deemed to meet a technical specification if it meets the corresponding specification that applies to a building of the same category whose building application was filed later. Annexes 1, 2/1, 3/1 and 4/1 are archived only as images: their definitions (such as low, medium-rise and high building) and scope points stay unknown here. Regional rules may add requirements.","Point 6.1.2.1 also requires fire barriers (positions, spacing and specifications); they are not covered here. Type solution 1 without a continuous cavity (point 6.1.2.2.1) contains the same EPS/XPS exclusion and is not covered by this record. A facade whose essential components meet A2-s3,d0 (Table V) does not need a type solution.","LR5 improvement 2026-12-16: recast from a stand-alone prohibition into a condition of the optional point 6.1.2.1 type solution (kind obligation), added the point 6.1.2 trigger, the Annex 5/1 and Art. 1 scope condition, the point 6.2 and 6.4 exceptions and the 1 July 2022 wording date; removed the stale 'unreviewed research' note. Independent review of the new digest is required."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-01","evidenceIds":["e13","e15"],"note":"Start of the present wording of annex 5/1, point 6.1.2.1, set by art. 27 of the royal decree of 20 May 2022. The quoted parts of Art. 1 are older. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-17b9a2c6-4d85-4be0-a36d-75c30fd80007

- inputSha256: `938d15637f745acdd5fc7052897bfaa44b18dc13b31f1a8edc29823e345fb5d0`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-f9a8ad2f57d010c53215eb33 (context), fire-safety-royal-decree-1994/p-4a78e8f2a68352b36815597f (cited), fire-safety-royal-decree-1994/p-f0982cac7c39b2b9cf0c5204 (context), fire-safety-royal-decree-1994/p-a1371e72711b3bb31589b2f5 (cited), fire-safety-royal-decree-1994/p-6db266901b33ad7e4380dbc3 (cited), fire-safety-royal-decree-1994/p-89afcca1f93051bc633dba18 (context), fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (context), fire-safety-royal-decree-1994/p-32ffb3bb10f01e10b0cbb776 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-17b9a2c6-4d85-4be0-a36d-75c30fd80007","kind":"obligation","title":"Raised floor exposed surface classification","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-4a78e8f2a68352b36815597f","quote":"In de evacuatiewegen vertonen de blootgestelde oppervlakken onder de verhoogde vloeren klasse B-s1, d2."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-4a78e8f2a68352b36815597f","quote":"In de lokalen die geen evacuatieweg zijn, vertonen de blootgestelde oppervlakken onder de verhoogde vloeren klasse C-s1, d2."},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-4a78e8f2a68352b36815597f","quote":"De in de twee eerste alinea's vermelde vereisten zijn niet van toepassing op de elektrische- en datakabels."},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-6db266901b33ad7e4380dbc3","quote":"zijn van toepassing op de gebouwen bedoeld in de bijlagen 2/1, 3/1 en 4/1 van dit besluit."},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de op te richten gebouwen;"},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de uitbreidingen aan bestaande gebouwen maar beperkt tot het gedeelte van de uitbreiding."},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"De basisnormen zijn niet van toepassing op bestaande gebouwen."},{"id":"e9","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"<KB 2003-04-04/58, art. 1, 005; Inwerkingtreding : 04-04-2003>"},{"id":"e10","sourceId":"fire-safety-royal-decree-1994","passageId":"p-a1371e72711b3bb31589b2f5","quote":"<Ingevoegd bij KB 2012-07-12/38, art. 23, 008; Inwerkingtreding : 01-12-2012>"}],"actor":{"text":"Building designer or contractor selecting raised floor systems","evidenceIds":["e1","e2"]},"action":{"text":"Under Annex 5/1 point 7, exposed surfaces beneath raised floors are class B-s1,d2 in escape routes and class C-s1,d2 in rooms that are not escape routes (alternative branches by location).","evidenceIds":["e1","e2"]},"conditions":[{"text":"Scope: the building is a new building, or an extension of an existing building and then only the extension part (Art. 1; the basic standards do not apply to existing buildings, defined in Art. 1 as high and medium-rise buildings whose building application was filed before 26 May 1995 and low buildings whose application was filed before 1 January 1998), and it is a building referred to in Annex 2/1, 3/1 or 4/1 (Annex 5/1 point 1). Which version of the annexes applies depends on the date of the building permit application; the scope points of Annexes 2/1, 3/1 and 4/1 and the Annex 1 definitions are archived only as images, so the exact scope and exclusions of those annexes (for example single-family houses) remain unknown. Industrial buildings fall under Annex 6 (from applications filed on or after 15 August 2009, Annex 6 point 1.2.1).","evidenceIds":["e4","e5","e6","e7"]}],"exceptions":[{"text":"The requirements of the first two paragraphs of point 7 do not apply to electrical and data cables.","evidenceIds":["e3"]}],"limitations":["Archived Dutch consolidated Royal Decree. Confirm applicable annex, classification, permit date, exclusions, referenced tables, standards and fire authority interpretation. Missing table images require authentic publication. Not a design certificate.","Art. 2 second paragraph (since 1 April 2017): a building is also deemed to meet a technical specification if it meets the corresponding specification that applies to a building of the same category whose building application was filed later. Annexes 1, 2/1, 3/1 and 4/1 are archived only as images: their definitions (such as low, medium-rise and high building) and scope points stay unknown here. Regional rules may add requirements.","LR5 improvement 2026-12-16: added the Annex 5/1 and Art. 1 scope condition, moved the electrical and data cable exclusion to exceptions and stated the two location branches; removed the stale 'unreviewed research' note. No effective date of point 7 is established here. Independent review of the new digest is required."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2012-12-01","evidenceIds":["e10","e9"],"note":"Start of the wording quoted in this record. Annex 5/1 was inserted by the royal decree of 12 July 2012 (art. 23), in force 1 December 2012; the archived text shows no later amendment marker on its points 1 and 7. The quoted parts of art. 1 already had their wording from 4 April 2003."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-17b9a2c6-4d85-4be0-a36d-75c30fd80008

- inputSha256: `4633ae64cd4a5091b35fef96c1c5ef4b114f092f06067fc4a58a54574131f03a`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-4a78e8f2a68352b36815597f (cited), fire-safety-royal-decree-1994/p-f0982cac7c39b2b9cf0c5204 (cited), fire-safety-royal-decree-1994/p-0c0fb7880965a83132f48876 (cited), fire-safety-royal-decree-1994/p-f9a8ad2f57d010c53215eb33 (context), fire-safety-royal-decree-1994/p-a1371e72711b3bb31589b2f5 (context), fire-safety-royal-decree-1994/p-6db266901b33ad7e4380dbc3 (cited), fire-safety-royal-decree-1994/p-89afcca1f93051bc633dba18 (context), fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (context), fire-safety-royal-decree-1994/p-fcc659e703cd72986f0939b7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-17b9a2c6-4d85-4be0-a36d-75c30fd80008","kind":"obligation","title":"Fire classification of balcony gallery and terrace coverings","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-f0982cac7c39b2b9cf0c5204","quote":"De bekleding van de balkons, galerijen en terrassen vertoont de reactie bij brand die bepaald is in punt 8.1."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-4a78e8f2a68352b36815597f","quote":"De producten voor de dakbekleding vertonen de kenmerken van de klasse BROOF (t1) of zijn dakbedekkingen bedoeld in punt 3bis3 van bijlage 1."},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-f0982cac7c39b2b9cf0c5204","quote":"Een houten terras op een plat dak wordt verondersteld aan de voorschriften vermeld onder de punt 8.1 te voldoen, met andere woorden aan de klasse BROOF (t1), op voorwaarde dat er aan de volgende voorwaarden voldaan wordt:"},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-f0982cac7c39b2b9cf0c5204","quote":"- houten terrasplanken: minimale densiteit van 750 kg/m3, dikte van 21 tot 40 mm, minimale breedte van 120 mm, mechanische bevestiging op een houten draagstructuur, evenwijdig met of loodrecht op de dakhelling"},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-f0982cac7c39b2b9cf0c5204","quote":"- breedte van de voegen tussen de planken: 4 tot 6 mm"},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-f0982cac7c39b2b9cf0c5204","quote":"- houten draagstructuur: houten onderliggers (minimale densiteit van 750 kg/m3, sectie van 60 x 40 mm), rechtstreeks op het dak geplaatst of met tussenplaatsing van polypropyleen terrasdragers (max. 6 per m2)"},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-f0982cac7c39b2b9cf0c5204","quote":"- daken onder het houten terras: alle platte daken (helling van 0 tot 20"},{"id":"e8","sourceId":"fire-safety-royal-decree-1994","passageId":"p-f0982cac7c39b2b9cf0c5204","quote":"die tot de klasse BROOF (t1) behoren."},{"id":"e9","sourceId":"fire-safety-royal-decree-1994","passageId":"p-6db266901b33ad7e4380dbc3","quote":"zijn van toepassing op de gebouwen bedoeld in de bijlagen 2/1, 3/1 en 4/1 van dit besluit."},{"id":"e10","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de op te richten gebouwen;"},{"id":"e11","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de uitbreidingen aan bestaande gebouwen maar beperkt tot het gedeelte van de uitbreiding."},{"id":"e12","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"De basisnormen zijn niet van toepassing op bestaande gebouwen."},{"id":"e14","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"<KB 2003-04-04/58, art. 1, 005; Inwerkingtreding : 04-04-2003>"},{"id":"e15","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0c0fb7880965a83132f48876","quote":"(4)<KB 2022-05-20/16, art. 29, 010; Inwerkingtreding : 01-07-2022>"}],"actor":{"text":"Building designer or contractor selecting balcony, gallery or terrace coverings","evidenceIds":["e1"]},"action":{"text":"Under Annex 5/1 point 8.3, the covering of balconies, galleries and terraces has the reaction to fire set in point 8.1: class BROOF(t1), or a roof covering referred to in point 3bis3 of Annex 1. A wooden terrace on a flat roof is deemed to meet point 8.1 (class BROOF(t1)) if all the conditions of point 8.3 second paragraph are met.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Scope: the building is a new building, or an extension of an existing building and then only the extension part (Art. 1; the basic standards do not apply to existing buildings, defined in Art. 1 as high and medium-rise buildings whose building application was filed before 26 May 1995 and low buildings whose application was filed before 1 January 1998), and it is a building referred to in Annex 2/1, 3/1 or 4/1 (Annex 5/1 point 1). Which version of the annexes applies depends on the date of the building permit application; the scope points of Annexes 2/1, 3/1 and 4/1 and the Annex 1 definitions are archived only as images, so the exact scope and exclusions of those annexes (for example single-family houses) remain unknown. Industrial buildings fall under Annex 6 (from applications filed on or after 15 August 2009, Annex 6 point 1.2.1).","evidenceIds":["e9","e10","e11","e12"]}],"quantities":[{"text":"Wooden-terrace presumption, all cumulative: deck boards of minimum density 750 kg/m3, thickness 21 to 40 mm, minimum width 120 mm, mechanically fixed to a wooden support structure parallel or perpendicular to the roof slope; joints between boards 4 to 6 mm; wooden battens of minimum density 750 kg/m3 and section 60 x 40 mm, laid directly on the roof or on polypropylene terrace supports (at most 6 per m2); the roof beneath is a flat roof (slope 0 to 20 degrees) of class BROOF(t1).","evidenceIds":["e4","e5","e6","e7","e8"]}],"limitations":["Archived Dutch consolidated Royal Decree. Confirm applicable annex, classification, permit date, exclusions, referenced tables, standards and fire authority interpretation. Missing table images require authentic publication. Not a design certificate.","Art. 2 second paragraph (since 1 April 2017): a building is also deemed to meet a technical specification if it meets the corresponding specification that applies to a building of the same category whose building application was filed later. Annexes 1, 2/1, 3/1 and 4/1 are archived only as images: their definitions (such as low, medium-rise and high building) and scope points stay unknown here. Regional rules may add requirements.","The content of Annex 1 point 3bis3 (roof coverings deemed to meet the requirement) is archived only as an image and stays unknown. Point 8.1 exempts green roofs meeting Annex 7 point 5 from the roof-covering requirement (from 1 July 2022); whether that exemption also reaches balcony, gallery or terrace coverings through the reference in point 8.3 is not stated in the text and stays unknown. The wooden-terrace presumption was added by the royal decree of 20 May 2022 (from 1 July 2022, archived footnote (4)); its application to earlier permit applications is not established here.","LR5 improvement 2026-12-16: stated the point 8.1 classification (BROOF(t1) or Annex 1 point 3bis3), added the wooden flat-roof terrace presumption with its cumulative conditions, the Annex 5/1 and Art. 1 scope condition and the green-roof uncertainty; removed the stale 'unreviewed research' note. Independent review of the new digest is required."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-01","evidenceIds":["e15","e14"],"note":"Start of the wording quoted in this record. The wooden-terrace paragraph of annex 5/1 point 8.3 was added by the royal decree of 20 May 2022 (art. 29; annex 5/1, footnote 4), in force 1 July 2022. The other quoted parts of annex 5/1 and art. 1 carry no later date and may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-17b9a2c6-4d85-4be0-a36d-75c30fd80009

- inputSha256: `c4a1c83be66abea514b87cca2d19cbc86e5793ec99c0670b1b8d59f3930c1f0e`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-0c0fb7880965a83132f48876 (cited), fire-safety-royal-decree-1994/p-fcc659e703cd72986f0939b7 (cited), fire-safety-royal-decree-1994/p-41c512336d42681b83131b97 (context), fire-safety-royal-decree-1994/p-f0982cac7c39b2b9cf0c5204 (context), fire-safety-royal-decree-1994/p-27d6753db17f3229c5b9ca96 (context), fire-safety-royal-decree-1994/p-d49c680e04eff7146a085b71 (cited), fire-safety-royal-decree-1994/p-e99e147582f9239107ca3408 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-17b9a2c6-4d85-4be0-a36d-75c30fd80009","kind":"obligation","title":"Industrial building use within design fire-load class","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"Een industriegebouw of delen daarvan, opgericht voor een bepaalde maatgevende brandbelasting of klasse, mag enkel gebruikt worden voor activiteiten met dezelfde of een lagere maatgevende brandbelasting of voor activiteiten die leiden tot de indeling in dezelfde klasse of een klasse met een lagere maatgevende brandbelasting."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0c0fb7880965a83132f48876","quote":"1.2.1 Deze bijlage is van toepassing op de volgende op te richten gebouwen en de volgende uitbreidingen van bestaande gebouwen, waarvoor de aanvraag voor de bouw wordt ingediend vanaf 15 augustus 2009 :"},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0c0fb7880965a83132f48876","quote":"1. de industriegebouwen;"},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0c0fb7880965a83132f48876","quote":"2. uitbreidingen die na realisatie een industriegebouw zijn;"},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"1.2.2 Uitgesloten van het toepassingsgebied van deze bijlage zijn echter :"},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"waarvan de totale oppervlakte kleiner dan of gelijk aan 100 m is;"},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"Als een industriegebouw uit meerdere compartimenten bestaat, kan voor ieder compartiment afzonderlijk de overeenstemmende maatgevende brandbelasting of klasse worden bepaald en blijven de bijhorende voorschriften beperkt tot het desbetreffende compartiment."},{"id":"e8","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"De bouwheer bepaalt de klasse en eventueel de maatgevende brandbelasting waarin het industriegebouw of delen ervan met betrekking tot de brandbelasting worden ingedeeld."},{"id":"e9","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"Bij ontstentenis hiervan, wordt automatisch verondersteld dat het gebouw niet uitsluitend voor opslag wordt gebruikt en tot klasse C behoort."},{"id":"e10","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"4. de lokalen of delen van gebouwen bedoeld in punt 3 van het punt 0.2.1 van de bijlagen 2, 2/1, 3, 3/1, 4 en 4/1."},{"id":"e12","sourceId":"fire-safety-royal-decree-1994","passageId":"p-d49c680e04eff7146a085b71","quote":"(1)<KB 2016-12-07/20, art. 91, 009; Inwerkingtreding : 01-04-2017>"}],"actor":{"text":"Owner or operator using an industrial building, or a part of one, that falls within Annex 6","evidenceIds":["e1","e2"]},"action":{"text":"Use an industrial building or its parts, built for a given design fire load or class, only for activities with the same or a lower design fire load, or for activities that lead to classification in the same class or a class with a lower design fire load (two alternative criteria).","evidenceIds":["e1"]},"conditions":[{"text":"Scope (Annex 6 point 1.2.1): a new building or an extension of an existing building whose building application was filed on or after 15 August 2009, and that is an industrial building, an extension that becomes an industrial building after completion, or rooms or parts of an industrial building with non-industrial activities of at most 500 m2 per compartment that meet all the cumulative conditions of point 1.2.1, 3.","evidenceIds":["e2","e3","e4"]},{"text":"The design fire load or class is the one set by the principal (bouwheer) for the building or its parts; if none is set, the building is deemed not to be used exclusively for storage and to be class C. Where the building has several compartments, the fire load or class may be set per compartment and the related requirements then apply only to that compartment.","evidenceIds":["e7","e8","e9"]}],"exceptions":[{"text":"Excluded from Annex 6 (point 1.2.2): single-storey industrial buildings with a total area of at most 100 m2; industrial installations and activities not located in buildings; parts of industrial buildings without industrial activities whose total storey area per compartment exceeds 100 m2 (except the parts referred to in point 1.2.1, 3); and the rooms or parts of buildings referred to in point 0.2.1, 3 of Annexes 2, 2/1, 3, 3/1, 4 and 4/1.","evidenceIds":["e5","e6","e10"]}],"limitations":["Archived Dutch consolidated Royal Decree. Confirm applicable annex, classification, permit date, exclusions, referenced tables, standards and fire authority interpretation. Missing table images require authentic publication. Not a design certificate.","The extracted text loses superscripts and comparison signs: the area '500 m' and '100 m' are read as m2, and the class thresholds of point 2 are not quoted. Point 0.2.1, 3 of Annexes 2/1, 3/1 and 4/1 is archived only as an image, so that exclusion stays unknown. The class-determination duty and class C default are also recorded in lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000a. Art. 1 (new buildings and extensions only; not existing buildings) and Art. 2 also apply. Regional rules may add requirements.","LR5 improvement 2026-12-16: added the Annex 6 point 1.2.1 scope (applications from 15 August 2009) and the point 1.2.2 exclusions, the class-setting rule with the class C default and the per-compartment rule, and stated the two alternative criteria; removed the stale 'unreviewed research' note. Independent review of the new digest is required."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-04-01","evidenceIds":["e12"],"note":"Start of the wording quoted in this record. Annex 6 point 1.2 (scope and exclusions) was replaced by the royal decree of 7 December 2016 (art. 91; annex 6, footnote 1), in force 1 April 2017. Annex 6 point 2 (use, class and compartments), or an earlier wording of it, may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-228eea22-b377-41e6-b6d4-39a5ade3e5bb

- inputSha256: `4e66ca1b102686a7551ba8a85e6eba2c8a604167fd74fda6e9c7e5c13694ab75`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-354bc3dccc765e119321e06d (context), employment-contracts-act-1978/p-9b3837cb3dd4e79bc1fdbf9c (cited), employment-contracts-act-1978/p-df73f9204aecc11cc2c469bc (context), employment-contracts-act-1978/p-fa025020104bb5b9697c95c4 (context), employment-contracts-act-1978/p-e7e3fe1de06796c2fbc7a4c4 (cited), employment-contracts-act-1978/p-6bf5409d86120884f90aaa59 (context), employment-contracts-act-1978/p-45afdad22fd4bd8305d241e2 (context), employment-contracts-act-1978/p-7624e41109c28d34f01f6afb (cited), employment-contracts-act-1978/p-f347f80fa509adfc5c59ed7e (context), unified-status-act-2013-12-26/p-47141779587a13949be5ac3f (context), unified-status-act-2013-12-26/p-410555a40393beaa1a6aa1c1 (cited), unified-status-act-2013-12-26/p-03bcdd9e4ff062efd4da28e8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-228eea22-b377-41e6-b6d4-39a5ade3e5bb","kind":"exception","title":"Non-compete rules apply to white-collar employees; a national agreement may allow a derogation clause in international or research undertakings","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-9b3837cb3dd4e79bc1fdbf9c","quote":"De bepalingen van artikel 65 zijn toepasselijk op de arbeidsovereenkomst voor bedienden."},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-9b3837cb3dd4e79bc1fdbf9c","quote":"a) een internationaal activiteitsveld hebben of belangrijke economische, technische of financi�le belangen hebben op de internationale markten;"},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-9b3837cb3dd4e79bc1fdbf9c","quote":"b) over een eigen dienst voor onderzoek beschikken."},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-9b3837cb3dd4e79bc1fdbf9c","quote":"Deze afwijkingen geven recht op het betalen van een vergoeding door de werkgever tenzij hij aan de effectieve toepassing van het concurrentiebeding verzaakt."},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-9b3837cb3dd4e79bc1fdbf9c","quote":"In deze ondernemingen kan het afwijkingsbeding worden toegepast op de bedienden die zijn tewerkgesteld aan werken die hen rechtstreeks of onrechtstreeks in staat stellen kennis te verkrijgen van praktijken die eigen zijn aan de onderneming en waarvan het benutten, buiten de onderneming, voor deze laatste nadelig kan zijn."},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-9b3837cb3dd4e79bc1fdbf9c","quote":"worden afgeweken van het bepaalde in artikel 65"},{"id":"e7","sourceId":"employment-contracts-act-1978","passageId":"p-9b3837cb3dd4e79bc1fdbf9c","quote":"ofwel na deze periode door de werkgever zonder dringende reden"},{"id":"e8","sourceId":"employment-contracts-act-1978","passageId":"p-e7e3fe1de06796c2fbc7a4c4","quote":"het moet geografisch worden beperkt tot de plaatsen waar de werkman de werkgever werkelijk concurrentie kan aandoen"},{"id":"e9","sourceId":"employment-contracts-act-1978","passageId":"p-e7e3fe1de06796c2fbc7a4c4","quote":"het mag niet langer lopen dan twaalf maanden vanaf de dag dat de dienstbetrekking een einde heeft genomen"},{"id":"e10","sourceId":"employment-contracts-act-1978","passageId":"p-9b3837cb3dd4e79bc1fdbf9c","quote":"<W 2013-12-26/08, art. 19, 080; Inwerkingtreding : 01-01-2014>"},{"id":"e11","sourceId":"employment-contracts-act-1978","passageId":"p-7624e41109c28d34f01f6afb","quote":"Inwerkingtreding : 1 september 1978"},{"id":"e12","sourceId":"unified-status-act-2013-12-26","passageId":"p-410555a40393beaa1a6aa1c1","quote":"De artikelen 13, 18 tot 20, 22 en 74 zijn van toepassing op de arbeidsovereenkomsten waarvan de uitvoering, zoals overeengekomen door de werkgever en de werknemer, aanvangt vanaf 1 januari 2014."}],"actor":{"text":"Employer of white-collar employees.","evidenceIds":["e1"]},"action":{"text":"Article 65 non-compete rules apply; under a National Labour Council agreement, a derogation clause may depart from the geographic limit (art. 65, § 2, fifth paragraph, 2°), the twelve-month limit (3°) and the rule that the clause has no effect when the contract ends in the first six months or later by the employer without urgent reason.","evidenceIds":["e1","e6","e7","e8","e9"]},"conditions":[{"text":"Undertaking has an international field of activity or important international interests, or its own research department; the employee's work gives access to practices whose use outside would harm the undertaking.","evidenceIds":["e2","e3","e5"]}],"quantities":[{"text":"The derogation gives the employee a right to compensation unless the employer waives the clause.","evidenceIds":["e4"]}],"limitations":["Research package rq-e7f8a3cc3cfcb7bb897526d65ffdb0bc. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION). The extractor renders legacy-encoded characters as U+FFFD; quotes keep the extracted characters. Read the original with its declared encoding before independent review.","Article 86. The National Labour Council agreement on the derogation clause (12 February 1970, referred to in art. 65) was not read. Of little relevance to small construction companies.","Current applicability and effective period for this proposition are unverified beyond the amendment footnotes in the archived consolidated text; check the authentic publication, later amendments and applicable collective agreements. No executable rule; empty collections do not imply absence.","Review 2026-12-10 (Opus, against the saved texts): the proposition carried no register entry; REG-f8914123-76ae-408a-ad42-755998d8c635 (Employment, PC 124 and mobility) was added because it concerns non-compete clauses in employment contracts of white-collar employees, part of the employment and payroll scope of that entry, as for the other propositions on this Act. The action now names the limits of art. 65 that may be departed from, quoted from art. 65 (geographic limit, twelve months) and art. 86 (the no-effect rule also covers dismissal by the employer without urgent reason after six months), and the employee condition is quoted."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-01-01","evidenceIds":["e10","e11","e12"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 86, Art. 65. An earlier wording may have applied before this date. The words on the first six months (arts. 18 and 19 of the Act of 26 December 2013) apply only to contracts whose performance, as agreed, starts from 1 January 2014 (art. 112 of that Act)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6805c1ec-ee05-485e-99ec-9a0563780cb9

- inputSha256: `8ae244b5f9ad8386092717015dffc8c38997f42ac9815401270a9534f8d68d61`
- dependencyDigests: `{"lk-b92c750e-51e4-4a87-b6ca-0e319a720010": "4715ba5bc4fb24a7fb634b1976fccdc780f12ca712019fb074d3269386011fb6"}`
- passages: fire-safety-royal-decree-1994/p-ba7d4ae9cd7edc03748bf8ee (context), fire-safety-royal-decree-1994/p-319a66ef291578190b0e6c61 (cited), fire-safety-royal-decree-1994/p-fa76fb3c5407806ed6242a6d (context), fire-safety-royal-decree-1994/p-f0982cac7c39b2b9cf0c5204 (context), fire-safety-royal-decree-1994/p-0c0fb7880965a83132f48876 (cited), fire-safety-royal-decree-1994/p-fcc659e703cd72986f0939b7 (cited), fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (context), fire-safety-royal-decree-1994/p-41c512336d42681b83131b97 (context), fire-safety-royal-decree-1994/p-27d6753db17f3229c5b9ca96 (context), fire-safety-royal-decree-1994/p-d49c680e04eff7146a085b71 (cited), fire-safety-royal-decree-1994/p-e99e147582f9239107ca3408 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6805c1ec-ee05-485e-99ec-9a0563780cb9","kind":"exception","title":"Industrial buildings on one plot both with automatic extinguishing: no minimum separation","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-319a66ef291578190b0e6c61","quote":"Indien gebouwen bovendien op hetzelfde perceel gelegen zijn en beide gebouwen uitgerust zijn met een automatische blusinstallatie, is er geen minimale tussenafstand vereist."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-319a66ef291578190b0e6c61","quote":"De minimale tussenafstand bepaald in tabel 4 wordt voor de gevels van gebouwen uitgerust met een sprinklerinstallatie gehalveerd."},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0c0fb7880965a83132f48876","quote":"Deze bijlage is van toepassing op de volgende op te richten gebouwen en de volgende uitbreidingen van bestaande gebouwen, waarvoor de aanvraag voor de bouw wordt ingediend vanaf 15 augustus 2009 :"},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0c0fb7880965a83132f48876","quote":"uitbreidingen die na realisatie een industriegebouw zijn;"},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"De basisnormen zijn niet van toepassing op bestaande gebouwen."},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"Uitgesloten van het toepassingsgebied van deze bijlage zijn echter :"},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"de industriegebouwen met slechts één bouwlaag, waarvan de totale oppervlakte kleiner dan of gelijk aan 100 m is;"},{"id":"e8","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"de industriële installaties en industriële activiteiten die niet in gebouwen gelegen zijn;"},{"id":"e9","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"de delen van industriegebouwen, waarin geen industriële activiteiten plaats vinden en waarvan de totale oppervlakte van de bouwlagen per compartiment groter is dan 100 m, behalve de delen van industriegebouwen bedoeld in punt 3 van het voormelde punt 1.2.1;"},{"id":"e10","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"de lokalen of delen van gebouwen bedoeld in punt 3 van het punt 0.2.1 van de bijlagen 2, 2/1, 3, 3/1, 4 en 4/1."},{"id":"e12","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"<KB 2003-04-04/58, art. 1, 005; Inwerkingtreding : 04-04-2003>"},{"id":"e13","sourceId":"fire-safety-royal-decree-1994","passageId":"p-d49c680e04eff7146a085b71","quote":"(1)<KB 2016-12-07/20, art. 91, 009; Inwerkingtreding : 01-04-2017>"}],"actor":{"text":"Duty-holder not stated in point 6.4 (the designer of the industrial building is inferred)","evidenceIds":["e1"]},"action":{"text":"No minimum separation distance is required between the buildings.","evidenceIds":["e1"]},"conditions":[{"text":"Annex 6 scope (annex 6 point 1.2.1 and art. 1): an industrial building to be erected, or an extension of an existing building that is an industrial building once completed, for which the building application is filed on or after 15 August 2009. The basic standards do not apply to existing buildings. Point 1.2.1(3) also brings in certain non-industrial rooms of at most 500 m2 per compartment under cumulative conditions (see lk-b92c750e-51e4-4a87-b6ca-0e319a720010). Whether a building is an industrial building turns on the definition in annex 1, which is not archived as text, so it stays unknown here.","evidenceIds":["e3","e4","e5"]},{"text":"The buildings are located on the same plot and both are equipped with an automatic extinguishing installation. The sentence opens with 'bovendien' (moreover), linking it to the sprinkler relief of the first sentence; whether it therefore presupposes sprinkler installations or covers any automatic extinguishing installation is not settled by the text.","evidenceIds":["e1","e2"]}],"exceptions":[{"text":"Excluded by annex 6 point 1.2.2: (1) single-storey industrial buildings with a total area of at most 100 m2; (2) industrial installations and activities not located in buildings; (3) parts of industrial buildings without industrial activity whose storey area per compartment exceeds 100 m2, except the rooms of point 1.2.1(3); (4) the rooms or parts of buildings of point 0.2.1(3) of annexes 2, 2/1, 3, 3/1, 4 and 4/1 (annexes 2/1, 3/1 and 4/1 are archived only as images, so which rooms these are stays unknown). The archived text prints the unit of the 100 m2 thresholds as 'm'.","evidenceIds":["e6","e7","e8","e9","e10"]}],"limitations":["Archived Dutch consolidated Royal Decree (annex 6 point 6.4). Table 4 is archived only as an image (B.St. 15-07-2009, p. 49395), so its distances stay unknown. Confirm the classification, permit date and the fire authority's interpretation. Not a design certificate.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions.","LR5 improvement 2026-12-16: the annex 6 scope (point 1.2.1, art. 1) is now a condition and the point 1.2.2 exclusions an exception, with a DEPENDS_ON link to the scope record lk-b92c750e-51e4-4a87-b6ca-0e319a720010. Point 1.2 has its wording from the royal decree of 7 December 2016 (in force 1 April 2017); art. 2, second sentence (p-82402def7f88840bbc03af64) lets a building rely on the corresponding specification for a later application of the same category. The amending decrees' own transitional articles (2012, 2016, 2022) are not archived, so which wording governs a building whose application predates an amendment stays unknown. Regional rules may add requirements.","LR5 improvement 2026-12-16: split from lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000e. Does not extend to buildings on neighbouring plots and does not remove the compartment-wall rule for common walls (point 6.5) or other fire requirements. No record of point 6.1 exists yet, so no EXCEPTION_TO link is set.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from fire-safety-royal-decree-1994 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"relationships":[{"type":"SPLIT_FROM","target":"lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000e","evidenceIds":["e1"],"note":"Atomic successor: the second sentence of annex 6 point 6.4 (same plot, both buildings with an automatic extinguishing installation)."},{"type":"DEPENDS_ON","target":"lk-b92c750e-51e4-4a87-b6ca-0e319a720010","evidenceIds":["e3","e4","e5"],"note":"The rule applies only within the annex 6 scope of point 1.2.1 (applications from 15 August 2009), recorded in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-04-01","evidenceIds":["e13","e12"],"note":"Start of the wording quoted in this record. Annex 6 point 1.2 (scope and exclusions) was replaced by the royal decree of 7 December 2016 (art. 91; annex 6, footnote 1), in force 1 April 2017. The quoted parts of art. 1 already had their wording from 4 April 2003. Annex 6 point 6.4, or an earlier wording of it, may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-681d55c9-644d-421d-91ba-2b4826fbc67c

- inputSha256: `35215e391ecaa426b59000b77f1993c7e3a92972632bbcc21190d57a516835b1`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-2b875e301a928e0600cc0a97 (cited), fire-safety-royal-decree-1994/p-78eef66e950c559626319777 (cited), fire-safety-royal-decree-1994/p-c9132d78cf8069fe6fb3f442 (context), fire-safety-royal-decree-1994/p-8ae280be87ceb59a7c68ba7c (cited), fire-safety-royal-decree-1994/p-097bcd5d7ec882c4a7d2202b (cited), fire-safety-royal-decree-1994/p-3ef6aee48e5bf3bcc7717fc2 (cited), fire-safety-royal-decree-1994/p-3263ada213a4e01118f846d1 (cited), fire-safety-royal-decree-1994/p-b9dca0cac0892553208bed84 (context), fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (context), fire-safety-royal-decree-1994/p-91b384087c9ead6fedf813f5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-681d55c9-644d-421d-91ba-2b4826fbc67c","kind":"obligation","title":"Gas-fired boiler room of at least 75 kW: manual shutoff of energy supply from outside, with a sectioning valve in the gas supply","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-78eef66e950c559626319777","quote":"4.5.2.4 Bovendien, moet het mogelijk zijn om de energietoevoer (elektrisch en brandstof) manueel uit te schakelen via een bediening gelegen buiten het stooklokaal."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-78eef66e950c559626319777","quote":"De kraan van de gasmeter of tussengasmeter kan de functie van deze sectioneerkraan vervullen indien aan bovenstaande voorwaarden voldaan is."},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-8ae280be87ceb59a7c68ba7c","quote":"Voor de gebouwen waarvoor de aanvraag voor de bouw werd ingediend vóór 1 juli 2022, gelden de volgende afwijkende bepalingen:"},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-097bcd5d7ec882c4a7d2202b","quote":"- Punten 4.5.2.1, 4.5.2.3 en 4.5.2.4: Enkel van toepassing op stooklokalen waarin één of meerdere verbrandingstoestellen geïnstalleerd of gemoderniseerd werden vanaf 1 juli 2022;"},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-78eef66e950c559626319777","quote":"De manuele uitschakeling van de brandstoftoevoer wordt verzekerd door een handmatig bediende sectioneerkraan voorzien in de gastoevoer naar de stookafdeling, zodat de gastoevoer van buiten de stookafdeling, op een bereikbare plaats buiten het gebouw of een ruimte binnen het gebouw waartoe men toegang heeft zonder sleutel, op een afstand van maximum 20 van de stookafdeling, zonder hulpmiddelen kan worden bediend in geval van nood."},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-2b875e301a928e0600cc0a97","quote":"4.5 Stooklokalen met verbrandingstoestellen met een gecumuleerd verbrandingsdebiet groter dan of gelijk aan 75 kW"},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-2b875e301a928e0600cc0a97","quote":"4.5.2 Stooklokalen die gevoed worden met gasvormige brandstof"},{"id":"e8","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3263ada213a4e01118f846d1","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de stookafdelingen bedoeld in het punt 5.1.2.2 van de bijlagen 2/1, 3/1 en 4/1 van dit besluit."},{"id":"e9","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"De basisnormen zijn niet van toepassing op bestaande gebouwen."},{"id":"e10","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"(5)<KB 2022-05-20/16, art. 52, 010; Inwerkingtreding : 01-07-2022>"},{"id":"e12","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"<KB 2003-04-04/58, art. 1, 005; Inwerkingtreding : 04-04-2003>"}],"actor":{"text":"The text names no duty-holder; it states requirements for the boiler room and its gas supply.","evidenceIds":["e1","e5"]},"action":{"text":"It must be possible to switch off the energy supply (electricity and fuel) of the boiler room manually with a control located outside the boiler room. The manual shutoff of the fuel supply is ensured by a manually operated sectioning valve in the gas supply to the heating department, so that the gas supply can be operated in an emergency without tools from outside the heating department, at an accessible place outside the building or in a space inside the building that can be entered without a key, at a distance of at most 20 (unit missing in the archived text) from the heating department. The valve of the gas meter or intermediate gas meter may serve as this sectioning valve if it meets these same conditions.","evidenceIds":["e1","e5","e2"]},"conditions":[{"text":"Point 4.5.2.4 belongs to point 4.5 (boiler rooms with combustion appliances of a cumulative combustion input of at least 75 kW) and to point 4.5.2 (boiler rooms fed with gaseous fuel).","evidenceIds":["e6","e7"]},{"text":"Chapter 4 of annex 7 applies to the heating departments referred to in point 5.1.2.2 of annexes 2/1, 3/1 and 4/1 (point 4.2); those annexes are archived only as images, so which heating departments are covered stays unknown.","evidenceIds":["e8"]},{"text":"Royal decree art. 1: the basic standards do not apply to existing buildings; they apply to buildings to be erected and to extensions, limited to the extension.","evidenceIds":["e9"]}],"exceptions":[{"text":"For buildings whose building application was submitted before 1 July 2022, points 4.5.2.1, 4.5.2.3 and 4.5.2.4 apply only to boiler rooms in which one or more combustion appliances were installed or modernised from 1 July 2022 (point 4.9).","evidenceIds":["e3","e4"]}],"timing":[{"text":"Chapter 4 of annex 7, including points 4.5.2.4 and 4.9, was inserted by the royal decree of 20 May 2022 (art. 52) with effect from 1 July 2022.","evidenceIds":["e10"]}],"quantities":[{"text":"Threshold: cumulative combustion input of the combustion appliances of at least 75 kW.","evidenceIds":["e6"]},{"text":"Maximum distance of the sectioning valve from the heating department: 20, unit not stated in the archived text (not inferred).","evidenceIds":["e5"]}],"limitations":["The archived distance wording lacks a unit; do not infer one. Terms such as heating department (stookafdeling) and boiler room (stooklokaal) are defined in annex 1, archived only as an image.","Archived source wording only. Verify authentic publication, later amendments, effective dates, related provisions and actual applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule.","Point 4.9 transition explicitly recorded.","LR5 improvement 2026-12-16 (Opus): after two blind Opus initial reviews (run-lr5-opus-w11-763d-a and -b) the sectioning-valve requirements of the second paragraph of point 4.5.2.4 were added to the action, the gas-meter valve is now stated as an alternative that must meet the same conditions rather than as an exception, and the 75 kW and gaseous-fuel scope (points 4.5 and 4.5.2), the chapter scope (point 4.2), art. 1 and the 1 July 2022 start date were added with evidence.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from fire-safety-royal-decree-1994 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-01","evidenceIds":["e10","e12"],"note":"Start of the wording quoted in this record. Annex 7 point 4.5.2.4 and the other quoted parts of chapter 4 have their wording from the royal decree of 20 May 2022 (art. 52; annex 7, footnote 5), in force 1 July 2022. The quoted parts of art. 1 already had their wording from 4 April 2003. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8dc96bfd-17e5-4667-9bb2-f63d346f18b0

- inputSha256: `77ec86b39716773885209e2e338ce91a9154b5a39a8ac4230332e12c2897d680`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-50da9d75fd857cc05738c05e (context), fire-safety-royal-decree-1994/p-2f34daf29b79eeea15044877 (cited), fire-safety-royal-decree-1994/p-cc0fa5eed8ce0646df3db43c (context), fire-safety-royal-decree-1994/p-db365f71a2b12d78682f68e2 (context), fire-safety-royal-decree-1994/p-0d598006d532b120476fadf5 (cited), fire-safety-royal-decree-1994/p-5058ee12799d18401111187b (context), fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (context), fire-safety-royal-decree-1994/p-097bcd5d7ec882c4a7d2202b (context), fire-safety-royal-decree-1994/p-3ef6aee48e5bf3bcc7717fc2 (cited), fire-safety-royal-decree-1994/p-91b384087c9ead6fedf813f5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8dc96bfd-17e5-4667-9bb2-f63d346f18b0","kind":"threshold","title":"Parking box limited to two parking places","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-2f34daf29b79eeea15044877","quote":"De oppervlakte van een parkeerbox is beperkt tot maximaal twee parkeerplaatsen."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-2f34daf29b79eeea15044877","quote":"De parkeerboxen maken deel uit van de parkeerzones en hun hoofdactiviteit moet het parkeren van voertuigen blijven."},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0d598006d532b120476fadf5","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de parkings bedoeld in het punt 5.2.4 van de bijlagen 2/1, 3/1 et 4/1 van dit besluit."},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de op te richten gebouwen;"},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de uitbreidingen aan bestaande gebouwen maar beperkt tot het gedeelte van de uitbreiding."},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"De basisnormen zijn niet van toepassing op bestaande gebouwen."},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de hoge en middelhoge gebouwen waarvoor de bouwaanvraag werd ingediend vóór 26 mei 1995;"},{"id":"e8","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de lage gebouwen waarvoor de bouwaanvraag werd ingediend vóór 1 januari 1998."},{"id":"e9","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"(4)<KB 2022-05-20/16, art. 51, 010; Inwerkingtreding : 01-07-2022>"},{"id":"e11","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"<KB 2003-04-04/58, art. 1, 005; Inwerkingtreding : 04-04-2003>"}],"actor":{"text":"Not named in the text; the requirement concerns the design of parking boxes in a parking within chapter 3 of annex 7.","evidenceIds":["e1"]},"action":{"text":"Limit the area of a parking box to at most two parking places.","evidenceIds":["e1"]},"conditions":[{"text":"Applies only to the parkings referred to in point 5.2.4 of annexes 2/1, 3/1 and 4/1 (low, medium-high and high buildings) (annex 7 point 3.2). Point 5.2.4 of those annexes is archived only as an image, so which parkings it covers stays unknown. Parkings of industrial buildings under annex 6 are not referred to by point 3.2.","evidenceIds":["e3"]},{"text":"The annexes apply only to buildings to be constructed and to extensions of existing buildings, limited to the extension (art. 1); they do not apply to existing buildings, that is high and medium-high buildings whose building application was submitted before 26 May 1995 and low buildings whose building application was submitted before 1 January 1998.","evidenceIds":["e4","e5","e6","e7","e8"]},{"text":"Applies to parking boxes, which form part of the parking zones and whose main activity must remain the parking of vehicles (point 3.6.2, first paragraph).","evidenceIds":["e2"]}],"timing":[{"text":"Chapter 3 of annex 7 was inserted by the royal decree of 20 May 2022 (art. 51), in force from 1 July 2022. Chapter 3 itself contains no transitional provision; which buildings it governs by building application date depends on the transitional and entry-into-force rules of that decree and of annexes 2/1, 3/1 and 4/1, which are not archived, so applicability by date stays unknown.","evidenceIds":["e9"]}],"quantities":[{"text":"At most two parking places per parking box (inclusive maximum).","evidenceIds":["e1"]}],"limitations":["Split in LR5 from lk-98bdb417-219e-4e16-a98c-53cfbd27000e; passages: p-2f34daf29b79eeea15044877, p-0d598006d532b120476fadf5, p-cf0feb19503e93013f112731, p-3ef6aee48e5bf3bcc7717fc2.","Archived Dutch consolidated Royal Decree. Confirm applicable annex, classification, permit date, exclusions, referenced tables, standards and fire authority interpretation. Missing figures require authentic publication. Not a design certificate.","LR5 improvement 2026-12-16: two blind Opus initial reviews (run-lr5-opus-w11-41e4-a and -b, package lp-41e47743ede97b41b0fdd216) found that the record read as applying to every parking. Added the chapter scope of annex 7 point 3.2 (parkings referred to in point 5.2.4 of annexes 2/1, 3/1 and 4/1) and the art. 1 scope (new buildings and extensions; existing buildings excluded with their application-date cut-offs) as conditions, and the insertion of chapter 3 from 1 July 2022 as timing. Annexes 2/1, 3/1 and 4/1 are archived only as images and annex 1 (terminology) is not reproduced, so their content, the royal decree of 20 May 2022 (its own transitional rules) and any later annex version remain unknown. Under art. 2, second paragraph, a building meeting the matching specifications for a later application of the same category is presumed compliant. Regional rules may add requirements. Not a design certificate.","LR5 improvement 2026-12-16: split from the compound record lk-98bdb417-219e-4e16-a98c-53cfbd27000e, which two blind Opus initial reviews (run-lr5-opus-w11-41e4-a and -b, package lp-41e47743ede97b41b0fdd216) found joined two independently amendable requirements of annex 7 point 3.6.2; this record states the size limit of a parking box (at most two parking places). Quotations re-checked against the archived text. The original keeps its text and history.","Proposed research; independent full-context review and applicability verification remain pending. Empty claim arrays are not proof that no conditions or exceptions exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from fire-safety-royal-decree-1994 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"relationships":[{"type":"SPLIT_FROM","target":"lk-98bdb417-219e-4e16-a98c-53cfbd27000e","evidenceIds":["e1"],"note":"Atomic successor: annex 7 point 3.6.2, size limit of a parking box (at most two parking places)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-01","evidenceIds":["e9","e11"],"note":"Start of the wording quoted in this record. Annex 7 point 3.6.2 and the other quoted parts of chapter 3 have their wording from the royal decree of 20 May 2022 (art. 51; annex 7, footnote 4), in force 1 July 2022. The quoted parts of art. 1 already had their wording from 4 April 2003. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-98bdb417-219e-4e16-a98c-53cfbd27000c

- inputSha256: `ced4bab77a9f51b8a36d4a92eb8d10a395b8a9a53dd33d127205bc9f721f5131`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-9c908d86969acde3ab2424a1 (cited), fire-safety-royal-decree-1994/p-bd457bd8be7f722ea44c74fa (cited), fire-safety-royal-decree-1994/p-50da9d75fd857cc05738c05e (context), fire-safety-royal-decree-1994/p-db365f71a2b12d78682f68e2 (context), fire-safety-royal-decree-1994/p-0d598006d532b120476fadf5 (cited), fire-safety-royal-decree-1994/p-5058ee12799d18401111187b (context), fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (context), fire-safety-royal-decree-1994/p-097bcd5d7ec882c4a7d2202b (context), fire-safety-royal-decree-1994/p-3ef6aee48e5bf3bcc7717fc2 (cited), fire-safety-royal-decree-1994/p-91b384087c9ead6fedf813f5 (context), fire-safety-royal-decree-1994/p-1f82148e90e52876bb7df46f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-98bdb417-219e-4e16-a98c-53cfbd27000c","kind":"threshold","title":"Parking ventilation opening dimensions","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-bd457bd8be7f722ea44c74fa","quote":"De verluchtingsopening heeft een doorsnede van minstens 5 m2. De doorsnede van de verluchtingsopening wordt bepaald door eventuele obstructies aan de binnenkant van het afvoersysteem af te trekken, zoals bedieningen, verluchtingsluiken en schoepen."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-bd457bd8be7f722ea44c74fa","quote":"De kleinste afmeting van de verluchtingsopening is groter dan of gelijk aan dan 1 m."},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0d598006d532b120476fadf5","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de parkings bedoeld in het punt 5.2.4 van de bijlagen 2/1, 3/1 et 4/1 van dit besluit."},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de op te richten gebouwen;"},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de uitbreidingen aan bestaande gebouwen maar beperkt tot het gedeelte van de uitbreiding."},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"De basisnormen zijn niet van toepassing op bestaande gebouwen."},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de hoge en middelhoge gebouwen waarvoor de bouwaanvraag werd ingediend vóór 26 mei 1995;"},{"id":"e8","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de lage gebouwen waarvoor de bouwaanvraag werd ingediend vóór 1 januari 1998."},{"id":"e9","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"(4)<KB 2022-05-20/16, art. 51, 010; Inwerkingtreding : 01-07-2022>"},{"id":"e10","sourceId":"fire-safety-royal-decree-1994","passageId":"p-9c908d86969acde3ab2424a1","quote":"Dit beveiligingstype is slechts van toepassing op een deelcompartiment:"},{"id":"e11","sourceId":"fire-safety-royal-decree-1994","passageId":"p-9c908d86969acde3ab2424a1","quote":"a) met een oppervlakte kleiner dan of gelijk aan 1250 m2 en bovengronds;"},{"id":"e12","sourceId":"fire-safety-royal-decree-1994","passageId":"p-9c908d86969acde3ab2424a1","quote":"b) met een oppervlakte kleiner dan of gelijk aan 1250 m2 en een diepte kleiner dan of gelijk aan 7 m;"},{"id":"e13","sourceId":"fire-safety-royal-decree-1994","passageId":"p-9c908d86969acde3ab2424a1","quote":"waarvan de afstand d groter dan of gelijk is aan 0,6 D (zie plaat 7.5);"},{"id":"e14","sourceId":"fire-safety-royal-decree-1994","passageId":"p-9c908d86969acde3ab2424a1","quote":"en op voorwaarde dat de totale oppervlakte van de parking kleiner dan of gelijk is aan 60 000 m2."},{"id":"e16","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"<KB 2003-04-04/58, art. 1, 005; Inwerkingtreding : 04-04-2003>"}],"actor":{"text":"Parking designer applying the ventilation opening protection type","evidenceIds":["e1","e2"]},"action":{"text":"Provide at least 5 m2 clear cross section after deducting obstructions and a minimum opening dimension of at least 1 m.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Applies only to the parkings referred to in point 5.2.4 of annexes 2/1, 3/1 and 4/1 (low, medium-high and high buildings) (annex 7 point 3.2). Point 5.2.4 of those annexes is archived only as an image, so which parkings it covers stays unknown. Parkings of industrial buildings under annex 6 are not referred to by point 3.2.","evidenceIds":["e3"]},{"text":"The annexes apply only to buildings to be constructed and to extensions of existing buildings, limited to the extension (art. 1); they do not apply to existing buildings, that is high and medium-high buildings whose building application was submitted before 26 May 1995 and low buildings whose building application was submitted before 1 January 1998.","evidenceIds":["e4","e5","e6","e7","e8"]},{"text":"The \"Ventilatieopening\" (ventilation opening) protection type of point 3.3.6 may be used only for a subcompartment of at most 1250 m2 that is above ground or at most 7 m deep, whose distance d is at least 0.6 D (D and d as defined in point 3.3.6; plate 7.5 is an image and not archived), and only if the parking's total area is at most 60 000 m2.","evidenceIds":["e10","e11","e12","e13","e14"]}],"timing":[{"text":"Chapter 3 of annex 7 was inserted by the royal decree of 20 May 2022 (art. 51), in force from 1 July 2022. Chapter 3 itself contains no transitional provision; which buildings it governs by building application date depends on the transitional and entry-into-force rules of that decree and of annexes 2/1, 3/1 and 4/1, which are not archived, so applicability by date stays unknown.","evidenceIds":["e9"]}],"quantities":[{"text":"Clear cross-section of the ventilation opening: at least 5 m2 (inclusive), measured after deducting internal obstructions of the exhaust system such as controls, ventilation hatches and blades.","evidenceIds":["e1"]},{"text":"Smallest dimension of the ventilation opening: at least 1 m (inclusive).","evidenceIds":["e2"]}],"limitations":["Archived Dutch consolidated Royal Decree. Confirm applicable annex, classification, permit date, exclusions, referenced tables, standards and fire authority interpretation. Missing figures require authentic publication. Not a design certificate.","LR5 improvement 2026-12-16: two blind Opus initial reviews (run-lr5-opus-w11-41e4-a and -b, package lp-41e47743ede97b41b0fdd216) found that the record read as applying to every parking. Added the chapter scope of annex 7 point 3.2 (parkings referred to in point 5.2.4 of annexes 2/1, 3/1 and 4/1) and the art. 1 scope (new buildings and extensions; existing buildings excluded with their application-date cut-offs) as conditions, and the insertion of chapter 3 from 1 July 2022 as timing. Annexes 2/1, 3/1 and 4/1 are archived only as images and annex 1 (terminology) is not reproduced, so their content, the royal decree of 20 May 2022 (its own transitional rules) and any later annex version remain unknown. Under art. 2, second paragraph, a building meeting the matching specifications for a later application of the same category is presumed compliant. Regional rules may add requirements. Not a design certificate. The quantities and the point 3.3.6 eligibility limits of the ventilation-opening type are now stated explicitly.","Proposed research; independent full-context review and applicability verification remain pending. Empty claim arrays are not proof that no conditions or exceptions exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from fire-safety-royal-decree-1994 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-01","evidenceIds":["e9","e16"],"note":"Start of the wording quoted in this record. Annex 7 point 3.3.6 and the other quoted parts of chapter 3 have their wording from the royal decree of 20 May 2022 (art. 51; annex 7, footnote 4), in force 1 July 2022. The quoted parts of art. 1 already had their wording from 4 April 2003. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-98bdb417-219e-4e16-a98c-53cfbd27000d

- inputSha256: `ca55260cffc2cd9f83045b7ec80aa65067a13225a7571f10e6ae7df7458edc79`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-bd457bd8be7f722ea44c74fa (context), fire-safety-royal-decree-1994/p-50da9d75fd857cc05738c05e (cited), fire-safety-royal-decree-1994/p-2f34daf29b79eeea15044877 (context), fire-safety-royal-decree-1994/p-db365f71a2b12d78682f68e2 (context), fire-safety-royal-decree-1994/p-0d598006d532b120476fadf5 (cited), fire-safety-royal-decree-1994/p-5058ee12799d18401111187b (context), fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (context), fire-safety-royal-decree-1994/p-097bcd5d7ec882c4a7d2202b (context), fire-safety-royal-decree-1994/p-3ef6aee48e5bf3bcc7717fc2 (cited), fire-safety-royal-decree-1994/p-91b384087c9ead6fedf813f5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-98bdb417-219e-4e16-a98c-53cfbd27000d","kind":"exception","title":"Parking hose reel exception for sprinkler protection","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-50da9d75fd857cc05738c05e","quote":"In afwijking van het punt 6.8.5.3 van de bijlagen 2/1, 3/1 en 4/1 is voor de parkeerbouwlagen uitgerust met een sprinklerinstallatie geen enkele muurhaspel vereist. De specifieke eisen voor muurhydranten blijven van toepassing."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0d598006d532b120476fadf5","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de parkings bedoeld in het punt 5.2.4 van de bijlagen 2/1, 3/1 et 4/1 van dit besluit."},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de op te richten gebouwen;"},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de uitbreidingen aan bestaande gebouwen maar beperkt tot het gedeelte van de uitbreiding."},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"De basisnormen zijn niet van toepassing op bestaande gebouwen."},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de hoge en middelhoge gebouwen waarvoor de bouwaanvraag werd ingediend vóór 26 mei 1995;"},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de lage gebouwen waarvoor de bouwaanvraag werd ingediend vóór 1 januari 1998."},{"id":"e8","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"(4)<KB 2022-05-20/16, art. 51, 010; Inwerkingtreding : 01-07-2022>"},{"id":"e10","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"<KB 2003-04-04/58, art. 1, 005; Inwerkingtreding : 04-04-2003>"}],"actor":{"text":"Parking fire protection designer","evidenceIds":["e1"]},"action":{"text":"By derogation from point 6.8.5.3 of annexes 2/1, 3/1 and 4/1, no wall-mounted hose reel is required for parking floors equipped with a sprinkler installation; the specific requirements for wall hydrants continue to apply.","evidenceIds":["e1"]},"conditions":[{"text":"Applies only to the parkings referred to in point 5.2.4 of annexes 2/1, 3/1 and 4/1 (low, medium-high and high buildings) (annex 7 point 3.2). Point 5.2.4 of those annexes is archived only as an image, so which parkings it covers stays unknown. Parkings of industrial buildings under annex 6 are not referred to by point 3.2.","evidenceIds":["e2"]},{"text":"The annexes apply only to buildings to be constructed and to extensions of existing buildings, limited to the extension (art. 1); they do not apply to existing buildings, that is high and medium-high buildings whose building application was submitted before 26 May 1995 and low buildings whose building application was submitted before 1 January 1998.","evidenceIds":["e3","e4","e5","e6","e7"]}],"timing":[{"text":"Chapter 3 of annex 7 was inserted by the royal decree of 20 May 2022 (art. 51), in force from 1 July 2022. Chapter 3 itself contains no transitional provision; which buildings it governs by building application date depends on the transitional and entry-into-force rules of that decree and of annexes 2/1, 3/1 and 4/1, which are not archived, so applicability by date stays unknown.","evidenceIds":["e8"]}],"limitations":["Archived Dutch consolidated Royal Decree. Confirm applicable annex, classification, permit date, exclusions, referenced tables, standards and fire authority interpretation. Missing figures require authentic publication. Not a design certificate.","LR5 improvement 2026-12-16: two blind Opus initial reviews (run-lr5-opus-w11-41e4-a and -b, package lp-41e47743ede97b41b0fdd216) found that the record read as applying to every parking. Added the chapter scope of annex 7 point 3.2 (parkings referred to in point 5.2.4 of annexes 2/1, 3/1 and 4/1) and the art. 1 scope (new buildings and extensions; existing buildings excluded with their application-date cut-offs) as conditions, and the insertion of chapter 3 from 1 July 2022 as timing. Annexes 2/1, 3/1 and 4/1 are archived only as images and annex 1 (terminology) is not reproduced, so their content, the royal decree of 20 May 2022 (its own transitional rules) and any later annex version remain unknown. Under art. 2, second paragraph, a building meeting the matching specifications for a later application of the same category is presumed compliant. Regional rules may add requirements. Not a design certificate. The derogated provision, point 6.8.5.3 of annexes 2/1, 3/1 and 4/1, is now named in the action and recorded as an unresolved EXCEPTION_TO reference because its text is not archived.","Proposed research; independent full-context review and applicability verification remain pending. Empty claim arrays are not proof that no conditions or exceptions exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from fire-safety-royal-decree-1994 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"unresolvedReferences":[{"type":"EXCEPTION_TO","citation":"Point 6.8.5.3 of annexes 2/1, 3/1 and 4/1 to the royal decree of 7 July 1994 (hose-reel requirement)","evidenceIds":["e1"],"sourceId":"fire-safety-royal-decree-1994","note":"Annexes 2/1, 3/1 and 4/1 are archived only as images; the content of the derogated point 6.8.5.3 is unknown and no proposition records it."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-01","evidenceIds":["e8","e10"],"note":"Start of the wording quoted in this record. Annex 7 point 3.4 and the other quoted parts of chapter 3 have their wording from the royal decree of 20 May 2022 (art. 51; annex 7, footnote 4), in force 1 July 2022. The quoted parts of art. 1 already had their wording from 4 April 2003. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-98bdb417-219e-4e16-a98c-53cfbd27000f

- inputSha256: `85758367e419239426adc188957b54f8c9e4a430185984a422343d7de5521e58`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-2f34daf29b79eeea15044877 (context), fire-safety-royal-decree-1994/p-cc0fa5eed8ce0646df3db43c (cited), fire-safety-royal-decree-1994/p-6b95eb3db7ca40a567fe7f07 (cited), fire-safety-royal-decree-1994/p-b9dca0cac0892553208bed84 (context), fire-safety-royal-decree-1994/p-db365f71a2b12d78682f68e2 (context), fire-safety-royal-decree-1994/p-0d598006d532b120476fadf5 (cited), fire-safety-royal-decree-1994/p-5058ee12799d18401111187b (context), fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (context), fire-safety-royal-decree-1994/p-097bcd5d7ec882c4a7d2202b (context), fire-safety-royal-decree-1994/p-3ef6aee48e5bf3bcc7717fc2 (cited), fire-safety-royal-decree-1994/p-91b384087c9ead6fedf813f5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-98bdb417-219e-4e16-a98c-53cfbd27000f","kind":"obligation","title":"Parking floor minimum exit count","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cc0fa5eed8ce0646df3db43c","quote":"minstens twee uitgangen"},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-6b95eb3db7ca40a567fe7f07","quote":"enkele uitgang per parkeerbouwlaag voldoende"},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-6b95eb3db7ca40a567fe7f07","quote":"de parking zich in de hoogte uitstrekt over maximum twee bouwlagen"},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-6b95eb3db7ca40a567fe7f07","quote":"ondergronds bevindt op een diepte groter dan 7 m of bovengronds hoger dan 7 m"},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-6b95eb3db7ca40a567fe7f07","quote":"15m bevindt van de toegang tot de evacuatieweg die naar de uitgang leidt"},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-6b95eb3db7ca40a567fe7f07","quote":"30m van de toegang tot de uitgang bevindt"},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0d598006d532b120476fadf5","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de parkings bedoeld in het punt 5.2.4 van de bijlagen 2/1, 3/1 et 4/1 van dit besluit."},{"id":"e8","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de op te richten gebouwen;"},{"id":"e9","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de uitbreidingen aan bestaande gebouwen maar beperkt tot het gedeelte van de uitbreiding."},{"id":"e10","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"De basisnormen zijn niet van toepassing op bestaande gebouwen."},{"id":"e11","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de hoge en middelhoge gebouwen waarvoor de bouwaanvraag werd ingediend vóór 26 mei 1995;"},{"id":"e12","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de lage gebouwen waarvoor de bouwaanvraag werd ingediend vóór 1 januari 1998."},{"id":"e13","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"(4)<KB 2022-05-20/16, art. 51, 010; Inwerkingtreding : 01-07-2022>"},{"id":"e15","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"<KB 2003-04-04/58, art. 1, 005; Inwerkingtreding : 04-04-2003>"}],"actor":{"text":"Parking evacuation designer","evidenceIds":["e1"]},"action":{"text":"Provide at least two exits per parking floor, subject to the separate conditional single-exit derogation.","evidenceIds":["e1"]},"conditions":[{"text":"Applies only to the parkings referred to in point 5.2.4 of annexes 2/1, 3/1 and 4/1 (low, medium-high and high buildings) (annex 7 point 3.2). Point 5.2.4 of those annexes is archived only as an image, so which parkings it covers stays unknown. Parkings of industrial buildings under annex 6 are not referred to by point 3.2.","evidenceIds":["e7"]},{"text":"The annexes apply only to buildings to be constructed and to extensions of existing buildings, limited to the extension (art. 1); they do not apply to existing buildings, that is high and medium-high buildings whose building application was submitted before 26 May 1995 and low buildings whose building application was submitted before 1 January 1998.","evidenceIds":["e8","e9","e10","e11","e12"]}],"exceptions":[{"text":"One exit per parking floor suffices only if the parking spans at most two floors; neither is more than 7 m below or above ground; every point is within 15 m of access to an evacuation route leading to the exit and within 30 m of access to the exit.","evidenceIds":["e2","e3","e4","e5","e6"]}],"timing":[{"text":"Chapter 3 of annex 7 was inserted by the royal decree of 20 May 2022 (art. 51), in force from 1 July 2022. Chapter 3 itself contains no transitional provision; which buildings it governs by building application date depends on the transitional and entry-into-force rules of that decree and of annexes 2/1, 3/1 and 4/1, which are not archived, so applicability by date stays unknown.","evidenceIds":["e13"]}],"limitations":["Archived Dutch consolidated Royal Decree. Confirm applicable annex, classification, permit date, exclusions, referenced tables, standards and fire authority interpretation. Missing figures require authentic publication. Not a design certificate.","Read Annex 7 points 3.2 and 3.7.1–3.7.3 together; the single-exit derogation is cumulative. Establish the applicable permit regime, relevant annex and height/depth reference before applying it.","LR5 improvement 2026-12-16: two blind Opus initial reviews (run-lr5-opus-w11-41e4-a and -b, package lp-41e47743ede97b41b0fdd216) found that the record read as applying to every parking. Added the chapter scope of annex 7 point 3.2 (parkings referred to in point 5.2.4 of annexes 2/1, 3/1 and 4/1) and the art. 1 scope (new buildings and extensions; existing buildings excluded with their application-date cut-offs) as conditions, and the insertion of chapter 3 from 1 July 2022 as timing. Annexes 2/1, 3/1 and 4/1 are archived only as images and annex 1 (terminology) is not reproduced, so their content, the royal decree of 20 May 2022 (its own transitional rules) and any later annex version remain unknown. Under art. 2, second paragraph, a building meeting the matching specifications for a later application of the same category is presumed compliant. Regional rules may add requirements. Not a design certificate.","Proposed research; independent full-context review and applicability verification remain pending. Empty claim arrays are not proof that no conditions or exceptions exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from fire-safety-royal-decree-1994 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-01","evidenceIds":["e13","e15"],"note":"Start of the wording quoted in this record. Annex 7 point 3.7 and the other quoted parts of chapter 3 have their wording from the royal decree of 20 May 2022 (art. 51; annex 7, footnote 4), in force 1 July 2022. The quoted parts of art. 1 already had their wording from 4 April 2003. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-98bdb417-219e-4e16-a98c-53cfbd270010

- inputSha256: `ab38a17c79133a92cc794cc8854e9bd173caa1fd88c8f1878f83651551b55266`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-cc0fa5eed8ce0646df3db43c (context), fire-safety-royal-decree-1994/p-6b95eb3db7ca40a567fe7f07 (cited), fire-safety-royal-decree-1994/p-b9dca0cac0892553208bed84 (context), fire-safety-royal-decree-1994/p-db365f71a2b12d78682f68e2 (context), fire-safety-royal-decree-1994/p-0d598006d532b120476fadf5 (cited), fire-safety-royal-decree-1994/p-5058ee12799d18401111187b (context), fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (context), fire-safety-royal-decree-1994/p-097bcd5d7ec882c4a7d2202b (context), fire-safety-royal-decree-1994/p-3ef6aee48e5bf3bcc7717fc2 (cited), fire-safety-royal-decree-1994/p-91b384087c9ead6fedf813f5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-98bdb417-219e-4e16-a98c-53cfbd270010","kind":"threshold","title":"Parking evacuation minimum useful widths","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-6b95eb3db7ca40a567fe7f07","quote":"De nuttige breedte van de evacuatiewegen, vluchtterrassen, uitgangen en hun toegangs-, uitgangs- of doorgangsdeuren bedraagt ten minste 0,80 m voor de evacuatiewegen, de uitgangen en de deuren en ten minste 0,60 m voor de vluchtterrassen."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0d598006d532b120476fadf5","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de parkings bedoeld in het punt 5.2.4 van de bijlagen 2/1, 3/1 et 4/1 van dit besluit."},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de op te richten gebouwen;"},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de uitbreidingen aan bestaande gebouwen maar beperkt tot het gedeelte van de uitbreiding."},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"De basisnormen zijn niet van toepassing op bestaande gebouwen."},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de hoge en middelhoge gebouwen waarvoor de bouwaanvraag werd ingediend vóór 26 mei 1995;"},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de lage gebouwen waarvoor de bouwaanvraag werd ingediend vóór 1 januari 1998."},{"id":"e8","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"(4)<KB 2022-05-20/16, art. 51, 010; Inwerkingtreding : 01-07-2022>"},{"id":"e10","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"<KB 2003-04-04/58, art. 1, 005; Inwerkingtreding : 04-04-2003>"}],"actor":{"text":"Parking evacuation designer","evidenceIds":["e1"]},"action":{"text":"Provide at least 0.80 m useful width for evacuation routes, exits and doors and at least 0.60 m for escape terraces.","evidenceIds":["e1"]},"conditions":[{"text":"Applies only to the parkings referred to in point 5.2.4 of annexes 2/1, 3/1 and 4/1 (low, medium-high and high buildings) (annex 7 point 3.2). Point 5.2.4 of those annexes is archived only as an image, so which parkings it covers stays unknown. Parkings of industrial buildings under annex 6 are not referred to by point 3.2.","evidenceIds":["e2"]},{"text":"The annexes apply only to buildings to be constructed and to extensions of existing buildings, limited to the extension (art. 1); they do not apply to existing buildings, that is high and medium-high buildings whose building application was submitted before 26 May 1995 and low buildings whose building application was submitted before 1 January 1998.","evidenceIds":["e3","e4","e5","e6","e7"]}],"timing":[{"text":"Chapter 3 of annex 7 was inserted by the royal decree of 20 May 2022 (art. 51), in force from 1 July 2022. Chapter 3 itself contains no transitional provision; which buildings it governs by building application date depends on the transitional and entry-into-force rules of that decree and of annexes 2/1, 3/1 and 4/1, which are not archived, so applicability by date stays unknown.","evidenceIds":["e8"]}],"limitations":["Archived Dutch consolidated Royal Decree. Confirm applicable annex, classification, permit date, exclusions, referenced tables, standards and fire authority interpretation. Missing figures require authentic publication. Not a design certificate.","LR5 improvement 2026-12-16: two blind Opus initial reviews (run-lr5-opus-w11-41e4-a and -b, package lp-41e47743ede97b41b0fdd216) found that the record read as applying to every parking. Added the chapter scope of annex 7 point 3.2 (parkings referred to in point 5.2.4 of annexes 2/1, 3/1 and 4/1) and the art. 1 scope (new buildings and extensions; existing buildings excluded with their application-date cut-offs) as conditions, and the insertion of chapter 3 from 1 July 2022 as timing. Annexes 2/1, 3/1 and 4/1 are archived only as images and annex 1 (terminology) is not reproduced, so their content, the royal decree of 20 May 2022 (its own transitional rules) and any later annex version remain unknown. Under art. 2, second paragraph, a building meeting the matching specifications for a later application of the same category is presumed compliant. Regional rules may add requirements. Not a design certificate. Point 3.7.4 also makes the evacuation routes of a parking subject to point 4.4 of annexes 2/1, 3/1 and 4/1 (not archived), so any further width rule there is unknown.","Proposed research; independent full-context review and applicability verification remain pending. Empty claim arrays are not proof that no conditions or exceptions exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from fire-safety-royal-decree-1994 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-01","evidenceIds":["e8","e10"],"note":"Start of the wording quoted in this record. Annex 7 point 3.7.5 and the other quoted parts of chapter 3 have their wording from the royal decree of 20 May 2022 (art. 51; annex 7, footnote 4), in force 1 July 2022. The quoted parts of art. 1 already had their wording from 4 April 2003. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-98bdb417-219e-4e16-a98c-53cfbd270011

- inputSha256: `8f5f7ecd4e648ed977600feb97ae786ac8a2b44009f85d985e34b2f26804815e`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-6b95eb3db7ca40a567fe7f07 (context), fire-safety-royal-decree-1994/p-b9dca0cac0892553208bed84 (cited), fire-safety-royal-decree-1994/p-3263ada213a4e01118f846d1 (context), fire-safety-royal-decree-1994/p-db365f71a2b12d78682f68e2 (context), fire-safety-royal-decree-1994/p-0d598006d532b120476fadf5 (cited), fire-safety-royal-decree-1994/p-5058ee12799d18401111187b (context), fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (context), fire-safety-royal-decree-1994/p-097bcd5d7ec882c4a7d2202b (context), fire-safety-royal-decree-1994/p-3ef6aee48e5bf3bcc7717fc2 (cited), fire-safety-royal-decree-1994/p-91b384087c9ead6fedf813f5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-98bdb417-219e-4e16-a98c-53cfbd270011","kind":"obligation","title":"Fire-service access for sprinkler-protected parking","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-b9dca0cac0892553208bed84","quote":"3.8.1.2 Beveiligingstype \"Sprinkler\""},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-b9dca0cac0892553208bed84","quote":"- ofwel via een helling zonder parkeerzones voor voertuigen;"},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-b9dca0cac0892553208bed84","quote":"- ofwel via een uitgang van de parking (cf. punt 3.7.1);"},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-b9dca0cac0892553208bed84","quote":"- ofwel rechtstreeks vanaf de ingang van de parking bestemd voor de tussenkomst van de brandweer (cf. punt 7.2 van de bijlage 1)."},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-b9dca0cac0892553208bed84","quote":"Ter hoogte van het getroffen deelcompartiment moet de toegang tot dit deelcompartiment vanaf deze helling, de uitgang van de parking of de ingang van de parking bestemd voor de tussenkomst van de brandweer rechtstreeks zijn."},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0d598006d532b120476fadf5","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de parkings bedoeld in het punt 5.2.4 van de bijlagen 2/1, 3/1 et 4/1 van dit besluit."},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de op te richten gebouwen;"},{"id":"e8","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de uitbreidingen aan bestaande gebouwen maar beperkt tot het gedeelte van de uitbreiding."},{"id":"e9","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"De basisnormen zijn niet van toepassing op bestaande gebouwen."},{"id":"e10","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de hoge en middelhoge gebouwen waarvoor de bouwaanvraag werd ingediend vóór 26 mei 1995;"},{"id":"e11","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de lage gebouwen waarvoor de bouwaanvraag werd ingediend vóór 1 januari 1998."},{"id":"e12","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"(4)<KB 2022-05-20/16, art. 51, 010; Inwerkingtreding : 01-07-2022>"},{"id":"e14","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"<KB 2003-04-04/58, art. 1, 005; Inwerkingtreding : 04-04-2003>"}],"actor":{"text":"Parking designer using sprinkler protection type","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"Provide fire-service intervention via a ramp without parking spaces, a parking exit or the designated fire-service entrance; access from the selected route to the affected subcompartment must be direct.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Applies only to the parkings referred to in point 5.2.4 of annexes 2/1, 3/1 and 4/1 (low, medium-high and high buildings) (annex 7 point 3.2). Point 5.2.4 of those annexes is archived only as an image, so which parkings it covers stays unknown. Parkings of industrial buildings under annex 6 are not referred to by point 3.2.","evidenceIds":["e6"]},{"text":"The annexes apply only to buildings to be constructed and to extensions of existing buildings, limited to the extension (art. 1); they do not apply to existing buildings, that is high and medium-high buildings whose building application was submitted before 26 May 1995 and low buildings whose building application was submitted before 1 January 1998.","evidenceIds":["e7","e8","e9","e10","e11"]},{"text":"The parking floor uses the \"Sprinkler\" protection type (point 3.8.1.2); other protection types have their own intervention-route rules in points 3.8.1.1, 3.8.1.3 and 3.8.1.4.","evidenceIds":["e1"]}],"timing":[{"text":"Chapter 3 of annex 7 was inserted by the royal decree of 20 May 2022 (art. 51), in force from 1 July 2022. Chapter 3 itself contains no transitional provision; which buildings it governs by building application date depends on the transitional and entry-into-force rules of that decree and of annexes 2/1, 3/1 and 4/1, which are not archived, so applicability by date stays unknown.","evidenceIds":["e12"]}],"limitations":["Archived Dutch consolidated Royal Decree. Confirm applicable annex, classification, permit date, exclusions, referenced tables, standards and fire authority interpretation. Missing figures require authentic publication. Not a design certificate.","LR5 improvement 2026-12-16: two blind Opus initial reviews (run-lr5-opus-w11-41e4-a and -b, package lp-41e47743ede97b41b0fdd216) found that the record read as applying to every parking. Added the chapter scope of annex 7 point 3.2 (parkings referred to in point 5.2.4 of annexes 2/1, 3/1 and 4/1) and the art. 1 scope (new buildings and extensions; existing buildings excluded with their application-date cut-offs) as conditions, and the insertion of chapter 3 from 1 July 2022 as timing. Annexes 2/1, 3/1 and 4/1 are archived only as images and annex 1 (terminology) is not reproduced, so their content, the royal decree of 20 May 2022 (its own transitional rules) and any later annex version remain unknown. Under art. 2, second paragraph, a building meeting the matching specifications for a later application of the same category is presumed compliant. Regional rules may add requirements. Not a design certificate.","Proposed research; independent full-context review and applicability verification remain pending. Empty claim arrays are not proof that no conditions or exceptions exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from fire-safety-royal-decree-1994 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-01","evidenceIds":["e12","e14"],"note":"Start of the wording quoted in this record. Annex 7 point 3.8.1.2 and the other quoted parts of chapter 3 have their wording from the royal decree of 20 May 2022 (art. 51; annex 7, footnote 4), in force 1 July 2022. The quoted parts of art. 1 already had their wording from 4 April 2003. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ac81ed72-edfd-432d-9177-a8d669016410

- inputSha256: `219ba86a6958b32a13c274eef56ca55868d4a93275a66812588d4047a7e87fae`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-082e6dc951e2d2aeb52b2e28 (context), employment-contracts-act-1978/p-eca1716041c4fb19970a9bd4 (cited), employment-contracts-act-1978/p-2b10fc13a6f64d1d363ca44e (context), employment-contracts-act-1978/p-ddc45b91d0859e2734a95fd5 (context), employment-contracts-act-1978/p-64839e5c2bc0c718cd0ff6dd (cited), employment-contracts-act-1978/p-07f0e0b3e3757836f9cc3007 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ac81ed72-edfd-432d-9177-a8d669016410","kind":"financial","title":"Art. 29 temporary-unemployment supplement: EUR 5 a day (index-linked) per day covered by a temporary-unemployment benefit, except force majeure, from the first day for a monthly wage not above the art. 29 threshold (EUR 4,000, adjusted yearly under art. 131) and from the 27th day otherwise, paid by the employer in addition to the art. 51, § 8 and art. 77/4, § 7 supplements unless a fund or an equivalent wage-percentage agreement covers it","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-eca1716041c4fb19970a9bd4","quote":"met uitzondering van de schorsing van de uitvoering van de arbeidsovereenkomst wegens overmacht"},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-eca1716041c4fb19970a9bd4","quote":"heeft de werknemer waarvan het maandloon niet hoger is dan 4.000 euro, voor iedere dag die wordt gedekt door een tijdelijke werkloosheidsuitkering, recht op een toeslag van 5 euro"},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-eca1716041c4fb19970a9bd4","quote":"meer dan 26 dagen tijdelijke werkloosheid telt"},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-eca1716041c4fb19970a9bd4","quote":"Het bedrag van de in het eerste lid bedoelde toeslag is gekoppeld aan de spilindex geldend op 1 januari 2024"},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-eca1716041c4fb19970a9bd4","quote":"De werkgever is ertoe gehouden deze toeslag te betalen, tenzij de betaling daarvan door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst ten laste wordt gelegd van het Fonds voor Bestaanszekerheid."},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-eca1716041c4fb19970a9bd4","quote":"De werkgever is er niet toe gehouden deze toeslag te betalen indien de werknemer de toepassing geniet van een collectieve arbeidsovereenkomst"},{"id":"e7","sourceId":"employment-contracts-act-1978","passageId":"p-eca1716041c4fb19970a9bd4","quote":"(1)<W 2023-11-05/04, art. 21, 113; Inwerkingtreding : 01-01-2024>"},{"id":"e8","sourceId":"employment-contracts-act-1978","passageId":"p-eca1716041c4fb19970a9bd4","quote":"dit onverminderd de wettelijke of conventionele supplementen bedoeld in artikel 51, � 8, en artikel 77/4"},{"id":"e9","sourceId":"employment-contracts-act-1978","passageId":"p-eca1716041c4fb19970a9bd4","quote":"en dit voor elke dag gedekt door een tijdelijke werkloosheidsuitkering vanaf de 27e dag"},{"id":"e10","sourceId":"employment-contracts-act-1978","passageId":"p-eca1716041c4fb19970a9bd4","quote":"de dagen tijdelijke werkloosheid wegens overmacht buiten beschouwing gelaten."},{"id":"e11","sourceId":"employment-contracts-act-1978","passageId":"p-eca1716041c4fb19970a9bd4","quote":"en alleen voor zover dit percentage de werknemer een bedrag waarborgt dat ten minste gelijkwaardig is aan datgene waarop hij krachtens het eerste lid recht zou hebben."},{"id":"e12","sourceId":"employment-contracts-act-1978","passageId":"p-64839e5c2bc0c718cd0ff6dd","quote":"de loonbedragen bepaald bij de artikelen 22bis, [3 29,]3"},{"id":"e13","sourceId":"employment-contracts-act-1978","passageId":"p-64839e5c2bc0c718cd0ff6dd","quote":"aangepast aan het indexcijfer van de conventionele lonen voor bedienden van het derde trimester overeenkomstig de volgende formule"},{"id":"e14","sourceId":"employment-contracts-act-1978","passageId":"p-64839e5c2bc0c718cd0ff6dd","quote":"De nieuwe bedragen worden in het Belgisch Staatsblad bekendgemaakt. Zij treden in werking op 1 januari van het jaar dat volgt op dat van hun aanpassing."},{"id":"e15","sourceId":"employment-contracts-act-1978","passageId":"p-64839e5c2bc0c718cd0ff6dd","quote":"(3)<W 2023-11-05/04, art. 22, 113; Inwerkingtreding : 01-01-2024>"},{"id":"e16","sourceId":"employment-contracts-act-1978","passageId":"p-eca1716041c4fb19970a9bd4","quote":"(2)<W 2023-12-22/06, art. 100, 112; Inwerkingtreding : 01-01-2024>"},{"id":"e17","sourceId":"employment-contracts-act-1978","passageId":"p-eca1716041c4fb19970a9bd4","quote":"(3)<W 2023-12-22/06, art. 101, 112; Inwerkingtreding : 01-01-2024>"}],"actor":{"text":"Employer of a worker whose employment contract is suspended and who is entitled to temporary-unemployment benefits, except where the suspension is due to force majeure.","evidenceIds":["e1","e5"]},"action":{"text":"Must pay the worker a supplement for each day covered by a temporary-unemployment benefit, in addition to (without prejudice to) the statutory or agreed supplements of art. 51, § 8 and art. 77/4, § 7.","evidenceIds":["e2","e5","e8"]},"conditions":[{"text":"Monthly wage not above the art. 29 threshold: the supplement is due for every covered day.","evidenceIds":["e2"]},{"text":"Monthly wage above the threshold: the supplement is due only once the worker counts more than 26 days of temporary unemployment with the same employer in the same year, and then for each covered day from the 27th day; days of temporary unemployment for force majeure are left out of the count.","evidenceIds":["e3","e9","e10"]}],"exceptions":[{"text":"Not for suspension of the contract due to force majeure.","evidenceIds":["e1"]},{"text":"The employer does not pay it if a collective agreement made generally binding by the King charges the payment to the subsistence-security fund.","evidenceIds":["e5"]},{"text":"The employer does not pay it if the worker is covered by a collective agreement that guarantees him, during temporary unemployment, a percentage of his wage, and only insofar as that percentage guarantees an amount at least equivalent to what he would receive under the first paragraph.","evidenceIds":["e6","e11"]}],"timing":[{"text":"Art. 29 in its current wording in force from 1 January 2024 (Act of 5 November 2023, art. 21; Act of 22 December 2023, arts. 100 and 101); its inclusion in the yearly adjustment of art. 131 also applies from 1 January 2024.","evidenceIds":["e7","e16","e17","e15"]}],"quantities":[{"text":"Supplement: EUR 5 per covered day, linked to the pivot index in force on 1 January 2024 and raised or lowered under the Act of 2 August 1971; the indexed amount is not in an archived legal text and is unknown here.","evidenceIds":["e2","e4"]},{"text":"Wage threshold: EUR 4,000 a month as written in art. 29. Under art. 131, the wage amounts of art. 29 are adjusted each year to the index of agreed wages for white-collar employees of the third quarter by the formula set there; the new amounts are published in the Belgian Official Gazette and apply from 1 January of the following year. The adjusted amount for the current year is not archived as a legal text and is unknown here (see limitations for the guidance figure).","evidenceIds":["e2","e12","e13","e14"]}],"limitations":["Research package rq-5a14abf0831c6c1f48774f3c820fd756; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted. The archived HTML renders legacy-encoded characters as U+FFFD; quotes avoid or keep them.","Guidance, not law: an FPS Employment news item (fod-waso-employment-contracts-amounts-2026-01-01, published 24 November 2025) says the monthly wage threshold of art. 29 is EUR 4,284 from 1 January 2026, citing a Gazette publication of 13 November 2025 that is not archived. Until that publication is archived the figure is guidance; Flie must not apply it as a legal threshold.","For PC 124: the agreement of 5 February 2026 on supplementary unemployment allowances and the statutory allowance (made generally binding by royal decree of 22 October 2026, published 12 November 2026; agreement in force from 1 October 2025 to 30 September 2027, while under art. 32 of the Act of 5 December 1968 the binding effect cannot go back more than one year before publication) charges to Constructiv only the statutory allowance of art. 51, § 8 and pays fixed daily allowances; it does not mention the art. 29 supplement and is not a wage-percentage agreement in the sense of art. 29, fourth paragraph. Whether another generally binding agreement charges the art. 29 supplement to Constructiv is unknown; the PC 126 notice of 2026 lists a sectoral takeover for that sector only.","No executable rule; empty collections do not imply absence.","LR5 improvement 2026-12-16: an earlier GPT-6.2 review (gpt62-pr328-review-20261215) found that the EUR 4,000 threshold was presented as operative without its yearly adjustment and that the cumulation with the art. 51, § 8 and art. 77/4, § 7 supplements was missing; the blind Opus reviews of package lp-f865967f4651dfbbe0842294 raised the cumulation and the archived PC 124 agreement. Verified in art. 29 and art. 131 of the archived Act and in the PC 124 agreement; the action now states the cumulation, the threshold quantity cites the art. 131 adjustment, the wage-percentage exception states its equivalence condition, and the PC 124 limitation reports what the archived agreement says."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e7","e16","e17","e15"],"note":"Start of the wording quoted in this record: the date that Justel shows for Art. 29 and for its inclusion in the yearly adjustment of Art. 131. The change of Art. 131 on 1 April 2025 concerns only the budget of art. 39ter and is not quoted."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e0725af2-ec2d-4281-a50c-d75289a66a8b

- inputSha256: `03a9aa926abaece5b86ca77917a1ee8a748a0b93643f55fb1843a74c8cdf4f87`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-04f1b9c25fbed2fedd643c08 (context), economic-law-code-2013/p-53853f18702b433692b4f396 (cited), economic-law-code-2013/p-fe2aa6032ca0a5d40d3e9fea (cited), economic-law-code-2013/p-e71d14f5ec1be8e895f603a2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e0725af2-ec2d-4281-a50c-d75289a66a8b","kind":"exception","title":"No withdrawal from a distance contract for, among others, fully performed services started with express consent and acknowledgement, goods made to the consumer's specifications and urgent repairs or maintenance the consumer asked the enterprise to come and carry out (Code of Economic Law art. VI.53)","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-53853f18702b433692b4f396","quote":"De consument kan het herroepingsrecht waarin artikel VI.47 voorziet niet uitoefenen voor"},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-53853f18702b433692b4f396","quote":"dienstenovereenkomsten na volledige uitvoering van de dienst maar, als de overeenkomst voor de consument een betalingsverplichting inhoudt, enkel als de uitvoering is begonnen met de voorafgaande uitdrukkelijke toestemming van de consument"},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-53853f18702b433692b4f396","quote":"de levering van volgens specificaties van de consument vervaardigde goederen, of die duidelijk voor een specifieke persoon bestemd zijn"},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-53853f18702b433692b4f396","quote":"overeenkomsten waarbij de consument de onderneming specifiek verzocht heeft hem te bezoeken om daar dringende herstellingen of onderhoud te verrichten"},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-53853f18702b433692b4f396","quote":"is het herroepingsrecht op die aanvullende diensten of goederen van toepassing"},{"id":"e6","sourceId":"economic-law-code-2013","passageId":"p-53853f18702b433692b4f396","quote":"de levering van goederen die na levering door hun aard onherroepelijk vermengd zijn met andere producten"},{"id":"e7","sourceId":"economic-law-code-2013","passageId":"p-53853f18702b433692b4f396","quote":"en mits de consument heeft erkend dat hij zijn herroepingsrecht verliest zodra de onderneming de overeenkomst volledig heeft uitgevoerd"},{"id":"e9","sourceId":"economic-law-code-2013","passageId":"p-fe2aa6032ca0a5d40d3e9fea","quote":"(3)<W 2022-05-08/01, art. 21, 107; Inwerkingtreding : 28-05-2022>"}],"actor":{"text":"A consumer who concluded a distance contract.","evidenceIds":["e1"]},"action":{"text":"Cannot exercise the art. VI.47 withdrawal right for the excluded contracts, including (1°) service contracts after full performance where performance began with prior express consent and acknowledgement, (3°) goods made to the consumer's specifications or clearly personalised, (6°) goods inseparably mixed with other items after delivery and (8°) urgent repairs or maintenance the consumer specifically asked the enterprise to visit for.","evidenceIds":["e1","e2","e3","e4","e6","e7"]},"exceptions":[{"text":"For urgent repairs, the withdrawal right still applies to additional services the consumer did not explicitly ask for and to goods other than replacement parts necessarily used.","evidenceIds":["e5"]}],"limitations":["Research package rq-a0702336f78a383a6fcf66dec7af46cf. Only the items relevant to construction work are summarised; items 2, 4, 5, 7 and 9 to 14 were read. Unlike art. VI.73 14° for off-premises contracts, the archived art. VI.53 list contains no item on the construction of new buildings or substantial conversion; whether such contracts are excluded from the distance-contract chapter elsewhere (for example in its scope article) was not found in the passages read.","Definition of goods made to the consumer's specifications: art. I.8 30° (goods not prefabricated and made on the basis of the consumer's individual choice), read as context in p-8a6dc9d49d3bff09a1971de9 but not cited.","For Flie: an urgent repair work order requested by a private customer could record that the customer asked for the visit, and mark extra work not requested; the company decides whether an exception applies.","Applies to contracts between an enterprise and a consumer; the definitions of consumer, enterprise and product (art. I.1) and the Book VI definitions (art. I.8) were not re-read in full for this batch, so whether a given customer (for example a private homeowner acting partly for a business) is a consumer is not established.","Evidence is the archived Dutch Justel consolidated text of the Code of Economic Law (copy updated to 4 August 2026, saved 4 December 2026). The passages have no versionId; Justel consolidations are reading aids, so check the Belgian Official Gazette, the French text and amendments after 4 August 2026. Current force not certified (research date 8 December 2026).","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-05-28","evidenceIds":["e9"],"note":"Start of the wording quoted in this record: item 1° of Art. VI.53 (express consent and acknowledgement) was replaced with effect from this date; the other quoted items are older. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### fire-safety-royal-decree-1994 p-0d947975155735b1b0def7a2 (cited by lk-17b9a2c6-4d85-4be0-a36d-75c30fd80004, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80005, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80006)

```text
6.1.1 De vereisten inzake brandreactie die van toepassing zijn op de producten die worden gebruikt voor de bekleding van gevels worden vermeld in tabel V.
TABEL V: GEVELS
type H.G. M.G. L.G.
1 2 en 3
Type van onderdelen van de gevel (5) Condities
Buitenbekleding (6) in uiteindelijke toepassings-voorwaarden (1) A2-s3, d0 B-s3, d1 C-s3, d1 D-s3, d1
Wezenlijke onderdelen (3) Alle, met uitzondering van de buitenbekleding en de stijlen van de draag-structuur van de gevel Afzonderlijk beoordeeld (2)
Niet-volledig beschermd ten opzichte van de brand (4) A2-s3, d0 A2-s3, d0
OF
E indien type-oplossingen(7) E
Stijlen van de draagstructuur van de gevel Afzonderlijk beoordeeld (2)
Niet-volledig beschermd ten opzichte van de brand (4) A1 A1
OF
Hout /
Alle, met uitzondering van de buitenbekleding Afzonderlijk beoordeeld (2)
Volledig beschermd ten opzichte van de brand (4) E indien type-oplossing(8) E /
Niet-wezenlijke onderdelen (3) - / / /
H.G. hoge gebouwen
M.G. middelhoge gebouwen
L.G. lage gebouwen /geen eisen
```

### fire-safety-royal-decree-1994 p-4f002fb0ff14e78f12f87843 (cited by lk-17b9a2c6-4d85-4be0-a36d-75c30fd80004, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80005, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80006)

```text
(1) met andere woorden met inbegrip van de onderliggende lagen en de uitvoeringswijze (cf. punt 3.4 van de bijlage 1). De onderliggende lagen moeten echter niet beoordeeld worden bij de bepaling van de reactie bij brand van de buitenbekleding, als zij van buitenaf beschermd worden door een bouwelement met:
- een brandbeschermingsvermogen K2 30 of een brandwerendheid EI 30 (hoge gebouwen);
- een brandbeschermingsvermogen K2 10 of een brandwerendheid EI 15 (lage en middelhoge gebouwen).
(2) dit wil zeggen van het product zoals dit in de handel wordt gebracht, de invloed van onderliggende lagen wordt niet mee beoordeeld;
(3) cf. definities opgenomen in punt 3.1 van bijlage 1;
(4) volledig beschermd ten opzichte van de brand: de wezenlijke onderdelen zijn volledig beschermd (langs alle zijden, zowel ten opzichte van een brand zowel van binnenuit als van buitenaf) door een bouwelement met:
- een brandbeschermingsvermogen K2 30 of een brandwerendheid EI 30 (hoge gebouwen);
- een brandbeschermingsvermogen K2 10 of een brandwerendheid EI 15 (middelhoge gebouwen).
(5) de raam- en deurprofielen en de beglazing van de gevel zijn niet onderworpen aan de eisen.
(6) de deuren, de gevelversieringen, de voegen en de technische uitrustingen in de gevel, zoals uithangborden, verlichtingstoestellen, verluchtingsroosters, afvoergoten, plantenbakken en muurdoorvoeren van verwarmingsinstallaties, zijn niet onderworpen aan de eisen voor zover de totale zichtbare oppervlakte ervan kleiner is dan 5 % van de zichtbare oppervlakte van de desbetreffende gevel.
(7) cf. punt 6.1.2 Typeoplossingen voor de middelhoge gebouwen.
(8) cf. punt 6.1.3 Typeoplossing voor de hoge gebouwen.
6.1.2 Typeoplossingen voor de middelhoge gebouwen
Voor de middelhoge gebouwen kunnen de wezenlijke onderdelen van de gevel klasse E vertonen indien de gevel voldoet aan één van de volgende type-oplossingen.
6.1.2.1 Typeoplossing voor gevel met doorlopende luchtspouw
De isolatie mag niet van het type EPS (geëxpandeerd polystyreen) of XPS (geëxtrudeerd polystyreen) zijn.
Ter hoogte van de vloer tussen de 1ste verdieping en de 2de verdieping moet er een brandwerend scherm worden geplaatst. Indien de verticale afstand tussen dit brandwerend scherm en het maaiveld groter is dan 8 m, moeten er om de 8 m één of meerdere brandwerende schermen worden toegevoegd. (plaat 5.1)
Na het vorige brandwerende scherm, moet een brandwerend scherm worden geplaatst:
- hetzij om de 2 bouwlagen;
- hetzij rondom elke opening.
```

### fire-safety-royal-decree-1994 p-8b7525834def6a781f70a824 (context by lk-17b9a2c6-4d85-4be0-a36d-75c30fd80004, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80005, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80006)

```text
(Beeld niet opgenomen om technische redenen, zie B.St. van 23-06-2022, p. 52252)
Een brandwerend scherm is een voorziening die het isolatiemateriaal en de luchtspouw onderbreekt, om het risico op verspreiding van de brand binnen de gevel te beperken.
De hieronder beschreven type-oplossingen maken het mogelijk om aan deze vereiste te voldoen:
a) Een onderbreking over de volledige breedte van de gevel door een stalen slab, een houten horizontale lat, of een horizontale strook uit steenwol;
b) Een omkadering (boven- en zijkanten) rond van elke gevelopening door een stalen of houten omkadering, of een horizontale en verticale strook uit steenwol.
De stalen slab of omkadering heeft ten minste de volgende kenmerken:
- Dikte: 1 mm
- Mechanisch bevestigd
De strook uit steenwol heeft ten minste de volgende kenmerken:
- Hoogte/Breedte: 20 cm
- Brandreactieklasse: A2-s3, d0
- Densiteit: 60 kg/m3
- Mechanisch bevestigd
De houten lat of omkadering heeft ten minste de volgende kenmerken:
- Dikte: 25 mm
- Densiteit: 390 kg/m3
- Mechanisch bevestigd
Bovendien zijn verluchtingsopeningen toegestaan in de brandwerende schermen a rato van maximum 100 cm2 per lopende meter.
6.1.2.2 Typeoplossingen voor gevel zonder doorlopende luchtspouw
6.1.2.2.1 Typeoplossing 1 voor gevel zonder doorlopende luchtspouw
```

### fire-safety-royal-decree-1994 p-a1371e72711b3bb31589b2f5 (cited by lk-17b9a2c6-4d85-4be0-a36d-75c30fd80004, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80005, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80006, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80007, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80008)

```text
<KB 1996-12-18/31, art. 6; Inwerkingtreding : 31-12-1996, zie B.St. 31-12-1996, Ed. 2, p. 32400>
<KB 1997-12-19/40, art. 1, 004; Inwerkingtreding : 31-12-1997, zie B.St. 30-12-1997, bijvoegsel, folio 65 - 101>
<KB 2003-04-04/58, art. 13, 14, 15 en 16, Inwerkingtreding : 04-04-2003; B.S. 05-05-2003, p. 24032-24035>
<KB 2003-04-04/58, art. 17, Inwerkingtreding : 04-04-2003; B.S. 05-05-2003, p. 24035>
<KB 2012-07-12/38, art. 21, 008; Inwerkingtreding : 01-12-2012; B.S. 21-09-2012, p. 58483>
<KB 2016-12-07/20, art. 64-65, 009; Inwerkingtreding : 01-04-2017>
Art. N4/1.[1 Bijlage 4/1. Hoge gebouwen.]1
(Beeld niet opgenomen om technische redenen, zie B.St. van 23-06-2022, p. 52275)
----------
(1)<KB 2022-05-20/16, art. 23, 010; Inwerkingtreding : 01-07-2022>
Art. N5.Bijlage 5. Reactie bij brand van de materialen. (Bijlage niet opgenomen wegens technische redenen, zie B.St. 26-04-1995, Bijvoegsel, folio 121 - 127).
Gewijzigd bij :
<KB 1997-12-19/40, art. 1, 004; Inwerkingtreding : 31-12-1997, zie B.St. 30-12-1997, bijvoegsel, folio 103 - 110>
<KB 2003-04-04/58, art. 18 en 19, Inwerkingtreding : 04-04-2003; B.S. 05-05-2003, p. 24036>
<KB 2016-12-07/20, art. 90, 009; Inwerkingtreding : 01-04-2017>
Art. N5/1. Bijlage 5/1. Reactie bij brand.
<Ingevoegd bij KB 2012-07-12/38, art. 23, 008; Inwerkingtreding : 01-12-2012>
GEDRAG BIJ EEN BRAND VANAF DE BUITENZIJDE
0. [1 0 PLATEN [De platen zijn opgenomen bij de betreffende tekst]
Plaat 5.1 - Typeoplossingen voor de middelhoge gebouwen - Typeoplossing voor gevel met doorlopende luchtspouw
```

### fire-safety-royal-decree-1994 p-6db266901b33ad7e4380dbc3 (cited by lk-17b9a2c6-4d85-4be0-a36d-75c30fd80004, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80005, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80006, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80007, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80008)

```text
Plaat 5.2 - Typeoplossingen voor de middelhoge gebouwen - Typeoplossing 2 voor gevel zonder doorlopende luchtspouw
Plaat 5.3 - Typeoplossing voor de hoge gebouwen
Plaat 5.4 - Gebouwen met meerdere delen van verschillende hoogten]1
1. Voorwerp
De vereisten inzake de reactie bij brand en het gedrag bij een brand vanaf de buitenzijde die vermeld zijn in deze bijlage, zijn van toepassing op de gebouwen bedoeld in de bijlagen 2/1, 3/1 en 4/1 van dit besluit.
2. Indeling van de gebouwen in functie van het risico verbonden aan de bezetting
De gebouwen worden onderverdeeld in klassen, in functie van het afnemend risico verbonden met het type bezetting :
type 1 : niet zelfredzame bezetters;
type 2 : zelfredzame en slapende bezetters;
type 3 : zelfredzame en wakende bezetters.
Wanneer een gebouw bestaat uit verschillende compartimenten, kan de bezetting of het overeenstemmende type voor elk compartiment afzonderlijk bepaald worden; de desbetreffende voorschriften worden slechts toegepast op het betrokken compartiment.
Op de gemeenschappelijke trappenhuizen en evacuatiewegen worden de voorschriften horende bij het zwaarste risico verbonden met de bezetting toegepast.
De bouwheer of de uitbater bepaalt de typebezetting van het gebouw en/of compartiment en deelt dit mee aan de vergunningverlenende of de controlerende overheid respectievelijk op het moment van de vergunningsaanvraag of op het moment van de controle.
Bij gebrek aan deze informatie wordt het gebouw ingedeeld in de klasse " type 1 ".
3. Lokalen
De vereisten inzake de reactie bij brand die van toepassing zijn op de bouwproducten die gebruikt worden voor de bekleding van verticale wanden, plafonds en vloeren van lokalen met een verhoogd brandrisico omwille van hun gebruik, worden vermeld in tabel I.
TABEL I : RUIMTEN MET VERHOOGD BRANDRISICO INGEVOLGE GEBRUIK
H.G./B.E. M.G./B.M. L.G./B.B.
Technische ruimten, [1 parkings]1, machinekamers, technische schachten [1 , schachten van de liften of goederenliften]1 Locaux techniques, parkings, salles des machines, gaines techniques Verticale wanden
Parois verticales A2-s3, d2 A2-s3, d2 A2-s3, d2
```

### fire-safety-royal-decree-1994 p-89afcca1f93051bc633dba18 (context by lk-17b9a2c6-4d85-4be0-a36d-75c30fd80004, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80005, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80006, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80007, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80008)

```text
Plafonds en verlaagde plafonds
Plafonds et faux-plafonds A2-s3, d0** A2-s3, d0** A2-s3, d0**
Vloeren
Sols A2Fl-s2 [1 BFL-s2* * **]1 A2Fl-s2[1 BFL-s2* * **]1 A2Fl-s2[1 BFL-s2* * **]1
Thermische isolatie van de leidingen*
Isolation thermique des conduits* CL-s3, d2
C-s3, d2* * * CL-s3, d2
C-s3, d2* * * CL-s3, d2
C-s3, d2* * *
Liftkooien
Cabines d'ascenseur Verticale wanden Parois verticales C-s2, d2 C-s2, d2 E-d2
Plafonds/Plafonds C-s2, d2 C-s2, d2 E-d2
Vloeren/Sols CFl-s2 CFl-s2 EFl
Keukens/Cuisines Verticale wanden Parois verticales
Plafonds/Plafonds
Vloeren/Sols A2-s3, d2
A2-s3, d0
BFl-s2 A2-s3, d2
A2-s3, d0
BFl-s2 A2-s3, d2
```

### fire-safety-royal-decree-1994 p-926f7104e483401b3cace260 (context by lk-17b9a2c6-4d85-4be0-a36d-75c30fd80004, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80005, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80006, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80007, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80008, lk-6805c1ec-ee05-485e-99ec-9a0563780cb9, lk-681d55c9-644d-421d-91ba-2b4826fbc67c, lk-8dc96bfd-17e5-4667-9bb2-f63d346f18b0, lk-98bdb417-219e-4e16-a98c-53cfbd27000c, lk-98bdb417-219e-4e16-a98c-53cfbd27000d, lk-98bdb417-219e-4e16-a98c-53cfbd27000f, lk-98bdb417-219e-4e16-a98c-53cfbd270010, lk-98bdb417-219e-4e16-a98c-53cfbd270011)

```text
Tekst
```

### fire-safety-royal-decree-1994 p-cf0feb19503e93013f112731 (cited by lk-17b9a2c6-4d85-4be0-a36d-75c30fd80004, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80005, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80006, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80007, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80008, lk-6805c1ec-ee05-485e-99ec-9a0563780cb9, lk-681d55c9-644d-421d-91ba-2b4826fbc67c, lk-8dc96bfd-17e5-4667-9bb2-f63d346f18b0, lk-98bdb417-219e-4e16-a98c-53cfbd27000c, lk-98bdb417-219e-4e16-a98c-53cfbd27000d, lk-98bdb417-219e-4e16-a98c-53cfbd27000f, lk-98bdb417-219e-4e16-a98c-53cfbd270010, lk-98bdb417-219e-4e16-a98c-53cfbd270011)

```text
Artikel 1. <KB 2003-04-04/58, art. 1, 005; Inwerkingtreding : 04-04-2003> De technische specificaties die opgenomen zijn in de bijlagen van dit besluit zijn van toepassing op :
- de op te richten gebouwen;
- de uitbreidingen aan bestaande gebouwen maar beperkt tot het gedeelte van de uitbreiding.
De basisnormen zijn niet van toepassing op bestaande gebouwen.
Als " bestaande gebouwen " worden beschouwd :
- de hoge en middelhoge gebouwen waarvoor de bouwaanvraag werd ingediend vóór 26 mei 1995;
- de lage gebouwen waarvoor de bouwaanvraag werd ingediend vóór 1 januari 1998.
```

### fire-safety-royal-decree-1994 p-82402def7f88840bbc03af64 (context by lk-17b9a2c6-4d85-4be0-a36d-75c30fd80004, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80005, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80006, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80007, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80008, lk-6805c1ec-ee05-485e-99ec-9a0563780cb9, lk-681d55c9-644d-421d-91ba-2b4826fbc67c, lk-8dc96bfd-17e5-4667-9bb2-f63d346f18b0, lk-98bdb417-219e-4e16-a98c-53cfbd27000c, lk-98bdb417-219e-4e16-a98c-53cfbd27000d, lk-98bdb417-219e-4e16-a98c-53cfbd27000f, lk-98bdb417-219e-4e16-a98c-53cfbd270010, lk-98bdb417-219e-4e16-a98c-53cfbd270011)

```text
Art. 2.Deze technische specificaties zijn van toepassing op alle [1 ...]1 gebouwen zoals gedefinieerd in de bijlagen bij dit besluit ongeacht hun bestemming.
[1 Ongeacht of een technische specificatie een versoepeling of een verzwaring van de eis inzake brandveiligheid inhoudt, geldt dat een gebouw wordt verondersteld eveneens aan bepaalde technische specificaties te voldoen indien dit gebouw aan de overeenstemmende technische specificaties voldoet die van toepassing zijn op een willekeurig gebouw van dezelfde categorie waarvoor de aanvraag voor de bouw later werd ingediend.]1
----------
(1)<KB 2016-12-07/20, art. 2, 009; Inwerkingtreding : 01-04-2017>
```

### fire-safety-royal-decree-1994 p-f0982cac7c39b2b9cf0c5204 (cited by lk-17b9a2c6-4d85-4be0-a36d-75c30fd80004, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80005, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80006, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80007, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80008, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80009, lk-6805c1ec-ee05-485e-99ec-9a0563780cb9)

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

### fire-safety-royal-decree-1994 p-0c0fb7880965a83132f48876 (cited by lk-17b9a2c6-4d85-4be0-a36d-75c30fd80004, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80005, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80006, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80008, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80009, lk-6805c1ec-ee05-485e-99ec-9a0563780cb9)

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

### fire-safety-royal-decree-1994 p-fcc659e703cd72986f0939b7 (cited by lk-17b9a2c6-4d85-4be0-a36d-75c30fd80004, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80005, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80006, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80008, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80009, lk-6805c1ec-ee05-485e-99ec-9a0563780cb9)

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

### fire-safety-royal-decree-1994 p-e9ccac870a2f02cfa3aa0b3b (context by lk-17b9a2c6-4d85-4be0-a36d-75c30fd80005)

```text
H.G./B.E. M.G./B.M.
type/type 1 2 en/et 3 2 3 2
Hor. Vert. Hor. Vert. Hor. Vert.
Verticale wanden
Parois verticales B-s1, d2 B-s1, d2 C-s1, d2 C-s2, d2 C-s2, d2 D-s2, d2 C-s1, d2 D-s3, d2 D-s3, d2
Plafonds en verlaagde plafonds
Plafonds et faux plafonds B-s1, d0 B-s1, d0 C-s1, d0 C-s2, d0 C-s2, d0 D-s2, d0 C-s1, d0 D-s3, d0 D-s3, d0
Vloeren/Sols BFl-s1 BFl-s1 CFl-s1 CFl-s1 CFl-s1 DFl-s1 CFl-s1 DFl-s2 DFl-s2
H.G. hoge gebouwen
M.G. middelhoge gebouwen
L.G. lage gebouwen
Hor. horizontal vluchtwegen met uitzondering van die op het gelijkvloers
Vert. verticale vluchtwegen (d.w.z. : de trapzalen met inbegrip van de sassen, de overlopen en de trappen zelf) en het horizontale deel van de evacuatieweg op het gelijkvloers vanaf de trapzalen tot buiten het gebouw B.E. bâtiments élevés B.M. bâtiments moyens B.B. bâtiments bas
Hor. Les chemins d`évacuation qui ne sont pas situés au niveau d`évacuation
Vert. les cages d`escalier, (c à d : les sas, les paliers et les escaliers) et le chemin d`évacuation au niveau d`évacuation, à partir des cages d`escalier jusqu`à l`extérieur du bâtiment.
4.3 In de evacuatiewegen vertonen de blootgestelde oppervlakken boven de verlaagde plafonds klasse B-s1, d0. Deze vereiste is echter niet van toepassing wanneer deze ruimtes tussen het plafond en het verlaagd plafond onderbroken zijn door verticale scheidingen E30 zodanig dat ze volumes vormen waarvan de horizontale projectie kan ingeschreven worden in een vierkant van maximum 10 m zijde.
5. Vereisten met betrekking tot kleine oppervlakken
Een maximum van 10 % van de zichtbare oppervlakte van elke verticale wand, elk plafond of elke vloer is niet onderworpen aan de vereisten van tabellen I, II, III en IV voor deze verticale wand, plafond en vloer.
6. [2 GEVELS
6.1 Gevels van het gebouw
```

### fire-safety-royal-decree-1994 p-86271f54fa3c25359dce8730 (context by lk-17b9a2c6-4d85-4be0-a36d-75c30fd80005, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80006)

```text
De isolatie mag niet van het type EPS (geëxpandeerd polystyreen) of XPS (geëxtrudeerd polystyreen) zijn.
6.1.2.2.2 Typeoplossing 2 voor gevel zonder doorlopende luchtspouw
Ter hoogte van de vloer tussen de gelijkvloers en de 1ste verdieping moet er een brandwerend scherm worden geplaatst. Indien de verticale afstand tussen dit brandwerend scherm en het maaiveld groter is dan 4 m, moeten er om de 4 m één of meerdere brandwerende schermen worden toegevoegd. (plaat 5.2)
Ter hoogte van de vloer tussen de 2de verdieping en de 3de verdieping moet er een brandwerend scherm worden geplaatst. Indien de afstand tussen dit brandwerend scherm en het vorige brandwerend scherm groter is dan 8 m, moeten er om de 8 m één of meerdere brandwerend schermen worden toegevoegd.
Na het vorige brandwerende scherm, moet een brandwerend scherm worden geplaatst:
- hetzij om de 2 bouwlagen;
- hetzij boven of rondom elke opening.
(Beeld niet opgenomen om technische redenen, zie B.St. van 23-06-2022, p. 52253)
Een brandwerend scherm is een voorziening die het isolatiemateriaal onderbreekt, om het risico op verspreiding van de brand binnen de gevel te beperken.
De hieronder beschreven type-oplossingen maken het mogelijk om aan deze vereiste te voldoen:
a) Een onderbreking over de volledige breedte van de gevel door een horizontale strook uit steenwol;
b) Een onderbreking boven elke gevelopening door een horizontale strook uit steenwol;
c) Een omkadering (boven- en zijkanten) rond van elke gevelopening door een horizontale en verticale strook uit steenwol.
De strook uit steenwol heeft ten minste de volgende kenmerken:
- Hoogte/Breedte: 20 cm
- Zijdelingse oversteek (voor de typeoplossing b): 30 cm
- Brandreactieklasse: A2-s3, d0
- Densiteit: 60 kg/m3
- Mechanisch bevestigd
6.1.3 Typeoplossing voor de hoge gebouwen
```

### fire-safety-royal-decree-1994 p-f9a8ad2f57d010c53215eb33 (cited by lk-17b9a2c6-4d85-4be0-a36d-75c30fd80005, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80006, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80007, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80008)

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

### fire-safety-royal-decree-1994 p-4a78e8f2a68352b36815597f (cited by lk-17b9a2c6-4d85-4be0-a36d-75c30fd80005, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80006, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80007, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80008)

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

### fire-safety-royal-decree-1994 p-32ffb3bb10f01e10b0cbb776 (context by lk-17b9a2c6-4d85-4be0-a36d-75c30fd80007)

```text
<KB 2012-07-12/38, art. 17, 008; Inwerkingtreding : 01-12-2012; B.S. 21-09-2012, p. 58483>
<KB 2016-12-07/20, art. 17-18, 009; Inwerkingtreding : 01-04-2017>
Art. N2/1.[1 Bijlage 2/1. Lage gebouwen.]1
(Beeld niet opgenomen om technische redenen, zie B.St. van 23-06-2022, p. 52275)
----------
(1)<KB 2022-05-20/16, art. 21, 010; Inwerkingtreding : 01-07-2022>
Art. N3.Bijlage 3. Middelhoge gebouwen. (Bijlage niet opgenomen wegens technische redenen, zie B.St. 26-04-1995, Bijvoegsel, folio 37 - 75).
Gewijzigd bij :
<KB 1996-12-18/31, art. 5; Inwerkingtreding : 31-12-1996, zie B.St. 31-12-1996, Ed. 2, p. 32400>
<KB 1997-12-19/40, art. 1, 004; Inwerkingtreding : 31-12-1997, zie B.St. 30-12-1997, bijvoegsel, folio 35 - 64>
<KB 2003-04-04/58, art. 8, 9, 10, 11 en 12, Inwerkingtreding : 04-04-2003; B.S. 05-05-2003, p. 24029-24032>
<KB 2003-04-04/58, art. 17, Inwerkingtreding : 04-04-2003; B.S. 05-05-2003, p. 24035>
<KB 2012-07-12/38, art. 19, 008; Inwerkingtreding : 01-12-2012; B.S. 21-09-2012, p. 58483>
<KB 2016-12-07/20, art. 39-40, 009; Inwerkingtreding : 01-04-2017>
Art. N3/1.[1 Bijlage 3/1. Middelhoge gebouwen.]1
(Beeld niet opgenomen om technische redenen, zie B.St. van 23-06-2022, p. 52275)
----------
(1)<KB 2022-05-20/16, art. 22, 010; Inwerkingtreding : 01-07-2022>
Art. N4.Bijlage 4. Hoge gebouwen. (Bijlage niet opgenomen wegens technische redenen, zie B.St. 26-04-1995, Bijvoegsel, folio 77 - 119).
Gewijzigd bij :
```

### fire-safety-royal-decree-1994 p-41c512336d42681b83131b97 (context by lk-17b9a2c6-4d85-4be0-a36d-75c30fd80009, lk-6805c1ec-ee05-485e-99ec-9a0563780cb9)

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

### fire-safety-royal-decree-1994 p-27d6753db17f3229c5b9ca96 (context by lk-17b9a2c6-4d85-4be0-a36d-75c30fd80009, lk-6805c1ec-ee05-485e-99ec-9a0563780cb9)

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

### fire-safety-royal-decree-1994 p-d49c680e04eff7146a085b71 (cited by lk-17b9a2c6-4d85-4be0-a36d-75c30fd80009, lk-6805c1ec-ee05-485e-99ec-9a0563780cb9)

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

### fire-safety-royal-decree-1994 p-e99e147582f9239107ca3408 (context by lk-17b9a2c6-4d85-4be0-a36d-75c30fd80009, lk-6805c1ec-ee05-485e-99ec-9a0563780cb9)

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

### employment-contracts-act-1978 p-354bc3dccc765e119321e06d (context by lk-228eea22-b377-41e6-b6d4-39a5ade3e5bb)

```text
Art. 85.
<Opgeheven bij W 2013-12-26/08, art. 53, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978 p-9b3837cb3dd4e79bc1fdbf9c (cited by lk-228eea22-b377-41e6-b6d4-39a5ade3e5bb)

```text
Art. 86.� 1. De bepalingen van artikel 65 zijn toepasselijk op de arbeidsovereenkomst voor bedienden.
� 2. Wat de hierna bedoelde ondernemingen en bedienden betreft, kan, in de vormen en onder de voorwaarden vastgesteld in een in de schoot van de Nationale Arbeidsraad afgesloten overeenkomst worden afgeweken van het bepaalde in artikel 65, � 2, vijfde lid, 2� en 3�, alsook van het bepaalde in � 2, negende lid, van hetzelfde artikel, in zoverre daarin voorzien wordt dat het beding geen uitwerking heeft wanneer aan de overeenkomst een einde wordt gemaakt, ofwel [1 gedurende de eerste zes maanden vanaf de aanvang van de overeenkomst]1 ofwel na deze periode door de werkgever zonder dringende reden. Deze afwijkingen geven recht op het betalen van een vergoeding door de werkgever tenzij hij aan de effectieve toepassing van het concurrentiebeding verzaakt.
De ondernemingen waarop dit afwijkingsbeding kan worden toegepast zijn die welke beantwoorden aan een van de twee of aan de twee navolgende voorwaarden :
a) een internationaal activiteitsveld hebben of belangrijke economische, technische of financi�le belangen hebben op de internationale markten;
b) over een eigen dienst voor onderzoek beschikken.
In deze ondernemingen kan het afwijkingsbeding worden toegepast op de bedienden die zijn tewerkgesteld aan werken die hen rechtstreeks of onrechtstreeks in staat stellen kennis te verkrijgen van praktijken die eigen zijn aan de onderneming en waarvan het benutten, buiten de onderneming, voor deze laatste nadelig kan zijn.
----------
(1)<W 2013-12-26/08, art. 19, 080; Inwerkingtreding : 01-01-2014>
Afdeling 2.
<Opgeheven bij W 2013-12-26/08, art. 54, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978 p-df73f9204aecc11cc2c469bc (context by lk-228eea22-b377-41e6-b6d4-39a5ade3e5bb)

```text
Art. 86/1.
<Opgeheven bij W 2013-12-26/08, art. 54, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978 p-fa025020104bb5b9697c95c4 (context by lk-228eea22-b377-41e6-b6d4-39a5ade3e5bb)

```text
(NOTA : de bedragen van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 26.418 EUR en op 52.836 EUR <VARIA 2003-11-28/30, art. M, 057; Inwerkingtreding : 01-01-2004>)
(NOTA : de bedragen van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 26.912 EUR en 53.825 EUR <VARIA 2004-12-10/30, art. M, 059; Inwerkingtreding : 01-01-2005>)
(NOTA : de bedragen van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 27.597 EUR en 55.193 EUR <VARIA 2005-12-02/30, art. M, 061; Inwerkingtreding : 01-01-2006>)
(NOTA : de bedragen van 16.100 EUR en van 32.200 EUR worden bij indexering gebracht op 28.093 EUR en op 56.187 EUR <VARIA 2006-12-07/31, art. M, 063; Inwerkingtreding : 01-01-2007>)
(NOTA : de bedragen van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 28.580 EUR en 57.162 EUR <VARIA 2007-11-30/31, art. M, Inwerkingtreding : 01-01-2008>>)
(NOTA : de bedragen van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 29.729 EUR en 59.460 EUR <VARIA 2008-11-12/30, art. M, Inwerkingtreding : 01-01-2009>)
(NOTA : de bedragen van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 30.327 EUR en 60.654 EUR <VARIA 2009-10-27/01, art. M; Inwerkingtreding : 01-01-2010>)
(NOTA : de bedragen van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 30.535 EUR en 61.071 EUR)<VARIA 2010-11-12/14, art. M; Inwerkingtreding : 01-01-2011>
(NOTA : de bedragen van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 31.467 EUR en 62.934 EUR <VARIA 2011-11-22/01, art. M, 075; Inwerkingtreding : 01-01-2012>
(NOTA : de bedragen van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 32.254 EUR en 64.508 EUR <VARIA 2012-10-23/04, art. M; Inwerkingtreding : 01-01-2013>)
(NOTA : de bedragen van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 32.886 EUR en 65.771 EUR <VARIA 2013-10-25/01, art. M; Inwerkingtreding : 01-01-2014>)
(NOTA : de bedragen van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 33.203 EUR en 66.406 EUR <VARIA 2014-12-09/01, art. M; Inwerkingtreding : 01-01-2015>)
(NOTA : het bedrag van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 33.221 EUR en 66.441 EUR <VARIA 2015-11-04/01, art. M; Inwerkingtreding : 01-01-2016>)
Bij blijvend meningsverschil tussen de werkgever en de representatieve werknemersorganisaties, kan de meest gerede partij het advies inwinnen van de commissie van goede diensten, opgericht bij de collectieve arbeidsovereenkomst van 12 februari 1970 betreffende het afwijkingsbeding van niet-mededinging.
Wanneer het jaarloon ((32 200) EUR) overschrijdt, kan het concurrentiebeding rechtsgeldig in de arbeidsovereenkomsten worden ingeschreven, behalve voor de categorie�n van functies of voor de functies die bij een in paritair comit� of paritair subcomit� gesloten collectieve arbeidsovereenkomst zijn uitgesloten. Bij ontstentenis van bij vorengenoemde paritaire organen gesloten overeenkomst en na mislukking van de verzoeningsprocedure, kunnen deze categorie�n van functies of deze functies worden vastgesteld op ondernemingsniveau volgens de in � 2, tweede en derde lid, van onderhavig artikel bepaalde procedure. <KB 1984-12-14/33, art. 1, 008> <KB 2000-07-20/66, art. 1, 046; Inwerkingtreding : 01-01-2002>
(NOTA : het bedrag van 32 200 EUR wordt bij indexering gebracht op 50.554 EUR <VARIA 2001-10-30/30, art. M, 048; Inwerkingtreding : 01-01-2002>)
(NOTA : het bedrag van 32 200 EUR wordt bij indexering gebracht op 51 842 EUR <VARIA 2002-11-07/30, art. M, 055; Inwerkingtreding : 01-01-2003>)
(NOTA : het bedrag van 32 200 EUR wordt bij indexering gebracht op 52.836 EUR <VARIA 2003-11-28/30, art. M, 057; Inwerkingtreding : 01-01-2004>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 53.825 EUR <VARIA 2004-12-10/30, art. M, 059; Inwerkingtreding : 01-01-2005>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 55.193 EUR <VARIA 2005-12-02/30, art. M, 061; Inwerkingtreding : 01-01-2006>)
```

### employment-contracts-act-1978 p-e7e3fe1de06796c2fbc7a4c4 (cited by lk-228eea22-b377-41e6-b6d4-39a5ade3e5bb)

```text
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 56.187 EUR <VARIA 2006-12-07/31, art. M, 063; Inwerkingtreding : 01-01-2007>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 57.162 EUR <VARIA 2007-11-30/31, art. M, Inwerkingtreding : 01-01-2008>
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 59.460 EUR <VARIA 2008-11-12/30, art. M, Inwerkingtreding : 01-01-2009>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 60.654 EUR <VARIA 2009-10-27/01, art. M; Inwerkingtreding : 01-01-2010>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 61.071 EUR )<VARIA 2010-11-12/14, art. M; Inwerkingtreding : 01-01-2011>
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 62.934 EUR <VARIA 2011-11-22/01, art. M, 075; Inwerkingtreding : 01-01-2012>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 64.508 EUR <VARIA 2012-10-23/04, art. M; Inwerkingtreding : 01-01-2013>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 65.771 EUR <VARIA 2013-10-25/01, art. M; Inwerkingtreding : 01-01-2014>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 66.406 EUR <VARIA 2014-12-09/01, art. M; Inwerkingtreding : 01-01-2015>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 66.441 EUR <VARIA 2015-11-04/01, art. M; Inwerkingtreding : 01-01-2016>)
De geldigheid van elk concurrentiebeding is bovendien ondergeschikt aan de navolgende voorwaarden :
1� het moet betrekking hebben op soortgelijke activiteiten;
2� het moet geografisch worden beperkt tot de plaatsen waar de werkman de werkgever werkelijk concurrentie kan aandoen, gelet op de aard van de onderneming en haar actieradius. Het mag niet verder reiken dan 's lands grondgebied;
3� het mag niet langer lopen dan twaalf maanden vanaf de dag dat de dienstbetrekking een einde heeft genomen;
4� het moet voorzien in de betaling van een enige en forfaitaire compensatoire vergoeding door de werkgever, tenzij hij binnen een termijn van vijftien dagen te rekenen vanaf het ogenblik van de stopzetting van de overeenkomst afziet van de werkelijke toepassing van het concurrentiebeding.
Het minimumbedrag van die vergoeding is gelijk aan de helft van het brutoloon van de werkman dat overeenstemt met de toepassingsduur van het beding. De basis van dat bedrag wordt gevormd door het brutoloon dat de werkman heeft ontvangen gedurende de maand voorafgaand aan de dag waarop de dienstbetrekking een einde heeft genomen.
Voor de werklieden met een geheel of gedeeltelijk veranderlijk loon wordt dat bedrag voor het veranderlijke gedeelte berekend op het gemiddelde brutoloon van de twaalf maanden die de dag van de be�indiging van de overeenkomst voorafgaan.
Het beding moet, op straffe van nietigheid, worden vastgelegd in een geschrift dat de toepassingsmodaliteiten van de hierboven opgesomde voorwaarden bepaalt. De paritaire comit�s of de paritaire subcomit�s kunnen deze modaliteiten nader bepalen in het licht van de voorwaarden die eigen zijn aan hun bedrijfstak.
Het beding dat aan de bepalingen van onderhavig artikel voldoet, heeft geen uitwerking wanneer aan de overeenkomst een einde wordt gemaakt, ofwel [1 gedurende de eerste zes maanden vanaf de aanvang van de overeenkomst]1, ofwel na deze periode door de werkgever zonder dringende reden of door de werkman om dringende reden.
Indien de werkman het concurrentiebeding overtreedt, is hij ertoe gehouden aan de werkgever het bedrag terug te storten dat deze laatste ter toepassing van het in � 2, vijfde lid, 4�, van onderhavig artikel neergelegde beginsel heeft uitgekeerd en hij zal hem daarenboven een gelijkwaardig bedrag moeten betalen. Op verzoek van de werkman kan de rechter evenwel het bedrag van de conventioneel vastgestelde vergoeding verminderen, inzonderheid rekening houdend met de veroorzaakte schade en met de werkelijke duur van de periode tijdens welke het beding werd nagekomen. De rechter kan eveneens, op verzoek van de werkgever een hogere schadeloosstelling toewijzen, onder de verplichting het bewijs te leveren van het bestaan en de omvang van de schade.
```

### employment-contracts-act-1978 p-6bf5409d86120884f90aaa59 (context by lk-228eea22-b377-41e6-b6d4-39a5ade3e5bb)

```text
----------
(1)<W 2013-12-26/08, art. 18, 080; Inwerkingtreding : 01-01-2014>
Afdeling 2.
<Opgeheven bij W 2013-12-26/08, art. 40, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978 p-45afdad22fd4bd8305d241e2 (context by lk-228eea22-b377-41e6-b6d4-39a5ade3e5bb)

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
Dossiernummer : 1978070301
Naar boven
Naar boven
```

### employment-contracts-act-1978 p-7624e41109c28d34f01f6afb (cited by lk-228eea22-b377-41e6-b6d4-39a5ade3e5bb)

```text
Titel
1978070303
3 JULI 1978. - Wet betreffende de arbeidsovereenkomsten. (NOTA : art. 3bis-3ter gewijzigd met ingang op een onbepaalde datum bij W 2018-01-15/02, art. 11 en 18; Inwerkingtreding : onbepaald )(NOTA : Raadpleging van vroegere versies vanaf 28-04-1981 en tekstbijwerking tot 15-06-2026)
Publicatie: 22 augustus 1978
Nummer: 1978070303
bladzijde: 9277
Dossiernummer: 1978-07-03/01
Inwerkingtreding : 1 september 1978
119 gearchiveerde versies
1786 uitvoeringbesluiten
```

### employment-contracts-act-1978 p-f347f80fa509adfc5c59ed7e (context by lk-228eea22-b377-41e6-b6d4-39a5ade3e5bb)

```text
Inhoudstafel
TITEL I. _ DE ARBEIDSOVEREENKOMST IN HET ALGEMEEN.
HOOFDSTUK I. _ Algemene bepalingen.
```

### unified-status-act-2013-12-26 p-47141779587a13949be5ac3f (context by lk-228eea22-b377-41e6-b6d4-39a5ade3e5bb)

```text
Art. 111. De opzeggingen betekend vóór de inwerkingtreding van deze wet blijven al hun gevolgen behouden.
```

### unified-status-act-2013-12-26 p-410555a40393beaa1a6aa1c1 (cited by lk-228eea22-b377-41e6-b6d4-39a5ade3e5bb)

```text
Art. 112. De artikelen 13, 18 tot 20, 22 en 74 zijn van toepassing op de arbeidsovereenkomsten waarvan de uitvoering, zoals overeengekomen door de werkgever en de werknemer, aanvangt vanaf 1 januari 2014.
```

### unified-status-act-2013-12-26 p-03bcdd9e4ff062efd4da28e8 (context by lk-228eea22-b377-41e6-b6d4-39a5ade3e5bb)

```text
Art. 113. De mogelijkheid van opzegging van een arbeidsovereenkomst voor een bepaalde tijd of voor een duidelijk omschreven werk, bepaald bij artikel 40, § 2, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, gewijzigd door artikel 15, is slechts van toepassing op dergelijke overeenkomsten gesloten vanaf 1 januari 2014.
```

### fire-safety-royal-decree-1994 p-ba7d4ae9cd7edc03748bf8ee (context by lk-6805c1ec-ee05-485e-99ec-9a0563780cb9)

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

### fire-safety-royal-decree-1994 p-319a66ef291578190b0e6c61 (cited by lk-6805c1ec-ee05-485e-99ec-9a0563780cb9)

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

### fire-safety-royal-decree-1994 p-fa76fb3c5407806ed6242a6d (context by lk-6805c1ec-ee05-485e-99ec-9a0563780cb9)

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

### fire-safety-royal-decree-1994 p-2b875e301a928e0600cc0a97 (cited by lk-681d55c9-644d-421d-91ba-2b4826fbc67c)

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

### fire-safety-royal-decree-1994 p-78eef66e950c559626319777 (cited by lk-681d55c9-644d-421d-91ba-2b4826fbc67c)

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

### fire-safety-royal-decree-1994 p-c9132d78cf8069fe6fb3f442 (context by lk-681d55c9-644d-421d-91ba-2b4826fbc67c)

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

### fire-safety-royal-decree-1994 p-8ae280be87ceb59a7c68ba7c (cited by lk-681d55c9-644d-421d-91ba-2b4826fbc67c)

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

### fire-safety-royal-decree-1994 p-097bcd5d7ec882c4a7d2202b (cited by lk-681d55c9-644d-421d-91ba-2b4826fbc67c, lk-8dc96bfd-17e5-4667-9bb2-f63d346f18b0, lk-98bdb417-219e-4e16-a98c-53cfbd27000c, lk-98bdb417-219e-4e16-a98c-53cfbd27000d, lk-98bdb417-219e-4e16-a98c-53cfbd27000f, lk-98bdb417-219e-4e16-a98c-53cfbd270010, lk-98bdb417-219e-4e16-a98c-53cfbd270011)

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

### fire-safety-royal-decree-1994 p-3ef6aee48e5bf3bcc7717fc2 (cited by lk-681d55c9-644d-421d-91ba-2b4826fbc67c, lk-8dc96bfd-17e5-4667-9bb2-f63d346f18b0, lk-98bdb417-219e-4e16-a98c-53cfbd27000c, lk-98bdb417-219e-4e16-a98c-53cfbd27000d, lk-98bdb417-219e-4e16-a98c-53cfbd27000f, lk-98bdb417-219e-4e16-a98c-53cfbd270010, lk-98bdb417-219e-4e16-a98c-53cfbd270011)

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

### fire-safety-royal-decree-1994 p-3263ada213a4e01118f846d1 (cited by lk-681d55c9-644d-421d-91ba-2b4826fbc67c, lk-98bdb417-219e-4e16-a98c-53cfbd270011)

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

### fire-safety-royal-decree-1994 p-b9dca0cac0892553208bed84 (cited by lk-681d55c9-644d-421d-91ba-2b4826fbc67c, lk-98bdb417-219e-4e16-a98c-53cfbd27000f, lk-98bdb417-219e-4e16-a98c-53cfbd270010, lk-98bdb417-219e-4e16-a98c-53cfbd270011)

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

### fire-safety-royal-decree-1994 p-91b384087c9ead6fedf813f5 (context by lk-681d55c9-644d-421d-91ba-2b4826fbc67c, lk-8dc96bfd-17e5-4667-9bb2-f63d346f18b0, lk-98bdb417-219e-4e16-a98c-53cfbd27000c, lk-98bdb417-219e-4e16-a98c-53cfbd27000d, lk-98bdb417-219e-4e16-a98c-53cfbd27000f, lk-98bdb417-219e-4e16-a98c-53cfbd270010, lk-98bdb417-219e-4e16-a98c-53cfbd270011)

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

### fire-safety-royal-decree-1994 p-50da9d75fd857cc05738c05e (cited by lk-8dc96bfd-17e5-4667-9bb2-f63d346f18b0, lk-98bdb417-219e-4e16-a98c-53cfbd27000c, lk-98bdb417-219e-4e16-a98c-53cfbd27000d)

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

### fire-safety-royal-decree-1994 p-2f34daf29b79eeea15044877 (cited by lk-8dc96bfd-17e5-4667-9bb2-f63d346f18b0, lk-98bdb417-219e-4e16-a98c-53cfbd27000d, lk-98bdb417-219e-4e16-a98c-53cfbd27000f)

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

### fire-safety-royal-decree-1994 p-cc0fa5eed8ce0646df3db43c (cited by lk-8dc96bfd-17e5-4667-9bb2-f63d346f18b0, lk-98bdb417-219e-4e16-a98c-53cfbd27000f, lk-98bdb417-219e-4e16-a98c-53cfbd270010)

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

### fire-safety-royal-decree-1994 p-db365f71a2b12d78682f68e2 (context by lk-8dc96bfd-17e5-4667-9bb2-f63d346f18b0, lk-98bdb417-219e-4e16-a98c-53cfbd27000c, lk-98bdb417-219e-4e16-a98c-53cfbd27000d, lk-98bdb417-219e-4e16-a98c-53cfbd27000f, lk-98bdb417-219e-4e16-a98c-53cfbd270010, lk-98bdb417-219e-4e16-a98c-53cfbd270011)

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

### fire-safety-royal-decree-1994 p-0d598006d532b120476fadf5 (cited by lk-8dc96bfd-17e5-4667-9bb2-f63d346f18b0, lk-98bdb417-219e-4e16-a98c-53cfbd27000c, lk-98bdb417-219e-4e16-a98c-53cfbd27000d, lk-98bdb417-219e-4e16-a98c-53cfbd27000f, lk-98bdb417-219e-4e16-a98c-53cfbd270010, lk-98bdb417-219e-4e16-a98c-53cfbd270011)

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

### fire-safety-royal-decree-1994 p-5058ee12799d18401111187b (context by lk-8dc96bfd-17e5-4667-9bb2-f63d346f18b0, lk-98bdb417-219e-4e16-a98c-53cfbd27000c, lk-98bdb417-219e-4e16-a98c-53cfbd27000d, lk-98bdb417-219e-4e16-a98c-53cfbd27000f, lk-98bdb417-219e-4e16-a98c-53cfbd270010, lk-98bdb417-219e-4e16-a98c-53cfbd270011)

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

### fire-safety-royal-decree-1994 p-9c908d86969acde3ab2424a1 (cited by lk-98bdb417-219e-4e16-a98c-53cfbd27000c)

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

### fire-safety-royal-decree-1994 p-bd457bd8be7f722ea44c74fa (cited by lk-98bdb417-219e-4e16-a98c-53cfbd27000c, lk-98bdb417-219e-4e16-a98c-53cfbd27000d)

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

### fire-safety-royal-decree-1994 p-1f82148e90e52876bb7df46f (context by lk-98bdb417-219e-4e16-a98c-53cfbd27000c)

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

### employment-contracts-act-1978 p-082e6dc951e2d2aeb52b2e28 (context by lk-ac81ed72-edfd-432d-9177-a8d669016410)

```text
Art. 28. De uitvoering van de overeenkomst wordt geschorst :
1� de dagen waarop de onderneming wegens jaarlijkse vakantie is gesloten alsook de dagen waarop de werknemer buiten die periode jaarlijkse vakantie neemt;
2� (tijdens de periodes van verlof en arbeidsonderbreking bedoeld in de artikelen 39 en 42 tot 43bis, van de arbeidswet van 16 maart 1971.) <W 1995-04-03/44, art. 11, 035; Inwerkingtreding : onbepaald >
(2�bis. tijdens de duur van de afwezigheid bedoeld in artikel 39bis van de arbeidswet van 16 maart 1971.) <W 1995-04-03/44, art. 11, 035; Inwerkingtreding : 10-05-1995>
3� (gedurende de tijd dat de werknemer als raadsheer of rechter in sociale zaken moet zetelen in de arbeidshoven en -rechtbanken;) <W 1985-07-17/41, art. 4, 010>
4� gedurende de tijd dat de werknemer op het werk afwezig is bij toepassing van :
a) de wet van 1 juli 1963 houdende toekenning van een vergoeding voor sociale promotie;
b) (de afdeling 6 van hoofdstuk IV van de herstelwet van 22 januari 1985 houdende sociale bepalingen;) <W 1985-01-22/30, art. 139, � 1, 009>
c) de wet van 19 juli 1976 tot instelling van een verlof voor de uitoefening van een politiek mandaat.
(5� gedurende de tijd dat de werknemer afwezig is wegens maatregelen van voorlopige vrijheidsberoving waarvan hij het voorwerp is.) <W 1983-11-29/31, art. 1, 006>
```

### employment-contracts-act-1978 p-eca1716041c4fb19970a9bd4 (cited by lk-ac81ed72-edfd-432d-9177-a8d669016410)

```text
Art. 29.[1 In alle gevallen waarin de uitvoering van de arbeidsovereenkomst wordt geschorst en de werknemer recht heeft op uitkeringen wegens tijdelijke werkloosheid, met uitzondering van de schorsing van de uitvoering van de arbeidsovereenkomst wegens overmacht, heeft de werknemer waarvan het maandloon niet hoger is dan 4.000 euro, voor iedere dag die wordt gedekt door een tijdelijke werkloosheidsuitkering, recht op een toeslag van 5 euro, dit onverminderd de wettelijke of conventionele supplementen bedoeld in artikel 51, � 8, en artikel 77/4, � 7. De werknemer waarvan het maandloon hoger is dan 4.000 euro heeft recht op die toeslag van zodra hij in hetzelfde jaar bij dezelfde werkgever meer dan 26 dagen tijdelijke werkloosheid telt, [2 en dit voor elke dag gedekt door een tijdelijke werkloosheidsuitkering vanaf de 27e dag]2, de dagen tijdelijke werkloosheid wegens overmacht buiten beschouwing gelaten.
Het bedrag van de in het eerste lid bedoelde toeslag is gekoppeld aan de spilindex geldend op 1 januari 2024 en wordt verhoogd of verminderd overeenkomstig de bepalingen van de wet van 2 augustus 1971 houdende inrichting van een stelsel waarbij de wedden, lonen, pensioenen, toelagen en tegemoetkomingen ten laste van de openbare schatkist, sommige sociale uitkeringen, de bezoldigingsgrenzen waarmee rekening dient gehouden bij de berekening van sommige bijdragen van de sociale zekerheid der arbeiders, alsmede de verplichtingen op sociaal gebied opgelegd aan de zelfstandigen, aan het indexcijfer van de consumptieprijzen worden gekoppeld.
De werkgever is ertoe gehouden deze toeslag te betalen, tenzij de betaling daarvan door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst ten laste wordt gelegd van het Fonds voor Bestaanszekerheid.
[3 De werkgever is er niet toe gehouden deze toeslag te betalen indien de werknemer de toepassing geniet van een collectieve arbeidsovereenkomst die hem, in geval van tijdelijke werkloosheid, de betaling van een percentage van zijn loon waarborgt en alleen voor zover dit percentage de werknemer een bedrag waarborgt dat ten minste gelijkwaardig is aan datgene waarop hij krachtens het eerste lid recht zou hebben.]3]1
----------
(1)<W 2023-11-05/04, art. 21, 113; Inwerkingtreding : 01-01-2024>
(2)<W 2023-12-22/06, art. 100, 112; Inwerkingtreding : 01-01-2024>
(3)<W 2023-12-22/06, art. 101, 112; Inwerkingtreding : 01-01-2024>
```

### employment-contracts-act-1978 p-2b10fc13a6f64d1d363ca44e (context by lk-ac81ed72-edfd-432d-9177-a8d669016410)

```text
Art. 30.(� 1.) De werknemer heeft het recht om van het werk afwezig te zijn, met behoud van zijn normaal loon, ter gelegenheid van familiegebeurtenissen, voor de vervulling van staatsburgerlijke verplichtingen of van burgerlijke opdrachten en in geval van (verschijning voor het gerecht). <W 1985-07-18/33, art. 6, 011> <W 2001-08-10/59, art. 27, 047; Inwerkingtreding : 01-07-2002>
Om gerechtigd te zijn op het loon moet de werknemer de werkgever vooraf verwittigen; indien dit hem niet mogelijk is, moet hij de werkgever zo spoedig mogelijk verwittigen; hij moet het verlof gebruiken voor het doel waarvoor het is toegestaan.
Onverminderd gunstiger bepalingen van individuele of collectieve arbeidsovereenkomsten, bepaalt de Koning, na advies van de Nationale Arbeidsraad welke familiegebeurtenissen, staatsburgerlijke verplichtingen en burgerlijke opdrachten alsmede welke verschijningen voor het gerecht in aanmerking komen voor de toepassing van het eerste lid. Onder dezelfde voorwaarden stelt de Koning voor alle werknemers het aantal dagen vast gedurende welke de werknemer van het werk mag wegblijven met behoud van loon. Daarenboven kan Hij de vereisten inzake de regelmatige aanwezigheid vaststellen.
[� 2. [4 De werknemer heeft het recht om van het werk afwezig te zijn, ter gelegenheid van de geboorte van een kind waarvan de afstamming langs zijn zijde vaststaat, gedurende vijftien dagen, door hem te kiezen binnen vier maanden te rekenen vanaf de dag van de bevalling.
Het recht op vijftien dagen geboorteverlof, zoals bedoeld in het eerste lid, wordt opgetrokken tot twintig dagen voor de geboortes die plaatsvinden vanaf 1 januari 2023.]4
[1 Bij ontstentenis van een werknemer bedoeld in het [3 eerste lid]3, komt datzelfde recht toe aan de werknemer die op het ogenblik van geboorte :
1� [4 ...]4
2� wettelijk samenwoont met diegene ten aanzien van wie de afstamming vaststaat en bij wie het kind zijn hoofdverblijfplaats heeft, en niet is verbonden door een band van bloedverwantschap die leidt tot een huwelijksverbod waarvoor de Koning geen ontheffing kan verlenen;
3� sedert een onafgebroken periode van drie jaar voorafgaand aan de geboorte op permanente en affectieve wijze samenwoont met diegene ten aanzien van wie de afstamming vaststaat en bij wie het kind zijn hoofdverblijfplaats heeft, en niet is verbonden door een band van bloedverwantschap die leidt tot een huwelijksverbod waarvoor de Koning geen ontheffing kan verlenen. Het bewijs van samenwoning en hoofdverblijf wordt geleverd aan de hand van een uittreksel uit het bevolkingsregister. [4 De voorwaarde onder 2� en 3� inzake de hoofdverblijfplaats van het kind is niet van toepassing wanneer het kind levenloos wordt geboren.]4
Slechts ��n werknemer heeft het recht op [4 geboorteverlof]4, zoals bedoeld in het vorige lid, ter gelegenheid van de geboorte van eenzelfde kind. De werknemers, die recht op [4 geboorteverlof]4 openen door het [3 derde lid]3 respectievelijk [4 ...]4 2� en 3�, hebben achtereenvolgens voorrang op elkaar.
Het recht op moederschapsverlof, zoals bedoeld in artikel 39 van de arbeidswet van 16 maart 1971, sluit, in voorkomend geval, voor een zelfde ouder het recht op [4 geboorteverlof]4 uit, dat wordt geopend door de vorige leden.
Het recht op [4 geboorteverlof]4, dat wordt geopend door het [3 derde lid]3, wordt, in voorkomend geval, in mindering gebracht van het recht op adoptieverlof, zoals bedoeld in artikel 30ter. Het brengt in voorkomend geval, evenmin andere burgerlijke, sociale of economische rechten met zich mee.
De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, de nadere regels inzake de toekenning van [4 geboorteverlof]4, bij voldoen aan de voorwaarden zoals omschreven in het [3 derde lid]3.]1
Gedurende de eerste drie dagen afwezigheid geniet de werknemer het behoud van zijn loon. <W 2008-12-22/32, art. 131, 069; Inwerkingtreding : 01-04-2009; zie ook art. 135>
Gedurende de volgende [4 twaalf dagen]4 [3 en de bijkomende dagen als bedoeld in het tweede lid, [4 ...]4]3 geniet de werknemer een uitkering waarvan het bedrag wordt bepaald door de Koning en die hem wordt uitbetaald in het raam van de verzekering voor geneeskundige verzorging en uitkeringen.] <W 2001-08-10/59, art. 27, 047; Inwerkingtreding : 01-07-2002>
� 3. (oude � 3) (...) <W 2004-07-09/30, art. 292, 058; Inwerkingtreding : 25-07-2004>
(� 3. (oude � 4) De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, (nadere regels vastleggen) inzake toepassing van het in (� 2) bedoelde recht ten aanzien van bepaalde werknemers die niet worden tewerkgesteld in een arbeidsregeling gespreid over 5 dagen per week. In dit geval kan de Koning de bepaling van artikel 4, � 2 van de wet van 17 maart 1987 betreffende de invoering van nieuwe arbeidsregelingen in de ondernemingen niet toepasselijk verklaren. <Erratum, zie B.St. 04.10.2002, p. 45091>) <W 2002-08-02/45, art. 95, 054 Inwerkingtreding : 29-08-2002> <W 2004-07-09/30, art. 292, 058; Inwerkingtreding : 25-07-2004>
[4 � 3/1. De werknemer die gebruik wenst te maken van het recht op geboorteverlof, zoals bedoeld in paragraaf 2, stelt zijn werkgever hier vooraf van in kennis.]4
[2 � 4. De werkgever stelt geen handelingen die ertoe strekken eenzijdig een einde te maken aan de arbeidsovereenkomst van de werknemer die gebruik maakt van zijn recht op [4 geboorteverlof]4, gedurende een periode die ingaat op het ogenblik [4 van de kennisgeving aan de werkgever en uiterlijk op de eerste dag van het geboorteverlof en eindigt vijf maanden te rekenen vanaf de dag van de bevalling]4, behalve om redenen die vreemd zijn aan de opname van het [4 geboorteverlof]4.
De werkgever levert het bewijs dat zulke redenen voorhanden zijn. [4 Op verzoek van de werknemer stelt de werkgever hem er schriftelijk van in kennis.]4
```

### employment-contracts-act-1978 p-ddc45b91d0859e2734a95fd5 (context by lk-ac81ed72-edfd-432d-9177-a8d669016410)

```text
Art. 130ter. <W 1985-07-17/41, art. 19, 010> De studenten beoogd in deze titel behouden ten aanzien van de verschillende regelingen inzake sociale zekerheid, hun hoedanigheid van personen ten laste.
TITEL VIII. _ (oude TITEL VII) SLOTBEPALINGEN. <W 1996-12-06/30, art. 3, 039; Inwerkingtreding : 1997-03-01>
```

### employment-contracts-act-1978 p-64839e5c2bc0c718cd0ff6dd (cited by lk-ac81ed72-edfd-432d-9177-a8d669016410)

```text
Art. 131.Voor de toepassing van [1 de artikelen 65, [2 69, 86 en 104]2 ]1 worden de commissielonen en veranderlijke verdiensten berekend naar het loon van de twaalf voorafgaande maanden.
((Jaarlijks worden [1 de loonbedragen bepaald bij de artikelen 22bis, [3 29,]3 [2 65, 69, 86 en 104]2 ]1) [4 , evenals het budget bepaald door of krachtens artikel 39ter, � 1,]4 aangepast aan het indexcijfer van de conventionele lonen voor bedienden van het derde trimester overeenkomstig de volgende formule : het nieuwe bedrag is gelijk aan het basisbedrag vermenigvuldigd met het nieuwe indexcijfer en gedeeld door het aanvangsindexcijfer. Het resultaat wordt afgerond (op de euro). <KB 2001-11-28/30, art. 1, 049; Inwerkingtreding : 01-01-2002 en bevestigd door W 2002-06-26/47, art. 9, 053; Inwerkingtreding : 01-01-2002> <W 2006-12-27/32, art. 180, 064; Inwerkingtreding : 07-01-2007>
De nieuwe bedragen worden in het Belgisch Staatsblad bekendgemaakt. Zij treden in werking op 1 januari van het jaar dat volgt op dat van hun aanpassing.
Voor de toepassing van het tweede lid wordt begrepen onder :
1� het indexcijfer van de conventionele lonen voor bedienden : het indexcijfer zoals vastgesteld door [2 de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg]2 op basis van de berekening van het gemiddelde van de lonen, zoals vastgesteld bij collectieve arbeidsovereenkomst van de volwassen bedienden van de particuliere sector;
2� het basisbedrag : het bedrag dat op 1 januari 1985 van kracht is;
3� het nieuwe indexcijfer : het indexcijfer van het derde trimester van 1985 en van de volgende jaren;
4� het aanvangsindexcijfer : het indexcijfer van het derde trimester van 1984.) <W 1985-01-22/30, art. 64, 009>
----------
(1)<W 2011-04-12/05, art. 31, 071; Inwerkingtreding : 01-01-2012>
(2)<W 2013-12-26/08, art. 24, 080; Inwerkingtreding : 01-01-2014>
(3)<W 2023-11-05/04, art. 22, 113; Inwerkingtreding : 01-01-2024>
(4)<W 2024-05-15/19, art. 140, 116; Inwerkingtreding : 01-04-2025>
```

### employment-contracts-act-1978 p-07f0e0b3e3757836f9cc3007 (context by lk-ac81ed72-edfd-432d-9177-a8d669016410)

```text
Art. 131bis. <Ingevoegd bij W 1992-06-26/30, art. 100, 028; Inwerkingtreding : 10-07-1992> Het orgaan dat met toepassing van deze wet werd geraadpleegd, deelt zijn advies mee binnen twee maanden nadat het verzoek is gedaan; zoniet, wordt er niet op gewacht.
```

### economic-law-code-2013 p-04f1b9c25fbed2fedd643c08 (context by lk-e0725af2-ec2d-4281-a50c-d75289a66a8b)

```text
Art. VI.52.[1 � 1. De uitoefening van het herroepingsrecht be�indigt de verplichting voor de partijen om:
1� de overeenkomst op afstand uit te voeren, of
2� een overeenkomst op afstand te sluiten, in het geval de consument een aanbod heeft gedaan.
� 2. [2 Onverminderd de toepassing van artikel VII. 92, eerste en tweede lid,]2 stelt de uitoefening door de consument van zijn herroepingsrecht voor een overeenkomst op afstand overeenkomstig de artikelen VI.47 tot en met VI.52, � 1, automatisch een einde aan elke aanvullende overeenkomst, zonder kosten voor de consument, behoudens de kosten bedoeld in artikel VI.50, � 2, en artikel VI.51.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
(2)<W 2014-04-19/39, art. 22, 021; Inwerkingtreding : 01-04-2015>
```

### economic-law-code-2013 p-53853f18702b433692b4f396 (cited by lk-e0725af2-ec2d-4281-a50c-d75289a66a8b)

```text
Art. VI.53.[1 De consument kan het herroepingsrecht waarin artikel VI.47 voorziet niet uitoefenen voor:
1� [3 dienstenovereenkomsten na volledige uitvoering van de dienst maar, als de overeenkomst voor de consument een betalingsverplichting inhoudt, enkel als de uitvoering is begonnen met de voorafgaande uitdrukkelijke toestemming van de consument, en mits de consument heeft erkend dat hij zijn herroepingsrecht verliest zodra de onderneming de overeenkomst volledig heeft uitgevoerd;]3
2� de levering of verstrekking van goederen of diensten waarvan de prijs gebonden is aan schommelingen op de financi�le markt waarop de onderneming geen invloed heeft en die zich binnen de herroepingstermijn kunnen voordoen;
3� de levering van volgens specificaties van de consument vervaardigde goederen, of die duidelijk voor een specifieke persoon bestemd zijn;
4� de levering van goederen die snel bederven of met een beperkte houdbaarheid;
5� de levering van verzegelde goederen die niet geschikt zijn om te worden teruggezonden om redenen van gezondheidsbescherming of hygi�ne en waarvan de verzegeling na de levering is verbroken;
6� de levering van goederen die na levering door hun aard onherroepelijk vermengd zijn met andere producten;
7� de levering van alcoholische dranken waarvan de prijs is overeengekomen bij de sluiting van de verkoopovereenkomst, maar waarvan de levering slechts kan plaatsvinden na 30 dagen, en waarvan de werkelijke waarde afhankelijk is van schommelingen van de markt waarop de onderneming geen invloed heeft;
8� overeenkomsten waarbij de consument de onderneming specifiek verzocht heeft hem te bezoeken om daar dringende herstellingen of onderhoud te verrichten; wanneer echter de onderneming bij een dergelijk bezoek aanvullende diensten verleent waar de consument niet expliciet om heeft gevraagd, of andere goederen levert dan vervangstukken die noodzakelijk gebruikt worden om het onderhoud of de herstellingen uit te voeren, is het herroepingsrecht op die aanvullende diensten of goederen van toepassing;
9� de levering van verzegelde audio- en verzegelde video-opnamen en verzegelde computerprogrammatuur waarvan de verzegeling na levering is verbroken;
10� de levering van kranten, tijdschriften of magazines, met uitzondering van overeenkomsten voor een abonnement op dergelijke publicaties;
11� overeenkomsten die zijn gesloten tijdens een openbare veiling;
12� de terbeschikkingstelling van accommodatie anders dan voor woondoeleinden, [2 vervoer]2, autoverhuurdiensten, catering en diensten met betrekking tot vrijetijdsbesteding, indien in de overeenkomsten een bepaalde datum of periode van uitvoering is voorzien;
13� [3 overeenkomsten voor de levering van digitale inhoud die niet op een materi�le drager is geleverd, als de uitvoering is begonnen en, ingeval de overeenkomst voor de consument een betalingsverplichting inhoudt, wanneer:
a) de consument vooraf uitdrukkelijk heeft ingestemd met de aanvang van de uitvoering tijdens de herroepingstermijn;
b) de consument heeft erkend dat hij daarmee zijn herroepingsrecht verliest, en
c) de onderneming bevestiging heeft verstrekt overeenkomstig artikel VI.46, � 7.]3
14� de overeenkomsten voor diensten voor weddenschappen en loterijen.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
```

### economic-law-code-2013 p-fe2aa6032ca0a5d40d3e9fea (cited by lk-e0725af2-ec2d-4281-a50c-d75289a66a8b)

```text
(2)<W 2014-04-02/21, art. 6, 014; Inwerkingtreding : 31-05-2014>
(3)<W 2022-05-08/01, art. 21, 107; Inwerkingtreding : 28-05-2022>
Afdeling 3. - [1 Overeenkomsten op afstand met betrekking tot financi�le diensten]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
Art. VI.53/1. [1 Deze afdeling is van toepassing op overeenkomsten op afstand met betrekking tot financi�le diensten.]1
----------
(1)<Ingevoegd bij W 2026-07-19/05, art. 12, 147; Inwerkingtreding : 14-08-2026>
```

### economic-law-code-2013 p-e71d14f5ec1be8e895f603a2 (context by lk-e0725af2-ec2d-4281-a50c-d75289a66a8b)

```text
Art. VI.54.[1 Indien overeenkomsten met betrekking tot financi�le diensten een initi�le overeenkomst over diensten omvatten, gevolgd door een reeks opeenvolgende verrichtingen of een reeks in de tijd gespreide, afzonderlijke verrichtingen, van dezelfde aard, zijn deze afdeling en de artikelen VI.44/3 en VI.61/2 alleen van toepassing op de initi�le overeenkomst.
Ingeval er geen initi�le overeenkomst over diensten is gesloten, maar wel sprake is van opeenvolgende verrichtingen of een reeks afzonderlijke verrichtingen, van dezelfde aard en in de tijd gespreid met betrekking tot dezelfde contractspartijen, zijn de artikelen VI.55, VI.56, VI.57 en VI.60 uitsluitend van toepassing op de eerste verrichting.
Wanneer er evenwel gedurende meer dan ��n jaar geen verrichting van dezelfde aard wordt uitgevoerd, wordt de volgende verrichting geacht de eerste van een nieuwe reeks verrichtingen te zijn en zijn de artikelen VI.55, VI.56, VI.57 en VI.60 van toepassing.]1
----------
(1)<W 2026-07-19/05, art. 13 , 147; Inwerkingtreding : 14-08-2026>
```

