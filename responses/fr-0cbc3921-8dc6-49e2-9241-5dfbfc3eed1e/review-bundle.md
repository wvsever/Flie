# Blind review bundle

Other reviewers' conclusions (`review`, `secondOpinions`) are removed. Do not open `docs/legal-knowledge/review/results/` or `docs/legal-knowledge/research-results/` for these IDs before your own assessment is written. Digest-bearing claims and limitations remain intact and may contain prior reviewer commentary; never attest blindness after seeing such conclusions.

## Checks run by the orchestrator

The orchestrator ran these corpus checks at the base commit. Copy the entries unchanged into the result's `checks` array and do not run the two checks yourself.

```json
[
 {
  "command": "python3 scripts/legal-review.py check --blind",
  "result": "PASS",
  "kind": "EVIDENCE",
  "seconds": 12.6,
  "detail": "run by the remote factory executor at dbdafb79fd78d5c5ed55b97a1ac1f193f13b04f6"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.2,
  "detail": "run by the remote factory executor at dbdafb79fd78d5c5ed55b97a1ac1f193f13b04f6"
 }
]
```

## lk-02b5a13e-f524-4f4e-a43a-522b45d09969

- inputSha256: `d3aed9dddb62a671c4a58436436afd9137858c73baf63e35abc3244918f3718e`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-c07c8ffbde4168f0df8f04c7 (context), flemish-energy-decree-2009/p-63acf5654125526d28906da7 (cited), flemish-energy-decree-2009/p-e68f5dee88768b24f2583436 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-02b5a13e-f524-4f4e-a43a-522b45d09969","kind":"reference","title":"Flemish energy-house loan processing and construction invoice evidence","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-63acf5654125526d28906da7","versionId":"1540857","versionStart":"2026-03-21","quote":"§1. In het kader van de uitvoering van hun taak, vermeld in artikel 9.1.1, 1°, van dit decreet, kunnen de energiehuizen de volgende persoonsgegevens of categorieën van persoonsgegevens opvragen en verwerken:"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-63acf5654125526d28906da7","versionId":"1540857","versionStart":"2026-03-21","quote":"3° de zakelijke rechten waarvan de kredietnemer houder is;"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-63acf5654125526d28906da7","versionId":"1540857","versionStart":"2026-03-21","quote":"4° de volgende gegevens over het gebouw waarvoor de kredietnemer een lening aanvraagt:"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-63acf5654125526d28906da7","versionId":"1540857","versionStart":"2026-03-21","quote":"a) de aard;"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-63acf5654125526d28906da7","versionId":"1540857","versionStart":"2026-03-21","quote":"b) de ligging;"},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-63acf5654125526d28906da7","versionId":"1540857","versionStart":"2026-03-21","quote":"c) de ouderdom;"},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-63acf5654125526d28906da7","versionId":"1540857","versionStart":"2026-03-21","quote":"d) de eigendom of zakelijke rechten die erop zijn gevestigd;"},{"id":"e8","sourceId":"flemish-energy-decree-2009","passageId":"p-63acf5654125526d28906da7","versionId":"1540857","versionStart":"2026-03-21","quote":"5° de gegevens over de uitgevoerde werken waarvoor de kredietnemer een lening aanvraagt, met inbegrip van de facturen;"},{"id":"e9","sourceId":"flemish-energy-decree-2009","passageId":"p-63acf5654125526d28906da7","versionId":"1540857","versionStart":"2026-03-21","quote":"6° de gegevens over de toekenning van een rentesubsidie, vermeld in artikel 8.2.3, §1, van dit decreet;"}],"actor":{"text":"Energy houses performing the statutory task under article 9.1.1(1).","evidenceIds":["e1"]},"action":{"text":"Article 9.1.4(1) enumerates personal-data categories that energy houses may request and process for their loan task, including building characteristics, property rights and records of completed works including invoices.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9"]},"limitations":["P1-011 package rq-f2ece3b5471b70290ab4e27ed2907510; archived Codex versions beginning 21 March 2026. Verify authentic current version and date conditions.","Only an energy-house statutory permission; it does not authorise Flie or a contractor to collect sensitive household information. The assigned fragment ends before further purpose, loan-type, lawful basis, minimisation and retention qualifications; read the complete version and implementing conditions.","Independent review required. No executable rule; empty collections do not imply absence."]}
```

## lk-07a7556d-223a-4b79-9d17-0d9b8cb39286

- inputSha256: `495d99ecd14ac5cc29e9ba834c340bbad7d49769856d8ec6581d83d0c240d3da`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-001705590680ba886ce2c417 (context), flemish-energy-decree-2009/p-65df673ccc6e6f9118963d39 (cited), flemish-energy-decree-2009/p-c07c8ffbde4168f0df8f04c7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-07a7556d-223a-4b79-9d17-0d9b8cb39286","kind":"deadline","title":"Flemish rooftop PV monitoring personal-data retention exception","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-65df673ccc6e6f9118963d39","versionId":"1540854","versionStart":"2026-03-21","quote":"De gegevens, vermeld in paragraaf 2 tot en met 5/1, worden opgenomen in de databank, vermeld in artikel 12.5.1."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-65df673ccc6e6f9118963d39","versionId":"1540854","versionStart":"2026-03-21","quote":"worden de persoonsgegevens, vermeld in paragraaf 5/1, gedurende een periode van tien jaar bewaard."}],"actor":{"text":"VEKA processing the specified categories of monitoring and enforcement personal data.","evidenceIds":["e1"]},"action":{"text":"Article 7.7.3(6) requires data in paragraphs 2 through 5/1 to enter the article 12.5.1 database; by derogation from that article, personal data in paragraph 5/1 are retained for ten years.","evidenceIds":["e1","e2"]},"timing":[{"text":"Ten-year retention applies to paragraph 5/1 personal data.","evidenceIds":["e2"]}],"limitations":["P1-011 package rq-f2ece3b5471b70290ab4e27ed2907510; archived Codex versions beginning 21 March 2026, as indexed. Verify authentic, current version and special implementing provisions.","Not a general contractor or Flie data-retention rule. Read paragraph 5/1 and article 12.5.1; verify lawful basis, controller and precise retention trigger.","Independent review required. No executable rule; empty collections do not imply absence."]}
```

## lk-098cf0bb-c677-4d5c-90ab-c7b5d2ab5a30

- inputSha256: `ccda6208398b44fb39e44d0e70e1f72af9be7a61bb0015583967d40d6b6fc571`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-2fc1b10550c8ae872d6e48f9 (context), flemish-energy-decree-2009/p-da003c3b939323a00dcfa9a2 (cited), flemish-energy-decree-2009/p-c58e20c97c2dee36e7c9c6f7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-098cf0bb-c677-4d5c-90ab-c7b5d2ab5a30","kind":"deadline","title":"Appeal against specified Flemish Utilities Regulator decisions","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-da003c3b939323a00dcfa9a2","versionId":"1507366","versionStart":"2025-01-01","quote":"Tegen de beslissingen die de Vlaamse Nutsregulator met toepassing van titel IV, hoofdstuk I, afdeling XII, heeft genomen, kan door iedere persoon die een belang aantoont, beroep aangetekend worden voor het Hof van Beroep te Brussel, dat zetelt zoals in kort geding."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-da003c3b939323a00dcfa9a2","versionId":"1507366","versionStart":"2025-01-01","quote":"Het beroep wordt, op straffe van onontvankelijkheid, die ambtshalve wordt uitgesproken, ingesteld bij ondertekend verzoekschrift dat wordt neergelegd ter griffie van het Hof van Beroep te Brussel binnen een termijn van dertig dagen vanaf de kennisgeving van de beslissing of, voor de belanghebbenden aan wie de beslissing niet ter kennis is gebracht, binnen een termijn van dertig dagen vanaf de publicatie van de beslissing, of, bij ontstentenis van publicatie, binnen een termijn van dertig dagen vanaf de kennisneming ervan. Het verzoekschrift wordt ter griffie neergelegd in zoveel exemplaren als er betrokken partijen zijn."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-da003c3b939323a00dcfa9a2","versionId":"1507366","versionStart":"2025-01-01","quote":"Binnen de drie werkdagen die volgen op de neerlegging van het verzoekschrift, wordt hiervan kennis gegeven via gerechtsbrief door de griffie van het Hof van Beroep aan alle partijen die door de verzoeker bij de zaak worden betrokken. De griffie van het Hof van Beroep vraagt de Vlaamse Nutsregulator het administratief dossier betreffende de aangevochten akte met het verzoekschrift bij de griffie neer te leggen. De neerlegging van het administratief dossier geschiedt ten laatste samen met de eerste conclusie van de Vlaamse Nutsregulator. Het administratief dossier kan door de partijen worden geraadpleegd bij de griffie van het Hof van Beroep vanaf de neerlegging ervan en tot de sluiting der debatten."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-da003c3b939323a00dcfa9a2","versionId":"1507366","versionStart":"2025-01-01","quote":"Het Hof van Beroep kan op verzoek van een partij of op eigen initiatief oordelen dat de rechtsgevolgen van de geheel of gedeeltelijk vernietigde beslissing geheel of gedeeltelijk in stand blijven of voorlopig in stand blijven voor een termijn die het bepaalt. Deze maatregel kan evenwel enkel worden bevolen om uitzonderlijke redenen die een aantasting van het legaliteitsbeginsel rechtvaardigen, bij een met bijzondere redenen omklede beslissing en na een tegensprekelijk debat. Deze beslissing moet ook rekening houden met de belangen van derden."}],"actor":{"text":"Interested person challenging qualifying regulator decision","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"File signed petition with Brussels Court of Appeal registry in number of copies corresponding to parties.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Interest demonstrated; decision under title IV chapter I section XII.","evidenceIds":["e1","e2","e3","e4"]}],"exceptions":[{"text":"Late appeal inadmissible ex officio; court may exceptionally preserve effects of annulled decision under specified conditions.","evidenceIds":["e1","e2","e3","e4"]}],"timing":[{"text":"30 days from notification, or for non-notified interested persons from publication or, absent publication, knowledge.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Article 4.1.34. Verify jurisdiction, precise trigger and procedural counting; not every regulator decision is covered.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-16eeb4c2-5960-4b2e-8e38-369fc52947a4

- inputSha256: `3ac0ecafb1490dc146f556222b38a1383daff4a80fab21a71d02991a5450751c`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-927258782300066d2303876b (context), flemish-energy-decree-2009/p-83e0d08655584ec53710c2f2 (cited), flemish-energy-decree-2009/p-529410c9bf64c567f14a77e5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-16eeb4c2-5960-4b2e-8e38-369fc52947a4","kind":"prohibition","title":"Closed distribution network operator storage and charging restrictions","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-83e0d08655584ec53710c2f2","versionId":"1424828","versionStart":"2021-06-07","quote":"De beheerder van een gesloten distributienet kan activiteiten inzake levering of productie van elektriciteit en aardgas ondernemen, mits zijn net minder dan 100 000 achterliggende afnemers bedient."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-83e0d08655584ec53710c2f2","versionId":"1424828","versionStart":"2021-06-07","quote":"Gesloten distributienetbeheerders mogen geen elektriciteitsopslagfaciliteiten bezitten, ontwikkelen, beheren of exploiteren."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-83e0d08655584ec53710c2f2","versionId":"1424828","versionStart":"2021-06-07","quote":"Gesloten distributienetbeheerders mogen geen oplaadpunten voor elektrische voertuigen bezitten, ontwikkelen, beheren of exploiteren, behalve als ze zelf particuliere oplaadpunten bezitten die uitsluitend voor eigen verbruik bestemd zijn."}],"actor":{"text":"Closed distribution network operator","evidenceIds":["e1","e2","e3"]},"action":{"text":"May undertake electricity and gas production or supply if network serves fewer than 100,000 downstream customers; must not own, develop, manage or operate electricity storage facilities or EV charging points.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"Private charging points solely for own consumption excepted from charging-point prohibition.","evidenceIds":["e1","e2","e3"]}],"quantities":[{"text":"Fewer than 100,000 downstream customers for supply/production activities.","evidenceIds":["e1","e2","e3"]}],"limitations":["Article 4.6.4. Verify network classification and scope of private charging exception; distinguish operator from independent site user.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-1d350e14-222a-4424-91d0-e8bd2d230633

- inputSha256: `e57829dd47a811d43180ced2edda253f497d42f9f15ea6dc9dc6da644696e2dc`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-364617f75ab4cddb0d404bbf (context), flemish-energy-decree-2009/p-b4defe7d5b5c1b4072f362bf (cited), flemish-energy-decree-2009/p-344b351dd1802cdfd3e1980d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-1d350e14-222a-4424-91d0-e8bd2d230633","kind":"reference","title":"Energy fraud inspector access and occupied-building safeguards","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-b4defe7d5b5c1b4072f362bf","versionId":"1413953","versionStart":"2021-01-01","quote":"Om alle nodige vaststellingen te verrichten, hebben de genoemde personeelsleden toegang tot de terreinen en de gebouwen. Tot bewoonde gebouwen hebben ze echter alleen toegang als ze aan een van de volgende voorwaarden voldoen:"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-b4defe7d5b5c1b4072f362bf","versionId":"1413953","versionStart":"2021-01-01","quote":"1° ze hebben de voorafgaande en schriftelijke toestemming van de bewoner of een daartoe gemachtigd persoon gekregen;"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-b4defe7d5b5c1b4072f362bf","versionId":"1413953","versionStart":"2021-01-01","quote":"2° ze werden ertoe voorafgaandelijk en schriftelijk gemachtigd door de politierechter. In dat geval hebben de genoemde personeelsleden alleen toegang tussen vijf uur 's morgens en eenentwintig uur 's avonds."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-b4defe7d5b5c1b4072f362bf","versionId":"1413953","versionStart":"2021-01-01","quote":"Indien de bewoner niettegenstaande een verleende toestemming of machtiging als vermeld in het vierde lid, de toegang verhindert, dan wordt de toekenning van subsidie of andere steun in het kader van dit decreet stopgezet of teruggevorderd."}],"actor":{"text":"Designated staff and resident","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Access land and buildings for necessary findings; enter occupied buildings only with prior written consent from resident or authorised person or prior written police-judge authorisation.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Energy fraud findings under article 13.1.7.","evidenceIds":["e1","e2","e3","e4"]}],"exceptions":[{"text":"Where resident blocks access despite consent or authorisation, subsidy or other support under decree is stopped or recovered.","evidenceIds":["e1","e2","e3","e4"]}],"timing":[{"text":"With judicial authorisation, access only between 05:00 and 21:00.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Article 13.1.7. Verify identity, authority, scope of consent or court order and other legal safeguards.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-26d0bc62-32af-4f48-9ed4-b1fc95fef6b9

- inputSha256: `8842a73eaeabd940ba192668a985d25b0b75f3880690603a7ceb9a57f5f69153`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-0bdfd8764df95ba7b277d968 (context), flemish-energy-decree-2009/p-72ebf91a9bee1c6684437964 (cited), flemish-energy-decree-2009/p-e8ee39f70dd8bcec39509c72 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-26d0bc62-32af-4f48-9ed4-b1fc95fef6b9","kind":"reference","title":"Delegated grant portal data accuracy procedure","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-72ebf91a9bee1c6684437964","versionId":"1504095","versionStart":"2024-05-27","quote":"§ 5. De Vlaamse Regering stelt de werkwijze vast die de diensten van de Vlaamse overheid die de Vlaamse Regering aanwijst, vermeld in paragraaf 2, eerste lid, of de distributienetbeheerder of zijn werkmaatschappij, vermeld in paragraaf 2, tweede lid, dient toe te passen om erop toe te zien dat de opgevraagde en verwerkte persoonsgegevens juist zijn en geactualiseerd worden."}],"actor":{"text":"Flemish Government","evidenceIds":["e1"]},"action":{"text":"Establish procedure for designated services or distribution network operator or operating company to ensure requested and processed personal data are accurate and updated.","evidenceIds":["e1"]},"limitations":["Article 12.6.1 §5. Verify actual procedure and controller obligations.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-2ca15e60-f60f-43ee-b2fa-0283ee3e0ee0

- inputSha256: `f731b7d252379e3a6b204f50e8d17fb4b93ea50b4970cc8d54dde98b5f4adb8e`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-9db00e05cf8d7cf30f223c69 (context), flemish-energy-decree-2009/p-35218e4af3ce3dedd082daad (cited), flemish-energy-decree-2009/p-0bdfd8764df95ba7b277d968 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-2ca15e60-f60f-43ee-b2fa-0283ee3e0ee0","kind":"reference","title":"Grant portal works invoices and necessary eligibility data","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-35218e4af3ce3dedd082daad","versionId":"1504095","versionStart":"2024-05-27","quote":"5° de gegevens over de uitgevoerde werken waarvoor een premie wordt aangevraagd, met inbegrip van facturen;"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-35218e4af3ce3dedd082daad","versionId":"1504095","versionStart":"2024-05-27","quote":"6° alle andere gegevens dan de gegevens, vermeld in punt 1° tot en met 5°, die verband houden met de premievoorwaarden die de Vlaamse Regering krachtens dit decreet of krachtens de Vlaamse Codex Wonen van 2021 vaststelt en die noodzakelijk zijn om de premie toe te kennen."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-35218e4af3ce3dedd082daad","versionId":"1504095","versionStart":"2024-05-27","quote":"Om na te gaan of de persoon namens wie de premie wordt aangevraagd, recht heeft op de premie, doet de dienst die de Vlaamse Regering conform paragraaf 2, eerste lid, aanwijst, de distributienetbeheerder of de werkmaatschappij conform artikel 6, lid 1, c), en artikel 9, lid 2, g), van de algemene verordening gegevensbescherming, een beroep op de bevoegde diensten van de Federale Overheidsdienst Financiën, op het Rijksregister, op de Kruispuntbank van de Sociale Zekerheid, op de lokale besturen en op het toegangsregister om digitaal toegang te krijgen tot de noodzakelijke gegevens conform de regelgeving over de bescherming van natuurlijke personen bij de verwerking van persoonsgegevens die van toepassing is bij de mededeling van persoonsgegevens, zoals ze, in voorkomend geval, op federaal of Vlaams niveau verder is of wordt gespecificeerd."}],"actor":{"text":"Designated service, distribution network operator or operating company","evidenceIds":["e1","e2","e3"]},"action":{"text":"May process works data including invoices and other necessary grant-eligibility information; obtain necessary data from listed public registries and authorities in accordance with applicable data protection law.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Grant application and necessity to assess entitlement.","evidenceIds":["e1","e2","e3"]}],"limitations":["Article 12.6.1 §3. Only specified actors and purposes; verify lawful basis and complete data categories.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-36a0bcb2-7751-40f3-af19-e7a1db612c1c

- inputSha256: `ba99ca09611dcd3f6a353bfea717447899eafed1e206555aa9d04102b524ffda`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-5fe265e27ad2c0fee6a192e8 (context), flemish-energy-decree-2009/p-9db00e05cf8d7cf30f223c69 (cited), flemish-energy-decree-2009/p-35218e4af3ce3dedd082daad (context)

```json
{"schemaVersion":"1.1.0","id":"lk-36a0bcb2-7751-40f3-af19-e7a1db612c1c","kind":"reference","title":"Statutory grant portal applicant and building data categories","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-9db00e05cf8d7cf30f223c69","versionId":"1504095","versionStart":"2024-05-27","quote":"§ 3. In het kader van het unieke loket, vermeld in paragraaf 1, kunnen de volgende persoonsgegevens of categorieën van persoonsgegevens opgevraagd en verwerkt worden:"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-9db00e05cf8d7cf30f223c69","versionId":"1504095","versionStart":"2024-05-27","quote":"1° de volgende gegevens over de premieaanvrager of de persoon namens wie de premie wordt aangevraagd:"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-9db00e05cf8d7cf30f223c69","versionId":"1504095","versionStart":"2024-05-27","quote":"a) het huidige adres en de vorige adressen en de contactgegevens;"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-9db00e05cf8d7cf30f223c69","versionId":"1504095","versionStart":"2024-05-27","quote":"b) de gezinssamenstelling, de personen ten laste en de personen die samenwonen met de persoon namens wie de premie wordt aangevraagd;"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-9db00e05cf8d7cf30f223c69","versionId":"1504095","versionStart":"2024-05-27","quote":"c) de handicap van de persoon namens wie de premie wordt aangevraagd, of van de personen die samenwonen met de persoon namens wie de premie wordt aangevraagd;"},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-9db00e05cf8d7cf30f223c69","versionId":"1504095","versionStart":"2024-05-27","quote":"d) de burgerlijke staat;"},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-9db00e05cf8d7cf30f223c69","versionId":"1504095","versionStart":"2024-05-27","quote":"2° de volgende gegevens over het inkomen van de persoon namens wie de premie wordt aangevraagd, of het inkomen van de personen met wie de persoon samenwoont namens wie de premie wordt aangevraagd, voor de premies waar een inkomensgrens van toepassing is:"},{"id":"e8","sourceId":"flemish-energy-decree-2009","passageId":"p-9db00e05cf8d7cf30f223c69","versionId":"1504095","versionStart":"2024-05-27","quote":"a) het gezamenlijk belastbaar inkomen;"},{"id":"e9","sourceId":"flemish-energy-decree-2009","passageId":"p-9db00e05cf8d7cf30f223c69","versionId":"1504095","versionStart":"2024-05-27","quote":"b) het afzonderlijk belastbaar inkomen;"},{"id":"e10","sourceId":"flemish-energy-decree-2009","passageId":"p-9db00e05cf8d7cf30f223c69","versionId":"1504095","versionStart":"2024-05-27","quote":"c) het leefloon;"},{"id":"e11","sourceId":"flemish-energy-decree-2009","passageId":"p-9db00e05cf8d7cf30f223c69","versionId":"1504095","versionStart":"2024-05-27","quote":"d) de inkomensvervangende tegemoetkoming aan personen met een handicap;"},{"id":"e12","sourceId":"flemish-energy-decree-2009","passageId":"p-9db00e05cf8d7cf30f223c69","versionId":"1504095","versionStart":"2024-05-27","quote":"e) de beroepsinkomsten die van belasting vrijgesteld zijn, uit het buitenland of verworven bij een Europese of internationale instelling;"},{"id":"e13","sourceId":"flemish-energy-decree-2009","passageId":"p-9db00e05cf8d7cf30f223c69","versionId":"1504095","versionStart":"2024-05-27","quote":"3° de zakelijke rechten waarvan de persoon namens wie de premie wordt aangevraagd, houder is;"},{"id":"e14","sourceId":"flemish-energy-decree-2009","passageId":"p-9db00e05cf8d7cf30f223c69","versionId":"1504095","versionStart":"2024-05-27","quote":"4° de volgende gegevens over het gebouw of de energieopwekkingsinstallatie waarvoor een premie wordt aangevraagd:"},{"id":"e15","sourceId":"flemish-energy-decree-2009","passageId":"p-9db00e05cf8d7cf30f223c69","versionId":"1504095","versionStart":"2024-05-27","quote":"a) de aard;"},{"id":"e16","sourceId":"flemish-energy-decree-2009","passageId":"p-9db00e05cf8d7cf30f223c69","versionId":"1504095","versionStart":"2024-05-27","quote":"b) de ligging;"},{"id":"e17","sourceId":"flemish-energy-decree-2009","passageId":"p-9db00e05cf8d7cf30f223c69","versionId":"1504095","versionStart":"2024-05-27","quote":"c) de ouderdom;"},{"id":"e18","sourceId":"flemish-energy-decree-2009","passageId":"p-9db00e05cf8d7cf30f223c69","versionId":"1504095","versionStart":"2024-05-27","quote":"d) de eigendom of zakelijke rechten die erop zijn gevestigd;"},{"id":"e19","sourceId":"flemish-energy-decree-2009","passageId":"p-9db00e05cf8d7cf30f223c69","versionId":"1504095","versionStart":"2024-05-27","quote":"e) de EAN-code van het toegangspunt;"},{"id":"e20","sourceId":"flemish-energy-decree-2009","passageId":"p-9db00e05cf8d7cf30f223c69","versionId":"1504095","versionStart":"2024-05-27","quote":"f) het energieprestatiecertificaat;"}],"actor":{"text":"Statutory grant portal processing actors","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15","e16","e17","e18","e19","e20"]},"action":{"text":"May request and process specified applicant/household data, income data where income limit applies, property rights and building or generation-installation attributes, including EAN and EPC.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15","e16","e17","e18","e19","e20"]},"conditions":[{"text":"Relevant grant application and statutory processing scope; income categories only for grants subject to income limit.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15","e16","e17","e18","e19","e20"]}],"limitations":["Article 12.6.1 §3 points 1–4. Read with points 5–6 and statutory limitations on disability status, necessity, authorised personnel, legal basis and security. No private collection right inferred.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-energy-decree-2009 p-c07c8ffbde4168f0df8f04c7 (context by lk-02b5a13e-f524-4f4e-a43a-522b45d09969, lk-07a7556d-223a-4b79-9d17-0d9b8cb39286)

```text
Een overheidsinstantie die een verwarmd of gekoeld gebouw of gebouweenheid gebruikt waarvan het zelf geen volle eigenaar is of waarvoor het niet over een erfpacht of opstalrecht beschikt, treedt in onderhandeling over het sluiten van een overeenkomst met respectievelijk de volle eigenaar, erfpachtgever of opstalgever van het gebouw of de gebouweenheid in kwestie met het oog op de renovatie van het gebouw of de gebouweenheid tot de minimale energieprestatieniveaus, vermeld in artikel 7.8.2, §1.
De onderhandeling, vermeld in het eerste lid, vindt minstens plaats in de volgende gevallen:
1° het gebruiksrecht van de overheidsinstantie op het gebouw wordt verlengd; 2° aan het gebouw worden stedenbouwkundige handelingen uitgevoerd als ver-
meld in artikel 4.2.1, 1°, 6° en 7°, van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009;
3° er worden meldingsplichtige handelingen uitgevoerd als vermeld in artikel 2, 3, 4 en 5/1 van het besluit van de Vlaamse Regering van 16 juli 2010 betreffende de meldingsplichtige handelingen ter uitvoering van de Vlaamse Codex Ruimtelijke Ordening.
Als de partijen niet tot een minnelijke overeenkomst komen, wordt het geschil voorgelegd aan de vrederechter.
```

### flemish-energy-decree-2009 p-63acf5654125526d28906da7 (cited by lk-02b5a13e-f524-4f4e-a43a-522b45d09969)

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

### flemish-energy-decree-2009 p-e68f5dee88768b24f2583436 (context by lk-02b5a13e-f524-4f4e-a43a-522b45d09969)

```text
7° alle andere gegevens dan de gegevens, vermeld in punt 1° tot en met 6°, die verband houden met de leningsvoorwaarden die de Vlaamse Regering krachtens dit decreet of krachtens de Vlaamse Codex Wonen van 2021 vaststelt en die noodzakelijk zijn om de lening toe te kennen.
De Vlaamse Regering bepaalt voor welk type lening welke persoonsgegevens of categorieën van persoonsgegevens opgevraagd en verwerkt kunnen worden.
Om na te gaan of de kredietnemer recht heeft op de lening, kan het energiehuis, conform artikel 6, lid 1, c), en artikel 9, lid 2, g), van de algemene verordening gegevensbescherming, een beroep doen op de bevoegde diensten van de Federale Overheidsdienst Financiën, op het Rijksregister, op de Kruispuntbank van de Sociale Zekerheid, op het VEKA, op de lokale besturen, op het uniek loket in de zin van artikel 12.6.1 van dit decreet en artikel 5.75/1 van de Vlaamse Codex Wonen van 2021 en op het toegangsregister om digitaal toegang te krijgen tot de noodzakelijke gegevens, conform de regelgeving over de bescherming van natuurlijke personen bij de verwerking van persoonsgegevens die van toepassing is bij de mededeling van persoonsgegevens, zoals ze, in voorkomend geval, op federaal of Vlaams niveau verder is of wordt gespecificeerd.
Voor de unieke identificatie van de betrokkene kan het ondernemingsnummer, het rijksregisternummer of het vreemdelingennummer opgevraagd en verwerkt worden.
De vastgestelde handicap van de kredietnemer of zijn inwonende gezinsleden wordt opgevraagd en verwerkt conform artikel 9, lid 2, g), van de algemene verordening gegevensbescherming. De gegevens over een handicap worden opgevraagd en verwerkt om het aantal personen ten laste te bepalen. Alleen het statuut van de persoon kan worden opgevraagd en verwerkt.
Voor de verwerking van persoonsgegevens in het kader van de toekenning van een lening zijn de energiehuizen de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming.
De Vlaamse Regering bepaalt voor de verwerking van persoonsgegevens een bewaartermijn. De voormelde termijn is niet langer dan noodzakelijk is voor de toepassing van de regels die bij of krachtens dit artikel en artikel 8.2.2 zijn vastgesteld, of voor de toepassing van artikel 13.4.13, en is niet langer dan dertig jaar.
```

### flemish-energy-decree-2009 p-001705590680ba886ce2c417 (context by lk-07a7556d-223a-4b79-9d17-0d9b8cb39286)

```text
§5. Op eenvoudig verzoek krijgt het VEKA voor de toepassing van de verplichting, vermeld in paragraaf 1, van het kadaster en de bewaarder der hypotheken, elk voor het eigen ambtsgebied, kosteloos toegang tot de documenten betreffende de eigendom en het gebruik van gebouwen of een kosteloze kopie daarvan.
§5/1. Het VEKA kan voor de uitvoering van zijn taken in het kader van de monitoring, opvolging en handhaving van de verplichtingen, vermeld in paragraaf 1, de volgende persoonsgegevens of categorieën van persoonsgegevens opvragen en verwerken:
1° de authentieke aktes over de eigendom en het gebruik van gebouwen, vermeld in paragraaf 1;
2° de omgevingsvergunningen voor sloop of de omgevingsvergunningen met betrekking tot de plaatsing van installaties om te voldoen aan de verplichting, vermeld in paragraaf 1;
3° de gegevens over een beroep bij een administratief rechtscollege betreffende de omgevingsvergunningen, vermeld in punt 2°;
4° de gegevens over faillissementsprocedures of de gerechtelijke reorganisatie van de eigenaars, erfpachters of opstalhouders van gebouwen, vermeld in paragraaf 1.
```

### flemish-energy-decree-2009 p-65df673ccc6e6f9118963d39 (cited by lk-07a7556d-223a-4b79-9d17-0d9b8cb39286)

```text
§6. De gegevens, vermeld in paragraaf 2 tot en met 5/1, worden opgenomen in de databank, vermeld in artikel 12.5.1.
In afwijking van artikel 12.5.1, §4, eerste lid, worden de persoonsgegevens, vermeld in paragraaf 5/1, gedurende een periode van tien jaar bewaard.
```

### flemish-energy-decree-2009 p-2fc1b10550c8ae872d6e48f9 (context by lk-098cf0bb-c677-4d5c-90ab-c7b5d2ab5a30)

```text
§ 4. De tarieven die van toepassing zijn, kunnen niet met terugwerkende kracht worden aangepast, zonder echter afbreuk te doen aan de verrekening van de saldi, of de compensatiemaatregelen na voorlopige tarieven.
```

### flemish-energy-decree-2009 p-da003c3b939323a00dcfa9a2 (cited by lk-098cf0bb-c677-4d5c-90ab-c7b5d2ab5a30)

```text
Tegen de beslissingen die de Vlaamse Nutsregulator met toepassing van titel IV, hoofdstuk I, afdeling XII, heeft genomen, kan door iedere persoon die een belang aantoont, beroep aangetekend worden voor het Hof van Beroep te Brussel, dat zetelt zoals in kort geding.
Het beroep wordt, op straffe van onontvankelijkheid, die ambtshalve wordt uitgesproken, ingesteld bij ondertekend verzoekschrift dat wordt neergelegd ter griffie van het Hof van Beroep te Brussel binnen een termijn van dertig dagen vanaf de kennisgeving van de beslissing of, voor de belanghebbenden aan wie de beslissing niet ter kennis is gebracht, binnen een termijn van dertig dagen vanaf de publicatie van de beslissing, of, bij ontstentenis van publicatie, binnen een termijn van dertig dagen vanaf de kennisneming ervan. Het verzoekschrift wordt ter griffie neergelegd in zoveel exemplaren als er betrokken partijen zijn.
Binnen de drie werkdagen die volgen op de neerlegging van het verzoekschrift, wordt hiervan kennis gegeven via gerechtsbrief door de griffie van het Hof van Beroep aan alle partijen die door de verzoeker bij de zaak worden betrokken. De griffie van het Hof van Beroep vraagt de Vlaamse Nutsregulator het administratief dossier betreffende de aangevochten akte met het verzoekschrift bij de griffie neer te leggen. De neerlegging van het administratief dossier geschiedt ten laatste samen met de eerste conclusie van de Vlaamse Nutsregulator. Het administratief dossier kan door de partijen worden geraadpleegd bij de griffie van het Hof van Beroep vanaf de neerlegging ervan en tot de sluiting der debatten.
Het Hof van Beroep kan op verzoek van een partij of op eigen initiatief oordelen dat de rechtsgevolgen van de geheel of gedeeltelijk vernietigde beslissing geheel of gedeeltelijk in stand blijven of voorlopig in stand blijven voor een termijn die het bepaalt. Deze maatregel kan evenwel enkel worden bevolen om uitzonderlijke redenen die een aantasting van het legaliteitsbeginsel rechtvaardigen, bij een met bijzondere redenen omklede beslissing en na een tegensprekelijk debat. Deze beslissing moet ook rekening houden met de belangen van derden.
```

### flemish-energy-decree-2009 p-c58e20c97c2dee36e7c9c6f7 (context by lk-098cf0bb-c677-4d5c-90ab-c7b5d2ab5a30)

```text
Partijen die een klacht hebben over de verplichtingen van een elektriciteitsdistributienetbeheerder, een aardgasdistributienetbeheerder, de beheerder van het plaatselijk vervoernet van elektriciteit of een beheerder van een gesloten distributienet op grond van titel IV, V, VI en VII, hoofdstuk I tot en met IV, van dit decreet of de uitvoeringsbepalingen ervan, kunnen het geschil schriftelijk ter bemiddeling voorleggen aan de Vlaamse Nutsregulator. De Vlaamse Nutsregulator stelt de bemiddelingsprocedure vast.
De Vlaamse Nutsregulator is niet verplicht om te bemiddelen als: 1° de indiener geen belang kan aantonen;
2° de klacht kennelijk ongegrond is; 3° de klacht kennelijk onredelijk is;
4° de klacht betrekking heeft op feiten:
a) waarover de indiener eerder een klacht heeft ingediend die conform de toepasselijke decretale regeling is behandeld;
b) waarover al een klacht in behandeling is bij de Vlaamse Ombudsdienst.
```

### flemish-energy-decree-2009 p-927258782300066d2303876b (context by lk-16eeb4c2-5960-4b2e-8e38-369fc52947a4)

```text
De aanbieders van energiediensten, dienstverleners van flexibiliteit en aggregatoren verwerken technische gegevens, relationele gegevens en meetgegevens, waartoe zij via de netbeheerder of zijn werkmaatschappij overeenkomstig artikel 4.1.22/5 toegang hebben, met het oog op klantbeheer en het aanbieden van diensten.
Alle technische gegevens, relationele gegevens en meetgegevens, vermeld in het eerste lid, kunnen ook persoonsgegevens zijn.
Voor de verwerkingen van persoonsgegevens in het kader van de doeleinden, vermeld in het eerste lid, zijn de aanbieders van energiediensten de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming.
```

### flemish-energy-decree-2009 p-83e0d08655584ec53710c2f2 (cited by lk-16eeb4c2-5960-4b2e-8e38-369fc52947a4)

```text
De beheerder van een gesloten distributienet kan activiteiten inzake levering of productie van elektriciteit en aardgas ondernemen, mits zijn net minder dan 100 000 achterliggende afnemers bedient.
Gesloten distributienetbeheerders mogen geen elektriciteitsopslagfaciliteiten bezitten, ontwikkelen, beheren of exploiteren.
Gesloten distributienetbeheerders mogen geen oplaadpunten voor elektrische voertuigen bezitten, ontwikkelen, beheren of exploiteren, behalve als ze zelf particuliere oplaadpunten bezitten die uitsluitend voor eigen verbruik bestemd zijn.
```

### flemish-energy-decree-2009 p-529410c9bf64c567f14a77e5 (context by lk-16eeb4c2-5960-4b2e-8e38-369fc52947a4)

```text
De beheerder van het gesloten distributienet onthoudt zich van elke vorm van discriminatie tussen aardgasinvoerders, evenwichtsverantwoordelijken, bevrachters, leveranciers, aanbieders van energiediensten met inbegrip van aggregatoren en dienstverleners van flexibiliteit, tussenpersonen, achterliggende netgebruikers en categorieën van achterliggende netgebruikers.
```

### flemish-energy-decree-2009 p-364617f75ab4cddb0d404bbf (context by lk-1d350e14-222a-4424-91d0-e8bd2d230633)

```text
De Vlaamse Regering kan verplichtingen opleggen aan de overheidsdiensten en instellingen, die aan een groot aantal personen overheidsdiensten verstrekken en die derhalve vaak door het grote publiek bezocht worden, om het VEKA accurate, volledige en consistente mededeling te doen betreffende de uitvoering van de verplichtingen, vermeld in artikel 11.2.1, § 2. De Vlaamse Regering bepaalt de rapporteringstermijn en -wijze van de te verstrekken gegevens.
```

### flemish-energy-decree-2009 p-b4defe7d5b5c1b4072f362bf (cited by lk-1d350e14-222a-4424-91d0-e8bd2d230633)

```text
De Vlaamse Regering wijst binnen de grenzen en onder de voorwaarden die ze bepaalt, de personeelsleden van de netbeheerders of de werkmaatschappij aan om energiefraude te detecteren en vast te stellen door middel van zintuiglijke waarneming of door gebruik te maken van meetgegevens in een verslag van vaststelling.
De Vlaamse Regering kan nadere regels vastleggen met betrekking tot de vorm en de inhoud van het verslag van vaststelling en de voorwaarden waaronder dit ter kennis wordt gebracht aan de betrokkene. De Vlaamse Regering bepaalt de voorwaarden waaronder een betrokkene bezwaar kan maken tegen de in het verslag vermelde feiten.
Wanneer het verslag van vaststelling betrekking heeft op een van de feiten, vermeld in artikel 13.4.11, 1° tot en met 4°, dan maakt de netbeheerder dit definitieve verslag over aan het VEKA.
Om alle nodige vaststellingen te verrichten, hebben de genoemde personeelsleden toegang tot de terreinen en de gebouwen. Tot bewoonde gebouwen hebben ze echter alleen toegang als ze aan een van de volgende voorwaarden voldoen:
1° ze hebben de voorafgaande en schriftelijke toestemming van de bewoner of een daartoe gemachtigd persoon gekregen;
2° ze werden ertoe voorafgaandelijk en schriftelijk gemachtigd door de politierechter. In dat geval hebben de genoemde personeelsleden alleen toegang tussen vijf uur 's morgens en eenentwintig uur 's avonds.
Indien de bewoner niettegenstaande een verleende toestemming of machtiging als vermeld in het vierde lid, de toegang verhindert, dan wordt de toekenning van subsidie of andere steun in het kader van dit decreet stopgezet of teruggevorderd.
```

### flemish-energy-decree-2009 p-344b351dd1802cdfd3e1980d (context by lk-1d350e14-222a-4424-91d0-e8bd2d230633)

```text
§ 1. Bij niet-naleving van een actieverplichting, vastgelegd in artikel 7.6.1, kan het VEKA aan de brandstofleverancier een administratieve geldboete opleggen die niet lager mag zijn dan 1000 euro en niet hoger dan 1 % van de omzet die de betrokken overtreder heeft gerealiseerd op de Vlaamse energiemarkt tijdens het laatste afgelopen boekjaar.
```

### flemish-energy-decree-2009 p-0bdfd8764df95ba7b277d968 (context by lk-26d0bc62-32af-4f48-9ed4-b1fc95fef6b9, lk-2ca15e60-f60f-43ee-b2fa-0283ee3e0ee0)

```text
§ 4. De verwerkte gegevens over de premieaanvragen worden bij het unieke loket tot vijftien jaar na de beslissing tot weigering of tot uitbetaling van de premie bewaard.
In afwijking van het eerste lid worden de gegevens bij de premies die maar één keer kunnen worden verkregen, of waarbij er meer dan vijftien jaar moet zijn verstreken tussen verschillende premieaanvragen, bewaard voor de tijd die noodzakelijk is om die subsidieregels te kunnen handhaven of toepassen.
```

### flemish-energy-decree-2009 p-72ebf91a9bee1c6684437964 (cited by lk-26d0bc62-32af-4f48-9ed4-b1fc95fef6b9)

```text
§ 5. De Vlaamse Regering stelt de werkwijze vast die de diensten van de Vlaamse overheid die de Vlaamse Regering aanwijst, vermeld in paragraaf 2, eerste lid, of de distributienetbeheerder of zijn werkmaatschappij, vermeld in paragraaf 2, tweede lid, dient toe te passen om erop toe te zien dat de opgevraagde en verwerkte persoonsgegevens juist zijn en geactualiseerd worden.
```

### flemish-energy-decree-2009 p-e8ee39f70dd8bcec39509c72 (context by lk-26d0bc62-32af-4f48-9ed4-b1fc95fef6b9)

```text
§ 6. Dit artikel doet geen afbreuk aan de toepassing van de bepalingen van titel V, artikel 7.5.1 en 12.4.1, van dit decreet.
```

### flemish-energy-decree-2009 p-9db00e05cf8d7cf30f223c69 (cited by lk-2ca15e60-f60f-43ee-b2fa-0283ee3e0ee0, lk-36a0bcb2-7751-40f3-af19-e7a1db612c1c)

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

### flemish-energy-decree-2009 p-35218e4af3ce3dedd082daad (cited by lk-2ca15e60-f60f-43ee-b2fa-0283ee3e0ee0, lk-36a0bcb2-7751-40f3-af19-e7a1db612c1c)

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

### flemish-energy-decree-2009 p-5fe265e27ad2c0fee6a192e8 (context by lk-36a0bcb2-7751-40f3-af19-e7a1db612c1c)

```text
§ 2. De diensten van de Vlaamse overheid die de Vlaamse Regering aanwijst, worden belast met de behandeling van premieaanvragen in het kader van het unieke loket, vermeld in het paragraaf 1. De Vlaamse Regering bepaalt welke premies onder dat unieke loket vallen.
In het kader van het unieke loket, vermeld in paragraaf 1, kan de Vlaamse Regering de distributienetbeheerder of zijn werkmaatschappij bepaalde taken toekennen die verband houden met de behandeling en de verwerking van premieaanvragen en die verband houden met de uitbetaling van premies voor werkzaamheden aan gebouwen, om rationeel energiegebruik te bevorderen of voor energieopwekkingsinstallaties. De Vlaamse Regering bepaalt voor welke type premies dat van toepassing is en wijst de diensten van de Vlaamse overheid of de energiehuizen aan die daarbij worden betrokken. De distributienetbeheerder of zijn werkmaatschappij kan voor zijn taken in het kader van het unieke loket een vergoeding krijgen die de Vlaamse Regering bepaalt.
De Vlaamse Regering kan nadere voorwaarden en modaliteiten vastleggen voor de gegevensuitwisseling tussen de diensten van de Vlaamse overheid, vermeld in het eerste lid, en de distributienetbeheerder of zijn werkmaatschappij, vermeld in het tweede lid.
```

