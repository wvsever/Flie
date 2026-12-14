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
  "seconds": 7.5,
  "detail": "run by the remote factory executor at 9b457fa190e0e285972cdcab78df8d8d5d1f8178"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 2.3,
  "detail": "run by the remote factory executor at 9b457fa190e0e285972cdcab78df8d8d5d1f8178"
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

## lk-05d995b0-6c8c-4c1a-85bf-cb99f9e58964

- inputSha256: `ebf231ba3e4e6b67525c5ddecfb760058beabfa2bc1476ec81c23485937dcaa1`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-05d995b0-6c8c-4c1a-85bf-cb99f9e58964",
 "kind": "deadline",
 "title": "Flemish certificate database publication and personal-data retention",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4819b631-7f3c-4896-8dbc-69b6f477665c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-e3eaad15925407f74be605a1",
   "versionId": "1540847",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "Jaarlijks wordt door de Vlaamse Nutsregulator uiterlijk op 31 januari het aantal groenestroomcertificaten en warmte-krachtcertificaten dat gedurende het vorige kalenderjaar aan rechtspersonen is toegekend, actief openbaar gemaakt."
  },
  {
   "id": "e2",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-e3eaad15925407f74be605a1",
   "versionId": "1540847",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "De Vlaamse Nutsregulator is de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming."
  },
  {
   "id": "e3",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-e3eaad15925407f74be605a1",
   "versionId": "1540847",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "De persoonsgegevens die in het kader van het toekennen van groenestroomcertificaten of warmte-krachtcertificaten worden verwerkt, worden bewaard tot één jaar na het verstrijken van de periode waarin de groenestroomcertificaten of warmte-krachtcertificaten geldig zijn als bedoeld in artikel 7.1.5."
  }
 ],
 "actor": {
  "text": "Flemish Utilities Regulator as controller for the certificate database.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Article 7.1.4 requires annual public disclosure by 31 January of certificates awarded to legal persons in the previous calendar year. Personal data processed for certificate awards are retained until one year after the relevant certificate validity period expires.",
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
   "text": "Annual disclosure by 31 January; personal-data retention until one year after validity expiry.",
   "evidenceIds": [
    "e1",
    "e3"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "P1-011 package rq-f2ece3b5471b70290ab4e27ed2907510; archived Codex versions beginning 21 March 2026. Verify authentic current version and date conditions.",
  "Disclosure relates to legal persons and the statutory list of fields. Retention rule applies to the regulator's certificate processing, not Flie customer records.",
  "Independent review required. No executable rule; empty collections do not imply absence."
 ]
}
```

### flemish-energy-decree-2009 p-73c4159b553688da0b29791b (context)

```text
§ 2. In afwijking van paragraaf 1 is de aanleg en het beheer van volgende privédistributienetten toegelaten :
1° privédistributienetten waarbij de distributie van elektriciteit of aardgas een inherent en ondergeschikt karakter heeft ten opzichte van het geheel van diensten die door de beheerder van het privédistributienet aan de achterliggende afnemer worden geleverd, zoals bij garageverhuur, bij verhuur van een studentenkamer, een verblijfplaats in een recreatie- of vakantiepark, een kamer in een rusthuis, de terbeschikkingstelling van een standplaats bij markten, evenementen en kermissen;
2° laadpunten voor voertuigen.
Een privédistributienet kan een openbare weg, waterloop, treinspoor of ander openbaar domein alleen kruisen als hiertoe toestemming van de distributienetbeheerder verkregen is. De netbeheerder beslist over de toestemming binnen een termijn van zestig dagen na ontvangst van de aanvraag. Als de netbeheerder oordeelt dat de toetsing van de aanvraag aan de voorwaarden uit dit hoofdstuk moeilijk tijdig uit te voeren is, dan deelt de netbeheerder aan de aanvrager mee dat de termijn van zestig dagen verlengd wordt tot een termijn van negentig dagen. De verlengingsbeslissing vermeldt de reden of de redenen voor het uitstel.
Als door de aanleg van een privédistributienet het openbaar domein of een gemeenteweg moet worden doorkruist, zijn de procedure en de voorwaarden, vermeld in artikel 4.1.27 en artikel 4.1.28, van overeenkomstige toepassing. De procedure kan door de beheerder van het privédistributienet pas worden aangevat als de toelating van de distributienetbeheerder, vermeld in het tweede lid, verworven is.
```

### flemish-energy-decree-2009 p-e3eaad15925407f74be605a1 (cited)

```text
De door de Vlaamse Nutsregulator toegekende groenestroom-certificaten en warmtekrachtcertificaten worden geregistreerd in een centrale databank. De Vlaamse Regering bepaalt de specificaties die per certificaat in de centrale databank moeten worden vermeld.
Voor de uitvoering van zijn taken heeft het VEKA lees- en schrijfrecht in die centrale databank.
De netbeheerders en de transmissienetbeheerder hebben lees- en schrijfrecht in die centrale databank, wat betreft de uitvoering van de taken die hen door of krachtens artikel 7.1.3 zijn opgedragen.
Jaarlijks wordt door de Vlaamse Nutsregulator uiterlijk op 31 januari het aantal groenestroomcertificaten en warmte-krachtcertificaten dat gedurende het vorige kalenderjaar aan rechtspersonen is toegekend, actief openbaar gemaakt. De voormelde openbaar- making bevat al de volgende elementen per rechtspersoon:
1° het ondernemingsnummer, vermeld in artikel III.17 van het Wetboek van economisch recht, van de certificaatgerechtigde en ook de naam, het postnummer, de gemeente en het land die aan dat ondernemingsnummer of vergelijk- baar identificatienummer gekoppeld zijn;
2° het adres van de productie-installatie waar de certificaten terechtkomen, op basis van het postnummer van het vestigingsnummer of de andere lokalisatieparameter in het dossierbehandelingssysteem;
3° per productie-installatie en per ondernemingsnummer: het vermogen en de datum van indienstname, de technologie, het aantal groenestroomcertificaten en warmte-krachtcertificaten dat per jaar gedurende de vorige tien jaar is toe- gekend, en de minimumsteunwaarde ervan, vermeld in artikel 7.1.6 en 7.1.7 van dit decreet.
De Vlaamse Nutsregulator kan voor de unieke identificatie van de gebruikers van de databank het ondernemingsnummer, het rijksregisternummer of het vreemdelingennummer opvragen en gebruiken.
De databank dient voor het verwerken en opvolgen van de aanvraag, de behandeling, de toekenning, de verhandeling, de vernietiging en de inlevering van groenestroomcertificaten en warmte-krachtcertificaten, alsook voor de handhaving van de certificatenverplichtingen, de verkoop van elektriciteit als groene stroom, en voor controle en transparantie van de certificatenmarkt, en de rapportering en controle van andere verplichtingen die door of krachtens titel V en VII van dit decreet worden ingesteld.
De Vlaamse Nutsregulator is de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming.
De persoonsgegevens die in het kader van het toekennen van groenestroomcertificaten of warmte-krachtcertificaten worden verwerkt, worden bewaard tot één jaar na het verstrijken van de periode waarin de groenestroomcertificaten of warmte-krachtcertificaten geldig zijn als bedoeld in artikel 7.1.5.
```

### flemish-energy-decree-2009 p-b43722a93b1a28ac88a30bc2 (context)

```text
§ 1. Iedere persoon die in het jaar n-1 als toegangshouder geregistreerd stond in het toegangsregister van een elektriciteitsdistributienetbeheerder, een beheerder van een gesloten distributienet de beheerder van het plaatselijk vervoernet van elektriciteit of transmissienetbeheerder, op een afnamepunt in het Vlaamse Gewest, en geen netbeheerder is, is verplicht jaarlijks uiterlijk op 31 oktober van het jaar n, bij de Vlaamse Nutsregulator het aantal groenestroomcertificaten in te dienen dat bepaald wordt met toepassing van § 2 of § 4 in voorkomend geval.
```

## lk-07a7556d-223a-4b79-9d17-0d9b8cb39286

- inputSha256: `495d99ecd14ac5cc29e9ba834c340bbad7d49769856d8ec6581d83d0c240d3da`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-07a7556d-223a-4b79-9d17-0d9b8cb39286",
 "kind": "deadline",
 "title": "Flemish rooftop PV monitoring personal-data retention exception",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4819b631-7f3c-4896-8dbc-69b6f477665c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-65df673ccc6e6f9118963d39",
   "versionId": "1540854",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "De gegevens, vermeld in paragraaf 2 tot en met 5/1, worden opgenomen in de databank, vermeld in artikel 12.5.1."
  },
  {
   "id": "e2",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-65df673ccc6e6f9118963d39",
   "versionId": "1540854",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "worden de persoonsgegevens, vermeld in paragraaf 5/1, gedurende een periode van tien jaar bewaard."
  }
 ],
 "actor": {
  "text": "VEKA processing the specified categories of monitoring and enforcement personal data.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Article 7.7.3(6) requires data in paragraphs 2 through 5/1 to enter the article 12.5.1 database; by derogation from that article, personal data in paragraph 5/1 are retained for ten years.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [
  {
   "text": "Ten-year retention applies to paragraph 5/1 personal data.",
   "evidenceIds": [
    "e2"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "P1-011 package rq-f2ece3b5471b70290ab4e27ed2907510; archived Codex versions beginning 21 March 2026, as indexed. Verify authentic, current version and special implementing provisions.",
  "Not a general contractor or Flie data-retention rule. Read paragraph 5/1 and article 12.5.1; verify lawful basis, controller and precise retention trigger.",
  "Independent review required. No executable rule; empty collections do not imply absence."
 ]
}
```

### flemish-energy-decree-2009 p-001705590680ba886ce2c417 (context)

```text
§5. Op eenvoudig verzoek krijgt het VEKA voor de toepassing van de verplichting, vermeld in paragraaf 1, van het kadaster en de bewaarder der hypotheken, elk voor het eigen ambtsgebied, kosteloos toegang tot de documenten betreffende de eigendom en het gebruik van gebouwen of een kosteloze kopie daarvan.
§5/1. Het VEKA kan voor de uitvoering van zijn taken in het kader van de monitoring, opvolging en handhaving van de verplichtingen, vermeld in paragraaf 1, de volgende persoonsgegevens of categorieën van persoonsgegevens opvragen en verwerken:
1° de authentieke aktes over de eigendom en het gebruik van gebouwen, vermeld in paragraaf 1;
2° de omgevingsvergunningen voor sloop of de omgevingsvergunningen met betrekking tot de plaatsing van installaties om te voldoen aan de verplichting, vermeld in paragraaf 1;
3° de gegevens over een beroep bij een administratief rechtscollege betreffende de omgevingsvergunningen, vermeld in punt 2°;
4° de gegevens over faillissementsprocedures of de gerechtelijke reorganisatie van de eigenaars, erfpachters of opstalhouders van gebouwen, vermeld in paragraaf 1.
```

### flemish-energy-decree-2009 p-65df673ccc6e6f9118963d39 (cited)

```text
§6. De gegevens, vermeld in paragraaf 2 tot en met 5/1, worden opgenomen in de databank, vermeld in artikel 12.5.1.
In afwijking van artikel 12.5.1, §4, eerste lid, worden de persoonsgegevens, vermeld in paragraaf 5/1, gedurende een periode van tien jaar bewaard.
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

## lk-46c308a1-b8d6-4ebc-825b-71242b803a1a

- inputSha256: `93627018cc6b6c624150b18600add014cf453bf0a4a272e90d082d281dee4f96`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-46c308a1-b8d6-4ebc-825b-71242b803a1a",
 "kind": "financial",
 "title": "Flemish green electricity quota consumption reductions",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4819b631-7f3c-4896-8dbc-69b6f477665c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-883643dd6a8a7fb2e7bd4929",
   "versionId": "1540849",
   "versionStart": "2026-03-21",
   "versionEnd": "2027-10-31",
   "quote": "§ 3. In afwijking van paragraaf 2 wordt Ev vanaf 31 maart 2017 verminderd met de volgende hoeveelheden:"
  },
  {
   "id": "e2",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-883643dd6a8a7fb2e7bd4929",
   "versionId": "1540849",
   "versionStart": "2026-03-21",
   "versionEnd": "2027-10-31",
   "quote": "1° voor de afname tussen 1000 MWh en 20.000 MWh elektriciteit in het jaar n-1 op een bepaald afnamepunt, 47% van die afnameschijf, uitgedrukt in MWh, naar rato van de hoeveelheid elektriciteit die werd afgenomen op het afnamepunt gedurende de periode in het jaar n-1 waarin de betrokken persoon toegangshouder was. Die vermindering geldt alleen voor bedrijfsvestigingen waarvan de hoofdactiviteit behoort tot NACE-BEL 2025 RSZ-code 05 tot en met 33 (industrie en winning van delfstoffen), RSZ-code 46391, RSZ-code 52100 of RSZ-code 52241 en geldt enkel voor bedrijfsvestigingen waarvan hogervermelde RSZ-codes op 31 december van het afnamejaar door de toegangshouder in het toegangsregister zijn geregistreerd. Hiertoe dient de afnemer de betreffende RSZ-code mee te delen aan zijn toegangshouder;"
  },
  {
   "id": "e3",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-883643dd6a8a7fb2e7bd4929",
   "versionId": "1540849",
   "versionStart": "2026-03-21",
   "versionEnd": "2027-10-31",
   "quote": "2° voor de afname tussen 20.000 MWh en 100.000 MWh elektriciteit in het jaar n-1 op een bepaald afnamepunt, 80% van die afnameschijf, uitgedrukt in MWh, naar rato van de hoeveelheid elektriciteit die werd afgenomen op het afnamepunt gedurende de periode in het jaar n-1 waarin de betrokken persoon toegangshouder was;"
  },
  {
   "id": "e4",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-883643dd6a8a7fb2e7bd4929",
   "versionId": "1540849",
   "versionStart": "2026-03-21",
   "versionEnd": "2027-10-31",
   "quote": "3° voor de afname tussen 100.000 MWh en 250.000 MWh elektriciteit in het jaar n-1 op een bepaald afnamepunt, 80% van die afnameschijf, uitgedrukt in MWh, naar rato van de hoeveelheid elektriciteit die werd afgenomen op het afnamepunt gedurende de periode in het jaar n-1 waarin de betrokken persoon toegangshouder was;"
  },
  {
   "id": "e5",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-883643dd6a8a7fb2e7bd4929",
   "versionId": "1540849",
   "versionStart": "2026-03-21",
   "versionEnd": "2027-10-31",
   "quote": "4° voor de afname boven 250.000 MWh elektriciteit in het jaar n-1 op een bepaald afnamepunt, 98% van die afnameschijf, uitgedrukt in MWh, naar rato van de hoeveelheid elektriciteit die werd afgenomen op het afnamepunt gedurende de periode in het jaar n-1 waarin de betrokken persoon toegangshouder was;"
  },
  {
   "id": "e6",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-883643dd6a8a7fb2e7bd4929",
   "versionId": "1540849",
   "versionStart": "2026-03-21",
   "versionEnd": "2027-10-31",
   "quote": "5° de hoeveelheid elektriciteit waarvoor grote verbruikers of gegroepeerde verbruikers met een totaal verbruik van meer dan 5 GWh in naam van de certificaatplichtige groenestroomcertificaten hebben ingediend."
  },
  {
   "id": "e7",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-883643dd6a8a7fb2e7bd4929",
   "versionId": "1540849",
   "versionStart": "2026-03-21",
   "versionEnd": "2027-10-31",
   "quote": "De modaliteiten en de te volgen procedure voor de indiening van de groenestroomcertificaten door grote verbruikers of gegroepeerde verbruikers zullen worden bepaald door de Vlaamse Regering."
  },
  {
   "id": "e8",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-883643dd6a8a7fb2e7bd4929",
   "versionId": "1540849",
   "versionStart": "2026-03-21",
   "versionEnd": "2027-10-31",
   "quote": "Het geheel van afnamepunten van afnemers op een op 1 juli 2011 bestaand net dat voldoet aan de criteria van artikel 1.1.3, 56°/2, wordt als één afnamepunt beschouwd."
  },
  {
   "id": "e9",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-883643dd6a8a7fb2e7bd4929",
   "versionId": "1540849",
   "versionStart": "2026-03-21",
   "versionEnd": "2027-10-31",
   "quote": "Het geheel van afnamepunten van afnemers van een na 1 juli 2011 aangelegd net dat voldoet aan de criteria van artikel 1.1.3, 56°/2, wordt als één afnamepunt beschouwd, voor zover het gesloten distributienet is aangesloten op het transmissienet of het plaatselijk vervoersnet van elektriciteit."
  },
  {
   "id": "e10",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-883643dd6a8a7fb2e7bd4929",
   "versionId": "1540849",
   "versionStart": "2026-03-21",
   "versionEnd": "2027-10-31",
   "quote": "In afwijking van het derde en vierde lid wordt het geheel van afnemers die instaan voor het verzorgen van openbaar vervoer niet als één afnamepunt beschouwd."
  }
 ],
 "actor": {
  "text": "Certificate-liable access holder calculating Ev for eligible offtake points.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Article 7.1.10(3) provides reductions of 47% for the 1,000–20,000 MWh slice only for specified main-activity NACE-BEL 2025 RSZ codes and year-end registration, 80% for each 20,000–100,000 and 100,000–250,000 MWh slice, and 98% above 250,000 MWh. It also excludes specified quantities for which large or grouped consumers above 5 GWh submitted certificates on behalf of the liable party.",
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
   "e10"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "P1-011 package rq-f2ece3b5471b70290ab4e27ed2907510; archived Codex versions beginning 21 March 2026. Verify authentic current version and date conditions.",
  "Reductions adjust Ev, not electricity invoices. Apply pro-rata registered-access-holder periods, sector code and registration requirements and closed-network aggregation exceptions. Construction NACE is not automatically eligible for the first slice.",
  "Independent review required. No executable rule; empty collections do not imply absence."
 ]
}
```

### flemish-energy-decree-2009 p-d030e7d678baa89435ee3b0e (context)

```text
1° 0,14 in 2013;
2° 0,155 in 2014;
3° 0,168 in 2015;
4° 0,18 in 2016;
5° 0,23 in 2017;
6° 0,205 in 2018;
7° 0,215 in 2019 tot 2023;
8° 0,18 in 2024;
9° 0,11 in 2025;
10° 0,11 in 2026;
11° 0,11 in 2027;
12° 0,11 in 2028;
13° 0,10 in 2029;
14° 0,09 in 2030;
15° 0,08 in 2031 en daarna.
Wanneer een bandingfactor wordt vastgelegd voor een installatie voor de productie van groene stroom met een nominaal elektrisch vermogen van meer dan 20 MW, wordt het aantal in te dienen groenestroomcertificaten geëvalueerd en eventueel verhoogd door de Vlaamse Regering.
De Vlaamse Regering stelt ook voor elk jaar een bruto binnenlandse groenestroomproductie voorop en legt indicatieve subdoelstellingen per hernieuwbare energiebron vast die erop gericht zijn de vooropgestelde bruto binnenlandse groenestroomproductie te bereiken.
```

### flemish-energy-decree-2009 p-883643dd6a8a7fb2e7bd4929 (cited)

```text
§ 3. In afwijking van paragraaf 2 wordt Ev vanaf 31 maart 2017 verminderd met de volgende hoeveelheden:
1° voor de afname tussen 1000 MWh en 20.000 MWh elektriciteit in het jaar n-1 op een bepaald afnamepunt, 47% van die afnameschijf, uitgedrukt in MWh, naar rato van de hoeveelheid elektriciteit die werd afgenomen op het afnamepunt gedurende de periode in het jaar n-1 waarin de betrokken persoon toegangshouder was. Die vermindering geldt alleen voor bedrijfsvestigingen waarvan de hoofdactiviteit behoort tot NACE-BEL 2025 RSZ-code 05 tot en met 33 (industrie en winning van delfstoffen), RSZ-code 46391, RSZ-code 52100 of RSZ-code 52241 en geldt enkel voor bedrijfsvestigingen waarvan hogervermelde RSZ-codes op 31 december van het afnamejaar door de toegangshouder in het toegangsregister zijn geregistreerd. Hiertoe dient de afnemer de betreffende RSZ-code mee te delen aan zijn toegangshouder;
2° voor de afname tussen 20.000 MWh en 100.000 MWh elektriciteit in het jaar n-1 op een bepaald afnamepunt, 80% van die afnameschijf, uitgedrukt in MWh, naar rato van de hoeveelheid elektriciteit die werd afgenomen op het afnamepunt gedurende de periode in het jaar n-1 waarin de betrokken persoon toegangshouder was;
3° voor de afname tussen 100.000 MWh en 250.000 MWh elektriciteit in het jaar n-1 op een bepaald afnamepunt, 80% van die afnameschijf, uitgedrukt in MWh, naar rato van de hoeveelheid elektriciteit die werd afgenomen op het afnamepunt gedurende de periode in het jaar n-1 waarin de betrokken persoon toegangshouder was;
4° voor de afname boven 250.000 MWh elektriciteit in het jaar n-1 op een bepaald afnamepunt, 98% van die afnameschijf, uitgedrukt in MWh, naar rato van de hoeveelheid elektriciteit die werd afgenomen op het afnamepunt gedurende de periode in het jaar n-1 waarin de betrokken persoon toegangshouder was;
5° de hoeveelheid elektriciteit waarvoor grote verbruikers of gegroepeerde verbruikers met een totaal verbruik van meer dan 5 GWh in naam van de certificaatplichtige groenestroomcertificaten hebben ingediend.
De modaliteiten en de te volgen procedure voor de indiening van de groenestroomcertificaten door grote verbruikers of gegroepeerde verbruikers zullen worden bepaald door de Vlaamse Regering.
Het geheel van afnamepunten van afnemers op een op 1 juli 2011 bestaand net dat voldoet aan de criteria van artikel 1.1.3, 56°/2, wordt als één afnamepunt beschouwd.
Het geheel van afnamepunten van afnemers van een na 1 juli 2011 aangelegd net dat voldoet aan de criteria van artikel 1.1.3, 56°/2, wordt als één afnamepunt beschouwd, voor zover het gesloten distributienet is aangesloten op het transmissienet of het plaatselijk vervoersnet van elektriciteit.
In afwijking van het derde en vierde lid wordt het geheel van afnemers die instaan voor het verzorgen van openbaar vervoer niet als één afnamepunt beschouwd.
§ 3/1. In afwijking van paragraaf 2 wordt voor de afnamepunten van stationaire elektriciteitsopslagfaciliteiten die rechtstreeks op het elektriciteitsdistributienet, het plaatselijk vervoernet van elektriciteit of het transmissienet zijn aangesloten en voor zover deze elektriciteitsopslagfaciliteit als enige aangesloten is op dit toegangspunt, de factor Ev, vermeld in paragraaf 2, verminderd met 100% van de hoeveelheid elektriciteit die in n-1 werd afgenomen op het afnamepunt van de betrokken elektriciteitsopslagfaciliteiten en die via het toegangspunt van de betrokken elektriciteitsopslagfaciliteiten gedurende de periode in het jaar n-1 waarvan de certificaatplichtige, vermeld in paragraaf 1, toegangshouder was, terug werd geïnjecteerd in het net.
```

### flemish-energy-decree-2009 p-1b9bf07febef307ac233e18d (context)

```text
§ 4. Het VEKA legt hoogstens eenmaal per twaalf maanden een evaluatie van de quota- en productiedoelstellingen, vermeld in § 2, voor aan de Vlaamse Regering indien :
1° het aantal beschikbare certificaten minder dan 105 % of meer dan 125 % bedraagt van het aantal voor te leggen certificaten;
2° de verhouding tussen het aantal toegekende voor de certificatenverplichting aanvaardbare certificaten en de totale bruto geproduceerde groene stroom meer dan 5 % afwijkt van de verhouding bij de vorige evaluatie;
3° de werkelijke productie per hernieuwbare energiebron meer dan 10 % afwijkt van de subdoelstellingen per hernieuwbare energiebron, vermeld in § 2. In dat geval wordt tevens geëvalueerd welke de oorzaken zijn van die afwijkingen en worden remediërende maatregelen of bijsturing van de subdoelstellingen voorgesteld.
De resultaten van de evaluatie worden door het VEKA publiek gemaakt.
Indien uit deze evaluatie blijkt dat een verwachte daling van het bruto binnenlands elektriciteitsverbruik groter zal zijn dan de verplichte stijging van de doelstelling, vermeld in § 2, doet de Vlaamse Regering een voorstel om de doelstellingen, vermeld in § 2 te verhogen.
Indien Europese verplichtingen aanleiding geven tot een met de in § 2 vermelde doelstellingen niet haalbaar aandeel groene stroom, doet de Vlaamse Regering een voorstel om de doelstellingen, vermeld in § 2, te verhogen.
Indien de Vlaamse Regering certificaten aanvaardt voor groene stroom die niet is geproduceerd in het Vlaamse Gewest, doet de Vlaamse Regering een voorstel om de doelstellingen, vermeld in § 2, te verhogen.
```

## lk-5c0db9eb-6ef6-48bd-85d3-012799bd2550

- inputSha256: `3a100c70fa0cda3776baafcc719590ebaf5fd62b204e4c0fa89ef9f9972d2c0e`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-5c0db9eb-6ef6-48bd-85d3-012799bd2550",
 "kind": "deadline",
 "title": "Flemish cogeneration certificate submission deadline",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4819b631-7f3c-4896-8dbc-69b6f477665c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-e21e2ce9d5e5c222a032ef91",
   "versionId": "1540850",
   "versionStart": "2026-03-21",
   "versionEnd": "2027-10-31",
   "quote": "Iedere persoon die in het jaar n-1 geregistreerd stond als toegangshouder in het toegangsregister van een elektriciteitsdistributienetbeheerder, een beheerder van een gesloten distributienet, de beheerder van het plaatselijk vervoernet van elektriciteit of transmissienetbeheerder, op een afnamepunt in het Vlaamse Gewest, en geen netbeheerder is"
  },
  {
   "id": "e2",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-e21e2ce9d5e5c222a032ef91",
   "versionId": "1540850",
   "versionStart": "2026-03-21",
   "versionEnd": "2027-10-31",
   "quote": "is verplicht jaarlijks, uiterlijk op 31 oktober van het jaar n, bij de Vlaamse Nutsregulator het aantal warmtekrachtcertificaten in te dienen dat bepaald wordt met toepassing van § 2."
  }
 ],
 "actor": {
  "text": "Non-network-operator registered as access holder in year n-1 at a Flemish offtake point in one of the specified network registers.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Article 7.1.11(1) requires annual submission of the applicable number of cogeneration certificates to the Flemish Utilities Regulator by 31 October of year n.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [
  {
   "text": "31 October of year n; prior-year access holder status.",
   "evidenceIds": [
    "e1",
    "e2"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "P1-011 package rq-f2ece3b5471b70290ab4e27ed2907510; archived Codex versions beginning 21 March 2026. Verify authentic current version and date conditions.",
  "Indexed version 1540850 ends 31 October 2027. Do not equate this with the green electricity certificate obligation; verify applicable quotas and subsequent version.",
  "Independent review required. No executable rule; empty collections do not imply absence."
 ]
}
```

### flemish-energy-decree-2009 p-1b9bf07febef307ac233e18d (context)

```text
§ 4. Het VEKA legt hoogstens eenmaal per twaalf maanden een evaluatie van de quota- en productiedoelstellingen, vermeld in § 2, voor aan de Vlaamse Regering indien :
1° het aantal beschikbare certificaten minder dan 105 % of meer dan 125 % bedraagt van het aantal voor te leggen certificaten;
2° de verhouding tussen het aantal toegekende voor de certificatenverplichting aanvaardbare certificaten en de totale bruto geproduceerde groene stroom meer dan 5 % afwijkt van de verhouding bij de vorige evaluatie;
3° de werkelijke productie per hernieuwbare energiebron meer dan 10 % afwijkt van de subdoelstellingen per hernieuwbare energiebron, vermeld in § 2. In dat geval wordt tevens geëvalueerd welke de oorzaken zijn van die afwijkingen en worden remediërende maatregelen of bijsturing van de subdoelstellingen voorgesteld.
De resultaten van de evaluatie worden door het VEKA publiek gemaakt.
Indien uit deze evaluatie blijkt dat een verwachte daling van het bruto binnenlands elektriciteitsverbruik groter zal zijn dan de verplichte stijging van de doelstelling, vermeld in § 2, doet de Vlaamse Regering een voorstel om de doelstellingen, vermeld in § 2 te verhogen.
Indien Europese verplichtingen aanleiding geven tot een met de in § 2 vermelde doelstellingen niet haalbaar aandeel groene stroom, doet de Vlaamse Regering een voorstel om de doelstellingen, vermeld in § 2, te verhogen.
Indien de Vlaamse Regering certificaten aanvaardt voor groene stroom die niet is geproduceerd in het Vlaamse Gewest, doet de Vlaamse Regering een voorstel om de doelstellingen, vermeld in § 2, te verhogen.
```

### flemish-energy-decree-2009 p-e21e2ce9d5e5c222a032ef91 (cited)

```text
§ 1. Iedere persoon die in het jaar n-1 geregistreerd stond als toegangshouder in het toegangsregister van een elektriciteitsdistributienetbeheerder, een beheerder van een gesloten distributienet, de beheerder van het plaatselijk vervoernet van elektriciteit of transmissienetbeheerder, op een afnamepunt in het Vlaamse Gewest, en geen netbeheerder is, is verplicht jaarlijks, uiterlijk op 31 oktober van het jaar n, bij de Vlaamse Nutsregulator het aantal warmtekrachtcertificaten in te dienen dat bepaald wordt met toepassing van § 2.
```

### flemish-energy-decree-2009 p-cbfa908e395a77df7fdf3e81 (context)

```text
§ 2. Het aantal warmte-krachtcertificaten dat in een bepaald jaar n moet worden ingediend, wordt vastgesteld met de formule :
Cw = W x Ev, waarbij :
Cw gelijk is aan het aantal in het jaar n in te dienen warmte-krachtcertificaten door een bepaalde toegangshouder; W gelijk is aan :
1° 0,0119 als het jaar n gelijk is aan 2006;
2° 0,0216 als het jaar n gelijk is aan 2007;
3° 0,0296 als het jaar n gelijk is aan 2008;
4° 0,0373 als het jaar n gelijk is aan 2009;
5° 0,0439 als het jaar n gelijk is aan 2010;
6° 0,0490 als het jaar n gelijk is aan 2011;
7° 0,0760 als het jaar n gelijk is aan 2012;
8° 0,086 als het jaar n gelijk is aan 2013;
9° 0,098 als het jaar n gelijk is aan 2014;
10° 0,105 als het jaar n gelijk is aan 2015;
11° 0,112 als het jaar n gelijk is aan 2016;
12° 0,112 als het jaar n gelijk is aan 2017;
13° 0,112 als het jaar n gelijk is aan 2018;
14° 0,112 als het jaar n gelijk is aan 2019 tot en met 2024;
15° 0,14 als het jaar n gelijk is aan 2025 tot en met 2031
Ev gelijk is aan de totale hoeveelheid elektriciteit, uitgedrukt in MWh die in het jaar n-1 afgenomen werd op afnamepunten in het Vlaamse Gewest waarop de betrokken persoon geregistreerd stond als toegangshouder in het toegangsregister van de betrokken elektriciteitsdistributienetbeheerder, beheerder van een gesloten distributienet, beheerder van het plaatselijke vervoernet van elektriciteit of transmissienetbeheerder. Daarbij wordt de afname per afnamepunt beperkt tot de afname tijdens de periode waarin de betrokken persoon geregistreerd stond als toegangshouder.
Wanneer een bandingfactor wordt vastgelegd voor een warmte-krachtinstallatie met een nominaal elektrisch vermogen van meer dan 50 MW, wordt het aantal in te dienen warmte-krachtcertificaten geëvalueerd en eventueel verhoogd door de Vlaamse Regering.
```

## lk-6699f1bd-cc2a-4a46-9015-48be24c1b750

- inputSha256: `e520b43da00a37fa21f17876616bad728adfd06bbaeeff64921bea823d9b8ee5`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-6699f1bd-cc2a-4a46-9015-48be24c1b750",
 "kind": "financial",
 "title": "Flemish cogeneration certificate quota formula in version 1540850",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4819b631-7f3c-4896-8dbc-69b6f477665c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-cbfa908e395a77df7fdf3e81",
   "versionId": "1540850",
   "versionStart": "2026-03-21",
   "versionEnd": "2027-10-31",
   "quote": "§ 2. Het aantal warmte-krachtcertificaten dat in een bepaald jaar n moet worden ingediend, wordt vastgesteld met de formule :"
  },
  {
   "id": "e2",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-cbfa908e395a77df7fdf3e81",
   "versionId": "1540850",
   "versionStart": "2026-03-21",
   "versionEnd": "2027-10-31",
   "quote": "Cw = W x Ev, waarbij :"
  },
  {
   "id": "e3",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-cbfa908e395a77df7fdf3e81",
   "versionId": "1540850",
   "versionStart": "2026-03-21",
   "versionEnd": "2027-10-31",
   "quote": "Cw gelijk is aan het aantal in het jaar n in te dienen warmte-krachtcertificaten door een bepaalde toegangshouder; W gelijk is aan :"
  },
  {
   "id": "e4",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-cbfa908e395a77df7fdf3e81",
   "versionId": "1540850",
   "versionStart": "2026-03-21",
   "versionEnd": "2027-10-31",
   "quote": "15° 0,14 als het jaar n gelijk is aan 2025 tot en met 2031"
  },
  {
   "id": "e5",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-cbfa908e395a77df7fdf3e81",
   "versionId": "1540850",
   "versionStart": "2026-03-21",
   "versionEnd": "2027-10-31",
   "quote": "Ev gelijk is aan de totale hoeveelheid elektriciteit, uitgedrukt in MWh die in het jaar n-1 afgenomen werd op afnamepunten in het Vlaamse Gewest waarop de betrokken persoon geregistreerd stond als toegangshouder in het toegangsregister van de betrokken elektriciteitsdistributienetbeheerder, beheerder van een gesloten distributienet, beheerder van het plaatselijke vervoernet van elektriciteit of transmissienetbeheerder. Daarbij wordt de afname per afnamepunt beperkt tot de afname tijdens de periode waarin de betrokken persoon geregistreerd stond als toegangshouder."
  },
  {
   "id": "e6",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-cbfa908e395a77df7fdf3e81",
   "versionId": "1540850",
   "versionStart": "2026-03-21",
   "versionEnd": "2027-10-31",
   "quote": "Wanneer een bandingfactor wordt vastgelegd voor een warmte-krachtinstallatie met een nominaal elektrisch vermogen van meer dan 50 MW, wordt het aantal in te dienen warmte-krachtcertificaten geëvalueerd en eventueel verhoogd door de Vlaamse Regering."
  }
 ],
 "actor": {
  "text": "Statutory cogeneration certificate-liable access holder.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Article 7.1.11(2) sets Cw = W × Ev, with W = 0.14 for 2025 through 2031 in this archived version, and Ev representing prior-year Flemish electricity offtake in MWh during registered access-holder periods. The version is indexed through 31 October 2027.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4",
   "e5",
   "e6"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "P1-011 package rq-f2ece3b5471b70290ab4e27ed2907510; archived Codex versions beginning 21 March 2026. Verify authentic current version and date conditions.",
  "The coefficient listing does not prove validity through 2031. Review successor version and reductions in paragraphs 2/1 and 2/2; do not confuse with green electricity certificates.",
  "Independent review required. No executable rule; empty collections do not imply absence."
 ]
}
```

### flemish-energy-decree-2009 p-e21e2ce9d5e5c222a032ef91 (context)

```text
§ 1. Iedere persoon die in het jaar n-1 geregistreerd stond als toegangshouder in het toegangsregister van een elektriciteitsdistributienetbeheerder, een beheerder van een gesloten distributienet, de beheerder van het plaatselijk vervoernet van elektriciteit of transmissienetbeheerder, op een afnamepunt in het Vlaamse Gewest, en geen netbeheerder is, is verplicht jaarlijks, uiterlijk op 31 oktober van het jaar n, bij de Vlaamse Nutsregulator het aantal warmtekrachtcertificaten in te dienen dat bepaald wordt met toepassing van § 2.
```

### flemish-energy-decree-2009 p-cbfa908e395a77df7fdf3e81 (cited)

```text
§ 2. Het aantal warmte-krachtcertificaten dat in een bepaald jaar n moet worden ingediend, wordt vastgesteld met de formule :
Cw = W x Ev, waarbij :
Cw gelijk is aan het aantal in het jaar n in te dienen warmte-krachtcertificaten door een bepaalde toegangshouder; W gelijk is aan :
1° 0,0119 als het jaar n gelijk is aan 2006;
2° 0,0216 als het jaar n gelijk is aan 2007;
3° 0,0296 als het jaar n gelijk is aan 2008;
4° 0,0373 als het jaar n gelijk is aan 2009;
5° 0,0439 als het jaar n gelijk is aan 2010;
6° 0,0490 als het jaar n gelijk is aan 2011;
7° 0,0760 als het jaar n gelijk is aan 2012;
8° 0,086 als het jaar n gelijk is aan 2013;
9° 0,098 als het jaar n gelijk is aan 2014;
10° 0,105 als het jaar n gelijk is aan 2015;
11° 0,112 als het jaar n gelijk is aan 2016;
12° 0,112 als het jaar n gelijk is aan 2017;
13° 0,112 als het jaar n gelijk is aan 2018;
14° 0,112 als het jaar n gelijk is aan 2019 tot en met 2024;
15° 0,14 als het jaar n gelijk is aan 2025 tot en met 2031
Ev gelijk is aan de totale hoeveelheid elektriciteit, uitgedrukt in MWh die in het jaar n-1 afgenomen werd op afnamepunten in het Vlaamse Gewest waarop de betrokken persoon geregistreerd stond als toegangshouder in het toegangsregister van de betrokken elektriciteitsdistributienetbeheerder, beheerder van een gesloten distributienet, beheerder van het plaatselijke vervoernet van elektriciteit of transmissienetbeheerder. Daarbij wordt de afname per afnamepunt beperkt tot de afname tijdens de periode waarin de betrokken persoon geregistreerd stond als toegangshouder.
Wanneer een bandingfactor wordt vastgelegd voor een warmte-krachtinstallatie met een nominaal elektrisch vermogen van meer dan 50 MW, wordt het aantal in te dienen warmte-krachtcertificaten geëvalueerd en eventueel verhoogd door de Vlaamse Regering.
```

### flemish-energy-decree-2009 p-4203c9bf685781684bb463ff (context)

```text
§ 2/1. In afwijking van paragraaf 2 wordt Ev vanaf 31 maart 2017 verminderd met de volgende hoeveelheden:
1° voor de afname tussen 1000 MWh en 5000 MWh elektriciteit in het jaar n-1 op een bepaald afnamepunt, 47% van deze afnameschijf, uitgedrukt in MWh, naar rato van de hoeveelheid elektriciteit die werd afgenomen op het afnamepunt gedurende de periode in het jaar n-1 waarin de betrokken persoon toegangshouder was. De vermindering geldt enkel voor bedrijfsvestigingen waarvan de hoofdactiviteit behoort tot NACE-BEL 2025 RSZ-code 05 tot en met 33 (industrie en winning van delfstoffen), RSZ-code 46391 of RSZ-code 52100 of code 52241;
2° voor de afname tussen 5000 MWh en 20.000 MWh elektriciteit in het jaar n-1 op een bepaald afnamepunt, 47% van deze afnameschijf, uitgedrukt in MWh, naar rato van de hoeveelheid elektriciteit die werd afgenomen op het afnamepunt gedurende de periode in het jaar n-1 waarin de betrokken persoon toegangshouder was. De vermindering geldt enkel voor bedrijfsvestigingen waarvan de hoofdactiviteit behoort tot NACE-BEL 2025 RSZ-code 05 tot en met 33 (industrie en winning van delfstoffen), RSZ-code 46391 of RSZ-code 52100 of RSZ-code 52241;
3° voor de afname tussen 20.000 MWh en 100.000 MWh elektriciteit in het jaar n-1 op een bepaald afnamepunt, 50% van deze afnameschijf, uitgedrukt in MWh, naar rato van de hoeveelheid elektriciteit die werd afgenomen op het afnamepunt gedurende de periode in het jaar n-1 waarin de betrokken persoon toegangshouder was;
4° voor de afname tussen 100.000 MWh en 250.000 MWh elektriciteit in het jaar n-1 op een bepaald afnamepunt, 80% van deze afnameschijf, uitgedrukt in MWh, naar rato van de hoeveelheid elektriciteit die werd afgenomen op het afnamepunt gedurende de periode in het jaar n-1 waarin de betrokken persoon toegangshouder was;
5° voor de afname boven 250.000 MWh elektriciteit in het jaar n-1 op een bepaald afnamepunt, 85% van deze afnameschijf, uitgedrukt in MWh, naar rato van de hoeveelheid elektriciteit die werd afgenomen op het afnamepunt gedurende de periode in het jaar n-1 waarin de betrokken persoon toegangshouder was.
Het geheel van afnamepunten van afnemers op een op 1 juli 2011 bestaand net dat voldoet aan de criteria van artikel 1.1.3, 56° /2, wordt als één afnamepunt beschouwd.
Het geheel van afnamepunten van afnemers van een na 1 juli 2011 aangelegd net dat voldoet aan de criteria van artikel 1.1.3, 56° /2, wordt als één afnamepunt beschouwd, voor zover het gesloten distributienet is aangesloten op het transmissienet of het plaatselijke vervoersnet van elektriciteit.
De vermindering zoals bepaald in punt 1° en 2° van het eerste lid geldt enkel voor bedrijfsvestigingen waarvan de hogervermelde RSZ-codes op 31 december van het afnamejaar door de toegangshouder in het toegangsregister zijn opgenomen. Hiertoe dient de afnemer de betreffende RSZ-code mee te delen aan zijn toegangshouder.
§ 2/2. In afwijking van paragraaf 2 wordt voor de afnamepunten van stationaire elektriciteitsopslagfaciliteiten die rechtstreeks aan het elektriciteitsdistributienet, het plaatselijk vervoernet van elektriciteit of het transmissienet zijn aangesloten en voor zover deze elektriciteitsopslagfaciliteit als enige aangesloten is op dit toegangspunt, de factor Ev, vermeld in paragraaf 2, verminderd met 100% van de hoeveelheid elektriciteit die in n-1 werd afgenomen op het afnamepunt van de betrokken elektriciteitsopslagfaciliteiten en die via het toegangspunt van de betrokken elektriciteitsopslagfaciliteiten gedurende de periode in het jaar n-1 waarvan de certificaatplichtige, vermeld in paragraaf 1, toegangshouder was, terug werd geïnjecteerd in het net.
```

## lk-75045854-28a0-4f66-9c33-e91bba289a40

- inputSha256: `edc77c26d76df2a91ffc54e6194ed119298afb699865a3004037e27aab566b52`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-75045854-28a0-4f66-9c33-e91bba289a40",
 "kind": "obligation",
 "title": "Flemish in-period distribution tariff revision request",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4819b631-7f3c-4896-8dbc-69b6f477665c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-1fc515686d71589290e77db1",
   "versionId": "1540842",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "kan een distributienetbeheerder, voor zover dat strikt noodzakelijk wordt geacht, binnen de reguleringsperiode een gemotiveerde vraag tot herziening van zijn tarieven ter goedkeuring voorleggen aan de Vlaamse Nutsregulator."
  },
  {
   "id": "e2",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-1fc515686d71589290e77db1",
   "versionId": "1540842",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "Het gemotiveerd verzoek tot herziening van de tarieven houdt rekening met de tariefmethodologie, zonder de integriteit van de bestaande tariefstructuur te wijzigen."
  },
  {
   "id": "e3",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-1fc515686d71589290e77db1",
   "versionId": "1540842",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "Het gemotiveerd verzoek tot herziening van de tarieven wordt door de distributienetbeheerder ingediend en door de Vlaamse Nutsregulator behandeld overeenkomstig de geldende procedure, vermeld in paragraaf 3."
  }
 ],
 "actor": {
  "text": "Distribution network operator requesting revision during the regulatory period.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Article 4.1.33(4) permits a reasoned tariff revision request where strictly necessary, taking tariff methodology into account without changing the integrity of the existing tariff structure; paragraph 3 procedure applies. This does not prejudice the regulator's own initiative power.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "P1-011 package rq-f2ece3b5471b70290ab4e27ed2907510; archived Codex versions beginning 21 March 2026. Verify authentic current version and date conditions.",
  "Network operator procedure only. Not a right for customers to change approved distribution tariffs; verify applicable regulatory methodology.",
  "Independent review required. No executable rule; empty collections do not imply absence."
 ]
}
```

### flemish-energy-decree-2009 p-0506af4db383af3b72bca235 (context)

```text
§ 3. De Vlaamse Nutsregulator stelt de indienings- en goedkeuringsprocedure voor de tariefvoorstellen op met akkoord van en in samenspraak met de distributienetbeheerders. Bij gebrek aan een akkoord is de procedure als volgt:
1° de distributienetbeheerder dient binnen dertig dagen op voorstel van de Vlaamse Nutsregulator zijn tariefvoorstel in voor het volgende jaar in de vorm van het rapporteringsmodel dat de Vlaamse Nutsregulator vaststelt overeenkomstig artikel 4.1.32, § 1, 1° ;
2° de distributienetbeheerder bezorgt het tariefvoorstel in één exemplaar met een aangetekende brief aan de Vlaamse Nutsregulator of geeft het af tegen ontvangstbewijs. De distributienetbeheerder bezorgt tegelijk een elektronische versie van het tariefvoorstel dat de Vlaamse Nutsregulator kan bewerken;
3° binnen vijftien dagen na de ontvangst van het tariefvoorstel bevestigt de Vlaamse Nutsregulator aan de distributienetbeheerder met een aangetekende brief of door afgifte tegen ontvangstbewijs, alsook per e-mail, dat het dossier volledig is of bezorgt de distributienetbeheerder een lijst van aanvullende inlichtingen of vragen die de distributienetbeheerder moet verstrekken of beantwoorden. Binnen vijftien dagen na ontvangst van de voormelde lijst, verstrekt de distributienetbeheerder de gevraagde aanvullende inlichtingen, antwoorden en, in voorkomend geval, een aangepast tariefvoorstel met een aangetekende brief of door afgifte tegen ontvangstbewijs, en tegelijk op elektronische wijze aan de Vlaamse Nutsregulator. De onder dit punt vermelde procedure tot bekomen van bijkomende inlichtingen kan herhaald worden indien de Vlaamse Nutsregulator dit nuttig acht;
4° binnen vijftien dagen na ontvangst van het tariefvoorstel, vermeld in punt 2°, of, in voorkomend geval, binnen vijftien dagen na ontvangst van de laatste antwoorden en de laatste aanvullende inlichtingen en, in voorkomend geval, een aangepast tariefvoorstel, van de distributienetbeheerder, vermeld in punt 3°, brengt de Vlaamse Nutsregulator de distributienetbeheerder met een aangetekende brief of door afgifte tegen ontvangstbewijs, en tegelijk op elektronische wijze op de hoogte van zijn ontwerp van beslissing over het tariefvoorstel in kwestie. Ingeval de Vlaamse Nutsregulator in zijn ontwerp beslist tot weigering van het tariefvoorstel geeft de Vlaamse Nutsregulator op gemotiveerde wijze aan welke punten de distributienetbeheerder moet aanpassen overeenkomstig de tariefmethodologie om een beslissing tot goedkeuring van de Vlaamse Nutsregulator te verkrijgen;
5° als de Vlaamse Nutsregulator een ontwerp van beslissing tot weigering van het tariefvoorstel aan de distributienetbeheerder bezorgt, kan de distributienetbeheerder binnen vijftien dagen na ontvangst van dat ontwerp van beslissing zijn bezwaren daarover meedelen aan de Vlaamse Nutsregulator. Die bezwaren worden afgegeven tegen ontvangstbewijs of met een aangetekende brief verzonden aan de Vlaamse Nutsregulator, en tegelijk op elektronische wijze. De distributienetbeheerder kan binnen vijftien dagen na ontvangst van het ontwerp van beslissing tot weigering van het tariefvoorstel, zijn aangepaste tariefvoorstel in één exemplaar met een aangetekende brief of door afgifte met ontvangstbewijs aan de Vlaamse Nutsregulator bezorgen. De distributienetbeheerder bezorgt tegelijk een elektronische kopie aan de Vlaamse Nutsregulator. Binnen vijftien dagen nadat de Vlaamse Nutsregulator het ontwerp van de beslissing over het tariefvoorstel of, in voorkomend geval, binnen vijftien dagen na ontvangst van de bezwaren en in voorkomend geval het aangepaste tariefvoorstel, heeft verzonden, brengt de Vlaamse Nutsregulator de distributienetbeheerder met een aangetekende brief of door afgifte tegen ontvangstbewijs, alsook elektronisch, op de hoogte van zijn beslissing tot goedkeuring of weigering van het in voorkomend geval aangepaste tariefvoorstel;
6° als de distributienetbeheerder zijn verplichtingen niet nakomt binnen de termijnen, vermeld in de punten 1° tot 5°, of als de Vlaamse Nutsregulator een beslissing heeft genomen tot weigering van het tariefvoorstel of tot weigering van het aangepaste tariefvoorstel, zijn voorlopige tarieven die de Vlaamse Nutsregulator oplegt, van kracht, tot de distributienetbeheerder zijn verplichtingen, vermeld in de punten 1° tot 5°, alsnog is nagekomen, tot alle rechtsmiddelen van de distributienetbeheerder of van de Vlaamse Nutsregulator zijn uitgeput, of tot over de twistpunten tussen de Vlaamse Nutsregulator en de distributienetbeheerder een akkoord wordt bereikt. De Vlaamse Nutsregulator is bevoegd om te besluiten tot passende compenserende maatregelen als de definitieve tarieven afwijken van de voorlopige tarieven.
```

### flemish-energy-decree-2009 p-1fc515686d71589290e77db1 (cited)

```text
§ 4. Onverminderd de mogelijkheid van de Vlaamse Nutsregulator om de tarieven gedurende de reguleringsperiode te allen tijde en in afwijking van de termijnen uit de procedure, vermeld in paragraaf 3, op eigen initiatief te wijzigen, kan een distributienetbeheerder, voor zover dat strikt noodzakelijk wordt geacht, binnen de reguleringsperiode een gemotiveerde vraag tot herziening van zijn tarieven ter goedkeuring voorleggen aan de Vlaamse Nutsregulator. Het gemotiveerd verzoek tot herziening van de tarieven houdt rekening met de tariefmethodologie, zonder de integriteit van de bestaande tariefstructuur te wijzigen. Het gemotiveerd verzoek tot herziening van de tarieven wordt door de distributienetbeheerder ingediend en door de Vlaamse Nutsregulator behandeld overeenkomstig de geldende procedure, vermeld in paragraaf 3.
```

### flemish-energy-decree-2009 p-4baca40bc815c9d976cf0f70 (context)

```text
§ 5. Met inachtneming van de vertrouwelijkheid van informatie met een persoonlijk karakter of van commercieel gevoelige informatie met betrekking tot de distributienetbeheerders, leveranciers of de netgebruikers publiceert de Vlaamse Nutsregulator op zijn website, op een transparante wijze, de stand van zaken van de goedkeuringsprocedure van de tariefvoorstellen, de ontwerpen van tarifaire beslissingen en, in voorkomend geval, de goedgekeurde tariefvoorstellen die de distributienetbeheerders hebben ingediend.
De Vlaamse Nutsregulator publiceert de tarieven en hun motivering binnen drie werkdagen na hun goedkeuring op zijn website. De Vlaamse Nutsregulator houdt rekening met een redelijke implementatietermijn voor de leveranciers.
```

## lk-8e74bb9e-e70a-43a8-89cd-f44953988dba

- inputSha256: `d8ff0c4e28aaff169cb7a9a9174c4c80a0d93c5919d9529ecea815bbdaaa5a0a`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-8e74bb9e-e70a-43a8-89cd-f44953988dba",
 "kind": "obligation",
 "title": "Flemish distribution network tariff disclosure and calculation module",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4819b631-7f3c-4896-8dbc-69b6f477665c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-6834ae291b8589a718e20226",
   "versionId": "1540842",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "De distributienetbeheerders delen zo spoedig mogelijk aan hun toegangshouders de tarieven mee die ze moeten toepassen en stellen ze ter beschikking van alle personen die hierom verzoeken."
  },
  {
   "id": "e2",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-6834ae291b8589a718e20226",
   "versionId": "1540842",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "Ze publiceren die tarieven ook zo spoedig mogelijk op hun website, samen met een berekeningsmodule die de praktische toepassing ervan preciseert."
  }
 ],
 "actor": {
  "text": "Distribution network operators.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Article 4.1.33(6) requires prompt communication of applicable tariffs to access holders and availability to all requesters, plus prompt online publication with a calculation module specifying practical application.",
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
  "P1-011 package rq-f2ece3b5471b70290ab4e27ed2907510; archived Codex versions beginning 21 March 2026, as indexed. Verify authentic, current version and special implementing provisions.",
  "No fixed publication deadline inferred from 'as soon as possible'. This is a network-operator obligation, not a requirement for every construction firm to publish energy tariffs.",
  "Independent review required. No executable rule; empty collections do not imply absence."
 ]
}
```

### flemish-energy-decree-2009 p-4baca40bc815c9d976cf0f70 (context)

```text
§ 5. Met inachtneming van de vertrouwelijkheid van informatie met een persoonlijk karakter of van commercieel gevoelige informatie met betrekking tot de distributienetbeheerders, leveranciers of de netgebruikers publiceert de Vlaamse Nutsregulator op zijn website, op een transparante wijze, de stand van zaken van de goedkeuringsprocedure van de tariefvoorstellen, de ontwerpen van tarifaire beslissingen en, in voorkomend geval, de goedgekeurde tariefvoorstellen die de distributienetbeheerders hebben ingediend.
De Vlaamse Nutsregulator publiceert de tarieven en hun motivering binnen drie werkdagen na hun goedkeuring op zijn website. De Vlaamse Nutsregulator houdt rekening met een redelijke implementatietermijn voor de leveranciers.
```

### flemish-energy-decree-2009 p-6834ae291b8589a718e20226 (cited)

```text
§ 6. De distributienetbeheerders delen zo spoedig mogelijk aan hun toegangshouders de tarieven mee die ze moeten toepassen en stellen ze ter beschikking van alle personen die hierom verzoeken. Ze publiceren die tarieven ook zo spoedig mogelijk op hun website, samen met een berekeningsmodule die de praktische toepassing ervan preciseert.
```

### flemish-energy-decree-2009 p-8277957a6daaefe2d05395e3 (context)

```text
§ 1. Achterliggende netgebruikers hebben recht op toegang tot een gesloten distributienet voor de afname en injectie van elektriciteit of aardgas.
De technische reglementen bepalen wie door de toegangsgerechtigden, bedoeld in het voorgaande lid, als toegangshouder op een toegangspunt aangeduid kan worden. Op elk toegangspunt kan zowel voor de afname als voor de injectie telkens slechts één toegangshouder worden aangeduid.
```

## lk-932f55c0-377b-4405-a05d-a218785c5124

- inputSha256: `a43036abf1750c9572e787bbce1fbe115c86a1b7462ae66dc8fd42680b6209d4`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-932f55c0-377b-4405-a05d-a218785c5124",
 "kind": "obligation",
 "title": "Flemish closed distribution network access refusal and suspension safeguards",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4819b631-7f3c-4896-8dbc-69b6f477665c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-40e24aa805d8c6d320f15826",
   "versionId": "1540845",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "Een beheerder van een gesloten distributienet kan de toegang tot zijn net alleen weigeren, beëindigen of opschorten in één of meer van onderstaande gevallen :"
  },
  {
   "id": "e2",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-40e24aa805d8c6d320f15826",
   "versionId": "1540845",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "zijn net beschikt niet over voldoende capaciteit om het vervoer te verzekeren;"
  },
  {
   "id": "e3",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-40e24aa805d8c6d320f15826",
   "versionId": "1540845",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "de veilige en betrouwbare werking van zijn net komt in het gedrang;"
  },
  {
   "id": "e4",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-40e24aa805d8c6d320f15826",
   "versionId": "1540845",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "de aanvrager van de toegang tot het net voldoet niet of de toegangshouder voldoet niet meer aan de voorwaarden voor toegang tot zijn net"
  },
  {
   "id": "e5",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-40e24aa805d8c6d320f15826",
   "versionId": "1540845",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "Bij een weigering, beëindiging of opschorting van de toegang tot zijn net stuurt de beheerder van het gesloten distributienet aan de aanvrager van de toegang tot zijn net of aan de toegangshouder een schriftelijke en gemotiveerde verklaring."
  },
  {
   "id": "e6",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-40e24aa805d8c6d320f15826",
   "versionId": "1540845",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "De beheerder van het gesloten distributienet kan de toegang tot zijn net alleen opschorten of beëindigen na voorafgaande toestemming door de Vlaamse Nutsregulator"
  },
  {
   "id": "e7",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-40e24aa805d8c6d320f15826",
   "versionId": "1540845",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "bij overmacht of een noodsituatie, zoals omschreven in het van toepassing zijnde technisch reglement;"
  },
  {
   "id": "e8",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-40e24aa805d8c6d320f15826",
   "versionId": "1540845",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "in geval de toegangshouder geen evenwichtsverantwoordelijke of bevrachter meer heeft;"
  },
  {
   "id": "e9",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-40e24aa805d8c6d320f15826",
   "versionId": "1540845",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "de beheerder van het gesloten distributienet oordeelt dat er een ernstig risico bestaat voor de veiligheid van personen of materieel;"
  },
  {
   "id": "e10",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-40e24aa805d8c6d320f15826",
   "versionId": "1540845",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "voor een individueel toegangspunt, het aansluitingsvermogen op aanzienlijke wijze overschreden wordt."
  }
 ],
 "actor": {
  "text": "Operator of a closed distribution network.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Article 4.6.9(3) restricts refusal, termination or suspension to insufficient capacity, threatened safe and reliable operation, or failure to meet applicable access conditions. Written reasoned notice is required. Suspension or termination generally requires prior regulator consent.",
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
   "e10"
  ]
 },
 "conditions": [],
 "exceptions": [
  {
   "text": "Four exceptions to prior consent: force majeure/emergency, loss of balance responsible party or shipper, serious safety risk, or substantial exceedance of connection capacity at an individual access point.",
   "evidenceIds": [
    "e7",
    "e8",
    "e9",
    "e10"
   ]
  }
 ],
 "timing": [],
 "quantities": [],
 "limitations": [
  "P1-011 package rq-f2ece3b5471b70290ab4e27ed2907510; archived Codex versions beginning 21 March 2026. Verify authentic current version and date conditions.",
  "The exceptions concern prior consent, not blanket permission to disconnect. Distinguish closed and private distribution networks, applicable technical rules, and the dispute process under paragraph 4.",
  "Independent review required. No executable rule; empty collections do not imply absence."
 ]
}
```

### flemish-energy-decree-2009 p-58a0b1cd6184426e691c7d52 (context)

```text
§ 2. Iedere beheerder van het gesloten distributienet maakt de geldende tarieven en voorwaarden waartegen de toegangshouder toegang tot het gesloten distributienet kan verkrijgen bekend aan de achterliggende netgebruikers op dat gesloten distributienet.
```

### flemish-energy-decree-2009 p-40e24aa805d8c6d320f15826 (cited)

```text
§ 3. Een beheerder van een gesloten distributienet kan de toegang tot zijn net alleen weigeren, beëindigen of opschorten in één of meer van onderstaande gevallen :
1° zijn net beschikt niet over voldoende capaciteit om het vervoer te verzekeren;
2° de veilige en betrouwbare werking van zijn net komt in het gedrang;
3° de aanvrager van de toegang tot het net voldoet niet of de toegangshouder voldoet niet meer aan de voorwaarden voor toegang tot zijn net, omschreven in het van toepassing zijnde technische reglement, het reglement of contract van de beheerder van het gesloten distributienet.
Bij een weigering, beëindiging of opschorting van de toegang tot zijn net stuurt de beheerder van het gesloten distributienet aan de aanvrager van de toegang tot zijn net of aan de toegangshouder een schriftelijke en gemotiveerde verklaring.
De beheerder van het gesloten distributienet kan de toegang tot zijn net alleen opschorten of beëindigen na voorafgaande toestemming door de Vlaamse Nutsregulator, tenzij in één van de volgende vier gevallen :
1° bij overmacht of een noodsituatie, zoals omschreven in het van toepassing zijnde technisch reglement;
2° in geval de toegangshouder geen evenwichtsverantwoordelijke of bevrachter meer heeft;
3° de beheerder van het gesloten distributienet oordeelt dat er een ernstig risico bestaat voor de veiligheid van personen of materieel;
4° voor een individueel toegangspunt, het aansluitingsvermogen op aanzienlijke wijze overschreden wordt.
```

### flemish-energy-decree-2009 p-06e98f08af011158dcbcd225 (context)

```text
§ 4. Tegen een weigering, opschorting of beëindiging van toegang tot het gesloten distributienet kan overeenkomstig artikel 4.1.36, zonder voorafgaande bemiddeling, een geschillenbeslechtingsprocedure gevoerd worden bij de Vlaamse Nutsregulator.
Als de Vlaamse Nutsregulator oordeelt dat de weigering, opschorting of beëindiging van de toegang onterecht was, geeft de beheerder van het gesloten distributienet de betrokken persoon alsnog of opnieuw toegang tot zijn net.
Als de Vlaamse Nutsregulator oordeelt dat de weigering, opschorting of beëindiging van de toegang terecht was, heeft de betrokken persoon de mogelijkheid zich te wenden tot de beheerder van het net waaraan het gesloten distributienet gekoppeld is.
```

