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
  "seconds": 9.3,
  "detail": "run by the remote factory executor at 386e6cfbd7d488d9e667db32e19089bf75201b00"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.9,
  "detail": "run by the remote factory executor at 386e6cfbd7d488d9e667db32e19089bf75201b00"
 }
]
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

## lk-b37d08a9-eaf7-4ab1-b7d3-561f5247cabc

- inputSha256: `486f1fc9f74c593bba1c8a033a3adac23de0dee68d53471e3ef66f797662d54c`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-4f491d4b55a885f469fe66c2 (context), flemish-energy-decree-2009/p-5eecf350562805ad30a86e1b (cited), flemish-energy-decree-2009/p-a9a31b0952c59888273f8658 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b37d08a9-eaf7-4ab1-b7d3-561f5247cabc","kind":"reference","title":"Delegated energy public-service obligations and data disclosures","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-5eecf350562805ad30a86e1b","versionId":"1507408","versionStart":"2025-01-01","quote":"De Vlaamse Regering kan, na advies van de Vlaamse Nutsregulator, de leveranciers, de transmissienetbeheerder, de beheerder van het vervoersnet en netbeheerders openbaredienst-verplichtingen opleggen inzake programma's ter bevordering van het rationeel energiegebruik en hernieuwbare energiebronnen, minimumnormen inzake rationeel energiegebruik bij hun afnemers en investeringen in kwalitatieve warmtekrachtinstallaties, installaties voor de productie van groene stroom, groenestroomcertificaten of warmtekrachtcertificaten."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-5eecf350562805ad30a86e1b","versionId":"1507408","versionStart":"2025-01-01","quote":"In afwijking van artikel 4.1.10, eerste lid, kan de netbeheerder of zijn werkmaatschappij echter in het kader van de uitvoering van de hun op grond van dit artikel opgelegde openbaredienstverplichtingen en onder de door de Vlaamse Regering vastgestelde voorwaarden, gegevens verstrekken aan personen die daarvoor door de Vlaamse Regering zijn aangewezen. De voormelde gegevens omvatten minstens:"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-5eecf350562805ad30a86e1b","versionId":"1507408","versionStart":"2025-01-01","quote":"1° de identificatie- en contactgegevens van afnemers;"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-5eecf350562805ad30a86e1b","versionId":"1507408","versionStart":"2025-01-01","quote":"2° de EAN-code;"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-5eecf350562805ad30a86e1b","versionId":"1507408","versionStart":"2025-01-01","quote":"3° de categorie van afnemer."}],"actor":{"text":"Flemish Government and specified energy market operators","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"May impose energy-efficiency and renewable-energy public-service obligations on specified suppliers and operators; network operator or operating company may disclose listed customer data to government-designated persons under prescribed conditions for execution of those obligations.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Government advice from regulator for imposition; disclosure only for assigned public-service obligations.","evidenceIds":["e1","e2","e3","e4","e5"]}],"limitations":["Article 7.5.1. assigned blocks 1–5. Verify cross-referenced provisions, actual implementing rules, operative version and actor classification. Historical dates and monetary amounts are not verified current entitlements or sanctions. Delegated authority is not automatic permission.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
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

## lk-b665b45a-a5e1-4db4-b725-83cc051b99d1

- inputSha256: `db2862f72b83251de594c90b259708a58f9b4f9a310efabc901b30ba5a59bea0`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-7d14118ddba6c764bb3b670c (context), flemish-energy-decree-2009/p-91cbd65472e6cb22cbe7bbc8 (cited), flemish-energy-decree-2009/p-c2539e5a19a4f300d06a0927 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b665b45a-a5e1-4db4-b725-83cc051b99d1","kind":"reference","title":"Delegated qualifications and independence of energy experts","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-91cbd65472e6cb22cbe7bbc8","versionId":"1239472","versionStart":"2014-05-06","quote":"In het kader van beleidsmaatregelen voor rationeel energiebeheer, rationeel energiegebruik, hernieuwbare energiebronnen, energieprestaties van gebouwen kan de Vlaamse Regering voorwaarden vastleggen waaraan kandidaat-energiedeskundigen moeten voldoen. Die voorwaarden hebben in ieder geval betrekking op :"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-91cbd65472e6cb22cbe7bbc8","versionId":"1239472","versionStart":"2014-05-06","quote":"1° diploma's en opleiding;"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-91cbd65472e6cb22cbe7bbc8","versionId":"1239472","versionStart":"2014-05-06","quote":"2° beroepskennis en -ervaring;"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-91cbd65472e6cb22cbe7bbc8","versionId":"1239472","versionStart":"2014-05-06","quote":"3° de onafhankelijke wijze van handelen van de energiedeskundige ten aanzien van opdrachtgevers en commerciële belangen."}],"actor":{"text":"Flemish Government","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"May set candidate energy-expert conditions covering diplomas, training, professional knowledge and experience, and independence from clients and commercial interests.","evidenceIds":["e1","e2","e3","e4"]},"limitations":["Article 10.1.1. Verify actual recognition and independence requirements in implementing measures.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-b87969ce-4bfc-4ed1-8c1f-5813354d49b1

- inputSha256: `b5e33405fa8d4b235f6bd25300bee2827407f8099b6c9dfc252e4c192840d7e2`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-5ab220046569b68baec21c40 (context), flemish-energy-decree-2009/p-0dd8b0c7c5e81b22011767ca (cited), flemish-energy-decree-2009/p-fe25fae5f847acfd06b32048 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b87969ce-4bfc-4ed1-8c1f-5813354d49b1","kind":"obligation","title":"Architect and technical designer supply EPB inputs","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-0dd8b0c7c5e81b22011767ca","versionId":"1312298","versionStart":"2017-03-30","quote":"De verslaggever maakt de berekening op basis van de materialen en de keuzes die door de architect en de ontwerper van de technische bouwsystemen zijn gemaakt om aan de EPB-eisen te voldoen. De architect en de ontwerper van de technische bouwsystemen zijn ertoe gehouden die gegevens ter beschikking te stellen van de aangifteplichtige en de verslaggever."}],"actor":{"text":"Architect and technical building systems designer.","evidenceIds":["e1"]},"action":{"text":"Make material and design-choice data used in the EPB calculation available to the declarant and reporter.","evidenceIds":["e1"]},"limitations":["Article 11.1.6/1 §2; the text does not specify a data exchange format.","Archived source wording only. Verify authentic publication, later amendments, effective dates, related provisions and actual applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-b8ef08a9-f45f-49b2-8078-4ed790be0c86

- inputSha256: `cc27ed329f4c1a0de71e4909b72ae804d920cf3be9cd2a4882a197b6b9369b0f`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-419a68aa9df989519b63ec89 (context), flemish-energy-decree-2009/p-20dc8b58fbebd8f1a04494d3 (cited), flemish-energy-decree-2009/p-07f3b6f2a8c3fc3910564b75 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b8ef08a9-f45f-49b2-8078-4ed790be0c86","kind":"prohibition","title":"Restrictions on outsourcing strategic network data management","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-20dc8b58fbebd8f1a04494d3","versionId":"1424805","versionStart":"2021-06-07","quote":"De netbeheerder of zijn werkmaatschappij zorgt met eigen personeel en middelen voor de voorbereiding van de beslissingen over de volgende strategische en vertrouwelijke aangelegenheden voor het databeheer, vermeld in artikel 4.1.8/2:"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-20dc8b58fbebd8f1a04494d3","versionId":"1424805","versionStart":"2021-06-07","quote":"1° het aflezen van de meters en tellers;"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-20dc8b58fbebd8f1a04494d3","versionId":"1424805","versionStart":"2021-06-07","quote":"2° het beheer en de beveiliging van de technische, relationele en meetgegevens."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-20dc8b58fbebd8f1a04494d3","versionId":"1424805","versionStart":"2021-06-07","quote":"De netbeheerder of zijn werkmaatschappij kan geen beroep doen op producenten, invoerders van buitenlands aardgas, leveranciers, tussenpersonen, aanbieders van energiediensten, ESCO's, aggregatoren, dienstverleners van flexibiliteit, evenwichtsverantwoordelijken of ondernemingen die met die ondernemingen verbonden of geassocieerd zijn, voor de uitvoering van de beslissingen over de volgende strategische en vertrouwelijke aangelegenheden voor het databeheer, zoals vermeld in artikel 4.1.8/2:"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-20dc8b58fbebd8f1a04494d3","versionId":"1424805","versionStart":"2021-06-07","quote":"1° contacten met de afnemers over de toegang tot hun gegevens;"},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-20dc8b58fbebd8f1a04494d3","versionId":"1424805","versionStart":"2021-06-07","quote":"2° het aflezen van de meters en tellers;"},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-20dc8b58fbebd8f1a04494d3","versionId":"1424805","versionStart":"2021-06-07","quote":"3° het beheer en de beveiliging van de technische, de relationele en de meetgegevens."},{"id":"e8","sourceId":"flemish-energy-decree-2009","passageId":"p-20dc8b58fbebd8f1a04494d3","versionId":"1424805","versionStart":"2021-06-07","quote":"De Vlaamse Regering kan bepalen welke aanvullende aangelegenheden als strategisch en vertrouwelijk worden beschouwd in de zin van het eerste of tweede lid."},{"id":"e9","sourceId":"flemish-energy-decree-2009","passageId":"p-20dc8b58fbebd8f1a04494d3","versionId":"1424805","versionStart":"2021-06-07","quote":"De Vlaamse Regering kan de nadere voorwaarden bepalen waaronder de netbeheerder of zijn werkmaatschappij voor de uitvoering van deze taken een beroep kan doen op derden."},{"id":"e10","sourceId":"flemish-energy-decree-2009","passageId":"p-20dc8b58fbebd8f1a04494d3","versionId":"1424805","versionStart":"2021-06-07","quote":"In afwijking van het eerste lid, kan de Vlaamse Regering de nadere voorwaarden bepalen waaronder de netbeheerder of zijn werkmaatschappij voor de uitoefening van zijn taken, vermeld in het eerste lid, toch een beroep kan doen op derden, met uitzondering van producenten, invoerders van buitenlands aardgas, leveranciers of tussenpersonen, bedrijven die als kerntaak het verwerken van data hebben of op ondernemingen die met die ondernemingen verbonden of geassocieerd zijn."}],"actor":{"text":"Network operator or operating company","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10"]},"action":{"text":"Prepare strategic and confidential meter-reading and data-management decisions with own personnel and resources; do not use specified market participants and affiliated enterprises to execute decisions concerning customer access to data, meter reading, management and security of technical, relational and measurement data.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10"]},"exceptions":[{"text":"Government may determine conditions for third-party execution and derogation for preparation tasks; derogation excludes specified suppliers, producers, intermediaries, core data-processing businesses and affiliated enterprises.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10"]}],"limitations":["Article 4.1.8/3. Distinguish preparation and execution restrictions; verify role and delegated conditions.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-b93525b3-a0bc-44a7-891a-c26d8455f3c1

- inputSha256: `b24d70e490768f61c6125c3a348ebcfa2b24a42221eb1aa4639f1869bbbd31af`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-ec2e7e92ddaafb741e8fe41c (context), flemish-energy-decree-2009/p-d084547c0ac56381162fe3ad (cited), flemish-energy-decree-2009/p-fe6395be419e2e5ca84d71dd (cited), flemish-energy-decree-2009/p-b4a8bb3e5ae5dfc767266746 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b93525b3-a0bc-44a7-891a-c26d8455f3c1","kind":"reference","title":"EPB reporter exhaust flow overstatement deviation","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-d084547c0ac56381162fe3ad","versionId":"1490046","versionStart":"2023-12-17","quote":"2.4.3 Afvoervoorzieningen"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-d084547c0ac56381162fe3ad","versionId":"1490046","versionStart":"2023-12-17","quote":"Als bij controle vastgesteld wordt dat het totale afvoerdebiet in een ruimte in de EPB-aangifte groter is dan in werkelijkheid, wordt de overeenkomstige afwijking voor de toevoer in die ruimte, uitgedrukt in m3/h, als volgt bepaald:"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-d084547c0ac56381162fe3ad","versionId":"1490046","versionStart":"2023-12-17","quote":"Vafvoer, aangifte - Vafvoer, vastgesteld"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-d084547c0ac56381162fe3ad","versionId":"1490046","versionStart":"2023-12-17","quote":"Vafvoer, aangifte het in de EPB-aangifte opgegeven totale afvoerdebiet voor die ruimte, in m3/h;"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-d084547c0ac56381162fe3ad","versionId":"1490046","versionStart":"2023-12-17","quote":"Vafvoer, vastgesteld het bij controle vastgestelde totale afvoerdebiet voor die ruimte, bepaald zoals hieronder nader vastgelegd, in m3/h."},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-fe6395be419e2e5ca84d71dd","versionId":"1490046","versionStart":"2023-12-17","quote":"Bij de vaststelling bij controle van het totale toevoerdebiet voor een ruimte gelden de volgende regels:"},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-fe6395be419e2e5ca84d71dd","versionId":"1490046","versionStart":"2023-12-17","quote":"° Er wordt gesommeerd over alle luchtafvoervoorzieningen in die ruimte."},{"id":"e8","sourceId":"flemish-energy-decree-2009","passageId":"p-fe6395be419e2e5ca84d71dd","versionId":"1490046","versionStart":"2023-12-17","quote":"° Als er afvoer rechtstreeks naar buiten gerealiseerd moet worden, wordt er echter alleen gesommeerd over de afvoervoorzieningen die de lucht rechtstreeks naar buiten lozen."},{"id":"e9","sourceId":"flemish-energy-decree-2009","passageId":"p-fe6395be419e2e5ca84d71dd","versionId":"1490046","versionStart":"2023-12-17","quote":"° Voor het debiet van een regelbare afvoeropening en bijbehorende afvoerkanaal geldt:"},{"id":"e10","sourceId":"flemish-energy-decree-2009","passageId":"p-fe6395be419e2e5ca84d71dd","versionId":"1490046","versionStart":"2023-12-17","quote":"• Als de regelkarakteristieken van de regelbare afvoeropening niet voldoen aan de gestelde eisen, dan wordt het afvoerdebiet gelijkgesteld aan nul."},{"id":"e11","sourceId":"flemish-energy-decree-2009","passageId":"p-fe6395be419e2e5ca84d71dd","versionId":"1490046","versionStart":"2023-12-17","quote":"• Zoniet dient het minimum genomen te worden van volgende debieten:"},{"id":"e12","sourceId":"flemish-energy-decree-2009","passageId":"p-fe6395be419e2e5ca84d71dd","versionId":"1490046","versionStart":"2023-12-17","quote":"- enerzijds het vastgestelde nominale debiet van de regelbare afvoeropening"},{"id":"e13","sourceId":"flemish-energy-decree-2009","passageId":"p-fe6395be419e2e5ca84d71dd","versionId":"1490046","versionStart":"2023-12-17","quote":"- anderzijds het vastgestelde debiet van het bijbehorende afvoerkanaal, berekend als"},{"id":"e14","sourceId":"flemish-energy-decree-2009","passageId":"p-fe6395be419e2e5ca84d71dd","versionId":"1490046","versionStart":"2023-12-17","quote":"3600 . Aafvoerkanaal, vastgesteld"},{"id":"e15","sourceId":"flemish-energy-decree-2009","passageId":"p-fe6395be419e2e5ca84d71dd","versionId":"1490046","versionStart":"2023-12-17","quote":"Aafvoerkanaal, vastgesteld de bij controle vastgestelde sectie van het afvoerkanaal, in m2."},{"id":"e16","sourceId":"flemish-energy-decree-2009","passageId":"p-fe6395be419e2e5ca84d71dd","versionId":"1490046","versionStart":"2023-12-17","quote":"° Het debiet van regelbare doorstroomopeningen wordt niet meegerekend."},{"id":"e17","sourceId":"flemish-energy-decree-2009","passageId":"p-fe6395be419e2e5ca84d71dd","versionId":"1490046","versionStart":"2023-12-17","quote":"° Het debiet van een spleet onder een deur, in m3/h, wordt gegeven door:"},{"id":"e18","sourceId":"flemish-energy-decree-2009","passageId":"p-fe6395be419e2e5ca84d71dd","versionId":"1490046","versionStart":"2023-12-17","quote":"3600 . Aspleet, vastgesteld voor een drukverschil van 2 Pa"},{"id":"e19","sourceId":"flemish-energy-decree-2009","passageId":"p-fe6395be419e2e5ca84d71dd","versionId":"1490046","versionStart":"2023-12-17","quote":"8000 . Aspleet, vastgesteld voor een drukverschil van 10 Pa"},{"id":"e20","sourceId":"flemish-energy-decree-2009","passageId":"p-fe6395be419e2e5ca84d71dd","versionId":"1490046","versionStart":"2023-12-17","quote":"Aspleet, vastgesteld de bij controle vastgestelde sectie van de deurspleet, in m2."},{"id":"e21","sourceId":"flemish-energy-decree-2009","passageId":"p-fe6395be419e2e5ca84d71dd","versionId":"1490046","versionStart":"2023-12-17","quote":"° In een ruimte met residentiële bestemming waar verplichte toevoer van buitenlucht is en in een woonkamer of analoge ruimte, worden voor de bepaling van het afvoerdebiet alleen de doorstroomopeningen (inclusief spleten van binnendeuren) beschouwd. Als de verticale scheidingsconstructies van de ruimte alleen grenzen aan een garage, een gemeenschappelijke gang of trappenhuis, een huisvuilkoker of verzamelruimte voor huisvuil, een liftkoker, een stookplaats, een gasmeterruimte of een brandstofopslagplaats, dan worden voor de bepaling van het afvoerdebiet ook andere afvoeropeningen beschouwd."}],"actor":{"text":"Authority calculating administrative fine for EPB reporter","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15","e16","e17","e18","e19","e20","e21"]},"action":{"text":"Where declared exhaust exceeds observed exhaust, determine deviation as declared minus observed exhaust; sum eligible exhaust provisions, count only direct-outside exhaust if required, set noncompliant adjustable openings to zero, otherwise use minimum of observed nominal and associated duct flow; apply specified room-selection exceptions.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15","e16","e17","e18","e19","e20","e21"]},"quantities":[{"text":"Duct flow equals 3,600 times observed duct area in m2; door gap coefficients 3,600 at 2 Pa and 8,000 at 10 Pa.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15","e16","e17","e18","e19","e20","e21"]}],"limitations":["Annex part 2 section 2.4.3; source has inconsistent supply/exhaust wording in blocks 96 and 101, so verify authentic text before implementing.","Archived wording only; verify authentic publication, operative dates, cross-references, calculation notation, units and implementing provisions. Evidence extraction preserves flattened text, not mathematical layout. Independent legal and technical review required; not an executable rule."]}
```

## lk-b9ab44fa-4a51-4b0d-9790-adfd8ae4279a

- inputSha256: `38f499176c574f85d2179b685603ef1ef8ee6044c2cb7779b4bc6cd871865f8e`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-29b0d3c668ddc8c562597b08 (context), flemish-energy-decree-2009/p-3a5dd6497585204cfd8687e7 (cited), flemish-energy-decree-2009/p-74bb3e2d66fbee3a79abea19 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b9ab44fa-4a51-4b0d-9790-adfd8ae4279a","kind":"financial","title":"Combined regional and municipal EPB sanctions","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-3a5dd6497585204cfd8687e7","versionId":"1490038","versionStart":"2023-12-17","quote":"§ 2. In afwijking van § 1 zal het VEKA indien uit de EPB-aangifte blijkt dat zowel aan de EPB-eisen, vermeld in artikel 11.1.1, § 1, als de EPB-eisen, vermeld in § 1/1, niet is voldaan, de sancties, vermeld in § 1, eerste lid, 1°, wat betreft het K-peil, en § 1, eerste lid, 2° en 15°, enkel opleggen wanneer de gemeente niet binnen één jaar na het indienen van de EPB-aangifte is overgegaan tot het sanctioneren van de aangifteplichtige op grond van artikel 13.6.1, § 1. Deze sanctie wordt door het VEKA vermeerderd met de sanctie, vermeld in artikel 13.6.1, § 1, eerste lid. De maximale boete bedraagt 25 euro per m3 nieuw gecreëerd beschermd volume."}],"actor":{"text":"VEKA and municipality","evidenceIds":["e1"]},"action":{"text":"Where both regional and additional municipal EPB requirements are unmet, VEKA imposes specified sanctions only if municipality has not sanctioned declarant under article 13.6.1 §1 within one year; VEKA adds specified municipal sanction.","evidenceIds":["e1"]},"conditions":[{"text":"Both sets of EPB requirements not met according to EPB declaration; specified sanctions under article 13.4.6 §2.","evidenceIds":["e1"]}],"timing":[{"text":"One year after EPB declaration for municipal sanction condition.","evidenceIds":["e1"]}],"quantities":[{"text":"Maximum fine EUR 25 per cubic metre of newly created protected volume.","evidenceIds":["e1"]}],"limitations":["Article 13.4.6 §2. Verify all referenced sanction categories and calculation; not a universal EPB fine cap.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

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

### flemish-energy-decree-2009 p-4f491d4b55a885f469fe66c2 (context by lk-b37d08a9-eaf7-4ab1-b7d3-561f5247cabc)

```text
Een warmte- of koudeleverancier die warmte of koude levert over een warmte- of koudenet, meldt de onderstaande gegevens op zijn facturen en in al zijn gedrukte en elektronische promotiemateriaal:
1° het aandeel van elke energiebron in de totale brandstofmix die de warmte- of koudeleverancier in het voorgaande kalenderjaar heeft geleverd over warmte- en koudenetten in het Vlaamse Gewest;
2° het aandeel van elke energiebron in het warmte- of koudeproduct van de betrokken klant dat de warmte- of koudeleverancier in het voorgaande jaar heeft geleverd over warmte- en koudenetten in het Vlaamse Gewest.
Het aandeel, vermeld in het eerste lid, wordt bepaald op basis van de garanties van oorsprong van warmte of koude uit hernieuwbare energiebronnen die de leverancier bij de Vlaamse Nutsregulator heeft ingediend.
De Vlaamse Nutsregulator gaat na of de informatie die de warmte- of koudeleverancier aan zijn klanten heeft verstrekt, betrouwbaar is.
De Vlaamse Regering bepaalt de nadere toepassingsregels voor de verplichtingen, vermeld in het eerste lid.
```

### flemish-energy-decree-2009 p-5eecf350562805ad30a86e1b (cited by lk-b37d08a9-eaf7-4ab1-b7d3-561f5247cabc)

```text
De Vlaamse Regering kan, na advies van de Vlaamse Nutsregulator, de leveranciers, de transmissienetbeheerder, de beheerder van het vervoersnet en netbeheerders openbaredienst-verplichtingen opleggen inzake programma's ter bevordering van het rationeel energiegebruik en hernieuwbare energiebronnen, minimumnormen inzake rationeel energiegebruik bij hun afnemers en investeringen in kwalitatieve warmtekrachtinstallaties, installaties voor de productie van groene stroom, groenestroomcertificaten of warmtekrachtcertificaten.
In afwijking van artikel 4.1.10, eerste lid, kan de netbeheerder of zijn werkmaatschappij echter in het kader van de uitvoering van de hun op grond van dit artikel opgelegde openbaredienstverplichtingen en onder de door de Vlaamse Regering vastgestelde voorwaarden, gegevens verstrekken aan personen die daarvoor door de Vlaamse Regering zijn aangewezen. De voormelde gegevens omvatten minstens:
1° de identificatie- en contactgegevens van afnemers;
2° de EAN-code;
3° de categorie van afnemer.
```

### flemish-energy-decree-2009 p-a9a31b0952c59888273f8658 (context by lk-b37d08a9-eaf7-4ab1-b7d3-561f5247cabc)

```text
Worden gestraft met een geldboete van een tot vijfhonderd euro en/of een gevangenisstraf van één maand tot één jaar :
1° zij die krachtens dit decreet verrichte verificaties of onderzoeken van de Vlaamse Nutsregulator of van de Vlaamse Regering hinderen, weigeren de informatie te verstrekken die zij gehouden zijn mede te delen krachtens dit decreet, of bewust verkeerde of onvolledige informatie verstrekken;
2° zij die elektriciteit of aardgas leveren aan afnemers die aangesloten zijn op een distributienet of plaatselijk vervoernet van elektriciteit, zonder over een leveringsvergunning te beschikken;
3° ...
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

### flemish-energy-decree-2009 p-7d14118ddba6c764bb3b670c (context by lk-b665b45a-a5e1-4db4-b725-83cc051b99d1)

```text
De tegemoetkomingen die op basis van de steunprogramma's in deze titel kunnen worden toegekend ter bevordering van het rationeel energiegebruik, het rationeel energiebeheer, het gebruik van hernieuwbare energiebronnen, worden toegekend binnen de perken van de beschikbare kredieten van het Energiefonds of de algemene uitgavenbegroting.
```

### flemish-energy-decree-2009 p-91cbd65472e6cb22cbe7bbc8 (cited by lk-b665b45a-a5e1-4db4-b725-83cc051b99d1)

```text
In het kader van beleidsmaatregelen voor rationeel energiebeheer, rationeel energiegebruik, hernieuwbare energiebronnen, energieprestaties van gebouwen kan de Vlaamse Regering voorwaarden vastleggen waaraan kandidaat-energiedeskundigen moeten voldoen. Die voorwaarden hebben in ieder geval betrekking op :
1° diploma's en opleiding;
2° beroepskennis en -ervaring;
3° de onafhankelijke wijze van handelen van de energiedeskundige ten aanzien van opdrachtgevers en commerciële belangen.
```

### flemish-energy-decree-2009 p-c2539e5a19a4f300d06a0927 (context by lk-b665b45a-a5e1-4db4-b725-83cc051b99d1)

```text
...
```

### flemish-energy-decree-2009 p-5ab220046569b68baec21c40 (context by lk-b87969ce-4bfc-4ed1-8c1f-5813354d49b1)

```text
§ 1. Voor werken en handelingen aan gebouwen waarvoor met toepassing van artikel 11.1.1, § 1, EPB-eisen gelden, stelt de aangifteplichtige voor de aanvang van de werken en handelingen een verslaggever aan.
Die verslaggever vervult zijn opdracht onafhankelijk, objectief en neutraal ten aanzien van de aangifteplichtige. Tijdens het contact met de aangifteplichtige onthoudt hij zich ervan commerciële voorstellen te doen met betrekking tot energieleveringen aan het gebouw of met betrekking tot de te realiseren maatregelen om te voldoen aan de EPB-eisen. De functie van verslaggever is onverenigbaar met het beroep van aannemer. Ieder mandaat, iedere functie of activiteit, al dan niet bezoldigd, in dienst van een aannemingsbedrijf is dan ook verboden. De verslaggever mag de als onverenigbaar aangemerkte handelingen niet rechtstreeks en evenmin onrechtstreeks of met een tussenpersoon verrichten.
```

### flemish-energy-decree-2009 p-0dd8b0c7c5e81b22011767ca (cited by lk-b87969ce-4bfc-4ed1-8c1f-5813354d49b1)

```text
§ 2. Voorafgaand aan de start van de werken dient de verslaggever een berekening te maken met de maatregelen die door de architect en in voorkomend geval, de ontwerper van technische bouwsystemen zijn genomen om de EPB-eisen te halen. De verslaggever maakt de berekening op basis van de materialen en de keuzes die door de architect en de ontwerper van de technische bouwsystemen zijn gemaakt om aan de EPB-eisen te voldoen. De architect en de ontwerper van de technische bouwsystemen zijn ertoe gehouden die gegevens ter beschikking te stellen van de aangifteplichtige en de verslaggever.
Als de berekening aantoont dat het ontworpen gebouw niet zal voldoen aan de EPB-eisen, signaleert de verslaggever dat aan de aangifteplichtige en aan de architect. De verslaggever geeft hen één schriftelijk niet-bindend advies over hoe ze kunnen voldoen aan de EPB-eisen. Hij toont aan welke punten kunnen worden bijgestuurd en bakent de probleemzones af. De aangifteplichtige neemt mede op voorstel van de architect, de uiteindelijke beslissing over de maatregelen om te voldoen aan de EPB-eisen en de eventuele noodzakelijke bijsturingen.
```

### flemish-energy-decree-2009 p-fe25fae5f847acfd06b32048 (context by lk-b87969ce-4bfc-4ed1-8c1f-5813354d49b1)

```text
§ 3. In het kader van de toewijzingsprocedure van een aannemingsopdracht bezorgt de opdrachtgever of de architect aan de gecontracteerde aannemers de beschikbare gegevens over het behalen van de EPB-eisen.
```

### flemish-energy-decree-2009 p-419a68aa9df989519b63ec89 (context by lk-b8ef08a9-f45f-49b2-8078-4ed790be0c86)

```text
Een netbeheerder en zijn werkmaatschappij mogen geen oplaadpunten voor elektrische voertuigen bezitten, ontwikkelen, beheren of exploiteren, behalve als ze zelf particuliere oplaadpunten bezitten die uitsluitend voor eigen gebruik bestemd zijn.
```

### flemish-energy-decree-2009 p-20dc8b58fbebd8f1a04494d3 (cited by lk-b8ef08a9-f45f-49b2-8078-4ed790be0c86)

```text
De netbeheerder of zijn werkmaatschappij zorgt met eigen personeel en middelen voor de voorbereiding van de beslissingen over de volgende strategische en vertrouwelijke aangelegenheden voor het databeheer, vermeld in artikel 4.1.8/2:
1° het aflezen van de meters en tellers;
2° het beheer en de beveiliging van de technische, relationele en meetgegevens.
De netbeheerder of zijn werkmaatschappij kan geen beroep doen op producenten, invoerders van buitenlands aardgas, leveranciers, tussenpersonen, aanbieders van energiediensten, ESCO's, aggregatoren, dienstverleners van flexibiliteit, evenwichtsverantwoordelijken of ondernemingen die met die ondernemingen verbonden of geassocieerd zijn, voor de uitvoering van de beslissingen over de volgende strategische en vertrouwelijke aangelegenheden voor het databeheer, zoals vermeld in artikel 4.1.8/2:
1° contacten met de afnemers over de toegang tot hun gegevens;
2° het aflezen van de meters en tellers;
3° het beheer en de beveiliging van de technische, de relationele en de meetgegevens.
De Vlaamse Regering kan bepalen welke aanvullende aangelegenheden als strategisch en vertrouwelijk worden beschouwd in de zin van het eerste of tweede lid.
De Vlaamse Regering kan de nadere voorwaarden bepalen waaronder de netbeheerder of zijn werkmaatschappij voor de uitvoering van deze taken een beroep kan doen op derden.
In afwijking van het eerste lid, kan de Vlaamse Regering de nadere voorwaarden bepalen waaronder de netbeheerder of zijn werkmaatschappij voor de uitoefening van zijn taken, vermeld in het eerste lid, toch een beroep kan doen op derden, met uitzondering van producenten, invoerders van buitenlands aardgas, leveranciers of tussenpersonen, bedrijven die als kerntaak het verwerken van data hebben of op ondernemingen die met die ondernemingen verbonden of geassocieerd zijn.
```

### flemish-energy-decree-2009 p-07f3b6f2a8c3fc3910564b75 (context by lk-b8ef08a9-f45f-49b2-8078-4ed790be0c86)

```text
Distributienetbeheerders, de beheerder van het plaatselijk vervoernet van elektriciteit en hun werkmaatschappij kunnen andere netten dan elektriciteits- en aardgasdistributienetten bezitten, ontwikkelen, beheren en exploiteren.
De Vlaamse Regering bepaalt welke netten distributienetbeheerders, de beheerder van het plaatselijk vervoernet van elektriciteit en hun werkmaatschappij kunnen bezitten, ontwikkelen, beheren en exploiteren.
```

### flemish-energy-decree-2009 p-ec2e7e92ddaafb741e8fe41c (context by lk-b93525b3-a0bc-44a7-891a-c26d8455f3c1)

```text
(Ioververhitting, vaststelling - Ioververhitting, aangifte)Vvaststelling
Waarin:
Ioververhitting, vaststelling de bij controle vastgestelde waarde van de indicator voor oververhitting, in Kh;
Ioververhitting, aangifte de in de EPB-aangifte vermelde waarde van de indicator voor oververhitting, in Kh;
Vvaststelling het bij controle vastgestelde volume van het gebouwdeel waarvoor de evaluatie van het risico op oververhitting gebeurd is, in m3.
2.4 Afwijking door niet correct te rapporteren op het vlak van ventilatie
2.4.1 Bepaling van de eisen
Als bij controle vastgesteld wordt dat voor een ruimte het geëiste minimale debiet in de EPB-aangifte te laag werd opgegeven, dan wordt de overeenkomstige afwijking voor die ruimte, uitgedrukt in m3/h, als volgt bepaald:
Veis, min, vastgesteld - Veis, min, aangifte
Waarin:
Veis, min, vastgesteld het opgelegde minimale nominale debiet voor die ruimte, zoals die op basis van de EPB-eis is bepaald bij controle, in m3/h;
Veis, min, aangifte het opgelegde minimale nominale debiet voor die ruimte, zoals opgegeven in de EPB-aangifte, in m3/h.
Als bij controle vastgesteld wordt dat voor een afvoerkanaal de geëiste minimale sectie in de EPB-aangifte te laag werd opgegeven, dan wordt de overeenkomstige afwijking, uitgedrukt in m3/h, als volgt bepaald:
3600 (Aeis, min, vastgesteld - Aeis, min, aangifte)
Waarin:
Aeis, min, vastgesteld de opgelegde minimale sectie van het afvoerkanaal, zoals die op basis van de EPB-eis is vastgesteld bij controle, in m3/h;
Aeis, min, aangifte de opgelegde minimale sectie van het afvoerkanaal, zoals opgegeven in de EPB-aangifte, in m3/h
2.4.2 Toevoervoorzieningen
Als bij controle vastgesteld wordt dat het totale toevoerdebiet in een ruimte in de EPB-aangifte groter is dan in werkelijkheid, dan wordt de overeenkomstige afwijking voor de toevoer in die ruimte, uitgedrukt in m3/h, als volgt bepaald:
Vtoevoer, aangifte - Vtoevoer, vastgesteld
```

### flemish-energy-decree-2009 p-d084547c0ac56381162fe3ad (cited by lk-b93525b3-a0bc-44a7-891a-c26d8455f3c1)

```text
Waarin:
Vtoevoer, aangifte het in de EPB-aangifte opgegeven totale toevoerdebiet voor die ruimte, in m3/h;
Vtoevoer, vastgesteld het bij controle vastgestelde totale toevoerdebiet voor die ruimte, bepaald zoals hieronder nader vastgesteld, in m3/h.
Bij de vaststelling bij controle van het totale toevoerdebiet voor een ruimte gelden de volgende regels:
° Er wordt gesommeerd over alle luchttoevoervoorzieningen in die ruimte.
° Als het toevoerdebiet met buitenlucht gerealiseerd moet worden, wordt er echter alleen gesommeerd over de toevoervoorzieningen die buitenlucht binnenbrengen.
° Als de regelkarakteristieken van een regelbare toevoeropening niet voldoen aan de gestelde eisen, dan wordt het toevoerdebiet gelijkgesteld aan nul voor de opening.
° Het debiet van regelbare doorstroomopeningen wordt niet meegerekend.
° Het debiet van een spleet onder een deur, in m3/h, wordt gegeven door:
3600 . Aspleet, vastgesteld voor een drukverschil van 2 Pa
8000 . Aspleet, vastgesteld voor een drukverschil van 10 Pa
Waarin
Aspleet, vastgesteld de bij controle vastgestelde sectie van de deurspleet, in m2.
° Indien in een ruimte met residentiële bestemming er verplichte afvoer rechtstreeks naar buiten is, dan worden voor de bepaling van het toevoerdebiet enkel de doorstroomopeningen (inclusief spleten van binnendeuren) beschouwd. Als de verticale scheidingsconstructies van de ruimte echter alleen grenzen aan een garage, een gemeenschappelijke gang of trappenhuis, een huisvuilkoker of verzamelruimte voor huisvuil, een liftkoker, een stookplaats, een gasmeterruimte of een brandstofopslagplaats, dan worden voor de bepaling van het toevoerdebiet ook andere toevoeropeningen beschouwd.
2.4.3 Afvoervoorzieningen
Als bij controle vastgesteld wordt dat het totale afvoerdebiet in een ruimte in de EPB-aangifte groter is dan in werkelijkheid, wordt de overeenkomstige afwijking voor de toevoer in die ruimte, uitgedrukt in m3/h, als volgt bepaald:
Vafvoer, aangifte - Vafvoer, vastgesteld
Hierin zijn:
Vafvoer, aangifte het in de EPB-aangifte opgegeven totale afvoerdebiet voor die ruimte, in m3/h;
Vafvoer, vastgesteld het bij controle vastgestelde totale afvoerdebiet voor die ruimte, bepaald zoals hieronder nader vastgelegd, in m3/h.
```

### flemish-energy-decree-2009 p-fe6395be419e2e5ca84d71dd (cited by lk-b93525b3-a0bc-44a7-891a-c26d8455f3c1)

```text
Bij de vaststelling bij controle van het totale toevoerdebiet voor een ruimte gelden de volgende regels:
° Er wordt gesommeerd over alle luchtafvoervoorzieningen in die ruimte.
° Als er afvoer rechtstreeks naar buiten gerealiseerd moet worden, wordt er echter alleen gesommeerd over de afvoervoorzieningen die de lucht rechtstreeks naar buiten lozen.
° Voor het debiet van een regelbare afvoeropening en bijbehorende afvoerkanaal geldt:
• Als de regelkarakteristieken van de regelbare afvoeropening niet voldoen aan de gestelde eisen, dan wordt het afvoerdebiet gelijkgesteld aan nul.
• Zoniet dient het minimum genomen te worden van volgende debieten:
- enerzijds het vastgestelde nominale debiet van de regelbare afvoeropening
- anderzijds het vastgestelde debiet van het bijbehorende afvoerkanaal, berekend als
3600 . Aafvoerkanaal, vastgesteld
Met
Aafvoerkanaal, vastgesteld de bij controle vastgestelde sectie van het afvoerkanaal, in m2.
° Het debiet van regelbare doorstroomopeningen wordt niet meegerekend.
° Het debiet van een spleet onder een deur, in m3/h, wordt gegeven door:
3600 . Aspleet, vastgesteld voor een drukverschil van 2 Pa
8000 . Aspleet, vastgesteld voor een drukverschil van 10 Pa
Waarin:
Aspleet, vastgesteld de bij controle vastgestelde sectie van de deurspleet, in m2.
° In een ruimte met residentiële bestemming waar verplichte toevoer van buitenlucht is en in een woonkamer of analoge ruimte, worden voor de bepaling van het afvoerdebiet alleen de doorstroomopeningen (inclusief spleten van binnendeuren) beschouwd. Als de verticale scheidingsconstructies van de ruimte alleen grenzen aan een garage, een gemeenschappelijke gang of trappenhuis, een huisvuilkoker of verzamelruimte voor huisvuil, een liftkoker, een stookplaats, een gasmeterruimte of een brandstofopslagplaats, dan worden voor de bepaling van het afvoerdebiet ook andere afvoeropeningen beschouwd.
2.5. Afwijkingen bij het bepalen van de brutovloeroppervlakte
Als bij controle de vastgestelde waarde van de brutovloeroppervlakte meer dan 5 procent kleiner blijkt te zijn dan in de EPB-aangifte vermeld is, dan wordt de afwijking, uitgedrukt in m2, als volgt bepaald :
```

### flemish-energy-decree-2009 p-b4a8bb3e5ae5dfc767266746 (context by lk-b93525b3-a0bc-44a7-891a-c26d8455f3c1)

```text
Abruto aangifte - Abruto vaststelling
waarin :
Abruto aangifte - Abruto vaststelling
waarin :
Abruto aangifte de in de EPB-aangifte vermelde waarde van de bruto-oppervlakte, in m2.
Abruto vastselling de bij controle vastgestelde bruto-oppervlakte, in m2. ».
2.6. Afwijkingen op het vlak van de netto-energiebehoefte voor verwarming
Als bij controle wordt vastgesteld dat de netto-energiebehoefte in de EPB-aangifte groter is dan in werkelijkheid, dan wordt de overeenkomstige afwijking op het vlak van de netto-energiebehoefte voor verwarming, uitgedrukt in kWh/jaar, als volgt bepaald :
(Q heat net spec, vastgesteld - Qheat net spec, aangifte) Af,gross vastgesteld
waarin :
Qheat net spec, aangifte-de in de EPB-aangifte vermelde waarde van de netto-energiebehoefte voor verwarming per eenheid brutovloeroppervlakte, in kWh/m2.jaar;
Q heat net spec, vastgesteld de bij controle vastgestelde netto-energiebehoefte voor verwarming per eenheid brutovloeroppervlakte, in kWh/ m2.jaar;
Af,gross vastgesteld de bij controle vastgestelde brutovloeroppervlakte in m2.
2.7. Afwijkingen van niet-conformiteit met de EPB-eisen op het vlak van de eisen voor technische installaties
2.7.1. Ketels op gasvormige en vloeibare brandstof
Als bij controle de vastgestelde waarde van het systeemrendement kleiner blijkt dan in de EPB-aangifte is vermeld, wordt de overeenkomstige afwijking op het vlak van het systeemrendement, uitgedrukt in m2, op de volgende wijze bepaald:
(ηsys,aangifte - ηsys,vaststelling) Asys,heat,net,vaststelling
waarbij:
1° ηsys,aangifte: de waarde van het systeemrendement die in de EPB-aangifte vermeld is, (-);
2° ηsys,vaststelling: de waarde van het systeemrendement die bij controle vastgesteld is, (-);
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

