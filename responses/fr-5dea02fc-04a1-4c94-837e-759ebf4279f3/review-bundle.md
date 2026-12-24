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
  "seconds": 12.3,
  "detail": "run by the remote factory executor at e035a736678c5d84c8fbc3e84b31fbf2b566c59e"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.6,
  "detail": "run by the remote factory executor at e035a736678c5d84c8fbc3e84b31fbf2b566c59e"
 }
]
```

## lk-69869224-a6f5-4f2d-89ee-09a9752b7d39

- inputSha256: `fb2b5425a4db72f4749e726937bfe36f52fffb3f7323b6c142ab49b6b5d7ecc3`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-e959b84101b275ac6d00454a (context), flemish-energy-decree-2009/p-4b0a5c7d507d2bd49d672551 (cited), flemish-energy-decree-2009/p-2d5b4aea00ddc653fe87a847 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-69869224-a6f5-4f2d-89ee-09a9752b7d39","kind":"obligation","title":"Separate PV expansion production meter and inverter","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-4b0a5c7d507d2bd49d672551","versionId":"1507393","versionStart":"2025-01-01","quote":"Als een installatie voor zonne-energie wordt uitgebreid in een periode die recht geeft op een andere minimumsteun dan de minimumsteun op de datum van indienstneming van de oorspronkelijke installatie of de vorige uitbreiding, moet een aparte productiemeter en omvormer worden geplaatst voor de meting van de productie van de bijgeplaatste zonnepanelen. De minimumsteun voor de groenestroomcertificaten toegekend voor de productie via deze bijgeplaatste zonnepanelen is de minimumsteun van de datum van indienstneming van de uitbreiding van de installatie."}],"actor":{"text":"Actor expanding solar installation","evidenceIds":["e1"]},"action":{"text":"Install separate production meter and inverter for added solar panels where expansion falls in different minimum-support period; apply expansion commissioning-date support to certificates attributable to added panels.","evidenceIds":["e1"]},"conditions":[{"text":"Expansion qualifies for different minimum support from original commissioning or previous expansion.","evidenceIds":["e1"]}],"limitations":["Article 7.1.6.. Verify operative version, precise referenced conditions, implementing rules and project-specific classification. Historical dates, rates and support periods do not establish current eligibility. Where a schedule is cited, use exact source rows, not this summary.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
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

## lk-71b50e77-3d5a-45e8-aa3d-d52b72b40f31

- inputSha256: `35a14d39c5f451e8c0c5cf59382012abd71ea9996e7e0b254c4cd9241c524a0f`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-8caef36f5df1841a36a278a5 (context), flemish-energy-decree-2009/p-e959b84101b275ac6d00454a (cited), flemish-energy-decree-2009/p-4b0a5c7d507d2bd49d672551 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-71b50e77-3d5a-45e8-aa3d-d52b72b40f31","kind":"financial","title":"Renewable electricity minimum support certificate transfer conditions","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-e959b84101b275ac6d00454a","versionId":"1507393","versionStart":"2025-01-01","quote":"§ 1. De netbeheerders kennen voor zover de producent zelf daarom verzoekt een minimumsteun toe voor de productie van elektriciteit uit hernieuwbare energiebronnen die is opgewekt in installaties die aangesloten zijn op hun net en op gesloten distributienetten, gekoppeld aan hun net. Als bewijs van zijn productie van elektriciteit uit hernieuwbare energiebronnen draagt de producent het overeenstemmende aantal groenestroomcertificaten over aan de betrokken netbeheerder."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-e959b84101b275ac6d00454a","versionId":"1507393","versionStart":"2025-01-01","quote":"Een groenestroomcertificaat kan maar eenmaal aan een netbeheerder worden overgedragen. Er kan geen steun worden verleend voor elektriciteit uit hernieuwbare energiebronnen waarvoor het betreffende groenestroomcertificaat niet kan worden aanvaard in het kader van artikel 7.1.10. Er kan geen steun meer worden verleend als het groenestroomcertificaat op het moment van het aanbieden aan de netbeheerder nog minder dan twaalf maanden geldig is."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-e959b84101b275ac6d00454a","versionId":"1507393","versionStart":"2025-01-01","quote":"De minimumsteun wordt vastgelegd afhankelijk van de gebruikte hernieuwbare energiebron en de gebruikte productietechnologie."}],"actor":{"text":"Network operator and renewable electricity producer","evidenceIds":["e1","e2","e3"]},"action":{"text":"On producer request grant minimum support for eligible renewable production connected to operator network or coupled closed distribution network against transfer of corresponding green certificates.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"Certificate transferable only once; no support for certificate not acceptable under article 7.1.10 or with less than twelve months validity at offer.","evidenceIds":["e1","e2","e3"]}],"limitations":["Article 7.1.6.. Verify operative version, precise referenced conditions, implementing rules and project-specific classification. Historical dates, rates and support periods do not establish current eligibility. Where a schedule is cited, use exact source rows, not this summary.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-73373899-6b59-43b0-b146-47bf46d465cb

- inputSha256: `634e1d461e9a7b1ad9482b79bdd6b481484cd436aafee6f39719dbbb7109a436`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-a81f547cec85b2756faee42a (context), flemish-energy-decree-2009/p-c96cd18ad70f2245bfbbbdc9 (cited), flemish-energy-decree-2009/p-8602650a37c0bfd62c5d6480 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-73373899-6b59-43b0-b146-47bf46d465cb","kind":"financial","title":"VEKA fine for inaccurate project-specific banding factor information","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-c96cd18ad70f2245bfbbbdc9","versionId":"1462769","versionStart":"2023-01-08","quote":"§3. Wanneer het VEKA vaststelt dat de eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen informatie heeft overgemaakt die door het VEKA werd opgevraagd en die volgens de op dat moment gekende feiten, niet consistent of niet in overeenstemming met de realiteit is, en die een correcte berekening van een projectspecifieke bandingfactor zoals bedoeld in artikel 7.1.4/1., § 1, tweede lid, in de weg staat, dan kan het VEKA die eigenaar, of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen, een administratieve geldboete opleggen die minimaal 100 % en maximaal 130 % bedraagt van de onterecht ontvangen steun. De onterecht ontvangen steun wordt berekend als het aantal onterecht toegekende certificaten vermenigvuldigd met de bandingdeler."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-c96cd18ad70f2245bfbbbdc9","versionId":"1462769","versionStart":"2023-01-08","quote":"Indien voor de productie-installatie waarvoor de inconsistente of foutieve gegevens, vermeld in het eerste lid, aan het VEKA werden verstrekt door het VEKA reeds een bandingfactor werd berekend, dan komt deze bandingfactor te vervallen. In voorkomend geval wordt opnieuw een bandingfactor berekend."}],"actor":{"text":"VEKA and production installation owner or designated person","evidenceIds":["e1","e2"]},"action":{"text":"VEKA may impose fine where requested inconsistent or unrealistic information prevents correct calculation of project-specific banding factor; existing factor lapses and is recalculated where appropriate.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Conditions under article 13.4.2/1 §3.","evidenceIds":["e1","e2"]}],"quantities":[{"text":"Fine 100% to 130% of wrongly received support; support calculated as wrongly awarded certificate count multiplied by banding divisor.","evidenceIds":["e1","e2"]}],"limitations":["Article 13.4.2/1 §3. Verify referenced calculation and enforcement provisions.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-789e0dd9-9b48-4409-8c6b-958874cefd6c

- inputSha256: `b7977b9aeddb61b59a0c0a384f1eb8db726dca489ab45c9f0efbc15686653dbc`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-2fe9eb14015243bfad0b59f3 (context), flemish-energy-decree-2009/p-3a48d10a537099036346479e (cited), flemish-energy-decree-2009/p-4604fcb2b9680c3277e80445 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-789e0dd9-9b48-4409-8c6b-958874cefd6c","kind":"prohibition","title":"No gas distribution connection for new buildings with 2025 permit applications","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-3a48d10a537099036346479e","versionId":"1490001","versionStart":"2025-01-01","quote":"In afwijking van artikel 4.1.15, 4.1.16 en 4.1.16/1 voorzien aardgasdistributienetbeheerders voor residentiële gebouwen en niet-residentiële gebouwen waarvoor vanaf 1 januari 2025 een omgevingsvergunning voor stedenbouwkundige handelingen aangaande nieuwbouw worden aangevraagd niet meer in een aansluiting op het aardgasdistributienet."}],"actor":{"text":"Gas distribution network operators","evidenceIds":["e1"]},"action":{"text":"Do not provide a connection to the natural gas distribution network for the covered new buildings.","evidenceIds":["e1"]},"conditions":[{"text":"Residential or nonresidential building; environmental permit for urban planning acts concerning new construction applied for from 1 January 2025.","evidenceIds":["e1"]}],"limitations":["Article 4.1.16/2. Not a blanket prohibition on all existing gas connections or renovation; verify later amendments and exact permit category.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-7ce605bc-2747-4e2f-a5e0-8c8a32715621

- inputSha256: `2925fb81f569cc888d0bd344484d2f9cd212612d8e639fcec53fc14a0c22478d`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-2bf3138f1ca153a8649ff492 (context), flemish-energy-decree-2009/p-7de04c88b2205361fa99bde7 (cited), flemish-energy-decree-2009/p-410487424e33e7e6a818f84c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7ce605bc-2747-4e2f-a5e0-8c8a32715621","kind":"amendment","title":"Repeal of predecessor Flemish energy and EPB legislation","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-7de04c88b2205361fa99bde7","versionId":"1136048","quote":"De volgende regelingen worden opgeheven :"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-7de04c88b2205361fa99bde7","versionId":"1136048","quote":"1° de wet van 10 maart 1925 op de electriciteitsvoorziening, voor wat de Vlaamse energiebevoegdheden betreft;"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-7de04c88b2205361fa99bde7","versionId":"1136048","quote":"2° het decreet van 17 juli 2000 houdende organisatie van de elektriciteitsmarkt;"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-7de04c88b2205361fa99bde7","versionId":"1136048","quote":"3° het decreet van 6 juli 2001 houdende de organisatie van de gasmarkt;"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-7de04c88b2205361fa99bde7","versionId":"1136048","quote":"4° het decreet van 2 april 2004 tot vermindering van de uitstoot van broeikasgassen in het Vlaamse Gewest door het bevorderen van het rationeel energiegebruik, het gebruik van hernieuwbare energiebronnen en de toepassing van de flexibiliteitsmechanismen uit het Protocol van Kyoto;"},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-7de04c88b2205361fa99bde7","versionId":"1136048","quote":"5° het decreet van 30 april 2004 tot oprichting van het publiekrechtelijk vormgegeven extern verzelfstandigd agentschap Vlaamse Reguleringsinstantie voor de Elektriciteits- en Gasmarkt;"},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-7de04c88b2205361fa99bde7","versionId":"1136048","quote":"6° het decreet van 22 december 2006 houdende eisen en handhavingsmaatregelen op het vlak van de energieprestaties en het binnenklimaat voor gebouwen en tot uitvoering van een energieprestatiecertificaat en tot wijziging van artikel 22 van het REG-decreet."}],"actor":{"text":"Flemish legislature","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"action":{"text":"Repeal the listed predecessor electricity, gas, energy-efficiency, regulator and EPB enactments; the 1925 electricity law repeal is limited to Flemish energy competences.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"limitations":["Article 15.2.1. Verify commencement and surviving transitional provisions before excluding a historical source.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-7d8b7182-9227-4b85-99bb-2b128d4d74f6

- inputSha256: `3359392967de515df0c948577cb01f31685ec8de30d924cb34a5e93b49e3035a`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-158fb67c86e039bc42fb7c00 (context), flemish-energy-decree-2009/p-8bc2c9b2c1a2e315278cdd43 (cited), flemish-energy-decree-2009/p-f515228711689769dde7cf2a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7d8b7182-9227-4b85-99bb-2b128d4d74f6","kind":"reference","title":"Delegated EPB exemptions for heritage and other buildings","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-8bc2c9b2c1a2e315278cdd43","versionId":"1445195","versionStart":"2022-04-09","quote":"De Vlaamse Regering kan vrijstellingen of afwijkingen toestaan op de door haar vastgestelde EPB-eisen :"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-8bc2c9b2c1a2e315278cdd43","versionId":"1445195","versionStart":"2022-04-09","quote":"1° voor beschermde monumenten of gebouwen die deel uitmaken van een beschermd landschap, stads- of dorpsgezicht of gebouwen die opgenomen zijn in de inventaris van het bouwkundige erfgoed voor zover de toepassing van bepaalde EPB-eisen hun karakter of aanzicht op onaanvaardbare wijze zou veranderen;"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-8bc2c9b2c1a2e315278cdd43","versionId":"1445195","versionStart":"2022-04-09","quote":"2° voor gebouwen die worden gebruikt voor erediensten en religieuze activiteiten;"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-8bc2c9b2c1a2e315278cdd43","versionId":"1445195","versionStart":"2022-04-09","quote":"3° als voor het verkrijgen van de omgevingsvergunning of de melding de tussenkomst van een architect niet vereist is;"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-8bc2c9b2c1a2e315278cdd43","versionId":"1445195","versionStart":"2022-04-09","quote":"4° als het behalen van de EPB-eisen bij bestaande gebouwen en bij nieuwe gebouwen technisch, functioneel of economisch niet haalbaar is;"},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-8bc2c9b2c1a2e315278cdd43","versionId":"1445195","versionStart":"2022-04-09","quote":"5° voor industriële gebouwen of werkplaatsen;"},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-8bc2c9b2c1a2e315278cdd43","versionId":"1445195","versionStart":"2022-04-09","quote":"Als de Vlaamse Regering wat punt 3° betreft een vrijstelling toestaat, als vermeld in het eerste lid, 3°, dan gelden de EPB-eisen, vermeld in artikel 11.1.1, § 2."}],"actor":{"text":"Flemish Government","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"action":{"text":"May allow exemptions or derogations from EPB requirements for specified categories, including qualifying protected heritage, religious buildings, work not requiring architect involvement, technically/functionally/economically infeasible compliance, and industrial buildings or workshops.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"Heritage category requires unacceptable alteration of character or appearance by application of particular EPB requirements.","evidenceIds":["e1","e2","e3","e4","e5","e6"]}],"exceptions":[{"text":"If the Government grants an exemption for works not requiring an architect (point 3), the EPB requirements of article 11.1.1, § 2, still apply.","evidenceIds":["e4","e7"]}],"limitations":["Article 11.1.4 points 1–5 only; other categories in the article are not addressed here. Delegated power, not automatic exemption.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-energy-decree-2009 p-e959b84101b275ac6d00454a (cited by lk-69869224-a6f5-4f2d-89ee-09a9752b7d39, lk-71b50e77-3d5a-45e8-aa3d-d52b72b40f31)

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

### flemish-energy-decree-2009 p-4b0a5c7d507d2bd49d672551 (cited by lk-69869224-a6f5-4f2d-89ee-09a9752b7d39, lk-71b50e77-3d5a-45e8-aa3d-d52b72b40f31)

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

### flemish-energy-decree-2009 p-2d5b4aea00ddc653fe87a847 (context by lk-69869224-a6f5-4f2d-89ee-09a9752b7d39)

```text
§ 2. De netbeheerders brengen minstens één keer per jaar certificaten die aan hen werden overgedragen op de markt om de kosten die verbonden zijn aan de verplichting, vermeld in paragraaf 1, te recupereren. De Vlaamse Nutsregulator zorgt voor de transparantie en de regulariteit van de verkoop van die certificaten door de netbeheerders. De Vlaamse Regering kan nadere regels bepalen betreffende de manier waarop, de voorwaarden waaronder en het tijdsbestek waarbinnen de netbeheerder de certificaten terug op de markt brengt.
De lijsten van de overgedragen certificaten en van de certificaten die door de netbeheerders op de markt werden gebracht, worden maandelijks door de netbeheerders aan de Vlaamse Nutsregulator meegedeeld.
Vanaf het jaar 2010 verrekenen de netbeheerders, met uitzondering van de netbeheerder die overeenkomstig de federale Elektriciteitswet ook als transmissienetbeheerder is aangeduid, jaarlijks in het jaar n onderling de kost van de verplichting, vermeld in paragraaf 1, in verhouding tot de hoeveelheden verdeelde elektriciteit in het jaar n-1. De te verdelen kosten worden per netbeheerder beperkt tot een percentage van het distributiebudget, dat overeenstemt met het aandeel dat de kosten van de verplichting voor alle betrokken netbeheerders samen vertegenwoordigt in het totale distributiebudget, plus 5 %.
Vanaf het jaar 2015 verrekenen de netbeheerders, met uitzondering van de netbeheerder die overeenkomstig de federale Elektriciteitswet ook als transmissienetbeheerder is aangeduid, jaarlijks in het jaar n onderling de kosten van de verplichting, vermeld in paragraaf 1, in verhouding tot de hoeveelheden verdeelde elektriciteit in het jaar n-1.
```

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

### flemish-energy-decree-2009 p-8caef36f5df1841a36a278a5 (context by lk-71b50e77-3d5a-45e8-aa3d-d52b72b40f31)

```text
Groenestroomcertificaten en warmte-krachtcertificaten worden toegekend door de Vlaamse Nutsregulator op basis van de gegevens die hem daartoe worden overgemaakt door het VEKA, de netbeheerders, de transmissienetbeheerder, de eigenaar van de productie-installatie of diens gemachtigde.
De Vlaamse Regering legt de nadere toepassingsregels en procedures vast met betrekking tot de aanvraag, de toekenning, inclusief de gevallen van de schorsing en intrekking van de uitgifte ervan, van groenestroomcertificaten en warmte-krachtcertificaten, met inbegrip van de gegevensoverdracht, bedoeld in het vorig lid. De Vlaamse Regering zorgt er hierbij voor dat een onderneming in moeilijkheden geen aanvraagdossiers voor het verkrijgen van groenestroomcertificaten of warmtekracht certificaten kan indienen.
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

### flemish-energy-decree-2009 p-2fe9eb14015243bfad0b59f3 (context by lk-789e0dd9-9b48-4409-8c6b-958874cefd6c)

```text
In afwijking van artikel 4.1.15 en artikel 4.1.16, kan elke aardgasdistributienetbeheerder bij nieuwe grote verkavelingen, grote groepswoningbouwprojecten of grote appartementsgebouwen, waarvan de omgevingsvergunning voor het verkavelen van gronden of voor stedenbouwkundige handelingen vanaf 1 januari 2021 is aangevraagd, alleen nog voorzien in een aansluiting op het aardgasdistributienet in geval van collectieve verwarming via warmte-krachtkoppeling of in combinatie met een hernieuwbare-energiesysteem als hoofdverwarming.
Het eerste lid is eveneens van toepassing op grote verkavelingen, grote groepswoningbouwprojecten of grote appartementsgebouwen, waarbij het definitief vastgestelde projectbesluit overeenkomstig artikel 39 van het decreet van 25 april 2014 betreffende complexe projecten geldt als omgevingsvergunning.
De Vlaamse Regering bepaalt de nadere regels over de grootte van de verkavelingen, de groepswoningbouwprojecten en de appartementsgebouwen die onder de verplichting, vermeld in het eerste en tweede lid, vallen, en over de hernieuwbare-energiesystemen die hiervoor in aanmerking komen.
```

### flemish-energy-decree-2009 p-3a48d10a537099036346479e (cited by lk-789e0dd9-9b48-4409-8c6b-958874cefd6c)

```text
In afwijking van artikel 4.1.15, 4.1.16 en 4.1.16/1 voorzien aardgasdistributienetbeheerders voor residentiële gebouwen en niet-residentiële gebouwen waarvoor vanaf 1 januari 2025 een omgevingsvergunning voor stedenbouwkundige handelingen aangaande nieuwbouw worden aangevraagd niet meer in een aansluiting op het aardgasdistributienet.
```

### flemish-energy-decree-2009 p-4604fcb2b9680c3277e80445 (context by lk-789e0dd9-9b48-4409-8c6b-958874cefd6c)

```text
Teneinde de veilige en betrouwbare werking van het net te garanderen, dienen installateurs van hernieuwbare energiesystemen en installateurs van elektriciteitsopslagfaciliteiten maandelijks aan elke netbeheerder in wiens gebied ze gedurende de voorgaande maand werken hebben uitgevoerd een lijst met hernieuwbare energie-installaties voor elektriciteitsproductie en elektriciteitsopslagfaciliteiten die door hen werden geïnstalleerd over te maken. De Vlaamse Regering kan nadere regels vaststellen met betrekking tot de vorm en de inhoud van deze meldingen.
```

### flemish-energy-decree-2009 p-2bf3138f1ca153a8649ff492 (context by lk-7ce605bc-2747-4e2f-a5e0-8c8a32715621)

```text
In artikel 7 van hetzelfde decreet worden de volgende wijzigingen aangebracht :
1° § 2 wordt vervangen door wat volgt :
« § 2. Voor wat de ononderbroken toevoer van elektriciteit en aardgas betreft, vermeld in artikel 6.1.1 van het Energiedecreet, geeft de lokale adviescommissie binnen dertig kalenderdagen na ontvangst van het verzoek en na een contradictoir onderzoek dat een antwoord geeft op de vraag of de huishoudelijke afnemer niet in een situatie verkeert waardoor afsluiting onverantwoord zou zijn, een advies over onderstaande gevallen :
a) het verzoek van de netbeheerder om de huishoudelijke afnemer af te sluiten, in de gevallen die vermeld zijn in artikel 6.1.2, § 1, eerste lid, 5°, 6°, 7° en 8°, van het Energiedecreet;
b) het verzoek tot heraansluiting van de huishoudelijke afnemer, na beëindiging van de gevallen, vermeld in artikel 6.1.2, § 1, eerste lid, van het Energiedecreet.
Bij ontstentenis van een advies binnen de voormelde termijn wordt het advies over het verzoek van de netbeheerder, vermeld in het eerste lid, a), geacht negatief te zijn.
Bij ontstentenis van een advies binnen de voormelde termijn wordt het advies over het verzoek tot heraansluiting van de huishoudelijke afnemer, vermeld in het eerste lid, b ), geacht positief te zijn. »;
2° in § 4 worden de woorden « of een huishoudelijke aardgasafnemer » geschrapt.
```

### flemish-energy-decree-2009 p-7de04c88b2205361fa99bde7 (cited by lk-7ce605bc-2747-4e2f-a5e0-8c8a32715621)

```text
De volgende regelingen worden opgeheven :
1° de wet van 10 maart 1925 op de electriciteitsvoorziening, voor wat de Vlaamse energiebevoegdheden betreft;
2° het decreet van 17 juli 2000 houdende organisatie van de elektriciteitsmarkt;
3° het decreet van 6 juli 2001 houdende de organisatie van de gasmarkt;
4° het decreet van 2 april 2004 tot vermindering van de uitstoot van broeikasgassen in het Vlaamse Gewest door het bevorderen van het rationeel energiegebruik, het gebruik van hernieuwbare energiebronnen en de toepassing van de flexibiliteitsmechanismen uit het Protocol van Kyoto;
5° het decreet van 30 april 2004 tot oprichting van het publiekrechtelijk vormgegeven extern verzelfstandigd agentschap Vlaamse Reguleringsinstantie voor de Elektriciteits- en Gasmarkt;
6° het decreet van 22 december 2006 houdende eisen en handhavingsmaatregelen op het vlak van de energieprestaties en het binnenklimaat voor gebouwen en tot uitvoering van een energieprestatiecertificaat en tot wijziging van artikel 22 van het REG-decreet.
```

### flemish-energy-decree-2009 p-410487424e33e7e6a818f84c (context by lk-7ce605bc-2747-4e2f-a5e0-8c8a32715621)

```text
Voor distributienetbeheerders die minder dan honderd huishoudelijke afnemers hebben, kan de Vlaamse Regering voorzien in uitzonderingen, voor zover daarvoor een technische of financiële noodzaak bestaat.
```

### flemish-energy-decree-2009 p-158fb67c86e039bc42fb7c00 (context by lk-7d8b7182-9227-4b85-99bb-2b128d4d74f6)

```text
§ 2. Voor de aflevering van energieprestatiecertificaten bij bouw wordt de verslaggever aangewezen als energiedeskundige.
```

### flemish-energy-decree-2009 p-8bc2c9b2c1a2e315278cdd43 (cited by lk-7d8b7182-9227-4b85-99bb-2b128d4d74f6)

```text
De Vlaamse Regering kan vrijstellingen of afwijkingen toestaan op de door haar vastgestelde EPB-eisen :
1° voor beschermde monumenten of gebouwen die deel uitmaken van een beschermd landschap, stads- of dorpsgezicht of gebouwen die opgenomen zijn in de inventaris van het bouwkundige erfgoed voor zover de toepassing van bepaalde EPB-eisen hun karakter of aanzicht op onaanvaardbare wijze zou veranderen;
2° voor gebouwen die worden gebruikt voor erediensten en religieuze activiteiten;
3° als voor het verkrijgen van de omgevingsvergunning of de melding de tussenkomst van een architect niet vereist is;
4° als het behalen van de EPB-eisen bij bestaande gebouwen en bij nieuwe gebouwen technisch, functioneel of economisch niet haalbaar is;
5° voor industriële gebouwen of werkplaatsen;
6° voor tijdelijke constructies;
7° voor alleenstaande gebouwen met een totale bruikbare vloeroppervlakte van minder dan 50 m2;
8° voor niet voor bewoning bestemde gebouwen van landbouwbedrijven met een lage energiebehoefte en niet voor bewoning bestemde gebouwen van landbouwbedrijven die in gebruik zijn bij een sector die onder een energiebeleidsovereenkomst inzake energieprestatie valt;
9° voor de niet voor bewoning bestemde gedeelten met een maximale bruikbare vloeroppervlakte van 50 m2 met een andere functie dan industrie of landbouw, gelegen in industriële gebouwen, niet voor bewoning bestemde gebouwen van landbouwbedrijven met een lage energiebehoefte en niet voor bewoning bestemde gebouwen van landbouwbedrijven die in gebruik zijn bij een sector die onder een energiebeleidsovereenkomst inzake energieprestatie valt.
Als de Vlaamse Regering wat punt 3° betreft een vrijstelling toestaat, als vermeld in het eerste lid, 3°, dan gelden de EPB-eisen, vermeld in artikel 11.1.1, § 2.
```

### flemish-energy-decree-2009 p-f515228711689769dde7cf2a (context by lk-7d8b7182-9227-4b85-99bb-2b128d4d74f6)

```text
Met behoud van de toepassing van artikel 4.1.22/4 en 4.1.22/5 is de syndicus, vermeld in artikel 3.89 van het Burgerlijk Wetboek, gemachtigd om in het kader van de door of krachtens het Burgerlijk Wetboek vastgestelde taken met betrekking tot het administratieve, technische en financiële beheer van het gebouw waarvoor hij door de vereniging van mede-eigenaars als syndicus is aangesteld, voor dat hele gebouw bij de netbeheerder of zijn werkmaatschappij alle EAN-codes op te vragen, te verwerken en te gebruiken voor de uitvoering van die beheerstaken.
De betrokkenen zijn de syndicus, en de eigenaars en gebruikers van de gebouweenheden in het gebouw.
Voor de verwerking van persoonsgegevens in het kader van de doeleinden, vermeld in het eerste lid, is de syndicus de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming.
De syndicus bewaart die gegevens uiterlijk tot de einddatum van zijn mandaat.
```

