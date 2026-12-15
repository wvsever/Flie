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
  "seconds": 10.0,
  "detail": "run by the remote factory executor at 2c938212a5f26a4d2d9985c541ec140893ed4326"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.1,
  "detail": "run by the remote factory executor at 2c938212a5f26a4d2d9985c541ec140893ed4326"
 }
]
```

## lk-7016b71a-2f4a-42a2-af92-000000000013

- inputSha256: `20da401509ff89ee5348b47a9f40a69446d47fe37db4fd2b48b8284ae4355504`
- dependencyDigests: `{}`
- passages: p-97120ba53f3d710efb9274d1 (context), p-01beb889e46389217186c73a (cited), p-dbb91123f49de3b3af9b78c6 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000013","kind":"obligation","title":"VLAREM archived wastewater plant weather resilience and sampling","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-01beb889e46389217186c73a","quote":"Een afvalwaterbehandelingsinstallatie als bedoeld in subru­brieknummer 3.6. van de inde­lings­lijst moet zodanig worden ontworpen, aangepast, gebouwd, geëxploiteerd en onder­houden:\n1° dat zij onder alle normale plaatselijke weersom­stan­dighe­den op bevredi­gende wijze kan blijven func­tio­neren; bij het ont­werpen van de instal­laties dient met seizoenschom­melingen in de belasting rekening te worden gehouden;\n2° dat representatieve monsters kunnen worden ver­kregen van het inkomende afvalwater en van het ef­fluent van het behandel­de afvalwater voordat dit in het ontvan­gende oppervlak­te­water wordt geloosd."}],"actor":{"text":"Party responsible for wastewater treatment installation under subrubric 3.6.","evidenceIds":["e1"]},"action":{"text":"Design, adapt, construct, operate and maintain for normal local weather and representative influent/effluent sampling.","evidenceIds":["e1"]},"conditions":[{"text":"Subrubric 3.6 installation.","evidenceIds":["e1"]}],"limitations":["Archived VLAREM II plain-text provision only; source includes historical versions with missing effective dates. Verify current consolidated provision, applicable classification, exemptions, permit conditions and authentic publication before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000014

- inputSha256: `1180ea3349ceaefa929f0cb0cd6675a6f67d353ff0f9ee94a1111ed93c38d120`
- dependencyDigests: `{}`
- passages: p-01beb889e46389217186c73a (context), p-dbb91123f49de3b3af9b78c6 (cited), p-6b41eed069b5a47e27bb2daf (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000014","kind":"obligation","title":"VLAREM archived industrial wastewater pretreatment","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-dbb91123f49de3b3af9b78c6","quote":"Voor de lozingen van bedrijfsafval­wa­ters in openbare riolering dienen ze vóór de lozing in een opvang­sys­teem of in een afval­wa­ter­behan­delings­in­stal­latie voor stede­lijk afval­water tenmin­ste een zo­danige voorbe­hande­ling te hebben onder­gaan als nodig is om, on­verminderd de emissie­grens­waarden die door dit regle­ment zijn opgelegd:\n1° de gezondheid te beschermen van het personeel dat werkzaam is bij de opvangsystemen en de afval­water­behandelingsinstalla­ties;\n2° ervoor te zorgen dat het opvangsysteem, de afval­waterbehan­de­lingsinstalla­tie en de bijhorende appara­tuur niet worden beschadigd;\n3° ervoor te zorgen dat de werking van de afvalwa­ter­behande­lingsinstallatie en de zuivering van het slib niet worden gehinderd;\n4° ervoor te zorgen dat lozingen uit de afvalwater­zui­verings­installaties geen nadelige invloed op het milieu hebben of verhinderen dat de ontvangende wateren aan de door dit regle­ment voorgeschreven milieu­kwaliteits­doelstellin­gen voldoen;\n5° ervoor te zorgen dat slib op een uit milieu-oog­punt verant­woorde wijze veilig kan worden afge­voerd."}],"actor":{"text":"Discharger of industrial wastewater into public sewers.","evidenceIds":["e1"]},"action":{"text":"Pretreat as needed to protect personnel, equipment, treatment, receiving environment and safe sludge disposal.","evidenceIds":["e1"]},"conditions":[{"text":"Before discharge to urban wastewater collection or treatment system.","evidenceIds":["e1"]}],"limitations":["Archived VLAREM II plain-text provision only; source includes historical versions with missing effective dates. Verify current consolidated provision, applicable classification, exemptions, permit conditions and authentic publication before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000015

- inputSha256: `b742516342c2b4f8ea23952a9b78ec294e50759d351e40b6544421c574ec63b7`
- dependencyDigests: `{}`
- passages: p-0b51862bac06df15f9cb9289 (context), p-9706b9a81ae8469647d98d50 (cited), p-9c51ab8e48cb5b0274cd3b25 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000015","kind":"obligation","title":"VLAREM archived stable construction materials and supervision","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9706b9a81ae8469647d98d50","quote":"§ 1. Een stal dient gebouwd uit duurzame en degelijke materialen overeenkomstig een code van goede praktijk, of bij ontstentenis daarvan volgens de regels van goed vakmanschap, onder het toezicht van een architekt, een ingenieur-architect, een burgerlijk bouwkundig ingenieur, een industrieel ingenieur bouwkunde of een landbouwkundig ingenieur of een bio-ingenieur derwijze dat de hinder voor het leefmilieu wordt voorkomen of beperkt tot de normale burenlast."}],"actor":{"text":"Party constructing covered stable.","evidenceIds":["e1"]},"action":{"text":"Use durable sound materials and applicable good practice or workmanship under the listed qualified supervision.","evidenceIds":["e1"]},"limitations":["Archived VLAREM II plain-text provision only; source includes historical versions with missing effective dates. Verify current consolidated provision, applicable classification, exemptions, permit conditions and authentic publication before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000016

- inputSha256: `23a6ab33304e9ca7a196ef6f794396b808fac01edf2742b303da7940707accb9`
- dependencyDigests: `{}`
- passages: p-9706b9a81ae8469647d98d50 (context), p-9c51ab8e48cb5b0274cd3b25 (cited), p-d728504d920e414c530ce438 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000016","kind":"obligation","title":"VLAREM archived stable floor manure impermeability","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9c51ab8e48cb5b0274cd3b25","quote":"§ 2. De volle vloeren van een stal zijn uitgevoerd in verhard materiaal. Ze moeten mestdicht zijn. Indien nodig dient de mestdichtheid verzekerd te worden door een mestbestendige afdichtingslaag. Deze vloeren hellen af teneinde een gemakkelijke afvoer van mest, mengmest of spoelwaters te verzekeren."}],"actor":{"text":"Party responsible for solid stable floors.","evidenceIds":["e1"]},"action":{"text":"Use hardened manure-tight materials, sealing if needed, and slope for drainage.","evidenceIds":["e1"]},"limitations":["Archived VLAREM II plain-text provision only; source includes historical versions with missing effective dates. Verify current consolidated provision, applicable classification, exemptions, permit conditions and authentic publication before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000017

- inputSha256: `2ceadfe2ded4a006d57eb7a0f1342bcf1bbbfa4ff54dd9e3e15ba6c5fae84878`
- dependencyDigests: `{}`
- passages: p-9c51ab8e48cb5b0274cd3b25 (context), p-d728504d920e414c530ce438 (cited), p-8f7659222d660eee30a6ba1c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000017","kind":"prohibition","title":"VLAREM archived stable overflow prohibition","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d728504d920e414c530ce438","quote":"§ 3. Het is verboden vloeren van stallen, mestkanalen en mestkelders te voorzien van overstorten of afleidingskanalen naar een oppervlaktewater, een openbare riolering, een kunstmatige afvoerweg voor regenwater of naar een verliesput."}],"actor":{"text":"Party responsible for stable floors, manure channels and cellars.","evidenceIds":["e1"]},"action":{"text":"Do not install overflows or diversion channels to the listed water bodies, sewers, rainwater paths or soakaways.","evidenceIds":["e1"]},"limitations":["Archived VLAREM II plain-text provision only; source includes historical versions with missing effective dates. Verify current consolidated provision, applicable classification, exemptions, permit conditions and authentic publication before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000019

- inputSha256: `b6487354f1649271fcc446024e984da959482ecc4bf56e851bb70ffa1b8419e2`
- dependencyDigests: `{}`
- passages: p-7f587e773f780f5c9fe9d66f (context), p-f3480a381e2960978446f584 (cited), p-a376648d0ab0d76ba372635d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000019","kind":"definition","title":"VLAREM archived gas filling section scope","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f3480a381e2960978446f584","quote":"De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in subru-briek 16.4 van de indelingslijst.\nDeze bepalingen zijn niet van toepassing op het laden en lossen van tankwagens, tankwagons en laadketels."}],"actor":{"text":"Installation covered by classification subrubric 16.4.","evidenceIds":["e1"]},"action":{"text":"Apply the scope of the section subject to the exclusion.","evidenceIds":["e1"]},"exceptions":[{"text":"Loading and unloading tank trucks, tank wagons and loading tanks.","evidenceIds":["e1"]}],"limitations":["Archived VLAREM II plain-text provision only; source includes historical versions with missing effective dates. Verify current consolidated provision, applicable classification, exemptions, permit conditions and authentic publication before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000020

- inputSha256: `e4c109b1fe8979ed81d00386da2ad9be5ac523f1596352552e2a798cce90a36c`
- dependencyDigests: `{}`
- passages: p-f3480a381e2960978446f584 (context), p-a376648d0ab0d76ba372635d (cited), p-ba11f56aec238238b457aeb8 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000020","kind":"prohibition","title":"VLAREM archived cylinder filling product compliance","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a376648d0ab0d76ba372635d","quote":"Het is verboden verplaatsbare recipinten gevuld of bestemd om gevuld te worden met samengeperste, vloeibaar gemaakte of in oplossing gehouden gassen:\n1° boven de toegelaten lading te vullen;\n2° te vullen die niet beantwoorden aan de op deze recipiënten toepasselijke produktvoorschriften."}],"actor":{"text":"Party filling movable compressed, liquefied or dissolved gas receptacles.","evidenceIds":["e1"]},"action":{"text":"Do not exceed permitted fill or fill receptacles not complying with applicable product requirements.","evidenceIds":["e1"]},"limitations":["Archived VLAREM II plain-text provision only; source includes historical versions with missing effective dates. Verify current consolidated provision, applicable classification, exemptions, permit conditions and authentic publication before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000021

- inputSha256: `f8792e4066acb381f07e03e3462f25645b9b893fceb7dd378ba259c3675192fc`
- dependencyDigests: `{}`
- passages: p-8d0ffaeaf86966438f146ba1 (context), p-34e0627868d6a6683164dae7 (cited), p-e0bc58555fbbb6bf7b895d74 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000021","kind":"obligation","title":"VLAREM archived enclosed filling station ventilation","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-34e0627868d6a6683164dae7","quote":"§ 7. Indien de vulpost in een lokaal is ingericht dan dient dit lokaal doelmatig verlucht. In geval van natuurlijke ver-luchting zijn tegen de grond, in de open lucht uitmondende openingen aangebracht.\nIn geval van gedwongen verluchting mogen de vuloperaties slechts uitgevoerd worden wanneer het mechanisch verluchtingssysteem in werking is."}],"actor":{"text":"Operator of filling station installed indoors.","evidenceIds":["e1"]},"action":{"text":"Provide effective ventilation; operate mechanical ventilation during filling if mechanically ventilated.","evidenceIds":["e1"]},"conditions":[{"text":"Indoor filling station.","evidenceIds":["e1"]}],"limitations":["Archived VLAREM II plain-text provision only; source includes historical versions with missing effective dates. Verify current consolidated provision, applicable classification, exemptions, permit conditions and authentic publication before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000022

- inputSha256: `b4097ae56e058782d619bd2d82d5d3ff317526ce2f829b67dbd52999b7d76700`
- dependencyDigests: `{}`
- passages: p-e0bc58555fbbb6bf7b895d74 (context), p-506b6afcc26ecaaf844190b4 (cited), p-ba187e78cb3c19daf6769d57 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000022","kind":"prohibition","title":"VLAREM archived permanent storage at filling station","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-506b6afcc26ecaaf844190b4","quote":"§ 9. Het permanent opslaan van verplaatsbare recipinten in de vulpost is verboden."}],"actor":{"text":"Operator of covered filling station.","evidenceIds":["e1"]},"action":{"text":"Do not permanently store movable receptacles at the filling station.","evidenceIds":["e1"]},"limitations":["Archived VLAREM II plain-text provision only; source includes historical versions with missing effective dates. Verify current consolidated provision, applicable classification, exemptions, permit conditions and authentic publication before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000023

- inputSha256: `9d29e945ee680fb0c86379b0d451fa00dfc8172db4e6f4f92610a25fb5478fe8`
- dependencyDigests: `{}`
- passages: p-e6249209530e21e0df7f2737 (context), p-f0fa412639a6518aa9b7725f (cited), p-341271ee897eb3b3c7221689 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000023","kind":"threshold","title":"VLAREM archived gas filling station separation distance","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f0fa412639a6518aa9b7725f","quote":"§ 2. Tussen de vulpost enerzijds en de openbare weg en de naburige eigendommen anderzijds, dient een afstand,gemeten in horizontale projectie, te bestaan van tenminste 5 m. Deze afstand mag tot 3 m worden beperkt wanneer tussen de vulpost en de openbare weg, respectievelijk de naburige eigendom, een volle, gasdichte en onbrandbare muur van tenminste 2,5 m hoogte is geplaatst, derwijze dat de afstand tussen voornoemde elementen, in horizontale projectie omheen deze muur gemeten, tenminste 5 m bedraagt."}],"actor":{"text":"Operator or designer of covered filling station.","evidenceIds":["e1"]},"action":{"text":"Maintain the stated distance to public road and neighbouring properties.","evidenceIds":["e1"]},"exceptions":[{"text":"Reduction subject to specified solid gas-tight noncombustible wall and measured route around it.","evidenceIds":["e1"]}],"quantities":[{"text":"5 m normal; 3 m reduced; wall at least 2.5 m; route around wall at least 5 m.","evidenceIds":["e1"]}],"limitations":["Archived VLAREM II plain-text provision only; source includes historical versions with missing effective dates. Verify current consolidated provision, applicable classification, exemptions, permit conditions and authentic publication before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-97120ba53f3d710efb9274d1 (context by lk-7016b71a)

```text
ART. 5.2.4.6.4. (vanaf )
Topografie van de stortplaats: ge­ge­vens over de gestorte massa
Jaarlijks worden volgende gegevens verzameld:
| Exploitatiefase | Nazorgfase
1.1 Structuur en samenstelling van de gestorte massa 1 | Jaarlijks
1.2 Inklinkingsgedrag van de gestorte massa | Jaarlijks | Jaarlijks
Nota's (1) Gegevens voor de status van de desbetreffende stortplaats: het met afval bedekte oppervlak, volume en samenstelling van het afval, stortmethode, tijdstip en duur van stortwerkzaamheden, berekening van de resterende stortcapaciteit op de stortplaats.
(ing. B.V.R. 13 juli 2001, art. 13, I: 16 juli 2001)
```

### flemish-vlarem-ii-1995 p-01beb889e46389217186c73a (cited by lk-7016b71a, lk-7016b71a)

```text
ART. 5.3.1.2. (vanaf )
Een afvalwaterbehandelingsinstallatie als bedoeld in subru­brieknummer 3.6. van de inde­lings­lijst moet zodanig worden ontworpen, aangepast, gebouwd, geëxploiteerd en onder­houden:
1° dat zij onder alle normale plaatselijke weersom­stan­dighe­den op bevredi­gende wijze kan blijven func­tio­neren; bij het ont­werpen van de instal­laties dient met seizoenschom­melingen in de belasting rekening te worden gehouden;
2° dat representatieve monsters kunnen worden ver­kregen van het inkomende afvalwater en van het ef­fluent van het behandel­de afvalwater voordat dit in het ontvan­gende oppervlak­te­water wordt geloosd.
```

### flemish-vlarem-ii-1995 p-dbb91123f49de3b3af9b78c6 (cited by lk-7016b71a, lk-7016b71a)

```text
ART. 5.3.2.2. (vanaf )
Voor de lozingen van bedrijfsafval­wa­ters in openbare riolering dienen ze vóór de lozing in een opvang­sys­teem of in een afval­wa­ter­behan­delings­in­stal­latie voor stede­lijk afval­water tenmin­ste een zo­danige voorbe­hande­ling te hebben onder­gaan als nodig is om, on­verminderd de emissie­grens­waarden die door dit regle­ment zijn opgelegd:
1° de gezondheid te beschermen van het personeel dat werkzaam is bij de opvangsystemen en de afval­water­behandelingsinstalla­ties;
2° ervoor te zorgen dat het opvangsysteem, de afval­waterbehan­de­lingsinstalla­tie en de bijhorende appara­tuur niet worden beschadigd;
3° ervoor te zorgen dat de werking van de afvalwa­ter­behande­lingsinstallatie en de zuivering van het slib niet worden gehinderd;
4° ervoor te zorgen dat lozingen uit de afvalwater­zui­verings­installaties geen nadelige invloed op het milieu hebben of verhinderen dat de ontvangende wateren aan de door dit regle­ment voorgeschreven milieu­kwaliteits­doelstellin­gen voldoen;
5° ervoor te zorgen dat slib op een uit milieu-oog­punt verant­woorde wijze veilig kan worden afge­voerd.
```

### flemish-vlarem-ii-1995 p-6b41eed069b5a47e27bb2daf (context by lk-7016b71a)

```text
ART. 5.4.1.1. (vanaf )
De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in de rubrieken 4 en 21 van de indelingslijst, zoals nader gepreciseerd in de hierna volgende afdelingen. De bepalingen van dit hoofdstuk zijn niet van toepassing op de drooginstallaties die een integrerend deel uitmaken van de spuitcabine met als enig doel het drogingsproces te activeren en waarvan de objecttemperatuur de 100°C niet overschrijdt.
```

### flemish-vlarem-ii-1995 p-0b51862bac06df15f9cb9289 (context by lk-7016b71a)

```text
ART. 5.9.2.1. (vanaf )
```

### flemish-vlarem-ii-1995 p-9706b9a81ae8469647d98d50 (cited by lk-7016b71a, lk-7016b71a)

```text
§ 1. Een stal dient gebouwd uit duurzame en degelijke materialen overeenkomstig een code van goede praktijk, of bij ontstentenis daarvan volgens de regels van goed vakmanschap, onder het toezicht van een architekt, een ingenieur-architect, een burgerlijk bouwkundig ingenieur, een industrieel ingenieur bouwkunde of een landbouwkundig ingenieur of een bio-ingenieur derwijze dat de hinder voor het leefmilieu wordt voorkomen of beperkt tot de normale burenlast.
```

### flemish-vlarem-ii-1995 p-9c51ab8e48cb5b0274cd3b25 (cited by lk-7016b71a, lk-7016b71a, lk-7016b71a)

```text
§ 2. De volle vloeren van een stal zijn uitgevoerd in verhard materiaal. Ze moeten mestdicht zijn. Indien nodig dient de mestdichtheid verzekerd te worden door een mestbestendige afdichtingslaag. Deze vloeren hellen af teneinde een gemakkelijke afvoer van mest, mengmest of spoelwaters te verzekeren.
```

### flemish-vlarem-ii-1995 p-d728504d920e414c530ce438 (cited by lk-7016b71a, lk-7016b71a)

```text
§ 3. Het is verboden vloeren van stallen, mestkanalen en mestkelders te voorzien van overstorten of afleidingskanalen naar een oppervlaktewater, een openbare riolering, een kunstmatige afvoerweg voor regenwater of naar een verliesput.
```

### flemish-vlarem-ii-1995 p-8f7659222d660eee30a6ba1c (context by lk-7016b71a)

```text
ART. 5.9.2.4. (vanaf )
```

### flemish-vlarem-ii-1995 p-7f587e773f780f5c9fe9d66f (context by lk-7016b71a)

```text
ART. 5.16.3.1. (vanaf )
De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in de subrubriek 16.3 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-f3480a381e2960978446f584 (cited by lk-7016b71a, lk-7016b71a)

```text
ART. 5.16.4.1.1. (vanaf )
De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in subru-briek 16.4 van de indelingslijst.
Deze bepalingen zijn niet van toepassing op het laden en lossen van tankwagens, tankwagons en laadketels.
```

### flemish-vlarem-ii-1995 p-a376648d0ab0d76ba372635d (cited by lk-7016b71a, lk-7016b71a)

```text
ART. 5.16.4.2.1. (vanaf )
Het is verboden verplaatsbare recipinten gevuld of bestemd om gevuld te worden met samengeperste, vloeibaar gemaakte of in oplossing gehouden gassen:
1° boven de toegelaten lading te vullen;
2° te vullen die niet beantwoorden aan de op deze recipiënten toepasselijke produktvoorschriften.
```

### flemish-vlarem-ii-1995 p-ba11f56aec238238b457aeb8 (context by lk-7016b71a)

```text
ART. 5.16.4.3.1. (vanaf )
Vulpost
```

### flemish-vlarem-ii-1995 p-8d0ffaeaf86966438f146ba1 (context by lk-7016b71a)

```text
§ 6. Boven de vulpost bestaat er geen enkele verdieping. Het dak van het vullokaal bestaat uit lichte materialen.
```

### flemish-vlarem-ii-1995 p-34e0627868d6a6683164dae7 (cited by lk-7016b71a)

```text
§ 7. Indien de vulpost in een lokaal is ingericht dan dient dit lokaal doelmatig verlucht. In geval van natuurlijke ver-luchting zijn tegen de grond, in de open lucht uitmondende openingen aangebracht.
In geval van gedwongen verluchting mogen de vuloperaties slechts uitgevoerd worden wanneer het mechanisch verluchtingssysteem in werking is.
```

### flemish-vlarem-ii-1995 p-e0bc58555fbbb6bf7b895d74 (context by lk-7016b71a, lk-7016b71a)

```text
§ 8. De vulpost mag voor geen ander doel gebruikt worden. Alleen de voor de goede werking van de installatie onont-beerlijke verrichtingen zijn er toegelaten.
```

### flemish-vlarem-ii-1995 p-506b6afcc26ecaaf844190b4 (cited by lk-7016b71a)

```text
§ 9. Het permanent opslaan van verplaatsbare recipinten in de vulpost is verboden.
```

### flemish-vlarem-ii-1995 p-ba187e78cb3c19daf6769d57 (context by lk-7016b71a)

```text
ART. 5.16.4.3.2. (vanaf )
Afstandsregels
```

### flemish-vlarem-ii-1995 p-e6249209530e21e0df7f2737 (context by lk-7016b71a)

```text
§ 1. De ligging en de inrichting van de vulpost en van de vulinstallatie beletten dat het gas, zelfs plaatselijk, blijft hangen.
```

### flemish-vlarem-ii-1995 p-f0fa412639a6518aa9b7725f (cited by lk-7016b71a)

```text
§ 2. Tussen de vulpost enerzijds en de openbare weg en de naburige eigendommen anderzijds, dient een afstand,gemeten in horizontale projectie, te bestaan van tenminste 5 m. Deze afstand mag tot 3 m worden beperkt wanneer tussen de vulpost en de openbare weg, respectievelijk de naburige eigendom, een volle, gasdichte en onbrandbare muur van tenminste 2,5 m hoogte is geplaatst, derwijze dat de afstand tussen voornoemde elementen, in horizontale projectie omheen deze muur gemeten, tenminste 5 m bedraagt.
```

### flemish-vlarem-ii-1995 p-341271ee897eb3b3c7221689 (context by lk-7016b71a)

```text
§ 3. De vulpost dient daarenboven te zijn gelegen op minimum 3 m van alle plaatsen die niet onderworpen zijn aan het open vuurverbod.
```

