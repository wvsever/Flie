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
  "seconds": 12.1,
  "detail": "run by the remote factory executor at 220400b8f71d5c35511112c2c36055dfb1392805"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.2,
  "detail": "run by the remote factory executor at 220400b8f71d5c35511112c2c36055dfb1392805"
 }
]
```

## lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000c

- inputSha256: `72403e4adb9978c80ab2fae19a2d8ed6f1ac2b911dcbef611ecde988bd67ff0f`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-fa76fb3c5407806ed6242a6d (context), fire-safety-royal-decree-1994/p-27d6753db17f3229c5b9ca96 (cited), fire-safety-royal-decree-1994/p-d49c680e04eff7146a085b71 (cited), fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (cited), fire-safety-royal-decree-1994/p-611a2d01d1699e8ef3873114 (context), fire-safety-royal-decree-1994/p-f0982cac7c39b2b9cf0c5204 (context), fire-safety-royal-decree-1994/p-0c0fb7880965a83132f48876 (cited), fire-safety-royal-decree-1994/p-fcc659e703cd72986f0939b7 (cited), fire-safety-royal-decree-1994/p-41c512336d42681b83131b97 (context), fire-safety-royal-decree-1994/p-e99e147582f9239107ca3408 (context), wellbeing-at-work-code-2017/p-fe04fc1f0fa84e69984aecee (context), wellbeing-at-work-code-2017/p-0bdbe2186828903c869c44d3 (cited), wellbeing-at-work-code-2017/p-bac494fe8d0e6b08f8928002 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000c","kind":"obligation","title":"Industrial building: signage of exits, evacuation routes and fire protection equipment, and safety lighting (annex 6 point 7.4, first paragraph)","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-27d6753db17f3229c5b9ca96","quote":"De uitgangen, ontruimingswegen en brandbeveiligingsmiddelen worden aangeduid met goed waarneembare en herkenbare signalisatie die voldoet aan de bepalingen betreffende de veiligheids- en gezondheidssignalering op het werk. Ze worden uitgerust met een veiligheidsverlichting."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de op te richten gebouwen;\n- de uitbreidingen aan bestaande gebouwen maar beperkt tot het gedeelte van de uitbreiding."},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"De basisnormen zijn niet van toepassing op bestaande gebouwen."},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-82402def7f88840bbc03af64","quote":"geldt dat een gebouw wordt verondersteld eveneens aan bepaalde technische specificaties te voldoen indien dit gebouw aan de overeenstemmende technische specificaties voldoet die van toepassing zijn op een willekeurig gebouw van dezelfde categorie waarvoor de aanvraag voor de bouw later werd ingediend."},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0c0fb7880965a83132f48876","quote":"1.2.1 Deze bijlage is van toepassing op de volgende op te richten gebouwen en de volgende uitbreidingen van bestaande gebouwen, waarvoor de aanvraag voor de bouw wordt ingediend vanaf 15 augustus 2009 :\n1. de industriegebouwen;\n2. uitbreidingen die na realisatie een industriegebouw zijn;"},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"1.2.2 Uitgesloten van het toepassingsgebied van deze bijlage zijn echter :"},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"bouwlaag, waarvan de totale oppervlakte kleiner dan of gelijk aan 100 m is;"},{"id":"e8","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"activiteiten die niet in gebouwen gelegen zijn;"},{"id":"e9","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"plaats vinden en waarvan de totale oppervlakte van de bouwlagen per compartiment groter is dan 100 m, behalve de delen van industriegebouwen bedoeld in punt 3 van het voormelde punt 1.2.1;"},{"id":"e10","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"4. de lokalen of delen van gebouwen bedoeld in punt 3 van het punt 0.2.1 van de bijlagen 2, 2/1, 3, 3/1, 4 en 4/1."},{"id":"e11","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0c0fb7880965a83132f48876","quote":"Ingevoegd bij KB 2009-03-01/42, art. 7, 007; Inwerkingtreding : 15-08-2009"},{"id":"e12","sourceId":"fire-safety-royal-decree-1994","passageId":"p-d49c680e04eff7146a085b71","quote":"KB 2016-12-07/20, art. 91, 009; Inwerkingtreding : 01-04-2017"},{"id":"e13","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0bdbe2186828903c869c44d3","quote":"Deze titel is van toepassing op de veiligheids- en gezondheidssignalering op het werk."},{"id":"e14","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"},{"id":"e16","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"<KB 2003-04-04/58, art. 1, 005; Inwerkingtreding : 04-04-2003>"},{"id":"e17","sourceId":"fire-safety-royal-decree-1994","passageId":"p-82402def7f88840bbc03af64","quote":"<KB 2016-12-07/20, art. 2, 009; Inwerkingtreding : 01-04-2017>"}],"actor":{"text":"Duty-holder not named in the text (the person who designs, builds or operates the industrial building is an inference, not a statutory allocation).","evidenceIds":["e1"]},"action":{"text":"Exits, evacuation routes and fire protection equipment are marked with clearly perceptible and recognisable signage that complies with the provisions on safety and health signage at work (Codex on well-being at work, Book III, title 6), and are fitted with safety lighting.","evidenceIds":["e1","e13"]},"conditions":[{"text":"Only new buildings and extensions: the annexes apply to buildings to be erected and to extensions of existing buildings, limited to the extension; the basic standards do not apply to existing buildings (royal decree of 7 July 1994, art. 1).","evidenceIds":["e2","e3"]},{"text":"Annex 6 scope (point 1.2.1): industrial buildings to be erected and extensions of existing buildings that are an industrial building once completed, for which the building application is filed from 15 August 2009; also, under the cumulative conditions of point 1.2.1(3), rooms or parts of industrial buildings with non-industrial activities of at most 500 m2 per compartment.","evidenceIds":["e5"]}],"exceptions":[{"text":"Excluded from annex 6 (point 1.2.2): (1) single-storey industrial buildings with a total area of at most 100 m2; (2) industrial installations and activities not located in buildings; (3) parts of industrial buildings without industrial activity whose total storey area per compartment exceeds 100 m2, except the parts of point 1.2.1(3); (4) the rooms or parts of buildings referred to in point 3 of point 0.2.1 of annexes 2, 2/1, 3, 3/1, 4 and 4/1 (those annexes are not archived as text, so what they cover is unknown).","evidenceIds":["e6","e7","e8","e9","e10"]},{"text":"Alternative: a building is presumed to meet a technical specification if it meets the corresponding specification that applies to any building of the same category whose building application was filed later (art. 2, second sentence, in force 1 April 2017).","evidenceIds":["e4"]}],"timing":[{"text":"Annex 6 was inserted by the royal decree of 1 March 2009 (art. 7), in force 15 August 2009, and applies to building applications filed from 15 August 2009; its scope point 1.2 was replaced by the royal decree of 7 December 2016 (art. 91), in force 1 April 2017 (Justel footnotes). The quoted point carries no later amendment marker in the archived consolidation.","evidenceIds":["e5","e11","e12"]}],"limitations":["Archived Dutch consolidated Royal Decree. Confirm applicable annex, classification, permit date, exclusions, referenced tables, standards and fire authority interpretation. Missing table images must be consulted in the authentic publication. Not a design certificate.","The signage must comply with the provisions on safety and health signage at work; within the archived Codex on well-being at work these are Book III, title 6 (art. III.6-1 scope). The detailed sign specifications of that title and its annexes were not read for this record and are not stated here; the Codex itself binds employers towards their workers, while annex 6 point 7.4 uses it only as the technical reference for the signage. The safety-lighting performance is not specified in point 7.4 and stays unknown. The second paragraph of point 7.4 (storey numbers on landings and in evacuation routes at stairs and lifts) is a separate rule, not covered here.","Annex 1 (terminology, e.g. 'industriegebouw', 'veilige plaats') and annexes 2 to 4/1 are not reproduced in the archived consolidation (images or not included), so defined terms and the rooms excluded by point 1.2.2(4) stay unknown. The archived extraction drops the exponent of 'm2' in points 1.2.1-1.2.2 ('500 m', '100 m'). Regional or municipal rules and the fire service's advice may add requirements; not checked.","LR5 improvement 2026-12-16 (run-lr5-opus-w11-a672-imp): after blind initial reviews run-lr5-opus-w11-a672-a and -b and the GPT-6.2 review chatgpt-p1-009 (SCOPE, MAJOR), the annex 6 scope (art. 1, annex 6 points 1.2.1-1.2.2, applications from 15 August 2009, exclusions), the art. 2 later-standard alternative and the annex version dates are stated as conditions, exceptions and timing; the actor no longer names a thing as duty-holder. Following chatgpt-p1-009 f2 (EVIDENCE, MAJOR), the workplace signage provisions are identified as Codex Book III, title 6 (art. III.6-1) and the record is limited to the first paragraph of point 7.4.","Research only; no effective period established. Empty claim arrays do not establish absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e14","e12","e16","e17"],"note":"Latest start among the quoted texts: 12 June 2017, when Book III, title 6 of the Code on well-being at work (safety and health signs at work; art. III.6-1) entered into force. Annex 6 point 1.2 (scope and exclusions) was replaced by the royal decree of 7 December 2016 (art. 91; annex 6, footnote 1), in force 1 April 2017. The quoted sentence of art. 2 has the same start date (art. 2 of the same decree). The quoted parts of art. 1 already had their wording from 4 April 2003. Annex 6 point 7.4 itself may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000d

- inputSha256: `d069900108e9008558f66ddbe627e564714e81af7f5b0bfb42c0a6e32c71662c`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-fa76fb3c5407806ed6242a6d (context), fire-safety-royal-decree-1994/p-27d6753db17f3229c5b9ca96 (cited), fire-safety-royal-decree-1994/p-d49c680e04eff7146a085b71 (cited), fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (cited), fire-safety-royal-decree-1994/p-611a2d01d1699e8ef3873114 (context), fire-safety-royal-decree-1994/p-f0982cac7c39b2b9cf0c5204 (context), fire-safety-royal-decree-1994/p-0c0fb7880965a83132f48876 (cited), fire-safety-royal-decree-1994/p-fcc659e703cd72986f0939b7 (cited), fire-safety-royal-decree-1994/p-41c512336d42681b83131b97 (context), fire-safety-royal-decree-1994/p-e99e147582f9239107ca3408 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000d","kind":"threshold","title":"Industrial building: timely fire warning of all users, with an alarm installation from 500 m2 (annex 6 point 7.5)","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-27d6753db17f3229c5b9ca96","quote":"Alle gebruikers worden tijdig op de hoogte gebracht dat er brand is en dat er mogelijkerwijs tot ontruiming van het gebouw overgegaan moet worden."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-27d6753db17f3229c5b9ca96","quote":"De industriegebouwen met een oppervlakte groter dan of gelijk aan 500 m2 dienen daartoe uitgerust te zijn met een gepaste alarminstallatie."},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de op te richten gebouwen;\n- de uitbreidingen aan bestaande gebouwen maar beperkt tot het gedeelte van de uitbreiding."},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"De basisnormen zijn niet van toepassing op bestaande gebouwen."},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-82402def7f88840bbc03af64","quote":"geldt dat een gebouw wordt verondersteld eveneens aan bepaalde technische specificaties te voldoen indien dit gebouw aan de overeenstemmende technische specificaties voldoet die van toepassing zijn op een willekeurig gebouw van dezelfde categorie waarvoor de aanvraag voor de bouw later werd ingediend."},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0c0fb7880965a83132f48876","quote":"1.2.1 Deze bijlage is van toepassing op de volgende op te richten gebouwen en de volgende uitbreidingen van bestaande gebouwen, waarvoor de aanvraag voor de bouw wordt ingediend vanaf 15 augustus 2009 :\n1. de industriegebouwen;\n2. uitbreidingen die na realisatie een industriegebouw zijn;"},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"1.2.2 Uitgesloten van het toepassingsgebied van deze bijlage zijn echter :"},{"id":"e8","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"bouwlaag, waarvan de totale oppervlakte kleiner dan of gelijk aan 100 m is;"},{"id":"e9","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"activiteiten die niet in gebouwen gelegen zijn;"},{"id":"e10","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"plaats vinden en waarvan de totale oppervlakte van de bouwlagen per compartiment groter is dan 100 m, behalve de delen van industriegebouwen bedoeld in punt 3 van het voormelde punt 1.2.1;"},{"id":"e11","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"4. de lokalen of delen van gebouwen bedoeld in punt 3 van het punt 0.2.1 van de bijlagen 2, 2/1, 3, 3/1, 4 en 4/1."},{"id":"e12","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0c0fb7880965a83132f48876","quote":"Ingevoegd bij KB 2009-03-01/42, art. 7, 007; Inwerkingtreding : 15-08-2009"},{"id":"e13","sourceId":"fire-safety-royal-decree-1994","passageId":"p-d49c680e04eff7146a085b71","quote":"KB 2016-12-07/20, art. 91, 009; Inwerkingtreding : 01-04-2017"},{"id":"e15","sourceId":"fire-safety-royal-decree-1994","passageId":"p-82402def7f88840bbc03af64","quote":"<KB 2016-12-07/20, art. 2, 009; Inwerkingtreding : 01-04-2017>"},{"id":"e16","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"<KB 2003-04-04/58, art. 1, 005; Inwerkingtreding : 04-04-2003>"}],"actor":{"text":"Duty-holder not named in the text (the person who designs, builds or operates the industrial building is an inference, not a statutory allocation).","evidenceIds":["e1","e2"]},"action":{"text":"All users are informed in time that there is a fire and that evacuation of the building may be needed; this applies whatever the building's area. For that purpose, industrial buildings with an area of 500 m2 or more are equipped with a suitable alarm installation.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Only new buildings and extensions: the annexes apply to buildings to be erected and to extensions of existing buildings, limited to the extension; the basic standards do not apply to existing buildings (royal decree of 7 July 1994, art. 1).","evidenceIds":["e3","e4"]},{"text":"Annex 6 scope (point 1.2.1): industrial buildings to be erected and extensions of existing buildings that are an industrial building once completed, for which the building application is filed from 15 August 2009; also, under the cumulative conditions of point 1.2.1(3), rooms or parts of industrial buildings with non-industrial activities of at most 500 m2 per compartment.","evidenceIds":["e6"]},{"text":"Alarm installation only: industrial building with an area of 500 m2 or more (boundary inclusive: 'groter dan of gelijk aan 500 m2').","evidenceIds":["e2"]}],"exceptions":[{"text":"Excluded from annex 6 (point 1.2.2): (1) single-storey industrial buildings with a total area of at most 100 m2; (2) industrial installations and activities not located in buildings; (3) parts of industrial buildings without industrial activity whose total storey area per compartment exceeds 100 m2, except the parts of point 1.2.1(3); (4) the rooms or parts of buildings referred to in point 3 of point 0.2.1 of annexes 2, 2/1, 3, 3/1, 4 and 4/1 (those annexes are not archived as text, so what they cover is unknown).","evidenceIds":["e7","e8","e9","e10","e11"]},{"text":"Alternative: a building is presumed to meet a technical specification if it meets the corresponding specification that applies to any building of the same category whose building application was filed later (art. 2, second sentence, in force 1 April 2017).","evidenceIds":["e5"]}],"timing":[{"text":"Annex 6 was inserted by the royal decree of 1 March 2009 (art. 7), in force 15 August 2009, and applies to building applications filed from 15 August 2009; its scope point 1.2 was replaced by the royal decree of 7 December 2016 (art. 91), in force 1 April 2017 (Justel footnotes). The quoted point carries no later amendment marker in the archived consolidation.","evidenceIds":["e6","e12","e13"]}],"quantities":[{"text":"Alarm installation threshold: area >= 500 m2 (inclusive).","evidenceIds":["e2"]}],"limitations":["Archived Dutch consolidated Royal Decree. Confirm applicable annex, classification, permit date, exclusions, referenced tables, standards and fire authority interpretation. Missing table images must be consulted in the authentic publication. Not a design certificate.","'Oppervlakte' in point 7.5 is not defined in the archived text (annex 1 terminology is not archived); whether it means total floor area or ground area stays unknown (point 8.1.1 uses 'grondoppervlakte' separately). Below 500 m2 the timely-warning duty still applies but the text does not prescribe the means. The third paragraph of point 7.5 (users can warn the fire service in time; the fire service can contact a responsible person of the building) and the automatic fire detection of point 5.2 are separate rules, not covered here; the alarm installation is not an automatic detection installation.","Annex 1 (terminology, e.g. 'industriegebouw', 'veilige plaats') and annexes 2 to 4/1 are not reproduced in the archived consolidation (images or not included), so defined terms and the rooms excluded by point 1.2.2(4) stay unknown. The archived extraction drops the exponent of 'm2' in points 1.2.1-1.2.2 ('500 m', '100 m'). Regional or municipal rules and the fire service's advice may add requirements; not checked.","LR5 improvement 2026-12-16 (run-lr5-opus-w11-a672-imp): after blind initial reviews run-lr5-opus-w11-a672-a and -b and the GPT-6.2 review chatgpt-p1-009 (SCOPE, MAJOR), the annex 6 scope (art. 1, annex 6 points 1.2.1-1.2.2, applications from 15 August 2009, exclusions), the art. 2 later-standard alternative and the annex version dates are stated as conditions, exceptions and timing; the actor no longer names a thing as duty-holder. Following chatgpt-p1-009 f2 (SCOPE, MAJOR), the action now separates the general timely-warning duty (all industrial buildings in scope) from the alarm installation required from 500 m2, and the other point 7.5 duties are named as outside this record.","Research only; no effective period established. Empty claim arrays do not establish absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-04-01","evidenceIds":["e13","e15","e16"],"note":"Start of the wording quoted in this record. Annex 6 point 1.2 (scope and exclusions) was replaced by the royal decree of 7 December 2016 (art. 91; annex 6, footnote 1), in force 1 April 2017. The quoted sentence of art. 2 has the same start date (art. 2 of the same decree). The quoted parts of art. 1 already had their wording from 4 April 2003. Annex 6 point 7.5, or an earlier wording of it, may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b92c750e-51e4-4a87-b6ca-0e319a72000c

- inputSha256: `1258481d4adcdbce78dfbe7184f5274a088e43a0f543237a0eaabdafe3c73271`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-f49a186cba281fb4ab744057 (context), fire-safety-royal-decree-1994/p-62aa2936153cb8356f7e31fb (cited), fire-safety-royal-decree-1994/p-3bcdfe4335daa3fa621ccd6e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b92c750e-51e4-4a87-b6ca-0e319a72000c","kind":"exception","title":"Historical retention of non-CE marked construction products","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-62aa2936153cb8356f7e31fb","quote":"De bepalingen van de punten 9 en 10 van bijlage 5/1 zijn slechts van toepassing op de bouwproducten die geen CE-markering moeten dragen"},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-62aa2936153cb8356f7e31fb","quote":"met name tot 1 december 2016"},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-62aa2936153cb8356f7e31fb","quote":"Deze bouwproducten kunnen in de gebouwen blijven na de vermelde overgangsperiode."},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-62aa2936153cb8356f7e31fb","quote":"<KB 2016-12-07/20, art. 5, 009; Inwerkingtreding : 01-04-2017>"},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-62aa2936153cb8356f7e31fb","quote":"(1)<Ingevoegd bij KB 2012-07-12/38, art. 25, 008; Inwerkingtreding : 01-12-2012>"}],"actor":{"text":"Building owner retaining qualifying legacy construction products","evidenceIds":["e1","e2","e3"]},"action":{"text":"The Article 6/2 transitional use of Annex 5/1 points 9 and 10 applies to products not required to bear CE marking through 1 December 2016; qualifying products may remain after the transition.","evidenceIds":["e1","e2","e3"]},"limitations":["Archived Dutch consolidated Royal Decree. Confirm applicable annex, classification, permit date, exclusions, referenced tables, standards and fire authority interpretation. Not a design certificate.","Historical retention provision, not permission for new installation; establish eligibility and installation history.","Proposed research; independent full-context review and applicability verification remain pending. Empty claim arrays are not proof that no conditions or exceptions exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2012-12-01","evidenceIds":["e5","e4"],"note":"Art. 6/2 was inserted by the royal decree of 12 July 2012 (art. 25), in force 1 December 2012. The royal decree of 7 December 2016 (art. 5), in force 1 April 2017, only added the words 'met name tot 1 december 2016' to the existing period of four years; the retention right was already in the text."},"applicationUntil":{"status":"OPEN_ENDED","note":"Only the right to keep the products in the building is open-ended; the transitional use itself ended on 1 December 2016. No end date for that right in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b92c750e-51e4-4a87-b6ca-0e319a72000d

- inputSha256: `e074aa0586b00948c128ecf42d59a10afc74bdc6d58f7c8c8c04914e37967283`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-62aa2936153cb8356f7e31fb (context), fire-safety-royal-decree-1994/p-3bcdfe4335daa3fa621ccd6e (cited), fire-safety-royal-decree-1994/p-ac02bf3036952215529bdeb0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b92c750e-51e4-4a87-b6ca-0e319a72000d","kind":"exception","title":"Historical retention of qualifying A1 roof finishing products","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3bcdfe4335daa3fa621ccd6e","quote":"De eindlaagmaterialen van de dakbedekkingen die ingedeeld zijn in A1 volgens het in bijlage 5 beschreven classificatiesysteem mogen"},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3bcdfe4335daa3fa621ccd6e","quote":"wanneer ze geen CE-markering moeten dragen"},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3bcdfe4335daa3fa621ccd6e","quote":"aangewend worden in de gebruiken voorzien in punt 8 van de bijlage 5/1"},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3bcdfe4335daa3fa621ccd6e","quote":"met name tot 1 december 2016"},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3bcdfe4335daa3fa621ccd6e","quote":"De bouwproducten kunnen in de gebouwen blijven na de vermelde overgangsperiode."},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3bcdfe4335daa3fa621ccd6e","quote":"<KB 2016-12-07/20, art. 6, 009; Inwerkingtreding : 01-04-2017>"},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3bcdfe4335daa3fa621ccd6e","quote":"(1)<Ingevoegd bij KB 2012-07-12/38, art. 25, 008; Inwerkingtreding : 01-12-2012>"}],"actor":{"text":"Building owner retaining qualifying legacy roof coverings","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"Roof finishing materials classified A1 under Annex 5 and not required to bear CE marking could be used for Annex 5/1 point 8 uses until 1 December 2016; qualifying products may remain afterwards.","evidenceIds":["e1","e2","e3","e4","e5"]},"limitations":["Archived Dutch consolidated Royal Decree. Confirm applicable annex, classification, permit date, exclusions, referenced tables, standards and fire authority interpretation. Not a design certificate.","Historical retention only, not a current permission for new installation.","Proposed research; independent full-context review and applicability verification remain pending. Empty claim arrays are not proof that no conditions or exceptions exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2012-12-01","evidenceIds":["e7","e6"],"note":"Art. 6/3 was inserted by the royal decree of 12 July 2012 (art. 25), in force 1 December 2012. The royal decree of 7 December 2016 (art. 6), in force 1 April 2017, only added the words 'met name tot 1 december 2016' to the existing period of four years; the retention right was already in the text."},"applicationUntil":{"status":"OPEN_ENDED","note":"Only the right to keep the products in the building is open-ended; the transitional use itself ended on 1 December 2016. No end date for that right in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b92c750e-51e4-4a87-b6ca-0e319a72000e

- inputSha256: `a3615e679f03a79de42ee6f5b1690517689c021c54c8ab9b09a11021c3f1beb2`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-89afcca1f93051bc633dba18 (context), fire-safety-royal-decree-1994/p-50a340a5aef43ad3a94c07a0 (cited), fire-safety-royal-decree-1994/p-3998bfda8b1fc6a75578d037 (context), fire-safety-royal-decree-1994/p-32ffb3bb10f01e10b0cbb776 (context), fire-safety-royal-decree-1994/p-a1371e72711b3bb31589b2f5 (cited), fire-safety-royal-decree-1994/p-6db266901b33ad7e4380dbc3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b92c750e-51e4-4a87-b6ca-0e319a72000e","kind":"reference","title":"Room lining reaction-to-fire requirements table","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-50a340a5aef43ad3a94c07a0","quote":"De vereisten inzake de reactie bij brand die van toepassing zijn op de bouwproducten die gebruikt worden voor de bekleding van verticale wanden, plafonds en vloeren van lokalen, worden vermeld in tabel II."},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-a1371e72711b3bb31589b2f5","quote":"<Ingevoegd bij KB 2012-07-12/38, art. 23, 008; Inwerkingtreding : 01-12-2012>"}],"actor":{"text":"Building finish designer","evidenceIds":["e1"]},"action":{"text":"Consult Table II for reaction-to-fire requirements for vertical wall, ceiling and floor lining products in rooms.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidated Royal Decree. Confirm applicable annex, classification, permit date, exclusions, referenced tables, standards and fire authority interpretation. Not a design certificate.","Proposed research; independent full-context review and applicability verification remain pending. Empty claim arrays are not proof that no conditions or exceptions exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2012-12-01","evidenceIds":["e3"],"note":"Start of the wording quoted in this record. Annex 5/1, which contains the quoted reference to Table II, was inserted by the royal decree of 12 July 2012 (art. 23), in force 1 December 2012; the archived text shows no later amendment marker on this sentence. This date does not cover the contents of Table II."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d9e145c3-914c-4fe8-ab90-b2ea4dc446ad

- inputSha256: `dff04c27a16f16b2cdb066e8bae2ebf48548df91b84a9fcc3a9c8d3ddd8f2d00`
- dependencyDigests: `{}`
- passages: flemish-central-heating-maintenance-decree-2006-12-08/p-ce8d7856126ffff1431b59b0 (context), flemish-central-heating-maintenance-decree-2006-12-08/p-c2c253d8e660cc2b3a493dfd (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-5b1ebba03d7c0f35c00e493f (context), flemish-central-heating-maintenance-decree-2006-12-08/p-1768a981f56d7b4162ca6d6d (context), flemish-central-heating-maintenance-decree-2006-12-08/p-ac4d97d15bd035a72b5d970f (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-0fecdf90e5ea11102de39a6b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d9e145c3-914c-4fe8-ab90-b2ea4dc446ad","kind":"obligation","title":"Central heating appliances decree, annex I, chapter II (from 1 October 2019): flue-gas analysers meet NBN EN 50379-1 (table 1), take two temperature sensors and print or transfer unalterable results with date and time; minimum resolution and accuracy per parameter apply; the device is checked and zeroed before each measurement; electronic equipment is checked and calibrated at least every two years by the manufacturer or importer with a sticker and a certificate of good working kept with the device; the technician shows devices and certificate to the supervisor on request","jurisdiction":"BE-VLG","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-c2c253d8e660cc2b3a493dfd","versionStart":"2019-10-01","quote":"De toestellen gebruikt voor het meten van de CO-, O2- en CO2-concentratie in verbrandingsgassen, voor het meten van de temperatuur van de verbrandingsgassen en van de temperatuur van de verbrandingslucht, evenals voor het meten van de onderdruk van de leiding voor de afvoer van verbrandingsgassen voldoen aan de technische eisen van tabel 1 van norm NBN EN 50379-1 voor wat de meting van deze parameters betreft."},{"id":"e2","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-c2c253d8e660cc2b3a493dfd","versionStart":"2019-10-01","quote":"1° het is mogelijk om gelijktijdig twee temperatuursensoren aan te sluiten zodat bij verwarmingsketels type C tegelijkertijd de temperatuur van de verbrandingsgassen en die van de omgevingslucht gemeten kan worden;"},{"id":"e3","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-c2c253d8e660cc2b3a493dfd","versionStart":"2019-10-01","quote":"2° de toestellen kunnen ofwel een afdruk maken waarop de resultaten van de uitgevoerde metingen en de datum en het uur waarop deze uitgevoerd werden, vermeld staan, ofwel deze resultaten doorsturen zonder dat ze gewijzigd kunnen worden naar een informaticaprogramma dat verslagen en attesten kan genereren."},{"id":"e4","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-c2c253d8e660cc2b3a493dfd","versionStart":"2019-10-01","quote":"Koolstofmonoxide (CO) | Een koolstofmonoxide-analysator | 1 ppm | ± 20 ppm"},{"id":"e5","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-c2c253d8e660cc2b3a493dfd","versionStart":"2019-10-01","quote":"Zuurstof (O2) | Een zuurstofanalysator | 0,1 % | ±0,3 %"},{"id":"e6","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-c2c253d8e660cc2b3a493dfd","versionStart":"2019-10-01","quote":"Druk in het rookgasafvoerkanaal | Een drukmeter | 1 Pa | ± 2 Pa"},{"id":"e7","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-c2c253d8e660cc2b3a493dfd","versionStart":"2019-10-01","quote":"Vóór elke meting wordt het meettoestel gecontroleerd (goede werking, lekdichtheid) en gekalibreerd (nulpuntinstelling) volgens de voorschriften van de fabrikant. De erkende technicus moet de door hem gebruikte meettoestellen tonen aan de toezichthouder wanneer hem daar om gevraagd wordt."},{"id":"e8","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-c2c253d8e660cc2b3a493dfd","versionStart":"2019-10-01","quote":"Elektronische meetapparatuur wordt minstens eenmaal om de twee jaar door de fabrikant of invoerder ervan nagekeken en geijkt. De fabrikant of invoerder bevestigt na controle van het apparaat een klever op de toegangswegen tot het toestel. Op deze klever wordt de datum van de laatste controle en de uiterlijke datum van de eerstvolgende controle genoteerd."},{"id":"e9","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-c2c253d8e660cc2b3a493dfd","versionStart":"2019-10-01","quote":"De fabrikant of invoerder maakt een zogenaamd attest van goede werking van het toestel op. Dit attest van goede werking bevindt zich steeds bij het desbetreffende apparaat. De erkende technicus moet het attest tonen aan de toezichthouder wanneer hem daar om gevraagd wordt."},{"id":"e10","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-ac4d97d15bd035a72b5d970f","versionStart":"2019-10-01","quote":"BIJLAGE I (vanaf 2019-10-01)"},{"id":"e11","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-c2c253d8e660cc2b3a493dfd","versionStart":"2019-10-01","quote":"Rookgastemperatuur Omgevingstemperatuur | Een thermometer | 1 °C | ± 3 °C"},{"id":"e12","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-c2c253d8e660cc2b3a493dfd","versionStart":"2019-10-01","quote":"De verschillende meettoestellen bevinden zich steeds in goede staat van werking en onderhoud."}],"actor":{"text":"The recognised technician using measuring equipment for control tests; the manufacturer or importer of electronic measuring equipment.","evidenceIds":["e7","e8"]},"action":{"text":"Uses only measuring devices that meet NBN EN 50379-1 table 1 and the minimum specifications, can take two temperature sensors and print or transfer unalterable results with date and time; keeps them in good working order; checks and zeroes them before each measurement; has electronic equipment checked and calibrated by the manufacturer or importer at least every two years; shows the devices and the certificate of good working to the supervisor on request.","evidenceIds":["e1","e2","e3","e7","e8","e9","e12"]},"conditions":[{"text":"After each check the manufacturer or importer puts a sticker with the date of the last check and the latest date of the next check, and issues a certificate of good working that stays with the device.","evidenceIds":["e8","e9"]}],"timing":[{"text":"Before each measurement (check and zero); at least once every two years (manufacturer or importer check and calibration). Annex I in this wording since 1 October 2019.","evidenceIds":["e7","e8","e10"]}],"quantities":[{"text":"Minimum resolution and maximum absolute error, for example CO 1 ppm and ±20 ppm, O2 0.1 % and ±0.3 %, temperature 1 °C and ±3 °C, flue pressure 1 Pa and ±2 Pa; calibration interval at most two years.","evidenceIds":["e4","e5","e6","e8","e11"]}],"limitations":["Source: Flemish Government decree of 8 December 2006 on the maintenance and inspection of central heating appliances for heating buildings or producing domestic hot water (Belgian Official Gazette 27 April 2007, numac 2007035507) as archived from Codex Vlaanderen open data on 9 December 2026 (SHA-256 33a9bae6…7b8ab3), plain text without version IDs. Codex dates the cited article versions as follows: annex I from 1 October 2019. The authentic Gazette texts of the decree and its amending acts, and any later amendment or correction, were not verified.","NBN EN 50379-1 was not read; its current edition was not checked. The calibration duty falls on the manufacturer or importer, and the equipment duties on the technician; whether an employer that owns the analysers carries any duty under this decree is not stated.","For Flie this fits equipment tracking (next calibration date from the sticker) as a company-entered value, without claiming the device conforms.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that a company, appliance, building or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-10-01","evidenceIds":["e10"],"note":"Start of the archived Codex Vlaanderen version of annex I, whose chapter II contains the quoted rules. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-daa0e76b-514b-46f0-b462-984821d3cbda

- inputSha256: `5357c89d12b377c70d00128b8e7dba2a59e1c98132e6878ff145d3b96530c783`
- dependencyDigests: `{}`
- passages: flemish-dabm-decree-1995/p-abbc33b81a3039a84007e011 (context), flemish-dabm-decree-1995/p-9d7d2265382e386e5e1f5221 (cited), flemish-dabm-decree-1995/p-d60612676836646d7070e158 (context), flemish-dabm-decree-1995/p-726c8a726f96d8ab662d07fe (cited), flemish-dabm-decree-1995/p-3ba4554a7fab5e107f0d3313 (cited), flemish-dabm-decree-1995/p-291f56bf02cf85c506305669 (context), flemish-dabm-decree-1995/p-84e5359dabbc4990780a137a (cited), flemish-dabm-decree-1995/p-6a099354249c1d25f63e3842 (cited), flemish-dabm-decree-1995/p-9fc061322dd01a0afa67f13e (cited), flemish-dabm-decree-1995/p-be03bb96565b3f776998d094 (context), flemish-dabm-decree-1995/p-a3b8677900575155d26288ba (cited), flemish-dabm-decree-1995/p-b310363f8e6cd87ad77ae885 (context), flemish-permit-decree-2014/p-103a38127a43ca8a930e4cff (context), flemish-permit-decree-2014/p-a988ff2ba70d9badaf727b30 (cited), flemish-permit-decree-2014/p-214c512c385875e4b989eda8 (context), flemish-permit-decree-2014/p-e3bce8f58a902759d9533668 (context), flemish-permit-decree-2014/p-190f1bbeb524ddd7616187df (cited), flemish-permit-decree-2014/p-3c75348e7b58c98b2a52e18d (context), flemish-dabm-amendment-decree-2026-07-10/p-061b6e0717c399c66ae88a9e (context), flemish-dabm-amendment-decree-2026-07-10/p-bd9fe53fc1227ff4669d68fd (cited), flemish-dabm-amendment-decree-2026-07-10/p-04744f3b14d9791eded3a921 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-daa0e76b-514b-46f0-b462-984821d3cbda","kind":"obligation","title":"DABM art. 5.2.1 § 6 (version from 23 February 2017) with Environmental Permit Decree art. 6 (version from 3 November 2020): operating or changing a classified installation or activity of the first or second class requires an environmental permit, and of the third class a notification (meldingsakte); the class follows from the classification list and §§ 3-5 (a classified installation is first class if it contains at least one first-class installation, second class if it contains a second-class but no first-class one, third class if it contains only third-class ones)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-dabm-decree-1995","passageId":"p-9d7d2265382e386e5e1f5221","versionStart":"2017-02-23","quote":"ART. 5.2.1. (vanaf 2017-02-23)"},{"id":"e2","sourceId":"flemish-dabm-decree-1995","passageId":"p-3ba4554a7fab5e107f0d3313","versionStart":"2017-02-23","quote":"§ 6. Voor de exploitatie van een ingedeelde inrichting of activiteit van de eerste of de tweede klasse of voor de verandering ervan is een omgevingsvergunning vereist als vermeld in artikel 6, eerste lid, van het decreet van 25 april 2014 betreffende de omgevingsvergunning."},{"id":"e3","sourceId":"flemish-dabm-decree-1995","passageId":"p-3ba4554a7fab5e107f0d3313","versionStart":"2017-02-23","quote":"Voor de exploitatie van een ingedeelde inrichting of activiteit van de derde klasse of voor de verandering ervan is een meldingsakte vereist als vermeld in artikel 6, tweede lid, van het voormelde decreet."},{"id":"e4","sourceId":"flemish-dabm-decree-1995","passageId":"p-6a099354249c1d25f63e3842","versionStart":"2017-02-23","quote":"§ 3. Een ingedeelde inrichting of activiteit is van de eerste klasse als ze bestaat uit minstens één inrichting of activiteit die van de eerste klasse is."},{"id":"e5","sourceId":"flemish-dabm-decree-1995","passageId":"p-9fc061322dd01a0afa67f13e","versionStart":"2017-02-23","quote":"§ 4. Een ingedeelde inrichting of activiteit is van de tweede klasse als ze bestaat uit minstens één inrichting of activiteit die van de tweede klasse is, maar geen inrichting of activiteit omvat die van de eerste klasse is."},{"id":"e6","sourceId":"flemish-dabm-decree-1995","passageId":"p-726c8a726f96d8ab662d07fe","versionStart":"2017-02-23","quote":"§ 5. Een ingedeelde inrichting of activiteit van de derde klasse bestaat uitsluitend uit inrichtingen of activiteiten van de derde klasse."},{"id":"e7","sourceId":"flemish-dabm-decree-1995","passageId":"p-a3b8677900575155d26288ba","versionStart":"2026-11-03","quote":"4° exploitant: de natuurlijke persoon of rechtspersoon die een ingedeelde inrichting exploiteert of voor de rekening van wie ze wordt geëxploiteerd;"},{"id":"e8","sourceId":"flemish-dabm-decree-1995","passageId":"p-a3b8677900575155d26288ba","versionStart":"2026-11-03","quote":"5° exploiteren: het installeren, in werking stellen, gebruiken of in stand houden van ingedeelde inrichtingen of het aanvangen en uitvoeren van ingedeelde activiteiten;"},{"id":"e9","sourceId":"flemish-permit-decree-2014","passageId":"p-a988ff2ba70d9badaf727b30","versionId":"1376577","versionStart":"2020-11-03","quote":"Niemand mag zonder voorafgaande omgevingsvergunning een project dat bij of krachtens de decreten, vermeld in artikel 5, is onderworpen aan vergunningsplicht uitvoeren, exploiteren, verkavelen of een vergunningsplichtige verandering eraan doen."},{"id":"e10","sourceId":"flemish-permit-decree-2014","passageId":"p-a988ff2ba70d9badaf727b30","versionId":"1376577","versionStart":"2020-11-03","quote":"Niemand mag zonder voorafgaande uitdrukkelijke of stilzwijgende aktename een project dat bij of krachtens de decreten, vermeld in artikel 5, is onderworpen aan meldingsplicht uitvoeren, exploiteren of een meldingsplichtige verandering eraan doen."},{"id":"e11","sourceId":"flemish-dabm-decree-1995","passageId":"p-84e5359dabbc4990780a137a","versionStart":"2017-02-23","quote":"§ 2. In de indelingslijst bepaalt de Vlaamse Regering voor elke inrichting of activiteit of ze van de eerste, tweede of derde klasse is."},{"id":"e12","sourceId":"flemish-permit-decree-2014","passageId":"p-190f1bbeb524ddd7616187df","versionId":"1254717","versionStart":"2017-02-23","quote":"4° exploitant: de natuurlijke persoon of rechtspersoon die een ingedeelde inrichting exploiteert of voor de rekening van wie ze wordt geëxploiteerd;"},{"id":"e13","sourceId":"flemish-permit-decree-2014","passageId":"p-190f1bbeb524ddd7616187df","versionId":"1254717","versionStart":"2017-02-23","quote":"5° exploiteren: het installeren, in werking stellen, gebruiken of in stand houden van ingedeelde inrichtingen of het aanvangen en uitvoeren van ingedeelde activiteiten;"},{"id":"e14","sourceId":"flemish-dabm-amendment-decree-2026-07-10","passageId":"p-bd9fe53fc1227ff4669d68fd","quote":"Artikel 5.1.1, 13°, van hetzelfde decreet, ingevoegd bij het decreet van 25 april 2014, wordt vervangen door wat volgt:"}],"actor":{"text":"The operator: the natural or legal person who operates a classified installation or activity, or for whose account it is operated (art. 5.1.1, 4°); operating covers installing, putting into service, using or maintaining it, or starting and carrying out a classified activity (5°).","evidenceIds":["e7","e8"]},"action":{"text":"Obtains an environmental permit before operating or changing a first- or second-class classified installation or activity, and makes a notification (with prior express or tacit acknowledgement, aktename) before operating or changing a third-class one.","evidenceIds":["e2","e3","e9","e10"]},"conditions":[{"text":"The class of each installation or activity is set by the Flemish Government in the classification list; the class of a classified installation or activity as a whole follows §§ 3 to 5.","evidenceIds":["e4","e5","e6","e11"]}],"timing":[{"text":"Art. 5.2.1 applies in its version from 23 February 2017 (no later version in the archived copy); Environmental Permit Decree art. 6 in its Codex version from 3 November 2020. The permit or acknowledgement must precede the operation or change.","evidenceIds":["e1","e9","e10"]}],"limitations":["Source: decree of 5 April 1995 containing general provisions on environmental policy (DABM, Numac 1995035716, Belgian Official Gazette 3 June 1995), Codex Vlaanderen consolidated text as archived on 9 December 2026 (SHA-256 a2208b62…0428eb), plain text without version IDs; the article headings carry Codex validity dates ('vanaf …'), and later versions are listed under 'TOEKOMSTIGE ARTIKELVERSIES'. The authentic Gazette texts of the amending decrees were not checked.","Environmental Permit Decree (decree of 25 April 2014) art. 6 is quoted from the Codex Vlaanderen open-data copy (flemish-permit-decree-2014); which projects art. 5 of that decree subjects to a permit or notification, and the exemptions and procedures in that decree (including those for temporary or mobile installations), were not read for this record.","The definitions of temporary and of mobile or movable installations are recorded in lk-af5c7917-954b-4905-9632-a034005128a9 and lk-f1ffdb17-24da-49e0-959a-ad0ee7b98344; neither exempts an installation from this requirement. Which rubrics fall in which class is in annex 1 to VLAREM II, not read for this record.","The criminal and administrative sanctions for operating without a permit are in DABM title XVI (art. 16.6.1; art. 16.6.6 § 1, 4° excludes a breach of the permit duty from the administrative 'inbreuken'); see lk-97ada61c-8b3d-46bc-92f9-edfe7a853afb.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions.","LR5 improvement 2026-12-16: split from the compound record lk-52700450-92a7-4988-a02d-52a21845f344, which two blind LR5 reviews (run-lr5-opus-w22-ecb0-a and -b, ATOMICITY, MAJOR) found joined independently amendable rules with different triggers or consequences. This successor records the permit and notification requirement of art. 5.2.1 § 6 (with the class rules of §§ 3-5 and the corresponding prohibition of Environmental Permit Decree art. 6, now cited), which the original folded into a definition record. Quotations come from the original or from the same archived article, re-read in the archived text; the original keeps its text, evidence and history."],"relationships":[{"type":"SPLIT_FROM","target":"lk-52700450-92a7-4988-a02d-52a21845f344","evidenceIds":["e2","e3"],"note":"Atomic successor: the permit and notification requirement of art. 5.2.1 § 6, which the original stated at the end of its title and action."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-11-03","evidenceIds":["e9","e10","e12","e13","e7","e8","e14"],"note":"Start of the archived Codex Vlaanderen version of Environmental Permit Decree art. 6, the latest start among the quoted rules. DABM art. 5.1.1 has a later version (3 November 2026), but the decree of 10 July 2026 (art. 20) replaced only its point 13°. The quoted points 4° and 5° read the same in the text that the decree of 25 April 2014 inserted (art. 177, version from 23 February 2017). An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f616dfe7-51f6-4e5a-a33f-733641d88e9b

- inputSha256: `f67c3185db75b0aeeafc34b7d9b0e262264f6c6483719ced1a2a9e4da50edaa3`
- dependencyDigests: `{}`
- passages: flemish-central-heating-maintenance-decree-2006-12-08/p-fa551b41682a182ef68991cc (context), flemish-central-heating-maintenance-decree-2006-12-08/p-a3d94733eea2e54e9ea2cb23 (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-3574c89d072026b89fddfbe6 (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-710f9ce088fbe0488e3d5d0a (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-270d7e5e132af13c62853f59 (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-f8765eaa4f2818f1a69373fd (context), flemish-central-heating-maintenance-decree-2006-12-08/p-c2c253d8e660cc2b3a493dfd (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-5b1ebba03d7c0f35c00e493f (cited), flemish-central-heating-maintenance-decree-2006-12-08/p-7f5340122ad94406b7018ebc (context), flemish-central-heating-maintenance-decree-2006-12-08/p-ce8d7856126ffff1431b59b0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f616dfe7-51f6-4e5a-a33f-733641d88e9b","kind":"threshold","title":"Central heating appliances decree, art. 4 (from 1 October 2019): a liquid-fuel central heating appliance is in good working order when no fuel trace or soot shows on the smoke-test filter, no unintended condensation occurs in the flue, and at operating temperature the smoke index is at most 1 (Bacharach), CO at most 150 mg/kWh and combustion efficiency (Hi) at least 90 %; safe working order for type B requires sufficiently low flue pressure, literally 'een druk van minstens -5 Pa' for natural draught (sign convention not stated) and boiler-room vents sized per kW, for type C sound flue parts and ventilation per good practice","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-a3d94733eea2e54e9ea2cb23","versionStart":"2019-10-01","quote":"ART. 4. (vanaf 2019-10-01)"},{"id":"e2","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-3574c89d072026b89fddfbe6","versionStart":"2019-10-01","quote":"§ 1. Een centraal stooktoestel, gevoed met vloeibare brandstof, wordt geacht in goede staat van werking te zijn, indien het zo is afgesteld dat :"},{"id":"e3","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-3574c89d072026b89fddfbe6","versionStart":"2019-10-01","quote":"1° geen spoor van brandstof, rokende roetdeeltjes of samengeklonterde gesuspendeerde deeltjes zichtbaar is op het filterpapier dat gebruikt wordt om de rookindex van de verbrandingsgassen te bepalen"},{"id":"e4","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-3574c89d072026b89fddfbe6","versionStart":"2019-10-01","quote":"2° in het rookgasafvoerkanaal geen condensatie optreedt, tenzij het ervoor is voorzien;"},{"id":"e5","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-3574c89d072026b89fddfbe6","versionStart":"2019-10-01","quote":"| maximale rookindex (Bacharach) | maximaal CO-gehalte (mg/kWh) | minimaal verbrandingsrendement (Hi) (%)"},{"id":"e6","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-3574c89d072026b89fddfbe6","versionStart":"2019-10-01","quote":"centraal stooktoestel gevoed met vloeibare brandstof | 1 | 150 | 90"},{"id":"e7","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-3574c89d072026b89fddfbe6","versionStart":"2019-10-01","quote":"De metingen moeten worden uitgevoerd wanneer het toestel op bedrijfstemperatuur is."},{"id":"e8","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-710f9ce088fbe0488e3d5d0a","versionStart":"2019-10-01","quote":"Voor centrale stooktoestellen waarbij de rookgassen worden afgevoerd op basis van natuurlijke trek betekent dit een druk van minstens -5 Pa bij werking bij normale weersomstandigheden;"},{"id":"e9","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-710f9ce088fbe0488e3d5d0a","versionStart":"2019-10-01","quote":"Voor stooktoestellen met een vermogen kleiner dan 70 kW betekent dit een lage en hoge verluchting met een nuttige (onbelemmerde) oppervlakte van respectievelijk minstens 3 cm²/kW nominaal geïnstalleerd stooktoestelvermogen en 1 cm²/kW nominaal geïnstalleerd stooktoestelvermogen, welke beiden niet kleiner mogen zijn dan 50 cm², als er geen andere waarden bepaald zijn in de code van goede praktijk."},{"id":"e10","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-710f9ce088fbe0488e3d5d0a","versionStart":"2019-10-01","quote":"Voor stooktoestellen met een vermogen groter dan of gelijk aan 70 kW betekent dit een verluchting met een nuttige (onbelemmerde) oppervlakte van minstens 150 cm² per 17,5 kW nominaal geïnstalleerd stooktoestelvermogen, als er geen andere waarde bepaald is in de code van goede praktijk."},{"id":"e11","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-270d7e5e132af13c62853f59","versionStart":"2019-10-01","quote":"1° de rookgasafvoerende delen geplaatst zijn volgens de code van goede praktijk, en de goede werking en de dichtheid ervan steeds verzekerd zijn;"},{"id":"e12","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-270d7e5e132af13c62853f59","versionStart":"2019-10-01","quote":"2° de ventilatie van het stooklokaal in overeenstemming is met de code van goede praktijk."},{"id":"e13","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-5b1ebba03d7c0f35c00e493f","versionStart":"2019-10-01","quote":"De emissiegrenswaarde voor het CO-gehalte in de rookgassen (zie artikel 4) is bepaald in massa per kilowatt-uur (mg/kWh) uitgaande van een zuurstofgehalte in de rookgassen van 0 volumepercent."},{"id":"e14","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-710f9ce088fbe0488e3d5d0a","versionStart":"2019-10-01","quote":"in het rookgasafvoerkanaal steeds voldoende lage druk heerst voor een vlotte afvoer van de rookgassen"},{"id":"e17","sourceId":"flemish-central-heating-maintenance-decree-2006-12-08","passageId":"p-c2c253d8e660cc2b3a493dfd","versionStart":"2019-10-01","quote":"Art. (vanaf 2019-10-01)\nEenheden, conversies en berekeningsformules"}],"actor":{"text":"None: art. 4 is a deeming definition ('wordt geacht') of good and safe working order, addressed to no one. It is used by the technician who assesses a liquid-fuel central heating appliance during inspection or maintenance, and by the user, who must keep the appliance in good and safe working order under art. 8.","evidenceIds":["e2"]},"action":{"text":"Defines when a liquid-fuel appliance is deemed in good working order (set so that the smoke-test filter shows no fuel, sooty or clotted particles, there is no unintended flue condensation and the table values are met) and in safe working order (the flue and ventilation conditions for its connection type are met).","evidenceIds":["e2","e3","e4","e5","e6"]},"conditions":[{"text":"Measurements at operating temperature; the CO limit is expressed in mg/kWh at 0 % oxygen (annex II conversion).","evidenceIds":["e7","e13"]},{"text":"Type B (open) appliance: flue placed per good practice and always working, with sufficiently low pressure in the flue for smooth evacuation of the flue gases; for natural draught the text adds 'een druk van minstens -5 Pa' under normal weather. Read with 'voldoende lage druk', this points to an underpressure of at least 5 Pa (a measured flue pressure of -5 Pa or lower), but the text states no sign convention and read literally as arithmetic 'at least -5 Pa' would also admit 0 Pa or overpressure; both readings are recorded and neither is settled here. Boiler-room ventilation below 70 kW at least 3 cm²/kW low and 1 cm²/kW high, each at least 50 cm²; at 70 kW or more at least 150 cm² per 17.5 kW; unless good practice sets other values.","evidenceIds":["e8","e9","e10","e14"]},{"text":"Type C (closed) appliance: flue parts placed per good practice, working and tight; boiler-room ventilation per good practice.","evidenceIds":["e11","e12"]}],"timing":[{"text":"In this wording since 1 October 2019.","evidenceIds":["e1"]}],"quantities":[{"text":"Smoke index max. 1 (Bacharach); CO max. 150 mg/kWh; combustion efficiency (Hi) min. 90 %; natural-draught flue pressure 'minstens -5 Pa' (wording kept literally: in context an underpressure of at least 5 Pa, i.e. -5 Pa or lower, but not stated as such); vents 3 and 1 cm²/kW (min. 50 cm²) below 70 kW, 150 cm² per 17.5 kW from 70 kW.","evidenceIds":["e6","e8","e9","e10","e14"]}],"limitations":["Source: Flemish Government decree of 8 December 2006 on the maintenance and inspection of central heating appliances for heating buildings or producing domestic hot water (Belgian Official Gazette 27 April 2007, numac 2007035507) as archived from Codex Vlaanderen open data on 9 December 2026 (SHA-256 33a9bae6…7b8ab3), plain text without version IDs. Codex dates the cited article versions as follows: art. 4 and annex II from 1 October 2019. The authentic Gazette texts of the decree and its amending acts, and any later amendment or correction, were not verified.","'Code van goede praktijk' (art. 2, 25°) includes Belgian and Flemish law, NBN and European standards and federation rules, which were not read; they may set other ventilation values that take precedence under the wording 'als er geen andere waarden bepaald zijn'.","A Flie form may compare entered measurements with these values for display only; the technician's assessment, not Flie's, determines the certificate. Do not implement a '>= -5 Pa' comparison for the draught value: the direction of the comparison is not stated in the text and is left to the technician.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that a company, appliance, building or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions.","LR5 improvement 2026-12-11: the draught value is now quoted literally ('een druk van minstens -5 Pa') with the surrounding requirement of 'voldoende lage druk', and both readings (contextual underpressure of at least 5 Pa versus literal arithmetic) are recorded without choosing; the actor is now stated as none, because art. 4 is a deeming definition used by the technician and the user."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-10-01","evidenceIds":["e1","e17"],"note":"Start of the archived Codex Vlaanderen versions of art. 4 and of annex II (units, conversions and formulas); the archived heading of that annex prints the date but not its number. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0ad29630-c1fb-4105-8ea9-d756e5b71460

- inputSha256: `791b9a82fa2c8e8cfe082ac88484bb13ef3b9bd9682eb9e8fcfe27afe1b4a9ec`
- dependencyDigests: `{}`
- passages: flemish-environmental-enforcement-government-decree-2025-05-23/p-50262597b9939577d1552427 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-a1cda132b27b724c7d918d11 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-76aea3365bdd8ad7183fccf9 (context), flemish-enforcement-framework-decree-2023-codex/p-e25b2617549f239ff6b21ecf (context), flemish-enforcement-framework-decree-2023-codex/p-d14bfaff509c05d9c6c3201d (cited), flemish-enforcement-framework-decree-2023-codex/p-d39aa1121d3c082696012cc8 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-3f835b318c6f78e5c1cc394f (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-719608b09d9c15d0d8e33506 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-7a3b7d9c4ceabaf187d71e15 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-4c9897f575ba170c8670cff4 (context), flemish-enforcement-framework-decree-2023/p-216cd9603f11aced4a3bcdc2 (context), flemish-enforcement-framework-decree-2023/p-0d24f9e089537595c288e650 (cited), flemish-enforcement-framework-decree-2023/p-a3c17d4a9559bf063e6b0eef (context), flemish-enforcement-second-implementation-decree-2026/p-f86274be90df6d394ade2a97 (context), flemish-enforcement-second-implementation-decree-2026/p-334c873324bb2d825de12c97 (cited), flemish-enforcement-second-implementation-decree-2026/p-796435ee4cf006be340ed31d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0ad29630-c1fb-4105-8ea9-d756e5b71460","kind":"obligation","title":"Omgevingshandhavingsbesluit art. 17, § 2 (version from 1 April 2026): the bailiff, supervisor or restoration authority keeps goods stored during ex officio execution and returns them to the right holder, but may suspend the return until the costs of the execution and of storage are paid, or only the storage costs where no right holder is a liable offender or a holder of rights within art. 71, § 2, second paragraph Kaderdecreet","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-a1cda132b27b724c7d918d11","versionStart":"2026-04-01","quote":"zorgen voor de bewaring van de opgeslagen zaken en geven die zaken terug aan de rechthebbende."},{"sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-a1cda132b27b724c7d918d11","versionStart":"2026-04-01","quote":"zijn bevoegd om de afgifte op te schorten tot de kosten die verbonden zijn aan de ambtshalve uitvoering van de bestuurlijke herstel- of beveiligingsbeslissing, met inbegrip van de kosten voor de voorbereiding ervan, en de kosten van bewaring, zijn voldaan. Als geen van de rechthebbenden als herstelplichtige overtreder of een houder van rechten als vermeld in artikel 71 §2, tweede lid, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, kan worden beschouwd, kan de afgifte alleen afhankelijk worden gesteld van de betaling van de kosten van bewaring.","id":"e2"},{"sourceId":"flemish-enforcement-framework-decree-2023-codex","passageId":"p-d14bfaff509c05d9c6c3201d","versionId":"1544797","versionStart":"2026-09-08","quote":"De kosten verbonden aan de uitvoering van publieke herstel- en beveiligingsmaatregelen kunnen ook worden verhaald op de houders van rechten op het goed waarop de maatregelen betrekking hebben, ten belope van de verrijking die de uitvoering van de maatregelen hen rechtstreeks heeft opgeleverd.","id":"e3"},{"id":"e4","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-50262597b9939577d1552427","versionStart":"2026-04-01","quote":"Als zaken op grond van de bevoegdheid, vermeld in artikel 71, §1, tweede lid, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, worden meegevoerd en opgeslagen, meldt de gerechtsdeurwaarder, de toezichthouder of de herstelinstanties, vermeld in artikel 16.1.3, §1, eerste lid, van het decreet van 5 april 1995, of artikel 1.4.9, §1, van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009, dat in een verslag van bewaring."},{"id":"e5","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7a3b7d9c4ceabaf187d71e15","versionStart":"2026-04-01","quote":"3° dit besluit, met uitzondering van artikel 18, dat in werking treedt op de dag die volgt op de bekendmaking ervan in het Belgisch Staatsblad."},{"id":"e6","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-0d24f9e089537595c288e650","quote":"De kosten verbonden aan de uitvoering van publieke herstel- en beveiligingsmaatregelen kunnen ook worden verhaald op de houders van rechten op het goed waarop de maatregelen betrekking hebben, ten belope van de verrijking die de uitvoering van de maatregelen hen rechtstreeks heeft opgeleverd."},{"id":"e7","sourceId":"flemish-enforcement-second-implementation-decree-2026","passageId":"p-334c873324bb2d825de12c97","versionId":"1544626","versionStart":"2026-09-08","quote":"In artikel 71, §1, tweede lid, van hetzelfde decreet worden de volgende wijzigingen aangebracht:"}],"actor":{"text":"The bailiff (gerechtsdeurwaarder), the supervisor (toezichthouder) or the restoration authority (herstelinstantie) of art. 16.1.3, § 1, first paragraph of the decree of 5 April 1995 or art. 1.4.9, § 1 of the Flemish Spatial Planning Code; the right holder (for example a contractor whose equipment was removed) is the one entitled to the return.","evidenceIds":["e1","e4"]},"action":{"text":"Keeps the stored goods and returns them to the right holder.","evidenceIds":["e1"]},"conditions":[{"text":"The goods were removed and stored under art. 71, § 1, second paragraph of the Kaderdecreet.","evidenceIds":["e4"]}],"exceptions":[{"text":"The return may be suspended until the costs of the ex officio execution of the administrative restoration or security decision, including its preparation, and the costs of storage are paid.","evidenceIds":["e2"]},{"text":"If none of the right holders can be regarded as an offender liable for restoration or as a holder of rights within art. 71, § 2, second paragraph of the Kaderdecreet (rights in the property concerned by the measures), the return can be made dependent only on payment of the storage costs.","evidenceIds":["e2","e3"]}],"timing":[{"text":"The decree applies from 1 April 2026, except its art. 18.","evidenceIds":["e5"]}],"limitations":["Implements Kaderdecreet Vlaamse Handhaving art. 71, § 1, second paragraph (version from 8 September 2026 in the archived Codex consolidation). Art. 17 itself has one archived version (from 1 April 2026). Art. 71, § 2 is recorded in lk-07e4f292-3232-4358-9666-221c0375107d.","The paragraph sets no period for the return and no amount or tariff for the costs; both are unknown here.","The custody report (§ 1) is in lk-5e3f5dcc-4099-4c37-8889-7d5b8c3006de; what may be done with goods not claimed within ninety days (§ 3) is in lk-8c199137-4f83-46dc-9cc6-64e5c2247610.","A Flie equipment or vehicle record could note a custody report and its date as company-entered data so the ninety-day claim period is visible; Flie should not compute legal consequences.","Source: Flemish Government decree of 23 May 2025 on environmental enforcement (Omgevingshandhavingsbesluit, Belgian Official Gazette 28 July 2025, numac 2025005435) as archived from Codex Vlaanderen open data, consolidated plain text without version IDs (SHA-256 243711fd…78a87b). The archived text holds several versions of the annexes side by side (unheaded, '(vanaf )', '(vanaf 2026-04-01)', '(vanaf 2026-07-23)', '(vanaf 2026-11-03)', '(vanaf 2026-12-11)'); this proposition cites articles of the decree itself, which have one version each in the archive. The authentic Gazette text, corrections and amendments after the archive date were not verified.","LR5 improvement 2026-12-23: split from the compound record lk-7822fcd6-6d80-4f87-a320-30860391c93d, which reviewers, last an Opus initial review (claude-20261223-rv17a), found joined three independently amendable rules of art. 17; this record states § 2, custody, return and the power to suspend the return. Quotations re-checked against the archived Codex text. The original keeps its text and history.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-7822fcd6-6d80-4f87-a320-30860391c93d","evidenceIds":["e1"],"note":"Atomic successor of the compound record on art. 17: custody, return and suspension of the return (§ 2)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-04-01","evidenceIds":["e1","e2","e4","e5","e6","e7"],"note":"Date on which the Omgevingshandhavingsbesluit enters into force under its Art. 25, 3°. The version of Kaderdecreet Art. 71 from 8 September 2026 does not move this date: the amending decree of 5 June 2026 (Art. 79) changed only § 1, second paragraph, and the sentence of § 2 quoted here has the same words in the earlier archived text."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0bf62619-6a50-4cd2-a657-d6a434436a42

- inputSha256: `e35d11e4aaa0bc92dd2f700534287c255ab50df0a7a3265075957240049f49d1`
- dependencyDigests: `{"lk-0ae81321-b37c-442a-847c-1e8a8ac54858": "3aa7911a29e44434da0c6c9d1afacc823353a087dd06dda76faf5888a08a451e"}`
- passages: flemish-environmental-enforcement-government-decree-2025-05-23/p-cbfc212d3baa59eb8e754aae (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-1698f167eae7aac6f3de50cc (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-5697dd90daa248ab6ef390c9 (context), flemish-enforcement-framework-decree-2023-codex/p-b9d88af42862a811e1bb69c6 (context), flemish-enforcement-framework-decree-2023-codex/p-029c56e8731586f500746db5 (cited), flemish-enforcement-framework-decree-2023-codex/p-4aa3e015af35e1dcbe51ce26 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-dcd7dad47800ba41b337a4bc (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-7cbe20897bfbece1a8e09a80 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-4e7edad199579e18abe6860c (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-719608b09d9c15d0d8e33506 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-7a3b7d9c4ceabaf187d71e15 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-4c9897f575ba170c8670cff4 (context), flemish-enforcement-second-implementation-decree-2026/p-5798e6a7b8c6639ec5d4c2d0 (context), flemish-enforcement-second-implementation-decree-2026/p-7d7971a6aafda26cd0656f62 (cited), flemish-enforcement-second-implementation-decree-2026/p-f0867492516aa7082c78cc84 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0bf62619-6a50-4cd2-a657-d6a434436a42","kind":"exception","title":"Omgevingshandhavingsbesluit art. 6 § 4: supervisors appointed under Kaderdecreet art. 8 § 2, first paragraph, 3° (municipal), 4° (intermunicipal), 5° (police), 7° (special field wardens) and 8° (provincial) are not competent for supervision and investigation concerning environmental rules (milieuvoorschriften) for installations classified as class 1; by derogation they may still make findings by sensory observation at class 1 installations and investigate under Kaderdecreet art. 15, with the right of entry of art. 18, as needed for those findings","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-1698f167eae7aac6f3de50cc","versionStart":"2026-04-01","quote":"De toezichthouders, vermeld in artikel 8, §2, eerste lid, 3°, 4°, 5°, 7° en 8°, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, zijn niet bevoegd voor het toezicht en de opsporing betreffende milieuvoorschriften voor inrichtingen die conform de indelingslijst zijn ingedeeld als inrichtingen van klasse 1."},{"id":"e2","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-1698f167eae7aac6f3de50cc","versionStart":"2026-04-01","quote":"In afwijking van het eerste lid kunnen de toezichthouders, bevoegd voor omgevingshandhaving, vermeld in het eerste lid, ook voor inrichtingen van klasse 1 vaststellingen verrichten op basis van zintuiglijke waarneming en kunnen ze zaken onderzoeken conform artikel 15 van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023 met inbegrip van het betredingsrecht, vermeld in artikel 18 van het voormelde decreet, dat voor die vaststellingen en onderzoeken nodig is."},{"id":"e3","sourceId":"flemish-enforcement-framework-decree-2023-codex","passageId":"p-029c56e8731586f500746db5","versionId":"1544788","versionStart":"2026-09-08","quote":"3° de gemeentelijke personeelsleden die het college van burgemeester en schepenen daarvoor aanwijst, zelfs al zijn ze personeelslid van een andere gemeente;"},{"id":"e4","sourceId":"flemish-enforcement-framework-decree-2023-codex","passageId":"p-029c56e8731586f500746db5","versionId":"1544788","versionStart":"2026-09-08","quote":"4° de personeelsleden van een intergemeentelijk samenwerkingsverband, die het intergemeentelijk samenwerkingsverband daarvoor aanwijst;"},{"id":"e5","sourceId":"flemish-enforcement-framework-decree-2023-codex","passageId":"p-029c56e8731586f500746db5","versionId":"1544788","versionStart":"2026-09-08","quote":"5° de personeelsleden van de politiediensten, vermeld in artikel 2 van de wet op het politieambt, die deze politiediensten daarvoor aanwijzen;"},{"id":"e6","sourceId":"flemish-enforcement-framework-decree-2023-codex","passageId":"p-029c56e8731586f500746db5","versionId":"1544788","versionStart":"2026-09-08","quote":"7° de bijzondere veldwachters, vermeld in artikel 61 van het Veldwetboek, die de Vlaamse Regering daarvoor aanwijst;"},{"id":"e7","sourceId":"flemish-enforcement-framework-decree-2023-codex","passageId":"p-029c56e8731586f500746db5","versionId":"1544788","versionStart":"2026-09-08","quote":"8° de personeelsleden van de provincie, die de deputatie daarvoor aanwijst;"},{"id":"e8","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7cbe20897bfbece1a8e09a80","versionStart":"2026-07-23","quote":"6° indelingslijst: de indelingslijst, vermeld in artikel 5.1.1, 7°, van het decreet van 5 april 1995;"},{"id":"e9","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7a3b7d9c4ceabaf187d71e15","versionStart":"2026-04-01","quote":"3° dit besluit, met uitzondering van artikel 18, dat in werking treedt op de dag die volgt op de bekendmaking ervan in het Belgisch Staatsblad."},{"id":"e10","sourceId":"flemish-enforcement-second-implementation-decree-2026","passageId":"p-7d7971a6aafda26cd0656f62","versionId":"1544617","versionStart":"2026-09-08","quote":"Aan artikel 8, §2, eerste lid, van hetzelfde decreet, gewijzigd bij het decreet van 26 april 2024, wordt een punt 9° toegevoegd, dat luidt als volgt:"}],"actor":{"text":"Supervisors appointed under Kaderdecreet art. 8, § 2, first paragraph, 3° (municipal staff designated by the college of mayor and aldermen), 4° (staff of an intermunicipal body), 5° (police staff designated by the police services), 7° (special field wardens) and 8° (provincial staff designated by the provincial executive).","evidenceIds":["e1","e3","e4","e5","e6","e7"]},"action":{"text":"Are not competent for supervision and investigation concerning environmental rules (milieuvoorschriften) for installations classified as class 1 under the classification list.","evidenceIds":["e1"]},"conditions":[{"text":"The installation is classified as class 1 under the classification list (indelingslijst, DABM art. 5.1.1, 7°).","evidenceIds":["e1","e8"]}],"exceptions":[{"text":"By derogation, where these supervisors are supervisors competent for environmental enforcement, they may also for class 1 installations make findings based on sensory observation (zintuiglijke waarneming) and investigate matters under Kaderdecreet art. 15, including the right of entry of Kaderdecreet art. 18, as far as needed for those findings and investigations.","evidenceIds":["e2"]}],"timing":[{"text":"Applies from 1 April 2026 (art. 25, 3°).","evidenceIds":["e9"]}],"limitations":["Successor of lk-1f5ade70-6d9e-46a5-a50e-dd95b3ecf9d5 (split in LR5 improvement 2026-12-17): covers only the class 1 exclusion of art. 6, § 4 with its derogation.. The definition and the regional supervisors are in lk-0ae81321-b37c-442a-847c-1e8a8ac54858; remit limitation is in lk-bb53e5e4-c4e0-468d-83a6-d48143ae5505.","Scope: the exclusion covers only supervision and investigation concerning environmental rules (milieuvoorschriften) for class 1 installations. It does not cover the enforcement of the Flemish Spatial Planning Code, so it does not exclude, for example, spatial-planning enforcement by a municipal urban-planning inspector at a class 1 site; it does not cover class 2 or class 3 installations, non-classified installations or activities. Supervisors of Kaderdecreet art. 8, § 2, first paragraph, 1° (Flemish administrations, including those of art. 6, § 2), 2° and 6° (port companies) are not listed in § 4.","Kaderdecreet art. 97 makes the operational staff of the police services supervisors by operation of law (Codex copy, art. 97, first paragraph). Paragraph 4 names only supervisors 'vermeld in artikel 8, §2, eerste lid, ... 5°'; whether it also reaches police supervisors by operation of law is not stated and stays UNKNOWN.","A special field warden can be a supervisor competent for environmental enforcement only after appointment by the leading official of the Agency for Nature and Forest under art. 6, § 5, with a remit limited to the environmental-management package and to the terrains of the warden (see the limitations of lk-0ae81321-b37c-442a-847c-1e8a8ac54858).","The Kaderdecreet art. 8, § 2 numbering 3°, 4°, 5°, 7° and 8° is the same in the Justel copy and in the Codex version from 8 September 2026, which adds a 9° not listed in § 4. Which installations are class 1 follows from the classification list (VLAREM I annex 1), which was not checked for any specific installation.","For a construction company: at a class 2 or class 3 installation, a non-classified activity or site nuisance a municipal or police supervisor may act on environmental rules; at a class 1 installation regional supervisors act on environmental rules, but local supervisors may still record what they see, hear or smell and investigate as far as needed for that.","Source: Flemish Government decree of 23 May 2025 on environmental enforcement (Omgevingshandhavingsbesluit, Belgian Official Gazette 28 July 2025, numac 2025005435) as archived from Codex Vlaanderen open data, consolidated plain text without version IDs (SHA-256 243711fd…78a87b). This record cites articles of the decree itself, which have one version each in the archive. The authentic Gazette text, corrections and amendments after the archive date were not verified.","LR5 improvement 2026-12-17: created as an atomic successor of lk-1f5ade70-6d9e-46a5-a50e-dd95b3ecf9d5 after two blind Opus initial reviews (run-lr5-opus-w24-85c2-a and -b) found the original compound and its title broader than the text (the exclusion concerns environmental rules only); quotations re-checked against the archived decree and the Codex copy of the Kaderdecreet.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-1f5ade70-6d9e-46a5-a50e-dd95b3ecf9d5","evidenceIds":["e1","e2"],"note":"Atomic successor: art. 6, § 4 class 1 exclusion with the sensory-observation derogation."},{"type":"DEPENDS_ON","target":"lk-0ae81321-b37c-442a-847c-1e8a8ac54858","evidenceIds":["e2"],"note":"The derogation uses the defined term 'toezichthouders, bevoegd voor omgevingshandhaving' of art. 2, 10°, stated in that record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-23","evidenceIds":["e8","e10"],"note":"Start of the archived version of Art. 2 of the Omgevingshandhavingsbesluit, which defines the classification list. Art. 6, § 4, which holds the rule, applies from 1 April 2026 (Art. 25, 3°), but the earlier wording of Art. 2 is not archived. The version of Kaderdecreet Art. 8 from 8 September 2026 does not move the date: the amending decree of 5 June 2026 (Art. 70) only added a point 9° to § 2, which this record does not use."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-1dd3ba16-2e28-4179-b41f-d13a10535a2a

- inputSha256: `e293fb7a73450affed4d53f8c0c161fd70b04dabaeea2ac33540668b7901a21e`
- dependencyDigests: `{}`
- passages: flemish-housing-code-government-decree-2021/p-36a969a9d0d51b1050f922bf (context), flemish-housing-code-government-decree-2021/p-9d637a185824b0143cf0c75f (cited), flemish-housing-code-government-decree-2021/p-6633d980500b69e86fff6b70 (cited), flemish-housing-code-government-decree-2021/p-2f86b5523aa86580114ad792 (cited), flemish-housing-code-government-decree-2021/p-823ddf49734d75f2c08a4e9f (context), flemish-housing-code-government-decree-2021/p-3d6b0d509f8696a2e42d3185 (cited), flemish-housing-code-government-decree-2021/p-0f3a6052d2fa7de8b3f4ac99 (context), flemish-housing-code-government-decree-2021/p-2f10d5be94d5da96c7657f3f (context), flemish-housing-code-government-decree-2021/p-429e2602aec6ba7f0bd51c67 (cited), flemish-housing-code-government-decree-2021/p-b6ccfdc752996e6e4dccc946 (context), flemish-housing-code-government-decree-2021/p-50586b24aecd4a95a3122414 (cited), flemish-housing-code-government-decree-2021/p-89594eb7f6b7aa1a980a9fe8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1dd3ba16-2e28-4179-b41f-d13a10535a2a","kind":"financial","title":"Besluit Vlaamse Codex Wonen van 2021 art. 5.51 § 2, first paragraph 1°-8° and following paragraphs (version from 10 October 2026): for renovations and works not requiring a permit, the VMSW grants a social housing company per m² premiums for building-envelope measures newly installed by a contractor (pitched-roof or attic-floor insulation EUR 21, flat-roof insulation EUR 51, cavity-wall filling EUR 16, external wall insulation EUR 60 for render systems and EUR 115 for other systems, internal wall insulation EUR 15, floor or cellar-ceiling insulation EUR 20, window systems EUR 200 measured to the clear opening); EUR 8 per m² more where the roof or facade insulation follows removal of asbestos-containing roofing, underlay or cladding with invoices at most twelve months apart; EUR 200 more for windows with an airtightness test showing v50 of at most 3 m³/hm²; and label B or A increases from a starting EPC label E or F (D, E or F for apartments); subject to the eligibility conditions of art. 5.51 § 4 (no cumulation of § 1 and § 2 premiums, cap at the invoiced cost excluding VAT, remaining investment financed with a market-conform loan of at least twice the premiums) and art. 5.49 (available budget, at least EPC label C after the works)","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b","REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e1","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-9d637a185824b0143cf0c75f","versionId":"1550866","versionStart":"2026-10-10","quote":"§2. Voor alle renovaties en niet-vergunningsplichtige werkzaamheden verstrekt de VMSW de volgende premies aan de woonmaatschappij:\n1° een premie van 21 euro per m² voor dak- of zoldervloerisolatie die door een aannemer nieuw geplaatst is, als het geen plat dak is;\n2° een premie van 51 euro per m² voor dakisolatie die door een aannemer nieuw geplaatst is, als het een plat dak is;\n3° een premie van 16 euro per m² om een bestaande spouwmuur te laten navullen door een aannemer;\n4° een premie van 60 euro per m² voor isolatie aan de buitenkant van een buitenmuur bij pleistersystemen, die door een aannemer nieuw geplaatst is;\n5° een premie van 115 euro per m² bij andere systemen van isolatie aan de buitenkant van een buitenmuur, dan de systemen vermeld in punt 4°;\n6° een premie van 15 euro per m² voor isolatie aan de binnenkant van een buitenmuur, die door een aannemer nieuw geplaatst is;\n7° een premie van 20 euro per m² voor vloerisolatie op volle grond die door een aannemer nieuw geplaatst is, of voor isolatie op het plafond van een kelder of een verluchte ruimte onder een verwarmde ruimte, die door een aannemer nieuw geplaatst is;\n8° een premie van 200 euro per m² voor een raamsysteem dat door een aannemer nieuw geplaatst is. Het raamsysteem wordt gemeten volgens de dagmaat;"},{"id":"e2","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-6633d980500b69e86fff6b70","versionId":"1550866","versionStart":"2026-10-10","quote":"De premie, vermeld in eerste lid, 1° en 2°, wordt verhoogd met 8 euro per m² als de plaatsing van de dak- of zoldervloerisolatie wordt voorafgegaan door de verwijdering van asbesthoudende dakbedekking of een asbesthoudend onderdak. De data van de facturen voor de isolatie en de asbestverwijdering mogen maximaal twaalf maanden uit elkaar liggen."},{"id":"e3","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-2f86b5523aa86580114ad792","versionId":"1550866","versionStart":"2026-10-10","quote":"De premie, vermeld in eerste lid, 4° en 5°, wordt verhoogd met 8 euro per m² als de plaatsing van de isolatie aan de buitenkant van een buitenmuur wordt voorafgegaan door de verwijdering van asbesthoudende gevelbekleding. De data van de facturen voor de isolatie en de asbestverwijdering mogen maximaal twaalf maanden uit elkaar liggen."},{"id":"e4","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-2f86b5523aa86580114ad792","versionId":"1550866","versionStart":"2026-10-10","quote":"De premie, vermeld in het eerste lid, 8°, wordt verhoogd met een bijkomend bedrag van 200 euro als een luchtdichtheidstest voorgelegd kan worden waarmee een v50 van max 3 m³/hm² aangetoond kan worden voor de eengezinswoning, de kamer- of basiskotenwoning of het appartement in kwestie of op gebouwniveau."},{"id":"e5","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-6633d980500b69e86fff6b70","versionId":"1550866","versionStart":"2026-10-10","quote":"De premies, vermeld in het eerste lid, worden verhoogd met:\n1° 4500 euro voor een eengezinswoning of niet-gestapelde kamer- of basiskotenwoning als na het beëindigen van de werkzaamheden energielabel B wordt behaald;\n2° 6000 euro voor een eengezinswoning of niet-gestapelde kamer- of basiskotenwoning als na het beëindigen van de werkzaamheden energielabel A wordt behaald;\n3° 3000 euro voor een appartement of gestapelde kamer- of basiskotenwoning als na het beëindigen van de werkzaamheden energielabel B wordt behaald;\n4° 4500 euro voor een appartement of gestapelde kamer- of basiskotenwoning als na het beëindigen van de werkzaamheden energielabel A wordt behaald."},{"id":"e6","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-6633d980500b69e86fff6b70","versionId":"1550866","versionStart":"2026-10-10","quote":"De verhoging van de premie, vermeld in het tweede lid, is niet van toepassing op herbouw, ontmanteling of ingrijpende energetische renovatie. Om in aanmerking te komen voor de verhoging van de premie, vermeld in het tweede lid, legt de woonmaatschappij bij de aanvraag een geldig EPC voor dat is uitgereikt vanaf 1 januari 2019 waaruit blijkt dat de eengezinswoning of de niet-gestapelde kamer- of basiskotenwoning een energielabel E of F had, of dat het appartement of de gestapelde kamer- of basiskotenwoning een energielabel D, E of F had."},{"id":"e7","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-6633d980500b69e86fff6b70","versionId":"1550866","versionStart":"2026-10-10","quote":"Binnen een jaar na het beëindigen van de werkzaamheden beschikt de woonmaatschappij over een nieuw geldig EPC."},{"id":"e8","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-3d6b0d509f8696a2e42d3185","versionId":"1550866","versionStart":"2026-10-10","quote":"De premiebedragen, vermeld in paragraaf 1 en 2 kunnen onderling niet worden gecumuleerd. Ze mogen wel met andere energieprestatie-bevorderende voordelen en subsidies gecumuleerd worden, als ze samen de totale gefactureerde kostprijs van de werkzaamheden die betrekking hebben op de subsidiabele maatregelen, exclusief btw, niet overschrijden."},{"id":"e9","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-3d6b0d509f8696a2e42d3185","versionId":"1550866","versionStart":"2026-10-10","quote":"De woonmaatschappij komt alleen in aanmerking voor de premiebedragen, vermeld in paragraaf 1 en 2, als het resterend investeringsbedrag wordt gefinancierd met een marktconforme lening als vermeld in artikel 5.44, §2, en als het leningsbedrag voor de energieprestatie-bevorderende ingrepen minimaal het dubbele bedraagt van het totaal van die premiebedragen."},{"id":"e10","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-429e2602aec6ba7f0bd51c67","versionId":"1550864","versionStart":"2026-10-10","quote":"kunnen alleen binnen de beschikbare begrotingskredieten aangewend worden voor de energetische renovatie en herbouw van sociale huurwoningen en basiskoten in eigendom van woonmaatschappijen."},{"id":"e11","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-429e2602aec6ba7f0bd51c67","versionId":"1550864","versionStart":"2026-10-10","quote":"De sociale huurwoningen of de basiskotenwoningen hebben na de uitvoering van de werkzaamheden minstens een EPC met energielabel C of een EPC bouw met energielabel A. Het energielabel wordt aangetoond met een rechtsgeldig EPC binnen een jaar nadat de werkzaamheden zijn beëindigd."},{"id":"e12","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-429e2602aec6ba7f0bd51c67","versionId":"1550864","versionStart":"2026-10-10","quote":"Voor de premie, vermeld in artikel 5.51, §2, toont de woonmaatschappij voor een renovatie waarbij meer dan 25% van de buitenschil wordt gerenoveerd en de totale bruikbare vloeroppervlakte van de wooneenheden in kwestie meer dan 2000 m² bedraagt, aan dat de oververhittingsindicator, vermeld in artikel 9.1.12 van het Energiebesluit van 19 november 2010, de grens, vermeld in datzelfde artikel, niet overschrijdt."},{"id":"e13","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-50586b24aecd4a95a3122414","versionId":"1550868","versionStart":"2026-10-10","quote":"Om de premie te kunnen verkrijgen, mogen de werkzaamheden niet worden besteld vóór de betekening van de goedkeuring van het aanvraagdossier."},{"id":"e14","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-2f86b5523aa86580114ad792","versionId":"1550866","versionStart":"2026-10-10","quote":"De luchtdichtheid wordt gemeten volgens het kwaliteitskader luchtdichtheidsmetingen, in overeenstemming met bijlage 6 van het ministerieel besluit van 28 december 2018."},{"id":"e15","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-50586b24aecd4a95a3122414","versionId":"1550868","versionStart":"2026-10-10","quote":"De woonmaatschappij vraagt de premie, vermeld in artikel 5.51, aan vóór de bestelling van de werkzaamheden en na de opening van de bieding met het typeformulier dat de VMSW ter beschikking stelt."}],"actor":{"text":"The VMSW, granting premiums to a social housing company for renovations and works not requiring a permit.","evidenceIds":["e1"]},"action":{"text":"Grant per-m² premiums for envelope measures newly installed by a contractor, with the listed increases.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Each listed measure is newly installed by a contractor (aannemer), or for cavity walls filled by one; 5° (other external wall insulation systems) does not repeat the words 'door een aannemer nieuw geplaatst'. Window systems are measured to the clear opening (dagmaat).","evidenceIds":["e1"]},{"text":"Asbestos increase: the roof or attic-floor insulation (1°, 2°) or external wall insulation (4°, 5°) is preceded by removal of asbestos-containing roofing or underlay, or facade cladding, and the invoice dates for insulation and asbestos removal are at most twelve months apart.","evidenceIds":["e2","e3"]},{"text":"Window airtightness increase: a test showing v50 of at most 3 m³/hm² for the dwelling or at building level, measured under the quality framework for airtightness measurements of annex 6 to the ministerial decree of 28 December 2018 (that annex was not read).","evidenceIds":["e4","e14"]},{"text":"Label increases: a valid EPC issued from 1 January 2019 shows label E or F (single-family) or D, E or F (apartment) at the application, and the company holds a new valid EPC within one year after the works end.","evidenceIds":["e5","e6","e7"]},{"text":"Art. 5.51 § 4: the social housing company qualifies for the § 1 and § 2 premiums only if the remaining investment is financed with a market-conform loan under art. 5.44 § 2 and the loan amount for the energy-performance measures is at least twice the total of those premiums.","evidenceIds":["e9"]},{"text":"Art. 5.49: the premiums are paid only within the available budget credits for energy renovation and rebuilding of social rental dwellings and student-room units owned by social housing companies; after the works the dwelling has at least an EPC with label C (or an EPC-bouw with label A), shown by a valid EPC within one year after the works end (the label condition does not apply to the § 2, 23° and 27° premiums, which are outside this proposition).","evidenceIds":["e10","e11"]},{"text":"Art. 5.49, last paragraph: for a § 2 premium for a renovation of more than 25 % of the building envelope with a total usable floor area of the units concerned above 2,000 m², the company shows that the overheating indicator of art. 9.1.12 of the Energiebesluit does not exceed its limit. The other art. 5.49 conditions (demolition follow-up plan, flood safety, 70 % recycling of non-hazardous waste) are worded for rebuilding or large renovations and were not restated here.","evidenceIds":["e12"]},{"text":"Art. 5.53 § 1: the company applies before ordering the works and after the opening of the bids, and the works may not be ordered before the approval of the application file is notified.","evidenceIds":["e13","e15"]}],"exceptions":[{"text":"The label B/A increases do not apply to rebuilding, dismantling or deep energy renovation.","evidenceIds":["e6"]}],"timing":[{"text":"Invoice dates for insulation and asbestos removal at most twelve months apart.","evidenceIds":["e2","e3"]},{"text":"New valid EPC within one year after the end of the works for the label increases.","evidenceIds":["e7"]},{"text":"Application before the works are ordered; works not ordered before the approval is notified (art. 5.53 § 1).","evidenceIds":["e13","e15"]}],"quantities":[{"text":"EUR 21, 51, 16, 60, 115, 15, 20 and 200 per m²; +EUR 8 per m² after asbestos removal; +EUR 200 for window airtightness; label increases EUR 4,500/6,000 (single-family B/A) and EUR 3,000/4,500 (apartment B/A).","evidenceIds":["e1","e2","e3","e4","e5"]},{"text":"Art. 5.51 § 4: § 1 and § 2 premiums cannot be cumulated with each other; cumulation with other energy-performance benefits and subsidies is allowed up to the total invoiced cost of the subsidised measures excluding VAT, above which the premiums are reduced.","evidenceIds":["e8"]}],"limitations":["Besluit Vlaamse Codex Wonen van 2021 (Flemish Government decree of 11 September 2020, Belgian Official Gazette 8 December 2020, numac 2020016229, per the archived Codex metadata), Codex Vlaanderen consolidation archived with SHA-256 01d95548…; art. 5.51 § 2 is quoted in its version from 10 October 2026 (version ID 1550866). Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","The premium is granted by the VMSW to social housing companies (woonmaatschappijen) for social rental dwellings and student-room units (basiskoten) they own; it is not a premium for private customers. A contractor is concerned only as the party that carries out, invoices and documents the works. Flie never applies for this premium, computes its amount or tells anyone that works qualify.","Terms such as 'ingrijpende energetische renovatie', 'ontmanteling', 'herbouw' and 'basiskot' are defined elsewhere (art. 1.2 of this decree or the Energiebesluit of 19 November 2010) and were not verified for this proposition.","Technical minimum values the measures must meet are in art. 5.52 (separate proposition); the installation premiums of § 2, 9°-27° are in a separate proposition.","Relevance for Flie: the asbestos increase depends on the dates of two invoices (possibly from different contractors) being at most twelve months apart; Flie could show the invoice dates the company itself issued, but must not judge eligibility.","Art. 5.53 § 4 (separate proposition) bars a new premium for the same dwelling for five years after a premium under 1°-8°.","The label B/A increases of the second paragraph apply to all premiums of § 2, first paragraph (1° to 27°), not only to the envelope measures of this proposition.","LR5 improvement 2026-12-15: two blind Opus reviews (run-lr5-opus-w6-fefa-a and -b) found the general eligibility conditions missing. Verified in the archived version from 10 October 2026: added art. 5.51 § 4 (no cumulation of § 1 and § 2, cap at the invoiced cost excluding VAT, market-conform loan of at least twice the premiums), art. 5.49 (budget limit, EPC label C after the works, overheating check for large renovations), art. 5.53 § 1 (application before ordering) and the airtightness measurement method; corrected the decree date to 11 September 2020. The label B/A increases stay in this record, as the existing limitation explains, rather than being split. Art. 5.53 § 3 (documents within 12 months of provisional acceptance) and art. 5.54 were not restated.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-10-10","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15"],"note":"Start of the archived Codex Vlaanderen version of Arts. 5.49, 5.51 and 5.53. An earlier version may have applied before this date. Read in the Codex open data on 24 December 2026, not archived and so unverified: Art. 20 of the amending decree of 4 September 2026 keeps the earlier versions of these articles for premiums that the housing company applied for before Arts. 5 and 7 to 9 of that decree entered into force (10 October 2026)."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-2e5e6485-b5a7-4df9-b55b-1865f640cce7

- inputSha256: `72c287557bcac7b04deb06a0ceb0d6b4def7bb5e429bd67fcd5bd1f2f513324f`
- dependencyDigests: `{}`
- passages: flemish-materials-decree-2011/p-0a10013468a3d2270fcb8979 (context), flemish-materials-decree-2011/p-53edace37665231e73ef188a (cited), flemish-materials-decree-2011/p-f2742eb930416eb13e0b2686 (context), flemish-materials-decree-2011/p-5c2da223b17177e19e138b40 (context), flemish-materials-decree-2011/p-ad1f9981b8ee2565b67030a9 (cited), flemish-materials-decree-2011/p-38fbca2c18b9de426f196c14 (cited), flemish-materials-decree-2011/p-32df2c1b2328b7b230b4999b (context), flemish-materials-decree-2011/p-3a06740228cef90a730b76c8 (context), flemish-materials-decree-2011/p-20488a47ae988cacdc628ca9 (cited), flemish-materials-decree-2011/p-6f5bf045fae89160643411c2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2e5e6485-b5a7-4df9-b55b-1865f640cce7","kind":"prohibition","title":"Materials Decree art. 33/1 § 2 (version from 20 July 2024): enclosing or covering asbestos-containing materials is allowed only as a risk-control or safe-management measure and only if it does not increase the risk of later removal, does not make removal technically harder and does not increase the volume of asbestos waste (except a thin layer applied to stop fibre release); enclosing or covering asbestos-containing roof and facade cladding with other materials is prohibited","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e1","sourceId":"flemish-materials-decree-2011","passageId":"p-53edace37665231e73ef188a","versionId":"1510788","versionStart":"2024-07-20","quote":"§ 2. Het insluiten of bedekken van asbesthoudende materialen is alleen toegestaan als risicobeheersmaatregel of maatregel voor een veilig beheer. Het insluiten of bedekken is enkel toegelaten indien:"},{"id":"e2","sourceId":"flemish-materials-decree-2011","passageId":"p-53edace37665231e73ef188a","versionId":"1510788","versionStart":"2024-07-20","quote":"1° dit het risico bij de verwijdering van het asbesthoudende materiaal niet vergroot;"},{"id":"e3","sourceId":"flemish-materials-decree-2011","passageId":"p-53edace37665231e73ef188a","versionId":"1510788","versionStart":"2024-07-20","quote":"2° dit de verwijdering technisch niet bemoeilijkt;"},{"id":"e4","sourceId":"flemish-materials-decree-2011","passageId":"p-53edace37665231e73ef188a","versionId":"1510788","versionStart":"2024-07-20","quote":"3° het volume asbesthoudende afval bij verwijdering niet vergroot wordt, met uitzondering van een dunne laag aangebracht om het vrijkomen van asbestvezels uit het asbesthoudende materiaal te verhinderen."},{"id":"e5","sourceId":"flemish-materials-decree-2011","passageId":"p-53edace37665231e73ef188a","versionId":"1510788","versionStart":"2024-07-20","quote":"In afwijking van het eerste lid is het verboden asbesthoudende dak- en gevelbekleding in te sluiten of te bedekken met andere materialen."},{"id":"e6","sourceId":"flemish-materials-decree-2011","passageId":"p-ad1f9981b8ee2565b67030a9","versionId":"1548713","versionStart":"2026-08-20","quote":"b) asbestverdachte materialen tenzij de afwezigheid van asbest met zekerheid kan worden aangetoond op basis van een geldige monstername en analyse;"},{"id":"e7","sourceId":"flemish-materials-decree-2011","passageId":"p-38fbca2c18b9de426f196c14","versionId":"1548713","versionStart":"2026-08-20","quote":"5° /2 asbestverdachte materialen: materialen die op basis van voorkennis en een beoordeling met het blote oog mogelijk asbest bevatten;"},{"id":"e8","sourceId":"flemish-materials-decree-2011","passageId":"p-20488a47ae988cacdc628ca9","versionId":"1548713","versionStart":"2026-08-20","quote":"8° /1 risicobeheersmaatregel: een tijdelijke maatregel die erop gericht is om voor een asbesthoudend materiaal een laag risico te verkrijgen in afwachting van het wegnemen van het asbesthoudende materiaal;"},{"id":"e9","sourceId":"flemish-materials-decree-2011","passageId":"p-20488a47ae988cacdc628ca9","versionId":"1548713","versionStart":"2026-08-20","quote":"10° /1 veilig beheer: voor laag risico asbesthoudende materialen maatregelen nemen zodat ze deze status behouden"},{"id":"e10","sourceId":"flemish-materials-decree-2011","passageId":"p-ad1f9981b8ee2565b67030a9","versionId":"1548713","versionStart":"2026-08-20","quote":"a) materialen die op basis van voorkennis en een beoordeling met het blote oog of op basis van een geldige monstername en analyse asbest bevatten;"}],"actor":{"text":"Anyone who encloses or covers asbestos-containing materials (no actor is named).","evidenceIds":["e1"]},"action":{"text":"Encloses or covers asbestos-containing materials only as a risk-control or safe-management measure meeting all three conditions, and never encloses or covers asbestos-containing roof or facade cladding with other materials.","evidenceIds":["e1","e5"]},"conditions":[{"text":"The enclosure or cover does not increase the risk at removal.","evidenceIds":["e2"]},{"text":"It does not make removal technically harder.","evidenceIds":["e3"]},{"text":"It does not increase the volume of asbestos waste at removal, except a thin layer applied to prevent fibre release.","evidenceIds":["e4"]},{"text":"\"Asbestos-containing materials\" (art. 3 § 1, 5°/1, version from 20 August 2026, applying to the whole decree) covers materials that contain asbestos on prior knowledge and visual assessment or on valid sampling and analysis, and also suspected asbestos materials (materials that may contain asbestos on prior knowledge and visual assessment, 5°/2) unless valid sampling and analysis show with certainty that there is no asbestos. The three conditions and the ban on enclosing or covering roof and facade cladding therefore also apply to suspected materials that have not been cleared by sampling and analysis.","evidenceIds":["e10","e6","e7"]},{"text":"A risk-control measure (art. 3 § 2, 8°/1) is a temporary measure aimed at obtaining a low risk for an asbestos-containing material pending its removal; safe management (art. 3 § 2, 10°/1) means, for low-risk asbestos-containing materials, taking measures so that they keep that status. Enclosing or covering is therefore allowed only as such a temporary or status-keeping measure, not as a permanent alternative to removal.","evidenceIds":["e8","e9"]}],"exceptions":[{"text":"Asbestos-containing roof and facade cladding may not be enclosed or covered with other materials at all.","evidenceIds":["e5"]}],"limitations":["Archived Codex Vlaanderen open-data consolidation of the Materials Decree of 23 December 2011 (SHA-256 5775fd24…); art. 33/1 § 2 is shown in its version from 20 July 2024. Each quoted article appears in one version with no end date in the archive; whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Enclosed or covered materials remain relevant later: the owner must report them to the inventory expert (art. 33/10 § 3) and easily accessible enclosed materials count in the asbestos-safe state (art. 3 § 2, 1°/1, a), 5)). These links were read but are not part of this claim.","LR5 improvement 2026-12-15: after two blind Opus initial reviews (run-lr5-opus-w5-9ce7-a and -b, package lp-9ce79074794b7f90bf5e5716), added the definition of asbestos-containing materials including uncleared suspected materials (art. 3 § 1, 5°/1 and 5°/2, e10, e6, e7) and the definitions of risk-control measure and safe management (art. 3 § 2, 8°/1 and 10°/1, e8, e9); art. 3 § 2 applies to section 6 of chapter 3 (asbestos-containing materials), which holds art. 33/1. Art. 3 is shown in its version from 20 August 2026 with no end date; whether the suspected-material wording already applied before that date was not checked. Quotations checked against the archived text.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-08-20","evidenceIds":["e6","e7","e8","e9","e10"],"note":"Start of the archived Codex Vlaanderen version of Art. 3, which holds the quoted definitions. The duty and the prohibition in Art. 33/1, § 2 are archived in their version from 20 July 2024. Whether the definitions had the same wording before 20 August 2026 was not established."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex versions show no end date. Read in the Codex open data on 24 December 2026, not archived and so unverified: the decree of 13 November 2026 (Belgian Official Gazette 14 December 2026) amends Art. 3 from 24 December 2026. In 5°/2, \"beoordeling met het blote oog\" becomes \"auditief en/of visueel onderzoek\", and the definition of safe management (§ 2, 10°/1) also changes. The definitions quoted here may therefore be out of date from that day. The rule in Art. 33/1, § 2 still shows no end date."},"verifiedOn":"2026-12-24"}}
```

## lk-4483fae1-ff83-45e7-ac26-cd2f30a5bf56

- inputSha256: `617bd27d7551c257aca76257ac84655ae20ce2438ae86d1e4577472c93455189`
- dependencyDigests: `{}`
- passages: flemish-heritage-decree-2013/p-c346ea6f00868d0223edb87c (context), flemish-heritage-decree-2013/p-807c5b5f940d34543805490c (cited), flemish-heritage-decree-2013/p-78768a8689465dd99a200a69 (context), flemish-heritage-decree-2013/p-7eebeb96d04eb5f7a421d170 (context), flemish-heritage-decree-2013/p-7eabe0505115ef06a717755c (cited), flemish-heritage-decree-2013/p-4abf168ae89e753d7fb1aae8 (context), flemish-heritage-decree-2013/p-900af9c7c772191bdd534479 (cited), flemish-heritage-decree-2013/p-812599f2715b2c889604167c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4483fae1-ff83-45e7-ac26-cd2f30a5bf56","kind":"exception","title":"Immovable Heritage Decree art. 5.4.4, first paragraph, second sentence (version from 1 April 2019): the works described in an archaeology note acknowledged under art. 5.4.9, and in a note acknowledged under art. 5.4.17, are deemed to be permitted","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-decree-2013","passageId":"p-807c5b5f940d34543805490c","versionId":"1349469","versionStart":"2019-04-01","versionEnd":"2999-12-31","quote":"De werken in de archeologienota waarvan akte is genomen overeenkomstig artikel 5.4.9 en in de nota waarvan akte is genomen overeenkomstig artikel 5.4.17 worden geacht te zijn vergund."},{"id":"e2","sourceId":"flemish-heritage-decree-2013","passageId":"p-7eabe0505115ef06a717755c","versionId":"1455668","versionStart":"2023-01-01","quote":"Als de termijn van vijftien dagen wordt overschreden, wordt het agentschap of in voorkomend geval de erkende onroerenderfgoedgemeente geacht akte te hebben genomen van de archeologienota."},{"id":"e3","sourceId":"flemish-heritage-decree-2013","passageId":"p-900af9c7c772191bdd534479","versionId":"1455670","versionStart":"2023-01-01","quote":"Als de termijn van vijftien dagen wordt overschreden, wordt het agentschap of in voorkomend geval de erkende onroerenderfgoedgemeente geacht akte te hebben genomen van de archeologienota."}],"actor":{"text":"Whoever carries out the works described in an acknowledged archaeology note (art. 5.4.9) or in an acknowledged note (art. 5.4.17); the sentence names no actor.","evidenceIds":["e1"]},"action":{"text":"Those works are deemed to be permitted ('worden geacht te zijn vergund').","evidenceIds":["e1"]},"conditions":[{"text":"The archaeology note was acknowledged under art. 5.4.9, or the note under art. 5.4.17; the deeming covers only the works described in that acknowledged note.","evidenceIds":["e1"]},{"text":"An acknowledgement that is deemed taken because the agency or the recognised immovable-heritage municipality exceeded the fifteen-day term (art. 5.4.9, second paragraph; art. 5.4.17, second paragraph, both in the version from 1 January 2023) counts as an acknowledgement under those articles. Art. 5.4.17 uses the word 'archeologienota' in this sentence although the article otherwise concerns the 'nota'.","evidenceIds":["e2","e3"]}],"limitations":["Version dates are publisher metadata, not verified legal applicability: the Codex Vlaanderen version dates of each quoted passage were added by legal-review.py fill; whether the quoted version is the one in force on a given date, and any later amendment, was not verified.","Version read: art. 5.4.4 in the Codex version from 1 April 2019 (version 1349469, publisher end 2999-12-31). The future version with publisher start 3000-01-01 (p-512517ad10fca0575061b2f2) has the same sentence word for word; its commencement is unknown.","Scope not settled by the text: the sentence does not say whether 'de werken' means only the archaeological measures (excavation) described in the note or also the planned construction works that an archaeology note maps under art. 5.4.8, 1°; nor for which permit they are deemed permitted. Art. 5.4.9 (version from 1 January 2023) separately provides that the acknowledgement counts as authorisation for the archaeological excavation described in the note insofar as the permitted works match the works described in it. This record does not decide that question.","Negative scenario: works that are not described in the acknowledged note, or a note for which the agency or the recognised immovable-heritage municipality expressly took no acknowledgement within the fifteen-day term (a refusal under the first paragraph of art. 5.4.9 or 5.4.17), are not covered by this sentence. A note that was not answered within the term is deemed acknowledged and is covered.","Relevance (inference): an earth-moving or demolition company that carries out the excavation works described in a client's acknowledged archaeology note may rely on this deeming as far as it reaches; it does not replace the environmental permit for the construction works themselves (art. 5.4.1).","Exceptions checked in arts. 5.4.4, 5.4.9, 5.4.13 and 5.4.17 of the Decree: none found that restrict this sentence; the conditions the agency may attach to an acknowledgement (arts. 5.4.9 and 5.4.17) were not researched here.","LR5 improvement 2026-12-11: added the deemed acknowledgement after the fifteen-day term (arts. 5.4.9 and 5.4.17, second paragraph, e2 and e3) as a condition and narrowed the negative scenario to an express refusal of acknowledgement. Both paragraphs also let the acknowledgement impose conditions; their content was not researched.","No executable rule, eligibility determination or government submission. Research proposition, not reviewed; not legal advice. Empty arrays do not establish the absence of further conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e2","e3"],"note":"Start of the archived Codex Vlaanderen version of Art. 5.4.9, Art. 5.4.17, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version of Art. 5.4.4 of the Immovable Heritage Decree carries the end date 2999-12-31. That is a placeholder: the publisher marks the end as a date still to be set by the Flemish Government. A successor version is archived with the placeholder start 3000-01-01 and has not commenced. The other quoted articles show no end date. Later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-507c593a-bcc8-4ceb-a9f0-cf53aa254fe8

- inputSha256: `44aca3ab8e96f06e5a685646ffc5b29a3ba24e9ec17ee0a1bcb137065fc9e6bd`
- dependencyDigests: `{}`
- passages: flemish-materials-decree-2011/p-d8e8a95dbbba338147d70b70 (context), flemish-materials-decree-2011/p-03d61f300d5f95510b8f16e5 (cited), flemish-materials-decree-2011/p-d8bfaa42af3d6895e8bd790d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-507c593a-bcc8-4ceb-a9f0-cf53aa254fe8","kind":"obligation","title":"Materials Decree art. 33/10 § 3, second paragraph (version from 20 July 2024): when an asbestos inventory is drawn up, an owner who knows or should know of enclosed or covered asbestos-containing materials reports them to the asbestos inventory expert, and gives the expert a declaration on honour that it does not know and should not know of enclosed or covered asbestos-containing materials that were not reported","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e1","sourceId":"flemish-materials-decree-2011","passageId":"p-03d61f300d5f95510b8f16e5","versionId":"1510790","versionStart":"2024-07-20","quote":"Als de eigenaar op de hoogte is of behoort te zijn over de aanwezigheid van ingesloten of bedekte asbesthoudende materialen, meldt de eigenaar dat aan de asbestdeskundige inventarisatie bij de opmaak van de asbestinventaris. De eigenaar bezorgt de asbestdeskundige inventarisatie een verklaring op eer niet op de hoogte te zijn of behoort te zijn van ingesloten of bedekte asbesthoudende materialen die niet gemeld werden."},{"id":"e2","sourceId":"flemish-materials-decree-2011","passageId":"p-03d61f300d5f95510b8f16e5","versionId":"1510790","versionStart":"2024-07-20","quote":"§ 3. Een asbestinventaris wordt opgemaakt door een asbestdeskundige inventarisatie als vermeld in artikel 33/16, conform een inspectieprotocol asbestinventarisatie."}],"actor":{"text":"The owner of the construction for which an asbestos inventory is drawn up.","evidenceIds":["e1"]},"action":{"text":"Reports enclosed or covered asbestos-containing materials it knows or should know of to the asbestos inventory expert, and gives the expert a declaration on honour that it does not know and should not know of unreported enclosed or covered asbestos-containing materials.","evidenceIds":["e1"]},"conditions":[{"text":"The duty arises when the asbestos inventory is drawn up by the asbestos inventory expert.","evidenceIds":["e1","e2"]}],"timing":[{"text":"At the drawing-up of the asbestos inventory.","evidenceIds":["e1"]}],"limitations":["Split in LR5 from lk-a2a114e3-a0bc-4a78-bc64-ae9740ef35fc; passage: p-03d61f300d5f95510b8f16e5.","Archived Codex Vlaanderen open-data consolidation of the Materials Decree of 23 December 2011 (SHA-256 5775fd24…); art. 33/10 § 3 is shown in its version from 20 July 2024 with no end date; whether it is still in force on 15 December 2026, and any later amendment, was not verified.","The inspection protocol may set how information on enclosed or covered materials is given to the expert (art. 33/10 § 3, third paragraph); not read. Enclosed or covered materials are those of art. 33/1 § 2; \"asbestos-containing\" includes uncleared suspected materials (art. 3 § 1, 5°/1), not stated here. A construction company is concerned as owner of its own buildings; as contractor it may know of enclosures it made for a client, but the duty rests on the owner.","LR5 improvement 2026-12-15: split from the compound record lk-a2a114e3-a0bc-4a78-bc64-ae9740ef35fc, which two blind Opus initial reviews (run-lr5-opus-w5-9ce7-a and -b, package lp-9ce79074794b7f90bf5e5716) found bundled duties of two actors (the inventory expert and the owner) with different triggers; this record states the owner's duty to report enclosed or covered asbestos materials and to give a declaration on honour. Quotations checked against the archived texts. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-a2a114e3-a0bc-4a78-bc64-ae9740ef35fc","evidenceIds":["e1"],"note":"Atomic successor: owner's report of enclosed or covered asbestos materials and declaration on honour (art. 33/10 § 3, second paragraph)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-07-20","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen version of Art. 33/10, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"UNKNOWN","note":"Not verified in the archive: the live Codex Vlaanderen shows that art. 18 of the decree of 13 November 2026 (Belgian Official Gazette 14 December 2026, in force 24 December 2026) changes the quoted paragraph from 24 December 2026: the owner then reports all asbestos-containing materials it knows or should know of, not only enclosed or covered ones, also for an adapted asbestos inventory, and gives the expert the available information and documents the expert asks for. That decree is not archived, so no end date is recorded; the rule as worded here should not be used for inventories from 24 December 2026."},"verifiedOn":"2026-12-24"}}
```

## lk-783f2b62-4941-4511-ad1e-85980b5cb46f

- inputSha256: `90770fc167f291a9cd5bec80f913aac5d4accfa6571d65b53b38ace989534c11`
- dependencyDigests: `{}`
- passages: flemish-materials-decree-2011/p-6750b5c8f3566f8848f36b59 (context), flemish-materials-decree-2011/p-0a10013468a3d2270fcb8979 (cited), flemish-materials-decree-2011/p-53edace37665231e73ef188a (context), flemish-materials-decree-2011/p-5c2da223b17177e19e138b40 (context), flemish-materials-decree-2011/p-ad1f9981b8ee2565b67030a9 (cited), flemish-materials-decree-2011/p-38fbca2c18b9de426f196c14 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-783f2b62-4941-4511-ad1e-85980b5cb46f","kind":"prohibition","title":"Materials Decree art. 33/1 § 1 (version from 20 July 2024): it is prohibited to attach constructions such as solar panels, overlay roofs (overzetdaken) and advertising panels to or over asbestos-containing roof and facade cladding, or to or over non-asbestos cladding where underlying asbestos-containing materials are damaged in doing so","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e1","sourceId":"flemish-materials-decree-2011","passageId":"p-0a10013468a3d2270fcb8979","versionId":"1510788","versionStart":"2024-07-20","quote":"§ 1. Het is verboden constructies zoals zonnepanelen, overzetdaken en reclamepanelen te bevestigen aan of over:"},{"id":"e2","sourceId":"flemish-materials-decree-2011","passageId":"p-0a10013468a3d2270fcb8979","versionId":"1510788","versionStart":"2024-07-20","quote":"1° asbesthoudende dak- en gevelbekleding;"},{"id":"e3","sourceId":"flemish-materials-decree-2011","passageId":"p-0a10013468a3d2270fcb8979","versionId":"1510788","versionStart":"2024-07-20","quote":"2° niet-asbesthoudende dak- en gevelbekleding als daarbij onderliggende asbesthoudende materialen beschadigd worden."},{"id":"e4","sourceId":"flemish-materials-decree-2011","passageId":"p-ad1f9981b8ee2565b67030a9","versionId":"1548713","versionStart":"2026-08-20","quote":"b) asbestverdachte materialen tenzij de afwezigheid van asbest met zekerheid kan worden aangetoond op basis van een geldige monstername en analyse;"}],"actor":{"text":"Anyone who attaches constructions to a roof or facade (the prohibition names no actor; it is read here as addressing whoever places them, such as a solar or roofing installer).","evidenceIds":["e1"]},"action":{"text":"Does not attach solar panels, overlay roofs, advertising panels or similar constructions to or over asbestos-containing roof or facade cladding.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Also prohibited on non-asbestos cladding when underlying asbestos-containing materials are damaged by the attachment.","evidenceIds":["e3"]},{"text":"Suspected asbestos materials count as asbestos-containing unless valid sampling and analysis show its absence with certainty (art. 3 § 1, 5°/1, b).","evidenceIds":["e4"]}],"limitations":["Archived Codex Vlaanderen open-data consolidation of the Materials Decree of 23 December 2011 (SHA-256 5775fd24…); art. 33/1 § 1 is shown in its version from 20 July 2024 and art. 3 § 1 in its version from 20 August 2026. Each quoted article appears in one version with no end date in the archive; whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Who bears the duty and the sanction was not read (enforcement under the DABM, art. 68). Flie could at most show a warning on a roof or solar work order where the company recorded asbestos or suspected asbestos; it must not decide that a roof is asbestos-free.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-08-20","evidenceIds":["e4","e1"],"note":"Start of the archived Codex Vlaanderen version of art. 3, which holds the quoted definition (e4). The prohibition itself in art. 33/1 § 1 stands in the quoted version from 20 July 2024 (e1); whether the definition read the same before 20 August 2026 was not established."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date. Not verified in the archive: the live Codex Vlaanderen shows that art. 4 of the decree of 13 November 2026 (Belgian Official Gazette 14 December 2026, in force 24 December 2026) gives art. 3 a new version; it does not amend art. 33/1 or the quoted item 5°/1, b), but in the definition of suspected materials (5°/2, not quoted here) it replaces the assessment with the naked eye by an auditory and/or visual examination."},"verifiedOn":"2026-12-24"}}
```

## lk-9a4da931-4426-4ac5-87c2-a235d6236a83

- inputSha256: `c7495178a1b881c7c9b086277deb9606dfd3ee2513321c885f0bdfd8eb375fcc`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-eec6b26d15613f505dd4f0a5 (cited), flemish-vlarel-2010/p-1921b3b3cb2c3beb7a945231 (cited), flemish-vlarel-2010/p-62024b489daedb4a09c78691 (cited), flemish-vlarel-2010/p-b814c505a155fb26bf559d29 (cited), flemish-vlarel-2010/p-bc89f6459e3f72dfe019f4ab (context), flemish-vlarel-2010/p-51b97d46d0a78c39a0e3e32e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9a4da931-4426-4ac5-87c2-a235d6236a83","kind":"reference","title":"VLAREL annex 1, training programmes for liquid-fuel and gaseous-fuel technicians (wording from 1 July 2024): the technical training must cover the presence of asbestos-containing material in and around boilers and heating pipes, including what asbestos is, its health risks, how to recognise it, what to do when it is found, the need for working on and removing it, personal protective equipment and useful websites","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-1921b3b3cb2c3beb7a945231","versionStart":"2024-07-01","quote":"25° de aanwezigheid van asbesthoudend materiaal in en rond stookketels en rond verwarmingsbuizen : wat is asbest, de gezondheidsrisico's van asbest, het voorkomen in en rond stookketels en rond verwarmingsbuizen, hoe herkennen, wat te doen bij aantreffen, de noodzaak van bewerken en afbraak van asbesthoudend materiaal in en rond stookketels en rond verwarmingsbuizen, persoonlijke beschermingsmiddelen en nuttige websites met betrekking tot asbest."},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-b814c505a155fb26bf559d29","versionStart":"2024-07-01","quote":"c) de aanwezigheid van asbesthoudend materiaal in en rond stookketels en rond verwarmingsbuizen : wat is asbest, de gezondheidsrisico's van asbest"},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-eec6b26d15613f505dd4f0a5","versionStart":"2024-07-01","quote":"De technische opleiding vloeibare brandstof omvat 24 uur theorie en 44 uur praktijk"},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-62024b489daedb4a09c78691","versionStart":"2024-07-01","quote":"De technische opleiding gasvormige brandstof, module GI, omvat 96 uur"},{"id":"e6","sourceId":"flemish-vlarel-2010","passageId":"p-eec6b26d15613f505dd4f0a5","versionStart":"2024-07-01","quote":"Art. (vanaf 2024-07-01)\nDe technische opleiding vloeibare brandstof omvat 24 uur theorie en 44 uur praktijk"},{"id":"e7","sourceId":"flemish-vlarel-2010","passageId":"p-62024b489daedb4a09c78691","versionStart":"2024-07-01","quote":"Art. (vanaf 2024-07-01)\nDe technische opleiding gasvormige brandstof, module GI, omvat 96 uur"}],"actor":{"text":"Training centres recognised for liquid-fuel and gaseous-fuel technicians, and through them the technicians trained there.","evidenceIds":["e3","e4"]},"action":{"text":"Include in the technical training the presence of asbestos-containing material in and around boilers and heating pipes: what it is, health risks, occurrence, recognition, what to do on finding it, the need for working on and removing it, personal protective equipment and useful websites.","evidenceIds":["e1","e2"]},"limitations":["VLAREL has no recognition category for asbestos removal or asbestos inventories as far as the saved copy shows: a full-text search of the archived VLAREL for 'asbest' gives hits only in the two training programmes quoted here and in laboratory packages L.15, MA.7, A.7 and B.4 of annex 3 (part B), and none in art. 6 in its versions to 10 December 2026, from 11 December 2026 and from 1 January 2027. This absence cannot be quoted and is not a claim of this proposition; asbestos removal and inventories are regulated elsewhere (federal worker-protection law and the Flemish materials decree), not checked here.","Training content is not a duty of the technician at work; it shows only what a recognised heating technician was taught.","Archived Codex Vlaanderen consolidation of VLAREL (decree of the Flemish Government of 19 November 2010, source flemish-vlarel-2010, SHA-256 a93b4ad3…), plain text without version IDs; the article heading in the passage gives the start (and, where shown, end) date of the cited wording. Later amendments and the authentic text in the Belgian Official Gazette were not checked.","The annex 1 passages quoted (wording from 1 July 2024) have no later version in the saved Codex copy (checked 10 December 2026).","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, worker or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-07-01","evidenceIds":["e6","e7"],"note":"Start of the version printed in the Codex Vlaanderen text: the date in the version headings directly above the two quoted training programmes of annex 1. The passage index labels these passages \"Art. 58/2\" only because the annex text follows that article. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ada25ef4-a08f-494c-80dc-be2e32dcc419

- inputSha256: `9dedacabd512ec6697d995948b879ce1fdf24136ba0446536d5f84a678685a52`
- dependencyDigests: `{}`
- passages: flemish-materials-decree-2011/p-fdb7bda90f0afd18a1d9ff4b (context), flemish-materials-decree-2011/p-6045dc1b167827d842be17bc (cited), flemish-materials-decree-2011/p-37b0d7ae9d0766fd91440178 (context), flemish-materials-decree-2011/p-5c2da223b17177e19e138b40 (context), flemish-materials-decree-2011/p-ad1f9981b8ee2565b67030a9 (cited), flemish-materials-decree-2011/p-38fbca2c18b9de426f196c14 (cited), flemish-materials-decree-2011/p-32df2c1b2328b7b230b4999b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ada25ef4-a08f-494c-80dc-be2e32dcc419","kind":"obligation","title":"Materials Decree art. 12 § 4 (version from 18 July 2022) with art. 3 § 1, 5°/1 and 5°/2 (version from 20 August 2026): whoever manages asbestos-containing materials must take all reasonably possible measures to prevent or limit danger to health or the environment, in particular to water, air and soil; asbestos-containing materials include materials that contain asbestos on prior knowledge, visual assessment or valid sampling and analysis, and materials suspected of asbestos on prior knowledge and visual assessment unless valid sampling and analysis show with certainty that there is none","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e1","sourceId":"flemish-materials-decree-2011","passageId":"p-6045dc1b167827d842be17bc","versionId":"1451116","versionStart":"2022-07-18","quote":"§ 4. De natuurlijke persoon of rechtspersoon die asbesthoudende materialen beheert, is verplicht alle maatregelen te nemen die redelijkerwijs kunnen worden genomen om het gevaar voor de gezondheid van de mens of voor het milieu, meer bepaald het risico voor water, lucht en bodem te voorkomen of zoveel mogelijk te beperken."},{"id":"e2","sourceId":"flemish-materials-decree-2011","passageId":"p-ad1f9981b8ee2565b67030a9","versionId":"1548713","versionStart":"2026-08-20","quote":"a) materialen die op basis van voorkennis en een beoordeling met het blote oog of op basis van een geldige monstername en analyse asbest bevatten;"},{"id":"e3","sourceId":"flemish-materials-decree-2011","passageId":"p-ad1f9981b8ee2565b67030a9","versionId":"1548713","versionStart":"2026-08-20","quote":"b) asbestverdachte materialen tenzij de afwezigheid van asbest met zekerheid kan worden aangetoond op basis van een geldige monstername en analyse;"},{"id":"e4","sourceId":"flemish-materials-decree-2011","passageId":"p-38fbca2c18b9de426f196c14","versionId":"1548713","versionStart":"2026-08-20","quote":"5° /2 asbestverdachte materialen: materialen die op basis van voorkennis en een beoordeling met het blote oog mogelijk asbest bevatten;"},{"id":"e5","sourceId":"flemish-materials-decree-2011","passageId":"p-6045dc1b167827d842be17bc","versionId":"1451116","versionStart":"2022-07-18","quote":"De Vlaamse Regering kan de maatregelen, vermeld in het eerste lid, nader omschrijven."}],"actor":{"text":"Any natural or legal person who manages asbestos-containing materials.","evidenceIds":["e1"]},"action":{"text":"Takes all reasonably possible measures to prevent or limit the danger to people and the environment, in particular the risk for water, air and soil.","evidenceIds":["e1"]},"conditions":[{"text":"Materials count as asbestos-containing when prior knowledge with visual assessment, or valid sampling and analysis, shows asbestos.","evidenceIds":["e2"]},{"text":"Materials suspected of asbestos on prior knowledge and visual assessment also count, unless valid sampling and analysis show its absence with certainty.","evidenceIds":["e3","e4"]},{"text":"The Flemish Government may specify the measures.","evidenceIds":["e5"]}],"limitations":["Archived Codex Vlaanderen open-data consolidation of the Materials Decree of 23 December 2011 (SHA-256 5775fd24…); art. 12 § 4 is shown in its version from 18 July 2022 and art. 3 § 1 in its version from 20 August 2026. Each quoted article appears in one version with no end date in the archive; whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Worker protection during asbestos work falls under the federal Codex on well-being at work (book VI, title 3), not this decree; see the existing propositions on that Codex. The implementing measures in VLAREMA were not read.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-08-20","evidenceIds":["e2","e3","e4","e1"],"note":"Start of the archived Codex Vlaanderen version of art. 3, which holds the quoted definitions (e2, e3, e4). The duty itself in art. 12 § 4 stands in the quoted version from 18 July 2022 (e1); whether the definitions read the same before 20 August 2026 was not established."},"applicationUntil":{"status":"UNKNOWN","note":"Not verified in the archive: the live Codex Vlaanderen shows that art. 4 of the decree of 13 November 2026 (Belgian Official Gazette 14 December 2026, in force 24 December 2026) changes the quoted definition of suspected materials (art. 3 § 1, 5°/2) from 24 December 2026: an auditory and/or visual examination replaces the assessment with the naked eye. The duty in art. 12 § 4 is not amended and continues. That decree is not archived, so no end date is recorded for the definition as worded here."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### fire-safety-royal-decree-1994 p-fa76fb3c5407806ed6242a6d (context by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000c, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000d)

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

### fire-safety-royal-decree-1994 p-27d6753db17f3229c5b9ca96 (cited by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000c, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000d)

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

### fire-safety-royal-decree-1994 p-d49c680e04eff7146a085b71 (cited by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000c, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000d)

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

### fire-safety-royal-decree-1994 p-926f7104e483401b3cace260 (context by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000c, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000d)

```text
Tekst
```

### fire-safety-royal-decree-1994 p-cf0feb19503e93013f112731 (cited by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000c, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000d)

```text
Artikel 1. <KB 2003-04-04/58, art. 1, 005; Inwerkingtreding : 04-04-2003> De technische specificaties die opgenomen zijn in de bijlagen van dit besluit zijn van toepassing op :
- de op te richten gebouwen;
- de uitbreidingen aan bestaande gebouwen maar beperkt tot het gedeelte van de uitbreiding.
De basisnormen zijn niet van toepassing op bestaande gebouwen.
Als " bestaande gebouwen " worden beschouwd :
- de hoge en middelhoge gebouwen waarvoor de bouwaanvraag werd ingediend vóór 26 mei 1995;
- de lage gebouwen waarvoor de bouwaanvraag werd ingediend vóór 1 januari 1998.
```

### fire-safety-royal-decree-1994 p-82402def7f88840bbc03af64 (cited by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000c, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000d)

```text
Art. 2.Deze technische specificaties zijn van toepassing op alle [1 ...]1 gebouwen zoals gedefinieerd in de bijlagen bij dit besluit ongeacht hun bestemming.
[1 Ongeacht of een technische specificatie een versoepeling of een verzwaring van de eis inzake brandveiligheid inhoudt, geldt dat een gebouw wordt verondersteld eveneens aan bepaalde technische specificaties te voldoen indien dit gebouw aan de overeenstemmende technische specificaties voldoet die van toepassing zijn op een willekeurig gebouw van dezelfde categorie waarvoor de aanvraag voor de bouw later werd ingediend.]1
----------
(1)<KB 2016-12-07/20, art. 2, 009; Inwerkingtreding : 01-04-2017>
```

### fire-safety-royal-decree-1994 p-611a2d01d1699e8ef3873114 (context by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000c, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000d)

```text
Art. 3.De test- en klasseringsmethoden bedoeld in de bijlagen bij dit besluit zijn van toepassing zolang zij niet zijn vervangen door technische specificaties geconcretiseerd ter uitvoering [1 van de Verordening (EU) nr. 305/2011, van het Europees parlement en de Raad van 9 maart 2011 tot vaststelling van geharmoniseerde voorwaarden voor het verhandelen van bouwproducten en tot intrekking van Richtlijn 89/106/EEG van de Raad]1.
Wanneer, gedurende diezelfde periode, met de nodige dokumenten wordt bewezen dat een produkt voldoet aan de eisen van onderhavig besluit, overeenkomstig met gelijkwaardige test- en klasseringsmethodes in een andere Lid-Staat van de E.E.G., wordt dit produkt geacht te voldoen aan de technische specificaties vastgesteld in dit besluit.
----------
(1)<KB 2016-12-07/20, art. 3, 009; Inwerkingtreding : 01-04-2017>
```

### fire-safety-royal-decree-1994 p-f0982cac7c39b2b9cf0c5204 (context by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000c, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000d)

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

### fire-safety-royal-decree-1994 p-0c0fb7880965a83132f48876 (cited by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000c, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000d)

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

### fire-safety-royal-decree-1994 p-fcc659e703cd72986f0939b7 (cited by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000c, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000d)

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

### fire-safety-royal-decree-1994 p-41c512336d42681b83131b97 (context by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000c, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000d)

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

### fire-safety-royal-decree-1994 p-e99e147582f9239107ca3408 (context by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000c, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000d)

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

### fire-safety-royal-decree-1994 p-f49a186cba281fb4ab744057 (context by lk-b92c750e-51e4-4a87-b6ca-0e319a72000c)

```text
Art. 6/1.[1 De bouwelementen waarvan de brandweerstand wordt aangetoond volgens de norm NBN 713-020, respectievelijk de norm DIN 4102-6 voor luchtkanalen, en waarvoor een CE-markering nog niet verplicht is, zijn toegelaten [2 tot 1 december 2016 of tot op het einde van de door de Europese Commissie vastgelegde co-existentieperiode indien ten laatste op 1 december 2016 de Europese Commissie voor de betrokken normen het einde van co-existentieperiode bekend gemaakt heeft in het Publicatieblad van de Europese Unie overeenkomstig artikel 17, 5, c), van de Verordening (EU) nr. 305/2011, van het Europees parlement en de Raad van 9 maart 2011 tot vaststelling van geharmoniseerde voorwaarden voor het verhandelen van bouwproducten en tot intrekking van Richtlijn 89/106/EEG van de Raad]2 [3 , zonder daarbij de datum van 1 juli 2022 te overschrijden]3. Daarvoor wordt de tijdsduur van de brandweerstand vereist door de bijlagen bij dit besluit, omgezet in uren, voorafgegaan door 'Rf', respectievelijk 'Ro' voor luchtkanalen. Deze bouwelementen kunnen in de gebouwen behouden blijven na de vermelde overgangsperiode.]1
----------
(1)<Ingevoegd bij KB 2012-07-12/38, art. 25, 008; Inwerkingtreding : 01-12-2012>
(2)<KB 2016-12-07/20, art. 4, 009; Inwerkingtreding : 01-12-2016>
(3)<KB 2022-05-20/16, art. 1, 010; Inwerkingtreding : 01-07-2022>
```

### fire-safety-royal-decree-1994 p-62aa2936153cb8356f7e31fb (cited by lk-b92c750e-51e4-4a87-b6ca-0e319a72000c, lk-b92c750e-51e4-4a87-b6ca-0e319a72000d)

```text
Art. 6/2.[1 De bepalingen van de punten 9 en 10 van bijlage 5/1 zijn slechts van toepassing op de bouwproducten die geen CE-markering moeten dragen en dit ten laatste tot vier jaar na het in werking treden van dit besluit [2 , met name tot 1 december 2016]2. Deze bouwproducten kunnen in de gebouwen blijven na de vermelde overgangsperiode.]1
----------
(1)<Ingevoegd bij KB 2012-07-12/38, art. 25, 008; Inwerkingtreding : 01-12-2012>
(2)<KB 2016-12-07/20, art. 5, 009; Inwerkingtreding : 01-04-2017>
```

### fire-safety-royal-decree-1994 p-3bcdfe4335daa3fa621ccd6e (cited by lk-b92c750e-51e4-4a87-b6ca-0e319a72000c, lk-b92c750e-51e4-4a87-b6ca-0e319a72000d)

```text
Art. 6/3.[1 De eindlaagmaterialen van de dakbedekkingen die ingedeeld zijn in A1 volgens het in bijlage 5 beschreven classificatiesysteem mogen, wanneer ze geen CE-markering moeten dragen, aangewend worden in de gebruiken voorzien in punt 8 van de bijlage 5/1 tot vier jaar na het in werking treden van dit besluit [2 , met name tot 1 december 2016]2. De bouwproducten kunnen in de gebouwen blijven na de vermelde overgangsperiode.]1
----------
(1)<Ingevoegd bij KB 2012-07-12/38, art. 25, 008; Inwerkingtreding : 01-12-2012>
(2)<KB 2016-12-07/20, art. 6, 009; Inwerkingtreding : 01-04-2017>
```

### fire-safety-royal-decree-1994 p-ac02bf3036952215529bdeb0 (context by lk-b92c750e-51e4-4a87-b6ca-0e319a72000d)

```text
Art. 7. Onze Minister van Binnenlandse Zaken, Onze Minister van Wetenschapsbeleid en van Infrastructuur en Onze Minister van Tewerkstelling en Arbeid zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
Bijlagen.
Art. N1. Bijlage 1. Terminologie. (Bijlage niet opgenomen wegens technische redenen, zie B.St. 26-04-1995, Bijvoegsel, folio 1 - 11).
(NOTA : bijlage 1, punt 2, laatste lid is vernietigd bij het arrest n° 129.614 van de Raad van State van 23-03-2004, zie B.S. van 27-05-2004, p. 41410)
Gewijzigd bij :
<KB 1996-12-18/31, art. 3; Inwerkingtreding : 31-12-1996, zie B.St. 31-12-1996, Ed. 2, p. 32400>
<KB 1997-12-19/40, art. 1, 004; Inwerkingtreding : 31-12-1997, zie B.St. 30-12-1997, bijvoegsel, folio 3 - 12>
<KB 2003-04-04/58, art. 2, Inwerkingtreding : 04-04-2003; B.S. 05-05-2003, p. 24026>
<KB 2007-06-13/38, art. 1, Inwerkingtreding : 01-01-2008; B.S. 18-07-2007, p. 38758-59>
<KB 2009-03-01/42, art. 1 tot en met 6, 007; Inwerkingtreding : 15-08-2009; B.S. 15-07-2009, p. 49389-49390>
<KB 2012-07-12/38, art. 1-16, 008; Inwerkingtreding : 01-12-2012; B.S. 21-09-2012, p. 58473-58483>
<KB 2016-12-07/20, art. 7-16, 009; Inwerkingtreding : 01-04-2017>
<KB 2022-05-20/16, art. 2-20, 010; Inwerkingtreding : 01-07-2022>
Art. N2.Bijlage 2. Lage gebouwen. (Bijlage niet opgenomen wegens technische redenen, zie B.St. 26-04-1995, Bijvoegsel, folio 13 - 35).
Gewijzigd bij :
<KB 1996-12-18/31, art. 4; Inwerkingtreding : 31-12-1996, zie B.St. 31-12-1996, Ed. 2, p. 32400>
<KB 1997-12-19/40, art. 1, 004; Inwerkingtreding : 31-12-1997, zie B.St. 30-12-1997, bijvoegsel, folio 13 - 34>
<KB 2003-04-04/58, art. 3, 4, 5, 6 en 7, Inwerkingtreding : 04-04-2003; B.S. 05-05-2003, p. 24026-24029>
<KB 2003-04-04/58, art. 17, Inwerkingtreding : 04-04-2003; B.S. 05-05-2003, p. 24035>
<KB 2009-03-01/42, art. 8, 007; Inwerkingtreding : 15-08-2009; B.S. 15-07-2009, p. 49389-49390>
```

### fire-safety-royal-decree-1994 p-89afcca1f93051bc633dba18 (context by lk-b92c750e-51e4-4a87-b6ca-0e319a72000e)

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

### fire-safety-royal-decree-1994 p-50a340a5aef43ad3a94c07a0 (cited by lk-b92c750e-51e4-4a87-b6ca-0e319a72000e)

```text
A2-s3, d0
BFl-s2
Thermische isolatie van de leidingen*
Isolation thermique des conduits* CL-s3, d2
C-s3, d2* * * CL-s3, d2
C-s3, d2* * * CL-s3, d2
C-s3, d2* * *
H.G. hoge gebouwen
M.G. middelhoge gebouwen
L.G. lage gebouwen
* behalve luchtkanalen
** d2 in lokalen <= 30 m2
* * * voor kanalen > 300 mm B.E. bâtiments élevés
B.M. bâtiments moyens
B.B. bâtiments bas
* sauf conduits d'air
** d2 dans locaux <= 30 m2
* * * pour conduits > 300 mm
(1)<KB 2022-05-20/16, art. 25, 010; Inwerkingtreding : 01-07-2022>
De vereisten inzake de reactie bij brand die van toepassing zijn op de bouwproducten die gebruikt worden voor de bekleding van verticale wanden, plafonds en vloeren van lokalen, worden vermeld in tabel II.
```

### fire-safety-royal-decree-1994 p-3998bfda8b1fc6a75578d037 (context by lk-b92c750e-51e4-4a87-b6ca-0e319a72000e)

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

### fire-safety-royal-decree-1994 p-32ffb3bb10f01e10b0cbb776 (context by lk-b92c750e-51e4-4a87-b6ca-0e319a72000e)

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

### fire-safety-royal-decree-1994 p-a1371e72711b3bb31589b2f5 (cited by lk-b92c750e-51e4-4a87-b6ca-0e319a72000e)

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

### fire-safety-royal-decree-1994 p-6db266901b33ad7e4380dbc3 (context by lk-b92c750e-51e4-4a87-b6ca-0e319a72000e)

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

### flemish-central-heating-maintenance-decree-2006-12-08 p-ce8d7856126ffff1431b59b0 (context by lk-d9e145c3-914c-4fe8-ab90-b2ea4dc446ad, lk-f616dfe7-51f6-4e5a-a33f-733641d88e9b)

```text
Bij meertrapsbranders worden de hierboven bedoelde initiële meetreeks en eindmeetreeks uitgevoerd voor elke trap afzonderlijk. Per trap wordt een corresponderend verbrandingsattest opgemaakt.
Bij het beëindigen van de controlemetingen worden de meetopeningen vakkundig afgesloten.
2.2 Meten van de parameters
2.2.1. Meting van de rookindex van de rookgassen (vloeibare brandstof)
De rookindex wordt bepaald door met behulp van een genormaliseerde rookindexpomp een welbepaalde hoeveelheid rookgassen door een genormaliseerd filterpapiertje te trekken.
Dit filterpapier filtert de onverbrande brandstofdelen uit de rookgassen, wat resulteert in een witte, grijze of zwarte vlek op het filterpapier. Deze vlek wordt visueel vergeleken met tien referentievlekken op een zogenaamde Bacharach-schaal. Het nummer van de referentievlek die het best de grijswaarde van de gemeten vlek benadert bepaalt de rookindex van de rookgassen.
Na het testen van de rookindexpomp op de goede werking (o.a. lekdichtheid pomp en slang) brengt men het uiteinde van de monsternameslang via de meetopening in de kernstroom van de rookgassen. Om het juiste volume aan rookgassen door het filterpapier te trekken, voert men tien volledige pompslagen uit.
De lengte van de monsternameslang wordt zo klein mogelijk gehouden.
Het handmodel van de rookindexpomp mag vervangen worden door een elektromechanische versie die zodanig geregeld wordt dat het juiste volume aan rookgassen door het filterpapier getrokken wordt.
Een gelijkwaardige opto-elektronische methode voor de bepaling van de rookindex mag eveneens gebruikt worden.
De rookindex wordt bepaald voor enige andere parameter. Indien de technicus het stooktoestel niet zodanig geregeld krijgt dat aan de voorwaarde van de maximale toegelaten rookindex wordt voldaan, dan hoeven de overige parameters niet verder bepaald te worden. Het centrale stooktoestel wordt dan geacht niet in goede staat van werking te zijn.
2.2.2 Meting van de temperatuur van de verbrandingslucht (omgevingstemperatuur)
De temperatuur van de verbrandingslucht wordt bij stooktoestellen aangesloten als type B gemeten in de buurt van de centrale stookketel, op een hoogte van ca. 1,5 meter.
Bij stooktoestellen aangesloten als type C wordt de temperatuur van de verbrandingslucht gemeten via het daartoe bestemde meetpunt.
2.2.3 Meting van de temperatuur van de rookgassen, het gehalte aan koolstofmonoxide en koolstofdioxide, en de druk in het rookgasafvoerkanaal
Het uiteinde van de meetsensor/monsternameslang wordt via de daartoe bestemde meetopening in de kernstroom van de rookgassen gebracht, waarna de meting begint.
3 Beoordeling goede staat van werking
Het stooktoestel wordt al dan niet in goede staat van werking verklaard op basis van de resultaten van de eindmeetreeks.
Het verbrandingsattest vermeldt de waarden, gemeten met het elektronische rookgasanalysetoestel. De afdruk van het toestel wordt opgenomen in de daarvoor bestemde ruimte.
HOOFDSTUK II. - Technische vereisten meetapparatuur
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-c2c253d8e660cc2b3a493dfd (cited by lk-d9e145c3-914c-4fe8-ab90-b2ea4dc446ad, lk-f616dfe7-51f6-4e5a-a33f-733641d88e9b)

```text
De toestellen gebruikt voor het meten van de CO-, O2- en CO2-concentratie in verbrandingsgassen, voor het meten van de temperatuur van de verbrandingsgassen en van de temperatuur van de verbrandingslucht, evenals voor het meten van de onderdruk van de leiding voor de afvoer van verbrandingsgassen voldoen aan de technische eisen van tabel 1 van norm NBN EN 50379-1 voor wat de meting van deze parameters betreft.
De toestellen worden zo ontworpen dat ze aan de volgende voorwaarden voldoen:
1° het is mogelijk om gelijktijdig twee temperatuursensoren aan te sluiten zodat bij verwarmingsketels type C tegelijkertijd de temperatuur van de verbrandingsgassen en die van de omgevingslucht gemeten kan worden;
2° de toestellen kunnen ofwel een afdruk maken waarop de resultaten van de uitgevoerde metingen en de datum en het uur waarop deze uitgevoerd werden, vermeld staan, ofwel deze resultaten doorsturen zonder dat ze gewijzigd kunnen worden naar een informaticaprogramma dat verslagen en attesten kan genereren.
Voor het opmeten van de verschillende parameters worden uitsluitend meettoestellen gebruikt die voldoen aan de volgende minimale technische specificaties :
Parameter | Toestel | Resolutie | Absolute fout
Rookindex | Een lekdichte rookindexpomp, filterpapier, referentieschaal | | 1
Zuurstof (O2) | Een zuurstofanalysator | 0,1 % | ±0,3 %
Koolstofdioxide (C O2) | Een koolstofdioxideanalysator | 0,1 % | ± 0,3 %
Koolstofmonoxide (CO) | Een koolstofmonoxide-analysator | 1 ppm | ± 20 ppm
Rookgastemperatuur Omgevingstemperatuur | Een thermometer | 1 °C | ± 3 °C
Druk in het rookgasafvoerkanaal | Een drukmeter | 1 Pa | ± 2 Pa
De verschillende meettoestellen bevinden zich steeds in goede staat van werking en onderhoud.
Vóór elke meting wordt het meettoestel gecontroleerd (goede werking, lekdichtheid) en gekalibreerd (nulpuntinstelling) volgens de voorschriften van de fabrikant. De erkende technicus moet de door hem gebruikte meettoestellen tonen aan de toezichthouder wanneer hem daar om gevraagd wordt.
Elektronische meetapparatuur wordt minstens eenmaal om de twee jaar door de fabrikant of invoerder ervan nagekeken en geijkt. De fabrikant of invoerder bevestigt na controle van het apparaat een klever op de toegangswegen tot het toestel. Op deze klever wordt de datum van de laatste controle en de uiterlijke datum van de eerstvolgende controle genoteerd. De fabrikant of invoerder maakt een zogenaamd attest van goede werking van het toestel op. Dit attest van goede werking bevindt zich steeds bij het desbetreffende apparaat. De erkende technicus moet het attest tonen aan de toezichthouder wanneer hem daar om gevraagd wordt.
Art. (vanaf 2019-10-01)
Eenheden, conversies en berekeningsformules
1 Druk Eenheid: Pa (Pascal)
Omzettingen | 1 mm H2O = 9,81 Pa 1 bar = 100.000 Pa 1 mbar = 1 hPa 1 mm Hg = 13,6 mm H2O
2 Temperatuur Eenheid: °C (graden Celsius) Omzettingen: T (in Kelvin) = t (in °C) + 273
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-5b1ebba03d7c0f35c00e493f (cited by lk-d9e145c3-914c-4fe8-ab90-b2ea4dc446ad, lk-f616dfe7-51f6-4e5a-a33f-733641d88e9b)

```text
3 Vloeibare brandstof : conversie van het CO-gehalte in de rookgassen De emissiegrenswaarde voor het CO-gehalte in de rookgassen (zie artikel 4) is bepaald in massa per kilowatt-uur (mg/kWh) uitgaande van een zuurstofgehalte in de rookgassen van 0 volumepercent. Om het gemeten CO-gehalte in de rookgassen te kunnen vergelijken met de emissiegrenswaarde moet het eerst van het gemeten zuurstofpercentage in de rookgassen teruggebracht worden naar het referentiezuurstofpercentage van 0 %, en dan geconverteerd worden naar de eenheid mg/kWh.
3.1 Omrekening van het gemeten gehalte bij de gemeten zuurstofovermaat naar het gehalte bij de referentiezuurstofovermaat
W (g %O2) = [(21-g) / (21 - Y)] * M
met | W = gewenste emissiewaarde bij gewenste zuurstofovermaat g M = gemeten emissiewaarde bij de gemeten zuurstofovermaat y Y = gemeten zuurstofovermaat g = gewenste zuurstofovermaat
3.2 Conversie naar een andere eenheid bij de referentiezuurstofovermaat van 0 %
| O2 = 0 % | CO
| | 1 ppm = 1 mg/m3 | 1,101 mg/kWh 0,889 mg/kWh
4 Berekening van het verbrandingsrendement Het verbrandingsrendement (η Hi) wordt berekend met de volgende formule: η Hi = 100 - [(tg -ta) * (A2/(21 - %O2) + B)]
met | %O2 = zuurstofpercentage gemeten in de verbrandingsgassen (volumeprocent) tg = temperatuur van de verbrandingsgassen ta = temperatuur van de verbrandingslucht (omgevingstemperatuur) A2 en B = parameters afhankelijk van de brandstof:
brandstof | A2 | B
aardgas | 0,65 | 0,009
propaan | 0,63 | 0,008
stookolie | 0,68 | 0,007
5 Gasvormige brandstof : conversie van het gemeten CO-gehalte in de rookgassen De emissiegrenswaarde voor het CO-gehalte in de rookgassen (zie artikel 5) is bepaald in massa per kilowatt-uur (mg/kWh) uitgaande van een zuurstofgehalte in de rookgassen van 0 volumepercent. Om het gemeten CO-gehalte in de rookgassen te kunnen vergelijken met de emissiegrenswaarde moet het eerst van het gemeten zuurstofpercentage in de rookgassen teruggebracht worden naar het referentiezuurstofpercentage van 0 %, en dan geconverteerd worden naar de eenheid mg/kWh.
5.1 Omrekening van het gemeten gehalte bij de gemeten zuurstofovermaat naar het gehalte bij de referentiezuurstofovermaat
W (g% O2) = [ (21 - g) / (21 - y) *M
met | W = gewenste emissiewaarde bij gewenste zuurstofovermaat g M = gemeten emissiewaarde bij de gemeten zuurstofovermaat y y = gemeten zuurstofovermaat g = gewenste zuurstofovermaat
5.2 Conversie naar een andere eenheid bij de referentiezuurstofovermaat van 0 %
O2 = 0% | CO | Aardgas (G20) | Aardgas (G25) | LPG (G30)
1 ppm = 1 mg/m3 | 1,074 mg/kWh 0,859 mg/kWh | 1,095 mg/kWh 0,875 mg/kWh | 1,091 mg/kWh 0,872 mg/kWh
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-1768a981f56d7b4162ca6d6d (context by lk-d9e145c3-914c-4fe8-ab90-b2ea4dc446ad)

```text
§4. Bij een centraal stooktoestel, gevoed met vaste brandstof, bestaat de onderhoudsbeurt, vermeld in artikel 8, 4°, uit:
1° het controleren van de algemene staat van het centrale stooktoestel, met inbegrip van het controleren van de verluchting in het lokaal waarin het centrale stooktoestel staat, en van de aanvoer van de verbrandingslucht.
2° het reinigen en het controleren van het rookgasafvoerkanaal: het mechanisch vegen van het rookgasafvoerkanaal en van het verbindingsstuk tussen het rookgasafvoerkanaal en het centrale stooktoestel, het nakijken van de algemene staat van het rookgasafvoerkanaal, en van het verbindingsstuk tussen het rookgasafvoerkanaal en het centrale stooktoestel en het controleren van de goede werking van het rookgasafvoerkanaal (onder meer de druk);
3° het reinigen van de inwendige delen van het centrale stooktoestel: het reinigen van de warmtewisselaar en alle andere inwendige delen die in contact komen met de rookgassen of de brandstof.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-ac4d97d15bd035a72b5d970f (cited by lk-d9e145c3-914c-4fe8-ab90-b2ea4dc446ad)

```text
§ 5. De persoon die belast is met het uitvoeren van het onderhoud van een centraal stooktoestel beschikt over een erkenning als :
1° technicus gasvormige brandstof als het centrale stooktoestel gevoed wordt met gasvormige brandstof;
2° technicus vloeibare brandstof als het centrale stooktoestel gevoed wordt met vloeibare brandstof.
Een schoorsteenveger mag het rookgasafvoerkanaal alleen reinigen en controleren. Als de technicus het rookgasafvoerkanaal niet zelf reinigt en controleert, vat hij het onderhoud pas aan nadat hem het reinigingsattest is voorgelegd.
BIJLAGE I (vanaf 2019-10-01)
Controleproeven omtrent de goede staat van werking : Meetvoorschriften - Meetapparatuur
HOOFDSTUK I. - Meetvoorschriften
1 Inleiding
De controleproeven omtrent de goede staat van werking van centrale stooktoestellen, gevoed met vloeibare brandstof, en van centrale stooktoestellen, gevoed met gasvormige brandstof, worden uitgevoerd:
1° tijdens elke periodieke onderhoudsbeurt;
2° na elke interventie aan het verbrandingsgedeelte van het centrale stooktoestel;
3° vóór de ingebruikname van een nieuw centraal stooktoestel, als onderdeel van de keuring.
Daar waar dit besluit het toelaat, kan voor sommige bestaande, centrale stooktoestellen, gevoed met gasvormige brandstof, het uitvoeren van de controleproeven omtrent de goede staat van werking wegvallen.
Deze controleproeven omvatten minstens het volgende :
1° Voor centrale stooktoestellen, gevoed met vloeibare brandstof :
a) de bepaling van de rookindex van de rookgassen;
b) de bepaling van het gehalte aan zuurstof (O2) in de rookgassen;
c) de bepaling van het gehalte aan koolstofdioxide (CO2) in de rookgassen (het gehalte aan CO2 mag ook berekend worden vanaf de brandstofkarakteristieken en het O2-gehalte);
d) de bepaling van het gehalte aan koolstofmonoxide (CO) in de rookgassen;
e) de bepaling van de temperatuur van de rookgassen.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-0fecdf90e5ea11102de39a6b (context by lk-d9e145c3-914c-4fe8-ab90-b2ea4dc446ad)

```text
2° Voor centrale stooktoestellen, gevoed met gasvormige brandstof :
a) de bepaling van het gehalte aan zuurstof (O2) in de rookgassen;
b) de bepaling van het gehalte aan koolstofdioxide (CO2) in de rookgassen (het gehalte aan CO2 mag ook berekend worden vanaf de brandstofkarakteristieken en het bepaalde O2-gehalte);
c) de bepaling van het gehalte aan koolstofmonoxide (CO) in de rookgassen;
d) de meting van de temperatuur van de rookgassen.
Verder worden alle variabelen bepaald die noodzakelijk zijn voor het volledig en correct invullen van het reinigingsattest en het verbrandingsattest (o.a. de druk in het rookgasafvoerkanaal, het rookgasrendement, de omgevingstemperatuur, de druk in de vuurhaard, de olie- of gasdruk of het oliedebiet,...) en het beoordelen van de goede en veilige staat van werking en de algemene staat.
2 Uitvoering van de metingen
2.1 Algemeenheden
De metingen worden uitgevoerd met apparatuur die voldoet aan de technische vereisten van hoofdstuk II van deze bijlage.
De sonde voor het meten en het trekken van het rookgasmonster wordt in de kernstroom gebracht via de door de fabrikant van het stooktoestel daarvoor bestemde meetpunten. Als deze meetpunten niet aanwezig zijn, wordt een meetopening aangebracht volgens de code van goede praktijk.
Bij stooktoestellen aangesloten als type C (gesloten stooktoestellen) moet een meetpunt aanwezig zijn op de aansluiting van de verbrandingsgassen en op de aansluiting van de verbrandingslucht. Indien de verbrandingsluchttoevoer en verbrandingsgasafvoer via een concentrische buis gebeurt, moet hierbij een meetelement met twee meetpunten aanwezig zijn. Een meetpunt zal dienen om de rookgassen (verbrandingsproducten) te meten, het andere om de temperatuur van de verbrandingslucht te meten. Dit houdt in dat de meetapparatuur twee temperatuurvoelers moet kunnen ontvangen om het juiste verbrandingsrendement te kunnen bepalen.
Bij het trekken van het rookgasmonster en tijdens de verbrandingscontroleproeven worden alle maatregelen genomen om het aanzuigen van parasitaire lucht, die de meetresultaten kan beïnvloeden, te voorkomen.
Er worden minstens twee meetreeksen uitgevoerd : een initiële meetreeks en een eindmeetreeks.
1° Initiële meetreeks : Bij aankomst stelt de erkende technicus het stooktoestel in werking, en meet de verschillende parameters nog voor enige onderhouds- of vervangingsactiviteit heeft plaatsgevonden. De meet- en rekenresultaten worden op het verbrandingsattest genoteerd in de kolom 'Proef I : Initiële meting'.
2° Eindmeetreeks : Afhankelijk van de brander worden op het einde van de onderhoudsbeurt, na de reinigingsbeurt en de verbrandingscontrole, een of meerdere meetreeksen uitgevoerd :
a) voor "ketels met een nominaal vermogen lager dan 1 MW en" "alles of niets"-branders : een meetreeks tijdens de periode van continue werking van de brander;
b) voor "alles of weinig"-branders (ketels met een nominaal vermogen vanaf 1 MW): een meetreeks bij maximaal gebruiksvermogen en een meetreeks bij minimaal gebruiksvermogen;
c) voor branders met een door de gebruiker regelbaar gebruiksvermogen (ketels met een nominaal vermogen vanaf 1 MW): een meetreeks bij maximaal gebruiksvermogen, een meetreeks bij minimaal gebruiksvermogen, en drie meetreeksen bij tussenliggend gebruiksvermogen, respectievelijk op 75%, 50% en 25% van het regelbereik.
Deze meetreeksen gebeuren in normale bedrijfsomstandigheden, dit wil zeggen bij normale bedrijfstemperatuur, in afgesloten stooklokaal, en, indien van toepassing, met de branderkap of beschermkap geplaatst.
Tussen de initiële meetreeks en de eindmeetreeks staat het de technicus vrij zo veel metingen uit te voeren als hij nodig en nuttig acht om het centrale stooktoestel in goede staat van werking te kunnen brengen.
```

### flemish-dabm-decree-1995 p-abbc33b81a3039a84007e011 (context by lk-daa0e76b-514b-46f0-b462-984821d3cbda)

```text
ART. 5.1.3. (vanaf 2017-02-23)
Deze titel heeft tot doel:
1° de mens en het milieu te beschermen tegen onaanvaardbare risico's en hinder, afkomstig van de exploitatie van ingedeelde inrichtingen en activiteiten.
De hinder en risico's omvatten:
a) de hinder en risico's als gevolg van de directe of indirecte inbreng van stoffen, trillingen, warmte, licht of geluid in lucht, water of bodem die de gezondheid van de mens of de milieukwaliteit kunnen aantasten;
b) de risico's op ongevallen als gevolg van de exploitatie en de gevolgen daarvan voor de gezondheid van de mens en het milieu;
c) de risico's en de hinder door uitputting van hernieuwbare en niet-hernieuwbare hulpbronnen, de verspilling van materialen en energie in het algemeen alsook de schadelijke gevolgen voor mens en milieu, verbonden aan materiaalgebruik en -verbruik;
d) mobiliteitshinder.
De bescherming geldt eveneens ten aanzien van personen die zich binnen de inrichting bevinden en die niet dezelfde bescherming genieten als de werknemers of hun gelijkgestelden, vermeld in artikel 2 van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitoefening van hun werk;
2° een erkenning in te stellen voor het uitoefenen van bepaalde functies, het verstrekken van opleidingen, het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses door rechtspersonen of natuurlijke personen.
Deze titel draagt bij tot de realisatie van de doelstellingen omschreven in artikel 1.2.1 van dit decreet.
Deze titel beoogt tevens een proces van permanente verbetering aan te moedigen bij de exploitatie van ingedeelde inrichtingen en activiteiten.
```

### flemish-dabm-decree-1995 p-9d7d2265382e386e5e1f5221 (cited by lk-daa0e76b-514b-46f0-b462-984821d3cbda)

```text
ART. 5.2.1. (vanaf 2017-02-23)
```

### flemish-dabm-decree-1995 p-d60612676836646d7070e158 (context by lk-daa0e76b-514b-46f0-b462-984821d3cbda)

```text
§ 1. De Vlaamse Regering stelt de indelingslijst vast.
```

### flemish-dabm-decree-1995 p-726c8a726f96d8ab662d07fe (cited by lk-daa0e76b-514b-46f0-b462-984821d3cbda)

```text
§ 5. Een ingedeelde inrichting of activiteit van de derde klasse bestaat uitsluitend uit inrichtingen of activiteiten van de derde klasse.
```

### flemish-dabm-decree-1995 p-3ba4554a7fab5e107f0d3313 (cited by lk-daa0e76b-514b-46f0-b462-984821d3cbda)

```text
§ 6. Voor de exploitatie van een ingedeelde inrichting of activiteit van de eerste of de tweede klasse of voor de verandering ervan is een omgevingsvergunning vereist als vermeld in artikel 6, eerste lid, van het decreet van 25 april 2014 betreffende de omgevingsvergunning.
Voor de exploitatie van een ingedeelde inrichting of activiteit van de derde klasse of voor de verandering ervan is een meldingsakte vereist als vermeld in artikel 6, tweede lid, van het voormelde decreet.
```

### flemish-dabm-decree-1995 p-291f56bf02cf85c506305669 (context by lk-daa0e76b-514b-46f0-b462-984821d3cbda)

```text
ART. 5.2.2. (vanaf 2017-02-23)
De Vlaamse overheid houdt een databank bij van de omgevingsvergunningen die toelating verlenen voor de exploitatie van ingedeelde inrichtingen en activiteiten.
De Vlaamse Regering bepaalt de inhoud van die databank, de gegevens die door de gemeenten en de provincies aan de voormelde afdeling worden aangeleverd en de wijze waarop dat gebeurt.
```

### flemish-dabm-decree-1995 p-84e5359dabbc4990780a137a (cited by lk-daa0e76b-514b-46f0-b462-984821d3cbda)

```text
§ 2. In de indelingslijst bepaalt de Vlaamse Regering voor elke inrichting of activiteit of ze van de eerste, tweede of derde klasse is. Van de eerste klasse zijn de inrichtingen of activiteiten met de grootste risico's of hinder. Van de derde klasse zijn de inrichtingen of activiteiten met de minste risico's of hinder.
In de indelingslijst wijst de Vlaamse Regering ook de inrichtingen en activiteiten aan die tijdelijk, mobiel of verplaatsbaar zijn.
```

### flemish-dabm-decree-1995 p-6a099354249c1d25f63e3842 (cited by lk-daa0e76b-514b-46f0-b462-984821d3cbda)

```text
§ 3. Een ingedeelde inrichting of activiteit is van de eerste klasse als ze bestaat uit minstens één inrichting of activiteit die van de eerste klasse is.
In voorkomend geval omvat een ingedeelde inrichting of activiteit van de eerste klasse ook alle inrichtingen of activiteiten van de tweede en de derde klasse die samen op de locatie worden geëxploiteerd.
```

### flemish-dabm-decree-1995 p-9fc061322dd01a0afa67f13e (cited by lk-daa0e76b-514b-46f0-b462-984821d3cbda)

```text
§ 4. Een ingedeelde inrichting of activiteit is van de tweede klasse als ze bestaat uit minstens één inrichting of activiteit die van de tweede klasse is, maar geen inrichting of activiteit omvat die van de eerste klasse is.
In voorkomend geval omvat een ingedeelde inrichting of activiteit van de tweede klasse ook alle inrichtingen of activiteiten van de derde klasse die samen op de locatie worden geëxploiteerd.
```

### flemish-dabm-decree-1995 p-be03bb96565b3f776998d094 (context by lk-daa0e76b-514b-46f0-b462-984821d3cbda)

```text
ART. 3.5.3. (vanaf 2026-11-03)
De Vlaamse Regering kan bepalen dat het verstrekken van gegevens, voorgeschreven door de regelgeving inzake leefmilieu, aan de Vlaamse Regering of aan rechtspersonen die van het Vlaamse Gewest afhangen, door middel van een milieujaarverslag gebeurt.
De Vlaamse Regering bepaalt de inhoud van het milieujaarverslag, alsmede de wijze waarop en de termijn waarbinnen het wordt medegedeeld. Ze bepaalt aan welke instelling of dienst het milieujaarverslag wordt medegedeeld. Zij kan aan die instelling of dienst opdragen het gehele of gedeeltelijke verslag of de gehele of gedeeltelijke inhoud ervan aan andere instellingen of diensten te bezorgen. Zij kan de verplichting tot het opstellen van een milieujaarverslag gefaseerd invoeren.
```

### flemish-dabm-decree-1995 p-a3b8677900575155d26288ba (cited by lk-daa0e76b-514b-46f0-b462-984821d3cbda)

```text
ART. 5.1.1. (vanaf 2026-11-03)
In deze titel wordt verstaan onder:
1° activiteiten: de werken en handelingen, vermeld in de indelingslijst;
2° decreet van 25 april 2014: het decreet van 25 april 2014 betreffende de omgevingsvergunning;
3° emissie: de directe of indirecte uitstoot van stoffen, trillingen, warmte, licht of geluid uit puntbronnen of diffuse bronnen van inrichtingen en activiteiten in de lucht, het water of de bodem;
4° exploitant: de natuurlijke persoon of rechtspersoon die een ingedeelde inrichting exploiteert of voor de rekening van wie ze wordt geëxploiteerd;
5° exploiteren: het installeren, in werking stellen, gebruiken of in stand houden van ingedeelde inrichtingen of het aanvangen en uitvoeren van ingedeelde activiteiten;
6° GPBV-installatie: een vaste technische eenheid waarin een of meer van de activiteiten en processen, vermeld in de indelingslijst, en aangeduid met de letter X in de vierde kolom van de indelingslijst, alsook andere op dezelfde locatie ten uitvoer gebrachte en daarmee rechtstreeks samenhangende activiteiten plaatsvinden die technisch in verband staan met de voormelde activiteiten en die gevolgen kunnen hebben voor de emissies en de verontreiniging;
7° indelingslijst: de lijst, vastgesteld door de Vlaamse Regering bestaande uit rubrieken die een omschrijving omvatten van de inrichtingen en activiteiten die ernstige risico's of hinder voor de mens en het milieu kunnen inhouden;
8° ingedeelde inrichting of activiteit: één inrichting of activiteit en de aanhorigheden ervan op een bepaalde locatie of, in voorkomend geval, meerdere inrichtingen of activiteiten en de aanhorigheden ervan op een bepaalde locatie die voor hun exploitatie als een samenhangend technisch geheel moeten worden beschouwd. Het feit dat verschillende inrichtingen en activiteiten een verschillend eigendomsstatuut hebben belet niet dat ze door hun onderlinge technische samenhang als één ingedeelde inrichting of activiteit kunnen worden beschouwd;
9° inrichtingen: de bedrijven, werkplaatsen, opslagplaatsen, installaties, machines en toestellen, als omschreven in de indelingslijst;
10° mobiele of verplaatsbare inrichtingen of activiteiten: de door de Vlaamse Regering aangewezen inrichtingen of activiteiten die vanwege hun aard op verschillende locaties al dan niet binnen een vergunde inrichting, kunnen worden ingezet;
11° tijdelijke inrichtingen en activiteiten: de door de Vlaamse Regering aangewezen inrichtingen en activiteiten die op tijdelijke basis, gedurende maximaal één jaar als ze verband houden met een bouwwerf of maximaal drie maanden in de overige gevallen, worden ingezet en waarvan de exploitatie geen blijvende gevolgen heeft voor de mens en het milieu;
12° veranderen van een ingedeelde inrichting of activiteit:
a) het wijzigen: het verplaatsen binnen de vergunde of gemelde ingedeelde inrichting of activiteit, of het aanwenden van een andere exploitatiemethode;
b) het uitbreiden: het vergroten in capaciteit, in drijfkracht of in oppervlakte op percelen waarop de geldende vergunning of meldingsakte betrekking heeft;
c) het toevoegen: het vergroten in opslagcapaciteit, in drijfkracht of in oppervlakte op percelen waarop de geldende vergunning of meldingsakte geen betrekking heeft;
d) het splitsen van een ingedeelde inrichting of activiteit in meerdere ingedeelde inrichtingen of activiteiten voor zover geen afbreuk wordt gedaan aan de definitie van een ingedeelde inrichting of activiteit, vermeld in punt 8°.
13° verontreiniging: de directe of indirecte inbreng door menselijke activiteiten van stoffen, trillingen, warmte, geluid of geur in lucht, water of bodem, die de gezondheid van de mens of de milieukwaliteit kunnen aantasten, schade kunnen toebrengen aan materiële goederen, of de belevingswaarde van het milieu of een ander rechtmatig milieugebruik kunnen aantasten of in de weg kunnen staan.
```

### flemish-dabm-decree-1995 p-b310363f8e6cd87ad77ae885 (context by lk-daa0e76b-514b-46f0-b462-984821d3cbda)

```text
ART. 5.6.4. (vanaf 2026-11-03)
```

### flemish-permit-decree-2014 p-103a38127a43ca8a930e4cff (context by lk-daa0e76b-514b-46f0-b462-984821d3cbda)

```text
§ 5. De Vlaamse Regering bepaalt de organieke regels die van toepassing zijn op het financiële en materiële beheer van het Omgevingsfonds.
```

### flemish-permit-decree-2014 p-a988ff2ba70d9badaf727b30 (cited by lk-daa0e76b-514b-46f0-b462-984821d3cbda)

```text
Niemand mag zonder voorafgaande omgevingsvergunning een project dat bij of krachtens de decreten, vermeld in artikel 5, is onderworpen aan vergunningsplicht uitvoeren, exploiteren, verkavelen of een vergunningsplichtige verandering eraan doen.
Niemand mag zonder voorafgaande uitdrukkelijke of stilzwijgende aktename een project dat bij of krachtens de decreten, vermeld in artikel 5, is onderworpen aan meldingsplicht uitvoeren, exploiteren of een meldingsplichtige verandering eraan doen.
```

### flemish-permit-decree-2014 p-214c512c385875e4b989eda8 (context by lk-daa0e76b-514b-46f0-b462-984821d3cbda)

```text
§ 1. Met behoud van de toepassing van artikel 5.2.1, § 3 en § 4, van het DABM, geldt de omgevingsvergunning als aktename voor het deel van het project dat meldingsplichtig is, als het project zowel aan de meldings- als aan de vergunningsplicht wordt onderworpen.
```

### flemish-permit-decree-2014 p-e3bce8f58a902759d9533668 (context by lk-daa0e76b-514b-46f0-b462-984821d3cbda)

```text
In hetzelfde decreet, het laatst gewijzigd bij het decreet van 8 februari 2013, wordt in titel V, hoofdstuk 1, ingevoegd bij artikel 175, een afdeling 1 ingevoegd, die luidt als volgt:
"Afdeling 1. - Algemene definities".
```

### flemish-permit-decree-2014 p-190f1bbeb524ddd7616187df (cited by lk-daa0e76b-514b-46f0-b462-984821d3cbda)

```text
In hetzelfde decreet, het laatst gewijzigd bij het decreet van 16 november 2012, wordt in titel V, hoofdstuk 1, afdeling 1, ingevoegd bij artikel 176, een artikel 5.1.1 ingevoegd, dat luidt als volgt:
"Art. 5.1.1. In deze titel wordt verstaan onder:
1° activiteiten: de werken en handelingen, vermeld in de indelingslijst;
2° decreet van 25 april 2014: het decreet van 25 april 2014 betreffende de omgevingsvergunning;
3° emissie: de directe of indirecte uitstoot van stoffen, trillingen, warmte, licht of geluid uit puntbronnen of diffuse bronnen van inrichtingen en activiteiten in de lucht, het water of de bodem;
4° exploitant: de natuurlijke persoon of rechtspersoon die een ingedeelde inrichting exploiteert of voor de rekening van wie ze wordt geëxploiteerd;
5° exploiteren: het installeren, in werking stellen, gebruiken of in stand houden van ingedeelde inrichtingen of het aanvangen en uitvoeren van ingedeelde activiteiten;
6° GPBV-installatie: een vaste technische eenheid waarin een of meer van de activiteiten en processen, vermeld in de indelingslijst, en aangeduid met de letter X in de vierde kolom van de indelingslijst, alsook andere op dezelfde locatie ten uitvoer gebrachte en daarmee rechtstreeks samenhangende activiteiten plaatsvinden die technisch in verband staan met de voormelde activiteiten en die gevolgen kunnen hebben voor de emissies en de verontreiniging;
7° indelingslijst: de lijst, vastgesteld door de Vlaamse Regering bestaande uit rubrieken die een omschrijving omvatten van de inrichtingen en activiteiten die ernstige risico's of hinder voor de mens en het milieu kunnen inhouden;
8° ingedeelde inrichting of activiteit: één inrichting of activiteit en de aanhorigheden ervan op een bepaalde locatie of, in voorkomend geval, meerdere inrichtingen of activiteiten en de aanhorigheden ervan op een bepaalde locatie die voor hun exploitatie als een samenhangend technisch geheel moeten worden beschouwd. Het feit dat verschillende inrichtingen en activiteiten een verschillend eigendomsstatuut hebben belet niet dat ze door hun onderlinge technische samenhang als één ingedeelde inrichting of activiteit kunnen worden beschouwd;
9° inrichtingen: de bedrijven, werkplaatsen, opslagplaatsen, installaties, machines en toestellen, als omschreven in de indelingslijst;
10° mobiele of verplaatsbare inrichtingen of activiteiten: de door de Vlaamse Regering aangewezen inrichtingen of activiteiten die vanwege hun aard op verschillende locaties al dan niet binnen een vergunde inrichting, kunnen worden ingezet;
11° tijdelijke inrichtingen en activiteiten: de door de Vlaamse Regering aangewezen inrichtingen en activiteiten die op tijdelijke basis, gedurende maximaal één jaar als ze verband houden met een bouwwerf of maximaal drie maanden in de overige gevallen, worden ingezet en waarvan de exploitatie geen blijvende gevolgen heeft voor de mens en het milieu;
12° veranderen van een ingedeelde inrichting of activiteit:
a) het wijzigen: het verplaatsen binnen de vergunde of gemelde inrichting of activiteit, of het aanwenden van een andere exploitatiemethode;
b) het uitbreiden: het vergroten in capaciteit, in drijfkracht of in oppervlakte op percelen waarop de geldende vergunning of melding betrekking heeft;
c) het toevoegen: het vergroten in opslagcapaciteit, in drijfkracht of in oppervlakte op percelen waarop de geldende vergunning of melding geen betrekking heeft;
13° verontreiniging: de directe of indirecte inbreng door menselijke activiteiten van stoffen, trillingen, warmte of geluid in lucht, water of bodem, die de gezondheid van de mens of de milieukwaliteit kan aantasten, schade kan toebrengen aan materiële goederen, of de belevingswaarde van het milieu of een ander rechtmatig milieugebruik kan aantasten of in de weg kan staan.".
```

### flemish-permit-decree-2014 p-3c75348e7b58c98b2a52e18d (context by lk-daa0e76b-514b-46f0-b462-984821d3cbda)

```text
In hetzelfde decreet, het laatst gewijzigd bij het decreet van 8 februari 2013, wordt in titel V, hoofdstuk 1, ingevoegd bij artikel 175, een afdeling 2 ingevoegd, die luidt als volgt:
"Afdeling 2. - Definities van genetisch gemodificeerde organismen of pathogene organismen".
```

### flemish-dabm-amendment-decree-2026-07-10 p-061b6e0717c399c66ae88a9e (context by lk-daa0e76b-514b-46f0-b462-984821d3cbda)

```text
Art. 19. In artikel 3.5.3 van hetzelfde decreet, ingevoegd bij het decreet van 6 februari 2004, worden de volgende wijzigingen aangebracht:
1° het woord "regering" wordt telkens vervangen door het woord "Regering";
2° de woorden "integraal milieujaarverslag" worden telkens vervangen door het woord "milieujaarverslag";
3° in het tweede lid worden de woorden "geïntegreerd milieujaarverslag" vervangen door het woord "milieujaarverslag".
```

### flemish-dabm-amendment-decree-2026-07-10 p-bd9fe53fc1227ff4669d68fd (cited by lk-daa0e76b-514b-46f0-b462-984821d3cbda)

```text
Art. 20. Artikel 5.1.1, 13°, van hetzelfde decreet, ingevoegd bij het decreet van 25 april 2014, wordt vervangen door wat volgt:
"13° verontreiniging: de directe of indirecte inbreng door menselijke activiteiten van stoffen, trillingen, warmte, geluid of geur in lucht, water of bodem, die de gezondheid van de mens of de milieukwaliteit kunnen aantasten, schade kunnen toebrengen aan materiële goederen, of de belevingswaarde van het milieu of een ander rechtmatig milieugebruik kunnen aantasten of in de weg kunnen staan.".
```

### flemish-dabm-amendment-decree-2026-07-10 p-04744f3b14d9791eded3a921 (context by lk-daa0e76b-514b-46f0-b462-984821d3cbda)

```text
Art. 21. In artikel 5.6.4, § 1, van hetzelfde decreet, ingevoegd bij het decreet van 25 april 2014, worden de woorden "na de indiening van het volledige dossier" vervangen door de zinsnede "nadat het aanvraagdossier volledig is verklaard,".
HOOFDSTUK 3. - Wijzigingen van het decreet van 25 april 2014 betreffende de omgevingsvergunning
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-fa551b41682a182ef68991cc (context by lk-f616dfe7-51f6-4e5a-a33f-733641d88e9b)

```text
ART. 8. (vanaf 2016-09-05)
Gebruik en onderhoud van een centraal stooktoestel
De gebruiker van een centraal stooktoestel moet :
1° uitsluitend de brandstof gebruiken waarvoor dit toestel gebouwd en afgesteld is;
2° het nodige doen om dit toestel steeds in goede en veilige staat van werking te houden;
3° de gebruikersinstructies van de fabrikant van het centrale stooktoestel respecteren;
4° Het centraal stooktoestel periodiek een onderhoudsbeurt laten geven in overeenstemming met de bepalingen in onderstaande tabel :
Centraal stooktoestel gevoed met | Nominaal vermogen V | Onderhoudsfrequentie | Onderhoud moet worden uitgevoerd door
Vaste brandstof | Alle | Jaarlijks | geschoolde vakman
Vloeibare brandstof | >= 20 kW | Jaarlijks | erkende technicus vloeibare brandstof
Gasvormige brandstof | >= 20 kW | Tweejaarlijks | erkende technicus gasvormige brandstof gasketels met niet-premix- of premixbrander : niveau GI of GII, gasketels met ventilatorbrander : niveau GII
De tijd tussen twee opeenvolgende onderhoudsbeurten mag niet langer zijn dan de weergegeven onderhoudsfrequentie, vermeerderd met 3 maanden. Die vermeerdering verstoort de onderhoudsfrequentie, vermeld in het eerste lid, niet.
Het reinigen en het controleren van het rookgasafvoerkanaal mag steeds door een schoorsteenveger uitgevoerd worden;
Als bij de onderhoudsbeurt, vermeld in artikel 13, het rookgasafvoerkanaal gereinigd en gecontroleerd moet worden, zal dat voorafgaand aan de reinigingsbeurt van het centrale stooktoestel gebeuren. Als de technicus de reiniging en controle van het rookgasafvoerkanaal niet zelf uitvoert, zal het reinigingsattest daarvan aan de erkende technicus worden voorgelegd.
5° zodanig stoken dat de hinder en de uitstoot aan verontreinigende stoffen zo klein mogelijk is.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-a3d94733eea2e54e9ea2cb23 (cited by lk-f616dfe7-51f6-4e5a-a33f-733641d88e9b)

```text
ART. 4. (vanaf 2019-10-01)
Goede en veilige staat van werking van een centraal stooktoestel, gevoed met vloeibare brandstof
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-3574c89d072026b89fddfbe6 (cited by lk-f616dfe7-51f6-4e5a-a33f-733641d88e9b)

```text
§ 1. Een centraal stooktoestel, gevoed met vloeibare brandstof, wordt geacht in goede staat van werking te zijn, indien het zo is afgesteld dat :
1° geen spoor van brandstof, rokende roetdeeltjes of samengeklonterde gesuspendeerde deeltjes zichtbaar is op het filterpapier dat gebruikt wordt om de rookindex van de verbrandingsgassen te bepalen, wat kan blijken uit een gele verkleuring van het filterpapier of een afzetting van zwarte deeltjes;
2° in het rookgasafvoerkanaal geen condensatie optreedt, tenzij het ervoor is voorzien;
3° voldaan is aan de in de volgende tabel weergegeven eisen voor de rookindex van de rookgassen, het gehalte aan koolstofmonoxide (CO) van de rookgassen en het verbrandingsrendement op basis van de onderste verbrandingswaarde van de brandstof (Hi). De metingen moeten worden uitgevoerd wanneer het toestel op bedrijfstemperatuur is.
| maximale rookindex (Bacharach) | maximaal CO-gehalte (mg/kWh) | minimaal verbrandingsrendement (Hi) (%)
centraal stooktoestel gevoed met vloeibare brandstof | 1 | 150 | 90
De berekening van het gehalte aan koolstofmonoxide (CO) gebeurt zoals aangegeven in bijlage II bij dit besluit.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-710f9ce088fbe0488e3d5d0a (cited by lk-f616dfe7-51f6-4e5a-a33f-733641d88e9b)

```text
§2. Een centraal stooktoestel aangesloten als type B, gevoed met vloeibare brandstof, wordt geacht in veilige staat van werking te zijn als:
1° het rookgasafvoerkanaal volgens de code van goede praktijk geplaatst werd en de goede werking ervan altijd verzekerd is, en in het rookgasafvoerkanaal steeds voldoende lage druk heerst voor een vlotte afvoer van de rookgassen. Voor centrale stooktoestellen waarbij de rookgassen worden afgevoerd op basis van natuurlijke trek betekent dit een druk van minstens -5 Pa bij werking bij normale weersomstandigheden;
2° het stooklokaal voldoende verlucht is en er voldoende aanvoer is van verbrandingslucht. Voor stooktoestellen met een vermogen kleiner dan 70 kW betekent dit een lage en hoge verluchting met een nuttige (onbelemmerde) oppervlakte van respectievelijk minstens 3 cm²/kW nominaal geïnstalleerd stooktoestelvermogen en 1 cm²/kW nominaal geïnstalleerd stooktoestelvermogen, welke beiden niet kleiner mogen zijn dan 50 cm², als er geen andere waarden bepaald zijn in de code van goede praktijk. Voor stooktoestellen met een vermogen groter dan of gelijk aan 70 kW betekent dit een verluchting met een nuttige (onbelemmerde) oppervlakte van minstens 150 cm² per 17,5 kW nominaal geïnstalleerd stooktoestelvermogen, als er geen andere waarde bepaald is in de code van goede praktijk.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-270d7e5e132af13c62853f59 (cited by lk-f616dfe7-51f6-4e5a-a33f-733641d88e9b)

```text
§3. Een centraal stooktoestel aangesloten als type C, gevoed met vloeibare brandstof, wordt geacht in veilige staat van werking te zijn als:
1° de rookgasafvoerende delen geplaatst zijn volgens de code van goede praktijk, en de goede werking en de dichtheid ervan steeds verzekerd zijn;
2° de ventilatie van het stooklokaal in overeenstemming is met de code van goede praktijk.
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-f8765eaa4f2818f1a69373fd (context by lk-f616dfe7-51f6-4e5a-a33f-733641d88e9b)

```text
ART. 5. (vanaf 2019-10-01)
Goede en veilige staat van werking centraal stooktoestel, gevoed met gasvormige brandstof
```

### flemish-central-heating-maintenance-decree-2006-12-08 p-7f5340122ad94406b7018ebc (context by lk-f616dfe7-51f6-4e5a-a33f-733641d88e9b)

```text
Art. (vanaf 2019-10-01)
Modellen van attesten en rapporten
I. Model van het reiningingsattest
Reinigingsattest
II. Model van het verbrandingsattest
Verbrandingsattest
III. Model van het keuringsrapport
Keuringsrapport
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-50262597b9939577d1552427 (cited by lk-0ad29630-c1fb-4105-8ea9-d756e5b71460)

```text
§1. Als zaken op grond van de bevoegdheid, vermeld in artikel 71, §1, tweede lid, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, worden meegevoerd en opgeslagen, meldt de gerechtsdeurwaarder, de toezichthouder of de herstelinstanties, vermeld in artikel 16.1.3, §1, eerste lid, van het decreet van 5 april 1995, of artikel 1.4.9, §1, van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009, dat in een verslag van bewaring. Een afschrift van het verslag van bewaring wordt verstrekt aan degene die de zaken onder beheer had en, als dat een andere persoon is en als die bekend is, aan de rechthebbende.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-a1cda132b27b724c7d918d11 (cited by lk-0ad29630-c1fb-4105-8ea9-d756e5b71460)

```text
§2. De gerechtsdeurwaarder, de toezichthouder of de herstelinstanties, vermeld in artikel 16.1.3, §1, eerste lid, van het decreet van 5 april 1995, of artikel 1.4.9, §1, van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009, zorgen voor de bewaring van de opgeslagen zaken en geven die zaken terug aan de rechthebbende.
De gerechtsdeurwaarder, de toezichthouder of de herstelinstanties, vermeld in het eerste lid, zijn bevoegd om de afgifte op te schorten tot de kosten die verbonden zijn aan de ambtshalve uitvoering van de bestuurlijke herstel- of beveiligingsbeslissing, met inbegrip van de kosten voor de voorbereiding ervan, en de kosten van bewaring, zijn voldaan. Als geen van de rechthebbenden als herstelplichtige overtreder of een houder van rechten als vermeld in artikel 71 §2, tweede lid, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, kan worden beschouwd, kan de afgifte alleen afhankelijk worden gesteld van de betaling van de kosten van bewaring.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-76aea3365bdd8ad7183fccf9 (context by lk-0ad29630-c1fb-4105-8ea9-d756e5b71460)

```text
§3. Als de meegevoerde en opgeslagen zaken niet binnen negentig dagen na het meevoeren worden opgeëist door de rechthebbende, is de gerechtsdeurwaarder, de toezichthouder of de herstelinstantie gerechtigd ze te verkopen of, als verkoop niet mogelijk is, de zaak om niet aan een derde in eigendom over te dragen of te laten vernietigen.
De termijn van negentig dagen, vermeld in het eerste lid, hoeft niet te worden afgewacht zodra de kosten van bewaring, vermeerderd met de kosten die geraamd zijn voor de verkoop, de eigendomsoverdracht om niet of de vernietiging, in verhouding tot de waarde van de zaak onevenredig hoog worden.
In voorkomend geval worden redelijke inspanningen geleverd om de rechthebbende te identificeren en tijdig op de hoogte te brengen van de voorgenomen eigendomsoverdracht of vernietiging.
Verkoop, eigendomsoverdracht om niet of vernietiging kan nooit plaatsvinden binnen veertien dagen na de verstrekking van het afschrift, vermeld in paragraaf 1, tenzij het gevaarlijke stoffen of eerder aan bederf onderhevige stoffen betreft.
```

### flemish-enforcement-framework-decree-2023-codex p-e25b2617549f239ff6b21ecf (context by lk-0ad29630-c1fb-4105-8ea9-d756e5b71460)

```text
§1. De ambtshalve uitvoering van gerechtelijk of bestuurlijk opgelegde publieke herstel- en beveiligingsmaatregelen gebeurt onder toezicht van de herstelinstantie of een gerechtsdeurwaarder. In geval van een mondeling beveiligingsbevel dat is uitgesproken door een toezichthouder, gebeurt de ambtshalve uitvoering onder toezicht van die toezichthouder tot aan de bekrachtiging van het bevel door de herstelinstantie, waarna die laatste het toezicht op de uitvoering overneemt.
De gerechtsdeurwaarder, de herstelinstantie of de toezichthouder kunnen overgaan tot verzegeling van gebouwen, terreinen en wat zich daarin of daarop bevindt, of het meevoeren en opslaan van ter plaatse aanwezige zaken, als de ambtshalve uitvoering dat vereist. De Vlaamse Regering kan de nadere regels bepalen voor de bewaring, teruggave en, indien noodzakelijk, eigendomsoverdracht om niet of vernietiging van de meegevoerde zaken aan de rechthebbenden.
Naar aanleiding van een ambtshalve uitvoering hebben personen die daarvoor zijn aangewezen door, naargelang het geval, de gerechtsdeurwaarder, de herstelinstantie of de toezichthouder, toegang tot elke plaats als dat redelijkerwijs noodzakelijk is voor de vervulling van hun taak.
```

### flemish-enforcement-framework-decree-2023-codex p-d14bfaff509c05d9c6c3201d (cited by lk-0ad29630-c1fb-4105-8ea9-d756e5b71460)

```text
§2. Iedereen is gehouden om de regelmatige uitvoering van publieke herstel- en beveiligingsmaatregelen die conform dit decreet zijn opgelegd in bestuurlijke herstel- en beveiligingsbeslissingen, herstelschikkingen en gerechtelijke beslissingen, door de herstelplichtige of de bevoegde herstelinstantie te gedogen, onverminderd het recht tot het instellen van derdenverzet of een beroep als vermeld in artikel 55, 68 of 74.
De kosten verbonden aan de uitvoering van publieke herstel- en beveiligingsmaatregelen kunnen ook worden verhaald op de houders van rechten op het goed waarop de maatregelen betrekking hebben, ten belope van de verrijking die de uitvoering van de maatregelen hen rechtstreeks heeft opgeleverd.
De uitvoering van uitvoerbare publieke herstel- en beveiligingsmaatregelen is vrijgesteld van die vergunningen, toelatingen of machtigingen die zijn ingesteld door Vlaamse regelgeving waarvan de miskenning aanleiding heeft gegeven tot het opleggen van die maatregelen.
```

### flemish-enforcement-framework-decree-2023-codex p-d39aa1121d3c082696012cc8 (context by lk-0ad29630-c1fb-4105-8ea9-d756e5b71460)

```text
§3. In geld te waarderen verplichtingen die voortvloeien uit bestuurlijke sanctiebeslissingen of door de rechter of het bestuur opgelegde publieke herstel- en beveiligingsmaatregelen, met inbegrip van de kosten die verbonden zijn aan de invordering en de hypothecaire formaliteiten, worden voor de volledige waarde of tegenwaarde gewaarborgd door een wettelijke hypotheek, die zich uitstrekt tot alle zakelijke rechten van de schuldenaars van die verplichtingen, met inbegrip van de houders van rechten, vermeld in artikel 71, §2, tweede lid, en de nieuwe titularis, vermeld in artikel 85, §4. De voormelde wettelijke hypotheek wordt ingeschreven, vernieuwd, verminderd of volledig of gedeeltelijk doorgehaald conform hoofdstuk IV en V van de Hypotheekwet van 16 december 1851. De inschrijving van de wettelijke hypotheek gebeurt op voorlegging van een afschrift van de bestuurlijke of rechterlijke beslissing waarin de maatregelen zijn opgelegd, niettegenstaande beroep of verzet.
Het eerste lid is ook van toepassing op herstelschikkingen, onverminderd artikel 61, eerste lid, 5°.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-3f835b318c6f78e5c1cc394f (context by lk-0ad29630-c1fb-4105-8ea9-d756e5b71460)

```text
ART 17. (vanaf 2026-04-01)
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-719608b09d9c15d0d8e33506 (context by lk-0ad29630-c1fb-4105-8ea9-d756e5b71460, lk-0bf62619-6a50-4cd2-a657-d6a434436a42)

```text
- De Vereniging van Vlaamse Provincies heeft een advies gegeven op 1 juli 2024.
- De Vereniging van Vlaamse Steden en Gemeenten heeft advies gegeven op 3 juli 2024.
- De Raad van State heeft advies nr. 77.080/16 gegeven op 25 november 2024.
Initiatiefnemer
Dit besluit wordt voorgesteld door de Vlaamse minister van Onderwijs, Justitie en Werk en de Vlaamse minister van Omgeving en Landbouw.
Na beraadslaging,
DE VLAAMSE REGERING BESLUIT:
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-7a3b7d9c4ceabaf187d71e15 (cited by lk-0ad29630-c1fb-4105-8ea9-d756e5b71460, lk-0bf62619-6a50-4cd2-a657-d6a434436a42)

```text
ART 25. (vanaf 2026-04-01)
De volgende regelgevende teksten treden in werking op 1 april 2026:
1° hoofdstuk 2 tot en met 10, 12 tot en met 14, 16 tot en met 22, 24, 28 en 29 van het decreet van 26 april 2024 tot wijziging van diverse decreten, wat betreft de implementatie van het kaderdecreet Vlaamse Handhaving van 14 juli 2023;
2° artikel 57ter van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu, ingevoegd bij decreet van 26 april 2019;
3° dit besluit, met uitzondering van artikel 18, dat in werking treedt op de dag die volgt op de bekendmaking ervan in het Belgisch Staatsblad.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-4c9897f575ba170c8670cff4 (context by lk-0ad29630-c1fb-4105-8ea9-d756e5b71460, lk-0bf62619-6a50-4cd2-a657-d6a434436a42)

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

### flemish-enforcement-framework-decree-2023 p-216cd9603f11aced4a3bcdc2 (context by lk-0ad29630-c1fb-4105-8ea9-d756e5b71460)

```text
Art. 70 TOEKOMSTIG RECHT.
§ 1. Bestuurlijke sanctiebeslissingen, schriftelijke bestuurlijke herstel- en beveiligingsbeslissingen, bekrachtigde herstelschikkingen en de schriftelijke neerslag van mondelinge beveiligingsbeslissingen die als uitvoerbaar gewaarmerkt zijn door [1 de toezichthouder,]1 de beboetingsinstantie of herstelinstantie die ze heeft genomen of bekrachtigd, gelden als titel als vermeld in artikel 1494 van het Gerechtelijk Wetboek voor de toepassing van bestuursdwang en herstel- en beveiligingsbevelen. Voor de individueel geïdentificeerde adressanten in die beslissingen gelden ze ook als titel voor de inning van schadevergoedingen, verbeurde dwangsommen, uitvoeringskosten en andere bedragen die op grond van die beslissingen zijn verschuldigd.
Bedragen die verschuldigd zijn door niet-individueel geïdentificeerde adressanten als vermeld in artikel 65, § 5, of door derden als vermeld in artikel 71, § 2, tweede lid, van dit decreet, worden geïnd bij gemotiveerd dwangbevel dat als uitvoerbaar gewaarmerkt is door de herstelinstantie. Dat dwangbevel wordt voor de voormelde inning gelijkgesteld met een titel als vermeld in artikel 1494 van het Gerechtelijk Wetboek.
§ 2. Bestuurlijke sanctiebeslissingen, schriftelijke bestuurlijke herstel- en beveiligingsbeslissingen en dwangbevelen kunnen pas worden uitgevoerd na betekening bij gerechtsdeurwaardersexploot of bij beveiligde zending van de titel die als uitvoerbaar is gewaarmerkt.
Mondelinge bestuurlijke beveiligingsbeslissingen kunnen worden uitgevoerd nadat ze zijn uitgesproken, zonder dat een voorafgaande betekening van haar schriftelijke neerslag vereist is.
§ 3. Termijnen die toegestaan zijn in bestuurlijke sanctiebeslissingen en schriftelijke bestuurlijke herstel- en beveiligingsbeslissingen, gaan in op de dag na de betekening, vermeld in paragraaf 2, tenzij anders vermeld in de voormelde beslissingen.
Termijnen die toegestaan zijn in mondelinge beveiligingsbeslissingen, gaan in op het moment dat ze worden uitgesproken, tenzij anders bepaald.
§ 4. Dwangsommen die opgelegd zijn in bestuurlijke herstel- en beveiligingsbeslissingen, kunnen nooit worden verbeurd voor de betekening van de als uitvoerbaar gewaarmerkte titel waarin ze zijn opgelegd. Als navolgende beslissingen het gevolg zijn van een schorsend beroep tegen die titel, worden ze samen met de titel betekend, vooraleer de dwangsom na de opheffing van de schorsing opnieuw kan worden verbeurd.
De vordering tot betaling van verbeurde bedragen verjaart na verloop van zes maanden na de dag waarop de bedragen verbeurd zijn. De verjaring wordt gestuit op de wijze en onder de voorwaarden, vermeld in artikel 2242 tot en met 2259 van het Burgerlijk Wetboek.
De verjaring wordt geschorst door faillissement en ieder ander wettelijk beletsel voor invordering van de dwangsom.
§ 5. Herstelplichtigen kunnen zich op geldige wijze kwijten van publieke herstelmaatregelen door binnen de termijn voor vrijwillige uitvoering die hen is verleend, de legaliteit te herstellen door een terugkeer naar de referentietoestand, aangepast aan de wettelijke verplichtingen die er rechtstreeks op van toepassing zijn, of het verkrijgen van een administratieve regularisatie en het uitvoeren van alle daaraan verbonden voorwaarden.
§ 6. Bedragen die verschuldigd zijn op grond van bestuurlijke sancties of publieke herstel- en beveiligingsmaatregelen, worden onder verantwoordelijkheid van de beboetingsinstantie of de herstelinstantie die daartoe heeft beslist, geïnd door de administratie waartoe de beboetingsinstantie of de herstelinstantie behoort of die daarvoor door haar is aangewezen.
De administratie die belast is met de invordering, beslist over de verzoeken tot uitstel of spreiding van betaling. Ze kan de beslissing tot uitstel of spreiding bij beveiligde zending intrekken als blijkt dat de voorwaarden die eraan zijn verbonden, niet worden nageleefd.
§ 7. Als een onregelmatigheid is hersteld bij financieel equivalent, wordt ze gedoogd door de Vlaamse regelgeving waarvan de miskenning aanleiding heeft gegeven tot het opleggen van die maatregel.
----------
(1)<DVR 2026-06-05/07, art. 78, 006; Inwerkingtreding : 08-09-2026>
```

### flemish-enforcement-framework-decree-2023 p-0d24f9e089537595c288e650 (cited by lk-0ad29630-c1fb-4105-8ea9-d756e5b71460)

```text
Art. 71. § 1. De ambtshalve uitvoering van gerechtelijk of bestuurlijk opgelegde publieke herstel- en beveiligingsmaatregelen gebeurt onder toezicht van de herstelinstantie of een gerechtsdeurwaarder. In geval van een mondeling beveiligingsbevel dat is uitgesproken door een toezichthouder, gebeurt de ambtshalve uitvoering onder toezicht van die toezichthouder tot aan de bekrachtiging van het bevel door de herstelinstantie, waarna die laatste het toezicht op de uitvoering overneemt.
De gerechtsdeurwaarder, de herstelinstantie of de toezichthouder kunnen overgaan tot verzegeling van gebouwen, terreinen en wat zich daarin of daarop bevindt, of het meevoeren en opslaan van ter plaatse aanwezige zaken, als de ambtshalve uitvoering dat vereist. De Vlaamse Regering bepaalt de nadere regels voor de bewaring en teruggave van de meegevoerde zaken aan de rechthebbenden.
Naar aanleiding van een ambtshalve uitvoering hebben personen die daarvoor zijn aangewezen door, naargelang het geval, de gerechtsdeurwaarder, de herstelinstantie of de toezichthouder, toegang tot elke plaats als dat redelijkerwijs noodzakelijk is voor de vervulling van hun taak.
§ 2. Iedereen is gehouden om de regelmatige uitvoering van publieke herstel- en beveiligingsmaatregelen die conform dit decreet zijn opgelegd in bestuurlijke herstel- en beveiligingsbeslissingen, herstelschikkingen en gerechtelijke beslissingen, door de herstelplichtige of de bevoegde herstelinstantie te gedogen, onverminderd het recht tot het instellen van derdenverzet of een beroep als vermeld in artikel 55, 68 of 74.
De kosten verbonden aan de uitvoering van publieke herstel- en beveiligingsmaatregelen kunnen ook worden verhaald op de houders van rechten op het goed waarop de maatregelen betrekking hebben, ten belope van de verrijking die de uitvoering van de maatregelen hen rechtstreeks heeft opgeleverd.
De uitvoering van uitvoerbare publieke herstel- en beveiligingsmaatregelen is vrijgesteld van die vergunningen, toelatingen of machtigingen die zijn ingesteld door Vlaamse regelgeving waarvan de miskenning aanleiding heeft gegeven tot het opleggen van die maatregelen.
§ 3. In geld te waarderen verplichtingen die voortvloeien uit bestuurlijke sanctiebeslissingen of door de rechter of het bestuur opgelegde publieke herstel- en beveiligingsmaatregelen, met inbegrip van de kosten die verbonden zijn aan de invordering en de hypothecaire formaliteiten, worden voor de volledige waarde of tegenwaarde gewaarborgd door een wettelijke hypotheek, die zich uitstrekt tot alle zakelijke rechten van de schuldenaars van die verplichtingen, met inbegrip van de houders van rechten, vermeld in artikel 71, § 2, tweede lid, en de nieuwe titularis, vermeld in artikel 85, § 4. De voormelde wettelijke hypotheek wordt ingeschreven, vernieuwd, verminderd of volledig of gedeeltelijk doorgehaald conform hoofdstuk IV en V van de Hypotheekwet van 16 december 1851. De inschrijving van de wettelijke hypotheek gebeurt op voorlegging van een afschrift van de bestuurlijke of rechterlijke beslissing waarin de maatregelen zijn opgelegd, niettegenstaande beroep of verzet.
Het eerste lid is ook van toepassing op herstelschikkingen, onverminderd artikel 61, eerste lid, 5°.
§ 4. Bestuurlijke sancties verjaren door verloop van twee jaren vanaf de dag waarop ze gedwongen kunnen worden uitgevoerd.
Het recht om de uitvoering van de gerechtelijke of bestuurlijke herstel- of beveiligingsmaatregelen te eisen, verjaart na tien jaar vanaf het einde van de verleende termijnen voor vrijwillige uitvoering.
```

### flemish-enforcement-framework-decree-2023 p-a3c17d4a9559bf063e6b0eef (context by lk-0ad29630-c1fb-4105-8ea9-d756e5b71460)

```text
Artikel 2242 tot en met 2259 van het Burgerlijk Wetboek zijn van toepassing op deze paragraaf.
```

### flemish-enforcement-second-implementation-decree-2026 p-f86274be90df6d394ade2a97 (context by lk-0ad29630-c1fb-4105-8ea9-d756e5b71460)

```text
In artikel 70, §1, eerste lid, van hetzelfde decreet wordt tussen de woorden “die als uitvoerbaar gewaarmerkt zijn door” en de woorden “de beboetingsinstantie” de zinsnede “de toezichthouder,” ingevoegd.
```

### flemish-enforcement-second-implementation-decree-2026 p-334c873324bb2d825de12c97 (cited by lk-0ad29630-c1fb-4105-8ea9-d756e5b71460)

```text
In artikel 71, §1, tweede lid, van hetzelfde decreet worden de volgende wijzigingen aangebracht:
1° de woorden “bepaalt de nadere regels” worden vervangen door de woorden “kan de nadere regels bepalen”;
2° de woorden “en teruggave” worden vervangen door de zinsnede “, teruggave en, indien noodzakelijk, eigendomsoverdracht om niet of vernietiging”.
```

### flemish-enforcement-second-implementation-decree-2026 p-796435ee4cf006be340ed31d (context by lk-0ad29630-c1fb-4105-8ea9-d756e5b71460)

```text
In artikel 72 van hetzelfde decreet worden de volgende wijzigingen aangebracht:
1° in het eerste lid worden de woorden “bevoegde herstelinstantie” vervangen door de woorden “de toezichthouder of herstelinstantie die ze heeft opgelegd”;
2° in het eerste lid worden tussen de woorden “De Vlaamse Regering” en de woorden “kan bepalen” de woorden “kan de manier bepalen waarop de melding gebeurt en” ingevoegd;
3° in het tweede lid worden de woorden “bevoegde herstelinstantie” vervangen door de zinsnede “toezichthouder of herstelinstantie, vermeld in het eerste lid,”.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-cbfc212d3baa59eb8e754aae (context by lk-0bf62619-6a50-4cd2-a657-d6a434436a42)

```text
§3. Onder de personeelsleden, vermeld in §2, kan de leidend ambtenaar van hun entiteit, rekening houdend met de taken van de entiteit, categorieën van toezichthouders aanstellen waarvan de toezichts- en opsporingsopdracht op de volgende wijze wordt beperkt:
1° ze kan worden beperkt tot een of meer van de volgende bevoegdheidspakketten:
a) de handhaving van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009;
b) de handhaving van de milieubeheerregelgeving;
c) de handhaving van de milieuhygiëneregelgeving;
d) de handhaving van milieuvoorschriften voor geluid;
2° ze kan worden beperkt tot toezichthouders zonder hoedanigheid van agent van gerechtelijke politie.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-1698f167eae7aac6f3de50cc (cited by lk-0bf62619-6a50-4cd2-a657-d6a434436a42)

```text
§4. De toezichthouders, vermeld in artikel 8, §2, eerste lid, 3°, 4°, 5°, 7° en 8°, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, zijn niet bevoegd voor het toezicht en de opsporing betreffende milieuvoorschriften voor inrichtingen die conform de indelingslijst zijn ingedeeld als inrichtingen van klasse 1.
In afwijking van het eerste lid kunnen de toezichthouders, bevoegd voor omgevingshandhaving, vermeld in het eerste lid, ook voor inrichtingen van klasse 1 vaststellingen verrichten op basis van zintuiglijke waarneming en kunnen ze zaken onderzoeken conform artikel 15 van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023 met inbegrip van het betredingsrecht, vermeld in artikel 18 van het voormelde decreet, dat voor die vaststellingen en onderzoeken nodig is.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-5697dd90daa248ab6ef390c9 (context by lk-0bf62619-6a50-4cd2-a657-d6a434436a42)

```text
§5. De bijzondere veldwachter, vermeld in artikel 8, §2, eerste lid, 7°, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, kan worden aangesteld als toezichthouder, bevoegd voor omgevingshandhaving, door de leidend ambtenaar van het Agentschap voor Natuur en Bos, vermeld in paragraaf 2, eerste lid, 2°.
De aanstelling van de bijzondere veldwachter als toezichthouder, bevoegd voor omgevingshandhaving, als vermeld in het eerste lid, gebeurt op voordracht van degene die de bijzondere veldwachter heeft aangesteld overeenkomstig artikel 61 van het Veldwetboek en met het voorafgaand akkoord van de betrokken bijzondere veldwachter.
De bevoegdheid als toezichthouder, bevoegd voor omgevingshandhaving, van de bijzondere veldwachter, vermeld in het eerste lid, blijft beperkt tot het bevoegdheidspakket milieubeheerregelgeving of tot welbepaalde regelgeving uit het bevoegdheidspakket milieubeheerregelgeving die in het aanstellingsbesluit wordt omschreven, binnen de grenzen en onder de voorwaarden die daarbij kunnen worden bepaald.
De bevoegdheid als toezichthouder, bevoegd voor omgevingshandhaving, van de bijzondere veldwachter, vermeld in het eerste lid, is beperkt tot de terreinen waarvoor hij overeenkomstig artikel 61 van het Veldwetboek als bijzondere veldwachter werd aangesteld. In het aanstellingsbesluit kan deze territoriale bevoegdheid verder beperkt worden tot een deel van voormelde terreinen.
Met behoud van de toepassing van de grenzen en voorwaarden die in het aanstellingsbesluit zijn opgesomd, kan de bijzondere veldwachter, vermeld in het eerste lid, alleen de hoedanigheid van toezichthouder, bevoegd voor omgevingshandhaving, verkrijgen en behouden als die bijzondere veldwachter aan al de volgende voorwaarden voldoet:
1° de bijzondere veldwachter voert geen jacht, bijzondere jacht of bestrijding uit in het gebied waarin die wordt aangesteld als toezichthouder;
2° de bijzondere veldwachter is achttien jaar of ouder;
3° de bijzondere veldwachter is niet veroordeeld wegens een misdrijf op milieubeheerregelgeving, en er zijn geen ernstige aanwijzingen dat de bijzondere veldwachter zich aan dergelijke misdrijven heeft schuldig gemaakt;
4° de bijzondere veldwachter is niet veroordeeld wegens een misdrijf waarbij daden van geweld of weerspannigheid zijn gepleegd;
5° de bijzondere veldwachter is niet volledig of gedeeltelijk vervallen verklaard van de rechten, vermeld in artikel 37, 6° en 7° van het Strafwetboek.
```

### flemish-enforcement-framework-decree-2023-codex p-b9d88af42862a811e1bb69c6 (context by lk-0bf62619-6a50-4cd2-a657-d6a434436a42)

```text
§1. De toezichthouder is bevoegd voor het toezicht op Vlaamse regelgeving en voor de opsporing van misdrijven en inbreuken.
De Vlaamse Regering wijst onder de toezichthouders diegenen aan die de hoedanigheid van officier van gerechtelijke politie, of officier van gerechtelijke politie-hulpofficier van de procureur des Konings, verkrijgen.
Bij de opsporing van misdrijven handelt de toezichthouder in de hoedanigheid van agent van gerechtelijke politie, of in de hoedanigheden, vermeld in het tweede lid.
```

### flemish-enforcement-framework-decree-2023-codex p-029c56e8731586f500746db5 (cited by lk-0bf62619-6a50-4cd2-a657-d6a434436a42)

```text
§2. De volgende personen kunnen worden aangesteld als toezichthouder conform de voorwaarden die de Vlaamse Regering bepaalt:
1° de personeelsleden van de Vlaamse administraties, vermeld in artikel I.3, 1°, d, van het Bestuursdecreet van 7 december 2018 die de Vlaamse Regering daarvoor aanwijst, met uitsluiting van de personeelsleden, vermeld in artikel I.3, 2°, f, van hetzelfde decreet;
2° de personeelsleden van de instanties, vermeld in artikel I.3, 1°, f), van het Bestuursdecreet van 7 december 2018, die deze instanties daarvoor aanwijzen;
3° de gemeentelijke personeelsleden die het college van burgemeester en schepenen daarvoor aanwijst, zelfs al zijn ze personeelslid van een andere gemeente;
4° de personeelsleden van een intergemeentelijk samenwerkingsverband, die het intergemeentelijk samenwerkingsverband daarvoor aanwijst;
5° de personeelsleden van de politiediensten, vermeld in artikel 2 van de wet op het politieambt, die deze politiediensten daarvoor aanwijzen;
6° de personeelsleden van een havenbedrijf, die het havenbedrijf daarvoor aanwijst;
7° de bijzondere veldwachters, vermeld in artikel 61 van het Veldwetboek, die de Vlaamse Regering daarvoor aanwijst;
8° de personeelsleden van de provincie, die de deputatie daarvoor aanwijst;
9° de personeelsleden van de instellingen met een publieke taak, vermeld in artikel I.3, 6°, van het Bestuursdecreet van 7 december 2018, die die instel-lingen daarvoor aanwijzen.
De Vlaamse Regering kan de aanwijzingsbevoegdheid vermeld in het eerste lid, 1° en 7°, delegeren.
```

### flemish-enforcement-framework-decree-2023-codex p-4aa3e015af35e1dcbe51ce26 (context by lk-0bf62619-6a50-4cd2-a657-d6a434436a42)

```text
§3. De Vlaamse Regering kan opleidings- en ervaringsvereisten en andere voorwaarden bepalen waaraan categorieën van toezichthouders moeten voldoen. De Vlaamse Regering kan de aanstelling als toezichthouder afhankelijk maken van een van de volgende elementen:
1° het volgen van een opleiding, die wordt georganiseerd door de Vlaamse administratie, vermeld in artikel I.3, eerste lid, 2°, van het Bestuursdecreet van 7 december 2018;
2° het volgen van een opleiding, die wordt verstrekt door instellingen die de Vlaamse Regering daarvoor erkend heeft, conform de regels die de Vlaamse Regering daarvoor bepaalt;
3° een bewijs van beroepskwalificatie als vermeld in artikel 8, eerste lid, van het decreet van 30 april 2009 betreffende de kwalificatiestructuur, die de Vlaamse Regering heeft erkend voor de uitoefening van het beroep als toezichthouder.
De Vlaamse Regering kan de toezicht- en opsporingsopdracht van categorieën van toezichthouders inhoudelijk, geografisch of temporeel beperken, of hen de hoedanigheid van agent van gerechtelijke politie ontzeggen. Binnen de perken van de begrotingskredieten kan de Vlaamse Regering de aanstelling als toezichthouders subsidiëren, of ondersteuning geven voor de opleiding en permanente vorming van die toezichthouders.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-dcd7dad47800ba41b337a4bc (context by lk-0bf62619-6a50-4cd2-a657-d6a434436a42)

```text
ART 9. (vanaf 2026-04-01)
In geval van een incident of ongeval dat de mens of het leefmilieu aanzienlijk beïnvloedt in een GPBV-installatie of in een installatie die organische oplosmiddelen gebruikt als vermeld in rubriek 59 van de indelingslijst, leggen de bevoegde toezichthouders of herstelinstanties de persoon die verantwoordelijk is voor het aanzienlijke risico, alle passende aanvullende maatregelen op die nodig zijn om de gevolgen voor de mens of het leefmilieu te beperken en om verdere mogelijke ongevallen en incidenten te voorkomen.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-7cbe20897bfbece1a8e09a80 (cited by lk-0bf62619-6a50-4cd2-a657-d6a434436a42)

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

### flemish-environmental-enforcement-government-decree-2025-05-23 p-4e7edad199579e18abe6860c (context by lk-0bf62619-6a50-4cd2-a657-d6a434436a42)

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

### flemish-enforcement-second-implementation-decree-2026 p-5798e6a7b8c6639ec5d4c2d0 (context by lk-0bf62619-6a50-4cd2-a657-d6a434436a42)

```text
In artikel 4 van hetzelfde decreet worden de volgende wijzigingen aange-bracht:
1° aan paragraaf 1, eerste lid, wordt een punt 6° toegevoegd, dat luidt als volgt:
“6° de verslagen over audits rond premies, subsidies of andere rechten en voordelen die verleend zijn op basis van Vlaamse regelgeving.”;
2° aan paragraaf 2 wordt een punt 3° toegevoegd, dat luidt als volgt:
“3° de afschriften en de informatie, vermeld in artikel 9, §6, eerste lid, en artikel 38, §1, van dit decreet.”;
3° in paragraaf 5 wordt tussen de zinsnede “Bestuursdecreet van 7 december 2018,” en de woorden “verplichten om de bestuursdocumenten” de zin-snede “de havenbedrijven en de instellingen met een publieke taak, vermeld in artikel I.3, 6°, van het voormelde decreet,” ingevoegd;
4° er wordt een paragraaf 6 toegevoegd, die luidt als volgt:
“§6. Naar aanleiding van het bewaren van bestuursdocumenten, afschrif-ten en informatie in het digitaal klassement, conform paragraaf 1 en 2, worden de persoonsgegevens en informatiegegevens, vermeld in artikel 78, §1, en artikel 82, ingevoerd in het digitaal klassement voor de doel-einden, vermeld in artikel 77, derde lid, artikel 80, derde lid, en artikel 81, vierde lid, door de bestuurlijke overheden die die bestuursdocumenten hebben opgesteld of ontvangen.”.
```

### flemish-enforcement-second-implementation-decree-2026 p-7d7971a6aafda26cd0656f62 (cited by lk-0bf62619-6a50-4cd2-a657-d6a434436a42)

```text
Aan artikel 8, §2, eerste lid, van hetzelfde decreet, gewijzigd bij het decreet van 26 april 2024, wordt een punt 9° toegevoegd, dat luidt als volgt:
“9° de personeelsleden van de instellingen met een publieke taak, vermeld in artikel I.3, 6°, van het Bestuursdecreet van 7 december 2018, die die instellingen daarvoor aanwijzen.”.
```

### flemish-enforcement-second-implementation-decree-2026 p-f0867492516aa7082c78cc84 (context by lk-0bf62619-6a50-4cd2-a657-d6a434436a42)

```text
Aan artikel 9, §3, van hetzelfde decreet wordt een derde lid toegevoegd dat luidt als volgt:
“Met behoud van de toepassing van het eerste lid kunnen toezichthouders, met inbegrip van de toezichthouders zonder hoedanigheid van agent van gerechtelijke politie, altijd een proces-verbaal opstellen als ze verhinderd worden bij de regelmatige inzet van hun toezichtrechten, vermeld in artikel 104, eerste lid.”.
```

### flemish-housing-code-government-decree-2021 p-36a969a9d0d51b1050f922bf (context by lk-1dd3ba16-2e28-4179-b41f-d13a10535a2a)

```text
§1. De VMSW verstrekt voor een ontmanteling of een ingrijpende energetische renovatie een premie van 15.000 euro per eengezinswoning of niet-gestapelde kamer- of basiskotenwoning van het type gesloten bebouwing, 20.000 euro per eengezinswoning of niet-gestapelde kamer- of basiskotenwoning van het type halfopen of open bebouwing en 10.000 euro per appartement of gestapelde kamer- of basiskotenwoning. Voor een herbouw verstrekt de VMSW 75% van de vermelde bedragen per wooneenheid.
Voor een ingrijpende energetische renovatie wordt de premie, vermeld in het eerste lid, verhoogd met:
1° 200 euro per woning of kamer- of basiskotenwoning als een luchtdichtheidstest voorgelegd kan worden waarmee een v50 van maximaal 3 m³/hm² voor de woning of kamer- of basiskotenwoning in kwestie kan worden aangetoond. De luchtdichtheid wordt gemeten volgens het kwaliteitskader luchtdichtheidsmetingen, in overeenstemming met bijlage 6 van het ministerieel besluit van 28 december 2018;
2° 4000 euro per woning of kamer- of basiskotenwoning voor een collectieve geothermische warmtepomp die door een aannemer nieuw geplaatst is;
3° 6400 euro per woning of kamer- of basiskotenwoning voor een individuele geothermische warmtepomp die door een aannemer nieuw geplaatst is;
4° 3000 euro per woning of kamer- of basiskotenwoning voor een collectieve lucht-waterwarmtepomp die door een aannemer nieuw geplaatst is;
5° 4800 euro per woning of kamer- of basiskotenwoning voor een individuele lucht-waterwarmtepomp die door een aannemer nieuw geplaatst is;
6° ...;
7° ...;
8° 900 euro per eengezinswoning of niet-gestapelde kamer- of basiskotenwoning voor een premieaanvraag waarbij minstens 20 en maximaal 29 woningen binnen hetzelfde project vervangen of gerenoveerd worden;
9° 1200 euro per eengezinswoning of niet-gestapelde kamer- of basiskotenwoning voor een premieaanvraag waarbij minstens 30 en maximaal 44 woningen binnen hetzelfde project vervangen of gerenoveerd worden;
10° 1500 euro per eengezinswoning of niet-gestapelde kamer- of basiskotenwoning voor een project waarbij minstens 45 woningen binnen hetzelfde project vervangen of gerenoveerd worden.
11° 6000 euro voor een eengezinswoning of niet-gestapelde kamer- of basiskotenwoning als na het beëindigen van de werkzaamheden energielabel A wordt behaald;
12° 4500 euro voor een appartement of gestapelde kamer- of basiskotenwoning als na het beëindigen van de werkzaamheden energielabel A wordt behaald.
Om in aanmerking te komen voor de verhoging van de premie, vermeld in het tweede lid, 11° en 12°, legt de woonmaatschappij bij de aanvraag een geldig EPC voor dat is uitgereikt vanaf 1 januari 2019, waaruit blijkt dat de eengezinswoning of de niet-gestapelde kamer- of basiskotenwoning een energielabel E of F had, of dat het appartement of de gestapelde kamer- of basiskotenwoning een energielabel D, E of F had. Binnen een jaar na het beëindigen van de werkzaamheden beschikt de woonmaatschappij over een nieuw geldig EPC of EPC-bouw.
De kosten van de werkzaamheden voor gemeenschappelijke beheerde delen van een appartementsgebouw en waarvoor geen premie als vermeld in het eerste lid, is ontvangen, komen in aanmerking voor de premie, vermeld in paragraaf 2.
```

### flemish-housing-code-government-decree-2021 p-9d637a185824b0143cf0c75f (cited by lk-1dd3ba16-2e28-4179-b41f-d13a10535a2a)

```text
§2. Voor alle renovaties en niet-vergunningsplichtige werkzaamheden verstrekt de VMSW de volgende premies aan de woonmaatschappij:
1° een premie van 21 euro per m² voor dak- of zoldervloerisolatie die door een aannemer nieuw geplaatst is, als het geen plat dak is;
2° een premie van 51 euro per m² voor dakisolatie die door een aannemer nieuw geplaatst is, als het een plat dak is;
3° een premie van 16 euro per m² om een bestaande spouwmuur te laten navullen door een aannemer;
4° een premie van 60 euro per m² voor isolatie aan de buitenkant van een buitenmuur bij pleistersystemen, die door een aannemer nieuw geplaatst is;
5° een premie van 115 euro per m² bij andere systemen van isolatie aan de buitenkant van een buitenmuur, dan de systemen vermeld in punt 4°;
6° een premie van 15 euro per m² voor isolatie aan de binnenkant van een buitenmuur, die door een aannemer nieuw geplaatst is;
7° een premie van 20 euro per m² voor vloerisolatie op volle grond die door een aannemer nieuw geplaatst is, of voor isolatie op het plafond van een kelder of een verluchte ruimte onder een verwarmde ruimte, die door een aannemer nieuw geplaatst is;
8° een premie van 200 euro per m² voor een raamsysteem dat door een aannemer nieuw geplaatst is. Het raamsysteem wordt gemeten volgens de dagmaat;
9° een premie van 650 euro per wooneenheid die aangesloten is op de geoptimaliseerde collectieve verwarmingsinstallatie;
10° een premie van 4000 euro per woning of kamer- of basiskotenwoning voor een gemeenschappelijke geothermische warmtepomp die door een aannemer nieuw geplaatst is;
11° een premie van 6400 euro per woning of kamer- of basiskotenwoning voor een individuele geothermische warmtepomp die door een aannemer nieuw geplaatst is;
12° een premie van 8000 euro per woning of kamer- of basiskotenwoning voor een gemeenschappelijke geothermische warmtepomp die door een aannemer nieuw geplaatst is in een gebouw waarin de elektrische weerstandsverwarming of stookolieketel vervangen wordt of dat in een gebied zonder aardgasnet ligt;
13° een premie van 9600 euro per woning of kamer- of basiskotenwoning voor een individuele geothermische warmtepomp die door een aannemer nieuw geplaatst is in een woning waarin de elektrische weerstandsverwarming of stookolieketel vervangen wordt, of die in een gebied zonder aardgasnet ligt;
14° een premie van 3000 euro per woning of kamer- of basiskotenwoning voor een gemeenschappelijke lucht-waterwarmtepomp die door een aannemer nieuw geplaatst is;
15° een premie van 4800 euro per woning of kamer- of basiskotenwoning voor een individuele lucht-waterwarmtepomp die door een aannemer nieuw geplaatst is;
16° een premie van 6000 euro per appartement voor een gemeenschappelijke lucht-waterwarmtepomp die door een aannemer nieuw geplaatst is in een gebouw waarin de elektrische weerstandsverwarming of stookolieketel vervangen wordt, of dat in een gebied zonder aardgasnet ligt;
17° een premie van 7200 euro per woning of kamer- of basiskotenwoning voor een individuele lucht-waterwarmtepomp die door een aannemer nieuw geplaatst is in een woning waarin de elektrische weerstandsverwarming of stookolieketel vervangen wordt, of die in een gebied zonder aardgasnet ligt;
18° ...;
19° ...;
```

### flemish-housing-code-government-decree-2021 p-6633d980500b69e86fff6b70 (cited by lk-1dd3ba16-2e28-4179-b41f-d13a10535a2a)

```text
20° ...;
21° een premie voor de aansluiting van een bestaande gebouw op een warmtenet volgens de volgende regels:
a) per eengezinswoning of niet-gestapelde kamer- of basiskotenwoning, een premie van 3000 euro per wooneenheid;
b) per appartement of gestapelde kamer- of basiskotenwoning met individuele stookketels per wooneenheid een premie van 3000 euro per wooneenheid;
c) per appartement of gestapelde kamer- of basiskotenwoning met een collectieve stookplaats en twee tot en met tien wooneenheden, een premie van 3000 euro + (1500 euro * (aantal wooneenheden - 1));
d) per appartement of gestapelde kamer- of basiskotenwoning met een collectieve stookplaats en elf tot en met dertig wooneenheden, een premie van 16.500 euro + (900 euro * (aantal wooneenheden - 10));
e) per appartement of gestapelde kamer- of basiskotenwoning met een collectieve stookplaats met meer dan dertig wooneenheden, een premie van 34.500 euro + (400 euro * (aantal gebouweenheden - 30)) met een maximum van 47.000 euro;
22° een premie van 150 euro per lage-temperatuursradiator voor de installatie of vervanging van nieuwe warmwaterradiatoren met lage temperatuur door een aannemer als de bestaande verwarmingsinstallatie geschikt is voor een lage temperatuursafgifte, namelijk een gascondensatieketel of warmtepomp of een premie van 20 euro per m² vloerverwarming op lage temperatuur die geïnstalleerd wordt door een aannemer als de bestaande verwarmingsinstallatie geschikt is voor een lage temperatuursafgifte, namelijk een gascondensatieketel of warmtepomp;
23° een premie van 1080 euro per woning of kamer- of basiskotenwoning voor een individuele warmtepompboiler die door een aannemer nieuw geplaatst is, die uitsluitend gebruikt wordt voor de productie van sanitair warm water en die beschikt over een regeling om de warmwatertemperatuur te verhogen bij een extern signaal om zo aan thermische opslag te kunnen doen;
24° een premie van 660 euro per m² apertuuroppervlakte voor de eerste 5 m², te vermeerderen met 250 euro per m² voor apertuuroppervlakte boven de 5 m² voor een thermisch zonnecollectorsysteem dat door een aannemer nieuw geplaatst is voor de productie van sanitair warm water. De totale premie wordt beperkt tot 2750 euro per woning of kamer- of basiskotenwoning in geval van een gemeenschappelijke installatie;
25° een premie van 1500 euro per woning of kamer- of basiskotenwoning bij de installatie van een vraaggestuurd ventilatiesysteem met vrije toevoer en mechanische afvoer met een reductiefactor vanaf 0,90 tot 0,79;
26° een premie van 2000 euro per woning of kamer- of basiskotenwoning bij de installatie van een vraaggestuurd ventilatiesysteem met vrije toevoer en mechanische afvoer met een reductiefactor vanaf 0,79 of van een ventilatiesysteem met mechanische aan- en afvoer met warmteterugwinning.
27° een premie van 250 euro per woning of kamer- of basiskotenwoning voor de levering, plaatsing en activering van sturings- en meetapparatuur voor zelflerende sturing en regeling van elektrische boilers voor sanitair warm water en accumulatoren voor woningverwarming.
De premies, vermeld in het eerste lid, worden verhoogd met:
1° 4500 euro voor een eengezinswoning of niet-gestapelde kamer- of basiskotenwoning als na het beëindigen van de werkzaamheden energielabel B wordt behaald;
2° 6000 euro voor een eengezinswoning of niet-gestapelde kamer- of basiskotenwoning als na het beëindigen van de werkzaamheden energielabel A wordt behaald;
3° 3000 euro voor een appartement of gestapelde kamer- of basiskotenwoning als na het beëindigen van de werkzaamheden energielabel B wordt behaald;
4° 4500 euro voor een appartement of gestapelde kamer- of basiskotenwoning als na het beëindigen van de werkzaamheden energielabel A wordt behaald.
De verhoging van de premie, vermeld in het tweede lid, is niet van toepassing op herbouw, ontmanteling of ingrijpende energetische renovatie. Om in aanmerking te komen voor de verhoging van de premie, vermeld in het tweede lid, legt de woonmaatschappij bij de aanvraag een geldig EPC voor dat is uitgereikt vanaf 1 januari 2019 waaruit blijkt dat de eengezinswoning of de niet-gestapelde kamer- of basiskotenwoning een energielabel E of F had, of dat het appartement of de gestapelde kamer- of basiskotenwoning een energielabel D, E of F had. Binnen een jaar na het beëindigen van de werkzaamheden beschikt de woonmaatschappij over een nieuw geldig EPC.
De premie, vermeld in eerste lid, 1° en 2°, wordt verhoogd met 8 euro per m² als de plaatsing van de dak- of zoldervloerisolatie wordt voorafgegaan door de verwijdering van asbesthoudende dakbedekking of een asbesthoudend onderdak. De data van de facturen voor de isolatie en de asbestverwijdering mogen maximaal twaalf maanden uit elkaar liggen.
```

### flemish-housing-code-government-decree-2021 p-2f86b5523aa86580114ad792 (cited by lk-1dd3ba16-2e28-4179-b41f-d13a10535a2a)

```text
De premie, vermeld in eerste lid, 4° en 5°, wordt verhoogd met 8 euro per m² als de plaatsing van de isolatie aan de buitenkant van een buitenmuur wordt voorafgegaan door de verwijdering van asbesthoudende gevelbekleding. De data van de facturen voor de isolatie en de asbestverwijdering mogen maximaal twaalf maanden uit elkaar liggen.
De premie, vermeld in het eerste lid, 8°, wordt verhoogd met een bijkomend bedrag van 200 euro als een luchtdichtheidstest voorgelegd kan worden waarmee een v50 van max 3 m³/hm² aangetoond kan worden voor de eengezinswoning, de kamer- of basiskotenwoning of het appartement in kwestie of op gebouwniveau. De luchtdichtheid wordt gemeten volgens het kwaliteitskader luchtdichtheidsmetingen, in overeenstemming met bijlage 6 van het ministerieel besluit van 28 december 2018.
De premie, vermeld in het eerste lid, 23°, wordt verhoogd tot 1620 euro per woning of kamer- of basiskotenwoning als de warmtepompboiler geplaatst wordt ter vervanging van elektrische boilers, elektrische doorstroomtoestellen of een stookolieketel, of als de woning in een gebied zonder aardgasnet ligt.
```

### flemish-housing-code-government-decree-2021 p-823ddf49734d75f2c08a4e9f (context by lk-1dd3ba16-2e28-4179-b41f-d13a10535a2a)

```text
§3. ...
```

### flemish-housing-code-government-decree-2021 p-3d6b0d509f8696a2e42d3185 (cited by lk-1dd3ba16-2e28-4179-b41f-d13a10535a2a)

```text
§4. De premiebedragen, vermeld in paragraaf 1 en 2 kunnen onderling niet worden gecumuleerd. Ze mogen wel met andere energieprestatie-bevorderende voordelen en subsidies gecumuleerd worden, als ze samen de totale gefactureerde kostprijs van de werkzaamheden die betrekking hebben op de subsidiabele maatregelen, exclusief btw, niet overschrijden. Als de premiebedragen, gecumuleerd met andere voordelen en subsidies, de totale gefactureerde kostprijs overschrijden, worden de premiebedragen verminderd tot het verschil tussen de totale gefactureerde kostprijs en de gecumuleerde andere voordelen en subsidies.
De woonmaatschappij komt alleen in aanmerking voor de premiebedragen, vermeld in paragraaf 1 en 2, als het resterend investeringsbedrag wordt gefinancierd met een marktconforme lening als vermeld in artikel 5.44, §2, en als het leningsbedrag voor de energieprestatie-bevorderende ingrepen minimaal het dubbele bedraagt van het totaal van die premiebedragen.
```

### flemish-housing-code-government-decree-2021 p-0f3a6052d2fa7de8b3f4ac99 (context by lk-1dd3ba16-2e28-4179-b41f-d13a10535a2a)

```text
De woonmaatschappij komt in aanmerking voor de premiebedragen, vermeld in artikel 5.51, als voldaan is aan de stedenbouwkundige voorschriften en de EPB-eisen, vermeld in het Energiebesluit van 19 november 2010, en de voorwaarden, vermeld in het tweede lid, 7° tot en met 14°, als het gaat om vergunningsplichtige renovatiewerkzaamheden, ontmanteling en herbouw.
De woonmaatschappij komt in aanmerking voor de premiebedragen, vermeld in artikel 5.51, als, in geval van niet-vergunningsplichtige werkzaamheden, al de volgende voorwaarden vervuld zijn:
1° de nieuw toegevoegde dak- of zolderisolatie heeft een Rd-waarde van minstens 4,5 m²K/W en voldoet minstens aan de criteria, vermeld in artikel 2, 1°, van het ministerieel besluit van 20 mei 2022;
2° de na-isolatie van de spouw voldoet minstens aan de criteria, vermeld in artikel 2, 2°, van het ministerieel besluit van 20 mei 2022;
3° de nieuw toegevoegde gevelisolatie aan de buitenkant van de buitenmuur heeft een Rd-waarde van minstens 3 m²K/W en voldoet minstens aan de criteria, vermeld in artikel 2, 3°, van het ministerieel besluit van 20 mei 2022;
4° de nieuw toegevoegde isolatie aan de binnenkant van een buitenmuur heeft een warmteweerstand van minimaal 2 m²K/W en voldoet minstens aan de criteria, vermeld in artikel 2, 4°, van het ministerieel besluit van 20 mei 2022;
5° de nieuw toegevoegde vloerisolatie op volle grond of de nieuw geplaatste isolatie op het plafond van een kelder of een verluchte ruimte onder een verwarmde ruimte heeft een Rd-waarde van minstens 2 m²K/W en voldoet minstens aan de criteria, vermeld in artikel 2, 5°, van het ministerieel besluit van 20 mei 2022;
6° de nieuw geplaatste raamsystemen hebben een maximale gemiddelde Uw-waarde 1,5 W/m²K, berekend als een oppervlaktegewogen gemiddelde van alle transparante scheidingsconstructies per woning, met uitzondering van deuren en poorten, lichte gevels, glasbouwstenen en andere scheidingsconstructies dan glas. Voor opake deuren bedraagt de maximale UD-waarde 2,0 W/m²K. Het glas heeft een maximale Ug-waarde van 1,0 W/m²K. De maximale Up-waarde van het ondoorschijnende vulpaneel bedraagt 1,1 W/m²K. In elk woonlokaal bevindt zich minstens één raamrooster of een gelijkwaardige ventilatievoorziening, conform de ventilatienorm NBN D50-001, tenzij in dat lokaal een andere ventilatievoorziening aanwezig is conform dezelfde norm. Na uitvoering van de werkzaamheden mag in geen van de lokalen van het beschermde volume nog enkele beglazing voorkomen. Ze voldoen minstens aan de criteria, vermeld in artikel 2, 6°, van het ministerieel besluit van 20 mei 2022;
7° de warmtepomp voldoet minstens aan de criteria, vermeld in artikel 3, 2°, van het ministerieel besluit van 20 mei 2022;
8° de warmteverdeelleidingen van het systeem, alsook kleppen, pompen, bochten en alle toebehoren worden geïsoleerd volgens de specificaties van de EPB-regelgeving, vermeld in hoofdstuk 3.3.11 van bijlage 18 bij het ministerieel besluit van 28 december 2018, en hoofdstuk 7.1.2 van bijlage XII bij het Energiebesluit van 19 november 2010;
9° de radiatoren en de vloerverwarming zijn geschikt voor gebruik bij lage temperaturen. De verwarmingsemissies van de radiator worden berekend volgens de norm EN 442, bij een temperatuur van 55°/45° C (kamertemperatuur 20°C). De radiator is voorzien van het CE-merkteken. Voor een vloerverwarming bedraagt de ontwerpvertrektemperatuur maximaal 45°C. Een dimensioneringsnota toont aan dat bij het gekozen temperatuurregime de afgifte-elementen in staat zijn om het berekende warmteverlies te compenseren;
10° de warmtepompboiler voldoet minstens aan de criteria, vermeld in artikel 3, 3°, van het ministerieel besluit van 20 mei 2022;
11° de zonneboiler voldoet minstens aan de criteria, vermeld in artikel 3, 1°, van het ministerieel besluit van 20 mei 2022;
12° het ventilatiesysteem voldoet minstens aan de criteria, vermeld in artikel 3 van het ministerieel besluit van 23 mei 2022;
13° de beoogde sturings- en meetapparatuur biedt minstens de volgende functionaliteiten: energiebesparende vermogensbegrenzing rekening houdend met het tijdstip en de nood aan warmtevraag van het toestel, de verlaging van het piekverbruik, het inspelen op variabele elektriciteitsprijzen, de verhoging van zelfconsumptie van lokale zonne-energie waar beschikbaar en een tool voor het predictieve onderhoud van de toestellen. Het systeem voldoet minstens aan de criteria, vermeld in artikel 4 van het ministerieel besluit van 23 mei 2022;
14° de werkzaamheden voor de verwijdering van asbest voldoen aan de criteria, vermeld in artikel 2, 7°, van het ministerieel besluit van 20 mei 2022.
```

### flemish-housing-code-government-decree-2021 p-2f10d5be94d5da96c7657f3f (context by lk-1dd3ba16-2e28-4179-b41f-d13a10535a2a)

```text
Binnen de perken van de kredieten die daarvoor op de begroting van de Vlaamse Gemeenschap vastgelegd zijn, wordt aan een erkende woonmaatschappij een tussenkomst in de huurprijs toegekend voor elke sociale huurwoning die de erkende woonmaatschappij inhuurt en die ze onderverhuurt.
De tussenkomst in de huurprijs van de woning wordt berekend op basis van de volgende formule: M – C – R, waarvan de uitkomst niet lager kan zijn dan 0, en waarbij:
1° M: de marktwaarde van de ingehuurde sociale huurwoning, berekend conform artikel 6.47;
2° C: 10% van M;
3° R: de volledige maandelijkse huurprijs van de huurder van een sociale huurwoning die is berekend met toepassing van boek 6, deel 9, titel 1, hoofdstuk 1, zelfs als de huurder de woning maar gedeeltelijk in die maand betrekt.
De marktwaarde, vermeld in het tweede lid, 1°, verminderd met 10%, en de marktwaarde, vermeld in het vijfde lid, 1°, verminderd met 25%, wordt geplafonneerd op:
1° 610 euro als de woning een kamer is;
2° 762 euro voor een woning met één slaapkamer;
3° 915 euro voor een woning met twee slaapkamers;
4° 1067 euro voor een woning met drie slaapkamers;
5° 1143 euro voor een woning met vier of meer slaapkamers.
De bedragen, vermeld in het derde lid, worden in voorkomend geval verhoogd met 10% als de woning ligt in een van de gemeenten, vermeld in artikel 5.166, §1, vijfde lid. De bedragen vermeld in het derde lid, worden gekoppeld aan het gezondheidsindexcijfer 135,76 van oktober 2025 (basis 2013) en worden jaarlijks op 1 januari aangepast aan het gezondheidsindexcijfer van de maand oktober die voorafgaat aan de aanpassing. Het resultaat wordt naar boven afgerond tot op twee cijfers na de komma.
In afwijking van het tweede lid wordt de tussenkomst in de huurprijs van de woning die wordt ingehuurd met toepassing van boek 5, deel 2, titel 1/2, berekend op basis van de volgende formule: M – C – R, waarvan de uitkomst niet lager kan zijn dan 0, en waarbij:
1° M: de marktwaarde van de ingehuurde sociale huurwoning, berekend conform artikel 5.47/3, §1, zesde lid;
2° C: 25% van M;
3° R: de volledige maandelijkse huurprijs van de huurder van een sociale huurwoning die is berekend met toepassing van boek 6, deel 9, titel 1, hoofdstuk 1, zelfs als de huurder de woning maar gedeeltelijk in die maand betrekt.
```

### flemish-housing-code-government-decree-2021 p-429e2602aec6ba7f0bd51c67 (cited by lk-1dd3ba16-2e28-4179-b41f-d13a10535a2a)

```text
De subsidies uit het Vlaams Klimaatfonds en het Sociaal Klimaatfonds die via het begrotingsartikel QF0-1QDB2QK-IS aan de VMSW ter beschikking worden gesteld, om een premie te verstrekken als vermeld in artikel 5.51, kunnen alleen binnen de beschikbare begrotingskredieten aangewend worden voor de energetische renovatie en herbouw van sociale huurwoningen en basiskoten in eigendom van woonmaatschappijen.
De sociale huurwoningen of de basiskotenwoningen hebben na de uitvoering van de werkzaamheden minstens een EPC met energielabel C of een EPC bouw met energielabel A. Het energielabel wordt aangetoond met een rechtsgeldig EPC binnen een jaar nadat de werkzaamheden zijn beëindigd.
De voorwaarden, vermeld in het tweede lid, gelden niet voor het verstrekken van de premie voor een individuele warmtepompboiler als vermeld in artikel 5.51, §2, eerste lid, 23°, en de premie voor elektrische sturing en regeling van elektrische boilers en accumulatoren als vermeld in artikel 5.51, §2, eerste lid, 27°.
Een woonmaatschappij komt in aanmerking voor de premie, vermeld in het eerste lid, als al de volgende voorwaarden zijn vervuld:
1° bij een herbouw, of bij een renovatie waarbij meer dan 25% van de buitenschil wordt gerenoveerd en de totale bruikbare vloeroppervlakte van de wooneenheden in kwestie meer dan 2000 m² bedraagt, wordt een sloopopvolgingsplan als vermeld in artikel 4.3.3 van het besluit van de Vlaamse Regering van 17 februari 2021 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, voorgelegd;
2° bij een herbouw, of bij een renovatie waarbij meer dan 25% van de buitenschil wordt gerenoveerd en de totale bruikbare vloeroppervlakte van de wooneenheden in kwestie meer dan 5000 m² bedraagt, ligt het project buiten overstromingsgevoelig gebied of wordt aangetoond dat voldoende maatregelen worden genomen om overstromingsveilig te bouwen;
3° bij een herbouw, of bij een renovatie waarbij de totale bruikbare vloeroppervlakte van de wooneenheden in kwestie meer dan 2.000 m² bedraagt, wordt na voltooiing van de werkzaamheden aangetoond dat minstens 70% van het niet-gevaarlijke bouw- en sloopafval dat op de bouwplaats ontstaat, uitgedrukt in kilogram, voor hergebruik wordt voorbereid of wordt gerecycleerd. Natuurlijk voorkomend materiaal dat is opgenomen in categorie 17 05 04 van de Europese afvallijst, vastgesteld bij Beschikking 2000/532/EG, wordt daarbij buiten beschouwing gelaten. Aanvulgrond (backfilling) wordt niet beschouwd als voorbereiding voor hergebruik of recycling. Het voormelde percentage wordt aangetoond met een sloopattest als vermeld in artikel 4.3.5 van het voormelde besluit van de Vlaamse Regering, of met gelijkwaardige bewijsstukken, zoals weegbonnen van het afgevoerde materiaal.
In afwijking van het vierde lid, 1°, legt de woonmaatschappij voor eengezinswoningen aan de VMSW niet een sloopopvolgingsplan als vermeld in het vierde lid, 1°, voor maar het sjabloon dat de VMSW ter beschikking stelt en dat is gebaseerd op de verordening (EU) 2020/852 van het Europees Parlement en de Raad van 18 juni 2020 betreffende de totstandbrenging van een kader ter bevordering van duurzame beleggingen en tot wijziging van Verordening (EU) 2019/2088.
Voor de premie, vermeld in artikel 5.51, §2, toont de woonmaatschappij voor een renovatie waarbij meer dan 25% van de buitenschil wordt gerenoveerd en de totale bruikbare vloeroppervlakte van de wooneenheden in kwestie meer dan 2000 m² bedraagt, aan dat de oververhittingsindicator, vermeld in artikel 9.1.12 van het Energiebesluit van 19 november 2010, de grens, vermeld in datzelfde artikel, niet overschrijdt.
```

### flemish-housing-code-government-decree-2021 p-b6ccfdc752996e6e4dccc946 (context by lk-1dd3ba16-2e28-4179-b41f-d13a10535a2a)

```text
Een herbouw komt niet in aanmerking voor de premie, vermeld in artikel 5.51, als:
1° bij de herbouw alleen gebouwen die niet bestemd zijn voor bewoning en die niet zijn bestemd als basiskot, worden gesloopt voor de realisatie van sociale huurwoningen of basiskoten;
2° niet dezelfde woonmaatschappij de sloop en nieuwbouw laat uitvoeren;
3° er meer dan vijf jaar verstreken is tussen de datum van de voorlopige oplevering van de sloopwerkzaamheden en de premieaanvraag voor de herbouw.
Bij de berekening van de premie van een herbouw kunnen aaneengesloten percelen die in eigendom zijn van dezelfde woonmaatschappij, als een geheel beschouwd worden. De verhoging van het aantal nieuwe woningen of basiskoten dat op hetzelfde geheel van percelen gerealiseerd wordt en in aanmerking komt voor een premie binnen een herbouwproject wordt beperkt tot het laagste van de volgende aantallen:
1° drie woningen of basiskoten;
2° 10% van het oorspronkelijke aantal woningen en basiskoten, afgerond op het eerstvolgende natuurlijke getal.
```

### flemish-housing-code-government-decree-2021 p-50586b24aecd4a95a3122414 (cited by lk-1dd3ba16-2e28-4179-b41f-d13a10535a2a)

```text
§1. De woonmaatschappij vraagt de premie, vermeld in artikel 5.51, aan vóór de bestelling van de werkzaamheden en na de opening van de bieding met het typeformulier dat de VMSW ter beschikking stelt.
De VMSW bezorgt een ontvangstbevestiging binnen een maand na de ontvangst van de aanvraag en controleert of de aanvraag volledig is.
De VMSW rangschikt de premieaanvragen in volgorde van indiening. Aan de eerst gerangschikte aanvragen die volledig zijn, wordt een premie verstrekt.
De VMSW betekent de goedkeuring van het aanvraagdossier aan de woonmaatschappij. Die betekening geldt als belofte voor het verstrekken van de premie. Om de premie te kunnen verkrijgen, mogen de werkzaamheden niet worden besteld vóór de betekening van de goedkeuring van het aanvraagdossier.
```

### flemish-housing-code-government-decree-2021 p-89594eb7f6b7aa1a980a9fe8 (context by lk-1dd3ba16-2e28-4179-b41f-d13a10535a2a)

```text
§2. De eerste schijf van 80% van het premiebedrag wordt als voorschot uitbetaald na de start van de werken, bij de ontvangst van de eerste vorderingsstaat.
Na voltooiing van de werkzaamheden waarvoor een premie aangevraagd is, controleert de VMSW of de premieaanvraag voldoet aan de bij of krachtens dit besluit gestelde voorwaarden. De VMSW kan daarvoor alle nuttig geachte documenten en bewijzen opvragen en een controle ter plaatse verrichten.
De VMSW maakt de afrekening van het premiebedrag op basis van de documenten die de woonmaatschappij heeft bezorgd, vermeld in artikel 5.54.
De VMSW betaalt het saldo van het premiebedrag uit na de eindafrekening.
```

### flemish-materials-decree-2011 p-0a10013468a3d2270fcb8979 (cited by lk-2e5e6485-b5a7-4df9-b55b-1865f640cce7, lk-783f2b62-4941-4511-ad1e-85980b5cb46f)

```text
§ 1. Het is verboden constructies zoals zonnepanelen, overzetdaken en reclamepanelen te bevestigen aan of over:
1° asbesthoudende dak- en gevelbekleding;
2° niet-asbesthoudende dak- en gevelbekleding als daarbij onderliggende asbesthoudende materialen beschadigd worden.
```

### flemish-materials-decree-2011 p-53edace37665231e73ef188a (cited by lk-2e5e6485-b5a7-4df9-b55b-1865f640cce7, lk-783f2b62-4941-4511-ad1e-85980b5cb46f)

```text
§ 2. Het insluiten of bedekken van asbesthoudende materialen is alleen toegestaan als risicobeheersmaatregel of maatregel voor een veilig beheer. Het insluiten of bedekken is enkel toegelaten indien:
1° dit het risico bij de verwijdering van het asbesthoudende materiaal niet vergroot;
2° dit de verwijdering technisch niet bemoeilijkt;
3° het volume asbesthoudende afval bij verwijdering niet vergroot wordt, met uitzondering van een dunne laag aangebracht om het vrijkomen van asbestvezels uit het asbesthoudende materiaal te verhinderen.
In afwijking van het eerste lid is het verboden asbesthoudende dak- en gevelbekleding in te sluiten of te bedekken met andere materialen.
```

### flemish-materials-decree-2011 p-f2742eb930416eb13e0b2686 (context by lk-2e5e6485-b5a7-4df9-b55b-1865f640cce7)

```text
§1. Met behoud van de toepassing van artikel 33/14 beschikt de eigenaar van een toegankelijke constructie met risicobouwjaar uiterlijk op 31 december 2031 over een asbestinventarisattest en indien van toepassing een asbestinventarisattest gemeenschappelijk gebruikte delen.
In afwijking van het eerste lid, beschikt de vereniging van mede-eigenaars van een toegankelijke constructie met risicobouwjaar onder het stelsel van mede-eigendom over een afzonderlijk asbestinventarisattest voor de gemene delen uiterlijk op 31 december 2026.
Met het oog op de realisatie van de beleidsdoelstelling ‘Asbestveilig Vlaanderen 2040’ kan de Vlaamse Regering bepaalde categorieën of onderdelen van toegankelijke constructies met risicobouwjaar uitsluiten van de verplichting, vermeld in het eerste en het tweede lid, als het op basis van hun bouwtechnische karakteristieken niet redelijk of proportioneel is om onder de verplichting te vallen. De Vlaamse Regering kan een uitstel voor een duur van maximaal vier jaar verlenen voor de verplichting, vermeld in het eerste lid, voor bepaalde categorieën van toegankelijke constructies met risicobouwjaar na 1980. De Vlaamse Regering kan de verplichting tot het opstellen en de opmaak van een asbestinventaris om een asbestinventarisattest te bekomen, vermeld in het eerste en tweede lid verder uitwerken. De Vlaamse Regering kan richtlijnen bepalen voor gebouwen en gebouweenheden bij de opmaak van een asbestinventaris. De Vlaamse Regering kan een uitstel verlenen voor een duur van maximaal twee jaar voor de verplichting, vermeld in het tweede lid, voor toegankelijke constructies met risicobouwjaar waar minder dan vijftien woon- eenheden aanwezig zijn.
```

### flemish-materials-decree-2011 p-5c2da223b17177e19e138b40 (context by lk-2e5e6485-b5a7-4df9-b55b-1865f640cce7, lk-783f2b62-4941-4511-ad1e-85980b5cb46f, lk-ada25ef4-a08f-494c-80dc-be2e32dcc419)

```text
§ 8. Vanaf 1 januari 2019 worden de bedragen, vermeld in paragraaf 1, 16°, 16° /1, 17° en 17° /1, en geïndexeerd overeenkomstig de bepalingen van paragraaf 5, met 4 euro per ton verminderd, meer bepaald in de gevallen dat de betreffende afvalstoffen per trein worden aangevoerd. Vanaf 1 januari 2023 wordt in dezelfde gevallen de heffing met 12 euro per ton verminderd. Het bedrag van 12 euro per ton word aangepast aan het indexcijfer van de consumptieprijzen met als basisindex het indexcijfer van de consumptieprijzen van november 2022, basis 1996. Het bedrag wordt jaarlijks automatisch geïndexeerd op 1 januari van elk jaar.
```

### flemish-materials-decree-2011 p-ad1f9981b8ee2565b67030a9 (cited by lk-2e5e6485-b5a7-4df9-b55b-1865f640cce7, lk-783f2b62-4941-4511-ad1e-85980b5cb46f, lk-ada25ef4-a08f-494c-80dc-be2e32dcc419)

```text
§ 1. In dit decreet wordt verstaan onder :
1° afvalstof : elke stof of elk voorwerp waarvan de houder zich ontdoet, voornemens is zich te ontdoen of zich moet ontdoen. Worden niet als afvalstoffen beschouwd :
a) gasvormige effluenten die in de atmosfeer worden uitgestoten, en koolstofdioxide dat wordt afgevangen en getransporteerd met het oog op geologische opslag, en dat geologisch is opgeslagen overeenkomstig het decreet van 8 mei 2009 betreffende de diepe ondergrond, dan wel op grond van artikel 37, tweede lid, van het decreet van 8 mei 2009 betreffende de diepe ondergrond buiten het toepassingsgebied van dit laatstgenoemde decreet valt;
b) dierlijke mest als vermeld in het decreet van 22 december 2006 houdende de bescherming van water tegen de verontreiniging door nitraten uit agrarische bronnen;
c) afvalwater dat voldoet aan de geldende lozingsvoorwaarden zoals opgenomen in, hetzij de omgevingsvergunning van de producent van het afvalwater, hetzij in de van toepassing zijnde algemene of sectorale voorwaarden inzake lozing van dat afvalwater in oppervlaktewater, zoals vermeld in het besluit van de Vlaamse regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, en dat nuttig wordt gebruikt in een productieproces;
d) huishoudelijk en bedrijfsafvalwater dat overeenkomstig de bepalingen van het decreet van 24 januari 1984 inzake het grondwaterbeheer en van het decreet van 25 april 2014 betreffende de omgevingsvergunning indirect wordt geloosd in het grondwater;
e) onuitgegraven bodem, met inbegrip van duurzaam met de bodem verbonden gebouwen;
f) radioactieve afvalstoffen, voor zover ze niet als vrijgegeven afvalstoffen worden beschouwd als vermeld in het samenwerkingsakkoord tussen de federale Staat en de Gewesten van 17 oktober 2002 met betrekking tot het beheer van vrijgegeven afvalstoffen;
g) stoffen die bestemd zijn voor gebruik als voedermiddelen als vermeld in artikel 3, lid 2, g), van verordening (EG) nr. 767/2009 van het Europees Parlement en de Raad van 13 juli 2009 betreffende het in de handel brengen en het gebruik van diervoeders, tot wijziging van Verordening (EG) nr. 1831/2003 van het Europees Parlement en de Raad en tot intrekking van Richtlijn 79/373/EEG van de Raad, Richtlijn 80/511/EEG van de Commissie, Richtlijnen 82/471/EEG, 83/228/EEG, 93/74/EEG, 93/113/EG en 96/25/EG van de Raad en Beschikking 2004/217/EG van de Commissie, en die geen dierlijke bijproducten bevatten of daaruit bestaan;
h) het gebruik van teruggewonnen water waarvoor een toelating voor gebruik werd afgeleverd of waarvoor een melding met aktename gebeurde overeenkomstig het besluit van de Vlaamse regering van 14 juli 2023 houdende reglementering inzake de kwaliteit en de productie, de levering en het gebruik van teruggewonnen water;
i) ongezuiverd afvalwater, uitgezonderd afvalwater van afvalverwerkende activiteiten, dat met het oog op de zuivering en lozing ervan, vervoerd wordt tussen twee bedrijven die behoren tot dezelfde vennootschapsgroep;
j) het al dan niet verontreinigde water dat wordt geloosd in een oppervlaktewater of in de openbare waterzuiveringsstructuur. In deze context wordt de in-situbehandeling, met inbegrip van de ontwatering van het ter plaatse geproduceerde slib, die bedoeld is om dat water in overeenstemming te brengen met de milieuvoorwaarden die gelden voor de lozing, niet als een afvalstoffenverwerking aanzien;
k) bemalingswater zoals gedefinieerd in het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne dat terug in de ondergrond gebracht of nuttig gebruikt wordt overeenkomstig de bepalingen van titel II van VLAREM;
2° afvalstoffenhandelaar : iedere onderneming die als verantwoordelijke optreedt bij het aankopen en vervolgens verkopen van afval, met inbegrip van handelaars die de afvalstoffen niet fysiek in hun bezit hebben;
3° afvalstoffenmakelaar : iedere onderneming die ten behoeve van anderen de verwijdering of de nuttige toepassing van afvalstoffen organiseert, met inbegrip van makelaars die de afvalstoffen niet fysiek in hun bezit hebben;
4° afvalstoffenproducent : elke natuurlijke persoon of rechtspersoon wiens activiteiten afvalstoffen voortbrengen, zijnde de eerste afvalproducent, of eenieder die voorbehandelingen, vermengingen of andere bewerkingen verricht die leiden tot een wijziging in de aard of de samenstelling van die afvalstoffen;
5° afvalstoffenverwerking : nuttige toepassing of verwijdering, met inbegrip van voorbereidende handelingen die aan nuttige toepassing of verwijdering voorafgaan;
5° /1 asbesthoudende materialen:
a) materialen die op basis van voorkennis en een beoordeling met het blote oog of op basis van een geldige monstername en analyse asbest bevatten;
b) asbestverdachte materialen tenzij de afwezigheid van asbest met zekerheid kan worden aangetoond op basis van een geldige monstername en analyse;
```

### flemish-materials-decree-2011 p-38fbca2c18b9de426f196c14 (cited by lk-2e5e6485-b5a7-4df9-b55b-1865f640cce7, lk-783f2b62-4941-4511-ad1e-85980b5cb46f, lk-ada25ef4-a08f-494c-80dc-be2e32dcc419)

```text
5° /2 asbestverdachte materialen: materialen die op basis van voorkennis en een beoordeling met het blote oog mogelijk asbest bevatten;
6° bedrijfsafvalstoffen : afvalstoffen die ontstaan ten gevolge van een industriële, ambachtelijke of wetenschappelijke activiteit, en de afvalstoffen die daarmee gelijkgesteld worden bij een besluit van de Vlaamse Regering;
7° beheren van afvalstoffen : het inzamelen, het tussentijds opslaan en overslaan, het vervoeren, het nuttig toepassen, met inbegrip van sortering, en het verwijderen van afvalstoffen, met inbegrip van het houden van toezicht op die handelingen en het uitvoeren van de nazorg voor de stortplaatsen na sluiting, en met inbegrip van activiteiten van afvalstoffenhandelaars of -makelaars;
8° beste beschikbare technieken: beste beschikbare technieken als vermeld bij of krachtens titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid en het decreet van 25 april 2014 betreffende de omgevingsvergunning;
9° bijzondere afvalstoffen : huishoudelijke, gevaarlijke, bedrijfsafvalstoffen of andere afvalstoffen die wegens hun aard, samenstelling, herkomst of verwerking een bijzondere regeling behoeven. De Vlaamse Regering kan bepalen welke afvalstoffen als bijzondere afvalstoffen worden beschouwd;
9° /1 bioafval: biologisch afbreekbaar tuin-en plantsoenafval, levensmiddelen-en keukenafval van huishoudens, kantoren, restaurants en andere voedingsdiensten, groothandels, kantines, cateringfaciliteiten en winkels, en vergelijkbare afvalstoffen van de levensmiddelenindustrie;
10° de OVAM : de Openbare Vlaamse Afvalstoffenmaatschappij, vermeld in artikel 10.3.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
11° gemengd stedelijk afval : huishoudelijk afval, alsmede bedrijfs-, industrieel en institutioneel afval dat qua aard en samenstelling te vergelijken is met huishoudelijk afval, behoudens de in bijlage van beschikking 2000/532/EG onder 20 01 genoemde fracties die afzonderlijk aan de bron worden ingezameld, en de onder 20 02 van die bijlage genoemde andere afvalstoffen;
12° gescheiden inzameling : de inzameling waarbij een afvalstroom gescheiden wordt naar soort en aard van het afval om een specifieke behandeling te vergemakkelijken;
13° gevaarlijke afvalstoffen : afvalstoffen die een bijzonder gevaar voor de gezondheid van de mens of voor het milieu opleveren of kunnen opleveren of die in speciale inrichtingen verwerkt moeten worden. De Vlaamse Regering bepaalt welke afvalstoffen als gevaarlijke afvalstoffen worden beschouwd overeenkomstig de geldende Europese voorschriften;
14° grondstofverklaring : een verklaring afgeleverd door de Vlaamse overheid waarin wordt gesteld dat een bepaald materiaal niet of niet meer als een afvalstof moet worden beschouwd, eventueel gekoppeld aan een aantal randvoorwaarden;
15° hergebruik : elke handeling waarbij voorwerpen of componenten van voorwerpen die geen afvalstoffen zijn, opnieuw worden gebruikt voor hetzelfde doel als dat waarvoor zij waren bedoeld;
16° houder van afvalstoffen : de afvalstoffenproducent of de natuurlijke persoon of rechtspersoon die de afvalstoffen in zijn bezit heeft;
17° huishoudelijke afvalstoffen : afvalstoffen die ontstaan door de normale werking van een particuliere huishouding en afvalstoffen die daarmee gelijkgesteld worden bij een besluit van de Vlaamse Regering;
18° inzameling : het verzamelen van afvalstoffen, inclusief de voorlopige sortering en de voorlopige opslag van afvalstoffen, om deze daarna te vervoeren naar een afvalverwerkingsinstallatie;
19° levenscyclusdenken : een benadering waarbij wordt gekeken naar de effecten die optreden tijdens de hele levenscyclus van een materiaal;
19° /1 levensmiddelenafval: alle levensmiddelen als vermeld in artikel 2 van verordening (EG) nr. 178/2002 van het Europees Parlement en de Raad van 28 januari 2002 tot vaststelling van de algemene beginselen en voorschriften van de levensmiddelenwetgeving, tot oprichting van een Europese Autoriteit voor voedselveiligheid en tot vaststelling van procedures voor voedselveiligheidsaangelegenheden, die afvalstoffen zijn geworden;
20° lokale besturen : provincies, provinciebedrijven, gemeenten, gemeentebedrijven en intergemeentelijke samenwerkingsverbanden;
21° materiaal : elke stof die wordt of is ontgonnen, gewonnen, geteeld, verwerkt, geproduceerd, verdeeld, in gebruik genomen, afgedankt of opnieuw verwerkt, of elk voorwerp dat wordt geproduceerd, verdeeld, in gebruik genomen, afgedankt of opnieuw gebruikt, inclusief de daaruit ontstane afvalstoffen;
22° materiaalkringloop : het geheel van opeenvolgende handelingen in een levenscyclus of stofstroom, gaande van de ontginning of winning en teelt, over de verwerking, de productie, de distributie, de opslag of overslag, het transport, het gebruik en hergebruik, de afdanking, de verwijdering en het eventueel opnieuw inzetten waarbij een of meer materialen, bedoeld of onbedoeld, worden doorgegeven van de ene fase in de levenscyclus naar een andere;
```

### flemish-materials-decree-2011 p-32df2c1b2328b7b230b4999b (context by lk-2e5e6485-b5a7-4df9-b55b-1865f640cce7, lk-ada25ef4-a08f-494c-80dc-be2e32dcc419)

```text
22° /1 niet-gevaarlijke afvalstof: een afvalstof die geen gevaarlijke afvalstof is;
23° nuttige toepassing : elke handeling met als voornaamste resultaat dat afvalstoffen een nuttig doel dienen door hetzij in de betrokken installatie, hetzij in de ruimere economie andere materialen te vervangen die anders voor een specifieke functie zouden zijn gebruikt, of waardoor de afvalstof voor die functie wordt klaargemaakt, alsook de handelingen die als dusdanig worden bepaald door de Vlaamse Regering;
24° preventie : maatregelen die worden genomen voordat een stof of voorwerp afvalstof is geworden, ter vermindering van :
a) de hoeveelheid afvalstoffen, inclusief via het hergebruik van voorwerpen of de verlenging van de levensduur van voorwerpen;
b) de negatieve gevolgen van de geproduceerde afvalstoffen voor het milieu en de menselijke gezondheid;
c) het gehalte aan schadelijke stoffen in materialen;
25° recyclage : elke nuttige toepassing waardoor afvalstoffen opnieuw worden bewerkt tot producten of stoffen, voor het oorspronkelijke doel of voor een ander doel. Dat omvat het opnieuw bewerken van organisch afval, maar het omvat niet energieterugwinning, noch het opnieuw bewerken tot materialen die bestemd zijn om te worden gebruikt als brandstof of als opvulmateriaal;
25° /1 regeling voor uitgebreide producentenverantwoordelijkheid: een reeks maatregelen die de Vlaamse Regering conform artikel 21 vaststelt om ervoor te zorgen dat producenten van producten de financiële of financiële en organisatorische verantwoordelijkheid dragen voor het beheer van de afvalfase in de levenscyclus van een product;
25° /2 stedelijk afval: gemengd afval en gescheiden ingezameld afval van huishoudens, met inbegrip van papier en karton, glas, metaal, plastic, bioafval, hout, textiel, verpakkingen, afgedankte elektrische en elektronische apparatuur, afgedankte batterijen en accu's, grofvuil, met inbegrip van matrassen en meubels, en gemengd afval en gescheiden ingezameld afval uit andere bronnen dan de voormelde bronnen als de aard en samenstelling van dat afval vergelijkbaar zijn met de aard en samenstelling van afval van huishoudens. Stedelijk afval omvat geen afval van productie, landbouw, bosbouw, visserij, septische tanks en het riolerings- en zuiveringsstelsel, met inbegrip van zuiveringsslib, afgedankte voertuigen of bouw- en sloopafval;
26° verwijdering : iedere handeling die geen nuttige toepassing is, zelfs indien de handeling er in tweede instantie toe leidt dat stoffen of energie worden teruggewonnen, alsook de handelingen die als dusdanig worden bepaald door de Vlaamse Regering;
27° voorbereiding voor hergebruik : elke nuttige toepassing die bestaat uit het controleren, schoonmaken of repareren, waarbij voorwerpen of componenten van voorwerpen die afvalstoffen zijn geworden, worden klaargemaakt zodat ze kunnen worden hergebruikt zonder dat verdere voorbehandeling nodig is.
De definitie, vermeld in het eerste lid, 25° /2, doet geen afbreuk aan de toewijzing van verantwoordelijkheden voor afvalbeheer aan publieke of private actoren.
```

### flemish-materials-decree-2011 p-3a06740228cef90a730b76c8 (context by lk-2e5e6485-b5a7-4df9-b55b-1865f640cce7)

```text
§ 2. Voor de toepassing van afdeling 6 van hoofdstuk 3 wordt verstaan onder:
1° asbest: de vezelachtige silicaten actinoliet, amosiet, anthofylliet, chrysotiel, crocidoliet en tremoliet;
1° /1 asbestveilig: een toestand waarin bij normaal gebruik van de constructie geen blootstellingsrisico's kunnen ontstaan voor mens en milieu doordat:
a) men zich heeft ontdaan van:
1) alle eenvoudig bereikbare hechtgebonden asbesthoudende materialen met niet-laag risico;
2) alle eenvoudig bereikbare niet-hechtgebonden asbesthoudende materialen, met uitzondering van asbesthoudende wandpleister met een laag risico;
3) alle dak- en gevelbekledingen, dakgoten, rookgaskanalen en hemelwaterafvoerkanalen bestaande uit asbestcement als ze zich aan de buitenzijde bevinden;
4) alle eenvoudig bereikbare asbesthoudende materialen die een afvalstof zijn, met uitzondering van uitgegraven of onuitgegraven steenslag, bodemen puinlagen;
5) alle eenvoudig bereikbare asbesthoudende materialen, met uitzondering van asbesthoudende wandpleister, die werden ingesloten of bedekt als risicobeheersmaatregel als vermeld in artikel 33/1, § 2;
b) de resterende asbesthoudende materialen veilig worden beheerd;
1°/3 asbestinventarisattest: attest afgeleverd door de OVAM voor een toegankelijke constructie met risicobouwjaar na het uitvoeren van de asbestinventaris, vermeld in artikel 33/10;
1°/4 asbestinventarisattest gemene delen: afzonderlijk asbestinventarisattest voor de gemene delen bij mede-eigendom van een toegankelijke constructie met risicobouwjaar;
1°/5 asbestinventarisattest gemeenschappelijk gebruikte delen: afzonderlijk asbestinventarisattest bij splitsing van het attest van een toegankelijke constructie met risicobouwjaar die toebehoort aan één eigenaar voor de delen, die gemeenschappelijk gebruikt worden door verschillende gebruikers in de constructie;
2° constructie met risicobouwjaar: de constructie met inbegrip van al wat onroerend is geworden door bestemming of incorporatie, met bouwjaar 2000 of ouder, met uitsluiting van de openbare ondergrondse infrastructuur die bestemd is voor de transit, het transport, de transmissie of de distributie van vaste, vloeibare of gasvormige stoffen, energie of informatie. Een constructie is een gebouw, een bouwwerk, een vaste inrichting, een verharding met uitzondering van steenslag, al dan niet bestaande uit duurzame materialen, in de grond ingebouwd, aan de grond bevestigd of op de grond steunend omwille van de stabiliteit, en bestemd om ter plaatse te blijven staan of liggen, ook al kan het goed uit elkaar genomen worden, verplaatst worden, of is het goed volledig ondergronds;
3° eenvoudig bereikbare asbesthoudende materialen: de asbesthoudende materialen die waar te nemen en weg te nemen zijn zonder de bouwkundige integriteit van een constructie of erfgoedkenmerken van een beschermd onroerend erfgoed aan te tasten binnen de normale beheers- en onderhoudscycli of een vergelijkbare stilstand bij industriële installaties. Asbesthoudende materialen die bedekt zijn door een ander materiaal, met uitzondering van een laag verf, coating, behang, kunststof of textiel, zijn niet eenvoudig bereikbaar, tenzij het bedekkend materiaal kan worden weggenomen zonder het bedekkende materiaal te beschadigen;
4° eigenaar: de volle of blote eigenaar. Wanneer het eigendomsrecht in onverdeeldheid is, wordt elk van de onverdeelde houders van dat recht hoofdelijk en ondeelbaar beschouwd als eigenaar;
4° /1 gebouweenheid: een in functioneel opzicht zelfstandige eenheid binnen een gebouw;
5° hechtgebonden asbesthoudende materialen: asbesthoudende materialen waarin de asbestvezels in oorsprong sterk gebonden zijn door een bindmiddel dat hoofdzakelijk bestaat uit cement, bitumen, mastiek, kunststof of lijm;
5° /1 laag risico: als op basis van de aard, de staat en het voorkomen van de asbesthoudende materialen het weinig waarschijnlijk is dat asbestvezels kunnen vrijkomen;
6° niet-hechtgebonden asbesthoudende materialen: alle asbesthoudende materialen die niet hechtgebonden zijn;
```

### flemish-materials-decree-2011 p-20488a47ae988cacdc628ca9 (cited by lk-2e5e6485-b5a7-4df9-b55b-1865f640cce7)

```text
7° openbare, technische toegankelijke constructie met risicobouwjaar: een voor mensen toegankelijke constructie met risicobouwjaar die van openbaar nut is met hoofdzakelijk technische functie vervat onder kunstwerken en lijninfrastructuur en hun aanhorigheden;
8° overdracht: het onder levenden overdragen van een eigendomsrecht, het onder levenden vestigen of overdragen van een recht van vruchtgebruik, een erfpacht, een opstalrecht of een zakelijk recht van gebruik. Een onteigening en een erfenis worden niet beschouwd als een overdracht;
8° /1 risicobeheersmaatregel: een tijdelijke maatregel die erop gericht is om voor een asbesthoudend materiaal een laag risico te verkrijgen in afwachting van het wegnemen van het asbesthoudende materiaal;
9° toegankelijke constructie met risicobouwjaar: elke constructie met risicobouwjaar die mensen binnen kunnen betreden. Een constructie kan binnen betreden worden als ze minstens bestaat uit een dak dat gedragen wordt door constructie-elementen, en als een mens er normaal in kan staan of lopen;
10° publieke constructie met risicobouwjaar: elke constructie met risicobouwjaar die een publieke organisatie huisvest die aan een groot aantal personen overheidsdiensten verstrekken. Een publieke organisatie is een overheid, een parastatale, of een organisatie die publieke diensten aanbiedt die door een overheid worden verzorgd, uitbesteed of gesubsidieerd;
10° /1 veilig beheer: voor laag risico asbesthoudende materialen maatregelen nemen zodat ze deze status behouden en voor niet eenvoudig bereikbare materialen die een afvalstof zijn alle maatregelen nemen die redelijkerwijs kunnen worden genomen om het gevaar voor de gezondheid van de mens of voor het milieu, meer bepaald het risico voor water, lucht en bodem te voorkomen of zoveel mogelijk te beperken;
11° wooneenheid: een gebouweenheid die over de nodige woonvoorzieningen beschikt om autonoom te kunnen functioneren.
```

### flemish-materials-decree-2011 p-6f5bf045fae89160643411c2 (context by lk-2e5e6485-b5a7-4df9-b55b-1865f640cce7)

```text
§1. De Vlaamse Regering kan eisen dat een grondstofverklaring wordt afgeleverd die aantoont dat aan de voorwaarden en criteria, vermeld in artikel 36, 37 en 39, is voldaan.
De OVAM beslist over de aanvragen voor het afleveren van een grondstofverklaring.
De Vlaamse Regering kan nadere regels vaststellen voor de procedure voor het afleveren van een grondstofverklaring en de voorwaarden van een grondstofverklaring.
```

### flemish-heritage-decree-2013 p-c346ea6f00868d0223edb87c (context by lk-4483fae1-ff83-45e7-ac26-cd2f30a5bf56)

```text
De aanvrager van een omgevingsvergunning voor stedenbouwkundige handelingen met ingreep in de bodem of van een omgevingsvergunning voor het verkavelen van gronden stelt een erkend archeoloog aan in de gevallen, vermeld in artikel 5.4.1 en 5.4.2 om een archeologienota waarvan akte is genomen te verkrijgen.
De archeologienota waarvan akte is genomen of de gemelde archeologienota wordt toegevoegd bij de aanvraag van omgevingsvergunning voor stedenbouwkundige handelingen of de omgevingsvergunning voor het verkavelen van gronden.
Als bij de aanvraag een gemelde archeologienota is toegevoegd, bezorgt de aanvrager de archeologienota waarvan akte is genomen aan de vergunningverlenende overheid voor het verstrijken van de vervaltermijnen, vermeld in artikel 32, § 1, § 2 en § 3, artikel 46, § 1, en artikel 66, § 1, § 2, § 2/1 en § 3, van het decreet van 25 april 2014 betreffende de omgevingsvergunning.
```

### flemish-heritage-decree-2013 p-807c5b5f940d34543805490c (cited by lk-4483fae1-ff83-45e7-ac26-cd2f30a5bf56)

```text
De verlener van de omgevingsvergunning voor stedenbouwkundige handelingen of voor het verkavelen van gronden neemt, behoudens in de gevallen omschreven in artikel 5.4.1, derde lid, en artikel 5.4.2, vierde en vijfde lid, het naleven van de archeologienota waarvan akte is genomen en van dit decreet op als voorwaarde in de vergunning. De werken in de archeologienota waarvan akte is genomen overeenkomstig artikel 5.4.9 en in de nota waarvan akte is genomen overeenkomstig artikel 5.4.17 worden geacht te zijn vergund.
Een afschrift van de stedenbouwkundige vergunning of verkavelingsvergunning of van de omgevingsvergunning voor stedenbouwkundige handelingen of voor het verkavelen van gronden waarin het naleven van de archeologienota waarvan akte is genomen als voorwaarde wordt opgenomen, wordt door de vergunningverlener binnen een ordetermijn van tien dagen en schriftelijk bezorgd aan het agentschap.
De verlener in eerste of laatste administratieve aanleg van de omgevingsvergunning voor stedenbouwkundige handelingen of de omgevingsvergunning voor het verkavelen van gronden kan over een vergunningsaanvraag als vermeld in artikel 5.4.1 en 5.4.2 van dit decreet, waarbij een gemelde archeologienota toegevoegd is, alleen maar een beslissing nemen binnen de vervaltermijnen, vermeld in artikel 32, § 1, § 2 en § 3, artikel 46, § 1, en artikel 66, § 1, § 2, § 2/1 en § 3, van het decreet van 25 april 2014 betreffende de omgevingsvergunning, als de aktename van de gemelde archeologienota bezorgd is door de vergunningsaanvrager voorafgaand aan het verlenen van de vergunning.
```

### flemish-heritage-decree-2013 p-78768a8689465dd99a200a69 (context by lk-4483fae1-ff83-45e7-ac26-cd2f30a5bf56)

```text
Als het onmogelijk of juridisch, economisch of maatschappelijk onwenselijk is om voorafgaand aan het aanvragen van de omgevingsvergunning voor stedenbouwkundige handelingen of voor het verkavelen van gronden een archeologisch vooronderzoek met ingreep in de bodem uit te voeren, meldt de erkende archeoloog de resultaten van het archeologisch vooronderzoek zonder ingreep in de bodem bij het agentschap of in voorkomend geval bij de erkende onroerenderfgoedgemeente in de vorm van een archeologienota overeenkomstig onderafdeling 7 en volgt verder de procedure omschreven in die onderafdeling.
Als de archeologienota betrekking heeft op percelen die op het grondgebied van meerdere gemeenten liggen, meldt de erkende archeoloog de archeologienota aan het agentschap.
```

### flemish-heritage-decree-2013 p-7eebeb96d04eb5f7a421d170 (context by lk-4483fae1-ff83-45e7-ac26-cd2f30a5bf56)

```text
§ 3. Als het agentschap of in voorkomend geval de erkende onroerenderfgoedgemeente het archeologisch vooronderzoek met ingreep in de bodem weigert of er voorwaarden aan koppelt, kan de initiatiefnemer, de door de initiatiefnemer aangestelde erkende archeoloog of het agentschap een georganiseerd administratief beroep instellen bij de Vlaamse Regering. De Vlaamse Regering kan over het beroepschrift advies inwinnen bij de Vlaamse Commissie Onroerend Erfgoed. De Vlaamse Regering bepaalt de nadere regels daarvoor.
```

### flemish-heritage-decree-2013 p-7eabe0505115ef06a717755c (cited by lk-4483fae1-ff83-45e7-ac26-cd2f30a5bf56)

```text
Het agentschap of in voorkomend geval de erkende onroerenderfgoedgemeente gaat na of de gemelde archeologienota in overeenstemming is met de code van goede praktijk, vermeld in artikel 5.3.1. In bevestigend geval neemt het agentschap of in voorkomend geval de erkende onroerenderfgoedgemeente akte van de melding. Als het voorgestelde programma van maatregelen in de gemelde archeologienota geen adequate omgang met het archeologisch erfgoed garandeert of geen nuttige kenniswinst oplevert, neemt het agentschap of de erkende onroerenderfgoedgemeente geen akte van de melding.
Het agentschap of, in voorkomend geval, de erkende onroerenderfgoedgemeente brengt de erkende archeoloog binnen een termijn van vijftien dagen die ingaat op de dag na de dag waarop de melding is ingediend, op de hoogte van de meldingsakte via het daarvoor voorziene digitale platform. De erkende archeoloog brengt de initiatiefnemer schriftelijk op de hoogte van de meldingsakte. Het agentschap of in voorkomend geval de erkende onroerenderfgoedgemeente kan in de meldingsakte voorwaarden opleggen. Als de termijn van vijftien dagen wordt overschreden, wordt het agentschap of in voorkomend geval de erkende onroerenderfgoedgemeente geacht akte te hebben genomen van de archeologienota. De Vlaamse Regering kan daarvoor de nadere regels bepalen.
Als het agentschap of de erkende onroerenderfgoedgemeente van de archeologienota akte neemt, er geen akte van neemt of er voorwaarden aan koppelt, kan de initiatiefnemer, de door de initiatiefnemer aangestelde erkende archeoloog of het agentschap een georganiseerd administratief beroep instellen bij de Vlaamse Regering. De Vlaamse Regering kan over het beroepschrift advies inwinnen bij de Vlaamse Commissie Onroerend Erfgoed. De Vlaamse Regering bepaalt de nadere regels daarvoor.
In voorkomend geval geldt de aktename als toelating voor de in de archeologienota omschreven archeologische opgraving in de mate dat de vergunde werken, vermeld in artikel 5.4.1 en 5.4.2, overeenstemmen met de werken zoals omschreven in de archeologienota waarvan akte is genomen. De Vlaamse Regering kan de nadere regels daarvoor bepalen.
De Vlaamse Regering bepaalt de nadere regels over het verspreiden van de informatie uit de archeologienota waarvan akte is genomen ten aanzien van alle belanghebbenden.
```

### flemish-heritage-decree-2013 p-4abf168ae89e753d7fb1aae8 (context by lk-4483fae1-ff83-45e7-ac26-cd2f30a5bf56)

```text
Het agentschap of in voorkomend geval de erkende onroerenderfgoedgemeente gaat na of de gemelde archeologienota in overeenstemming is met de code van goede praktijk, vermeld in artikel 5.3.1. In bevestigend geval neemt het agentschap of in voorkomend geval de erkende onroerenderfgoedgemeente akte van de melding. Als het voorgestelde programma van maatregelen in de gemelde archeologienota geen adequate omgang met het archeologisch erfgoed garandeert of geen nuttige kenniswinst oplevert, neemt het agentschap of de erkende onroerenderfgoedgemeente geen akte van de melding.
Het agentschap of, in voorkomend geval, de erkende onroerenderfgoedgemeente brengt de erkende archeoloog binnen een termijn van vijftien dagen, die ingaat op de dag na de dag waarop de melding is ingediend, op de hoogte van de meldingsakte via het daarvoor voorziene digitale platform. De erkende archeoloog brengt de initiatiefnemer schriftelijk op de hoogte van de meldingsakte. Het agentschap of in voorkomend geval de erkende onroerenderfgoedgemeente kan in de meldingsakte voorwaarden opleggen. Als de termijn van vijftien dagen wordt overschreden, wordt het agentschap of in voorkomend geval de erkende onroerenderfgoedgemeente geacht akte te hebben genomen van de archeologienota. De Vlaamse Regering kan daarvoor de nadere regels bepalen.
Als het agentschap of de erkende onroerenderfgoedgemeente van de archeologienota akte neemt, er geen akte van neemt of er voorwaarden aan koppelt, kan de initiatiefnemer, de door de initiatiefnemer aangestelde erkende archeoloog of het agentschap een georganiseerd administratief beroep instellen bij de Vlaamse Regering. De Vlaamse Regering kan over het beroepschrift advies inwinnen bij de Vlaamse Commissie Onroerend Erfgoed. De Vlaamse Regering bepaalt de nadere regels daarvoor.
In voorkomend geval geldt de aktename als toelating voor het archeologisch vooronderzoek met ingreep in de bodem. De Vlaamse Regering kan de nadere regels daarvoor bepalen.
```

### flemish-heritage-decree-2013 p-900af9c7c772191bdd534479 (cited by lk-4483fae1-ff83-45e7-ac26-cd2f30a5bf56)

```text
Het agentschap of in voorkomend geval de erkende onroerenderfgoedgemeente gaat na of de gemelde nota in overeenstemming is met de code van goede praktijk, vermeld in artikel 5.3.1. In bevestigend geval neemt het agentschap of in voorkomend geval de erkende onroerenderfgoedgemeente akte van de melding. Als het voorgestelde programma van maatregelen in de gemelde nota geen adequate omgang met het archeologisch erfgoed garandeert of geen nuttige kenniswinst oplevert, neemt het agentschap of de erkende onroerenderfgoedgemeente geen akte van de melding.
Het agentschap of, in voorkomend geval, de erkende onroerenderfgoedgemeente brengt de erkende archeoloog binnen een termijn van vijftien dagen, die ingaat op de dag na de dag waarop de melding is ingediend, op de hoogte van de meldingsakte via het daarvoor voorziene digitale platform. De erkende archeoloog brengt de initiatiefnemer schriftelijk op de hoogte van de meldingsakte. Het agentschap of in voorkomend geval de erkende onroerenderfgoedgemeente kan in de meldingsakte voorwaarden opleggen. Als de termijn van vijftien dagen wordt overschreden, wordt het agentschap of in voorkomend geval de erkende onroerenderfgoedgemeente geacht akte te hebben genomen van de archeologienota. De Vlaamse Regering kan daarvoor de nadere regels bepalen.
Als het agentschap of de erkende onroerenderfgoedgemeente van de nota akte neemt, er geen akte van neemt of er voorwaarden aan koppelt, kan de initiatiefnemer, de door de initiatiefnemer aangestelde erkende archeoloog of het agentschap een georganiseerd administratief beroep instellen bij de Vlaamse Regering. De Vlaamse Regering kan over het beroepschrift advies inwinnen bij de Vlaamse Commissie Onroerend Erfgoed. De Vlaamse Regering bepaalt de nadere regels daarvoor.
In voorkomend geval geldt de aktename als toelating voor de in de nota omschreven archeologische opgraving in de mate dat de vergunde werken, vermeld in artikel 5.4.3, overeenstemmen met de werken zoals omschreven in de nota waarvan akte is genomen. De Vlaamse Regering kan de nadere regels daarvoor bepalen.
De Vlaamse Regering bepaalt de nadere regels over het verspreiden van de informatie uit de nota waarvan akte is genomen ten aanzien van alle belanghebbenden.
```

### flemish-heritage-decree-2013 p-812599f2715b2c889604167c (context by lk-4483fae1-ff83-45e7-ac26-cd2f30a5bf56)

```text
De door de Vlaamse Regering daartoe aangewezen personeelsleden hebben voor het onderzoek naar de erfgoedwaarden toegang tot de archeologische sites, monumenten, cultuurhistorische landschappen en stads- en dorpsgezichten die in aanmerking komen voor bescherming. Tot particuliere woningen en bedrijfslokalen hebben ze evenwel alleen toegang tussen negen uur en eenentwintig uur en met machtiging van de voorzitter van de rechtbank van eerste aanleg of na toestemming van de zakelijkrechthouder en in voorkomend geval de gebruiker.
```

### flemish-materials-decree-2011 p-d8e8a95dbbba338147d70b70 (context by lk-507c593a-bcc8-4ceb-a9f0-cf53aa254fe8)

```text
§ 2. De asbestinventaris bevat minstens:
1° de identificatie van de toegankelijke constructie met risicobouwjaar;
2° een opsomming van de aangetroffen asbesthoudende en asbestverdachte materialen;
3° een aanduiding van de geïnventariseerde asbesthoudende materialen waarvoor conform artikel 33/5 of 33/6 een verwijderingsplicht geldt;
4° een risico-evaluatie van de asbesthoudende materialen;
5° een advies over urgente maatregelen ter remediëring van de vastgestelde acute blootstellingsrisico's, als dat nodig is.
```

### flemish-materials-decree-2011 p-03d61f300d5f95510b8f16e5 (cited by lk-507c593a-bcc8-4ceb-a9f0-cf53aa254fe8)

```text
§ 3. Een asbestinventaris wordt opgemaakt door een asbestdeskundige inventarisatie als vermeld in artikel 33/16, conform een inspectieprotocol asbestinventarisatie.
Als de eigenaar op de hoogte is of behoort te zijn over de aanwezigheid van ingesloten of bedekte asbesthoudende materialen, meldt de eigenaar dat aan de asbestdeskundige inventarisatie bij de opmaak van de asbestinventaris. De eigenaar bezorgt de asbestdeskundige inventarisatie een verklaring op eer niet op de hoogte te zijn of behoort te zijn van ingesloten of bedekte asbesthoudende materialen die niet gemeld werden.
De Vlaamse Regering bepaalt hoe het inspectieprotocol asbestinventarisatie wordt vastgesteld. De Vlaamse Regering kan de verdere inhoud van het inspectieprotocol asbestinventarisatie bepalen. Het inspectieprotocol asbestinventarisatie kan bepalen welke constructies met risicobouwjaar bijkomend deel moeten uitmaken van de asbestinventaris, kan bepaalde constructies met risicobouwjaar of bepaalde materialen uitsluiten van de asbestinventaris en kan de modaliteiten bepalen voor het opmaken van een asbestinventaris per gebouw, gebouweenheid, wooneenheid, gemene delen en gemeenschappelijk gebruikte delen, kan regels vaststellen over de risico-evaluatie en het veilig beheer van asbesthoudende materialen en de modaliteiten voor het bezorgen van informatie over ingesloten of bedekte asbesthoudende materialen aan de asbestdeskundige inventarisatie.
De eigenaar van een toegankelijke constructie met risicobouwjaar stelt zijn eigendom open en toegankelijk opdat de asbestdeskundige inventarisatie veilig een volledige asbestinventaris kan opmaken. Dit recht van toegang moet uitgeoefend worden op een redelijke en proportionele wijze. De Vlaamse Regering kan hiervoor nadere regels bepalen.
De Vlaamse Regering kan bepalen onder welke voorwaarden een interne preventieadviseur of interne milieucoördinator die de werkgever heeft aangesteld, de taken van de asbestdeskundige inventarisatie, vermeld in artikel 33/16, kan vervullen om een asbestinventaris op te maken voor de toegankelijke constructie met risicobouwjaar waar de werkgever werknemers tewerkstelt.
```

### flemish-materials-decree-2011 p-d8bfaa42af3d6895e8bd790d (context by lk-507c593a-bcc8-4ceb-a9f0-cf53aa254fe8)

```text
§ 4. De asbestdeskundige inventarisatie, vermeld in artikel 33/16, geeft de asbestinventaris in een databank asbestinventarisatie in. De asbestdeskundige inventarisatie kan conform de bepalingen van de regelgeving over de bescherming en verwerking van persoonsgegevens hierbij de volgende categorieën van persoonsgegevens verwerken: persoonlijke contactgegevens, woningkenmerken en rijksregisternummer/identificatienummer van de sociale zekerheid. De asbestdeskundige inventarisatie bewaart de persoonlijke contactgegevens en het rijksregisternummer/identificatienummer van de sociale zekerheid uiterlijk tot een geldig asbestinventarisatieattest is afgeleverd conform artikel 33/11.
De databank, vermeld in het eerste lid, wordt beheerd door de OVAM. De OVAM kan in de databank, naast de gegevens, vermeld in paragraaf 2 en in artikel 33/14, § 3, tweede lid, ook conform de bepalingen van de regelgeving over de bescherming en verwerking van persoonsgegevens de volgende categorieën van persoonsgegevens verwerken: persoonlijke contactgegevens, woningkenmerken en rijksregisternummer/identificatienummer van de sociale zekerheid.
Alle persoonsgegevens die de OVAM verkrijgt en verwerkt in het kader van de toepassing van deze afdeling, mogen uitsluitend worden aangewend voor de verwezenlijking van de bepalingen van deze onderafdeling en artikel 12 en de organisatie van het toezicht op en de handhaving van het asbestafbouwbeleid, vermeld in deze onderafdeling en artikel 12.
De persoonlijke contactgegevens en het rijksregisternummer/identificatienummer van de sociale zekerheid die in de databank zijn opgenomen, worden maximaal bewaard tot een overdracht plaatsvindt, overeenkomstig artikel 33/14, § 3.
De OVAM geldt als verwerkingsverantwoordelijke, zoals vermeld in artikel 4, 7°, van de Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van richtlijn 95/46/EG.
De Vlaamse Regering bepaalt welke persoonsgegevens onder de categorieën, vermeld in het eerste en het tweede lid, worden opgenomen in de databank. De Vlaamse Regering bepaalt welke actoren toegang krijgen tot de databank alsook de omvang en de modaliteiten van hun toegangsrechten. De categorie van de betrokken personen zijn de eigenaars van de constructies met risicobouwjaar.
De Vlaamse Regering kan nadere regels vaststellen omtrent het beheer en de verwerking van de gegevens en de persoonsgegevens die in de databank worden opgenomen.
```

### flemish-materials-decree-2011 p-6750b5c8f3566f8848f36b59 (context by lk-783f2b62-4941-4511-ad1e-85980b5cb46f)

```text
...
```

### flemish-vlarel-2010 p-eec6b26d15613f505dd4f0a5 (cited by lk-9a4da931-4426-4ac5-87c2-a235d6236a83)

```text
ART. 58/2. (vanaf 2024-07-01)
Om aangewezen te worden als keuringsinstelling, moet een instelling aan de volgende voorwaarden voldoen :
1° een rechtspersoon zijn;
2° een of meer keurders aanwijzen die aan de volgende voorwaarden voldoen :
a) in geval van een keuringsinstelling als vermeld in artikel 58/1, § 1 : een erkenning als technicus vloeibare brandstof, of gasvormige brandstof als vermeld in artikel 32, § 2, eerste lid, 1°,of 2°, bezitten en beschikken over minstens drie jaar praktijkervaring in de verwarmingssector;
b) in geval van een keuringsinstelling als vermeld in artikel 58/1, § 2 : een erkenning als airco-energiedeskundige als vermeld in artikel 32, § 2, eerste lid, 6°, bezitten;
c) in geval van een keuringsinstelling als vermeld in artikel 58/1, §3: een erkenning als stookolietechnicus als vermeld in artikel 32, §2, eerste lid, 4°, of een erkenning als milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen als vermeld in artikel 6, 1°, a), bezitten;
d) in geval van een keuringsinstelling als vermeld in artikel 58/1, § 4 : een erkenning als koeltechnicus als vermeld in artikel 32, § 2, eerste lid, 7°, van categorie I bezitten en beschikken over minstens drie jaar praktijkervaring in de koelsector;
3° in geval van een keuringsinstelling als vermeld in artikel 58/1, § 1, voor de activiteiten, vermeld in artikel 58/1, § 1, eerste lid, of in geval van een keuringsinstelling als vermeld in artikel 58/1, § 2, voor de activiteiten, vermeld in artikel 58/1, § 2, eerste lid, of in geval van een keuringsinstelling als vermeld in artikel 58/1, §3, voor de activiteiten, vermeld in artikel 58/1, §3, of in geval van een keuringsinstelling als vermeld in artikel 58/1, § 4, voor de activiteiten, vermeld in artikel 58/1, § 4, geaccrediteerd zijn als keuringsinstelling van het type A op basis van de criteria van de norm ISO/IEC 17020, hetzij een bewijs leveren dat een aanvraag om die accreditatie te verkrijgen, aanvaard is door BELAC of een gelijkwaardig accreditatiesysteem.
de bevoegde afdeling wijst een keuringsinstelling aan voor een periode van maximaal vier jaar.
Art. (vanaf 2024-07-01)
...
Art. (vanaf 2024-07-01)
De technische opleiding vloeibare brandstof omvat 24 uur theorie en 44 uur praktijk met betrekking tot de centrale stooktoestellen, gevoed met vloeibare brandstof, waarbij het totale aantal te besteden lesuren als richtwaarde geldt.
Het programma omvat minstens de volgende leerstof :
1° de kenmerken van de stookoliën;
2° toegepaste elektriciteit voor verwarmingstechnieken;
3° de technologie en de uitrusting van stookketels;
4° de verschillende types van oliebranders;
5° de onderdelen van een oliebrander;
```

### flemish-vlarel-2010 p-1921b3b3cb2c3beb7a945231 (cited by lk-9a4da931-4426-4ac5-87c2-a235d6236a83)

```text
6° de compatibiliteit stookketel-brander;
7° de regelings- en de veiligheidsapparatuur;
8° de afstelling van de oliebrander;
9° de reparatie en het ontstoren van stookketels, branders;
10° het reinigen van stookketels en branders;
11° de verbranding van stookolie;
12° de warmtetransmissie;
13° de verbrandingscontrole;
14° de schoorsteen;
15° het nazicht en het vegen van de schoorsteen;
16° de inrichting en de verluchting van het stooklokaal;
17° de werking, het gebruik, de controle en het onderhoud van de meetapparatuur, vereist voor het uitvoeren van de controleproeven met betrekking tot de goede werking;
18° de rol van de erkende technicus vloeibare brandstof;
19° het invullen van het reinigingsattest en het verbrandingsattest;
20° het opmaken/invullen van een keuringsrapport;
21° de reglementering over het opslaan van de brandstof;
22° elementen van rationeel energiegebruik en energiebesparing bij verwarming met vloeibare brandstof;
23° milieuaspecten, verbonden aan verwarming met vloeibare brandstof;
24° ...;
25° de aanwezigheid van asbesthoudend materiaal in en rond stookketels en rond verwarmingsbuizen : wat is asbest, de gezondheidsrisico's van asbest, het voorkomen in en rond stookketels en rond verwarmingsbuizen, hoe herkennen, wat te doen bij aantreffen, de noodzaak van bewerken en afbraak van asbesthoudend materiaal in en rond stookketels en rond verwarmingsbuizen, persoonlijke beschermingsmiddelen en nuttige websites met betrekking tot asbest.
```

### flemish-vlarel-2010 p-62024b489daedb4a09c78691 (cited by lk-9a4da931-4426-4ac5-87c2-a235d6236a83)

```text
Art. (vanaf 2024-07-01)
De technische opleiding gasvormige brandstof, module GI, omvat 96 uur met betrekking tot gastoestellen aangesloten als type B of type C, waarbij het totale aantal te besteden lesuren en, in voorkomend geval, het aantal te besteden lesuren per programmaonderdeel als richtwaarden gelden. Het programma bestaat uit de volgende onderdelen (niet limitatief) :
1° inleiding - doelstelling;
2° eenheden, grootheden en symbolen (4 uur) :
a) druk, temperatuur, dichtheid, debiet;
b) k.o.w., k.b.w., verbrandingswaarde;
c) wobbe-index;
d) dauwpunt, kookpunt;
e) dampspanning;
3° reglementering (5 uur) :
a) Europese normen;
b) Belgische normen (NBN D51-003, NBN B61-001 en PR NBN B61-002);
c) rol van de erkende technicus gasvormige brandstof niveau GI;
d) veiligheidsvoorschriften;
4° technologie (34 uur) :
a) kennis van de gassoorten;
b) de verbranding van gas - verbrandingsproducten - milieubelastende rookgassen;
c) het verbrandingsrendement;
d) bouw en werking van atmosferische gastoestellen;
e) bouw en werking van gasunits;
```

### flemish-vlarel-2010 p-b814c505a155fb26bf559d29 (cited by lk-9a4da931-4426-4ac5-87c2-a235d6236a83)

```text
f) branderautomaten;
g) gas- en luchtdrukmetingen;
h) verhoudingsregelaar gas/lucht;
5° inrichting van de stookplaats : 8 uur :
a) verluchting van de stookplaats;
b) afvoer van de rookgassen;
c) de aanwezigheid van asbesthoudend materiaal in en rond stookketels en rond verwarmingsbuizen : wat is asbest, de gezondheidsrisico's van asbest, het voorkomen in en rond stookketels en rond verwarmingsbuizen, hoe herkennen, wat te doen bij aantreffen, de noodzaak van bewerken en afbraak van asbesthoudend materiaal in en rond stookketels en rond verwarmingsbuizen, persoonlijke beschermingsmiddelen en nuttige websites met betrekking tot asbest;
6° toestelleer (6 uur) :
a) toegestane materialen;
b) toegestane gassen;
c) dichtheid van een gastoestel;
d) aflezen van het gasdebiet;
e) meten van de gasdruk;
7° regelingen (4 uur) :
a) thermostaten;
b) ketelapparatuur;
c) thermische terugslagbeveiliging;
d) atmosferische beveiliging;
e) ionisatiebeveiliging;
f) pressostaten;
```

### flemish-vlarel-2010 p-bc89f6459e3f72dfe019f4ab (context by lk-9a4da931-4426-4ac5-87c2-a235d6236a83)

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

### flemish-vlarel-2010 p-51b97d46d0a78c39a0e3e32e (context by lk-9a4da931-4426-4ac5-87c2-a235d6236a83)

```text
§ 4. de bevoegde afdeling kan een koelinstallatie, een warmtepomp of een koeleenheid op koelwagens en koelaanhangwagens die door een erkende koeltechnicus of een erkend koeltechnisch bedrijf geïnstalleerd, onderhouden, gerepareerd of buiten dienst gesteld werd, die door een erkende koeltechnicus gecontroleerd werd op lekkage of waaruit gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen werden teruggewonnen door een erkende koeltechnicus als vermeld in artikel 4.4.8.4, artikel 5.2.2.5.2, § 9, artikel 5.16.3.3, § 1bis, artikel 6.8.1.1 of artikel 6.8.6.1 van titel II van het VLAREM, op ieder moment onderwerpen aan een controle door een keuringsinstelling die aangewezen is door de bevoegde afdeling. Bovendien kan de bevoegde afdeling het gebruik van de erkenning als koeltechnicus of als koeltechnisch bedrijf onderwerpen aan een controle door een keuringsinstelling die aangewezen is door de bevoegde afdeling.
```

### flemish-materials-decree-2011 p-fdb7bda90f0afd18a1d9ff4b (context by lk-ada25ef4-a08f-494c-80dc-be2e32dcc419)

```text
§ 3. De natuurlijke persoon of rechtspersoon die afvalstoffen beheert, is verplicht alle maatregelen te nemen die redelijkerwijs kunnen worden genomen om gevaar voor de gezondheid van de mens of voor het milieu, meer bepaald risico voor water, lucht, bodem, fauna en flora, geluids- of geurhinder, schade aan natuur- en landschapsschoon te voorkomen of zoveel mogelijk te beperken.
De Vlaamse Regering kan die maatregelen nader omschrijven.
```

### flemish-materials-decree-2011 p-6045dc1b167827d842be17bc (cited by lk-ada25ef4-a08f-494c-80dc-be2e32dcc419)

```text
§ 4. De natuurlijke persoon of rechtspersoon die asbesthoudende materialen beheert, is verplicht alle maatregelen te nemen die redelijkerwijs kunnen worden genomen om het gevaar voor de gezondheid van de mens of voor het milieu, meer bepaald het risico voor water, lucht en bodem te voorkomen of zoveel mogelijk te beperken.
De Vlaamse Regering kan de maatregelen, vermeld in het eerste lid, nader omschrijven.
```

### flemish-materials-decree-2011 p-37b0d7ae9d0766fd91440178 (context by lk-ada25ef4-a08f-494c-80dc-be2e32dcc419)

```text
§ 1. Om preventie, hergebruik, recyclage en andere nuttige toepassingen van afvalstoffen te stimuleren kan de Vlaamse Regering maatregelen nemen om ervoor te zorgen dat iedere natuurlijke persoon of rechtspersoon die beroepsmatig producten ontwikkelt, vervaardigt, behandelt, verwerkt, verkoopt, invoert of de verkoop faciliteert (producent van het product), een uitgebreide producentenverantwoordelijkheid draagt.
De maatregelen, vermeld in het eerste lid, kunnen bestaan uit het opleggen van regels en verplichtingen aan de natuurlijke personen en rechtspersonen, vermeld in het eerste lid, en hebben betrekking op :
1° het volledig of gedeeltelijk verantwoordelijk stellen voor de organisatie van de inzameling van de afvalstoffen die voortkomen uit producten die ze op de markt gebracht hebben;
2° het verplicht doen aanvaarden van die afvalstoffen;
3° het volledig of gedeeltelijk verantwoordelijk stellen voor het daaropvolgende beheer van die afvalstoffen;
4° conform artikel 10 de financiële verantwoordelijkheid toewijzen voor het beheer van de afvalstoffen die voortkomen uit producten die ze op de markt gebracht hebben;
5° het verstrekken van openbaar beschikbare informatie over milieuverantwoord productgebruik en over de mate waarin en de manier waarop het product herbruikbaar en recycleerbaar is.
Als de maatregelen, vermeld in het eerste lid, bestaan uit het opzetten van regelingen voor uitgebreide producentenverantwoordelijkheid, zijn de vereisten, vermeld in artikel 21/1, van toepassing. De Vlaamse Regering kan besluiten dat producenten die uit eigen beweging financiële of financiële en organisatorische verantwoordelijkheden voor het beheer van de afvalfase in de levenscyclus van een product op zich nemen, sommige of alle vereisten, vermeld in artikel 21/1, moeten toepassen.
De maatregelen, vermeld in het eerste lid, kunnen ook maatregelen zijn die stimuleren om producten in die mate te ontwerpen dat de milieueffecten en de afvalproductie zowel bij de vervaardiging als bij het latere gebruik van de producten worden verminderd, en om ervoor te zorgen dat de producten die afval zijn geworden, nuttig worden toegepast en verwijderd als vermeld in artikel 4. Dergelijke maatregelen kunnen onder meer het ontwikkelen, vervaardigen en in de handel brengen aanmoedigen van producten en componenten van producten die:
a) geschikt zijn voor meervoudig gebruik;
b) gerecycleerde materialen bevatten;
c) technisch duurzaam en gemakkelijk te repareren zijn, zowel naar praktische mogelijkheden als naar betaalbaarheid ten opzichte van de aanschaf van een nieuw toestel;
d) zodra ze afval zijn geworden, geschikt zijn voor de voorbereiding voor hergebruik en functionele hoogwaardige recycling om een juiste toepassing van de afvalstoffenhiërarchie mogelijk te maken.
Bij de maatregelen, vermeld in het eerste lid, wordt rekening gehouden met de effecten van producten gedurende hun volledige levenscyclus, met de afvalhiërarchie en, in voorkomend geval, met het potentieel voor meervoudige recyclage, andere nuttige toepassingen en milieuverantwoorde verwijdering.
```

