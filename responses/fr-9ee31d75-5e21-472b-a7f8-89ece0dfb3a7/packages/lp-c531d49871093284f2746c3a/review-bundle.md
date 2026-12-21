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
  "detail": "run by the remote factory executor at 90a437f1b5931cc7f8c0f91bcde2f1ad0fabc407"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.4,
  "detail": "run by the remote factory executor at 90a437f1b5931cc7f8c0f91bcde2f1ad0fabc407"
 }
]
```

## lk-9571d95b-ee77-4973-8263-6fa991debb8e

- inputSha256: `09de050eccf19c4e469b831e7c4a1511f6f5919ddbd5218da15188fc0a2c5272`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-a0e872d6c02bd59a51b7e71d (context), flemish-energy-decree-2010/p-d7afa8c9e794645a045f69bf (cited), flemish-energy-decree-2010/p-9618b334e0927385f9876041 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9571d95b-ee77-4973-8263-6fa991debb8e","kind":"deadline","title":"Flemish Energiebesluit: Renovation loan general application end date","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-d7afa8c9e794645a045f69bf","versionId":"1535845","versionStart":"2026-01-01","quote":"De verbouwlening kan uiterlijk tot en met 31 juli 2032 worden aangevraagd."}],"actor":{"text":"Renovation loan applicant","evidenceIds":["e1"]},"action":{"text":"The general application window ends on 31 July 2032; later restricted route must be assessed separately","evidenceIds":["e1"]},"timing":[{"text":"Through 31 July 2032","evidenceIds":["e1"]}],"limitations":["Archived article 7.9.2/0/14., publisher version 1535845, recorded start 2026-01-01T00:00:00, recorded end unknown; these are metadata, not verified legal applicability.","Only the narrow cited claim is proposed; surrounding exceptions, related enactments, later amendments and current applicability must be independently checked. No executable rule or entitlement.","Subsequent wording provides a limited post-31 July 2032 route; not a universal cutoff."]}
```

## lk-95b1e248-9b02-40c8-a750-2984cf8bf38a

- inputSha256: `e8707683124406d1491180a9c70d725c240bfee264bc284797eebec45d4362cc`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-f148493cd138c63b248bb1b5 (context), flemish-energy-decree-2010/p-d07c1d64a83ac93f6d8d7776 (cited), flemish-energy-decree-2010/p-d5e4d526e503618fe9395048 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-95b1e248-9b02-40c8-a750-2984cf8bf38a","kind":"obligation","title":"Flemish Energiebesluit: Distribution network operator annual meter reading","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-d07c1d64a83ac93f6d8d7776","versionId":"1512711","versionStart":"2025-01-01","quote":"Elke distributienetbeheerder is ertoe gehouden :"},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-d07c1d64a83ac93f6d8d7776","versionId":"1512711","versionStart":"2025-01-01","quote":"2° de meteropname minstens jaarlijks te organiseren waarbij maximaal gebruik gemaakt wordt van digitale kanalen;"}],"actor":{"text":"Distribution network operator","evidenceIds":["e1","e2"]},"action":{"text":"Organise meter readings at least annually using digital channels as much as possible","evidenceIds":["e1","e2"]},"limitations":["Publisher version 1512711, recorded period 2025-01-01T00:00:00 to ?; this is source metadata, not verified legal applicability.","Only the narrow cited claim is proposed; check surrounding conditions, exceptions, subsequent law and current applicability independently. No executable rule or entitlement."]}
```

## lk-ba37ad76-a384-4e84-b399-1808173e77a8

- inputSha256: `7f5330e99ba5f5904ea64026572312e205b0f9e3d3693134737a705a5fdbf9ad`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-9643eb8380a2ddd8cdba7a93 (context), flemish-energy-decree-2010/p-db61d1c56662fb02779219e0 (cited), flemish-energy-decree-2010/p-be68cff00b1528f76593d8fe (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ba37ad76-a384-4e84-b399-1808173e77a8","kind":"threshold","title":"Flemish Energiebesluit: Energy-plan section establishment scope","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-db61d1c56662fb02779219e0","versionId":"1482878","versionStart":"2023-09-07","quote":"Deze afdeling is van toepassing op alle vestigingen van ondernemingen, niet-commerciële instellingen of publiekrechtelijke rechtspersonen met een totaal finaal energiegebruik van ten minste 0,1 PJ per jaar."}],"actor":{"text":"Establishments of undertakings, non-commercial institutions or public-law entities","evidenceIds":["e1"]},"action":{"text":"Fall within the scope of this section if annual final energy use is at least 0.1 PJ","evidenceIds":["e1"]},"quantities":[{"text":"At least 0.1 PJ per year","evidenceIds":["e1"]}],"limitations":["Archived article 6.5.1., publisher version 1482878, recorded start 2023-09-07T00:00:00, recorded end unknown; these are metadata, not verified legal applicability.","Only the narrow cited claim is proposed; surrounding exceptions, related enactments, later amendments and current applicability must be independently checked. No executable rule or entitlement."]}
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

## lk-dedd4148-b177-461e-9a75-4565f64faa8e

- inputSha256: `7c351dacf0f23506b11465de155a69a29425dbb29a2e74a44b74498cbf80b38a`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-c9e3bb5ce5b8e3ce108c20fd (context), flemish-energy-decree-2010/p-817b2f4ff9f0fcb02cfaf197 (cited), flemish-energy-decree-2010/p-fa106950edd35e135b228501 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-dedd4148-b177-461e-9a75-4565f64faa8e","kind":"obligation","title":"Flemish Energiebesluit: Public building EPC display","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-817b2f4ff9f0fcb02cfaf197","versionId":"1483140","versionStart":"2023-09-07","quote":"De gebruiker van een publiek gebouw met een bruikbare vloeroppervlakte van minstens 250 m2 hangt het voorblad van een geldig energieprestatiecertificaat niet-residentiële gebouwen op een plaats die voor het publiek zichtbaar is in het gebouw of de niet-residentiële gebouweenheid waarop het betrekking heeft."}],"actor":{"text":"User of a public building with usable floor area of at least 250 m²","evidenceIds":["e1"]},"action":{"text":"Display the front page of a valid non-residential EPC where visible to the public in the relevant building or unit","evidenceIds":["e1"]},"conditions":[{"text":"Public building","evidenceIds":["e1"]}],"quantities":[{"text":"At least 250 m² usable floor area","evidenceIds":["e1"]}],"limitations":["Archived article 9.2.10/2., publisher version 1483140, recorded start 2023-09-07T00:00:00, recorded end unknown; these are metadata, not verified legal applicability.","Only the narrow cited claim is proposed; surrounding exceptions, related enactments, later amendments and current applicability must be independently checked. No executable rule or entitlement."]}
```

## lk-e4be0f47-21c4-4290-917b-600f45b00a71

- inputSha256: `5a75d367403acc4499179e06f872f065cbc18fe0fe79f87252f37bbb9c963c26`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-d9f1ea30878693ab752dea87 (context), flemish-energy-decree-2010/p-93ba974136420328e8e43373 (cited), flemish-energy-decree-2010/p-14c7e39d7b73a372cd0044b7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e4be0f47-21c4-4290-917b-600f45b00a71","kind":"threshold","title":"Flemish Energiebesluit: Banding factor maximum tied to project start","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-93ba974136420328e8e43373","versionId":"1526505","versionStart":"2025-05-20","quote":"Een bandingfactor kan nooit meer bedragen dan de maximaal toegelaten bandingfactor die voor die startdatum van toepassing was voor de betreffende installatie."}],"actor":{"text":"Banding factor for the relevant installation","evidenceIds":["e1"]},"action":{"text":"Cannot exceed the maximum permitted factor applicable at its start date","evidenceIds":["e1"]},"limitations":["Archived article 6.2/1.1., publisher version 1526505, recorded start 2025-05-20T00:00:00, recorded end unknown; these are metadata, not verified legal applicability.","Only the narrow cited claim is proposed; surrounding exceptions, related enactments, later amendments and current applicability must be independently checked. No executable rule or entitlement."]}
```

## lk-e6cdcb22-446a-400b-af8f-494eb46aaf63

- inputSha256: `68fcb5dec92994377f734df60927d940bb130b8a18a54563b3da24f0e920fe21`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-cc9eb74291e939f5a293bc2c (context), flemish-energy-decree-2010/p-eea9bafb0106b803be1ddab4 (cited), flemish-energy-decree-2010/p-1fcb983536f16b0c5bfc1f7d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e6cdcb22-446a-400b-af8f-494eb46aaf63","kind":"obligation","title":"Flemish Energiebesluit: Cogeneration certificate expertise dossier submission","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-eea9bafb0106b803be1ddab4","versionId":"1482778","versionStart":"2023-09-07","quote":"Een expertisedossier met betrekking tot warmtekrachtcertificaten wordt ingediend door een aanvraagdossier op te sturen naar het VEKA."}],"actor":{"text":"Cogeneration certificate expertise dossier applicant","evidenceIds":["e1"]},"action":{"text":"Submit an application dossier to VEKA","evidenceIds":["e1"]},"limitations":["Archived article 6.2.2., publisher version 1482778, recorded start 2023-09-07T00:00:00, recorded end unknown; these are source metadata, not verified legal applicability.","Only the narrow cited claim is proposed; check surrounding conditions, exceptions, subsequent law and current applicability independently. No executable rule or entitlement."]}
```

## lk-e7c971bc-b5dc-4510-b7f9-9112648db6f2

- inputSha256: `33e05fd4b8a07138be206899c9d0364c92e4e8d86cacb524d63a2b989be3766c`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-e9db44510cd4d8b286de9997 (context), flemish-energy-decree-2010/p-fa8bf92af0effead3587a19b (cited), flemish-energy-decree-2010/p-8e8af39db2e5730b1e5b70ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e7c971bc-b5dc-4510-b7f9-9112648db6f2","kind":"prohibition","title":"Flemish Energiebesluit: Supplier additional conditions on self-surrender of green certificates","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-fa8bf92af0effead3587a19b","versionId":"1512720","versionStart":"2025-01-01","quote":"De leverancier kan aan het zelf inleveren van groenestroomcertificaten geen bijkomende voorwaarden koppelen."}],"actor":{"text":"Supplier","evidenceIds":["e1"]},"action":{"text":"Cannot attach additional conditions to self-surrender of green electricity certificates under the described procedure","evidenceIds":["e1"]},"limitations":["Archived article 6.1.15., publisher version 1512720, recorded start 2025-01-01T00:00:00, recorded end unknown; these are source metadata, not verified legal applicability.","Only the narrow cited claim is proposed; check surrounding conditions, exceptions, subsequent law and current applicability independently. No executable rule or entitlement."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-energy-decree-2010 p-a0e872d6c02bd59a51b7e71d (context by lk-9571d95b-ee77-4973-8263-6fa991debb8e)

```text
De verbouwlening bedraagt maximaal:
1° één keer het factuurbedrag voor de investeringen, vermeld in artikel 5.189, § 2, eerste lid, 1° tot en met 6°, van het Besluit Vlaamse Codex Wonen van 2021, inclusief de toepasselijke btw;
2° één keer het factuurbedrag voor de investeringen, vermeld in artikel 7.9.2/0/12, eerste lid, 2° tot en met 5°, van dit besluit, inclusief de toepasselijke btw;
3° ...;
4° ...
Met behoud van de toepassing van het eerste lid mag het maximale bedrag dat bij een energiehuis kan worden geleend, gecumuleerd niet hoger zijn dan 60.000 euro per woning en niet lager dan 4000 euro per woning.
Het deel van de verbouwlening dat aangewend wordt door de individuele lener, vermeld in artikel 7.9.2/0/8, 2° en 5°, voor de financiering van werken aan de gemene delen in een gebouw waarvoor er een vereniging van mede-eigenaars opgericht is, mag in elk geval niet meer bedragen dan het bedrag dat is vermeld in de offertes, verminderd met de inzet uit het reservefonds van de vereniging van mede-eigenaars voor de voormelde werken, vermenigvuldigd naar rato van het aandeel in duizendsten in mede-eigendom. Als er geen vereniging van mede-eigenaars is, bedraagt het deel van de verbouwlening dat aangewend wordt door de individuele lener, vermeld in artikel 7.9.2/0/8, 2° en 5°, voor de financiering van werken aan de gemene delen in elk geval niet meer dan het bedrag dat is vermeld in de offertes vermenigvuldigd naar rato van het aandeel in duizendsten in mede-eigendom.
In de gevallen vermeld in artikel 7.9.2/0/8, 1° tot en met 5°, en met behoud van de toepassing van het derde lid kan de toegekende verbouwlening aangewend worden voor de financiering van werken aan de woning en voor de financiering van werken aan de gemene delen. In elk geval mag de verbouwlening gecumuleerd niet meer bedragen dan het bedrag, vermeld in het tweede lid.
In afwijking van het tweede lid is het bedrag van de lening aan een vereniging van mede-eigenaars niet hoger dan 60.000 euro vermeerderd met 25.000 euro per wooneenheid in het gebouw waarvoor de vereniging van mede-eigenaars verantwoordelijk is, en is het niet lager dan 5.000 euro. De voormelde regel is van toepassing per gebouw waarvoor de vereniging van mede-eigenaars verantwoordelijk is.
In afwijking van het eerste lid en met behoud van de toepassing van het tweede tot en met het vijfde lid, kan aan een particulier, een niet-commerciële instelling of een coöperatieve vennootschap waaraan een energielening als vermeld in artikel 7.9.2, is toegekend, een verbouwlening worden toegestaan voor hetzelfde onroerend goed, of een gedeelte ervan, op voorwaarde dat het maximale leningsbedrag wordt verminderd met het bedrag van de eerder toegekende energielening.
```

### flemish-energy-decree-2010 p-d7afa8c9e794645a045f69bf (cited by lk-9571d95b-ee77-4973-8263-6fa991debb8e)

```text
De verbouwlening kan uiterlijk tot en met 31 juli 2032 worden aangevraagd.
In afwijking van het eerste lid kunnen vanaf 1 augustus 2032 verbouwleningen van maximaal 15.000 euro en minimaal 1250 euro met een looptijd van ten hoogste honderdtwintig maanden aangevraagd worden door:
1° particulieren die behoren tot de prioritaire doelgroep van de verbouwlening;
2° particulieren, niet-commerciële instellingen en coöperatieve vennootschappen die de woning verhuren aan een woonmaatschappij conform de voorwaarden, vermeld in artikel 5.162/1 van het Besluit Vlaamse Codex Wonen van 2021;
3° niet-commerciële instellingen en coöperatieve vennootschappen voor de gebouwen waarop ze een zakelijk recht gevestigd hebben en die bestemd zijn voor eigen gebruik;
4° de verenigingen van mede-eigenaars, voor de gemene delen van de gebouwen waarvoor ze verantwoordelijk zijn.
In afwijking van het tweede lid mag het bedrag van de lening aan een vereniging van mede-eigenaars niet lager dan 1250 euro en niet hoger dan 15.000 euro zijn, vermeerderd met 7.500 euro per wooneenheid in het gebouw waarvoor de vereniging van mede-eigenaars verantwoordelijk is. De voormelde regel is van toepassing per gebouw waarvoor de vereniging van mede-eigenaars verantwoordelijk is.
```

### flemish-energy-decree-2010 p-9618b334e0927385f9876041 (context by lk-9571d95b-ee77-4973-8263-6fa991debb8e)

```text
De verbouwlening wordt toegekend op basis van offertes of meetstaten die de lener aan het energiehuis voorlegt op moment van de aanvraag van de lening.
In afwijking van het tweede lid, wordt, als er voor het gebouw waar de werken worden uitgevoerd, een vereniging van mede-eigenaars is opgericht, de verbouwlening aan de individuele leners, vermeld in artikel 7.9.2/0/8, eerste lid, 2° en 5°, toegekend op basis van offertes of meetstaten, zoals opgenomen in het verslag van de algemene vergadering van de vereniging van mede-eigenaars, die de financiering van de werken aan de gemene delen staven. Als er geen vereniging van mede-eigenaars is, wordt de verbouwlening toegekend op basis van offertes of meetstaten die door de lener aan het energiehuis voorlegt op moment van de aanvraag van de lening.
De offertes en meetstaten, vermeld in het eerste en het tweede lid, dateren, voor de particulieren, niet-commerciële instellingen en coöperatieve vennootschappen, vermeld in artikel 7.9.2/0/8, eerste lid, 1°, 2°, 3°, 4°, 5°, 6° en 7°, van maximaal zes maanden voor de indiening van de aanvraag van de verbouwlening en voor de vereniging van mede-eigenaars, vermeld in artikel 7.9.2/0/8, eerste lid, 8°, van maximaal twaalf maanden voor de indiening van de aanvraag van de verbouwlening. De verbouwlening kan maximaal één keer op basis van dezelfde offerte of meetstaat worden toegekend.
De verbouwlening kan in maximaal drie verschillende schijven worden aangevraagd.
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

### flemish-energy-decree-2010 p-9643eb8380a2ddd8cdba7a93 (context by lk-ba37ad76-a384-4e84-b399-1808173e77a8)

```text
Elke elektriciteitsdistributienetbeheerder ondersteunt de collectieve aanpak van renovatiewerken van woningen, wooneenheden of woongebouwen door samen te werken met projectbegeleiders collectieve renovatie en vanaf 1 januari 2017 tot een door de minister vast te stellen datum, een aanbod inzake collectieve renovatieprojecten te lanceren en daarbij minstens per kwartaal de inschrijvingen op dit aanbod te bundelen in concrete renovatieprojecten, waarbij elk project minstens tien woningen of wooneenheden uit dezelfde buurt bevat die intekenen op hetzelfde thematische collectieve projectaanbod. De ondersteuning moet uiterlijk op 30 juni 2026 volledig uitgevoerd zijn.
Woonmaatschappijen komen enkel in aanmerking voor woningen, wooneenheden en woongebouwen verhuurd overeenkomstig artikel 4.40, 4° van de Vlaamse Codex Wonen 2021.
De minister kan nadere regels bepalen voor het profiel waaraan de projectbegeleiders collectieve renovatie, vermeld in het eerste lid, moeten voldoen, alsook voor de taken die in een collectief renovatieproject moeten worden uitgevoerd en voor de financiële ondersteuning. De minister kan nadere regels vastleggen voor de inhoudelijke invulling van het aanbod collectieve renovatie, vermeld in het eerste lid.
```

### flemish-energy-decree-2010 p-db61d1c56662fb02779219e0 (cited by lk-ba37ad76-a384-4e84-b399-1808173e77a8, lk-d927c9bf-e71c-4213-9542-6c3aec2057d3)

```text
Deze afdeling is van toepassing op alle vestigingen van ondernemingen, niet-commerciële instellingen of publiekrechtelijke rechtspersonen met een totaal finaal energiegebruik van ten minste 0,1 PJ per jaar.
```

### flemish-energy-decree-2010 p-be68cff00b1528f76593d8fe (cited by lk-ba37ad76-a384-4e84-b399-1808173e77a8, lk-d927c9bf-e71c-4213-9542-6c3aec2057d3)

```text
Binnen negen maanden nadat uit het eerstvolgend ingediend integraal milieujaarverslag blijkt dat een vestiging van een onderneming, niet-commerciële instelling of publiekrechtelijke rechtspersoon een totaal finaal energiegebruik van 0,1 PJ per jaar heeft, wordt er een energieplan opgesteld voor die vestiging dat conform verklaard moet worden overeenkomstig de bepalingen uit deze afdeling.
Een energieplan dat goedgekeurd is in het kader van een energiebeleidsovereenkomst, geldt als conform verklaard energieplan voor de toepassing van deze afdeling, en in voorkomend geval als een energieaudit ondernemingen, vermeld in afdeling II.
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

### flemish-energy-decree-2010 p-e1a839686bb4caf0874a68dc (context by lk-d927c9bf-e71c-4213-9542-6c3aec2057d3)

```text
§ 1. Het VEKA is bevoegd om energiedeskundigen te aanvaarden.
```

### flemish-energy-decree-2010 p-c9e3bb5ce5b8e3ce108c20fd (context by lk-dedd4148-b177-461e-9a75-4565f64faa8e)

```text
De verplichting, vermeld in artikel 9.2.8, §1, eerste lid en artikel 9.2.8/1, §1, eerste lid, is niet van toepassing op authentieke akten met een declaratieve werking.
In geval een rechtspersoon wordt gesplitst of indien een rechtspersoon fusioneert met, of wordt overgenomen door een andere rechtspersoon, dan ontstaat door die splitsing, fusie of overneming voor de gebouwen van die rechtspersonen echter geen verplichting, vermeld in artikel 9.2.8, § 1, eerste lid en artikel 9.2.8/1, §1, eerste lid.
```

### flemish-energy-decree-2010 p-817b2f4ff9f0fcb02cfaf197 (cited by lk-dedd4148-b177-461e-9a75-4565f64faa8e)

```text
De gebruiker van een publiek gebouw met een bruikbare vloeroppervlakte van minstens 250 m2 hangt het voorblad van een geldig energieprestatiecertificaat niet-residentiële gebouwen op een plaats die voor het publiek zichtbaar is in het gebouw of de niet-residentiële gebouweenheid waarop het betrekking heeft.
Als de gebruiker van het publieke gebouw, vermeld in het eerste lid, niet tegelijkertijd ook de eigenaar, of de houder van een zakelijk recht de erfpachter of de opstalhouder ervan is, dan wordt door de eigenaar, of de houder van een zakelijk recht of als er een erfpacht of opstalrecht op het publieke gebouw bestaat door respectievelijk de erfpachter of de opstalhouder, een kopie van het geldig energieprestatiecertificaat niet-residentiële gebouwen aan de gebruiker bezorgd.
In afwijking van het eerste en tweede lid, kan de gebruiker, eigenaar of de houder van een zakelijk recht die al over een geldig energieprestatiecertificaat bij de bouw beschikt, dat slaat op het volledige gebouw of de gebouweenheid, het voormelde energieprestatiecertificaat gebruiken om te voldoen aan de verplichting, vermeld in het eerste en tweede lid.
```

### flemish-energy-decree-2010 p-fa106950edd35e135b228501 (context by lk-dedd4148-b177-461e-9a75-4565f64faa8e)

```text
In afwijking van artikel 9.2.1, § 5 en onverminderd artikel 9.2.5 komen vanaf 1 januari 2022 enkel nog energieprestatiecertificaten residentiële gebouwen die zijn opgemaakt vanaf 1 januari 2019 in aanmerking voor de verplichting, vermeld in artikel 9.2.3 en artikel 9.2.3/1.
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

### flemish-energy-decree-2010 p-cc9eb74291e939f5a293bc2c (context by lk-e6cdcb22-446a-400b-af8f-494eb46aaf63)

```text
§ 4. In afwijking van paragraaf 1 en 2, is automatisch voldaan aan de informatie over maatregelen ter bescherming van bodem, water en lucht, vermeld in § 2, derde lid, en aan die duurzaamheidscriteria, vermeld in artikel 6.1.16, § 1/1, waarvoor bewijsmiddelen of gegevens worden ingediend die zijn verkregen overeenkomstig een overeenkomst of systeem waarvoor door de Europese Commissie conform artikel 18, lid 4 van de richtlijn 2009/28/EG een besluit is genomen.
```

### flemish-energy-decree-2010 p-eea9bafb0106b803be1ddab4 (cited by lk-e6cdcb22-446a-400b-af8f-494eb46aaf63)

```text
§ 1. Een expertisedossier met betrekking tot warmtekrachtcertificaten wordt ingediend door een aanvraagdossier op te sturen naar het VEKA.
Een aanvraagdossier bestaat uit :
1° een correct en volledig ingevuld aanvraagformulier, waarvan het model wordt bepaald door het VEKA en waarvan de vorm verschillend kan zijn naargelang van de gebruikte energiebron;
2° voor een warmtekrachtinstallatie met een elektrisch of mechanisch nominaal vermogen dat kleiner is dan of gelijk is aan 200 kW : technische bewijsstukken ter staving van de berekening van de warmtekrachtbesparing;
3° voor een warmtekrachtinstallatie met een elektrisch of mechanisch nominaal vermogen, groter dan 200 kW : de meetresultaten van de metingen die met behulp van de meetapparatuur, vermeld in 6.2.5, § 1, werden verricht, met een bijgevoegde berekeningsnota van de warmtekrachtbesparing;
4° voor een warmtekrachtinstallatie met een elektrisch of mechanisch nominaal vermogen van meer dan 200 kW : een keuringsverslag van een volgens NBN EN ISO/IEC 17020 geaccrediteerde keuringsinstantie, waarin de geaccrediteerde keuringsinstantie bevestigt dat de metingen die met behulp van de meetapparatuur, vermeld in 6.2.5, § 1, werden verricht, voldoen aan de voorwaarden, vermeld in artikel 6.2.5, § 1. Het keuringsverslag vermeldt ook de meterstand, de datum van indienstname en de gebruikte energiebron. Het VEKA kan een model voor dit keuringsverslag vastleggen waarvan de vorm verschillend kan zijn naargelang onder meer de gebruikte energiebron en technologie;
5° voor een warmtekrachtinstallatie waarin afvalstoffen worden aangewend : een correct en volledig ingevuld inlichtingenformulier, waarvan het model wordt bepaald door de OVAM, met betrekking tot de verwerking van de afvalstoffen.
Als het aanvraagdossier niet volledig is, brengt het VEKA binnen twee maanden na de ontvangst van de aanvraag de aanvrager daarvan schriftelijk op de hoogte. Daarbij worden de redenen vermeld waarom de aanvraag niet volledig werd bevonden en de termijn waarin de aanvrager, op straffe van verval van de aanvraag, het aanvraagdossier kan vervolledigen. Die termijn kan op eenvoudig verzoek van de aanvrager verlengd worden tot maximaal drie jaar.
Voor een warmtekrachtinstallatie die nog niet in werking is of ingrijpend wordt gewijzigd, kan de aanvrager een principe-aanvraag indienen bij het VEKA aan de hand van een ingevuld aanvraagformulier, waarvan het model wordt bepaald door het VEKA. Als er minstens duidelijkheid bestaat over het brandstofverbruik, de warmteproductie en -benutting en de productie van elektriciteit of mechanische energie, neemt het VEKA een principebeslissing over het expertisedossier van de warmtekrachtinstallatie in kwestie. In de principebeslissing geeft het VEKA op basis van de meegedeelde gegevens een verduidelijking over de uit te voeren metingen, en over de bepaling van de maandelijks gerealiseerde primaire energiebesparing, zoals bedoeld in artikel 6.2.7, tweede lid en in artikel 12.3.3, eerste lid. De aanvrager kan zich beroepen op een principebeslissing van het VEKA gedurende de periode waarin de startdatum gerelateerd aan de principe-aanvraag van toepassing is, voor zover hiermee niet wordt ingegaan tegen de van toepassing zijnde wetgeving. Evenwel zal het aantal certificaten slechts bepaald worden bij definitieve goedkeuring op basis van de meest recente gegevens van de installatie.
De definitieve aanvraag voor de toekenning van warmtekrachtcertificaten wordt, op straffe van niet-ontvankelijkheid van de aanvraag, voor nieuwe warmtekracht-installaties ten laatste twee jaar na de datum van indienstneming van de installatie ingediend, of ten laatste twee jaar na de voltooiing van de ingrijpende wijziging als het een ingrijpende wijziging betreft.
```

### flemish-energy-decree-2010 p-1fcb983536f16b0c5bfc1f7d (context by lk-e6cdcb22-446a-400b-af8f-494eb46aaf63)

```text
§ 2. Het VEKA beslist binnen twee maanden na de ontvangst van het volledige aanvraagdossier of de warmtekrachtbesparing, gerealiseerd door de warmtekrachtinstallatie in kwestie, voldoet aan de voorwaarden voor de toekenning van de warmtekrachtcertificaten, vermeld in artikel 6.2.3, en op welke wijze de hoeveelheid toe te kennen warmtekrachtcertificaten zal worden berekend, overeenkomstig artikel 6.2.8 tot en met 6.2.10, met inbegrip van de metingen die daarvoor nodig zijn.
```

### flemish-energy-decree-2010 p-e9db44510cd4d8b286de9997 (context by lk-e7c971bc-b5dc-4510-b7f9-9112648db6f2)

```text
§ 10. In de centrale databank wordt per installatie de van toepassing zijnde minimumsteun en de looptijd van het recht op minimumsteun, evenals het beginpunt van deze looptijd, vermeld.
Voor wat betreft de installaties die elektriciteit opwekken uit zonne-energie, wordt de hoogte en de looptijd van het recht op minimumsteun, vermeld in artikel 7.1.6., § 1, vierde tot en met achtste lid, van het Energiedecreet, bepaald op basis van de datum van het volledige AREI-keuringsverslag, behoudens in de gevallen waarin een andersluidende regeling geldt.
Voor wat betreft installaties die elektriciteit opwekken uit zonne-energie start de looptijd van het recht op minimumsteun, zoals vermeld in artikel 7.1.6., § 1, achtste lid, van het Energiedecreet, op de datum van het volledige verslag van het gelijkvormigheidsonderzoek of de controle van de technische installaties, vermeld in het Algemeen Reglement op de Elektrische Installaties, behoudens voor wat betreft de installaties die elektriciteit produceren uit zonne-energie, met een maximaal vermogen van de omvormers groter dan 10 kW, waarbij de looptijd start op de datum van de plaatsing van de productiemeter door de netbeheerder.
```

### flemish-energy-decree-2010 p-fa8bf92af0effead3587a19b (cited by lk-e7c971bc-b5dc-4510-b7f9-9112648db6f2)

```text
De Vlaamse Nutsregulator bepaalt de procedure voor de inlevering van groenestroomcertificaten om te voldoen aan de certificatenverplichting.
Indien de inlevering van groenestroomcertificaten gebeurt door grote verbruikers of gegroepeerde verbruikers zoals bepaald in artikel 7.1.10, § 3, 5° van het Energiedecreet van 8 mei 2009, melden zij dat ze zelf wensen in te leveren voor de inleveringsronde eindigend op 30 april van jaar n, ofwel vóór 1 oktober van jaar n-2 aan de betrokken leverancier ofwel bij het afsluiten van een nieuw leveringscontract. Indien de groenestroomcertificaten voor de inleveringsronde eindigend op 30 april van jaar n echter niet ingeleverd worden zoals gemeld voor 1 oktober van jaar n-2, kan de leverancier de boete voor te weinig ingeleverde groenestroomcertificaten zoals bepaald in artikel 13.3.5, § 1, 1°, verhalen op de verbruiker. De leverancier kan aan het zelf inleveren van groenestroomcertificaten geen bijkomende voorwaarden koppelen. Tevens melden deze grote verbruikers of gegroepeerde verbruikers aan de Vlaamse Nutsregulator voor welke afnamepunten zij als netgebruiker geregistreerd stonden, voor welke periode zij als netgebruiker geregistreerd stonden op deze afnamepunten en wat de afnames zijn op deze afnamepunten voor de periode waarin de betrokken verbruiker geregistreerd stond als netgebruiker op het afnamepunt, evenals het aantal groenestroomcertificaten dat ze zelf wensen in te leveren.
```

### flemish-energy-decree-2010 p-8e8af39db2e5730b1e5b70ed (context by lk-e7c971bc-b5dc-4510-b7f9-9112648db6f2)

```text
§ 1. Groenestroomcertificaten zijn vrij verhandelbaar.
```

