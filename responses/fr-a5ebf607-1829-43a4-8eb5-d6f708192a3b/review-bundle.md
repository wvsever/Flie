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
  "seconds": 10.6,
  "detail": "run by the remote factory executor at 8d4bf7ceb477def10f9fd0f92bc538183344b9a5"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.3,
  "detail": "run by the remote factory executor at 8d4bf7ceb477def10f9fd0f92bc538183344b9a5"
 }
]
```

## lk-09b3e1a7-e16a-4db8-9ac3-d0a3b7c10007

- inputSha256: `a3e40c52566c725d47c2a006bed1cc9f9381d9cc050b374f45760b2d1cefab6a`
- dependencyDigests: `{"lk-a13f7e82-e16a-4db8-9ac3-d0a3b7c10005": "95a1c81bc33f85c6049ecaf42e3e129a90c3f582754decac0f80ecf2092bac3f"}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-09b3e1a7-e16a-4db8-9ac3-d0a3b7c10007",
 "kind": "obligation",
 "title": "Precharged equipment independent audit",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-156e4988-c82a-4661-955d-4c6d0841d0a4"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-f-gas-regulation-2024-573",
   "sourceSha256": "810385c00a3053c7440d6306b918d8bc84bdd02c887984782eedca2ccd534964",
   "passageId": "p-d02b3ed320151f62d82ea898",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Indien fluorkoolwaterstoffen in de in lid 1 vermelde producten of apparatuur niet vóór het vullen van de producten of apparatuur in de handel zijn gebracht, zorgen de importeurs van die producten of apparatuur er met ingang van 30 april 2025 en vervolgens elk jaar voor dat de nauwkeurigheid van de documentatie, de conformiteitsverklaring en de waarheidsgetrouwheid van hun verslag op grond van artikel 26, lid 7, voor het voorafgaande kalenderjaar, met een redelijke mate van zekerheid, door een onafhankelijke, in het F-gasportaal geregistreerde auditor wordt bevestigd."
  },
  {
   "id": "e2",
   "sourceId": "eu-f-gas-regulation-2024-573",
   "sourceSha256": "810385c00a3053c7440d6306b918d8bc84bdd02c887984782eedca2ccd534964",
   "passageId": "p-746bc4119f4312cbc71dfbb0",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de vrijgave door de douane voor vrij verkeer in de Unie of het voor het eerst in de Unie, al dan niet tegen betaling, leveren of beschikbaar stellen aan een andere persoon, of het gebruik van geproduceerde stoffen of van vervaardigde producten of apparatuur, voor eigen gebruik;"
  },
  {
   "id": "e3",
   "sourceId": "eu-f-gas-regulation-2024-573",
   "sourceSha256": "810385c00a3053c7440d6306b918d8bc84bdd02c887984782eedca2ccd534964",
   "passageId": "p-d683eef18976729a43ce29ed",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Dit artikel is niet van toepassing op ondernemingen die per jaar minder dan 10 ton CO2-equivalent aan fluorkoolwaterstoffen in de in lid 1 vermelde producten of apparatuur in de handel brengen."
  },
  {
   "id": "e4",
   "sourceId": "eu-f-gas-regulation-2024-573",
   "sourceSha256": "810385c00a3053c7440d6306b918d8bc84bdd02c887984782eedca2ccd534964",
   "passageId": "p-d02b3ed320151f62d82ea898",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De onafhankelijke auditor is:"
  },
  {
   "id": "e5",
   "sourceId": "eu-f-gas-regulation-2024-573",
   "sourceSha256": "810385c00a3053c7440d6306b918d8bc84bdd02c887984782eedca2ccd534964",
   "passageId": "p-d02b3ed320151f62d82ea898",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "ofwel erkend op grond van Richtlijn 2003/87/EG van het Europees Parlement en de Raad"
  },
  {
   "id": "e6",
   "sourceId": "eu-f-gas-regulation-2024-573",
   "sourceSha256": "810385c00a3053c7440d6306b918d8bc84bdd02c887984782eedca2ccd534964",
   "passageId": "p-d02b3ed320151f62d82ea898",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "overeenkomstig de wetgeving van de betrokken lidstaat geaccrediteerd om financiële staten te verifiëren."
  }
 ],
 "actor": {
  "text": "Importer of Article 19(1) products or equipment where the HFCs were not placed on the market before charging.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Obtain independent F-gas-portal registered auditor confirmation with reasonable assurance of documentation, declaration and Article 26(7) report for preceding calendar year.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "The undertaking imports covered pre-charged products or equipment, and the HFCs were not placed on the market before charging; Article 19(6) applies separately.",
   "evidenceIds": [
    "e1",
    "e3",
    "e2"
   ]
  },
  {
   "text": "Independent auditor must be registered in the F-gas Portal and accredited under Directive 2003/87/EC or under Member State law for verification of financial statements.",
   "evidenceIds": [
    "e1",
    "e4",
    "e5",
    "e6"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "Article 19(6): Article 19 is inapplicable when the undertaking places less than 10 tonnes CO2-equivalent of HFCs in Article 19(1) products or equipment on the market per year; exactly 10 tonnes is not exempt. This does not exempt other F-gas obligations.",
   "evidenceIds": [
    "e3"
   ]
  }
 ],
 "timing": [
  {
   "text": "From 30 April 2025 and annually thereafter.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Conditional relevance: an HVAC/construction undertaking may itself be the relevant importer, manufacturer, first placer or supplier; its business sector alone does not establish that role. Ordinary installation of equipment already lawfully placed on the EU market does not by itself trigger first-placement/import obligations. Verify the actual transaction, product and operator role; no default legal compliance determination.",
  "Source basis: Regulation (EU) 2024/573, archived Dutch text; official EUR-Lex https://eur-lex.europa.eu/eli/reg/2024/573/oj and Commission stakeholder guidance https://climate.ec.europa.eu/areas-action/fluorinated-greenhouse-gases/stakeholder-obligations/f-gases-equipment-and-products_en. Research only; independent review and any subsequent amendments remain to be checked.",
  "Distinguish Article 19(3) verification from the Article 26(7) report submission threshold of 1,000 tonnes CO2-equivalent; do not infer a report submission below that threshold merely from this proposition."
 ],
 "relationships": [
  {
   "type": "DEPENDS_ON",
   "target": "lk-a13f7e82-e16a-4db8-9ac3-d0a3b7c10005",
   "evidenceIds": [
    "e3"
   ],
   "note": "Article 19(1) covered product and quota scope is a prerequisite."
  }
 ]
}
```

### eu-f-gas-regulation-2024-573 p-85384a4d0134cd79db2920c0 (context)

```text
Artikel 18
Voorwaarden voor registratie en ontvangst van quota
1.
Quota worden uitsluitend toegewezen aan producenten of importeurs die een vestiging hebben binnen de Unie, of die een enige vertegenwoordiger met een vestiging binnen de Unie hebben aangewezen die de volledige verantwoordelijkheid voor de naleving van deze verordening en van de vereisten van titel II van Verordening (EG) nr. 1907/2006 op zich neemt. De enige vertegenwoordiger kan dezelfde zijn als die welke is aangewezen op grond van artikel 8 van Verordening (EG) nr. 1907/2006.
2.
Alleen producenten en importeurs die gedurende drie opeenvolgende jaren voorafgaand aan de toewijzingsperiode ervaring hebben opgedaan in de handel met chemische stoffen, of met de service van koeling-, klimaatregelings-, of brandbeveiligingsapparatuur of van warmtepompen, kunnen een in artikel 17, lid 3, bedoelde verklaring indienen of op die basis een quotum op grond van artikel 17, lid 4, toegewezen krijgen. De producenten en importeurs leggen de Commissie daartoe desgevraagd bewijsstukken voor.
3.
Met het oog op de registratie in het F-gasportaal moeten producenten en importeurs een fysiek adres opgeven waar de onderneming is gevestigd en van waaruit zij haar activiteiten uitoefent. Per fysiek adres mag slechts één onderneming zijn geregistreerd.
Voor de indiening van een quotaverklaring op grond van artikel 17, lid 3, en voor de ontvangst van de quotumtoewijzing op grond van artikel 17, lid 4, alsook voor de vaststelling van de referentiewaarden op grond van artikel 17, lid 1, worden alle ondernemingen met dezelfde uiteindelijke begunstigde als een onderneming beschouwd. Tenzij anders aangegeven door de uiteindelijke begunstigde, heeft alleen de onderneming die als eerste in het F-gasportaal is ingeschreven recht op een referentiewaarde op grond van artikel 17, lid 1, en op een quotumtoewijzing op grond van artikel 17, lid 4.
```

### eu-f-gas-regulation-2024-573 p-d02b3ed320151f62d82ea898 (cited)

```text
Artikel 19
Met fluorkoolwaterstoffen voorgevulde producten of apparatuur
1.
Met in deel 1 van bijlage I vermelde stoffen voorgevulde koeling- en klimaatregelingsapparatuur, warmtepompen en doseerinhalatoren worden niet in de handel gebracht, tenzij die stoffen waarmee die producten of apparatuur zijn (is) voorgevuld, zijn opgenomen in de in dit hoofdstuk bedoelde quotumregeling.
Het in de eerste alinea vastgestelde verbod is met ingang van 1 januari 2025 van toepassing op dergelijke doseerinhalatoren.
2.
Bij het in de handel brengen van de in lid 1 bedoelde voorgevulde producten of apparatuur moeten fabrikanten en importeurs van producten of apparatuur ervoor zorgen dat de naleving van lid 1 volledig gedocumenteerd is en stellen zij in dat verband een conformiteitsverklaring op.
Door de opstelling van de conformiteitsverklaring nemen de fabrikanten en importeurs van producten of apparatuur de verantwoordelijkheid op zich voor de naleving van dit lid en lid 1.
Fabrikanten en importeurs van producten of apparatuur bewaren de documentatie en de conformiteitsverklaring gedurende een periode van minstens vijf jaar nadat die producten of apparatuur in de handel zijn (is) gebracht en zij stellen die op verzoek ter beschikking van de bevoegde autoriteit van de betrokken lidstaat of van de Commissie.
3.
Indien fluorkoolwaterstoffen in de in lid 1 vermelde producten of apparatuur niet vóór het vullen van de producten of apparatuur in de handel zijn gebracht, zorgen de importeurs van die producten of apparatuur er met ingang van 30 april 2025 en vervolgens elk jaar voor dat de nauwkeurigheid van de documentatie, de conformiteitsverklaring en de waarheidsgetrouwheid van hun verslag op grond van artikel 26, lid 7, voor het voorafgaande kalenderjaar, met een redelijke mate van zekerheid, door een onafhankelijke, in het F-gasportaal geregistreerde auditor wordt bevestigd.
De onafhankelijke auditor is:
a)
ofwel erkend op grond van Richtlijn 2003/87/EG van het Europees Parlement en de Raad ( 3 ), ofwel
b)
overeenkomstig de wetgeving van de betrokken lidstaat geaccrediteerd om financiële staten te verifiëren.
4.
De Commissie bepaalt, door middel van uitvoeringshandelingen, de nadere regelingen met betrekking tot de in lid 2 bedoelde conformiteitsverklaring, de verificatie door de onafhankelijke auditor en de accreditatie van auditors. Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
5.
Een importeur van de in lid 1 bedoelde producten of apparatuur die geen vestiging binnen de Unie heeft, wijst een enige vertegenwoordiger met een vestiging binnen de Unie aan die de volledige verantwoordelijkheid voor de naleving van deze verordening op zich neemt. De enige vertegenwoordiger kan dezelfde zijn als die welke is aangewezen op grond van artikel 8 van Verordening (EG) nr. 1907/2006.
```

### eu-f-gas-regulation-2024-573 p-d683eef18976729a43ce29ed (context)

```text
6.
Dit artikel is niet van toepassing op ondernemingen die per jaar minder dan 10 ton CO2-equivalent aan fluorkoolwaterstoffen in de in lid 1 vermelde producten of apparatuur in de handel brengen.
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

### eu-f-gas-regulation-2024-573 p-b60938ae851225d69f19cce3 (context)

```text
Artikel 20
Het F-gasportaal
1.
De Commissie zet een elektronisch systeem op voor het beheer van de quotumregeling, de vergunningsvereisten voor in- en uitvoer en de rapportageverplichtingen inzake gefluoreerde broeikasgassen (“het F-gasportaal”), en zorgt voor de werking ervan.
2.
De Commissie zorgt voor de interconnectie van het F-gasportaal met de EU-éénloketomgeving voor de douane door middel van het bij Verordening (EU) 2022/2399 ingestelde EU-douane-éénloketsysteem voor de uitwisseling van certificaten (EU CSW-CERTEX).
3.
De lidstaten zorgen voor de interconnectie van hun nationale éénloketomgevingen voor de douane met het EU CSW-CERTEX met het oog op de uitwisseling van informatie met het F-gasportaal.
4.
Ondernemingen moeten over een geldige registratie in het F-gasportaal beschikken voordat zij een van de volgende activiteiten uitoefenen:
a)
de in- of uitvoer van gefluoreerde broeikasgassen en van producten en apparatuur die gefluoreerde broeikasgassen bevatten, behalve in het geval van tijdelijke opslag zoals gedefinieerd in artikel 5, punt 17), van Verordening (EU) nr. 952/2013;
b)
het indienen van een verklaring op grond van artikel 17, lid 3;
c)
het ontvangen van een quotumtoewijzing voor het in de handel brengen van fluorkoolwaterstoffen overeenkomstig artikel 17, lid 4, of het verrichten of ontvangen van een overdracht van quota overeenkomstig artikel 21, lid 1, of het geven of ontvangen van toestemming voor het gebruik van quota overeenkomstig artikel 21, lid 2, of het delegeren van die toestemming voor het gebruik van quota overeenkomstig artikel 21, lid 3;
d)
het leveren of ontvangen van fluorkoolwaterstoffen voor de in artikel 16, lid 2, punten a) tot en met e), vermelde doeleinden;
e)
het uitoefenen van alle andere activiteiten waarover uit hoofde van artikel 26 verslag moet worden uitgebracht;
```

## lk-68e0bcf2-e16a-4db8-9ac3-d0a3b7c10006

- inputSha256: `114119aac840c9eed9381f07ebe71f585a36b239e8d5e017eed0fba1f2921f11`
- dependencyDigests: `{"lk-a13f7e82-e16a-4db8-9ac3-d0a3b7c10005": "95a1c81bc33f85c6049ecaf42e3e129a90c3f582754decac0f80ecf2092bac3f"}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-68e0bcf2-e16a-4db8-9ac3-d0a3b7c10006",
 "kind": "obligation",
 "title": "Precharged equipment conformity declaration and retention",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-156e4988-c82a-4661-955d-4c6d0841d0a4"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-f-gas-regulation-2024-573",
   "sourceSha256": "810385c00a3053c7440d6306b918d8bc84bdd02c887984782eedca2ccd534964",
   "passageId": "p-d02b3ed320151f62d82ea898",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Bij het in de handel brengen van de in lid 1 bedoelde voorgevulde producten of apparatuur moeten fabrikanten en importeurs van producten of apparatuur ervoor zorgen dat de naleving van lid 1 volledig gedocumenteerd is en stellen zij in dat verband een conformiteitsverklaring op."
  },
  {
   "id": "e2",
   "sourceId": "eu-f-gas-regulation-2024-573",
   "sourceSha256": "810385c00a3053c7440d6306b918d8bc84bdd02c887984782eedca2ccd534964",
   "passageId": "p-d02b3ed320151f62d82ea898",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Fabrikanten en importeurs van producten of apparatuur bewaren de documentatie en de conformiteitsverklaring gedurende een periode van minstens vijf jaar nadat die producten of apparatuur in de handel zijn (is) gebracht en zij stellen die op verzoek ter beschikking van de bevoegde autoriteit van de betrokken lidstaat of van de Commissie."
  },
  {
   "id": "e3",
   "sourceId": "eu-f-gas-regulation-2024-573",
   "sourceSha256": "810385c00a3053c7440d6306b918d8bc84bdd02c887984782eedca2ccd534964",
   "passageId": "p-746bc4119f4312cbc71dfbb0",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de vrijgave door de douane voor vrij verkeer in de Unie of het voor het eerst in de Unie, al dan niet tegen betaling, leveren of beschikbaar stellen aan een andere persoon, of het gebruik van geproduceerde stoffen of van vervaardigde producten of apparatuur, voor eigen gebruik;"
  },
  {
   "id": "e4",
   "sourceId": "eu-f-gas-regulation-2024-573",
   "sourceSha256": "810385c00a3053c7440d6306b918d8bc84bdd02c887984782eedca2ccd534964",
   "passageId": "p-d683eef18976729a43ce29ed",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Dit artikel is niet van toepassing op ondernemingen die per jaar minder dan 10 ton CO2-equivalent aan fluorkoolwaterstoffen in de in lid 1 vermelde producten of apparatuur in de handel brengen."
  }
 ],
 "actor": {
  "text": "Manufacturer or importer of Article 19(1) products",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Fully document quota compliance, draw up declaration of conformity and retain both for competent authority or Commission on request.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [
  {
   "text": "The manufacturer or importer places covered precharged products or equipment on the Union market within Article 3(6) and Article 19(1), subject to Article 19(6).",
   "evidenceIds": [
    "e1",
    "e3",
    "e4"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "Article 19(6): Article 19 is inapplicable when the undertaking places less than 10 tonnes CO2-equivalent of HFCs in Article 19(1) products or equipment on the market per year; exactly 10 tonnes is not exempt. This does not exempt other F-gas obligations.",
   "evidenceIds": [
    "e4"
   ]
  }
 ],
 "timing": [
  {
   "text": "At least five years after placing on market.",
   "evidenceIds": [
    "e1",
    "e2"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Conditional relevance: an HVAC/construction undertaking may itself be the relevant importer, manufacturer, first placer or supplier; its business sector alone does not establish that role. Ordinary installation of equipment already lawfully placed on the EU market does not by itself trigger first-placement/import obligations. Verify the actual transaction, product and operator role; no default legal compliance determination.",
  "Source basis: Regulation (EU) 2024/573, archived Dutch text; official EUR-Lex https://eur-lex.europa.eu/eli/reg/2024/573/oj and Commission stakeholder guidance https://climate.ec.europa.eu/areas-action/fluorinated-greenhouse-gases/stakeholder-obligations/f-gases-equipment-and-products_en. Research only; independent review and any subsequent amendments remain to be checked.",
  "For the declaration format and supporting documentation use Implementing Regulation (EU) 2025/2155; verify the current version and annex separately."
 ],
 "relationships": [
  {
   "type": "DEPENDS_ON",
   "target": "lk-a13f7e82-e16a-4db8-9ac3-d0a3b7c10005",
   "evidenceIds": [
    "e4"
   ],
   "note": "Article 19(1) covered product and quota scope is a prerequisite."
  }
 ]
}
```

### eu-f-gas-regulation-2024-573 p-85384a4d0134cd79db2920c0 (context)

```text
Artikel 18
Voorwaarden voor registratie en ontvangst van quota
1.
Quota worden uitsluitend toegewezen aan producenten of importeurs die een vestiging hebben binnen de Unie, of die een enige vertegenwoordiger met een vestiging binnen de Unie hebben aangewezen die de volledige verantwoordelijkheid voor de naleving van deze verordening en van de vereisten van titel II van Verordening (EG) nr. 1907/2006 op zich neemt. De enige vertegenwoordiger kan dezelfde zijn als die welke is aangewezen op grond van artikel 8 van Verordening (EG) nr. 1907/2006.
2.
Alleen producenten en importeurs die gedurende drie opeenvolgende jaren voorafgaand aan de toewijzingsperiode ervaring hebben opgedaan in de handel met chemische stoffen, of met de service van koeling-, klimaatregelings-, of brandbeveiligingsapparatuur of van warmtepompen, kunnen een in artikel 17, lid 3, bedoelde verklaring indienen of op die basis een quotum op grond van artikel 17, lid 4, toegewezen krijgen. De producenten en importeurs leggen de Commissie daartoe desgevraagd bewijsstukken voor.
3.
Met het oog op de registratie in het F-gasportaal moeten producenten en importeurs een fysiek adres opgeven waar de onderneming is gevestigd en van waaruit zij haar activiteiten uitoefent. Per fysiek adres mag slechts één onderneming zijn geregistreerd.
Voor de indiening van een quotaverklaring op grond van artikel 17, lid 3, en voor de ontvangst van de quotumtoewijzing op grond van artikel 17, lid 4, alsook voor de vaststelling van de referentiewaarden op grond van artikel 17, lid 1, worden alle ondernemingen met dezelfde uiteindelijke begunstigde als een onderneming beschouwd. Tenzij anders aangegeven door de uiteindelijke begunstigde, heeft alleen de onderneming die als eerste in het F-gasportaal is ingeschreven recht op een referentiewaarde op grond van artikel 17, lid 1, en op een quotumtoewijzing op grond van artikel 17, lid 4.
```

### eu-f-gas-regulation-2024-573 p-d02b3ed320151f62d82ea898 (cited)

```text
Artikel 19
Met fluorkoolwaterstoffen voorgevulde producten of apparatuur
1.
Met in deel 1 van bijlage I vermelde stoffen voorgevulde koeling- en klimaatregelingsapparatuur, warmtepompen en doseerinhalatoren worden niet in de handel gebracht, tenzij die stoffen waarmee die producten of apparatuur zijn (is) voorgevuld, zijn opgenomen in de in dit hoofdstuk bedoelde quotumregeling.
Het in de eerste alinea vastgestelde verbod is met ingang van 1 januari 2025 van toepassing op dergelijke doseerinhalatoren.
2.
Bij het in de handel brengen van de in lid 1 bedoelde voorgevulde producten of apparatuur moeten fabrikanten en importeurs van producten of apparatuur ervoor zorgen dat de naleving van lid 1 volledig gedocumenteerd is en stellen zij in dat verband een conformiteitsverklaring op.
Door de opstelling van de conformiteitsverklaring nemen de fabrikanten en importeurs van producten of apparatuur de verantwoordelijkheid op zich voor de naleving van dit lid en lid 1.
Fabrikanten en importeurs van producten of apparatuur bewaren de documentatie en de conformiteitsverklaring gedurende een periode van minstens vijf jaar nadat die producten of apparatuur in de handel zijn (is) gebracht en zij stellen die op verzoek ter beschikking van de bevoegde autoriteit van de betrokken lidstaat of van de Commissie.
3.
Indien fluorkoolwaterstoffen in de in lid 1 vermelde producten of apparatuur niet vóór het vullen van de producten of apparatuur in de handel zijn gebracht, zorgen de importeurs van die producten of apparatuur er met ingang van 30 april 2025 en vervolgens elk jaar voor dat de nauwkeurigheid van de documentatie, de conformiteitsverklaring en de waarheidsgetrouwheid van hun verslag op grond van artikel 26, lid 7, voor het voorafgaande kalenderjaar, met een redelijke mate van zekerheid, door een onafhankelijke, in het F-gasportaal geregistreerde auditor wordt bevestigd.
De onafhankelijke auditor is:
a)
ofwel erkend op grond van Richtlijn 2003/87/EG van het Europees Parlement en de Raad ( 3 ), ofwel
b)
overeenkomstig de wetgeving van de betrokken lidstaat geaccrediteerd om financiële staten te verifiëren.
4.
De Commissie bepaalt, door middel van uitvoeringshandelingen, de nadere regelingen met betrekking tot de in lid 2 bedoelde conformiteitsverklaring, de verificatie door de onafhankelijke auditor en de accreditatie van auditors. Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
5.
Een importeur van de in lid 1 bedoelde producten of apparatuur die geen vestiging binnen de Unie heeft, wijst een enige vertegenwoordiger met een vestiging binnen de Unie aan die de volledige verantwoordelijkheid voor de naleving van deze verordening op zich neemt. De enige vertegenwoordiger kan dezelfde zijn als die welke is aangewezen op grond van artikel 8 van Verordening (EG) nr. 1907/2006.
```

### eu-f-gas-regulation-2024-573 p-d683eef18976729a43ce29ed (context)

```text
6.
Dit artikel is niet van toepassing op ondernemingen die per jaar minder dan 10 ton CO2-equivalent aan fluorkoolwaterstoffen in de in lid 1 vermelde producten of apparatuur in de handel brengen.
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

### eu-f-gas-regulation-2024-573 p-b60938ae851225d69f19cce3 (context)

```text
Artikel 20
Het F-gasportaal
1.
De Commissie zet een elektronisch systeem op voor het beheer van de quotumregeling, de vergunningsvereisten voor in- en uitvoer en de rapportageverplichtingen inzake gefluoreerde broeikasgassen (“het F-gasportaal”), en zorgt voor de werking ervan.
2.
De Commissie zorgt voor de interconnectie van het F-gasportaal met de EU-éénloketomgeving voor de douane door middel van het bij Verordening (EU) 2022/2399 ingestelde EU-douane-éénloketsysteem voor de uitwisseling van certificaten (EU CSW-CERTEX).
3.
De lidstaten zorgen voor de interconnectie van hun nationale éénloketomgevingen voor de douane met het EU CSW-CERTEX met het oog op de uitwisseling van informatie met het F-gasportaal.
4.
Ondernemingen moeten over een geldige registratie in het F-gasportaal beschikken voordat zij een van de volgende activiteiten uitoefenen:
a)
de in- of uitvoer van gefluoreerde broeikasgassen en van producten en apparatuur die gefluoreerde broeikasgassen bevatten, behalve in het geval van tijdelijke opslag zoals gedefinieerd in artikel 5, punt 17), van Verordening (EU) nr. 952/2013;
b)
het indienen van een verklaring op grond van artikel 17, lid 3;
c)
het ontvangen van een quotumtoewijzing voor het in de handel brengen van fluorkoolwaterstoffen overeenkomstig artikel 17, lid 4, of het verrichten of ontvangen van een overdracht van quota overeenkomstig artikel 21, lid 1, of het geven of ontvangen van toestemming voor het gebruik van quota overeenkomstig artikel 21, lid 2, of het delegeren van die toestemming voor het gebruik van quota overeenkomstig artikel 21, lid 3;
d)
het leveren of ontvangen van fluorkoolwaterstoffen voor de in artikel 16, lid 2, punten a) tot en met e), vermelde doeleinden;
e)
het uitoefenen van alle andere activiteiten waarover uit hoofde van artikel 26 verslag moet worden uitgebracht;
```

## lk-a13f7e82-e16a-4db8-9ac3-d0a3b7c10005

- inputSha256: `95a1c81bc33f85c6049ecaf42e3e129a90c3f582754decac0f80ecf2092bac3f`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-a13f7e82-e16a-4db8-9ac3-d0a3b7c10005",
 "kind": "prohibition",
 "title": "Precharged refrigeration and heat pump quota coverage",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-156e4988-c82a-4661-955d-4c6d0841d0a4"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-f-gas-regulation-2024-573",
   "sourceSha256": "810385c00a3053c7440d6306b918d8bc84bdd02c887984782eedca2ccd534964",
   "passageId": "p-d02b3ed320151f62d82ea898",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Met in deel 1 van bijlage I vermelde stoffen voorgevulde koeling- en klimaatregelingsapparatuur, warmtepompen en doseerinhalatoren worden niet in de handel gebracht, tenzij die stoffen waarmee die producten of apparatuur zijn (is) voorgevuld, zijn opgenomen in de in dit hoofdstuk bedoelde quotumregeling."
  },
  {
   "id": "e2",
   "sourceId": "eu-f-gas-regulation-2024-573",
   "sourceSha256": "810385c00a3053c7440d6306b918d8bc84bdd02c887984782eedca2ccd534964",
   "passageId": "p-d02b3ed320151f62d82ea898",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Het in de eerste alinea vastgestelde verbod is met ingang van 1 januari 2025 van toepassing op dergelijke doseerinhalatoren."
  },
  {
   "id": "e3",
   "sourceId": "eu-f-gas-regulation-2024-573",
   "sourceSha256": "810385c00a3053c7440d6306b918d8bc84bdd02c887984782eedca2ccd534964",
   "passageId": "p-746bc4119f4312cbc71dfbb0",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de vrijgave door de douane voor vrij verkeer in de Unie of het voor het eerst in de Unie, al dan niet tegen betaling, leveren of beschikbaar stellen aan een andere persoon, of het gebruik van geproduceerde stoffen of van vervaardigde producten of apparatuur, voor eigen gebruik;"
  },
  {
   "id": "e4",
   "sourceId": "eu-f-gas-regulation-2024-573",
   "sourceSha256": "810385c00a3053c7440d6306b918d8bc84bdd02c887984782eedca2ccd534964",
   "passageId": "p-d683eef18976729a43ce29ed",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Dit artikel is niet van toepassing op ondernemingen die per jaar minder dan 10 ton CO2-equivalent aan fluorkoolwaterstoffen in de in lid 1 vermelde producten of apparatuur in de handel brengen."
  }
 ],
 "actor": {
  "text": "Manufacturer or importer placing covered precharged products on market",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Do not place covered precharged refrigeration, air-conditioning equipment, heat pumps or metered-dose inhalers on market unless Annex I Part 1 substances are accounted for in quota regime.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [
  {
   "text": "Covered precharged products/equipment contain Annex I Part 1 substances and are placed on the Union market as defined by Article 3(6), including customs release for free circulation.",
   "evidenceIds": [
    "e1",
    "e3"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "Article 19(6): Article 19 is inapplicable when the undertaking places less than 10 tonnes CO2-equivalent of HFCs in Article 19(1) products or equipment on the market per year; exactly 10 tonnes is not exempt. This does not exempt other F-gas obligations.",
   "evidenceIds": [
    "e4"
   ]
  }
 ],
 "timing": [
  {
   "text": "For metered-dose inhalers the prohibition applies from 1 January 2025; the proposition also covers refrigeration, air-conditioning and heat pumps.",
   "evidenceIds": [
    "e2"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Conditional relevance: an HVAC/construction undertaking may itself be the relevant importer, manufacturer, first placer or supplier; its business sector alone does not establish that role. Ordinary installation of equipment already lawfully placed on the EU market does not by itself trigger first-placement/import obligations. Verify the actual transaction, product and operator role; no default legal compliance determination.",
  "Source basis: Regulation (EU) 2024/573, archived Dutch text; official EUR-Lex https://eur-lex.europa.eu/eli/reg/2024/573/oj and Commission stakeholder guidance https://climate.ec.europa.eu/areas-action/fluorinated-greenhouse-gases/stakeholder-obligations/f-gases-equipment-and-products_en. Research only; independent review and any subsequent amendments remain to be checked."
 ],
 "relationships": []
}
```

### eu-f-gas-regulation-2024-573 p-85384a4d0134cd79db2920c0 (context)

```text
Artikel 18
Voorwaarden voor registratie en ontvangst van quota
1.
Quota worden uitsluitend toegewezen aan producenten of importeurs die een vestiging hebben binnen de Unie, of die een enige vertegenwoordiger met een vestiging binnen de Unie hebben aangewezen die de volledige verantwoordelijkheid voor de naleving van deze verordening en van de vereisten van titel II van Verordening (EG) nr. 1907/2006 op zich neemt. De enige vertegenwoordiger kan dezelfde zijn als die welke is aangewezen op grond van artikel 8 van Verordening (EG) nr. 1907/2006.
2.
Alleen producenten en importeurs die gedurende drie opeenvolgende jaren voorafgaand aan de toewijzingsperiode ervaring hebben opgedaan in de handel met chemische stoffen, of met de service van koeling-, klimaatregelings-, of brandbeveiligingsapparatuur of van warmtepompen, kunnen een in artikel 17, lid 3, bedoelde verklaring indienen of op die basis een quotum op grond van artikel 17, lid 4, toegewezen krijgen. De producenten en importeurs leggen de Commissie daartoe desgevraagd bewijsstukken voor.
3.
Met het oog op de registratie in het F-gasportaal moeten producenten en importeurs een fysiek adres opgeven waar de onderneming is gevestigd en van waaruit zij haar activiteiten uitoefent. Per fysiek adres mag slechts één onderneming zijn geregistreerd.
Voor de indiening van een quotaverklaring op grond van artikel 17, lid 3, en voor de ontvangst van de quotumtoewijzing op grond van artikel 17, lid 4, alsook voor de vaststelling van de referentiewaarden op grond van artikel 17, lid 1, worden alle ondernemingen met dezelfde uiteindelijke begunstigde als een onderneming beschouwd. Tenzij anders aangegeven door de uiteindelijke begunstigde, heeft alleen de onderneming die als eerste in het F-gasportaal is ingeschreven recht op een referentiewaarde op grond van artikel 17, lid 1, en op een quotumtoewijzing op grond van artikel 17, lid 4.
```

### eu-f-gas-regulation-2024-573 p-d02b3ed320151f62d82ea898 (cited)

```text
Artikel 19
Met fluorkoolwaterstoffen voorgevulde producten of apparatuur
1.
Met in deel 1 van bijlage I vermelde stoffen voorgevulde koeling- en klimaatregelingsapparatuur, warmtepompen en doseerinhalatoren worden niet in de handel gebracht, tenzij die stoffen waarmee die producten of apparatuur zijn (is) voorgevuld, zijn opgenomen in de in dit hoofdstuk bedoelde quotumregeling.
Het in de eerste alinea vastgestelde verbod is met ingang van 1 januari 2025 van toepassing op dergelijke doseerinhalatoren.
2.
Bij het in de handel brengen van de in lid 1 bedoelde voorgevulde producten of apparatuur moeten fabrikanten en importeurs van producten of apparatuur ervoor zorgen dat de naleving van lid 1 volledig gedocumenteerd is en stellen zij in dat verband een conformiteitsverklaring op.
Door de opstelling van de conformiteitsverklaring nemen de fabrikanten en importeurs van producten of apparatuur de verantwoordelijkheid op zich voor de naleving van dit lid en lid 1.
Fabrikanten en importeurs van producten of apparatuur bewaren de documentatie en de conformiteitsverklaring gedurende een periode van minstens vijf jaar nadat die producten of apparatuur in de handel zijn (is) gebracht en zij stellen die op verzoek ter beschikking van de bevoegde autoriteit van de betrokken lidstaat of van de Commissie.
3.
Indien fluorkoolwaterstoffen in de in lid 1 vermelde producten of apparatuur niet vóór het vullen van de producten of apparatuur in de handel zijn gebracht, zorgen de importeurs van die producten of apparatuur er met ingang van 30 april 2025 en vervolgens elk jaar voor dat de nauwkeurigheid van de documentatie, de conformiteitsverklaring en de waarheidsgetrouwheid van hun verslag op grond van artikel 26, lid 7, voor het voorafgaande kalenderjaar, met een redelijke mate van zekerheid, door een onafhankelijke, in het F-gasportaal geregistreerde auditor wordt bevestigd.
De onafhankelijke auditor is:
a)
ofwel erkend op grond van Richtlijn 2003/87/EG van het Europees Parlement en de Raad ( 3 ), ofwel
b)
overeenkomstig de wetgeving van de betrokken lidstaat geaccrediteerd om financiële staten te verifiëren.
4.
De Commissie bepaalt, door middel van uitvoeringshandelingen, de nadere regelingen met betrekking tot de in lid 2 bedoelde conformiteitsverklaring, de verificatie door de onafhankelijke auditor en de accreditatie van auditors. Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
5.
Een importeur van de in lid 1 bedoelde producten of apparatuur die geen vestiging binnen de Unie heeft, wijst een enige vertegenwoordiger met een vestiging binnen de Unie aan die de volledige verantwoordelijkheid voor de naleving van deze verordening op zich neemt. De enige vertegenwoordiger kan dezelfde zijn als die welke is aangewezen op grond van artikel 8 van Verordening (EG) nr. 1907/2006.
```

### eu-f-gas-regulation-2024-573 p-d683eef18976729a43ce29ed (context)

```text
6.
Dit artikel is niet van toepassing op ondernemingen die per jaar minder dan 10 ton CO2-equivalent aan fluorkoolwaterstoffen in de in lid 1 vermelde producten of apparatuur in de handel brengen.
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

### eu-f-gas-regulation-2024-573 p-b60938ae851225d69f19cce3 (context)

```text
Artikel 20
Het F-gasportaal
1.
De Commissie zet een elektronisch systeem op voor het beheer van de quotumregeling, de vergunningsvereisten voor in- en uitvoer en de rapportageverplichtingen inzake gefluoreerde broeikasgassen (“het F-gasportaal”), en zorgt voor de werking ervan.
2.
De Commissie zorgt voor de interconnectie van het F-gasportaal met de EU-éénloketomgeving voor de douane door middel van het bij Verordening (EU) 2022/2399 ingestelde EU-douane-éénloketsysteem voor de uitwisseling van certificaten (EU CSW-CERTEX).
3.
De lidstaten zorgen voor de interconnectie van hun nationale éénloketomgevingen voor de douane met het EU CSW-CERTEX met het oog op de uitwisseling van informatie met het F-gasportaal.
4.
Ondernemingen moeten over een geldige registratie in het F-gasportaal beschikken voordat zij een van de volgende activiteiten uitoefenen:
a)
de in- of uitvoer van gefluoreerde broeikasgassen en van producten en apparatuur die gefluoreerde broeikasgassen bevatten, behalve in het geval van tijdelijke opslag zoals gedefinieerd in artikel 5, punt 17), van Verordening (EU) nr. 952/2013;
b)
het indienen van een verklaring op grond van artikel 17, lid 3;
c)
het ontvangen van een quotumtoewijzing voor het in de handel brengen van fluorkoolwaterstoffen overeenkomstig artikel 17, lid 4, of het verrichten of ontvangen van een overdracht van quota overeenkomstig artikel 21, lid 1, of het geven of ontvangen van toestemming voor het gebruik van quota overeenkomstig artikel 21, lid 2, of het delegeren van die toestemming voor het gebruik van quota overeenkomstig artikel 21, lid 3;
d)
het leveren of ontvangen van fluorkoolwaterstoffen voor de in artikel 16, lid 2, punten a) tot en met e), vermelde doeleinden;
e)
het uitoefenen van alle andere activiteiten waarover uit hoofde van artikel 26 verslag moet worden uitgebracht;
```

## lk-b2f7c8a1-e4b7-4a2d-9f31-c1b8d7a2000b

- inputSha256: `ad153c6ac5abcac34dd0d97357571c69b4ef6faa5f93d2e98c77ce9ebd97b565`
- dependencyDigests: `{"lk-68e0bcf2-e16a-4db8-9ac3-d0a3b7c10006": "114119aac840c9eed9381f07ebe71f585a36b239e8d5e017eed0fba1f2921f11", "lk-a13f7e82-e16a-4db8-9ac3-d0a3b7c10005": "95a1c81bc33f85c6049ecaf42e3e129a90c3f582754decac0f80ecf2092bac3f"}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-b2f7c8a1-e4b7-4a2d-9f31-c1b8d7a2000b",
 "kind": "obligation",
 "title": "F-gas precharged equipment customs conformity documents",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-156e4988-c82a-4661-955d-4c6d0841d0a4"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-f-gas-regulation-2024-573",
   "sourceSha256": "810385c00a3053c7440d6306b918d8bc84bdd02c887984782eedca2ccd534964",
   "passageId": "p-b108ad28af82be5833c0044f",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De conformiteitsverklaring en de in artikel 19, lid 2, bedoelde documentatie worden ter beschikking gesteld van de douaneautoriteiten op het moment waarop de douaneaangifte in verband met de vrijgave voor vrij verkeer wordt gedaan."
  },
  {
   "id": "e2",
   "sourceId": "eu-f-gas-regulation-2024-573",
   "sourceSha256": "810385c00a3053c7440d6306b918d8bc84bdd02c887984782eedca2ccd534964",
   "passageId": "p-746bc4119f4312cbc71dfbb0",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de vrijgave door de douane voor vrij verkeer in de Unie of het voor het eerst in de Unie, al dan niet tegen betaling, leveren of beschikbaar stellen aan een andere persoon, of het gebruik van geproduceerde stoffen of van vervaardigde producten of apparatuur, voor eigen gebruik;"
  },
  {
   "id": "e3",
   "sourceId": "eu-f-gas-regulation-2024-573",
   "sourceSha256": "810385c00a3053c7440d6306b918d8bc84bdd02c887984782eedca2ccd534964",
   "passageId": "p-d683eef18976729a43ce29ed",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Dit artikel is niet van toepassing op ondernemingen die per jaar minder dan 10 ton CO2-equivalent aan fluorkoolwaterstoffen in de in lid 1 vermelde producten of apparatuur in de handel brengen."
  }
 ],
 "actor": {
  "text": "Importer of Article 19 covered equipment",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Make Article 19(2) declaration of conformity and documentation available to customs upon filing declaration for release for free circulation.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "The undertaking is the importer of Article 19 covered equipment and files a customs declaration for release for free circulation; Article 19(2) documentation must be applicable.",
   "evidenceIds": [
    "e1",
    "e2",
    "e3"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "Article 19(6): Article 19 is inapplicable when the undertaking places less than 10 tonnes CO2-equivalent of HFCs in Article 19(1) products or equipment on the market per year; exactly 10 tonnes is not exempt. This does not exempt other F-gas obligations.",
   "evidenceIds": [
    "e3"
   ]
  }
 ],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Conditional relevance: an HVAC/construction undertaking may itself be the relevant importer, manufacturer, first placer or supplier; its business sector alone does not establish that role. Ordinary installation of equipment already lawfully placed on the EU market does not by itself trigger first-placement/import obligations. Verify the actual transaction, product and operator role; no default legal compliance determination.",
  "Source basis: Regulation (EU) 2024/573, archived Dutch text; official EUR-Lex https://eur-lex.europa.eu/eli/reg/2024/573/oj and Commission stakeholder guidance https://climate.ec.europa.eu/areas-action/fluorinated-greenhouse-gases/stakeholder-obligations/f-gases-equipment-and-products_en. Research only; independent review and any subsequent amendments remain to be checked.",
  "The Article 19 exemption concerns those documents, not all customs or portal requirements."
 ],
 "relationships": [
  {
   "type": "DEPENDS_ON",
   "target": "lk-a13f7e82-e16a-4db8-9ac3-d0a3b7c10005",
   "evidenceIds": [
    "e3"
   ],
   "note": "Article 19(1) covered product and quota scope is a prerequisite."
  },
  {
   "type": "DEPENDS_ON",
   "target": "lk-68e0bcf2-e16a-4db8-9ac3-d0a3b7c10006",
   "evidenceIds": [
    "e1"
   ],
   "note": "The documents referred to are the Article 19(2) declaration and supporting documentation."
  }
 ]
}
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

### eu-f-gas-regulation-2024-573 p-b108ad28af82be5833c0044f (cited)

```text
4.
De douaneautoriteiten gaan in het bijzonder na of voor goederen die in het vrije verkeer worden gebracht, de in de douaneaangifte vermelde importeur over quota beschikt of over vergunningen om quota te gebruiken zoals vereist uit hoofde van deze verordening, voordat de goederen in het vrije verkeer worden gebracht. De douaneautoriteiten zien erop toe dat in gevallen van invoer de in de douaneaangifte vermelde importeur of, indien die niet beschikbaar is, de aangever, en in gevallen van uitvoer de in de douaneaangifte vermelde exporteur, op grond van artikel 20 in het F-gasportaal is geregistreerd.
5.
Indien relevant delen de douaneautoriteiten informatie over de inklaring van de goederen in het F-gasportaal via de EU-éénloketomgeving voor de douane.
6.
Importeurs van de in bijlage I en deel 1 van bijlage II vermelde gefluoreerde broeikasgassen in navulbare houders verstrekken op het moment dat de douaneaangifte voor het in het vrije verkeer brengen wordt ingediend een conformiteitsverklaring zoals bedoeld in artikel 11, lid 4, aan de douaneautoriteiten, inclusief bewijsstukken waaruit blijkt welke regelingen gelden voor het terugzenden van de houder voor navulling.
7.
Importeurs van gefluoreerde broeikasgassen verstrekken op het moment dat de douaneaangifte voor het in het vrije verkeer brengen wordt ingediend de in artikel 4, lid 6, bedoelde bewijsstukken aan de douaneautoriteiten.
8.
De conformiteitsverklaring en de in artikel 19, lid 2, bedoelde documentatie worden ter beschikking gesteld van de douaneautoriteiten op het moment waarop de douaneaangifte in verband met de vrijgave voor vrij verkeer wordt gedaan.
9.
De douaneautoriteiten gaan na of de in deze verordening uiteengezette regels inzake invoer en uitvoer zijn nageleefd, wanneer ze de controles op basis van een risicoanalyse verrichten binnen het douanerisicobeheersysteem en overeenkomstig artikel 46 van Verordening (EU) nr. 952/2013. In die risicoanalyse wordt in het bijzonder rekening gehouden met beschikbare informatie over de waarschijnlijkheid van illegale handel in gefluoreerde broeikasgassen, en de nalevingsgeschiedenis van de betrokken onderneming.
10.
Op basis van een risicoanalyse gaat de douaneautoriteit bij fysieke douanecontroles van de onder deze verordening vallende stoffen, producten en apparatuur voor wat de ingevoerde en uitgevoerde goederen betreft met name na:
a)
of de bij de douane aangeboden goederen overeenkomen met de beschrijving in de vergunning en in de douaneaangifte;
b)
of het aangeboden product of de aangeboden apparatuur niet onder de in artikel 11, leden 1 en 3, bedoelde verboden valt;
c)
of de goederen naar behoren zijn geëtiketteerd overeenkomstig artikel 12 voordat zij in het vrije verkeer worden gebracht.
```

### eu-f-gas-regulation-2024-573 p-47831c3dfbd6377bff4ab8d6 (context)

```text
De importeur of, indien die niet beschikbaar is, de aangever, of de exporteur, naargelang het geval, verstrekt overeenkomstig artikel 15 van Verordening (EU) nr. 952/2013 tijdens de controles de vergunning aan de douaneautoriteiten.
11.
De douaneautoriteiten of de markttoezichtautoriteiten nemen alle nodige maatregelen om pogingen tot in- of uitvoer te voorkomen van de onder deze verordening vallende stoffen, producten en apparatuur die het grondgebied reeds niet mochten binnenkomen of verlaten.
12.
De douaneautoriteiten gaan over tot de inbeslagname of verbeurdverklaring van de door deze verordening verboden niet-navulbare houders, zoals vermeld in artikel 11, lid 3, tweede alinea, punt a), van deze verordening, met het oog op verwijdering door vernietiging overeenkomstig de artikelen 197 en 198 van Verordening (EU) nr. 952/2013, of stellen de bevoegde autoriteiten in kennis teneinde de inbeslagname of verbeurdverklaring van die houders met het oog op verwijdering door vernietiging te verzekeren. De markttoezichtautoriteiten nemen dergelijke houders ook uit de handel of roepen ze terug overeenkomstig artikel 16 van Verordening (EU) 2019/1020.
In andere, niet in de eerste alinea genoemde gevallen van illegale invoer, verdere levering of uitvoer die in strijd met deze verordening plaatsvinden, met name wanneer de in deel 1 van bijlage I vermelde gefluoreerde broeikasgassen in strijd met de in deze verordening opgenomen voorschriften inzake quota en toestemmingen in de handel zijn gebracht, in bulk of als vulling in producten en apparatuur, kunnen de douaneautoriteiten of markttoezichtautoriteiten alternatieve maatregelen nemen. Zij kunnen onder meer besluiten tot veiling, mits het vervolgens in de handel brengen in overeenstemming is met deze verordening.
De uitvoer van de in deel 1 van bijlage I vermelde gefluoreerde broeikasgassen waarvoor niet-naleving is vastgesteld na de vrijgave ervan voor vrij verkeer, is verboden.
13.
De lidstaten wijzen douanekantoren of andere plaatsen aan of keuren die goed en specificeren de route naar die kantoren en plaatsen, overeenkomstig de artikelen 135 en 267 van Verordening (EU) nr. 952/2013, voor het aanbrengen bij de douaneautoriteiten van de in bijlage I bij deze verordening vermelde gefluoreerde broeikasgassen en de in artikel 19 van deze verordening bedoelde producten en apparatuur bij het binnenkomen of het verlaten van het douanegebied van de Unie. Controles worden uitgevoerd door personeel van de douanekantoren of andere gemachtigde personen overeenkomstig de nationale voorschriften, die kennis hebben van aangelegenheden die verband houden met de voorkoming van onder deze verordening vallende illegale activiteiten en die toegang hebben tot geschikte apparatuur om de relevante fysieke controles uit te voeren op basis van een risicoanalyse.
Alleen de aangewezen of goedgekeurde douanekantoren of andere plaatsen zoals bedoeld in de eerste alinea zijn bevoegd om een procedure voor de doorvoer van de onder deze verordening vallende gassen, producten of apparatuur te starten of te beëindigen.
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

### eu-f-gas-regulation-2024-573 p-d02b3ed320151f62d82ea898 (context)

```text
Artikel 19
Met fluorkoolwaterstoffen voorgevulde producten of apparatuur
1.
Met in deel 1 van bijlage I vermelde stoffen voorgevulde koeling- en klimaatregelingsapparatuur, warmtepompen en doseerinhalatoren worden niet in de handel gebracht, tenzij die stoffen waarmee die producten of apparatuur zijn (is) voorgevuld, zijn opgenomen in de in dit hoofdstuk bedoelde quotumregeling.
Het in de eerste alinea vastgestelde verbod is met ingang van 1 januari 2025 van toepassing op dergelijke doseerinhalatoren.
2.
Bij het in de handel brengen van de in lid 1 bedoelde voorgevulde producten of apparatuur moeten fabrikanten en importeurs van producten of apparatuur ervoor zorgen dat de naleving van lid 1 volledig gedocumenteerd is en stellen zij in dat verband een conformiteitsverklaring op.
Door de opstelling van de conformiteitsverklaring nemen de fabrikanten en importeurs van producten of apparatuur de verantwoordelijkheid op zich voor de naleving van dit lid en lid 1.
Fabrikanten en importeurs van producten of apparatuur bewaren de documentatie en de conformiteitsverklaring gedurende een periode van minstens vijf jaar nadat die producten of apparatuur in de handel zijn (is) gebracht en zij stellen die op verzoek ter beschikking van de bevoegde autoriteit van de betrokken lidstaat of van de Commissie.
3.
Indien fluorkoolwaterstoffen in de in lid 1 vermelde producten of apparatuur niet vóór het vullen van de producten of apparatuur in de handel zijn gebracht, zorgen de importeurs van die producten of apparatuur er met ingang van 30 april 2025 en vervolgens elk jaar voor dat de nauwkeurigheid van de documentatie, de conformiteitsverklaring en de waarheidsgetrouwheid van hun verslag op grond van artikel 26, lid 7, voor het voorafgaande kalenderjaar, met een redelijke mate van zekerheid, door een onafhankelijke, in het F-gasportaal geregistreerde auditor wordt bevestigd.
De onafhankelijke auditor is:
a)
ofwel erkend op grond van Richtlijn 2003/87/EG van het Europees Parlement en de Raad ( 3 ), ofwel
b)
overeenkomstig de wetgeving van de betrokken lidstaat geaccrediteerd om financiële staten te verifiëren.
4.
De Commissie bepaalt, door middel van uitvoeringshandelingen, de nadere regelingen met betrekking tot de in lid 2 bedoelde conformiteitsverklaring, de verificatie door de onafhankelijke auditor en de accreditatie van auditors. Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
5.
Een importeur van de in lid 1 bedoelde producten of apparatuur die geen vestiging binnen de Unie heeft, wijst een enige vertegenwoordiger met een vestiging binnen de Unie aan die de volledige verantwoordelijkheid voor de naleving van deze verordening op zich neemt. De enige vertegenwoordiger kan dezelfde zijn als die welke is aangewezen op grond van artikel 8 van Verordening (EG) nr. 1907/2006.
```

### eu-f-gas-regulation-2024-573 p-d683eef18976729a43ce29ed (cited)

```text
6.
Dit artikel is niet van toepassing op ondernemingen die per jaar minder dan 10 ton CO2-equivalent aan fluorkoolwaterstoffen in de in lid 1 vermelde producten of apparatuur in de handel brengen.
```

### eu-f-gas-regulation-2024-573 p-b60938ae851225d69f19cce3 (context)

```text
Artikel 20
Het F-gasportaal
1.
De Commissie zet een elektronisch systeem op voor het beheer van de quotumregeling, de vergunningsvereisten voor in- en uitvoer en de rapportageverplichtingen inzake gefluoreerde broeikasgassen (“het F-gasportaal”), en zorgt voor de werking ervan.
2.
De Commissie zorgt voor de interconnectie van het F-gasportaal met de EU-éénloketomgeving voor de douane door middel van het bij Verordening (EU) 2022/2399 ingestelde EU-douane-éénloketsysteem voor de uitwisseling van certificaten (EU CSW-CERTEX).
3.
De lidstaten zorgen voor de interconnectie van hun nationale éénloketomgevingen voor de douane met het EU CSW-CERTEX met het oog op de uitwisseling van informatie met het F-gasportaal.
4.
Ondernemingen moeten over een geldige registratie in het F-gasportaal beschikken voordat zij een van de volgende activiteiten uitoefenen:
a)
de in- of uitvoer van gefluoreerde broeikasgassen en van producten en apparatuur die gefluoreerde broeikasgassen bevatten, behalve in het geval van tijdelijke opslag zoals gedefinieerd in artikel 5, punt 17), van Verordening (EU) nr. 952/2013;
b)
het indienen van een verklaring op grond van artikel 17, lid 3;
c)
het ontvangen van een quotumtoewijzing voor het in de handel brengen van fluorkoolwaterstoffen overeenkomstig artikel 17, lid 4, of het verrichten of ontvangen van een overdracht van quota overeenkomstig artikel 21, lid 1, of het geven of ontvangen van toestemming voor het gebruik van quota overeenkomstig artikel 21, lid 2, of het delegeren van die toestemming voor het gebruik van quota overeenkomstig artikel 21, lid 3;
d)
het leveren of ontvangen van fluorkoolwaterstoffen voor de in artikel 16, lid 2, punten a) tot en met e), vermelde doeleinden;
e)
het uitoefenen van alle andere activiteiten waarover uit hoofde van artikel 26 verslag moet worden uitgebracht;
```

## lk-e1d7a3b8-c7b1-48d3-9a2e-b7c1d9a3000b

- inputSha256: `19d0ad6c40a397c16496baa87d7a93f9c6212623f9098e642f720cf97eec7848`
- dependencyDigests: `{"lk-a13f7e82-e16a-4db8-9ac3-d0a3b7c10005": "95a1c81bc33f85c6049ecaf42e3e129a90c3f582754decac0f80ecf2092bac3f"}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-e1d7a3b8-c7b1-48d3-9a2e-b7c1d9a3000b",
 "kind": "exception",
 "title": "Precharged equipment Article 19 de minimis exemption",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-156e4988-c82a-4661-955d-4c6d0841d0a4"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-f-gas-regulation-2024-573",
   "sourceSha256": "810385c00a3053c7440d6306b918d8bc84bdd02c887984782eedca2ccd534964",
   "passageId": "p-d683eef18976729a43ce29ed",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Dit artikel is niet van toepassing op ondernemingen die per jaar minder dan 10 ton CO2-equivalent aan fluorkoolwaterstoffen in de in lid 1 vermelde producten of apparatuur in de handel brengen."
  },
  {
   "id": "e2",
   "sourceId": "eu-f-gas-regulation-2024-573",
   "sourceSha256": "810385c00a3053c7440d6306b918d8bc84bdd02c887984782eedca2ccd534964",
   "passageId": "p-746bc4119f4312cbc71dfbb0",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de vrijgave door de douane voor vrij verkeer in de Unie of het voor het eerst in de Unie, al dan niet tegen betaling, leveren of beschikbaar stellen aan een andere persoon, of het gebruik van geproduceerde stoffen of van vervaardigde producten of apparatuur, voor eigen gebruik;"
  }
 ],
 "actor": {
  "text": "Undertaking marketing products or equipment within Article 19(1)",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Article 19 does not apply to undertakings placing less than 10 tonnes CO2-equivalent of HFCs in covered products or equipment on market per year.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "Annual aggregate is less than 10 tonnes CO2-equivalent of HFCs placed on the market in the products/equipment described in Article 19(1); exactly 10 tonnes is outside this exemption.",
   "evidenceIds": [
    "e1",
    "e2"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Conditional relevance: an HVAC/construction undertaking may itself be the relevant importer, manufacturer, first placer or supplier; its business sector alone does not establish that role. Ordinary installation of equipment already lawfully placed on the EU market does not by itself trigger first-placement/import obligations. Verify the actual transaction, product and operator role; no default legal compliance determination.",
  "Source basis: Regulation (EU) 2024/573, archived Dutch text; official EUR-Lex https://eur-lex.europa.eu/eli/reg/2024/573/oj and Commission stakeholder guidance https://climate.ec.europa.eu/areas-action/fluorinated-greenhouse-gases/stakeholder-obligations/f-gases-equipment-and-products_en. Research only; independent review and any subsequent amendments remain to be checked.",
  "A contractor below the threshold may still need F-gas portal registration and other declarations or restrictions under distinct provisions; this is not a general exemption."
 ],
 "relationships": [
  {
   "type": "EXCEPTION_TO",
   "target": "lk-a13f7e82-e16a-4db8-9ac3-d0a3b7c10005",
   "evidenceIds": [
    "e1"
   ],
   "note": "Article 19(6) limits Article 19 applicability, not the general Regulation."
  }
 ]
}
```

### eu-f-gas-regulation-2024-573 p-d02b3ed320151f62d82ea898 (context)

```text
Artikel 19
Met fluorkoolwaterstoffen voorgevulde producten of apparatuur
1.
Met in deel 1 van bijlage I vermelde stoffen voorgevulde koeling- en klimaatregelingsapparatuur, warmtepompen en doseerinhalatoren worden niet in de handel gebracht, tenzij die stoffen waarmee die producten of apparatuur zijn (is) voorgevuld, zijn opgenomen in de in dit hoofdstuk bedoelde quotumregeling.
Het in de eerste alinea vastgestelde verbod is met ingang van 1 januari 2025 van toepassing op dergelijke doseerinhalatoren.
2.
Bij het in de handel brengen van de in lid 1 bedoelde voorgevulde producten of apparatuur moeten fabrikanten en importeurs van producten of apparatuur ervoor zorgen dat de naleving van lid 1 volledig gedocumenteerd is en stellen zij in dat verband een conformiteitsverklaring op.
Door de opstelling van de conformiteitsverklaring nemen de fabrikanten en importeurs van producten of apparatuur de verantwoordelijkheid op zich voor de naleving van dit lid en lid 1.
Fabrikanten en importeurs van producten of apparatuur bewaren de documentatie en de conformiteitsverklaring gedurende een periode van minstens vijf jaar nadat die producten of apparatuur in de handel zijn (is) gebracht en zij stellen die op verzoek ter beschikking van de bevoegde autoriteit van de betrokken lidstaat of van de Commissie.
3.
Indien fluorkoolwaterstoffen in de in lid 1 vermelde producten of apparatuur niet vóór het vullen van de producten of apparatuur in de handel zijn gebracht, zorgen de importeurs van die producten of apparatuur er met ingang van 30 april 2025 en vervolgens elk jaar voor dat de nauwkeurigheid van de documentatie, de conformiteitsverklaring en de waarheidsgetrouwheid van hun verslag op grond van artikel 26, lid 7, voor het voorafgaande kalenderjaar, met een redelijke mate van zekerheid, door een onafhankelijke, in het F-gasportaal geregistreerde auditor wordt bevestigd.
De onafhankelijke auditor is:
a)
ofwel erkend op grond van Richtlijn 2003/87/EG van het Europees Parlement en de Raad ( 3 ), ofwel
b)
overeenkomstig de wetgeving van de betrokken lidstaat geaccrediteerd om financiële staten te verifiëren.
4.
De Commissie bepaalt, door middel van uitvoeringshandelingen, de nadere regelingen met betrekking tot de in lid 2 bedoelde conformiteitsverklaring, de verificatie door de onafhankelijke auditor en de accreditatie van auditors. Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
5.
Een importeur van de in lid 1 bedoelde producten of apparatuur die geen vestiging binnen de Unie heeft, wijst een enige vertegenwoordiger met een vestiging binnen de Unie aan die de volledige verantwoordelijkheid voor de naleving van deze verordening op zich neemt. De enige vertegenwoordiger kan dezelfde zijn als die welke is aangewezen op grond van artikel 8 van Verordening (EG) nr. 1907/2006.
```

### eu-f-gas-regulation-2024-573 p-d683eef18976729a43ce29ed (cited)

```text
6.
Dit artikel is niet van toepassing op ondernemingen die per jaar minder dan 10 ton CO2-equivalent aan fluorkoolwaterstoffen in de in lid 1 vermelde producten of apparatuur in de handel brengen.
```

### eu-f-gas-regulation-2024-573 p-b60938ae851225d69f19cce3 (context)

```text
Artikel 20
Het F-gasportaal
1.
De Commissie zet een elektronisch systeem op voor het beheer van de quotumregeling, de vergunningsvereisten voor in- en uitvoer en de rapportageverplichtingen inzake gefluoreerde broeikasgassen (“het F-gasportaal”), en zorgt voor de werking ervan.
2.
De Commissie zorgt voor de interconnectie van het F-gasportaal met de EU-éénloketomgeving voor de douane door middel van het bij Verordening (EU) 2022/2399 ingestelde EU-douane-éénloketsysteem voor de uitwisseling van certificaten (EU CSW-CERTEX).
3.
De lidstaten zorgen voor de interconnectie van hun nationale éénloketomgevingen voor de douane met het EU CSW-CERTEX met het oog op de uitwisseling van informatie met het F-gasportaal.
4.
Ondernemingen moeten over een geldige registratie in het F-gasportaal beschikken voordat zij een van de volgende activiteiten uitoefenen:
a)
de in- of uitvoer van gefluoreerde broeikasgassen en van producten en apparatuur die gefluoreerde broeikasgassen bevatten, behalve in het geval van tijdelijke opslag zoals gedefinieerd in artikel 5, punt 17), van Verordening (EU) nr. 952/2013;
b)
het indienen van een verklaring op grond van artikel 17, lid 3;
c)
het ontvangen van een quotumtoewijzing voor het in de handel brengen van fluorkoolwaterstoffen overeenkomstig artikel 17, lid 4, of het verrichten of ontvangen van een overdracht van quota overeenkomstig artikel 21, lid 1, of het geven of ontvangen van toestemming voor het gebruik van quota overeenkomstig artikel 21, lid 2, of het delegeren van die toestemming voor het gebruik van quota overeenkomstig artikel 21, lid 3;
d)
het leveren of ontvangen van fluorkoolwaterstoffen voor de in artikel 16, lid 2, punten a) tot en met e), vermelde doeleinden;
e)
het uitoefenen van alle andere activiteiten waarover uit hoofde van artikel 26 verslag moet worden uitgebracht;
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

## lk-e71f8a2c-a72c-4bd9-8e61-dc39a7b20008

- inputSha256: `4c6d14242bc748adf986e5b8d55f6d93ae3ebaf36ff60d7316e9e114d087003c`
- dependencyDigests: `{"lk-09b3e1a7-e16a-4db8-9ac3-d0a3b7c10007": "a3e40c52566c725d47c2a006bed1cc9f9381d9cc050b374f45760b2d1cefab6a"}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-e71f8a2c-a72c-4bd9-8e61-dc39a7b20008",
 "kind": "deadline",
 "title": "Precharged equipment verification report submission threshold",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-156e4988-c82a-4661-955d-4c6d0841d0a4"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-f-gas-regulation-2024-573",
   "sourceSha256": "810385c00a3053c7440d6306b918d8bc84bdd02c887984782eedca2ccd534964",
   "passageId": "p-007e898595e952ff18898ec2",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Uiterlijk op 30 april 2025 en vervolgens elk jaar dient elke importeur van apparatuur die de in artikel 19 bedoelde voorgevulde apparatuur met ten minste 1 000 ton CO2-equivalent aan fluorkoolwaterstoffen in de handel heeft gebracht, en waarbij die fluorkoolwaterstoffen niet vóór het vullen van de apparatuur in de handel zijn gebracht, bij de Commissie een op grond van artikel 19, lid 3, opgesteld verificatieverslag in."
  },
  {
   "id": "e2",
   "sourceId": "eu-f-gas-regulation-2024-573",
   "sourceSha256": "810385c00a3053c7440d6306b918d8bc84bdd02c887984782eedca2ccd534964",
   "passageId": "p-746bc4119f4312cbc71dfbb0",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de vrijgave door de douane voor vrij verkeer in de Unie of het voor het eerst in de Unie, al dan niet tegen betaling, leveren of beschikbaar stellen aan een andere persoon, of het gebruik van geproduceerde stoffen of van vervaardigde producten of apparatuur, voor eigen gebruik;"
  }
 ],
 "actor": {
  "text": "Importer of Article 19 precharged equipment",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Submit Article 19(3) verification report to Commission where threshold and prior-market conditions apply.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "Importer places Article 19 precharged equipment containing at least 1,000 tonnes CO2-equivalent of HFCs on the market and those HFCs were not previously placed on the market before filling; both conditions must be satisfied.",
   "evidenceIds": [
    "e1",
    "e2"
   ]
  }
 ],
 "exceptions": [],
 "timing": [
  {
   "text": "30 April 2025 and annually thereafter.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Conditional relevance: an HVAC/construction undertaking may itself be the relevant importer, manufacturer, first placer or supplier; its business sector alone does not establish that role. Ordinary installation of equipment already lawfully placed on the EU market does not by itself trigger first-placement/import obligations. Verify the actual transaction, product and operator role; no default legal compliance determination.",
  "Source basis: Regulation (EU) 2024/573, archived Dutch text; official EUR-Lex https://eur-lex.europa.eu/eli/reg/2024/573/oj and Commission stakeholder guidance https://climate.ec.europa.eu/areas-action/fluorinated-greenhouse-gases/stakeholder-obligations/f-gases-equipment-and-products_en. Research only; independent review and any subsequent amendments remain to be checked.",
  "Archived Dutch Article 26(7) says annually after 30 April 2025; the official English text states 30 April 2025 without repeating the annual phrase in this paragraph. Article 19(3) expressly requires annual verification. Do not infer the final recurring submission rule from one language alone; check current corrigenda and Commission reporting guidance before application."
 ],
 "relationships": [
  {
   "type": "DEPENDS_ON",
   "target": "lk-09b3e1a7-e16a-4db8-9ac3-d0a3b7c10007",
   "evidenceIds": [
    "e1"
   ],
   "note": "The report is the verification report issued pursuant to Article 19(3)."
  }
 ]
}
```

### eu-f-gas-regulation-2024-573 p-f035e43d85fcbd96c49bcc2c (context)

```text
Artikel 25
Handel met staten of regionale organisaties voor economische integratie die geen partij zijn bij het protocol
1.
De in- en uitvoer van fluorkoolwaterstoffen en van producten en apparatuur die fluorkoolwaterstoffen bevatten of nodig hebben voor hun werking, uit en naar een staat of regionale organisatie voor economische integratie die niet heeft ingestemd om te worden gebonden door de bepalingen van het protocol inzake die gassen, is met ingang van 1 januari 2028 verboden.
2.
De Commissie is bevoegd om overeenkomstig artikel 32 gedelegeerde handelingen vast te stellen om deze verordening aan te vullen met regels voor het in het vrije verkeer brengen en het uitvoeren van producten en apparatuur die worden ingevoerd uit of uitgevoerd naar een staat of regionale organisatie voor economische integratie in de zin van lid 1, en die werden geproduceerd met gebruikmaking van fluorkoolwaterstoffen maar geen gassen bevatten die met zekerheid als fluorkoolwaterstoffen kunnen worden geïdentificeerd, alsook met regels voor de identificatie van dergelijke producten en apparatuur. Bij de vaststelling van die gedelegeerde handelingen houdt de Commissie rekening met de relevante besluiten van de partijen bij het protocol en, wat de regels voor de identificatie van dergelijke producten en apparatuur betreft, met periodieke technische aanwijzingen aan de partijen bij het protocol.
3.
In afwijking van lid 1 kan de Commissie door middel van uitvoeringshandelingen toestemming verlenen voor handel in fluorkoolwaterstoffen en in producten en apparatuur die fluorkoolwaterstoffen bevatten of nodig hebben voor hun werking of die met een of meer van dergelijke gassen zijn vervaardigd, met een staat of regionale organisatie voor economische integratie in de zin van lid 1, voor zover in een vergadering van de partijen bij het protocol op grond van artikel 4, lid 8, van het protocol is vastgesteld dat die staat of regionale organisatie voor economische integratie volledig aan het protocol voldoet en daaromtrent de in artikel 7 van het protocol gespecificeerde gegevens heeft verstrekt. Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
4.
Onder voorbehoud van een door de partijen bij het protocol genomen besluit zoals bedoeld in lid 2, geldt lid 1 voor niet onder het protocol vallende gebieden op dezelfde wijze als dergelijke besluiten gelden voor staten of regionale organisaties voor economische integratie in de zin van lid 1.
5.
Indien de autoriteiten van een niet onder het protocol vallend gebied volledig aan het protocol hebben voldaan en daaromtrent de in artikel 7 van het protocol gespecificeerde gegevens hebben verstrekt, kan de Commissie door middel van uitvoeringshandelingen besluiten dat sommige of alle bepalingen van lid 1 van dit artikel niet voor dat gebied van toepassing zijn. Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
HOOFDSTUK VI
Rapportage en verzameling van emissiegegevens
```

### eu-f-gas-regulation-2024-573 p-007e898595e952ff18898ec2 (cited)

```text
Artikel 26
Rapportage door de ondernemingen
1.
Uiterlijk op 31 maart 2025 en vervolgens elk jaar rapporteert iedere producent, importeur en exporteur die tijdens het voorgaande kalenderjaar fluorkoolwaterstoffen of hoeveelheden van meer dan een metrische ton of 100 ton CO2-equivalent van andere gefluoreerde broeikasgassen heeft geproduceerd, ingevoerd of uitgevoerd, aan de Commissie de in bijlage IX beschreven gegevens over elk van die stoffen voor het betrokken kalenderjaar. Dit lid is ook van toepassing op alle ondernemingen die een quotum ontvangen op grond van artikel 21, lid 1.
Uiterlijk op 31 maart 2024 en vervolgens elk jaar brengt elke producent of importeur aan wie quota op grond van artikel 17, lid 4, zijn toegewezen of aan wie quota op grond van artikel 21, lid 1, zijn overgedragen, maar die in het voorgaande kalenderjaar geen fluorkoolwaterstoffen in de handel heeft gebracht, verslag uit aan de Commissie door indiening van een “nulrapport”.
2.
Uiterlijk op 31 maart 2025 en vervolgens elk jaar rapporteert elke onderneming die tijdens het voorgaande kalenderjaar fluorkoolwaterstoffen of hoeveelheden van andere gefluoreerde broeikasgassen van meer dan een metrische ton of 100 ton CO2-equivalent heeft vernietigd, aan de Commissie de in bijlage IX beschreven gegevens over elk van die stoffen voor het betrokken kalenderjaar.
3.
Uiterlijk op 31 maart 2025 en vervolgens elk jaar rapporteert elke onderneming die tijdens het voorgaande kalenderjaar 1 000 ton CO2-equivalent of meer van de in bijlage I vermelde gefluoreerde broeikasgassen als grondstof heeft gebruikt, aan de Commissie de in bijlage IX beschreven gegevens over elk van die stoffen voor het betrokken kalenderjaar.
4.
Uiterlijk op 31 maart 2025 en vervolgens elk jaar rapporteert elke onderneming die tijdens het voorgaande kalenderjaar 10 ton CO2-equivalent of meer fluorkoolwaterstoffen of 100 ton CO2-equivalent of meer gefluoreerde broeikasgassen in producten of apparatuur in de handel heeft gebracht, aan de Commissie de in bijlage IX beschreven gegevens over elk van die stoffen voor het betrokken kalenderjaar.
5.
Uiterlijk op 31 maart 2025 en vervolgens elk jaar rapporteert elke onderneming die hoeveelheden fluorkoolwaterstoffen zoals bedoeld in artikel 16, lid 2, heeft ontvangen, aan de Commissie de in bijlage IX beschreven gegevens over elk van die stoffen voor het betrokken kalenderjaar.
Uiterlijk op 31 maart 2025 en vervolgens elk jaar rapporteert elke producent of importeur die fluorkoolwaterstoffen in de handel heeft gebracht voor de productie van doseerinhalatoren voor de toediening van farmaceutische ingrediënten, aan de Commissie de in bijlage IX beschreven gegevens. De fabrikanten van dergelijke doseerinhalatoren rapporteren aan de Commissie de in bijlage IX beschreven gegevens betreffende de ontvangen fluorkoolwaterstoffen.
6.
Uiterlijk op 31 maart 2025 en vervolgens elk jaar rapporteert elke onderneming die hoeveelheden van meer dan een metrische ton of 100 ton CO2-equivalent van andere gefluoreerde broeikasgassen heeft geregenereerd, aan de Commissie de in bijlage IX beschreven gegevens over elk van die stoffen voor het betrokken kalenderjaar.
7.
Uiterlijk op 30 april 2025 en vervolgens elk jaar dient elke importeur van apparatuur die de in artikel 19 bedoelde voorgevulde apparatuur met ten minste 1 000 ton CO2-equivalent aan fluorkoolwaterstoffen in de handel heeft gebracht, en waarbij die fluorkoolwaterstoffen niet vóór het vullen van de apparatuur in de handel zijn gebracht, bij de Commissie een op grond van artikel 19, lid 3, opgesteld verificatieverslag in.
8.
Elke onderneming die uit hoofde van lid 1 rapporteert over het in de handel brengen tijdens het voorgaande kalenderjaar van 1 000 ton of meer CO2-equivalent aan fluorkoolwaterstoffen, ziet er bovendien op toe dat uiterlijk op 30 april 2025 en vervolgens elk jaar de waarheidsgetrouwheid van zijn rapportage door een onafhankelijke auditor met een redelijke mate van zekerheid wordt bevestigd. De auditor is geregistreerd in het F-gasportaal en is geaccrediteerd:
```

### eu-f-gas-regulation-2024-573 p-b30ff9f2b5c225d8d4686577 (context)

```text
a)
op grond van Richtlijn 2003/87/EG, of
b)
overeenkomstig de wetgeving van de betrokken lidstaat om financiële staten te verifiëren.
De in artikel 16, lid 2, punt c), bedoelde transacties worden geverifieerd ongeacht de hoeveelheden in kwestie.
De Commissie kan een onderneming verzoeken om de waarheidsgetrouwheid van haar rapportage, met een redelijke mate van zekerheid, te laten bevestigen door een onafhankelijke auditor, ongeacht de hoeveelheden in kwestie, indien dat nodig is om te bevestigen dat die onderneming voldoet aan de voorschriften van deze verordening.
De Commissie kan door middel van uitvoeringshandelingen de nadere gegevens van de verificatie van rapporten en van de accreditatie van auditors specificeren. Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
9.
De in dit artikel bedoelde rapportage en verificatie gebeuren via het F-gasportaal.
De Commissie kan door middel van uitvoeringshandelingen de vorm voor het indienen van de in dit artikel bedoelde verslagen vaststellen. Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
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

