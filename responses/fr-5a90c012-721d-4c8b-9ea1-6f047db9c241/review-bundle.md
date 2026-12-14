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
  "seconds": 8.0,
  "detail": "run by the remote factory executor at f19423d19468d1b5d9597fa7b3e38cb725795f25"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 2.3,
  "detail": "run by the remote factory executor at f19423d19468d1b5d9597fa7b3e38cb725795f25"
 }
]
```

## lk-d3b6a51c-72e1-4ad0-9d83-a126c5f8e974

- inputSha256: `67c99b3f6a6ee3d6c192087cb8e86d30d00c9eed20011e3f89b0dce690384d12`
- dependencyDigests: `{}`
- passages: p-000628d5763d81a744aba026 (context), p-b6510ac1d79bfd4a053b6b23 (cited), p-306f98a9b89c289a9f38de43 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d3b6a51c-72e1-4ad0-9d83-a126c5f8e974","kind":"reference","title":"EPB contractor quality controls: enabling provision","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-b6510ac1d79bfd4a053b6b23","versionId":"1407460","versionStart":"2020-11-07","quote":"De minister kan in het kader van de toepassing van de berekeningsmethode, vermeld in bijlage V tot en met bijlage XIII, kwaliteitseisen en kwaliteitscontroles opleggen aan aannemers. De minister kan tevens bepalen hoe de controles op die eisen worden uitgevoerd alsmede eisen bepalen waaraan de personen of organisaties die de controles uitvoeren moeten voldoen."}],"actor":{"text":"Minister","evidenceIds":["e1"]},"action":{"text":"May impose contractor quality requirements and controls in applying the methods in annexes V to XIII","evidenceIds":["e1"]},"limitations":["Archived article 9.1.32/1., publisher version 1407460; start metadata 2020-11-07T00:00:00, end metadata unknown. Dates are not a current applicability conclusion.","Proposed reading only. Independent review, operative dates, cross-references, implementing instruments and authentic publication must be checked before use as a rule.","Enabling power only; does not itself specify a mandatory contractor certification or control."]}
```

## lk-3c6d9e12-92c1-4e7a-b6d8-0fe352c9a817

- inputSha256: `3025f5bd17aaf14e61cf6d9ce949b95b861f7f47026ad108f47481899b2c424f`
- dependencyDigests: `{}`
- passages: p-519122bbe2a53caaeb48415c (context), p-670e3e732736b3fe627c7028 (cited), p-55662e5c07b8ced7c9276bc6 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-3c6d9e12-92c1-4e7a-b6d8-0fe352c9a817","kind":"obligation","title":"Enterprise energy audit: implementation of profitable measures","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-670e3e732736b3fe627c7028","versionId":"1454241","versionStart":"2022-12-12","quote":"§ 4. De exploitant voert binnen drie jaar, na de indiening van de energieaudit onderneming, alle maatregelen uit de energieaudit onderneming met een interne rentevoet van minstens 13% uit."},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-670e3e732736b3fe627c7028","versionId":"1454241","versionStart":"2022-12-12","quote":"Op gemotiveerd verzoek van de exploitant bij het VEKA kan het VEKA de termijn verlengen of kan het VEKA vrijstelling verlenen voor de uitvoering van die maatregelen. In het verzoek toont de exploitant met gegronde economische of financiële redenen aan dat de voormelde termijn niet kan gehaald worden of dat de interne rentevoet lager geworden is dan de interne rentevoet, vermeld in het eerste lid."}],"actor":{"text":"Establishment operator","evidenceIds":["e1","e2"]},"action":{"text":"Implement audit measures meeting the internal rate of return threshold","evidenceIds":["e1","e2"]},"exceptions":[{"text":"VEKA may extend or exempt upon motivated request demonstrating sound economic or financial reasons or a reduced return.","evidenceIds":["e1","e2"]}],"timing":[{"text":"Within three years after submitting the enterprise energy audit.","evidenceIds":["e1","e2"]}],"quantities":[{"text":"Internal rate of return at least 13%.","evidenceIds":["e1","e2"]}],"limitations":["Archived article 6.5.13., publisher version 1454241; start metadata 2022-12-12T00:00:00, end metadata unknown. Dates are not a current applicability conclusion.","Proposed reading only. Independent review, operative dates, cross-references, implementing instruments and authentic publication must be checked before use as a rule."]}
```

## lk-3c831183-ca5d-4ef4-ab54-a881c3d4e5f6

- inputSha256: `145f1aa17c3a4a24d2306b505d462a539d1bc575602470ebbbf9f5c72bd69379`
- dependencyDigests: `{}`
- passages: p-934b696d12b08179bd6f16da (context), p-3c831183ca5d7ef40b54a881 (cited), p-170fe3156cddfcfb9cc5177b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-3c831183-ca5d-4ef4-ab54-a881c3d4e5f6","kind":"deadline","title":"Heat and cooling network annual VEKA reporting","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-3c831183ca5d7ef40b54a881","versionId":"1414534","versionStart":"2021-01-01","quote":"De warmte- of koudenetbeheerder meldt voor het eerst tegen uiterlijk 1 juli 2019 en vervolgens jaarlijks voor 31 maart per apart warmte- of koudenet de volgende gegevens over het voorgaande kalenderjaar aan het VEKA:"}],"actor":{"text":"Heat or cooling network operator","evidenceIds":["e1"]},"action":{"text":"Report specified prior-calendar-year data separately per network to VEKA","evidenceIds":["e1"]},"timing":[{"text":"First report by 1 July 2019; subsequently annually before 31 March.","evidenceIds":["e1"]}],"limitations":["Archived article 10.1.1/1., publisher version 1414534; start metadata 2021-01-01T00:00:00, end metadata unknown. Dates are not a current applicability conclusion.","Proposed reading only. Independent review, operative dates, cross-references, implementing instruments and authentic publication must be checked before use as a rule.","Full reporting fields and units appear in subsequent blocks and require separate review."]}
```

## lk-170fe315-6cdd-4cfb-acc5-177bc3d4e5f6

- inputSha256: `77b0d8136288097e6f23bad2571fa066f54ba7bc80151b509251bd8f8246628e`
- dependencyDigests: `{}`
- passages: p-3c831183ca5d7ef40b54a881 (context), p-170fe3156cddfcfb9cc5177b (cited), p-2e6d23f4e92e95f6eab8467f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-170fe315-6cdd-4cfb-acc5-177bc3d4e5f6","kind":"deadline","title":"CHP installation annual reporting","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-170fe3156cddfcfb9cc5177b","versionId":"1414535","versionStart":"2021-01-01","quote":"Voor elke warmtekrachtinstallatie stelt de exploitant jaarlijks voor 1 april de gegevens inzake de toekenning van certificaten voor de installatie, de technische kenmerken van de installatie, het brandstofverbruik per type brandstof, de bruto- en netto-elektriciteitsproductie en de warmteproductie tijdens het voorgaande kalenderjaar ter beschikking van het VEKA, alsook het opgestelde elektrisch en thermisch vermogen en de sectoren waartoe de eigenaars van de warmte en de elektriciteit behoren op 31 december van het voorgaande kalenderjaar. De minister bepaalt de technische kenmerken van de installaties waarover gegevens verstrekt moeten worden."}],"actor":{"text":"CHP installation operator","evidenceIds":["e1"]},"action":{"text":"Make the specified certificate, technical, fuel, production, capacity and sector information available to VEKA","evidenceIds":["e1"]},"timing":[{"text":"Annually before 1 April; prior-calendar-year activity and 31 December snapshot as specified.","evidenceIds":["e1"]}],"limitations":["Archived article 10.1.3., publisher version 1414535; start metadata 2021-01-01T00:00:00, end metadata unknown. Dates are not a current applicability conclusion.","Proposed reading only. Independent review, operative dates, cross-references, implementing instruments and authentic publication must be checked before use as a rule."]}
```

## lk-19bc6de3-d1f6-4f82-a4b3-e7c2d5a91b60

- inputSha256: `0acd9de9d75fb302e9a312a8da9c13d119963f173d37c1740cc701596d2ac96e`
- dependencyDigests: `{}`
- passages: p-89cc54a119fd4c59eeeedd30 (context), p-28ef6e411f6d3d5f86a1011c (cited), p-f17a0aaa924e6e52834c1a1a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-19bc6de3-d1f6-4f82-a4b3-e7c2d5a91b60","kind":"obligation","title":"Guarantees of origin: recurring inspection for installations above 1 MW","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-28ef6e411f6d3d5f86a1011c","versionId":"1381621","versionStart":"2019-08-17","quote":"§ 3. Voor installaties met een nominaal vermogen uit hernieuwbare energiebronnen van meer dan 1 MW worden geen garanties van oorsprong toegekend, tenzij na de voorlegging om de twee jaar van een nieuw keuringsverslag dat voldoet aan de vereisten, vermeld in paragraaf 2."},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-28ef6e411f6d3d5f86a1011c","versionId":"1381621","versionStart":"2019-08-17","quote":"In afwijking van het eerste lid is een nieuw keuringsverslag om de twee jaar niet vereist voor installaties waar alle metingen die noodzakelijk zijn om het aantal toe te kennen garanties van oorsprong te berekenen, uitgevoerd worden door de netbeheerder of de transmissienetbeheerder die onafhankelijk is van de eigenaar van de productie-installatie en van de geproduceerde energie."}],"actor":{"text":"Renewable energy installation seeking guarantees of origin","evidenceIds":["e1","e2"]},"action":{"text":"Provide a new compliant inspection report every two years","evidenceIds":["e1","e2"]},"conditions":[{"text":"Nominal renewable capacity above 1 MW.","evidenceIds":["e1","e2"]}],"exceptions":[{"text":"No biennial new report required if all necessary measurements are made by an independent network or transmission operator.","evidenceIds":["e1","e2"]}],"limitations":["Archived article 6.2/3.3., publisher version 1381621; start metadata 2019-08-17T00:00:00, end metadata unknown. Dates are not a current applicability conclusion.","Proposed reading only. Independent review, operative dates, cross-references, implementing instruments and authentic publication must be checked before use as a rule."]}
```

## lk-1a917db3-e2b4-407e-a3e6-fafdd4e5f6a7

- inputSha256: `8a5182cee80f1b7002c6c9bb02b85c28d2e379bd4eccef6ac7fa271f79bbd515`
- dependencyDigests: `{}`
- passages: p-3342228a84fffcffffd85784 (context), p-1a917db3e2b4207e53e6fafd (cited), p-1cfe83fcb3d24f4aba5100b2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-1a917db3-e2b4-407e-a3e6-fafdd4e5f6a7","kind":"obligation","title":"Historical zero-emission vehicle premium repayment and notification","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-1a917db3e2b4207e53e6fafd","versionId":"1414502","versionStart":"2021-01-01","quote":"§ 5. De premie moet worden teruggestort als de eigenaar van het voertuig binnen drie jaar na de eerste inschrijving het voertuig vervreemdt of als de leasing van het voertuig binnen drie jaar na de start van de leasing wordt beëindigd. Voor aanbieders van voertuigdelen bedraagt deze termijn twee jaar."},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-1a917db3e2b4207e53e6fafd","versionId":"1414502","versionStart":"2021-01-01","quote":"De eigenaar, de lessee en de betrokken leasemaatschappij van het voertuig melden aan het VEKA als de eigendom of de leasing wordt beëindigd als vermeld in het eerste lid."}],"actor":{"text":"Vehicle owner, lessee and leasing company as applicable","evidenceIds":["e1","e2"]},"action":{"text":"Repay premium on qualifying early disposal or termination and notify VEKA","evidenceIds":["e1","e2"]},"timing":[{"text":"Within three years of first registration or lease start; two years for car-sharing providers.","evidenceIds":["e1","e2"]}],"limitations":["Archived article 7.8.1., publisher version 1414502; start metadata 2021-01-01T00:00:00, end metadata unknown. Dates are not a current applicability conclusion.","Proposed reading only. Independent review, operative dates, cross-references, implementing instruments and authentic publication must be checked before use as a rule.","Old premium scheme; assess only historical awards."]}
```

## lk-2daf60f0-6ffb-4234-abdc-767ac3d4e5f6

- inputSha256: `3fd80fdd40f6806a965d45a755e245894600fc5f7591c62b2899f4fb8411697a`
- dependencyDigests: `{}`
- passages: p-62ba0e626f5e7bac1944ca34 (context), p-2daf60f06ffb32349bdc767a (cited), p-f07b3d61f555710b881307f1 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-2daf60f0-6ffb-4234-abdc-767ac3d4e5f6","kind":"exception","title":"Renewable production below 10,000 kWh: VEKA estimation exception","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-2daf60f06ffb32349bdc767a","versionId":"1414441","versionStart":"2021-01-01","quote":"§ 3. In afwijking van paragraaf 2 kan het VEKA, voor installaties die per jaar minder dan 10 000 kWh elektriciteit opwekken uit een hernieuwbare energiebron, beslissen dat de geproduceerde elektriciteit niet hoeft te worden gemeten. In die gevallen wordt de opgewekte hoeveelheid elektriciteit geschat door het VEKA."}],"actor":{"text":"VEKA","evidenceIds":["e1"]},"action":{"text":"May decide that renewable electricity generation need not be measured and estimate the generated quantity instead","evidenceIds":["e1"]},"conditions":[{"text":"Installation produces less than 10,000 kWh of renewable electricity annually.","evidenceIds":["e1"]}],"limitations":["Archived article 6.1.9., publisher version 1414441; start metadata 2021-01-01T00:00:00, end metadata unknown. Dates are not a current applicability conclusion.","Proposed reading only. Independent review, operative dates, cross-references, implementing instruments and authentic publication must be checked before use as a rule.","No automatic exemption for every small producer."]}
```

## lk-2df7698c-0dd5-43da-acfc-6c6ac3d4e5f6

- inputSha256: `0b56a3a95ec918cf8c781829f1604716040c8a7db633057cb2831dc6ab93c3f0`
- dependencyDigests: `{}`
- passages: p-d16733db86b5d91cd6bb3562 (context), p-2df7698c0dd533daccfc6c6a (cited), p-94a8f039c69a392a7051b3ca (context)

```json
{"schemaVersion":"1.1.0","id":"lk-2df7698c-0dd5-43da-acfc-6c6ac3d4e5f6","kind":"exception","title":"Expired public-building EPC transitional use","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-2df7698c0dd533daccfc6c6a","versionId":"1431035","versionStart":"2023-01-01","quote":"In afwijking van artikel 9.2.10/2 kan tot uiterlijk 1 januari 2025 voor publieke gebouwen met een bruikbare vloeroppervlakte van maximaal 500 m2 een bestaand nog geldig energieprestatiecertificaat voor publieke gebouwen gebruikt worden om te voldoen aan de verplichting, vermeld in artikel 9.2.10/2."},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-2df7698c0dd533daccfc6c6a","versionId":"1431035","versionStart":"2023-01-01","quote":"In afwijking van het eerste lid vervalt de geldigheid van het energieprestatiecertificaat voor publieke gebouwen als er een energieprestatiecertificaat voor niet-residentiële gebouwen of een energieprestatiecertificaat kleine niet-residentiële gebouwen opgemaakt wordt."},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-2df7698c0dd533daccfc6c6a","versionId":"1431035","versionStart":"2023-01-01","quote":"Als de metingen voor de opmaak van het energieprestatiecertificaat publieke gebouwen opgestart zijn voor 1 januari 2023, mag het EPC publieke gebouwen door de energiedeskundige uiterlijk op 1 februari 2024 ingediend worden en kan de gebruiker het EPC publieke gebouwen gebruiken onder de voorwaarden, vermeld in het eerste en tweede lid, om te voldoen aan de verplichting, vermeld in artikel 9.2.10/2."}],"actor":{"text":"User of a qualifying public building","evidenceIds":["e1","e2","e3"]},"action":{"text":"Use an existing valid public-building EPC only within the stated transitional window","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Useful floor area at most 500 m².","evidenceIds":["e1","e2","e3"]}],"exceptions":[{"text":"Public-building EPC ceases to be valid when a non-residential or small non-residential EPC is drawn up.","evidenceIds":["e1","e2","e3"]}],"timing":[{"text":"Use until no later than 1 January 2025; if measurements started before 1 January 2023, submission by 1 February 2024.","evidenceIds":["e1","e2","e3"]}],"limitations":["Archived article 12.3.23., publisher version 1431035; start metadata 2023-01-01T00:00:00, end metadata unknown. Dates are not a current applicability conclusion.","Proposed reading only. Independent review, operative dates, cross-references, implementing instruments and authentic publication must be checked before use as a rule.","Expired transitional use; no current exemption inferred."]}
```

## lk-2e6d23f4-e92e-45f6-aab8-467fc3d4e5f6

- inputSha256: `a85a277df04d756e94ee301de2f5f1f6f729add045ebd63290ec12881aee2b7d`
- dependencyDigests: `{}`
- passages: p-170fe3156cddfcfb9cc5177b (context), p-2e6d23f4e92e95f6eab8467f (cited), p-cb76970b21dc5f7671a448be (context)

```json
{"schemaVersion":"1.1.0","id":"lk-2e6d23f4-e92e-45f6-aab8-467fc3d4e5f6","kind":"deadline","title":"Renewable energy installation annual reporting","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-2e6d23f4e92e95f6eab8467f","versionId":"1414536","versionStart":"2021-01-01","quote":"Voor elke hernieuwbare-energie-installatie stelt de exploitant jaarlijks vóór 1 april de gegevens inzake de toekenning van certificaten voor de installatie, de technische kenmerken van de installatie, de bruto- en netto-elektriciteitsproductie en de warmteproductie tijdens het voorgaande kalenderjaar ter beschikking van het VEKA, alsook de hernieuwbare energiebron, het opgestelde elektrisch en thermisch vermogen en de sectoren waartoe de eigenaars van de warmte en de elektriciteit behoren op 31 december van het voorgaande kalenderjaar. De minister bepaalt de technische kenmerken van de hernieuwbare-energie-installaties waarvoor gegevens verstrekt moeten worden."}],"actor":{"text":"Renewable-energy installation operator","evidenceIds":["e1"]},"action":{"text":"Make specified certificate, technical, production, source, capacity and sector information available to VEKA","evidenceIds":["e1"]},"timing":[{"text":"Annually before 1 April; prior-calendar-year activity and 31 December snapshot as specified.","evidenceIds":["e1"]}],"limitations":["Archived article 10.1.4., publisher version 1414536; start metadata 2021-01-01T00:00:00, end metadata unknown. Dates are not a current applicability conclusion.","Proposed reading only. Independent review, operative dates, cross-references, implementing instruments and authentic publication must be checked before use as a rule."]}
```

## lk-3342228a-84ff-4cff-afd8-5784d4e5f6a7

- inputSha256: `9431fb6d03b4fe008f9fbfc4a8280a53590881bcca323f6e0c64ad09b90c15c7`
- dependencyDigests: `{}`
- passages: p-518de460682002824554ad79 (context), p-3342228a84fffcffffd85784 (cited), p-1a917db3e2b4207e53e6fafd (context)

```json
{"schemaVersion":"1.1.0","id":"lk-3342228a-84ff-4cff-afd8-5784d4e5f6a7","kind":"deadline","title":"Expired zero-emission vehicle premium application window","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-3342228a84fffcffffd85784","versionId":"1414502","versionStart":"2021-01-01","quote":"§ 4. Om in aanmerking te komen voor de premie, meldt de aanvrager zich uiterlijk binnen drie maanden na de eerste inschrijving van het voertuig bij de Dienst voor Inschrijving van Voertuigen (DIV) en niet later dan 1 maart 2021 aan via een webapplicatie die het VEKA ter beschikking stelt. De aanmelding bevat minstens de volgende gegevens:"}],"actor":{"text":"Applicant for the archived vehicle premium","evidenceIds":["e1"]},"action":{"text":"Register via VEKA web application within the specified period","evidenceIds":["e1"]},"timing":[{"text":"Within three months of first DIV registration and no later than 1 March 2021.","evidenceIds":["e1"]}],"limitations":["Archived article 7.8.1., publisher version 1414502; start metadata 2021-01-01T00:00:00, end metadata unknown. Dates are not a current applicability conclusion.","Proposed reading only. Independent review, operative dates, cross-references, implementing instruments and authentic publication must be checked before use as a rule.","Expired scheme; not a current vehicle premium."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-energy-decree-2010 p-000628d5763d81a744aba026 (context by lk-d3b6a51c)

```text
§ 2. De organisator van een kwaliteitskader beschikt over een kwalificatieprocedure voor luchtdichtheidsmeters, respectievelijk ventilatieverslaggevers. Deze bestaat minstens uit een facultatieve opleiding, een verplicht theoretisch examen en een verplicht praktisch examen.
De organisator van een kwaliteitskader garandeert de kwaliteit van de luchtdichtheidsmetingen en ventilatieverslaggeving door het uitvoeren van bureaucontroles en controles ter plaatse in combinatie met een efficiënte handhaving. Het minimum aantal jaarlijkse bureaucontroles en het minimum aantal jaarlijkse controles ter plaatse, voornamelijk op basis van een willekeurige steekproef, bedraagt elk 10%.
De steekproefsgewijze controles worden aangevuld met gerichte controles, zodat 90% van de actieve luchtdichtheidsmeters en ventilatieverslaggevers minstens 1 keer per jaar een bureaucontrole en een controle ter plaatse krijgt.
Minstens de helft van de controles ter plaatse heeft betrekking op de correctheid van de gerapporteerde lekdebieten (bij luchtdichtheid) of mechanische debieten (bij ventilatiesystemen).
De organisator van een kwaliteitskader garandeert dat een luchtdichtheidsmeter respectievelijk ventilatieverslaggever op het ogenblik waarop deze het resultaat van de meting doorstuurt, niet kan weten of dat resultaat gecontroleerd zal worden of niet.
De organisator van een kwaliteitskader beschikt over een door de betrokken partijen alsook door de overheid te consulteren databank van de afgeleverde conformiteitsverklaringen waarvan de dataveiligheid is gegarandeerd en het beheer ervan voldoet aan de privacywetgeving. De organisator van een kwaliteitskader heeft een beleid met bijhorende procedures om de vertrouwelijkheid van gevoelige informatie te waarborgen.
De organisator van een kwaliteitskader is onpartijdig. Om als onpartijdig te worden beschouwd, mag de organisator van een kwaliteitskader geen leden of bestuurders hebben die zelf ook luchtdichtheidsmetingen uitvoeren of ventilatieverslagen opmaken in het kader van deze wetgeving.
```

### flemish-energy-decree-2010 p-b6510ac1d79bfd4a053b6b23 (cited by lk-d3b6a51c)

```text
De minister kan in het kader van de toepassing van de berekeningsmethode, vermeld in bijlage V tot en met bijlage XIII, kwaliteitseisen en kwaliteitscontroles opleggen aan aannemers. De minister kan tevens bepalen hoe de controles op die eisen worden uitgevoerd alsmede eisen bepalen waaraan de personen of organisaties die de controles uitvoeren moeten voldoen.
```

### flemish-energy-decree-2010 p-306f98a9b89c289a9f38de43 (context by lk-d3b6a51c)

```text
De minister kan in het kader van de toepassing van de berekeningsmethode, vermeld in bijlage V tot en met bijlage XIII, kwaliteitseisen opleggen aan verslaggevers. De minister kan nadere regels bepalen betreffende hoe die eisen worden uitgevoerd. De minister kan tevens bepalen hoe de controles op die eisen worden uitgevoerd alsmede eisen bepalen waaraan de personen of organisaties die de controles uitvoeren moeten voldoen.
```

### flemish-energy-decree-2010 p-519122bbe2a53caaeb48415c (context by lk-3c6d9e12)

```text
§ 3. Het VEKA stelt een sjabloon van de energieaudit onderneming ter beschikking.
```

### flemish-energy-decree-2010 p-670e3e732736b3fe627c7028 (cited by lk-3c6d9e12)

```text
§ 4. De exploitant voert binnen drie jaar, na de indiening van de energieaudit onderneming, alle maatregelen uit de energieaudit onderneming met een interne rentevoet van minstens 13% uit.
Op gemotiveerd verzoek van de exploitant bij het VEKA kan het VEKA de termijn verlengen of kan het VEKA vrijstelling verlenen voor de uitvoering van die maatregelen. In het verzoek toont de exploitant met gegronde economische of financiële redenen aan dat de voormelde termijn niet kan gehaald worden of dat de interne rentevoet lager geworden is dan de interne rentevoet, vermeld in het eerste lid.
```

### flemish-energy-decree-2010 p-55662e5c07b8ced7c9276bc6 (context by lk-3c6d9e12)

```text
§ 1. De energieaudit onderneming heeft een geldigheidsduur van vier jaar vanaf de datum waarop de energieaudit onderneming werd ingediend in de webapplicatie.
```

### flemish-energy-decree-2010 p-934b696d12b08179bd6f16da (context by lk-3c831183)

```text
Bij de renovatie van een gebouw gelden de volgende EPB-eisen:
1° de nieuwe, vernieuwde en na-geïsoleerde constructieonderdelen voldoen aan de maximale warmtedoorgangscoëfficiënt of aan de minimale warmteweerstand zoals vastgelegd in bijlage VII, die bij dit besluit is gevoegd;
2° het nieuw gebouwde toegevoegde deel, voldoet aan de eisen voor nieuwe gebouwen met dezelfde bestemming, vermeld in artikel 9.1.6 en artikel 9.1.7. Als een nieuw gebouwde residentiële ruimte alleen met bestaande ruimten in verbinding staat via bestaande verticale scheidingsconstructies waaraan niets vervangen, vernieuwd of verbouwd wordt, dan hoeft in die ruimte niet voldaan te worden aan :
a) de luchtafvoereisen, als de nieuw gebouwde residentiële ruimte een woonkamer, slaapkamer, studeerkamer, speelkamer of analoge ruimte is;
b) de luchttoevoereisen, als de nieuw gebouwde residentiële ruimte een keuken, toilet, wasplaats, badkamer, droogplaats of analoge ruimte is; In geval van een uitbreiding in de hoogte wordt de oppervlakte van de verticale projectie onder deze uitbreiding als nieuw gebouwd toegevoegd deel beschouwd;
3° in de bestaande ruimten van EPW-eenheden waar vensters worden vervangen of toegevoegd, moet worden voldaan aan de luchttoevoereisen, vermeld in bijlage IX, die bij dit besluit is gevoegd. Die eis geldt niet voor keukens, toiletten, wasplaatsen, badkamers, droogplaatsen en analoge ruimten. In die bestaande ruimten van EPN-eenheden waar vensters worden vervangen of toegevoegd, moet worden voldaan aan de luchttoevoereisen, vermeld in bijlage X, die bij dit besluit is gevoegd. Voor de toepassing van deze eis worden dakkoepels en andere transparante openingen in een plat dak of in een dak met helling kleiner dan 30° niet als vensters beschouwd;
4° de nieuw geplaatste installaties of de vernieuwde installaties voldoen aan de eisen voor technische installaties vermeld in bijlage XII.
In afwijking van het eerste lid kan de administrateur-generaal van het VEKA na gemotiveerde vraag van een aangifteplichtige de eisen, vermeld in artikel 9.1.17, van toepassing maken op renovaties waarbij de opwekkers om een specifiek binnenklimaat te realiseren volledig worden vervangen maar waarbij minder dan 75% van de bestaande en nieuwe scheidingsconstructies die het beschermd volume omhullen en die grenzen aan de buitenomgeving, worden geïsoleerd.
In afwijking van het eerste lid kan de administrateur-generaal van het VEKA na gemotiveerde vraag van een aangifteplichtige de eisen, vermeld in artikel 9.1.17, van toepassing maken op renovaties waarbij minstens 75% van de bestaande en nieuwe scheidingsconstructies die het beschermd volume omhullen en die grenzen aan de buitenomgeving, worden geïsoleerd maar waarbij de opwekkers om een specifiek binnenklimaat te realiseren maximaal 5 jaar geleden werd vervangen.
```

### flemish-energy-decree-2010 p-3c831183ca5d7ef40b54a881 (cited by lk-3c831183, lk-170fe315)

```text
De warmte- of koudenetbeheerder meldt voor het eerst tegen uiterlijk 1 juli 2019 en vervolgens jaarlijks voor 31 maart per apart warmte- of koudenet de volgende gegevens over het voorgaande kalenderjaar aan het VEKA:
1° het netto geïnstalleerd thermisch vermogen, in MW, voor het warmte- of koudenet in totaliteit en opgesplitst volgens de technologie of opwekkingseenheid die de thermische energie aan het warmte- of koudenet levert;
2° de netto productie van thermische energie, in TJ, geleverd aan het warmte- of koudenet in totaliteit en opgesplitst enerzijds volgens de vloeistof in warm water, stoom en koudetransportmedium en anderzijds volgens de technologie of opwekkingseenheid die de thermische energie aan het warmte- of koudenet levert;
3° voor efficiënte warmte- of koudenetten de netto thermische energie geleverd aan de afnemers van thermische energie, in TJ, in totaliteit en opgesplitst enerzijds in warm water, stoom en koudetransportmedium en anderzijds volgens de sector waaraan wordt geleverd;
4° voor niet-efficiënte warmte- of koudenetten de netto thermische energie geleverd aan de afnemers van thermische energie, in TJ, in totaliteit en opgesplitst enerzijds in warm water, stoom en koudetransportmedium en anderzijds volgens de sector waaraan wordt geleverd;
5° de lengte van het warmte- of koudenet, in kilometer;
6° het aantal huishoudelijke en niet-huishoudelijke afnemers van thermische energie van het warmte of koudenet, zowel het totaal aantal als opgesplitst per warmte- of koudeleverancier.
De minister kan de lijst van te melden gegevens, vermeld in het eerste lid, verder specificeren en aanvullen.
```

### flemish-energy-decree-2010 p-170fe3156cddfcfb9cc5177b (cited by lk-3c831183, lk-170fe315, lk-2e6d23f4)

```text
Voor elke warmtekrachtinstallatie stelt de exploitant jaarlijks voor 1 april de gegevens inzake de toekenning van certificaten voor de installatie, de technische kenmerken van de installatie, het brandstofverbruik per type brandstof, de bruto- en netto-elektriciteitsproductie en de warmteproductie tijdens het voorgaande kalenderjaar ter beschikking van het VEKA, alsook het opgestelde elektrisch en thermisch vermogen en de sectoren waartoe de eigenaars van de warmte en de elektriciteit behoren op 31 december van het voorgaande kalenderjaar. De minister bepaalt de technische kenmerken van de installaties waarover gegevens verstrekt moeten worden.
```

### flemish-energy-decree-2010 p-2e6d23f4e92e95f6eab8467f (cited by lk-170fe315, lk-2e6d23f4)

```text
Voor elke hernieuwbare-energie-installatie stelt de exploitant jaarlijks vóór 1 april de gegevens inzake de toekenning van certificaten voor de installatie, de technische kenmerken van de installatie, de bruto- en netto-elektriciteitsproductie en de warmteproductie tijdens het voorgaande kalenderjaar ter beschikking van het VEKA, alsook de hernieuwbare energiebron, het opgestelde elektrisch en thermisch vermogen en de sectoren waartoe de eigenaars van de warmte en de elektriciteit behoren op 31 december van het voorgaande kalenderjaar. De minister bepaalt de technische kenmerken van de hernieuwbare-energie-installaties waarvoor gegevens verstrekt moeten worden.
```

### flemish-energy-decree-2010 p-89cc54a119fd4c59eeeedd30 (context by lk-19bc6de3)

```text
§ 2. Het keuringsverslag wordt opgesteld door een onafhankelijke keuringsinstantie met erkenning in het werkdomein in kwestie. Het keuringsverslag bevestigt de volgende elementen:
1° de energie die de productie-installatie in kwestie geproduceerd heeft, wordt opgewekt uit een hernieuwbare energiebron. De energiebron in kwestie wordt gespecificeerd;
2° de meting van de geproduceerde energie voldoet aan de nationale en internationale normen en voorschriften, en de meetconfiguratie laat toe om de nettohoeveelheid energie uit hernieuwbare energiebronnen te bepalen;
3° voor alle andere metingen die noodzakelijk zijn voor de berekening van het aantal toe te kennen garanties van oorsprong, kan een ijkcertificaat worden voorgelegd, dat een bevoegde instantie heeft uitgereikt;
4° alle documenten die bij de aanvraag tot toekenning van garanties van oorsprong horen, komen overeen met de werkelijkheid.
```

### flemish-energy-decree-2010 p-28ef6e411f6d3d5f86a1011c (cited by lk-19bc6de3)

```text
§ 3. Voor installaties met een nominaal vermogen uit hernieuwbare energiebronnen van meer dan 1 MW worden geen garanties van oorsprong toegekend, tenzij na de voorlegging om de twee jaar van een nieuw keuringsverslag dat voldoet aan de vereisten, vermeld in paragraaf 2.
In afwijking van het eerste lid is een nieuw keuringsverslag om de twee jaar niet vereist voor installaties waar alle metingen die noodzakelijk zijn om het aantal toe te kennen garanties van oorsprong te berekenen, uitgevoerd worden door de netbeheerder of de transmissienetbeheerder die onafhankelijk is van de eigenaar van de productie-installatie en van de geproduceerde energie.
```

### flemish-energy-decree-2010 p-f17a0aaa924e6e52834c1a1a (context by lk-19bc6de3)

```text
§ 4. Bij energieproductie uit organisch-biologische stof geeft de keuringsinstantie in het keuringsverslag ook toelichting over haar controle van de toelevering en het verbruik van die energiebronnen, en wordt de verhouding vermeld van de toegeleverde en gebruikte energiebronnen tot de hoeveelheid geproduceerde energie uit hernieuwbare bronnen waarvoor de afgelopen twee jaar garanties van oorsprong zijn toegekend.
```

### flemish-energy-decree-2010 p-3342228a84fffcffffd85784 (cited by lk-1a917db3, lk-3342228a)

```text
§ 4. Om in aanmerking te komen voor de premie, meldt de aanvrager zich uiterlijk binnen drie maanden na de eerste inschrijving van het voertuig bij de Dienst voor Inschrijving van Voertuigen (DIV) en niet later dan 1 maart 2021 aan via een webapplicatie die het VEKA ter beschikking stelt. De aanmelding bevat minstens de volgende gegevens:
1° de unieke identificatie en de contactgegevens van de premieaanvrager;
2° een kopie van de factuur en het betalingsbewijs of de betalingsbewijzen, waaruit blijkt dat aan de voorwaarden, vermeld in paragraaf 1, tweede en derde lid, is voldaan, en waaruit het merk, het type en de cataloguswaarde blijken;
3° een kopie van het inschrijvingsbewijs van het voertuig, waaruit blijkt dat het voertuig en de aanvrager voldoen aan de voorwaarden, vermeld in paragraaf 1;
4° het rekeningnummer waarop de premie wordt uitbetaald.
Een natuurlijke persoon kan per voertuigcategorie maar één keer de premie ontvangen.
De minister kan de uiterste indieningsdatum van 1 maart 2021, vermeld in het eerste lid, echter driemaal met een maand verlengen.
```

### flemish-energy-decree-2010 p-1a917db3e2b4207e53e6fafd (cited by lk-1a917db3, lk-3342228a)

```text
§ 5. De premie moet worden teruggestort als de eigenaar van het voertuig binnen drie jaar na de eerste inschrijving het voertuig vervreemdt of als de leasing van het voertuig binnen drie jaar na de start van de leasing wordt beëindigd. Voor aanbieders van voertuigdelen bedraagt deze termijn twee jaar.
De eigenaar, de lessee en de betrokken leasemaatschappij van het voertuig melden aan het VEKA als de eigendom of de leasing wordt beëindigd als vermeld in het eerste lid.
```

### flemish-energy-decree-2010 p-1cfe83fcb3d24f4aba5100b2 (context by lk-1a917db3)

```text
De steun aan ondernemingen, die toegekend wordt met toepassing van artikel 7.8.1, wordt verleend binnen de grenzen en de voorwaarden, vermeld in de Algemene Groepsvrijstellingsverordening. Indien de individuele aanmeldingsdrempels, vermeld in artikel 4 van voormelde verordening, overschreden worden, zal de voorgenomen steun voorafgaandelijk worden aangemeld bij de Europese Commissie.
Het VEKA kan met toepassing van dit besluit investeringssteun toekennen aan ondernemingen om hen in staat te stellen verder te gaan dan Unienormen inzake milieubescherming of om, bij ontstentenis van Unienormen, het niveau van milieubescherming te verhogen zoals vermeld in artikel 36 van de groepsvrijstellingsverordening. De steunintensiteit per begunstigde bedraagt maximaal de steunpercentages, vermeld in artikel 36, lid 6 en 7, van de voormelde verordening. De totale steun per begunstigde per jaar bedraagt maximaal 200.000 euro.
De onderneming, die de steunaanvraag indient, mag op de datum van de toekenning van de steunaanvraag geen achterstallige schulden hebben bij de Rijksdienst voor Sociale Zekerheid, geen onderneming in moeilijkheden zijn als vermeld in art 2, 18, van de Algemene Groepsvrijstellingsverordening en geen procedure op basis van Europees of nationaal recht hebben lopen waarbij een toegekende steun wordt teruggevorderd als vermeld in art 1, lid 4, van de voormelde verordening.
Er kan geen steun worden toegekend met toepassing van dit besluit voor werkzaamheden die verband houden met de uitvoer naar derde landen of voor werkzaamheden die afhangen van het gebruik van binnenlandse goederen, vermeld in art 1, lid 2, van de voormelde verordening.
Er kan geen steun worden toegekend met toepassing van dit besluit voor activiteiten van ondernemingen in de sectoren, vermeld in art 1, lid 3, van de voormelde verordening.
De steun kan niet worden toegekend als ze zou leiden tot een schending van het Unierecht als vermeld in art 1, lid 5, van de voormelde verordening.
```

### flemish-energy-decree-2010 p-62ba0e626f5e7bac1944ca34 (context by lk-2daf60f0)

```text
§ 2. Voor installaties die per jaar minder dan 10 000 kWh elektriciteit opwekken uit een hernieuwbare energiebron, meet de certificaatgerechtigde de in de productie-installatie opgewekte elektriciteit.
In standaarddossiers brengt de certificaatgerechtigde de beheerder van het net, vermeld in artikel 6.1.2, § 4 op de hoogte van de meetgegevens met betrekking tot de opgewekte elektriciteit uit een hernieuwbare energiebron. In standaarddossiers brengt de beheerder van het net het VEKA minstens maandelijks op de hoogte van die door hem gevalideerde meterstanden.
In expertisedossiers brengt de certificaatgerechtigde het VEKA maandelijks op de hoogte van de meetgegevens, vermeld in het eerste lid.
```

### flemish-energy-decree-2010 p-2daf60f06ffb32349bdc767a (cited by lk-2daf60f0)

```text
§ 3. In afwijking van paragraaf 2 kan het VEKA, voor installaties die per jaar minder dan 10 000 kWh elektriciteit opwekken uit een hernieuwbare energiebron, beslissen dat de geproduceerde elektriciteit niet hoeft te worden gemeten. In die gevallen wordt de opgewekte hoeveelheid elektriciteit geschat door het VEKA.
```

### flemish-energy-decree-2010 p-f07b3d61f555710b881307f1 (context by lk-2daf60f0)

```text
§ 4. Het VEKA kan nadere regels vastleggen voor de manier waarop de metingen, vermeld in paragrafen 1 en 2, worden uitgevoerd en meegedeeld worden aan het VEKA.
```

### flemish-energy-decree-2010 p-d16733db86b5d91cd6bb3562 (context by lk-2df7698c)

```text
De verplichtingen zoals vermeld in artikel 9.3.1 worden opgelegd aan respectievelijk de eigenaar, de opstalhouder of de erfpachter. Wanneer er meerdere eigenaars, opstalhouders of erfpachters zijn, rust deze verplichting op elk van hen.
```

### flemish-energy-decree-2010 p-2df7698c0dd533daccfc6c6a (cited by lk-2df7698c)

```text
In afwijking van artikel 9.2.10/2 kan tot uiterlijk 1 januari 2025 voor publieke gebouwen met een bruikbare vloeroppervlakte van maximaal 500 m2 een bestaand nog geldig energieprestatiecertificaat voor publieke gebouwen gebruikt worden om te voldoen aan de verplichting, vermeld in artikel 9.2.10/2.
In afwijking van het eerste lid vervalt de geldigheid van het energieprestatiecertificaat voor publieke gebouwen als er een energieprestatiecertificaat voor niet-residentiële gebouwen of een energieprestatiecertificaat kleine niet-residentiële gebouwen opgemaakt wordt.
Als de metingen voor de opmaak van het energieprestatiecertificaat publieke gebouwen opgestart zijn voor 1 januari 2023, mag het EPC publieke gebouwen door de energiedeskundige uiterlijk op 1 februari 2024 ingediend worden en kan de gebruiker het EPC publieke gebouwen gebruiken onder de voorwaarden, vermeld in het eerste en tweede lid, om te voldoen aan de verplichting, vermeld in artikel 9.2.10/2.
```

### flemish-energy-decree-2010 p-94a8f039c69a392a7051b3ca (context by lk-2df7698c)

```text
§ 1. Onder de voorwaarden, vermeld in dit artikel, kunnen schulden kwijtgescholden worden die het OCMW heeft ten aanzien van het Vlaamse Gewest in het kader van de toekenning van steun voor energetische renovatieprojecten van noodkoopwoningen, nadat een noodkoper in gebreke is gebleven bij de terugbetaling van een noodkooplening.
De kwijtschelding wordt beperkt tot het bedrag van de onbetaalde hoofdsom van de noodkooplening waarvoor de noodkoper in gebreke blijft, verminderd met een franchise van 750 euro per individuele lening die ten laste blijft van het OCMW.
De kwijtschelding kan alleen worden ingeroepen nadat het OCMW de lening aan de noodkoper heeft opgezegd overeenkomstig de bepalingen die zijn opgenomen in de leningsovereenkomst die is afgesloten tussen het OCMW en de noodkoper, en nadat het OCMW aanspraak heeft gemaakt op de realisatie van de gestelde zakelijke en persoonlijke zekerheden.
Als een kwijtschelding is verleend, worden alle bedragen die het OCMW ontvangt van de noodkoper die in gebreke blijft, onmiddellijk overgemaakt aan het Vlaamse Gewest. Daarbij kunnen eventuele gerechtskosten die met de verdere invordering gepaard gaan, in mindering worden gebracht.
Als de kwijtschelding volledig of gedeeltelijk wordt geweigerd door een fout of nalatigheid van het OCMW, ongeacht enig opzet daartoe, wordt de uitstaande schuld ten aanzien van het Vlaamse Gewest en voor het bedrag dat niet kwijtgescholden wordt, door het OCMW afgelost. Het VEKA kan daarvoor de modaliteiten bepalen.
```

### flemish-energy-decree-2010 p-cb76970b21dc5f7671a448be (context by lk-2e6d23f4)

```text
Voor elke zelfopwekkingsinstallatie stelt de producent jaarlijks vóór 1 april de technische kenmerken van de installatie, het brandstofverbruik per type brandstof en de bruto- en netto-elektriciteitsproductie tijdens het voorgaande kalenderjaar ter beschikking van het VEKA, alsook het opgestelde elektrisch vermogen en de sector waartoe de producent behoort op 31 december van het voorgaande kalenderjaar. De minister bepaalt de technische kenmerken van de installaties waarover gegevens verstrekt moeten worden.
```

### flemish-energy-decree-2010 p-518de460682002824554ad79 (context by lk-3342228a)

```text
§ 3. De cataloguswaarde wordt voor de toepassing van de premieregeling voor een bepaald model van zero-emissievoertuig door het VEKA per kalenderjaar eenmaal vastgesteld en blijft tot de vaststelling ervan bij het volgende kalenderjaar van kracht.
Het VEKA stelt in het kader van de premieregeling op zijn website een lijst van die cataloguswaarden van categorie M1 en N1 ter beschikking, en past de samenstelling van de voertuigen op die lijst op basis van de best beschikbare gegevens op regelmatige wijze aan.
Indien voor een bepaald model van zero-emissievoertuig nog geen cataloguswaarde bekend is, dan geldt zolang in afwijking van paragraaf 2 voor de bepaling van de premiehoogte de aankoopprijs in nieuwe staat bij verkoop aan een particulier, exclusief opties en inclusief werkelijk betaalde belasting over de toegevoegde waarde, zonder rekening te houden met enige korting, vermindering, rabat of restorno. Indien het voertuig zonder batterij wordt verkocht, maar deze batterij wordt gehuurd of geleased, dan wordt bij de cataloguswaarde standaard de huurprijs van de batterij, inclusief btw, voor een periode van 36 maanden gerekend.
```

