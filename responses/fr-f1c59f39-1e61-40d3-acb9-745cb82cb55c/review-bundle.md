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

## lk-b2a74146-17c5-4711-908f-3c782f02af8d

- inputSha256: `8341c00c51f86ffff03dcc0aeeb32f967870344764e7b553e018b73d930101b0`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-5ab220046569b68baec21c40 (context), flemish-energy-decree-2009/p-0dd8b0c7c5e81b22011767ca (cited), flemish-energy-decree-2009/p-fe25fae5f847acfd06b32048 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b2a74146-17c5-4711-908f-3c782f02af8d","kind":"obligation","title":"EPB reporter advice when proposed measures do not comply","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-0dd8b0c7c5e81b22011767ca","versionId":"1312298","versionStart":"2017-03-30","quote":"Als de berekening aantoont dat het ontworpen gebouw niet zal voldoen aan de EPB-eisen, signaleert de verslaggever dat aan de aangifteplichtige en aan de architect. De verslaggever geeft hen één schriftelijk niet-bindend advies over hoe ze kunnen voldoen aan de EPB-eisen. Hij toont aan welke punten kunnen worden bijgestuurd en bakent de probleemzones af."}],"actor":{"text":"EPB reporter","evidenceIds":["e1"]},"action":{"text":"Notify the declarant and architect, provide one written nonbinding compliance recommendation, identify possible adjustments and delineate problem areas.","evidenceIds":["e1"]},"conditions":[{"text":"The calculation indicates the designed building will not meet EPB requirements.","evidenceIds":["e1"]}],"quantities":[{"text":"One written nonbinding recommendation.","evidenceIds":["e1"]}],"limitations":["Article 11.1.6/1 §2: the declarant makes the final decision with the architect's input; advice does not certify compliance.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-b3229538-bdce-4902-8d81-5beb942f6eac

- inputSha256: `36b95f39c6301121abc4fd0ff96d9a3fcb6d6bbd379dd96c2c1836e42e7e3111`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-c89832f7c509987c68c51daa (context), flemish-energy-decree-2009/p-f760941ee08764781a375518 (cited), flemish-energy-decree-2009/p-6744c877c597dc6bc96f64bd (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b3229538-bdce-4902-8d81-5beb942f6eac","kind":"obligation","title":"Provision of information and records for energy levy control","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-f760941ee08764781a375518","versionId":"1311454","versionStart":"2017-04-01","quote":"De Vlaamse Regering wijst de personeelsleden aan die belast zijn met de controle en het onderzoek in verband met de toepassing van de heffing, bedoeld in titel XIV. Die personeelsleden zijn van rechtswege gemachtigd om bij de heffingsplichtigen en bij derden inlichtingen te nemen, gegevens op te zoeken en te verzamelen die kunnen leiden tot de juiste heffing ten laste van de heffingsplichtige. De heffingsplichtige of elke derde die over de gevraagde gegevens beschikt, is verplicht die inlichtingen te verstrekken op eenvoudig verzoek van de personeelsleden."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-f760941ee08764781a375518","versionId":"1311454","versionStart":"2017-04-01","quote":"De personeelsleden zijn van rechtswege gemachtigd om bij de heffingsplichtige en bij derden alle boeken, stukken of registers op te vragen en in te kijken die kunnen leiden tot de juiste heffing ten laste van de heffingsplichtige. De heffingsplichtige of elke derde die over de gevraagde boeken, stukken of registers beschikt, is verplicht die voor te leggen op ieder verzoek van de personeelsleden. De personeelsleden kunnen de boeken, stukken of registers ter plaatse inkijken of meenemen tegen afgifte van een ontvangstbewijs."}],"actor":{"text":"Levy payer or third party holding requested information or records","evidenceIds":["e1","e2"]},"action":{"text":"Provide requested information and present relevant books, documents and registers to designated levy-control staff; staff may inspect on site or take records against a receipt.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Request by designated staff for correct assessment of title XIV levy.","evidenceIds":["e1","e2"]}],"limitations":["Article 13.1.6. Verify authority, scope, confidentiality and data protection; no independent disclosure right for private parties.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-b339729e-9222-453d-846b-f45a1b137bf7

- inputSha256: `953a062b7c019b0af84c5b6e9f0180dc28271d6a200ec696553f3d29fc468cf7`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-cd185837030704499e34e8b1 (context), flemish-energy-decree-2009/p-d26dc74c191f2035015c0878 (cited), flemish-energy-decree-2009/p-2a310ef4147487245e428703 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b339729e-9222-453d-846b-f45a1b137bf7","kind":"financial","title":"Costs of failure to notify decentralised generation installation","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-d26dc74c191f2035015c0878","versionId":"1507387","versionStart":"2025-01-01","quote":"De kosten die de netbeheerder en de warmte- of koudenetbeheerders heeft gemaakt om de energiefraude, vermeld in artikel 1.1.3, 40° /1, a), b), c), d) en g), ongedaan te maken, de kosten van de afsluiting, bedoeld in voorgaand lid, de regularisatie van de aansluiting of van de meetinstallatie, de heraansluiting, het onrechtmatig verkregen voordeel, de kosten voor het onrechtmatig verkregen voordeel en de interesten zijn ten laste van de betreffende netgebruiker, warmte- of koudenetgebruiker. Kosten die betrekking hebben op het niet nakomen van de meldingsplicht voor decentrale productie-installaties ≤ 10 kVA zoals vermeld in het aansluitingsreglement zijn pas ten laste van de betreffende netgebruiker vanaf het verstrijken van een termijn van drie maanden na de keuringsdatum van de installatie waarbinnen de vereiste melding niet heeft plaatsgevonden. De netbeheerder of warmte- of koudenetbeheerder of hun gemandateerde vorderen de voormelde kosten en ook het onrechtmatig verkregen voordeel en de interesten rechtstreeks in bij de netgebruiker of de warmte- of koudenetgebruiker."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-d26dc74c191f2035015c0878","versionId":"1507387","versionStart":"2025-01-01","quote":"In afwijking van het derde lid, vordert de leverancier het onrechtmatig bekomen voordeel dat werd bekomen ten gevolge van het niet nakomen van de meldingsplicht voor decentrale productie-installaties ≤ 10 kVA zoals vermeld in het aansluitingsreglement terug bij de netgebruiker als de melding heeft plaatsgevonden voor het verstrijken van een termijn van drie maanden na de keuringsdatum van de installatie."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-d26dc74c191f2035015c0878","versionId":"1507387","versionStart":"2025-01-01","quote":"De Vlaamse Regering kan, na advies van de Vlaamse Nutsregulator, richtlijnen uitvaardigen voor de wijze waarop de hoeveelheid onrechtmatig verkregen voordeel kan worden berekend."}],"actor":{"text":"Network user, network operator or supplier as specified","evidenceIds":["e1","e2","e3"]},"action":{"text":"Allocate costs for failure to comply with the connection-regulation reporting obligation only after the stated three-month period expires without required notice; supplier recovers unlawfully obtained advantage if notice was made before expiry.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Decentralised production installation of at most 10 kVA subject to the notification requirement in connection regulations.","evidenceIds":["e1","e2","e3"]}],"exceptions":[{"text":"Early notification does not necessarily eliminate recovery of unlawfully obtained advantage.","evidenceIds":["e1","e2","e3"]}],"timing":[{"text":"Three months after inspection date; distinguish notification before and after expiry.","evidenceIds":["e1","e2","e3"]}],"quantities":[{"text":"Maximum 10 kVA.","evidenceIds":["e1","e2","e3"]}],"limitations":["Article 5.1.2 third to fifth paragraphs. Verify current connection regulations and separate cost categories; not an exemption from reporting.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-b4597a03-85f4-4a1f-99e5-d48725186264

- inputSha256: `fc892abd03c88258952f908b56277f85a24ecfbe165ba765b78751a6999021b3`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-eb020533096177daaadc3140 (context), flemish-energy-decree-2009/p-7aa588bc5ffbf8b49bffbcea (cited), flemish-energy-decree-2009/p-35aa759fca39a15e48f17e38 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b4597a03-85f4-4a1f-99e5-d48725186264","kind":"deadline","title":"Flemish energy database retention and identifier exception","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-7aa588bc5ffbf8b49bffbcea","versionId":"1540864","versionStart":"2026-03-21","quote":"§ 4. Met het oog op de wetenschappelijke en statistische verwerking ervan worden de gegevens gedurende een periode van vijftig jaar bewaard. Na die periode worden de persoonsgegevens geanonimiseerd."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-7aa588bc5ffbf8b49bffbcea","versionId":"1540864","versionStart":"2026-03-21","quote":"In afwijking van het eerste lid wordt het rijksregisternummer of het BIS-nummer, vermeld in paragraaf 1, eerste lid, niet langer bewaard dan noodzakelijk voor de uitvoering en afwerking van de taken waarvoor het werd verzameld en verwerkt."}],"actor":{"text":"VEKA as controller for the statutory energy use and generation database.","evidenceIds":["e1"]},"action":{"text":"Article 12.5.1(4) specifies fifty years' retention for scientific and statistical processing, then anonymisation of personal data. National register or BIS numbers must not be kept longer than necessary for completion of the tasks for which they were collected.","evidenceIds":["e1","e2"]},"limitations":["P1-011 package rq-488c35400f00d975c1a4601850509aad. Archived Codex version identifiers preserved; verify authentic current text and commencement, including 1 September 2026 for article 11.2/2.1.","Not a general fifty-year personal-data retention rule for Flie or construction firms. Check other statutory derogations, purpose and identifier minimisation.","Independent review required. No executable rule; empty collections do not imply absence."]}
```

## lk-b4a25a39-f4ac-4f36-b245-73a03ecce3e1

- inputSha256: `fd41b6cdf55b06a59fbf58541a046ebc572f14b70c6f6e384f9655003c9481c9`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-bcac16dd30d64c7b461160b9 (context), flemish-energy-decree-2009/p-e76a59148df89d5c3826137c (cited), flemish-energy-decree-2009/p-aa72138201df27a64d741adc (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b4a25a39-f4ac-4f36-b245-73a03ecce3e1","kind":"deadline","title":"Claim and payment deadlines for prolonged outage compensation","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-e76a59148df89d5c3826137c","versionId":"1540832","versionStart":"2026-03-21","quote":"§ 3. De netgebruiker dient de aanvraag voor de vergoeding in bij de distributienetbeheerder, op straffe van onontvankelijkheid binnen dertig dagen die volgen op de langdurige onderbreking. Binnen zestig dagen die volgen op de indiening van de aanvraag, wordt de vergoeding door de distributienetbeheerder betaald als de aanvraag gegrond is."}],"actor":{"text":"Network user and distribution network operator","evidenceIds":["e1"]},"action":{"text":"Submit compensation claim to the distribution network operator within statutory period; operator pays within stated period if claim is well founded.","evidenceIds":["e1"]},"conditions":[{"text":"Qualifying prolonged interruption under article 4.1.11/5; qualification and exemptions require separate verification.","evidenceIds":["e1"]}],"exceptions":[{"text":"Late claim is inadmissible.","evidenceIds":["e1"]}],"timing":[{"text":"Claim within 30 days following prolonged interruption; payment within 60 days following claim submission if well founded.","evidenceIds":["e1"]}],"limitations":["Article 4.1.11/5 §3. Only this assigned passage is cited; verify paragraphs 1–2, applicable amount, indexation and technical-regulation exceptions.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-b87969ce-4bfc-4ed1-8c1f-5813354d49b1

- inputSha256: `b5e33405fa8d4b235f6bd25300bee2827407f8099b6c9dfc252e4c192840d7e2`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-5ab220046569b68baec21c40 (context), flemish-energy-decree-2009/p-0dd8b0c7c5e81b22011767ca (cited), flemish-energy-decree-2009/p-fe25fae5f847acfd06b32048 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b87969ce-4bfc-4ed1-8c1f-5813354d49b1","kind":"obligation","title":"Architect and technical designer supply EPB inputs","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-0dd8b0c7c5e81b22011767ca","versionId":"1312298","versionStart":"2017-03-30","quote":"De verslaggever maakt de berekening op basis van de materialen en de keuzes die door de architect en de ontwerper van de technische bouwsystemen zijn gemaakt om aan de EPB-eisen te voldoen. De architect en de ontwerper van de technische bouwsystemen zijn ertoe gehouden die gegevens ter beschikking te stellen van de aangifteplichtige en de verslaggever."}],"actor":{"text":"Architect and technical building systems designer.","evidenceIds":["e1"]},"action":{"text":"Make material and design-choice data used in the EPB calculation available to the declarant and reporter.","evidenceIds":["e1"]},"limitations":["Article 11.1.6/1 §2; the text does not specify a data exchange format.","Archived source wording only. Verify authentic publication, later amendments, effective dates, related provisions and actual applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-b9ab44fa-4a51-4b0d-9790-adfd8ae4279a

- inputSha256: `38f499176c574f85d2179b685603ef1ef8ee6044c2cb7779b4bc6cd871865f8e`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-29b0d3c668ddc8c562597b08 (context), flemish-energy-decree-2009/p-3a5dd6497585204cfd8687e7 (cited), flemish-energy-decree-2009/p-74bb3e2d66fbee3a79abea19 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b9ab44fa-4a51-4b0d-9790-adfd8ae4279a","kind":"financial","title":"Combined regional and municipal EPB sanctions","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-3a5dd6497585204cfd8687e7","versionId":"1490038","versionStart":"2023-12-17","quote":"§ 2. In afwijking van § 1 zal het VEKA indien uit de EPB-aangifte blijkt dat zowel aan de EPB-eisen, vermeld in artikel 11.1.1, § 1, als de EPB-eisen, vermeld in § 1/1, niet is voldaan, de sancties, vermeld in § 1, eerste lid, 1°, wat betreft het K-peil, en § 1, eerste lid, 2° en 15°, enkel opleggen wanneer de gemeente niet binnen één jaar na het indienen van de EPB-aangifte is overgegaan tot het sanctioneren van de aangifteplichtige op grond van artikel 13.6.1, § 1. Deze sanctie wordt door het VEKA vermeerderd met de sanctie, vermeld in artikel 13.6.1, § 1, eerste lid. De maximale boete bedraagt 25 euro per m3 nieuw gecreëerd beschermd volume."}],"actor":{"text":"VEKA and municipality","evidenceIds":["e1"]},"action":{"text":"Where both regional and additional municipal EPB requirements are unmet, VEKA imposes specified sanctions only if municipality has not sanctioned declarant under article 13.6.1 §1 within one year; VEKA adds specified municipal sanction.","evidenceIds":["e1"]},"conditions":[{"text":"Both sets of EPB requirements not met according to EPB declaration; specified sanctions under article 13.4.6 §2.","evidenceIds":["e1"]}],"timing":[{"text":"One year after EPB declaration for municipal sanction condition.","evidenceIds":["e1"]}],"quantities":[{"text":"Maximum fine EUR 25 per cubic metre of newly created protected volume.","evidenceIds":["e1"]}],"limitations":["Article 13.4.6 §2. Verify all referenced sanction categories and calculation; not a universal EPB fine cap.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-bef28461-6110-44bb-8e48-ac38a28beea2

- inputSha256: `61cdf4d688720364988f558991a49810d2c010ebf7b3c48c3d910a7f0084c602`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-70cbff03ee4356d3001f642d (context), flemish-energy-decree-2009/p-a59fa9b37008724f03ca598a (cited), flemish-energy-decree-2009/p-03db8e089df0b72a85c6dd32 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bef28461-6110-44bb-8e48-ac38a28beea2","kind":"obligation","title":"Cooperation with VEKA energy support compliance controls","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-a59fa9b37008724f03ca598a","versionId":"1462766","versionStart":"2023-01-08","quote":"De personeelsleden van het VEKA zijn bevoegd voor de controle op de naleving van de voorwaarden en de verplichtingen die opgelegd zijn op basis van artikelen 7.1.1, 7.1.2, 7.1.4/1, 7.1/1.1, 7.6.1, 7.6.2, 7.7.1 en 7.7.2 en titel VIII van dit decreet en de uitvoeringsbesluiten ervan en voor het opleggen van de administratieve geldboetes."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-a59fa9b37008724f03ca598a","versionId":"1462766","versionStart":"2023-01-08","quote":"De personeelsleden van het VEKA kunnen daartoe aan de betrokkenen alle gegevens en inlichtingen vragen die nodig zijn voor de uitoefening van hun taken. De betrokkene aan wie een vraag is gericht om gegevens en inlichtingen te verstrekken, moet binnen de door de bevoegde personeelsleden bepaalde redelijke termijn alle medewerking verlenen."}],"actor":{"text":"Person receiving a request from competent VEKA staff","evidenceIds":["e1","e2"]},"action":{"text":"Provide all cooperation with requests for necessary data and information within reasonable period set by competent staff.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Control of listed energy provisions or title VIII and implementing provisions.","evidenceIds":["e1","e2"]}],"timing":[{"text":"Reasonable period determined by competent staff.","evidenceIds":["e1","e2"]}],"limitations":["Article 13.1.3. Verify cited scope and authority; no universal fixed response period.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-bf47cf8c-d3d9-4bab-9b25-89d17fc1c729

- inputSha256: `92559ba9503fa886fa64ddd41eeb262fa9dd2dd5c4b013e55cb7795d318741df`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-ee9fc4812325e08dc7241f7a (context), flemish-energy-decree-2009/p-3d8f30a5d798ef5271921ad0 (cited), flemish-energy-decree-2009/p-da7b2b1d538e7eaf6bd0d364 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bf47cf8c-d3d9-4bab-9b25-89d17fc1c729","kind":"obligation","title":"Promoter-builder EPB declaration responsibility and transfer","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-3d8f30a5d798ef5271921ad0","versionId":"1462758","versionStart":"2023-04-01","quote":"In afwijking van paragraaf 1 is bij een overeenkomst tussen een promotor-bouwheer en een natuurlijke persoon of een rechtspersoon, en die tot doel heeft een gebouw te verkopen, te bouwen of te verbouwen, de promotor-bouwheer altijd de aangifteplichtige, tenzij aan de volgende drie voorwaarden is voldaan:"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-3d8f30a5d798ef5271921ad0","versionId":"1462758","versionStart":"2023-04-01","quote":"1° in de authentieke akte wordt vermeld dat de aangifteplicht wordt overgedragen en aan wie;"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-3d8f30a5d798ef5271921ad0","versionId":"1462758","versionStart":"2023-04-01","quote":"2° bij de authentieke akte wordt een tussentijds verslag overgedragen dat opgemaakt is door de verslaggever die door de promotor-bouwheer is aangesteld, en dat is ondertekend door de verslaggever, de promotor-bouwheer en de nieuwe aangifteplichtige."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-3d8f30a5d798ef5271921ad0","versionId":"1462758","versionStart":"2023-04-01","quote":"3° de promotor-bouwheer stelt na de beëindiging van de werken de nodige gegevens van de door hem of in zijn opdracht uitgevoerde werken, ter beschikking van de aangifteplichtige met het oog op het opstellen van de definitieve EPB-aangifte."}],"actor":{"text":"Promoter-builder in a contract to sell, build or renovate a building.","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Remains EPB declarant unless all three transfer conditions are satisfied.","evidenceIds":["e1","e2","e3","e4"]},"exceptions":[{"text":"All three conditions: authentic deed identifies transfer and transferee; interim report drawn up by appointed reporter is transferred with the deed and signed by reporter, promoter-builder and new declarant; after completion promoter-builder provides data for the final EPB declaration.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Article 11.1.9 §2; interim report must also enumerate completed/required EPB measures and responsible parties; verify full report form and Housing Construction Act applicability.","Archived source wording only. Verify authentic publication, later amendments, effective dates, related provisions and actual applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-c2aa8b65-c10e-4897-920d-812c06035795

- inputSha256: `644c50fa9416913223657f19ea4d7528574640a57a7ecda03a20ec06e830ef31`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-f8e4841e26f61d692e7076e2 (context), flemish-energy-decree-2009/p-8d7f090abb031386d317df53 (cited), flemish-energy-decree-2009/p-e15c65576398bd03640e220e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c2aa8b65-c10e-4897-920d-812c06035795","kind":"financial","title":"Flemish EPC-related statutory notification default","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-8d7f090abb031386d317df53","versionId":"1540887","versionStart":"2026-03-21","quote":"Als het VEKA vaststelt dat de meldingen, vermeld in artikel 11.2.1, niet zijn uitgevoerd, maant het VEKA de rechtspersoon die die meldingsplicht heeft, aan om binnen een vastgestelde termijn die meldingsplicht na te leven."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-8d7f090abb031386d317df53","versionId":"1540887","versionStart":"2026-03-21","quote":"Als de rechtspersoon die die meldingsplicht heeft, in gebreke blijft en de termijn die het VEKA heeft vastgesteld, vermeld in het eerste lid, verstreken is, legt het VEKA, in afwijking van artikel 13.4.11, §1, 3°, de rechtspersoon die die meldingsplicht heeft, een administratieve geldboete op in de vorm van een dwangsom. Die dwangsom bedraagt 100 euro per dag dat de vastgestelde termijn, vermeld in het eerste lid, wordt overschreden."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-8d7f090abb031386d317df53","versionId":"1540887","versionStart":"2026-03-21","quote":"De procedure, vermeld in artikel 13.4.8, is van overeenkomstige toepassing."}],"actor":{"text":"Legal person subject to the notification duty referenced in article 11.2.1.","evidenceIds":["e1"]},"action":{"text":"Article 13.4.18 requires VEKA notice to comply within a set period; continued default after that period results in EUR 100/day coercive payment, derogating from the specified article 13.4.11 provision. Article 13.4.8 procedure applies by analogy.","evidenceIds":["e1","e2","e3"]},"limitations":["P1-011 package rq-fa5b756d52c7318f0a36359912d42929. Archived Codex versions beginning 21 March 2026; verify authentic current text and commencement.","Identify the exact underlying notification obligation and liable entity. Do not infer this applies to every EPC holder.","Independent review required. No executable rule; empty collections do not imply absence."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-energy-decree-2009 p-5ab220046569b68baec21c40 (context by lk-b2a74146-17c5-4711-908f-3c782f02af8d, lk-b87969ce-4bfc-4ed1-8c1f-5813354d49b1)

```text
§ 1. Voor werken en handelingen aan gebouwen waarvoor met toepassing van artikel 11.1.1, § 1, EPB-eisen gelden, stelt de aangifteplichtige voor de aanvang van de werken en handelingen een verslaggever aan.
Die verslaggever vervult zijn opdracht onafhankelijk, objectief en neutraal ten aanzien van de aangifteplichtige. Tijdens het contact met de aangifteplichtige onthoudt hij zich ervan commerciële voorstellen te doen met betrekking tot energieleveringen aan het gebouw of met betrekking tot de te realiseren maatregelen om te voldoen aan de EPB-eisen. De functie van verslaggever is onverenigbaar met het beroep van aannemer. Ieder mandaat, iedere functie of activiteit, al dan niet bezoldigd, in dienst van een aannemingsbedrijf is dan ook verboden. De verslaggever mag de als onverenigbaar aangemerkte handelingen niet rechtstreeks en evenmin onrechtstreeks of met een tussenpersoon verrichten.
```

### flemish-energy-decree-2009 p-0dd8b0c7c5e81b22011767ca (cited by lk-b2a74146-17c5-4711-908f-3c782f02af8d, lk-b87969ce-4bfc-4ed1-8c1f-5813354d49b1)

```text
§ 2. Voorafgaand aan de start van de werken dient de verslaggever een berekening te maken met de maatregelen die door de architect en in voorkomend geval, de ontwerper van technische bouwsystemen zijn genomen om de EPB-eisen te halen. De verslaggever maakt de berekening op basis van de materialen en de keuzes die door de architect en de ontwerper van de technische bouwsystemen zijn gemaakt om aan de EPB-eisen te voldoen. De architect en de ontwerper van de technische bouwsystemen zijn ertoe gehouden die gegevens ter beschikking te stellen van de aangifteplichtige en de verslaggever.
Als de berekening aantoont dat het ontworpen gebouw niet zal voldoen aan de EPB-eisen, signaleert de verslaggever dat aan de aangifteplichtige en aan de architect. De verslaggever geeft hen één schriftelijk niet-bindend advies over hoe ze kunnen voldoen aan de EPB-eisen. Hij toont aan welke punten kunnen worden bijgestuurd en bakent de probleemzones af. De aangifteplichtige neemt mede op voorstel van de architect, de uiteindelijke beslissing over de maatregelen om te voldoen aan de EPB-eisen en de eventuele noodzakelijke bijsturingen.
```

### flemish-energy-decree-2009 p-fe25fae5f847acfd06b32048 (context by lk-b2a74146-17c5-4711-908f-3c782f02af8d, lk-b87969ce-4bfc-4ed1-8c1f-5813354d49b1)

```text
§ 3. In het kader van de toewijzingsprocedure van een aannemingsopdracht bezorgt de opdrachtgever of de architect aan de gecontracteerde aannemers de beschikbare gegevens over het behalen van de EPB-eisen.
```

### flemish-energy-decree-2009 p-c89832f7c509987c68c51daa (context by lk-b3229538-bdce-4902-8d81-5beb942f6eac)

```text
§ 3. Bij het uitvoeren van hun toezichtstaak kunnen de personeelsleden, vermeld in paragraaf 1, ter plaatse inzage vorderen en een kosteloze kopie maken en meenemen van alle daarvoor noodzakelijke zakelijke documenten en andere zakelijke informatiedragers. Zij kunnen zich daarbij laten bijstaan door personen die zij daartoe hebben aangewezen op grond van hun deskundigheid. Om alle nodige vaststellingen te verrichten, hebben de genoemde personeelsleden toegang tot de terreinen en de gebouwen. De personeelsleden, vermeld in paragraaf 1, kunnen bijstand vorderen van de politie bij de uitoefening van hun toezichtstaak. Ze kunnen eveneens monsters nemen en vaststellingen doen met audiovisuele middelen.
Tot de bewoonde gebouwen hebben ze echter alleen toegang als ze aan een van de volgende voorwaarden voldoen:
1° ze hebben de voorafgaande en schriftelijke toestemming van de bewoner gekregen;
2° ze werden ertoe voorafgaandelijk en schriftelijk gemachtigd door de politierechter. In dat geval hebben de genoemde personeelsleden alleen toegang tussen vijf uur 's morgens en eenentwintig uur 's avonds.
```

### flemish-energy-decree-2009 p-f760941ee08764781a375518 (cited by lk-b3229538-bdce-4902-8d81-5beb942f6eac)

```text
De Vlaamse Regering wijst de personeelsleden aan die belast zijn met de controle en het onderzoek in verband met de toepassing van de heffing, bedoeld in titel XIV. Die personeelsleden zijn van rechtswege gemachtigd om bij de heffingsplichtigen en bij derden inlichtingen te nemen, gegevens op te zoeken en te verzamelen die kunnen leiden tot de juiste heffing ten laste van de heffingsplichtige. De heffingsplichtige of elke derde die over de gevraagde gegevens beschikt, is verplicht die inlichtingen te verstrekken op eenvoudig verzoek van de personeelsleden.
De personeelsleden zijn van rechtswege gemachtigd om bij de heffingsplichtige en bij derden alle boeken, stukken of registers op te vragen en in te kijken die kunnen leiden tot de juiste heffing ten laste van de heffingsplichtige. De heffingsplichtige of elke derde die over de gevraagde boeken, stukken of registers beschikt, is verplicht die voor te leggen op ieder verzoek van de personeelsleden. De personeelsleden kunnen de boeken, stukken of registers ter plaatse inkijken of meenemen tegen afgifte van een ontvangstbewijs.
De personeelsleden hebben toegang, na voorlegging van hun legitimatiebewijs en met een voorafgaande rechterlijke machtiging van de politierechtbank, tot de bedrijfslokalen van de heffingsplichtige om vaststellingen te kunnen doen die kunnen leiden tot de juiste heffing ten laste van de heffingsplichtige.
Alle inlichtingen, stukken, processen-verbaal, of akten die de personeelsleden in de uitoefening van hun functie ontdekken of krijgen, rechtstreeks of door tussenkomst van een bestuursdienst van de Staat, met inbegrip van de parketten en de griffies van de hoven en de rechtbanken, de administraties van de gemeenschappen en gewesten, de provincies en de gemeenten en de organen en de instellingen van openbaar nut, kunnen door het Vlaamse Gewest worden aangewend om de juiste heffing ten laste van de heffingsplichtige vast te stellen.
```

### flemish-energy-decree-2009 p-6744c877c597dc6bc96f64bd (context by lk-b3229538-bdce-4902-8d81-5beb942f6eac)

```text
De Vlaamse Regering kan voorwaarden vastleggen waaraan de opleidingsinstellingen voor de energiedeskundigen, de verslaggevers of de aannemers, vermeld in artikel 10.1.5, dienen te voldoen. De Vlaamse Regering kan ook voorwaarden vastleggen waaraan de lesgevers van een opleidingsinstelling moeten voldoen.
De Vlaamse Regering kan de procedure voor de erkenning van de opleidingsinstellingen en de procedure en voorwaarden voor de schorsing en intrekking van die erkenning vastleggen. De Vlaamse Regering kan ook kwaliteitseisen vastleggen voor de opleiding en de lesgevers en wijst de instantie aan die belast is met de controle op hun werkzaamheden.
De Vlaamse Regering kan tevens de inhoud van de door de erkende opleidingsinstellingen aan de energiedeskundigen, de verslaggevers en de aannemers te verstrekken opleidingen bepalen.
```

### flemish-energy-decree-2009 p-cd185837030704499e34e8b1 (context by lk-b339729e-9222-453d-846b-f45a1b137bf7)

```text
Partijen die een klacht hebben over de verplichtingen van een warmte- of koudenetbeheerder op grond van titel IV/1, V, VI en VII, hoofdstuk I tot en met IV, van dit decreet of de uitvoeringsbepalingen ervan, kunnen het geschil schriftelijk ter beslechting voorleggen aan de Vlaamse Nutsregulator.
De Vlaamse Nutsregulator beslecht het geschil met een gemotiveerde, bindende beslissing binnen twee maanden na ontvangst van de klacht. Die periode kan met twee maanden worden verlengd als de Vlaamse Nutsregulator aanvullende informatie vraagt. Een nieuwe verlenging van die termijn is mogelijk voor zover de klager daarmee akkoord gaat.
De beslissing wordt genomen na de betrokken partijen te hebben gehoord. De Vlaamse Nutsregulator kan overgaan of doen overgaan tot alle nuttige onderzoeken en kan, als dat nodig is, deskundigen aanwijzen en getuigen horen. Hij kan bewarende maatregelen opleggen in dringende gevallen. De beslissing kan al of niet een terugbetaling of vergoeding inhouden.
```

### flemish-energy-decree-2009 p-d26dc74c191f2035015c0878 (cited by lk-b339729e-9222-453d-846b-f45a1b137bf7)

```text
Onverminderd de bepalingen van artikel 6.1.2 kan de netbeheerder de toevoer van elektriciteit of aardgas afsluiten met het oog op een regularisatie van het net, de aansluiting of van de meetinstallatie door de netgebruiker als er energiefraude door de netgebruiker als vermeld in artikel 1.1.3, 40° /1, a), b), c), d) en g), wordt vastgesteld, na het volgen van een procedure die door de Vlaamse Regering wordt bepaald.
Met behoud van de toepassing van de bepalingen van artikel 6.2.2 kan de warmte- of koudenetbeheerder de toevoer van thermische energie afsluiten met het oog op een regularisatie van de aansluiting of van de meetinstallatie door de warmte- of koudenetgebruiker als er energiefraude door de warmte- of koudenetgebruiker als vermeld in artikel 1.1.3, 40° /1, a), b), c) en d), wordt vastgesteld.
De kosten die de netbeheerder en de warmte- of koudenetbeheerders heeft gemaakt om de energiefraude, vermeld in artikel 1.1.3, 40° /1, a), b), c), d) en g), ongedaan te maken, de kosten van de afsluiting, bedoeld in voorgaand lid, de regularisatie van de aansluiting of van de meetinstallatie, de heraansluiting, het onrechtmatig verkregen voordeel, de kosten voor het onrechtmatig verkregen voordeel en de interesten zijn ten laste van de betreffende netgebruiker, warmte- of koudenetgebruiker. Kosten die betrekking hebben op het niet nakomen van de meldingsplicht voor decentrale productie-installaties ≤ 10 kVA zoals vermeld in het aansluitingsreglement zijn pas ten laste van de betreffende netgebruiker vanaf het verstrijken van een termijn van drie maanden na de keuringsdatum van de installatie waarbinnen de vereiste melding niet heeft plaatsgevonden. De netbeheerder of warmte- of koudenetbeheerder of hun gemandateerde vorderen de voormelde kosten en ook het onrechtmatig verkregen voordeel en de interesten rechtstreeks in bij de netgebruiker of de warmte- of koudenetgebruiker.
In afwijking van het derde lid, vordert de leverancier het onrechtmatig bekomen voordeel dat werd bekomen ten gevolge van het niet nakomen van de meldingsplicht voor decentrale productie-installaties ≤ 10 kVA zoals vermeld in het aansluitingsreglement terug bij de netgebruiker als de melding heeft plaatsgevonden voor het verstrijken van een termijn van drie maanden na de keuringsdatum van de installatie.
De Vlaamse Regering kan, na advies van de Vlaamse Nutsregulator, richtlijnen uitvaardigen voor de wijze waarop de hoeveelheid onrechtmatig verkregen voordeel kan worden berekend.
```

### flemish-energy-decree-2009 p-2a310ef4147487245e428703 (context by lk-b339729e-9222-453d-846b-f45a1b137bf7)

```text
§ 1. Onverminderd de wet van 7 juni 1994 tot wijziging van het koninklijk besluit van 31 mei 1933 betreffende de verklaring te doen in verband met subsidies, vergoedingen en toelagen van elke aard, die geheel of gedeeltelijk ten laste van de Staat zijn, onderneemt de netbeheerder of transmissienetbeheerder met toepassing van dit hoofdstuk voor de uitbetaling van groenestroomcertificaten, warmtekrachtkoppelingscertificaten, vergoedingen en premies die zijn ingesteld ter uitvoering van titel VII en VIII van dit decreet de volgende handelingen:
1° als een vermoeden bestaat dat er energiefraude als vermeld in artikel 1.1.3, 40° /1, e) of f), van dit decreet wordt gepleegd, wordt de uitbetaling tijdelijk opgeschort totdat vastgesteld is of er al dan niet energiefraude is gepleegd;
2° als vaststaat dat er energiefraude als vermeld in artikel 1.1.3, 40° /1, e) of f), van dit decreet, wordt gepleegd of is gepleegd, wordt de uitbetaling definitief stopgezet en wordt de steun teruggevorderd die onterecht is uitgekeerd.
De kosten die de netbeheerder of transmissienetbeheerder heeft gemaakt om de energiefraude, vermeld in artikel 1.1.3, 40° /1, e) of f), van dit decreet, ongedaan te maken, en de kosten van de opschorting, stopzetting of terugvordering, van het onrechtmatig verkregen voordeel en de intresten zijn ten laste van de betreffende netgebruiker. De netbeheerder of zijn gemandateerde zal deze kosten, en ook het onrechtmatig verkregen voordeel en de interesten, rechtstreeks invorderen bij de netgebruiker.
De Vlaamse Regering kan, na advies van de Vlaamse Nutsregulator, richtlijnen uitvaardigen voor de wijze waarop de hoeveelheid onrechtmatig verkregen voordeel kan worden berekend.
```

### flemish-energy-decree-2009 p-eb020533096177daaadc3140 (context by lk-b4597a03-85f4-4a1f-99e5-d48725186264)

```text
§ 3. In afwijking van paragraaf 2 kan het VEKA in het kader van statistische en wetenschappelijke doeleinden geanonimiseerde gegevens uit de databank voor energiegebruik en energieproductie ter beschikking stellen van belanghebbende instanties. Het VEKA bepaalt de voorwaarden voor het gebruik van die gegevens.
```

### flemish-energy-decree-2009 p-7aa588bc5ffbf8b49bffbcea (cited by lk-b4597a03-85f4-4a1f-99e5-d48725186264)

```text
§ 4. Met het oog op de wetenschappelijke en statistische verwerking ervan worden de gegevens gedurende een periode van vijftig jaar bewaard. Na die periode worden de persoonsgegevens geanonimiseerd.
In afwijking van het eerste lid wordt het rijksregisternummer of het BIS-nummer, vermeld in paragraaf 1, eerste lid, niet langer bewaard dan noodzakelijk voor de uitvoering en afwerking van de taken waarvoor het werd verzameld en verwerkt.
```

### flemish-energy-decree-2009 p-35aa759fca39a15e48f17e38 (context by lk-b4597a03-85f4-4a1f-99e5-d48725186264)

```text
§ 5. In het kader van de beleidsvoorbereiding, monitoring, controle en handhaving van de energieprestaties van gebouwen, en het gebruiksvriendelijker maken van elektronische toepassingen, kan het VEKA de gegevens in de databank voor energiegebruik en energieproductie koppelen aan de gebouwenpas en aan de beschikbare gegevens in andere databanken van de Vlaamse of de federale overheid, de netbeheerder of zijn werkmaatschappij en de beheerder van het vervoersnet.
```

### flemish-energy-decree-2009 p-bcac16dd30d64c7b461160b9 (context by lk-b4a25a39-f4ac-4f36-b245-73a03ecce3e1)

```text
§ 2. De vergoedingsplicht, vermeld in paragraaf 1, geldt niet in geval van een onderbreking als gevolg van een noodsituatie of overmacht, zoals omschreven in de technische reglementen.
```

### flemish-energy-decree-2009 p-e76a59148df89d5c3826137c (cited by lk-b4a25a39-f4ac-4f36-b245-73a03ecce3e1)

```text
§ 3. De netgebruiker dient de aanvraag voor de vergoeding in bij de distributienetbeheerder, op straffe van onontvankelijkheid binnen dertig dagen die volgen op de langdurige onderbreking. Binnen zestig dagen die volgen op de indiening van de aanvraag, wordt de vergoeding door de distributienetbeheerder betaald als de aanvraag gegrond is.
```

### flemish-energy-decree-2009 p-aa72138201df27a64d741adc (context by lk-b4a25a39-f4ac-4f36-b245-73a03ecce3e1)

```text
§ 4. De distributienetbeheerder wordt in de rechten van de netgebruiker gesteld ten opzichte van degene die het ontstaan of het aanhouden van de onderbreking veroorzaakte, voor de door hem betaalde vergoeding met toepassing van dit artikel.
De Vlaamse Regering bepaalt, na advies van de Vlaamse Nutsregulator, de voorwaarden en de procedure tot indiening van de aanvraag van de vergoeding.
```

### flemish-energy-decree-2009 p-29b0d3c668ddc8c562597b08 (context by lk-b9ab44fa-4a51-4b0d-9790-adfd8ae4279a)

```text
De maximale boete bedraagt 25 euro per m3 nieuw gecreëerd beschermd volume en 10 euro per m3 beschermd volume dat gerenoveerd wordt of een functiewijziging ondergaat.
```

### flemish-energy-decree-2009 p-3a5dd6497585204cfd8687e7 (cited by lk-b9ab44fa-4a51-4b0d-9790-adfd8ae4279a)

```text
§ 2. In afwijking van § 1 zal het VEKA indien uit de EPB-aangifte blijkt dat zowel aan de EPB-eisen, vermeld in artikel 11.1.1, § 1, als de EPB-eisen, vermeld in § 1/1, niet is voldaan, de sancties, vermeld in § 1, eerste lid, 1°, wat betreft het K-peil, en § 1, eerste lid, 2° en 15°, enkel opleggen wanneer de gemeente niet binnen één jaar na het indienen van de EPB-aangifte is overgegaan tot het sanctioneren van de aangifteplichtige op grond van artikel 13.6.1, § 1. Deze sanctie wordt door het VEKA vermeerderd met de sanctie, vermeld in artikel 13.6.1, § 1, eerste lid. De maximale boete bedraagt 25 euro per m3 nieuw gecreëerd beschermd volume.
```

### flemish-energy-decree-2009 p-74bb3e2d66fbee3a79abea19 (context by lk-b9ab44fa-4a51-4b0d-9790-adfd8ae4279a)

```text
In afwijking van artikel 4.5.1, §2, zevende lid, vervalt de beslissing tot toelating van een directe lijn of een directe leiding die op grond van artikel 4.5.1, §2, is verleend voor de datum van de inwerkingtreding van dit artikel, vijf jaar na de datum van de inwerkingtreding van dit artikel, bij gebrek aan indienststelling van de directe lijn of directe leiding.
```

### flemish-energy-decree-2009 p-70cbff03ee4356d3001f642d (context by lk-bef28461-6110-44bb-8e48-ac38a28beea2)

```text
§ 3. De Vlaamse Regering kan aan de instrumenterende ambtenaar en aan derden verplichtingen opleggen in het kader van de uitvoering van de verplichtingen, vermeld in paragraaf 1, 2 en 2/1 en in artikel 11.2.1.
```

### flemish-energy-decree-2009 p-a59fa9b37008724f03ca598a (cited by lk-bef28461-6110-44bb-8e48-ac38a28beea2)

```text
De personeelsleden van het VEKA zijn bevoegd voor de controle op de naleving van de voorwaarden en de verplichtingen die opgelegd zijn op basis van artikelen 7.1.1, 7.1.2, 7.1.4/1, 7.1/1.1, 7.6.1, 7.6.2, 7.7.1 en 7.7.2 en titel VIII van dit decreet en de uitvoeringsbesluiten ervan en voor het opleggen van de administratieve geldboetes.
De personeelsleden van het VEKA kunnen daartoe aan de betrokkenen alle gegevens en inlichtingen vragen die nodig zijn voor de uitoefening van hun taken. De betrokkene aan wie een vraag is gericht om gegevens en inlichtingen te verstrekken, moet binnen de door de bevoegde personeelsleden bepaalde redelijke termijn alle medewerking verlenen.
```

### flemish-energy-decree-2009 p-03db8e089df0b72a85c6dd32 (context by lk-bef28461-6110-44bb-8e48-ac38a28beea2)

```text
§1. Wanneer het VEKA vaststelt dat de eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen in toepassing van artikel 1.1.3, 113° /2 van dit decreet informatie heeft overgemaakt die door het VEKA werd opgevraagd en die volgens de op dat moment gekende feiten niet consistent of niet in overeenstemming is met de realiteit, en die een correcte bepaling van de startdatum in de weg staat, dan kan het VEKA die eigenaar, of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen, een administratieve geldboete opleggen die minimaal 100 % en maximaal 130 % bedraagt van de onterecht ontvangen steun. De onterecht ontvangen steun wordt berekend als het aantal onterecht toegekende certificaten vermenigvuldigd met de bandingdeler.
Indien voor de productie-installatie waarvoor de inconsistente of foutieve gegevens, vermeld in het eerste lid, aan het VEKA werden verstrekt door het VEKA reeds een bandingfactor werd berekend, dan komt deze bandingfactor te vervallen. In voorkomend geval wordt opnieuw een bandingfactor berekend.
```

### flemish-energy-decree-2009 p-ee9fc4812325e08dc7241f7a (context by lk-bf47cf8c-d3d9-4bab-9b25-89d17fc1c729)

```text
§ 1. Als er voor een gebouw EPB-eisen gelden volgens artikel 11.1.1, § 1, is de houder van de omgevingsvergunning voor stedenbouwkundige handelingen of de meldingsplichtige de aangifteplichtige.
Als een gebouw dat gebouwd moet worden of in aanbouw is, door de aangifteplichtige wordt vervreemd voor een EPB-aangifte is ingediend, of als de omgevingsvergunning voor stedenbouwkundige handelingen door de aangifte- plichtige wordt overgedragen voor een EPB-aangifte is ingediend, wordt respectievelijk de nieuwe eigenaar of de nieuwe houder van de omgevingsvergunning voor stedenbouwkundige handelingen de nieuwe aangifteplichtige als aan de volgende voorwaarden is voldaan:
1° op het moment van de vervreemding of overdacht van de omgevingsvergunning voor stedenbouwkundige handelingen is het gebouw nog niet voorlopig opgeleverd;
2° in de authentieke akte wordt vermeld dat de aangifteplicht wordt overgedragen en aan wie;
3° bij de authentieke akte wordt een tussentijds verslag overgedragen dat opgemaakt is door de verslaggever die door de oorspronkelijke aangifteplichtige is aangesteld, en dat is ondertekend door de verslaggever, de oorspronkelijke aangifteplichtige en de nieuwe aangifteplichtige. In het tussentijdse verslag worden alle maatregelen die uitgevoerd zijn of die uitgevoerd moeten worden om aan de EPB-eisen te voldoen, opgesomd en wordt vermeld wie voor de uitvoering van de verschillende maatregelen instaat;
4° de oorspronkelijke aangifteplichtige stelt de nodige gegevens van werken die door hem of in zijn opdracht zijn uitgevoerd, ter beschikking van de nieuwe aangifteplichtige om de definitieve EPB-aangifte op te stellen.
De Vlaamse Regering kan nadere regels bepalen voor de vaststelling van de vorm en de inhoud van het tussentijdse verslag, vermeld in het tweede lid, 3°.
```

### flemish-energy-decree-2009 p-3d8f30a5d798ef5271921ad0 (cited by lk-bf47cf8c-d3d9-4bab-9b25-89d17fc1c729)

```text
§ 2. In afwijking van paragraaf 1 is bij een overeenkomst tussen een promotor-bouwheer en een natuurlijke persoon of een rechtspersoon, en die tot doel heeft een gebouw te verkopen, te bouwen of te verbouwen, de promotor-bouwheer altijd de aangifteplichtige, tenzij aan de volgende drie voorwaarden is voldaan:
1° in de authentieke akte wordt vermeld dat de aangifteplicht wordt overgedragen en aan wie;
2° bij de authentieke akte wordt een tussentijds verslag overgedragen dat opgemaakt is door de verslaggever die door de promotor-bouwheer is aangesteld, en dat is ondertekend door de verslaggever, de promotor-bouwheer en de nieuwe aangifteplichtige. In het tussentijdse verslag worden alle maatregelen die uitgevoerd zijn of die uitgevoerd moeten worden om aan de EPB-eisen te voldoen, opgesomd en wordt vermeld wie voor de uitvoering van de verschillende maatregelen zal instaan;
3° de promotor-bouwheer stelt na de beëindiging van de werken de nodige gegevens van de door hem of in zijn opdracht uitgevoerde werken, ter beschikking van de aangifteplichtige met het oog op het opstellen van de definitieve EPB-aangifte.
Het eerste lid is ook van toepassing op elke overeenkomst waarbij de Woningbouwwet van toepassing is of contractueel van toepassing is gemaakt.
De Vlaamse Regering kan nadere regels bepalen met betrekking tot de vaststelling van de vorm en de inhoud van het tussentijdse verslag, vermeld in het eerste lid, 2°.
```

### flemish-energy-decree-2009 p-da7b2b1d538e7eaf6bd0d364 (context by lk-bf47cf8c-d3d9-4bab-9b25-89d17fc1c729)

```text
§ 1. De Vlaamse Regering kan de de personen, vermeld in artikel 11.2.1, § 1, eerste lid, verplichten om bij de notariële overdracht in volle eigendom van het gebouw een geldig energieprestatiecertificaat aan de nieuwe eigenaar over te dragen.
```

### flemish-energy-decree-2009 p-f8e4841e26f61d692e7076e2 (context by lk-c2aa8b65-c10e-4897-920d-812c06035795)

```text
§2. De procedure, vermeld in artikel 13.4.8, is van overeenkomstige toepassing.
```

### flemish-energy-decree-2009 p-8d7f090abb031386d317df53 (cited by lk-c2aa8b65-c10e-4897-920d-812c06035795)

```text
Als het VEKA vaststelt dat de meldingen, vermeld in artikel 11.2.1, niet zijn uitgevoerd, maant het VEKA de rechtspersoon die die meldingsplicht heeft, aan om binnen een vastgestelde termijn die meldingsplicht na te leven.
Als de rechtspersoon die die meldingsplicht heeft, in gebreke blijft en de termijn die het VEKA heeft vastgesteld, vermeld in het eerste lid, verstreken is, legt het VEKA, in afwijking van artikel 13.4.11, §1, 3°, de rechtspersoon die die meldingsplicht heeft, een administratieve geldboete op in de vorm van een dwangsom. Die dwangsom bedraagt 100 euro per dag dat de vastgestelde termijn, vermeld in het eerste lid, wordt overschreden.
De procedure, vermeld in artikel 13.4.8, is van overeenkomstige toepassing.
```

### flemish-energy-decree-2009 p-e15c65576398bd03640e220e (context by lk-c2aa8b65-c10e-4897-920d-812c06035795)

```text
§ 1. Bij niet-naleving van de door de Vlaamse Regering in toepassing van artikel 14.2.2 opgelegde eisen inzake de consistentie, volledigheid en accuraatheid van de te rapporteren gegevens, kan de Vlaamse Belastingdienst de toegangshouder een administratieve geldboete opleggen die niet lager is dan 150 euro, en niet hoger dan 20.000 euro.
```

