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
  "seconds": 8.0,
  "detail": "run by the remote factory executor at 0a18e46e886925aaea29efdfad387af7dbdee122"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 2.4,
  "detail": "run by the remote factory executor at 0a18e46e886925aaea29efdfad387af7dbdee122"
 }
]
```

## lk-2afc098e-a8d1-42b7-9c3e-ace8f13b0005

- inputSha256: `64f88ffd7b1266a96f9a5cc2aab60fde2c7749a116b75c168615264b142c42e3`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-2afc098e-a8d1-42b7-9c3e-ace8f13b0005",
 "kind": "obligation",
 "title": "F-gas refillable container return arrangement",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-156e4988-c82a-4661-955d-4c6d0841d0a4"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-f-gas-regulation-2024-573",
   "sourceSha256": "810385c00a3053c7440d6306b918d8bc84bdd02c887984782eedca2ccd534964",
   "passageId": "p-d86417ec4d5d718aa243d0c4",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Ondernemingen die navulbare houders voor gefluoreerde broeikasgassen in de handel brengen, leggen een conformiteitsverklaring over, met inbegrip van bewijs waaruit blijkt dat er bindende regelingen zijn ingevoerd voor het terugzenden van die houders met het oog op navulling, waarbij met name de relevante actoren worden geïdentificeerd, met vermelding van hun verplichtingen en de desbetreffende logistieke regelingen."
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
   "passageId": "p-d86417ec4d5d718aa243d0c4",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De in de eerste alinea bedoelde ondernemingen bewaren de conformiteitsverklaring gedurende een periode van ten minste vijf jaar vanaf het in de handel brengen van de navulbare houders voor gefluoreerde broeikasgassen en stellen die verklaring op verzoek ter beschikking van de bevoegde autoriteit van de betrokken lidstaat of van de Commissie."
  }
 ],
 "actor": {
  "text": "Undertaking placing refillable F-gas containers on market",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Provide declaration of conformity including evidence of binding return-for-refilling arrangements, identifying relevant actors, duties and logistics.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "The undertaking first places refillable F-gas containers on the Union market within Article 3(6). Mere purchase/use of another supplier's containers is not that role.",
   "evidenceIds": [
    "e1",
    "e2"
   ]
  }
 ],
 "exceptions": [],
 "timing": [
  {
   "text": "First placer retains the declaration for at least five years from placing the containers on the market.",
   "evidenceIds": [
    "e3"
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

### eu-f-gas-regulation-2024-573 p-72af2cdf20072e9576b288ef (context)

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

### eu-f-gas-regulation-2024-573 p-d86417ec4d5d718aa243d0c4 (cited)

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

### eu-f-gas-regulation-2024-573 p-e7c29188ad0368c69169cf2c (context)

```text
Niet-hermetisch gesloten, met in bijlage I en in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen gevulde apparatuur mag uitsluitend aan een eindgebruiker worden verkocht indien wordt aangetoond dat de installatie wordt verricht door een overeenkomstig artikel 10 gecertificeerde onderneming.
8.
Alleen ondernemingen met een vestiging binnen de Unie, of die een enige vertegenwoordiger met een vestiging binnen de Unie hebben aangewezen die de volledige verantwoordelijkheid voor de naleving van deze verordening op zich neemt, mogen gefluoreerde broeikasgassen in bulk in de handel brengen en verder leveren. De enige vertegenwoordiger kan de vertegenwoordiger zijn die is aangewezen op grond van artikel 8 van Verordening (EG) nr. 1907/2006.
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

## lk-3e2d71a9-a16b-46c8-8d3f-7c9e24b10005

- inputSha256: `46ccc995836eec1333d62112e865e34fb58c758b7d39372584257d75272f49cd`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-3e2d71a9-a16b-46c8-8d3f-7c9e24b10005",
 "kind": "obligation",
 "title": "F-gas laminated board foam removal infeasibility evidence",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-156e4988-c82a-4661-955d-4c6d0841d0a4"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-f-gas-regulation-2024-573",
   "sourceSha256": "810385c00a3053c7440d6306b918d8bc84bdd02c887984782eedca2ccd534964",
   "passageId": "p-0510d2333c24008666f55ff0",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Wanneer de verwijdering van de schuimen zoals bedoeld in de eerste alinea technisch niet haalbaar is, stelt de eigenaar van het gebouw of de aannemer documenten op waaruit de onhaalbaarheid van de verwijdering in het specifieke geval blijkt."
  },
  {
   "id": "e2",
   "sourceId": "eu-f-gas-regulation-2024-573",
   "sourceSha256": "810385c00a3053c7440d6306b918d8bc84bdd02c887984782eedca2ccd534964",
   "passageId": "p-0510d2333c24008666f55ff0",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Dergelijke documentatie wordt gedurende vijf jaar bewaard en, op verzoek, ter beschikking gesteld van de bevoegde autoriteit van de betrokken lidstaat of van de Commissie."
  }
 ],
 "actor": {
  "text": "Building owner or contractor",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Document why removal of specified laminated-board foams is technically infeasible in the particular case and retain documentation for competent authority or Commission on request.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [
  {
   "text": "Article 8(9) specified foam removal technically infeasible.",
   "evidenceIds": [
    "e1",
    "e2"
   ]
  }
 ],
 "exceptions": [],
 "timing": [
  {
   "text": "Five years.",
   "evidenceIds": [
    "e1",
    "e2"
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

### eu-f-gas-regulation-2024-573 p-dc213f520dbafc20b312bb1a (context)

```text
Artikel 8
Terugwinning en vernietiging
1.
De exploitanten van apparatuur die niet in schuimen opgenomen gefluoreerde broeikasgassen bevat, zorgen ervoor dat die stoffen worden teruggewonnen en, na buitengebruikstelling van de apparatuur, worden gerecycled, geregenereerd of vernietigd.
De terugwinning van die stoffen wordt uitgevoerd door natuurlijke personen die houder zijn van de relevante certificaten zoals bedoeld in artikel 10.
2.
De in lid 1 vastgestelde verplichting is van toepassing op exploitanten van alle volgende stationaire apparatuur:
a)
de koelcircuits van koeling- en klimaatregelingsapparatuur en van warmtepompen;
b)
apparatuur die oplosmiddelen op basis van gefluoreerde broeikasgassen bevat;
c)
brandbeveiligingsapparatuur;
d)
elektrische schakelinrichtingen.
3.
De in lid 1 vastgestelde verplichting is van toepassing op exploitanten van alle volgende mobiele apparatuur:
a)
de koelcircuits van koeleenheden op koelwagens en op koelaanhangwagens;
b)
```

### eu-f-gas-regulation-2024-573 p-0510d2333c24008666f55ff0 (cited)

```text
de koelcircuits van koeleenheden van lichte koelvoertuigen, van gekoelde intermodale containers, met inbegrip van reefers, en van gekoelde treinwagons;
c)
de koelcircuits van klimaatregelingsapparatuur en warmtepompen in zware voertuigen, bestelwagens, niet voor de weg bestemde mobiele machines die worden gebruikt voor landbouw-, mijnbouw- en bouwactiviteiten, treinen, metro’s, trams en vliegtuigen.
4.
Voor de terugwinning van gefluoreerde broeikasgassen uit klimaatregelingsapparatuur in motorvoertuigen die binnen het toepassingsgebied van Richtlijn 2006/40/EG vallen en uit mobiele apparatuur zoals bedoeld in lid 3, punten b) en c), worden uitsluitend natuurlijke personen die houder zijn van minimaal een opleidingsattest overeenkomstig artikel 10, lid 1, tweede alinea, van deze verordening beschouwd als personen die over passende kwalificaties beschikken.
5.
Vanaf 12 maart 2027 is de in lid 1 vastgestelde verplichting van toepassing op exploitanten van mobiele apparatuur uit hoofde van lid 3, punten b) en c).
6.
Teruggewonnen gefluoreerde broeikasgassen zoals vermeld in bijlage I en deel 1 van bijlage II mogen niet worden gebruikt voor het vullen of navullen van apparatuur, tenzij het gas is gerecycled of geregenereerd.
7.
Een onderneming die een houder met in bijlage I en in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen onmiddellijk vóór verwijdering heeft gebruikt, organiseert de terugwinning van alle restgassen om ervoor te zorgen dat die worden gerecycled, geregenereerd of vernietigd.
▼C1
8.
Vanaf 1 januari 2025 zorgen eigenaren van gebouwen en aannemers ervoor dat emissies zo veel mogelijk worden vermeden tijdens renovatie-, opknap- of sloopwerkzaamheden die gepaard gaan met de verwijdering van schuimpanelen die schuimen met in bijlage I en in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen bevatten, door ervoor te zorgen dat die gassen bij het hanteren van de schuimen of de gassen worden vernietigd. Indien die gassen worden teruggewonnen, mag de terugwinning enkel worden uitgevoerd door natuurlijke personen die over passende kwalificaties beschikken.
9.
Vanaf 1 januari 2025 zorgen eigenaren van gebouwen en aannemers ervoor dat emissies zo veel mogelijk worden vermeden tijdens renovatie-, opknap- of sloopwerkzaamheden die gepaard gaan met de verwijdering van schuimen in gelamineerde platen die zijn aangebracht in holle ruimten of opgebouwde structuren en die in bijlage I en in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen bevatten, door ervoor te zorgen dat die gassen bij het hanteren van de schuimen of de gassen worden vernietigd. Indien die gassen worden teruggewonnen, mag de terugwinning enkel worden uitgevoerd door natuurlijke personen die over passende kwalificaties beschikken.
▼B
Wanneer de verwijdering van de schuimen zoals bedoeld in de eerste alinea technisch niet haalbaar is, stelt de eigenaar van het gebouw of de aannemer documenten op waaruit de onhaalbaarheid van de verwijdering in het specifieke geval blijkt. Dergelijke documentatie wordt gedurende vijf jaar bewaard en, op verzoek, ter beschikking gesteld van de bevoegde autoriteit van de betrokken lidstaat of van de Commissie.
10.
Exploitanten van producten en apparatuur die niet in lid 2, 3, 8 of 9 zijn opgenomen en die in bijlage I en in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen bevatten, organiseren de terugwinning van de gassen, tenzij kan worden aangetoond dat dat technisch niet haalbaar is of buitensporige kosten met zich mee zou brengen. De exploitanten zorgen ervoor dat de terugwinning wordt uitgevoerd door natuurlijke personen die over passende kwalificaties beschikken, zodat de gassen worden gerecycled, geregenereerd of vernietigd, of organiseren de vernietiging ervan zonder voorafgaande terugwinning.
```

### eu-f-gas-regulation-2024-573 p-68c90cf2a98151712327a058 (context)

```text
De terugwinning van de in bijlage I en in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen uit klimaatregelingssystemen in motorvoertuigen die buiten het toepassingsgebied van Richtlijn 2006/40/EG van het Europees Parlement en de Raad vallen, wordt uitsluitend uitgevoerd door natuurlijke personen die ten minste houder zijn van een opleidingsattest overeenkomstig artikel 10, lid 1, tweede alinea, van deze verordening.
11.
In deel 1 van bijlage I opgenomen gefluoreerde broeikasgassen, en producten en apparatuur die dergelijke gassen bevatten, mogen alleen worden vernietigd met behulp van de door de partijen bij het protocol goedgekeurde vernietigingstechnologieën.
Andere gefluoreerde broeikasgassen waarvoor nog geen vernietigingstechnologie is goedgekeurd, mogen alleen worden vernietigd met behulp van een vernietigingstechnologie die in overeenstemming is met het Unierecht en het nationale recht inzake afvalstoffen en op voorwaarde dat is voldaan aan de aanvullende vereisten uit hoofde van dat recht.
12.
De Commissie is bevoegd om overeenkomstig artikel 32 gedelegeerde handelingen vast te stellen ter aanvulling van deze verordening door een lijst op te stellen van producten en apparatuur waarvoor de terugwinning van de in de bijlage I en in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen dan wel de vernietiging van producten en apparatuur die dergelijke gassen bevatten zonder voorafgaande terugwinning van die gassen, technisch en economisch haalbaar wordt geacht, indien passend met specificatie van de toe te passen technologieën.
13.
De lidstaten bevorderen de terugwinning, recycling, regeneratie en vernietiging van de in de bijlagen I en II vermelde gefluoreerde broeikasgassen.
```

## lk-5bc8d274-a16b-46c8-8d3f-7c9e24b10004

- inputSha256: `73c3de6f677bdceb852a8eab550a99d71612afe46fa1df4df499372e6f387226`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-5bc8d274-a16b-46c8-8d3f-7c9e24b10004",
 "kind": "obligation",
 "title": "F-gas foam panel removal during building works",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-156e4988-c82a-4661-955d-4c6d0841d0a4"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-f-gas-regulation-2024-573",
   "sourceSha256": "810385c00a3053c7440d6306b918d8bc84bdd02c887984782eedca2ccd534964",
   "passageId": "p-0510d2333c24008666f55ff0",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Vanaf 1 januari 2025 zorgen eigenaren van gebouwen en aannemers ervoor dat emissies zo veel mogelijk worden vermeden tijdens renovatie-, opknap- of sloopwerkzaamheden die gepaard gaan met de verwijdering van schuimpanelen die schuimen met in bijlage I en in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen bevatten, door ervoor te zorgen dat die gassen bij het hanteren van de schuimen of de gassen worden vernietigd."
  },
  {
   "id": "e2",
   "sourceId": "eu-f-gas-regulation-2024-573",
   "sourceSha256": "810385c00a3053c7440d6306b918d8bc84bdd02c887984782eedca2ccd534964",
   "passageId": "p-0510d2333c24008666f55ff0",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Indien die gassen worden teruggewonnen, mag de terugwinning enkel worden uitgevoerd door natuurlijke personen die over passende kwalificaties beschikken."
  }
 ],
 "actor": {
  "text": "Building owner and contractor",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Minimise emissions during renovation, refurbishment or demolition involving removal of specified foam panels by ensuring gases are destroyed when handling foam or gas; recovery only by appropriately qualified natural persons.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [
  {
   "text": "Panels containing foam with Annex I or Annex II section 1 F-gases.",
   "evidenceIds": [
    "e1",
    "e2"
   ]
  }
 ],
 "exceptions": [],
 "timing": [
  {
   "text": "From 1 January 2025.",
   "evidenceIds": [
    "e1",
    "e2"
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

### eu-f-gas-regulation-2024-573 p-dc213f520dbafc20b312bb1a (context)

```text
Artikel 8
Terugwinning en vernietiging
1.
De exploitanten van apparatuur die niet in schuimen opgenomen gefluoreerde broeikasgassen bevat, zorgen ervoor dat die stoffen worden teruggewonnen en, na buitengebruikstelling van de apparatuur, worden gerecycled, geregenereerd of vernietigd.
De terugwinning van die stoffen wordt uitgevoerd door natuurlijke personen die houder zijn van de relevante certificaten zoals bedoeld in artikel 10.
2.
De in lid 1 vastgestelde verplichting is van toepassing op exploitanten van alle volgende stationaire apparatuur:
a)
de koelcircuits van koeling- en klimaatregelingsapparatuur en van warmtepompen;
b)
apparatuur die oplosmiddelen op basis van gefluoreerde broeikasgassen bevat;
c)
brandbeveiligingsapparatuur;
d)
elektrische schakelinrichtingen.
3.
De in lid 1 vastgestelde verplichting is van toepassing op exploitanten van alle volgende mobiele apparatuur:
a)
de koelcircuits van koeleenheden op koelwagens en op koelaanhangwagens;
b)
```

### eu-f-gas-regulation-2024-573 p-0510d2333c24008666f55ff0 (cited)

```text
de koelcircuits van koeleenheden van lichte koelvoertuigen, van gekoelde intermodale containers, met inbegrip van reefers, en van gekoelde treinwagons;
c)
de koelcircuits van klimaatregelingsapparatuur en warmtepompen in zware voertuigen, bestelwagens, niet voor de weg bestemde mobiele machines die worden gebruikt voor landbouw-, mijnbouw- en bouwactiviteiten, treinen, metro’s, trams en vliegtuigen.
4.
Voor de terugwinning van gefluoreerde broeikasgassen uit klimaatregelingsapparatuur in motorvoertuigen die binnen het toepassingsgebied van Richtlijn 2006/40/EG vallen en uit mobiele apparatuur zoals bedoeld in lid 3, punten b) en c), worden uitsluitend natuurlijke personen die houder zijn van minimaal een opleidingsattest overeenkomstig artikel 10, lid 1, tweede alinea, van deze verordening beschouwd als personen die over passende kwalificaties beschikken.
5.
Vanaf 12 maart 2027 is de in lid 1 vastgestelde verplichting van toepassing op exploitanten van mobiele apparatuur uit hoofde van lid 3, punten b) en c).
6.
Teruggewonnen gefluoreerde broeikasgassen zoals vermeld in bijlage I en deel 1 van bijlage II mogen niet worden gebruikt voor het vullen of navullen van apparatuur, tenzij het gas is gerecycled of geregenereerd.
7.
Een onderneming die een houder met in bijlage I en in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen onmiddellijk vóór verwijdering heeft gebruikt, organiseert de terugwinning van alle restgassen om ervoor te zorgen dat die worden gerecycled, geregenereerd of vernietigd.
▼C1
8.
Vanaf 1 januari 2025 zorgen eigenaren van gebouwen en aannemers ervoor dat emissies zo veel mogelijk worden vermeden tijdens renovatie-, opknap- of sloopwerkzaamheden die gepaard gaan met de verwijdering van schuimpanelen die schuimen met in bijlage I en in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen bevatten, door ervoor te zorgen dat die gassen bij het hanteren van de schuimen of de gassen worden vernietigd. Indien die gassen worden teruggewonnen, mag de terugwinning enkel worden uitgevoerd door natuurlijke personen die over passende kwalificaties beschikken.
9.
Vanaf 1 januari 2025 zorgen eigenaren van gebouwen en aannemers ervoor dat emissies zo veel mogelijk worden vermeden tijdens renovatie-, opknap- of sloopwerkzaamheden die gepaard gaan met de verwijdering van schuimen in gelamineerde platen die zijn aangebracht in holle ruimten of opgebouwde structuren en die in bijlage I en in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen bevatten, door ervoor te zorgen dat die gassen bij het hanteren van de schuimen of de gassen worden vernietigd. Indien die gassen worden teruggewonnen, mag de terugwinning enkel worden uitgevoerd door natuurlijke personen die over passende kwalificaties beschikken.
▼B
Wanneer de verwijdering van de schuimen zoals bedoeld in de eerste alinea technisch niet haalbaar is, stelt de eigenaar van het gebouw of de aannemer documenten op waaruit de onhaalbaarheid van de verwijdering in het specifieke geval blijkt. Dergelijke documentatie wordt gedurende vijf jaar bewaard en, op verzoek, ter beschikking gesteld van de bevoegde autoriteit van de betrokken lidstaat of van de Commissie.
10.
Exploitanten van producten en apparatuur die niet in lid 2, 3, 8 of 9 zijn opgenomen en die in bijlage I en in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen bevatten, organiseren de terugwinning van de gassen, tenzij kan worden aangetoond dat dat technisch niet haalbaar is of buitensporige kosten met zich mee zou brengen. De exploitanten zorgen ervoor dat de terugwinning wordt uitgevoerd door natuurlijke personen die over passende kwalificaties beschikken, zodat de gassen worden gerecycled, geregenereerd of vernietigd, of organiseren de vernietiging ervan zonder voorafgaande terugwinning.
```

### eu-f-gas-regulation-2024-573 p-68c90cf2a98151712327a058 (context)

```text
De terugwinning van de in bijlage I en in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen uit klimaatregelingssystemen in motorvoertuigen die buiten het toepassingsgebied van Richtlijn 2006/40/EG van het Europees Parlement en de Raad vallen, wordt uitsluitend uitgevoerd door natuurlijke personen die ten minste houder zijn van een opleidingsattest overeenkomstig artikel 10, lid 1, tweede alinea, van deze verordening.
11.
In deel 1 van bijlage I opgenomen gefluoreerde broeikasgassen, en producten en apparatuur die dergelijke gassen bevatten, mogen alleen worden vernietigd met behulp van de door de partijen bij het protocol goedgekeurde vernietigingstechnologieën.
Andere gefluoreerde broeikasgassen waarvoor nog geen vernietigingstechnologie is goedgekeurd, mogen alleen worden vernietigd met behulp van een vernietigingstechnologie die in overeenstemming is met het Unierecht en het nationale recht inzake afvalstoffen en op voorwaarde dat is voldaan aan de aanvullende vereisten uit hoofde van dat recht.
12.
De Commissie is bevoegd om overeenkomstig artikel 32 gedelegeerde handelingen vast te stellen ter aanvulling van deze verordening door een lijst op te stellen van producten en apparatuur waarvoor de terugwinning van de in de bijlage I en in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen dan wel de vernietiging van producten en apparatuur die dergelijke gassen bevatten zonder voorafgaande terugwinning van die gassen, technisch en economisch haalbaar wordt geacht, indien passend met specificatie van de toe te passen technologieën.
13.
De lidstaten bevorderen de terugwinning, recycling, regeneratie en vernietiging van de in de bijlagen I en II vermelde gefluoreerde broeikasgassen.
```

## lk-786b0e13-a8d1-42b7-9c3e-ace8f13b0006

- inputSha256: `da707fad57e2c0e7ed5b12ce81802bfcc905d02e28587174a69854ed5ead2d85`
- dependencyDigests: `{"lk-2afc098e-a8d1-42b7-9c3e-ace8f13b0005": "64f88ffd7b1266a96f9a5cc2aab60fde2c7749a116b75c168615264b142c42e3"}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-786b0e13-a8d1-42b7-9c3e-ace8f13b0006",
 "kind": "obligation",
 "title": "F-gas refillable container supplier evidence retention",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-156e4988-c82a-4661-955d-4c6d0841d0a4"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-f-gas-regulation-2024-573",
   "sourceSha256": "810385c00a3053c7440d6306b918d8bc84bdd02c887984782eedca2ccd534964",
   "passageId": "p-d86417ec4d5d718aa243d0c4",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De leveranciers van navulbare houders voor gefluoreerde broeikasgassen aan eindgebruikers bewaren gedurende een periode van ten minste vijf jaar vanaf levering aan de eindgebruiker bewijs van naleving van de in de eerste alinea bedoelde bindende regelingen, en stellen dat bewijs op verzoek ter beschikking van de bevoegde autoriteit van de betrokken lidstaat of van de Commissie."
  },
  {
   "id": "e2",
   "sourceId": "eu-f-gas-regulation-2024-573",
   "sourceSha256": "810385c00a3053c7440d6306b918d8bc84bdd02c887984782eedca2ccd534964",
   "passageId": "p-d86417ec4d5d718aa243d0c4",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Die regelingen worden bindend gemaakt voor de distributeurs van de navulbare houders voor gefluoreerde broeikasgassen aan eindgebruikers."
  }
 ],
 "actor": {
  "text": "Supplier of refillable F-gas containers to end users",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Retain evidence of compliance with binding return arrangements and make it available on request to competent authority or Commission.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "The undertaking actually supplies refillable F-gas containers to end users, rather than merely using a container in its own servicing operation.",
   "evidenceIds": [
    "e1",
    "e2"
   ]
  }
 ],
 "exceptions": [],
 "timing": [
  {
   "text": "At least five years from delivery to end user.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Conditional relevance: an HVAC/construction undertaking may itself be the relevant importer, manufacturer, first placer or supplier; its business sector alone does not establish that role. Ordinary installation of equipment already lawfully placed on the EU market does not by itself trigger first-placement/import obligations. Verify the actual transaction, product and operator role; no default legal compliance determination.",
  "Source basis: Regulation (EU) 2024/573, archived Dutch text; official EUR-Lex https://eur-lex.europa.eu/eli/reg/2024/573/oj and Commission stakeholder guidance https://climate.ec.europa.eu/areas-action/fluorinated-greenhouse-gases/stakeholder-obligations/f-gases-equipment-and-products_en. Research only; independent review and any subsequent amendments remain to be checked.",
  "Supplying a container and charging equipment from a container are not automatically the same transaction. Verify who supplies the container to the end user."
 ],
 "relationships": [
  {
   "type": "DEPENDS_ON",
   "target": "lk-2afc098e-a8d1-42b7-9c3e-ace8f13b0005",
   "evidenceIds": [
    "e1",
    "e2"
   ],
   "note": "Retention evidence refers to binding return arrangements established under Article 11(4)."
  }
 ]
}
```

### eu-f-gas-regulation-2024-573 p-72af2cdf20072e9576b288ef (context)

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

### eu-f-gas-regulation-2024-573 p-d86417ec4d5d718aa243d0c4 (cited)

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

### eu-f-gas-regulation-2024-573 p-e7c29188ad0368c69169cf2c (context)

```text
Niet-hermetisch gesloten, met in bijlage I en in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen gevulde apparatuur mag uitsluitend aan een eindgebruiker worden verkocht indien wordt aangetoond dat de installatie wordt verricht door een overeenkomstig artikel 10 gecertificeerde onderneming.
8.
Alleen ondernemingen met een vestiging binnen de Unie, of die een enige vertegenwoordiger met een vestiging binnen de Unie hebben aangewezen die de volledige verantwoordelijkheid voor de naleving van deze verordening op zich neemt, mogen gefluoreerde broeikasgassen in bulk in de handel brengen en verder leveren. De enige vertegenwoordiger kan de vertegenwoordiger zijn die is aangewezen op grond van artikel 8 van Verordening (EG) nr. 1907/2006.
```

## lk-c4b8e3d1-e4b7-4a2d-9f31-c1b8d7a20007

- inputSha256: `aeddbdbb0d8c4c63eb596265b70a90e0423b600697745deffb4c23fe85cfa655`
- dependencyDigests: `{"lk-2afc098e-a8d1-42b7-9c3e-ace8f13b0005": "64f88ffd7b1266a96f9a5cc2aab60fde2c7749a116b75c168615264b142c42e3"}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-c4b8e3d1-e4b7-4a2d-9f31-c1b8d7a20007",
 "kind": "obligation",
 "title": "F-gas refillable container import documentation",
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
   "quote": "Importeurs van de in bijlage I en deel 1 van bijlage II vermelde gefluoreerde broeikasgassen in navulbare houders verstrekken op het moment dat de douaneaangifte voor het in het vrije verkeer brengen wordt ingediend een conformiteitsverklaring zoals bedoeld in artikel 11, lid 4, aan de douaneautoriteiten, inclusief bewijsstukken waaruit blijkt welke regelingen gelden voor het terugzenden van de houder voor navulling."
  }
 ],
 "actor": {
  "text": "Importer of Annex I or Annex II Part 1 gases in refillable containers",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Provide Article 11(4) declaration of conformity and documentary evidence of return arrangements for refilling to customs when submitting release for free circulation declaration.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "Actual importer of Annex I or Annex II section 1 F-gases in refillable containers; declaration for release for free circulation.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "exceptions": [],
 "timing": [
  {
   "text": "When the customs declaration for release for free circulation is submitted.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Conditional relevance only: the actual activity of a Belgian construction or HVAC undertaking determines whether it is an importer, exporter or supplier. Ordinary installation or intra-EU purchase does not automatically make it an importer/exporter. Check the actual transaction, product and gas classification, current legislation and applicable implementing acts. Research only; independent review required.",
  "Primary source: Regulation (EU) 2024/573, https://eur-lex.europa.eu/eli/reg/2024/573/oj. Commission guidance (not binding): https://climate.ec.europa.eu/areas-action/fluorinated-greenhouse-gases/stakeholder-obligations_en.",
  "Distinguish importing gas in refillable containers from importing pre-charged equipment; Article 23(8) governs the separate Article 19 documentation. Check the applicable declaration format and customs requirements."
 ],
 "relationships": [
  {
   "type": "DEPENDS_ON",
   "target": "lk-2afc098e-a8d1-42b7-9c3e-ace8f13b0005",
   "evidenceIds": [
    "e1"
   ],
   "note": "Article 23(6) refers to the declaration and binding refill return arrangements under Article 11(4)."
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

