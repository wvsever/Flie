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
  "seconds": 12.0,
  "detail": "run by the remote factory executor at 931d47493dffaf51f3b370867667dd8e27bf4a8d"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.9,
  "detail": "run by the remote factory executor at 931d47493dffaf51f3b370867667dd8e27bf4a8d"
 }
]
```

## lk-e45f43dc-080a-4a46-acfc-40f416723c85

- inputSha256: `4c21e52561f2117fc1adc1f93600ef2cda881f32bbab7ba75db8aa342b3bdb58`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-78eef66e950c559626319777 (context), fire-safety-royal-decree-1994/p-c9132d78cf8069fe6fb3f442 (cited), fire-safety-royal-decree-1994/p-8ae280be87ceb59a7c68ba7c (cited), fire-safety-royal-decree-1994/p-b9dca0cac0892553208bed84 (context), fire-safety-royal-decree-1994/p-3263ada213a4e01118f846d1 (cited), fire-safety-royal-decree-1994/p-2b875e301a928e0600cc0a97 (context), fire-safety-royal-decree-1994/p-097bcd5d7ec882c4a7d2202b (cited), fire-safety-royal-decree-1994/p-3ef6aee48e5bf3bcc7717fc2 (cited), fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (context), fire-safety-royal-decree-1994/p-91b384087c9ead6fedf813f5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e45f43dc-080a-4a46-acfc-40f416723c85","kind":"obligation","title":"Large solid-fuel storage fire and explosion protections","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-c9132d78cf8069fe6fb3f442","quote":"In brandstofopslagruimtes waarvan de capaciteit zodanig is dat de totale brandlast van de brandstofopslagruimte groter is dan 187,5 GJ :"},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-c9132d78cf8069fe6fb3f442","quote":"- moeten de toestellen minstens van categorie 3 zijn (toestellen die ontworpen zijn om een normaal beschermingsniveau te bieden in een omgeving die weinig waarschijnlijk explosief is en waar een dergelijk gevaar van korte duur is) overeenkomstig de ATEX-reglementering;"},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-c9132d78cf8069fe6fb3f442","quote":"- moeten de elektrische toestellen minstens IP 54 zijn."},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-c9132d78cf8069fe6fb3f442","quote":"Bovendien, moeten deze brandstofopslagruimtes toegankelijk zijn om de brandweer in staat te stellen tussen te komen en de brandstof af te voeren nadat de brand is geblust."},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3263ada213a4e01118f846d1","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de stookafdelingen bedoeld in het punt 5.1.2.2 van de bijlagen 2/1, 3/1 en 4/1 van dit besluit."},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-8ae280be87ceb59a7c68ba7c","quote":"Voor de gebouwen waarvoor de aanvraag voor de bouw werd ingediend vóór 1 juli 2022, gelden de volgende afwijkende bepalingen:"},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-097bcd5d7ec882c4a7d2202b","quote":"- Punten 4.5.2.2, 4.6.2, 4.6.3 en 4.7: Niet van toepassing."},{"id":"e8","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de op te richten gebouwen;"},{"id":"e9","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de uitbreidingen aan bestaande gebouwen maar beperkt tot het gedeelte van de uitbreiding."},{"id":"e10","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"De basisnormen zijn niet van toepassing op bestaande gebouwen."},{"id":"e11","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de hoge en middelhoge gebouwen waarvoor de bouwaanvraag werd ingediend vóór 26 mei 1995;"},{"id":"e12","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de lage gebouwen waarvoor de bouwaanvraag werd ingediend vóór 1 januari 1998."},{"id":"e13","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"(5)<KB 2022-05-20/16, art. 52, 010; Inwerkingtreding : 01-07-2022>"}],"actor":{"text":"Not named in the text; the requirement concerns large fuel storage rooms.","evidenceIds":["e1"]},"action":{"text":"The appliances are at least of category 3 under the ATEX rules, the electrical appliances have at least degree of protection IP 54, and the fuel storage rooms are accessible so that the fire service can intervene and remove the fuel after the fire is extinguished.","evidenceIds":["e2","e3","e4"]},"conditions":[{"text":"Applies only to heating departments referred to in point 5.1.2.2 of annexes 2/1, 3/1 and 4/1 (annex 7, point 4.2); that point is archived only as an image, so which installations it covers stays unknown. Point 4.2 does not refer to industrial buildings under annex 6.","evidenceIds":["e5"]},{"text":"The annexes apply only to buildings to be constructed and to extensions of existing buildings, limited to the extension (art. 1); they do not apply to existing buildings, that is high and medium-high buildings whose building application was submitted before 26 May 1995 and low buildings whose building application was submitted before 1 January 1998.","evidenceIds":["e8","e9","e10","e11","e12"]},{"text":"The capacity of the fuel storage room is such that its total fire load exceeds 187.5 GJ.","evidenceIds":["e1"]}],"exceptions":[{"text":"Point 4.6.3 does not apply to buildings whose building application was submitted before 1 July 2022 (point 4.9).","evidenceIds":["e6","e7"]}],"timing":[{"text":"Chapter 4 of annex 7 was inserted by the royal decree of 20 May 2022 (art. 52), in force from 1 July 2022; point 4.9 sets the derogations for buildings whose building application was submitted before that date.","evidenceIds":["e13"]}],"quantities":[{"text":"Fire load strictly greater than 187.5 GJ; ATEX category at least 3; IP 54 at least.","evidenceIds":["e1","e2","e3"]}],"limitations":["Point 4.6.3.2 and 4.9; verify ATEX rules, fire-load calculation and annex scope.","Annexes 1, 2/1, 3/1 and 4/1 are archived only as images, so the content of point 5.1.2.2 and the definitions of heating department (stookafdeling), boiler room (stooklokaal) and fuel storage room are UNKNOWN here. The royal decree of 20 May 2022 is not archived; its date of effect rests on the consolidation footnote. Regional rules may add requirements.","Archived text only. Verify authentic publication, applicable version, building and permit classification, referenced standards and other derogations. Not an executable rule; empty arrays do not establish absence of conditions or exceptions.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from fire-safety-royal-decree-1994 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: scope of chapter 4 (point 4.2, art. 1 and the start on 1 July 2022) is stated as conditions and timing, and each claim cites only the quotations that support it."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-01","evidenceIds":["e13"],"note":"Annex 7, chapter 4, of the Royal Decree of 7 July 1994 was inserted by art. 52 of the Royal Decree of 20 May 2022, in force 1 July 2022. For buildings with a permit application before that date point 4.9 of the chapter has derogations. The amending decrees and their transitional rules are not archived, so whether buildings with an earlier permit application keep the older text is not shown here."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f1ac4a9e-1955-4501-b2cd-4af16779f706

- inputSha256: `97605b79c89ab43a2303ec1fbecf9ac411649d51706341d6ba00e0dde4df9673`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-b9dca0cac0892553208bed84 (context), fire-safety-royal-decree-1994/p-3263ada213a4e01118f846d1 (cited), fire-safety-royal-decree-1994/p-2b875e301a928e0600cc0a97 (context), fire-safety-royal-decree-1994/p-78eef66e950c559626319777 (cited), fire-safety-royal-decree-1994/p-c9132d78cf8069fe6fb3f442 (cited), fire-safety-royal-decree-1994/p-8ae280be87ceb59a7c68ba7c (cited), fire-safety-royal-decree-1994/p-097bcd5d7ec882c4a7d2202b (cited), fire-safety-royal-decree-1994/p-3ef6aee48e5bf3bcc7717fc2 (cited), fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (context), fire-safety-royal-decree-1994/p-91b384087c9ead6fedf813f5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f1ac4a9e-1955-4501-b2cd-4af16779f706","kind":"prohibition","title":"Permitted fuel storage room equipment","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3263ada213a4e01118f846d1","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de stookafdelingen bedoeld in het punt 5.1.2.2 van de bijlagen 2/1, 3/1 en 4/1 van dit besluit."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-78eef66e950c559626319777","quote":"4.6 Brandstofopslagruimtes"},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-78eef66e950c559626319777","quote":"Alleen de volgende uitrustingen zijn toegelaten in de brandstofopslagruimtes:"},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-78eef66e950c559626319777","quote":"- uitrustingen voor de opslag of het vervoer van brandstoffen;"},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-78eef66e950c559626319777","quote":"- taakgerichte uitrustingen, zoals kunstlicht en gasmeter, en de veiligheidsuitrustingen, zoals de brandbestrijdingsmiddelen, die enkel de stookafdeling bedienen;"},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-c9132d78cf8069fe6fb3f442","quote":"- ventilatie-uitrustingen die enkel de stookafdeling bedienen."},{"id":"e8","sourceId":"fire-safety-royal-decree-1994","passageId":"p-8ae280be87ceb59a7c68ba7c","quote":"Voor de gebouwen waarvoor de aanvraag voor de bouw werd ingediend vóór 1 juli 2022, gelden de volgende afwijkende bepalingen:"},{"id":"e9","sourceId":"fire-safety-royal-decree-1994","passageId":"p-097bcd5d7ec882c4a7d2202b","quote":"- Punten 4.5.1 en 4.6.1: Niet van toepassing op uitrustingen die vóór 1 juli 2022 zijn geïnstalleerd;"},{"id":"e10","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de op te richten gebouwen;"},{"id":"e11","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de uitbreidingen aan bestaande gebouwen maar beperkt tot het gedeelte van de uitbreiding."},{"id":"e12","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"De basisnormen zijn niet van toepassing op bestaande gebouwen."},{"id":"e13","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de hoge en middelhoge gebouwen waarvoor de bouwaanvraag werd ingediend vóór 26 mei 1995;"},{"id":"e14","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de lage gebouwen waarvoor de bouwaanvraag werd ingediend vóór 1 januari 1998."},{"id":"e15","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"(5)<KB 2022-05-20/16, art. 52, 010; Inwerkingtreding : 01-07-2022>"}],"actor":{"text":"Not named in the text.","evidenceIds":["e4"]},"action":{"text":"Only these pieces of equipment are allowed in fuel storage rooms: equipment for storing or transporting fuels; functional equipment (such as artificial light and a gas meter) and safety equipment (such as firefighting equipment) that serves only the heating department; and ventilation equipment that serves only the heating department.","evidenceIds":["e4","e5","e6","e7"]},"conditions":[{"text":"Applies only to heating departments referred to in point 5.1.2.2 of annexes 2/1, 3/1 and 4/1 (annex 7, point 4.2); that point is archived only as an image, so which installations it covers stays unknown. Point 4.2 does not refer to industrial buildings under annex 6.","evidenceIds":["e1"]},{"text":"The annexes apply only to buildings to be constructed and to extensions of existing buildings, limited to the extension (art. 1); they do not apply to existing buildings, that is high and medium-high buildings whose building application was submitted before 26 May 1995 and low buildings whose building application was submitted before 1 January 1998.","evidenceIds":["e10","e11","e12","e13","e14"]},{"text":"The room is a fuel storage room (point 4.6).","evidenceIds":["e2"]}],"exceptions":[{"text":"For buildings whose building application was submitted before 1 July 2022, point 4.6.1 does not apply to equipment installed before that date (point 4.9).","evidenceIds":["e8","e9"]}],"timing":[{"text":"Chapter 4 of annex 7 was inserted by the royal decree of 20 May 2022 (art. 52), in force from 1 July 2022; point 4.9 sets the derogations for buildings whose building application was submitted before that date.","evidenceIds":["e15"]}],"limitations":["Point 4.6.1; verify annex scope and exact permitted categories.","Annexes 1, 2/1, 3/1 and 4/1 are archived only as images, so the content of point 5.1.2.2 and the definitions of heating department (stookafdeling), boiler room (stooklokaal) and fuel storage room are UNKNOWN here. The royal decree of 20 May 2022 is not archived; its date of effect rests on the consolidation footnote. Regional rules may add requirements.","Archived wording only; verify authentic publication, applicable version, building and annex classification, project dates and cross-referenced standards. Not an executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from fire-safety-royal-decree-1994 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: scope of chapter 4 (point 4.2, art. 1 and the start on 1 July 2022) is stated as conditions and timing, and each claim cites only the quotations that support it."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-01","evidenceIds":["e15"],"note":"Annex 7, chapter 4, of the Royal Decree of 7 July 1994 was inserted by art. 52 of the Royal Decree of 20 May 2022, in force 1 July 2022. For buildings with a permit application before that date point 4.9 of the chapter has derogations. The amending decrees and their transitional rules are not archived, so whether buildings with an earlier permit application keep the older text is not shown here."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f2b2085d-ecde-4e66-bf19-d4a97bd4a8ee

- inputSha256: `51022c1abf59ebb2201d8ef8ca76bb27ad5f99535f56f3981d3b2f9cdbe08054`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-b9dca0cac0892553208bed84 (context), fire-safety-royal-decree-1994/p-3263ada213a4e01118f846d1 (cited), fire-safety-royal-decree-1994/p-2b875e301a928e0600cc0a97 (cited), fire-safety-royal-decree-1994/p-78eef66e950c559626319777 (cited), fire-safety-royal-decree-1994/p-c9132d78cf8069fe6fb3f442 (context), fire-safety-royal-decree-1994/p-8ae280be87ceb59a7c68ba7c (cited), fire-safety-royal-decree-1994/p-097bcd5d7ec882c4a7d2202b (cited), fire-safety-royal-decree-1994/p-3ef6aee48e5bf3bcc7717fc2 (cited), fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (context), fire-safety-royal-decree-1994/p-91b384087c9ead6fedf813f5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f2b2085d-ecde-4e66-bf19-d4a97bd4a8ee","kind":"obligation","title":"Gas heavier than air boiler-room ventilation placement","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3263ada213a4e01118f846d1","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de stookafdelingen bedoeld in het punt 5.1.2.2 van de bijlagen 2/1, 3/1 en 4/1 van dit besluit."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-2b875e301a928e0600cc0a97","quote":"4.5 Stooklokalen met verbrandingstoestellen met een gecumuleerd verbrandingsdebiet groter dan of gelijk aan 75 kW"},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-2b875e301a928e0600cc0a97","quote":"4.5.2 Stooklokalen die gevoed worden met gasvormige brandstof"},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-2b875e301a928e0600cc0a97","quote":"4.5.2.2 Het stooklokaal is voorzien van twee verluchtingsopeningen, één bovenaan, de andere onderaan, elk met een doorsnede van minstens 4 dm2. Deze verluchtingsopeningen verbinden het stooklokaal met de open lucht, hetzij rechtstreeks, hetzij via een kanaalstelsel. Bovendien:"},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-78eef66e950c559626319777","quote":"- als de brandstof zwaarder is dan lucht:"},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-78eef66e950c559626319777","quote":"- bevindt de bovenrand van de bovenste verluchtingsopening zich op minder dan 30 cm van het hoogste punt van het stooklokaal;"},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-78eef66e950c559626319777","quote":"- bevindt de onderrand van de onderste verluchtingsopening zich gelijk met de vloer van het stooklokaal;"},{"id":"e8","sourceId":"fire-safety-royal-decree-1994","passageId":"p-78eef66e950c559626319777","quote":"- mag het kanaal of het kanaalstelsel van de onderste verluchtingsopening die het stooklokaal met de buitenlucht verbindt, geen opwaartse helling hebben;"},{"id":"e9","sourceId":"fire-safety-royal-decree-1994","passageId":"p-78eef66e950c559626319777","quote":"- mogen de vloeren van de lokalen die aan het stooklokaal grenzen en daarmee in verbinding staan, zich niet op een lager peil dan dat van de vloer van het stooklokaal bevinden."},{"id":"e10","sourceId":"fire-safety-royal-decree-1994","passageId":"p-8ae280be87ceb59a7c68ba7c","quote":"Voor de gebouwen waarvoor de aanvraag voor de bouw werd ingediend vóór 1 juli 2022, gelden de volgende afwijkende bepalingen:"},{"id":"e11","sourceId":"fire-safety-royal-decree-1994","passageId":"p-097bcd5d7ec882c4a7d2202b","quote":"- Punten 4.5.2.2, 4.6.2, 4.6.3 en 4.7: Niet van toepassing.]5"},{"id":"e12","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de op te richten gebouwen;"},{"id":"e13","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de uitbreidingen aan bestaande gebouwen maar beperkt tot het gedeelte van de uitbreiding."},{"id":"e14","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"De basisnormen zijn niet van toepassing op bestaande gebouwen."},{"id":"e15","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de hoge en middelhoge gebouwen waarvoor de bouwaanvraag werd ingediend vóór 26 mei 1995;"},{"id":"e16","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de lage gebouwen waarvoor de bouwaanvraag werd ingediend vóór 1 januari 1998."},{"id":"e17","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"(5)<KB 2022-05-20/16, art. 52, 010; Inwerkingtreding : 01-07-2022>"}],"actor":{"text":"Not named in the text; the requirement concerns the ventilation openings of a gas-fuelled boiler room and the floors of adjoining rooms.","evidenceIds":["e4","e9"]},"action":{"text":"The upper edge of the upper ventilation opening is less than 30 cm from the highest point of the boiler room, and the lower edge of the lower opening is level with its floor. The duct or duct system that connects the lower opening to the outside air may not slope upward. The floors of rooms that adjoin and communicate with the boiler room may not lie lower than the boiler room floor.","evidenceIds":["e5","e6","e7","e8","e9"]},"conditions":[{"text":"Applies only to heating departments referred to in point 5.1.2.2 of annexes 2/1, 3/1 and 4/1 (annex 7, point 4.2); that point is archived only as an image, so which installations it covers stays unknown. Point 4.2 does not refer to industrial buildings under annex 6.","evidenceIds":["e1"]},{"text":"The annexes apply only to buildings to be constructed and to extensions of existing buildings, limited to the extension (art. 1); they do not apply to existing buildings, that is high and medium-high buildings whose building application was submitted before 26 May 1995 and low buildings whose building application was submitted before 1 January 1998.","evidenceIds":["e12","e13","e14","e15","e16"]},{"text":"The boiler room contains combustion appliances with a cumulative combustion input of at least 75 kW (point 4.5).","evidenceIds":["e2"]},{"text":"The boiler room is supplied with gaseous fuel (point 4.5.2).","evidenceIds":["e3"]},{"text":"The fuel is heavier than air.","evidenceIds":["e5"]}],"exceptions":[{"text":"Point 4.5.2.2 does not apply to buildings whose building application was submitted before 1 July 2022 (point 4.9).","evidenceIds":["e10","e11"]}],"timing":[{"text":"Chapter 4 of annex 7 was inserted by the royal decree of 20 May 2022 (art. 52), in force from 1 July 2022; point 4.9 sets the derogations for buildings whose building application was submitted before that date.","evidenceIds":["e17"]}],"quantities":[{"text":"Distance of the upper edge: strictly less than 30 cm.","evidenceIds":["e6"]},{"text":"Each opening has a cross-section of at least 4 dm².","evidenceIds":["e4"]}],"limitations":["Point 4.5.2.2; verify fuel density and adjoining-room arrangement.","Annexes 1, 2/1, 3/1 and 4/1 are archived only as images, so the content of point 5.1.2.2 and the definitions of heating department (stookafdeling), boiler room (stooklokaal) and fuel storage room are UNKNOWN here. The royal decree of 20 May 2022 is not archived; its date of effect rests on the consolidation footnote. Regional rules may add requirements.","Archived wording only; verify authentic publication, applicable version, building and annex classification, project dates and cross-referenced standards. Not an executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from fire-safety-royal-decree-1994 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: scope of chapter 4 (point 4.2, art. 1 and the start on 1 July 2022) is stated as conditions and timing, and each claim cites only the quotations that support it."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-01","evidenceIds":["e17"],"note":"Annex 7, chapter 4, of the Royal Decree of 7 July 1994 was inserted by art. 52 of the Royal Decree of 20 May 2022, in force 1 July 2022. For buildings with a permit application before that date point 4.9 of the chapter has derogations. The amending decrees and their transitional rules are not archived, so whether buildings with an earlier permit application keep the older text is not shown here."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f39acfe4-2022-43de-8c38-4e8d897dccae

- inputSha256: `6f84b192a158d60dc8c3784d84d866c9cbc1c600325b5af80514ee9571b8b943`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-3263ada213a4e01118f846d1 (cited), fire-safety-royal-decree-1994/p-2b875e301a928e0600cc0a97 (cited), fire-safety-royal-decree-1994/p-78eef66e950c559626319777 (context), fire-safety-royal-decree-1994/p-b9dca0cac0892553208bed84 (context), fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (context), fire-safety-royal-decree-1994/p-097bcd5d7ec882c4a7d2202b (context), fire-safety-royal-decree-1994/p-3ef6aee48e5bf3bcc7717fc2 (cited), fire-safety-royal-decree-1994/p-91b384087c9ead6fedf813f5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f39acfe4-2022-43de-8c38-4e8d897dccae","kind":"obligation","title":"LPG storage and pressure reduction equipment outside the building","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-2b875e301a928e0600cc0a97","quote":"De installaties voor opslag en drukreductie van vloeibaar petroleumgas, gebruikt voor de verwarming van het gebouw en de productie van warm water, liggen buiten het gebouw."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-2b875e301a928e0600cc0a97","quote":"Dit voorschrift is niet van toepassing op de individuele tweedetrapsdrukregelaar(s) onmiddellijk vóór het verbrandingstoestel van een installatie met dubbele ontspanning die voldoet aan de voorschriften van de norm NBN D 51-006."},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3263ada213a4e01118f846d1","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de stookafdelingen bedoeld in het punt 5.1.2.2 van de bijlagen 2/1, 3/1 en 4/1 van dit besluit."},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de op te richten gebouwen;"},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de uitbreidingen aan bestaande gebouwen maar beperkt tot het gedeelte van de uitbreiding."},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"De basisnormen zijn niet van toepassing op bestaande gebouwen."},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de hoge en middelhoge gebouwen waarvoor de bouwaanvraag werd ingediend vóór 26 mei 1995;"},{"id":"e8","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de lage gebouwen waarvoor de bouwaanvraag werd ingediend vóór 1 januari 1998."},{"id":"e9","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"(5)<KB 2022-05-20/16, art. 52, 010; Inwerkingtreding : 01-07-2022>"}],"actor":{"text":"Not named in the text; the requirement concerns installations for the storage and pressure reduction of liquefied petroleum gas.","evidenceIds":["e1"]},"action":{"text":"The installations for the storage and pressure reduction of liquefied petroleum gas used for heating the building and producing hot water are outside the building.","evidenceIds":["e1"]},"conditions":[{"text":"Applies only to heating departments referred to in point 5.1.2.2 of annexes 2/1, 3/1 and 4/1 (annex 7, point 4.2); that point is archived only as an image, so which installations it covers stays unknown. Point 4.2 does not refer to industrial buildings under annex 6.","evidenceIds":["e3"]},{"text":"The annexes apply only to buildings to be constructed and to extensions of existing buildings, limited to the extension (art. 1); they do not apply to existing buildings, that is high and medium-high buildings whose building application was submitted before 26 May 1995 and low buildings whose building application was submitted before 1 January 1998.","evidenceIds":["e4","e5","e6","e7","e8"]},{"text":"The gas is used for heating the building and producing hot water ('de verwarming van het gebouw en de productie van warm water'). Whether the rule also covers gas used for only one of the two is not stated; reading it so is an interpretation.","evidenceIds":["e1"]}],"exceptions":[{"text":"The rule does not apply to the individual second-stage pressure regulator or regulators immediately before the combustion appliance of an installation with two-stage pressure reduction that meets standard NBN D 51-006.","evidenceIds":["e2"]}],"timing":[{"text":"Chapter 4 of annex 7 was inserted by the royal decree of 20 May 2022 (art. 52), in force from 1 July 2022; point 4.9 sets the derogations for buildings whose building application was submitted before that date.","evidenceIds":["e9"]}],"limitations":["Chapter 4.4, read with chapter 4.2 and annexes 2/1, 3/1 and 4/1 point 5.1.2.2. The version of the standard is not stated in the text. Point 4.9 gives no derogation for point 4.4 in the archived text.","Annexes 1, 2/1, 3/1 and 4/1 are archived only as images, so the content of point 5.1.2.2 and the definitions of heating department (stookafdeling), boiler room (stooklokaal) and fuel storage room are UNKNOWN here. The royal decree of 20 May 2022 is not archived; its date of effect rests on the consolidation footnote. Regional rules may add requirements.","Archived text only; verify authentic publication, permit date, applicable building and annex classification, derogations and amendments. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from fire-safety-royal-decree-1994 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: scope of chapter 4 (point 4.2, art. 1 and the start on 1 July 2022) is stated as conditions and timing, and each claim cites only the quotations that support it."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-01","evidenceIds":["e9"],"note":"Annex 7, chapter 4, of the Royal Decree of 7 July 1994 was inserted by art. 52 of the Royal Decree of 20 May 2022, in force 1 July 2022. For buildings with a permit application before that date point 4.9 of the chapter has derogations. The amending decrees and their transitional rules are not archived, so whether buildings with an earlier permit application keep the older text is not shown here."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f9011f22-d116-4de8-b33a-c13dc73441be

- inputSha256: `f29fbeec7049551b59d8e6563f897bd0652179583a5b42e366a9446414ce796c`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-e99e147582f9239107ca3408 (cited), fire-safety-royal-decree-1994/p-e46cdf67c030602e930fb46a (cited), fire-safety-royal-decree-1994/p-4c0aaf50936615db468829ae (context), fire-safety-royal-decree-1994/p-d49c680e04eff7146a085b71 (context), fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (cited), fire-safety-royal-decree-1994/p-611a2d01d1699e8ef3873114 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f9011f22-d116-4de8-b33a-c13dc73441be","kind":"obligation","title":"Annex 7 of the royal decree of 7 July 1994 (common provisions), points 1.3-1.4: the seal of a penetration of pipes for fluids, solids, electricity or electromagnetic waves through a building element with a required fire resistance keeps the element's separating function (E and I) for at least the element's required duration (half the shaft wall's duration, at least 30 minutes, for a service-shaft wall); not for air ducts, ventilation ducts, flues and fire dampers (new low, medium-high, high and industrial buildings and extensions)","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-e46cdf67c030602e930fb46a","quote":"De afdichting van de doorvoering moet het scheidend vermogen van de wand behouden, dit wil zeggen het vermogen om te voldoen aan de criteria van de vlamdichtheid (E) en de thermische isolatie (I) op de plaats van de doorvoeringen."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-e46cdf67c030602e930fb46a","quote":"De afdichting moet voldoen aan de vereiste criteria gedurende tenminste dezelfde tijdsduur als vereist voor de wand."},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-e46cdf67c030602e930fb46a","quote":"Voor enkelvoudige doorvoeringen van leidingen met een diameter kleiner dan of gelijk aan 160 mm zonder isolatie of met onbrandbare isolatie mag het criteria van thermische isolatie verwaarloosd worden; het onbrandbaar isolatiemateriaal beantwoordt aan de klassering A2-s1, d0."},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-e46cdf67c030602e930fb46a","quote":"Voor een wand van een leidingenkoker is de vereiste duur evenwel"},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-e46cdf67c030602e930fb46a","quote":"- tenminste de helft van de tijdsduur van de brandweerstand vereist voor de kokerwand, en"},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-e46cdf67c030602e930fb46a","quote":"- een minimale tijdsduur van 30 minuten."},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-e99e147582f9239107ca3408","quote":"Deze bepalingen zijn niet van toepassing op de luchtkanalen, verluchtingskokers, rookkanalen en brandwerende kleppen."},{"id":"e8","sourceId":"fire-safety-royal-decree-1994","passageId":"p-e99e147582f9239107ca3408","quote":"Deze bijlage bevat voorschriften die van toepassing zijn op de lage, middelhoge en hoge gebouwen en op industriegebouwen."},{"id":"e9","sourceId":"fire-safety-royal-decree-1994","passageId":"p-e99e147582f9239107ca3408","quote":"De bepalingen van het huidige hoofdstuk zijn van toepassing op de doorvoeringen doorheen bouwelementen van leidingen voor flu"},{"id":"e10","sourceId":"fire-safety-royal-decree-1994","passageId":"p-e99e147582f9239107ca3408","quote":"vaste stoffen, elektriciteit of elektromagnetische golven, die de vereiste weerstand tegen brand van deze elementen niet nadelig mogen be"},{"id":"e11","sourceId":"fire-safety-royal-decree-1994","passageId":"p-e99e147582f9239107ca3408","quote":"<Ingevoegd bij KB 2012-07-12/38, art. 24, 008; Inwerkingtreding : 01-12-2012>"},{"id":"e12","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"de uitbreidingen aan bestaande gebouwen maar beperkt tot het gedeelte van de uitbreiding."},{"id":"e13","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"De basisnormen zijn niet van toepassing op bestaande gebouwen."},{"id":"e14","sourceId":"fire-safety-royal-decree-1994","passageId":"p-82402def7f88840bbc03af64","quote":"geldt dat een gebouw wordt verondersteld eveneens aan bepaalde technische specificaties te voldoen indien dit gebouw aan de overeenstemmende technische specificaties voldoet die van toepassing zijn op"},{"id":"e15","sourceId":"fire-safety-royal-decree-1994","passageId":"p-82402def7f88840bbc03af64","quote":"een willekeurig gebouw van dezelfde categorie waarvoor de aanvraag voor de bouw later werd ingediend."},{"id":"e16","sourceId":"fire-safety-royal-decree-1994","passageId":"p-82402def7f88840bbc03af64","quote":"(1)<KB 2016-12-07/20, art. 2, 009; Inwerkingtreding : 01-04-2017>"}],"actor":{"text":"Not named in the text; the requirement concerns the sealing of pipe penetrations through building elements of low, medium-high, high and industrial buildings, so in practice the principal (bouwheer) and its designer and installer.","evidenceIds":["e8","e1"]},"action":{"text":"Seal a penetration so that it preserves the separating function of the crossed wall, i.e. flame tightness (E) and thermal insulation (I) at the penetration, for at least the duration required for that wall.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Annex 7 applies to low, medium-high and high buildings and to industrial buildings (point 0.1); it was inserted by the royal decree of 12 July 2012, in force 1 December 2012.","evidenceIds":["e8","e11"]},{"text":"Chapter 1 applies to penetrations, through building elements, of pipes for fluids, solids, electricity or electromagnetic waves that may not impair the required fire resistance of those elements (point 1.1); the required fire resistance of the crossed element comes from the annex that applies to the building.","evidenceIds":["e9","e10"]},{"text":"Royal decree art. 1: the annexes apply to buildings to be erected and to extensions of existing buildings, limited to the part of the extension; they do not apply to existing buildings.","evidenceIds":["e12","e13"]}],"exceptions":[{"text":"For single penetrations of pipes with a diameter of at most 160 mm, without insulation or with non-combustible insulation (class A2-s1, d0), the thermal insulation criterion (I) may be disregarded.","evidenceIds":["e3"]},{"text":"These provisions do not apply to air ducts, ventilation ducts, flues and fire dampers.","evidenceIds":["e7"]},{"text":"Royal decree art. 2, second paragraph: a building is deemed to meet a technical specification if it meets the corresponding specification that applies to any building of the same category whose building application was filed later.","evidenceIds":["e14","e15"]}],"quantities":[{"text":"Duration: at least the fire resistance duration required for the crossed wall; for a wall of a service shaft instead at least half the fire resistance duration required for the shaft wall, and at least 30 minutes (a different duration rule, not an exception).","evidenceIds":["e2","e4","e5","e6"]},{"text":"Single pipe penetrations of at most 160 mm diameter (see the exception).","evidenceIds":["e3"]}],"limitations":["Archived Dutch consolidated Royal Decree. Confirm applicable annex, building classification, permit date, exclusions, design conditions and authority interpretation. Do not treat this proposition as a design certificate or a blanket requirement for all construction work.","Which annex version applies follows from the date of the building application. Annex 7 was inserted by the royal decree of 12 July 2012 (in force 1 December 2012) and amended by the royal decrees of 7 December 2016 (in force 1 April 2017) and of 20 May 2022 (in force 1 July 2022); points 1.3-1.4 carry no amendment marker. Any transitional rule of those decrees was not read and stays unknown.","The required fire resistance of the crossed element is set by Annexes 2/1, 3/1, 4/1 (archived only as images, so unknown here) or Annex 6; the duration the seal must match is therefore often unknown from the archive. The terms are defined in Annex 1, point 5.12 (point 1.2), archived only as an image and unknown.","Point 1.5 lets the fire resistance of the seal be shown either by tests under Annex 1 point 2.1 (image only, unknown) or by one of the type solutions A to C of points 1.6 to 1.8; the type solutions are optional deemed-to-comply routes, and their conditions are not general duties.","Negative scenario: an air-duct or ventilation-duct penetration, or a penetration in an existing building that is not extended, is outside this rule.","LR5 improvement 2026-12-16: after two blind Opus initial reviews (run-lr5-opus-w12-5985-a and -b, package lp-59850a9bfec060d375866b53): added the Annex 7 point 0.1 and point 1.1 scope, the art. 1 limit to new buildings and extensions and the art. 2 later-specification rule; moved the service-shaft duration rule to quantities as a separate duration rule; stated that the required durations and Annex 1 terms are unknown where the annexes are images and that the point 1.5 type solutions are optional proof routes; removed the stale 'unreviewed research' note. Formal review cleared for the new digest.","Research proposition, not validated; an empty array is not proof of no exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-04-01","evidenceIds":["e16","e11"],"note":"Royal Decree of 7 July 1994: the exception in art. 2, second paragraph, stated in this record comes from art. 2 of the Royal Decree of 7 December 2016, in force 1 April 2017. That is the latest start among the parts stated. Annex 7, chapter 1, itself is older (1 December 2012, no later marker), so the rule without that exception may have applied before. The amending decrees and their transitional rules are not archived, so whether buildings with an earlier permit application keep the older text is not shown here."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-039dd4be-7068-40e8-89fb-a361560272f4

- inputSha256: `ed6331d356b4ff4dfc941464972b275e895e6e918d73d3199e71b43eb44a7ed2`
- dependencyDigests: `{}`
- passages: flemish-lez-annex-gazette-2017-05-09/p-9050fdbe06cfec6bba6c7359 (context), flemish-lez-annex-gazette-2017-05-09/p-cf97fbbd23e3280626f727cc (cited), flemish-lez-annex-gazette-2017-05-09/p-639a0f4fab5c18faecb5fcd0 (context), flemish-lez-annex-gazette-2017-05-09/p-3c85188c55eb9dec6573c198 (cited), flemish-lez-annex-gazette-2017-05-09/p-27edf54e9b5841cd9c25de08 (context), public-procurement-award-royal-decree-2017-04-18/p-899e04bcf19fb3c3653ac52f (context), public-procurement-award-royal-decree-2017-04-18/p-7a6abbe490de4472c5592da8 (cited), public-procurement-award-royal-decree-2017-04-18/p-e06ca399bd2de8b8fd824ab3 (context), public-procurement-award-royal-decree-2017-04-18/p-bd5f373e33eabc4f9caef8d0 (context), public-procurement-award-royal-decree-2017-04-18/p-9f3d2d98d91bc5050790b0f1 (cited), public-procurement-award-royal-decree-2017-04-18/p-044948be79411f54376923de (context)

```json
{"schemaVersion":"1.2.0","id":"lk-039dd4be-7068-40e8-89fb-a361560272f4","kind":"prohibition","title":"Public tenders, one tender per contract and groupings (royal decree of 18 April 2017, art. 54, and Report to the King): a tenderer may submit only one tender per contract (subsequent negotiated and final tenders, variants and tenders for several lots remain possible); each participant in a grouping without legal personality counts as a tenderer, so besides the grouping's tender no tender may be submitted by one or more of its participants; unless the documents provide otherwise, this does not apply in the negotiated procedure without prior publication","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-cf97fbbd23e3280626f727cc","quote":"soumissionnaire ne peut remettre qu’une seule offre par marché. Ce"},{"id":"e2","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-3c85188c55eb9dec6573c198","quote":"Il est également précisé que chaque participant à un groupement"},{"id":"e3","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-3c85188c55eb9dec6573c198","quote":"ment d’opérateurs économiques, aucune offre ne peut être introduite"},{"id":"e4","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-3c85188c55eb9dec6573c198","quote":"par un ou plusieurs participants à ce groupement."},{"id":"e5","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-7a6abbe490de4472c5592da8","quote":"Voor de toepassing van de onderhavige paragraaf wordt elke deelnemer aan een combinatie van ondernemers zonder rechtspersoonlijkheid beschouwd als een inschrijver."},{"id":"e6","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-7a6abbe490de4472c5592da8","quote":"is de onderhavige bepaling niet van toepassing in de onderhandelingsprocedure zonder voorafgaande bekendmaking."},{"id":"e7","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-9f3d2d98d91bc5050790b0f1","quote":"Dit besluit, met uitzondering van artikel 126, treedt in werking op 30 juni 2017."}],"actor":{"text":"Tenderers, including construction companies that are also members of a tendering grouping.","evidenceIds":["e1","e2","e5"]},"action":{"text":"Do not submit more than one tender for the same contract, and do not tender separately for a contract for which a grouping of which the company is a member tenders.","evidenceIds":["e1","e3","e4","e5"]},"exceptions":[{"text":"Unless the contract documents provide otherwise, the rule does not apply in the negotiated procedure without prior publication.","evidenceIds":["e6"]}],"limitations":["Research batch P1-110 (packages on source flemish-lez-annex-gazette-2017-05-09). That archived Official Gazette edition of 9 May 2017 is registered as the Flemish low-emission-zone annex, but the assigned passages are the Report to the King on the royal decree of 18 April 2017 on the award of public contracts in the classic sectors; the LEZ annex itself was not part of these passages.","The Report to the King is explanatory, not binding, and explains the 2017 original wording. The operative wording quoted as context comes from the Justel consolidated Dutch text of the decree (no version dates in the archive); amendments after 2017 and the wording in force for a given contract notice were not verified beyond what the consolidated text shows.","Applies only to public contracts within the classic-sector award rules (contracting authority, procedure and estimated value of the specific tender decide); private works for private clients are outside it. The contract documents of each tender can deviate where the decree allows. Not legal advice.","Report passages p-cf97fbbd23e3280626f727cc, p-3c85188c55eb9dec6573c198; operative text p-7a6abbe490de4472c5592da8. Variants and lots: see art. 54 § 2, second paragraph."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-30","evidenceIds":["e7"],"note":"Art. 133 of the royal decree of 18 April 2017 on the award of public contracts sets this date for the whole decree except art. 126. The archived Justel text shows no later change in the quoted parts."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0a7645d9-aedb-4ab5-a721-1fad8c5c0cef

- inputSha256: `db58b4d3811233870b645ab7134f1cda123661fb08900a9f6acdecbe1e88eca7`
- dependencyDigests: `{}`
- passages: flemish-lez-annex-gazette-2017-05-09/p-fab81862701604ce3a58921d (context), flemish-lez-annex-gazette-2017-05-09/p-98fb064d0e4e989c80d7187e (cited), flemish-lez-annex-gazette-2017-05-09/p-7d97c364d1a82ef78506f3bc (context), flemish-lez-annex-gazette-2017-05-09/p-88da1fa39e3e3476f7dbdaa5 (context), flemish-lez-annex-gazette-2017-05-09/p-932fa6f41f13f017f18a57fd (cited), flemish-lez-annex-gazette-2017-05-09/p-d8f1908b26b2c0b4e13bbd70 (context), flemish-lez-annex-gazette-2017-05-09/p-837788606339fe166a2ce1e8 (context), flemish-lez-annex-gazette-2017-05-09/p-dc68af44690d9fa1a1e3f8cc (cited), flemish-lez-annex-gazette-2017-05-09/p-ec53d154dd9fdec4a45eb757 (context), public-procurement-award-royal-decree-2017-04-18/p-bd5f373e33eabc4f9caef8d0 (context), public-procurement-award-royal-decree-2017-04-18/p-9f3d2d98d91bc5050790b0f1 (cited), public-procurement-award-royal-decree-2017-04-18/p-044948be79411f54376923de (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0a7645d9-aedb-4ab5-a721-1fad8c5c0cef","kind":"obligation","title":"Public contracts, conclusion of the contract in the open or restricted procedure (royal decree of 18 April 2017 on award in the classic sectors, art. 88, original 2017 text): the contract is concluded by notifying the successful tenderer of the approval of its tender, without any reservation; the notification is made through the e-procurement platforms, by e-mail or by fax and, the same day, by registered mail, and is valid and timely within the tender binding period, as extended","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-98fb064d0e4e989c80d7187e","quote":"Art. 88. De sluiting van de opdracht gebeurt door de kennisgeving"},{"id":"e2","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-98fb064d0e4e989c80d7187e","quote":"van de goedkeuring van zijn offerte aan de opdrachtnemer en mag niet"},{"id":"e3","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-98fb064d0e4e989c80d7187e","quote":"onderhevig zijn aan enig voorbehoud."},{"id":"e4","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-98fb064d0e4e989c80d7187e","quote":"De kennisgeving gebeurt via de elektronische platformen bedoeld in"},{"id":"e5","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-98fb064d0e4e989c80d7187e","quote":"artikel 14, § 7, van de wet, per e-mail of per fax en, dezelfde dag, per"},{"id":"e6","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-98fb064d0e4e989c80d7187e","quote":"aangetekende zending."},{"id":"e7","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-98fb064d0e4e989c80d7187e","quote":"De kennisgeving is geldig en tijdig gedaan binnen de eventueel"},{"id":"e8","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-98fb064d0e4e989c80d7187e","quote":"verlengde verbintenistermijn bedoeld in artikel 58."},{"id":"e9","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-932fa6f41f13f017f18a57fd","quote":"Dit besluit, met uitzondering van artikel 126, treedt in"},{"id":"e10","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-932fa6f41f13f017f18a57fd","quote":"werking op 30 juni 2017."},{"id":"e11","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-dc68af44690d9fa1a1e3f8cc","quote":"TITEL 2. — Gunning bij openbare of niet-openbare procedure"},{"id":"e12","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-9f3d2d98d91bc5050790b0f1","quote":"Dit besluit, met uitzondering van artikel 126, treedt in werking op 30 juni 2017."}],"actor":{"text":"Contracting authority and the successful tenderer.","evidenceIds":["e1","e2"]},"action":{"text":"The contract is concluded by notification of the approval of the tender to the successful tenderer, without reservation.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Art. 88 stands in Title 2 of the decree, award in the open or restricted procedure.","evidenceIds":["e11"]},{"text":"Notification through the electronic platforms, by e-mail or by fax and, the same day, by registered mail.","evidenceIds":["e4","e5","e6"]}],"timing":[{"text":"The notification is valid and timely within the tender binding period of art. 58, as extended.","evidenceIds":["e7","e8"]},{"text":"The decree entered into force on 30 June 2017, except art. 126 (art. 133).","evidenceIds":["e9","e10"]}],"limitations":["Quoted from the original publication of the royal decree of 18 April 2017 on the award of public contracts in the classic sectors in the Belgian Official Gazette of 9 May 2017, archived as source flemish-lez-annex-gazette-2017-05-09 (SHA-256 2788a896…; the archive is the whole Gazette issue, although the source is named after the Flemish low-emission-zone annex). The page is set in two columns, French and Dutch, extracted line by line, so each quotation is a fragment of one column line; the other language version was read alongside. Passage labels such as 'Art. 164' or 'Art. 50' are mechanical and sometimes name a cross-reference rather than the article.","Compared with the Justel consolidation archived as public-procurement-award-royal-decree-2017-04-18 (text updated to 14 January 2026): art. 88 reads the same in passage p-25784563062b67d58249dcba. Whether that wording is still in force on 9 December 2026, and any amendment after the consolidation date, was not verified.","For the competitive procedure with negotiation and the negotiated procedure without prior publication, art. 95 of the same decree (passage p-f70ca48c680f369ae9e74f4d, read as context) gives other ways of concluding the contract: correspondence according to commercial usage (negotiated procedure without prior publication), notification of the approval of the tender in the manner of art. 88, second paragraph, or signature of an agreement by the parties. That article is not claimed here.","Whether the provision applies to a given contract (procedure, estimated value, contract documents that derogate) was not verified.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-30","evidenceIds":["e12"],"note":"Art. 133 of the royal decree of 18 April 2017 on the award of public contracts sets this date for the whole decree except art. 126. The archived Justel text shows no later change in the quoted parts."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-16c0c153-cbda-4a83-9c57-65cd1dba6df6

- inputSha256: `1b99006e5662b7a81136c331d360a20a0f7d2464701dedb64030261bae0adffd`
- dependencyDigests: `{}`
- passages: flemish-lez-annex-gazette-2017-05-09/p-c4d6f31fbb97d8105e7cfce8 (context), flemish-lez-annex-gazette-2017-05-09/p-06fc7f89a69ed0cb3dfc4d64 (cited), flemish-lez-annex-gazette-2017-05-09/p-36dcedaec8043a967661e532 (context), flemish-lez-annex-gazette-2017-05-09/p-af73e413f7abfb7e6d39fc7f (context), flemish-lez-annex-gazette-2017-05-09/p-bebfb0aed914ab91088d5ce1 (cited), flemish-lez-annex-gazette-2017-05-09/p-2c97f83339c46be528d6a32e (cited), flemish-lez-annex-gazette-2017-05-09/p-d014bf1224b25eb418d604df (cited), flemish-lez-annex-gazette-2017-05-09/p-e88adbe0c260d6b8e43469bf (context), flemish-lez-annex-gazette-2017-05-09/p-88da1fa39e3e3476f7dbdaa5 (context), flemish-lez-annex-gazette-2017-05-09/p-932fa6f41f13f017f18a57fd (cited), flemish-lez-annex-gazette-2017-05-09/p-d8f1908b26b2c0b4e13bbd70 (context), flemish-lez-annex-gazette-2017-05-09/p-8271b54812afdd7eb2688110 (context), flemish-lez-annex-gazette-2017-05-09/p-6beead2b9bc362ba95772eb5 (cited), flemish-lez-annex-gazette-2017-05-09/p-a94dfcfbdc96c40dd006344a (context), public-procurement-award-royal-decree-2017-04-18/p-bd5f373e33eabc4f9caef8d0 (context), public-procurement-award-royal-decree-2017-04-18/p-9f3d2d98d91bc5050790b0f1 (cited), public-procurement-award-royal-decree-2017-04-18/p-044948be79411f54376923de (context)

```json
{"schemaVersion":"1.2.0","id":"lk-16c0c153-cbda-4a83-9c57-65cd1dba6df6","kind":"reference","title":"Public contracts, evidence of technical capacity (royal decree of 18 April 2017 on award in the classic sectors, arts. 65 and 68 § 4, original 2017 text): the contracting authority states the selection criteria and acceptable evidence in the contract notice or documents; the means of proof of technical capacity it may choose include a list of works carried out over at most the last five years with certificates of good execution for the most important ones (supplies or services: at most three years), the technicians or technical bodies available, the technical equipment and quality measures, educational and professional qualifications (if not used as award criterion), environmental management measures, the average annual workforce and managerial staff over the last three years, the tools, plant and equipment available, and the share of the contract the operator intends to subcontract","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-06fc7f89a69ed0cb3dfc4d64","quote":"worden de selectiecriteria alsook de aanvaardbare bewijsmiddelen"},{"id":"e2","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-06fc7f89a69ed0cb3dfc4d64","quote":"door de aanbestedende overheid vermeld in de aankondiging van de"},{"id":"e3","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-bebfb0aed914ab91088d5ce1","quote":"§ 4. Bewijsmiddelen van de technische bekwaamheid van de"},{"id":"e4","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-bebfb0aed914ab91088d5ce1","quote":"a) een lijst van de werken die gedurende de afgelopen periode van"},{"id":"e5","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-bebfb0aed914ab91088d5ce1","quote":"maximaal vijf jaar werden verricht en vergezeld gaat van certificaten"},{"id":"e6","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-bebfb0aed914ab91088d5ce1","quote":"de afgelopen periode van maximaal drie jaar werden verricht, met"},{"id":"e7","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-2c97f83339c46be528d6a32e","quote":"ondernemer behorende technici of technische organen, in het bijzonder"},{"id":"e8","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-2c97f83339c46be528d6a32e","quote":"3° de beschrijving van de technische uitrusting van de ondernemer,"},{"id":"e9","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-d014bf1224b25eb418d604df","quote":"6° de studie- en beroepskwalificaties van de dienstverlener of de"},{"id":"e10","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-d014bf1224b25eb418d604df","quote":"mits zij niet als een gunningscriterium worden gehanteerd;"},{"id":"e11","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-d014bf1224b25eb418d604df","quote":"7° een vermelding van de maatregelen inzake milieubeheer die de"},{"id":"e12","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-d014bf1224b25eb418d604df","quote":"8° een verklaring betreffende de gemiddelde jaarlijkse personeelsbe-"},{"id":"e13","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-d014bf1224b25eb418d604df","quote":"de omvang van het kaderpersoneel gedurende de laatste drie jaar;"},{"id":"e14","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-d014bf1224b25eb418d604df","quote":"9° een verklaring welke de werktuigen, het materieel en de"},{"id":"e15","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-d014bf1224b25eb418d604df","quote":"10° een omschrijving van het gedeelte van de opdracht dat de"},{"id":"e16","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-d014bf1224b25eb418d604df","quote":"ondernemer eventueel in onderaanneming wil geven;"},{"id":"e17","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-932fa6f41f13f017f18a57fd","quote":"Dit besluit, met uitzondering van artikel 126, treedt in"},{"id":"e18","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-932fa6f41f13f017f18a57fd","quote":"werking op 30 juni 2017."},{"id":"e19","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-6beead2b9bc362ba95772eb5","quote":"Voor de opdrachten die worden geplaatst door middel van een"},{"id":"e20","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-6beead2b9bc362ba95772eb5","quote":"onderhandelingsprocedure zonder voorafgaande bekendmaking en"},{"id":"e21","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-6beead2b9bc362ba95772eb5","quote":"waarvan de geraamde waarde lager is dan de drempel voor de"},{"id":"e22","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-6beead2b9bc362ba95772eb5","quote":"specifieke selectiecriteria te bepalen en zijn de artikelen 65 tot 70 niet"},{"id":"e23","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-6beead2b9bc362ba95772eb5","quote":"wet, kunnen de opdrachtdocumenten echter afwijken van dit lid."},{"id":"e24","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-bebfb0aed914ab91088d5ce1","quote":"veau te waarborgen, kunnen de aanbestedende overheden aangeven"},{"id":"e25","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-bebfb0aed914ab91088d5ce1","quote":"dat bewijs van relevante werken die langer dan vijf jaar geleden zijn"},{"id":"e26","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-bebfb0aed914ab91088d5ce1","quote":"gen of diensten die langer dan drie jaar geleden zijn geleverd of"},{"id":"e27","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-9f3d2d98d91bc5050790b0f1","quote":"Dit besluit, met uitzondering van artikel 126, treedt in werking op 30 juni 2017."}],"actor":{"text":"Economic operator proving its technical capacity for a public contract.","evidenceIds":["e3"]},"action":{"text":"Provides the evidence of technical capacity that the contracting authority selects from the list in art. 68 § 4.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e11","e12","e14","e15","e16"]},"conditions":[{"text":"The authority states the selection criteria and the acceptable evidence in the contract notice or, failing that, in the contract documents.","evidenceIds":["e1","e2"]}],"exceptions":[{"text":"Educational and professional qualifications may be asked only if they are not used as an award criterion.","evidenceIds":["e9","e10"]},{"text":"Art. 93, second paragraph: for contracts awarded by negotiated procedure without prior publication with an estimated value below the threshold for European publication, the contracting authority is not obliged to set specific selection criteria and arts. 65 to 70 do not apply, unless the contract documents derogate from this.","evidenceIds":["e19","e20","e21","e22","e23"]},{"text":"Where necessary to ensure an adequate level of competition, the contracting authority may indicate that evidence of relevant works carried out more than five years ago, or of relevant supplies or services delivered more than three years ago, is still taken into account.","evidenceIds":["e24","e25","e26"]}],"timing":[{"text":"The decree entered into force on 30 June 2017, except art. 126 (art. 133).","evidenceIds":["e17","e18"]}],"quantities":[{"text":"Works references over at most five years; supply or service references over at most three years; workforce and managerial staff over the last three years.","evidenceIds":["e4","e5","e6","e12","e13"]}],"limitations":["Quoted from the original publication of the royal decree of 18 April 2017 on the award of public contracts in the classic sectors in the Belgian Official Gazette of 9 May 2017, archived as source flemish-lez-annex-gazette-2017-05-09 (SHA-256 2788a896…; the archive is the whole Gazette issue, although the source is named after the Flemish low-emission-zone annex). The page is set in two columns, French and Dutch, extracted line by line, so each quotation is a fragment of one column line; the other language version was read alongside. Passage labels such as 'Art. 164' or 'Art. 50' are mechanical and sometimes name a cross-reference rather than the article.","Compared with the Justel consolidation archived as public-procurement-award-royal-decree-2017-04-18 (text updated to 14 January 2026): art. 68 § 4 reads the same in passage p-aec265eeedadec7d6e0ca1bf as far as compared. Whether that wording is still in force on 9 December 2026, and any amendment after the consolidation date, was not verified.","Art. 68 § 4 items 4° (supply-chain management and tracing systems), 5° (a check by the authority for complex products or services) and 11° (samples and certificates for products) are in the cited passages but not listed in the claims.","The list is a menu for the contracting authority; which items a given tender asks for depends on its notice. Selection based on contractor recognition (art. 70) is covered by lk-0faa9958-ab8f-4b8a-87b9-e38424403c71 and is not repeated here.","Whether the provision applies to a given contract (procedure, estimated value, contract documents that derogate) was not verified.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-30","evidenceIds":["e27"],"note":"Art. 133 of the royal decree of 18 April 2017 on the award of public contracts sets this date for the whole decree except art. 126. The archived Justel text shows no later change in the quoted parts."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-1daf7393-9e67-464e-bec5-c29d7a57374e

- inputSha256: `16e7bb7c3d69d10cc5ffd6a31e0742c6403a873c458a67b722905017f119d1a6`
- dependencyDigests: `{}`
- passages: flemish-lez-annex-gazette-2017-05-09/p-e5e534c964f5f217c3ee73a9 (context), flemish-lez-annex-gazette-2017-05-09/p-d835d287abbb9eac83ce13c4 (cited), flemish-lez-annex-gazette-2017-05-09/p-dc80cda84956bbc3ef8bb862 (context), flemish-lez-annex-gazette-2017-05-09/p-e05084becf1b4dbbcef0eb61 (context), flemish-lez-annex-gazette-2017-05-09/p-8271b54812afdd7eb2688110 (cited), flemish-lez-annex-gazette-2017-05-09/p-6beead2b9bc362ba95772eb5 (context), flemish-lez-annex-gazette-2017-05-09/p-22bc06b2d6732bdcefaa6272 (context), flemish-lez-annex-gazette-2017-05-09/p-6cfff161111199b4a362e0f3 (cited), flemish-lez-annex-gazette-2017-05-09/p-3e151342028ce5ecdb09fa19 (cited), flemish-lez-annex-gazette-2017-05-09/p-88da1fa39e3e3476f7dbdaa5 (context), flemish-lez-annex-gazette-2017-05-09/p-932fa6f41f13f017f18a57fd (cited), flemish-lez-annex-gazette-2017-05-09/p-d8f1908b26b2c0b4e13bbd70 (context), flemish-lez-annex-gazette-2017-05-09/p-bf6f28a6a8367d7c61f2b66a (context), flemish-lez-annex-gazette-2017-05-09/p-837788606339fe166a2ce1e8 (context), flemish-lez-annex-gazette-2017-05-09/p-dc68af44690d9fa1a1e3f8cc (cited), flemish-lez-annex-gazette-2017-05-09/p-ec53d154dd9fdec4a45eb757 (context), public-procurement-award-royal-decree-2017-04-18/p-78ec4dd4e4fe5c15c3d4c461 (context), public-procurement-award-royal-decree-2017-04-18/p-3fcf0ecd5529ef9c9db6d5db (cited), public-procurement-award-royal-decree-2017-04-18/p-6503e330f660f2f9672f0439 (context), public-procurement-award-royal-decree-2017-04-18/p-4751e9858686f9e794d258d7 (context), public-procurement-award-royal-decree-2017-04-18/p-03f27a4069d75891ca333e8a (cited), public-procurement-award-royal-decree-2017-04-18/p-6884781b5b9f2b268fe13ce2 (context), public-procurement-award-royal-decree-2017-04-18/p-e581edf3f8876e7779c81d5b (context), public-procurement-award-royal-decree-2017-04-18/p-200625df7361f1f12058aafd (cited), public-procurement-award-royal-decree-2017-04-18/p-65ebdaf484d626a18e1ae296 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1daf7393-9e67-464e-bec5-c29d7a57374e","kind":"deadline","title":"Public contracts, late requests and tenders (royal decree of 18 April 2017 on award in the classic sectors, arts. 57, 83 and 92, original 2017 text): every request to participate or tender must arrive before the final date and hour of submission and late ones are not accepted (art. 83, in the title on the open and restricted procedure, and art. 92 for the competitive procedure with negotiation), except that where no electronic platform is used a late tender sent by registered mail at least four days before the opening date is accepted while the contract is not yet concluded; when the contracting authority learns that the e-procurement platforms are unavailable it may postpone the deadline, by at least six days below the EU publication threshold and at least eight days at or above it, and then publishes the new date","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-d835d287abbb9eac83ce13c4","quote":"Art. 83. Onverminderd artikel 57, moet elke aanvraag tot deelne-"},{"id":"e2","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-d835d287abbb9eac83ce13c4","quote":"ming of offerte vóór de uiterste datum en uur voor de indiening"},{"id":"e3","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-d835d287abbb9eac83ce13c4","quote":"aankomen. Laattijdige aanvragen tot deelneming of laattijdige offertes"},{"id":"e4","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-d835d287abbb9eac83ce13c4","quote":"worden niet aanvaard."},{"id":"e5","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-8271b54812afdd7eb2688110","quote":"ling moet elke offerte voor de uiterste datum en uur voor de indiening"},{"id":"e6","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-8271b54812afdd7eb2688110","quote":"van de offertes aankomen. Laattijdige offertes worden niet aanvaard."},{"id":"e7","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-6cfff161111199b4a362e0f3","quote":"Art. 57. § 1. De aanbestedende overheid kan beslissen de uiterste"},{"id":"e8","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-6cfff161111199b4a362e0f3","quote":"onbeschikbaarheid van de in artikel 14, § 7, van de wet, bedoelde"},{"id":"e9","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-6cfff161111199b4a362e0f3","quote":"elektronische platformen. Deze verdaging moet minstens zes dagen"},{"id":"e10","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-6cfff161111199b4a362e0f3","quote":"zijn voor de opdrachten waarvan het geraamde bedrag lager ligt dan de"},{"id":"e11","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-6cfff161111199b4a362e0f3","quote":"drempel voor de Europese bekendmaking en minstens acht dagen voor"},{"id":"e12","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-6cfff161111199b4a362e0f3","quote":"aanbestedende overheid over tot een aangepaste bekendmaking tot"},{"id":"e13","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-932fa6f41f13f017f18a57fd","quote":"Dit besluit, met uitzondering van artikel 126, treedt in"},{"id":"e14","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-932fa6f41f13f017f18a57fd","quote":"werking op 30 juni 2017."},{"id":"e15","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-3e151342028ce5ecdb09fa19","quote":"§ 2. Voor de opdrachten waarvoor geen gebruik wordt gemaakt van"},{"id":"e16","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-3e151342028ce5ecdb09fa19","quote":"de elektronische platformen overeenkomstig artikel 14, § 2, van de wet,"},{"id":"e17","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-3e151342028ce5ecdb09fa19","quote":"wordt een laattijdig ontvangen offerte aanvaard voor zover de aanbes-"},{"id":"e18","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-3e151342028ce5ecdb09fa19","quote":"tedende overheid de opdracht nog niet heeft gesloten en de offerte ten"},{"id":"e19","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-3e151342028ce5ecdb09fa19","quote":"laatste vier dagen vóór de datum van de opening van de offertes als"},{"id":"e20","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-3e151342028ce5ecdb09fa19","quote":"aangetekende zending is verzonden."},{"id":"e21","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-dc68af44690d9fa1a1e3f8cc","quote":"TITEL 2. — Gunning bij openbare of niet-openbare procedure"},{"id":"e22","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-3fcf0ecd5529ef9c9db6d5db","quote":"(1)<KB 2018-04-15/01, art. 37, 003; Inwerkingtreding : 28-04-2018>"},{"id":"e23","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-03f27a4069d75891ca333e8a","quote":"(1)<KB 2018-04-15/01, art. 40, 003; Inwerkingtreding : 28-04-2018>"},{"id":"e24","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-200625df7361f1f12058aafd","quote":"(1)<KB 2018-04-15/01, art. 42, 003; Inwerkingtreding : 28-04-2018>"}],"actor":{"text":"Candidate or tenderer; the contracting authority for postponement.","evidenceIds":["e1","e7"]},"action":{"text":"Makes sure the request to participate or tender arrives before the final date and hour of submission; late requests and tenders are refused.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"Art. 83 stands in Title 2 (award in the open or restricted procedure) and applies without prejudice to art. 57; art. 92 states the same rule for the competitive procedure with negotiation.","evidenceIds":["e21","e1","e5"]}],"exceptions":[{"text":"If the authority learns that the electronic platforms are unavailable it may postpone the final date and hour and must publish the new date.","evidenceIds":["e7","e8","e9","e12"]},{"text":"Art. 57 § 2 (already in the 2017 text): for contracts where the electronic platforms are not used under art. 14 § 2 of the Act, a tender received late is accepted insofar as the contracting authority has not yet concluded the contract and the tender was sent by registered mail at the latest four days before the date of the opening of tenders.","evidenceIds":["e15","e16","e17","e18","e19","e20"]}],"timing":[{"text":"The decree entered into force on 30 June 2017, except art. 126 (art. 133).","evidenceIds":["e13","e14"]}],"quantities":[{"text":"Postponement of at least six days below the EU publication threshold and at least eight days at or above it.","evidenceIds":["e9","e10","e11"]},{"text":"Four days before the opening date for the registered mailing of a late tender under art. 57 § 2.","evidenceIds":["e19"]}],"limitations":["Quoted from the original publication of the royal decree of 18 April 2017 on the award of public contracts in the classic sectors in the Belgian Official Gazette of 9 May 2017, archived as source flemish-lez-annex-gazette-2017-05-09 (SHA-256 2788a896…; the archive is the whole Gazette issue, although the source is named after the Flemish low-emission-zone annex). The page is set in two columns, French and Dutch, extracted line by line, so each quotation is a fragment of one column line; the other language version was read alongside. Passage labels such as 'Art. 164' or 'Art. 50' are mechanical and sometimes name a cross-reference rather than the article.","Compared with the Justel consolidation archived as public-procurement-award-royal-decree-2017-04-18 (text updated to 14 January 2026): art. 57 § 1 reads the same in passage p-3fcf0ecd5529ef9c9db6d5db except that 'uiterste datum en uur' became 'de limietdatum en het limietuur' (royal decree of 15 April 2018); art. 57 § 2 on late tenders sent by registered mail is already in the 2017 text (passage p-3e151342028ce5ecdb09fa19) and was not compared word for word with the consolidation; art. 83 (passage p-03f27a4069d75891ca333e8a) was amended by the same decree. Whether that wording is still in force on 9 December 2026, and any amendment after the consolidation date, was not verified.","Whether the provision applies to a given contract (procedure, estimated value, contract documents that derogate) was not verified.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-04-28","evidenceIds":["e22","e23","e24"],"note":"Arts. 57, 83 and 92 of the royal decree of 18 April 2017 on the award of public contracts were slightly reworded by arts. 37, 40 and 42 of the royal decree of 15 April 2018, in force on this date according to the Justel footnote. The 2017 wording that the record quotes applied from 30 June 2017, so the rule is older than this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-4bb0ca0d-63fe-48b4-ab75-47435e5b0e62

- inputSha256: `f1f3d89f4b3f264819831f7c1de41d83d1468c51c7726d4c6b65020cd6634215`
- dependencyDigests: `{}`
- passages: flemish-lez-annex-gazette-2017-05-09/p-8f574f1e9cee4ec3c57628bd (context), flemish-lez-annex-gazette-2017-05-09/p-c95a240340a5f2d86dc9650c (cited), flemish-lez-annex-gazette-2017-05-09/p-9e17d26807945dac8696752f (context), public-procurement-award-royal-decree-2017-04-18/p-192d808ca745b0c4706b5b08 (context), public-procurement-award-royal-decree-2017-04-18/p-552e2b0f3068709d0ce9e77e (cited), public-procurement-award-royal-decree-2017-04-18/p-d960735d9bbfe41437723566 (context), public-procurement-award-royal-decree-2017-04-18/p-bd5f373e33eabc4f9caef8d0 (context), public-procurement-award-royal-decree-2017-04-18/p-9f3d2d98d91bc5050790b0f1 (cited), public-procurement-award-royal-decree-2017-04-18/p-044948be79411f54376923de (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4bb0ca0d-63fe-48b4-ab75-47435e5b0e62","kind":"exception","title":"Public works tenders, abnormal price procedure not applicable (royal decree of 18 April 2017, art. 36 § 6, and Report to the King): unless the contract documents provide otherwise, art. 36 does not apply to the competitive procedure with negotiation, the simplified negotiated procedure with prior publication or the negotiated procedure without prior publication for works contracts with an estimated value below EUR 500,000 (supplies and services: below the EU threshold); the Report stresses that general principles on abnormal prices still apply in those procedures","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-c95a240340a5f2d86dc9650c","quote":"fournitures et de services et inférieur à 500.000 euros pour les marchés"},{"id":"e2","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-c95a240340a5f2d86dc9650c","quote":"de travaux. Il est toutefois possible d’y déroger par le biais d’une"},{"id":"e3","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-c95a240340a5f2d86dc9650c","quote":"Il est toutefois important de rappeler que bien que l’article 36 ne soit"},{"id":"e4","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-552e2b0f3068709d0ce9e77e","quote":"Behoudens andersluidende bepaling in de opdrachtdocumenten is het onderhavige artikel niet toepasselijk op de mededingingsprocedure met onderhandeling"},{"id":"e5","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-552e2b0f3068709d0ce9e77e","quote":"dan wel een opdracht voor werken waarvan de geraamde waarde lager is dan 500.000 euro."},{"id":"e6","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-9f3d2d98d91bc5050790b0f1","quote":"Dit besluit, met uitzondering van artikel 126, treedt in werking op 30 juni 2017."}],"actor":{"text":"Contracting authorities and tenderers in negotiated procedures for works contracts.","evidenceIds":["e4"]},"action":{"text":"The formal abnormal price procedure of art. 36 is not applied, unless the contract documents make it applicable.","evidenceIds":["e2","e4"]},"conditions":[{"text":"Negotiated procedure (competitive with negotiation, simplified with prior publication, or without prior publication) and a works contract with an estimated value below EUR 500,000.","evidenceIds":["e1","e4","e5"]}],"exceptions":[{"text":"The contract documents can provide that art. 36 applies; the Report also stresses that the absence of art. 36 does not mean there are no rules on abnormal prices.","evidenceIds":["e2","e3","e4"]}],"quantities":[{"text":"EUR 500,000 estimated value (works).","evidenceIds":["e1","e5"]}],"limitations":["Research batch P1-110 (packages on source flemish-lez-annex-gazette-2017-05-09). That archived Official Gazette edition of 9 May 2017 is registered as the Flemish low-emission-zone annex, but the assigned passages are the Report to the King on the royal decree of 18 April 2017 on the award of public contracts in the classic sectors; the LEZ annex itself was not part of these passages.","The Report to the King is explanatory, not binding, and explains the 2017 original wording. The operative wording quoted as context comes from the Justel consolidated Dutch text of the decree (no version dates in the archive); amendments after 2017 and the wording in force for a given contract notice were not verified beyond what the consolidated text shows.","Applies only to public contracts within the classic-sector award rules (contracting authority, procedure and estimated value of the specific tender decide); private works for private clients are outside it. The contract documents of each tender can deviate where the decree allows. Not legal advice.","Report passage p-c95a240340a5f2d86dc9650c; operative text p-552e2b0f3068709d0ce9e77e. Whether the EUR 500,000 amount was changed after 2017 was checked only against the consolidated text quoted."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-30","evidenceIds":["e6"],"note":"Art. 133 of the royal decree of 18 April 2017 on the award of public contracts sets this date for the whole decree except art. 126. The archived Justel text shows no later change in the quoted parts."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-5a1885e3-2288-401c-9292-3ac30e689ff8

- inputSha256: `14d53cc35af55943cd33d60a3eb9e8f80a5a1025a4eb360ebb2f637f0378a03e`
- dependencyDigests: `{}`
- passages: flemish-lez-annex-gazette-2017-05-09/p-ec53d154dd9fdec4a45eb757 (context), flemish-lez-annex-gazette-2017-05-09/p-9ddccec6714c4f500ba2b838 (cited), flemish-lez-annex-gazette-2017-05-09/p-74c47cdd21409583159083ba (cited), flemish-lez-annex-gazette-2017-05-09/p-c706d5cdc0e34e41a90f292b (context), flemish-lez-annex-gazette-2017-05-09/p-88da1fa39e3e3476f7dbdaa5 (context), flemish-lez-annex-gazette-2017-05-09/p-932fa6f41f13f017f18a57fd (cited), flemish-lez-annex-gazette-2017-05-09/p-d8f1908b26b2c0b4e13bbd70 (context), flemish-lez-annex-gazette-2017-05-09/p-837788606339fe166a2ce1e8 (context), flemish-lez-annex-gazette-2017-05-09/p-dc68af44690d9fa1a1e3f8cc (cited), public-procurement-award-royal-decree-2017-04-18/p-bd5f373e33eabc4f9caef8d0 (context), public-procurement-award-royal-decree-2017-04-18/p-9f3d2d98d91bc5050790b0f1 (cited), public-procurement-award-royal-decree-2017-04-18/p-044948be79411f54376923de (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5a1885e3-2288-401c-9292-3ac30e689ff8","kind":"obligation","title":"Public contracts, content of the tender (royal decree of 18 April 2017 on award in the classic sectors, art. 78, original 2017 text): the tender states the tenderer's identity (for a legal person its name, legal form, nationality, registered office, e-mail address and, where applicable, company number), the total tender amount including VAT where applicable as detailed in the bill of quantities or inventory, price supplements and discounts, the number and name of the bank account for payment, information on subcontracting, where the documents require it the origin of products and materials from outside the EU with their value per country of origin, and for several lots the order of preference; in a group the identity data are given for each participant","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-9ddccec6714c4f500ba2b838","quote":"Art. 78. De offerte vermeldt :"},{"id":"e2","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-9ddccec6714c4f500ba2b838","quote":"het e-mailadres en, desgevallend, het ondernemingsnummer;"},{"id":"e3","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-9ddccec6714c4f500ba2b838","quote":"2° a) het totale offertebedrag, belasting over de toegevoegde waarde"},{"id":"e4","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-74c47cdd21409583159083ba","quote":"3° het nummer en de benaming van de rekening bij een financiële"},{"id":"e5","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-74c47cdd21409583159083ba","quote":"4° wat de onderaanneming betreft, de eventuele inlichtingen over-"},{"id":"e6","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-74c47cdd21409583159083ba","quote":"5° voor zover de opdrachtdocumenten zulks opleggen, de oorsprong"},{"id":"e7","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-74c47cdd21409583159083ba","quote":"afkomstig zijn van buiten de Europese Unie, met vermelding per land"},{"id":"e8","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-74c47cdd21409583159083ba","quote":"6° in geval van offertes voor meerdere percelen, overeenkomstig"},{"id":"e9","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-74c47cdd21409583159083ba","quote":"Als de offerte wordt ingediend door een combinatie van onderne-"},{"id":"e10","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-74c47cdd21409583159083ba","quote":"mers, zijn de bepalingen van het eerste lid, 1°, van toepassing op elke"},{"id":"e11","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-932fa6f41f13f017f18a57fd","quote":"Dit besluit, met uitzondering van artikel 126, treedt in"},{"id":"e12","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-932fa6f41f13f017f18a57fd","quote":"werking op 30 juni 2017."},{"id":"e13","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-dc68af44690d9fa1a1e3f8cc","quote":"TITEL 2. — Gunning bij openbare of niet-openbare procedure"},{"id":"e14","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-9f3d2d98d91bc5050790b0f1","quote":"Dit besluit, met uitzondering van artikel 126, treedt in werking op 30 juni 2017."}],"actor":{"text":"Tenderer for a public contract, and each participant of a tendering group for the identity data.","evidenceIds":["e1","e9","e10"]},"action":{"text":"States in the tender its identity data, the total amount and price elements, the bank account for payment, subcontracting information and, for several lots, the order of preference.","evidenceIds":["e1","e2","e3","e4","e5","e8"]},"conditions":[{"text":"Art. 78 stands in Title 2 of the decree, award in the open or restricted procedure.","evidenceIds":["e13"]},{"text":"The origin of products and materials from outside the European Union, with value per country of origin, is stated only where the contract documents require it.","evidenceIds":["e6","e7"]}],"timing":[{"text":"The decree entered into force on 30 June 2017, except art. 126 (art. 133).","evidenceIds":["e11","e12"]}],"limitations":["Quoted from the original publication of the royal decree of 18 April 2017 on the award of public contracts in the classic sectors in the Belgian Official Gazette of 9 May 2017, archived as source flemish-lez-annex-gazette-2017-05-09 (SHA-256 2788a896…; the archive is the whole Gazette issue, although the source is named after the Flemish low-emission-zone annex). The page is set in two columns, French and Dutch, extracted line by line, so each quotation is a fragment of one column line; the other language version was read alongside. Passage labels such as 'Art. 164' or 'Art. 50' are mechanical and sometimes name a cross-reference rather than the article.","Compared with the Justel consolidation archived as public-procurement-award-royal-decree-2017-04-18 (text updated to 14 January 2026): art. 78 is in passages p-d9f5a5b765ecb7394c2e5e14 and p-cb114409da4e016287eca96c; its Dutch wording was compared word by word at the second reading and is the same. Whether that wording is still in force on 9 December 2026, and any amendment after the consolidation date, was not verified.","Whether and how art. 78 applies in the negotiated procedures, the competitive dialogue or the innovation partnership (Titles 3 to 5 of the decree) is not settled by the passages cited and was not researched.","The index labels passage p-74c47cdd21409583159083ba 'Art. 50' because of a cross-reference; it is the end of art. 78.","Whether the provision applies to a given contract (procedure, estimated value, contract documents that derogate) was not verified.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-30","evidenceIds":["e14"],"note":"Art. 133 of the royal decree of 18 April 2017 on the award of public contracts sets this date for the whole decree except art. 126. The archived Justel text shows no later change in the quoted parts."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8694ca27-760f-4dab-af84-84a330b93bf9

- inputSha256: `feb894dae49e94fe9339f4d95ff6de764f7516dec8b1320b919a5edd9332f521`
- dependencyDigests: `{}`
- passages: flemish-lez-annex-gazette-2017-05-09/p-acc18818190f37cfa9340c37 (context), flemish-lez-annex-gazette-2017-05-09/p-0108e4228120924980024534 (cited), flemish-lez-annex-gazette-2017-05-09/p-f0979aa43432a87e8f3a9198 (cited), flemish-lez-annex-gazette-2017-05-09/p-cf3599144233991c7eabc9f9 (context), public-procurement-award-royal-decree-2017-04-18/p-5f9485a3b41c75bc72a8d808 (context), public-procurement-award-royal-decree-2017-04-18/p-10e6f3a6743a724b29df8838 (cited), public-procurement-award-royal-decree-2017-04-18/p-fcf5b45a82d29e2e529e5cdc (context), flemish-lez-annex-gazette-2017-05-09/p-0295a58d3390637bedf6b3cc (context), flemish-lez-annex-gazette-2017-05-09/p-07149737733bc3f713ba69f7 (cited), flemish-lez-annex-gazette-2017-05-09/p-69a339b275f692db2a56ffb7 (context), public-procurement-award-royal-decree-2017-04-18/p-bd5f373e33eabc4f9caef8d0 (context), public-procurement-award-royal-decree-2017-04-18/p-9f3d2d98d91bc5050790b0f1 (cited), public-procurement-award-royal-decree-2017-04-18/p-044948be79411f54376923de (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8694ca27-760f-4dab-af84-84a330b93bf9","kind":"obligation","title":"Public tenders, correction of arithmetic and purely material errors (royal decree of 18 April 2017, art. 34, and Report to the King): in every award procedure the contracting authority corrects arithmetic and purely material errors in tenders without being liable for errors it does not find; it looks for the tenderer's real intention by analysing the tender and comparing it with the other tenders and market prices, may ask the tenderer to clarify without changing its tender, and where correction is impossible it may either apply the stated unit prices or reject the tender as irregular","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-0108e4228120924980024534","quote":"que dorénavant ce système de rectification est applicable pour tous les"},{"id":"e2","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-f0979aa43432a87e8f3a9198","quote":"unitaires s’appliquent ou écarter l’offre comme irrégulière. Ce dernier"},{"id":"e3","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-f0979aa43432a87e8f3a9198","quote":"cateur confirmera par exemple assez logiquement les prix unitaires"},{"id":"e4","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-10e6f3a6743a724b29df8838","quote":"zonder aansprakelijk te zijn voor de niet ontdekte fouten."},{"id":"e5","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-10e6f3a6743a724b29df8838","quote":"gaat de aanbestedende overheid de werkelijke bedoeling na van de inschrijver via een globale analyse van de offerte"},{"id":"e6","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-10e6f3a6743a724b29df8838","quote":"hetzij beslissen dat de opgegeven eenheidsprijzen van toepassing zijn, hetzij de offerte als onregelmatig weren."},{"id":"e7","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-07149737733bc3f713ba69f7","quote":"La divergence entre les prix exprimés en lettres et ceux indiqués en"},{"id":"e8","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-10e6f3a6743a724b29df8838","quote":"kan de aanbestedende overheid de inschrijver, binnen een door haar gestelde termijn, uitnodigen om de inhoud van zijn offerte te verduidelijken zonder haar te wijzigen en te vervolledigen"},{"id":"e9","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-9f3d2d98d91bc5050790b0f1","quote":"Dit besluit, met uitzondering van artikel 126, treedt in werking op 30 juni 2017."}],"actor":{"text":"The contracting authority, and tenderers such as construction companies whose priced bill of quantities contains errors.","evidenceIds":["e4","e5"]},"action":{"text":"Correct arithmetic and purely material errors in tenders by looking for the tenderer's real intention; if this is impossible, apply the unit prices stated or reject the tender as irregular.","evidenceIds":["e1","e5","e6"]},"conditions":[{"text":"Applies to all award procedures (previously only to tendering by adjudication and call for tenders).","evidenceIds":["e1"]},{"text":"A difference between prices written in words and in figures is also resolved under art. 34.","evidenceIds":["e7"]},{"text":"Where the intention is not clear after analysis, the authority may invite the tenderer, within a period it sets, to clarify the content of its tender without changing or completing it.","evidenceIds":["e8"]},{"text":"The choice between applying the unit prices and rejecting the tender depends on the specifics of each file; the Report gives as example that unit prices are logically confirmed for an error in a negligible item.","evidenceIds":["e2","e3"]}],"exceptions":[{"text":"The authority is not liable for errors it does not discover, so the tenderer remains responsible for checking its own figures.","evidenceIds":["e4"]}],"limitations":["Research batch P1-110 (packages on source flemish-lez-annex-gazette-2017-05-09). That archived Official Gazette edition of 9 May 2017 is registered as the Flemish low-emission-zone annex, but the assigned passages are the Report to the King on the royal decree of 18 April 2017 on the award of public contracts in the classic sectors; the LEZ annex itself was not part of these passages.","The Report to the King is explanatory, not binding, and explains the 2017 original wording. The operative wording quoted as context comes from the Justel consolidated Dutch text of the decree (no version dates in the archive); amendments after 2017 and the wording in force for a given contract notice were not verified beyond what the consolidated text shows.","Applies only to public contracts within the classic-sector award rules (contracting authority, procedure and estimated value of the specific tender decide); private works for private clients are outside it. The contract documents of each tender can deviate where the decree allows. Not legal advice.","Report passages p-0108e4228120924980024534, p-f0979aa43432a87e8f3a9198, p-07149737733bc3f713ba69f7; operative text p-10e6f3a6743a724b29df8838. Example from the Report: unit prices are logically confirmed for an error in a negligible item, probably not for an important item."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-30","evidenceIds":["e9"],"note":"Art. 133 of the royal decree of 18 April 2017 on the award of public contracts sets this date for the whole decree except art. 126. The archived Justel text shows no later change in the quoted parts."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-877ae1d6-dfbe-4383-b8d7-4b723de7b4ce

- inputSha256: `cc486e31bc2e6404f516b38aefc9ad793a28098a6e141277f470db681e148a2c`
- dependencyDigests: `{}`
- passages: flemish-lez-annex-gazette-2017-05-09/p-1a695d057b420902c7e80a9f (context), flemish-lez-annex-gazette-2017-05-09/p-4874bcb540e19f4b78bae7d0 (cited), flemish-lez-annex-gazette-2017-05-09/p-361e5203fd34abd9e4bdcdbd (context), flemish-lez-annex-gazette-2017-05-09/p-88da1fa39e3e3476f7dbdaa5 (context), flemish-lez-annex-gazette-2017-05-09/p-932fa6f41f13f017f18a57fd (cited), flemish-lez-annex-gazette-2017-05-09/p-d8f1908b26b2c0b4e13bbd70 (context), flemish-lez-annex-gazette-2017-05-09/p-837788606339fe166a2ce1e8 (context), flemish-lez-annex-gazette-2017-05-09/p-dc68af44690d9fa1a1e3f8cc (cited), flemish-lez-annex-gazette-2017-05-09/p-ec53d154dd9fdec4a45eb757 (context), public-procurement-award-royal-decree-2017-04-18/p-bd5f373e33eabc4f9caef8d0 (context), public-procurement-award-royal-decree-2017-04-18/p-9f3d2d98d91bc5050790b0f1 (cited), public-procurement-award-royal-decree-2017-04-18/p-044948be79411f54376923de (context)

```json
{"schemaVersion":"1.2.0","id":"lk-877ae1d6-dfbe-4383-b8d7-4b723de7b4ce","kind":"reference","title":"Public contracts, order of precedence of contract documents (royal decree of 18 April 2017 on award in the classic sectors, art. 80, original 2017 text): unless the contract documents provide otherwise, contradictions between them are resolved in the order plans, then special specifications (bestek), then bill of quantities or inventory; where the plans contradict each other the tenderer may rely on the hypothesis most favourable to it unless the other contract documents settle the point","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-4874bcb540e19f4b78bae7d0","quote":"Art. 80. Behoudens andersluidende bepaling in de opdrachtdocu-"},{"id":"e2","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-4874bcb540e19f4b78bae7d0","quote":"menten is de volgende voorrangsorde bepalend voor de interpretatie in"},{"id":"e3","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-4874bcb540e19f4b78bae7d0","quote":"1° de plannen;"},{"id":"e4","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-4874bcb540e19f4b78bae7d0","quote":"2° het bestek;"},{"id":"e5","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-4874bcb540e19f4b78bae7d0","quote":"3° de samenvattende opmeting of de inventaris."},{"id":"e6","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-4874bcb540e19f4b78bae7d0","quote":"Als de plannen tegenspraak vertonen, kan de inschrijver zich op de"},{"id":"e7","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-4874bcb540e19f4b78bae7d0","quote":"voor hem meest gunstige hypothese steunen, tenzij de andere opdracht-"},{"id":"e8","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-4874bcb540e19f4b78bae7d0","quote":"documenten daarover uitsluitsel geven."},{"id":"e9","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-932fa6f41f13f017f18a57fd","quote":"Dit besluit, met uitzondering van artikel 126, treedt in"},{"id":"e10","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-932fa6f41f13f017f18a57fd","quote":"werking op 30 juni 2017."},{"id":"e11","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-dc68af44690d9fa1a1e3f8cc","quote":"TITEL 2. — Gunning bij openbare of niet-openbare procedure"},{"id":"e12","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-9f3d2d98d91bc5050790b0f1","quote":"Dit besluit, met uitzondering van artikel 126, treedt in werking op 30 juni 2017."}],"actor":{"text":"Tenderer and contracting authority interpreting contradictory contract documents.","evidenceIds":["e2","e6"]},"action":{"text":"Resolve contradictions between contract documents in the order plans, special specifications, bill of quantities or inventory.","evidenceIds":["e2","e3","e4","e5"]},"conditions":[{"text":"Art. 80 stands in Title 2 of the decree, award in the open or restricted procedure.","evidenceIds":["e11"]},{"text":"Applies unless the contract documents provide otherwise.","evidenceIds":["e1"]}],"exceptions":[{"text":"Where plans contradict each other the tenderer may rely on the most favourable hypothesis, unless other contract documents settle the point.","evidenceIds":["e6","e7","e8"]}],"timing":[{"text":"The decree entered into force on 30 June 2017, except art. 126 (art. 133).","evidenceIds":["e9","e10"]}],"limitations":["Quoted from the original publication of the royal decree of 18 April 2017 on the award of public contracts in the classic sectors in the Belgian Official Gazette of 9 May 2017, archived as source flemish-lez-annex-gazette-2017-05-09 (SHA-256 2788a896…; the archive is the whole Gazette issue, although the source is named after the Flemish low-emission-zone annex). The page is set in two columns, French and Dutch, extracted line by line, so each quotation is a fragment of one column line; the other language version was read alongside. Passage labels such as 'Art. 164' or 'Art. 50' are mechanical and sometimes name a cross-reference rather than the article.","Compared with the Justel consolidation archived as public-procurement-award-royal-decree-2017-04-18 (text updated to 14 January 2026): art. 80 reads the same in passage p-090569e22b364bda5a499fc2. Whether that wording is still in force on 9 December 2026, and any amendment after the consolidation date, was not verified.","Whether and how art. 80 applies in the negotiated procedures, the competitive dialogue or the innovation partnership (Titles 3 to 5 of the decree) is not settled by the passages cited and was not researched.","Whether the provision applies to a given contract (procedure, estimated value, contract documents that derogate) was not verified.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-30","evidenceIds":["e12"],"note":"Art. 133 of the royal decree of 18 April 2017 on the award of public contracts sets this date for the whole decree except art. 126. The archived Justel text shows no later change in the quoted parts."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-88a36eb3-8812-423e-8ad3-d6a9476b5c72

- inputSha256: `2d50ede9e8d0a59760fc37306930a88bacae298eb4257b9356136b999be00cea`
- dependencyDigests: `{}`
- passages: flemish-lez-annex-gazette-2017-05-09/p-44601816a2b13088cdf8cff3 (context), flemish-lez-annex-gazette-2017-05-09/p-f44a9bebe44ebd4eb2fd2aa3 (cited), flemish-lez-annex-gazette-2017-05-09/p-4f6514c59f43b1de1dc8099f (cited), flemish-lez-annex-gazette-2017-05-09/p-c554327136eccaaa57382acc (context), public-procurement-award-royal-decree-2017-04-18/p-f83a5ffc4f008b41a1c90a60 (context), public-procurement-award-royal-decree-2017-04-18/p-c1c6268f7de6dbcc907edb18 (cited), public-procurement-award-royal-decree-2017-04-18/p-2603e6131132958df45fd1a8 (context), public-procurement-award-royal-decree-2017-04-18/p-bd5f373e33eabc4f9caef8d0 (context), public-procurement-award-royal-decree-2017-04-18/p-9f3d2d98d91bc5050790b0f1 (cited), public-procurement-award-royal-decree-2017-04-18/p-044948be79411f54376923de (context)

```json
{"schemaVersion":"1.2.0","id":"lk-88a36eb3-8812-423e-8ad3-d6a9476b5c72","kind":"obligation","title":"Public tenders, files containing a macro or virus (royal decree of 18 April 2017, art. 45, and Report to the King): where technically necessary, a request to participate or tender containing a macro, computer virus or other harmful instruction can be considered as not received and rejected; the Report adds that the authority may not warn the tenderer immediately so that it cannot regularise by submitting a compliant document","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-f44a9bebe44ebd4eb2fd2aa3","quote":"participation ou l’offre peut être rejetée. La décision de sélection ou"},{"id":"e2","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-4f6514c59f43b1de1dc8099f","quote":"pouvoir adjudicateur ne peut pas en avertir immédiatement le candidat"},{"id":"e3","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-4f6514c59f43b1de1dc8099f","quote":"possibilité aux candidats ou soumissionnaires concernés de déposer un"},{"id":"e4","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-c1c6268f7de6dbcc907edb18","quote":"Voor zover dit technisch noodzakelijk is, kan elke aanvraag tot deelneming of offerte met een in het eerste lid bedoelde macro, computervirus of schadelijke instructie, als niet ontvangen worden beschouwd."},{"id":"e5","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-9f3d2d98d91bc5050790b0f1","quote":"Dit besluit, met uitzondering van artikel 126, treedt in werking op 30 juni 2017."}],"actor":{"text":"Candidates and tenderers submitting electronic files, and the contracting authority.","evidenceIds":["e1","e4"]},"action":{"text":"Submit tender files free of macros, viruses or other harmful instructions; otherwise the tender may be treated as not received and rejected, without an immediate warning that would allow regularisation.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Only insofar as technically necessary.","evidenceIds":["e4"]}],"limitations":["Research batch P1-110 (packages on source flemish-lez-annex-gazette-2017-05-09). That archived Official Gazette edition of 9 May 2017 is registered as the Flemish low-emission-zone annex, but the assigned passages are the Report to the King on the royal decree of 18 April 2017 on the award of public contracts in the classic sectors; the LEZ annex itself was not part of these passages.","The Report to the King is explanatory, not binding, and explains the 2017 original wording. The operative wording quoted as context comes from the Justel consolidated Dutch text of the decree (no version dates in the archive); amendments after 2017 and the wording in force for a given contract notice were not verified beyond what the consolidated text shows.","Applies only to public contracts within the classic-sector award rules (contracting authority, procedure and estimated value of the specific tender decide); private works for private clients are outside it. The contract documents of each tender can deviate where the decree allows. Not legal advice.","Report passages p-f44a9bebe44ebd4eb2fd2aa3, p-4f6514c59f43b1de1dc8099f; operative text p-c1c6268f7de6dbcc907edb18."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-30","evidenceIds":["e5"],"note":"Art. 133 of the royal decree of 18 April 2017 on the award of public contracts sets this date for the whole decree except art. 126. The archived Justel text shows no later change in the quoted parts."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-93a0c282-ef62-45c2-8205-ab7f57e73365

- inputSha256: `a88e80db2beab5c3cecc333b1426c79b0aa35fc9a854e93d56ab47745f923e39`
- dependencyDigests: `{}`
- passages: flemish-lez-annex-gazette-2017-05-09/p-58b1e12f73b74a5632f517de (context), flemish-lez-annex-gazette-2017-05-09/p-a1147adc2cd1945f4e71b83f (cited), flemish-lez-annex-gazette-2017-05-09/p-79230fbe9d6bd56db6e3ad0a (context), public-procurement-award-royal-decree-2017-04-18/p-1544bf157c6631979802f4b1 (context), public-procurement-award-royal-decree-2017-04-18/p-1d1f6863374733b672906076 (cited), public-procurement-award-royal-decree-2017-04-18/p-e007068f5693bd9acf58c3ab (context), public-procurement-act-2016/p-1e90b112d89e78f450ebf412 (context), public-procurement-act-2016/p-2b9cdc842c16c8eee9f2de68 (cited), public-procurement-act-2016/p-fd92ecc085d585d5e7f887f6 (context), public-procurement-act-2016/p-e2bad6f675c139df59307d7e (context), public-procurement-act-2016/p-05ef94cff7628ce3e4929b6c (cited), public-procurement-act-2016/p-fda56fc67e1bde69dc46bd2f (context), public-procurement-award-royal-decree-2017-04-18/p-9ebc52a36c1a8b08d9ddf42f (context), public-procurement-award-royal-decree-2017-04-18/p-75ea3212956a9ed9aa0a7e9b (cited), public-procurement-award-royal-decree-2017-04-18/p-bd5f373e33eabc4f9caef8d0 (context), public-procurement-award-royal-decree-2017-04-18/p-7e3b8c2acc112715b69d320d (context), public-procurement-award-royal-decree-2017-04-18/p-75eaaf94e46e3ca9e5eb684e (cited), public-procurement-award-royal-decree-2017-04-18/p-bd3872d580ca33f148430de1 (context), public-procurement-act-2016/p-83af246847663cbd56876e01 (context), public-procurement-act-2016/p-a87745043ee071a5a07da9ba (cited), public-procurement-act-2016/p-199e7ee7728e013c1e9386d0 (context), public-procurement-award-royal-decree-2017-04-18/p-9f3d2d98d91bc5050790b0f1 (cited), public-procurement-award-royal-decree-2017-04-18/p-044948be79411f54376923de (context)

```json
{"schemaVersion":"1.2.0","id":"lk-93a0c282-ef62-45c2-8205-ab7f57e73365","kind":"prohibition","title":"Public contracts, mandatory exclusion for a final conviction (Act of 17 June 2016, art. 67, and royal decree of 18 April 2017 on award in the classic sectors, art. 61): a candidate or tenderer that the contracting authority finds or otherwise knows to have been convicted by a final judicial decision of one of the offences specified in art. 61 of the decree (criminal organisation, bribery, fraud, terrorist offences, money laundering or terrorist financing, child labour and other forms of human trafficking, employment of illegally staying third-country nationals) is excluded at any stage and may not take part; the duty also applies where the convicted person is a member of its administrative, management or supervisory body or holds powers of representation, decision or control there; for employing illegally staying third-country nationals an administrative or judicial finding suffices; unless the operator proves sufficient corrective measures under art. 70 or the authority provides for an exceptional derogation for overriding reasons of general interest; only for five years from the conviction (offences 1° to 6°) or from the end of the infringement (7°); below the EU thresholds the authority need not verify the grounds for those persons; not for low-value contracts","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-a1147adc2cd1945f4e71b83f","quote":"1° le travail des enfants et autres formes de traite des êtres humains;"},{"id":"e2","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-a1147adc2cd1945f4e71b83f","quote":"l’occupation de ressortissants de pays tiers en séjour illégal reste"},{"id":"e3","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-a1147adc2cd1945f4e71b83f","quote":"loi. Pour les marchés dont la valeur estimée est égale ou supérieure aux"},{"id":"e4","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-a1147adc2cd1945f4e71b83f","quote":"casier judiciaire pour tous les membres des organes visés. Pour les"},{"id":"e5","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-a1147adc2cd1945f4e71b83f","quote":"marchés inférieurs aux seuils précités, il s’agit d’une faculté et non"},{"id":"e6","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-1d1f6863374733b672906076","quote":"terroristische misdrijven of strafbare feiten in verband met terroristische activiteiten als bedoeld in artikel 137 van het Strafwetboek"},{"id":"e7","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-1d1f6863374733b672906076","quote":"kinderarbeid en andere vormen van mensenhandel als bedoeld in artikel 433quinquies van het Strafwetboek"},{"id":"e8","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-1d1f6863374733b672906076","quote":"tewerkstelling van onderdanen van derde landen die illegaal in het land verblijven"},{"id":"e9","sourceId":"public-procurement-act-2016","passageId":"p-2b9cdc842c16c8eee9f2de68","quote":"sluit de aanbestedende overheid een kandidaat of inschrijver van deelname aan de plaatsingsprocedure uit, in welk stadium van de procedure ook, wanneer zij heeft vastgesteld of anderszins ervan op de hoogte is dat deze kandidaat of inschrijver door een rechterlijke beslissing met kracht van gewijsde veroordeeld is om een van de volgende misdrijven"},{"id":"e10","sourceId":"public-procurement-act-2016","passageId":"p-2b9cdc842c16c8eee9f2de68","quote":"Tenzij in het geval waarbij de kandidaat of inschrijver, overeenkomstig artikel 70, aantoont toereikende maatregelen te hebben genomen om zijn betrouwbaarheid aan te tonen"},{"id":"e11","sourceId":"public-procurement-act-2016","passageId":"p-2b9cdc842c16c8eee9f2de68","quote":"van zodra deze inbreuk is vastgesteld door een administratieve of rechterlijke beslissing, met inbegrip van een in uitvoering van artikel 49/2 van het Sociaal Strafwetboek opgestelde schriftelijke kennisgeving."},{"id":"e12","sourceId":"public-procurement-act-2016","passageId":"p-2b9cdc842c16c8eee9f2de68","quote":"In afwijking van het eerste lid kan de aanbestedende overheid aangeven dat, bij wijze van uitzondering, een afwijking op de verplichte uitsluiting kan toegestaan worden om dwingende redenen van algemeen belang."},{"id":"e13","sourceId":"public-procurement-act-2016","passageId":"p-2b9cdc842c16c8eee9f2de68","quote":"De verplichting tot uitsluiting van de kandidaat of inschrijver is ook van toepassing wanneer de bij onherroepelijk vonnis veroordeelde persoon lid is van het bestuurs-, leidinggevend of toezichthoudend orgaan van deze kandidaat of inschrijver of daarin vertegenwoordigings-, beslissings- of controlebevoegdheid heeft."},{"id":"e14","sourceId":"public-procurement-act-2016","passageId":"p-2b9cdc842c16c8eee9f2de68","quote":"zijn de aanbestedende overheden, in afwijking van het vijfde lid, echter niet verplicht het ontbreken van de in dit artikel bedoelde uitsluitingsgronden na te gaan in hoofde van de in het voormelde lid bedoelde personen."},{"id":"e15","sourceId":"public-procurement-act-2016","passageId":"p-2b9cdc842c16c8eee9f2de68","quote":"bedoelde uitsluitingen van deelname aan overheidsopdrachten gelden slechts voor een periode van vijf jaar vanaf de datum van de veroordeling."},{"id":"e16","sourceId":"public-procurement-act-2016","passageId":"p-2b9cdc842c16c8eee9f2de68","quote":"geldt slechts voor een periode van vijf jaar, vanaf de be"},{"id":"e17","sourceId":"public-procurement-act-2016","passageId":"p-2b9cdc842c16c8eee9f2de68","quote":"mogen de ondernemers niet deelnemen aan de overheidsopdracht, behalve wanneer zij overeenkomstig artikel 70 bewijzen dat zij voldoende corrigerende maatregelen hebben genomen om hun betrouwbaarheid aan te tonen ondanks de toepasselijke uitsluitingsgrond en behoudens het in de paragraaf 1, vierde lid, bedoelde geval."},{"id":"e18","sourceId":"public-procurement-act-2016","passageId":"p-2b9cdc842c16c8eee9f2de68","quote":"Wanneer zij zich in een geval van verplichte uitsluiting bevinden op de dag die volgt op de uiterste datum voor de indiening van de aanvragen tot deelneming dan wel de indiening van de offertes"},{"id":"e19","sourceId":"public-procurement-act-2016","passageId":"p-05ef94cff7628ce3e4929b6c","quote":"Als de aanbestedende overheid dat bewijs toereikend acht, wordt de betrokken kandidaat of inschrijver niet uitgesloten van de plaatsingsprocedure."},{"id":"e20","sourceId":"public-procurement-act-2016","passageId":"p-05ef94cff7628ce3e4929b6c","quote":"dat hij eventuele schade als gevolg van strafrechtelijke inbreuken of fouten heeft betaald of heeft toegezegd te zullen vergoeden, dat hij de feiten en omstandigheden heeft opgehelderd door actief mee te werken met de onderzoekende autoriteiten en dat hij concrete technische, organisatorische en personeelsmaatregelen heeft genomen"},{"id":"e21","sourceId":"public-procurement-act-2016","passageId":"p-05ef94cff7628ce3e4929b6c","quote":"Een ondernemer die bij rechterlijke beslissing met kracht van gewijsde is uitgesloten van deelneming aan plaatsingsprocedures of procedures voor de gunning van concessies mag gedurende de duur van de uitsluiting als gevolg van die beslissing geen gebruik kunnen maken van de in dit artikel geboden mogelijkheid"},{"id":"e22","sourceId":"public-procurement-act-2016","passageId":"p-05ef94cff7628ce3e4929b6c","quote":"Voor de in artikel 67 bedoelde uitsluitingsgronden, geeft de kandidaat of inschrijver, bij aanvang van de procedure, op eigen initiatief aan of hij de in de eerste paragraaf bedoelde corrigerende maatregelen heeft genomen."},{"id":"e23","sourceId":"public-procurement-act-2016","passageId":"p-05ef94cff7628ce3e4929b6c","quote":"De aanbestedende overheid geeft in de opdrachtdocumenten aan dat de onderhavige paragraaf van toepassing is."},{"id":"e24","sourceId":"public-procurement-act-2016","passageId":"p-05ef94cff7628ce3e4929b6c","quote":"(1)<W 2022-05-18/03, art. 7, 003; Inwerkingtreding : 31-05-2022>"},{"id":"e25","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-1d1f6863374733b672906076","quote":"De misdrijven die in aanmerking worden genomen voor de toepassing van de in artikel 67, "},{"id":"e26","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-75ea3212956a9ed9aa0a7e9b","quote":"treden de artikelen van de wet die nog niet in werking zijn getreden, met uitzondering van de in artikel 132 van dit besluit vermelde bepalingen, in werking op 30 juni 2017, voor de opdrachten die vanaf die datum worden bekendgemaakt of hadden moeten worden bekendgemaakt"},{"id":"e27","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-75eaaf94e46e3ca9e5eb684e","quote":"Dit besluit is uitsluitend toepasselijk op de overheidsopdrachten die onder het toepassingsgebied van titel 2 van de wet vallen."},{"id":"e28","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-75eaaf94e46e3ca9e5eb684e","quote":"Overeenkomstig artikel 92 van de wet zijn alleen de artikelen 6, 7 en 124 van dit besluit van toepassing op de in hoofdstuk 7 van titel 2 van de wet bedoelde overheidsopdrachten van beperkte waarde."},{"id":"e29","sourceId":"public-procurement-act-2016","passageId":"p-a87745043ee071a5a07da9ba","quote":"De overheidsopdrachten waarvan de geraamde waarde lager is dan 30.000 euro zijn uitsluitend onderworpen aan"},{"id":"e30","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-9f3d2d98d91bc5050790b0f1","quote":"Dit besluit, met uitzondering van artikel 126, treedt in werking op 30 juni 2017."}],"actor":{"text":"Candidates and tenderers for public contracts (for example construction companies), excluded by the contracting authority; the persons whose conviction counts include members of their administrative, management or supervisory bodies and persons with powers of representation, decision or control.","evidenceIds":["e9","e13","e17"]},"action":{"text":"May not take part in the public contract while in a situation of mandatory exclusion: the contracting authority excludes, at any stage of the procedure, a candidate or tenderer convicted by a final judicial decision of one of the offences listed in art. 67 § 1 of the Act and specified in art. 61 of the decree (1° participation in a criminal organisation, 2° bribery, 3° fraud, 4° terrorist offences or offences linked to terrorist activities, 5° money laundering or terrorist financing, 6° child labour and other forms of human trafficking, 7° employment of illegally staying third-country nationals).","evidenceIds":["e9","e17","e25","e6","e7","e8"]},"conditions":[{"text":"Only for public contracts within the scope of Title 2 of the Act of 17 June 2016 (classic sectors), art. 4 § 1 of the decree.","evidenceIds":["e27"]},{"text":"Trigger: a conviction by a final judicial decision (kracht van gewijsde) of which the authority is aware. For employing illegally staying third-country nationals (7°), exclusion also follows, without a final conviction, from an administrative or judicial decision finding the infringement, including a written notice under art. 49/2 of the Social Criminal Code.","evidenceIds":["e9","e11"]},{"text":"The duty also applies where the person convicted by final judgment (or, for 7°, named in an administrative or judicial decision) is a member of the administrative, management or supervisory body of the candidate or tenderer or has powers of representation, decision or control in it. For contracts below the thresholds for European publication the authority is not obliged to verify the absence of grounds for those persons; the exclusion duty itself is not limited to contracts above the thresholds.","evidenceIds":["e13","e14"]},{"text":"The relevant moment is the day after the closing date for requests to participate or tenders: an operator in a mandatory exclusion situation on that day may not take part.","evidenceIds":["e18","e17"]},{"text":"According to the Report to the King (explanatory, not binding), art. 61 added child labour and human trafficking and terrorist offences to the earlier list, the ground on employing illegally staying third-country nationals still applies, and for contracts at or above the EU threshold the board-member rule means in practice asking criminal record extracts for all members of those bodies, while below the thresholds this is an option and not an obligation. The Report's 'option' concerns verification, as art. 67 § 1, sixth paragraph, of the Act states.","evidenceIds":["e1","e2","e3","e4","e5"]}],"exceptions":[{"text":"No exclusion where the candidate or tenderer proves under art. 70 of the Act that it has taken sufficient measures to show its reliability despite the ground (paid or undertaken to pay compensation for damage, clarified the facts by actively cooperating with the investigating authorities, and taken concrete technical, organisational and staff measures) and the authority finds that proof sufficient; not available to an operator excluded by final judicial decision from procurement procedures for the duration of that exclusion. For the art. 67 grounds the candidate or tenderer states on its own initiative at the start of the procedure whether it has taken such measures, and the authority indicates in the contract documents that this rule applies (art. 70 § 2).","evidenceIds":["e10","e19","e20","e21","e22","e23"]},{"text":"The contracting authority may indicate that, exceptionally, a derogation from the mandatory exclusion may be allowed for overriding reasons of general interest (art. 67 § 1, fourth paragraph).","evidenceIds":["e12","e17"]},{"text":"Low-value contracts (estimated value below EUR 30,000, art. 92 of the Act) are subject only to arts. 6, 7 and 124 of the decree (art. 4 § 3), and art. 92 of the Act subjects them only to Title 1 and the scope provisions of chapter 1 of Title 2 of the Act, not to art. 67.","evidenceIds":["e28","e29"]}],"timing":[{"text":"The exclusion for offences 1° to 6° lasts only five years from the date of the conviction; for 7° only five years from the end of the infringement (art. 67 § 2).","evidenceIds":["e15","e16"]},{"text":"Art. 133 of the decree: the decree entered into force on 30 June 2017; art. 131: the provisions of the Act not yet in force entered into force on 30 June 2017 for contracts published, or for which tenders are invited, from that date. Art. 70 was amended by the Act of 18 May 2022 (art. 7: § 1 numbered, words deleted, §§ 2 and 3 inserted), in force on 31 May 2022.","evidenceIds":["e30","e26","e24"]}],"quantities":[{"text":"Five years.","evidenceIds":["e15","e16"]}],"limitations":["Research batch P1-110 (packages on source flemish-lez-annex-gazette-2017-05-09). That archived Official Gazette edition of 9 May 2017 is registered as the Flemish low-emission-zone annex, but the assigned passages are the Report to the King on the royal decree of 18 April 2017 on the award of public contracts in the classic sectors; the LEZ annex itself was not part of these passages.","The Report to the King is explanatory, not binding, and explains the 2017 original wording. The operative wording quoted as context comes from the Justel consolidated Dutch text of the decree (no version dates in the archive); amendments after 2017 and the wording in force for a given contract notice were not verified beyond what the consolidated text shows.","Applies only to public contracts within the classic-sector award rules (contracting authority, procedure and estimated value of the specific tender decide); private works for private clients are outside it. The contract documents of each tender can deviate where the decree allows. Not legal advice.","Report passage p-a1147adc2cd1945f4e71b83f; operative art. 61 of the decree from the consolidated text (p-1d1f6863374733b672906076, updated to 14 January 2026, no amendment marker in art. 61); arts. 67 (p-2b9cdc842c16c8eee9f2de68, no amendment marker), 70 (p-05ef94cff7628ce3e4929b6c) and 92 (p-a87745043ee071a5a07da9ba) of the Act of 17 June 2016 from the archived Justel consolidation (public-procurement-act-2016); no version dates in the archive, and force on 16 December 2026 was not verified against the Belgian Official Gazette. Art. 61 refers to articles of the former Criminal Code (137, 246, 250, 324bis, 433quinquies); how those references read under the new Criminal Code was not checked and no amendment of art. 61 was found.","Not covered: the exclusion grounds for tax and social security debts (art. 68 of the Act) and the optional grounds (art. 69), the verification of grounds through the ESPD and the authority's own sources, and the remedies against an exclusion decision.","Negative scenario: a construction company whose manager was finally convicted of fraud seven years before the tender deadline is not excluded on that ground (the five-year period has run); nor is a company that proves sufficient corrective measures accepted by the authority under art. 70.","LR5 improvement 2026-12-16: two blind Opus initial reviews (run-lr5-opus-w10-931b-a and -b, package lp-931b0ad05d4c438eb9fc010f) found that the record omitted the final-conviction trigger, the art. 70 self-cleaning exception, the general-interest derogation and the five-year limits, and misread the below-threshold rule as making exclusion optional. Rewritten from the archived arts. 67, 70 and 92 of the Act of 17 June 2016: final-conviction trigger and the administrative finding for 7°, the full circle of persons, the below-threshold relief from verification only, self-cleaning, general-interest derogation, five-year limits, low-value exclusion and entry into force; the Report's statements are attributed to it. Kept as one record: art. 61 only specifies the offences of the single art. 67 duty."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-05-31","evidenceIds":["e24","e26"],"note":"Latest start among the parts stated here: the present wording of art. 70 of the Act of 17 June 2016 on corrective measures, in force 31 May 2022 according to the Justel marker (Act of 18 May 2022, art. 7). The exclusion of art. 67 and art. 61 of the royal decree of 18 April 2017 carry no amendment marker and applied before, to contracts published, or for which tenders were invited, from 30 June 2017 (decree, arts. 131 and 133). The decree is archived as updated to 14 January 2026; art. 61 names offences by articles of the Penal Code, and later changes were not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9f8a076b-3603-4a90-a431-c50606d984b6

- inputSha256: `7e5f6c12a28d7ba684f932db747a83959f3b06b8199a24fe9ebfc406c0b7b2f6`
- dependencyDigests: `{}`
- passages: flemish-lez-annex-gazette-2017-05-09/p-006083f8a78e4714875260cd (context), flemish-lez-annex-gazette-2017-05-09/p-663fa25a79c3be07eb186914 (cited), flemish-lez-annex-gazette-2017-05-09/p-490291cab6225a7ecf599501 (cited), flemish-lez-annex-gazette-2017-05-09/p-1c34ee71d0d5887b5057dabb (context), flemish-lez-annex-gazette-2017-05-09/p-88da1fa39e3e3476f7dbdaa5 (context), flemish-lez-annex-gazette-2017-05-09/p-932fa6f41f13f017f18a57fd (cited), flemish-lez-annex-gazette-2017-05-09/p-d8f1908b26b2c0b4e13bbd70 (context), public-procurement-award-royal-decree-2017-04-18/p-bd5f373e33eabc4f9caef8d0 (context), public-procurement-award-royal-decree-2017-04-18/p-9f3d2d98d91bc5050790b0f1 (cited), public-procurement-award-royal-decree-2017-04-18/p-044948be79411f54376923de (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9f8a076b-3603-4a90-a431-c50606d984b6","kind":"prohibition","title":"Public contracts, one tender per tenderer (royal decree of 18 April 2017 on award in the classic sectors, art. 54 §§ 2-3, original 2017 text): a tenderer may submit only one tender per contract (or per accepted solution in a competitive dialogue), without prejudice to negotiations, later and final tenders where the procedure allows them, and to variants or tenders for several lots where permitted; each participant in a group without legal personality counts as a tenderer for this rule; unless the contract documents provide otherwise the rule does not apply to the negotiated procedure without prior publication","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-663fa25a79c3be07eb186914","quote":"§ 2. Een inschrijver kan slechts één offerte per opdracht indienen of,"},{"id":"e2","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-663fa25a79c3be07eb186914","quote":"in geval van concurrentiegerichte dialoog, per aanvaarde oplossing. De"},{"id":"e3","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-663fa25a79c3be07eb186914","quote":"Het eerste lid doet geen afbreuk aan de mogelijkheid of verplichting"},{"id":"e4","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-663fa25a79c3be07eb186914","quote":"om één of meerdere varianten in te dienen of een offerte voor één of"},{"id":"e5","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-663fa25a79c3be07eb186914","quote":"Voor de toepassing van de onderhavige paragraaf wordt elke"},{"id":"e6","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-663fa25a79c3be07eb186914","quote":"deelnemer aan een combinatie van ondernemers zonder rechtspersoon-"},{"id":"e7","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-663fa25a79c3be07eb186914","quote":"lijkheid beschouwd als een inschrijver."},{"id":"e8","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-490291cab6225a7ecf599501","quote":"onderhavige bepaling niet van toepassing in de onderhandelings-"},{"id":"e9","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-490291cab6225a7ecf599501","quote":"procedure zonder voorafgaande bekendmaking."},{"id":"e10","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-932fa6f41f13f017f18a57fd","quote":"Dit besluit, met uitzondering van artikel 126, treedt in"},{"id":"e11","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-932fa6f41f13f017f18a57fd","quote":"werking op 30 juni 2017."},{"id":"e12","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-663fa25a79c3be07eb186914","quote":"indiening van de initiële offerte belet echter niet dat, voor zover"},{"id":"e13","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-663fa25a79c3be07eb186914","quote":"toegelaten in de betreffende plaatsingsprocedure, onderhandelingen"},{"id":"e14","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-663fa25a79c3be07eb186914","quote":"worden gevoerd en daaropvolgende offertes worden ingediend, noch"},{"id":"e15","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-663fa25a79c3be07eb186914","quote":"dat de definitieve offerte wordt ingediend."},{"id":"e16","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-9f3d2d98d91bc5050790b0f1","quote":"Dit besluit, met uitzondering van artikel 126, treedt in werking op 30 juni 2017."}],"actor":{"text":"Tenderer, including each participant in a group without legal personality.","evidenceIds":["e1","e5","e6","e7"]},"action":{"text":"Submits no more than one tender per contract (or per accepted solution in a competitive dialogue).","evidenceIds":["e1","e2"]},"exceptions":[{"text":"Submitting the initial tender does not prevent negotiations, subsequent tenders and the final tender, insofar as the award procedure allows them.","evidenceIds":["e12","e13","e14","e15"]},{"text":"Variants and tenders for one or more lots remain possible where the law permits them.","evidenceIds":["e3","e4"]},{"text":"Unless the contract documents provide otherwise, the rule does not apply to the negotiated procedure without prior publication.","evidenceIds":["e8","e9"]}],"timing":[{"text":"The decree entered into force on 30 June 2017, except art. 126 (art. 133).","evidenceIds":["e10","e11"]}],"limitations":["Quoted from the original publication of the royal decree of 18 April 2017 on the award of public contracts in the classic sectors in the Belgian Official Gazette of 9 May 2017, archived as source flemish-lez-annex-gazette-2017-05-09 (SHA-256 2788a896…; the archive is the whole Gazette issue, although the source is named after the Flemish low-emission-zone annex). The page is set in two columns, French and Dutch, extracted line by line, so each quotation is a fragment of one column line; the other language version was read alongside. Passage labels such as 'Art. 164' or 'Art. 50' are mechanical and sometimes name a cross-reference rather than the article.","Compared with the Justel consolidation archived as public-procurement-award-royal-decree-2017-04-18 (text updated to 14 January 2026): art. 54 §§ 2-3 read the same in passage p-7a6abbe490de4472c5592da8. Whether that wording is still in force on 9 December 2026, and any amendment after the consolidation date, was not verified.","The consequence of submitting two tenders is not stated in the quoted paragraphs and was not researched.","Whether the provision applies to a given contract (procedure, estimated value, contract documents that derogate) was not verified.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-30","evidenceIds":["e16"],"note":"Art. 133 of the royal decree of 18 April 2017 on the award of public contracts sets this date for the whole decree except art. 126. The archived Justel text shows no later change in the quoted parts."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a75aba77-319d-4fbe-bd6f-14595d6b7cde

- inputSha256: `666122905d14639f41b8dba361e14d290c805ff240e9134864f2a9ac7d9a739b`
- dependencyDigests: `{}`
- passages: flemish-lez-annex-gazette-2017-05-09/p-0850912b460762ad60d89ead (context), flemish-lez-annex-gazette-2017-05-09/p-8d33c716e7a6b571ae506250 (cited), flemish-lez-annex-gazette-2017-05-09/p-885753b2a1bbf384cc00d011 (context), public-procurement-award-royal-decree-2017-04-18/p-92d13c4c80ce6eb8e79bd5c4 (context), public-procurement-award-royal-decree-2017-04-18/p-aec265eeedadec7d6e0ca1bf (cited), public-procurement-award-royal-decree-2017-04-18/p-6f9d89cebf05e9cd6d1ed1c2 (context), public-procurement-award-royal-decree-2017-04-18/p-bd5f373e33eabc4f9caef8d0 (context), public-procurement-award-royal-decree-2017-04-18/p-9f3d2d98d91bc5050790b0f1 (cited), public-procurement-award-royal-decree-2017-04-18/p-044948be79411f54376923de (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a75aba77-319d-4fbe-bd6f-14595d6b7cde","kind":"threshold","title":"Public tenders, works references (royal decree of 18 April 2017, art. 68, and Report to the King): as proof of technical capacity a list of works carried out may be requested covering at most the last five years (main supplies or services: three years), but to ensure enough competition the contracting authority may also take into account relevant works carried out more than five years ago","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-8d33c716e7a6b571ae506250","quote":"la liste porte au maximum sur les cinq dernières années."},{"id":"e2","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-8d33c716e7a6b571ae506250","quote":"maximum les trois dernières années. Un assouplissement a toutefois été"},{"id":"e3","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-8d33c716e7a6b571ae506250","quote":"travaux/fournitures/services pertinents exécutés il y a plus de cinq ans"},{"id":"e4","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-aec265eeedadec7d6e0ca1bf","quote":"een lijst van de werken die gedurende de afgelopen periode van maximaal vijf jaar werden verricht en vergezeld gaat van certificaten die bewijzen dat de belangrijkste werken naar behoren zijn uitgevoerd"},{"id":"e5","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-aec265eeedadec7d6e0ca1bf","quote":"indien noodzakelijk om een toereikend mededingingsniveau te waarborgen, kunnen de aanbestedende overheden aangeven dat bewijs van relevante werken die langer dan vijf jaar geleden zijn verricht toch in aanmerking wordt genomen"},{"id":"e6","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-9f3d2d98d91bc5050790b0f1","quote":"Dit besluit, met uitzondering van artikel 126, treedt in werking op 30 juni 2017."}],"actor":{"text":"Construction companies providing works references for selection, and the contracting authority.","evidenceIds":["e1"]},"action":{"text":"Provide references of works carried out in at most the last five years, unless the authority also accepts older relevant works.","evidenceIds":["e1","e3","e4","e5"]},"conditions":[{"text":"The list of works is accompanied by certificates showing that the most important works were properly carried out.","evidenceIds":["e4"]}],"exceptions":[{"text":"Older relevant works (more than five years) are also taken into account where the authority so indicates, if needed to ensure sufficient competition.","evidenceIds":["e3","e5"]}],"quantities":[{"text":"Five years for works; three years for main supplies or services.","evidenceIds":["e1","e2"]}],"limitations":["Research batch P1-110 (packages on source flemish-lez-annex-gazette-2017-05-09). That archived Official Gazette edition of 9 May 2017 is registered as the Flemish low-emission-zone annex, but the assigned passages are the Report to the King on the royal decree of 18 April 2017 on the award of public contracts in the classic sectors; the LEZ annex itself was not part of these passages.","The Report to the King is explanatory, not binding, and explains the 2017 original wording. The operative wording quoted as context comes from the Justel consolidated Dutch text of the decree (no version dates in the archive); amendments after 2017 and the wording in force for a given contract notice were not verified beyond what the consolidated text shows.","Applies only to public contracts within the classic-sector award rules (contracting authority, procedure and estimated value of the specific tender decide); private works for private clients are outside it. The contract documents of each tender can deviate where the decree allows. Not legal advice.","Report passage p-8d33c716e7a6b571ae506250; operative art. 68 § 4, 1° quoted from the consolidated text (p-aec265eeedadec7d6e0ca1bf, updated to 14 January 2026, no amendment marker in art. 68). Whether the documents of a given tender accept older references must be checked per tender."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-30","evidenceIds":["e6"],"note":"Art. 133 of the royal decree of 18 April 2017 on the award of public contracts sets this date for the whole decree except art. 126. The archived Justel text shows no later change in the quoted parts."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a9d84fae-47ea-4832-a99c-6c176e589bcd

- inputSha256: `7b9e5bfa1f11ad2bc3b9786817a2c3ac8e49dfb90913f16d8638470a8cae29cb`
- dependencyDigests: `{}`
- passages: flemish-lez-annex-gazette-2017-05-09/p-4874bcb540e19f4b78bae7d0 (context), flemish-lez-annex-gazette-2017-05-09/p-361e5203fd34abd9e4bdcdbd (cited), flemish-lez-annex-gazette-2017-05-09/p-e5e534c964f5f217c3ee73a9 (context), flemish-lez-annex-gazette-2017-05-09/p-88da1fa39e3e3476f7dbdaa5 (context), flemish-lez-annex-gazette-2017-05-09/p-932fa6f41f13f017f18a57fd (cited), flemish-lez-annex-gazette-2017-05-09/p-d8f1908b26b2c0b4e13bbd70 (context), flemish-lez-annex-gazette-2017-05-09/p-837788606339fe166a2ce1e8 (context), flemish-lez-annex-gazette-2017-05-09/p-dc68af44690d9fa1a1e3f8cc (cited), flemish-lez-annex-gazette-2017-05-09/p-ec53d154dd9fdec4a45eb757 (context), public-procurement-award-royal-decree-2017-04-18/p-bd5f373e33eabc4f9caef8d0 (context), public-procurement-award-royal-decree-2017-04-18/p-9f3d2d98d91bc5050790b0f1 (cited), public-procurement-award-royal-decree-2017-04-18/p-044948be79411f54376923de (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a9d84fae-47ea-4832-a99c-6c176e589bcd","kind":"deadline","title":"Public contracts, errors or omissions in the contract documents (royal decree of 18 April 2017 on award in the classic sectors, art. 81, original 2017 text): an economic operator that finds errors or omissions in the contract documents making it impossible to set its price or compare tenders reports them immediately and in writing to the contracting authority, in any case at least ten days before the final date for receipt of tenders unless the shortened receipt period makes that impossible; the authority decides whether a corrective notice or other adapted publication, and if needed a longer submission period, is warranted","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-361e5203fd34abd9e4bdcdbd","quote":"Art. 81. Als een ondernemer in de opdrachtdocumenten fouten of"},{"id":"e2","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-361e5203fd34abd9e4bdcdbd","quote":"leemten ontdekt die van die aard zijn dat ze de prijsberekening of de"},{"id":"e3","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-361e5203fd34abd9e4bdcdbd","quote":"vergelijking van de offertes onmogelijk maken, meldt hij dit onmiddel-"},{"id":"e4","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-361e5203fd34abd9e4bdcdbd","quote":"lijk en schriftelijk aan de aanbestedende overheid. Alleszins verwittigt"},{"id":"e5","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-361e5203fd34abd9e4bdcdbd","quote":"hij haar ten laatste tien dagen vóór de uiterste datum voor de ontvangst"},{"id":"e6","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-361e5203fd34abd9e4bdcdbd","quote":"van de offertes, tenzij zulks onmogelijk is door de inkorting van de"},{"id":"e7","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-361e5203fd34abd9e4bdcdbd","quote":"voldoende belangrijk zijn om tot een rechtszettingsbericht over te gaan"},{"id":"e8","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-932fa6f41f13f017f18a57fd","quote":"Dit besluit, met uitzondering van artikel 126, treedt in"},{"id":"e9","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-932fa6f41f13f017f18a57fd","quote":"werking op 30 juni 2017."},{"id":"e10","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-dc68af44690d9fa1a1e3f8cc","quote":"TITEL 2. — Gunning bij openbare of niet-openbare procedure"},{"id":"e11","sourceId":"public-procurement-award-royal-decree-2017-04-18","passageId":"p-9f3d2d98d91bc5050790b0f1","quote":"Dit besluit, met uitzondering van artikel 126, treedt in werking op 30 juni 2017."}],"actor":{"text":"Economic operator preparing a tender.","evidenceIds":["e1"]},"action":{"text":"Reports errors or omissions in the contract documents immediately and in writing to the contracting authority.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Art. 81 stands in Title 2 of the decree, award in the open or restricted procedure.","evidenceIds":["e10"]},{"text":"The errors or omissions make price calculation or comparison of tenders impossible.","evidenceIds":["e2","e3"]}],"exceptions":[{"text":"The ten-day limit does not apply where the shortened receipt period makes it impossible.","evidenceIds":["e6"]}],"timing":[{"text":"At the latest ten days before the final date for receipt of tenders.","evidenceIds":["e5"]},{"text":"The authority then decides on a corrective notice and, if needed, a longer submission period.","evidenceIds":["e7"]},{"text":"The decree entered into force on 30 June 2017, except art. 126 (art. 133).","evidenceIds":["e8","e9"]}],"limitations":["Quoted from the original publication of the royal decree of 18 April 2017 on the award of public contracts in the classic sectors in the Belgian Official Gazette of 9 May 2017, archived as source flemish-lez-annex-gazette-2017-05-09 (SHA-256 2788a896…; the archive is the whole Gazette issue, although the source is named after the Flemish low-emission-zone annex). The page is set in two columns, French and Dutch, extracted line by line, so each quotation is a fragment of one column line; the other language version was read alongside. Passage labels such as 'Art. 164' or 'Art. 50' are mechanical and sometimes name a cross-reference rather than the article.","Compared with the Justel consolidation archived as public-procurement-award-royal-decree-2017-04-18 (text updated to 14 January 2026): art. 81 reads the same in passage p-aa93c6c1a929c1ab3fc2a51e. Whether that wording is still in force on 9 December 2026, and any amendment after the consolidation date, was not verified.","Whether and how art. 81 applies in the negotiated procedures, the competitive dialogue or the innovation partnership (Titles 3 to 5 of the decree) is not settled by the passages cited and was not researched.","Art. 82 of the same decree (read as context, not claimed): after the final date for submitting tenders, as extended, the tenderer can no longer rely on errors or omissions in the bill of quantities or inventory supplied by the authority, nor on defects of form, errors or omissions in its own tender.","Whether the provision applies to a given contract (procedure, estimated value, contract documents that derogate) was not verified.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-30","evidenceIds":["e11"],"note":"Art. 133 of the royal decree of 18 April 2017 on the award of public contracts sets this date for the whole decree except art. 126. The archived Justel text shows no later change in the quoted parts."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### fire-safety-royal-decree-1994 p-78eef66e950c559626319777 (cited by lk-e45f43dc-080a-4a46-acfc-40f416723c85, lk-f1ac4a9e-1955-4501-b2cd-4af16779f706, lk-f2b2085d-ecde-4e66-bf19-d4a97bd4a8ee, lk-f39acfe4-2022-43de-8c38-4e8d897dccae)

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

### fire-safety-royal-decree-1994 p-c9132d78cf8069fe6fb3f442 (cited by lk-e45f43dc-080a-4a46-acfc-40f416723c85, lk-f1ac4a9e-1955-4501-b2cd-4af16779f706, lk-f2b2085d-ecde-4e66-bf19-d4a97bd4a8ee)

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

### fire-safety-royal-decree-1994 p-8ae280be87ceb59a7c68ba7c (cited by lk-e45f43dc-080a-4a46-acfc-40f416723c85, lk-f1ac4a9e-1955-4501-b2cd-4af16779f706, lk-f2b2085d-ecde-4e66-bf19-d4a97bd4a8ee)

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

### fire-safety-royal-decree-1994 p-b9dca0cac0892553208bed84 (context by lk-e45f43dc-080a-4a46-acfc-40f416723c85, lk-f1ac4a9e-1955-4501-b2cd-4af16779f706, lk-f2b2085d-ecde-4e66-bf19-d4a97bd4a8ee, lk-f39acfe4-2022-43de-8c38-4e8d897dccae)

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

### fire-safety-royal-decree-1994 p-3263ada213a4e01118f846d1 (cited by lk-e45f43dc-080a-4a46-acfc-40f416723c85, lk-f1ac4a9e-1955-4501-b2cd-4af16779f706, lk-f2b2085d-ecde-4e66-bf19-d4a97bd4a8ee, lk-f39acfe4-2022-43de-8c38-4e8d897dccae)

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

### fire-safety-royal-decree-1994 p-2b875e301a928e0600cc0a97 (cited by lk-e45f43dc-080a-4a46-acfc-40f416723c85, lk-f1ac4a9e-1955-4501-b2cd-4af16779f706, lk-f2b2085d-ecde-4e66-bf19-d4a97bd4a8ee, lk-f39acfe4-2022-43de-8c38-4e8d897dccae)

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

### fire-safety-royal-decree-1994 p-097bcd5d7ec882c4a7d2202b (cited by lk-e45f43dc-080a-4a46-acfc-40f416723c85, lk-f1ac4a9e-1955-4501-b2cd-4af16779f706, lk-f2b2085d-ecde-4e66-bf19-d4a97bd4a8ee, lk-f39acfe4-2022-43de-8c38-4e8d897dccae)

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

### fire-safety-royal-decree-1994 p-3ef6aee48e5bf3bcc7717fc2 (cited by lk-e45f43dc-080a-4a46-acfc-40f416723c85, lk-f1ac4a9e-1955-4501-b2cd-4af16779f706, lk-f2b2085d-ecde-4e66-bf19-d4a97bd4a8ee, lk-f39acfe4-2022-43de-8c38-4e8d897dccae)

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

### fire-safety-royal-decree-1994 p-926f7104e483401b3cace260 (context by lk-e45f43dc-080a-4a46-acfc-40f416723c85, lk-f1ac4a9e-1955-4501-b2cd-4af16779f706, lk-f2b2085d-ecde-4e66-bf19-d4a97bd4a8ee, lk-f39acfe4-2022-43de-8c38-4e8d897dccae, lk-f9011f22-d116-4de8-b33a-c13dc73441be)

```text
Tekst
```

### fire-safety-royal-decree-1994 p-cf0feb19503e93013f112731 (cited by lk-e45f43dc-080a-4a46-acfc-40f416723c85, lk-f1ac4a9e-1955-4501-b2cd-4af16779f706, lk-f2b2085d-ecde-4e66-bf19-d4a97bd4a8ee, lk-f39acfe4-2022-43de-8c38-4e8d897dccae, lk-f9011f22-d116-4de8-b33a-c13dc73441be)

```text
Artikel 1. <KB 2003-04-04/58, art. 1, 005; Inwerkingtreding : 04-04-2003> De technische specificaties die opgenomen zijn in de bijlagen van dit besluit zijn van toepassing op :
- de op te richten gebouwen;
- de uitbreidingen aan bestaande gebouwen maar beperkt tot het gedeelte van de uitbreiding.
De basisnormen zijn niet van toepassing op bestaande gebouwen.
Als " bestaande gebouwen " worden beschouwd :
- de hoge en middelhoge gebouwen waarvoor de bouwaanvraag werd ingediend vóór 26 mei 1995;
- de lage gebouwen waarvoor de bouwaanvraag werd ingediend vóór 1 januari 1998.
```

### fire-safety-royal-decree-1994 p-82402def7f88840bbc03af64 (cited by lk-e45f43dc-080a-4a46-acfc-40f416723c85, lk-f1ac4a9e-1955-4501-b2cd-4af16779f706, lk-f2b2085d-ecde-4e66-bf19-d4a97bd4a8ee, lk-f39acfe4-2022-43de-8c38-4e8d897dccae, lk-f9011f22-d116-4de8-b33a-c13dc73441be)

```text
Art. 2.Deze technische specificaties zijn van toepassing op alle [1 ...]1 gebouwen zoals gedefinieerd in de bijlagen bij dit besluit ongeacht hun bestemming.
[1 Ongeacht of een technische specificatie een versoepeling of een verzwaring van de eis inzake brandveiligheid inhoudt, geldt dat een gebouw wordt verondersteld eveneens aan bepaalde technische specificaties te voldoen indien dit gebouw aan de overeenstemmende technische specificaties voldoet die van toepassing zijn op een willekeurig gebouw van dezelfde categorie waarvoor de aanvraag voor de bouw later werd ingediend.]1
----------
(1)<KB 2016-12-07/20, art. 2, 009; Inwerkingtreding : 01-04-2017>
```

### fire-safety-royal-decree-1994 p-91b384087c9ead6fedf813f5 (context by lk-e45f43dc-080a-4a46-acfc-40f416723c85, lk-f1ac4a9e-1955-4501-b2cd-4af16779f706, lk-f2b2085d-ecde-4e66-bf19-d4a97bd4a8ee, lk-f39acfe4-2022-43de-8c38-4e8d897dccae)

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

### fire-safety-royal-decree-1994 p-e99e147582f9239107ca3408 (cited by lk-f9011f22-d116-4de8-b33a-c13dc73441be)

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

### fire-safety-royal-decree-1994 p-e46cdf67c030602e930fb46a (cited by lk-f9011f22-d116-4de8-b33a-c13dc73441be)

```text
1.2 Terminologie
De definities van punt 5.12 van bijlage 1 zijn van toepassing op het huidige hoofdstuk.
1.3 Vereiste criteria
De afdichting van de doorvoering moet het scheidend vermogen van de wand behouden, dit wil zeggen het vermogen om te voldoen aan de criteria van de vlamdichtheid (E) en de thermische isolatie (I) op de plaats van de doorvoeringen.
Voor enkelvoudige doorvoeringen van leidingen met een diameter kleiner dan of gelijk aan 160 mm zonder isolatie of met onbrandbare isolatie mag het criteria van thermische isolatie verwaarloosd worden; het onbrandbaar isolatiemateriaal beantwoordt aan de klassering A2-s1, d0.
1.4 Vereiste tijdsduur
De afdichting moet voldoen aan de vereiste criteria gedurende tenminste dezelfde tijdsduur als vereist voor de wand.
Voor een wand van een leidingenkoker is de vereiste duur evenwel
- tenminste de helft van de tijdsduur van de brandweerstand vereist voor de kokerwand, en
- een minimale tijdsduur van 30 minuten.
1.5 Vaststelling van de productenkenmerken
De brandweerstand van de afdichting in termen van vlamdichtheid E en thermische isolatie I mag aangetoond zijn
- door de toepassing van de bepalingen van punt 2.1 van de bijlage 1
of
- door de toepassing van één van de typeoplossingen beschreven in punten 1.6, 1.7 en 1.8 van deze bijlage.
1.6 Typeoplossing A - Afdichten van een enkelvoudige doorvoering met mortel of steenwol
Een eenvoudige afdichting van de doorvoering met mortel of met steenwol biedt voldoende waarborgen om de aangegeven vereiste brandweerstand niet nadelig te beïnvloeden indien voldaan wordt aan volgende voorwaarden.
1.6.1 Voorwaarden betreffende de bouwelementen
De bouwelementen waarin de doorvoeringen zijn aangebracht hebben een brandweerstand van tenminste EI 60.
1.6.2 Maximale diameter van de leiding in functie van de vereiste brandweerstand
```

### fire-safety-royal-decree-1994 p-4c0aaf50936615db468829ae (context by lk-f9011f22-d116-4de8-b33a-c13dc73441be)

```text
In tabel 7.1 zijn de maximale diameters van de leidingen door bouwelementen weergegeven waarvoor een eenvoudige afdichting met mortel of steenwol de aangegeven vereiste brandweerstand niet nadelig beïnvloedt.
(Tabel niet opgenomen om technische redenen, zie B.St. van 21-09-2012, p. 58560)
Tabel 7.1. Maximale diameter (mm) voor leidingen gewoon afgedicht met mortel of steenwol
1.6.3 Voorwaarden betreffende de afdichting met mortel
De leidingen worden rondom volledig afgedicht met een mortel en dit over een afdichtingdiepte (Lm) van minstens 50 mm voor een vereiste brandweerstand E 30 en E 60 en van minstens 70 mm voor een vereiste brandweerstand E 120; er kan rekening gehouden worden met de dikte van een eventuele bepleistering voor het verkrijgen van de afdichtingsdiepte.
De afdichting gebeurt bij voorkeur langs beide zijden van het bouwelement; de afdichtingsdiepte Lm wordt verkregen door het optellen van de dikte langs elke zijde met een minimum van 25 mm per zijde.
Als de afdichting maar langs één zijde gerealiseerd wordt, moet de afdichtingsdiepte langs deze zijde de volgende zijn : A => Lm. (zie plaat 7.1a)
In geval van een lichte scheidingswand (of een bouwelement met een grote holle binnenruimte in het algemeen) zal de afdichting meestal langs beide zijden moeten gebeuren om de vereiste dikte te kunnen realiseren. (zie plaat 7.1b)
1.6.4 Voorwaarden betreffende de afdichting met steenwol
De leidingen worden rondom volledig afgedicht met steenwol en dit over een totale diepte van minstens 50 mm. (zie plaat 7.2)
De afdichting mag langs één zijde gebeuren.
De steenwol dient goed stevig aangedrukt te worden in het bouwelement.
In geval van een lichte scheidingswand is in de kern ter plaatse van de doorvoering een isolatiemateriaal met zodanige dichtheid aangebracht dat het stevig aangedrukt kan worden. De afdichting met steenwol gebeurt bovendien langs beide zijden van het bouwelement.
1.6.5 Voorwaarden betreffende de afdichting met mortel en steenwol
De afdichting kan bestaan uit een combinatie van mortel en steenwol op voorwaarde dat tenminste voor één van de materialen aan de voorwaarden bepaald in 1.6.3, respectievelijk 1.6.4, voldaan is.
1.6.6 Voorwaarden betreffende de ophanging en de bevestiging van de leidingen.
De leidingen moeten opgehangen en bevestigd zijn volgens de regels van goed vakmanschap. De bevestigingen het dichtst bij het bouwelement mogen niet verder dan 500 mm langs weerszijden ervan gelegen zijn. (zie plaat 7.3)
1.7 Typeoplossing B - Enkelvoudige doorvoering met een mantelbuis.
Wanneer de regels van de goede praktijk het gebruik van een mantelbuis voorschrijven, wordt de vereiste brandweerstand niet nadelig beïnvloed indien voldaan is aan volgende voorwaarden.
1.7.1 Voorwaarden betreffende de bouwelementen
```

### fire-safety-royal-decree-1994 p-d49c680e04eff7146a085b71 (context by lk-f9011f22-d116-4de8-b33a-c13dc73441be)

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

### fire-safety-royal-decree-1994 p-611a2d01d1699e8ef3873114 (context by lk-f9011f22-d116-4de8-b33a-c13dc73441be)

```text
Art. 3.De test- en klasseringsmethoden bedoeld in de bijlagen bij dit besluit zijn van toepassing zolang zij niet zijn vervangen door technische specificaties geconcretiseerd ter uitvoering [1 van de Verordening (EU) nr. 305/2011, van het Europees parlement en de Raad van 9 maart 2011 tot vaststelling van geharmoniseerde voorwaarden voor het verhandelen van bouwproducten en tot intrekking van Richtlijn 89/106/EEG van de Raad]1.
Wanneer, gedurende diezelfde periode, met de nodige dokumenten wordt bewezen dat een produkt voldoet aan de eisen van onderhavig besluit, overeenkomstig met gelijkwaardige test- en klasseringsmethodes in een andere Lid-Staat van de E.E.G., wordt dit produkt geacht te voldoen aan de technische specificaties vastgesteld in dit besluit.
----------
(1)<KB 2016-12-07/20, art. 3, 009; Inwerkingtreding : 01-04-2017>
```

### flemish-lez-annex-gazette-2017-05-09 p-9050fdbe06cfec6bba6c7359 (context by lk-039dd4be-7068-40e8-89fb-a361560272f4)

```text
à ce principe lorsque les documents ont été rédigés dans l’une des principe wordt evenwel afgeweken wanneer de documenten in één van
langues nationales belges. de Belgische landstalen zijn opgesteld.
Le paragraphe 2 vise les documents du marché qui sont rédigés en Paragraaf 2 heeft betrekking op de opdrachtdocumenten die in
plusieurs langues. L’interprétation des pièces a dès lors lieu dans la verschillende talen zijn opgesteld. De interpretatie van de stukken
langue de la demande de participation ou de l’offre, à condition que les gebeurt bijgevolg in de taal van de aanvraag tot deelneming of van de
documents du marché soient établis dans cette langue. offerte, mits de opdrachtdocumenten in die taal zijn opgesteld.
```

### flemish-lez-annex-gazette-2017-05-09 p-cf97fbbd23e3280626f727cc (cited by lk-039dd4be-7068-40e8-89fb-a361560272f4)

```text
Art. 54. Cet article reprend en le modifiant l’article 54 de l’arrêté Art. 54. Dit artikel neemt in een gewijzigde vorm artikel 54 van het
royal du 15 juillet 2011. Il précise qu’un candidat ne peut remettre koninklijk besluit van 15 juli 2011 over. Het bepaalt dat een kandidaat
qu’une seule demande de participation par marché. De même, le slechts één aanvraag tot deelneming per opdracht mag indienen. De
soumissionnaire ne peut remettre qu’une seule offre par marché. Ce inschrijver mag ook slechts één offerte per opdracht indienen. Dit
principe ne fait toutefois pas obstacle au fait qu’il reste possible pour un principe verhindert evenwel niet dat een inschrijver, in voorkomend
soumissionnaire de déposer le cas échéant une offre initiale, plusieurs geval, nog steeds een initiële offerte, meerdere opeenvolgende offertes
offres successives faisant suite à des négociations et une offre finale. na de onderhandelingen en een definitieve offerte kan indienen.
De plus, cette disposition n’empêche pas, dans le dialogue compétitif, Bovendien belet deze bepaling niet dat de deelnemers aan een
les participants d’introduire plusieurs solutions au cours du dialogue, concurrentiegerichte dialoog meerdere oplossingen mogen voorstellen
qui feront, le cas échéant, chacune l’objet d’une offre finale. tijdens de dialoog, die desgevallend elk het voorwerp zullen uitmaken
van een definitieve offerte.
MONITEUR BELGE — 09.05.2017 — BELGISCH STAATSBLAD 55365
En outre, l’introduction d’une ou de plusieurs variantes ou l’intro- Verder blijft het mogelijk om een of meer varianten of een offerte voor
duction d’une offre comportant un ou plusieurs lots pour un même één of meer percelen in te dienen voor eenzelfde opdracht. Indien vrije
marché reste possible. Il est à noter que lorsque l’introduction de varianten toegestaan zijn, kunnen verschillende varianten betrekking
variantes libres est possible, plusieurs de celles-ci peuvent porter sur un hebben op een of meer posten, behoudens andersluidende bepaling in
ou plusieurs postes, sauf disposition contraire dans les documents du de opdrachtdocumenten.
marché.
Enfin, contrairement à l’article 54 de l’arrêté royal du 15 juillet 2011, In tegenstelling tot artikel 54 van het koninklijk besluit van
il n’est désormais plus précisé que les documents du marché peuvent 15 juli 2011 wordt voortaan niet meer bepaald dat de opdrachtdocu-
```

### flemish-lez-annex-gazette-2017-05-09 p-639a0f4fab5c18faecb5fcd0 (context by lk-039dd4be-7068-40e8-89fb-a361560272f4)

```text
limiter le nombre de lots pour lesquels un soumissionnaire peut menten het aantal percelen kunnen beperken waarvoor een inschrijver
remettre offre, ces précisions ayant été développées dans la loi, en son een offerte mag indienen, aangezien deze preciseringen te vinden zijn
```

### flemish-lez-annex-gazette-2017-05-09 p-3c85188c55eb9dec6573c198 (cited by lk-039dd4be-7068-40e8-89fb-a361560272f4)

```text
article 58. De même, la précision selon laquelle le soumissionnaire peut in artikel 58 van de wet. Ook de precisering dat de inschrijver een
remettre offre pour un, pour plusieurs ou pour la totalité des lots, a offerte kan indienen voor één, voor meerdere of voor alle percelen werd
également été transférée dans la loi. ondergebracht in de wet.
Il est également précisé que chaque participant à un groupement Er wordt tevens verduidelijkt dat elke deelnemer aan een combinatie
d’opérateurs économiques est considéré comme un soumissionnaire. van ondernemers als een inschrijver wordt beschouwd. Dit belet echter
Néanmoins, un opérateur économique qui introduit une demande de niet dat een ondernemer die afzonderlijk een aanvraag tot deelneming
participation séparée, peut également participer à un groupement indient ook kan deelnemen aan een combinatie van ondernemers die
d’opérateurs économiques qui introduit aussi une demande de parti- eveneens een aanvraag tot deelneming indient. Tenslotte wordt nog
cipation. Il est enfin précisé qu’outre l’offre introduite par un groupe- verduidelijkt dat naast de offerte van een combinatie van ondernemers,
ment d’opérateurs économiques, aucune offre ne peut être introduite geen offerte kan ingediend worden door één of meerdere deelnemers
par un ou plusieurs participants à ce groupement. aan deze combinatie.
Il est précisé au paragraphe 3, conformément à ce qui est prévu à De derde paragraaf bepaalt, in lijn met wat voorzien is in artikel 106
l’article 106 de l’arrêté royal du 15 juillet 2011 que, sauf disposition van het koninklijk besluit van 15 juli 2011, dat behoudens andersluid-
contraire dans les documents du marché, la présente disposition n’est end beding in de opdrachtdocumenten, de hier besproken bepaling niet
pas d’application en cas de procédure négociée sans publication van toepassing is in de onderhandelingsprocedure zonder vooraf-
préalable. gaande bekendmaking.
```

### flemish-lez-annex-gazette-2017-05-09 p-27edf54e9b5841cd9c25de08 (context by lk-039dd4be-7068-40e8-89fb-a361560272f4)

```text
Art. 55. Cet article reprend l’article 55 de l’arrêté royal du Art. 55. Dit artikel neemt artikel 55 van het koninklijk besluit van
15 juillet 2011. L’alinéa 1er rappelle la règle selon laquelle, dans les 15 juli 2011 over. Het eerste lid herinnert aan de regel volgens dewelke,
procédures se déroulant en deux phases, seuls les candidats sélection- bij procedures die twee fasen omvatten, enkel de geselecteerden een
nés peuvent remettre offre. Cette disposition est désormais applicable offerte mogen indienen. Deze bepaling is voortaan niet alleen van
non seulement à la procédure restreinte, à la procédure négociée avec toepassing op de niet-openbare procedure, de onderhandelingsproce-
publication préalable, au dialogue compétitif mais également au dure met voorafgaande bekendmaking en de concurrentiegerichte
partenariat d’innovation. dialoog, maar ook op het innovatiepartnerschap.
L’alinéa 2 demeure inchangé. Ainsi, un pouvoir adjudicateur qui Het tweede lid blijft ongewijzigd. Zo dient een aanbestedende
entend accepter qu’un groupement d’opérateurs économiques compre- overheid die aan een combinatie van ondernemers die een geselec-
nant un candidat sélectionné et un ou plusieurs candidats non teerde en één of meer niet-geselecteerden omvat toestemming wenst te
sélectionnés introduise une offre, doit l’indiquer dans les documents du geven om een offerte in te dienen, dit in de opdrachtdocumenten te
marché. En l’absence d’une telle indication, l’introduction d’une telle vermelden. Bij ontstentenis van zulke vermelding is de indiening van
offre n’est pas autorisée et celle-ci sera dès lors substantiellement een dergelijke offerte niet toegestaan en zal deze dan ook substantieel
irrégulière. onregelmatig zijn.
En ce qui concerne la partie de la phrase “ un candidat sélectionné et Wat de zinsnede “en één of meer niet-geselecteerde personen” betreft
une ou plusieurs personnes non sélectionnées” dans l’alinéa 2, il y a lieu in het tweede lid, dient te worden verduidelijkt dat hiermee niet alleen
de préciser que sont visés non seulement les opérateurs économiques wordt gedoeld op die ondernemers die deelnemen aan de procedure
participant à la procédure mais qui n’ont pas été sélectionnés, mais maar niet geselecteerd werden, maar ook op ondernemers die nog niet
également les opérateurs économiques qui n’ont pas encore participé à deelnamen aan de procedure.
la procédure.
```

### public-procurement-award-royal-decree-2017-04-18 p-899e04bcf19fb3c3653ac52f (context by lk-039dd4be-7068-40e8-89fb-a361560272f4)

```text
Art. 53.§ 1. Onverminderd de toepassing van de gecoördineerde wetten op het gebruik van de talen in bestuurszaken geeft de aanbestedende overheid in de aankondiging van opdracht of, bij ontstentenis daarvan, in de andere opdrachtdocumenten aan in welke taal of talen de kandidaten of inschrijvers hun aanvraag tot deelneming of hun offerte mogen indienen.
[1 De aanbestedende overheid kan aan de kandidaat of de inschrijver een vertaling vragen van de bijlagen die in een andere taal gesteld zijn dan die van de aankondiging van opdracht of, bij ontstentenis daarvan, van de andere opdrachtdocumenten. Hetzelfde geldt ten aanzien van de inlichtingen en documenten die worden voorgelegd in het kader van het nazicht van de uitsluitingsgronden, het voldoen aan de toepasselijke selectiecriteria of het voldoen, in voorkomend geval, aan de regels voor de beperking van het aantal kandidaten, alsook ten aanzien van de in artikel 59, 2°, bedoelde statuten, akten en inlichtingen.]1
§ 2. Zo de opdrachtdocumenten in meer dan één taal zijn opgesteld, gebeurt de interpretatie van de stukken in de taal van de aanvraag tot deelneming of de offerte, voor zover de opdrachtdocumenten in die taal zijn opgesteld.
----------
(1)<KB 2018-04-15/01, art. 35, 003; Inwerkingtreding : 28-04-2018>
```

### public-procurement-award-royal-decree-2017-04-18 p-7a6abbe490de4472c5592da8 (cited by lk-039dd4be-7068-40e8-89fb-a361560272f4)

```text
Art. 54. § 1. Een kandidaat mag slechts één aanvraag tot deelneming per opdracht indienen.
§ 2. Een inschrijver kan slechts één offerte per opdracht indienen of, in geval van concurrentiegerichte dialoog, per aanvaarde oplossing. De indiening van de initiële offerte belet echter niet dat, voor zover toegelaten in de betreffende plaatsingsprocedure, onderhandelingen worden gevoerd en daaropvolgende offertes worden ingediend, noch dat de definitieve offerte wordt ingediend.
Het eerste lid doet geen afbreuk aan de mogelijkheid of verplichting om één of meerdere varianten in te dienen of een offerte voor één of meerdere percelen in het kader van eenzelfde opdracht, voor zover dit toegelaten wordt krachtens respectievelijk artikel 56 dan wel artikel 58 van de wet.
Voor de toepassing van de onderhavige paragraaf wordt elke deelnemer aan een combinatie van ondernemers zonder rechtspersoonlijkheid beschouwd als een inschrijver.
§ 3. Behoudens andersluidende beding in de opdrachtdocumenten is de onderhavige bepaling niet van toepassing in de onderhandelingsprocedure zonder voorafgaande bekendmaking.
```

### public-procurement-award-royal-decree-2017-04-18 p-e06ca399bd2de8b8fd824ab3 (context by lk-039dd4be-7068-40e8-89fb-a361560272f4)

```text
Art. 55. In een niet-openbare procedure, in een mededingingsprocedure met onderhandeling, in een concurrentiegerichte dialoog en in een innovatiepartnerschap mogen enkel de geselecteerde kandidaten een offerte indienen.
Nochtans kunnen de opdrachtdocumenten toestaan dat de offerte wordt ingediend door een combinatie van ondernemers bestaande uit een geselecteerde en één of meer niet-geselecteerde personen.
Anderzijds kunnen de opdrachtdocumenten het gezamenlijk indienen van één enkele offerte door meerdere geselecteerde kandidaten beperken of verbieden, teneinde een voldoende mededinging te waarborgen.
```

### public-procurement-award-royal-decree-2017-04-18 p-bd5f373e33eabc4f9caef8d0 (context by lk-039dd4be-7068-40e8-89fb-a361560272f4, lk-0a7645d9-aedb-4ab5-a721-1fad8c5c0cef, lk-16c0c153-cbda-4a83-9c57-65cd1dba6df6, lk-4bb0ca0d-63fe-48b4-ab75-47435e5b0e62, lk-5a1885e3-2288-401c-9292-3ac30e689ff8, lk-8694ca27-760f-4dab-af84-84a330b93bf9, lk-877ae1d6-dfbe-4383-b8d7-4b723de7b4ce, lk-88a36eb3-8812-423e-8ad3-d6a9476b5c72, lk-93a0c282-ef62-45c2-8205-ab7f57e73365, lk-9f8a076b-3603-4a90-a431-c50606d984b6, lk-a75aba77-319d-4fbe-bd6f-14595d6b7cde, lk-a9d84fae-47ea-4832-a99c-6c176e589bcd)

```text
Art. 132.Voor de overheidsopdrachten die onder het toepassingsveld van titel 2 van de wet vallen, [1 treedt artikel 14, § 1, eerste lid, van de wet]1 in werking op een van de volgende data voor de opdrachten die vanaf die datum worden bekendgemaakt of hadden moeten worden bekendgemaakt, alsook voor de opdrachten waarvoor, bij ontstentenis van een verplichting tot voorafgaande bekendmaking, vanaf de desbetreffende datum wordt uitgenodigd tot het indienen van een offerte :
1° 30 juni 2017, wanneer deze bepalingen worden toegepast door aankoopcentrales;
2° 30 juni 2017 voor de opdrachten waarbij gebruik wordt gemaakt van dynamische aankoopsystemen, elektronische veilingen of elektronische catalogi;
3° 18 oktober 2018 voor de opdrachten, andere dan onder 1° of 2°, waarvan de geraamde waarde gelijk is aan of hoger is dan de drempel voor de Europese bekendmaking;
4° 1 januari 2020 voor de opdrachten, andere dan onder 1° of 2°, waarvan de geraamde waarde lager is dan de drempel voor de Europese bekendmaking.
[1 Voor de overheidsopdrachten die onder het toepassingsgebied van titel 2 van de wet vallen, treedt artikel 73, § 2, van de wet in werking op 18 april 2018 voor de opdrachten die vanaf die datum worden bekendgemaakt of hadden moeten worden bekendgemaakt, alsook voor de opdrachten waarvoor, bij ontstentenis van een verplichting tot voorafgaande bekendmaking, vanaf die datum wordt uitgenodigd tot het indienen van een offerte.]1
----------
(1)<KB 2018-04-15/01, art. 44, 003; Inwerkingtreding : 18-04-2018>
```

### public-procurement-award-royal-decree-2017-04-18 p-9f3d2d98d91bc5050790b0f1 (cited by lk-039dd4be-7068-40e8-89fb-a361560272f4, lk-0a7645d9-aedb-4ab5-a721-1fad8c5c0cef, lk-16c0c153-cbda-4a83-9c57-65cd1dba6df6, lk-4bb0ca0d-63fe-48b4-ab75-47435e5b0e62, lk-5a1885e3-2288-401c-9292-3ac30e689ff8, lk-8694ca27-760f-4dab-af84-84a330b93bf9, lk-877ae1d6-dfbe-4383-b8d7-4b723de7b4ce, lk-88a36eb3-8812-423e-8ad3-d6a9476b5c72, lk-93a0c282-ef62-45c2-8205-ab7f57e73365, lk-9f8a076b-3603-4a90-a431-c50606d984b6, lk-a75aba77-319d-4fbe-bd6f-14595d6b7cde, lk-a9d84fae-47ea-4832-a99c-6c176e589bcd)

```text
Art. 133. Dit besluit, met uitzondering van artikel 126, treedt in werking op 30 juni 2017.
```

### public-procurement-award-royal-decree-2017-04-18 p-044948be79411f54376923de (context by lk-039dd4be-7068-40e8-89fb-a361560272f4, lk-0a7645d9-aedb-4ab5-a721-1fad8c5c0cef, lk-16c0c153-cbda-4a83-9c57-65cd1dba6df6, lk-4bb0ca0d-63fe-48b4-ab75-47435e5b0e62, lk-5a1885e3-2288-401c-9292-3ac30e689ff8, lk-8694ca27-760f-4dab-af84-84a330b93bf9, lk-877ae1d6-dfbe-4383-b8d7-4b723de7b4ce, lk-88a36eb3-8812-423e-8ad3-d6a9476b5c72, lk-93a0c282-ef62-45c2-8205-ab7f57e73365, lk-9f8a076b-3603-4a90-a431-c50606d984b6, lk-a75aba77-319d-4fbe-bd6f-14595d6b7cde, lk-a9d84fae-47ea-4832-a99c-6c176e589bcd)

```text
Artikel 126 treedt in werking op 1 mei 2018.
Slotbepaling
```

### flemish-lez-annex-gazette-2017-05-09 p-fab81862701604ce3a58921d (context by lk-0a7645d9-aedb-4ab5-a721-1fad8c5c0cef)

```text
§ 2. Lorsque plusieurs offres régulières, considérées comme équiva- § 2. Wanneer verscheidene regelmatige offertes in gelijke mate als
lentes, sont jugées économiquement les plus avantageuses, afin de les economisch meest voordelige worden beschouwd, vraagt de aanbes-
départager, le pouvoir adjudicateur invite les soumissionnaires concer- tedende overheid de inschrijvers in kwestie met het oog op een
nés à présenter des propositions écrites de rabais ou d’amélioration de beslissing schriftelijke prijsverminderingen of verbeteringsvoorstellen
leur offre. voor hun offerte in te dienen.
Si par la suite subsistent encore des offres équivalentes, le pouvoir Zijn de offertes daarna nog gelijkwaardig, dan houdt de aanbested-
adjudicateur procède à un tirage au sort auquel les soumissionnaires ende overheid een loting waartoe de betrokkenen worden uitgenodigd.
concernés sont invités.
Le présent paragraphe n’est pas d’application à l’enchère électroni- De onderhavige paragraaf is niet van toepassing op de elektronische
que, qui est régie par l’article 111, alinéa 2. veiling, in welk geval artikel 111, tweede lid, van toepassing is.
CHAPITRE 7. — Conclusion du marché HOOFDSTUK 7. — Sluiting van de opdracht
```

### flemish-lez-annex-gazette-2017-05-09 p-98fb064d0e4e989c80d7187e (cited by lk-0a7645d9-aedb-4ab5-a721-1fad8c5c0cef)

```text
Art. 88. La conclusion du marché a lieu par la notification à Art. 88. De sluiting van de opdracht gebeurt door de kennisgeving
l’adjudicataire de l’approbation de son offre et elle ne peut être affectée van de goedkeuring van zijn offerte aan de opdrachtnemer en mag niet
d’aucune réserve. onderhevig zijn aan enig voorbehoud.
La notification est effectuée par les plateformes électroniques visées à De kennisgeving gebeurt via de elektronische platformen bedoeld in
l’article 14, § 7, de la loi, par courrier électronique ou par fax et, le même artikel 14, § 7, van de wet, per e-mail of per fax en, dezelfde dag, per
jour, par envoi recommandé. aangetekende zending.
La notification est effectuée valablement et en temps utile dans le De kennisgeving is geldig en tijdig gedaan binnen de eventueel
délai d’engagement éventuellement prolongé au sens de l’article 58. verlengde verbintenistermijn bedoeld in artikel 58.
```

### flemish-lez-annex-gazette-2017-05-09 p-7d97c364d1a82ef78506f3bc (context by lk-0a7645d9-aedb-4ab5-a721-1fad8c5c0cef)

```text
Art. 89. Lorsque le délai d’engagement éventuellement prolongé Art. 89. Als de eventueel verlengde verbintenistermijn verstrijkt
expire sans que le marché ne soit conclu et que le pouvoir adjudicateur zonder dat de opdracht is gesloten en de aanbestedende overheid in dit
ne fait pas, à ce stade, application de l’article 85 de la loi, il procède stadium geen toepassing maakt van artikel 85 van de wet, gaat ze als
selon les modalités suivantes. volgt te werk.
Avant d’attribuer le marché, le pouvoir adjudicateur demande par Vooraleer de opdracht te gunnen, vraagt de aanbestedende overheid
écrit au soumissionnaire concerné s’il consent au maintien de son offre. schriftelijk aan de inschrijver in kwestie of hij instemt met het behoud
Si ledit soumissionnaire y consent sans réserve, le pouvoir adjudicateur van zijn offerte. Als die inschrijver daarmee zonder voorbehoud
procède à l’attribution et à la conclusion du marché. instemt, gaat de aanbestedende overheid over tot de gunning en de
sluiting van de opdracht.
Lorsque le soumissionnaire concerné ne consent au maintien de son Indien de inschrijver in kwestie slechts instemt met het behoud van
offre qu’à la condition d’obtenir une modification de celle-ci, le marché zijn offerte mits hij een wijziging van zijn offerte krijgt, gebeuren de
est attribué et conclu compte tenu de la modification demandée si le gunning en de sluiting van de opdracht met inbegrip van de gevraagde
soumissionnaire justifie la modification par des circonstances surve- wijziging indien de inschrijver de wijziging verantwoordt op grond van
nues postérieurement à l’heure et la date ultime de l’introduction des omstandigheden die zich na het uiterste uur en datum voor de
offres et que l’offre ainsi modifiée demeure celle qui est économique- indiening van de offertes hebben voorgedaan en de aldus gewijzigde
ment la plus avantageuse. offerte de economisch meest voordelige blijft.
Lorsque le soumissionnaire concerné ne consent pas au maintien de Als de inschrijver in kwestie niet instemt met het behoud van zijn
son offre ou que la modification demandée ne s’avère pas justifiée ou offerte of de gevraagde wijziging niet gerechtvaardigd blijkt of de
que l’offre modifiée ne demeure pas économiquement la plus avanta- gewijzigde offerte niet de economisch meest voordelige blijft, richt de
geuse, le pouvoir adjudicateur : aanbestedende overheid zich :
```

### flemish-lez-annex-gazette-2017-05-09 p-88da1fa39e3e3476f7dbdaa5 (context by lk-0a7645d9-aedb-4ab5-a721-1fad8c5c0cef, lk-16c0c153-cbda-4a83-9c57-65cd1dba6df6, lk-1daf7393-9e67-464e-bec5-c29d7a57374e, lk-5a1885e3-2288-401c-9292-3ac30e689ff8, lk-877ae1d6-dfbe-4383-b8d7-4b723de7b4ce, lk-9f8a076b-3603-4a90-a431-c50606d984b6, lk-a9d84fae-47ea-4832-a99c-6c176e589bcd)

```text
MONITEUR BELGE — 09.05.2017 — BELGISCH STAATSBLAD 55451
```

### flemish-lez-annex-gazette-2017-05-09 p-932fa6f41f13f017f18a57fd (cited by lk-0a7645d9-aedb-4ab5-a721-1fad8c5c0cef, lk-16c0c153-cbda-4a83-9c57-65cd1dba6df6, lk-1daf7393-9e67-464e-bec5-c29d7a57374e, lk-5a1885e3-2288-401c-9292-3ac30e689ff8, lk-877ae1d6-dfbe-4383-b8d7-4b723de7b4ce, lk-9f8a076b-3603-4a90-a431-c50606d984b6, lk-a9d84fae-47ea-4832-a99c-6c176e589bcd)

```text
Art. 133. Le présent arrêté, à l’exception de l’article 126, entre en Art. 133. Dit besluit, met uitzondering van artikel 126, treedt in
vigueur le 30 juin 2017. werking op 30 juni 2017.
L’article 126 entre en vigueur le 1er mai 2018. Artikel 126 treedt in werking op 1 mei 2018.
Disposition finale Slotbepaling
```

### flemish-lez-annex-gazette-2017-05-09 p-d8f1908b26b2c0b4e13bbd70 (context by lk-0a7645d9-aedb-4ab5-a721-1fad8c5c0cef, lk-16c0c153-cbda-4a83-9c57-65cd1dba6df6, lk-1daf7393-9e67-464e-bec5-c29d7a57374e, lk-5a1885e3-2288-401c-9292-3ac30e689ff8, lk-877ae1d6-dfbe-4383-b8d7-4b723de7b4ce, lk-9f8a076b-3603-4a90-a431-c50606d984b6, lk-a9d84fae-47ea-4832-a99c-6c176e589bcd)

```text
Art. 134. Le Premier Ministre est chargé de l’exécution du présent Art. 134. De Eerste Minister is belast met de uitvoering van dit
arrêté. besluit.
Donné à Bruxelles, le 18 avril 2017. Gegeven te Brussel, 18 april 2017.
PHILIPPE FILIP
Par le Roi : Van Koningswege :
Le Premier Ministre, De Eerste Minister,
Ch. MICHEL Ch. MICHEL
Annexe 1re à l’arrête royal du 18 avril 2017 relatif à la passation des marchés publics dans les secteurs classiques
Organismes et personnes au sens de l’article 5, de l’arrêté royal
- Académie royale de Langue et de Littérature française
- Académie royale de Médicine de Belgique
- Académie royale des Sciences d’Outre-Mer
- Académie royale des Sciences, des Lettres et des Beaux-Arts de Belgique
- Agence bruxelloise de l’Energie ASBL
- Agence bruxelloise pour l’Entreprise
- Agence de Développement territorial pour la Région de Bruxelles-Capitale
- Agence de Stimulation économique
- Agence de Stimulation technologique
- Agence des Appels aux Services de Secours
- Agence fédérale de Contrôle nucléaire
```

### flemish-lez-annex-gazette-2017-05-09 p-837788606339fe166a2ce1e8 (context by lk-0a7645d9-aedb-4ab5-a721-1fad8c5c0cef, lk-1daf7393-9e67-464e-bec5-c29d7a57374e, lk-5a1885e3-2288-401c-9292-3ac30e689ff8, lk-877ae1d6-dfbe-4383-b8d7-4b723de7b4ce, lk-a9d84fae-47ea-4832-a99c-6c176e589bcd)

```text
§ 4. Sans préjudice de l’article 39, § 7, alinéa 2, de la loi, le présent § 4. De onderhavige paragraaf is van toepassing op het regelmatig-
paragraphe s’applique à la vérification de la régularité des offres autres heidsonderzoek van de offertes die geen finale offertes zijn bij de
que les offres finales, pour les marchés dont le montant estimé est égal opdrachten met een geraamde waarde gelijk aan of hoger dan de
ou supérieur au seuil fixé pour la publicité européenne et pour lesquels drempel voor de Europese bekendmaking waarbij gebruik wordt
il est fait usage d’une procédure permettant une négociation. Lorsqu’il gemaakt van een procedure waarin onderhandelingen toegelaten zijn
55438 MONITEUR BELGE — 09.05.2017 — BELGISCH STAATSBLAD
s’agit d’une offre finale, le paragraphe 3 s’applique. en onverminderd artikel 39, § 7, tweede lid, van de wet. Wanneer het
een finale offerte betreft is paragraaf 3 van toepassing.
Lorsqu’une offre comporte plusieurs irrégularités non substantielles Wanneer een offerte die meerdere niet substantiële onregelmatighe-
qui du fait de leur cumul ou de leur combinaison, sont de nature à avoir den bevat die door hun cumulatie of combinatie de in paragraaf 1,
les effets visés au paragraphe 1er, alinéa 3, le pouvoir adjudicateur offre derde lid, bedoelde gevolgen teweeg brengen, verschaft de aanbested-
au soumissionnaire la possibilité de régulariser ces irrégularités avant ende overheid de inschrijver de mogelijkheid om deze onregelmatig-
d’entamer les négociations. heden te regulariseren vóór de onderhandelingen worden aangevat.
Le pouvoir adjudicateur déclare nulle l’offre affectée d’une irrégula- De aanbestedende overheid verklaart de offerte die een substantiële
rité substantielle, sauf disposition contraire dans les documents du onregelmatigheid bevat nietig, behalve indien anders is bepaald in de
marché. Dans ce dernier cas, il donne la possibilité au soumissionnaire opdrachtdocumenten. In dat laatste geval verschaft zij de inschrijver de
de régulariser cette irrégularité avant d’entamer les négociations, à mogelijkheid om een substantiële onregelmatigheid te regulariseren
moins que le pouvoir adjudicateur n’ait indiqué à propos de ladite vóór de onderhandelingen worden aangevat, tenzij de aanbestedende
irrégularité qu’elle ne peut faire l’objet d’une régularisation. overheid ten aanzien van de betreffende onregelmatigheid heeft
aangegeven dat deze geen voorwerp kan uitmaken van regularisatie.
```

### flemish-lez-annex-gazette-2017-05-09 p-dc68af44690d9fa1a1e3f8cc (cited by lk-0a7645d9-aedb-4ab5-a721-1fad8c5c0cef, lk-1daf7393-9e67-464e-bec5-c29d7a57374e, lk-5a1885e3-2288-401c-9292-3ac30e689ff8, lk-877ae1d6-dfbe-4383-b8d7-4b723de7b4ce, lk-a9d84fae-47ea-4832-a99c-6c176e589bcd)

```text
§ 5. Sans préjudice du paragraphe 2 et de l’article 39, § 7, alinéa 2, de § 5. De onderhavige paragraaf is van toepassing op het regelmatig-
la loi, le présent paragraphe s’applique à la vérification de la régularité heidsonderzoek van de offertes bij de opdrachten met een geraamde
des offres, pour les marchés dont le montant estimé est inférieur au waarde lager dan de drempel voor de Europese bekendmaking waarbij
seuil fixé pour la publicité européenne et pour lesquels il est fait usage gebruik wordt gemaakt van een procedure waarin onderhandelingen
d’une procédure permettant une négociation. Le pouvoir adjudicateur toegelaten zijn en onverminderd paragraaf 2 en artikel 39, § 7,
décide soit de déclarer nulle l’offre affectée d’une irrégularité substan- tweede lid, van de wet. De aanbestedende overheid beslist om hetzij de
tielle, soit de faire régulariser cette irrégularité. Il en va de même si substantieel onregelmatige offerte nietig te verklaren, hetzij om deze
l’offre est affectée de plusieurs irrégularités non substantielles lorsque onregelmatigheid te laten regulariseren. Hetzelfde geldt indien de
celles-ci, du fait de leur cumul ou de leur combinaison, sont de nature offerte meerdere niet-substantiële onregelmatigheden bevat, wanneer
à avoir les effets visés au paragraphe 1er, alinéa 3. de cumulatie of combinatie ervan de in paragraaf 1, derde lid, bedoelde
gevolgen teweeg brengt.
TITRE 2. — Attribution en procédure ouverte et en procédure restreinte TITEL 2. — Gunning bij openbare of niet-openbare procedure
er
CHAPITRE 1 . — Forme et contenu des offres HOOFDSTUK 1. — Vorm en inhoud van de offerte
```

### flemish-lez-annex-gazette-2017-05-09 p-ec53d154dd9fdec4a45eb757 (context by lk-0a7645d9-aedb-4ab5-a721-1fad8c5c0cef, lk-1daf7393-9e67-464e-bec5-c29d7a57374e, lk-5a1885e3-2288-401c-9292-3ac30e689ff8, lk-877ae1d6-dfbe-4383-b8d7-4b723de7b4ce, lk-a9d84fae-47ea-4832-a99c-6c176e589bcd)

```text
Art. 77. Lorsqu’aux documents du marché est joint un formulaire Art. 77. Als bij de opdrachtdocumenten een formulier is gevoegd
destiné à établir l’offre et à compléter le métré récapitulatif ou voor het opmaken van de offerte en het invullen van de samenvattende
l’inventaire, le soumissionnaire en fait usage. A défaut d’utiliser ce opmeting of de inventaris, maakt de inschrijver daarvan gebruik. Doet
formulaire, il supporte l’entière responsabilité de la parfaite concor- hij dit niet, dan draagt hij de volle verantwoordelijkheid voor de
dance entre les documents qu’il a utilisés et le formulaire. volledige overeenstemming van de door hem aangewende documenten
met het formulier.
```

### flemish-lez-annex-gazette-2017-05-09 p-c4d6f31fbb97d8105e7cfce8 (context by lk-16c0c153-cbda-4a83-9c57-65cd1dba6df6)

```text
Art. 64. Les dispositions de la présente section sont également Art. 64. De bepalingen van deze afdeling zijn individueel toepasse-
applicables individuellement : lijk op :
1° à tous les participants qui introduisent ensemble une demande de 1° alle deelnemers die samen een aanvraag tot deelneming indienen
participation et ont l’intention de constituer, en cas de sélection, un en de intentie hebben om, ingeval van selectie, een combinatie van
groupement d’opérateurs économiques; ondernemers op te richten;
2° à tous les participants qui, en tant que groupement d’opérateurs 2° alle deelnemers die samen een offerte indienen als combinatie van
économiques, déposent ensemble une offre; et ondernemers; en
3° aux tiers à la capacité desquels il est fait appel, conformément à 3° de derden op wiens draagkracht wordt beroep gedaan overeen-
l’article 73, § 1er. komstig artikel 73, § 1.
Section 3. — Critères de sélection, recours à des sous-traitants Afdeling 3. — Selectiecriteria, beroep op onderaannemers
et autres entités en op andere entiteiten
```

### flemish-lez-annex-gazette-2017-05-09 p-06fc7f89a69ed0cb3dfc4d64 (cited by lk-16c0c153-cbda-4a83-9c57-65cd1dba6df6)

```text
Art. 65. Sans préjudice de l’article 42, § 3, alinéa 1er, 2°, de la loi, les Art. 65. Onverminderd artikel 42, § 3, eerste lid, 2°, van de wet,
critères de sélection ainsi que les moyens de preuve acceptables sont worden de selectiecriteria alsook de aanvaardbare bewijsmiddelen
indiqués par le pouvoir adjudicateur dans l’avis de marché ou, en door de aanbestedende overheid vermeld in de aankondiging van de
absence d’un tel avis, dans les documents du marché. opdracht of, in afwezigheid van een dergelijke aankondiging, in de
opdrachtdocumenten.
55432 MONITEUR BELGE — 09.05.2017 — BELGISCH STAATSBLAD
Le pouvoir adjudicateur a l’obligation d’assortir chacun des critères De aanbestedende overheid is verplicht om elk kwalitatief selectie-
de sélection qualitative de caractère économique, financier et/ou criterium van economische, financiële en/of technische aard, te verbin-
technique, d’un niveau d’exigence approprié, sauf si l’un des critères den aan een gepast niveau, behalve wanneer één van de gebruikte
utilisés ne se prête pas à la fixation d’un tel niveau. criteria zich daar niet toe leent.
Si le pouvoir adjudicateur utilise un critère économique, financier ou Indien de aanbestedende overheid een economisch, financieel of
technique, ne se prêtant pas à la fixation d’un niveau, ce critère doit être technisch criterium gebruikt dat zich niet leent tot de vaststelling van
assorti d’un second critère de même type qui se prête à une telle een niveau, moet dit criterium gepaard gaan met een tweede criterium
fixation. van dezelfde aard dat zich wel daartoe leent.
Chaque critère doit être formulé de façon suffisamment précise pour Elk criterium moet geformuleerd worden op een voldoende duide-
permettre de procéder à la sélection des candidats ou des soumission- lijke wijze teneinde de selectie van de kandidaten of van de inschrijvers
naires. toe te laten.
```

### flemish-lez-annex-gazette-2017-05-09 p-36dcedaec8043a967661e532 (context by lk-16c0c153-cbda-4a83-9c57-65cd1dba6df6)

```text
Art. 66. En ce qui concerne l’aptitude à exercer l’activité profession- Art. 66. Met betrekking tot de geschiktheid om de beroepsactiviteit
nelle, le pouvoir adjudicateur peut imposer aux opérateurs économi- uit te oefenen kan de aanbestedende overheid van ondernemers eisen
ques d’être inscrits sur un registre professionnel ou sur un registre du dat zij zijn ingeschreven bij een van de in de lidstaat van vestiging
commerce de leur Etat membre d’établissement, visé à l’annexe 10, ou bijgehouden beroeps- of handelsregisters, als omschreven in bijlage 10,
de se conformer à toute autre exigence énoncée dans ladite annexe. of dat zij voldoen aan andere eisen in die bijlage.
En cas de procédures de passation de marché de services, lorsque les Bij plaatsingsprocedures van opdrachten voor diensten kan de
opérateurs économiques ont besoin d’une autorisation spécifique ou aanbestedende overheid, voor zover ondernemers moeten beschikken
doivent être membres d’une organisation spécifique pour pouvoir over een bepaalde vergunning of lid moeten zijn van een bepaalde
fournir dans leur pays d’origine le service concerné, le pouvoir organisatie om in hun land van herkomst de betrokken dienst te
adjudicateur peut leur demander de prouver qu’ils possèdent cette verlenen, van deze ondernemers eisen dat zij het bewijs leveren van die
autorisation ou qu’ils appartiennent à cette organisation. vergunning of van dat lidmaatschap.
```

### flemish-lez-annex-gazette-2017-05-09 p-af73e413f7abfb7e6d39fc7f (context by lk-16c0c153-cbda-4a83-9c57-65cd1dba6df6)

```text
§ 3. La preuve des capacités techniques et professionnelles des § 3. De technische en beroepsbekwaamheid van de ondernemer kan
opérateurs économiques peut être fournie par un ou plusieurs des worden aangetoond op één of meer van de wijzen bedoeld in
moyens énumérés au paragraphe 4 selon la nature, la quantité ou paragraaf 4, naargelang de aard, de hoeveelheid of het belang en het
l’importance, et l’utilisation des travaux, des fournitures ou des gebruik van de werken, leveringen of diensten.
services.
```

### flemish-lez-annex-gazette-2017-05-09 p-bebfb0aed914ab91088d5ce1 (cited by lk-16c0c153-cbda-4a83-9c57-65cd1dba6df6)

```text
§ 4. Les moyens de preuve attestant des capacités techniques des § 4. Bewijsmiddelen van de technische bekwaamheid van de
opérateurs économiques sont : ondernemer zijn :
1° les listes suivantes : 1° de volgende lijsten :
a) une liste des travaux exécutés au cours des cinq dernières années a) een lijst van de werken die gedurende de afgelopen periode van
au maximum, assortie de certificats de bonne exécution et de résultats maximaal vijf jaar werden verricht en vergezeld gaat van certificaten
pour les travaux les plus importants; le cas échéant, afin de garantir un die bewijzen dat de belangrijkste werken naar behoren zijn uitgevoerd,
niveau de concurrence suffisant, les pouvoirs adjudicateurs peuvent zowel met betrekking tot de wijze van uitvoering als met betrekking tot
indiquer que les éléments de preuve relatifs à des travaux exécutés il y het resultaat; indien noodzakelijk om een toereikend mededingingsni-
a plus de cinq ans seront pris en compte; veau te waarborgen, kunnen de aanbestedende overheden aangeven
dat bewijs van relevante werken die langer dan vijf jaar geleden zijn
verricht toch in aanmerking wordt genomen;
b) une liste des principales fournitures effectuées ou des principaux b) een lijst van de voornaamste leveringen of diensten die gedurende
services fournis au cours des trois dernières années au maximum, de afgelopen periode van maximaal drie jaar werden verricht, met
indiquant le montant, la date et le destinataire public ou privé. Le cas vermelding van het bedrag, de datum en van de publiek- of privaat-
échéant, afin de garantir un niveau de concurrence suffisant, les rechtelijke instanties waarvoor zij bestemd waren. Indien noodzakelijk
pouvoirs adjudicateurs peuvent indiquer que les éléments de preuve om een toereikend mededingingsniveau te waarborgen, kunnen de
relatifs à des fournitures effectuées ou des services pertinents fournis il aanbestedende overheden aangeven dat bewijs van relevante leverin-
y a plus de trois ans seront pris en compte; gen of diensten die langer dan drie jaar geleden zijn geleverd of
verleend toch in aanmerking wordt genomen;
2° l’indication des techniciens ou des organismes techniques, qu’ils 2° de opgave van de al dan niet tot de onderneming van de
```

### flemish-lez-annex-gazette-2017-05-09 p-2c97f83339c46be528d6a32e (cited by lk-16c0c153-cbda-4a83-9c57-65cd1dba6df6)

```text
soient ou non intégrés à l’entreprise de l’opérateur économique, en ondernemer behorende technici of technische organen, in het bijzonder
particulier de ceux qui sont responsables du contrôle de la qualité et, van die welke belast zijn met de kwaliteitscontrole en, in het geval van
lorsqu’il s’agit de marchés publics de travaux, auquel l’entrepreneur overheidsopdrachten voor werken, van die welke de aannemer ter
pourra faire appel pour l’exécution des travaux; beschikking zullen staan om de werken uit te voeren;
3° la description de l’équipement technique, des mesures employées 3° de beschrijving van de technische uitrusting van de ondernemer,
par l’opérateur économique pour s’assurer de la qualité et des moyens van de maatregelen die hij treft om de kwaliteit te waarborgen en van
d’étude et de recherche de son entreprise; de mogelijkheden van zijn onderneming ten aanzien van studie en
onderzoek;
4° l’indication des systèmes de gestion et de suivi de la chaîne 4° de vermelding van de systemen voor het beheer van de
d’approvisionnement que l’opérateur économique pourra mettre en toeleveringsketen en de traceersystemen die de ondernemer kan
œuvre lors de l’exécution du marché; toepassen in het kader van de uitvoering van de opdracht;
5° lorsque les produits ou les services à fournir sont complexes ou 5° in het geval van complexe producten of diensten of wanneer deze
que, à titre exceptionnel, ils doivent répondre à un but particulier, un bij wijze van uitzondering aan een bijzonder doel moeten beantwoor-
contrôle effectué par le pouvoir adjudicateur ou, au nom de celui-ci, par den, aan de hand van een controle door de aanbestedende overheid of,
55434 MONITEUR BELGE — 09.05.2017 — BELGISCH STAATSBLAD
un organisme officiel compétent du pays dans lequel le fournisseur ou in diens naam, door een bevoegd officieel orgaan van het land waar de
le prestataire de services est établi, sous réserve de l’accord de cet leverancier of de dienstverlener gevestigd is, onder voorbehoud van
organisme; ce contrôle porte sur les capacités de production du instemming door dit orgaan; deze controle heeft betrekking op de
fournisseur ou sur la capacité technique du prestataire de services et, si productiecapaciteit van de leverancier of op de technische capaciteit
nécessaire, sur les moyens d’étude et de recherche dont il dispose ainsi van de dienstverlener en, waar noodzakelijk, op diens mogelijkheden
```

### flemish-lez-annex-gazette-2017-05-09 p-d014bf1224b25eb418d604df (cited by lk-16c0c153-cbda-4a83-9c57-65cd1dba6df6)

```text
que sur les mesures qu’il prendra pour garantir la qualité; inzake studie en onderzoek en de maatregelen die hij treft om de
kwaliteit te waarborgen;
6° l’indication des titres d’études et professionnels du prestataire de 6° de studie- en beroepskwalificaties van de dienstverlener of de
services ou de l’entrepreneur ou des cadres de l’entreprise, à condition aannemer of die van het leidinggevend personeel van de onderneming,
qu’ils ne soient pas évalués comme critère d’attribution; mits zij niet als een gunningscriterium worden gehanteerd;
7° l’indication des mesures de gestion environnementale que l’opé- 7° een vermelding van de maatregelen inzake milieubeheer die de
rateur économique pourra appliquer lors de l’exécution du marché; ondernemer kan toepassen in het kader van de uitvoering van de
opdracht;
8° une déclaration indiquant les effectifs moyens annuels du 8° een verklaring betreffende de gemiddelde jaarlijkse personeelsbe-
prestataire de services ou de l’entrepreneur et l’importance du personnel zetting van de onderneming van de dienstverlener of de aannemer, en
d’encadrement pendant les trois dernières années; de omvang van het kaderpersoneel gedurende de laatste drie jaar;
9° une déclaration indiquant l’outillage, le matériel et l’équipement 9° een verklaring welke de werktuigen, het materieel en de
technique dont le prestataire de services ou l’entrepreneur disposera technische uitrusting vermeldt waarover de dienstverlener of de
pour la réalisation du marché; aannemer voor het realiseren van de opdracht beschikt;
10° l’indication de la part du marché que l’opérateur économique a 10° een omschrijving van het gedeelte van de opdracht dat de
éventuellement l’intention de sous-traiter; ondernemer eventueel in onderaanneming wil geven;
11° en ce qui concerne les produits à fournir : 11° wat de te leveren producten betreft :
a) des échantillons, descriptions ou photographies dont l’authenticité a) monsters, beschrijvingen of foto’s, waarvan op verzoek van de
doit être certifiée à la demande du pouvoir adjudicateur; aanbestedende overheid de echtheid moet kunnen worden aangetoond;
b) des certificats établis par des instituts ou services officiels chargés b) certificaten die door officieel erkende instituten of diensten voor
```

### flemish-lez-annex-gazette-2017-05-09 p-e88adbe0c260d6b8e43469bf (context by lk-16c0c153-cbda-4a83-9c57-65cd1dba6df6)

```text
du contrôle de la qualité et reconnus compétents, attestant la confor- kwaliteitscontrole zijn opgesteld, waarin de overeenstemming van
mité de produits bien identifiés par des références à des spécifications goed geïdentificeerde producten wordt bevestigd door middel van
ou normes techniques. referenties naar technische specificaties of normen.
```

### flemish-lez-annex-gazette-2017-05-09 p-8271b54812afdd7eb2688110 (cited by lk-16c0c153-cbda-4a83-9c57-65cd1dba6df6, lk-1daf7393-9e67-464e-bec5-c29d7a57374e)

```text
Art. 92. Lorsque la procédure concurrentielle avec négociation est Art. 92. In geval van een mededingingsprocedure met onderhande-
utilisée, toute offre doit parvenir avant la date et l’heure ultimes de ling moet elke offerte voor de uiterste datum en uur voor de indiening
d’introduction des offres. Les offres parvenues tardivement ne sont pas van de offertes aankomen. Laattijdige offertes worden niet aanvaard.
acceptées.
```

### flemish-lez-annex-gazette-2017-05-09 p-6beead2b9bc362ba95772eb5 (cited by lk-16c0c153-cbda-4a83-9c57-65cd1dba6df6, lk-1daf7393-9e67-464e-bec5-c29d7a57374e)

```text
Art. 93. Dans le cadre d’une procédure négociée sans publication Art. 93. De spontane offertes worden in de onderhandelingsproce-
préalable, les offres spontanées sont rejetées par le pouvoir adjudica- dure zonder voorafgaande bekendmaking niet aanvaard door de
teur, sauf décision contraire expressément motivée. aanbestedende overheid, tenzij uitdrukkelijk gemotiveerde anderslui-
dende beslissing.
En ce qui concerne les marchés passés par procédure négociée sans Voor de opdrachten die worden geplaatst door middel van een
publication préalable et dont montant estimé est inférieur au seuil fixé onderhandelingsprocedure zonder voorafgaande bekendmaking en
pour la publicité européenne, le pouvoir adjudicateur n’est pas tenu de waarvan de geraamde waarde lager is dan de drempel voor de
fixer des critères de sélection spécifiques. Les articles 65 à 70 ne sont pas Europese bekendmaking, is de aanbestedende overheid niet gehouden
d’application. Néanmoins, conformément à l’article 42, § 3, alinéa 1er, specifieke selectiecriteria te bepalen en zijn de artikelen 65 tot 70 niet
2°, de la loi, les documents du marché peuvent déroger au présent van toepassing. Overeenkomstig artikel 42, § 3, eerste lid, 2°, van de
alinéa. wet, kunnen de opdrachtdocumenten echter afwijken van dit lid.
```

### flemish-lez-annex-gazette-2017-05-09 p-a94dfcfbdc96c40dd006344a (context by lk-16c0c153-cbda-4a83-9c57-65cd1dba6df6)

```text
Art. 94. Lorsque plusieurs opérateurs économiques sont consultés, Art. 94. Indien er bij een onderhandelingsprocedure zonder vooraf-
en procédure négociée sans publication préalable, ceux-ci sont invités gaande bekendmaking, meerdere ondernemers worden geraadpleegd,
simultanément et par écrit à présenter une offre. Cette invitation worden ze gelijktijdig en schriftelijk uitgenodigd om een offerte in te
contient au moins les éléments suivants : dienen. Deze uitnodiging bevat minstens :
1° les documents du marché, sauf si le pouvoir adjudicateur les met 1° de opdrachtdocumenten, tenzij de aanbestedende overheid deze
à disposition par des moyens électroniques en garantissant un accès via elektronische middelen op kosteloze, vrije, volledige en recht-
gratuit, libre, complet et direct auxdits documents, auquel cas, elle streekse wijze aanbiedt, in welk geval zij het internetadres dat toegang
mentionne l’adresse internet à laquelle ces documents peuvent être biedt tot deze documenten vermeldt;
consultés;
2° la date et l’heure ultimes pour l’introduction des offres; 2° het uiterste tijdstip en datum voor de indiening van de offertes;
3° l’indication des documents à joindre éventuellement; 3° de aanduiding van de eventueel toe te voegen documenten;
4° s’ils ne figurent pas dans les autres documents du marché, le ou les 4° het gunningscriterium of de gunningscriteria voor zover ze niet
critères d’attribution conformément à l’article 81 de la loi, sauf le cas zijn opgenomen in de andere opdrachtdocumenten, overeenkomstig
échéant dans les cas visés à l’article 42, § 3, alinéa 2, de la loi. artikel 81 van de wet, tenzij desgevallend in de in artikel 42, § 3,
tweede lid, van de wet bedoelde gevallen.
```

### flemish-lez-annex-gazette-2017-05-09 p-e5e534c964f5f217c3ee73a9 (context by lk-1daf7393-9e67-464e-bec5-c29d7a57374e, lk-a9d84fae-47ea-4832-a99c-6c176e589bcd)

```text
Art. 82. Dès la date ultime d’introduction des offres, éventuellement Art. 82. Na de eventueel verlengde uiterste datum tot het indienen
prolongée, le soumissionnaire n’est plus fondé à se prévaloir des van offertes heeft de inschrijver niet meer het recht om zich te beroepen
erreurs ou omissions qui pourraient figurer dans le métré récapitulatif op fouten of leemten die voorkomen in de samenvattende opmeting of
ou dans l’inventaire mis à sa disposition par le pouvoir adjudicateur. de inventaris, zoals verstrekt door de aanbestedende overheid.
En outre, dès cet instant, il ne peut se prévaloir des vices de forme Bovendien kan hij zich vanaf dat ogenblik niet meer beroepen op
dont est entachée son offre, ni des erreurs ou omissions qu’elle vormgebreken, fouten of leemten in zijn offerte.
comporte.
CHAPITRE 4. — Dépôt et ouverture HOOFDSTUK 4. — Indiening en opening
```

### flemish-lez-annex-gazette-2017-05-09 p-d835d287abbb9eac83ce13c4 (cited by lk-1daf7393-9e67-464e-bec5-c29d7a57374e)

```text
Art. 83. Sans préjudice de l’article 57, toute demande de participa- Art. 83. Onverminderd artikel 57, moet elke aanvraag tot deelne-
tion ou offre doit parvenir avant la date et l’heure ultime de dépôt. Les ming of offerte vóór de uiterste datum en uur voor de indiening
demandes de participation ou les offres parvenues tardivement ne sont aankomen. Laattijdige aanvragen tot deelneming of laattijdige offertes
pas acceptées. worden niet aanvaard.
```

### flemish-lez-annex-gazette-2017-05-09 p-dc80cda84956bbc3ef8bb862 (context by lk-1daf7393-9e67-464e-bec5-c29d7a57374e)

```text
Art. 84. Pour les procédures de passation pour lesquelles le pouvoir Art. 84. Voor de plaatsingsprocedures waarbij de aanbestedende
adjudicateur utilise les moyens de communication électroniques visés à overheid gebruik maakt van de in artikel 14, § 7, van de wet bedoelde
l’article 14, § 7, de la loi, l’ouverture des offres se déroule à la date et à elektronische communicatiemiddelen vindt de opening van de offertes
l’heure fixées par les documents du marché. Les opérations se déroulent plaats op de datum en het uur bepaald in de opdrachtdocumenten. De
dans l’ordre suivant : verrichtingen verlopen in volgende orde :
1° les offres sont déposées électroniquement sur la plateforme visée à 1° de offertes zijn elektronisch ingediend op het platform bedoeld in
l’article 14, § 7, de la loi; artikel 14, § 7, van de wet;
2° il est procédé à l’ouverture de toutes les offres introduites; 2° alle ingediende offertes worden geopend;
3° un procès-verbal est dressé. 3° een proces-verbaal wordt opgesteld.
Le procès-verbal visé à l’alinéa 1er, 3°, contient au moins : Het in het eerste lid, 3°, bedoelde proces-verbaal bevat minstens :
1° le nom ou la raison sociale des soumissionnaires, leur domicile et 1° de naam of handelsnaam van de inschrijvers, hun woonplaats en
leur siège social; maatschappelijke zetel;
2° le nom de la ou des personne(s) qui a/ont signé le rapport de 2° de naam van de persoon of personen die het indieningsrapport
dépôt électroniquement. elektronisch ondertekend heeft/hebben.
```

### flemish-lez-annex-gazette-2017-05-09 p-e05084becf1b4dbbcef0eb61 (context by lk-1daf7393-9e67-464e-bec5-c29d7a57374e)

```text
Art. 91. Le pouvoir adjudicateur peut appliquer la procédure concur- Art. 91. De aanbestedende overheid kan gebruik maken van de
rentielle avec négociation lorsque le montant estimé du marché visé à mededingingsprocedure met onderhandeling wanneer het in artikel 38,
l’article 38, § 1er, f), de la loi est inférieur : § 1, f), van de wet, geraamde bedrag van de opdracht lager is dan :
1° à 750.000 euros pour les marchés de travaux; 1° 750.000 euro voor de opdrachten voor werken;
er
2° au montant fixé à l’article 11, alinéa 1 , 2° ou 3°, pour les marchés 2° het in artikel 11, eerste lid, 2° dan wel 3°, bepaalde bedrag voor de
de fournitures et de services, en fonction du fait qu’il s’agit d’un opdrachten voor leveringen en diensten, afhankelijk van het feit of het
pouvoir adjudicateur fédéral ou non. al dan niet een federale aanbestedende overheid betreft.
CHAPITRE 2. — Déroulement et conclusion du marché HOOFDSTUK 2. — Verloop en sluiting van de opdracht
```

### flemish-lez-annex-gazette-2017-05-09 p-22bc06b2d6732bdcefaa6272 (context by lk-1daf7393-9e67-464e-bec5-c29d7a57374e)

```text
Art. 56. Conformément à l’article 72 de la loi, un soumissionnaire Art. 56. Een inschrijver-natuurlijke persoon die, overeenkomstig
personne physique qui, au cours de la procédure de passation, transfère artikel 72 van de wet, in de loop van de gunningsprocedure zijn
son activité professionnelle à une personne morale, demeure, tout beroepsactiviteit onderbrengt in een rechtspersoon, blijft samen met die
comme cette personne morale, solidairement responsable des engage- rechtspersoon hoofdelijk aansprakelijk voor de verbintenissen die hij in
ments pris dans le cadre de son offre. zijn offerte heeft aangegaan.
Section 3. — Introduction et report Afdeling 3. — Indiening en verdaging
```

### flemish-lez-annex-gazette-2017-05-09 p-6cfff161111199b4a362e0f3 (cited by lk-1daf7393-9e67-464e-bec5-c29d7a57374e)

```text
Art. 57. § 1er. Le pouvoir adjudicateur peut décider de reporter la Art. 57. § 1. De aanbestedende overheid kan beslissen de uiterste
date et l’heure ultimes du dépôt des demandes de participation ou des datum en uur voor het indienen van de aanvragen tot deelneming of
offres lorsqu’il a eu connaissance d’une indisponibilité des plateformes van de offertes te verdagen, wanneer zij kennis heeft gekregen van de
électroniques visées à l’article 14, § 7, de la loi. Ce report doit être d’au onbeschikbaarheid van de in artikel 14, § 7, van de wet, bedoelde
moins six jours pour les marchés dont le montant estimé est inférieur au elektronische platformen. Deze verdaging moet minstens zes dagen
seuil fixé pour la publicité européenne et d’au moins huit jours pour les zijn voor de opdrachten waarvan het geraamde bedrag lager ligt dan de
marchés dont le montant estimé est égal ou supérieur audit seuil, sans drempel voor de Europese bekendmaking en minstens acht dagen voor
MONITEUR BELGE — 09.05.2017 — BELGISCH STAATSBLAD 55429
préjudice de l’article 8, § 1er, alinéa 3. de opdrachten waarvan het geraamde bedrag gelijk is aan of hoger is
dan de voormelde drempel, onverminderd artikel 8, § 1, derde lid.
En cas de report conformément à l’alinéa 1er, le pouvoir adjudicateur In geval van een verdaging overeenkomstig het eerste lid gaat de
procède à une publication adaptée communiquant la nouvelle date aanbestedende overheid over tot een aangepaste bekendmaking tot
d’introduction des demandes de participation ou des offres, selon le mededeling van de nieuwe datum voor de indiening van de aanvragen
cas. tot deelneming of de offertes, al naargelang.
```

### flemish-lez-annex-gazette-2017-05-09 p-3e151342028ce5ecdb09fa19 (cited by lk-1daf7393-9e67-464e-bec5-c29d7a57374e)

```text
§ 2. Pour les marchés pour lesquels il n’est pas fait usage d’une § 2. Voor de opdrachten waarvoor geen gebruik wordt gemaakt van
plateforme électronique conformément à l’article 14, § 2, de la loi, une de elektronische platformen overeenkomstig artikel 14, § 2, van de wet,
offre reçue tardivement est acceptée pour autant que le pouvoir wordt een laattijdig ontvangen offerte aanvaard voor zover de aanbes-
adjudicateur n’ait pas encore conclu le marché et que l’offre ait été tedende overheid de opdracht nog niet heeft gesloten en de offerte ten
envoyée par recommandé, au plus tard le quatrième jour précédant la laatste vier dagen vóór de datum van de opening van de offertes als
date de l’ouverture des offres. aangetekende zending is verzonden.
Section 4. — Délai d’engagement Afdeling 4. — Verbintenistermijn
```

### flemish-lez-annex-gazette-2017-05-09 p-bf6f28a6a8367d7c61f2b66a (context by lk-1daf7393-9e67-464e-bec5-c29d7a57374e)

```text
Art. 58. Les soumissionnaires restent engagés par leur offre, telle Art. 58. De inschrijvers blijven verbonden door hun offerte, zoals
qu’elle a été éventuellement rectifiée par le pouvoir adjudicateur, eventueel verbeterd door de aanbestedende overheid, gedurende
pendant un délai de nonante jours à compter de la date limite de negentig dagen te rekenen vanaf de uiterste datum voor ontvangst. De
réception. Les documents du marché peuvent fixer un autre délai. opdrachtdocumenten kunnen een afwijkende termijn voorschrijven.
Avant l’expiration du délai d’engagement, le pouvoir adjudicateur Vóór het verstrijken van de verbintenistermijn kan de aanbestedende
peut demander aux soumissionnaires une prolongation volontaire de overheid aan de inschrijvers een vrijwillige verlenging van deze termijn
ce délai, sans préjudice de l’application de l’article 89 dans le cas où, les vragen, onverminderd de toepassing van artikel 89 in geval de
soumissionnaires ne donnent pas suite à cette demande. inschrijvers niet op dat verzoek ingaan.
Le présent article n’est pas d’application en cas de procédure Onderhavig artikel is niet van toepassing op de onderhandelingspro-
négociée sans publication préalable. cedure zonder voorafgaande bekendmaking.
CHAPITRE 12. — Sélection des candidats et des soumissionnaires HOOFDSTUK 12. — Selectie van de kandidaten en van de inschrijvers
Section 1re. — Dispositions générales Afdeling 1. — Algemene bepalingen
```

### public-procurement-award-royal-decree-2017-04-18 p-78ec4dd4e4fe5c15c3d4c461 (context by lk-1daf7393-9e67-464e-bec5-c29d7a57374e)

```text
Art. 56.Een inschrijver-natuurlijke persoon die, overeenkomstig artikel 72 van de wet, in de loop van de [1 plaatsingsprocedure]1 zijn beroepsactiviteit onderbrengt in een rechtspersoon, blijft samen met die rechtspersoon hoofdelijk aansprakelijk voor de verbintenissen die hij in zijn offerte heeft aangegaan.
----------
(1)<KB 2018-04-15/01, art. 36, 003; Inwerkingtreding : 28-04-2018>
Afdeling 3. - Indiening en verdaging
```

### public-procurement-award-royal-decree-2017-04-18 p-3fcf0ecd5529ef9c9db6d5db (cited by lk-1daf7393-9e67-464e-bec5-c29d7a57374e)

```text
Art. 57.§ 1. De aanbestedende overheid kan beslissen [1 de limietdatum en het limietuur]1 voor het indienen van de aanvragen tot deelneming of van de offertes te verdagen, wanneer zij kennis heeft gekregen van de onbeschikbaarheid van de in artikel 14, § 7, van de wet, bedoelde elektronische platformen. Deze verdaging moet minstens zes dagen zijn voor de opdrachten waarvan het geraamde bedrag lager ligt dan de drempel voor de Europese bekendmaking en minstens acht dagen voor de opdrachten waarvan het geraamde bedrag gelijk is aan of hoger is dan de voormelde drempel, onverminderd artikel 8, § 1, derde lid.
In geval van een verdaging overeenkomstig het eerste lid gaat de aanbestedende overheid over tot een aangepaste bekendmaking tot mededeling van de nieuwe datum voor de indiening van de aanvragen tot deelneming of de offertes, al naargelang.
§ 2. Voor de opdrachten waarvoor geen gebruik wordt gemaakt van de elektronische platformen overeenkomstig artikel 14, § 2, van de wet, wordt een laattijdig ontvangen offerte aanvaard voor zover de aanbestedende overheid de opdracht nog niet heeft gesloten en de offerte ten laatste vier dagen vóór de datum van de opening van de offertes als aangetekende zending is verzonden.
----------
(1)<KB 2018-04-15/01, art. 37, 003; Inwerkingtreding : 28-04-2018>
Afdeling 4. - Verbintenistermijn
```

### public-procurement-award-royal-decree-2017-04-18 p-6503e330f660f2f9672f0439 (context by lk-1daf7393-9e67-464e-bec5-c29d7a57374e)

```text
Art. 58. De inschrijvers blijven verbonden door hun offerte, zoals eventueel verbeterd door de aanbestedende overheid, gedurende negentig dagen te rekenen vanaf de uiterste datum voor ontvangst. De opdrachtdocumenten kunnen een afwijkende termijn voorschrijven.
Vóór het verstrijken van de verbintenistermijn kan de aanbestedende overheid aan de inschrijvers een vrijwillige verlenging van deze termijn vragen, onverminderd de toepassing van artikel 89 in geval de inschrijvers niet op dat verzoek ingaan.
Onderhavig artikel is niet van toepassing op de onderhandelingsprocedure zonder voorafgaande bekendmaking.
HOOFDSTUK 12. - Selectie van de kandidaten en van de inschrijvers
Afdeling 1. - Algemene bepalingen
```

### public-procurement-award-royal-decree-2017-04-18 p-4751e9858686f9e794d258d7 (context by lk-1daf7393-9e67-464e-bec5-c29d7a57374e)

```text
Art. 82.Na de eventueel verlengde [1 limietdatum en het limietuur voor het indienen]1 van offertes heeft de inschrijver niet meer het recht om zich te beroepen op fouten of leemten die voorkomen in de samenvattende opmeting of de inventaris, zoals verstrekt door de aanbestedende overheid.
Bovendien kan hij zich vanaf dat ogenblik niet meer beroepen op vormgebreken, fouten of leemten in zijn offerte.
----------
(1)<KB 2018-04-15/01, art. 39, 003; Inwerkingtreding : 28-04-2018>
HOOFDSTUK 4. - Indiening en opening
```

### public-procurement-award-royal-decree-2017-04-18 p-03f27a4069d75891ca333e8a (cited by lk-1daf7393-9e67-464e-bec5-c29d7a57374e)

```text
Art. 83.Onverminderd artikel 57, moet elke aanvraag tot deelneming of offerte vóór de [1 ...]1 datum en uur voor de indiening aankomen. Laattijdige aanvragen tot deelneming of laattijdige offertes worden niet aanvaard.
----------
(1)<KB 2018-04-15/01, art. 40, 003; Inwerkingtreding : 28-04-2018>
```

### public-procurement-award-royal-decree-2017-04-18 p-6884781b5b9f2b268fe13ce2 (context by lk-1daf7393-9e67-464e-bec5-c29d7a57374e)

```text
Art. 84.Voor de plaatsingsprocedures waarbij de aanbestedende overheid gebruik maakt van de in artikel 14, § 7, van de wet bedoelde elektronische communicatiemiddelen vindt de opening van de offertes plaats op de datum en het uur bepaald in de opdrachtdocumenten. De verrichtingen verlopen in volgende orde :
1° de offertes zijn elektronisch ingediend op het platform bedoeld in artikel 14, § 7, van de wet;
2° alle ingediende offertes worden geopend;
3° een proces-verbaal wordt opgesteld.
Het in het eerste lid, 3°, bedoelde proces-verbaal bevat minstens :
1° [1 het identificatienummer van de onderneming,]1 de naam of handelsnaam van de inschrijvers, hun woonplaats en maatschappelijke zetel;
2° de naam van de persoon of personen die het indieningsrapport elektronisch ondertekend heeft/hebben.
[1 In het geval dat een offerte afkomstig is van een combinatie van ondernemingen, zoals een joint venture, consortium, maatschap of een andere vorm van samenwerking tussen ondernemingen, wordt het identificatienummer van alle deelnemende ondernemingen geregistreerd.
Het in het tweede lid, 1°, bedoelde identificatienummer van de onderneming komt, voor de Belgische ondernemingen, overeen met het ondernemingsnummer dat wordt toegekend bij de inschrijving in de Kruispuntbank van Ondernemingen.]1
[1 De in het tweede lid vermelde informatie van het in eerste lid, 3°, bedoelde elektronische proces-verbaal wordt door de aanbestedende overheid op gestructureerde wijze doorgestuurd via de door de Federale Overheidsdienst Beleid en Ondersteuning ter beschikking gestelde elektronische toepassing.]1
----------
(1)<KB 2023-08-13/01, art. 3, 006; Inwerkingtreding : 01-09-2023>
```

### public-procurement-award-royal-decree-2017-04-18 p-e581edf3f8876e7779c81d5b (context by lk-1daf7393-9e67-464e-bec5-c29d7a57374e)

```text
Art. 91. De aanbestedende overheid kan gebruik maken van de mededingingsprocedure met onderhandeling wanneer het in artikel 38, § 1, f), van de wet, geraamde bedrag van de opdracht lager is dan :
1° 750.000 euro voor de opdrachten voor werken;
2° het in artikel 11, eerste lid, 2° dan wel 3°, bepaalde bedrag voor de opdrachten voor leveringen en diensten, afhankelijk van het feit of het al dan niet een federale aanbestedende overheid betreft.
HOOFDSTUK 2. - Verloop en sluiting van de opdracht
```

### public-procurement-award-royal-decree-2017-04-18 p-200625df7361f1f12058aafd (cited by lk-1daf7393-9e67-464e-bec5-c29d7a57374e)

```text
Art. 92.In geval van een mededingingsprocedure met onderhandeling moet elke offerte [1 vóór]1 de [1 ...]1 datum en uur voor de indiening van de offertes aankomen. Laattijdige offertes worden niet aanvaard.
----------
(1)<KB 2018-04-15/01, art. 42, 003; Inwerkingtreding : 28-04-2018>
```

### public-procurement-award-royal-decree-2017-04-18 p-65ebdaf484d626a18e1ae296 (context by lk-1daf7393-9e67-464e-bec5-c29d7a57374e)

```text
Art. 93. De spontane offertes worden in de onderhandelingsprocedure zonder voorafgaande bekendmaking niet aanvaard door de aanbestedende overheid, tenzij uitdrukkelijk gemotiveerde andersluidende beslissing.
Voor de opdrachten die worden geplaatst door middel van een onderhandelingsprocedure zonder voorafgaande bekendmaking en waarvan de geraamde waarde lager is dan de drempel voor de Europese bekendmaking, is de aanbestedende overheid niet gehouden specifieke selectiecriteria te bepalen en zijn de artikelen 65 tot 70 niet van toepassing. Overeenkomstig artikel 42, § 3, eerste lid, 2°, van de wet, kunnen de opdrachtdocumenten echter afwijken van dit lid.
```

### flemish-lez-annex-gazette-2017-05-09 p-8f574f1e9cee4ec3c57628bd (context by lk-4bb0ca0d-63fe-48b4-ab75-47435e5b0e62)

```text
artikel 75.
Enfin, il convient d’insister sur le fait qu’il est possible pour le Tenslotte past het aan te dringen op het feit dat het mogelijk is voor
pouvoir adjudicateur de ne pas tenir compte des offres manifestement de aanbestedende overheid om geen rekening te houden met manifest
irrégulières. onregelmatige offertes.
Quant au paragraphe 5, il reprend partiellement le paragraphe 3 de Paragraaf 5 neemt paragraaf 3 van artikel 99 van koninklijk besluit
l’article 99 de l’arrêté royal du 15 juillet 2011. Le paragraphe 5 précité van 15 juli 2011 gedeeltelijk over. De voormelde paragraaf bepaalt dat
prévoit que l’Autorité belge de Concurrence, la Commission d’agréa- de Belgische Mededingingsautoriteit, de Commissie voor de erkenning
tion des entrepreneurs, le Service d’information et de recherche sociale van aannemers, de Sociale Inlichtingen- en Opsporingsdienst van de
du Service Public Fédéral Emploi, la Commission européenne et le Federale Overheidsdienst Werkgelegenheid, de Europese Commissie
point de contact sont informés de l’écartement de l’offre sur la base d’un en het aanspreekpunt worden ingelicht van de wering van de offerte op
prix ou d’un coût anormalement bas ou de la constatation d’un prix ou basis van een abnormaal lage prijs of kost. Sommige van de hierboven
d’un coût anormalement élevé. Certaines des institutions susmention- bedoelde instellingen moeten ook worden ingelicht in geval van wering
nées doivent également être informées en cas de rejet en raison d’un omwille van een abnormaal hoge prijs of kost. Het is de bedoeling dat
prix ou d’un coût anormalement élevés. Le but pour les autorités de aangewezen overheden de problemen waarmee bepaalde activitei-
désignées est de connaître les problèmes auxquels certains secteurs tensectoren worden geconfronteerd zouden kennen en verhelpen. Niet
d’activités sont confrontés et ainsi d’y remédier. Toutes les autorités alle voormelde overheden worden systematisch gecontacteerd. Dat is
précitées ne seront pas systématiquement contactées. Ce n’est le cas que slechts het geval voor de Belgische Mededingingsautoriteit en, voor de
pour l’Autorité belge de la Concurrence et, en ce qui concerne les opdrachten voor werken, voor de Commissie voor de erkenning van
marchés de travaux, la Commission d’Agréation des entrepreneurs aannemers (voor zover het een wering wegens abnormaal lage prijs of
(pour autant qu’il s’agisse d’un rejet dû à un prix ou un coût kost betreft). De hoger vermelde Sociale inlichtingen –en opsporings-
```

### flemish-lez-annex-gazette-2017-05-09 p-c95a240340a5f2d86dc9650c (cited by lk-4bb0ca0d-63fe-48b4-ab75-47435e5b0e62)

```text
anormalement bas). Le Service d’information et de recherche sociale ne dienst van zijn kant moet slechts gecontacteerd worden wanneer de
doit être contacté que lorsque l’offre est écartée sur base de la offerte wordt geweerd omwille van de vaststelling dat deze abnormaal
constatation qu’elle est anormalement basse suite au non-respect des laag is omdat zij niet voldoet aan de verplichtingen op het vlak van het
obligations en matière de droit social et du travail fédéral. L’approche federaal sociaal- of arbeidsrecht. De aanpak is gelijkaardig wat de
est similaire en ce qui concerne le rejet sur base de la constatation de wering betreft omwille van vaststelling van abnormaal lage offerteprij-
prix de l’offre anormalement bas suite au non-respect des règles du zen ingevolge de niet-eerbiediging van de interne marktregels inzake
marché intérieur concernant les aides d’état. overheidssteun.
Le paragraphe 6 précise que l’article 36 n’est applicable ni à la Paragraaf 6 bepaalt dat artikel 36 niet toepasselijk is op de
procédure concurrentielle avec négociation, ni à la procédure négociée mededingingsprocedure met onderhandeling, noch op de vereenvou-
directe avec publication préalable, ni à la procédure négociée sans digde onderhandelingsprocedure met voorafgaande bekendmaking,
publication préalable pour autant qu’il s’agisse d’un marché dont le noch op de onderhandelingsprocedure zonder voorafgaande bekend-
montant estimé est inférieur aux seuils européens pour les marchés de making, voor zover het om een opdracht gaat waarvan het geraamde
fournitures et de services et inférieur à 500.000 euros pour les marchés bedrag lager ligt dan de Europese drempels wat de opdrachten voor
de travaux. Il est toutefois possible d’y déroger par le biais d’une leveringen en diensten betreft en lager dan 500.000 euro wat de
disposition en ce sens dans les documents du marché. opdrachten voor werken betreft. Niettemin is het mogelijk om hiervan
af te wijken door het invoegen van een bepaling in die zin in de
opdrachtdocumenten.
Il est toutefois important de rappeler que bien que l’article 36 ne soit Het is niettemin belangrijk er aan te herinneren dat alhoewel
pas applicable aux procédures susmentionnées, il ne faut pas considé- artikel 36 niet van toepassing is op de hoger vermelde procedures, toch
rer qu’aucune règle n’existe en la matière. La problématique est niet dient geconcludeerd te worden dat er geen regels bestaan in dit
```

### flemish-lez-annex-gazette-2017-05-09 p-9e17d26807945dac8696752f (context by lk-4bb0ca0d-63fe-48b4-ab75-47435e5b0e62)

```text
cependant abordée différemment. En effet, la présente disposition doit domein. De problematiek is echter op een andere manier aangepakt.
être lue en combinaison avec l’article 76 relatif à la régularité des offres. Onderhavige bepaling moet immers gelezen worden in combinatie met
Une marge de manœuvre est toutefois laissée au pouvoir adjudicateur artikel 76 betreffende de regelmatigheid van de offertes. De aanbested-
en cas d’irrégularité substantielle. Il peut au choix soit déclarer nulle ende overheid beschikt niettemin over een maneuvreerruimte in het
l’offre affectée d’une irrégularité substantielle, soit la faire régulariser. Il geval van een substantiële onregelmatigheid. Zij kan, naar keuze, ofwel
en va de même si l’offre est affectée de plusieurs irrégularités non de offerte die behept is met een substantiële onregelmatigheid nietig
substantielles lorsque celles-ci, du fait de leur cumul ou de leur verklaren, ofwel deze laten regulariseren. Hetzelfde geldt voor de
combinaison, sont de nature à avoir les effets visés au paragraphe 1er, offertes die behept zijn met meerdere niet-substantiële onregelmatighe-
alinéa 3 de l’article 76. den wanneer deze ingevolge de opeenstapeling of combinatie ervan,
van aard zijn een weerslag te hebben zoals bedoeld in de eerste
paragraaf, derde lid van artikel 76.
Enfin, il convient de rappeler que le paragraphe 6 n’est pas Tot slot moet erop worden gewezen dat de zesde paragraaf niet van
d’application aux marchés passés par le biais d’un dialogue compétitif toepassing is op de opdrachten die worden geplaatst door middel van
ou d’un partenariat d’innovation. een concurrentiegerichte dialoog of een innovatiepartnerschap.
55358 MONITEUR BELGE — 09.05.2017 — BELGISCH STAATSBLAD
```

### public-procurement-award-royal-decree-2017-04-18 p-192d808ca745b0c4706b5b08 (context by lk-4bb0ca0d-63fe-48b4-ab75-47435e5b0e62)

```text
Art. 36. § 1. Indien uit het prijs- of kostenonderzoek overeenkomstig artikel 35 blijkt dat er prijzen of kosten worden aangeboden die abnormaal laag of hoog lijken, voert de aanbestedende overheid een bevraging van deze laatste uit. Wanneer gebruik wordt gemaakt van de mededingingsprocedure met onderhandeling, de vereenvoudigde onderhandelingsprocedure met voorafgaande bekendmaking en de onderhandelingsprocedure zonder voorafgaande bekendmaking, wordt de bevraging uitgevoerd op de laatst ingediende offertes. Dit belet niet dat de aanbestedende overheid deze bevraging reeds kan verrichten in een vroeger stadium van de procedure.
§ 2. Bij de prijzen- of kostenbevraging verzoekt de aanbestedende overheid de inschrijver om de nodige schriftelijke verantwoording over de samenstelling van de abnormaal geachte prijs of kost te verstrekken binnen een termijn van twaalf dagen, tenzij de uitnodiging een langere termijn bepaalt. Wanneer echter gebruik wordt gemaakt van de onderhandelingsprocedure zonder voorafgaande bekendmaking, kan de aanbestedende overheid, mits uitdrukkelijk gemotiveerde bepaling in de opdrachtdocumenten, in een kortere termijn voorzien.
De inschrijver draagt de bewijslast van de verzending van de verantwoording.
De verantwoording houdt met name verband met :
1° de doelmatigheid van het bouwproces, van het productieproces van de producten of van de dienstverlening;
2° de gekozen technische oplossingen of de uitzonderlijk gunstige omstandigheden waarvan de inschrijver kan profiteren bij de uitvoering van de werken, de levering van de producten of het verlenen van de diensten;
3° de originaliteit van de door de inschrijver aangeboden werken, producten of diensten;
4° de eventuele ontvangst van rechtmatig toegekende overheidssteun door de inschrijver.
In het kader van de in het eerste lid bedoelde prijzen- of kostenbevraging verzoekt de aanbestedende overheid de inschrijver om de schriftelijke verantwoordingen over te maken inzake de eerbiediging van de verplichtingen bedoeld in artikel 7, eerste lid, van de wet, die van toepassing zijn in de domeinen van het sociaal, arbeids- en milieurecht, met inbegrip van de verplichtingen die van toepassing zijn op het vlak van welzijn, lonen en sociale zekerheid.
De aanbestedende overheid is er echter niet toe gehouden om verantwoordingen te vragen voor prijzen voor verwaarloosbare posten.
Zo nodig ondervraagt de aanbestedende overheid de inschrijver opnieuw. Dit gebeurt schriftelijk. In dit geval kan de termijn van twaalf dagen worden ingekort.
§ 3. De aanbestedende overheid beoordeelt de ontvangen verantwoordingen en :
1° stelt ofwel vast dat het bedrag van een of meer niet-verwaarloosbare posten een abnormaal karakter vertoont en weert de offerte omwille van de substantiële onregelmatigheid waarmee deze behept is;
2° ofwel, stelt vast dat het totale offertebedrag een abnormaal karakter vertoont en weert de offerte omwille van de substantiële onregelmatigheid waarmee deze behept is;
3° ofwel, motiveert in de gunningsbeslissing dat het totale offertebedrag geen abnormaal karakter vertoont.
De aanbestedende overheid wijst de offerte eveneens af wanneer zij heeft vastgesteld dat het totale offertebedrag abnormaal laag is omdat de offerte niet voldoet aan de in artikel 7, eerste lid, van de wet, bedoelde verplichtingen op het gebied van het milieu-, sociaal- of arbeidsrecht omwille van de substantiële onregelmatigheid waarmee deze behept is. Wanneer de offerte niet voldoet aan de verplichtingen op het gebied van het federaal sociaal- of het arbeidsrecht, deelt de aanbestedende overheid dit mee overeenkomstig paragraaf 5, tweede lid.
In het kader van beoordeling kan de aanbestedende overheid ook rekening houden met inlichtingen die niet afkomstig zijn van de inschrijver. Deze gegevens worden voorgelegd aan de inschrijver teneinde hem de kans te geven hierop te reageren.
Wanneer een aanbestedende overheid vaststelt dat een offerte abnormaal laag lijkt ten gevolge van door de inschrijver verkregen overheidssteun, kan de offerte alleen op die grond worden afgewezen na overleg met de inschrijver en deze niet binnen een door de aanbestedende overheid gestelde toereikende termijn kan aantonen dat de betrokken steun verenigbaar is met de interne markt, in de zin van artikel 107 van het Verdrag betreffende de Werking van de Europese Unie. Wanneer de aanbestedende overheid in een dergelijke situatie een offerte afwijst, deelt zij dit mee overeenkomstig paragraaf 5, derde lid. Onderhavig lid is enkel van toepassing voor de opdrachten waarvan het geraamd bedrag gelijk is aan of hoger dan de drempels voor de Europese bekendmaking.
§ 4. Als bij een opdracht voor werken of voor een opdracht voor diensten in een fraudegevoelige sector, geplaatst bij openbare of niet-openbare procedure de economisch meest voordelige offerte enkel geëvalueerd wordt op basis van de prijs, en voor zover minstens vier offertes in aanmerking genomen werden overeenkomstig de derde en vierde leden, voert de aanbestedende overheid een prijzen- of kostenbevraging uit overeenkomstig de paragrafen 2 en 3, voor elke offerte waarvan het totale offertebedrag minstens vijftien procent onder het gemiddelde bedrag van de door de inschrijvers ingediende offertes ligt. Hetzelfde geldt voor de opdrachten voor werken en voor de opdrachten voor diensten in een fraudegevoelige sector, geplaatst bij openbare of niet-openbare procedure wanneer de economisch meest voordelige offerte geëvalueerd wordt op basis van de beste prijs-kwaliteitsverhouding waarbij het prijscriterium ten minste vijftig procent uitmaakt van het totaal gewicht van de gunningscriteria. In dit laatste geval kan de aanbestedende overheid echter in de opdrachtdocumenten een hoger percentage voorzien dan vijftien procent.
Het gemiddelde van de bedragen wordt als volgt berekend :
```

### public-procurement-award-royal-decree-2017-04-18 p-552e2b0f3068709d0ce9e77e (cited by lk-4bb0ca0d-63fe-48b4-ab75-47435e5b0e62)

```text
1° indien het aantal offertes gelijk is aan of groter dan zeven, door zowel de laagste offerte uit te sluiten als de hoogste offertes die samen een vierde van het aantal ingediende offertes vormen. Indien dit aantal niet deelbaar is door vier, wordt het vierde naar de hogere eenheid afgerond;
2° indien het aantal offertes lager ligt dan zeven, door de laagste en de hoogste offerte uit te sluiten.
De berekening van het gemiddelde van de bedragen is gebaseerd op alle offertes van de geselecteerde inschrijvers. Wat de openbare procedure betreft mag deze berekening eveneens gebeuren op basis van de offertes van de voorlopig geselecteerde inschrijvers overeenkomstig artikel 75.
In het kader van deze berekening kan de aanbestedende overheid echter beslissen om geen rekening te houden met de manifest onregelmatige offertes.
De opdrachtdocumenten kunnen deze paragraaf toepasselijk maken voor opdrachten voor leveringen of opdrachten voor andere diensten dan deze bedoeld in artikel 2, 13°, geplaatst bij openbare of niet-openbare procedure en waarbij de economisch meest voordelige offerte enkel geëvalueerd wordt op basis van de prijs.
§ 5. Wanneer de offerte in het kader van een overheidsopdracht voor werken, leveringen of diensten wordt geweerd op basis van een abnormale prijs dan wel kost, deelt de aanbestedende overheid dat onverwijld mee aan de Auditeur-generaal van de Belgische Mededingingsautoriteit. Deze mededeling bevat minstens de volgende inlichtingen : de identificatiegegevens van de betreffende inschrijvers, het voorwerp van de opdracht, alsook de abnormaal hoge of lage prijs dan wel kost.
Wanneer de offerte in het kader van een overheidsopdracht voor werken, leveringen of diensten wordt geweerd omwille van de vaststelling dat deze abnormaal laag is omdat zij niet voldoet aan de in artikel 7, eerste lid, van de wet, bedoelde verplichtingen op het gebied van het federaal sociaal- of het arbeidsrecht, deelt de aanbestedende overheid dit onverwijld mee aan de Sociale inlichtingen- en opsporingsdienst, met opgave van de in het eerste lid bedoelde inlichtingen.
Wanneer de offerte in het kader van een overheidsopdracht voor werken, leveringen of diensten wordt geweerd omwille van de vaststelling dat deze abnormaal laag is ingevolge niet met de interne markt verenigbare overheidssteun, stelt de aanbestedende overheid de Europese Commissie daarvan onverwijld in kennis. Een kopij van deze kennisgeving wordt eveneens onverwijld doorgestuurd naar het in artikel 163, § 2, van de wet, bedoelde aanspreekpunt.
Wanneer een offerte in het kader van een overheidsopdracht voor werken wordt geweerd op basis van een abnormaal lage prijs dan wel kost, wordt ook de Commissie voor de erkenning van aannemers onverwijld daarvan op de hoogte gebracht.
§ 6. Behoudens andersluidende bepaling in de opdrachtdocumenten is het onderhavige artikel niet toepasselijk op de mededingingsprocedure met onderhandeling, noch op de vereenvoudigde onderhandelingsprocedure met voorafgaande bekendmaking, noch op de onderhandelingsprocedure zonder voorafgaande bekendmaking, voor zover het een opdracht voor leveringen of diensten betreft waarvan de geraamde waarde lager is dan de drempels voor de Europese bekendmaking dan wel een opdracht voor werken waarvan de geraamde waarde lager is dan 500.000 euro.
```

### public-procurement-award-royal-decree-2017-04-18 p-d960735d9bbfe41437723566 (context by lk-4bb0ca0d-63fe-48b4-ab75-47435e5b0e62)

```text
Art. 37. De aanbestedende overheid kan personen aanwijzen voor het uitvoeren van alle verificaties van de boekhoudkundige stukken en alle onderzoeken ter plaatse, teneinde de juistheid na te gaan van de gegevens verstrekt in het kader van het in de artikelen 35 of 36 bedoelde onderzoek of bevraging.
De aanbestedende overheid mag de aldus ingewonnen inlichtingen voor andere doeleinden gebruiken dan voor het onderzoek van de prijzen of kosten in de loop van de betrokken plaatsingsprocedure. Zij mag deze inlichtingen zo nodig ook gebruiken tijdens de uitvoeringsfase van de betrokken opdracht.
HOOFDSTUK 6. - Het Uniform Europees Aanbestedingsdocument (UEA) en de impliciete verklaring op erewoord
```

### flemish-lez-annex-gazette-2017-05-09 p-9ddccec6714c4f500ba2b838 (cited by lk-5a1885e3-2288-401c-9292-3ac30e689ff8)

```text
Art. 78. L’offre indique : Art. 78. De offerte vermeldt :
1° le nom, prénom, qualité ou profession, nationalité et domicile du 1° de naam, voornamen, hoedanigheid of beroep, nationaliteit en
soumissionnaire ou, pour une personne morale, la raison sociale ou woonplaats van de inschrijver of voor een rechtspersoon, de handels-
dénomination, sa forme juridique, sa nationalité, son siège social, naam of benaming, rechtsvorm, nationaliteit, maatschappelijke zetel,
son adresse e-mail et, le cas échéant, son numéro d’entreprise; het e-mailadres en, desgevallend, het ondernemingsnummer;
2° a) le montant total de l’offre, taxe sur la valeur ajoutée comprise le 2° a) het totale offertebedrag, belasting over de toegevoegde waarde
cas échéant, tel que détaillé le cas échéant dans le métré récapitulatif ou desgevallend inbegrepen, zoals eventueel gedetailleerd in de samen-
l’inventaire; vattende opmeting of de inventaris;
b) les suppléments de prix; b) de prijstoeslagen;
c) le cas échéant, les rabais ou améliorations pour tout ou partie de c) in voorkomend geval, de prijskortingen of verbeteringen voor het
l’offre; geheel of een deel van de offerte;
d) les rabais ou améliorations en cas d’application de l’article 50; d) de prijskorting of verbetering in geval van toepassing van
```

### flemish-lez-annex-gazette-2017-05-09 p-74c47cdd21409583159083ba (cited by lk-5a1885e3-2288-401c-9292-3ac30e689ff8)

```text
artikel 50;
e) toute autre donnée relative au prix telle que prévue dans les e) elk ander prijsgegeven zoals voorzien door de opdrachtdocumen-
documents du marché; ten;
3° le numéro et le libellé du compte auprès d’un établissement 3° het nummer en de benaming van de rekening bij een financiële
financier sur lequel le paiement du marché doit être effectué; instelling waarop de betaling van de opdracht moet gebeuren;
4° en ce qui concerne la sous-traitance, les informations éventuelles 4° wat de onderaanneming betreft, de eventuele inlichtingen over-
en application de l’article 74; eenkomstig artikel 74;
5° pour autant que les documents du marché aient fixé des exigences 5° voor zover de opdrachtdocumenten zulks opleggen, de oorsprong
à ce propos, l’origine des produits à fournir et des matériaux à utiliser van de te leveren producten en de te verwerken materialen die
originaires de pays tiers à l’Union européenne, avec indication par pays afkomstig zijn van buiten de Europese Unie, met vermelding per land
d’origine de la valeur, droits de douane non compris, pour laquelle ces van oorsprong van de waarde exclusief douanerechten die zij in de
produits ou matériaux interviennent dans l’offre. Si ces produits ou ces offerte vertegenwoordigen. Als de producten of materialen op het
matériaux sont à parachever ou à mettre en œuvre sur le territoire de grondgebied van de Europese Unie worden afgewerkt of verwerkt,
l’Union européenne, seule la valeur des matières premières est wordt enkel de waarde van deze grondstoffen vermeld;
indiquée;
6° en cas d’offres pour plusieurs lots, conformément à l’article 49, 6° in geval van offertes voor meerdere percelen, overeenkomstig
l’ordre de préférence des lots. artikel 49 de voorkeurvolgorde van de percelen.
Lorsque l’offre est remise par un groupement d’opérateurs économi- Als de offerte wordt ingediend door een combinatie van onderne-
ques, les dispositions de l’alinéa 1er, 1°, sont d’application pour chacun mers, zijn de bepalingen van het eerste lid, 1°, van toepassing op elke
des participants au groupement. deelnemer aan de combinatie.
```

### flemish-lez-annex-gazette-2017-05-09 p-c706d5cdc0e34e41a90f292b (context by lk-5a1885e3-2288-401c-9292-3ac30e689ff8)

```text
CHAPITRE 2. — Métré récapitulatif et inventaire HOOFDSTUK 2. — Samenvattende opmeting en inventaris
er
```

### flemish-lez-annex-gazette-2017-05-09 p-acc18818190f37cfa9340c37 (context by lk-8694ca27-760f-4dab-af84-84a330b93bf9)

```text
Art. 33. Cet article est une disposition nouvelle introductive du Art. 33. Dit artikel is een nieuwe bepaling die hoofdstuk 5 inleidt.
chapitre 5.
```

### flemish-lez-annex-gazette-2017-05-09 p-0108e4228120924980024534 (cited by lk-8694ca27-760f-4dab-af84-84a330b93bf9)

```text
Art. 34. Cet article reprend en le modifiant l’article 96 de l’arrêté Art. 34. Dit artikel neemt in een gewijzigde vorm artikel 96 van het
royal du 15 juillet 2011. Il instaure un système uniforme de rectification koninklijk besluit van 15 juli 2011 over. Het voert een uniform
par le pouvoir adjudicateur des erreurs dans les opérations arithméti- verbeteringssysteem in door de aanbestedende overheid wat betreft de
ques et des erreurs purement matérielles. Il est intéressant de relever rekenfouten en zuiver materiële fouten. Interessant is dat dit verbete-
que dorénavant ce système de rectification est applicable pour tous les ringssysteem voortaan toepasselijk is op alle opdrachten ongeacht de
marchés quelle que soit la procédure de passation alors qu’auparavant plaatsingsprocedure ervan, terwijl dit systeem vroeger beperkt was tot
ce système était limité à l’adjudication et à l’appel d’offres. de aanbesteding en de offerteaanvraag.
Le paragraphe 1er traite de la correction des offres en fonction des Paragraaf 1 heeft het over de verbetering van offertes in functie van
erreurs dans les opérations arithmétiques ou des erreurs purement de rekenfouten en zuiver materiële fouten die de aanbestedende
matérielles que le pouvoir adjudicateur ou un soumissionnaire décou- overheid of een inschrijver ontdekken in de opdrachtdocumenten. Deze
vre dans les documents du marché. Ces corrections visent à permettre verbeteringen moeten toelaten dat de gunning gebeurt op een zo juist
que l’attribution se fasse sur une base aussi correcte que possible, afin mogelijke basis, teneinde de vergelijkbaarheid van de offertes te
d’améliorer la comparabilité des offres et de ne pas mettre en cause le verbeteren en de gelijke behandeling van de inschrijvers niet op de
traitement égal des soumissionnaires. helling te zetten.
Le paragraphe 2 précise, en son alinéa 1er, que la responsabilité du Paragraaf 2 verduidelijkt in zijn eerste lid dat de verantwoordelijk-
pouvoir adjudicateur ne peut être engagée s’il reste en défaut de déceler heid van de aanbestedende overheid niet kan ingeroepen worden in
l’une ou l’autre erreur. geval van het niet ontdekken van een of andere fout.
L’alinéa 2 prévoit que, dans le processus de rectification des offres, le Het tweede lid voorziet dat de aanbestedende overheid, in het proces
pouvoir adjudicateur doit rechercher l’intention réelle du soumission- van rechtzetting van de offertes, de echte bedoeling van de inschrijver
naire en analysant l’offre et en comparant celle-ci avec les autres offres moet nagaan door deze te vergelijken met de andere offertes alsook met
```

### flemish-lez-annex-gazette-2017-05-09 p-f0979aa43432a87e8f3a9198 (cited by lk-8694ca27-760f-4dab-af84-84a330b93bf9)

```text
ainsi qu’aux prix courants. Ce n’est que dans le cas où cette recherche de marktprijzen. Slechts wanneer dit nazicht niet leidt tot een oplossing
ne conduit pas à une solution, qu’il peut inviter le soumissionnaire à zal zij de inschrijver uitnodigen om zijn reële bedoeling te verduidelij-
préciser son intention réelle. ken.
En son alinéa 3, le paragraphe 2 prévoit également que lorsqu’aucune In het derde lid van paragraaf 2 wordt tevens voorzien dat, wanneer
précision n’est apportée par le soumissionnaire ou que la précision est de inschrijver geen toelichting verstrekt of zijn toelichting niet aan-
jugée inacceptable par le pouvoir adjudicateur, ce dernier procède à la vaardbaar is voor de aanbestedende overheid, laatstgenoemde de
rectification des erreurs selon ses propres constatations. En cas fouten verbetert naar eigen bevindingen. Indien dit onmogelijk is, kan
d’impossibilité, le pouvoir adjudicateur peut décider que les prix de aanbestedende overheid beslissen dat de eenheidsprijzen van
unitaires s’appliquent ou écarter l’offre comme irrégulière. Ce dernier toepassing zijn of de offerte als onregelmatig weren. Deze laatste keuze
choix doit toutefois être décidé par le pouvoir adjudicateur en fonction moet evenwel door de aanbestedende overheid worden gemaakt,
des spécificités de chaque dossier. rekening houdend met het specifieke karakter van elk dossier.
Le pouvoir adjudicateur jugera donc en fonction des spécificités du De aanbestedende overheid zal dit bijgevolg beoordelen in functie
dossier et non sur base de critères prédéterminés. Le pouvoir adjudi- van de eigenheden van het dossier en niet op basis van vooraf bepaalde
cateur confirmera par exemple assez logiquement les prix unitaires criteria. De aanbestedende overheid zal bijvoorbeeld logischerwijze de
mentionnés, s’il s’agit d’une erreur dans un poste négligeable. Il n’en ira opgegeven eenheidsprijzen bekrachtigen, indien het een fout in een
sans doute pas de même lorsqu’il s’agira d’un poste important. verwaarloosbare post betreft. Het zal waarschijnlijk anders gesteld zijn
wanneer het een belangrijke post betreft.
MONITEUR BELGE — 09.05.2017 — BELGISCH STAATSBLAD 55355
Le paragraphe 3 reprend le paragraphe 3 de l’article 96 de l’arrêté Paragraaf 3 neemt paragraaf 3 van artikel 96 van het koninklijk
royal du 15 juillet 2011, légèrement adapté en fonction de la générali- besluit van 15 juli 2011 over, licht aangepast in functie van de
```

### flemish-lez-annex-gazette-2017-05-09 p-cf3599144233991c7eabc9f9 (context by lk-8694ca27-760f-4dab-af84-84a330b93bf9)

```text
sation de l’utilisation des plateformes électroniques. veralgemening van het gebruik van elektronische platformen.
```

### public-procurement-award-royal-decree-2017-04-18 p-5f9485a3b41c75bc72a8d808 (context by lk-8694ca27-760f-4dab-af84-84a330b93bf9)

```text
Art. 33. Na de verbetering van de offertes overeenkomstig artikel 34, gaat de aanbestedende overheid over tot het prijs- of kostenonderzoek overeenkomstig artikel 35 en, in geval van vermoeden van abnormaal hoge of lage prijzen of kosten, gaat zij over tot de in artikel 36 bedoelde prijzen- of kostenbevraging.
```

### public-procurement-award-royal-decree-2017-04-18 p-10e6f3a6743a724b29df8838 (cited by lk-8694ca27-760f-4dab-af84-84a330b93bf9)

```text
Art. 34. § 1. De aanbestedende overheid verbetert de offertes in functie van de door haar of een inschrijver vastgestelde rekenfouten en zuiver materiële fouten in de opdrachtdocumenten.
§ 2. De aanbestedende overheid verbetert de rekenfouten en zuiver materiële fouten in de offertes, zonder aansprakelijk te zijn voor de niet ontdekte fouten.
Ten einde de rekenfouten en de zuiver materiële fouten die door haar vastgesteld worden in de offertes te verbeteren, gaat de aanbestedende overheid de werkelijke bedoeling na van de inschrijver via een globale analyse van de offerte en door deze te vergelijken met de andere offertes en met de marktprijzen. Indien deze bedoeling, na analyse van de offerte, niet voldoende duidelijk is, kan de aanbestedende overheid de inschrijver, binnen een door haar gestelde termijn, uitnodigen om de inhoud van zijn offerte te verduidelijken zonder haar te wijzigen en te vervolledigen en dit zonder afbreuk te doen aan de mogelijkheid om te onderhandelen indien de procedure zulks toelaat.
Als er in dit laatste geval geen toelichting gegeven is of de toelichting niet aanvaardbaar is voor de aanbestedende overheid, verbetert ze de fouten naar eigen bevindingen. Mocht dit niet mogelijk zijn, dan kan de aanbestedende overheid hetzij beslissen dat de opgegeven eenheidsprijzen van toepassing zijn, hetzij de offerte als onregelmatig weren.
§ 3. Indien de aanbestedende overheid rechtstreeks fouten verbetert in de offertes, bewaart zij de oorspronkelijke versie van die offertes en ziet zij erop toe dat haar rechtzettingen duidelijk identificeerbaar zijn, terwijl ook de oorspronkelijke gegevens zichtbaar blijven.
```

### public-procurement-award-royal-decree-2017-04-18 p-fcf5b45a82d29e2e529e5cdc (context by lk-8694ca27-760f-4dab-af84-84a330b93bf9)

```text
Art. 35. De aanbestedende overheid onderwerpt de ingediende offertes aan een prijs-of kostenonderzoek. Daartoe kan de aanbestedende overheid, overeenkomstig artikel 84, tweede lid, van de wet, de inschrijvers verzoeken alle nodige inlichtingen te verstrekken.
```

### flemish-lez-annex-gazette-2017-05-09 p-0295a58d3390637bedf6b3cc (context by lk-8694ca27-760f-4dab-af84-84a330b93bf9)

```text
Art. 24. Cet article est nouveau et concerne les services sociaux et Art. 24. Dit artikel is nieuw en is gewijd aan de sociale en andere
autres services spécifiques. Il vise à compléter l’article 90 de la loi et à specifieke diensten. Het vervolledigt artikel 90 van de wet en verdui-
déterminer les avis de publication qui peuvent être utilisés par le delijkt welke aankondigingen kunnen gebruikt worden door de
pouvoir adjudicateur. aanbesteder.
CHAPITRE 4. — Détermination et composantes des prix HOOFDSTUK 4. — Prijsvaststelling en prijsbestanddelen
```

### flemish-lez-annex-gazette-2017-05-09 p-07149737733bc3f713ba69f7 (cited by lk-8694ca27-760f-4dab-af84-84a330b93bf9)

```text
Art. 25. Le présent article reprend l’article 88 de l’arrêté royal du Art. 25. Onderhavig artikel herneemt artikel 88 van het koninklijk
15 juillet 2011, en le généralisant. Anciennement limité aux adjudica- besluit van 15 juli 2011 en veralgemeent het. Dit artikel is voortaan van
tions et aux appels d’offres, cet article est désormais applicable à toutes toepassing op alle procedures, daar waar het vroeger beperkt was tot de
les procédures. aanbestedingen en de offerteaanvragen.
55354 MONITEUR BELGE — 09.05.2017 — BELGISCH STAATSBLAD
Cet article précise que les prix sont énoncés dans l’offre en euros et Dit artikel verduidelijkt dat de prijzen in de offertes in euro worden
que le montant total de l’offre est exprimé en toutes lettres. Il en est par uitgedrukt en dat het totaal bedrag van de offertes voluit in letters dient
ailleurs de même pour les prix unitaires si les documents du marché geschreven te zijn. Hetzelfde geldt overigens voor de eenheidsprijzen
l’exigent. indien de opdrachtdocumenten het vereisen.
La divergence entre les prix exprimés en lettres et ceux indiqués en Het verschil tussen de prijzen uitgedrukt in letters en deze uitge-
chiffres se résout en appliquant l’article 34. drukt in cijfers wordt opgelost met toepassing van artikel 34.
```

### flemish-lez-annex-gazette-2017-05-09 p-69a339b275f692db2a56ffb7 (context by lk-8694ca27-760f-4dab-af84-84a330b93bf9)

```text
Art. 26. Cet article reprend le contenu de l’article 13 de l’arrêté royal Art. 26. Dit artikel neemt de inhoud over van artikel 13 van het
du 15 juillet 2011. La possibilité d’attribuer le marché d’abord à prix koninklijk besluit van 15 juli 2011. De mogelijkheid om de opdracht
provisoires et ensuite à prix forfaitaires lorsque les conditions du eerst te gunnen tegen voorlopige prijzen en vervolgens tegen forfaitaire
marché sont bien connues, a été supprimée. Il a en effet été jugé qu’un prijzen eenmaal de voorwaarden van de opdracht goed gekend zijn,
tel principe rendrait plus difficile la comparaison des offres et serait werd geschrapt. Er werd immers geoordeeld dat een dergelijk principe
ainsi susceptible de remettre en cause l’égalité de traitement entre les de vergelijking van de offertes zou bemoeilijken en eventueel de gelijke
entreprises. D’ailleurs, une telle approche serait difficilement concilia- behandeling van de ondernemingen zou in vraag stellen. Overigens
ble avec les modalités imposées par l’article 72 de la directive zou een dergelijke aanpak moeilijk in overeenstemming te brengen
2014/24/UE concernant les modifications de marché. vallen met de door artikel 72 van richtlijn 2014/24/EU opgelegde
modaliteiten betreffende de wijzigingen van de opdracht.
```

### flemish-lez-annex-gazette-2017-05-09 p-1a695d057b420902c7e80a9f (context by lk-877ae1d6-dfbe-4383-b8d7-4b723de7b4ce)

```text
§ 2. En tenant compte des documents du marché, de ses connaissan- § 2. De inschrijver voert, rekening houdende met de opdrachtdocu-
ces professionnelles ou de ses constatations personnelles, le soumis- menten, zijn beroepskennis of persoonlijke vaststellingen, verbeterin-
sionnaire : gen door voor :
1° corrige les erreurs qu’il découvre dans les quantités forfaitaires; 1° de fouten die hij ontdekt in de forfaitaire hoeveelheden;
MONITEUR BELGE — 09.05.2017 — BELGISCH STAATSBLAD 55439
2° corrige les erreurs qu’il découvre dans les quantités présumées 2° de fouten die hij ontdekt in de vermoedelijke hoeveelheden
pour lesquelles les documents du marché autorisent cette correction et waarvoor de opdrachtdocumenten een dergelijke verbetering toelaten
à condition que la correction en plus ou en moins qu’il propose atteigne en op voorwaarde dat de voorgestelde verbetering minstens tien per-
au moins dix pour cent du poste considéré; cent in meer of in min van de hoeveelheid van de post in kwestie
bedraagt;
3° répare les omissions dans le métré récapitulatif ou l’inventaire. 3° de leemten in de samenvattende opmeting of inventaris.
Il joint à son offre une note justifiant ces modifications. Hij voegt bij zijn offerte een nota ter verantwoording van deze
verbeteringen.
CHAPITRE 3. — Interprétation, erreurs et omissions HOOFDSTUK 3. — Interpretatie, fouten en leemten
```

### flemish-lez-annex-gazette-2017-05-09 p-4874bcb540e19f4b78bae7d0 (cited by lk-877ae1d6-dfbe-4383-b8d7-4b723de7b4ce, lk-a9d84fae-47ea-4832-a99c-6c176e589bcd)

```text
Art. 80. Sauf disposition contraire dans les documents du marché, Art. 80. Behoudens andersluidende bepaling in de opdrachtdocu-
l’ordre de priorité suivant est déterminant pour l’interprétation en cas menten is de volgende voorrangsorde bepalend voor de interpretatie in
de contradiction entre les documents du marché : geval van tegenspraak tussen de opdrachtdocumenten :
1° les plans; 1° de plannen;
2° le cahier spécial des charges; 2° het bestek;
3° le métré récapitulatif ou l’inventaire. 3° de samenvattende opmeting of de inventaris.
Lorsque les plans contiennent des contradictions, le soumissionnaire Als de plannen tegenspraak vertonen, kan de inschrijver zich op de
peut se prévaloir de l’hypothèse la plus avantageuse pour lui, à moins voor hem meest gunstige hypothese steunen, tenzij de andere opdracht-
que les autres documents du marché ne donnent des précisions à cet documenten daarover uitsluitsel geven.
égard.
```

### flemish-lez-annex-gazette-2017-05-09 p-361e5203fd34abd9e4bdcdbd (cited by lk-877ae1d6-dfbe-4383-b8d7-4b723de7b4ce, lk-a9d84fae-47ea-4832-a99c-6c176e589bcd)

```text
Art. 81. Lorsqu’un opérateur économique découvre dans les docu- Art. 81. Als een ondernemer in de opdrachtdocumenten fouten of
ments du marché des erreurs ou des omissions telles qu’elles rendent leemten ontdekt die van die aard zijn dat ze de prijsberekening of de
impossible l’établissement de son prix ou la comparaison des offres, il vergelijking van de offertes onmogelijk maken, meldt hij dit onmiddel-
les signale immédiatement par écrit au pouvoir adjudicateur. Celui-ci lijk en schriftelijk aan de aanbestedende overheid. Alleszins verwittigt
est en tout cas prévenu au plus tard dix jours avant la date ultime de hij haar ten laatste tien dagen vóór de uiterste datum voor de ontvangst
réception des offres, sauf impossibilité résultant de la réduction du van de offertes, tenzij zulks onmogelijk is door de inkorting van de
délai de réception des offres. termijn voor ontvangst van de offertes.
Le pouvoir adjudicateur apprécie si l’importance des erreurs ou De aanbestedende overheid oordeelt of de fouten of leemten
omissions relevées justifie un avis rectificatif ou une autre forme de voldoende belangrijk zijn om tot een rechtszettingsbericht over te gaan
publication adaptée et, s’il y a lieu, de prolonger le délai d’introduction of tot een andere vorm van aangepaste bekendmaking en om, indien
des offres, compte tenu de l’article 9, alinéas 2 et 3. nodig en met inachtneming van artikel 9, tweede en derde lid, de
termijn voor de indiening van de offertes te verlengen.
```

### flemish-lez-annex-gazette-2017-05-09 p-44601816a2b13088cdf8cff3 (context by lk-88a36eb3-8812-423e-8ad3-d6a9476b5c72)

```text
vérifier le mandat du signataire du rapport de dépôt. overheid het mandaat van de ondertekenaar van het indieningsrapport
kan nazien.
```

### flemish-lez-annex-gazette-2017-05-09 p-f44a9bebe44ebd4eb2fd2aa3 (cited by lk-88a36eb3-8812-423e-8ad3-d6a9476b5c72)

```text
Art. 45. Cet article reprend les articles 6, § 2, de l’arrêté royal du Art. 45. Dit artikel herneemt de artikelen 6, § 2, van het koninklijk
15 juillet 2011. Il détermine le sort à réserver à un écrit établi par des besluit van 15 juli 2011 over. Het bepaalt het lot dat wordt voorbehou-
moyens électroniques dans lequel une macro, un virus informatique ou den aan een document dat elektronisch is aangemaakt en waarin een
toute autre instruction nuisible est détecté dans la version reçue. macro, computervirus of andere schadelijke instructie wordt vastge-
steld in de ontvangen versie.
Il est possible que la version reçue fasse l’objet d’un archivage de Het is mogelijk dat de ontvangen versie in het veiligheidsarchief
sécurité. En cas de nécessité technique, le document peut être réputé bewaard wordt. Voor zover dit technisch noodzakelijk is kan het
n’avoir jamais été reçu. L’expéditeur de l’écrit en est informé immédia- document als niet ontvangen worden beschouwd. De afzender van dit
tement. Le destinataire peut également décider d’accepter le document stuk wordt er onverwijld van op de hoogte gesteld. De bestemmeling
en question s’il croit pouvoir le lire ou le désinfecter sans risque, non kan eveneens beslissen het bewuste document te aanvaarden indien hij
seulement pour ses systèmes informatiques mais aussi pour l’intégrité denkt dat hij dit zonder risico niet alleen voor zijn eigen informatica-
dudit document. Le destinataire qui envisage une telle opération doit systemen maar ook voor de integriteit van het document kan desinfec-
être sûr que celle-ci ne va pas modifier le contenu du document. teren of lezen. De bestemmeling die een dergelijke operatie overweegt
L’autorité compétente est responsable de la décision finale et doit veiller moet er zeker van zijn dat deze laatste de inhoud van het document niet
à ce que le principe d’égalité soit respecté. zal wijzigen. De bevoegde overheid is verantwoordelijk voor de
eindbeslissing en moet er over waken dat het gelijkheidsprincipe wordt
geëerbiedigd.
Toutefois, si le document est une demande de participation ou une Indien het document echter een aanvraag tot deelneming is of een
offre, l’approche est autre. En cas de nécessité technique, la demande de offerte, is de benadering anders. Voor zover dit technisch noodzakelijk
participation ou l’offre peut être rejetée. La décision de sélection ou is kan de aanvraag tot deelneming of offerte geweerd worden. De
```

### flemish-lez-annex-gazette-2017-05-09 p-4f6514c59f43b1de1dc8099f (cited by lk-88a36eb3-8812-423e-8ad3-d6a9476b5c72)

```text
d’attribution motivera le rejet. Si la macro ou l’infection est décelée, le selectie- of gunningsbeslissing zal deze wering motiveren. Indien de
pouvoir adjudicateur ne peut pas en avertir immédiatement le candidat macro of infectie wordt vastgesteld, mag de aanbestedende overheid er
ou le soumissionnaire. Il ne convient en effet pas de donner la de kandidaat of inschrijver niet onmiddellijk over inlichten. Aan de
possibilité aux candidats ou soumissionnaires concernés de déposer un betrokken kandidaten of inschrijvers kan immers geen mogelijkheid
document conforme aux exigences et d’ainsi régulariser leur candida- geboden worden om een document neer te leggen dat overeenstemt
ture ou leur offre. met de vereisten en aldus hun aanvraag tot deelneming of offerte te
regulariseren.
```

### flemish-lez-annex-gazette-2017-05-09 p-c554327136eccaaa57382acc (context by lk-88a36eb3-8812-423e-8ad3-d6a9476b5c72)

```text
Art. 46. Cet article reprend l’article 22.5 de la directive 2014/24/UE. Art. 46. Dit artikel neemt artikel 22.5 van richtlijn 2014/24/EU over.
Conformément à l’article 14, § 5, de la loi, le pouvoir adjudicateur peut, Overeenkomstig artikel 14, § 5, van de wet kan de aanbestedende
si cela s’avère nécessaire, prescrire l’utilisation d’outils qui ne sont pas overheid, indien nodig, het gebruik van instrumenten opleggen die niet
communément disponibles, à condition d’offrir d’autres moyens d’accès algemeen beschikbaar zijn op voorwaarde dat zij passende alternatieve
appropriés. toegangsmiddelen aanbiedt.
Selon cet article, le pouvoir adjudicateur est réputé avoir offert Volgens dit artikel wordt de aanbestedende overheid geacht pas-
d’autres moyens d’accès appropriés : sende alternatieve middelen te hebben aangereikt :
- lorsqu’il offre gratuitement un accès complet par des moyens - wanneer zij gratis via elektronische middelen volledige toegang
électroniques à ces outils à partir de la date de la publication de l’avis biedt tot deze instrumenten vanaf de datum van de bekendmaking van
de marché; de aankondiging;
- lorsqu’il veille à ce que les soumissionnaires n’ayant pas accès à ces - wanneer zij ervoor zorgt dat de inschrijvers die geen toegang
outils ni la possibilité de se les procurer dans les délais requis puissent hebben tot deze instrumenten, of niet in staat zijn ze binnen de vereiste
accéder à la procédure de passation de marché en utilisant des termijnen te verkrijgen, toegang hebben tot de plaatsingsprocedure van
« tokens » provisoires mis gratuitement à disposition en ligne ou de opdracht via het gebruik van gratis online ter beschikking gestelde
tijdelijke tokens of
MONITEUR BELGE — 09.05.2017 — BELGISCH STAATSBLAD 55363
- lorsqu’il assure la disponibilité d’une autre voie d’introduction - wanneer zij de beschikbaarheid van een andere elektronische
électronique des offres. indieningswijze voor de offertes ondersteunt.
```

### public-procurement-award-royal-decree-2017-04-18 p-f83a5ffc4f008b41a1c90a60 (context by lk-88a36eb3-8812-423e-8ad3-d6a9476b5c72)

```text
Art. 44. § 1. De in artikel 43 bedoelde handtekeningen worden afgeleverd door de perso(o)n(en) die bevoegd of gemachtigd is/zijn om de inschrijver te verbinden.
Het eerste lid is van toepassing op elke deelnemer aan een combinatie van ondernemers wanneer de offerte wordt neergelegd door een dergelijke combinatie. Deze deelnemers zijn hoofdelijk aansprakelijk.
De in het tweede lid bedoelde hoofdelijke aansprakelijkheid is niet van toepassing op een architect die zou behoren tot een combinatie waarin eveneens een aannemer aanwezig is.
§ 2. Als de ondertekening van het indieningsrapport gebeurt door een gemachtigde, vermeldt hij duidelijk zijn volmachtgever of volmachtgevers. De gemachtigde voegt de elektronische authentieke of onderhandse akte toe waaruit zijn bevoegdheid blijkt of een scan van het afschrift van zijn volmacht.
In voorkomend geval verwijst hij naar het nummer van de bijlage van het Belgisch Staatsblad waarin de akte bij uittreksel is bekendgemaakt, waarbij ook de betreffende bladzijde(n) en/of passage worden opgegeven.
Een volmachtgever kan met het oog op latere opdrachten de volmacht deponeren die hij aan een of meer gemachtigden heeft gegeven. Deze volmacht geldt alleen voor de opdrachten van de aanbestedende overheid waarbij zij is gedeponeerd. De gemachtigde verwijst in iedere offerte naar die deponering.
Het indieningsrapport dat namens een rechtspersoon elektronisch wordt ondertekend door middel van een certificaat op naam van deze rechtspersoon, die daarbij enkel een verbintenis aangaat in eigen naam en voor eigen rekening, vereist geen bijkomende volmacht.
```

### public-procurement-award-royal-decree-2017-04-18 p-c1c6268f7de6dbcc907edb18 (cited by lk-88a36eb3-8812-423e-8ad3-d6a9476b5c72)

```text
Art. 45. Elk schriftelijk stuk dat met elektronische middelen werd opgesteld en dat in de ontvangen versie een macro, computervirus of andere schadelijke instructie vertoont, kan in een veiligheidsarchief worden opgenomen.
Voor zover dit technisch noodzakelijk is, kan elke aanvraag tot deelneming of offerte met een in het eerste lid bedoelde macro, computervirus of schadelijke instructie, als niet ontvangen worden beschouwd. De aanvraag tot deelneming of de offerte wordt in dat geval geweerd en de kandidaat of inschrijver wordt hiervan op de hoogte gebracht volgens de bepalingen die van toepassing zijn op de informatie aan de kandidaten en inschrijvers.
Indien het in het eerste lid bedoelde stuk geen aanvraag tot deelneming of offerte betreft, kan het, voor zover dit technisch noodzakelijk is, als niet ontvangen worden beschouwd. In dit geval wordt de afzender daarvan onverwijld op de hoogte gebracht.
```

### public-procurement-award-royal-decree-2017-04-18 p-2603e6131132958df45fd1a8 (context by lk-88a36eb3-8812-423e-8ad3-d6a9476b5c72)

```text
Art. 46. Overeenkomstig artikel 14, § 5, van de wet, kan de aanbestedende overheid, zo nodig, voor de communicatie langs elektronische weg, het gebruik van niet-algemeen beschikbare instrumenten en middelen voorschrijven, mits zij passende alternatieve toegangsmiddelen aanbiedt. De aanbestedende overheid wordt geacht passende alternatieve toegangsmiddelen aangeboden te hebben in de volgende gevallen :
1° zij biedt kosteloos onbeperkte en volledige, rechtstreekse toegang langs elektronische weg tot deze hulpmiddelen en instrumenten vanaf de datum van de bekendmaking van de aankondiging van een opdracht. Deze aankondiging vermeldt het internetadres waar deze hulpmiddelen en instrumenten toegankelijk zijn; of
2° zij zorgt ervoor dat inschrijvers die geen toegang hebben tot deze hulpmiddelen en instrumenten, of buiten hun toedoen niet in staat zijn ze binnen de gestelde termijnen te verkrijgen, toegang hebben tot de plaatsingsprocedure met behulp van tijdelijke tokens die kosteloos op het internet beschikbaar zijn; of
3° zij ondersteunt een alternatief kanaal voor elektronische indiening van de offertes.
```

### flemish-lez-annex-gazette-2017-05-09 p-58b1e12f73b74a5632f517de (context by lk-93a0c282-ef62-45c2-8205-ab7f57e73365)

```text
fournir des preuves afin d’attester que les mesures qu’il a prises immers toe de bewijzen te leveren van het feit dat de maatregelen die
suffisent à démontrer sa fiabilité malgré l’existence d’un motif d’exclu- hij genomen heeft voldoende zijn betrouwbaarheid aantonen, ondanks
sion. de aanwezigheid van een uitsluitingsgrond.
MONITEUR BELGE — 09.05.2017 — BELGISCH STAATSBLAD 55367
Section 2. — Motifs d’exclusion Afdeling 2. — Uitsluitingsgronden
```

### flemish-lez-annex-gazette-2017-05-09 p-a1147adc2cd1945f4e71b83f (cited by lk-93a0c282-ef62-45c2-8205-ab7f57e73365)

```text
Art. 61. Cet article traite des motifs d’exclusion obligatoires. Il Art. 61. Dit artikel behandelt de verplichte uitsluitingsgronden. Het
exécute l’article 67 de la loi et correspond à l’article 61 de l’arrêté royal geeft uitvoering aan artikel 67 van de wet en stemt overeen met
du 15 juillet 2011, en y ajoutant quelques motifs d’exclusion obligatoi- artikel 61 van het koninklijk besluit van 15 juli 2011, weze het dat een
res, à savoir : aantal verplichte uitsluitingsgronden werden toegevoegd, meer bepaald
:
1° le travail des enfants et autres formes de traite des êtres humains; 1° kinderarbeid en andere vormen van mensenhandel;
2° les infractions terroristes ou infractions liées aux activités terroris- 2° terroristische misdrijven of strafbare feiten in verband met
tes. terroristische activiteiten.
A toutes fins utiles, il est rappelé que le motif d’exclusion relatif à Voor zover nuttig wordt er aan herinnerd dat de uitsluitingsgrond
l’occupation de ressortissants de pays tiers en séjour illégal reste omtrent de tewerkstelling van illegaal verblijvende onderdanen van
d’application. derde landen van toepassing blijft.
Dans ce cadre, il convient de rappeler l’article 67, § 1er, alinéa 5, de la In dit kader moet artikel 67, § 1, vijfde lid, van de wet in herinnering
loi. Pour les marchés dont la valeur estimée est égale ou supérieure aux gebracht worden. Voor de opdrachten waarvan de geraamde waarde
seuils fixés pour la publicité européenne, une obligation d’exclusion est gelijk is aan of hoger is dan de drempel voor de Europese bekendma-
prévue en exécution de la directive, lorsqu’un motif d’exclusion king is in uitvoering van de richtlijn in een verplichting tot uitsluiting
obligatoire se présente dans le chef d’un membre d’un organe voorzien indien een verplichte uitsluitingsgrond aanwezig is in hoofde
administratif, de gestion ou de surveillance du candidat ou soumis- van leden van een bestuur-, leidinggevend of toezichthoudend orgaan
sionnaire. Ceci implique dans la pratique la demande d’un extrait du van de kandidaat of inschrijver. Dit impliceert in de praktijk dat men
casier judiciaire pour tous les membres des organes visés. Pour les een uittreksel uit het strafregister zal moeten vragen voor alle leden van
marchés inférieurs aux seuils précités, il s’agit d’une faculté et non de bedoelde organen. Voor de opdrachten beneden de voormelde
```

### flemish-lez-annex-gazette-2017-05-09 p-79230fbe9d6bd56db6e3ad0a (context by lk-93a0c282-ef62-45c2-8205-ab7f57e73365)

```text
d’une obligation. drempels gaat het om een mogelijkheid en niet om een verplichting.
```

### public-procurement-award-royal-decree-2017-04-18 p-1544bf157c6631979802f4b1 (context by lk-93a0c282-ef62-45c2-8205-ab7f57e73365)

```text
Art. 60. De aanbestedende overheid kan de selectie van een reeds geselecteerde kandidaat of inschrijver herzien, in welk stadium van de plaatsingsprocedure ook, indien zijn situatie in het licht van de uitsluitingsgronden, dan wel van het voldoen aan het of de toepasselijke selectiecriterium of - criteria, niet meer beantwoordt aan de voorwaarden.
Afdeling 2. - Uitsluitingsgronden
```

### public-procurement-award-royal-decree-2017-04-18 p-1d1f6863374733b672906076 (cited by lk-93a0c282-ef62-45c2-8205-ab7f57e73365)

```text
Art. 61. De misdrijven die in aanmerking worden genomen voor de toepassing van de in artikel 67, § 1, van de wet bedoelde verplichte uitsluitingsgronden zijn :
1° deelneming aan een criminele organisatie als bedoeld in artikel 324bis van het Strafwetboek of in artikel 2 van Kaderbesluit 2008/841/JBZ van de Raad van 24 oktober 2008 ter bestrijding van georganiseerde criminaliteit;
2° omkoping als bedoeld in artikelen 246 en 250 van het Strafwetboek of in artikel 3 van de Overeenkomst ter bestrijding van corruptie waarbij ambtenaren van de Europese Gemeenschappen of van de lidstaten van de Europese Unie betrokken zijn of in artikel 2.1, van Kaderbesluit 2003/568/JBZ van de Raad van 22 juli 2003 inzake de bestrijding van corruptie in de privésector;
3° fraude als bedoeld in artikel 1 van de overeenkomst aangaande de bescherming van de financiële belangen van de Europese Gemeenschappen, goedgekeurd door de wet van 17 februari 2002;
4° terroristische misdrijven of strafbare feiten in verband met terroristische activiteiten als bedoeld in artikel 137 van het Strafwetboek of in de zin van de artikelen 1 of 3 van Kaderbesluit 2002/475/JBZ van de Raad van 13 juni 2002 inzake terrorismebestrijding dan wel uitlokking van, medeplichtigheid aan of poging tot het plegen van een dergelijk misdrijf of strafbaar feit als bedoeld in artikel 4 van genoemd kaderbesluit;
5° witwassen van geld of financiering van terrorisme als bedoeld in artikel 5 van de wet van 11 januari 1993 tot voorkoming van het gebruik van het financiële stelsel voor het witwassen van geld en de financiering van terrorisme of in de zin van artikel 1 van Richtlijn 2005/60/EG van het Europees Parlement en de Raad van 26 oktober 2005 tot voorkoming van het gebruik van het financiële stelsel voor het witwassen van geld en de financiering van terrorisme;
6° kinderarbeid en andere vormen van mensenhandel als bedoeld in artikel 433quinquies van het Strafwetboek of in de zin van artikel 2 van Richtlijn 2011/36/EU van het Europees Parlement en de Raad van 5 april 2011 inzake de voorkoming en bestrijding van mensenhandel en de bescherming van slachtoffers daarvan, en ter vervanging van Kaderbesluit 2002/629/JBZ van de Raad;
7° tewerkstelling van onderdanen van derde landen die illegaal in het land verblijven in de zin van artikel 35/7 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers of in de zin van de wet van 30 april 1999 betreffende de tewerkstelling van vreemde arbeiders.
```

### public-procurement-award-royal-decree-2017-04-18 p-e007068f5693bd9acf58c3ab (context by lk-93a0c282-ef62-45c2-8205-ab7f57e73365)

```text
Art. 62.§ 1. De kandidaat of inschrijver die niet voldaan heeft aan zijn verplichtingen inzake betaling van zijn sociale zekerheidsbijdragen, wordt uitgesloten van de toegang tot een plaatsingsprocedure, overeenkomstig artikel 68 van de wet. De toegang tot de procedure wordt evenwel niet ontzegd aan een kandidaat of inschrijver die geen bijdrageschuld heeft van meer dan 3.000 euro of die voor die schuld uitstel van betaling heeft verkregen en de afbetalingen daarvan strikt in acht neemt.
§ 2. De aanbestedende overheid verifieert de toestand op het vlak van de sociale schulden van de kandidaten of inschrijvers op basis van de attesten die elektronisch beschikbaar zijn voor de aanbestedende overheid via de Telemarc-toepassing of via gelijkaardige gratis toegankelijke elektronische toepassingen in andere lidstaten. Deze verificatie gebeurt binnen de twintig dagen na de uiterste datum voor het indienen van de aanvragen tot deelneming of de offertes.
Het Telemarc-attest vermeldt het precieze bedrag van de schuld in hoofde van de betrokken kandidaat of inschrijver.
§ 3. Wanneer de in de tweede paragraaf bedoelde verificatie niet toelaat om te weten of de kandidaat of inschrijver zijn sociale zekerheidsbijdragen heeft betaald, verzoekt de aanbestedende overheid deze laatste een recent attest voor te leggen waaruit blijkt dat hij aan deze verplichtingen voldoet. Hetzelfde geldt wanneer er geen dergelijke toepassing beschikbaar is in een andere lidstaat.
Voor de kandidaat of inschrijver die personeel tewerkstelt dat onderworpen is aan de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, wordt het in het eerste lid bedoelde recent attest uitgereikt door de Rijksdienst voor Sociale Zekerheid en heeft het betrekking op het [1 laatste vervallen kalenderkwartaal]1 vóór de uiterste datum voor de ontvangst van de aanvragen tot deelneming of de offertes, al naargelang.
Voor de kandidaat of inschrijver die personeel uit een andere lidstaat van de Europese Unie tewerkstelt dat niet onder het tweede lid valt, wordt het in het eerste lid bedoelde recente attest uitgereikt door de bevoegde buitenlandse overheid. Het bevestigt dat de kandidaat of inschrijver voldoet aan zijn verplichtingen inzake betaling van zijn sociale zekerheidsbijdragen overeenkomstig de wettelijke bepalingen van het land waar hij gevestigd is. Dit attest moet gelijkwaardig zijn met het in het tweede lid bedoelde attest.
Wanneer de kandidaat of de inschrijver personeel tewerkstelt dat zowel onder het tweede lid als onder het derde lid valt, zijn de bepalingen van beide leden toepasselijk.
In het geval waarin het door Telemarc, een gelijkaardig elektronische toepassing geleverde attest of het door de bevoegde overheid afgeleverde attest niet aantoont dat hij in regel is, kan de kandidaat of inschrijver beroep doen op de eenmalige regularisatie als bedoeld in artikel 68, § 1, derde lid, van de wet. Indien de kandidaat of inschrijver een bijdrageschuld heeft van meer dan 3.000 euro, toont hij aan, teneinde niet te worden uitgesloten, dat hij op een aanbestedende overheid of op een overheidsbedrijf, een of meer schuldvorderingen bezit die zeker, opeisbaar en vrij van elke verbintenis tegenover derden zijn voor een bedrag dat minstens gelijk is aan zijn schuld verminderd met 3.000 euro.
§ 4. Voor de kandidaat of inschrijver die personeel tewerkstelt dat onderworpen is aan de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en als er nog twijfel blijft bestaan, gaat de aanbestedende overheid na of de sociale verplichtingen werden nageleefd door de Rijksdienst voor Sociale Zekerheid te ondervragen voor zover die de door de aanbestedende overheid gevraagde attesten uitreikt.
§ 5. De aanbestedende overheid kan inlichtingen inwinnen over de toestand van de kandidaat of inschrijver die onderworpen is aan de sociale zekerheid van de zelfstandigen om na te gaan of hij aan zijn verplichtingen inzake betaling van zijn sociale zekerheidsbijdragen heeft voldaan.
----------
(1)<KB 2018-04-15/01, art. 38, 003; Inwerkingtreding : 28-04-2018>
```

### public-procurement-act-2016 p-1e90b112d89e78f450ebf412 (context by lk-93a0c282-ef62-45c2-8205-ab7f57e73365)

```text
Art. 66. § 1. Opdrachten worden gegund op basis van één of meerdere gunningscriteria, vastgesteld overeenkomstig artikel 81, mits de aanbestedende overheid erop heeft toegezien dat aan elk van de volgende voorwaarden is voldaan :
1° de offerte voldoet aan de eisen, voorwaarden en criteria vermeld in de aankondiging van een opdracht en de opdrachtdocumenten, met inachtneming, indien van toepassing, van de varianten of opties;
2° de offerte is afkomstig van een inschrijver waaraan de toegang tot de opdracht niet is ontzegd op grond van de artikelen 67 tot 70 en die voldoet aan de door de aanbestedende overheid vastgestelde selectiecriteria en, in voorkomend geval, de niet-discriminerende regels en criteria bedoeld in artikel 79, § 2, eerste lid.
Onverminderd paragraaf 2 beslist de aanbestedende overheid, indien ze vaststelt dat de offerte van de inschrijver aan wie ze voornemens is te gunnen niet voldoet aan de in artikel 7 bedoelde verplichtingen op het vlak van het milieu-, sociaal of arbeidsrecht, om de opdracht niet te gunnen aan de inschrijver van hogervermelde offerte, tenminste wanneer het een verplichting betreft waarvan de niet-naleving ook strafrechtelijk beteugeld wordt. In de overige gevallen waarbij ze vaststelt dat deze offerte niet voldoet aan de voormelde verplichtingen, kan ze hetzelfde doen.
§ 2. Voor de opdrachten waarvan de geraamde waarde gelijk is aan of hoger is dan de voor de Europese bekendmaking gebruikte drempels, kan de aanbestedende overheid, wanneer gebruik wordt gemaakt van de openbare procedure, overgaan tot het onderzoek van de offertes zodra het ontbreken van uitsluitingsgronden en het voldoen aan de selectiecriteria zijn nagegaan louter op grond van het Uniform Europees Aanbestedingsdocument. In die gevallen kan worden overgegaan tot de evaluatie van de offertes zonder dat een verdere grondige controle op het ontbreken van uitsluitingsgronden en het voldoen aan de selectiecriteria is doorgevoerd in dit stadium. Vooraleer zij van deze mogelijkheid gebruik maakt, moet de aanbestedende overheid echter de afwezigheid nagaan van fiscale en sociale schulden overeenkomstig artikel 68.
Voor de opdrachten waarvan de geraamde waarde lager is dan de voor de Europese bekendmaking gebruikte drempels, kan de Koning de gevallen bepalen waarin de aanbestedende overheid tot het onderzoek van de offertes mag overgaan voorafgaand aan de controle op het ontbreken van uitsluitingsgronden en het voldoen aan de selectiecriteria, alsook de nadere regels in dit verband.
Wanneer zij van de in het eerste en tweede lid bedoelde mogelijkheid gebruik maakt, ziet zij erop toe dat de verificatie van het ontbreken van uitsluitingsgronden en het voldoen aan de selectiecriteria op onpartijdige en transparante wijze plaatsvindt zodat er geen opdracht wordt gegund aan een inschrijver die had moeten worden uitgesloten of die niet voldoet aan de selectiecriteria.
§ 3. Onverminderd artikel 39, § 6, tweede lid, kan de aanbestedende overheid, wanneer de door de kandidaat of inschrijver in te dienen informatie of documentatie onvolledig of onjuist is of lijkt te zijn of wanneer specifieke documenten ontbreken, de betrokken kandidaat of inschrijver verzoeken die informatie of documentatie binnen een passende termijn in te dienen, aan te vullen, te verduidelijken of te vervolledigen, mits dergelijke verzoeken worden gedaan met volledige inachtneming van de beginselen van gelijke behandeling en transparantie en, indien gebruik wordt gemaakt van de openbare of de niet-openbare procedure, zonder dat dit aanleiding mag geven tot een wijziging van de essentiële elementen van de offerte.
Een wijziging van de samenstelling van het personeelsteam dat ter beschikking wordt gesteld voor de uitvoering van de opdracht, die het rechtstreeks gevolg is van maatregelen die gericht zijn op het oplossen van belangenconflicten of situaties van voorafgaande betrokkenheid, wordt geacht geen aanleiding te geven tot een wijziging van een essentieel element van de offerte, op voorwaarde van de volledige inachtneming van de beginselen van gelijke behandeling en transparantie.
§ 4. Voor de opdrachten waarvan de geraamde waarde lager is dan de drempels voor de Europese bekendmaking, kan de Koning het gebruik van een kwalificatiesysteem van ondernemers of een lijst van geselecteerde kandidaten toelaten, volgens de door Hem te bepalen voorwaarden.
Verplichte uitsluitingsgronden
```

### public-procurement-act-2016 p-2b9cdc842c16c8eee9f2de68 (cited by lk-93a0c282-ef62-45c2-8205-ab7f57e73365)

```text
Art. 67. § 1. Tenzij in het geval waarbij de kandidaat of inschrijver, overeenkomstig artikel 70, aantoont toereikende maatregelen te hebben genomen om zijn betrouwbaarheid aan te tonen sluit de aanbestedende overheid een kandidaat of inschrijver van deelname aan de plaatsingsprocedure uit, in welk stadium van de procedure ook, wanneer zij heeft vastgesteld of anderszins ervan op de hoogte is dat deze kandidaat of inschrijver door een rechterlijke beslissing met kracht van gewijsde veroordeeld is om een van de volgende misdrijven :
1° deelneming aan een criminele organisatie;
2° omkoping;
3° fraude;
4° terroristische misdrijven of strafbare feiten in verband met terroristische activiteiten, dan wel uitlokking van, medeplichtigheid aan of poging tot het plegen van een dergelijk misdrijf of strafbaar feit;
5° witwassen van geld en financiering van terrorisme;
6° kinderarbeid en andere vormen van mensenhandel;
7° het tewerkstellen van illegaal verblijvende onderdanen van derde landen.
De Koning kan de in het eerste lid bedoelde misdrijven nader omschrijven.
In afwijking van het eerste lid, sluit de aanbestedende overheid zelfs bij afwezigheid van een in kracht van gewijsde gegane veroordeling, de kandidaat of inschrijver die als werkgever illegaal verblijvende onderdanen van derde landen heeft tewerkgesteld uit, van zodra deze inbreuk is vastgesteld door een administratieve of rechterlijke beslissing, met inbegrip van een in uitvoering van artikel 49/2 van het Sociaal Strafwetboek opgestelde schriftelijke kennisgeving. Deze afwijking doet geen afbreuk aan de in artikel 70 bedoelde mogelijkheid voor de kandidaat of inschrijver om desgevallend corrigerende maatregelen in te roepen.
In afwijking van het eerste lid kan de aanbestedende overheid aangeven dat, bij wijze van uitzondering, een afwijking op de verplichte uitsluiting kan toegestaan worden om dwingende redenen van algemeen belang.
De verplichting tot uitsluiting van de kandidaat of inschrijver is ook van toepassing wanneer de bij onherroepelijk vonnis veroordeelde persoon lid is van het bestuurs-, leidinggevend of toezichthoudend orgaan van deze kandidaat of inschrijver of daarin vertegenwoordigings-, beslissings- of controlebevoegdheid heeft. In het geval het een in het derde lid bedoelde inbreuk betreft en bij gebrek aan het voormelde onherroepelijk vonnis, is dezelfde verplichting tot uitsluiting van toepassing, wanneer de betrokken persoon in een administratieve of rechterlijke beslissing staat aangeduid als zijnde een persoon bij wie een inbreuk is vastgesteld op het vlak van het tewerkstellen van illegaal verblijvende onderdanen van derde landen en lid is van het bestuurs-, leidinggevend of toezichthoudend orgaan van de kandidaat of inschrijver of daarin vertegenwoordigings-, beslissings- of controlebevoegdheid heeft.
Voor de opdrachten waarvan het geraamde bedrag lager is dan de drempels voor de Europese bekendmaking, zijn de aanbestedende overheden, in afwijking van het vijfde lid, echter niet verplicht het ontbreken van de in dit artikel bedoelde uitsluitingsgronden na te gaan in hoofde van de in het voormelde lid bedoelde personen.
§ 2. De in de paragraaf 1, eerste lid, 1° tot 6°, bedoelde uitsluitingen van deelname aan overheidsopdrachten gelden slechts voor een periode van vijf jaar vanaf de datum van de veroordeling.
De in de paragraaf 1, eerste lid, onder 7°, bedoelde uitsluiting van deelname aan overheidsopdrachten, geldt slechts voor een periode van vijf jaar, vanaf de beëindiging van de inbreuk.
Wanneer zij zich in een geval van verplichte uitsluiting bevinden op de dag die volgt op de uiterste datum voor de indiening van de aanvragen tot deelneming dan wel de indiening van de offertes, mogen de ondernemers niet deelnemen aan de overheidsopdracht, behalve wanneer zij overeenkomstig artikel 70 bewijzen dat zij voldoende corrigerende maatregelen hebben genomen om hun betrouwbaarheid aan te tonen ondanks de toepasselijke uitsluitingsgrond en behoudens het in de paragraaf 1, vierde lid, bedoelde geval.
Uitsluitingsgrond in verband met fiscale en sociale schulden
```

### public-procurement-act-2016 p-fd92ecc085d585d5e7f887f6 (context by lk-93a0c282-ef62-45c2-8205-ab7f57e73365)

```text
Art. 68. § 1. Behalve om dwingende redenen van algemeen belang en behoudens het in paragraaf 3 vermelde geval, sluit de aanbestedende overheid een kandidaat of inschrijver van deelname aan de plaatsingsprocedure uit, in welk stadium van de procedure ook, wanneer de kandidaat of inschrijver niet blijkt te voldoen aan zijn verplichtingen tot betaling van belastingen enerzijds of socialezekerheidsbijdragen anderzijds, tenzij :
1° wanneer het onbetaald gebleven bedrag het door de Koning te bepalen bedrag niet overschrijdt; of
2° wanneer de kandidaat of inschrijver kan aantonen dat hij op een aanbestedende overheid of op een overheidsbedrijf, één of meer schuldvorderingen bezit die zeker, opeisbaar en vrij van elke verbintenis tegenover derden zijn. Deze schuldvorderingen moeten ten minste gelijk zijn aan de achterstallige afbetaling van de fiscale dan wel de sociale schulden verminderd met het door de Koning in uitvoering van de bepaling onder 1° bedoelde drempelbedrag.
Indien de aanbestedende overheid vaststelt dat de fiscale dan wel sociale schulden het in het eerste lid, onder 1°, vermelde bedrag overschrijden, vraagt ze de kandidaat of inschrijver of deze zich in een in het eerste lid, onder 2°, bedoelde situatie bevindt.
De aanbestedende overheid geeft elke ondernemer echter de kans om zich in de loop van de plaatsingsprocedure in regel te stellen ten opzichte van de sociale en fiscale verplichtingen nadat ze een eerste maal heeft vastgesteld dat de kandidaat of inschrijver op dit vlak niet voldeed aan de eisen. Ze stelt de ondernemer hiervan in kennis. Vanaf deze kennisgeving geeft de aanbestedende overheid de ondernemer een termijn van vijf werkdagen om het bewijs te geven van zijn regularisatie. Van deze regularisatie kan slechts éénmalig gebruik gemaakt worden. Deze termijn gaat in de dag die volgt op de kennisgeving. Voor de berekening van deze termijn is verordening nr. 1182/71 van de Raad van 3 juni 1971 houdende vaststelling van de regels die van toepassing zijn op termijnen, data en aanvangs- en vervaltijden, niet van toepassing.
§ 2. De Koning bepaalt de in aanmerking te nemen fiscale dan wel sociale schulden, alsook de ter zake geldende nadere regels.
§ 3. Dit artikel is niet langer van toepassing indien de kandidaat of inschrijver zijn verplichtingen is nagekomen door de verschuldigde belastingen of socialezekerheidsbijdragen, met inbegrip van lopende rente of boeten, indien toepasselijk, te betalen of een bindende regeling tot betaling daarvan aan te gaan, voor zover deze betaling of het sluiten van de bindende regeling heeft plaatsgevonden vóór het indienen van een aanvraag tot deelneming, of, in openbare procedures, de termijn voor het indienen van offertes.
Facultatieve uitsluitingsgronden
```

### public-procurement-act-2016 p-e2bad6f675c139df59307d7e (context by lk-93a0c282-ef62-45c2-8205-ab7f57e73365)

```text
Art. 69.Tenzij in het geval waarbij de kandidaat of inschrijver, overeenkomstig artikel 70, aantoont toereikende maatregelen te hebben genomen om zijn betrouwbaarheid aan te tonen, kan de aanbestedende overheid, in elk stadium van de plaatsingsprocedure, een kandidaat of inschrijver van deelname aan deze procedure uitsluiten, in de volgende gevallen :
1° indien de aanbestedende overheid met elk passend middel aantoont dat de kandidaat of inschrijver de in artikel 7 genoemde toepasselijke verplichtingen op het vlak van het milieu-, sociaal en arbeidsrecht, heeft geschonden;
2° wanneer de kandidaat of inschrijver in staat van faillissement of van vereffening verkeert, zijn werkzaamheden heeft gestaakt, een gerechtelijke reorganisatie ondergaat, of aangifte heeft gedaan van zijn faillissement, voor hem een procedure van vereffening of gerechtelijke reorganisatie aanhangig is, of hij in een vergelijkbare toestand verkeert ingevolge een soortgelijke procedure die bestaat in andere nationale reglementeringen;
3° wanneer de aanbestedende overheid kan aantonen, met elk passend middel, dat de kandidaat of inschrijver in de uitoefening van zijn beroep een ernstige fout heeft begaan, waardoor zijn integriteit in twijfel kan worden getrokken;
4° wanneer de aanbestedende overheid over voldoende plausibele aanwijzingen beschikt om te besluiten dat de kandidaat of inschrijver handelingen zou hebben gesteld, overeenkomsten zou hebben gesloten of afspraken zou hebben gemaakt, die gericht zijn op vervalsing van de mededinging in de zin van artikel 5, lid 2;
5° wanneer een belangenconflict in de zin van artikel 6 niet effectief kan worden verholpen met andere minder ingrijpende maatregelen;
6° wanneer zich wegens de eerdere betrokkenheid van de kandidaat of inschrijver bij de voorbereiding van de plaatsingsprocedure een vervalsing van de mededinging als bedoeld in artikel 52 heeft voorgedaan die niet met minder ingrijpende maatregelen kan worden verholpen;
7° wanneer de kandidaat of inschrijver blijk heeft gegeven van aanzienlijke of voortdurende tekortkomingen bij de uitvoering van een wezenlijk voorschrift tijdens een eerdere overheidsopdracht, een eerdere opdracht met een aanbesteder of een eerdere concessieovereenkomst en dit geleid heeft tot het nemen van ambtshalve maatregelen, schadevergoedingen of andere vergelijkbare sancties;
8° wanneer de kandidaat of inschrijver zich in ernstige mate schuldig heeft gemaakt aan valse verklaringen bij het verstrekken van de informatie die nodig is voor de controle op het ontbreken van uitsluitingsgronden of de naleving van de selectiecriteria, of hij informatie heeft achtergehouden, of niet in staat was de ondersteunende documenten die vereist zijn krachtens artikel 73 of artikel 74 over te leggen; of
9° wanneer de kandidaat of inschrijver heeft getracht om het besluitvormingsproces van de aanbestedende overheid onrechtmatig te beïnvloeden, om vertrouwelijke informatie te verkrijgen die hem onrechtmatige voordelen in de plaatsingsprocedure kan bezorgen, of om verwijtbaar misleidende informatie te verstrekken die een belangrijke invloed kan hebben op beslissingen inzake uitsluiting, selectie en gunning.
De in het eerste lid bedoelde uitsluitingen van deelname aan overheidsopdrachten gelden slechts voor een periode van drie jaar vanaf de datum van de betrokken gebeurtenis of, wanneer het een voortdurende inbreuk betreft, vanaf de beëindiging van de inbreuk.
[1 Indien de gedraging die valt onder de in het eerste lid, 1°, 3°, 4°, 8° of 9°, bedoelde uitsluitingsgrond echter bestraft werd door middel van een besluit van een bevoegde administratieve of gerechtelijke autoriteit houdende vaststelling van een inbreuk op een rechtsregel, in het kader van een door het Unierecht of het nationale recht geregelde procedure wordt, de termijn van drie jaar bedoeld in het tweede lid berekend vanaf de datum van dit besluit. De aanbestedende overheid kan echter een beslissing tot uitsluiting nemen voorafgaand aan de beslissing van de bevoegde autoriteit, voor zover alle voorwaarden daartoe vervuld zijn, met inbegrip van de voorwaarde omtrent de berekening van de in het tweede lid bedoelde termijn van drie jaar.]1
Behoudens andersluidende bepaling in de opdrachtdocumenten, is de aanbestedende overheid niet gehouden tot nazicht van de facultatieve uitsluitingsgronden in hoofde van de personen die lid zijn van het bestuurs-, leidinggevend of toezichthoudend orgaan van de kandidaat of inschrijver of daarin vertegenwoordigings-, beslissings- of controlebevoegdheid hebben.
----------
(1)<W 2022-05-18/03, art. 6, 003; Inwerkingtreding : 31-05-2022>
Corrigerende maatregelen
```

### public-procurement-act-2016 p-05ef94cff7628ce3e4929b6c (cited by lk-93a0c282-ef62-45c2-8205-ab7f57e73365)

```text
Art. 70.[1 § 1.]1 Elke kandidaat of inschrijver die in een van de in de artikelen 67 of 69 bedoelde situaties verkeert, mag bewijzen dat de maatregelen die hij heeft genomen voldoende zijn om zijn betrouwbaarheid aan te tonen ondanks de toepasselijke uitsluitingsgrond. Als de aanbestedende overheid dat bewijs toereikend acht, wordt de betrokken kandidaat of inschrijver niet uitgesloten van de plaatsingsprocedure.
Hiertoe bewijst de kandidaat of inschrijver [1 ...]1 dat hij eventuele schade als gevolg van strafrechtelijke inbreuken of fouten heeft betaald of heeft toegezegd te zullen vergoeden, dat hij de feiten en omstandigheden heeft opgehelderd door actief mee te werken met de onderzoekende autoriteiten en dat hij concrete technische, organisatorische en personeelsmaatregelen heeft genomen die geschikt zijn om verdere strafrechtelijke inbreuken of fouten te voorkomen.
De door de kandidaat of inschrijver genomen maatregelen worden beoordeeld met inachtneming van de ernst en de bijzondere omstandigheden van de strafrechtelijke inbreuken of de fout. Het betreft in alle gevallen een door de aanbestedende overheid te nemen beslissing die zowel op materieel als formeel vlak moet gemotiveerd worden. Wanneer de maatregelen onvoldoende worden geacht, worden aan de ondernemer de redenen daarvoor medegedeeld.
Een ondernemer die bij rechterlijke beslissing met kracht van gewijsde is uitgesloten van deelneming aan plaatsingsprocedures of procedures voor de gunning van concessies mag gedurende de duur van de uitsluiting als gevolg van die beslissing geen gebruik kunnen maken van de in dit artikel geboden mogelijkheid in de lidstaten waar het vonnis van kracht is.
[1 § 2. Voor de in artikel 67 bedoelde uitsluitingsgronden, geeft de kandidaat of inschrijver, bij aanvang van de procedure, op eigen initiatief aan of hij de in de eerste paragraaf bedoelde corrigerende maatregelen heeft genomen.
De aanbestedende overheid geeft in de opdrachtdocumenten aan dat de onderhavige paragraaf van toepassing is.
§ 3. Wanneer de aanbestedende overheid overweegt om een in artikel 69 bedoelde uitsluitingsgrond in te roepen, geeft hij aan de kandidaat of inschrijver de mogelijkheid om de in de eerste paragraaf bedoelde corrigerende maatregelen aan te dragen in de loop van de plaatsingsprocedure. Dit is eveneens het geval indien de betreffende kandidaat of inschrijver geen verwijzing heeft opgenomen naar corrigerende maatregelen in zijn in artikel 73 bedoelde Uniform Europees Aanbestedingsdocument.
De aanbestedende overheid kan in de opdrachtdocumenten afwijken van het eerste lid en aldus vereisen dat de corrigerende maatregelen op eigen initiatief van de kandidaat of inschrijver worden gemeld bij aanvang van de plaatsingsprocedure. In dit geval vermeldt de aanbestedende overheid in de opdrachtdocumenten voor welke van de in artikel 69 bedoelde uitsluitingsgronden deze afwijking van toepassing is en kan hij de draagwijdte van de afwijking nader bepalen. Indien de kandidaat of inschrijver in het licht van de in artikel 69 en de in de opdrachtdocumenten verschafte inlichtingen echter niet kan vaststellen of de uitsluitingsgrond die de aanbestedende overheid overweegt in te roepen van toepassing kan zijn, is het eerste lid van toepassing.]1
----------
(1)<W 2022-05-18/03, art. 7, 003; Inwerkingtreding : 31-05-2022>
Selectiecriteria
```

### public-procurement-act-2016 p-fda56fc67e1bde69dc46bd2f (context by lk-93a0c282-ef62-45c2-8205-ab7f57e73365)

```text
Art. 71. Het selectiecriterium of de selectiecriteria kunnen betrekking hebben op :
1° geschiktheid om de beroepsactiviteit uit te oefenen; en/of
2° de economische en financiële draagkracht; en/of
3° de technische en beroepsbekwaamheid.
De aanbestedende overheid mag alleen deze criteria als voorwaarde voor deelname opleggen aan de kandidaten en inschrijvers. Zij beperken deze voorwaarden tot die welke kunnen garanderen dat een kandidaat of inschrijver over de juridische en financiële middelen en de technische bekwaamheden en beroepsbekwaamheden beschikt om de te gunnen opdracht uit te voeren. Alle voorwaarden houden verband met en staan in verhouding tot het voorwerp van de opdracht.
De Koning geeft nadere invulling aan de modaliteiten voor het vaststellen van deze voorwaarden.
Rechtsopvolging van een natuurlijke persoon door een rechtspersoon in de loop van de procedure
```

### public-procurement-award-royal-decree-2017-04-18 p-9ebc52a36c1a8b08d9ddf42f (context by lk-93a0c282-ef62-45c2-8205-ab7f57e73365)

```text
Art. 130. De aanbestedende overheid die gebruikt maakt van de overgangsmaatregelen vervat in de artikelen 128 of 129 maakt hier melding van in de opdrachtdocumenten. Zij geeft aan welke vereisten gelden, desgevallend, op het vlak van de ondertekening van het UEA, de aanvraag tot deelneming of de offertes.
Inwerkingtredingsbepalingen
```

### public-procurement-award-royal-decree-2017-04-18 p-75ea3212956a9ed9aa0a7e9b (cited by lk-93a0c282-ef62-45c2-8205-ab7f57e73365)

```text
Art. 131. Voor de overheidsopdrachten die onder het toepassingsveld van titel 2 van de wet vallen, treden de artikelen van de wet die nog niet in werking zijn getreden, met uitzondering van de in artikel 132 van dit besluit vermelde bepalingen, in werking op 30 juni 2017, voor de opdrachten die vanaf die datum worden bekendgemaakt of hadden moeten worden bekendgemaakt, alsook voor de opdrachten waarvoor, bij ontstentenis van een verplichting tot voorafgaande bekendmaking, vanaf die datum wordt uitgenodigd tot het indienen van een offerte.
```

### public-procurement-award-royal-decree-2017-04-18 p-7e3b8c2acc112715b69d320d (context by lk-93a0c282-ef62-45c2-8205-ab7f57e73365)

```text
Art. 3. Tenzij indien anders wordt vermeld in onderhavig besluit is elk bedrag vermeld in dit besluit een bedrag zonder belasting over de toegevoegde waarde.
Afdeling 4. - Toepassingsgebied
```

### public-procurement-award-royal-decree-2017-04-18 p-75eaaf94e46e3ca9e5eb684e (cited by lk-93a0c282-ef62-45c2-8205-ab7f57e73365)

```text
Art. 4. § 1. Dit besluit is uitsluitend toepasselijk op de overheidsopdrachten die onder het toepassingsgebied van titel 2 van de wet vallen.
§ 2. De volgende artikelen zijn van toepassing op de overheidsopdrachten voor sociale en andere specifieke diensten opgesomd in bijlage III van de wet :
1° alleen de artikelen 6 tot 10, 11, 18, 24, 25, 38 tot 50, 54, 57, 59 tot 74, 128 en 129 wanneer de aanbestedende overheid beslist de vereenvoudigde onderhandelingsprocedure met voorafgaande bekendmaking te gebruiken overeenkomstig artikel 89, § 1, eerste lid, 1°, van de wet;
2° alleen de artikelen 6 tot 8, 10, 11, 18, § 2, 25, 38 tot 50, 54, 57, 59 tot 64, 73, 74, 128 en 129 wanneer de aanbestedende overheid beslist de onderhandelingsprocedure zonder voorafgaande bekendmaking te gebruiken overeenkomstig artikel 89, § 1, eerste lid, 2°, van de wet;
3° alleen de artikelen 6 tot 10, 11, 18, 24, 25, 38 tot 50, 54, 57, 59 tot 64, 73, 74, 128 en 129 wanneer de aanbestedende overheid beslist de procedure sui generis met voorafgaande bekendmaking te gebruiken overeenkomstig artikel 89, § 1, eerste lid, 4°, van de wet;
4° alle artikelen die van toepassing zijn op de gekozen plaatsingsprocedure of aankooptechniek wanneer de aanbestedende overheid beslist artikel 89, § 1, eerste lid, 3°, van de wet toe te passen.
De aanbestedende overheid kan andere bepalingen van dit besluit toepasselijk maken op de overheidsopdrachten inzake sociale en andere specifieke diensten. Daartoe vermeldt zij de bedoelde andere bepalingen in de opdrachtdocumenten.
§ 3. Overeenkomstig artikel 92 van de wet zijn alleen de artikelen 6, 7 en 124 van dit besluit van toepassing op de in hoofdstuk 7 van titel 2 van de wet bedoelde overheidsopdrachten van beperkte waarde.
§ 4. Alleen artikel 125, en de artikelen die door deze bepaling van toepassing worden verklaard, zijn van toepassing op de in artikel 28, § 1, 4°, a) en b), van de wet bedoelde opdrachten tot aanstelling van een advocaat in het kader van een vertegenwoordiging in rechte of ter voorbereiding van een procedure in rechte.
```

### public-procurement-award-royal-decree-2017-04-18 p-bd3872d580ca33f148430de1 (context by lk-93a0c282-ef62-45c2-8205-ab7f57e73365)

```text
Art. 5. Een niet-limitatieve lijst van publiekrechtelijke instellingen in de zin van artikel 2, 1°, c, van de wet is opgenomen in bijlage 1 van dit besluit.
HOOFDSTUK 2. - Raming van het bedrag van de opdracht
```

### public-procurement-act-2016 p-83af246847663cbd56876e01 (context by lk-93a0c282-ef62-45c2-8205-ab7f57e73365)

```text
Art. 91. De Federale Staat, de gemeenschappen en de gewesten, alsook de door hen bepaalde aanbestedende overheden, kunnen de deelname aan hun respectieve plaatsingsprocedures voor overheidsopdrachten voor diensten die uitsluitend betrekking hebben op diensten op het gebied van gezondheid, sociale en culturele diensten als bedoeld in artikel 88 en die vallen onder de CPV-codes 75121000-0, 75122000-7, 75123000-4, 79622000-0, 79624000-4, 79625000-1, 80110000-8, 80300000-7, 80420000-4, 80430000-7, 80511000-9, 80520000-5, 80590000-6, van 85000000-9 tot en met 85323000-9, 92500000-6, 92600000-7, 98133000-4, 98133110-8, aan bepaalde organisaties voorbehouden.
Een organisatie als bedoeld in het eerste lid moet aan alle hierna volgende voorwaarden voldoen :
1° haar doel is het vervullen van een opdracht van algemeen belang die verband houdt met de in het eerste lid bedoelde diensten;
2° winsten worden opnieuw geïnvesteerd met het oogmerk het doel van de organisatie te behartigen. Wanneer winsten worden uitgekeerd of herverdeeld, dan moet dit op grond van participatieve overwegingen geschieden;
3° de beheers- of eigendomsstructuren van de organisatie die de opdracht uitvoert, zijn gebaseerd op werknemersaandeelhouderschap of beginselen van participatie, of vergen de actieve participatie van werknemers, gebruikers of belanghebbenden, en
4° door de betrokken aanbestedende overheid is uit hoofde van dit artikel in de laatste drie jaar aan de organisatie geen opdracht voor de diensten in kwestie gegund.
De opdracht heeft een maximale looptijd van drie jaar.
In de aankondiging van een opdracht of de vooraankondiging wordt naar dit artikel verwezen.
HOOFDSTUK 7. - Overheidsopdrachten van beperkte waarde
Bepalingen die van toepassing zijn op overheidsopdrachten van beperkte waarde - Aanvaarde factuur
```

### public-procurement-act-2016 p-a87745043ee071a5a07da9ba (cited by lk-93a0c282-ef62-45c2-8205-ab7f57e73365)

```text
Art. 92. De overheidsopdrachten waarvan de geraamde waarde lager is dan 30.000 euro zijn uitsluitend onderworpen aan :
1° de bepalingen van titel 1, met uitzondering van de artikelen 12 [2 tot 12/8]2 en 14;
2° de bepalingen inzake het personeel en materieel toepassingsgebied bedoeld in hoofdstuk 1 van titel 2;
[1 3° artikel 165, § 2.]1
Deze opdrachten kunnen tot stand komen via een aanvaarde factuur.
----------
(1)<W 2023-02-08/01, art. 6, 004; Inwerkingtreding : 01-01-2025>
(2)<W 2023-12-22/14, art. 7, 005; Inwerkingtreding : 01-01-2024>
TITEL 3. - Overheidsopdrachten in de speciale sectoren
HOOFDSTUK I. - Toepassingsgebied
Afdeling 1. - Toepassingsgebied ratione personae
Toepassingsgebied - Algemeen
```

### public-procurement-act-2016 p-199e7ee7728e013c1e9386d0 (context by lk-93a0c282-ef62-45c2-8205-ab7f57e73365)

```text
Art. 93. De aanbestedende entiteiten bedoeld in artikel 2, 4°, zijn onderworpen aan de toepassing van deze titel, indien ze één van de in de artikelen 96 tot 102 bedoelde activiteiten uitoefenen.
Een niet-limitatieve lijst van de overheidsbedrijven wordt opgesteld door de Koning.
Toepassingsgebied in functie van de geraamde waarde van de opdracht
```

### flemish-lez-annex-gazette-2017-05-09 p-006083f8a78e4714875260cd (context by lk-9f8a076b-3603-4a90-a431-c50606d984b6)

```text
Art. 54. § 1er. Un candidat ne peut introduire qu’une seule demande Art. 54. § 1. Een kandidaat mag slechts één aanvraag tot deelneming
de participation par marché. per opdracht indienen.
```

### flemish-lez-annex-gazette-2017-05-09 p-663fa25a79c3be07eb186914 (cited by lk-9f8a076b-3603-4a90-a431-c50606d984b6)

```text
§ 2. Un soumissionnaire ne peut remettre qu’une offre par marché ou, § 2. Een inschrijver kan slechts één offerte per opdracht indienen of,
en cas de dialogue compétitif, par solution acceptée. La remise de l’offre in geval van concurrentiegerichte dialoog, per aanvaarde oplossing. De
initiale ne fait cependant pas obstacle, pour autant que la procédure de indiening van de initiële offerte belet echter niet dat, voor zover
passation concernée le permette, à la tenue de négociations, à toegelaten in de betreffende plaatsingsprocedure, onderhandelingen
l’introduction d’offres ultérieures ou à l’introduction de l’offre défini- worden gevoerd en daaropvolgende offertes worden ingediend, noch
tive. dat de definitieve offerte wordt ingediend.
L’alinéa 1er ne porte pas préjudice à la possibilité ou à l’obligation Het eerste lid doet geen afbreuk aan de mogelijkheid of verplichting
d’introduire une ou plusieurs variantes ou une offre comportant un ou om één of meerdere varianten in te dienen of een offerte voor één of
plusieurs lots pour un même marché, pour autant que ceci soit permis meerdere percelen in het kader van eenzelfde opdracht, voor zover dit
en vertu respectivement de l’article 56 ou de l’article 58 de la loi. toegelaten wordt krachtens respectievelijk artikel 56 dan wel artikel 58
van de wet.
Pour l’application de ce paragraphe, chaque participant à un Voor de toepassing van de onderhavige paragraaf wordt elke
groupement d’opérateurs économiques sans personnalité juridique est deelnemer aan een combinatie van ondernemers zonder rechtspersoon-
considéré comme un soumissionnaire. lijkheid beschouwd als een inschrijver.
```

### flemish-lez-annex-gazette-2017-05-09 p-490291cab6225a7ecf599501 (cited by lk-9f8a076b-3603-4a90-a431-c50606d984b6)

```text
§ 3. Sauf disposition contraire dans les documents du marché, la § 3. Behoudens andersluidende beding in de opdrachtdocumenten is
présente disposition n’est pas d’application en cas de procédure de onderhavige bepaling niet van toepassing in de onderhandelings-
négociée sans publication préalable. procedure zonder voorafgaande bekendmaking.
```

### flemish-lez-annex-gazette-2017-05-09 p-1c34ee71d0d5887b5057dabb (context by lk-9f8a076b-3603-4a90-a431-c50606d984b6)

```text
Art. 55. En procédure restreinte, en procédure concurrentielle avec Art. 55. In een niet-openbare procedure, in een mededingingsproce-
négociation, en dialogue compétitif et en partenariat d’innovation, dure met onderhandeling, in een concurrentiegerichte dialoog en in een
seuls les candidats sélectionnés peuvent remettre offre. innovatiepartnerschap mogen enkel de geselecteerde kandidaten een
offerte indienen.
Toutefois, les documents du marché peuvent autoriser que l’offre soit Nochtans kunnen de opdrachtdocumenten toestaan dat de offerte
introduite par un groupement d’opérateurs économiques formé entre wordt ingediend door een combinatie van ondernemers bestaande uit
un candidat sélectionné et une ou plusieurs personnes non sélection- een geselecteerde en één of meer niet-geselecteerde personen.
nées.
Les documents du marché peuvent en outre limiter ou interdire la Anderzijds kunnen de opdrachtdocumenten het gezamenlijk indie-
remise d’une offre commune par plusieurs candidats sélectionnés afin nen van één enkele offerte door meerdere geselecteerde kandidaten
de garantir un niveau suffisant de concurrence. beperken of verbieden, teneinde een voldoende mededinging te
waarborgen.
```

### flemish-lez-annex-gazette-2017-05-09 p-0850912b460762ad60d89ead (context by lk-a75aba77-319d-4fbe-bd6f-14595d6b7cde)

```text
Art. 68. Cette disposition traite des capacités techniques et profes- Art. 68. Deze bepaling handelt over de technische en beroepsbe-
sionnelles et transpose l’article 58.4 de la directive 2014/24/UE, ainsi kwaamheid en geeft omzetting aan artikel 58.4 van de richtlijn
que la partie II de l’annexe XII de la directive précitée. L’objectif général 2014/24/EU, alsook aan deel II van bijlage XII bij deze richtlijn. Het
de la sélection qualitative reste inchangé sur le plan des capacités algemeen opzet van de kwalitatieve selectie op het vlak van de
techniques et professionnelles. Il est néanmoins précisé dans le technische en beroepsbekwaamheid blijft ongewijzigd. Wel is in het
paragraphe 1er, alinéa 1er, que l’imposition de ces exigences sert à eerste lid van de eerste paragraaf verduidelijkt dat het opleggen van
garantir que les opérateurs économiques disposent du personnel, des eisen in dit verband erop gericht is te garanderen dat ondernemers over
moyens techniques et de l’expérience suffisants afin de pouvoir de noodzakelijke personele en technische middelen en ervaring
exécuter le marché selon un niveau de qualité approprié. A noter que la beschikken om de opdracht volgens een passend kwaliteitsniveau uit te
terminologie utilisée dans la version néerlandaise de la directive voeren. De in de Nederlandse versie van de richtlijn in dit verband
(« kwaliteitsnorm ») a été adaptée en fonction de la terminologie gebruikte terminologie (“kwalititeitsnorm”) werd aangepast aan de in
utilisée dans la version française (« niveau de qualité approprié »). de Franse versie gebruikte bewoordingen (“niveau de qualité approp-
L’objectif du présent projet n’est en effet pas de se référer aux rié”). De bedoeling van dit ontwerp is inderdaad geenszins te verwijzen
« normes » telles qu’elles sont définies à l’article 2, 45°, de la loi (à savoir naar “normen” zoals die gedefinieerd zijn in artikel 2, 45°, van de wet
les normes des organismes de normalisation reconnus). (namelijk normen van erkende normalisatie-instellingen).
55372 MONITEUR BELGE — 09.05.2017 — BELGISCH STAATSBLAD
Le paragraphe 2 reprend sans le modifier l’article 68 de l’arrêté royal De tweede paragraaf herneemt het laatste lid artikel 68 van het
du 15 juillet 2011. koninklijk besluit van 15 juli 2011, zonder wijziging.
Le paragraphe 3 ne nécessite pas de commentaire. De derde paragraaf behoeft geen toelichting.
Contrairement à ce qui est prévu dans la directive, les moyens de Anders dan in de richtlijn worden de in aanmerking genomen
```

### flemish-lez-annex-gazette-2017-05-09 p-8d33c716e7a6b571ae506250 (cited by lk-a75aba77-319d-4fbe-bd6f-14595d6b7cde)

```text
preuve pris en considération ne sont pas énumérés dans une annexe bewijsmiddelen niet in bijlage opgesomd maar in de vierde paragraaf
mais sont répertoriés au paragraphe 4. A noter que les dispositions des beschreven. Er dient aangestipt dat de bepalingen opgenomen in de
articles 69, 71 et 72 de l’arrêté royal du 15 juillet 2011 sont pour la artikelen 69, 71 en 72 van het koninklijk besluit van 15 juli 2011,
plupart identiques à celles qui sont reprises dans le présent projet. Les grotendeels identiek zijn met deze vervat in dit ontwerp. Niettemin
modifications suivantes sont toutefois à signaler : vallen onderstaande wijzigingen te signaleren :
- une nouvelle possibilité de preuve a été ajoutée, à savoir l’indication - er wordt een nieuwe bewijsmogelijkheid toegevoegd, namelijk de
« des systèmes de gestion et de suivi de la chaîne d’approvisionnement vermelding van “de systemen voor het beheer van de toeleveringsketen
que l’opérateur économique pourra mettre en œuvre lors de l’exécution en de traceersystemen die de ondernemer kan toepassen in het kader
du marché »; van de uitvoering van de opdracht”;
une flexibilité supplémentaire a été créée sur le plan des références. - bijkomende flexibiliteit werd gecreëerd op het vlak van de
Une liste des travaux/fournitures/services exécutés au cours des referenties. Nog steeds zal een lijst kunnen worden opgevraagd van de
années précédentes peut être demandée. En ce qui concerne les travaux, werken/leveringen/diensten die gedurende de afgelopen jaren werden
la liste porte au maximum sur les cinq dernières années. En ce qui verricht. Wat de werken betreft slaat deze lijst maximum op de vijf
concerne les principaux services ou fournitures, elle concerne au afgelopen jaren. Wat de voornaamste leveringen of diensten betreft,
maximum les trois dernières années. Un assouplissement a toutefois été slaat deze maximum op de drie laatste jaren. Er werd echter versoepe-
ajouté au niveau du délai. En effet, afin de garantir un niveau de ling voorzien wat de termijn betreft. Aanbestedende overheden kunnen
concurrence suffisant, les pouvoirs adjudicateurs peuvent également inderdaad aangeven dat de bewijselementen van de relevante
prendre en considération les éléments de preuve relatifs à des werken/leveringen/diensten die al naargelang het geval al langer dan
travaux/fournitures/services pertinents exécutés il y a plus de cinq ans vijf jaar of drie jaar geleden zijn verricht toch in aanmerking wordt
ou exécutés il y a plus de trois ans, selon le cas. Contrairement à ce qui genomen, indien dit noodzakelijk is om een toereikend mededingings-
```

### flemish-lez-annex-gazette-2017-05-09 p-885753b2a1bbf384cc00d011 (context by lk-a75aba77-319d-4fbe-bd6f-14595d6b7cde)

```text
est prévu aux articles 71, 3° et 72, 7°, de l’arrêté royal du 15 juillet 2011, niveau te waarborgen. In tegenstelling tot wat voorzien is in de
il n’y a plus d’exigence réglementaire précise en matière d’attestation artikelen 71, 3°, en 72, 7°, van het koninklijk besluit van 15 juli 2011,
d’exécution en ce qui concerne les marchés de fournitures et de wordt er geen reglementaire eis meer opgelegd wat betreft het
services; uitvoeringsattest voor de opdrachten voor leveringen en diensten;
- bon nombre de moyens de preuve ont été généralisés. C’est le cas - een aantal bewijsmiddelen werden veralgemeend. Dit is het geval
pour les mesures de gestion environnementale que l’opérateur écono- voor de maatregelen inzake milieubeheer die de ondernemer kan
mique peut appliquer lors de l’exécution du marché (l’arrêté royal du toepassen in het kader van de uitvoering van de opdracht (in het
15 juillet 2011 ne prévoit cette possibilité que pour les travaux et les koninklijk besluit van 15 juli 2011 wordt deze mogelijkheid alleen
services, à l’exception des fournitures). Ceci est également le cas pour opgelijst bij de werken en diensten, maar niet bij de leveringen). Dit is
l’indication de la part du marché que l’opérateur économique a eveneens het geval voor de aanduiding van het gedeelte van de
l’intention de sous-traiter (indication limitée aux services dans l’arrêté opdracht dat de ondernemer in onderaanneming wil geven (in het
du 15 juillet 2011). koninklijk besluit plaatsing van 15 juli 2011 wordt dit beperkt opgelijst
bij de diensten).
De plus, il doit aussi être fait référence à une modification importante Er moet ook verwezen worden naar een belangrijke wijziging op het
en matière de titres d’études et professionnels de l’entrepreneur ou du vlak van de onderwijs- en beroepskwalificaties van de aannemer of
prestataire de services, ou des cadres de l’entreprise. Il est en effet dienstverlener of van het leidinggevend personeel van de onderne-
important de souligner qu’il ne peut être recouru à ce moyen de preuve ming. Het is immers belangrijk te onderstrepen dat er geen gebruik
dans le cas où un tel critère est déjà utilisé comme critère d’attribution. gemaakt kan worden van dit bewijsmiddel in het geval waarin dit
Il est en outre rappelé que la possibilité d’utiliser comme critère criterium reeds als gunningscriterium werd aangewend. Er wordt aan
d’attribution l’organisation, la qualification et l’expérience du personnel herinnerd dat in artikel 81, § 2, 3°, b), van de wet voortaan de
```

### public-procurement-award-royal-decree-2017-04-18 p-92d13c4c80ce6eb8e79bd5c4 (context by lk-a75aba77-319d-4fbe-bd6f-14595d6b7cde)

```text
Art. 67. § 1. Met betrekking tot de economische en financiële draagkracht, kan de aanbestedende overheid eisen stellen om ervoor te zorgen dat ondernemers over de nodige economische en financiële draagkracht beschikken om de opdracht uit te voeren.
In het algemeen kan de financiële en economische draagkracht van de ondernemer worden aangetoond door één of meer van de volgende referenties :
1° overlegging van jaarrekeningen of uittreksels uit de jaarrekeningen, indien de wetgeving van het land waar de ondernemer is gevestigd publicatie van jaarrekeningen voorschrijft;
2° een verklaring betreffende de totale omzet en, in voorkomend geval, de omzet van de bedrijfsactiviteit die het voorwerp van de opdracht is, over ten hoogste de laatste drie beschikbare boekjaren, afhankelijk van de oprichtingsdatum of van de datum waarop de ondernemer met zijn bedrijvigheid is begonnen, voor zover de betrokken omzetcijfers beschikbaar zijn;
3° het bewijs van een verzekering tegen beroepsrisico's of, in voorkomend geval, een bankverklaring.
Niettemin, wanneer de ondernemer om gegronde redenen niet in staat is de door de aanbestedende overheid gevraagde referenties over te leggen, kan hij zijn economische en financiële draagkracht aantonen met andere documenten die de aanbestedende overheid geschikt acht.
§ 2. Wat betreft de overlegging van de in paragraaf 1, tweede lid, 1°, bedoelde jaarrekeningen of uittreksels uit jaarrekeningen kan de aanbestedende overheid eisen dat de ondernemers informatie verstrekken over hun jaarrekeningen, met name over de verhouding tussen de activa en de passiva. De verhouding tussen de activa en de passiva kan in aanmerking genomen worden wanneer de aanbestedende overheid de methodes en de criteria hiervoor in de opdrachtdocumenten vermeldt. Deze methoden en criteria moeten transparant, objectief en niet-discriminerend zijn.
§ 3. Wat de in paragraaf 1, tweede lid, 2°, bedoelde verklaring van de totale omzet betreft, kan de aanbestedende overheid eisen dat de ondernemers een minimumjaaromzet realiseren, met name in het domein waarop de opdracht betrekking heeft.
De jaarlijkse minimumomzet die van de ondernemers kan worden geëist, bedraagt maximaal twee maal de geraamde waarde van de opdracht, behalve in naar behoren gemotiveerde gevallen, zoals deze in verband met de bijzondere risico's die voortvloeien uit de aard van de werken, diensten of producten. De aanbestedende overheid vermeldt de voornaamste redenen voor het opleggen van een dergelijke eis in de opdrachtdocumenten of in de te bewaren inlichtingen in de zin van artikel 164, § 1, van de wet.
Wanneer op een raamovereenkomst gebaseerde opdrachten na het opnieuw in mededinging stellen in hun geheel of gedeeltelijk worden gegund overeenkomstig artikel 43, § 5, 2° of 3°, van de wet, wordt de minimumjaaromzet berekend op basis van de verwachte maximumomvang van specifieke opdrachten die tegelijkertijd zullen worden uitgevoerd, of als deze niet bekend is, op basis van de geraamde waarde van de raamovereenkomst.
In het geval van dynamische aankoopsystemen, wordt de maximale vereiste inzake jaaromzet berekend op basis van de verwachte maximumomvang van specifieke opdrachten die volgens dat systeem worden gegund.
§ 4. Wat betreft het in paragraaf 1, tweede lid, 3°, bedoelde bewijs van een verzekering tegen beroepsrisico's betreft, kan de aanbestedende overheid een passend niveau van verzekering tegen beroepsrisico's eisen.
Wanneer beroep wordt gedaan op de in paragraaf 1, tweede lid, 3°, bedoelde bankverklaring, wordt het in bijlage 11 bedoeld model gebruikt.
§ 5. Wanneer een opdracht in percelen is onderverdeeld, geldt dit artikel voor elk afzonderlijk perceel. De aanbestedende overheid kan echter de eis van een verplichte minimumjaaromzet voor ondernemers wel vaststellen ten aanzien van groepen van percelen, ingeval de begunstigde inschrijver verschillende percelen gegund krijgt die tegelijkertijd moeten worden uitgevoerd.
```

### public-procurement-award-royal-decree-2017-04-18 p-aec265eeedadec7d6e0ca1bf (cited by lk-a75aba77-319d-4fbe-bd6f-14595d6b7cde)

```text
Art. 68. § 1. Met betrekking tot de technische bekwaamheid en beroepsbekwaamheid kan de aanbestedende overheid voorwaarden opleggen opdat ondernemers over de noodzakelijke personele en technische middelen en ervaring beschikken om de opdracht volgens een passend kwaliteitsniveau uit te voeren.
De aanbestedende overheid kan met name eisen dat de ondernemers een voldoende mate van ervaring hebben die kan worden aangetoond met geschikte referenties inzake in het verleden uitgevoerde opdrachten.
§ 2. In geval van een opdracht voor werken, een opdracht voor leveringen waarvoor plaatsings- of installatiewerkzaamheden nodig zijn of een opdracht voor diensten, kan de aanbestedende overheid :
1° de technische of beroepsbekwaamheid van de kandidaten of inschrijvers om de werken of de installatie uit te voeren of de diensten te verstrekken beoordelen aan de hand van met name hun knowhow, efficiëntie, ervaring en betrouwbaarheid;
2° de rechtspersonen verplichten om in hun aanvraag tot deelneming of in hun offerte de namen en de beroepskwalificaties te vermelden van de personen die belast zijn met de uitvoering van de opdracht.
§ 3. De technische en beroepsbekwaamheid van de ondernemer kan worden aangetoond op één of meer van de wijzen bedoeld in paragraaf 4, naargelang de aard, de hoeveelheid of het belang en het gebruik van de werken, leveringen of diensten.
§ 4. Bewijsmiddelen van de technische bekwaamheid van de ondernemer zijn :
1° de volgende lijsten :
a) een lijst van de werken die gedurende de afgelopen periode van maximaal vijf jaar werden verricht en vergezeld gaat van certificaten die bewijzen dat de belangrijkste werken naar behoren zijn uitgevoerd, zowel met betrekking tot de wijze van uitvoering als met betrekking tot het resultaat; indien noodzakelijk om een toereikend mededingingsniveau te waarborgen, kunnen de aanbestedende overheden aangeven dat bewijs van relevante werken die langer dan vijf jaar geleden zijn verricht toch in aanmerking wordt genomen;
b) een lijst van de voornaamste leveringen of diensten die gedurende de afgelopen periode van maximaal drie jaar werden verricht, met vermelding van het bedrag, de datum en van de publiek- of privaatrechtelijke instanties waarvoor zij bestemd waren. Indien noodzakelijk om een toereikend mededingingsniveau te waarborgen, kunnen de aanbestedende overheden aangeven dat bewijs van relevante leveringen of diensten die langer dan drie jaar geleden zijn geleverd of verleend toch in aanmerking wordt genomen;
2° de opgave van de al dan niet tot de onderneming van de ondernemer behorende technici of technische organen, in het bijzonder van die welke belast zijn met de kwaliteitscontrole en, in het geval van overheidsopdrachten voor werken, van die welke de aannemer ter beschikking zullen staan om de werken uit te voeren;
3° de beschrijving van de technische uitrusting van de ondernemer, van de maatregelen die hij treft om de kwaliteit te waarborgen en van de mogelijkheden van zijn onderneming ten aanzien van studie en onderzoek;
4° de vermelding van de systemen voor het beheer van de toeleveringsketen en de traceersystemen die de ondernemer kan toepassen in het kader van de uitvoering van de opdracht;
5° in het geval van complexe producten of diensten of wanneer deze bij wijze van uitzondering aan een bijzonder doel moeten beantwoorden, aan de hand van een controle door de aanbestedende overheid of, in diens naam, door een bevoegd officieel orgaan van het land waar de leverancier of de dienstverlener gevestigd is, onder voorbehoud van instemming door dit orgaan; deze controle heeft betrekking op de productiecapaciteit van de leverancier of op de technische capaciteit van de dienstverlener en, waar noodzakelijk, op diens mogelijkheden inzake studie en onderzoek en de maatregelen die hij treft om de kwaliteit te waarborgen;
6° de studie- en beroepskwalificaties van de dienstverlener of de aannemer of die van het leidinggevend personeel van de onderneming, mits zij niet als een gunningscriterium worden gehanteerd;
7° een vermelding van de maatregelen inzake milieubeheer die de ondernemer kan toepassen in het kader van de uitvoering van de opdracht;
8° een verklaring betreffende de gemiddelde jaarlijkse personeelsbezetting van de onderneming van de dienstverlener of de aannemer, en de omvang van het kaderpersoneel gedurende de laatste drie jaar;
9° een verklaring welke de werktuigen, het materieel en de technische uitrusting vermeldt waarover de dienstverlener of de aannemer voor het realiseren van de opdracht beschikt;
10° een omschrijving van het gedeelte van de opdracht dat de ondernemer eventueel in onderaanneming wil geven;
11° wat de te leveren producten betreft :
```

### public-procurement-award-royal-decree-2017-04-18 p-6f9d89cebf05e9cd6d1ed1c2 (context by lk-a75aba77-319d-4fbe-bd6f-14595d6b7cde)

```text
a) monsters, beschrijvingen of foto's, waarvan op verzoek van de aanbestedende overheid de echtheid moet kunnen worden aangetoond;
b) certificaten die door officieel erkende instituten of diensten voor kwaliteitscontrole zijn opgesteld, waarin de overeenstemming van goed geïdentificeerde producten wordt bevestigd door middel van referenties naar technische specificaties of normen.
```

