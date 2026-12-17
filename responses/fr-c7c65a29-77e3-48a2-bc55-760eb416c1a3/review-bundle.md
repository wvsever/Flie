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
  "seconds": 12.7,
  "detail": "run by the remote factory executor at 53ed176683bd4a9ac3e83834e13741994228c9b4"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.0,
  "detail": "run by the remote factory executor at 53ed176683bd4a9ac3e83834e13741994228c9b4"
 }
]
```

## lk-7016b71a-2f4a-42a2-af92-000000000011

- inputSha256: `a0d090ef796732cdc6772469f172d284a77ffbeb8c27b3371ad1df5e920a3465`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-11f2cb39cdf57584964c7aad (context), flemish-vlarem-ii-1995/p-3a10c6297f73ff6c6d3f2a16 (cited), flemish-vlarem-ii-1995/p-1f3aa5cf59605956421f68a5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000011","kind":"obligation","title":"VLAREM archived landfill siting and design","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3a10c6297f73ff6c6d3f2a16","quote":"[§ 1. Een stortplaats moet qua ligging en ontwerp voldoen aan de noodzakelijke voorwaarden ter voorkoming van verontreiniging van bodem, grondwater of oppervlaktewater, alsmede aan de voorwaarden waarmee een doeltreffende opvang van percolaat wordt gewaarborgd in de gevallen en volgens de voorschriften zoals verder voorzien. De bescherming van bodem, grondwater en oppervlaktewater moet gedurende de exploitatiefase worden gewaarborgd door de combinatie van een geologische barrière en een bodemafdichting en gedurende de na-zorgfase of na de sluiting door een combinatie van een geologische barrière en een isolerende deklaag. De geologische barrière wordt bepaald door de geologische en hydrogeologische gesteldheid onder en in de nabijheid van de stortplaats, die een dusdanige retentiecapaciteit moet hebben dat potentieel gevaar voor bodem en grondwater wordt voorkomen."}],"actor":{"text":"Operator or designer of covered landfill.","evidenceIds":["e1"]},"action":{"text":"Site and design landfill to prevent soil and water pollution and ensure effective leachate capture under prescribed cases.","evidenceIds":["e1"]},"limitations":["Archived VLAREM II plain-text provision only; source includes historical versions with missing effective dates. Verify current consolidated provision, applicable classification, exemptions, permit conditions and authentic publication before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000018

- inputSha256: `091db5990e9f066b16a3b17b6d2f3f1257b636421482e147da804ea0d29d4036`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-bb7256d6c8feda7d253c82e4 (context), flemish-vlarem-ii-1995/p-e13b3a949dc3ca8a10e5c902 (cited), flemish-vlarem-ii-1995/p-28cbb781a82f7a0a7fb645b0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000018","kind":"obligation","title":"VLAREM archived permanent manure storage closure","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e13b3a949dc3ca8a10e5c902","quote":"Bij definitieve buitengebruikstelling van een mestopslagplaats dient deze volledig leeggemaakt. Hierbij worden de nodige maatregelen getroffen inzake explosiebeveiliging en voorkoming van bodem-, oppervlakte- en grondwaterverontreiniging."}],"actor":{"text":"Party permanently decommissioning manure storage.","evidenceIds":["e1"]},"action":{"text":"Empty the storage completely and take explosion and pollution prevention measures.","evidenceIds":["e1"]},"conditions":[{"text":"Permanent decommissioning.","evidenceIds":["e1"]}],"limitations":["Archived VLAREM II plain-text provision only; source includes historical versions with missing effective dates. Verify current consolidated provision, applicable classification, exemptions, permit conditions and authentic publication before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000041

- inputSha256: `73fb39190f1094ff7799ea77c97ebdf5c172bd9a659fba4e99b63e9dee072225`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-0d2ab3c713a02337b00808ea (context), flemish-vlarem-ii-1995/p-6359ceca6bc6a3cef09e6921 (cited), flemish-vlarem-ii-1995/p-3ce4eae29028adb0add9c853 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000041","kind":"obligation","title":"VLAREM archived hazardous substance machinery leak prevention","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6359ceca6bc6a3cef09e6921","quote":"§ 1. De machines en installaties die­nen ontworpen en in goede staat onderhouden der­mate dat lekkages van stoffen en produk­ten alsmede de emis­sies van veront­reini­gende stoffen in de omge­vings­lucht maximaal worden voorkomen.\nDe machines en installaties waarin gevaarlijke stoffen behan­deld worden, met name een fysische of chemi­sche verande­ring ondergaan, moeten opge­steld wor­den in een volledig van de opslag­ruimten door brand­vrije muren afge­schei­den lokaal. De vloer van dit lokaal moet voorzien zijn van een opvanggoot en één of meer opvangput­ten. De vloer, de opvanggoot en de opvang­put­ten moeten uitgevoerd zijn in voor de erop terecht­ko­mende stoffen ondoorla­tend en che­misch inert ma­teri­aal."}],"actor":{"text":"Operator of covered machinery and installations.","evidenceIds":["e1"]},"action":{"text":"Design and maintain machinery and installations to minimise leakage and air emissions.","evidenceIds":["e1"]},"limitations":["Archived VLAREM II plain-text provision only; source includes historical versions with missing effective dates. Verify current consolidated provision, applicable classification, exemptions, permit conditions and authentic publication before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000043

- inputSha256: `a4fd114554f63e2597849525b0b3c2a3731a97ab20b180192127522c9468d80b`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-c174062e5b07f8af4264e05b (context), flemish-vlarem-ii-1995/p-0ef173b0a81be784b12918ac (cited), flemish-vlarem-ii-1995/p-cc85f8c7dd9fdd75c4bdb1fd (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000043","kind":"obligation","title":"VLAREM archived hazardous substance staff instructions","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0ef173b0a81be784b12918ac","quote":"§ 4. De personen en het personeel tewerkgesteld in de inrich­ting moeten op de hoogte zijn van de aard en de gevaarsaspec­ten van de opgeslagen respec­tie­velijk ge­produ­ceerde stoffen en produkten alsmede van de te nemen maatregelen bij onregelma­tig­heden. [Hiertoe verstrekt de exploitant de nodige actuele instructies. Ten minste éénmaal per jaar moeten deze instructies door de exploitant worden geëvalueerd. (verv. B.V.R. 19 januari 1999, art. 115, I: 1 mei 1999)]"}],"actor":{"text":"Operator of covered installation.","evidenceIds":["e1"]},"action":{"text":"Provide current instructions on substance hazards and incident measures; evaluate instructions at least annually.","evidenceIds":["e1"]},"timing":[{"text":"At least annually.","evidenceIds":["e1"]}],"limitations":["Archived VLAREM II plain-text provision only; source includes historical versions with missing effective dates. Verify current consolidated provision, applicable classification, exemptions, permit conditions and authentic publication before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000049

- inputSha256: `c45cb84a360416340df7aa0d5f0920b09c402aa2d8a6f7ba77cda6fac231a9e4`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-942ebcec335f664339c7979d (context), flemish-vlarem-ii-1995/p-5b77dd987ded557b1e8e7b5e (cited), flemish-vlarem-ii-1995/p-b62049e0be772a31f9ba7d97 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000049","kind":"obligation","title":"VLAREM archived receptacle tipping prevention","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5b77dd987ded557b1e8e7b5e","quote":"§ 4. Schikkingen dienen getroffen om het omverwer­pen of kante­len van de recipiënten te vermijden."}],"actor":{"text":"Party handling covered receptacles.","evidenceIds":["e1"]},"action":{"text":"Take measures to prevent overturning or tipping.","evidenceIds":["e1"]},"limitations":["Archived VLAREM II plain-text provision only; source includes historical versions with missing effective dates. Verify current consolidated provision, applicable classification, exemptions, permit conditions and authentic publication before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000055

- inputSha256: `d936f61a7bdcb9165c1182858691798a830aeca9f438922ab876365592f1472f`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-a9b65c6ec9719ac8c8ab3f92 (context), flemish-vlarem-ii-1995/p-4b9f36719eadb8d0b2521d03 (cited), flemish-vlarem-ii-1995/p-6f12d5f00fd07f12777c6498 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000055","kind":"obligation","title":"VLAREM archived Public authority environmental standards functions","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4b9f36719eadb8d0b2521d03","quote":"§ 2. De in dit deel opgenomen beleidstaken hebben betrekking op een aantal van de taken die de overheid moet waarnemen om de gestelde kwaliteitsnormen te handhaven of te realiseren (zoals op het vlak van het vergunningen-beleid), op gegevensinventarisatie, op informatieverstrekking en op communicatie aan de EU-commissie of aan andere lid-staten."}],"actor":{"text":"Authorities","evidenceIds":["e1"]},"action":{"text":"Take measures required to implement and observe environmental quality standards.","evidenceIds":["e1"]},"limitations":["Archived VLAREM II plain-text provision only; source includes historical versions with missing effective dates. Verify current consolidated provision, applicable classification, exemptions, permit conditions and authentic publication before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000058

- inputSha256: `42f28e28fe8d59665b4a6999b368a3ed24e237a7b1047e3e5506f81446fe1a11`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-aa5868bd5d9e10f96952581a (context), flemish-vlarem-ii-1995/p-7484ce193177c35f8f6172a4 (cited), flemish-vlarem-ii-1995/p-f1d991667776b26f5e6712dc (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000058","kind":"reference","title":"VLAREM archived Shellfish water quality annex","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7484ce193177c35f8f6172a4","quote":"De milieukwaliteitsnormen waaraan de schelpdierwaters in alle als dusdanig aangeduide wa-teren dienen te voldoen zijn opgenomen in bijlage 2.3.5."}],"actor":{"text":"Shellfish waters","evidenceIds":["e1"]},"action":{"text":"Refer to annex 2.3.5 for applicable quality standards.","evidenceIds":["e1"]},"limitations":["Archived VLAREM II plain-text provision only; source includes historical versions with missing effective dates. Verify current consolidated provision, applicable classification, exemptions, permit conditions and authentic publication before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000060

- inputSha256: `26461cf9576d6469db2fc77341e94db470115fb79eb45fe96f19ec05c73f9647`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-e48b40d80accd9d9809b12ba (context), flemish-vlarem-ii-1995/p-0ca45d75c7dbd3f9efcfa7d3 (cited), flemish-vlarem-ii-1995/p-780a2d2725e3ae3d1efa2a7c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000060","kind":"threshold","title":"VLAREM archived Historical smog alarm thresholds","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0ca45d75c7dbd3f9efcfa7d3","quote":"§ 1. De in artikel 4.4.5.2. bedoelde exploitant dient over te gaan tot het treffen van de in artikel 4.4.5.2. bedoelde maat-regelen telkens wanneer:\n1° ofwel het gemeten glijdend 24-uurgemiddelde (over een periode van 24 opeenvolgende uren) van zwaveldioxyde in de omgevingslucht hoger is dan 250 µg/m3;\n2° ofwel het gemeten glijdend uurgemiddelde van stikstofdioxyde in de omgevingslucht hoger is dan 200 µg/m3."}],"actor":{"text":"Competent authority","evidenceIds":["e1"]},"action":{"text":"Archived alarm thresholds use rolling 24-hour sulfur dioxide and rolling hourly nitrogen dioxide concentrations.","evidenceIds":["e1"]},"conditions":[{"text":"Historical thresholds only; do not use as current alarm criteria.","evidenceIds":["e1"]}],"limitations":["Archived VLAREM II plain-text provision only; source includes historical versions with missing effective dates. Verify current consolidated provision, applicable classification, exemptions, permit conditions and authentic publication before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000064

- inputSha256: `ddcee3194b20f1b28ec334740e9f9359ad22e98cce7f344138fa7c9a659f2be2`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-55419d4cd691bb614ec15f43 (context), flemish-vlarem-ii-1995/p-7cc76e02d5b73026624dc449 (cited), flemish-vlarem-ii-1995/p-c38bc42a09da41dfc309cefa (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000064","kind":"obligation","title":"VLAREM archived Landfill intermediate cover and repairs","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7cc76e02d5b73026624dc449","quote":"[§ 1. Op categorie 1 en 2 stortplaatsen wordt om zwerfvuil en stof- en geurhinder te voorko-men iedere stortlaag afgedekt met een laag tussenafdek van tenminste 0,2 meter dikte.\nAlle gestorte afvalstoffen worden op het einde van de werkdag afgedekt met een tussenafdek van minstens 0,2 meter dikte. Stankverwekkende stoffen worden onmiddellijk afgedekt.\nVerzakkingen, barsten, afschuivingen, kuilen en plaatsen, waar de afvalstoffen onbedekt wordt gevonden, worden op de dag van vaststelling met tussenafdek opgevuld."}],"actor":{"text":"Operator of category 1 or 2 landfill","evidenceIds":["e1"]},"action":{"text":"Apply intermediate cover and repair defects within the stated deadlines.","evidenceIds":["e1"]},"conditions":[{"text":"Category 1 or 2 landfill.","evidenceIds":["e1"]}],"limitations":["Archived VLAREM II plain-text provision only; source includes historical versions with missing effective dates. Verify current consolidated provision, applicable classification, exemptions, permit conditions and authentic publication before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000067

- inputSha256: `65603547426cbbee4c933df03ad5bf98d9ef3b12627daea1be24806f2bd68174`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-f8a30355e1859e861603fb10 (context), flemish-vlarem-ii-1995/p-cc95a647959058a795fa7200 (cited), flemish-vlarem-ii-1995/p-f48aadc16c21f87ea73a9b3c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000067","kind":"threshold","title":"VLAREM archived Raschig caprolactam nitrogen oxide emissions","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-cc95a647959058a795fa7200","quote":"§ 2. Bij de productie van caprolactam volgens het Raschig-procé­dé mag de emissie van NO2 maximaal 15 kg NOx/ton geprodu­ceerd caprolactam bedragen."}],"actor":{"text":"Operator producing caprolactam by the Raschig process","evidenceIds":["e1"]},"action":{"text":"Observe the stated nitrogen oxide emission ceiling.","evidenceIds":["e1"]},"limitations":["Archived VLAREM II plain-text provision only; source includes historical versions with missing effective dates. Verify current consolidated provision, applicable classification, exemptions, permit conditions and authentic publication before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000068

- inputSha256: `e05223e188b6eeecd964885bbad0a093e19c7ba0e06c322cdabb0ce2c143c933`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-e13b3a949dc3ca8a10e5c902 (context), flemish-vlarem-ii-1995/p-28cbb781a82f7a0a7fb645b0 (cited), flemish-vlarem-ii-1995/p-3edec3d4bd2ade8185641c86 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000068","kind":"reference","title":"VLAREM archived Manure processing installation cross-references","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-28cbb781a82f7a0a7fb645b0","versionStart":"2003-10-20","quote":"De uitbating van de mestverwerkings- en mestbewerkingsinstallaties dient te voldoen aan de bepalingen vermeld onder artikel 5.28.3.4.2, 5.28.3.5.1, 5.28.3.5.2 en 5.28.3.5.3 (ing. B.V.R. 19 september 2003, art. 19, I: 20 oktober 2003)]."}],"actor":{"text":"Operator of a manure processing installation","evidenceIds":["e1"]},"action":{"text":"Apply the provisions referenced in the archived passage.","evidenceIds":["e1"]},"limitations":["Archived VLAREM II plain-text provision only; source includes historical versions with missing effective dates. Verify current consolidated provision, applicable classification, exemptions, permit conditions and authentic publication before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000074

- inputSha256: `2d98b6d64534fbc802c4914bd98c2f56b3f5709f4212a6e487036708f51b1f74`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-9289e4a0568377298f967d2c (context), flemish-vlarem-ii-1995/p-00d611262e6e4fba59e36b99 (cited), flemish-vlarem-ii-1995/p-be8d9f5099498df8c33c10a9 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000074","kind":"prohibition","title":"VLAREM archived Rubrics 26.1 and 26.3 location restrictions","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-00d611262e6e4fba59e36b99","quote":"§ 1. Het is verboden een inrichting als bedoeld in de subrubrieken 26.1 en 26.3 van de inde-lingslijst te exploiteren:\n1° die geheel of gedeeltelijk gelegen is in een woongebied en/of een waterwingebied en/of beschermingszone I, II en III;\n2° waarvan de bedrijfsgebouwen en/of opslagruimten gelegen zijn op minder dan 100 m afstand van een woongebied."}],"actor":{"text":"Operator under rubrics 26.1 or 26.3","evidenceIds":["e1"]},"action":{"text":"Observe protected-zone and residential separation siting restrictions.","evidenceIds":["e1"]},"limitations":["Archived VLAREM II plain-text provision only; source includes historical versions with missing effective dates. Verify current consolidated provision, applicable classification, exemptions, permit conditions and authentic publication before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000079

- inputSha256: `a2bc5e1d6c95a45e7b8bcda67d4812af942ee8a2403386e814740749a01568bb`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-dfaa317b901e488ed384be4e (context), flemish-vlarem-ii-1995/p-1b2d37d393b8de04c7874c2b (cited), flemish-vlarem-ii-1995/p-c298185db095a8fdb4b1c96d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000079","kind":"exception","title":"VLAREM archived Historical dry-cleaning transitional dates","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1b2d37d393b8de04c7874c2b","quote":"Voor inrichtingen die al voor 1 januari 2004 reglementair in bedrijf waren, gelden de bepalin-gen van deze afdeling vanaf 31 oktober 2007. In afwijking hiervan:\n1° moeten machines die al vóór 1 januari 2004 reglementair in bedrijf waren, pas uitgerust zijn met een actief koolfilter zoals bepaald in artikel 5.41.2.2. vanaf 1 januari 2010;\n2° moet het verslag, bedoeld in artikel 5.41.2.2, § 4, voor machines die al vóór 1 januari 2004 reglementair in bedrijf waren, pas ter beschikking gehouden worden vanaf 1 januari 2010;\n3° geldt artikel 5.41.2.4, § 4, enkel voor lokalen die na 1 januari 2004 volledig gerenoveerd werden. (ing. B.V.R. 23 april 2004, art. 18, I: 30 juni 2004) ]"}],"actor":{"text":"Operator of an existing dry-cleaning installation","evidenceIds":["e1"]},"action":{"text":"Observe the differentiated historical transition dates and renovation exception.","evidenceIds":["e1"]},"conditions":[{"text":"Historical transition; verify applicability independently.","evidenceIds":["e1"]}],"limitations":["Archived VLAREM II plain-text provision only; source includes historical versions with missing effective dates. Verify current consolidated provision, applicable classification, exemptions, permit conditions and authentic publication before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000082

- inputSha256: `16db555ecb879ba1a84ea66846fdb4e9ce74d064a5b22372e3f8d852b56fc4e8`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-b74087b914f20e6cb953ffbc (context), flemish-vlarem-ii-1995/p-b61364d94b736b7b252beccc (cited), flemish-vlarem-ii-1995/p-3ea504ba43b00e53f523f5ce (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000082","kind":"obligation","title":"VLAREM archived Seaport transit storage safety requirements","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b61364d94b736b7b252beccc","quote":"Onverminderd de in de vergunning opgenomen bijzondere voorwaarden dienen de doorvoer-opslagplaatsen gelegen in een zeehavengebied, te beantwoorden aan de algemene veiligheidseisen gesteld door de havenkapiteinsdienst."}],"actor":{"text":"Seaport transit storage operator","evidenceIds":["e1"]},"action":{"text":"Comply with harbour master safety requirements without prejudice to permit requirements.","evidenceIds":["e1"]},"limitations":["Archived VLAREM II plain-text provision only; source includes historical versions with missing effective dates. Verify current consolidated provision, applicable classification, exemptions, permit conditions and authentic publication before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000084

- inputSha256: `0c1f623aaff08e7b23e9454393847dec19971442220d04ccfcf4948c01a961a6`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-ea11bda3ba178ffc31c71bd5 (context), flemish-vlarem-ii-1995/p-48dca84373f809b9a8933643 (cited), flemish-vlarem-ii-1995/p-df84cddf1c3fa24c484aeb57 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000084","kind":"obligation","title":"VLAREM archived Laundry disinfection","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-48dca84373f809b9a8933643","quote":"Wasserij\nOnverminderd de andere reglementaire voorschriften van toepassing op de wasserij, moet het aangewende wasprocédé een volledige ontsmetting van het linnen en van het wasgoed waarborgen."}],"actor":{"text":"Laundry operator within the specified scope","evidenceIds":["e1"]},"action":{"text":"Ensure complete disinfection.","evidenceIds":["e1"]},"limitations":["Archived VLAREM II plain-text provision only; source includes historical versions with missing effective dates. Verify current consolidated provision, applicable classification, exemptions, permit conditions and authentic publication before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000087

- inputSha256: `29277124f3024d0433255a28b24cc0bf1ee80f0f3656912387c7528024b8a215`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-a21380a994f9a462c4162b8b (context), flemish-vlarem-ii-1995/p-94f61686d4dae4c281f89ecd (cited), flemish-vlarem-ii-1995/p-ff4ba842451a6bf1d6c26aac (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000087","kind":"obligation","title":"VLAREM archived Hazardous waste incineration acceptance documents","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-94f61686d4dae4c281f89ecd","quote":"§ 2. Vooraleer gevaarlijke afvalstoffen bij de ver­bran­dings- of meeverbrandingsinstallatie kunnen worden aanvaard, moet de exploitant daarenboven over een beschrijving van de afvalstoffen­beschikken waarin de volgende gegevens zijn vermeld:\n1° de oorsprong en de herkomst van de afvalstof;\n2° de fysische en chemische samenstelling van de afval­stoffen, alsmede alle benodigde gegevens voor de be­oordeling van de ge­schiktheid van die stoffen voor het bedoelde verbrandingsproces, gebaseerd onder meer op analyse van de afvalstoffen;\n3° de gevaarlijke eigenschappen van de afvalstoffen, de stoffen waarmee ze niet mogen worden gemengd en de bij de behandeling van de afvalstof te treffen voor­zorgsmaatregelen.\nDe aanvaarding gebeurt op basis van documenten die de voormelde gegevens bevatten. (ing. B.V.R. 12 december 2003, art. 17, I: 13 februari 2004)]"}],"actor":{"text":"Operator accepting hazardous waste for incineration or co-incineration","evidenceIds":["e1"]},"action":{"text":"Before acceptance obtain the specified documentation about origin, composition, suitability, hazardous properties, incompatibilities and precautions.","evidenceIds":["e1"]},"limitations":["Archived VLAREM II plain-text provision only; source includes historical versions with missing effective dates. Verify current consolidated provision, applicable classification, exemptions, permit conditions and authentic publication before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000088

- inputSha256: `55beb71bcab86ff6d7be5ca45add93196bfd5687d1e7b73bbadeef9967242542`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-73ad80c3e6e0759fd9e852c0 (context), flemish-vlarem-ii-1995/p-59c025d5b03b4115b6cf39d6 (cited), flemish-vlarem-ii-1995/p-19835a056330cca2a27aee83 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000088","kind":"obligation","title":"VLAREM archived Lead oxide processing dust and fume controls","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-59c025d5b03b4115b6cf39d6","quote":"§ 1. Onverminderd de verbodsbepalin­gen van artikel 5.4.1.3., § 2 is het bereiden van lood­oxyden (massi­cot, loodglit, menie) onder­worpen aan de volgen­de voorwaarden:\n1° de nodige voorzorgen worden getroffen opdat tij­dens het roeren en het uit de oven halen geen dam­pen of stoffen vrijko­men in de omge­ving; inzon­der­heid dienen daartoe boven de ovendeuren kunstma­tige rookvangen geplaatst die de verontrei­ni­gende stoffen naar een filter­installatie afvoeren;\n2° het tot poeder stampen en builen dient te gebeuren in lucht­dicht gesloten toestellen die slechts na volle­dige neer­slag van de poeder­achtige stof mogen wor­den geopend;\n3° bij het overgieten, het in vaten doen, het samen­drukken en elke andere behande­ling, dienen de nodi­ge voorzorgen genomen om het opjagen van stof volko­men te verhinderen."}],"actor":{"text":"Operator processing lead oxide","evidenceIds":["e1"]},"action":{"text":"Observe applicable prohibitions and specified fume capture, closed handling and dust-prevention requirements.","evidenceIds":["e1"]},"limitations":["Archived VLAREM II plain-text provision only; source includes historical versions with missing effective dates. Verify current consolidated provision, applicable classification, exemptions, permit conditions and authentic publication before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000089

- inputSha256: `adf86a8517071739b508436f0489d68494d284ae441f20700d2652f067359d8a`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-59c025d5b03b4115b6cf39d6 (context), flemish-vlarem-ii-1995/p-19835a056330cca2a27aee83 (cited), flemish-vlarem-ii-1995/p-ed81980f55101319972df19a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000089","kind":"obligation","title":"VLAREM archived Lead chromate and paint processing controls","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-19835a056330cca2a27aee83","quote":"§ 2. Onverminderd de verbodsbepalingen van artikel 5.4.1.3., § 2 is het bereiden van loodchromaat en van verven die loodchro­maat bevatten onderworpen aan de volgende voorwaarden:\nhet tot poeder stampen, builen, samendrukken en ver­pakken dient te gebeuren in luchtdicht gesloten toe­stel­len die slec­hts na volledi­ge neerslag van de poe­derach­ti­ge stof mogen worden geopend."}],"actor":{"text":"Operator preparing lead chromate or specified paint","evidenceIds":["e1"]},"action":{"text":"Observe applicable prohibitions and specified closed-equipment and powder-settling requirements.","evidenceIds":["e1"]},"limitations":["Archived VLAREM II plain-text provision only; source includes historical versions with missing effective dates. Verify current consolidated provision, applicable classification, exemptions, permit conditions and authentic publication before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000090

- inputSha256: `46b96f7457c0b8450232c24e13588cd12e8bbc81ab6989b3795d7ac11e227aef`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-19835a056330cca2a27aee83 (context), flemish-vlarem-ii-1995/p-ed81980f55101319972df19a (cited), flemish-vlarem-ii-1995/p-727940890039b373b6d4df4a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000090","kind":"obligation","title":"VLAREM archived Lead arsenate processing controls","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ed81980f55101319972df19a","quote":"§ 3. Onverminderd de verbodsbepalingen van artikel 5.4.1.3., § 2 is het bereiden van loodarsenaat onder­worpen aan de volgen­de voorwaar­den:\n1° de invretende vloeistoffen dienen mechanisch te worden vervoerd en overgegoten;\n2° de vaten en recipiënten die voor de reacties en de behande­lin­gen dienen, moeten uit materiaal zijn ver­vaardigd dat door de aangewende stoffen niet kan worden aangetast;\n3° het tot poeder stampen, het builen, het samen­druk­ken, het inpakken en alle andere behandelingen van de grondstoffen of van het bereid produkt moe­ten der­wijze geschie­den dat er zich in de omgeving geen stof kan verspreiden."}],"actor":{"text":"Operator preparing lead arsenate","evidenceIds":["e1"]},"action":{"text":"Use the stated mechanical handling, chemically resistant vessels and dust-prevention measures.","evidenceIds":["e1"]},"limitations":["Archived VLAREM II plain-text provision only; source includes historical versions with missing effective dates. Verify current consolidated provision, applicable classification, exemptions, permit conditions and authentic publication before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000092

- inputSha256: `3ad0805cf8b5fdf9601e3a759b32ddf6c03cde966dbe72926185dc9bf31bf9a2`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-4aabc5bcb93aa74a011a0be1 (context), flemish-vlarem-ii-1995/p-8feabe27c0ae47842754295d (cited), flemish-vlarem-ii-1995/p-3ad6c0adbda763d2b1611cb6 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000092","kind":"reference","title":"VLAREM archived Pig stable weighted rating points","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8feabe27c0ae47842754295d","quote":"Het voor de inrichting in aanmerking te nemen aantal waarde­ringspunten wordt berekend op de wijze als hierna be­paald.\n1°- Varkensstallen:\na) Per varkensstal:\nAan elke varkensstal behorende tot de inrichting wordt een aantal waarde­ringspunten \"Wst\" toege­kend als de som van het aantal punten dat over­een­komstig artikel 5.9.4.1. voor het stalsys­teem (sub 1) van artikel 5.9.4.1.) en voor het stal­ver­luch­tings­sys­teem (sub 2) van artikel 5.9.4.1.) met betrek­king tot de stal dient toege­kend.\nb) Voor alle stallen behorende tot de inrichting:\nIn geval de inrichting meerdere varkensstallen om­vat, wordt aan alle varkens­stallen behorende tot de in­richting gezamen­lijk een aantal waarderings­pun­ten \"Wv\" toegekend als het gewogen gemid­delde, bere­kend als volgt:\nS(Wstn x Vstn)\nWv=_____________\nS A\nwaarin:\nWv = het aantal waarderingspunten toe­gekend aan alle var­kens­stallen be­horende tot de inrich­ting;\nS (Wstn x Vstn) = de som van de produk­ten van het aantal waar­de­rings­punten per var­kens­stal met het aantal var­kens­plaat­sen van de over­een­stem­mende var­kens­stal;\nS Vstn = de som van het aantal varkens­plaat­sen van alle var­kensstal­len behoren­de tot de inrichting.\n2°- Opslagplaatsen van vaste dierlijke mest en van mengmest:\na) Per mestopslag:\nAan elke opslag van vaste dierlijke mest (sub 3) van artikel 5.9.4.1. alsmede aan elke opslag van meng­mest (sub 4) van artikel 5.9.4.1. behorende tot de inrich­ting wordt overeen­komstig artikel 5.9.4.1. een aantal waarde­ringspunten toege­kend.\nb) Voor alle opslagplaatsen van dierlijke mest beho­rende tot de inrichting:\nIn geval de inrichting meerdere mestop­slagplaatsen omvat, dienen aan alle mestop­slagplaatsen beho­rende tot de inrich­ting gezamenlijk een aantal waarde­rings­punten \"Wm\" toegekend als het ge­wogen gemiddel­de, berekend als volgt:\nS (WMon x A)"}],"actor":{"text":"Operator calculating pig stable rating points","evidenceIds":["e1"]},"action":{"text":"Refer to the archived weighted rating calculation and system and ventilation classifications.","evidenceIds":["e1"]},"conditions":[{"text":"Extracted formula layout is ambiguous; recover authentic typesetting before calculating.","evidenceIds":["e1"]}],"limitations":["Archived VLAREM II plain-text provision only; source includes historical versions with missing effective dates. Verify current consolidated provision, applicable classification, exemptions, permit conditions and authentic publication before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."]}
```

## lk-d359aa45-26ac-4f72-84e7-35261fb68f09

- inputSha256: `fb5c19220f625810afe89207ab931afe82d948e836b62a78deceadfc4e686e95`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-eb47a9872903c109dc003fe2 (context), flemish-vlarem-ii-1995/p-eb3674e9a2e9dd39a810282d (cited), flemish-vlarem-ii-1995/p-148501d0545decc3cd3eb397 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d359aa45-26ac-4f72-84e7-35261fb68f09","kind":"reference","title":"VLAREM archived measuring method for asbestos discharges","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-eb3674e9a2e9dd39a810282d","versionStart":"2019-10-01","quote":"§ 4. Met betrekking tot de lozingen van asbest geldt de meetmethode, vermeld in sub A van bijlage 4.4.5 bij titel II van het VLAREM."}],"actor":{"text":"Anyone measuring asbestos in wastewater discharges under annex 4.2.5.2.","evidenceIds":["e1"]},"action":{"text":"Use the measuring method set out in part A of annex 4.4.5 of VLAREM II.","evidenceIds":["e1"]},"conditions":[{"text":"Applies to discharges of asbestos.","evidenceIds":["e1"]}],"limitations":["Annex 4.4.5 part A was not read in this batch. Whether wastewater from asbestos removal on a construction site counts as a 'lozing van asbest' under this annex is not established.","Archived VLAREM II consolidation only (source SHA-256 1acee144…); the passage carries the marker 'vanaf 2019-10-01' but no verified end date, and VLAREM II has been amended many times since. Verify the current consolidated text, authentic publication in the Belgisch Staatsblad, the classification rubric and any permit-specific conditions before use.","Research proposition rejected by Fable against the saved texts; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."]}
```

## lk-fd2b359a-f113-4616-be83-035238484fcc

- inputSha256: `ed5f44ff46871bf562ff65d279ef6d3697b507fdba6c86f8a23a001db95a43da`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-96efecd4fa881008caff17f9 (context), flemish-vlarem-ii-1995/p-f0e00acda7a19ae6878c25b8 (cited), flemish-vlarem-ii-1995/p-396cdff16f382ab73aca453c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-fd2b359a-f113-4616-be83-035238484fcc","kind":"prohibition","title":"VLAREM archived paddling pools no longer allowed","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f0e00acda7a19ae6878c25b8","versionStart":"2019-10-01","quote":"Vanaf 1 oktober 2022 zijn plonsbaden niet meer toegelaten."}],"actor":{"text":"Operators of classified bath facilities.","evidenceIds":["e1"]},"action":{"text":"Paddling pools (plonsbaden) are no longer allowed.","evidenceIds":["e1"]},"timing":[{"text":"From 1 October 2022.","evidenceIds":["e1"]}],"limitations":["Section 5.32.8 applies to classified fixed baths and swimming facilities; the obligations fall on the operator. A builder or renovator of a pool is named here only as the party likely to execute the design, which the text does not state.","The definition of 'plonsbad' in VLAREM was not read in this batch.","Archived VLAREM II consolidation only (source SHA-256 1acee144…); the passage carries the marker 'vanaf 2019-10-01' but no verified end date, and VLAREM II has been amended many times since. Verify the current consolidated text, authentic publication in the Belgisch Staatsblad, the classification rubric and any permit-specific conditions before use.","Research proposition rejected by Fable against the saved texts; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-11f2cb39cdf57584964c7aad (context by lk-7016b71a-2f4a-42a2-af92-000000000011)

```text
ART. 5.2.4.0.2. (vanaf )
[Kosten van het storten
De exploitant draagt er zorg voor dat minimaal de volgende kosten worden aangerekend voor het storten van de afvalstoffen op de stortplaats:
- alle kosten voor de inrichting en de exploitatie van de stortplaats;
- de kosten voor het stellen van de financiële zeker­heid;
- de kosten voor het sluiten en de nazorg. (verv. B.V.R. 13 juli 2001, art. 13, I: 16 juli 2001)]
```

### flemish-vlarem-ii-1995 p-3a10c6297f73ff6c6d3f2a16 (cited by lk-7016b71a-2f4a-42a2-af92-000000000011)

```text
ART. 5.2.4.3.1. (vanaf )
[§ 1. Een stortplaats moet qua ligging en ontwerp voldoen aan de noodzakelijke voorwaarden ter voorkoming van verontreiniging van bodem, grondwater of oppervlaktewater, alsmede aan de voorwaarden waarmee een doeltreffende opvang van percolaat wordt gewaarborgd in de gevallen en volgens de voorschriften zoals verder voorzien. De bescherming van bodem, grondwater en oppervlaktewater moet gedurende de exploitatiefase worden gewaarborgd door de combinatie van een geologische barrière en een bodemafdichting en gedurende de na-zorgfase of na de sluiting door een combinatie van een geologische barrière en een isolerende deklaag. De geologische barrière wordt bepaald door de geologische en hydrogeologische gesteldheid onder en in de nabijheid van de stortplaats, die een dusdanige retentiecapaciteit moet hebben dat potentieel gevaar voor bodem en grondwater wordt voorkomen.
```

### flemish-vlarem-ii-1995 p-1f3aa5cf59605956421f68a5 (context by lk-7016b71a-2f4a-42a2-af92-000000000011)

```text
§ 2. Het storten van afvalstoffen mag slechts worden begonnen nadat de toezichthoudende overheid het terrein heeft geïnspecteerd en zich ervan heeft vergewist dat het voldoet aan de desbetreffende voorwaarden van de vergunning. De voormelde vaststellingen worden schriftelijk vastgelegd in het proces-verbaal houdende oplevering van de stortplaats en uitdrukkelijke toelating tot het beginnen van de stortactiviteiten. Een en ander doet op geen enkele wijze af aan de verantwoordelijkheid van de exploitant uit hoofde van de vergunningsvoorwaarden. (verv. B.V.R. 13 juli 2001, art. 13, I: 16 juli 2001) ]
```

### flemish-vlarem-ii-1995 p-bb7256d6c8feda7d253c82e4 (context by lk-7016b71a-2f4a-42a2-af92-000000000018)

```text
ART. 5.9.9.1. (vanaf )
De exploitant zorgt voor de goede staat van de inrichting inzonderheid van de stallen, opslag-plaatsen voor dierlijke mest en mengmest en toebehoren, door een regelmatig onderhoud en controle.
```

### flemish-vlarem-ii-1995 p-e13b3a949dc3ca8a10e5c902 (cited by lk-7016b71a-2f4a-42a2-af92-000000000018, lk-7016b71a-2f4a-42a2-af92-000000000068)

```text
ART. 5.9.9.3. (vanaf )
Bij definitieve buitengebruikstelling van een mestopslagplaats dient deze volledig leeggemaakt. Hierbij worden de nodige maatregelen getroffen inzake explosiebeveiliging en voorkoming van bodem-, oppervlakte- en grondwaterverontreiniging.
```

### flemish-vlarem-ii-1995 p-28cbb781a82f7a0a7fb645b0 (cited by lk-7016b71a-2f4a-42a2-af92-000000000018, lk-7016b71a-2f4a-42a2-af92-000000000068)

```text
ART. 5.9.11.2. (vanaf 2003-10-20)
De uitbating van de mestverwerkings- en mestbewerkingsinstallaties dient te voldoen aan de bepalingen vermeld onder artikel 5.28.3.4.2, 5.28.3.5.1, 5.28.3.5.2 en 5.28.3.5.3 (ing. B.V.R. 19 september 2003, art. 19, I: 20 oktober 2003)].
```

### flemish-vlarem-ii-1995 p-0d2ab3c713a02337b00808ea (context by lk-7016b71a-2f4a-42a2-af92-000000000041)

```text
ART. 5.13.0.3. (vanaf )
```

### flemish-vlarem-ii-1995 p-6359ceca6bc6a3cef09e6921 (cited by lk-7016b71a-2f4a-42a2-af92-000000000041)

```text
§ 1. De machines en installaties die­nen ontworpen en in goede staat onderhouden der­mate dat lekkages van stoffen en produk­ten alsmede de emis­sies van veront­reini­gende stoffen in de omge­vings­lucht maximaal worden voorkomen.
De machines en installaties waarin gevaarlijke stoffen behan­deld worden, met name een fysische of chemi­sche verande­ring ondergaan, moeten opge­steld wor­den in een volledig van de opslag­ruimten door brand­vrije muren afge­schei­den lokaal. De vloer van dit lokaal moet voorzien zijn van een opvanggoot en één of meer opvangput­ten. De vloer, de opvanggoot en de opvang­put­ten moeten uitgevoerd zijn in voor de erop terecht­ko­mende stoffen ondoorla­tend en che­misch inert ma­teri­aal.
```

### flemish-vlarem-ii-1995 p-3ce4eae29028adb0add9c853 (context by lk-7016b71a-2f4a-42a2-af92-000000000041)

```text
§ 2. De globale opvanginrichting van de volledige installa­tie, de afzonder­lijke opvanginrichtingen van de gecompar­timen­teerde opslag, de inkuipingen, de com­parti­menten voor bulkaf­valstof­fen, de overlopen of veiligheidsuitla­ten van de tanks, alsmede het op­slag­ge­bouw voor stoffen en produkten met buiten­gewo­ne risico's mogen op geen enkele manier in verbinding staan met een openbare riolering, een grondwa­terlaag, een oppervlaktewa­ter of een verza­melbekken voor oppervlakte­water.
```

### flemish-vlarem-ii-1995 p-c174062e5b07f8af4264e05b (context by lk-7016b71a-2f4a-42a2-af92-000000000043)

```text
§ 3. De opvangputten en de afzonderlijke opvangin­richtingen van de gecom­partimen­teerde opslag moe­ten regelmatig, en ten­minste na elke kalamiteit, ge­ledigd worden. De bekomen afval­stroom moet op een aan­gepaste manier verwij­derd worden.
```

### flemish-vlarem-ii-1995 p-0ef173b0a81be784b12918ac (cited by lk-7016b71a-2f4a-42a2-af92-000000000043)

```text
§ 4. De personen en het personeel tewerkgesteld in de inrich­ting moeten op de hoogte zijn van de aard en de gevaarsaspec­ten van de opgeslagen respec­tie­velijk ge­produ­ceerde stoffen en produkten alsmede van de te nemen maatregelen bij onregelma­tig­heden. [Hiertoe verstrekt de exploitant de nodige actuele instructies. Ten minste éénmaal per jaar moeten deze instructies door de exploitant worden geëvalueerd. (verv. B.V.R. 19 januari 1999, art. 115, I: 1 mei 1999)]
```

### flemish-vlarem-ii-1995 p-cc85f8c7dd9fdd75c4bdb1fd (context by lk-7016b71a-2f4a-42a2-af92-000000000043)

```text
ART. 5.16.4.3.4. (vanaf )
Vullingsvloer
```

### flemish-vlarem-ii-1995 p-942ebcec335f664339c7979d (context by lk-7016b71a-2f4a-42a2-af92-000000000049)

```text
§ 3. Het vullen of het ledigen van de reservoirs dient te gebeuren op een gepaste wijze en met geschikt gereed­schap.
```

### flemish-vlarem-ii-1995 p-5b77dd987ded557b1e8e7b5e (cited by lk-7016b71a-2f4a-42a2-af92-000000000049)

```text
§ 4. Schikkingen dienen getroffen om het omverwer­pen of kante­len van de recipiënten te vermijden.
```

### flemish-vlarem-ii-1995 p-b62049e0be772a31f9ba7d97 (context by lk-7016b71a-2f4a-42a2-af92-000000000049)

```text
§ 5. Een aangepast blustoestel met poeder of kool­zuuranhydride dient ge­plaatst in de omgeving van de vulinstallatie.
```

### flemish-vlarem-ii-1995 p-a9b65c6ec9719ac8c8ab3f92 (context by lk-7016b71a-2f4a-42a2-af92-000000000055)

```text
§ 1. De in dit deel vastgestelde milieukwaliteitsnormen bepalen, tenzij uitdrukkelijk anders aangegeven, de kwaliteitseisen waaraan het betrokken onderdeel van het milieu in heel het Vlaamse Gewest moet voldoen.
```

### flemish-vlarem-ii-1995 p-4b9f36719eadb8d0b2521d03 (cited by lk-7016b71a-2f4a-42a2-af92-000000000055)

```text
§ 2. De in dit deel opgenomen beleidstaken hebben betrekking op een aantal van de taken die de overheid moet waarnemen om de gestelde kwaliteitsnormen te handhaven of te realiseren (zoals op het vlak van het vergunningen-beleid), op gegevensinventarisatie, op informatieverstrekking en op communicatie aan de EU-commissie of aan andere lid-staten.
```

### flemish-vlarem-ii-1995 p-6f12d5f00fd07f12777c6498 (context by lk-7016b71a-2f4a-42a2-af92-000000000055)

```text
§ 3. De beleidstaken met betrekking tot de gegevensinventarisatie, de informatieverstrekking en de communicatie aan de EU-commissie of aan andere lid-staten worden waargenomen door de minister, mits voorbereiding door de vermelde administraties.
```

### flemish-vlarem-ii-1995 p-aa5868bd5d9e10f96952581a (context by lk-7016b71a-2f4a-42a2-af92-000000000058)

```text
ART. 2.3.2.1. (vanaf )
De fysische, chemische en microbiologische eigenschappen waaraan het oppervlaktewater, be-stemd voor de produktie van drinkwater op de winplaats dient te voldoen zijn opgenomen in de tabel onder art. 1 van bijlage 2.3.2.
```

### flemish-vlarem-ii-1995 p-7484ce193177c35f8f6172a4 (cited by lk-7016b71a-2f4a-42a2-af92-000000000058)

```text
ART. 2.3.5.1. (vanaf )
De milieukwaliteitsnormen waaraan de schelpdierwaters in alle als dusdanig aangeduide wa-teren dienen te voldoen zijn opgenomen in bijlage 2.3.5.
```

### flemish-vlarem-ii-1995 p-f1d991667776b26f5e6712dc (context by lk-7016b71a-2f4a-42a2-af92-000000000058)

```text
ART. 2.4.0.1. (vanaf )
De bepalingen van dit hoofdstuk worden vastgesteld in uitvoering van het decreet van 24 ja-nuari 1984 houdende maatregelen inzake het grondwaterbeheer.
```

### flemish-vlarem-ii-1995 p-e48b40d80accd9d9809b12ba (context by lk-7016b71a-2f4a-42a2-af92-000000000060)

```text
ART. 4.4.5.4. (vanaf )
Alarmfase
```

### flemish-vlarem-ii-1995 p-0ca45d75c7dbd3f9efcfa7d3 (cited by lk-7016b71a-2f4a-42a2-af92-000000000060)

```text
§ 1. De in artikel 4.4.5.2. bedoelde exploitant dient over te gaan tot het treffen van de in artikel 4.4.5.2. bedoelde maat-regelen telkens wanneer:
1° ofwel het gemeten glijdend 24-uurgemiddelde (over een periode van 24 opeenvolgende uren) van zwaveldioxyde in de omgevingslucht hoger is dan 250 µg/m3;
2° ofwel het gemeten glijdend uurgemiddelde van stikstofdioxyde in de omgevingslucht hoger is dan 200 µg/m3.
```

### flemish-vlarem-ii-1995 p-780a2d2725e3ae3d1efa2a7c (context by lk-7016b71a-2f4a-42a2-af92-000000000060)

```text
§ 2. De in § 1 bedoelde maatregelen nemen een einde zodra de gemeten glijdend 24-uurgemiddelde immissiewaarde van zwaveldioxyde over een periode van 24 opeenvolgende uren lager is dan of gelijk aan 190 µg/m3, respectievelijk de gemeten glijdend uurgemiddelde immissiewaarde van stikstofdioxyde over een periode van 24 opeenvolgende uren lager is dan of gelijk aan 150 µg/m3.
```

### flemish-vlarem-ii-1995 p-55419d4cd691bb614ec15f43 (context by lk-7016b71a-2f4a-42a2-af92-000000000064)

```text
§ 4. [... (opgeh. B.V.R. 13 juli 2001, art. 13, I: 16 juli 2001) ]
```

### flemish-vlarem-ii-1995 p-7cc76e02d5b73026624dc449 (cited by lk-7016b71a-2f4a-42a2-af92-000000000064)

```text
ART. 5.2.4.4.4. (vanaf )
[§ 1. Op categorie 1 en 2 stortplaatsen wordt om zwerfvuil en stof- en geurhinder te voorko-men iedere stortlaag afgedekt met een laag tussenafdek van tenminste 0,2 meter dikte.
Alle gestorte afvalstoffen worden op het einde van de werkdag afgedekt met een tussenafdek van minstens 0,2 meter dikte. Stankverwekkende stoffen worden onmiddellijk afgedekt.
Verzakkingen, barsten, afschuivingen, kuilen en plaatsen, waar de afvalstoffen onbedekt wordt gevonden, worden op de dag van vaststelling met tussenafdek opgevuld.
```

### flemish-vlarem-ii-1995 p-c38bc42a09da41dfc309cefa (context by lk-7016b71a-2f4a-42a2-af92-000000000064)

```text
§ 2. Als tussenafdek wordt bij voorkeur gebruik gemaakt van afvalstoffen die beantwoorden aan de in § 1 gestelde doelstellingen en die op de stortplaats zijn toegelaten. Indien dergelijke afvalstoffen niet beschikbaar zijn, worden bodemmaterialen aangewend. Het gebruik van afvalstoffen als tussenafdek wordt in het werkplan bepaald. Op categorie 2 stortplaatsen mag de tussenafdek op het einde van de werkdag voor een onvolledige stortlaag vervangen worden door een intense kalkbestrooiing of door andere maatregelen in het werkplan opgenomen.
```

### flemish-vlarem-ii-1995 p-f8a30355e1859e861603fb10 (context by lk-7016b71a-2f4a-42a2-af92-000000000067)

```text
§ 1. De bepalingen van deze afdeling zijn van toepas­sing op de in rubriek 7 van de inde­lingslijst bedoelde inrichtingen voor de produc­tie van caprolac­tam.
```

### flemish-vlarem-ii-1995 p-cc95a647959058a795fa7200 (cited by lk-7016b71a-2f4a-42a2-af92-000000000067)

```text
§ 2. Bij de productie van caprolactam volgens het Raschig-procé­dé mag de emissie van NO2 maximaal 15 kg NOx/ton geprodu­ceerd caprolactam bedragen.
```

### flemish-vlarem-ii-1995 p-f48aadc16c21f87ea73a9b3c (context by lk-7016b71a-2f4a-42a2-af92-000000000067)

```text
ART. 5.7.15.1. (vanaf )
De bepalingen van deze afdeling zijn van toepassing op de in rubriek 7 van de indelingslijst bedoelde inrichtingen voor de productie van email. (ing. B.V.R. 19 januari 1999, art. 105, I: 1 mei 1999) ]
```

### flemish-vlarem-ii-1995 p-3edec3d4bd2ade8185641c86 (context by lk-7016b71a-2f4a-42a2-af92-000000000068)

```text
ART. 5.10.0.1. (vanaf )
De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 10 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-9289e4a0568377298f967d2c (context by lk-7016b71a-2f4a-42a2-af92-000000000074)

```text
ART. 5.26.0.2. (vanaf )
```

### flemish-vlarem-ii-1995 p-00d611262e6e4fba59e36b99 (cited by lk-7016b71a-2f4a-42a2-af92-000000000074)

```text
§ 1. Het is verboden een inrichting als bedoeld in de subrubrieken 26.1 en 26.3 van de inde-lingslijst te exploiteren:
1° die geheel of gedeeltelijk gelegen is in een woongebied en/of een waterwingebied en/of beschermingszone I, II en III;
2° waarvan de bedrijfsgebouwen en/of opslagruimten gelegen zijn op minder dan 100 m afstand van een woongebied.
```

### flemish-vlarem-ii-1995 p-be8d9f5099498df8c33c10a9 (context by lk-7016b71a-2f4a-42a2-af92-000000000074)

```text
§ 2. De verbodsbepalingen van § 1 gelden niet voor bestaande inrichtingen of gedeelten ervan.
```

### flemish-vlarem-ii-1995 p-dfaa317b901e488ed384be4e (context by lk-7016b71a-2f4a-42a2-af92-000000000079)

```text
§ 6. Machines mogen enkel bediend worden door de exploitant of door de schriftelijk door hem aangestel­de personen die de noodzakelijke opleiding gekregen heb­ben, en die ook alle instructies hebben gekregen met betrek­king tot hun verplichtingen in verband met de controle van de machine en van de emissies in het milieu. (ing. B.V.R. 23 april 2004, art. 18, I: 30 juni 2004)]
```

### flemish-vlarem-ii-1995 p-1b2d37d393b8de04c7874c2b (cited by lk-7016b71a-2f4a-42a2-af92-000000000079)

```text
ART. 5.41.2.6. (vanaf )
Voor inrichtingen die al voor 1 januari 2004 reglementair in bedrijf waren, gelden de bepalin-gen van deze afdeling vanaf 31 oktober 2007. In afwijking hiervan:
1° moeten machines die al vóór 1 januari 2004 reglementair in bedrijf waren, pas uitgerust zijn met een actief koolfilter zoals bepaald in artikel 5.41.2.2. vanaf 1 januari 2010;
2° moet het verslag, bedoeld in artikel 5.41.2.2, § 4, voor machines die al vóór 1 januari 2004 reglementair in bedrijf waren, pas ter beschikking gehouden worden vanaf 1 januari 2010;
3° geldt artikel 5.41.2.4, § 4, enkel voor lokalen die na 1 januari 2004 volledig gerenoveerd werden. (ing. B.V.R. 23 april 2004, art. 18, I: 30 juni 2004) ]
```

### flemish-vlarem-ii-1995 p-c298185db095a8fdb4b1c96d (context by lk-7016b71a-2f4a-42a2-af92-000000000079)

```text
ART. 5.45.3.1. (vanaf )
De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in subrubriek 45.5 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-b74087b914f20e6cb953ffbc (context by lk-7016b71a-2f4a-42a2-af92-000000000082)

```text
§ 3. De bepalingen van dit hoofdstuk zijn evenmin van toepassing op de opslagplaatsen andere dan doorvoer-opslagplaatsen die niet onder de toepassing vallen van rubriek 48 van de indelingslijst. Op deze opslagplaatsen zijn de voor de desbetreffende inrichtingen door dit reglement vastgestelde voorwaarden onverminderd van toepassing.
```

### flemish-vlarem-ii-1995 p-b61364d94b736b7b252beccc (cited by lk-7016b71a-2f4a-42a2-af92-000000000082)

```text
ART. 5.48.0.2. (vanaf )
Onverminderd de in de vergunning opgenomen bijzondere voorwaarden dienen de doorvoer-opslagplaatsen gelegen in een zeehavengebied, te beantwoorden aan de algemene veiligheidseisen gesteld door de havenkapiteinsdienst.
```

### flemish-vlarem-ii-1995 p-3ea504ba43b00e53f523f5ce (context by lk-7016b71a-2f4a-42a2-af92-000000000082)

```text
ART. 5.49.0.1. (vanaf )
De bepalingen van dit hoofdstuk zijn van toepassing op de instellingen bedoeld in rubriek 49 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-ea11bda3ba178ffc31c71bd5 (context by lk-7016b71a-2f4a-42a2-af92-000000000084)

```text
§ 2. Een monstermaaltijd wordt gedurende 72 uur koel bewaard.
```

### flemish-vlarem-ii-1995 p-48dca84373f809b9a8933643 (cited by lk-7016b71a-2f4a-42a2-af92-000000000084)

```text
ART. 5.49.0.3. (vanaf )
Wasserij
Onverminderd de andere reglementaire voorschriften van toepassing op de wasserij, moet het aangewende wasprocédé een volledige ontsmetting van het linnen en van het wasgoed waarborgen.
```

### flemish-vlarem-ii-1995 p-df84cddf1c3fa24c484aeb57 (context by lk-7016b71a-2f4a-42a2-af92-000000000084)

```text
ART. 5.51.1.1. (vanaf )
[De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen, bedoeld in rubriek 51 van de indelingslijst. (verv. B.V.R. 6 februari 2004, art. 9, I: 1 april 2004) ]
```

### flemish-vlarem-ii-1995 p-a21380a994f9a462c4162b8b (context by lk-7016b71a-2f4a-42a2-af92-000000000087)

```text
§ 1. Vooraleer afvalstoffen bij de verbrandings- of meeverbrandingsinstallatie in ont­vangst worden geno­men, volgt de exploitantvan de installatie ten minste de volgende inontvangstne­mings­procedures:
1° controle van de vereiste documenten;
2° controle van de conformiteit van de aangevoerde afvalstoffenmet de schriftelijke gegevens. Indien rele­vant worden de afval­stoffendaartoe op een representa­tieve wijze bemonsterd en geanalyseerd, waarbij de te analyseren parameters zo worden bepaald dat een slui­tende conformiteitscontrole is verzekerd. De daar­toe geno­men monsters worden tot ten minste één maand na de verbranding bewaard.
```

### flemish-vlarem-ii-1995 p-94f61686d4dae4c281f89ecd (cited by lk-7016b71a-2f4a-42a2-af92-000000000087)

```text
§ 2. Vooraleer gevaarlijke afvalstoffen bij de ver­bran­dings- of meeverbrandingsinstallatie kunnen worden aanvaard, moet de exploitant daarenboven over een beschrijving van de afvalstoffen­beschikken waarin de volgende gegevens zijn vermeld:
1° de oorsprong en de herkomst van de afvalstof;
2° de fysische en chemische samenstelling van de afval­stoffen, alsmede alle benodigde gegevens voor de be­oordeling van de ge­schiktheid van die stoffen voor het bedoelde verbrandingsproces, gebaseerd onder meer op analyse van de afvalstoffen;
3° de gevaarlijke eigenschappen van de afvalstoffen, de stoffen waarmee ze niet mogen worden gemengd en de bij de behandeling van de afvalstof te treffen voor­zorgsmaatregelen.
De aanvaarding gebeurt op basis van documenten die de voormelde gegevens bevatten. (ing. B.V.R. 12 december 2003, art. 17, I: 13 februari 2004)]
```

### flemish-vlarem-ii-1995 p-ff4ba842451a6bf1d6c26aac (context by lk-7016b71a-2f4a-42a2-af92-000000000087)

```text
ART. 5.2.3bis.1.22. (vanaf )
Bijzondere voorschriften gelden voor industriële sectoren die afvalstoffen meeverbran­den en niet onder artikel 5.2.3bis.1.20 of 1.21 val­len.
Ctotaal uitgedrukt in mg/Nm3. Alle gemiddelden be­re­kend over een bemonsteringsperiode van minimaal dertig minuten en maximaal acht uur:
Verontreinigende stof | Ctotaal (mg/Nm3)
Cd + Tl | 0,05
Hg | 0,05
Ctotaal uitgedrukt in ng TEQ/Nm3. Alle gemiddelden worden berekend over een bemonsteringsperiode van minimaal zes uur en maximaal acht uur:
Verontreinigende stof | Ctotaal (ng TEQ/Nm3)
Dioxinen en furanen | 0,1
Voor de continue bemonstering van dioxinen en furanen geldt 0,1 ng TEQ/Nm3 als drempelwaarde. (ing. B.V.R. 12 december 2003, art. 17, I: 13 februari 2004)]
```

### flemish-vlarem-ii-1995 p-73ad80c3e6e0759fd9e852c0 (context by lk-7016b71a-2f4a-42a2-af92-000000000088)

```text
ART. 5.4.2.5. (vanaf )
```

### flemish-vlarem-ii-1995 p-59c025d5b03b4115b6cf39d6 (cited by lk-7016b71a-2f4a-42a2-af92-000000000088, lk-7016b71a-2f4a-42a2-af92-000000000089)

```text
§ 1. Onverminderd de verbodsbepalin­gen van artikel 5.4.1.3., § 2 is het bereiden van lood­oxyden (massi­cot, loodglit, menie) onder­worpen aan de volgen­de voorwaarden:
1° de nodige voorzorgen worden getroffen opdat tij­dens het roeren en het uit de oven halen geen dam­pen of stoffen vrijko­men in de omge­ving; inzon­der­heid dienen daartoe boven de ovendeuren kunstma­tige rookvangen geplaatst die de verontrei­ni­gende stoffen naar een filter­installatie afvoeren;
2° het tot poeder stampen en builen dient te gebeuren in lucht­dicht gesloten toestellen die slechts na volle­dige neer­slag van de poeder­achtige stof mogen wor­den geopend;
3° bij het overgieten, het in vaten doen, het samen­drukken en elke andere behande­ling, dienen de nodi­ge voorzorgen genomen om het opjagen van stof volko­men te verhinderen.
```

### flemish-vlarem-ii-1995 p-19835a056330cca2a27aee83 (cited by lk-7016b71a-2f4a-42a2-af92-000000000088, lk-7016b71a-2f4a-42a2-af92-000000000089, lk-7016b71a-2f4a-42a2-af92-000000000090)

```text
§ 2. Onverminderd de verbodsbepalingen van artikel 5.4.1.3., § 2 is het bereiden van loodchromaat en van verven die loodchro­maat bevatten onderworpen aan de volgende voorwaarden:
het tot poeder stampen, builen, samendrukken en ver­pakken dient te gebeuren in luchtdicht gesloten toe­stel­len die slec­hts na volledi­ge neerslag van de poe­derach­ti­ge stof mogen worden geopend.
```

### flemish-vlarem-ii-1995 p-ed81980f55101319972df19a (cited by lk-7016b71a-2f4a-42a2-af92-000000000089, lk-7016b71a-2f4a-42a2-af92-000000000090)

```text
§ 3. Onverminderd de verbodsbepalingen van artikel 5.4.1.3., § 2 is het bereiden van loodarsenaat onder­worpen aan de volgen­de voorwaar­den:
1° de invretende vloeistoffen dienen mechanisch te worden vervoerd en overgegoten;
2° de vaten en recipiënten die voor de reacties en de behande­lin­gen dienen, moeten uit materiaal zijn ver­vaardigd dat door de aangewende stoffen niet kan worden aangetast;
3° het tot poeder stampen, het builen, het samen­druk­ken, het inpakken en alle andere behandelingen van de grondstoffen of van het bereid produkt moe­ten der­wijze geschie­den dat er zich in de omgeving geen stof kan verspreiden.
```

### flemish-vlarem-ii-1995 p-727940890039b373b6d4df4a (context by lk-7016b71a-2f4a-42a2-af92-000000000090)

```text
ART. 5.4.4.1. (vanaf )
De bepalingen van deze afdeling zijn van toepas­sing op de inrich­tingen bedoeld in subru­briek 4.4 van de indelings­lijst.
```

### flemish-vlarem-ii-1995 p-4aabc5bcb93aa74a011a0be1 (context by lk-7016b71a-2f4a-42a2-af92-000000000092)

```text
ART. 5.7.16.1. (vanaf )
Voor processen in de fijnchemie en de farmacie worden de voorwaarden voor de emis­sie­grens­waarde in mg/Nm3 voor batchprocessen die niet groter zijn dan 500 kg zuiver eindproduct per batch, vervan­gen door de volgende regelgeving:
het proces moet voldoen aan een maximale totale emissie van maximum 15 % van de solventinput. (ing. B.V.R. 19 januari 1999, art. 106, I: 1 mei 1999)]
```

### flemish-vlarem-ii-1995 p-8feabe27c0ae47842754295d (cited by lk-7016b71a-2f4a-42a2-af92-000000000092)

```text
ART. 5.9.4.2. (vanaf )
Het voor de inrichting in aanmerking te nemen aantal waarde­ringspunten wordt berekend op de wijze als hierna be­paald.
1°- Varkensstallen:
a) Per varkensstal:
Aan elke varkensstal behorende tot de inrichting wordt een aantal waarde­ringspunten "Wst" toege­kend als de som van het aantal punten dat over­een­komstig artikel 5.9.4.1. voor het stalsys­teem (sub 1) van artikel 5.9.4.1.) en voor het stal­ver­luch­tings­sys­teem (sub 2) van artikel 5.9.4.1.) met betrek­king tot de stal dient toege­kend.
b) Voor alle stallen behorende tot de inrichting:
In geval de inrichting meerdere varkensstallen om­vat, wordt aan alle varkens­stallen behorende tot de in­richting gezamen­lijk een aantal waarderings­pun­ten "Wv" toegekend als het gewogen gemid­delde, bere­kend als volgt:
S(Wstn x Vstn)
Wv=_____________
S A
waarin:
Wv = het aantal waarderingspunten toe­gekend aan alle var­kens­stallen be­horende tot de inrich­ting;
S (Wstn x Vstn) = de som van de produk­ten van het aantal waar­de­rings­punten per var­kens­stal met het aantal var­kens­plaat­sen van de over­een­stem­mende var­kens­stal;
S Vstn = de som van het aantal varkens­plaat­sen van alle var­kensstal­len behoren­de tot de inrichting.
2°- Opslagplaatsen van vaste dierlijke mest en van mengmest:
a) Per mestopslag:
Aan elke opslag van vaste dierlijke mest (sub 3) van artikel 5.9.4.1. alsmede aan elke opslag van meng­mest (sub 4) van artikel 5.9.4.1. behorende tot de inrich­ting wordt overeen­komstig artikel 5.9.4.1. een aantal waarde­ringspunten toege­kend.
b) Voor alle opslagplaatsen van dierlijke mest beho­rende tot de inrichting:
In geval de inrichting meerdere mestop­slagplaatsen omvat, dienen aan alle mestop­slagplaatsen beho­rende tot de inrich­ting gezamenlijk een aantal waarde­rings­punten "Wm" toegekend als het ge­wogen gemiddel­de, berekend als volgt:
S (WMon x A)
```

### flemish-vlarem-ii-1995 p-3ad6c0adbda763d2b1611cb6 (context by lk-7016b71a-2f4a-42a2-af92-000000000092)

```text
Wm= ___________
S A
waarin:
Wm = het aantal waarderingspunten toege­kend aan alle opslag­plaatsen van vas­te dierlijke mest en van meng­mest beho­rende tot de inrich­ting;
S (WMon X A) = de som van de produkten van het aantal waarde­ringspunten per op­slagplaats van vaste dierlij­ke mest en/of van meng­mest met het aantal die­ren waarvan de mest opgevan­gen wordt in de betrok­ken opslag­plaats;
S A = de som van het aantal dieren waar­van de mest wordt opgevan­gen in de betrokken opslagplaats.
3°- De inrichting:
Het aantal waarderingspunten dat aan de inrichting wordt toegekend is gelijk aan de som van het aantal waarderings­pun­ten overeenkomstig sub 1° en sub 2° respectievelijk toegekend aan alle varkensstallen beho­rende tot de inrichting gezamen­lijk en de ver­schillende mestopslag­plaatsen beho­ren­de tot de in­rich­ting geza­menlijk.
```

### flemish-vlarem-ii-1995 p-eb47a9872903c109dc003fe2 (context by lk-d359aa45-26ac-4f72-84e7-35261fb68f09)

```text
kwalitatief en kwantitatief onderzoek naar de representatieve soorten waaruit het aantal exemplaren per soort, de dichtheid en de dominerende soort moeten blijken;
h) onderzoeken op de aanwezigheid van pathologisch-anatomische letsels bij vissen : keuring met het oog van de monsters van de representatieve soorten die voor de chemische analyse zijn genomen.
```

### flemish-vlarem-ii-1995 p-eb3674e9a2e9dd39a810282d (cited by lk-d359aa45-26ac-4f72-84e7-35261fb68f09)

```text
§ 4. Met betrekking tot de lozingen van asbest geldt de meetmethode, vermeld in sub A van bijlage 4.4.5 bij titel II van het VLAREM.
BIJLAGE 4.2.5.4. (vanaf 2019-10-01)
CONTROLE EN BEOORDELING VAN DE MEETRESULTATEN OP LOZINGEN VAN AFVALWATER VAN AFVALWATERZUIVERINGSINSTALLATIES WAARIN STEDELIJK AFVALWATER WORDT BEHANDELD
```

### flemish-vlarem-ii-1995 p-148501d0545decc3cd3eb397 (context by lk-d359aa45-26ac-4f72-84e7-35261fb68f09)

```text
Art. 1. § 1. Het minimum aantal monsters bedoeld in artikel 4.2.5.4.1. dat per jaar dient genomen is in functie van de grootte van de zuiveringsinstallatie als volgt vastgesteld:
1° voor afvalwaterzuiveringsinstallaties met een behandelingscapaciteit voor een afbreekbare organische belasting met een biochemisch zuurstofverbruik gedurende vijf dagen van 120 kg tot 600 kg per dag:
a) 12 monsters gedurende het eerste jaar:
- na de invoegetreding van dit besluit voor op de datum van in werkingtreding van dit besluit in exploitatie zijnde installaties;
- na de ingebruikname voor installaties waarvan de exploitatie een aanvang neemt na de datum van in werkingtreding van dit besluit;
b) 4 monsters in de daaropvolgende jaren indien kan worden aangetoond dat het water in het eerste jaar aan de bepalingen van dit besluit voldoet;
c) indien één van de 4 in sub b) bedoelde monsters resulteert in een overschrijding van de in dit besluit opgelegde emissiegrenswaarden, moeten in het daaropvolgende jaar opnieuw 12 monsters worden genomen;
2° voor afvalwaterzuiveringsinstallaties met een behandelingscapaciteit voor een afbreekbare organische belasting met een biochemisch zuurstofgebruik gedurende vijf dagen van 600 kg tot 3.000 kg per dag: 12 monsters;
3° voor afvalwaterzuiveringsinstallaties met een behandelingscapaciteit voor een afbreekbare organische belasting met een biochemisch zuurstofverbruik gedurende vijf dagen van 3.000 kg of meer per dag: 24 monsters.
```

### flemish-vlarem-ii-1995 p-96efecd4fa881008caff17f9 (context by lk-fd2b359a-f113-4616-be83-035238484fcc)

```text
§ 2. Deze paragraaf is alleen van toepassing op plonsbaden en dit tot en met 31 januari 2022.
Er stroomt continu vers suppletiewater door het bad. De verversingsgraad is zo bepaald dat de turn-over één uur of korter is.
```

### flemish-vlarem-ii-1995 p-f0e00acda7a19ae6878c25b8 (cited by lk-fd2b359a-f113-4616-be83-035238484fcc)

```text
ART 5.32.8.3.3. (vanaf 2019-10-01)
Vanaf 1 oktober 2022 zijn plonsbaden niet meer toegelaten.
```

### flemish-vlarem-ii-1995 p-396cdff16f382ab73aca453c (context by lk-fd2b359a-f113-4616-be83-035238484fcc)

```text
ART 5.32.8.3.4. (vanaf 2019-10-01)
Voor dompelbaden wordt de toevoeging van vers water uitgevoerd conform artikel 5.32.8.2.1.8, § 1.
```

