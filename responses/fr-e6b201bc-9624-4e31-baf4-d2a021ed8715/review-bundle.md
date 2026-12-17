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
  "seconds": 11.7,
  "detail": "run by the remote factory executor at 067f3f23d36323452820746a1f7c5063b7d03034"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.3,
  "detail": "run by the remote factory executor at 067f3f23d36323452820746a1f7c5063b7d03034"
 }
]
```

## lk-03be98cd-4b68-4f89-9d7c-c16f8a73c78f

- inputSha256: `598536eb4ad1d3da9505ee17b9d568d8b54195b27129a38666575a6f76154141`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-4daae52a5012f1fc028952c6 (context), eu-reach-regulation-1907-2006/p-6a19ea4f099477a2a4f1319f (cited), eu-reach-regulation-1907-2006/p-3517239c8c1e7b9cf042cd96 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-03be98cd-4b68-4f89-9d7c-c16f8a73c78f","kind":"deadline","title":"REACH research exemption two-week waiting period","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-6a19ea4f099477a2a4f1319f","quote":"Tenzij anders wordt bepaald, mag de fabrikant of importeur of de producent of importeur van voorwerpen de stof niet eerder vervaardigen of invoeren of de artikelen niet eerder produceren of invoeren dan twee weken nadat hij het Agentschap op de hoogte heeft gesteld."}],"actor":{"text":"Manufacturer, importer or producer or importer of articles using the Article 9 procedure","evidenceIds":["e1"]},"action":{"text":"Unless otherwise specified, do not manufacture or import substances or produce or import articles until two weeks after notifying the Agency.","evidenceIds":["e1"]},"timing":[{"text":"Two weeks after notification, unless otherwise specified.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Check the current consolidated REACH text and precise supply-chain role and exemptions. No executable rule."]}
```

## lk-2405cc47-6210-4819-b61c-7881b7dfdd2e

- inputSha256: `7b5d277d451c356bc6008ca86c4e64bba61f3895f4b8d6213086309ec7e59926`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-21c708815638de2519f21b00 (context), eu-reach-regulation-1907-2006/p-b1dde55bfca38f7c8047a24c (cited), eu-reach-regulation-1907-2006/p-7aa36d398496eabfc51cc42e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-2405cc47-6210-4819-b61c-7881b7dfdd2e","kind":"exception","title":"REACH polymer exemption from Titles II and VI","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-b1dde55bfca38f7c8047a24c","quote":"De bepalingen van titel II en titel VI zijn niet van toepassing op polymeren."}],"actor":{"text":"Actor assessing registration and evaluation scope for polymers","evidenceIds":["e1"]},"action":{"text":"Titles II and VI do not apply to polymers; verify distinct duties for monomers and other substances under Article 6.","evidenceIds":["e1"]},"conditions":[{"text":"Substance is a polymer.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Check the current consolidated REACH text and precise supply-chain role and exemptions. No executable rule."]}
```

## lk-2f648a0d-4c18-4af4-8b78-616cb65a7c44

- inputSha256: `30d2f6734b7a0ae10591733c4c3f9f6763935106b8abfc1de34f7e9f8d11ad0d`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-a550ce8357f434ea2b89d1fb (context), eu-reach-regulation-1907-2006/p-e2258beaf2a5a00bc8dfed6e (cited), eu-reach-regulation-1907-2006/p-206f542138676543217eb6a7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-2f648a0d-4c18-4af4-8b78-616cb65a7c44","kind":"exception","title":"REACH article 7: already registered use","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-e2258beaf2a5a00bc8dfed6e","quote":"De leden 1 tot en met 5 zijn niet van toepassing op stoffen die reeds voor dat gebruik zijn geregistreerd."}],"actor":{"text":"Producer or importer of articles subject to article 7 paragraphs 1–5.","evidenceIds":["e1"]},"action":{"text":"Paragraphs 1 to 5 do not apply to substances already registered for that use.","evidenceIds":["e1"]},"conditions":[{"text":"Substance already registered for that use.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role and applicable version; empty exceptions does not establish that none exist.","Check the current consolidated REACH text and precise supply-chain role and exemptions. No executable rule."]}
```

## lk-37853c4b-a2f4-42f3-8764-c5c8c7160eaf

- inputSha256: `f62f734e75fd186ba36ff3662258b8a635ed25ff296ecd8fd17f75293b04068f`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-676667944185de7107e5e85a (context), eu-reach-regulation-1907-2006/p-e24d33916925962048d2c4d3 (cited), eu-reach-regulation-1907-2006/p-382cce195b617c718d20cb53 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-37853c4b-a2f4-42f3-8764-c5c8c7160eaf","kind":"exception","title":"REACH third-party representative without transfer of responsibility","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-e24d33916925962048d2c4d3","quote":"Iedere fabrikant, importeur of, in voorkomend geval, downstreamgebruiker kan, terwijl hij volledig verantwoordelijk blijft voor het voldoen aan zijn verplichtingen in het kader van deze verordening, een derde vertegenwoordiger aanwijzen voor alle handelingen overeenkomstig de artikelen 11 en 19, titel III en artikel 53 waarvoor besprekingen moeten worden gehouden met andere fabrikanten, importeurs of, in voorkomend geval, downstreamgebruikers. In deze gevallen wordt de identiteit van de fabrikant of importeur of downstreamgebruiker die een vertegenwoordiger heeft aangewezen normaliter niet door het Agentschap aan andere fabrikanten, importeurs of, in voorkomend geval, downstreamgebruikers bekendgemaakt."}],"actor":{"text":"Manufacturer, importer or where applicable downstream user","evidenceIds":["e1"]},"action":{"text":"May designate a third-party representative for specified discussions under Articles 11, 19, Title III and Article 53 while retaining full responsibility for compliance; identity is normally not disclosed by the Agency to other relevant actors.","evidenceIds":["e1"]},"conditions":[{"text":"Specified acts under Articles 11, 19, Title III and Article 53 require discussions with other relevant actors; designation does not transfer regulatory responsibility.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Check the current consolidated REACH text and precise supply-chain role and exemptions. No executable rule."]}
```

## lk-52e312ac-b754-4f43-9072-6f43851b8d09

- inputSha256: `c24a019f0e35c9b069be616598efb45a4e045bc9a8073997fafd6655d84aff4d`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-ef9b5efc1b854179e8bf829c (context), eu-reach-regulation-1907-2006/p-c87e8d9b90b47b1712392991 (cited), eu-reach-regulation-1907-2006/p-ff4df5f2fc20c4af3a910f06 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-52e312ac-b754-4f43-9072-6f43851b8d09","kind":"exception","title":"REACH Article 93(2) — oral representations in appeal proceedings","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c87e8d9b90b47b1712392991","quote":"De partijen bij de beroepsprocedure zijn gerechtigd tijdens de procedure een mondelinge toelichting te geven."}],"actor":{"text":"Parties to ECHA appeal proceedings.","evidenceIds":["e1"]},"action":{"text":"Have the right to make oral representations during proceedings.","evidenceIds":["e1"]},"conditions":[{"text":"Appeal proceedings under Article 93.","evidenceIds":["e1"]}],"limitations":["Check current procedural rules and case-specific directions; this is not a guarantee of any particular hearing date.","Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-5de171b5-75a7-4e1b-98b2-48f62d29c691

- inputSha256: `b3c20ffc42ab781a472731c38dfa23a7458d057e44856f4a53c85451ab48ad96`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-206f542138676543217eb6a7 (context), eu-reach-regulation-1907-2006/p-4daae52a5012f1fc028952c6 (cited), eu-reach-regulation-1907-2006/p-6a19ea4f099477a2a4f1319f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-5de171b5-75a7-4e1b-98b2-48f62d29c691","kind":"exception","title":"REACH article 9: product and process oriented research exemption","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-4daae52a5012f1fc028952c6","quote":"De artikelen 5, 6, 7, 17, 18 en 21 zijn gedurende vijf jaar niet van toepassing op stoffen die in de Gemeenschap worden vervaardigd of ingevoerd in een hoeveelheid die beperkt is tot de doeleinden van op producten en procedés gericht(e) onderzoek en ontwikkeling die door een fabrikant of importeur of producent van voorwerpen zelf of in samenwerking met vermelde afnemers worden verricht."}],"actor":{"text":"Manufacturer, importer or article producer conducting product and process oriented research and development.","evidenceIds":["e1"]},"action":{"text":"Articles 5, 6, 7, 17, 18 and 21 do not apply for five years to substances manufactured or imported in quantities limited to the specified R&D purposes.","evidenceIds":["e1"]},"conditions":[{"text":"Limited quantities for qualifying R&D by the relevant actor or with listed customers; notification procedure and possible conditions require separate verification.","evidenceIds":["e1"]}],"timing":[{"text":"Five years; start and possible extension must be verified against article 9.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role and applicable version; empty exceptions does not establish that none exist.","Check the current consolidated REACH text and precise supply-chain role and exemptions. No executable rule."]}
```

## lk-62b53bf6-1696-4791-9ae5-c7658d4a3db0

- inputSha256: `ea848a753f7f796f893c6a0b1d7a325c45bc25e318ace24034fd8ce1b1e9209b`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-4617b4d19ce594568d36dcc1 (context), eu-reach-regulation-1907-2006/p-ef9b5efc1b854179e8bf829c (cited), eu-reach-regulation-1907-2006/p-c87e8d9b90b47b1712392991 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-62b53bf6-1696-4791-9ae5-c7658d4a3db0","kind":"financial","title":"REACH Article 92(3) — possible appeal fee","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-ef9b5efc1b854179e8bf829c","quote":"Van personen die beroep instellen tegen een besluit van het Agentschap, kan een vergoeding worden verlangd overeenkomstig titel IX."}],"actor":{"text":"Person appealing an ECHA decision.","evidenceIds":["e1"]},"action":{"text":"May be required to pay an appeal fee under Title IX.","evidenceIds":["e1"]},"conditions":[{"text":"Appeal against an ECHA decision.","evidenceIds":["e1"]}],"limitations":["Verify current implementing fee regulation and appeal procedures; no specific fee is inferred.","Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-6dc8f48a-3641-4ad9-b4fb-6c8c0c1558fd

- inputSha256: `8c7ac7030be818f8abc793eeef798ecb82ebad09b079f08c87e79a4b5f765c81`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-6a19ea4f099477a2a4f1319f (context), eu-reach-regulation-1907-2006/p-3517239c8c1e7b9cf042cd96 (cited), eu-reach-regulation-1907-2006/p-af920052be182d22871e8c1d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6dc8f48a-3641-4ad9-b4fb-6c8c0c1558fd","kind":"obligation","title":"REACH registration dossier: identified use and manufacturing information","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-3517239c8c1e7b9cf042cd96","quote":"informatie over de vervaardiging en het gebruik van de stof overeenkomstig punt 3 van bijlage VI; deze informatie betreft elk geïdentificeerd gebruik van de registrant. Indien de registrant zulks passend acht, kan deze informatie ook betrekking hebben op de relevante gebruiks- en blootstellingscategorieën;"}],"actor":{"text":"Registrant submitting information under Article 10","evidenceIds":["e1"]},"action":{"text":"Provide manufacturing and use information under Annex VI point 3 covering every identified use of the registrant; relevant use and exposure categories may also be included where considered appropriate.","evidenceIds":["e1"]},"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Check the current consolidated REACH text and precise supply-chain role and exemptions. No executable rule."]}
```

## lk-6ec709c9-55c9-4fdb-864b-003859ed4b32

- inputSha256: `407094cf5be2789a4293d40da7154f4a818e66646d8c3c6b608ed9b95a9e8842`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-4617b4d19ce594568d36dcc1 (context), eu-reach-regulation-1907-2006/p-ef9b5efc1b854179e8bf829c (cited), eu-reach-regulation-1907-2006/p-c87e8d9b90b47b1712392991 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6ec709c9-55c9-4fdb-864b-003859ed4b32","kind":"exception","title":"REACH Article 92(1) — eligibility to appeal","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-ef9b5efc1b854179e8bf829c","quote":"Elke natuurlijke persoon of rechtspersoon kan beroep instellen tegen een tot hem gericht besluit, of tegen een besluit waarbij hij, hoewel het tot een andere persoon is gericht, een rechtstreeks en individueel belang heeft."}],"actor":{"text":"Natural or legal person affected by an appealable ECHA decision.","evidenceIds":["e1"]},"action":{"text":"May appeal a decision addressed to that person or another person's decision of direct and individual concern.","evidenceIds":["e1"]},"conditions":[{"text":"Appealable decision; addressee or direct and individual concern.","evidenceIds":["e1"]}],"limitations":["Check Article 91 appealable decisions, Article 92 procedural requirements and authoritative language versions.","Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-706afff5-c753-4bc6-8c11-8df9b05124cc

- inputSha256: `8b59680b169d2a8e464afb297f0d37d6257eab9570821c8321b1336c276de93a`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-7582e3a5f0b19f479ab1267d (context), eu-reach-regulation-1907-2006/p-dc516afe4f7de7e76e72c52f (cited), eu-reach-regulation-1907-2006/p-a550ce8357f434ea2b89d1fb (context)

```json
{"schemaVersion":"1.1.0","id":"lk-706afff5-c753-4bc6-8c11-8df9b05124cc","kind":"obligation","title":"REACH article 7: registration of substances intended for release from articles","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-dc516afe4f7de7e76e72c52f","quote":"De producent of importeur van voorwerpen dient voor elke in die voorwerpen opgenomen stof een registratie bij het Agentschap in indien aan alle onderstaande voorwaarden is voldaan:"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-dc516afe4f7de7e76e72c52f","quote":"de stof is in hoeveelheden van in totaal meer dan 1 ton per jaar per producent of importeur in die voorwerpen aanwezig;"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-dc516afe4f7de7e76e72c52f","quote":"de stof is bedoeld om bij normale of redelijkerwijs te voorziene gebruiksomstandigheden vrij te komen."}],"actor":{"text":"Producer or importer of articles.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Register a substance contained in articles with ECHA when the cumulative amount and intended-release conditions are both met.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Both the quantity and intended release conditions apply.","evidenceIds":["e1","e2","e3"]}],"quantities":[{"text":"More than one tonne per year per producer or importer in those articles.","evidenceIds":["e1","e2","e3"]}],"limitations":["Unreviewed research from selected archived passages of P1-006; not exhaustive. Empty exceptions does not establish that none exist. Verify surrounding provisions, scope, role, applicable version and Belgian implementation before use.","REACH roles, exemptions, prior registration for the use, and current consolidated wording require separate review. Do not treat all construction users as producers or importers."]}
```

## lk-7435186b-f2cb-4b41-b73b-1d1e4bfdec97

- inputSha256: `9ed7b83e6a22aed22a3bc842d5ef22cf30d6121eff0bbd99f0ecb8f8e8376075`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-1ed3b3d51766876e788f7112 (context), eu-reach-regulation-1907-2006/p-2cd658a793c5a167cdc3974e (cited), eu-reach-regulation-1907-2006/p-c3cd61274064efa836b6d3ce (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7435186b-f2cb-4b41-b73b-1d1e4bfdec97","kind":"exception","title":"REACH registration testing — genotoxicity study existing-data adaptation","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2cd658a793c5a167cdc3974e","quote":"In de volgende gevallen hoeft het in de punten 8.4.2 en 8.4.3. bedoelde onderzoek niet te worden uitgevoerd:"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2cd658a793c5a167cdc3974e","quote":"er zijn voldoende gegevens beschikbaar van het overeenkomstige in-vivo-onderzoek"}],"actor":{"text":"Registrant subject to the point 8.4 testing requirements.","evidenceIds":["e1","e2"]},"action":{"text":"May omit the specified studies where sufficient corresponding in-vivo data are available.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Sufficient corresponding in-vivo data for the relevant endpoint.","evidenceIds":["e1","e2"]}],"limitations":["Verify the annex heading and exact endpoint-specific data requirements against the full table and Annex XI. Not an exemption from chemical risk management; specialised scientific review required.","Draft reading of the archived Dutch consolidation of 22 June 2026. Verify authentic publication, amendments, effective period, scope and exceptions independently. Empty arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-8eaf91fd-7b08-49ca-a5ee-404ad0bd4879

- inputSha256: `b63f8a0eddc68405a64856e3ba6d28a3cd062f154ba89d97d6ea2fd166cfa35b`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-6a19ea4f099477a2a4f1319f (context), eu-reach-regulation-1907-2006/p-3517239c8c1e7b9cf042cd96 (cited), eu-reach-regulation-1907-2006/p-af920052be182d22871e8c1d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8eaf91fd-7b08-49ca-a5ee-404ad0bd4879","kind":"obligation","title":"REACH registration dossier classification and labelling","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-3517239c8c1e7b9cf042cd96","quote":"de indeling en etikettering van de stof overeenkomstig punt 4 van bijlage VI;"}],"actor":{"text":"Registrant submitting Article 10 technical dossier","evidenceIds":["e1"]},"action":{"text":"Include substance classification and labelling in accordance with Annex VI point 4.","evidenceIds":["e1"]},"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Check the current consolidated REACH text and precise supply-chain role and exemptions. No executable rule."]}
```

## lk-acbd18f4-4bd0-4bfc-b8b5-1e5d7e8d5f17

- inputSha256: `4a2f4edaaeb2b61b38152649fb6bbfb7e662cd49a24f1d9ca3c5b2551d7040a9`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-eadd4aa1332cf9a1cfea63be (context), eu-reach-regulation-1907-2006/p-b330e3fc8b536748e79bb14e (cited), eu-reach-regulation-1907-2006/p-96c81e0558ffde65a33d607c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-acbd18f4-4bd0-4bfc-b8b5-1e5d7e8d5f17","kind":"financial","title":"REACH Article 74(3) — reduced fees for SMEs","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-b330e3fc8b536748e79bb14e","quote":"In alle gevallen wordt er een lagere vergoeding voor kleine en middelgrote ondernemingen vastgesteld."}],"actor":{"text":"Authority setting the REACH fees under Article 74.","evidenceIds":["e1"]},"action":{"text":"Set a lower fee for small and medium-sized enterprises.","evidenceIds":["e1"]},"conditions":[{"text":"Applicable REACH fee schedule; enterprise qualifies as an SME.","evidenceIds":["e1"]}],"limitations":["Verify the applicable implementing fee regulation and SME eligibility including linked and partner enterprises; no specific reduction is inferred.","Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-b3882e9c-9a7d-44be-8f15-27a34e1139f5

- inputSha256: `9ef369be7e2620c19ea7422be3493b30d42715d1377f2995fa8557bc0c449f4d`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-4daae52a5012f1fc028952c6 (context), eu-reach-regulation-1907-2006/p-6a19ea4f099477a2a4f1319f (cited), eu-reach-regulation-1907-2006/p-3517239c8c1e7b9cf042cd96 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b3882e9c-9a7d-44be-8f15-27a34e1139f5","kind":"exception","title":"REACH article 9 research exemption extension","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-6a19ea4f099477a2a4f1319f","quote":"Wanneer daartoe een verzoek wordt ingediend, kan het Agentschap besluiten de vrijstellingsperiode van vijf jaar met maximaal vijf jaar, of in het geval van stoffen die uitsluitend worden gebruikt bij de ontwikkeling van geneesmiddelen voor menselijk of diergeneeskundig gebruik, of in het geval van stoffen die niet op de markt worden gebracht, met maximaal tien jaar, te verlengen indien de fabrikant of importeur of producent van voorwerpen kan aantonen dat die verlenging door het programma voor onderzoek en ontwikkeling wordt gerechtvaardigd."}],"actor":{"text":"Manufacturer, importer or article producer seeking extension of research exemption","evidenceIds":["e1"]},"action":{"text":"ECHA may extend the five-year exemption by up to five years, or up to ten years for substances used exclusively in development of human or veterinary medicines or not placed on the market, if requested and justified by the research programme.","evidenceIds":["e1"]},"conditions":[{"text":"Request submitted and R&D programme justifies extension; Agency decision required.","evidenceIds":["e1"]}],"timing":[{"text":"Extension up to five years generally; up to ten years for specified medicinal development or non-marketed substances.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Check the current consolidated REACH text and precise supply-chain role and exemptions. No executable rule."]}
```

## lk-bbdc19fc-35e4-4628-b0c8-4ed7e92bcb5a

- inputSha256: `26668ae5b256ab03f0f62b0d99d9465dfd47457c2551c0a0877101b32d12ef7f`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-4daae52a5012f1fc028952c6 (context), eu-reach-regulation-1907-2006/p-6a19ea4f099477a2a4f1319f (cited), eu-reach-regulation-1907-2006/p-3517239c8c1e7b9cf042cd96 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bbdc19fc-35e4-4628-b0c8-4ed7e92bcb5a","kind":"obligation","title":"REACH article 9 compliance with agency conditions","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-6a19ea4f099477a2a4f1319f","quote":"De fabrikant of importeur of producent van voorwerpen moet voldoen aan de eventueel door het Agentschap overeenkomstig lid 4 gestelde voorwaarden."}],"actor":{"text":"Manufacturer, importer or article producer using research exemption","evidenceIds":["e1"]},"action":{"text":"Comply with conditions imposed by ECHA under article 9(4), if any.","evidenceIds":["e1"]},"conditions":[{"text":"Agency has imposed conditions under paragraph 4.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Check the current consolidated REACH text and precise supply-chain role and exemptions. No executable rule."]}
```

## lk-cc047612-98e1-47d1-82fb-584f8220d106

- inputSha256: `9ddc3b0672202a1b5f266d311ba2599bde392b6bb14772fbebbd377e1bd51b8c`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-6a19ea4f099477a2a4f1319f (context), eu-reach-regulation-1907-2006/p-3517239c8c1e7b9cf042cd96 (cited), eu-reach-regulation-1907-2006/p-af920052be182d22871e8c1d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-cc047612-98e1-47d1-82fb-584f8220d106","kind":"obligation","title":"REACH registration dossier: safe-use guidance and study summaries","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-3517239c8c1e7b9cf042cd96","quote":"richtsnoeren voor een veilig gebruik van de stof overeenkomstig punt 5 van bijlage VI;"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-3517239c8c1e7b9cf042cd96","quote":"onderzoekssamenvattingen van de informatie die voortvloeit uit de toepassing van de bijlagen VII tot en met XI;"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-3517239c8c1e7b9cf042cd96","quote":"uitgebreide onderzoekssamenvattingen van de informatie die voortvloeit uit de toepassing van de bijlagen VII tot en met XI, indien vereist overeenkomstig bijlage I;"}],"actor":{"text":"Registrant submitting information under Article 10","evidenceIds":["e1","e2","e3"]},"action":{"text":"Provide safe-use guidance under Annex VI point 5, study summaries from application of Annexes VII to XI, and robust study summaries where required under Annex I.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Robust study summaries where required under Annex I.","evidenceIds":["e1","e2","e3"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Check the current consolidated REACH text and precise supply-chain role and exemptions. No executable rule."]}
```

## lk-d66b99ee-dd55-40e2-999a-6728c688201f

- inputSha256: `820756372e71b5f2589f8269dc35242965985057702eec236317fa94d6fdd6ae`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-eadd4aa1332cf9a1cfea63be (context), eu-reach-regulation-1907-2006/p-b330e3fc8b536748e79bb14e (cited), eu-reach-regulation-1907-2006/p-96c81e0558ffde65a33d607c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d66b99ee-dd55-40e2-999a-6728c688201f","kind":"exception","title":"REACH Article 74(2) — registration fee exemption with full Annex VII information","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-b330e3fc8b536748e79bb14e","quote":"Voor registratie van een stof in een hoeveelheid tussen 1 en 10 ton behoeft geen vergoeding te worden betaald indien het registratiedossier de volledige informatie in bijlage VII bevat."}],"actor":{"text":"Registrant of a substance in the specified tonnage band.","evidenceIds":["e1"]},"action":{"text":"No registration fee is due under the stated condition.","evidenceIds":["e1"]},"conditions":[{"text":"Registration between 1 and 10 tonnes; dossier contains complete Annex VII information.","evidenceIds":["e1"]}],"limitations":["Verify tonnage calculation, full dossier requirements and applicable implementing fee regulation; no other fees are inferred to be exempt.","Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-de20d719-fd52-40de-bf9f-6ea9934a08ea

- inputSha256: `1c2d3c7a9ed9d67d4395e87dd20a9158b70ee63e54c3aa79812be9bba36e75d8`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-f70fd7dd5ed4571056025155 (context), eu-reach-regulation-1907-2006/p-6f06b49443e3e56821b12955 (cited), eu-reach-regulation-1907-2006/p-2e4a24c202e00d56f870bdd5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-de20d719-fd52-40de-bf9f-6ea9934a08ea","kind":"definition","title":"REACH scientific research and development quantity boundary","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-6f06b49443e3e56821b12955","quote":"„wetenschappelijk onderzoek en wetenschappelijke ontwikkeling”: elke wetenschappelijke proefneming, analyse of chemisch onderzoek uitgevoerd onder gecontroleerde omstandigheden in een hoeveelheid van minder dan 1 ton per jaar;"}],"actor":{"text":"Actor determining whether activity fits the REACH scientific research and development definition","evidenceIds":["e1"]},"action":{"text":"Identify scientific experimentation, analysis or chemical research carried out under controlled conditions in quantities of less than one tonne per year as scientific research and development.","evidenceIds":["e1"]},"conditions":[{"text":"Controlled conditions; scientific experimentation, analysis or chemical research.","evidenceIds":["e1"]}],"quantities":[{"text":"Less than one tonne per year; definition, not an automatic registration exemption.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Check the current consolidated REACH text and precise supply-chain role and exemptions. No executable rule."]}
```

## lk-f1a08f2d-c58e-446f-bd8c-a9556fb8f40b

- inputSha256: `9ea31b335d9ea3a64100c8dd58fd92956d53ec00e614c41526c8eac630707b7c`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-e2258beaf2a5a00bc8dfed6e (context), eu-reach-regulation-1907-2006/p-206f542138676543217eb6a7 (cited), eu-reach-regulation-1907-2006/p-4daae52a5012f1fc028952c6 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f1a08f2d-c58e-446f-bd8c-a9556fb8f40b","kind":"obligation","title":"REACH only representative: knowledge and current import records","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-206f542138676543217eb6a7","quote":"De vertegenwoordiger voldoet tevens aan alle andere verplichtingen voor importeurs overeenkomstig deze verordening. Hij moet daarom voldoende kennis hebben van de praktische hantering van stoffen en van de informatie over die stoffen en hij moet, onverminderd artikel 36, actuele informatie beschikbaar houden over de ingevoerde hoeveelheden en de afnemers aan wie stoffen zijn verkocht, alsmede over de verstrekking van de recentste versie van het veiligheidsinformatieblad bedoeld in artikel 31."}],"actor":{"text":"Only representative appointed under Article 8","evidenceIds":["e1"]},"action":{"text":"Meet other importer obligations, have sufficient knowledge of practical substance handling and related information, and keep up-to-date information on quantities imported, customers supplied and provision of the latest Article 31 safety data sheet, without prejudice to Article 36.","evidenceIds":["e1"]},"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Check the current consolidated REACH text and precise supply-chain role and exemptions. No executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-reach-regulation-1907-2006 p-4daae52a5012f1fc028952c6 (cited by lk-03be98cd-4b68-4f89-9d7c-c16f8a73c78f, lk-5de171b5-75a7-4e1b-98b2-48f62d29c691, lk-b3882e9c-9a7d-44be-8f15-27a34e1139f5, lk-bbdc19fc-35e4-4628-b0c8-4ed7e92bcb5a, lk-f1a08f2d-c58e-446f-bd8c-a9556fb8f40b)

```text
Artikel 9
Vrijstelling van de algemene registratieplicht voor onderzoek en ontwikkeling gericht op producten en procedés
1.
De artikelen 5, 6, 7, 17, 18 en 21 zijn gedurende vijf jaar niet van toepassing op stoffen die in de Gemeenschap worden vervaardigd of ingevoerd in een hoeveelheid die beperkt is tot de doeleinden van op producten en procedés gericht(e) onderzoek en ontwikkeling die door een fabrikant of importeur of producent van voorwerpen zelf of in samenwerking met vermelde afnemers worden verricht.
2.
Voor de toepassing van lid 1 stelt de fabrikant of importeur of producent van voorwerpen het Agentschap op de hoogte van de volgende informatie:
a)
de identiteit van de fabrikant of importeur of producent van voorwerpen overeenkomstig punt 1 van bijlage VI;
b)
de identiteit van de stof overeenkomstig punt 2 van bijlage VI;
c)
de eventuele indeling van de stof overeenkomstig punt 4 van bijlage VI;
d)
de geschatte hoeveelheid overeenkomstig punt 3.1 van bijlage VI;
e)
de in lid 1 bedoelde lijst van vermelde afnemers, met inbegrip van hun namen en adressen.
Bij het op de hoogte stellen wordt de overeenkomstig titel IX vereiste vergoeding betaald.
De in lid 1 vermelde termijn gaat in op het moment waarop het Agentschap op de hoogte wordt gesteld.
3.
Het Agentschap controleert de informatie waarvan het op de hoogte is gesteld op volledigheid, en artikel 20, lid 2, is van overeenkomstige toepassing. Het Agentschap kent een nummer toe aan de informatie waarvan het op de hoogte is gesteld, stelt de datum vast waarop het op de hoogte is gesteld, die overeenkomt met de datum waarop de informatie bij het Agentschap is ontvangen, en deelt dat nummer en die datum terstond aan de betrokken fabrikant of importeur of producent van voorwerpen mee. Het Agentschap deelt deze informatie tevens mee aan de bevoegde instantie van de betrokken lidstaat (lidstaten).
```

### eu-reach-regulation-1907-2006 p-6a19ea4f099477a2a4f1319f (cited by lk-03be98cd-4b68-4f89-9d7c-c16f8a73c78f, lk-5de171b5-75a7-4e1b-98b2-48f62d29c691, lk-6dc8f48a-3641-4ad9-b4fb-6c8c0c1558fd, lk-8eaf91fd-7b08-49ca-a5ee-404ad0bd4879, lk-b3882e9c-9a7d-44be-8f15-27a34e1139f5, lk-bbdc19fc-35e4-4628-b0c8-4ed7e92bcb5a, lk-cc047612-98e1-47d1-82fb-584f8220d106)

```text
4.
Het Agentschap kan voorwaarden stellen om te waarborgen dat de stof, of het ►M3 mengsel ◄ of voorwerp waarin de stof wordt opgenomen, uitsluitend door personeel van de in lid 2, onder e), bedoelde vermelde afnemers onder redelijkerwijs gecontroleerde omstandigheden, overeenkomstig de wettelijke voorschriften inzake de bescherming van werknemers en het milieu, wordt behandeld en op geen enkel moment, als zodanig of in een ►M3 mengsel ◄ of voorwerp, aan het publiek ter beschikking wordt gesteld en dat resterende hoeveelheden na de vrijstellingsperiode weer worden verzameld voor verwijdering.
In die gevallen kan het Agentschap degene die het Agentschap op de hoogte heeft gesteld om de noodzakelijke aanvullende informatie verzoeken.
5.
Tenzij anders wordt bepaald, mag de fabrikant of importeur of de producent of importeur van voorwerpen de stof niet eerder vervaardigen of invoeren of de artikelen niet eerder produceren of invoeren dan twee weken nadat hij het Agentschap op de hoogte heeft gesteld.
6.
De fabrikant of importeur of producent van voorwerpen moet voldoen aan de eventueel door het Agentschap overeenkomstig lid 4 gestelde voorwaarden.
7.
Wanneer daartoe een verzoek wordt ingediend, kan het Agentschap besluiten de vrijstellingsperiode van vijf jaar met maximaal vijf jaar, of in het geval van stoffen die uitsluitend worden gebruikt bij de ontwikkeling van geneesmiddelen voor menselijk of diergeneeskundig gebruik, of in het geval van stoffen die niet op de markt worden gebracht, met maximaal tien jaar, te verlengen indien de fabrikant of importeur of producent van voorwerpen kan aantonen dat die verlenging door het programma voor onderzoek en ontwikkeling wordt gerechtvaardigd.
8.
Het Agentschap deelt zijn ontwerpbesluiten terstond mee aan de bevoegde instanties van elke lidstaat waar vervaardiging, invoer, productie of onderzoek gericht op productie en proces plaatsvindt.
Bij zijn besluiten als bedoeld in de leden 4 en 7 houdt het Agentschap rekening met eventuele opmerkingen van die bevoegde instanties.
9.
Het Agentschap en de bevoegde instanties van de desbetreffende lidstaten zorgen ervoor dat de overeenkomstig de leden 1 tot en met 8 ingediende informatie steeds vertrouwelijk blijft.
10.
Tegen de besluiten van het Agentschap overeenkomstig de leden 4 en 7 van dit artikel kan overeenkomstig de artikelen 91, 92 en 93, beroep worden ingesteld.
```

### eu-reach-regulation-1907-2006 p-3517239c8c1e7b9cf042cd96 (cited by lk-03be98cd-4b68-4f89-9d7c-c16f8a73c78f, lk-6dc8f48a-3641-4ad9-b4fb-6c8c0c1558fd, lk-8eaf91fd-7b08-49ca-a5ee-404ad0bd4879, lk-b3882e9c-9a7d-44be-8f15-27a34e1139f5, lk-bbdc19fc-35e4-4628-b0c8-4ed7e92bcb5a, lk-cc047612-98e1-47d1-82fb-584f8220d106)

```text
Artikel 10
Voor registratie in te dienen informatie
Voor registratie als vereist bij artikel 6 of artikel 7, lid 1 of lid 5, moet de volgende informatie worden ingediend:
a)
een technisch dossier dat het volgende omvat:
i)
de identiteit van de fabrikant(en) of importeur(s) overeenkomstig punt 1 van bijlage VI;
ii)
de identiteit van de stof overeenkomstig punt 2 van bijlage VI;
iii)
informatie over de vervaardiging en het gebruik van de stof overeenkomstig punt 3 van bijlage VI; deze informatie betreft elk geïdentificeerd gebruik van de registrant. Indien de registrant zulks passend acht, kan deze informatie ook betrekking hebben op de relevante gebruiks- en blootstellingscategorieën;
iv)
de indeling en etikettering van de stof overeenkomstig punt 4 van bijlage VI;
v)
richtsnoeren voor een veilig gebruik van de stof overeenkomstig punt 5 van bijlage VI;
vi)
onderzoekssamenvattingen van de informatie die voortvloeit uit de toepassing van de bijlagen VII tot en met XI;
vii)
uitgebreide onderzoekssamenvattingen van de informatie die voortvloeit uit de toepassing van de bijlagen VII tot en met XI, indien vereist overeenkomstig bijlage I;
viii)
```

### eu-reach-regulation-1907-2006 p-21c708815638de2519f21b00 (context by lk-2405cc47-6210-4819-b61c-7881b7dfdd2e)

```text
b)
cosmetische producten, als gedefinieerd in Richtlijn 76/768/EEG;
c)
medische hulpmiddelen die binnendringend zijn of in direct contact komen met het lichaam, voor zover er communautaire voorschriften voor de indeling en kenmerking van gevaarlijke stoffen en ►M3 mengsels ◄ voorhanden zijn die eenzelfde niveau van informatie en bescherming verzekeren als Richtlijn 1999/45/EG;
d)
in levensmiddelen of veevoeder overeenkomstig Verordening (EG) nr. 178/2002, mede bij gebruik:
i)
als levensmiddelenadditief in voor menselijke voeding bestemde waren die binnen het toepassingsgebied van Richtlijn 89/107/EEG vallen;
ii)
als aroma in levensmiddelen die binnen het toepassingsgebied van Richtlijn 88/388/EEG en Beschikking 1999/217/EG vallen;
iii)
als toevoegingsmiddel voor diervoeding die binnen het toepassingsgebied van Verordening (EG) nr. 1831/2003 valt;
iv)
in diervoeding die binnen het toepassingsgebied van Richtlijn 82/471/EEG valt.
7.
Vrijgesteld van de titels II, V en VI zijn:
a)
de in bijlage IV opgenomen stoffen, omdat vanwege hun intrinsieke eigenschappen de risico's die ze veroorzaken op grond van toereikende informatie minimaal worden geacht;
b)
de onder bijlage V vallende stoffen, omdat registratie van deze stoffen ongeschikt of onnodig wordt geacht en omdat het feit dat zij van deze titels zijn vrijgesteld, de doelstellingen van deze verordening onverlet laat;
```

### eu-reach-regulation-1907-2006 p-b1dde55bfca38f7c8047a24c (cited by lk-2405cc47-6210-4819-b61c-7881b7dfdd2e)

```text
c)
overeenkomstig titel II geregistreerde stoffen, als zodanig of in ►M3 mengsels ◄ , die uit de Gemeenschap worden uitgevoerd door een actor in de toeleveringsketen en in de Gemeenschap worden wederingevoerd door dezelfde of een andere actor in dezelfde toeleveringsketen die aantoont:
i)
dat de wederingevoerde stof dezelfde is als de uitgevoerde stof;
ii)
dat hij overeenkomstig de artikelen 31 of 32 informatie over de uitgevoerde stof heeft ontvangen;
d)
stoffen, als zodanig, in ►M3 mengsels ◄ of in voorwerpen, die zijn geregistreerd overeenkomstig titel II en die in de Gemeenschap worden teruggewonnen indien:
i)
de stof die resulteert uit het terugwinningsproces dezelfde is als de stof die is geregistreerd overeenkomstig titel II; en
ii)
bij de inrichting die de terugwinning verricht, de krachtens de artikelen 31 en 32 vereiste informatie over de overeenkomstig titel II geregistreerde stof beschikbaar is.
8.
Locatiegebonden geïsoleerde tussenproducten en vervoerde geïsoleerde tussenproducten zijn vrijgesteld van:
a)
titel II, hoofdstuk 1, uitgezonderd de artikelen 8 en 9; en
b)
titel VII.
9.
De bepalingen van titel II en titel VI zijn niet van toepassing op polymeren.
```

### eu-reach-regulation-1907-2006 p-7aa36d398496eabfc51cc42e (context by lk-2405cc47-6210-4819-b61c-7881b7dfdd2e)

```text
HOOFDSTUK 2
Definities en algemene bepaling
```

### eu-reach-regulation-1907-2006 p-a550ce8357f434ea2b89d1fb (context by lk-2f648a0d-4c18-4af4-8b78-616cb65a7c44, lk-706afff5-c753-4bc6-8c11-8df9b05124cc)

```text
de identiteit en de contactgegevens van de producent of importeur overeenkomstig punt 1 van bijlage VI, met uitzondering van hun eigen gebruikslocaties;
b)
de in artikel 20, lid 1, bedoelde registratienummers, indien beschikbaar;
c)
de identiteit van de stoffen overeenkomstig de punten 2.1 tot en met 2.3.4. van bijlage VI;
d)
de indeling en etikettering van de stoffen overeenkomstig de punten 4.1 en 4.2 van bijlage VI;
e)
een beknopte beschrijving van de vorm(en) van gebruik van de stof in het voorwerp overeenkomstig punt 3.5 van bijlage VI, alsook van de vormen van gebruik van het voorwerp of de voorwerpen;
f)
de hoeveelheidsklasse van de stof, bijvoorbeeld 1-10 ton, 10-100 ton enz.
5.
Het Agentschap kan besluiten dat de producent of importeur van voorwerpen wordt verplicht voor elke in die voorwerpen opgenomen stof een registratie overeenkomstig deze titel in te dienen indien aan alle onderstaande voorwaarden is voldaan:
a)
de stof is in hoeveelheden van in totaal meer dan 1 ton per jaar per producent of importeur in die voorwerpen aanwezig;
b)
het Agentschap heeft redenen om te vermoeden dat:
i)
de stof vrijkomt uit de voorwerpen; en
ii)
```

### eu-reach-regulation-1907-2006 p-e2258beaf2a5a00bc8dfed6e (cited by lk-2f648a0d-4c18-4af4-8b78-616cb65a7c44, lk-f1a08f2d-c58e-446f-bd8c-a9556fb8f40b)

```text
het vrijkomen van de stof uit de voorwerpen een gevaar vormt voor de gezondheid van de mens of voor het milieu;
c)
de stof valt niet onder lid 1.
Bij de indiening van een registratie wordt de overeenkomstig titel IX vereiste vergoeding betaald.
6.
De leden 1 tot en met 5 zijn niet van toepassing op stoffen die reeds voor dat gebruik zijn geregistreerd.
7.
De leden 2, 3 en 4 zijn zes maanden na de identificatie van een stof overeenkomstig artikel 59, lid 1, van toepassing, vanaf 1 juni 2011.
8.
Maatregelen ter uitvoering van de leden 1 tot en met 7, worden vastgesteld volgens de in artikel 133, lid 3, bedoelde procedure.
```

### eu-reach-regulation-1907-2006 p-206f542138676543217eb6a7 (cited by lk-2f648a0d-4c18-4af4-8b78-616cb65a7c44, lk-5de171b5-75a7-4e1b-98b2-48f62d29c691, lk-f1a08f2d-c58e-446f-bd8c-a9556fb8f40b)

```text
Artikel 8
Enige vertegenwoordiger van een buiten de Gemeenschap gevestigde fabrikant
1.
Een buiten de Gemeenschap gevestigde natuurlijke persoon of rechtspersoon die een stof als zodanig dan wel in ►M3 mengsels ◄ of in voorwerpen vervaardigt, een ►M3 mengsel ◄ formuleert of een voorwerp vervaardigt dat in de Gemeenschap wordt ingevoerd, kan met wederzijdse instemming een in de Gemeenschap gevestigde natuurlijke persoon of rechtspersoon aanwijzen om als zijn enige vertegenwoordiger de verplichtingen voor importeurs overeenkomstig deze titel te vervullen.
2.
De vertegenwoordiger voldoet tevens aan alle andere verplichtingen voor importeurs overeenkomstig deze verordening. Hij moet daarom voldoende kennis hebben van de praktische hantering van stoffen en van de informatie over die stoffen en hij moet, onverminderd artikel 36, actuele informatie beschikbaar houden over de ingevoerde hoeveelheden en de afnemers aan wie stoffen zijn verkocht, alsmede over de verstrekking van de recentste versie van het veiligheidsinformatieblad bedoeld in artikel 31.
3.
Indien overeenkomstig de leden 1 en 2, een vertegenwoordiger wordt aangewezen, stelt de buiten de Gemeenschap gevestigde fabrikant de importeurs in dezelfde toeleveringsketen daarvan op de hoogte. Deze importeurs worden voor de toepassing van deze verordening als downstreamgebruikers beschouwd.
```

### eu-reach-regulation-1907-2006 p-676667944185de7107e5e85a (context by lk-37853c4b-a2f4-42f3-8764-c5c8c7160eaf)

```text
40.
„niet chemisch gewijzigde stof”: stof waarvan de chemische structuur ongewijzigd blijft ook al heeft hij een chemisch proces, een chemische behandeling of een fysische mineralogische transformatie ondergaan, bijvoorbeeld ter verwijdering van onzuiverheden;
41.
„metaallegering”: een macroscopisch homogeen metaal dat bestaat uit twee of meer chemische elementen die dusdanig met elkaar zijn verbonden dat zij niet vlot via mechanische middelen kunnen worden gescheiden.
```

### eu-reach-regulation-1907-2006 p-e24d33916925962048d2c4d3 (cited by lk-37853c4b-a2f4-42f3-8764-c5c8c7160eaf)

```text
Artikel 4
Algemene bepaling
Iedere fabrikant, importeur of, in voorkomend geval, downstreamgebruiker kan, terwijl hij volledig verantwoordelijk blijft voor het voldoen aan zijn verplichtingen in het kader van deze verordening, een derde vertegenwoordiger aanwijzen voor alle handelingen overeenkomstig de artikelen 11 en 19, titel III en artikel 53 waarvoor besprekingen moeten worden gehouden met andere fabrikanten, importeurs of, in voorkomend geval, downstreamgebruikers. In deze gevallen wordt de identiteit van de fabrikant of importeur of downstreamgebruiker die een vertegenwoordiger heeft aangewezen normaliter niet door het Agentschap aan andere fabrikanten, importeurs of, in voorkomend geval, downstreamgebruikers bekendgemaakt.
TITEL II
REGISTRATIE VAN STOFFEN
HOOFDSTUK 1
Algemene registratieplicht en informatievereisten
```

### eu-reach-regulation-1907-2006 p-382cce195b617c718d20cb53 (context by lk-37853c4b-a2f4-42f3-8764-c5c8c7160eaf)

```text
Artikel 5
Zonder gegevens geen handel
Onverminderd de artikelen 6, 7, 21 en 23 mogen stoffen als zodanig en stoffen in ►M3 mengsels ◄ of in voorwerpen niet in de Gemeenschap worden vervaardigd of in de handel worden gebracht, tenzij deze, in de gevallen waarin dit vereist is overeenkomstig de desbetreffende bepalingen van deze titel, zijn geregistreerd.
```

### eu-reach-regulation-1907-2006 p-ef9b5efc1b854179e8bf829c (cited by lk-52e312ac-b754-4f43-9072-6f43851b8d09, lk-62b53bf6-1696-4791-9ae5-c7658d4a3db0, lk-6ec709c9-55c9-4fdb-864b-003859ed4b32)

```text
Artikel 92
Personen die beroep kunnen instellen, termijnen, vergoedingen en vorm
1.
Elke natuurlijke persoon of rechtspersoon kan beroep instellen tegen een tot hem gericht besluit, of tegen een besluit waarbij hij, hoewel het tot een andere persoon is gericht, een rechtstreeks en individueel belang heeft.
2.
Het beroep moet, met opgave van de redenen ervoor, binnen een maand na de bekendmaking van het besluit aan de betrokkene, of bij ontbreken van bekendmaking binnen drie maanden nadat de betrokkene daarvan kennis heeft genomen, schriftelijk bij het Agentschap worden ingediend, tenzij in deze verordening anders is bepaald.
3.
Van personen die beroep instellen tegen een besluit van het Agentschap, kan een vergoeding worden verlangd overeenkomstig titel IX.
```

### eu-reach-regulation-1907-2006 p-c87e8d9b90b47b1712392991 (cited by lk-52e312ac-b754-4f43-9072-6f43851b8d09, lk-62b53bf6-1696-4791-9ae5-c7658d4a3db0, lk-6ec709c9-55c9-4fdb-864b-003859ed4b32)

```text
Artikel 93
Onderzoek van en beslissingen inzake beroep
1.
Indien de uitvoerend directeur het beroep na overleg met de voorzitter van de kamer van beroep ontvankelijk en gegrond acht, kan hij het besluit herzien binnen één maand na ontvangst van het beroep overeenkomstig artikel 92, lid 2.
2.
In de andere dan in lid 1 van dit artikel genoemde gevallen onderzoekt de voorzitter van de kamer van beroep binnen 30 dagen nadat het beroep overeenkomstig artikel 92, lid 2, is ingediend of het beroep ontvankelijk is. Is dat het geval, dan wordt het beroep voorgelegd aan de kamer van beroep ter toetsing van de gronden. De partijen bij de beroepsprocedure zijn gerechtigd tijdens de procedure een mondelinge toelichting te geven.
3.
De kamer van beroep kan elke bevoegdheid uitoefenen die binnen de competentie van het Agentschap valt, of de zaak voor verdere behandeling naar het bevoegde orgaan van het Agentschap doorverwijzen.
4.
De procedures voor de kamer van beroep worden door de Commissie vastgesteld volgens de in artikel 133, lid 3, bedoelde procedure.
```

### eu-reach-regulation-1907-2006 p-ff4df5f2fc20c4af3a910f06 (context by lk-52e312ac-b754-4f43-9072-6f43851b8d09)

```text
Artikel 94
Beroep bij het Gerecht van eerste aanleg en het Hof van Justitie
1.
Tegen beslissingen van de kamer van beroep of, bij ontbreken van recht op beroep bij de kamer, tegen beslissingen van het Agentschap, kan bij het Gerecht van eerste aanleg of het Hof van Justitie beroep worden ingesteld overeenkomstig artikel 230 van het Verdrag.
2.
Ingeval het Agentschap nalaat een besluit te nemen, kan bij het Gerecht van eerste aanleg of het Hof van Justitie een beroep wegens nalaten worden ingesteld overeenkomstig artikel 232 van het Verdrag.
3.
Het Agentschap treft de noodzakelijke maatregelen om aan het arrest van het Gerecht van eerste aanleg of het Hof van Justitie te voldoen.
```

### eu-reach-regulation-1907-2006 p-4617b4d19ce594568d36dcc1 (context by lk-62b53bf6-1696-4791-9ae5-c7658d4a3db0, lk-6ec709c9-55c9-4fdb-864b-003859ed4b32)

```text
Artikel 91
Besluiten waartegen beroep kan worden ingesteld
1.
Tegen de besluiten van het Agentschap overeenkomstig artikel 9, artikel 20, artikel 27, lid 6, artikel 30, leden 2 en 3, en artikel 51, kan beroep worden ingesteld.
2.
Een overeenkomstig lid 1 ingesteld beroep heeft schorsende werking.
```

### eu-reach-regulation-1907-2006 p-af920052be182d22871e8c1d (context by lk-6dc8f48a-3641-4ad9-b4fb-6c8c0c1558fd, lk-8eaf91fd-7b08-49ca-a5ee-404ad0bd4879, lk-cc047612-98e1-47d1-82fb-584f8220d106)

```text
gegevens waaruit blijkt welke van de overeenkomstig de punten iii), iv), vi) of vii), of onder b), ingediende informatie is beoordeeld door een door de fabrikant of importeur gekozen beoordelaar die over de noodzakelijke ervaring beschikt;
ix)
de in de lijsten van bijlagen IX en X opgenomen testvoorstellen;
x)
voor stoffen in hoeveelheden van 1 tot 10 ton, blootstellingsinformatie overeenkomstig punt 6 van bijlage VI;
xi)
een verzoek betreffende bepaalde in artikel 119, lid 2, bedoelde informatie die volgens de fabrikant of importeur niet op internet openbaar mag worden gemaakt overeenkomstig artikel 77, lid 2, onder e), met inbegrip van een verantwoording waarom openbaarmaking schadelijk zou kunnen zijn voor zijn belangen of die van enige andere betrokken partij.
Behoudens de gevallen bedoeld in artikel 25, lid 3, artikel 27, lid 6 en artikel 30, lid 3, is de registrant in het rechtmatige bezit van, of heeft hij toestemming om voor de registratie te verwijzen naar, het krachtens de punten vi) en vii) samengevatte volledige onderzoeksverslag;
b)
een chemischeveiligheidsrapport wanneer dat krachtens artikel 14 vereist is, volgens de indeling aangegeven in bijlage I. Indien de registrant zulks passend acht, kunnen de relevante paragrafen van dat rapport ook betrekking hebben op de relevante gebruiks- en blootstellingscategorieën.
```

### eu-reach-regulation-1907-2006 p-7582e3a5f0b19f479ab1267d (context by lk-706afff5-c753-4bc6-8c11-8df9b05124cc)

```text
Artikel 6
Algemene registratieplicht voor stoffen als zodanig of in ►M3 mengsels ◄
1.
Behalve wanneer in deze verordening anders is bepaald, dient elke fabrikant of importeur die een stof, als zodanig of in een of meer ►M3 mengsels ◄ , in hoeveelheden van 1 ton of meer per jaar vervaardigt of invoert, een registratie bij het Agentschap in.
2.
Op monomeren die als locatiegebonden geïsoleerd tussenproduct of als vervoerd geïsoleerd tussenproduct worden gebruikt, zijn de artikelen 17 en 18 niet van toepassing.
3.
De fabrikant of importeur van een polymeer dient voor de monomeren of andere stoffen die nog niet zijn geregistreerd door een actor hogerop in de toeleveringsketen, een registratie bij het Agentschap in indien aan beide onderstaande voorwaarden is voldaan:
a)
het polymeer bestaat uit minimaal 2 gewichtsprocent (g/g) van die monomeren of andere stoffen in de vorm van monomeereenheden en chemisch gebonden stoffen;
b)
de totale hoeveelheid van die monomeren of andere stoffen bedraagt 1 ton of meer per jaar.
4.
Bij de indiening van een registratie wordt de overeenkomstig titel IX vereiste vergoeding betaald.
```

### eu-reach-regulation-1907-2006 p-dc516afe4f7de7e76e72c52f (cited by lk-706afff5-c753-4bc6-8c11-8df9b05124cc)

```text
Artikel 7
Registratie en mededeling van stoffen in voorwerpen
1.
De producent of importeur van voorwerpen dient voor elke in die voorwerpen opgenomen stof een registratie bij het Agentschap in indien aan alle onderstaande voorwaarden is voldaan:
a)
de stof is in hoeveelheden van in totaal meer dan 1 ton per jaar per producent of importeur in die voorwerpen aanwezig;
b)
de stof is bedoeld om bij normale of redelijkerwijs te voorziene gebruiksomstandigheden vrij te komen.
Bij de indiening van een registratie wordt de overeenkomstig titel IX vereiste vergoeding betaald.
2.
Een producent of importeur van voorwerpen dient overeenkomstig lid 4 van dit artikel aan het Agentschap informatie te doen toekomen indien een stof voldoet aan de criteria van artikel 57 en wordt geïdentificeerd overeenkomstig artikel 59, lid 1, en indien aan alle onderstaande voorwaarden is voldaan:
a)
de stof is in hoeveelheden van in totaal meer dan 1 ton per jaar per producent of importeur in die voorwerpen aanwezig;
b)
de stof is in een concentratie van meer dan 0,1 gewichtsprocent (g/g) in die voorwerpen aanwezig.
3.
Lid 2 is niet van toepassing wanneer de producent of importeur blootstelling van de mens of het milieu bij normale of redelijkerwijs te voorziene gebruiksomstandigheden, inclusief verwijdering, kan uitsluiten. In dat geval verstrekt de producent of importeur de afnemer van het voorwerp passende instructies.
4.
De volgende informatie wordt meegedeeld:
a)
```

### eu-reach-regulation-1907-2006 p-1ed3b3d51766876e788f7112 (context by lk-7435186b-f2cb-4b41-b73b-1d1e4bfdec97)

```text
VERPLICHTE STANDAARDINFORMATIE
KOLOM 2
SPECIFIEKE REGELS VOOR AANPASSING VAN DE VOORSCHRIFTEN VAN KOLOM 1
▼M36
8.1. Huidcorrosie/-irritatie
8.1. Een in-vivo-onderzoek voor huidcorrosie/-irritatie wordt alleen uitgevoerd als de/het in verband met de punten 8.1.1 en 8.1.2 van bijlage VII uitgevoerde in-vitro-onderzoek(en) niet van toepassing is/zijn, of de resultaten van dat/die onderzoek(en) niet afdoende zijn voor indeling en risicobeoordeling.
Het onderzoek behoeft niet te worden uitgevoerd indien:
— de stof een sterk zuur (pH ≤ 2,0) of een sterke base (pH ≥ 11,5) is, of
— de stof bij kamertemperatuur spontaan ontvlambaar is in lucht of in contact met water of vocht, of
— de stof is ingedeeld als acuut toxisch via de huid (categorie 1), of
— het acute toxiciteitsonderzoek bij blootstelling via de huid tot aan de limietdosis (2 000 mg/kg lichaamsgewicht) geen aanwijzingen voor huidirritatie oplevert.
8.2. Ernstig oogletsel/oogirritatie
8.2. Een in-vivo-onderzoek voor ernstig oogletsel/oogirritatie wordt alleen uitgevoerd als het in verband met punt 8.2.1 van bijlage VII uitgevoerde in-vitro-onderzoek niet van toepassing is, of de resultaten van dat onderzoek niet afdoende zijn voor indeling en risicobeoordeling.
Het onderzoek behoeft niet te worden uitgevoerd indien:
— de stof is ingedeeld voor huidcorrosie, of
— de stof een sterk zuur (pH ≤ 2,0) of een sterke base (pH ≥ 11,5) is, of
— de stof bij kamertemperatuur spontaan ontvlambaar is in lucht of in contact met water of vocht.
▼C1
8.4. Mutageniteit
►M70
```

### eu-reach-regulation-1907-2006 p-2cd658a793c5a167cdc3974e (cited by lk-7435186b-f2cb-4b41-b73b-1d1e4bfdec97)

```text
8.4. In de volgende gevallen hoeft het in de punten 8.4.2 en 8.4.3. bedoelde onderzoek niet te worden uitgevoerd:
— er zijn voldoende gegevens beschikbaar van het overeenkomstige in-vivo-onderzoek (wat punt 8.4.2 betreft, namelijk in-vivo-onderzoek naar chromosoomafwijkingen (of micronucleus) en, wat punt 8.4.3 betreft, in-vivo-onderzoek naar genmutatie bij zoogdieren);
— het is bekend dat de stof mutageen in geslachtscellen is en voldoet aan de criteria voor indeling in de gevarenklasse mutageniteit in geslachtscellen, categorie 1A of 1B, en passende risicobeheersmaatregelen worden toegepast;
— het is bekend dat de stof genotoxisch carcinogeen is, voldoet aan de criteria voor indeling in zowel de gevarenklasse mutageniteit in geslachtscellen, categorie 1A, 1B of 2, als in de gevarenklasse kankerverwekkendheid, categorie 1A of 1B, en er worden passende risicobeheersmaatregelen toegepast.
— In geval van een positief resultaat van het in-vitro-onderzoek naar genotoxiciteit als bedoeld in bijlage VII of deze bijlage, dat aanleiding geeft tot bezorgdheid, stelt de registrant een passend in-vivo-onderzoek voor als bedoeld in bijlage IX, punt 8.4, of stelt het Agentschap dit onderzoek verplicht. Het in-vivo-onderzoek moet gericht zijn op de bezorgdheid betreffende chromosoomafwijkingen en/of genmutatie, indien van toepassing.
— Indien een in punt 8.4.2 of 8.4.3 bedoelde in-vitromutageniteitsstudie niet van toepassing is op de stof, verstrekt de registrant een motivering en stelt hij een passend in-vivo-onderzoek voor als bedoeld in bijlage IX, punt 8.4.4, of stelt het Agentschap dit onderzoek verplicht. Het in-vivo-onderzoek moet gericht zijn op de bezorgdheid betreffende chromosoomafwijkingen en/of genmutatie, indien van toepassing.
◄
►M70
8.4.2. In-vitro-onderzoek naar chromosoomafwijkingen bij zoogdieren of in-vitro-micronucleusonderzoek bij zoogdieren ◄
►M70 ◄
8.4.3. In-vitro onderzoek naar genmutatie bij zoogdiercellen, indien het resultaat van het onderzoek van bijlage VII, punt 8.4.1, en bijlage VIII, punt 8.4.2, negatief is.
►M70 ◄
8.4. Wanneer het resultaat van een van de onderzoeken naar gentoxiciteit als bedoeld in bijlage VII of VIII positief is, moet een adequaat in-vivo onderzoek naar mutageniteit worden overwogen.
▼M51
8.5. Acute toxiciteit
8.5. In het algemeen behoeft er geen onderzoek te worden uitgevoerd:
— indien de stof voor huidcorrosie is ingedeeld.
Voor andere stoffen dan gassen moet naast de orale route (bijlage VII, punt 8.5.1), of de inademing (punt 8.5.2 van deze bijlage) voor nanovormen, de in bijlage VII, punt 8.5.1, en de punten 8.5.2 en 8.5.3 van deze bijlage vermelde informatie voor minstens één andere route worden verstrekt. De keuze van die route zal afhangen van de aard van de stof en de te verwachten menselijke blootstellingsroute. Indien er slechts één blootstellingsroute is, behoeft alleen informatie voor die route te worden verstrekt.
▼M36
8.5.2. Bij inademing
```

### eu-reach-regulation-1907-2006 p-c3cd61274064efa836b6d3ce (context by lk-7435186b-f2cb-4b41-b73b-1d1e4bfdec97)

```text
8.5.2. Een test met inademing is geschikt indien, rekening houdend met de dampspanning van de stof en/of de mogelijke blootstelling aan aerosolen, deeltjes of druppels met inhaleerbare afmetingen, de blootstelling van de mens via inademing te verwachten valt.
8.5.3. Via de huid
8.5.3. Onderzoek via de huid is geschikt indien:
1. inademing van de stof onwaarschijnlijk is, en
2. huidcontact tijdens de vervaardiging en/of gebruik van de stof te verwachten is, en
3. de fysisch-chemische en toxicologische eigenschappen wijzen op een mogelijke significante absorptie via de huid.
Onderzoek via de huid behoeft niet te worden uitgevoerd indien:
— de stof niet voldoet aan de criteria voor indeling als acuut toxisch of STOT SE (specifieke doelorgaantoxiciteit eenmalige blootstelling) langs orale weg, en
— er bij in-vivo-onderzoek met blootstelling via de huid geen systemische effecten (bv. huidirritatie, sensibilisering van de huid) zijn waargenomen of, bij het ontbreken van in-vivo-onderzoek langs orale weg, er op basis van methoden zonder proeven (bv. read-across, QSAR-studies) geen systemische effecten na blootstelling via de huid worden verwacht.
▼C1
8.6. Toxiciteit bij herhaalde toediening
▼M51
8.6.1. Onderzoek naar toxiciteit bij herhaalde toediening op korte termijn (28 dagen), één soort, mannetjes en vrouwtjes, meest relevante toedieningsweg, gelet op de te verwachten route voor blootstelling van de mens.
8.6.1. Het onderzoek naar toxiciteit op korte termijn (28 dagen) behoeft niet te worden uitgevoerd:
►M64
— indien er een betrouwbaar onderzoek naar subchronische (90 dagen) of chronische toxiciteit beschikbaar is of door de registrant wordt voorgesteld, mits er gebruik wordt gemaakt van een geschikte soort, dosering, oplosmiddel en toedieningsweg, of
◄
— indien een stof onmiddellijk uiteenvalt en er voldoende gegevens beschikbaar zijn over de splitsingsproducten, of
— indien relevante blootstelling van de mens kan worden uitgesloten overeenkomstig bijlage XI, punt 3.
De geschikte toedieningsweg dient op basis van de volgende overwegingen te worden gekozen:
```

### eu-reach-regulation-1907-2006 p-eadd4aa1332cf9a1cfea63be (context by lk-acbd18f4-4bd0-4bfc-b8b5-1e5d7e8d5f17, lk-d66b99ee-dd55-40e2-999a-6728c688201f)

```text
Artikel 73
Besluit van de Commissie
1.
Indien aan de voorwaarden van artikel 68 is voldaan, stelt de Commissie binnen drie maanden na ontvangst van het advies van het Comité sociaaleconomische analyse, of, indien dit eerder is, na het verstrijken van de krachtens artikel 71 gestelde termijn indien dat comité geen advies uitbrengt, een ontwerp tot wijziging van bijlage XVII op.
Wanneer in de ontwerp-wijziging wordt afgeweken van het oorspronkelijke voorstel of de adviezen van het Agentschap niet in aanmerking worden genomen, geeft de Commissie een uitvoerige toelichting op de redenen voor de verschillen.
2.
Het uiteindelijke besluit wordt vastgesteld volgens de in artikel 133, lid 4, bedoelde procedure. De Commissie zendt de ontwerp-wijziging ten minste 45 dagen voor de stemming aan de lidstaten toe.
TITEL IX
VERGOEDINGEN
```

### eu-reach-regulation-1907-2006 p-b330e3fc8b536748e79bb14e (cited by lk-acbd18f4-4bd0-4bfc-b8b5-1e5d7e8d5f17, lk-d66b99ee-dd55-40e2-999a-6728c688201f)

```text
Artikel 74
Vergoedingen
1.
De krachtens artikel 6, lid 4, artikel 7, leden 1 en 5, artikel 9, lid 2, artikel 11, lid 4, artikel 17, lid 2, artikel 18, lid 2, artikel 19, lid 3, artikel 22, lid 5, artikel 62, lid 7, en artikel 92, lid 3, vereiste vergoedingen worden vastgesteld in een verordening van de Commissie die binnen 1 juni 2008 volgens de in artikel 133, lid 3, bedoelde procedure wordt aangenomen.
2.
Voor registratie van een stof in een hoeveelheid tussen 1 en 10 ton behoeft geen vergoeding te worden betaald indien het registratiedossier de volledige informatie in bijlage VII bevat.
3.
De structuur en de hoogte van de in lid 1 bedoelde vergoedingen worden zo bepaald dat rekening wordt gehouden met de in het kader van deze verordening vereiste werklast voor het Agentschap en de bevoegde instantie, en de opbrengsten ervan in combinatie met andere inkomstenbronnen van het Agentschap overeenkomstig artikel 96, lid 1, toereikend zijn om de kosten van de verrichte diensten te dekken. Bij het bepalen van de vergoedingen voor registratie wordt rekening gehouden met de werkzaamheden die overeenkomstig titel VI kunnen worden verricht.
In het geval van artikel 6, lid 4, artikel 7, leden 1 en 5, artikel 9, lid 2, artikel 11, lid 4, artikel 17, lid 2, en artikel 18, lid 2, wordt bij het bepalen van de structuur en de hoogte van de vergoedingen rekening gehouden met de hoeveelheidsklasse van de te registreren stof.
In alle gevallen wordt er een lagere vergoeding voor kleine en middelgrote ondernemingen vastgesteld.
In het geval van artikel 11, lid 4, wordt bij de specificatie en de hoogte van de vergoedingen rekening gehouden met de gezamenlijke dan wel afzonderlijke indiening van de informatie.
In geval van een verzoek overeenkomstig artikel 10, onder a), xi), wordt bij het bepalen van de structuur en de hoogte van de vergoedingen rekening gehouden met de werklast van het Agentschap voor de beoordeling van de verantwoording.
4.
In de in lid 1 bedoelde verordening is bepaald in welke omstandigheden een deel van de vergoedingen aan de bevoegde instantie van de betrokken lidstaat wordt overgedragen.
5.
Het Agentschap kan kosten aanrekenen voor de andere van zijn geleverde diensten.
TITEL X
AGENTSCHAP
```

### eu-reach-regulation-1907-2006 p-96c81e0558ffde65a33d607c (context by lk-acbd18f4-4bd0-4bfc-b8b5-1e5d7e8d5f17, lk-d66b99ee-dd55-40e2-999a-6728c688201f)

```text
Artikel 75
Oprichting en evaluatie
1.
Er wordt een Europees Agentschap voor chemische stoffen opgericht om de technische, wetenschappelijke en administratieve aspecten van deze verordening te beheren en in bepaalde gevallen uit te voeren en de consistentie op communautair niveau met betrekking tot deze aspecten te waarborgen.
2.
Het Agentschap wordt uiterlijk op 1 juni 2012 geëvalueerd.
```

### eu-reach-regulation-1907-2006 p-f70fd7dd5ed4571056025155 (context by lk-de20d719-fd52-40de-bf9f-6ea9934a08ea)

```text
b)
„locatiegebonden geïsoleerd tussenproduct”: een tussenproduct dat niet aan de criteria van een niet-geïsoleerd tussenproduct voldoet en dat wordt vervaardigd op de locatie waar een of meer andere stoffen uit dat tussenproduct worden gesynthetiseerd, door een of meer rechtspersonen;
c)
„vervoerd geïsoleerd tussenproduct”: een tussenproduct dat niet aan de criteria van een niet-geïsoleerd tussenproduct voldoet en dat wordt vervoerd tussen of wordt geleverd aan andere locaties;
16.
„locatie”: één plaats waar, indien er meer dan een fabrikant is van een of meer stoffen, bepaalde infrastructuur en faciliteiten worden gedeeld;
17.
„actoren in de toeleveringsketen”: alle fabrikanten en/of importeurs en/of downstreamgebruikers in een toeleveringsketen;
18.
„Agentschap”: het bij deze verordening opgerichte Europees Agentschap;
19.
„bevoegde instantie”: de instantie, instanties of organen die de lidstaten hebben aangewezen om de uit deze verordening voortvloeiende verplichtingen uit te voeren;
20.
„geleidelijk geïntegreerde stof”: een stof die ten minste aan een van de volgende criteria voldoet:
a)
de stof is in de Europese inventaris van bestaande chemische handelsstoffen (EINECS) opgenomen;
▼M23
b)
de stof is vervaardigd in de Gemeenschap, of in de landen die op 1 januari 1995, 1 mei 2004, 1 januari 2007 of op 1 juli 2013 tot de Europese Unie zijn toegetreden, maar niet door de fabrikant of de importeur ten minste eenmaal in de handel gebracht in de 15 jaar vóór de inwerkingtreding van deze verordening, mits dit door de fabrikant of importeur met schriftelijke bewijsstukken kan worden gestaafd;
c)
```

### eu-reach-regulation-1907-2006 p-6f06b49443e3e56821b12955 (cited by lk-de20d719-fd52-40de-bf9f-6ea9934a08ea)

```text
de stof is in de Gemeenschap, of in de landen die op 1 januari 1995, 1 mei 2004, 1 januari 2007 of op 1 juli 2013 tot de Europese Unie zijn toegetreden, in de handel gebracht door de fabrikant of importeur vóór de inwerkingtreding van deze verordening en zij werd beschouwd als een stof waarvan kennisgeving was gedaan overeenkomstig het eerste streepje van artikel 8, lid 1, van Richtlijn 67/548/EEG, in de versie van artikel 8, lid 1, die voortvloeit uit de wijziging aangebracht bij Richtlijn 79/831/EEG, maar de stof voldoet niet aan de definitie van een polymeer zoals bepaald in de onderhavige verordening, mits dit door de fabrikant of importeur met schriftelijke bewijsstukken kan worden gestaafd, waaronder bewijsstukken waaruit blijkt dat de stof door enige fabrikant of importeur in de handel is gebracht tussen 18 september 1981 en 31 oktober 1993 (laatste dag inbegrepen);
▼C1
21.
„aangemelde stof”: een stof waarvan kennisgeving is gedaan en die in de handel kan worden gebracht overeenkomstig Richtlijn 67/548/EEG;
22.
„onderzoek en ontwikkeling gericht op producten en procedés”: elke wetenschappelijke ontwikkeling in verband met de ontwikkeling van een product, de verdere ontwikkeling van een stof, als zodanig, in ►M3 mengsels ◄ of in voorwerpen, waarbij proefinstallaties of productie-experimenten worden gebruikt om het productieprocedé te ontwikkelen en/of de toepassingsgebieden van de stof te testen;
23.
„wetenschappelijk onderzoek en wetenschappelijke ontwikkeling”: elke wetenschappelijke proefneming, analyse of chemisch onderzoek uitgevoerd onder gecontroleerde omstandigheden in een hoeveelheid van minder dan 1 ton per jaar;
24.
„gebruik”: elke vorm van verwerking, formulering, verbruik, opslag, bewaring, behandeling, overbrenging in recipiënten, overbrenging van de ene recipiënt naar de andere, vermenging, vervaardiging van een voorwerp of elke andere gebruikmaking;
25.
„eigen gebruik van de registrant”: industrieel of beroepsmatig gebruik door de registrant;
26.
„geïdentificeerd gebruik”: gebruik van een stof als zodanig of in een ►M3 mengsel ◄ , of gebruik van een ►M3 mengsel ◄ , dat door een actor in de toeleveringsketen wordt beoogd, met inbegrip van zijn eigen gebruik, of waarvan hij door een directe downstreamgebruiker schriftelijk op de hoogte is gesteld;
27.
„volledig onderzoeksverslag”: een volledige, alomvattende beschrijving van de wijze waarop de gegevens zijn verkregen. Dit omvat het volledige wetenschappelijke artikel, zoals in de literatuur gepubliceerd, waarin het uitgevoerde onderzoek wordt beschreven, of het volledige door het testlaboratorium opgestelde verslag waarin het uitgevoerde onderzoek wordt beschreven;
28.
„uitgebreide onderzoekssamenvatting”: een gedetailleerde samenvatting van de doelstellingen, methoden, resultaten en conclusies van een volledig onderzoeksverslag waarin voldoende informatie wordt gegeven om een onafhankelijke beoordeling van de studie mogelijk te maken, waarbij de noodzaak om het volledige onderzoeksverslag te raadplegen tot een minimum wordt beperkt;
29.
„onderzoekssamenvatting”: een samenvatting van de doelstellingen, methoden, resultaten en conclusies van een volledig onderzoeksverslag die voldoende informatie verstrekt voor beoordeling van de relevantie van de bij het onderzoek behorende studie;
```

### eu-reach-regulation-1907-2006 p-2e4a24c202e00d56f870bdd5 (context by lk-de20d719-fd52-40de-bf9f-6ea9934a08ea)

```text
30.
„per jaar”: per kalenderjaar, tenzij anders is bepaald. Voor geleidelijk geïntegreerde stoffen die al ten minste drie opeenvolgende jaren zijn geïmporteerd of gefabriceerd, worden de hoeveelheden per jaar berekend op basis van de gemiddelde productie- of invoervolumes gedurende de drie voorafgaande kalenderjaren;
31.
„beperking”: elke voorwaarde voor of elk verbod op de vervaardiging, het gebruik of het in de handel brengen;
32.
„leverancier van een stof of een ►M3 mengsel ◄ ”: fabrikant, importeur, downstreamgebruiker of distributeur die een stof, als zodanig of in een ►M3 mengsel ◄ , of een ►M3 mengsel ◄ in de handel brengt;
33.
„leverancier van een voorwerp”: een producent of importeur van een voorwerp, een distributeur of andere actor in de toeleveringsketen die een voorwerp op de markt brengt;
34.
„afnemer van een stof of een ►M3 mengsel ◄ ”: downstreamgebruiker of distributeur aan wie een stof of een ►M3 mengsel ◄ geleverd wordt;
35.
„afnemer van een voorwerp”: industrieel of beroepsmatig gebruiker, of distributeur, aan wie een voorwerp wordt geleverd; consumenten zijn geen afnemers van een voorwerp;
36.
„kleine en middelgrote ondernemingen”: kleine en middelgrote ondernemingen volgens de definitie in de Aanbeveling van de Commissie van 6 mei 2003 betreffende de definitie van kleine, middelgrote en micro-ondernemingen ( 13 );
37.
„blootstellingsscenario”: de reeks voorwaarden, met inbegrip van operationele voorwaarden en risicobeheersmaatregelen, waarin wordt beschreven hoe de stof wordt vervaardigd of gedurende de levenscyclus wordt gebruikt en hoe de fabrikant of importeur de blootstelling van mens en milieu beheerst of downstreamgebruikers aanbeveelt deze te beheersen. Deze blootstellingsscenario's kunnen, naargelang het geval, één specifiek proces of gebruik, dan wel meerdere processen of gebruiken betreffen;
38.
„gebruiks- en blootstellingscategorie”: blootstellingsscenario dat een groot aantal verschillende processen of gebruiken omvat, waarbij tenminste een korte, algemene gebruiksbeschrijving van de processen of toepassingen wordt gegeven;
39.
„stof die in de natuur voorkomt”: van nature voorkomende stof als zodanig, onbewerkt of enkel bewerkt met de hand, met mechanische hulpmiddelen of met behulp van de zwaartekracht; door oplossing in water, door extractie met water, door stoomdistillatie, door flotatie of door verhitting uitsluitend om water te onttrekken, of die met enig hulpmiddel aan de lucht wordt onttrokken;
```

