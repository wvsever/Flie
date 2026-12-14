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
  "detail": "run by the remote factory executor at 92f6a0a54d18627ed884295cdf017bb5c30d7047"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 2.2,
  "detail": "run by the remote factory executor at 92f6a0a54d18627ed884295cdf017bb5c30d7047"
 }
]
```

## lk-e24c7a19-a37b-4ce2-9d81-b6c21f3a0006

- inputSha256: `937242c7ea135f01ab1dbfa757ac3c3c041c8499548a94d88fe83f77562e3eeb`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-e24c7a19-a37b-4ce2-9d81-b6c21f3a0006",
 "kind": "prohibition",
 "title": "F-gas small air-to-air split system market restriction",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-156e4988-c82a-4661-955d-4c6d0841d0a4"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-f-gas-regulation-2024-573",
   "sourceSha256": "810385c00a3053c7440d6306b918d8bc84bdd02c887984782eedca2ccd534964",
   "passageId": "p-751c2ba6c5c0a785af812f11",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Lucht-lucht-splitsystemen met een nominaal vermogen tot en met 12 kW die gefluoreerde broeikasgassen met een GWP van 150 of meer bevatten of nodig hebben voor hun werking, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen;"
  },
  {
   "id": "e2",
   "sourceId": "eu-f-gas-regulation-2024-573",
   "sourceSha256": "810385c00a3053c7440d6306b918d8bc84bdd02c887984782eedca2ccd534964",
   "passageId": "p-751c2ba6c5c0a785af812f11",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "1 januari 2029"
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
  "text": "Annex IV point 9(c) lists air-to-air split systems rated up to and including 12 kW containing or relying on F-gases with GWP at least 150 for restriction.",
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
   "text": "From 1 January 2029.",
   "evidenceIds": [
    "e1",
    "e2"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Verify Annex IV category, Article 11 scope and exceptions, Article 13(19) commissioning restrictions separately, and subsequent amendments.",
  "Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."
 ]
}
```

### eu-f-gas-regulation-2024-573 p-010a59e2abf22e1aefe376c8 (context)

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

### eu-f-gas-regulation-2024-573 p-751c2ba6c5c0a785af812f11 (cited)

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

### eu-f-gas-regulation-2024-573 p-140fd374db944886d9764c84 (context)

```text
12) Vensters voor particuliere woningen die in bijlage I opgenomen gefluoreerde broeikasgassen bevatten.
4 juli 2007
13) Andere vensters die in bijlage I opgenomen gefluoreerde broeikasgassen bevatten.
4 juli 2008
14) Schoeisel dat in bijlage I opgenomen gefluoreerde broeikasgassen bevat.
4 juli 2006
15) Banden die in bijlage I opgenomen gefluoreerde broeikasgassen bevatten.
4 juli 2007
16) Ééncomponentschuimen die in bijlage I opgenomen gefluoreerde broeikasgassen met een GWP van 150 of meer bevatten, behalve indien dat nodig is om aan nationale veiligheidsnormen te voldoen.
4 juli 2008
17) Schuimen:
a) Geëxtrudeerd polystyreenschuim (XPS) dat HFK’s met een GWP van 150 of meer bevatten, behalve indien dat nodig is om aan nationale veiligheidsnormen te voldoen;
1 januari 2020
b) Ander schuim dan geëxtrudeerd polystyreenschuim (XPS) dat HFK’s met een GWP van 150 of meer bevat, behalve indien dat nodig is om aan nationale veiligheidsnormen te voldoen;
1 januari 2023
c) Soorten schuim die gefluoreerde broeikasgassen bevatten, behalve indien dat nodig is om aan veiligheidseisen te voldoen.
1 januari 2033
18) Aerosolen die in de handel worden gebracht om aan het grote publiek voor amusements- of decoratiedoeleinden te worden verkocht, zoals opgenomen in punt 40 van bijlage XVII bij Verordening (EG) nr. 1907/2006, en signaalhoornen die HFK’s met een GWP van 150 of meer bevatten.
4 juli 2009
19) Technische aerosolen:
```

## lk-e731b69a-e25a-4b13-8c40-8df9b31c000f

- inputSha256: `594ec08f2324830f6e7f6f3d71491fb563dc7fca865c659b7e74f9aa22f64960`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-e731b69a-e25a-4b13-8c40-8df9b31c000f",
 "kind": "exception",
 "title": "Repair parts for existing restricted F-gas equipment",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-156e4988-c82a-4661-955d-4c6d0841d0a4"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-f-gas-regulation-2024-573",
   "sourceSha256": "810385c00a3053c7440d6306b918d8bc84bdd02c887984782eedca2ccd534964",
   "passageId": "p-72af2cdf20072e9576b288ef",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "In afwijking van de eerste alinea is het in de handel brengen van onderdelen van producten en apparatuur die nodig zijn voor de reparatie en de service van de in bijlage IV vermelde bestaande apparatuur toegestaan, mits de reparatie of de service niet leidt tot:"
  },
  {
   "id": "e2",
   "sourceId": "eu-f-gas-regulation-2024-573",
   "sourceSha256": "810385c00a3053c7440d6306b918d8bc84bdd02c887984782eedca2ccd534964",
   "passageId": "p-72af2cdf20072e9576b288ef",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "een verhoging van de capaciteit van het product of de apparatuur;"
  },
  {
   "id": "e3",
   "sourceId": "eu-f-gas-regulation-2024-573",
   "sourceSha256": "810385c00a3053c7440d6306b918d8bc84bdd02c887984782eedca2ccd534964",
   "passageId": "p-72af2cdf20072e9576b288ef",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "een toename van de hoeveelheid gefluoreerde broeikasgassen in het product of de apparatuur, of"
  },
  {
   "id": "e4",
   "sourceId": "eu-f-gas-regulation-2024-573",
   "sourceSha256": "810385c00a3053c7440d6306b918d8bc84bdd02c887984782eedca2ccd534964",
   "passageId": "p-72af2cdf20072e9576b288ef",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "een verandering in het gebruikte type gefluoreerde broeikasgassen die zou leiden tot een toename van het aardopwarmingsvermogen van het gebruikte gefluoreerde broeikasgas."
  }
 ],
 "actor": {
  "text": "Undertaking placing repair or service parts on market",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4"
  ]
 },
 "action": {
  "text": "May place necessary repair/service parts for existing Annex IV equipment on market if repair does not increase capacity, gas charge or GWP.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4"
  ]
 },
 "conditions": [
  {
   "text": "Existing Annex IV equipment; necessary repair or servicing parts; no increase of specified parameters.",
   "evidenceIds": [
    "e1",
    "e2",
    "e3",
    "e4"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Check equipment classification, gas annex, role, exemptions, applicable implementing acts and Belgian implementation.",
  "Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."
 ]
}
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

## lk-e9a1d3c7-e4b7-4a2d-9f31-c1b8d7a2000a

- inputSha256: `7f8ae3a0e292ba295a5194c63b961d2ad35da5995932cbbb6f51ed39a627922f`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-e9a1d3c7-e4b7-4a2d-9f31-c1b8d7a2000a",
 "kind": "prohibition",
 "title": "HFC trade with non-party states from 2028",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-156e4988-c82a-4661-955d-4c6d0841d0a4"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-f-gas-regulation-2024-573",
   "sourceSha256": "810385c00a3053c7440d6306b918d8bc84bdd02c887984782eedca2ccd534964",
   "passageId": "p-f035e43d85fcbd96c49bcc2c",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De in- en uitvoer van fluorkoolwaterstoffen en van producten en apparatuur die fluorkoolwaterstoffen bevatten of nodig hebben voor hun werking, uit en naar een staat of regionale organisatie voor economische integratie die niet heeft ingestemd om te worden gebonden door de bepalingen van het protocol inzake die gassen, is met ingang van 1 januari 2028 verboden."
  },
  {
   "id": "e2",
   "sourceId": "eu-f-gas-regulation-2024-573",
   "sourceSha256": "810385c00a3053c7440d6306b918d8bc84bdd02c887984782eedca2ccd534964",
   "passageId": "p-f035e43d85fcbd96c49bcc2c",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "In afwijking van lid 1 kan de Commissie door middel van uitvoeringshandelingen toestemming verlenen voor handel in fluorkoolwaterstoffen en in producten en apparatuur die fluorkoolwaterstoffen bevatten of nodig hebben voor hun werking of die met een of meer van dergelijke gassen zijn vervaardigd,"
  },
  {
   "id": "e3",
   "sourceId": "eu-f-gas-regulation-2024-573",
   "sourceSha256": "810385c00a3053c7440d6306b918d8bc84bdd02c887984782eedca2ccd534964",
   "passageId": "p-f035e43d85fcbd96c49bcc2c",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "voor zover in een vergadering van de partijen bij het protocol op grond van artikel 4, lid 8, van het protocol is vastgesteld dat die staat of regionale organisatie voor economische integratie volledig aan het protocol voldoet en daaromtrent de in artikel 7 van het protocol gespecificeerde gegevens heeft verstrekt."
  },
  {
   "id": "e4",
   "sourceId": "eu-f-gas-regulation-2024-573",
   "sourceSha256": "810385c00a3053c7440d6306b918d8bc84bdd02c887984782eedca2ccd534964",
   "passageId": "p-f035e43d85fcbd96c49bcc2c",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Onder voorbehoud van een door de partijen bij het protocol genomen besluit zoals bedoeld in lid 2, geldt lid 1 voor niet onder het protocol vallende gebieden op dezelfde wijze als dergelijke besluiten gelden voor staten of regionale organisaties voor economische integratie in de zin van lid 1."
  },
  {
   "id": "e5",
   "sourceId": "eu-f-gas-regulation-2024-573",
   "sourceSha256": "810385c00a3053c7440d6306b918d8bc84bdd02c887984782eedca2ccd534964",
   "passageId": "p-f035e43d85fcbd96c49bcc2c",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Indien de autoriteiten van een niet onder het protocol vallend gebied volledig aan het protocol hebben voldaan en daaromtrent de in artikel 7 van het protocol gespecificeerde gegevens hebben verstrekt, kan de Commissie door middel van uitvoeringshandelingen besluiten dat sommige of alle bepalingen van lid 1 van dit artikel niet voor dat gebied van toepassing zijn."
  }
 ],
 "actor": {
  "text": "Importer or exporter",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Prohibits HFC trade and trade in products or equipment containing or relying on HFCs with states or regional economic integration organisations not consenting to be bound by the relevant protocol provisions from 1 January 2028.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "Actual import/export involving HFCs or covered products/equipment and a state or regional economic integration organisation not bound by the relevant Protocol provisions; non-covered territories are subject to Article 25(4).",
   "evidenceIds": [
    "e1",
    "e4"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "Article 25(3) Commission implementing-act authorization requires a Meeting of the Parties determination of full compliance and submission of Article 7 data.",
   "evidenceIds": [
    "e2",
    "e3"
   ]
  },
  {
   "text": "Article 25(5) allows Commission implementing acts disapplying some/all paragraph 1 requirements for qualifying non-covered territories.",
   "evidenceIds": [
    "e5"
   ]
  }
 ],
 "timing": [
  {
   "text": "From 1 January 2028; future general prohibition as of 13 December 2026.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Conditional construction-domain relevance: verify whether a Belgian construction/HVAC undertaking actually imports, exports or first places covered gas/products on the Union market. Mere purchase or installation of products already marketed in the EU is not automatically import or first placement.",
  "Research only; Regulation (EU) 2024/573 original EUR-Lex text https://eur-lex.europa.eu/eli/reg/2024/573/oj and archived Dutch source. Check current consolidated text, implementing/delegated acts, gas classification and independent final-digest review. No executable rule.",
  "Determine the actual Protocol status of the trading counterpart and any adopted authorization at the transaction date; do not infer a list of prohibited countries from this proposition. Article 25(2) delegated rules for products made using HFCs are separate."
 ],
 "relationships": []
}
```

### eu-f-gas-regulation-2024-573 p-497598a68edaaeee9122ed45 (context)

```text
Artikel 24
Maatregelen voor het monitoren van de illegale handel
1.
Op basis van de regelmatige monitoring van de handel in gefluoreerde broeikasgassen en de beoordeling van de potentiële risico’s van illegale handel in verband met de verplaatsing van gefluoreerde broeikasgassen en van producten en apparatuur die dergelijke gassen bevatten of nodig hebben voor hun werking, is de Commissie bevoegd om overeenkomstig artikel 32 gedelegeerde handelingen vast te stellen om:
a)
deze verordening aan te vullen middels precisering van de criteria waarmee de bevoegde autoriteiten van de lidstaten rekening moeten houden wanneer zij overeenkomstig artikel 29 controles uitvoeren om vast te stellen of ondernemingen hun verplichtingen uit hoofde van deze verordening nakomen;
b)
deze verordening aan te vullen middels precisering van de vereisten die moeten worden gecontroleerd bij de controle, overeenkomstig artikel 23, op gefluoreerde broeikasgassen en op producten en apparatuur die dergelijk gassen bevatten of nodig hebben voor hun werking, die onder tijdelijke opslag of onder een douaneprocedure zoals een douane-entrepot of de vrije zone worden geplaatst, of die worden doorgevoerd door het douanegebied van de Unie;
c)
deze verordening te wijzigen middels de toevoeging van traceringsmethoden voor in de handel gebrachte gefluoreerde broeikasgassen met het oog op de monitoring, overeenkomstig artikel 22, op de in- en uitvoer van gefluoreerde broeikasgassen en van producten en apparatuur die dergelijke gassen bevatten of nodig hebben voor hun werking, en die onder tijdelijke opslag of onder een douaneprocedure zijn geplaatst.
2.
Bij de vaststelling van een gedelegeerde handeling uit hoofde van lid 1 houdt de Commissie rekening met de milieuvoordelen en sociaaleconomische effecten van de uit hoofde van de punten a), b) en c) van dat lid vast te stellen methode.
```

### eu-f-gas-regulation-2024-573 p-f035e43d85fcbd96c49bcc2c (cited)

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

### eu-f-gas-regulation-2024-573 p-007e898595e952ff18898ec2 (context)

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

## lk-e9b302f1-a16b-46c8-8d3f-7c9e24b10008

- inputSha256: `7f645b6505da64f64d965a880ef52df0a028677dc75b00634af5e742fd218a7c`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-e9b302f1-a16b-46c8-8d3f-7c9e24b10008",
 "kind": "obligation",
 "title": "Electrical switchgear derogation evidence retention",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-156e4988-c82a-4661-955d-4c6d0841d0a4"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-f-gas-regulation-2024-573",
   "sourceSha256": "810385c00a3053c7440d6306b918d8bc84bdd02c887984782eedca2ccd534964",
   "passageId": "p-ef8ef78537b4c0dc2cbb41c4",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Wanneer een in lid 10, 11, 12, 13, 14 of 15 bedoelde afwijking van toepassing is, bewaart de exploitant gedurende ten minste vijf jaar documentatie ter staving van de afwijking en stelt hij die op verzoek ter beschikking van de bevoegde autoriteit van de betrokken lidstaat of van de Commissie."
  }
 ],
 "actor": {
  "text": "Operator",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Keep documentation substantiating an Article 13(10)–(15) derogation and make available on request to competent authority or Commission.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [
  {
   "text": "At least five years.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Check equipment or foam classification, gas annex, role, exemptions, applicable implementing acts and Belgian implementation.",
  "Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."
 ]
}
```

### eu-f-gas-regulation-2024-573 p-0544b893f398c4d415cb59fa (context)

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

### eu-f-gas-regulation-2024-573 p-ef8ef78537b4c0dc2cbb41c4 (cited)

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

### eu-f-gas-regulation-2024-573 p-84e47be6a96f0374bd860480 (context)

```text
18.
Onderdelen van apparatuur mogen worden geïnstalleerd voor de reparatie of de service van bestaande elektrische schakelinrichtingen mits daarbij geen verandering in het gebruikte type gefluoreerde broeikasgassen plaatsvindt die leidt tot een toename van het aardopwarmingsvermogen van de gebruikte gefluoreerde broeikasgassen of van de hoeveelheid gefluoreerde broeikasgassen in de apparatuur.
▼C2
19.
Het is verboden in punt 2, b), punt 4, punt 5, c), punt 7, b), c) en d), punt 8, b) tot en met e), punt 9, b) tot en met f), punt 11, c), punt 17, c), en punt 19, b), van bijlage IV vermelde apparatuur in bedrijf te stellen, of de daarin vermelde producten te gebruiken, na de respectieve verbodsdatum die in die punten is vermeld, tenzij de exploitant kan aantonen dat:
a)
het volgens de relevante veiligheidseisen op de specifieke locatie niet is toegestaan apparatuur te installeren of producten te gebruiken die gefluoreerde broeikasgassen gebruiken met een lager aardopwarmingsvermogen dan overeenkomstig de respectieve bepalingen verboden is, of
b)
de apparatuur of het product in de handel is gebracht vóór de relevante verbodsdatum als vermeld in bijlage IV.
▼B
20.
De exploitant bewaart gedurende ten minste vijf jaar de in lid 19 bedoelde documentatie ter staving en stelt die op verzoek ter beschikking van de bevoegde autoriteit van de betrokken lidstaat of van de Commissie.
HOOFDSTUK IV
Productierechten en vermindering van de in handel gebrachte hoeveelheid fluorkoolwaterstoffen
```

## lk-f2be4a58-a39d-4c72-9b56-8e21d4f9a013

- inputSha256: `3a166c379312865ecb70ec8ce7e67bf0e68f2118fd70a2ca3f3a2f2137816293`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-f2be4a58-a39d-4c72-9b56-8e21d4f9a013",
 "kind": "definition",
 "title": "GWP calculation of a gas mixture",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-156e4988-c82a-4661-955d-4c6d0841d0a4"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-f-gas-regulation-2024-573",
   "sourceSha256": "810385c00a3053c7440d6306b918d8bc84bdd02c887984782eedca2ccd534964",
   "passageId": "p-e518f234a01eae22fa00e0f9",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Het GWP van een mengsel wordt berekend als een gewogen gemiddelde, afgeleid van de som van de massafracties van de individuele stoffen vermenigvuldigd met het GWP ervan, tenzij anders is aangegeven, met inbegrip van stoffen die geen gefluoreerde broeikasgassen zijn."
  }
 ],
 "actor": {
  "text": "Calculation of gas mixture GWP under Annex VI",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Calculate weighted average of component mass fractions times their GWP, including non-fluorinated substances unless indicated otherwise.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Check gas annex classification, equipment category, role, exemptions and implementing/national rules. https://eur-lex.europa.eu/eli/reg/2024/573/oj",
  "Research draft from assigned archived passage; independently check complete surrounding provisions and applicability. Empty arrays do not assert absence of conditions or exceptions."
 ]
}
```

### eu-f-gas-regulation-2024-573 p-a78c1685ac2239c6e6427d12 (context)

```text
a) die HFK’s bevatten met een GWP van 150 of meer, behalve indien dat nodig is om aan nationale veiligheidsnormen te voldoen of indien die voor medische toepassingen worden gebruikt;
1 januari 2018
b) die gefluoreerde broeikasgassen bevatten, behalve indien dat nodig is om aan veiligheidseisen te voldoen of indien die voor medische toepassingen worden gebruikt.
1 januari 2030
20) Producten voor persoonlijke verzorging (bijv. mousse, crèmes, schuim, vloeistoffen of sprays) die gefluoreerde broeikasgassen bevatten.
1 januari 2025
21) Apparatuur voor het koelen van de huid die gefluoreerde broeikasgassen met een GWP van 150 of meer bevat of nodig heeft voor haar werking, behalve indien die voor medische toepassingen wordt gebruikt.
1 januari 2025
(1)
Voor de toepassing van deze verordening worden vaste warmtepompen en klimaatregelingsapparatuur met twee luchtkanalen als “split” (categorie 9) beschouwd en aan dezelfde eisen onderworpen.
Punt 1 is van toepassing op niet-navulbare houders, namelijk:
a)
houders die niet kunnen worden bijgevuld zonder daartoe te worden aangepast, en
b)
houders die bijgevuld zouden kunnen worden, maar die worden ingevoerd of in de handel worden gebracht zonder dat erin is voorzien dat die voor navulling worden teruggezonden.
BIJLAGE V
Productierechten voor het in de handel brengen van fluorkoolwaterstoffen
De in artikel 14, lid 3, bedoelde productierechten voor fluorkoolwaterstoffen, uitgedrukt in ton CO2-equivalenten, voor elke producent worden als volgt berekend:
a)
voor de periode 1 januari 2025 tot 31 december 2028, 60 % van het jaargemiddelde van zijn productie in de periode 2011-2013;
```

### eu-f-gas-regulation-2024-573 p-e518f234a01eae22fa00e0f9 (cited)

```text
b)
voor de periode 1 januari 2029 tot 31 december 2033, 30 % van het jaargemiddelde van zijn productie in de periode 2011-2013;
c)
voor de periode 1 januari 2034 tot 31 december 2035, 20 % van het jaargemiddelde van zijn productie in de periode 2011-2013;
d)
voor de periode 1 januari 2036 en daarna, 15 % van het jaargemiddelde van zijn productie in de periode 2011-2013.
BIJLAGE VI
Methode voor de berekening van het in artikel 3, lid 1, bedoelde GWP van een mengsel
Het GWP van een mengsel wordt berekend als een gewogen gemiddelde, afgeleid van de som van de massafracties van de individuele stoffen vermenigvuldigd met het GWP ervan, tenzij anders is aangegeven, met inbegrip van stoffen die geen gefluoreerde broeikasgassen zijn.
Σ (stof X % × GWP) + (stof Y % × GWP) + … (stof N % × GWP), waarbij % de gewichtsbijdrage is met een tolerantie in gewicht van +/- 1 %.
Bijvoorbeeld: toepassing van de formule op een gasmengsel bestaande uit 60 % dimethylether, 10 % HKF-152a en 30 % isobutaan:
Σ (60 % × 1) + (10 % × 124) + (30 % × 0)
Totaal GWP = 13,0
Het GWP van de volgende niet-gefluoreerde stoffen wordt gebruikt om het GWP van mengsels te berekenen. Voor andere stoffen die niet in deze bijlage zijn opgenomen, is de standaardwaarde 0 van toepassing. Alleen emissieve componenten die in grote lijnen dezelfde functie vervullen, zijn relevant voor de berekening van het GWP.
Stof
GWP 100 (1)
Triviale naam
Industriële benaming
Molecuulformule
methaan
```

### eu-f-gas-regulation-2024-573 p-2286bc285d1013bedd6b7b35 (context)

```text
CH4
27,9
distikstofoxide
N2O
273
dimethylether
CH3OCH3
1 (2)
methyleenchloride
CH2Cl2
11,2
methylchloride
CH3Cl
5,54
chloroform
CHC13
20,6
ethaan
R-170
CH3CH3
```

