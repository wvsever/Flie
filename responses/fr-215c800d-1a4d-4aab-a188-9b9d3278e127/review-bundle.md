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
  "seconds": 16.4,
  "detail": "run by the remote factory executor at 928ea0a30fd8a8f6df582ea38fb9e835fe4833f8"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 10.3,
  "detail": "run by the remote factory executor at 928ea0a30fd8a8f6df582ea38fb9e835fe4833f8"
 }
]
```

## lk-7016b71a-2f4a-42a2-af92-000000000014

- inputSha256: `1180ea3349ceaefa929f0cb0cd6675a6f67d353ff0f9ee94a1111ed93c38d120`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-01beb889e46389217186c73a (context), flemish-vlarem-ii-1995/p-dbb91123f49de3b3af9b78c6 (cited), flemish-vlarem-ii-1995/p-6b41eed069b5a47e27bb2daf (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000014","kind":"obligation","title":"VLAREM archived industrial wastewater pretreatment","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-dbb91123f49de3b3af9b78c6","quote":"Voor de lozingen van bedrijfsafval­wa­ters in openbare riolering dienen ze vóór de lozing in een opvang­sys­teem of in een afval­wa­ter­behan­delings­in­stal­latie voor stede­lijk afval­water tenmin­ste een zo­danige voorbe­hande­ling te hebben onder­gaan als nodig is om, on­verminderd de emissie­grens­waarden die door dit regle­ment zijn opgelegd:\n1° de gezondheid te beschermen van het personeel dat werkzaam is bij de opvangsystemen en de afval­water­behandelingsinstalla­ties;\n2° ervoor te zorgen dat het opvangsysteem, de afval­waterbehan­de­lingsinstalla­tie en de bijhorende appara­tuur niet worden beschadigd;\n3° ervoor te zorgen dat de werking van de afvalwa­ter­behande­lingsinstallatie en de zuivering van het slib niet worden gehinderd;\n4° ervoor te zorgen dat lozingen uit de afvalwater­zui­verings­installaties geen nadelige invloed op het milieu hebben of verhinderen dat de ontvangende wateren aan de door dit regle­ment voorgeschreven milieu­kwaliteits­doelstellin­gen voldoen;\n5° ervoor te zorgen dat slib op een uit milieu-oog­punt verant­woorde wijze veilig kan worden afge­voerd."}],"actor":{"text":"Discharger of industrial wastewater into public sewers.","evidenceIds":["e1"]},"action":{"text":"Pretreat as needed to protect personnel, equipment, treatment, receiving environment and safe sludge disposal.","evidenceIds":["e1"]},"conditions":[{"text":"Before discharge to urban wastewater collection or treatment system.","evidenceIds":["e1"]}],"limitations":["Archived VLAREM II plain-text provision only; source includes historical versions with missing effective dates. Verify current consolidated provision, applicable classification, exemptions, permit conditions and authentic publication before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000015

- inputSha256: `b742516342c2b4f8ea23952a9b78ec294e50759d351e40b6544421c574ec63b7`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-0b51862bac06df15f9cb9289 (context), flemish-vlarem-ii-1995/p-9706b9a81ae8469647d98d50 (cited), flemish-vlarem-ii-1995/p-9c51ab8e48cb5b0274cd3b25 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000015","kind":"obligation","title":"VLAREM archived stable construction materials and supervision","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9706b9a81ae8469647d98d50","quote":"§ 1. Een stal dient gebouwd uit duurzame en degelijke materialen overeenkomstig een code van goede praktijk, of bij ontstentenis daarvan volgens de regels van goed vakmanschap, onder het toezicht van een architekt, een ingenieur-architect, een burgerlijk bouwkundig ingenieur, een industrieel ingenieur bouwkunde of een landbouwkundig ingenieur of een bio-ingenieur derwijze dat de hinder voor het leefmilieu wordt voorkomen of beperkt tot de normale burenlast."}],"actor":{"text":"Party constructing covered stable.","evidenceIds":["e1"]},"action":{"text":"Use durable sound materials and applicable good practice or workmanship under the listed qualified supervision.","evidenceIds":["e1"]},"limitations":["Archived VLAREM II plain-text provision only; source includes historical versions with missing effective dates. Verify current consolidated provision, applicable classification, exemptions, permit conditions and authentic publication before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000016

- inputSha256: `23a6ab33304e9ca7a196ef6f794396b808fac01edf2742b303da7940707accb9`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-9706b9a81ae8469647d98d50 (context), flemish-vlarem-ii-1995/p-9c51ab8e48cb5b0274cd3b25 (cited), flemish-vlarem-ii-1995/p-d728504d920e414c530ce438 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000016","kind":"obligation","title":"VLAREM archived stable floor manure impermeability","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9c51ab8e48cb5b0274cd3b25","quote":"§ 2. De volle vloeren van een stal zijn uitgevoerd in verhard materiaal. Ze moeten mestdicht zijn. Indien nodig dient de mestdichtheid verzekerd te worden door een mestbestendige afdichtingslaag. Deze vloeren hellen af teneinde een gemakkelijke afvoer van mest, mengmest of spoelwaters te verzekeren."}],"actor":{"text":"Party responsible for solid stable floors.","evidenceIds":["e1"]},"action":{"text":"Use hardened manure-tight materials, sealing if needed, and slope for drainage.","evidenceIds":["e1"]},"limitations":["Archived VLAREM II plain-text provision only; source includes historical versions with missing effective dates. Verify current consolidated provision, applicable classification, exemptions, permit conditions and authentic publication before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000019

- inputSha256: `29a70dbd323636b5ed1278a7a200543d57de5af16d60dadfc730fa40ab0dc19d`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-7f587e773f780f5c9fe9d66f (context), flemish-vlarem-ii-1995/p-f3480a381e2960978446f584 (cited), flemish-vlarem-ii-1995/p-a376648d0ab0d76ba372635d (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-b69f0973f014722afc544290 (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-1da3ef29fe149a95025b832b (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-628a88590184136c92f453f6 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-5c0d9e370c39e0b3a60adb8a (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-b9250e64cd084b951f8e0775 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-12b7640fec58a742f7080d15 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000019","kind":"definition","title":"VLAREM II art. 5.16.4.1.1: section 5.16.4 applies to installations of subrubric 16.4 (non-domestic filling of movable containers and supply of motor vehicles), not to loading and unloading tank trucks, tank wagons and tank containers","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f3480a381e2960978446f584","quote":"De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in subru-briek 16.4 van de indelingslijst.\nDeze bepalingen zijn niet van toepassing op het laden en lossen van tankwagens, tankwagons en laadketels."},{"id":"e2","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-1da3ef29fe149a95025b832b","versionId":"1553166","versionStart":"2026-11-03","quote":"inrichtingen voor het niet-huishoudelijk vullen van verplaatsbare recipiënten en voor de bevoorrading van motorvoertuigen, met uitzondering van de inrichtingen, vermeld in rubriek 16.9, met:"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-b9250e64cd084b951f8e0775","quote":"5.16.4.1.1. (... - ...)"}],"actor":{"text":"Operator of an installation of subrubric 16.4 of the classification list. The article states a scope and names no addressee; the operator is inferred.","evidenceIds":["e1","e2"]},"action":{"text":"Section 5.16.4 of VLAREM II applies to the installations of subrubric 16.4 of the classification list.","evidenceIds":["e1"]},"conditions":[{"text":"Subrubric 16.4 (annex 1, version from 3 November 2026) covers installations for the non-domestic filling of movable containers and for the supply of motor vehicles, except the installations of rubric 16.9. Domestic filling is outside it.","evidenceIds":["e2"]}],"exceptions":[{"text":"Section 5.16.4 does not apply to the loading and unloading of tank trucks (tankwagens), tank wagons (tankwagons) and tank containers (laadketels).","evidenceIds":["e1"]}],"timing":[{"text":"The archived Codex lists art. 5.16.4.1.1 as one version without a recorded start or end date ('(... - ...)'), still listed in the copy with the versions in force on 13 December 2026. The start date is unknown.","evidenceIds":["e1","e3"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (Flemish government decree of 1 June 1995). The text of art. 5.16.4.1.1 is identical in the archived copy with the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13). The Belgian Official Gazette text was not archived and not compared, so wording and dates rest on the publisher.","Other parts of VLAREM II are not switched off by this article. The section heading in the archived table of contents limits supply of motor vehicles to LPG ('bevoorrading van motorvoertuigen met lpg'); subrubric 16.4 itself does not name LPG. Rubric 16.9 is natural gas (aardgas, p-f4e936e7713ea3bec94aff03 in the copy of 13 December 2026).","Art. 5.17.3.2.11 also applies subsection 5.16.4.2 to movable containers in certain gas stores; see lk-322ffdd6-2134-44c2-9349-c4c4fe18e1cc.","LR5 improvement 2026-12-23 (after the independent review claude-20261223-rv18a): section, activities and the rubric 16.9 exception named, 'laadketels' translated as tank containers, title and version note corrected.","The register link (water management and groundwater extraction) is inherited from the original research and does not describe this subject; no better register entry was chosen.","Research proposition only; empty arrays do not establish the absence of conditions. Whether an installation is classified, its permit conditions and later changes must be checked before use. Not legal advice and no executable rule."],"authorityType":"LEGISLATION"}
```

## lk-7016b71a-2f4a-42a2-af92-000000000023

- inputSha256: `2a000e9f070422d0db9f50aea363b080f0bf94cb89e01f9bfda1053457cc645f`
- dependencyDigests: `{"lk-7016b71a-2f4a-42a2-af92-000000000071": "db2c06019a402213330c6bb56c9ea6ce3cd9727fe12a0fd322898ad4895037ab"}`
- passages: flemish-vlarem-ii-1995/p-e6249209530e21e0df7f2737 (context), flemish-vlarem-ii-1995/p-f0fa412639a6518aa9b7725f (cited), flemish-vlarem-ii-1995/p-341271ee897eb3b3c7221689 (context), flemish-vlarem-ii-1995/p-7f587e773f780f5c9fe9d66f (context), flemish-vlarem-ii-1995/p-f3480a381e2960978446f584 (cited), flemish-vlarem-ii-1995/p-a376648d0ab0d76ba372635d (context), flemish-vlarem-ii-1995/p-7154dd605119aa7d0498048c (context), flemish-vlarem-ii-1995/p-522dacacc5141a0894b839f1 (cited), flemish-vlarem-ii-1995/p-bff240903245902c40108b56 (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-b69f0973f014722afc544290 (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-1da3ef29fe149a95025b832b (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-628a88590184136c92f453f6 (context), flemish-vlarem-ii-1995/p-637a1a9ef5859b06378deeb3 (context), flemish-vlarem-ii-1995/p-ba11f56aec238238b457aeb8 (context), flemish-vlarem-ii-1995/p-1bf5e024841236a2a25747f7 (cited), flemish-vlarem-ii-1995/p-454f1418c0b7bd43c8494a72 (cited), flemish-vlarem-ii-1995/p-e2901c5de158e68d05139612 (context), flemish-vlarem-ii-1995/p-ea26e5b91cc1b5abae5f619b (cited), flemish-vlarem-ii-1995/p-10aaa2c61c4bdef3aaa03ef6 (cited), flemish-vlarem-ii-1995/p-8d0ffaeaf86966438f146ba1 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-b9250e64cd084b951f8e0775 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-12b7640fec58a742f7080d15 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-054c6bfc59de173dcc4aaa1d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000023","kind":"threshold","title":"VLAREM II art. 5.16.4.3.2 § 2 (filling centres for movable LPG containers): at least 5 m between the filling post and the public road or neighbouring properties, or at least 3 m with a solid gas-tight wall at least 2.5 m high and a path of at least 5 m around it","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f0fa412639a6518aa9b7725f","quote":"§ 2. Tussen de vulpost enerzijds en de openbare weg en de naburige eigendommen anderzijds, dient een afstand,gemeten in horizontale projectie, te bestaan van tenminste 5 m. Deze afstand mag tot 3 m worden beperkt wanneer tussen de vulpost en de openbare weg, respectievelijk de naburige eigendom, een volle, gasdichte en onbrandbare muur van tenminste 2,5 m hoogte is geplaatst, derwijze dat de afstand tussen voornoemde elementen, in horizontale projectie omheen deze muur gemeten, tenminste 5 m bedraagt."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f3480a381e2960978446f584","quote":"De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in subru-briek 16.4 van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-522dacacc5141a0894b839f1","quote":"Subafdeling 5.16.4.3. [Vulcentra voor verplaatsbare recipiënten die vloeibaar gemaakte petroleumgassen bevatten (verv. BVR 23 december 2011, art. 83, I: 31 maart 2012)]"},{"id":"e4","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-1da3ef29fe149a95025b832b","versionId":"1553166","versionStart":"2026-11-03","quote":"inrichtingen voor het niet-huishoudelijk vullen van verplaatsbare recipiënten en voor de bevoorrading van motorvoertuigen, met uitzondering van de inrichtingen, vermeld in rubriek 16.9, met:"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bff240903245902c40108b56","quote":"[Subafdeling 5.16.4.4. Bevoorradingsstations van motorvoertuigen met lpg (verv. BVR 16 mei 2014, art. 215, I: 4 oktober 2014)]"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1bf5e024841236a2a25747f7","quote":"§ 1. Voor de toepassing van de hierna volgende voorwaarden wordt aangenomen dat de vulpost begrensd is door de ruimte, bepaald door het geheel der punten die op minder dan 3 m van het uiteinde van de buisleidingen of de vulslangen, in al hun mogelijke standen, gelegen zijn."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-454f1418c0b7bd43c8494a72","quote":"§ 2. Het gedeelte van de in § 1 bepaalde ruimte, dat van de rest van deze ruimte, welke de vulinstallaties omvat, ge-scheiden is door een volle muur van 2,50 m hoogte, maakt geen deel uit van de vulpost."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ea26e5b91cc1b5abae5f619b","quote":"§ 4. De plaatsen voor het ontgassen van de recipinten en andere bijzondere werken waardoor gassen kunnen vrijkomen, vergroot met een veiligheidszone van 3 m breedte, zijn aan dezelfde voorwaarden onderworpen als deze betreffende de vulposten.\nIn geval deze werken in een lokaal worden uitgevoerd dan is het geheel van het lokaal aan dezelfde voorwaarden onder-worpen als de vulposten."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-10aaa2c61c4bdef3aaa03ef6","quote":"§ 5. De plaatsen waar de pompen, compressoren, verschillende toestellen en onderdelen zijn opgesteld, zijn aan dezelfde voorwaarden onderworpen als deze betreffende de vulposten.\nIn geval deze elementen in een lokaal zijn ingericht, dan is het geheel van het lokaal aan dezelfde voorwaarden onderworpen als de vulposten.\nIndien deze elementen in open lucht zijn opgesteld, dan zijn deze voorschriften van toepassing in de ruimte begrensd door het geheel van punten gelegen op 1,50 m van deze elementen en van ieder punt waar een ontsnapping van gas te vrezen is."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f3480a381e2960978446f584","quote":"Deze bepalingen zijn niet van toepassing op het laden en lossen van tankwagens, tankwagons en laadketels."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-12b7640fec58a742f7080d15","quote":"5.16.4.3.2. (... - ...)"}],"actor":{"text":"Operator of a filling centre for movable containers holding liquefied petroleum gases (subsection 5.16.4.3, installations of subrubric 16.4). § 2 names no addressee; the operator is inferred from the nature of VLAREM II operating conditions.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Keep a distance of at least 5 m, measured in horizontal projection, between the filling post and the public road and between the filling post and neighbouring properties.","evidenceIds":["e1"]},"conditions":[{"text":"Section 5.16.4 applies to installations of subrubric 16.4: non-domestic filling of movable containers and supply of motor vehicles, except installations of rubric 16.9.","evidenceIds":["e2","e4"]},{"text":"The rule is in subsection 5.16.4.3, filling centres for movable containers that hold liquefied petroleum gases. Stations that supply motor vehicles with LPG have their own subsection 5.16.4.4.","evidenceIds":["e3","e5"]},{"text":"The filling post (vulpost) is the space of all points less than 3 m from the ends of the pipes or filling hoses in all their possible positions, without the part separated by a solid wall 2.50 m high from the rest of the space that contains the filling installations (art. 5.16.4.3.1 §§ 1 and 2). It is not the whole filling centre.","evidenceIds":["e6","e7"]},{"text":"The same conditions apply to: places for degassing containers and for other special work that can release gas, enlarged by a safety zone 3 m wide, and the whole room if that work is done indoors (§ 4); places with pumps, compressors, devices and parts, the whole room if they are indoors and, in the open air, the space within 1.50 m of them and of every point where gas may escape (§ 5). The distance is therefore also kept from those places.","evidenceIds":["e8","e9"]}],"exceptions":[{"text":"The distance may be reduced to 3 m if a solid, gas-tight and non-combustible wall at least 2.5 m high stands between the filling post and the public road, or between the filling post and the neighbouring property, so placed that the distance between them, measured in horizontal projection around the wall, is at least 5 m.","evidenceIds":["e1"]},{"text":"Section 5.16.4 does not apply to the loading and unloading of tank trucks, tank wagons and tank containers (art. 5.16.4.1.1).","evidenceIds":["e10"]}],"timing":[{"text":"The archived Codex lists art. 5.16.4.3.2 as one version without a recorded start or end date ('(... - ...)'), still listed in the copy with the versions in force on 13 December 2026. The start date is unknown.","evidenceIds":["e1","e11"]}],"quantities":[{"text":"Normal distance: at least 5 m, in horizontal projection (inclusive minimum).","evidenceIds":["e1"]},{"text":"Reduced distance: down to 3 m, in horizontal projection.","evidenceIds":["e1"]},{"text":"Wall: at least 2.5 m high (inclusive minimum).","evidenceIds":["e1"]},{"text":"Path around the wall: at least 5 m, in horizontal projection (inclusive minimum).","evidenceIds":["e1"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (Flemish government decree of 1 June 1995). The text of art. 5.16.4.3.2 is identical in the archived copy with the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13). The Belgian Official Gazette text was not archived and not compared, so wording and dates rest on the publisher.","§ 3 of the article sets a further distance of at least 3 m from places without the ban on open fire: lk-7016b71a-2f4a-42a2-af92-000000000072.","Open point for existing installations: art. 3.2.1.1 (p-c838b76466f43dc529bb350a) disapplies siting rules ('inplantingsregels') where they would prevent the acquired right to operate. The archived text does not settle whether this distance is such a siting rule.","Existing installations: art. 3.2.1.2 § 3 (p-5b539a484b5d330c5db0b562) applies stricter rules of VLAREM II to installations with a running permit from 1 January 1996, and emission or construction standards for new installations from 1 January 1999 where no specific rule for existing installations exists. Whether an older permit still matters for a given installation is unknown.","LR5 improvement 2026-12-23 (after the independent review claude-20261223-rv18a): subsection scope, filling-post definition, extension of §§ 4 and 5 and the horizontal measurement of every distance added; 'or designer' removed because the text names no addressee; title and version note corrected.","The register link (water management and groundwater extraction) is inherited from the original research and does not describe this subject; no better register entry was chosen.","Research proposition only; empty arrays do not establish the absence of conditions. Whether an installation is classified, its permit conditions and later changes must be checked before use. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"DEPENDS_ON","target":"lk-7016b71a-2f4a-42a2-af92-000000000071","evidenceIds":["e6","e7"],"note":"The rule uses the term filling post (vulpost), which art. 5.16.4.3.1 §§ 1 and 2 delimit in the target."}]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000034

- inputSha256: `9d9e1a24f85dbbdd38c482876fb690907b42dcf5dd2409e57db5071ee6a78cf2`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-76fa8e39ff9dd555ac127553 (context), flemish-vlarem-ii-1995/p-379daac53469eedce8a058f7 (cited), flemish-vlarem-ii-1995/p-5169e76334764cb7f9491eec (context), flemish-vlarem-ii-1995/p-09551c0421e96ed133027ca0 (context), flemish-vlarem-ii-1995/p-b91530af477835aa355d543a (cited), flemish-vlarem-ii-1995/p-f4a738f4a0c32c6646e41b2e (cited), flemish-vlarem-ii-1995/p-b749efec27c5d65606202d98 (context), flemish-vlarem-ii-1995/p-f23aefc5662f85a6e11b0703 (context), flemish-vlarem-ii-1995/p-6d4d08decd7e29b9eed66276 (cited), flemish-vlarem-ii-1995/p-6919978d6af842816898b81e (context), flemish-environment-technical-update-decree-2011-12-23/p-8fc59bd65a745cd0f7e4ec24 (context), flemish-environment-technical-update-decree-2011-12-23/p-44b50ab7535ae4b0a658377d (cited), flemish-environment-technical-update-decree-2011-12-23/p-b6ab144842a5066600edded9 (context), special-act-institutional-reform-1980-08-08/p-cc6ee01ba2629ecd67edd4db (context), special-act-institutional-reform-1980-08-08/p-1fa46494327cc1183e91413e (cited), special-act-institutional-reform-1980-08-08/p-c2f8bcc6679ec37218cf662c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000034","kind":"prohibition","title":"Historical, repealed wording of VLAREM II art. 6.2.1.2 § 1 (undated version; section 6.2.1 repealed by art. 197 of the Flemish government decree of 23 December 2011, from 31 March 2012 according to Codex): no domestic wastewater into the rainwater part of a separate sewer and no rainwater into its wastewater part; not a current rule, and no direct current counterpart for non-classified discharges was found in the archived VLAREM II","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-379daac53469eedce8a058f7","quote":"§ 1. Het is ver­boden huishoudelijk af­val­water te lozen in het gedeelte van een geschei­den rio­lering be­stemd voor de afvoer van hemel­wa­ter. De lozing van hemel­water is verboden in het gedeelte van een gescheiden riolering be­stemd voor de afvoer van afval­water."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b91530af477835aa355d543a","quote":"Afdeling 6.2.1. [... (opgeh. BVR 23 december 2011, art. 197, I: 31 maart 2012)]"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f4a738f4a0c32c6646e41b2e","quote":"6.2.1.2.\n6.2.1.2. (... - ...)\n6.2.1.2. (... - ...)"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6d4d08decd7e29b9eed66276","quote":"ART. 6.2.1.2. (vanaf )\n..."},{"id":"e5","sourceId":"flemish-environment-technical-update-decree-2011-12-23","passageId":"p-44b50ab7535ae4b0a658377d","versionStart":"2012-03-31","quote":"In hetzelfde besluit wordt afdeling 6.2.1, die bestaat uit artikel 6.2.1.1 tot en met artikel 6.2.1.4, gewijzigd bij de besluiten van de Vlaamse Regering van 19 januari 1999, 9 mei 2008 en 19 september 2008, opgeheven."},{"id":"e6","sourceId":"special-act-institutional-reform-1980-08-08","passageId":"p-1fa46494327cc1183e91413e","quote":"De besluiten worden verbindend vanaf de tiende dag na die van hun bekendmaking, tenzij zij een andere termijn bepalen."}],"actor":{"text":"Discharger using a separate sewer, under the historical wording only.","evidenceIds":["e1"]},"action":{"text":"Under the historical wording only: do not discharge domestic wastewater into the rainwater part of a separate sewer, nor rainwater into its wastewater part.","evidenceIds":["e1"]},"timing":[{"text":"Historical: the archived Codex consolidation (versions in force on 6 December 2026) heads section 6.2.1 as repealed by BVR 23 December 2011, art. 197, from 31 March 2012, and lists two undated versions of art. 6.2.1.2; the other version reads only '...'. The quoted wording has no start or end date in the archive and is not shown to apply today.","evidenceIds":["e2","e3","e4"]},{"text":"Repealed: art. 197 of the Flemish government decree of 23 December 2011 repeals section 6.2.1 of VLAREM II, consisting of arts. 6.2.1.1 to 6.2.1.4 (art. 6.2.1.2 included); Codex dates that article, and the decree's general commencement, from 31 March 2012.","evidenceIds":["e5"]},{"text":"Commencement of the repeal: under art. 84, 2° of the Special Act of 8 August 1980 on institutional reform, decrees of the community and regional governments become binding from the tenth day after the day of their publication unless they set another term. The decree of 23 December 2011 was published on 21 March 2012 and sets another date only for its arts. 19 and 22 to 25, so art. 197 took effect on 31 March 2012, the date Codex gives.","evidenceIds":["e6"]}],"limitations":["Corrected on 10 December 2026 (P1-079 follow-up, as for lk-7016b71a-2f4a-42a2-af92-000000000036): the earlier title and limitations presented this wording as a rule with only a general caveat. Both archived versions of art. 6.2.1.2 are undated (passages p-379daac53469eedce8a058f7 and p-6d4d08decd7e29b9eed66276); the section heading in the table of contents (p-b91530af477835aa355d543a) records the repeal of section 6.2.1 by BVR 23 December 2011, art. 197, from 31 March 2012. Codex Vlaanderen open data, read on 10 December 2026, links the '...' version (article version 1187324) to that article 197 as 'Opgeheven bij' from 31 March 2012 and gives the quoted version (1017128) no dates and no relation. Round 3 (10 December 2026): the repealing decree is now archived (flemish-environment-technical-update-decree-2011-12-23, Codex document 1021368, Codex text; Gazette 21 March 2012, numac 2012035294). Its art. 197 (passage p-44b50ab7535ae4b0a658377d), in chapter 3 on amendments of title II of VLAREM, repeals section 6.2.1, consisting of arts. 6.2.1.1 to 6.2.1.4 as amended by the decrees of 19 January 1999, 9 May 2008 and 19 September 2008, so the repeal now rests on the instrument and not only on Codex's annotation. Commencement: the decree has no general commencement article; arts. 218 and 219 (passages p-cf3da914e45c5c1fcfdc19b4 and p-cda405dd6afe0c830bedecd5) set other dates only for arts. 19 and 22 to 25, so art. 197 takes effect under the general rule for publication. Codex dates art. 197 from 31 March 2012, the tenth day after publication on 21 March 2012; that general rule is art. 84, 2° of the Special Act of 8 August 1980 on institutional reform (special-act-institutional-reform-1980-08-08, passage p-1fa46494327cc1183e91413e, quoted as e6 since Fable's review of 10 December 2026): decrees of the community and regional governments become binding from the tenth day after the day of their publication unless they set another term. The archived text of that act is Justel's current consolidation and carries no version dates in the archive; its notes on art. 84 show an amendment of 2024 to 1° (German translation) and none to 2°. The Gazette original of the 2011 decree was not compared. The start date of the quoted wording, and which of the amending decrees named in art. 197 gave it its last form, remain unknown. The only dated quote is e5, the repealing art. 197 (from 31 March 2012), so the version status that legal-review.py reports for this proposition (IN_FORCE) is that of the repeal, not of the quoted historical wording, which is undated and is not in force.","Current counterpart: none found. A search of the archived VLAREM II on 10 December 2026 found no current article that repeats this two-way prohibition for non-classified discharges; art. 6.2.2.1.2 § 2 (version from 8 April 2025, passage p-9fd6eb51f9a03d2f66c0ed78) reads only '...', so its content is unknown. The search does not prove that no such rule exists elsewhere.","Related current rules, narrower or different: art. 6.2.2.1.2 § 3 requires complete separation of wastewater and rainwater from roofs and paved surfaces when a separate sewer is laid or relaid (lk-834e357f-bfd2-480b-9494-36b9d7eb7d9c); art. 6.2.2.1.2 § 1 bars domestic wastewater from surface water or a rainwater drain where the public road has a public sewer, outside the individually optimised outlying area; for classified installations, art. 4.2.1.3 § 1 bars industrial wastewater from rainwater drains and the rainwater part of a separate sewer unless expressly permitted (lk-10a9832a-5e8e-4a71-9496-e9da61b37b3a) and § 4 requires separation (lk-bd62db85-b202-47f2-be85-d3ba2b67c161); the Rainwater Regulation 2023, art. 6, keeps rainwater separate from waste water at all times (lk-18dc1643-adc0-430d-93fb-4587b50b8433). None of these states the reverse ban on rainwater in the wastewater part in these words.","For Flie: do not show this wording as a rule for a site; any current separation duty comes from the propositions above, which are themselves unvalidated research.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000075

- inputSha256: `cdd9d1f0f4848f88754987c4ca9748978d77417c3ef8cf30d89d6f0a3d4727df`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-2fb1eacb6bff603c5985f7e0 (context), flemish-vlarem-ii-1995/p-0ab495ceaf5ab55574f0a13b (cited), flemish-vlarem-ii-1995/p-bc6dae8361fd61befba03b54 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000075","kind":"prohibition","title":"VLAREM archived Article 5.28.1.1 location restrictions","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0ab495ceaf5ab55574f0a13b","quote":"§ 1. Het is verboden een inrichting als bedoeld in artikel 5.28.1.1. te exploiteren:\n1° die geheel of gedeeltelijk gelegen is in een waterwingebied en/of een beschermingszone I, II of III of in een woongebied;\n2° waarvan de bedrijfsgebouwen en/of opslagruimten gelegen zijn op minder dan 100 m afstand van een woongebied."}],"actor":{"text":"Operator within article 5.28.1.1 scope","evidenceIds":["e1"]},"action":{"text":"Observe protected-zone and residential separation siting restrictions.","evidenceIds":["e1"]},"limitations":["Archived VLAREM II plain-text provision only; source includes historical versions with missing effective dates. Verify current consolidated provision, applicable classification, exemptions, permit conditions and authentic publication before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000076

- inputSha256: `22762e0e2b0a80ddba9bf68a9e1b5a18a32091cee6d35eaa373bc8cc556fec96`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-92279ebd0cde43d48ec0d600 (context), flemish-vlarem-ii-1995/p-7129ccafae14db76a2b47a44 (cited), flemish-vlarem-ii-1995/p-f4c6e7add427974e0a8752f5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000076","kind":"obligation","title":"VLAREM archived Rubber storage wall and ceiling fire safety","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7129ccafae14db76a2b47a44","quote":"§ 1. In de lokalen waarin rubber of rub­beren voor­werpen worden opge­slagen is het ver­boden wand- en plafondbedekking uit te voeren in licht brandba­re materialen, of materialen die bij brand giftige gassen afgeven.\nHet gebruik van poreuze materialen is slechts toege­laten wanneer deze zelfdovend zijn (NBN S21 - 203 categorie AO). Een attest, afgeleverd door een des­kundige, de leverancier of de installateur, dient door de exploitant ter inzage gehouden van de toezicht­houden­de ambtenaar."}],"actor":{"text":"Rubber storage operator","evidenceIds":["e1"]},"action":{"text":"Use compliant wall and ceiling materials, meet stated self-extinguishing criteria for porous material, and keep the certificate accessible.","evidenceIds":["e1"]},"limitations":["Archived VLAREM II plain-text provision only; source includes historical versions with missing effective dates. Verify current consolidated provision, applicable classification, exemptions, permit conditions and authentic publication before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000077

- inputSha256: `ae6f9827d1aa397d845486ba096d875406fea4ba8e9be5c8ecbb87db5df79138`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-93aa58bf82172f74882bb71d (context), flemish-vlarem-ii-1995/p-e0aef514b6026299a0c0026b (cited), flemish-vlarem-ii-1995/p-5af6cfb3d03e79ae17c7e034 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000077","kind":"obligation","title":"VLAREM archived Steam equipment construction and certification","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e0aef514b6026299a0c0026b","quote":"Onverminderd de voorschriften van het Koninklijk Besluit van 18 oktober 1991 betreffende de stoomtoestellen met betrekking tot de arbeidsveiligheid dienen de stoomtoestellen te beantwoorden aan de volgende voorschriften:\n1° de toestellen en hun toebehoren zijn gebouwd volgens een code van goede praktijk, en weerstaan aan de mechani-sche, thermische of chemische invloeden die zij bij het gebruik kunnen ondergaan; dit wordt bevestigd door een attest afgeleverd door een milieudeskundige erkend in de discipline toestellen en installaties onder druk, een bevoegd persoon of door de constructeur; in deze attesten wordt ondubbelzinnig verklaard dat de toestellen veilig kunnen gebruikt worden binnen de door de exploitant vooropgestelde bedrijfsomstandigheden;\n2° de stoomtoestellen dienen derwijze opgesteld dat het gevaar voor de buurt tot een minimum wordt beperkt;\n3° het gebruik van de toestellen en hun toebehoren gebeurt op een wijze dat geen gevaar of overdreven hinder door uitwasemingen, stof, reuk, geluid of trillingen ontstaat."}],"actor":{"text":"Steam equipment operator","evidenceIds":["e1"]},"action":{"text":"Meet the stated engineering and resistance criteria, obtain appropriate certification, and minimise surrounding hazards and nuisance.","evidenceIds":["e1"]},"limitations":["Archived VLAREM II plain-text provision only; source includes historical versions with missing effective dates. Verify current consolidated provision, applicable classification, exemptions, permit conditions and authentic publication before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000093

- inputSha256: `d564c192e96478e2df6b4129b5537a16cb45a3f0703f0dbf57496970e7b23c56`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-cb3965d2587a8cf8956257ce (context), flemish-vlarem-ii-1995/p-8d8861b4192ed970de25f680 (cited), flemish-vlarem-ii-1995/p-18cca76a7c99a674a506c81a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000093","kind":"obligation","title":"VLAREM archived Natural gas dispensing unit installation","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8d8861b4192ed970de25f680","quote":"De aflevereenheid moet zo zijn geïn­stalleerd dat:\n1° geen hinder wordt veroorzaakt aan het gasleveren­de bedrijf of andere gebruikers van aardgas;\n2° geen schade aan de binnenleiding wordt veroor­zaakt;\n3° de goede werking van andere toestellen, die op de binnenleiding zijn aangesloten, niet nadelig wordt be­nvloed;\n4° geen geluiden of trillingen in de binnenleiding ont­staan.\n5° deze inlaatzijdig is voorzien van een inrichting, die automatisch de eenheid uitschakelt en vergrendelt, zodra de druk in het leidinggedeelte voor de eenheid beneden een aanvaardbaar minimum daalt. (ing. B.V.R. 19 januari 1999, art. 148, I: 1 mei 1999)]"}],"actor":{"text":"Operator of natural gas dispensing unit","evidenceIds":["e1"]},"action":{"text":"Install the unit to prevent specified damage, interference and nuisance, and provide automatic shutdown and locking at low upstream pressure.","evidenceIds":["e1"]},"limitations":["Archived VLAREM II plain-text provision only; source includes historical versions with missing effective dates. Verify current consolidated provision, applicable classification, exemptions, permit conditions and authentic publication before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-01beb889e46389217186c73a (context by lk-7016b71a-2f4a-42a2-af92-000000000014)

```text
ART. 5.3.1.2. (vanaf )
Een afvalwaterbehandelingsinstallatie als bedoeld in subru­brieknummer 3.6. van de inde­lings­lijst moet zodanig worden ontworpen, aangepast, gebouwd, geëxploiteerd en onder­houden:
1° dat zij onder alle normale plaatselijke weersom­stan­dighe­den op bevredi­gende wijze kan blijven func­tio­neren; bij het ont­werpen van de instal­laties dient met seizoenschom­melingen in de belasting rekening te worden gehouden;
2° dat representatieve monsters kunnen worden ver­kregen van het inkomende afvalwater en van het ef­fluent van het behandel­de afvalwater voordat dit in het ontvan­gende oppervlak­te­water wordt geloosd.
```

### flemish-vlarem-ii-1995 p-dbb91123f49de3b3af9b78c6 (cited by lk-7016b71a-2f4a-42a2-af92-000000000014)

```text
ART. 5.3.2.2. (vanaf )
Voor de lozingen van bedrijfsafval­wa­ters in openbare riolering dienen ze vóór de lozing in een opvang­sys­teem of in een afval­wa­ter­behan­delings­in­stal­latie voor stede­lijk afval­water tenmin­ste een zo­danige voorbe­hande­ling te hebben onder­gaan als nodig is om, on­verminderd de emissie­grens­waarden die door dit regle­ment zijn opgelegd:
1° de gezondheid te beschermen van het personeel dat werkzaam is bij de opvangsystemen en de afval­water­behandelingsinstalla­ties;
2° ervoor te zorgen dat het opvangsysteem, de afval­waterbehan­de­lingsinstalla­tie en de bijhorende appara­tuur niet worden beschadigd;
3° ervoor te zorgen dat de werking van de afvalwa­ter­behande­lingsinstallatie en de zuivering van het slib niet worden gehinderd;
4° ervoor te zorgen dat lozingen uit de afvalwater­zui­verings­installaties geen nadelige invloed op het milieu hebben of verhinderen dat de ontvangende wateren aan de door dit regle­ment voorgeschreven milieu­kwaliteits­doelstellin­gen voldoen;
5° ervoor te zorgen dat slib op een uit milieu-oog­punt verant­woorde wijze veilig kan worden afge­voerd.
```

### flemish-vlarem-ii-1995 p-6b41eed069b5a47e27bb2daf (context by lk-7016b71a-2f4a-42a2-af92-000000000014)

```text
ART. 5.4.1.1. (vanaf )
De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in de rubrieken 4 en 21 van de indelingslijst, zoals nader gepreciseerd in de hierna volgende afdelingen. De bepalingen van dit hoofdstuk zijn niet van toepassing op de drooginstallaties die een integrerend deel uitmaken van de spuitcabine met als enig doel het drogingsproces te activeren en waarvan de objecttemperatuur de 100°C niet overschrijdt.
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

### flemish-vlarem-ii-1995 p-d728504d920e414c530ce438 (context by lk-7016b71a-2f4a-42a2-af92-000000000016)

```text
§ 3. Het is verboden vloeren van stallen, mestkanalen en mestkelders te voorzien van overstorten of afleidingskanalen naar een oppervlaktewater, een openbare riolering, een kunstmatige afvoerweg voor regenwater of naar een verliesput.
```

### flemish-vlarem-ii-1995 p-7f587e773f780f5c9fe9d66f (context by lk-7016b71a-2f4a-42a2-af92-000000000019, lk-7016b71a-2f4a-42a2-af92-000000000023)

```text
ART. 5.16.3.1. (vanaf )
De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in de subrubriek 16.3 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-f3480a381e2960978446f584 (cited by lk-7016b71a-2f4a-42a2-af92-000000000019, lk-7016b71a-2f4a-42a2-af92-000000000023)

```text
ART. 5.16.4.1.1. (vanaf )
De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in subru-briek 16.4 van de indelingslijst.
Deze bepalingen zijn niet van toepassing op het laden en lossen van tankwagens, tankwagons en laadketels.
```

### flemish-vlarem-ii-1995 p-a376648d0ab0d76ba372635d (context by lk-7016b71a-2f4a-42a2-af92-000000000019, lk-7016b71a-2f4a-42a2-af92-000000000023)

```text
ART. 5.16.4.2.1. (vanaf )
Het is verboden verplaatsbare recipinten gevuld of bestemd om gevuld te worden met samengeperste, vloeibaar gemaakte of in oplossing gehouden gassen:
1° boven de toegelaten lading te vullen;
2° te vullen die niet beantwoorden aan de op deze recipiënten toepasselijke produktvoorschriften.
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-b69f0973f014722afc544290 (context by lk-7016b71a-2f4a-42a2-af92-000000000019, lk-7016b71a-2f4a-42a2-af92-000000000023)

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

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-1da3ef29fe149a95025b832b (cited by lk-7016b71a-2f4a-42a2-af92-000000000019, lk-7016b71a-2f4a-42a2-af92-000000000023)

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

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-628a88590184136c92f453f6 (context by lk-7016b71a-2f4a-42a2-af92-000000000019, lk-7016b71a-2f4a-42a2-af92-000000000023)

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

### flemish-vlarem-ii-1995-codex-2026-12-13 p-b9250e64cd084b951f8e0775 (cited by lk-7016b71a-2f4a-42a2-af92-000000000019, lk-7016b71a-2f4a-42a2-af92-000000000023)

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

### flemish-vlarem-ii-1995-codex-2026-12-13 p-12b7640fec58a742f7080d15 (cited by lk-7016b71a-2f4a-42a2-af92-000000000019, lk-7016b71a-2f4a-42a2-af92-000000000023)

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

### flemish-vlarem-ii-1995 p-e6249209530e21e0df7f2737 (context by lk-7016b71a-2f4a-42a2-af92-000000000023)

```text
§ 1. De ligging en de inrichting van de vulpost en van de vulinstallatie beletten dat het gas, zelfs plaatselijk, blijft hangen.
```

### flemish-vlarem-ii-1995 p-f0fa412639a6518aa9b7725f (cited by lk-7016b71a-2f4a-42a2-af92-000000000023)

```text
§ 2. Tussen de vulpost enerzijds en de openbare weg en de naburige eigendommen anderzijds, dient een afstand,gemeten in horizontale projectie, te bestaan van tenminste 5 m. Deze afstand mag tot 3 m worden beperkt wanneer tussen de vulpost en de openbare weg, respectievelijk de naburige eigendom, een volle, gasdichte en onbrandbare muur van tenminste 2,5 m hoogte is geplaatst, derwijze dat de afstand tussen voornoemde elementen, in horizontale projectie omheen deze muur gemeten, tenminste 5 m bedraagt.
```

### flemish-vlarem-ii-1995 p-341271ee897eb3b3c7221689 (context by lk-7016b71a-2f4a-42a2-af92-000000000023)

```text
§ 3. De vulpost dient daarenboven te zijn gelegen op minimum 3 m van alle plaatsen die niet onderworpen zijn aan het open vuurverbod.
```

### flemish-vlarem-ii-1995 p-7154dd605119aa7d0498048c (context by lk-7016b71a-2f4a-42a2-af92-000000000023)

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

### flemish-vlarem-ii-1995 p-522dacacc5141a0894b839f1 (cited by lk-7016b71a-2f4a-42a2-af92-000000000023)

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

### flemish-vlarem-ii-1995 p-bff240903245902c40108b56 (cited by lk-7016b71a-2f4a-42a2-af92-000000000023)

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

### flemish-vlarem-ii-1995 p-637a1a9ef5859b06378deeb3 (context by lk-7016b71a-2f4a-42a2-af92-000000000023)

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

### flemish-vlarem-ii-1995 p-ba11f56aec238238b457aeb8 (context by lk-7016b71a-2f4a-42a2-af92-000000000023)

```text
ART. 5.16.4.3.1. (vanaf )
Vulpost
```

### flemish-vlarem-ii-1995 p-1bf5e024841236a2a25747f7 (cited by lk-7016b71a-2f4a-42a2-af92-000000000023)

```text
§ 1. Voor de toepassing van de hierna volgende voorwaarden wordt aangenomen dat de vulpost begrensd is door de ruimte, bepaald door het geheel der punten die op minder dan 3 m van het uiteinde van de buisleidingen of de vulslangen, in al hun mogelijke standen, gelegen zijn.
```

### flemish-vlarem-ii-1995 p-454f1418c0b7bd43c8494a72 (cited by lk-7016b71a-2f4a-42a2-af92-000000000023)

```text
§ 2. Het gedeelte van de in § 1 bepaalde ruimte, dat van de rest van deze ruimte, welke de vulinstallaties omvat, ge-scheiden is door een volle muur van 2,50 m hoogte, maakt geen deel uit van de vulpost.
```

### flemish-vlarem-ii-1995 p-e2901c5de158e68d05139612 (context by lk-7016b71a-2f4a-42a2-af92-000000000023)

```text
§ 3. Indien de vulinstallatie is ondergebracht onder een afdak, al of niet met een muur aan een enkele zijde, dan wordt deze vulinstallatie beschouwd als een vulpost in open lucht.
```

### flemish-vlarem-ii-1995 p-ea26e5b91cc1b5abae5f619b (cited by lk-7016b71a-2f4a-42a2-af92-000000000023)

```text
§ 4. De plaatsen voor het ontgassen van de recipinten en andere bijzondere werken waardoor gassen kunnen vrijkomen, vergroot met een veiligheidszone van 3 m breedte, zijn aan dezelfde voorwaarden onderworpen als deze betreffende de vulposten.
In geval deze werken in een lokaal worden uitgevoerd dan is het geheel van het lokaal aan dezelfde voorwaarden onder-worpen als de vulposten.
```

### flemish-vlarem-ii-1995 p-10aaa2c61c4bdef3aaa03ef6 (cited by lk-7016b71a-2f4a-42a2-af92-000000000023)

```text
§ 5. De plaatsen waar de pompen, compressoren, verschillende toestellen en onderdelen zijn opgesteld, zijn aan dezelfde voorwaarden onderworpen als deze betreffende de vulposten.
In geval deze elementen in een lokaal zijn ingericht, dan is het geheel van het lokaal aan dezelfde voorwaarden onderworpen als de vulposten.
Indien deze elementen in open lucht zijn opgesteld, dan zijn deze voorschriften van toepassing in de ruimte begrensd door het geheel van punten gelegen op 1,50 m van deze elementen en van ieder punt waar een ontsnapping van gas te vrezen is.
```

### flemish-vlarem-ii-1995 p-8d0ffaeaf86966438f146ba1 (context by lk-7016b71a-2f4a-42a2-af92-000000000023)

```text
§ 6. Boven de vulpost bestaat er geen enkele verdieping. Het dak van het vullokaal bestaat uit lichte materialen.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-054c6bfc59de173dcc4aaa1d (context by lk-7016b71a-2f4a-42a2-af92-000000000023)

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

### flemish-vlarem-ii-1995 p-76fa8e39ff9dd555ac127553 (context by lk-7016b71a-2f4a-42a2-af92-000000000034)

```text
ART. 6.2.1.2. (vanaf )
```

### flemish-vlarem-ii-1995 p-379daac53469eedce8a058f7 (cited by lk-7016b71a-2f4a-42a2-af92-000000000034)

```text
§ 1. Het is ver­boden huishoudelijk af­val­water te lozen in het gedeelte van een geschei­den rio­lering be­stemd voor de afvoer van hemel­wa­ter. De lozing van hemel­water is verboden in het gedeelte van een gescheiden riolering be­stemd voor de afvoer van afval­water.
```

### flemish-vlarem-ii-1995 p-5169e76334764cb7f9491eec (context by lk-7016b71a-2f4a-42a2-af92-000000000034)

```text
§ 2. Het is verboden hemelwater te lozen in de open­bare rio­le­ring wanneer het technisch mo­gelijk of nood­zakelijk is dit hemelwater gescheiden van het afvalwater te lozen in een op­pervlaktewater of een kunstma­tige afvoerweg voor hemelwater.
```

### flemish-vlarem-ii-1995 p-09551c0421e96ed133027ca0 (context by lk-7016b71a-2f4a-42a2-af92-000000000034)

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

### flemish-vlarem-ii-1995 p-b91530af477835aa355d543a (cited by lk-7016b71a-2f4a-42a2-af92-000000000034)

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

### flemish-vlarem-ii-1995 p-f4a738f4a0c32c6646e41b2e (cited by lk-7016b71a-2f4a-42a2-af92-000000000034)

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

### flemish-vlarem-ii-1995 p-b749efec27c5d65606202d98 (context by lk-7016b71a-2f4a-42a2-af92-000000000034)

```text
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
6.3.0.4. (... - ...)
6.3.0.5.
```

### flemish-vlarem-ii-1995 p-f23aefc5662f85a6e11b0703 (context by lk-7016b71a-2f4a-42a2-af92-000000000034)

```text
ART. 6.2.1.1. (vanaf 2012-03-31)
...
```

### flemish-vlarem-ii-1995 p-6d4d08decd7e29b9eed66276 (cited by lk-7016b71a-2f4a-42a2-af92-000000000034)

```text
ART. 6.2.1.2. (vanaf )
...
```

### flemish-vlarem-ii-1995 p-6919978d6af842816898b81e (context by lk-7016b71a-2f4a-42a2-af92-000000000034)

```text
ART. 6.2.1.3. (vanaf 2012-03-31)
...
```

### flemish-environment-technical-update-decree-2011-12-23 p-8fc59bd65a745cd0f7e4ec24 (context by lk-7016b71a-2f4a-42a2-af92-000000000034)

```text
Artikel 5bis.19.8.4.13.5, § 2, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 15 september 2006, wordt paragraaf 2 vervangen door wat volgt :
« § 2. Die metingen zijn niet vereist voor stof als het gaat om in hoofdzaak met gasvormige brandstoffen gevoede stookinstallaties. »
```

### flemish-environment-technical-update-decree-2011-12-23 p-44b50ab7535ae4b0a658377d (cited by lk-7016b71a-2f4a-42a2-af92-000000000034)

```text
ART. 197. (vanaf 2012-03-31)
In hetzelfde besluit wordt afdeling 6.2.1, die bestaat uit artikel 6.2.1.1 tot en met artikel 6.2.1.4, gewijzigd bij de besluiten van de Vlaamse Regering van 19 januari 1999, 9 mei 2008 en 19 september 2008, opgeheven.
```

### flemish-environment-technical-update-decree-2011-12-23 p-b6ab144842a5066600edded9 (context by lk-7016b71a-2f4a-42a2-af92-000000000034)

```text
ART. 198. (vanaf 2012-03-31)
In het opschrift van afdeling 6.2.2 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 9 mei 2008, wordt de zinsnede « met een biologisch afbreekbare organische belasting van maximum 20 inwonersequivalenten » vervangen door de zinsnede « met een debiet van maximaal 600 m3/jaar ».
```

### special-act-institutional-reform-1980-08-08 p-cc6ee01ba2629ecd67edd4db (context by lk-7016b71a-2f4a-42a2-af92-000000000034)

```text
Art. 83. § 1. De (Regering), in de tot de bevoegdheid van de Gemeenschap of het Gewest behorende aangelegenheden : <W 1993-07-16/30, art. 127, Inwerkingtreding : 1993-07-30>
1° Beraadslaagt over ieder ontwerp van decreet of van koninklijk besluit of besluit, al naar het geval;
2° Stelt de bestemming van de begrotingskredieten voor;
3° Ontwerpt en coördineert het beleid van de Gemeenschap of het Gewest.
§ 2. Het beraad in de (Regering) komt in de plaats van het bij wet of koninklijk besluit voorgeschreven overleg in de Ministerraad of in een nationaal Ministercomité, telkens als het om een zaak gaat die tot de bevoegdheid van de (Regering) behoort. <W 1993-07-16/30, art. 127, Inwerkingtreding : 1993-07-30>
§ 3. De bevoegdheden toegewezen aan een Minister bij wet, bij decreet of bij koninklijk besluit, worden uitgeoefend door de (Regering), telkens als het om een zaak gaat die tot de bevoegdheid van deze laatste behoort. <W 1993-07-16/30, art. 127, Inwerkingtreding : 1993-07-30>
Afdeling 4. _ Bekendmaking en inwerkingtreding van de besluiten.
```

### special-act-institutional-reform-1980-08-08 p-1fa46494327cc1183e91413e (cited by lk-7016b71a-2f4a-42a2-af92-000000000034)

```text
Art. 84.De bekendmaking en de inwerkingtreding van de besluiten van de (Regeringen) geschieden als volgt : <W 1993-07-16/30, art. 127, Inwerkingtreding : 1993-07-30>
1° De besluiten van de (Regeringen) worden in het Belgisch Staatsblad bekendgemaakt met een vertaling in het Frans of in het Nederlands, naargelang van het geval. De besluiten van de (Waalse Regering) worden bekendgemaakt met bovendien een vertaling in het Duits. [1 Bij het verrichten van het vertaalwerk in het Duits houdt men rekening met de regels inzake terminologie zoals het bevoegde orgaan van de Duitstalige Gemeenschap ze heeft vastgelegd.]1 <W 1993-07-16/30, art. 127, Inwerkingtreding : 1993-07-30>
Wanneer zij geen belang hebben voor de algemeenheid van de burgers, mogen de in het eerste lid bedoelde besluiten evenwel bij uittreksel bekendgemaakt worden of het voorwerp zijn van een gewone vermelding in het Belgisch Staatsblad; wanneer hun bekendmaking geen openbaar nut heeft, mag daarvan afgezien worden.
2° De besluiten worden verbindend vanaf de tiende dag na die van hun bekendmaking, tenzij zij een andere termijn bepalen.
De besluiten waarvan kennis is gegeven aan de belanghebbenden, worden verbindend zodra daarvan kennis is gegeven of vanaf de bekendmaking, als deze voorafgaat.
----------
(1)<W 2024-01-24/05, art. 4, 061; Inwerkingtreding : 01-02-2024>
```

### special-act-institutional-reform-1980-08-08 p-c2f8bcc6679ec37218cf662c (context by lk-7016b71a-2f4a-42a2-af92-000000000034)

```text
Art. 85. (opgeheven) <W 1993-07-16/30, art. 64, § 1, 006; Inwerkingtreding : 1993-07-30>
```

### flemish-vlarem-ii-1995 p-2fb1eacb6bff603c5985f7e0 (context by lk-7016b71a-2f4a-42a2-af92-000000000075)

```text
ART. 5.28.1.2. (vanaf )
```

### flemish-vlarem-ii-1995 p-0ab495ceaf5ab55574f0a13b (cited by lk-7016b71a-2f4a-42a2-af92-000000000075)

```text
§ 1. Het is verboden een inrichting als bedoeld in artikel 5.28.1.1. te exploiteren:
1° die geheel of gedeeltelijk gelegen is in een waterwingebied en/of een beschermingszone I, II of III of in een woongebied;
2° waarvan de bedrijfsgebouwen en/of opslagruimten gelegen zijn op minder dan 100 m afstand van een woongebied.
```

### flemish-vlarem-ii-1995 p-bc6dae8361fd61befba03b54 (context by lk-7016b71a-2f4a-42a2-af92-000000000075)

```text
§ 2. De verbodsbepalingen van § 1 gelden niet voor de bestaande inrichtingen of gedeelten ervan, zoals bedoeld in artikel 1.1.2.
Behalve voor wat betreft de waterwingebieden en de beschermingszones type I en II, gelden de verbodsbepalingen van § 1 evenmin voor opslagplaatsen van minerale meststoffen, bedoeld in subrubriek 28.1.f van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-92279ebd0cde43d48ec0d600 (context by lk-7016b71a-2f4a-42a2-af92-000000000076)

```text
ART. 5.36.0.2. (vanaf )
```

### flemish-vlarem-ii-1995 p-7129ccafae14db76a2b47a44 (cited by lk-7016b71a-2f4a-42a2-af92-000000000076)

```text
§ 1. In de lokalen waarin rubber of rub­beren voor­werpen worden opge­slagen is het ver­boden wand- en plafondbedekking uit te voeren in licht brandba­re materialen, of materialen die bij brand giftige gassen afgeven.
Het gebruik van poreuze materialen is slechts toege­laten wanneer deze zelfdovend zijn (NBN S21 - 203 categorie AO). Een attest, afgeleverd door een des­kundige, de leverancier of de installateur, dient door de exploitant ter inzage gehouden van de toezicht­houden­de ambtenaar.
```

### flemish-vlarem-ii-1995 p-f4c6e7add427974e0a8752f5 (context by lk-7016b71a-2f4a-42a2-af92-000000000076)

```text
§ 2. Onverminderd de bepalingen van het Algemeen Reglement op de Elektri­sche Instal­laties dienen de elektrische installaties van de inrichting re­gelmatig gecontroleerd door een ter zake bevoegde deskun­dige. De desbe­treffende keuringsat­tes­ten worden door de exploitant ter inzage gehou­den van de toe­zicht­hou­den­de ambtenaar.
```

### flemish-vlarem-ii-1995 p-93aa58bf82172f74882bb71d (context by lk-7016b71a-2f4a-42a2-af92-000000000077)

```text
ART. 5.37.0.1. (vanaf )
Voor de uitbating van sloperijen gelden, benevens de algemene en eventuele bijzondere voor-waarden, de sectorale voorwaarden van hoofdstuk 5.2.
```

### flemish-vlarem-ii-1995 p-e0aef514b6026299a0c0026b (cited by lk-7016b71a-2f4a-42a2-af92-000000000077)

```text
ART. 5.39.0.2. (vanaf )
Onverminderd de voorschriften van het Koninklijk Besluit van 18 oktober 1991 betreffende de stoomtoestellen met betrekking tot de arbeidsveiligheid dienen de stoomtoestellen te beantwoorden aan de volgende voorschriften:
1° de toestellen en hun toebehoren zijn gebouwd volgens een code van goede praktijk, en weerstaan aan de mechani-sche, thermische of chemische invloeden die zij bij het gebruik kunnen ondergaan; dit wordt bevestigd door een attest afgeleverd door een milieudeskundige erkend in de discipline toestellen en installaties onder druk, een bevoegd persoon of door de constructeur; in deze attesten wordt ondubbelzinnig verklaard dat de toestellen veilig kunnen gebruikt worden binnen de door de exploitant vooropgestelde bedrijfsomstandigheden;
2° de stoomtoestellen dienen derwijze opgesteld dat het gevaar voor de buurt tot een minimum wordt beperkt;
3° het gebruik van de toestellen en hun toebehoren gebeurt op een wijze dat geen gevaar of overdreven hinder door uitwasemingen, stof, reuk, geluid of trillingen ontstaat.
```

### flemish-vlarem-ii-1995 p-5af6cfb3d03e79ae17c7e034 (context by lk-7016b71a-2f4a-42a2-af92-000000000077)

```text
ART. 5.41.1.1. (vanaf )
De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 41 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-cb3965d2587a8cf8956257ce (context by lk-7016b71a-2f4a-42a2-af92-000000000093)

```text
§ 8. Na het vullen moet iedere fles gecontroleerd wor­den op lekdicht­heid van zowel de kraanuit­laat als de verbin­ding kraan-flessenhals om iedere fles te ver­wij­deren die een lek zou vertonen.
```

### flemish-vlarem-ii-1995 p-8d8861b4192ed970de25f680 (cited by lk-7016b71a-2f4a-42a2-af92-000000000093)

```text
ART. 5.16.7.2. (vanaf )
De aflevereenheid moet zo zijn geïn­stalleerd dat:
1° geen hinder wordt veroorzaakt aan het gasleveren­de bedrijf of andere gebruikers van aardgas;
2° geen schade aan de binnenleiding wordt veroor­zaakt;
3° de goede werking van andere toestellen, die op de binnenleiding zijn aangesloten, niet nadelig wordt be­nvloed;
4° geen geluiden of trillingen in de binnenleiding ont­staan.
5° deze inlaatzijdig is voorzien van een inrichting, die automatisch de eenheid uitschakelt en vergrendelt, zodra de druk in het leidinggedeelte voor de eenheid beneden een aanvaardbaar minimum daalt. (ing. B.V.R. 19 januari 1999, art. 148, I: 1 mei 1999)]
```

### flemish-vlarem-ii-1995 p-18cca76a7c99a674a506c81a (context by lk-7016b71a-2f4a-42a2-af92-000000000093)

```text
ART. 5.19.2.3.2. (vanaf )
```

