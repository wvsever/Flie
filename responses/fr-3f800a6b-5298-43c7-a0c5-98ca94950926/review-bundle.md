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
  "seconds": 10.0,
  "detail": "run by the remote factory executor at de9231dbdf0260bed10435ca1b1c6ae1a1c9d3c1"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.4,
  "detail": "run by the remote factory executor at de9231dbdf0260bed10435ca1b1c6ae1a1c9d3c1"
 }
]
```

## lk-285fa024-8cda-420a-af41-42a764199370

- inputSha256: `4e6153403316ed995e4984ab870f465bc30a432575232d7c143c1b22bc1eb1c5`
- dependencyDigests: `{}`
- passages: civil-code-book-7-act-2026/p-7b0d5fd79f5cf80f1d7f60d0 (context), civil-code-book-7-act-2026/p-5d007007a379f99b36dc1eac (cited), civil-code-book-7-act-2026/p-19362ad67a902b1805972439 (context), civil-code-book-7-act-2026/p-9b050d20d4c883a5b70e6267 (cited), civil-code-book-7-act-2026/p-a1b1b703e0b194d9db44abbe (cited), civil-code-book-7-act-2026/p-5b6ea5b8f1133c3afcd8e3f1 (context), civil-code-book-7-act-2026/p-01593d547a6ddaa2caf5a56e (context), civil-code-book-7-act-2026/p-da7fd04b0ab41bd3c847781a (cited), civil-code-book-7-act-2026/p-816dfffbce92f163f1326254 (context), civil-code-book-7-act-2026/p-7185c63506fb839b07bfd8b0 (context), civil-code-book-7-act-2026/p-cb6141fe96a7257d486fdc6a (context), civil-code-book-7-act-2026/p-1b35cec6ae35d9c988f066a9 (cited), civil-code-book-7-act-2026/p-8a747b8d9707845449cb1048 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-285fa024-8cda-420a-af41-42a764199370","kind":"deadline","title":"Civil Code Book 7, from 1 September 2027: a consumer must notify a conformity defect in consumer goods within two months of finding it, unless a longer period was agreed","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-book-7-act-2026","passageId":"p-5d007007a379f99b36dc1eac","quote":"Bij een conformiteitsgebrek van een consumptiegoed is de redelijke termijn bedoeld in artikel 7.2.33 twee maanden vanaf de dag waarop de consument het conformiteitsgebrek heeft vastgesteld, tenzij een langere kennisgevingstermijn is overeengekomen."},{"id":"e2","sourceId":"civil-code-book-7-act-2026","passageId":"p-5d007007a379f99b36dc1eac","quote":"Bij een conformiteitsgebrek in een contract tot levering van een digitaal product vindt artikel 7.2.33, § 1, geen toepassing."},{"id":"e3","sourceId":"civil-code-book-7-act-2026","passageId":"p-a1b1b703e0b194d9db44abbe","quote":"Deze wet treedt in werking op de eerste dag van de twaalfde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e4","sourceId":"civil-code-book-7-act-2026","passageId":"p-da7fd04b0ab41bd3c847781a","quote":"Publicatie: 23 september 2026"},{"id":"e5","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"De bepalingen van boek 7 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet."},{"id":"e6","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"Tenzij partijen anders zijn overeengekomen, zijn die bepalingen niet van toepassing en blijven de vorige regels van toepassing:\n1° op de toekomstige gevolgen van rechtshandelingen en rechtsfeiten die hebben plaatsgevonden voor de inwerkingtreding van deze wet;\n2° in afwijking van het eerste lid, op rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet die betrekking hebben op een verbintenis ontstaan uit een rechtshandeling die of een rechtsfeit dat heeft plaatsgevonden voor de inwerkingtreding van deze wet."},{"id":"e7","sourceId":"civil-code-book-7-act-2026","passageId":"p-1b35cec6ae35d9c988f066a9","quote":"De koper geeft de verkoper kennis van het conformiteitsgebrek binnen een redelijke termijn nadat hij het heeft ontdekt of behoorde te ontdekken."},{"id":"e8","sourceId":"civil-code-book-7-act-2026","passageId":"p-1b35cec6ae35d9c988f066a9","quote":"Als de koper binnen deze termijn geen kennisgeving doet, vervalt zijn recht om zich op het conformiteitsgebrek te beroepen."},{"id":"e9","sourceId":"civil-code-book-7-act-2026","passageId":"p-1b35cec6ae35d9c988f066a9","quote":"De verkoper kan zich niet beroepen op het verval van recht bedoeld in het tweede lid, indien hij het conformiteitsgebrek kende en hij dat conformiteitsgebrek niet aan de koper heeft bekendgemaakt."},{"id":"e10","sourceId":"civil-code-book-7-act-2026","passageId":"p-5d007007a379f99b36dc1eac","quote":"Artikel 7.2.33, § 1, is van overeenkomstige toepassing op deze afdeling."}],"actor":{"text":"Consumer invoking a conformity defect in consumer goods.","evidenceIds":["e1"]},"action":{"text":"The reasonable notification period referred to in article 7.2.33 is two months from the consumer's detection of the defect, unless a longer period was agreed.","evidenceIds":["e1"]},"conditions":[{"text":"The period specifies the 'reasonable period' of art. 7.2.33 § 1, which applies by analogy to consumer sales: a buyer who does not notify within it loses the right to rely on the defect.","evidenceIds":["e7","e8","e10"]}],"exceptions":[{"text":"A longer notification period may be agreed.","evidenceIds":["e1"]},{"text":"Art. 7.2.33 § 1 does not apply to a conformity defect in a contract for the supply of a digital product.","evidenceIds":["e2"]},{"text":"The seller cannot rely on the loss of the right if he knew of the defect and did not disclose it to the buyer.","evidenceIds":["e9"]}],"timing":[{"text":"Applies from 1 September 2027: the Act enters into force on the first day of the twelfth month after the month of its publication (art. 50), and it was published on 23 September 2026. Book 7 then applies to legal acts and facts that take place after that date (art. 49, first paragraph).","evidenceIds":["e3","e4","e5"]},{"text":"Unless the parties agreed otherwise, the previous rules keep applying to the future effects of legal acts and facts from before that date, and to later legal acts and facts that relate to an obligation arising from an earlier legal act or fact, such as an earlier contract (art. 49, second paragraph).","evidenceIds":["e6"]}],"quantities":[{"text":"Two months from actual detection, unless longer period agreed.","evidenceIds":["e1"]}],"limitations":["Research package rq-2bba7b9fe2b20564c70769c45489c001. Act of 22 July 2026, NUMAC 2026005775. The commencement and the transitional rule are also recorded in lk-da6beb95-651e-4239-aba9-508160a27430 (art. 50) and lk-497125e0-792d-49f8-a72c-2a30b604658e (art. 49). Later amendments and the authentic Gazette text were not checked.","Read article 7.2.33 and the specific consumer regime together, including exceptions to forfeiture.","No executable rule; empty collections do not imply absence.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from civil-code-book-7-act-2026 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the date of application, the transitional rule and the general notification rule of art. 7.2.33 § 1 are now stated."]}
```

## lk-28ae2a09-0bc4-4a68-a529-b91cfe68cf72

- inputSha256: `25bf74509e34335bacbbf21841bf83a5968d6d58f893428a6bab641df50099bb`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-c9132d78cf8069fe6fb3f442 (context), fire-safety-royal-decree-1994/p-8ae280be87ceb59a7c68ba7c (cited), fire-safety-royal-decree-1994/p-097bcd5d7ec882c4a7d2202b (cited), fire-safety-royal-decree-1994/p-b9dca0cac0892553208bed84 (context), fire-safety-royal-decree-1994/p-3263ada213a4e01118f846d1 (cited), fire-safety-royal-decree-1994/p-2b875e301a928e0600cc0a97 (context), fire-safety-royal-decree-1994/p-3ef6aee48e5bf3bcc7717fc2 (cited), fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (context), fire-safety-royal-decree-1994/p-91b384087c9ead6fedf813f5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-28ae2a09-0bc4-4a68-a529-b91cfe68cf72","kind":"obligation","title":"Pellet silo: airtight silo, or fuel storage room airtight from the rest of the building and ventilated to the outside","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-8ae280be87ceb59a7c68ba7c","quote":"Door het ontgassen van pellets en storingen in het verbrandingstoestel kunnen giftige gassen, zoals koolstofmonoxide, in de silo vrijkomen. Eén van de volgende twee bepalingen is derhalve van toepassing:"},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-8ae280be87ceb59a7c68ba7c","quote":"- ofwel moet de silo luchtdicht zijn;"},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-8ae280be87ceb59a7c68ba7c","quote":"- ofwel moet de brandstofopslagruimte luchtdicht ten opzichte van de rest van het gebouw en naar buiten verlucht zijn, hetzij rechtstreeks, hetzij via een kanaalstelsel, om de opeenhoping van giftige gassen te voorkomen."},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3263ada213a4e01118f846d1","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de stookafdelingen bedoeld in het punt 5.1.2.2 van de bijlagen 2/1, 3/1 en 4/1 van dit besluit."},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-8ae280be87ceb59a7c68ba7c","quote":"Voor de gebouwen waarvoor de aanvraag voor de bouw werd ingediend vóór 1 juli 2022, gelden de volgende afwijkende bepalingen:"},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-097bcd5d7ec882c4a7d2202b","quote":"- Punten 4.5.2.2, 4.6.2, 4.6.3 en 4.7: Niet van toepassing."},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de op te richten gebouwen;"},{"id":"e8","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de uitbreidingen aan bestaande gebouwen maar beperkt tot het gedeelte van de uitbreiding."},{"id":"e9","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"De basisnormen zijn niet van toepassing op bestaande gebouwen."},{"id":"e10","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de hoge en middelhoge gebouwen waarvoor de bouwaanvraag werd ingediend vóór 26 mei 1995;"},{"id":"e11","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de lage gebouwen waarvoor de bouwaanvraag werd ingediend vóór 1 januari 1998."},{"id":"e12","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"(5)<KB 2022-05-20/16, art. 52, 010; Inwerkingtreding : 01-07-2022>"}],"actor":{"text":"Not named in the text; the requirement concerns pellet silos and fuel storage rooms within chapter 4 of annex 7.","evidenceIds":["e1"]},"action":{"text":"Ensure either the silo is airtight or the fuel storage room is airtight relative to the rest of the building and ventilated outdoors directly or by ducts to prevent toxic gas accumulation.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Applies only to heating departments referred to in point 5.1.2.2 of annexes 2/1, 3/1 and 4/1 (annex 7, point 4.2); that point is archived only as an image, so which installations it covers stays unknown. Point 4.2 does not refer to industrial buildings under annex 6.","evidenceIds":["e4"]},{"text":"The annexes apply only to buildings to be constructed and to extensions of existing buildings, limited to the extension (art. 1); they do not apply to existing buildings, that is high and medium-high buildings whose building application was submitted before 26 May 1995 and low buildings whose building application was submitted before 1 January 1998.","evidenceIds":["e7","e8","e9","e10","e11"]}],"exceptions":[{"text":"Point 4.6.3 is not applicable where the building application was filed before 1 July 2022.","evidenceIds":["e5","e6"]}],"timing":[{"text":"Chapter 4 of annex 7 was inserted by the royal decree of 20 May 2022 (art. 52), in force from 1 July 2022; point 4.9 sets the derogations for buildings whose building application was submitted before that date.","evidenceIds":["e12"]}],"limitations":["Point 4.6.3.3.2 and 4.9; the alternative is not a general permission to omit other safety measures. Verify current requirements and professional design.","Annexes 1, 2/1, 3/1 and 4/1 are archived only as images, so the content of point 5.1.2.2 and the definitions of heating department (stookafdeling), boiler room (stooklokaal) and fuel storage room are UNKNOWN here. The royal decree of 20 May 2022 is not archived; its date of effect rests on the consolidation footnote. Regional rules may add requirements.","Archived text only. Verify authentic publication, applicable version, building and permit classification, referenced standards and other derogations. Not an executable rule; empty arrays do not establish absence of conditions or exceptions.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from fire-safety-royal-decree-1994 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the scope of chapter 4 (point 4.2 and art. 1) and its start on 1 July 2022 are now conditions, and each claim cites only its own quotations."]}
```

## lk-33da59a3-4f82-48a5-b687-7b995771d11a

- inputSha256: `5c1af4924cdb0d174ee469b841fadf35a7ffff6e4e7a06ce97f940ab1900e1f3`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-c9132d78cf8069fe6fb3f442 (context), fire-safety-royal-decree-1994/p-8ae280be87ceb59a7c68ba7c (cited), fire-safety-royal-decree-1994/p-097bcd5d7ec882c4a7d2202b (cited), fire-safety-royal-decree-1994/p-b9dca0cac0892553208bed84 (context), fire-safety-royal-decree-1994/p-3263ada213a4e01118f846d1 (cited), fire-safety-royal-decree-1994/p-2b875e301a928e0600cc0a97 (context), fire-safety-royal-decree-1994/p-3ef6aee48e5bf3bcc7717fc2 (cited), fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (context), fire-safety-royal-decree-1994/p-91b384087c9ead6fedf813f5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-33da59a3-4f82-48a5-b687-7b995771d11a","kind":"prohibition","title":"Permitted lines and ducts in large boiler rooms and fuel storage rooms","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-8ae280be87ceb59a7c68ba7c","quote":"4.7 Leidingen en kanalen in de stooklokalen met verbrandingstoestellen met een gecumuleerd verbrandingsdebiet groter dan of gelijk aan 75 kW en brandstofopslagruimtes"},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-8ae280be87ceb59a7c68ba7c","quote":"Leidingen voor gas, fluïda, vaste stoffen, elektriciteit of elektromagnetische golven en ventilatie-, rook- en verbrandingsluchttoevoerkanalen zijn alleen toegelaten als zij slechts dienen voor de werking van de uitrustingen die in deze stookafdelingen geïnstalleerd zijn."},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-8ae280be87ceb59a7c68ba7c","quote":"Water- en waterafvoerleidingen zijn toegelaten in deze stookafdelingen."},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-8ae280be87ceb59a7c68ba7c","quote":"Elke andere leiding is verboden in deze stookafdelingen."},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3263ada213a4e01118f846d1","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de stookafdelingen bedoeld in het punt 5.1.2.2 van de bijlagen 2/1, 3/1 en 4/1 van dit besluit."},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-8ae280be87ceb59a7c68ba7c","quote":"Voor de gebouwen waarvoor de aanvraag voor de bouw werd ingediend vóór 1 juli 2022, gelden de volgende afwijkende bepalingen:"},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-097bcd5d7ec882c4a7d2202b","quote":"- Punten 4.5.2.2, 4.6.2, 4.6.3 en 4.7: Niet van toepassing."},{"id":"e8","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de op te richten gebouwen;"},{"id":"e9","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de uitbreidingen aan bestaande gebouwen maar beperkt tot het gedeelte van de uitbreiding."},{"id":"e10","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"De basisnormen zijn niet van toepassing op bestaande gebouwen."},{"id":"e11","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de hoge en middelhoge gebouwen waarvoor de bouwaanvraag werd ingediend vóór 26 mei 1995;"},{"id":"e12","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de lage gebouwen waarvoor de bouwaanvraag werd ingediend vóór 1 januari 1998."},{"id":"e13","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"(5)<KB 2022-05-20/16, art. 52, 010; Inwerkingtreding : 01-07-2022>"}],"actor":{"text":"Not named in the text; the rule concerns boiler rooms and fuel storage rooms within chapter 4 of annex 7.","evidenceIds":["e1"]},"action":{"text":"Lines for gas, fluids, solids, electricity or electromagnetic waves, and ventilation, flue and combustion-air ducts, are allowed only if they serve solely the operation of the equipment installed in these heating departments. Every other line is prohibited.","evidenceIds":["e2","e4"]},"conditions":[{"text":"Applies only to heating departments referred to in point 5.1.2.2 of annexes 2/1, 3/1 and 4/1 (annex 7, point 4.2); that point is archived only as an image, so which installations it covers stays unknown. Point 4.2 does not refer to industrial buildings under annex 6.","evidenceIds":["e5"]},{"text":"The annexes apply only to buildings to be constructed and to extensions of existing buildings, limited to the extension (art. 1); they do not apply to existing buildings, that is high and medium-high buildings whose building application was submitted before 26 May 1995 and low buildings whose building application was submitted before 1 January 1998.","evidenceIds":["e8","e9","e10","e11","e12"]},{"text":"Boiler rooms with combustion appliances having aggregate combustion input at least 75 kW, and fuel storage rooms.","evidenceIds":["e1"]}],"exceptions":[{"text":"Water and water drainage pipes are permitted.","evidenceIds":["e3"]},{"text":"Point 4.7 is not applicable where the building application was filed before 1 July 2022.","evidenceIds":["e6","e7"]}],"timing":[{"text":"Chapter 4 of annex 7 was inserted by the royal decree of 20 May 2022 (art. 52), in force from 1 July 2022; point 4.9 sets the derogations for buildings whose building application was submitted before that date.","evidenceIds":["e13"]}],"limitations":["Point 4.7 and 4.9; verify the exact scope of the annex and service categories.","Annexes 1, 2/1, 3/1 and 4/1 are archived only as images, so the content of point 5.1.2.2 and the definitions of heating department (stookafdeling), boiler room (stooklokaal) and fuel storage room are UNKNOWN here. The royal decree of 20 May 2022 is not archived; its date of effect rests on the consolidation footnote. Regional rules may add requirements.","Archived text only. Verify authentic publication, applicable version, building and permit classification, referenced standards and other derogations. Not an executable rule; empty arrays do not establish absence of conditions or exceptions.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from fire-safety-royal-decree-1994 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the scope of chapter 4 (point 4.2 and art. 1) and its start on 1 July 2022 are now conditions, and each claim cites only its own quotations."]}
```

## lk-466e3159-65c2-42ba-98e3-7bfc553d166a

- inputSha256: `19979fd3c3cc48a40a8636e379c74ec79feae2842677f5a854e54d8ef0e95833`
- dependencyDigests: `{}`
- passages: civil-code-book-7-act-2026/p-2adfa98631eea0f9c49a610b (context), civil-code-book-7-act-2026/p-471ef16c342d590e9bf8c2af (cited), civil-code-book-7-act-2026/p-f83c490f687b0bcb32f8ecca (context), civil-code-book-7-act-2026/p-9b050d20d4c883a5b70e6267 (cited), civil-code-book-7-act-2026/p-a1b1b703e0b194d9db44abbe (cited), civil-code-book-7-act-2026/p-5b6ea5b8f1133c3afcd8e3f1 (context), civil-code-book-7-act-2026/p-01593d547a6ddaa2caf5a56e (context), civil-code-book-7-act-2026/p-da7fd04b0ab41bd3c847781a (cited), civil-code-book-7-act-2026/p-816dfffbce92f163f1326254 (context), civil-code-book-7-act-2026/p-7185c63506fb839b07bfd8b0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-466e3159-65c2-42ba-98e3-7bfc553d166a","kind":"obligation","title":"Civil Code Book 7, from 1 September 2027: repair or replacement of an installed consumer good includes removing it and installing the repaired or replacement good, or paying those costs","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-book-7-act-2026","passageId":"p-471ef16c342d590e9bf8c2af","quote":"Wanneer een herstelling of een vervanging de verwijdering vereist van het consumptiegoed dat in overeenstemming met zijn aard en doel was geïnstalleerd voordat het conformiteitsgebrek aan het licht kwam, omvat de verbintenis tot herstelling of vervanging van het consumptiegoed de verwijdering van het niet-conforme consumptiegoed en de installatie van een vervangend of hersteld consumptiegoed of het betalen van de kosten van de verwijdering en installatie."},{"id":"e2","sourceId":"civil-code-book-7-act-2026","passageId":"p-a1b1b703e0b194d9db44abbe","quote":"Deze wet treedt in werking op de eerste dag van de twaalfde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e3","sourceId":"civil-code-book-7-act-2026","passageId":"p-da7fd04b0ab41bd3c847781a","quote":"Publicatie: 23 september 2026"},{"id":"e4","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"De bepalingen van boek 7 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet."},{"id":"e5","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"Tenzij partijen anders zijn overeengekomen, zijn die bepalingen niet van toepassing en blijven de vorige regels van toepassing:\n1° op de toekomstige gevolgen van rechtshandelingen en rechtsfeiten die hebben plaatsgevonden voor de inwerkingtreding van deze wet;\n2° in afwijking van het eerste lid, op rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet die betrekking hebben op een verbintenis ontstaan uit een rechtshandeling die of een rechtsfeit dat heeft plaatsgevonden voor de inwerkingtreding van deze wet."}],"actor":{"text":"Undertaking responsible for repair or replacement of a consumer good.","evidenceIds":["e1"]},"action":{"text":"Where necessary to remove a consumer good installed consistently with its nature and purpose before the defect emerged, repair or replacement includes removal and installation of the repaired or replacement good, or payment of those costs.","evidenceIds":["e1"]},"timing":[{"text":"Applies from 1 September 2027: the Act enters into force on the first day of the twelfth month after the month of its publication (art. 50), and it was published on 23 September 2026. Book 7 then applies to legal acts and facts that take place after that date (art. 49, first paragraph).","evidenceIds":["e2","e3","e4"]},{"text":"Unless the parties agreed otherwise, the previous rules keep applying to the future effects of legal acts and facts from before that date, and to later legal acts and facts that relate to an obligation arising from an earlier legal act or fact, such as an earlier contract (art. 49, second paragraph).","evidenceIds":["e5"]}],"limitations":["Research package rq-2bba7b9fe2b20564c70769c45489c001. Act of 22 July 2026, NUMAC 2026005775. The commencement and the transitional rule are also recorded in lk-da6beb95-651e-4239-aba9-508160a27430 (art. 50) and lk-497125e0-792d-49f8-a72c-2a30b604658e (art. 49). Later amendments and the authentic Gazette text were not checked.","The rule for contracts from before 1 September 2027 is recorded in lk-8be934ec-c61b-4500-b155-87346c701919 (old Civil Code, art. 1649quinquies).","Article 7.2.55 concerns consumer goods, not automatically every construction service or immovable work.","No executable rule; empty collections do not imply absence.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from civil-code-book-7-act-2026 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the date of application and the transitional rule are now stated."]}
```

## lk-64b49540-c033-409d-b884-0088894ec8db

- inputSha256: `2815cb1e760968ae88fd03332c7c624ea32176e1354293d8e6394b562bb5d87e`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-c9132d78cf8069fe6fb3f442 (context), fire-safety-royal-decree-1994/p-8ae280be87ceb59a7c68ba7c (cited), fire-safety-royal-decree-1994/p-097bcd5d7ec882c4a7d2202b (cited), fire-safety-royal-decree-1994/p-b9dca0cac0892553208bed84 (context), fire-safety-royal-decree-1994/p-3263ada213a4e01118f846d1 (cited), fire-safety-royal-decree-1994/p-2b875e301a928e0600cc0a97 (context), fire-safety-royal-decree-1994/p-3ef6aee48e5bf3bcc7717fc2 (cited), fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (context), fire-safety-royal-decree-1994/p-91b384087c9ead6fedf813f5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-64b49540-c033-409d-b884-0088894ec8db","kind":"obligation","title":"Pellet silos: safety sign at the entrance of the fuel storage room on restricted access and ventilation before entry","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-8ae280be87ceb59a7c68ba7c","quote":"Bij de ingang van de brandstofopslagruimte wijst een specifieke signalisatie op de veiligheidsvoorschriften:"},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-8ae280be87ceb59a7c68ba7c","quote":"- de toegang tot de brandstofopslagruimte is voorbehouden voor bevoegde personen;"},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-8ae280be87ceb59a7c68ba7c","quote":"- alvorens de brandstofopslagruimte te betreden, moet deze zodanig worden verlucht zodat een gevaarlijke concentratie van giftige gassen wordt vermeden."},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3263ada213a4e01118f846d1","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de stookafdelingen bedoeld in het punt 5.1.2.2 van de bijlagen 2/1, 3/1 en 4/1 van dit besluit."},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-8ae280be87ceb59a7c68ba7c","quote":"Voor de gebouwen waarvoor de aanvraag voor de bouw werd ingediend vóór 1 juli 2022, gelden de volgende afwijkende bepalingen:"},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-097bcd5d7ec882c4a7d2202b","quote":"- Punten 4.5.2.2, 4.6.2, 4.6.3 en 4.7: Niet van toepassing."},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de op te richten gebouwen;"},{"id":"e8","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de uitbreidingen aan bestaande gebouwen maar beperkt tot het gedeelte van de uitbreiding."},{"id":"e9","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"De basisnormen zijn niet van toepassing op bestaande gebouwen."},{"id":"e10","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de hoge en middelhoge gebouwen waarvoor de bouwaanvraag werd ingediend vóór 26 mei 1995;"},{"id":"e11","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de lage gebouwen waarvoor de bouwaanvraag werd ingediend vóór 1 januari 1998."},{"id":"e12","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"(5)<KB 2022-05-20/16, art. 52, 010; Inwerkingtreding : 01-07-2022>"}],"actor":{"text":"Not named in the text; the requirement concerns the entrance of a fuel storage room under the special provisions for pellet silos (annex 7, point 4.6.3.3).","evidenceIds":["e1"]},"action":{"text":"A specific sign at the entrance of the fuel storage room states these safety rules: access is reserved for authorised persons; before entry the room must be ventilated so that a dangerous concentration of toxic gases is avoided.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Applies only to heating departments referred to in point 5.1.2.2 of annexes 2/1, 3/1 and 4/1 (annex 7, point 4.2); that point is archived only as an image, so which installations it covers stays unknown. Point 4.2 does not refer to industrial buildings under annex 6.","evidenceIds":["e4"]},{"text":"The annexes apply only to buildings to be constructed and to extensions of existing buildings, limited to the extension (art. 1); they do not apply to existing buildings, that is high and medium-high buildings whose building application was submitted before 26 May 1995 and low buildings whose building application was submitted before 1 January 1998.","evidenceIds":["e7","e8","e9","e10","e11"]}],"exceptions":[{"text":"Point 4.6.3 does not apply to buildings whose building application was submitted before 1 July 2022 (point 4.9).","evidenceIds":["e5","e6"]}],"timing":[{"text":"Chapter 4 of annex 7 was inserted by the royal decree of 20 May 2022 (art. 52), in force from 1 July 2022; point 4.9 sets the derogations for buildings whose building application was submitted before that date.","evidenceIds":["e12"]}],"limitations":["Point 4.6.3.3.2 and 4.9. This does not establish a safe-entry procedure, exposure limit or ventilation duration.","Annexes 1, 2/1, 3/1 and 4/1 are archived only as images, so the content of point 5.1.2.2 and the definitions of heating department (stookafdeling), boiler room (stooklokaal) and fuel storage room are UNKNOWN here. The royal decree of 20 May 2022 is not archived; its date of effect rests on the consolidation footnote. Regional rules may add requirements.","Archived text only. Verify authentic publication, applicable version, building and permit classification, referenced standards and other derogations. Not an executable rule; empty arrays do not establish absence of conditions or exceptions.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from fire-safety-royal-decree-1994 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: scope of chapter 4 (point 4.2, art. 1 and the start on 1 July 2022) is stated as conditions and timing, and each claim cites only the quotations that support it."]}
```

## lk-676edce7-7de4-41e5-b939-fbdc1ed3e0bb

- inputSha256: `1ae7c80e241eececb4d98e6c8e1be35922324367d76f778ff43dd95d41f1ce63`
- dependencyDigests: `{}`
- passages: civil-code-book-7-act-2026/p-a272e4b4b423b2940a3ca0ee (context), civil-code-book-7-act-2026/p-00287c2f0a90f40f5fbb8765 (cited), civil-code-book-7-act-2026/p-75b24971ea3317c65b08bd7c (context), civil-code-book-7-act-2026/p-9b050d20d4c883a5b70e6267 (cited), civil-code-book-7-act-2026/p-a1b1b703e0b194d9db44abbe (cited), civil-code-book-7-act-2026/p-5b6ea5b8f1133c3afcd8e3f1 (context), civil-code-book-7-act-2026/p-01593d547a6ddaa2caf5a56e (context), civil-code-book-7-act-2026/p-da7fd04b0ab41bd3c847781a (cited), civil-code-book-7-act-2026/p-816dfffbce92f163f1326254 (context), civil-code-book-7-act-2026/p-7185c63506fb839b07bfd8b0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-676edce7-7de4-41e5-b939-fbdc1ed3e0bb","kind":"financial","title":"Civil Code Book 7, art. 7.3.18, from 1 September 2027: rent of immovable property may be indexed to the cost of living only if agreed, once per rental year, on written request, up to base rent x new index / starting index","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"civil-code-book-7-act-2026","passageId":"p-00287c2f0a90f40f5fbb8765","quote":"Deze aanpassing wordt alleen gedaan als de belanghebbende partij daar schriftelijk om verzoekt."},{"id":"e2","sourceId":"civil-code-book-7-act-2026","passageId":"p-00287c2f0a90f40f5fbb8765","quote":"Als partijen bij de huur van een onroerend goed een indexering van de huurprijs overeenkomen op basis van de kosten van levensonderhoud, is de indexering maar een keer per huurjaar toegelaten en ten vroegste op de verjaardag van de inwerkingtreding van het huurcontract."},{"id":"e3","sourceId":"civil-code-book-7-act-2026","passageId":"p-00287c2f0a90f40f5fbb8765","quote":"De geïndexeerde huurprijs mag niet hoger zijn dan de basishuurprijs vermenigvuldigd met het nieuwe indexcijfer en gedeeld door het aanvangsindexcijfer."},{"id":"e4","sourceId":"civil-code-book-7-act-2026","passageId":"p-00287c2f0a90f40f5fbb8765","quote":"Het nieuwe indexcijfer is het gezondheidsindexcijfer van de maand die voorafgaat aan die van de verjaardag van de inwerkingtreding van de huur."},{"id":"e5","sourceId":"civil-code-book-7-act-2026","passageId":"p-00287c2f0a90f40f5fbb8765","quote":"Het aanvangsindexcijfer is het gezondheidsindexcijfer van de maand die voorafgaat aan de maand tijdens welke het contract is gesloten of van de maand waarop de huurprijsherziening is in werking getreden."},{"id":"e6","sourceId":"civil-code-book-7-act-2026","passageId":"p-00287c2f0a90f40f5fbb8765","quote":"Deze paragraaf is van dwingend recht ten voordele van de huurder."},{"id":"e7","sourceId":"civil-code-book-7-act-2026","passageId":"p-a1b1b703e0b194d9db44abbe","quote":"Deze wet treedt in werking op de eerste dag van de twaalfde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad."},{"id":"e8","sourceId":"civil-code-book-7-act-2026","passageId":"p-da7fd04b0ab41bd3c847781a","quote":"Publicatie: 23 september 2026"},{"id":"e9","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"De bepalingen van boek 7 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet."},{"id":"e10","sourceId":"civil-code-book-7-act-2026","passageId":"p-9b050d20d4c883a5b70e6267","quote":"Tenzij partijen anders zijn overeengekomen, zijn die bepalingen niet van toepassing en blijven de vorige regels van toepassing:\n1° op de toekomstige gevolgen van rechtshandelingen en rechtsfeiten die hebben plaatsgevonden voor de inwerkingtreding van deze wet;\n2° in afwijking van het eerste lid, op rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet die betrekking hebben op een verbintenis ontstaan uit een rechtshandeling die of een rechtsfeit dat heeft plaatsgevonden voor de inwerkingtreding van deze wet."},{"id":"e11","sourceId":"civil-code-book-7-act-2026","passageId":"p-00287c2f0a90f40f5fbb8765","quote":"De basishuurprijs is de prijs die volgt uit het contract of uit een vonnis, met uitsluiting van alle kosten en lasten die het contract uitdrukkelijk ten laste van de huurder legt."},{"id":"e12","sourceId":"civil-code-book-7-act-2026","passageId":"p-00287c2f0a90f40f5fbb8765","quote":"De huurprijs wordt aan de kosten van levensonderhoud aangepast op basis van de schommelingen van het indexcijfer dat daartoe berekend en benoemd wordt, hierna het gezondheidsindexcijfer genoemd."},{"id":"e13","sourceId":"civil-code-book-7-act-2026","passageId":"p-00287c2f0a90f40f5fbb8765","quote":"De vordering van de verhuurder tot betaling van het bedrag dat volgt uit de indexering van de huurprijs aan de kosten van levensonderhoud verjaart na een jaar vanaf de opeisbaarheid."},{"id":"e14","sourceId":"civil-code-book-7-act-2026","passageId":"p-00287c2f0a90f40f5fbb8765","quote":"Wanneer de contractuele bepalingen zouden leiden tot een hogere huurprijs dan diegene die berekend is volgens deze paragraaf, dan kan de huurprijs worden ingekort tot de prijs berekend volgens deze paragraaf."},{"id":"e15","sourceId":"civil-code-book-7-act-2026","passageId":"p-00287c2f0a90f40f5fbb8765","quote":"§ 1. De huurprijs wordt niet geïndexeerd."}],"actor":{"text":"Parties to immovable lease agreeing cost-of-living indexation.","evidenceIds":["e1"]},"action":{"text":"Rent is not indexed unless the parties agree it. If they agree indexation of the rent of immovable property to the cost of living, it is allowed only once per rental year, at the earliest on the anniversary of the entry into force of the lease, and only if the party concerned asks for it in writing. The indexed rent may not exceed the base rent multiplied by the new index and divided by the starting index.","evidenceIds":["e15","e1","e2","e3"]},"conditions":[{"text":"Base rent: the price that follows from the contract or from a judgment, excluding all costs and charges that the contract expressly puts on the tenant.","evidenceIds":["e11"]},{"text":"Index: the health index.","evidenceIds":["e12"]},{"text":"New index: the health index of the month before the month of the anniversary of the entry into force of the lease.","evidenceIds":["e4"]},{"text":"Starting index: the health index of the month before the month in which the contract was concluded, or of the month in which the rent revision took effect.","evidenceIds":["e5"]},{"text":"The paragraph is mandatory in favour of the tenant: if the contract leads to a higher rent, the rent can be reduced to the amount calculated under this paragraph.","evidenceIds":["e6","e14"]}],"timing":[{"text":"Applies from 1 September 2027: the Act enters into force on the first day of the twelfth month after the month of its publication (art. 50), and it was published on 23 September 2026. Book 7 then applies to legal acts and facts that take place after that date (art. 49, first paragraph).","evidenceIds":["e7","e8","e9"]},{"text":"Unless the parties agreed otherwise, the previous rules keep applying to the future effects of legal acts and facts from before that date, and to later legal acts and facts that relate to an obligation arising from an earlier legal act or fact, such as an earlier contract (art. 49, second paragraph).","evidenceIds":["e10"]},{"text":"The landlord's claim for the amount resulting from the indexation is time-barred one year after it falls due.","evidenceIds":["e13"]}],"quantities":[{"text":"Maximum indexed rent = base rent x new index / starting index.","evidenceIds":["e3"]}],"limitations":["Research package rq-2bba7b9fe2b20564c70769c45489c001. Act of 22 July 2026, NUMAC 2026005775. The commencement and the transitional rule are also recorded in lk-da6beb95-651e-4239-aba9-508160a27430 (art. 50) and lk-497125e0-792d-49f8-a72c-2a30b604658e (art. 49). Later amendments and the authentic Gazette text were not checked.","Special lease regimes (regional rules on residential, student and commercial leases) and energy-related limits on indexation were not read; whether they set other rules is not stated here. The official index figures are not in the record. The words on the starting index after a rent revision ('van de maand waarop de huurprijsherziening is in werking getreden') are given as written.","No executable rule; empty collections do not imply absence.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from civil-code-book-7-act-2026 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the date of application, the definitions of base rent and index, the one-year limitation period and the mandatory character are now stated."]}
```

## lk-77c74e56-3bb9-49bc-8cb1-6f820de55c28

- inputSha256: `5ea52ec425af4d3566457301e4ee19074d2f1924857b55d7b228e2376ada9404`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-3263ada213a4e01118f846d1 (cited), fire-safety-royal-decree-1994/p-2b875e301a928e0600cc0a97 (cited), fire-safety-royal-decree-1994/p-78eef66e950c559626319777 (context), fire-safety-royal-decree-1994/p-c9132d78cf8069fe6fb3f442 (context), fire-safety-royal-decree-1994/p-8ae280be87ceb59a7c68ba7c (cited), fire-safety-royal-decree-1994/p-097bcd5d7ec882c4a7d2202b (cited), fire-safety-royal-decree-1994/p-3ef6aee48e5bf3bcc7717fc2 (cited), fire-safety-royal-decree-1994/p-b9dca0cac0892553208bed84 (context), fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (context), fire-safety-royal-decree-1994/p-91b384087c9ead6fedf813f5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-77c74e56-3bb9-49bc-8cb1-6f820de55c28","kind":"obligation","title":"Automatic cutoff of gas-fired boiler room energy supply","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-2b875e301a928e0600cc0a97","quote":"4.5 Stooklokalen met verbrandingstoestellen met een gecumuleerd verbrandingsdebiet groter dan of gelijk aan 75 kW"},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-2b875e301a928e0600cc0a97","quote":"4.5.2 Stooklokalen die gevoed worden met gasvormige brandstof"},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-2b875e301a928e0600cc0a97","quote":"4.5.2.1 De energietoevoer (elektrisch en brandstof) van het stooklokaal is uitgerust met een automatische uitschakeling."},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-2b875e301a928e0600cc0a97","quote":"De automatische uitschakeling van de brandstoftoevoer wordt verzekerd door een magneetafsluiter die zich bevindt:"},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-8ae280be87ceb59a7c68ba7c","quote":"Voor de gebouwen waarvoor de aanvraag voor de bouw werd ingediend vóór 1 juli 2022, gelden de volgende afwijkende bepalingen:"},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-097bcd5d7ec882c4a7d2202b","quote":"- Punten 4.5.2.1, 4.5.2.3 en 4.5.2.4: Enkel van toepassing op stooklokalen waarin één of meerdere verbrandingstoestellen geïnstalleerd of gemoderniseerd werden vanaf 1 juli 2022;"},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-2b875e301a928e0600cc0a97","quote":"- hetzij in het stooklokaal waar de gastoevoerleiding binnenkomt;"},{"id":"e8","sourceId":"fire-safety-royal-decree-1994","passageId":"p-2b875e301a928e0600cc0a97","quote":"- hetzij in open lucht."},{"id":"e9","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3263ada213a4e01118f846d1","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de stookafdelingen bedoeld in het punt 5.1.2.2 van de bijlagen 2/1, 3/1 en 4/1 van dit besluit."},{"id":"e10","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de op te richten gebouwen;"},{"id":"e11","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de uitbreidingen aan bestaande gebouwen maar beperkt tot het gedeelte van de uitbreiding."},{"id":"e12","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"De basisnormen zijn niet van toepassing op bestaande gebouwen."},{"id":"e13","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de hoge en middelhoge gebouwen waarvoor de bouwaanvraag werd ingediend vóór 26 mei 1995;"},{"id":"e14","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de lage gebouwen waarvoor de bouwaanvraag werd ingediend vóór 1 januari 1998."},{"id":"e15","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"(5)<KB 2022-05-20/16, art. 52, 010; Inwerkingtreding : 01-07-2022>"}],"actor":{"text":"Not named in the text; the requirement concerns the energy supply of a gas-fuelled boiler room.","evidenceIds":["e3"]},"action":{"text":"The energy supply (electricity and fuel) of the boiler room is equipped with an automatic shutdown. The automatic shutdown of the fuel supply is ensured by a solenoid valve, placed in the boiler room where the gas supply line enters or in the open air.","evidenceIds":["e3","e4","e7","e8"]},"conditions":[{"text":"Applies only to heating departments referred to in point 5.1.2.2 of annexes 2/1, 3/1 and 4/1 (annex 7, point 4.2); that point is archived only as an image, so which installations it covers stays unknown. Point 4.2 does not refer to industrial buildings under annex 6.","evidenceIds":["e9"]},{"text":"The annexes apply only to buildings to be constructed and to extensions of existing buildings, limited to the extension (art. 1); they do not apply to existing buildings, that is high and medium-high buildings whose building application was submitted before 26 May 1995 and low buildings whose building application was submitted before 1 January 1998.","evidenceIds":["e10","e11","e12","e13","e14"]},{"text":"The boiler room contains combustion appliances with a cumulative combustion input of at least 75 kW (point 4.5).","evidenceIds":["e1"]},{"text":"The boiler room is supplied with gaseous fuel (point 4.5.2).","evidenceIds":["e2"]}],"exceptions":[{"text":"For buildings whose building application was submitted before 1 July 2022, point 4.5.2.1 applies only to boiler rooms in which one or more combustion appliances were installed or modernised from 1 July 2022 (point 4.9).","evidenceIds":["e5","e6"]}],"timing":[{"text":"Chapter 4 of annex 7 was inserted by the royal decree of 20 May 2022 (art. 52), in force from 1 July 2022; point 4.9 sets the derogations for buildings whose building application was submitted before that date.","evidenceIds":["e15"]}],"quantities":[{"text":"Threshold: cumulative combustion input of at least 75 kW.","evidenceIds":["e1"]}],"limitations":["Point 4.5.2.1. The location of the valve is also recorded in lk-af0a5504-9bc5-43a8-88ae-70646327bd19, and what triggers the shutdown (point 4.5.2.3) in lk-9d842d55-f914-4555-907d-9084fca6c153.","Annexes 1, 2/1, 3/1 and 4/1 are archived only as images, so the content of point 5.1.2.2 and the definitions of heating department (stookafdeling), boiler room (stooklokaal) and fuel storage room are UNKNOWN here. The royal decree of 20 May 2022 is not archived; its date of effect rests on the consolidation footnote. Regional rules may add requirements.","Archived text only; verify authentic publication, permit date, applicable building and annex classification, derogations and amendments. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule.","Point 4.9 transition explicitly recorded.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from fire-safety-royal-decree-1994 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: scope of chapter 4 (point 4.2, art. 1 and the start on 1 July 2022) is stated as conditions and timing, and each claim cites only the quotations that support it."]}
```

## lk-7cfa99fa-5385-4a54-b2d1-ecf3f890ce35

- inputSha256: `cb6491f679e0c942ab6f2890628df776e32e6a8d76e21c51c344173d96ea3985`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-78eef66e950c559626319777 (context), fire-safety-royal-decree-1994/p-c9132d78cf8069fe6fb3f442 (cited), fire-safety-royal-decree-1994/p-8ae280be87ceb59a7c68ba7c (cited), fire-safety-royal-decree-1994/p-b9dca0cac0892553208bed84 (context), fire-safety-royal-decree-1994/p-3263ada213a4e01118f846d1 (cited), fire-safety-royal-decree-1994/p-2b875e301a928e0600cc0a97 (context), fire-safety-royal-decree-1994/p-097bcd5d7ec882c4a7d2202b (cited), fire-safety-royal-decree-1994/p-3ef6aee48e5bf3bcc7717fc2 (cited), fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (context), fire-safety-royal-decree-1994/p-91b384087c9ead6fedf813f5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7cfa99fa-5385-4a54-b2d1-ecf3f890ce35","kind":"obligation","title":"Indoor pellet silo placement","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-c9132d78cf8069fe6fb3f442","quote":"De pellets worden opgeslagen in silo's. In het gebouw moeten deze silo's opgesteld worden in een brandstofopslagruimte. De brandstofopslagruimte kan ook meteen als silo (silo op maat) worden gebruikt."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3263ada213a4e01118f846d1","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de stookafdelingen bedoeld in het punt 5.1.2.2 van de bijlagen 2/1, 3/1 en 4/1 van dit besluit."},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-8ae280be87ceb59a7c68ba7c","quote":"Voor de gebouwen waarvoor de aanvraag voor de bouw werd ingediend vóór 1 juli 2022, gelden de volgende afwijkende bepalingen:"},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-097bcd5d7ec882c4a7d2202b","quote":"- Punten 4.5.2.2, 4.6.2, 4.6.3 en 4.7: Niet van toepassing."},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de op te richten gebouwen;"},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de uitbreidingen aan bestaande gebouwen maar beperkt tot het gedeelte van de uitbreiding."},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"De basisnormen zijn niet van toepassing op bestaande gebouwen."},{"id":"e8","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de hoge en middelhoge gebouwen waarvoor de bouwaanvraag werd ingediend vóór 26 mei 1995;"},{"id":"e9","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de lage gebouwen waarvoor de bouwaanvraag werd ingediend vóór 1 januari 1998."},{"id":"e10","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"(5)<KB 2022-05-20/16, art. 52, 010; Inwerkingtreding : 01-07-2022>"}],"actor":{"text":"Not named in the text; the requirement concerns the storage of pellets.","evidenceIds":["e1"]},"action":{"text":"Pellets are stored in silos. Inside the building the silos must be placed in a fuel storage room; that room may itself be used as a silo (custom silo).","evidenceIds":["e1"]},"conditions":[{"text":"Applies only to heating departments referred to in point 5.1.2.2 of annexes 2/1, 3/1 and 4/1 (annex 7, point 4.2); that point is archived only as an image, so which installations it covers stays unknown. Point 4.2 does not refer to industrial buildings under annex 6.","evidenceIds":["e2"]},{"text":"The annexes apply only to buildings to be constructed and to extensions of existing buildings, limited to the extension (art. 1); they do not apply to existing buildings, that is high and medium-high buildings whose building application was submitted before 26 May 1995 and low buildings whose building application was submitted before 1 January 1998.","evidenceIds":["e5","e6","e7","e8","e9"]}],"exceptions":[{"text":"Point 4.6.3 does not apply to buildings whose building application was submitted before 1 July 2022 (point 4.9).","evidenceIds":["e3","e4"]}],"timing":[{"text":"Chapter 4 of annex 7 was inserted by the royal decree of 20 May 2022 (art. 52), in force from 1 July 2022; point 4.9 sets the derogations for buildings whose building application was submitted before that date.","evidenceIds":["e10"]}],"limitations":["Point 4.6.3.3 and 4.9; additional loading and toxic-gas requirements remain distinct.","Annexes 1, 2/1, 3/1 and 4/1 are archived only as images, so the content of point 5.1.2.2 and the definitions of heating department (stookafdeling), boiler room (stooklokaal) and fuel storage room are UNKNOWN here. The royal decree of 20 May 2022 is not archived; its date of effect rests on the consolidation footnote. Regional rules may add requirements.","Archived text only. Verify authentic publication, applicable version, building and permit classification, referenced standards and other derogations. Not an executable rule; empty arrays do not establish absence of conditions or exceptions.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from fire-safety-royal-decree-1994 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: scope of chapter 4 (point 4.2, art. 1 and the start on 1 July 2022) is stated as conditions and timing, and each claim cites only the quotations that support it."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### civil-code-book-7-act-2026 p-7b0d5fd79f5cf80f1d7f60d0 (context by lk-285fa024-8cda-420a-af41-42a764199370)

```text
Art. 7.2.51. Kennisgevingstermijn
```

### civil-code-book-7-act-2026 p-5d007007a379f99b36dc1eac (cited by lk-285fa024-8cda-420a-af41-42a764199370)

```text
Artikel 7.2.33, § 1, is van overeenkomstige toepassing op deze afdeling.
Bij een conformiteitsgebrek van een consumptiegoed is de redelijke termijn bedoeld in artikel 7.2.33 twee maanden vanaf de dag waarop de consument het conformiteitsgebrek heeft vastgesteld, tenzij een langere kennisgevingstermijn is overeengekomen.
Bij een conformiteitsgebrek in een contract tot levering van een digitaal product vindt artikel 7.2.33, § 1, geen toepassing.
```

### civil-code-book-7-act-2026 p-19362ad67a902b1805972439 (context by lk-285fa024-8cda-420a-af41-42a764199370)

```text
Art. 7.2.52. Verjaringstermijn
De vordering wegens een conformiteitsgebrek verjaart overeenkomstig artikel 7.2.34.
Bij een contract tot levering van een digitaal product verjaart de vordering wegens een conformiteitsgebrek twee jaar te rekenen vanaf het moment dat de consument kennis had of redelijkerwijze moest hebben van het conformiteitsgebrek.
Onderafdeling 4. Sancties
```

### civil-code-book-7-act-2026 p-9b050d20d4c883a5b70e6267 (cited by lk-285fa024-8cda-420a-af41-42a764199370, lk-466e3159-65c2-42ba-98e3-7bfc553d166a, lk-676edce7-7de4-41e5-b939-fbdc1ed3e0bb)

```text
Art. 49. De bepalingen van boek 7 van het Burgerlijk Wetboek zijn van toepassing op alle rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet.
Tenzij partijen anders zijn overeengekomen, zijn die bepalingen niet van toepassing en blijven de vorige regels van toepassing:
1° op de toekomstige gevolgen van rechtshandelingen en rechtsfeiten die hebben plaatsgevonden voor de inwerkingtreding van deze wet;
2° in afwijking van het eerste lid, op rechtshandelingen en rechtsfeiten die hebben plaatsgevonden na de inwerkingtreding van deze wet die betrekking hebben op een verbintenis ontstaan uit een rechtshandeling die of een rechtsfeit dat heeft plaatsgevonden voor de inwerkingtreding van deze wet.
HOOFDSTUK 6. - Inwerkingtreding
```

### civil-code-book-7-act-2026 p-a1b1b703e0b194d9db44abbe (cited by lk-285fa024-8cda-420a-af41-42a764199370, lk-466e3159-65c2-42ba-98e3-7bfc553d166a, lk-676edce7-7de4-41e5-b939-fbdc1ed3e0bb)

```text
Art. 50. Deze wet treedt in werking op de eerste dag van de twaalfde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad.
In afwijking van het eerste lid treden de artikelen 6, 8, 11, 14 en 15 in werking de tiende dag na de bekendmaking van deze wet in het Belgisch Staatsblad.
```

### civil-code-book-7-act-2026 p-5b6ea5b8f1133c3afcd8e3f1 (context by lk-285fa024-8cda-420a-af41-42a764199370, lk-466e3159-65c2-42ba-98e3-7bfc553d166a, lk-676edce7-7de4-41e5-b939-fbdc1ed3e0bb)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : 56-0743 Integraal Verslag : 16 juli 2026
```

### civil-code-book-7-act-2026 p-01593d547a6ddaa2caf5a56e (context by lk-285fa024-8cda-420a-af41-42a764199370, lk-466e3159-65c2-42ba-98e3-7bfc553d166a, lk-676edce7-7de4-41e5-b939-fbdc1ed3e0bb)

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
Dossiernummer : 2026072212
Naar boven
Naar boven
```

### civil-code-book-7-act-2026 p-da7fd04b0ab41bd3c847781a (cited by lk-285fa024-8cda-420a-af41-42a764199370, lk-466e3159-65c2-42ba-98e3-7bfc553d166a, lk-676edce7-7de4-41e5-b939-fbdc1ed3e0bb)

```text
Titel
2026005775
22 JULI 2026. - Wet tot invoeging van boek 7 "Bijzondere contracten" in het Burgerlijk Wetboek en tot wijziging van de boeken 1, 5, 8 en 9 van hetzelfde Wetboek en diverse andere wetten (Inwerkingtreding: 01-09-2027)
Bron: Justitie
Publicatie: 23 september 2026
Nummer: 2026005775
bladzijde: 51210
Dossiernummer: 2026-07-22/12
Inwerkingtreding : 1 september 2027
Deze tekst heeft de volgende teksten gewijzigd:
1971070904 2017030353 2019012168 2019013002 1804032154 1804032155 2019A12168 2022A32057 2022A32058 2025A05089 2019A12565 1804032150 2019A40586
```

### civil-code-book-7-act-2026 p-816dfffbce92f163f1326254 (context by lk-285fa024-8cda-420a-af41-42a764199370, lk-466e3159-65c2-42ba-98e3-7bfc553d166a, lk-676edce7-7de4-41e5-b939-fbdc1ed3e0bb)

```text
Inhoudstafel
HOOFDSTUK 1. - Inleidende bepaling
```

### civil-code-book-7-act-2026 p-7185c63506fb839b07bfd8b0 (context by lk-285fa024-8cda-420a-af41-42a764199370, lk-466e3159-65c2-42ba-98e3-7bfc553d166a, lk-676edce7-7de4-41e5-b939-fbdc1ed3e0bb)

```text
Art. 48. De artikelen VI.43 en VI.44 van het Wetboek van economisch recht worden opgeheven.
HOOFDSTUK 5. - Overgangsbepaling
```

### civil-code-book-7-act-2026 p-cb6141fe96a7257d486fdc6a (context by lk-285fa024-8cda-420a-af41-42a764199370)

```text
Art. 7.2.32. Vrijwaringstermijn
De vrijwaring voor conformiteit is beperkt tot de gebreken die aan het licht komen binnen een periode van tien jaar te rekenen vanaf de dag van de levering.
```

### civil-code-book-7-act-2026 p-1b35cec6ae35d9c988f066a9 (cited by lk-285fa024-8cda-420a-af41-42a764199370)

```text
Art. 7.2.33. Kennisgevingstermijn
§ 1. De koper geeft de verkoper kennis van het conformiteitsgebrek binnen een redelijke termijn nadat hij het heeft ontdekt of behoorde te ontdekken. De redelijke termijn wordt beoordeeld aan de hand van alle relevante omstandigheden en in het bijzonder de aard van het goed, de aard van het conformiteitsgebrek, de hoedanigheid van de partijen en de gebruiken.
Als de koper binnen deze termijn geen kennisgeving doet, vervalt zijn recht om zich op het conformiteitsgebrek te beroepen. Hij kan er ook met kennis van zaken afstand van doen.
De verkoper kan zich niet beroepen op het verval van recht bedoeld in het tweede lid, indien hij het conformiteitsgebrek kende en hij dat conformiteitsgebrek niet aan de koper heeft bekendgemaakt.
§ 2. Bij de verkoop van een dier bepaalt de Koning de kennisgevingstermijn van de conformiteitsgebreken die Hij overeenkomstig artikel 7.2.31, tweede lid, bepaalt gelet op de aard van de conformiteitsgebreken. Deze termijn mag niet langer zijn dan dertig dagen vanaf de levering.
```

### civil-code-book-7-act-2026 p-8a747b8d9707845449cb1048 (context by lk-285fa024-8cda-420a-af41-42a764199370)

```text
Art. 7.2.34. Verjarings- en vervaltermijn
De vordering wegens een conformiteitsgebrek verjaart na twee jaar vanaf de kennisgeving van dit gebrek.
Deze termijn wordt geschorst gedurende de voldoende ernstige onderhandelingen tussen de partijen of het gerechtelijk of tegensprekelijk buitengerechtelijk deskundigenonderzoek.
In elk geval vervalt het recht van de koper na tien jaar en drie maanden vanaf de levering.
```

### fire-safety-royal-decree-1994 p-c9132d78cf8069fe6fb3f442 (cited by lk-28ae2a09-0bc4-4a68-a529-b91cfe68cf72, lk-33da59a3-4f82-48a5-b687-7b995771d11a, lk-64b49540-c033-409d-b884-0088894ec8db, lk-77c74e56-3bb9-49bc-8cb1-6f820de55c28, lk-7cfa99fa-5385-4a54-b2d1-ecf3f890ce35)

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

### fire-safety-royal-decree-1994 p-8ae280be87ceb59a7c68ba7c (cited by lk-28ae2a09-0bc4-4a68-a529-b91cfe68cf72, lk-33da59a3-4f82-48a5-b687-7b995771d11a, lk-64b49540-c033-409d-b884-0088894ec8db, lk-77c74e56-3bb9-49bc-8cb1-6f820de55c28, lk-7cfa99fa-5385-4a54-b2d1-ecf3f890ce35)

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

### fire-safety-royal-decree-1994 p-097bcd5d7ec882c4a7d2202b (cited by lk-28ae2a09-0bc4-4a68-a529-b91cfe68cf72, lk-33da59a3-4f82-48a5-b687-7b995771d11a, lk-64b49540-c033-409d-b884-0088894ec8db, lk-77c74e56-3bb9-49bc-8cb1-6f820de55c28, lk-7cfa99fa-5385-4a54-b2d1-ecf3f890ce35)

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

### fire-safety-royal-decree-1994 p-b9dca0cac0892553208bed84 (context by lk-28ae2a09-0bc4-4a68-a529-b91cfe68cf72, lk-33da59a3-4f82-48a5-b687-7b995771d11a, lk-64b49540-c033-409d-b884-0088894ec8db, lk-77c74e56-3bb9-49bc-8cb1-6f820de55c28, lk-7cfa99fa-5385-4a54-b2d1-ecf3f890ce35)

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

### fire-safety-royal-decree-1994 p-3263ada213a4e01118f846d1 (cited by lk-28ae2a09-0bc4-4a68-a529-b91cfe68cf72, lk-33da59a3-4f82-48a5-b687-7b995771d11a, lk-64b49540-c033-409d-b884-0088894ec8db, lk-77c74e56-3bb9-49bc-8cb1-6f820de55c28, lk-7cfa99fa-5385-4a54-b2d1-ecf3f890ce35)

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

### fire-safety-royal-decree-1994 p-2b875e301a928e0600cc0a97 (cited by lk-28ae2a09-0bc4-4a68-a529-b91cfe68cf72, lk-33da59a3-4f82-48a5-b687-7b995771d11a, lk-64b49540-c033-409d-b884-0088894ec8db, lk-77c74e56-3bb9-49bc-8cb1-6f820de55c28, lk-7cfa99fa-5385-4a54-b2d1-ecf3f890ce35)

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

### fire-safety-royal-decree-1994 p-3ef6aee48e5bf3bcc7717fc2 (cited by lk-28ae2a09-0bc4-4a68-a529-b91cfe68cf72, lk-33da59a3-4f82-48a5-b687-7b995771d11a, lk-64b49540-c033-409d-b884-0088894ec8db, lk-77c74e56-3bb9-49bc-8cb1-6f820de55c28, lk-7cfa99fa-5385-4a54-b2d1-ecf3f890ce35)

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

### fire-safety-royal-decree-1994 p-926f7104e483401b3cace260 (context by lk-28ae2a09-0bc4-4a68-a529-b91cfe68cf72, lk-33da59a3-4f82-48a5-b687-7b995771d11a, lk-64b49540-c033-409d-b884-0088894ec8db, lk-77c74e56-3bb9-49bc-8cb1-6f820de55c28, lk-7cfa99fa-5385-4a54-b2d1-ecf3f890ce35)

```text
Tekst
```

### fire-safety-royal-decree-1994 p-cf0feb19503e93013f112731 (cited by lk-28ae2a09-0bc4-4a68-a529-b91cfe68cf72, lk-33da59a3-4f82-48a5-b687-7b995771d11a, lk-64b49540-c033-409d-b884-0088894ec8db, lk-77c74e56-3bb9-49bc-8cb1-6f820de55c28, lk-7cfa99fa-5385-4a54-b2d1-ecf3f890ce35)

```text
Artikel 1. <KB 2003-04-04/58, art. 1, 005; Inwerkingtreding : 04-04-2003> De technische specificaties die opgenomen zijn in de bijlagen van dit besluit zijn van toepassing op :
- de op te richten gebouwen;
- de uitbreidingen aan bestaande gebouwen maar beperkt tot het gedeelte van de uitbreiding.
De basisnormen zijn niet van toepassing op bestaande gebouwen.
Als " bestaande gebouwen " worden beschouwd :
- de hoge en middelhoge gebouwen waarvoor de bouwaanvraag werd ingediend vóór 26 mei 1995;
- de lage gebouwen waarvoor de bouwaanvraag werd ingediend vóór 1 januari 1998.
```

### fire-safety-royal-decree-1994 p-82402def7f88840bbc03af64 (context by lk-28ae2a09-0bc4-4a68-a529-b91cfe68cf72, lk-33da59a3-4f82-48a5-b687-7b995771d11a, lk-64b49540-c033-409d-b884-0088894ec8db, lk-77c74e56-3bb9-49bc-8cb1-6f820de55c28, lk-7cfa99fa-5385-4a54-b2d1-ecf3f890ce35)

```text
Art. 2.Deze technische specificaties zijn van toepassing op alle [1 ...]1 gebouwen zoals gedefinieerd in de bijlagen bij dit besluit ongeacht hun bestemming.
[1 Ongeacht of een technische specificatie een versoepeling of een verzwaring van de eis inzake brandveiligheid inhoudt, geldt dat een gebouw wordt verondersteld eveneens aan bepaalde technische specificaties te voldoen indien dit gebouw aan de overeenstemmende technische specificaties voldoet die van toepassing zijn op een willekeurig gebouw van dezelfde categorie waarvoor de aanvraag voor de bouw later werd ingediend.]1
----------
(1)<KB 2016-12-07/20, art. 2, 009; Inwerkingtreding : 01-04-2017>
```

### fire-safety-royal-decree-1994 p-91b384087c9ead6fedf813f5 (context by lk-28ae2a09-0bc4-4a68-a529-b91cfe68cf72, lk-33da59a3-4f82-48a5-b687-7b995771d11a, lk-64b49540-c033-409d-b884-0088894ec8db, lk-77c74e56-3bb9-49bc-8cb1-6f820de55c28, lk-7cfa99fa-5385-4a54-b2d1-ecf3f890ce35)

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

### civil-code-book-7-act-2026 p-2adfa98631eea0f9c49a610b (context by lk-466e3159-65c2-42ba-98e3-7bfc553d166a)

```text
Art. 7.2.54. Primaire sancties
Bij een conformiteitsgebrek heeft de consument in eerste instantie recht op herstelling of vervanging van het goed.
Bij een conformiteitsgebrek van een consumptiegoed of huisdier komt de keuze tussen deze sancties toe aan de consument. Voordat de onderneming de goederen in conformiteit brengt, informeert zij de consument over zijn recht om te kiezen tussen herstelling en vervanging. Bij een contract tot levering van een digitaal product komt deze keuze toe aan de onderneming.
De consument kan zich niet beroepen op deze sancties als die onmogelijk zijn of rechtsmisbruik uitmaken.
```

### civil-code-book-7-act-2026 p-471ef16c342d590e9bf8c2af (cited by lk-466e3159-65c2-42ba-98e3-7bfc553d166a)

```text
Art. 7.2.55. Primaire sancties bij een consumptiegoed of digitaal product
De herstelling of de vervanging van een consumptiegoed of digitaal product wordt verricht:
1° zonder dat de consument gehouden is de noodzakelijke kosten te dragen om het consumptiegoed of het digitale product conform te maken, met name de kosten van verzending, vervoer, werkuren of materiaal;
2° binnen een redelijke termijn vanaf de kennisname door de onderneming van het conformiteitsgebrek; en
3° zonder ernstige overlast voor de consument, rekening houdend met de aard van het consumptiegoed of het digitale product en het doel waarvoor de consument het nodig heeft.
Wanneer een herstelling of een vervanging de verwijdering vereist van het consumptiegoed dat in overeenstemming met zijn aard en doel was geïnstalleerd voordat het conformiteitsgebrek aan het licht kwam, omvat de verbintenis tot herstelling of vervanging van het consumptiegoed de verwijdering van het niet-conforme consumptiegoed en de installatie van een vervangend of hersteld consumptiegoed of het betalen van de kosten van de verwijdering en installatie.
De onderneming neemt het te vervangen consumptiegoed op haar kosten terug. De consument is niet gehouden te betalen voor het normaal gebruik of genot van het vervangen consumptiegoed in de periode voorafgaand aan de vervanging.
Tijdens de herstelling kan de onderneming, afhankelijk van de specifieke kenmerken van de desbetreffende categorie goederen, met name de noodzaak van de consument om dergelijke goederen permanent beschikbaar te hebben, aan de consument kosteloos een vervangend goed, met inbegrip van een opgeknapt goed, uitlenen.
De onderneming kan op uitdrukkelijk verzoek van de consument een opgeknapt goed verstrekken om aan zijn verbintenis tot vervanging van het goed te voldoen.
```

### civil-code-book-7-act-2026 p-f83c490f687b0bcb32f8ecca (context by lk-466e3159-65c2-42ba-98e3-7bfc553d166a)

```text
Art. 7.2.56. Primaire sancties bij een huisdier
§ 1. De herstelling, inclusief de behandeling door een dierenarts, of de vervanging van een huisdier wordt verricht:
1° zonder dat de consument de noodzakelijke kosten moet dragen om het huisdier conform te maken, met dien verstande dat de kosten die de onderneming in voorkomend geval moet dragen om het huisdier te genezen, niet meer kunnen bedragen dan:
- driehonderd procent op de schijf van de aankoopprijs van het huisdier tussen 0,01 euro en 500 euro;
- tweehonderd procent op de schijf van de aankoopprijs van het huisdier tussen 500,01 euro en 1500 euro; en
- honderd procent op de schijf van de aankoopprijs van het huisdier die meer bedraagt dan 1500 euro.
De Koning kan, bij een besluit vastgelegd na overleg in de ministerraad, deze bedragen of percentages aanpassen.
De onderneming wijst de consument zowel in het contract als bij de uitoefening van het recht op herstelling van het huisdier op deze beperking.
Deze beperking is niet van toepassing als de onderneming te kwader trouw was of als deze de door of krachtens de wet vereiste erkennings-, vergunnings-, quarantaine- of kwekerijvoorwaarden niet heeft gerespecteerd;
2° binnen een redelijke termijn na het tijdstip waarop de onderneming door de consument in kennis is gesteld van het conformiteitsgebrek, met dien verstande dat de onderneming in voorkomend geval zo snel als mogelijk de nodige maatregelen moet nemen met het oog op de behandeling van het huisdier door een dierenarts; en
3° zonder ernstige overlast voor de consument of het huisdier. De onderneming kan de herstelling als sanctie weigeren als dit manifest in strijd is met het belang van het huisdier.
§ 2. Tenzij het huisdier is overleden als gevolg van een conformiteitsgebrek, stelt de consument het huisdier bij een herstelling of vervanging onverwijld ter beschikking van de onderneming. De onderneming neemt het te vervangen huisdier op haar kosten terug. In afwijking hiervan kan de consument, indien voor de gezondheid van het huisdier een onmiddellijke behandeling door een dierenarts redelijkerwijze noodzakelijk is, het huisdier voor genezing aanbieden aan een dierenarts naar zijn keuze. In voorkomend geval heeft de consument recht op een schadevergoeding ten belope van de kosten die de onderneming redelijkerwijze zelf had moeten dragen met het oog op de genezing van het huisdier indien het huisdier bij hem zou zijn aangeboden. Het komt aan de onderneming toe om, in voorkomend geval, de onredelijke aard van de ingeroepen kosten aan te tonen.
De beperking en de uitzondering van de kosten voor genezing uit paragraaf 1 zijn onverkort van toepassing. De consument die zich op het recht op behandeling door een eigen dierenarts wenst te beroepen, maakt aannemelijk dat voor de gezondheid van het huisdier een onmiddellijke behandeling door een dierenarts redelijkerwijze noodzakelijk was. Hij stelt de onderneming onverwijld op de hoogte van de behandeling door de dierenarts. Op vraag van de onderneming, bezorgt de consument de relevante bewijsstukken die de gemaakte kosten staven.
De consument is niet gehouden om te betalen voor het normaal gebruik of genot van het vervangen huisdier tijdens de periode die aan de vervanging voorafgaat.
§ 3. De vervanging van een huisdier verleent de consument een nieuwe conformiteitsgarantie op het nieuwe huisdier.
```

### civil-code-book-7-act-2026 p-a272e4b4b423b2940a3ca0ee (context by lk-676edce7-7de4-41e5-b939-fbdc1ed3e0bb)

```text
Art. 7.3.17. Beginsel
De huurder betaalt de huurprijs en de kosten te zijnen laste.
```

### civil-code-book-7-act-2026 p-00287c2f0a90f40f5fbb8765 (cited by lk-676edce7-7de4-41e5-b939-fbdc1ed3e0bb)

```text
Art. 7.3.18. Indexering van de huurprijs
§ 1. De huurprijs wordt niet geïndexeerd.
Wanneer partijen overeenkomen dat de huurprijs kan worden geïndexeerd, staat het hen vrij de index en de wijze van indexering van de prijs te bepalen. Deze aanpassing wordt alleen gedaan als de belanghebbende partij daar schriftelijk om verzoekt.
§ 2. Als partijen bij de huur van een onroerend goed een indexering van de huurprijs overeenkomen op basis van de kosten van levensonderhoud, is de indexering maar een keer per huurjaar toegelaten en ten vroegste op de verjaardag van de inwerkingtreding van het huurcontract. De huurprijs wordt aan de kosten van levensonderhoud aangepast op basis van de schommelingen van het indexcijfer dat daartoe berekend en benoemd wordt, hierna het gezondheidsindexcijfer genoemd.
De geïndexeerde huurprijs mag niet hoger zijn dan de basishuurprijs vermenigvuldigd met het nieuwe indexcijfer en gedeeld door het aanvangsindexcijfer.
De basishuurprijs is de prijs die volgt uit het contract of uit een vonnis, met uitsluiting van alle kosten en lasten die het contract uitdrukkelijk ten laste van de huurder legt.
Het nieuwe indexcijfer is het gezondheidsindexcijfer van de maand die voorafgaat aan die van de verjaardag van de inwerkingtreding van de huur.
Het aanvangsindexcijfer is het gezondheidsindexcijfer van de maand die voorafgaat aan de maand tijdens welke het contract is gesloten of van de maand waarop de huurprijsherziening is in werking getreden.
De vordering van de verhuurder tot betaling van het bedrag dat volgt uit de indexering van de huurprijs aan de kosten van levensonderhoud verjaart na een jaar vanaf de opeisbaarheid.
Deze paragraaf is van dwingend recht ten voordele van de huurder. Wanneer de contractuele bepalingen zouden leiden tot een hogere huurprijs dan diegene die berekend is volgens deze paragraaf, dan kan de huurprijs worden ingekort tot de prijs berekend volgens deze paragraaf.
```

### civil-code-book-7-act-2026 p-75b24971ea3317c65b08bd7c (context by lk-676edce7-7de4-41e5-b939-fbdc1ed3e0bb)

```text
Art. 7.3.19. Kosten
§ 1. De huurder draagt de kosten om het goed te gebruiken en het genot ervan te hebben.
De Koning kan een lijst vaststellen van de kosten om het goed te gebruiken en het genot ervan te hebben voor de huur van een onroerend goed.
§ 2. Bij de huur van een onroerend goed komen alle aan de huurder opgelegde kosten en belastingen overeen met de werkelijke uitgaven, tenzij wordt overeengekomen dat deze forfaitair worden bepaald.
De kosten en belastingen worden in een afzonderlijke rekening opgenomen. De stukken die van deze uitgaven doen blijken, worden fysiek of digitaal ter beschikking gesteld.
Bij de huur van een onroerend goed bestaande uit meerdere eenheden waarvan het beheer wordt waargenomen door een persoon, wordt aan de verplichting bedoeld in het tweede lid voldaan zodra de verhuurder aan de huurder een opgave van de kosten en belastingen doet toekomen en aan de huurder de mogelijkheid biedt de stukken in te zien zonder verplaatsing.
Deze paragraaf is van dwingend recht ten voordele van de huurder.
```

### fire-safety-royal-decree-1994 p-78eef66e950c559626319777 (context by lk-77c74e56-3bb9-49bc-8cb1-6f820de55c28, lk-7cfa99fa-5385-4a54-b2d1-ecf3f890ce35)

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

