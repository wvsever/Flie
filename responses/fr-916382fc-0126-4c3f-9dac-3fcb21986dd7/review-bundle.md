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
  "seconds": 13.5,
  "detail": "run by the remote factory executor at 4e610ab0d730311df95b43b4a14a86bf54081146"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.0,
  "detail": "run by the remote factory executor at 4e610ab0d730311df95b43b4a14a86bf54081146"
 }
]
```

## lk-17b9a2c6-4d85-4be0-a36d-75c30fd80002

- inputSha256: `7d2517aae005073373f567b6ed2713ae22e2928defe1421c9b10d46fe8b225db`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-69606f0b265720f085b50f59 (context), fire-safety-royal-decree-1994/p-e9ccac870a2f02cfa3aa0b3b (cited), fire-safety-royal-decree-1994/p-0d947975155735b1b0def7a2 (context), fire-safety-royal-decree-1994/p-a1371e72711b3bb31589b2f5 (context), fire-safety-royal-decree-1994/p-6db266901b33ad7e4380dbc3 (cited), fire-safety-royal-decree-1994/p-89afcca1f93051bc633dba18 (context), fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (context), fire-safety-royal-decree-1994/p-097bcd5d7ec882c4a7d2202b (context), fire-safety-royal-decree-1994/p-3ef6aee48e5bf3bcc7717fc2 (cited), fire-safety-royal-decree-1994/p-91b384087c9ead6fedf813f5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-17b9a2c6-4d85-4be0-a36d-75c30fd80002","kind":"obligation","title":"Exposed surfaces above suspended ceilings in escape routes","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-e9ccac870a2f02cfa3aa0b3b","quote":"In de evacuatiewegen vertonen de blootgestelde oppervlakken boven de verlaagde plafonds klasse B-s1, d0. Deze vereiste is echter niet van toepassing wanneer deze ruimtes tussen het plafond en het verlaagd plafond onderbroken zijn door verticale scheidingen E30 zodanig dat ze volumes vormen waarvan de horizontale projectie kan ingeschreven worden in een vierkant van maximum 10 m zijde."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-6db266901b33ad7e4380dbc3","quote":"zijn van toepassing op de gebouwen bedoeld in de bijlagen 2/1, 3/1 en 4/1 van dit besluit."},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de op te richten gebouwen;"},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de uitbreidingen aan bestaande gebouwen maar beperkt tot het gedeelte van de uitbreiding."},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"<KB 2016-12-07/20, art. 93, 009; Inwerkingtreding : 01-04-2017>"},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"<KB 2003-04-04/58, art. 1, 005; Inwerkingtreding : 04-04-2003>"}],"actor":{"text":"Building finish designer","evidenceIds":["e1"]},"action":{"text":"Under Annex 5/1 point 4.3, exposed surfaces above suspended ceilings in evacuation routes must exhibit class B-s1,d0.","evidenceIds":["e1"]},"conditions":[{"text":"The applicable building or extension falls within the Royal Decree's Annex 5/1 scope, including the relevant Annex 2/1, 3/1 or 4/1 and Article 1 scope. Establish the applicable permit regime.","evidenceIds":["e2","e3","e4"]}],"exceptions":[{"text":"This requirement does not apply when E30 vertical partitions subdivide the space between the ceiling and suspended ceiling into volumes whose horizontal projections each fit within a square of side at most 10 m.","evidenceIds":["e1"]}],"limitations":["Archived Dutch consolidated Royal Decree. Confirm applicable annex, classification, permit date, exclusions, referenced tables, standards and fire authority interpretation. Missing table images require authentic publication. Not a design certificate.","Candidate revision; verify exact applicable annex, permit-date rules including Article 2, any derogation and source version before project use. Independent reviews of the revised digest remain required."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-04-01","evidenceIds":["e5","e6"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 7, Art. 1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-17b9a2c6-4d85-4be0-a36d-75c30fd80004

- inputSha256: `b5a405eb05881766835cf85422cb2fb4cea04df54250cf4ef50baea99ceeb7c2`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-0d947975155735b1b0def7a2 (context), fire-safety-royal-decree-1994/p-4f002fb0ff14e78f12f87843 (cited), fire-safety-royal-decree-1994/p-8b7525834def6a781f70a824 (context), fire-safety-royal-decree-1994/p-a1371e72711b3bb31589b2f5 (context), fire-safety-royal-decree-1994/p-6db266901b33ad7e4380dbc3 (cited), fire-safety-royal-decree-1994/p-89afcca1f93051bc633dba18 (context), fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (context), fire-safety-royal-decree-1994/p-097bcd5d7ec882c4a7d2202b (context), fire-safety-royal-decree-1994/p-3ef6aee48e5bf3bcc7717fc2 (cited), fire-safety-royal-decree-1994/p-91b384087c9ead6fedf813f5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-17b9a2c6-4d85-4be0-a36d-75c30fd80004","kind":"exception","title":"Facade window and door profiles and glazing","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-4f002fb0ff14e78f12f87843","quote":"(5) de raam- en deurprofielen en de beglazing van de gevel zijn niet onderworpen aan de eisen."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-6db266901b33ad7e4380dbc3","quote":"zijn van toepassing op de gebouwen bedoeld in de bijlagen 2/1, 3/1 en 4/1 van dit besluit."},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de op te richten gebouwen;"},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de uitbreidingen aan bestaande gebouwen maar beperkt tot het gedeelte van de uitbreiding."},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"<KB 2022-05-20/16, art. 49, 010; Inwerkingtreding : 01-07-2022>"},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"<KB 2003-04-04/58, art. 1, 005; Inwerkingtreding : 04-04-2003>"}],"actor":{"text":"Building facade designer applying Table V","evidenceIds":["e1"]},"action":{"text":"Under Annex 5/1 Table V footnote (5), window and door profiles and facade glazing are exempt from the requirements of that table; the exemption does not waive other applicable fire-safety obligations.","evidenceIds":["e1"]},"conditions":[{"text":"The applicable building or extension falls within the Royal Decree's Annex 5/1 scope, including the relevant Annex 2/1, 3/1 or 4/1 and Article 1 scope. Establish the applicable permit regime.","evidenceIds":["e2","e3","e4"]}],"limitations":["Archived Dutch consolidated Royal Decree. Confirm applicable annex, classification, permit date, exclusions, referenced tables, standards and fire authority interpretation. Missing table images require authentic publication. Not a design certificate.","Candidate revision; verify exact applicable annex, permit-date rules including Article 2, any derogation and source version before project use. Independent reviews of the revised digest remain required."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-01","evidenceIds":["e5","e6"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 7, Art. 1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-17b9a2c6-4d85-4be0-a36d-75c30fd80005

- inputSha256: `fe84a5f7e74db8cd3c76cbc76fc14d38783da08161acb7cf7b5b8e19a3ca782f`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-0d947975155735b1b0def7a2 (cited), fire-safety-royal-decree-1994/p-4f002fb0ff14e78f12f87843 (cited), fire-safety-royal-decree-1994/p-8b7525834def6a781f70a824 (context), fire-safety-royal-decree-1994/p-e9ccac870a2f02cfa3aa0b3b (context), fire-safety-royal-decree-1994/p-a1371e72711b3bb31589b2f5 (context), fire-safety-royal-decree-1994/p-6db266901b33ad7e4380dbc3 (cited), fire-safety-royal-decree-1994/p-89afcca1f93051bc633dba18 (context), fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (context), fire-safety-royal-decree-1994/p-86271f54fa3c25359dce8730 (context), fire-safety-royal-decree-1994/p-f9a8ad2f57d010c53215eb33 (cited), fire-safety-royal-decree-1994/p-4a78e8f2a68352b36815597f (cited), fire-safety-royal-decree-1994/p-f0982cac7c39b2b9cf0c5204 (context), fire-safety-royal-decree-1994/p-0c0fb7880965a83132f48876 (cited), fire-safety-royal-decree-1994/p-fcc659e703cd72986f0939b7 (context), fire-safety-royal-decree-1994/p-097bcd5d7ec882c4a7d2202b (context), fire-safety-royal-decree-1994/p-3ef6aee48e5bf3bcc7717fc2 (cited), fire-safety-royal-decree-1994/p-91b384087c9ead6fedf813f5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-17b9a2c6-4d85-4be0-a36d-75c30fd80005","kind":"exception","title":"Facade small equipment and decoration exemption from the Table V outer-cladding requirement","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-4f002fb0ff14e78f12f87843","quote":"(6) de deuren, de gevelversieringen, de voegen en de technische uitrustingen in de gevel, zoals uithangborden, verlichtingstoestellen, verluchtingsroosters, afvoergoten, plantenbakken en muurdoorvoeren van verwarmingsinstallaties, zijn niet onderworpen aan de eisen voor zover de totale zichtbare oppervlakte ervan kleiner is dan 5 % van de zichtbare oppervlakte van de desbetreffende gevel."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0d947975155735b1b0def7a2","quote":"Buitenbekleding (6) in uiteindelijke toepassings-voorwaarden (1)"},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-6db266901b33ad7e4380dbc3","quote":"zijn van toepassing op de gebouwen bedoeld in de bijlagen 2/1, 3/1 en 4/1 van dit besluit."},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de op te richten gebouwen;"},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de uitbreidingen aan bestaande gebouwen maar beperkt tot het gedeelte van de uitbreiding."},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"De basisnormen zijn niet van toepassing op bestaande gebouwen."},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-f9a8ad2f57d010c53215eb33","quote":"Het punt 6.1 is niet van toepassing op een gevel die werd getest volgens"},{"id":"e8","sourceId":"fire-safety-royal-decree-1994","passageId":"p-4a78e8f2a68352b36815597f","quote":"De punten 6.1 tot 6.3 zijn niet van toepassing op de gevels van een gebouw waarvoor de aanvraag voor de bouw werd ingediend"},{"id":"e9","sourceId":"fire-safety-royal-decree-1994","passageId":"p-4a78e8f2a68352b36815597f","quote":"1 juli 2022 als het voldoet aan de volgende voorwaarden."},{"id":"e10","sourceId":"fire-safety-royal-decree-1994","passageId":"p-4a78e8f2a68352b36815597f","quote":"Een maximum van 5 % van de zichtbare oppervlakte van de gevels is niet onderworpen aan deze vereiste."},{"id":"e11","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0c0fb7880965a83132f48876","quote":"(2)<KB 2022-05-20/16, art. 27, 010; Inwerkingtreding : 01-07-2022>"},{"id":"e12","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"<KB 2022-05-20/16, art. 49, 010; Inwerkingtreding : 01-07-2022>"},{"id":"e13","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"<KB 2003-04-04/58, art. 1, 005; Inwerkingtreding : 04-04-2003>"}],"actor":{"text":"Building facade designer applying Table V","evidenceIds":["e1"]},"action":{"text":"Under Annex 5/1 Table V footnote (6), attached to the outer-cladding row, the facade's doors, facade decorations, joints and technical equipment in the facade (such as signs, light fittings, ventilation grilles, gutters, planters and wall passages of heating installations) are not subject to the Table V outer-cladding requirements, provided their total visible area is less than 5% of the visible area of the facade concerned. The exemption does not waive other fire-safety requirements.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Scope: the building is a new building, or an extension of an existing building and then only the extension part (Art. 1; the basic standards do not apply to existing buildings, defined in Art. 1 as high and medium-rise buildings whose building application was filed before 26 May 1995 and low buildings whose application was filed before 1 January 1998), and it is a building referred to in Annex 2/1, 3/1 or 4/1 (Annex 5/1 point 1). Which version of the annexes applies depends on the date of the building permit application; the scope points of Annexes 2/1, 3/1 and 4/1 and the Annex 1 definitions are archived only as images, so the exact scope and exclusions of those annexes (for example single-family houses) remain unknown. Industrial buildings fall under Annex 6 (from applications filed on or after 15 August 2009, Annex 6 point 1.2.1).","evidenceIds":["e3","e4","e5","e6"]}],"exceptions":[{"text":"Point 6.1 (including Table V and its type solutions) does not apply to a facade tested to one of the test standards listed in point 6.2 that met the performance criteria of the documents listed there (large-scale test).","evidenceIds":["e7"]},{"text":"Points 6.1 to 6.3 do not apply to the facades of a building whose building application was filed before 1 July 2022 if it meets point 6.4 instead: facade claddings class D-s3,d1 (low buildings) or B-s3,d1 (medium-rise and high buildings), with at most 5% of the visible area of the facades not subject to that requirement.","evidenceIds":["e8","e9","e10"]}],"timing":[{"text":"Point 6 (facades) of Annex 5/1 is in its current wording from 1 July 2022 (royal decree of 20 May 2022, art. 27); facades of buildings whose application was filed before that date may use point 6.4 instead.","evidenceIds":["e11"]}],"quantities":[{"text":"Total visible area of the listed items, taken together, strictly less than 5% of the visible area of the facade concerned; exactly 5% does not qualify. (Point 6.4 has its own separate allowance of at most 5%, inclusive.)","evidenceIds":["e1"]}],"limitations":["Archived Dutch consolidated Royal Decree. Confirm applicable annex, classification, permit date, exclusions, referenced tables, standards and fire authority interpretation. Missing table images require authentic publication. Not a design certificate.","Art. 2 second paragraph (since 1 April 2017): a building is also deemed to meet a technical specification if it meets the corresponding specification that applies to a building of the same category whose building application was filed later. Annexes 1, 2/1, 3/1 and 4/1 are archived only as images: their definitions (such as low, medium-rise and high building) and scope points stay unknown here. Regional rules may add requirements.","LR5 improvement 2026-12-16: added the Annex 5/1 and Art. 1 scope condition, tied the exemption to the Table V outer-cladding row, added the point 6.2 large-scale-test and point 6.4 (applications before 1 July 2022) exceptions, the strict 5% boundary and the 1 July 2022 wording date; removed the stale 'unreviewed research' note. Independent review of the new digest is required."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-01","evidenceIds":["e12","e13"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 7, Art. 1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-17b9a2c6-4d85-4be0-a36d-75c30fd80006

- inputSha256: `1fe762fcffe71741c55e469b344d27dba269d8921cf776e766d3ae64acce05ab`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-0d947975155735b1b0def7a2 (context), fire-safety-royal-decree-1994/p-4f002fb0ff14e78f12f87843 (cited), fire-safety-royal-decree-1994/p-8b7525834def6a781f70a824 (context), fire-safety-royal-decree-1994/p-a1371e72711b3bb31589b2f5 (context), fire-safety-royal-decree-1994/p-6db266901b33ad7e4380dbc3 (cited), fire-safety-royal-decree-1994/p-89afcca1f93051bc633dba18 (context), fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (context), fire-safety-royal-decree-1994/p-86271f54fa3c25359dce8730 (context), fire-safety-royal-decree-1994/p-f9a8ad2f57d010c53215eb33 (cited), fire-safety-royal-decree-1994/p-4a78e8f2a68352b36815597f (cited), fire-safety-royal-decree-1994/p-f0982cac7c39b2b9cf0c5204 (context), fire-safety-royal-decree-1994/p-0c0fb7880965a83132f48876 (cited), fire-safety-royal-decree-1994/p-fcc659e703cd72986f0939b7 (context), fire-safety-royal-decree-1994/p-097bcd5d7ec882c4a7d2202b (context), fire-safety-royal-decree-1994/p-3ef6aee48e5bf3bcc7717fc2 (cited), fire-safety-royal-decree-1994/p-91b384087c9ead6fedf813f5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-17b9a2c6-4d85-4be0-a36d-75c30fd80006","kind":"obligation","title":"No EPS or XPS insulation when a medium-rise facade uses the continuous-cavity type solution (Annex 5/1 point 6.1.2.1)","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-4f002fb0ff14e78f12f87843","quote":"6.1.2.1 Typeoplossing voor gevel met doorlopende luchtspouw"},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-4f002fb0ff14e78f12f87843","quote":"De isolatie mag niet van het type EPS"},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-4f002fb0ff14e78f12f87843","quote":"of XPS"},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-4f002fb0ff14e78f12f87843","quote":"Voor de middelhoge gebouwen kunnen de wezenlijke onderdelen van de gevel klasse E vertonen indien de gevel voldoet aan"},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-6db266901b33ad7e4380dbc3","quote":"zijn van toepassing op de gebouwen bedoeld in de bijlagen 2/1, 3/1 en 4/1 van dit besluit."},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de op te richten gebouwen;"},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de uitbreidingen aan bestaande gebouwen maar beperkt tot het gedeelte van de uitbreiding."},{"id":"e8","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"De basisnormen zijn niet van toepassing op bestaande gebouwen."},{"id":"e9","sourceId":"fire-safety-royal-decree-1994","passageId":"p-f9a8ad2f57d010c53215eb33","quote":"Het punt 6.1 is niet van toepassing op een gevel die werd getest volgens"},{"id":"e10","sourceId":"fire-safety-royal-decree-1994","passageId":"p-4a78e8f2a68352b36815597f","quote":"De punten 6.1 tot 6.3 zijn niet van toepassing op de gevels van een gebouw waarvoor de aanvraag voor de bouw werd ingediend"},{"id":"e11","sourceId":"fire-safety-royal-decree-1994","passageId":"p-4a78e8f2a68352b36815597f","quote":"1 juli 2022 als het voldoet aan de volgende voorwaarden."},{"id":"e12","sourceId":"fire-safety-royal-decree-1994","passageId":"p-4a78e8f2a68352b36815597f","quote":"Een maximum van 5 % van de zichtbare oppervlakte van de gevels is niet onderworpen aan deze vereiste."},{"id":"e13","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0c0fb7880965a83132f48876","quote":"(2)<KB 2022-05-20/16, art. 27, 010; Inwerkingtreding : 01-07-2022>"},{"id":"e14","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"<KB 2022-05-20/16, art. 49, 010; Inwerkingtreding : 01-07-2022>"},{"id":"e15","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"<KB 2003-04-04/58, art. 1, 005; Inwerkingtreding : 04-04-2003>"}],"actor":{"text":"Designer or contractor of the facade of a medium-rise building that relies on the type solution of point 6.1.2.1","evidenceIds":["e1","e4"]},"action":{"text":"In the type solution for a facade with a continuous air cavity (point 6.1.2.1), the insulation must not be EPS (expanded polystyrene) or XPS (extruded polystyrene). This is a condition of using that optional type solution, not a general ban on EPS or XPS in facades.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The building is medium-rise and its essential facade components are class E instead of meeting the Table V requirement of A2-s3,d0, which point 6.1.2 allows only if the facade meets one of the type solutions; this record covers the continuous-air-cavity type solution of point 6.1.2.1.","evidenceIds":["e4","e1"]},{"text":"Scope: the building is a new building, or an extension of an existing building and then only the extension part (Art. 1; the basic standards do not apply to existing buildings, defined in Art. 1 as high and medium-rise buildings whose building application was filed before 26 May 1995 and low buildings whose application was filed before 1 January 1998), and it is a building referred to in Annex 2/1, 3/1 or 4/1 (Annex 5/1 point 1). Which version of the annexes applies depends on the date of the building permit application; the scope points of Annexes 2/1, 3/1 and 4/1 and the Annex 1 definitions are archived only as images, so the exact scope and exclusions of those annexes (for example single-family houses) remain unknown. Industrial buildings fall under Annex 6 (from applications filed on or after 15 August 2009, Annex 6 point 1.2.1).","evidenceIds":["e5","e6","e7","e8"]}],"exceptions":[{"text":"Point 6.1 (including Table V and its type solutions) does not apply to a facade tested to one of the test standards listed in point 6.2 that met the performance criteria of the documents listed there (large-scale test).","evidenceIds":["e9"]},{"text":"Points 6.1 to 6.3 do not apply to the facades of a building whose building application was filed before 1 July 2022 if it meets point 6.4 instead: facade claddings class D-s3,d1 (low buildings) or B-s3,d1 (medium-rise and high buildings), with at most 5% of the visible area of the facades not subject to that requirement.","evidenceIds":["e10","e11","e12"]}],"timing":[{"text":"Point 6 (facades) of Annex 5/1 is in its current wording from 1 July 2022 (royal decree of 20 May 2022, art. 27); facades of buildings whose application was filed before that date may use point 6.4 instead.","evidenceIds":["e13"]}],"limitations":["Archived Dutch consolidated Royal Decree. Confirm applicable annex, classification, permit date, exclusions, referenced tables, standards and fire authority interpretation. Missing table images require authentic publication. Not a design certificate.","Art. 2 second paragraph (since 1 April 2017): a building is also deemed to meet a technical specification if it meets the corresponding specification that applies to a building of the same category whose building application was filed later. Annexes 1, 2/1, 3/1 and 4/1 are archived only as images: their definitions (such as low, medium-rise and high building) and scope points stay unknown here. Regional rules may add requirements.","Point 6.1.2.1 also requires fire barriers (positions, spacing and specifications); they are not covered here. Type solution 1 without a continuous cavity (point 6.1.2.2.1) contains the same EPS/XPS exclusion and is not covered by this record. A facade whose essential components meet A2-s3,d0 (Table V) does not need a type solution.","LR5 improvement 2026-12-16: recast from a stand-alone prohibition into a condition of the optional point 6.1.2.1 type solution (kind obligation), added the point 6.1.2 trigger, the Annex 5/1 and Art. 1 scope condition, the point 6.2 and 6.4 exceptions and the 1 July 2022 wording date; removed the stale 'unreviewed research' note. Independent review of the new digest is required."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-01","evidenceIds":["e14","e15"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 7, Art. 1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-17b9a2c6-4d85-4be0-a36d-75c30fd80007

- inputSha256: `3ad65f6d6db3ab5b9bf645835891d67218cc7de3198e3b8f06bc1d397149e2a7`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-f9a8ad2f57d010c53215eb33 (context), fire-safety-royal-decree-1994/p-4a78e8f2a68352b36815597f (cited), fire-safety-royal-decree-1994/p-f0982cac7c39b2b9cf0c5204 (context), fire-safety-royal-decree-1994/p-a1371e72711b3bb31589b2f5 (context), fire-safety-royal-decree-1994/p-6db266901b33ad7e4380dbc3 (cited), fire-safety-royal-decree-1994/p-89afcca1f93051bc633dba18 (context), fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (context), fire-safety-royal-decree-1994/p-097bcd5d7ec882c4a7d2202b (context), fire-safety-royal-decree-1994/p-3ef6aee48e5bf3bcc7717fc2 (cited), fire-safety-royal-decree-1994/p-91b384087c9ead6fedf813f5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-17b9a2c6-4d85-4be0-a36d-75c30fd80007","kind":"obligation","title":"Raised floor exposed surface classification","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-4a78e8f2a68352b36815597f","quote":"In de evacuatiewegen vertonen de blootgestelde oppervlakken onder de verhoogde vloeren klasse B-s1, d2."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-4a78e8f2a68352b36815597f","quote":"In de lokalen die geen evacuatieweg zijn, vertonen de blootgestelde oppervlakken onder de verhoogde vloeren klasse C-s1, d2."},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-4a78e8f2a68352b36815597f","quote":"De in de twee eerste alinea's vermelde vereisten zijn niet van toepassing op de elektrische- en datakabels."},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-6db266901b33ad7e4380dbc3","quote":"zijn van toepassing op de gebouwen bedoeld in de bijlagen 2/1, 3/1 en 4/1 van dit besluit."},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de op te richten gebouwen;"},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de uitbreidingen aan bestaande gebouwen maar beperkt tot het gedeelte van de uitbreiding."},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"De basisnormen zijn niet van toepassing op bestaande gebouwen."},{"id":"e8","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"<KB 2022-05-20/16, art. 49, 010; Inwerkingtreding : 01-07-2022>"},{"id":"e9","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"<KB 2003-04-04/58, art. 1, 005; Inwerkingtreding : 04-04-2003>"}],"actor":{"text":"Building designer or contractor selecting raised floor systems","evidenceIds":["e1","e2"]},"action":{"text":"Under Annex 5/1 point 7, exposed surfaces beneath raised floors are class B-s1,d2 in escape routes and class C-s1,d2 in rooms that are not escape routes (alternative branches by location).","evidenceIds":["e1","e2"]},"conditions":[{"text":"Scope: the building is a new building, or an extension of an existing building and then only the extension part (Art. 1; the basic standards do not apply to existing buildings, defined in Art. 1 as high and medium-rise buildings whose building application was filed before 26 May 1995 and low buildings whose application was filed before 1 January 1998), and it is a building referred to in Annex 2/1, 3/1 or 4/1 (Annex 5/1 point 1). Which version of the annexes applies depends on the date of the building permit application; the scope points of Annexes 2/1, 3/1 and 4/1 and the Annex 1 definitions are archived only as images, so the exact scope and exclusions of those annexes (for example single-family houses) remain unknown. Industrial buildings fall under Annex 6 (from applications filed on or after 15 August 2009, Annex 6 point 1.2.1).","evidenceIds":["e4","e5","e6","e7"]}],"exceptions":[{"text":"The requirements of the first two paragraphs of point 7 do not apply to electrical and data cables.","evidenceIds":["e3"]}],"limitations":["Archived Dutch consolidated Royal Decree. Confirm applicable annex, classification, permit date, exclusions, referenced tables, standards and fire authority interpretation. Missing table images require authentic publication. Not a design certificate.","Art. 2 second paragraph (since 1 April 2017): a building is also deemed to meet a technical specification if it meets the corresponding specification that applies to a building of the same category whose building application was filed later. Annexes 1, 2/1, 3/1 and 4/1 are archived only as images: their definitions (such as low, medium-rise and high building) and scope points stay unknown here. Regional rules may add requirements.","LR5 improvement 2026-12-16: added the Annex 5/1 and Art. 1 scope condition, moved the electrical and data cable exclusion to exceptions and stated the two location branches; removed the stale 'unreviewed research' note. No effective date of point 7 is established here. Independent review of the new digest is required."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-01","evidenceIds":["e8","e9"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 7, Art. 1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-17b9a2c6-4d85-4be0-a36d-75c30fd80008

- inputSha256: `dae6ef07a48f4e3ea809246e9aa45535332932519c9118b0e5ddc95ef5523e5a`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-4a78e8f2a68352b36815597f (cited), fire-safety-royal-decree-1994/p-f0982cac7c39b2b9cf0c5204 (cited), fire-safety-royal-decree-1994/p-0c0fb7880965a83132f48876 (context), fire-safety-royal-decree-1994/p-f9a8ad2f57d010c53215eb33 (context), fire-safety-royal-decree-1994/p-a1371e72711b3bb31589b2f5 (context), fire-safety-royal-decree-1994/p-6db266901b33ad7e4380dbc3 (cited), fire-safety-royal-decree-1994/p-89afcca1f93051bc633dba18 (context), fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (context), fire-safety-royal-decree-1994/p-097bcd5d7ec882c4a7d2202b (context), fire-safety-royal-decree-1994/p-3ef6aee48e5bf3bcc7717fc2 (cited), fire-safety-royal-decree-1994/p-91b384087c9ead6fedf813f5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-17b9a2c6-4d85-4be0-a36d-75c30fd80008","kind":"obligation","title":"Fire classification of balcony gallery and terrace coverings","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-f0982cac7c39b2b9cf0c5204","quote":"De bekleding van de balkons, galerijen en terrassen vertoont de reactie bij brand die bepaald is in punt 8.1."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-4a78e8f2a68352b36815597f","quote":"De producten voor de dakbekleding vertonen de kenmerken van de klasse BROOF (t1) of zijn dakbedekkingen bedoeld in punt 3bis3 van bijlage 1."},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-f0982cac7c39b2b9cf0c5204","quote":"Een houten terras op een plat dak wordt verondersteld aan de voorschriften vermeld onder de punt 8.1 te voldoen, met andere woorden aan de klasse BROOF (t1), op voorwaarde dat er aan de volgende voorwaarden voldaan wordt:"},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-f0982cac7c39b2b9cf0c5204","quote":"- houten terrasplanken: minimale densiteit van 750 kg/m3, dikte van 21 tot 40 mm, minimale breedte van 120 mm, mechanische bevestiging op een houten draagstructuur, evenwijdig met of loodrecht op de dakhelling"},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-f0982cac7c39b2b9cf0c5204","quote":"- breedte van de voegen tussen de planken: 4 tot 6 mm"},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-f0982cac7c39b2b9cf0c5204","quote":"- houten draagstructuur: houten onderliggers (minimale densiteit van 750 kg/m3, sectie van 60 x 40 mm), rechtstreeks op het dak geplaatst of met tussenplaatsing van polypropyleen terrasdragers (max. 6 per m2)"},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-f0982cac7c39b2b9cf0c5204","quote":"- daken onder het houten terras: alle platte daken (helling van 0 tot 20"},{"id":"e8","sourceId":"fire-safety-royal-decree-1994","passageId":"p-f0982cac7c39b2b9cf0c5204","quote":"die tot de klasse BROOF (t1) behoren."},{"id":"e9","sourceId":"fire-safety-royal-decree-1994","passageId":"p-6db266901b33ad7e4380dbc3","quote":"zijn van toepassing op de gebouwen bedoeld in de bijlagen 2/1, 3/1 en 4/1 van dit besluit."},{"id":"e10","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de op te richten gebouwen;"},{"id":"e11","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de uitbreidingen aan bestaande gebouwen maar beperkt tot het gedeelte van de uitbreiding."},{"id":"e12","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"De basisnormen zijn niet van toepassing op bestaande gebouwen."},{"id":"e13","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"<KB 2022-05-20/16, art. 51, 010; Inwerkingtreding : 01-07-2022>"},{"id":"e14","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"<KB 2003-04-04/58, art. 1, 005; Inwerkingtreding : 04-04-2003>"}],"actor":{"text":"Building designer or contractor selecting balcony, gallery or terrace coverings","evidenceIds":["e1"]},"action":{"text":"Under Annex 5/1 point 8.3, the covering of balconies, galleries and terraces has the reaction to fire set in point 8.1: class BROOF(t1), or a roof covering referred to in point 3bis3 of Annex 1. A wooden terrace on a flat roof is deemed to meet point 8.1 (class BROOF(t1)) if all the conditions of point 8.3 second paragraph are met.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Scope: the building is a new building, or an extension of an existing building and then only the extension part (Art. 1; the basic standards do not apply to existing buildings, defined in Art. 1 as high and medium-rise buildings whose building application was filed before 26 May 1995 and low buildings whose application was filed before 1 January 1998), and it is a building referred to in Annex 2/1, 3/1 or 4/1 (Annex 5/1 point 1). Which version of the annexes applies depends on the date of the building permit application; the scope points of Annexes 2/1, 3/1 and 4/1 and the Annex 1 definitions are archived only as images, so the exact scope and exclusions of those annexes (for example single-family houses) remain unknown. Industrial buildings fall under Annex 6 (from applications filed on or after 15 August 2009, Annex 6 point 1.2.1).","evidenceIds":["e9","e10","e11","e12"]}],"quantities":[{"text":"Wooden-terrace presumption, all cumulative: deck boards of minimum density 750 kg/m3, thickness 21 to 40 mm, minimum width 120 mm, mechanically fixed to a wooden support structure parallel or perpendicular to the roof slope; joints between boards 4 to 6 mm; wooden battens of minimum density 750 kg/m3 and section 60 x 40 mm, laid directly on the roof or on polypropylene terrace supports (at most 6 per m2); the roof beneath is a flat roof (slope 0 to 20 degrees) of class BROOF(t1).","evidenceIds":["e4","e5","e6","e7","e8"]}],"limitations":["Archived Dutch consolidated Royal Decree. Confirm applicable annex, classification, permit date, exclusions, referenced tables, standards and fire authority interpretation. Missing table images require authentic publication. Not a design certificate.","Art. 2 second paragraph (since 1 April 2017): a building is also deemed to meet a technical specification if it meets the corresponding specification that applies to a building of the same category whose building application was filed later. Annexes 1, 2/1, 3/1 and 4/1 are archived only as images: their definitions (such as low, medium-rise and high building) and scope points stay unknown here. Regional rules may add requirements.","The content of Annex 1 point 3bis3 (roof coverings deemed to meet the requirement) is archived only as an image and stays unknown. Point 8.1 exempts green roofs meeting Annex 7 point 5 from the roof-covering requirement (from 1 July 2022); whether that exemption also reaches balcony, gallery or terrace coverings through the reference in point 8.3 is not stated in the text and stays unknown. The wooden-terrace presumption was added by the royal decree of 20 May 2022 (from 1 July 2022, archived footnote (4)); its application to earlier permit applications is not established here.","LR5 improvement 2026-12-16: stated the point 8.1 classification (BROOF(t1) or Annex 1 point 3bis3), added the wooden flat-roof terrace presumption with its cumulative conditions, the Annex 5/1 and Art. 1 scope condition and the green-roof uncertainty; removed the stale 'unreviewed research' note. Independent review of the new digest is required."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-01","evidenceIds":["e13","e14"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 7, Art. 1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-17b9a2c6-4d85-4be0-a36d-75c30fd80009

- inputSha256: `6e66ed7ab4fa31f116480465437d736aad07baf2b449534e9b2e9175c4445b27`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-0c0fb7880965a83132f48876 (cited), fire-safety-royal-decree-1994/p-fcc659e703cd72986f0939b7 (cited), fire-safety-royal-decree-1994/p-41c512336d42681b83131b97 (context), fire-safety-royal-decree-1994/p-f0982cac7c39b2b9cf0c5204 (context), fire-safety-royal-decree-1994/p-097bcd5d7ec882c4a7d2202b (context), fire-safety-royal-decree-1994/p-3ef6aee48e5bf3bcc7717fc2 (cited), fire-safety-royal-decree-1994/p-91b384087c9ead6fedf813f5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-17b9a2c6-4d85-4be0-a36d-75c30fd80009","kind":"obligation","title":"Industrial building use within design fire-load class","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"Een industriegebouw of delen daarvan, opgericht voor een bepaalde maatgevende brandbelasting of klasse, mag enkel gebruikt worden voor activiteiten met dezelfde of een lagere maatgevende brandbelasting of voor activiteiten die leiden tot de indeling in dezelfde klasse of een klasse met een lagere maatgevende brandbelasting."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0c0fb7880965a83132f48876","quote":"1.2.1 Deze bijlage is van toepassing op de volgende op te richten gebouwen en de volgende uitbreidingen van bestaande gebouwen, waarvoor de aanvraag voor de bouw wordt ingediend vanaf 15 augustus 2009 :"},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0c0fb7880965a83132f48876","quote":"1. de industriegebouwen;"},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0c0fb7880965a83132f48876","quote":"2. uitbreidingen die na realisatie een industriegebouw zijn;"},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"1.2.2 Uitgesloten van het toepassingsgebied van deze bijlage zijn echter :"},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"waarvan de totale oppervlakte kleiner dan of gelijk aan 100 m is;"},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"Als een industriegebouw uit meerdere compartimenten bestaat, kan voor ieder compartiment afzonderlijk de overeenstemmende maatgevende brandbelasting of klasse worden bepaald en blijven de bijhorende voorschriften beperkt tot het desbetreffende compartiment."},{"id":"e8","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"De bouwheer bepaalt de klasse en eventueel de maatgevende brandbelasting waarin het industriegebouw of delen ervan met betrekking tot de brandbelasting worden ingedeeld."},{"id":"e9","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"Bij ontstentenis hiervan, wordt automatisch verondersteld dat het gebouw niet uitsluitend voor opslag wordt gebruikt en tot klasse C behoort."},{"id":"e10","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"4. de lokalen of delen van gebouwen bedoeld in punt 3 van het punt 0.2.1 van de bijlagen 2, 2/1, 3, 3/1, 4 en 4/1."},{"id":"e11","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"<KB 2016-12-07/20, art. 93, 009; Inwerkingtreding : 01-04-2017>"}],"actor":{"text":"Owner or operator using an industrial building, or a part of one, that falls within Annex 6","evidenceIds":["e1","e2"]},"action":{"text":"Use an industrial building or its parts, built for a given design fire load or class, only for activities with the same or a lower design fire load, or for activities that lead to classification in the same class or a class with a lower design fire load (two alternative criteria).","evidenceIds":["e1"]},"conditions":[{"text":"Scope (Annex 6 point 1.2.1): a new building or an extension of an existing building whose building application was filed on or after 15 August 2009, and that is an industrial building, an extension that becomes an industrial building after completion, or rooms or parts of an industrial building with non-industrial activities of at most 500 m2 per compartment that meet all the cumulative conditions of point 1.2.1, 3.","evidenceIds":["e2","e3","e4"]},{"text":"The design fire load or class is the one set by the principal (bouwheer) for the building or its parts; if none is set, the building is deemed not to be used exclusively for storage and to be class C. Where the building has several compartments, the fire load or class may be set per compartment and the related requirements then apply only to that compartment.","evidenceIds":["e7","e8","e9"]}],"exceptions":[{"text":"Excluded from Annex 6 (point 1.2.2): single-storey industrial buildings with a total area of at most 100 m2; industrial installations and activities not located in buildings; parts of industrial buildings without industrial activities whose total storey area per compartment exceeds 100 m2 (except the parts referred to in point 1.2.1, 3); and the rooms or parts of buildings referred to in point 0.2.1, 3 of Annexes 2, 2/1, 3, 3/1, 4 and 4/1.","evidenceIds":["e5","e6","e10"]}],"limitations":["Archived Dutch consolidated Royal Decree. Confirm applicable annex, classification, permit date, exclusions, referenced tables, standards and fire authority interpretation. Missing table images require authentic publication. Not a design certificate.","The extracted text loses superscripts and comparison signs: the area '500 m' and '100 m' are read as m2, and the class thresholds of point 2 are not quoted. Point 0.2.1, 3 of Annexes 2/1, 3/1 and 4/1 is archived only as an image, so that exclusion stays unknown. The class-determination duty and class C default are also recorded in lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000a. Art. 1 (new buildings and extensions only; not existing buildings) and Art. 2 also apply. Regional rules may add requirements.","LR5 improvement 2026-12-16: added the Annex 6 point 1.2.1 scope (applications from 15 August 2009) and the point 1.2.2 exclusions, the class-setting rule with the class C default and the per-compartment rule, and stated the two alternative criteria; removed the stale 'unreviewed research' note. Independent review of the new digest is required."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-04-01","evidenceIds":["e11"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 7. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-1ac95ab0-3718-4d58-bb38-5cc458277d23

- inputSha256: `afc3eb0177c5eab664cec1c159fded9aebca0a4a3c9bd0c1cc0055f4198f775e`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-8ae280be87ceb59a7c68ba7c (context), fire-safety-royal-decree-1994/p-097bcd5d7ec882c4a7d2202b (cited), fire-safety-royal-decree-1994/p-3ef6aee48e5bf3bcc7717fc2 (cited), fire-safety-royal-decree-1994/p-91b384087c9ead6fedf813f5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1ac95ab0-3718-4d58-bb38-5cc458277d23","kind":"obligation","title":"Green roof noncombustible vegetation-free strip","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-097bcd5d7ec882c4a7d2202b","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de groendaken bedoeld in het punt 8.1 van de bijlage 5/1 en het punt 6.6 van de bijlage 6 van dit besluit."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"Indien er een strook is langs de grens van het compartiment, de middenas of de opening waarin geen vegetatie mag zijn omdat de grens van de omliggende vegetatie er negatief of te klein is, dan moet deze strook gerealiseerd worden in materialen van minimum klasse A2FL-s2."},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"<KB 2022-05-20/16, art. 53, 010; Inwerkingtreding : 01-07-2022>"}],"actor":{"text":"Covered green roof design and installation; duty-holder not stated.","evidenceIds":["e1","e2"]},"action":{"text":"Use material of at least class A2FL-s2 for a required vegetation-free strip along a compartment boundary, median axis or opening.","evidenceIds":["e1","e2"]},"conditions":[{"text":"A strip cannot contain vegetation because the computed surrounding vegetation limit is negative or too small.","evidenceIds":["e1","e2"]}],"quantities":[{"text":"Minimum material class A2FL-s2.","evidenceIds":["e1","e2"]}],"limitations":["Point 5.8; verify annex 1 calculation, points 5.4–5.7, classification and authentic missing illustration. No fixed strip width inferred.","Annex 5/1 point 8.1 and annex 6 point 6.6 lift their BROOF (t1) roof requirement for green roofs that meet annex 7 point 5; these rules are thus the conditions of that relief. The saved text does not say whether a green roof that does not meet point 5 may instead meet BROOF (t1).","Archived text only. Verify authentic publication, applicable version, building and permit classification, referenced standards and other derogations. Latin-1 accents may appear as replacement characters in the existing indexed text. Not an executable rule; empty arrays do not establish absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-01","evidenceIds":["e3"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 7. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-52cd32c1-1b78-43c0-883a-25304730da88

- inputSha256: `4475689b930b3ac4174386d462b1ce8ca68975727c104881d85169dfddf3ded0`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-8ae280be87ceb59a7c68ba7c (context), fire-safety-royal-decree-1994/p-097bcd5d7ec882c4a7d2202b (cited), fire-safety-royal-decree-1994/p-3ef6aee48e5bf3bcc7717fc2 (cited), fire-safety-royal-decree-1994/p-91b384087c9ead6fedf813f5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-52cd32c1-1b78-43c0-883a-25304730da88","kind":"obligation","title":"Green roof vegetation limits around roof openings","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-097bcd5d7ec882c4a7d2202b","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de groendaken bedoeld in het punt 8.1 van de bijlage 5/1 en het punt 6.6 van de bijlage 6 van dit besluit."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"5.6 Lichtkoepels, ventilators, rookafvoerbuizen of openingen in de groendaken."},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"De hoogte van de omliggende vegetatie is lager dan of gelijk aan de grens van de omliggende vegetatie die berekend werd ten opzichte van de rand van de opening (zie bijlage 1 \"Terminologie\")."},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"Indien de opening verhoogd is door wanden E 30, dan is he gelijk aan hun hoogte."},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"<KB 2022-05-20/16, art. 53, 010; Inwerkingtreding : 01-07-2022>"}],"actor":{"text":"Responsible green-roof designer or installer","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Limit surrounding vegetation height to calculated limit relative to edge of roof opening; where opening raised by E 30 walls use wall height as he.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Covered green roof with skylights, fans, smoke exhaust pipes or openings.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Point 5.6; consult annex 1 terminology and original diagram.","Annex 5/1 point 8.1 and annex 6 point 6.6 lift their BROOF (t1) roof requirement for green roofs that meet annex 7 point 5; these rules are thus the conditions of that relief. The saved text does not say whether a green roof that does not meet point 5 may instead meet BROOF (t1).","Archived wording only; verify authentic publication, applicable version, building and annex classification, project dates and cross-referenced standards. The index decodes Latin-1 HTML as UTF-8; replacement characters mirror indexed text, not original spelling. Independent review required; not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-01","evidenceIds":["e5"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 7. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-56f2ac91-3e84-4b57-8da6-0e61c7f93b25

- inputSha256: `475d60be115215e3a93767843012329637375f12bd63448bbc872235783e14f8`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-27d6753db17f3229c5b9ca96 (context), fire-safety-royal-decree-1994/p-d49c680e04eff7146a085b71 (cited), fire-safety-royal-decree-1994/p-e99e147582f9239107ca3408 (context), fire-safety-royal-decree-1994/p-f0982cac7c39b2b9cf0c5204 (context), fire-safety-royal-decree-1994/p-0c0fb7880965a83132f48876 (cited), fire-safety-royal-decree-1994/p-fcc659e703cd72986f0939b7 (cited), fire-safety-royal-decree-1994/p-41c512336d42681b83131b97 (context), fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (context), fire-safety-royal-decree-1994/p-097bcd5d7ec882c4a7d2202b (context), fire-safety-royal-decree-1994/p-3ef6aee48e5bf3bcc7717fc2 (cited), fire-safety-royal-decree-1994/p-91b384087c9ead6fedf813f5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-56f2ac91-3e84-4b57-8da6-0e61c7f93b25","kind":"obligation","title":"Industrial building within annex 6 scope: sufficient adapted extinguishing means, nature and quantity set by the operator","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-d49c680e04eff7146a085b71","quote":"In het industriegebouw zijn voldoende aangepaste blusmiddelen aanwezig."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-d49c680e04eff7146a085b71","quote":"De aard en de hoeveelheid worden in overleg met de territoriaal bevoegde brandweer bepaald door de exploitant in functie van de aard en de omvang van het brandrisico."},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0c0fb7880965a83132f48876","quote":"1.2.1 Deze bijlage is van toepassing op de volgende op te richten gebouwen en de volgende uitbreidingen van bestaande gebouwen, waarvoor de aanvraag voor de bouw wordt ingediend vanaf 15 augustus 2009 :"},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0c0fb7880965a83132f48876","quote":"1. de industriegebouwen;"},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0c0fb7880965a83132f48876","quote":"2. uitbreidingen die na realisatie een industriegebouw zijn;"},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0c0fb7880965a83132f48876","quote":"3. de lokalen of delen van industriegebouwen waarin niet-industriële activiteiten plaatsvinden en waarvan de totale oppervlakte per compartiment kleiner is dan of gelijk aan 500 m, onder volgende voorwaarden :"},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"1.2.2 Uitgesloten van het toepassingsgebied van deze bijlage zijn echter :"},{"id":"e8","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"1. de industriegebouwen met slechts één bouwlaag, waarvan de totale oppervlakte kleiner dan of gelijk aan 100 m is;"},{"id":"e9","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"2. de industriële installaties en industriële activiteiten die niet in gebouwen gelegen zijn;"},{"id":"e10","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"3. de delen van industriegebouwen, waarin geen industriële activiteiten plaats vinden en waarvan de totale oppervlakte van de bouwlagen per compartiment groter is dan 100 m, behalve de delen van industriegebouwen bedoeld in punt 3 van het voormelde punt 1.2.1;"},{"id":"e11","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"4. de lokalen of delen van gebouwen bedoeld in punt 3 van het punt 0.2.1 van de bijlagen 2, 2/1, 3, 3/1, 4 en 4/1.]1"},{"id":"e12","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de op te richten gebouwen;"},{"id":"e13","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de uitbreidingen aan bestaande gebouwen maar beperkt tot het gedeelte van de uitbreiding."},{"id":"e14","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"De basisnormen zijn niet van toepassing op bestaande gebouwen."},{"id":"e15","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0c0fb7880965a83132f48876","quote":"<Ingevoegd bij KB 2009-03-01/42, art. 7, 007; Inwerkingtreding : 15-08-2009>"},{"id":"e16","sourceId":"fire-safety-royal-decree-1994","passageId":"p-d49c680e04eff7146a085b71","quote":"(1)<KB 2016-12-07/20, art. 91, 009; Inwerkingtreding : 01-04-2017>"},{"id":"e17","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"<KB 2016-12-07/20, art. 93, 009; Inwerkingtreding : 01-04-2017>"},{"id":"e18","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"<KB 2003-04-04/58, art. 1, 005; Inwerkingtreding : 04-04-2003>"}],"actor":{"text":"The text states the presence of sufficient adapted extinguishing means as a requirement for the industrial building without naming who must provide them; it names the operator (exploitant) as the person who determines their nature and quantity, in consultation with the territorially competent fire brigade.","evidenceIds":["e1","e2"]},"action":{"text":"Sufficient adapted extinguishing means are present in the industrial building. The operator determines their nature and quantity, in consultation with the territorially competent fire brigade, according to the nature and extent of the fire risk.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Annex 6 scope (point 1.2.1): buildings to be erected and extensions of existing buildings for which the building application is filed from 15 August 2009, namely industrial buildings, extensions that are an industrial building once completed, and rooms or parts of industrial buildings with non-industrial activities of at most 500 (unit as archived) per compartment that meet all the conditions listed in point 1.2.1, 3 (mainly industrial compartment, supporting activities, not below the evacuation level, no night occupancy, automatic fire detection of the total-monitoring type and an alarm installation, same requirements as the industrial activities, evacuation under point 7.2.2).","evidenceIds":["e3","e4","e5","e6"]},{"text":"Royal decree art. 1: the annexes apply to buildings to be erected and to extensions of existing buildings, limited to the part that is extended; the basic standards do not apply to existing buildings.","evidenceIds":["e12","e13","e14"]}],"exceptions":[{"text":"Excluded from annex 6 (point 1.2.2): industrial buildings with only one storey and a total area of at most 100 (unit as archived); industrial installations and activities not located in buildings; parts of industrial buildings without industrial activities whose total storey area per compartment exceeds 100 (unit as archived), except the parts referred to in point 1.2.1, 3; and the rooms or parts of buildings referred to in point 3 of point 0.2.1 of annexes 2, 2/1, 3, 3/1, 4 and 4/1 (not archived, so what they cover is unknown).","evidenceIds":["e7","e8","e9","e10","e11"]}],"timing":[{"text":"Annex 6 was inserted by the royal decree of 1 March 2009 with effect from 15 August 2009; its points 1.2 to 8.3, including this point 8.2.1 and the scope rules, were replaced by the royal decree of 7 December 2016 (art. 91) with effect from 1 April 2017. The wording in force before 1 April 2017 is not archived, so whether it differed for buildings applied for between 15 August 2009 and 1 April 2017 is unknown.","evidenceIds":["e15","e16"]}],"limitations":["Archived consolidated decree. Verify applicable annex, building classification, permit date, exclusions, amendments and competent authority interpretation before project use. Not a certification or executable safety rule.","The definition of industrial building (industriegebouw) is in annex 1 (terminology), which is archived only as an image; what counts as an industrial building therefore stays unknown. The area figures 500 and 100 appear without a unit in the archived text (the square-metre sign is lost); the unit is not inferred.","Regional rules, the environmental permit and the fire brigade's advice may add requirements; they were not read for this record. The text sets no quantity: the nature and amount of extinguishing means depend on the operator's determination with the fire brigade.","LR5 improvement 2026-12-16 (Opus): after two blind Opus initial reviews (run-lr5-opus-w11-763d-a and -b) the annex 6 scope (point 1.2.1, applications from 15 August 2009) and exclusions (point 1.2.2), the royal decree art. 1 limitation to new buildings and extensions, and the 2017 replacement of points 1.2 to 8.3 were added; the actor now says the text names no duty-holder for the presence and the operator determines nature and quantity in consultation with the fire brigade.","Unreviewed research; no final applicability decision asserted.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from fire-safety-royal-decree-1994 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-04-01","evidenceIds":["e17","e18"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 7, Art. 1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-62ba47a9-e4ba-4c9c-bbe3-b7d06f89000e

- inputSha256: `4ff42110f062f87690b1d78b93ae63a479d18265664ac1c1ba1a3d19cb8a7599`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-3998bfda8b1fc6a75578d037 (context), fire-safety-royal-decree-1994/p-69606f0b265720f085b50f59 (cited), fire-safety-royal-decree-1994/p-e9ccac870a2f02cfa3aa0b3b (context), fire-safety-royal-decree-1994/p-097bcd5d7ec882c4a7d2202b (context), fire-safety-royal-decree-1994/p-3ef6aee48e5bf3bcc7717fc2 (cited), fire-safety-royal-decree-1994/p-91b384087c9ead6fedf813f5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-62ba47a9-e4ba-4c9c-bbe3-b7d06f89000e","kind":"reference","title":"Reaction to fire for evacuation route finishes","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-69606f0b265720f085b50f59","quote":"De vereisten inzake de reactie bij brand die van toepassing zijn op de bouwproducten die gebruikt worden voor de bekleding van verticale wanden, plafonds en vloeren van de evacuatiewegen en trappenhuizen, worden vermeld in tabel III."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"<KB 2016-12-07/20, art. 93, 009; Inwerkingtreding : 01-04-2017>"}],"actor":{"text":"Building designer or contractor selecting finishes for evacuation routes and stairs","evidenceIds":["e1"]},"action":{"text":"Consult Table III for applicable reaction-to-fire requirements on vertical walls, ceilings and floors of evacuation routes and stairwells. Do not infer classification from this reference alone.","evidenceIds":["e1"]},"limitations":["Point 4.2 of annex 5/1 gives Table IV instead of Table III where the building has automatic fire detection of the total-surveillance type; points 4.3 (surfaces above suspended ceilings) and 5 (10% small surfaces) add further rules.","Archived Dutch consolidated Royal Decree. Confirm applicable annex, classification, permit date, exclusions, referenced tables, standards and fire authority interpretation. Not a design certificate.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-04-01","evidenceIds":["e2"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 7. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6805c1ec-ee05-485e-99ec-9a0563780cb9

- inputSha256: `4e7be587df04ba444cf21c322e194ff99f984bfe5eb8d17d12d34405a71c240c`
- dependencyDigests: `{"lk-b92c750e-51e4-4a87-b6ca-0e319a720010": "4715ba5bc4fb24a7fb634b1976fccdc780f12ca712019fb074d3269386011fb6"}`
- passages: fire-safety-royal-decree-1994/p-ba7d4ae9cd7edc03748bf8ee (context), fire-safety-royal-decree-1994/p-319a66ef291578190b0e6c61 (cited), fire-safety-royal-decree-1994/p-fa76fb3c5407806ed6242a6d (context), fire-safety-royal-decree-1994/p-f0982cac7c39b2b9cf0c5204 (context), fire-safety-royal-decree-1994/p-0c0fb7880965a83132f48876 (cited), fire-safety-royal-decree-1994/p-fcc659e703cd72986f0939b7 (cited), fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (context), fire-safety-royal-decree-1994/p-41c512336d42681b83131b97 (context), fire-safety-royal-decree-1994/p-097bcd5d7ec882c4a7d2202b (context), fire-safety-royal-decree-1994/p-3ef6aee48e5bf3bcc7717fc2 (cited), fire-safety-royal-decree-1994/p-91b384087c9ead6fedf813f5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6805c1ec-ee05-485e-99ec-9a0563780cb9","kind":"exception","title":"Industrial buildings on one plot both with automatic extinguishing: no minimum separation","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-319a66ef291578190b0e6c61","quote":"Indien gebouwen bovendien op hetzelfde perceel gelegen zijn en beide gebouwen uitgerust zijn met een automatische blusinstallatie, is er geen minimale tussenafstand vereist."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-319a66ef291578190b0e6c61","quote":"De minimale tussenafstand bepaald in tabel 4 wordt voor de gevels van gebouwen uitgerust met een sprinklerinstallatie gehalveerd."},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0c0fb7880965a83132f48876","quote":"Deze bijlage is van toepassing op de volgende op te richten gebouwen en de volgende uitbreidingen van bestaande gebouwen, waarvoor de aanvraag voor de bouw wordt ingediend vanaf 15 augustus 2009 :"},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0c0fb7880965a83132f48876","quote":"uitbreidingen die na realisatie een industriegebouw zijn;"},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"De basisnormen zijn niet van toepassing op bestaande gebouwen."},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"Uitgesloten van het toepassingsgebied van deze bijlage zijn echter :"},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"de industriegebouwen met slechts één bouwlaag, waarvan de totale oppervlakte kleiner dan of gelijk aan 100 m is;"},{"id":"e8","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"de industriële installaties en industriële activiteiten die niet in gebouwen gelegen zijn;"},{"id":"e9","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"de delen van industriegebouwen, waarin geen industriële activiteiten plaats vinden en waarvan de totale oppervlakte van de bouwlagen per compartiment groter is dan 100 m, behalve de delen van industriegebouwen bedoeld in punt 3 van het voormelde punt 1.2.1;"},{"id":"e10","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"de lokalen of delen van gebouwen bedoeld in punt 3 van het punt 0.2.1 van de bijlagen 2, 2/1, 3, 3/1, 4 en 4/1."},{"id":"e11","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"<KB 2016-12-07/20, art. 93, 009; Inwerkingtreding : 01-04-2017>"},{"id":"e12","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"<KB 2003-04-04/58, art. 1, 005; Inwerkingtreding : 04-04-2003>"}],"actor":{"text":"Duty-holder not stated in point 6.4 (the designer of the industrial building is inferred)","evidenceIds":["e1"]},"action":{"text":"No minimum separation distance is required between the buildings.","evidenceIds":["e1"]},"conditions":[{"text":"Annex 6 scope (annex 6 point 1.2.1 and art. 1): an industrial building to be erected, or an extension of an existing building that is an industrial building once completed, for which the building application is filed on or after 15 August 2009. The basic standards do not apply to existing buildings. Point 1.2.1(3) also brings in certain non-industrial rooms of at most 500 m2 per compartment under cumulative conditions (see lk-b92c750e-51e4-4a87-b6ca-0e319a720010). Whether a building is an industrial building turns on the definition in annex 1, which is not archived as text, so it stays unknown here.","evidenceIds":["e3","e4","e5"]},{"text":"The buildings are located on the same plot and both are equipped with an automatic extinguishing installation. The sentence opens with 'bovendien' (moreover), linking it to the sprinkler relief of the first sentence; whether it therefore presupposes sprinkler installations or covers any automatic extinguishing installation is not settled by the text.","evidenceIds":["e1","e2"]}],"exceptions":[{"text":"Excluded by annex 6 point 1.2.2: (1) single-storey industrial buildings with a total area of at most 100 m2; (2) industrial installations and activities not located in buildings; (3) parts of industrial buildings without industrial activity whose storey area per compartment exceeds 100 m2, except the rooms of point 1.2.1(3); (4) the rooms or parts of buildings of point 0.2.1(3) of annexes 2, 2/1, 3, 3/1, 4 and 4/1 (annexes 2/1, 3/1 and 4/1 are archived only as images, so which rooms these are stays unknown). The archived text prints the unit of the 100 m2 thresholds as 'm'.","evidenceIds":["e6","e7","e8","e9","e10"]}],"limitations":["Archived Dutch consolidated Royal Decree (annex 6 point 6.4). Table 4 is archived only as an image (B.St. 15-07-2009, p. 49395), so its distances stay unknown. Confirm the classification, permit date and the fire authority's interpretation. Not a design certificate.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions.","LR5 improvement 2026-12-16: the annex 6 scope (point 1.2.1, art. 1) is now a condition and the point 1.2.2 exclusions an exception, with a DEPENDS_ON link to the scope record lk-b92c750e-51e4-4a87-b6ca-0e319a720010. Point 1.2 has its wording from the royal decree of 7 December 2016 (in force 1 April 2017); art. 2, second sentence (p-82402def7f88840bbc03af64) lets a building rely on the corresponding specification for a later application of the same category. The amending decrees' own transitional articles (2012, 2016, 2022) are not archived, so which wording governs a building whose application predates an amendment stays unknown. Regional rules may add requirements.","LR5 improvement 2026-12-16: split from lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000e. Does not extend to buildings on neighbouring plots and does not remove the compartment-wall rule for common walls (point 6.5) or other fire requirements. No record of point 6.1 exists yet, so no EXCEPTION_TO link is set.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from fire-safety-royal-decree-1994 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"relationships":[{"type":"SPLIT_FROM","target":"lk-17b9a2c6-4d85-4be0-a36d-75c30fd8000e","evidenceIds":["e1"],"note":"Atomic successor: the second sentence of annex 6 point 6.4 (same plot, both buildings with an automatic extinguishing installation)."},{"type":"DEPENDS_ON","target":"lk-b92c750e-51e4-4a87-b6ca-0e319a720010","evidenceIds":["e3","e4","e5"],"note":"The rule applies only within the annex 6 scope of point 1.2.1 (applications from 15 August 2009), recorded in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-04-01","evidenceIds":["e11","e12"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 7, Art. 1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-681d55c9-644d-421d-91ba-2b4826fbc67c

- inputSha256: `6e5d7453e4d724bd880eb00a0647799c16a07c6f01dcddc6e53bced9b133ab08`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-2b875e301a928e0600cc0a97 (cited), fire-safety-royal-decree-1994/p-78eef66e950c559626319777 (cited), fire-safety-royal-decree-1994/p-c9132d78cf8069fe6fb3f442 (context), fire-safety-royal-decree-1994/p-8ae280be87ceb59a7c68ba7c (cited), fire-safety-royal-decree-1994/p-097bcd5d7ec882c4a7d2202b (cited), fire-safety-royal-decree-1994/p-3ef6aee48e5bf3bcc7717fc2 (cited), fire-safety-royal-decree-1994/p-3263ada213a4e01118f846d1 (cited), fire-safety-royal-decree-1994/p-b9dca0cac0892553208bed84 (context), fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (context), fire-safety-royal-decree-1994/p-91b384087c9ead6fedf813f5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-681d55c9-644d-421d-91ba-2b4826fbc67c","kind":"obligation","title":"Gas-fired boiler room of at least 75 kW: manual shutoff of energy supply from outside, with a sectioning valve in the gas supply","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-78eef66e950c559626319777","quote":"4.5.2.4 Bovendien, moet het mogelijk zijn om de energietoevoer (elektrisch en brandstof) manueel uit te schakelen via een bediening gelegen buiten het stooklokaal."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-78eef66e950c559626319777","quote":"De kraan van de gasmeter of tussengasmeter kan de functie van deze sectioneerkraan vervullen indien aan bovenstaande voorwaarden voldaan is."},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-8ae280be87ceb59a7c68ba7c","quote":"Voor de gebouwen waarvoor de aanvraag voor de bouw werd ingediend vóór 1 juli 2022, gelden de volgende afwijkende bepalingen:"},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-097bcd5d7ec882c4a7d2202b","quote":"- Punten 4.5.2.1, 4.5.2.3 en 4.5.2.4: Enkel van toepassing op stooklokalen waarin één of meerdere verbrandingstoestellen geïnstalleerd of gemoderniseerd werden vanaf 1 juli 2022;"},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-78eef66e950c559626319777","quote":"De manuele uitschakeling van de brandstoftoevoer wordt verzekerd door een handmatig bediende sectioneerkraan voorzien in de gastoevoer naar de stookafdeling, zodat de gastoevoer van buiten de stookafdeling, op een bereikbare plaats buiten het gebouw of een ruimte binnen het gebouw waartoe men toegang heeft zonder sleutel, op een afstand van maximum 20 van de stookafdeling, zonder hulpmiddelen kan worden bediend in geval van nood."},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-2b875e301a928e0600cc0a97","quote":"4.5 Stooklokalen met verbrandingstoestellen met een gecumuleerd verbrandingsdebiet groter dan of gelijk aan 75 kW"},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-2b875e301a928e0600cc0a97","quote":"4.5.2 Stooklokalen die gevoed worden met gasvormige brandstof"},{"id":"e8","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3263ada213a4e01118f846d1","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de stookafdelingen bedoeld in het punt 5.1.2.2 van de bijlagen 2/1, 3/1 en 4/1 van dit besluit."},{"id":"e9","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"De basisnormen zijn niet van toepassing op bestaande gebouwen."},{"id":"e10","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"(5)<KB 2022-05-20/16, art. 52, 010; Inwerkingtreding : 01-07-2022>"},{"id":"e11","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"<KB 2022-05-20/16, art. 53, 010; Inwerkingtreding : 01-07-2022>"},{"id":"e12","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"<KB 2003-04-04/58, art. 1, 005; Inwerkingtreding : 04-04-2003>"}],"actor":{"text":"The text names no duty-holder; it states requirements for the boiler room and its gas supply.","evidenceIds":["e1","e5"]},"action":{"text":"It must be possible to switch off the energy supply (electricity and fuel) of the boiler room manually with a control located outside the boiler room. The manual shutoff of the fuel supply is ensured by a manually operated sectioning valve in the gas supply to the heating department, so that the gas supply can be operated in an emergency without tools from outside the heating department, at an accessible place outside the building or in a space inside the building that can be entered without a key, at a distance of at most 20 (unit missing in the archived text) from the heating department. The valve of the gas meter or intermediate gas meter may serve as this sectioning valve if it meets these same conditions.","evidenceIds":["e1","e5","e2"]},"conditions":[{"text":"Point 4.5.2.4 belongs to point 4.5 (boiler rooms with combustion appliances of a cumulative combustion input of at least 75 kW) and to point 4.5.2 (boiler rooms fed with gaseous fuel).","evidenceIds":["e6","e7"]},{"text":"Chapter 4 of annex 7 applies to the heating departments referred to in point 5.1.2.2 of annexes 2/1, 3/1 and 4/1 (point 4.2); those annexes are archived only as images, so which heating departments are covered stays unknown.","evidenceIds":["e8"]},{"text":"Royal decree art. 1: the basic standards do not apply to existing buildings; they apply to buildings to be erected and to extensions, limited to the extension.","evidenceIds":["e9"]}],"exceptions":[{"text":"For buildings whose building application was submitted before 1 July 2022, points 4.5.2.1, 4.5.2.3 and 4.5.2.4 apply only to boiler rooms in which one or more combustion appliances were installed or modernised from 1 July 2022 (point 4.9).","evidenceIds":["e3","e4"]}],"timing":[{"text":"Chapter 4 of annex 7, including points 4.5.2.4 and 4.9, was inserted by the royal decree of 20 May 2022 (art. 52) with effect from 1 July 2022.","evidenceIds":["e10"]}],"quantities":[{"text":"Threshold: cumulative combustion input of the combustion appliances of at least 75 kW.","evidenceIds":["e6"]},{"text":"Maximum distance of the sectioning valve from the heating department: 20, unit not stated in the archived text (not inferred).","evidenceIds":["e5"]}],"limitations":["The archived distance wording lacks a unit; do not infer one. Terms such as heating department (stookafdeling) and boiler room (stooklokaal) are defined in annex 1, archived only as an image.","Archived source wording only. Verify authentic publication, later amendments, effective dates, related provisions and actual applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule.","Point 4.9 transition explicitly recorded.","LR5 improvement 2026-12-16 (Opus): after two blind Opus initial reviews (run-lr5-opus-w11-763d-a and -b) the sectioning-valve requirements of the second paragraph of point 4.5.2.4 were added to the action, the gas-meter valve is now stated as an alternative that must meet the same conditions rather than as an exception, and the 75 kW and gaseous-fuel scope (points 4.5 and 4.5.2), the chapter scope (point 4.2), art. 1 and the 1 July 2022 start date were added with evidence.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from fire-safety-royal-decree-1994 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-01","evidenceIds":["e11","e12"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 7, Art. 1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-740ab86e-8196-485b-976e-24d3c712254e

- inputSha256: `55ea6f4401fc1974e82a4874340720d5acb7bf36e370443020dd4d93f766a486`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-b9dca0cac0892553208bed84 (context), fire-safety-royal-decree-1994/p-3263ada213a4e01118f846d1 (cited), fire-safety-royal-decree-1994/p-2b875e301a928e0600cc0a97 (context), fire-safety-royal-decree-1994/p-097bcd5d7ec882c4a7d2202b (context), fire-safety-royal-decree-1994/p-3ef6aee48e5bf3bcc7717fc2 (cited), fire-safety-royal-decree-1994/p-91b384087c9ead6fedf813f5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-740ab86e-8196-485b-976e-24d3c712254e","kind":"obligation","title":"Parking plans available for fire brigade intervention","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3263ada213a4e01118f846d1","quote":"3.8.3 Plannen van de parking"},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3263ada213a4e01118f846d1","quote":"Een exemplaar van de plannen van de parking (inplanting, plannen, doorsnedes, ...) is ter beschikking van de brandweer in de centrale controle- en bedieningspost, of als het niet over een dergelijke post beschikt, bij elke ingang van de parking bestemd voor de tussenkomst van de brandweer."},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3263ada213a4e01118f846d1","quote":"De beschermingsmiddelen, blusmiddelen en interventiewegen zijn aangegeven op die plannen.]4"},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"<KB 2022-05-20/16, art. 51, 010; Inwerkingtreding : 01-07-2022>"}],"actor":{"text":"Duty-holder not named in the text; the plans are to be available to the fire brigade.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Make a copy of parking location, plans and sections available to fire brigade at central control post, or at every fire brigade intervention entrance if no post exists; mark protective means, extinguishing equipment and intervention routes.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Parking within applicable annex scope.","evidenceIds":["e1","e2","e3"]}],"limitations":["Point 3.8.3; verify parking classification and plan requirements.","Archived wording only; verify authentic publication, applicable version, building and annex classification, project dates and cross-referenced standards. The index decodes Latin-1 HTML as UTF-8; replacement characters mirror indexed text, not original spelling. Independent review required; not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-01","evidenceIds":["e4"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 7. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-784a90e1-53f9-476e-b18d-0a7068b32789

- inputSha256: `37438056e3da8dc2bd787c1fd59c00174a66a57385d1f078fd4cca66494ebfd8`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-b9dca0cac0892553208bed84 (context), fire-safety-royal-decree-1994/p-3263ada213a4e01118f846d1 (cited), fire-safety-royal-decree-1994/p-2b875e301a928e0600cc0a97 (context), fire-safety-royal-decree-1994/p-097bcd5d7ec882c4a7d2202b (context), fire-safety-royal-decree-1994/p-3ef6aee48e5bf3bcc7717fc2 (cited), fire-safety-royal-decree-1994/p-91b384087c9ead6fedf813f5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-784a90e1-53f9-476e-b18d-0a7068b32789","kind":"obligation","title":"Parking fire brigade control post signage","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3263ada213a4e01118f846d1","quote":"3.8.2 Centrale controle- en bedieningspost"},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3263ada213a4e01118f846d1","quote":"Bij elke ingang van de parking bestemd voor de tussenkomst van de brandweer geeft een signalisatie die duidelijk zichtbaar en herkenbaar is voor de brandweer, aan of de parking beschikt over een centrale controle- en bedieningspost en de plaats ervan in het gebouw."},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"<KB 2022-05-20/16, art. 51, 010; Inwerkingtreding : 01-07-2022>"}],"actor":{"text":"Duty-holder not named in the text.","evidenceIds":["e1","e2"]},"action":{"text":"Provide clearly visible and recognisable signage at every parking entrance intended for fire brigade intervention indicating whether there is a central control and operating post and its location in the building.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Parking entrance designated for fire brigade intervention.","evidenceIds":["e1","e2"]}],"limitations":["Point 3.8.2; verify parking scope and applicable annex.","Archived wording only; verify authentic publication, applicable version, building and annex classification, project dates and cross-referenced standards. The index decodes Latin-1 HTML as UTF-8; replacement characters mirror indexed text, not original spelling. Independent review required; not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-01","evidenceIds":["e3"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 7. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7af48f70-ab98-4e18-a9ea-4622baec4845

- inputSha256: `3cb6b04be2540739f501ce2f5ac9826e2fe44563f4c9cf6901db07abcffb17ae`
- dependencyDigests: `{"lk-b92c750e-51e4-4a87-b6ca-0e319a720010": "4715ba5bc4fb24a7fb634b1976fccdc780f12ca712019fb074d3269386011fb6"}`
- passages: fire-safety-royal-decree-1994/p-8ae280be87ceb59a7c68ba7c (context), fire-safety-royal-decree-1994/p-097bcd5d7ec882c4a7d2202b (cited), fire-safety-royal-decree-1994/p-3ef6aee48e5bf3bcc7717fc2 (cited), fire-safety-royal-decree-1994/p-ba7d4ae9cd7edc03748bf8ee (context), fire-safety-royal-decree-1994/p-319a66ef291578190b0e6c61 (cited), fire-safety-royal-decree-1994/p-fa76fb3c5407806ed6242a6d (context), fire-safety-royal-decree-1994/p-f0982cac7c39b2b9cf0c5204 (context), fire-safety-royal-decree-1994/p-0c0fb7880965a83132f48876 (cited), fire-safety-royal-decree-1994/p-fcc659e703cd72986f0939b7 (cited), fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (context), fire-safety-royal-decree-1994/p-41c512336d42681b83131b97 (context), fire-safety-royal-decree-1994/p-91b384087c9ead6fedf813f5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7af48f70-ab98-4e18-a9ea-4622baec4845","kind":"threshold","title":"Industrial building green roof substrate maximum 10 cm (BROOF relief condition)","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-097bcd5d7ec882c4a7d2202b","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de groendaken bedoeld in het punt 8.1 van de bijlage 5/1 en het punt 6.6 van de bijlage 6 van dit besluit."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-097bcd5d7ec882c4a7d2202b","quote":"In industriegebouwen mag de dikte van de substraatlaag niet meer dan 10 cm bedragen."},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-097bcd5d7ec882c4a7d2202b","quote":"Indien de substraatlaag niet voldoet aan de in de eerste twee leden vermelde vereisten, kan deze substraatlaag toch toegepast worden mits de laag behoort tot klasse BROOF (t1) volgens een test conform de norm CEN/TS 1187 onder een hoek van 15° in droge toestand en zonder plantenbegroeiing."},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-319a66ef291578190b0e6c61","quote":"Deze vereiste is niet van toepassing op groendaken die beantwoorden aan de bepalingen van punt 5 van bijlage 7."},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0c0fb7880965a83132f48876","quote":"Deze bijlage is van toepassing op de volgende op te richten gebouwen en de volgende uitbreidingen van bestaande gebouwen, waarvoor de aanvraag voor de bouw wordt ingediend vanaf 15 augustus 2009 :"},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0c0fb7880965a83132f48876","quote":"uitbreidingen die na realisatie een industriegebouw zijn;"},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"De basisnormen zijn niet van toepassing op bestaande gebouwen."},{"id":"e8","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"Uitgesloten van het toepassingsgebied van deze bijlage zijn echter :"},{"id":"e9","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"de industriegebouwen met slechts één bouwlaag, waarvan de totale oppervlakte kleiner dan of gelijk aan 100 m is;"},{"id":"e10","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"de industriële installaties en industriële activiteiten die niet in gebouwen gelegen zijn;"},{"id":"e11","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"de delen van industriegebouwen, waarin geen industriële activiteiten plaats vinden en waarvan de totale oppervlakte van de bouwlagen per compartiment groter is dan 100 m, behalve de delen van industriegebouwen bedoeld in punt 3 van het voormelde punt 1.2.1;"},{"id":"e12","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"de lokalen of delen van gebouwen bedoeld in punt 3 van het punt 0.2.1 van de bijlagen 2, 2/1, 3, 3/1, 4 en 4/1."},{"id":"e13","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"<KB 2022-05-20/16, art. 53, 010; Inwerkingtreding : 01-07-2022>"},{"id":"e14","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"<KB 2003-04-04/58, art. 1, 005; Inwerkingtreding : 04-04-2003>"}],"actor":{"text":"Duty-holder not stated in annex 7 point 5.3 (the green roof's designer and installer are inferred)","evidenceIds":["e2"]},"action":{"text":"In industrial buildings the substrate layer of the green roof may not be thicker than 10 cm; the BROOF (t1) alternative of point 5.3, third paragraph, covers only the first two paragraphs and does not lift this maximum.","evidenceIds":["e2","e3"]},"conditions":[{"text":"Condition of a relief, not a stand-alone duty: a green roof of an industrial building that relies on the exemption from the BROOF (t1) roof-covering requirement in annex 6 point 6.6 (or annex 5/1 point 8.1, whose building scope is archived only as images) must meet annex 7 point 5 (scope point 5.2).","evidenceIds":["e1","e4"]},{"text":"Annex 6 scope (annex 6 point 1.2.1 and art. 1): an industrial building to be erected, or an extension of an existing building that is an industrial building once completed, for which the building application is filed on or after 15 August 2009. The basic standards do not apply to existing buildings. Point 1.2.1(3) also brings in certain non-industrial rooms of at most 500 m2 per compartment under cumulative conditions (see lk-b92c750e-51e4-4a87-b6ca-0e319a720010). Whether a building is an industrial building turns on the definition in annex 1, which is not archived as text, so it stays unknown here.","evidenceIds":["e5","e6","e7"]}],"exceptions":[{"text":"Excluded by annex 6 point 1.2.2: (1) single-storey industrial buildings with a total area of at most 100 m2; (2) industrial installations and activities not located in buildings; (3) parts of industrial buildings without industrial activity whose storey area per compartment exceeds 100 m2, except the rooms of point 1.2.1(3); (4) the rooms or parts of buildings of point 0.2.1(3) of annexes 2, 2/1, 3, 3/1, 4 and 4/1 (annexes 2/1, 3/1 and 4/1 are archived only as images, so which rooms these are stays unknown). The archived text prints the unit of the 100 m2 thresholds as 'm'.","evidenceIds":["e8","e9","e10","e11","e12"]}],"quantities":[{"text":"Substrate thickness at most 10 cm.","evidenceIds":["e2"]}],"limitations":["Archived Dutch consolidated Royal Decree, annex 7 chapter 5 (green roofs), inserted by the royal decree of 20 May 2022 (in force 1 July 2022), as were the green-roof sentences of annex 5/1 point 8.1 and annex 6 point 6.6. That decree's own transitional articles are not archived, so whether chapter 5 can be relied on for a building whose application predates 1 July 2022 stays unknown beyond art. 2, second sentence (p-82402def7f88840bbc03af64: a building may rely on the corresponding specification for a later application of the same category). Plate 7.6 is archived only as an image. Not a design certificate.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions.","LR5 improvement 2026-12-16: the annex 6 scope (point 1.2.1, art. 1) is now a condition and the point 1.2.2 exclusions an exception, with a DEPENDS_ON link to the scope record lk-b92c750e-51e4-4a87-b6ca-0e319a720010. Point 1.2 has its wording from the royal decree of 7 December 2016 (in force 1 April 2017); art. 2, second sentence (p-82402def7f88840bbc03af64) lets a building rely on the corresponding specification for a later application of the same category. The amending decrees' own transitional articles (2012, 2016, 2022) are not archived, so which wording governs a building whose application predates an amendment stays unknown. Regional rules may add requirements.","LR5 improvement 2026-12-16: split from lk-1bcf66ef-c71f-4fa9-8a18-e949c67e63a6. The BROOF (t1) alternative of point 5.3, third paragraph, covers only 'de in de eerste twee leden vermelde vereisten' (e3) and therefore does not lift this maximum.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from fire-safety-royal-decree-1994 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"relationships":[{"type":"SPLIT_FROM","target":"lk-1bcf66ef-c71f-4fa9-8a18-e949c67e63a6","evidenceIds":["e2"],"note":"Atomic successor: the fourth paragraph of annex 7 point 5.3 (industrial maximum thickness)."},{"type":"DEPENDS_ON","target":"lk-b92c750e-51e4-4a87-b6ca-0e319a720010","evidenceIds":["e5","e6","e7"],"note":"The rule applies only within the annex 6 scope of point 1.2.1 (applications from 15 August 2009), recorded in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-01","evidenceIds":["e13","e14"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 7, Art. 1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8dc96bfd-17e5-4667-9bb2-f63d346f18b0

- inputSha256: `45148d4bffb18fd48b8e9dc70383d9234baa395bb68c7e7a98e251b7b4355a84`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-50da9d75fd857cc05738c05e (context), fire-safety-royal-decree-1994/p-2f34daf29b79eeea15044877 (cited), fire-safety-royal-decree-1994/p-cc0fa5eed8ce0646df3db43c (context), fire-safety-royal-decree-1994/p-db365f71a2b12d78682f68e2 (context), fire-safety-royal-decree-1994/p-0d598006d532b120476fadf5 (cited), fire-safety-royal-decree-1994/p-5058ee12799d18401111187b (context), fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (context), fire-safety-royal-decree-1994/p-097bcd5d7ec882c4a7d2202b (context), fire-safety-royal-decree-1994/p-3ef6aee48e5bf3bcc7717fc2 (cited), fire-safety-royal-decree-1994/p-91b384087c9ead6fedf813f5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8dc96bfd-17e5-4667-9bb2-f63d346f18b0","kind":"threshold","title":"Parking box limited to two parking places","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-2f34daf29b79eeea15044877","quote":"De oppervlakte van een parkeerbox is beperkt tot maximaal twee parkeerplaatsen."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-2f34daf29b79eeea15044877","quote":"De parkeerboxen maken deel uit van de parkeerzones en hun hoofdactiviteit moet het parkeren van voertuigen blijven."},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0d598006d532b120476fadf5","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de parkings bedoeld in het punt 5.2.4 van de bijlagen 2/1, 3/1 et 4/1 van dit besluit."},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de op te richten gebouwen;"},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de uitbreidingen aan bestaande gebouwen maar beperkt tot het gedeelte van de uitbreiding."},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"De basisnormen zijn niet van toepassing op bestaande gebouwen."},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de hoge en middelhoge gebouwen waarvoor de bouwaanvraag werd ingediend vóór 26 mei 1995;"},{"id":"e8","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de lage gebouwen waarvoor de bouwaanvraag werd ingediend vóór 1 januari 1998."},{"id":"e9","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"(4)<KB 2022-05-20/16, art. 51, 010; Inwerkingtreding : 01-07-2022>"},{"id":"e10","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"<KB 2022-05-20/16, art. 53, 010; Inwerkingtreding : 01-07-2022>"},{"id":"e11","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"<KB 2003-04-04/58, art. 1, 005; Inwerkingtreding : 04-04-2003>"}],"actor":{"text":"Not named in the text; the requirement concerns the design of parking boxes in a parking within chapter 3 of annex 7.","evidenceIds":["e1"]},"action":{"text":"Limit the area of a parking box to at most two parking places.","evidenceIds":["e1"]},"conditions":[{"text":"Applies only to the parkings referred to in point 5.2.4 of annexes 2/1, 3/1 and 4/1 (low, medium-high and high buildings) (annex 7 point 3.2). Point 5.2.4 of those annexes is archived only as an image, so which parkings it covers stays unknown. Parkings of industrial buildings under annex 6 are not referred to by point 3.2.","evidenceIds":["e3"]},{"text":"The annexes apply only to buildings to be constructed and to extensions of existing buildings, limited to the extension (art. 1); they do not apply to existing buildings, that is high and medium-high buildings whose building application was submitted before 26 May 1995 and low buildings whose building application was submitted before 1 January 1998.","evidenceIds":["e4","e5","e6","e7","e8"]},{"text":"Applies to parking boxes, which form part of the parking zones and whose main activity must remain the parking of vehicles (point 3.6.2, first paragraph).","evidenceIds":["e2"]}],"timing":[{"text":"Chapter 3 of annex 7 was inserted by the royal decree of 20 May 2022 (art. 51), in force from 1 July 2022. Chapter 3 itself contains no transitional provision; which buildings it governs by building application date depends on the transitional and entry-into-force rules of that decree and of annexes 2/1, 3/1 and 4/1, which are not archived, so applicability by date stays unknown.","evidenceIds":["e9"]}],"quantities":[{"text":"At most two parking places per parking box (inclusive maximum).","evidenceIds":["e1"]}],"limitations":["Split in LR5 from lk-98bdb417-219e-4e16-a98c-53cfbd27000e; passages: p-2f34daf29b79eeea15044877, p-0d598006d532b120476fadf5, p-cf0feb19503e93013f112731, p-3ef6aee48e5bf3bcc7717fc2.","Archived Dutch consolidated Royal Decree. Confirm applicable annex, classification, permit date, exclusions, referenced tables, standards and fire authority interpretation. Missing figures require authentic publication. Not a design certificate.","LR5 improvement 2026-12-16: two blind Opus initial reviews (run-lr5-opus-w11-41e4-a and -b, package lp-41e47743ede97b41b0fdd216) found that the record read as applying to every parking. Added the chapter scope of annex 7 point 3.2 (parkings referred to in point 5.2.4 of annexes 2/1, 3/1 and 4/1) and the art. 1 scope (new buildings and extensions; existing buildings excluded with their application-date cut-offs) as conditions, and the insertion of chapter 3 from 1 July 2022 as timing. Annexes 2/1, 3/1 and 4/1 are archived only as images and annex 1 (terminology) is not reproduced, so their content, the royal decree of 20 May 2022 (its own transitional rules) and any later annex version remain unknown. Under art. 2, second paragraph, a building meeting the matching specifications for a later application of the same category is presumed compliant. Regional rules may add requirements. Not a design certificate.","LR5 improvement 2026-12-16: split from the compound record lk-98bdb417-219e-4e16-a98c-53cfbd27000e, which two blind Opus initial reviews (run-lr5-opus-w11-41e4-a and -b, package lp-41e47743ede97b41b0fdd216) found joined two independently amendable requirements of annex 7 point 3.6.2; this record states the size limit of a parking box (at most two parking places). Quotations re-checked against the archived text. The original keeps its text and history.","Proposed research; independent full-context review and applicability verification remain pending. Empty claim arrays are not proof that no conditions or exceptions exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from fire-safety-royal-decree-1994 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"relationships":[{"type":"SPLIT_FROM","target":"lk-98bdb417-219e-4e16-a98c-53cfbd27000e","evidenceIds":["e1"],"note":"Atomic successor: annex 7 point 3.6.2, size limit of a parking box (at most two parking places)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-01","evidenceIds":["e10","e11"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 7, Art. 1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### fire-safety-royal-decree-1994 p-69606f0b265720f085b50f59 (cited by lk-17b9a2c6-4d85-4be0-a36d-75c30fd80002, lk-62ba47a9-e4ba-4c9c-bbe3-b7d06f89000e)

```text
4. Evacuatiewegen en trappenhuizen
4.1. De vereisten inzake de reactie bij brand die van toepassing zijn op de bouwproducten die gebruikt worden voor de bekleding van verticale wanden, plafonds en vloeren van de evacuatiewegen en trappenhuizen, worden vermeld in tabel III.
TABEL III : EISEN VAN REACTIE BIJ BRAND IN EVACUATIEWEGEN EN TRAPPENHUIZEN
H.G./B.E. M.G./B.M. L.G./B.B.
type/type 1 2 en/et 3 2 3 2 3
Hor. Vert. Hor. Vert. Hor. Vert.
Verticale wanden
Parois verticales A2-s1, d1 B-s1, d2 B-s1, d2 C-s2, d2 B-s2, d2 C-s2, d2 B-s1, d2 D-s3, d2 C-s3, d2
Plafonds en verlaagde plafonds
Plafonds et faux plafonds A2-s1, d0 B-s1, d0 B-s1, d0 C-s2, d0 B-s2, d0 C-s2, d0 B-s1, d0 D-s3, d0 C-s3, d0
Vloeren/Sols A2Fl-s1 BFl-s1 BFl-s1 CFl-s1 BFl-s1 CFl-s1 BFl-s1 DFl-s2 CFl-s2
H.G. hoge gebouwen
M.G. middelhoge gebouwen
L.G. lage gebouwen
Hor. horizontale evacuatiewegen met uitzondering van die op het gelijkvloers
Vert. de traphuizen (met inbegrip van de sassen, de overlopen en de trappen zelf) en het horizontale deel van de evacuatieweg op het gelijkvloers vanaf de trapzalen tot buiten het gebouw B.E. bâtiments élevés B.M. bâtiments moyens B.B. bâtiments bas
Hor. les chemins d'évacuation qui ne sont pas au niveau d'évacuation
Vert. cages d'escalier, (y compris les sas, les paliers et les escaliers) et le chemin d'évacuation au niveau d'évacuation, à partir des cages d'escalier jusqu'à l'extérieurdu bâtiment.
4.2. Tabel IV vermeldt de vereisten inzake reactie bij brand die van toepassing zijn op de producten die gebruikt worden voor de bekleding van verticale wanden, plafonds en vloeren van de evacuatiewegen en trappenhuizen, wanneer het gebouw uitgerust is met een automatische branddetectie van het type totale bewaking die automatisch een aanduiding van de brandmelding en de plaats ervan geeft en waarvan de detectoren aangepast zijn aan de aanwezige risico's.
TABEL IV : EISEN VAN REACTIE BIJ BRAND IN EVACUATIEWEGEN EN TRAPPENHUIZEN, MET BRANDDETECTIE
```

### fire-safety-royal-decree-1994 p-e9ccac870a2f02cfa3aa0b3b (cited by lk-17b9a2c6-4d85-4be0-a36d-75c30fd80002, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80005, lk-62ba47a9-e4ba-4c9c-bbe3-b7d06f89000e)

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

### fire-safety-royal-decree-1994 p-0d947975155735b1b0def7a2 (cited by lk-17b9a2c6-4d85-4be0-a36d-75c30fd80002, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80004, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80005, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80006)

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

### fire-safety-royal-decree-1994 p-a1371e72711b3bb31589b2f5 (context by lk-17b9a2c6-4d85-4be0-a36d-75c30fd80002, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80004, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80005, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80006, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80007, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80008)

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

### fire-safety-royal-decree-1994 p-6db266901b33ad7e4380dbc3 (cited by lk-17b9a2c6-4d85-4be0-a36d-75c30fd80002, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80004, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80005, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80006, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80007, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80008)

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

### fire-safety-royal-decree-1994 p-89afcca1f93051bc633dba18 (context by lk-17b9a2c6-4d85-4be0-a36d-75c30fd80002, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80004, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80005, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80006, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80007, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80008)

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

### fire-safety-royal-decree-1994 p-926f7104e483401b3cace260 (context by lk-17b9a2c6-4d85-4be0-a36d-75c30fd80002, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80004, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80005, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80006, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80007, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80008, lk-56f2ac91-3e84-4b57-8da6-0e61c7f93b25, lk-6805c1ec-ee05-485e-99ec-9a0563780cb9, lk-681d55c9-644d-421d-91ba-2b4826fbc67c, lk-7af48f70-ab98-4e18-a9ea-4622baec4845, lk-8dc96bfd-17e5-4667-9bb2-f63d346f18b0)

```text
Tekst
```

### fire-safety-royal-decree-1994 p-cf0feb19503e93013f112731 (cited by lk-17b9a2c6-4d85-4be0-a36d-75c30fd80002, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80004, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80005, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80006, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80007, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80008, lk-56f2ac91-3e84-4b57-8da6-0e61c7f93b25, lk-6805c1ec-ee05-485e-99ec-9a0563780cb9, lk-681d55c9-644d-421d-91ba-2b4826fbc67c, lk-7af48f70-ab98-4e18-a9ea-4622baec4845, lk-8dc96bfd-17e5-4667-9bb2-f63d346f18b0)

```text
Artikel 1. <KB 2003-04-04/58, art. 1, 005; Inwerkingtreding : 04-04-2003> De technische specificaties die opgenomen zijn in de bijlagen van dit besluit zijn van toepassing op :
- de op te richten gebouwen;
- de uitbreidingen aan bestaande gebouwen maar beperkt tot het gedeelte van de uitbreiding.
De basisnormen zijn niet van toepassing op bestaande gebouwen.
Als " bestaande gebouwen " worden beschouwd :
- de hoge en middelhoge gebouwen waarvoor de bouwaanvraag werd ingediend vóór 26 mei 1995;
- de lage gebouwen waarvoor de bouwaanvraag werd ingediend vóór 1 januari 1998.
```

### fire-safety-royal-decree-1994 p-82402def7f88840bbc03af64 (context by lk-17b9a2c6-4d85-4be0-a36d-75c30fd80002, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80004, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80005, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80006, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80007, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80008, lk-56f2ac91-3e84-4b57-8da6-0e61c7f93b25, lk-6805c1ec-ee05-485e-99ec-9a0563780cb9, lk-681d55c9-644d-421d-91ba-2b4826fbc67c, lk-7af48f70-ab98-4e18-a9ea-4622baec4845, lk-8dc96bfd-17e5-4667-9bb2-f63d346f18b0)

```text
Art. 2.Deze technische specificaties zijn van toepassing op alle [1 ...]1 gebouwen zoals gedefinieerd in de bijlagen bij dit besluit ongeacht hun bestemming.
[1 Ongeacht of een technische specificatie een versoepeling of een verzwaring van de eis inzake brandveiligheid inhoudt, geldt dat een gebouw wordt verondersteld eveneens aan bepaalde technische specificaties te voldoen indien dit gebouw aan de overeenstemmende technische specificaties voldoet die van toepassing zijn op een willekeurig gebouw van dezelfde categorie waarvoor de aanvraag voor de bouw later werd ingediend.]1
----------
(1)<KB 2016-12-07/20, art. 2, 009; Inwerkingtreding : 01-04-2017>
```

### fire-safety-royal-decree-1994 p-097bcd5d7ec882c4a7d2202b (cited by lk-17b9a2c6-4d85-4be0-a36d-75c30fd80002, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80004, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80005, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80006, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80007, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80008, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80009, lk-1ac95ab0-3718-4d58-bb38-5cc458277d23, lk-52cd32c1-1b78-43c0-883a-25304730da88, lk-56f2ac91-3e84-4b57-8da6-0e61c7f93b25, lk-62ba47a9-e4ba-4c9c-bbe3-b7d06f89000e, lk-6805c1ec-ee05-485e-99ec-9a0563780cb9, lk-681d55c9-644d-421d-91ba-2b4826fbc67c, lk-740ab86e-8196-485b-976e-24d3c712254e, lk-784a90e1-53f9-476e-b18d-0a7068b32789, lk-7af48f70-ab98-4e18-a9ea-4622baec4845, lk-8dc96bfd-17e5-4667-9bb2-f63d346f18b0)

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

### fire-safety-royal-decree-1994 p-3ef6aee48e5bf3bcc7717fc2 (cited by lk-17b9a2c6-4d85-4be0-a36d-75c30fd80002, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80004, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80005, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80006, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80007, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80008, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80009, lk-1ac95ab0-3718-4d58-bb38-5cc458277d23, lk-52cd32c1-1b78-43c0-883a-25304730da88, lk-56f2ac91-3e84-4b57-8da6-0e61c7f93b25, lk-62ba47a9-e4ba-4c9c-bbe3-b7d06f89000e, lk-6805c1ec-ee05-485e-99ec-9a0563780cb9, lk-681d55c9-644d-421d-91ba-2b4826fbc67c, lk-740ab86e-8196-485b-976e-24d3c712254e, lk-784a90e1-53f9-476e-b18d-0a7068b32789, lk-7af48f70-ab98-4e18-a9ea-4622baec4845, lk-8dc96bfd-17e5-4667-9bb2-f63d346f18b0)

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

### fire-safety-royal-decree-1994 p-91b384087c9ead6fedf813f5 (context by lk-17b9a2c6-4d85-4be0-a36d-75c30fd80002, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80004, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80005, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80006, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80007, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80008, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80009, lk-1ac95ab0-3718-4d58-bb38-5cc458277d23, lk-52cd32c1-1b78-43c0-883a-25304730da88, lk-56f2ac91-3e84-4b57-8da6-0e61c7f93b25, lk-62ba47a9-e4ba-4c9c-bbe3-b7d06f89000e, lk-6805c1ec-ee05-485e-99ec-9a0563780cb9, lk-681d55c9-644d-421d-91ba-2b4826fbc67c, lk-740ab86e-8196-485b-976e-24d3c712254e, lk-784a90e1-53f9-476e-b18d-0a7068b32789, lk-7af48f70-ab98-4e18-a9ea-4622baec4845, lk-8dc96bfd-17e5-4667-9bb2-f63d346f18b0)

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

### fire-safety-royal-decree-1994 p-f0982cac7c39b2b9cf0c5204 (cited by lk-17b9a2c6-4d85-4be0-a36d-75c30fd80005, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80006, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80007, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80008, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80009, lk-56f2ac91-3e84-4b57-8da6-0e61c7f93b25, lk-6805c1ec-ee05-485e-99ec-9a0563780cb9, lk-7af48f70-ab98-4e18-a9ea-4622baec4845)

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

### fire-safety-royal-decree-1994 p-0c0fb7880965a83132f48876 (cited by lk-17b9a2c6-4d85-4be0-a36d-75c30fd80005, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80006, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80008, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80009, lk-56f2ac91-3e84-4b57-8da6-0e61c7f93b25, lk-6805c1ec-ee05-485e-99ec-9a0563780cb9, lk-7af48f70-ab98-4e18-a9ea-4622baec4845)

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

### fire-safety-royal-decree-1994 p-fcc659e703cd72986f0939b7 (cited by lk-17b9a2c6-4d85-4be0-a36d-75c30fd80005, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80006, lk-17b9a2c6-4d85-4be0-a36d-75c30fd80009, lk-56f2ac91-3e84-4b57-8da6-0e61c7f93b25, lk-6805c1ec-ee05-485e-99ec-9a0563780cb9, lk-7af48f70-ab98-4e18-a9ea-4622baec4845)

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

### fire-safety-royal-decree-1994 p-41c512336d42681b83131b97 (context by lk-17b9a2c6-4d85-4be0-a36d-75c30fd80009, lk-56f2ac91-3e84-4b57-8da6-0e61c7f93b25, lk-6805c1ec-ee05-485e-99ec-9a0563780cb9, lk-7af48f70-ab98-4e18-a9ea-4622baec4845)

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

### fire-safety-royal-decree-1994 p-8ae280be87ceb59a7c68ba7c (cited by lk-1ac95ab0-3718-4d58-bb38-5cc458277d23, lk-52cd32c1-1b78-43c0-883a-25304730da88, lk-681d55c9-644d-421d-91ba-2b4826fbc67c, lk-7af48f70-ab98-4e18-a9ea-4622baec4845)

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

### fire-safety-royal-decree-1994 p-27d6753db17f3229c5b9ca96 (context by lk-56f2ac91-3e84-4b57-8da6-0e61c7f93b25)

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

### fire-safety-royal-decree-1994 p-d49c680e04eff7146a085b71 (cited by lk-56f2ac91-3e84-4b57-8da6-0e61c7f93b25)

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

### fire-safety-royal-decree-1994 p-e99e147582f9239107ca3408 (context by lk-56f2ac91-3e84-4b57-8da6-0e61c7f93b25)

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

### fire-safety-royal-decree-1994 p-3998bfda8b1fc6a75578d037 (context by lk-62ba47a9-e4ba-4c9c-bbe3-b7d06f89000e)

```text
TABEL II : LOKALEN
type/type 1 2 en/et 3
H.G./B.E. M.G./B.M. L.G./B.B. H.G./B.E. M.G./B.M. L.G./B.B.
Zalen/Salles Verticale wanden/Parois verticales B-s1, d2 B-s1, d2 B-s1, d2 C-s2, d2 C-s2, d2 C-s2, d2
Plafonds en verlaagde plafonds
Plafonds et faux-plafonds B-s1, d0 B-s1, d0 B-s1, d0 C-s2, d0 C-s2, d0 C-s2, d0
Vloeren/Sols BFl-s1 BFl-s1 BFl-s1 CFl-s2 CFl-s2 CFl-s2
Verticale wanden
Parois verticales C-s2, d2 C-s2, d2 C-s2, d2 D-s3, d2 E-d2 E-d2
Alle overige lokalen
Tous les autres locaux Plafonds en verlaagde plafonds
Plafonds et faux-plafonds C-s2, d1 C-s2, d1 C-s2, d1 D-s3, d1** E** E**
Vloeren/Sols CFl-s1 CFl-s1 CFl-s1 DFl-s2 EFl EFl
H.G. hoge gebouwen
M.G. middelhoge gebouwen
L.G. lage gebouwen
** d2 in lokalen <= 30 m2 B.E. bâtiments élevés
B.M. bâtiments moyens
B.B. bâtiments bas
** d2 dans locaux <= 30 m2
```

### fire-safety-royal-decree-1994 p-ba7d4ae9cd7edc03748bf8ee (context by lk-6805c1ec-ee05-485e-99ec-9a0563780cb9, lk-7af48f70-ab98-4e18-a9ea-4622baec4845)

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

### fire-safety-royal-decree-1994 p-319a66ef291578190b0e6c61 (cited by lk-6805c1ec-ee05-485e-99ec-9a0563780cb9, lk-7af48f70-ab98-4e18-a9ea-4622baec4845)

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

### fire-safety-royal-decree-1994 p-fa76fb3c5407806ed6242a6d (context by lk-6805c1ec-ee05-485e-99ec-9a0563780cb9, lk-7af48f70-ab98-4e18-a9ea-4622baec4845)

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

### fire-safety-royal-decree-1994 p-2b875e301a928e0600cc0a97 (cited by lk-681d55c9-644d-421d-91ba-2b4826fbc67c, lk-740ab86e-8196-485b-976e-24d3c712254e, lk-784a90e1-53f9-476e-b18d-0a7068b32789)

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

### fire-safety-royal-decree-1994 p-3263ada213a4e01118f846d1 (cited by lk-681d55c9-644d-421d-91ba-2b4826fbc67c, lk-740ab86e-8196-485b-976e-24d3c712254e, lk-784a90e1-53f9-476e-b18d-0a7068b32789)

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

### fire-safety-royal-decree-1994 p-b9dca0cac0892553208bed84 (context by lk-681d55c9-644d-421d-91ba-2b4826fbc67c, lk-740ab86e-8196-485b-976e-24d3c712254e, lk-784a90e1-53f9-476e-b18d-0a7068b32789)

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

### fire-safety-royal-decree-1994 p-50da9d75fd857cc05738c05e (context by lk-8dc96bfd-17e5-4667-9bb2-f63d346f18b0)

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

### fire-safety-royal-decree-1994 p-2f34daf29b79eeea15044877 (cited by lk-8dc96bfd-17e5-4667-9bb2-f63d346f18b0)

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

### fire-safety-royal-decree-1994 p-cc0fa5eed8ce0646df3db43c (context by lk-8dc96bfd-17e5-4667-9bb2-f63d346f18b0)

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

### fire-safety-royal-decree-1994 p-db365f71a2b12d78682f68e2 (context by lk-8dc96bfd-17e5-4667-9bb2-f63d346f18b0)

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

### fire-safety-royal-decree-1994 p-0d598006d532b120476fadf5 (cited by lk-8dc96bfd-17e5-4667-9bb2-f63d346f18b0)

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

### fire-safety-royal-decree-1994 p-5058ee12799d18401111187b (context by lk-8dc96bfd-17e5-4667-9bb2-f63d346f18b0)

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

