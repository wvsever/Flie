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
  "seconds": 2.2,
  "detail": "run by the remote factory executor at 9b457fa190e0e285972cdcab78df8d8d5d1f8178"
 }
]
```

## lk-c4884cdb-4c93-4a83-9165-2bcf92755208

- inputSha256: `09640b68a0a0c5bafbe637f31192d07d9c412f4d63bf1344effdc29aa140e321`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-c4884cdb-4c93-4a83-9165-2bcf92755208",
 "kind": "financial",
 "title": "Enterprise rational energy use and renewable technology enforcement",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4819b631-7f3c-4896-8dbc-69b6f477665c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-9a082e4e22c8a6cf80bc3cc0",
   "versionId": "1540884",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "§ 1. Als het VEKA vaststelt dat, in strijd met artikel 7.7.2, de door de Vlaamse Regering vastgestelde verplichtingen voor ondernemingen, niet-commerciële instellingen en publiekrechtelijke rechtspersonen inzake het rationaliseren van hun energiegebruik en het gebruikmaken van hernieuwbare energietechnologieën niet werden gerespecteerd, dan kan het VEKA aan de onderneming, niet-commerciële instelling en publiekrechtelijke rechtspersoon op wie de verplichting rust een administratieve geldboete opleggen van 1000 euro tot en met 500.000 euro."
  },
  {
   "id": "e2",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-9a082e4e22c8a6cf80bc3cc0",
   "versionId": "1540884",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "Het VEKA legt ook een nieuwe termijn vast waarbinnen de betreffende verplichting alsnog moet worden nageleefd."
  },
  {
   "id": "e3",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-9a082e4e22c8a6cf80bc3cc0",
   "versionId": "1540884",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "Als die onderneming, niet-commerciële instelling of publiekrechtelijke rechtspersoon bij het verstrijken van de termijn, vermeld in het tweede lid, nog steeds in gebreke blijft, kan het VEKA hem of haar een nieuwe administratieve geldboete opleggen als bedoeld in het eerste lid. Het VEKA legt ook een nieuwe termijn vast waarbinnen de betreffende verplichting alsnog moet worden nageleefd. Deze procedure wordt herhaald tot aan de op grond van artikel 7.7.2 vastgestelde verplichting is voldaan."
  },
  {
   "id": "e4",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-9a082e4e22c8a6cf80bc3cc0",
   "versionId": "1540884",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "§1/1. Als het VEKA vaststelt dat de meldingen, vermeld in artikel 7.7.2, §10, niet zijn uitgevoerd, maant het VEKA de rechtspersoon die die meldingsplicht heeft, aan om binnen een vastgestelde termijn de meldingsplicht na te leven."
  },
  {
   "id": "e5",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-9a082e4e22c8a6cf80bc3cc0",
   "versionId": "1540884",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "Als de rechtspersoon die die meldingsplicht heeft, in gebreke blijft en de termijn die het VEKA heeft vastgesteld, vermeld in het eerste lid, verstreken is, legt het VEKA, in afwijking van artikel 13.4.11, §1, 3°, de rechtspersoon die die meldingsplicht heeft, een administratieve geldboete op in de vorm van een dwangsom. Die dwangsom bedraagt 100 euro per dag dat de vastgestelde termijn, vermeld in het eerste lid, wordt overschreden."
  }
 ],
 "actor": {
  "text": "Enterprise, non-commercial institution or public-law entity subject to article 7.7.2 obligations.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Article 13.4.14(1) permits EUR 1,000–500,000 fines for breach of government-set energy rationalisation or renewable technology obligations, with new deadlines and possible repeated fines until compliance. Paragraph 1/1 imposes EUR 100/day for continued default after notice on the specified paragraph 10 reporting duty.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4",
   "e5"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "P1-011 package rq-fa5b756d52c7318f0a36359912d42929. Archived Codex versions beginning 21 March 2026; verify authentic current text and commencement.",
  "Verify implementing duties and liable actor. The reporting coercive payment and substantive fine are different pathways.",
  "Independent review required. No executable rule; empty collections do not imply absence."
 ]
}
```

### flemish-energy-decree-2009 p-3697a1e0154b824ae878e05b (context)

```text
§ 7. Op het dwangbevel zijn de bepalingen van deel V van het Gerechtelijk Wetboek houdende bewarend beslag en middelen tot tenuitvoerlegging van toepassing.
```

### flemish-energy-decree-2009 p-9a082e4e22c8a6cf80bc3cc0 (cited)

```text
§ 1. Als het VEKA vaststelt dat, in strijd met artikel 7.7.2, de door de Vlaamse Regering vastgestelde verplichtingen voor ondernemingen, niet-commerciële instellingen en publiekrechtelijke rechtspersonen inzake het rationaliseren van hun energiegebruik en het gebruikmaken van hernieuwbare energietechnologieën niet werden gerespecteerd, dan kan het VEKA aan de onderneming, niet-commerciële instelling en publiekrechtelijke rechtspersoon op wie de verplichting rust een administratieve geldboete opleggen van 1000 euro tot en met 500.000 euro.
Het VEKA legt ook een nieuwe termijn vast waarbinnen de betreffende verplichting alsnog moet worden nageleefd.
Als die onderneming, niet-commerciële instelling of publiekrechtelijke rechtspersoon bij het verstrijken van de termijn, vermeld in het tweede lid, nog steeds in gebreke blijft, kan het VEKA hem of haar een nieuwe administratieve geldboete opleggen als bedoeld in het eerste lid. Het VEKA legt ook een nieuwe termijn vast waarbinnen de betreffende verplichting alsnog moet worden nageleefd. Deze procedure wordt herhaald tot aan de op grond van artikel 7.7.2 vastgestelde verplichting is voldaan.
§1/1. Als het VEKA vaststelt dat de meldingen, vermeld in artikel 7.7.2, §10, niet zijn uitgevoerd, maant het VEKA de rechtspersoon die die meldingsplicht heeft, aan om binnen een vastgestelde termijn de meldingsplicht na te leven.
Als de rechtspersoon die die meldingsplicht heeft, in gebreke blijft en de termijn die het VEKA heeft vastgesteld, vermeld in het eerste lid, verstreken is, legt het VEKA, in afwijking van artikel 13.4.11, §1, 3°, de rechtspersoon die die meldingsplicht heeft, een administratieve geldboete op in de vorm van een dwangsom. Die dwangsom bedraagt 100 euro per dag dat de vastgestelde termijn, vermeld in het eerste lid, wordt overschreden.
```

### flemish-energy-decree-2009 p-6fc34a970760033eaa13d604 (context)

```text
§ 2. De procedure, vermeld in artikel 13.4.8, is van overeenkomstige toepassing.
```

## lk-c8046554-23fa-46c5-aee9-0f20dd0c0a4a

- inputSha256: `2bc2ad3d1a5eb738cfdfd34200868a9936568451a8ae2c1096a603b75b384649`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-c8046554-23fa-46c5-aee9-0f20dd0c0a4a",
 "kind": "financial",
 "title": "Flemish general energy regulatory fine and coercive payment bounds",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4819b631-7f3c-4896-8dbc-69b6f477665c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-151e38afd70b887a2ec0ad18",
   "versionId": "1540868",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "Tenzij dit decreet in een specifieke administratieve sanctie voorziet, kan de Vlaamse Nutsregulator een administratieve geldboete opleggen, al dan niet per dag. De administratieve geldboete per dag mag niet minder dan 250 euro per dag bedragen, noch meer dan 250.000 euro per dag, noch mag de administratieve geldboete in totaal hoger zijn dan 5.000.000 euro of 3% van de omzet die de betrokken overtreder heeft gerealiseerd op de Vlaamse energiemarkt tijdens het laatste afgelopen boekjaar, als dat laatste bedrag lager is."
  },
  {
   "id": "e2",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-151e38afd70b887a2ec0ad18",
   "versionId": "1540868",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "Met behoud van de toepassing van het eerste lid kan de Vlaamse Nutsregulator, tenzij dit decreet in een specifieke administratieve sanctie voorziet, een dwangsom opleggen, als de betrokken overtreder bij het verstrijken van de termijn die de Vlaamse Nutsregulator bepaalt, in gebreke blijft. De dwangsom mag niet minder dan 250 euro per dag"
  },
  {
   "id": "e3",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-151e38afd70b887a2ec0ad18",
   "versionId": "1540868",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "bedragen, noch meer dan 250.000 euro per dag, noch mag de dwangsom in totaal hoger zijn dan 5.000.000 euro of 3% van de omzet die de betrokken overtreder heeft gerealiseerd op de Vlaamse energiemarkt tijdens het laatste afgelopen boekjaar, als dat laatste bedrag lager is."
  }
 ],
 "actor": {
  "text": "Flemish Utilities Regulator and infringer in scope of article 13.3.2.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Unless a specific administrative sanction exists, article 13.3.2 permits an administrative fine, daily or otherwise; daily fine is EUR 250–250,000, total capped at the lower of EUR 5 million or 3% of the infringer's Flemish energy-market turnover in the last completed financial year. A coercive payment for continued default after the regulator-set deadline has the same daily bounds and total cap.",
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
  "P1-011 package rq-488c35400f00d975c1a4601850509aad. Archived Codex version identifiers preserved; verify authentic current text and commencement, including 1 September 2026 for article 11.2/2.1.",
  "These are statutory bounds, not predicted fines or a general construction penalty. Verify specific sanctions, proportionality, procedure, turnover basis and authority.",
  "Independent review required. No executable rule; empty collections do not imply absence."
 ]
}
```

### flemish-energy-decree-2009 p-ff0f15a36ec0b5a096c3dfcb (context)

```text
§ 8. De vordering tot betaling van de administratieve geldboete verjaart na verloop van vijf jaar, te rekenen van de dag waarop ze is ontstaan.
De verjaring wordt gestuit op de wijze en onder de voorwaarden die bepaald is bij de artikel 2244 en volgende van het Burgerlijk Wetboek.
```

### flemish-energy-decree-2009 p-151e38afd70b887a2ec0ad18 (cited)

```text
Tenzij dit decreet in een specifieke administratieve sanctie voorziet, kan de Vlaamse Nutsregulator een administratieve geldboete opleggen, al dan niet per dag. De administratieve geldboete per dag mag niet minder dan 250 euro per dag bedragen, noch meer dan 250.000 euro per dag, noch mag de administratieve geldboete in totaal hoger zijn dan 5.000.000 euro of 3% van de omzet die de betrokken overtreder heeft gerealiseerd op de Vlaamse energiemarkt tijdens het laatste afgelopen boekjaar, als dat laatste bedrag lager is.
Met behoud van de toepassing van het eerste lid kan de Vlaamse Nutsregulator, tenzij dit decreet in een specifieke administratieve sanctie voorziet, een dwangsom opleggen, als de betrokken overtreder bij het verstrijken van de termijn die de Vlaamse Nutsregulator bepaalt, in gebreke blijft. De dwangsom mag niet minder dan 250 euro per dag
bedragen, noch meer dan 250.000 euro per dag, noch mag de dwangsom in totaal hoger zijn dan 5.000.000 euro of 3% van de omzet die de betrokken overtreder heeft gerealiseerd op de Vlaamse energiemarkt tijdens het laatste afgelopen boekjaar, als dat laatste bedrag lager is.
```

### flemish-energy-decree-2009 p-25ab17a2d359ba8d5e4db6b8 (context)

```text
De Vlaamse Nutsregulator legt de netbeheerder of de warmte- of koudenetbeheerder bij het niet-naleven van de termijnen voor de heraansluiting van de elektriciteits- of aardgastoevoer, voor de toevoer van thermische energie en voor de herinschakeling van de stroombegrenzer in de budgetmeter een administratieve geldboete op van 1000 euro per dag die de termijn, vermeld in artikel 6.1.2, § 3, of artikel 6.2.2, § 3, overschrijdt, tenzij de netbeheerder of de koude- of warmtenetbeheerder kan aantonen dat de oorzaak van de overschrijding van de termijn niet aan hem te wijten is.
```

## lk-cec8c0bc-54ca-44aa-a7f3-066bf656f103

- inputSha256: `3f9a41dc44187f670b347b3d299069fd7ecb88488f3f924120e862c166f8e11f`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-cec8c0bc-54ca-44aa-a7f3-066bf656f103",
 "kind": "obligation",
 "title": "Energy-house statutory loan data disclosures and controllers",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4819b631-7f3c-4896-8dbc-69b6f477665c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-8f33e9edb49017a8d2c32ce2",
   "versionId": "1540857",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "§2. In het kader van de uitvoering van hun taak, vermeld in artikel 9.1.1, 1°, bezorgen de energiehuizen de volgende categorieën van persoonsgegevens aan het VEKA:"
  },
  {
   "id": "e2",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-8f33e9edb49017a8d2c32ce2",
   "versionId": "1540857",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "1° de identificatiegegevens van de kredietnemers;"
  },
  {
   "id": "e3",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-8f33e9edb49017a8d2c32ce2",
   "versionId": "1540857",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "2° de identificatiegegevens en het type van het gebouw of de gebouweenheid; 3° de voorwaarden en kenmerken van de energielening;"
  },
  {
   "id": "e4",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-8f33e9edb49017a8d2c32ce2",
   "versionId": "1540857",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "4° de energiegegevens van het gebouw;"
  },
  {
   "id": "e5",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-8f33e9edb49017a8d2c32ce2",
   "versionId": "1540857",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "5° het certificaatnummer van het energieprestatiecertificaat;"
  },
  {
   "id": "e6",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-8f33e9edb49017a8d2c32ce2",
   "versionId": "1540857",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "6° de datum van de authentieke akte van verwerving, de datum van de aangifte van nalatenschap of, bij gebrek daaraan, de datum van het aanslagbiljet van de erfbelasting dat de Vlaamse Belastingdienst heeft opgemaakt."
  },
  {
   "id": "e7",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-8f33e9edb49017a8d2c32ce2",
   "versionId": "1540857",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "De Vlaamse Regering bepaalt voor welk type lening die persoonsgegevens aan het VEKA moeten worden bezorgd."
  },
  {
   "id": "e8",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-8f33e9edb49017a8d2c32ce2",
   "versionId": "1540857",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "Voor de verwerking van persoonsgegevens in het kader van het beheer van leningen is het VEKA de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming."
  },
  {
   "id": "e9",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-8f33e9edb49017a8d2c32ce2",
   "versionId": "1540857",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "De Vlaamse Regering kan nadere voorwaarden en modaliteiten bepalen voor de gegevensuitwisseling tussen de energiehuizen en het VEKA."
  },
  {
   "id": "e10",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-9cf48cdf4d190e5c6b76ea97",
   "versionId": "1540857",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "§3. In het kader van de uitvoering van hun taak, vermeld in artikel 9.1.1, 1°, of om Wonen in Vlaanderen de mogelijkheid te bieden na te gaan of een aanvrager of begunstigde van de subsidies, vermeld in artikel 5.52/1 van de Vlaamse Codex Wonen van 2021, voldoet aan de voor- waarden die de Vlaamse Regering vaststelt ter uitvoering van artikel 5.52/1, derde lid, van de voormelde codex, kunnen de energiehuizen de volgende categorieën van persoonsgegevens aan Wonen in Vlaanderen bezorgen:"
  },
  {
   "id": "e11",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-9cf48cdf4d190e5c6b76ea97",
   "versionId": "1540857",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "1° de identificatiegegevens van de kredietnemers;"
  },
  {
   "id": "e12",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-9cf48cdf4d190e5c6b76ea97",
   "versionId": "1540857",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "2° de identificatiegegevens en het type van het gebouw of de gebouweenheid; 3° de voorwaarden en kenmerken van de toegekende lening."
  },
  {
   "id": "e13",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-9cf48cdf4d190e5c6b76ea97",
   "versionId": "1540857",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "De Vlaamse Regering kan bepalen voor welk type lening die persoonsgegevens aan Wonen in Vlaanderen moeten worden bezorgd."
  },
  {
   "id": "e14",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-9cf48cdf4d190e5c6b76ea97",
   "versionId": "1540857",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "Voor de verdere verwerking van de persoonsgegevens, vermeld in het eerste lid, in het kader van de controle op de naleving van de leningsvoorwaarden die de Vlaamse Regering krachtens de Vlaamse Codex Wonen van 2021 vaststelt, is Wonen in Vlaanderen de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming."
  },
  {
   "id": "e15",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-9cf48cdf4d190e5c6b76ea97",
   "versionId": "1540857",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "De Vlaamse Regering kan nadere voorwaarden en modaliteiten bepalen voor de gegevensuitwisseling tussen de energiehuizen en Wonen in Vlaanderen."
  }
 ],
 "actor": {
  "text": "Energy houses, VEKA and Wonen in Vlaanderen.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Article 9.1.4(2) requires the specified loan, borrower, building, energy, EPC and acquisition data to be supplied to VEKA for loan types determined by the Flemish Government. Paragraph 3 permits specified borrower, building and loan data disclosures to Wonen in Vlaanderen for stated tasks or subsidy-condition checking; each recipient is controller for its stated further processing.",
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
   "e15"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "P1-011 package rq-488c35400f00d975c1a4601850509aad. Archived Codex version identifiers preserved; verify authentic current text and commencement, including 1 September 2026 for article 11.2/2.1.",
  "No general contractor or Flie entitlement to those data. Distinguish mandatory VEKA communication from permitted Wonen in Vlaanderen communication and implementing loan-type conditions.",
  "Independent review required. No executable rule; empty collections do not imply absence."
 ]
}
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

### flemish-energy-decree-2009 p-8f33e9edb49017a8d2c32ce2 (cited)

```text
§2. In het kader van de uitvoering van hun taak, vermeld in artikel 9.1.1, 1°, bezorgen de energiehuizen de volgende categorieën van persoonsgegevens aan het VEKA:
1° de identificatiegegevens van de kredietnemers;
2° de identificatiegegevens en het type van het gebouw of de gebouweenheid; 3° de voorwaarden en kenmerken van de energielening;
4° de energiegegevens van het gebouw;
5° het certificaatnummer van het energieprestatiecertificaat;
6° de datum van de authentieke akte van verwerving, de datum van de aangifte van nalatenschap of, bij gebrek daaraan, de datum van het aanslagbiljet van de erfbelasting dat de Vlaamse Belastingdienst heeft opgemaakt.
De Vlaamse Regering bepaalt voor welk type lening die persoonsgegevens aan het VEKA moeten worden bezorgd.
Voor de verwerking van persoonsgegevens in het kader van het beheer van leningen is het VEKA de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming.
De Vlaamse Regering kan nadere voorwaarden en modaliteiten bepalen voor de gegevensuitwisseling tussen de energiehuizen en het VEKA.
```

### flemish-energy-decree-2009 p-9cf48cdf4d190e5c6b76ea97 (context)

```text
§3. In het kader van de uitvoering van hun taak, vermeld in artikel 9.1.1, 1°, of om Wonen in Vlaanderen de mogelijkheid te bieden na te gaan of een aanvrager of begunstigde van de subsidies, vermeld in artikel 5.52/1 van de Vlaamse Codex Wonen van 2021, voldoet aan de voor- waarden die de Vlaamse Regering vaststelt ter uitvoering van artikel 5.52/1, derde lid, van de voormelde codex, kunnen de energiehuizen de volgende categorieën van persoonsgegevens aan Wonen in Vlaanderen bezorgen:
1° de identificatiegegevens van de kredietnemers;
2° de identificatiegegevens en het type van het gebouw of de gebouweenheid; 3° de voorwaarden en kenmerken van de toegekende lening.
De Vlaamse Regering kan bepalen voor welk type lening die persoonsgegevens aan Wonen in Vlaanderen moeten worden bezorgd.
Voor de verdere verwerking van de persoonsgegevens, vermeld in het eerste lid, in het kader van de controle op de naleving van de leningsvoorwaarden die de Vlaamse Regering krachtens de Vlaamse Codex Wonen van 2021 vaststelt, is Wonen in Vlaanderen de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming.
De Vlaamse Regering kan nadere voorwaarden en modaliteiten bepalen voor de gegevensuitwisseling tussen de energiehuizen en Wonen in Vlaanderen.
```

### flemish-energy-decree-2009 p-9fb54e94cb792bff29921f22 (context)

```text
§4. In het kader van de uitvoering van hun taak, vermeld in artikel 9.1.1, 2°, 3° en 4°, kunnen de energiehuizen van hun klanten in hun werkingsgebied de volgende persoonsgegevens of categorieën van persoonsgegevens opvragen en verwerken:
1° de gegevens over een aansluiting op het elektriciteitsdistributienet met toepassing van het uitsluitend nachttarief;
2° de gegevens over toegekende premies voor werkzaamheden aan gebouwen of voor energieopwekkingsinstallaties, namelijk de categorieën van werkzaamheden waarvoor de premie is toegekend;
3° de EAN-code en de gebouweenheids-ID van de woning;
4° de gegevens over het energieverbruik op maandbasis van hun woning gedurende de laatste vijf jaar;
5° de gegevens over het behoren tot een van de volgende doelgroepen:
a) beschermde klant;
b) budgetmeter;
c) advies van de lokale adviescommissie over afsluiting of heraansluiting van elektriciteit, aardgas of water.
Voor de verwerking van de persoonsgegevens, vermeld in het eerste lid, zijn de energiehuizen de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming.
De gegevens, vermeld in het eerste lid, 1°, 2° en 5°, worden gedurende een periode van vijf jaar bewaard. De gegevens, vermeld in het eerste lid, 3° en 4°, worden gedurende een periode van vijftien jaar bewaard. Na de voormelde periode van vijftien jaar worden de persoonsgegevens geanonimiseerd.
```

## lk-d288a7b0-6cc0-49d4-a388-5593ea20b1d6

- inputSha256: `93b50f7f1dc9fd2285b89a7a8c2008195d50dbcb9044f0a04ef8bb692379965b`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-d288a7b0-6cc0-49d4-a388-5593ea20b1d6",
 "kind": "financial",
 "title": "EPB corrective declaration default fines",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4819b631-7f3c-4896-8dbc-69b6f477665c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-794cdb4818d644fb950addef",
   "versionId": "1540876",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "§ 5. Als een overtreding van de verplichting, vermeld in paragraaf 3, eerste lid, of in paragraaf 4, eerste en tweede lid, wordt vastgesteld, maant het VEKA de verslaggever aan om binnen een vastgestelde termijn de verplichting na te leven. Als de verslaggever bij het verstrijken van die termijn in gebreke blijft, legt het VEKA een administratieve geldboete van 500 euro op voor elke nieuwe EPB-aangifte die niet of te laat is ingediend. Het VEKA legt ook een nieuwe termijn vast waarin de betreffende verplichting moet worden nageleefd."
  },
  {
   "id": "e2",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-794cdb4818d644fb950addef",
   "versionId": "1540876",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "Als de verslaggever bij het verstrijken van de termijn, vermeld in het eerste lid, in fine, in gebreke blijft, legt het VEKA de verslaggever een administratieve geldboete op in de vorm van een dwangsom. Die bedraagt 10 euro per dag dat de termijn, vermeld in het eerste lid, wordt overschreden."
  }
 ],
 "actor": {
  "text": "EPB reporter subject to article 13.4.7(5).",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "After VEKA notice and continued default on the specified corrective-submission obligation, VEKA imposes EUR 500 per missing or late new declaration, sets a further deadline and imposes EUR 10 per day of continued default beyond it.",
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
  "P1-011 package rq-fa5b756d52c7318f0a36359912d42929. Archived Codex versions beginning 21 March 2026; verify authentic current text and commencement.",
  "Requires the specified paragraph 3 or 4 obligation and notices; not an immediate fine for any error.",
  "Independent review required. No executable rule; empty collections do not imply absence."
 ]
}
```

### flemish-energy-decree-2009 p-7d068f2266a4f7e42d388716 (context)

```text
§ 4. Als het VEKA vaststelt dat de EPB-aangifte niet in overeenstemming is met de as-builtsituatie op de datum van de indiening van de EPB-aangifte of met de gemaakte controlevaststellingen, verplicht het VEKA de verslaggever om binnen de 60 dagen een nieuwe EPB-aangifte in te dienen die in overeenstemming is met zijn controlevaststellingen.
Als het VEKA vaststelt dat de indeling van het bouwproject in EPB-eenheden in de EPB-aangifte niet correct is gebeurd, verplicht het VEKA de verslaggever om binnen 60 dagen een nieuwe EPB-aangifte in te dienen volgens de correcte indeling in EPB-eenheden.
De verslaggever brengt de aangifteplichtige daarvan onmiddellijk op de hoogte en bezorgt hem de nieuw ingediende EPB-aangifte. De kosten voor het herindienen van de EPB-aangifte zijn volledig ten laste van de verslaggever.
```

### flemish-energy-decree-2009 p-794cdb4818d644fb950addef (cited)

```text
§ 5. Als een overtreding van de verplichting, vermeld in paragraaf 3, eerste lid, of in paragraaf 4, eerste en tweede lid, wordt vastgesteld, maant het VEKA de verslaggever aan om binnen een vastgestelde termijn de verplichting na te leven. Als de verslaggever bij het verstrijken van die termijn in gebreke blijft, legt het VEKA een administratieve geldboete van 500 euro op voor elke nieuwe EPB-aangifte die niet of te laat is ingediend. Het VEKA legt ook een nieuwe termijn vast waarin de betreffende verplichting moet worden nageleefd.
Als de verslaggever bij het verstrijken van de termijn, vermeld in het eerste lid, in fine, in gebreke blijft, legt het VEKA de verslaggever een administratieve geldboete op in de vorm van een dwangsom. Die bedraagt 10 euro per dag dat de termijn, vermeld in het eerste lid, wordt overschreden.
```

### flemish-energy-decree-2009 p-e3a5f79baf5c9e7e478f5bfe (context)

```text
§ 1. Onverminderd artikel 13.4.7 kan het VEKA verslaggevers die herhaaldelijk fouten maken, verplichten om binnen een door het agentschap vastgestelde termijn te slagen voor een door of namens het agentschap georganiseerd examen. Verslaggevers die binnen deze termijn niet slagen voor dit examen, worden in hun activiteiten geschorst totdat zij alsnog slagen voor het examen.
Het VEKA kan tevens verslaggevers die blijk geven van kennelijke onbekwaamheid, die de erkenningsvoorwaarden niet naleven of die activiteiten uitvoeren die in strijd zijn met de bepalingen van artikel 11.1.6/1, § 1, tweede lid, schorsen in hun activiteiten, vermeld in dit decreet, voor een termijn die het VEKA zelf bepaalt, of de erkenning als verslaggever definitief intrekken. De Vlaamse Regering kan de gevallen bepalen waarbij vooraleer de schorsing van een verslaggever wordt opgeheven, hij dient te slagen voor een door of namens het VEKA georganiseerd examen.
Wanneer de verslaggever een rechtspersoon is, kan het VEKA de sanctie, vermeld in het eerste en tweede lid, opleggen aan één of meer van de natuurlijke personen, vermeld in artikel 1.1.3, 127°.
De Vlaamse Regering kan bijkomende voorwaarden koppelen aan de opheffing van een schorsing.
```

## lk-d2a8b12e-8ff0-4c8f-bbf0-286b2bb00862

- inputSha256: `85db860058106875cc0cdd1d4c4ca722f62a310d547787b4bfad794a0e967c33`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-d2a8b12e-8ff0-4c8f-bbf0-286b2bb00862",
 "kind": "financial",
 "title": "Flemish VEKA information request enforcement",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4819b631-7f3c-4896-8dbc-69b6f477665c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-b6117e7715c8c1b35795051d",
   "versionId": "1540873",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "Het VEKA kan een administratieve geldboete opleggen aan de natuurlijke persoon of rechtspersoon die de gegevens of inlichtingen, vermeld in artikel 13.1.3, tweede lid, niet bezorgt binnen de termijn die het VEKA bepaalt."
  },
  {
   "id": "e2",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-b6117e7715c8c1b35795051d",
   "versionId": "1540873",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "De administratieve geldboete, vermeld in het eerste lid, is niet lager dan 500 euro en niet hoger dan 500.000 euro. Het VEKA legt ook een nieuwe termijn vast waarin de gevraagde gegevens of inlichtingen aan het VEKA moeten worden bezorgd."
  },
  {
   "id": "e3",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-b6117e7715c8c1b35795051d",
   "versionId": "1540873",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "Als de natuurlijke persoon of rechtspersoon bij het verstrijken van de termijn, vermeld in het tweede lid, in gebreke blijft, kan het VEKA een administratieve geldboete in de vorm van een dwangsom opleggen. Die bedraagt 100 euro per dag dat de termijn, vermeld in het tweede lid, wordt overschreden."
  }
 ],
 "actor": {
  "text": "Natural or legal person subject to the article 13.1.3(2) information duty.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Article 13.4.2/2 allows VEKA to impose an administrative fine of EUR 500–500,000 for missing the VEKA-set information deadline and sets a new deadline. Continued default may lead to a coercive fine of EUR 100 per day beyond the new deadline.",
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
  "P1-011 package rq-488c35400f00d975c1a4601850509aad. Archived Codex version identifiers preserved; verify authentic current text and commencement, including 1 September 2026 for article 11.2/2.1.",
  "Verify scope of article 13.1.3(2), request, deadlines and enforcement procedure. Not a generic penalty for every missing document.",
  "Independent review required. No executable rule; empty collections do not imply absence."
 ]
}
```

### flemish-energy-decree-2009 p-6f61802173ef2376a0b6dd32 (context)

```text
§ 2. Overtredingen van de door de Vlaamse Regering in toepassing van artikel 12.2.1 en artikel 12.2.3, opgelegde rapporteringstermijn worden door het VEKA bestraft met een administratieve geldboete van 250 euro per dag.
```

### flemish-energy-decree-2009 p-b6117e7715c8c1b35795051d (cited)

```text
Het VEKA kan een administratieve geldboete opleggen aan de natuurlijke persoon of rechtspersoon die de gegevens of inlichtingen, vermeld in artikel 13.1.3, tweede lid, niet bezorgt binnen de termijn die het VEKA bepaalt.
De administratieve geldboete, vermeld in het eerste lid, is niet lager dan 500 euro en niet hoger dan 500.000 euro. Het VEKA legt ook een nieuwe termijn vast waarin de gevraagde gegevens of inlichtingen aan het VEKA moeten worden bezorgd.
Als de natuurlijke persoon of rechtspersoon bij het verstrijken van de termijn, vermeld in het tweede lid, in gebreke blijft, kan het VEKA een administratieve geldboete in de vorm van een dwangsom opleggen. Die bedraagt 100 euro per dag dat de termijn, vermeld in het tweede lid, wordt overschreden.
```

### flemish-energy-decree-2009 p-bb745408580e498276a93947 (context)

```text
§ 1. De betrokkene wordt van de beslissing tot het opleggen van de administratieve geldboete in kennis gesteld met een aangetekende brief met bericht van ontvangst. De met redenen omklede kennisgeving vermeldt het bedrag van de administratieve geldboete, de bepalingen die van belang zijn en de beroepsmogelijkheid.
```

## lk-d43ad322-840f-4fb9-91a6-f5ffab52d40d

- inputSha256: `a9ed42b0e6f5892fe4373b59255f6788745cd91187e5acbbf19872fa9e9c6654`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-d43ad322-840f-4fb9-91a6-f5ffab52d40d",
 "kind": "obligation",
 "title": "Flemish regulator information requests and cooperation",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4819b631-7f3c-4896-8dbc-69b6f477665c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-ad7652b616d794c381af4c29",
   "versionId": "1540865",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "§ 1. De Vlaamse Nutsregulator kan aan een marktpartij of de ondernemingen waarin de netbeheerders of de werkmaatschappij rechtstreeks of onrechtstreeks participeren, warmte- of koudeneteigenaar, warmte- of koudenetbeheerder, warmteproducent die geen zelfopwekker is, of warmte- of koudeleverancier of tussenpersoon bij de levering van thermische energie, of aan hun aangestelden, bestuurders, managers en personeelsleden de gegevens en inlichtingen vragen die nodig zijn voor de uitvoering van zijn taken en bevoegdheden, vermeld in artikel 6 tot en met 12 van het decreet van 19 april 2024 over de operationalisering van een Vlaamse Nutsregulator."
  },
  {
   "id": "e2",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-ad7652b616d794c381af4c29",
   "versionId": "1540865",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "Een marktpartij, warmte- of koudeneteigenaar, warmte- of koudenetbeheerder, warmteproducent die geen zelfopwekker is, warmte- of koudeleverancier, tussenpersoon bij de levering van thermische energie, of hun aangestelden, bestuurders, managers en personeelsleden, tot wie de Vlaamse Nutsregulator een vraag heeft gericht om gegevens en inlichtingen te verstrekken die nodig zijn om zijn taken en bevoegdheden, vermeld in artikel 6 tot en met 12 van het decreet van 19 april 2024 over de operationalisering van een Vlaamse Nutsregulator, uit te voeren, is verplicht om die gegevens en inlichtingen accuraat, volledig en consistent mee te delen aan de Vlaamse Nutsregulator."
  },
  {
   "id": "e3",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-4c7d0d511f59456591a5afdf",
   "versionId": "1540865",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "§ 3. De marktpartij of de ondernemingen waarin de netbeheerders of de werkmaatschappij rechtstreeks of onrechtstreeks participeren, warmte- of koudeneteigenaar, warmte- of koudenetbeheerder, warmteproducent die geen zelfopwekker is, of warmte- of koudeleverancier aan wie een vraag is gericht om gegevens en inlichtingen te verstrekken op grond van § 1, of toegang te verlenen aan de personeelsleden van de Vlaamse Nutsregulator op grond van § 2, is verplicht om binnen de door de Vlaamse Nutsregulator gestelde termijn alle medewerking te verlenen."
  },
  {
   "id": "e4",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-4c7d0d511f59456591a5afdf",
   "versionId": "1540865",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "Gegevens of inlichtingen die in het kader van § 1 en § 2 worden verkregen, gebruikt de Vlaamse Nutsregulator alleen voor de uitoefening van haar taken en bevoegdheden, vermeld in de artikel 6 tot en met 12 van het decreet van 19 april 2024 over de operationalisering van een Vlaamse Nutsregulator."
  }
 ],
 "actor": {
  "text": "Market participants and other specifically enumerated energy-sector entities and personnel under article 13.1.2.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Paragraph 1 empowers information requests necessary for regulator duties and requires the listed addressees to provide accurate, complete and consistent data. Paragraph 3 requires the specified entities to cooperate within the regulator-set period and restricts use of obtained information to statutory tasks.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "P1-011 package rq-488c35400f00d975c1a4601850509aad. Archived Codex version identifiers preserved; verify authentic current text and commencement, including 1 September 2026 for article 11.2/2.1.",
  "Scope of actors differs across paragraphs; check exact list and paragraph 2 access powers. No general information-access power for private businesses.",
  "Independent review required. No executable rule; empty collections do not imply absence."
 ]
}
```

### flemish-energy-decree-2009 p-35aa759fca39a15e48f17e38 (context)

```text
§ 5. In het kader van de beleidsvoorbereiding, monitoring, controle en handhaving van de energieprestaties van gebouwen, en het gebruiksvriendelijker maken van elektronische toepassingen, kan het VEKA de gegevens in de databank voor energiegebruik en energieproductie koppelen aan de gebouwenpas en aan de beschikbare gegevens in andere databanken van de Vlaamse of de federale overheid, de netbeheerder of zijn werkmaatschappij en de beheerder van het vervoersnet.
```

### flemish-energy-decree-2009 p-ad7652b616d794c381af4c29 (cited)

```text
§ 1. De Vlaamse Nutsregulator kan aan een marktpartij of de ondernemingen waarin de netbeheerders of de werkmaatschappij rechtstreeks of onrechtstreeks participeren, warmte- of koudeneteigenaar, warmte- of koudenetbeheerder, warmteproducent die geen zelfopwekker is, of warmte- of koudeleverancier of tussenpersoon bij de levering van thermische energie, of aan hun aangestelden, bestuurders, managers en personeelsleden de gegevens en inlichtingen vragen die nodig zijn voor de uitvoering van zijn taken en bevoegdheden, vermeld in artikel 6 tot en met 12 van het decreet van 19 april 2024 over de operationalisering van een Vlaamse Nutsregulator.
Een marktpartij, warmte- of koudeneteigenaar, warmte- of koudenetbeheerder, warmteproducent die geen zelfopwekker is, warmte- of koudeleverancier, tussenpersoon bij de levering van thermische energie, of hun aangestelden, bestuurders, managers en personeelsleden, tot wie de Vlaamse Nutsregulator een vraag heeft gericht om gegevens en inlichtingen te verstrekken die nodig zijn om zijn taken en bevoegdheden, vermeld in artikel 6 tot en met 12 van het decreet van 19 april 2024 over de operationalisering van een Vlaamse Nutsregulator, uit te voeren, is verplicht om die gegevens en inlichtingen accuraat, volledig en consistent mee te delen aan de Vlaamse Nutsregulator.
```

### flemish-energy-decree-2009 p-44d9a3176b968a432c400784 (context)

```text
§ 2. De personeelsleden van de Vlaamse Nutsregulator zijn bevoegd om toezicht uit te oefenen op de naleving van titels IV, IV/1, V, VI en hoofdstuk II tot en met IV van titel VII van dit decreet en de uitvoeringsbepalingen ervan en de niet-naleving hiervan vast te stellen in een proces-verbaal.
Bij het uitvoeren van hun toezichttaak kunnen de genoemde personeelsleden van de Vlaamse Nutsregulator bij iedere marktpartij of de ondernemingen waarin de netbeheerders of de werkmaatschappij rechtstreeks of onrechtstreeks participeren, warmte- of koudeneteigenaar, warmte- of koudenetbeheerder, warmteproducent die geen zelfopwekker is, of warmte- of koudeleverancier ter plaatse inzage vorderen en een kosteloze kopie maken en meenemen van alle daarvoor noodzakelijke zakelijke documenten en andere zakelijke informatiedragers. Zij kunnen zich daarbij laten bijstaan door personen die zij daartoe hebben aangewezen op grond van hun deskundigheid. Om alle nodige vaststellingen te verrichten, hebben de genoemde personeelsleden toegang tot de terreinen en de gebouwen. Tot bewoonde gebouwen hebben ze echter alleen toegang als ze aan een van de volgende voorwaarden voldoen :
1° ze hebben de voorafgaande en schriftelijke toestemming van de bewoner of een daartoe gemachtigd persoon gekregen;
2° ze werden ertoe voorafgaandelijk en schriftelijk gemachtigd door de politierechter.
```

### flemish-energy-decree-2009 p-4c7d0d511f59456591a5afdf (cited)

```text
§ 3. De marktpartij of de ondernemingen waarin de netbeheerders of de werkmaatschappij rechtstreeks of onrechtstreeks participeren, warmte- of koudeneteigenaar, warmte- of koudenetbeheerder, warmteproducent die geen zelfopwekker is, of warmte- of koudeleverancier aan wie een vraag is gericht om gegevens en inlichtingen te verstrekken op grond van § 1, of toegang te verlenen aan de personeelsleden van de Vlaamse Nutsregulator op grond van § 2, is verplicht om binnen de door de Vlaamse Nutsregulator gestelde termijn alle medewerking te verlenen.
Gegevens of inlichtingen die in het kader van § 1 en § 2 worden verkregen, gebruikt de Vlaamse Nutsregulator alleen voor de uitoefening van haar taken en bevoegdheden, vermeld in de artikel 6 tot en met 12 van het decreet van 19 april 2024 over de operationalisering van een Vlaamse Nutsregulator.
```

### flemish-energy-decree-2009 p-293c5ad3ea4ae948ff32270f (context)

```text
Elke overtreding van het beroepsgeheim, zoals vermeld in de artikelen 4.1.11 en 4.6.7, wordt gestraft met de straffen die bepaald zijn in artikel 352 van het Strafwetboek.
```

## lk-e7248871-bd1f-4bc8-9d07-1ff05c5ff524

- inputSha256: `f72b08c8ea8e855b241864b479083a76a66b2569c30cae573bac1846ac8b58bc`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-e7248871-bd1f-4bc8-9d07-1ff05c5ff524",
 "kind": "financial",
 "title": "Flemish network reconnection deadline fine",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4819b631-7f3c-4896-8dbc-69b6f477665c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-25ab17a2d359ba8d5e4db6b8",
   "versionId": "1540869",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "De Vlaamse Nutsregulator legt de netbeheerder of de warmte- of koudenetbeheerder bij het niet-naleven van de termijnen voor de heraansluiting van de elektriciteits- of aardgastoevoer, voor de toevoer van thermische energie en voor de herinschakeling van de stroombegrenzer in de budgetmeter een administratieve geldboete op van 1000 euro per dag die de termijn, vermeld in artikel 6.1.2, § 3, of artikel 6.2.2, § 3, overschrijdt, tenzij de netbeheerder of de koude- of warmtenetbeheerder kan aantonen dat de oorzaak van de overschrijding van de termijn niet aan hem te wijten is."
  }
 ],
 "actor": {
  "text": "Network operator or heat/cold network operator.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Article 13.3.4 imposes EUR 1,000 per day exceeding specified reconnection, thermal supply or budget-meter current limiter restoration deadlines in articles 6.1.2(3) or 6.2.2(3), unless the operator proves the delay was not attributable to it.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "P1-011 package rq-488c35400f00d975c1a4601850509aad. Archived Codex version identifiers preserved; verify authentic current text and commencement, including 1 September 2026 for article 11.2/2.1.",
  "The underlying deadlines are in referenced provisions, not this article. Operator-specific; no penalty inferred for ordinary contractors.",
  "Independent review required. No executable rule; empty collections do not imply absence."
 ]
}
```

### flemish-energy-decree-2009 p-151e38afd70b887a2ec0ad18 (context)

```text
Tenzij dit decreet in een specifieke administratieve sanctie voorziet, kan de Vlaamse Nutsregulator een administratieve geldboete opleggen, al dan niet per dag. De administratieve geldboete per dag mag niet minder dan 250 euro per dag bedragen, noch meer dan 250.000 euro per dag, noch mag de administratieve geldboete in totaal hoger zijn dan 5.000.000 euro of 3% van de omzet die de betrokken overtreder heeft gerealiseerd op de Vlaamse energiemarkt tijdens het laatste afgelopen boekjaar, als dat laatste bedrag lager is.
Met behoud van de toepassing van het eerste lid kan de Vlaamse Nutsregulator, tenzij dit decreet in een specifieke administratieve sanctie voorziet, een dwangsom opleggen, als de betrokken overtreder bij het verstrijken van de termijn die de Vlaamse Nutsregulator bepaalt, in gebreke blijft. De dwangsom mag niet minder dan 250 euro per dag
bedragen, noch meer dan 250.000 euro per dag, noch mag de dwangsom in totaal hoger zijn dan 5.000.000 euro of 3% van de omzet die de betrokken overtreder heeft gerealiseerd op de Vlaamse energiemarkt tijdens het laatste afgelopen boekjaar, als dat laatste bedrag lager is.
```

### flemish-energy-decree-2009 p-25ab17a2d359ba8d5e4db6b8 (cited)

```text
De Vlaamse Nutsregulator legt de netbeheerder of de warmte- of koudenetbeheerder bij het niet-naleven van de termijnen voor de heraansluiting van de elektriciteits- of aardgastoevoer, voor de toevoer van thermische energie en voor de herinschakeling van de stroombegrenzer in de budgetmeter een administratieve geldboete op van 1000 euro per dag die de termijn, vermeld in artikel 6.1.2, § 3, of artikel 6.2.2, § 3, overschrijdt, tenzij de netbeheerder of de koude- of warmtenetbeheerder kan aantonen dat de oorzaak van de overschrijding van de termijn niet aan hem te wijten is.
```

### flemish-energy-decree-2009 p-6d4d4f834712c3396b00b5e8 (context)

```text
§ 1. De Vlaamse Nutsregulator legt aan een certificaatplichtige de volgende administratieve boete op :
1° een boete van :
a) 125 euro per groenestroomcertificaat dat de certificaatplichtige tot en met 31 maart 2012 te weinig heeft ingediend bij de Vlaamse Nutsregulator in het kader van de certificatenverplichting, vermeld in artikel 7.1.10;
b) 118 euro per groenestroomcertificaat dat de certificaatplichtige op 31 maart 2013 te weinig heeft ingediend bij de Vlaamse Nutsregulator in het kader van de certificatenverplichting, vermeld in artikel 7.1.10;
c) 100 euro per groenestroomcertificaat dat de certificaatplichtige na 31 maart 2013 te weinig heeft ingediend bij de Vlaamse Nutsregulator in het kader van de certificatenverplichting, vermeld in artikel 7.1.10;
2° een boete van :
a) 41 euro per warmtekrachtcertificaat dat de certificaatplichtige tot en met 31 maart 2015 te weinig heeft ingediend bij de Vlaamse Nutsregulator in het kader van de certificatenverplichting, vermeld in artikel 7.1.11;
b) 38 euro per warmtekrachtcertificaat dat de certificaatplichtige na 31 maart 2015 te weinig heeft ingediend bij de Vlaamse Nutsregulator in het kader van de certificatenverplichting, vermeld in artikel 7.1.11.
3° een boete van 125 euro per groenewarmtecertificaat dat de certificaatplichtige te weinig heeft ingediend bij de Vlaamse Nutsregulator in het kader van de certificatenverplichting, vermeld in artikel 7.2.3.
§ 1/1. [... vernietigd bij arrest Grondwettelijk Hof nr. 154/2013 van 13 november 2013].
```

## lk-f1993458-f6e7-4a14-9f63-a95dbebde12d

- inputSha256: `72a985f9a5d91bf705b88c4eab0347177aee94c526dd031f9c65dc7ec40223bd`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-f1993458-f6e7-4a14-9f63-a95dbebde12d",
 "kind": "deadline",
 "title": "Flemish energy fine remission, reduction and payment deferral requests",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4819b631-7f3c-4896-8dbc-69b6f477665c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-5af851b30e6a433aad9e3ebd",
   "versionId": "1540874",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "§ 2. De ambtenaren, daartoe aangewezen door de Vlaamse Regering, beslissen over de gemotiveerde verzoeken om kwijtschelding, vermindering of uitstel van betaling van de administratieve geldboeten, vermeld in artikel 13.4.1, § 1, §§ 3, 4, 5, 6, 7 en 8, artikel 13.4.2, § 1, artikel 13.4.2/1, artikel 13.4.2/2 en artikel 13.4.3, § 1, die de betrokkene met een aangetekende brief aan hen richt. Het verzoek schorst de bestreden beslissing."
  },
  {
   "id": "e2",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-5af851b30e6a433aad9e3ebd",
   "versionId": "1540874",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "De in het eerste lid vermelde verzoeken worden binnen vijftien dagen, te rekenen vanaf de datum van de afgifte op de post van de in § 1, vermelde aangetekende brief, gericht aan de daartoe door de Vlaamse Regering aangewezen ambtenaren."
  },
  {
   "id": "e3",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-5af851b30e6a433aad9e3ebd",
   "versionId": "1540874",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "De beslissing van de daartoe door de Vlaamse Regering aangewezen ambtenaren wordt binnen dertig dagen, te rekenen vanaf de datum van de afgifte op de post van het in het eerste lid vermelde verzoek, ter kennis gebracht van de indiener van het verzoekschrift. Met een met redenen omklede aangetekende brief, gericht aan de indiener van het verzoek, kan de bevoegde ambtenaar de voormelde termijn eenmalig verlengen met dertig dagen."
  },
  {
   "id": "e4",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-5af851b30e6a433aad9e3ebd",
   "versionId": "1540874",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "Als de beslissing niet binnen de gestelde termijn is verzonden, wordt het verzoek geacht te zijn ingewilligd."
  }
 ],
 "actor": {
  "text": "Recipient of an administrative fine listed in article 13.4.4(2).",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "A reasoned request by registered mail suspends the contested decision and must be directed to designated officials within 15 days from posting of the notification under paragraph 1. Officials communicate their decision within 30 days from posting of the request, with one reasoned extension of 30 days. Failure to send a decision within the prescribed period means the request is deemed granted.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "P1-011 package rq-fa5b756d52c7318f0a36359912d42929. Archived Codex versions beginning 21 March 2026; verify authentic current text and commencement.",
  "Only the listed sanctions; verify notification, posting evidence, service, and computation of periods. Not a general appeal period.",
  "Independent review required. No executable rule; empty collections do not imply absence."
 ]
}
```

### flemish-energy-decree-2009 p-bb745408580e498276a93947 (context)

```text
§ 1. De betrokkene wordt van de beslissing tot het opleggen van de administratieve geldboete in kennis gesteld met een aangetekende brief met bericht van ontvangst. De met redenen omklede kennisgeving vermeldt het bedrag van de administratieve geldboete, de bepalingen die van belang zijn en de beroepsmogelijkheid.
```

### flemish-energy-decree-2009 p-5af851b30e6a433aad9e3ebd (cited)

```text
§ 2. De ambtenaren, daartoe aangewezen door de Vlaamse Regering, beslissen over de gemotiveerde verzoeken om kwijtschelding, vermindering of uitstel van betaling van de administratieve geldboeten, vermeld in artikel 13.4.1, § 1, §§ 3, 4, 5, 6, 7 en 8, artikel 13.4.2, § 1, artikel 13.4.2/1, artikel 13.4.2/2 en artikel 13.4.3, § 1, die de betrokkene met een aangetekende brief aan hen richt. Het verzoek schorst de bestreden beslissing.
De in het eerste lid vermelde verzoeken worden binnen vijftien dagen, te rekenen vanaf de datum van de afgifte op de post van de in § 1, vermelde aangetekende brief, gericht aan de daartoe door de Vlaamse Regering aangewezen ambtenaren.
De beslissing van de daartoe door de Vlaamse Regering aangewezen ambtenaren wordt binnen dertig dagen, te rekenen vanaf de datum van de afgifte op de post van het in het eerste lid vermelde verzoek, ter kennis gebracht van de indiener van het verzoekschrift. Met een met redenen omklede aangetekende brief, gericht aan de indiener van het verzoek, kan de bevoegde ambtenaar de voormelde termijn eenmalig verlengen met dertig dagen.
Als de beslissing niet binnen de gestelde termijn is verzonden, wordt het verzoek geacht te zijn ingewilligd.
```

### flemish-energy-decree-2009 p-df1add3a1a9b777cbb0dce5d (context)

```text
§ 3.Als de betrokkene het oneens is met de berekening van de administratieve geldboete die opgelegd is volgens artikel 13.4.1, § 2, artikel 13.4.2, § 2, en artikel 13.4.3, § 2, kan hij binnen tien dagen na de kennisgeving, vermeld in § 1, de ambtenaren die daartoe aangewezen zijn door de Vlaamse Regering per aangetekende brief op de hoogte brengen van de materiële vergissingen en rekenfouten die bij de berekening gemaakt zouden zijn. Na het verstrijken van die termijn is de beslissing definitief.
```

