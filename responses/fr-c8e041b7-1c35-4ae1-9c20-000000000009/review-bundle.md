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
  "detail": "run by the remote factory executor at 8201944c3f02412f482c9042d58f23462b14b42b"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.7,
  "detail": "run by the remote factory executor at 8201944c3f02412f482c9042d58f23462b14b42b"
 }
]
```

## lk-02b5a13e-f524-4f4e-a43a-522b45d09969

- inputSha256: `d3aed9dddb62a671c4a58436436afd9137858c73baf63e35abc3244918f3718e`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-02b5a13e-f524-4f4e-a43a-522b45d09969",
 "kind": "reference",
 "title": "Flemish energy-house loan processing and construction invoice evidence",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4819b631-7f3c-4896-8dbc-69b6f477665c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-63acf5654125526d28906da7",
   "versionId": "1540857",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "§1. In het kader van de uitvoering van hun taak, vermeld in artikel 9.1.1, 1°, van dit decreet, kunnen de energiehuizen de volgende persoonsgegevens of categorieën van persoonsgegevens opvragen en verwerken:"
  },
  {
   "id": "e2",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-63acf5654125526d28906da7",
   "versionId": "1540857",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "3° de zakelijke rechten waarvan de kredietnemer houder is;"
  },
  {
   "id": "e3",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-63acf5654125526d28906da7",
   "versionId": "1540857",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "4° de volgende gegevens over het gebouw waarvoor de kredietnemer een lening aanvraagt:"
  },
  {
   "id": "e4",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-63acf5654125526d28906da7",
   "versionId": "1540857",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "a) de aard;"
  },
  {
   "id": "e5",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-63acf5654125526d28906da7",
   "versionId": "1540857",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "b) de ligging;"
  },
  {
   "id": "e6",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-63acf5654125526d28906da7",
   "versionId": "1540857",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "c) de ouderdom;"
  },
  {
   "id": "e7",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-63acf5654125526d28906da7",
   "versionId": "1540857",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "d) de eigendom of zakelijke rechten die erop zijn gevestigd;"
  },
  {
   "id": "e8",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-63acf5654125526d28906da7",
   "versionId": "1540857",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "5° de gegevens over de uitgevoerde werken waarvoor de kredietnemer een lening aanvraagt, met inbegrip van de facturen;"
  },
  {
   "id": "e9",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-63acf5654125526d28906da7",
   "versionId": "1540857",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "6° de gegevens over de toekenning van een rentesubsidie, vermeld in artikel 8.2.3, §1, van dit decreet;"
  }
 ],
 "actor": {
  "text": "Energy houses performing the statutory task under article 9.1.1(1).",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Article 9.1.4(1) enumerates personal-data categories that energy houses may request and process for their loan task, including building characteristics, property rights and records of completed works including invoices.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4",
   "e5",
   "e6",
   "e7",
   "e8",
   "e9"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "P1-011 package rq-f2ece3b5471b70290ab4e27ed2907510; archived Codex versions beginning 21 March 2026. Verify authentic current version and date conditions.",
  "Only an energy-house statutory permission; it does not authorise Flie or a contractor to collect sensitive household information. The assigned fragment ends before further purpose, loan-type, lawful basis, minimisation and retention qualifications; read the complete version and implementing conditions.",
  "Independent review required. No executable rule; empty collections do not imply absence."
 ]
}
```

### flemish-energy-decree-2009 p-c07c8ffbde4168f0df8f04c7 (context)

```text
Een overheidsinstantie die een verwarmd of gekoeld gebouw of gebouweenheid gebruikt waarvan het zelf geen volle eigenaar is of waarvoor het niet over een erfpacht of opstalrecht beschikt, treedt in onderhandeling over het sluiten van een overeenkomst met respectievelijk de volle eigenaar, erfpachtgever of opstalgever van het gebouw of de gebouweenheid in kwestie met het oog op de renovatie van het gebouw of de gebouweenheid tot de minimale energieprestatieniveaus, vermeld in artikel 7.8.2, §1.
De onderhandeling, vermeld in het eerste lid, vindt minstens plaats in de volgende gevallen:
1° het gebruiksrecht van de overheidsinstantie op het gebouw wordt verlengd; 2° aan het gebouw worden stedenbouwkundige handelingen uitgevoerd als ver-
meld in artikel 4.2.1, 1°, 6° en 7°, van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009;
3° er worden meldingsplichtige handelingen uitgevoerd als vermeld in artikel 2, 3, 4 en 5/1 van het besluit van de Vlaamse Regering van 16 juli 2010 betreffende de meldingsplichtige handelingen ter uitvoering van de Vlaamse Codex Ruimtelijke Ordening.
Als de partijen niet tot een minnelijke overeenkomst komen, wordt het geschil voorgelegd aan de vrederechter.
```

### flemish-energy-decree-2009 p-63acf5654125526d28906da7 (cited)

```text
§1. In het kader van de uitvoering van hun taak, vermeld in artikel 9.1.1, 1°, van dit decreet, kunnen de energiehuizen de volgende persoonsgegevens of categorieën van persoonsgegevens opvragen en verwerken:
1° de volgende gegevens over de kredietnemer:
a) het huidige adres en de vorige adressen en de contactgegevens;
b) de gezinssamenstelling, de personen ten laste en de personen die samenwonen met de kredietnemer;
c) de handicap van de persoon van de kredietnemer, of van de personen die samenwonen met de kredietnemer;
d) de burgerlijke staat;
2° de volgende gegevens over het inkomen van de kredietnemer, of het inkomen van de personen met wie de kredietnemer samenwoont:
a) het gezamenlijk belastbaar inkomen;
b) het afzonderlijk belastbaar inkomen;
c) het leefloon;
d) de inkomensvervangende tegemoetkoming voor personen met een handicap;
e) de beroepsinkomsten die van belasting vrijgesteld zijn, uit het buitenland of verworven bij een Europese of internationale instelling;
3° de zakelijke rechten waarvan de kredietnemer houder is;
4° de volgende gegevens over het gebouw waarvoor de kredietnemer een lening aanvraagt:
a) de aard;
b) de ligging;
c) de ouderdom;
d) de eigendom of zakelijke rechten die erop zijn gevestigd;
5° de gegevens over de uitgevoerde werken waarvoor de kredietnemer een lening aanvraagt, met inbegrip van de facturen;
6° de gegevens over de toekenning van een rentesubsidie, vermeld in artikel 8.2.3, §1, van dit decreet;
```

### flemish-energy-decree-2009 p-e68f5dee88768b24f2583436 (context)

```text
7° alle andere gegevens dan de gegevens, vermeld in punt 1° tot en met 6°, die verband houden met de leningsvoorwaarden die de Vlaamse Regering krachtens dit decreet of krachtens de Vlaamse Codex Wonen van 2021 vaststelt en die noodzakelijk zijn om de lening toe te kennen.
De Vlaamse Regering bepaalt voor welk type lening welke persoonsgegevens of categorieën van persoonsgegevens opgevraagd en verwerkt kunnen worden.
Om na te gaan of de kredietnemer recht heeft op de lening, kan het energiehuis, conform artikel 6, lid 1, c), en artikel 9, lid 2, g), van de algemene verordening gegevensbescherming, een beroep doen op de bevoegde diensten van de Federale Overheidsdienst Financiën, op het Rijksregister, op de Kruispuntbank van de Sociale Zekerheid, op het VEKA, op de lokale besturen, op het uniek loket in de zin van artikel 12.6.1 van dit decreet en artikel 5.75/1 van de Vlaamse Codex Wonen van 2021 en op het toegangsregister om digitaal toegang te krijgen tot de noodzakelijke gegevens, conform de regelgeving over de bescherming van natuurlijke personen bij de verwerking van persoonsgegevens die van toepassing is bij de mededeling van persoonsgegevens, zoals ze, in voorkomend geval, op federaal of Vlaams niveau verder is of wordt gespecificeerd.
Voor de unieke identificatie van de betrokkene kan het ondernemingsnummer, het rijksregisternummer of het vreemdelingennummer opgevraagd en verwerkt worden.
De vastgestelde handicap van de kredietnemer of zijn inwonende gezinsleden wordt opgevraagd en verwerkt conform artikel 9, lid 2, g), van de algemene verordening gegevensbescherming. De gegevens over een handicap worden opgevraagd en verwerkt om het aantal personen ten laste te bepalen. Alleen het statuut van de persoon kan worden opgevraagd en verwerkt.
Voor de verwerking van persoonsgegevens in het kader van de toekenning van een lening zijn de energiehuizen de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming.
De Vlaamse Regering bepaalt voor de verwerking van persoonsgegevens een bewaartermijn. De voormelde termijn is niet langer dan noodzakelijk is voor de toepassing van de regels die bij of krachtens dit artikel en artikel 8.2.2 zijn vastgesteld, of voor de toepassing van artikel 13.4.13, en is niet langer dan dertig jaar.
```

## lk-1504c132-0357-48b4-8c6e-71e64caa71ff

- inputSha256: `628d59af913861936ad37fdc6355ef44c960768a50677c1bd242e1a22a013c60`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-1504c132-0357-48b4-8c6e-71e64caa71ff",
 "kind": "deadline",
 "title": "Flemish Energiebesluit: Archived demolition and reconstruction grant registration period",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-392321e7d6a1387349e0ccac",
   "versionId": "1535852",
   "versionStart": "2026-01-01",
   "versionEnd": "",
   "quote": "Om in aanmerking te komen voor de premie, vermeld in paragraaf 1, meldt de aanvrager zich, op straffe van onontvankelijkheid, uiterlijk binnen drie maanden vanaf de datum van de verlening van de omgevingsvergunning voor stedenbouwkundige handelingen aan via een webapplicatie die het VEKA daarvoor ter beschikking stelt."
  }
 ],
 "actor": {
  "text": "Grant applicant",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Register via the VEKA web application on pain of inadmissibility",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [
  {
   "text": "Within three months from the grant of the planning permit",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Archived article 7.12.1., publisher version 1535852, recorded start 2026-01-01T00:00:00, recorded end unknown; these are metadata, not verified legal applicability.",
  "Only the narrow cited claim is proposed; surrounding exceptions, related enactments, later amendments and current applicability must be independently checked. No executable rule or entitlement.",
  "Check the 2026 closure/transition and federal VAT eligibility separately; no active grant inferred."
 ]
}
```

### flemish-energy-decree-2010 p-e87c6e77df430501ab97b023 (context)

```text
§ 3. De premie, vermeld in paragraaf 1, bedraagt voor elk bouwproject dat voldoet aan de voorwaarden, vermeld in paragraaf 2, 7.500 euro als de omgevingsvergunning voor stedenbouwkundige handelingen is aangevraagd tussen 1 oktober 2018 en 31 december 2020, en 10.000 euro als de omgevingsvergunning voor stedenbouwkundige handelingen is aangevraagd vanaf 1 januari 2021. De premie kan per bouwproject slechts eenmaal worden bekomen.
Als op 1 april 2019 premieaanvragen zijn aangemeld voor meer dan 50 percent van het in de begroting beschikbaar gestelde budget, of als op 1 juni 2019 premieaanvragen zijn aangemeld voor meer dan 60 percent van het in de begroting beschikbaar gestelde budget, of als op 1 augustus 2019, en vervolgens vanaf 1 januari 2020 telkens per kwartaal, premieaanvragen zijn aangemeld voor meer dan 75 percent van het in de begroting beschikbaar gestelde budget, kan de minister op basis van een cijfermatig onderbouwde evaluatie besluiten het premiebedrag voor toekomstige premieaanvragen te verlagen.
```

### flemish-energy-decree-2010 p-392321e7d6a1387349e0ccac (cited)

```text
§ 4. Om in aanmerking te komen voor de premie, vermeld in paragraaf 1, meldt de aanvrager zich, op straffe van onontvankelijkheid, uiterlijk binnen drie maanden vanaf de datum van de verlening van de omgevingsvergunning voor stedenbouwkundige handelingen aan via een webapplicatie die het VEKA daarvoor ter beschikking stelt. De aanmelding bevat minstens de volgende gegevens :
1° de unieke identificatie en de contactgegevens van de premie-aanvrager;
2° een kopie van het ontvangstbewijs van de vergunningverlenende overheid;
3° het rekeningnummer waarop de premie wordt uitbetaald;
4° een verklaring op erewoord dat aan de voorwaarden, vermeld in paragraaf 2, is voldaan;
5° een kopie van de omgevingsvergunning voor stedenbouwkundige handelingen die voor dat dossier is verleend, waaruit blijkt dat voldaan is aan de voorwaarden, vermeld in § 2, 2° ;
6° een verklaring op eer dat men op basis van de federale btw-wetgeving voor dit bouwproject niet in aanmerking kan komen voor het btw-tarief lager dan 21% bij sloop en heropbouw en geen aanvraag daartoe ingediend heeft of zal indienen;
7° voor bouwprojecten waarvoor de omgevingsvergunning voor stedenbouwkundige handelingen is aangevraagd vanaf 1 januari 2023 de startverklaring voor de op te richten woning of het op te richten appartementsgebouw, waaruit blijkt dat elke heropgerichte wooneenheid een E-peil van niet meer dan E24 zal halen;
8° het asbestinventarisattest, vermeld in hoofdstuk 3, afdeling 6 van het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, van het af te breken gebouw, of de conformiteitsverklaring van het sloopopvolgingsplan, vermeld in hoofdstuk 4, afdeling 4.3 van hetzelfde decreet, van het af te breken gebouw.
```

### flemish-energy-decree-2010 p-9125c5f996f99e1a7d9b42e0 (context)

```text
§ 5. De vergunningverlenende overheden bezorgen maandelijks aan het VEKA elektronisch een lijst van de verleende en vernietigde omgevingsvergunningen voor stedenbouwkundige handelingen met als voorwerp de afbraak van een gebouw of gebouwen en de herbouw van woningen of appartementen die ermee gepaard gaat. De minister kan nadere regels vaststellen voor de wijze waarop die gegevens worden bezorgd.
Uit de verleende omgevingsvergunning blijkt dat zij zowel het aspect afbraak als het aspect herbouw van een woning of een appartementsgebouw bevat.
De premie wordt door het VEKA uitbetaald binnen de drie maanden nadat de aanvrager het VEKA het bewijs heeft voorgelegd van het einde van de sloopwerken. De minister kan nadere regels bepalen met betrekking tot de bewijsstukken die worden aanvaard.
```

## lk-1d350e14-222a-4424-91d0-e8bd2d230633

- inputSha256: `e57829dd47a811d43180ced2edda253f497d42f9f15ea6dc9dc6da644696e2dc`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-1d350e14-222a-4424-91d0-e8bd2d230633",
 "kind": "reference",
 "title": "Energy fraud inspector access and occupied-building safeguards",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4819b631-7f3c-4896-8dbc-69b6f477665c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-b4defe7d5b5c1b4072f362bf",
   "versionId": "1413953",
   "versionStart": "2021-01-01",
   "versionEnd": "",
   "quote": "Om alle nodige vaststellingen te verrichten, hebben de genoemde personeelsleden toegang tot de terreinen en de gebouwen. Tot bewoonde gebouwen hebben ze echter alleen toegang als ze aan een van de volgende voorwaarden voldoen:"
  },
  {
   "id": "e2",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-b4defe7d5b5c1b4072f362bf",
   "versionId": "1413953",
   "versionStart": "2021-01-01",
   "versionEnd": "",
   "quote": "1° ze hebben de voorafgaande en schriftelijke toestemming van de bewoner of een daartoe gemachtigd persoon gekregen;"
  },
  {
   "id": "e3",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-b4defe7d5b5c1b4072f362bf",
   "versionId": "1413953",
   "versionStart": "2021-01-01",
   "versionEnd": "",
   "quote": "2° ze werden ertoe voorafgaandelijk en schriftelijk gemachtigd door de politierechter. In dat geval hebben de genoemde personeelsleden alleen toegang tussen vijf uur 's morgens en eenentwintig uur 's avonds."
  },
  {
   "id": "e4",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-b4defe7d5b5c1b4072f362bf",
   "versionId": "1413953",
   "versionStart": "2021-01-01",
   "versionEnd": "",
   "quote": "Indien de bewoner niettegenstaande een verleende toestemming of machtiging als vermeld in het vierde lid, de toegang verhindert, dan wordt de toekenning van subsidie of andere steun in het kader van dit decreet stopgezet of teruggevorderd."
  }
 ],
 "actor": {
  "text": "Designated staff and resident",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4"
  ]
 },
 "action": {
  "text": "Access land and buildings for necessary findings; enter occupied buildings only with prior written consent from resident or authorised person or prior written police-judge authorisation.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4"
  ]
 },
 "conditions": [
  {
   "text": "Energy fraud findings under article 13.1.7.",
   "evidenceIds": [
    "e1",
    "e2",
    "e3",
    "e4"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "Where resident blocks access despite consent or authorisation, subsidy or other support under decree is stopped or recovered.",
   "evidenceIds": [
    "e1",
    "e2",
    "e3",
    "e4"
   ]
  }
 ],
 "timing": [
  {
   "text": "With judicial authorisation, access only between 05:00 and 21:00.",
   "evidenceIds": [
    "e1",
    "e2",
    "e3",
    "e4"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Article 13.1.7. Verify identity, authority, scope of consent or court order and other legal safeguards.",
  "Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."
 ]
}
```

### flemish-energy-decree-2009 p-364617f75ab4cddb0d404bbf (context)

```text
De Vlaamse Regering kan verplichtingen opleggen aan de overheidsdiensten en instellingen, die aan een groot aantal personen overheidsdiensten verstrekken en die derhalve vaak door het grote publiek bezocht worden, om het VEKA accurate, volledige en consistente mededeling te doen betreffende de uitvoering van de verplichtingen, vermeld in artikel 11.2.1, § 2. De Vlaamse Regering bepaalt de rapporteringstermijn en -wijze van de te verstrekken gegevens.
```

### flemish-energy-decree-2009 p-b4defe7d5b5c1b4072f362bf (cited)

```text
De Vlaamse Regering wijst binnen de grenzen en onder de voorwaarden die ze bepaalt, de personeelsleden van de netbeheerders of de werkmaatschappij aan om energiefraude te detecteren en vast te stellen door middel van zintuiglijke waarneming of door gebruik te maken van meetgegevens in een verslag van vaststelling.
De Vlaamse Regering kan nadere regels vastleggen met betrekking tot de vorm en de inhoud van het verslag van vaststelling en de voorwaarden waaronder dit ter kennis wordt gebracht aan de betrokkene. De Vlaamse Regering bepaalt de voorwaarden waaronder een betrokkene bezwaar kan maken tegen de in het verslag vermelde feiten.
Wanneer het verslag van vaststelling betrekking heeft op een van de feiten, vermeld in artikel 13.4.11, 1° tot en met 4°, dan maakt de netbeheerder dit definitieve verslag over aan het VEKA.
Om alle nodige vaststellingen te verrichten, hebben de genoemde personeelsleden toegang tot de terreinen en de gebouwen. Tot bewoonde gebouwen hebben ze echter alleen toegang als ze aan een van de volgende voorwaarden voldoen:
1° ze hebben de voorafgaande en schriftelijke toestemming van de bewoner of een daartoe gemachtigd persoon gekregen;
2° ze werden ertoe voorafgaandelijk en schriftelijk gemachtigd door de politierechter. In dat geval hebben de genoemde personeelsleden alleen toegang tussen vijf uur 's morgens en eenentwintig uur 's avonds.
Indien de bewoner niettegenstaande een verleende toestemming of machtiging als vermeld in het vierde lid, de toegang verhindert, dan wordt de toekenning van subsidie of andere steun in het kader van dit decreet stopgezet of teruggevorderd.
```

### flemish-energy-decree-2009 p-344b351dd1802cdfd3e1980d (context)

```text
§ 1. Bij niet-naleving van een actieverplichting, vastgelegd in artikel 7.6.1, kan het VEKA aan de brandstofleverancier een administratieve geldboete opleggen die niet lager mag zijn dan 1000 euro en niet hoger dan 1 % van de omzet die de betrokken overtreder heeft gerealiseerd op de Vlaamse energiemarkt tijdens het laatste afgelopen boekjaar.
```

## lk-36a0bcb2-7751-40f3-af19-e7a1db612c1c

- inputSha256: `ba99ca09611dcd3f6a353bfea717447899eafed1e206555aa9d04102b524ffda`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-36a0bcb2-7751-40f3-af19-e7a1db612c1c",
 "kind": "reference",
 "title": "Statutory grant portal applicant and building data categories",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4819b631-7f3c-4896-8dbc-69b6f477665c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-9db00e05cf8d7cf30f223c69",
   "versionId": "1504095",
   "versionStart": "2024-05-27",
   "versionEnd": "",
   "quote": "§ 3. In het kader van het unieke loket, vermeld in paragraaf 1, kunnen de volgende persoonsgegevens of categorieën van persoonsgegevens opgevraagd en verwerkt worden:"
  },
  {
   "id": "e2",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-9db00e05cf8d7cf30f223c69",
   "versionId": "1504095",
   "versionStart": "2024-05-27",
   "versionEnd": "",
   "quote": "1° de volgende gegevens over de premieaanvrager of de persoon namens wie de premie wordt aangevraagd:"
  },
  {
   "id": "e3",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-9db00e05cf8d7cf30f223c69",
   "versionId": "1504095",
   "versionStart": "2024-05-27",
   "versionEnd": "",
   "quote": "a) het huidige adres en de vorige adressen en de contactgegevens;"
  },
  {
   "id": "e4",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-9db00e05cf8d7cf30f223c69",
   "versionId": "1504095",
   "versionStart": "2024-05-27",
   "versionEnd": "",
   "quote": "b) de gezinssamenstelling, de personen ten laste en de personen die samenwonen met de persoon namens wie de premie wordt aangevraagd;"
  },
  {
   "id": "e5",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-9db00e05cf8d7cf30f223c69",
   "versionId": "1504095",
   "versionStart": "2024-05-27",
   "versionEnd": "",
   "quote": "c) de handicap van de persoon namens wie de premie wordt aangevraagd, of van de personen die samenwonen met de persoon namens wie de premie wordt aangevraagd;"
  },
  {
   "id": "e6",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-9db00e05cf8d7cf30f223c69",
   "versionId": "1504095",
   "versionStart": "2024-05-27",
   "versionEnd": "",
   "quote": "d) de burgerlijke staat;"
  },
  {
   "id": "e7",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-9db00e05cf8d7cf30f223c69",
   "versionId": "1504095",
   "versionStart": "2024-05-27",
   "versionEnd": "",
   "quote": "2° de volgende gegevens over het inkomen van de persoon namens wie de premie wordt aangevraagd, of het inkomen van de personen met wie de persoon samenwoont namens wie de premie wordt aangevraagd, voor de premies waar een inkomensgrens van toepassing is:"
  },
  {
   "id": "e8",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-9db00e05cf8d7cf30f223c69",
   "versionId": "1504095",
   "versionStart": "2024-05-27",
   "versionEnd": "",
   "quote": "a) het gezamenlijk belastbaar inkomen;"
  },
  {
   "id": "e9",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-9db00e05cf8d7cf30f223c69",
   "versionId": "1504095",
   "versionStart": "2024-05-27",
   "versionEnd": "",
   "quote": "b) het afzonderlijk belastbaar inkomen;"
  },
  {
   "id": "e10",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-9db00e05cf8d7cf30f223c69",
   "versionId": "1504095",
   "versionStart": "2024-05-27",
   "versionEnd": "",
   "quote": "c) het leefloon;"
  },
  {
   "id": "e11",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-9db00e05cf8d7cf30f223c69",
   "versionId": "1504095",
   "versionStart": "2024-05-27",
   "versionEnd": "",
   "quote": "d) de inkomensvervangende tegemoetkoming aan personen met een handicap;"
  },
  {
   "id": "e12",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-9db00e05cf8d7cf30f223c69",
   "versionId": "1504095",
   "versionStart": "2024-05-27",
   "versionEnd": "",
   "quote": "e) de beroepsinkomsten die van belasting vrijgesteld zijn, uit het buitenland of verworven bij een Europese of internationale instelling;"
  },
  {
   "id": "e13",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-9db00e05cf8d7cf30f223c69",
   "versionId": "1504095",
   "versionStart": "2024-05-27",
   "versionEnd": "",
   "quote": "3° de zakelijke rechten waarvan de persoon namens wie de premie wordt aangevraagd, houder is;"
  },
  {
   "id": "e14",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-9db00e05cf8d7cf30f223c69",
   "versionId": "1504095",
   "versionStart": "2024-05-27",
   "versionEnd": "",
   "quote": "4° de volgende gegevens over het gebouw of de energieopwekkingsinstallatie waarvoor een premie wordt aangevraagd:"
  },
  {
   "id": "e15",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-9db00e05cf8d7cf30f223c69",
   "versionId": "1504095",
   "versionStart": "2024-05-27",
   "versionEnd": "",
   "quote": "a) de aard;"
  },
  {
   "id": "e16",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-9db00e05cf8d7cf30f223c69",
   "versionId": "1504095",
   "versionStart": "2024-05-27",
   "versionEnd": "",
   "quote": "b) de ligging;"
  },
  {
   "id": "e17",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-9db00e05cf8d7cf30f223c69",
   "versionId": "1504095",
   "versionStart": "2024-05-27",
   "versionEnd": "",
   "quote": "c) de ouderdom;"
  },
  {
   "id": "e18",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-9db00e05cf8d7cf30f223c69",
   "versionId": "1504095",
   "versionStart": "2024-05-27",
   "versionEnd": "",
   "quote": "d) de eigendom of zakelijke rechten die erop zijn gevestigd;"
  },
  {
   "id": "e19",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-9db00e05cf8d7cf30f223c69",
   "versionId": "1504095",
   "versionStart": "2024-05-27",
   "versionEnd": "",
   "quote": "e) de EAN-code van het toegangspunt;"
  },
  {
   "id": "e20",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-9db00e05cf8d7cf30f223c69",
   "versionId": "1504095",
   "versionStart": "2024-05-27",
   "versionEnd": "",
   "quote": "f) het energieprestatiecertificaat;"
  }
 ],
 "actor": {
  "text": "Statutory grant portal processing actors",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4",
   "e5",
   "e6",
   "e7",
   "e8",
   "e9",
   "e10",
   "e11",
   "e12",
   "e13",
   "e14",
   "e15",
   "e16",
   "e17",
   "e18",
   "e19",
   "e20"
  ]
 },
 "action": {
  "text": "May request and process specified applicant/household data, income data where income limit applies, property rights and building or generation-installation attributes, including EAN and EPC.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4",
   "e5",
   "e6",
   "e7",
   "e8",
   "e9",
   "e10",
   "e11",
   "e12",
   "e13",
   "e14",
   "e15",
   "e16",
   "e17",
   "e18",
   "e19",
   "e20"
  ]
 },
 "conditions": [
  {
   "text": "Relevant grant application and statutory processing scope; income categories only for grants subject to income limit.",
   "evidenceIds": [
    "e1",
    "e2",
    "e3",
    "e4",
    "e5",
    "e6",
    "e7",
    "e8",
    "e9",
    "e10",
    "e11",
    "e12",
    "e13",
    "e14",
    "e15",
    "e16",
    "e17",
    "e18",
    "e19",
    "e20"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Article 12.6.1 §3 points 1–4. Read with points 5–6 and statutory limitations on disability status, necessity, authorised personnel, legal basis and security. No private collection right inferred.",
  "Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."
 ]
}
```

### flemish-energy-decree-2009 p-5fe265e27ad2c0fee6a192e8 (context)

```text
§ 2. De diensten van de Vlaamse overheid die de Vlaamse Regering aanwijst, worden belast met de behandeling van premieaanvragen in het kader van het unieke loket, vermeld in het paragraaf 1. De Vlaamse Regering bepaalt welke premies onder dat unieke loket vallen.
In het kader van het unieke loket, vermeld in paragraaf 1, kan de Vlaamse Regering de distributienetbeheerder of zijn werkmaatschappij bepaalde taken toekennen die verband houden met de behandeling en de verwerking van premieaanvragen en die verband houden met de uitbetaling van premies voor werkzaamheden aan gebouwen, om rationeel energiegebruik te bevorderen of voor energieopwekkingsinstallaties. De Vlaamse Regering bepaalt voor welke type premies dat van toepassing is en wijst de diensten van de Vlaamse overheid of de energiehuizen aan die daarbij worden betrokken. De distributienetbeheerder of zijn werkmaatschappij kan voor zijn taken in het kader van het unieke loket een vergoeding krijgen die de Vlaamse Regering bepaalt.
De Vlaamse Regering kan nadere voorwaarden en modaliteiten vastleggen voor de gegevensuitwisseling tussen de diensten van de Vlaamse overheid, vermeld in het eerste lid, en de distributienetbeheerder of zijn werkmaatschappij, vermeld in het tweede lid.
```

### flemish-energy-decree-2009 p-9db00e05cf8d7cf30f223c69 (cited)

```text
§ 3. In het kader van het unieke loket, vermeld in paragraaf 1, kunnen de volgende persoonsgegevens of categorieën van persoonsgegevens opgevraagd en verwerkt worden:
1° de volgende gegevens over de premieaanvrager of de persoon namens wie de premie wordt aangevraagd:
a) het huidige adres en de vorige adressen en de contactgegevens;
b) de gezinssamenstelling, de personen ten laste en de personen die samenwonen met de persoon namens wie de premie wordt aangevraagd;
c) de handicap van de persoon namens wie de premie wordt aangevraagd, of van de personen die samenwonen met de persoon namens wie de premie wordt aangevraagd;
d) de burgerlijke staat;
2° de volgende gegevens over het inkomen van de persoon namens wie de premie wordt aangevraagd, of het inkomen van de personen met wie de persoon samenwoont namens wie de premie wordt aangevraagd, voor de premies waar een inkomensgrens van toepassing is:
a) het gezamenlijk belastbaar inkomen;
b) het afzonderlijk belastbaar inkomen;
c) het leefloon;
d) de inkomensvervangende tegemoetkoming aan personen met een handicap;
e) de beroepsinkomsten die van belasting vrijgesteld zijn, uit het buitenland of verworven bij een Europese of internationale instelling;
3° de zakelijke rechten waarvan de persoon namens wie de premie wordt aangevraagd, houder is;
4° de volgende gegevens over het gebouw of de energieopwekkingsinstallatie waarvoor een premie wordt aangevraagd:
a) de aard;
b) de ligging;
c) de ouderdom;
d) de eigendom of zakelijke rechten die erop zijn gevestigd;
e) de EAN-code van het toegangspunt;
f) het energieprestatiecertificaat;
```

### flemish-energy-decree-2009 p-35218e4af3ce3dedd082daad (context)

```text
5° de gegevens over de uitgevoerde werken waarvoor een premie wordt aangevraagd, met inbegrip van facturen;
6° alle andere gegevens dan de gegevens, vermeld in punt 1° tot en met 5°, die verband houden met de premievoorwaarden die de Vlaamse Regering krachtens dit decreet of krachtens de Vlaamse Codex Wonen van 2021 vaststelt en die noodzakelijk zijn om de premie toe te kennen.
Om na te gaan of de persoon namens wie de premie wordt aangevraagd, recht heeft op de premie, doet de dienst die de Vlaamse Regering conform paragraaf 2, eerste lid, aanwijst, de distributienetbeheerder of de werkmaatschappij conform artikel 6, lid 1, c), en artikel 9, lid 2, g), van de algemene verordening gegevensbescherming, een beroep op de bevoegde diensten van de Federale Overheidsdienst Financiën, op het Rijksregister, op de Kruispuntbank van de Sociale Zekerheid, op de lokale besturen en op het toegangsregister om digitaal toegang te krijgen tot de noodzakelijke gegevens conform de regelgeving over de bescherming van natuurlijke personen bij de verwerking van persoonsgegevens die van toepassing is bij de mededeling van persoonsgegevens, zoals ze, in voorkomend geval, op federaal of Vlaams niveau verder is of wordt gespecificeerd.
De vastgestelde handicap van de persoon namens wie de premie wordt aangevraagd, of zijn inwonende gezinsleden wordt opgevraagd en verwerkt conform artikel 9, lid 2, g), van de algemene verordening gegevensbescherming. De gegevens met betrekking tot een handicap worden opgevraagd en verwerkt om te bepalen of de aanvrager of de persoon namens wie de premie wordt aangevraagd in aanmerking komt voor een specifieke premieverhoging. Enkel het statuut van de persoon kan worden opgevraagd en verwerkt.
Voor de unieke identificatie van de betrokkene kan het ondernemingsnummer, het rijksregisternummer of het vreemdelingennummer opgevraagd en verwerkt worden in het kader van de automatische verwerking van de gegevens, vermeld in het eerste lid.
De Vlaamse Dienstenintegrator en de Kruispuntbank van de Sociale Zekerheid staan mee in voor de organisatie en coördinatie van de gegevensstromen. Alleen de personeelsleden van de dienst die de Vlaamse Regering conform paragraaf 2, eerste lid, aanwijst, van de distributienetbeheerder of van de werkmaatschappij die belast zijn met de beoordeling van de aanvragen van een tegemoetkoming, kunnen de gegevens, vermeld in het eerste lid, opvragen en verwerken. De dienst die de Vlaamse Regering conform paragraaf 2 aanwijst, de distributienetbeheerder of de werkmaatschappij houdt een lijst van die personeelsleden ter beschikking en zorgt ervoor dat de aangewezen personen door een wettelijke of statutaire verplichting, of door een evenwaardige contractuele bepaling ertoe gehouden zijn het vertrouwelijke karakter van de betrokken gegevens in acht te nemen.
Bij de verwerking van de persoonsgegevens van de betrokkenen worden passende technische en organisatorische maatregelen gehandhaafd zodat de verwerking voldoet aan de vereisten van de algemene verordening gegevensbescherming en de bescherming van de rechten van de betrokkenen wordt gewaarborgd. Daarbij worden de passende technische en organisatorische maatregelen genomen om een overeenkomstig het risico afgestemd beveiligingsniveau te waarborgen conform artikel 32 van de algemene verordening gegevensbescherming.
Voor de verwerkingen van persoonsgegevens in het kader van het gebruik en het beheer van het unieke loket worden de gepaste technische en organisatorische maatregelen tegen onbevoegde of onrechtmatige verwerking genomen en wordt op regelmatige basis de geschiktheid van die veiligheidsmaatregelen geëvalueerd en waar nodig aangepast.
Voor de verwerkingen van persoonsgegevens in het kader van het gebruik en het beheer van het unieke loket is de dienst die de Vlaamse Regering, conform paragraaf 2, eerste lid, aanwijst, de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming, voor de taken die conform paragraaf 2, eerste lid, aan die dienst worden toegekend.
Voor de verwerkingen van persoonsgegevens in het kader van het gebruik en het beheer van het unieke loket is de distributienetbeheerder of zijn werkmaatschappij de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming, voor de taken die aan de distributienetbeheerder of zijn werkmaatschappij conform paragraaf 2, tweede lid, worden toegekend.
```

## lk-51db0f17-2309-465c-884e-bc68af2c4c67

- inputSha256: `755911aca9166ea30268d6eb9a3f65f1ead031d5116ef33ad5cc637affc4cce6`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-51db0f17-2309-465c-884e-bc68af2c4c67",
 "kind": "deadline",
 "title": "Direct line crossing own-site boundary: regulator decision period",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4819b631-7f3c-4896-8dbc-69b6f477665c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-3438f2c8ae1829df234f740a",
   "versionId": "1507375",
   "versionStart": "2025-01-01",
   "versionEnd": "",
   "quote": "De Vlaamse Nutsregulator beslist over de toelating binnen een termijn van zestig dagen nadat hij een aanvraag heeft ontvangen."
  },
  {
   "id": "e2",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-3438f2c8ae1829df234f740a",
   "versionId": "1507375",
   "versionStart": "2025-01-01",
   "versionEnd": "",
   "quote": "Deze adviestermijn bedraagt vijftien dagen."
  }
 ],
 "actor": {
  "text": "Flemish Utilities Regulator and consulted network operator",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Decide on the cross-boundary direct line or pipe authorisation and obtain network operator advice.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [
  {
   "text": "Decision period 60 days after receipt of application; advisory period 15 days.",
   "evidenceIds": [
    "e1",
    "e2"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Article 4.5.1 §2: other procedural provisions, possible interruption and relevant application facts need checking.",
  "Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."
 ]
}
```

### flemish-energy-decree-2009 p-6013fb08782c53bab94bd319 (context)

```text
§ 1. De aanleg en het beheer van een directe lijn of een directe leiding die de grenzen van de eigen site niet overschrijdt om elektriciteit of aardgas te leveren, is altijd toegelaten.
De beheerder van de directe lijn of directe leiding, vermeld in het eerste lid, meldt elektronisch binnen de dertig dagen volgende op de ingebruikname dat die directe lijn of directe leiding in gebruik werd genomen en de ligging ervan:
1° aan de Vlaamse Nutsregulator wanneer het eilandwerking betreft. De Vlaamse Nutsregulator stelt daarvoor een meldingsformulier ter beschikking op zijn website;
2° aan de netbeheerder op wiens net de afnemer van die directe lijn is aangesloten. De netbeheerder stelt daarvoor een meldingsformulier ter beschikking op zijn website. De netbeheerder stelt de ontvangen gegevens op eerste vraag ter beschikking aan de Vlaamse Nutsregulator.
```

### flemish-energy-decree-2009 p-3438f2c8ae1829df234f740a (cited)

```text
§ 2. De aanleg en het beheer van een directe lijn of een directe leiding die de grenzen van de eigen site overschrijdt om elektriciteit of aardgas te leveren, is alleen toegestaan na een voorafgaande toelating van de Vlaamse Nutsregulator. De Vlaamse Nutsregulator stelt daarvoor een aanvraagformulier ter beschikking op zijn website. De Vlaamse Regering kan voorwaarden vastleggen waaraan een directe lijn of directe leiding die de grenzen van de eigen site overschrijdt moet voldoen om te worden toegelaten.
De Vlaamse Nutsregulator beslist over de toelating binnen een termijn van zestig dagen nadat hij een aanvraag heeft ontvangen. De Vlaamse Nutsregulator wint in het kader van een aanvraag tot het verkrijgen van de toelating het advies in van de netbeheerder in wiens geografisch gebied de directe lijn of directe leiding gelegen is. Deze adviestermijn bedraagt vijftien dagen.
De Vlaamse Nutsregulator kan een aanvraag als vermeld in het eerste lid alleen weigeren in een van de hierna volgende gevallen:
1° de installaties die achter verschillende toegangspunten liggen worden met elkaar verbonden;
2° de rechten van afnemers worden niet gewaarborgd;
3° er is niet voldaan aan de voorwaarden, vermeld in het eerste lid, die de Vlaamse Regering vastgesteld heeft;
4° de veiligheid van het net van de netbeheerder in wiens geografisch gebied de directe lijn of directe leiding is gelegen, komt aantoonbaar in het gedrang.
Onverminderd het derde lid houdt de Vlaamse Nutsregulator bij het beoordelen van een aanvraag als vermeld in het eerste lid met betrekking tot bestaande productie-installaties die voor 1 januari 2019 reeds zijn aangesloten op een net en die vanaf 1 januari 2019 hun aansluiting willen wijzigen om een directe lijn of directe leiding aan te leggen, bijkomend rekening met de risico's inzake inefficiëntie en de impact op de distributienettarieven.
De Vlaamse Nutsregulator brengt de aanvrager van de toelating en de netbeheerder in wiens geografisch gebied de directe lijn of directe leiding gelegen is, op de hoogte van zijn beslissing.
De Vlaamse Nutsregulator publiceert op zijn website een actuele lijst van de directe lijnen en de directe leidingen, waarvoor conform deze paragraaf een toelating is verleend, alsook van de beheerders van die directe lijnen en directe leidingen.
De beslissing tot toelating van een directe lijn of een directe leiding die de grenzen van de eigen site overschrijdt, vervalt, bij gebrek aan indienststelling, van rechtswege vijf jaar na datum van de beslissing tot toelating.
De Vlaamse Nutsregulator heft de beslissing op tot toelating van een directe lijn of een directe leiding die de grenzen van de eigen site overschrijdt, in de volgende gevallen:
1° in een van de gevallen, vermeld in het derde lid;
2° als de directe lijn of directe leiding de grenzen van de eigen site niet meer overschrijdt;
3° bij buitendienststelling van de directe lijn of directe leiding.
In afwijking van het eerste lid is een directe lijn of directe leiding die voorheen is toegelaten, maar waarvan de beslissing tot toelating conform het achtste lid, 2°, is opgeheven, en die, zonder enige andere wijziging te hebben ondergaan, opnieuw de grenzen van de eigen site overschrijdt, van rechtswege toegelaten.
```

### flemish-energy-decree-2009 p-61e16781b0dd0f7eda93262e (context)

```text
§ 3. Als de aanleg van een directe lijn of een directe leiding de eigen site overschrijdt en als het openbaar domein of een gemeenteweg daarbij wordt doorkruist, zijn de procedure en de voorwaarden, vermeld in artikel 4.1.27 en artikel 4.1.28, van overeenkomstige toepassing. De beheerder van de directe lijn of de directe leiding kan de procedure pas starten als hij de toelating van de Vlaamse Nutsregulator, vermeld in paragraaf 2, gekregen heeft.
```

## lk-9b1d0536-5a8d-4fc7-a3e5-28a1c189ac9f

- inputSha256: `de33b724d7da9b5395833891cd0dc5f7d125ade2b32bccd99f3ddd77cca52f6f`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-9b1d0536-5a8d-4fc7-a3e5-28a1c189ac9f",
 "kind": "obligation",
 "title": "Closed distribution network across site boundaries needs authorisation",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4819b631-7f3c-4896-8dbc-69b6f477665c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-7acb51fee039c93c0d61c2e7",
   "versionId": "1507377",
   "versionStart": "2025-01-01",
   "versionEnd": "",
   "quote": "De aanleg van een gesloten distributienet dat de grenzen van de eigen site overschrijdt, is toegestaan na een voorafgaande toelating, verleend door de Vlaamse Nutsregulator, die hiertoe het advies van de betrokken netbeheerder inwint."
  }
 ],
 "actor": {
  "text": "Developer of a closed distribution network crossing the own-site boundary.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Obtain prior authorisation from the Flemish Utilities Regulator, which seeks advice from the relevant network operator.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "Closed distribution network crosses own-site boundaries.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "exceptions": [],
 "timing": [
  {
   "text": "Prior to construction.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Article 4.6.1 §2; verify closed network criteria, tacit authorisation provisions and public domain crossing procedures.",
  "Archived source wording only. Verify authentic publication, later amendments, effective dates, related provisions and actual applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."
 ]
}
```

### flemish-energy-decree-2009 p-c3f613257eaab63d48fce4fa (context)

```text
§1. De aanleg en het beheer van een gesloten distributienet op eigen site is toegelaten na voorafgaande melding aan de Vlaamse Nutsregulator.
```

### flemish-energy-decree-2009 p-7acb51fee039c93c0d61c2e7 (cited)

```text
§2. De aanleg van een gesloten distributienet dat de grenzen van de eigen site overschrijdt, is toegestaan na een voorafgaande toelating, verleend door de Vlaamse Nutsregulator, die hiertoe het advies van de betrokken netbeheerder inwint. De adviestermijn voor de betrokken netbeheerder bedraagt vijftien dagen. De Vlaamse Nutsregulator beslist over de toelating binnen een termijn van zestig dagen na ontvangst van de aanvraag. Als de Vlaamse Nutsregulator oordeelt dat de toetsing van de aanvraag aan de voorwaarden uit dit hoofdstuk moeilijk tijdig uit te voeren is, dan deelt de Vlaamse Nutsregulator aan de aanvrager mee dat de termijn van zestig dagen verlengd wordt tot een termijn van negentig dagen. De verlengingsbeslissing vermeldt de reden of de redenen voor het uitstel. Bij gebrek aan beslissing binnen de voormelde termijn, wordt de toelating geacht stilzwijgend te zijn verleend.
De Vlaamse Nutsregulator hanteert hierbij de criteria zoals vermeld in artikel 1.1.3, 56°/2, en houdt ook rekening met de risico's inzake inefficiëntie, de risico's inzake veiligheid, de impact op de nettarieven, de waarborg van de rechten van afnemers, de eventuele weigering van aansluiting op het net door de betrokken netbeheerder of een gebrek aan aanbod tot aansluiting of toegang op het net tegen redelijke economische of technische voorwaarden.
De Vlaamse Nutsregulator kan de toelating opheffen zodra wordt vastgesteld dat niet meer aan de criteria van artikel 1.1.3, 56°/2, is voldaan.
Als door de aanleg van een gesloten distributienet het openbaar domein of een gemeenteweg moet worden doorkruist, zijn de procedure en de voorwaarden, vermeld in artikel 4.1.27 en artikel 4.1.28, van overeenkomstige toepassing. De procedure kan door de beheerder van het gesloten distributienet pas worden aangevat als de toelating van de Vlaamse Nutsregulator, vermeld in het eerste lid, verworven is.
```

### flemish-energy-decree-2009 p-6252877070c7aa6127bc6086 (context)

```text
§3. De Vlaamse Nutsregulator kan de nadere modaliteiten vastleggen voor de melding, de toekenning en de opheffing van de toelating, onverminderd wat bepaald is in paragraaf 2, eerste lid.
```

## lk-9bb4c712-ddd2-48c6-a69d-636bd18a58e0

- inputSha256: `8b8e0e4d6ce8c546cac648e471af46b6842c73498cefe22af83104cd4abb478f`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-9bb4c712-ddd2-48c6-a69d-636bd18a58e0",
 "kind": "reference",
 "title": "EPC database access for energy expert and building owner",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4819b631-7f3c-4896-8dbc-69b6f477665c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-198001c87f135bd004c5b58f",
   "versionId": "1504701",
   "versionStart": "2024-06-13",
   "versionEnd": "",
   "quote": "De energiedeskundige en de eigenaar van een gebouw waarvoor een energieprestatiecertificaat is opgesteld hebben alleen toegang tot de gegevens van hun eigen dossiers."
  }
 ],
 "actor": {
  "text": "Energy expert and owner of building with an EPC",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Access only their own dossiers in the EPC database.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "Energy performance certificate has been drawn up for the building.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Article 11.2.3 §3: not a general authorisation for Flie to access government data; verify lawful access channels and identity.",
  "Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."
 ]
}
```

### flemish-energy-decree-2009 p-12b52cf37a3dff0d80286659 (context)

```text
§ 2. De personen die een energieprestatiecertificaat uitreiken, sturen de in § 1 vermelde gegevens elektronisch door naar de energieprestatiecertificatendatabank. Deze personen worden in deze databank uniek geïdentificeerd. De Vlaamse Regering bepaalt de voorwaarden voor het elektronisch indienen van die gegevens en kan nadere regels vastleggen met betrekking tot de unieke identificatie.
```

### flemish-energy-decree-2009 p-198001c87f135bd004c5b58f (cited)

```text
§ 3. De gegevens in de energieprestatiecertificatendatabank zijn enkel toegankelijk voor de diensten van de Vlaamse overheid, het betrokken energiehuis, de betrokken gemeente en de instrumenterende ambtenaar. De energiedeskundige en de eigenaar van een gebouw waarvoor een energieprestatiecertificaat is opgesteld hebben alleen toegang tot de gegevens van hun eigen dossiers. De netbeheerder of zijn werkmaatschappij heeft in het kader van de uitvoering van de hun door of krachtens dit decreet opgelegde openbaredienstverplichtingen toegang tot de energieprestatiecertificatendatabank. Teneinde hun informerende rol ten volle te kunnen spelen om bij te dragen aan de verbetering van de energiezuinigheid van de woningen hebben kredietgevers in het kader van een kredietaanvraag met onroerende bestemming of voor energiebesparende renovaties, toegang tot de gegevens uit de energieprestatiecertificatendatabank van het gebouw waarop de kredietaanvraag slaat. De Vlaamse Regering bepaalt nadere voorwaarden betreffende welke gegevens worden vrijgegeven en de wijze waarop deze worden vrijgegeven.
In afwijking van het eerste lid kan het VEKA in het kader van statistische en wetenschappelijke onderzoeksdoeleinden geanonimiseerde gegevens uit de energieprestatiecertificatendatabank, al dan niet gekoppeld aan de geanonimiseerde gegevens van andere databanken van de Vlaamse of federale overheid, de netbeheerder of zijn werkmaatschappij, ter beschikking stellen van belanghebbende instanties. Het VEKA bepaalt onder welke voorwaarden die gegevens mogen worden gebruikt.
In het kader van monitoring van de energieprestaties van gebouwen kan het VEKA de gegevens uit de energieprestatiecertificatendatabank koppelen aan de beschikbare gegevens bij andere databanken van de Vlaamse of federale overheid, bij de netbeheerder of zijn werkmaatschappij. Nadat die gegevens gekoppeld zijn worden die gegevens geanonimiseerd. Ze zijn dan in geen geval herleidbaar tot een identificeerbare natuurlijke persoon.
In afwijking van het eerste lid kan het VEKA in het kader van wetenschappelijk onderzoek geanonimiseerde gegevens uit de energieprestatiecertificatendatabank ter beschikking stellen van belanghebbende instanties. Het VEKA bepaalt onder welke voorwaarden deze gegevens mogen worden gebruikt.
Het VEKA kan, onder de voorwaarden bepaald door de Vlaamse Regering, een opgemaakt energieprestatiecertificaat aanpassen of wijzigen.
```

### flemish-energy-decree-2009 p-b21fe7f91539dd10aba46014 (context)

```text
...
```

## lk-ced3709d-cd82-46de-a66f-9f378cfa6a62

- inputSha256: `1c7576954a05d3af749a4f54dc104e9715e09796f554e9f67bb67397817103b8`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-ced3709d-cd82-46de-a66f-9f378cfa6a62",
 "kind": "obligation",
 "title": "Priority digital meter installation for construction and renovation",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4819b631-7f3c-4896-8dbc-69b6f477665c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-ea63dd46e505626028aa6840",
   "versionId": "1426132",
   "versionStart": "2021-06-16",
   "versionEnd": "",
   "quote": "De netbeheerder plaatst een digitale meter bij netgebruikers met een laagspanningsaansluiting < 56 kVA en in de volgende gevallen met voorrang:"
  },
  {
   "id": "e2",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-ea63dd46e505626028aa6840",
   "versionId": "1426132",
   "versionStart": "2021-06-16",
   "versionEnd": "",
   "quote": "1° bij nieuwbouw en ingrijpende renovatie;"
  },
  {
   "id": "e3",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-ea63dd46e505626028aa6840",
   "versionId": "1426132",
   "versionStart": "2021-06-16",
   "versionEnd": "",
   "quote": "2° bij verplichte metervervanging;"
  },
  {
   "id": "e4",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-ea63dd46e505626028aa6840",
   "versionId": "1426132",
   "versionStart": "2021-06-16",
   "versionEnd": "",
   "quote": "3° bij installatie van nieuwe decentrale productie-installaties met een maximaal AC-vermogen van 10 kVa;"
  },
  {
   "id": "e5",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-ea63dd46e505626028aa6840",
   "versionId": "1426132",
   "versionStart": "2021-06-16",
   "versionEnd": "",
   "quote": "7° op verzoek van de netgebruiker."
  },
  {
   "id": "e6",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-ea63dd46e505626028aa6840",
   "versionId": "1426132",
   "versionStart": "2021-06-16",
   "versionEnd": "",
   "quote": "De Vlaamse Regering kan op basis van de kosten-batenanalyse bijkomende gevallen bepalen waarin de netbeheerder een digitale meter met voorrang plaatst."
  },
  {
   "id": "e7",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-ea63dd46e505626028aa6840",
   "versionId": "1426132",
   "versionStart": "2021-06-16",
   "versionEnd": "",
   "quote": "De Vlaamse Regering bepaalt de timing en de modaliteiten voor het plaatsen van de meters, vermeld in het eerste en derde lid."
  },
  {
   "id": "e8",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-ea63dd46e505626028aa6840",
   "versionId": "1426132",
   "versionStart": "2021-06-16",
   "versionEnd": "",
   "quote": "In afwijking van het eerste lid kan de distributienetbeheerder, in afwachting van de beschikbaarheid van een digitale meter die met de distributienetbeheerder via bekabeling communiceert, op vraag van de netgebruiker voorlopig een elektronische meter zonder communicatiemiddel plaatsen."
  }
 ],
 "actor": {
  "text": "Network operator",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4",
   "e5",
   "e6",
   "e7",
   "e8"
  ]
 },
 "action": {
  "text": "Install digital meters for low-voltage users in scope, prioritising the listed cases, including new construction, major renovation, mandatory replacement, qualifying new decentralised production and user requests.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4",
   "e5",
   "e6",
   "e7",
   "e8"
  ]
 },
 "conditions": [
  {
   "text": "Low-voltage connection below 56 kVA.",
   "evidenceIds": [
    "e1",
    "e2",
    "e3",
    "e4",
    "e5",
    "e6",
    "e7",
    "e8"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "Pending availability of a wired-communication digital meter, the distribution operator may provisionally install a noncommunicating electronic meter upon user request.",
   "evidenceIds": [
    "e1",
    "e2",
    "e3",
    "e4",
    "e5",
    "e6",
    "e7",
    "e8"
   ]
  }
 ],
 "timing": [
  {
   "text": "Timing and modalities determined by Flemish Government.",
   "evidenceIds": [
    "e1",
    "e2",
    "e3",
    "e4",
    "e5",
    "e6",
    "e7",
    "e8"
   ]
  }
 ],
 "quantities": [
  {
   "text": "Connection strictly below 56 kVA; new decentralised production category maximum AC capacity 10 kVA.",
   "evidenceIds": [
    "e1",
    "e2",
    "e3",
    "e4",
    "e5",
    "e6",
    "e7",
    "e8"
   ]
  }
 ],
 "limitations": [
  "Article 4.1.22/2. List here is selective; verify all priority categories, current rollout and implementing dates.",
  "Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."
 ]
}
```

### flemish-energy-decree-2009 p-b570010f067ea4409c2508a6 (context)

```text
§ 2. De leden of vennoten van dezelfde hernieuwbare-energiegemeenschap sluiten elk een overeenkomst met de hernieuwbare-energiegemeenschap over hun rechten en verplichtingen. Als er binnen de hernieuwbare-energiegemeenschap aan energiedelen wordt gedaan, bevat de overeenkomst de rechten en verplichtingen van de leden of vennoten voor de verdeelsleutel in het kader van energiedelen die van toepassing is. De Vlaamse Regering kan de minimale inhoud van die overeenkomst bepalen.
Elke hernieuwbare-energiegemeenschap bepaalt in haar statuten de regels over de controle van haar leden of vennoten en de autonomie van de hernieuwbare-energiegemeenschap, vermeld in paragraaf 1, derde lid.
```

### flemish-energy-decree-2009 p-ea63dd46e505626028aa6840 (cited)

```text
De netbeheerder plaatst een digitale meter bij netgebruikers met een laagspanningsaansluiting < 56 kVA en in de volgende gevallen met voorrang:
1° bij nieuwbouw en ingrijpende renovatie;
2° bij verplichte metervervanging;
3° bij installatie van nieuwe decentrale productie-installaties met een maximaal AC-vermogen van 10 kVa;
4° bij vervanging van bestaande actieve budgetmeters en plaatsing van nieuwe budgetmeters;
5° ...;
6° bij vervanging van de meters die geplaatst werden in het proefproject slimme meters en in het proefproject digitale budgetmeter van de distributienetbeheerders;
7° op verzoek van de netgebruiker.
Op expliciete vraag van de netgebruiker in de situatie, vermeld in eerste lid, 3°, wordt de productiemeter vervangen door de netbeheerder en desgevallend gekoppeld aan de digitale meter. De netgebruiker staat in voor de kosten van deze productiemeter, de plaatsing en de indienststelling.
De Vlaamse Regering kan op basis van de kosten-batenanalyse bijkomende gevallen bepalen waarin de netbeheerder een digitale meter met voorrang plaatst.
De Vlaamse Regering bepaalt de timing en de modaliteiten voor het plaatsen van de meters, vermeld in het eerste en derde lid.
In afwijking van het eerste lid kan de distributienetbeheerder, in afwachting van de beschikbaarheid van een digitale meter die met de distributienetbeheerder via bekabeling communiceert, op vraag van de netgebruiker voorlopig een elektronische meter zonder communicatiemiddel plaatsen.
```

### flemish-energy-decree-2009 p-7f2ee419e93a2262a686f4fa (context)

```text
De Vlaamse Regering bepaalt de hoogte van de tegemoetkomingen en de in aanmerking komende kosten, vermeld in deze titel, en de nadere regels voor de aanvraag, de beoordeling van de aanvragen en het toekennen van de tegemoetkomingen. De Vlaamse Regering kan daarvoor aanvullende voorwaarden opleggen die losstaan van de doelstellingen van de steunregelingen, vermeld in deze titel.
De tegemoetkomingen, vermeld in het vorige lid, kunnen de vorm aannemen van een subsidie, een lening tegen een verlaagde rentevoet, een voorschot of een ander geldelijk voordeel.
```

## lk-e682a680-4854-4652-84d4-d13325a6e583

- inputSha256: `41dc0b82ea4312c494f10c9b3db03d85aa63d3b509feebd254f1d1e15bd9eac3`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-e682a680-4854-4652-84d4-d13325a6e583",
 "kind": "reference",
 "title": "Public interest of renewable and cogeneration construction",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4819b631-7f3c-4896-8dbc-69b6f477665c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-cfc7bc71d6f26e9d4a2a057a",
   "versionId": "1356267",
   "versionStart": "2018-12-24",
   "versionEnd": "",
   "quote": "Onverminderd enige andersluidende bepaling worden de bouw en de aanleg, met inbegrip van de bijbehorende infrastructuur, van productie installaties voor warmtekrachtkoppeling en hernieuwbare energie, in ieder geval windturbines, beschouwd als zijnde van maatschappelijk belang. De Vlaamse Regering kan nadere voorwaarden vastleggen waaraan het vermogen van een dergelijke productie-installatie moet voldoen om als van maatschappelijk belang zijnde te worden beschouwd."
  }
 ],
 "actor": {
  "text": "Construction and installation of renewable energy and cogeneration production facilities",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Treat construction and installation, including associated infrastructure, as of societal interest subject to contrary provisions; Government may set capacity conditions.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "Renewable energy or cogeneration production facility, including wind turbines.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "Contrary provisions and delegated capacity conditions may apply.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Article 7.1/2.1. Societal interest is not a permit, waiver or automatic expropriation authority.",
  "Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."
 ]
}
```

### flemish-energy-decree-2009 p-39cfa0c7d54093ad31ab2522 (context)

```text
De distributienetbeheerders of hun werkmaatschappij stellen jaarlijks gezamenlijk een actieplan op voor het komende jaar over het voorkomen, detecteren en vaststellen van energiefraude en bezorgen dat aan de minister voor 30 november.
De distributienetbeheerders stellen jaarlijks een rapport op over het afgelopen jaar over het voorkomen, detecteren en vaststellen van energiefraude en bezorgen dat aan de minister voor 1 mei.
```

### flemish-energy-decree-2009 p-cfc7bc71d6f26e9d4a2a057a (cited)

```text
Onverminderd enige andersluidende bepaling worden de bouw en de aanleg, met inbegrip van de bijbehorende infrastructuur, van productie installaties voor warmtekrachtkoppeling en hernieuwbare energie, in ieder geval windturbines, beschouwd als zijnde van maatschappelijk belang. De Vlaamse Regering kan nadere voorwaarden vastleggen waaraan het vermogen van een dergelijke productie-installatie moet voldoen om als van maatschappelijk belang zijnde te worden beschouwd.
```

### flemish-energy-decree-2009 p-553a7ed8152b28d177ff3e60 (context)

```text
De Vlaamse Regering kan de medewerking van de gemeenten en de openbare centra voor maatschappelijk welzijn opleggen voor taken die door of krachtens dit decreet aan de energiehuizen zijn opgedragen. De Vlaamse Regering bepaalt de vorm waarin die medewerking bestaat.
```

## lk-e6e9eb9e-04fc-41eb-96ba-79548482bd24

- inputSha256: `0a82d2c9ac3bc3900d3be795a2f066fd65f9f4bbe802053a60ad08dc128b8ee1`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-e6e9eb9e-04fc-41eb-96ba-79548482bd24",
 "kind": "reference",
 "title": "Energy data platform categories and affected construction actors",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4819b631-7f3c-4896-8dbc-69b6f477665c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-fff24569c72a9cdd62ed5752",
   "versionId": "1443382",
   "versionStart": "2022-03-21",
   "versionEnd": "",
   "quote": "§ 2. Volgende categorieën van persoonsgegevens worden verwerkt in het energiedataplatform:"
  },
  {
   "id": "e2",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-fff24569c72a9cdd62ed5752",
   "versionId": "1443382",
   "versionStart": "2022-03-21",
   "versionEnd": "",
   "quote": "1° identificatiegegevens van het gebouw of de gebouweenheid;"
  },
  {
   "id": "e3",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-fff24569c72a9cdd62ed5752",
   "versionId": "1443382",
   "versionStart": "2022-03-21",
   "versionEnd": "",
   "quote": "2° woningkenmerken;"
  },
  {
   "id": "e4",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-fff24569c72a9cdd62ed5752",
   "versionId": "1443382",
   "versionStart": "2022-03-21",
   "versionEnd": "",
   "quote": "3° premiegegevens."
  },
  {
   "id": "e5",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-fff24569c72a9cdd62ed5752",
   "versionId": "1443382",
   "versionStart": "2022-03-21",
   "versionEnd": "",
   "quote": "Het VEKA is verantwoordelijk voor de verwerking van de gegevens."
  },
  {
   "id": "e6",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-fff24569c72a9cdd62ed5752",
   "versionId": "1443382",
   "versionStart": "2022-03-21",
   "versionEnd": "",
   "quote": "De betrokkenen bij de verwerking van persoonsgegevens in het energiedataplatform zijn:"
  },
  {
   "id": "e7",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-fff24569c72a9cdd62ed5752",
   "versionId": "1443382",
   "versionStart": "2022-03-21",
   "versionEnd": "",
   "quote": "1° de houder van een zakelijk recht op het gebouw;"
  },
  {
   "id": "e8",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-fff24569c72a9cdd62ed5752",
   "versionId": "1443382",
   "versionStart": "2022-03-21",
   "versionEnd": "",
   "quote": "2° de bewoner of gebruiker van het gebouw;"
  },
  {
   "id": "e9",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-fff24569c72a9cdd62ed5752",
   "versionId": "1443382",
   "versionStart": "2022-03-21",
   "versionEnd": "",
   "quote": "3° de architect, de aannemer, de installateur, betrokken bij het bouwproces;"
  },
  {
   "id": "e10",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-fff24569c72a9cdd62ed5752",
   "versionId": "1443382",
   "versionStart": "2022-03-21",
   "versionEnd": "",
   "quote": "4° de deskundige, de adviseur, de expert."
  },
  {
   "id": "e11",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-fff24569c72a9cdd62ed5752",
   "versionId": "1443382",
   "versionStart": "2022-03-21",
   "versionEnd": "",
   "quote": "De Vlaamse Regering bepaalt de voorwaarden voor de toegang, het gebruik en de verkrijging van de verwerkte gegevens. Ze bepaalt ook de algemene organisatorische en technische maatregelen die genomen moeten worden om de kwaliteit, de vertrouwelijkheid en de veiligheid van de gegevens te garanderen."
  }
 ],
 "actor": {
  "text": "VEKA and Flemish Government",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4",
   "e5",
   "e6",
   "e7",
   "e8",
   "e9",
   "e10",
   "e11"
  ]
 },
 "action": {
  "text": "Process building identification, housing characteristics and premium data in energy data platform; VEKA responsible for processing; Government determines access, use and acquisition conditions and security measures.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4",
   "e5",
   "e6",
   "e7",
   "e8",
   "e9",
   "e10",
   "e11"
  ]
 },
 "conditions": [
  {
   "text": "Affected persons include real-right holders, occupants/users, architect, contractor, installer and involved experts/advisers.",
   "evidenceIds": [
    "e1",
    "e2",
    "e3",
    "e4",
    "e5",
    "e6",
    "e7",
    "e8",
    "e9",
    "e10",
    "e11"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Article 12.7.1 §2. Inclusion as data subject does not confer contractor access; verify legal basis and implementing measures.",
  "Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."
 ]
}
```

### flemish-energy-decree-2009 p-4950db1090c4ccea0d54718a (context)

```text
§ 1. De Vlaamse Regering regelt de uitbouw en het beheer van een gecentraliseerde databank, hierna het energiedataplatform te noemen. De databank heeft de volgende doelstellingen:
1° de voorbereiding van het Vlaamse energie- en klimaatbeleid ondersteunen en dat beleid monitoren en evalueren;
2° het energierapport uitwerken;
3° aan de rapporteringsvereisten inzake energie en klimaat voldoen die in de federale, gewestelijke en Europese regelgeving zijn opgenomen;
4° de Vlaamse en Europese doelstellingen inzake energie- en klimaatbeleid opvolgen;
5° data ter beschikking stellen voor energie- en klimaatmodellen, scenarioberekeningen en geografische toepassingen;
6° data ter beschikking stellen voor communicatie en sensibilisering;
7° data voor beleidsmatig wetenschappelijk onderzoek rond energie en klimaat aanleveren;
8° informatievragen van derden rond energie en klimaat beantwoorden.
```

### flemish-energy-decree-2009 p-fff24569c72a9cdd62ed5752 (cited)

```text
§ 2. Volgende categorieën van persoonsgegevens worden verwerkt in het energiedataplatform:
1° identificatiegegevens van het gebouw of de gebouweenheid;
2° woningkenmerken;
3° premiegegevens.
Het VEKA is verantwoordelijk voor de verwerking van de gegevens.
De betrokkenen bij de verwerking van persoonsgegevens in het energiedataplatform zijn:
1° de houder van een zakelijk recht op het gebouw;
2° de bewoner of gebruiker van het gebouw;
3° de architect, de aannemer, de installateur, betrokken bij het bouwproces;
4° de deskundige, de adviseur, de expert.
De Vlaamse Regering bepaalt de voorwaarden voor de toegang, het gebruik en de verkrijging van de verwerkte gegevens. Ze bepaalt ook de algemene organisatorische en technische maatregelen die genomen moeten worden om de kwaliteit, de vertrouwelijkheid en de veiligheid van de gegevens te garanderen.
```

### flemish-energy-decree-2009 p-ea7b3a4ea41623711cbfda3d (context)

```text
§ 3. Het VEKA kan in het kader van statistische en wetenschappelijke doeleinden geanonimiseerde gegevens uit het energiedataplatform ter beschikking stellen van belanghebbende instanties. Het VEKA bepaalt onder welke voorwaarden die gegevens mogen worden gebruikt.
```

