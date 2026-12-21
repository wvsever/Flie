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
  "seconds": 10.5,
  "detail": "run by the remote factory executor at 15ebeaf0f404ecfa44ec98e378bd26bc59c36f16"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.3,
  "detail": "run by the remote factory executor at 15ebeaf0f404ecfa44ec98e378bd26bc59c36f16"
 }
]
```

## lk-06218a2e-561e-4367-90d1-eaa3bea54e14

- inputSha256: `8eb3a16538195212f2f653ffe655f76d9fea27179e4baa2e5c87bb7784ea20f5`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-17e0c2d9acb10bbe01e5f33c (context), flemish-energy-decree-2010/p-e498a78de06da55cc2898827 (cited), flemish-energy-decree-2010/p-822ee0052485dd0dd0de5ec4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-06218a2e-561e-4367-90d1-eaa3bea54e14","kind":"financial","title":"Flemish Energiebesluit: Demolition and reconstruction premium budget constraint","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-e498a78de06da55cc2898827","versionId":"1535852","versionStart":"2026-01-01","quote":"Het VEKA verleent die premie aan natuurlijke personen binnen de perken van de middelen die daarvoor beschikbaar zijn op de algemene uitgavenbegroting van de Vlaamse Gemeenschap of de middelen die door de minister daartoe, na beslissing van de Vlaamse Regering, in het Energiefonds worden gereserveerd, en tot het budget is opgebruikt."}],"actor":{"text":"VEKA","evidenceIds":["e1"]},"action":{"text":"Awards the described premium to natural persons only within available reserved funds until the budget is exhausted","evidenceIds":["e1"]},"limitations":["Publisher version 1535852, recorded period 2026-01-01T00:00:00 to ?; this is source metadata, not verified legal applicability.","Only the narrow cited claim is proposed; check surrounding conditions, exceptions, subsequent law and current applicability independently. No executable rule or entitlement."]}
```

## lk-0fa615ac-b931-41b9-b05d-739c8d964992

- inputSha256: `1cdc795063e73966f6f8725d297dd45247672574b74e198743dfe0a197d782b1`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-9618b334e0927385f9876041 (context), flemish-energy-decree-2010/p-e12647bdc7177f90a6d9ee10 (cited), flemish-energy-decree-2010/p-865aea62023f1ea43f94911e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-0fa615ac-b931-41b9-b05d-739c8d964992","kind":"deadline","title":"Flemish Energiebesluit: Renovation loan drawdown deadline","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-e12647bdc7177f90a6d9ee10","versionId":"1535847","versionStart":"2026-01-01","quote":"De uiterste opnamedatum van de verbouwlening bedraagt zesendertig maanden na de ondertekening."}],"actor":{"text":"Renovation loan borrower","evidenceIds":["e1"]},"action":{"text":"Draw down by the final deadline measured from signing","evidenceIds":["e1"]},"timing":[{"text":"36 months after signing","evidenceIds":["e1"]}],"limitations":["Archived article 7.9.2/0/16., publisher version 1535847, recorded start 2026-01-01T00:00:00, recorded end unknown; these are metadata, not verified legal applicability.","Only the narrow cited claim is proposed; surrounding exceptions, related enactments, later amendments and current applicability must be independently checked. No executable rule or entitlement."]}
```

## lk-14ea229e-f46e-4fc5-8ece-59fbf8d93da6

- inputSha256: `19e4d31160e4ec909bab2fcb66c92359c9af839e6177ec6df3b7aec914e9a2e0`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-e1e5ed09961e0f565f1d0601 (context), flemish-energy-decree-2010/p-6464a968e1d11ec1cb144d6f (cited), flemish-energy-decree-2010/p-7128b396886d6d38b55f8c1a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-14ea229e-f46e-4fc5-8ece-59fbf8d93da6","kind":"deadline","title":"Flemish Energiebesluit: Type A energy expert transition deadline","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-6464a968e1d11ec1cb144d6f","versionId":"1495294","versionStart":"2025-01-01","quote":"Energiedeskundigen type A die al erkend zijn vóór 1 januari 2025, voldoen aan de verplichting, vermeld in artikel 8.1.1/3, uiterlijk op een van de volgende data, namelijk de datum die het laatst verstrijkt:\n1° 1 juli 2026;\n2° vijf jaar vanaf de datum van hun laatst geslaagde examen."}],"actor":{"text":"Type A energy experts already recognised before 1 January 2025","evidenceIds":["e1"]},"action":{"text":"Meet article 8.1.1/3 obligation by the later of 1 July 2026 or five years after last passed exam","evidenceIds":["e1"]},"limitations":["Publisher version 1495294, recorded period 2025-01-01T00:00:00 to ?; this is source metadata, not verified legal applicability.","Only the narrow cited claim is proposed; check surrounding conditions, exceptions, subsequent law and current applicability independently. No executable rule or entitlement."]}
```

## lk-1504c132-0357-48b4-8c6e-71e64caa71ff

- inputSha256: `628d59af913861936ad37fdc6355ef44c960768a50677c1bd242e1a22a013c60`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-e87c6e77df430501ab97b023 (context), flemish-energy-decree-2010/p-392321e7d6a1387349e0ccac (cited), flemish-energy-decree-2010/p-9125c5f996f99e1a7d9b42e0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-1504c132-0357-48b4-8c6e-71e64caa71ff","kind":"deadline","title":"Flemish Energiebesluit: Archived demolition and reconstruction grant registration period","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-392321e7d6a1387349e0ccac","versionId":"1535852","versionStart":"2026-01-01","quote":"Om in aanmerking te komen voor de premie, vermeld in paragraaf 1, meldt de aanvrager zich, op straffe van onontvankelijkheid, uiterlijk binnen drie maanden vanaf de datum van de verlening van de omgevingsvergunning voor stedenbouwkundige handelingen aan via een webapplicatie die het VEKA daarvoor ter beschikking stelt."}],"actor":{"text":"Grant applicant","evidenceIds":["e1"]},"action":{"text":"Register via the VEKA web application on pain of inadmissibility","evidenceIds":["e1"]},"timing":[{"text":"Within three months from the grant of the planning permit","evidenceIds":["e1"]}],"limitations":["Archived article 7.12.1., publisher version 1535852, recorded start 2026-01-01T00:00:00, recorded end unknown; these are metadata, not verified legal applicability.","Only the narrow cited claim is proposed; surrounding exceptions, related enactments, later amendments and current applicability must be independently checked. No executable rule or entitlement.","Check the 2026 closure/transition and federal VAT eligibility separately; no active grant inferred."]}
```

## lk-35488c74-2378-4eae-9a19-005db7a84e9d

- inputSha256: `d1525c313c8519ad5d75a0f54799daee04d5323da5e8f2339c364535eda77b0c`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-ecea49b5cc9b53f24ad5b36e (context), flemish-energy-decree-2010/p-60b6e0d8fb531270c0963807 (cited), flemish-energy-decree-2010/p-7f40700ee1f3ee4005aa690a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-35488c74-2378-4eae-9a19-005db7a84e9d","kind":"deadline","title":"Flemish Energiebesluit: Supplier annual electricity-origin evidence filing","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-60b6e0d8fb531270c0963807","versionId":"1512776","versionStart":"2025-01-01","quote":"De leverancier dient voor de controle, vermeld in het eerste lid, jaarlijks voor 31 maart de nodige verantwoordingsstukken in bij de Vlaamse Nutsregulator."}],"actor":{"text":"Electricity supplier","evidenceIds":["e1"]},"action":{"text":"Submit supporting documents to the Flemish Utilities Regulator annually before 31 March for the described control","evidenceIds":["e1"]},"limitations":["Publisher version 1512776, recorded period 2025-01-01T00:00:00 to ?; this is source metadata, not verified legal applicability.","Only the narrow cited claim is proposed; check surrounding conditions, exceptions, subsequent law and current applicability independently. No executable rule or entitlement."]}
```

## lk-496a52dd-7769-4342-b1b8-a9477777d260

- inputSha256: `4dd4f1fcc8866f3148c226058d0a711fdbf234e9bcaf9198eac0bef50d7a7dcd`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-a154499f549e6c2870b58841 (context), flemish-energy-decree-2010/p-161b068f659f8e363058334a (cited), flemish-energy-decree-2010/p-f78711fa54d11d9932de49f0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-496a52dd-7769-4342-b1b8-a9477777d260","kind":"deadline","title":"Flemish Energiebesluit: Digital-meter request acknowledgement","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-161b068f659f8e363058334a","versionId":"1482754","versionStart":"2023-09-07","quote":"Als een netgebruiker verzoekt om een digitale meter te plaatsen, zoals vermeld in artikel 4.1.22/2, 1° en 7° van het Energiedecreet van 8 mei 2009, bevestigt de distributienetbeheerder de ontvangst van deze aanvraag binnen tien werkdagen nadat hij de aanvraag van de netgebruiker heeft ontvangen."}],"actor":{"text":"Distribution network operator","evidenceIds":["e1"]},"action":{"text":"Acknowledge receipt of a net user's digital-meter request under the cited enabling provision","evidenceIds":["e1"]},"timing":[{"text":"Within ten working days of receiving the request","evidenceIds":["e1"]}],"limitations":["Archived article 3.1.55., publisher version 1482754, recorded start 2023-09-07T00:00:00, recorded end unknown; these are metadata, not verified legal applicability.","Only the narrow cited claim is proposed; surrounding exceptions, related enactments, later amendments and current applicability must be independently checked. No executable rule or entitlement."]}
```

## lk-67828a13-eab7-4b39-b465-256614a2f86c

- inputSha256: `70324b1621edb5ed46e12aab2534741c01f9882552bfa8e189787c0ddb869f84`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-b3b72802621e5c71832fbe30 (context), flemish-energy-decree-2010/p-b8964b8e3f7dc529049cf371 (cited), flemish-energy-decree-2010/p-f207a6a863ab948fe1dcd86f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-67828a13-eab7-4b39-b465-256614a2f86c","kind":"threshold","title":"Flemish Energiebesluit: Renovation loan maximum baseline maturity","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-b8964b8e3f7dc529049cf371","versionId":"1535839","versionStart":"2026-01-01","quote":"De verbouwlening heeft een looptijd van ten hoogste driehonderd maanden en wordt verstrekt voor:"}],"actor":{"text":"Renovation loan","evidenceIds":["e1"]},"action":{"text":"General maximum duration is 300 months","evidenceIds":["e1"]},"limitations":["Publisher version 1535839, recorded period 2026-01-01T00:00:00 to ?; this is source metadata, not verified legal applicability.","Only the narrow cited claim is proposed; check surrounding conditions, exceptions, subsequent law and current applicability independently. No executable rule or entitlement."]}
```

## lk-6d7a8b33-640b-4b31-bcc4-da16813df858

- inputSha256: `e3c296ce87ed73277fc68c96ed1404bd6472dac7acaae56278ef9ba7817ee526`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-36de1efd8b5b281617929c96 (context), flemish-energy-decree-2010/p-beaff46fb0b47f01eb5207c2 (cited), flemish-energy-decree-2010/p-0d37e490c40ba8087fb25da6 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6d7a8b33-640b-4b31-bcc4-da16813df858","kind":"obligation","title":"Flemish Energiebesluit: Thermal network meter reading interval","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-beaff46fb0b47f01eb5207c2","versionId":"1512716","versionStart":"2025-01-01","quote":"Elke warmte- of koudenetbeheerder is ertoe gehouden :"},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-beaff46fb0b47f01eb5207c2","versionId":"1512716","versionStart":"2025-01-01","quote":"2° de meteropname minstens tweejaarlijks ter plaatse te laten uitvoeren door een personeelslid of aangestelde van de warmte- of koudenetbeheerder, of via afstandsmeting;"}],"actor":{"text":"Heat or cold network operator","evidenceIds":["e1","e2"]},"action":{"text":"Arrange meter readings at least every two years on site by staff or a delegate, or by remote measurement","evidenceIds":["e1","e2"]},"limitations":["Publisher version 1512716, recorded period 2025-01-01T00:00:00 to ?; this is source metadata, not verified legal applicability.","Only the narrow cited claim is proposed; check surrounding conditions, exceptions, subsequent law and current applicability independently. No executable rule or entitlement."]}
```

## lk-72d84f2d-b507-409a-8ee5-9ab447146a3e

- inputSha256: `3f9a5ca7989a94645a43fbc4728b6c751d43398816faa5d6fbff9e2b3a3fd4a3`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-402d364cd9b7121135c1a265 (context), flemish-energy-decree-2010/p-2457e84f5e27b1c705fd324d (cited), flemish-energy-decree-2010/p-f5a705706bd2e8e714b6f3c7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-72d84f2d-b507-409a-8ee5-9ab447146a3e","kind":"threshold","title":"Flemish Energiebesluit: Central examination passing thresholds for energy experts","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-2457e84f5e27b1c705fd324d","versionId":"1495281","versionStart":"2025-01-01","quote":"Kandidaat-energiedeskundigen of geschorste energiedeskundigen die minstens 60% halen op het hele examen en minstens 50% voor elk onderdeel van het examen, zoals vastgelegd door de minister, slagen voor het centraal examen."}],"actor":{"text":"Candidate or suspended energy expert","evidenceIds":["e1"]},"action":{"text":"Pass the central examination if both prescribed score thresholds are met","evidenceIds":["e1"]},"quantities":[{"text":"At least 60% overall and 50% per component","evidenceIds":["e1"]}],"limitations":["Archived article 8.3.1., publisher version 1495281, recorded start 2025-01-01T00:00:00, recorded end unknown; these are metadata, not verified legal applicability.","Only the narrow cited claim is proposed; surrounding exceptions, related enactments, later amendments and current applicability must be independently checked. No executable rule or entitlement."]}
```

## lk-e9081024-305b-422d-8f49-63dfcd29dfc4

- inputSha256: `307e06a96723be5446dd6b5c754d2c528c246e47542149804ee1a2cc2003b9ba`
- dependencyDigests: `{}`
- passages: flemish-dabm-decree-1995/p-593fc883191df73eb8fa9e73 (context), flemish-dabm-decree-1995/p-69a8b96153aa5dc7845964b1 (cited), flemish-dabm-decree-1995/p-5c99aa98c897ba16c4f53659 (context), flemish-dabm-decree-1995/p-bae0fcdf3ef16f734e8ffc04 (context), flemish-dabm-decree-1995/p-81dafd99be0255975f368b79 (cited), flemish-dabm-decree-1995/p-e68143a872cbf8ec79cb7720 (context), flemish-dabm-decree-1995/p-ac6710df1f9fa32ae0dc6373 (context), flemish-dabm-decree-1995/p-eed67b181b85fb55d2ad2501 (cited), flemish-dabm-decree-1995/p-67be1341ee3d5706939f1636 (context), flemish-dabm-decree-1995/p-3a49a2d9e5741f0b96f72a60 (context), flemish-dabm-decree-1995/p-962389b581952e79fff3a6cf (cited), flemish-dabm-decree-1995/p-38040630e4c3320c10889f11 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e9081024-305b-422d-8f49-63dfcd29dfc4","kind":"reference","title":"DABM arts. 2.2.1, 2.2.4 and 5.4.3 § 2 (environmental quality standards): the Flemish Government sets environmental quality standards for parts of the environment as limit values, which may not be exceeded except in force majeure, and guide values, to be reached as far as possible; they bind companies indirectly, because the Government must take them into account when setting general and sectoral environmental conditions, and the regulations setting them determine the measures to keep to them","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-dabm-decree-1995","passageId":"p-69a8b96153aa5dc7845964b1","quote":"ART. 2.2.1. (vanaf )"},{"id":"e2","sourceId":"flemish-dabm-decree-1995","passageId":"p-81dafd99be0255975f368b79","quote":"Grenswaarden mogen, behoudens in geval van overmacht, niet worden overschreden."},{"id":"e3","sourceId":"flemish-dabm-decree-1995","passageId":"p-81dafd99be0255975f368b79","quote":"Richtwaarden bepalen het milieukwaliteitsniveau dat zoveel mogelijk moet worden bereikt of gehandhaafd."},{"id":"e4","sourceId":"flemish-dabm-decree-1995","passageId":"p-eed67b181b85fb55d2ad2501","versionStart":"2017-02-23","quote":"1° de geldende milieukwaliteitsnormen, met inbegrip van de bijzondere milieukwaliteitsnormen;"},{"id":"e5","sourceId":"flemish-dabm-decree-1995","passageId":"p-81dafd99be0255975f368b79","quote":"De in artikel 2.2.1 bedoelde milieukwaliteitsnormen kunnen worden vastgesteld in de vorm van grenswaarden en richtwaarden."},{"id":"e6","sourceId":"flemish-dabm-decree-1995","passageId":"p-eed67b181b85fb55d2ad2501","versionStart":"2017-02-23","quote":"§ 2. Bij de vaststelling van de algemene en sectorale milieuvoorwaarden houdt de Vlaamse Regering rekening met:"},{"id":"e7","sourceId":"flemish-dabm-decree-1995","passageId":"p-962389b581952e79fff3a6cf","versionStart":"2026-12-11","quote":"7° luchtkwaliteitsnormen: de grenswaarden, de streefwaarden, de verplichting om de gemiddelde blootstelling te verminderen, de concentratiedoelstellingen voor gemiddelde blootstelling, de kritieke niveaus, de alarmdrempels, de informatiedrempels en de langetermijndoelstellingen;"}],"actor":{"text":"The Flemish Government, and indirectly operators of classified installations through the environmental conditions and permits that take the standards into account.","evidenceIds":["e1","e6"]},"action":{"text":"Sets environmental quality standards as limit values (not to be exceeded except in force majeure) and guide values (to be reached or maintained as far as possible), and takes the applicable standards into account when setting general and sectoral environmental conditions.","evidenceIds":["e2","e3","e4","e5","e6"]},"conditions":[{"text":"For air, title IX (from 11 December 2026) defines air-quality standards as limit values, target values, the average-exposure reduction obligation and concentration objectives, critical levels, alert and information thresholds and long-term objectives.","evidenceIds":["e7"]}],"timing":[{"text":"Arts. 2.2.1 and 2.2.4 have no start date in the Codex heading; title IX applies from 11 December 2026.","evidenceIds":["e1","e7"]}],"limitations":["Source: decree of 5 April 1995 containing general provisions on environmental policy (DABM, Numac 1995035716, Belgian Official Gazette 3 June 1995), Codex Vlaanderen consolidated text as archived on 9 December 2026 (SHA-256 a2208b62…0428eb), plain text without version IDs; the article headings carry Codex validity dates ('vanaf …'), and later versions are listed under 'TOEKOMSTIGE ARTIKELVERSIES'. The authentic Gazette texts of the amending decrees were not checked.","The quoted text does not impose a quality standard directly on a company; it binds the Government and permit authorities. A company is bound by emission limits and conditions in VLAREM II and its permit. The air-quality values themselves are in VLAREM II part 2 as amended on 1 October 2026 (see lk-ac5fdc0b-8ca4-4187-83f3-e5e1487a326e and lk-4c0f421c-4df3-4003-9b3a-5d9e3db40141), not in the DABM.","Ambient-air quality standards are not workplace exposure limits; Flie must not present them as such.","Arts. 2.2.6 and 2.2.7 (measurement, investigation of exceedances and remediation programmes that may require emission reductions from identified sources) were read but not restated; they give duties to the Government, not directly to companies.","Research proposition rejected by Fable, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-energy-decree-2010 p-17e0c2d9acb10bbe01e5f33c (context by lk-06218a2e-561e-4367-90d1-eaa3bea54e14)

```text
§ 6. De bedragen, vermeld in paragraaf 2, worden vanaf 2024 jaarlijks geïndexeerd aan de hand van het cijfer van de gezondheidsindex van de maand december van het jaar voor de aanpassing met als basisindexcijfer het cijfer van de gezondheidsindex van december 2022.
```

### flemish-energy-decree-2010 p-e498a78de06da55cc2898827 (cited by lk-06218a2e-561e-4367-90d1-eaa3bea54e14)

```text
§ 1. Het Vlaamse Gewest verleent een premie voor een bouwproject betreffende de volledige afbraak van één of meer residentiële gebouwen, niet-residentiële gebouwen en industriële gebouwen gelegen in het Vlaamse Gewest en de herbouw van een of meer woningen of een appartementsgebouw die ermee gepaard gaat. Het VEKA verleent die premie aan natuurlijke personen binnen de perken van de middelen die daarvoor beschikbaar zijn op de algemene uitgavenbegroting van de Vlaamse Gemeenschap of de middelen die door de minister daartoe, na beslissing van de Vlaamse Regering, in het Energiefonds worden gereserveerd, en tot het budget is opgebruikt.
```

### flemish-energy-decree-2010 p-822ee0052485dd0dd0de5ec4 (context by lk-06218a2e-561e-4367-90d1-eaa3bea54e14)

```text
§ 2. Om in aanmerking te komen voor de premie, vermeld in paragraaf 1, voldoet de aanvrager aan de volgende voorwaarden :
1° het af te breken residentiële gebouw, niet-residentiële gebouw of industriële gebouw of de af te breken residentiële gebouwen, niet-residentiële gebouwen of industriële gebouwen en de herop te richten woning of appartementsgebouw liggen op eenzelfde locatie in het Vlaamse Gewest;
2° de aanvraag houdende het verkrijgen van de omgevingsvergunning voor het bouwproject bevat zowel het aspect afbraak van een gebouw als het aspect herbouw van een woning of appartementsgebouw;
3° de aanvraag houdende het verkrijgen van de omgevingsvergunning is ingediend bij de vergunningverlenende overheid in de periode vanaf 1 oktober 2018;
4° de grond, het af te breken gebouw of de af te breken gebouwen, en het op te richten appartementsgebouw of de op te richten woning zijn op moment van de aanvraag van de omgevingsvergunning voor de geheelheid volle eigendom van één of meer natuurlijke personen;
5° er wordt voor het op te richten appartementsgebouw of de op te richten woning niet voorzien in een aansluiting op het aardgasdistributienet. Reeds bestaande aansluitingen op het aardgasdistributienet worden niet opnieuw geactiveerd;
6° de omgevingsvergunning voor stedenbouwkundige handelingen is uiterlijk op 31 december 2025 verleend en werd niet vernietigd.
Met behoud van toepassing van het eerste lid, wordt, indien het af te breken residentiële gebouw, niet-residentiële gebouw of industriële gebouw een bouwjaar ouder dan 2001 en een grondoppervlakte of een gecombineerde grondoppervlakte van minstens 20m² heeft of indien de af te breken residentiële gebouwen, niet-residentiële gebouwen of industriële gebouwen een bouwjaar ouder dan 2001 en een grondoppervlakte of een gecombineerde grondoppervlakte van minstens 20m² hebben, al het asbesthoudend materiaal voorafgaand geïnventariseerd via een asbestinventarisattest of een sloopopvolgingsplan dat conform is verklaard door een erkende sloopbeheerorganisatie, en op basis hiervan gescheiden ingezameld voor verwerking conform de regelgeving.
Aan de voorwaarde, vermeld in het eerste lid, 6°, is ook voldaan indien de omgevingsvergunning stedenbouwkundige handelingen uiterlijk op 31 december 2025 werd geweigerd, maar later in beroep wordt toegekend.
```

### flemish-energy-decree-2010 p-9618b334e0927385f9876041 (context by lk-0fa615ac-b931-41b9-b05d-739c8d964992)

```text
De verbouwlening wordt toegekend op basis van offertes of meetstaten die de lener aan het energiehuis voorlegt op moment van de aanvraag van de lening.
In afwijking van het tweede lid, wordt, als er voor het gebouw waar de werken worden uitgevoerd, een vereniging van mede-eigenaars is opgericht, de verbouwlening aan de individuele leners, vermeld in artikel 7.9.2/0/8, eerste lid, 2° en 5°, toegekend op basis van offertes of meetstaten, zoals opgenomen in het verslag van de algemene vergadering van de vereniging van mede-eigenaars, die de financiering van de werken aan de gemene delen staven. Als er geen vereniging van mede-eigenaars is, wordt de verbouwlening toegekend op basis van offertes of meetstaten die door de lener aan het energiehuis voorlegt op moment van de aanvraag van de lening.
De offertes en meetstaten, vermeld in het eerste en het tweede lid, dateren, voor de particulieren, niet-commerciële instellingen en coöperatieve vennootschappen, vermeld in artikel 7.9.2/0/8, eerste lid, 1°, 2°, 3°, 4°, 5°, 6° en 7°, van maximaal zes maanden voor de indiening van de aanvraag van de verbouwlening en voor de vereniging van mede-eigenaars, vermeld in artikel 7.9.2/0/8, eerste lid, 8°, van maximaal twaalf maanden voor de indiening van de aanvraag van de verbouwlening. De verbouwlening kan maximaal één keer op basis van dezelfde offerte of meetstaat worden toegekend.
De verbouwlening kan in maximaal drie verschillende schijven worden aangevraagd.
```

### flemish-energy-decree-2010 p-e12647bdc7177f90a6d9ee10 (cited by lk-0fa615ac-b931-41b9-b05d-739c8d964992)

```text
De uiterste opnamedatum van de verbouwlening bedraagt zesendertig maanden na de ondertekening.
De verbouwlening wordt uitbetaald op basis van facturen die dateren vanaf het moment van de aanvraag van de verbouwlening.
In afwijking van het tweede lid kan in de gevallen beschreven in artikel 7.9.2/0/8, 2° en 5°, de verbouwlening pas worden uitbetaald als er bewijs wordt voorgelegd van specifieke opvragingen van financiering door de vereniging van mede-eigenaars. Als er geen vereniging van mede-eigenaars is, wordt de verbouwlening uitbetaald op basis van facturen die dateren vanaf het moment van de aanvraag van de verbouwlening.
De leners van de verbouwlening gebruiken de premies, vermeld in artikel 6.4.1/1/1 tot en met 6.4.1/1/3 en artikel 6.4.1/4 tot en met 6.4.1/5/2, van dit besluit, en de tegemoetkomingen, die zijn berekend conform artikel 5.191 van het Besluit Vlaamse Codex Wonen van 2021, voor de werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 1° tot en met 6°, van het Besluit Vlaamse Codex Wonen van 2021, rechtstreeks als vervroegde terugbetaling van die lening, voor de werken, vermeld in artikel 6.4.1/1 tot en met 6.4.1/1/3 en artikel 6.4.1/4 tot en met 6.4.1/5/2, van dit besluit, en voor de werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 1° tot en met 6°, van het Besluit Vlaamse Codex Wonen van 2021. De lener vraagt in dat geval de premie zelf aan via het unieke loket, vermeld in artikel 12.6.1 van het Energiedecreet, en vermeldt hierbij dat zij voor dit onroerend goed een verbouwlening hebben lopen.
Indien de premies of tegemoetkomingen niet rechtstreeks worden aangewend als een vervroegde terugbetaling van de verbouwlening, zal het energiehuis deze premie of tegemoetkoming terugvorderen in overeenstemming met artikel 76, tweede lid, 2°, van de Vlaamse Codex Overheidsfinanciën van 29 maart 2019. De administratieve, invorderings- en gerechtskosten die hiermee gepaard gaan zijn ten laste van de kredietnemer en worden door het energiehuis bij de kredietnemer ingevorderd.
```

### flemish-energy-decree-2010 p-865aea62023f1ea43f94911e (context by lk-0fa615ac-b931-41b9-b05d-739c8d964992)

```text
De particulieren, vermeld in artikel 7.9.2/0/8, 1°, die op moment van de toekenning van de verbouwlening de woning niet zelf bewonen als hoofdverblijfplaats, bewijzen uiterlijk binnen zesendertig maanden nadat hun de lening is toegekend, aan het energiehuis, dat ze de woning ondertussen zelf bewonen als hoofdverblijfplaats als vermeld in artikel 7.9.2/0/8, 1°.
Als de particulieren de woning, waarvoor een verbouwlening is toegekend, uiterlijk na de werken en in elk geval binnen zesendertig maanden nadat de verbouwlening is toegekend, niet zelf bewonen als hoofdverblijfplaats, past het energiehuis onmiddellijk op de verbouwlening een rentevoet toe die gelijk is aan de wettelijke rentevoet die van toepassing was op het moment dat de kredietovereenkomst is gesloten.
```

### flemish-energy-decree-2010 p-e1e5ed09961e0f565f1d0601 (context by lk-14ea229e-f46e-4fc5-8ece-59fbf8d93da6)

```text
Om door het VEKA te worden erkend als exameninstelling voor een of meer types van opleidingen die aanleiding kunnen geven tot de erkenning als verslaggever, vermeld in artikel 8.6.1, moet een exameninstelling minstens aan de volgende voorwaarden voldoen:
1° erkend zijn als opleidingsinstelling voor verslaggevers, als vermeld in artikel 8.6.1;
2° een examen organiseren over de gedoceerde materie;
3° beschikken over de nodige faciliteiten en materialen om het examen te kunnen aanbieden.
De minister kan nadere regels bepalen voor de kwaliteitsvereisten waaraan een exameninstelling moet voldoen. De minister kan hiervoor gebruik maken van een verklaring op erewoord. Die verklaring op erewoord heeft minstens betrekking op de controle, op de wijze van toegang tot het examen, de uitvoering en het beheer van het examen en de medewerking met het VEKA.
De aanvraag tot erkenning als exameninstelling wordt ingediend bij het VEKA. De minister legt de inhoud van die aanvraag vast. Het VEKA stelt op zijn website een aanvraagformulier ter beschikking. De aanvrager is ertoe gehouden alle aanvullende inlichtingen en documenten die het VEKA in het kader van haar onderzoek vraagt, binnen de gestelde termijn te verstrekken.
Een erkende exameninstelling kan altijd vrijwillig afstand doen van haar erkenning. Het VEKA kan de vorm bepalen waaronder de voormelde afstand op straffe van nietigheid plaatsvindt. Als een exameninstelling die afstand gedaan heeft, opnieuw erkend wil worden als exameninstelling, moet ze opnieuw voldoen aan de voorwaarden, vermeld in dit artikel.
```

### flemish-energy-decree-2010 p-6464a968e1d11ec1cb144d6f (cited by lk-14ea229e-f46e-4fc5-8ece-59fbf8d93da6)

```text
Energiedeskundigen type A die al erkend zijn vóór 1 januari 2025, voldoen aan de verplichting, vermeld in artikel 8.1.1/3, uiterlijk op een van de volgende data, namelijk de datum die het laatst verstrijkt:
1° 1 juli 2026;
2° vijf jaar vanaf de datum van hun laatst geslaagde examen.
```

### flemish-energy-decree-2010 p-7128b396886d6d38b55f8c1a (context by lk-14ea229e-f46e-4fc5-8ece-59fbf8d93da6)

```text
Dit besluit voorziet, voor wat de bevoegdheden van het Vlaamse Gewest betreft, in de gehele of gedeeltelijke omzetting van:
1° richtlijn (EU) 2018/2001 van het Europees Parlement en de Raad van 11 december 2018 ter bevordering van het gebruik van energie uit hernieuwbare bronnen;
2° richtlijn (EU) 2023/1791 van het Europees Parlement en de Raad van 13 september 2023 betreffende energie-efficiëntie en tot wijziging van Verordening (EU) 2023/955;
3° de Richtlijn 2009/73/EG van 13 juli 2009 betreffende gemeenschappelijke regels voor de interne markt voor aardgas en tot intrekking van Richtlijn 2003/55/EG;
4° de Richtlijn 2010/31/EU van het Europees Parlement en de Raad van 19 mei 2010 betreffende de energieprestatie van gebouwen, zoals gewijzigd door richtlijn (EU) 2018/844 van het Europees Parlement en de Raad van 30 mei 2018;
5° de Richtlijn 2012/27/EU van de Europese Unie van 25 oktober 2012 betreffende energie-efficiëntie, tot wijziging van Richtlijnen 2009/125/EG en 2010/30/EU en houdende intrekking van de Richtlijnen 2004/8/EG en 2006/32/EG, zoals gewijzigd door richtlijn (EU) 2018/2002 van het Europees Parlement en de Raad van 11 december 2018;
6° de Richtlijn 2014/94/EU van het Europees Parlement en de Raad van 22 oktober 2014 betreffende de uitrol van infrastructuur voor alternatieve brandstoffen;
7° de Richtlijn (EU) 2015/1513 van het Europees Parlement en de Raad van 9 september 2015 tot wijziging van Richtlijn 98/70/EG betreffende de kwaliteit van benzine en dieselbrandstof en tot wijziging van Richtlijn 2009/28/EG ter bevordering van het gebruik van energie uit hernieuwbare bronnen;
8° de richtlijn (EU) 2019/944 van het Europees Parlement en de Raad van 5 juni 2019 betreffende gemeenschappelijke regels voor de interne markt voor elektriciteit en tot wijziging van Richtlijn 2012/27/EU.
```

### flemish-energy-decree-2010 p-e87c6e77df430501ab97b023 (context by lk-1504c132-0357-48b4-8c6e-71e64caa71ff)

```text
§ 3. De premie, vermeld in paragraaf 1, bedraagt voor elk bouwproject dat voldoet aan de voorwaarden, vermeld in paragraaf 2, 7.500 euro als de omgevingsvergunning voor stedenbouwkundige handelingen is aangevraagd tussen 1 oktober 2018 en 31 december 2020, en 10.000 euro als de omgevingsvergunning voor stedenbouwkundige handelingen is aangevraagd vanaf 1 januari 2021. De premie kan per bouwproject slechts eenmaal worden bekomen.
Als op 1 april 2019 premieaanvragen zijn aangemeld voor meer dan 50 percent van het in de begroting beschikbaar gestelde budget, of als op 1 juni 2019 premieaanvragen zijn aangemeld voor meer dan 60 percent van het in de begroting beschikbaar gestelde budget, of als op 1 augustus 2019, en vervolgens vanaf 1 januari 2020 telkens per kwartaal, premieaanvragen zijn aangemeld voor meer dan 75 percent van het in de begroting beschikbaar gestelde budget, kan de minister op basis van een cijfermatig onderbouwde evaluatie besluiten het premiebedrag voor toekomstige premieaanvragen te verlagen.
```

### flemish-energy-decree-2010 p-392321e7d6a1387349e0ccac (cited by lk-1504c132-0357-48b4-8c6e-71e64caa71ff)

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

### flemish-energy-decree-2010 p-9125c5f996f99e1a7d9b42e0 (context by lk-1504c132-0357-48b4-8c6e-71e64caa71ff)

```text
§ 5. De vergunningverlenende overheden bezorgen maandelijks aan het VEKA elektronisch een lijst van de verleende en vernietigde omgevingsvergunningen voor stedenbouwkundige handelingen met als voorwerp de afbraak van een gebouw of gebouwen en de herbouw van woningen of appartementen die ermee gepaard gaat. De minister kan nadere regels vaststellen voor de wijze waarop die gegevens worden bezorgd.
Uit de verleende omgevingsvergunning blijkt dat zij zowel het aspect afbraak als het aspect herbouw van een woning of een appartementsgebouw bevat.
De premie wordt door het VEKA uitbetaald binnen de drie maanden nadat de aanvrager het VEKA het bewijs heeft voorgelegd van het einde van de sloopwerken. De minister kan nadere regels bepalen met betrekking tot de bewijsstukken die worden aanvaard.
```

### flemish-energy-decree-2010 p-ecea49b5cc9b53f24ad5b36e (context by lk-35488c74-2378-4eae-9a19-005db7a84e9d)

```text
De Vlaamse Nutsregulator kan nadere regels vastleggen voor de bepaling van de brandstofmix van het geheel van de leveringen van een elektriciteitsleverancier.
```

### flemish-energy-decree-2010 p-60b6e0d8fb531270c0963807 (cited by lk-35488c74-2378-4eae-9a19-005db7a84e9d)

```text
De Vlaamse Nutsregulator gaat na of de informatie die de leverancier tijdens het voorgaande kalenderjaar, correct is en in overeenstemming is met de bepalingen van dit hoofdstuk. De leverancier dient voor de controle, vermeld in het eerste lid, jaarlijks voor 31 maart de nodige verantwoordingsstukken in bij de Vlaamse Nutsregulator. De Vlaamse Nutsregulator beoordeelt die en maakt het resultaat van zijn controle bekend in de vorm van een rapport op de website van de Vlaamse Nutsregulator, samen met de percentages voor de oorsprong van de elektriciteit die de leveranciers aanleveren en hanteren.
```

### flemish-energy-decree-2010 p-7f40700ee1f3ee4005aa690a (context by lk-35488c74-2378-4eae-9a19-005db7a84e9d)

```text
De Vlaamse Nutsregulator bepaalt de referentiebronnen waarnaar moet worden verwezen conform artikel 7.4.1, eerste lid, 2°, van het Energiedecreet van 8 mei 2009.
```

### flemish-energy-decree-2010 p-a154499f549e6c2870b58841 (context by lk-496a52dd-7769-4342-b1b8-a9477777d260)

```text
In afwijking van artikel 6.7.2 tot en met 6.7.5 gelden de bepalingen in deze afdeling voor publieke organisaties als vermeld in artikel 7.7.3, §1, derde lid, van het Energiedecreet van 8 mei 2009, die de enige eigenaars, erfpachters of opstalhouders zijn van de gebouwen achter het afnamepunt, vermeld in artikel 6.7.7, eerste lid.
```

### flemish-energy-decree-2010 p-161b068f659f8e363058334a (cited by lk-496a52dd-7769-4342-b1b8-a9477777d260)

```text
Als een netgebruiker verzoekt om een digitale meter te plaatsen, zoals vermeld in artikel 4.1.22/2, 1° en 7° van het Energiedecreet van 8 mei 2009, bevestigt de distributienetbeheerder de ontvangst van deze aanvraag binnen tien werkdagen nadat hij de aanvraag van de netgebruiker heeft ontvangen.
Daarbij meldt de distributienetbeheerder aan de netgebruiker dat de centrale verwarmingsketel gekeurd moet zijn in overeenstemming met artikel 8 van het Besluit van de Vlaamse Regering van 8 december 2006 betreffende het onderhoud en het nazicht van centrale stooktoestellen voor de verwarming van gebouwen of voor de aanmaak van warm verbruikswater en dat enkel indien dit het geval is, de distributienetbeheerder instaat voor de eventuele kost voor heropstart of het opnieuw afstellen van de ketel, zoals bepaald in het zesde lid.
In geval van nieuwe decentrale productie-installaties met een AC-vermogen van meer dan 10 kVA, wordt tot 1 januari 2021 bij een metervervanging op verzoek van de netgebruiker een AMR-meter geplaatst.
In geval de plaatsing een expliciete vraag tot vervroegde plaatsing van een digitale meter voor elektriciteit of aardgas betreft, zoals vermeld in artikel 4.1.22/2, eerste lid, 7° van het Energiedecreet, wordt de digitale meter voor aardgas respectievelijk elektriciteit op hetzelfde moment geplaatst en staat de distributienetbeheerder in voor de kosten van de plaatsing en indienststelling van de meter die niet expliciet werd aangevraagd door de netgebruiker.
Behoudens ingeval de plaatsing van de digitale meter een aanpassing aan de aansluiting vergt of een wijziging of aanpassing van de meterlocatie dient te gebeuren, neemt de distributienetbeheerder de oude meetinrichting weg en plaatst hij een digitale meter binnen dertig werkdagen na de verzending aan de netgebruiker van de ontvangstbevestiging van de aanvraag.
Indien er kosten ontstaan voor de heropstart of het opnieuw afstellen van de centrale verwarmingsinstallatie als gevolg van de plaatsing van een digitale meter voor aardgas staat de distributienetbeheerder hiervoor in, indien de ketel gekeurd is in overeenstemming met artikel 8 van het besluit van de Vlaamse Regering van 8 december 2006 betreffende het onderhoud en het nazicht van centrale stooktoestellen voor de verwarming van gebouwen of voor de aanmaak van warm verbruikswater.
```

### flemish-energy-decree-2010 p-f78711fa54d11d9932de49f0 (context by lk-496a52dd-7769-4342-b1b8-a9477777d260)

```text
Op de toegangspunten die voorzien zijn van een digitale meter waarvan de budgetmeterfunctionaliteit actief is, zal na uitlezing minstens eenmaal per dag via het door de budgetmeterklant gekozen communicatiemiddel worden gecommuniceerd naar de budgetmeterklant wat het resterende krediet bedraagt en indien het resterende krediet voor een gemiddelde klant nog maximaal één dag zou meegaan wordt er meteen uitdrukkelijk gemeld dat het aangewezen is om extra krediet op te laden. Indien het een digitale budgetmeter voor elektriciteit betreft, wordt ook steeds gecommuniceerd of het noodkrediet is geactiveerd en desgevallend wat het restbedrag van het noodkrediet bedraagt, en desgevallend of de digitale budgetmeter voor elektriciteit in 10 ampèrefunctie werkt.
```

### flemish-energy-decree-2010 p-b3b72802621e5c71832fbe30 (context by lk-67828a13-eab7-4b39-b465-256614a2f86c)

```text
Voor nieuwe aanvragen van de verbouwlening geldt de wettelijke rentevoet, verminderd met drie procent, vanaf de tweede werkdag na de bekendmaking van de wettelijke rentevoet in het Belgisch Staatsblad door de bevoegde federale instantie.
In afwijking van het eerste lid wordt voor de particulieren, vermeld in artikel 7.9.2/0/8, eerste lid, 1° en 2°, van dit besluit, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187, tweede lid, 3°, van het besluit Vlaamse Codex Wonen van 2021, de rentevoet van de verbouwlening, vermeld in het eerste lid, bijkomend verminderd met één procent.
In afwijking van het eerste lid wordt voor de particulieren, vermeld in artikel 7.9.2/0/8, eerste lid, 1° en 2°, van dit besluit, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187, tweede lid, 4°, van het Besluit Vlaamse Codex Wonen van 2021, en de particulieren, niet commerciële instellingen en coöperatieve vennootschappen, vermeld in artikel 7.9.2/0/8, eerste lid, 3° en 4°, van dit besluit, de rentevoet van de verbouwlening, vermeld in het eerste lid, bijkomend verminderd met twee procent.
De rentevoet van de verbouwlening, vermeld in het eerste tot en met het derde lid, is nooit negatief. Als de rentevoet van de verbouwlening die wordt berekend conform het eerste tot en met het derde lid, negatief is, bedraagt de rentevoet nul procent.
Het VEKA brengt PMV/z-Leningen op de hoogte van de toepasselijke rentevoeten.
```

### flemish-energy-decree-2010 p-b8964b8e3f7dc529049cf371 (cited by lk-67828a13-eab7-4b39-b465-256614a2f86c)

```text
De verbouwlening heeft een looptijd van ten hoogste driehonderd maanden en wordt verstrekt voor:
1° de investeringen in de categorieën van werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 1° tot en met 6°, van het Besluit Vlaamse Codex Wonen van 2021;
2° de investeringen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 5°, en artikel 6.4.1/5/1, eerste lid, 2° en 3°, van dit besluit, inclusief de voorbereidende werken en de bijbehorende afgifte-elementen;
3° de investering in een nieuwe op een dak geplaatste fotovoltaïsche installatie, als die voldoet aan de voorwaarden, vermeld in het tweede lid, inclusief de voorbereidende werken;
4° de investering in de aansluiting van de woning of het gebouw op een warmtenet, inclusief de voorbereidende werken;
5° de investering in de plaatsing door een aannemer van bijkomende isolatie om te komen tot de minimale warmteweerstand Rd, vermeld in artikel 6.4.1/1, §1, eerste lid, 1°, 3°, 4° en 5°, van dit besluit;
De investering, vermeld in het eerste lid, 3°, voldoet aan de volgende voorwaarden:
1° de omvormer heeft een maximaal AC-vermogen van 10 kVA;
2° als de fotovoltaïsche installatie geplaatst wordt op het dak van een gebouw dat wordt verwarmd, is het dak van dat gebouw geïsoleerd, zodat de totale isolatie van het dak en de zoldervloer een warmteweerstand Rd heeft van ten minste 4,5 m2K/W;
3° de persoon die de kwaliteitsvolle uitvoering van de installatie valideert, beschikt over een certificaat van bekwaamheid als vermeld in artikel 8.5.1, §1, 1°;
4° per gebouw kan maar één verbouwlening voor een fotovoltaïsche installatie worden toegekend, op voorwaarde dat achter het aansluitingspunt in kwestie nog geen andere fotovoltaïsche installatie in dienst is gesteld, met uitzondering van het geval van een eigendomsoverdracht waarbij voorafgaand aan de eigendomsoverdracht de installatie is verwijderd. De fotovoltaïsche installatie wordt gedurende een periode van minstens vijftien jaar na de indienstname niet verplaatst naar een ander perceel.
In afwijking van het tweede lid, 1°, kan de verbouwlening ook worden verstrekt aan de vereniging van mede-eigenaars, vermeld in artikel 7.9.2/0/8, 8°, voor een door een aannemer op het dak van het gebouw waarvoor de vereniging van mede-eigenaars verantwoordelijk is, nieuw te plaatsen fotovoltaïsche installatie met een maximaal AC-vermogen van de omvormer van meer dan 10 kVA, tenzij er voor de plaatsing van die fotovoltaïsche installatie reeds steun in de vorm van een investeringssubsidie werd toegekend conform het bepaalde in titel VII, hoofdstuk XI van dit besluit.
De woning of het gebouw, vermeld in artikel 7.9.2/0/8, ligt in het Vlaamse Gewest en voldoet voor de investeringen, vermeld in het eerste lid, 1° en 5°, aan een van de volgende voorwaarden:
1° de woning of het gebouw is voor 1 januari 2006 aangesloten op het elektriciteitsdistributienetwerk;
2° de eerste ingebruikneming ervan dateert volgens de meest recente gegevens van de Federale Overheidsdienst Financiën van vóór 1 januari 2006.
De woning of het gebouw, vermeld in artikel 7.9.2/0/8 van dit besluit, ligt in het Vlaamse Gewest en voldoet voor de investeringen, vermeld in het eerste lid, 2° tot en met 4°, aan een van de volgende voorwaarden:
1° de woning of het gebouw is vóór 1 januari 2014 aangesloten op het elektriciteitsdistributienet;
2° de omgevingsvergunning voor stedenbouwkundige handelingen is meer dan vijf jaar geleden verleend, de woning of het gebouw voldoet aan de op haar van toepassing zijnde EPB-eisen of de administratieve geldboete voor het niet-voldoen aan de EPB-eisen zoals vermeld in artikel 13.4.6 van het Energiedecreet van 8 mei 2009 bedraagt minder dan 250 euro.
De verbouwlening kan, in de gevallen vermeld in artikel 7.9.2/0/8, 1°, 3°, 4°, 6° en 8°, niet worden toegekend als er al een verbouwlening loopt voor hetzelfde onroerend goed, of voor een gedeelte ervan.
Met behoud van de toepassing van het eerste tot en met het vijfde lid kan voor de werkzaamheden, vermeld in artikel 5.189 van het Besluit Vlaamse Codex Wonen van 2021, alleen een verbouwlening worden toegekend als de volgende voorwaarden zijn vervuld:
```

### flemish-energy-decree-2010 p-f207a6a863ab948fe1dcd86f (context by lk-67828a13-eab7-4b39-b465-256614a2f86c)

```text
1° de werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 1°, b), tot en met g), van het Besluit Vlaamse Codex Wonen van 2021, worden samen uitgevoerd met het werk, vermeld in artikel 5.189, §2, eerste lid, 1°, a), van het Besluit Vlaamse Codex Wonen van 2021, of de aanvrager kan aantonen dat de premiewoning al voldoet aan het niveau van isolatie, vermeld in artikel 6.4.1/1, eerste lid, 1°, van dit besluit;
2° de werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 2°, e) en f), van het Besluit Vlaamse Codex Wonen van 2021, worden samen uitgevoerd met de werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 2°, a), b), of c), van het Besluit Vlaamse Codex Wonen van 2021, of de aanvrager kan aantonen dat de buitenmuur waarop de werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 2°, e), tot en met g), van het Besluit Vlaamse Codex Wonen van 2021, betrekking hebben, voldoet aan het niveau van isolatie, vermeld in artikel 6.4.1/1, eerste lid, 2°, 3° of 4°, van dit besluit;
3° de werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 3°, c), van het Besluit Vlaamse Codex Wonen van 2021, worden samen uitgevoerd met de werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 3°, a), of d) van het Besluit Vlaamse Codex Wonen van 2021, of de aanvrager kan aantonen dat de lage ramen waarvoor de nieuwe borstwering of balustrade wordt geplaatst, voldoen aan het niveau van beglazing, vermeld in artikel 6.4.1/1, eerste lid, 6°, van dit besluit;
4° de werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 4°, d), van het Besluit Vlaamse Codex Wonen van 2021, worden samen uitgevoerd met de werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 4°, a), van het Besluit Vlaamse Codex Wonen van 2021, of de aanvrager kan aantonen dat de werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 4°, a), van het Besluit Vlaamse Codex Wonen van 2021, al zijn uitgevoerd volgens het niveau van isolatie, vermeld in artikel 6.4.1/1, eerste lid, 5°, van het dit besluit.
```

### flemish-energy-decree-2010 p-36de1efd8b5b281617929c96 (context by lk-6d7a8b33-640b-4b31-bcc4-da16813df858)

```text
§ 4. De bepalingen, vermeld in paragraaf 1, 4° en paragraaf 2, 3°, zijn van overeenkomstige toepassing op niet-huishoudelijke afnemers van thermische energie.
```

### flemish-energy-decree-2010 p-beaff46fb0b47f01eb5207c2 (cited by lk-6d7a8b33-640b-4b31-bcc4-da16813df858)

```text
Elke warmte- of koudenetbeheerder is ertoe gehouden :
1° speciale voorzieningen te treffen voor de ondubbelzinnige identificatie van personen die handelen in naam van de warmte- of koudenetbeheerder en die zich bij de huishoudelijke afnemer van thermische energie aanbieden;
2° de meteropname minstens tweejaarlijks ter plaatse te laten uitvoeren door een personeelslid of aangestelde van de warmte- of koudenetbeheerder, of via afstandsmeting;
3° te voorzien in een procedure van klachtenbehandeling waarover gerapporteerd wordt aan de Vlaamse Nutsregulator conform de methode bepaald door de Vlaamse Nutsregulator, in het kader van de uitvoering van zijn opdracht zoals bepaald in artikel 6, 2°, b), van het decreet van 19 april 2024 houdende de operationalisering van een Vlaamse Nutsregulator.
De huishoudelijke afnemer van thermische energie of de eigenaar is verplicht om het personeelslid van de warmte- of koudenetbeheerder of zijn aangestelde voor de meteropname, vermeld in het eerste lid, toegang te geven tot de ruimte waarin de meter, waarover de warmte- of koudenetbeheerder het gebruiks- of eigendomsrecht heeft, is opgesteld, op voorwaarde dat het personeelslid of zijn aangestelde zich voldoende kan legitimeren.
De huishoudelijke afnemer van thermische energie of de eigenaar is verplicht om het personeelslid van de warmte- of koudenetbeheerder of zijn aangestelde voor het afsluiten door middel van verzegeling en het heraansluiten van de toevoer van thermische energie toegang te verlenen tot de ruimte waarin de warmtewisselaar of satellietboiler is opgesteld, op voorwaarde dat het personeelslid of zijn aangestelde zich voldoende kan legitimeren.
```

### flemish-energy-decree-2010 p-0d37e490c40ba8087fb25da6 (context by lk-6d7a8b33-640b-4b31-bcc4-da16813df858)

```text
Jaarlijks worden voor 31 maart minstens de volgende gegevens over het vorige kalenderjaar ter beschikking gesteld aan de Vlaamse Nutsregulator :
1° door de warmte- of koudeleverancier, als dat van toepassing is opgesplitst in beschermde en niet-beschermde afnemers van thermische energie:
a) het aantal huishoudelijke afnemers van thermische energie naar wie minstens één ingebrekestelling is gestuurd;
b) het aantal afbetalingsplannen en het gemiddelde betalingsbedrag per maand, opgesplitst naar :
1) afbetalingsplannen waarvoor in het betreffende kalenderjaar in een eerste aflossing is voorzien;
2) afbetalingsplannen waarvoor in het betreffende kalenderjaar minstens één aflossing gedaan moest worden, ongeacht in welk kalenderjaar het afbetalingsplan werd opgestart;
c) het aantal afbetalingsplannen dat minstens één keer niet of te laat betaald werd;
d) de gemiddelde uitstaande schuld bij het afsluiten van de afbetalingsplannen, van de afbetalingsplannen die in het betreffende kalenderjaar zijn opgestart;
e) het aantal dossiers dat is doorgestuurd naar een OCMW;
f) het aantal dossiers dat is doorgestuurd naar een erkende instelling voor schuldbemiddeling;
g) het aantal huishoudelijke afnemers van thermische energie van wie het leveringscontract is opgezegd;
h) het aantal huishoudelijke afnemers van thermische energie van wie het leveringscontract is opgezegd in het kader van wanbetaling;
i) het aantal huishoudelijke afnemers van thermische energie van wie de opzegging van het leveringscontract is geannuleerd;
j) het aantal huishoudelijke afnemers van thermische energie van wie de opzeg van het leveringscontract in het kader van wanbetaling is geannuleerd;
k) het aantal dossiers dat is doorgestuurd naar de lokale adviescommissie, opgesplitst in beschermde en niet-beschermde afnemers en telkens opgesplitst volgens de reden waarom het dossier is doorgestuurd, vermeld in artikel 6.2.2, § 1, 5°, 6° en 7°, van het Energiedecreet van 8 mei 2009;
l) het aantal dossiers dat behandeld is op de lokale adviescommissie, opgesplitst in beschermde en niet-beschermde afnemers en telkens opgesplitst volgens de reden van de behandeling, vermeld in artikel 6.2.2, § 1, 5°, 6° en 7°, van het Energiedecreet van 8 mei 2009;
m) het aantal huishoudelijke afnemers van thermische energie waarvoor een dossier tot afsluiting is behandeld op de lokale adviescommissie en dat aanwezig of vertegenwoordigd was;
n) het aantal beslissingen van de lokale adviescommissie, opgesplitst in beschermde en niet-beschermde afnemers en telkens opgesplitst per soort beslissing :
1) positief advies;
2) negatief advies;
```

### flemish-energy-decree-2010 p-402d364cd9b7121135c1a265 (context by lk-72d84f2d-b507-409a-8ee5-9ab447146a3e)

```text
§2. Deelnemers aan het centraal examen bewijzen hun identiteit aan de organisator van het examen. Wanneer zij hun identiteit niet bewijzen, kunnen zij niet deelnemen aan het centraal examen.
```

### flemish-energy-decree-2010 p-2457e84f5e27b1c705fd324d (cited by lk-72d84f2d-b507-409a-8ee5-9ab447146a3e)

```text
§3. Kandidaat-energiedeskundigen of geschorste energiedeskundigen die minstens 60% halen op het hele examen en minstens 50% voor elk onderdeel van het examen, zoals vastgelegd door de minister, slagen voor het centraal examen.
```

### flemish-energy-decree-2010 p-f5a705706bd2e8e714b6f3c7 (context by lk-72d84f2d-b507-409a-8ee5-9ab447146a3e)

```text
§4. Kandidaat-energiedeskundigen type A of geschorste energiedeskundigen type A die niet slagen voor het centraal examen, kunnen zich maar één keer opnieuw inschrijven om een nieuw examen af te leggen, op voorwaarde dat, als het een kandidaat-energiedeskundige type A betreft, die nog altijd voldoet aan de voorwaarden, vermeld in artikel 8.1.1, eerste lid, 1°. Als de kandidaat-energiedeskundigen type A of de geschorste energiedeskundigen type A niet slagen voor dat nieuwe examen, kunnen ze pas opnieuw deelnemen aan een volgend examen nadat ze de opleiding, vermeld in artikel 8.1.1, eerste lid, 1°, opnieuw gevolgd hebben.
Kandidaat-energiedeskundigen type D of geschorste energiedeskundigen type D die twee keer op rij inschrijven voor een centraal examen en niet slagen, respecteren een wachttermijn van zes maanden voor ze zich opnieuw inschrijven voor het centraal examen.
```

### flemish-dabm-decree-1995 p-593fc883191df73eb8fa9e73 (context by lk-e9081024-305b-422d-8f49-63dfcd29dfc4)

```text
§ 3. De Vlaamse regering kan nadere regels vaststellen in verband met de raadpleging en betrokkenheid van de organen, instellingen en organisaties bedoeld in § 2.
```

### flemish-dabm-decree-1995 p-69a8b96153aa5dc7845964b1 (cited by lk-e9081024-305b-422d-8f49-63dfcd29dfc4)

```text
ART. 2.2.1. (vanaf )
De Vlaamse regering stelt ter bescherming van het milieu milieukwaliteitsnormen vast die bepalen aan welke kwaliteitseisen de onderdelen van het milieu moeten voldoen binnen de termijnen die zij bepaalt.
Milieukwaliteitsnormen bepalen de maximaal toelaatbare hoeveelheden verontreinigingsfactoren in de atmosfeer, het water, [het sediment of de biota (ing. decr. 18 juli 2003, art. 75, I: 24 november 2003) ] of de bodem. Zij kunnen ook bepalen welke natuurlijke of andere elementen in het milieu aanwezig moeten zijn met het oog op de bescherming van de ecosystemen en de bevordering van de biologische diversiteit.
```

### flemish-dabm-decree-1995 p-5c99aa98c897ba16c4f53659 (context by lk-e9081024-305b-422d-8f49-63dfcd29dfc4)

```text
ART. 2.2.3. (vanaf )
```

### flemish-dabm-decree-1995 p-bae0fcdf3ef16f734e8ffc04 (context by lk-e9081024-305b-422d-8f49-63dfcd29dfc4)

```text
§ 4. De Vlaamse regering evalueert en herziet zo nodig op gezette tijden de milieukwaliteitsnormen evenals de gebieden waarvoor bijzondere milieukwaliteitsnormen zijn vastgesteld.
```

### flemish-dabm-decree-1995 p-81dafd99be0255975f368b79 (cited by lk-e9081024-305b-422d-8f49-63dfcd29dfc4)

```text
ART. 2.2.4. (vanaf )
De in artikel 2.2.1 bedoelde milieukwaliteitsnormen kunnen worden vastgesteld in de vorm van grenswaarden en richtwaarden.
Grenswaarden mogen, behoudens in geval van overmacht, niet worden overschreden. Onverminderd de overige bepalingen van dit decreet, bepalen de verordeningen die ze vaststellen de maatregelen die door de daartoe aangewezen overheden moeten worden getroffen bij de overschrijding of dreigende overschrijding ervan, teneinde de erdoor beschermde belangen te beveiligen.
Richtwaarden bepalen het milieukwaliteitsniveau dat zoveel mogelijk moet worden bereikt of gehandhaafd.
Grenswaarden en richtwaarden kunnen afzonderlijk of in combinatie worden gehanteerd.
```

### flemish-dabm-decree-1995 p-e68143a872cbf8ec79cb7720 (context by lk-e9081024-305b-422d-8f49-63dfcd29dfc4)

```text
ART. 2.2.5. (vanaf )
```

### flemish-dabm-decree-1995 p-ac6710df1f9fa32ae0dc6373 (context by lk-e9081024-305b-422d-8f49-63dfcd29dfc4)

```text
§ 1. Bij de vaststelling van de algemene en sectorale milieuvoorwaarden wordt voor een geïntegreerde aanpak gezorgd en wordt een hoog niveau van bescherming van de mens en het milieu gewaarborgd tegen de risico's en de hinder afkomstig van de exploitatie van ingedeelde inrichtingen en activiteiten.
De milieuvoorwaarden, vermeld in het eerste lid, worden op de beste beschikbare technieken gebaseerd. De Vlaamse Regering bepaalt de wijze waarop de beste beschikbare technieken vastgesteld worden.
```

### flemish-dabm-decree-1995 p-eed67b181b85fb55d2ad2501 (cited by lk-e9081024-305b-422d-8f49-63dfcd29dfc4)

```text
§ 2. Bij de vaststelling van de algemene en sectorale milieuvoorwaarden houdt de Vlaamse Regering rekening met:
1° de geldende milieukwaliteitsnormen, met inbegrip van de bijzondere milieukwaliteitsnormen;
2° de bestaande toestand van het milieu en van de gezondheid van de mens, voor zover die gezondheid wordt beïnvloed door de toestand van het milieu, telkens voor zover de betrokken inrichtingen en activiteiten hier risico's of hinder voor kunnen veroorzaken;
3° de ligging van de ingedeelde inrichtingen of activiteiten in of nabij gebieden die een bijzondere bescherming behoeven of hindergevoelige objecten;
4° het feit dat de hinder en de risico's afkomstig van de exploitatie van de ingedeelde inrichtingen en activiteiten moeten worden beperkt tot een aanvaardbaar niveau.
```

### flemish-dabm-decree-1995 p-67be1341ee3d5706939f1636 (context by lk-e9081024-305b-422d-8f49-63dfcd29dfc4)

```text
§ 3. Met het oog op de bescherming van de mens en het milieu kunnen de milieuvoorwaarden bepalingen bevatten die de toelaatbaarheid van bepaalde ingedeelde inrichtingen en activiteiten in of nabij sommige gebieden of hindergevoelige objecten beperken of verbieden.
```

### flemish-dabm-decree-1995 p-3a49a2d9e5741f0b96f72a60 (context by lk-e9081024-305b-422d-8f49-63dfcd29dfc4)

```text
§1. Deze titel voorziet in de gedeeltelijke omzetting van de richtlijn (EU) 2016/2284 van het Europees Parlement en de Raad van 14 december 2016 betreffende de vermindering van de nationale emissies van bepaalde luchtverontreinigende stoffen, tot wijziging van Richtlijn 2003/35/EG en tot intrekking van Richtlijn 2001/81/EG, en van de richtlijn (EU) 2024/2881 van het Europees Parlement en de Raad van 23 oktober 2024 betreffende de luchtkwaliteit en schonere lucht voor Europa (herschikking).
```

### flemish-dabm-decree-1995 p-962389b581952e79fff3a6cf (cited by lk-e9081024-305b-422d-8f49-63dfcd29dfc4)

```text
§2. In deze titel wordt verstaan onder:
1° emissieplafond: de emissiereductie die ten minste moet worden bereikt in een vooropgesteld kalenderjaar, weergegeven als een percentage van de totale vrijgekomen emissies tijdens het referentiejaar 2005;
2° emissiereductieprogramma: een programma ter beheersing van de luchtverontreiniging om de vastgelegde emissieplafonds tijdig te behalen;
3° gebied: geografisch afgebakende zone met een verhoogde luchtverontreiniging;
4° gevoelige bevolkingsgroepen en kwetsbare groepen: de bevolkingsgroepen die permanent of tijdelijk gevoeliger of kwetsbaarder zijn voor de gevolgen van luchtverontreiniging dan de gemiddelde bevolking, vanwege specifieke kenmerken die de gevolgen van blootstelling voor de gezondheid groter maken of omdat zij een hogere gevoeligheid of een lagere drempelwaarde voor gezondheidseffecten hebben of minder goed in staat zijn zichzelf te beschermen;
5° kortetermijnactieplan: een plan met noodmaatregelen die op korte termijn moeten worden genomen om het onmiddellijke risico of de duur van de overschrijding van de alarmdrempels te verminderen;
6° exploitant: de natuurlijke persoon of rechtspersoon die een ingedeelde inrichting exploiteert of voor de rekening van wie ze wordt geëxploiteerd;
7° luchtkwaliteitsnormen: de grenswaarden, de streefwaarden, de verplichting om de gemiddelde blootstelling te verminderen, de concentratiedoelstellingen voor gemiddelde blootstelling, de kritieke niveaus, de alarmdrempels, de informatiedrempels en de langetermijndoelstellingen;
8° luchtkwaliteitsplan: een plan met beleidslijnen en maatregelen om de grenswaarden, streefwaarden of verplichtingen om de gemiddelde blootstelling te verminderen na te leven als die worden overschreden;
9° luchtverontreiniging: de verontreiniging, vermeld in artikel 1.1.2, §1, 5°, van de atmosfeer;
10° routekaart inzake luchtkwaliteit: een luchtkwaliteitsplan dat is vastgesteld vóór het tijdstip waarop aan de grenswaarden en streefwaarden moet worden voldaan, met beleidslijnen en maatregelen om uiterlijk op dat tijdstip aan die grenswaarden en streefwaarden te voldoen;
11° sector: een categorie van economische en maatschappelijke activiteiten die bijdragen aan luchtverontreiniging;
12° verontreinigende stof: een stof die zich in de lucht bevindt en die waarschijnlijk schadelijke gevolgen voor de gezondheid van de mens of het milieu heeft;
13° VMM: de Vlaamse Milieumaatschappij, opgericht bij artikel 10.2.1.
```

### flemish-dabm-decree-1995 p-38040630e4c3320c10889f11 (context by lk-e9081024-305b-422d-8f49-63dfcd29dfc4)

```text
ART 9.1.2. (vanaf 2026-12-11)
Deze titel is van toepassing op het luchtbeleid, vermeld in artikel 9.1.3, in het Vlaamse Gewest.
```

