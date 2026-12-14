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
  "seconds": 11.3,
  "detail": "run by the remote factory executor at 761a013fb92a7d40ee6af1d57edd7e87a94862a6"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.5,
  "detail": "run by the remote factory executor at 761a013fb92a7d40ee6af1d57edd7e87a94862a6"
 }
]
```

## lk-340d6feb-27b4-4cee-8b60-813c207649ad

- inputSha256: `4d9850ae33d77d544c565bd77b51f7d4e2249e2a4ac50c0690f7dd7156a4434c`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-340d6feb-27b4-4cee-8b60-813c207649ad",
 "kind": "obligation",
 "title": "CPR Article 16: electronic declaration",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-construction-products-regulation-2024-3110",
   "sourceSha256": "293a0dfd649433ab819e35e27845d3ea7da7b8b880428bb2520b00ec69292d17",
   "passageId": "p-8901699a91abd21595c31ecf",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De fabrikant verstrekt langs elektronische weg een kopie van de prestatie- en conformiteitsverklaring van elk product dat op de markt wordt aangeboden, tenzij de verklaring is opgenomen in een digitaal productpaspoort dat voldoet aan de voorwaarden van artikel 76 en beschikbaar is via het overeenkomstig artikel 75 opgezette systeem voor een digitaal productpaspoort voor de bouw."
  },
  {
   "id": "e2",
   "sourceId": "eu-construction-products-regulation-2024-3110",
   "sourceSha256": "293a0dfd649433ab819e35e27845d3ea7da7b8b880428bb2520b00ec69292d17",
   "passageId": "p-8901699a91abd21595c31ecf",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Indien echter een partij van hetzelfde product aan een enkele gebruiker wordt geleverd, mag die vergezeld gaan van één enkel exemplaar van de prestatie- en conformiteitsverklaring."
  },
  {
   "id": "e3",
   "sourceId": "eu-construction-products-regulation-2024-3110",
   "sourceSha256": "293a0dfd649433ab819e35e27845d3ea7da7b8b880428bb2520b00ec69292d17",
   "passageId": "p-8901699a91abd21595c31ecf",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "In afwijking van lid 1 van dit artikel mag een fabrikant de in artikel 13, lid 1, bedoelde prestatie- en conformiteitsverklaring beschikbaar stellen op een website, mits de fabrikant aan alle volgende voorwaarden voldoet:"
  }
 ],
 "actor": {
  "text": "Manufacturer",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Provide electronic copy of declaration of performance and conformity for each product made available on the market.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [],
 "exceptions": [
  {
   "text": "Compliant digital product passport under Articles 75–76; one copy may accompany a batch of the same product delivered to a single user.",
   "evidenceIds": [
    "e1",
    "e2"
   ]
  },
  {
   "text": "By way of derogation, the manufacturer may make the declaration available on a website instead, provided all conditions of Article 16(2), points (a) to (f), are met (unalterable electronic format, human- and machine-readable with download, a monitored and continuously available site, free access for recipients, access instructions, and a link from the product via the unique product-type identifier).",
   "evidenceIds": [
    "e3"
   ]
  }
 ],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Draft reading of archived CPR Dutch text as published; package rq-fe90abdb231098dfe13292eeb1992892. Verify authentic publication, surrounding provisions, referenced annexes, exceptions, amendments and actor-specific applicability. Empty exceptions does not establish that none exist.",
  "Verify Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates before applying requirements. A contractor is not automatically an economic operator subject to every manufacturer duty. No verified product-specific effective period or executable rule."
 ]
}
```

### eu-construction-products-regulation-2024-3110 p-7f6ff00a4480a3f58230b268 (context)

```text
Artikel 15
Inhoud van de prestatie- en conformiteitsverklaring
1. De prestatie- en conformiteitsverklaring wordt opgesteld volgens het model in bijlage V. In de prestatie- en conformiteitsverklaring worden de prestaties van producten geformuleerd met betrekking tot hun essentiële kenmerken overeenkomstig de relevante geharmoniseerde technische specificaties of het Europees beoordelingsdocument.
Wanneer overeenkomstig artikel 7 gespecificeerde productvereisten van toepassing zijn, wordt in de prestatie- en conformiteitsverklaring vermeld dat is aangetoond dat aan die eisen is voldaan.
2. De prestatie- en conformiteitsverklaring bevat de prestaties inzake ecologische duurzaamheid van het product gedurende de levenscyclus met betrekking tot de in bijlage II vermelde vooraf bepaalde essentiële milieukenmerken voor de aangegeven kenmerken. De prestaties omvatten de gebruikte of waarschijnlijk te gebruiken verpakking en worden berekend aan de hand van de meest recente versie van de software die gratis beschikbaar is op de website van de Commissie.
Updates van de in de eerste alinea bedoelde software worden één jaar na de bekendmaking ervan verplicht voor de toepassing van deze verordening. Dergelijke software-updates kunnen vanaf de datum van bekendmaking vrijwillig worden toegepast.
3. De prestatie- en conformiteitsverklaring heeft ten minste betrekking op de prestaties van een product gedurende de levenscyclus met betrekking tot de volgende essentiële kenmerken:
a)
de essentiële kenmerken in de punten a) tot en met d) van bijlage II, vanaf 8 januari 2026;
b)
de essentiële kenmerken in de punten e) tot en met m) van bijlage II, vanaf 9 januari 2030;
c)
de essentiële kenmerken in de punten n) tot en met s) van bijlage II, vanaf 9 januari 2032.
De prestatie- en conformiteitsverklaring heeft ook betrekking op de essentiële kenmerken die altijd moeten worden aangegeven, zoals bepaald in de overeenkomstig artikel 5, lid 5, vastgestelde gedelegeerde handelingen.
4. Op de prestatie- en conformiteitsverklaring mag geen andere markering dan de CE-markering worden aangebracht.
5. De Commissie is bevoegd overeenkomstig artikel 89 gedelegeerde handelingen vast te stellen om het model in bijlage V te wijzigen teneinde het aan te passen aan de technische vooruitgang met betrekking tot nieuwe informatiebehoeften, de naleving van de in de artikelen 76 en 77 vastgestelde vereisten inzake digitale productpaspoorten te vergemakkelijken en interoperabiliteit en correcte integratie met het systeem voor een digitaal productpaspoort voor de bouw overeenkomstig artikel 75 te waarborgen.
6. De informatie zoals bedoeld in artikel 31 of in voorkomend geval, in artikel 33 van Verordening (EG) nr. 1907/2006 van het Europees Parlement en de Raad (27), wordt samen met de prestatie- en conformiteitsverklaring verstrekt.
```

### eu-construction-products-regulation-2024-3110 p-8901699a91abd21595c31ecf (cited)

```text
Artikel 16
Verstrekken van de prestatie- en conformiteitsverklaring
1. De fabrikant verstrekt langs elektronische weg een kopie van de prestatie- en conformiteitsverklaring van elk product dat op de markt wordt aangeboden, tenzij de verklaring is opgenomen in een digitaal productpaspoort dat voldoet aan de voorwaarden van artikel 76 en beschikbaar is via het overeenkomstig artikel 75 opgezette systeem voor een digitaal productpaspoort voor de bouw.
Indien echter een partij van hetzelfde product aan een enkele gebruiker wordt geleverd, mag die vergezeld gaan van één enkel exemplaar van de prestatie- en conformiteitsverklaring.
2. In afwijking van lid 1 van dit artikel mag een fabrikant de in artikel 13, lid 1, bedoelde prestatie- en conformiteitsverklaring beschikbaar stellen op een website, mits de fabrikant aan alle volgende voorwaarden voldoet:
a)
hij zorgt ervoor dat de inhoud van de prestatie- en conformiteitsverklaring op de website beschikbaar wordt gesteld in een elektronisch formaat dat niet kan worden gewijzigd;
b)
hij verstrekt de prestatie- en conformiteitsverklaring in een voor mensen leesbaar en machineleesbaar formaat en hij biedt de mogelijkheid aan om een exemplaar te downloaden in een algemeen leesbaar formaat;
c)
hij zorgt ervoor dat de website waar de prestatie- en conformiteitsverklaring ter beschikking wordt gesteld, wordt gecontroleerd en onderhouden, zodat de website en de prestatie- en conformiteitsverklaringen continu beschikbaar zijn voor ontvangers van het bouwproduct;
d)
hij zorgt ervoor dat de afnemers van bouwproducten kosteloos toegang hebben tot de prestatie- en conformiteitsverklaring;
e)
hij verstrekt instructies aan de afnemers van bouwproducten over de manier om toegang te krijgen tot de website en tot de prestatie- en conformiteitsverklaringen voor dergelijke producten die op die website beschikbaar zijn;
f)
hij voorziet in een link tussen het product en de prestatie- en conformiteitsverklaring ervoor, via de unieke identificatiecode van het producttype; fabrikanten mogen gebruikmaken van een gegevensdrager, met inbegrip van een permalink, om de link te verstrekken, mits aan punt a) is voldaan.
3. In het kader van het in artikel 5, lid 2, bedoelde normalisatieverzoek kan de Commissie de Europese normalisatieorganisatie ook verzoeken richtsnoeren uit te vaardigen om te zorgen voor interoperabiliteit tussen de voor mensen leesbare en machineleesbare formaten zoals bedoeld in lid 2, punt b), van dit artikel.
4. De fabrikant verstrekt de prestatie- en conformiteitsverklaring, of maakt die beschikbaar in een productpaspoort overeenkomstig lid 1 of op een website overeenkomstig lid 2, in de taal of talen zoals vereist door elk van de lidstaten waar de fabrikant voornemens is het product op de markt aan te bieden. Een andere marktdeelnemer die het product van die fabrikant aanbiedt in om het even welke andere lidstaat, zorgt voor de beschikbaarheid van een vertaling of vertalingen van de prestatie- en conformiteitsverklaring in de door de andere lidstaat vereiste talen, samen met het originele exemplaar.
```

### eu-construction-products-regulation-2024-3110 p-2bbadfcf835818d2d10f8eb1 (context)

```text
Artikel 17
Algemene beginselen en gebruik van de CE-markering
1. De CE-markering is onderworpen aan de algemene beginselen die zijn vastgesteld in artikel 30 van Verordening (EG) nr. 765/2008.
2. De CE-markering wordt alleen aangebracht op die producten waarvoor de fabrikant een prestatie- en conformiteitsverklaring overeenkomstig de artikelen 13 en 15 heeft opgesteld. De CE-markering wordt aangebracht op belangrijke onderdelen.
3. Door de CE-markering op het product aan te brengen of aan te laten brengen, geeft de marktdeelnemer aan de verantwoordelijkheid op zich te hebben genomen voor de conformiteit van het product met de aangegeven prestaties en de toepasselijke productvereisten die overeenkomstig deze verordening zijn vastgesteld. Door het aanbrengen van de CE-markering wordt de marktdeelnemer aansprakelijk voor de aangegeven prestaties en de naleving van die eisen overeenkomstig het nationale recht inzake contractuele en niet-contractuele aansprakelijkheid.
4. De CE-markering is de enige markering die de prestaties van het product met betrekking tot de beoordeelde essentiële kenmerken overeenkomstig deze verordening en met betrekking tot de conformiteit van het product met deze verordening bevestigt.
```

## lk-76d9e26c-53ba-4f89-9d8e-235159c942c9

- inputSha256: `7d76c5e62230eac385a7c343788eb9630c7ce200ad94aaf088d1909f6aab04fb`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-76d9e26c-53ba-4f89-9d8e-235159c942c9",
 "kind": "definition",
 "title": "CPR Article 2: used products within scope",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-construction-products-regulation-2024-3110",
   "sourceSha256": "293a0dfd649433ab819e35e27845d3ea7da7b8b880428bb2520b00ec69292d17",
   "passageId": "p-b7b42960d84f0e265c4c0031",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Deze verordening is van toepassing op bouwproducten, met inbegrip van gebruikte producten, en op:"
  }
 ],
 "actor": {
  "text": "Economic operator identifying product scope",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Include used construction products in the scope assessment.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Draft reading of archived CPR Dutch text as published; package rq-b9cbda1ceed651839f59458d4f602379. Verify authentic publication, surrounding provisions, referenced annexes, exceptions, amendments and actor-specific applicability. Empty exceptions does not establish that none exist.",
  "Verify Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates before applying requirements. A contractor is not automatically an economic operator subject to every manufacturer duty. No verified product-specific effective period or executable rule."
 ]
}
```

### eu-construction-products-regulation-2024-3110 p-42bb2c37ff3058672813cd75 (context)

```text
Artikel 1
Onderwerp en doelstellingen
1. Deze verordening legt geharmoniseerde regels vast voor het in de handel brengen en op de markt aanbieden van bouwproducten, ongeacht of dat in het kader van een dienst plaatsvindt, door de vaststelling van:
a)
geharmoniseerde regels over de wijze waarop de milieu- en veiligheidsprestaties van bouwproducten met betrekking tot hun essentiële kenmerken worden uitgedrukt, waaronder voor levenscyclusbeoordelingen;
b)
milieu-, functionele en veiligheidsproductvereisten voor bouwproducten.
2. Deze verordening stelt ook het volgende vast:
a)
rechten en verplichtingen voor marktdeelnemers die actief zijn op het gebied van bouwproducten of componenten daarvan, en
b)
verplichtingen voor andere actoren die diensten verlenen in verband met de vervaardiging en commercialisering van producten die onder deze verordening vallen.
3. Deze verordening heeft tot doel bij te dragen tot de efficiënte werking van de interne markt door het vrije verkeer van veilige en duurzame bouwproducten in de Unie te waarborgen. Zij heeft ook tot doel bij te dragen aan de doelstellingen van een groene en digitale transitie door de impact van bouwproducten op het milieu en op de gezondheid en veiligheid van personen te voorkomen en te verminderen.
```

### eu-construction-products-regulation-2024-3110 p-b7b42960d84f0e265c4c0031 (cited)

```text
Artikel 2
Toepassingsgebied
1. Deze verordening is van toepassing op bouwproducten, met inbegrip van gebruikte producten, en op:
a)
belangrijke onderdelen van producten; alsook
b)
onderdelen of materialen die bestemd zijn om te worden gebruikt voor onder deze verordening vallende producten, indien de fabrikant van die onderdelen of materialen daarom verzoekt.
2. Deze verordening is niet van toepassing op:
a)
liften die het voorwerp zijn van Richtlijn 2014/33/EU van het Europees Parlement en de Raad (21), roltrappen of componenten daarvan;
b)
vereisten of prestatiebeoordeling die onder Richtlijn (EU) 2020/2184 van het Europees Parlement en de Raad (22) vallen en die onder de in artikel 11, lid 8, van die richtlijn bedoelde gedelegeerde handelingen van de Commissie vallen.
3. De lidstaten kunnen binnen het toepassingsgebied van deze verordening vallende producten die in de handel worden gebracht in de ultraperifere gebieden van de Unie in de zin van artikel 349 VWEU, vrijstellen van de toepassing van deze verordening. De lidstaten stellen de Commissie en de andere lidstaten in kennis van de nationale wettelijke en bestuursrechtelijke bepalingen waarbij dergelijke vrijstellingen worden verleend. Zij zorgen ervoor dat vrijgestelde producten niet voorzien zijn van de in artikel 17 bedoelde CE-markering. Producten die op basis van die vrijstelling in de handel worden gebracht, worden niet geacht in de Unie in de handel te zijn gebracht in de zin van deze verordening.
```

### eu-construction-products-regulation-2024-3110 p-d280928a2a8c580ab0ff56da (context)

```text
Artikel 3
Definities
Voor de toepassing van deze verordening wordt verstaan onder:
1)
“bouwproduct”: elk gevormd of vormloos fysiek item — met inbegrip van 3D-geprinte producten — dat of een kit die in de handel wordt gebracht, onder meer door levering op de bouwplaats, om blijvend te worden verwerkt in bouwwerken of delen daarvan, met uitzondering van items die eerst in een kit of ander bouwproduct moeten worden geïntegreerd voordat zij blijvend in bouwwerken worden verwerkt;
2)
“product”: een bouwproduct of ander item dat binnen het toepassingsgebied van deze verordening valt, zoals bepaald in artikel 2;
3)
“blijvend”: bedoeld om na voltooiing van het bouw- of renovatieproces deel te blijven uitmaken van het bouwwerk of delen daarvan;
4)
“op de markt aanbieden”: het in het kader van een handelsactiviteit, al dan niet tegen betaling, verstrekken van een product met het oog op distributie of gebruik op de markt van de Unie, ongeacht of dat in het kader van het verlenen van een dienst plaatsvindt;
5)
“in de handel brengen”: het voor het eerst in de Unie op de markt aanbieden van een product of het voor het eerst op de Uniemarkt aanbieden van een gebruikt product na de de-installatie ervan;
6)
“prestaties”: de mate waarin een product bepaalde schaalbare essentiële kenmerken heeft;
7)
“essentiële kenmerken”: de kenmerken van het product die betrekking hebben op de in bijlage I vermelde fundamentele eisen voor bouwwerken, en de kenmerken die zijn opgenomen in de lijst van vooraf bepaalde essentiële milieukenmerken in bijlage II;
8)
“productvereiste”: een kenmerk zoals opgenomen in bijlage III dat een product moet hebben voordat het in de handel kan worden gebracht;
9)
```

## lk-af646b77-f456-4391-9ae8-26c67755b243

- inputSha256: `321c67ecbbec4c667323016f44362ee048a4c6697dcd4d5dd51ad56483c9494c`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-af646b77-f456-4391-9ae8-26c67755b243",
 "kind": "obligation",
 "title": "CPR Article 11(1): used products from third countries",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-construction-products-regulation-2024-3110",
   "sourceSha256": "293a0dfd649433ab819e35e27845d3ea7da7b8b880428bb2520b00ec69292d17",
   "passageId": "p-5a4a80a74904e25d677d44aa",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Geharmoniseerde technische specificaties voor nieuwe producten zijn van toepassing op gebruikte producten uit derde landen, tenzij de geharmoniseerde technische specificatie uitdrukkelijk voorziet in regels voor gebruikte producten."
  }
 ],
 "actor": {
  "text": "Economic operator or applicability assessor",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Apply harmonised technical specifications for new products to used products from third countries.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [
  {
   "text": "Unless the specification expressly provides rules for used products.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Draft reading of archived CPR Dutch text as published; package rq-b9cbda1ceed651839f59458d4f602379. Verify authentic publication, amendments, referenced annexes and role-specific applicability.",
  "Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."
 ]
}
```

### eu-construction-products-regulation-2024-3110 p-473e6802876bd2bc83f6a2d1 (context)

```text
Artikel 10
Beoordelings- en verificatiesystemen
1. De beoordeling en verificatie van de prestaties van een product met betrekking tot de essentiële kenmerken ervan, zoals beschreven in de geharmoniseerde technische specificaties die zijn vastgesteld overeenkomstig de artikelen 5 en 6 of in de in artikel 31 bedoelde Europese beoordelingsdocumenten, of van de conformiteit van het product met de overeenkomstig artikel 7 vastgestelde productvereisten, worden uitgevoerd overeenkomstig een of meer van de in bijlage IX opgenomen systemen.
2. De Commissie is bevoegd overeenkomstig artikel 89 gedelegeerde handelingen vast te stellen om deze verordening aan te vullen door voor elke productfamilie of -categorie het toepasselijke beoordelings- en verificatiesysteem vast te stellen uit de in bijlage IX bedoelde systemen. In die gedelegeerde handelingen kunnen verschillende beoordelings- en verificatiesystemen worden vastgesteld binnen dezelfde productfamilie of -categorie, waarbij onderscheid wordt gemaakt naar essentiële kenmerken of productvereisten. De beoordelings- en verificatiesystemen worden vastgesteld voordat de geharmoniseerde technische specificaties of de Europese beoordelingsdocumenten van toepassing worden.
3. In de overeenkomstig lid 2 vastgestelde gedelegeerde handelingen wordt rekening gehouden met de beoogde gebruiken, de potentiële schade als gevolg van productgebreken, de gevoeligheid van het product voor prestatievariaties volgens de productieomstandigheden, de waarschijnlijkheid van fouten tijdens de vervaardiging ervan en de mogelijkheid om fabricagefouten gemakkelijk op te sporen. Die gedelegeerde handelingen worden afgestemd op de respectieve productfamilies of -categorieën en minimaliseren de lasten voor de fabrikanten, waarbij een hoog niveau van bescherming van de gezondheid en de veiligheid van personen en een hoog niveau van bescherming van het milieu worden gewaarborgd.
4. De Commissie is bevoegd om overeenkomstig artikel 89 gedelegeerde handelingen vast te stellen tot wijziging van bijlage IX om:
a)
aanvullende beoordelings- en verificatiesystemen in te voeren waar dat nodig is om zich aan te passen aan de technische vooruitgang, of
b)
de bestaande beoordelings- en verificatiesystemen te wijzigen om systematische niet-naleving door aangemelde instanties of fabrikanten tegen te gaan en de toepassing van de daarin vervatte vereisten of verplichtingen te harmoniseren, zonder dat een in een systeem omschreven taak wordt toegevoegd of geschrapt.
Bij de vaststelling van gedelegeerde handelingen uit hoofde van punt a) mag de Commissie geen aanvullende systemen invoeren die strengere verplichtingen voor marktdeelnemers inhouden dan die van systeem 1+. Bovendien kan de Commissie dergelijke aanvullende systemen alleen invoeren wanneer duidelijk is dat de richtsnoeren voor de toepassing van de bestaande systemen ontoereikend zijn gebleken.
```

### eu-construction-products-regulation-2024-3110 p-5a4a80a74904e25d677d44aa (cited)

```text
Artikel 11
Geharmoniseerde zone en nationale maatregelen
1. Deze verordening en de overeenkomstig deze verordening vastgestelde geharmoniseerde technische specificaties vormen samen een “geharmoniseerde zone”.
De geharmoniseerde zone omvat alle producten waarvoor geharmoniseerde technische specificaties gelden.
Geharmoniseerde technische specificaties worden geacht alomvattend te zijn op de volgende punten:
a)
de vaststelling van alle essentiële kenmerken en beoordelingsmethoden ervan;
b)
het specificeren van alle productvereisten die niet onder ander Unierecht vallen; alsook
c)
de vaststelling van de toepasselijke beoordelings- en verificatiesystemen.
Geharmoniseerde technische specificaties voor nieuwe producten zijn van toepassing op gebruikte producten uit derde landen, tenzij de geharmoniseerde technische specificatie uitdrukkelijk voorziet in regels voor gebruikte producten.
2. De lidstaten nemen de geharmoniseerde zone in acht in hun nationale wettelijke en bestuursrechtelijke maatregelen en verbieden noch belemmeren het op de markt aanbieden van de onder die zone vallende producten wanneer die producten in overeenstemming zijn met deze verordening. De lidstaten stellen geen andere essentiële kenmerken en bijbehorende beoordelingsmethoden of productvereisten vast dan degene die zijn opgenomen in de geharmoniseerde technische specificaties.
De geharmoniseerde zone doet geen afbreuk aan het recht van de lidstaten om nationale voorschriften vast te stellen voor het gebruik van producten waarvoor geharmoniseerde technische specificaties gelden. Beoordelingsmethoden en systemen voor de beoordeling en verificatie die zijn opgenomen in dergelijke nationale vereisten moeten in overeenstemming zijn met de toepasselijke geharmoniseerde technische specificaties.
De lidstaten zorgen ervoor dat het op de markt aanbieden van onder de geharmoniseerde zone vallende producten die in overeenstemming zijn met deze verordening niet wordt belemmerd door regels of voorwaarden die zijn opgelegd door overheidsorganen of door particuliere instellingen die als overheidsbedrijf of particuliere instellingen die op grond van een monopoliepositie of overheidsmandaat als overheidsorgaan optreden.
3. Bij het nakomen van de in lid 2 bedoelde verplichtingen passen de lidstaten met name de volgende regels toe:
a)
er worden geen andere eisen inzake informatie of registratie in verband met het in de handel brengen van het product vastgesteld naast die welke in de geharmoniseerde zone zijn vastgelegd;
b)
er worden geen andere beoordelingen van het product verplicht gesteld dan die welke in de geharmoniseerde zone zijn vastgesteld;
```

### eu-construction-products-regulation-2024-3110 p-8d457abf9cd25801e50e3abf (context)

```text
c)
er worden geen andere markeringen vereist om aan te tonen dat is voldaan aan de eisen of om de aangegeven prestaties met betrekking tot de essentiële kenmerken die onder de geharmoniseerde zone vallen te vermelden, dan de CE-markering, en alle bestaande bepalingen in nationale maatregelen die dergelijke markeringen voorschrijven, worden ingetrokken;
d)
de nationale wettelijke en bestuursrechtelijke maatregelen nemen de overeenkomstig artikel 5, lid 5, vastgestelde drempelniveaus in acht;
e)
de nationale wettelijke en bestuursrechtelijke maatregelen worden niet gebaseerd op andere klassen, subklassen of aanvullende klassen dan die welke overeenkomstig artikel 5 zijn vastgesteld;
f)
de nationale wettelijke en bestuursrechtelijke maatregelen vereisen niet meer beoordelingen en verificaties dan die welke overeenkomstig artikel 10, lid 1, zijn vastgesteld.
4. De lidstaten registreren in de bij Verordening (EU) 2018/1724 van het Europees Parlement en de Raad (25) ingestelde digitale toegangspoort alle nationale wettelijke en bestuursrechtelijke maatregelen met betrekking tot bouwproducten op hun grondgebied die onder de geharmoniseerde zone vallen.
5. Wanneer een lidstaat het om dwingende redenen van gezondheid en veiligheid van personen of om dwingende redenen van bescherming van het milieu en om onmiddellijke regelgevingsbehoeften aan te pakken noodzakelijk acht om maatregelen te nemen die van toepassing zijn op producten binnen de geharmoniseerde zone met betrekking tot kenmerken die niet in geharmoniseerde technische specificaties zijn vastgesteld, stelt hij de Commissie daarvan in kennis, waarbij hij de noodzaak van de genomen maatregelen motiveert en hij de regelgevingsbehoefte die hij beoogt aan te pakken toelicht.
Daartoe maken de lidstaten gebruik van de bij Richtlijn (EU) 2015/1535 van het Europees Parlement en de Raad (26) ingestelde procedure. Daarbij verwijzen de lidstaten naar dit lid en specificeren zij welke elementen deel uitmaken van de maatregel.
De Commissie antwoordt op de kennisgeving binnen de termijnen die zijn vastgesteld in de bij Richtlijn (EU) 2015/1535 ingestelde procedure. Binnen zes maanden na de kennisgeving dient de Commissie een voorstel tot machtiging in overeenkomstig lid 6 van dit artikel of deelt zij mee waarom zij de nationale maatregel afwijst.
Na ontvangst van een kennisgeving zoals bedoeld in de eerste alinea legt de Commissie, ongeacht of zij voornemens is de maatregel goed te keuren, de zaak onverwijld voor aan de deskundigengroep voor het acquis bouwproductenverordening voor overleg over de vraag of bij wijze van prioriteit bijwerkingen van bestaande geharmoniseerde prestatienormen moeten worden gevraagd.
6. De Commissie stelt een uitvoeringshandeling vast om voor de nationale maatregel waarvan uit hoofde van lid 5 kennis is gegeven toestemming te verlenen wanneer:
a)
de aangemelde maatregel naar behoren gerechtvaardigd lijkt in het licht van dwingende redenen van gezondheid en veiligheid van personen of dwingende redenen van bescherming van het milieu, met inbegrip van het klimaat;
b)
de regelgevingsbehoefte niet onder geharmoniseerde technische specificaties of ander Unierecht valt;
c)
de aangemelde maatregel geen marktdeelnemers uit andere lidstaten discrimineert;
```

## lk-ba2598b6-b294-4b12-9abc-4eb3898f0998

- inputSha256: `657947a61219775a7749e2d76d319c6b60530c741b12f449f7a3f92cd05d5451`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-ba2598b6-b294-4b12-9abc-4eb3898f0998",
 "kind": "obligation",
 "title": "CPR Article 91(2): electronic information and paper copies",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-construction-products-regulation-2024-3110",
   "sourceSha256": "293a0dfd649433ab819e35e27845d3ea7da7b8b880428bb2520b00ec69292d17",
   "passageId": "p-1167034017daba6ff7f9da2e",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "2. Tenzij anders is vermeld, kan langs elektronische weg worden voldaan aan alle informatieverplichtingen uit hoofde van deze verordening. Indien de informatie langs elektronische weg wordt verstrekt, wordt die verstrekt in een algemeen leesbaar elektronisch formaat dat de ontvanger in staat stelt de informatie te downloaden en af te drukken."
  },
  {
   "id": "e2",
   "sourceId": "eu-construction-products-regulation-2024-3110",
   "sourceSha256": "293a0dfd649433ab819e35e27845d3ea7da7b8b880428bb2520b00ec69292d17",
   "passageId": "p-1167034017daba6ff7f9da2e",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De prestatie- en conformiteitsverklaring, alsook de algemene productinformatie, de gebruiksaanwijzingen en de veiligheidsinformatie worden kosteloos op papier verstrekt indien de eindgebruiker daarom op het moment van aankoop verzoekt."
  }
 ],
 "actor": {
  "text": "Economic operator with applicable information duties",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Provide electronic information in a commonly readable downloadable and printable format when using electronic delivery; supply specified documents on paper free of charge if requested at purchase.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Draft reading of archived CPR Dutch text as published; package rq-db3a4a62ac3baba2696fa378f5967364. Verify authentic publication, amendments, referenced annexes and role-specific applicability.",
  "Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."
 ]
}
```

### eu-construction-products-regulation-2024-3110 p-b51110300108b88e191cda95 (context)

```text
Artikel 90
Comitéprocedure
1. De Commissie wordt bijgestaan door het comité voor bouwproducten. Dat comité is een comité in de zin van Verordening (EU) nr. 182/2011.
2. Wanneer naar dit lid wordt verwezen, is artikel 4 van Verordening (EU) nr. 182/2011 van toepassing.
3. Wanneer naar dit lid wordt verwezen, is artikel 5 van Verordening (EU) nr. 182/2011 van toepassing.
4. Wanneer naar dit lid wordt verwezen, is artikel 8 van Verordening (EU) nr. 182/2011, in samenhang met artikel 5 daarvan, van toepassing.
```

### eu-construction-products-regulation-2024-3110 p-1167034017daba6ff7f9da2e (cited)

```text
Artikel 91
Elektronische aanvragen, besluiten, documentatie en informatie
1. Alle aanvragen van of bij aangemelde instanties of TBI’s en besluiten van die instanties die overeenkomstig deze verordening worden genomen, kunnen op papier of in een algemeen gebruikt elektronisch formaat worden ingediend, mits de handtekening voldoet aan de eisen van Verordening (EU) nr. 910/2014 en de ondertekenaar is belast met de taak van het vertegenwoordigen van de instantie of de marktdeelnemer, in overeenstemming met respectievelijk het recht van de lidstaten of het Unierecht.
2. Tenzij anders is vermeld, kan langs elektronische weg worden voldaan aan alle informatieverplichtingen uit hoofde van deze verordening. Indien de informatie langs elektronische weg wordt verstrekt, wordt die verstrekt in een algemeen leesbaar elektronisch formaat dat de ontvanger in staat stelt de informatie te downloaden en af te drukken.
Indien de verplichting overeenkomstig artikel 22, lid 7, wordt vastgesteld, komen marktdeelnemers de informatieverplichtingen met betrekking tot de in artikel 76, lid 2, bedoelde documenten na door het digitale productpaspoort te verstrekken.
De prestatie- en conformiteitsverklaring, alsook de algemene productinformatie, de gebruiksaanwijzingen en de veiligheidsinformatie worden kosteloos op papier verstrekt indien de eindgebruiker daarom op het moment van aankoop verzoekt.
```

### eu-construction-products-regulation-2024-3110 p-382b163229d5d7197d89d29b (context)

```text
Artikel 92
Sancties
De lidstaten stellen voorschriften vast ten aanzien van de sancties die van toepassing zijn op gevallen van non-conformiteit met deze verordening en nemen alle nodige maatregelen om ervoor te zorgen dat die voorschriften worden uitgevoerd. De sancties moeten doeltreffend, evenredig en afschrikkend zijn. De lidstaten stellen de Commissie uiterlijk op 8 december 2026 in kennis van die voorschriften en maatregelen en stellen haar vervolgens onverwijld in kennis van alle latere wijzigingen daarvan.
```

## lk-d37908bd-6a41-47d8-a8bc-1290f2f47b2b

- inputSha256: `f9b955b4e905a1b2b5bba9f1fccaf273427271de0b407d00188ee17e69e4b47d`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-d37908bd-6a41-47d8-a8bc-1290f2f47b2b",
 "kind": "exception",
 "title": "CPR Article 61(1): bespoke non-series product assessment alternative",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-construction-products-regulation-2024-3110",
   "sourceSha256": "293a0dfd649433ab819e35e27845d3ea7da7b8b880428bb2520b00ec69292d17",
   "passageId": "p-72d6e65c487b00ab20cc3034",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "1. Als alternatief voor de vrijstelling in artikel 14, punt a), kan een fabrikant van een product dat voldoet aan de voorwaarden van artikel 14, punt a), de prestatiebeoordeling van het product vervangen door een specifiek deel in de in artikel 22, lid 3, bedoelde technische documentatie waaruit blijkt dat het product aan de toepasselijke eisen voldoet, waarbij de fabrikant gegevens verstrekt die gelijkwaardig zijn aan de gegevens die vereist zijn door deze verordening en de toepasselijke geharmoniseerde technische specificaties of het Europees beoordelingsdocument."
  }
 ],
 "actor": {
  "text": "Manufacturer",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "May replace product performance assessment with specific technical documentation demonstrating applicable requirements and providing equivalent data.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "Product satisfies Article 14(a); alternative is to that exemption.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Draft reading of archived CPR Dutch text as published; package rq-ec8d7467131c46c441a132990f1a075d. Verify authentic publication, amendments, referenced annexes and role-specific applicability.",
  "Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates require separate verification. No verified product-specific effective period or executable rule. Empty arrays do not establish absence of conditions or exceptions."
 ]
}
```

### eu-construction-products-regulation-2024-3110 p-4676111a529899e1412e58ea (context)

```text
Artikel 60
Gebruik van vereenvoudigde procedures door micro-ondernemingen
1. Een micro-onderneming kan het typeonderzoek of de typeberekening voor een essentieel kenmerk in het kader van het in bijlage IX, punt 5, beschreven beoordelings- en verificatiesysteem 3 vervangen door een specifiek deel in de in artikel 22, lid 3, bedoelde technische documentatie waarin gegevens worden verstrekt die gelijkwaardig zijn aan de voor dat essentiële kenmerk vereiste beoordeling overeenkomstig de toepasselijke geharmoniseerde technische specificaties of het Europees beoordelingsdocument.
2. In plaats van de in bijlage IX beschreven beoordeling van de prestaties van het product beoordeelt en certificeert een aangemelde instantie of TBI of de in lid 1 van dit artikel bedoelde verplichtingen correct zijn nagekomen.
```

### eu-construction-products-regulation-2024-3110 p-72d6e65c487b00ab20cc3034 (cited)

```text
Artikel 61
Als maatwerk vervaardigde niet-seriematige producten
1. Als alternatief voor de vrijstelling in artikel 14, punt a), kan een fabrikant van een product dat voldoet aan de voorwaarden van artikel 14, punt a), de prestatiebeoordeling van het product vervangen door een specifiek deel in de in artikel 22, lid 3, bedoelde technische documentatie waaruit blijkt dat het product aan de toepasselijke eisen voldoet, waarbij de fabrikant gegevens verstrekt die gelijkwaardig zijn aan de gegevens die vereist zijn door deze verordening en de toepasselijke geharmoniseerde technische specificaties of het Europees beoordelingsdocument.
2. Indien het toepasselijke beoordelings- en verificatiesysteem een prestatiebeoordeling door een aangemelde instantie zoals bedoeld in bijlage IX omvat, beoordeelt en certificeert een aangemelde instantie of TBI, in plaats van de prestaties van het product te beoordelen zoals beschreven in bijlage IX, of de in lid 1 van dit artikel bedoelde verplichtingen correct zijn nagekomen.
```

### eu-construction-products-regulation-2024-3110 p-9c3f5c07c3631fd46730dc3a (context)

```text
Artikel 62
Erkenning van de beoordeling en verificatie door een andere aangemelde instantie
1. Wanneer een aangemelde instantie een bepaald product moet beoordelen en verifiëren overeenkomstig bijlage IX, kan zij afzien van de beoordeling en de verificatie en de beoordeling en verificatie die door een andere aangemelde instantie voor dezelfde marktdeelnemer zijn uitgevoerd, erkennen indien aan elk van de volgende voorwaarden is voldaan:
a)
het product is correct beoordeeld en geverifieerd door de andere aangemelde instantie;
b)
de beoordeelde of geverifieerde marktdeelnemer stemt ermee in alle relevante gegevens en documenten te delen met de erkennende aangemelde instantie, en
c)
de geldigheid van het certificaat is beperkt tot de geldigheid van het door de andere aangemelde instantie afgegeven certificaat.
Dit lid is ook van toepassing op valideringsverslagen en op beoordelingen van de berekening van de ecologische duurzaamheid die zijn uitgevoerd in het kader van Verordening (EU) 2024/1781.
2. Wanneer een aangemelde instantie een bepaald product moet beoordelen en verifiëren overeenkomstig bijlage IX, kan zij afzien van de beoordeling en verificatie van de onderdelen of materialen ervan en de resultaten van de beoordeling en verificatie door een andere aangemelde instantie erkennen, indien de aanbieder van die onderdelen of materialen het vereiste beoordelings- en verificatiesysteem daarop heeft toegepast en er tussen de fabrikant van het product en de aanbieder een overeenkomst bestaat die de vrije uitwisseling van alle informatie tussen hen en de aangemelde instanties waarborgt met het oog op de naleving van deze verordening.
Dit lid is ook van toepassing op beoordelingen van berekeningen van de ecologische duurzaamheid die zijn uitgevoerd in het kader van Verordening (EU) 2024/1781.
HOOFDSTUK VIII
MARKTTOEZICHT- EN VRIJWARINGSPROCEDURES
```

## lk-f19ed2f9-2296-4f50-83d6-7d82c99681da

- inputSha256: `a521b2885118b89a264515be21c4ce57c234ea970bf77b0be0ddabe0f91ef1bb`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-f19ed2f9-2296-4f50-83d6-7d82c99681da",
 "kind": "exception",
 "title": "CPR Article 14: bespoke non-series product exemption",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-construction-products-regulation-2024-3110",
   "sourceSha256": "293a0dfd649433ab819e35e27845d3ea7da7b8b880428bb2520b00ec69292d17",
   "passageId": "p-d27db463c9c43826ba194f26",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "In afwijking van artikel 13, lid 1, mag een fabrikant besluiten de toepasselijke beoordeling en verificatie van de conformiteit van het product met de toepasselijke productvereisten niet te ondergaan en een prestatie- en conformiteitsverklaring niet op te stellen wanneer een van de volgende situaties van toepassing is:"
  },
  {
   "id": "e2",
   "sourceId": "eu-construction-products-regulation-2024-3110",
   "sourceSha256": "293a0dfd649433ab819e35e27845d3ea7da7b8b880428bb2520b00ec69292d17",
   "passageId": "p-d27db463c9c43826ba194f26",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "het product is afzonderlijk of als maatwerk vervaardigd en voldoet aan alle volgende voorwaarden:"
  },
  {
   "id": "e3",
   "sourceId": "eu-construction-products-regulation-2024-3110",
   "sourceSha256": "293a0dfd649433ab819e35e27845d3ea7da7b8b880428bb2520b00ec69292d17",
   "passageId": "p-d27db463c9c43826ba194f26",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "het is vervaardigd in een niet-seriematig productieproces;"
  },
  {
   "id": "e4",
   "sourceId": "eu-construction-products-regulation-2024-3110",
   "sourceSha256": "293a0dfd649433ab819e35e27845d3ea7da7b8b880428bb2520b00ec69292d17",
   "passageId": "p-d27db463c9c43826ba194f26",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "het is geproduceerd in verband met een specifieke bestelling;"
  },
  {
   "id": "e5",
   "sourceId": "eu-construction-products-regulation-2024-3110",
   "sourceSha256": "293a0dfd649433ab819e35e27845d3ea7da7b8b880428bb2520b00ec69292d17",
   "passageId": "p-d27db463c9c43826ba194f26",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "het is in één enkel geïdentificeerd bouwwerk geïnstalleerd door een fabrikant die ook verantwoordelijk is voor de veilige verwerking van het product in het bouwwerk, en"
  },
  {
   "id": "e6",
   "sourceId": "eu-construction-products-regulation-2024-3110",
   "sourceSha256": "293a0dfd649433ab819e35e27845d3ea7da7b8b880428bb2520b00ec69292d17",
   "passageId": "p-d27db463c9c43826ba194f26",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "het voldoet aan de toepasselijke nationale regels en het staat onder het toezicht van diegenen die uit hoofde van die regels als verantwoordelijken voor de veilige uitvoering van de bouwwerken zijn aangewezen;"
  }
 ],
 "actor": {
  "text": "Manufacturer",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4",
   "e5",
   "e6"
  ]
 },
 "action": {
  "text": "May elect not to undergo applicable conformity assessment and verification or draw up the declaration of performance and conformity.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4",
   "e5",
   "e6"
  ]
 },
 "conditions": [
  {
   "text": "Individual or custom product made non-serially for a specific order; installed in a single identified work by manufacturer responsible for safe incorporation; national rules and supervision apply.",
   "evidenceIds": [
    "e1",
    "e2",
    "e3",
    "e4",
    "e5",
    "e6"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Draft reading of archived CPR Dutch text as published; package rq-fe90abdb231098dfe13292eeb1992892. Verify authentic publication, surrounding provisions, referenced annexes, exceptions, amendments and actor-specific applicability. Empty exceptions does not establish that none exist.",
  "Verify Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates before applying requirements. A contractor is not automatically an economic operator subject to every manufacturer duty. No verified product-specific effective period or executable rule."
 ]
}
```

### eu-construction-products-regulation-2024-3110 p-218c780402d675e28306fef8 (context)

```text
Artikel 13
Prestatie- en conformiteitsverklaring
1. Wanneer een product onder een overeenkomstig de artikelen 5 of 6 vastgestelde geharmoniseerde technische specificatie valt, wordt de fabrikant onderworpen aan het toepasselijke beoordelings- en controlesysteem van bijlage IX en stelt hij een prestatie- en conformiteitsverklaring op voordat een dergelijk product in de handel wordt gebracht. Wanneer een product onder een overeenkomstig artikel 7 vastgestelde geharmoniseerde technische specificatie valt, controleert de fabrikant ook of het product voldoet aan de toepasselijke productvereisten die in gedelegeerde handelingen zijn gespecificeerd. De fabrikant van een product dat niet onder een geharmoniseerde technische specificatie valt, kan een prestatie- en conformiteitsverklaring afgeven overeenkomstig het desbetreffende Europese beoordelingsdocument en de Europese technische beoordeling.
2. Door de prestatie- en conformiteitsverklaring op te stellen, neemt de fabrikant de verantwoordelijkheid op zich voor de conformiteit van het product met de aangegeven prestaties ervan en met alle toepasselijke productvereisten en wordt hij aansprakelijk overeenkomstig de Uniewetgeving en de nationale wetgeving inzake contractuele en niet-contractuele aansprakelijkheid. Zonder objectieve aanwijzingen voor het tegendeel gaan de lidstaten ervan uit dat de door de fabrikant opgestelde prestatie- en conformiteitsverklaring nauwkeurig en betrouwbaar is.
In geval van non-conformiteit of het ontbreken van een prestatie- en conformiteitsverklaring wanneer een dergelijke verklaring vereist is, mag het product niet op de markt worden aangeboden.
```

### eu-construction-products-regulation-2024-3110 p-d27db463c9c43826ba194f26 (cited)

```text
Artikel 14
Vrijstellingen van het opstellen van een prestatie- en conformiteitsverklaring
In afwijking van artikel 13, lid 1, mag een fabrikant besluiten de toepasselijke beoordeling en verificatie van de conformiteit van het product met de toepasselijke productvereisten niet te ondergaan en een prestatie- en conformiteitsverklaring niet op te stellen wanneer een van de volgende situaties van toepassing is:
a)
het product is afzonderlijk of als maatwerk vervaardigd en voldoet aan alle volgende voorwaarden:
i)
het is vervaardigd in een niet-seriematig productieproces;
ii)
het is geproduceerd in verband met een specifieke bestelling;
iii)
het is in één enkel geïdentificeerd bouwwerk geïnstalleerd door een fabrikant die ook verantwoordelijk is voor de veilige verwerking van het product in het bouwwerk, en
iv)
het voldoet aan de toepasselijke nationale regels en het staat onder het toezicht van diegenen die uit hoofde van die regels als verantwoordelijken voor de veilige uitvoering van de bouwwerken zijn aangewezen;
b)
het product is vervaardigd op een uitsluitend voor monumentenzorg geschikte manier in een niet-seriematig productieproces voor de deugdelijke renovatie van bouwwerken die als onderdeel van een als waardevol aangemerkt gebied of vanwege hun bijzondere architecturale of historische waarde, officieel beschermd zijn, overeenkomstig de toepasselijke nationale regels.
```

### eu-construction-products-regulation-2024-3110 p-7f6ff00a4480a3f58230b268 (context)

```text
Artikel 15
Inhoud van de prestatie- en conformiteitsverklaring
1. De prestatie- en conformiteitsverklaring wordt opgesteld volgens het model in bijlage V. In de prestatie- en conformiteitsverklaring worden de prestaties van producten geformuleerd met betrekking tot hun essentiële kenmerken overeenkomstig de relevante geharmoniseerde technische specificaties of het Europees beoordelingsdocument.
Wanneer overeenkomstig artikel 7 gespecificeerde productvereisten van toepassing zijn, wordt in de prestatie- en conformiteitsverklaring vermeld dat is aangetoond dat aan die eisen is voldaan.
2. De prestatie- en conformiteitsverklaring bevat de prestaties inzake ecologische duurzaamheid van het product gedurende de levenscyclus met betrekking tot de in bijlage II vermelde vooraf bepaalde essentiële milieukenmerken voor de aangegeven kenmerken. De prestaties omvatten de gebruikte of waarschijnlijk te gebruiken verpakking en worden berekend aan de hand van de meest recente versie van de software die gratis beschikbaar is op de website van de Commissie.
Updates van de in de eerste alinea bedoelde software worden één jaar na de bekendmaking ervan verplicht voor de toepassing van deze verordening. Dergelijke software-updates kunnen vanaf de datum van bekendmaking vrijwillig worden toegepast.
3. De prestatie- en conformiteitsverklaring heeft ten minste betrekking op de prestaties van een product gedurende de levenscyclus met betrekking tot de volgende essentiële kenmerken:
a)
de essentiële kenmerken in de punten a) tot en met d) van bijlage II, vanaf 8 januari 2026;
b)
de essentiële kenmerken in de punten e) tot en met m) van bijlage II, vanaf 9 januari 2030;
c)
de essentiële kenmerken in de punten n) tot en met s) van bijlage II, vanaf 9 januari 2032.
De prestatie- en conformiteitsverklaring heeft ook betrekking op de essentiële kenmerken die altijd moeten worden aangegeven, zoals bepaald in de overeenkomstig artikel 5, lid 5, vastgestelde gedelegeerde handelingen.
4. Op de prestatie- en conformiteitsverklaring mag geen andere markering dan de CE-markering worden aangebracht.
5. De Commissie is bevoegd overeenkomstig artikel 89 gedelegeerde handelingen vast te stellen om het model in bijlage V te wijzigen teneinde het aan te passen aan de technische vooruitgang met betrekking tot nieuwe informatiebehoeften, de naleving van de in de artikelen 76 en 77 vastgestelde vereisten inzake digitale productpaspoorten te vergemakkelijken en interoperabiliteit en correcte integratie met het systeem voor een digitaal productpaspoort voor de bouw overeenkomstig artikel 75 te waarborgen.
6. De informatie zoals bedoeld in artikel 31 of in voorkomend geval, in artikel 33 van Verordening (EG) nr. 1907/2006 van het Europees Parlement en de Raad (27), wordt samen met de prestatie- en conformiteitsverklaring verstrekt.
```

## lk-fe3532b2-0ae9-40b5-b054-3a47aa516c70

- inputSha256: `c68baa864d55303fd18bf454e32c02ad5e5ff97ca423c5834434e4280c23fa7f`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-fe3532b2-0ae9-40b5-b054-3a47aa516c70",
 "kind": "deadline",
 "title": "CPR Article 95(9): product-family activation",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-construction-products-regulation-2024-3110",
   "sourceSha256": "293a0dfd649433ab819e35e27845d3ea7da7b8b880428bb2520b00ec69292d17",
   "passageId": "p-a0e7fd422e46bd34110ee851",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De in de hoofdstukken I tot en met III vastgestelde vereisten en verplichtingen voor marktdeelnemers zijn alleen van toepassing op een bepaalde productfamilie of een bepaalde productcategorie binnen een dergelijke familie vanaf één jaar na de datum van vaststelling van een in artikel 5, lid 8, bedoelde uitvoeringshandeling die een geharmoniseerde norm verplicht stelt of een in artikel 6, lid 1, bedoelde uitvoeringshandeling die betrekking heeft op die productfamilie of -categorie, tenzij in de uitvoeringshandeling een latere toepassingsdatum is vastgesteld."
  },
  {
   "id": "e2",
   "sourceId": "eu-construction-products-regulation-2024-3110",
   "sourceSha256": "293a0dfd649433ab819e35e27845d3ea7da7b8b880428bb2520b00ec69292d17",
   "passageId": "p-a0e7fd422e46bd34110ee851",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Marktdeelnemers kunnen er niettemin voor kiezen die geharmoniseerde technische specificaties vanaf de inwerkingtreding ervan toe te passen door de procedure te volgen die tot een prestatie- en conformiteitsverklaring leidt."
  }
 ],
 "actor": {
  "text": "Economic operator",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Apply Chapter I–III requirements for a product family/category once applicable implementing-act transition has elapsed.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [
  {
   "text": "Article 5(8) implementing act making harmonised standard mandatory, or Article 6(1) implementing act relating to family/category.",
   "evidenceIds": [
    "e1",
    "e2"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "May opt to apply specifications from entry into force via procedure leading to declaration of performance and conformity.",
   "evidenceIds": [
    "e1",
    "e2"
   ]
  }
 ],
 "timing": [
  {
   "text": "One year after adoption unless act sets later date.",
   "evidenceIds": [
    "e1",
    "e2"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Draft reading of archived CPR Dutch text as published; package rq-db3a4a62ac3baba2696fa378f5967364. Verify authentic publication, surrounding provisions, referenced annexes, exceptions, amendments and actor-specific applicability. Empty exceptions does not establish that none exist.",
  "Verify Article 20 scope, Article 95 product-family transition and implementing acts, and Article 96 dates before applying requirements. A contractor is not automatically an economic operator subject to every manufacturer duty. No verified product-specific effective period or executable rule."
 ]
}
```

### eu-construction-products-regulation-2024-3110 p-b00b697c73e5c88ab1c28501 (context)

```text
Artikel 94
Intrekking
Verordening (EU) nr. 305/2011 wordt ingetrokken met ingang van 8 januari 2026, met uitzondering van artikel 2, de artikelen 4 tot en met 9, de artikelen 11 tot en met 18, de artikelen 27 en 28, de artikelen 36 tot en met 40, de artikelen 47 tot en met 49, de artikelen 52 en 53, artikel 55, en de artikelen 60 tot en met 64 van die verordening en de bijlagen III en V daarbij, die worden ingetrokken met ingang van 8 januari 2040.
Verwijzingen naar de ingetrokken verordening gelden als verwijzingen naar deze verordening en worden gelezen volgens de in bijlage XI bij deze verordening opgenomen concordantietabel.
```

### eu-construction-products-regulation-2024-3110 p-a0e7fd422e46bd34110ee851 (cited)

```text
Artikel 95
Afwijkingen en overgangsbepalingen
1. Uit hoofde van Verordening (EU) nr. 305/2011 aangewezen productcontactpunten voor de bouw worden ook geacht te zijn aangewezen uit hoofde van deze verordening.
2. Uit hoofde van Verordening (EU) nr. 305/2011 aangewezen of aangemelde TBI’s en aangemelde instanties worden ook geacht te zijn aangewezen of aangemeld uit hoofde van deze verordening. Zij worden echter opnieuw beoordeeld en aangewezen door de aanwijzende lidstaten in overeenstemming met hun periodieke herbeoordelingscyclus en uiterlijk op 8 januari 2030. De bezwaarprocedure van artikel 51, lid 5, van deze verordening is van toepassing.
3. Geharmoniseerde normen waarvan de referentienummers zijn opgenomen in de overeenkomstig artikel 17, lid 5, van Verordening (EU) nr. 305/2011 bekendgemaakte lijst en die op 8 januari 2026 van kracht zijn, blijven uit hoofde van Verordening (EU) nr. 305/2011 geldig totdat ze door de Commissie of anderszins worden ingetrokken.
4. Europese beoordelingsdocumenten waarvan de referentienummers uiterlijk op 8 januari 2026 in de overeenkomstig artikel 22 van Verordening (EU) nr. 305/2011 bekendgemaakte lijst zijn opgenomen, blijven geldig tot 9 januari 2031, tenzij ze om andere redenen zijn vervallen. Producten worden niet in de handel gebracht op basis van Europese technische beoordelingen die na 9 januari 2036 overeenkomstig die Europese beoordelingsdocumenten zijn afgegeven.
5. Wanneer een overeenkomstig artikel 5, lid 8, of artikel 6, lid 1, van deze verordening vastgestelde geharmoniseerde technische specificatie betrekking heeft op hetzelfde product en hetzelfde beoogde gebruik als een Europees beoordelingsdocument waarvan het referentienummer is opgenomen in de overeenkomstig artikel 22 van Verordening (EU) nr. 305/2011 bekendgemaakte lijst, wordt het Europees beoordelingsdocument niet langer gebruikt voor de toepassing van deze verordening en worden producten niet in de handel gebracht op basis van Europese technische beoordelingen die overeenkomstig dat Europees beoordelingsdocument zijn afgegeven.
6. Europese technische beoordelingen die zijn afgegeven op grond van Europese beoordelingsdocumenten waarvan de referentienummers op 8 januari 2026 niet in de overeenkomstig artikel 22 van Verordening (EU) nr. 305/2011 bekendgemaakte lijst zijn opgenomen, worden behandeld als verzoeken om Europese technische beoordeling in het kader van deze verordening. De administratieve overdracht vindt voor de fabrikant kosteloos plaats.
7. Certificaten, testverslagen en Europese technische beoordelingen die uit hoofde van Verordening (EU) nr. 305/2011 zijn afgegeven, kunnen worden gebruikt als technische basis om aan te tonen dat een product aan deze verordening voldoet wanneer het producttype overeenkomt met een producttype uit hoofde van deze verordening, en wanneer de vereisten en beoordelingsmethoden geldig zijn in het licht van de toepasselijke geharmoniseerde technische specificatie of het toepasselijke Europese beoordelingsdocument. Dergelijke documenten kunnen onder de voorwaarden van artikel 62 van deze verordening, die op overeenkomstige wijze worden toegepast, worden erkend.
8. Artikel 2, de artikelen 4 tot en met 9, de artikelen 11 tot en met 18, de artikelen 27 en 28, de artikelen 36 tot en met 40, de artikelen 47 tot en met 49, de artikelen 52 en 53, artikel 55, en de artikelen 60 tot en met 64 van Verordening (EU) nr. 305/2011 zijn alleen van toepassing op producten die onder de in lid 3 van dit artikel bedoelde normen vallen of op producten die onder de in lid 4 van dit artikel bedoelde Europese beoordelingsdocumenten vallen.
Voor de toepassing van artikel 5, lid 7, artikel 6, lid 1, en artikel 31, lid 2, van deze verordening worden geharmoniseerde normen waarvan de referentienummers zijn opgenomen in de overeenkomstig artikel 17, lid 5, van Verordening (EU) nr. 305/2011 bekendgemaakte lijst en die niet zijn ingetrokken, behandeld als geharmoniseerde prestatienormen.
9. De in de hoofdstukken I tot en met III vastgestelde vereisten en verplichtingen voor marktdeelnemers zijn alleen van toepassing op een bepaalde productfamilie of een bepaalde productcategorie binnen een dergelijke familie vanaf één jaar na de datum van vaststelling van een in artikel 5, lid 8, bedoelde uitvoeringshandeling die een geharmoniseerde norm verplicht stelt of een in artikel 6, lid 1, bedoelde uitvoeringshandeling die betrekking heeft op die productfamilie of -categorie, tenzij in de uitvoeringshandeling een latere toepassingsdatum is vastgesteld. Marktdeelnemers kunnen er niettemin voor kiezen die geharmoniseerde technische specificaties vanaf de inwerkingtreding ervan toe te passen door de procedure te volgen die tot een prestatie- en conformiteitsverklaring leidt.
10. Uiterlijk één jaar na de datum van toepassing van vereisten en verplichtingen met betrekking tot een bepaalde productfamilie of -categorie zoals bedoeld in lid 9 van dit artikel, schrapt de Commissie de referentienummers van geharmoniseerde normen en Europese beoordelingsdocumenten of delen daarvan, die overeenkomstig artikel 17, lid 5, en artikel 22 van Verordening (EU) nr. 305/2011 zijn bekendgemaakt, uit het Publicatieblad van de Europese Unie indien ze betrekking hebben op dezelfde productfamilie of -categorie.
```

### eu-construction-products-regulation-2024-3110 p-d092721a41fab0b38bc03787 (context)

```text
Artikel 96
Inwerkingtreding
Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie.
Zij is van toepassing met ingang van 8 januari 2026, met uitzondering van de artikelen 1 tot en met artikel 4, artikel 5, leden 1 tot en met 7, artikel 7, lid 1, artikel 9, artikel 10, artikel 12, lid 1, eerste alinea, artikel 16, lid 3, artikel 37, lid 4, artikel 63, artikel 89 en artikel 90, en bijlagen I, II, III, IV, VII, IX en X daarbij, die van toepassing zijn met ingang van 7 januari 2025, en artikel 92, dat van toepassing is met ingang van 8 januari 2027.
Deze verordening is verbindend in al haar onderdelen en is rechtstreeks toepasselijk in elke lidstaat.
Gedaan te Straatsburg, 27 november 2024.
Voor het Europees Parlement
De voorzitter
R. METSOLA
Voor de Raad
De voorzitter
BÓKA J.
(1) PB C 75 van 28.2.2023, blz. 159.
(2) Standpunt van het Europees Parlement van 10 april 2024 (nog niet in het Publicatieblad bekendgemaakt) en besluit van de Raad van 5 november 2024.
(3) Verordening (EU) nr. 305/2011 van het Europees Parlement en de Raad van 9 maart 2011 tot vaststelling van geharmoniseerde voorwaarden voor het verhandelen van bouwproducten en tot intrekking van Richtlijn 89/106/EEG van de Raad (PB L 88 van 4.4.2011, blz. 5).
(4) PB C 474 van 24.11.2021, blz. 41.
(5) Richtlijn 2014/35/EU van het Europees Parlement en de Raad van 26 februari 2014 betreffende de harmonisatie van de wetgevingen van de lidstaten inzake het op de markt aanbieden van elektrisch materiaal bestemd voor gebruik binnen bepaalde spanningsgrenzen (PB L 96 van 29.3.2014, blz. 357).
(6) Richtlijn 2014/30/EU van het Europees Parlement en de Raad van 26 februari 2014 betreffende de harmonisatie van de wetgevingen van de lidstaten inzake elektromagnetische compatibiliteit (PB L 96 van 29.3.2014, blz. 79).
(7) Richtlijn 2014/53/EU van het Europees Parlement en de Raad van 16 april 2014 betreffende de harmonisatie van de wetgevingen van de lidstaten inzake het op de markt aanbieden van radioapparatuur en tot intrekking van Richtlijn 1999/5/EG (PB L 153 van 22.5.2014, blz. 62).
(8) Richtlijn 2001/95/EG van het Europees Parlement en de Raad van 3 december 2001 inzake algemene productveiligheid (PB L 11 van 15.1.2002, blz. 4).
```

