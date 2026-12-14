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
  "seconds": 7.6,
  "detail": "run by the remote factory executor at 0a18e46e886925aaea29efdfad387af7dbdee122"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 2.3,
  "detail": "run by the remote factory executor at 0a18e46e886925aaea29efdfad387af7dbdee122"
 }
]
```

## lk-f4c7a61d-e31c-46a9-8db7-d31a6f2c0006

- inputSha256: `18680a78871f505fdcb86bdcea974b6257e60aa0f2b7994038be66895e836c6c`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-f4c7a61d-e31c-46a9-8db7-d31a6f2c0006",
 "kind": "prohibition",
 "title": "Small stationary chiller full F-gas restriction",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-156e4988-c82a-4661-955d-4c6d0841d0a4"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-f-gas-regulation-2024-573",
   "sourceSha256": "810385c00a3053c7440d6306b918d8bc84bdd02c887984782eedca2ccd534964",
   "passageId": "p-010a59e2abf22e1aefe376c8",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "gefluoreerde broeikasgassen voor chillers met een nominale capaciteit van maximaal 12 kW, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen;"
  },
  {
   "id": "e2",
   "sourceId": "eu-f-gas-regulation-2024-573",
   "sourceSha256": "810385c00a3053c7440d6306b918d8bc84bdd02c887984782eedca2ccd534964",
   "passageId": "p-010a59e2abf22e1aefe376c8",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "1 januari 2032"
  }
 ],
 "actor": {
  "text": "Person placing covered equipment on market",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Annex IV point 7(c) restricts chillers with rated capacity at most 12 kW containing or relying on F-gases.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [],
 "exceptions": [
  {
   "text": "Where necessary to meet safety requirements at site; assess other Article 11 derogations.",
   "evidenceIds": [
    "e1",
    "e2"
   ]
  }
 ],
 "timing": [
  {
   "text": "From 1 January 2032.",
   "evidenceIds": [
    "e1",
    "e2"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Verify Annex IV equipment category, Article 11 scope and exceptions, Article 13(19) commissioning restrictions separately, and subsequent amendments.",
  "Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."
 ]
}
```

### eu-f-gas-regulation-2024-573 p-e8c5f27562e6df05f06534a0 (context)

```text
1 januari 2022
c) die andere gefluoreerde broeikasgassen met een GWP van 150 of meer bevatten.
1 januari 2025
4) Alle autonoom opererende koelingapparatuur, met uitzondering van chillers, die gefluoreerde broeikasgassen bevat met een GWP van 150 of meer, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen.
1 januari 2025
5) Koelingapparatuur, met uitzondering van chillers en apparatuur zoals bedoeld in de punten 4 en 6, die het volgende bevatten of die voor hun werking het volgende nodig hebben:
a) HFK’s met een GWP van 2 500 of meer, met uitzondering van apparatuur die bedoeld is voor toepassingen die bestemd zijn om producten te koelen tot temperaturen onder – 50 °C;
1 januari 2020
b) gefluoreerde broeikasgassen met een GWP van 2 500 of meer, met uitzondering van apparatuur die bedoeld is voor toepassingen die bestemd zijn om producten te koelen tot temperaturen onder – 50 °C;
1 januari 2025
c) gefluoreerde broeikasgassen met een GWP van 150 of meer, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen.
1 januari 2030
6) Koelingsystemen met centraal opgestelde compressoren voor commercieel gebruik met een nominale capaciteit van 40 kW of meer, die in bijlage I opgenomen gefluoreerde broeikasgassen met een GWP van 150 of meer bevatten of nodig hebben voor hun werking, met uitzondering van een primair koelmiddelcircuit van cascadesystemen waarin gefluoreerde broeikasgassen met een GWP van minder dan 1 500 mogen worden gebruikt.
1 januari 2022
STATIONAIRE CHILLERS
7) Chillers die het volgende bevatten of nodig hebben voor hun werking:
a) HFK’s met een GWP van 2 500 of meer, met uitzondering van apparatuur die bedoeld is voor toepassingen die bestemd zijn om producten te koelen tot temperaturen onder – 50 °C;
1 januari 2020
b) gefluoreerde broeikasgassen met een GWP van 150 of meer, voor chillers met een nominale capaciteit van maximaal 12 kW, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen;
1 januari 2027
```

### eu-f-gas-regulation-2024-573 p-010a59e2abf22e1aefe376c8 (cited)

```text
c) gefluoreerde broeikasgassen voor chillers met een nominale capaciteit van maximaal 12 kW, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen;
1 januari 2032
►C3
d) gefluoreerde broeikasgassen met een GWP van 750 of meer, voor chillers met een nominale capaciteit van meer dan 12 kW, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen. ◄
1 januari 2027
STATIONAIRE KLIMAATREGELINGSAPPARATUUR EN STATIONAIRE WARMTEPOMPEN
8) Autonoom opererende klimaatregelingsapparatuur en warmtepompen, met uitzondering van chillers:
a) klimaatregelingsapparatuur met stekkeraansluiting voor gebouwen die door de eindgebruiker van de ene kamer naar de andere kan worden verplaatst en die HFK’s met een GWP van 150 of meer bevat;
1 januari 2020
b) klimaatregelingsapparatuur met stekkeraansluiting voor gebouwen, monoblokklimaatregelingsapparatuur, andere autonoom opererende klimaatregelingsapparatuur en autonoom opererende warmtepompen, met een nominale capaciteit van maximaal 12 kW die gefluoreerde broeikasgassen met een GWP van 150 of meer bevat(ten), behalve indien dat nodig is om aan veiligheidseisen te voldoen. Indien er op grond van veiligheidseisen op het bedrijfsterrein geen gefluoreerde broeikasgassen met een GWP van minder dan 150 kunnen worden gebruikt, bedraagt de GWP-grenswaarde 750;
1 januari 2027
c) klimaatregelingsapparatuur met stekkeraansluiting voor gebouwen, monoblokklimaatregelingsapparatuur, andere autonoom opererende klimaatregelingsapparatuur en autonoom opererende warmtepompen, met een nominale capaciteit van maximaal 12 kW die gefluoreerde broeikasgassen bevat(ten), behalve indien dat nodig is om aan veiligheidseisen te voldoen. Indien er op grond van veiligheidseisen op het bedrijfsterrein geen alternatieven voor gefluoreerde broeikasgassen kunnen worden gebruikt, bedraagt de GWP-grenswaarde 750;
1 januari 2032
d) monoblokklimaatregelings- en andere autonoom opererende klimaatregelingsapparatuur en warmtepompen, met een nominale capaciteit van meer dan 12 kW maar niet meer dan 50 kW die gefluoreerde broeikasgassen met een GWP van 150 of meer bevat(ten), behalve indien dat nodig is om aan veiligheidseisen te voldoen. Indien er op grond van veiligheidseisen op het bedrijfsterrein geen gefluoreerde broeikasgassen met een GWP van minder dan 150 kunnen worden gebruikt, bedraagt de GWP-grenswaarde 750;
1 januari 2027
e) andere autonoom opererende klimaatregelingsapparatuur en warmtepompen die gefluoreerde broeikasgassen met een GWP van 150 of meer bevat(ten), behalve indien dat nodig is om aan veiligheidseisen te voldoen. Indien er op grond van veiligheidseisen op het bedrijfsterrein geen gefluoreerde broeikasgassen met een GWP van minder dan 150 kunnen worden gebruikt, bedraagt de GWP-grenswaarde 750.
1 januari 2030
9) Split-klimaatregelingsapparatuur en warmtepompen (1):
a) Afzonderlijke splitsystemen die minder dan 3 kg van de in bijlage I opgenomen gefluoreerde broeikasgassen bevatten, die in bijlage I opgenomen gefluoreerde broeikasgassen met een GWP van 750 of meer bevatten of nodig hebben voor hun werking;
1 januari 2025
```

### eu-f-gas-regulation-2024-573 p-751c2ba6c5c0a785af812f11 (context)

```text
b) Lucht-water-splitsystemen met een nominaal vermogen tot en met 12 kW die gefluoreerde broeikasgassen met een GWP van 150 of meer bevatten of nodig hebben voor hun werking, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen;
1 januari 2027
c) Lucht-lucht-splitsystemen met een nominaal vermogen tot en met 12 kW die gefluoreerde broeikasgassen met een GWP van 150 of meer bevatten of nodig hebben voor hun werking, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen;
1 januari 2029
d) Splitsystemen met een nominaal vermogen tot en met 12 kW die gefluoreerde broeikasgassen bevatten of nodig hebben voor hun werking, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen;
1 januari 2035
e) Splitsystemen met een nominaal vermogen van meer dan 12 kW die gefluoreerde broeikasgassen met een GWP van 750 of meer bevatten of nodig hebben voor hun werking, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen;
1 januari 2029
f) Splitsystemen met een nominaal vermogen van meer dan 12 kW die gefluoreerde broeikasgassen met een GWP van 150 of meer bevatten of nodig hebben voor hun werking, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen.
1 januari 2033
ANDERE PRODUCTEN EN APPARATUUR
10) Niet-ingesloten systemen voor directe verdamping die HFK’s en PFK’s als koelmiddelen bevatten.
4 juli 2007
11) Brandbeveiligingsapparatuur
a) die PFK’s bevat;
4 juli 2007
b) die HFK-23 bevat;
1 januari 2016
c) die andere in bijlage I opgenomen gefluoreerde broeikasgassen bevat of nodig heeft, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen.
1 januari 2025
```

## lk-f71d2c8a-c7b1-48d3-9a2e-b7c1d9a30005

- inputSha256: `747ba17c3366c46e0debb6c31b375a675b631d508144fad72c575ab52c4fe818`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-f71d2c8a-c7b1-48d3-9a2e-b7c1d9a30005",
 "kind": "definition",
 "title": "F-gas tonnes CO2 equivalent",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-156e4988-c82a-4661-955d-4c6d0841d0a4"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-f-gas-regulation-2024-573",
   "sourceSha256": "810385c00a3053c7440d6306b918d8bc84bdd02c887984782eedca2ccd534964",
   "passageId": "p-746bc4119f4312cbc71dfbb0",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "“ton CO2-equivalent”: een hoeveelheid broeikasgassen uitgedrukt als het product van het gewicht van de broeikasgassen in metrische ton en het aardopwarmingsvermogen ervan;"
  }
 ],
 "actor": {
  "text": "Person calculating regulated gas quantity",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Calculate tonnes CO2-equivalent as gas mass in metric tonnes multiplied by GWP.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Check equipment classification, gas annex, role, exemptions, applicable implementing acts and subsequent amendments.",
  "Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."
 ]
}
```

### eu-f-gas-regulation-2024-573 p-4950824e32a38882a68b9c0c (context)

```text
Artikel 2
Toepassingsgebied
Deze verordening is van toepassing op:
a)
de in de bijlagen I, II en III vermelde gefluoreerde broeikasgassen, afzonderlijk of in een mengsel, en
b)
producten en apparatuur, en onderdelen daarvan, die gefluoreerde broeikasgassen bevatten of nodig hebben voor hun werking.
```

### eu-f-gas-regulation-2024-573 p-746bc4119f4312cbc71dfbb0 (cited)

```text
Artikel 3
Definities
Voor de toepassing van deze verordening wordt verstaan onder:
1)
“aardopwarmingsvermogen” (global warming potential) of “GWP”: het klimaatopwarmingsvermogen van een broeikasgas in verhouding tot dat van koolstofdioxide (“CO2”), berekend in termen van het aardopwarmingsvermogen in een periode van 100 jaar, tenzij anders aangegeven, van één kilogram van een broeikasgas in verhouding tot één kilogram CO2, als opgenomen in de bijlagen I, II, III en VI of, voor mengsels, berekend overeenkomstig bijlage VI;
2)
“mengsel”: een stof die uit twee of meer stoffen is samengesteld, waarvan er ten minste één stof van de lijst van bijlage I, II of III is;
3)
“ton CO2-equivalent”: een hoeveelheid broeikasgassen uitgedrukt als het product van het gewicht van de broeikasgassen in metrische ton en het aardopwarmingsvermogen ervan;
4)
“fluorkoolwaterstoffen” of “HFK’s”: de in deel 1 van bijlage I opgenomen stoffen of mengsels die een dergelijke stof bevatten;
5)
“exploitant”: de onderneming die de feitelijke macht over het technisch functioneren van de onder deze verordening vallende producten, apparatuur of inrichtingen uitoefent, of de eigenaar die door een lidstaat is aangewezen als zijnde verantwoordelijk voor de verplichtingen van de exploitant in specifieke gevallen;
6)
“in de handel brengen”: de vrijgave door de douane voor vrij verkeer in de Unie of het voor het eerst in de Unie, al dan niet tegen betaling, leveren of beschikbaar stellen aan een andere persoon, of het gebruik van geproduceerde stoffen of van vervaardigde producten of apparatuur, voor eigen gebruik;
7)
“invoer”: het binnenbrengen van stoffen, producten en apparatuur in het douanegebied van de Unie, voor zover het gebied onder het geratificeerde Protocol van Montreal van 1987 betreffende stoffen die de ozonlaag afbreken (het “protocol”) valt, met inbegrip van tijdelijke opslag en de douaneprocedures zoals bedoeld in de artikelen 201 en 210 van Verordening (EU) nr. 952/2013;
8)
“uitvoer”: het uitgaan van stoffen, producten en apparatuur uit het douanegebied van de Unie, voor zover het gebied onder het geratificeerde protocol valt;
9)
```

### eu-f-gas-regulation-2024-573 p-b417e7a7994f83a2f9fc73a9 (context)

```text
“hermetisch gesloten apparatuur”: apparatuur waarvan alle onderdelen die gefluoreerde broeikasgassen bevatten, zijn afgedicht tijdens het vervaardigingsproces op de bedrijfsterreinen van de fabrikant door lassen, solderen of een soortgelijke permanente verbinding, met inbegrip van afgeschermde kleppen of afgeschermde service-aansluitingen, die reparatie of verwijdering op adequate wijze mogelijk maken, en waarvan de verbindingspunten in het gesloten systeem een geteste lekkage van minder dan 3 g per jaar hebben onder een druk van minstens een vierde van de maximaal toegestane druk;
10)
“houder”: een recipiënt die in de eerste plaats is ontworpen voor het vervoer of de opslag van gefluoreerde broeikasgassen;
11)
“terugwinning”: het verzamelen en opslaan van gefluoreerde broeikasgassen uit houders, producten en apparatuur tijdens het onderhoud of de service of voorafgaand aan de verwijdering van de houders, producten of apparatuur;
12)
“recycling”: het hergebruik van een teruggewonnen gefluoreerd broeikasgas na een eenvoudig reinigingsproces, waaronder filteren en drogen;
13)
“regeneratie”: de opwerking van een teruggewonnen gefluoreerd broeikasgas zodat dat gas, gelet op het beoogde gebruik, aan een vergelijkbare prestatienorm voldoet als een nieuw geproduceerde stof, in regeneratie-installaties met een vergunning die over de passende apparatuur en procedures beschikken om de regeneratie van dergelijke stoffen mogelijk te maken en die het vereiste kwaliteitsniveau kunnen beoordelen en attesteren;
14)
“vernietiging”: het proces waarbij een gefluoreerd broeikasgas permanent en zo volledig mogelijk wordt omgezet of ontleed in één of meer stabiele stoffen die geen gefluoreerde broeikasgassen zijn;
15)
“buitengebruikstelling”: het permanent buiten werking of gebruik stellen van een product dat of apparatuur die gefluoreerde broeikasgassen bevat, met inbegrip van het definitieve stilleggen van een installatie;
16)
“reparatie”: het herstel van beschadigde of lekkende producten of apparatuur die gefluoreerde broeikasgassen bevatten of nodig hebben voor hun werking, en waarvan een onderdeel zulke gassen bevat dan wel daartoe ontworpen is;
17)
“installatie”: het proces van samenvoegen van twee of meer delen van apparatuur of circuits die gefluoreerde broeikasgassen bevatten of daartoe ontworpen zijn, teneinde een systeem te monteren op de plaats waar het zal worden geëxploiteerd, waarbij gastransporterende geleiders van een systeem worden samengevoegd om een circuit te voltooien, ongeacht of het systeem na montage moet worden gevuld of niet;
18)
“onderhoud of service”: alle activiteiten, met uitsluiting van terugwinning overeenkomstig artikel 8 en controles op lekken overeenkomstig artikel 4 en artikel 10, lid 1, punt b), eerste alinea, waarbij de circuits of andere subdelen die gefluoreerde broeikasgassen bevatten of daartoe ontworpen zijn, worden geopend, gefluoreerde broeikasgassen aan het systeem worden toegevoegd, één of meer onderdelen van het circuit of de apparatuur worden verwijderd, twee of meer onderdelen van het circuit of de apparatuur opnieuw gemonteerd worden, alsook lekkages worden gerepareerd, of waarbij gefluoreerd broeikasgas wordt toegevoegd;
19)
```

## lk-f8b2e61c-e31c-46a9-8db7-d31a6f2c000b

- inputSha256: `18d8dec33cb358202adb0f0fa9c1c9b572e26771b1bfc013c4aefa9ac9f67836`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-f8b2e61c-e31c-46a9-8db7-d31a6f2c000b",
 "kind": "prohibition",
 "title": "Other self-contained HVAC and heat pump GWP 150 restriction",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-156e4988-c82a-4661-955d-4c6d0841d0a4"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-f-gas-regulation-2024-573",
   "sourceSha256": "810385c00a3053c7440d6306b918d8bc84bdd02c887984782eedca2ccd534964",
   "passageId": "p-010a59e2abf22e1aefe376c8",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "andere autonoom opererende klimaatregelingsapparatuur en warmtepompen die gefluoreerde broeikasgassen met een GWP van 150 of meer bevat(ten), behalve indien dat nodig is om aan veiligheidseisen te voldoen."
  },
  {
   "id": "e2",
   "sourceId": "eu-f-gas-regulation-2024-573",
   "sourceSha256": "810385c00a3053c7440d6306b918d8bc84bdd02c887984782eedca2ccd534964",
   "passageId": "p-010a59e2abf22e1aefe376c8",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Indien er op grond van veiligheidseisen op het bedrijfsterrein geen gefluoreerde broeikasgassen met een GWP van minder dan 150 kunnen worden gebruikt, bedraagt de GWP-grenswaarde 750."
  },
  {
   "id": "e3",
   "sourceId": "eu-f-gas-regulation-2024-573",
   "sourceSha256": "810385c00a3053c7440d6306b918d8bc84bdd02c887984782eedca2ccd534964",
   "passageId": "p-010a59e2abf22e1aefe376c8",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "1 januari 2030"
  },
  {
   "id": "e4",
   "sourceId": "eu-f-gas-regulation-2024-573",
   "sourceSha256": "810385c00a3053c7440d6306b918d8bc84bdd02c887984782eedca2ccd534964",
   "passageId": "p-72af2cdf20072e9576b288ef",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Het in de handel brengen van de in bijlage IV vermelde producten, met inbegrip van onderdelen daarvan, en apparatuur, met een vrijstelling voor militaire apparatuur, is met ingang van de in die bijlage vastgestelde datum verboden"
  },
  {
   "id": "e5",
   "sourceId": "eu-f-gas-regulation-2024-573",
   "sourceSha256": "810385c00a3053c7440d6306b918d8bc84bdd02c887984782eedca2ccd534964",
   "passageId": "p-72af2cdf20072e9576b288ef",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "In afwijking van de eerste alinea is het in de handel brengen van onderdelen van producten en apparatuur die nodig zijn voor de reparatie en de service van de in bijlage IV vermelde bestaande apparatuur toegestaan, mits de reparatie of de service niet leidt tot:"
  },
  {
   "id": "e6",
   "sourceId": "eu-f-gas-regulation-2024-573",
   "sourceSha256": "810385c00a3053c7440d6306b918d8bc84bdd02c887984782eedca2ccd534964",
   "passageId": "p-72af2cdf20072e9576b288ef",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Het in de eerste alinea van lid 1 bedoelde verbod geldt niet voor apparatuur waarvoor op grond van uit hoofde van Richtlijn 2009/125/EG vastgestelde eisen inzake ecologisch ontwerp is vastgesteld dat de CO2-equivalente emissies tijdens de levenscyclus ervan lager zijn dan die van equivalente apparatuur die aan die desbetreffende eisen inzake ecologisch ontwerp voldoet."
  }
 ],
 "actor": {
  "text": "Person placing covered equipment on market",
  "evidenceIds": [
   "e1",
   "e4"
  ]
 },
 "action": {
  "text": "Article 11(1) prohibits, from the date in Annex IV, placing on the market the products and equipment listed there; Annex IV point 8(e) lists other self-contained air-conditioning equipment and heat pumps containing F-gases with GWP of 150 or more.",
  "evidenceIds": [
   "e1",
   "e4"
  ]
 },
 "conditions": [],
 "exceptions": [
  {
   "text": "Safety exception: where safety requirements on site preclude F-gases with GWP below 150, the GWP limit is 750.",
   "evidenceIds": [
    "e1",
    "e2"
   ]
  },
  {
   "text": "Military equipment is exempt from the Article 11(1) prohibition.",
   "evidenceIds": [
    "e4"
   ]
  },
  {
   "text": "Parts needed to repair and service existing Annex IV equipment may still be placed on the market, provided the repair or service does not increase capacity, the quantity of F-gas or the GWP of the gas used (conditions continue in Article 11(1) points a to c).",
   "evidenceIds": [
    "e5"
   ]
  },
  {
   "text": "The prohibition does not apply to equipment whose life-cycle CO2-equivalent emissions are established, under ecodesign requirements adopted under Directive 2009/125/EC, to be lower than those of equivalent equipment meeting those requirements.",
   "evidenceIds": [
    "e6"
   ]
  }
 ],
 "timing": [
  {
   "text": "From 1 January 2030.",
   "evidenceIds": [
    "e3",
    "e4"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Verify Annex IV equipment category, Article 11 scope and exceptions, Article 13(19) commissioning restrictions separately, and subsequent amendments.",
  "Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."
 ]
}
```

### eu-f-gas-regulation-2024-573 p-e8c5f27562e6df05f06534a0 (context)

```text
1 januari 2022
c) die andere gefluoreerde broeikasgassen met een GWP van 150 of meer bevatten.
1 januari 2025
4) Alle autonoom opererende koelingapparatuur, met uitzondering van chillers, die gefluoreerde broeikasgassen bevat met een GWP van 150 of meer, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen.
1 januari 2025
5) Koelingapparatuur, met uitzondering van chillers en apparatuur zoals bedoeld in de punten 4 en 6, die het volgende bevatten of die voor hun werking het volgende nodig hebben:
a) HFK’s met een GWP van 2 500 of meer, met uitzondering van apparatuur die bedoeld is voor toepassingen die bestemd zijn om producten te koelen tot temperaturen onder – 50 °C;
1 januari 2020
b) gefluoreerde broeikasgassen met een GWP van 2 500 of meer, met uitzondering van apparatuur die bedoeld is voor toepassingen die bestemd zijn om producten te koelen tot temperaturen onder – 50 °C;
1 januari 2025
c) gefluoreerde broeikasgassen met een GWP van 150 of meer, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen.
1 januari 2030
6) Koelingsystemen met centraal opgestelde compressoren voor commercieel gebruik met een nominale capaciteit van 40 kW of meer, die in bijlage I opgenomen gefluoreerde broeikasgassen met een GWP van 150 of meer bevatten of nodig hebben voor hun werking, met uitzondering van een primair koelmiddelcircuit van cascadesystemen waarin gefluoreerde broeikasgassen met een GWP van minder dan 1 500 mogen worden gebruikt.
1 januari 2022
STATIONAIRE CHILLERS
7) Chillers die het volgende bevatten of nodig hebben voor hun werking:
a) HFK’s met een GWP van 2 500 of meer, met uitzondering van apparatuur die bedoeld is voor toepassingen die bestemd zijn om producten te koelen tot temperaturen onder – 50 °C;
1 januari 2020
b) gefluoreerde broeikasgassen met een GWP van 150 of meer, voor chillers met een nominale capaciteit van maximaal 12 kW, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen;
1 januari 2027
```

### eu-f-gas-regulation-2024-573 p-010a59e2abf22e1aefe376c8 (cited)

```text
c) gefluoreerde broeikasgassen voor chillers met een nominale capaciteit van maximaal 12 kW, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen;
1 januari 2032
►C3
d) gefluoreerde broeikasgassen met een GWP van 750 of meer, voor chillers met een nominale capaciteit van meer dan 12 kW, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen. ◄
1 januari 2027
STATIONAIRE KLIMAATREGELINGSAPPARATUUR EN STATIONAIRE WARMTEPOMPEN
8) Autonoom opererende klimaatregelingsapparatuur en warmtepompen, met uitzondering van chillers:
a) klimaatregelingsapparatuur met stekkeraansluiting voor gebouwen die door de eindgebruiker van de ene kamer naar de andere kan worden verplaatst en die HFK’s met een GWP van 150 of meer bevat;
1 januari 2020
b) klimaatregelingsapparatuur met stekkeraansluiting voor gebouwen, monoblokklimaatregelingsapparatuur, andere autonoom opererende klimaatregelingsapparatuur en autonoom opererende warmtepompen, met een nominale capaciteit van maximaal 12 kW die gefluoreerde broeikasgassen met een GWP van 150 of meer bevat(ten), behalve indien dat nodig is om aan veiligheidseisen te voldoen. Indien er op grond van veiligheidseisen op het bedrijfsterrein geen gefluoreerde broeikasgassen met een GWP van minder dan 150 kunnen worden gebruikt, bedraagt de GWP-grenswaarde 750;
1 januari 2027
c) klimaatregelingsapparatuur met stekkeraansluiting voor gebouwen, monoblokklimaatregelingsapparatuur, andere autonoom opererende klimaatregelingsapparatuur en autonoom opererende warmtepompen, met een nominale capaciteit van maximaal 12 kW die gefluoreerde broeikasgassen bevat(ten), behalve indien dat nodig is om aan veiligheidseisen te voldoen. Indien er op grond van veiligheidseisen op het bedrijfsterrein geen alternatieven voor gefluoreerde broeikasgassen kunnen worden gebruikt, bedraagt de GWP-grenswaarde 750;
1 januari 2032
d) monoblokklimaatregelings- en andere autonoom opererende klimaatregelingsapparatuur en warmtepompen, met een nominale capaciteit van meer dan 12 kW maar niet meer dan 50 kW die gefluoreerde broeikasgassen met een GWP van 150 of meer bevat(ten), behalve indien dat nodig is om aan veiligheidseisen te voldoen. Indien er op grond van veiligheidseisen op het bedrijfsterrein geen gefluoreerde broeikasgassen met een GWP van minder dan 150 kunnen worden gebruikt, bedraagt de GWP-grenswaarde 750;
1 januari 2027
e) andere autonoom opererende klimaatregelingsapparatuur en warmtepompen die gefluoreerde broeikasgassen met een GWP van 150 of meer bevat(ten), behalve indien dat nodig is om aan veiligheidseisen te voldoen. Indien er op grond van veiligheidseisen op het bedrijfsterrein geen gefluoreerde broeikasgassen met een GWP van minder dan 150 kunnen worden gebruikt, bedraagt de GWP-grenswaarde 750.
1 januari 2030
9) Split-klimaatregelingsapparatuur en warmtepompen (1):
a) Afzonderlijke splitsystemen die minder dan 3 kg van de in bijlage I opgenomen gefluoreerde broeikasgassen bevatten, die in bijlage I opgenomen gefluoreerde broeikasgassen met een GWP van 750 of meer bevatten of nodig hebben voor hun werking;
1 januari 2025
```

### eu-f-gas-regulation-2024-573 p-751c2ba6c5c0a785af812f11 (context)

```text
b) Lucht-water-splitsystemen met een nominaal vermogen tot en met 12 kW die gefluoreerde broeikasgassen met een GWP van 150 of meer bevatten of nodig hebben voor hun werking, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen;
1 januari 2027
c) Lucht-lucht-splitsystemen met een nominaal vermogen tot en met 12 kW die gefluoreerde broeikasgassen met een GWP van 150 of meer bevatten of nodig hebben voor hun werking, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen;
1 januari 2029
d) Splitsystemen met een nominaal vermogen tot en met 12 kW die gefluoreerde broeikasgassen bevatten of nodig hebben voor hun werking, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen;
1 januari 2035
e) Splitsystemen met een nominaal vermogen van meer dan 12 kW die gefluoreerde broeikasgassen met een GWP van 750 of meer bevatten of nodig hebben voor hun werking, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen;
1 januari 2029
f) Splitsystemen met een nominaal vermogen van meer dan 12 kW die gefluoreerde broeikasgassen met een GWP van 150 of meer bevatten of nodig hebben voor hun werking, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen.
1 januari 2033
ANDERE PRODUCTEN EN APPARATUUR
10) Niet-ingesloten systemen voor directe verdamping die HFK’s en PFK’s als koelmiddelen bevatten.
4 juli 2007
11) Brandbeveiligingsapparatuur
a) die PFK’s bevat;
4 juli 2007
b) die HFK-23 bevat;
1 januari 2016
c) die andere in bijlage I opgenomen gefluoreerde broeikasgassen bevat of nodig heeft, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen.
1 januari 2025
```

### eu-f-gas-regulation-2024-573 p-914440b6dda2ae9adfd58536 (context)

```text
Dit artikel belet de lidstaten niet om meer certificerings- en opleidingsprogramma’s in te stellen met betrekking tot andere dan de in lid 1 bedoelde apparatuur en activiteiten.
HOOFDSTUK III
Beperkingen en regulering van het gebruik
```

### eu-f-gas-regulation-2024-573 p-72af2cdf20072e9576b288ef (cited)

```text
Artikel 11
Beperkingen op het in de handel brengen en de verkoop
1.
Het in de handel brengen van de in bijlage IV vermelde producten, met inbegrip van onderdelen daarvan, en apparatuur, met een vrijstelling voor militaire apparatuur, is met ingang van de in die bijlage vastgestelde datum verboden, waarbij voor zover van toepassing wordt gedifferentieerd naargelang van het type of het aardopwarmingsvermogen van het gas.
In afwijking van de eerste alinea is het in de handel brengen van onderdelen van producten en apparatuur die nodig zijn voor de reparatie en de service van de in bijlage IV vermelde bestaande apparatuur toegestaan, mits de reparatie of de service niet leidt tot:
a)
een verhoging van de capaciteit van het product of de apparatuur;
b)
een toename van de hoeveelheid gefluoreerde broeikasgassen in het product of de apparatuur, of
c)
een verandering in het gebruikte type gefluoreerde broeikasgassen die zou leiden tot een toename van het aardopwarmingsvermogen van het gebruikte gefluoreerde broeikasgas.
Producten en apparatuur, met inbegrip van onderdelen daarvan, die na de in de eerste alinea genoemde datum op onrechtmatige wijze in de handel zijn gebracht, mogen nadien niet meer worden gebruikt, geleverd of aan andere personen beschikbaar worden gesteld binnen de Unie, al dan niet tegen betaling, noch worden uitgevoerd. Wederuitvoer van dergelijke producten en apparatuur is toegestaan wanneer de niet-naleving van deze verordening is vastgesteld vóór het in het vrije verkeer brengen van goederen met het oog op invoer, overeenkomstig de in artikel 23, lid 12, bedoelde maatregelen. Dergelijke producten en apparatuur mogen alleen worden opgeslagen of vervoerd voor latere verwijdering en voor de terugwinning van het gas voorafgaand aan de verwijdering op grond van artikel 8 of voor de wederuitvoer ervan.
De wederuitvoer van producten en apparatuur waarvoor de niet-naleving van deze verordening is vastgesteld voordat zij in het vrije verkeer worden gebracht, is toegestaan. In dergelijke gevallen is artikel 22, lid 3, niet van toepassing.
▼C2
Één jaar na de in bijlage IV genoemde individuele datums wordt de latere levering of het al dan niet tegen betaling beschikbaar stellen aan een andere persoon in de Unie van producten of apparatuur die vóór de in de eerste alinea bedoelde datum legaal in de handel zijn gebracht, alleen toegestaan indien wordt aangetoond dat het product of de apparatuur vóór die datum legaal in de handel is gebracht.
▼B
2.
Het in de eerste alinea van lid 1 bedoelde verbod geldt niet voor apparatuur waarvoor op grond van uit hoofde van Richtlijn 2009/125/EG vastgestelde eisen inzake ecologisch ontwerp is vastgesteld dat de CO2-equivalente emissies tijdens de levenscyclus ervan lager zijn dan die van equivalente apparatuur die aan die desbetreffende eisen inzake ecologisch ontwerp voldoet.
3.
Naast de in punt 1 van bijlage IV opgenomen verboden op het in de handel brengen, is het verboden om niet-navulbare houders voor de in bijlage I en in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen leeg of volledig dan wel gedeeltelijk gevuld al dan niet tegen betaling in te voeren, verder te leveren of aan andere personen beschikbaar te stellen binnen de Unie, te gebruiken of uit te voeren. Dergelijke houders mogen alleen worden opgeslagen of vervoerd om vervolgens te worden verwijderd. Dit lid geldt niet voor houders van gefluoreerde broeikasgassen voor analytische of laboratoriumtoepassingen.
```

### eu-f-gas-regulation-2024-573 p-d86417ec4d5d718aa243d0c4 (context)

```text
De eerste alinea geldt voor niet-navulbare houders, namelijk:
a)
houders die niet kunnen worden bijgevuld zonder daartoe te worden aangepast (niet-navulbaar), en
b)
houders die bijgevuld zouden kunnen worden, maar die worden ingevoerd of in de handel worden gebracht zonder dat erin is voorzien dat die voor navulling worden teruggezonden.
4.
Ondernemingen die navulbare houders voor gefluoreerde broeikasgassen in de handel brengen, leggen een conformiteitsverklaring over, met inbegrip van bewijs waaruit blijkt dat er bindende regelingen zijn ingevoerd voor het terugzenden van die houders met het oog op navulling, waarbij met name de relevante actoren worden geïdentificeerd, met vermelding van hun verplichtingen en de desbetreffende logistieke regelingen. Die regelingen worden bindend gemaakt voor de distributeurs van de navulbare houders voor gefluoreerde broeikasgassen aan eindgebruikers.
De in de eerste alinea bedoelde ondernemingen bewaren de conformiteitsverklaring gedurende een periode van ten minste vijf jaar vanaf het in de handel brengen van de navulbare houders voor gefluoreerde broeikasgassen en stellen die verklaring op verzoek ter beschikking van de bevoegde autoriteit van de betrokken lidstaat of van de Commissie. De leveranciers van navulbare houders voor gefluoreerde broeikasgassen aan eindgebruikers bewaren gedurende een periode van ten minste vijf jaar vanaf levering aan de eindgebruiker bewijs van naleving van de in de eerste alinea bedoelde bindende regelingen, en stellen dat bewijs op verzoek ter beschikking van de bevoegde autoriteit van de betrokken lidstaat of van de Commissie.
De Commissie kan door middel van uitvoeringshandelingen de vereisten vaststellen voor het opnemen van de elementen die essentieel zijn voor de in de eerste alinea van dit lid bedoelde bindende regelingen in de conformiteitsverklaring. Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
5.
Op grond van een onderbouwd verzoek van een bevoegde autoriteit van een lidstaat en rekening houdend met de doelstellingen van deze verordening kan de Commissie, bij wijze van uitzondering, door middel van uitvoeringshandelingen, een vrijstelling van maximaal vier jaar toestaan teneinde het in de handel brengen mogelijk te maken van de in de lijst van bijlage IV vermelde producten en apparatuur, of, in afwijking van artikel 13, lid 9, teneinde het in bedrijf stellen mogelijk te maken van nieuwe of uitgebreide elektrische schakelinrichtingen, met inbegrip van onderdelen daarvan, die gefluoreerde broeikasgassen bevatten of nodig hebben voor hun werking, indien is aangetoond dat:
a)
voor een specifiek product of een specifieke apparatuur, of voor een specifieke categorie producten of apparatuur, alternatieven niet beschikbaar zijn of om technische of veiligheidsredenen niet kunnen worden gebruikt, of
b)
indien het gebruik van technisch uitvoerbare en veilige alternatieven buitensporige kosten met zich mee zou brengen.
Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
6.
Alleen natuurlijke personen die houder zijn van een uit hoofde van artikel 10, lid 1, eerste alinea, punt a), vereist certificaat, of ondernemingen die natuurlijke personen in dienst hebben die houder zijn van een uit hoofde van artikel 10, lid 1, eerste alinea, punt a), vereist certificaat of een uit hoofde van artikel 10, lid 1, tweede alinea, vereist opleidingsattest, mogen de in bijlage I of in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen aankopen voor het verrichten van de installatie, het onderhoud, de service, of de reparatie van apparatuur die dergelijke gassen bevat of nodig heeft voor haar werking, zoals bedoeld in artikel 5, lid 2, punten a) tot en met f), en in artikel 5, lid 3, punten a) en b), en zoals bestreken door artikel 10, lid 1, tweede alinea. Die gassen worden door verkopers uitsluitend verkocht of voor verkoop aangeboden, direct of indirect, aan de in dit lid bedoelde ondernemingen.
Dit lid belet niet dat niet-gecertificeerde ondernemingen die de in de eerste alinea bedoelde activiteiten niet verrichten, de in bijlage I en in deel 1 van bijlage II genoemde gefluoreerde broeikasgassen inzamelen, vervoeren of afleveren.
7.
```

## lk-fa91d5c3-a72c-4bd9-8e61-dc39a7b20005

- inputSha256: `9bc621938ec9d5a50d53429eb3e0601c1d793f4606b81b3323e647d1ac5c4a33`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-fa91d5c3-a72c-4bd9-8e61-dc39a7b20005",
 "kind": "obligation",
 "title": "F-gas import export customs licence",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-156e4988-c82a-4661-955d-4c6d0841d0a4"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-f-gas-regulation-2024-573",
   "sourceSha256": "810385c00a3053c7440d6306b918d8bc84bdd02c887984782eedca2ccd534964",
   "passageId": "p-d69e94f822684243af53b00b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Voor de in- en uitvoer van gefluoreerde broeikasgassen en van producten en apparatuur die gefluoreerde broeikasgassen bevatten, is op grond van artikel 20, leden 4 en 5, de overlegging van een door de Commissie afgegeven geldige vergunning aan de douaneautoriteiten vereist, behalve in het geval van tijdelijke opslag."
  },
  {
   "id": "e2",
   "sourceId": "eu-f-gas-regulation-2024-573",
   "sourceSha256": "810385c00a3053c7440d6306b918d8bc84bdd02c887984782eedca2ccd534964",
   "passageId": "p-d69e94f822684243af53b00b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Dit lid is niet van toepassing op producten en apparatuur die persoonlijke bezittingen zijn."
  }
 ],
 "actor": {
  "text": "Importer or exporter",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Present a valid Commission-issued licence to customs for import or export of F-gases or products and equipment containing them.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [],
 "exceptions": [
  {
   "text": "Temporary storage and personal effects.",
   "evidenceIds": [
    "e1",
    "e2"
   ]
  }
 ],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Check product classification, gas annex, role, exemptions, applicable implementing acts and Belgian implementation.",
  "Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."
 ]
}
```

### eu-f-gas-regulation-2024-573 p-2071a4eeb35607c0ab541495 (context)

```text
Artikel 21
Overdracht van quota en toestemming om quota te gebruiken voor het in de handel brengen van fluorkoolwaterstoffen in ingevoerde apparatuur
1.
Iedere producent of importeur voor wie op grond van artikel 17, lid 1, een referentiewaarde is vastgesteld, mag in het F-gasportaal zijn op basis van artikel 17, lid 4, toegewezen quota geheel of gedeeltelijk overdragen aan een andere producent of importeur in de Unie of aan een andere producent of importeur die in de Unie wordt vertegenwoordigd door een enige vertegenwoordiger zoals bedoeld in artikel 18, lid 1.
Uit hoofde van de eerste alinea overgedragen quota mogen geen tweede keer worden overgedragen.
2.
Iedere producent of importeur voor wie op grond van artikel 17, lid 1, een referentiewaarde is vastgesteld, mag in het F-gasportaal aan een onderneming in de Unie of aan een onderneming die in de Unie wordt vertegenwoordigd door een enige vertegenwoordiger zoals bedoeld in artikel 19, lid 5, toestemming geven om zijn quotum geheel of gedeeltelijk te gebruiken voor de invoer van de in artikel 19 bedoelde voorgevulde apparatuur.
De respectieve hoeveelheden fluorkoolwaterstoffen worden geacht door de toestemming verlenende producent of importeur op het tijdstip van toestemming in de handel te zijn gebracht.
3.
Elke onderneming die toestemmingen ontvangt, kan die toestemming voor het gebruik van overeenkomstig lid 2 in het F-gasportaal ontvangen quota delegeren aan een onderneming met het oog op de invoer van voorgevulde apparatuur zoals bedoeld in artikel 19. Een gedelegeerde toestemming kan niet voor een tweede maal worden gedelegeerd.
4.
Overdrachten van quota, toestemmingen voor het gebruik van quota en delegaties van toestemmingen die via het F-gasportaal worden uitgevoerd, zijn slechts geldig indien de ontvangende onderneming die via het F-gasportaal aanvaardt.
HOOFDSTUK V
Handel
```

### eu-f-gas-regulation-2024-573 p-d69e94f822684243af53b00b (cited)

```text
Artikel 22
In- en uitvoer
1.
►C2 Voor de in- en uitvoer van gefluoreerde broeikasgassen en van producten en apparatuur die gefluoreerde broeikasgassen bevatten, is op grond van artikel 20, leden 4 en 5, de overlegging van een door de Commissie afgegeven geldige vergunning aan de douaneautoriteiten vereist, behalve in het geval van tijdelijke opslag. ◄
Dit lid is niet van toepassing op producten en apparatuur die persoonlijke bezittingen zijn.
2.
In de Unie ingevoerde gefluoreerde broeikasgassen worden beschouwd als nieuw geproduceerde gassen.
3.
Vanaf 12 maart 2025 is de uitvoer verboden van de in bijlage IV bedoelde schuimen, technische aerosolen, stationaire koeling- en klimaatregelingsapparatuur en stationaire warmtepompen die gefluoreerde broeikasgassen met een GWP van 1 000 of meer bevatten of nodig hebben voor hun werking.
Het in de eerste alinea vermelde verbod geldt niet voor militaire apparatuur of producten en apparatuur die overeenkomstig bijlage IV in de Unie in de handel kunnen worden gebracht.
4.
In afwijking van lid 3 kan de Commissie bij wijze van uitzondering op grond van een onderbouwd verzoek van de bevoegde autoriteit van de betrokken lidstaat en rekening houdend met de doelstellingen van deze verordening, door middel van uitvoeringshandelingen de uitvoer van de in lid 3 bedoelde producten en apparatuur toestaan, indien wordt aangetoond dat het uitvoerverbod, gezien de economische waarde en de verwachte resterende levensduur van de goederen in kwestie, zou neerkomen op een buitensporige last voor de exporteur. Dergelijke uitvoer is alleen toegestaan mits de uitvoer overeenkomstig het nationale recht van het land van bestemming gebeurt.
Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
5.
Ondernemingen met een vestiging binnen de Unie nemen alle nodige maatregelen om ervoor te zorgen dat de uitvoer van koeling- en klimaatregelingsapparatuur en warmtepompen niet in strijd is met de invoerbeperkingen die de invoerende staat uit hoofde van het protocol heeft meegedeeld.
```

### eu-f-gas-regulation-2024-573 p-0296d85f93483ea16f598fb3 (context)

```text
Artikel 23
Handelscontroles
1.
Douaneautoriteiten en markttoezichtautoriteiten handhaven de verbodsbepalingen en andere in deze verordening uiteengezette in- en uitvoerbeperkingen.
2.
Met het oog op het in het vrije verkeer brengen is de importeur die in de douaneaangifte is vermeld, de onderneming die houder is van het quotum of de toestemming om het quotum te gebruiken als vereist uit hoofde van deze verordening, en die op grond van artikel 20 in het F-gasportaal is geregistreerd.
Ten behoeve van andere invoer dan het in het vrije verkeer brengen wordt de onderneming die op grond van artikel 20 in het F-gasportaal is geregistreerd, aangemerkt als de in de douaneaangifte vermelde aangever die houder is van de vergunning voor een andere bijzondere regeling dan een doorvoerregeling, tenzij er een overdracht van rechten en verplichtingen op grond van artikel 218 van Verordening (EU) nr. 952/2013 plaatsvindt om een andere persoon als aangever toe te staan. ►C3 In het geval van een doorvoerregeling is de onderneming die op grond van artikel 20 in het F-gasportaal is geregistreerd, de houder van de regeling. ◄
Ten behoeve van de uitvoer wordt de onderneming die op grond van artikel 20 in het F-gasportaal is geregistreerd, aangemerkt als de exporteur zoals vermeld in de douaneaangifte.
3.
Bij invoer van gefluoreerde broeikasgassen en van producten en apparatuur die dergelijke gassen bevatten of nodig hebben voor hun werking, verstrekt de in de douaneaangifte of in de aangifte voor tijdelijke opslag vermelde importeur of, indien die niet beschikbaar is, de in de douaneaangifte vermelde aangever, en in geval van uitvoer de in de douaneaangifte vermelde exporteur, aan de douaneautoriteiten de volgende informatie in de douaneaangifte, indien relevant:
a)
het identificatienummer in het F-gasportaal;
b)
het registratie- en identificatienummer van de marktdeelnemer (exploitant) (EORI-nummer);
c)
de nettomassa van gassen in bulk en van gassen die in producten en apparatuur, en in onderdelen daarvan, voorkomen;
d)
de goederencode waaronder de goederen zijn ingedeeld;
e)
de tonnen CO2-equivalent van gassen in bulk en van gassen die in producten of apparatuur, en in onderdelen daarvan, voorkomen.
```

## lk-fd347b10-a8d1-42b7-9c3e-ace8f13b0008

- inputSha256: `9ca23c6dba0571613d4fb25cf5fd5eff1645bb6a5837561ae8238a8a91464fcb`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-fd347b10-a8d1-42b7-9c3e-ace8f13b0008",
 "kind": "exception",
 "title": "Relocation of existing EU electrical switchgear",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-156e4988-c82a-4661-955d-4c6d0841d0a4"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-f-gas-regulation-2024-573",
   "sourceSha256": "810385c00a3053c7440d6306b918d8bc84bdd02c887984782eedca2ccd534964",
   "passageId": "p-0544b893f398c4d415cb59fa",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Voor de toepassing van dit artikel wordt het buiten bedrijf stellen van elektrische schakelinrichtingen die in de Unie in bedrijf zijn en vervolgens op een andere plaats in de Unie in bedrijf stellen van die schakelinrichtingen niet beschouwd als inbedrijfstelling."
  }
 ],
 "actor": {
  "text": "Operator of electrical switchgear already in service in EU",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Decommissioning and recommissioning in another EU location is not considered putting into service for Article 13.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Check equipment classification, gas annex, role, exemptions, applicable implementing acts and Belgian implementation.",
  "Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."
 ]
}
```

### eu-f-gas-regulation-2024-573 p-aa659c85502089811022d3b2 (context)

```text
b)
in bijlage I vermelde gerecyclede gefluoreerde broeikasgassen met een aardopwarmingsvermogen van 2 500 of meer die worden gebruikt voor het onderhoud of de service van bestaande klimaatregelingsapparatuur en warmtepompen, mits die gassen uit dergelijke apparatuur zijn teruggewonnen; dergelijke gerecyclede gassen mogen alleen worden gebruikt door de onderneming die de terugwinning ervan heeft uitgevoerd in het kader van het onderhoud of de service, of de onderneming waarvoor de terugwinning is uitgevoerd in het kader van het onderhoud of de service.
5.
Het gebruik van in bijlage I vermelde gefluoreerde broeikasgassen met een aardopwarmingsvermogen van 750 of meer voor het onderhoud of de service van stationaire koelingapparatuur, met uitzondering van chillers, is met ingang van 1 januari 2032 verboden.
Het in de eerste alinea bedoelde verbod geldt niet voor militaire apparatuur of apparatuur die bedoeld is voor toepassingen die ontworpen zijn om producten te koelen tot temperaturen onder - 50 °C, of voor apparatuur die bedoeld is voor toepassingen die ontworpen zijn om kerncentrales te koelen.
Het in de eerste alinea bedoelde verbod is niet van toepassing op de volgende categorieën gefluoreerde broeikasgassen:
a)
in bijlage I vermelde geregenereerde gefluoreerde broeikasgassen met een aardopwarmingsvermogen van 750 of meer die worden gebruikt voor het onderhoud of de service van bestaande stationaire koelingapparatuur, met uitzondering van chillers, mits houders die die gassen bevatten overeenkomstig artikel 12, lid 7, zijn geëtiketteerd;
b)
in bijlage I vermelde gerecyclede gefluoreerde broeikasgassen met een aardopwarmingsvermogen van 750 of meer die worden gebruikt voor het onderhoud of de service van bestaande stationaire koelingapparatuur, met uitzondering van chillers, mits die gassen uit dergelijke apparatuur zijn teruggewonnen; dergelijke gerecyclede gassen mogen alleen worden gebruikt door de onderneming die de terugwinning ervan heeft uitgevoerd in het kader van het onderhoud of de service, of de onderneming waarvoor de terugwinning is uitgevoerd in het kader van het onderhoud of de service.
6.
Op grond van een onderbouwd verzoek van een bevoegde autoriteit van een lidstaat en rekening houdend met de doelstellingen van deze verordening, beoordeelt de Commissie de beschikbaarheid van geregenereerde en gerecyclede gefluoreerde broeikasgassen die binnen het toepassingsgebied van de leden 4 en 5 vallen. ►C2 Wanneer uit de beoordeling van de Commissie blijkt dat er een tekort aan geregenereerde en gerecyclede gefluoreerde broeikasgassen wordt geconstateerd, kan de Commissie, bij wijze van uitzondering, door middel van uitvoeringshandelingen, een vrijstelling van de in de lid 4 of 5 vastgestelde verbodsbepalingen toestaan van maximaal vier jaar, voor zover dat nodig is om het vastgestelde tekort aan te pakken. Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure. ◄
7.
Met ingang van 1 januari 2035 is het gebruik van SF6 voor het onderhoud of de service van elektrische schakelapparatuur verboden tenzij die zijn geregenereerd of gerecycled, behalve als wordt aangetoond dat geregenereerd of gerecycled SF6:
a)
om technische redenen niet kunnen worden gebruikt, of
b)
niet beschikbaar zijn in geval van een noodreparatie.
In dergelijke gevallen verstrekt de gebruiker de bevoegde autoriteit van de betrokken lidstaat of de Commissie op verzoek bewijsmateriaal ter rechtvaardiging van het gebruik.
Dit lid is niet van toepassing op militaire apparatuur.
```

### eu-f-gas-regulation-2024-573 p-0544b893f398c4d415cb59fa (cited)

```text
8.
Het gebruik van desfluraan als inhalatie-anestheticum is met ingang van 1 januari 2026 verboden, behalve wanneer dat gebruik strikt noodzakelijk is en er om medische redenen geen ander anestheticum kan worden gebruikt. De zorginstelling bewaart het bewijsmateriaal betreffende de medische rechtvaardiging en verstrekt dat op verzoek aan de bevoegde autoriteit van de betrokken lidstaat of aan de Commissie.
9.
Het in bedrijf stellen van de volgende elektrische schakelinrichtingen die gefluoreerde broeikasgassen gebruiken of nodig hebben voor hun werking in een isolerend of onderbrekend medium is als volgt verboden:
a)
vanaf 1 januari 2026 middenspanningsschakelaars voor primaire en secundaire verdeling tot en met 24 kV;
b)
vanaf 1 januari 2030 middenspanningsschakelaars voor primaire en secundaire verdeling van meer dan 24 kV tot en met 52 kV;
▼C2
c)
vanaf 1 januari 2028 hoogspanningsschakelaars vanaf meer dan 52 kV tot en met 145 kV en tot en met 50 kA kortsluitstroom, met een aardopwarmingsvermogen van 1 of meer;
▼B
d)
vanaf 1 januari 2032 hoogspanningsschakelaars van meer dan 145 kV of meer dan 50 kA kortsluitstroom, met een aardopwarmingsvermogen van 1 of meer.
10.
Voor de toepassing van dit artikel wordt het buiten bedrijf stellen van elektrische schakelinrichtingen die in de Unie in bedrijf zijn en vervolgens op een andere plaats in de Unie in bedrijf stellen van die schakelinrichtingen niet beschouwd als inbedrijfstelling.
11.
▼C2
In afwijking van lid 9 is het in bedrijf stellen van elektrische schakelinrichtingen die gefluoreerde broeikasgassen gebruiken of nodig hebben voor hun werking als isolerend of onderbrekend medium met een aardopwarmingsvermogen van minder dan 1 000 toegestaan indien na een aanbestedingsprocedure waarbij rekening is gehouden met de technische kenmerken van de apparatuur die vereist is voor het specifieke gebruik in kwestie, een van de volgende situaties van toepassing is:
▼B
```

### eu-f-gas-regulation-2024-573 p-ef8ef78537b4c0dc2cbb41c4 (context)

```text
a)
gedurende de eerste twee jaar na de in lid 9, punten a) en b), bedoelde relevante datums werden geen biedingen ontvangen of werden uitsluitend biedingen ontvangen met apparatuur die afkomstig is van één fabrikant van elektrische schakelinrichtingen met een isolerend of onderbrekend medium die geen gefluoreerde broeikasgassen gebruiken;
b)
gedurende de eerste twee jaar na de relevante datums zoals bedoeld in lid 9, punten c) en d), werden geen biedingen ontvangen of werden uitsluitend biedingen ontvangen met apparatuur die afkomstig is van één fabrikant van elektrische schakelinrichtingen met een isolerend of onderbrekend medium met een aardopwarmingsvermogen van minder dan één;
c)
na de in punt a) bedoelde periode van twee jaar werden geen biedingen ontvangen met apparatuur die afkomstig is van één fabrikant van elektrische schakelinrichtingen met een isolerend of onderbrekend medium die geen gefluoreerde broeikasgassen gebruiken, of
d)
na de in punt b) bedoelde periode van twee jaar werden geen biedingen ontvangen met apparatuur die afkomstig is van één fabrikant van elektrische schakelinrichtingen met een isolerend of onderbrekend medium met een aardopwarmingsvermogen van minder dan één.
12.
In afwijking van lid 11 is het in bedrijf stellen van elektrische schakelinrichtingen met een isolerend of onderbrekend medium met een aardopwarmingsvermogen van 1 000 of meer toegestaan indien na een aanbestedingsprocedure waarbij rekening is gehouden met de technische kenmerken van de apparatuur die vereist is voor het specifieke gebruik in kwestie, geen biedingen zijn ontvangen voor elektrische schakelinrichtingen met een isolerend of onderbrekend medium met een aardopwarmingsvermogen van minder dan 1 000 .
13.
Lid 9 geldt niet voor elektrische schakelinrichtingen waarvoor in uit hoofde van Richtlijn 2009/125/EG vastgestelde eisen inzake ecologisch ontwerp is vastgesteld dat de CO2-equivalente emissies tijdens de levenscyclus ervan lager zijn dan die van equivalente apparatuur die aan de desbetreffende eisen inzake ecologisch ontwerp voldoet en dat die CO2-equivalente emissies aan de GWP-grenswaarden van lid 9 voldoen.
14.
Lid 9 is niet van toepassing indien de exploitant kan aantonen dat de bestelling voor de elektrische schakelinrichtingen vóór 11 maart 2024 is geplaatst.
15.
Lid 9 is niet van toepassing wanneer de toestellen voor de uitbreiding van bestaande elektrische schakelinrichtingen die gefluoreerde broeikasgassen gebruiken met een lager aardopwarmingsvermogen dan de gefluoreerde broeikasgassen die in de bestaande elektrische schakelinrichtingen worden gebruikt, niet verenigbaar zijn met de bestaande elektrische schakelinrichtingen en het gebruik van die toestellen zou vereisen dat de bestaande elektrische schakelinrichtingen volledig worden vervangen.
16.
Wanneer een in lid 10, 11, 12, 13, 14 of 15 bedoelde afwijking van toepassing is, bewaart de exploitant gedurende ten minste vijf jaar documentatie ter staving van de afwijking en stelt hij die op verzoek ter beschikking van de bevoegde autoriteit van de betrokken lidstaat of van de Commissie.
17.
Wanneer de elektrische schakelinrichting in bedrijf worden gesteld bij toepassing van een in lid 11, 12, 14 of 15 bedoelde afwijking, stelt de exploitant de bevoegde autoriteit in de lidstaat daarvan in kennis.
```

