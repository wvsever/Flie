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
  "seconds": 9.4,
  "detail": "run by the remote factory executor at c3ef8492d896fb86e801b0d5cce7b18e4cace495"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 2.9,
  "detail": "run by the remote factory executor at c3ef8492d896fb86e801b0d5cce7b18e4cace495"
 }
]
```

## lk-7a2e9f4b-a6c2-48f1-9bd3-d1e7a3b20006

- inputSha256: `14862c1fcfb5f820206e2ea92d9c5fb3f4e893cb3f5c0f692fbfd7b2cf63322c`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-7a2e9f4b-a6c2-48f1-9bd3-d1e7a3b20006",
 "kind": "deadline",
 "title": "Commission autonomous driving systems assessment",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-driving-times-regulation-561-2006",
   "sourceSha256": "fbbee85dffc1dea6aa651b3fb0e16d706f5d8da7b4cb6bd2c96d657ec0e3deeb",
   "passageId": "p-ce5e81358f8ce5add6295ef0",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Uiterlijk 31 december 2025 stelt de Commissie een verslag op met een beoordeling van het gebruik van autonome rijsystemen in de lidstaten."
  },
  {
   "id": "e2",
   "sourceId": "eu-driving-times-regulation-561-2006",
   "sourceSha256": "fbbee85dffc1dea6aa651b3fb0e16d706f5d8da7b4cb6bd2c96d657ec0e3deeb",
   "passageId": "p-ce5e81358f8ce5add6295ef0",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "In dat verslag wordt bijzondere aandacht besteed aan de mogelijke gevolgen van deze systemen voor de rij- en rusttijden, en dient zij dit in bij het Europees Parlement en de Raad."
  },
  {
   "id": "e3",
   "sourceId": "eu-driving-times-regulation-561-2006",
   "sourceSha256": "fbbee85dffc1dea6aa651b3fb0e16d706f5d8da7b4cb6bd2c96d657ec0e3deeb",
   "passageId": "p-ce5e81358f8ce5add6295ef0",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Dat verslag gaat zo nodig vergezeld van een wetgevingsvoorstel ter wijziging van deze verordening."
  }
 ],
 "actor": {
  "text": "European Commission",
  "evidenceIds": [
   "e1",
   "e2",
   "e3"
  ]
 },
 "action": {
  "text": "Prepare and submit assessment report on autonomous driving systems in Member States, including potential effects on driving and rest times, with legislative proposal if necessary.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [
  {
   "text": "By 31 December 2025; statutory deadline is not evidence that report was published.",
   "evidenceIds": [
    "e1",
    "e2",
    "e3"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Check vehicle/operation scope, national derogations, AETR and later amendments; driving time is distinct from working time.",
  "Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."
 ]
}
```

### eu-driving-times-regulation-561-2006 p-8d96c1641e3841350bc57929 (context)

```text
Artikel 9
▼M3
1.
In afwijking van artikel 8 mag, wanneer een bestuurder een voertuig begeleidt dat per veerboot of trein wordt vervoerd, en op voorwaarde dat hij een normale dagelijkse rusttijd of een verkorte wekelijkse rusttijd neemt, die rusttijd hooguit tweemaal worden onderbroken door andere activiteiten die samen niet langer dan één uur duren. Tijdens die normale dagelijkse rusttijd of verkorte wekelijkse rusttijd moet de bestuurder kunnen beschikken over een slaapcabine, bed of slaapbank.
Wat de normale wekelijkse rusttijden betreft, geldt die afwijking alleen voor veerboot- of treinreizen indien:
a)
de geplande reis ten minste 8 uur zal duren, en
b)
de bestuurder toegang heeft tot een slaapcabine op de veerboot of de trein.
2.
Tijd besteed om te reizen naar een plaats om controle te nemen over een voertuig dat onder het toepassingsgebied van deze verordening valt, of om terug te keren van deze plaats, wanneer het voertuig zich niet in de woonplaats van de bestuurder of in de exploitatievestiging van de werkgever waaraan de bestuurder normalerwijze verbonden is, bevindt, wordt niet geteld als rust of een onderbreking, tenzij de bestuurder reist met een veerboot of trein en een bed of slaapcabine ter beschikking heeft.
▼B
3.
Tijd besteed door een bestuurder om met een voertuig dat buiten het toepassingsgebied van deze verordening valt, te rijden naar of van een voertuig dat onder het toepassingsgebied van deze verordening valt en zich niet in de woonplaats van de bestuurder of in de exploitatievestiging van de werkgever waaraan de bestuurder normalerwijze verbonden is, bevindt, wordt geteld als „andere werkzaamheden”.
▼M3
```

### eu-driving-times-regulation-561-2006 p-ce5e81358f8ce5add6295ef0 (cited)

```text
Artikel 9 bis
Uiterlijk 31 december 2025 stelt de Commissie een verslag op met een beoordeling van het gebruik van autonome rijsystemen in de lidstaten. In dat verslag wordt bijzondere aandacht besteed aan de mogelijke gevolgen van deze systemen voor de rij- en rusttijden, en dient zij dit in bij het Europees Parlement en de Raad. Dat verslag gaat zo nodig vergezeld van een wetgevingsvoorstel ter wijziging van deze verordening.
▼B
HOOFDSTUK III
AANSPRAKELIJHEID VAN DE VERVOERSONDERNEMING
```

### eu-driving-times-regulation-561-2006 p-bf7ee8031c289f85a3aba260 (context)

```text
Artikel 10
▼M3
1.
Een vervoersonderneming mag bestuurders die zij in dienst heeft of die haar ter beschikking zijn gesteld, niet betalen, zelfs niet in de vorm van premies of loontoeslagen, naargelang de afgelegde afstand, de leveringssnelheid en/of de hoeveelheid vervoerde goederen indien dergelijke betalingen van die aard zijn de verkeersveiligheid in gevaar te brengen en/of inbreuken op deze verordening aan te moedigen.
▼B
2.
De vervoersonderneming organiseert het werk van de bestuurders zoals bedoeld in lid 1 zodanig dat deze Verordening (EEG) nr. 3821/85 en hoofdstuk II van deze verordening kunnen naleven. De vervoersonderneming instrueert de bestuurder naar behoren, en zij controleert daartoe regelmatig of het bepaalde in Verordening (EEG) nr. 3821/85 en in hoofdstuk II van de onderhavige verordening wordt nageleefd.
3.
De vervoersonderneming is aansprakelijk voor inbreuken van de bestuurders van de onderneming, ook wanneer die inbreuken zijn begaan op het grondgebied van een andere lidstaat of van een derde land.
Onverminderd het recht van de lidstaten om de vervoersondernemingen volledig aansprakelijk te stellen, kunnen de lidstaten die aansprakelijkheid laten afhangen van de vraag of de onderneming een inbreuk tegen de leden 1 en 2 heeft begaan. De lidstaten mogen alle bewijsstukken in overweging nemen die kunnen staven dat de vervoersonderneming redelijkerwijs niet aansprakelijk kan worden gesteld voor de begane inbreuk.
4.
Ondernemingen, expediteurs, bevrachters, touroperators, hoofd‐ en onderaannemers en uitleenbedrijven voor bestuurders zorgen ervoor dat contractueel overeengekomen tijdschema's voor het vervoer aan deze verordening voldoen.
5.
a)
Een vervoersonderneming die gebruikmaakt van voertuigen die zijn uitgerust met een controleapparaat dat in overeenstemming is met bijlage I B van Verordening (EEG) nr. 3821/85 en die onder het toepassingsgebied en de bepalingen van deze verordening vallen:
i)
zorgt ervoor dat alle relevante gegevens zo vaak als is voorgeschreven door de lidstaat, van de voertuigunit en de bestuurderskaart worden overgebracht. Tevens brengt de vervoersonderneming de relevante gegevens frequenter over om ervoor te zorgen dat alle door of voor die onderneming verrichte activiteiten worden overgebracht;
ii)
zorgt ervoor dat alle gegevens die van de voertuigunit en de bestuurderskaart worden overgebracht gedurende ten minste twaalf maanden vanaf de registratie ervan worden bewaard en op verzoek van de met controle belaste ambtenaar in de vestigingen van de onderneming rechtstreeks of op afstand toegankelijk zijn;
b)
```

## lk-7c9a1e2b-e31c-46a9-8db7-d31a6f2c0004

- inputSha256: `5dd5ab35a4c2ac34e25289fafc12e0dbac2bceb900a9b7075e09020ca5148b12`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-7c9a1e2b-e31c-46a9-8db7-d31a6f2c0004",
 "kind": "obligation",
 "title": "Regular passenger transport roster retention",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-driving-times-regulation-561-2006",
   "sourceSha256": "fbbee85dffc1dea6aa651b3fb0e16d706f5d8da7b4cb6bd2c96d657ec0e3deeb",
   "passageId": "p-6e49e9dbf11c0907d1d2c350",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "alle in lid 2 genoemde gegevens bevatten voor een periode die minimaal de dag van controle en de voorgaande 56 dagen beslaat; die gegevens moeten met regelmatige tussenpozen, die niet langer mogen zijn dan één maand, worden bijgewerkt;"
  },
  {
   "id": "e2",
   "sourceId": "eu-driving-times-regulation-561-2006",
   "sourceSha256": "fbbee85dffc1dea6aa651b3fb0e16d706f5d8da7b4cb6bd2c96d657ec0e3deeb",
   "passageId": "p-6e49e9dbf11c0907d1d2c350",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "worden ondertekend door het hoofd van de vervoersonderneming of diens gevolmachtigde; en"
  },
  {
   "id": "e3",
   "sourceId": "eu-driving-times-regulation-561-2006",
   "sourceSha256": "fbbee85dffc1dea6aa651b3fb0e16d706f5d8da7b4cb6bd2c96d657ec0e3deeb",
   "passageId": "p-6e49e9dbf11c0907d1d2c350",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "na afloop van de betrokken periode gedurende één jaar worden bewaard door de vervoersonderneming."
  }
 ],
 "actor": {
  "text": "Transport undertaking",
  "evidenceIds": [
   "e1",
   "e2",
   "e3"
  ]
 },
 "action": {
  "text": "Maintain roster for control day and preceding 56 days, update at intervals no longer than one month, obtain signature and retain for one year after period.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3"
  ]
 },
 "conditions": [
  {
   "text": "Article 16(1) specified regular passenger services without control apparatus.",
   "evidenceIds": [
    "e1",
    "e2",
    "e3"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "This Article 16 provision concerns specified regular passenger transport without the control apparatus; do not apply generally to construction transport.",
  "Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."
 ]
}
```

### eu-driving-times-regulation-561-2006 p-3f4f37bb7faea5ce62cab6e5 (context)

```text
Artikel 15
De lidstaten zorgen ervoor dat bestuurders van de in artikel 3, onder a), omschreven voertuigen onder de toepassing vallen van nationale regels die een adequate bescherming bieden in de vorm van toegestane rijtijden en voorgeschreven onderbrekingen en rusttijden. De lidstaten stellen de Commissie in kennis van de relevante nationale regels die op dergelijke bestuurders van toepassing zijn.
▼B
HOOFDSTUK V
CONTROLEPROCEDURES EN SANCTIES
```

### eu-driving-times-regulation-561-2006 p-6e49e9dbf11c0907d1d2c350 (cited)

```text
Artikel 16
1.
Indien er in het voertuig geen controleapparaat is geïnstalleerd overeenkomstig Verordening (EEG) nr. 3821/85, zijn de bepalingen in de leden 2 en 3 van dit artikel van toepassing op:
a)
geregelde diensten van nationaal personenvervoer; en
b)
geregelde diensten van internationaal personenvervoer, indien het begin‐ en het eindpunt van de lijn zich bevinden binnen een afstand van 50 km hemelsbreed van een grens tussen twee lidstaten, en indien het traject niet langer is dan 100 km.
2.
De vervoersonderneming stelt een dienstregeling en een dienstrooster op, die voor iedere bestuurder de naam, de standplaats alsmede het vooraf vastgestelde rooster moeten bevatten van de verschillende rijperioden, de andere werkzaamheden, de onderbrekingen en de beschikbaarheid.
Iedere bestuurder die een in lid 1 bedoelde dienst onderhoudt, moet een uittreksel uit het dienstrooster en een afschrift van de dienstregeling bij zich hebben.
3.
Het dienstrooster moet:
▼M3
a)
alle in lid 2 genoemde gegevens bevatten voor een periode die minimaal de dag van controle en de voorgaande 56 dagen beslaat; die gegevens moeten met regelmatige tussenpozen, die niet langer mogen zijn dan één maand, worden bijgewerkt;
▼B
b)
worden ondertekend door het hoofd van de vervoersonderneming of diens gevolmachtigde; en
c)
na afloop van de betrokken periode gedurende één jaar worden bewaard door de vervoersonderneming. De vervoersonderneming verstrekt de betrokken bestuurders op verzoek een uittreksel uit het rooster; en
```

### eu-driving-times-regulation-561-2006 p-b222749add35cc6ae70cc729 (context)

```text
d)
op verzoek van een met controle belaste ambtenaar worden getoond en overhandigd.
▼M4
4.
Voor controles langs de weg moet de bestuurder, totdat een digitaal reisblad beschikbaar is, het gebruik van de afwijkingen uit hoofde van artikel 7, derde alinea, en artikel 8, leden 2 bis en 6 bis, kunnen rechtvaardigen door:
a)
aan boord een ingevuld reisblad te hebben met de informatie die vereist is overeenkomstig Verordening (EG) nr. 1073/2009; het is de verantwoordelijkheid van de vervoersonderneming om de bestuurder voorafgaand aan elke reis uit te rusten met ingevulde reisbladen, en
b)
aan boord papieren of elektronische kopieën te hebben van dergelijke reisbladen die informatie bevatten over de voorafgaande 28 dagen en, vanaf 31 december 2024, de voorafgaande 56 dagen.
De verplichting in punt b) van de eerste alinea vervalt ten laatste wanneer het voertuig gebruikmaakt van een tachograaf waarmee het in lid 5 bedoelde type personenvervoer kan worden geregistreerd.
Voor binnenlands personenvervoer kan gebruik worden gemaakt van het reisblad voor internationaal personenvervoer, waarbij wordt aangegeven dat het voor binnenlands personenvervoer wordt gebruikt. De Commissie kan een uitvoeringshandeling vaststellen waarbij het model van het reisblad voor binnenlands personenvervoer wordt vastgesteld om de controles op de naleving indien passend te vereenvoudigen. Die uitvoeringshandeling wordt volgens de in artikel 24, lid 2 bis, bedoelde onderzoeksprocedure vastgesteld.
Uiterlijk op 31 december 2026 beoordeelt de Commissie de opties voor digitalisering van het reisblad voor bestuurders die ongeregeld personenvervoer verrichten in termen van haalbaarheid, kosteneffectiviteit en het effect ervan op de afdwingbaarheid en de arbeidsomstandigheden van de bestuurders, en dient zij indien passend bij het Europees Parlement en de Raad een wetgevingsvoorstel in met betrekking tot die digitalisering.
Die beoordeling omvat de ontwikkeling van een digitaal reisblad met de vereiste informatie overeenkomstig Verordening (EG) nr. 1073/2009, zodat die informatie vóór het begin van de reis elektronisch kan worden geregistreerd in een meertalige interface waartoe de ondernemers toegang hebben. Daartoe kan de Commissie ook de mogelijkheid onderzoeken om een of meer nieuwe modules te ontwikkelen voor het Informatiesysteem interne markt, dat werd ingesteld bij Verordening (EU) nr. 1024/2012 van het Europees Parlement en de Raad ( 5 ).
5.
Om een uniforme toepassing en handhaving van artikel 7, derde alinea, en artikel 8, leden 2 bis en 6 bis, te waarborgen, stelt de Commissie bij de eerstvolgende herziening van Uitvoeringsverordening (EU) 2016/799 van de Commissie ( 6 ), of bij de vervanging ervan door een andere uitvoeringshandeling, en uiterlijk op 23 november 2025, uitvoeringshandelingen vast waarbij passende technische specificaties worden vastgesteld die de registratie en opslag in de tachograaf van gegevens over het type personenvervoer, namelijk geregeld of ongeregeld personenvervoer, mogelijk maken. De toepassingsdatum van die uitvoeringshandelingen wordt na raadpleging van de betrokken belanghebbenden vastgesteld. Die uitvoeringshandelingen worden volgens de in artikel 24, lid 2 bis, bedoelde onderzoeksprocedure vastgesteld.
▼B
```

## lk-a6b1f8d2-e31c-46a9-8db7-d31a6f2c0003

- inputSha256: `9e44a3006f774ea34492c04a631c48cc7b0e58c6a4f3c969e6961a316e121af4`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-a6b1f8d2-e31c-46a9-8db7-d31a6f2c0003",
 "kind": "obligation",
 "title": "Regular passenger transport duty roster records",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-driving-times-regulation-561-2006",
   "sourceSha256": "fbbee85dffc1dea6aa651b3fb0e16d706f5d8da7b4cb6bd2c96d657ec0e3deeb",
   "passageId": "p-6e49e9dbf11c0907d1d2c350",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De vervoersonderneming stelt een dienstregeling en een dienstrooster op, die voor iedere bestuurder de naam, de standplaats alsmede het vooraf vastgestelde rooster moeten bevatten van de verschillende rijperioden, de andere werkzaamheden, de onderbrekingen en de beschikbaarheid."
  }
 ],
 "actor": {
  "text": "Transport undertaking",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Prepare timetable and duty roster listing driver name, base, planned driving, other work, breaks and availability.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "Article 16(1) specified regular passenger services without control apparatus.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "This Article 16 provision concerns specified regular passenger transport without the control apparatus; do not apply generally to construction transport.",
  "Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."
 ]
}
```

### eu-driving-times-regulation-561-2006 p-3f4f37bb7faea5ce62cab6e5 (context)

```text
Artikel 15
De lidstaten zorgen ervoor dat bestuurders van de in artikel 3, onder a), omschreven voertuigen onder de toepassing vallen van nationale regels die een adequate bescherming bieden in de vorm van toegestane rijtijden en voorgeschreven onderbrekingen en rusttijden. De lidstaten stellen de Commissie in kennis van de relevante nationale regels die op dergelijke bestuurders van toepassing zijn.
▼B
HOOFDSTUK V
CONTROLEPROCEDURES EN SANCTIES
```

### eu-driving-times-regulation-561-2006 p-6e49e9dbf11c0907d1d2c350 (cited)

```text
Artikel 16
1.
Indien er in het voertuig geen controleapparaat is geïnstalleerd overeenkomstig Verordening (EEG) nr. 3821/85, zijn de bepalingen in de leden 2 en 3 van dit artikel van toepassing op:
a)
geregelde diensten van nationaal personenvervoer; en
b)
geregelde diensten van internationaal personenvervoer, indien het begin‐ en het eindpunt van de lijn zich bevinden binnen een afstand van 50 km hemelsbreed van een grens tussen twee lidstaten, en indien het traject niet langer is dan 100 km.
2.
De vervoersonderneming stelt een dienstregeling en een dienstrooster op, die voor iedere bestuurder de naam, de standplaats alsmede het vooraf vastgestelde rooster moeten bevatten van de verschillende rijperioden, de andere werkzaamheden, de onderbrekingen en de beschikbaarheid.
Iedere bestuurder die een in lid 1 bedoelde dienst onderhoudt, moet een uittreksel uit het dienstrooster en een afschrift van de dienstregeling bij zich hebben.
3.
Het dienstrooster moet:
▼M3
a)
alle in lid 2 genoemde gegevens bevatten voor een periode die minimaal de dag van controle en de voorgaande 56 dagen beslaat; die gegevens moeten met regelmatige tussenpozen, die niet langer mogen zijn dan één maand, worden bijgewerkt;
▼B
b)
worden ondertekend door het hoofd van de vervoersonderneming of diens gevolmachtigde; en
c)
na afloop van de betrokken periode gedurende één jaar worden bewaard door de vervoersonderneming. De vervoersonderneming verstrekt de betrokken bestuurders op verzoek een uittreksel uit het rooster; en
```

### eu-driving-times-regulation-561-2006 p-b222749add35cc6ae70cc729 (context)

```text
d)
op verzoek van een met controle belaste ambtenaar worden getoond en overhandigd.
▼M4
4.
Voor controles langs de weg moet de bestuurder, totdat een digitaal reisblad beschikbaar is, het gebruik van de afwijkingen uit hoofde van artikel 7, derde alinea, en artikel 8, leden 2 bis en 6 bis, kunnen rechtvaardigen door:
a)
aan boord een ingevuld reisblad te hebben met de informatie die vereist is overeenkomstig Verordening (EG) nr. 1073/2009; het is de verantwoordelijkheid van de vervoersonderneming om de bestuurder voorafgaand aan elke reis uit te rusten met ingevulde reisbladen, en
b)
aan boord papieren of elektronische kopieën te hebben van dergelijke reisbladen die informatie bevatten over de voorafgaande 28 dagen en, vanaf 31 december 2024, de voorafgaande 56 dagen.
De verplichting in punt b) van de eerste alinea vervalt ten laatste wanneer het voertuig gebruikmaakt van een tachograaf waarmee het in lid 5 bedoelde type personenvervoer kan worden geregistreerd.
Voor binnenlands personenvervoer kan gebruik worden gemaakt van het reisblad voor internationaal personenvervoer, waarbij wordt aangegeven dat het voor binnenlands personenvervoer wordt gebruikt. De Commissie kan een uitvoeringshandeling vaststellen waarbij het model van het reisblad voor binnenlands personenvervoer wordt vastgesteld om de controles op de naleving indien passend te vereenvoudigen. Die uitvoeringshandeling wordt volgens de in artikel 24, lid 2 bis, bedoelde onderzoeksprocedure vastgesteld.
Uiterlijk op 31 december 2026 beoordeelt de Commissie de opties voor digitalisering van het reisblad voor bestuurders die ongeregeld personenvervoer verrichten in termen van haalbaarheid, kosteneffectiviteit en het effect ervan op de afdwingbaarheid en de arbeidsomstandigheden van de bestuurders, en dient zij indien passend bij het Europees Parlement en de Raad een wetgevingsvoorstel in met betrekking tot die digitalisering.
Die beoordeling omvat de ontwikkeling van een digitaal reisblad met de vereiste informatie overeenkomstig Verordening (EG) nr. 1073/2009, zodat die informatie vóór het begin van de reis elektronisch kan worden geregistreerd in een meertalige interface waartoe de ondernemers toegang hebben. Daartoe kan de Commissie ook de mogelijkheid onderzoeken om een of meer nieuwe modules te ontwikkelen voor het Informatiesysteem interne markt, dat werd ingesteld bij Verordening (EU) nr. 1024/2012 van het Europees Parlement en de Raad ( 5 ).
5.
Om een uniforme toepassing en handhaving van artikel 7, derde alinea, en artikel 8, leden 2 bis en 6 bis, te waarborgen, stelt de Commissie bij de eerstvolgende herziening van Uitvoeringsverordening (EU) 2016/799 van de Commissie ( 6 ), of bij de vervanging ervan door een andere uitvoeringshandeling, en uiterlijk op 23 november 2025, uitvoeringshandelingen vast waarbij passende technische specificaties worden vastgesteld die de registratie en opslag in de tachograaf van gegevens over het type personenvervoer, namelijk geregeld of ongeregeld personenvervoer, mogelijk maken. De toepassingsdatum van die uitvoeringshandelingen wordt na raadpleging van de betrokken belanghebbenden vastgesteld. Die uitvoeringshandelingen worden volgens de in artikel 24, lid 2 bis, bedoelde onderzoeksprocedure vastgesteld.
▼B
```

## lk-a9c2e7b1-a71c-4bd3-9e82-c8d2a7f10003

- inputSha256: `3e638e5aa5da9e13dbc8fbc14e010522727ab1f6f5596f97dd018f4a76fd23a1`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-a9c2e7b1-a71c-4bd3-9e82-c8d2a7f10003",
 "kind": "definition",
 "title": "Driving time safe parking delegated act objection period",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-driving-times-regulation-561-2006",
   "sourceSha256": "fbbee85dffc1dea6aa651b3fb0e16d706f5d8da7b4cb6bd2c96d657ec0e3deeb",
   "passageId": "p-38a41f253b4574a5a2d21136",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Een overeenkomstig artikel 8 bis vastgestelde gedelegeerde handeling treedt alleen in werking indien het Europees Parlement noch de Raad daartegen binnen een termijn van twee maanden na de kennisgeving van de handeling aan het Europees Parlement en de Raad bezwaar heeft gemaakt, of indien zowel het Europees Parlement als de Raad voor het verstrijken van die termijn de Commissie hebben medegedeeld dat zij daartegen geen bezwaar zullen maken."
  },
  {
   "id": "e2",
   "sourceId": "eu-driving-times-regulation-561-2006",
   "sourceSha256": "fbbee85dffc1dea6aa651b3fb0e16d706f5d8da7b4cb6bd2c96d657ec0e3deeb",
   "passageId": "p-38a41f253b4574a5a2d21136",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Die termijn wordt op initiatief van het Europees Parlement of de Raad met twee maanden verlengd."
  }
 ],
 "actor": {
  "text": "European Parliament and Council",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Article 8 bis delegated act enters into force only in absence of objection within two months after notification or earlier no-objection confirmation from both institutions; either may initiate two-month extension.",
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
  "Check operation scope, current implementing acts and subsequent amendments; passenger-service derogations are not general construction transport exemptions.",
  "Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."
 ]
}
```

### eu-driving-times-regulation-561-2006 p-b76dab1a6ad2312fc7c0fe8a (context)

```text
Artikel 23
De Gemeenschap opent onderhandelingen met derde landen wanneer dit nodig is voor de toepassing van deze verordening.
▼M3
```

### eu-driving-times-regulation-561-2006 p-38a41f253b4574a5a2d21136 (cited)

```text
Artikel 23 bis
1.
De bevoegdheid om gedelegeerde handelingen vast te stellen, wordt aan de Commissie toegekend onder de in dit artikel neergelegde voorwaarden.
2.
De in artikel 8 bis bedoelde bevoegdheid om gedelegeerde handelingen vast te stellen, wordt aan de Commissie toegekend voor een periode van vijf jaar vanaf 20 augustus 2020.
De Commissie stelt uiterlijk negen maanden voor het einde van de termijn van vijf jaar een verslag op over de bevoegdheidsdelegatie. De bevoegdheidsdelegatie wordt stilzwijgend met termijnen van dezelfde duur verlengd, tenzij het Europees Parlement of de Raad zich uiterlijk drie maanden voor het einde van elke termijn tegen deze verlenging verzet.
3.
Het Europees Parlement of de Raad kan de in artikel 8 bis bedoelde bevoegdheidsdelegatie te allen tijde intrekken. Het besluit tot intrekking beëindigt de delegatie van de in dat besluit genoemde bevoegdheid. Het wordt van kracht op de dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie of op een daarin genoemde latere datum. Het laat de geldigheid van de reeds van kracht zijnde gedelegeerde handelingen onverlet.
4.
Vóór de vaststelling van een gedelegeerde handeling raadpleegt de Commissie de door elke lidstaat aangewezen deskundigen overeenkomstig de beginselen die zijn neergelegd in het Interinstitutioneel Akkoord van 13 april 2016 over beter wetgeven ( 9 ).
5.
Zodra de Commissie een gedelegeerde handeling heeft vastgesteld, doet zij daarvan gelijktijdig kennisgeving aan het Europees Parlement en de Raad.
6.
Een overeenkomstig artikel 8 bis vastgestelde gedelegeerde handeling treedt alleen in werking indien het Europees Parlement noch de Raad daartegen binnen een termijn van twee maanden na de kennisgeving van de handeling aan het Europees Parlement en de Raad bezwaar heeft gemaakt, of indien zowel het Europees Parlement als de Raad voor het verstrijken van die termijn de Commissie hebben medegedeeld dat zij daartegen geen bezwaar zullen maken. Die termijn wordt op initiatief van het Europees Parlement of de Raad met twee maanden verlengd.
▼B
```

### eu-driving-times-regulation-561-2006 p-fe616a4d15027f2ee92e0028 (context)

```text
Artikel 24
1.
De Commissie wordt bijgestaan door een comité ingesteld bij artikel 18, lid 1, van Verordening (EEG) nr. 3821/85.
▼M3
2.
Indien naar dit lid wordt verwezen, is artikel 4 van Verordening (EU) nr. 182/2011 van het Europees Parlement en de Raad ( 10 ) van toepassing.
2 bis.
Wanneer naar dit lid wordt verwezen, is artikel 5 van Verordening (EU) nr. 182/2011 van toepassing.
▼B
3.
Het comité stelt zijn reglement van orde vast.
```

## lk-b17a9d3e-a71c-4bd3-9e82-c8d2a7f1000b

- inputSha256: `c35a3155f0061081902cad56b59f9eec94ac743e05315ae3132da3268d35bf3c`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-b17a9d3e-a71c-4bd3-9e82-c8d2a7f1000b",
 "kind": "definition",
 "title": "Construction products delegation renewal",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-construction-products-regulation-305-2011",
   "sourceSha256": "631c7d034dc9a7a9682d151818f1a502a451dbde5329e8efbc352a71095a1e97",
   "passageId": "p-ee97f79e4b263c5b99bbf8d7",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De bevoegdheid tot vaststelling van de in artikel 60 bedoelde gedelegeerde handelingen, wordt aan de Commissie verleend voor een termijn van vijf jaar te rekenen vanaf 24 april 2011."
  },
  {
   "id": "e2",
   "sourceId": "eu-construction-products-regulation-305-2011",
   "sourceSha256": "631c7d034dc9a7a9682d151818f1a502a451dbde5329e8efbc352a71095a1e97",
   "passageId": "p-ee97f79e4b263c5b99bbf8d7",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De bevoegdheidsdelegatie wordt automatisch verlengd met termijnen van dezelfde duur, tenzij het Europees Parlement of de Raad de bevoegdheid intrekt overeenkomstig artikel 62."
  }
 ],
 "actor": {
  "text": "European Commission, Parliament and Council",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Article 60 delegation was granted for five years from 24 April 2011 and automatically renews for equal periods unless Parliament or Council revokes under Article 62.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [
  {
   "text": "Historical delegation provision; check repeal and transitional status.",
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
  "Verify transition to Regulation 2024/3110 and actual delegated acts.",
  "Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."
 ]
}
```

### eu-construction-products-regulation-305-2011 p-2f6e876cd30e6c1703a4a190 (context)

```text
het belang van het product of die essentiële kenmerken ten opzichte van de fundamentele eisen voor bouwwerken;
ii)
de aard van het product;
iii)
het effect van de veranderlijkheid van de essentiële kenmerken van het bouwproduct tijdens zijn verwachte levensduur; en
iv)
de mate waarin bij de fabricage van het product gebreken kunnen optreden.
```

### eu-construction-products-regulation-305-2011 p-ee97f79e4b263c5b99bbf8d7 (cited)

```text
Artikel 61
Uitoefening van de bevoegdheidsdelegatie
1.
De bevoegdheid tot vaststelling van de in artikel 60 bedoelde gedelegeerde handelingen, wordt aan de Commissie verleend voor een termijn van vijf jaar te rekenen vanaf 24 april 2011. De Commissie stelt uiterlijk zes maanden voor het einde van de termijn van vijf jaar een verslag over de gedelegeerde bevoegdheid op. De bevoegdheidsdelegatie wordt automatisch verlengd met termijnen van dezelfde duur, tenzij het Europees Parlement of de Raad de bevoegdheid intrekt overeenkomstig artikel 62.
2.
Zodra de Commissie een gedelegeerde handeling heeft vastgesteld, stelt zij het Europees Parlement en de Raad daarvan gelijktijdig in kennis.
3.
De bevoegdheid tot vaststelling van gedelegeerde handelingen wordt de Commissie verleend onder de in de artikelen 62 en 63 gestelde voorwaarden.
```

### eu-construction-products-regulation-305-2011 p-e0e1b5e02ad5e191250e19cb (context)

```text
Artikel 62
Intrekking van de bevoegdheidsdelegatie
1.
De bij artikel 60 verleende bevoegdheidsdelegatie kan te allen tijde door het Europees Parlement of de Raad worden ingetrokken.
2.
De instelling die een interne procedure is begonnen om te besluiten of zij de bevoegdheidsdelegatie wenst in te trekken, streeft ernaar de andere instelling en de Commissie hiervan op de hoogte te brengen binnen een redelijke termijn voordat een definitief besluit wordt genomen, en geeft daarbij aan welke gedelegeerde bevoegdheid mogelijk wordt ingetrokken en waarom.
3.
Het besluit tot intrekking maakt een einde aan de delegatie van de bevoegdheid die in het besluit wordt vermeld. Het besluit treedt onmiddellijk in werking of op een in dat besluit bepaalde latere datum. Het laat de geldigheid van de reeds van kracht zijnde gedelegeerde handelingen onverlet. Het besluit wordt bekendgemaakt in het Publicatieblad van de Europese Unie.
```

## lk-b39f1a7d-e8d2-4c71-9a3b-f1e7a9c20001

- inputSha256: `ad48b0ca5aa776f14fc75f53f3222c73ffed702e90947e64646217393f49cc78`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-b39f1a7d-e8d2-4c71-9a3b-f1e7a9c20001",
 "kind": "obligation",
 "title": "CRA conformity assessment body liability insurance",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-08eb28ef-900f-4ffa-bde0-51784be06bad"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-cyber-resilience-act-2024-2847",
   "sourceSha256": "03c920d82dad1394b519cf57a01005f70723dd5dca1a936f38dc21bed83e7d51",
   "passageId": "p-f91a95196809d51478706d6b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Conformiteitsbeoordelingsinstanties sluiten een aansprakelijkheidsverzekering af, tenzij de wettelijke aansprakelijkheid op basis van het nationale recht door hun lidstaat wordt gedekt of de lidstaat zelf rechtstreeks verantwoordelijk is voor de conformiteitsbeoordeling."
  }
 ],
 "actor": {
  "text": "Conformity assessment body",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Obtain liability insurance unless legal liability is covered by its Member State under national law or the Member State itself is directly responsible for conformity assessment.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Verify product scope, operator role, Article 71 application dates, applicable conformity assessment module and implementing acts.",
  "Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."
 ]
}
```

### eu-cyber-resilience-act-2024-2847 p-dbd6799109ecadcf5c259c64 (context)

```text
Artikel 39
Vereisten met betrekking tot aangemelde instanties
1.
Om te kunnen worden aangemeld, voldoen conformiteitsbeoordelingsinstanties aan de vereisten van de leden 2 tot en met 12.
2.
Een conformiteitsbeoordelingsinstantie is naar nationaal recht opgericht en heeft rechtspersoonlijkheid.
3.
Een conformiteitsbeoordelingsinstantie is een derde partij die onafhankelijk is van de door haar beoordeelde organisaties of producten met digitale elementen.
Een instantie die lid is van een ondernemersorganisatie of van een beroepsvereniging die ondernemingen vertegenwoordigt die betrokken zijn bij het ontwerp, de ontwikkeling, de productie, de levering, de assemblage, het gebruik of het onderhoud van producten met digitale elementen die zij beoordeelt, kan als een dergelijke derde partij worden beschouwd, op voorwaarde dat haar onafhankelijkheid en de afwezigheid van belangenconflicten worden aangetoond.
4.
Een conformiteitsbeoordelingsinstantie, haar hoogste leidinggevenden en het personeel dat de conformiteitsbeoordelingstaken verricht, zijn niet de ontwerper, ontwikkelaar, fabrikant, leverancier, importeur, distributeur, installateur, koper, eigenaar, gebruiker of onderhouder van de door hen beoordeelde producten met digitale elementen, noch de gemachtigde vertegenwoordiger van één van die partijen. Dat vormt echter geen beletsel voor het gebruik van beoordeelde producten die nodig zijn voor de activiteiten van de conformiteitsbeoordelingsinstantie of voor het gebruik van dergelijke producten voor persoonlijke doeleinden.
Een conformiteitsbeoordelingsinstantie, haar hoogste leidinggevenden en het personeel dat de conformiteitsbeoordelingstaken verricht, zijn niet rechtstreeks of als vertegenwoordiger van de betrokken partijen betrokken bij het ontwerpen, ontwikkelen, vervaardigen, importeren, distribueren, verhandelen, installeren, gebruiken of onderhouden van de door hen beoordeelde producten met digitale elementen. Zij voeren geen activiteiten uit die hun onafhankelijk oordeel of hun integriteit met betrekking tot de conformiteitsbeoordelingsactiviteiten waarvoor zij zijn aangemeld, in het gedrang kunnen brengen. Dat geldt met name voor adviesdiensten.
Conformiteitsbeoordelingsinstanties zorgen ervoor dat de activiteiten van hun dochterondernemingen of onderaannemers geen afbreuk doen aan de vertrouwelijkheid, objectiviteit of onpartijdigheid van hun conformiteitsbeoordelingsactiviteiten.
5.
Conformiteitsbeoordelingsinstanties en hun personeel voeren de conformiteitsbeoordelingsactiviteiten uit met de hoogste mate van professionele integriteit en met de vereiste technische bekwaamheid op het specifieke gebied, zonder druk of aansporing, met name van financiële aard, die hun oordeel of de resultaten van hun conformiteitsbeoordelingsactiviteiten kunnen beïnvloeden, met name van personen of groepen van personen die belang hebben bij de resultaten van die activiteiten.
6.
Een conformiteitsbeoordelingsinstantie is in staat alle in bijlage VIII bedoelde conformiteitsbeoordelingstaken te verrichten waarvoor zij is aangemeld, ongeacht of die taken door de conformiteitsbeoordelingsinstantie zelf dan wel namens haar en onder haar verantwoordelijkheid worden verricht.
Een conformiteitsbeoordelingsinstantie beschikt te allen tijde, voor elke conformiteitsbeoordelingsprocedure en voor elke soort of elke categorie producten met digitale elementen waarvoor zij is aangemeld, over:
a)
het nodige personeel met technische kennis en voldoende passende ervaring om de conformiteitsbeoordelingstaken te verrichten;
```

### eu-cyber-resilience-act-2024-2847 p-f91a95196809d51478706d6b (cited)

```text
b)
de nodige beschrijvingen van de procedures voor de uitvoering van de conformiteitsbeoordeling, waarbij de transparantie en de mogelijkheid tot reproductie van die procedures worden gewaarborgd. Zij beschikt over een gepast beleid en geschikte procedures om een onderscheid te maken tussen taken die zij als aangemelde instantie verricht en andere activiteiten;
c)
de nodige procedures voor de uitoefening van haar activiteiten die naar behoren rekening houden met de omvang van een onderneming, de sector waarin die actief is, haar structuur, de mate van complexiteit van de producttechnologie in kwestie en het massa- of seriële karakter van het productieproces.
Een conformiteitsbeoordelingsinstantie beschikt over de middelen die nodig zijn om de technische en administratieve taken in verband met de conformiteitsbeoordelingsactiviteiten op passende wijze uit te voeren en heeft toegang tot alle vereiste apparatuur en faciliteiten.
7.
Het voor de uitvoering van de conformiteitsbeoordelingsactiviteiten verantwoordelijke personeel beschikt over:
a)
een gedegen technische en beroepsopleiding die alle conformiteitsbeoordelingsactiviteiten omvat waarvoor de conformiteitsbeoordelingsinstantie is aangemeld;
b)
toereikende kennis van de vereisten inzake de beoordelingen die het verricht en voldoende bevoegdheden om die beoordelingen uit te voeren;
c)
voldoende kennis van en inzicht in de essentiële cyberbeveiligingsvereisten van bijlage I, de toepasselijke geharmoniseerde normen en gemeenschappelijke specificaties, en de relevante bepalingen van harmonisatiewetgeving van de Unie en uitvoeringshandelingen;
d)
de bekwaamheid om certificaten, dossiers en rapporten op te stellen die aantonen dat de beoordelingen zijn verricht.
8.
De onpartijdigheid van de conformiteitsbeoordelingsinstanties, hun hoogste leidinggevenden en het beoordelingspersoneel wordt gewaarborgd.
De beloning van de hoogste leidinggevenden en het beoordelingspersoneel van een conformiteitsbeoordelingsinstantie hangt niet af van het aantal uitgevoerde beoordelingen of van de resultaten daarvan.
9.
Conformiteitsbeoordelingsinstanties sluiten een aansprakelijkheidsverzekering af, tenzij de wettelijke aansprakelijkheid op basis van het nationale recht door hun lidstaat wordt gedekt of de lidstaat zelf rechtstreeks verantwoordelijk is voor de conformiteitsbeoordeling.
```

### eu-cyber-resilience-act-2024-2847 p-12d3fe6a46ba66ba8254a970 (context)

```text
10.
Het personeel van een conformiteitsbeoordelingsinstantie is gebonden aan het beroepsgeheim ten aanzien van alle informatie waarvan het kennisneemt bij de uitoefening van haar taken uit hoofde van bijlage VIII of van een bepaling van nationaal recht die daaraan uitvoering geven, behalve ten opzichte van de markttoezichtautoriteiten van de lidstaat waar de activiteiten plaatsvinden. De eigendomsrechten worden beschermd. De conformiteitsbeoordelingsinstantie beschikt over gedocumenteerde procedures om de naleving van dit lid te waarborgen.
11.
Conformiteitsbeoordelingsinstanties nemen deel aan, of zorgen ervoor dat hun beoordelingspersoneel op de hoogte is van, de desbetreffende normalisatieactiviteiten en de activiteiten van de coördinatiegroep van aangemelde instanties die is opgericht uit hoofde van artikel 51, en hanteren de door die groep genomen administratieve beslissingen en geproduceerde documenten als algemene richtsnoeren.
12.
Conformiteitsbeoordelingsinstanties handelen overeenkomstig een reeks consistente, billijke, evenredige en redelijke voorwaarden, waarbij voorkomen wordt de marktdeelnemers onnodig te belasten, en met name rekening wordt gehouden met de belangen van micro-ondernemingen en kleine en middelgrote ondernemingen met betrekking tot vergoedingen.
```

## lk-b9d1f6c3-e4b7-4a2d-9f31-c1b8d7a20004

- inputSha256: `8c02943875332d27766df5a0eea365d63bc981b032c2d9d5ebf44d3832bb0156`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-b9d1f6c3-e4b7-4a2d-9f31-c1b8d7a20004",
 "kind": "obligation",
 "title": "Construction product notification application without accreditation certificate",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-construction-products-regulation-305-2011",
   "sourceSha256": "631c7d034dc9a7a9682d151818f1a502a451dbde5329e8efbc352a71095a1e97",
   "passageId": "p-53665f8ff0351c7bd7ddd748",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Indien de betrokken instantie geen accreditatiecertificaat kan overleggen, verstrekt zij de aanmeldende autoriteit alle bewijsstukken die nodig zijn om haar conformiteit met de eisen van artikel 43 te verifiëren, te erkennen en daar regelmatig toezicht op te houden."
  }
 ],
 "actor": {
  "text": "Body seeking notification",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "If unable to provide an accreditation certificate, submit all documentary evidence needed by notifying authority to verify, recognise and regularly monitor compliance with Article 43.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Verify product-specific transition under Regulation 2024/3110, current harmonised technical specifications and relevant national requirements.",
  "Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."
 ]
}
```

### eu-construction-products-regulation-305-2011 p-d6779462b0102003a88c3b45 (context)

```text
Artikel 40
Aanmeldende autoriteiten
1.
De lidstaten wijzen een aanmeldende autoriteit aan die verantwoordelijk is voor de instelling en uitvoering van de nodige procedures voor de beoordeling en aanmelding van de instanties die zullen worden gemachtigd om taken van derden uit te voeren bij de beoordeling en verificatie van de bestendigheid van de prestaties voor de toepassing van deze verordening, en voor het toezicht op de aangemelde instanties, met inbegrip van het toezicht op de naleving van artikel 43.
2.
De lidstaten kunnen besluiten de beoordeling en het toezicht bedoeld in lid 1 te laten uitvoeren door hun nationale accreditatie-instantie, in de zin van en overeenkomstig Verordening (EG) nr. 765/2008.
3.
Indien de aanmeldende autoriteit de beoordeling, de aanmelding of het toezicht als bedoeld in lid 1 delegeert of op andere wijze toevertrouwt aan een instantie die geen overheidsinstantie is, is deze instantie een rechtspersoon en voldoet zij mutatis mutandis aan de eisen die zijn vastgesteld in artikel 41. Bovendien moet deze instantie maatregelen treffen om de aansprakelijkheid voor haar activiteiten te dekken.
4.
De aanmeldende autoriteit is volledig aansprakelijk voor de taken die de in lid 3 bedoelde instantie verricht.
▼M6 —————
▼B
```

### eu-construction-products-regulation-305-2011 p-53665f8ff0351c7bd7ddd748 (cited)

```text
Artikel 47
Aanvraag tot aanmelding
1.
Om te worden gemachtigd voor het uitvoeren van taken van derden bij de beoordeling en verificatie van de prestatiebestendigheid, dient een instantie een verzoek om aanmelding in bij de aanmeldende autoriteit van de lidstaat waar zij is gevestigd.
2.
Het verzoek gaat vergezeld van een beschrijving van de te verrichten activiteiten, van de beoordelings- en/of verificatieprocedures waarvoor de instantie verklaart bekwaam te zijn en, in voorkomend geval, van een accreditatiecertificaat dat is afgegeven door een nationale accreditatie-instantie in de zin van Verordening (EG) nr. 765/2008, waarin wordt verklaard dat de instantie voldoet aan de eisen van artikel 43.
3.
Indien de betrokken instantie geen accreditatiecertificaat kan overleggen, verstrekt zij de aanmeldende autoriteit alle bewijsstukken die nodig zijn om haar conformiteit met de eisen van artikel 43 te verifiëren, te erkennen en daar regelmatig toezicht op te houden.
```

### eu-construction-products-regulation-305-2011 p-06bbd710af201aa2c94788f5 (context)

```text
Artikel 48
Aanmeldingsprocedure
1.
Aanmeldende autoriteiten mogen uitsluitend instanties aanmelden die voldoen aan de eisen van artikel 43.
2.
Zij verrichten de aanmelding bij de Commissie en de andere lidstaten met name door middel van het door de Commissie ontwikkelde en beheerde elektronische aanmeldingssysteem.
Voor de in punt 3 van bijlage V genoemde gevallen waarvoor het passende elektronische instrument niet beschikbaar is, wordt bij wijze van uitzondering een papieren versie van de aanmelding aanvaard.
3.
De aanmelding bevat de volledige gegevens over de uit te voeren functies, de verwijzing naar de relevante geharmoniseerde technische specificatie en, voor de toepassing van het in bijlage V beschreven systeem, de essentiële kenmerken waarvoor de instantie bekwaam is.
Verwijzing naar de relevante geharmoniseerde technische specificatie is echter niet vereist in de in bijlage V, punt 3, beschreven gevallen.
4.
Indien een aanmelding niet gebaseerd is op een accreditatiecertificaat als bedoeld in artikel 47, lid 2, verschaft de aanmeldende autoriteit de Commissie en de andere lidstaten alle bewijsstukken waaruit de bekwaamheid van de aangemelde instantie blijkt, evenals de regeling die waarborgt dat deze instantie regelmatig wordt gecontroleerd en zal blijven voldoen aan de eisen van artikel 43.
5.
De betrokken instantie mag de activiteiten van een aangemelde instantie alleen verrichten als de Commissie of de andere lidstaten geen bezwaren hebben ingediend, binnen twee weken na een aanmelding indien een accreditatiecertificaat wordt gebruikt, of binnen twee maanden na een aanmelding zonder accreditatiecertificaat.
Alleen een dergelijke instantie wordt voor de toepassing van deze verordening als aangemelde instantie beschouwd.
6.
De Commissie en de andere lidstaten worden in kennis gesteld van alle ter zake dienende latere wijzigingen in de aanmelding.
```

## lk-bc71f0a2-a37b-4ce2-9d81-b6c21f3a0001

- inputSha256: `5262a5ffd4edd9701a264cb458a51ef4ece73c52e27beae5a41d063de1a62ade`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-bc71f0a2-a37b-4ce2-9d81-b6c21f3a0001",
 "kind": "obligation",
 "title": "CRA module H planned quality system changes",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-08eb28ef-900f-4ffa-bde0-51784be06bad"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-cyber-resilience-act-2024-2847",
   "sourceSha256": "03c920d82dad1394b519cf57a01005f70723dd5dca1a936f38dc21bed83e7d51",
   "passageId": "p-1f46e27a2726ec6eec3d56d5",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De fabrikant brengt de aangemelde instantie die het kwaliteitssysteem heeft goedgekeurd op de hoogte van elke voorgenomen wijziging van het kwaliteitssysteem."
  }
 ],
 "actor": {
  "text": "Manufacturer using full quality assurance",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Notify notified body that approved quality system of each planned modification.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Verify product scope, operator role, Article 71 application dates and applicability of Annex VIII module H.",
  "Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."
 ]
}
```

### eu-cyber-resilience-act-2024-2847 p-9b6c83734bdd3f5fbca982dd (context)

```text
de procedurele specificaties, met inbegrip van normen, die zullen worden toegepast en, indien de relevante geharmoniseerde normen of technische specificaties niet volledig zullen worden toegepast, de middelen die zullen worden gebruikt om ervoor te zorgen dat aan de essentiële cyberbeveiligingsvereisten van deel II van bijlage I die op de fabrikant van toepassing zijn, wordt voldaan;
d)
de controle op het ontwerp en de ontwikkeling, alsook verificatietechnieken, processen en systematische maatregelen voor ontwerp en ontwikkeling die zullen worden gebruikt bij het ontwerpen en ontwikkelen van de producten met digitale elementen in de betrokken productcategorie;
e)
de bijbehorende productie-, kwaliteitscontrole- en kwaliteitsborgingstechnieken, -processen en systematische maatregelen die zullen worden gebruikt;
f)
de onderzoeken en tests die voor, tijdens en na de productie zullen worden verricht, en de frequentie daarvan;
g)
de kwaliteitsdossiers, zoals inspectieverslagen, test- en kalibratiegegevens en rapporten betreffende de kwalificaties van het betrokken personeel;
h)
de middelen om het bereiken van de vereiste ontwerp- en productkwaliteit en de doeltreffende werking van het kwaliteitssysteem te monitoren.
3.3.
De aangemelde instantie beoordeelt het kwaliteitssysteem om te controleren of het aan de in punt 3.2 bedoelde vereisten voldoet.
Zij veronderstelt dat aan die vereisten wordt voldaan voor elementen van het kwaliteitssysteem die voldoen aan de desbetreffende specificaties van de nationale norm ter uitvoering van de desbetreffende geharmoniseerde norm of technische specificatie.
Het auditteam heeft ervaring met kwaliteitsmanagementsystemen. Bovendien heeft ten minste één lid van het team ervaring met beoordelingen in het betrokken productgebied en de betrokken producttechnologie en is op de hoogte van de toepasselijke vereisten van deze verordening. De audit omvat een beoordelingsbezoek aan de bedrijfsruimten van de fabrikant, indien dergelijke bedrijfsruimten bestaan. Het auditteam evalueert de in punt 3.1, b), bedoelde technische documentatie om te controleren of de fabrikant zich bewust is van de toepasselijke vereisten van deze verordening en in staat is het vereiste onderzoek te verrichten om te waarborgen dat het product met digitale elementen aan die vereisten voldoet.
De fabrikant of de gemachtigde vertegenwoordiger van de fabrikant wordt van de beslissing in kennis gesteld.
In die kennisgeving moeten de conclusies van de audit worden opgenomen, evenals de met redenen omklede beoordelingsbeslissing.
3.4.
De fabrikant verbindt zich ertoe de verplichtingen die voortvloeien uit het goedgekeurde kwaliteitssysteem na te komen en ervoor te zorgen dat het systeem passend en doeltreffend blijft.
3.5.
```

### eu-cyber-resilience-act-2024-2847 p-1f46e27a2726ec6eec3d56d5 (cited)

```text
De fabrikant brengt de aangemelde instantie die het kwaliteitssysteem heeft goedgekeurd op de hoogte van elke voorgenomen wijziging van het kwaliteitssysteem.
De aangemelde instantie evalueert de voorgestelde wijzigingen en beslist of het gewijzigde kwaliteitssysteem blijft voldoen aan de in punt 3.2 bedoelde vereisten dan wel of een nieuwe beoordeling noodzakelijk is.
Zij stelt de fabrikant van haar besluit in kennis. In die kennisgeving moeten de conclusies van het onderzoek worden opgenomen, evenals de met redenen omklede beoordelingsbeslissing.
4. Toezicht onder de verantwoordelijkheid van de aangemelde instantie
4.1.
Het toezicht heeft tot doel te controleren of de fabrikant naar behoren voldoet aan de verplichtingen die voortvloeien uit het goedgekeurde kwaliteitssysteem.
4.2.
De fabrikant verleent de aangemelde instantie voor beoordelingsdoeleinden toegang tot de ontwerp-, ontwikkelings-, productie-, inspectie-, test- en opslaglocaties en verstrekt haar alle nodige informatie, met name:
a)
de documentatie over het kwaliteitssysteem;
b)
de kwaliteitsdossiers als bedoeld in het deel van het kwaliteitssysteem dat betrekking heeft op het ontwerp, zoals resultaten van analyses, berekeningen en tests;
c)
de kwaliteitsdossiers als bedoeld in het deel van het kwaliteitssysteem dat betrekking heeft op de vervaardiging, zoals inspectieverslagen, test- en kalibratiegegevens en rapporten betreffende de kwalificaties van het betrokken personeel.
4.3.
De aangemelde instantie verricht periodieke audits om te controleren of de fabrikant het kwaliteitssysteem onderhoudt en toepast en verstrekt de fabrikant een auditverslag.
5. Conformiteitsmarkering en conformiteitsverklaring
5.1.
De fabrikant brengt de CE-markering en, onder de verantwoordelijkheid van de in punt 3.1 bedoelde aangemelde instantie, het identificatienummer van die instantie aan op elk afzonderlijk product met digitale elementen dat aan de vereisten van deel I van bijlage I voldoet.
5.2.
```

### eu-cyber-resilience-act-2024-2847 p-7fceb1a0740aa96791f9d741 (context)

```text
De fabrikant stelt voor elk productmodel een schriftelijke conformiteitsverklaring op en houdt die verklaring tot tien jaar na het in de handel brengen van het product met digitale elementen of gedurende de ondersteuningsperiode, indien die langer is, ter beschikking van de nationale autoriteiten. In de conformiteitsverklaring wordt het productmodel geïdentificeerd waarvoor de verklaring is opgesteld.
Een kopie van de conformiteitsverklaring wordt op verzoek aan de relevante autoriteiten verstrekt.
6. De fabrikant houdt gedurende een periode van ten minste tien jaar nadat het product met digitale elementen in de handel is gebracht of gedurende de ondersteuningsperiode, indien die langer is, het volgende ter beschikking van de nationale autoriteiten:
a)
de in punt 3.1 bedoelde technische documentatie;
b)
de in punt 3.1 bedoelde documentatie over het kwaliteitssysteem;
c)
de in punt 3.5 bedoelde wijzigingen zoals die zijn goedgekeurd;
d)
de in de punten 3.5 en 4.3 bedoelde beslissingen en verslagen van de aangemelde instantie.
7. Elke aangemelde instantie brengt haar aanmeldende autoriteiten op de hoogte van de door haar verstrekte of ingetrokken goedkeuringen van kwaliteitssystemen en verstrekt haar aanmeldende autoriteiten op gezette tijden of op verzoek een lijst van geweigerde, geschorste of anderszins beperkte goedkeuringen voor kwaliteitssystemen.
Elke aangemelde instantie brengt de andere aangemelde instanties op de hoogte van de door haar geweigerde, geschorste of ingetrokken goedkeuringen voor kwaliteitssystemen alsook, op verzoek, van de door haar verleende goedkeuringen voor kwaliteitssystemen.
8. Gemachtigde vertegenwoordiger
De in de punten 3.1, 3.5, 5 en 6 vervatte verplichtingen van de fabrikant kunnen namens en onder de verantwoordelijkheid van de fabrikant worden vervuld door de gemachtigde vertegenwoordiger van de fabrikant, op voorwaarde dat de relevante verplichtingen in het mandaat gespecificeerd zijn.
Met betrekking tot deze verordening werd een verklaring afgelegd; die verklaring kan geraadpleegd worden in PB C, 2024/6786, 20.11.2024 en via de volgende link: ELI: http://data.europa.eu/eli/C/2024/6786/oj.
( ) Richtlijn 2014/90/EU van het Europees Parlement en de Raad van 23 juli 2014 inzake uitrusting van zeeschepen en tot intrekking van Richtlijn 96/98/EG van de Raad (PB L 257 van 28.8.2014, blz. 146).
( ) Richtlijn (EU) 2016/943 van het Europees Parlement en de Raad van 8 juni 2016 betreffende de bescherming van niet-openbaar gemaakte knowhow en bedrijfsinformatie (bedrijfsgeheimen) tegen het onrechtmatig verkrijgen, gebruiken en openbaar maken daarvan (PB L 157 van 15.6.2016, blz. 1).
( *1 ) Verordening (EU) 2024/2847 van het Europees Parlement en de Raad van 23 oktober 2024 betreffende horizontale cyberbeveiligingsvereisten voor producten met digitale elementen en tot wijziging van Verordeningen (EU) nr. 168/2013 en (EU) 2019/1020 en Richtlijn (EU) 2020/1828 (Verordening cyberweerbaarheid) (PB L, 2024/2847, 20.11.2024, ELI: http://data.europa.eu/eli/reg/2024/2847/oj)”.
( *2 ) Verordening (EU) 2024/2847 van het Europees Parlement en de Raad van 23 oktober 2024 betreffende horizontale cyberbeveiligingsvereisten voor producten met digitale elementen en tot wijziging van Verordeningen (EU) nr. 168/2013 en (EU) 2019/1020 en Richtlijn (EU) 2020/1828 (Verordening cyberweerbaarheid) (PB L, 2024/2847, 20.11.2024, ELI: http://data.europa.eu/eli/reg/2024/2847/oj).”
```

## lk-be7a1d23-a71c-4bd3-9e82-c8d2a7f10000

- inputSha256: `703325ba6b99c37f7935bce9d37a8ba035d463c8b73160fe4a7ff5ee435cd057`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-be7a1d23-a71c-4bd3-9e82-c8d2a7f10000",
 "kind": "obligation",
 "title": "Occasional passenger transport derogation trip documentation",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-driving-times-regulation-561-2006",
   "sourceSha256": "fbbee85dffc1dea6aa651b3fb0e16d706f5d8da7b4cb6bd2c96d657ec0e3deeb",
   "passageId": "p-b222749add35cc6ae70cc729",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Voor controles langs de weg moet de bestuurder, totdat een digitaal reisblad beschikbaar is, het gebruik van de afwijkingen uit hoofde van artikel 7, derde alinea, en artikel 8, leden 2 bis en 6 bis, kunnen rechtvaardigen door:"
  },
  {
   "id": "e2",
   "sourceId": "eu-driving-times-regulation-561-2006",
   "sourceSha256": "fbbee85dffc1dea6aa651b3fb0e16d706f5d8da7b4cb6bd2c96d657ec0e3deeb",
   "passageId": "p-b222749add35cc6ae70cc729",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "aan boord een ingevuld reisblad te hebben met de informatie die vereist is overeenkomstig Verordening (EG) nr. 1073/2009; het is de verantwoordelijkheid van de vervoersonderneming om de bestuurder voorafgaand aan elke reis uit te rusten met ingevulde reisbladen, en"
  },
  {
   "id": "e3",
   "sourceId": "eu-driving-times-regulation-561-2006",
   "sourceSha256": "fbbee85dffc1dea6aa651b3fb0e16d706f5d8da7b4cb6bd2c96d657ec0e3deeb",
   "passageId": "p-b222749add35cc6ae70cc729",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "aan boord papieren of elektronische kopieën te hebben van dergelijke reisbladen die informatie bevatten over de voorafgaande 28 dagen en, vanaf 31 december 2024, de voorafgaande 56 dagen."
  }
 ],
 "actor": {
  "text": "Driver and transport undertaking",
  "evidenceIds": [
   "e1",
   "e2",
   "e3"
  ]
 },
 "action": {
  "text": "Until a digital journey form is available, driver relying on the specified derogations must carry completed journey form and preceding 56 days of paper or electronic forms from 31 December 2024; undertaking supplies completed forms before each journey.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3"
  ]
 },
 "conditions": [
  {
   "text": "Check cessation of copy obligation when the vehicle uses a tachograph able to record the relevant passenger-service type.",
   "evidenceIds": [
    "e1",
    "e2",
    "e3"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Check operation scope, current implementing acts and subsequent amendments; passenger-service derogations are not general construction transport exemptions.",
  "Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."
 ]
}
```

### eu-driving-times-regulation-561-2006 p-6e49e9dbf11c0907d1d2c350 (context)

```text
Artikel 16
1.
Indien er in het voertuig geen controleapparaat is geïnstalleerd overeenkomstig Verordening (EEG) nr. 3821/85, zijn de bepalingen in de leden 2 en 3 van dit artikel van toepassing op:
a)
geregelde diensten van nationaal personenvervoer; en
b)
geregelde diensten van internationaal personenvervoer, indien het begin‐ en het eindpunt van de lijn zich bevinden binnen een afstand van 50 km hemelsbreed van een grens tussen twee lidstaten, en indien het traject niet langer is dan 100 km.
2.
De vervoersonderneming stelt een dienstregeling en een dienstrooster op, die voor iedere bestuurder de naam, de standplaats alsmede het vooraf vastgestelde rooster moeten bevatten van de verschillende rijperioden, de andere werkzaamheden, de onderbrekingen en de beschikbaarheid.
Iedere bestuurder die een in lid 1 bedoelde dienst onderhoudt, moet een uittreksel uit het dienstrooster en een afschrift van de dienstregeling bij zich hebben.
3.
Het dienstrooster moet:
▼M3
a)
alle in lid 2 genoemde gegevens bevatten voor een periode die minimaal de dag van controle en de voorgaande 56 dagen beslaat; die gegevens moeten met regelmatige tussenpozen, die niet langer mogen zijn dan één maand, worden bijgewerkt;
▼B
b)
worden ondertekend door het hoofd van de vervoersonderneming of diens gevolmachtigde; en
c)
na afloop van de betrokken periode gedurende één jaar worden bewaard door de vervoersonderneming. De vervoersonderneming verstrekt de betrokken bestuurders op verzoek een uittreksel uit het rooster; en
```

### eu-driving-times-regulation-561-2006 p-b222749add35cc6ae70cc729 (cited)

```text
d)
op verzoek van een met controle belaste ambtenaar worden getoond en overhandigd.
▼M4
4.
Voor controles langs de weg moet de bestuurder, totdat een digitaal reisblad beschikbaar is, het gebruik van de afwijkingen uit hoofde van artikel 7, derde alinea, en artikel 8, leden 2 bis en 6 bis, kunnen rechtvaardigen door:
a)
aan boord een ingevuld reisblad te hebben met de informatie die vereist is overeenkomstig Verordening (EG) nr. 1073/2009; het is de verantwoordelijkheid van de vervoersonderneming om de bestuurder voorafgaand aan elke reis uit te rusten met ingevulde reisbladen, en
b)
aan boord papieren of elektronische kopieën te hebben van dergelijke reisbladen die informatie bevatten over de voorafgaande 28 dagen en, vanaf 31 december 2024, de voorafgaande 56 dagen.
De verplichting in punt b) van de eerste alinea vervalt ten laatste wanneer het voertuig gebruikmaakt van een tachograaf waarmee het in lid 5 bedoelde type personenvervoer kan worden geregistreerd.
Voor binnenlands personenvervoer kan gebruik worden gemaakt van het reisblad voor internationaal personenvervoer, waarbij wordt aangegeven dat het voor binnenlands personenvervoer wordt gebruikt. De Commissie kan een uitvoeringshandeling vaststellen waarbij het model van het reisblad voor binnenlands personenvervoer wordt vastgesteld om de controles op de naleving indien passend te vereenvoudigen. Die uitvoeringshandeling wordt volgens de in artikel 24, lid 2 bis, bedoelde onderzoeksprocedure vastgesteld.
Uiterlijk op 31 december 2026 beoordeelt de Commissie de opties voor digitalisering van het reisblad voor bestuurders die ongeregeld personenvervoer verrichten in termen van haalbaarheid, kosteneffectiviteit en het effect ervan op de afdwingbaarheid en de arbeidsomstandigheden van de bestuurders, en dient zij indien passend bij het Europees Parlement en de Raad een wetgevingsvoorstel in met betrekking tot die digitalisering.
Die beoordeling omvat de ontwikkeling van een digitaal reisblad met de vereiste informatie overeenkomstig Verordening (EG) nr. 1073/2009, zodat die informatie vóór het begin van de reis elektronisch kan worden geregistreerd in een meertalige interface waartoe de ondernemers toegang hebben. Daartoe kan de Commissie ook de mogelijkheid onderzoeken om een of meer nieuwe modules te ontwikkelen voor het Informatiesysteem interne markt, dat werd ingesteld bij Verordening (EU) nr. 1024/2012 van het Europees Parlement en de Raad ( 5 ).
5.
Om een uniforme toepassing en handhaving van artikel 7, derde alinea, en artikel 8, leden 2 bis en 6 bis, te waarborgen, stelt de Commissie bij de eerstvolgende herziening van Uitvoeringsverordening (EU) 2016/799 van de Commissie ( 6 ), of bij de vervanging ervan door een andere uitvoeringshandeling, en uiterlijk op 23 november 2025, uitvoeringshandelingen vast waarbij passende technische specificaties worden vastgesteld die de registratie en opslag in de tachograaf van gegevens over het type personenvervoer, namelijk geregeld of ongeregeld personenvervoer, mogelijk maken. De toepassingsdatum van die uitvoeringshandelingen wordt na raadpleging van de betrokken belanghebbenden vastgesteld. Die uitvoeringshandelingen worden volgens de in artikel 24, lid 2 bis, bedoelde onderzoeksprocedure vastgesteld.
▼B
```

### eu-driving-times-regulation-561-2006 p-a763577250b12957738127bf (context)

```text
Artikel 17
1.
Lidstaten moeten aan de hand van het standaardschema zoals beschreven in Beschikking 93/173/EEG ( 7 ) aan de Commissie de nodige inlichtingen verstrekken zodat zij in staat wordt gesteld om de twee jaar een verslag op te stellen over de toepassing van deze verordening en van Verordening (EEG) nr. 3821/85 en over de ontwikkelingen op de betrokken gebieden.
2.
De Commissie moet deze inlichtingen uiterlijk op 30 september van het jaar na afloop van de betrokken tweejarige periode ontvangen.
3.
In dit verslag wordt aangegeven in welke mate van de uitzonderingsbepalingen in artikel 13 gebruik is gemaakt.
4.
De Commissie legt dit verslag binnen dertien maanden na afloop van de betrokken tweejarige periode voor aan het Europees Parlement en de Raad.
▼M4
```

## lk-c2b9e1a7-a71c-4bd3-9e82-c8d2a7f10009

- inputSha256: `f876cc56f44d3dce501857170d256b88cd94e08e7e160ebfc61dd7de676ca65e`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-c2b9e1a7-a71c-4bd3-9e82-c8d2a7f10009",
 "kind": "deadline",
 "title": "CRA Commission evaluation cycle",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-08eb28ef-900f-4ffa-bde0-51784be06bad"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-cyber-resilience-act-2024-2847",
   "sourceSha256": "03c920d82dad1394b519cf57a01005f70723dd5dca1a936f38dc21bed83e7d51",
   "passageId": "p-3b488b4dd223d28584ceeb1e",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Uiterlijk op 11 december 2030 en vervolgens om de vier jaar dient de Commissie bij het Europees Parlement en de Raad een verslag in over de evaluatie en de toetsing van deze verordening."
  },
  {
   "id": "e2",
   "sourceId": "eu-cyber-resilience-act-2024-2847",
   "sourceSha256": "03c920d82dad1394b519cf57a01005f70723dd5dca1a936f38dc21bed83e7d51",
   "passageId": "p-3b488b4dd223d28584ceeb1e",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Die verslagen worden openbaar gemaakt."
  }
 ],
 "actor": {
  "text": "European Commission",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Submit public report evaluating and reviewing CRA to Parliament and Council by 11 December 2030 and every four years thereafter.",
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
  "Verify product scope, application dates and subsequent acts.",
  "Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."
 ]
}
```

### eu-cyber-resilience-act-2024-2847 p-ba1646247e866b97c7381d0d (context)

```text
Artikel 69
Overgangsbepalingen
1.
Certificaten van EU-typeonderzoek en goedkeuringsbesluiten die zijn afgegeven met betrekking tot cyberbeveiligingsvereisten voor onder andere harmonisatiewetgeving van de Unie dan deze verordening vallende producten met digitale elementen, blijven geldig tot en met 11 juni 2028, tenzij zij vóór die datum vervallen, of tenzij anders bepaald in dergelijke andere harmonisatiewetgeving van de Unie, in welk geval zij geldig blijven als bedoeld in die wetgeving.
2.
Voor producten met digitale elementen die vóór 11 december 2027 in de handel zijn gebracht, gelden de vereisten van deze verordening alleen indien die producten vanaf die datum ingrijpend worden gewijzigd.
3.
In afwijking van lid 2 van dit artikel zijn de in artikel 14 vastgestelde verplichtingen van toepassing op alle producten met digitale elementen die binnen het toepassingsgebied van deze verordening vallen en die vóór 11 december 2027 in de handel zijn gebracht.
```

### eu-cyber-resilience-act-2024-2847 p-3b488b4dd223d28584ceeb1e (cited)

```text
Artikel 70
Evaluatie en toetsing
1.
Uiterlijk op 11 december 2030 en vervolgens om de vier jaar dient de Commissie bij het Europees Parlement en de Raad een verslag in over de evaluatie en de toetsing van deze verordening. Die verslagen worden openbaar gemaakt.
2.
Uiterlijk op 11 september 2028 dient de Commissie, na raadpleging van Enisa en het CSIRT-netwerk, bij het Europees Parlement en de Raad een verslag in met een beoordeling van de doeltreffendheid van het in artikel 16 bedoelde centrale meldingsplatform en van het effect van de toepassing van de in artikel 16, lid 2, bedoelde cyberbeveiligingsgerelateerde redenen door de als coördinatoren aangewezen CSIRT’s op de doeltreffendheid van het centrale meldingsplatform wat de tijdige verspreiding van ontvangen meldingen naar andere relevante CSIRT’s betreft.
```

### eu-cyber-resilience-act-2024-2847 p-3ea3848bfd46c583fe14ae28 (context)

```text
Artikel 71
Inwerkingtreding en toepassing
1.
Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie.
2.
Deze verordening is van toepassing met ingang van 11 december 2027.
```

