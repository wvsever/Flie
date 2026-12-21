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
  "seconds": 8.4,
  "detail": "run by the remote factory executor at 3205461780bab2bf7f80fb2e79e6c0798892f1be"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.3,
  "detail": "run by the remote factory executor at 3205461780bab2bf7f80fb2e79e6c0798892f1be"
 }
]
```

## lk-ab3c253d-552b-40cb-a59a-8d9028da2711

- inputSha256: `edf0c45dbe63569b346babce9acd286bb39f6bc907461c5df923f47d90e0f08c`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-fc5712f058a013e3bd118ede (context), flemish-energy-decree-2009/p-0506af4db383af3b72bca235 (cited), flemish-energy-decree-2009/p-1fc515686d71589290e77db1 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ab3c253d-552b-40cb-a59a-8d9028da2711","kind":"deadline","title":"Flemish fallback distribution tariff approval procedure","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-0506af4db383af3b72bca235","versionId":"1540842","versionStart":"2026-03-21","quote":"§ 3. De Vlaamse Nutsregulator stelt de indienings- en goedkeuringsprocedure voor de tariefvoorstellen op met akkoord van en in samenspraak met de distributienetbeheerders. Bij gebrek aan een akkoord is de procedure als volgt:"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-0506af4db383af3b72bca235","versionId":"1540842","versionStart":"2026-03-21","quote":"1° de distributienetbeheerder dient binnen dertig dagen op voorstel van de Vlaamse Nutsregulator zijn tariefvoorstel in voor het volgende jaar in de vorm van het rapporteringsmodel dat de Vlaamse Nutsregulator vaststelt overeenkomstig artikel 4.1.32, § 1, 1° ;"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-0506af4db383af3b72bca235","versionId":"1540842","versionStart":"2026-03-21","quote":"2° de distributienetbeheerder bezorgt het tariefvoorstel in één exemplaar met een aangetekende brief aan de Vlaamse Nutsregulator of geeft het af tegen ontvangstbewijs. De distributienetbeheerder bezorgt tegelijk een elektronische versie van het tariefvoorstel dat de Vlaamse Nutsregulator kan bewerken;"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-0506af4db383af3b72bca235","versionId":"1540842","versionStart":"2026-03-21","quote":"3° binnen vijftien dagen na de ontvangst van het tariefvoorstel bevestigt de Vlaamse Nutsregulator aan de distributienetbeheerder met een aangetekende brief of door afgifte tegen ontvangstbewijs, alsook per e-mail, dat het dossier volledig is of bezorgt de distributienetbeheerder een lijst van aanvullende inlichtingen of vragen die de distributienetbeheerder moet verstrekken of beantwoorden. Binnen vijftien dagen na ontvangst van de voormelde lijst, verstrekt de distributienetbeheerder de gevraagde aanvullende inlichtingen, antwoorden en, in voorkomend geval, een aangepast tariefvoorstel met een aangetekende brief of door afgifte tegen ontvangstbewijs, en tegelijk op elektronische wijze aan de Vlaamse Nutsregulator. De onder dit punt vermelde procedure tot bekomen van bijkomende inlichtingen kan herhaald worden indien de Vlaamse Nutsregulator dit nuttig acht;"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-0506af4db383af3b72bca235","versionId":"1540842","versionStart":"2026-03-21","quote":"4° binnen vijftien dagen na ontvangst van het tariefvoorstel, vermeld in punt 2°, of, in voorkomend geval, binnen vijftien dagen na ontvangst van de laatste antwoorden en de laatste aanvullende inlichtingen en, in voorkomend geval, een aangepast tariefvoorstel, van de distributienetbeheerder, vermeld in punt 3°, brengt de Vlaamse Nutsregulator de distributienetbeheerder met een aangetekende brief of door afgifte tegen ontvangstbewijs, en tegelijk op elektronische wijze op de hoogte van zijn ontwerp van beslissing over het tariefvoorstel in kwestie. Ingeval de Vlaamse Nutsregulator in zijn ontwerp beslist tot weigering van het tariefvoorstel geeft de Vlaamse Nutsregulator op gemotiveerde wijze aan welke punten de distributienetbeheerder moet aanpassen overeenkomstig de tariefmethodologie om een beslissing tot goedkeuring van de Vlaamse Nutsregulator te verkrijgen;"},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-0506af4db383af3b72bca235","versionId":"1540842","versionStart":"2026-03-21","quote":"5° als de Vlaamse Nutsregulator een ontwerp van beslissing tot weigering van het tariefvoorstel aan de distributienetbeheerder bezorgt, kan de distributienetbeheerder binnen vijftien dagen na ontvangst van dat ontwerp van beslissing zijn bezwaren daarover meedelen aan de Vlaamse Nutsregulator. Die bezwaren worden afgegeven tegen ontvangstbewijs of met een aangetekende brief verzonden aan de Vlaamse Nutsregulator, en tegelijk op elektronische wijze. De distributienetbeheerder kan binnen vijftien dagen na ontvangst van het ontwerp van beslissing tot weigering van het tariefvoorstel, zijn aangepaste tariefvoorstel in één exemplaar met een aangetekende brief of door afgifte met ontvangstbewijs aan de Vlaamse Nutsregulator bezorgen. De distributienetbeheerder bezorgt tegelijk een elektronische kopie aan de Vlaamse Nutsregulator. Binnen vijftien dagen nadat de Vlaamse Nutsregulator het ontwerp van de beslissing over het tariefvoorstel of, in voorkomend geval, binnen vijftien dagen na ontvangst van de bezwaren en in voorkomend geval het aangepaste tariefvoorstel, heeft verzonden, brengt de Vlaamse Nutsregulator de distributienetbeheerder met een aangetekende brief of door afgifte tegen ontvangstbewijs, alsook elektronisch, op de hoogte van zijn beslissing tot goedkeuring of weigering van het in voorkomend geval aangepaste tariefvoorstel;"},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-0506af4db383af3b72bca235","versionId":"1540842","versionStart":"2026-03-21","quote":"6° als de distributienetbeheerder zijn verplichtingen niet nakomt binnen de termijnen, vermeld in de punten 1° tot 5°, of als de Vlaamse Nutsregulator een beslissing heeft genomen tot weigering van het tariefvoorstel of tot weigering van het aangepaste tariefvoorstel, zijn voorlopige tarieven die de Vlaamse Nutsregulator oplegt, van kracht, tot de distributienetbeheerder zijn verplichtingen, vermeld in de punten 1° tot 5°, alsnog is nagekomen, tot alle rechtsmiddelen van de distributienetbeheerder of van de Vlaamse Nutsregulator zijn uitgeput, of tot over de twistpunten tussen de Vlaamse Nutsregulator en de distributienetbeheerder een akkoord wordt bereikt. De Vlaamse Nutsregulator is bevoegd om te besluiten tot passende compenserende maatregelen als de definitieve tarieven afwijken van de voorlopige tarieven."}],"actor":{"text":"Distribution network operator and Flemish Utilities Regulator.","evidenceIds":["e1"]},"action":{"text":"Article 4.1.33(3) establishes a negotiated procedure and a fallback in the absence of agreement. The fallback includes thirty-day submission on the regulator's proposal, fifteen-day information/completeness and response stages, draft decision, objections or adjusted proposal after draft refusal, and final decision. Provisional tariffs apply for specified noncompliance or refusal.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"limitations":["P1-011 package rq-f2ece3b5471b70290ab4e27ed2907510; archived Codex versions beginning 21 March 2026. Verify authentic current version and date conditions.","The 15-day stages have distinct triggers and information requests may repeat; do not model a fixed overall deadline. Compensatory measures may apply. This is not a consumer or construction permit procedure.","Independent review required. No executable rule; empty collections do not imply absence."]}
```

## lk-abf94503-3706-4b35-b654-630332e91879

- inputSha256: `83f4a78bc941adce3b41ce2c7b35383ea0a5d73b5b8277e33a3031ab38144bbf`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-bbcce2fe3da826a901feb9bd (context), flemish-energy-decree-2009/p-3e8e8046cf6395509a3f2bf7 (cited), flemish-energy-decree-2009/p-61087a4225f67341177b8384 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-abf94503-3706-4b35-b654-630332e91879","kind":"financial","title":"Energy-efficiency support for natural persons outside enterprise support","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-3e8e8046cf6395509a3f2bf7","versionId":"1135934","versionStart":"2011-01-01","quote":"De Vlaamse Regering kan een steunprogramma opstellen met tegemoetkomingen ten voordele van natuurlijke personen die niet in aanmerking komen voor een tegemoetkoming als onderneming voor :"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-3e8e8046cf6395509a3f2bf7","versionId":"1135934","versionStart":"2011-01-01","quote":"1° de toepassing van energiezuinige producten, technieken en systemen;"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-3e8e8046cf6395509a3f2bf7","versionId":"1135934","versionStart":"2011-01-01","quote":"2° een rationeel energiebeheer;"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-3e8e8046cf6395509a3f2bf7","versionId":"1135934","versionStart":"2011-01-01","quote":"3° de toepassing van hernieuwbare energietechnologieën."}],"actor":{"text":"Flemish Government","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"May establish financial support for energy-efficient products, techniques and systems, rational energy management and renewable-energy technologies.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Natural persons not eligible for support as an enterprise.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Article 8.2.1: enabling power, not an individual entitlement or an active subsidy offer.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-ac85b269-8095-40f4-909a-5b347702a908

- inputSha256: `aaa349e64f3f8c0632228d603ece6a6684c6bdfa8741ef2d316fe7734e84f514`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-0900f4302bf6ea1e65c7f08c (context), flemish-energy-decree-2009/p-1825548ec8a57f7d57daf304 (cited), flemish-energy-decree-2009/p-d902a2464f154da476cdd9c0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ac85b269-8095-40f4-909a-5b347702a908","kind":"reference","title":"EPC ownership-document access and identification retention for VEKA","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-1825548ec8a57f7d57daf304","versionId":"1443493","versionStart":"2022-03-21","quote":"§ 2. Op eenvoudig verzoek krijgen de personeelsleden, vermeld in paragraaf 1, van de gemeente, het kadaster en de bewaarder der hypotheken, elk voor hun ambtsgebied, kosteloos toegang tot of een kopie van al de documenten betreffende de eigendom en het gebruik van gebouwen, die krachtens artikel 11.2.1, § 1, over een energieprestatiecertificaat dienen te beschikken."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-1825548ec8a57f7d57daf304","versionId":"1443493","versionStart":"2022-03-21","quote":"De personeelsleden, vermeld in paragraaf 1, kunnen voor de unieke identificatie van de eigenaar van een gebouw, die krachtens artikel 11.2.1, § 1, over een energieprestatiecertificaat dient te beschikken, aan de gemeente of het kadaster het ondernemingsnummer, het rijksregisternummer of het vreemdelingennummer opvragen en gebruiken."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-1825548ec8a57f7d57daf304","versionId":"1443493","versionStart":"2022-03-21","quote":"Voor de verwerking van deze persoonsgegevens geldt een bewaartermijn die duurt tot vijf jaar na de dag waarop het dossier is afgesloten, en in elk geval een bewaartermijn van maximaal tien jaar. Het VEKA is de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming."}],"actor":{"text":"VEKA inspection staff, municipality, cadastre and mortgage registrar","evidenceIds":["e1","e2","e3"]},"action":{"text":"On request provide free access or copies of ownership and use documents for buildings required to have EPC; VEKA staff may request and use specified identifiers from municipality or cadastre.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Inspection under article 13.1.5 §1; building subject to article 11.2.1 §1 EPC requirement.","evidenceIds":["e1","e2","e3"]}],"timing":[{"text":"Personal data kept until five years after file closure, maximum ten years.","evidenceIds":["e1","e2","e3"]}],"limitations":["Article 13.1.5 §2. VEKA is controller; does not authorise a private application to access registry identifiers.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-ace5999d-44cf-4e16-ad51-dc7825ef03ab

- inputSha256: `6bd6500e692583fbd13d3e9fba9336b00ae0540a56a1db196cb1a73a4a1c352a`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-dc0111287a8ad2bdcb606fa2 (context), flemish-energy-decree-2009/p-ac7b6205303a0c239b869569 (cited), flemish-energy-decree-2009/p-825cb6ff052f0bb67672f56b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ace5999d-44cf-4e16-ad51-dc7825ef03ab","kind":"financial","title":"Legacy green certificate supplementary five-year support","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-ac7b6205303a0c239b869569","versionId":"1490020","versionStart":"2023-12-17","quote":"In afwijking van het tweede en derde lid, krijgt een productie-installatie met startdatum voor 1 januari 2013 aanvullend een aantal groenestroomcertificaten gedurende de periode van vijf jaar na het verstrijken van de periode, vermeld in het tweede en derde lid, op basis van een bandingfactor die berekend is voor het deel van de oorspronkelijke investering of van eventuele extra investeringen in de installatie, dat op het moment van het verstrijken van de periode, vermeld in het tweede en derde lid, nog niet is afgeschreven. Ook indien er geen oorspronkelijke investering of extra investeringen zijn die nog niet zijn afgeschreven, wordt een bandingfactor berekend. Daarbij worden dan geen investeringskosten in rekening gebracht. De extra investeringen zijn uitgevoerd en in gebruik genomen voor 1 juli 2013. De waarde van de extra, nog niet volledig afgeschreven investeringen wordt enkel in rekening gebracht indien die minstens :"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-ac7b6205303a0c239b869569","versionId":"1490020","versionStart":"2023-12-17","quote":"a) [... (vernietigd arrest Grondwettelijk Hof nr. 8/2014 van 23 januari 2014)]"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-ac7b6205303a0c239b869569","versionId":"1490020","versionStart":"2023-12-17","quote":"b) 100.000 euro bedraagt; en"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-ac7b6205303a0c239b869569","versionId":"1490020","versionStart":"2023-12-17","quote":"c) uitsluitend essentiële componenten betreft met het oog op groenestroomproductie."},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-ac7b6205303a0c239b869569","versionId":"1490020","versionStart":"2023-12-17","quote":"Het aantal groenestroomcertificaten dat gedurende de periode, vermeld in het vierde lid, voor elke 1 000 kWh elektriciteit die wordt opgewekt uit hernieuwbare energiebronnen in installaties met startdatum voor 1 januari 2013 wordt toegekend, is gelijk aan 1, vermenigvuldigd met de voor die installatie van toepassing zijnde bandingfactor. De bandingfactor is in dit geval maximaal gelijk aan 1. De periode, vermeld in het vierde lid, kan eenmalig met vijf jaar worden verlengd voor zover nog altijd aan de voorwaarden, vermeld in het vierde lid wordt voldaan. Voor die nieuwe periode wordt een nieuwe bandingfactor berekend die maximaal gelijk is aan Btot voor het lopende kalenderjaar. De eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen kan aan het VEKA een verlenging van de steunperiode, vermeld in het vierde lid, aanvragen voor de eerste vijfjarige periode uiterlijk zes maanden na het verstrijken van de periode, vermeld in het tweede lid, indien geen verlenging op basis van het derde lid werd verkregen of uiterlijk zes maanden na het verstrijken van de termijn van verlenging, vermeld in het derde lid, indien wel een verlenging op basis van het derde lid werd verkregen, of als de aanvraag tot verlenging op basis van het derde lid door het VEKA werd geweigerd uiterlijk zes maanden vanaf die weigering. De eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen kan aan het VEKA een tweede vijfjarige periode, vermeld in dit lid, aanvragen uiterlijk zes maanden na het verstrijken van de eerste vijfjarige periode vermeld in het vierde lid."},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-ac7b6205303a0c239b869569","versionId":"1490020","versionStart":"2023-12-17","quote":"Het VEKA oordeelt of een aanvraag, vermeld in het derde, vierde of vijfde lid, van de eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen gegrond is. De eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen levert daarvoor de vereiste bewijsstukken aan het VEKA. De eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen stelt op eenvoudig verzoek alle benodigde aanvullende informatie aan het VEKA ter beschikking. Wanneer de eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen een aanvraag tot verlenging, als vermeld in het vierde lid, indient zonder dat eerder een aanvraag tot verlenging, vermeld in het derde lid, werd ingediend, dan verliest deze installatie alle rechten tot verlenging van de steunperiode die ze kan verkrijgen op grond van het derde lid."}],"actor":{"text":"Owner or designated person and VEKA","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"action":{"text":"Calculate supplementary certificates based on banding factor for undepreciated original and qualifying additional investments; calculate factor without investment costs when none remain; submit evidence and apply for supplementary periods.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"Legacy installation; additional investments executed and commissioned before 1 July 2013; qualifying undepreciated additional investments at least EUR 100,000 and exclusively essential green production components.","evidenceIds":["e1","e2","e3","e4","e5","e6"]}],"exceptions":[{"text":"Point a of archived investment conditions annulled by Constitutional Court judgment 8/2014; do not reinstate it.","evidenceIds":["e1","e2","e3","e4","e5","e6"]}],"timing":[{"text":"First five-year period following prior period; one further five-year extension possible subject to conditions; apply within six months of relevant expiry or refusal trigger in paragraph 5; second application within six months after first five-year period.","evidenceIds":["e1","e2","e3","e4","e5","e6"]}],"quantities":[{"text":"One multiplied by applicable banding factor per 1,000 kWh; first factor maximum 1; further period maximum Btot for current calendar year.","evidenceIds":["e1","e2","e3","e4","e5","e6"]}],"limitations":["Article 7.1.1.. Verify operative version, precise referenced conditions, implementing rules and project-specific classification. Historical dates, rates and support periods do not establish current eligibility. Where a schedule is cited, use exact source rows, not this summary.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-ad6cb7da-2cb3-4f2e-b6e9-18943583a520

- inputSha256: `1f58ff1f2a6cf6982858fffe6418f096d75eef7ac86e8c793e6014701a0c7374`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-27025aab56b416d18e7fb364 (context), flemish-energy-decree-2009/p-a8962c1549b1c1b6dba399c4 (cited), flemish-energy-decree-2009/p-00b4e3e3c07c4334ba62850b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ad6cb7da-2cb3-4f2e-b6e9-18943583a520","kind":"reference","title":"Potential scope of thermal network technical regulations","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-a8962c1549b1c1b6dba399c4","versionId":"1507384","versionStart":"2025-01-01","quote":"§ 2. Het technisch reglement, vermeld in paragraaf 1, kan voor het beheer van, de toegang tot en de aansluiting op het net onder meer de volgende bepalingen bevatten:"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-a8962c1549b1c1b6dba399c4","versionId":"1507384","versionStart":"2025-01-01","quote":"1° de technische en operationele regels die verbonden zijn aan de taken die behoren tot het beheer van het warmte- of koudenet, vermeld in artikel 4/1.1.1;"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-a8962c1549b1c1b6dba399c4","versionId":"1507384","versionStart":"2025-01-01","quote":"2° de verplichtingen die opgelegd zijn aan warmte- of koudeproducenten, warmte- of koudeleveranciers, tussenpersonen bij de levering van thermische energie, afnemers van thermische energie, eindgebruikers van thermische energie, aanvragers van toegang tot het warmte- of koudenet en aanvragers van een aansluiting op het warmte- of koudenet, om de warmte- of koudenetbeheerder in staat te stellen zijn warmte- of koudenet zo kwaliteitsvol mogelijk te beheren, inclusief de vereisten die opgelegd zijn aan iedere warmte- of koudeleverancier in het Vlaamse Gewest;"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-a8962c1549b1c1b6dba399c4","versionId":"1507384","versionStart":"2025-01-01","quote":"3° de regels voor de uitwisseling van gegevens tussen de warmte- of koudebeheerders, de warmte- of koudeproducenten, de warmte- of koudeleveranciers, en de tussenpersonen bij de levering van thermische energie, afnemers van thermische energie, eindgebruikers van thermische energie;"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-a8962c1549b1c1b6dba399c4","versionId":"1507384","versionStart":"2025-01-01","quote":"4° de regels die opgelegd zijn aan warmte- of koudeleveranciers, tussenpersonen bij de levering van thermische energie en warmte- of koudenetbeheerders bij klantenwissels, verhuizing, bewoning naar een nieuwe of verzegelde woning, verzegeling, afsluiting, de beëindiging van een leveringscontract, de opname en rechtzetting van meterstanden en de allocatie en reconciliatie, inclusief de financiële verrekeningen;"},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-a8962c1549b1c1b6dba399c4","versionId":"1507384","versionStart":"2025-01-01","quote":"5° de eventuele technische uitvoeringsregels bij openbaredienstverplichtingen die opgelegd zijn aan warmte- of koudeleveranciers, tussenpersonen bij de levering van thermische energie of warmte- of koudenetbeheerders op grond van dit decreet;"},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-a8962c1549b1c1b6dba399c4","versionId":"1507384","versionStart":"2025-01-01","quote":"6° de informatieverplichtingen of de voorafgaande goedkeuring door de Vlaamse Nutsregulator van de operationele regels, de algemene voorwaarden, de typeovereenkomsten, de formulieren en de procedures die gebruikt worden door de warmte- of koudenetbeheerder ten aanzien van warmte- of koudeleveranciers , tussenpersonen bij de levering van thermische energie, afnemers van thermische energie en eindgebruikers van thermische energie;"},{"id":"e8","sourceId":"flemish-energy-decree-2009","passageId":"p-a8962c1549b1c1b6dba399c4","versionId":"1507384","versionStart":"2025-01-01","quote":"7° de prioriteit die in voorkomend geval moet worden gegeven aan kwalitatieve warmte-krachtinstallaties en aan productie-installaties van groene warmte;"},{"id":"e9","sourceId":"flemish-energy-decree-2009","passageId":"p-a8962c1549b1c1b6dba399c4","versionId":"1507384","versionStart":"2025-01-01","quote":"8° de verplichting voor de warmte- of koudenetbeheerders om informatie te verstrekken aan de Vlaamse Nutsregulator over de beoordeling die ze uitvoeren van het potentieel voor energie-efficiëntie van hun netinfrastructuur, in het bijzonder wat betreft vervoer van thermische energie, beheer van de belasting van het net en interoperabiliteit, en de aansluiting op installaties voor energieopwekking, inclusief de toegangsmogelijkheden voor micro-energiegeneratoren."}],"actor":{"text":"Thermal network technical regulation authority","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9"]},"action":{"text":"May regulate operation, access, connection, participant duties, data exchange, customer switching, relocation, disconnection, metering, financial reconciliation, public-service implementation, approvals, renewable priorities and energy-efficiency assessment information.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9"]},"limitations":["Article 4/1.2.1. assigned blocks 2–10. Verify cross-referenced provisions, actual implementing rules, operative version and actor classification. Historical dates and monetary amounts are not verified current entitlements or sanctions. Delegated authority is not automatic permission.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-ad7d8f78-c121-4e61-adb4-1cb5051a1f95

- inputSha256: `38f05be45a8cbec06269bcb3883179d9573d49921ea91d2b14d59f38d764f931`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-a45050259a14c5d617c6cb0e (context), flemish-energy-decree-2009/p-bd8a28f7da5626fe4dac17c3 (cited), flemish-energy-decree-2009/p-8f59e1d969695e84931599d6 (cited), flemish-energy-decree-2009/p-821cde95edd32b050da68657 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ad7d8f78-c121-4e61-adb4-1cb5051a1f95","kind":"exception","title":"Historical EPB reporter recognition transition","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-bd8a28f7da5626fe4dac17c3","versionId":"1413993","versionStart":"2021-01-01","quote":"§ 1. In afwijking van artikel 10.1.3, § 1, kan de Vlaamse Regering voor verslaggevers die zich voor 1 januari 2015 als zodanig al in de energieprestatiedatabank geregistreerd hebben en die minstens één startverklaring of één EPB-aangifte ingediend hebben, uitzonderingen toestaan op de erkenningsvoorwaarden."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-8f59e1d969695e84931599d6","versionId":"1413993","versionStart":"2021-01-01","quote":"§ 2. In afwijking van artikel 11.1.6/1, § 1, tweede lid, beschikken verslaggevers over een termijn tot en met 30 juni 2017 om de mandaten, functies of activiteiten die tot de onverenigbaarheid, vermeld in artikel 11.1.6/1, § 1, tweede lid, aanleiding geven neer te leggen, en om desgevallend hun statuten aan te passen. Als de verslaggever nalaat de onverenigbare mandaten of functies neer te leggen, dan kan het VEKA de erkenning intrekken."}],"actor":{"text":"Flemish Government, EPB reporters and VEKA","evidenceIds":["e1","e2"]},"action":{"text":"Government may allow exceptions to recognition conditions for qualifying pre-2015 reporters; historical transition allowed time to relinquish incompatible functions and adapt statutes, with possible withdrawal of recognition for failure.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Registered before 1 January 2015 and submitted at least one start declaration or EPB declaration for recognition exception.","evidenceIds":["e1","e2"]}],"timing":[{"text":"Incompatibility transition deadline 30 June 2017 inclusive.","evidenceIds":["e1","e2"]}],"limitations":["Article 15.3.5/6. Historical delegated exceptions not a current general recognition waiver.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-adc048e3-1d0f-43ee-8da2-3b1bdb303c99

- inputSha256: `8f86e00de566c7dcae87913e3696aa96fe43bd2ce5cadc77efa73dc5edc68817`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-dfeb62cf8896024d4cdb35d9 (context), flemish-energy-decree-2009/p-e87bc297833f92af433a859a (cited), flemish-energy-decree-2009/p-b5f68aff93354ee2e9f6b619 (cited), flemish-energy-decree-2009/p-359f385f40dd028264388649 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-adc048e3-1d0f-43ee-8da2-3b1bdb303c99","kind":"reference","title":"EPB declarant K-level deviation and allocation between units","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-e87bc297833f92af433a859a","versionId":"1490045","versionStart":"2023-12-17","quote":"1.1.2 Afwijking op het vlak van de globale thermische isolatie (K-peil)"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-e87bc297833f92af433a859a","versionId":"1490045","versionStart":"2023-12-17","quote":"Als in de EPB-aangifte wordt opgegeven dat niet voldaan is aan een of meer eisen i.v.m het K-peil, wordt voor elke overschrijding de overeenkomstige afwijking op het vlak van thermische isolatie, uitgedrukt in W/K, als volgt bepaald:"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-e87bc297833f92af433a859a","versionId":"1490045","versionStart":"2023-12-17","quote":"0.01(Kaangifte-Keis)AT,aangifte"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-b5f68aff93354ee2e9f6b619","versionId":"1490045","versionStart":"2023-12-17","quote":"Kaangifte de in de EPB-aangifte vermelde waarde van het K-peil;"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-b5f68aff93354ee2e9f6b619","versionId":"1490045","versionStart":"2023-12-17","quote":"Keis de maximaal toegestane waarde van het K-peil voor de betreffende bestemming;"},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-b5f68aff93354ee2e9f6b619","versionId":"1490045","versionStart":"2023-12-17","quote":"At, aangifte de in de EPB-aangifte vermelde warmteverliesoppervlakte die hoort bij het betreffende K-peil, in m2"},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-b5f68aff93354ee2e9f6b619","versionId":"1490045","versionStart":"2023-12-17","quote":"In afwijking van het eerste lid wordt voor een gebouw dat meerdere EPB-eenheden bevat, (met uitzondering van « aangrenzende onverwarmde ruimten » en « gemeenschappelijke delen ») de boete verdeeld pro rata van het aandeel van de warmteverliesoppervlakte van elk EPB-eenheid in de warmteverliesoppervlakte van het totale K-peilvolume exclusief « gemeenschappelijke delen ». De som van alle effectieve individuele boeten is dan gelijk aan de totale boete berekend voor het geheel."},{"id":"e8","sourceId":"flemish-energy-decree-2009","passageId":"p-b5f68aff93354ee2e9f6b619","versionId":"1490045","versionStart":"2023-12-17","quote":"Voor elke overschrijding van het K-peil wordt de overeenkomstige afwijking op het vlak van thermische isolatie voor elk EPB-eenheid dat deel uitmaakt van hetzelfde K-peilvolume, uitgedrukt in W/K, als volgt bepaald :"},{"id":"e9","sourceId":"flemish-energy-decree-2009","passageId":"p-b5f68aff93354ee2e9f6b619","versionId":"1490045","versionStart":"2023-12-17","quote":"0.01(Kaangifte - Keis)AT, aangifte*AT,EPB-eenheid / (AT,aangifte - AT,GD)"},{"id":"e10","sourceId":"flemish-energy-decree-2009","passageId":"p-b5f68aff93354ee2e9f6b619","versionId":"1490045","versionStart":"2023-12-17","quote":"de in de EPB-aangifte vermelde waarde van het K-peil;"},{"id":"e11","sourceId":"flemish-energy-decree-2009","passageId":"p-b5f68aff93354ee2e9f6b619","versionId":"1490045","versionStart":"2023-12-17","quote":"de maximaal toegestane waarde van het K-peil voor het betreffende K-peilvolume;"},{"id":"e12","sourceId":"flemish-energy-decree-2009","passageId":"p-b5f68aff93354ee2e9f6b619","versionId":"1490045","versionStart":"2023-12-17","quote":"de in de EPB-aangifte vermelde warmteverliesoppervlakte van het betreffende K-peilvolume, in m2;"},{"id":"e13","sourceId":"flemish-energy-decree-2009","passageId":"p-b5f68aff93354ee2e9f6b619","versionId":"1490045","versionStart":"2023-12-17","quote":"de in de EPB-aangifte vermelde warmteverliesoppervlakte van het betreffende EPB-eenheid, in m2;"},{"id":"e14","sourceId":"flemish-energy-decree-2009","passageId":"p-b5f68aff93354ee2e9f6b619","versionId":"1490045","versionStart":"2023-12-17","quote":"de in de EPB-aangifte vermelde warmteverliesoppervlakte van de « gemeenschappelijke delen » binnen het betreffende K-peilvolume, in m2;\";"}],"actor":{"text":"Authority calculating administrative fine for EPB declarant","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14"]},"action":{"text":"Calculate declared K-level excess in W/K using 0.01 times difference between declared and maximum K-level times declared heat-loss area; for multiple eligible units in same K-level volume allocate pro rata to heat-loss areas excluding common parts as specified.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14"]},"conditions":[{"text":"EPB declaration indicates noncompliance with K-level requirement.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14"]}],"exceptions":[{"text":"Multi-unit allocation excludes adjacent unheated rooms and common parts as specified; sum of effective individual fines equals total fine.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14"]}],"limitations":["Annex part 1 section 1.1.2; check area definitions and original formula typography.","Archived wording only; verify authentic publication, operative dates, cross-references, calculation notation, units and implementing provisions. Evidence extraction preserves flattened text, not mathematical layout. Independent legal and technical review required; not an executable rule."]}
```

## lk-ae137810-3729-41b8-8ea4-fd9c99cc92df

- inputSha256: `d7addf1f3caef315704c71c4ce313a1e064310613972774f60b92e8bda8e1975`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-8c63eada461a88632e0056c2 (context), flemish-energy-decree-2009/p-dcdfad86575b93c9e208b628 (cited), flemish-energy-decree-2009/p-3a4205b9c286a75fcfcc540a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ae137810-3729-41b8-8ea4-fd9c99cc92df","kind":"obligation","title":"Conformity of non-designated electricity and gas networks","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-dcdfad86575b93c9e208b628","versionId":"1507439","versionStart":"2025-01-01","quote":"Elke beheerder van een elektriciteitslijn, aardgasleiding of net voor distributie van elektriciteit of aardgas dat niet wordt uitgebaat door een door de Vlaamse Nutsregulator aangewezen distributienetbeheerder en dat geen op 1 juli 2011 bestaande directe lijn of directe leiding is, moet zich conformeren aan de bepalingen van dit decreet door, naargelang het geval :"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-dcdfad86575b93c9e208b628","versionId":"1507439","versionStart":"2025-01-01","quote":"1° het voldoen aan de bepalingen van artikelen 4.7.2 en 4.7.3, als het net een toegelaten privédistributienet betreft, als vermeld in artikel 4.7.1, § 2;"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-dcdfad86575b93c9e208b628","versionId":"1507439","versionStart":"2025-01-01","quote":"2° de overdracht van het beheer van het distributienet aan de distributienetbeheerder, als het net een niet-toegelaten privédistributienet betreft, binnen redelijke termijn zodra een achterliggende netgebruiker of een leverancier op vraag van en voor rekening van een achterliggende afnemer, zijn rechten wil uitoefenen;"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-dcdfad86575b93c9e208b628","versionId":"1507439","versionStart":"2025-01-01","quote":"3° het melden als gesloten distributienet overeenkomstig artikel 15.3.5/1 en het voldoen aan de bepalingen van artikelen 4.6.2 tot en met 4.6.9, waarbij de artikelen 4.6.3, 8° tot en met 12°, 4.6.8 en 4.6.9 slechts van toepassing zijn binnen redelijke termijn zodra een achterliggende netgebruiker of een leverancier op vraag van en voor rekening van een achterliggende afnemer zijn rechten wil uitoefenen."}],"actor":{"text":"Operator of covered electricity line, gas pipe or distribution network","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Comply with private-network provisions if permitted, transfer unauthorised private network management to distribution operator within reasonable period upon specified exercise of rights, or notify closed distribution network and comply with referenced provisions.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Not operated by designated distribution operator; not direct line or pipe existing on 1 July 2011.","evidenceIds":["e1","e2","e3","e4"]}],"exceptions":[{"text":"Specified closed-network provisions apply within reasonable period upon downstream user or supplier exercising rights as stated.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Article 15.3.5/2. assigned blocks 1–4. Verify cross-referenced provisions, actual implementing rules, operative version and actor classification. Historical dates and monetary amounts are not verified current entitlements or sanctions. Delegated authority is not automatic permission.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-ae3f4d18-2019-4efe-a1bd-2d930ba78f07

- inputSha256: `ce82d9db871bbcb9d0fc822f8539fc6bc8d5b3aee5a3c1cb4f70fcfadcab6de3`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-983107220d2c4954c9cd71fa (context), flemish-energy-decree-2009/p-08bcfbd3f1830073f55abce8 (cited), flemish-energy-decree-2009/p-9276d9edee8b9a338815cd19 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ae3f4d18-2019-4efe-a1bd-2d930ba78f07","kind":"exception","title":"Thermal production project transition at 1 January 2018","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-08bcfbd3f1830073f55abce8","versionId":"1375252","versionStart":"2019-06-21","quote":"Artikel 4.1.8, § 2, is niet van toepassing op de productie van thermische energie in projecten die op datum 1 januari 2018 al in aanbouw of operationeel zijn, of waarvoor op die datum de nodige vergunningen werden verkregen."}],"actor":{"text":"Covered thermal energy production project","evidenceIds":["e1"]},"action":{"text":"Exclude application of article 4.1.8 §2 where statutory transition applies.","evidenceIds":["e1"]},"conditions":[{"text":"Project already under construction or operational on 1 January 2018, or required permits obtained on that date.","evidenceIds":["e1"]}],"limitations":["Article 15.3.5/14. Verify referenced provision and project status; historical transition, not general exemption.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-af0e82cf-e1ea-4f20-a851-b4c01a0e321f

- inputSha256: `67a42395756a5ff4dc9fa8a7aaddaaa7fd676fb975450c5b40f5af7852d268d5`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-da443c5837b97a3caffcd889 (context), flemish-energy-decree-2009/p-497eb5078a3e10484b4a1221 (cited), flemish-energy-decree-2009/p-4841577d094613b2564379a4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-af0e82cf-e1ea-4f20-a851-b4c01a0e321f","kind":"financial","title":"Delegated higher energy support for protected consumers","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-497eb5078a3e10484b4a1221","versionId":"1439176","versionStart":"2022-07-01","quote":"De Vlaamse Regering kan bepalen dat beschermde afnemers recht hebben op een tegemoetkoming die minstens 20 % hoger is dan de tegemoetkoming voor dezelfde aankoop of in aanmerking komende kosten, die gegeven wordt aan natuurlijke personen die geen beschermde afnemer zijn."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-497eb5078a3e10484b4a1221","versionId":"1439176","versionStart":"2022-07-01","quote":"Onder voorbehoud van de toepassing van het eerste lid kunnen de tegemoetkomingen aan een beschermde afnemer maximaal 100 % van de in aanmerking komende kosten bedragen."}],"actor":{"text":"Flemish Government","evidenceIds":["e1","e2"]},"action":{"text":"May determine that protected consumers receive support at least 20% higher than that for nonprotected natural persons for the same purchase or eligible costs.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Protected consumer and relevant support measure.","evidenceIds":["e1","e2"]}],"exceptions":[{"text":"Subject to first paragraph, support for protected consumers may amount to no more than 100% of eligible costs.","evidenceIds":["e1","e2"]}],"quantities":[{"text":"At least 20% higher if the delegated measure applies; stated maximum 100% of eligible costs subject to the first paragraph.","evidenceIds":["e1","e2"]}],"limitations":["Article 8.7.3. Enabling provision, not an unconditional premium or current grant rate.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-energy-decree-2009 p-fc5712f058a013e3bd118ede (context by lk-ab3c253d-552b-40cb-a59a-8d9028da2711)

```text
§ 2. De Vlaamse Nutsregulator onderzoekt het tariefvoorstel, beslist over de goedkeuring ervan en deelt zijn gemotiveerde beslissing mee aan de distributienetbeheerder met inachtneming van de indienings- en goedkeuringsprocedure voor de tariefvoorstellen.
```

### flemish-energy-decree-2009 p-0506af4db383af3b72bca235 (cited by lk-ab3c253d-552b-40cb-a59a-8d9028da2711)

```text
§ 3. De Vlaamse Nutsregulator stelt de indienings- en goedkeuringsprocedure voor de tariefvoorstellen op met akkoord van en in samenspraak met de distributienetbeheerders. Bij gebrek aan een akkoord is de procedure als volgt:
1° de distributienetbeheerder dient binnen dertig dagen op voorstel van de Vlaamse Nutsregulator zijn tariefvoorstel in voor het volgende jaar in de vorm van het rapporteringsmodel dat de Vlaamse Nutsregulator vaststelt overeenkomstig artikel 4.1.32, § 1, 1° ;
2° de distributienetbeheerder bezorgt het tariefvoorstel in één exemplaar met een aangetekende brief aan de Vlaamse Nutsregulator of geeft het af tegen ontvangstbewijs. De distributienetbeheerder bezorgt tegelijk een elektronische versie van het tariefvoorstel dat de Vlaamse Nutsregulator kan bewerken;
3° binnen vijftien dagen na de ontvangst van het tariefvoorstel bevestigt de Vlaamse Nutsregulator aan de distributienetbeheerder met een aangetekende brief of door afgifte tegen ontvangstbewijs, alsook per e-mail, dat het dossier volledig is of bezorgt de distributienetbeheerder een lijst van aanvullende inlichtingen of vragen die de distributienetbeheerder moet verstrekken of beantwoorden. Binnen vijftien dagen na ontvangst van de voormelde lijst, verstrekt de distributienetbeheerder de gevraagde aanvullende inlichtingen, antwoorden en, in voorkomend geval, een aangepast tariefvoorstel met een aangetekende brief of door afgifte tegen ontvangstbewijs, en tegelijk op elektronische wijze aan de Vlaamse Nutsregulator. De onder dit punt vermelde procedure tot bekomen van bijkomende inlichtingen kan herhaald worden indien de Vlaamse Nutsregulator dit nuttig acht;
4° binnen vijftien dagen na ontvangst van het tariefvoorstel, vermeld in punt 2°, of, in voorkomend geval, binnen vijftien dagen na ontvangst van de laatste antwoorden en de laatste aanvullende inlichtingen en, in voorkomend geval, een aangepast tariefvoorstel, van de distributienetbeheerder, vermeld in punt 3°, brengt de Vlaamse Nutsregulator de distributienetbeheerder met een aangetekende brief of door afgifte tegen ontvangstbewijs, en tegelijk op elektronische wijze op de hoogte van zijn ontwerp van beslissing over het tariefvoorstel in kwestie. Ingeval de Vlaamse Nutsregulator in zijn ontwerp beslist tot weigering van het tariefvoorstel geeft de Vlaamse Nutsregulator op gemotiveerde wijze aan welke punten de distributienetbeheerder moet aanpassen overeenkomstig de tariefmethodologie om een beslissing tot goedkeuring van de Vlaamse Nutsregulator te verkrijgen;
5° als de Vlaamse Nutsregulator een ontwerp van beslissing tot weigering van het tariefvoorstel aan de distributienetbeheerder bezorgt, kan de distributienetbeheerder binnen vijftien dagen na ontvangst van dat ontwerp van beslissing zijn bezwaren daarover meedelen aan de Vlaamse Nutsregulator. Die bezwaren worden afgegeven tegen ontvangstbewijs of met een aangetekende brief verzonden aan de Vlaamse Nutsregulator, en tegelijk op elektronische wijze. De distributienetbeheerder kan binnen vijftien dagen na ontvangst van het ontwerp van beslissing tot weigering van het tariefvoorstel, zijn aangepaste tariefvoorstel in één exemplaar met een aangetekende brief of door afgifte met ontvangstbewijs aan de Vlaamse Nutsregulator bezorgen. De distributienetbeheerder bezorgt tegelijk een elektronische kopie aan de Vlaamse Nutsregulator. Binnen vijftien dagen nadat de Vlaamse Nutsregulator het ontwerp van de beslissing over het tariefvoorstel of, in voorkomend geval, binnen vijftien dagen na ontvangst van de bezwaren en in voorkomend geval het aangepaste tariefvoorstel, heeft verzonden, brengt de Vlaamse Nutsregulator de distributienetbeheerder met een aangetekende brief of door afgifte tegen ontvangstbewijs, alsook elektronisch, op de hoogte van zijn beslissing tot goedkeuring of weigering van het in voorkomend geval aangepaste tariefvoorstel;
6° als de distributienetbeheerder zijn verplichtingen niet nakomt binnen de termijnen, vermeld in de punten 1° tot 5°, of als de Vlaamse Nutsregulator een beslissing heeft genomen tot weigering van het tariefvoorstel of tot weigering van het aangepaste tariefvoorstel, zijn voorlopige tarieven die de Vlaamse Nutsregulator oplegt, van kracht, tot de distributienetbeheerder zijn verplichtingen, vermeld in de punten 1° tot 5°, alsnog is nagekomen, tot alle rechtsmiddelen van de distributienetbeheerder of van de Vlaamse Nutsregulator zijn uitgeput, of tot over de twistpunten tussen de Vlaamse Nutsregulator en de distributienetbeheerder een akkoord wordt bereikt. De Vlaamse Nutsregulator is bevoegd om te besluiten tot passende compenserende maatregelen als de definitieve tarieven afwijken van de voorlopige tarieven.
```

### flemish-energy-decree-2009 p-1fc515686d71589290e77db1 (context by lk-ab3c253d-552b-40cb-a59a-8d9028da2711)

```text
§ 4. Onverminderd de mogelijkheid van de Vlaamse Nutsregulator om de tarieven gedurende de reguleringsperiode te allen tijde en in afwijking van de termijnen uit de procedure, vermeld in paragraaf 3, op eigen initiatief te wijzigen, kan een distributienetbeheerder, voor zover dat strikt noodzakelijk wordt geacht, binnen de reguleringsperiode een gemotiveerde vraag tot herziening van zijn tarieven ter goedkeuring voorleggen aan de Vlaamse Nutsregulator. Het gemotiveerd verzoek tot herziening van de tarieven houdt rekening met de tariefmethodologie, zonder de integriteit van de bestaande tariefstructuur te wijzigen. Het gemotiveerd verzoek tot herziening van de tarieven wordt door de distributienetbeheerder ingediend en door de Vlaamse Nutsregulator behandeld overeenkomstig de geldende procedure, vermeld in paragraaf 3.
```

### flemish-energy-decree-2009 p-bbcce2fe3da826a901feb9bd (context by lk-abf94503-3706-4b35-b654-630332e91879)

```text
§ 3. Jaarlijks rapporteert de Vlaamse Regering aan het Vlaams Parlement over de gesloten energiebeleidsovereenkomsten.
```

### flemish-energy-decree-2009 p-3e8e8046cf6395509a3f2bf7 (cited by lk-abf94503-3706-4b35-b654-630332e91879)

```text
De Vlaamse Regering kan een steunprogramma opstellen met tegemoetkomingen ten voordele van natuurlijke personen die niet in aanmerking komen voor een tegemoetkoming als onderneming voor :
1° de toepassing van energiezuinige producten, technieken en systemen;
2° een rationeel energiebeheer;
3° de toepassing van hernieuwbare energietechnologieën.
```

### flemish-energy-decree-2009 p-61087a4225f67341177b8384 (context by lk-abf94503-3706-4b35-b654-630332e91879)

```text
De Vlaamse Regering kan een steunprogramma opstellen met tegemoetkomingen ten voordele van ondernemingen voor :
1° de toepassing van energiezuinige producten, technieken en systemen;
2° een rationeel energiebeheer;
3° de toepassing van hernieuwbare energietechnologieën;
4° het ondernemen van haalbaarheidsstudies voor de toepassing van energiezuinige producten, technieken en systemen of voor de toepassing van hernieuwbare energietechnologieën.
```

### flemish-energy-decree-2009 p-0900f4302bf6ea1e65c7f08c (context by lk-ac85b269-8095-40f4-909a-5b347702a908)

```text
§1. De personeelsleden van het VEKA zijn bevoegd om de nodige controles met betrekking tot het energieprestatiecertificaat uit te voeren en om overtredingen van de bepalingen van hoofdstuk II van titel XI en de uitvoeringsbesluiten ervan op te sporen en vast te stellen door een verslag van vaststelling.
Om alle nodige opsporingen en vaststellingen te verrichten, hebben de vermelde personeelsleden toegang tot de bouwplaats en de gebouwen. Tot de bewoonde gebouwen hebben ze echter alleen toegang als ze aan een van de volgende voorwaarden voldoen:
1° ze hebben de voorafgaande en schriftelijke toestemming van de bewoner of een daartoe gemachtigd persoon gekregen;
2° ze werden ertoe voorafgaandelijk en schriftelijk gemachtigd door de politierechter. In dat geval hebben de genoemde personeelsleden alleen toegang tussen vijf uur 's morgens en eenentwintig uur 's avonds.
```

### flemish-energy-decree-2009 p-1825548ec8a57f7d57daf304 (cited by lk-ac85b269-8095-40f4-909a-5b347702a908)

```text
§ 2. Op eenvoudig verzoek krijgen de personeelsleden, vermeld in paragraaf 1, van de gemeente, het kadaster en de bewaarder der hypotheken, elk voor hun ambtsgebied, kosteloos toegang tot of een kopie van al de documenten betreffende de eigendom en het gebruik van gebouwen, die krachtens artikel 11.2.1, § 1, over een energieprestatiecertificaat dienen te beschikken.
De personeelsleden, vermeld in paragraaf 1, kunnen voor de unieke identificatie van de eigenaar van een gebouw, die krachtens artikel 11.2.1, § 1, over een energieprestatiecertificaat dient te beschikken, aan de gemeente of het kadaster het ondernemingsnummer, het rijksregisternummer of het vreemdelingennummer opvragen en gebruiken.
Voor de verwerking van deze persoonsgegevens geldt een bewaartermijn die duurt tot vijf jaar na de dag waarop het dossier is afgesloten, en in elk geval een bewaartermijn van maximaal tien jaar. Het VEKA is de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming.
```

### flemish-energy-decree-2009 p-d902a2464f154da476cdd9c0 (context by lk-ac85b269-8095-40f4-909a-5b347702a908)

```text
3. Afrondingsregels bij het bepalen van de administratieve geldboete
Bij het berekenen van de afwijkingen worden volgende afrondingen toegepast:
- De oppervlakte A (m2) wordt afgerond tot op twee cijfers na de komma;
- Het volume V (m3) wordt afgerond tot op drie cijfers na de komma;
- De warmtedoorgangscoëfficiënt U (W/m2.K) wordt afgerond tot op twee cijfers na de komma;
- De warmteweerstand R (m2.K/W) wordt afgerond tot op twee cijfers na de komma;
- Het K-peil (-) is een geheel getal;
- Het karakteristiek jaarlijks primair energieverbruik Ekarakteristiek jaarlijks primair energieverbruik (MJ) wordt afgerond tot een geheel getal;
- De indicator voor oververhitting I (Kh) wordt afgerond tot een natuurlijk getal;
- Het ventilatiedebiet V (m3/h) is een geheel getal;
- De jaarlijkse netto-energiebehoefte voor verwarming Q (kWh/m².jaar) wordt afgerond tot op twee cijfers na de komma.
- Het S-peil (kWh/m²) is een geheel getal.
```

### flemish-energy-decree-2009 p-dc0111287a8ad2bdcb606fa2 (context by lk-ace5999d-44cf-4e16-ad51-dc7825ef03ab)

```text
§ 3. De Vlaamse Regering kan nadere regels bepalen voor de na te leven voorwaarden, de dossiersamenstelling en de te volgen procedure.
```

### flemish-energy-decree-2009 p-ac7b6205303a0c239b869569 (cited by lk-ace5999d-44cf-4e16-ad51-dc7825ef03ab; excerpt; retrieve the complete passage with source.passages)

```text
[... 420 characters before]
 1 januari 2013 krijgt enkel groenestroomcertificaten gedurende de periode van tien jaar. Indien de installatie in aanmerking komt voor de minimumsteun, vermeld in artikel 7.1.6, en die periode langer is dan tien jaar, krijgt de installatie groenestroomcertificaten gedurende de periode dat de installatie in aanmerking komt voor de minimumsteun.
In afwijking van het tweede lid kan de eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen, aan het VEKA een verlenging van de steunperiode, vermeld in het tweede lid, aanvragen uiterlijk zes maanden na het verstrijken van de periode, vermeld in het tweede lid voor de periode die nodig is om het aantal groenestroomcertificaten te ontvangen dat overeenkomt met het aantal groenestroomcertificaten, toe te kennen volgens het aantal vollasturen dat voor de betreffende projectcategorie en overeenstemmend met het initieel geïnstalleerde nominaal vermogen uit hernieuwbare energiebronnen werd gehanteerd, voor zover:
1° de installatie werd geïnstalleerd en uitgebaat volgens de regels van de kunst;
2° de opwekking van groene stroom niet gebeurt op basis van zonne-energie;
3° het aantal al ontvangen groenestroomcertificaten minstens 5 % ligt onder het aantal groenestroomcertificaten dat overeenkomt met het aantal vollasturen dat voor de betreffende projectcategorie en overeenstemmend met het initieel geïnstalleerde nominaal vermogen uit hernieuwbare energiebronnen werd gehanteerd.
In afwijking van het tweede en derde lid, krijgt een productie-installatie met startdatum voor 1 januari 2013 aanvullend een aantal groenestroomcertificaten gedurende de periode van vijf jaar na het verstrijken van de periode, vermeld in het tweede en derde lid, op basis van een bandingfactor die berekend is voor het deel van de oorspronkelijke investering of van eventuele extra investeringen in de installatie, dat op het moment van het verstrijken van de periode, vermeld in het tweede en derde lid, nog niet is afgeschreven. Ook indien er geen oorspronkelijke investering of extra investeringen zijn die nog niet zijn afgeschreven, wordt een bandingfactor berekend. Daarbij worden dan geen investeringskosten in rekening gebracht. De extra investeringen zijn uitgevoerd en in gebruik genomen voor 1 juli 2013. De waarde van de extra, nog niet volledig afgeschreven investeringen wordt enkel in rekening gebracht indien die minstens :
a) [... (vernietigd arrest Grondwettelijk Hof nr. 8/2014 van 23 januari 2014)]
b) 100.000 euro bedraagt; en
c) uitsluitend essentiële componenten betreft met het oog op groenestroomproductie.
Het aantal groenestroomcertificaten dat gedurende de periode, vermeld in het vierde lid, voor elke 1 000 kWh elektriciteit die wordt opgewekt uit hernieuwbare energiebronnen in installaties met startdatum voor 1 januari 2013 wordt toegekend, is gelijk aan 1, vermenigvuldigd met de voor die installatie van toepassing zijnde bandingfactor. De bandingfactor is in dit geval maximaal gelijk aan 1. De periode, vermeld in het vierde lid, kan eenmalig met vijf jaar worden verlengd voor zover nog altijd aan de voorwaarden, vermeld in het vierde lid wordt voldaan. Voor die nieuwe periode wordt een nieuwe bandingfactor berekend die maximaal gelijk is aan Btot voor het lopende kalenderjaar. De eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen kan aan het VEKA een verlenging van de steunperiode, vermeld in het vierde lid, aanvragen voor de eerste vijfjarige periode uiterlijk zes maanden na het verstrijken van de periode, vermeld in het tweede lid, indien geen verlenging op basis van het derde lid werd verkregen of uiterlijk zes maanden na het verstrijken van de termijn van verlenging, vermeld in het derde lid, indien wel een verlenging op basis van het derde lid werd verkregen, of als de aanvraag tot verlenging op basis van het derde lid door het VEKA werd geweigerd uiterlijk zes maanden vanaf die weigering. De eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen kan aan het VEKA een tweede vijfjarige periode, vermeld in dit lid, aanvragen uiterlijk zes maanden na het verstrijken van de eerste vijfjarige periode vermeld in het vierde lid.
Het VEKA oordeelt of een aanvraag, vermeld in het derde, vierde of vijfde lid, van de eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen gegrond is. De eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen levert daarvoor de vereiste bewijsstukken aan het VEKA. De eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen stelt op eenvoudig verzoek alle benodigde aanvullende informatie aan het VEKA ter beschikking. Wanneer de eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen een aanvraag tot verlenging, als vermeld in het vierde lid, indient zonder dat eerder een aanvraag tot verlenging, vermeld in het derde lid, werd ingediend, dan verliest deze installatie alle rechten tot verlenging van de steunperiode die ze kan verkrijgen op grond van het derde lid.
§1/1. Om de verlengingsaanvragen, vermeld in paragraaf 1, te behandelen en verwerken, betaalt de aanvrager vóór het indienen van de aanvraag een re tributie aan het Energiefonds, vermeld in artikel 3.2.1. De retributie bedraagt 4000 euro.
```

### flemish-energy-decree-2009 p-825cb6ff052f0bb67672f56b (context by lk-ace5999d-44cf-4e16-ad51-dc7825ef03ab)

```text
§ 2. Wat installaties betreft die elektriciteit opwekken uit hernieuwbare energiebronnen met startdatum vanaf 1 januari 2013 en gelegen in het Vlaamse Gewest, worden groenestroomcertificaten toegekend aan de eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen.
In afwijking van het eerste lid worden, als het fotovoltaïsch zonne-energiesysteem in aanmerking komt om te voldoen aan de verplichting, vermeld in artikel 11.1.3, geen groenestroomcertificaten toegekend voor de opwekking van de hoeveelheid elektriciteit uit zonne-energie die nodig is om aan die voorwaarde te voldoen. Voor de hoeveelheid elektriciteit die door het fotovoltaïsche zonne-energiesysteem wordt geproduceerd bovenop de hoeveelheid die nodig is om aan die verplichting, vermeld in artikel 11.1.3, te voldoen, worden wel groenestroomcertificaten toegekend.
Een installatie met startdatum vanaf 1 januari 2013 krijgt enkel groenestroomcertificaten gedurende de afschrijvingsperiode die in de berekeningsmethodiek van de onrendabele top voor die hernieuwbare energietechnologie wordt gehanteerd.
Het aantal groenestroomcertificaten dat wordt toegekend voor elke 1 000 kWh elektriciteit die wordt opgewekt uit hernieuwbare energiebronnen in installaties met startdatum vanaf 1 januari 2013, is gelijk aan 1, vermenigvuldigd met de van toepassing zijnde bandingfactor.
De Vlaamse Regering kan de toekenning van groenestroomcertificaten ook beperken op basis van het aantal vollasturen die gehanteerd worden in de berekeningsmethodiek van de onrendabele top voor die hernieuwbare energietechnologie. De Vlaamse Regering kan daarnaast voor nieuwe installaties en verlengingsaanvragen met betrekking tot de periodes, vermeld in artikel 7.1.1, § 1, vierde en vijfde lid, van bestaande installaties het aantal groenestroomcertificaten begrenzen tot een bepaalde hoeveelheid groenestroomcertificaten.
Bij productie-installaties voor fotovoltaïsche zonne-energie met startdatum vanaf 1 januari 2013 komen uitbreidingen die vanaf 1 september 2019 tot en met 31 december 2022 in dienst genomen zijn en die aangesloten zijn op hetzelfde toegangspunt, waarbij het gezamenlijke maximale vermogen van de omvormers van de installatie na de uitbreiding meer bedraagt dan 5 MW, niet in aanmerking voor het toekennen van groenestroomcertificaten, voor zover niet minstens 36 maanden verstreken zijn vanaf de ingebruikname van de installatie of de ingebruikname van de laatste uitbreiding op dat toegangspunt.
```

### flemish-energy-decree-2009 p-27025aab56b416d18e7fb364 (context by lk-ad6cb7da-2cb3-4f2e-b6e9-18943583a520)

```text
§ 1. De Vlaamse Nutsregulator kan, na voorafgaand stakeholdersoverleg, een ontwerp van technisch reglement opstellen voor het beheer van warmte- of koudenetten. Dat ontwerp van reglement wordt ter consultatie aan de marktpartijen voorgelegd.
```

### flemish-energy-decree-2009 p-a8962c1549b1c1b6dba399c4 (cited by lk-ad6cb7da-2cb3-4f2e-b6e9-18943583a520)

```text
§ 2. Het technisch reglement, vermeld in paragraaf 1, kan voor het beheer van, de toegang tot en de aansluiting op het net onder meer de volgende bepalingen bevatten:
1° de technische en operationele regels die verbonden zijn aan de taken die behoren tot het beheer van het warmte- of koudenet, vermeld in artikel 4/1.1.1;
2° de verplichtingen die opgelegd zijn aan warmte- of koudeproducenten, warmte- of koudeleveranciers, tussenpersonen bij de levering van thermische energie, afnemers van thermische energie, eindgebruikers van thermische energie, aanvragers van toegang tot het warmte- of koudenet en aanvragers van een aansluiting op het warmte- of koudenet, om de warmte- of koudenetbeheerder in staat te stellen zijn warmte- of koudenet zo kwaliteitsvol mogelijk te beheren, inclusief de vereisten die opgelegd zijn aan iedere warmte- of koudeleverancier in het Vlaamse Gewest;
3° de regels voor de uitwisseling van gegevens tussen de warmte- of koudebeheerders, de warmte- of koudeproducenten, de warmte- of koudeleveranciers, en de tussenpersonen bij de levering van thermische energie, afnemers van thermische energie, eindgebruikers van thermische energie;
4° de regels die opgelegd zijn aan warmte- of koudeleveranciers, tussenpersonen bij de levering van thermische energie en warmte- of koudenetbeheerders bij klantenwissels, verhuizing, bewoning naar een nieuwe of verzegelde woning, verzegeling, afsluiting, de beëindiging van een leveringscontract, de opname en rechtzetting van meterstanden en de allocatie en reconciliatie, inclusief de financiële verrekeningen;
5° de eventuele technische uitvoeringsregels bij openbaredienstverplichtingen die opgelegd zijn aan warmte- of koudeleveranciers, tussenpersonen bij de levering van thermische energie of warmte- of koudenetbeheerders op grond van dit decreet;
6° de informatieverplichtingen of de voorafgaande goedkeuring door de Vlaamse Nutsregulator van de operationele regels, de algemene voorwaarden, de typeovereenkomsten, de formulieren en de procedures die gebruikt worden door de warmte- of koudenetbeheerder ten aanzien van warmte- of koudeleveranciers , tussenpersonen bij de levering van thermische energie, afnemers van thermische energie en eindgebruikers van thermische energie;
7° de prioriteit die in voorkomend geval moet worden gegeven aan kwalitatieve warmte-krachtinstallaties en aan productie-installaties van groene warmte;
8° de verplichting voor de warmte- of koudenetbeheerders om informatie te verstrekken aan de Vlaamse Nutsregulator over de beoordeling die ze uitvoeren van het potentieel voor energie-efficiëntie van hun netinfrastructuur, in het bijzonder wat betreft vervoer van thermische energie, beheer van de belasting van het net en interoperabiliteit, en de aansluiting op installaties voor energieopwekking, inclusief de toegangsmogelijkheden voor micro-energiegeneratoren.
```

### flemish-energy-decree-2009 p-00b4e3e3c07c4334ba62850b (context by lk-ad6cb7da-2cb3-4f2e-b6e9-18943583a520)

```text
§ 3. Het technisch reglement, vermeld in paragraaf 1, is onderworpen aan de goedkeuring van de Vlaamse Regering. In voorkomend geval wordt de beslissing tot niet-goedkeuring onverwijld meegedeeld aan de Vlaamse Nutsregulator, die, rekening houdend met de opmerkingen van de Vlaamse Regering, de gevraagde aanpassingen verricht. Daarna wordt het technisch reglement opnieuw ter goedkeuring voorgelegd aan de Vlaamse Regering.
De technische reglementen treden pas in werking na de bekendmaking ervan in het Belgisch Staatsblad.
```

### flemish-energy-decree-2009 p-a45050259a14c5d617c6cb0e (context by lk-ad7d8f78-c121-4e61-adb4-1cb5051a1f95)

```text
§ 2. De procedure omschreven in artikel 13.4.8 is van overeenkomstige toepassing.
```

### flemish-energy-decree-2009 p-bd8a28f7da5626fe4dac17c3 (cited by lk-ad7d8f78-c121-4e61-adb4-1cb5051a1f95)

```text
§ 1. In afwijking van artikel 10.1.3, § 1, kan de Vlaamse Regering voor verslaggevers die zich voor 1 januari 2015 als zodanig al in de energieprestatiedatabank geregistreerd hebben en die minstens één startverklaring of één EPB-aangifte ingediend hebben, uitzonderingen toestaan op de erkenningsvoorwaarden.
```

### flemish-energy-decree-2009 p-8f59e1d969695e84931599d6 (cited by lk-ad7d8f78-c121-4e61-adb4-1cb5051a1f95)

```text
§ 2. In afwijking van artikel 11.1.6/1, § 1, tweede lid, beschikken verslaggevers over een termijn tot en met 30 juni 2017 om de mandaten, functies of activiteiten die tot de onverenigbaarheid, vermeld in artikel 11.1.6/1, § 1, tweede lid, aanleiding geven neer te leggen, en om desgevallend hun statuten aan te passen. Als de verslaggever nalaat de onverenigbare mandaten of functies neer te leggen, dan kan het VEKA de erkenning intrekken.
```

### flemish-energy-decree-2009 p-821cde95edd32b050da68657 (context by lk-ad7d8f78-c121-4e61-adb4-1cb5051a1f95)

```text
Voor decentrale productie-installaties met een maximaal AC-vermogen van 10 kVA die geïnstalleerd worden vanaf 1 januari 2021 moet de elektrische productie die geïnjecteerd wordt op het distributienet worden opgekocht.
Voor decentrale productie-installaties met een maximaal AC-vermogen van 10 kVA die voor 1 januari 2021 werden geïnstalleerd en waarvoor een digitale meter is geplaatst, moet de elektrische productie die geïnjecteerd wordt op het distributienet, worden opgekocht.
De Vlaamse Regering bepaalt de nadere modaliteiten, en wie tegen welke minimumvergoeding moet opkopen.
```

### flemish-energy-decree-2009 p-dfeb62cf8896024d4cdb35d9 (context by lk-adc048e3-1d0f-43ee-8da2-3b1bdb303c99)

```text
Aan netgebruikers die uiterlijk voor 1 januari 2025 een aansluiting bij de aardgasdistributienetbeheerder aanvragen voor een aansluitbare of niet-aansluitbare woning of wooneenheid als bedoeld in artikel 4.1.13 is de begrenzing van de aansluitingsprijs tot 250 euro, vermeld in artikel 4.1.13, enkel van toepassing als de netgebruiker die aansluiting binnen zes maanden na plaatsing van de aansluiting daadwerkelijk in gebruik neemt.
```

### flemish-energy-decree-2009 p-e87bc297833f92af433a859a (cited by lk-adc048e3-1d0f-43ee-8da2-3b1bdb303c99)

```text
Bepaling van de administratieve geldboeten
1. Administratieve geldboeten voor de aangifteplichtige
1.1. Afwijking bij niet-conformiteit met de EPB-eisen op het vlak van de thermische isolatie
1.1.1. Afwijking op het vlak van de thermische isolatie van de constructie-elementen
Als de in de EPB-aangifte opgegeven warmtedoorgangscoëfficiënt van een constructie-element de maximaal toegestane waarde overschrijdt, rekening houdend met eventueel van toepassing zijnde uitzonderingsregels, bedraagt de overeenkomstige afwijking voor dat constructie-element, uitgedrukt in W/K:
(Uaangifte – Ueis)Aaangifte
Waarin:
Uaangifte de in de EPB-aangifte vermelde waarde van de warmtedoorgangscoëfficiënt van het betreffende constructie-element, in W/m2K;
Ueis de maximaal toegestande waarde van de warmtedoorgangscoëfficiënt van het betreffende constructie-element, in W/m2K;
Aaangifte de in de EPB-aangifte vermelde oppervlakte van het betreffende constructie-element, uitgedrukt in m2
Als de in de EPB-aangifte opgegeven warmteweerstand van een constructie-element kleiner is dan de minimaal toegestane waarde, rekening houdend met eventueel van toepassing zijnde uitzonderingsregels, bedraagt de overeenkomstige afwijking voor dat constructie-element, uitgedrukt in W/K:
(1/Raangifte – 1/Reis)Aaangifte
Waarin:
Raangifte de in de EPB-aangifte vermelde waarde van de warmteweerstand van het betreffende constructie-element, in m2K/W;
Reis de minimaal toegestane waarde van de warmteweerstand van het betreffende constructie-element, in m2K/W;
Aaangifte de in de EPB-aangifte vermelde oppervlakte van het betreffende constructie-element, uitgedrukt in m2.
In afwijking van het eerste lid wordt voor een gebouw dat meerdere EPB-eenheden en gemeenschappelijke delen bevat, de boete van een constructie-element dat behoort tot een gemeenschappelijk deel gelijk verdeeld over de verschillende EPB-eenheden.
1.1.2 Afwijking op het vlak van de globale thermische isolatie (K-peil)
Als in de EPB-aangifte wordt opgegeven dat niet voldaan is aan een of meer eisen i.v.m het K-peil, wordt voor elke overschrijding de overeenkomstige afwijking op het vlak van thermische isolatie, uitgedrukt in W/K, als volgt bepaald:
0.01(Kaangifte-Keis)AT,aangifte
```

### flemish-energy-decree-2009 p-b5f68aff93354ee2e9f6b619 (cited by lk-adc048e3-1d0f-43ee-8da2-3b1bdb303c99)

```text
Waarin:
Kaangifte de in de EPB-aangifte vermelde waarde van het K-peil;
Keis de maximaal toegestane waarde van het K-peil voor de betreffende bestemming;
At, aangifte de in de EPB-aangifte vermelde warmteverliesoppervlakte die hoort bij het betreffende K-peil, in m2
In afwijking van het eerste lid wordt voor een gebouw dat meerdere EPB-eenheden bevat, (met uitzondering van « aangrenzende onverwarmde ruimten » en « gemeenschappelijke delen ») de boete verdeeld pro rata van het aandeel van de warmteverliesoppervlakte van elk EPB-eenheid in de warmteverliesoppervlakte van het totale K-peilvolume exclusief « gemeenschappelijke delen ». De som van alle effectieve individuele boeten is dan gelijk aan de totale boete berekend voor het geheel.
Voor elke overschrijding van het K-peil wordt de overeenkomstige afwijking op het vlak van thermische isolatie voor elk EPB-eenheid dat deel uitmaakt van hetzelfde K-peilvolume, uitgedrukt in W/K, als volgt bepaald :
0.01(Kaangifte - Keis)AT, aangifte*AT,EPB-eenheid / (AT,aangifte - AT,GD)
waarin :
Kaangifte
de in de EPB-aangifte vermelde waarde van het K-peil;
Keis
de maximaal toegestane waarde van het K-peil voor het betreffende K-peilvolume;
AT, aangifte
de in de EPB-aangifte vermelde warmteverliesoppervlakte van het betreffende K-peilvolume, in m2;
AT,EPB-eenheid
de in de EPB-aangifte vermelde warmteverliesoppervlakte van het betreffende EPB-eenheid, in m2;
AT,GD
de in de EPB-aangifte vermelde warmteverliesoppervlakte van de « gemeenschappelijke delen » binnen het betreffende K-peilvolume, in m2;";
1.2. Afwijking bij niet-conformiteit met de EPB-eisen op het vlak van de globale energetische prestatie
Als in de EPB-aangifte wordt opgegeven dat niet voldaan is aan één of meerdere eisen i.v.m het E-peil, dan wordt voor elk de overeenkomstige afwijking op het vlak van de globale energetische prestatie, uitgedrukt in MJ/jaar, als volgt bepaald:
```

### flemish-energy-decree-2009 p-359f385f40dd028264388649 (context by lk-adc048e3-1d0f-43ee-8da2-3b1bdb303c99)

```text
Ekarakteristiek jaarlijks primair energieverbruik, aangifte – Ekarakteristiek jaarlijks primair energieverbruik, eis
Waarin:
Ekarakteristiek jaarlijks primair energieverbruik, aangifte de in de EPB-aangifte vermelde waarde van het karakteristiek jaarlijks primair energieverbruik, in MJ/jaar;
Ekarakteristiek jaarlijks primair energieverbruik, eis de maximaal toegestane waarde van het karakteristiek jaarlijks primair energieverbruik voor de betreffende bestemming, in MJ/jaar.
1.3. Afwijking bij niet-conformiteit met de EPB-eisen op het vlak van het risico op oververhitting
Als in de EPB-aangifte wordt opgegeven dat niet voldaan is aan een of meer eisen i.v.m het risico op oververhitting, wordt voor elk de overeenkomstige afwijking op het vlak van het risico op oververhitting, uitgedrukt in Khm3, als volgt bepaald:
(Ioververhitting,aangifte – Ioververhitting,eis) Vvaststelling
waarin:
Ioververhitting,aangifte de in de EPB-aangifte vermelde waarde van de indicator voor oververhitting, in Kh;
Ioververhitting,eis de maximaal toegestane waarde van de indicator voor oververhitting, in Kh;
Vvaststelling het bij controle vastgestelde volume van het gebouwdeel waarvoor de evaluatie van het risico op oververhitting gebeurd is, in m3.
1.4. Afwijking bij niet-conformiteit met de EPB-eisen op het vlak van ventilatie
1.4.1. Toevoervoorzieningen
Als in de EPB-aangifte wordt opgegeven dat het totale toevoerdebiet in een ruimte kleiner is dan de minimumwaarde zoals die op basis van de EPB-eis voor die ruimte is bepaald in de EPB-aangifte, wordt de overeenkomstige afwijking voor de toevoer in die ruimte, uitgedrukt in m3/h, als volgt bepaald:
Vtoevoer, min, aangifte – Vtoevoer, aangifte
Waarin:
Vtoevoer, min, aangifte het opgelegde minimale toevoerdebiet voor die ruimte zoals dat op basis van de EPB-eis voor die ruimte is bepaald in de EPB-aangifte, in m3/h;
Vtoevoer, aangifte het in de EPB-aangifte opgegeven totale toevoerdebiet in die ruimte, bepaald zoals hieronder nader vastgelegd, in m3/h;
Bij de bepaling van het totale toevoerdebiet in een ruimte gelden de volgende regels:
° Er wordt gesommeerd over alle luchttoevoervoorzieningen in die ruimte
```

### flemish-energy-decree-2009 p-8c63eada461a88632e0056c2 (context by lk-ae137810-3729-41b8-8ea4-fd9c99cc92df)

```text
Het beheer van een op 1 juli 2011 bestaand net voor distributie van elektriciteit of aardgas dat voldoet aan de criteria van artikel 1.1.3, 56°/2, is toegestaan als gesloten distributienet mits melding aan de Vlaamse Nutsregulator, zelfs indien dit net de grenzen van de eigen site, als bedoeld in artikel 4.6.1, overschrijdt.
```

### flemish-energy-decree-2009 p-dcdfad86575b93c9e208b628 (cited by lk-ae137810-3729-41b8-8ea4-fd9c99cc92df)

```text
Elke beheerder van een elektriciteitslijn, aardgasleiding of net voor distributie van elektriciteit of aardgas dat niet wordt uitgebaat door een door de Vlaamse Nutsregulator aangewezen distributienetbeheerder en dat geen op 1 juli 2011 bestaande directe lijn of directe leiding is, moet zich conformeren aan de bepalingen van dit decreet door, naargelang het geval :
1° het voldoen aan de bepalingen van artikelen 4.7.2 en 4.7.3, als het net een toegelaten privédistributienet betreft, als vermeld in artikel 4.7.1, § 2;
2° de overdracht van het beheer van het distributienet aan de distributienetbeheerder, als het net een niet-toegelaten privédistributienet betreft, binnen redelijke termijn zodra een achterliggende netgebruiker of een leverancier op vraag van en voor rekening van een achterliggende afnemer, zijn rechten wil uitoefenen;
3° het melden als gesloten distributienet overeenkomstig artikel 15.3.5/1 en het voldoen aan de bepalingen van artikelen 4.6.2 tot en met 4.6.9, waarbij de artikelen 4.6.3, 8° tot en met 12°, 4.6.8 en 4.6.9 slechts van toepassing zijn binnen redelijke termijn zodra een achterliggende netgebruiker of een leverancier op vraag van en voor rekening van een achterliggende afnemer zijn rechten wil uitoefenen.
```

### flemish-energy-decree-2009 p-3a4205b9c286a75fcfcc540a (context by lk-ae137810-3729-41b8-8ea4-fd9c99cc92df)

```text
Afnemers waarvan de gratis hoeveelheid elektriciteit nog niet werd toegekend voor het leveringsjaar 2015 en de afnemers waarvan de gratis hoeveelheid elektriciteit niet correct is toegekend op hun afrekeningsfactuur hebben nog steeds recht op de toekenning van de gratis hoeveelheid elektriciteit. Dit recht houdt op te bestaan indien de afnemer niet binnen een termijn van twee jaar na de afrekeningsfactuur waarop de gratis hoeveelheid elektriciteit normaal gezien moest toegekend worden, aan zijn leverancier kenbaar heeft gemaakt dat de toegekende gratis hoeveelheid elektriciteit op deze afrekeningsfactuur niet correct of niet toegekend is. In afwijking van artikel 6.1.1, tweede lid, zijn de kosten voor de levering van deze gratis elektriciteit ten laste van alle afnemers.
De Vlaamse Nutsregulator ziet toe op de correcte naleving van deze overgangsbepaling.
```

### flemish-energy-decree-2009 p-983107220d2c4954c9cd71fa (context by lk-ae3f4d18-2019-4efe-a1bd-2d930ba78f07)

```text
[... (vernietigd bij arrest 5/2021 van het Grondwettelijk Hof van 14 januari 2021)]
```

### flemish-energy-decree-2009 p-08bcfbd3f1830073f55abce8 (cited by lk-ae3f4d18-2019-4efe-a1bd-2d930ba78f07)

```text
Artikel 4.1.8, § 2, is niet van toepassing op de productie van thermische energie in projecten die op datum 1 januari 2018 al in aanbouw of operationeel zijn, of waarvoor op die datum de nodige vergunningen werden verkregen.
```

### flemish-energy-decree-2009 p-9276d9edee8b9a338815cd19 (context by lk-ae3f4d18-2019-4efe-a1bd-2d930ba78f07)

```text
Met toepassing van artikel 23, lid 1, e) en h), van de verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG (algemene verordening gegevensbescherming) kunnen de personeelsleden die bevoegd zijn om toezicht uit te oefenen, vermeld in artikel 13.1.1, § 1 en de toezichthouders, vermeld in artikel 13.1.2, § 2, eerste lid, artikel 13.1.3, eerste lid, artikel 13.1.4, § 1, eerste lid, artikel 13.1.5, § 1, eerste lid, artikel 13.1.6, eerste lid en artikel 13.1.7, eerste lid, beslissen de verplichtingen en de rechten, vermeld in artikel 12 tot en met 22 van de voormelde verordening, niet toe te passen bij de verwerkingen van persoonsgegevens in het kader van een onderzoek dat betrekking heeft op een welbepaalde natuurlijke persoon, als voldaan is aan de voorwaarden, vermeld in het tweede tot en met het tiende lid.
De afwijkingsmogelijkheid, vermeld in het eerste lid, geldt alleen gedurende de periode waarin de betrokkene het voorwerp uitmaakt van een controle, een onderzoek of de voorbereidende werkzaamheden die daarmee verband houden, in het kader van de decretale en reglementaire opdrachten van de personeelsleden die bevoegd zijn om toezicht uit te oefenen, vermeld in artikel 13.1.1, § 1 en de toezichthouders, vermeld in artikel 13.1.2, § 2, eerste lid, artikel 13.1.3, eerste lid, artikel 13.1.4, § 1, eerste lid, artikel 13.1.5, § 1, eerste lid, artikel 13.1.6, eerste lid en artikel 13.1.7, eerst lid, op voorwaarde dat het voor het goede verloop van het onderzoek noodzakelijk is of kan zijn dat de verplichtingen en de rechten, vermeld in artikel 12 tot en met 22 van de voormelde verordening, niet worden toegepast.
De duur van de voorbereidende werkzaamheden mag in voorkomend geval niet meer bedragen dan een jaar vanaf de ontvangst van een verzoek tot uitoefening van een van de rechten, vermeld in artikel 12 tot en met 22 van de voormelde verordening.
De persoonsgegevens, vermeld in het eerste lid, worden niet langer bewaard dan nodig is voor de doeleinden waarvoor ze worden verwerkt.
De afwijkingsmogelijkheid, vermeld in het eerste lid, heeft geen betrekking op de gegevens die losstaan van het voorwerp van het onderzoek dat of van de controle die de weigering of beperking van de rechten, vermeld in het eerste lid, rechtvaardigt.
Als de betrokkene in het geval, vermeld in het eerste lid, tijdens de periode, vermeld in het tweede lid, een verzoek indient op basis van artikel 12 tot en met 22 van de voormelde verordening, bevestigt de bevoegde functionaris voor gegevensbescherming de ontvangst daarvan.
De bevoegde functionaris voor gegevensbescherming brengt de betrokkene schriftelijk, zo snel mogelijk en in elk geval binnen een maand vanaf de dag die volgt op de dag waarop hij het verzoek heeft ontvangen, op de hoogte van elke weigering of beperking van de rechten, vermeld in het eerste lid. De verdere informatie over de nadere redenen voor die weigering of die beperking hoeft niet te worden verstrekt als dat de decretale en reglementaire opdrachten van de personeelsleden die bevoegd zijn om toezicht uit te oefenen, vermeld in artikel 13.1.1, § 1 en de toezichthouders, vermeld in artikel 13.1.2, § 2, eerste lid, artikel 13.1.3, eerste lid, artikel 13.1.4, § 1, eerste lid, artikel 13.1.5, § 1, eerste lid, artikel 13.1.6, eerste lid en artikel 13.1.7, eerste lid, zou ondermijnen, met behoud van de toepassing van het achtste lid. Als het nodig is, kan de voormelde termijn met twee maanden worden verlengd, rekening houdend met het aantal aanvragen en de complexiteit ervan. De verwerkingsverantwoordelijke brengt de betrokkene binnen een maand vanaf de dag die volgt op de dag waarop hij het verzoek heeft ontvangen, op de hoogte van die verlenging en van de redenen voor het uitstel.
De bevoegde functionaris voor gegevensbescherming informeert de betrokkene ook over de mogelijkheid om een verzoek in te dienen bij de Vlaamse toezichtcommissie voor de verwerking van persoonsgegevens conform artikel 10/5 van het decreet van 18 juli 2008 betreffende het elektronische bestuurlijke gegevensverkeer en om een beroep in rechte in te stellen.
De bevoegde functionaris voor gegevensbescherming noteert de feitelijke of juridische gronden waarop de beslissing is gebaseerd. Die informatie houdt hij ter beschikking van de voormelde Vlaamse toezichtcommissie.
Nadat het onderzoek afgesloten is, worden de rechten, vermeld in artikel 13 tot en met 22 van de voormelde verordening, in voorkomend geval, conform artikel 12 van de voormelde verordening opnieuw toegepast.
Als een dossier dat persoonsgegevens als vermeld in het eerste lid, bevat, naar het Openbaar Ministerie is gestuurd en kan leiden tot activiteiten onder leiding van het Openbaar Ministerie of een onderzoeksrechter, en er onduidelijkheid is over het geheim van het onderzoek onder leiding van het Openbaar Ministerie of een onderzoeksrechter, mag de bevoegde functionaris voor gegevensbescherming op verzoek van de betrokkene overeenkomstig artikel 12 tot en met 22 van de voormelde verordening pas antwoorden nadat het Openbaar Ministerie of, in voorkomend geval, de onderzoeksrechter heeft bevestigd dat een antwoord het onderzoek niet in het gedrang brengt of kan brengen.
```

### flemish-energy-decree-2009 p-da443c5837b97a3caffcd889 (context by lk-af0e82cf-e1ea-4f20-a851-b4c01a0e321f)

```text
Als het VEKA vaststelt dat er in een residentieel of niet-residentieel gebouw in strijd met artikel 11.1/1.3 een stookolieketel of een ketellichaam is geplaatst of vervangen, legt het aan de betrokken aangifteplichtige een administratieve geldboete van 3000 euro op, vermeerderd met 2000 euro per gebouweenheid in het gebouw.
In afwijking van het eerste lid wordt de administratieve geldboete aan de eigenaar of de houder van een zakelijk recht op het gebouw opgelegd als de stookolieketel of het ketellichaam in strijd met artikel 11.1/1.3 werd geplaatst of vervangen los van werkzaamheden die vallen onder het toepassingsgebied van de energieprestatieregelgeving, vermeld in artikel 11.1.1.
De procedure, vermeld in artikel 13.4.8, is van overeenkomstige toepassing.
```

### flemish-energy-decree-2009 p-497eb5078a3e10484b4a1221 (cited by lk-af0e82cf-e1ea-4f20-a851-b4c01a0e321f)

```text
De Vlaamse Regering kan bepalen dat beschermde afnemers recht hebben op een tegemoetkoming die minstens 20 % hoger is dan de tegemoetkoming voor dezelfde aankoop of in aanmerking komende kosten, die gegeven wordt aan natuurlijke personen die geen beschermde afnemer zijn.
Onder voorbehoud van de toepassing van het eerste lid kunnen de tegemoetkomingen aan een beschermde afnemer maximaal 100 % van de in aanmerking komende kosten bedragen.
```

### flemish-energy-decree-2009 p-4841577d094613b2564379a4 (context by lk-af0e82cf-e1ea-4f20-a851-b4c01a0e321f)

```text
§ 1. Het VEKA houdt een energieprestatiedatabank bij. Het VEKA ziet erop toe dat regelmatig bijgewerkte lijsten met geregistreerde verslaggevers ter beschikking worden gesteld.
```

