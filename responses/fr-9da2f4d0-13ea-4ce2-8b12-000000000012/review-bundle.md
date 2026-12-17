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
  "seconds": 9.3,
  "detail": "run by the remote factory executor at 53ed176683bd4a9ac3e83834e13741994228c9b4"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.4,
  "detail": "run by the remote factory executor at 53ed176683bd4a9ac3e83834e13741994228c9b4"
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

## lk-1504c132-0357-48b4-8c6e-71e64caa71ff

- inputSha256: `628d59af913861936ad37fdc6355ef44c960768a50677c1bd242e1a22a013c60`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-e87c6e77df430501ab97b023 (context), flemish-energy-decree-2010/p-392321e7d6a1387349e0ccac (cited), flemish-energy-decree-2010/p-9125c5f996f99e1a7d9b42e0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-1504c132-0357-48b4-8c6e-71e64caa71ff","kind":"deadline","title":"Flemish Energiebesluit: Archived demolition and reconstruction grant registration period","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-392321e7d6a1387349e0ccac","versionId":"1535852","versionStart":"2026-01-01","quote":"Om in aanmerking te komen voor de premie, vermeld in paragraaf 1, meldt de aanvrager zich, op straffe van onontvankelijkheid, uiterlijk binnen drie maanden vanaf de datum van de verlening van de omgevingsvergunning voor stedenbouwkundige handelingen aan via een webapplicatie die het VEKA daarvoor ter beschikking stelt."}],"actor":{"text":"Grant applicant","evidenceIds":["e1"]},"action":{"text":"Register via the VEKA web application on pain of inadmissibility","evidenceIds":["e1"]},"timing":[{"text":"Within three months from the grant of the planning permit","evidenceIds":["e1"]}],"limitations":["Archived article 7.12.1., publisher version 1535852, recorded start 2026-01-01T00:00:00, recorded end unknown; these are metadata, not verified legal applicability.","Only the narrow cited claim is proposed; surrounding exceptions, related enactments, later amendments and current applicability must be independently checked. No executable rule or entitlement.","Check the 2026 closure/transition and federal VAT eligibility separately; no active grant inferred."]}
```

## lk-496a52dd-7769-4342-b1b8-a9477777d260

- inputSha256: `4dd4f1fcc8866f3148c226058d0a711fdbf234e9bcaf9198eac0bef50d7a7dcd`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-a154499f549e6c2870b58841 (context), flemish-energy-decree-2010/p-161b068f659f8e363058334a (cited), flemish-energy-decree-2010/p-f78711fa54d11d9932de49f0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-496a52dd-7769-4342-b1b8-a9477777d260","kind":"deadline","title":"Flemish Energiebesluit: Digital-meter request acknowledgement","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-161b068f659f8e363058334a","versionId":"1482754","versionStart":"2023-09-07","quote":"Als een netgebruiker verzoekt om een digitale meter te plaatsen, zoals vermeld in artikel 4.1.22/2, 1° en 7° van het Energiedecreet van 8 mei 2009, bevestigt de distributienetbeheerder de ontvangst van deze aanvraag binnen tien werkdagen nadat hij de aanvraag van de netgebruiker heeft ontvangen."}],"actor":{"text":"Distribution network operator","evidenceIds":["e1"]},"action":{"text":"Acknowledge receipt of a net user's digital-meter request under the cited enabling provision","evidenceIds":["e1"]},"timing":[{"text":"Within ten working days of receiving the request","evidenceIds":["e1"]}],"limitations":["Archived article 3.1.55., publisher version 1482754, recorded start 2023-09-07T00:00:00, recorded end unknown; these are metadata, not verified legal applicability.","Only the narrow cited claim is proposed; surrounding exceptions, related enactments, later amendments and current applicability must be independently checked. No executable rule or entitlement."]}
```

## lk-72d84f2d-b507-409a-8ee5-9ab447146a3e

- inputSha256: `3f9a5ca7989a94645a43fbc4728b6c751d43398816faa5d6fbff9e2b3a3fd4a3`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-402d364cd9b7121135c1a265 (context), flemish-energy-decree-2010/p-2457e84f5e27b1c705fd324d (cited), flemish-energy-decree-2010/p-f5a705706bd2e8e714b6f3c7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-72d84f2d-b507-409a-8ee5-9ab447146a3e","kind":"threshold","title":"Flemish Energiebesluit: Central examination passing thresholds for energy experts","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-2457e84f5e27b1c705fd324d","versionId":"1495281","versionStart":"2025-01-01","quote":"Kandidaat-energiedeskundigen of geschorste energiedeskundigen die minstens 60% halen op het hele examen en minstens 50% voor elk onderdeel van het examen, zoals vastgelegd door de minister, slagen voor het centraal examen."}],"actor":{"text":"Candidate or suspended energy expert","evidenceIds":["e1"]},"action":{"text":"Pass the central examination if both prescribed score thresholds are met","evidenceIds":["e1"]},"quantities":[{"text":"At least 60% overall and 50% per component","evidenceIds":["e1"]}],"limitations":["Archived article 8.3.1., publisher version 1495281, recorded start 2025-01-01T00:00:00, recorded end unknown; these are metadata, not verified legal applicability.","Only the narrow cited claim is proposed; surrounding exceptions, related enactments, later amendments and current applicability must be independently checked. No executable rule or entitlement."]}
```

## lk-95b1e248-9b02-40c8-a750-2984cf8bf38a

- inputSha256: `e8707683124406d1491180a9c70d725c240bfee264bc284797eebec45d4362cc`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-f148493cd138c63b248bb1b5 (context), flemish-energy-decree-2010/p-d07c1d64a83ac93f6d8d7776 (cited), flemish-energy-decree-2010/p-d5e4d526e503618fe9395048 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-95b1e248-9b02-40c8-a750-2984cf8bf38a","kind":"obligation","title":"Flemish Energiebesluit: Distribution network operator annual meter reading","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-d07c1d64a83ac93f6d8d7776","versionId":"1512711","versionStart":"2025-01-01","quote":"Elke distributienetbeheerder is ertoe gehouden :"},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-d07c1d64a83ac93f6d8d7776","versionId":"1512711","versionStart":"2025-01-01","quote":"2° de meteropname minstens jaarlijks te organiseren waarbij maximaal gebruik gemaakt wordt van digitale kanalen;"}],"actor":{"text":"Distribution network operator","evidenceIds":["e1","e2"]},"action":{"text":"Organise meter readings at least annually using digital channels as much as possible","evidenceIds":["e1","e2"]},"limitations":["Publisher version 1512711, recorded period 2025-01-01T00:00:00 to ?; this is source metadata, not verified legal applicability.","Only the narrow cited claim is proposed; check surrounding conditions, exceptions, subsequent law and current applicability independently. No executable rule or entitlement."]}
```

## lk-c6d2d922-f834-4b1f-a251-20bbc61e5a34

- inputSha256: `c7ee8629359baf587c962936586f42037cc39431e07ce6bd1c4322380446ea3e`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-62fdf3a621060a3543667c73 (context), flemish-energy-decree-2010/p-f1f051aa131ddc5a9f5cf5b1 (cited), flemish-energy-decree-2010/p-126e10928c23e8065fef6e3d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c6d2d922-f834-4b1f-a251-20bbc61e5a34","kind":"deadline","title":"Flemish Energiebesluit: Archived retroactive investment premium application deadline","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-f1f051aa131ddc5a9f5cf5b1","versionId":"1533956","versionStart":"2025-11-21","quote":"De aanvrager komt in aanmerking voor de retroactieve investeringspremie, als hij zich, op straffe van onontvankelijkheid van de aanvraag, uiterlijk zes maanden na de plaatsing van de digitale meter en niet later dan 31 december 2025 aanmeldt via een webapplicatie die de elektriciteitsdistributienetbeheerder of zijn werkmaatschappij ter beschikking stelt."}],"actor":{"text":"Applicant for the retroactive investment premium under article 7.16.1","evidenceIds":["e1"]},"action":{"text":"Register via the network operator or operating company's web application on pain of inadmissibility","evidenceIds":["e1"]},"timing":[{"text":"Within six months of digital-meter installation and no later than 31 December 2025","evidenceIds":["e1"]}],"limitations":["Archived article 7.16.1., publisher version 1533956, recorded start 2025-11-21T00:00:00, recorded end unknown; these are metadata, not verified legal applicability.","Only the narrow cited claim is proposed; surrounding exceptions, related enactments, later amendments and current applicability must be independently checked. No executable rule or entitlement.","Historical application deadline, not a current grant opportunity."]}
```

## lk-d48ebbe9-f903-4504-ab11-a1c355541288

- inputSha256: `a50bd50d01bc8e2f5a49e43217deea880777ca431ace47c5777428c0251d5758`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-7d75f2d25d2c81d20a5b867e (context), flemish-energy-decree-2010/p-2d62659d7b6b9d810d1366ab (cited), flemish-energy-decree-2010/p-48a0cbc707dd890a35e0b56d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d48ebbe9-f903-4504-ab11-a1c355541288","kind":"deadline","title":"Flemish Energiebesluit: Article 7.16.2 retroactive investment premium baseline deadline","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-2d62659d7b6b9d810d1366ab","versionId":"1533957","versionStart":"2025-11-21","quote":"De aanvrager komt in aanmerking voor de retroactieve investeringspremie, als hij zich, op straffe van onontvankelijkheid van de aanvraag, uiterlijk zes maanden na de plaatsing van de digitale meter en niet later dan 31 december 2025 aanmeldt via een webapplicatie die de elektriciteitsdistributienetbeheerder of zijn werkmaatschappij ter beschikking stelt."}],"actor":{"text":"Applicant under article 7.16.2","evidenceIds":["e1"]},"action":{"text":"Register through the network operator or operating company's web application within six months of digital-meter installation and no later than 31 December 2025, subject to derogations","evidenceIds":["e1"]},"limitations":["Publisher version 1533957, recorded period 2025-11-21T00:00:00 to ?; this is source metadata, not verified legal applicability.","Only the narrow cited claim is proposed; check surrounding conditions, exceptions, subsequent law and current applicability independently. No executable rule or entitlement.","Historical baseline, not a current grant."]}
```

## lk-d927c9bf-e71c-4213-9542-6c3aec2057d3

- inputSha256: `5c3641919f5f5d8c3ab654316306191fe9b19ed9d2a962413dea36fc94d6af2f`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-db61d1c56662fb02779219e0 (context), flemish-energy-decree-2010/p-be68cff00b1528f76593d8fe (cited), flemish-energy-decree-2010/p-e1a839686bb4caf0874a68dc (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d927c9bf-e71c-4213-9542-6c3aec2057d3","kind":"deadline","title":"Flemish Energiebesluit: Energy plan following environmental annual report threshold","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-be68cff00b1528f76593d8fe","versionId":"1482880","versionStart":"2023-09-07","quote":"Binnen negen maanden nadat uit het eerstvolgend ingediend integraal milieujaarverslag blijkt dat een vestiging van een onderneming, niet-commerciële instelling of publiekrechtelijke rechtspersoon een totaal finaal energiegebruik van 0,1 PJ per jaar heeft, wordt er een energieplan opgesteld voor die vestiging dat conform verklaard moet worden overeenkomstig de bepalingen uit deze afdeling."}],"actor":{"text":"Establishment of an undertaking, non-commercial institution or public-law entity","evidenceIds":["e1"]},"action":{"text":"Prepare an energy plan to be declared compliant under the section","evidenceIds":["e1"]},"conditions":[{"text":"The next integrated environmental annual report shows final energy use of 0.1 PJ/year","evidenceIds":["e1"]}],"timing":[{"text":"Within nine months","evidenceIds":["e1"]}],"limitations":["Archived article 6.5.2., publisher version 1482880, recorded start 2023-09-07T00:00:00, recorded end unknown; these are metadata, not verified legal applicability.","Only the narrow cited claim is proposed; surrounding exceptions, related enactments, later amendments and current applicability must be independently checked. No executable rule or entitlement."]}
```

## lk-e4be0f47-21c4-4290-917b-600f45b00a71

- inputSha256: `5a75d367403acc4499179e06f872f065cbc18fe0fe79f87252f37bbb9c963c26`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-d9f1ea30878693ab752dea87 (context), flemish-energy-decree-2010/p-93ba974136420328e8e43373 (cited), flemish-energy-decree-2010/p-14c7e39d7b73a372cd0044b7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e4be0f47-21c4-4290-917b-600f45b00a71","kind":"threshold","title":"Flemish Energiebesluit: Banding factor maximum tied to project start","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-93ba974136420328e8e43373","versionId":"1526505","versionStart":"2025-05-20","quote":"Een bandingfactor kan nooit meer bedragen dan de maximaal toegelaten bandingfactor die voor die startdatum van toepassing was voor de betreffende installatie."}],"actor":{"text":"Banding factor for the relevant installation","evidenceIds":["e1"]},"action":{"text":"Cannot exceed the maximum permitted factor applicable at its start date","evidenceIds":["e1"]},"limitations":["Archived article 6.2/1.1., publisher version 1526505, recorded start 2025-05-20T00:00:00, recorded end unknown; these are metadata, not verified legal applicability.","Only the narrow cited claim is proposed; surrounding exceptions, related enactments, later amendments and current applicability must be independently checked. No executable rule or entitlement."]}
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

### flemish-energy-decree-2010 p-f148493cd138c63b248bb1b5 (context by lk-95b1e248-9b02-40c8-a750-2984cf8bf38a)

```text
§ 4. De bepalingen, vermeld in paragraaf 1, 4° en paragraaf 2, 3°, zijn van overeenkomstige toepassing op niet-huishoudelijke afnemers.
```

### flemish-energy-decree-2010 p-d07c1d64a83ac93f6d8d7776 (cited by lk-95b1e248-9b02-40c8-a750-2984cf8bf38a)

```text
Elke distributienetbeheerder is ertoe gehouden :
1° speciale voorzieningen te treffen voor de ondubbelzinnige identificatie van personen die handelen in naam van de distributienetbeheerder en die zich bij de huishoudelijke afnemer aanbieden;
2° de meteropname minstens jaarlijks te organiseren waarbij maximaal gebruik gemaakt wordt van digitale kanalen;
3° op verzoek de meter zonder meerkosten te plaatsen op of te verplaatsen naar een goed toegankelijke, veilige en technisch en economisch verantwoorde plaats.
4° te voorzien in een procedure van klachtenbehandeling waarover gerapporteerd wordt aan de Vlaamse Nutsregulator conform de methode bepaald door de Vlaamse Nutsregulator, in het kader van de uitvoering van zijn opdracht zoals bepaald in artikel 6, 1°, c), van het decreet van 19 april 2024 houdende de operationalisering van een Vlaamse Nutsregulator.
De huishoudelijke afnemer of de eigenaar is verplicht om het personeelslid van de distributienetbeheerder of zijn aangestelde voor de meteropname, vermeld in het eerste lid, toegang te geven tot de ruimte waarin de meter, waarover de distributienetbeheerder het gebruiks- of eigendomsrecht heeft, is opgesteld, op voorwaarde dat het personeelslid of zijn aangestelde zich voldoende kan legitimeren.
```

### flemish-energy-decree-2010 p-d5e4d526e503618fe9395048 (context by lk-95b1e248-9b02-40c8-a750-2984cf8bf38a)

```text
§ 1. De warmte- of koudenetbeheerder sluit de toevoer van thermische energie van een huishoudelijke afnemer van thermische energie opnieuw aan als aan minstens een van de volgende voorwaarden voldaan is :
1° na de beëindiging van een situatie, als vermeld in 6.2.2 van het Energiedecreet van 8 mei 2009;
2° na een beslissing tot heraansluiting van de lokale adviescommissie, overeenkomstig de procedure, vermeld in hoofdstuk III, afdeling III, van het besluit van de Vlaamse Regering van 16 september 1997 betreffende de samenstelling en de werking van de lokale adviescommissie omtrent de minimale levering van elektriciteit, gas en water en de levering van thermische energie;
3° op verzoek van de huishoudelijke afnemer van thermische energie op voorwaarde dat de huishoudelijke afnemer van thermische energie over een geldig leveringscontract beschikt voor de levering van thermische energie, met uitzondering van de afsluitingen om de redenen, vermeld in artikel 6.2.2, § 1, 1° en 3°, van het Energiedecreet van 8 mei 2009, en op voorwaarde dat de huishoudelijke afnemer geen schulden meer heeft bij de warmte- of koudeleverancier;
4° nadat de warmte- of koudenetbeheerder of de Vlaamse Nutsregulator vaststelt dat de toevoer van thermische energie onterecht is afgesloten.
```

### flemish-energy-decree-2010 p-62fdf3a621060a3543667c73 (context by lk-c6d2d922-f834-4b1f-a251-20bbc61e5a34)

```text
§ 2. Een aanvrager komt in aanmerking voor de retroactieve investeringspremie, vermeld in paragraaf 1, als al de volgende voorwaarden zijn vervuld:
1° de decentrale productie-installatie heeft een nominaal omvormersvermogen van maximaal 10 kVA en is in dienst genomen in de periode van 1 januari 2006 tot en met 31 december 2020;
2° de decentrale productie-installatie is aangesloten op het elektriciteitsdistributienet en de omvormer van de decentrale productie-installatie is in staat zijn elektriciteit te injecteren op het elektriciteitsdistributienet en heeft dat gedurende de laatste twaalf maanden nog gedaan;
3° er was voor de decentrale productie-installatie door de netgebruiker voor 1 maart 2021 geen afstand gedaan van de regeling met betrekking tot de compensatie van injectie en afname, als vermeld in artikel 15.3.5/12, vierde lid van het Energiedecreet van 8 mei 2009, vernietigd bij arrest nr. 5/2021 van 14 januari 2021 van het Grondwettelijk Hof;
4° de decentrale productie-installatie is uiterlijk op 1 oktober 2021 aangemeld bij de elektriciteitsdistributienetbeheerder van het elektriciteitsdistributienet waarop de installatie aangesloten is;
5° er is voor het toegangspunt in kwestie door de netbeheerder een digitale meter geplaatst of een andere meter geplaatst die de injectie en afname afzonderlijk kan meten;
6° de eigenaar of de gebruiker van de decentrale productie-installatie heeft de netbeheerder vanaf 1 januari 2025 voor de plaatsing van een digitale meter niet de toegang geweigerd tot de ruimte waarin de elektriciteits- of aardgasmeter is opgesteld en waarover hij het eigendoms- of gebruiksrecht heeft;
7° de aanvrager doet uitdrukkelijk afstand van iedere rechtsvordering ten aanzien van het Vlaamse Gewest tot vergoeding van enige vermeende directe of indirecte schade ten gevolge van het arrest nr. 5/2021 van 14 januari 2021 van het Grondwettelijk Hof. Deze afstand geschiedt onder de opschortende voorwaarde van het ontvangen van de premie.
```

### flemish-energy-decree-2010 p-f1f051aa131ddc5a9f5cf5b1 (cited by lk-c6d2d922-f834-4b1f-a251-20bbc61e5a34)

```text
§ 3. De aanvrager komt in aanmerking voor de retroactieve investeringspremie, als hij zich, op straffe van onontvankelijkheid van de aanvraag, uiterlijk zes maanden na de plaatsing van de digitale meter en niet later dan 31 december 2025 aanmeldt via een webapplicatie die de elektriciteitsdistributienetbeheerder of zijn werkmaatschappij ter beschikking stelt. De aanmelding bevat minstens al de volgende gegevens:
1° de unieke identificatie, het rijksregisternummer, bis-nummer of ondernemingsnummer, en de contactgegevens van de aanvrager van de retroactieve investeringspremie;
2° het rekeningnummer waarop de retroactieve investeringspremie wordt uitbetaald;
3° de identificatie van de decentrale productie-installatie aan de hand van het EAN-nummer van het toegangspunt;
4° de datum van indienstneming van de decentrale productie-installatie;
5° het geïnstalleerd vermogen van de decentrale productie-installatie uitgedrukt in kWp;
6° ...
In afwijking van het eerste lid kan voor decentrale productie-installaties, vermeld in paragraaf 1, waar vóór de datum van de inwerkingtreding van dit artikel door de netbeheerder al een digitale meter is geïnstalleerd of een andere meter geplaatst die de injectie en afname afzonderlijk kan meten, en waarbij de eigenaar geen afstand heeft gedaan van de regeling met betrekking tot de compensatie van injectie en afname conform artikel 15.3.5/12, vierde lid, van het Energiedecreet van 8 mei 2009, vernietigd bij arrest nr. 5/2021 van 14 januari 2021 van het Grondwettelijk Hof, op straffe van onontvankelijkheid, een aanvraag worden ingediend binnen zes maanden vanaf de dag van de inwerkingtreding van dit artikel.
In afwijking van het eerste lid kan er voor de decentrale productie-installaties, vermeld in paragraaf 1, toch een retroactieve investeringspremie worden verkregen op voorwaarde dat aan al de volgende voorwaarden is voldaan:
1° de elektriciteitsdistributienetbeheerder heeft uiterlijk op 31 december 2025 in het kader van de plaatsing van een digitale meter formeel vastgesteld dat voor de meterlocatie die betrekking heeft op die decentrale productie-installatie een sanering moet worden uitgevoerd vóór de digitale meter wordt geplaatst, en bezorgt de aanvrager een formeel bewijsstuk daarvan;
2° de aanvraag wordt uiterlijk op 31 december 2025 ingediend door de aanvrager via de webapplicatie, vermeld in het eerste lid. De aanvrager of zijn gemachtigde zorgt bij zijn aanvraag voor een bewijs, vermeld in punt 1°.
Voor de verwerkingen van persoonsgegevens is het VEKA de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming. Het VEKA doet voor de administratieve behandeling van de dossiers en voor de voorbereiding van de uitbetaling ook een beroep op de diensten van de elektriciteitsdistributienetbeheerder of zijn werkmaatschappij. De elektriciteitsdistributienetbeheerder of zijn werkmaatschappij bezorgt wekelijks in 2021 en vanaf 2022 minstens maandelijks aan het VEKA een lijst van de besliste dossiers die in aanmerking komen voor de retroactieve investeringspremie. Die lijst bevat de naam- en adresgegevens van de personen die in aanmerking komen, het rijksregisternummer, bis-nummer of ondernemingsnummer, hun rekeningnummer en het respectievelijke bedrag van de retroactieve investeringspremie. Het VEKA kan het format bepalen waaronder die lijst wordt doorgestuurd.
Het VEKA kan ter bestrijding van energiefraude op eenvoudig verzoek bij de elektriciteitsdistributienetbeheerder van het net waarop de decentrale productie-installatie is aangesloten of diens werkmaatschappij de nodige inlichtingen opvragen over de correctheid van de gegevens uit de aanvraag van de retroactieve investeringspremie.
De verwerkte gegevens over de aanvragen voor de retroactieve investeringspremie worden tot vijftien jaar na de beslissing tot weigering of tot uitbetaling van de tegemoetkoming bewaard.
```

### flemish-energy-decree-2010 p-126e10928c23e8065fef6e3d (context by lk-c6d2d922-f834-4b1f-a251-20bbc61e5a34)

```text
§ 4. De hoogte van de retroactieve investeringspremie is vastgelegd in de tabel die is opgenomen in bijlage IV/2, die bij dit besluit is gevoegd, en wordt rekening houdende met artikel 7.13.1, eerste lid, berekend per EAN-nummer.
Voor het bepalen van de hoogte van de retroactieve investeringspremie wordt in het geval van decentrale productie-installaties op zonne-energie het piekvermogen van de zonnepanelen gebruikt dat op 28 februari 2021 op het EAN-nummer is aangesloten. Het maximaal piekvermogen wordt echter beperkt tot 10 kilowattpiek. Dit piekvermogen wordt aangetoond op basis van een installatiefactuur of een AREI-keuringsattest. Indien dit piekvermogen niet aangetoond kan worden, wordt het aantal kilowattpiek gelijkgesteld aan het vermogen van de omvormer en dit beperkt tot 10 kilowattpiek.
```

### flemish-energy-decree-2010 p-7d75f2d25d2c81d20a5b867e (context by lk-d48ebbe9-f903-4504-ab11-a1c355541288)

```text
§ 2. Een aanvrager komt in aanmerking voor de retroactieve investeringspremie, vermeld in paragraaf 1, als al de volgende voorwaarden zijn vervuld:
1° de decentrale productie-installatie heeft een vermogen van maximaal 10 kVA en is in dienst genomen in de periode van 1 januari 2006 tot en met 31 december 2020;
2° de decentrale productie-installatie is aangesloten op het elektriciteitsdistributienet en de decentrale productie-installatie is in staat zijn elektriciteit te injecteren op het elektriciteitsdistributienet en heeft dat gedurende de laatste twaalf maanden nog gedaan;
3° er was voor de decentrale productie-installatie door de netgebruiker voor 1 maart 2021 geen afstand gedaan van de regeling met betrekking tot de compensatie van injectie en afname, als vermeld in artikel 15.3.5/12, vierde lid van het Energiedecreet van 8 mei 2009, vernietigd bij arrest nr. 5/2021 van 14 januari 2021 van het Grondwettelijk Hof;;
4° de decentrale productie-installatie is uiterlijk op 1 december 2021 aangemeld bij de elektriciteitsdistributienetbeheerder van het elektriciteitsdistributienet waarop de installatie aangesloten is;
5° er is voor het toegangspunt in kwestie door de netbeheerder een digitale meter geplaatst of een andere meter die de injectie en afname afzonderlijk kan meten;
6° de eigenaar of de gebruiker van de decentrale productie-installatie heeft de netbeheerder vanaf 1 januari 2025 voor de plaatsing van een digitale meter niet de toegang geweigerd tot de ruimte waarin de elektriciteits- of aardgasmeter is opgesteld en waarover de eigenaar of de gebruiker het eigendoms- of gebruiksrecht heeft;
7° de aanvrager doet uitdrukkelijk afstand van iedere rechtsvordering ten aanzien van het Vlaamse Gewest tot vergoeding van enige vermeende directe of indirecte schade ten gevolge van het arrest nr. 5/2021 van 14 januari 2021 van het Grondwettelijk Hof. Die afstand geschiedt onder de opschortende voorwaarde van het ontvangen van de premie.
```

### flemish-energy-decree-2010 p-2d62659d7b6b9d810d1366ab (cited by lk-d48ebbe9-f903-4504-ab11-a1c355541288)

```text
§ 3. De aanvrager komt in aanmerking voor de retroactieve investeringspremie, als hij zich, op straffe van onontvankelijkheid van de aanvraag, uiterlijk zes maanden na de plaatsing van de digitale meter en niet later dan 31 december 2025 aanmeldt via een webapplicatie die de elektriciteitsdistributienetbeheerder of zijn werkmaatschappij ter beschikking stelt. De aanmelding bevat minstens al de volgende gegevens:
1° de unieke identificatie, het rijksregisternummer, BIS-nummer of ondernemingsnummer, en de contactgegevens van de aanvrager van de retroactieve investeringspremie;
2° het rekeningnummer waarop de retroactieve investeringspremie wordt uitbetaald;
3° de identificatie van de decentrale productie-installatie aan de hand van het EAN-nummer van het toegangspunt;
4° de datum van indienstneming van de decentrale productie-installatie;
5° het geīnstalleerd vermogen van de decentrale productie-installatie uitgedrukt in kWe;
6° ...;
7° de technologie van de decentrale productie-installatie.
In afwijking van het eerste lid kan voor decentrale productie-installaties, vermeld in paragraaf 1, waar vķķr de datum van de inwerkingtreding van dit artikel door de netbeheerder al een digitale meter is geīnstalleerd of een andere meter geplaatst die de injectie en afname afzonderlijk kan meten, en waarbij de eigenaar geen afstand heeft gedaan van de regeling met betrekking tot de compensatie van injectie en afname conform artikel 15.3.5/12, vierde lid, van het Energiedecreet van 8 mei 2009, vernietigd bij arrest nr. 5/2021 van 14 januari 2021 van het Grondwettelijk Hof, op straffe van onontvankelijkheid, een aanvraag worden ingediend binnen zes maanden vanaf de dag van de inwerkingtreding van dit artikel.
In afwijking van het eerste lid kan er voor de decentrale productie-installaties, vermeld in paragraaf 1, toch een retroactieve investeringspremie worden verkregen op voorwaarde dat aan al de volgende voorwaarden is voldaan:
1° de elektriciteitsdistributienetbeheerder heeft uiterlijk op 31 december 2025 in het kader van de plaatsing van een digitale meter formeel vastgesteld dat voor de meterlocatie die betrekking heeft op die decentrale productie-installatie een sanering moet worden uitgevoerd vóór de digitale meter wordt geplaatst, en bezorgt de aanvrager een formeel bewijsstuk daarvan;
2° de aanvraag wordt uiterlijk 31 december 2025 ingediend door de aanvrager via de webapplicatie, vermeld in het eerste lid. De aanvrager of zijn gemachtigde zorgt bij zijn aanvraag voor een bewijs, vermeld in punt 1°.
Voor de verwerking van persoonsgegevens is het VEKA de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming. Het VEKA doet voor de administratieve behandeling van de dossiers en voor de voorbereiding van de uitbetaling ook een beroep op de diensten van de elektriciteitsdistributienetbeheerder of zijn werkmaatschappij. De elektriciteitsdistributienetbeheerder of zijn werkmaatschappij bezorgt in 2021 wekelijks en vanaf 2022 minstens maandelijks aan het VEKA een lijst van de besliste dossiers die in aanmerking komen voor de retroactieve investeringspremie. Die lijst bevat de naam- en adresgegevens van de personen die in aanmerking komen, het rijksregisternummer, BIS-nummer of ondernemingsnummer, hun rekeningnummer en het respectieve bedrag van de retroactieve investeringspremie. Het VEKA kan het format bepalen waarin die lijst wordt doorgestuurd.
Het VEKA kan ter bestrijding van energiefraude op eenvoudig verzoek bij de elektriciteitsdistributienetbeheerder van het net waarop de decentrale productie-installatie is aangesloten of zijn werkmaatschappij de nodige inlichtingen opvragen over de correctheid van de gegevens uit de aanvraag van de retroactieve investeringspremie.
De verwerkte gegevens over de aanvragen voor de retroactieve investeringspremie worden tot vijftien jaar na de beslissing tot weigering of tot uitbetaling van de tegemoetkoming bewaard.
```

### flemish-energy-decree-2010 p-48a0cbc707dd890a35e0b56d (context by lk-d48ebbe9-f903-4504-ab11-a1c355541288)

```text
§ 4. De hoogte van de retroactieve investeringspremie is vastgelegd in de tabel die is opgenomen in bijlage IV/3, die bij dit besluit is gevoegd. De premie wordt berekend per EAN-nummer, rekening houdende met artikel 7.13.1, eerste lid, en wordt gediversifieerd op basis van technologie. Voor het bepalen van de hoogte van deze retroactieve investeringspremie wordt het nominaal elektrisch vermogen (kWe) gebruikt dat op 28 februari 2021 op het EAN-nummer is aangesloten. Het nominaal elektrisch vermogen wordt beperkt tot 10 kWe. Dit vermogen wordt aangetoond op basis van een installatiefactuur of een AREI-keuringsattest. Indien dit vermogen niet aangetoond kan worden, wordt het vermogen genomen dat door de elektriciteitsdistributienetbeheerder gebruikt wordt voor de aanrekening van het prosumententarief, en dit beperkt tot 10 kilowatt.
```

### flemish-energy-decree-2010 p-db61d1c56662fb02779219e0 (context by lk-d927c9bf-e71c-4213-9542-6c3aec2057d3)

```text
Deze afdeling is van toepassing op alle vestigingen van ondernemingen, niet-commerciële instellingen of publiekrechtelijke rechtspersonen met een totaal finaal energiegebruik van ten minste 0,1 PJ per jaar.
```

### flemish-energy-decree-2010 p-be68cff00b1528f76593d8fe (cited by lk-d927c9bf-e71c-4213-9542-6c3aec2057d3)

```text
Binnen negen maanden nadat uit het eerstvolgend ingediend integraal milieujaarverslag blijkt dat een vestiging van een onderneming, niet-commerciële instelling of publiekrechtelijke rechtspersoon een totaal finaal energiegebruik van 0,1 PJ per jaar heeft, wordt er een energieplan opgesteld voor die vestiging dat conform verklaard moet worden overeenkomstig de bepalingen uit deze afdeling.
Een energieplan dat goedgekeurd is in het kader van een energiebeleidsovereenkomst, geldt als conform verklaard energieplan voor de toepassing van deze afdeling, en in voorkomend geval als een energieaudit ondernemingen, vermeld in afdeling II.
```

### flemish-energy-decree-2010 p-e1a839686bb4caf0874a68dc (context by lk-d927c9bf-e71c-4213-9542-6c3aec2057d3)

```text
§ 1. Het VEKA is bevoegd om energiedeskundigen te aanvaarden.
```

### flemish-energy-decree-2010 p-d9f1ea30878693ab752dea87 (context by lk-e4be0f47-21c4-4290-917b-600f45b00a71)

```text
De personeelsleden van de Vlaamse Nutsregulator worden aangesteld om betreffende de toekenning en het gebruik van groenestroomcertificaten, warmtekrachtcertificaten en garanties van oorsprong de nodige controles met betrekking tot overtredingen van de bepalingen van hoofdstuk I en I/1 van titel VII van het Energiedecreet van 8 mei 2009 en van titel VI van dit besluit op te sporen.
```

### flemish-energy-decree-2010 p-93ba974136420328e8e43373 (cited by lk-e4be0f47-21c4-4290-917b-600f45b00a71)

```text
Een bandingfactor kan nooit meer bedragen dan de maximaal toegelaten bandingfactor die voor die startdatum van toepassing was voor de betreffende installatie. De maximaal toegelaten bandingfactoren worden voor nieuwe projecten die geen groene stroom produceren uit windenergie met startdatum vanaf 1 januari 2026 vastgelegd door de minister voor installaties die behoren tot de representatieve projectcategorieën vermeld in artikel 6.2/1.2, eerste lid, of in artikel 6.2/1.4, eerste lid, en voor de niet-representatieve projectcategorieën vermeld in artikel 6.2/1.7, § 1, eerste lid. Een aldus bepaalde maximaal toegelaten bandingfactor of een maximale bandingfactor zoals vastgelegd in het vierde of vijfde lid, blijft voor installaties geldig gedurende de volledige periode waarbinnen de installatie certificaten ontvangt. Deze maximale bandingfactoren liggen nooit hoger dan de maximale bandingfactoren die gelden voor projecten met startdatum in 2025.
Voor installaties die niet behoren tot de representatieve projectcategorieën vermeld in artikel 6.2/1.2, eerste lid, of in artikel 6.2/1.4, eerste lid, of tot de niet-representatieve projectcategorieën vermeld in artikel 6.2/1.7, § 1, eerste lid, is de maximale bandingfactor gelijk aan 0.
Voor installaties met datum van indienstneming na 25 december 2021 of met een startdatum vanaf 1 juli 2019, die elektriciteit produceren uit biomassa of biogas, en waarbij de elektriciteit niet geproduceerd wordt door een kwalitatieve warmte-krachtinstallatie, is de maximale bandingfactor gelijk aan nul.
Voor productie-installaties die groene stroom produceren uit windenergie, biomassa of biogas met een datum van indienstneming vanaf 30 juni 2025, die worden geplaatst voor het voldoen aan de verplichting vermeld in Titel VI, Hoofdstuk VII van dit besluit, is de maximale bandingfactor gelijk aan nul.
Voor warmte-krachtinstallaties met een datum van indienstneming vanaf 30 juni 2025, die worden geplaatst voor het voldoen aan de verplichting vermeld in Titel VI, Hoofdstuk VII van dit besluit, is de maximale bandingfactor gelijk aan nul.
De volgende maximale bandingfactoren gelden voor groenestroomproductie-installaties die groene stroom produceren in functie van hun startdatum en de gebruikte hernieuwbare energiebron:
Startdatum 2021 2022 2023 2024 2025
Zon 0,8 0,6 0 0 0
Wind 0,56 0,42 0,28 0,14 0
Biogas 0,76 0,72 0,68 0,64 0,56
Voor groenestroomproductie-installaties die groene stroom produceren uit windenergie met een startdatum vanaf 1 januari 2026 tot en met 31 december 2029 is de maximale bandingfactor gelijk aan 0,4. Voor groenestroomproductie-installaties die groene stroom produceren uit windenergie met een startdatum vanaf 1 januari 2030 is de maximale bandingfactor gelijk aan 0.
Voor groenestroomprojecten op basis van zonne-energie uit niet-representatieve projectcategorieën met startdatum in 2020 en een afschrijvingstermijn van twaalf jaar, waarvoor vóór 1 september 2020 nog geen voorlopige of definitieve projectspecifieke bandingfactor is vastgelegd, bedraagt de maximaal toegelaten bandingfactor 1.
De volgende maximale bandingfactoren gelden voor warmte-krachtinstallaties in functie van hun startdatum:
Startdatum 2021 2022 2023 2024 2025
WKK op biogas of biomassa 1 1 1 1 1
Andere WKK 0,95 0,9 0 0 0
De minister kan per hernieuwbare energiebron ook een maximale bandingfactor vastleggen voor projecten die een bandingfactor aanvragen voor de periodes vermeld in artikel 7.1.1, § 1, vierde en vijfde lid, van het Energiedecreet van 8 mei 2009.
Het VEKA kan voor de berekening van een projectspecifieke onrendabele top vereisen dat de marktconformiteit van de gehanteerde parameters door de aanvrager wordt aangetoond. De aanvrager bezorgt deze gegevens binnen een door het VEKA vooropgestelde termijn en op de door haar gevraagde wijze. Indien de aangeleverde informatie onvolledig blijkt, of niet tijdig wordt bezorgd, beginnen de termijnen, vermeld in artikel 6.2/1.7 § 1, vijfde lid en artikel 6.2/1.7 § 2, vierde lid niet te lopen tot na ontvangst van de gevraagde informatie.
Het VEKA kan ook de gegevens die gebruikt worden voor de berekening van de onrendabele top, opvragen bij projecten die al een startdatum ontvingen uit de betreffende representatieve of niet-representatieve projectcategorie, of bij groenestroom- of WKK-projecten met een startdatum voor 1 januari 2013 die nog aanspraak kunnen maken op certificaten met toepassing van artikel 7.1.1, § 1, van het Energiedecreet van 8 mei 2009 of artikel 7.1.2, § 1, van het Energiedecreet van 8 mei 2009. De eigenaar of uitbater van de installatie bezorgt die gegevens binnen een door het VEKA vooropgestelde termijn, op straffe van schorsing van het recht op de berekening en uitkering van certificaten tot ontvangst van de bedoelde informatie. Als binnen voormelde termijn de gevraagde gegevens niet aan het VEKA worden bezorgd, kan het VEKA voor het geviseerde project de berekening van de certificaten, vermeld in artikel 6.1.7, tweede lid, en artikel 6.2.7, tweede lid, van dit besluit, schorsen tot de datum van ontvangst door het VEKA van de voormelde gegevens. Het VEKA brengt de Vlaamse Nutsregulator hiervan onverwijld op de hoogte.
Onder de gegevens, vermeld in het elfde en twaalfde lid, worden minstens verstaan:
```

### flemish-energy-decree-2010 p-14c7e39d7b73a372cd0044b7 (context by lk-e4be0f47-21c4-4290-917b-600f45b00a71)

```text
1° contracten, afgesloten ten behoeve van de bouw of uitbating van het betrokken project;
2° facturen, opgesteld of ontvangen in het kader van de bouw of uitbating van het betrokken project;
3° betalingsbewijzen voor onkosten, gemaakt bij de bouw of uitbating van het betrokken project;
4° technische gegevens van de installatie of het project;
5° productiegegevens van de installatie of het project;
6° interne en externe studies en analyses betreffende de bouw of uitbating van het betrokken project.
```

