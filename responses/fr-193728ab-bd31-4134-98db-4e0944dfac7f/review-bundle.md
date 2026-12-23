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
  "detail": "run by the remote factory executor at ce29bdb9cd11a2a745613fac34d7a5d2a1d1378c"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.9,
  "detail": "run by the remote factory executor at ce29bdb9cd11a2a745613fac34d7a5d2a1d1378c"
 }
]
```

## lk-7016b71a-2f4a-42a2-af92-000000000017

- inputSha256: `8986c4f666a28ebe582c547799ee03c6e4947b23511aa59be753ff216487ea22`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-9c51ab8e48cb5b0274cd3b25 (context), flemish-vlarem-ii-1995/p-d728504d920e414c530ce438 (cited), flemish-vlarem-ii-1995/p-8f7659222d660eee30a6ba1c (context), flemish-vlarem-ii-1995/p-149e0225adb13bd1ac71d973 (context), flemish-vlarem-ii-1995/p-e441ea997c66d07e30e989d8 (cited), flemish-vlarem-ii-1995/p-7bbafd93063866bf37a58586 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-fce077407baa88e74a356b08 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-0d72c7e08c0708f8aa9ff89c (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-b71f7b37dbcf6dd2d5f21a8f (context), flemish-vlarem-ii-1995/p-f0205d4e3a8188f227d0ee04 (context), flemish-vlarem-ii-1995/p-177ef3b38459a606f3451472 (cited), flemish-vlarem-ii-1995/p-d9bd884cb76ac9a5eb268ef8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000017","kind":"prohibition","title":"VLAREM II art. 5.9.2.1 § 3 (classified animal installations, chapter 5.9): floors of stables, manure channels and manure cellars may not have overflows or diversion channels to surface water, a public sewer, an artificial rainwater drain or a soakaway","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d728504d920e414c530ce438","quote":"§ 3. Het is verboden vloeren van stallen, mestkanalen en mestkelders te voorzien van overstorten of afleidingskanalen naar een oppervlaktewater, een openbare riolering, een kunstmatige afvoerweg voor regenwater of naar een verliesput."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e441ea997c66d07e30e989d8","versionStart":"2022-11-26","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in de sub-rubrieken 9.1, 9.2, 9.3, 9.4, 9.5, 9.6, 9.7, 9.8 en 9.9 van de indelingslijst alsmede op de opslagplaatsen van dierlijke mest bedoeld in subrubriek 28.2 van de indelingslijst die zijn gehecht aan voormelde inrichtingen."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-0d72c7e08c0708f8aa9ff89c","quote":"5.9.2.1. (... - ...)"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-177ef3b38459a606f3451472","versionStart":"2017-02-23","quote":"Onverminderd de in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit opgelegde voorwaarden dienen de bestaande stallen en mestopslagplaatsen binnen een termijn van 1 jaar vanaf de datum van inwerkingtreding van dit besluit te voldoen aan de voorwaarden bepaald in artikel 5.9.2.1., § 3, 5.9.2.2. § 1, 2 en 4 en 5.9.2.3., § 1 en in de afdelingen 5.9.7. tot en met 5.9.9. van dit besluit."}],"actor":{"text":"Operator of a classified animal installation covered by chapter 5.9. § 3 names no addressee; the operator is inferred from the nature of VLAREM II operating conditions.","evidenceIds":["e1","e2"]},"action":{"text":"Do not provide floors of stables, manure channels or manure cellars with overflows or diversion channels to surface water, a public sewer, an artificial drain for rainwater or a soakaway (verliesput).","evidenceIds":["e1"]},"conditions":[{"text":"Chapter 5.9 applies to installations of subrubrics 9.1 to 9.9 of the classification list and to stores of animal manure of subrubric 28.2 that are attached to them (art. 5.9.1.1, version from 26 November 2022).","evidenceIds":["e2"]}],"timing":[{"text":"The archived Codex lists art. 5.9.2.1 as one version without a recorded start or end date ('(... - ...)'), still listed in the copy with the versions in force on 13 December 2026. The start date is unknown.","evidenceIds":["e1","e3"]},{"text":"Existing stables and manure stores are not exempt: art. 5.9.10.1 (version from 23 February 2017) had them meet art. 5.9.2.1 § 3 within one year from the entry into force of the decree, without prejudice to the conditions in the environmental permit.","evidenceIds":["e4"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (Flemish government decree of 1 June 1995). The text of art. 5.9.2.1 is identical in the archived copy with the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13). The Belgian Official Gazette text was not archived and not compared, so wording and dates rest on the publisher.","Not every stable is classified: rubric 9 sets its own animal numbers and rubric 28.2 excludes some storage of solid manure on farmland (annex 1 in the copy of 13 December 2026, p-0d454e3acd2dd706f556b876 and p-b5901fb5180ea7e05a06eb67). Rules for stables that are not classified were not checked.","§§ 1 and 2 of the article (building materials, manure-tight floors) are separate records: lk-7016b71a-2f4a-42a2-af92-000000000015 and lk-7016b71a-2f4a-42a2-af92-000000000016.","LR5 improvement 2026-12-23 (after the independent review claude-20261223-rv18a): actor and condition limited to chapter 5.9, transition for existing stables added, title and version note corrected.","The register link (water management and groundwater extraction) is inherited from the original research and does not describe this subject; no better register entry was chosen.","Research proposition only; empty arrays do not establish the absence of conditions. Whether an installation is classified, its permit conditions and later changes must be checked before use. Not legal advice and no executable rule."],"authorityType":"LEGISLATION"}
```

## lk-7016b71a-2f4a-42a2-af92-000000000019

- inputSha256: `29a70dbd323636b5ed1278a7a200543d57de5af16d60dadfc730fa40ab0dc19d`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-7f587e773f780f5c9fe9d66f (context), flemish-vlarem-ii-1995/p-f3480a381e2960978446f584 (cited), flemish-vlarem-ii-1995/p-a376648d0ab0d76ba372635d (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-b69f0973f014722afc544290 (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-1da3ef29fe149a95025b832b (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-628a88590184136c92f453f6 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-5c0d9e370c39e0b3a60adb8a (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-b9250e64cd084b951f8e0775 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-12b7640fec58a742f7080d15 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000019","kind":"definition","title":"VLAREM II art. 5.16.4.1.1: section 5.16.4 applies to installations of subrubric 16.4 (non-domestic filling of movable containers and supply of motor vehicles), not to loading and unloading tank trucks, tank wagons and tank containers","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f3480a381e2960978446f584","quote":"De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in subru-briek 16.4 van de indelingslijst.\nDeze bepalingen zijn niet van toepassing op het laden en lossen van tankwagens, tankwagons en laadketels."},{"id":"e2","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-1da3ef29fe149a95025b832b","versionId":"1553166","versionStart":"2026-11-03","quote":"inrichtingen voor het niet-huishoudelijk vullen van verplaatsbare recipiënten en voor de bevoorrading van motorvoertuigen, met uitzondering van de inrichtingen, vermeld in rubriek 16.9, met:"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-b9250e64cd084b951f8e0775","quote":"5.16.4.1.1. (... - ...)"}],"actor":{"text":"Operator of an installation of subrubric 16.4 of the classification list. The article states a scope and names no addressee; the operator is inferred.","evidenceIds":["e1","e2"]},"action":{"text":"Section 5.16.4 of VLAREM II applies to the installations of subrubric 16.4 of the classification list.","evidenceIds":["e1"]},"conditions":[{"text":"Subrubric 16.4 (annex 1, version from 3 November 2026) covers installations for the non-domestic filling of movable containers and for the supply of motor vehicles, except the installations of rubric 16.9. Domestic filling is outside it.","evidenceIds":["e2"]}],"exceptions":[{"text":"Section 5.16.4 does not apply to the loading and unloading of tank trucks (tankwagens), tank wagons (tankwagons) and tank containers (laadketels).","evidenceIds":["e1"]}],"timing":[{"text":"The archived Codex lists art. 5.16.4.1.1 as one version without a recorded start or end date ('(... - ...)'), still listed in the copy with the versions in force on 13 December 2026. The start date is unknown.","evidenceIds":["e1","e3"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (Flemish government decree of 1 June 1995). The text of art. 5.16.4.1.1 is identical in the archived copy with the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13). The Belgian Official Gazette text was not archived and not compared, so wording and dates rest on the publisher.","Other parts of VLAREM II are not switched off by this article. The section heading in the archived table of contents limits supply of motor vehicles to LPG ('bevoorrading van motorvoertuigen met lpg'); subrubric 16.4 itself does not name LPG. Rubric 16.9 is natural gas (aardgas, p-f4e936e7713ea3bec94aff03 in the copy of 13 December 2026).","Art. 5.17.3.2.11 also applies subsection 5.16.4.2 to movable containers in certain gas stores; see lk-322ffdd6-2134-44c2-9349-c4c4fe18e1cc.","LR5 improvement 2026-12-23 (after the independent review claude-20261223-rv18a): section, activities and the rubric 16.9 exception named, 'laadketels' translated as tank containers, title and version note corrected.","The register link (water management and groundwater extraction) is inherited from the original research and does not describe this subject; no better register entry was chosen.","Research proposition only; empty arrays do not establish the absence of conditions. Whether an installation is classified, its permit conditions and later changes must be checked before use. Not legal advice and no executable rule."],"authorityType":"LEGISLATION"}
```

## lk-7016b71a-2f4a-42a2-af92-000000000022

- inputSha256: `6d175822fe633b75639fb01148cad4237064ae096aa83e6e58c2be4397300371`
- dependencyDigests: `{"lk-7016b71a-2f4a-42a2-af92-000000000071": "0e4b9747d21234a8b72a7be73ec548805db875baadcd53d0ae784e17a31afa16"}`
- passages: flemish-vlarem-ii-1995/p-e0bc58555fbbb6bf7b895d74 (cited), flemish-vlarem-ii-1995/p-506b6afcc26ecaaf844190b4 (cited), flemish-vlarem-ii-1995/p-ba187e78cb3c19daf6769d57 (context), flemish-vlarem-ii-1995/p-7f587e773f780f5c9fe9d66f (context), flemish-vlarem-ii-1995/p-f3480a381e2960978446f584 (cited), flemish-vlarem-ii-1995/p-a376648d0ab0d76ba372635d (context), flemish-vlarem-ii-1995/p-7154dd605119aa7d0498048c (context), flemish-vlarem-ii-1995/p-522dacacc5141a0894b839f1 (cited), flemish-vlarem-ii-1995/p-bff240903245902c40108b56 (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-b69f0973f014722afc544290 (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-1da3ef29fe149a95025b832b (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-628a88590184136c92f453f6 (context), flemish-vlarem-ii-1995/p-637a1a9ef5859b06378deeb3 (context), flemish-vlarem-ii-1995/p-ba11f56aec238238b457aeb8 (context), flemish-vlarem-ii-1995/p-1bf5e024841236a2a25747f7 (cited), flemish-vlarem-ii-1995/p-454f1418c0b7bd43c8494a72 (cited), flemish-vlarem-ii-1995/p-e2901c5de158e68d05139612 (context), flemish-vlarem-ii-1995/p-ea26e5b91cc1b5abae5f619b (cited), flemish-vlarem-ii-1995/p-10aaa2c61c4bdef3aaa03ef6 (cited), flemish-vlarem-ii-1995/p-8d0ffaeaf86966438f146ba1 (context), flemish-vlarem-ii-1995/p-34e0627868d6a6683164dae7 (context), flemish-vlarem-ii-1995/p-e30b3fb40a2148988e8f2289 (context), flemish-vlarem-ii-1995/p-9c4ae9cc0c7da38292741a63 (cited), flemish-vlarem-ii-1995/p-49daffc1c7d3019685fb0d13 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-b9250e64cd084b951f8e0775 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-12b7640fec58a742f7080d15 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-054c6bfc59de173dcc4aaa1d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000022","kind":"prohibition","title":"VLAREM II art. 5.16.4.3.1 § 9 (filling centres for movable LPG containers): movable containers may not be stored permanently in the filling post","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-506b6afcc26ecaaf844190b4","quote":"§ 9. Het permanent opslaan van verplaatsbare recipinten in de vulpost is verboden."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f3480a381e2960978446f584","quote":"De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in subru-briek 16.4 van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-522dacacc5141a0894b839f1","quote":"Subafdeling 5.16.4.3. [Vulcentra voor verplaatsbare recipiënten die vloeibaar gemaakte petroleumgassen bevatten (verv. BVR 23 december 2011, art. 83, I: 31 maart 2012)]"},{"id":"e4","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-1da3ef29fe149a95025b832b","versionId":"1553166","versionStart":"2026-11-03","quote":"inrichtingen voor het niet-huishoudelijk vullen van verplaatsbare recipiënten en voor de bevoorrading van motorvoertuigen, met uitzondering van de inrichtingen, vermeld in rubriek 16.9, met:"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bff240903245902c40108b56","quote":"[Subafdeling 5.16.4.4. Bevoorradingsstations van motorvoertuigen met lpg (verv. BVR 16 mei 2014, art. 215, I: 4 oktober 2014)]"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1bf5e024841236a2a25747f7","quote":"§ 1. Voor de toepassing van de hierna volgende voorwaarden wordt aangenomen dat de vulpost begrensd is door de ruimte, bepaald door het geheel der punten die op minder dan 3 m van het uiteinde van de buisleidingen of de vulslangen, in al hun mogelijke standen, gelegen zijn."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-454f1418c0b7bd43c8494a72","quote":"§ 2. Het gedeelte van de in § 1 bepaalde ruimte, dat van de rest van deze ruimte, welke de vulinstallaties omvat, ge-scheiden is door een volle muur van 2,50 m hoogte, maakt geen deel uit van de vulpost."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ea26e5b91cc1b5abae5f619b","quote":"§ 4. De plaatsen voor het ontgassen van de recipinten en andere bijzondere werken waardoor gassen kunnen vrijkomen, vergroot met een veiligheidszone van 3 m breedte, zijn aan dezelfde voorwaarden onderworpen als deze betreffende de vulposten.\nIn geval deze werken in een lokaal worden uitgevoerd dan is het geheel van het lokaal aan dezelfde voorwaarden onder-worpen als de vulposten."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-10aaa2c61c4bdef3aaa03ef6","quote":"§ 5. De plaatsen waar de pompen, compressoren, verschillende toestellen en onderdelen zijn opgesteld, zijn aan dezelfde voorwaarden onderworpen als deze betreffende de vulposten.\nIn geval deze elementen in een lokaal zijn ingericht, dan is het geheel van het lokaal aan dezelfde voorwaarden onderworpen als de vulposten.\nIndien deze elementen in open lucht zijn opgesteld, dan zijn deze voorschriften van toepassing in de ruimte begrensd door het geheel van punten gelegen op 1,50 m van deze elementen en van ieder punt waar een ontsnapping van gas te vrezen is."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e0bc58555fbbb6bf7b895d74","quote":"§ 8. De vulpost mag voor geen ander doel gebruikt worden. Alleen de voor de goede werking van de installatie onont-beerlijke verrichtingen zijn er toegelaten."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9c4ae9cc0c7da38292741a63","quote":"Slechts de voedingsrecipi­nten, die voor de vul- of overtap­pings­ope­ra­ties noodza­kelijk zijn, mogen er ver­blij­ven."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f3480a381e2960978446f584","quote":"Deze bepalingen zijn niet van toepassing op het laden en lossen van tankwagens, tankwagons en laadketels."},{"id":"e13","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-12b7640fec58a742f7080d15","quote":"5.16.4.3.1. (... - ...)"}],"actor":{"text":"Operator of a filling centre for movable containers holding liquefied petroleum gases (subsection 5.16.4.3, installations of subrubric 16.4). § 9 names no addressee; the operator is inferred from the nature of VLAREM II operating conditions.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Do not store movable containers permanently in the filling post.","evidenceIds":["e1"]},"conditions":[{"text":"Section 5.16.4 applies to installations of subrubric 16.4: non-domestic filling of movable containers and supply of motor vehicles, except installations of rubric 16.9.","evidenceIds":["e2","e4"]},{"text":"The rule is in subsection 5.16.4.3, filling centres for movable containers that hold liquefied petroleum gases. Stations that supply motor vehicles with LPG have their own subsection 5.16.4.4.","evidenceIds":["e3","e5"]},{"text":"The filling post (vulpost) is the space of all points less than 3 m from the ends of the pipes or filling hoses in all their possible positions, without the part separated by a solid wall 2.50 m high from the rest of the space that contains the filling installations (art. 5.16.4.3.1 §§ 1 and 2). It is not the whole filling centre.","evidenceIds":["e6","e7"]},{"text":"The same conditions apply to: places for degassing containers and for other special work that can release gas, enlarged by a safety zone 3 m wide, and the whole room if that work is done indoors (§ 4); places with pumps, compressors, devices and parts, the whole room if they are indoors and, in the open air, the space within 1.50 m of them and of every point where gas may escape (§ 5). Permanent storage of movable containers is therefore also prohibited there.","evidenceIds":["e8","e9"]},{"text":"Related rules: the filling post may be used only for operations that the installation cannot do without (§ 8), and only the supply containers needed for filling or transfer may stay on the filling floor (art. 5.16.4.3.4 § 2).","evidenceIds":["e10","e11"]}],"exceptions":[{"text":"Section 5.16.4 does not apply to the loading and unloading of tank trucks, tank wagons and tank containers (art. 5.16.4.1.1).","evidenceIds":["e12"]}],"timing":[{"text":"The archived Codex lists art. 5.16.4.3.1 as one version without a recorded start or end date ('(... - ...)'), still listed in the copy with the versions in force on 13 December 2026. The start date is unknown.","evidenceIds":["e1","e13"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (Flemish government decree of 1 June 1995). The text of art. 5.16.4.3.1 is identical in the archived copy with the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13). The Belgian Official Gazette text was not archived and not compared, so wording and dates rest on the publisher.","The article does not say from what duration storage is 'permanent'.","Existing installations: art. 3.2.1.2 § 3 (p-5b539a484b5d330c5db0b562) applies stricter rules of VLAREM II to installations with a running permit from 1 January 1996, and emission or construction standards for new installations from 1 January 1999 where no specific rule for existing installations exists. Whether an older permit still matters for a given installation is unknown.","LR5 improvement 2026-12-23 (after the independent review claude-20261223-rv18a): subsection scope, filling-post definition, extension of §§ 4 and 5 and related rules added; title and version note corrected.","The register link (water management and groundwater extraction) is inherited from the original research and does not describe this subject; no better register entry was chosen.","Research proposition only; empty arrays do not establish the absence of conditions. Whether an installation is classified, its permit conditions and later changes must be checked before use. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"DEPENDS_ON","target":"lk-7016b71a-2f4a-42a2-af92-000000000071","evidenceIds":["e6","e7"],"note":"The rule uses the term filling post (vulpost), which art. 5.16.4.3.1 §§ 1 and 2 delimit in the target."}]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000023

- inputSha256: `2a000e9f070422d0db9f50aea363b080f0bf94cb89e01f9bfda1053457cc645f`
- dependencyDigests: `{"lk-7016b71a-2f4a-42a2-af92-000000000071": "0e4b9747d21234a8b72a7be73ec548805db875baadcd53d0ae784e17a31afa16"}`
- passages: flemish-vlarem-ii-1995/p-e6249209530e21e0df7f2737 (context), flemish-vlarem-ii-1995/p-f0fa412639a6518aa9b7725f (cited), flemish-vlarem-ii-1995/p-341271ee897eb3b3c7221689 (context), flemish-vlarem-ii-1995/p-7f587e773f780f5c9fe9d66f (context), flemish-vlarem-ii-1995/p-f3480a381e2960978446f584 (cited), flemish-vlarem-ii-1995/p-a376648d0ab0d76ba372635d (context), flemish-vlarem-ii-1995/p-7154dd605119aa7d0498048c (context), flemish-vlarem-ii-1995/p-522dacacc5141a0894b839f1 (cited), flemish-vlarem-ii-1995/p-bff240903245902c40108b56 (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-b69f0973f014722afc544290 (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-1da3ef29fe149a95025b832b (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-628a88590184136c92f453f6 (context), flemish-vlarem-ii-1995/p-637a1a9ef5859b06378deeb3 (context), flemish-vlarem-ii-1995/p-ba11f56aec238238b457aeb8 (context), flemish-vlarem-ii-1995/p-1bf5e024841236a2a25747f7 (cited), flemish-vlarem-ii-1995/p-454f1418c0b7bd43c8494a72 (cited), flemish-vlarem-ii-1995/p-e2901c5de158e68d05139612 (context), flemish-vlarem-ii-1995/p-ea26e5b91cc1b5abae5f619b (cited), flemish-vlarem-ii-1995/p-10aaa2c61c4bdef3aaa03ef6 (cited), flemish-vlarem-ii-1995/p-8d0ffaeaf86966438f146ba1 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-b9250e64cd084b951f8e0775 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-12b7640fec58a742f7080d15 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-054c6bfc59de173dcc4aaa1d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000023","kind":"threshold","title":"VLAREM II art. 5.16.4.3.2 § 2 (filling centres for movable LPG containers): at least 5 m between the filling post and the public road or neighbouring properties, or at least 3 m with a solid gas-tight wall at least 2.5 m high and a path of at least 5 m around it","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f0fa412639a6518aa9b7725f","quote":"§ 2. Tussen de vulpost enerzijds en de openbare weg en de naburige eigendommen anderzijds, dient een afstand,gemeten in horizontale projectie, te bestaan van tenminste 5 m. Deze afstand mag tot 3 m worden beperkt wanneer tussen de vulpost en de openbare weg, respectievelijk de naburige eigendom, een volle, gasdichte en onbrandbare muur van tenminste 2,5 m hoogte is geplaatst, derwijze dat de afstand tussen voornoemde elementen, in horizontale projectie omheen deze muur gemeten, tenminste 5 m bedraagt."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f3480a381e2960978446f584","quote":"De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in subru-briek 16.4 van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-522dacacc5141a0894b839f1","quote":"Subafdeling 5.16.4.3. [Vulcentra voor verplaatsbare recipiënten die vloeibaar gemaakte petroleumgassen bevatten (verv. BVR 23 december 2011, art. 83, I: 31 maart 2012)]"},{"id":"e4","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-1da3ef29fe149a95025b832b","versionId":"1553166","versionStart":"2026-11-03","quote":"inrichtingen voor het niet-huishoudelijk vullen van verplaatsbare recipiënten en voor de bevoorrading van motorvoertuigen, met uitzondering van de inrichtingen, vermeld in rubriek 16.9, met:"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bff240903245902c40108b56","quote":"[Subafdeling 5.16.4.4. Bevoorradingsstations van motorvoertuigen met lpg (verv. BVR 16 mei 2014, art. 215, I: 4 oktober 2014)]"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1bf5e024841236a2a25747f7","quote":"§ 1. Voor de toepassing van de hierna volgende voorwaarden wordt aangenomen dat de vulpost begrensd is door de ruimte, bepaald door het geheel der punten die op minder dan 3 m van het uiteinde van de buisleidingen of de vulslangen, in al hun mogelijke standen, gelegen zijn."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-454f1418c0b7bd43c8494a72","quote":"§ 2. Het gedeelte van de in § 1 bepaalde ruimte, dat van de rest van deze ruimte, welke de vulinstallaties omvat, ge-scheiden is door een volle muur van 2,50 m hoogte, maakt geen deel uit van de vulpost."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ea26e5b91cc1b5abae5f619b","quote":"§ 4. De plaatsen voor het ontgassen van de recipinten en andere bijzondere werken waardoor gassen kunnen vrijkomen, vergroot met een veiligheidszone van 3 m breedte, zijn aan dezelfde voorwaarden onderworpen als deze betreffende de vulposten.\nIn geval deze werken in een lokaal worden uitgevoerd dan is het geheel van het lokaal aan dezelfde voorwaarden onder-worpen als de vulposten."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-10aaa2c61c4bdef3aaa03ef6","quote":"§ 5. De plaatsen waar de pompen, compressoren, verschillende toestellen en onderdelen zijn opgesteld, zijn aan dezelfde voorwaarden onderworpen als deze betreffende de vulposten.\nIn geval deze elementen in een lokaal zijn ingericht, dan is het geheel van het lokaal aan dezelfde voorwaarden onderworpen als de vulposten.\nIndien deze elementen in open lucht zijn opgesteld, dan zijn deze voorschriften van toepassing in de ruimte begrensd door het geheel van punten gelegen op 1,50 m van deze elementen en van ieder punt waar een ontsnapping van gas te vrezen is."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f3480a381e2960978446f584","quote":"Deze bepalingen zijn niet van toepassing op het laden en lossen van tankwagens, tankwagons en laadketels."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-12b7640fec58a742f7080d15","quote":"5.16.4.3.2. (... - ...)"}],"actor":{"text":"Operator of a filling centre for movable containers holding liquefied petroleum gases (subsection 5.16.4.3, installations of subrubric 16.4). § 2 names no addressee; the operator is inferred from the nature of VLAREM II operating conditions.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Keep a distance of at least 5 m, measured in horizontal projection, between the filling post and the public road and between the filling post and neighbouring properties.","evidenceIds":["e1"]},"conditions":[{"text":"Section 5.16.4 applies to installations of subrubric 16.4: non-domestic filling of movable containers and supply of motor vehicles, except installations of rubric 16.9.","evidenceIds":["e2","e4"]},{"text":"The rule is in subsection 5.16.4.3, filling centres for movable containers that hold liquefied petroleum gases. Stations that supply motor vehicles with LPG have their own subsection 5.16.4.4.","evidenceIds":["e3","e5"]},{"text":"The filling post (vulpost) is the space of all points less than 3 m from the ends of the pipes or filling hoses in all their possible positions, without the part separated by a solid wall 2.50 m high from the rest of the space that contains the filling installations (art. 5.16.4.3.1 §§ 1 and 2). It is not the whole filling centre.","evidenceIds":["e6","e7"]},{"text":"The same conditions apply to: places for degassing containers and for other special work that can release gas, enlarged by a safety zone 3 m wide, and the whole room if that work is done indoors (§ 4); places with pumps, compressors, devices and parts, the whole room if they are indoors and, in the open air, the space within 1.50 m of them and of every point where gas may escape (§ 5). The distance is therefore also kept from those places.","evidenceIds":["e8","e9"]}],"exceptions":[{"text":"The distance may be reduced to 3 m if a solid, gas-tight and non-combustible wall at least 2.5 m high stands between the filling post and the public road, or between the filling post and the neighbouring property, so placed that the distance between them, measured in horizontal projection around the wall, is at least 5 m.","evidenceIds":["e1"]},{"text":"Section 5.16.4 does not apply to the loading and unloading of tank trucks, tank wagons and tank containers (art. 5.16.4.1.1).","evidenceIds":["e10"]}],"timing":[{"text":"The archived Codex lists art. 5.16.4.3.2 as one version without a recorded start or end date ('(... - ...)'), still listed in the copy with the versions in force on 13 December 2026. The start date is unknown.","evidenceIds":["e1","e11"]}],"quantities":[{"text":"Normal distance: at least 5 m, in horizontal projection (inclusive minimum).","evidenceIds":["e1"]},{"text":"Reduced distance: down to 3 m, in horizontal projection.","evidenceIds":["e1"]},{"text":"Wall: at least 2.5 m high (inclusive minimum).","evidenceIds":["e1"]},{"text":"Path around the wall: at least 5 m, in horizontal projection (inclusive minimum).","evidenceIds":["e1"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (Flemish government decree of 1 June 1995). The text of art. 5.16.4.3.2 is identical in the archived copy with the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13). The Belgian Official Gazette text was not archived and not compared, so wording and dates rest on the publisher.","§ 3 of the article sets a further distance of at least 3 m from places without the ban on open fire: lk-7016b71a-2f4a-42a2-af92-000000000072.","Open point for existing installations: art. 3.2.1.1 (p-c838b76466f43dc529bb350a) disapplies siting rules ('inplantingsregels') where they would prevent the acquired right to operate. The archived text does not settle whether this distance is such a siting rule.","Existing installations: art. 3.2.1.2 § 3 (p-5b539a484b5d330c5db0b562) applies stricter rules of VLAREM II to installations with a running permit from 1 January 1996, and emission or construction standards for new installations from 1 January 1999 where no specific rule for existing installations exists. Whether an older permit still matters for a given installation is unknown.","LR5 improvement 2026-12-23 (after the independent review claude-20261223-rv18a): subsection scope, filling-post definition, extension of §§ 4 and 5 and the horizontal measurement of every distance added; 'or designer' removed because the text names no addressee; title and version note corrected.","The register link (water management and groundwater extraction) is inherited from the original research and does not describe this subject; no better register entry was chosen.","Research proposition only; empty arrays do not establish the absence of conditions. Whether an installation is classified, its permit conditions and later changes must be checked before use. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"DEPENDS_ON","target":"lk-7016b71a-2f4a-42a2-af92-000000000071","evidenceIds":["e6","e7"],"note":"The rule uses the term filling post (vulpost), which art. 5.16.4.3.1 §§ 1 and 2 delimit in the target."}]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000037

- inputSha256: `786e9008aa7fd895ed6a64bbcaf320fa18d6e3f12700f33b6ed547d83bd5c565`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-79530d03b7ff8ccb44d7ba39 (context), flemish-vlarem-ii-1995/p-7625a488441068746ec78ef7 (cited), flemish-vlarem-ii-1995/p-e3bf7d27807d6b9dc89d5a72 (context), flemish-vlarem-ii-1995/p-09551c0421e96ed133027ca0 (context), flemish-vlarem-ii-1995/p-b91530af477835aa355d543a (cited), flemish-vlarem-ii-1995/p-f4a738f4a0c32c6646e41b2e (context), flemish-vlarem-ii-1995/p-4afabf6a720482c9c46581ce (context), flemish-vlarem-ii-1995/p-9976044fa3d49ebaa757daec (cited), flemish-vlarem-ii-1995/p-5593a0901aff28677fd7f8c0 (context), flemish-vlarem-ii-1995/p-28136c51a8ff752e516df673 (context), flemish-vlarem-ii-1995/p-dfc476515043af462dff1c4d (cited), flemish-vlarem-ii-1995/p-50d7528f52e22247907f8b98 (cited), flemish-vlarem-ii-1995/p-c4eaf6b6066627e45dce59af (cited), flemish-vlarem-ii-1995/p-1a230b6baf39a8bf52f11f2f (context), flemish-vlarem-ii-1995/p-dc5d590d51df7359296d453f (context), flemish-vlarem-ii-1995/p-8e7db7d80a931fd073fa265d (cited), flemish-vlarem-ii-1995/p-ac92a8d75fa3218e8607cae5 (context), flemish-vlarem-ii-1995/p-8f3d86b3f8a916990ed963d7 (context), flemish-vlarem-ii-1995/p-e6602274ca4bd4c996879389 (cited), flemish-vlarem-ii-1995/p-3308133f00125722077959d6 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-01afb5af31d38be8da93c559 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-eea46bf04b44354e0f864731 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-d947a77fef4f29dffe75fa28 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000037","kind":"obligation","title":"VLAREM II art. 6.3.0.1 (part 6, non-classified installations): the necessary measures are taken to prevent light nuisance, without prejudice to other regulations","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7625a488441068746ec78ef7","quote":"Onverminderd an­dere reglementaire be­pa­lingen moet men de no­dige maatregelen treffen om lichthinder te voor­komen."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b91530af477835aa355d543a","quote":"DEEL 6 MILIEUVOORWAARDEN VOOR NIET-INGEDEELDE INRICHTINGEN"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9976044fa3d49ebaa757daec","versionStart":"2017-02-23","quote":"Deze voorwaarden zijn behoudens andersluidende bepaling van algemene toepassing."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-dfc476515043af462dff1c4d","quote":"Het gebruik en de intensiteit van licht­bronnen in open lucht zijn beperkt tot de noodwen­digheden inzake uitba­ting en vei­ligheid. De verlich­ting is dermate geconcipieerd dat niet-functionele lichtover­dracht naar de omgeving maximaal wordt beperkt."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-50d7528f52e22247907f8b98","quote":"Klemtoonverlich­ting mag uitsluitend ge­richt zijn op de in­richting of onder­delen ervan."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c4eaf6b6066627e45dce59af","quote":"Lichtreclame mag de normale intensi­teit van de open­bare ver­lichting niet over­treffen."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8e7db7d80a931fd073fa265d","quote":"Onverminderd andere reglementaire bepalingen treft de exploitant de nodige maatregelen om lichthinder te voorkomen."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e6602274ca4bd4c996879389","quote":"DEEL 4 ALGEMENE MILIEUVOORWAARDEN VOOR INGEDEELDE INRICHTINGEN"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-eea46bf04b44354e0f864731","quote":"6.3.0.1. (... - ...)"}],"actor":{"text":"Anyone responsible for a non-classified installation or activity to which part 6 applies. The text is impersonal ('moet men') and is a general duty to prevent, not a duty of someone who already causes nuisance.","evidenceIds":["e1","e2"]},"action":{"text":"Take the necessary measures to prevent light nuisance.","evidenceIds":["e1"]},"conditions":[{"text":"The article is in part 6 of VLAREM II, environmental conditions for non-classified installations. Those conditions apply generally unless otherwise provided (art. 6.1.0.1, version from 23 February 2017).","evidenceIds":["e2","e3"]},{"text":"The duty applies without prejudice to other regulations.","evidenceIds":["e1"]},{"text":"Specific rules follow in arts. 6.3.0.2 to 6.3.0.4: outdoor lighting is limited to what operation and safety need, accent lighting is aimed only at the installation or parts of it, and illuminated advertising does not exceed the normal intensity of public lighting.","evidenceIds":["e4","e5","e6"]}],"exceptions":[{"text":"For classified installations the parallel duty is on the operator under art. 4.6.0.1.","evidenceIds":["e7","e8"]}],"timing":[{"text":"The archived Codex lists art. 6.3.0.1 as one version without a recorded start or end date ('(... - ...)'), still listed in the copy with the versions in force on 13 December 2026. The start date is unknown.","evidenceIds":["e1","e9"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (Flemish government decree of 1 June 1995). The text of art. 6.3.0.1 is identical in the archived copy with the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13). The Belgian Official Gazette text was not archived and not compared, so wording and dates rest on the publisher.","Art. 6.3.0.5 (p-88ac6cdbf5634a15a1417559, version from 1 October 2019) disapplies arts. 6.3.0.2 to 6.3.0.4, but not art. 6.3.0.1, for certain authorised open-air music activities.","The article sets no limit value. Municipal rules on lighting were not checked.","LR5 improvement 2026-12-23 (after the independent review claude-20261223-rv18a): limited to part 6 (non-classified installations), actor corrected, parallel duty of art. 4.6.0.1 and arts. 6.3.0.2 to 6.3.0.4 added, title and version note corrected.","The register link (water management and groundwater extraction) is inherited from the original research and does not describe this subject; no better register entry was chosen.","Research proposition only; empty arrays do not establish the absence of conditions. Whether an installation is classified, its permit conditions and later changes must be checked before use. Not legal advice and no executable rule."],"authorityType":"LEGISLATION"}
```

## lk-7016b71a-2f4a-42a2-af92-000000000054

- inputSha256: `5e079c95b9854c49020b527fb8f3019621334e06e3b1a2974a5dade2e19d1d77`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-b9f872d5fc3f326d0f6d7f47 (context), flemish-vlarem-ii-1995/p-c05e259734733020e3ca5643 (cited), flemish-vlarem-ii-1995/p-6dceb3596d9425eb3e4682ad (context), flemish-vlarem-ii-1995/p-167dd16973c32b1952423b53 (context), flemish-vlarem-ii-1995/p-6f775a7b1c80c98cd68b276e (cited), flemish-vlarem-ii-1995/p-f310dbebf20a37d195126ee6 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-bacf1b3ee876bbfb24dbcb4f (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-e951a97be96ae4f7da723a6b (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-7d147075d0d8bac4c0546e7a (context), flemish-vlarem-ii-annex-1-rubrics-21-29-2026-11-03/p-b963a884e940e8a68df37c88 (context), flemish-vlarem-ii-annex-1-rubrics-21-29-2026-11-03/p-e124f6fbafc4cc1bfc6c1c48 (cited), flemish-vlarem-ii-annex-1-rubrics-21-29-2026-11-03/p-e1d0984ef03388aff71f3eed (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-f20c8035eb958842753517a1 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-c85ce9b974f873c84cb0892e (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-05dcdc37b8350926846e49dd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000054","kind":"obligation","title":"VLAREM II art. 5.29.0.2 (classified metal installations, chapter 5.29): when dust-forming substances that could cause dust explosions are handled, the necessary provisions are taken to prevent explosions or limit their effects to the site boundary and to stop them spreading","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c05e259734733020e3ca5643","quote":"Bij de behandeling van stuivende stof­fen, die door hun aard, korrel­grootte of specifie­ke eigen­schappen aanleiding zouden kunnen geven tot stofex­plosies dienen de nodige voor­zieningen getrof­fen om het ontstaan van stofexplosies te verhinderen of de even­tuele gevolgen ervan te beperken tot de bedrijfs­grens, en de voortplanting ervan naar andere delen van de installatie te beletten."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6f775a7b1c80c98cd68b276e","versionStart":"2013-09-20","quote":"§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in subru-briek 20.2 en rubriek 29 van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-e951a97be96ae4f7da723a6b","versionStart":"2026-11-03","quote":"productie en omzetting van metalen"},{"id":"e4","sourceId":"flemish-vlarem-ii-annex-1-rubrics-21-29-2026-11-03","passageId":"p-e124f6fbafc4cc1bfc6c1c48","versionId":"1553168","versionStart":"2026-11-03","quote":"Het mechanisch, thermisch of fysisch bewerken van metaal, alsook het stralen met zand of andere producten, gekoppeld aan de uitvoering van eigenlijke bouw- of sloopwerken, is niet in deze rubriek ingedeeld."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-c85ce9b974f873c84cb0892e","quote":"5.29.0.2. (... - ...)"}],"actor":{"text":"Operator of a classified metal installation (subrubric 20.2 or rubric 29). The article names no addressee; the operator is inferred from the nature of VLAREM II operating conditions.","evidenceIds":["e1","e2"]},"action":{"text":"Take the necessary provisions to prevent dust explosions or to limit any effects to the site boundary, and to prevent them from spreading to other parts of the installation.","evidenceIds":["e1"]},"conditions":[{"text":"Chapter 5.29 (metals) applies to installations of subrubric 20.2 and rubric 29 of the classification list (art. 5.29.0.1 § 1, version from 20 September 2013). Subrubric 20.2 is the production and conversion of metals.","evidenceIds":["e2","e3"]},{"text":"Dust-forming substances are handled whose nature, grain size or specific properties could give rise to dust explosions.","evidenceIds":["e1"]}],"exceptions":[{"text":"Mechanical, thermal or physical working of metal, and blasting with sand or other products, tied to actual building or demolition works is not classified in rubric 29 (annex 1, version from 3 November 2026).","evidenceIds":["e4"]}],"timing":[{"text":"The archived Codex lists art. 5.29.0.2 as one version without a recorded start or end date ('(... - ...)'), still listed in the copy with the versions in force on 13 December 2026. The start date is unknown.","evidenceIds":["e1","e5"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (Flemish government decree of 1 June 1995). The text of art. 5.29.0.2 is identical in the archived copy with the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13). The Belgian Official Gazette text was not archived and not compared, so wording and dates rest on the publisher.","The article does not name the provisions to take. Rules on explosive atmospheres at work are separate and were not read. Other dust, such as wood dust in a joinery, is outside this chapter.","Existing installations: art. 3.2.1.2 § 3 (p-5b539a484b5d330c5db0b562) applies stricter rules of VLAREM II to installations with a running permit from 1 January 1996, and emission or construction standards for new installations from 1 January 1999 where no specific rule for existing installations exists. Whether an older permit still matters for a given installation is unknown.","LR5 improvement 2026-12-23 (after the independent review claude-20261223-rv18a): limited to chapter 5.29 (metals), wording corrected from a result to necessary provisions, exclusion for building and demolition works added, title and version note corrected.","The register link (water management and groundwater extraction) is inherited from the original research and does not describe this subject; no better register entry was chosen.","Research proposition only; empty arrays do not establish the absence of conditions. Whether an installation is classified, its permit conditions and later changes must be checked before use. Not legal advice and no executable rule."],"authorityType":"LEGISLATION"}
```

## lk-7016b71a-2f4a-42a2-af92-000000000061

- inputSha256: `d44829e7f60173c7d3613240de7ffb0722ef6aef525ec1071990a8652f3eab58`
- dependencyDigests: `{"lk-ba284db2-2b1b-4861-ab42-f38da7c49b13": "2d18630c545416fbf02d498cd29e3d0334f8163abf21bc68ecc6971dd6f9a07e"}`
- passages: flemish-vlarem-ii-1995/p-4d7bf5a75e041d09dcd648fc (context), flemish-vlarem-ii-1995/p-df29bf29e25eeb6d12211992 (cited), flemish-vlarem-ii-1995/p-94bed4ec810fb528563e5e73 (context), flemish-vlarem-ii-1995/p-d2b6ca071fde00c9550f4e97 (context), flemish-vlarem-ii-1995/p-ba284db22b1bb861fb42f38d (cited), flemish-vlarem-ii-1995/p-a7cb7e8966a0b862be6a544d (context), flemish-vlarem-ii-1995/p-b89ed2b8852b740d313b6ad0 (context), flemish-vlarem-ii-1995/p-8617d1a3faa56c4edddc22ce (cited), flemish-vlarem-ii-1995/p-65a4c9045315bd76ca7f1ca9 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-e9ce584ab38ebd8b05c81a6c (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-6e2ce7b76bd8a461dacf1ea1 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-250105fbd372b82b61d3b7f1 (context), flemish-vlarem-ii-1995/p-8f3d86b3f8a916990ed963d7 (context), flemish-vlarem-ii-1995/p-e6602274ca4bd4c996879389 (cited), flemish-vlarem-ii-1995/p-3308133f00125722077959d6 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-dc7b579358dae258c084c1e4 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-4d38640b17427e9fd6422636 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-2e998f5edcc1c6773802f5e1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000061","kind":"reference","title":"VLAREM II art. 4.7.0.2 (control of asbestos): four factors to take into account when the best available techniques requirement for the use of asbestos (art. 4.7.0.1 § 1) is applied to existing installations","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-df29bf29e25eeb6d12211992","quote":"Voor bestaande installaties dient bij de toepassing van de eis met betrekking tot het gebruik van de beste beschikbare technieken zoals gesteld in artikel 4.7.0.1. § 1, rekening gehouden met:\n1° de technische kenmerken van de inrichting;\n2° de gebruiksgraad en de residuele levensduur van de inrichting;\n3° de aard en het volume van de verontreinigende emissies van de inrichting;\n4° de wenselijkheid geen overmatige hoge kosten te veroorzaken voor de betrokken inrichting, met name rekening houdende met de economische situatie van de tot de betrokken categorie behorende ondernemingen."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ba284db22b1bb861fb42f38d","versionStart":"2009-03-01","quote":"Onverminderd de bepalingen terzake water-, bodem-, grondwater- en luchtverontreiniging en afvalstoffenbeheersing moeten overeenkomstig de Richtlijn 87/217/EEG bij het gebruik van asbest en werken met asbesthoudende produkten de nodige maatregelen getroffen om ervoor te zorgen dat emissies van asbest in het milieu en afvalstoffen van asbest voor zover dat met redelijke middelen mogelijk is aan de bron worden verminderd en voorko-men. Bij gebruik van asbest impliceren deze maatregelen dat gebruik wordt gemaakt van de beste beschikbare technieken, met inbegrip van recycling of behandeling waar zulks dienstig is."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8617d1a3faa56c4edddc22ce","quote":"HOOFDSTUK 4.7. BEHEERSING VAN ASBEST"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-6e2ce7b76bd8a461dacf1ea1","versionStart":"2026-12-12","quote":"- \"gebruik van asbest\": werkzaamheden waarbij per jaar een hoeveelheid van meer dan 100 kg ruwe asbest wordt behandeld en die betrekking hebben op:\na) de produktie van ruw asbest uit asbest-houdend gesteente met uitzondering van alle procédé's die rechtstreeks verbonden zijn met het winnen van het gesteente; en/of\nb) de vervaardiging en industriële afwerking van produkten die ruwe asbest bevatten, zoals asbestfrictiemateriaal, asbestfilters, asbestweefsels, asbestpapier en -karton, koppelings-, dichtings-, verpakkings- en verstevigingsmateriaal van asbest, vloerbedekkingen van asbest en asbesthoudende vulmiddelen;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e6602274ca4bd4c996879389","quote":"DEEL 4 ALGEMENE MILIEUVOORWAARDEN VOOR INGEDEELDE INRICHTINGEN"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-4d38640b17427e9fd6422636","quote":"4.7.0.2. (... - ...)"}],"actor":{"text":"Whoever applies the best available techniques requirement of art. 4.7.0.1 § 1 to an existing installation. The text is passive and names no addressee; that this is the authority or the operator is an inference.","evidenceIds":["e1"]},"action":{"text":"Take into account: 1° the technical characteristics of the installation; 2° its degree of use and remaining life; 3° the nature and volume of its polluting emissions; 4° the wish to avoid excessive costs for it, in particular given the economic situation of undertakings in the category concerned.","evidenceIds":["e1"]},"conditions":[{"text":"The factors concern only the requirement of art. 4.7.0.1 § 1 to use the best available techniques in the use of asbestos, in chapter 4.7 on the control of asbestos (version of art. 4.7.0.1 from 1 March 2009). They are not general factors for best available techniques.","evidenceIds":["e1","e2","e3"]},{"text":"'Use of asbestos' means activities that handle more than 100 kg of raw asbestos a year and concern the production of raw asbestos from ore or the manufacture and industrial finishing of products that contain raw asbestos (art. 1.1.2).","evidenceIds":["e4"]},{"text":"The installation is an existing one ('bestaande installaties'). Chapter 4.7 is in part 4, conditions for classified installations.","evidenceIds":["e1","e5"]}],"timing":[{"text":"The archived Codex lists art. 4.7.0.2 as one version without a recorded start or end date ('(... - ...)'), still listed in the copy with the versions in force on 13 December 2026. The start date is unknown.","evidenceIds":["e1","e6"]}],"quantities":[{"text":"Use of asbestos: more than 100 kg of raw asbestos a year (strict).","evidenceIds":["e4"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (Flemish government decree of 1 June 1995). The text of art. 4.7.0.2 is identical in the archived copy with the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13). The Belgian Official Gazette text was not archived and not compared, so wording and dates rest on the publisher.","Demolition and removal of asbestos-containing materials count as 'work with asbestos-containing products' in art. 1.1.2, not as 'use of asbestos', so the best available techniques sentence that these factors serve does not reach them by its wording.","Art. 4.7.0.2 speaks of 'bestaande installaties'; art. 1.1.2 defines 'bestaande ingedeelde inrichting' (p-9cc7bd580decffd86f33ddef in the copy of 13 December 2026). That both terms mean the same is probable but not stated.","Asbestos bans under other federal and European rules were not read; whether any such use is still lawful is outside this record.","LR5 improvement 2026-12-23 (after the independent review claude-20261223-rv18a): limited to the asbestos requirement and existing classified installations, definition of 'use of asbestos' added, actor marked as inferred, title and version note corrected.","The register link (water management and groundwater extraction) is inherited from the original research and does not describe this subject; no better register entry was chosen.","Research proposition only; empty arrays do not establish the absence of conditions. Whether an installation is classified, its permit conditions and later changes must be checked before use. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"DEPENDS_ON","target":"lk-ba284db2-2b1b-4861-ab42-f38da7c49b13","evidenceIds":["e2"],"note":"Art. 4.7.0.1 § 1, whose best available techniques requirement these factors qualify, is the subject of the target."}]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000065

- inputSha256: `d251a35b7e9cdcafb81d2049581b8e4254eb8f554483b29a9f4eb13aa921134a`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-dbb91123f49de3b3af9b78c6 (context), flemish-vlarem-ii-1995/p-6b41eed069b5a47e27bb2daf (cited), flemish-vlarem-ii-1995/p-65b8aee2c5415ac26efb8617 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-66200e048a640e2254cbcc43 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-77c33c10ba9f06c961dc6a53 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-ee58551e5493dd62c3d3d24c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000065","kind":"exception","title":"VLAREM II art. 5.4.1.1: chapter 5.4 (coatings, dyes and pigments; rubrics 4 and 21) does not apply to drying equipment that is an integral part of the spray booth, serves only to activate drying and keeps the object at or below 100 °C","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6b41eed069b5a47e27bb2daf","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in de rubrieken 4 en 21 van de indelingslijst, zoals nader gepreciseerd in de hierna volgende afdelingen. De bepalingen van dit hoofdstuk zijn niet van toepassing op de drooginstallaties die een integrerend deel uitmaken van de spuitcabine met als enig doel het drogingsproces te activeren en waarvan de objecttemperatuur de 100°C niet overschrijdt."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-77c33c10ba9f06c961dc6a53","quote":"5.4.1.1. (... - ...)"}],"actor":{"text":"Operator of an installation of rubric 4 or 21 with a spray booth. The article names no addressee; the operator is inferred.","evidenceIds":["e1"]},"action":{"text":"The provisions of chapter 5.4 of VLAREM II do not apply to the drying equipment that meets all three conditions. The exception covers only that drying equipment.","evidenceIds":["e1"]},"conditions":[{"text":"The drying equipment is an integral part of the spray booth.","evidenceIds":["e1"]},{"text":"Its only purpose is to activate the drying process.","evidenceIds":["e1"]},{"text":"The object temperature does not exceed 100 °C.","evidenceIds":["e1"]},{"text":"The three conditions are cumulative. Without the exception, chapter 5.4 applies to installations of rubrics 4 and 21 of the classification list, as specified in its sections.","evidenceIds":["e1"]}],"timing":[{"text":"The archived Codex lists art. 5.4.1.1 as one version without a recorded start or end date ('(... - ...)'), still listed in the copy with the versions in force on 13 December 2026. The start date is unknown.","evidenceIds":["e1","e2"]}],"quantities":[{"text":"Object temperature: at most 100 °C (inclusive maximum).","evidenceIds":["e1"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (Flemish government decree of 1 June 1995). The text of art. 5.4.1.1 is identical in the archived copy with the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13). The Belgian Official Gazette text was not archived and not compared, so wording and dates rest on the publisher.","The spray booth itself is not named in the exception, so it stays under chapter 5.4 if it is part of an installation of rubric 4 or 21. Other parts of VLAREM II are not switched off for the drying equipment.","'Object temperature' is not defined in the article; it is read as the temperature of the object being dried.","LR5 improvement 2026-12-23 (after the independent review claude-20261223-rv18a): chapter, excluded equipment, three cumulative conditions and the 100 °C limit stated; title and version note corrected.","The register link (water management and groundwater extraction) is inherited from the original research and does not describe this subject; no better register entry was chosen.","Research proposition only; empty arrays do not establish the absence of conditions. Whether an installation is classified, its permit conditions and later changes must be checked before use. Not legal advice and no executable rule."],"authorityType":"LEGISLATION"}
```

## lk-7016b71a-2f4a-42a2-af92-000000000071

- inputSha256: `0e4b9747d21234a8b72a7be73ec548805db875baadcd53d0ae784e17a31afa16`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-ba11f56aec238238b457aeb8 (context), flemish-vlarem-ii-1995/p-1bf5e024841236a2a25747f7 (cited), flemish-vlarem-ii-1995/p-454f1418c0b7bd43c8494a72 (cited), flemish-vlarem-ii-1995/p-7f587e773f780f5c9fe9d66f (context), flemish-vlarem-ii-1995/p-f3480a381e2960978446f584 (cited), flemish-vlarem-ii-1995/p-a376648d0ab0d76ba372635d (context), flemish-vlarem-ii-1995/p-7154dd605119aa7d0498048c (context), flemish-vlarem-ii-1995/p-522dacacc5141a0894b839f1 (cited), flemish-vlarem-ii-1995/p-bff240903245902c40108b56 (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-b69f0973f014722afc544290 (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-1da3ef29fe149a95025b832b (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-628a88590184136c92f453f6 (context), flemish-vlarem-ii-1995/p-637a1a9ef5859b06378deeb3 (context), flemish-vlarem-ii-1995/p-e2901c5de158e68d05139612 (cited), flemish-vlarem-ii-1995/p-ea26e5b91cc1b5abae5f619b (cited), flemish-vlarem-ii-1995/p-10aaa2c61c4bdef3aaa03ef6 (cited), flemish-vlarem-ii-1995/p-8d0ffaeaf86966438f146ba1 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-b9250e64cd084b951f8e0775 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-12b7640fec58a742f7080d15 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-054c6bfc59de173dcc4aaa1d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000071","kind":"definition","title":"VLAREM II art. 5.16.4.3.1 §§ 1 and 2 (filling centres for movable LPG containers): the filling post is the space less than 3 m from the ends of the pipes or filling hoses in all their possible positions, without the part behind a solid wall 2.50 m high","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1bf5e024841236a2a25747f7","quote":"§ 1. Voor de toepassing van de hierna volgende voorwaarden wordt aangenomen dat de vulpost begrensd is door de ruimte, bepaald door het geheel der punten die op minder dan 3 m van het uiteinde van de buisleidingen of de vulslangen, in al hun mogelijke standen, gelegen zijn."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f3480a381e2960978446f584","quote":"De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in subru-briek 16.4 van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-522dacacc5141a0894b839f1","quote":"Subafdeling 5.16.4.3. [Vulcentra voor verplaatsbare recipiënten die vloeibaar gemaakte petroleumgassen bevatten (verv. BVR 23 december 2011, art. 83, I: 31 maart 2012)]"},{"id":"e4","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-1da3ef29fe149a95025b832b","versionId":"1553166","versionStart":"2026-11-03","quote":"inrichtingen voor het niet-huishoudelijk vullen van verplaatsbare recipiënten en voor de bevoorrading van motorvoertuigen, met uitzondering van de inrichtingen, vermeld in rubriek 16.9, met:"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bff240903245902c40108b56","quote":"[Subafdeling 5.16.4.4. Bevoorradingsstations van motorvoertuigen met lpg (verv. BVR 16 mei 2014, art. 215, I: 4 oktober 2014)]"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ea26e5b91cc1b5abae5f619b","quote":"§ 4. De plaatsen voor het ontgassen van de recipinten en andere bijzondere werken waardoor gassen kunnen vrijkomen, vergroot met een veiligheidszone van 3 m breedte, zijn aan dezelfde voorwaarden onderworpen als deze betreffende de vulposten.\nIn geval deze werken in een lokaal worden uitgevoerd dan is het geheel van het lokaal aan dezelfde voorwaarden onder-worpen als de vulposten."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-10aaa2c61c4bdef3aaa03ef6","quote":"§ 5. De plaatsen waar de pompen, compressoren, verschillende toestellen en onderdelen zijn opgesteld, zijn aan dezelfde voorwaarden onderworpen als deze betreffende de vulposten.\nIn geval deze elementen in een lokaal zijn ingericht, dan is het geheel van het lokaal aan dezelfde voorwaarden onderworpen als de vulposten.\nIndien deze elementen in open lucht zijn opgesteld, dan zijn deze voorschriften van toepassing in de ruimte begrensd door het geheel van punten gelegen op 1,50 m van deze elementen en van ieder punt waar een ontsnapping van gas te vrezen is."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e2901c5de158e68d05139612","quote":"§ 3. Indien de vulinstallatie is ondergebracht onder een afdak, al of niet met een muur aan een enkele zijde, dan wordt deze vulinstallatie beschouwd als een vulpost in open lucht."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-454f1418c0b7bd43c8494a72","quote":"§ 2. Het gedeelte van de in § 1 bepaalde ruimte, dat van de rest van deze ruimte, welke de vulinstallaties omvat, ge-scheiden is door een volle muur van 2,50 m hoogte, maakt geen deel uit van de vulpost."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f3480a381e2960978446f584","quote":"Deze bepalingen zijn niet van toepassing op het laden en lossen van tankwagens, tankwagons en laadketels."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-12b7640fec58a742f7080d15","quote":"5.16.4.3.1. (... - ...)"}],"actor":{"text":"Operator of a filling centre for movable containers holding liquefied petroleum gases (subsection 5.16.4.3, installations of subrubric 16.4). The article names no addressee; the operator is inferred from the nature of VLAREM II operating conditions.","evidenceIds":["e1","e2","e3"]},"action":{"text":"For the conditions that follow in the subsection, treat as the filling post (vulpost) the space of all points less than 3 m from the end of the pipes or of the filling hoses, in all their possible positions.","evidenceIds":["e1"]},"conditions":[{"text":"Section 5.16.4 applies to installations of subrubric 16.4: non-domestic filling of movable containers and supply of motor vehicles, except installations of rubric 16.9.","evidenceIds":["e2","e4"]},{"text":"The rule is in subsection 5.16.4.3, filling centres for movable containers that hold liquefied petroleum gases. Stations that supply motor vehicles with LPG have their own subsection 5.16.4.4.","evidenceIds":["e3","e5"]},{"text":"The same conditions apply to: places for degassing containers and for other special work that can release gas, enlarged by a safety zone 3 m wide, and the whole room if that work is done indoors (§ 4); places with pumps, compressors, devices and parts, the whole room if they are indoors and, in the open air, the space within 1.50 m of them and of every point where gas may escape (§ 5). These places are not themselves part of the filling post as defined in § 1.","evidenceIds":["e6","e7"]},{"text":"A filling installation under a canopy, with or without a wall on a single side, counts as a filling post in the open air (§ 3).","evidenceIds":["e8"]}],"exceptions":[{"text":"The part of that space that is separated by a solid wall 2.50 m high from the rest of the space, which contains the filling installations, is not part of the filling post (§ 2).","evidenceIds":["e9"]},{"text":"Section 5.16.4 does not apply to the loading and unloading of tank trucks, tank wagons and tank containers (art. 5.16.4.1.1).","evidenceIds":["e10"]}],"timing":[{"text":"The archived Codex lists art. 5.16.4.3.1 as one version without a recorded start or end date ('(... - ...)'), still listed in the copy with the versions in force on 13 December 2026. The start date is unknown.","evidenceIds":["e1","e11"]}],"quantities":[{"text":"Less than 3 m from the end of the pipes or filling hoses (strict: a point at exactly 3 m is outside).","evidenceIds":["e1"]},{"text":"Separating wall 2.50 m high; the text does not say 'at least'.","evidenceIds":["e9"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (Flemish government decree of 1 June 1995). The text of art. 5.16.4.3.1 is identical in the archived copy with the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13). The Belgian Official Gazette text was not archived and not compared, so wording and dates rest on the publisher.","Subsection 5.16.4.4 (LPG stations for motor vehicles) sets its own zones and was not used here.","LR5 improvement 2026-12-23 (after the independent review claude-20261223-rv18a): the 3 m distance, the § 2 exception, the subsection scope and §§ 3 to 5 added; 'filling station' corrected to 'filling post'; title and version note corrected.","The register link (water management and groundwater extraction) is inherited from the original research and does not describe this subject; no better register entry was chosen.","Research proposition only; empty arrays do not establish the absence of conditions. Whether an installation is classified, its permit conditions and later changes must be checked before use. Not legal advice and no executable rule."],"authorityType":"LEGISLATION"}
```

## lk-7016b71a-2f4a-42a2-af92-000000000072

- inputSha256: `3796c1c801107a93ab70a5489e69dd015b5b60e781afa243e22926dc4f3d98ac`
- dependencyDigests: `{"lk-7016b71a-2f4a-42a2-af92-000000000071": "0e4b9747d21234a8b72a7be73ec548805db875baadcd53d0ae784e17a31afa16"}`
- passages: flemish-vlarem-ii-1995/p-f0fa412639a6518aa9b7725f (context), flemish-vlarem-ii-1995/p-341271ee897eb3b3c7221689 (cited), flemish-vlarem-ii-1995/p-b284926b546801ce1f27dda8 (context), flemish-vlarem-ii-1995/p-7f587e773f780f5c9fe9d66f (context), flemish-vlarem-ii-1995/p-f3480a381e2960978446f584 (cited), flemish-vlarem-ii-1995/p-a376648d0ab0d76ba372635d (context), flemish-vlarem-ii-1995/p-7154dd605119aa7d0498048c (context), flemish-vlarem-ii-1995/p-522dacacc5141a0894b839f1 (cited), flemish-vlarem-ii-1995/p-bff240903245902c40108b56 (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-b69f0973f014722afc544290 (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-1da3ef29fe149a95025b832b (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-628a88590184136c92f453f6 (context), flemish-vlarem-ii-1995/p-637a1a9ef5859b06378deeb3 (context), flemish-vlarem-ii-1995/p-ba11f56aec238238b457aeb8 (context), flemish-vlarem-ii-1995/p-1bf5e024841236a2a25747f7 (cited), flemish-vlarem-ii-1995/p-454f1418c0b7bd43c8494a72 (cited), flemish-vlarem-ii-1995/p-e2901c5de158e68d05139612 (context), flemish-vlarem-ii-1995/p-ea26e5b91cc1b5abae5f619b (cited), flemish-vlarem-ii-1995/p-10aaa2c61c4bdef3aaa03ef6 (cited), flemish-vlarem-ii-1995/p-8d0ffaeaf86966438f146ba1 (context), flemish-vlarem-ii-1995/p-1ed03c5cc9766e97797175b3 (cited), flemish-vlarem-ii-1995/p-141d075708fe6a7a8c356640 (context), flemish-vlarem-ii-1995/p-b62049e0be772a31f9ba7d97 (context), flemish-vlarem-ii-1995/p-d29f503520e3f72ef8464995 (cited), flemish-vlarem-ii-1995/p-b0690e7a52b18834fcf84a8f (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-b9250e64cd084b951f8e0775 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-12b7640fec58a742f7080d15 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-054c6bfc59de173dcc4aaa1d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000072","kind":"obligation","title":"VLAREM II art. 5.16.4.3.2 § 3 (filling centres for movable LPG containers): the filling post lies at least 3 m from every place that is not subject to the ban on open fire","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-341271ee897eb3b3c7221689","quote":"§ 3. De vulpost dient daarenboven te zijn gelegen op minimum 3 m van alle plaatsen die niet onderworpen zijn aan het open vuurverbod."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f3480a381e2960978446f584","quote":"De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in subru-briek 16.4 van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-522dacacc5141a0894b839f1","quote":"Subafdeling 5.16.4.3. [Vulcentra voor verplaatsbare recipiënten die vloeibaar gemaakte petroleumgassen bevatten (verv. BVR 23 december 2011, art. 83, I: 31 maart 2012)]"},{"id":"e4","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-1da3ef29fe149a95025b832b","versionId":"1553166","versionStart":"2026-11-03","quote":"inrichtingen voor het niet-huishoudelijk vullen van verplaatsbare recipiënten en voor de bevoorrading van motorvoertuigen, met uitzondering van de inrichtingen, vermeld in rubriek 16.9, met:"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bff240903245902c40108b56","quote":"[Subafdeling 5.16.4.4. Bevoorradingsstations van motorvoertuigen met lpg (verv. BVR 16 mei 2014, art. 215, I: 4 oktober 2014)]"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1bf5e024841236a2a25747f7","quote":"§ 1. Voor de toepassing van de hierna volgende voorwaarden wordt aangenomen dat de vulpost begrensd is door de ruimte, bepaald door het geheel der punten die op minder dan 3 m van het uiteinde van de buisleidingen of de vulslangen, in al hun mogelijke standen, gelegen zijn."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-454f1418c0b7bd43c8494a72","quote":"§ 2. Het gedeelte van de in § 1 bepaalde ruimte, dat van de rest van deze ruimte, welke de vulinstallaties omvat, ge-scheiden is door een volle muur van 2,50 m hoogte, maakt geen deel uit van de vulpost."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ea26e5b91cc1b5abae5f619b","quote":"§ 4. De plaatsen voor het ontgassen van de recipinten en andere bijzondere werken waardoor gassen kunnen vrijkomen, vergroot met een veiligheidszone van 3 m breedte, zijn aan dezelfde voorwaarden onderworpen als deze betreffende de vulposten.\nIn geval deze werken in een lokaal worden uitgevoerd dan is het geheel van het lokaal aan dezelfde voorwaarden onder-worpen als de vulposten."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-10aaa2c61c4bdef3aaa03ef6","quote":"§ 5. De plaatsen waar de pompen, compressoren, verschillende toestellen en onderdelen zijn opgesteld, zijn aan dezelfde voorwaarden onderworpen als deze betreffende de vulposten.\nIn geval deze elementen in een lokaal zijn ingericht, dan is het geheel van het lokaal aan dezelfde voorwaarden onderworpen als de vulposten.\nIndien deze elementen in open lucht zijn opgesteld, dan zijn deze voorschriften van toepassing in de ruimte begrensd door het geheel van punten gelegen op 1,50 m van deze elementen en van ieder punt waar een ontsnapping van gas te vrezen is."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1ed03c5cc9766e97797175b3","quote":"§ 1. De vulposten en andere ruimten bedoeld in artikel 5.16.4.3.1., dienen omringd door een stevige en onbrandbare omheining van ten minste 2,50 m hoogte. In de zone binnen deze omheining is het verboden te roken en met gloeiende voorwerpen binnen te dringen, vuur te maken, er hout, schaafkrullen en andere gemakkelijk brandbare stoffen gedroogd gras inbegrepen te laten liggen."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d29f503520e3f72ef8464995","quote":"§ 6. Het is verboden te roken of onbeschermd vuur te maken op minder dan 5 m afstand van de vulin­stalla­tie."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f3480a381e2960978446f584","quote":"Deze bepalingen zijn niet van toepassing op het laden en lossen van tankwagens, tankwagons en laadketels."},{"id":"e13","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-12b7640fec58a742f7080d15","quote":"5.16.4.3.2. (... - ...)"}],"actor":{"text":"Operator of a filling centre for movable containers holding liquefied petroleum gases (subsection 5.16.4.3, installations of subrubric 16.4). § 3 names no addressee; the operator is inferred from the nature of VLAREM II operating conditions.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Place the filling post at least 3 m from all places that are not subject to the ban on open fire, in addition to the distances of § 2.","evidenceIds":["e1"]},"conditions":[{"text":"Section 5.16.4 applies to installations of subrubric 16.4: non-domestic filling of movable containers and supply of motor vehicles, except installations of rubric 16.9.","evidenceIds":["e2","e4"]},{"text":"The rule is in subsection 5.16.4.3, filling centres for movable containers that hold liquefied petroleum gases. Stations that supply motor vehicles with LPG have their own subsection 5.16.4.4.","evidenceIds":["e3","e5"]},{"text":"The filling post (vulpost) is the space of all points less than 3 m from the ends of the pipes or filling hoses in all their possible positions, without the part separated by a solid wall 2.50 m high from the rest of the space that contains the filling installations (art. 5.16.4.3.1 §§ 1 and 2). It is not the whole filling centre.","evidenceIds":["e6","e7"]},{"text":"The same conditions apply to: places for degassing containers and for other special work that can release gas, enlarged by a safety zone 3 m wide, and the whole room if that work is done indoors (§ 4); places with pumps, compressors, devices and parts, the whole room if they are indoors and, in the open air, the space within 1.50 m of them and of every point where gas may escape (§ 5). The distance is therefore also kept from those places.","evidenceIds":["e8","e9"]},{"text":"The article does not define the places under the ban on open fire. Art. 5.16.4.3.3 § 1 prohibits making fire within the enclosure, and art. 5.16.4.3.7 § 6 prohibits smoking and unprotected fire less than 5 m from the filling installation.","evidenceIds":["e10","e11"]}],"exceptions":[{"text":"Section 5.16.4 does not apply to the loading and unloading of tank trucks, tank wagons and tank containers (art. 5.16.4.1.1).","evidenceIds":["e12"]}],"timing":[{"text":"The archived Codex lists art. 5.16.4.3.2 as one version without a recorded start or end date ('(... - ...)'), still listed in the copy with the versions in force on 13 December 2026. The start date is unknown.","evidenceIds":["e1","e13"]}],"quantities":[{"text":"At least 3 m (inclusive minimum).","evidenceIds":["e1"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (Flemish government decree of 1 June 1995). The text of art. 5.16.4.3.2 is identical in the archived copy with the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13). The Belgian Official Gazette text was not archived and not compared, so wording and dates rest on the publisher.","'Daarenboven' (moreover) makes this distance additional to art. 5.16.4.3.2 § 2: lk-7016b71a-2f4a-42a2-af92-000000000023.","That arts. 5.16.4.3.3 § 1 and 5.16.4.3.7 § 6 delimit the 'open vuurverbod' of this paragraph is an inference; § 3 does not refer to them.","Open point for existing installations: art. 3.2.1.1 (p-c838b76466f43dc529bb350a) disapplies siting rules ('inplantingsregels') where they would prevent the acquired right to operate. The archived text does not settle whether this distance is such a siting rule.","Existing installations: art. 3.2.1.2 § 3 (p-5b539a484b5d330c5db0b562) applies stricter rules of VLAREM II to installations with a running permit from 1 January 1996, and emission or construction standards for new installations from 1 January 1999 where no specific rule for existing installations exists. Whether an older permit still matters for a given installation is unknown.","LR5 improvement 2026-12-23 (after the independent review claude-20261223-rv18a): the 3 m distance, the additional character, the open-fire rules, the subsection scope and the filling-post definition added; title and version note corrected.","The register link (water management and groundwater extraction) is inherited from the original research and does not describe this subject; no better register entry was chosen.","Research proposition only; empty arrays do not establish the absence of conditions. Whether an installation is classified, its permit conditions and later changes must be checked before use. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"DEPENDS_ON","target":"lk-7016b71a-2f4a-42a2-af92-000000000071","evidenceIds":["e6","e7"],"note":"The rule uses the term filling post (vulpost), which art. 5.16.4.3.1 §§ 1 and 2 delimit in the target."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-9c51ab8e48cb5b0274cd3b25 (context by lk-7016b71a-2f4a-42a2-af92-000000000017)

```text
§ 2. De volle vloeren van een stal zijn uitgevoerd in verhard materiaal. Ze moeten mestdicht zijn. Indien nodig dient de mestdichtheid verzekerd te worden door een mestbestendige afdichtingslaag. Deze vloeren hellen af teneinde een gemakkelijke afvoer van mest, mengmest of spoelwaters te verzekeren.
```

### flemish-vlarem-ii-1995 p-d728504d920e414c530ce438 (cited by lk-7016b71a-2f4a-42a2-af92-000000000017)

```text
§ 3. Het is verboden vloeren van stallen, mestkanalen en mestkelders te voorzien van overstorten of afleidingskanalen naar een oppervlaktewater, een openbare riolering, een kunstmatige afvoerweg voor regenwater of naar een verliesput.
```

### flemish-vlarem-ii-1995 p-8f7659222d660eee30a6ba1c (context by lk-7016b71a-2f4a-42a2-af92-000000000017)

```text
ART. 5.9.2.4. (vanaf )
```

### flemish-vlarem-ii-1995 p-149e0225adb13bd1ac71d973 (context by lk-7016b71a-2f4a-42a2-af92-000000000017)

```text
§ 8. In de gevallen waarin de overwogen maatregelen op techni­sche gronden niet overeenstemmen met de beste beschikbare technieken dient voorafgaan­delijk een toelating tot afwij­king van de bepa­lingen van § 7 over­eenkomstig het bepaal­de in hoofdstuk 1.2. van dit besluit bekomen. Onge­acht de gekozen metho­de en voordat de toelating tot afwijking respec­tievelijk de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit ­wordt ver­leend, wordt de recht­vaar­diging van deze gron­den, via de geëigende kana­len aan de EU-Commis­sie medege­deeld.
```

### flemish-vlarem-ii-1995 p-e441ea997c66d07e30e989d8 (cited by lk-7016b71a-2f4a-42a2-af92-000000000017)

```text
ART. 5.9.1.1. (vanaf 2022-11-26)
De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in de sub-rubrieken 9.1, 9.2, 9.3, 9.4, 9.5, 9.6, 9.7, 9.8 en 9.9 van de indelingslijst alsmede op de opslagplaatsen van dierlijke mest bedoeld in subrubriek 28.2 van de indelingslijst die zijn gehecht aan voormelde inrichtingen.
```

### flemish-vlarem-ii-1995 p-7bbafd93063866bf37a58586 (context by lk-7016b71a-2f4a-42a2-af92-000000000017)

```text
ART 5.9.11.3. (vanaf 2022-11-26)
Het gebruik van bedrijfseigen kippenmest als brandstof is toegestaan als aan de bepalingen uit de EU-Verordening nr. 592/2014 is voldaan en de vrijkomende energie steeds nuttig kan worden toegepast. In afwijking van artikel 5.9.11.2 dient niet voldaan te worden aan de bepalingen vermeld in artikel 5.28.3.5.1.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-fce077407baa88e74a356b08 (context by lk-7016b71a-2f4a-42a2-af92-000000000017)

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

### flemish-vlarem-ii-1995-codex-2026-12-13 p-0d72c7e08c0708f8aa9ff89c (cited by lk-7016b71a-2f4a-42a2-af92-000000000017)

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

### flemish-vlarem-ii-1995-codex-2026-12-13 p-b71f7b37dbcf6dd2d5f21a8f (context by lk-7016b71a-2f4a-42a2-af92-000000000017)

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

### flemish-vlarem-ii-1995 p-f0205d4e3a8188f227d0ee04 (context by lk-7016b71a-2f4a-42a2-af92-000000000017)

```text
Voor nieuwe systemen, die niet in deze tabel voor­ko­men, kan de aanvra­ger, steunend op een gelijk­waar­dige benadering als deze van voormelde tabel, een gemoti­veerd voorstel doen van bepa­ling van het aan­tal pun­ten. Dit voorstel kan gevoegd worden, hetzij bij het dossier voor een omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, hetzij bij een afwij­kingsaan­vraag op bepalin­gen van dit reglement.
```

### flemish-vlarem-ii-1995 p-177ef3b38459a606f3451472 (cited by lk-7016b71a-2f4a-42a2-af92-000000000017)

```text
ART. 5.9.10.1. (vanaf 2017-02-23)
Onverminderd de in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit opgelegde voorwaarden dienen de bestaande stallen en mestopslagplaatsen binnen een termijn van 1 jaar vanaf de datum van inwerkingtreding van dit besluit te voldoen aan de voorwaarden bepaald in artikel 5.9.2.1., § 3, 5.9.2.2. § 1, 2 en 4 en 5.9.2.3., § 1 en in de afdelingen 5.9.7. tot en met 5.9.9. van dit besluit.
```

### flemish-vlarem-ii-1995 p-d9bd884cb76ac9a5eb268ef8 (context by lk-7016b71a-2f4a-42a2-af92-000000000017)

```text
ART. 5.9.12.2. (vanaf 2017-02-23)
De inrichting is voorzien van een omheining die de dieren belet te ontsnappen. Aan de zijkanten die uitgeven op andermans woning en op de openbare weg, moet die omheining uit ondoorzichtige elementen met een minimale hoogte van twee meter bestaan. Er moet in een afsluitpoort voorzien worden zodat onbevoegden geen toegang hebben.
De hokken moeten een afdoende geluidsisolatie hebben en rond de hokken en de speelweiden moet er een beplanting worden aangebracht zodat de dieren niet gestoord worden door de omgeving.
Het is verboden inrichtingen waarin meer dan tien honden worden gehouden te exploiteren die geheel gelegen zijn in een woongebied, ander dan een woongebied met een landelijk karakter, of in een woonuitbreidingsgebied.
Alle rustverstorende activiteiten zijn verboden tussen 22 en 7 uur.
De honden worden tussen 22 en 7 uur binnengehouden, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
Kadavers van honden moeten door een destructiebedrijf verwijderd worden. In afwachting van ophaling worden ze in een gesloten recipiënt bewaard.
```

### flemish-vlarem-ii-1995 p-7f587e773f780f5c9fe9d66f (context by lk-7016b71a-2f4a-42a2-af92-000000000019, lk-7016b71a-2f4a-42a2-af92-000000000022, lk-7016b71a-2f4a-42a2-af92-000000000023, lk-7016b71a-2f4a-42a2-af92-000000000071, lk-7016b71a-2f4a-42a2-af92-000000000072)

```text
ART. 5.16.3.1. (vanaf )
De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in de subrubriek 16.3 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-f3480a381e2960978446f584 (cited by lk-7016b71a-2f4a-42a2-af92-000000000019, lk-7016b71a-2f4a-42a2-af92-000000000022, lk-7016b71a-2f4a-42a2-af92-000000000023, lk-7016b71a-2f4a-42a2-af92-000000000071, lk-7016b71a-2f4a-42a2-af92-000000000072)

```text
ART. 5.16.4.1.1. (vanaf )
De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in subru-briek 16.4 van de indelingslijst.
Deze bepalingen zijn niet van toepassing op het laden en lossen van tankwagens, tankwagons en laadketels.
```

### flemish-vlarem-ii-1995 p-a376648d0ab0d76ba372635d (context by lk-7016b71a-2f4a-42a2-af92-000000000019, lk-7016b71a-2f4a-42a2-af92-000000000022, lk-7016b71a-2f4a-42a2-af92-000000000023, lk-7016b71a-2f4a-42a2-af92-000000000071, lk-7016b71a-2f4a-42a2-af92-000000000072)

```text
ART. 5.16.4.2.1. (vanaf )
Het is verboden verplaatsbare recipinten gevuld of bestemd om gevuld te worden met samengeperste, vloeibaar gemaakte of in oplossing gehouden gassen:
1° boven de toegelaten lading te vullen;
2° te vullen die niet beantwoorden aan de op deze recipiënten toepasselijke produktvoorschriften.
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-b69f0973f014722afc544290 (context by lk-7016b71a-2f4a-42a2-af92-000000000019, lk-7016b71a-2f4a-42a2-af92-000000000022, lk-7016b71a-2f4a-42a2-af92-000000000023, lk-7016b71a-2f4a-42a2-af92-000000000071, lk-7016b71a-2f4a-42a2-af92-000000000072)

```text
16. | Behandelen van gassen
16.1 | de productie (met inbegrip van de gasraffinage) of omzetting van gassen, cokesgas uitgezonderd:
16.1 | 1° gasraffinaderijen | | | | | | 1 | M,X | A | M1 | O,S
16.1 | 2° de productie van waterstof door elektrolyse met een productiecapaciteit van: a) tot en met 1 ton per dag b) meer dan 1 ton per dag tot en met 10 ton per dag c) meer dan 10 ton per dag tot en met 50 ton per dag d) meer dan 50 ton per dag
16.1 | 2° de productie van waterstof door elektrolyse met een productiecapaciteit van: a) tot en met 1 ton per dag b) meer dan 1 ton per dag tot en met 10 ton per dag c) meer dan 10 ton per dag tot en met 50 ton per dag d) meer dan 50 ton per dag | | | | | | 3
16.1 | 2° de productie van waterstof door elektrolyse met een productiecapaciteit van: a) tot en met 1 ton per dag b) meer dan 1 ton per dag tot en met 10 ton per dag c) meer dan 10 ton per dag tot en met 50 ton per dag d) meer dan 50 ton per dag | | | | | | 2
16.1 | 2° de productie van waterstof door elektrolyse met een productiecapaciteit van: a) tot en met 1 ton per dag b) meer dan 1 ton per dag tot en met 10 ton per dag c) meer dan 10 ton per dag tot en met 50 ton per dag d) meer dan 50 ton per dag | | | | | | 1 | | B | M2
16.1 | 2° de productie van waterstof door elektrolyse met een productiecapaciteit van: a) tot en met 1 ton per dag b) meer dan 1 ton per dag tot en met 10 ton per dag c) meer dan 10 ton per dag tot en met 50 ton per dag d) meer dan 50 ton per dag | | | | | | 1 | M,X | A | M1 | O,S
16.1 | 3° overige, met een productiecapaciteit van: a) 1 Nm3/h tot en met 10 Nm3/h b) meer dan 10 Nm3/h tot en met 100 Nm3/h c) meer dan 100 Nm3/h
16.1 | 3° overige, met een productiecapaciteit van: a) 1 Nm3/h tot en met 10 Nm3/h b) meer dan 10 Nm3/h tot en met 100 Nm3/h c) meer dan 100 Nm3/h | | | | | | 3
16.1 | 3° overige, met een productiecapaciteit van: a) 1 Nm3/h tot en met 10 Nm3/h b) meer dan 10 Nm3/h tot en met 100 Nm3/h c) meer dan 100 Nm3/h | | | | | | 2
16.1 | 3° overige, met een productiecapaciteit van: a) 1 Nm3/h tot en met 10 Nm3/h b) meer dan 10 Nm3/h tot en met 100 Nm3/h c) meer dan 100 Nm3/h | | | | | | 1 | | A | M2 | B
16.2. | Inrichtingen voor het niet-huishoudelijk scheiden, langs fysische weg, cokesgas uitgezonderd, van: | | | | | | 1 | | A | P
16.2. | Uitzondering: membraanstikstofgeneratoren en membraanfilters voor het vullen van banden en voor laboratoriumtoepassingen Opmerking: Onder "gekenmerkt door het gevarenpictogram" wordt verstaan: het voorkomen van een of meerdere van de gevarenpictogrammen GH501 tot en met GH509, als etiketteringselement op het etiket, of het voorkomen van een of meerdere van de gevarenpictogrammen GH501 tot en met GH509, als etiketteringselement in hoofdstuk 2 van het veiligheidsinformatiebeleid
16.2. | 1° gassen op basis van de etikettering niet gekenmerkt door een gevarenpictogram GH504 | | | | | | 3
16.2. | 2° andere gassen dan vermeld in punt 1° en punt 3° | | | | | | 2
16.2. | 3° Gassen op basis van de etikettering gekenmerkt door het gevarenpictogram GH502 of GH506 | | | | | | 1 | | A | M2
16.3. | Inrichtingen voor het fysisch behandelen van gassen (samenpersen - ontspannen): Uitzondering: luchtcompressoren tijdelijk ingezet bij wegenis-, bouw- en sloopactiviteiten zijn niet ingedeeld;
16.3. | 1° Koelinstallaties, warmtepompen en airconditioninginstallaties, met een gezamenlijke hoeveelheid van meer dan 2000 ton CO2-equivalent | | | | | | 1
16.3. | 2° Koelinstallaties, luchtcompressoren, warmtepompen, airconditioninginstallaties, en andere installaties voor het fysisch behandelen van gassen, met uitzondering van inrichtingen die ingedeeld zijn in rubriek 16.9, c), met een geïnstalleerde totale drijfkracht van:
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-1da3ef29fe149a95025b832b (cited by lk-7016b71a-2f4a-42a2-af92-000000000019, lk-7016b71a-2f4a-42a2-af92-000000000022, lk-7016b71a-2f4a-42a2-af92-000000000023, lk-7016b71a-2f4a-42a2-af92-000000000071, lk-7016b71a-2f4a-42a2-af92-000000000072)

```text
16.3. | | | | a) 5 kW tot en met 200 kW | | | 3
16.3. | | | | b) meer dan 200 kW | | | 2 | T
16.3. | 3° Installaties voor de vloeibaarmaking van koolstofdioxide, inclusief bijhorende installaties voor de zuivering van koolstofdioxide, voor het vervoer van koolstofdioxidestromen voor geologische opslag | | | | | | 1 | N, Yk | | M1
16.4. | inrichtingen voor het niet-huishoudelijk vullen van verplaatsbare recipiënten en voor de bevoorrading van motorvoertuigen, met uitzondering van de inrichtingen, vermeld in rubriek 16.9, met:
16.4. | 1° | gevaarlijke gassen, op basis van de etikettering gekenmerkt door het gevarenpictogram GHS02 ( ) of GHS06 ( ) | | | | | 1 | | B | M2
16.4. | 2° | andere gassen dan de gevaarlijke gassen, vermeld in punt 1° | | | | | 2
16.4. | Opmerking Onder “gekenmerkt zijn door een gevarenpictogram” wordt verstaan: a) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement op het etiket b) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement in hoofdstuk 2 van het veiligheidsinformatieblad.
16.5. | ontspanningsstations voor gassen, met een maximumdebiet van meer dan 20.000 Nm3/h | | | | | | 1 | | B | M2
16.6. | gasautoklaven met een inhoudsvermogen van:
16.6. | 1° | 25 tot en met 500 l | | | | | 2 | | N
16.6. | 2° | meer dan 500 l | | | | | 1 | | N
16.7. | […]
16.8. | […]
16.9. | aardgas:
16.9. | a) | inrichting voor de bovengrondse opslag of overslag van aardgas, niet ingedeeld in rubriek 17 met een opslagcapaciteit:
16.9. | a) | 1° | | tot en met 1000 m³ | | | 3
16.9. | a) | 2° | | van meer dan 1000 m³ tot en met 10.000 m³ | | | 2
16.9. | a) | 3° | | van meer dan 10.000 m³ | | | 1 | | A | M2
16.9. | b) | ondergronds aangelegde opslagplaatsen van aardgas, niet ingedeeld in rubriek 17 | | | | | 1 | E,N | A | M2
16.9. | c) | niet voor publiek toegankelijke aardgasaflevereenheden ("homecompressors") met een totale capaciteit tot en met 20 Nm³/uur aanzuigzijdig debiet | | | | | 3
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-628a88590184136c92f453f6 (context by lk-7016b71a-2f4a-42a2-af92-000000000019, lk-7016b71a-2f4a-42a2-af92-000000000022, lk-7016b71a-2f4a-42a2-af92-000000000023, lk-7016b71a-2f4a-42a2-af92-000000000071, lk-7016b71a-2f4a-42a2-af92-000000000072)

```text
16.9. | d) | niet voor publiek toegankelijke aardgasafleverinstallaties met een totale capaciteit tot en met 20 Nm³/uur aanzuigzijdig debiet en een maximale aardgasopslag met een waterinhoud tot en met 3000 l | | | | | 2
16.9. | e) | andere inrichtingen voor de bevoorrading van motorvoertuigen met aardgas dan de inrichtingen, vermeld in rubriek 16.9, c), en 16.9, d) | | | | | 1 | | B | M2
| f) | commerciële winning van aardgas als de gewonnen hoeveelheid meer dan 500.000 Nm³ aardgas per dag bedraagt | | | | | 1 | E,N | A | M2
| g) | winning van andere koolwaterstoffen dan de gasvormige koolwaterstoffen, vermeld in rubriek 16.9, f), zoals gedefinieerd in artikel 2, 2°, van het decreet van 8 mei 2009 betreffende de diepe ondergrond | | | | | 1 | E,N | A | M2
16.10. | ondergrondse opslag van gasvormige brandstoffen met een opslagcapaciteit :
16.10. | 1° | tot en met 1000 m3 | | | | | 3
16.10. | 2° | van meer dan 1000 m3 tot en met 10.000 m3 | | | | | 2
16.10. | 3° | van meer dan 10.000 m3 | | | | | 1 | | A | M2
16.11. | ondergrondse opslag van koolstofdioxide: opslaglocaties als vermeld in het decreet van 8 mei 2009 betreffende de diepe ondergrond | | | | | | 1 | N,W,Yk | | M1
16.12. | installaties die met het oog op de geologische opslag overeenkomstig het decreet van 8 mei 2009 betreffende de diepe ondergrond of richtlijn 2009/31/EG van het Europees Parlement en de Raad van 23 april 2009 betreffende de geologische opslag van kooldioxide en tot wijziging van Richtlijn 85/337/EEG van de Raad, de Richtlijnen 2000/60/EG, 2001/80/EG, 2004/35/EG, 2006/12/EG en 2008/1/EG en Verordening (EG) nr. 1013/2006 van het Europees Parlement en de Raad:
16.12. | 1° koolstofdioxidestromen afvangen | | | | | | 1 | N | A | M2
16.12. | 2° koolstofdioxidestromen afvangen, afkomstig van installaties die met een X zijn aangeduid in de vierde kolom van de indelingslijst | | | | | | 1 | M,N,X | A | M1
16.12. | 3° broeikasgassen afvangen, afkomstig van installaties die met een Y zijn aangeduid in de vierde kolom van de indelingslijst | | | | | | 1 | N,Yk | A | M1
17. | Gevaarlijke stoffen Voor de toepassing van deze rubriek worden als “gevaarlijke producten” beschouwd de stoffen en de mengsels, vermeld in de CLP-verordening. Als uitzondering daarop vallen alle aerosolen waarop minstens een gevarenpictogram is aangebracht, echter altijd onder deze rubriek. De aerosolen worden alleen ingedeeld in rubriek 17.1.1 en, in voorkomend geval, ook in rubriek 17.2. Met uitzondering van rubriek 17.2 vallen onder de toepassing van deze rubriek alleen de gevaarlijke producten die gekenmerkt worden door minstens een gevarenpictogram als etiketteringselement volgens de CLP-verordening. Onder “gekenmerkt zijn als gevaarlijk product door minstens één gevarenpictogram” wordt verstaan: a) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement op het etiket b) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement in hoofdstuk 2 van het veiligheidsinformatieblad. Voor een gevaarlijke vloeistof of vaste stof die op basis van etikettering gekenmerkt wordt door verschillende gevarenpictogrammen, geldt in subrubriek 17.3 een meervoudige subrubricering. Voor de subrubricering van vloeibare brandstoffen moet evenwel uitsluitend met het gevarenpictogram GHS02 rekening gehouden worden. Vloeibare brandstoffen die niet gekenmerkt worden door gevarenpictogram GHS02, worden ingedeeld in rubriek 6.4 in plaats van in rubriek 17.3.
17.1. | opslagplaatsen voor aerosolen waarop minstens één gevarenpictogram is aangebracht, en opslagplaatsen voor gevaarlijke gassen
17.1.1. | opslagplaatsen voor aerosolen waarop minstens één gevarenpictogram is aangebracht, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, met een gezamenlijke netto-inhoud van:
| 1° | 300 liter tot en met 3000 liter | | | | | 3
| 2° | meer dan 3000 liter tot en met 30.000 liter | | | | | 2 | T
| 3° | meer dan 30.000 liter | | | | | 1 | T | B | M2
17.1.2. | opslagplaatsen voor gevaarlijke gassen, met uitzondering van de opslagplaatsen, vermeld in rubriek 17.1.1
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-5c0d9e370c39e0b3a60adb8a (context by lk-7016b71a-2f4a-42a2-af92-000000000019)

```text
5.16.2.1.2.
5.16.2.1.2. (04/10/2014 - ...)
[Subafdeling 5.16.2.2. Productie van biogas door vergisting (ing. BVR 16 mei 2014, art. 206, I: 4 oktober 2014)]
5.16.2.2.1.
5.16.2.2.1. (04/10/2014 - ...)
5.16.2.2.2.
5.16.2.2.2. (23/02/2017 - ...)
5.16.2.2.3.
5.16.2.2.3. (04/10/2014 - ...)
5.16.2.2.4.
5.16.2.2.4. (04/10/2014 - ...)
5.16.2.2.5.
5.16.2.2.5. (23/02/2017 - ...)
5.16.2.2.6.
5.16.2.2.6. (23/02/2017 - ...)
5.16.2.2.7.
5.16.2.2.7. (15/10/2020 - ...)
Afdeling 5.16.3. Installaties voor het fysisch behandelen van gassen
5.16.3.1.
5.16.3.1. (... - ...)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-b9250e64cd084b951f8e0775 (cited by lk-7016b71a-2f4a-42a2-af92-000000000019, lk-7016b71a-2f4a-42a2-af92-000000000022, lk-7016b71a-2f4a-42a2-af92-000000000023, lk-7016b71a-2f4a-42a2-af92-000000000071, lk-7016b71a-2f4a-42a2-af92-000000000072)

```text
5.16.3.2.
5.16.3.2. (05/09/2016 - ...)
5.16.3.3.
5.16.3.3. (01/01/2026 - ...)
5.16.3.4.
5.16.3.4. (26/11/2022 - ...)
Afdeling 5.16.4. [Niet-huishoudelijk vullen van verplaatsbare recipiënten en bevoorrading van motorvoertuigen met lpg(verv. BVR 16 mei 2014, art. 210, I: 4 oktober 2014)]
Subafdeling 5.16.4.1. Algemene bepalingen
5.16.4.1.1.
5.16.4.1.1. (... - ...)
5.16.4.1.2.
5.16.4.1.2. (31/03/2012 - ...)
5.16.4.1.3.
5.16.4.1.3. (23/02/2017 - ...)
Subafdeling 5.16.4.2. Verplaatsbare recipiënten
5.16.4.2.1.
5.16.4.2.1. (... - ...)
5.16.4.2.2.
5.16.4.2.2. (01/06/2015 - ...)
Subafdeling 5.16.4.3. [Vulcentra voor verplaatsbare recipiënten die vloeibaar gemaakte petroleumgassen bevatten (verv. BVR 23 december 2011, art. 83, I: 31 maart 2012)]
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-12b7640fec58a742f7080d15 (cited by lk-7016b71a-2f4a-42a2-af92-000000000019, lk-7016b71a-2f4a-42a2-af92-000000000022, lk-7016b71a-2f4a-42a2-af92-000000000023, lk-7016b71a-2f4a-42a2-af92-000000000071, lk-7016b71a-2f4a-42a2-af92-000000000072)

```text
5.16.4.3.1.
5.16.4.3.1. (... - ...)
5.16.4.3.2.
5.16.4.3.2. (... - ...)
5.16.4.3.3.
5.16.4.3.3. (... - ...)
5.16.4.3.4.
5.16.4.3.4. (... - ...)
5.16.4.3.5.
5.16.4.3.5. (01/10/2019 - ...)
5.16.4.3.6.
5.16.4.3.6. (04/10/2014 - ...)
5.16.4.3.7.
5.16.4.3.7. (... - ...)
[Subafdeling 5.16.4.4. Bevoorradingsstations van motorvoertuigen met lpg (verv. BVR 16 mei 2014, art. 215, I: 4 oktober 2014)]
5.16.4.4.0.
5.16.4.4.0. (01/10/2019 - ...)
5.16.4.4.1.
5.16.4.4.1. (04/10/2014 - ...)
5.16.4.4.2.
```

### flemish-vlarem-ii-1995 p-e0bc58555fbbb6bf7b895d74 (cited by lk-7016b71a-2f4a-42a2-af92-000000000022)

```text
§ 8. De vulpost mag voor geen ander doel gebruikt worden. Alleen de voor de goede werking van de installatie onont-beerlijke verrichtingen zijn er toegelaten.
```

### flemish-vlarem-ii-1995 p-506b6afcc26ecaaf844190b4 (cited by lk-7016b71a-2f4a-42a2-af92-000000000022)

```text
§ 9. Het permanent opslaan van verplaatsbare recipinten in de vulpost is verboden.
```

### flemish-vlarem-ii-1995 p-ba187e78cb3c19daf6769d57 (context by lk-7016b71a-2f4a-42a2-af92-000000000022)

```text
ART. 5.16.4.3.2. (vanaf )
Afstandsregels
```

### flemish-vlarem-ii-1995 p-7154dd605119aa7d0498048c (context by lk-7016b71a-2f4a-42a2-af92-000000000022, lk-7016b71a-2f4a-42a2-af92-000000000023, lk-7016b71a-2f4a-42a2-af92-000000000071, lk-7016b71a-2f4a-42a2-af92-000000000072)

```text
[Subafdeling 5.16.2.2. Productie van biogas door vergisting (ing. BVR 16 mei 2014, art. 206, I: 4 oktober 2014)]
5.16.2.2.1.
5.16.2.2.1. (04/10/2014 - ...)
5.16.2.2.2.
5.16.2.2.2. (23/02/2017 - ...)
5.16.2.2.3.
5.16.2.2.3. (04/10/2014 - ...)
5.16.2.2.4.
5.16.2.2.4. (04/10/2014 - ...)
5.16.2.2.5.
5.16.2.2.5. (23/02/2017 - ...)
5.16.2.2.6.
5.16.2.2.6. (23/02/2017 - ...)
5.16.2.2.7.
5.16.2.2.7. (15/10/2020 - ...)
Afdeling 5.16.3. Installaties voor het fysisch behandelen van gassen
5.16.3.1.
5.16.3.1. (... - ...)
5.16.3.2.
5.16.3.2. (05/09/2016 - ...)
```

### flemish-vlarem-ii-1995 p-522dacacc5141a0894b839f1 (cited by lk-7016b71a-2f4a-42a2-af92-000000000022, lk-7016b71a-2f4a-42a2-af92-000000000023, lk-7016b71a-2f4a-42a2-af92-000000000071, lk-7016b71a-2f4a-42a2-af92-000000000072)

```text
5.16.3.3.
5.16.3.3. (01/01/2026 - ...)
5.16.3.4.
5.16.3.4. (26/11/2022 - ...)
Afdeling 5.16.4. [Niet-huishoudelijk vullen van verplaatsbare recipiënten en bevoorrading van motorvoertuigen met lpg(verv. BVR 16 mei 2014, art. 210, I: 4 oktober 2014)]
Subafdeling 5.16.4.1. Algemene bepalingen
5.16.4.1.1.
5.16.4.1.1. (... - ...)
5.16.4.1.2.
5.16.4.1.2. (31/03/2012 - ...)
5.16.4.1.3.
5.16.4.1.3. (23/02/2017 - ...)
Subafdeling 5.16.4.2. Verplaatsbare recipiënten
5.16.4.2.1.
5.16.4.2.1. (... - ...)
5.16.4.2.2.
5.16.4.2.2. (01/06/2015 - ...)
Subafdeling 5.16.4.3. [Vulcentra voor verplaatsbare recipiënten die vloeibaar gemaakte petroleumgassen bevatten (verv. BVR 23 december 2011, art. 83, I: 31 maart 2012)]
5.16.4.3.1.
5.16.4.3.1. (... - ...)
```

### flemish-vlarem-ii-1995 p-bff240903245902c40108b56 (cited by lk-7016b71a-2f4a-42a2-af92-000000000022, lk-7016b71a-2f4a-42a2-af92-000000000023, lk-7016b71a-2f4a-42a2-af92-000000000071, lk-7016b71a-2f4a-42a2-af92-000000000072)

```text
5.16.4.3.2.
5.16.4.3.2. (... - ...)
5.16.4.3.3.
5.16.4.3.3. (... - ...)
5.16.4.3.4.
5.16.4.3.4. (... - ...)
5.16.4.3.5.
5.16.4.3.5. (01/10/2019 - ...)
5.16.4.3.6.
5.16.4.3.6. (04/10/2014 - ...)
5.16.4.3.7.
5.16.4.3.7. (... - ...)
[Subafdeling 5.16.4.4. Bevoorradingsstations van motorvoertuigen met lpg (verv. BVR 16 mei 2014, art. 215, I: 4 oktober 2014)]
5.16.4.4.0.
5.16.4.4.0. (01/10/2019 - ...)
5.16.4.4.1.
5.16.4.4.1. (04/10/2014 - ...)
5.16.4.4.2.
5.16.4.4.2. (01/10/2019 - ...)
5.16.4.4.3.
```

### flemish-vlarem-ii-1995 p-637a1a9ef5859b06378deeb3 (context by lk-7016b71a-2f4a-42a2-af92-000000000022, lk-7016b71a-2f4a-42a2-af92-000000000023, lk-7016b71a-2f4a-42a2-af92-000000000071, lk-7016b71a-2f4a-42a2-af92-000000000072)

```text
5.16.4.4.3. (01/10/2019 - ...)
5.16.4.4.4.
5.16.4.4.4. (01/10/2019 - ...)
5.16.4.4.5.
5.16.4.4.5. (01/10/2019 - ...)
5.16.4.4.6.
5.16.4.4.6. (20/09/2013 - ...)
5.16.4.4.7.
5.16.4.4.7. (... - ...)
5.16.4.4.7. (01/10/2019 - ...)
5.16.4.4.8.
5.16.4.4.8. (01/10/2019 - ...)
5.16.4.4.9.
5.16.4.4.9. (01/10/2019 - ...)
5.16.4.4.10.
5.16.4.4.10. (01/10/2019 - ...)
5.16.4.4.11.
5.16.4.4.11. (01/10/2019 - ...)
5.16.4.4.12.
5.16.4.4.12. (01/10/2019 - ...)
```

### flemish-vlarem-ii-1995 p-ba11f56aec238238b457aeb8 (context by lk-7016b71a-2f4a-42a2-af92-000000000022, lk-7016b71a-2f4a-42a2-af92-000000000023, lk-7016b71a-2f4a-42a2-af92-000000000071, lk-7016b71a-2f4a-42a2-af92-000000000072)

```text
ART. 5.16.4.3.1. (vanaf )
Vulpost
```

### flemish-vlarem-ii-1995 p-1bf5e024841236a2a25747f7 (cited by lk-7016b71a-2f4a-42a2-af92-000000000022, lk-7016b71a-2f4a-42a2-af92-000000000023, lk-7016b71a-2f4a-42a2-af92-000000000071, lk-7016b71a-2f4a-42a2-af92-000000000072)

```text
§ 1. Voor de toepassing van de hierna volgende voorwaarden wordt aangenomen dat de vulpost begrensd is door de ruimte, bepaald door het geheel der punten die op minder dan 3 m van het uiteinde van de buisleidingen of de vulslangen, in al hun mogelijke standen, gelegen zijn.
```

### flemish-vlarem-ii-1995 p-454f1418c0b7bd43c8494a72 (cited by lk-7016b71a-2f4a-42a2-af92-000000000022, lk-7016b71a-2f4a-42a2-af92-000000000023, lk-7016b71a-2f4a-42a2-af92-000000000071, lk-7016b71a-2f4a-42a2-af92-000000000072)

```text
§ 2. Het gedeelte van de in § 1 bepaalde ruimte, dat van de rest van deze ruimte, welke de vulinstallaties omvat, ge-scheiden is door een volle muur van 2,50 m hoogte, maakt geen deel uit van de vulpost.
```

### flemish-vlarem-ii-1995 p-e2901c5de158e68d05139612 (cited by lk-7016b71a-2f4a-42a2-af92-000000000022, lk-7016b71a-2f4a-42a2-af92-000000000023, lk-7016b71a-2f4a-42a2-af92-000000000071, lk-7016b71a-2f4a-42a2-af92-000000000072)

```text
§ 3. Indien de vulinstallatie is ondergebracht onder een afdak, al of niet met een muur aan een enkele zijde, dan wordt deze vulinstallatie beschouwd als een vulpost in open lucht.
```

### flemish-vlarem-ii-1995 p-ea26e5b91cc1b5abae5f619b (cited by lk-7016b71a-2f4a-42a2-af92-000000000022, lk-7016b71a-2f4a-42a2-af92-000000000023, lk-7016b71a-2f4a-42a2-af92-000000000071, lk-7016b71a-2f4a-42a2-af92-000000000072)

```text
§ 4. De plaatsen voor het ontgassen van de recipinten en andere bijzondere werken waardoor gassen kunnen vrijkomen, vergroot met een veiligheidszone van 3 m breedte, zijn aan dezelfde voorwaarden onderworpen als deze betreffende de vulposten.
In geval deze werken in een lokaal worden uitgevoerd dan is het geheel van het lokaal aan dezelfde voorwaarden onder-worpen als de vulposten.
```

### flemish-vlarem-ii-1995 p-10aaa2c61c4bdef3aaa03ef6 (cited by lk-7016b71a-2f4a-42a2-af92-000000000022, lk-7016b71a-2f4a-42a2-af92-000000000023, lk-7016b71a-2f4a-42a2-af92-000000000071, lk-7016b71a-2f4a-42a2-af92-000000000072)

```text
§ 5. De plaatsen waar de pompen, compressoren, verschillende toestellen en onderdelen zijn opgesteld, zijn aan dezelfde voorwaarden onderworpen als deze betreffende de vulposten.
In geval deze elementen in een lokaal zijn ingericht, dan is het geheel van het lokaal aan dezelfde voorwaarden onderworpen als de vulposten.
Indien deze elementen in open lucht zijn opgesteld, dan zijn deze voorschriften van toepassing in de ruimte begrensd door het geheel van punten gelegen op 1,50 m van deze elementen en van ieder punt waar een ontsnapping van gas te vrezen is.
```

### flemish-vlarem-ii-1995 p-8d0ffaeaf86966438f146ba1 (context by lk-7016b71a-2f4a-42a2-af92-000000000022, lk-7016b71a-2f4a-42a2-af92-000000000023, lk-7016b71a-2f4a-42a2-af92-000000000071, lk-7016b71a-2f4a-42a2-af92-000000000072)

```text
§ 6. Boven de vulpost bestaat er geen enkele verdieping. Het dak van het vullokaal bestaat uit lichte materialen.
```

### flemish-vlarem-ii-1995 p-34e0627868d6a6683164dae7 (context by lk-7016b71a-2f4a-42a2-af92-000000000022)

```text
§ 7. Indien de vulpost in een lokaal is ingericht dan dient dit lokaal doelmatig verlucht. In geval van natuurlijke ver-luchting zijn tegen de grond, in de open lucht uitmondende openingen aangebracht.
In geval van gedwongen verluchting mogen de vuloperaties slechts uitgevoerd worden wanneer het mechanisch verluchtingssysteem in werking is.
```

### flemish-vlarem-ii-1995 p-e30b3fb40a2148988e8f2289 (context by lk-7016b71a-2f4a-42a2-af92-000000000022)

```text
§ 1. De bodem van de vulpost bestaat uit een on­brand­baar en voor de vul­stof inert materi­aal en is zo aange­legd dat de stabili­teit van de recipiënten er verzekerd is.
```

### flemish-vlarem-ii-1995 p-9c4ae9cc0c7da38292741a63 (cited by lk-7016b71a-2f4a-42a2-af92-000000000022)

```text
§ 2. De vullingsvloer mag enkel de toestellen die voor de vul- en/of overtap­pings­opera­ties en aanver­wante operaties strikt noodza­kelijk zijn bevatten. Slechts de voedingsrecipi­nten, die voor de vul- of overtap­pings­ope­ra­ties noodza­kelijk zijn, mogen er ver­blij­ven. Wan­neer het een installatie betreft voor de vulling van reci­piënten met een waterin­houdsver­mo­gen klei­ner dan, of gelijk aan 1 liter mag het totaal volume van deze reci­piënten in geen geval 500 l over­schrij­den.
```

### flemish-vlarem-ii-1995 p-49daffc1c7d3019685fb0d13 (context by lk-7016b71a-2f4a-42a2-af92-000000000022)

```text
§ 3. De vullingsvloer dient geheel horizontaal te zijn en mag geen verbin­dingen met een lager gelegen lokaal hebben. De openingen van de mangaten en van de riolerings­putten zijn voor­zien van goed pas­sen­de volle deksels. Iedere rioolopening en iedere verbin­ding van de rio­lering van het vulcen­trum met de riolering erbui­ten zijn voorzien van doeltreffende luchtaf­snij­ders.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-054c6bfc59de173dcc4aaa1d (context by lk-7016b71a-2f4a-42a2-af92-000000000022, lk-7016b71a-2f4a-42a2-af92-000000000023, lk-7016b71a-2f4a-42a2-af92-000000000071, lk-7016b71a-2f4a-42a2-af92-000000000072)

```text
5.16.4.4.2. (01/10/2019 - ...)
5.16.4.4.3.
5.16.4.4.3. (01/10/2019 - ...)
5.16.4.4.4.
5.16.4.4.4. (01/10/2019 - ...)
5.16.4.4.5.
5.16.4.4.5. (01/10/2019 - ...)
5.16.4.4.6.
5.16.4.4.6. (20/09/2013 - ...)
5.16.4.4.7.
5.16.4.4.7. (... - ...)
5.16.4.4.7. (01/10/2019 - ...)
5.16.4.4.8.
5.16.4.4.8. (01/10/2019 - ...)
5.16.4.4.9.
5.16.4.4.9. (01/10/2019 - ...)
5.16.4.4.10.
5.16.4.4.10. (01/10/2019 - ...)
5.16.4.4.11.
5.16.4.4.11. (01/10/2019 - ...)
```

### flemish-vlarem-ii-1995 p-e6249209530e21e0df7f2737 (context by lk-7016b71a-2f4a-42a2-af92-000000000023)

```text
§ 1. De ligging en de inrichting van de vulpost en van de vulinstallatie beletten dat het gas, zelfs plaatselijk, blijft hangen.
```

### flemish-vlarem-ii-1995 p-f0fa412639a6518aa9b7725f (cited by lk-7016b71a-2f4a-42a2-af92-000000000023, lk-7016b71a-2f4a-42a2-af92-000000000072)

```text
§ 2. Tussen de vulpost enerzijds en de openbare weg en de naburige eigendommen anderzijds, dient een afstand,gemeten in horizontale projectie, te bestaan van tenminste 5 m. Deze afstand mag tot 3 m worden beperkt wanneer tussen de vulpost en de openbare weg, respectievelijk de naburige eigendom, een volle, gasdichte en onbrandbare muur van tenminste 2,5 m hoogte is geplaatst, derwijze dat de afstand tussen voornoemde elementen, in horizontale projectie omheen deze muur gemeten, tenminste 5 m bedraagt.
```

### flemish-vlarem-ii-1995 p-341271ee897eb3b3c7221689 (cited by lk-7016b71a-2f4a-42a2-af92-000000000023, lk-7016b71a-2f4a-42a2-af92-000000000072)

```text
§ 3. De vulpost dient daarenboven te zijn gelegen op minimum 3 m van alle plaatsen die niet onderworpen zijn aan het open vuurverbod.
```

### flemish-vlarem-ii-1995 p-79530d03b7ff8ccb44d7ba39 (context by lk-7016b71a-2f4a-42a2-af92-000000000037)

```text
§ 3. Niet-verontreinigd bema­lingswater dient bij voor­keur opnieuw in de bodem gebracht te worden. Wan­neer het in de bodem brengen redelijkerwijze niet mo­gelijk is, moet dit niet-ver­ontreinigd bema­lingswa­ter ge­loosd worden in een oppervlak­tewater of een kunst­matige af­voerweg voor hemelwater. Het lozen in de openbare riolering is slechts toegestaan wanneer het technisch onmogelijk is zich op een an­dere ma­nier van dit water te ontdoen.
```

### flemish-vlarem-ii-1995 p-7625a488441068746ec78ef7 (cited by lk-7016b71a-2f4a-42a2-af92-000000000037)

```text
ART. 6.3.0.1. (vanaf )
Onverminderd an­dere reglementaire be­pa­lingen moet men de no­dige maatregelen treffen om lichthinder te voor­komen.
```

### flemish-vlarem-ii-1995 p-e3bf7d27807d6b9dc89d5a72 (context by lk-7016b71a-2f4a-42a2-af92-000000000037)

```text
ART. 7.1.1.1. (vanaf )
(niet opgenomen)
(Wijzigt het besluit van de Vlaamse regering van 6 febru­ari 1991 houdende vaststelling van het Vlaams reglement be­treffen­de de milieuvergun­ning)
```

### flemish-vlarem-ii-1995 p-09551c0421e96ed133027ca0 (context by lk-7016b71a-2f4a-42a2-af92-000000000037)

```text
Algemeen
5bis.19.8.4.13.1.
5bis.19.8.4.13.1. (01/10/2019 - ...)
5bis.19.8.4.13.2.
5bis.19.8.4.13.2. (01/10/2019 - ...)
Stookinstallaties gevoed met vloeibare brandstoffen
5bis.19.8.4.13.3.
5bis.19.8.4.13.3. (01/10/2019 - ...)
Stookinstallaties gevoed met gasvormige brandstoffen
5bis.19.8.4.13.4.
5bis.19.8.4.13.4. (01/10/2019 - ...)
Meetverplichtingen
5bis.19.8.4.13.5.
5bis.19.8.4.13.5. (01/10/2019 - ...)
Subafdeling 5bis.19.8.4.14. Motoren met inwendige verbranding behorende bij elektrische noodgroep
5bis.19.8.4.14.1.
5bis.19.8.4.14.1. (01/10/2019 - ...)
Gasmotoren
5bis.19.8.4.14.2.
5bis.19.8.4.14.2. (01/10/2019 - ...)
```

### flemish-vlarem-ii-1995 p-b91530af477835aa355d543a (cited by lk-7016b71a-2f4a-42a2-af92-000000000037)

```text
Dieselmotoren
5bis.19.8.4.14.3.
5bis.19.8.4.14.3. (01/10/2019 - ...)
Subafdeling 5bis.19.8.4.15. Elektrische installatie behorende bij elektrische noodgroep
5bis.19.8.4.15.1.
5bis.19.8.4.15.1. (01/10/2019 - ...)
5bis.19.8.4.15.2.
5bis.19.8.4.15.2. (01/10/2019 - ...)
5bis.19.8.4.15.3.
5bis.19.8.4.15.3. (01/10/2019 - ...)
DEEL 6 MILIEUVOORWAARDEN VOOR NIET-INGEDEELDE INRICHTINGEN
HOOFDSTUK 6.1. TOEPASSINGSGEBIED VAN DE MILIEUVOORWAARDEN VOOR NIET-INGEDEELDE INRICHTINGEN
6.1.0.1.
6.1.0.1. (23/02/2017 - ...)
6.1.0.2.
6.1.0.2. (01/01/2019 - ...)
6.1.0.3.
6.1.0.3. (25/06/2009 - ...)
HOOFDSTUK 6.2. BEHEERSING VAN OPPERVLAKTEWATERVERONTREINIGING
Afdeling 6.2.1. [... (opgeh. BVR 23 december 2011, art. 197, I: 31 maart 2012)]
```

### flemish-vlarem-ii-1995 p-f4a738f4a0c32c6646e41b2e (context by lk-7016b71a-2f4a-42a2-af92-000000000037)

```text
6.2.1.1.
6.2.1.1. (31/03/2012 - ...)
6.2.1.2.
6.2.1.2. (... - ...)
6.2.1.2. (... - ...)
6.2.1.3.
6.2.1.3. (31/03/2012 - ...)
6.2.1.4.
6.2.1.4. (31/03/2012 - ...)
Afdeling 6.2.2. Niet-ingedeelde lozingen van hemelwater, van bemalingswater, van huishoudelijk afvalwater afkomstig van woongelegenheden en van huishoudelijk afvalwater, ander dan afkomstig van woongelegenheden, [met een debiet van maximaal 600 m3/jaar (verv. BVR 23 december 2011, art. 198, I: 31 maart 2012)] in een gemeente waarvoor het gemeentelijk zoneringsplan definitief is vastgesteld
Subafdeling 6.2.2.1. Algemeen
6.2.2.1.1.
6.2.2.1.1. (04/10/2014 - ...)
6.2.2.1.2.
6.2.2.1.2. (08/04/2025 - ...)
Subafdeling 6.2.2.2. De lozing van huishoudelijk afvalwater in het centrale gebied of het collectief geoptimaliseerde buitengebied
6.2.2.2.1.
6.2.2.2.1. (05/09/2016 - ...)
Subafdeling 6.2.2.3. De lozing van huishoudelijk afvalwater in het collectief te optimaliseren buitengebied
6.2.2.3.1.
```

### flemish-vlarem-ii-1995 p-4afabf6a720482c9c46581ce (context by lk-7016b71a-2f4a-42a2-af92-000000000037)

```text
ART. 5.62.3.2. (vanaf 2017-02-23)
Uitheemse soorten worden na hun introductie in open aquacultuurvoorzieningen opgevolgd gedurende een periode van minstens twee jaar of de duur van een volledige generatiecyclus als die langer dan twee jaar is, om te beoordelen of de gevolgen juist zijn voorspeld en of er zich aanvullende of afwijkende gevolgen hebben voorgedaan. In het bijzonder wordt de graad van verspreiding of verspreidingsbeperking bestudeerd.
De exploitant bezorgt de resultaten van het opvolgingsprogramma na afloop van de toezichtperiode aan de afdeling Milieu, bevoegd voor de omgevingsvergunning, en de toezichthouder.
```

### flemish-vlarem-ii-1995 p-9976044fa3d49ebaa757daec (cited by lk-7016b71a-2f4a-42a2-af92-000000000037)

```text
ART. 6.1.0.1. (vanaf 2017-02-23)
Deze voorwaarden zijn behoudens andersluidende bepaling van algemene toepassing.
```

### flemish-vlarem-ii-1995 p-5593a0901aff28677fd7f8c0 (context by lk-7016b71a-2f4a-42a2-af92-000000000037)

```text
ART. 6.2.2.4.1. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-28136c51a8ff752e516df673 (context by lk-7016b71a-2f4a-42a2-af92-000000000037)

```text
ART. 5.60.1. (vanaf )
[De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen, ingedeeld onder rubriek 60 van de indelingslijst. (ing. B.V.R. 31 mei 2002, art. 4, I: 29 juni 2002)]
```

### flemish-vlarem-ii-1995 p-dfc476515043af462dff1c4d (cited by lk-7016b71a-2f4a-42a2-af92-000000000037)

```text
ART. 6.3.0.2. (vanaf )
Het gebruik en de intensiteit van licht­bronnen in open lucht zijn beperkt tot de noodwen­digheden inzake uitba­ting en vei­ligheid. De verlich­ting is dermate geconcipieerd dat niet-functionele lichtover­dracht naar de omgeving maximaal wordt beperkt.
```

### flemish-vlarem-ii-1995 p-50d7528f52e22247907f8b98 (cited by lk-7016b71a-2f4a-42a2-af92-000000000037)

```text
ART. 6.3.0.3. (vanaf )
Klemtoonverlich­ting mag uitsluitend ge­richt zijn op de in­richting of onder­delen ervan.
```

### flemish-vlarem-ii-1995 p-c4eaf6b6066627e45dce59af (cited by lk-7016b71a-2f4a-42a2-af92-000000000037)

```text
ART. 6.3.0.4. (vanaf )
Lichtreclame mag de normale intensi­teit van de open­bare ver­lichting niet over­treffen.
```

### flemish-vlarem-ii-1995 p-1a230b6baf39a8bf52f11f2f (context by lk-7016b71a-2f4a-42a2-af92-000000000037)

```text
ART. 7.1.1.2. (vanaf )
(niet opgenomen)
(Wijzigt hetzelfde besluit)
```

### flemish-vlarem-ii-1995 p-dc5d590d51df7359296d453f (context by lk-7016b71a-2f4a-42a2-af92-000000000037)

```text
ART. 4.5.2.2. (vanaf )
Ter beoordeling van het geluid van inrichtingen die een gemene muur en/of vloer hebben met bewoonde vertrekken gelden de in bijlage 2.2.2 bij dit besluit aangegeven waarden in dB(A) als richtwaarden waaraan het specifieke geluid binnenshuis van een inrichting wordt getoetst. (ing. B.V.R. 19 januari 1999, art. 53, I: 1 mei 1999) ]
```

### flemish-vlarem-ii-1995 p-8e7db7d80a931fd073fa265d (cited by lk-7016b71a-2f4a-42a2-af92-000000000037)

```text
ART. 4.6.0.1. (vanaf )
Onverminderd andere reglementaire bepalingen treft de exploitant de nodige maatregelen om lichthinder te voorkomen.
```

### flemish-vlarem-ii-1995 p-ac92a8d75fa3218e8607cae5 (context by lk-7016b71a-2f4a-42a2-af92-000000000037)

```text
ART. 4.6.0.2. (vanaf )
Het gebruik en de intensiteit van lichtbronnen in open lucht zijn beperkt tot de noodwendig-heden inzake uitbating en veiligheid. De verlichting is dermate geconcipieerd dat niet-functionele lichtoverdracht naar de omgeving maximaal wordt beperkt.
```

### flemish-vlarem-ii-1995 p-8f3d86b3f8a916990ed963d7 (context by lk-7016b71a-2f4a-42a2-af92-000000000037, lk-7016b71a-2f4a-42a2-af92-000000000061)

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

### flemish-vlarem-ii-1995 p-e6602274ca4bd4c996879389 (cited by lk-7016b71a-2f4a-42a2-af92-000000000037, lk-7016b71a-2f4a-42a2-af92-000000000061)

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

### flemish-vlarem-ii-1995 p-3308133f00125722077959d6 (context by lk-7016b71a-2f4a-42a2-af92-000000000037, lk-7016b71a-2f4a-42a2-af92-000000000061)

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

### flemish-vlarem-ii-1995-codex-2026-12-13 p-01afb5af31d38be8da93c559 (context by lk-7016b71a-2f4a-42a2-af92-000000000037)

```text
HOOFDSTUK 6.2. BEHEERSING VAN OPPERVLAKTEWATERVERONTREINIGING
Afdeling 6.2.1. [... (opgeh. BVR 23 december 2011, art. 197, I: 31 maart 2012)]
6.2.1.1.
6.2.1.1. (31/03/2012 - ...)
6.2.1.2.
6.2.1.2. (... - ...)
6.2.1.2. (... - ...)
6.2.1.3.
6.2.1.3. (31/03/2012 - ...)
6.2.1.4.
6.2.1.4. (31/03/2012 - ...)
Afdeling 6.2.2. Niet-ingedeelde lozingen van hemelwater, van bemalingswater, van huishoudelijk afvalwater afkomstig van woongelegenheden en van huishoudelijk afvalwater, ander dan afkomstig van woongelegenheden, [met een debiet van maximaal 600 m3/jaar (verv. BVR 23 december 2011, art. 198, I: 31 maart 2012)] in een gemeente waarvoor het gemeentelijk zoneringsplan definitief is vastgesteld
Subafdeling 6.2.2.1. Algemeen
6.2.2.1.1.
6.2.2.1.1. (04/10/2014 - ...)
6.2.2.1.2.
6.2.2.1.2. (08/04/2025 - ...)
Subafdeling 6.2.2.2. De lozing van huishoudelijk afvalwater in het centrale gebied of het collectief geoptimaliseerde buitengebied
6.2.2.2.1.
6.2.2.2.1. (05/09/2016 - ...)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-eea46bf04b44354e0f864731 (cited by lk-7016b71a-2f4a-42a2-af92-000000000037)

```text
Subafdeling 6.2.2.3. De lozing van huishoudelijk afvalwater in het collectief te optimaliseren buitengebied
6.2.2.3.1.
6.2.2.3.1. (05/09/2016 - ...)
Subafdeling 6.2.2.4. De lozing van huishoudelijk afvalwater in het individueel te optimaliseren buitengebied
6.2.2.4.1.
6.2.2.4.1. (23/02/2017 - ...)
Subafdeling 6.2.2.5. Werking en onderhoud van individuele voorbehandelingsinstallaties
6.2.2.5.1.
6.2.2.5.1. (04/10/2014 - ...)
[Afdeling 6.2.3. Lozing van bedrijfsafvalwater afkomstig van zwembaden (ing. BVR 7 juni 2013, art. 198, I: 20 september 2013)]
6.2.3.1.
6.2.3.1. (20/09/2013 - ...)
HOOFDSTUK 6.3. BEHEERSING VAN HINDER DOOR LICHT
6.3.0.1.
6.3.0.1. (... - ...)
6.3.0.2.
6.3.0.2. (... - ...)
6.3.0.3.
6.3.0.3. (... - ...)
6.3.0.4.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-d947a77fef4f29dffe75fa28 (context by lk-7016b71a-2f4a-42a2-af92-000000000037)

```text
6.3.0.4. (... - ...)
6.3.0.5.
6.3.0.5. (01/10/2019 - ...)
HOOFDSTUK 6.4. BEHEERSING VAN ASBEST
6.4.0.1.
6.4.0.1. (05/09/2016 - ...)
HOOFDSTUK 6.5. PARTICULIERE STOOKOLIETANKS MET EEN [INHOUD (verv. BVR 18 maart 2016, art. 158, I: 5 september 2016)] VAN MINDER DAN 5000 [KG (verv. BVR 16 mei 2014, art. 515, I: 1 juni 2015)]
Afdeling 6.5.1. Gemeenschappelijke bepalingen
6.5.1.1.
6.5.1.1. (01/01/2025 - ...)
6.5.1.2.
6.5.1.2. (01/03/2009 - ...)
6.5.1.3.
6.5.1.3. (01/01/2025 - ...)
6.5.1.4.
6.5.1.4. (01/03/2009 - ...)
6.5.1.5.
6.5.1.5. (01/01/2025 - ...)
Afdeling 6.5.2. Bepalingen voor opslaginstallaties met bovengrondse houders
6.5.2.1.
```

### flemish-vlarem-ii-1995 p-b9f872d5fc3f326d0f6d7f47 (context by lk-7016b71a-2f4a-42a2-af92-000000000054)

```text
§ 2. De drenkvloeistoffen worden klaargemaakt en gebruikt in ge­schikte kuipen, ontworpen en gebouwd volgens een code van goede praktijk, reke­ning hou­dend met de eigenschap­pen van deze vloeistoffen.
```

### flemish-vlarem-ii-1995 p-c05e259734733020e3ca5643 (cited by lk-7016b71a-2f4a-42a2-af92-000000000054)

```text
ART. 5.29.0.2. (vanaf )
Bij de behandeling van stuivende stof­fen, die door hun aard, korrel­grootte of specifie­ke eigen­schappen aanleiding zouden kunnen geven tot stofex­plosies dienen de nodige voor­zieningen getrof­fen om het ontstaan van stofexplosies te verhinderen of de even­tuele gevolgen ervan te beperken tot de bedrijfs­grens, en de voortplanting ervan naar andere delen van de installatie te beletten.
```

### flemish-vlarem-ii-1995 p-6dceb3596d9425eb3e4682ad (context by lk-7016b71a-2f4a-42a2-af92-000000000054)

```text
ART. 5.30.1.2. (vanaf )
[De afstandsregels vermeld in artikel 5.30.0.2, § 1, 2°, zijn van toepassing, tenzij anders bepaald in de vergunning. (verv. B.V.R. 21 maart 2003, art. 4, I: 11 augustus 2003)]
```

### flemish-vlarem-ii-1995 p-167dd16973c32b1952423b53 (context by lk-7016b71a-2f4a-42a2-af92-000000000054)

```text
ART. 5.29.0.1. (vanaf 2013-09-20)
```

### flemish-vlarem-ii-1995 p-6f775a7b1c80c98cd68b276e (cited by lk-7016b71a-2f4a-42a2-af92-000000000054)

```text
§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in subru-briek 20.2 en rubriek 29 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-f310dbebf20a37d195126ee6 (context by lk-7016b71a-2f4a-42a2-af92-000000000054)

```text
§ 2. ...
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-bacf1b3ee876bbfb24dbcb4f (context by lk-7016b71a-2f4a-42a2-af92-000000000054)

```text
b) | meer dan 200 m³ tot en met 800 m3 in openlucht | 3
c) | meer dan 200 m3 in een lokaal | 2 | T
d) | meer dan 800 m3 in openlucht | 2 | T
19.7. | [...]
19.8. | ...
19.9. | De industriële fabricage van een of meer van de volgende platen en panelen van hout: oriented strand board (OSB), spaanplaat, vezelplaat met een productiecapaciteit van meer dan 600 m³ per dag (Er kan overlapping zijn met een of meer subrubrieken van rubriek 19.) | 1 | M,X,E | A | M1
20. | Industriële inrichtingen die behoren tot bijzondere categorieën
20.1. | energie-industrie (zie ook rubriek 6)
20.1.1. | de productie van cokes | 1 | E,G,M,X,Yk | A | M1 | B,S
20.1.2. | Het raffineren van olie
a) het raffineren van aardolie | 1 | E,M,X | A | M1 | B,S
b) het raffineren van olie waarbij verbrandingseenheden met een totaal nominaal thermisch ingangsvermogen van meer dan 20 MW worden gebruikt | 1 | Yk | A | M1
20.1.3. | het vergassen, vloeibaar maken of de pyrolyse van:
a) | steenkool | 1 | E,M,X | A | M1 | B,S
b) | andere brandstoffen in installaties met een totaal nominaal thermisch ingangsvermogen van 20 MW of meer | 1 | E,M,X | A | M1 | B,S
20.1.4. | Inrichtingen voor het produceren van vaste brandstoffen:
20.1.4.1. | industrieel briketteren van steenkool en bruinkool met een jaarcapaciteit van:
1° | 1000 ton tot en met 10.000 ton | 2 | | | | A
2° | meer dan 10.000 ton | 1 | | B | M2 | B
20.1.4.2. | steenkoolwalserijen met een capaciteit van 1 ton per uur of meer | 1 | | A | M2 | B
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-e951a97be96ae4f7da723a6b (cited by lk-7016b71a-2f4a-42a2-af92-000000000054)

```text
20.1.4.3. | inrichtingen voor de fabricage van steenkoolproducten en vaste rookvrije brandstof | 1 | | A | M2 | B
20.1.5. | inrichtingen voor de productie van hydro-elektrische energie met een elektrisch vermogen van:
1° | 300 kW tot en met 500 kW | 3
2° | meer dan 500 kW tot en met 5000 kW | 2
3° | meer dan 5000 kW | 1 | E | B | M2
20.1.6. | Inrichtingen voor het opwekken van elektriciteit door middel van windenergie
1° | met een elektrisch vermogen van:
a) 300 kW tot en met 500 kW | 3
b) meer dan 500 kW tot en met 1.500 kW | 2
c) meer dan 1500 kW | 1 | E | B | M2
20.2. | productie en omzetting van metalen
20.2.1. | het roosten, pelletiseren of sinteren van ertsen, met inbegrip van zwavelhoudend erts | 1 | G,M,X,Yk | A | M1 | B, S
20.2.2. | de productie van ijzer of staal (primaire of secundaire smelting), met inbegrip van continugieten met een capaciteit van
1° | 500 kg tot 2,5 ton per uur | 1 | G,M | A | M2 | O
2° | meer dan 2,5 ton per uur | 1 | G,M,X,Yk | A | M1 | A,S
20.2.3. | het smelten van ferrometalen met een productiecapaciteit per dag van:
1° | 1 ton tot en met 5 ton | 2 | | | | O
2° | meer dan 5 ton tot en met 20 ton | 1 | M | A | M2 | O
3° | meer dan 20 ton | 1 | M,X | A | M1 | A,S
20.2.4. | het smelten, met inbegrip van het legeren, van non-ferrometalen, inclusief terugwinningsproducten en het gieten van non-ferrometalen met een smeltcapaciteit per dag van:
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-7d147075d0d8bac4c0546e7a (context by lk-7016b71a-2f4a-42a2-af92-000000000054)

```text
a) | voor lood en cadmium:
1° | 20 kg tot en met 1 ton | 2 | G,M | | | A
2° | meer dan 1 ton tot en met 4 ton | 1 | G,M | A | M2 | B
3° | meer dan 4 ton | 1 | G,M,X | A | M1 | B,S
b) | voor andere metalen:
1° | 20 kg tot en met 0,5 ton | 2 | G,M
2° | meer dan 0,5 ton tot en met 20 ton | 1 | G,M | A | M2 | A
3° | meer dan 20 ton | 1 | G,M,X | A | M1 | A,S
20.2.5. | de productie van ruwe non-ferrometalen uit erts, concentraat of secundaire grondstoffen met metallurgische, chemische of elektrolytische procedés | 1 | G,M,X | A | M1 | B,S
20.2.6. | [...]
20.2.7. | [...].
20.2.8. | productie van aluminium
1° | productie van primair aluminium of aluminiumoxide | 1 | Yk,Yp | A | M1 | B
2° | productie van secundair aluminium waarbij verbrandingseenheden met een totaal nominaal thermisch ingangsvermogen van meer dan 20 MW worden gebruikt | 1 | Yk | A | M1 | B
20.2.9. | productie of bewerking van ferrometalen, inclusief ferrolegeringen, waarbij verbrandingseenheden met een totaal nominaal thermisch ingangsvermogen van meer dan 20 MW worden gebruikt. De bewerking bevat onder meer walserijen, herverhitters, gloeiovens, smederijen, gieterijen, coating en beitsen. | 1 | Yk | A | M1 | B
20.2.10. | productie of bewerking van non-ferrometalen, met inbegrip van de productie van legeringen, raffinage, gieterijen enzovoort, waarbij verbrandingseenheden met een totaal nominaal thermisch ingangsvermogen (met inbegrip van brandstoffen die als reductoren worden ingezet) van meer dan 20 MW worden gebruikt | 1 | Yk | A | M1 | B
20.3. | industrieën op het gebied van niet-metaalachtige minerale producten
20.3.1. | inrichtingen voor de productie van cement en kalk
1° | inrichtingen voor de productie van cement en kalk door middel van draaiovens met een geïnstalleerde totale drijfkracht:
a) | 1) | 5 kW tot en met 200 kW, als de inrichting volledig in een industriegebied ligt | 3
```

### flemish-vlarem-ii-annex-1-rubrics-21-29-2026-11-03 p-b963a884e940e8a68df37c88 (context by lk-7016b71a-2f4a-42a2-af92-000000000054)

```text
28.1. | c) | 2° | | | meer dan 200 kW | | | | | 1 | M | A | M2 | B
28.1. | d) | productie, verbonden aan of verwant met de productie, vermeld in subrubriek a), b) of c), die wegens haar speciale of afwijkende karakter er niet mee gelijkgesteld kan worden, met een geïnstalleerde totale drijfkracht van:
28.1. | d) | 1° | | | 5 kW tot en met 200 kW | | | | | 2 | | | | A
28.1. | d) | 2° | | | meer dan 200 kW | | | | | 1 | M | A | M2 | B
28.1. | e) | inrichtingen voor het behandelen en verpakken van kunstmest met een geïnstalleerde drijfkracht van meer dan 5 kW | | | | | | | | 2
28.1. | f) | andere opslagplaatsen van kunstmest dan de opslagplaatsen, vermeld in rubriek 17 en 48, met een opslagcapaciteit van:
28.1. | f) | 1° | | | meer dan 20 ton tot en met 100 ton | | | | | 3
28.1. | f) | 2° | | | meer dan 100 ton | | | | | 2
28.2. | opslagplaats van dierlijke mest Uitzondering: De opslag van vaste dierlijke mest of andere meststoffen op landbouwgrond in agrarisch gebied is niet ingedeeld, als voldaan is aan de volgende voorwaarden: • de meststof is opgeslagen om te worden uitgespreid op het perceel waarop de mest opgeslagen is; • de afstand tot de perceelsgrens en oppervlaktewater bedraagt ten minste 10 meter; • de afstand tot woningen van derden bedraagt ten minste 100 meter. De opslag van vaste dierlijke mest: 1) is verboden in de periode van 16 november tot en met 15 januari; 2) gebeurt maximaal gedurende twee maanden vóór het spreiden.
28.2. | a) | in een ander gebied dan woongebieden met landelijk karakter en agrarische gebieden:
28.2. | a) | 1° | | | van 2 m3 tot en met 10 m3 | | | | | 3
28.2. | a) | 2° | | | van meer dan 10 m3 tot en met 100 m3 | | | | | 2 | T | N
28.2. | a) | 3° | | | van meer dan 100 m3 tot en met 500 m3 | | | | | 2 | | N
28.2. | | 4° | | | van meer dan 500 m3 | | | | | 1 | | N
28.2. | b) | in een woongebied met een landelijk karakter:
28.2. | b) | 1° | | | van 5 m3 tot en met 100 m3 | | | | | 3
28.2. | b) | 2° | | | van meer dan 100 m3 tot en met 1000 m3 | | | | | 2 | T | N
28.2. | b) | 3° | | | van meer dan 1000 m3 | | | | | 1 | | N
28.2. | c) | in een agrarisch gebied:
28.2. | c) | 1° | | | van 10 m3 tot en met 5000 m3 | | | | | 3
```

### flemish-vlarem-ii-annex-1-rubrics-21-29-2026-11-03 p-e124f6fbafc4cc1bfc6c1c48 (cited by lk-7016b71a-2f4a-42a2-af92-000000000054)

```text
28.2. | c) | 2° | | | van meer dan 5000 m3 | | | | | 2 | | N
28.3. | inrichtingen waar dierlijke mest bewerkt of verwerkt wordt, met uitzondering van de inrichtingen voor de bewerking of verwerking van dierlijke mest als vermeld in rubriek 9.3 tot en met 9.8, met een bewerkings- of verwerkingscapaciteit op jaarbasis van:
28.3. | a) | 2 ton tot en met 1000 ton mest | | | | | | | | 2
28.3. | b) | 1000 ton tot en met 25.000 ton mest | | | | | | | | 1 | | | | B
28.3. | c) | meer dan 25.000 ton mest | | | | | | | | 1 | | B | M2 | B
28.4 | Opslagplaats van andere meststoffen
28.4 | a) | in een gebied ander dan vermeld in b) en c):
28.4 | | 1° van 2 m3 tot en met 10 m3 | | | | | | | | 3
28.4 | | 2° van meer dan 10 m3 tot en met 100 m3 | | | | | | | | 2 | T | N
28.4 | | 3° van meer dan 100 m3 | | | | | | | | 1 | | N
28.4 | b) | In een woongebied met een landelijk karakter
28.4 | | 1° van 5 m3 tot en met 100 m3 | | | | | | | | 3
28.4 | | 2° van meer dan 100 m3 tot en met 1.000 m3 | | | | | | | | 2 | T | N
28.4 | | 3° van meer dan 1.000 m3 | | | | | | | | 1 | | N
28.4 | c) | In een agrarisch gebied of een industriegebied
28.4 | | 1° van 10 m3 tot en met 5.000 m3 | | | | | | | | 3
28.4 | | 2° van meer dan 5.000 m3 | | | | | | | | 2 | | N
28.5 | De biologische verwerking van mest met een verwerkingscapaciteit van meer dan 75 ton per dag | | | | | | | | | 1 | X | B | M1
29. | Metalen (zie ook rubriek 20.2) uitzondering: Het mechanisch, thermisch of fysisch bewerken van metaal, alsook het stralen met zand of andere producten, gekoppeld aan de uitvoering van eigenlijke bouw- of sloopwerken, is niet in deze rubriek ingedeeld.
29.1. | ertsen:
```

### flemish-vlarem-ii-annex-1-rubrics-21-29-2026-11-03 p-e1d0984ef03388aff71f3eed (context by lk-7016b71a-2f4a-42a2-af92-000000000054)

```text
29.1.1. | niet in rubriek 20.2.1 begrepen inrichtingen voor het behandelen van ertsen met een geïnstalleerde totale drijfkracht van:
29.1.1. | 1° | a) | | | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | 3 | | | | O
29.1.1. | 1° | b) | | | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | 3 | | | | O
29.1.1. | 2° | a) | | | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | 2 | | | | A
29.1.1. | 2° | b) | | | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | 2 | | | | A
29.1.1. | 3° | a) | | | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | 1 | | B | M2 | B
29.1.1. | 3° | b) | | | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | 1 | | B | M2 | B
29.1.2. | inrichtingen voor de opslag of overslag van ertsen, met uitzondering van de inrichtingen, vermeld in rubriek 48, met een oppervlakte van:
29.1.2. | 1° | 1 tot en met 10 ha | | | | | | | | 2 | T | | | A
29.1.2. | 2° | meer dan 10 ha | | | | | | | | 1 | | B | M2 | A
29.2. | de verwerking van ferrometalen: (de productie van ijzer en staal: zie rubriek 20.2.2)
29.2.1. | Walserijen
29.2.1. | 1° | warmwalsen met een capaciteit van meer dan 20 ton ruwstaal per uur | | | | | | | | 1 | E,M,X | A | M1 | B,S
29.2.1. | 2° | koudwalsen met een capaciteit van meer dan 10 ton ruwstaal per uur | | | | | | | | 1 | M,X | A | M1 | B,S
29.2.1. | 3° | overige walserijen | | | | | | | | 1 | M | A | M2 | B
29.2.2. | Staaldraadtrekkerijen | | | | | | | | | 1 | M | A | M2 | B
29.3. | non-ferrometalen: (inrichtingen voor de productie van non-ferrometalen: zie rubriek 20.2.4)
29.3.1. | walserijen of trekkerijen met een geïnstalleerde totale drijfkracht van:
29.3.1. | 1° | a) | | | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | 3 | | | | A
29.3.1. | 1° | b) | | | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | 3 | | | | A
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-f20c8035eb958842753517a1 (context by lk-7016b71a-2f4a-42a2-af92-000000000054)

```text
5.28.3.2.2.
5.28.3.2.2. (23/02/2017 - ...)
5.28.3.2.3.
5.28.3.2.3. (04/10/2014 - ...)
5.28.3.2.4.
5.28.3.2.4. (04/10/2014 - ...)
[Onderafdeling 5.28.3.3. Het Werkplan (ing. B.V.R. 19 januari 1999, art. 167)]
5.28.3.3.1.
5.28.3.3.1. (23/02/2017 - ...)
[Onderafdeling 5.28.3.4. Uitbating (ing. B.V.R. 19 januari 1999, art. 167)]
5.28.3.4.1.
5.28.3.4.1. (23/02/2017 - ...)
5.28.3.4.2.
5.28.3.4.2. (23/02/2017 - ...)
[Onderafdeling 5.28.3.5. Emissiegrenswaarden (ing. B.V.R. 19 januari 1999, art. 167)]
5.28.3.5.1.
5.28.3.5.1. (04/10/2014 - ...)
5.28.3.5.2.
5.28.3.5.2. (04/10/2014 - ...)
5.28.3.5.3.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-c85ce9b974f873c84cb0892e (cited by lk-7016b71a-2f4a-42a2-af92-000000000054)

```text
5.28.3.5.3. (01/05/1999 - ...)
[Afdeling 5.28.4. Andere meststoffen (ing. BVR 3 mei 2019, art. 157, I: 1 oktober 2019)]
[Toepassingsgebied (ing. BVR 3 mei 2019, art. 157, I: 1 oktober 2019)]
5.28.4.1.
5.28.4.1. (26/11/2022 - ...)
[Verbods- en afstandsregels (ing. BVR 3 mei 2019, art. 157, I: 1 oktober 2019)]
5.28.4.2.
5.28.4.2. (01/10/2019 - ...)
[Uitvoering van opslagplaatsen (ing. BVR 3 mei 2019, art. 157, I: 1 oktober 2019)]
5.28.4.3.
5.28.4.3. (01/10/2019 - ...)
HOOFDSTUK 5.29. METALEN
5.29.0.1.
5.29.0.1. (20/09/2013 - ...)
5.29.0.2.
5.29.0.2. (... - ...)
5.29.0.3.
5.29.0.3. (19/04/2013 - ...)
5.29.0.4.
5.29.0.4. (05/09/2016 - ...)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-05dcdc37b8350926846e49dd (context by lk-7016b71a-2f4a-42a2-af92-000000000054)

```text
5.29.0.5.
5.29.0.5. (19/04/2013 - ...)
5.29.0.6.
5.29.0.6. (04/11/2026 - ...)
5.29.0.7.
5.29.0.7. (23/02/2017 - ...)
5.29.0.8.
5.29.0.8. (01/10/2019 - ...)
5.29.0.9.
5.29.0.9. (23/02/2017 - ...)
5.29.0.9bis.
5.29.0.9bis. (23/02/2017 - ...)
5.29.0.10.
5.29.0.10. (31/03/2012 - ...)
5.29.0.11.
5.29.0.11. (23/02/2017 - ...)
5.29.0.12.
5.29.0.12. (01/10/2019 - ...)
HOOFDSTUK 5.30. BOUWMATERIALEN EN MINERALE PRODUKTEN
[Afdeling 5.30.0. Algemene bepalingen]
```

### flemish-vlarem-ii-1995 p-4d7bf5a75e041d09dcd648fc (context by lk-7016b71a-2f4a-42a2-af92-000000000061)

```text
ART. 4.6.0.4. (vanaf )
Lichtreclame mag de normale intensiteit van de openbare verlichting niet overtreffen.
```

### flemish-vlarem-ii-1995 p-df29bf29e25eeb6d12211992 (cited by lk-7016b71a-2f4a-42a2-af92-000000000061)

```text
ART. 4.7.0.2. (vanaf )
Voor bestaande installaties dient bij de toepassing van de eis met betrekking tot het gebruik van de beste beschikbare technieken zoals gesteld in artikel 4.7.0.1. § 1, rekening gehouden met:
1° de technische kenmerken van de inrichting;
2° de gebruiksgraad en de residuele levensduur van de inrichting;
3° de aard en het volume van de verontreinigende emissies van de inrichting;
4° de wenselijkheid geen overmatige hoge kosten te veroorzaken voor de betrokken inrichting, met name rekening houdende met de economische situatie van de tot de betrokken categorie behorende ondernemingen.
```

### flemish-vlarem-ii-1995 p-94bed4ec810fb528563e5e73 (context by lk-7016b71a-2f4a-42a2-af92-000000000061)

```text
ART. 4.8.0.1. (vanaf )
[... (opgeh. B.V.R. 5 december 2003, art. 10.2.1, I: 1 juni 2004) ]
```

### flemish-vlarem-ii-1995 p-d2b6ca071fde00c9550f4e97 (context by lk-7016b71a-2f4a-42a2-af92-000000000061)

```text
ART. 4.4.6.1.3. (vanaf 2009-03-01 tot 2026-12-11)
Het meet- en beheersprogramma van de subafdeling 4.4.6.2 is niet van toepassing op de volgende apparaten :
1° onderdelen op onderdruk;
2° bronnen in leidingen met een diameter kleiner dan 0,5" (12,7 mm) en knelfittingen;
3° technisch dichte apparaten zoals gedefinieerd in hoofdstuk IV van bijlage 4.4.6.
```

### flemish-vlarem-ii-1995 p-ba284db22b1bb861fb42f38d (cited by lk-7016b71a-2f4a-42a2-af92-000000000061)

```text
ART. 4.7.0.1. (vanaf 2009-03-01)
Onverminderd de bepalingen terzake water-, bodem-, grondwater- en luchtverontreiniging en afvalstoffenbeheersing moeten overeenkomstig de Richtlijn 87/217/EEG bij het gebruik van asbest en werken met asbesthoudende produkten de nodige maatregelen getroffen om ervoor te zorgen dat emissies van asbest in het milieu en afvalstoffen van asbest voor zover dat met redelijke middelen mogelijk is aan de bron worden verminderd en voorko-men. Bij gebruik van asbest impliceren deze maatregelen dat gebruik wordt gemaakt van de beste beschikbare technieken, met inbegrip van recycling of behandeling waar zulks dienstig is.
Tevens dienen de nodige maatregelen getroffen om ervoor te zorgen dat:
1° tijdens het vervoer, het laden en het lossen van afvalstoffen die asbestvezels of asbeststof bevatten, deze vezels en stof niet vrijkomen in de lucht en geen vloeistoffen worden verloren die asbestvezels kunnen bevatten;
2° afvalstoffen die asbestvezels of -stof bevatten, indien gestort op plaatsen waar zulks met vergunning mogelijk is, zodanig worden behandeld, zijn verpakt of afgedekt, met inachtneming van de plaatselijke omstandigheden, dat er geen asbestdeeltjes in het milieu terechtkomen;
3° activiteiten die verbonden zijn aan het werken met asbest bevattende produkten geen noemenswaardige milieu-verontreiniging door asbestvezels of -stof veroorzaken;
4° bij de sloop van asbestbevattende gebouwen, constructies en in-stallaties en het verwijderen van asbest of asbesthoudende materialen daaruit, waarbij asbestvezels of asbeststof kunnen vrijkomen, geen asbest in het milieu terechtkomt.
```

### flemish-vlarem-ii-1995 p-a7cb7e8966a0b862be6a544d (context by lk-7016b71a-2f4a-42a2-af92-000000000061)

```text
§ 2. De volgende asbesthoudende toepassingen kunnen zelf worden verwijderd voor zover deze via eenvoudige handelingen (bvb. vlot losschroeven) kunnen worden weggenomen :
1° hechtgebonden asbest die niet beschadigd is of waarbij er geen vrije vezels zichtbaar zijn en waarbij verwijdering geen aanleiding geeft tot een wijziging van de toestand;
2° hechtgebonden asbest die beschadigd is of waarbij er vrije vezels zichtbaar zijn en die verwerkt is in een buitentoepassing waarbij geen derden aanwezig zijn, voor zover de verwijdering geen aanleiding geeft tot een wijziging van de toestand;
3° asbesthoudende koorden, dichtingen of pakkingen, remvoeringen en analoge materialen.
Andere toepassingen mogen alleen verwijderd worden door gespecialiseerde bedrijven.
```

### flemish-vlarem-ii-1995 p-b89ed2b8852b740d313b6ad0 (context by lk-7016b71a-2f4a-42a2-af92-000000000061)

```text
[ Laden en lossen van goederen bij inrichtingen met een overdekte laad- en losplaats (ing. BVR 18 maart 2016, art. 22, I: 5 september 2016)]
4.5.7.1.3.
4.5.7.1.3. (05/09/2016 - ...)
[Laden en lossen van goederen bij inrichtingen met een inpandige laad- en losplaats (ing. BVR 18 maart 2016, art. 22, I: 5 september 2016)]
4.5.7.1.4.
4.5.7.1.4. (05/09/2016 - ...)
[Manoeuvreren van de vrachtwagen (ing. BVR 18 maart 2016, art. 22, I: 5 september 2016)]
4.5.7.1.5.
4.5.7.1.5. (05/09/2016 - ...)
HOOFDSTUK 4.6. BEHEERSING VAN HINDER DOOR LICHT
4.6.0.1.
4.6.0.1. (... - ...)
4.6.0.2.
4.6.0.2. (... - ...)
4.6.0.3.
4.6.0.3. (... - ...)
4.6.0.4.
4.6.0.4. (... - ...)
4.6.0.5.
4.6.0.5. (01/10/2019 - ...)
```

### flemish-vlarem-ii-1995 p-8617d1a3faa56c4edddc22ce (cited by lk-7016b71a-2f4a-42a2-af92-000000000061)

```text
HOOFDSTUK 4.7. BEHEERSING VAN ASBEST
4.7.0.1.
4.7.0.1. (01/03/2009 - ...)
4.7.0.2.
4.7.0.2. (... - ...)
4.7.0.3.
4.7.0.3. (01/10/2019 - ...)
[HOOFDSTUK 4.8. ...]
4.8.0.1.
4.8.0.1. (... - ...)
4.8.0.2.
4.8.0.2. (... - ...)
4.8.0.3.
4.8.0.3. (... - ...)
4.8.0.4.
4.8.0.4. (... - ...)
[HOOFDSTUK 4.9 ... (opgeh. BVR 8 juli 2022, art. 72, I: 23 december 2022)]
[Afdeling 4.9.1. ... (opgeh. BVR 8 juli 2022, art. 72, I: 23 december 2022)]
4.9.1.1.
4.9.1.1. (23/12/2022 - ...)
```

### flemish-vlarem-ii-1995 p-65a4c9045315bd76ca7f1ca9 (context by lk-7016b71a-2f4a-42a2-af92-000000000061)

```text
4.9.1.2.
4.9.1.2. (23/12/2022 - ...)
4.9.1.3.
4.9.1.3. (23/12/2022 - ...)
[Afdeling 4.9.2. ... (opgeh. BVR 8 juli 2022, art. 72, I: 23 december 2022)]
4.9.2.1.
4.9.2.1. (23/12/2022 - ...)
4.9.2.2.
4.9.2.2. (23/12/2022 - ...)
[Afdeling 4.9.3. ... (opgeh. BVR 8 juli 2022, art. 72, I: 23 december 2022)]
4.9.3.1.
4.9.3.1. (23/12/2022 - ...)
4.9.3.2.
4.9.3.2. (23/12/2022 - ...)
4.9.3.3.
4.9.3.3. (23/12/2022 - ...)
4.9.3.4.
4.9.3.4. (23/12/2022 - ...)
[HOOFDSTUK 4.10 EMISSIES VAN BROEIKASGASSEN]
Afdeling 4.10.1. [BKG-emissies (verv. BVR 7 juni 2013, art. 81, I: 20 september 2013)]
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-e9ce584ab38ebd8b05c81a6c (context by lk-7016b71a-2f4a-42a2-af92-000000000061)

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

### flemish-vlarem-ii-1995-codex-2026-12-13 p-6e2ce7b76bd8a461dacf1ea1 (cited by lk-7016b71a-2f4a-42a2-af92-000000000061)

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

### flemish-vlarem-ii-1995-codex-2026-12-13 p-250105fbd372b82b61d3b7f1 (context by lk-7016b71a-2f4a-42a2-af92-000000000061)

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

### flemish-vlarem-ii-1995-codex-2026-12-13 p-dc7b579358dae258c084c1e4 (context by lk-7016b71a-2f4a-42a2-af92-000000000061)

```text
4.5.7.1.2.
4.5.7.1.2. (05/09/2016 - ...)
[ Laden en lossen van goederen bij inrichtingen met een overdekte laad- en losplaats (ing. BVR 18 maart 2016, art. 22, I: 5 september 2016)]
4.5.7.1.3.
4.5.7.1.3. (05/09/2016 - ...)
[Laden en lossen van goederen bij inrichtingen met een inpandige laad- en losplaats (ing. BVR 18 maart 2016, art. 22, I: 5 september 2016)]
4.5.7.1.4.
4.5.7.1.4. (05/09/2016 - ...)
[Manoeuvreren van de vrachtwagen (ing. BVR 18 maart 2016, art. 22, I: 5 september 2016)]
4.5.7.1.5.
4.5.7.1.5. (05/09/2016 - ...)
HOOFDSTUK 4.6. BEHEERSING VAN HINDER DOOR LICHT
4.6.0.1.
4.6.0.1. (... - ...)
4.6.0.2.
4.6.0.2. (... - ...)
4.6.0.3.
4.6.0.3. (... - ...)
4.6.0.4.
4.6.0.4. (... - ...)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-4d38640b17427e9fd6422636 (cited by lk-7016b71a-2f4a-42a2-af92-000000000061)

```text
4.6.0.5.
4.6.0.5. (01/10/2019 - ...)
HOOFDSTUK 4.7. BEHEERSING VAN ASBEST
4.7.0.1.
4.7.0.1. (01/03/2009 - ...)
4.7.0.2.
4.7.0.2. (... - ...)
4.7.0.3.
4.7.0.3. (01/10/2019 - ...)
[HOOFDSTUK 4.8. ...]
4.8.0.1.
4.8.0.1. (... - ...)
4.8.0.2.
4.8.0.2. (... - ...)
4.8.0.3.
4.8.0.3. (... - ...)
4.8.0.4.
4.8.0.4. (... - ...)
[HOOFDSTUK 4.9 ... (opgeh. BVR 8 juli 2022, art. 72, I: 23 december 2022)]
[Afdeling 4.9.1. ... (opgeh. BVR 8 juli 2022, art. 72, I: 23 december 2022)]
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-2e998f5edcc1c6773802f5e1 (context by lk-7016b71a-2f4a-42a2-af92-000000000061)

```text
4.9.1.1.
4.9.1.1. (23/12/2022 - ...)
4.9.1.2.
4.9.1.2. (23/12/2022 - ...)
4.9.1.3.
4.9.1.3. (23/12/2022 - ...)
[Afdeling 4.9.2. ... (opgeh. BVR 8 juli 2022, art. 72, I: 23 december 2022)]
4.9.2.1.
4.9.2.1. (23/12/2022 - ...)
4.9.2.2.
4.9.2.2. (23/12/2022 - ...)
[Afdeling 4.9.3. ... (opgeh. BVR 8 juli 2022, art. 72, I: 23 december 2022)]
4.9.3.1.
4.9.3.1. (23/12/2022 - ...)
4.9.3.2.
4.9.3.2. (23/12/2022 - ...)
4.9.3.3.
4.9.3.3. (23/12/2022 - ...)
4.9.3.4.
4.9.3.4. (23/12/2022 - ...)
```

### flemish-vlarem-ii-1995 p-dbb91123f49de3b3af9b78c6 (context by lk-7016b71a-2f4a-42a2-af92-000000000065)

```text
ART. 5.3.2.2. (vanaf )
Voor de lozingen van bedrijfsafval­wa­ters in openbare riolering dienen ze vóór de lozing in een opvang­sys­teem of in een afval­wa­ter­behan­delings­in­stal­latie voor stede­lijk afval­water tenmin­ste een zo­danige voorbe­hande­ling te hebben onder­gaan als nodig is om, on­verminderd de emissie­grens­waarden die door dit regle­ment zijn opgelegd:
1° de gezondheid te beschermen van het personeel dat werkzaam is bij de opvangsystemen en de afval­water­behandelingsinstalla­ties;
2° ervoor te zorgen dat het opvangsysteem, de afval­waterbehan­de­lingsinstalla­tie en de bijhorende appara­tuur niet worden beschadigd;
3° ervoor te zorgen dat de werking van de afvalwa­ter­behande­lingsinstallatie en de zuivering van het slib niet worden gehinderd;
4° ervoor te zorgen dat lozingen uit de afvalwater­zui­verings­installaties geen nadelige invloed op het milieu hebben of verhinderen dat de ontvangende wateren aan de door dit regle­ment voorgeschreven milieu­kwaliteits­doelstellin­gen voldoen;
5° ervoor te zorgen dat slib op een uit milieu-oog­punt verant­woorde wijze veilig kan worden afge­voerd.
```

### flemish-vlarem-ii-1995 p-6b41eed069b5a47e27bb2daf (cited by lk-7016b71a-2f4a-42a2-af92-000000000065)

```text
ART. 5.4.1.1. (vanaf )
De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in de rubrieken 4 en 21 van de indelingslijst, zoals nader gepreciseerd in de hierna volgende afdelingen. De bepalingen van dit hoofdstuk zijn niet van toepassing op de drooginstallaties die een integrerend deel uitmaken van de spuitcabine met als enig doel het drogingsproces te activeren en waarvan de objecttemperatuur de 100°C niet overschrijdt.
```

### flemish-vlarem-ii-1995 p-65b8aee2c5415ac26efb8617 (context by lk-7016b71a-2f4a-42a2-af92-000000000065)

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

### flemish-vlarem-ii-1995-codex-2026-12-13 p-66200e048a640e2254cbcc43 (context by lk-7016b71a-2f4a-42a2-af92-000000000065)

```text
5.2.6.9.1.
5.2.6.9.1. (25/08/2008 - ...)
[Subafdeling 5.2.6.10. Overgangsbepalingen]
5.2.6.10.1.
5.2.6.10.1. (25/08/2008 - ...)
[Afdeling 5.2.7. Dierenbegraafplaatsen (ing. BVR 23 december 2011, art. 64, I: 31 maart 2012)]
5.2.7.1.
5.2.7.1. (20/09/2013 - ...)
5.2.7.2.
5.2.7.2. (31/03/2012 - ...)
5.2.7.3.
5.2.7.3. (31/03/2012 - ...)
HOOFDSTUK 5.3. HET LOZEN VAN AFVALWATER EN KOELWATER
5.3.0.1.
5.3.0.1. (... - ...)
Afdeling 5.3.1. Stedelijk afvalwater
5.3.1.1.
5.3.1.1. (... - ...)
5.3.1.2.
5.3.1.2. (... - ...)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-77c33c10ba9f06c961dc6a53 (cited by lk-7016b71a-2f4a-42a2-af92-000000000065)

```text
5.3.1.3.
5.3.1.3. (23/02/2017 - ...)
5.3.1.4.
5.3.1.4. (01/06/2012 - ...)
Afdeling 5.3.2. Bedrijfsafvalwaters
5.3.2.1.
5.3.2.2.
5.3.2.2. (... - ...)
5.3.2.3.
5.3.2.3. (01/06/2012 - ...)
5.3.2.4.
5.3.2.4. (26/11/2022 - ...)
HOOFDSTUK 5.4. BEDEKKINGSMIDDELEN (VERVEN, VERNISSEN, INKTEN, EMAILS, METAALPOEDERS EN ANALOGE PRODUKTEN, AFBIJT- EN BEITSMIDDELEN), KLEURSTOFFEN EN PIGMENTEN
Afdeling 5.4.1. Algemene bepalingen
5.4.1.1.
5.4.1.1. (... - ...)
5.4.1.2.
5.4.1.2. (05/09/2016 - ...)
5.4.1.3.
5.4.1.3. (23/02/2017 - ...)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-ee58551e5493dd62c3d3d24c (context by lk-7016b71a-2f4a-42a2-af92-000000000065)

```text
5.4.1.4.
5.4.1.4. (20/09/2013 - ...)
5.4.1.5.
5.4.1.5. (23/02/2017 - ...)
5.4.1.6.
5.4.1.6. (01/06/2015 - ...)
5.4.1.7.
5.4.1.7. (01/06/2015 - ...)
Afdeling 5.4.2. Produktie van lak, verf, drukinkten, kleur¬stof¬fen en/of pigmenten
5.4.2.1.
5.4.2.1. (... - ...)
5.4.2.2.
5.4.2.2. (01/06/2015 - ...)
5.4.2.3.
5.4.2.3. (05/09/2016 - ...)
5.4.2.3bis.
5.4.2.3bis. (23/02/2017 - ...)
5.4.2.4.
5.4.2.4. (... - ...)
5.4.2.5.
```

### flemish-vlarem-ii-1995 p-b284926b546801ce1f27dda8 (context by lk-7016b71a-2f4a-42a2-af92-000000000072)

```text
ART. 5.16.4.3.3. (vanaf )
Omheining
```

### flemish-vlarem-ii-1995 p-1ed03c5cc9766e97797175b3 (cited by lk-7016b71a-2f4a-42a2-af92-000000000072)

```text
§ 1. De vulposten en andere ruimten bedoeld in artikel 5.16.4.3.1., dienen omringd door een stevige en onbrandbare omheining van ten minste 2,50 m hoogte. In de zone binnen deze omheining is het verboden te roken en met gloeiende voorwerpen binnen te dringen, vuur te maken, er hout, schaafkrullen en andere gemakkelijk brandbare stoffen gedroogd gras inbegrepen te laten liggen.
```

### flemish-vlarem-ii-1995 p-141d075708fe6a7a8c356640 (context by lk-7016b71a-2f4a-42a2-af92-000000000072)

```text
§ 2. Aan al de toegangen tot de in § 1 bedoelde zone zijn op zichtbare wijze berichten aangeplakt betreffende het verbod te roken of vuur te maken en het verbod er binnen te treden zonder dienstredenen. Voormelde toegangen zijn voorzien van deuren die buiten de exploitatie-uren op slot zijn.
```

### flemish-vlarem-ii-1995 p-b62049e0be772a31f9ba7d97 (context by lk-7016b71a-2f4a-42a2-af92-000000000072)

```text
§ 5. Een aangepast blustoestel met poeder of kool­zuuranhydride dient ge­plaatst in de omgeving van de vulinstallatie.
```

### flemish-vlarem-ii-1995 p-d29f503520e3f72ef8464995 (cited by lk-7016b71a-2f4a-42a2-af92-000000000072)

```text
§ 6. Het is verboden te roken of onbeschermd vuur te maken op minder dan 5 m afstand van de vulin­stalla­tie. Dit verbod dient op in 't oog springen­de wijze en goed leesbaar of met reglementaire picto­grammen aange­bracht aan de buitenwand van elke toegangsdeur tot de in artikel 5.16.4.3.3. bedoelde omheinde zone.
```

### flemish-vlarem-ii-1995 p-b0690e7a52b18834fcf84a8f (context by lk-7016b71a-2f4a-42a2-af92-000000000072)

```text
§ 7. De recipiënten waarvan de keuringsdatum ver­streken is mogen niet worden gevuld.
```

