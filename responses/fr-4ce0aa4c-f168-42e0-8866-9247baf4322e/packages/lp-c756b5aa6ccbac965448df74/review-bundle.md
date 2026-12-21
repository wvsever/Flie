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
  "seconds": 10.4,
  "detail": "run by the remote factory executor at 7dfa219ecce12dfb491440f6eca3a5c3e310127c"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.4,
  "detail": "run by the remote factory executor at 7dfa219ecce12dfb491440f6eca3a5c3e310127c"
 }
]
```

## lk-6a6add14-4ec8-489f-b15b-e15a72669f26

- inputSha256: `8a4b1d69e504ba558dbee8c04f415a8f7f1e99ecad1b3c6f033e700d2c37351e`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-ee8bcc74ff7873c4df4fdd11 (context), flemish-energy-decree-2009/p-fb6a1a2525d03ee23247fc14 (cited), flemish-energy-decree-2009/p-29b0d3c668ddc8c562597b08 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6a6add14-4ec8-489f-b15b-e15a72669f26","kind":"deadline","title":"VEKA EPB noncompliance penalty period","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-fb6a1a2525d03ee23247fc14","versionId":"1490038","versionStart":"2023-12-17","quote":"Als uit de EPB-aangifte blijkt dat de EPB-eisen vermeld in artikel 11.1.1, § 1, niet werden gerespecteerd, legt het VEKA, tot vijf jaar na de indiening van de EPB-aangifte, de aangifteplichtige een administratieve geldboete op van :"}],"actor":{"text":"VEKA","evidenceIds":["e1"]},"action":{"text":"Impose an administrative fine on the EPB declarant where the declaration demonstrates noncompliance with article 11.1.1 §1.","evidenceIds":["e1"]},"conditions":[{"text":"EPB declaration shows breach of the specified requirements.","evidenceIds":["e1"]}],"timing":[{"text":"Up to five years after submission of the EPB declaration.","evidenceIds":["e1"]}],"limitations":["Article 13.4.6 §1; rate schedule, other paragraphs and municipal sanctions need separate assessment.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-6bb25ab1-48fd-4ca9-bb87-20f046216f90

- inputSha256: `0937abc39cf5e2bf99466111fa7053c816383f56d3c5684b5c8704372313b42f`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-ab7b1c78f25d4610be07392a (context), flemish-energy-decree-2009/p-0f9964a88348a9a114559561 (cited), flemish-energy-decree-2009/p-da443c5837b97a3caffcd889 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6bb25ab1-48fd-4ca9-bb87-20f046216f90","kind":"obligation","title":"Quarterly reporting by fuel-oil boiler installers","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-0f9964a88348a9a114559561","versionId":"1437180","versionStart":"2022-01-01","quote":"Vanaf 1 april 2022 rapporteren de installateurs van stookolieketels per kwartaal aan het VEKA een lijst met adressen van de residentiële en niet-residentiële gebouwen waarin ze gedurende het vorige kwartaal een of meer stookolieketels of ketellichamen hebben geïnstalleerd of vervangen."}],"actor":{"text":"Fuel-oil boiler installers.","evidenceIds":["e1"]},"action":{"text":"Report to VEKA addresses of residential and non-residential buildings where they installed or replaced at least one oil boiler or boiler body in the preceding quarter.","evidenceIds":["e1"]},"timing":[{"text":"Quarterly, from 1 April 2022 in the archived wording.","evidenceIds":["e1"]}],"limitations":["Article 11.1/1.4; verify current reporting format, exact filing deadline and whether reporting remains in force.","Archived source wording only. Verify authentic publication, later amendments, effective dates, related provisions and actual applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-6c15974f-6a5a-45ed-9fa0-a73b44a90e95

- inputSha256: `6c1d25a4abc62999df59f78c7e262ace587320a351faafaa29a49f408bd19749`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-e4ac82810b81b45132459c17 (context), flemish-energy-decree-2009/p-5ab220046569b68baec21c40 (cited), flemish-energy-decree-2009/p-0dd8b0c7c5e81b22011767ca (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6c15974f-6a5a-45ed-9fa0-a73b44a90e95","kind":"obligation","title":"Appointment of an EPB reporter before works","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-5ab220046569b68baec21c40","versionId":"1312298","versionStart":"2017-03-30","quote":"Voor werken en handelingen aan gebouwen waarvoor met toepassing van artikel 11.1.1, § 1, EPB-eisen gelden, stelt de aangifteplichtige voor de aanvang van de werken en handelingen een verslaggever aan."}],"actor":{"text":"Person responsible for the EPB declaration.","evidenceIds":["e1"]},"action":{"text":"Appoint an EPB reporter.","evidenceIds":["e1"]},"conditions":[{"text":"Works and acts on buildings subject to EPB requirements under article 11.1.1 §1.","evidenceIds":["e1"]}],"timing":[{"text":"Before the start of works and acts.","evidenceIds":["e1"]}],"limitations":["Article 11.1.6/1 §1; verify responsibility under article 11.1.9 and reporter eligibility.","Archived source wording only. Verify authentic publication, later amendments, effective dates, related provisions and actual applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-6ec2968b-65c2-48f0-aae2-1219cef529b5

- inputSha256: `e54d9f3e023496d68e18d2d5cc706c8fbee70e1db461f5a7a4a37e234df81933`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-3a5dd6497585204cfd8687e7 (context), flemish-energy-decree-2009/p-74bb3e2d66fbee3a79abea19 (cited), flemish-energy-decree-2009/p-dfeb62cf8896024d4cdb35d9 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6ec2968b-65c2-48f0-aae2-1219cef529b5","kind":"deadline","title":"Historical direct line or pipeline authorisation lapse","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-74bb3e2d66fbee3a79abea19","versionId":"1490043","versionStart":"2023-12-17","quote":"In afwijking van artikel 4.5.1, §2, zevende lid, vervalt de beslissing tot toelating van een directe lijn of een directe leiding die op grond van artikel 4.5.1, §2, is verleend voor de datum van de inwerkingtreding van dit artikel, vijf jaar na de datum van de inwerkingtreding van dit artikel, bij gebrek aan indienststelling van de directe lijn of directe leiding."}],"actor":{"text":"Holder of direct line or pipeline authorisation","evidenceIds":["e1"]},"action":{"text":"Authorisation granted under article 4.5.1 §2 before effective date of this article lapses if direct line or pipeline has not entered service within specified period.","evidenceIds":["e1"]},"conditions":[{"text":"Authorisation granted before effective date of article 15.3.5/7.","evidenceIds":["e1"]}],"timing":[{"text":"Five years after article enters into force.","evidenceIds":["e1"]}],"limitations":["Article 15.3.5/7. Verify article effective date and actual commissioning; do not calculate absolute date without verification.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-70b63e86-41a2-4f20-a2d8-d6be8a12c47e

- inputSha256: `7adc1c9899c6dbd2213174f8237b49b4b41e251859eb1d430acf2db9247be586`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-f9cbe443d9dacc3d90df09df (context), flemish-energy-decree-2009/p-7dde096b6596b4ea2102265b (cited), flemish-energy-decree-2009/p-dfe2f351bd4dd0d3d8658448 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-70b63e86-41a2-4f20-a2d8-d6be8a12c47e","kind":"obligation","title":"Residential levy tariff domicile notification and correction","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-7dde096b6596b4ea2102265b","versionId":"1492785","versionStart":"2024-01-01","quote":"§ 1/1. Voor het toepassen van het tarief, vermeld in artikel 14.1.2, eerste lid, 1°, brengt elke elektriciteitsdistributienetbeheerder tegen uiterlijk de vijftiende dag van elke maand en dit voor het eerst uiterlijk op 15 april 2018 iedere toegangshouder op de hoogte van het feit of er op het adres van de afnamepunten waarvoor die toegangshouder als dusdanig in het toegangsregister van die elektriciteitsdistributienetbeheerder staat geregistreerd op de eerste dag van de vorige maand minstens één natuurlijke persoon was gedomicilieerd."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-7dde096b6596b4ea2102265b","versionId":"1492785","versionStart":"2024-01-01","quote":"In afwijking van eerste lid brengt elke elektriciteitsdistributienetbeheerder voor het toepassen van het tarief, vermeld in artikel 14.1.2, eerste lid, 1°, vanaf 1 januari 2019 tegen uiterlijk de eerste dag van elke maand iedere toegangshouder op de hoogte van het feit of er op het adres van de afnamepunten waarvoor die toegangshouder als dusdanig in het toegangsregister van die elektriciteitsdistributienetbeheerder staat geregistreerd op de eerste dag van de vorige maand minstens één natuurlijke persoon was gedomicilieerd."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-7dde096b6596b4ea2102265b","versionId":"1492785","versionStart":"2024-01-01","quote":"De elektriciteitsdistributienetbeheerder doet voor de taak, vermeld in het eerste lid, een beroep op de gegevens uit een authentieke gegevensbron als vermeld in artikel 2, 2°, van het decreet van 18 juli 2008 betreffende het elektronische bestuurlijke gegevensverkeer. Hieronder wordt minstens verstaan de Kruispuntdatabank van de Sociale Zekerheid en het Rijksregister. De elektriciteitsdistributienetbeheerders bekomen van het Rijksregister voor die afnamepunten de NAW-gegevens, te weten naam, adres en woonplaats, en het rijksregisternummer en kunnen die gebruiken bij de volgende periodieke koppelingen met het Rijksregister. De Vlaamse Regering kan nadere regels bepalen met betrekking tot de procedure van bovenvermelde kennisgevingen."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-7dde096b6596b4ea2102265b","versionId":"1492785","versionStart":"2024-01-01","quote":"Als een residentiële afnemer op basis van de gegevens, vermeld in het eerste lid, onterecht het tarief, vermeld in artikel 14.1.2, eerste lid, 1°, b, werd aangerekend, dan bezorgt de betrokken residentiële afnemer aan diens toegangshouder een bewijs waarin aangegeven is dat hij of een andere natuurlijke persoon op de eerste dag van de betrokken heffingsmaand op het adres van het afnamepunt gedomicilieerd was. De toegangshouder corrigeert de aanrekening van de heffing overeenkomstig en stuurt een correctie naar het toegangsregister."}],"actor":{"text":"Electricity distribution network operator, access holder and affected residential customer","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Notify access holders whether a natural person was domiciled at relevant address on first day of previous month; use authentic data sources; correct levy and access register upon customer proof of incorrect tariff.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Specified residential levy tariff under article 14.1.2.","evidenceIds":["e1","e2","e3","e4"]}],"timing":[{"text":"From 1 January 2019, by first day of every month; historical initial notification 15 April 2018.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Article 14.2.2 §1/1. Verify current tariff rules and privacy safeguards; no private registry access right.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-71b50e77-3d5a-45e8-aa3d-d52b72b40f31

- inputSha256: `35a14d39c5f451e8c0c5cf59382012abd71ea9996e7e0b254c4cd9241c524a0f`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-8caef36f5df1841a36a278a5 (context), flemish-energy-decree-2009/p-e959b84101b275ac6d00454a (cited), flemish-energy-decree-2009/p-4b0a5c7d507d2bd49d672551 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-71b50e77-3d5a-45e8-aa3d-d52b72b40f31","kind":"financial","title":"Renewable electricity minimum support certificate transfer conditions","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-e959b84101b275ac6d00454a","versionId":"1507393","versionStart":"2025-01-01","quote":"§ 1. De netbeheerders kennen voor zover de producent zelf daarom verzoekt een minimumsteun toe voor de productie van elektriciteit uit hernieuwbare energiebronnen die is opgewekt in installaties die aangesloten zijn op hun net en op gesloten distributienetten, gekoppeld aan hun net. Als bewijs van zijn productie van elektriciteit uit hernieuwbare energiebronnen draagt de producent het overeenstemmende aantal groenestroomcertificaten over aan de betrokken netbeheerder."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-e959b84101b275ac6d00454a","versionId":"1507393","versionStart":"2025-01-01","quote":"Een groenestroomcertificaat kan maar eenmaal aan een netbeheerder worden overgedragen. Er kan geen steun worden verleend voor elektriciteit uit hernieuwbare energiebronnen waarvoor het betreffende groenestroomcertificaat niet kan worden aanvaard in het kader van artikel 7.1.10. Er kan geen steun meer worden verleend als het groenestroomcertificaat op het moment van het aanbieden aan de netbeheerder nog minder dan twaalf maanden geldig is."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-e959b84101b275ac6d00454a","versionId":"1507393","versionStart":"2025-01-01","quote":"De minimumsteun wordt vastgelegd afhankelijk van de gebruikte hernieuwbare energiebron en de gebruikte productietechnologie."}],"actor":{"text":"Network operator and renewable electricity producer","evidenceIds":["e1","e2","e3"]},"action":{"text":"On producer request grant minimum support for eligible renewable production connected to operator network or coupled closed distribution network against transfer of corresponding green certificates.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"Certificate transferable only once; no support for certificate not acceptable under article 7.1.10 or with less than twelve months validity at offer.","evidenceIds":["e1","e2","e3"]}],"limitations":["Article 7.1.6.. Verify operative version, precise referenced conditions, implementing rules and project-specific classification. Historical dates, rates and support periods do not establish current eligibility. Where a schedule is cited, use exact source rows, not this summary.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-71b95b89-20dc-42cc-97f6-51942246b17b

- inputSha256: `0cb445025329f74a62d3a59c82773e97ef8a7530c11cddaffc729d48c5dae3b3`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-83bd8d66b02d7164efbc8af2 (context), flemish-energy-decree-2009/p-a0c73f3d70dcf3720ce7d447 (cited), flemish-energy-decree-2009/p-7941510d17c9a4eb80cb6165 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-71b95b89-20dc-42cc-97f6-51942246b17b","kind":"obligation","title":"Transitional annual hydrogen producer reporting","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-a0c73f3d70dcf3720ce7d447","versionId":"1504711","versionStart":"2024-06-13","quote":"§3. Zolang de Vlaamse Regering de verplichtingen inzake waterstof, vermeld in artikel 12.2.1, niet heeft vastgelegd, bezorgt elke waterstofproducent met een productie op jaarbasis groter dan 18 TJ via een door het VEKA ter beschikking gesteld elektronisch formulier voor 1 april van elk jaar de volgende gegevens:"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-a0c73f3d70dcf3720ce7d447","versionId":"1504711","versionStart":"2024-06-13","quote":"1° het adres van de productie-installatie;"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-a0c73f3d70dcf3720ce7d447","versionId":"1504711","versionStart":"2024-06-13","quote":"2° de geproduceerde hoeveelheid waterstof en de productiecapaciteit tijdens het voorgaande kalenderjaar;"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-a0c73f3d70dcf3720ce7d447","versionId":"1504711","versionStart":"2024-06-13","quote":"3° de geproduceerde hoeveelheid waterstof die tijdens het voorgaande kalenderjaar werd geïnjecteerd in elk injectiepunt voor waterstof;"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-a0c73f3d70dcf3720ce7d447","versionId":"1504711","versionStart":"2024-06-13","quote":"4° de zuiverheidsgraad van de geproduceerde waterstof tijdens het voorgaande kalenderjaar;"},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-a0c73f3d70dcf3720ce7d447","versionId":"1504711","versionStart":"2024-06-13","quote":"5° de energiebronnen waaruit deze waterstof werd geproduceerd tijdens het voorgaande kalenderjaar;"},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-a0c73f3d70dcf3720ce7d447","versionId":"1504711","versionStart":"2024-06-13","quote":"6° de hoeveelheid waterstof geproduceerd met afvang en geologische opslag van koolstofdioxide tijdens het voorgaande kalenderjaar;"},{"id":"e8","sourceId":"flemish-energy-decree-2009","passageId":"p-a0c73f3d70dcf3720ce7d447","versionId":"1504711","versionStart":"2024-06-13","quote":"7° de hoeveelheid waterstof ter plaatse verbruikt tijdens het voorgaande kalenderjaar;"},{"id":"e9","sourceId":"flemish-energy-decree-2009","passageId":"p-a0c73f3d70dcf3720ce7d447","versionId":"1504711","versionStart":"2024-06-13","quote":"8° voor zover van toepassing de geproduceerde hoeveelheid waterstof die voldoet aan een van de volgende voorwaarden:"},{"id":"e10","sourceId":"flemish-energy-decree-2009","passageId":"p-a0c73f3d70dcf3720ce7d447","versionId":"1504711","versionStart":"2024-06-13","quote":"a) waterstof die wordt geproduceerd in aangepaste productie-installaties op basis van technologie voor de omzetting van methaan met stoom waarvoor vóór 20 november 2023 een besluit van de Europese Commissie met het oog op de toekenning van een subsidie uit hoofde van het innovatie- fonds is bekendgemaakt en die een gemiddelde broeikasgasreductie van 70% op jaarbasis bereikt;"},{"id":"e11","sourceId":"flemish-energy-decree-2009","passageId":"p-a0c73f3d70dcf3720ce7d447","versionId":"1504711","versionStart":"2024-06-13","quote":"b) voor zover de gegevens beschikbaar zijn waterstof die als tussenproduct voor de productie van conventionele transportbrandstoffen en biobrandstoffen wordt gebruikt;"},{"id":"e12","sourceId":"flemish-energy-decree-2009","passageId":"p-a0c73f3d70dcf3720ce7d447","versionId":"1504711","versionStart":"2024-06-13","quote":"c) waterstof die wordt geproduceerd door het koolstofvrij maken van industrieel restgas en die wordt gebruikt ter vervanging van het specifieke gas waaruit zij wordt geproduceerd;"},{"id":"e13","sourceId":"flemish-energy-decree-2009","passageId":"p-a0c73f3d70dcf3720ce7d447","versionId":"1504711","versionStart":"2024-06-13","quote":"d) waterstof die wordt geproduceerd als bijproduct of die wordt afgeleid van bijproducten in industriële installaties."}],"actor":{"text":"Hydrogen producer","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13"]},"action":{"text":"Submit installation address, prior-year production, capacity, injection-point quantities, purity, sources, carbon capture and storage production, on-site consumption and applicable specified production categories via VEKA electronic form.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13"]},"conditions":[{"text":"Annual production greater than 18 TJ; Government has not yet established hydrogen obligations under article 12.2.1.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13"]}],"exceptions":[{"text":"Category-specific reporting subject to applicability and stated data availability.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13"]}],"timing":[{"text":"Before 1 April each year for previous calendar year.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13"]}],"quantities":[{"text":"Strictly greater than 18 TJ annual production.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13"]}],"limitations":["Article 15.3.5/26 assigned blocks 11–23. Verify cross-referenced provisions, actual implementing rules, operative version and actor classification. Historical dates and monetary amounts are not verified current entitlements or sanctions. Delegated authority is not automatic permission.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-72b117ce-c25d-49b5-9417-811f978259da

- inputSha256: `d1d64ecc7c2f56af0aab1812ed44d2e62a08c397951e907e1135fdc624e40dd9`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-a82f8b88fabae42a17aa6d8b (context), flemish-energy-decree-2009/p-69937574268f2ea3064ba575 (cited), flemish-energy-decree-2009/p-968299ef56c67e678fba09a8 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-72b117ce-c25d-49b5-9417-811f978259da","kind":"financial","title":"Delegated additional cogeneration certificate support","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-69937574268f2ea3064ba575","versionId":"1375246","versionStart":"2019-06-15","quote":"§ 3. De Vlaamse Regering kan, in afwijking van § 1 en § 2, tweede lid, bepalen dat aan installaties waaraan warmte-krachtcertificaten werden toegekend, na afloop van de periode waarin de installatie in aanmerking komt voor steun op grond van § 1 of § 2, tweede lid, extra warmte-krachtcertificaten worden toegekend."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-69937574268f2ea3064ba575","versionId":"1375246","versionStart":"2019-06-15","quote":"De Vlaamse Regering legt ook de periode en de voorwaarden vast voor de toekenning van deze extra certificaten, inclusief de manier waarop de bandingfactoren voor deze extra steunperiode worden berekend."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-69937574268f2ea3064ba575","versionId":"1375246","versionStart":"2019-06-15","quote":"Het aantal extra warmte-krachtcertificaten dat kan worden toegekend voor elke 1 000 kWh primaire energiebesparing die wordt gerealiseerd, is gelijk aan 1, vermenigvuldigd met de van toepassing zijnde bandingfactor."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-69937574268f2ea3064ba575","versionId":"1375246","versionStart":"2019-06-15","quote":"De bandingfactor is in dit geval maximaal gelijk aan 0,75."}],"actor":{"text":"Flemish Government and qualifying installation","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"May provide extra cogeneration certificates after original support period; determine period, conditions and extra-support banding calculation.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Installation previously awarded cogeneration certificates under referenced provisions.","evidenceIds":["e1","e2","e3","e4"]}],"quantities":[{"text":"One multiplied by applicable banding factor per 1,000 kWh primary energy savings; banding factor at most 0.75.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Article 7.1.2 §3. Delegated support, not automatic extension.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-73373899-6b59-43b0-b146-47bf46d465cb

- inputSha256: `634e1d461e9a7b1ad9482b79bdd6b481484cd436aafee6f39719dbbb7109a436`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-a81f547cec85b2756faee42a (context), flemish-energy-decree-2009/p-c96cd18ad70f2245bfbbbdc9 (cited), flemish-energy-decree-2009/p-8602650a37c0bfd62c5d6480 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-73373899-6b59-43b0-b146-47bf46d465cb","kind":"financial","title":"VEKA fine for inaccurate project-specific banding factor information","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-c96cd18ad70f2245bfbbbdc9","versionId":"1462769","versionStart":"2023-01-08","quote":"§3. Wanneer het VEKA vaststelt dat de eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen informatie heeft overgemaakt die door het VEKA werd opgevraagd en die volgens de op dat moment gekende feiten, niet consistent of niet in overeenstemming met de realiteit is, en die een correcte berekening van een projectspecifieke bandingfactor zoals bedoeld in artikel 7.1.4/1., § 1, tweede lid, in de weg staat, dan kan het VEKA die eigenaar, of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen, een administratieve geldboete opleggen die minimaal 100 % en maximaal 130 % bedraagt van de onterecht ontvangen steun. De onterecht ontvangen steun wordt berekend als het aantal onterecht toegekende certificaten vermenigvuldigd met de bandingdeler."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-c96cd18ad70f2245bfbbbdc9","versionId":"1462769","versionStart":"2023-01-08","quote":"Indien voor de productie-installatie waarvoor de inconsistente of foutieve gegevens, vermeld in het eerste lid, aan het VEKA werden verstrekt door het VEKA reeds een bandingfactor werd berekend, dan komt deze bandingfactor te vervallen. In voorkomend geval wordt opnieuw een bandingfactor berekend."}],"actor":{"text":"VEKA and production installation owner or designated person","evidenceIds":["e1","e2"]},"action":{"text":"VEKA may impose fine where requested inconsistent or unrealistic information prevents correct calculation of project-specific banding factor; existing factor lapses and is recalculated where appropriate.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Conditions under article 13.4.2/1 §3.","evidenceIds":["e1","e2"]}],"quantities":[{"text":"Fine 100% to 130% of wrongly received support; support calculated as wrongly awarded certificate count multiplied by banding divisor.","evidenceIds":["e1","e2"]}],"limitations":["Article 13.4.2/1 §3. Verify referenced calculation and enforcement provisions.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-75045854-28a0-4f66-9c33-e91bba289a40

- inputSha256: `edc77c26d76df2a91ffc54e6194ed119298afb699865a3004037e27aab566b52`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-0506af4db383af3b72bca235 (context), flemish-energy-decree-2009/p-1fc515686d71589290e77db1 (cited), flemish-energy-decree-2009/p-4baca40bc815c9d976cf0f70 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-75045854-28a0-4f66-9c33-e91bba289a40","kind":"obligation","title":"Flemish in-period distribution tariff revision request","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-1fc515686d71589290e77db1","versionId":"1540842","versionStart":"2026-03-21","quote":"kan een distributienetbeheerder, voor zover dat strikt noodzakelijk wordt geacht, binnen de reguleringsperiode een gemotiveerde vraag tot herziening van zijn tarieven ter goedkeuring voorleggen aan de Vlaamse Nutsregulator."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-1fc515686d71589290e77db1","versionId":"1540842","versionStart":"2026-03-21","quote":"Het gemotiveerd verzoek tot herziening van de tarieven houdt rekening met de tariefmethodologie, zonder de integriteit van de bestaande tariefstructuur te wijzigen."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-1fc515686d71589290e77db1","versionId":"1540842","versionStart":"2026-03-21","quote":"Het gemotiveerd verzoek tot herziening van de tarieven wordt door de distributienetbeheerder ingediend en door de Vlaamse Nutsregulator behandeld overeenkomstig de geldende procedure, vermeld in paragraaf 3."}],"actor":{"text":"Distribution network operator requesting revision during the regulatory period.","evidenceIds":["e1"]},"action":{"text":"Article 4.1.33(4) permits a reasoned tariff revision request where strictly necessary, taking tariff methodology into account without changing the integrity of the existing tariff structure; paragraph 3 procedure applies. This does not prejudice the regulator's own initiative power.","evidenceIds":["e1","e2","e3"]},"limitations":["P1-011 package rq-f2ece3b5471b70290ab4e27ed2907510; archived Codex versions beginning 21 March 2026. Verify authentic current version and date conditions.","Network operator procedure only. Not a right for customers to change approved distribution tariffs; verify applicable regulatory methodology.","Independent review required. No executable rule; empty collections do not imply absence."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-energy-decree-2009 p-ee8bcc74ff7873c4df4fdd11 (context by lk-6a6add14-4ec8-489f-b15b-e15a72669f26)

```text
Het is verboden om een stookolieketel te plaatsen in zowel residentiële als niet-residentiële gebouwen waarvoor de omgevingsvergunning voor stedenbouwkundige handelingen met betrekking tot nieuwbouw of de ingrijpende energetische renovatie wordt aangevraagd vanaf 1 januari 2022.
Met behoud van de toepassing van het eerste lid mag bij bestaande residentiële gebouwen en bij niet-residentiële gebouwen vanaf 1 januari 2022 alleen nog een stookolieketel of een ketellichaam worden vervangen door een andere stookolieketel of een ander ketellichaam, of een andere verwarmingstechnologie dan een stookolieketel worden vervangen door een stookolieketel, als er ter hoogte van het gebouw geen aardgasnet in de straat beschikbaar is of als het gebouw niet door een onderboring op de aardgasleiding aan de overkant van de straat kan worden aangesloten.
```

### flemish-energy-decree-2009 p-fb6a1a2525d03ee23247fc14 (cited by lk-6a6add14-4ec8-489f-b15b-e15a72669f26)

```text
§1. Als uit de EPB-aangifte blijkt dat de EPB-eisen vermeld in artikel 11.1.1, § 1, niet werden gerespecteerd, legt het VEKA, tot vijf jaar na de indiening van de EPB-aangifte, de aangifteplichtige een administratieve geldboete op van :
1° 60 euro per afwijking van 1 W/K op het vlak van de thermische isolatie van de constructie-elementen en het K-peil, zoals bepaald in 1.1.1 en 1.1.2 van de bijlage bij dit decreet;
2° 24 eurocent per afwijking van 1 MJ/jaar op het vlak van de globale energetische prestatie, zoals bepaald in 1.2 van de bijlage bij dit decreet;
3° 48 eurocent per 1000 Kh en per m3 afwijking op het vlak van het risico op oververhitting, zoals bepaald in 1.3 van de bijlage bij dit decreet;
4° 4 euro per afwijking van 1 m3/h op het vlak van de ventilatievoorzieningen, zoals bepaald in 1.4 van de bijlage bij dit decreet;
5° 86 eurocent per afwijking van 1 kWh/jaar op het vlak van de netto-energiebehoefte voor verwarming, zoals bepaald in punt 1.5 van de bijlage, die bij dit decreet is gevoegd;
6° 100 euro per afwijking van 1 m2 op het systeemrendement van ketels op gasvormige en vloeibare brandstof, bepaald op de wijze, vermeld in punt 1.7.1 van de bijlage bij dit decreet;
7° 15 euro per afwijking van 1 m2 op het systeemrendement van elektrische bodem/water warmtepompen, elektrische water/water warmtepompen, elektrische lucht/water warmtepompen en elektrische lucht/lucht warmtepompen, bepaald op de wijze, vermeld in punt 1.7.2 van de bijlage bij dit decreet;
8° 1,75 euro per afwijking van 1 W op het maximaal toegestaan vermogen voor directe elektrische verwarming, bepaald op de wijze, vermeld in punt 1.7.3 van de bijlage bij dit decreet;
9° 75 cent per afwijking van 1 W op het maximaal toegestaan vermogen voor elektrische warmwaterproductietoestellen, bepaald op de wijze, vermeld in punt 1.7.4 van de bijlage bij dit decreet;
10° 30 euro per afwijking van 1 m2.K/W op de isolatie van circulatieleidingen en combilussen, bepaald op de wijze, vermeld in punt 1.7.5 van de bijlage bij dit decreet;
11° 14 euro per afwijking van 1 m2 op het systeemrendement van ijswaterinstallaties, bepaald op de wijze, vermeld in punt 1.7.6 van de bijlage bij dit decreet;
12° 30 eurocent per afwijking van 1 %.m2 op het warmteterugwinrendement van centrale ventilatiesystemen, bepaald op de wijze, vermeld in punt 1.7.7, 1°, van de bijlage bij dit decreet;
13° 22 euro per afwijking van 1 m2 op de systeemfactor van centrale mechanische ventilatiesystemen, bepaald op de wijze, vermeld in punt 1.7.7, 2°, van de bijlage bij dit decreet;
14° 1,75 euro per afwijking van 1 W op het maximaal equivalente specifiek geïnstalleerd vermogen van verlichtingssystemen, bepaald op de wijze, vermeld in punt 1.7.8 van de bijlage bij dit decreet;
15° 2,5 euro per afwijking van 1 m2 op de eis betreffende de energieverbruiksmeters, bepaald op de wijze, vermeld in punt 1.7.9 van de bijlage bij dit decreet;
16° 100 euro per afwijking van 1 m2 op de systeemfactor van systemen van externe warmtelevering en systemen met andere opwekkers (andere dan ketels op gasvormige en vloeibare brandstof, elektrische bodem/water warmtepompen, elektrische water/water warmtepompen, elektrische lucht/water warmtepompen, elektrische lucht/lucht warmtepompen en systemen van externe warmtelevering), bepaald op de wijze, vermeld in punt 1.7.10 van de bijlage bij dit decreet;
17° 1,5 euro per afwijking van 1 kWh op vlak van het S-peil, bepaald conform punt 1.8 van de bijlage bij dit decreet;
18° 100 euro per afwijking van 1 m2 op het installatierendement van opwekkers voor centrale verwarming, bepaald op de wijze, vermeld in punt 1.7.11 van de bijlage bij dit decreet, en afgetopt op 25 euro per m2 brutovloeroppervlakte.
Het VEKA vestigt de administratieve geldboete pas als de totale administratieve geldboete die opgelegd wordt op basis van dit artikel, ten minste 250 euro bedraagt.
```

### flemish-energy-decree-2009 p-29b0d3c668ddc8c562597b08 (context by lk-6a6add14-4ec8-489f-b15b-e15a72669f26)

```text
De maximale boete bedraagt 25 euro per m3 nieuw gecreëerd beschermd volume en 10 euro per m3 beschermd volume dat gerenoveerd wordt of een functiewijziging ondergaat.
```

### flemish-energy-decree-2009 p-ab7b1c78f25d4610be07392a (context by lk-6bb25ab1-48fd-4ca9-bb87-20f046216f90)

```text
De Vlaamse Regering kan op voorstel van de Vlaamse minister, bevoegd voor de energie, schulden die ten aanzien van het Vlaamse Gewest in het kader van de toekenning van steun voor energetische renovatieprojecten van noodkoopwoningen werden gemaakt geheel of gedeeltelijk kwijtschelden. De Vlaamse Regering bepaalt de nadere regels met betrekking tot de modaliteiten en de voorwaarden waaronder deze kwijtschelding kan geschieden.
```

### flemish-energy-decree-2009 p-0f9964a88348a9a114559561 (cited by lk-6bb25ab1-48fd-4ca9-bb87-20f046216f90)

```text
Vanaf 1 april 2022 rapporteren de installateurs van stookolieketels per kwartaal aan het VEKA een lijst met adressen van de residentiële en niet-residentiële gebouwen waarin ze gedurende het vorige kwartaal een of meer stookolieketels of ketellichamen hebben geïnstalleerd of vervangen. Deze gegevens worden opgenomen in de databank, vermeld in artikel 12.5.1. De Vlaamse Regering kan nadere regels vaststellen voor de vorm en de inhoud van die meldingen.
```

### flemish-energy-decree-2009 p-da443c5837b97a3caffcd889 (context by lk-6bb25ab1-48fd-4ca9-bb87-20f046216f90)

```text
Als het VEKA vaststelt dat er in een residentieel of niet-residentieel gebouw in strijd met artikel 11.1/1.3 een stookolieketel of een ketellichaam is geplaatst of vervangen, legt het aan de betrokken aangifteplichtige een administratieve geldboete van 3000 euro op, vermeerderd met 2000 euro per gebouweenheid in het gebouw.
In afwijking van het eerste lid wordt de administratieve geldboete aan de eigenaar of de houder van een zakelijk recht op het gebouw opgelegd als de stookolieketel of het ketellichaam in strijd met artikel 11.1/1.3 werd geplaatst of vervangen los van werkzaamheden die vallen onder het toepassingsgebied van de energieprestatieregelgeving, vermeld in artikel 11.1.1.
De procedure, vermeld in artikel 13.4.8, is van overeenkomstige toepassing.
```

### flemish-energy-decree-2009 p-e4ac82810b81b45132459c17 (context by lk-6c15974f-6a5a-45ed-9fa0-a73b44a90e95)

```text
De Vlaamse Regering legt de berekeningsmethode van de energieprestatie van een gebouw vast op basis van het algemene kader in de bijlage van de richtlijn 2010/31/EG.
De Vlaamse Regering kan daarbij bepalen dat gebouwen die gebruikmaken van innovatieve bouwconcepten of technologieën een alternatieve berekeningsmethode mogen toepassen. De Vlaamse Regering kan daarbij afwijkingen toestaan van de indieningstermijn, vermeld in artikel 11.1.8, § 1.
De Vlaamse Regering kan in het kader van de toepassing van de berekeningsmethode kwaliteitseisen en kwaliteitscontroles opleggen aan aannemers van werken en diensten en aan verslaggevers. De Vlaamse Regering kan nadere regels bepalen voor de manier waarop die eisen en controles worden uitgevoerd. De Vlaamse Regering kan eisen bepalen waaraan de personen of organisaties die de controles uitvoeren moeten voldoen.
De energieprestatie van een gebouw wordt op transparante wijze uitgedrukt.
```

### flemish-energy-decree-2009 p-5ab220046569b68baec21c40 (cited by lk-6c15974f-6a5a-45ed-9fa0-a73b44a90e95)

```text
§ 1. Voor werken en handelingen aan gebouwen waarvoor met toepassing van artikel 11.1.1, § 1, EPB-eisen gelden, stelt de aangifteplichtige voor de aanvang van de werken en handelingen een verslaggever aan.
Die verslaggever vervult zijn opdracht onafhankelijk, objectief en neutraal ten aanzien van de aangifteplichtige. Tijdens het contact met de aangifteplichtige onthoudt hij zich ervan commerciële voorstellen te doen met betrekking tot energieleveringen aan het gebouw of met betrekking tot de te realiseren maatregelen om te voldoen aan de EPB-eisen. De functie van verslaggever is onverenigbaar met het beroep van aannemer. Ieder mandaat, iedere functie of activiteit, al dan niet bezoldigd, in dienst van een aannemingsbedrijf is dan ook verboden. De verslaggever mag de als onverenigbaar aangemerkte handelingen niet rechtstreeks en evenmin onrechtstreeks of met een tussenpersoon verrichten.
```

### flemish-energy-decree-2009 p-0dd8b0c7c5e81b22011767ca (context by lk-6c15974f-6a5a-45ed-9fa0-a73b44a90e95)

```text
§ 2. Voorafgaand aan de start van de werken dient de verslaggever een berekening te maken met de maatregelen die door de architect en in voorkomend geval, de ontwerper van technische bouwsystemen zijn genomen om de EPB-eisen te halen. De verslaggever maakt de berekening op basis van de materialen en de keuzes die door de architect en de ontwerper van de technische bouwsystemen zijn gemaakt om aan de EPB-eisen te voldoen. De architect en de ontwerper van de technische bouwsystemen zijn ertoe gehouden die gegevens ter beschikking te stellen van de aangifteplichtige en de verslaggever.
Als de berekening aantoont dat het ontworpen gebouw niet zal voldoen aan de EPB-eisen, signaleert de verslaggever dat aan de aangifteplichtige en aan de architect. De verslaggever geeft hen één schriftelijk niet-bindend advies over hoe ze kunnen voldoen aan de EPB-eisen. Hij toont aan welke punten kunnen worden bijgestuurd en bakent de probleemzones af. De aangifteplichtige neemt mede op voorstel van de architect, de uiteindelijke beslissing over de maatregelen om te voldoen aan de EPB-eisen en de eventuele noodzakelijke bijsturingen.
```

### flemish-energy-decree-2009 p-3a5dd6497585204cfd8687e7 (context by lk-6ec2968b-65c2-48f0-aae2-1219cef529b5)

```text
§ 2. In afwijking van § 1 zal het VEKA indien uit de EPB-aangifte blijkt dat zowel aan de EPB-eisen, vermeld in artikel 11.1.1, § 1, als de EPB-eisen, vermeld in § 1/1, niet is voldaan, de sancties, vermeld in § 1, eerste lid, 1°, wat betreft het K-peil, en § 1, eerste lid, 2° en 15°, enkel opleggen wanneer de gemeente niet binnen één jaar na het indienen van de EPB-aangifte is overgegaan tot het sanctioneren van de aangifteplichtige op grond van artikel 13.6.1, § 1. Deze sanctie wordt door het VEKA vermeerderd met de sanctie, vermeld in artikel 13.6.1, § 1, eerste lid. De maximale boete bedraagt 25 euro per m3 nieuw gecreëerd beschermd volume.
```

### flemish-energy-decree-2009 p-74bb3e2d66fbee3a79abea19 (cited by lk-6ec2968b-65c2-48f0-aae2-1219cef529b5)

```text
In afwijking van artikel 4.5.1, §2, zevende lid, vervalt de beslissing tot toelating van een directe lijn of een directe leiding die op grond van artikel 4.5.1, §2, is verleend voor de datum van de inwerkingtreding van dit artikel, vijf jaar na de datum van de inwerkingtreding van dit artikel, bij gebrek aan indienststelling van de directe lijn of directe leiding.
```

### flemish-energy-decree-2009 p-dfeb62cf8896024d4cdb35d9 (context by lk-6ec2968b-65c2-48f0-aae2-1219cef529b5)

```text
Aan netgebruikers die uiterlijk voor 1 januari 2025 een aansluiting bij de aardgasdistributienetbeheerder aanvragen voor een aansluitbare of niet-aansluitbare woning of wooneenheid als bedoeld in artikel 4.1.13 is de begrenzing van de aansluitingsprijs tot 250 euro, vermeld in artikel 4.1.13, enkel van toepassing als de netgebruiker die aansluiting binnen zes maanden na plaatsing van de aansluiting daadwerkelijk in gebruik neemt.
```

### flemish-energy-decree-2009 p-f9cbe443d9dacc3d90df09df (context by lk-70b63e86-41a2-4f20-a2d8-d6be8a12c47e)

```text
Abol,vaststelling de bij controle vastgestelde waarde van de equivalente boloppervlakte van de betreffende bestemming, in m².
```

### flemish-energy-decree-2009 p-7dde096b6596b4ea2102265b (cited by lk-70b63e86-41a2-4f20-a2d8-d6be8a12c47e)

```text
§ 1. De heffing, vermeld in hoofdstuk I, wordt voor rekening van het Vlaamse Gewest geïnd door de toegangshouder van het afnamepunt via diens afrekeningsfacturen en slotfacturen.
Indien er gedurende een bepaalde kalendermaand voor een afnamepunt echter meerdere achtereenvolgende toegangshouders in het toegangsregister zijn opgenomen, dan wordt de heffing voor die maand pro rata temporis door elk van die toegangshouders aangerekend en geïnd.
De factuur die naar de afnemer wordt verstuurd, vermeldt de precieze vergoeding die de afnemer verschuldigd is en geldt als verzoek tot betaling van de verschuldigde heffing. De betalingstermijn bedraagt ten minste vijftien dagen en begint te lopen op de verzendingsdatum van het verzoek tot betaling.
§ 1/1. Voor het toepassen van het tarief, vermeld in artikel 14.1.2, eerste lid, 1°, brengt elke elektriciteitsdistributienetbeheerder tegen uiterlijk de vijftiende dag van elke maand en dit voor het eerst uiterlijk op 15 april 2018 iedere toegangshouder op de hoogte van het feit of er op het adres van de afnamepunten waarvoor die toegangshouder als dusdanig in het toegangsregister van die elektriciteitsdistributienetbeheerder staat geregistreerd op de eerste dag van de vorige maand minstens één natuurlijke persoon was gedomicilieerd.
In afwijking van eerste lid brengt elke elektriciteitsdistributienetbeheerder voor het toepassen van het tarief, vermeld in artikel 14.1.2, eerste lid, 1°, vanaf 1 januari 2019 tegen uiterlijk de eerste dag van elke maand iedere toegangshouder op de hoogte van het feit of er op het adres van de afnamepunten waarvoor die toegangshouder als dusdanig in het toegangsregister van die elektriciteitsdistributienetbeheerder staat geregistreerd op de eerste dag van de vorige maand minstens één natuurlijke persoon was gedomicilieerd.
De elektriciteitsdistributienetbeheerder doet voor de taak, vermeld in het eerste lid, een beroep op de gegevens uit een authentieke gegevensbron als vermeld in artikel 2, 2°, van het decreet van 18 juli 2008 betreffende het elektronische bestuurlijke gegevensverkeer. Hieronder wordt minstens verstaan de Kruispuntdatabank van de Sociale Zekerheid en het Rijksregister. De elektriciteitsdistributienetbeheerders bekomen van het Rijksregister voor die afnamepunten de NAW-gegevens, te weten naam, adres en woonplaats, en het rijksregisternummer en kunnen die gebruiken bij de volgende periodieke koppelingen met het Rijksregister. De Vlaamse Regering kan nadere regels bepalen met betrekking tot de procedure van bovenvermelde kennisgevingen.
Als een residentiële afnemer op basis van de gegevens, vermeld in het eerste lid, onterecht het tarief, vermeld in artikel 14.1.2, eerste lid, 1°, b, werd aangerekend, dan bezorgt de betrokken residentiële afnemer aan diens toegangshouder een bewijs waarin aangegeven is dat hij of een andere natuurlijke persoon op de eerste dag van de betrokken heffingsmaand op het adres van het afnamepunt gedomicilieerd was. De toegangshouder corrigeert de aanrekening van de heffing overeenkomstig en stuurt een correctie naar het toegangsregister.
```

### flemish-energy-decree-2009 p-dfe2f351bd4dd0d3d8658448 (context by lk-70b63e86-41a2-4f20-a2d8-d6be8a12c47e)

```text
§ 2. Elke toegangshouder bezorgt uiterlijk de twintigste dag van elke maand aan de Vlaamse Belastingdienst een overzicht van de ten laste van de afnemers aangerekende heffingen die hij in de loop van de vorige maand heeft geboekt.
Het model en de wijze van indienen van dit overzicht wordt door de Vlaamse Regering vastgesteld maar bevat minstens:
1° de benaming van de toegangshouder;
2° zijn maatschappelijke zetel en exploitatiezetel;
3° de personalia van de persoon die instaat voor de inning en de storting van de heffing.
De toegangshouder stort uiterlijk de dertigste dag van elke maand de in de vorige maand geïnde heffingen ten gunste van het Energiefonds op de rekening van de Vlaamse Belastingdienst.
```

### flemish-energy-decree-2009 p-8caef36f5df1841a36a278a5 (context by lk-71b50e77-3d5a-45e8-aa3d-d52b72b40f31)

```text
Groenestroomcertificaten en warmte-krachtcertificaten worden toegekend door de Vlaamse Nutsregulator op basis van de gegevens die hem daartoe worden overgemaakt door het VEKA, de netbeheerders, de transmissienetbeheerder, de eigenaar van de productie-installatie of diens gemachtigde.
De Vlaamse Regering legt de nadere toepassingsregels en procedures vast met betrekking tot de aanvraag, de toekenning, inclusief de gevallen van de schorsing en intrekking van de uitgifte ervan, van groenestroomcertificaten en warmte-krachtcertificaten, met inbegrip van de gegevensoverdracht, bedoeld in het vorig lid. De Vlaamse Regering zorgt er hierbij voor dat een onderneming in moeilijkheden geen aanvraagdossiers voor het verkrijgen van groenestroomcertificaten of warmtekracht certificaten kan indienen.
```

### flemish-energy-decree-2009 p-e959b84101b275ac6d00454a (cited by lk-71b50e77-3d5a-45e8-aa3d-d52b72b40f31)

```text
§ 1. De netbeheerders kennen voor zover de producent zelf daarom verzoekt een minimumsteun toe voor de productie van elektriciteit uit hernieuwbare energiebronnen die is opgewekt in installaties die aangesloten zijn op hun net en op gesloten distributienetten, gekoppeld aan hun net. Als bewijs van zijn productie van elektriciteit uit hernieuwbare energiebronnen draagt de producent het overeenstemmende aantal groenestroomcertificaten over aan de betrokken netbeheerder.
Een groenestroomcertificaat kan maar eenmaal aan een netbeheerder worden overgedragen. Er kan geen steun worden verleend voor elektriciteit uit hernieuwbare energiebronnen waarvoor het betreffende groenestroomcertificaat niet kan worden aanvaard in het kader van artikel 7.1.10. Er kan geen steun meer worden verleend als het groenestroomcertificaat op het moment van het aanbieden aan de netbeheerder nog minder dan twaalf maanden geldig is.
De minimumsteun wordt vastgelegd afhankelijk van de gebruikte hernieuwbare energiebron en de gebruikte productietechnologie.
Voor installaties in gebruik genomen vóór 1 januari 2010 bedraagt de minimumsteun :
1° voor zonne-energie : 450 euro per overgedragen certificaat;
2° voor waterkracht, getijden- en golfslagenergie en aardwarmte : 95 euro per overgedragen certificaat;
3° voor windenergie op land en voor organisch-biologische stoffen waarbij al dan niet co-verbranding wordt toegepast, voor de vergisting van organisch-biologische stoffen in stortplaatsen, en voor het organisch-biologisch deel van restafval : 80 euro per overgedragen certificaat. Voor biogas uit vergisting van hoofdzakelijk mest- en/of land- en tuinbouwgerelateerde stromen, en biogas uit gft-vergisting met compostering : 100 euro per overgedragen certificaat.
Voor installaties in gebruik genomen vanaf 1 januari 2010 en met startdatum voor 1 januari 2013 bedraagt de minimumsteun :
1° voor waterkracht, voor getijden- en golfslagenergie, voor aardwarmte, voor windenergie op land, voor vaste of vloeibare biomassa, biomassa-afval en biogas, voor zover deze niet vermeld worden in punt 2° : 90 euro per overgedragen certificaat;
2° voor stortgas, voor biogas uit vergisting van afvalwater(zuiveringsslib) of rioolwaterzuivering(sslib) en voor verbranding van restafval : 60 euro per overgedragen certificaat;
3° voor andere technieken : 60 euro per overgedragen certificaat;
4° voor biogasinstallaties die niet vermeld zijn in punt 2° : 90 euro per overgedragen certificaat. Voor biogas uit vergisting van hoofdzakelijk mest- en/of land- en tuinbouwgerelateerde stromen, en biogas uit gft-vergisting met compostering :
a) wanneer deze installaties in dienst zijn genomen voor 1 januari 2012 : 100 euro per overgedragen certificaat;
b) wanneer deze installaties in dienst zijn genomen na 1 januari 2012 en een ecologiepremie kregen toegekend : 100 euro per overgedragen certificaat;
c) wanneer deze installaties in dienst zijn genomen na 1 januari 2012 en geen ecologiepremie kregen toegekend : 110 euro per overgedragen certificaat;
5° voor zonne-energie bedraagt de minimumsteun per overgedragen certificaat :
a) voor installaties in gebruik genomen in het jaar 2010 : 350 euro;
b) voor installaties met een piekvermogen van maximaal 250 kW :
1) voor installaties in gebruik genomen vanaf 1 januari 2011 tot en met 30 juni 2011 : 330 euro;
2) voor installaties in gebruik genomen vanaf 1 juli 2011 tot en met 30 september 2011 : 300 euro;
```

### flemish-energy-decree-2009 p-4b0a5c7d507d2bd49d672551 (context by lk-71b50e77-3d5a-45e8-aa3d-d52b72b40f31)

```text
3) voor installaties in gebruik genomen vanaf 1 oktober 2011 tot en met 31 december 2011 : 270 euro;
4) voor installaties in gebruik genomen vanaf 1 januari 2012 tot en met 31 maart 2012 : 250 euro;
5) voor installaties in gebruik genomen vanaf 1 april 2012 tot en met 30 juni 2012 : 230 euro;
6) voor installaties in gebruik genomen vanaf 1 juli 2012 tot en met 31 juli 2012 : 210 euro;
7) voor installaties in gebruik genomen vanaf 1 augustus 2012 tot en met 31 december 2012 : 90 euro;
c) voor installaties met een piekvermogen van meer dan 250 kW :
1) voor installaties in gebruik genomen vanaf 1 januari 2011 tot en met 30 juni 2011 : 330 euro;
2) voor installaties in gebruik genomen vanaf 1 juli 2011 tot en met 30 september 2011 : 240 euro;
3) voor installaties in gebruik genomen vanaf 1 oktober 2011 tot en met 31 december 2011 : 150 euro;
4) voor installaties in gebruik genomen vanaf 1 januari 2012 tot en met 31 december 2012 : 90 euro.
Aan installaties met startdatum vanaf 1 januari 2013 wordt een minimumsteun gegeven van 93 euro per overgedragen groenestroomcertificaat dat werd toegekend met toepassing van artikel 7.1.1, § 2. Deze minimumsteun geldt ook voor installaties met startdatum voor 1 januari 2013 die groenestroomcertificaten ontvangen met toepassing van artikel 7.1.1, § 1, vierde en vijfde lid, en die reeds minimumsteun ontvingen voor installaties met startdatum voor 1 januari 2013.
Als een installatie voor zonne-energie wordt uitgebreid in een periode die recht geeft op een andere minimumsteun dan de minimumsteun op de datum van indienstneming van de oorspronkelijke installatie of de vorige uitbreiding, moet een aparte productiemeter en omvormer worden geplaatst voor de meting van de productie van de bijgeplaatste zonnepanelen. De minimumsteun voor de groenestroomcertificaten toegekend voor de productie via deze bijgeplaatste zonnepanelen is de minimumsteun van de datum van indienstneming van de uitbreiding van de installatie.
De verplichting, vermeld in het eerste lid, begint bij de inwerkingstelling van een nieuwe productie-installatie en loopt over een periode van tien jaar. Voor nieuwe en bestaande installaties voor gft-vergisting met nacompostering loopt deze verplichting over een periode van twintig jaar vanaf de inwerkingstelling. In het geval van zonne-energie loopt de verplichting voor installaties die in dienst zijn genomen vanaf 1 januari 2006 tot en met 31 juli 2012 over een periode van twintig jaar. Voor zonne-energie-installaties die in dienst worden genomen vanaf 1 augustus 2012 tot en met 31 december 2012 loopt de verplichting over een periode van tien jaar. Voor installaties die een startdatum vanaf 1 januari 2013 hebben, loopt de verplichting tot het einde van de periode waarin groenestroomcertificaten worden toegekend.
In afwijking van het achtste lid loopt de verplichting, vermeld in het eerste lid, in de gevallen, vermeld in artikel 7.1.1, § 1, derde lid, tot het einde van de verlenging van de steunperiode.
In afwijking van het achtste lid, kunnen nieuwe productie-installaties die over een omgevingsvergunning moeten beschikken, in aanmerking komen voor de minimumsteun die geldt op het moment dat de omgevingsvergunning of als er voor de exploitatie van de ingedeelde inrichting of activiteit van het project enerzijds en het uitvoeren van de stedenbouwkundige handelingen anderzijds een afzonderlijke omgevingsvergunning werd verleend, de laatste van die vergunningen werd verkregen, op voorwaarde dat na het verlenen van die laatste vergunning de installatie in gebruik wordt genomen binnen de volgende termijn :
1° voor zonne-energie binnen 12 maanden;
2° voor alle andere technologieën binnen 36 maanden.
De Vlaamse Regering kan voor projectcategorieën waarvoor een specifieke onrendabele top wordt bepaald, beslissen om de termijnen, vermeld in het tiende lid, te verlengen.
De Vlaamse Regering kan verdere definities voor toepassing van deze paragraaf vastleggen.
```

### flemish-energy-decree-2009 p-83bd8d66b02d7164efbc8af2 (context by lk-71b95b89-20dc-42cc-97f6-51942246b17b)

```text
§2. Zolang de Vlaamse Regering de verplichtingen inzake waterstof, vermeld in artikel 12.2.1, niet heeft vastgelegd, bezorgt elke beheerder van een kleinschalige waterstofopslaginstallatie, voor zover de gegevens beschikbaar zijn, via een door het VEKA ter beschikking gesteld elektronisch formulier voor 1 april van elk jaar de volgende gegevens:
1° het adres van de waterstofopslaginstallatie;
2° de hoeveelheid waterstof die tijdens het voorgaande kalenderjaar werd opgeslagen;
3° de hoeveelheid waterstof die tijdens het voorgaande kalenderjaar werd afgenomen.
```

### flemish-energy-decree-2009 p-a0c73f3d70dcf3720ce7d447 (cited by lk-71b95b89-20dc-42cc-97f6-51942246b17b)

```text
§3. Zolang de Vlaamse Regering de verplichtingen inzake waterstof, vermeld in artikel 12.2.1, niet heeft vastgelegd, bezorgt elke waterstofproducent met een productie op jaarbasis groter dan 18 TJ via een door het VEKA ter beschikking gesteld elektronisch formulier voor 1 april van elk jaar de volgende gegevens:
1° het adres van de productie-installatie;
2° de geproduceerde hoeveelheid waterstof en de productiecapaciteit tijdens het voorgaande kalenderjaar;
3° de geproduceerde hoeveelheid waterstof die tijdens het voorgaande kalenderjaar werd geïnjecteerd in elk injectiepunt voor waterstof;
4° de zuiverheidsgraad van de geproduceerde waterstof tijdens het voorgaande kalenderjaar;
5° de energiebronnen waaruit deze waterstof werd geproduceerd tijdens het voorgaande kalenderjaar;
6° de hoeveelheid waterstof geproduceerd met afvang en geologische opslag van koolstofdioxide tijdens het voorgaande kalenderjaar;
7° de hoeveelheid waterstof ter plaatse verbruikt tijdens het voorgaande kalenderjaar;
8° voor zover van toepassing de geproduceerde hoeveelheid waterstof die voldoet aan een van de volgende voorwaarden:
a) waterstof die wordt geproduceerd in aangepaste productie-installaties op basis van technologie voor de omzetting van methaan met stoom waarvoor vóór 20 november 2023 een besluit van de Europese Commissie met het oog op de toekenning van een subsidie uit hoofde van het innovatie- fonds is bekendgemaakt en die een gemiddelde broeikasgasreductie van 70% op jaarbasis bereikt;
b) voor zover de gegevens beschikbaar zijn waterstof die als tussenproduct voor de productie van conventionele transportbrandstoffen en biobrandstoffen wordt gebruikt;
c) waterstof die wordt geproduceerd door het koolstofvrij maken van industrieel restgas en die wordt gebruikt ter vervanging van het specifieke gas waaruit zij wordt geproduceerd;
d) waterstof die wordt geproduceerd als bijproduct of die wordt afgeleid van bijproducten in industriële installaties.
```

### flemish-energy-decree-2009 p-7941510d17c9a4eb80cb6165 (context by lk-71b95b89-20dc-42cc-97f6-51942246b17b)

```text
§4. Zolang de Vlaamse Regering de verplichtingen inzake waterstof, vermeld in artikel 12.2.1, niet heeft vastgelegd, bezorgt elke verbruiker van waterstof met een verbruik op jaarbasis groter dan 18 TJ via een door het VEKA ter beschikking gesteld elektronisch formulier voor 1 april van elk jaar de volgende gegevens:
1° de verbruikte hoeveelheid waterstof tijdens het voorgaande kalenderjaar;
2° de verbruikte hoeveelheid waterstof die tijdens het voorgaande kalenderjaar werd afgenomen van elk afnamepunt voor waterstof;
3° de zuiverheidsgraad van de verbruikte hoeveelheid waterstof tijdens het voorgaande kalenderjaar;
4° de opdeling van de verbruikte hoeveelheid waterstof in energetisch en niet-energetisch verbruik tijdens het voorgaande kalenderjaar;
5° voor zover van toepassing en voor zover de gegevens beschikbaar zijn de verbruikte hoeveelheid waterstof die voldoet aan een van de volgende voorwaarden:
a) waterstof die wordt geproduceerd in aangepaste productie-installaties op basis van technologie voor de omzetting van methaan met stoom waarvoor vóór 20 november 2023 een besluit van de Europese Commissie met het oog op de toekenning van een subsidie uit hoofde van het innovatiefonds is bekendgemaakt en die een gemiddelde broeikasgasreductie van 70% op jaarbasis bereikt;
b) waterstof die als tussenproduct voor de productie van conventionele transportbrandstoffen en biobrandstoffen wordt gebruikt;
c) waterstof die wordt geproduceerd door het koolstofvrij maken van industrieel restgas en die wordt gebruikt ter vervanging van het specifieke gas waaruit zij wordt geproduceerd;
d) waterstof die wordt geproduceerd als bijproduct of die wordt afgeleid van bijproducten in industriële installaties.
```

### flemish-energy-decree-2009 p-a82f8b88fabae42a17aa6d8b (context by lk-72b117ce-c25d-49b5-9417-811f978259da)

```text
§ 2. Wat betreft kwalitatieve warmte-krachtinstallaties of ingrijpende wijzigingen met startdatum vanaf 1 januari 2013 en gelegen in het Vlaamse Gewest, worden warmte-krachtcertificaten toegekend aan de eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen.
Een installatie of ingrijpende wijziging met startdatum vanaf 1 januari 2013 krijgt enkel warmte-krachtcertificaten gedurende de afschrijvingsperiode die in de berekeningsmethodiek voor de onrendabele top voor de WKK-technologie wordt gehanteerd.
Het aantal warmte-krachtcertificaten dat voor installaties of ingrijpende wijzigingen met startdatum vanaf 1 januari 2013 wordt toegekend voor elke 1 000 kWh primaire energiebesparing, gerealiseerd door gebruik te maken van een kwalitatieve warmte-krachtinstallatie ten opzichte van referentie-installaties, is gelijk aan 1, vermenigvuldigd met de van toepassing zijnde bandingfactor.
De Vlaamse Regering kan, in afwijking van het tweede lid, een alternatieve methode voor toekennen van warmte-krachtcertificaten vastleggen op basis van het aantal vollasturen gehanteerd in de berekeningsmethodiek van de onrendabele top voor die warmte-krachttechnologie.
```

### flemish-energy-decree-2009 p-69937574268f2ea3064ba575 (cited by lk-72b117ce-c25d-49b5-9417-811f978259da)

```text
§ 3. De Vlaamse Regering kan, in afwijking van § 1 en § 2, tweede lid, bepalen dat aan installaties waaraan warmte-krachtcertificaten werden toegekend, na afloop van de periode waarin de installatie in aanmerking komt voor steun op grond van § 1 of § 2, tweede lid, extra warmte-krachtcertificaten worden toegekend.
De Vlaamse Regering legt ook de periode en de voorwaarden vast voor de toekenning van deze extra certificaten, inclusief de manier waarop de bandingfactoren voor deze extra steunperiode worden berekend.
Het aantal extra warmte-krachtcertificaten dat kan worden toegekend voor elke 1 000 kWh primaire energiebesparing die wordt gerealiseerd, is gelijk aan 1, vermenigvuldigd met de van toepassing zijnde bandingfactor.
De bandingfactor is in dit geval maximaal gelijk aan 0,75.
```

### flemish-energy-decree-2009 p-968299ef56c67e678fba09a8 (context by lk-72b117ce-c25d-49b5-9417-811f978259da)

```text
§ 4. De Vlaamse Regering legt de voorwaarden vast waaraan een warmte-krachtinstallatie moet voldoen om te worden beschouwd als een kwalitatieve warmte-krachtinstallatie en bepaalt de referentie-installaties.
```

### flemish-energy-decree-2009 p-a81f547cec85b2756faee42a (context by lk-73373899-6b59-43b0-b146-47bf46d465cb)

```text
§2. Wanneer het VEKA vaststelt dat de eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen in toepassing van artikel 7.1.1., artikel 7.1.2, 7.1.3 en 7.1/1.1 informatie heeft overgemaakt die door het VEKA werd opgevraagd en die volgens de op dat moment gekende feiten niet consistent of niet in overeenstemming is met de realiteit, en die een correcte toepassing van deze bepalingen van dit decreet in de weg staat, dan kan het VEKA die eigenaar, of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen, een administratieve geldboete opleggen die minimaal 100 % en maximaal 130 % bedraagt van de onterecht ontvangen steun. De onterecht ontvangen steun wordt berekend als het aantal onterecht toegekende certificaten vermenigvuldigd met de bandingdeler.
Indien voor de productie-installatie waarvoor de inconsistente of foutieve gegevens, vermeld in het eerste lid, aan het VEKA werden verstrekt door het VEKA reeds een bandingfactor werd berekend, dan komt deze bandingfactor te vervallen. In voorkomend geval wordt opnieuw een bandingfactor berekend.
```

### flemish-energy-decree-2009 p-c96cd18ad70f2245bfbbbdc9 (cited by lk-73373899-6b59-43b0-b146-47bf46d465cb)

```text
§3. Wanneer het VEKA vaststelt dat de eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen informatie heeft overgemaakt die door het VEKA werd opgevraagd en die volgens de op dat moment gekende feiten, niet consistent of niet in overeenstemming met de realiteit is, en die een correcte berekening van een projectspecifieke bandingfactor zoals bedoeld in artikel 7.1.4/1., § 1, tweede lid, in de weg staat, dan kan het VEKA die eigenaar, of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen, een administratieve geldboete opleggen die minimaal 100 % en maximaal 130 % bedraagt van de onterecht ontvangen steun. De onterecht ontvangen steun wordt berekend als het aantal onterecht toegekende certificaten vermenigvuldigd met de bandingdeler.
Indien voor de productie-installatie waarvoor de inconsistente of foutieve gegevens, vermeld in het eerste lid, aan het VEKA werden verstrekt door het VEKA reeds een bandingfactor werd berekend, dan komt deze bandingfactor te vervallen. In voorkomend geval wordt opnieuw een bandingfactor berekend.
```

### flemish-energy-decree-2009 p-8602650a37c0bfd62c5d6480 (context by lk-73373899-6b59-43b0-b146-47bf46d465cb)

```text
§4. Als het VEKA vaststelt dat de eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daarvoor door hem is aangewezen, informatie als vermeld in paragraaf 1, 2 en 3, heeft bezorgd die door het VEKA is opgevraagd en die volgens de feiten die op dat moment bekend zijn, niet consistent of niet in overeenstemming is met de realiteit, en dat een correcte toepassing van de in paragraaf 1, 2 en 3 vermelde bepalingen van dit decreet in de weg staat, zon- der dat daarvoor onterecht steun is toegekend, kan het VEKA die eigenaar, of de natuurlijke persoon of rechtspersoon die daarvoor door hem is aangewezen, een administratieve geldboete opleggen. De administratieve geldboete is niet lager dan 500 euro en niet hoger dan 500.000 euro.
```

### flemish-energy-decree-2009 p-0506af4db383af3b72bca235 (context by lk-75045854-28a0-4f66-9c33-e91bba289a40)

```text
§ 3. De Vlaamse Nutsregulator stelt de indienings- en goedkeuringsprocedure voor de tariefvoorstellen op met akkoord van en in samenspraak met de distributienetbeheerders. Bij gebrek aan een akkoord is de procedure als volgt:
1° de distributienetbeheerder dient binnen dertig dagen op voorstel van de Vlaamse Nutsregulator zijn tariefvoorstel in voor het volgende jaar in de vorm van het rapporteringsmodel dat de Vlaamse Nutsregulator vaststelt overeenkomstig artikel 4.1.32, § 1, 1° ;
2° de distributienetbeheerder bezorgt het tariefvoorstel in één exemplaar met een aangetekende brief aan de Vlaamse Nutsregulator of geeft het af tegen ontvangstbewijs. De distributienetbeheerder bezorgt tegelijk een elektronische versie van het tariefvoorstel dat de Vlaamse Nutsregulator kan bewerken;
3° binnen vijftien dagen na de ontvangst van het tariefvoorstel bevestigt de Vlaamse Nutsregulator aan de distributienetbeheerder met een aangetekende brief of door afgifte tegen ontvangstbewijs, alsook per e-mail, dat het dossier volledig is of bezorgt de distributienetbeheerder een lijst van aanvullende inlichtingen of vragen die de distributienetbeheerder moet verstrekken of beantwoorden. Binnen vijftien dagen na ontvangst van de voormelde lijst, verstrekt de distributienetbeheerder de gevraagde aanvullende inlichtingen, antwoorden en, in voorkomend geval, een aangepast tariefvoorstel met een aangetekende brief of door afgifte tegen ontvangstbewijs, en tegelijk op elektronische wijze aan de Vlaamse Nutsregulator. De onder dit punt vermelde procedure tot bekomen van bijkomende inlichtingen kan herhaald worden indien de Vlaamse Nutsregulator dit nuttig acht;
4° binnen vijftien dagen na ontvangst van het tariefvoorstel, vermeld in punt 2°, of, in voorkomend geval, binnen vijftien dagen na ontvangst van de laatste antwoorden en de laatste aanvullende inlichtingen en, in voorkomend geval, een aangepast tariefvoorstel, van de distributienetbeheerder, vermeld in punt 3°, brengt de Vlaamse Nutsregulator de distributienetbeheerder met een aangetekende brief of door afgifte tegen ontvangstbewijs, en tegelijk op elektronische wijze op de hoogte van zijn ontwerp van beslissing over het tariefvoorstel in kwestie. Ingeval de Vlaamse Nutsregulator in zijn ontwerp beslist tot weigering van het tariefvoorstel geeft de Vlaamse Nutsregulator op gemotiveerde wijze aan welke punten de distributienetbeheerder moet aanpassen overeenkomstig de tariefmethodologie om een beslissing tot goedkeuring van de Vlaamse Nutsregulator te verkrijgen;
5° als de Vlaamse Nutsregulator een ontwerp van beslissing tot weigering van het tariefvoorstel aan de distributienetbeheerder bezorgt, kan de distributienetbeheerder binnen vijftien dagen na ontvangst van dat ontwerp van beslissing zijn bezwaren daarover meedelen aan de Vlaamse Nutsregulator. Die bezwaren worden afgegeven tegen ontvangstbewijs of met een aangetekende brief verzonden aan de Vlaamse Nutsregulator, en tegelijk op elektronische wijze. De distributienetbeheerder kan binnen vijftien dagen na ontvangst van het ontwerp van beslissing tot weigering van het tariefvoorstel, zijn aangepaste tariefvoorstel in één exemplaar met een aangetekende brief of door afgifte met ontvangstbewijs aan de Vlaamse Nutsregulator bezorgen. De distributienetbeheerder bezorgt tegelijk een elektronische kopie aan de Vlaamse Nutsregulator. Binnen vijftien dagen nadat de Vlaamse Nutsregulator het ontwerp van de beslissing over het tariefvoorstel of, in voorkomend geval, binnen vijftien dagen na ontvangst van de bezwaren en in voorkomend geval het aangepaste tariefvoorstel, heeft verzonden, brengt de Vlaamse Nutsregulator de distributienetbeheerder met een aangetekende brief of door afgifte tegen ontvangstbewijs, alsook elektronisch, op de hoogte van zijn beslissing tot goedkeuring of weigering van het in voorkomend geval aangepaste tariefvoorstel;
6° als de distributienetbeheerder zijn verplichtingen niet nakomt binnen de termijnen, vermeld in de punten 1° tot 5°, of als de Vlaamse Nutsregulator een beslissing heeft genomen tot weigering van het tariefvoorstel of tot weigering van het aangepaste tariefvoorstel, zijn voorlopige tarieven die de Vlaamse Nutsregulator oplegt, van kracht, tot de distributienetbeheerder zijn verplichtingen, vermeld in de punten 1° tot 5°, alsnog is nagekomen, tot alle rechtsmiddelen van de distributienetbeheerder of van de Vlaamse Nutsregulator zijn uitgeput, of tot over de twistpunten tussen de Vlaamse Nutsregulator en de distributienetbeheerder een akkoord wordt bereikt. De Vlaamse Nutsregulator is bevoegd om te besluiten tot passende compenserende maatregelen als de definitieve tarieven afwijken van de voorlopige tarieven.
```

### flemish-energy-decree-2009 p-1fc515686d71589290e77db1 (cited by lk-75045854-28a0-4f66-9c33-e91bba289a40)

```text
§ 4. Onverminderd de mogelijkheid van de Vlaamse Nutsregulator om de tarieven gedurende de reguleringsperiode te allen tijde en in afwijking van de termijnen uit de procedure, vermeld in paragraaf 3, op eigen initiatief te wijzigen, kan een distributienetbeheerder, voor zover dat strikt noodzakelijk wordt geacht, binnen de reguleringsperiode een gemotiveerde vraag tot herziening van zijn tarieven ter goedkeuring voorleggen aan de Vlaamse Nutsregulator. Het gemotiveerd verzoek tot herziening van de tarieven houdt rekening met de tariefmethodologie, zonder de integriteit van de bestaande tariefstructuur te wijzigen. Het gemotiveerd verzoek tot herziening van de tarieven wordt door de distributienetbeheerder ingediend en door de Vlaamse Nutsregulator behandeld overeenkomstig de geldende procedure, vermeld in paragraaf 3.
```

### flemish-energy-decree-2009 p-4baca40bc815c9d976cf0f70 (context by lk-75045854-28a0-4f66-9c33-e91bba289a40)

```text
§ 5. Met inachtneming van de vertrouwelijkheid van informatie met een persoonlijk karakter of van commercieel gevoelige informatie met betrekking tot de distributienetbeheerders, leveranciers of de netgebruikers publiceert de Vlaamse Nutsregulator op zijn website, op een transparante wijze, de stand van zaken van de goedkeuringsprocedure van de tariefvoorstellen, de ontwerpen van tarifaire beslissingen en, in voorkomend geval, de goedgekeurde tariefvoorstellen die de distributienetbeheerders hebben ingediend.
De Vlaamse Nutsregulator publiceert de tarieven en hun motivering binnen drie werkdagen na hun goedkeuring op zijn website. De Vlaamse Nutsregulator houdt rekening met een redelijke implementatietermijn voor de leveranciers.
```

